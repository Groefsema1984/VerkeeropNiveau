// Browsertest lancering: frustratie-noodrem, leer van je fouten, niveautest, dossier, startscherm-app (?schil=1, ?test=1)
// en de poort met de ouderomgeving aan (zonder koppeling alleen de gratis niveautest). Gebruik: node tests/lancering.test.js
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = 8791, root = path.join(__dirname, '..'), URL = 'http://localhost:' + POORT + '/';
let fout = 0; const ok = (v, t) => { if (v) console.log('✓ ' + t); else { fout++; console.log('✗ ' + t); } };
const STAAT = { v: 1, naam: 'Test', niveau: 3, pt: 0, meter: 0, sterren: 0, w: {}, best: {}, toetsen: [], stempel: {}, gelezen: {}, dag: {}, missie: {}, dicht: {}, park: {}, instap: null, examendatum: '', pin: '', stem: false };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const fouten = [];
  const pagina = async (init, url = URL) => {
    const c = await b.newContext({ viewport: { width: 1100, height: 900 } });
    await c.addInitScript(([s, g]) => { if (s && !localStorage.getItem('verkeeropniveau-v1')) localStorage.setItem('verkeeropniveau-v1', JSON.stringify(s)); window.GEZIN_URL = g || ''; }, init);
    const p = await c.newPage(); p.on('pageerror', e => fouten.push(e.message));
    await p.route('https://media.op-niveau.nl/uitleg/films/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
    await p.route('**/functions/v1/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' }));
    await p.goto(url); await p.waitForTimeout(300); return p;
  };
  try {
    // 1. noodrem: 3x fout in een oefenronde -> leerdoel 2 dagen opzij, rest van de ronde = vragen die je al kunt
    let p = await pagina([STAAT]);
    const r = await p.evaluate(() => {
      const ld = LEERDOELEN.find(l => l.n === 3 && !l.items.some(id => VRAGEN[id].t === 'film' || VRAGEN[id].bij)); // geen filmpjes: vaste 3 vragen const kan = LD['2B1'].items.filter(losseVraag); kan.forEach(id => S.w[id] = { g: 3, f: 0, r: 2, k: Date.now(), due: Date.now() + 9e9 });
      startRonde(ld, 'oef'); const voor = R.lijst.length;
      for (let i = 0; i < 3; i++) { R.antw.push({ id: R.lijst[R.i], goed: false }); noteer(R.lijst[R.i], false); volgende(); }
      const rest = R.lijst.slice(R.i);
      return { rem: R.rem, rest: rest.length, eigen: rest.filter(id => VRAGEN[id].ld === ld.id).length, voor, park: (S.park[ld.id] - Date.now()) / 864e5, aanbevolen: aanbevolen() && aanbevolen().id, ld: ld.id };
    });
    ok(r.rem && r.park > 1.9 && r.park <= 2, 'noodrem: na 3x fout gaat het leerdoel 2 dagen opzij');
    ok(r.rest >= 1 && r.rest <= 3 && r.eigen === 0, 'noodrem: daarna alleen vragen uit andere lessen (' + r.rest + ')');
    ok(r.aanbevolen !== r.ld, 'noodrem: leerdoel niet bij "Hier ga je verder"');
    // 2. leer van je fouten: kaart op het beginscherm en een ronde met de foute vragen
    await p.evaluate(() => { R = null; go('home'); });
    ok(await p.$('#fouten') !== null, 'beginscherm: kaart om fouten te oefenen');
    await p.click('#fouten'); ok(await p.evaluate(() => SCHERM === 'spel' && R.fouten && R.lijst.every(id => S.w[id] && S.w[id].f > 0)), 'leer van je fouten: ronde met de foute vragen');
    // 3. toets met fouten -> knop "Oefen je fouten"
    await p.evaluate(() => { startRonde(LD['2B1'], 'toets'); R.lijst.forEach((id, i) => R.antw.push({ id, goed: i > 2 })); R.i = R.lijst.length - 1; klaar(); });
    ok(await p.$('#oeffout') !== null, 'uitslag toets: knop "Oefen je fouten"');
    await p.click('#oeffout'); ok(await p.evaluate(() => R.fouten && R.lijst.length === 3), 'oefen je fouten: precies de 3 foute vragen');
    // 3b. hint voor de uitleg: eerste fout bij oefenen -> hint en nog een kans; geen hint bij toets
    const h = await p.evaluate(() => {
      const uit = {};
      const vind = (t, f) => Object.keys(VRAGEN).find(id => (VRAGEN[id].t || 'mk') === t && !VRAGEN[id].bij && (!f || f(VRAGEN[id])));
      const zet = (id, soort) => { R = { soort, ld: LD[VRAGEN[id].ld], lijst: [id], i: 0, antw: [], naam: 'Test' }; go('spel'); };
      const mk = vind('mk', q => q.o.length >= 3); zet(mk, 'oef'); const q = VRAGEN[mk];
      R.kies(fouteKeuze(q));
      uit.mkHint = !!document.querySelector('.uitleg.hint') && !document.querySelector('#verder') && R.antw.length === 0;
      uit.mkWeg = document.querySelector('[data-k="' + fouteKeuze(q) + '"]').disabled && !document.querySelector('[data-k="' + q.a + '"]').disabled;
      uit.mkFoutGenoteerd = S.w[mk].f > 0;
      R.kies(q.a); uit.mkTweede = R.antw.length === 1 && R.antw[0].goed && R.antw[0].hulp && !!document.querySelector('#verder');
      const inv = vind('in', x => x.getal !== false && !isNaN(parseFloat(String(x.a[0]).replace(',', '.')))); zet(inv, 'oef');
      R.kies('9999'); uit.inKleiner = /kleiner/.test(document.querySelector('.uitleg.hint').textContent);
      const wn = vind('wn'); zet(wn, 'oef'); R.kies(fouteKeuze(VRAGEN[wn])); uit.wnGeenHint = !document.querySelector('.uitleg.hint') && !!document.querySelector('#verder');
      zet(mk, 'toets'); R.kies(fouteKeuze(q)); uit.toetsGeenHint = !document.querySelector('.uitleg.hint') && R.antw.length === 1;
      R = null; return uit;
    });
    ok(h.mkHint && h.mkWeg, 'hint: eerste fout bij oefenen geeft een hint, fout antwoord weg, nog een kans');
    ok(h.mkFoutGenoteerd && h.mkTweede, 'hint: eerste poging telt als fout, tweede kans daarna met uitleg');
    ok(h.inKleiner, 'hint: invulgetal zegt groter of kleiner');
    ok(h.wnGeenHint && h.toetsGeenHint, 'hint: niet bij waar/niet waar en niet bij een toets');
    // 3c. dyslexiemodus: aan via ouderhoek-functie of server, vanzelf voorlezen zonder borden, 50% extra examentijd
    const dm = await p.evaluate(() => {
      const uit = {}; const gezegd = []; const oud = window.zeg; window.zeg = t => gezegd.push(t);
      zetLeessteun(true); uit.klasse = document.body.classList.contains('leessteun') && S.stem === true;
      const bord = Object.keys(VRAGEN).find(id => VRAGEN[id].o && VRAGEN[id].o.some(o => o.startsWith('bord:')) && (VRAGEN[id].t || 'mk') === 'mk');
      R = { soort: 'oef', ld: LD[VRAGEN[bord].ld], lijst: [bord], i: 0, antw: [], naam: 'Test' }; go('spel');
      uit.vanzelf = gezegd.length === 1 && gezegd[0].includes(VRAGEN[bord].v) && !/bord:/.test(gezegd[0]);
      startExamen('am'); uit.tijd = Math.round((R.eind - Date.now()) / 60e3) === Math.round(EXAMENS.am.minuten * 1.5);
      R = null; steunVanServer({ lezen: false }); uit.server = !S.leessteun && !document.body.classList.contains('leessteun');
      window.zeg = oud; return uit;
    });
    ok(dm.klasse, 'dyslexiemodus: aan zet meer ruimte en voorlezen aan');
    ok(dm.vanzelf, 'dyslexiemodus: vraag vanzelf voorgelezen, borden niet');
    ok(dm.tijd, 'dyslexiemodus: proefexamen 50% extra tijd');
    ok(dm.server, 'dyslexiemodus: stand uit het ouderportaal wordt overgenomen');
    // 3d. uitlegpagina (vast adres /uitleg/, licht, knop naar de instaptoets, in de sitemap)
    await p.goto(URL + 'uitleg/'); await p.waitForTimeout(200);
    ok(/Zo werkt Verkeer/.test(await p.textContent('h1')) && await p.$('a[href="https://op-niveau.nl/demo/?vak=verkeer"]') !== null && await p.getAttribute('html', 'data-thema') === 'licht' && require('fs').readFileSync(require('path').join(__dirname, '..', 'sitemap.xml'), 'utf8').includes('/uitleg/'), 'uitlegpagina: vast adres, licht, knop Probeer een paar vragen, in de sitemap');
    ok((await p.$$('img')).length >= 10 && (await p.$$eval('img', l => l.map(i => i.getAttribute('src')))).every(src => require('fs').existsSync(require('path').join(__dirname, '..', 'uitleg', src))), 'uitlegpagina: alle schermafbeeldingen laden');
    await p.goto(URL); await p.waitForTimeout(300);
    // 4. niveautest: 12 vragen, stapt omhoog bij goed, uitslag zet het niveau
    const t = await p.evaluate(() => {
      R = null; S.niveau = 2; startInstap(); const niv = [];
      while (R && R.soort === 'instap' && SCHERM === 'spel') { const id = R.lijst[R.i]; niv.push(LD[VRAGEN[id].ld].n); const q = VRAGEN[id]; R.antw.push({ id, goed: controleer(q, goedeKeuze(q)) }); volgende(); }
      return { n: niv.length, niv, uit: S.instap && S.instap.n, niveau: S.niveau, scherm: SCHERM };
    });
    ok(t.n === 12, 'niveautest: 12 vragen');
    ok(t.niv[0] === 2 && t.niv[4] === 3 && t.niv[8] === 4 && t.uit === 4 && t.niveau === 4, 'niveautest: alles goed -> twee keer een niveau hoger, uitslag niveau 4 (' + t.niv.join('') + ')');
    ok(t.scherm === 'uitslag' && /niveau 4/.test(await p.textContent('h1')), 'niveautest: uitslag toont het niveau');
    // 5. dossier en voortgang voor het startscherm
    const d = await p.evaluate(() => { S.stempel['ex:vvn'] = '2026-12-11'; S.dag = { '2026-12-10': 2, '2026-12-11': 1 }; return { d: opnDossierVak(), url: opnStartUrl() }; });
    ok(d.d && d.d.n === 6 && d.d.d.length === 6 && d.d.od === 2 && d.d.x.niv === 4 && d.d.x.ex === 1, 'dossier: n op de gezamenlijke schaal, 6 onderdelen, od, x.niv, x.ex');
    ok(Object.keys(d.d.x).every(k => /^[a-z]{1,4}$/.test(k) && Number.isInteger(d.d.x[k])), 'dossier: x alleen korte sleutels met gehele getallen');
    ok(/vg=verkeer~6~\d+~(\d+\.){5}\d+~\d+$/.test(d.url), 'startscherm-app: voortgang terug als getallen (' + d.url.split('vg=')[1] + ')');
    await p.context().close();
    // 6. ouderomgeving aan, geen koppeling: alleen koppelen of de gratis niveautest
    p = await pagina([null, 'http://127.0.0.1:9']);
    ok(await p.$('#gzWelkom') !== null && await p.$('#instap') !== null && await p.$('#nm') === null, 'met ouderomgeving: welkom met koppelcode en niveautest, geen vrije start');
    ok(await p.evaluate(() => { go('home'); return SCHERM; }) === 'welkom', 'met ouderomgeving: zonder koppeling geen oefenscherm');
    await p.click('#instap'); await p.waitForTimeout(100);
    ok(await p.evaluate(() => SCHERM) === 'instapKlas', 'gratis niveautest: eerst groep of klas kiezen');
    await p.selectOption('#kl', '4'); await p.click('#ok'); ok(await p.evaluate(() => SCHERM === 'spel' && R.soort === 'instap'), 'gratis niveautest start');
    await p.context().close();
    // 6b. knop Instaptoets op op-niveau.nl (?test=1, zonder app-schil): groep kiezen en de niveautest, geen naam
    p = await pagina([null], URL + '?test=1');
    ok(await p.evaluate(() => SCHERM === 'instapKlas' && S.naam === 'Gast') && await p.$('#nm') === null, '?test=1: meteen groep kiezen, geen naam vragen');
    await p.selectOption('#kl', '4'); await p.click('#ok'); ok(await p.evaluate(() => SCHERM === 'spel' && R.soort === 'instap'), '?test=1: daarna de niveautest');
    await p.context().close();
    p = await pagina([Object.assign({}, STAAT, { pt: 77 })], URL + '?test=1');
    ok(await p.evaluate(() => SCHERM === 'instapKlas' && S.naam === 'Test' && S.pt === 77), '?test=1 met eigen voortgang: niveautest zonder iets te wissen');
    ok(await p.evaluate(() => document.documentElement.dataset.thema === 'licht' && getComputedStyle(document.body).colorScheme !== 'dark'), 'altijd licht thema');
    await p.context().close();
    // 6c. groepkeuze begint op "Kies"; "Meer over" (?schil=0) na de instaptoets toont de uitleg, niet weer de toets
    p = await pagina([null, 'http://127.0.0.1:9'], URL + '?schil=1&test=1'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => $('#kl').value === '' && $('#kl').selectedOptions[0].textContent === 'Kies'), 'groepkeuze begint op "Kies"');
    await p.click('#ok'); ok(await p.evaluate(() => SCHERM === 'instapKlas'), 'zonder keuze start de test niet');
    await p.goto(URL + '?schil=0'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => SCHERM === 'welkom' && !!document.querySelector('.uitleg-vk') && !document.querySelector('#opnTestKoppel')), '?schil=0: uitleg "Zo werkt Verkeer op Niveau", geen toets');
    ok(await p.evaluate(() => !!document.querySelector('.uitleg-beeld svg')), 'uitleg: met voorbeeldtekening');
    await p.context().close();
    // 7. startscherm-app: ?schil=1&test=1 -> anonieme niveautest, daarna dicht met de uitslag
    p = await pagina([null, 'http://127.0.0.1:9'], URL + '?schil=1&test=1');
    await p.waitForTimeout(200);
    ok(await p.evaluate(() => SCHERM === 'instapKlas' && S.opnTest && S.naam === 'Gast'), 'app ?test=1: anonieme niveautest als Gast');
    await p.selectOption('#kl', '4'); await p.click('#ok');
    await p.evaluate(() => { while (R && R.soort === 'instap' && SCHERM === 'spel') { const id = R.lijst[R.i], q = VRAGEN[id]; R.antw.push({ id, goed: R.i % 2 === 0 }); volgende(); } });
    await p.waitForTimeout(100);
    ok(await p.evaluate(() => !!localStorage.getItem('opn-test-verkeer')), 'app ?test=1: uitslag bewaard (opn-test-verkeer)');
    await p.evaluate(() => go('home')); await p.waitForTimeout(100);
    ok(await p.$('#opnTestKoppel') !== null, 'app ?test=1: daarna dicht met "Ik heb een koppelcode"');
    const u = JSON.parse(await p.evaluate(() => localStorage.getItem('opn-test-verkeer')));
    ok(u.n >= 1 && u.n <= 9 && u.delen.length >= 1, 'app ?test=1: uitslag op gezamenlijke schaal met onderdelen');
    // Sander 28-12: wie zelf een les van een lager niveau kiest, blijft daar ook bij de extra minuten van de Slimme Start
    const k = await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 5 }); const laag = ldVanNiveau(2)[1];
      startRonde(laag, 'oef'); const keuze = R.keuze; OPN_VAK.verder(R); const zelfde = R.ld === laag && R.keuze;
      laag.items.forEach(id => { const x = wst(id); x.g = 2; x.r = 2; x.k = Date.now(); x.due = Date.now() + 9e9; });
      OPN_VAK.verder(R); const volgende = R.ld !== laag && R.ld.n === 2;
      startRonde(aanbevolen(), 'oef'); const route = !R.keuze;
      R = { soort: 'oef', fouten: true, lijst: ldVanNiveau(4)[0].items.slice(0, 3), antw: [], i: 3 }; OPN_VAK.verder(R); const naFouten = !!R && !R.keuze;
      return { keuze, zelfde, volgende, route: route && naFouten }; });
    ok(k.keuze && k.zelfde, 'zelf gekozen les: Slimme Start gaat verder met die les');
    ok(k.volgende, 'zelf gekozen les af: volgende les van datzelfde niveau');
    ok(k.route, 'vaste route ("Hier ga je verder", ook na de foutenbank) telt niet als eigen keuze');
  } finally { await b.close(); srv.kill(); }
  ok(!fouten.length, 'geen JavaScript-fouten' + (fouten.length ? ': ' + fouten.join(' | ') : ''));
  console.log('\nLancering Verkeer: ' + (fout ? fout + ' fout' : 'alles goed')); process.exit(fout ? 1 : 0);
})();
