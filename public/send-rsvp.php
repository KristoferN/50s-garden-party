<?php
/**
 * RSVP mail endpoint – confirmation to the user + notification to admin.
 * Deployed with the frontend (in same folder). Set ALLOWED_ORIGINS + ADMIN_EMAIL.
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
// Maileroo API (faster delivery). Key from env MAILEROO_API_KEY or from file .maileroo_key in this folder; leave empty to use PHP mail()
$mailerooKeyFile = __DIR__ . '/.maileroo_key';
$mailerooKey = file_exists($mailerooKeyFile) ? trim((string) file_get_contents($mailerooKeyFile)) : (getenv('MAILEROO_API_KEY') ?: '');
define('MAILEROO_API_KEY', $mailerooKey);
define('MAILEROO_FROM_NAME', 'Stoffe 50');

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
$introUser = match ($data['attendance'] ?? '') {
    'yes' => [
        'intro' => "Hej " . $firstName . "!\n\nTack för din anmälan – vad kul att du kommer! Vi har fått ditt svar och återkommer med mer info.\n\n",
        'attendance' => 'Ja',
    ],
    'maybe' => [
        'intro' => "Hej " . $firstName . "!\n\nTack för din anmälan! Vi har fått ditt kanske och håller tummarna för att du kan komma. Vi återkommer med mer info.\n\n",
        'attendance' => 'Kanske',
    ],
    'no' => [
        'intro' => "Hej " . $firstName . "!\n\nTack för att du svarat även om du inte kan komma. Hoppas vi ses en annan gång!\n\n",
        'attendance' => 'Nej',
    ],
    default => [
        'intro' => "Hej " . $firstName . "!\n\nTack för din anmälan. Vi har fått ditt svar.\n\n",
        'attendance' => '?',
    ],
};

$bodyUser = $introUser['intro'];
$bodyUser .= "Festligheterna hålls i trädgården på Ottekilsvägen 6 i Bandhagen, från kl 15.00.\n\n";
$bodyUser .= "Dina uppgifter:\n";
$bodyUser .= "Kommer: " . $introUser['attendance'] . "\n";
$bodyUser .= "Gäster: " . $nameLineSafe . "\n";
if ($greetingSafe !== '') {
    $bodyUser .= "Hälsning: " . $greetingSafe . "\n";
}
if ($editToken !== '' && $editBaseUrl !== '') {
    $editLink = rtrim($editBaseUrl, '/') . '?token=' . urlencode($editToken);
    $bodyUser .= "\nDu kan när som helst ändra din anmälan via denna länk:\n" . $editLink . "\n";
}

// Notification to admin
$toAdmin = ADMIN_EMAIL;
$subjectAdmin = 'Ny anmälan: ' . $nameLineSafe . ' – ' . $introUser['attendance'];
$bodyAdmin = "Ny RSVP-anmälan:\n\n";
$bodyAdmin .= "E-post: " . $email . "\n";
$bodyAdmin .= "Svar: " . $introUser['attendance'] . "\n";
$bodyAdmin .= "Antal: " . $numberOfPeople . "\n";
$bodyAdmin .= "Gäster: " . $nameLineSafe . "\n";
$bodyAdmin .= "Hälsning: " . $greetingSafe . "\n";
$bodyAdmin .= "\nInskickat vid: " . date('Y-m-d H:i:s') . "\n";

$sentUser = false;
$sentAdmin = false;
$lastMailerooError = null;

if (MAILEROO_API_KEY !== '') {
    $debugLog = __DIR__ . '/maileroo_debug.log';
    $logMaileroo = static function (string $to, string $subject, int $statusCode, string $responseBody) use ($debugLog): void {
        $line = date('Y-m-d H:i:s') . " | to={$to} | subject=" . str_replace("\n", ' ', $subject) . " | HTTP {$statusCode} | " . str_replace("\n", ' ', trim($responseBody)) . "\n";
        @file_put_contents($debugLog, $line, FILE_APPEND | LOCK_EX);
    };

    // Send via Maileroo API (https://maileroo.com/docs/email-api/send-basic-email/)
    $sendMaileroo = static function (string $toAddress, string $subject, string $plainBody) use ($debugLog, $logMaileroo, &$lastMailerooError): bool {
        $payload = [
            'from' => ['address' => ADMIN_EMAIL, 'display_name' => MAILEROO_FROM_NAME],
            'to' => [['address' => $toAddress]],
            'subject' => $subject,
            'plain' => $plainBody,
        ];
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/json\r\nX-Api-Key: " . MAILEROO_API_KEY,
                'content' => json_encode($payload),
                'timeout' => 10,
            ],
        ]);
        $result = @file_get_contents('https://smtp.maileroo.com/api/v2/emails', false, $ctx);
        $statusCode = 0;
        if (isset($http_response_header[0]) && preg_match('/\d{3}/', $http_response_header[0], $m)) {
            $statusCode = (int) $m[0];
        }
        $responseBody = $result !== false ? $result : (error_get_last()['message'] ?? 'request failed');
        $logMaileroo($toAddress, $subject, $statusCode, $responseBody);

        if ($result === false) {
            $lastMailerooError = 'Request failed (no response). Check maileroo_debug.log.';
            return false;
        }
        $json = json_decode($result, true);
        $ok = isset($json['success']) && $json['success'] === true;
        if (!$ok) {
            $lastMailerooError = isset($json['message']) ? 'Maileroo: ' . $json['message'] : 'Maileroo: ' . substr($responseBody, 0, 200);
        }
        return $ok;
    };
    $sentUser = $sendMaileroo($toUser, $subjectUser, $bodyUser);
    $sentAdmin = $sendMaileroo($toAdmin, $subjectAdmin, $bodyAdmin);
} else {
    $headers = "From: " . ADMIN_EMAIL . "\r\nReply-To: " . ADMIN_EMAIL . "\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    $sentUser = @mail($toUser, $subjectUser, $bodyUser, $headers);
    $sentAdmin = @mail($toAdmin, $subjectAdmin, $bodyAdmin, $headers);
}

if (!$sentUser && !$sentAdmin) {
    http_response_code(500);
    $err = ['ok' => false, 'error' => 'mail_failed'];
    if ($lastMailerooError !== null) {
        $err['detail'] = $lastMailerooError;
    }
    echo json_encode($err);
    exit;
}

echo json_encode(['ok' => true]);
