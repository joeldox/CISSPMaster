<?php
// Handles the contact form. Emails the message to the site owner only. Nothing is sent to the visitor.
// A copy is also appended to a CSV outside the public folder, so nothing is lost if email fails.

const CONTACT_TO = 'cdavis' . '@' . 'examnav' . '.com'; // split so address scrapers reading the repo don't pick it up
const MAIL_FROM  = 'CISSP Master <noreply@cisspmaster.com>';
const TOPICS     = ['General question', 'Correction to the course', 'Privacy request'];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /contact/', true, 303);
    exit;
}

function field(string $name, int $max = 200): string {
    $v = isset($_POST[$name]) && is_string($_POST[$name]) ? $_POST[$name] : '';
    $v = trim(preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', '', $v)); // keep newlines only (for the message)
    return mb_substr($v, 0, $max);
}
function oneLine(string $v): string { return trim(preg_replace('/[\r\n]+/', ' ', $v)); }
function e(string $v): string { return htmlspecialchars($v, ENT_QUOTES, 'UTF-8'); }

// Spreadsheet apps treat cells starting with = + - @ as formulas. Prefix those so a submission can't plant one in the CSV.
function csvSafe(array $row): array {
    return array_map(fn($v) => preg_match('/^[=+\-@\t\r]/', (string) $v) ? "'" . $v : $v, $row);
}

// The visitor's IP. Cloudways sits behind a proxy, so use the forwarded address when REMOTE_ADDR is a private one.
function clientIp(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $first = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
        if (filter_var($first, FILTER_VALIDATE_IP)) $ip = $first;
    }
    return $ip;
}

// Simple spam brake: at most $max submissions per hour from one address. Stores only a hash of the IP.
function rateLimited(string $bucket, int $max = 5, int $window = 3600): bool {
    $dir = dirname(__DIR__) . '/private_html';
    if (!is_dir($dir) || !is_writable($dir)) $dir = sys_get_temp_dir();
    $fh = @fopen($dir . '/cissp-ratelimit-' . $bucket . '.json', 'c+');
    if (!$fh) return false;
    flock($fh, LOCK_EX);
    $now = time();
    $key = hash('sha256', clientIp());
    $data = json_decode(stream_get_contents($fh) ?: '{}', true) ?: [];
    foreach ($data as $k => $times) {
        $data[$k] = array_values(array_filter((array) $times, fn($t) => $t > $now - $window));
        if (!$data[$k]) unset($data[$k]);
    }
    $limited = count($data[$key] ?? []) >= $max;
    if (!$limited) $data[$key][] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($data));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    return $limited;
}

function page(string $title, string $html, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
       . '<meta name="robots" content="noindex"><title>' . e($title) . ' | CISSP Master</title>'
       . '<link rel="stylesheet" href="/assets/site.css"></head><body>'
       . '<header class="site-header"><div class="wrap header-inner"><a class="logo" href="/"><i class="logo-mark" aria-hidden="true"></i><b>CISSP<span>MASTER</span></b></a></div></header>'
       . '<main class="wrap content narrow">' . $html . '</main></body></html>';
    exit;
}

$thanks = '<h1>Thanks, your message is in</h1><p class="lead">We’ll reply by email.</p><p><a class="btn" href="/">Back to the free course</a></p>';

// Bots fill the hidden "website" field. Pretend it worked.
if (field('website') !== '') page('Message sent', $thanks);

$name    = oneLine(field('name', 120));
$email   = oneLine(field('email', 160));
$topic   = oneLine(field('topic', 60));
$message = field('message', 4000);

$errors = [];
if ($name === '')                               $errors[] = 'Please enter your name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Please enter a valid email address.';
if (!in_array($topic, TOPICS, true))            $errors[] = 'Please choose a topic.';
if ($message === '')                            $errors[] = 'Please write a message.';

if ($errors) {
    $list = '<ul>' . implode('', array_map(fn($m) => '<li>' . e($m) . '</li>', $errors)) . '</ul>';
    page('Check your message', '<h1>A few things to fix</h1>' . $list . '<p><a class="btn" href="javascript:history.back()">Go back to the form</a></p>', 422);
}

if (rateLimited('contact')) {
    page('Please try again later', '<h1>Too many submissions</h1><p class="lead">We’ve received several messages from your connection in the last hour. Please try again a little later.</p><p><a class="btn" href="/">Back to the free course</a></p>', 429);
}

$when = gmdate('Y-m-d H:i:s') . ' UTC';
$ip   = clientIp();

$body = "New message from the cisspmaster.com contact form\n\n"
      . "Name: $name\nEmail: $email\nTopic: $topic\n\n"
      . "Message:\n$message\n\n"
      . "Submitted: $when\nIP: $ip\n";
$subject = 'CISSP Master contact: ' . $topic . ' from ' . $name;
$headers = 'From: ' . MAIL_FROM . "\r\n"
         . 'Reply-To: ' . $email . "\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";
$sent = @mail(CONTACT_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-fnoreply@cisspmaster.com');

// Backup copy, outside the public web folder (Cloudways: private_html next to public_html).
$dir = dirname(__DIR__) . '/private_html';
$saved = false;
if (is_dir($dir) && is_writable($dir)) {
    $file = $dir . '/cissp-contact.csv';
    $fh = @fopen($file, 'a');
    if ($fh) {
        if (flock($fh, LOCK_EX)) {
            clearstatcache();
            if (filesize($file) === 0) fputcsv($fh, ['submitted', 'name', 'email', 'topic', 'message', 'emailed']);
            fputcsv($fh, csvSafe([$when, $name, $email, $topic, $message, $sent ? 'yes' : 'no']));
            flock($fh, LOCK_UN);
            $saved = true;
        }
        fclose($fh);
    }
}

if (!$sent && !$saved) {
    page('Something went wrong', '<h1>Sorry, that didn’t go through</h1><p class="lead">Your message couldn’t be sent. Please try again in a few minutes.</p><p><a class="btn" href="javascript:history.back()">Go back to the form</a></p>', 500);
}

page('Message sent', $thanks);
