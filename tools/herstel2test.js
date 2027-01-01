// Kwaliteitscontrole 1-1-2027 deel 2 (Verkeer), in de echte app:
// 1. Terugknop van browser of telefoon: terug naar het vorige scherm van Verkeer; in een toets eerst de vraag "Wil je stoppen?".
// 2. Een toets na herladen: op het dashboard "Verder met de toets", op dezelfde vraag, met dezelfde antwoorden en resttijd.
// 3. Oefenronde met hulp: de uitslag zegt "waarvan 1 met hulp" en niet "Alles goed! Knap gedaan."
// 4. Filmvraag op een laptop van 1366x768: na het stoppen van de film staan alle antwoorden in beeld.
// 5. Instaptoets met 0 goed komt uit onder het laagste gespeelde blok.
// Draai: node tools/herstel2test.js (start zelf een server op poort 8799)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = process.env.POORT2 || 8799;
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++; };
const wacht = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await wacht(800);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }); await c.addInitScript(() => { window.GEZIN_URL = ''; });
  await c.route(u => !u.href.startsWith(`http://127.0.0.1:${POORT}`), r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${POORT}/index.html`); await wacht(800);
  await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3 }); bewaar(); go('home'); }); await wacht(200);
  // 1. terugknop
  const ld = await p.evaluate(() => ldVanNiveau(3)[0].id);
  await p.evaluate(id => go('les', id), ld); await wacht(200);
  await p.goBack(); await wacht(300);
  ok(await p.evaluate(() => document.body.dataset.scherm === 'home'), 'terug vanaf een les: naar het dashboard, niet de app uit');
  await p.evaluate(id => startRonde(LD[id], 'toets'), ld); await wacht(300);
  await p.goBack(); await wacht(300);
  ok(await p.evaluate(() => !!document.querySelector('#stopvraag') && R && R.soort === 'toets' && document.body.dataset.scherm === 'spel'), 'terug in een toets: eerst de vraag "Wil je stoppen?"');
  await p.click('#stopVerder'); await wacht(150);
  // 2. hervatten na herladen
  await p.evaluate(() => { const q = VRAGEN[R.lijst[0]]; R.antw.push({ id: R.lijst[0], goed: true, keuze: q.a }); R.i = 2; go('spel'); }); await wacht(200);
  const voor = await p.evaluate(() => ({ lijst: R.lijst.join(), i: R.i, n: R.antw.length }));
  await p.reload(); await wacht(900);
  ok(await p.evaluate(() => !!document.querySelector('#hervat')), 'na herladen: het dashboard vraagt "Verder met de toets"');
  await p.click('#hervatJa'); await wacht(300);
  const na = await p.evaluate(() => ({ lijst: R.lijst.join(), i: R.i, n: R.antw.length, s: R.soort }));
  ok(na.s === 'toets' && na.lijst === voor.lijst && na.i === voor.i && na.n === voor.n, 'verder op dezelfde vraag met dezelfde antwoorden (vraag ' + (na.i + 1) + ')');
  await p.click('#stop'); await wacht(150); await p.click('#stopJa'); await wacht(200);
  ok(await p.evaluate(() => !localStorage.getItem('verkeeropniveau-lopend')), 'na Stoppen is er niets meer bewaard');
  // examen: resttijd blijft
  const ex = await p.evaluate(() => Object.keys(EXAMENS).find(k => EXAMENS[k].minuten));
  await p.evaluate(k => { startExamen(k); R.eind = Date.now() + 600e3; go('spel'); }, ex); await wacht(200);
  await p.reload(); await wacht(900); await p.click('#hervatJa'); await wacht(200);
  const rest = await p.evaluate(() => Math.round((R.eind - Date.now()) / 1000));
  ok(rest > 580 && rest <= 600, 'proefexamen na herladen: de resttijd is bewaard (' + rest + ' s)');
  await p.click('#stop'); await wacht(150); await p.click('#stopJa'); await wacht(200);
  // oud bewaard (meer dan een dag): niet meer aanbieden
  await p.evaluate(() => { localStorage.setItem('verkeeropniveau-lopend', JSON.stringify({ t: Date.now() - 2 * 864e5, soort: 'instap', lijst: [Object.keys(VRAGEN)[0]], i: 0, antw: [] })); go('home'); }); await wacht(200);
  ok(await p.evaluate(() => !document.querySelector('#hervat') && !localStorage.getItem('verkeeropniveau-lopend')), 'ouder dan een dag: niet meer aangeboden en weggehaald');
  // 3. uitslag met hulp
  const uit = await p.evaluate(id => { startRonde(LD[id], 'oef'); R.antw = R.lijst.map((x, i) => Object.assign({ id: x, goed: true, keuze: 0 }, i === 0 ? { hulp: true } : {})); R.i = R.lijst.length - 1; klaar(); return document.querySelector('#app').innerText; }, ld); await wacht(200);
  ok(/waarvan 1 met hulp/.test(uit) && !/Alles goed! Knap gedaan/.test(uit), 'uitslag: "waarvan 1 met hulp", geen "Alles goed!"');
  // 4. filmvraag op de laptop
  const fid = await p.evaluate(() => Object.keys(VRAGEN).find(id => VRAGEN[id].t === 'film' && VRAGEN[id].o && VRAGEN[id].o.length >= 2));
  await p.evaluate(id => { const q = VRAGEN[id]; R = { soort: 'oef', ld: LD[q.ld], lijst: [id], i: 0, antw: [], naam: 'film' }; go('spel'); }, fid); await wacht(1500);
  await p.evaluate(() => { const v = document.querySelector('#film'); if (v) { v.pause(); v.currentTime = VRAGEN[R.lijst[0]].stop + .1; v.dispatchEvent(new Event('timeupdate')); } }); await wacht(1200);
  const binnen = await p.evaluate(() => [...document.querySelectorAll('.opties button')].every(x => { const r = x.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.top >= 0; }));
  ok(binnen, 'filmvraag op 1366x768: alle antwoorden in beeld als de film stopt (' + fid + ')');
  // 5. instaptoets met 0 goed
  const n = await p.evaluate(() => { R = { soort: 'instap', instap: { start: 6, n: 4, blok: 3, uitslag: [{ n: 6, goed: 0 }, { n: 5, goed: 0 }, { n: 4, goed: 0 }] }, lijst: [], i: 0, antw: [] }; const v = S.niveau; S.niveau = 0; S.gezin = null; S.school = null; instapKlaar(); const uit = S.niveau; S.niveau = v; return uit; });
  ok(n === 3, 'instaptoets 0 goed op 6, 5 en 4: niveau 3 (kreeg ' + n + ')');
  ok(!errs.length, 'geen fouten in de pagina' + (errs.length ? ': ' + errs[0] : ''));
  await b.close(); srv.kill(); process.exit(fouten ? 1 : 0);
})();
