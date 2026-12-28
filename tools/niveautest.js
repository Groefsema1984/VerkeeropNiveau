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
    // instaptoets met account laat het niveau nooit zakken (keuring 16, 25-12)
    ok(await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3, gezin: { id: 'x' } }); R = { instap: { uitslag: [{ n: 1, goed: 3 }, { n: 2, goed: 1 }], start: 2 }, antw: [] }; instapKlaar(); return S.niveau === 3 && R.instapN === 3; }), 'instaptoets met account: niveau blijft 3');
    ok(await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 2, gezin: { id: 'x' } }); R = { instap: { uitslag: [{ n: 4, goed: 4 }], start: 4 }, antw: [] }; instapKlaar(); return S.niveau === 4; }), 'instaptoets met account: omhoog mag');
    ok(await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3 }); R = { instap: { uitslag: [{ n: 1, goed: 3 }], start: 2 }, antw: [] }; instapKlaar(); return S.niveau === 1; }), 'zonder account: instaptoets bepaalt het niveau');
    ok(await p.evaluate(() => { document.querySelectorAll('.feest').forEach(e => e.remove()); S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3, gezin: { id: 'x' }, instap: { n: 3, d: [], t: Date.now() - 864e5 } }); go('niveaus'); return !document.querySelector('#instap') && /één keer per maand/.test(document.querySelector('.instapkaart').textContent); }), 'Niveaus met account: binnen een maand geen knop instaptoets opnieuw (Sander 28-12)');
    // balk bovenin (25-12): zeven knoppen (geen Docent: Verkeer heeft geen docentoverzicht), elke knop opent zijn scherm en staat dan oranje; niet tijdens een vraag
    await p.evaluate(() => { document.querySelectorAll('.feest').forEach(e => e.remove()); S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3 }); go('home'); });
    const knoppen = await p.evaluate(() => [...document.querySelectorAll('#appmenu [data-kop]')].map(b => b.textContent).join(','));
    ok(knoppen === 'Dashboard,Niveaus,Planning,Foutenbank,Oefentoets,Ouders,Account', 'balk: ' + knoppen);
    for (const [k, s] of [['niveaus', 'niveaus'], ['planning', 'planning'], ['fouten', 'fouten'], ['oefentoets', 'oefentoets'], ['account', 'account'], ['home', 'home']]) {
      await p.click('[data-kop="' + k + '"]'); await p.waitForTimeout(80);
      ok(await p.evaluate(([k, s]) => SCHERM === s && document.querySelector('#appmenu .aan').dataset.kop === k, [k, s]), 'balk: ' + k + ' opent het scherm en staat aan'); }
    ok(await p.evaluate(() => { go('niveaus'); return !!document.querySelector('#instap') && document.querySelector('.instapkaart') === document.querySelector('.wrap > .kaart'); }), 'Niveaus: instaptoets is de eerste kaart');
    ok(await p.evaluate(() => { go('niveau', 2); return document.querySelector('#appmenu .aan').dataset.kop === 'niveaus'; }), 'een niveau valt onder Niveaus');
    ok(await p.evaluate(() => getComputedStyle(document.querySelector('#ouderknop')).display === 'none'), 'Ouders niet nog een keer rechtsboven');
    ok(await p.evaluate(() => { const id = LD['1L1'].items[0]; R = { soort: 'oef', ld: LD['1L1'], lijst: [id], i: 0, antw: [], naam: 'Test' }; go('spel'); return document.querySelector('.rij2').hidden; }), 'geen balk tijdens een vraag');
    ok(!errs.length, 'geen fouten op de pagina' + (errs.length ? ': ' + errs.join(' | ') : ''));
  } finally { await b.close(); srv.kill(); }
  if (fouten) { console.log(fouten + ' fout(en)'); process.exit(1); }
  console.log('Niveau en balk: kind kiest niet zelf met account, omhoog via de toetsen, balk gelijk aan Rekenen');
})();
