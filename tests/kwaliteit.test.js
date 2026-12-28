// Itemanalyse en "Klopt deze vraag niet?": alleen tekst uit de app, nooit invoer van het kind. De meldknop staat er sinds
// 14-12 voor iedereen (Sander); zonder koppeling gaat de melding anoniem naar de server (tests/meldknop.test.js).
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const A = require('./laad.js')();
const ev = [], ctx = { gezinEvent: e => ev.push(e), BORDEN: A.BORDEN, S: { gezin: null }, document: { getElementById: () => null } };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'kwaliteit.js'), 'utf8') + ';this.itemEvent=itemEvent;this.meldKan=meldKan;', ctx);
const mk = Object.values(A.VRAGEN).find(q => (q.t || 'mk') === 'mk' && !q.bij && q.o.length >= 3 && !q.o.some(o => String(o).startsWith('bord:')));
ctx.itemEvent(mk, false, (mk.a + 1) % mk.o.length);
assert.strictEqual(ev[0].t, 'item'); assert.strictEqual(ev[0].vc, 'vk:' + mk.id); assert.strictEqual(ev[0].goed, false);
assert.strictEqual(ev[0].kz, mk.o[(mk.a + 1) % mk.o.length], 'gekozen afleider mee');
const inv = Object.values(A.VRAGEN).find(q => q.t === 'in');
ctx.itemEvent(inv, false, 'iets wat het kind typte');
assert.ok(!('kz' in ev[1]), 'invoer van het kind gaat nooit mee');
const bord = Object.values(A.VRAGEN).find(q => q.t === 'mk' && q.o.some(o => String(o).startsWith('bord:')));
ctx.itemEvent(bord, false, 1); assert.ok(ev[2].kz.startsWith('Bord: '), 'bordkeuze als tekst');
ctx.itemEvent(mk, true, mk.a, 12.4); assert.strictEqual(ev[3].sec, 12, 'denktijd in hele seconden (minuten in het ouderoverzicht)');
ctx.itemEvent(mk, true, mk.a, 99999); assert.strictEqual(ev[4].sec, 90, 'denktijd hoogstens 90 seconden per vraag');
ctx.itemEvent(mk, true, mk.a, 5, 1); assert.strictEqual(ev[5].bron, 'onderhoud'); assert.strictEqual(ev[5].h, 1, 'herhaling na 7 dagen telt mee voor het leereffect');
ctx.itemEvent(mk, true, mk.a, 5, -1); assert.ok(!('bron' in ev[6]) && !('h' in ev[6]), 'gewone vraag is geen herhaling');
ctx.proefVan = ld => ld === mk.ld ? { route: 'o', voorspel: 'n' } : null; ctx.itemEvent(mk, true, mk.a, 5);
assert.deepStrictEqual(ev[7].proef, { route: 'o', voorspel: 'n' }, 'proefarmen gaan mee met het item');
for (const e of ev) assert.ok(!JSON.stringify(e).match(/naam|voornaam|email/i), 'geen persoonsgegevens');
assert.strictEqual(ctx.meldKan(), true, 'meldknop ook zonder koppeling (sinds 14-12)');
const spel = fs.readFileSync(path.join(__dirname, '..', 'src', 'spel.js'), 'utf8');
assert.ok(/itemEvent\(q, goed, keuze, sec\(\), herh, z\)/.test(spel) && /itemEvent\(q, false, keuze, sec\(\), herh, R\.zk\)/.test(spel) && /meldKnop\(q\)/.test(spel), 'spel.js roept itemanalyse en meldknop aan');
console.log('kwaliteit: itemanalyse en meldknop in orde');
