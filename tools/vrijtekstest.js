// Wat het kind zelf typt, gaat nooit naar de voorleesstem (thread 19, 1-1-2027): de opnames zijn openbaar. Verkeer leest
// alleen vaste teksten voor (vraag, antwoorden, hint, uitleg); het getoonde "Jouw antwoord" staat in class="vrij".
// De opnames komen straks van stem.op-niveau.nl en stem2.op-niveau.nl: die moeten in media-src staan.
// Draai: node tools/vrijtekstest.js (start zelf een server op poort 8799)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), { spawn } = require('child_process');
const POORT = process.env.POORT || 8799; const MERK = 'qzxwvpim';
let fouten = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fouten++; };
const lees = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const csp = (lees('index.html').match(/media-src[^;"]*/) || [''])[0];
ok(/https:\/\/stem\.op-niveau\.nl/.test(csp) && /https:\/\/stem2\.op-niveau\.nl/.test(csp), 'index.html: media-src laat stem.op-niveau.nl en stem2.op-niveau.nl toe');
ok(/Jouw antwoord: <span class="vrij">' \+ antwTekst/.test(lees('src/spel.js')), 'spel.js: het gegeven antwoord op de uitslag staat in class="vrij"');
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const c = await b.newContext();
  await c.addInitScript(() => { window.GEZIN_URL = ''; });
  const naarStem = [];
  await c.route(u => !u.href.startsWith(`http://127.0.0.1:${POORT}`), r => { const d = r.request().postData(); if (d) naarStem.push(d); r.abort(); });
  const p = await c.newPage(); await p.goto(`http://127.0.0.1:${POORT}/index.html`); await p.waitForTimeout(800);
  const ids = await p.evaluate(() => Object.keys(VRAGEN).filter(id => VRAGEN[id].t === 'in').slice(0, 12));
  ok(ids.length >= 10, ids.length + ' typvragen om mee te testen');
  for (const id of ids) {
    await p.evaluate(id => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3, stem: true, leessteun: true }); R = { soort: 'oef', ld: LD[VRAGEN[id].ld], lijst: [id], i: 0, antw: [], naam: 'Test' }; go('spel'); }, id);
    for (let k = 0; k < 2; k++) {
      await p.evaluate(m => { const i = document.querySelector('#invul'); if (i) { i.value = m; i.dispatchEvent(new Event('input', { bubbles: true })); } }, MERK);
      await p.evaluate(() => { const c = document.querySelector('#check'); if (c && !c.disabled) c.click(); if (R.zkKies) R.zkKies('zeker'); });
      await p.waitForTimeout(80);
    }
    await p.evaluate(() => { const l = document.querySelector('#lees'); if (l) l.click(); }); await p.waitForTimeout(80);
  }
  // de uitslag met "Jouw antwoord" ook laten voorlezen: alles wat op het scherm staat
  await p.evaluate(m => { S.stem = true; document.querySelectorAll('.vrij').forEach(x => { if (!x.textContent.includes(m)) x.textContent += m; }); }, MERK);
  await p.waitForTimeout(300);
  ok(naarStem.length > 0, 'er ging voorleestekst naar de stem (' + naarStem.length + ' zinnen)');
  ok(!naarStem.some(d => d.toLowerCase().includes(MERK)), 'het getypte antwoord ging nooit naar de stem');
  await b.close(); srv.kill();
  console.log(fouten ? fouten + ' fout(en)' : 'Vrije tekst: nooit naar de voorleesstem');
  process.exit(fouten ? 1 : 0);
})();
