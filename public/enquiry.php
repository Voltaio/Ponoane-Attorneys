<?php
/**
 * Enquiry handler for the static site (standard cPanel hosting, PHP 7.4+).
 *
 * It repeats every check of lib/enquiry/schema.ts, applies the same spam
 * traps and rate limit the Node.js version had, and emails the enquiry to the
 * firm through the host's own mail service. Settings come from
 * enquiry-config.json, which the build writes beside this file.
 *
 * The form calls it with fetch and asks for JSON. Without JavaScript the
 * browser posts here directly, and a short HTML page answers instead.
 *
 * Nothing about an enquiry is stored. The rate limit keeps only a one-way
 * hash of the sender's network address and the times of their recent sends,
 * outside the web folder, for one hour.
 */

declare(strict_types=1);

const MIN_FILL_MS = 2500;
const RATE_WINDOW = 3600;
const RATE_MAX = 5;
const MAX_BODY_BYTES = 20000;
const LIMITS = ['name' => 100, 'email' => 254, 'telephone' => 24, 'message' => 2000, 'messageMin' => 20];

const MSG_FAILED = 'We could not send your enquiry just now. Nothing was lost on your side. Please try again in a moment.';
const MSG_LIMITED = 'We have received several enquiries from this connection. Please wait a while before sending another.';

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond(int $code, array $reply): void
{
    global $wantsJson;
    http_response_code($code);
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($reply, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo page($reply);
    }
    exit;
}

/** The answer for a browser without JavaScript: the same words the form shows. */
function page(array $reply): string
{
    $h = static function (string $s): string {
        return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    };
    if ($reply['status'] === 'sent') {
        $title = 'Thank you. We have your message.';
        $body = '<p>We will reply to the email address you gave. Sending an enquiry does not create an attorney and client relationship; that begins only once we have agreed to act for you.</p>';
    } elseif ($reply['status'] === 'invalid') {
        $title = 'Please check the following before sending.';
        $items = '';
        foreach ($reply['errors'] as $message) {
            $items .= '<li>' . $h($message) . '</li>';
        }
        $body = '<ul>' . $items . '</ul><p>Please go back, correct these and send the enquiry again.</p>';
    } else {
        $title = 'Your enquiry was not sent.';
        $body = '<p>' . $h($reply['message'] ?? MSG_FAILED) . '</p>';
    }
    return '<!doctype html><html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>' . $h($title) . '</title>'
        . '<style>body{margin:0;background:#F3F0E9;color:#172943;font:17px/1.6 system-ui,sans-serif}main{max-width:40rem;margin:0 auto;padding:12vh 1.5rem}h1{font:500 2rem/1.2 Georgia,serif;margin:0 0 1.5rem}a{color:inherit}</style>'
        . '</head><body><main><h1>' . $h($title) . '</h1>' . $body
        . '<p><a href="/contact">Back to the contact page</a></p></main></body></html>';
}

/** Single line, no control characters: safe inside a mail header or subject. */
function one_line(string $value, int $max): string
{
    $value = trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '');
    // Cut to $max characters (not bytes) without needing the mbstring extension.
    return preg_match('/^.{0,' . $max . '}/us', $value, $m) ? $m[0] : '';
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    if (!preg_match('//u', $value)) {
        return ''; // Not valid UTF-8.
    }
    return trim(str_replace("\r\n", "\n", $value));
}

function len(string $value): int
{
    return (int) preg_match_all('/./us', $value);
}

function encode_header(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

/** At most RATE_MAX sends an hour from one network address. */
function allow(string $sender): bool
{
    $base = dirname((string) ($_SERVER['DOCUMENT_ROOT'] ?? __DIR__));
    $dir = $base . '/.ponoane-enquiry';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        $dir = sys_get_temp_dir() . '/ponoane-enquiry';
        if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
            return true; // No writable place: never block a real person over it.
        }
    }
    $file = $dir . '/limits.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true;
    }
    flock($handle, LOCK_EX);
    $now = time();
    $data = json_decode((string) stream_get_contents($handle), true);
    $data = is_array($data) ? $data : [];
    foreach ($data as $key => $times) {
        $data[$key] = array_values(array_filter((array) $times, static function ($t) use ($now) {
            return is_int($t) && $now - $t < RATE_WINDOW;
        }));
        if ($data[$key] === []) {
            unset($data[$key]);
        }
    }
    $recent = $data[$sender] ?? [];
    $allowed = count($recent) < RATE_MAX;
    if ($allowed) {
        $recent[] = $now;
        $data[$sender] = $recent;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) json_encode($data));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

// ---------------------------------------------------------------- request

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['status' => 'error', 'message' => 'Please send the enquiry from the contact page.']);
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    respond(413, ['status' => 'error', 'message' => 'Please keep your message under 2000 characters.']);
}

$configFile = __DIR__ . '/enquiry-config.json';
$config = is_readable($configFile) ? json_decode((string) file_get_contents($configFile), true) : null;
if (!is_array($config) || empty($config['to']) || empty($config['from']) || empty($config['areas'])) {
    error_log('[enquiry] enquiry-config.json is missing or incomplete.');
    respond(500, ['status' => 'error', 'message' => MSG_FAILED]);
}

// A form on another site may not post here.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $ownHost = preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? ''));
    if (!is_string($originHost) || strcasecmp($originHost, (string) $ownHost) !== 0) {
        respond(403, ['status' => 'error', 'message' => 'Please send the enquiry from the contact page.']);
    }
}

$values = [
    'name' => field('name'),
    'email' => field('email'),
    'telephone' => field('telephone'),
    'area' => field('area'),
    'message' => field('message'),
];
$areas = (array) $config['areas'];
$errors = [];

if (len($values['name']) < 2) {
    $errors['name'] = 'Please tell us your name.';
} elseif (len($values['name']) > LIMITS['name']) {
    $errors['name'] = 'Please shorten your name.';
}

if ($values['email'] === '') {
    $errors['email'] = 'Please give an email address so that we can reply.';
} elseif (len($values['email']) > LIMITS['email'] || !preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u', $values['email'])) {
    $errors['email'] = 'That email address does not look complete. Please check it.';
}

if ($values['telephone'] !== '' && !preg_match('/^[0-9+()\-\s.]{7,24}$/', $values['telephone'])) {
    $errors['telephone'] = 'Please use digits only, with spaces or a plus sign if needed.';
}

if (!array_key_exists($values['area'], $areas)) {
    $errors['area'] = 'Please choose the closest option.';
}

if (len($values['message']) < LIMITS['messageMin']) {
    $errors['message'] = 'Please tell us a little more, in a sentence or two.';
} elseif (len($values['message']) > LIMITS['message']) {
    $errors['message'] = 'Please keep your message under ' . LIMITS['message'] . ' characters.';
}

if (($_POST['consent'] ?? '') !== 'yes') {
    $errors['consent'] = 'Please confirm that you have read the notice.';
}

if ($errors !== []) {
    respond(422, ['status' => 'invalid', 'errors' => $errors]);
}

// Spam traps. A filled trap field, or a complete form sent faster than a
// person could type it, is answered as if it had been sent and is dropped.
$trap = $_POST['company'] ?? '';
$started = (int) ($_POST['started'] ?? 0);
$elapsed = (int) round(microtime(true) * 1000) - $started;
if ((is_string($trap) && $trap !== '') || ($started > 0 && $elapsed >= 0 && $elapsed < MIN_FILL_MS)) {
    respond(200, ['status' => 'sent']);
}

$address = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!allow(hash('sha256', $address))) {
    respond(429, ['status' => 'error', 'message' => MSG_LIMITED]);
}

// ------------------------------------------------------------------ email

$area = (string) $areas[$values['area']];
$name = one_line($values['name'], LIMITS['name']);
$replyTo = one_line($values['email'], LIMITS['email']);
$from = one_line((string) $config['from'], 254);
$fromName = one_line((string) ($config['fromName'] ?? 'Website'), 120);

$subject = encode_header(one_line('Website enquiry: ' . $area . ', from ' . $name, 200));
$body = implode("\n", [
    'A new enquiry arrived through the website contact form.',
    '',
    'Name: ' . $name,
    'Email: ' . $replyTo,
    'Telephone: ' . ($values['telephone'] !== '' ? one_line($values['telephone'], LIMITS['telephone']) : 'not given'),
    'Area: ' . $area,
    '',
    'Message:',
    $values['message'],
    '',
    'Reply to this email to answer the sender directly. The sender confirmed the privacy notice before sending.',
]);
$headers = implode("\r\n", [
    'From: ' . encode_header($fromName) . ' <' . $from . '>',
    'Reply-To: ' . $replyTo,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: Ponoane website',
]);

// The envelope sender on the site's own domain helps the message pass SPF.
$sent = @mail((string) $config['to'], $subject, $body, $headers, '-f' . $from);
if (!$sent) {
    $sent = @mail((string) $config['to'], $subject, $body, $headers);
}
if (!$sent) {
    error_log('[enquiry] the host refused to send the email.');
    respond(502, ['status' => 'error', 'message' => MSG_FAILED]);
}

respond(200, ['status' => 'sent']);
