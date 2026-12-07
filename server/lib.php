<?php
// Shared functions for enquiry.php and crm-retry.php. Not a page: .htaccess blocks it.

declare(strict_types=1);

function form_definitions(): array
{
    $contact = [
        // key => [label, required]
        'fullName' => ['Full name', true],
        'email' => ['Email address', true],
        'phone' => ['Telephone number', true],
        'country' => ['Country of residence', true],
    ];
    $counsellor = 'A member of our counselling team will review the information provided and contact you regarding the appropriate next steps.';
    return [
        'student' => [
            'code' => 'S', 'name' => 'fullName', 'greeting' => 'fullName',
            'subject' => 'New student enquiry',
            'ackSubject' => 'We have received your enquiry | Gryn Index',
            'ack' => "Thank you for taking the first step towards your international education journey with Gryn Index.\n\nWe have received your enquiry. " . $counsellor,
            'fields' => $contact + [
                'qualification' => ['Highest completed qualification', true],
                'level' => ['Intended level of study', true],
                'course' => ['Preferred programme or subject', true],
                'destination' => ['Preferred destination', true],
                'intake' => ['Intended intake', true],
                'method' => ['Preferred consultation method', true],
                'budget' => ['Indicative education budget', false],
                'message' => ['Additional information', false],
                'programmeUniversity' => ['Checking eligibility for (university)', false],
                'programmeCourse' => ['Checking eligibility for (course)', false],
                'programmeIntake' => ['Checking eligibility for (intake)', false],
            ],
        ],
        'institution' => [
            'code' => 'I', 'name' => 'institutionName', 'greeting' => 'contactName',
            'subject' => 'New institutional enquiry',
            'ackSubject' => 'We have received your institutional enquiry | Gryn Index',
            'ack' => "Thank you for your interest in Gryn Index.\n\nWe look forward to understanding your institutional objectives and exploring appropriate collaboration opportunities.\n\nA member of our team will contact you using the information provided.",
            'fields' => [
                'institutionName' => ['Institution or organisation name', true],
                'institutionWebsite' => ['Institution website', true],
                'contactName' => ['Contact person', true],
                'jobTitle' => ['Job title', true],
                'email' => ['Professional email address', true],
                'phone' => ['Telephone number', false],
                'country' => ['Country', true],
                'markets' => ['Markets of interest', true],
                'services' => ['Services of interest', true],
                'objectives' => ['Institutional objectives', true],
            ],
        ],
        'general' => [
            'code' => 'G', 'name' => 'fullName', 'greeting' => 'fullName',
            'subject' => 'New general enquiry',
            'ackSubject' => 'We have received your enquiry | Gryn Index',
            'ack' => "Thank you for contacting Gryn Index.\n\nWe have received your message. A member of our team will contact you using the information provided.",
            'fields' => [
                'topic' => ['Enquiry about', true],
                'fullName' => ['Full name', true],
                'email' => ['Email address', true],
                'phone' => ['Telephone number', false],
                'country' => ['Country', true],
                'message' => ['Message', true],
            ],
        ],
        'agent' => [
            'code' => 'A', 'name' => 'organisation', 'greeting' => 'fullName',
            'subject' => 'New agent enquiry',
            'ackSubject' => 'We have received your enquiry | Gryn Index',
            'ack' => "Thank you for your interest in working with Gryn Index.\n\nWe have received your message. A member of our team will contact you using the information provided.",
            'fields' => $contact + [
                'organisation' => ['Company or organisation', true],
                'message' => ['Recruitment experience', true],
            ],
        ],
        'readiness' => [
            'code' => 'R', 'name' => 'fullName', 'greeting' => 'fullName',
            'subject' => 'New student readiness assessment',
            'ackSubject' => 'We have received your readiness assessment | Gryn Index',
            'ack' => "Thank you for completing the student readiness assessment.\n\n" . $counsellor,
            'fields' => $contact + [
                'result' => ['Result shown to the student', true],
                'qualification' => ['Educational background', true],
                'level' => ['Intended qualification level', true],
                'course' => ['Preferred programme', false],
                'destination' => ['Preferred destination', true],
                'career' => ['Career objectives', true],
                'intake' => ['Intended intake', true],
                'budget' => ['Budget preparation', true],
                'funding' => ['Funding arrangements', true],
                'english' => ['English language readiness', true],
                'documents' => ['Documentation readiness', true],
            ],
        ],
        'budget' => [
            'code' => 'B', 'name' => 'fullName', 'greeting' => 'fullName',
            'subject' => 'New education budget plan',
            'ackSubject' => 'We have received your budget plan | Gryn Index',
            'ack' => "Thank you for sharing your education budget plan.\n\nA member of our counselling team will contact you to discuss it. The figures are indicative estimates for planning purposes only.",
            'fields' => $contact + [
                'destination' => ['Study destination', true],
                'duration' => ['Programme duration', true],
                'currency' => ['Currency of all amounts', true],
                'tuition' => ['Tuition fees per year', false],
                'accommodation' => ['Accommodation per year', false],
                'living' => ['Living expenses per year', false],
                'travel' => ['Travel per year', false],
                'insurance' => ['Health insurance per year', false],
                'oneOff' => ['Application and visa costs (once)', false],
                'scholarship' => ['Scholarships per year', false],
                'funding' => ['Personal or sponsor funding (whole programme)', false],
                'firstYearTotal' => ['Estimated first-year costs', true],
                'programmeTotal' => ['Estimated total programme costs', true],
                'availableFunding' => ['Available funding', true],
                'fundingGap' => ['Indicative funding gap', true],
                'exchangeRate' => ['Exchange rate used', false],
            ],
        ],
        'event' => [
            'code' => 'E', 'name' => 'fullName', 'greeting' => 'fullName',
            'subject' => 'New event registration',
            'ackSubject' => 'Your event registration | Gryn Index',
            'ack' => "Thank you for registering for {eventTitle}.\n\nDate and time: {eventDate}\nLocation: {eventLocation}\n\nWe will contact you if anything changes.",
            'fields' => [
                'eventTitle' => ['Event', true],
                'eventDate' => ['Date and time', true],
                'eventLocation' => ['Location', true],
                'eventSlug' => ['Event page', true],
            ] + $contact + [
                'attendingAs' => ['Attending as', true],
                'message' => ['Note', false],
            ],
        ],
    ];
}

/* How the visitor found the website; optional for every form. */
function source_fields(): array
{
    return [
        'sourcePage' => 'Sent from page',
        'sourceLanding' => 'First page visited',
        'sourceReferrer' => 'Referring website',
        'sourceName' => 'Campaign source',
        'sourceMedium' => 'Campaign medium',
        'sourceCampaign' => 'Campaign name',
    ];
}

/* e.g. GI-S-20261207-7K3QXM. No 0/O or 1/I, so it can be read out over the phone. */
function new_reference(string $code): string
{
    $alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    $random = '';
    for ($i = 0; $i < 6; $i++) {
        $random .= $alphabet[random_int(0, strlen($alphabet) - 1)];
    }
    return 'GI-' . $code . '-' . gmdate('Ymd') . '-' . $random;
}

/* ---------- CRM ----------
 * Sends one submission to the CRM as JSON over HTTPS. The address and token live only in
 * config.php. The reference doubles as the Idempotency-Key, so a retry is never a duplicate. */
function crm_enabled(array $config): bool
{
    return strpos((string) ($config['crm']['url'] ?? ''), 'https://') === 0
        || !empty($config['crm']['allow_http_for_testing']) && !empty($config['crm']['url']);
}

function send_to_crm(array $crm, array $submission): bool
{
    $submission['source'] = (object) $submission['source']; // {} rather than [] when empty
    $context = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => implode("\r\n", [
            'Content-Type: application/json',
            'Accept: application/json',
            'Authorization: Bearer ' . header_safe((string) ($crm['token'] ?? '')),
            'Idempotency-Key: ' . $submission['reference'],
        ]),
        'content' => json_encode($submission, JSON_UNESCAPED_UNICODE),
        'timeout' => 8,
        'ignore_errors' => true,
        'follow_location' => 0,
    ]]);
    $reply = @file_get_contents($crm['url'], false, $context);
    // PHP 8.4 added the function; older versions set the variable instead.
    $headers = function_exists('http_get_last_response_headers') ? (http_get_last_response_headers() ?? []) : ($http_response_header ?? []);
    $status = $reply === false ? 0 : (int) (explode(' ', $headers[0] ?? '')[1] ?? 0);
    if ($status < 200 || $status > 299) {
        error_log('Enquiry CRM: ' . $submission['reference'] . ' not accepted (HTTP ' . $status . ')');
        return false;
    }
    return true;
}

/* Submissions the CRM has not accepted yet wait here, outside public_html, for crm-retry.php. */
function outbox_dir(array $config): string
{
    return dirname($config['log_file'] ?? '') . '/crm-outbox';
}

function queue_for_crm(array $config, array $submission): void
{
    if (empty($config['log_file'])) {
        return;
    }
    $dir = outbox_dir($config);
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    @file_put_contents($dir . '/' . $submission['reference'] . '.json', json_encode($submission, JSON_UNESCAPED_UNICODE), LOCK_EX);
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

/* Visitor text repeated in an acknowledgement: one short line without web addresses, so the
   form cannot be used to send someone else an advert. */
function ack_safe(string $s): string
{
    $s = preg_replace('~(https?://|www\.)\S*~i', '', header_safe($s)) ?? '';
    return trim(mb_substr($s, 0, 160));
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
