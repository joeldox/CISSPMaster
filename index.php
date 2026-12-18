<?php
// Cloudways' nginx sends any path it can't find as a file to this script. Serve the home page only for "/",
// send old site URLs to their new pages, and answer everything else with a real 404 (or 410 for the old admin
// area) so unknown URLs don't show up in Google as copies of the home page.

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
// Static pages are served by nginx, which skips .htaccess headers. HSTS sent here still covers the whole host,
// because browsers remember it for the domain once they see it on any HTTPS response (the home page comes through here).
header('Strict-Transport-Security: max-age=31536000');
header_remove('X-Powered-By');

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if ($path === '/' || $path === '/index.php' || $path === '/index.html') {
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__ . '/index.html');
    exit;
}

// Old cisspmaster.com URLs.
$moved = [
    '/about-us' => '/about/',
    '/training' => '/#domains',
    '/self-paced-training' => '/#domains',
    '/executive-mentoring' => '/#domains',
    '/success-stories' => '/',
    '/testimonials' => '/',
    '/blog' => '/',
];
$key = rtrim($path, '/');
if (isset($moved[$key])) {
    header('Location: ' . $moved[$key], true, 301);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
http_response_code(preg_match('#^/admin(/|$)#', $path) ? 410 : 404);
readfile(__DIR__ . '/404.html');
