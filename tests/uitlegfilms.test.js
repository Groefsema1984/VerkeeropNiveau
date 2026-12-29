// Uitlegfilmpjes: lijst verwerken, kaartje na 2 fouten (1x per dag per les), geen inline onclick (CSP), CSP staat op-niveau.nl toe.
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const A = require('./laad.js')();
const bron = fs.readFileSync(path.join(__dirname, '..', 'src', 'uitlegfilms.js'), 'utf8');
assert.ok(!/onclick=/.test(bron), 'uitlegfilms.js: geen onclick in HTML (CSP)');
const opslag = {}, kaarten = [];
const vak = { appendChild: k => kaarten.push(k) };
const el = () => ({ style: {}, set innerHTML(v) { this.h = v; }, get innerHTML() { return this.h; }, querySelector: () => ({ addEventListener() { } }), appendChild() { } });
const ctx = { LD: A.LD, R: { soort: 'oef' }, esc: s => String(s), localStorage: { getItem: k => opslag[k] || null, setItem: (k, v) => { opslag[k] = v; } },
  document: { createElement: el, addEventListener() { }, getElementById: () => null, querySelector: () => null }, Date, Math, JSON, Object, Array, Promise };
vm.createContext(ctx); vm.runInContext(bron + ';this.ufVerwerk=ufVerwerk;this.ufVoorLd=ufVoorLd;this.ufNaFout=ufNaFout;this.zetUF=x=>{UF=x};', ctx);
const lijst = [{ id: 'v3-oversteken', vak: 'verkeer', groep: 3, titel: 'Oversteken' }, { id: 'v5-rechts-gaat-voor', vak: 'verkeer', groep: 5, titel: 'Rechts gaat voor' }, { id: 'v7-dode-hoek', vak: 'verkeer', groep: 7, titel: 'De dode hoek' }, { id: 'r1', vak: 'rekenen', groep: 3, titel: 'Tellen' }];
const kop = { verkeer: { 'v3-oversteken': ['1L2'], 'v5-rechts-gaat-voor': ['2V1'], 'v7-dode-hoek': ['3S1', 'bestaat-niet'] } };
const UF = ctx.ufVerwerk(lijst, kop); ctx.zetUF(UF);
assert.strictEqual(UF.lijst.length, 3, 'alleen films van verkeer');
for (const ld of ['1L2', '2V1', '3S1']) assert.ok(ctx.ufVoorLd(ld), ld + ': film gekoppeld');
assert.ok(!UF.perLd['bestaat-niet'], 'onbekende les valt weg');
assert.strictEqual(ctx.ufVerwerk([], kop), false, 'zonder films: niets tonen');
const q = A.VRAGEN[A.LD['1L2'].items[0]];
assert.strictEqual(ctx.ufNaFout(q, vak), false, '1 fout: nog geen kaartje');
assert.strictEqual(ctx.ufNaFout(q, vak), true, '2 fouten: kaartje');
assert.ok(/<video class="filmvideo"[^>]*poster=/.test(kaarten[kaarten.length - 1].innerHTML) && !/<button/.test(kaarten[kaarten.length - 1].innerHTML), 'kaartje: filmpje meteen als beeld, geen knop');
ctx.R = { soort: 'oef' }; ctx.ufNaFout(q, vak); assert.strictEqual(ctx.ufNaFout(q, vak), false, 'hoogstens 1x per dag per les');
ctx.R = { soort: 'toets' }; assert.strictEqual(ctx.ufNaFout(A.VRAGEN[A.LD['2V1'].items[0]], vak), false, 'nooit in een toets');
assert.ok(/^\{"a":\{"1L2":\d+\}\}$/.test(opslag['opn-films-verkeer']), 'alleen les en dag in localStorage');
const build = fs.readFileSync(path.join(__dirname, '..', 'src', 'build.py'), 'utf8');
assert.ok(['connect-src', 'media-src', 'img-src'].every(s => new RegExp(s + '[^;]*https://media\.op-niveau\.nl').test(build)) && /UF_BASIS = 'https:\/\/media\.op-niveau\.nl\/uitleg\/films\/'/.test(bron), 'films van media.op-niveau.nl, CSP staat dat toe');
console.log('uitlegfilmpjes: koppeling, kaartje na 2 fouten en CSP in orde');
