/* ===== Voorrangsmotor: wie mag eerst? (RVV 1990, artikelen 15, 16, 18 en 53/54) =====
   Gebruikt voor de kruispuntvragen. Elke situatie wordt eerst door deze motor nagerekend;
   alleen situaties met één duidelijke volgorde komen in de app. */
const TEGENOVER = { n: 'z', z: 'n', o: 'w', w: 'o' };
const RECHTS_VAN = { z: 'o', o: 'n', n: 'w', w: 'z' }; // wie van 'z' komt (naar het noorden rijdt), heeft 'o' aan zijn rechterhand
const WINDNAAM = { n: 'boven', z: 'onder', o: 'rechts', w: 'links' };
const NAARNAAM = { rd: 'rechtdoor', l: 'linksaf', r: 'rechtsaf' };
const SOORTNAAM = { auto: 'de auto', fiets: 'de fietser', brommer: 'de bromfietser', vrachtwagen: 'de vrachtwagen', bus: 'de bus', tram: 'de tram', ambulance: 'de ambulance' };

function opHoofdweg(k, w) { return k.soort === 'voorrang' && (k.hoofd || 'nz').includes(w.van); }
function opRotonde(k, w) { return !!w.opRotonde; }
// geeft [winnaar, reden] terug voor twee weggebruikers, of null als ze elkaar niet hinderen (mogen tegelijk)
// of 'onduidelijk' als de app deze combinatie niet gebruikt
// Rijden twee weggebruikers elkaar in de weg? Elke arm heeft op de rand van het kruispunt een punt waar je
// binnenkomt en een punt waar je wegrijdt (rechts rijden). Twee banen hinderen elkaar als ze naar dezelfde arm
// gaan of als hun lijnen elkaar snijden.
const ARM_NR = { n: 0, o: 1, z: 2, w: 3 };
function doelArm(w) { return w.naar === 'rd' ? TEGENOVER[w.van] : w.naar === 'r' ? RECHTS_VAN[w.van] : TEGENOVER[RECHTS_VAN[w.van]]; }
function hinderen(a, b, k) {
  const da = doelArm(a), db = doelArm(b);
  // met fietspaden rijden een fietser en een auto naar dezelfde arm elk op hun eigen strook
  const fiets = w => w.soort === 'fiets' || w.soort === 'brommer' && w.fietspad;
  if (da === db) return !(k && k.fietspaden && fiets(a) !== fiets(b));
  const p = [ARM_NR[a.van] * 2, ARM_NR[da] * 2 + 1], q = [ARM_NR[b.van] * 2, ARM_NR[db] * 2 + 1];
  const tussen = x => { const [l, h] = p[0] < p[1] ? p : [p[1], p[0]]; return x > l && x < h; };
  return tussen(q[0]) !== tussen(q[1]);
}
function voorrangPaar(k, a, b) {
  // 1. Uitrit of onverharde weg: wie daar vandaan komt, laat iedereen voorgaan
  const uit = w => k.uitrit === w.van || k.onverhard === w.van;
  if (uit(a) !== uit(b)) return uit(a) ? [b, k.uitrit === a.van ? 'uitrit' : 'onverhard'] : [a, k.uitrit === b.van ? 'uitrit' : 'onverhard'];
  // 2. Rotonde met haaientanden: wie op de rotonde rijdt, gaat voor
  if (k.soort === 'rotonde') {
    const ra = opRotonde(k, a), rb = opRotonde(k, b);
    if (ra !== rb) { if (k.haaientanden === false) return [ra ? b : a, 'rotonde-rechts']; return [ra ? a : b, 'rotonde']; }
    if (ra && rb) return null;
    if (k.haaientanden !== false) return null; // twee mensen die de rotonde op willen, hinderen elkaar niet
  }
  // Banen die elkaar niet raken: allebei tegelijk rijden mag, dus geen volgordevraag (niet bij een uitrit, die wacht altijd)
  if (k.soort !== 'rotonde' && !a.opRotonde && !b.opRotonde && !hinderen(a, b, k)) return null;
  // 3. Voorrangsweg: wie op de voorrangsweg rijdt, gaat voor
  if (k.soort === 'voorrang') { const ha = opHoofdweg(k, a), hb = opHoofdweg(k, b); if (ha !== hb) return [ha ? a : b, 'hoofdweg']; }
  // 4. Tram gaat voor (behalve als de tram zelf voorrang moet geven: dat is hierboven al geregeld)
  if ((a.soort === 'tram') !== (b.soort === 'tram')) return [a.soort === 'tram' ? a : b, 'tram'];
  // 5. Tegenover elkaar: afslaan laat rechtdoor voorgaan; linksaf laat ook rechtsaf voorgaan (die combinatie gebruiken we niet)
  if (TEGENOVER[a.van] === b.van) {
    const la = a.naar === 'l', lb = b.naar === 'l';
    if (la && lb) return null;           // twee keer linksaf: voor elkaar langs
    if (!la && !lb) return null;         // rechtdoor/rechtsaf tegenover elkaar: geen botsing
    const links = la ? a : b, ander = la ? b : a;
    if (ander.naar === 'r') return 'onduidelijk';
    return [ander, 'afslaan'];
  }
  // 6. Haaks op elkaar: verkeer van rechts gaat voor
  if (RECHTS_VAN[a.van] === b.van) return [b, 'rechts'];
  if (RECHTS_VAN[b.van] === a.van) return [a, 'rechts'];
  return null;
}
// volgorde berekenen; geeft { volgorde:[...], stappen:[[winnaar, verliezer, reden]] } of null als er geen eenduidige volgorde is
function voorrangVolgorde(k) {
  const wie = k.wie.filter(w => w.soort !== 'voetganger');
  const paren = [];
  for (let i = 0; i < wie.length; i++) for (let j = i + 1; j < wie.length; j++) {
    const r = voorrangPaar(k, wie[i], wie[j]);
    if (r === 'onduidelijk') return null;
    if (!r) return null; // tegelijk: geen eenduidige volgorde, deze situatie gebruiken we niet
    paren.push([r[0], r[0] === wie[i] ? wie[j] : wie[i], r[1]]);
  }
  const volg = [], rest = wie.slice();
  while (rest.length) {
    const vrij = rest.filter(w => !paren.some(([win, ver]) => ver === w && rest.includes(win)));
    if (vrij.length !== 1) return null; // cirkel of tegelijk
    volg.push(vrij[0]); rest.splice(rest.indexOf(vrij[0]), 1);
  }
  return { volgorde: volg, paren };
}
const REDEN = {
  uitrit: 'Wie uit een uitrit komt, laat al het andere verkeer voorgaan',
  onverhard: 'Wie van een onverharde weg komt, laat de verharde weg voorgaan',
  rotonde: 'Op deze rotonde staan haaientanden. Wie al op de rotonde rijdt, gaat voor',
  'rotonde-rechts': 'Deze rotonde heeft geen haaientanden. Dan gaat verkeer van rechts voor',
  hoofdweg: 'Wie op de voorrangsweg rijdt, gaat voor. Bij haaientanden verleen je voorrang',
  tram: 'De tram gaat voor',
  afslaan: 'Afslaand verkeer laat tegemoetkomend verkeer dat rechtdoor gaat voor',
  rechts: 'Verkeer van rechts gaat voor',
};
function wieNaam(w) { return w.l + ' (' + (SOORTNAAM[w.soort] || w.soort) + ')'; }
function voorrangUitleg(k, res) {
  const st = res.volgorde;
  const zinnen = [];
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1]; const p = res.paren.find(([win, ver]) => win === a && ver === b);
    if (p) zinnen.push(a.l + ' gaat voor ' + b.l + '. ' + REDEN[p[2]] + '.');
    else { const q = res.paren.find(([win, ver]) => ver === b && st.indexOf(win) <= i); if (q) zinnen.push(q[0].l + ' gaat voor ' + b.l + '. ' + REDEN[q[2]] + '.'); }
  }
  return zinnen.join(' ');
}

// ---------- vaste, nagerekende kruispuntvragen maken ----------
// Een kleine willekeurgenerator met vast zaadje, zodat de vragen (en hun id's) altijd hetzelfde zijn.
function zaadRnd(z) { let x = z >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
function permutaties(a) { if (a.length <= 1) return [a]; const u = []; a.forEach((x, i) => permutaties(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => u.push([x].concat(p)))); return u; }
// soorten: welke weggebruikers mogen voorkomen; vormen: welke kruispunten
function maakVoorrangVragen(opties) {
  const { zaad, aantal, ld, vormen, soorten, n = [2, 3], prefix } = opties;
  const rnd = zaadRnd(zaad), kies = a => a[Math.floor(rnd() * a.length)];
  const uit = [], gezien = new Set();
  let pogingen = 0, drie = 0;
  while (uit.length < aantal && pogingen++ < 20000) {
    const vorm = kies(vormen);
    const k = { soort: vorm === 'rotonde' || vorm === 'rotonde-zonder' ? 'rotonde' : vorm === 'voorrang' || vorm === 'voorrang-t' ? 'voorrang' : 'gelijk', wie: [] };
    if (vorm === 'rotonde-zonder') k.haaientanden = false;
    if (vorm === 'voorrang' || vorm === 'voorrang-t') k.hoofd = kies(['nz', 'wo']);
    if (vorm === 't' || vorm === 'voorrang-t') { const weg = kies(['n', 'o', 'z', 'w']); k.armen = ['n', 'o', 'z', 'w'].filter(a => a !== weg); if (k.hoofd) k.hoofd = weg === 'n' || weg === 'z' ? 'wo' : 'nz'; }
    if (vorm === 'tram') k.tram = kies(['nz', 'wo']);
    if (vorm === 'uitrit') k.uitrit = kies(['w', 'o']);
    if (vorm === 'onverhard') k.onverhard = kies(['w', 'o', 'n']);
    if (rnd() < 0.5) k.fietspaden = true;
    const armen = (k.armen || ['n', 'o', 'z', 'w']).slice();
    const hoeveel = kies(n); if (hoeveel > armen.length) continue;
    const vanaf = []; const pool = armen.slice();
    for (let i = 0; i < hoeveel; i++) vanaf.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    const letters = ['A', 'B', 'C', 'D'];
    let ok = true;
    vanaf.forEach((van, i) => {
      let soort = kies(soorten);
      if (vorm === 'tram' && i === 0 && k.tram.includes(van)) soort = 'tram';
      else if (soort === 'tram') soort = 'auto';
      if (k.uitrit === van || k.onverhard === van) soort = soort === 'vrachtwagen' || soort === 'bus' ? 'auto' : soort;
      // mogelijke richtingen: niet een arm in die er niet is
      const naar = ['rd', 'l', 'r'].filter(r => { const doel = r === 'rd' ? TEGENOVER[van] : r === 'r' ? RECHTS_VAN[van] : TEGENOVER[RECHTS_VAN[van]]; return armen.includes(doel); });
      if (!naar.length) { ok = false; return; }
      let r = kies(naar); if (soort === 'tram') r = naar.includes('rd') ? 'rd' : (ok = false, 'rd');
      if (k.soort === 'rotonde' && soort === 'vrachtwagen') soort = 'auto';
      k.wie.push({ l: letters[i], soort, van, naar: r, kleur: KLEUREN[i] });
    });
    if (!ok) continue;
    // rotonde: de ene wil de rotonde op, de andere rijdt er al op en komt eraan
    if (k.soort === 'rotonde') {
      k.wie = k.wie.slice(0, 1); const a = k.wie[0];
      const s2 = kies(soorten.filter(x => x !== 'tram' && x !== 'vrachtwagen' && x !== 'bus')) || 'auto';
      if (k.fietspaden && (a.soort === 'fiets' || s2 === 'fiets')) k.fietspaden = false; // fietspad om de rotonde heen: andere regels, die vragen staan apart
      k.wie.push({ l: 'B', soort: s2, van: a.van, naar: 'rd', opRotonde: true, kleur: KLEUREN[1] });
      if (rnd() < 0.5) { k.wie[0].l = 'B'; k.wie[1].l = 'A'; k.wie.reverse(); }
    }
    const res = voorrangVolgorde(k); if (!res) continue;
    const sleutel = JSON.stringify(k); if (gezien.has(sleutel)) continue; gezien.add(sleutel);
    // de rotonde-tekening kan iemand op de rotonde niet netjes neerzetten: zet die dan op de rotonde zelf
    const goed = res.volgorde.map(w => w.l).join(' – ');
    const andere = permutaties(res.volgorde.map(w => w.l)).map(p => p.join(' – ')).filter(x => x !== goed);
    const fout = [];
    while (fout.length < Math.min(2, andere.length)) { const x = andere.splice(Math.floor(rnd() * andere.length), 1)[0]; fout.push(x); }
    const o = [goed].concat(fout); const opties2 = o.slice().sort();
    const id = prefix + '-' + (uit.length + 1);
    const vraag = k.soort === 'rotonde' ? 'Wie mag als eerste?' : 'In welke volgorde mogen ze gaan?';
    const wieTekst = k.wie.map(w => w.l + ' ' + (SOORTNAAM[w.soort] || w.soort).replace(/^de /, '') + (w.opRotonde ? ' rijdt al op de rotonde' : ' gaat ' + NAARNAAM[w.naar])).join(', ');
    // afwisseling: meerkeuze (alleen bij drie of meer), tik op wie eerst mag, of zet ze in de goede volgorde
    const variant = uit.length % 3, labels = k.wie.map(w => w.l).sort(), eerste = res.volgorde[0];
    const uitleg = voorrangUitleg(k, res) || (k.soort === 'rotonde' ? eerste.l + ' gaat voor. ' + REDEN[k.haaientanden === false ? 'rotonde-rechts' : 'rotonde'] + '.' : '');
    const basis = { id, ld, sub: wieTekst + '.', beeld: { kruis: k }, u: uitleg };
    if (k.soort === 'rotonde') {
      // grote ronde 22-12: minder meerkeuze, dus vaker tikken (twee van de drie)
      if (variant !== 2) uit.push(Object.assign(basis, { t: 'klik', v: 'Wie mag als eerste? Tik erop.', wat: 'wie als eerste mag', o: labels, a: labels.indexOf(eerste.l) }));
      else uit.push(Object.assign(basis, { t: 'mk', v: vraag, o: labels, a: labels.indexOf(eerste.l) }));
    } else if (k.wie.length < 3 || (drie % 3 === 1 && ++drie)) uit.push(Object.assign(basis, { t: 'klik', v: 'Wie mag als eerste? Tik erop.', wat: 'wie als eerste mag', o: labels, a: labels.indexOf(eerste.l) }));
    else if (drie++ % 3 === 2) uit.push(Object.assign(basis, { t: 'volg', v: 'Zet ze in de goede volgorde: wie eerst, wie daarna?', o: res.volgorde.map(w => w.l + ': ' + (SOORTNAAM[w.soort] || w.soort)) }));
    else uit.push(Object.assign(basis, { t: 'mk', v: vraag, o: opties2, a: opties2.indexOf(goed) }));
  }
  return uit;
}
