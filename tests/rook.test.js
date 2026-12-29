// Rooktest in een echte browser: welkom, dashboard, niveau, les, een ronde oefenen, een toets, een proefexamen en de ouderhoek.
// Op computer- en telefoonbreedte. Faalt bij elke JavaScript-fout. Gebruik: node tests/rook.test.js  (schermafbeeldingen in $VERKEER_SCHERM of /tmp)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path'); const assert = require('assert');
const POORT = 8789, root = path.join(__dirname, '..'), MAP = process.env.VERKEER_SCHERM || '/tmp';
const foto = (p, naam, vol) => p.screenshot({ path: path.join(MAP, naam + '.png'), fullPage: !!vol });
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const fouten = [];
  try {
    for (const breed of [1280, 390]) {
      const p = await b.newPage({ viewport: { width: breed, height: 900 } }); await p.addInitScript(() => { window.GEZIN_URL = ''; }); // ouderomgeving uit: oefenen zonder koppeling
      await p.route('https://media.op-niveau.nl/uitleg/films/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' })); // uitlegfilmpjes: geen netwerk in de test
      await p.route('**/functions/v1/stem', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' })); // stemserver niet echt aanroepen
      p.on('pageerror', e => fouten.push(breed + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(breed + ': ' + m.text()); });
      await p.goto('http://localhost:' + POORT + '/'); await p.waitForSelector('#kl');
      await foto(p, breed + '-1-welkom');
      await p.selectOption('#kl', '3'); await p.click('#ok'); await p.waitForTimeout(300);
      await foto(p, breed + '-2-dashboard', true);
      await p.click('[data-n="3"]'); await p.waitForTimeout(200); await foto(p, breed + '-3-niveau', true);
      for (const ld of ['3V1', '1L2', '3B1']) {
        await p.click('#logo'); await p.click('[data-n="' + ld[0] + '"]'); await p.click('[data-ld="' + ld + '"]'); await p.waitForTimeout(200);
        if (ld === '3V1') await foto(p, breed + '-4-les', true);
        await p.click('#oef'); await p.waitForTimeout(150);
        let n = 0;
        while (await p.evaluate(() => SCHERM === 'spel')) {
          const goed = n % 4 !== 3; // af en toe bewust fout
          await p.evaluate(g => { const q = VRAGEN[R.lijst[R.i]]; R.kies(g ? goedeKeuze(q) : fouteKeuze(q)); }, goed);
          if (!goed && n === 3 && ld === '3V1' && await p.$('.uitleg.hint')) await foto(p, breed + '-5a-hint', true);
          if (!goed) await p.evaluate(() => { if (!document.querySelector('#verder')) { const q = VRAGEN[R.lijst[R.i]]; R.kies(fouteKeuze(q)); } });   // na de hint nog een keer fout
          if (n === 3 && ld === '3V1') await foto(p, breed + '-5-uitleg-bij-fout', true);
          if (n === 0 && ld === '3B1') await foto(p, breed + '-6-bordvraag', true);
          await p.click('#verder'); n++; if (n > 20) throw new Error('ronde stopt niet');
        }
        assert.ok(n >= 8, ld + ': te weinig vragen in de ronde (' + n + ')');
        await p.evaluate(() => document.querySelectorAll('.feest').forEach(f => f.remove()));
      }
      // elke vraagsoort één keer echt bedienen, zoals een kind dat doet
      for (const [id, soort] of [['1L2-x1', 'volg'], ['1L1-x2', 'mm'], ['5B1-x1', 'in'], ['3S1-x1', 'klik'], ['1L3-x1', 'wn']]) {
        await p.evaluate(id => { R = { soort: 'oef', ld: LD[id.slice(0, 3)], lijst: [id], i: 0, antw: [], naam: 'Test' }; go('spel'); }, id);
        await p.waitForTimeout(150);
        if (soort === 'volg') { const v = await p.evaluate(() => R.volg[0]); for (let k = 0; k < v.length; k++) await p.click('[data-k="' + k + '"]'); await p.click('#check'); }
        if (soort === 'mm') {
          // vaste regel 21-12: nooit meer aantikken dan het aantal goede antwoorden; Controleer pas bij dat aantal
          const n = await p.evaluate(() => VRAGEN[R.lijst[0]].a.length), alle = await p.$$eval('.optie', x => x.length);
          await p.click('[data-k="0"]'); assert.ok(await p.isDisabled('#check'), 'mm: Controleer werkt al met 1 van de ' + n + ' keuzes');
          for (let k = 1; k < alle; k++) await p.click('[data-k="' + k + '"]');
          assert.ok(await p.$$eval('.optie.aan', x => x.length) === n, 'mm: meer dan ' + n + ' keuzes aangetikt');
          await p.evaluate(() => go('spel')); await p.waitForTimeout(150);
          for (const k of [0, 1, 2]) await p.click('[data-k="' + k + '"]'); await p.click('#check'); }
        if (soort === 'in') { await p.fill('#invul', '50 km/u'); await p.keyboard.press('Enter'); assert.ok(await p.evaluate(() => !R.antw.length), 'in: Enter stuurt in zonder Zeker of Twijfel'); await p.click('#check'); }
        if (soort === 'klik') { assert.ok(!(await p.$('#twijfel')), 'klik: geen Zeker/Twijfel bij tik op het gevaar'); await p.click('[data-wie="A"]'); }
        if (soort === 'wn') { assert.ok(await p.isDisabled('#twijfel'), 'wn: Twijfel werkt al zonder antwoord'); await p.click('[data-k="0"]'); await p.click('[data-k="1"]'); assert.ok(await p.evaluate(() => !R.antw.length), 'wn: één tik stuurt al in'); await p.click(id === '1L3-x1' ? '#twijfel' : '#check'); }
        assert.ok(await p.evaluate(() => R.antw.length === 1 && R.antw[0].goed), soort + ': goed antwoord wordt niet goed gerekend');
        assert.strictEqual(await p.evaluate(() => R.antw[0].zk), soort === 'klik' ? undefined : soort !== 'wn', soort + ': Zeker of Twijfel wordt niet onthouden');   // Zeker en Twijfel (28-12)
        if (breed === 1280 || soort === 'klik') await foto(p, breed + '-soort-' + soort, true);
        await p.click('#verder'); await p.waitForTimeout(150);
        await p.evaluate(() => document.querySelectorAll('.feest').forEach(f => f.remove()));
      }
      await foto(p, breed + '-7-uitslag');
      assert.ok(await p.evaluate(() => Object.keys(S.w).length > 10), 'voortgang wordt niet bijgehouden');
      // toets met alles goed: stempel
      await p.click('#logo'); await p.click('[data-n="1"]'); await p.click('[data-ld="1L3"]'); await p.click('#toets'); await p.waitForTimeout(100);
      while (await p.evaluate(() => SCHERM === 'spel')) { await p.evaluate(() => R.kies(goedeKeuze(VRAGEN[R.lijst[R.i]]))); await p.waitForTimeout(300); }
      assert.ok(await p.evaluate(() => !!S.stempel['1L3']), 'toets alles goed: geen stempel');
      await p.evaluate(() => document.querySelectorAll('.feest').forEach(f => f.remove()));
      // proefexamen met 10 fouten: niet geslaagd, foutenlijst
      await p.click('#logo'); await p.click('[data-ex="vvn"]'); await p.waitForTimeout(100);
      await foto(p, breed + '-8-examen', true);
      let i = 0; while (await p.evaluate(() => SCHERM === 'spel')) { await p.evaluate(f => { const q = VRAGEN[R.lijst[R.i]]; R.kies(f ? fouteKeuze(q) : goedeKeuze(q)); }, i < 10); i++; await p.waitForTimeout(280); }
      assert.strictEqual(i, 25, 'examen heeft geen 25 vragen');
      assert.ok(await p.evaluate(() => R.gehaald === false && document.querySelectorAll('.fouten .kaart').length === 10), 'examen: uitslag klopt niet');
      await foto(p, breed + '-9-examenuitslag', true);
      // ouderhoek
      await p.click('#thuis'); await p.click('[data-kop="ouder"]'); for (const k of '1234') await p.click('[data-p="' + k + '"]');
      await p.waitForTimeout(200); await p.fill('#exd', '2027-04-08'); await p.click('#exok'); await p.waitForTimeout(150);
      await foto(p, breed + '-10-ouders', true);
      await p.click('#tr'); await p.waitForTimeout(200);
      assert.ok(await p.$('.overhoring'), 'examendatum: geen aftelling op het dashboard');
      const breder = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      assert.ok(!breder, breed + ': pagina is breder dan het scherm');
      await p.close();
    }
  } finally { await b.close(); srv.kill(); }
  if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
  console.log('rooktest geslaagd (computer en telefoon), schermen in ' + MAP);
})().catch(e => { console.error(e); process.exit(1); });
