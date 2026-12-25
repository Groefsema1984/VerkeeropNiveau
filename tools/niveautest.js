// Groep en niveau zoals Rekenen (25-12): met een ouder- of schoolaccount kiest het kind zijn niveau niet zelf ("Je niveau past je
// ouder aan"); zonder account kan het wel. Omhoog gaat via de toetsen: alle lessen van je niveau gehaald, dan het volgende niveau.
// Draai: node tools/niveautest.js (start zelf een server op poort 8798)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = process.env.POORT || 8798;
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++; };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  try {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 } });
    await c.addInitScript(() => { window.GEZIN_URL = ''; });
    await c.route(u => !u.href.startsWith(`http://127.0.0.1:${POORT}`), r => r.abort());
    const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`http://127.0.0.1:${POORT}/index.html`); await p.waitForTimeout(800);
    // zonder account: knop "Dit is mijn niveau"
    await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 1 }); go('niveau', 2); });
    ok(await p.evaluate(() => !!document.querySelector('#mijn')), 'zonder account: knop "Dit is mijn niveau"');
    // met een ouderaccount: geen knop, wel de uitleg
    await p.evaluate(() => { S.gezin = { id: 'x', code: 'y' }; go('niveau', 2); });
    ok(await p.evaluate(() => !document.querySelector('#mijn') && /past je ouder aan/.test(document.body.textContent)), 'ouderaccount: niveau past je ouder aan, geen knop');
    await p.evaluate(() => { S.gezin = null; S.school = { id: 'x' }; go('niveau', 2); });
    ok(await p.evaluate(() => !document.querySelector('#mijn') && /juf of meester/.test(document.body.textContent)), 'schoolaccount: niveau past je juf of meester aan');
    // omhoog via de toetsen: de laatste les van niveau 1 gehaald -> niveau 2
    const r = await p.evaluate(() => {
      S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 1, gezin: { id: 'x', code: 'y' } });
      const lds = ldVanNiveau(1).filter(l => !ldDicht(l)), laatst = lds[lds.length - 1];
      for (const l of lds) if (l !== laatst) S.stempel[l.id] = '2026-12-25';
      const lijst = kiesToets(laatst); R = { soort: 'toets', ld: laatst, lijst, i: lijst.length, antw: lijst.map(id => ({ id, goed: true })) }; klaar();
      return { niveau: S.niveau, tekst: document.body.textContent };
    });
    ok(r.niveau === 2 && /Je gaat nu naar niveau 2: groep 5 en 6/.test(r.tekst), 'alle toetsen van niveau 1 gehaald: door naar niveau 2');
    const r2 = await p.evaluate(() => {
      S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 1 });
      const lds = ldVanNiveau(1).filter(l => !ldDicht(l)), laatst = lds[lds.length - 1];
      const lijst = kiesToets(laatst); R = { soort: 'toets', ld: laatst, lijst, i: lijst.length, antw: lijst.map(id => ({ id, goed: true })) }; klaar();
      return S.niveau;
    });
    ok(r2 === 1, 'nog niet alle toetsen van het niveau gehaald: niveau blijft');
    ok(!errs.length, 'geen fouten op de pagina' + (errs.length ? ': ' + errs.join(' | ') : ''));
  } finally { await b.close(); srv.kill(); }
  if (fouten) { console.log(fouten + ' fout(en)'); process.exit(1); }
  console.log('Niveau: kind kiest niet zelf met account, omhoog via de toetsen');
})();
