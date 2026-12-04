<?php
/*
 * MK Textile Service: enquiry form handler.
 *
 * Replaces FormSubmit.co, which took 20-60 seconds to answer. The email is handed to the
 * server's own mail server (exim, see smtpSend), which queues it and returns at once, so the
 * visitor gets an answer in a second or two. The domain's SPF and DKIM cover this server.
 *
 * Answers with JSON when called by the site's script (fetch), or redirects to the
 * thank-you page for a plain form post. Every JSON answer carries "mk": 1 so the script
 * can tell it apart from a hosting error page.
 */

declare(strict_types=1);

const TO_EMAIL   = 'info@mktextileservice.com';
const FROM_NAME  = 'MK Textile Service Website';
const SITE       = 'https://mktextileservice.com';
const WHATSAPP   = '+92 320 2308768';
const MAX_FILES  = 5;
const MAX_TOTAL  = 10 * 1024 * 1024;        // 10 MB, same as the form says
const FILE_TYPES = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'jpg', 'jpeg', 'png', 'webp', 'zip'];
const RATE_MAX   = 6;                       // enquiries per address ...
const RATE_SECS  = 600;                     // ... per 10 minutes

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function answer(int $code, array $data): void {
    global $wantsJson;
    if (!$wantsJson && $code === 200) {
        $ref = preg_replace('/[^A-Z0-9-]/', '', (string)($data['ref'] ?? ''));
        header('Location: ' . SITE . '/thank-you' . ($ref ? '?ref=' . $ref : ''), true, 303);
        exit;
    }
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['mk' => 1] + $data);
    exit;
}

function refuse(int $code, string $message): void {
    answer($code, ['success' => false, 'refused' => true, 'message' => $message]);
}

function clean(string $s, int $max): string {
    $s = str_replace(["\r\n", "\r"], "\n", trim($s));
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr($s, 0, $max, 'UTF-8');
}

function oneLine(string $s, int $max): string {
    return clean(preg_replace('/\s+/u', ' ', $s) ?? '', $max);
}

function mimeHeader(string $s): string {
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

function esc(string $s): string {
    return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/*
 * PHP's mail() is disabled on this hosting, so the message goes to the server's own mail
 * server (exim) on 127.0.0.1:25. It accepts mail from the server itself without a login and
 * queues it at once (about 50 ms). No mailbox password is needed or stored.
 */
function smtpSend(string $to, string $subject, string $body, array $headers): bool {
    $s = @stream_socket_client('tcp://127.0.0.1:25', $errno, $errstr, 5);
    if (!$s) return false;
    stream_set_timeout($s, 15);
    $read = function () use ($s): string {
        $out = '';
        while (($line = fgets($s, 1000)) !== false) {
            $out .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $out;
    };
    $cmd = function (string $c, string $want) use ($s, $read): bool {
        fwrite($s, $c . "\r\n");
        return strncmp($read(), $want, 3) === 0;
    };
    $ok = strncmp($read(), '220', 3) === 0
        && $cmd('EHLO mktextileservice.com', '250')
        && $cmd('MAIL FROM:<' . TO_EMAIL . '>', '250')
        && $cmd('RCPT TO:<' . $to . '>', '250')
        && $cmd('DATA', '354');
    if ($ok) {
        $msg = implode("\r\n", array_merge([
            'Date: ' . date('r'),
            'To: <' . $to . '>',
            'Subject: ' . $subject,
        ], $headers)) . "\r\n\r\n" . $body;
        $msg = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], ["\n", "\n"], $msg));
        $ok = $cmd(str_replace("\n", "\r\n", rtrim($msg, "\n")) . "\r\n.", '250');
    }
    @fwrite($s, "QUIT\r\n");
    fclose($s);
    return $ok;
}

/* ---- Request checks ---- */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: ' . SITE . '/contact', true, 303);
    exit;
}

// Only accept posts made from this website's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = strtolower((string)parse_url($origin, PHP_URL_HOST));
if ($host !== 'mktextileservice.com' && $host !== 'www.mktextileservice.com') {
    refuse(403, 'Please send your enquiry from the form on mktextileservice.com.');
}

// A post bigger than post_max_size arrives with empty $_POST and $_FILES.
if (empty($_POST) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    refuse(413, 'Your files are too large to send. Please keep them under 10 MB in total, or use "Share a link".');
}

// Honeypot: real visitors never fill it. Pretend it worked.
if (trim((string)($_POST['_honey'] ?? '')) !== '') {
    answer(200, ['success' => true]);
}

// Simple rate limit per IP address.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/mk-enquiry-' . hash('sha256', $ip . __FILE__);
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string)@file_get_contents($rateFile))),
        fn($t) => $t > time() - RATE_SECS
    );
}
if (count($hits) >= RATE_MAX) {
    refuse(429, 'Too many enquiries were sent from your connection. Please wait a few minutes, or email us at ' . TO_EMAIL . '.');
}

/* ---- Fields ---- */

// PHP turns spaces in field names into underscores; turn them back for the email.
$fields = [];
foreach ($_POST as $key => $value) {
    if (!is_string($value) || $key === '' || $key[0] === '_') continue;
    $label = oneLine(str_replace('_', ' ', (string)$key), 60);
    if ($label === 'email') $label = 'Email';
    $value = clean($value, $label === 'Requirements / instructions' ? 5000 : 1000);
    if ($value === '' || count($fields) >= 30) continue;
    $fields[$label] = $value;
}

$name    = oneLine($fields['Full name'] ?? '', 100);
$company = oneLine($fields['Company name'] ?? '', 150);
$email   = oneLine($fields['Email'] ?? '', 200);
$service = oneLine($fields['Service required'] ?? '', 300);

if ($name === '' || $company === '' || $service === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    refuse(422, 'Please complete the required fields and check your email address.');
}

$ref = (string)($fields['Enquiry reference'] ?? '');
if (!preg_match('/^MK-\d{6}-[A-Z0-9]{4}$/', $ref)) {
    $ref = 'MK-' . date('ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 4));
    unset($fields['Enquiry reference']);
    $fields = ['Enquiry reference' => $ref] + $fields;
}

/* ---- Attachments ---- */

$files = [];
foreach ($_FILES as $entry) {
    // Either one file per field ("Attachment 1") or one field holding several files.
    $list = is_array($entry['name']) ? array_keys($entry['name']) : [null];
    foreach ($list as $i) {
        $get = fn($k) => $i === null ? $entry[$k] : $entry[$k][$i];
        $err = (int)$get('error');
        if ($err === UPLOAD_ERR_NO_FILE) continue;
        if ($err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE) {
            refuse(413, 'One of your files is too large to send. Please keep files under 10 MB in total, or use "Share a link".');
        }
        if ($err !== UPLOAD_ERR_OK || !is_uploaded_file($get('tmp_name'))) {
            refuse(400, 'One of your files could not be uploaded. Please try again, or use "Share a link".');
        }
        $fname = oneLine(basename((string)$get('name')), 120);
        $fname = preg_replace('/["\\\\\/]/', '_', $fname) ?: 'file';
        $ext = strtolower(pathinfo($fname, PATHINFO_EXTENSION));
        if (!in_array($ext, FILE_TYPES, true)) {
            refuse(415, '"' . $fname . '" is not an accepted file type. Please send PDF, Word, Excel, image or ZIP files.');
        }
        $files[] = ['name' => $fname, 'path' => $get('tmp_name'), 'size' => (int)$get('size')];
    }
}
if (count($files) > MAX_FILES) {
    refuse(413, 'Please attach up to ' . MAX_FILES . ' files, or use "Share a link".');
}
if (array_sum(array_column($files, 'size')) > MAX_TOTAL) {
    refuse(413, 'Your files are larger than 10 MB in total. Please use "Share a link" instead.');
}

/* ---- Email to MK Textile ---- */

$subject = 'Enquiry ' . $ref . ': ' . $service . ' - ' . $name;

$rows = '';
$text = '';
foreach ($fields as $label => $value) {
    $rows .= '<tr><th style="text-align:left;vertical-align:top;padding:8px 12px;background:#f6f1ea;border:1px solid #e5dccf;width:34%">'
        . esc($label) . '</th><td style="padding:8px 12px;border:1px solid #e5dccf">' . nl2br(esc($value)) . '</td></tr>';
    $text .= $label . ': ' . $value . "\n";
}
if ($files) {
    $names = implode(', ', array_column($files, 'name'));
    $rows .= '<tr><th style="text-align:left;padding:8px 12px;background:#f6f1ea;border:1px solid #e5dccf">Attached files</th><td style="padding:8px 12px;border:1px solid #e5dccf">' . esc($names) . '</td></tr>';
    $text .= 'Attached files: ' . $names . "\n";
}
$sent = gmdate('j M Y, H:i') . ' UTC';
$html = '<!doctype html><html><body style="font-family:Arial,sans-serif;font-size:14px;color:#222">'
    . '<h2 style="color:#5a0f1d;margin:0 0 12px">New website enquiry ' . esc($ref) . '</h2>'
    . '<table style="border-collapse:collapse;width:100%;max-width:720px">' . $rows . '</table>'
    . '<p style="color:#777;font-size:12px">Sent from the enquiry form on mktextileservice.com, ' . esc($sent) . '. Reply to this email to answer the customer.</p>'
    . '</body></html>';
$text = 'New website enquiry ' . $ref . "\n\n" . $text . "\nSent from the enquiry form on mktextileservice.com, " . $sent . ".\n";

$domain = 'mktextileservice.com';
$boundaryMixed = 'mkmix_' . bin2hex(random_bytes(8));
$boundaryAlt   = 'mkalt_' . bin2hex(random_bytes(8));

$headers = [
    'From: ' . mimeHeader(FROM_NAME) . ' <' . TO_EMAIL . '>',
    'Reply-To: ' . mimeHeader($name) . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $domain . '>',
    'X-Mailer: MK Textile enquiry form',
];

$alt = "--$boundaryAlt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($text))
    . "--$boundaryAlt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($html))
    . "--$boundaryAlt--\r\n";

if ($files) {
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundaryMixed . '"';
    $body = "--$boundaryMixed\r\nContent-Type: multipart/alternative; boundary=\"$boundaryAlt\"\r\n\r\n" . $alt;
    foreach ($files as $f) {
        $data = file_get_contents($f['path']);
        if ($data === false) refuse(400, 'One of your files could not be read. Please try again, or use "Share a link".');
        $type = function_exists('mime_content_type') ? (mime_content_type($f['path']) ?: 'application/octet-stream') : 'application/octet-stream';
        $body .= "--$boundaryMixed\r\nContent-Type: $type; name=\"" . mimeHeader($f['name']) . "\"\r\n"
            . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . mimeHeader($f['name']) . "\"\r\n\r\n"
            . chunk_split(base64_encode($data));
    }
    $body .= "--$boundaryMixed--\r\n";
} else {
    $headers[] = 'Content-Type: multipart/alternative; boundary="' . $boundaryAlt . '"';
    $body = $alt;
}

$t0 = microtime(true);
$ok = smtpSend(TO_EMAIL, mimeHeader($subject), $body, $headers);
// Visible in the browser's network panel: how long the mail server took.
header('Server-Timing: smtp;dur=' . round((microtime(true) - $t0) * 1000));
if (!$ok) {
    // Nothing was sent: the script may try the backup service instead.
    answer(502, ['success' => false, 'sent' => false, 'message' => 'Mail server unavailable']);
}

$hits[] = time();
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

/* ---- Acknowledgement to the customer (built here, never from posted text) ---- */

$ack = 'Dear ' . $name . ",\n\n"
    . "Thank you for your enquiry to MK Textile Service.\n\n"
    . 'Enquiry reference: ' . $ref . "\n"
    . 'Service required: ' . $service . "\n\n"
    . "We will review your requirements and reply with a quotation. This is an acknowledgement only; the inspection is booked after you confirm our quotation.\n\n"
    . "MK Textile Service\n" . TO_EMAIL . "\nWhatsApp: " . WHATSAPP . "\nmktextileservice.com\n";
$ackHeaders = [
    'From: ' . mimeHeader('MK Textile Service') . ' <' . TO_EMAIL . '>',
    'Reply-To: ' . TO_EMAIL,
    'MIME-Version: 1.0',
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $domain . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    'Auto-Submitted: auto-replied',
];
$sendAck = fn() => smtpSend($email, mimeHeader('We received your enquiry ' . $ref), chunk_split(base64_encode($ack)), $ackHeaders);

// Answer the visitor first, then send the acknowledgement, so they do not wait for it.
register_shutdown_function(function () use ($sendAck) {
    if (function_exists('litespeed_finish_request')) litespeed_finish_request();
    elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
    ignore_user_abort(true);
    $sendAck();
});
answer(200, ['success' => true, 'ref' => $ref]);
