// Verkeer op Niveau © 2026 Op Niveau. Maakt DEKKING.md: per niveau de kerndoelen, de leerdoelen per domein, en per leerdoel
// het aantal vragen per vraagsoort. Gebruik: node tools/dekking.js
const fs = require('fs'), path = require('path'); const A = require('../tests/laad')();
const SOORT = { mk: 'meerkeuze', pl: 'kies het goede plaatje', film: 'filmpje', wn: 'waar/niet waar', mm: 'meer goed', in: 'invullen', volg: 'volgorde', klik: 'aantikken', route: 'sleep naar de goede plek' };
const V = Object.values(A.VRAGEN), DUN = 8;
const perLd = id => { const t = {}; for (const q of V.filter(q => q.ld === id)) { const s = q.t || 'mk'; t[s] = (t[s] || 0) + 1; } return t; };
const som = t => Object.values(t).reduce((a, b) => a + b, 0);
const tot = {}; V.forEach(q => { const s = q.t || 'mk'; tot[s] = (tot[s] || 0) + 1; });
let o = `# Dekking: kerndoelen, leerdoelen en vragen\n\nAutomatisch gemaakt met \`node tools/dekking.js\`. **${A.LEERDOELEN.length} leerdoelen (lessen)**, **${V.length} vragen**: ${Object.entries(tot).sort((a, b) => b[1] - a[1]).map(([s, n]) => `${SOORT[s]} ${n}`).join(', ')}. Meerkeuze is ${Math.round(100 * (tot.mk || 0) / V.length)}% van alle vragen.\n\n`;
o += `Bronnen staan bovenaan \`src/inhoud.js\` (kerndoelen PO en VO, VVN-verkeersexamen, CBR-theorie AM, RVV 1990).\n\n`;
o += `## Niveaus\n\n| Niveau | Voor | Kerndoelen en examens | ${A.DOMEINEN.map(d => d[1]).join(' | ')} | Vragen |\n|---|---|---|${A.DOMEINEN.map(() => '---|').join('')}---|\n`;
for (const N of A.NIVEAUS) { const lds = A.LEERDOELEN.filter(l => l.n === N.nr);
  o += `| ${N.nr} | ${N.naam} | ${N.kd} | ${A.DOMEINEN.map(d => lds.filter(l => l.d === d[0]).length || '').join(' | ')} | ${lds.reduce((a, l) => a + som(perLd(l.id)), 0)} |\n`; }
const dun = A.LEERDOELEN.filter(l => som(perLd(l.id)) < DUN);
o += `\n## Dunne lessen\n\nLessen met minder dan ${DUN} vragen: **${dun.length}**.${dun.length ? '\n\n' + dun.map(l => `- ${l.id} ${l.naam} (${som(perLd(l.id))})`).join('\n') : ''}\n`;
for (const N of A.NIVEAUS) {
  o += `\n## Niveau ${N.nr} · ${N.naam} · ${N.titel}\n\n${N.sub}.\n\n| Les | Domein | Vragen | Soorten |\n|---|---|---|---|\n`;
  for (const l of A.LEERDOELEN.filter(l => l.n === N.nr)) { const t = perLd(l.id);
    o += `| ${l.naam} | ${A.DOMEINEN.find(d => d[0] === l.d)[1]} | ${som(t)} | ${Object.entries(t).map(([s, n]) => `${SOORT[s]} ${n}`).join(', ')} |\n`; }
}
fs.writeFileSync(path.join(__dirname, '..', 'DEKKING.md'), o); console.log('DEKKING.md:', A.LEERDOELEN.length, 'lessen,', V.length, 'vragen,', dun.length, 'dun');
