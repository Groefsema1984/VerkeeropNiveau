// Maakt de schermafbeeldingen voor de uitlegpagina (uitleg/*.jpg). Gebruik: node tools/uitleg-fotos.js
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = 8791, root = path.join(__dirname, '..'), UIT = path.join(root, 'uitleg');
const w = {}; // wat voortgang, zodat de balken iets laten zien
const STAAT = { v: 1, naam: 'Sam', niveau: 3, pt: 420, meter: 0, sterren: 12, w, best: {}, toetsen: [], stempel: { '2B1': '2026-12-01' }, gelezen: { '3V1': 1, '2B1': 1 }, dag: {}, missie: {}, dicht: {}, park: {}, instap: { n: 3, d: {}, t: 1 }, examendatum: '', pin: '', stem: false };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 });
  await c.addInitScript(s => { if (!localStorage.getItem('verkeeropniveau-v1')) localStorage.setItem('verkeeropniveau-v1', JSON.stringify(s)); window.GEZIN_URL = ''; }, STAAT);
  await c.route('**/functions/v1/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' }));
  const p = await c.newPage(); const fouten = []; p.on('pageerror', e => fouten.push(e.message));
  const foto = async n => { await p.waitForTimeout(400); await p.screenshot({ path: path.join(UIT, n + '.jpg'), type: 'jpeg', quality: 82 }); console.log('✓ ' + n); };
  await p.goto('http://localhost:' + POORT + '/'); await p.waitForTimeout(500);
  await p.evaluate(() => { for (const id of LD['2B1'].items.concat(LD['2V1'].items, LD['1L2'].items)) S.w[id] = { g: 3, f: 0, r: 2, k: Date.now(), due: Date.now() + 9e9 }; for (const id of LD['3V1'].items.slice(0, 5)) S.w[id] = { g: 1, f: 0, r: 1 }; bewaar(); go('home'); });
  await foto('start');
  await p.evaluate(() => go('instapKlas')); await foto('instaptoets');
  await p.evaluate(() => { go('home'); }); await p.click('[data-n="3"]'); await p.click('[data-ld="3V1"]'); await foto('les');
  const zet = id => p.evaluate(id => { R = { soort: 'oef', ld: LD[VRAGEN[id].ld], lijst: [id], i: 0, antw: [], naam: LD[VRAGEN[id].ld].naam }; go('spel'); scrollTo(0, 0); }, id);
  const bord = await p.evaluate(() => Object.keys(VRAGEN).find(id => /-w-/.test(id) && VRAGEN[id].ld === '2B1'));
  await zet(bord); await foto('bord');
  const klik = await p.evaluate(() => Object.keys(VRAGEN).find(id => VRAGEN[id].t === 'klik' && VRAGEN[id].ld === '3V1'));
  await zet(klik); await foto('kruispunt');
  await p.evaluate(() => { const q = VRAGEN[R.lijst[0]]; R.kies(fouteKeuze(q)); }); await foto('hint');
  await p.evaluate(() => { const q = VRAGEN[R.lijst[0]]; R.kies(fouteKeuze(q)); }); await foto('uitleg-na-fout');
  await zet('2F1-g1'); await foto('gevaar');
  const film = await p.evaluate(() => Object.keys(VRAGEN).find(id => VRAGEN[id].t === 'film'));
  await zet(film); await p.waitForFunction(() => !document.querySelector('.opties.wacht'), null, { timeout: 60000 }).catch(() => console.log('film stopte niet op tijd')); await p.evaluate(() => { const v = document.querySelector('#film'); if (v) v.scrollIntoView({ block: 'start' }); }); await foto('filmpje');
  const volg = await p.evaluate(() => Object.keys(VRAGEN).find(id => VRAGEN[id].t === 'volg' && !VRAGEN[id].beeld));
  await zet(volg); await foto('volgorde');
  await p.evaluate(() => { startExamen('vvn'); for (let i = 0; i < 6; i++) { R.antw.push({ id: R.lijst[i], goed: true }); } R.i = 6; go('spel'); scrollTo(0, 0); }); await foto('proefexamen');
  if (fouten.length) console.log('FOUTEN', fouten);
  await b.close(); srv.kill();
})();
