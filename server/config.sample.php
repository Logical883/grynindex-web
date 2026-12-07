<?php
// Copy this file to config.php (in the same folder on the server) and fill it in.
// config.php is not committed to git: it holds addresses and, optionally, SMTP details.

return [
    // Sites allowed to send enquiries here (no trailing slash). Add the live domain,
    // the www version, and the Vercel preview address if the site is hosted there.
    'allowed_origins' => [
        'https://grynindexedu.com',
        'https://www.grynindexedu.com',
    ],

    // Who receives each type of submission. Several addresses are allowed. Optional extra keys:
    // general, agent, readiness, budget, event. Without its own entry, 'agent' goes to the
    // institution address and the others go to the student address. Everything currently goes
    // to the no-reply mailbox (check it in cPanel > Email Accounts > Check Email).
    'recipients' => [
        'student'     => ['no-reply@grynindexedu.com'],
        'institution' => ['no-reply@grynindexedu.com'],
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

    // Backup copies older than this are deleted by crm-retry.php. 0 keeps them until a
    // retention period has been agreed.
    'retention_days' => 0,

    // CRM (optional). Leave 'url' empty until the CRM developer supplies the HTTPS address
    // and access token. See docs/crm-integration.md.
    'crm' => [
        'url'   => '',
        'token' => '', // type it on the server only
    ],

    // Basic abuse limits per visitor IP address.
    'rate_limit' => ['max' => 5, 'per_seconds' => 600],

    // SMTP (recommended). Leave 'host' empty to use PHP's built-in mail().
    // In cPanel: Email Accounts > Connect Devices shows these settings.
    'smtp' => [
        'host'       => 'mail.grynindexedu.com', // see Connect Devices > Outgoing Server
        'port'       => 465,                     // 465 = SSL, 587 = STARTTLS
        'secure'     => 'ssl',                   // 'ssl' or 'tls'
        'username'   => 'no-reply@grynindexedu.com',
        'password'   => '',                      // the mailbox password: type it on the server only
    ],
];
