#!/usr/bin/env node
// Leesnorm per zin (KWALITEIT.md): groep 3-4 hooguit 8 woorden, groep 5-6 hooguit 12,
// groep 7-8 hooguit 15, klas en brommer hooguit 20. Geldt voor vraag, uitleg en les.
// Gebruik: node tools/leesnorm.js          (lijst + aantal, faalt bij meldingen)
//          node tools/leesnorm.js --tel    (alleen aantallen per niveau)
'use strict';
const A = require('../tests/laad.js')();
const MAX = { 1: 8, 2: 12, 3: 15, 4: 15, 5: 20, 6: 20 };
const zinnen = t => String(t || '').replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
const woorden = z => z.split(/\s+/).filter(x => /[A-Za-zÀ-ÿ0-9]/.test(x)).length;
const meld = [];
const per = {};
function check(n, waar, tekst) {
  for (const z of zinnen(tekst)) {
    const w = woorden(z);
    if (w > MAX[n]) { meld.push([n, waar, w, z]); per[n] = (per[n] || 0) + 1; }
  }
}
for (const q of Object.values(A.VRAGEN)) {
  if (q.t === 'film') continue;
  const n = A.LD[q.ld].n;
  check(n, q.id + ' vraag', q.v);
  check(n, q.id + ' uitleg', q.u);
}
for (const l of A.LEERDOELEN) (l.les || []).forEach((t, i) => check(l.n, l.id + ' les ' + (i + 1), t));
if (process.argv.includes('--tel')) console.log(JSON.stringify(per));
else for (const [n, waar, w, z] of meld) console.log(`niv ${n} | ${waar} | ${w} > ${MAX[n]} | ${z}`);
console.log(`leesnorm: ${meld.length} te lange zinnen`);
process.exit(meld.length ? 1 : 0);
