// Instaptoets opnieuw (Sander 28-12, gelijk in alle vakken): met een account één keer per maand; ging het niveau de
// vorige keer omhoog, dan meteen weer; een ouder kan het eerder toestaan (S.instapVrij). Zonder account altijd.
// Met een account zakt het niveau nooit. Gebruik: POORT=8796 node tools/instapopnieuwtest.js
const { chromium } = require('playwright');
const POORT = process.env.POORT || 8796;
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 800 } });
  await c.addInitScript(() => { window.GEZIN_URL = ''; });
  await c.route(u => !u.href.startsWith('http://127.0.0.1:' + POORT), r => r.abort());
  const p = await c.newPage(); const pf = []; p.on('pageerror', e => pf.push(e.message));
  await p.goto(`http://127.0.0.1:${POORT}/index.html`); await p.waitForTimeout(800);
  let fout = 0; const ok = (v, t) => { console.log((v ? '✓ ' : '✗ ') + t); if (!v) fout++; };
  const r = await p.evaluate(() => {
    const dag = 864e5, nu = Date.now(), u = {}; S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 4 });
    S.gezin = { id: 'TEST-IO' }; S.instap = { n: 4, d: [], t: nu - 5 * dag };
    u.vijfDagen = instapMag().mag; go('niveaus'); u.scherm = document.body.innerText; u.knop = !!document.querySelector('#instap');
    startInstap(); u.start = SCHERM === 'spel' && R && R.soort === 'instap';
    S.instap = { n: 4, d: [], t: nu - 31 * dag }; u.maand = instapMag().mag; go('niveaus'); u.knopMaand = !!document.querySelector('#instap');
    S.instap = { n: 5, d: [], t: nu - dag, omhoog: true }; u.omhoog = instapMag().mag;
    S.instap = { n: 4, d: [], t: nu - dag }; S.instapVrij = nu; u.ouder = instapMag().mag;
    S.instapVrij = nu - 2 * dag; u.ouderOud = instapMag().mag; delete S.instapVrij;
    const gz = S.gezin; S.gezin = null; u.zonder = instapMag().mag; S.school = { id: 'X' }; u.school = instapMag().mag;
    go('niveaus'); u.schoolTekst = document.body.innerText; S.school = null; S.gezin = gz;
    S.instap = null; u.eerste = instapMag().mag;
    return u;
  });
  ok(r.vijfDagen === false, 'met account: na 5 dagen nog niet opnieuw');
  ok(/één keer per maand/.test(r.scherm) && /weer vanaf/.test(r.scherm) && !r.knop, 'niveaus: geen knop, wel de datum');
  ok(r.start === false, 'startInstap start de toets dan niet');
  ok(r.maand === true && r.knopMaand, 'na een maand mag het weer, met knop');
  ok(r.omhoog === true, 'ging het niveau de vorige keer omhoog, dan meteen weer');
  ok(r.ouder === true, 'ouder heeft het na de laatste toets toegestaan: mag');
  ok(r.ouderOud === false, 'toestemming van vóór de laatste toets is al gebruikt');
  ok(r.zonder === true, 'zonder account (alleen dit apparaat): altijd');
  ok(r.school === false && !/ouder kan het/.test(r.schoolTekst), 'schoolaccount: dezelfde regel, zonder zin over de ouder');
  ok(r.eerste === true, 'eerste instaptoets: altijd');
  const k = await p.evaluate(() => {
    const uit = {}, nep = (n, goed) => { R = { soort: 'instap', instap: { start: n, n, blok: 0, uitslag: [{ n, goed }] }, lijst: [], i: 0, antw: [] }; instapKlaar(); };
    S.gezin = { id: 'TEST-IO' }; S.niveau = 5; S.instap = { n: 5, d: [], t: Date.now() - 40 * 864e5 };
    try { nep(3, 4); uit.laag = { niv: S.niveau, omhoog: S.instap.omhoog, mag: instapMag().mag }; nep(6, 4); uit.hoog = { niv: S.niveau, omhoog: S.instap.omhoog, mag: instapMag().mag }; } catch (e) { uit.err = e.message; }
    return uit;
  });
  ok(!k.err, 'instapKlaar loopt zonder fout' + (k.err ? ': ' + k.err : ''));
  ok(k.laag && k.laag.niv === 5 && k.laag.omhoog === false && k.laag.mag === false, 'lager uitgekomen: niveau blijft 5, volgende keer over een maand');
  ok(k.hoog && k.hoog.niv === 6 && k.hoog.omhoog === true && k.hoog.mag === true, 'hoger uitgekomen: omhoog en meteen weer mogen');
  ok(!pf.length, 'geen paginafouten' + (pf.length ? ': ' + pf[0] : ''));
  await b.close(); console.log(fout ? fout + ' fout(en)' : 'Instaptoets opnieuw klopt'); process.exit(fout ? 1 : 0);
})();
