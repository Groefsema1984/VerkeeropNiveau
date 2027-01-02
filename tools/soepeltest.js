// Soepel nakijken (25-12, Sander: "lampje" bij licht): typvragen tellen enkelvoud, meervoud, verkleinwoord, "je"/"aan" en één
// tikfout goed. Deze test bewijst dat foute antwoorden fout blijven: de goede antwoorden van alle andere typvragen zijn foute
// antwoorden. Wat daarvan nu goed telt, moet exact de nagekeken lijst zijn (soepel-toegestaan.json); elk nieuw geval maakt de test rood.
// Gebruik: POORT=8797 node tools/soepeltest.js [--lijst] [--schrijf (alleen na nakijken van --lijst)]
const { chromium } = require('playwright');
const POORT = process.env.POORT || 8797, LIJST = process.argv.includes('--lijst'), SCHRIJF = process.argv.includes('--schrijf');
const TOEGESTAAN = new Set(require('./soepel-toegestaan.json'));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.goto(`http://127.0.0.1:${POORT}/index.html`, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  const uit = await p.evaluate(() => {
    const qs = Object.values(VRAGEN).filter(q => q && q.t === 'in'), pool = new Set(); qs.forEach(q => q.a.forEach(x => pool.add(x)));
    const nieuw = new Set();
    for (const q of qs) for (const c of pool) { if (q.a.some(x => normInvul(x) === normInvul(c))) continue; if (controleer(q, c)) nieuw.add(q.id + ' | ' + q.a[0] + ' <- ' + c) }
    const z2 = qs.find(q => q.a.includes('lampjes') && !q.a.includes('lampje'));
    const vb = [['lampje', true], ['lampjes aan', true], ['je lampje', true], ['lamp', true], ['lampjse', true], ['lucht', false], ['lichy', false], ['aan', false]].map(([x, m]) => [x, !!(z2 && controleer(z2, x)), m]);
    // vormen die NIET in de lijst staan, en echte andere woorden (keuring 16, 25-12)
    const los = (a, x) => controleer({ id: 'test', t: 'in', a }, x);
    [[['licht', 'lamp'], 'lampje', true], [['licht'], 'lichtje', true], [['rood'], 'rode', true], [['wit'], 'witte', true], [['boom'], 'bomen', true], [['slagboom'], 'slagbomen', true],
     [['rechts'], 'recht', false], [['links'], 'link', false], [['rechtsaf'], 'rechtsafs', false], [['langer'], 'lager', false], [['verlenen'], 'verleden', false], [['streep'], 'streek', false], [['stoppen'], 'steppen', false],
     [['bom'], 'bomen', false], [['wit'], 'witten', false], [['blauw'], 'blauws', false], [['zeef'], 'zeven', false], [['remmen'], 'renmen', true],
     [['zebrapad'], 'zebrapaden', true], [['reflector'], 'reflectoren', true], [['toeslag'], 'toeslagen', true], [['sector'], 'sectoren', true], [['zebrapad'], 'zebrapadden', false], [['reflector'], 'reflectorren', false], [['toeslag'], 'toeslaggen', false]]
      .forEach(([a, x, m]) => vb.push([x + ' (bij ' + a.join('/') + ')', !!los(a, x), m]));
    // alle nieuwe vormen van de goede woorden (niet in de lijst) tellen goed, behalve richtingen en strenge vragen
    let pv = 0, pvGoed = 0; const mis = [];
    for (const q of qs) { if (q.streng || STRENG_IN.has(q.id)) continue; const g = invulWoorden(q.a[0]); if (g.length !== 1 || !/^[a-z]{4,}$/.test(g[0]) || RICHTING_WOORD.test(g[0]) || NL_GETAL.test(g[0])) continue;
      for (const v of nlVormen(g[0])) { if (q.a.some(x => normInvul(x) === v)) continue; pv++; if (controleer(q, v)) pvGoed++; else if (mis.length < 5) mis.push(q.id + ' ' + g[0] + '->' + v) } }
    vb.push(['nieuwe vormen: ' + pvGoed + ' van ' + pv + (mis.length ? ' mis ' + mis.join(', ') : ''), pvGoed === pv, true]);
    const streng = Object.assign({}, z2, { streng: true });
    vb.push(['lampje (streng)', !!(z2 && controleer(streng, 'lampje')), false]);
    return { n: qs.length, nieuw: [...nieuw].sort(), vb };
  });
  await b.close();
  let fout = 0;
  uit.vb.forEach(([x, r, m]) => { const ok = r === m; console.log((ok ? '✓' : '✗') + ' "' + x + '" telt ' + (m ? 'goed' : 'fout')); if (!ok) fout++ });
  if (LIJST) uit.nieuw.forEach(x => console.log('  ' + x));
  if (SCHRIJF) { require('fs').writeFileSync(__dirname + '/soepel-toegestaan.json', JSON.stringify(uit.nieuw, null, 1) + '\n'); console.log('soepel-toegestaan.json geschreven (' + uit.nieuw.length + ')'); process.exit(0) }
  const onbekend = uit.nieuw.filter(x => !TOEGESTAAN.has(x)), weg = [...TOEGESTAAN].filter(x => !uit.nieuw.includes(x));
  console.log((onbekend.length ? '✗' : '✓') + ` ${uit.n} typvragen nagekeken: ${uit.nieuw.length} antwoorden van andere vragen tellen goed, allemaal nagekeken (${onbekend.length} nieuw)`);
  onbekend.forEach(x => console.log('    nieuw: ' + x)); if (onbekend.length) fout++;
  if (weg.length) { console.log('✗ nagekeken lijst bevat gevallen die niet meer voorkomen: ' + weg.join('; ')); fout++ }
  console.log('Soepel nakijken: foute antwoorden blijven fout'); process.exit(fout ? 1 : 0);
})();
