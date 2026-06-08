<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Метод не принят кассой фотонов. Используйте POST.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$plan = trim((string) ($_POST['plan'] ?? 'UltraMega Mystery'));
$name = trim((string) ($_POST['name'] ?? 'Анонимный Магистр'));
$card = preg_replace('/\D+/', '', (string) ($_POST['card'] ?? ''));
$expiry = trim((string) ($_POST['expiry'] ?? ''));
$cvv = trim((string) ($_POST['cvv'] ?? ''));

$errors = [];
if ($name === '') {
    $errors[] = 'Имя владельца света потерялось в темноте.';
}
if (strlen($card) < 12) {
    $errors[] = 'Номер карты выглядит недостаточно космически.';
}
if ($expiry === '') {
    $errors[] = 'Срок действия нужен даже фейковым фотонам.';
}
if (!preg_match('/^\d{3,4}$/', $cvv)) {
    $errors[] = 'CVV должен состоять из 3–4 цифр театральной безопасности.';
}

if ($errors !== []) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'message' => implode(' ', $errors)
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$paymentId = 'UMF-' . date('Ymd-His') . '-' . random_int(1000, 9999);
$maskedCard = str_repeat('•', max(0, strlen($card) - 4)) . substr($card, -4);
$logDir = __DIR__ . '/data';
if (!is_dir($logDir)) {
    mkdir($logDir, 0775, true);
}
file_put_contents(
    $logDir . '/payments.log',
    json_encode([
        'id' => $paymentId,
        'plan' => $plan,
        'name' => $name,
        'card' => $maskedCard,
        'created_at' => date(DATE_ATOM),
        'mode' => 'fake-success-real-php',
    ], JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

echo json_encode([
    'ok' => true,
    'paymentId' => $paymentId,
    'plan' => $plan,
    'maskedCard' => $maskedCard,
    'message' => 'Поздравляем! Деньги успешно  списаны.',
    'note' => 'Это фейковая PHP-оплата: карта не отправляется в реальный банк, но сервер делает очень серьёзное лицо.'
], JSON_UNESCAPED_UNICODE);
