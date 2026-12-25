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
    const z2 = qs.find(q => q.a.includes('lampjes'));
    const vb = [['lampje', true], ['lampjes aan', true], ['je lampje', true], ['lamp', true], ['lampjse', true], ['lucht', false], ['lichy', false], ['aan', false]].map(([x, m]) => [x, !!(z2 && controleer(z2, x)), m]);
    const streng = Object.assign({}, z2, { streng: true });
    vb.push(['lampje (streng)', !!(z2 && controleer(streng, 'lampje')), false]);
    return { n: qs.length, nieuw: [...nieuw].sort(), vb };
  });
  await b.close();
  let fout = 0;
  uit.vb.forEach(([x, r, m]) => { const ok = r === m; console.log((ok ? '✓' : '✗') + ' fietslicht: "' + x + '" telt ' + (m ? 'goed' : 'fout')); if (!ok) fout++ });
  if (LIJST) uit.nieuw.forEach(x => console.log('  ' + x));
  if (SCHRIJF) { require('fs').writeFileSync(__dirname + '/soepel-toegestaan.json', JSON.stringify(uit.nieuw, null, 1) + '\n'); console.log('soepel-toegestaan.json geschreven (' + uit.nieuw.length + ')'); process.exit(0) }
  const onbekend = uit.nieuw.filter(x => !TOEGESTAAN.has(x)), weg = [...TOEGESTAAN].filter(x => !uit.nieuw.includes(x));
  console.log((onbekend.length ? '✗' : '✓') + ` ${uit.n} typvragen nagekeken: ${uit.nieuw.length} antwoorden van andere vragen tellen goed, allemaal nagekeken (${onbekend.length} nieuw)`);
  onbekend.forEach(x => console.log('    nieuw: ' + x)); if (onbekend.length) fout++;
  if (weg.length) { console.log('✗ nagekeken lijst bevat gevallen die niet meer voorkomen: ' + weg.join('; ')); fout++ }
  console.log('Soepel nakijken: foute antwoorden blijven fout'); process.exit(fout ? 1 : 0);
})();
