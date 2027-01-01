// Kwaliteitscontrole 1-1-2027 (Verkeer): Stoppen en meerkeuze over de grens.
// 1. Stoppen in het AM-proefexamen zet de klok stil: een volgende ronde eindigt niet vanzelf met 0 goed.
// 2. Stoppen in een toets vraagt eerst; "Verder met de toets" laat de toets doorlopen. Oefenen stopt meteen.
// 3. In de winkel-app zonder account gaat Stoppen in de instaptoets terug naar Alle vakken (niet opnieuw de toets).
// 4. Nooit 3x meerkeuze op rij, ook niet over de grens van twee instapblokken of twee rondes.
// 5. De hint bij een tikvraag over voorrang past bij de regel die daar beslist.
// Draai: node tools/stoptest.js (start zelf een server op poort 8798)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = process.env.POORT || 8798;
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++; };
const wacht = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await wacht(800);
  const b = await chromium.launch();
  const nieuw = async ua => { const c = await b.newContext(ua ? { userAgent: ua } : {}); await c.addInitScript(() => { window.GEZIN_URL = ''; });
    await c.route(u => !u.href.startsWith(`http://127.0.0.1:${POORT}`), r => r.abort()); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`http://127.0.0.1:${POORT}/index.html`); await wacht(800); return { p, errs }; };
  // 1 + 2
  const { p, errs } = await nieuw();
  await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 6 }); bewaar(); });
  const ex = await p.evaluate(() => Object.keys(EXAMENS).find(k => /am/i.test(k)) || Object.keys(EXAMENS)[0]);
  await p.evaluate(k => startExamen(k), ex); await wacht(300);
  ok(await p.evaluate(() => !!(R && R.eind)), 'proefexamen loopt met een klok (' + ex + ')');
  await p.evaluate(() => R.eind = Date.now() + 1500);   // de tijd is bijna om
  await p.click('#stop'); await wacht(200);
  ok(await p.evaluate(() => !!document.querySelector('#stopvraag') && R && R.soort === 'examen'), 'Stoppen in een examen vraagt eerst');
  await p.click('#stopVerder'); await wacht(200);
  ok(await p.evaluate(() => !document.querySelector('#stopvraag') && R && R.soort === 'examen'), 'Verder met de toets: het examen loopt door');
  await p.click('#stop'); await wacht(150); await p.click('#stopJa'); await wacht(200);
  ok(await p.evaluate(() => R === null && document.body.dataset.scherm === 'home'), 'Stoppen: terug naar het dashboard');
  const ld = await p.evaluate(() => LEERDOELEN.find(l => l.n === 6).id);
  await p.evaluate(id => startRonde(LD[id], 'oef'), ld); await wacht(2500);
  ok(await p.evaluate(() => R && R.soort === 'oef' && !R.klaar && R.antw.length === 0 && document.body.dataset.scherm === 'spel'), 'na Stoppen eindigt een nieuwe ronde niet vanzelf');
  await p.evaluate(id => startRonde(LD[id], 'oef'), ld); await wacht(150); await p.click('#stop'); await wacht(150);
  ok(await p.evaluate(() => R === null && !document.querySelector('#stopvraag')), 'Stoppen bij oefenen gaat meteen');
  ok(!errs.length, 'geen fouten op de pagina' + (errs.length ? ': ' + errs[0] : ''));
  // 4 + 5
  const r = await p.evaluate(() => {
    let inst = 0, ronde = 0;
    for (let k = 0; k < 300; k++) { S = nieuweToestand(); S.niveau = 1 + k % 6; const n = S.niveau;
      R = { soort: 'instap', instap: { start: n, n, blok: 0, uitslag: [] }, lijst: instapBlok(n, new Set()), i: 0, antw: [], naam: 'x' };
      for (let i = 0; i < 100; i++) { R.i = i; R.antw.push({ id: R.lijst[i], goed: Math.random() < .6 }); if ((i + 1) % INSTAP_BLOK === 0 && !instapVerder()) break; }
      if (drieMkOpRij(R.lijst)) inst++; }
    // lessen met te weinig andere vragen (minder dan 7 niet-meerkeuze) kunnen het over de grens niet altijd; daar gaat binnen de ronde voor
    const dun = LEERDOELEN.filter(l => l.items.filter(id => !VRAGEN[id].bij && !VRAGEN[id].na && !isMk(id)).length < 7).map(l => l.id);
    for (const l of LEERDOELEN.filter(l => !dun.includes(l.id))) for (let k = 0; k < 10; k++) { const a = kiesRonde(l.items, 10); SPREID_STAART = a; const b2 = kiesRonde(l.items, 10); SPREID_STAART = null; if (drieMkOpRij(b2) || drieMkOpRij(a.concat(b2))) ronde++; }
    const h = Object.keys(VRAGEN).filter(id => VRAGEN[id].t === 'klik' && LD[VRAGEN[id].ld].d === 'V').map(id => [id, voorrangReden(id), voorrangHint(id)]);
    return { inst, ronde, dun, rondes: (LEERDOELEN.length - dun.length) * 10, rechtsBijAnders: h.filter(x => x[1] && x[1] !== 'rechts' && /van rechts\?$|wie er van rechts/.test(x[2]) && x[1] !== 'rotonde-rechts').length, n: h.length };
  });
  ok(r.inst === 0, 'instaptoets: nooit 3x meerkeuze op rij, ook over de blokgrens (300 toetsen, ' + r.inst + ' fout)');
  ok(r.ronde === 0, 'twee rondes na elkaar: nooit 3x meerkeuze op rij over de grens (' + r.rondes + ' keer, ' + r.ronde + ' fout; te weinig andere vragen: ' + (r.dun.join(', ') || 'geen') + ')');
  ok(r.rechtsBijAnders === 0, 'hint bij voorrang: nooit "van rechts" als iets anders beslist (' + r.n + ' tikvragen)');
  // 3
  const w = await nieuw('Mozilla/5.0 OpNiveauApp');
  await w.p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await w.p.reload(); await wacht(900);
  await w.p.evaluate(() => { if (typeof OPN_VAK !== 'undefined' && !OPN_VAK.test.isTest()) OPN_VAK.test.start(); }); await wacht(300);
  await w.p.evaluate(() => { try { startInstap(); } catch (e) { } }); await wacht(300);
  const naar = []; w.p.on('request', q => { if (q.isNavigationRequest()) naar.push(q.url()); });
  ok(await w.p.evaluate(() => document.body.dataset.scherm === 'spel' || document.body.dataset.scherm === 'instapKlas'), 'winkel-app: de instaptoets staat open');
  await w.p.evaluate(() => { try { go('home'); } catch (e) { } }); await wacht(600);
  ok(naar.some(u => /^https:\/\/op-niveau\.nl\/app\//.test(u)), 'winkel-app: Stoppen in de instaptoets gaat naar Alle vakken (' + (naar[0] || 'geen').slice(0, 50) + ')');
  await b.close(); srv.kill();
  console.log(fouten ? fouten + ' fout(en)' : 'Stoppen en meerkeuze over de grens: goed');
  process.exit(fouten ? 1 : 0);
})();
