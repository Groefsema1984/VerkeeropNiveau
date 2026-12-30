// Nieuwjaarsactie (Sander 30-12): t/m 31 januari 2027 "30 dagen gratis" in plaats van "7 dagen gratis" (actie.js, kopie van
// op-niveau.nl/js/actie.js). Daarna weer 7 dagen. Gebruik: POORT=8796 node tools/actietest.js
const { chromium } = require('playwright');
const POORT = process.env.POORT || 8796;
(async () => {
  const b = await chromium.launch(); let fout = 0; const ok = (v, t) => { console.log((v ? '✓ ' : '✗ ') + t); if (!v) fout++; };
  const kijk = async (pad, datum, klaar) => {
    const c = await b.newContext(); await c.addInitScript(([d]) => { window.GEZIN_URL = 'https://x.invalid'; const D = Date, t = new D(d).getTime(); Date.now = () => t; }, [datum]);
    await c.route(u => !u.href.startsWith('http://127.0.0.1:' + POORT), r => r.abort());
    const p = await c.newPage(); const pf = []; p.on('pageerror', e => pf.push(e.message)); p.on('console', m => { if (/Content Security Policy/.test(m.text())) pf.push(m.text()); });
    await p.goto(`http://127.0.0.1:${POORT}/${pad}`); await p.waitForTimeout(600); if (klaar) await p.evaluate(klaar); await p.waitForTimeout(200);
    const t = await p.evaluate(() => document.body.innerText); await c.close(); return { t, pf };
  };
  let r = await kijk('uitleg/', '2026-12-31T10:00:00Z');
  ok(/30 dagen gratis/.test(r.t) && !/7 dagen gratis/.test(r.t), 'uitlegpagina tijdens de actie: 30 dagen gratis');
  ok(!r.pf.length, 'uitlegpagina: geen fouten of CSP-meldingen' + (r.pf[0] ? ': ' + r.pf[0] : ''));
  r = await kijk('uitleg/', '2027-02-01T10:00:00Z');
  ok(/7 dagen gratis/.test(r.t) && !/30 dagen gratis/.test(r.t), 'na 31 januari: weer 7 dagen gratis');
  r = await kijk('index.html', '2026-12-31T10:00:00Z', () => { S = nieuweToestand(); go('welkom'); });
  ok(/30 dagen gratis/.test(r.t) && !/7 dagen gratis/.test(r.t), 'app, welkomscherm: 30 dagen gratis (ook later getekend)');
  ok(!r.pf.length, 'app: geen fouten of CSP-meldingen' + (r.pf[0] ? ': ' + r.pf[0] : ''));
  await b.close(); console.log(fout ? fout + ' fout(en)' : 'Nieuwjaarsactie klopt'); process.exit(fout ? 1 : 0);
})();
