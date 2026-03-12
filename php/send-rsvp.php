<?php
/**
 * RSVP mail endpoint – bekräftelse till användaren + notis till admin.
 * Ladda upp till One.com (t.ex. webbrot eller egen mapp) och sätt ALLOWED_ORIGINS + ADMIN_EMAIL.
 *
 * Skydd: endast POST, Origin-koll, rate limit per IP, honeypot, validering.
 */
header('Content-Type: application/json; charset=utf-8');

// --- Konfiguration (ändra vid behov) ---
define('ADMIN_EMAIL', 'fifty@shallowdreams.com');
define('ALLOWED_ORIGINS', ['https://shallowdreams.com', 'https://www.shallowdreams.com', 'http://localhost:8080', 'http://localhost:5173']);
define('RATE_LIMIT_MAX', 5);
define('RATE_LIMIT_WINDOW', 3600); // sekunder (1 timme)
define('RATE_LIMIT_DIR', __DIR__ . '/rate_limit');

// --- CORS: tillåt endast våra sidor ---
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

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_json']);
    exit;
}

// Honeypot: fältet "website" ska vara tomt (bottar fyller ofta i det)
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

// Validering
$email = trim($data['email'] ?? '');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_email']);
    exit;
}
$attendance = $data['attendance'] ?? '';
if (!in_array($attendance, ['yes', 'maybe', 'no'], true)) {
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

// Bekräftelsemail till användaren
$toUser = $email;
$subjectUser = 'Tack för din anmälan – Stoffe 50';
$bodyUser = "Hej!\n\nTack för att du anmält dig. Vi har fått ditt svar och återkommer med mer info.\n\n";
$bodyUser .= "Ditt svar: " . $attendance . "\n";
$bodyUser .= "Namn: " . $nameLine . "\n";
if ($greeting !== '') {
    $bodyUser .= "Hälsning: " . $greeting . "\n";
}
if ($editToken !== '' && $editBaseUrl !== '') {
    $editLink = rtrim($editBaseUrl, '/') . '?token=' . urlencode($editToken);
    $bodyUser .= "\nDu kan när som helst ändra din anmälan via denna länk:\n" . $editLink . "\n";
}
$bodyUser .= "\nHör av dig om något var fel.\n";

$headers = "From: " . ADMIN_EMAIL . "\r\nReply-To: " . ADMIN_EMAIL . "\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sentUser = @mail($toUser, $subjectUser, $bodyUser, $headers);

// Notis till admin
$toAdmin = ADMIN_EMAIL;
$subjectAdmin = 'Ny anmälan: ' . $nameLine . ' – ' . $attendance;
$bodyAdmin = "Ny RSVP-anmälan:\n\n";
$bodyAdmin .= "E-post: " . $email . "\n";
$bodyAdmin .= "Svar: " . $attendance . "\n";
$bodyAdmin .= "Antal: " . $numberOfPeople . "\n";
$bodyAdmin .= "Namn: " . $nameLine . "\n";
$bodyAdmin .= "Hälsning: " . $greeting . "\n";
$bodyAdmin .= "\nTidpunkt: " . date('Y-m-d H:i:s') . "\n";

$sentAdmin = @mail($toAdmin, $subjectAdmin, $bodyAdmin, $headers);

if (!$sentUser && !$sentAdmin) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail_failed']);
    exit;
}

echo json_encode(['ok' => true]);
