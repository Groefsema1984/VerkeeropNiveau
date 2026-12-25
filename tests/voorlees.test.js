// Voorleestest (VOORLEZEN-STANDAARD, thread 16): wat de voorleesknop bij elke vraag naar de stem Aoede stuurt.
// Verkeer leest niet uit de pagina maar bouwt de tekst uit de vraag: vraag, hulptekst, soortuitleg en keuzes (geen borden).
// Eisen: geen emoji (plaatjes worden niet voorgelezen), geen bordcodes, geen lege tekst, hooguit 300 tekens (grens stemserver),
// en geen woorden aan elkaar geplakt (zin die zonder spatie op de volgende begint).
const assert = require('assert'); const A = require('./laad.js')();
const SOORT = { mk: '', wn: 'Waar of niet waar?', mm: 'Er zijn meer goede antwoorden. Kies ze allemaal.', in: 'Typ het antwoord.', volg: 'Tik ze aan in de goede volgorde.', klik: 'Tik in de tekening.', route: '' };
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u;
let n = 0, max = 0; const fout = [];
for (const q of Object.values(A.VRAGEN)) {
  if (q.t === 'film') continue;   // filmpjes hebben eigen opgenomen stem
  const t = q.t || 'mk';
  const tekst = (q.v + ' ' + (q.sub || '') + ' ' + (SOORT[t] || '') + ' ' + (t === 'in' || t === 'klik' || t === 'route' ? '' : (q.o || []).map(o => /^(bord|beeld):/.test(o) ? '' : o).join('. '))).replace(/\s+/g, ' ').trim();
  n++; max = Math.max(max, tekst.length);
  if (!tekst) fout.push(q.id + ': lege tekst');
  if (EMOJI.test(tekst)) fout.push(q.id + ': emoji wordt voorgelezen');
  if (/bord:|beeld:/.test(tekst)) fout.push(q.id + ': bordcode wordt voorgelezen');
  if (tekst.length > 300) fout.push(q.id + ': ' + tekst.length + ' tekens (max 300)');
  if (/[a-z][.?!][A-Z]/.test(tekst)) fout.push(q.id + ': woorden aan elkaar: ' + tekst.match(/\S*[a-z][.?!][A-Z]\S*/)[0]);
}
assert.deepStrictEqual(fout, [], fout.join('\n'));
console.log('voorlezen: ' + n + ' vragen in orde, langste ' + max + ' tekens');
