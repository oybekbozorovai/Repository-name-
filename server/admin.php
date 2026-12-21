<?php
// YouTubeAI.uz admin paneli: kirgan o'quvchilar, guruh va mentorlari, qurilmalar, bloklash.
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS'])]);
session_name('yta_admin');
session_start();

function h($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function ago(?int $t): string {
    if (!$t) { return '—'; }
    $d = time() - $t;
    if ($d < 60) { return 'hozir'; }
    if ($d < 3600) { return intdiv($d, 60) . ' daqiqa oldin'; }
    if ($d < 86400) { return intdiv($d, 3600) . ' soat oldin'; }
    if ($d < 86400 * 30) { return intdiv($d, 86400) . ' kun oldin'; }
    return date('d.m.Y', $t);
}
function go(string $q = ''): void { header('Location: admin.php' . ($q ? '?' . $q : '')); exit; }
function flash(?string $m = null): ?string {
    if ($m !== null) { $_SESSION['flash'] = $m; return null; }
    $f = $_SESSION['flash'] ?? null; unset($_SESSION['flash']); return $f;
}
function page(string $title, string $body): void {
    echo '<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>' . h($title) . '</title><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F4F5F7;color:#15171A}
.w{max-width:1180px;margin:0 auto;padding:20px 16px 60px}h1{font-size:24px;margin:0}h2{font-size:18px;margin:0 0 10px}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.card{background:#fff;border:1px solid #DFE3E8;border-radius:12px;padding:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.tile{background:#fff;border:1px solid #DFE3E8;border-radius:12px;padding:12px 14px}.tile span{display:block;color:#5B6470;font-size:13px}.tile b{font-size:26px}
input,select,button{font:inherit}input[type=text],input[type=password],input[type=tel],select{height:42px;padding:0 12px;border:1px solid #C9CFD6;border-radius:8px;background:#fff;min-width:0}
.btn{height:42px;padding:0 16px;border:0;border-radius:8px;background:#0B57D0;color:#fff;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
.btn.soft{background:#E8EBEF;color:#15171A}.btn.red{background:#C5221F}.btn.sm{height:34px;padding:0 12px;font-size:14px}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.bar input[type=text]{flex:1 1 220px}
.tw{overflow-x:auto;background:#fff;border:1px solid #DFE3E8;border-radius:12px}table{border-collapse:collapse;width:100%;min-width:860px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #EEF0F3;font-size:15px;vertical-align:top}th{font-size:13px;color:#5B6470;font-weight:600;background:#FAFBFC}
tr:last-child td{border-bottom:0}a{color:#0B57D0}.mute{color:#5B6470}.sm{font-size:13px}
.chip{display:inline-block;padding:2px 9px;border-radius:99px;font-size:13px;font-weight:600}.ok{background:#E6F4EA;color:#137333}.bad{background:#FCE8E6;color:#B3261E}.warn{background:#FEF3D6;color:#8A5A00}
.msg{padding:10px 14px;border-radius:8px;background:#E8F0FE;color:#174EA6;margin-bottom:12px}.err{background:#FCE8E6;color:#B3261E}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}.row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #EEF0F3}.row:last-child{border:0}
form.in{display:inline}
</style></head><body><div class="w">' . $body . '</div></body></html>';
    exit;
}

$pass = (string)(cfg()['admin_password'] ?? '');
if ($pass === '' || strpos($pass, 'SHU_YERGA') !== false || strlen($pass) < 8) {
    page('Sozlanmagan', '<div class="card"><h1>Admin panel hali sozlanmagan</h1><p>Hostingdagi <b>config.php</b> faylini oching va <b>admin_password</b> qatoriga kamida 8 belgili parol yozing. Keyin shu sahifani yangilang.</p></div>');
}

// ---------- kirish ----------
if (isset($_GET['chiqish'])) { $_SESSION = []; session_destroy(); go(); }
if (empty($_SESSION['adm'])) {
    $err = '';
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
        if (!rate_ok('adm', 8, 900)) { $err = "Juda ko'p urinish. 15 daqiqadan keyin urinib ko'ring."; }
        elseif (hash_equals($pass, (string)($_POST['p'] ?? ''))) {
            session_regenerate_id(true); $_SESSION['adm'] = 1; $_SESSION['csrf'] = bin2hex(random_bytes(16)); go();
        } else { $err = "Parol noto'g'ri."; }
    }
    page('Admin', '<div class="card" style="max-width:380px;margin:12vh auto 0"><h1 style="margin-bottom:12px">Admin panel</h1>' . ($err ? '<div class="msg err">' . h($err) . '</div>' : '') .
        '<form method="post" style="display:grid;gap:10px"><label for="p">Parol</label><input id="p" type="password" name="p" autocomplete="current-password" autofocus required><button class="btn">Kirish</button></form></div>');
}
$csrf = (string)$_SESSION['csrf'];

// ---------- amallar ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) { flash('Sahifa eskirgan, qaytadan urinib ko‘ring.'); go(); }
    $act = (string)($_POST['act'] ?? ''); $ph = norm_phone($_POST['ph'] ?? '');
    $back = 'st=' . urlencode((string)$ph);
    if ($act === 'lookup') { go('tek=' . urlencode((string)($_POST['q'] ?? ''))); }
    if ($ph === null) { flash("Raqam noto'g'ri."); go(); }
    if ($act === 'block' || $act === 'unblock') {
        store_update('students', function (&$d) use ($ph, $act) {
            if (!isset($d[$ph])) { $d[$ph] = ['fn' => '', 'ln' => '', 'groups' => [], 'first' => time(), 'logins' => 0, 'opens' => 0, 'videos' => 0, 'devices' => [], 'games' => []]; }
            $d[$ph]['blocked'] = $act === 'block';
        });
        flash($act === 'block' ? 'Raqam bloklandi.' : 'Blok olib tashlandi.'); go($back);
    }
    if ($act === 'devreset') {
        store_update('students', function (&$d) use ($ph) { if (isset($d[$ph])) { $d[$ph]['devices'] = []; $d[$ph]['denied'] = 0; } });
        flash("Qurilmalar tozalandi. O'quvchi qaytadan kiradi."); go($back);
    }
    if ($act === 'devdel') {
        $id = preg_replace('/[^A-Za-z0-9]/', '', (string)($_POST['dev'] ?? ''));
        store_update('students', function (&$d) use ($ph, $id) { unset($d[$ph]['devices'][$id]); });
        flash("Qurilma o'chirildi."); go($back);
    }
    if ($act === 'refresh') {
        [$st, $j] = menta_get('/students/by-phone', ['phone' => $ph]);
        if ($st === 200 && $j) {
            $i = menta_student($j);
            store_update('students', function (&$d) use ($ph, $i) { if (isset($d[$ph])) { $d[$ph] = array_merge($d[$ph], $i, ['synced' => time()]); } });
            flash("Ma'lumot Menta'dan yangilandi.");
        } else { flash($st === 404 ? "Menta'da bu raqam endi yo'q." : "Menta javob bermadi (kod $st)."); }
        go($back);
    }
    go();
}

$S = store_read('students');
$msg = flash();
$head = '<div class="top"><h1><a href="admin.php" style="color:inherit;text-decoration:none">YouTubeAI.uz — admin</a></h1><div style="display:flex;gap:8px"><a class="btn soft sm" href="admin.php?csv=1">CSV yuklab olish</a><a class="btn soft sm" href="admin.php?chiqish=1">Chiqish</a></div></div>' .
    ($msg ? '<div class="msg">' . h($msg) . '</div>' : '') .
    (is_setup() ? '' : '<div class="msg err">Menta kaliti hali yozilmagan: config.php faylida <b>menta_key</b> qatorini to‘ldiring. Shungacha o‘quvchilar kira olmaydi.</div>');

function grp_txt(array $s, string $k): string {
    $a = array_values(array_unique(array_filter(array_map(function ($g) use ($k) { return $g[$k] ?? ''; }, $s['groups'] ?? []))));
    return $a ? implode(', ', $a) : '—';
}
function status_chip(array $s, int $max): string {
    if (!empty($s['blocked'])) { return '<span class="chip bad">Bloklangan</span>'; }
    if (!empty($s['denied'])) { return '<span class="chip warn">Ortiqcha qurilma: ' . (int)$s['denied'] . '</span>'; }
    return '<span class="chip ok">Faol</span>';
}
$max = max(1, (int)(cfg()['max_devices'] ?? 2));

// ---------- CSV ----------
if (isset($_GET['csv'])) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="youtubeai-oquvchilar-' . date('Y-m-d') . '.csv"');
    $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
    fputcsv($o, ['Ism', 'Familiya', 'Telefon', 'Kurs', 'Potok', 'Guruh', 'Mentor', 'Kirishlar', "O'yin ochishlar", 'Videolar', 'Qurilmalar', 'Birinchi kirish', 'Oxirgi faollik', 'Holat']);
    foreach ($S as $ph => $s) {
        $cell = function ($v) { $v = (string)$v; return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v; }; // Excel formulasidan himoya
        fputcsv($o, [$cell($s['fn'] ?? ''), $cell($s['ln'] ?? ''), "'" . $ph, $cell(grp_txt($s, 'course')), $cell(grp_txt($s, 'stream')), $cell(grp_txt($s, 'group')), $cell(grp_txt($s, 'mentor')),
            $s['logins'] ?? 0, $s['opens'] ?? 0, $s['videos'] ?? 0, count($s['devices'] ?? []), date('Y-m-d H:i', (int)($s['first'] ?? 0)), date('Y-m-d H:i', (int)($s['last'] ?? 0)), !empty($s['blocked']) ? 'bloklangan' : 'faol']);
    }
    exit;
}

// ---------- raqamni Menta'da tekshirish ----------
if (isset($_GET['tek'])) {
    $p = norm_phone($_GET['tek']); $b = $head . '<p><a href="admin.php">← Ro‘yxatga qaytish</a></p><div class="card"><h2>Raqamni Menta’da tekshirish</h2>';
    if ($p === null) { $b .= "<p>Raqam noto'g'ri yozilgan.</p>"; }
    else {
        [$st, $j] = menta_get('/students/by-phone', ['phone' => $p]);
        if ($st === 200 && $j) {
            $i = menta_student($j);
            $b .= '<div class="row"><span>Ism familiya</span><b>' . h(trim($i['fn'] . ' ' . $i['ln'])) . '</b></div><div class="row"><span>Telefon</span><span>' . h(fmt_phone($p)) . '</span></div>';
            foreach ($i['groups'] as $g) { $b .= '<div class="row"><span>' . h($g['course']) . ' · ' . h($g['stream']) . ' · ' . h($g['group']) . '</span><span>Mentor: ' . h($g['mentor'] ?: 'biriktirilmagan') . '</span></div>'; }
            if (!$i['groups']) { $b .= '<div class="row"><span class="mute">Guruhga biriktirilmagan</span></div>'; }
            $b .= '<p class="mute sm">' . (isset($S[$p]) ? 'Bu o‘quvchi saytga kirgan: <a href="admin.php?st=' . urlencode($p) . '">kartasini ochish</a>.' : 'Bu o‘quvchi saytga hali kirmagan.') . '</p>';
        } elseif ($st === 404) { $b .= '<p>Bu raqam Menta’da topilmadi.</p>'; }
        elseif ($st === 400) { $b .= '<p>Menta so‘rovni qabul qilmadi: ' . h((string)($j['message'] ?? '')) . '</p>'; }
        elseif ($st === 401) { $b .= '<p>Menta kalitni qabul qilmadi. config.php dagi kalitni tekshiring.</p>'; }
        else { $b .= '<p>Menta javob bermadi (kod ' . (int)$st . ').</p>'; }
    }
    page('Tekshirish', $b . '</div>');
}

// ---------- bitta o'quvchi ----------
if (isset($_GET['st'])) {
    $p = norm_phone($_GET['st']); $s = $p ? ($S[$p] ?? null) : null;
    if (!$s) { flash("O'quvchi topilmadi."); go(); }
    $f = function (string $act, string $label, string $cls = 'soft', string $extra = '') use ($p, $csrf) {
        return '<form class="in" method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="ph" value="' . h($p) . '"><input type="hidden" name="act" value="' . $act . '">' . $extra . '<button class="btn sm ' . $cls . '">' . $label . '</button></form>';
    };
    $b = $head . '<p><a href="admin.php">← Ro‘yxatga qaytish</a></p><div class="grid2"><div class="card"><h2>' . h(trim(($s['fn'] ?? '') . ' ' . ($s['ln'] ?? '')) ?: 'Ismsiz') . ' ' . status_chip($s, $max) . '</h2>' .
        '<div class="row"><span>Telefon</span><span>' . h(fmt_phone($p)) . '</span></div>';
    foreach (($s['groups'] ?? []) as $g) {
        $b .= '<div class="row"><span>Kurs</span><span>' . h($g['course']) . '</span></div><div class="row"><span>Potok</span><span>' . h($g['stream']) . '</span></div><div class="row"><span>Guruh</span><span>' . h($g['group']) . '</span></div><div class="row"><span>Mentor</span><span>' . h($g['mentor'] ?: 'biriktirilmagan') . '</span></div>';
    }
    if (empty($s['groups'])) { $b .= '<div class="row"><span class="mute">Guruhga biriktirilmagan</span></div>'; }
    $b .= '<div class="row"><span>Menta’dan olingan</span><span class="mute">' . ago($s['synced'] ?? null) . '</span></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' .
        $f('refresh', 'Menta’dan yangilash') . (!empty($s['blocked']) ? $f('unblock', 'Blokdan chiqarish') : $f('block', 'Bloklash', 'red')) . '</div></div>';
    $b .= '<div class="card"><h2>Faollik</h2><div class="row"><span>Birinchi kirish</span><span>' . ago($s['first'] ?? null) . '</span></div><div class="row"><span>Oxirgi faollik</span><span>' . ago($s['last'] ?? null) . '</span></div>' .
        '<div class="row"><span>Kirishlar</span><b>' . (int)($s['logins'] ?? 0) . '</b></div><div class="row"><span>O‘yin ochishlar</span><b>' . (int)($s['opens'] ?? 0) . '</b></div><div class="row"><span>Olingan videolar</span><b>' . (int)($s['videos'] ?? 0) . '</b></div>';
    $gm = $s['games'] ?? []; arsort($gm);
    foreach (array_slice($gm, 0, 6, true) as $g => $n) { $b .= '<div class="row"><span class="mute">' . h($g) . '</span><span>' . (int)$n . ' ta video</span></div>'; }
    $b .= '</div><div class="card"><h2>Qurilmalar: ' . count($s['devices'] ?? []) . ' / ' . $max . '</h2>';
    foreach (($s['devices'] ?? []) as $id => $dv) {
        $b .= '<div class="row"><span>' . h($dv['label'] ?? 'Qurilma') . '<br><span class="mute sm">oxirgi: ' . ago($dv['last'] ?? null) . '</span></span>' . $f('devdel', 'O‘chirish', 'soft', '<input type="hidden" name="dev" value="' . h($id) . '">') . '</div>';
    }
    if (empty($s['devices'])) { $b .= '<p class="mute">Qurilma yo‘q.</p>'; }
    if (!empty($s['denied'])) { $b .= '<p class="sm">Ortiqcha qurilmadan kirishga urinish: <b>' . (int)$s['denied'] . '</b> marta, oxirgisi ' . ago($s['denied_at'] ?? null) . '.</p>'; }
    $b .= '<div style="margin-top:12px">' . $f('devreset', 'Hamma qurilmani tozalash') . '</div></div></div>';
    page('O‘quvchi', $b);
}

// ---------- ro'yxat ----------
$q = trim((string)($_GET['q'] ?? '')); $fm = (string)($_GET['m'] ?? ''); $fg = (string)($_GET['g'] ?? ''); $fs = (string)($_GET['s'] ?? '');
$mentors = []; $groups = []; $tot = ['n' => 0, 'day' => 0, 'week' => 0, 'vid' => 0, 'blk' => 0, 'den' => 0]; $now = time();
foreach ($S as $ph => $s) {
    foreach (($s['groups'] ?? []) as $g) { if ($g['mentor'] !== '') { $mentors[$g['mentor']] = 1; } if ($g['group'] !== '') { $groups[$g['group']] = 1; } }
    $tot['n']++; $tot['vid'] += (int)($s['videos'] ?? 0);
    if (($s['last'] ?? 0) > $now - 86400) { $tot['day']++; }
    if (($s['last'] ?? 0) > $now - 7 * 86400) { $tot['week']++; }
    if (!empty($s['blocked'])) { $tot['blk']++; }
    if (!empty($s['denied'])) { $tot['den']++; }
}
ksort($mentors); ksort($groups, SORT_NATURAL);
$rows = [];
foreach ($S as $ph => $s) {
    if ($q !== '') {
        $hay = mb_strtolower(($s['fn'] ?? '') . ' ' . ($s['ln'] ?? '') . ' ' . $ph); $qd = preg_replace('/\D+/', '', $q);
        if (mb_strpos($hay, mb_strtolower($q)) === false && ($qd === '' || strpos($ph, $qd) === false)) { continue; }
    }
    if ($fm !== '' && !in_array($fm, array_column($s['groups'] ?? [], 'mentor'), true)) { continue; }
    if ($fg !== '' && !in_array($fg, array_column($s['groups'] ?? [], 'group'), true)) { continue; }
    if ($fs === 'blk' && empty($s['blocked'])) { continue; }
    if ($fs === 'den' && empty($s['denied'])) { continue; }
    if ($fs === 'zero' && !empty($s['videos'])) { continue; }
    $rows[$ph] = $s;
}
uasort($rows, function ($a, $b) { return ($b['last'] ?? 0) <=> ($a['last'] ?? 0); });
$opt = function (array $a, string $cur, string $all) { $o = '<option value="">' . $all . '</option>'; foreach (array_keys($a) as $k) { $o .= '<option' . ((string)$k === $cur ? ' selected' : '') . '>' . h($k) . '</option>'; } return $o; };
$b = $head . '<div class="tiles"><div class="tile"><span>Saytga kirgan o‘quvchilar</span><b>' . $tot['n'] . '</b></div><div class="tile"><span>Bugun faol</span><b>' . $tot['day'] . '</b></div><div class="tile"><span>Shu hafta faol</span><b>' . $tot['week'] . '</b></div><div class="tile"><span>Olingan videolar</span><b>' . $tot['vid'] . '</b></div><div class="tile"><span>Bloklangan</span><b>' . $tot['blk'] . '</b></div><div class="tile"><span>Ortiqcha qurilma urinishi</span><b>' . $tot['den'] . '</b></div></div>';
$b .= '<form class="bar" method="get"><input type="text" name="q" value="' . h($q) . '" placeholder="Ism yoki telefon bo‘yicha qidirish" aria-label="Qidirish"><select name="m" aria-label="Mentor">' . $opt($mentors, $fm, 'Hamma mentorlar') . '</select><select name="g" aria-label="Guruh">' . $opt($groups, $fg, 'Hamma guruhlar') . '</select><select name="s" aria-label="Holat"><option value="">Hamma holat</option><option value="blk"' . ($fs === 'blk' ? ' selected' : '') . '>Bloklanganlar</option><option value="den"' . ($fs === 'den' ? ' selected' : '') . '>Ortiqcha qurilma</option><option value="zero"' . ($fs === 'zero' ? ' selected' : '') . '>Video olmaganlar</option></select><button class="btn">Ko‘rsatish</button></form>';
$b .= '<div class="tw"><table><thead><tr><th scope="col">Ism familiya</th><th scope="col">Telefon</th><th scope="col">Kurs · potok</th><th scope="col">Guruh</th><th scope="col">Mentor</th><th scope="col">Video</th><th scope="col">Qurilma</th><th scope="col">Oxirgi faollik</th><th scope="col">Holat</th></tr></thead><tbody>';
foreach ($rows as $ph => $s) {
    $b .= '<tr><td><a href="admin.php?st=' . urlencode($ph) . '">' . h(trim(($s['fn'] ?? '') . ' ' . ($s['ln'] ?? '')) ?: 'Ismsiz') . '</a></td><td>' . h(fmt_phone($ph)) . '</td><td>' . h(grp_txt($s, 'course')) . '<br><span class="mute sm">' . h(grp_txt($s, 'stream')) . '</span></td><td>' . h(grp_txt($s, 'group')) . '</td><td>' . h(grp_txt($s, 'mentor')) . '</td><td>' . (int)($s['videos'] ?? 0) . '</td><td>' . count($s['devices'] ?? []) . ' / ' . $max . '</td><td>' . ago($s['last'] ?? null) . '</td><td>' . status_chip($s, $max) . '</td></tr>';
}
if (!$rows) { $b .= '<tr><td colspan="9" class="mute" style="text-align:center;padding:26px">' . ($S ? 'Bu shartga mos o‘quvchi yo‘q.' : 'Hali hech kim kirmagan. O‘quvchi saytga raqami bilan kirganda shu yerda paydo bo‘ladi.') . '</td></tr>'; }
$b .= '</tbody></table></div><p class="mute sm">Ko‘rsatilgan: ' . count($rows) . ' / ' . count($S) . '. Ro‘yxatda faqat saytga kirgan o‘quvchilar bor: Menta butun ro‘yxatni bermaydi, faqat raqam bo‘yicha javob beradi.</p>';
$b .= '<div class="card" style="margin-top:14px"><h2>Raqamni Menta’da tekshirish</h2><form class="bar" method="post" style="margin:0"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="act" value="lookup"><input type="hidden" name="ph" value="+998000000000"><input type="text" name="q" inputmode="tel" placeholder="+998 90 123 45 67" aria-label="Telefon raqam" required><button class="btn soft">Tekshirish</button></form><p class="mute sm" style="margin:8px 0 0">O‘quvchi saytga kirmagan bo‘lsa ham, uning kursi, guruhi va mentorini ko‘rsatadi.</p></div>';
page('Admin', $b);
