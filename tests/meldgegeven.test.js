// Getypt antwoord bij een melding (Sander 25-12-2026; keuring 16 MG-01 t/m MG-14, privacy 19): een witte lijst, dezelfde
// regel als meldGegeven op de server (_shared/regels.js in Rekenen). De invoerset van ronde 3 (tools/meldwoorden/invoer-r4.tsv)
// letterlijk: elke "weg" blijft weg, elke "door" komt door. Met een getypt antwoord gaat alleen een losse melding zonder
// koppeling; het gekoppelde meldevent slaan we dan over (MG-07).
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(root + '/src/kwaliteit.js', 'utf8');
const stuk = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('niet gevonden: ' + a); return src.slice(i, j) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const lijstTekst = fs.readFileSync(root + '/meldwoorden.txt', 'utf8');
ok(lijstTekst.startsWith('#meldwoorden 2 verkeer\n#blok\n') && lijstTekst.length < 600e3, 'meldwoorden.txt staat in de app (witte lijst van Verkeer)');
const verstuurd = [], events = []; let haalOk = true;
const ctx = { console, S: null, GEZIN_APP: 'verkeer', gezinEvent: e => events.push(e), bewaar() {},
  fetch: async (u, o) => { if (u === 'meldwoorden.txt') { if (!haalOk) throw new Error('offline'); return { ok: true, text: async () => lijstTekst } } verstuurd.push(JSON.parse(o.body)); return { ok: true } } };
vm.createContext(ctx);
vm.runInContext(stuk('function meldAnoniem(m, gegeven, gekoppeld)', 'function meldKnop(q)') + '\nthis.meldGegeven=meldGegeven;this.meldLijstUitTekst=meldLijstUitTekst;this.meldVerstuur=meldVerstuur;this.reset=()=>{MELD_LIJST=null};', ctx);
const W = ctx.meldLijstUitTekst(lijstTekst);
const invoer = fs.readFileSync(root + '/tools/meldwoorden/invoer-r4.tsv', 'utf8').split('\n').filter(r => r && r[0] !== '#').map(r => r.split('\t'))
  .filter(([vak]) => vak === 'alle' || vak === 'verkeer').map(([vak, g, v]) => [JSON.parse(g), v]);
const mis = invoer.filter(([g, v]) => (ctx.meldGegeven(g, '', '', W, false) !== null) !== (v === 'door'));
ok(invoer.filter(x => x[1] === 'weg').length >= 250 && !mis.length, `invoerset ronde 3: ${invoer.length} waarden (mis: ${mis.map(x => JSON.stringify(x[0]) + '=' + x[1]).join(', ') || 'geen'})`);
const e = { t: 'melding', vc: 'vq:z2', ld: 'z2', reden: 'meer', vraag: 'Wat moet er voor en achter op je fiets aan?' };
const wacht = () => new Promise(r => setTimeout(r, 20));
(async () => {
  ctx.meldVerstuur(Object.assign({}, e), 'Lampjes aan'); await wacht();
  ok(verstuurd.length === 1 && verstuurd[0].gegeven === 'lampjes aan' && !('kg' in verstuurd[0]), 'zonder koppeling: getypt antwoord gaat mee (zonder vlag kg)');
  verstuurd.length = 0; ctx.meldVerstuur(Object.assign({}, e), 'ik ben emma'); await wacht();
  ok(verstuurd.length === 1 && !('gegeven' in verstuurd[0]), 'zonder koppeling: "ik ben emma" gaat nooit mee, de melding wel');
  verstuurd.length = 0; ctx.meldVerstuur(Object.assign({}, e, { reden: 'taal' }), 'lampje'); await wacht();
  ok(verstuurd.length === 1 && !('gegeven' in verstuurd[0]), 'andere reden: geen getypt antwoord');
  verstuurd.length = 0; vm.runInContext('S={gezin:"g1"}', ctx);
  ctx.meldVerstuur(Object.assign({}, e), 'lampjes aan'); await wacht();
  ok(events.length === 0 && verstuurd.length === 1 && verstuurd[0].gegeven === 'lampjes aan' && verstuurd[0].kg === 1 && !('gezin' in verstuurd[0]), 'met koppeling: alleen de losse melding zonder koppeling (met vlag kg, zonder welk kind), geen gekoppeld meldevent');
  verstuurd.length = 0; ctx.meldVerstuur(Object.assign({}, e), 'insta emma'); await wacht();
  ok(events.length === 1 && !('gegeven' in events[0]) && verstuurd.length === 0, 'met koppeling: zonder bruikbaar getypt antwoord gewoon het gekoppelde meldevent');
  events.length = 0; ctx.reset(); haalOk = false; ctx.meldVerstuur(Object.assign({}, e), 'lampje'); await wacht();
  ok(events.length === 1 && verstuurd.length === 0, 'woordenlijst niet te laden: de melding gaat wel, het getypte antwoord niet');
  console.log(fouten ? fouten + ' fout(en)' : 'Getypt antwoord bij melding: witte lijst, nooit een naam of contactgegeven');
  process.exit(fouten ? 1 : 0);
})();
