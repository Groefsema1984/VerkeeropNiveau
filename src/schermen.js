/* ===== Schermen ===== */
let SCHERM = 'home', R = null, OUDER_OPEN = false, PIN_IN = '';
const app = () => $('#app');
function ster(vul) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z" fill="' + (vul ? 'var(--goud)' : 'none') + '" stroke="' + (vul ? '#a8800f' : '#c8c4ba') + '" stroke-width="1.6" stroke-linejoin="round"/></svg>'; }
// Met de ouderomgeving aan kan je zonder koppeling alleen de gratis instaptoets doen (zoals in de andere vakken).
const ZONDER_ACCOUNT = ['welkom', 'schoolLogin', 'gezinKoppel', 'gezinGesloten', 'instapKlas', 'uitslag', 'ouder'];
function go(s, a, b) {
  s = gezinBlok(s);
  if (gezinAan() && !S.gezin && !S.school && !ZONDER_ACCOUNT.includes(s) && !(s === 'spel' && R && R.soort === 'instap')) s = 'welkom'; SCHERM = s; try { aoedeStop(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } if (R && R.klok) clearInterval(R.klok);
  window.scrollTo(0, 0); document.body.dataset.scherm = s; profiel(); band('');
  ({ welkom: schWelkom, home: schHome, niveau: schNiveau, les: schLes, spel: schSpel, uitslag: schUitslag, ouder: schOuder, gezinKoppel: schGezinKoppel, schoolLogin: schSchoolLogin, gezinGesloten: schGezinGesloten, instapKlas: schInstapKlas, films: schFilms,
    niveaus: schNiveaus, planning: schPlanning, fouten: schFoutenbank, oefentoets: schOefentoets, account: schAccount })[s](a, b);
  try { kopBalk(); } catch (e) { }
  try { opnKnop(s); } catch (e) { }
  try { geschiedenis(s, a); } catch (e) { }
}
// vaste navigatie zoals op de andere vaksites, alleen voor bezoekers (niet in de app en niet als een kind oefent)
const OPEN_MENU = () => '<a href="https://op-niveau.nl/#vakken">De vakken</a><a href="uitleg/">Zo werkt het</a><a href="https://op-niveau.nl/prijzen.html">Prijzen</a><a href="https://op-niveau.nl/scholen.html">Voor scholen</a>';
function profiel() {
  const om = $('#opmenu'); if (om) om.innerHTML = !S.naam && !S.gezin && !S.school && !OPN_SCHIL ? OPEN_MENU() : '';
  const p = $('#profiel'); if (!p) return;
  p.innerHTML = S.naam ? '<span class="chip" title="Sterren">' + ster(1) + ' ' + S.sterren + '</span><button class="chip knopje" id="stemknop" aria-pressed="' + S.stem + '" aria-label="Voorlezen aan of uit">' + (S.stem ? '🔊' : '🔇') + '</button><button class="chip knopje" id="ouderknop">Ouders</button>' : '';
  const st = $('#stemknop'); if (st) st.onclick = () => { S.stem = !S.stem; bewaar(); profiel(); };
  const ok = $('#ouderknop'); if (ok) ok.onclick = () => go('ouder');
}
function band(eyb, titel, tekst) { const b = $('#bandhero'); if (!b) return; b.innerHTML = titel ? '<div class="eyb">' + eyb + '</div><h1>' + titel + '</h1>' + (tekst ? '<p>' + tekst + '</p>' : '') : ''; }
function nlDatum(d) { try { return new Date(d + 'T12:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }); } catch (e) { return d; } }

// ---------- welkom ----------
const KLASSEN = [['Groep 3', 1], ['Groep 4', 1], ['Groep 5', 2], ['Groep 6', 2], ['Groep 7', 3], ['Groep 8', 4], ['Klas 1', 5], ['Klas 2', 5], ['Klas 3', 6], ['Klas 4', 6]];
// keuzelijst groep of klas: begint op "Kies", waarde = plek in KLASSEN (groep 3 en 4 hebben hetzelfde niveau).
// Komt de groep uit de app (OPN_GROEP 3-14, zie opnapp.js), dan staat die al klaar.
function klasKeuze() { const vk = globalThis.OPN_GROEP ? Math.max(0, Math.min(9, OPN_GROEP - 3)) : -1; return '<select class="invoer" id="kl" style="text-align:center" aria-label="Groep of klas"><option value=""' + (vk < 0 ? ' selected' : '') + ' disabled>Kies</option>' + KLASSEN.map(([k], i) => '<option value="' + i + '"' + (i === vk ? ' selected' : '') + '>' + k + '</option>').join('') + '</select>'; }
function klasNiveau() { const v = $('#kl').value; if (v === '') { $('#kl').focus(); toast('Kies eerst je groep of klas.'); return 0; } return KLASSEN[+v][1]; }
function schWelkom() {
  if (gezinAan() && !S.gezin && !S.school) { schWelkomAccount(); return; }
  // Groep al gekozen in de app (OPN_GROEP 3-12): niet per vak opnieuw vragen
  const vg = +globalThis.OPN_GROEP;
  if (vg >= 3 && vg <= 12) { S.naam = S.naam || 'Jij'; S.niveau = KLASSEN[vg - 3][1]; bewaar(); go('home'); return; }
  band('Groep 3 tot en met klas 4', 'Veilig op weg', 'Leer de regels, de borden en de voorrang. Van oversteken tot het verkeersexamen en de brommer.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Welkom</span><h1>Verkeer op Niveau</h1><p class="zacht" style="margin:4px 0 0">In welke groep of klas zit je?</p>' + klasKeuze() +
    '<button class="knop groot" id="ok">Start</button>' + (gezinAan() ? '<button class="terug" id="gzWelkom" style="margin-top:8px">Ik heb een koppelcode van mijn ouder</button>' : '') + schoolKnopHtml() + '</div></div>';
  const ok = () => { const n = klasNiveau(); if (!n) return; S.naam = S.naam || 'Jij';   // geen naam vragen (anoniem door ontwerp), zoals in de andere vakken
    S.niveau = n; bewaar(); zeg('Welkom!'); go('home'); };
  $('#ok').onclick = ok; const gzw = $('#gzWelkom'); if (gzw) gzw.onclick = () => go('gezinKoppel'); schoolKnopAan();
}

// met de ouderomgeving aan: koppelen met de code van je ouder, of eerst de gratis instaptoets
function schWelkomAccount() {
  band('Groep 3 tot en met klas 4', 'Veilig op weg', 'Leer de regels, de borden en de voorrang. Van oversteken tot het verkeersexamen en de brommer.');
  const I = S.instap;
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Welkom</span><h1>Verkeer op Niveau</h1>' +
    (I ? '<p>Je deed de instaptoets. Jij zit op <b>niveau ' + I.n + '</b>: ' + esc(NIVEAUS[I.n - 1].naam) + ', ' + esc(NIVEAUS[I.n - 1].titel.toLowerCase()) + '.</p><p class="zacht">Wil je verder oefenen? Vraag je ouder of verzorger om Verkeer te koppelen.</p>'
      : '<p class="zacht">Heb je een koppelcode van je ouder? Of doe eerst de gratis instaptoets.</p>') +
    '<button class="knop groot" id="gzWelkom">Ik heb een koppelcode</button>' + (I ? '' : '<button class="knop zacht" id="instap" style="margin-top:10px">Gratis instaptoets</button>') + schoolKnopHtml() +
    (I && typeof opnOuderRegel === 'function' ? opnOuderRegel() : OPN_APP ? '' : '<p class="klein zacht" style="margin-top:14px">Voor ouders: op <a href="https://op-niveau.nl/">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>') + '</div>'   /* na de instaptoets dezelfde ouderregel als in alle vakken (Sander 30-12) */ + uitlegHtml() + '</div>';
  $('#gzWelkom').onclick = () => go('gezinKoppel'); schoolKnopAan();
  const t = $('#instap'); if (t) t.onclick = () => OPN_VAK.test.start();
}

// ---------- dashboard ----------
// raster met niveaus en de proefexamens: op het dashboard en onder Niveaus en Oefentoets (balk bovenin, 25-12)
function niveausHtml() {
  let h = '';
  h += '<div class="sectie">Niveaus <small>alles staat open, kies wat je wilt</small></div><div class="niveaus">';
  for (const N of NIVEAUS) {
    if (S.dicht['n' + N.nr]) continue; const ids = idsVanNiveau(N.nr);
    h += '<button class="niv' + (N.nr === S.niveau ? ' eigen' : '') + '" data-n="' + N.nr + '"><span class="nr">' + N.nr + '</span><span class="gr">' + N.naam + '</span><h3>' + N.titel + '</h3><span class="zacht klein">' + N.sub + '</span>' + (N.nr === S.niveau ? '<span class="tip">Jouw niveau</span>' : '') + '<span class="pctrij"><b>' + pctGevuld(ids) + '%</b><span class="zacht">' + ldVanNiveau(N.nr).length + ' lessen · ' + ids.length + ' vragen</span></span>' + balk(ids) + '</button>';
  }
  h += '</div><div class="legenda" style="margin-top:12px"><span><i style="background:var(--s0)"></i>nog niet geoefend</span><span><i style="background:var(--s1)"></i>bezig</span><span><i style="background:var(--s2)"></i>gekend</span><span><i style="background:var(--s3)"></i>beheerst</span></div>';
  return h;
}
function examensHtml(kop) {
  const ex = Object.entries(EXAMENS).filter(([, e]) => !S.dicht['n' + e.niveau]);
  let h = ''; if (ex.length) h += (kop === false ? '' : '<div class="sectie">Proefexamens</div>') + '<div class="examens">' + ex.map(([k, e]) => '<button class="ld" data-ex="' + k + '"><span class="dom">' + NIVEAUS[e.niveau - 1].naam + '</span><b>' + e.naam + '</b><small>' + e.aantal + ' vragen' + (e.minuten ? ' · ' + Math.round(e.minuten * (leesSteun() ? 1.5 : 1)) + ' minuten' : '') + ' · geslaagd bij ' + e.goed + ' goed</small>' + (S.best['ex:' + k] != null ? '<small>Beste score: ' + S.best['ex:' + k] + ' goed</small>' : '') + (S.stempel['ex:' + k] ? '<span class="stempel">GESLAAGD</span>' : '') + '</button>').join('') + '</div>';
  return h || '';
}
function schHome() {
  if (!S.naam) { go('welkom'); return; }
  const d = vandaag(), gedaan = Math.min(3, S.dag[d] || 0);
  const aan = aanbevolen();
  band(NIVEAUS[(S.niveau || 1) - 1].naam + ' · ' + NIVEAUS[(S.niveau || 1) - 1].titel, (S.naam === 'Jij' ? 'Hallo!' : 'Hallo ' + esc(S.naam) + '!'), 'Lees een korte les en oefen daarna. Zo word je stap voor stap een slimme verkeersdeelnemer.');
  let h = '<div class="wrap"><div class="dash"><div>';
  // instaptoets altijd op dezelfde plek: bovenaan het dashboard zolang hij niet gedaan is (balk bovenin, 25-12)
  if (!S.instap) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Instaptoets</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">Op welk niveau zit jij?</h2><p class="zacht klein" style="margin:4px 0 0">12 vragen. Daarna weet je waar je kunt beginnen.</p></div><span class="sp"></span><button class="knop zacht" id="instap">Doe de test</button></div></div>';
  if (S.examendatum && !S.dicht.n3) {
    const n = Math.round((new Date(S.examendatum + 'T12:00') - new Date(d + 'T12:00')) / DAG);
    if (n >= 0) h += '<div class="kaart overhoring" style="margin-bottom:18px"><div class="rij"><div><span class="eyebrow">Verkeersexamen</span><h2 style="font-size:24px;margin-top:4px">Oefen voor je examen</h2><p class="zacht klein" style="margin:4px 0 0">Doe het proefexamen: 25 vragen, 16 goed is geslaagd.</p></div><span class="sp"></span><div class="aftel"><span class="n">' + n + '</span><span class="klein">' + (n === 0 ? 'vandaag is<br>het examen' : n === 1 ? 'dag tot<br>het examen' : 'dagen tot<br>het examen') + '</span></div><button class="knop" data-ex="vvn">Proefexamen</button></div></div>';
  }
  const nh = teHerhalen().length, nf = foutenNu().length;
  if (nh || nf) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">' + (nh ? 'Herhalen' : 'Leer van je fouten') + '</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + (nh ? nh + (nh === 1 ? ' vraag' : ' vragen') + ' om te herhalen' : nf + (nf === 1 ? ' vraag' : ' vragen') + ' die nog niet lukten') + '</h2><p class="zacht klein" style="margin:4px 0 0">' + (nh ? 'Zo onthoud je het echt.' : 'Oefen ze nog een keer, met uitleg.') + '</p></div><span class="sp"></span><button class="knop" id="fouten">Oefen nu</button></div></div>';
  if (aan) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Hier ga je verder</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + esc(aan.naam) + '</h2><p class="zacht klein" style="margin:4px 0 0">' + NIVEAUS[aan.n - 1].naam + ' · ' + DOMNAAM[aan.d] + ' · ' + pctGekend(aan.items) + '% gekend</p></div><span class="sp"></span>' + (S.gelezen[aan.id] ? '' : '<button class="knop zacht" data-les="' + aan.id + '">Eerst de les</button>') + '<button class="knop" data-oef="' + aan.id + '">Oefenen</button></div><div style="margin-top:12px">' + balk(aan.items) + '</div></div>';
  h += niveausHtml() + examensHtml();
  h += '</div><aside style="display:flex;flex-direction:column;gap:18px"><div class="kaart"><span class="eyebrow">Dagmissie</span><p style="margin:6px 0 10px">Doe vandaag drie oefenrondes. Dat is goed voor 30 extra punten.</p><div class="stip">' + [0, 1, 2].map(i => '<i class="' + (i < gedaan ? 'aan' : '') + '"></i>').join('') + '</div></div>' +
    '<div class="kaart"><span class="eyebrow">Sterren</span><div class="sterren" style="margin:8px 0">' + Array.from({ length: 10 }, (_, i) => ster(i < S.sterren % 10 || (S.sterren && S.sterren % 10 === 0))).join('') + '</div><p class="klein zacht" style="margin:0">' + S.meter + ' van de ' + PER_STER + ' punten tot je volgende ster. Je hebt er ' + S.sterren + '.</p></div>' +
    '<div class="kaart"><span class="eyebrow">Wat ken je al?</span><p class="klein zacht" style="margin:4px 0 0">Tot en met jouw niveau</p><div class="cats" style="margin-top:10px">' + DOMEINEN.map(([dm, n]) => { const ids = idsVanDomein(dm, Math.max(S.niveau || 1, 1)); return ids.length ? '<div class="cat"><b>' + n + '</b>' + balk(ids) + '<span>' + pctGekend(ids) + '%</span></div>' : ''; }).join('') + '</div></div></aside></div></div>';
  app().innerHTML = h;
  dashKnoppen();
}

// ---------- niveau ----------
// knoppen van het dashboard (ook op Niveaus, Planning, Foutenbank en Oefentoets)
function dashKnoppen() {
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { piep('tik'); go('niveau', +b.dataset.n); });
  document.querySelectorAll('[data-les]').forEach(b => b.onclick = () => { piep('tik'); go('les', b.dataset.les); });
  document.querySelectorAll('[data-oef]').forEach(b => b.onclick = () => { piep('tik'); startRonde(LD[b.dataset.oef], 'oef'); });
  document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { piep('tik'); startExamen(b.dataset.ex); });
  const fo = $('#fouten'); if (fo) fo.onclick = () => { piep('tik'); OPN_VAK.herhaal(); };
  const ins = $('#instap'); if (ins) ins.onclick = () => { piep('tik'); startInstap(); };
  try { hervatVraag(); } catch (e) { }   // een toets die nog open stond (hervat.js)
}
function schNiveau(n) {
  const N = NIVEAUS[n - 1]; if (S.dicht['n' + n]) { go('home'); return; }
  const ids = idsVanNiveau(n);
  band(N.naam, N.titel, N.sub);
  let h = '<div class="wrap"><div class="rij" style="margin-bottom:14px"><button class="terug" data-terug>← Terug</button><span class="sp"></span><span class="chip">' + pctGevuld(ids) + '% gevuld</span></div>';
  // met een account kiest de ouder (ouderhoek) of de school het niveau; omhoog gaat via de toetsen (zoals Rekenen, 25-12)
  if (n !== S.niveau) h += S.gezin || S.school ? '<p class="zacht klein" style="margin:0 0 14px">' + (S.school ? 'Je niveau past je juf of meester aan.' : 'Je niveau past je ouder aan.') + ' Haal je alle toetsen van je niveau? Dan ga je vanzelf omhoog.</p>'
    : '<div class="rij" style="margin-bottom:14px"><button class="knop klein zacht" id="mijn">Dit is mijn niveau</button></div>';
  for (const [dm, dn] of DOMEINEN) {
    const lds = ldVanNiveau(n).filter(l => l.d === dm && !ldDicht(l)); if (!lds.length) continue;
    h += '<div class="sectie">' + dn + '</div><div class="lds">' + lds.map(l => '<button class="ld" data-ld="' + l.id + '"><b>' + esc(l.naam) + '</b><small>' + l.items.filter(vraagAan).length + ' vragen · ' + pctGekend(l.items) + '% gekend' + (S.gelezen[l.id] ? ' · les gelezen' : '') + '</small>' + balk(l.items) + (S.stempel[l.id] ? '<span class="stempel">TOETS GEHAALD</span>' : '') + '</button>').join('') + '</div>';
  }
  const ex = Object.entries(EXAMENS).filter(([, e]) => e.niveau === n);
  if (ex.length) h += '<div class="sectie">Proefexamen</div><div class="examens">' + ex.map(([k, e]) => '<button class="ld" data-ex="' + k + '"><b>' + e.naam + '</b><small>' + esc(e.uitleg) + '</small>' + (S.stempel['ex:' + k] ? '<span class="stempel">GESLAAGD</span>' : '') + '</button>').join('') + '</div>';
  h += '<p class="kd" style="margin-top:24px">Past bij: ' + esc(N.kd) + '</p></div>';
  app().innerHTML = h;
  document.querySelector('[data-terug]').onclick = () => go('home');
  const m = $('#mijn'); if (m) m.onclick = () => { S.niveau = n; bewaar(); toast('Je niveau is nu ' + N.naam); go('niveau', n); };
  document.querySelectorAll('[data-ld]').forEach(b => b.onclick = () => { piep('tik'); go('les', b.dataset.ld); });
  document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { piep('tik'); startExamen(b.dataset.ex); });
}

// ---------- les ----------
function schLes(id) {
  const ld = LD[id]; const N = NIVEAUS[ld.n - 1];
  const voorbeeld = ld.items.map(i => VRAGEN[i]).find(q => q.beeld && !q.beeld.bord) || ld.items.map(i => VRAGEN[i]).find(q => q.beeld);
  const borden = (ld.borden || []).slice(0, 8);
  band(N.naam + ' · ' + DOMNAAM[ld.d], esc(ld.naam), '');
  let h = '<div class="wrap"><div class="rij" style="margin-bottom:14px"><button class="terug" data-terug>← Terug</button><span class="sp"></span><span class="chip">' + pctGekend(ld.items) + '% gekend</span></div>' +
    '<div class="lesblok"><div class="kaart les"><div class="rij" style="margin-bottom:10px"><span class="eyebrow">De les</span><span class="sp"></span><button class="voorlees" id="lees">🔊 Voorlezen</button></div><ol>' + ld.les.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol>' +
    (borden.length ? '<div class="beeld bordbeeld" style="justify-content:flex-start;margin-top:8px">' + borden.map(b => '<figure style="margin:0;width:110px;text-align:center">' + bordSvg(b, 76) + '<figcaption class="klein zacht" style="font-size:12px;line-height:1.25">' + esc(BORDEN[b][0]) + '</figcaption></figure>').join('') + '</div>' : '') + '</div>' +
    '<div style="display:flex;flex-direction:column;gap:14px">' + (voorbeeld && voorbeeld.beeld && !voorbeeld.beeld.bord ? beeldSvg(voorbeeld.beeld) : '') +
    '<div class="kaart"><span class="eyebrow">Oefenen</span><p class="klein" style="margin:6px 0 10px">' + ld.items.filter(vraagAan).length + ' vragen. Wat je fout doet, komt vaker terug. Na een paar dagen vragen we het nog eens, zodat je het echt onthoudt.</p><div class="pctrij"><b>' + pctGekend(ld.items) + '%</b><span class="zacht">gekend</span></div>' + balk(ld.items) +
    '<div class="rij" style="margin-top:12px"><button class="knop" id="oef">Slim oefenen</button><button class="knop zacht" id="toets">Toets</button></div><p class="klein zacht" style="margin:10px 0 0">' + (S.stempel[ld.id] ? 'Je hebt de toets gehaald. Je mag hem altijd opnieuw doen.' : 'Bij de toets krijg je pas aan het eind je uitslag. Met 80% goed haal je een stempel.') + '</p></div></div></div></div>';
  app().innerHTML = h;
  S.gelezen[id] = true; bewaar();
  document.querySelector('[data-terug]').onclick = () => go('niveau', ld.n);
  $('#lees').onclick = () => { const was = S.stem; S.stem = true; zeg(ld.les.join(' ')); S.stem = was; };
  $('#oef').onclick = () => startRonde(ld, 'oef');
  $('#toets').onclick = () => startRonde(ld, 'toets');
}
