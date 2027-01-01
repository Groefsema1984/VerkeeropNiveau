// Gratis instaptoets in de winkel-app/het startscherm (kwaliteitscontrole 1-1, tweede ronde):
// wie stopt of de app sluit midden in de toets, komt er bij de volgende keer gewoon weer in (niet steeds terug naar Alle vakken),
// en een toets zonder uitslag geeft geen voortgang door aan het startscherm. Ook een toestel dat al vastzat komt weer in de toets.
// Draai: node tools/instapvasttest.js (start zelf een server op poort 8798)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = process.env.POORT3 || 8798, BASIS = `http://127.0.0.1:${POORT}`;
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++; };
const wacht = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await wacht(800);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 } }); await c.addInitScript(() => { window.GEZIN_URL = ''; });
  const naarStart = [];
  await c.route(u => !u.href.startsWith(BASIS), r => { if (/op-niveau\.nl\/app\//.test(r.request().url())) { naarStart.push(r.request().url()); return r.fulfill({ contentType: 'text/html', body: '<p>Alle vakken</p>' }); } return r.abort(); });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const scherm = () => p.evaluate(() => (document.querySelector('#instapKlas, [data-scherm]') || {}).id || (typeof S !== 'undefined' && S ? (S.opnTest ? 'test:' : '') + (document.body.dataset.scherm || '') : ''));
  const inToets = () => p.evaluate(() => typeof S !== 'undefined' && !!S.opnTest && !!document.querySelector('#app') && !/Alle vakken/.test(document.body.innerText.slice(0, 40)));
  // 1. eerste keer vanaf het startscherm: de toets begint
  await p.goto(`${BASIS}/index.html?schil=1&test=1`); await wacht(900);
  ok(await inToets(), 'eerste keer: de instaptoets begint');
  // 2. stoppen in dit bezoek: terug naar Alle vakken, zonder voortgang (vg) in het adres
  await p.evaluate(() => go('home')); await wacht(700);
  ok(naarStart.length === 1, 'stoppen in dit bezoek gaat terug naar Alle vakken');
  ok(naarStart.length === 1 && !/[?&]vg=/.test(naarStart[0]), 'zonder uitslag gaat er geen voortgang mee naar het startscherm');
  // 3. daarna opnieuw openen (S.opnTest staat nog op het apparaat): de toets begint weer, niet meteen terug
  await p.goto(`${BASIS}/index.html`); await wacht(900);
  ok(naarStart.length === 1 && await inToets(), 'opnieuw openen na stoppen: weer in de toets');
  // 4. app sluiten midden in de toets (herladen met een halve toets op het apparaat): weer in de toets
  await p.reload(); await wacht(900);
  ok(naarStart.length === 1 && await inToets(), 'herladen midden in de toets: weer in de toets');
  // 5. toestel dat al vastzat (oude versie): S.opnTest bewaard, dan een ander scherm bij het openen
  await p.evaluate(() => { S.opnTest = true; bewaar(); }); await p.goto(`${BASIS}/index.html`); await wacht(900);
  ok(naarStart.length === 1 && await inToets(), 'een toestel dat al vastzat komt weer in de toets');
  // 6. toets af: uitslag bewaard, daarna het dichte vak (geen nieuwe toets)
  await p.evaluate(() => { localStorage.setItem(opnTestSleutel(), JSON.stringify({ n: 2, delen: [], t: Date.now() })); go('home'); }); await wacht(700);
  ok(await p.evaluate(() => !!document.getElementById('opnTestKoppel')), 'met uitslag: het dichte vak met de uitslag');
  ok(errs.length === 0, 'geen fouten in de pagina' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); srv.kill();
  console.log(fouten ? `Instaptoets opnieuw openen: ${fouten} fout(en)` : 'Instaptoets opnieuw openen: goed'); process.exit(fouten ? 1 : 0);
})();
