// Houdbaarheidsdatum (norm A.2): welke vragen gaan over regels die veranderen, en wanneer moeten ze nagekeken worden?
//   node tools/houdbaar.js          lijst, faalt als een datum voorbij is (npm test en CI)
//   node tools/houdbaar.js --json   lijst voor de weekmonitor (vak, sleutel, datum, reden, bron, aantal vragen)
const A = require('../tests/laad.js')();
const vandaag = new Date().toISOString().slice(0, 10);
const uit = Object.entries(A.HOUDBAAR).map(([sleutel, h]) => ({ vak: 'Verkeer', sleutel, datum: h.datum, reden: h.reden, bron: h.bron || '',
  vragen: Object.values(A.VRAGEN).filter(q => q.id === sleutel || q.ld === sleutel).length }));
if (process.argv.includes('--json')) { console.log(JSON.stringify(uit, null, 1)); process.exit(0); }
const fout = [];
for (const h of uit) {
  if (!/^\d{4}-\d\d-\d\d$/.test(h.datum)) fout.push(h.sleutel + ': geen geldige datum');
  if (!h.vragen) fout.push(h.sleutel + ': geen vragen gevonden');
  if (h.datum <= vandaag) fout.push(h.sleutel + ': houdbaar tot ' + h.datum + ', nu nakijken: ' + h.reden);
}
// alles over e-bike, fatbike, speedpedelec en e-step moet een datum hebben
const REGEL = /e-bike|fatbike|speedpedelec|e-step|gashendel/i;
for (const q of Object.values(A.VRAGEN)) if (REGEL.test([q.v, q.sub, q.u].concat(q.o || []).join(' ')) && !q.houdbaar) fout.push(q.id + ': gaat over e-bike of fatbike, maar heeft geen houdbaarheidsdatum');
if (fout.length) { console.error('Houdbaarheid:\n  ' + fout.join('\n  ')); process.exit(1); }
console.log('houdbaar: ' + uit.length + ' regels met een datum, ' + uit.reduce((s, h) => s + h.vragen, 0) + ' vragen, eerste datum ' + uit.map(h => h.datum).sort()[0]);
