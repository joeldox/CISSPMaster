<?php
// Handles the "Compare CISSP training options" form.
// Emails each request to the site owner only. Nothing is sent to the visitor or to any provider.
// A copy of each request is also appended to a CSV outside the public folder, so nothing is lost if email fails.

// Split so address scrapers reading the repo don't pick it up.
const LEAD_TO   = 'cdavis' . '@' . 'examnav' . '.com';
const MAIL_FROM = 'CISSP Master <noreply@cisspmaster.com>';

// Must match VENDORS in src/site.mjs.
const VENDORS = [
    'training-camp' => 'Training Camp',
    'career-camps'  => 'Career Camps',
    'examnav'       => 'ExamNav',
    'intrinsec'     => 'Intrinsec Security',
];
const CHOICES = [
    'format'   => ['Live online class', 'In person bootcamp', 'Self paced course', 'Not sure yet'],
    'timeline' => ['Within 1 month', '1 to 3 months', '3 to 6 months', 'Just researching'],
    'payer'    => ['Me', 'My employer', 'Government or military benefit', 'Not sure'],
];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /request-training/', true, 303);
    exit;
}

function field(string $name, int $max = 200): string {
    $v = isset($_POST[$name]) && is_string($_POST[$name]) ? $_POST[$name] : '';
    $v = trim(preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', '', $v)); // keep newlines only (for notes)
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

// Bots fill the hidden "website" field. Pretend it worked.
if (field('website') !== '') {
    page('Request sent', '<h1>Thanks, your request is in</h1><p class="lead">We’ll be in touch soon.</p><p><a class="btn" href="/">Back to the free course</a></p>');
}

$first    = oneLine(field('first_name', 80));
$last     = oneLine(field('last_name', 80));
$email    = oneLine(field('email', 160));
$phone    = oneLine(field('phone', 40));
$notes    = field('notes', 2000);
$consent  = field('consent') !== '';
$picked   = [];
foreach ((array)($_POST['vendors'] ?? []) as $id) {
    if (is_string($id) && isset(VENDORS[$id])) $picked[$id] = VENDORS[$id];
}
$answers = [];
foreach (CHOICES as $key => $allowed) {
    $v = oneLine(field($key, 80));
    $answers[$key] = in_array($v, $allowed, true) ? $v : '';
}

$errors = [];
if ($first === '' || $last === '')                  $errors[] = 'Please enter your first and last name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))      $errors[] = 'Please enter a valid email address.';
if ($answers['format'] === '' || $answers['timeline'] === '') $errors[] = 'Please tell us how and when you want to learn.';
if (!$picked)                                        $errors[] = 'Please choose at least one training provider.';
if (!$consent)                                       $errors[] = 'Please check the consent box so we can share your request.';

if ($errors) {
    $list = '<ul>' . implode('', array_map(fn($m) => '<li>' . e($m) . '</li>', $errors)) . '</ul>';
    page('Check your request', '<h1>A few things to fix</h1>' . $list . '<p><a class="btn" href="javascript:history.back()">Go back to the form</a></p>', 422);
}

if (rateLimited('request')) {
    page('Please try again later', '<h1>Too many submissions</h1><p class="lead">We’ve received several messages from your connection in the last hour. Please try again a little later.</p><p><a class="btn" href="/">Back to the free course</a></p>', 429);
}

$when = gmdate('Y-m-d H:i:s') . ' UTC';
$ip   = clientIp();
$providers = implode(', ', $picked);

$body = "New CISSP training request from cisspmaster.com\n\n"
      . "Name: $first $last\n"
      . "Email: $email\n"
      . "Phone: " . ($phone !== '' ? $phone : '(not given)') . "\n\n"
      . "How they want to learn: {$answers['format']}\n"
      . "When they want to test: {$answers['timeline']}\n"
      . "Who is paying: " . ($answers['payer'] !== '' ? $answers['payer'] : '(not given)') . "\n\n"
      . "Providers they agreed to be contacted by: $providers\n\n"
      . "Notes:\n" . ($notes !== '' ? $notes : '(none)') . "\n\n"
      . "Consent: checked\nSubmitted: $when\nIP: $ip\n";

$subject = 'CISSP training request: ' . $first . ' ' . $last . ' (' . count($picked) . ' provider' . (count($picked) > 1 ? 's' : '') . ')';
$headers = 'From: ' . MAIL_FROM . "\r\n"
         . 'Reply-To: ' . $email . "\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";
$sent = @mail(LEAD_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-fnoreply@cisspmaster.com');

// Backup copy, outside the public web folder (Cloudways: private_html next to public_html).
$dir = dirname(__DIR__) . '/private_html';
$saved = false;
if (is_dir($dir) && is_writable($dir)) {
    $fh = @fopen($dir . '/cissp-leads.csv', 'a');
    if ($fh) {
        if (flock($fh, LOCK_EX)) {
            if (ftell($fh) === 0 && filesize($dir . '/cissp-leads.csv') === 0) {
                fputcsv($fh, ['submitted', 'first', 'last', 'email', 'phone', 'format', 'timeline', 'payer', 'providers', 'notes', 'emailed']);
            }
            fputcsv($fh, csvSafe([$when, $first, $last, $email, $phone, $answers['format'], $answers['timeline'], $answers['payer'], $providers, $notes, $sent ? 'yes' : 'no']));
            flock($fh, LOCK_UN);
            $saved = true;
        }
        fclose($fh);
    }
}

if (!$sent && !$saved) {
    page('Something went wrong', '<h1>Sorry, that didn’t go through</h1><p class="lead">Your request couldn’t be sent. Please try again in a few minutes.</p><p><a class="btn" href="javascript:history.back()">Go back to the form</a></p>', 500);
}

page('Request sent', '<h1>Thanks, ' . e($first) . '. Your request is in.</h1>'
    . '<p class="lead">You asked to hear from ' . e($providers) . '. Expect someone to reach out about CISSP training soon.</p>'
    . '<p>In the meantime, the free course is open whenever you are.</p>'
    . '<p><a class="btn" href="/domain-1-security-and-risk-management/">Keep studying</a></p>');
