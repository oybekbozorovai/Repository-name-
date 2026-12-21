<?php
/* natijalar.uz — GitHub'dan avtomatik yangilash.
 * Joyi: /home/natijal1/gh_pull.php (public_html dan TASHQARIDA). Cron har 5 daqiqada ishga tushiradi.
 * GitHub'dagi natijalar/manifest.json ro'yxatiga qarab, o'zgargan fayllarni public_html/<papka>/ ga yozadi.
 * Xavfsizlik: faqat pastki papkalar (asosiy sayt fayllariga tegmaydi), faqat rasm/html/css/js/shrift,
 * PHP yoki .htaccess hech qachon yozilmaydi, har bir fayl sha256 bilan tekshiriladi.
 */
if (PHP_SAPI !== 'cli') { http_response_code(403); exit; }

const BASE    = 'https://raw.githubusercontent.com/oybekbozorovai/Repository-name-/main/natijalar/';
const ROOT    = '/home/natijal1/public_html/';
const STATE   = '/home/natijal1/gh_pull.state.json';
const LOGFILE = '/home/natijal1/gh_pull.log';
const MAXSIZE = 8388608; // 8 MB
const EXT     = ['html','css','js','json','jpg','jpeg','png','webp','svg','ico','woff2','txt'];
const KEEP    = ['css','js','data','v','p','img','cgi-bin','fonts']; // asosiy saytning papkalari — tegilmaydi

function logln($m) { file_put_contents(LOGFILE, date('Y-m-d H:i:s') . ' ' . $m . "\n", FILE_APPEND); }
function get($url) {
    $c = curl_init($url);
    curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_TIMEOUT => 60, CURLOPT_CONNECTTIMEOUT => 15, CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS, CURLOPT_USERAGENT => 'natijalar-pull']);
    $b = curl_exec($c); $code = curl_getinfo($c, CURLINFO_HTTP_CODE); curl_close($c);
    return ($code === 200 && is_string($b)) ? $b : null;
}
function okpath($p) {
    if (!preg_match('~^[a-z0-9-]+(/[A-Za-z0-9._-]+)+$~', $p)) return false;   // albatta pastki papka ichida
    if (strpos($p, '..') !== false) return false;
    foreach (explode('/', $p) as $seg) if ($seg === '' || $seg[0] === '.') return false;
    if (in_array(explode('/', $p)[0], KEEP, true)) return false;
    return in_array(strtolower(pathinfo($p, PATHINFO_EXTENSION)), EXT, true);
}

$lock = fopen('/home/natijal1/gh_pull.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) exit;

$raw = get(BASE . 'manifest.json?t=' . time());
$man = $raw ? json_decode($raw, true) : null;
if (!is_array($man) || !isset($man['files']) || !is_array($man['files'])) { logln('manifest o‘qilmadi'); exit(1); }

$state = is_file(STATE) ? (json_decode(file_get_contents(STATE), true) ?: []) : [];
$old = $state['files'] ?? [];
if (($state['version'] ?? null) === ($man['version'] ?? null) && $old == $man['files']) exit; // yangilik yo'q

// 1) hammasini vaqtinchalik joyga yuklab, tekshiramiz — bittasi xato bo'lsa, hech narsa o'zgarmaydi
$tmp = sys_get_temp_dir() . '/ghpull_' . getmypid(); @mkdir($tmp, 0700, true);
$todo = [];
foreach ($man['files'] as $path => $sha) {
    if (!okpath($path)) { logln("rad etildi: $path"); exit(1); }
    if (($old[$path] ?? '') === $sha && is_file(ROOT . $path)) continue;
    $body = get(BASE . $path . '?t=' . time());
    if ($body === null || strlen($body) > MAXSIZE || hash('sha256', $body) !== $sha) { logln("yuklab bo‘lmadi yoki sha mos emas: $path"); exit(1); }
    $t = $tmp . '/' . count($todo); file_put_contents($t, $body); $todo[$path] = $t;
}
// 2) joyiga qo'yamiz
foreach ($todo as $path => $t) {
    $dst = ROOT . $path; $dir = dirname($dst);
    if (!is_dir($dir)) { mkdir($dir, 0755, true); }
    for ($d = $dir; strlen($d) > strlen(ROOT); $d = dirname($d)) @chmod($d, 0755);
    rename($t, $dst) || copy($t, $dst); @chmod($dst, 0644);
}
// 3) ro'yxatdan chiqarilgan (ilgari o'zimiz qo'ygan) fayllarni o'chiramiz
foreach ($old as $path => $sha) {
    if (!isset($man['files'][$path]) && okpath($path) && is_file(ROOT . $path)) @unlink(ROOT . $path);
}
@rmdir($tmp);
file_put_contents(STATE, json_encode(['version' => $man['version'] ?? null, 'files' => $man['files'], 'at' => date('c')]));
logln('yangilandi: v' . ($man['version'] ?? '?') . ', ' . count($todo) . ' ta fayl');
