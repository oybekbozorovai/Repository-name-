#!/usr/bin/env python3
"""Saytning yagona HTML fayliga 4 ta yangi o'yinni qo'shadi (duel, rps, power, sort).
Ishlatish: python3 add_games.py kirish.html chiqish.html"""
import sys, re, json, base64, os
src, dst = sys.argv[1], sys.argv[2]
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'yangi4')
IDS = ['duel', 'rps', 'power', 'sort']
UZ = {'duel': "Qilichboz sharlar", 'rps': "Tosh, qaychi, qog'oz", 'power': "×2 mi yoki +3 mi?", 'sort': "Ranglarni saralash"}
NEWS = "4 ta yangi o'yin qo'shildi: Qilichboz sharlar, Tosh-qaychi-qog'oz, \"×2 mi yoki +3 mi?\" va Ranglarni saralash. Ular ro'yxat tepasida, YANGI belgisi bilan turadi."
s = open(src, encoding='utf-8').read()

def enc(obj):  # JSON, <script> ichida xavfsiz
    return json.dumps(obj, ensure_ascii=False).replace('</', '<\\/')
def get(i):
    m = re.search(r'(<script type="application/json" id="%s">)(.*?)(</script>)' % i, s, re.S); assert m, i; return m
def put(i, obj):
    global s
    m = get(i); s = s[:m.start(2)] + enc(obj) + s[m.end(2):]
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:60]); s = s.replace(old, new)

assert 'id="g_duel"' not in s, "o'yinlar allaqachon qo'shilgan"
meta = json.loads(get('fg_meta').group(2)); meta += json.load(open(D + '/sozlamalar.json', encoding='utf-8')); put('fg_meta', meta)
cov = json.loads(get('fg_cov').group(2))
for i in IDS: cov[i] = 'data:image/jpeg;base64,' + base64.b64encode(open(D + '/rasmlar/%s.jpg' % i, 'rb').read()).decode()
put('fg_cov', cov)
put('fg_ord', IDS + json.loads(get('fg_ord').group(2)))
blocks = ''.join('<script type="application/json" id="g_%s">%s</script>\n' % (i, enc(open(D + '/oyinlar/%s.html' % i, encoding='utf-8').read())) for i in IDS)
m = get('g_odd'); s = s[:m.start()] + blocks + s[m.start():]
rep('var UZ={', 'var UZ={' + ''.join('%s:%s,' % (i, json.dumps(UZ[i], ensure_ascii=False)) for i in IDS))
m = re.search(r'var NEW=\{[^}]*\};', s); s = s[:m.start()] + 'var NEW={duel:1,rps:1,power:1,sort:1};' + s[m.end():]
rep('var CATS=[', 'var CATS=[["new","Yangi o\'yinlar",["duel","rps","power","sort"]],')
rep('if(!S.news)S.news=[];', 'if(!S.news)S.news=[];if(!S.n1222){S.n1222=1;S.news.unshift({t:%s,at:1797922800000})}' % json.dumps(NEWS, ensure_ascii=False))
open(dst, 'w', encoding='utf-8').write(s); print('ok', len(s), len(meta), 'ta o\'yin')
