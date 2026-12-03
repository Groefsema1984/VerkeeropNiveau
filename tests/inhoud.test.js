// Inhoud: elke vraag is compleet, elk beeld tekent, elk niveau heeft genoeg lessen en vragen.
const assert = require('assert'); const A = require('./laad')();
const V = Object.values(A.VRAGEN); const soort = {};
for (const q of V) {
  assert.ok(q.v && q.v.length > 5, q.id + ': geen vraag');
  const t = q.t || 'mk'; soort[t] = (soort[t] || 0) + 1;
  assert.ok(['mk', 'wn', 'mm', 'in', 'volg', 'klik'].includes(t), q.id + ': onbekende soort ' + t);
  assert.ok(q.u && q.u.length > 15, q.id + ': geen uitleg');
  if (t === 'in') {
    assert.ok(Array.isArray(q.a) && q.a.length && q.a.every(x => typeof x === 'string' && A.normInvul(x)), q.id + ': invulantwoord');
    assert.ok(A.controleer(q, q.a[0]) && !A.controleer(q, 'weet ik niet'), q.id + ': invulcontrole');
    continue;
  }
  assert.ok(Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= (t === 'mm' || t === 'volg' ? 6 : 4), q.id + ': opties');
  assert.strictEqual(new Set(q.o).size, q.o.length, q.id + ': dubbele opties ' + q.o.join(' / '));
  if (t === 'mm') assert.ok(Array.isArray(q.a) && q.a.length >= 2 && q.a.length < q.o.length && q.a.every(k => k >= 0 && k < q.o.length), q.id + ': meer-goed-antwoorden');
  else if (t === 'volg') assert.ok(q.o.length >= 3 || q.beeld, q.id + ': volgorde te kort');
  else assert.ok(q.a >= 0 && q.a < q.o.length, q.id + ': antwoord');
  if (t === 'wn') assert.strictEqual(q.o.join('|'), 'Waar|Niet waar', q.id + ': waar/niet waar');
  if (t === 'klik') { assert.ok(q.beeld, q.id + ': klikvraag zonder tekening'); const s = A.beeldSvg(q.beeld); for (const l of q.o) assert.ok(s.includes('data-wie="' + l + '"'), q.id + ': ' + l + ' niet aan te tikken'); }
  assert.ok(A.controleer(q, A.goedeKeuze(q)) && !A.controleer(q, A.fouteKeuze(q)), q.id + ': controle klopt niet');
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
// genoeg afwisseling in de soorten vragen, op elk niveau
for (const s of ['wn', 'mm', 'in', 'volg', 'klik']) assert.ok(soort[s] >= 20, 'te weinig vragen van soort ' + s + ': ' + (soort[s] || 0));
for (const N of A.NIVEAUS) { const ss = new Set(A.idsVanNiveau(N.nr).map(id => A.VRAGEN[id].t || 'mk')); assert.ok(ss.size >= 4, 'niveau ' + N.nr + ': te weinig soorten vragen (' + [...ss] + ')'); }
// afwisselregel: in een oefenronde nooit drie meerkeuzevragen achter elkaar als er genoeg andere vragen in de ronde zitten
let rondes = 0;
for (const ld of A.LEERDOELEN) { if (!ld.items.some(id => (A.VRAGEN[id].t || 'mk') !== 'mk')) continue;
  for (let k = 0; k < 30; k++) { const ids = A.kiesRonde(ld.items, 10), r = ids.map(id => A.VRAGEN[id].t || 'mk').join(','); rondes++;
    assert.ok(ids.every((id, i) => !i || id !== ids[i - 1]), ld.id + ': dezelfde vraag twee keer direct na elkaar');
    const nMk = r.split(',').filter(t => t === 'mk').length, nAnder = r.split(',').length - nMk;
    if (nMk <= 2 * (nAnder + 1)) assert.ok(!/(^|,)mk,mk,mk(,|$)/.test(r), ld.id + ': drie meerkeuzevragen achter elkaar of dubbel (' + r + ')'); } }
for (const b in A.BORDEN) assert.ok(!/undefined|NaN/.test(A.BORDEN[b][2]), 'bord ' + b);
console.log('inhoud: ' + V.length + ' vragen, ' + A.LEERDOELEN.length + ' lessen, ' + Object.keys(A.BORDEN).length + ' borden in orde; soorten ' + JSON.stringify(soort));
