<?php
/*
 * Gryn Index enquiry endpoint (cPanel / PHP 7.4+).
 *
 * Receives the website's student and institutional enquiry forms as JSON,
 * checks them, emails them to the right team, optionally acknowledges the
 * enquirer, and keeps a backup copy of every enquiry.
 *
 * Upload this file and config.php to e.g. public_html/api/. The website's
 * VITE_ENQUIRY_ENDPOINT is then https://<domain>/api/enquiry.php
 */

declare(strict_types=1);

const MAX_BODY_BYTES = 20000;

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    respond(500, ['ok' => false, 'error' => 'Server is not configured.']);
}
$config = require $configFile;

/* ---------- Cross-origin requests from the website ---------- */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    if (!in_array($origin, $config['allowed_origins'], true)) {
        respond(403, ['ok' => false, 'error' => 'Origin not allowed.']);
    }
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Use POST.']);
}

/* ---------- Read and check the request ---------- */
$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'error' => 'Enquiry is too large.']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid request.']);
}

// Hidden honeypot field: people never fill it in, bots usually do. Pretend success.
if (!empty($data['website_url'])) {
    respond(200, ['ok' => true]);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
if (!within_rate_limit($ip, $config['rate_limit'])) {
    respond(429, ['ok' => false, 'error' => 'Too many enquiries. Please try again later.']);
}

$type = $data['enquiryType'] ?? '';
$forms = form_definitions();
if (!isset($forms[$type])) {
    respond(400, ['ok' => false, 'error' => 'Unknown enquiry type.']);
}
$form = $forms[$type];

$clean = [];
$missing = [];
foreach ($form['fields'] as $key => [$label, $required]) {
    $value = $data[$key] ?? '';
    if (is_array($value)) {
        $value = implode(', ', array_map('clean_text', array_slice(array_filter($value, 'is_string'), 0, 20)));
    } elseif (is_string($value) || is_numeric($value)) {
        $value = clean_text((string) $value);
    } else {
        $value = '';
    }
    if ($required && $value === '') {
        $missing[] = $label;
    }
    $clean[$key] = $value;
}
if (($data['privacyAccepted'] ?? '') !== 'yes') {
    $missing[] = 'Privacy notice acknowledgement';
}
if ($missing) {
    respond(422, ['ok' => false, 'error' => 'Missing: ' . implode(', ', $missing)]);
}
if (!filter_var($clean['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}

/* ---------- Notify the team ---------- */
$name = $type === 'student' ? $clean['fullName'] : $clean['institutionName'];
$subject = $form['subject'] . ': ' . $name;
$lines = [];
foreach ($form['fields'] as $key => [$label]) {
    if ($clean[$key] !== '') {
        $lines[] = $label . ":\n" . $clean[$key] . "\n";
    }
}
$submittedAt = gmdate('Y-m-d H:i') . ' UTC';
$body = $form['subject'] . "\nReceived " . $submittedAt . " from the website.\n\n" . implode("\n", $lines)
    . "\nReply to this email to respond to " . $clean['email'] . ".\n";

$sent = send_mail($config, $config['recipients'][$type], $subject, $body, $clean['email']);

// Always keep a copy, even if email delivery failed.
write_log($config['log_file'] ?? '', [
    'type' => $type, 'receivedAt' => gmdate('c'), 'emailed' => $sent,
    'ipHash' => substr(hash('sha256', $ip), 0, 16), 'fields' => $clean,
]);

if (!$sent) {
    respond(502, ['ok' => false, 'error' => 'Your enquiry could not be delivered. Please try again later.']);
}

record_enquiry($ip, $config['rate_limit']);

/* ---------- Acknowledge the enquirer ---------- */
if (!empty($config['send_acknowledgement'])) {
    $greeting = $type === 'student' ? $clean['fullName'] : $clean['contactName'];
    send_mail($config, [$clean['email']], $form['ackSubject'], "Dear " . $greeting . ",\n\n" . $form['ack'] . "\n\nGryn Index\n");
}

respond(200, ['ok' => true]);


/* =========================================================
   Helpers
   ========================================================= */

function form_definitions(): array
{
    return [
        'student' => [
            'subject' => 'New student enquiry',
            'ackSubject' => 'We have received your enquiry | Gryn Index',
            'ack' => "Thank you for taking the first step towards your international education journey with Gryn Index.\n\nWe have received your enquiry. A member of our counselling team will review the information provided and contact you regarding the appropriate next steps.",
            'fields' => [
                // key => [label, required]
                'fullName' => ['Full name', true],
                'email' => ['Email address', true],
                'phone' => ['Telephone number', true],
                'country' => ['Country of residence', true],
                'applyingFrom' => ['Applying from', true],
                'qualification' => ['Highest completed qualification', true],
                'destination' => ['Preferred study destination', true],
                'level' => ['Intended level of study', true],
                'course' => ['Preferred course or subject area', true],
                'intake' => ['Intended intake', true],
                'budget' => ['Indicative education budget', true],
                'method' => ['Preferred consultation method', true],
                'message' => ['Additional information', false],
                'programmeUniversity' => ['Checking eligibility for (university)', false],
                'programmeCourse' => ['Checking eligibility for (course)', false],
                'programmeIntake' => ['Checking eligibility for (intake)', false],
            ],
        ],
        'institution' => [
            'subject' => 'New institutional enquiry',
            'ackSubject' => 'We have received your institutional enquiry | Gryn Index',
            'ack' => "Thank you for your interest in working with Gryn Index.\n\nWe have received your institutional enquiry. Our team will review your requirements and contact you to discuss potential areas of collaboration.",
            'fields' => [
                'institutionName' => ['Institution name', true],
                'institutionWebsite' => ['Institution website', true],
                'country' => ['Country', true],
                'contactName' => ['Contact person', true],
                'jobTitle' => ['Job title', true],
                'email' => ['Official email address', true],
                'phone' => ['Telephone number', true],
                'markets' => ['Markets of interest', true],
                'services' => ['Services of interest', true],
                'objectives' => ['Institutional objectives', true],
                'message' => ['Additional information', false],
            ],
        ],
    ];
}

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

/* Trim, drop control characters (keeping new lines) and cap the length. */
function clean_text(string $s): string
{
    $s = preg_replace('/[^\P{C}\n]/u', '', $s) ?? '';
    return mb_substr(trim($s), 0, 4000);
}

/* Header values must never contain line breaks (header injection). */
function header_safe(string $s): string
{
    return trim(str_replace(["\r", "\n"], ' ', $s));
}

/* Recent delivered enquiries from this visitor (by IP), within the time window. */
function rate_file(string $ip): string
{
    return sys_get_temp_dir() . '/gi-enquiry-' . hash('sha256', $ip);
}

function recent_enquiries(string $ip, array $limit): array
{
    $file = rate_file($ip);
    $since = time() - $limit['per_seconds'];
    $times = is_file($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
    return array_values(array_filter($times, fn($t) => is_int($t) && $t > $since));
}

function within_rate_limit(string $ip, array $limit): bool
{
    return count(recent_enquiries($ip, $limit)) < $limit['max'];
}

/* Only delivered enquiries count, so a visitor correcting a mistake is not penalised. */
function record_enquiry(string $ip, array $limit): void
{
    $times = recent_enquiries($ip, $limit);
    $times[] = time();
    file_put_contents(rate_file($ip), json_encode($times), LOCK_EX);
}

function write_log(string $path, array $entry): void
{
    if ($path === '') {
        return;
    }
    $dir = dirname($path);
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    @file_put_contents($path, json_encode($entry, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
}

function send_mail(array $config, array $to, string $subject, string $body, string $replyTo = ''): bool
{
    $to = array_values(array_filter($to, fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL)));
    if (!$to) {
        return false;
    }
    $fromEmail = header_safe($config['from_email']);
    $fromName = header_safe($config['from_name']);
    $encodedSubject = '=?UTF-8?B?' . base64_encode(header_safe($subject)) . '?=';
    $headers = [
        'From: ' . '=?UTF-8?B?' . base64_encode($fromName) . '?= <' . $fromEmail . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $headers[] = 'Reply-To: ' . header_safe($replyTo);
    }
    $body = str_replace(["\r\n", "\r"], "\n", $body);

    if (empty($config['smtp']['host'])) {
        return mail(implode(', ', $to), $encodedSubject, $body, implode("\r\n", $headers), '-f' . $fromEmail);
    }
    return smtp_send($config['smtp'], $fromEmail, $to, $encodedSubject, $headers, $body);
}

/* Minimal authenticated SMTP client (SSL on 465 or STARTTLS on 587). */
function smtp_send(array $smtp, string $from, array $to, string $subject, array $headers, string $body): bool
{
    $secure = $smtp['secure'] ?? 'ssl';
    $host = ($secure === 'ssl' ? 'ssl://' : '') . $smtp['host'];
    $fp = @stream_socket_client($host . ':' . (int) $smtp['port'], $errno, $errstr, 15);
    if (!$fp) {
        error_log("Enquiry SMTP connect failed: $errstr");
        return false;
    }
    stream_set_timeout($fp, 15);
    $read = function () use ($fp): string {
        $out = '';
        while (($line = fgets($fp, 515)) !== false) {
            $out .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        return $out;
    };
    $cmd = function (string $c, array $ok) use ($fp, $read): bool {
        fwrite($fp, $c . "\r\n");
        $reply = $read();
        if (!in_array((int) substr($reply, 0, 3), $ok, true)) {
            error_log('Enquiry SMTP error after "' . explode(' ', $c)[0] . '": ' . trim($reply));
            return false;
        }
        return true;
    };

    $hostname = $_SERVER['SERVER_NAME'] ?? 'localhost';
    $ok = (int) substr($read(), 0, 3) === 220 && $cmd('EHLO ' . $hostname, [250]);
    if ($ok && $secure === 'tls') {
        $ok = $cmd('STARTTLS', [220])
            && stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)
            && $cmd('EHLO ' . $hostname, [250]);
    }
    $ok = $ok && $cmd('AUTH LOGIN', [334])
        && $cmd(base64_encode($smtp['username']), [334])
        && $cmd(base64_encode($smtp['password']), [235])
        && $cmd('MAIL FROM:<' . $from . '>', [250]);
    foreach ($to as $rcpt) {
        $ok = $ok && $cmd('RCPT TO:<' . $rcpt . '>', [250, 251]);
    }
    if ($ok && $cmd('DATA', [354])) {
        $message = implode("\r\n", array_merge($headers, [
            'To: ' . implode(', ', $to),
            'Subject: ' . $subject,
            'Date: ' . date('r'),
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . explode('@', $from)[1] . '>',
        ])) . "\r\n\r\n" . str_replace("\n", "\r\n", $body);
        // Dot-stuffing: a line that starts with "." must be doubled.
        $message = preg_replace('/^\./m', '..', $message);
        $ok = $cmd($message . "\r\n.", [250]);
    } else {
        $ok = false;
    }
    $cmd('QUIT', [221]);
    fclose($fp);
    return $ok;
}
