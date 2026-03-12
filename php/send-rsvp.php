<?php
/**
 * RSVP mail endpoint – confirmation to the user + notification to admin.
 * Upload to One.com (e.g. web root or a subfolder) and set ALLOWED_ORIGINS + ADMIN_EMAIL.
 *
 * Protection: POST only, Origin check, rate limit per IP, honeypot, validation.
 */
header('Content-Type: application/json; charset=utf-8');

// --- Configuration (change as needed) ---
define('ADMIN_EMAIL', 'fifty@shallowdreams.com');
define('ALLOWED_ORIGINS', ['https://shallowdreams.com', 'https://www.shallowdreams.com', 'http://localhost:8080', 'http://localhost:5173']);
define('RATE_LIMIT_MAX', 5);
define('RATE_LIMIT_WINDOW', 3600); // seconds (1 hour)
define('RATE_LIMIT_DIR', __DIR__ . '/rate_limit');

// --- CORS: allow only our sites ---
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'origin_not_allowed']);
    exit;
}
if ($origin !== '') {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed']);
    exit;
}

// Limit request body size (against DoS and memory use)
$maxBodyLen = 64 * 1024; // 64 KB
if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > $maxBodyLen) {
    http_response_code(413);
    echo json_encode(['ok' => false, 'error' => 'payload_too_large']);
    exit;
}
$raw = file_get_contents('php://input');
if (strlen($raw) > $maxBodyLen) {
    http_response_code(413);
    echo json_encode(['ok' => false, 'error' => 'payload_too_large']);
    exit;
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_json']);
    exit;
}

// Honeypot: the "website" field must be empty (bots often fill it)
if (!empty($data['website'] ?? '')) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid']);
    exit;
}

// Rate limit per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$ipSafe = preg_replace('/[^a-f0-9.:]/', '_', $ip);
if (!is_dir(RATE_LIMIT_DIR)) {
    @mkdir(RATE_LIMIT_DIR, 0755, true);
}
$limitFile = RATE_LIMIT_DIR . '/' . $ipSafe . '.json';
$now = time();
$requests = [];
if (file_exists($limitFile)) {
    $requests = json_decode(file_get_contents($limitFile), true) ?: [];
}
$requests = array_filter($requests, fn($t) => $t > $now - RATE_LIMIT_WINDOW);
if (count($requests) >= RATE_LIMIT_MAX) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'rate_limit']);
    exit;
}
$requests[] = $now;
file_put_contents($limitFile, json_encode(array_values($requests)));

// Validation
$email = trim($data['email'] ?? '');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_email']);
    exit;
}

$attendance = match ($data['attendance'] ?? '') {
    'yes' => 'Ja',
    'maybe' => 'Kanske',
    'no' => 'Nej',
    default => '',
};

if ($attendance === '' || $attendance === null) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_attendance']);
    exit;
}

$names = $data['names'] ?? [];
if (!is_array($names)) {
    $names = [];
}
$names = array_values(array_filter(array_map('trim', $names)));
$greeting = trim($data['greeting'] ?? '');
$numberOfPeople = (int) ($data['numberOfPeople'] ?? 0);

$nameLine = implode(', ', $names);
if ($nameLine === '') {
    $nameLine = '–';
}

$editToken = $data['editToken'] ?? '';
$editBaseUrl = trim($data['editBaseUrl'] ?? '');

// Sanitize text that goes into the email body – avoid CRLF injection (treated as line breaks in the mail)
$safe = static function (string $s): string {
    return str_replace(["\r", "\n"], ' ', $s);
};
$nameLineSafe = $safe($nameLine);
$firstName = trim((string) strstr($nameLineSafe . ',', ',', true));
$greetingSafe = $safe($greeting);
$emailSafe = $safe($email);

// Confirmation email to the user – different intro for yes / maybe / no
$toUser = $email;
$subjectUser = 'Tack för din anmälan – Stoffe 50';
$attendanceRaw = $data['attendance'] ?? '';
$introUser = match ($attendanceRaw) {
    'yes' => "Hej " . $firstName . "!\n\nTack för din anmälan – vad kul att du kommer! Vi har fått ditt svar och återkommer med mer info.\n\n",
    'maybe' => "Hej " . $firstName . "!\n\nTack för din anmälan! Vi har fått ditt kanske och håller tummarna för att du kan komma. Vi återkommer med mer info.\n\n",
    'no' => "Hej " . $firstName . "!\n\nTack för att du svarat även om du inte kan komma. Hoppas vi ses en annan gång!\n\n",
    default => "Hej " . $firstName . "!\n\nTack för din anmälan. Vi har fått ditt svar.\n\n",
};
$bodyUser = $introUser;
$bodyUser .= "Ditt svar: " . $attendance . "\n";
$bodyUser .= "Namn: " . $nameLineSafe . "\n";
if ($greetingSafe !== '') {
    $bodyUser .= "Hälsning: " . $greetingSafe . "\n";
}
if ($editToken !== '' && $editBaseUrl !== '') {
    $editLink = rtrim($editBaseUrl, '/') . '?token=' . urlencode($editToken);
    $bodyUser .= "\nDu kan när som helst ändra din anmälan via denna länk:\n" . $editLink . "\n";
}
$bodyUser .= "\nHör av dig om något var fel.\n";

$headers = "From: " . ADMIN_EMAIL . "\r\nReply-To: " . ADMIN_EMAIL . "\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sentUser = @mail($toUser, $subjectUser, $bodyUser, $headers);

// Notification to admin
$toAdmin = ADMIN_EMAIL;
$subjectAdmin = 'Ny anmälan: ' . $nameLineSafe . ' – ' . $attendance;
$bodyAdmin = "Ny RSVP-anmälan:\n\n";
$bodyAdmin .= "E-post: " . $email . "\n";
$bodyAdmin .= "Svar: " . $attendance . "\n";
$bodyAdmin .= "Antal: " . $numberOfPeople . "\n";
$bodyAdmin .= "Namn: " . $nameLineSafe . "\n";
$bodyAdmin .= "Hälsning: " . $greetingSafe . "\n";
$bodyAdmin .= "\nTidpunkt: " . date('Y-m-d H:i:s') . "\n";

$sentAdmin = @mail($toAdmin, $subjectAdmin, $bodyAdmin, $headers);

if (!$sentUser && !$sentAdmin) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail_failed']);
    exit;
}

echo json_encode(['ok' => true]);
