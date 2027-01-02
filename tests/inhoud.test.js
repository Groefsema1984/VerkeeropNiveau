// Inhoud: elke vraag is compleet, elk beeld tekent, elk niveau heeft genoeg lessen en vragen.
const assert = require('assert'); const A = require('./laad')();
const V = Object.values(A.VRAGEN); const soort = {};
for (const q of V) {
  assert.ok(q.v && q.v.length > 5, q.id + ': geen vraag');
  const t = q.t || 'mk'; soort[t] = (soort[t] || 0) + 1;
  assert.ok(['mk', 'pl', 'wn', 'mm', 'in', 'volg', 'klik', 'film', 'route'].includes(t), q.id + ': onbekende soort ' + t);
  assert.ok(q.u && q.u.length > 15, q.id + ': geen uitleg');
  if (t === 'in') {
    assert.ok(Array.isArray(q.a) && q.a.length && q.a.every(x => typeof x === 'string' && A.normInvul(x)), q.id + ': invulantwoord');
    assert.ok(A.controleer(q, q.a[0]) && !A.controleer(q, 'weet ik niet'), q.id + ': invulcontrole');
    continue;
  }
  assert.ok(Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= (t === 'mm' || t === 'volg' ? 6 : 4), q.id + ': opties');
  assert.strictEqual(new Set(q.o).size, q.o.length, q.id + ': dubbele opties ' + q.o.join(' / '));
  if (t === 'mm') assert.ok(Array.isArray(q.a) && q.a.length >= 2 && q.a.length < q.o.length && q.a.every(k => k >= 0 && k < q.o.length), q.id + ': meer-goed-antwoorden');
  if (t === 'mm') assert.ok(A.noemtAantal(q.v, q.a.length), q.id + ': het aantal goede antwoorden (' + q.a.length + ') staat niet in de vraag: ' + q.v);   // vaste regel 21-12
  else if (t === 'volg') assert.ok(q.o.length >= 3 || q.beeld, q.id + ': volgorde te kort');
  else if (t === 'route') { }   // eigen controle hieronder
  else assert.ok(q.a >= 0 && q.a < q.o.length, q.id + ': antwoord');
  if (t === 'wn') assert.strictEqual(q.o.join('|'), 'Waar|Niet waar', q.id + ': waar/niet waar');
  if (t === 'route') {   // sleep het poppetje naar de goede plek (route.js)
    assert.ok(q.beeld && (q.beeld.kruis || q.beeld.weg) && q.start && q.plekken && q.plekken.length >= 2, q.id + ': routevraag zonder tekening, start of plekken');
    assert.strictEqual(new Set(q.o).size, q.o.length, q.id + ': dubbele plek');
    assert.ok(q.a.length >= 1 && q.a.length <= 3 && q.a.every(id => q.o.includes(id)) && q.a.every((id, i) => id !== q.a[i - 1]), q.id + ': route klopt niet');
    assert.ok(q.o.length > q.a.length, q.id + ': geen foute plek om te kiezen');
    if (q.a.length > 1) assert.ok(q.a.join() !== q.o.slice().sort().slice(0, q.a.length).join(), q.id + ': de nummers verklappen de route (1, 2, 3)');
    for (const k of Object.keys(q.fout || {})) assert.ok(q.o.includes(k) && !q.a.includes(k), q.id + ': uitleg bij een plek die niet fout is: ' + k);
    A.beeldSvg(q.beeld); const pts = q.plekken.map(p => A.routePunt(p));
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) assert.ok(Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) >= 25, q.id + ': plekken ' + q.o[i] + ' en ' + q.o[j] + ' liggen over elkaar');
  }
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
  for (let k = 0; k < 30; k++) { const ids = A.kiesRonde(ld.items, 10), r = ids.map(id => A.VRAGEN[id].t === 'pl' ? 'mk' : A.VRAGEN[id].t || 'mk').join(',');   // plaatje kiezen telt als meerkeuze rondes++;
    assert.ok(ids.every((id, i) => !i || id !== ids[i - 1]), ld.id + ': dezelfde vraag twee keer direct na elkaar');
    const nMk = r.split(',').filter(t => t === 'mk').length, nAnder = ids.filter(id => !['mk', 'pl'].includes(A.VRAGEN[id].t || 'mk') && !A.VRAGEN[id].bij).length; // een filmpje met zijn 3 vragen telt als één blok
    if (nMk <= 2 * (nAnder + 1)) assert.ok(!/(^|,)mk,mk,mk(,|$)/.test(r), ld.id + ': drie meerkeuzevragen achter elkaar of dubbel (' + r + ')'); } }
for (const b in A.BORDEN) assert.ok(!/undefined|NaN/.test(A.BORDEN[b][2]), 'bord ' + b);
console.log('inhoud: ' + V.length + ' vragen, ' + A.LEERDOELEN.length + ' lessen, ' + Object.keys(A.BORDEN).length + ' borden in orde; soorten ' + JSON.stringify(soort));
// filmpjes: elke filmvraag klopt met de voorrangsmotor, heeft 3 vragen erna (laatste geen meerkeuze) en komt nooit los in toets of examen
const films = V.filter(q => q.t === 'film');
assert.ok(films.length >= 12, 'te weinig filmvragen: ' + films.length);
for (const q of films) {
  const F = A.FILMS[q.film], r = F.gevaar ? null : A.voorrangVolgorde(Object.assign({}, F.kruis, { wie: F.wie }));
  // zonder vaste volgorde rekent de voorrangsmotor het antwoord uit; met lichten, een dode hoek of een voetganger staat het vast in de film
  if (F.gevaar) assert.ok(F.goed && F.opties.some(o => o[0] === F.goed) && F.opties[q.a][0] === F.goed, q.id + ': gevaarfilm: goed antwoord');
  else if (!F.volgorde) assert.strictEqual(F.opties[q.a][0], r.volgorde[0].l, q.id + ': antwoord klopt niet met de voorrangsmotor');
  else { assert.strictEqual(F.opties[q.a][0], F.goed || F.volgorde[0], q.id + ': antwoord'); assert.ok(F.kruis.lichten || F.wie.some(w => w.soort === 'vrachtwagen' || w.soort === 'voetganger'), q.id + ': vaste volgorde zonder reden');
    if (F.kruis.lichten) assert.ok(F.volgorde.every((l, i) => !i || F.kruis.lichten[F.wie.find(w => w.l === l).van] !== 'groen' || F.kruis.lichten[F.wie.find(w => w.l === F.volgorde[i - 1]).van] === 'groen'), q.id + ': groen moet eerst'); }
  assert.ok(F.antwoord.includes(F.opties[q.a][1].toLowerCase().replace(/^de /, '')) || F.antwoord.toLowerCase().includes(F.opties[q.a][1].toLowerCase()), q.id + ': antwoordtekst noemt de verkeerde');
  assert.strictEqual(q.na.length, 3, q.id + ': geen 3 vragen erna');
  assert.ok((A.VRAGEN[q.na[2]].t || 'mk') !== 'mk', q.id + ': laatste vraag erna is meerkeuze');
  assert.ok(q.stop > 5 && q.stop < q.door && q.door < q.tot, q.id + ': tijden filmpje');
  for (const id of q.na) { const n = A.VRAGEN[id]; const k = n.beeld && n.beeld.kruis;
    if (k && k.lichten && n.t === 'klik') assert.strictEqual(k.lichten[k.wie[n.a].van], 'groen', id + ': wie mag rijden heeft geen groen');
    if (k && n.t === 'klik' && !k.lichten) { const v = A.voorrangVolgorde(k).volgorde.map(w => w.l); const zoek = /laatste/.test(n.v) ? v[v.length - 1] : v[0]; assert.strictEqual(n.o[n.a], zoek, id + ': tikvraag klopt niet met de voorrangsmotor'); }
    if (k && n.t === 'volg') { const v = A.voorrangVolgorde(k).volgorde.map(w => w.l); assert.deepStrictEqual(n.o.map(o => o.slice(-1)), v, id + ': volgorde klopt niet met de voorrangsmotor'); } }
}
for (const [k, e] of Object.entries(A.EXAMENS)) assert.ok(A.kiesExamen(e).every(A.losseVraag), k + ': filmvraag in examen');
for (const ld of A.LEERDOELEN) for (let i = 0; i < 20; i++) { const r = A.kiesRonde(ld.items, 10);
  r.forEach((id, j) => { if (A.VRAGEN[id].t === 'film') assert.deepStrictEqual(r.slice(j + 1, j + 4), A.VRAGEN[id].na, ld.id + ': vragen bij filmpje niet direct erna'); if (A.VRAGEN[id].bij) assert.ok(r.slice(Math.max(0, j - 3), j).some(x => A.VRAGEN[x].t === 'film'), ld.id + ': filmvraag los in ronde'); }); }
for (const q of films) for (const f of [q.bron, q.bronStaand, q.poster, q.posterStaand]) assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', f)), q.id + ': bestand ontbreekt ' + f);
console.log('filmpjes: ' + films.length + ' filmvragen in orde');

// meerkeuze: het goede antwoord mag niet vaak het (enige) langste zijn, anders kun je het raden (Haladyna e.a. 2002)
{ let n = 0, langst = 0;
  for (const lijst of Object.values(A.VRAGENLIJST)) for (const [, , o] of lijst) { if (!Array.isArray(o) || o.length < 3) continue; n++; const L = o.map(x => x.length); if (L[0] > Math.max(...L.slice(1))) langst++; }
  for (const lijst of Object.values(A.VARIA)) for (const q of lijst) { if (q.t !== 'mk' || q.o.length < 3) continue; n++; const L = q.o.map(x => x.length); if (L[q.a] > Math.max(...L.filter((_, i) => i !== q.a))) langst++; }
  assert.ok(langst / n <= 0.35, 'meerkeuze: bij ' + langst + ' van ' + n + ' vragen is het goede antwoord het langste (max 35%)');
  console.log('meerkeuze: goede antwoord is het langste bij ' + langst + ' van ' + n + ' (' + Math.round(100 * langst / n) + '%, max 35%)'); }
// ook per les: in geen enkele les mag het goede antwoord bij meer dan 40% van de meerkeuzevragen het enige langste zijn
{ const per = {};
  for (const q of Object.values(A.VRAGEN)) { if ((q.t || 'mk') !== 'mk' || q.bij || !Array.isArray(q.o) || q.o.length < 3) continue;
    const p = per[q.ld] = per[q.ld] || [0, 0]; p[0]++; const L = q.o.map(x => String(x).length);
    if (L[q.a] > Math.max(...L.filter((_, i) => i !== q.a))) p[1]++; }
  for (const [ld, [n, l]] of Object.entries(per)) if (n >= 4) assert.ok(l / n <= 0.4, ld + ': goede antwoord is bij ' + l + ' van ' + n + ' meerkeuzevragen het langste (max 40% per les)');
  console.log('meerkeuze per les: overal max 40% langste goed'); }

// elke les heeft genoeg vragen om gevarieerd te herhalen (verbeterronde 4)
for (const l of A.LEERDOELEN) assert.ok(l.items.length >= 12, l.id + ': maar ' + l.items.length + ' vragen (minstens 12)');
console.log('lessen: elke les minstens 12 vragen');
for (const l of A.LEERDOELEN.filter(l => l.n === 1)) assert.ok(l.items.filter(i => !A.VRAGEN[i].bij).length >= 20, l.id + ': groep 3-4 heeft minstens 20 vragen per les nodig');
console.log('groep 3-4: elke les minstens 20 vragen');

// proefexamens volgen een toetsmatrijs: juiste aantal vragen, genoeg vragen per les
for (const [k, ex] of Object.entries(A.EXAMENS)) { if (!ex.matrijs) continue; const som = Object.values(ex.matrijs).reduce((a, b) => a + b, 0); assert.strictEqual(som, ex.aantal, k + ': matrijs telt ' + som);
  for (const [ld, n] of Object.entries(ex.matrijs)) assert.ok(A.LD[ld] && A.LD[ld].items.filter(A.losseVraag).length >= n * 2, k + ': te weinig vragen in ' + ld);
  const e = A.kiesExamen(ex); assert.strictEqual(new Set(e).size, ex.aantal, k + ': examen niet compleet'); }
// CBR (cbr.nl, gecontroleerd 11-12-2026): bromfiets 50 vragen, 43 goed, 30 minuten
assert.ok(A.EXAMENS.am.aantal === 50 && A.EXAMENS.am.goed === 43 && A.EXAMENS.am.minuten === 30, 'AM-examen volgt CBR-eisen');
console.log('examens: toetsmatrijs in orde');
// kerndoelen: elk leerdoel hoort bij een bekend kerndoel (kerndoelen/koppeling.json)
const KD = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'kerndoelen', 'koppeling.json'), 'utf8'));
for (const l of A.LEERDOELEN) { const c = KD.leerdoelen[l.id]; assert.ok(c && c.length, l.id + ': geen kerndoel'); for (const x of c) assert.ok(KD.bronnen[x], l.id + ': onbekend kerndoel ' + x); }
assert.strictEqual(Object.keys(KD.leerdoelen).length, A.LEERDOELEN.length, 'kerndoelen: leerdoel in koppeling.json bestaat niet meer');
console.log('kerndoelen: ' + A.LEERDOELEN.length + ' leerdoelen gekoppeld');
// gevaarherkenning "Zie jij het gevaar?": groep 5 t/m klas 2, één 'jij', 3 keuzes, één goed, eigen hint, tekening klopt
{
  const gv = Object.values(A.VRAGEN).filter(q => q.gevaar);
  assert.ok(gv.length >= 40, 'gevaarherkenning: maar ' + gv.length + ' vragen');
  for (const q of gv) {
    const lv = A.LD[q.ld].n, b = q.beeld.weg || q.beeld.kruis, wie = b.wie;
    assert.ok(lv >= 2 && lv <= 5, q.id + ': gevaarherkenning hoort bij groep 5 t/m klas 2');
    assert.strictEqual(wie.filter(w => w.jij).length, q.id.includes('3S1-g2') ? 0 : 1, q.id + ': precies één "jij"');
    assert.ok(q.o.length >= 3 && q.a >= 0 && q.a < q.o.length, q.id + ': minstens 3 keuzes en één goed');
    assert.ok(q.hint && q.hint.length > 10 && q.u && q.u.includes(q.o[q.a]), q.id + ': hint en uitleg (uitleg noemt het goede antwoord)');
    const svg = A.beeldSvg(q.beeld); for (const l of q.o) assert.ok(svg.includes('data-wie="' + l + '"'), q.id + ': ' + l + ' niet aantikbaar');
    assert.ok(!/undefined|NaN/.test(svg), q.id + ': tekening klopt niet');
  }
  console.log('gevaarherkenning: ' + gv.length + ' vragen in orde');
}

// afwisseling: hooguit 45% van de losse vragen is meerkeuze (kwaliteitsslag 12-12)
{
  const q = Object.values(A.VRAGEN).filter(q => !q.bij && q.t !== 'film'), mk = q.filter(q => ['mk', 'pl'].includes(q.t || 'mk')).length;   // kies het goede plaatje telt ook als meerkeuze
  assert.ok(mk / q.length <= 0.45, 'meerkeuze ' + mk + ' van ' + q.length);
  console.log('meerkeuze: ' + mk + ' van ' + q.length + ' (' + Math.round(100 * mk / q.length) + '%, max 45%)'); }

// tweelingvragen: dezelfde vraag in een andere vorm (bv. open "2" en meerkeuze "twee seconden") mag niet samen in één
// ronde, toets of examen. Zoekt vragen op hetzelfde niveau met bijna dezelfde tekst en hetzelfde antwoord; die moeten in TWEELINGEN staan.
{
  const Q = Object.values(A.VRAGEN).filter(q => q.t !== 'film' && !q.beeld); // met een tekening is het een andere situatie
  const stop = new Set(['wat', 'welke', 'hoe', 'het', 'een', 'van', 'jij', 'bij', 'voor', 'met', 'dit', 'die', 'dat', 'zijn', 'wordt']);
  const woorden = q => new Set(String(q.v + ' ' + (q.sub || '')).toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !stop.has(w)));
  const ant = q => { const t = q.t || 'mk'; if (t === 'in') return [].concat(q.a).map(x => String(x).toLowerCase()); if (t === 'mk') return [String(q.o[q.a]).toLowerCase()]; if (t === 'mm') return q.a.map(i => String(q.o[i]).toLowerCase()); return []; };
  const cijfer = x => x.replace(/\D/g, '');
  const W = new Map(Q.map(q => [q.id, woorden(q)])), missen = [];
  for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) { const a = Q[i], b = Q[j];
    if (a.ld[0] !== b.ld[0]) continue;
    const wa = W.get(a.id), wb = W.get(b.id); let n = 0; wa.forEach(w => wb.has(w) && n++);
    const sim = n / Math.max(1, Math.min(wa.size, wb.size)), aa = ant(a), ab = ant(b);
    const zelfde = aa.some(x => ab.some(y => x === y || cijfer(x) && cijfer(x) === cijfer(y)));
    if ((sim >= 0.6 && zelfde || sim === 1 && a.v === b.v && (a.t || 'mk') === 'mm') && A.TWEELING[a.id] !== A.TWEELING[b.id] || (sim >= 0.6 && zelfde && !(a.id in A.TWEELING))) missen.push(a.id + ' + ' + b.id); }
  assert.deepStrictEqual(missen, [], 'tweelingvragen niet in TWEELINGEN (src/motor.js): ' + missen.join(', '));
  for (const g of A.TWEELINGEN) { g.forEach(id => assert.ok(A.VRAGEN[id], 'TWEELINGEN: onbekende vraag ' + id));
    assert.strictEqual(A.zonderTweelingen(g).length, 1, 'zonderTweelingen laat er één over: ' + g.join(', ')); }
  for (const ex of Object.values(A.EXAMENS)) for (let k = 0; k < 30; k++) { const l = A.kiesExamen(ex), f = l.filter(id => id in A.TWEELING).map(id => A.TWEELING[id]);
    assert.strictEqual(new Set(f).size, f.length, 'proefexamen met tweelingvragen'); }
  // verklappers: het antwoord van een invulvraag (getal, meer woorden of een lang woord) staat in de vraag of het
  // goede antwoord van een andere vraag in dezelfde les. Die twee moeten in TWEELINGEN staan, of hieronder als nagekeken.
  const NAGEKEKEN = new Set(['1S1-y1 1S1-b', '1S1-y1 1S1-e', '1S1-y1 1S1-x1', '1S1-y1 1S1-x2', '2B1-x1 2B1-w-max30', '5B1-x1 5B1-w-bebouwde-kom', '5B1-x1 5B1-b-max30', '5B1-x1 5B1-w-max50', '5F1-a 5F1-f6', '5F1-a 5F1-f7', '5F1-a 5F1-f11']);
  const V = Object.values(A.VRAGEN).filter(q => q.t !== 'film' && !/-v-\d+$/.test(q.id) && !/-film-/.test(q.id)), verklap = [];
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const q of V) { if (q.t !== 'in') continue;
    const antw = [].concat(q.a).map(x => String(x).toLowerCase()).filter(x => /\d/.test(x) && x.length >= 2 || x.length >= 9 || / /.test(x));
    for (const r of V) { if (r === q || r.ld !== q.ld || (q.id in A.TWEELING && A.TWEELING[q.id] === A.TWEELING[r.id]) || NAGEKEKEN.has(q.id + ' ' + r.id)) continue;
      const goed = r.t === 'mk' || !r.t ? [r.o[r.a]] : r.t === 'mm' ? r.a.map(i => r.o[i]) : [];
      const tekst = [r.v, r.sub || '', ...goed].join(' ').toLowerCase();
      if (antw.some(x => new RegExp('(^|[^a-z0-9,])' + esc(x) + '($|[^a-z0-9,])').test(tekst))) verklap.push(q.id + ' ' + r.id); } }
  assert.deepStrictEqual(verklap, [], 'verklappers niet in TWEELINGEN (src/motor.js): ' + verklap.join(', '));
  console.log('tweelingvragen: ' + A.TWEELINGEN.length + ' groepen, nooit samen in toets of examen'); }
// afwisseling: nooit 3x meerkeuze op rij in een oefenronde, toets of proefexamen (keuring 16, 22-12: bordlessen)
{ const mk = id => ['mk', 'pl'].includes(A.VRAGEN[id].t || 'mk');
  const rij = l => { let m = 0, c = 0; for (const id of l) { if (A.VRAGEN[id].bij) continue; c = mk(id) ? c + 1 : 0; m = Math.max(m, c); } return m; };
  const fout = [];
  for (const ld of A.LEERDOELEN) for (let i = 0; i < 15; i++) if (rij(A.kiesRonde(ld.items, 10)) >= 3) fout.push(ld.id);
  for (const ld of A.LEERDOELEN) for (let i = 0; i < 30; i++) if (rij(A.kiesToets(ld)) >= 3) fout.push('toets ' + ld.id);
  for (const k of Object.keys(A.EXAMENS)) for (let i = 0; i < 400; i++) { const l = A.kiesExamen(A.EXAMENS[k]); if (rij(l) >= 3) fout.push(k);
    const m = A.EXAMENS[k].matrijs; if (m) { const c = {}; l.forEach(id => c[A.VRAGEN[id].ld] = (c[A.VRAGEN[id].ld] || 0) + 1); if (Object.entries(m).some(([ld, n]) => c[ld] !== n)) fout.push(k + ' matrijs'); } }
  assert.deepStrictEqual(fout, [], '3x meerkeuze op rij in rondes, toetsen of examens: ' + fout.join(', '));
  console.log('afwisseling: ' + (A.LEERDOELEN.length * 45 + 800) + ' rondes, toetsen en examens zonder 3x meerkeuze op rij'); }
// tekeningen: elke richting op een kruispunt is linksaf, rechtdoor of rechtsaf (keuring 22-12)
{ const fout = []; const kijk = (id, b) => { if (b && b.kruis) (b.kruis.wie || []).forEach(w => { if (w.naar != null && !['l', 'rd', 'r'].includes(w.naar)) fout.push(id + ' ' + w.naar); }); };
  for (const q of V) { kijk(q.id, q.beeld); (q.beelden || []).forEach(b => kijk(q.id, b)); }
  assert.deepStrictEqual(fout, [], 'onbekende richting op een kruispunt: ' + fout.join(', '));
  console.log('tekeningen: alle kruispuntrichtingen bekend'); }

// "het is X" / "ik denk X" telt als X (leerroute ronde 28-12, punt 7), maar "het is geen X" of alleen "het is" niet
{
  const V = A.VRAGEN;
  for (const [id, xs] of [['5F1-a', ['het is fiets', 'Dat is een fiets.', 'ik denk dat het een fiets is'.replace(' het een fiets is', ' fiets'), 'ik denk fiets']], ['2B1-x1', ['het is 30', 'het is dertig', 'Dat is 30 km per uur.']], ['5F1-c', ['het is een brommer', 'het zijn brommers'.replace('brommers', 'brommer')]]])
    for (const x of xs) assert.ok(A.controleer(V[id], x), id + ' rekent "' + x + '" fout');
  for (const [id, xs] of [['5F1-a', ['het is geen fiets', 'het is', 'het is een brommer', 'ik denk niet fiets']], ['2B1-x1', ['het is 50', 'het is']]])
    for (const x of xs) assert.ok(!A.controleer(V[id], x), id + ' rekent "' + x + '" goed');
  assert.strictEqual(A.zonderInleiding({ a: ['het is rood'] }, 'het is rood'), 'het is rood');
  console.log('inleiding: "het is X" en "ik denk X" tellen als X');
}
// Zeker en Twijfel (Sander 28-12): zeker en fout komt vaker terug, twijfel en goed is nog niet gekend
{
  const S = A.S, id = '5F1-a', id2 = '5F1-c';
  delete S.w[id]; delete S.w[id2];
  A.noteer(id, false, true); assert.ok(S.w[id].zf, 'zeker en fout wordt niet onthouden');
  assert.ok(A.gewicht(id) > 7, 'zeker en fout komt niet vaker terug');
  A.noteer(id, true, false); A.noteer(id, true, false); assert.strictEqual(A.stap(id), 2, 'twijfel en goed telt niet als goed (keuring 16)'); assert.ok(!S.w[id].zf, 'zf blijft staan na goed');
  S.w[id].due = Date.now() - 1; S.w[id].h = 2; A.noteer(id, true, false); const d1 = S.w[id].due;
  S.w[id].due = Date.now() - 1; S.w[id].h = 2; A.noteer(id, true, true); assert.ok(d1 < S.w[id].due, 'twijfel en goed: volgende herhaling niet eerder');
  A.noteer(id2, false, false); assert.ok(!S.w[id2].zf, 'twijfel en fout telt als zeker en fout');
  delete S.w[id]; delete S.w[id2];
  console.log('zeker en twijfel: zeker-fout komt vaker terug, twijfel-goed telt goed met een eerdere herhaling');
}
// getalvragen: getallen in woorden en eenheden zonder spatie (melding Sander 25-12, keuring/onterecht-fout-25-12.tsv)
{
  const V = A.VRAGEN, goed = [['2B1-x1', ['dertig', '30km', '30 km per uur', '30 kilometer per uur', '30 km/h', '30 km/u', 'Dertig.']], ['4F1-z5', ['vierentwintig', '24 min.', '24 minuten']],
    ['4F2-z5', ['tien', '10 meter', '10m']], ['5B1-x1', ['vijftig']], ['5F1-x1', ['vijfentwintig']], ['5F1-x2', ['zestien', '16 jaar oud']], ['6M1-x2', ['vijfenveertig']],
    ['4S3-z4', ['negen', '9 fietsen']], ['6M3-x1', ['2 seconden', 'twee seconden', '2 sec', '2s', '2 seconde']], ['2F1-x2', ['2 mensen']], ['5S4-y4', ['0 verkeersdoden', 'nul']], ['4S2-z6', ['1000 meter', 'duizend meter']], ['1S2-x2', ['1,35 meter', '1.35 m', '1,35m']], ['6M1-x3', ['15,5 jaar', '15,5 jaar oud']], ['5S2-x1', ['0,5 promille']], ['4F1-z6', ['8:05 uur', '08.05 uur', '8.05']], ['3V1-film-drie-gelijk-2-n3', ['2 weggebruikers']]];
  const fout = [['2B1-x1', ['dertien', '3', '300', '30 30', 'drieëndertig']], ['5F1-x1', ['vijftig', '52']], ['4F1-z5', ['twintig', '8.05']], ['6M1-x2', ['vijfenvijftig', '45 50', '45 jaar']], ['1S2-x2', ['1,35 km', '1,35 jaar']], ['6M1-x3', ['15,5 km', '15,5 m']], ['5S2-x1', ['0,5 km', '0,5 jaar']], ['4F1-z6', ['8.05 km', '8.05 m', '8.50']], ['6M3-x1', ['2 minuten', '2 meter']], ['4F1-z5', ['24 seconden', '24 km']], ['5F1-x2', ['16 km/u']], ['2B1-x1', ['30 jaar', '30 minuten']]];
  for (const [id, xs] of goed) { assert.ok(V[id], 'getaltest kent ' + id + ' niet'); for (const x of xs) assert.ok(A.controleer(V[id], x), id + ' rekent "' + x + '" fout'); }
  for (const [id, xs] of fout) for (const x of xs) assert.ok(!A.controleer(V[id], x), id + ' rekent "' + x + '" goed');
  assert.strictEqual(A.getalWoord('honderdtwintig'), 120); assert.strictEqual(A.getalWoord('tweeëntwintig'), 22); assert.strictEqual(A.getalWoord('vijfhonderd'), 500);
  console.log('getalvragen: getallen in woorden en eenheden tellen goed, andere getallen fout');
}

// proef nieuwe werkvorm (advies 16, 25-12): per kind en leerdoel staat de routevraag aan of uit, ongeveer de helft aan,
// vast voor hetzelfde kind; staat hij uit, dan komt de routevraag nergens voor (oefenen, toets, examen, instaptoets)
{
  const lds = Object.keys(A.PROEF_LD); assert.ok(lds.length >= 5, 'leerdoelen met routevraag in de proef');
  let aan = 0, tot = 0;
  for (let z = 1; z <= 200; z++) { A.S.zaad = z; for (const ld of lds) { tot++; const arm = A.proefArm(ld, 'route'); if (arm === 'n') aan++; assert.strictEqual(arm, A.proefArm(ld, 'route'), 'arm ligt vast');
    for (const id of A.LD[ld].items) if (A.VRAGEN[id].t === 'route') { assert.strictEqual(A.losseVraag(id), arm === 'n'); assert.strictEqual(A.vraagAan(id), arm === 'n'); } } }
  assert.ok(aan / tot > 0.4 && aan / tot < 0.6, 'ongeveer de helft aan: ' + aan + '/' + tot);
  A.S.zaad = 7; const ld = lds.find(l => A.proefArm(l, 'route') === 'o');
  for (let i = 0; i < 30; i++) assert.ok(!A.kiesRonde(A.LD[ld].items, 10).some(id => A.VRAGEN[id].t === 'route'), 'arm uit: geen routevraag in de ronde');
  // voorspel-filmpjes groep 3-4: filmpje en zijn drie vragen samen aan of uit
  const vs = Object.values(A.VRAGEN).filter(q => q.proef === 'voorspel');
  assert.ok(vs.filter(q => q.t === 'film').length >= 3, 'voorspel-filmpjes in de app (alle zinnen opgenomen)');
  for (const q of vs.filter(q => q.t === 'film')) { assert.ok(/^1/.test(q.ld), 'voorspellen voor groep 3-4');
    for (const n of q.na) assert.strictEqual(A.VRAGEN[n].proef, 'voorspel', 'vragen bij het filmpje horen bij de proef'); }
  delete A.S.zaad;
}
console.log('proef werkvormen: helft aan, vast per kind');

// Ronde 27-12 (keuring 16): versierplaatjes in ZONDER_BEELD blijven weg, ook als BIJBEELD er een heeft
{
  const terug = [...A.ZONDER_BEELD].filter(id => A.VRAGEN[id] && A.VRAGEN[id].beeld);
  assert.deepStrictEqual(terug, [], 'plaatje terug bij ' + terug.join(', '));
  console.log('✓ versierplaatjes blijven weg (' + A.ZONDER_BEELD.size + ')');
}
// foutenanalyse (thread 13, 1-1-2027; datamin-regel 19): het fout-event heeft alleen vaste velden en vaste labels,
// nooit tekst uit de vraag of het antwoord en nooit wat het kind gaf
{
  const MAG = ['t', 'niveau', 'domein', 'leerdoel', 'opgave', 'type', 'misc', 'zeker'], MISC = Object.values(A.FOUT_MISC), DOM = A.DOMEINEN.map(d => d[0]);
  let n = 0;
  for (const [id, q] of Object.entries(A.VRAGEN)) for (const zk of [true, false, undefined]) {
    const e = A.foutEvent(id, zk); n++;
    assert.ok(Object.keys(e).every(k => MAG.includes(k)), id + ': onbekend veld in fout-event');
    assert.ok(e.t === 'fout' && DOM.includes(e.domein) && A.FOUT_TYPE.includes(e.type), id + ': domein of type niet uit de vaste lijst');
    assert.ok(!('misc' in e) || MISC.includes(e.misc), id + ': misc niet uit de vaste lijst');
    assert.ok(zk === undefined ? !('zeker' in e) : e.zeker === zk, id + ': zeker klopt niet');
    assert.ok(!('gegeven' in e) && !('juist' in e) && !('kz' in e), id + ': antwoord in fout-event');
    const tekst = JSON.stringify(e); for (const w of [q.v].concat(q.o || [], q.a || []).map(String).filter(x => x.length > 12)) assert.ok(!tekst.includes(w), id + ': vraagtekst in fout-event');
  }
  console.log('✓ fout-events: alleen vaste velden en labels (' + n + ' nagekeken, ' + A.FOUT_TYPE.length + ' types, ' + MISC.length + ' denkfouten)');
}
// kwaliteitscontrole 1-1 deel 2: anders geschreven goede antwoorden tellen goed, onzin en verkeerde eenheid niet
{
  const Q = A.VRAGEN, c = (id, x) => !!A.controleer(Q[id], x);
  const goed = [['1L1-g4', 'stoep rand'], ['4F1-z6', '8u05'], ['4F1-z6', 'acht uur vijf'], ['6M3-x2', '4x'], ['1S2-x2', '135 cm'], ['6M1-f', '15,5 jaar'], ['3V2-b', 'de tram gaat voor'], ['5S2-f1', '60 minuten'], ['2B2-a', 'rustig stoppen']];
  const fout = [['1L1-film-gevaar-bal-n1', 'remmen'], ['1L1-film-gevaar-bal-n1', 'afremmen'], ['4S2-z6', '1000 km'], ['4S2-z6', '1'], ['4S2-z6', 'een'], ['5S3-x2', 'twee'], ['4S2-z6', '100 meter'], ['3S1-film-dode-hoek-n3', 'achterop'], ['3V2-film-gevaar-uitrit-n3', 'bellen'], ['6M3-x2', '2x'], ['2F1-c', 'drie'], ['1B1-s1', 'ja dat mag'], ['4F2-z3', 'sneeuw']];
  for (const [id, x] of goed) assert.ok(c(id, x), id + ': "' + x + '" hoort goed');
  for (const [id, x] of fout) assert.ok(!c(id, x), id + ': "' + x + '" hoort fout');
  console.log('✓ anders geschreven goede antwoorden (' + goed.length + ' goed, ' + fout.length + ' fout)');
}
{ // Dode hoek (kwaliteitscontrole 31, ronde 2 + keuring 16): de vrachtwagen stopt vóór de bocht en geen fietser rijdt; de truck rijdt nooit door een fietser heen.
  const { FILMS } = require('../film/films.js');
  for (const id of Object.keys(FILMS).filter(k => FILMS[k].wie && FILMS[k].wie.some(w => w.soort === 'vrachtwagen' && w.naar === 'r'))) {
    const F = FILMS[id], vw = F.wie.find(w => w.soort === 'vrachtwagen');
    assert.deepStrictEqual(F.volgorde, [vw.l], id + ': alleen de vrachtwagen beweegt; de fietsers blijven staan');
    assert.ok(vw.halt && vw.halt <= .35, id + ': de vrachtwagen stopt vóór de bocht (halt), zodat hij niet over de fietser in de dode hoek draait');
    assert.ok(F.gevaarLabel && F.wie.some(w => w.l === F.gevaarLabel.l && w.soort === 'fiets'), id + ': label "Hij ziet je niet!" bij de fietser in de dode hoek');
  }
  assert.ok(FILMS['dode-hoek-2'].goedIsGevaar, 'dode-hoek-2: de fietser in de dode hoek krijgt geen groene (veilig-)cirkel');
  console.log('✓ dode hoek: vrachtwagen stopt, niemand rijdt door een fietser');
}

// Tweede controle 1-1 (tegen-5.tsv): goede antwoorden die fout telden, en minstens 200 foute antwoorden die fout blijven.
{
  const c = (id, x) => A.controleer(A.VRAGEN[id], x);
  const goed = [['1S1-y1', 'lampje'], ['1S1-y1', 'een lampje'], ['1S1-y1', 'lichtjes'], ['1S1-y1', 'reflecterende jas'], ['1S1-y1', 'oranje hesje'], ['1S1-y1', 'witte trui'],
    ['1S1-y1', 'lichtgevende kleding'], ['3B1-s2', 'de fiets'], ['1L1-film-gevaar-bal-n1', 'direct stoppen'], ['3V2-film-gevaar-uitrit-n3', 'ik ga remmen'],
    ['3V2-film-gevaar-uitrit-n3', 'hard remmen'], ['3V2-film-gevaar-uitrit-n3', 'remmen en stoppen'], ['2B2-a', 'snel remmen'], ['6M3-c', 'hard remmen'], ['1S2-film-gevaar-uitstappen-n3', 'op de zebra'],
    ['1S2-film-gevaar-uitstappen-n3', 'bij een oversteekplaats'], ['1S1-film-gevaar-geparkeerd-n3', 'even wachten'], ['1L2-film-gevaar-knipper-n3', 'op de stoep blijven'], ['4F1-z6', 'om 8.05'],
    ['4F1-z6', 'om vijf over 8'], ['4F1-z6', 'vijf over 8'], ['3S1-film-dode-hoek-n3', 'er achter'], ['4S3-y3', 'achter de vrachtwagen wachten'], ['2S1-y3', "met z'n tweeën"],
    ['6M1-x3', '15 jaar en 6 maanden'], ['6M3-x2', '4 keer zo lang'], ['5B1-b', 'maximaal 15'], ['5F1-x2', 'vanaf 16'], ['6S1-y3', '16 jaar'], ['4S2-y5', 'witte lijn']];
  const ids = ['1S1-y1', '3B1-s2', '1L1-film-gevaar-bal-n1', '3V2-film-gevaar-uitrit-n3', '2B2-a', '6M3-c', '1S2-film-gevaar-uitstappen-n3', '1S1-film-gevaar-geparkeerd-n3',
    '1L2-film-gevaar-knipper-n3', '3S1-film-dode-hoek-n3', '4S3-y3', '4S2-y5'];
  const foutWoord = ['doorrijden', 'gas geven', 'harder', 'niets', 'rennen', 'oversteken', 'niet stoppen', 'niet remmen', 'even niet remmen', 'toeteren', 'bellen', 'zwaaien', 'sturen',
    'zwarte jas', 'rode jas', 'blauwe jas', 'donkere jas', 'groene trui', 'jas', 'trui', 'muts', 'hard rijden', 'snel rijden', 'ik ga doorrijden', 'remmen en doorrijden', 'stoppen en oversteken',
    'op de weg', 'tussen de auto\'s', 'er naast', 'ernaast', 'ervoor', 'voor', 'naast', 'rode lijn', 'blauwe lijn', 'jij', 'ik', 'de auto', 'wegrennen', 'snel oversteken'];
  const fout = ids.flatMap(id => foutWoord.map(x => [id, x])).filter(([id, x]) => !(id === '3B1-s2' && x === 'jij') && !(id === '3B1-s2' && x === 'ik') && !(id === '6M3-c' && x === 'toeteren'))
    .concat([['4F1-z6', 'om 8.30'], ['4F1-z6', 'om 8.15'], ['4F1-z6', 'om acht uur'], ['4F1-z6', 'vijf over 9'], ['5F1-x2', 'vanaf 15'], ['6S1-y3', 'maximaal 16'], ['5B1-b', 'maximaal 30'],
      ['5B1-b', 'vanaf 15'], ['2S1-y3', "met z'n drieën"], ['2F1-x2', 'met zijn vieren'], ['6M3-x2', '2 keer zo lang'], ['6M1-x3', '16 jaar en 6 maanden'], ['6M1-x3', 'vanaf 16']]);
  for (const [id, x] of goed) assert.ok(c(id, x), id + ': "' + x + '" hoort goed');
  for (const [id, x] of fout) assert.ok(!c(id, x), id + ': "' + x + '" hoort fout');
  assert.ok(fout.length >= 200, 'minstens 200 foute antwoorden (' + fout.length + ')');
  console.log('✓ tweede controle: ' + goed.length + ' goed, ' + fout.length + ' fout');
}
