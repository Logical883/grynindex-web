<?php
/*
 * Gryn Index enquiry endpoint (cPanel / PHP 7.4+).
 *
 * Receives every website form as JSON (enquiries, event registrations, readiness
 * assessments, budget plans), checks it, gives it a reference, emails the right team,
 * acknowledges the sender, keeps a backup copy and passes it to the CRM once connected.
 *
 * Upload this file, lib.php and config.php to e.g. public_html/api/. The website's
 * VITE_ENQUIRY_ENDPOINT is then https://<domain>/api/enquiry.php
 */

declare(strict_types=1);

require __DIR__ . '/lib.php';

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

$type = is_string($data['enquiryType'] ?? null) ? $data['enquiryType'] : '';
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
$source = [];
foreach (source_fields() as $key => $label) {
    $value = is_string($data[$key] ?? null) ? mb_substr(clean_text($data[$key]), 0, 200) : '';
    if ($value !== '') {
        $source[$key] = $value;
    }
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
$reference = new_reference($form['code']);
$receivedAt = gmdate('c');
$subject = $form['subject'] . ': ' . $clean[$form['name']] . ' (' . $reference . ')';
$lines = [];
foreach ($form['fields'] as $key => [$label]) {
    if ($clean[$key] !== '') {
        $lines[] = $label . ":\n" . $clean[$key] . "\n";
    }
}
$submittedAt = gmdate('Y-m-d H:i') . ' UTC';
$sourceLines = [];
foreach ($source as $key => $value) {
    $sourceLines[] = source_fields()[$key] . ': ' . $value;
}
$body = $form['subject'] . "\nReference: " . $reference . "\nReceived " . $submittedAt . " from the website.\n\n" . implode("\n", $lines)
    . ($sourceLines ? "\nWhere this came from\n" . implode("\n", $sourceLines) . "\n" : '')
    . "\nReply to this email to respond to " . $clean['email'] . ".\n";

// A form without its own recipients goes to the institutional or the student team.
$fallback = in_array($type, ['institution', 'agent'], true) ? 'institution' : 'student';
$recipients = $config['recipients'][$type] ?? $config['recipients'][$fallback];
$sent = send_mail($config, $recipients, $subject, $body, $clean['email']);

/* ---------- Pass it to the CRM, if connected ---------- */
$submission = [
    'reference' => $reference, 'type' => $type, 'submittedAt' => $receivedAt,
    'privacyAccepted' => true, 'source' => $source, 'fields' => $clean,
];
$inCrm = null;
if (crm_enabled($config)) {
    $inCrm = send_to_crm($config['crm'], $submission);
}

// Always keep a copy, even if delivery failed.
write_log($config['log_file'] ?? '', $submission + [
    'receivedAt' => $receivedAt, 'emailed' => $sent, 'crm' => $inCrm,
    'ipHash' => substr(hash('sha256', $ip), 0, 16),
]);

if (!$sent && $inCrm !== true) {
    // Nobody has been told about it, so the visitor is asked to try again.
    respond(502, ['ok' => false, 'error' => 'Your enquiry could not be delivered. Please try again later.']);
}
if ($inCrm === false) {
    queue_for_crm($config, $submission); // the team has the email; crm-retry.php sends it later
}

record_enquiry($ip, $config['rate_limit']);

/* ---------- Acknowledge the enquirer ---------- */
if (!empty($config['send_acknowledgement'])) {
    $ack = preg_replace_callback('/\{(\w+)\}/', fn($m) => ack_safe($clean[$m[1]] ?? ''), $form['ack']);
    send_mail($config, [$clean['email']], $form['ackSubject'], "Dear " . ack_safe($clean[$form['greeting']]) . ",\n\n" . $ack . "\n\nYour reference: " . $reference . "\n\nGryn Index\n");
}

respond(200, ['ok' => true, 'reference' => $reference]);
