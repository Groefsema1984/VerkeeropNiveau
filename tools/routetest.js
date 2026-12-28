// Vraagsoort 'route' (sleep het poppetje naar de goede plek, 25-12): slepen met de muis of vinger, tikken op een plek en het
// toetsenbord werken; pas na alle stappen wordt nagekeken; bij oefenen eerst een hint en nog een kans, daarna de goede route
// in groen. Draai: node tools/routetest.js (start zelf een server op poort 8797)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = process.env.POORT || 8797;
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++; };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  for (const [w, h, touch] of [[1280, 860, false], [390, 844, true]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch });
    await c.addInitScript(() => { window.GEZIN_URL = ''; });
    await c.route(u => !u.href.startsWith(`http://127.0.0.1:${POORT}`), r => r.abort());
    const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`http://127.0.0.1:${POORT}/index.html`); await p.waitForTimeout(800);
    await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 3 }); });
    const zet = (id, soort) => p.evaluate(([id, soort]) => { R = { soort: soort || 'oef', ld: LD[VRAGEN[id].ld], lijst: [id, id], i: 0, antw: [], naam: 'Test' }; go('spel');
      if (R.zkKies) { const o = R.zkKies; R.zkKies = k => { o(k); document.querySelector('#check').click(); }; } }, [id, soort]);   // Zeker meteen na de laatste plek (zoals vóór 28-12); 9. test Zeker/Twijfel zelf
    const ids = await p.evaluate(() => Object.keys(VRAGEN).filter(id => VRAGEN[id].t === 'route'));
    ok(ids.length >= 7, w + 'px: ' + ids.length + ' routevragen');
    // 1. tikken op de goede plekken: goed
    let goed = 0;
    for (const id of ids) { await zet(id); const a = await p.evaluate(id => VRAGEN[id].a, id); for (const k of a) await p.click(`.plek[data-plek="${k}"]`); if (await p.evaluate(() => R.antw[0] && R.antw[0].goed)) goed++; }
    ok(goed === ids.length, w + 'px: tikken op de goede plekken telt goed (' + goed + '/' + ids.length + ')');
    // 2. slepen (muis of vinger): jij naar plek 1, dan tikken op plek 4 (2F2-r1)
    await zet('2F2-r1');
    const doel = await p.locator('.plek[data-plek="1"] .rond').boundingBox(), jij = await p.locator('#routeJij circle').first().boundingBox();
    await p.mouse.move(jij.x + jij.width / 2, jij.y + jij.height / 2); await p.mouse.down();
    await p.mouse.move(doel.x + doel.width / 2 + 3, doel.y + doel.height / 2 - 2, { steps: 8 }); await p.mouse.up();
    const na1 = await p.evaluate(() => ({ antw: R.antw.length, gekozen: [...document.querySelectorAll('.plek.gekozen')].map(g => g.dataset.plek), tip: document.querySelector('#routeTip').textContent }));
    ok(na1.antw === 0 && na1.gekozen.join() === '1' && /Stap 2 van 2/.test(na1.tip), w + 'px: na één keer slepen nog niet nagekeken, plek 1 gekozen, "Stap 2 van 2"');
    await p.click('.plek[data-plek="4"]');
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed === true && !!document.querySelector('.routegoed') && /Goed zo/.test(document.querySelector('#na').textContent)), w + 'px: slepen + tikken: goed, groene route, "Goed zo"');
    // 3. naast een plek loslaten: jij gaat terug, niets gekozen
    await zet('2F2-r1');
    const j2 = await p.locator('#routeJij circle').first().boundingBox();
    await p.mouse.move(j2.x + j2.width / 2, j2.y + j2.height / 2); await p.mouse.down(); await p.mouse.move(j2.x - 60, j2.y - 200, { steps: 5 }); await p.mouse.up();
    ok(await p.evaluate(() => !document.querySelector('.plek.gekozen') && R.antw.length === 0), w + 'px: loslaten naast een plek kiest niets');
    // 4. fout bij oefenen: hint, plek rood, opnieuw kunnen; tweede keer goed telt als met hulp
    await p.click('.plek[data-plek="2"]'); await p.click('.plek[data-plek="3"]');
    const hint = await p.evaluate(() => ({ hint: !!document.querySelector('#na .hint'), rood: !!document.querySelector('.plek.isfout'), antw: R.antw.length }));
    ok(hint.hint && hint.rood && hint.antw === 0, w + 'px: eerste fout: hint en de foute plek rood');
    await p.waitForTimeout(700);
    await p.click('.plek[data-plek="1"]'); await p.click('.plek[data-plek="4"]');
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed && R.antw[0].hulp), w + 'px: na de hint goed, telt als met hulp');
    // 4b. verkeerde volgorde (plek hoort wel in de route): niet rood en blijft te kiezen
    await zet('3V2-r1'); await p.click('.plek[data-plek="4"]'); await p.click('.plek[data-plek="3"]'); await p.click('.plek[data-plek="1"]');
    await p.waitForTimeout(700);
    ok(await p.evaluate(() => !document.querySelector('.plek.isfout') && R.antw.length === 0), w + 'px: verkeerde volgorde: hint, maar geen plek van de route rood');
    for (const k of ['3', '1', '4']) await p.click(`.plek[data-plek="${k}"]`);
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed), w + 'px: daarna de goede volgorde: goed');
    // 5. tweede fout: niet goed, uitleg bij de foute plek, goede route groen
    await zet('3S1-r1'); await p.click('.plek[data-plek="1"]');
    await p.waitForTimeout(700); await p.click('.plek[data-plek="2"]');
    const f = await p.evaluate(() => ({ goed: R.antw[0] && R.antw[0].goed, tekst: document.querySelector('#na').textContent, groen: document.querySelectorAll('.plek.isgoed').length }));
    ok(f.goed === false && /De goede plek is groen/.test(f.tekst) && /dode hoek|chauffeur/.test(f.tekst) && f.groen === 1, w + 'px: fout: "De goede plek is groen" met uitleg bij die plek');
    // 6. toetsenbord: cijfers zetten de plekken
    await zet('3V2-r1'); for (const k of ['3', '1', '4']) await p.keyboard.press(k);
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed), w + 'px: met de cijfertoetsen de route zetten');
    // 6b. keuring 16 (25-12): Enter op de laatste plek slaat de uitleg niet over
    await zet('1S2-r1'); await p.focus('.plek[data-plek="2"]'); await p.keyboard.press('Enter');
    ok(await p.evaluate(() => R.antw.length === 1 && R.i === 0 && !!document.querySelector('#verder')), w + 'px: Enter op de laatste plek: uitleg blijft staan');
    // 6c. na de hint: de rode plek ook niet met een cijfer of slepen, en een snelle nieuwe keuze wordt niet gewist
    await zet('3S1-r1'); await p.click('.plek[data-plek="1"]'); await p.keyboard.press('1');
    ok(await p.evaluate(() => R.antw.length === 0 && !document.querySelector('.plek.gekozen')), w + 'px: rode plek niet meer te kiezen met een cijfer');
    await p.keyboard.press('3');
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed && R.antw[0].hulp), w + 'px: meteen na de hint kiezen wordt niet gewist');
    // 6d. het zaad van de proef blijft op het apparaat (gaat niet mee met de opslag)
    ok(await p.evaluate(() => { S.zaad = 12345; return !('zaad' in teVersturen()); }), w + 'px: zaad van de proef gaat niet mee naar de server');
    // 7. opnieuw-knop zet alles terug
    await zet('3V2-r1'); await p.click('.plek[data-plek="3"]'); await p.click('#opnieuw');
    ok(await p.evaluate(() => !document.querySelector('.plek.gekozen') && /Stap 1 van 3/.test(document.querySelector('#routeTip').textContent)), w + 'px: Opnieuw zet de route terug');
    // 8. toets: geen hint, meteen verder
    await zet('1S2-r1', 'toets'); await p.click('.plek[data-plek="3"]'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed === false && R.i === 1), w + 'px: in een toets geen hint, meteen de volgende vraag');
    ok(await p.evaluate(() => document.querySelectorAll('.voortgang i.gemaakt').length === 1 && !document.querySelector('.voortgang i.x, .voortgang i.ok')), w + 'px: toetsbalk: blauw streepje, geen rood of groen tijdens de toets (Sander 28-12)');
    // 9. Zeker en Twijfel (28-12): de route wordt pas nagekeken na Zeker of Twijfel
    await p.evaluate(() => { R = { soort: 'oef', ld: LD[VRAGEN['1S2-r1'].ld], lijst: ['1S2-r1'], i: 0, antw: [], naam: 'Test' }; go('spel'); });
    ok(await p.isDisabled('#twijfel'), w + 'px: Twijfel werkt pas na de route');
    await p.click('.plek[data-plek="2"]');
    ok(await p.evaluate(() => R.antw.length === 0) && !(await p.isDisabled('#twijfel')), w + 'px: route klaar: nog niet nagekeken, Zeker en Twijfel aan');
    await p.click('#twijfel');
    ok(await p.evaluate(() => R.antw[0] && R.antw[0].goed && R.antw[0].zk === false), w + 'px: Twijfel stuurt de route in en wordt onthouden');
    ok(errs.length === 0, w + 'px: geen fouten op de pagina' + (errs.length ? ': ' + errs.join(' | ') : ''));
    await c.close();
  }
  await b.close(); srv.kill();
  console.log(fouten ? '✗ routevragen: ' + fouten + ' fout' : 'Routevragen: slepen, tikken en toetsenbord werken');
  process.exit(fouten ? 1 : 0);
})();
