/* ===== Motor: vragen opbouwen, voortgang, beheersing en slim herhalen ===== */
// ---------- alle vragen klaarzetten ----------
const VRAGEN = {}; // id -> vraag
// Vaste regel Sander (21-12): bij meer goede antwoorden staat het aantal in de vraag en kies je er precies zoveel (niet meer).
const AANTAL_WOORD = ['nul', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien'];
function noemtAantal(v, n) { return new RegExp('(tik|kies|klik)[^.?!]*?(^|[^0-9a-zà-ÿ])(' + n + '|' + AANTAL_WOORD[n] + ')([^0-9a-zà-ÿ]|$)').test(String(v).toLowerCase()); }
function mmVraag(q) {
  const n = q.a.length, w = AANTAL_WOORD[n] || String(n);
  if (noemtAantal(q.v, n)) return q.v;
  const v = String(q.v).replace(/\s*Kies (alles wat klopt|ze allemaal)\.\s*$/, '');
  return v + ' Kies er ' + w + '.';
}
const LD = {};     // id -> leerdoel (met .items = vraag-id's)
function hashTekst(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
// Ronde 27-12 (keuring 16): op sommige borden staat een woord ("fietspad", "STOP"). Dan verklapt dat woord het antwoord,
// tenzij de foute keuzes over hetzelfde gaan. BORD_LIJKT = vaste foute borden; BORD_DOEN = vraag wat je moet doen.
const BORD_LIJKT = { 'onverplicht-fietspad': ['fietspad', 'fiets-bromfietspad'], stop: ['voorrang-geven', 'stopverbod'] };
const BORD_W = { 'onverplicht-fietspad': 'Welk bord betekent: hier mag je fietsen, maar het hoeft niet?' };
const BORD_DOEN = {
  stop: ['Wat moet je doen bij dit bord?', ['Helemaal stoppen en dan voorrang verlenen', 'Alleen stoppen als er iemand aankomt', 'Even stoppen en dan als eerste doorrijden'],
    'Bij dit bord stop je altijd helemaal, ook als er niemand aankomt. Daarna laat je het verkeer op de andere weg voorgaan.'],
};
function bordVragen(ld) {
  const uit = [], lijst = ld.borden || [];
  for (const b of lijst) {
    const rnd = zaadRnd(hashTekst(ld.id + b));
    const [naam, soort] = BORDEN[b];
    const zelfde = lijst.filter(x => x !== b && BORDEN[x][1] === soort), rest = Object.keys(BORDEN).filter(x => x !== b && !zelfde.includes(x) && BORDEN[x][0] !== naam);
    const pak = (pool, n) => { pool = pool.slice(); const u = []; while (u.length < n && pool.length) u.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return u; };
    let fout = BORD_LIJKT[b] ? BORD_LIJKT[b].slice() : pak(zelfde, 2); if (fout.length < 2) fout = fout.concat(pak(rest.filter(x => BORDEN[x][1] === soort), 2 - fout.length)); if (fout.length < 2) fout = fout.concat(pak(rest, 2 - fout.length));
    const kl = t => t.charAt(0).toLowerCase() + t.slice(1), extra = BORDEN[b][3] ? ' ' + BORDEN[b][3] : '', uitleg = 'Dit is een ' + BORDSOORT[soort].toLowerCase() + '. Het betekent: ' + kl(naam) + '.' + extra;
    // Kwaliteitsslag stap 3 (minder meerkeuze): bij de helft van de borden wordt "Wat betekent dit bord?" een waar/niet waar-vraag.
    // Bij "niet waar" staat de betekenis van een bord dat erop lijkt (zelfde soort) in de zin.
    if (BORD_DOEN[b]) { const D = BORD_DOEN[b]; uit.push({ id: ld.id + '-b-' + b, ld: ld.id, t: 'mk', v: D[0], beeld: { bord: b }, o: D[1], a: 0, u: D[2], bordId: b }); }
    else if (lijst.indexOf(b) % 4 === 1) { const echt = rnd() < .5; uit.push({ id: ld.id + '-b-' + b, ld: ld.id, t: 'wn', v: 'Dit bord betekent: ' + kl(echt ? naam : BORDEN[fout[0]][0]) + '.', beeld: { bord: b }, o: ['Waar', 'Niet waar'], a: echt ? 0 : 1, u: (echt ? '' : 'Niet waar. ') + uitleg, bordId: b }); }
    else uit.push({ id: ld.id + '-b-' + b, ld: ld.id, t: 'mk', v: 'Wat betekent dit bord?', beeld: { bord: b }, o: [naam].concat(fout.map(x => BORDEN[x][0])), a: 0, u: uitleg, bordId: b });
    uit.push({ id: ld.id + '-w-' + b, ld: ld.id, t: 'mk', v: BORD_W[b] || 'Welk bord betekent: ' + naam.charAt(0).toLowerCase() + naam.slice(1) + '?', o: ['bord:' + b].concat(fout.map(x => 'bord:' + x)), a: 0, u: 'Dit is het goede bord. Het betekent: ' + naam.charAt(0).toLowerCase() + naam.slice(1) + '. Let op de vorm en de kleur.' + extra, bordId: b });
  }
  // soorten borden herkennen aan vorm en kleur: "Welke borden …? Kies ze allemaal." (meer goede antwoorden)
  // Alleen soorten met een duidelijke vorm en kleur; snelheids- en parkeerborden en het voetpadbord doen niet mee.
  const SOORTVRAAG = {
    verbod: ['Welke borden zeggen wat niet mag? Kies ze allemaal.', 'Een verbodsbord is rond en heeft rood. Het zegt wat niet mag.'],
    gebod: ['Welke borden zeggen wat je moet doen? Kies ze allemaal.', 'Een gebodsbord is rond en blauw. Het zegt wat je moet doen.'],
    waarschuwing: ['Welke borden waarschuwen je? Kies ze allemaal.', 'Een waarschuwingsbord is een driehoek met rode rand. Het zegt: let op!'],
  };
  const mee = b => BORDEN[b] && SOORTVRAAG[BORDEN[b][1]] && b !== 'voetpad';
  for (const soort of Object.keys(SOORTVRAAG)) {
    const goed = lijst.filter(b => mee(b) && BORDEN[b][1] === soort).slice(0, 3); if (goed.length < 2) continue;
    const rnd = zaadRnd(hashTekst(ld.id + soort));
    const anders = Object.keys(BORDEN).filter(b => mee(b) && BORDEN[b][1] !== soort);
    const eigen = anders.filter(b => lijst.includes(b)), fout = [];
    for (const pool of [eigen, anders]) { const p = pool.filter(b => !fout.includes(b)); while (fout.length < 2 && p.length) fout.push(p.splice(Math.floor(rnd() * p.length), 1)[0]); }
    const alle = goed.concat(fout).map((b, i) => [b, rnd() + i * 0]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
    uit.push({ id: ld.id + '-s-' + soort, ld: ld.id, t: 'mm', v: SOORTVRAAG[soort][0], o: alle.map(b => 'bord:' + b), a: alle.map((b, i) => goed.includes(b) ? i : -1).filter(i => i >= 0), u: SOORTVRAAG[soort][1] });
  }
  return uit;
}
// vragen van andere soorten: { k, t, v, sub?, o?, a, u, beeld?, eenheid? }
function maakVaria(ldId, x) {
  const q = Object.assign({}, x, { id: ldId + '-' + x.k, ld: ldId }); delete q.k;
  if (q.t === 'wn') { q.o = ['Waar', 'Niet waar']; q.a = x.a ? 0 : 1; }
  if (q.t === 'pl') q.o = q.beelden.map((_, i) => 'beeld:' + i);   // kies het goede plaatje
  if (q.t === 'in' && !Array.isArray(q.a)) q.a = [String(q.a)];
  if (q.t === 'klik' && !q.o) { const b = q.beeld.weg || q.beeld.kruis; q.o = b.wie.filter(w => w.l).map(w => w.l).sort(); }
  if (q.t === 'klik' && typeof q.a === 'string') q.a = q.o.indexOf(q.a);
  if (q.t === 'route') { q.o = q.plekken.map(p => p.id); q.a = [].concat(q.a).map(String); }
  return q;
}
// Meerkeuzevragen met een kort, eenduidig antwoord die het kind beter zelf typt (standaardroutine vraagvormen).
// De vraagtekst en uitleg blijven gelijk; het goede antwoord uit de meerkeuze is het eerste antwoord hier.
// INVUL: lesvragen in een andere vorm dan meerkeuze. Standaard typen (t 'in'); met t 'mm' meer goede antwoorden.
const INVUL = {
  '2F1-c': { a: ['twee', '2'] },
  '2F1-f': { a: ['rechts', 'aan de rechterkant', 'rechterkant'] },
  '3F1-a': { a: ['links', 'aan de linkerkant', 'linkerkant'] },
  '5B1-b': { a: ['stapvoets', '15', '15 km per uur'], sub: 'Typ een woord of een getal.' },
  '5S2-e': { a: ['18'], eenheid: 'jaar', getal: true },
  '6M1-b': { a: ['geel'] },
  '6M1-f': { a: ['15,5', '15.5', 'vijftien en een half'], eenheid: 'jaar', getal: true },
  '6M3-g': { a: ['langer'] },
  // grote ronde 22-12: minder meerkeuze. Deze lesvragen typt het kind nu zelf.
  '1F1-c': { a: ['rood'] },
  '1F1-b': { a: ['wit', 'geel', 'wit of geel'], sub: 'Typ één kleur.' },
  '2F2-a': { a: ['links', 'linkerhand', 'je linkerhand', 'de linkerhand', 'linker'], sub: 'Typ links of rechts.' },
  '1L3-b': { a: ['wachten', 'wacht', 'stoppen', 'stilstaan', 'stop'], sub: 'Typ één woord.' },
  '3S2-b': { a: ['stoppen', 'stop', 'wachten', 'stilstaan', 'remmen'], sub: 'Typ één woord.' },
  '2B2-a': { a: ['stoppen', 'stop', 'remmen', 'wachten'], sub: 'Typ één woord.' },
  '3V2-b': { a: ['de tram', 'tram', 'een tram'] },
  '3F1-b': { v: 'Wat doe je voordat je inhaalt? Je kijkt eerst …', a: ['achterom', 'om', 'achter je', 'achterom kijken'], sub: 'Typ één woord.' },
  '2F2-d': { v: 'Je gaat linksaf. Voordat je je hand uitsteekt, kijk je eerst …', a: ['achterom', 'om', 'achter je', 'achterom kijken'], sub: 'Typ één woord.' },
  '5F1-c': { v: 'Een fatbike kan met een gashendel rijden zonder dat je trapt. Wat is het dan voor de wet?', a: ['brommer', 'bromfiets', 'een brommer', 'een bromfiets', 'snorfiets', 'een snorfiets'], sub: 'Typ één woord.' },
  '5F1-a': { a: ['fiets', 'een fiets', 'gewone fiets', 'een gewone fiets'], sub: 'Typ één woord.' },
  '6M3-c': { a: ['remmen', 'rem', 'stoppen', 'stop'], sub: 'Typ één woord.' },
  '2B2-e': { v: 'Het licht is rood. Je stopt voor de witte …', a: ['streep', 'stopstreep', 'lijn'], sub: 'Typ één woord.' },
  '4S2-a': { v: 'Op het perron wacht je achter de …', a: ['lijn', 'streep', 'witte lijn', 'gele lijn'], sub: 'Typ één woord.' },
  // en deze hebben nu meer goede antwoorden (het aantal staat in de vraag)
  '5S4-b': { t: 'mm', v: 'Welke twee zijn kwetsbare verkeersdeelnemers? Kies er twee.', o: ['Voetgangers', 'Fietsers', 'Automobilisten', 'Vrachtwagenchauffeurs'], a: [0, 1] },
  '5S2-b': { t: 'mm', v: 'Wat doet alcohol met je in het verkeer? Kies er twee.', o: ['Je reageert trager', 'Je durft meer', 'Je wordt scherper', 'Je ziet beter'], a: [0, 1], u: 'Met alcohol denk je dat het goed gaat. Maar je reageert trager en durft meer.' },
  '6M1-d': { t: 'mm', v: 'Wat moet je voor je brommer altijd hebben? Kies er twee.', o: ['Een WA-verzekering', 'Een kenteken', 'Een parkeervergunning', 'Een APK-keuring'], a: [0, 1], u: 'Elke brommer en snorfiets heeft een kenteken en moet verzekerd zijn. Dan kan schade bij anderen betaald worden.' },
  '5S3-e': { t: 'mm', v: 'Een klein ongeluk zonder gewonden. Wat wissel je uit? Kies er twee.', o: ['Namen en adressen', 'Gegevens van de verzekering', 'Je schoolrooster', 'Je wachtwoord'], a: [0, 1] },
  '2B2-c': { t: 'mm', v: 'Er is een verkeerslicht met een fietsje erop. Voor wie is dat licht? Kies er twee.', o: ['Fietsers', 'Bromfietsers', 'Auto\'s', 'Voetgangers'], a: [0, 1], u: 'Een licht met een fietsje is voor fietsers en bromfietsers.' },
};
// Filmvragen: het filmpje stopt bij de vraag, het kind kiest, daarna speelt het antwoord. Daarna volgen direct 3 vragen
// over hetzelfde filmpje (q.na); die komen alleen samen met het filmpje en nooit los in een ronde, toets of examen.
const FILMMAP = 'media/film/';
function filmVragen(ld) {
  const uit = [];
  for (const [fid, F] of Object.entries(typeof FILMS === 'undefined' ? {} : FILMS)) {
    if (F.ld !== ld.id || F.uit) continue;   // F.uit: filmpje tijdelijk uit (kwaliteitscontrole 1-1: dode hoek wordt opnieuw gemaakt)
    // een filmpje komt pas in de app als alle zinnen met Aoede zijn opgenomen (anders is er nog geen mp4)
    if (typeof STEMDUUR !== 'undefined' && Object.values(F.zeg || {}).some(l => l.some(z => !STEMDUUR[z]))) continue;
    const r = F.volgorde || F.gevaar ? null : voorrangVolgorde(Object.assign({}, F.kruis, { wie: F.wie.map(w => Object.assign({}, w)) }));
    if (!F.volgorde && !F.gevaar && !r) throw new Error('filmpje ' + fid + ': geen eenduidige volgorde');
    const goed = F.goed || (F.volgorde ? F.volgorde[0] : r.volgorde[0].l);
    const TL = filmTijdlijn(F, z => (typeof STEMDUUR !== 'undefined' && STEMDUUR[z] || {}).duur || 0);
    const na = F.na.map((x, i) => Object.assign(maakVaria(ld.id, Object.assign({}, x, { k: 'film-' + fid + '-n' + (i + 1) })), { bij: fid }, F.proef ? { proef: F.proef } : {}));
    uit.push({ id: ld.id + '-film-' + fid, ld: ld.id, t: 'film', film: fid, proef: F.proef || undefined, bron: FILMMAP + fid + '.mp4', bronStaand: FILMMAP + fid + '-staand.mp4', poster: FILMMAP + fid + '.jpg', posterStaand: FILMMAP + fid + '-staand.jpg', v: F.vraag, o: F.opties.map(o => o[1]),
      a: F.opties.findIndex(o => o[0] === goed), u: F.regel.join(' '), stop: TL.stop, door: TL.door, tot: TL.tot, na: na.map(q => q.id) }, ...na);
  }
  return uit;
}
// Houdbaarheidsdatum (norm A.2, grote ronde 22-12): regels die gaan veranderen. Op de datum meldt de controle (npm test en de
// weekmonitor) de vragen terug, zodat iemand ze nakijkt vóór de nieuwe regel ingaat. We leren een voorstel nooit al als regel.
// Sleutel: een leerdoel (alle vragen en de les) of één vraag-id.
// Voor de gedeelde houdbaarcheck (tools/houdbaarcheck.js, zelfde in alle vakken):
// @houdbaar 2027-06-01 helmplicht tot 18 en fatbike-categorie (5F1, 5F1-g1, 5F1-g3, 6M1-e), doel wet 1-9-2027
const HOUDBAAR = {
  '5F1': { datum: '2027-06-01', reden: 'Helmplicht tot 18 jaar op e-bike, fatbike en e-step (wetsvoorstel, doel 1-9-2027) en een eigen categorie fatbike met misschien een minimumleeftijd.', bron: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/11/13/helmplicht-voor-jongeren-op-fatbikes-en-andere-e-bikes-gaat-naar-tweede-kamer' },
  '5F1-g1': { datum: '2027-06-01', reden: 'Fatbike en e-bike in de tekening en uitleg (zie 5F1).' },
  '5F1-g3': { datum: '2027-06-01', reden: 'Fatbike op de stoep (zie 5F1).' },
  '6M1-e': { datum: '2027-06-01', reden: 'Noemt de speedpedelec (zie 5F1).' },
};
// Extra goede antwoorden uit de ronde van 27-12 (keuring 16): woorden die kinderen echt typen en die hetzelfde betekenen.
// Plaatjes die alleen versieren of herhalen wat in de vraag staat (keuring 16, ronde 27-12, rij C). Blijven wel: het bord
// bebouwde kom bij de snelheid (je herkent de kom aan dat bord) en de bus-situaties met jou erin (4S3-c/d).
const ZONDER_BEELD = new Set(['3S1-a', '4V1-z4', '4V1-x1', '1L3-c', '1F1-e', '1F1-f', '3L1-a', '4S2-y3', '1L2-c', '3S2-b']);
// Vragen met twee goede antwoorden: na een fout noemt de app ze allebei (ronde 28-12)
const TOON_GOED = { '1F1-b': 'wit of geel', '4F2-y3': 'wit of geel', '4S2-y5': 'witte of gele', '1F1-x3': 'geel of oranje' };
const STOP_ALT = ['blijven staan', 'blijf staan', 'stil staan', 'afremmen', 'ik rem'];
// Drie voorrangsvragen waarin de banen elkaar niet raakten (uitrit/onverhard): dan kunnen ze in het echt tegelijk.
// Eén richting aangepast zodat ze elkaar wel kruisen; de regel en het antwoord blijven (kwaliteitscontrole 1-1, blind-verkeer 11).
const VOORRANG_FIX = { '3V2-v-9': { B: 'rd' }, '3V2-v-14': { A: 'l', B: 'rd' }, '6V1-v-2': { A: 'rd' } };
function voorrangFix(q) {
  const f = VOORRANG_FIX[q.id]; if (!f || !q.beeld || !q.beeld.kruis) return q;
  for (const w of q.beeld.kruis.wie) if (f[w.l]) w.naar = f[w.l];
  q.sub = q.beeld.kruis.wie.map(w => w.l + ' ' + (SOORTNAAM[w.soort] || w.soort).replace(/^de /, '') + (w.opRotonde ? ' rijdt al op de rotonde' : ' gaat ' + NAARNAAM[w.naar])).join(', ') + '.';
  return q;
}
const EXTRA_ALT = {
  '4S1-z2': ['afleiden', 'afgeleid worden'],
  '2F1-film-gevaar-portier-n3': ['autoportier', 'het autoportier', 'de autodeur'],
  '1L1-y2': ['wandelaars', 'mensen die wandelen', 'lopende mensen'],
  '3S2-b': STOP_ALT.concat(['niet doorrijden', 'stoppen en wachten']), '1L3-b': STOP_ALT.concat(['niet oversteken', 'stoppen en wachten', 'blijven wachten', 'stil blijven staan']), '2B2-a': STOP_ALT.concat(['niet doorrijden', 'stoppen en wachten']), '6M3-c': STOP_ALT.concat(['op de rem', 'op de remmen']),
  '1S1-x1': ['koplamp', 'koplampen', 'zaklamp', 'autolicht', 'autolampen'], '4F2-z1': ['koplamp', 'zaklamp', 'autolicht', 'autolampen', 'lampen'],
  '1F1-x3': ['oranje of geel'],
  // kwaliteitscontrole 1-1: goede antwoorden die fout telden
  '1S2-film-gevaar-uitstappen-n3': ['op het zebrapad', 'bij een zebrapad', 'op een zebrapad', 'over het zebrapad'],
  '1L1-film-gevaar-bal-n1': ['meteen stoppen', 'meteen stilstaan'],
  '1L3-film-gevaar-zebrapad-n3': ['weer kijken', 'even kijken', 'eerst kijken'],
  '1L1-film-gevaar-achteruit-n3': ['even kijken', 'weer kijken', 'stil blijven staan', 'even wachten'],
  '1L2-film-gevaar-knipper-n3': ['niet oversteken', 'stil blijven staan', 'even wachten', 'blijven wachten'],
  '5S2-f1': ['1 uur', 'een uur', 'één uur', '1,5 uur', 'anderhalf uur', 'ongeveer 1 uur', 'ongeveer een uur'],
  '2V2-film-haaientanden-n2': ['voorrang geven', 'voorrang verlenen'], '3B1-x3': ['voorrang geven'],
  '6M1-f': ['15 en een half', '15 1/2', 'vijftien en half'], '6M1-x3': ['15 1/2'],
  '4F1-z2': ['fietsverlichting', 'fietslicht', 'fietslampjes', 'voorlicht en achterlicht', 'koplamp en achterlicht', 'voorlamp en achterlamp', 'lampjes voor en achter'],
  '1S1-y1': ['lichte jas', 'witte jas', 'witte kleren', 'gele jas', 'felle jas', 'reflecterende kleding', 'reflecterend hesje', 'reflecterend vest', 'geel hesje', 'hesje', 'felle kleren', 'felle kleding', 'reflectorbandjes', 'hesje met reflectie', 'fluorescerende kleding', 'fluo hesje', 'reflectiehesje', 'reflectie hesje'],
  '3L1-y3': ['autogordel', 'gordel om', 'mijn gordel om', 'je gordel om'],
  '2F2-d': ['over je schouder', 'over mijn schouder', 'naar achteren', 'achter me', 'achter mij', 'achteruit'], '3F1-b': ['over je schouder', 'over mijn schouder', 'naar achteren', 'achter me', 'achter mij', 'achteruit'],
  '2B2-e': ['stoplijn'], '4S2-a': ['witte streep', 'gele streep', 'veiligheidslijn'],
  '5B1-b': ['stapvoets rijden', 'vijftien', 'vijftien km per uur', '15 kilometer per uur', 'hooguit 15', 'hooguit 15 km per uur', 'niet harder dan 15'],
  '3S1-film-dode-hoek-n3': ['achter hem', 'achter de vrachtauto', 'achteraan', 'erachter wachten', 'achter de truck'], '4S3-y3': ['achter hem', 'achter de vrachtauto', 'achteraan', 'erachter wachten', 'achter de truck'],
  '4S1-film-gevaar-telefoon-n3': ['smartphone', 'mobiele telefoon', 'telefoonscherm', 'gsm', 'zijn mobieltje', 'mobieltje'],
  '4S2-film-gevaar-bus-n3': ['richting aanwijzer', 'richtingaanwijzers'],
  '2F1-c': ["met z'n tweeën", 'met zijn tweeën', 'twee naast elkaar'],
  '4F2-z3': ['laagje ijs', 'ijslaag', 'een ijslaag'],
  '6M3-g': ['veel langer', 'langer dan normaal'],
  '5F1-a': ['normale fiets', 'een normale fiets'],
  '3V2-b': ['trams', 'de trams'],
};
// Kwaliteitscontrole 1-1 deel 2: goede kindantwoorden die fout telden (speel-verkeer t3). Nagekeken per vraag; vaag of onjuist bewust niet (remmen bij "kan niet meteen", bellen, achterop, sneeuw, stopstreep).
const ALT_1_1 = {
  '1L1-y2': ['iedereen die loopt', 'mensen die lopen'], '1L1-g4': ['stoep rand', 'stoeprant', 'stoepranden'],
  '1L1-film-gevaar-bal-n1': ['ineens stoppen', 'snel stoppen', 'stilhouden'], '1L1-film-gevaar-achteruit-n3': ['luisteren', 'kijken en luisteren'],
  '1L2-g4': ['hoort'], '1L3-b': ['niet lopen', 'blijven staan'], '1L3-film-gevaar-zebrapad-n3': ['nog eens kijken', 'uitkijken', 'nog een keer goed kijken'],
  '1S1-film-gevaar-geparkeerd-n3': ['niet oversteken'], '1S2-x2': ['135 cm', '135', '1 meter 35', '1m35', '1,35 meter', '1.35 meter', '135 centimeter'],
  '1F1-b': ['geelwit', 'witgeel'], '1F1-x3': ['geel oranje', 'oranje geel', 'geeloranje', 'oranjegeel'], '1B1-x3': ['3 hoek', 'drie hoek', '3hoek'],
  '1B1-s1': ['nee dat mag niet', 'nee hoor'], '1B1-s5': ['ja dat mag', 'ja hoor'], '3S2-f1': ['ja dat mag', 'ja hoor'],
  '2F1-c': ['met twee', 'maximaal 2', 'maximaal twee', 'tweeen', 'hoogstens 2', 'hoogstens twee'], '2F1-f': ['rechter', 'de rechter kant', 'de rechterkant'],
  '2F1-film-gevaar-portier-n3': ['de deur van de auto', 'deur van de auto'],
  '2F2-d': ['achter', 'naar achter', 'over mijn linkerschouder', 'over je linkerschouder'], '3F1-b': ['achter', 'naar achter', 'over mijn linkerschouder', 'over je linkerschouder'],
  '2B1-x1': ['30 kmh', '30 km/h', '30 km per uur', '30 kilometer per uur'], '2B2-a': ['langzaam stoppen', 'rustig stoppen', 'vast remmen'],
  '2V2-film-haaientanden-n2': ['geven aan de fietser'], '3B1-s1': ['ikzelf', 'mij'], '4B1-s4': ['de fietser', 'fietser', 'mij'],
  '3V2-b': ['tram gaat voor', 'de tram gaat voor', 'trem'], '3F1-a': ['via links', 'links langs'], '3F1-film-gevaar-inhalen-n3': ['weer rechts', 'weer naar rechts'],
  '3L1-y3': ['riem', 'de riem', 'mijn riem'], '4F1-z2': ['voor en achterlicht', 'voorlicht en achterlicht'], '4F1-z6': ['8u05', 'acht uur vijf', '8.05u', '8 uur 5'],
  '4F1-film-gevaar-hond-n3': ['handremmen'], '4F2-z3': ['glad ijs', 'een ijslaagje', 'ijslaagje'],
  '4S1-film-gevaar-telefoon-n3': ['naar zijn telefoon', 'beeldscherm', 'berichtjes', 'zijn berichtjes'], '4S2-z6': ['1000 meter', 'duizend meter'],
  '4S2-film-gevaar-bus-n3': ['knipper', 'pinker', 'zijn knipper'], '4V1-film-voorrangsweg-linksaf-n3': ['haaien tanden', 'haaietanden'],
  '5F1-c': ['scooter', 'snorscooter', 'een scooter'], '5S2-e': ['18+', 'vanaf 18', '18 jaar'], '5S2-x1': ['een half', 'half', '0,5 promille', 'een halve promille', 'nul komma vijf'],
  '5S2-f1': ['60 minuten'], '5S3-x2': ['1-1-2', '1 1 2'], '5S4-y4': ['0 doden', 'geen enkele', 'geen doden', 'nul doden'],
  '5B1-s3': ['de auto van rechts'], '6M1-f': ['15,5 jaar', '15.5 jaar', '15½', '15 jaar en 6 maanden', 'vijftien en een half'], '6M1-y1': ['lichtblauw', 'licht blauw'],
  '6M3-c': ['hard remmen', 'meteen remmen', 'noodstop', 'een noodstop'], '6M3-g': ['groter', 'langere', 'veel groter'], '6M3-x2': ['4x', '4 keer', 'vier keer'],
  '6S1-x1': ['0,2 promille', '0.2 promille', 'nul komma twee'],
};
for (const [k, v] of Object.entries(ALT_1_1)) EXTRA_ALT[k] = (EXTRA_ALT[k] || []).concat(v);
// Tweede controle 1-1 (ronde-2027-01b, tegen-5.tsv): goede antwoorden die fout telden. Alleen wat echt goed is.
const ALT_2_1 = {
  '1S1-y1': ['lampje', 'een lampje', 'lampjes', 'lichtje', 'lichtjes'].concat(
    ['wit', 'witte', 'geel', 'gele', 'oranje', 'licht', 'lichte', 'fel', 'felle', 'lichtgevend', 'lichtgevende', 'reflecterend', 'reflecterende', 'fluorescerend', 'fluorescerende']
      .flatMap(b => ['jas', 'trui', 'hesje', 'vest', 'kleren', 'kleding'].flatMap(k => [b + ' ' + k, 'een ' + b + ' ' + k]))),   // "zwarte jas" en "rode jas" blijven fout
  '3B1-s2': ['fiets', 'de fiets'],   // onder het vak staat "Typ jij of de fietser"
  '1L1-film-gevaar-bal-n1': ['remmen', 'afremmen', 'direct stoppen', 'opeens stoppen'],   // uitleg zegt: remmen kan wel, meteen stilstaan niet
  '3V2-film-gevaar-uitrit-n3': ['stilstaan', 'stil staan'],
  '1S2-film-gevaar-uitstappen-n3': ['op de zebra', 'bij de zebra', 'over de zebra', 'bij een oversteekplaats'],
  '1S1-film-gevaar-geparkeerd-n3': ['even wachten', 'op de stoep blijven', 'wachten tot hij weg is'],
  '1L2-film-gevaar-knipper-n3': ['op de stoep blijven', 'wachten tot hij weg is'],
  '4F1-z6': ['vijf over 8', '5 over acht'],
  '3S1-film-dode-hoek-n3': ['er achter', 'er achter wachten', 'achter de vrachtwagen wachten'], '4S3-y3': ['er achter', 'er achter wachten', 'achter de vrachtwagen wachten'],
  '2S1-y3': ["met z'n tweeën", 'met zijn tweeën', "met z'n tweeen", 'met zijn tweeen'], '2F1-x2': ["met z'n tweeën", 'met zijn tweeën', "met z'n tweeen", 'met zijn tweeen'],
  '6M1-x3': ['15 jaar en 6 maanden', '15,5 jaar', '15.5 jaar', 'vijftien en een half jaar'],
  '6M3-x2': ['4 keer zo lang', 'vier keer zo lang'],
  '5B1-b': ['maximaal 15', 'maximaal 15 km per uur'],   // "maximaal" alleen bij een snelheid
  '5F1-x2': ['16 jaar', 'vanaf 16', 'vanaf 16 jaar'], '6S1-y3': ['16 jaar', 'vanaf 16', 'vanaf 16 jaar'],   // "vanaf" alleen bij een leeftijd
  '4S2-y5': ['witte lijn', 'gele lijn', 'de witte lijn', 'de gele lijn'],
};
for (const [k, v] of Object.entries(ALT_2_1)) EXTRA_ALT[k] = (EXTRA_ALT[k] || []).concat(v);
// "Wat doe je?" met remmen, stoppen of wachten: een woordje ervoor mag (ik ga, hard, snel, direct, meteen), en twee goede
// woorden met "en" ook. "niet" of "even niet" nooit weglaten. Bij een tijd mag "om" ervoor.
const VOORAF_DOEN = new Set(['3V2-film-gevaar-uitrit-n3', '2B2-a', '6M3-c']), VOORAF_OM = new Set(['4F1-z6']);
function altVooraf(q) {
  const los = q.a.filter(x => /^[a-z]+$/.test(x)), uit = [];
  if (VOORAF_DOEN.has(q.id)) for (const b of los) { for (const v of ['ik ga', 'hard', 'snel', 'direct', 'meteen']) uit.push(v + ' ' + b); for (const c of los) if (c !== b) uit.push(b + ' en ' + c); }
  if (VOORAF_OM.has(q.id)) for (const b of q.a) uit.push('om ' + b);
  return uit;
}
function houdbaarVan(id, ld) { return HOUDBAAR[id] || HOUDBAAR[ld] || null; }
// Proef met nieuwe werkvormen (advies 16 "interactieve werkvormen die bewezen werken", Sander akkoord 25-12): een nieuwe vorm
// komt eerst bij de helft van de leerdoelen van elk kind. Per kind en leerdoel ligt vast of de vorm aan staat ('n') of niet ('o'),
// met een willekeurig getal dat alleen op het apparaat (en in de opslag van het kind) staat. Zo vergelijken we na 2 en 7 dagen of
// kinderen het leerdoel beter onthouden met de nieuwe vorm. Alleen groepsgetallen; niets over één kind.
const PROEF_VORM = { route: 'route' };
function proefZaad() { if (typeof S === 'undefined' || !S) return 1; if (!S.zaad) S.zaad = 1 + Math.floor(Math.random() * 2147483646); return S.zaad; }
function proefArm(ld, vorm) { return (hashTekst(proefZaad() + '|' + vorm + '|' + ld) & 1) ? 'n' : 'o'; }
const proefVanVraag = q => q && (q.proef || PROEF_VORM[q.t]);   // q.proef: een vraag (of filmpje met zijn vragen) in een proef
function vraagAan(id) { const q = VRAGEN[id], p = proefVanVraag(q); return !p || proefArm(q.ld, p) === 'n'; }
// welke proeven lopen er in dit leerdoel, en in welke arm zit het kind (voor het item-event): { route: 'n', voorspel: 'o' }
const PROEF_LD = {};
function proefVan(ld) { const p = PROEF_LD[ld]; if (!p) return null; const uit = {}; for (const pf of p) uit[pf] = proefArm(ld, pf); return uit; }
const losseVraag = id => !VRAGEN[id].bij && VRAGEN[id].t !== 'film' && vraagAan(id); // voor toetsen en examens
function bouwVragen() {
  for (const ld of LEERDOELEN) {
    ld.items = []; LD[ld.id] = ld;
    const lijst = [];
    for (const [k, v, o, u, beeld] of (VRAGENLIJST[ld.id] || [])) { const id = ld.id + '-' + k, inv = INVUL[id];
      lijst.push(inv ? Object.assign({ id, ld: ld.id, t: 'in', v, u, beeld, getal: !!inv.getal }, inv) : { id, ld: ld.id, t: 'mk', v, o, a: 0, u, beeld }); }
    for (const x of (VARIA[ld.id] || [])) lijst.push(maakVaria(ld.id, x));
    lijst.push(...filmVragen(ld));
    lijst.push(...bordVragen(ld));
    if (ld.voorrang) lijst.push(...maakVoorrangVragen(Object.assign({ zaad: hashTekst(ld.id), ld: ld.id, prefix: ld.id + '-v' }, ld.voorrang)).map(voorrangFix));
    for (const q of lijst) { if (VRAGEN[q.id]) throw new Error('dubbele vraag ' + q.id); if (q.t === 'mm') q.v = mmVraag(q); if (q.t === 'in' && EXTRA_ALT[q.id]) q.a = q.a.concat(EXTRA_ALT[q.id].filter(x => !q.a.includes(x))); if (q.t === 'in' && (VOORAF_DOEN.has(q.id) || VOORAF_OM.has(q.id))) q.a = q.a.concat(altVooraf(q).filter(x => !q.a.includes(x))); if (q.t === 'in' && TOON_GOED[q.id]) { q.toon = TOON_GOED[q.id]; if (!q.a.includes(q.toon)) q.a.push(q.toon); } const h = houdbaarVan(q.id, ld.id); if (h) q.houdbaar = h.datum; if (!q.beeld && typeof BIJBEELD !== 'undefined' && BIJBEELD[q.id]) q.beeld = BIJBEELD[q.id]; if (ZONDER_BEELD.has(q.id)) delete q.beeld; /* na BIJBEELD, anders komt het plaatje terug (keuring 16) */ if (q.beelden && typeof PL_ALT !== 'undefined' && PL_ALT[q.id]) q.beelden.forEach((b, i) => { b.alt = PL_ALT[q.id][i]; }); VRAGEN[q.id] = q; ld.items.push(q.id); const pf = proefVanVraag(q); if (pf) (PROEF_LD[ld.id] || (PROEF_LD[ld.id] = new Set())).add(pf); }
  }
}
bouwVragen();
const ldVanNiveau = n => LEERDOELEN.filter(l => l.n === n);
const idsVanNiveau = n => [].concat(...ldVanNiveau(n).map(l => l.items));
const idsVanDomein = (d, tot) => [].concat(...LEERDOELEN.filter(l => l.d === d && (!tot || l.n <= tot)).map(l => l.items));

// ---------- toestand ----------
const SLEUTEL = 'verkeeropniveau-v1', DAG = 864e5;
function nieuweToestand() { return { v: 1, naam: '', niveau: 0, pt: 0, meter: 0, sterren: 0, w: {}, best: {}, toetsen: [], stempel: {}, gelezen: {}, dag: {}, missie: {}, dicht: {}, park: {}, instap: null, examendatum: '', pin: '', stem: true }; }
let S = nieuweToestand();
function laadToestand() { try { const r = localStorage.getItem(SLEUTEL); if (r) { const o = JSON.parse(r); if (o && o.v) S = Object.assign(nieuweToestand(), o); } } catch (e) { } }
function bewaar() { S.upd = Date.now(); gezinVuil(); try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { } }
function vandaag(t) { const d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

// ---------- beheersing per vraag ----------
// 0 nieuw · 1 bezig · 2 gekend (2x achter elkaar goed) · 3 beheerst (na een paar dagen nog goed, of goed in een toets)
const HERHAAL = [2, 7, 14, 30, 60]; // dagen: 2d, 1w, 2w, 1m, 2m (zelfde schema als de andere Op Niveau-apps)
function wst(id) { return S.w[id] || (S.w[id] = { g: 0, f: 0, r: 0 }); }
function stap(id) { const x = S.w[id]; if (!x || (!x.g && !x.f)) return 0; if (x.b) return 3; if (x.r >= 2) return 2; return 1; }
// ---------- foutenanalyse voor het ouderaccount en de school (thread 13, 1-1-2027) ----------
// Bij elk fout antwoord een event met alleen vaste labels: domein (letter van DOMEINEN: L Lopen, F Fietsen, B Borden,
// V Voorrang, S Veilig, M Brommer), type (soort vraag uit FOUT_TYPE) en misc (denkfout uit FOUT_MISC, alleen bij een
// nagerekende voorrangssituatie: de regel die daar de doorslag geeft). Nooit tekst uit de vraag of het antwoord, nooit
// wat het kind gaf. zeker: true/false als het kind Zeker/Twijfel koos. De server haalt alles nog door schoonEvent.
const FOUT_TYPE = ['Verkeersbord', 'Voorrangssituatie', 'Gevaar herkennen', 'Filmpje', 'Route', 'Tik op de tekening', 'Volgorde', 'Regel of feit'];
const FOUT_MISC = { hoofdweg: 'Een voorrangsbord gaat voor verkeer van rechts', rotonde: 'Verkeer op de rotonde gaat voor', 'rotonde-rechts': 'Rotonde zonder haaientanden: rechts voor',
  uitrit: 'Wie uit een uitrit komt, geeft voorrang', onverhard: 'Wie van een onverharde weg komt, geeft voorrang', tram: 'Tram gaat voor', afslaan: 'Wie afslaat, laat verkeer dat rechtdoor gaat voor', rechts: 'Verkeer van rechts gaat voor' };
const FOUT_MISC_VOLG = ['uitrit', 'onverhard', 'rotonde', 'rotonde-rechts', 'hoofdweg', 'tram', 'afslaan', 'rechts'];   // de bijzondere regel eerst
function foutType(q) {
  const k = q.beeld && q.beeld.kruis;
  if (q.bordId) return 'Verkeersbord';
  if (k && k.wie) return 'Voorrangssituatie';
  if (q.gevaar) return 'Gevaar herkennen';
  if (q.t === 'film' || q.bij) return 'Filmpje';
  if (q.t === 'route') return 'Route';
  if (q.t === 'klik') return 'Tik op de tekening';
  if (q.t === 'volg') return 'Volgorde';
  return 'Regel of feit';
}
const _foutMisc = {};
function voorrangReden(id) {   // de regel die deze voorrangssituatie beslist (sleutel uit FOUT_MISC), of ''
  if (id in _foutMisc) return _foutMisc[id];
  let m = ''; try { const k = VRAGEN[id].beeld && VRAGEN[id].beeld.kruis; const r = k && k.wie && voorrangVolgorde(k);
    if (r) { const redenen = new Set(r.paren.map(p => p[2])); m = FOUT_MISC_VOLG.find(x => redenen.has(x)) || ''; } } catch (e) { }
  return (_foutMisc[id] = m);
}
function foutMisc(id) { const w = voorrangReden(id); return w ? FOUT_MISC[w] : ''; }
// Hint bij een tikvraag over voorrang (kwaliteitscontrole 1-1): passend bij de regel die hier beslist, niet altijd "van rechts".
const VOORRANG_HINT = { hoofdweg: 'Kijk eerst: wie heeft haaientanden of een voorrangsbord?', rotonde: 'Kijk naar de haaientanden. Wie rijdt er al op de rotonde?',
  'rotonde-rechts': 'Deze rotonde heeft geen haaientanden. Wie komt er van rechts?', uitrit: 'Komt er iemand uit een uitrit?', onverhard: 'Komt er iemand van een zandweg?',
  tram: 'Kijk goed. Rijdt er een tram?', afslaan: 'Wie slaat er af? En wie gaat rechtdoor?', rechts: 'Kijk eerst wie er van rechts komt.' };
function voorrangHint(id) { return VOORRANG_HINT[voorrangReden(id)] || 'Kijk nog eens goed naar de tekening.'; }
function foutEvent(id, zk) {
  const q = VRAGEN[id], ld = LD[q.ld], e = { t: 'fout', niveau: ld ? ld.n : 0, domein: ld ? ld.d : '', leerdoel: q.ld, opgave: id, type: foutType(q) };
  const m = foutMisc(id); if (m) e.misc = m;
  if (zk === true || zk === false) e.zeker = zk;
  return e;
}
function noteer(id, goed, zk) {   // zk: true = zeker, false = twijfel, undefined = niet gevraagd
  const x = wst(id), nu = Date.now(); x.t = nu;
  gezinEvent({ t: 'antw', id, goed: !!goed });
  if (!goed && VRAGEN[id]) gezinEvent(foutEvent(id, zk));
  if (!goed && x.k) x.tv = 1;   // terugval: al gekend, nu fout (school.js telt dit)
  if (goed && x.r >= 1) delete x.tv;
  if (!goed) { x.f++; x.r = 0; x.b = false; x.k = 0; x.h = 0; x.due = 0; if (zk === true) x.zf = 1; return; }   // zf: zeker en toch fout
  delete x.zf; x.g++; x.r++;
  if (x.r >= 2 && !x.k) { x.k = nu; x.h = 0; x.due = nu + HERHAAL[0] * DAG; }
  else if (x.k && x.due && nu >= x.due) { x.h = (x.h || 0) + 1; x.b = true; x.due = nu + HERHAAL[Math.min(zk === false ? x.h - 1 : x.h, HERHAAL.length - 1)] * DAG; }   // twijfel en goed telt als goed, maar de volgende herhaling komt een stap eerder (keuring 16)
}
function toetsGoed(id) { gezinEvent({ t: 'toets', id, goed: true }); const x = wst(id); x.g++; x.r = Math.max(x.r, 2); x.b = true; x.k = x.k || Date.now(); x.h = Math.max(x.h || 0, 1); x.due = Date.now() + HERHAAL[1] * DAG; }
function isDue(id) { const x = S.w[id]; return !!(x && x.k && x.due && Date.now() >= x.due); }
function telling(ids) { const t = [0, 0, 0, 0]; let n = 0; for (const id of ids) if (vraagAan(id)) { t[stap(id)]++; n++; } t.n = n; return t; }   // een vraag die in de proef uit staat, telt niet mee
function pctGekend(ids) { const t = telling(ids); return t.n ? Math.round(100 * (t[2] + t[3]) / t.n) : 0; }
function pctGevuld(ids) { const t = telling(ids); return t.n ? Math.round(100 * (t[3] + t[2] * 0.75 + t[1] * 0.25) / t.n) : 0; }
function balk(ids) { const t = telling(ids), n = t.n || 1; return '<div class="balk"><i class="s3" style="width:' + (100 * t[3] / n) + '%"></i><i class="s2" style="width:' + (100 * t[2] / n) + '%"></i><i class="s1" style="width:' + (100 * t[1] / n) + '%"></i></div>'; }
function ldDicht(ld) { return !!(S.dicht['n' + ld.n] || S.dicht[ld.id]); }
function aanbevolen() {
  const start = S.niveau || 1;
  for (let n = start; n <= 6; n++) for (const ld of ldVanNiveau(n)) if (!ldDicht(ld) && !geparkeerd(ld) && pctGekend(ld.items) < 80) return ld;
  for (let n = 1; n < start; n++) for (const ld of ldVanNiveau(n)) if (!ldDicht(ld) && !geparkeerd(ld) && pctGekend(ld.items) < 80) return ld;
  return null;
}

// ---------- punten, sterren, dagmissie ----------
const PER_STER = 100;
let STERWACHT = 0;
function punten(n) { if (n <= 0) return; S.pt += n; S.meter += n; while (S.meter >= PER_STER) { S.meter -= PER_STER; S.sterren++; STERWACHT++; } bewaar(); }
function rondeKlaar() { const d = vandaag(); S.dag[d] = (S.dag[d] || 0) + 1; if (S.dag[d] >= 3 && !S.missie[d]) { S.missie[d] = true; punten(30); setTimeout(() => toast('Dagmissie volbracht: +30 punten!'), 300); } bewaar(); sync(); }

// ---------- tweelingvragen ----------
// Vragen die hetzelfde vragen in een andere vorm (open, meerkeuze, waar/niet waar). Er komt er hooguit één van in
// dezelfde oefenronde, toets, examen of instaptoets: anders verklapt de ene vraag het antwoord van de andere.
// tests/inhoud.test.js zoekt nieuwe tweelingen en eist dat ze hier staan.
const TWEELINGEN = [
  ['3S2-f1', '3S2-f2'],
  ['3B1-f2', '3B1-f3', '3B1-b-erf', '3B1-w-erf'],   // zelfde straatje (fietsers uitgezonderd en woonerf); f3 noemt het woonerf
  ['2F1-f2', '2F1-fs1'],   // foto fietsstraat: auto's mogen er rijden
  ['3F1-b', '3F1-film-gevaar-inhalen'], ['4F2-z7', '4F2-film-gevaar-donker'], ['2F1-g1', '2F1-film-gevaar-portier'],   // gevaarclips (keuring 16, T1): film + na-vragen tegen de vraag over hetzelfde feit
  ['2F1-f1', '2F1-y2'], ['2V2-f1', '2V2-film-haaientanden-n2', '2V2-r1'], ['3B1-f1', '3B1-x3', '3B1-b-voorrang-geven', '3B1-w-voorrang-geven'],   // fotovragen (keuring 16, R11)
  ['3F1-a', '3F1-x1', '3F1-y1'], ['1L1-a', '1L1-y1'], ['1L1-y2', '1L1-g6'], ['2B1-x1', '2B1-b-max30'],   // grote ronde 22-12: plaatjes- en typvragen naast hun meerkeuzevraag
  ['1L1-c', '1L1-x2'], ['4S1-d', '4S1-y4'], ['1L3-a', '1L3-film-zebrapad', '1L3-f1', '1L3-g6', '1L3-film-gevaar-zebrapad', '1L3-x1', '1L3-d'], ['1S2-c', '1S2-y1'], ['1F1-a', '1F1-x1'],
  ['1B1-x2', '1B1-s-waarschuwing'], ['2B1-x3', '2B1-s-verbod'],
  ['2F2-a', '2F2-y1', '2F2-film-linksaf-hand-n1'], ['2F2-d', '2F2-x3'],
  ['3F1-c', '3F1-x2'], ['3S1-b', '3S1-film-dode-hoek-n3', '3S1-film-dode-hoek', '3S1-r1', '3S1-d'], ['3S1-e', '3S1-film-dode-hoek-2-n3'], ['3V2-film-rotonde-n2', '3V2-r1'], ['2F2-x1', '2F2-r1'], ['1L2-film-gevaar-knipper-n3', '1S1-film-gevaar-geparkeerd-n3', '1L1-film-gevaar-bal-n1', '1L1-film-gevaar-achteruit-n3', '1L3-film-gevaar-zebrapad-n3'],
  ['5S2-b', '5S2-y2'], ['5B1-a', '5B1-x1', '5B1-b-bebouwde-kom'], ['5B1-d', '5B1-x2'], ['5F1-x2', '5F1-es1'], ['5F1-b', '5F1-x3', '5F1-y1', '5F1-y3'],
  ['6M1-a', '6M1-x1'], ['6M1-c', '6S1-y3'], ['6M1-x2', '6M2-d'], ['6M2-e', '6M2-x1'], ['6M2-f', '6M2-x2'],
  ['6S1-a', '6S1-x1'], ['6M3-a', '6M3-x2', '6M3-x4'], ['6M3-b', '6M3-x1'],
  ['2F1-c', '2F1-x2', '2S1-y3'], ['2S1-x2', '2S1-y2'], ['3F1-d', '3F1-y3'], ['5F1-x1', '5F1-y2', '5F1-a', '5F1-d', '5F1-e', '5F1-x4'],
  ['5S2-e', '5S2-x2'], ['6M1-f', '6M1-x3'],
  ['1L1-b', '1L1-e', '1L1-x1'], ['1L2-c', '1L2-x2', '1L2-x4', '1L2-r1'], ['1S2-b', '1S2-x2'], ['1S2-a', '1S2-x1'], ['1F1-c', '1F1-x2'], ['1F1-d', '1F1-x3'],
  ['2F2-c', '2F2-y3', '2F2-x2', '2F2-film-linksaf-hand-n2'], ['1L3-g1', '1L3-g4'], ['4F2-y1', '4F2-z6'], ['4F2-z4', '4F2-x2'], ['3S2-a', '3S2-e', '3S2-x1', '3S2-y1', '4V1-z5'], ['3F1-x3', '3F1-y2'], ['3S1-c', '3S1-x2'], ['3L1-a', '3L1-x1', '1S2-g2', '1S2-film-gevaar-uitstappen', '1S2-r1', '4S2-y3'],
  ['1L1-g4', '1L1-d', '1L1-film-gevaar-bal'], ['1S1-y1', '1S1-a', '1S1-c'], ['3B1-x1', '3B1-b-stop', '2V2-b-stop', '6B1-b-stop'], ['3L1-y3', '3L1-y4'], ['4S2-z4', '4S2-z5'], ['5S3-x2', '5S3-b', '5S3-y1', '5S3-y2'],
  ['6S1-c', '6S1-x3'], ['4S1-a', '4S1-x1', '4S1-y1', '4S1-film-gevaar-telefoon'], ['4S1-b', '4S1-z4', '4S1-film-gevaar-telefoon-n2'], ['4V1-g1', '4S1-g2'], ['3V2-g1', '3V2-film-gevaar-uitrit', '3V2-film-gevaar-uitrit-n1'], ['4F2-a', '4F2-x1', '4F2-z2', '4F2-film-gevaar-donker-n3'],
  ['5S1-c', '5S1-y5'], ['5S2-a', '5S2-x1'], ['5S4-d', '5S4-y4'], ['6M2-b', '6M2-x3'], ['6S1-b', '6S1-x2', '6M1-z3'], ['6M1-x4', '6S1-y2'],
];
const TWEELING = {}; TWEELINGEN.forEach((g, i) => g.forEach(id => { TWEELING[id] = i; }));
// de vraag zelf plus de vragen na een filmpje: die komen altijd mee
function metNa(id) { return [id].concat((VRAGEN[id] && VRAGEN[id].na) || []); }
// botst id met een tweeling die al in de lijst staat?
function heeftTweeling(id, lijst) { const fam = new Set([].concat(...lijst.map(metNa)).filter(x => x in TWEELING).map(x => TWEELING[x]));
  return metNa(id).some(x => x in TWEELING && fam.has(TWEELING[x]) && !lijst.includes(x)); }
// laat van elke tweeling alleen de eerste staan
function zonderTweelingen(ids) { const uit = []; for (const id of ids) if (!heeftTweeling(id, uit)) uit.push(id); return uit; }

// ---------- adaptief kiezen ----------
function gewicht(id) { const s = stap(id); if (s === 0) return 3; if (s === 1) return S.w[id].zf ? 10 : S.w[id].r === 0 && S.w[id].f ? 7 : 5; if (s === 2) return isDue(id) ? 5 : 1.2; return isDue(id) ? 4 : 0.4; }
function kiesRonde(ids, n) {
  // hooguit 10 vragen die nog bezig of nieuw zijn; elke vraag hooguit 1 keer in een ronde (Sander 12-12: dezelfde vraag steeds
  // opnieuw voelt als herhaling). Zijn er te weinig vragen, dan wordt de ronde korter.
  ids = ids.filter(id => !VRAGEN[id].bij && vraagAan(id));
  const bezig = ids.filter(id => stap(id) === 1).length;
  const nieuw = ids.filter(id => stap(id) === 0); const ruimte = Math.max(4, 10 - bezig);
  const toegestaan = new Set(ids.filter(id => stap(id) !== 0).concat(schud(nieuw).slice(0, ruimte)));
  const pool = ids.filter(id => toegestaan.has(id));
  const uit = []; let vorige = null;
  for (let i = 0; i < n; i++) {
    let tot = 0; const w = pool.map(id => { let g = gewicht(id); if (id === vorige) g = 0; if (uit.includes(id)) g = 0; if (g && heeftTweeling(id, uit)) g = 0; tot += g; return g; });
    if (!tot) break; let r = Math.random() * tot, k = 0; while (r > w[k] && k < pool.length - 1) { r -= w[k]; k++; }
    uit.push(pool[k]); vorige = pool[k];
  }
  genoegAnders(uit, ids); staartAnders(uit, ids);
  return [].concat(...spreidVormen(uit).map(id => [id].concat(VRAGEN[id].na || [])));
}
// zet de gekozen vragen zo neer dat er nooit drie meerkeuzevragen achter elkaar komen en dezelfde vraag niet direct
// herhaald wordt (afwisselregel, standaardroutine vraagvormen). Zoekt zo dicht mogelijk bij de gekozen volgorde; lukt
// het niet (te weinig andere vragen), dan zo min mogelijk meerkeuze achter elkaar.
// Nooit 3x meerkeuze op rij kan alleen als er genoeg andere vragen in de ronde zitten (meerkeuze <= 2 x (anders + 1)).
// Zo niet, dan ruilt de ronde een paar meerkeuzevragen voor andere vragen uit dezelfde les (keuring 16, 22-12).
function isMk(id) { return ['mk', 'pl'].includes(VRAGEN[id].t || 'mk'); }
function genoegAnders(uit, ids) {
  const reserve = schud(ids.filter(id => !isMk(id) && !uit.includes(id) && !VRAGEN[id].bij && !VRAGEN[id].na));
  const teVeel = () => { const mk = uit.filter(isMk).length; return mk > 2 * (uit.length - mk + 1); };
  while (teVeel() && reserve.length) {
    let gedaan = false;
    for (let k = 0; k < reserve.length && !gedaan; k++) {
      const id = reserve[k], botst = uit.filter(x => heeftTweeling(id, [x]));
      // geen tweeling in de ronde: ruil de laatste meerkeuzevraag; wel een tweeling die meerkeuze is: ruil die tweeling zelf
      const weg = !botst.length ? uit.map(isMk).lastIndexOf(true) : botst.length === 1 && isMk(botst[0]) ? uit.indexOf(botst[0]) : -1;
      if (weg >= 0) { uit[weg] = id; reserve.splice(k, 1); gedaan = true; }
    }
    if (!gedaan) break;
  }
  return uit;
}
// Zet de vragen in een volgorde zonder 3x meerkeuze op rij, zo dicht mogelijk bij de gekozen volgorde.
// In één keer, zonder zoeken (keuring 22-12: het zoeken liep bij 50 vragen vast): neem steeds de eerstvolgende vraag,
// behalve als er dan een derde meerkeuze op rij komt, of als er daarna te weinig andere vragen over zijn om de rest te spreiden.
/* Slimme Start-blok: de laatste 2 vragen van de vorige ronde tellen mee, zodat er ook over de rondegrens nooit 3x
   meerkeuze op rij komt (keuring 16 slimblok-eigen). OPN_VAK.verder zet SPREID_STAART, daarna weer null. */
let SPREID_STAART = null;
function spreidVormen(uit) {
  const staart = (SPREID_STAART || []).filter(id => VRAGEN[id]).slice(-2), over = uit.slice(), r = [];
  let rij = 0; for (const id of staart) rij = isMk(id) ? rij + 1 : 0;
  const pak = (wil, vorige) => { let k = over.findIndex(id => isMk(id) === wil && id !== vorige); if (k < 0) k = over.findIndex(id => isMk(id) === wil); return k; };
  while (over.length) {
    const m = over.filter(isMk).length, a = over.length - m, vorige = r.length ? r[r.length - 1] : staart[staart.length - 1];
    let k = over.findIndex(id => id !== vorige); if (k < 0) k = 0;
    if (isMk(over[k]) && rij >= 2 && a) k = pak(false, vorige);              // geen derde meerkeuze op rij
    else if (!isMk(over[k]) && m && rij < 2 && m > 2 * a) k = pak(true, vorige);   // anders blijven er te veel meerkeuze over
    const id = over.splice(k, 1)[0]; r.push(id); rij = isMk(id) ? rij + 1 : 0;
  }
  return r;
}
// Ook met de staart van de vorige ronde of het vorige blok (SPREID_STAART) nooit 3x meerkeuze op rij (kwaliteitscontrole 1-1):
// lukt dat niet met deze vragen, ruil dan een meerkeuzevraag voor een andere vraag uit ids (zelfde onderdeel als het kan).
function drieMkOpRij(l) { let n = 0; for (const id of l) { n = isMk(id) ? n + 1 : 0; if (n >= 3) return true; } return false; }
function staartAnders(uit, ids) {
  const staart = (SPREID_STAART || []).filter(id => VRAGEN[id]).slice(-2);
  for (let poging = 0; poging < 6 && drieMkOpRij(staart.concat(spreidVormen(uit))); poging++) {
    const reserve = ids.filter(id => VRAGEN[id] && !isMk(id) && !uit.includes(id) && !staart.includes(id) && !VRAGEN[id].bij && !VRAGEN[id].na && !heeftTweeling(id, uit.concat(staart)));
    const w = uit.map(isMk).lastIndexOf(true); if (w < 0 || !reserve.length) break;
    const d = (LD[VRAGEN[uit[w]].ld] || {}).d, zelfde = reserve.filter(id => (LD[VRAGEN[id].ld] || {}).d === d);
    uit[w] = schud(zelfde.length ? zelfde : reserve)[0];
  }
  // lukt het niet (te weinig andere vragen in de les), dan gaat binnen de ronde voor: de staart telt dan niet mee
  if (staart.length && drieMkOpRij(staart.concat(spreidVormen(uit)))) { const s = SPREID_STAART; SPREID_STAART = null; const binnen = drieMkOpRij(spreidVormen(uit)); SPREID_STAART = binnen ? s : null; }
  return uit;
}
// een toets van een les: 12 vragen, geen tweelingen, nooit 3x meerkeuze op rij
function kiesToets(ld) { const los = ld.items.filter(losseVraag); return spreidVormen(genoegAnders(zonderTweelingen(schud(los)).slice(0, 12), los)); }
// een proefexamen: vragen verdeeld over de leerdoelen van de gekozen niveaus
// Proefexamen: genoeg vragen die geen meerkeuze zijn, zodat de volgorde nooit 3x meerkeuze op rij hoeft (keuring 16, 22-12).
// Ruilt een meerkeuzevraag alleen voor een andere vraag uit hetzelfde leerdoel: de toetsmatrijs blijft gelijk.
function examenAnders(uit, pool) {
  const reserve = schud(pool.filter(id => !isMk(id) && !uit.includes(id)));
  const teVeel = () => { const mk = uit.filter(isMk).length; return mk > 2 * (uit.length - mk + 1); };
  while (teVeel()) {
    let gedaan = false;
    for (let k = 0; k < reserve.length && !gedaan; k++) {
      const id = reserve[k], ld = VRAGEN[id].ld;
      const weg = uit.findIndex(x => isMk(x) && VRAGEN[x].ld === ld && !heeftTweeling(id, uit.filter(y => y !== x)));
      if (weg >= 0) { uit[weg] = id; reserve.splice(k, 1); gedaan = true; }
    }
    if (!gedaan) break;
  }
  return uit;
}
function kiesExamen(ex) {
  if (ex.matrijs) { const uit = []; for (const [ld, n] of Object.entries(ex.matrijs)) { let k = 0; for (const id of schud(LD[ld].items.filter(losseVraag))) if (k < n && !heeftTweeling(id, uit)) { uit.push(id); k++; } } return spreidVormen(schud(examenAnders(uit, Object.keys(ex.matrijs).flatMap(ld => LD[ld].items.filter(losseVraag))))); }
  const lds = LEERDOELEN.filter(l => ex.uit.includes(l.n));
  const per = lds.map(l => schud(l.items.filter(losseVraag)));
  const uit = []; let i = 0;
  while (uit.length < ex.aantal && per.some(p => p.length)) { const p = per[i % per.length]; if (p.length) { const id = p.shift(); if (!heeftTweeling(id, uit)) uit.push(id); } i++; }
  return spreidVormen(schud(examenAnders(uit, lds.flatMap(l => l.items.filter(losseVraag)))));
}

// ---------- vraagsoorten ----------
// mk meerkeuze · wn waar/niet waar · mm meer goede antwoorden · in invullen · volg goede volgorde · klik tik op de tekening
const SOORTUITLEG = { pl: 'Kies het goede plaatje.', mk: '', wn: 'Waar of niet waar?', mm: 'Er zijn meer goede antwoorden.', in: 'Typ het antwoord.', volg: 'Tik ze aan in de goede volgorde.', klik: 'Tik in de tekening.', route: 'Sleep het poppetje naar de goede plek.' };
function normInvul(s) { return String(s).replace(/[’‘`´]/g, "'").replace(/\s*[.!?]+\s*$/, '').toLowerCase().replace(/km\/u|\bkm\b|promille|jaar|meter|\bm\b|%/g, '').replace(/,/g, '.').replace(/\s+/g, ' ').trim(); }
// 25-12 (Sander: "lampje" bij licht; voorstel en keuring 16): bij een woordvraag (geen getal) tellen enkelvoud, meervoud,
// verkleinwoord en de vorm met -e als hetzelfde woord (lamp, lampen, lampje, lampjes; rood, rode), mag er "je" voor of "aan" achter
// staan ("je lampjes aan"), en mag één tikfout in een woord vanaf 6 letters (zelfde eerste letter), maar nooit als de tikfout een
// bestaand Nederlands woord is (ECHTWOORDEN uit OpenTaal, build.py) of een woord dat in Verkeer staat. Richtingen altijd precies.
// Niet bij q.streng en niet bij de vragen in STRENG_IN, waar een andere vorm een ander antwoord is.
// ---------- Nederlandse woordvormen (soepel nakijken, keuring 16 r2, 25-12) ----------
// Twee woorden zijn "hetzelfde woord" als ze allebei een vorm zijn van één grondwoord: het woord zelf, het meervoud,
// het verkleinwoord (ook meervoud) of de vorm met -e (rode, witte). De vormen worden met de echte spellingregels gemaakt,
// dus lamp/lampen/lampje/lampjes en boom/bomen/boompje tellen gelijk, maar mol/molen, kok/koken en bom/bomen niet.
const nlOnbeklemtoond = w => /[^aeiou]e[lnrm]$/.test(w) && (w.match(/[aeiouy]+/g) || []).length >= 2;   // tafel, vader, bezem, wagen
const NL_KORT_RE = /^(.*[^aeiou])?([aeiou])([bdfgklmnprst])$/;
// Latijnse woorden op -tor/-sor/-nor/-mor (sector, motor, sensor, donor): meervoud op -en en -s, geen korte klinker
// (sectoren/sectors, niet sectorren). Niet bij andere -or (bevror, gebor: stammen van werkwoorden; keuring K1, 25-12)
const nlOpOr = w => /[tsnm]or$/.test(w) && (w.match(/[aeiouy]+/g) || []).length >= 2;
const NL_KORT = { test: w => NL_KORT_RE.test(w) && !nlOnbeklemtoond(w) && !nlOpOr(w), exec: w => nlOnbeklemtoond(w) || nlOpOr(w) ? null : w.match(NL_KORT_RE) };   // korte klinker + één medeklinker: bal, mol, kat
// meervoud met een lange klinker na een korte (vat/vaten, dag/dagen) en andere uitzonderingen
const NL_ONREGELMATIG = { dag: ['dagen'], vat: ['vaten'], glas: ['glazen'], pad: ['paden'], gat: ['gaten'], slot: ['sloten'], schip: ['schepen'], lid: ['leden'], weg: ['wegen'], bad: ['baden'], blad: ['bladen', 'bladeren'], dak: ['daken'], hof: ['hoven'], god: ['goden'], staf: ['staven'], spel: ['spellen', 'spelen'], schildpad: ['schildpadden'], verbod: ['verboden'], gebod: ['geboden'], gebed: ['gebeden'], oorlog: ['oorlogen'], slag: ['slagen'], gebrek: ['gebreken'], bevel: ['bevelen'], kind: ['kinderen'], ei: ['eieren'], kalf: ['kalveren'], lam: ['lammeren'], rund: ['runderen'], volk: ['volken', 'volkeren'], stad: ['steden'], smid: ['smeden'], koe: ['koeien'], vlo: ['vlooien'], stoel: ['stoelen'] };
// geen samenstelling, al lijkt het einde op een woord uit de lijst hierboven (over+dag, is+lam; keuring K2/K3)
const NL_GEEN_SAMEN = new Set(['overdag', 'onderweg', 'islam', 'bevat', 'omvat']);
// kleuren zijn bijvoeglijke naamwoorden: alleen de vorm met -e (rode), geen meervoud of verkleinwoord (witten, blauws)
const NL_KLEUR = new Set(['rood', 'wit', 'geel', 'groen', 'blauw', 'zwart', 'oranje', 'paars', 'roze', 'grijs', 'bruin']);
const NL_LANG = /^(.*[^aeiou])?(aa|ee|oo|uu)([^aeiouyj])$/;          // lange klinker + één medeklinker: boom, maag, been
const nlZv = x => x.replace(/s$/, 'z').replace(/f$/, 'v');
function nlMeervouden(w) {
  const r = [];
  if (NL_ONREGELMATIG[w]) return NL_ONREGELMATIG[w];
  // samenstelling: het laatste deel bepaalt het meervoud (toeslag/toeslagen, werkdag/werkdagen, fietspad/fietspaden).
  // Voorstuk minstens 3 letters en niet op ge-/be- (geslot, beweg, opgeslag zijn werkwoordstammen; keuring K2)
  if (!NL_GEEN_SAMEN.has(w)) for (let i = 3; i <= w.length - 3; i++) { const st = w.slice(i), vs = w.slice(0, i);
    if (NL_ONREGELMATIG[st] && !/(?:ge|be)$/.test(vs)) return NL_ONREGELMATIG[st].map(x => vs + x); }
  if (nlOpOr(w)) return [w + 'en', w + 's'];
  if (/heid$/.test(w)) return [w.slice(0, -4) + 'heden'];
  if (nlOnbeklemtoond(w) || /(?:je)$/.test(w)) return [w + 's'];   // tafels, vaders, bezems, lampjes
  if (/[aiouy]$/.test(w)) return [w + 's'];                                          // auto's (zonder apostrof)
  if (/e$/.test(w)) return [w + 's', w + 'n'];                                       // ziektes, ziekten, bacterie(e)n
  let m = w.match(NL_LANG); if (m) return [(m[1] || '') + m[2][0] + nlZv(m[3]) + 'en'];  // bomen, magen, benen
  m = NL_KORT.exec(w); if (m) return [w + m[3] + 'en'];                              // ballen, mollen, katten
  r.push(w + 'en'); const z = nlZv(w); if (z !== w) r.push(z + 'en');                // lampen, huizen, brieven
  return r;
}
function nlVerkleinwoorden(w) {
  const r = [];
  if (NL_KORT.test(w) && /[lnrm]$/.test(w) || /[aeiou]ng$/.test(w)) r.push((/ng$/.test(w) ? w : w + w.slice(-1)) + 'etje');   // balletje, kammetje, ringetje
  if (/m$/.test(w) && !NL_KORT.test(w)) r.push(w + 'pje', w + 'etje');                // boompje, bloempje, bloemetje (niet lampje van lam)
  if (/(?:[aeiouy]|[aeiou][lnrw]|[lnr]w|e[lnr])$/.test(w) && !NL_KORT.test(w)) r.push(w + 'tje');   // stoeltje, deurtje, tafeltje, beentje
  if (/(?:[aiouy])$/.test(w)) r.push(w + w.slice(-1) + 'tje');                        // autootje
  if (/[bcdfgkpstxz]$/.test(w)) r.push(w + 'je');                                     // lampje, hartje, lichtje
  return r.concat(r.map(x => x + 's'));
}
function nlEvorm(w) {                                                                 // rode, witte, groene
  let m = w.match(NL_LANG); if (m) return (m[1] || '') + m[2][0] + nlZv(m[3]) + 'e';
  m = NL_KORT.exec(w); if (m) return w + m[3] + 'e';
  return /[^aeiouy]$/.test(w) ? nlZv(w) + 'e' : w;
}
function nlVormen(b) { if (b.length < 3) return new Set([b]); if (NL_KLEUR.has(b)) return new Set([b, nlEvorm(b)]); return new Set([b, ...nlMeervouden(b), ...nlVerkleinwoorden(b), nlEvorm(b)]); }
function nlGrondwoorden(x) {                                                          // mogelijke grondwoorden van een vorm
  const s = new Set([x]), voeg = y => { if (y && y.length >= 3) { s.add(y); s.add(y.replace(/z$/, 's').replace(/v$/, 'f')); } };
  const kaal = x.replace(/s$/, '');
  [/etje$/, /pje$/, /tje$/, /je$/].forEach(re => { if (re.test(kaal)) { const y = kaal.replace(re, ''); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); if (/(.)\1$/.test(y.slice(0, -1) + 'x')) { } } });
  if (/heden$/.test(x)) voeg(x.slice(0, -5) + 'heid');
  if (/en$/.test(x)) { const y = x.slice(0, -2); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); const m = y.match(/^(.*[^aeiou])?([aeiou])([^aeiou])$/); if (m) voeg((m[1] || '') + m[2] + m[2] + m[3]); }
  if (/n$/.test(x)) voeg(x.slice(0, -1));
  if (/s$/.test(x)) voeg(x.slice(0, -1));
  if (/e$/.test(x)) { const y = x.slice(0, -1); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); const m = y.match(/^(.*[^aeiou])?([aeiou])([^aeiou])$/); if (m) voeg((m[1] || '') + m[2] + m[2] + m[3]); }
  return s;
}
// getallen in woorden altijd precies (zeven is ook het meervoud van zeef)
const NL_GETAL = /^(?:nul|een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig|honderd|duizend|miljoen|miljard|eerste|tweede|derde|vierde|vijfde|zesde|zevende|achtste|negende|tiende|helft|kwart)$/;
function nlZelfdeWoord(t, g) {
  if (t === g) return true; if (t.length < 3 || g.length < 3 || NL_GETAL.test(t) || NL_GETAL.test(g)) return false;
  for (const b of new Set([...nlGrondwoorden(t), ...nlGrondwoorden(g)])) { const v = nlVormen(b); if (v.has(t) && v.has(g)) return true; }
  return false;
}
const ECHTWOORDEN = new Set('/*ECHTWOORDEN*/'.split(' '));
const STRENG_IN = new Set(['6M3-g', '2V2-film-haaientanden-n2', '3B1-x3', '4F2-z3']);   // langer/lager, voorrang verlenen/verleden, ijs/ijsjes (keuring 16)
const RICHTING_WOORD = /^(?:links|rechts|linksaf|rechtsaf|rechtdoor|linksom|rechtsom|voor|achter|boven|onder|noord|oost|zuid|west|noorden|oosten|zuiden|westen|links-|rechts-)$/;
function invulWoorden(x) { return normInvul(x).normalize('NFD').replace(/\p{M}/gu, '').replace(/'/g, '').replace(/[.!?;:]+$/, '').replace(/^(?:de|het|een|t)\s+/, '').split(/[\s/]+/).filter(Boolean); }
let ALLE_INVUL = null;
// alle woorden die ergens in Verkeer staan (vragen, keuzes, antwoorden, uitleg)
function alleInvul() {
  if (!ALLE_INVUL) {
    ALLE_INVUL = new Set(); const voeg = x => { if (typeof x === 'string') invulWoorden(x.replace(/<[^>]+>/g, ' ').replace(/[^\p{L}\s'-]+/gu, ' ')).forEach(w => ALLE_INVUL.add(w)); };
    Object.values(VRAGEN).forEach(v => { if (!v) return; [v.v, v.sub, v.u].forEach(voeg); [].concat(v.a || [], v.o || []).forEach(voeg); });
  }
  return ALLE_INVUL;
}
function eenLetterAnders(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
// Ronde 27-12 (keuring 16): een goed antwoord in andere woorden telt goed.
// - "ik/mijn/zijn/haar/jouw" vooraan weg ("ik stop", "mijn linkerhand", "zijn scherm"), daarna ook een lidwoord
// - een voorzetsel uit de vraag vooraan weg ("Voor wie …?" -> "voor voetgangers", "Verkeer van … gaat voor" -> "van rechts")
// - woorden die al vóór het gat staan mogen erbij ("De dode …" -> "dode hoek", "de witte …" -> "witte streep")
// - kant: linkerkant/aan de linkerkant = links, rechterkant = rechts, "linker hand" = linkerhand
// - bij een kleurvraag mag "licht/lamp/lampje" achter de kleur ("rood licht", "rode lamp")
const VNW_VOOR = /^(?:ik|mijn|zijn|haar|jouw|hij|ze|zij)$/, LIDW = /^(?:de|het|een|t)$/;
const VZ_VOOR = ['voor', 'naar', 'van', 'bij', 'op', 'aan', 'in', 'met'];
const KLEUR_BIJV = { rode: 'rood', witte: 'wit', gele: 'geel', groene: 'groen', oranje: 'oranje', blauwe: 'blauw' };
function kantWoorden(w, alleenSamen) {
  w = w.slice(); for (let i = 0; i + 1 < w.length; i++) if (/^(linker|rechter)$/.test(w[i])) { w.splice(i, 2, w[i] + w[i + 1]); }
  if (alleenSamen) return w;
  if (w.length === 2 && w[0] === 'naar' && /^(links|rechts|linkerkant|rechterkant)$/.test(w[1])) w = w.slice(1);   // "naar links" bij welke kant
  if (w.length >= 2 && /^(aan|naar)$/.test(w[0]) && /kant$/.test(w[w.length - 1])) w = w.slice(1);
  if (w.length >= 2 && LIDW.test(w[0]) && /kant$/.test(w[w.length - 1])) w = w.slice(1);
  return w.map(x => x === 'linkerkant' ? 'links' : x === 'rechterkant' ? 'rechts' : x);
}
function invulRuim(q, w, wb) {
  const vraag = invulWoorden(String(q.v || '').replace(/<[^>]+>/g, ' ').replace(/[^\p{L}\s…]+/gu, ' ').replace(/…/g, ' … '));
  let n = 0;
  while (w.length > 1 && n++ < 4) {
    if (VNW_VOOR.test(w[0]) && !VNW_VOOR.test(wb[0])) { w = w.slice(1); continue; }
    if (LIDW.test(w[0]) && !LIDW.test(wb[0])) { w = w.slice(1); continue; }
    if (VZ_VOOR.includes(w[0]) && w[0] !== wb[0] && (/aan welke kant/i.test(String(q.v || '')) || vraag.some((x, i) => x === w[0] && /^(wie|wat|welke|waar|hoe)$/.test(vraag[i + 1] || '')) || vraag[vraag.indexOf('…') - 1] === w[0])) { w = w.slice(1); continue; }   // voorzetsel voor een vraagwoord ("Voor wie …?") of vlak voor het gat ("van …")
    break;
  }
  const gat = vraag.indexOf('…');
  if (gat > 0 && w.length > wb.length) {
    for (let k = Math.min(3, gat, w.length - 1); k >= 1; k--) {
      const voor = vraag.slice(gat - k, gat);
      if (voor.every((x, i) => x === w[i] || nlZelfdeWoord(x, w[i]))) { w = w.slice(k); break; }
    }
  }
  if (/\bkleur\b/i.test(String(q.v || '')) && /lamp|licht/i.test(String(q.v || '')) && w.length === 2 && /^(licht|lamp|lampje|lampen|lichtje)$/.test(w[1]) && !(wb.length === 2)) w = [KLEUR_BIJV[w[0]] || w[0]];
  if (vraag.includes('…') && vraag[vraag.indexOf('…') - 1] === 'van' && w[0] === 'naar') return w;   // "naar rechts" is geen antwoord op "van …"
  return /\bhand\b/i.test(String(q.v || '')) ? kantWoorden(w, true) : kantWoorden(w);   // bij "welke hand" is linkerkant geen hand
}
function invulSoepel(q, keuze) {
  if (q.streng || STRENG_IN.has(q.id) || /\d/.test(String(keuze))) return false;
  const wa = invulWoorden(keuze); if (!wa.length) return false;
  return q.a.some(x => {
    if (/\d/.test(x)) return false; const wb = invulWoorden(x); let w = wa.slice();
    if (w[0] === 'je' && wb[0] !== 'je') w = invulWoorden(w.slice(1).join(' '));
    if (w.length > 1 && w[w.length - 1] === 'aan' && wb[wb.length - 1] !== 'aan') w = w.slice(0, -1);
    w = invulRuim(q, w, wb); const wk = kantWoorden(wb);
    if (!w.length || w.length !== wk.length) return false;
    let tik = 0;
    return w.every((y, i) => {
      const z = wk[i]; if (y === z) return true;
      if (RICHTING_WOORD.test(y) || RICHTING_WOORD.test(z)) return false;
      if (nlZelfdeWoord(y, z)) return true;
      if (tik === 0 && z.length >= 6 && y[0] === z[0] && eenLetterAnders(y, z) && !ECHTWOORDEN.has(y) && !alleInvul().has(y)) { tik++; return true; }
      return false;
    });
  });
}
// Getalvragen (25-12, Sander: "dertig" bij 30 telde fout): getallen in woorden tellen als cijfers, en een eenheid of het
// zelfstandig naamwoord uit de vraag erachter mag ("30km", "30 kilometer per uur", "16 jaar oud", "2 mensen", "24 min.").
// Alleen als zowel het antwoord als het goede antwoord daarna één getal zijn; tijden (8.05) blijven precies.
const GETAL_EEN = { nul: 0, een: 1, één: 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6, zeven: 7, acht: 8, negen: 9 };
const GETAL_TIEN = { tien: 10, elf: 11, twaalf: 12, dertien: 13, veertien: 14, vijftien: 15, zestien: 16, zeventien: 17, achttien: 18, negentien: 19 };
const GETAL_TIENTAL = { twintig: 20, dertig: 30, veertig: 40, vijftig: 50, zestig: 60, zeventig: 70, tachtig: 80, negentig: 90 };
function getalWoord(w) {
  w = w.replace(/ë/g, 'e').replace(/\s+/g, '');
  const onder100 = x => { if (x === '') return 0; if (x in GETAL_EEN) return GETAL_EEN[x]; if (x in GETAL_TIEN) return GETAL_TIEN[x]; if (x in GETAL_TIENTAL) return GETAL_TIENTAL[x];
    const m = x.match(/^(een|twee|drie|vier|vijf|zes|zeven|acht|negen)en(twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)$/); return m ? GETAL_EEN[m[1]] + GETAL_TIENTAL[m[2]] : null; };
  const h = w.match(/^(.*?)honderd(.*)$/);
  if (h) { const v = h[1] === '' ? 1 : onder100(h[1]), r = onder100(h[2]); return v == null || r == null || v < 1 || v > 9 ? null : v * 100 + r; }
  const n = onder100(w); return w === '' ? null : n;
}
// Eenheden per soort: een eenheid die het kind erachter zet, moet de gevraagde soort zijn (keuring 16: "2 minuten" bij seconden is fout).
// De gevraagde soort staat in het goede antwoord of in de vraag; "hoe hard" = km per uur, "hoe oud"/"leeftijd" = jaar.
const GETAL_SOORT = [['km', /(?:kilometers?|km)(?:\s*(?:per uur|\/u|\/h|p\/u))?/g], ['m', /\bmeters?\b|\bm\b/g], ['min', /\bminuten\b|\bminuut\b|\bmin\b\.?/g],
  ['sec', /\bseconden\b|\bseconde\b|\bsec\b\.?|\bs\b/g], ['jaar', /\bjaar oud\b|\bjaar\b/g], ['promille', /\bpromille\b/g], ['uur', /\buur\b/g]];
const GETAL_WOORD = /\b(?:mensen|personen|weggebruikers|fietsers|fietsen|verkeersdoden|keer)\b/g;
function getalDelen(s) {
  let x = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/(\d)([a-z])/g, '$1 $2'); const soort = new Set();
  for (const [k, re] of GETAL_SOORT) x = x.replace(re, () => { soort.add(k); return ' '; });
  x = x.replace(GETAL_WOORD, ' ').replace(/[.!]+\s*$/, '').replace(/\s+/g, ' ').trim();
  let n = null; if (/^\d+(?:[.,:]\d+)?$/.test(x)) n = x.replace(/[,:]/, '.').replace(/^0+(?=\d)/, ''); else if (/^[a-zë ]+$/.test(x)) { const w = getalWoord(x); n = w == null ? null : String(w); }
  return { n, soort };
}
function getalKern(s) { return getalDelen(s).n; }
function gevraagdeSoort(q, n) {
  // met n: alleen eenheden van goede antwoorden met datzelfde getal ("1 km" bij 1000 maakt "1000 km" niet goed)
  const s = new Set(); q.a.forEach(x => { const d = getalDelen(x); if (n == null || d.n === n) d.soort.forEach(k => s.add(k)); });
  const v = String(q.v || '').toLowerCase();
  if (/hoe hard|snelheid/.test(v)) s.add('km');
  if (/hoe oud|leeftijd/.test(v)) s.add('jaar');
  if (/hoe laat/.test(v)) s.add('uur');
  if (/hoeveel promille/.test(v)) s.add('promille');
  if (/\d+ meter of \d+ meter/.test(v)) s.add('m');
  const h = v.match(/hoeveel (kilometers?|km|meters?|minuten|seconden|jaar|uur)\b/); if (h) s.add(/^k/.test(h[1]) ? 'km' : /^me/.test(h[1]) ? 'm' : h[1] === 'minuten' ? 'min' : h[1] === 'seconden' ? 'sec' : h[1] === 'uur' ? 'uur' : 'jaar');
  return s;
}
// een getal met een eenheid van een andere soort dan gevraagd is fout, ook als normInvul de eenheid weghaalt ("45 jaar" bij hoe hard)
function verkeerdeEenheid(q, keuze) { const k = getalDelen(keuze); if (k.n == null || !k.soort.size) return false; const g = gevraagdeSoort(q, q.a.some(x => getalKern(x) === k.n) ? k.n : undefined); return ![...k.soort].every(x => g.has(x)); }
function invulGetal(q, keuze) {
  const k = getalDelen(keuze); if (k.n == null || !q.a.some(x => getalKern(x) === k.n)) return false;
  if (!k.soort.size) return true; const g = gevraagdeSoort(q, k.n); return [...k.soort].every(x => g.has(x));
}
// "het is X", "dat is X", "ik denk X" telt als X (leerroute ronde 28-12, punt 7; zoals zonderInleiding in de motorvakken).
// Alleen als geen enkel goed antwoord zelf zo begint.
const INLEIDING = /^\s*(ik denk dat|ik denk|het antwoord is|het is|dat is|dit is|het zijn|dat zijn)\s+(?=\S)/i;
function zonderInleiding(q, keuze) {
  if (typeof keuze !== 'string' || !INLEIDING.test(keuze)) return keuze;
  if ([].concat(q.a).some(x => INLEIDING.test(String(x)))) return keuze;
  return keuze.replace(INLEIDING, '');
}
function controleer(q, keuze) {
  const t = q.t || 'mk';
  if (t === 'in') keuze = zonderInleiding(q, keuze);
  if (t === 'mm') return Array.isArray(keuze) && keuze.slice().sort().join() === q.a.slice().sort().join();
  if (t === 'in') return !verkeerdeEenheid(q, keuze) && (q.a.some(x => normInvul(x) === normInvul(keuze)) || invulGetal(q, keuze) || invulSoepel(q, keuze));
  if (t === 'volg') return Array.isArray(keuze) && keuze.join() === q.o.map((_, k) => k).join();
  if (t === 'route') return Array.isArray(keuze) && keuze.map(String).join('|') === q.a.join('|');
  return keuze === q.a;
}
function goedeKeuze(q) { const t = q.t || 'mk'; return t === 'in' ? (q.toon || q.a[0]) : t === 'volg' ? q.o.map((_, k) => k) : q.a; }
function fouteKeuze(q) {
  const t = q.t || 'mk';
  if (t === 'in') return 'weet ik niet';
  if (t === 'mm') return [q.o.findIndex((_, k) => !q.a.includes(k))];
  if (t === 'volg') return q.o.map((_, k) => k).reverse();
  if (t === 'route') { const r = q.a.slice(); r[r.length - 1] = q.o.find(x => x !== q.a[q.a.length - 1] && x !== q.a[q.a.length - 2]); return r; }
  return (q.a + 1) % q.o.length;
}
// Keuzes die een plaatje zijn: 'bord:<id>' (een verkeersbord) of 'beeld:<nr>' (tekening nr uit q.beelden, vorm "kies het goede plaatje").
// Plaatjes lezen we nooit voor: herkennen is juist de opdracht.
const isPlaatje = o => /^(bord|beeld):/.test(String(o));
function plaatjeSvg(q, o, klein) { o = String(o); if (o.startsWith('bord:')) return bordSvg(o.slice(5), klein ? 44 : undefined); const b = q.beelden[+o.slice(6)]; return '<span class="plaatje"' + (b && b.alt ? ' role="img" aria-label="' + esc(b.alt) + '"' : '') + '>' + beeldSvg(b) + '</span>'; }
function antwTekst(q, keuze) {
  const t = q.t || 'mk', o = k => isPlaatje(q.o[k]) ? plaatjeSvg(q, q.o[k], true) : esc(q.o[k]);
  if (keuze == null) return '<i>geen antwoord</i>';
  if (t === 'in') return esc(keuze) + (q.eenheid ? ' ' + esc(q.eenheid) : '');
  if (t === 'route') return keuze.length ? keuze.map(id => 'plek ' + esc(id)).join(' → ') : '<i>niets gekozen</i>';
  if (t === 'mm' || t === 'volg') return keuze.length ? keuze.map(o).join(t === 'volg' ? ' → ' : ', ') : '<i>niets gekozen</i>';
  return o(keuze);
}
function goedTekst(q) { return antwTekst(q, goedeKeuze(q)); }

// ---------- hulpjes ----------
function schud(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
let STEM = null, AC = null;
function kiesStem() { try { const v = speechSynthesis.getVoices(); STEM = v.find(x => /^nl[-_]NL/i.test(x.lang)) || v.find(x => /^nl/i.test(x.lang)) || null; } catch (e) { } }
try { speechSynthesis.onvoiceschanged = kiesStem; kiesStem(); } catch (e) { }
// voorlezen met de stem Aoede (aoede.js, via de server van Op Niveau), met meeloopbalk; lukt dat niet, dan de stem van het apparaat.
// alleenApparaat: tekst met iets persoonlijks (zoals de naam van het kind) gaat nooit naar de server.
// Uitspraak voor de voorleesstem: de tekst op het scherm blijft gelijk, alleen wat Aoede hoort verandert
// (afkortingen, telefoonnummers, tijden en rekentekens). tools/stem-zinnen.js gebruikt dezelfde functie.
const UUR_WOORD = ['twaalf', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf'];
function tijdWoorden(h, m) {
  const u = x => UUR_WOORD[x % 12], v = h + 1;
  if (m === 0) return u(h) + ' uur';
  if (m === 15) return 'kwart over ' + u(h);
  if (m === 30) return 'half ' + u(v);
  if (m === 45) return 'kwart voor ' + u(v);
  if (m < 15) return m + ' over ' + u(h);
  if (m < 30) return (30 - m) + ' voor half ' + u(v);
  if (m < 45) return (m - 30) + ' over half ' + u(v);
  return (60 - m) + ' voor ' + u(v);
}
// zet een punt achter een stukje voorleestekst zonder leesteken, zodat de stem er een pauze houdt
function zinEind(x) { x = String(x).trim(); return /[.!?]$/.test(x) ? x : x + '.'; }
// de instructie bij een vraagsoort alleen voorlezen als de vraag zelf geen instructie heeft
function soortZin(q, t) { return /\b(Typ|Kies|Zet|Tik|Sleep)\b/.test((q.v || '') + ' ' + (q.sub || '')) ? '' : (SOORTUITLEG[t] || ''); }
function uitspraak(t) {
  return String(t)
    .replace(/\s*…(\.?)/g, ' puntje puntje puntje$1')
    .replace(/\b([01]?\d|2[0-3])\.([0-5]\d)(?: uur)?\b/g, (x, h, m) => tijdWoorden(+h, +m))
    .replace(/(\d) × (\d)/g, '$1 keer $2').replace(/(\d) : (\d)/g, '$1 gedeeld door $2').replace(/(\d) = (\d)/g, '$1 is $2')
    .replace(/\b0900-8844\b/g, 'nul negenhonderd, achtentachtig vierenveertig')
    .replace(/\b112\b/g, 'één, één, twee')
    .replace(/\bkm\b/g, 'kilometer')
    .replace(/\bAM\b/g, 'aa-em').replace(/\bWA\b/g, 'wee-aa').replace(/\bov-pas/g, 'oo-vee-pas')
    .replace(/\(brom\)fietsers/g, 'fietsers en bromfietsers').replace(/\(fat\)bike/g, 'fiets of fatbike')
    .replace(/\bNIET\b/g, 'niet');
}
function zeg(t, alleenApparaat) { if (!S.stem) return;
  t = uitspraak(t);
  if (!alleenApparaat && typeof aoedeLees === 'function') { aoedeLees([{ taal: 'nl', t }], { tempo: .92, aoedeTempo: 1, stem: () => STEM }); return; }
  try { aoedeStop(); } catch (e) { } try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'nl-NL'; if (STEM) u.voice = STEM; u.rate = .92; speechSynthesis.speak(u); } catch (e) { } }
function piep(s) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, n = s === 'goed' ? [660, 990] : s === 'ster' ? [523, 659, 784, 1047] : s === 'tik' ? [880] : [300, 220]; n.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = s === 'fout' ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .08); g.gain.exponentialRampToValueAtTime(.14, t + i * .08 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .08 + .2); o.connect(g); g.connect(AC.destination); o.start(t + i * .08); o.stop(t + i * .08 + .22); }); } catch (e) { } }
function melding(t, ms) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms || 2400); }   // aoede.js: 'Voorlezen lukt nu even niet' (gelijk aan de motorvakken)
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
const $ = s => document.querySelector(s);
