<?php
// Copy this file to config.php (in the same folder on the server) and fill it in.
// config.php is not committed to git: it holds addresses and, optionally, SMTP details.

return [
    // Sites allowed to send enquiries here (no trailing slash). Add the live domain,
    // the www version, and the Vercel preview address if the site is hosted there.
    'allowed_origins' => [
        'https://grynindexedu.com',
        'https://www.grynindexedu.com',
        'http://localhost:5180',
    ],

    // Who receives each type of enquiry. Several addresses are allowed.
    'recipients' => [
        'student'     => ['admission@grynindexedu.com'],
        'institution' => ['info@grynindexedu.com'],
    ],

    // Sender shown on notification emails. Use a mailbox on this cPanel domain,
    // otherwise providers are likely to mark the email as spam.
    'from_email' => 'no-reply@grynindexedu.com',
    'from_name'  => 'Gryn Index Website',

    // Send the enquirer a short "we have received your enquiry" email.
    'send_acknowledgement' => true,

    // Each enquiry is also appended here as one JSON line, as a backup copy.
    // Keep it OUTSIDE public_html so it can never be downloaded.
    'log_file' => __DIR__ . '/../../enquiries/enquiries.jsonl',

    // Basic abuse limits per visitor IP address.
    'rate_limit' => ['max' => 5, 'per_seconds' => 600],

    // SMTP (recommended). Leave 'host' empty to use PHP's built-in mail().
    // In cPanel: Email Accounts > Connect Devices shows these settings.
    'smtp' => [
        'host'       => '',            // e.g. mail.grynindexedu.com
        'port'       => 465,           // 465 = SSL, 587 = STARTTLS
        'secure'     => 'ssl',         // 'ssl' or 'tls'
        'username'   => '',            // e.g. no-reply@grynindexedu.com
        'password'   => '',
    ],
];
