// Gratis instaptoets in de winkel-app/het startscherm (kwaliteitscontrole 1-1, eerste en tweede ronde). De hele weg:
// starten, twee vragen, herladen (verder op dezelfde vraag), stoppen (terug naar Alle vakken, geen voortgang mee),
// opnieuw openen (toets begint weer), een toestel dat al vastzat, en doorspelen tot de uitslag (met een goed en een fout antwoord).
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
  const stand = () => p.evaluate(() => ({ s: typeof SCHERM !== 'undefined' ? SCHERM : '', test: typeof S !== 'undefined' && S && !!S.opnTest, soort: typeof R !== 'undefined' && R ? R.soort : null,
    i: typeof R !== 'undefined' && R ? R.i : -1, n: typeof R !== 'undefined' && R ? R.antw.length : -1, lijst: typeof R !== 'undefined' && R ? R.lijst.join() : '', kaart: !!document.querySelector('#hervatJa') }));
  // één vraag beantwoorden zoals een kind: goed of fout kiezen, dan verder
  const beantwoord = async goed => {   // de instaptoets gaat zelf door naar de volgende vraag; wacht daarop
    const i = await p.evaluate(g => { const i = R.i; const q = VRAGEN[R.lijst[i]]; R.kies(g ? goedeKeuze(q) : fouteKeuze(q)); return i; }, goed);
    for (let t = 0; t < 40; t++) { await wacht(100); if (await p.evaluate(i => !R || R.klaar || SCHERM !== 'spel' || R.i !== i, i)) return; }
  };
  const inToets = async () => { const x = await stand(); return x.test && (x.s === 'instapKlas' || (x.s === 'spel' && x.soort === 'instap')); };
  // 1. eerste keer vanaf het startscherm: groep kiezen, toets begint
  await p.goto(`${BASIS}/index.html?schil=1&test=1`); await wacht(900);
  ok(await inToets(), 'eerste keer: de instaptoets begint');
  await p.selectOption('#kl', '4'); await p.click('#ok'); await wacht(300);
  await beantwoord(true); await wacht(200); await beantwoord(false); await wacht(200);
  const voor = await stand();
  ok(voor.s === 'spel' && voor.n === 2 && voor.i === 2, 'twee vragen beantwoord (een goed, een fout)');
  // 2. herladen midden in de toets: vraag om verder te gaan, op dezelfde vraag met dezelfde antwoorden
  await p.reload(); await wacht(900);
  const k = await stand();
  ok(k.s === 'instapKlas' && k.kaart && naarStart.length === 0, 'na herladen: "Verder met de toets" (niet terug naar Alle vakken)');
  await p.click('#hervatJa'); await wacht(300);
  const na = await stand();
  ok(na.s === 'spel' && na.i === voor.i && na.n === 2 && na.lijst === voor.lijst, 'verder op dezelfde vraag (' + (na.i + 1) + ') met dezelfde antwoorden');
  // 3. stoppen in dit bezoek: eerst de vraag, dan terug naar Alle vakken zonder voortgang (vg) in het adres
  await p.click('#stop'); await wacht(150); await p.click('#stopJa'); await wacht(700);
  ok(naarStart.length === 1, 'stoppen gaat terug naar Alle vakken');
  ok(naarStart.length === 1 && !/[?&]vg=/.test(naarStart[0]), 'zonder uitslag gaat er geen voortgang mee naar het startscherm');
  // 4. opnieuw openen na stoppen: de toets begint weer, zonder oude stand
  await p.goto(`${BASIS}/index.html`); await wacht(900);
  const o = await stand();
  ok(naarStart.length === 1 && o.s === 'instapKlas' && !o.kaart, 'opnieuw openen na stoppen: de toets begint opnieuw bij de groepskeuze');
  // 5. een toestel dat al vastzat (oude versie): S.opnTest bewaard, dan een ander scherm bij het openen
  await p.evaluate(() => { S.opnTest = true; bewaar(); }); await p.goto(`${BASIS}/index.html`); await wacht(900);
  ok(naarStart.length === 1 && await inToets(), 'een toestel dat al vastzat komt weer in de toets');
  // 6. doorspelen tot de uitslag, afwisselend goed en fout
  await p.selectOption('#kl', '4'); await p.click('#ok'); await wacht(300);
  for (let i = 0; i < 40; i++) { const x = await stand(); if (x.s !== 'spel' || x.soort !== 'instap') break; await beantwoord(i % 2 === 0); await wacht(60); }
  const u = await p.evaluate(() => ({ uitslag: !!opnTestUitslag(), dicht: !!document.getElementById('opnTestKoppel') || SCHERM === 'uitslag', lopend: !!localStorage.getItem('verkeeropniveau-lopend') }));
  ok(u.uitslag && u.dicht && !u.lopend, 'doorgespeeld tot de uitslag; geen open toets meer bewaard');
  // 7. daarna: het dichte vak met de uitslag, geen nieuwe toets
  await p.goto(`${BASIS}/index.html`); await wacht(900);
  ok(await p.evaluate(() => !!document.getElementById('opnTestKoppel')), 'daarna: het dichte vak met de uitslag');
  ok(errs.length === 0, 'geen fouten in de pagina' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); srv.kill();
  console.log(fouten ? `Instaptoets opnieuw openen: ${fouten} fout(en)` : 'Instaptoets opnieuw openen: goed'); process.exit(fouten ? 1 : 0);
})();
