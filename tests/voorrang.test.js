// Voorrangsmotor: bekende situaties uit het verkeersexamen moeten de goede volgorde geven.
const assert = require('assert'); const A = require('./laad')();
let n = 0;
const volg = (k) => { const r = A.voorrangVolgorde(k); return r ? r.volgorde.map(w => w.l).join('') : null; };
const t = (naam, k, verwacht) => { assert.strictEqual(volg(k), verwacht, naam + ': kreeg ' + volg(k) + ', verwacht ' + verwacht); n++; };
const w = (l, soort, van, naar, x = {}) => Object.assign({ l, soort, van, naar }, x);
// gelijkwaardig: rechts gaat voor
t('rechts gaat voor', { soort: 'gelijk', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'fiets', 'o', 'rd')] }, 'BA');
t('links moet wachten', { soort: 'gelijk', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'fiets', 'w', 'rd')] }, 'AB');
t('tegenover: rechtdoor voor linksaf', { soort: 'gelijk', wie: [w('A', 'auto', 'z', 'l'), w('B', 'auto', 'n', 'rd')] }, 'BA');
assert.strictEqual(volg({ soort: 'gelijk', wie: [w('A', 'auto', 'z', 'l'), w('B', 'auto', 'n', 'r')] }), null, 'linksaf tegen rechtsaf wordt niet gebruikt'); n++;
assert.strictEqual(volg({ soort: 'gelijk', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'auto', 'n', 'rd')] }), null, 'tegenover elkaar rechtdoor: tegelijk'); n++;
assert.strictEqual(volg({ soort: 'gelijk', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'auto', 'o', 'rd'), w('C', 'auto', 'n', 'rd'), w('D', 'auto', 'w', 'rd')] }), null, 'vier kanten: geen volgorde'); n++;
t('drie: rechts en rechtdoor', { soort: 'gelijk', wie: [w('A', 'auto', 'z', 'l'), w('B', 'fiets', 'o', 'rd'), w('C', 'vrachtwagen', 'n', 'rd')] }, 'CBA');
// voorrangsweg
t('hoofdweg gaat voor, ook van links', { soort: 'voorrang', hoofd: 'wo', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'fiets', 'w', 'rd')] }, 'BA');
t('op de hoofdweg: rechtdoor voor linksaf', { soort: 'voorrang', hoofd: 'nz', wie: [w('A', 'auto', 'z', 'l'), w('B', 'fiets', 'n', 'rd'), w('C', 'auto', 'o', 'rd')] }, 'BAC');
// tram
t('tram gaat voor, ook van links', { soort: 'gelijk', tram: 'wo', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'tram', 'w', 'rd')] }, 'BA');
t('tram uit zijweg met haaientanden wacht', { soort: 'voorrang', hoofd: 'nz', tram: 'wo', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'tram', 'w', 'rd')] }, 'AB');
// uitrit en onverharde weg
t('uitrit laat iedereen voor, ook van links', { soort: 'gelijk', uitrit: 'o', wie: [w('A', 'fiets', 'w', 'rd'), w('B', 'auto', 'o', 'r')] }, 'AB');
t('onverhard laat verhard voor', { soort: 'gelijk', onverhard: 'o', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'auto', 'o', 'rd')] }, 'AB');
// rotonde
t('rotonde met haaientanden: wie erop rijdt gaat voor', { soort: 'rotonde', wie: [w('A', 'auto', 'z', 'rd'), w('B', 'auto', 'z', 'rd', { opRotonde: true })] }, 'BA');
t('rotonde zonder haaientanden: rechts gaat voor', { soort: 'rotonde', haaientanden: false, wie: [w('A', 'auto', 'z', 'rd'), w('B', 'auto', 'z', 'rd', { opRotonde: true })] }, 'AB');
// alle gemaakte vragen: volgorde nog een keer nagerekend en het goede antwoord staat in de opties
let gecheckt = 0; const soorten = {};
for (const q of Object.values(A.VRAGEN)) if (q.beeld && q.beeld.kruis && q.id.includes('-v') && !q.bij) { // vragen bij filmpjes: zie inhoud.test.js
  const r = A.voorrangVolgorde(q.beeld.kruis); assert.ok(r, q.id + ': geen volgorde');
  const volgorde = r.volgorde.map(w => w.l).join(' – ');
  if (q.t === 'volg') assert.strictEqual(q.o.map(x => x[0]).join(' – '), volgorde, q.id + ': volgorde klopt niet');
  else if (q.t === 'klik') { assert.strictEqual(q.o[q.a], r.volgorde[0].l, q.id + ': wie eerst klopt niet'); for (const l of q.o) assert.ok(q.beeld.kruis.wie.some(w => w.l === l), q.id + ': ' + l + ' staat niet in de tekening'); }
  else assert.strictEqual(q.o[q.a], q.beeld.kruis.soort === 'rotonde' ? r.volgorde[0].l : volgorde, q.id + ': antwoord klopt niet');
  soorten[q.t] = (soorten[q.t] || 0) + 1; gecheckt++;
  assert.ok(q.u && q.u.length > 20, q.id + ': geen uitleg');
}
assert.ok(gecheckt >= 100, 'te weinig kruispuntvragen: ' + gecheckt);
assert.ok(soorten.mk >= 10 && soorten.klik >= 20 && soorten.volg >= 8,   // grote ronde 22-12: bij de rotonde vaker tikken dan kiezen
  'te weinig afwisseling: ' + JSON.stringify(soorten));
console.log('voorrang: ' + n + ' situaties goed, ' + gecheckt + ' kruispuntvragen nagerekend ' + JSON.stringify(soorten));
