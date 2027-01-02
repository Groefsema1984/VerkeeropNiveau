/* ===== Klaar voor de lancering: noodrem, fouten oefenen, instaptoets, startscherm-app en dossier · © 2026 Op Niveau =====
   Eigen motor van Verkeer (de gedeelde motor van de andere vakken verandert niet). Afspraken met thread 20 (motor, dossier)
   en thread 12 (app): zie /mnt/project-files/onderwijskwaliteit/voorstellen/09-verkeer.md. */

// ---------- frustratie-noodrem ----------
// Drie keer achter elkaar fout in een oefenronde (bij elke vraag stond de uitleg erbij): dan zet de app dit leerdoel 2 dagen
// opzij (niet bij "Hier ga je verder") en wordt de rest van de ronde vragen die het kind al kan, zodat de ronde goed eindigt.
const NOODREM_RIJ = 3, NOODREM_DAGEN = 2, NOODREM_VRAGEN = 3;
function geparkeerd(ld) { return !!(S.park && S.park[ld.id] && Date.now() < S.park[ld.id]); }
function kanAl(ld, uitgesloten) {
  const kies = lds => schud([].concat(...lds.map(l => l.items))).filter(id => losseVraag(id) && !uitgesloten.has(id));
  const lager = LEERDOELEN.filter(l => l.id !== ld.id && l.n <= ld.n && !ldDicht(l));
  let pool = kies(lager).filter(id => stap(id) >= 2);                         // al gekend
  if (pool.length < NOODREM_VRAGEN) pool = pool.concat(kies(lager.filter(l => l.d === ld.d && l.n < ld.n)));   // makkelijker, zelfde soort
  if (pool.length < NOODREM_VRAGEN) pool = pool.concat(kies(lager.filter(l => l.n < ld.n || l.n === 1)));
  return [...new Set(pool)].slice(0, NOODREM_VRAGEN);
}
function noodrem() {
  if (!R || R.soort !== 'oef' || R.rem || !R.ld) return false;
  const tel = R.antw.filter(a => !VRAGEN[a.id].bij).slice(-NOODREM_RIJ);
  if (tel.length < NOODREM_RIJ || tel.some(a => a.goed)) return false;
  R.rem = true; S.park = S.park || {}; S.park[R.ld.id] = Date.now() + NOODREM_DAGEN * DAG;
  S.vast = (S.vast || []).filter(t => t > Date.now() - 14 * DAG).concat(Date.now()); bewaar();   // telt mee in de samenvatting voor de leerkracht (laatste 14 dagen)
  const rest = kanAl(R.ld, new Set(R.lijst));
  R.lijst = R.lijst.slice(0, R.i + 1).concat(spreidVormen(rest));
  if (S.school) gezinEvent({ t: 'signaal', soort: 'vastgelopen', niveau: R.ld.n, leerdoelen: R.ld.id, pGoed: 0 });
  toast('Even iets anders. Dit oefenen we over een paar dagen weer.');
  return true;
}

// ---------- leer van je fouten ----------
// Wat bij een toets, proefexamen of instaptoets fout ging, en wat bij het oefenen nog niet lukt (fout en daarna nog niet goed).
function foutenNu() { return Object.keys(S.w).filter(id => VRAGEN[id] && losseVraag(id) && S.w[id].f > 0 && stap(id) === 1 && S.w[id].r === 0 && !ldDicht(LD[VRAGEN[id].ld])); }
function teHerhalen() { return Object.keys(S.w).filter(id => VRAGEN[id] && !VRAGEN[id].bij && isDue(id) && !ldDicht(LD[VRAGEN[id].ld])); }
function startFouten(ids) {
  ids = spreidVormen(zonderTweelingen(schud(ids.filter(id => VRAGEN[id] && losseVraag(id))).sort((a, b) => (S.w[b] && S.w[b].zf ? 1 : 0) - (S.w[a] && S.w[a].zf ? 1 : 0))).slice(0, 10));   // zeker en fout eerst
  if (!ids.length) { toast('Er staan geen fouten klaar. Goed bezig!'); return; }
  R = { soort: 'oef', fouten: true, ld: null, lijst: ids, i: 0, antw: [], naam: 'Leer van je fouten' };
  if (typeof opnSlimVoorbij === 'function') opnSlimVoorbij(R);   /* ook herhalen stopt na de tijd van de Slimme Start (keuring 16) */
  go('spel');
}
function startHerhaal() {
  const ids = spreidVormen(zonderTweelingen(schud(teHerhalen())).slice(0, 10));
  if (!ids.length) { startFouten(foutenNu()); return; }
  R = { soort: 'oef', fouten: true, ld: null, lijst: ids, i: 0, antw: [], naam: 'Herhalen' };
  if (typeof opnSlimVoorbij === 'function') opnSlimVoorbij(R);
  go('spel');
}

// ---------- instaptoets (gratis instaptoets) ----------
// 12 vragen in 3 blokken van 4. Begin op het niveau van de groep of klas. 3 of 4 goed: het volgende blok een niveau hoger;
// 0 of 1 goed: een niveau lager. Uitslag: het hoogste niveau waar het kind 3 van de 4 goed had (anders een niveau onder de start).
const INSTAP_BLOK = 4, INSTAP_BLOKKEN = 3;
function instapBlok(n, al) {
  const per = DOMEINEN.map(([dm]) => schud([].concat(...ldVanNiveau(n).filter(l => l.d === dm).map(l => l.items)).filter(id => losseVraag(id) && !al.has(id)))).filter(p => p.length);
  const uit = []; let i = 0;
  const eerder = [...al];
  while (uit.length < INSTAP_BLOK && per.some(p => p.length)) { const p = per[i % per.length]; if (p.length) { const id = p.shift(); if (!heeftTweeling(id, eerder.concat(uit))) uit.push(id); } i++; }
  staartAnders(uit, [].concat(...per).filter(id => !heeftTweeling(id, eerder)));   // nooit 3x meerkeuze op rij, ook niet binnen het blok
  return spreidVormen(uit);
}
// Instaptoets opnieuw (Sander 28-12, gelijk in alle vakken): met een account (gezin of school) één keer per maand.
// Ging het niveau de vorige keer omhoog, dan mag het meteen weer. Een ouder kan het eerder toestaan (S.instapVrij: tijd
// van het toestaan, schrijft alleen de server). Zonder account (alleen dit apparaat, ook makerstoegang) altijd.
const INSTAP_WACHT = 30 * 864e5;
function instapMag() {
  const p = S.instap;
  if (!p || !p.t || !(S.gezin || S.school)) return { mag: true };
  if (S.instapVrij && S.instapVrij > p.t) return { mag: true, ouder: true };
  if (p.omhoog) return { mag: true };
  const vanaf = p.t + INSTAP_WACHT; return { mag: Date.now() >= vanaf, vanaf };
}
const instapVanafTekst = m => new Date(m.vanaf).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
function startInstap() {
  if (!instapMag().mag) { go('niveaus'); return; }
  const n = Math.min(6, Math.max(1, S.niveau || 1));
  R = { soort: 'instap', instap: { start: n, n, blok: 0, uitslag: [] }, lijst: instapBlok(n, new Set()), i: 0, antw: [], naam: 'Instaptoets' };
  go('spel');
}
// na elk blok van 4: het volgende blok kiezen. Geeft true als de ronde verder gaat.
function instapVerder() {
  if (!R || R.soort !== 'instap' || (R.i + 1) % INSTAP_BLOK) return false;
  const I = R.instap, blok = R.antw.slice(-INSTAP_BLOK), goed = blok.reduce((s, a) => s + (a.goed ? (a.zk === false && ['mk', 'pl', 'wn', 'route'].includes(VRAGEN[a.id].t || 'mk') ? 0.5 : 1) : 0), 0);   // twijfel en goed telt half bij kiesvragen (raden kan), zoals Rekenen
  I.uitslag.push({ n: I.n, goed }); I.blok++;
  if (I.blok >= INSTAP_BLOKKEN) return false;
  const volgend = goed >= 3 ? Math.min(6, I.n + 1) : goed <= 1 ? Math.max(1, I.n - 1) : I.n;
  const al = new Set(R.lijst); SPREID_STAART = R.lijst.slice(-2);   // ook over de blokgrens nooit 3x meerkeuze op rij (kwaliteitscontrole 1-1)
  let nieuw; try { nieuw = instapBlok(volgend, al); if (!nieuw.length) nieuw = instapBlok(I.n, al); } finally { SPREID_STAART = null; }
  I.n = volgend; R.lijst = R.lijst.concat(nieuw);
  return true;
}
function instapKlaar() {
  const I = R.instap, gehaald = I.uitslag.filter(b => b.goed >= 3).map(b => b.n);
  // geen blok gehaald: het laagste gespeelde niveau, en één lager als ook dat blok 0 of 1 goed had (kwaliteitscontrole 1-1, speel-verkeer)
  const laagste = I.uitslag.length ? I.uitslag.reduce((a, b) => b.n < a.n ? b : a) : null;
  const n = gehaald.length ? Math.max(...gehaald) : laagste ? Math.max(1, laagste.n - (laagste.goed <= 1 ? 1 : 0)) : Math.max(1, I.start - 1);
  const d = DOMEINEN.map(([dm]) => { const a = R.antw.filter(x => VRAGEN[x.id].ld && LD[VRAGEN[x.id].ld].d === dm); return a.length ? Math.round(100 * a.filter(x => x.goed).length / a.length) : null; });
  // met een account (ouder of school) laat de instaptoets het niveau nooit zakken: alleen omhoog (keuring 16, 25-12)
  const vast = (S.gezin || S.school) && S.niveau ? S.niveau : 0;
  const vorige = S.niveau, eerder = !!(S.instap && S.instap.t);
  S.instap = { n, d, t: Date.now() }; S.niveau = Math.max(n, vast); R.instapN = S.niveau;
  S.instap.omhoog = eerder && S.niveau > (vorige || 0);   // dan mag de volgende instaptoets meteen (instapMag)
}

// ---------- startscherm van de Op Niveau-app (zie opnapp.js) ----------
// Verkeer heeft 6 eigen niveaus. Op de gezamenlijke schaal (groep 3 = 1, groep 8 = 6, klas 1 = 7) telt de laagste groep
// van het niveau (afgesproken met thread 20): 1 groep 3-4 -> 1, 2 groep 5-6 -> 3, 3 groep 7 -> 5, 4 groep 8 -> 6, 5 klas 1-2 -> 7, 6 klas 3-4 -> 9.
const OPN_SCHAAL = [0, 1, 3, 5, 6, 7, 9];
const OPN_VAK = {
  id: 'verkeer', naam: 'Verkeer',
  // onderdelen voor de cirkels op het startscherm, vaste volgorde L, F, B, V, S, M
  delen: DOMEINEN.map(([, n]) => n),
  voortgang() {
    if (typeof S === 'undefined' || !S || !S.niveau) return null;
    const n = S.niveau, d = DOMEINEN.map(([dm]) => { const ids = idsVanDomein(dm, n); return ids.length ? pctGekend(ids) : 0; });
    return { n: OPN_SCHAAL[n] || 0, p: pctGekend(idsVanNiveau(n)), d, h: this.teHerhalen() };
  },
  teHerhalen() { return teHerhalen().length + foutenNu().length; },
  slim() { const ld = aanbevolen(); if (ld) { startRonde(ld, 'oef'); if (R) R.keuze = false; } },
  // Slimme Start-blok (Sander 25-12): na een ronde verder in dit vak. Na herhalen nieuwe stof, bij voorkeur in het onderdeel
  // dat het meest terugkwam; anders het volgende aanbevolen leerdoel. Nog klaarstaande herhaling gaat eerst.
  verder(vorig) {
    SPREID_STAART = vorig && vorig.lijst ? vorig.lijst.slice(0, Math.max(vorig.antw ? vorig.antw.length : 0, vorig.i || 0)) : null;
    try { this.verderIn(vorig); } finally { SPREID_STAART = null; }
  },
  verderIn(vorig) {
    // zelf een les gekozen (bijvoorbeeld een lager niveau)? Dan blijf je daar: dezelfde les tot die af is, daarna de volgende
    // les van dat niveau. Pas als dat niveau af is, gaat de vaste route verder (Sander 28-12). Klaarstaande herhaling wacht zolang:
    // die komt via "Herhalen" op het dashboard of na het niveau (bewust: anders raakt het kind zijn keuze kwijt).
    if (vorig && vorig.keuze && vorig.ld && !vorig.fouten) {
      const n = vorig.ld.n, klaar = l => ldDicht(l) || geparkeerd(l) || pctGekend(l.items) >= 80;
      const ld = !klaar(vorig.ld) ? vorig.ld : ldVanNiveau(n).find(l => !klaar(l));
      if (ld) { startRonde(ld, 'oef'); if (R) R.keuze = true; return; }
    }
    const herh = !!(vorig && vorig.fouten);
    if (!herh && (teHerhalen().length || foutenNu().length)) { this.herhaal(); return; }
    let ld = null;
    if (herh && vorig.lijst) {
      const tel = {}; for (const id of vorig.lijst) { const l = VRAGEN[id] && LD[VRAGEN[id].ld]; if (l) tel[l.d] = (tel[l.d] || 0) + 1; }
      const dm = Object.keys(tel).sort((a, b) => tel[b] - tel[a])[0], start = S.niveau || 1;
      if (dm) for (let n = start; n <= 6 && !ld; n++) ld = Object.values(LD).find(l => l.d === dm && l.n === n && !ldDicht(l) && !geparkeerd(l) && pctGekend(l.items) < 80) || null;
    }
    ld = ld || aanbevolen();
    if (ld) { startRonde(ld, 'oef'); if (R) R.keuze = false; } else this.herhaal();   // vaste route: geen eigen keuze (keuring 16)
  },
  herhaal() { if (teHerhalen().length) startHerhaal(); else if (foutenNu().length) startFouten(foutenNu()); else this.slim(); },
  test: {
    uitslagScherm: 'uitslag', wat: 'instaptoets',
    heeftAccount() { return !!(S && !S.opnTest && (S.gezin || S.school || (!gezinAan() && S.naam))); },
    isTest() { return !!(S && S.opnTest); },
    start() { S = nieuweToestand(); Object.assign(S, { naam: 'Gast', opnTest: true }); bewaar(); go('instapKlas'); },
    klaar() { return !!(S && S.opnTest && S.instap); },
    mag(scherm) { return ['instapKlas', 'spel', 'uitslag'].includes(scherm); },
    uitslag() { const I = S.instap || {}; return { n: OPN_SCHAAL[I.n] || 0, delen: DOMEINEN.map(([, naam], k) => [naam, I.d && I.d[k] != null ? I.d[k] + '% goed' : '–']).filter(x => x[1] !== '–') }; }
  }
};
// groep of klas kiezen voor de instaptoets (zonder naam: de gratis test is anoniem)
function schInstapKlas() {
  // Een instaptoets die nog open stond (herladen of de app was dicht): eerst vragen of het kind verder wil (kwaliteitscontrole 1-1, tweede ronde)
  const oud = (!R || R.klaar) && typeof hervatLees === 'function' ? hervatLees() : null;
  if (oud && oud.soort === 'instap') {
    band('Gratis instaptoets', 'Hoe goed ken jij het verkeer?', '');
    app().innerHTML = '<div class="wrap"><div class="welkom kaart hervat" id="hervat"><span class="eyebrow">Instaptoets</span><h2>Je was al bezig.</h2><p>Je was bij vraag ' + (oud.i + 1) + '.</p>' +
      '<div class="rij"><button class="knop groot" id="hervatJa">Verder met de toets</button><button class="knop zacht" id="hervatNee">Opnieuw beginnen</button></div></div></div>';
    $('#hervatJa').onclick = () => hervatStart(oud);
    $('#hervatNee').onclick = () => { hervatWeg(); schInstapKlas(); };
    return;
  }
  // Groep al gekozen in de app (OPN_GROEP 3-12): niet opnieuw vragen, meteen de instaptoets
  const vg = +globalThis.OPN_GROEP;
  if (vg >= 3 && vg <= 12) { S.niveau = KLASSEN[vg - 3][1]; S.groep = vg; bewaar(); startInstap(); return; }   // groep ook bewaren (voor het korte scherm na de toets, groep 3-4)
  band('Gratis instaptoets', 'Hoe goed ken jij het verkeer?', '12 vragen. Daarna weet je op welk niveau je zit.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Instaptoets</span><h2>In welke groep of klas zit je?</h2>' + klasKeuze() +
    '<button class="knop groot" id="ok">Start de instaptoets</button></div></div>';
  $('#ok').onclick = () => { const n = klasNiveau(); if (!n) return; S.niveau = n; S.groep = +$('#kl').value + 3; bewaar(); startInstap(); };
}

// ---------- leerlingdossier (bij sync2, vorm thread 20) ----------
// Alleen getallen: n gezamenlijke schaal, p procent gekend op het eigen niveau, d per onderdeel (L, F, B, V, S, M),
// h klaarstaande herhalingen en fouten, od dagen met minstens één oefenronde (ongeveer 5 minuten),
// x.niv eigen niveau (1-6), x.ex aantal gehaalde proefexamens.
function opnDossierVak() {
  try {
    const v = OPN_VAK.voortgang(); if (!v || !v.n) return null;
    return { n: v.n, p: Math.round(v.p || 0), d: v.d.map(x => Math.round(x || 0)), h: Math.min(999, v.h || 0),
      od: Math.min(999, Object.values(S.dag || {}).filter(x => x >= 1).length),
      x: { niv: S.niveau, ex: Object.keys(EXAMENS).filter(k => S.stempel['ex:' + k]).length } };
  } catch (e) { return null; }
}

// ---------- uitleg "Zo werkt Verkeer op Niveau" (knop "Meer over" / "Uitleg" op op-niveau.nl: ?schil=0) ----------
// Staat onder het welkomstscherm zolang er geen account is gekoppeld. Voor ouders, dus "u". Geen prijzen.
function uitlegHtml() {
  const vb = (VRAGEN[LD['2V1'].items.find(id => VRAGEN[id].beeld && VRAGEN[id].beeld.kruis)] || {}).beeld;
  const stap = (n, kop, t) => '<li><b>' + n + '. ' + kop + '</b><br>' + t + '</li>';
  return '<div class="uitleg-vk"><h2>Zo werkt Verkeer op Niveau</h2>' +
    '<p>Verkeer op Niveau leert kinderen van groep 3 tot en met klas 4 veilig meedoen in het verkeer. Van oversteken en fietsen tot het verkeersexamen van groep 7 en de theorie voor de brommer.</p>' +
    '<div class="uitleg-rij"><div><h3>Zo leert uw kind</h3><ol class="uitleg-stappen">' +
    stap(1, 'Een korte les', 'Eerst een korte uitleg met een tekening. De les kan worden voorgelezen.') +
    stap(2, 'Oefenen op zeven manieren', 'Kiezen uit antwoorden, waar of niet waar, invullen, de goede volgorde, tikken op de tekening en filmpjes met vragen. Bij elke fout staat meteen waarom.') +
    stap(3, 'Slim herhalen', 'Wat fout ging, komt vaker terug. Wat goed ging, komt terug na 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden. Zo onthoudt uw kind het echt.') +
    stap(4, 'Toetsen en proefexamens', 'Een toets per les, een proefexamen zoals het verkeersexamen van groep 7 en een proefexamen brommer zoals bij het CBR: 50 vragen, 43 goed.') +
    '</ol></div>' + (vb ? '<figure class="uitleg-beeld">' + beeldSvg(vb) + '<figcaption>De app rekent elke vraag over voorrang zelf na.</figcaption></figure>' : '') + '</div>' +
    '<h3>Zes niveaus</h3><ul class="uitleg-niveaus">' + NIVEAUS.map(N => '<li><b>' + esc(N.naam) + '</b> · ' + esc(N.titel) + '</li>').join('') + '</ul>' +
    '<h3>Voor ouders</h3><p>Uw kind oefent zonder naam of andere gegevens. U ziet de voortgang in het ouderportaal op op-niveau.nl. Verkeer zit in Compleet, samen met alle andere vakken. De lessen volgen de kerndoelen voor verkeer in het basisonderwijs en de onderbouw.</p></div>';
}
