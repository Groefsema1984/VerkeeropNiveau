// Op Niveau © 2026. Houdbaarheidsdatum per vraag (rapport grote ronde 22-12, norm A.2): regels en actualiteit veranderen
// (bijvoorbeeld de helmplicht op e-bikes vanaf 2027). Zet bij zo'n vraag of leerdoel een datum waarop hij opnieuw moet
// worden nagekeken. Schrijfwijze, in de inhoud of als commentaar op dezelfde regel of de regel erboven:
//     houdbaar:'2027-09-01'            (veld van een leerdoel of vraag)
//     // @houdbaar 2027-09-01 helmplicht e-bike   (commentaar, met een korte reden)
// Dit script zoekt alle datums in src/. Verlopen = fout (CI en de weekmonitor melden het), binnen 60 dagen = waarschuwing.
// In alle vakken hetzelfde. Draai: node tools/houdbaarcheck.js [--dagen 60] [--lijst] [--vandaag 2027-01-01]
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'src'), args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d };
const vandaag = new Date(opt('--vandaag', new Date().toISOString().slice(0, 10)) + 'T00:00:00Z'), DAGEN = +opt('--dagen', 60);
const RE = /houdbaar\s*:\s*['"](\d{4}-\d{2}-\d{2})['"]|@houdbaar\s+(\d{4}-\d{2}-\d{2})\s*([^\n*]*)/g;
const vond = [];
(function loop(d) { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
  if (f.isDirectory()) loop(p); else if (/\.(js|json|html|txt)$/.test(f.name)) fs.readFileSync(p, 'utf8').split('\n').forEach((r, i) => {
    for (const m of r.matchAll(RE)) { const dat = m[1] || m[2], t = new Date(dat + 'T00:00:00Z');
      if (isNaN(t)) { vond.push({ b: path.relative(root, p), r: i + 1, dat, fout: 'ongeldige datum' }); continue }
      vond.push({ b: path.relative(root, p), r: i + 1, dat, dagen: Math.round((t - vandaag) / 864e5), reden: (m[3] || '').trim() }) } }) } })(src);
const verlopen = vond.filter(x => x.fout || x.dagen < 0), bijna = vond.filter(x => !x.fout && x.dagen >= 0 && x.dagen <= DAGEN);
console.log(`houdbaarcheck: ${vond.length} vragen of leerdoelen met een houdbaarheidsdatum; ${verlopen.length} verlopen, ${bijna.length} binnen ${DAGEN} dagen`);
const regel = x => `  ${x.b}:${x.r}  ${x.dat}${x.fout ? ' (' + x.fout + ')' : x.dagen < 0 ? ` (${-x.dagen} dagen verlopen)` : ` (over ${x.dagen} dagen)`}${x.reden ? ' · ' + x.reden : ''}`;
(args.includes('--lijst') ? vond : verlopen.concat(bijna)).forEach(x => console.log(regel(x)));
if (verlopen.length) { console.log(`✗ ${verlopen.length} verlopen: kijk de vraag na (klopt de regel nog?), pas hem aan en zet een nieuwe datum, of haal hem weg.`); process.exit(1) }
console.log('✓ geen verlopen houdbaarheidsdatum');
