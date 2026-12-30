// Kijkvraag na een uitlegfilmpje en het filmpje als hulp in de herhaling (Sander 29-12, "Ja, alle drie").
// Gebruik: POORT=8796 node tools/kijkvraagtest.js (met python3 -m http.server 8796 --bind 127.0.0.1 in de map)
const { chromium } = require('playwright');
const POORT = process.env.POORT || 8796;
const FILMS = [{ id: 'v-test', vak: 'verkeer', groep: 3, titel: 'Testfilm', vragen: ['Waar kijk je eerst?|Naar links|Naar rechts|Naar de lucht|24|Kijk eerst naar links.', 'kapot|zonder|seconde'] }];
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 800 } });
  await c.addInitScript(() => { window.GEZIN_URL = ''; });
  await c.route(u => !u.href.startsWith('http://127.0.0.1:' + POORT), r => {
    const u = r.request().url(), json = x => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(x) });
    if (u.endsWith('/films.json')) return json(FILMS); if (u.endsWith('/koppeling.json')) return json({ verkeer: { 'v-test': ['1L2'] } }); return r.abort();
  });
  const p = await c.newPage(); const pf = []; p.on('pageerror', e => pf.push(e.message));
  await p.goto(`http://127.0.0.1:${POORT}/index.html`); await p.waitForTimeout(800);
  let fout = 0; const ok = (v, t) => { console.log((v ? '✓ ' : '✗ ') + t); if (!v) fout++; };
  await p.evaluate(() => { S = nieuweToestand(); Object.assign(S, { naam: 'Test', niveau: 1 }); ufLaden(); });
  for (let i = 0; i < 50 && !(await p.evaluate(() => !!(UF && UF.perId['v-test']))); i++) await p.waitForTimeout(100);   // geen waitForFunction: die heeft eval nodig en de CSP verbiedt dat
  ok(await p.evaluate(() => ufKvVragen(UF.perId['v-test']).length === 1), 'kapotte vraag valt weg, goede blijft');
  await p.evaluate(() => go('les', '1L2')); await p.evaluate(() => schLes('1L2'));
  ok(await p.evaluate(() => !document.querySelector('.kijkvraag')), 'vóór het uitkijken nog geen kijkvraag');
  await p.evaluate(() => document.querySelector('video[data-ufv]').dispatchEvent(new Event('ended')));
  const k = await p.evaluate(() => { const b = document.querySelector('.kijkvraag'); return b && { n: b.querySelectorAll('.kvoptie').length, t: b.textContent }; });
  ok(k && k.n === 3 && /Waar kijk je eerst/.test(k.t), 'na het uitkijken: kijkvraag met 3 antwoorden');
  await p.evaluate(() => document.querySelector('video[data-ufv]').dispatchEvent(new Event('ended')));
  ok(await p.evaluate(() => document.querySelectorAll('.kijkvraag').length === 1), 'nog een keer uitgekeken: geen tweede kijkvraag');
  await p.evaluate(() => { const x = document.querySelector('.kijkvraag')._kv; const i = x.mix.findIndex(o => !o.goed); document.querySelectorAll('.kvoptie')[i].click(); });
  const f = await p.evaluate(() => ({ t: document.querySelector('.kvfb').textContent, terug: !!document.querySelector('.kvterug'), uit: [...document.querySelectorAll('.kvoptie')].every(k => k.disabled) }));
  ok(/Het goede antwoord is: Naar links/.test(f.t) && f.terug && /0:24/.test(f.t) && f.uit, 'fout: goed antwoord, uitleg en "Kijk terug vanaf 0:24"');
  ok(await p.evaluate(() => /"k":\{"v-test":1\}/.test(localStorage.getItem('opn-films-verkeer'))), 'alleen de teller per filmpje in localStorage');
  const h = await p.evaluate(() => { const vak = document.createElement('div'); document.body.appendChild(vak); const q = { ld: '1L2' };
    R = { soort: 'oef', fouten: true, lijst: [], i: 0, antw: [] }; localStorage.removeItem('opn-films-verkeer');
    const een = ufNaFout(q, vak), d = vak.querySelector('details.filmhulp'), twee = ufNaFout(q, vak);
    R = { soort: 'oef', lijst: [], i: 0, antw: [] }; localStorage.removeItem('opn-films-verkeer'); const vak2 = document.createElement('div'); const oef1 = ufNaFout(q, vak2);
    return { een, open: d && d.open, video: !!(d && d.querySelector('video')), sum: d && d.querySelector('summary').textContent, twee, oef1 }; });
  ok(h.een && h.open === false && h.video && /Hulp: bekijk het filmpje/.test(h.sum), 'herhaling: bij een fout het filmpje achter een hulpknop (dicht)');
  ok(h.twee === false, 'herhaling: hoogstens 1x per dag per les');
  ok(h.oef1 === false, 'gewoon oefenen: pas na 2 fouten (zoals het was)');
  if (process.env.FOTO) { await p.evaluate(() => { go('les', '1L2'); schLes('1L2'); document.querySelector('video[data-ufv]').dispatchEvent(new Event('ended')); const x = document.querySelector('.kijkvraag')._kv; document.querySelectorAll('.kvoptie')[x.mix.findIndex(o => !o.goed)].click(); document.querySelector('.kijkvraag').scrollIntoView(); }); await p.screenshot({ path: process.env.FOTO }); }
  ok(!pf.length, 'geen paginafouten' + (pf.length ? ': ' + pf[0] : ''));
  await b.close(); console.log(fout ? fout + ' fout(en)' : 'Kijkvraag en hulpfilmpje kloppen'); process.exit(fout ? 1 : 0);
})();
