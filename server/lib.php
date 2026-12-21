<?php
// Umumiy funksiyalar: sozlama, saqlash, Menta so'rovi, cheklovlar.
declare(strict_types=1);
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'lib.php') { http_response_code(404); exit; }

function cfg(): array {
    static $c = null;
    if ($c === null) { $c = require __DIR__ . '/config.php'; }
    return $c;
}
function is_setup(): bool {
    $k = (string)(cfg()['menta_key'] ?? '');
    return $k !== '' && strpos($k, 'SHU_YERGA') === false;
}
function data_dir(): string {
    $d = __DIR__ . '/data';
    if (!is_dir($d)) { @mkdir($d, 0700, true); }
    if (!is_file($d . '/.htaccess')) { @file_put_contents($d . '/.htaccess', "Require all denied\nDeny from all\n"); }
    return $d;
}
const GUARD = "<?php http_response_code(404); exit; ?>\n";

// JSON faylni qulf bilan o'qib, o'zgartirib, yozadi. Fayl .php bo'lgani uchun brauzerdan o'qib bo'lmaydi.
function store_update(string $name, callable $fn) {
    $f = data_dir() . '/' . $name . '.php';
    $h = fopen($f, 'c+');
    if (!$h) { throw new RuntimeException('store'); }
    flock($h, LOCK_EX);
    $raw = stream_get_contents($h);
    $json = strlen($raw) > strlen(GUARD) ? substr($raw, strlen(GUARD)) : '';
    $data = json_decode($json, true);
    if (!is_array($data)) { $data = []; }
    $before = $data;
    $res = $fn($data);
    if ($data !== $before) {
        ftruncate($h, 0); rewind($h);
        fwrite($h, GUARD . json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        fflush($h);
    }
    flock($h, LOCK_UN); fclose($h);
    return $res;
}
function store_read(string $name): array {
    return store_update($name, function (&$d) { return $d; });
}
function secret(): string {
    return store_update('secret', function (&$d) {
        if (empty($d['s'])) { $d['s'] = bin2hex(random_bytes(32)); }
        return $d['s'];
    });
}
function client_ip(): string { return (string)($_SERVER['REMOTE_ADDR'] ?? '0'); }

// $max ta urinish / $window soniya. true = ruxsat.
function rate_ok(string $bucket, int $max, int $window): bool {
    $key = $bucket . '|' . client_ip(); $now = time();
    return store_update('rate', function (&$d) use ($key, $max, $window, $now) {
        foreach ($d as $k => $v) { if (($v['t'] ?? 0) + 3600 < $now) { unset($d[$k]); } }
        $r = $d[$key] ?? ['t' => $now, 'n' => 0];
        if ($r['t'] + $window < $now) { $r = ['t' => $now, 'n' => 0]; }
        $r['n']++; $d[$key] = $r;
        return $r['n'] <= $max;
    });
}
// Raqamni +998901234567 ko'rinishiga keltiradi. Noto'g'ri bo'lsa null.
function norm_phone($p): ?string {
    $d = preg_replace('/\D+/', '', (string)$p);
    if (strlen($d) === 9) { $d = '998' . $d; }
    if (strlen($d) < 10 || strlen($d) > 15) { return null; }
    return '+' . $d;
}
function fmt_phone(string $p): string {
    if (preg_match('/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/', $p, $m)) { return "+998 $m[1] $m[2] $m[3] $m[4]"; }
    return $p;
}
// Menta'ga GET so'rov. [http_status, array|null]. Ulanmasa status 0.
function menta_get(string $path, array $params): array {
    $c = cfg();
    $params['subdomain'] = $c['menta_subdomain'];
    $url = rtrim($c['menta_base'], '/') . $path . '?' . http_build_query($params);
    $hdr = ['X-API-Key: ' . $c['menta_key'], 'Accept: application/json'];
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $hdr, CURLOPT_TIMEOUT => 12, CURLOPT_CONNECTTIMEOUT => 6]);
        $body = curl_exec($ch); $st = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
        if ($body === false) { return [0, null]; }
    } else {
        $ctx = stream_context_create(['http' => ['method' => 'GET', 'header' => implode("\r\n", $hdr), 'timeout' => 12, 'ignore_errors' => true]]);
        $body = @file_get_contents($url, false, $ctx); $st = 0;
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) { $st = (int)$m[1]; }
        if ($body === false) { return [0, null]; }
    }
    $j = json_decode((string)$body, true);
    return [$st, is_array($j) ? $j : null];
}
// Menta javobidan bizga kerakli qismini oladi.
function menta_student(array $j): array {
    $groups = [];
    foreach (($j['groups'] ?? []) as $g) {
        $m = $g['mentor'] ?? null;
        $groups[] = [
            'course' => (string)($g['course_title'] ?? ''),
            'stream' => (string)($g['stream_title'] ?? ''),
            'group' => (string)($g['group_title'] ?? ''),
            'mentor' => is_array($m) ? trim(($m['first_name'] ?? '') . ' ' . ($m['last_name'] ?? '')) : '',
        ];
    }
    return ['fn' => (string)($j['first_name'] ?? ''), 'ln' => (string)($j['last_name'] ?? ''), 'groups' => $groups];
}
function dev_label(string $ua): string {
    $os = 'Boshqa';
    foreach (['iPhone' => 'iPhone', 'iPad' => 'iPad', 'Android' => 'Android', 'Windows' => 'Windows', 'Macintosh' => 'Mac', 'Linux' => 'Linux'] as $k => $v) {
        if (stripos($ua, $k) !== false) { $os = $v; break; }
    }
    $br = 'brauzer';
    foreach (['Telegram' => 'Telegram', 'Instagram' => 'Instagram', 'YaBrowser' => 'Yandex', 'Edg' => 'Edge', 'OPR' => 'Opera', 'CriOS' => 'Chrome', 'Chrome' => 'Chrome', 'Firefox' => 'Firefox', 'Safari' => 'Safari'] as $k => $v) {
        if (stripos($ua, $k) !== false) { $br = $v; break; }
    }
    return $os . ', ' . $br;
}
function token_for(string $ph, string $dev): string { return hash_hmac('sha256', $ph . '|' . $dev, secret()); }
