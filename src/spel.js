/* ===== Oefenen, toetsen, proefexamens, uitslag en ouderhoek ===== */
// de laatste vragen van de vorige ronde: ook over de rondegrens nooit 3x meerkeuze op rij (kwaliteitscontrole 1-1)
let VORIGE_RONDE = null;
function startRonde(ld, soort) {
  const eigen = SPREID_STAART; if (!eigen && VORIGE_RONDE) SPREID_STAART = VORIGE_RONDE;
  let lijst; try { lijst = soort === 'toets' ? kiesToets(ld) : kiesRonde(ld.items, 10); } finally { if (!eigen) SPREID_STAART = null; }
  R = { soort, ld, lijst, i: 0, antw: [], naam: (soort === 'toets' ? 'Toets: ' : '') + ld.naam, keuze: soort === 'oef' && ld !== aanbevolen() };   /* keuze: zelf een andere les gekozen dan de vaste route (Sander 28-12: daar blijf je op) */
  if (typeof opnSlimVoorbij === 'function') opnSlimVoorbij(R);   /* onthoudt of de ronde binnen de Slimme Start begon */
  go('spel');
}
function startExamen(k) {
  const ex = EXAMENS[k];
  R = { soort: 'examen', ex, exk: k, lijst: kiesExamen(ex), i: 0, antw: [], naam: ex.naam, eind: ex.minuten ? Date.now() + ex.minuten * 60e3 * (leesSteun() ? 1.5 : 1) : 0 };   // dyslexiemodus: 50% extra tijd (CBR: 30 -> 45 min)
  go('spel');
}
// Zeker en Twijfel (Sander 28-12, gelijk aan Rekenen): kies een antwoord en tik dan Zeker of Twijfel. Bij oefenen, lestoets en
// instaptoets; niet in het proefexamen (zoals het echte examen) en niet bij vragen in een filmpje (de film loopt door).
// Zeker en fout komt vaker terug (Butler, Fazio & Marsh 2011); twijfel en goed telt pas als gekend na nog een keer zeker en goed.
const ZK_KNOPPEN = '<button class="knop zekerknop" id="check" disabled title="Ik weet het zeker"><b>!</b> Zeker</button><button class="knop gokknop" id="twijfel" disabled title="Ik weet het niet zeker"><b>?</b> Twijfel</button>';
function zkAan(t) { return !!R && R.soort !== 'examen' && t !== 'film' && t !== 'klik'; }   // tik op het gevaar: geen Zeker/Twijfel (zoals een tik op de kaart in Topo)
function plaatjeAlt(q, k) { const o = String(q.o[k]); const b = q.t === 'pl' && o.startsWith('beeld:') ? q.beelden[+o.slice(6)] : null; return b && b.alt ? ': ' + esc(b.alt) : ''; }
function optieHtml(o, q) { return isPlaatje(o) ? plaatjeSvg(q, o) : esc(o); }
function schSpel() {
  if (!R) { go('home'); return; }
  const id = R.lijst[R.i], q = VRAGEN[id], t = q.t === 'pl' ? 'mk' : q.t || 'mk';   // kies het goede plaatje werkt als meerkeuze
  if (!R.volg) R.volg = {};
  if (R.t0i !== R.i) { R.t0i = R.i; R.t0 = Date.now(); }
  try { hervatBewaar(); } catch (e) { }   // toets na herladen verder (hervat.js)   // begintijd van deze vraag, voor de minuten in het ouderoverzicht
  const sec = () => Math.min(90, Math.max(0, Math.round((Date.now() - R.t0) / 1000)));   // hooguit 90 seconden per vraag, zoals Rekenen (een open laten staan telt niet als een half uur)
  let volg = R.volg[R.i];
  if (!volg) {
    volg = t === 'wn' || t === 'film' ? q.o.map((_, k) => k) : schud(q.o ? q.o.map((_, k) => k) : []);
    if (t === 'volg' && volg.length > 1 && volg.every((k, i) => k === i)) volg.push(volg.shift());
    R.volg[R.i] = volg;
  }
  const allesBord = q.o && q.o.every(o => o.startsWith('bord:'));
  const metBeeld = !!q.beeld;
  const stappen = Array.from({ length: R.soort === 'instap' ? INSTAP_BLOK * INSTAP_BLOKKEN : R.lijst.length }, (_, k) => (R.soort === 'oef' ? '<i class="' + (k < R.antw.length ? (R.antw[k].goed ? 'ok' : 'x') : k === R.i ? 'nu' : '') + '"></i>'
    : '<i class="' + (k < R.antw.length ? 'gemaakt' : k === R.i ? 'tnu' : '') + '"' + (k < R.antw.length ? ' title="gemaakt"' : '') + '></i>')).join('');   // toets, instaptoets, examen: blauw = gemaakt, goed of fout pas bij de uitslag (Sander 28-12)
  let vak;
  const zk = zkAan(t), een = zk && (t === 'mk' || t === 'wn' || t === 'route');   // één tik: eerst kiezen, dan Zeker of Twijfel
  if (t === 'in') vak = '<div class="invul"><input id="invul" inputmode="' + (q.getal === false ? 'text' : 'decimal') + '" autocomplete="off" aria-label="Jouw antwoord" placeholder="Jouw antwoord">' + (q.eenheid ? '<span class="eenheid">' + esc(q.eenheid) + '</span>' : '') + '</div><div class="rij">' + (zk ? ZK_KNOPPEN.replace(/ disabled/g, '') : '<button class="knop" id="check">Controleer</button>') + '</div>';
  else if (t === 'route') vak = routeVak(q);
  else if (t === 'klik') vak = /tik/i.test(q.v) ? '' : '<p class="zacht klein" style="margin:0">Tik op ' + (q.wat || 'de goede weggebruiker') + ' in de tekening.</p>';
  else {
    vak = '<div class="opties' + (allesBord ? ' borden' : '') + (q.t === 'pl' ? ' plaatjes' : '') + (t === 'wn' ? ' wn' : '') + '">' + volg.map((k, nr) => '<button class="optie" data-k="' + k + '" aria-label="Antwoord ' + (nr + 1) + plaatjeAlt(q, k) + '"' + (t === 'mm' ? ' aria-pressed="false"' : '') + '>' + (t === 'mm' ? '<span class="vink" aria-hidden="true"></span>' : t === 'volg' ? '<span class="lt" aria-hidden="true"></span>' : '') + '<span>' + (t === 'film' ? '<b class="filmlt">' + FILMS[q.film].opties[k][0] + '</b> ' : '') + optieHtml(q.o[k], q) + '</span></button>').join('') + '</div>';
    if (t === 'mm' || t === 'volg') vak += '<div class="rij">' + (t === 'volg' ? '<button class="knop zacht" id="opnieuw">Opnieuw</button>' : '') + (zk ? ZK_KNOPPEN : '<button class="knop" id="check" disabled>Controleer</button>') + '</div>';
  }
  if (een) vak += '<div class="rij zkrij">' + ZK_KNOPPEN + '</div>';
  if (zk && !S.zkUitleg) { S.zkUitleg = 1; vak += '<p class="zacht klein zkuitleg" style="margin:0">Weet je het niet zeker? Kies dan <b>? Twijfel</b>.</p>'; }
  if (t === 'film') vak = '<p class="soortuitleg" id="filmtip">Kijk goed. Het filmpje stopt bij de vraag. Daarna kies je.</p>' + vak.replace('<div class="opties', '<div class="opties wacht');
  const uitleg = q.t === 'pl' && !soortZin(q, 'pl') ? '' : q.t === 'pl' ? '<p class="soortuitleg">' + SOORTUITLEG.pl + '</p>' : SOORTUITLEG[t] && t !== 'klik' && t !== 'in' && t !== 'route' ? '<p class="soortuitleg">' + SOORTUITLEG[t] + '</p>' : '';
  let h = '<div class="wrap"><div class="spelkop"><button class="terug" id="stop">✕ Stoppen</button><div class="voortgang">' + stappen + '</div>' + (R.eind ? '<span class="klok" id="klok"></span>' : '<span class="zacht klein">' + (R.i + 1) + ' / ' + R.lijst.length + '</span>') + '</div>' +
    (t === 'film' ? '<div class="filmvak' + (filmStaand() ? ' staand' : '') + '"><video id="film" src="' + (filmStaand() ? q.bronStaand : q.bron) + '" poster="' + (filmStaand() ? q.posterStaand : q.poster) + '" playsinline controls preload="auto" aria-label="Filmpje: ' + esc(FILMS[q.film].les) + '"></video></div>' : '') +
    '<div class="vraagvak' + (metBeeld ? '' : ' zonder') + (t === 'klik' || t === 'route' ? ' klikvak' : '') + '">' + (metBeeld ? '<div id="beeld">' + (t === 'route' ? routeBeeldHtml(q) : beeldSvg(q.beeld)) + '</div>' : '') +
    '<div style="display:flex;flex-direction:column;gap:14px"><div><div class="rij" style="margin-bottom:6px"><span class="eyebrow">' + esc(R.naam) + '</span><span class="sp"></span>' + (t === 'film' ? '' : '<button class="voorlees" id="lees">🔊</button>') + '</div><h2 class="vraag">' + esc(q.v) + '</h2>' + (q.sub ? '<p class="sub">' + esc(q.sub) + '</p>' : '') + uitleg + '</div>' +
    vak + '<div id="na"></div></div></div></div>';
  app().innerHTML = h;
  // Stoppen (kwaliteitscontrole 1-1): eerst de klok stilzetten, anders eindigt een volgende ronde meteen met 0 goed.
  // Bij een toets, instaptoets of proefexamen eerst vragen, want de antwoorden tellen dan niet.
  const stopNu = () => { if (R && R.klok) clearInterval(R.klok); try { hervatWeg(); } catch (e) { } R = null; go('home'); };
  $('#stop').onclick = () => {
    if (R.soort !== 'toets' && R.soort !== 'instap' && R.soort !== 'examen') return stopNu();
    if ($('#stopvraag')) return;
    const d = document.createElement('div'); d.id = 'stopvraag'; d.className = 'stopvraag'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-labelledby', 'stopvraagTekst');
    d.innerHTML = '<p id="stopvraagTekst"><b>Wil je stoppen?</b> Je antwoorden tellen dan niet.</p><div class="rij"><button class="knop" id="stopVerder">Verder met de toets</button><button class="knop zacht" id="stopJa">Stoppen</button></div>';
    $('.spelkop').after(d); $('#stopVerder').onclick = () => d.remove(); $('#stopJa').onclick = stopNu; $('#stopVerder').focus();
  };
  // Voorleestekst: vraag, soortuitleg en antwoorden. Verkeersborden lezen we niet voor (dat is juist wat je moet herkennen).
  const leesTekst = () => [...[q.v, q.sub || '', soortZin(q, q.t || t)].filter(Boolean).map(zinEind), t === 'in' || t === 'klik' || t === 'route' ? '' : volg.map(k => isPlaatje(q.o[k]) ? '' : q.o[k]).filter(Boolean).join('. '), zk && !beantwoord && R.i < 3 ? 'Weet je het niet zeker? Kies dan Twijfel.' : '' /* alleen de eerste 3 vragen van een ronde, zoals Rekenen */].filter(Boolean).join(' ');
  if ($('#lees')) $('#lees').onclick = () => { const was = S.stem; S.stem = true; zeg(leesTekst()); S.stem = was; };
  if (R.eind) { const r = R; const tik = () => { if (R !== r) { clearInterval(r.klok); return; } const s = Math.max(0, Math.round((r.eind - Date.now()) / 1000)); const k = $('#klok'); if (k) k.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(R.klok); klaar(); } }; R.klok = setInterval(tik, 1000); tik(); }
  let beantwoord = false;
  const herh = isDue(id) ? (S.w[id].h || 0) : -1;   // was dit een geplande herhaling? (vóór noteer, die de stand verandert)
  const knoppen = () => document.querySelectorAll('[data-k]');
  const zkSync = () => { const tw = $('#twijfel'), c = $('#check'); if (tw && c) tw.disabled = c.disabled; };
  // Hint voor de uitleg (thread 16): bij oefenen krijg je na je eerste fout een hint en nog één kans. Daarna pas de uitleg.
  // Geen hint bij waar/niet waar, filmpjes, meerkeuze met twee antwoorden en buiten het oefenen (toets, examen, instaptoets).
  const geefHint = keuze => {
    if (R.soort !== 'oef' || t === 'wn' || t === 'film' || (t === 'mk' && q.o.length < 3)) return false;
    const tekst = hintTekst(q, t, keuze);
    if (!tekst) return false;
    R.hint = R.hint || {}; R.hint[R.i] = true;
    noteer(id, false, R.zk); itemEvent(q, false, keuze, sec(), herh, R.zk); R.zk = undefined; bewaar();   // de eerste poging telt als fout, ook in het ouderoverzicht
    piep('fout');
    $('#na').innerHTML = '<div class="uitleg hint" role="status"><b>Probeer het nog een keer.</b><br>' + esc(tekst) + '</div>';
    if (leesSteun()) zeg('Probeer het nog een keer. ' + tekst);
    return true;
  };
  const kies = keuze => {
    if (beantwoord || !R) return;
    const goed = controleer(q, keuze), tweede = !!(R.hint && R.hint[R.i]);
    if (!goed && !tweede && geefHint(keuze)) { hintToon(q, t, keuze); return; }   // eerste fout bij oefenen: eerst een hint, dan nog een kans
    beantwoord = true;
    const z = zk ? R.zk : undefined; R.zk = undefined;   // true = zeker, false = twijfel, undefined = niet gevraagd
    R.antw.push(Object.assign(tweede ? { id, goed, keuze, hulp: true } : { id, goed, keuze }, z === undefined ? {} : { zk: z }));
    try { hervatBewaar(); } catch (e) { }
    knoppen().forEach(b => { b.disabled = true; if (R.soort === 'oef') b.classList.remove('aan'); });
    document.querySelectorAll('#check,#twijfel,#opnieuw,#invul').forEach(b => b.disabled = true);
    document.querySelectorAll('[data-wie]').forEach(g => { g.classList.remove('klikbaar'); g.removeAttribute('tabindex'); g.onclick = null; });
    if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => { if (+b.dataset.k === keuze) b.classList.add('gekozen'); });
    if (t === 'film') filmVerder(q);
    if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (g) g.classList.add('gekozen'); }
    if (t === 'route') document.querySelectorAll('.plek').forEach(g => { g.onclick = null; g.onkeydown = null; g.removeAttribute('tabindex'); });
    if (R.soort === 'oef') {
      if (!tweede) { noteer(id, goed, z); itemEvent(q, goed, keuze, sec(), herh, z); } if (goed) punten(tweede ? 5 : 10);   // na een hint telt de vraag niet als gekend (al als fout genoteerd)
      if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => { if (+b.dataset.k === q.a) b.classList.add('goed'); else if (+b.dataset.k === keuze) b.classList.add('fout'); });
      if (t === 'mm') knoppen().forEach(b => { const k = +b.dataset.k, isGoed = q.a.includes(k), gekozen = keuze.includes(k); if (gekozen) b.classList.add('vinkt'); if (isGoed) b.classList.add(gekozen ? 'goed' : 'gemist'); else if (gekozen) b.classList.add('fout'); });
      if (t === 'volg') knoppen().forEach(b => { const k = +b.dataset.k; b.classList.add(keuze[k] === k ? 'goed' : 'fout'); b.querySelector('.lt').textContent = k + 1; });
      if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[q.a] + '"]'); if (g) g.classList.add('isgoed'); if (!goed) { const f = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (f) f.classList.add('isfout'); } }
      if (t === 'in') $('#invul').classList.add(goed ? 'goed' : 'fout');
      if (t === 'route') routeNakijk(q, keuze);
      piep(goed ? 'goed' : 'fout');
      const wat = goed ? (t === 'film' ? 'Goed zo! Kijk hoe het verder gaat.' : tweede ? 'Goed zo! Nu klopt het.' : 'Goed zo!') : t === 'film' ? 'Niet goed. Kijk in het filmpje hoe het zit.' : t === 'mk' || t === 'wn' ? 'Niet goed. Het goede antwoord is groen.' : t === 'volg' ? 'Niet goed. De goede volgorde is: ' + goedTekst(q) + '.' : t === 'mm' ? 'Niet helemaal. Goed is: ' + goedTekst(q) + '.' : t === 'in' ? 'Niet goed. Het goede antwoord is ' + goedTekst(q) + '.' : t === 'route' ? 'Niet goed. De goede ' + (q.a.length > 1 ? 'route' : 'plek') + ' is groen.' + (routeFoutTekst(q, keuze) ? ' ' + esc(routeFoutTekst(q, keuze)) : '') : 'Niet goed. Het goede antwoord is ' + esc(q.o[q.a]) + '.';
      $('#na').innerHTML = '<div class="uitleg ' + (goed ? 'goed' : 'fout') + '"><b>' + wat + '</b><br>' + esc(q.u || '') + '</div><div class="rij" style="margin-top:12px"><button class="knop" id="verder">' + (R.i + 1 < R.lijst.length ? 'Volgende' : 'Klaar') + '</button></div>';
      if (leesSteun()) zeg(((goed ? (tweede ? 'Goed zo! Nu klopt het.' : 'Goed zo!') : 'Niet goed.') + ' ' + (q.u || '')).trim());   // dyslexiemodus: ook de uitleg voorlezen
      if (!goed) ufNaFout(q, $('#na')); meldKnop(q); bewaar(); $('#verder').focus(t === 'film' ? { preventScroll: true } : undefined); $('#verder').onclick = volgende;
    } else { setTimeout(volgende, 250); }
  };
  R.kies = kies; // ook voor de rooktest
  if (t === 'film') filmSpeler(q, () => beantwoord);
  if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => b.onclick = () => kies(+b.dataset.k));
  if (t === 'mm') {
    const gekozen = new Set();
    const zet = () => { knoppen().forEach(x => { const kk = +x.dataset.k; x.classList.toggle('aan', gekozen.has(kk)); x.setAttribute('aria-pressed', gekozen.has(kk)); }); $('#check').disabled = gekozen.size !== q.a.length; zkSync(); };
    // nooit meer keuzes dan goede antwoorden: een nieuwe keuze haalt de eerste weg; Controleer pas bij het goede aantal (vaste regel 21-12)
    knoppen().forEach(b => b.onclick = () => { const k = +b.dataset.k; if (gekozen.has(k)) gekozen.delete(k); else { if (gekozen.size >= q.a.length) gekozen.delete(gekozen.values().next().value); gekozen.add(k); } zet(); });
    $('#check').onclick = () => kies([...gekozen].sort());
  }
  if (t === 'volg') {
    let rij = [];
    const toon = () => { knoppen().forEach(b => { const p = rij.indexOf(+b.dataset.k); b.classList.toggle('aan', p >= 0); b.querySelector('.lt').textContent = p >= 0 ? p + 1 : ''; }); $('#check').disabled = rij.length < q.o.length; zkSync(); };
    knoppen().forEach(b => b.onclick = () => { const k = +b.dataset.k; if (rij.includes(k)) rij = rij.slice(0, rij.indexOf(k)); else rij.push(k); toon(); if (rij.length === q.o.length) $('#check').focus(); });
    $('#opnieuw').onclick = () => { rij = []; toon(); };
    $('#check').onclick = () => kies(rij.slice());
    toon();
  }
  if (t === 'in') {
    const inv = $('#invul'); const stuur = () => { if (inv.value.trim()) kies(inv.value.trim()); };
    $('#check').onclick = stuur; inv.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); stuur(); } };
    setTimeout(() => inv.focus(), 50);
  }
  if (t === 'route') routeStart(q, een ? k => R.zkKies(k) : kies, () => beantwoord);
  if (t === 'klik') document.querySelectorAll('#beeld [data-wie]').forEach(g => {
    const k = q.o.indexOf(g.dataset.wie); if (k < 0) return;
    g.classList.add('klikbaar'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Weggebruiker ' + g.dataset.wie);
    g.onclick = () => kies(k); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(k); } };
  });
  if (zk) {
    const c = $('#check'), tw = $('#twijfel');
    if (een) {
      // één-tik-vormen: je tik kiest het antwoord (opnieuw tikken kiest een ander), Zeker of Twijfel stuurt het in
      let keus = null;
      R.zkKies = k => { if (beantwoord) return; keus = k; c.disabled = tw.disabled = false;
        knoppen().forEach(b => { b.classList.toggle('aan', +b.dataset.k === k); b.setAttribute('aria-pressed', +b.dataset.k === k); }); };
      if (t === 'mk' || t === 'wn') knoppen().forEach(b => b.onclick = () => R.zkKies(+b.dataset.k));
      const stuur = z => { if (keus == null) { toast('Kies eerst een antwoord.'); return; } R.zk = z; const k = keus;
        if (t === 'route' && R.routeReset) { kies(k); if (!beantwoord) { keus = null; c.disabled = tw.disabled = true; } return; }
        kies(k); if (!beantwoord) { keus = null; c.disabled = tw.disabled = true; knoppen().forEach(b => b.classList.remove('aan')); } };   // na een hint: opnieuw kiezen
      c.onclick = () => stuur(true); tw.onclick = () => stuur(false);
      if (t === 'route' && R.routeReset) { const reset = R.routeReset; R.routeReset = () => { keus = null; c.disabled = tw.disabled = true; reset(); }; const o = $('#opnieuw'); if (o) o.onclick = R.routeReset; }
    } else {
      const stuur = c.onclick; c.onclick = () => { R.zk = true; stuur(); }; tw.onclick = () => { R.zk = false; stuur(); };
      if (t === 'in') $('#invul').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); toast('Kies Zeker of Twijfel.'); } };
    }
  }
  document.onkeydown = e => {
    if (SCHERM !== 'spel') return;
    if (!beantwoord && (t === 'mk' || t === 'wn' || t === 'film') && !document.querySelector('.opties.wacht') && /^[1-4]$/.test(e.key) && volg[+e.key - 1] != null) { const b = document.querySelector('[data-k="' + volg[+e.key - 1] + '"]'); if (!b || !b.disabled) (een ? R.zkKies : kies)(volg[+e.key - 1]); }
    else if (!beantwoord && t === 'wn' && /^[wWnN]$/.test(e.key)) (een ? R.zkKies : kies)(/w/i.test(e.key) ? 0 : 1);
    else if (!beantwoord && t === 'route' && /^[1-9]$/.test(e.key) && R.routeToets) R.routeToets(e.key);
    else if (!beantwoord && t === 'klik' && /^[a-dA-D]$/.test(e.key) && q.o.includes(e.key.toUpperCase())) (een ? R.zkKies : kies)(q.o.indexOf(e.key.toUpperCase()));
    else if (beantwoord && e.key === 'Enter' && $('#verder')) { e.preventDefault(); volgende(); }
  };
  if (leesSteun() && t !== 'film') zeg(leesTekst());   // dyslexiemodus: vanzelf voorlezen (het filmpje heeft een eigen stem)
  else if (S.stem && R.soort === 'oef' && (S.niveau || 1) <= 2 && t !== 'film') zeg(q.v);
}
// Filmvraag: het filmpje speelt tot de vraag en stopt dan; pas dan kun je kiezen. Na je keuze speelt het antwoord, tot vlak
// voor de eindkaart. Pauzeren en terugspoelen mag altijd; vooruitspoelen voorbij de vraag kan pas na je antwoord.
// smal, staand scherm (telefoon): de staande versie met alleen de tekening groot
function filmStaand() { try { return matchMedia('(max-width: 640px) and (orientation: portrait)').matches; } catch (e) { return false; } }
function filmSpeler(q, klaar) {
  const v = $('#film'), opties = document.querySelector('.opties'); if (!v) return;
  const open = () => { if (!opties.classList.contains('wacht')) return; opties.classList.remove('wacht'); const tip = $('#filmtip'); if (tip) tip.textContent = 'Het filmpje staat stil. Kies je antwoord.';
    // laag scherm (laptop 1366x768): scrol zodat alle antwoorden in beeld staan (kwaliteitscontrole 1-1)
    const laatste = opties.lastElementChild; if (laatste && laatste.getBoundingClientRect().bottom > innerHeight) try { laatste.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (e) { } };
  v.addEventListener('timeupdate', () => {
    if (!klaar() && v.currentTime >= q.stop) { v.pause(); if (v.currentTime > q.stop + .5) v.currentTime = q.stop; open(); }
    if (klaar() && v.dataset.door && v.currentTime >= q.tot) { v.pause(); delete v.dataset.door; }
  });
  v.addEventListener('error', open); // filmpje laadt niet (offline): dan toch kunnen kiezen
  setTimeout(() => { if (v.readyState < 2) open(); }, 15000);
  const p = v.play(); if (p && p.catch) p.catch(() => { const tip = $('#filmtip'); if (tip) tip.textContent = 'Tik op het filmpje om te starten. Het stopt bij de vraag.'; });
}
function filmVerder(q) { const v = $('#film'); if (!v) return; try { v.currentTime = q.door; v.dataset.door = '1'; const p = v.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
function hintTekst(q, t, keuze) {
  if (q.hint) return q.hint;   // eigen hint bij de vraag (bijvoorbeeld bij gevaarherkenning)
  if (t === 'mk') return q.o.length >= 4 ? 'Dat antwoord is fout. Nog een fout antwoord is weg.' : 'Dat antwoord is fout. Het is nu weg.';
  if (t === 'mm') {
    const fout = keuze.filter(k => !q.a.includes(k)).length, mis = q.a.filter(k => !keuze.includes(k)).length;
    return fout ? (fout === 1 ? 'Er zit een fout antwoord bij.' : 'Er zitten ' + fout + ' foute antwoorden bij.') + ' Haal het vinkje weg.' : mis === 1 ? 'Je mist nog één goed antwoord.' : 'Je mist nog ' + mis + ' goede antwoorden.';
  }
  if (t === 'in') {
    const goed = String(q.a[0]), g = parseFloat(goed.replace(',', '.')), k = parseFloat(String(keuze).replace(',', '.'));
    if (q.getal !== false && !isNaN(g) && !isNaN(k) && g !== k) return 'Het goede getal is ' + (g > k ? 'groter' : 'kleiner') + '.';
    if (q.getal === false && /^[a-z]/i.test(goed)) return 'Het woord begint met de letter ' + goed[0].toLowerCase() + '.';
    return 'Lees de vraag nog eens goed.';
  }
  if (t === 'volg') { const n = keuze.filter((k, i) => k === i).length; return (n === 0 ? 'Er staat er nog geen op de goede plek.' : n === 1 ? 'Eén staat al op de goede plek.' : n + ' staan al op de goede plek.') + ' Tik op Opnieuw en probeer het nog een keer.'; }
  if (t === 'route') { const id = (keuze || []).find((k, i) => k !== q.a[i]); return id && !q.a.includes(id) ? 'Plek ' + id + ' is niet goed. Die is nu rood.' : 'De plekken kloppen, maar de volgorde niet.'; }
  if (t === 'klik') return LD[q.ld] && LD[q.ld].d === 'V' ? voorrangHint(q.id) : 'Kijk nog eens goed naar de tekening.';
  return '';
}
// Na de hint: het foute antwoord zichtbaar fout maken en weer laten kiezen.
function hintToon(q, t, keuze) {
  if (t === 'mk') {
    const fout = [...document.querySelectorAll('[data-k]')].filter(b => +b.dataset.k !== q.a);
    fout.forEach(b => { if (+b.dataset.k === keuze) { b.disabled = true; b.classList.add('fout', 'weg'); } });
    if (q.o.length >= 4) { const nog = schud(fout.filter(b => !b.disabled))[0]; if (nog) { nog.disabled = true; nog.classList.add('weg'); } }
  }
  if (t === 'in') { const i = $('#invul'); if (i) { i.classList.add('fout'); i.select(); i.oninput = () => i.classList.remove('fout'); } }
  if (t === 'route') { const id = (keuze || []).find((k, i) => k !== q.a[i]); const g = id && !q.a.includes(id) && document.querySelector('.plek[data-plek="' + id + '"]'); if (R.routeReset) R.routeReset(); if (g) { g.classList.add('isfout'); g.onclick = null; g.onkeydown = null; g.removeAttribute('tabindex'); } }   // meteen terug naar het begin: een nieuwe keuze wordt niet meer gewist
  if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (g) { g.classList.add('isfout'); g.classList.remove('klikbaar'); g.onclick = null; g.removeAttribute('tabindex'); } }
}
function volgende() { if (!R) return; noodrem(); instapVerder(); R.i++;
  /* Slimme Start: tijd om tijdens een oefenronde, dan stopt de ronde na deze vraag (zelfde als Rekenen, keuring 16 SB2) */
  if (R.soort === 'oef' && R.i < R.lijst.length && typeof opnSlimVoorbij === 'function' && opnSlimVoorbij(R)) R.lijst = R.lijst.slice(0, R.i);
  if (R.i >= R.lijst.length) klaar(); else go('spel'); }
function klaar() {
  if (!R || R.klaar) return; R.klaar = true; if (R.klok) clearInterval(R.klok); try { hervatWeg(); } catch (e) { } VORIGE_RONDE = R.lijst.slice(0, R.antw.length);
  const goed = R.antw.filter(a => a.goed).length, van = R.lijst.length;
  if (R.soort === 'instap') { for (const a of R.antw) if (!a.goed) noteer(a.id, false, a.zk); instapKlaar(); bewaar(); sync(); go('uitslag'); return; }
  if (R.soort !== 'oef') {
    for (const a of R.antw) a.goed ? toetsGoed(a.id) : noteer(a.id, false, a.zk);
    const pct = goed / van; const naam = R.soort === 'examen' ? R.ex.naam : 'Toets ' + R.ld.naam;
    R.gehaald = R.soort === 'examen' ? goed >= R.ex.goed : pct >= 0.8;
    const sk = R.soort === 'examen' ? 'ex:' + R.exk : R.ld.id;
    if (R.gehaald && !S.stempel[sk]) { S.stempel[sk] = vandaag(); punten(R.soort === 'examen' ? 100 : 50); }
    // omhoog via de toetsen (zoals Rekenen, 25-12): alle lessen van je niveau gehaald? Dan ga je naar het volgende niveau.
    if (R.gehaald && R.soort === 'toets' && R.ld && R.ld.n === S.niveau && S.niveau < NIVEAUS.length && ldVanNiveau(S.niveau).filter(l => !ldDicht(l)).every(l => S.stempel[l.id]) && !S.dicht['n' + (S.niveau + 1)]) {
      S.niveau++; R.omhoog = S.niveau; }
    S.best[sk] = Math.max(S.best[sk] || 0, R.soort === 'examen' ? goed : Math.round(100 * pct));
    S.toetsen.push({ datum: vandaag(), naam, goed, van, gehaald: R.gehaald }); if (S.toetsen.length > 200) S.toetsen = S.toetsen.slice(-200);
    gezinEvent({ t: 'uitslag', naam, goed, van });
  }
  rondeKlaar(); bewaar();
  go('uitslag');
}
function schUitslag() {
  if (!R) { go('home'); return; }
  const goed = R.antw.filter(a => a.goed).length, van = R.lijst.length, fout = R.antw.filter(a => !a.goed);
  const niet = van - R.antw.length; // niet beantwoord (tijd op)
  let kop, tekst;
  if (R.soort === 'instap') { const N = NIVEAUS[R.instapN - 1]; kop = 'Jij zit op niveau ' + R.instapN; tekst = goed + ' van de ' + van + ' goed. Begin bij ' + N.naam + ': ' + N.titel.toLowerCase() + '.' + (fout.length ? ' Wat fout ging, zie je hieronder.' : ''); }
  else if (R.soort === 'oef') { const hulp = R.antw.filter(x => x.goed && x.hulp).length;   // na een hint goed: telt als hulp (kwaliteitscontrole 1-1)
    kop = goed + ' van de ' + van + ' goed' + (hulp ? ', waarvan ' + hulp + ' met hulp' : ''); tekst = goed === van && !hulp ? 'Alles goed! Knap gedaan.' : goed === van ? 'Goed gedaan. Wat met hulp ging, komt nog eens terug.' : 'Wat fout ging, komt de volgende keer vaker terug.'; }
  else if (R.soort === 'examen') { kop = R.gehaald ? 'Geslaagd!' : 'Nog niet geslaagd'; tekst = goed + ' van de ' + van + ' goed. Je had er ' + R.ex.goed + ' nodig.' + (niet ? ' ' + niet + ' vragen had je niet meer gemaakt.' : ''); }
  else { kop = R.gehaald ? 'Toets gehaald!' : 'Toets nog niet gehaald'; tekst = goed + ' van de ' + van + ' goed. Met 80% goed haal je de stempel.' + (R.omhoog ? ' Alle toetsen van je niveau gehaald. Je gaat nu naar niveau ' + R.omhoog + ': ' + NIVEAUS[R.omhoog - 1].naam.toLowerCase() + '!' : ''); }
  let h = '<div class="wrap" style="max-width:980px"><div class="kaart" style="text-align:center"><span class="eyebrow">' + esc(R.naam) + '</span><h1 style="font-size:34px;margin:6px 0">' + kop + '</h1><p class="zacht" style="margin:0 0 14px">' + tekst + '</p><div class="rij" style="justify-content:center">' +
    '<button class="knop" id="thuis">Klaar</button>' +   // strenge variant: Klaar eerst, even groot en even sterk als Nog een ronde (kwaliteitscontrole 1-1, NIET LIVE)

    (R.soort === 'instap' ? '' : R.ld ? '<button class="knop" id="nog">Nog een ronde</button><button class="knop zacht" id="les">Terug naar de les</button>' : R.exk ? '<button class="knop" id="nogex">Nog een keer</button>' : '') + (fout.length && R.soort !== 'oef' && (!gezinAan() || S.gezin) ? '<button class="knop" id="oeffout">Oefen je fouten</button>' : '') + '</div></div>';
  if (fout.length && R.soort !== 'oef') h += '<div class="sectie">Dit ging fout</div><div class="fouten">' + fout.map(a => { const q = VRAGEN[a.id]; return '<div class="kaart"><div class="rij" style="align-items:flex-start;gap:16px">' + (q.beeld ? '<div style="flex:0 0 min(300px,100%)">' + beeldSvg(q.beeld) + '</div>' : '') + '<div style="flex:1;min-width:220px"><b>' + esc(q.v) + '</b>' + (q.sub ? '<p class="sub" style="font-size:15px">' + esc(q.sub) + '</p>' : '') + '<p class="klein" style="margin:8px 0 4px">Jouw antwoord: ' + antwTekst(q, a.keuze) + (a.zk === true ? ' (zeker)' : a.zk === false ? ' (twijfel)' : '') + '</p><p class="klein" style="margin:0 0 8px">Goed antwoord: <b>' + goedTekst(q) + '</b></p><div class="uitleg fout" style="font-size:15px">' + esc(q.u || '') + '</div></div></div></div>'; }).join('') + '</div>';
  h += '</div>';
  app().innerHTML = h;
  STERWACHT = 0;   // strenge variant: geen melding voor een nieuwe ster (kwaliteitscontrole 1-1, NIET LIVE)
  if (R.gehaald) { piep('ster'); feest(R.soort === 'examen' ? 'Geslaagd voor het ' + R.ex.naam.toLowerCase() + '!' : 'Stempel verdiend voor ' + R.ld.naam + '!'); }
  const r = R;
  const nog = $('#nog'); if (nog) nog.onclick = () => startRonde(r.ld, r.soort);
  const ls = $('#les'); if (ls) ls.onclick = () => go('les', r.ld.id);
  const ne = $('#nogex'); if (ne) ne.onclick = () => startExamen(r.exk);
  const of = $('#oeffout'); if (of) of.onclick = () => startFouten(fout.map(a => a.id));
  $('#thuis').onclick = () => { R = null; go('home'); };
}
function feest(t) {
  const d = document.createElement('div'); d.className = 'feest';
  d.innerHTML = '<div class="kaart"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#E3F4EA" stroke="#2E9C6A" stroke-width="6"/><path d="M36 62 L53 78 L86 44" fill="none" stroke="#2E9C6A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>' + esc(t) + '</h2><button class="knop">Top!</button></div>';
  document.body.appendChild(d); d.querySelector('button').onclick = () => d.remove(); d.onclick = e => { if (e.target === d) d.remove(); };
}

// ---------- ouderhoek ----------
function schOuder() {
  if (!OUDER_OPEN) return pinScherm();
  let h = '<div class="wrap" style="max-width:980px"><div class="rij" style="margin-bottom:14px"><button class="terug" id="tr">← Terug</button><h1 style="font-size:30px">Ouderhoek</h1></div>';
  h += '<div class="kaart"><span class="eyebrow">' + (S.naam === 'Jij' ? 'Jouw voortgang' : 'Voortgang van ' + esc(S.naam)) + '</span><table style="margin-top:8px"><tr><th>Niveau</th><th>Lessen gelezen</th><th>Gekend</th><th class="balkcel"></th></tr>' + NIVEAUS.map(N => { const lds = ldVanNiveau(N.nr), ids = idsVanNiveau(N.nr); return '<tr><td><b>' + N.naam + '</b> · ' + N.titel + '</td><td>' + lds.filter(l => S.gelezen[l.id]).length + ' / ' + lds.length + '</td><td>' + pctGekend(ids) + '%</td><td class="balkcel">' + balk(ids) + '</td></tr>'; }).join('') + '</table>' +
    '<div class="rij" style="margin-top:12px"><label class="klein">Niveau van uw kind <select class="invoer" id="niv" style="width:auto;font-size:16px;padding:6px">' + NIVEAUS.map(N => '<option value="' + N.nr + '"' + (N.nr === S.niveau ? ' selected' : '') + '>' + N.naam + '</option>').join('') + '</select></label></div></div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Verkeersexamen groep 7</span><p class="klein">Weet u de datum van het verkeersexamen? Dan ziet uw kind een aftelling en een knop naar het proefexamen.</p><div class="rij"><input type="date" id="exd" class="invoer" style="width:auto;font-size:16px;padding:8px" value="' + esc(S.examendatum || '') + '"><button class="knop klein" id="exok">Bewaren</button>' + (S.examendatum ? '<button class="knop klein zacht" id="exweg">Weghalen</button>' : '') + '</div></div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Onderdelen dichtzetten</span><p class="klein">Alles staat open. Zet hier dicht wat uw kind (nog) niet moet zien.</p>' + NIVEAUS.map(N => '<details style="margin:8px 0"><summary><label><input type="checkbox" data-dicht="n' + N.nr + '" ' + (S.dicht['n' + N.nr] ? '' : 'checked') + '> <b>' + N.naam + '</b> · ' + N.titel + '</label></summary><div class="vinkjes" style="max-height:none">' + ldVanNiveau(N.nr).map(l => '<label><input type="checkbox" data-dicht="' + l.id + '" ' + (S.dicht[l.id] ? '' : 'checked') + '> ' + esc(l.naam) + '</label>').join('') + '</div></details>').join('') + '</div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Toetsen en proefexamens</span>' + (S.toetsen.length ? '<table style="margin-top:8px"><tr><th>Datum</th><th>Onderdeel</th><th>Goed</th><th></th></tr>' + S.toetsen.slice().reverse().map(t => '<tr><td>' + nlDatum(t.datum) + '</td><td>' + esc(t.naam) + '</td><td>' + t.goed + ' / ' + t.van + '</td><td>' + (t.gehaald ? '<b style="color:var(--goed)">gehaald</b>' : 'nog niet') + '</td></tr>').join('') + '</table>' : '<p class="zacht klein">Nog geen toetsen gemaakt.</p>') + '</div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Waar het op gebaseerd is</span><p class="klein">De lessen volgen de kerndoelen voor verkeer: in de basisschool kerndoel 35 (en het nieuwe conceptkerndoel 28E mens en maatschappij: "neemt op een veilige en verantwoorde wijze deel aan het verkeer"), in de onderbouw van het voortgezet onderwijs kerndoel 35 en 42. Niveau 3 bereidt voor op het theoretisch verkeersexamen van groep 7, niveau 6 op het theorie-examen voor de bromfiets (rijbewijs AM). De regels komen uit het Reglement verkeersregels en verkeerstekens (RVV 1990). De verkeersborden zijn de officiële tekeningen uit het RVV (Wikimedia Commons, publiek domein). De andere tekeningen zijn zelf gemaakt.</p></div>';
  h += steunKaartHtml(true);
  h += gezinOuderKaart();
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Alles wissen</span><p class="klein zacht">Wist alle voortgang op dit apparaat.</p><div id="rs"><button class="knop klein zacht" id="r1">Reset…</button></div></div></div>';
  app().innerHTML = h; gezinOuderKnoppen(); steunKaartKnoppen();
  $('#tr').onclick = () => { OUDER_OPEN = false; go('home'); };
  $('#niv').onchange = function () { S.niveau = +this.value; bewaar(); toast('Niveau bewaard'); };
  $('#exok').onclick = () => { S.examendatum = $('#exd').value || ''; bewaar(); toast(S.examendatum ? 'Examendatum bewaard' : 'Geen datum gekozen'); schOuder(); };
  const exw = $('#exweg'); if (exw) exw.onclick = () => { S.examendatum = ''; bewaar(); schOuder(); };
  document.querySelectorAll('[data-dicht]').forEach(c => c.onchange = () => { if (c.checked) delete S.dicht[c.dataset.dicht]; else S.dicht[c.dataset.dicht] = true; bewaar(); });
  $('#r1').onclick = () => { $('#rs').innerHTML = '<p><b>Weet u het zeker?</b> Dit kan niet ongedaan worden.</p><div class="rij"><button class="knop klein" id="r2">Ja, alles wissen</button><button class="knop klein zacht" id="r0">Nee</button></div>'; $('#r0').onclick = () => schOuder(); $('#r2').onclick = () => { const pin = S.pin, gz = S.gezin, tg = S.toegang; S = nieuweToestand(); S.pin = pin; if (gz) { S.gezin = gz; S.toegang = tg; } bewaar(); OUDER_OPEN = false; go('welkom'); }; };
}
function pinScherm() {
  const nieuw = !S.pin;
  app().innerHTML = '<div class="wrap"><div class="kaart" style="max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center"><h2>Ouderhoek</h2><p class="zacht">' + (nieuw ? 'Kies een pincode van 4 cijfers. Die heeft u nodig om hier terug te komen.' : 'Typ de pincode.') + '</p><div class="stipjes">' + [0, 1, 2, 3].map(i => '<i class="' + (i < PIN_IN.length ? 'aan' : '') + '"></i>').join('') + '</div><div class="pin">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : '<button data-p="' + k + '">' + k + '</button>').join('') + '</div><p id="pm" class="zacht"></p><button class="terug" id="tr">← Terug</button></div></div>';
  $('#tr').onclick = () => go('home');
  document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const k = b.dataset.p; if (k === '⌫') PIN_IN = PIN_IN.slice(0, -1); else if (PIN_IN.length < 4) PIN_IN += k;
    if (PIN_IN.length === 4) { if (nieuw) { S.pin = PIN_IN; bewaar(); OUDER_OPEN = true; } else if (PIN_IN === S.pin) OUDER_OPEN = true; const fout = !OUDER_OPEN; PIN_IN = ''; schOuder(); if (fout) $('#pm').textContent = 'Die code klopt niet.'; return; }
    pinScherm();
  });
}

// ---------- start ----------
function start() {
  laadToestand(); hulpstandToepassen();
  $('#logo').onclick = () => { if (S.naam) { if (R && R.klok) clearInterval(R.klok); R = null; go('home'); } };
  const gz = gezinStart();
  // ?test=1 (knop "Instaptoets" op op-niveau.nl): meteen groep kiezen en de instaptoets, anoniem en zonder naam.
  // In de app-schil (?schil=1) regelt opnapp.js dit. Een kind met eigen voortgang verliest niets: dan alleen de test.
  if (!gz && !OPN_SCHIL && /[?&]test=1/.test(location.search) && !S.gezin) { if (S.naam && !S.opnTest) go('instapKlas'); else OPN_VAK.test.start(); return; }
  go(gz || (S.naam ? 'home' : 'welkom'));
}
