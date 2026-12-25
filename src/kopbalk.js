/* ===== Balk bovenin: in alle vakken gelijk (Sander 25-12, ontwerp thread 20, platform/balk/voorstel-balk.png) =====
   Dashboard · Niveaus · Planning · Foutenbank · Oefentoets · Ouders · Account, rechts Docent. Zelfde stijl als Rekenen:
   pilknoppen onder de kop, de actieve knop oranje. Voor Verkeer:
   - Planning = herhalen en aftellen naar het verkeersexamen
   - Foutenbank = Leer van je fouten
   - Oefentoets = de proefexamens (verkeersexamen en brommer); de lestoets blijft bij de les
   - Docent = uitleg voor de leerkracht, met een link naar het gedeelde docentenscherm
   De uitlegfilmpjes blijven bij de les (en onder Niveaus). */
const KOP = {
  menu: [['home', 'Dashboard'], ['niveaus', 'Niveaus'], ['planning', 'Planning'], ['fouten', 'Foutenbank'], ['oefentoets', 'Oefentoets'], ['ouder', 'Ouders'], ['account', 'Account']],
  bij: { niveau: 'niveaus', les: 'niveaus', films: 'niveaus' },   // onder welk knop een scherm valt
  zonder: ['welkom', 'gezinKoppel', 'gezinGesloten', 'schoolLogin', 'instapKlas', 'spel'],   // geen balk (eerste keer, inloggen, tijdens een vraag)
};
// het gedeelde docentenscherm (Rekenen op Niveau, voor alle vakken)
const DOCENT_URL = 'https://rekenenopniveau.nl/?docent=1';
function kopBalk() {
  const m = $('#appmenu'); if (!m) return;
  const binnen = !!S.naam && !KOP.zonder.includes(SCHERM) && (typeof gezinToegang !== 'function' || gezinToegang());
  let aan = KOP.bij[SCHERM] || SCHERM;
  if (SCHERM === 'uitslag' && R) aan = R.soort === 'examen' ? 'oefentoets' : R.fouten ? (R.naam === 'Herhalen' ? 'planning' : 'fouten') : 'niveaus';
  m.innerHTML = binnen ? KOP.menu.map(([k, t]) => '<button data-kop="' + k + '"' + (aan === k ? ' class="aan" aria-current="page"' : '') + '>' + t + '</button>').join('') +
    '<button data-kop="docent" class="rechtsaf' + (aan === 'docent' ? ' aan" aria-current="page' : '') + '">Docent</button>' : '';
  if (m.parentNode) m.parentNode.hidden = !binnen;   // oude iPads kennen :has() niet
  document.body.classList.toggle('metbalk', binnen);   // Ouders staat dan in de balk, niet nog een keer rechtsboven
  const actief = m.querySelector('.aan'); if (actief) m.scrollLeft = Math.max(0, actief.offsetLeft - 24);   // smal scherm: de actieve knop in beeld
  m.querySelectorAll('[data-kop]').forEach(b => b.onclick = () => { piep('tik'); if (b.dataset.kop !== 'ouder') OUDER_OPEN = false; if (R && R.klok) clearInterval(R.klok); go(b.dataset.kop); });
}

// ---------- Niveaus: eerst de instaptoets, dan alle niveaus ----------
function schNiveaus() {
  band('Alle niveaus', 'Niveaus', 'Van groep 3 tot en met klas 4. Kies een niveau en dan een les.');
  let h = '<div class="wrap">';
  h += '<div class="kaart instapkaart" style="margin-bottom:18px"><div class="rij"><div><span class="eyebrow">Instaptoets</span><h2 style="font-size:24px;margin-top:4px">' + (S.instap ? 'Doe de instaptoets opnieuw' : 'Doe de instaptoets') + '</h2><p class="zacht klein" style="margin:4px 0 0">12 vragen. Daarna weet je op welk niveau je kunt beginnen.</p></div><span class="sp"></span><button class="knop" id="instap">' + (S.instap ? 'Opnieuw' : 'Doe de test') + '</button></div></div>';
  h += niveausHtml() + '</div>';
  app().innerHTML = h; dashKnoppen();
}

// ---------- Planning: herhalen en aftellen naar het examen ----------
function schPlanning() {
  band('Planning', 'Planning', 'Wat je kent, komt na een paar dagen terug. Zo onthoud je het.');
  const nh = teHerhalen().length, d = vandaag();
  let h = '<div class="wrap smal">';
  h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Vandaag herhalen</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + (nh ? nh + (nh === 1 ? ' vraag' : ' vragen') + ' om te herhalen' : 'Niets te herhalen') + '</h2><p class="zacht klein" style="margin:4px 0 0">' + (nh ? 'Deze vragen kende je al. Weet je ze nog?' : 'Goed bezig! Morgen kan er weer iets klaarstaan.') + '</p></div><span class="sp"></span>' + (nh ? '<button class="knop" id="herhaal">Herhalen</button>' : '') + '</div></div>';
  // wanneer komt er weer iets terug? (de eerstvolgende dagen)
  const komt = {}; for (const id of Object.keys(S.w)) { const x = S.w[id]; if (VRAGEN[id] && !VRAGEN[id].bij && x.k && x.due && x.due > Date.now() && vraagAan(id)) { const dag = vandaag(x.due); komt[dag] = (komt[dag] || 0) + 1; } }
  const dagen = Object.keys(komt).sort().slice(0, 5);
  if (dagen.length) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Komt terug</span><table style="margin-top:8px"><tr><th>Dag</th><th>Vragen</th></tr>' + dagen.map(x => '<tr><td>' + nlDatum(x) + '</td><td>' + komt[x] + '</td></tr>').join('') + '</table><p class="klein zacht" style="margin:10px 0 0">Na 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden.</p></div>';
  if (S.examendatum && !S.dicht.n3) {
    const n = Math.round((new Date(S.examendatum + 'T12:00') - new Date(d + 'T12:00')) / DAG);
    if (n >= 0) h += '<div class="kaart overhoring" style="margin-bottom:18px"><div class="rij"><div><span class="eyebrow">Verkeersexamen</span><h2 style="font-size:24px;margin-top:4px">' + nlDatum(S.examendatum) + '</h2><p class="zacht klein" style="margin:4px 0 0">Oefen met het proefexamen: 25 vragen, 16 goed is geslaagd.</p></div><span class="sp"></span><div class="aftel"><span class="n">' + n + '</span><span class="klein">' + (n === 0 ? 'vandaag is<br>het examen' : n === 1 ? 'dag tot<br>het examen' : 'dagen tot<br>het examen') + '</span></div><button class="knop" data-ex="vvn">Proefexamen</button></div></div>';
  } else if (!S.dicht.n3) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Verkeersexamen</span><p class="klein" style="margin:6px 0 0">Weet je ouder de datum van het verkeersexamen? Die kan je ouder invullen bij Ouders. Dan zie je hier hoeveel dagen het nog duurt.</p></div>';
  h += '</div>';
  app().innerHTML = h; dashKnoppen();
  const b = $('#herhaal'); if (b) b.onclick = () => { piep('tik'); startHerhaal(); };
}

// ---------- Foutenbank: Leer van je fouten ----------
function schFoutenbank() {
  band('Foutenbank', 'Leer van je fouten', 'Vragen die nog niet lukten, komen hier terug tot je ze goed hebt.');
  const nf = foutenNu().length;
  let h = '<div class="wrap smal"><div class="kaart"><span class="eyebrow">Foutenbank</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + (nf ? nf + (nf === 1 ? ' vraag' : ' vragen') + ' die nog niet lukten' : 'Je foutenbank is leeg') + '</h2><p class="zacht klein" style="margin:4px 0 0">' + (nf ? 'Oefen ze nog een keer. Twee keer goed? Dan gaan ze eruit.' : 'Netjes! Wat je fout doet, komt hier vanzelf bij.') + '</p></div><span class="sp"></span>' + (nf ? '<button class="knop" id="foutenstart">Oefenen</button>' : '') + '</div></div></div>';
  app().innerHTML = h;
  const b = $('#foutenstart'); if (b) b.onclick = () => { piep('tik'); startFouten(foutenNu()); };
}

// ---------- Oefentoets: de proefexamens ----------
function schOefentoets() {
  band('Oefentoets', 'Proefexamens', 'Oefen zoals bij het echte examen. Elke les heeft daarnaast een eigen toets.');
  const ex = examensHtml(false);
  app().innerHTML = '<div class="wrap">' + (ex || '<div class="kaart"><p class="klein" style="margin:0">Er zijn nog geen proefexamens voor jouw niveaus.</p></div>') + '</div>';
  dashKnoppen();
}

// ---------- Account: bijnaam, stand en koppeling (geen persoonsgegevens) ----------
function schAccount() {
  const N = NIVEAUS[(S.niveau || 1) - 1];
  band('Jouw account', S.naam === 'Jij' ? 'Jouw account' : 'Hallo ' + esc(S.naam) + '!', 'Hier zie je hoe ver je bent en hoe je voortgang bewaard wordt.');
  const t = telling(Object.keys(VRAGEN).filter(id => !VRAGEN[id].bij));
  let h = '<div class="wrap smal"><div class="kaart"><span class="eyebrow">Jouw stand</span><table style="margin-top:8px"><tr><td>Niveau</td><td><b>' + N.nr + '</b> · ' + esc(N.naam) + '</td></tr><tr><td>Sterren</td><td><b>' + S.sterren + '</b></td></tr><tr><td>Vragen gekend</td><td><b>' + (t[2] + t[3]) + '</b></td></tr><tr><td>Stempels</td><td><b>' + Object.keys(S.stempel).length + '</b></td></tr></table></div>';
  const ouder = gezinOuderKaart();
  h += ouder || '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Bewaard op dit apparaat</span><p class="klein" style="margin:6px 0 0">Je voortgang staat alleen op dit apparaat.</p></div>';
  if (typeof schoolKnopHtml === 'function' && schoolKnopHtml()) h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Op school</span><p class="klein" style="margin:6px 0 10px">Heb je een kaartje van school? Log dan in met de code op je kaartje.</p>' + schoolKnopHtml() + '</div>';
  h += '</div>';
  app().innerHTML = h; gezinOuderKnoppen(); if (typeof schoolKnopAan === 'function') schoolKnopAan();
}

// ---------- Docent: uitleg en het gedeelde docentenscherm ----------
function schDocent() {
  band('Voor leerkrachten', 'Docent', 'Verkeer op Niveau op school.');
  app().innerHTML = '<div class="wrap smal"><div class="kaart"><span class="eyebrow">Zo werkt het op school</span><p style="margin:6px 0 12px">Leerlingen loggen in met de code op hun kaartje. De app stuurt alleen getallen naar school: niveau, aantal opgaven en per les hoeveel goed. Geen antwoorden en geen namen.</p>' +
    '<p style="margin:0 0 14px">Het overzicht van uw klas staat in het docentenscherm van Op Niveau. Daar ziet u alle vakken samen.</p><a class="knop" href="' + DOCENT_URL + '">Naar het docentenscherm</a></div></div>';
}
