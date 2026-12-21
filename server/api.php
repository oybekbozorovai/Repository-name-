<?php
// Sayt uchun server tomoni: raqam bo'yicha kirish va hisobni yuritish.
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out(array $a, int $code = 200): void { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { out(['ok' => false, 'msg' => 'POST kerak'], 405); }
$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in)) { out(['ok' => false, 'msg' => "So'rov noto'g'ri"], 400); }
$a = (string)($in['a'] ?? '');
$ph = norm_phone($in['ph'] ?? '');
$dev = preg_replace('/[^A-Za-z0-9]/', '', (string)($in['dev'] ?? ''));
if ($ph === null || strlen($dev) < 12 || strlen($dev) > 64) { out(['ok' => false, 'msg' => "Telefon raqamni to'liq yozing."], 400); }
$now = time();
$ua = substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 300);
$max = max(1, (int)(cfg()['max_devices'] ?? 2));
const MSG_BLOCK = 'Bu raqam uchun kirish yopilgan. Ustozga yozing.';
const MSG_DEV = "Bu raqam boshqa qurilmalarda ochilgan. Qurilmani almashtirgan bo'lsangiz, ustozga yozing.";

if ($a === 'login') {
    if (!is_setup()) { out(['ok' => false, 'code' => 'setup', 'msg' => 'Sayt sozlanmoqda. Birozdan keyin urinib ko‘ring.'], 503); }
    if (!rate_ok('login', 12, 600)) { out(['ok' => false, 'msg' => "Juda ko'p urinish bo'ldi. 10 daqiqadan keyin urinib ko'ring."], 429); }
    $known = store_read('students')[$ph] ?? null;
    if ($known && !empty($known['blocked'])) { out(['ok' => false, 'msg' => MSG_BLOCK], 403); }

    [$st, $j] = menta_get('/students/by-phone', ['phone' => $ph]);
    $info = null;
    if ($st === 200 && $j) { $info = menta_student($j); }
    elseif ($st === 404) { out(['ok' => false, 'msg' => 'Bu raqam kursda topilmadi. Kursga yozilgan raqamingizni kiriting.'], 404); }
    elseif ($st === 400 && stripos((string)($j['message'] ?? ''), 'shared') !== false) { out(['ok' => false, 'msg' => "Bu raqam bir nechta o'quvchiga yozilgan. Ustozga yozing."], 409); }
    elseif ($known) { $info = ['fn' => $known['fn'], 'ln' => $known['ln'], 'groups' => $known['groups']]; } // Menta javob bermasa, oldin kirgan o'quvchi kiraveradi
    else {
        error_log('youtubeai menta status ' . $st);
        out(['ok' => false, 'msg' => "Hozir raqamni tekshirib bo'lmadi. Birozdan keyin urinib ko'ring."], 502);
    }
    $res = store_update('students', function (&$d) use ($ph, $dev, $info, $now, $ua, $max) {
        $s = $d[$ph] ?? ['first' => $now, 'logins' => 0, 'opens' => 0, 'videos' => 0, 'devices' => [], 'games' => [], 'blocked' => false];
        if (!empty($s['blocked'])) { return 'block'; }
        if (!isset($s['devices'][$dev]) && count($s['devices']) >= $max) {
            $s['denied'] = ($s['denied'] ?? 0) + 1; $s['denied_at'] = $now; $d[$ph] = $s; return 'dev';
        }
        $s['fn'] = $info['fn']; $s['ln'] = $info['ln']; $s['groups'] = $info['groups']; $s['synced'] = $now;
        $s['devices'][$dev] = ['label' => dev_label($ua), 'first' => $s['devices'][$dev]['first'] ?? $now, 'last' => $now];
        $s['logins']++; $s['last'] = $now; $d[$ph] = $s; return 'ok';
    });
    if ($res === 'block') { out(['ok' => false, 'msg' => MSG_BLOCK], 403); }
    if ($res === 'dev') { out(['ok' => false, 'msg' => MSG_DEV], 403); }
    out(['ok' => true, 'user' => ['fn' => $info['fn'], 'ln' => $info['ln']], 'tok' => token_for($ph, $dev), 'devs' => $max]);
}

if ($a === 'ev') {
    $t = (string)($in['t'] ?? ''); $g = substr(preg_replace('/[^a-z0-9_-]/i', '', (string)($in['g'] ?? '')), 0, 30);
    if (!in_array($t, ['ping', 'open', 'video'], true)) { out(['ok' => false], 400); }
    if (!hash_equals(token_for($ph, $dev), (string)($in['tok'] ?? ''))) { out(['ok' => false, 'out' => true, 'msg' => 'Qaytadan kiring.'], 401); }
    if (!rate_ok('ev', 240, 600)) { out(['ok' => true]); }
    $res = store_update('students', function (&$d) use ($ph, $dev, $t, $g, $now) {
        if (!isset($d[$ph])) { return 'gone'; }
        $s = $d[$ph];
        if (!empty($s['blocked'])) { return 'block'; }
        if (!isset($s['devices'][$dev])) { return 'dev'; }
        $s['last'] = $now; $s['devices'][$dev]['last'] = $now;
        if ($t === 'open') { $s['opens']++; }
        if ($t === 'video') { $s['videos']++; if ($g !== '') { $s['games'][$g] = ($s['games'][$g] ?? 0) + 1; } $s['last_video'] = $now; }
        $d[$ph] = $s; return 'ok';
    });
    if ($res === 'block') { out(['ok' => false, 'out' => true, 'msg' => MSG_BLOCK]); }
    if ($res === 'dev' || $res === 'gone') { out(['ok' => false, 'out' => true, 'msg' => 'Bu qurilmada kirish yopilgan. Qaytadan kiring.']); }
    out(['ok' => true]);
}
out(['ok' => false, 'msg' => "Noma'lum so'rov"], 400);
