<?php
/*
 * Run by a cPanel cron job, never by a visitor. Two jobs:
 * 1. Sends submissions that the CRM did not accept the first time.
 * 2. Deletes backup copies older than 'retention_days' in config.php (0 keeps them).
 *
 * cPanel > Cron Jobs, every 15 minutes:
 *   php /home/<cpanel-user>/public_html/api/crm-retry.php
 */

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
require __DIR__ . '/lib.php';
$config = require __DIR__ . '/config.php';
$log = $config['log_file'] ?? '';
if ($log === '') {
    exit;
}

if (crm_enabled($config)) {
    foreach (glob(outbox_dir($config) . '/*.json') ?: [] as $file) {
        $submission = json_decode((string) file_get_contents($file), true);
        if (is_array($submission) && send_to_crm($config['crm'], $submission)) {
            unlink($file);
            echo 'Sent ' . $submission['reference'] . "\n";
        }
    }
}

$days = (int) ($config['retention_days'] ?? 0);
if ($days > 0 && is_file($log)) {
    $since = time() - $days * 86400;
    $fp = fopen($log, 'c+');
    if ($fp && flock($fp, LOCK_EX)) {
        $keep = '';
        while (($line = fgets($fp)) !== false) {
            $received = strtotime((string) (json_decode($line, true)['receivedAt'] ?? ''));
            if ($received === false || $received >= $since) {
                $keep .= $line;
            }
        }
        rewind($fp);
        ftruncate($fp, 0);
        fwrite($fp, $keep);
        fclose($fp);
    }
}
