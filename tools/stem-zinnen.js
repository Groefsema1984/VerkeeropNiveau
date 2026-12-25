// Lijst van alle zinnen die de voorleesknop van Verkeer naar de stem Aoede kan sturen (implementatievoorstel punt 7).
// Het nachtelijk inlezen (Rekenen: tools/stem-inlezen.mjs) haalt deze lijst op via https://verkeeropniveau.nl/stem-zinnen.json
// en leest de zinnen in binnen de daglimiet, laagste niveau eerst. Alleen tekst uit de app, niets over kinderen.
//   node tools/stem-zinnen.js          -> schrijft stem-zinnen.json
//   node tools/stem-zinnen.js --check  -> faalt als stem-zinnen.json niet bij de vragen past (in npm test)
const fs = require('fs'), path = require('path');
const A = require('../tests/laad.js')();
const SOORT = { mk: '', wn: 'Waar of niet waar?', mm: 'Er zijn meer goede antwoorden. Kies ze allemaal.', in: 'Typ het antwoord.', volg: 'Tik ze aan in de goede volgorde.', klik: 'Tik in de tekening.' };
const zinnen = t => String(t).replace(/([.!?])\s+/g, '$1\n').split('\n').map(z => z.replace(/\s+/g, ' ').trim()).filter(z => z && z.length <= 300 && /[A-Za-zÀ-ÿ0-9]/.test(z));
const tel = new Map();
const voeg = (t, niv) => zinnen(A.uitspraak(t)).forEach(z => { const o = tel.get(z); if (o) { o.n++; o.niv = Math.min(o.niv, niv); } else tel.set(z, { n: 1, niv }); });
const nivVan = ld => (A.LD[ld] && A.LD[ld].n) || 6;
for (const q of Object.values(A.VRAGEN)) {
  if (q.t === 'film') continue;   // filmpjes hebben eigen opgenomen stem
  const t = q.t || 'mk', niv = nivVan(q.ld);
  voeg([q.v, q.sub || '', A.soortZin(q, t)].filter(Boolean).map(A.zinEind).join(' '), niv);
  // keuzes worden met ". " aan elkaar voorgelezen; de laatste keuze heeft geen punt. De app schudt, dus beide vormen.
  if (t !== 'in' && t !== 'klik' && t !== 'route') for (const o of q.o || []) if (!/^(bord|beeld):/.test(String(o))) { voeg(o, niv); voeg(o + '.', niv); }
  if (q.u) voeg(q.u, niv);   // dyslexiemodus leest ook de uitleg voor
}
for (const ld of A.LEERDOELEN) voeg((ld.les || []).join(' '), ld.n);
for (const z of ['Goed zo!', 'Goed zo! Nu klopt het.', 'Niet goed.', 'Probeer het nog een keer.', 'Welkom!']) voeg(z, 1);
const lijst = [...tel].map(([z, o]) => ({ z, niv: o.niv, n: o.n })).sort((a, b) => a.niv - b.niv || b.n - a.n || (a.z < b.z ? -1 : 1));
const uit = JSON.stringify({ vak: 'Verkeer', taal: 'nl', zinnen: lijst }) + '\n';
const pad = path.join(__dirname, '..', 'stem-zinnen.json');
// Uitspraakcontrole: deze tekens of afkortingen spreekt de stem verkeerd uit. Vang ze in uitspraak() (src/motor.js).
const LASTIG = /…|\bkm\b|\bAM\b|\bWA\b|\b112\b|\b0900|×|\bNIET\b|\b\d{1,2}\.\d\d\b|\(\w+\)\w|\d [:=] \d/;
const fout = lijst.filter(x => LASTIG.test(x.z));
if (fout.length) { console.error('Uitspraak: ' + fout.length + ' zinnen met tekens die de stem verkeerd zegt:\n' + fout.slice(0, 10).map(x => '  ' + x.z).join('\n')); process.exit(1); }
if (process.argv.includes('--check')) {
  if (!fs.existsSync(pad) || fs.readFileSync(pad, 'utf8') !== uit) { console.error('stem-zinnen.json is niet bijgewerkt: draai node tools/stem-zinnen.js'); process.exit(1); }
  console.log('stem-zinnen: ' + lijst.length + ' zinnen, ' + lijst.reduce((s, x) => s + x.z.length, 0) + ' tekens, lijst bijgewerkt');
} else { fs.writeFileSync(pad, uit); console.log('stem-zinnen.json: ' + lijst.length + ' zinnen, ' + lijst.reduce((s, x) => s + x.z.length, 0) + ' tekens'); }
