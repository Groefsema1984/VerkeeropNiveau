// Inhoud: elke vraag is compleet, elk beeld tekent, elk niveau heeft genoeg lessen en vragen.
const assert = require('assert'); const A = require('./laad')();
const V = Object.values(A.VRAGEN);
for (const q of V) {
  assert.ok(q.v && q.v.length > 5, q.id + ': geen vraag');
  assert.ok(Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= 4, q.id + ': opties');
  assert.strictEqual(new Set(q.o).size, q.o.length, q.id + ': dubbele opties ' + q.o.join(' / '));
  assert.ok(q.a >= 0 && q.a < q.o.length, q.id + ': antwoord');
  assert.ok(q.u && q.u.length > 15, q.id + ': geen uitleg');
  for (const o of q.o) { assert.ok(!/undefined|null/.test(o), q.id + ': rare optie ' + o); if (o.startsWith('bord:')) assert.ok(A.BORDEN[o.slice(5)], q.id + ': onbekend bord'); }
  if (q.beeld) { const s = A.beeldSvg(q.beeld); assert.ok(s.length > 100 && !/undefined|NaN/.test(s), q.id + ': beeld tekent niet goed'); }
}
for (const ld of A.LEERDOELEN) {
  assert.ok(ld.les && ld.les.length >= 3, ld.id + ': les te kort');
  assert.ok(ld.items.length >= 4, ld.id + ': te weinig vragen');
  for (const b of (ld.borden || [])) assert.ok(A.BORDEN[b], ld.id + ': onbekend bord ' + b);
}
for (const k in A.VRAGENLIJST) assert.ok(A.LD[k], 'vragen bij onbekend leerdoel ' + k);
for (const N of A.NIVEAUS) { assert.ok(A.ldVanNiveau(N.nr).length >= 5, 'niveau ' + N.nr + ': te weinig lessen'); assert.ok(A.idsVanNiveau(N.nr).length >= 40, 'niveau ' + N.nr + ': te weinig vragen'); }
for (const [k, e] of Object.entries(A.EXAMENS)) { const l = A.kiesExamen(e); assert.strictEqual(l.length, e.aantal, k + ': examen heeft ' + l.length + ' vragen'); assert.strictEqual(new Set(l).size, l.length, k + ': dubbele examenvragen'); }
for (const b in A.BORDEN) assert.ok(!/undefined|NaN/.test(A.BORDEN[b][2]), 'bord ' + b);
console.log('inhoud: ' + V.length + ' vragen, ' + A.LEERDOELEN.length + ' lessen, ' + Object.keys(A.BORDEN).length + ' borden in orde');
