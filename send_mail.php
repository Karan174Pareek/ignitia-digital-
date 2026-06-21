<?php
/**
 * Ignitia Digital — Contact Form Mailer
 * Requires PHPMailer: composer require phpmailer/phpmailer
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');   // tighten to your domain in production
header('Access-Control-Allow-Methods: POST');

// ── Only accept POST ──────────────────────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ── Load PHPMailer (Composer autoload) ────────────────────────────────────────
require __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// ── Sanitise & validate inputs ────────────────────────────────────────────────
function clean(string $val): string {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

$name        = clean($_POST['name']        ?? '');
$email       = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone_code  = clean($_POST['phone_code']  ?? '');
$phone_num   = clean($_POST['phone_num']   ?? '');
$niche       = clean($_POST['niche']       ?? '');
$message     = clean($_POST['message']     ?? '');

if (!$name || !$email || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$message) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
    exit;
}

$phone = ($phone_code && $phone_num) ? $phone_code . ' ' . $phone_num : 'Not provided';

// ── SMTP credentials — edit these ─────────────────────────────────────────────
define('SMTP_HOST',     'smtp.gmail.com');          // e.g. smtp.gmail.com
define('SMTP_PORT',     587);                       // 587 = TLS  |  465 = SSL
define('SMTP_USERNAME', 'ignitia.digital@gmail.com');          // ← your sending Gmail
define('SMTP_PASSWORD', 'lmnu zucc pzvq ocmk');  // ← Gmail App Password
define('MAIL_FROM',     'ignitia.digital@gmail.com');          // must match SMTP_USERNAME
define('MAIL_FROM_NAME','Ignitia Digital Website');
define('MAIL_TO',       'ignitia.digital@gmail.com'); // ← where to receive leads

// ── Build the email ───────────────────────────────────────────────────────────
$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host        = SMTP_HOST;
    $mail->SMTPAuth    = true;
    $mail->Username    = SMTP_USERNAME;
    $mail->Password    = SMTP_PASSWORD;
    $mail->SMTPSecure  = PHPMailer::ENCRYPTION_STARTTLS; // use ENCRYPTION_SMTPS for port 465
    $mail->Port        = SMTP_PORT;

    // Recipients
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
    $mail->addAddress(MAIL_TO, 'Ignitia Digital');
    $mail->addReplyTo($email, $name);   // reply goes straight to the lead

    // Content
    $mail->isHTML(true);
    $mail->Subject = "New Enquiry from {$name} — Ignitia Digital";
    $mail->Body    = emailHTML($name, $email, $phone, $niche, $message);
    $mail->AltBody = emailText($name, $email, $phone, $niche, $message);

    $mail->send();

    echo json_encode(['success' => true, 'message' => 'Message sent successfully!']);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mailer error: ' . $mail->ErrorInfo]);
}

// ── Email templates ───────────────────────────────────────────────────────────
function emailHTML(string $name, string $email, string $phone, string $niche, string $message): string {
    return <<<HTML
    <!DOCTYPE html>
    <html lang="en">
    <head><meta charset="UTF-8"><style>
      body{font-family:'Helvetica Neue',Arial,sans-serif;background:#f4f4f4;margin:0;padding:0;}
      .wrap{max-width:560px;margin:40px auto;background:#fff;border-radius:10px;overflow:hidden;}
      .hdr{background:#0e0e0e;padding:32px 36px;}
      .hdr h1{color:#fff;font-size:20px;margin:0;letter-spacing:-.02em;}
      .hdr p{color:rgba(255,255,255,.45);font-size:12px;margin:6px 0 0;}
      .body{padding:32px 36px;}
      .row{margin-bottom:22px;}
      .lbl{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#9a9a9a;margin-bottom:5px;}
      .val{font-size:15px;color:#0e0e0e;line-height:1.5;}
      .msg-box{background:#f8f8f8;border-left:3px solid #0e0e0e;padding:14px 18px;border-radius:0 6px 6px 0;}
      .ftr{padding:20px 36px;background:#fafafa;font-size:11px;color:#aaa;border-top:1px solid #eee;}
    </style></head>
    <body>
      <div class="wrap">
        <div class="hdr">
          <h1>New Project Enquiry</h1>
          <p>Ignitia Digital — Contact Form Submission</p>
        </div>
        <div class="body">
          <div class="row"><div class="lbl">Name</div><div class="val">{$name}</div></div>
          <div class="row"><div class="lbl">Email</div><div class="val"><a href="mailto:{$email}" style="color:#0e0e0e">{$email}</a></div></div>
          <div class="row"><div class="lbl">Phone</div><div class="val">{$phone}</div></div>
          <div class="row"><div class="lbl">Business / Niche</div><div class="val">{$niche}</div></div>
          <div class="row">
            <div class="lbl">Project Details</div>
            <div class="val msg-box">{$message}</div>
          </div>
        </div>
        <div class="ftr">Sent via ignitiadigital.com contact form</div>
      </div>
    </body>
    </html>
    HTML;
}

function emailText(string $name, string $email, string $phone, string $niche, string $message): string {
    return "New enquiry from Ignitia Digital contact form\n\n"
         . "Name:    {$name}\n"
         . "Email:   {$email}\n"
         . "Phone:   {$phone}\n"
         . "Niche:   {$niche}\n\n"
         . "Message:\n{$message}\n";
}