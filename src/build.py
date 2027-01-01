"""Bouwt index.html + app.<bouw>.js uit src/. Gebruik: python3 src/build.py"""
import os, glob, hashlib, re, base64
d = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(d, '..')
r = lambda f: open(os.path.join(d, f), encoding='utf-8').read()
delen = ['master.js', 'sociaal.js', 'uitspraak.js','aoede.js', 'rvv.js', 'teken.js', 'voorrang.js', '../film/films.js', '../film/stem/stem.js', 'inhoud.js', 'inhoud-vo.js', 'inhoud-varia.js', 'inhoud-extra.js', 'inhoud-gevaar.js', 'inhoud-groep8.js', 'inhoud-groep34.js', 'inhoud-beeld.js', 'inhoud-foto.js', 'inhoud-route.js', 'motor.js', 'hulpstand.js', 'schermen.js', 'terug.js', 'spel.js', 'hervat.js', 'route.js', 'kopbalk.js', 'lancering.js', 'gezin.js', 'school.js', 'kwaliteit.js', 'uitlegfilms.js', 'opnapp.js', 'maker.js']
js = "const BOUW = '/*BOUW*/';\n" + '\n'.join(r(f) for f in delen)
# echte Nederlandse woorden (OpenTaal, tools/bron/opentaal-woorden.txt.gz) op één letter afstand van een woord uit Verkeer
# (erbij, eraf, anders of twee omgedraaid; zelfde eerste letter): een tikfout die zo'n woord oplevert telt niet goed (licht/lucht, langer/lager)
assert "'/*ECHTWOORDEN*/'" in js, 'motor.js: /*ECHTWOORDEN*/ niet gevonden'
import gzip, json, unicodedata
_zc = re.sub(r'/\*[\s\S]*?\*/', '', js); _zc = re.sub(r'(?<![:\'"\\\w/])//[^\n]*', '', _zc)
_vw = {''.join(c for c in unicodedata.normalize('NFD', t.lower()) if not unicodedata.combining(c)) for t in re.findall(r'[A-Za-zÀ-ÖØ-öø-ÿ]{5,}', _zc)}
_nl = {w for w in gzip.open(os.path.join(root, 'tools', 'bron', 'opentaal-woorden.txt.gz'), 'rt', encoding='utf-8').read().split('\n') if re.fullmatch(r'[a-z]+', w)}
_ab = 'abcdefghijklmnopqrstuvwxyz'
def _buren(w):
    for i in range(len(w) + 1):
        for c in _ab: yield w[:i] + c + w[i:]
        if i < len(w):
            yield w[:i] + w[i + 1:]
            for c in _ab: yield w[:i] + c + w[i + 1:]
        if i < len(w) - 1: yield w[:i] + w[i + 1] + w[i] + w[i + 2:]
_echt = sorted({x for v in _vw for x in _buren(v) if x in _nl and x != v and x[:1] == v[:1]})
js = js.replace("'/*ECHTWOORDEN*/'", json.dumps(' '.join(_echt), ensure_ascii=False), 1)
shell = r('shell.html').replace('/*CSS*/', r('app.css'))
bouw = hashlib.sha1((shell + js).encode('utf-8')).hexdigest()[:10]
js = js.replace("const BOUW = '/*BOUW*/';", "const BOUW = '%s';" % bouw)
naam = 'app.%s.js' % bouw
out = shell.replace('<script>\n/*JS*/\n', '<script src="%s"></script>\n<script>\n' % naam, 1)
assert naam in out
# Beveiligingsregel (CSP): alleen eigen scripts plus het ene opstartscript (via zijn hash), verbinding alleen met de eigen server
m = re.search(r'<script>(.*?)</script>', out, re.S)
h = base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
csp = ("default-src 'self'; script-src 'self' 'sha256-%s'; connect-src 'self' https://pgdnappzbdlukhtjpkhk.supabase.co https://op-niveau.nl https://media.op-niveau.nl; "
       "img-src 'self' data: blob: https://op-niveau.nl https://media.op-niveau.nl; style-src 'self' 'unsafe-inline'; font-src 'self' data:; media-src 'self' blob: data: https://pgdnappzbdlukhtjpkhk.supabase.co https://op-niveau.nl https://media.op-niveau.nl https://stem.op-niveau.nl https://stem2.op-niveau.nl; "
       "manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'") % h
out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">' % csp, 1)
assert 'Content-Security-Policy' in out
for oud in glob.glob(os.path.join(root, 'app.*.js')):
    if re.fullmatch(r'app\.[0-9a-f]{10}\.js', os.path.basename(oud)) and os.path.basename(oud) != naam:
        os.remove(oud)
open(os.path.join(root, naam), 'w', encoding='utf-8').write(js)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(out)
sw = r('sw.js').replace('/*BOUW*/', bouw).replace('/*APP*/', naam)
open(os.path.join(root, 'sw.js'), 'w', encoding='utf-8').write(sw)
print('index.html', len(out), naam, len(js))
