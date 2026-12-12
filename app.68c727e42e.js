const BOUW = '68c727e42e';
// ===== Master-ontwikkelaarsinlog van Op Niveau (in alle apps precies hetzelfde bestand) =====
// Eén persoonlijke code die in elke app alles opent: alle niveaus en levels, alles bekijken, het docentscherm.
// - In de app staat alleen een PBKDF2-hash van de code (SHA-256, 310.000 rondes, eigen zout). De code zelf staat nergens.
// - Intypen kan in elk docent-inlogveld. Daarna blijft dit apparaat ontgrendeld (localStorage 'gs-master').
//   Alle apps op groefsema1984.github.io delen die opslag: één keer inloggen opent ze allemaal.
// - Leerlinggegevens blijven op de server beveiligd: daar staat dezelfde code als scripteigenschap MASTER_CODE.
// - Nieuwe code? node tools/masterhash.js "nieuwe code" en vervang GS_MASTER hieronder in elke app.
const GS_MASTER = { zout:'53f9cf2edac16f4de9305d71fdc2f092', rondes:310000, hash:'41f70387e1bb11cb9e56b02b26b86c39e4dff6f9023a4f742132232142dabbea' };
const GS_MASTER_KEY = 'gs-master';
const gsMasterNorm = c => String(c||'').trim().toLowerCase();
async function gsMasterCheck(code){
  try{
    const c=gsMasterNorm(code); if(!c||!(window.crypto&&crypto.subtle)) return false;
    const zout=new Uint8Array(GS_MASTER.zout.match(/../g).map(h=>parseInt(h,16)));
    const sleutel=await crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:zout,iterations:GS_MASTER.rondes},sleutel,256);
    return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')===GS_MASTER.hash;
  }catch(e){ return false }
}
// code op dit apparaat (alleen gezet na een geslaagde controle)
const gsMasterCode = () => { try{ return localStorage.getItem(GS_MASTER_KEY)||'' }catch(e){ return '' } };
const gsMaster = () => !!gsMasterCode();
// controleert de code; klopt hij, dan wordt dit apparaat ontgrendeld en geeft hij true
async function gsMasterIn(code){
  if(!await gsMasterCheck(code)) return false;
  try{ localStorage.setItem(GS_MASTER_KEY,gsMasterNorm(code)) }catch(e){}
  return true;
}
// vergrendelt dit apparaat weer (in alle apps tegelijk)
function gsMasterUit(){ try{ localStorage.removeItem(GS_MASTER_KEY) }catch(e){} }
// Makerstoegang vanaf het startscherm van de Op Niveau-app: het startscherm opent het vak met #gsm=<code>.
// De code gaat meteen uit het adres. Is hij nieuw op dit apparaat, dan stopt de app even (de rest van dit script
// draait niet, zodat het vak niet doorstuurt), wordt de code gecontroleerd tegen GS_MASTER en laadt de pagina opnieuw.
if(/^#gsm=/.test(location.hash)){
  const c=gsMasterNorm(decodeURIComponent(location.hash.slice(5)));
  history.replaceState(null,'',location.pathname+location.search);
  if(c!==gsMasterCode()){ gsMasterIn(c).then(()=>location.reload()); throw new Error('De code wordt gecontroleerd'); }
}

/* Socialemediaknoppen Op Niveau: in de voettekst van elke site en app, in deze vaste volgorde.
   DIT IS DE ENIGE PLEK MET DE PROFIELLINKS. Dit bestand is in elke Op Niveau-repo precies hetzelfde:
   pas je een link aan, kopieer het bestand dan naar alle repo's (zie de README van op-niveau.nl).
   - TikTok: de gebruikersnaam kan pas na 31-12-2026 worden gewijzigd; pas daarna de link hieronder aan.
   - LinkedIn: er is nog geen bedrijfspagina. Zolang url leeg is, wordt het icoon niet getoond.
   Iconen: Simple Icons (CC0). Ze nemen de tekstkleur over (currentColor), dus de rustige kleur van de voettekst. */
var OP_NIVEAU_SOCIAAL = [
  { naam: 'Instagram', url: 'https://www.instagram.com/op_niveau.nl/',
    pad: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077' },
  { naam: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597145458784',
    pad: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z' },
  { naam: 'TikTok', url: 'https://www.tiktok.com/@taalenrekenenopniveau',
    pad: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' },
  { naam: 'LinkedIn', url: '',
    pad: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' }
];

/* De knoppen als HTML. Elke link opent in een nieuw tabblad; de naam staat in aria-label en title. */
function sociaalKnoppen() {
  var a = OP_NIVEAU_SOCIAAL.filter(function (s) { return s.url; }).map(function (s) {
    return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="Op Niveau op ' + s.naam + ' (opent in een nieuw tabblad)" title="' + s.naam + '">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + s.pad + '"/></svg></a>';
  }).join('');
  return a ? '<nav class="on-sociaal" aria-label="Op Niveau op sociale media">' + a + '</nav>' : '';
}

/* Statische pagina's: zet de knoppen in elk leeg element met data-sociaal. */
(function () {
  if (typeof document === 'undefined') return;
  function vul() {
    var el = document.querySelectorAll('[data-sociaal]');
    for (var i = 0; i < el.length; i++) if (!el[i].firstChild) el[i].outerHTML = sociaalKnoppen();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vul); else vul();
})();

// Op Niveau · voorleesstem Aoede (Google Chirp 3 HD). Zelfde bestand in alle vakken: bij een wijziging overal bijwerken.
// De app stuurt alleen de tekst van een zin en de taal naar de server van Op Niveau (functie "stem"), nooit iets over het kind.
// De server neemt elke zin één keer op en geeft een vast geluidsbestand terug. Lukt dat niet (geen internet, dagrem vol, oude browser),
// dan leest de app die zin voor met de stem van het apparaat, zoals vroeger.
const AOEDE = { url: 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/stem', uit: false, vol: false, urls: new Map(), el: null, beurt: 0, klaar: null, bezig: false };
function aoedeOntgrendel() {   // iPhone/iPad: geluid mag pas na een tik; tijdens de tik het audio-element even stil laten spelen
  try { if (AOEDE.el || typeof Audio === 'undefined') return; const a = new Audio(); AOEDE.el = a;
    a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA'; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { }
}
function aoedeUrl(t, taal) {
  t = String(t).replace(/\s+/g, ' ').trim(); const k = taal + '|' + t;
  if (AOEDE.urls.has(k)) return AOEDE.urls.get(k);
  if (AOEDE.uit || AOEDE.vol || !t || t.length > 300 || !/[A-Za-zÀ-ÿ0-9]/.test(t) || typeof fetch !== 'function') return Promise.resolve(null);
  const p = new Promise(ok => {
    const stop = typeof AbortController === 'function' ? new AbortController() : null; const tijd = setTimeout(() => { try { stop && stop.abort(); } catch (e) { } AOEDE.urls.delete(k); ok(null); }, 12000);
    fetch(AOEDE.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ t, taal }), signal: stop ? stop.signal : undefined })
      .then(r => r.json()).then(j => { clearTimeout(tijd); if (j && j.ok && j.url) return ok(j.url); if (j && j.fout === 'vol') AOEDE.vol = true; AOEDE.urls.delete(k); ok(null); })
      .catch(() => { clearTimeout(tijd); AOEDE.urls.delete(k); ok(null); });
  });
  AOEDE.urls.set(k, p); return p;
}
function aoedeSpeel(url, tempo) {
  return new Promise(klaar => {
    let af = false; const k = x => { if (af) return; af = true; AOEDE.klaar = null; klaar(x); }; AOEDE.klaar = k;
    try { const a = AOEDE.el || (AOEDE.el = new Audio()); a.onended = () => k(true); a.onerror = () => k(false); a.src = url;
      try { a.preservesPitch = true; a.defaultPlaybackRate = tempo; a.playbackRate = tempo; } catch (e) { }
      const p = a.play(); if (p && p.catch) p.catch(() => k(false)); } catch (e) { k(false); }
  });
}
function aoedeApparaat(z, taal, tempo, stem) {   // één zin met de stem van het apparaat, wacht tot hij klaar is
  return new Promise(klaar => {
    if (typeof speechSynthesis === 'undefined') return klaar(false);
    let af = false; const k = x => { if (af) return; af = true; clearTimeout(t); AOEDE.klaar = null; klaar(x); }; AOEDE.klaar = k;
    const t = setTimeout(() => k(true), 4000 + z.length * 150);
    try { const u = new SpeechSynthesisUtterance(z); u.lang = stem ? stem.lang : (taal === 'en' ? 'en-GB' : 'nl-NL'); if (stem) u.voice = stem; u.rate = tempo; u.pitch = 1;
      u.onend = () => k(true); u.onerror = () => k(false); speechSynthesis.speak(u); } catch (e) { k(false); }
  });
}
// ----- meeloopbalk: loopt mee met de stem, zodat je ziet hoe ver het voorlezen is (Sander 10-12, zoals bij Engels) -----
// Staat er een .luisterbalk op het scherm, dan loopt die mee; anders verschijnt bovenaan het scherm een dun balkje.
// Voortgang = voorgelezen tekens / alle tekens; binnen een zin met de opname (currentTime/duration) of een schatting.
const ABALK = { aan: false, tot: 1, klaar: 0, zin: 0, frac: 0, start: 0, duur: 1, audio: false, raf: 0 };
function aoedeBalkEls() {
  if (typeof document === 'undefined' || !document.body) return [];
  let els = Array.from(document.querySelectorAll('.luisterbalk'));
  if (!els.length) { const b = document.createElement('div'); b.className = 'luisterbalk vast'; b.setAttribute('role', 'progressbar'); b.setAttribute('aria-label', 'Voorlezen');
    b.setAttribute('aria-valuemin', '0'); b.setAttribute('aria-valuemax', '100'); b.appendChild(document.createElement('span')); document.body.appendChild(b); els = [b]; }
  return els;
}
function aoedeBalkZet(p) { const w = Math.max(0, Math.min(1, p)); aoedeBalkEls().forEach(b => { b.classList.toggle('aan', ABALK.aan); const s = b.firstElementChild; if (s) s.style.width = (w * 100).toFixed(1) + '%'; b.setAttribute('aria-valuenow', String(Math.round(w * 100))); }); }
function aoedeBalkTik() {
  try { cancelAnimationFrame(ABALK.raf); } catch (e) { } if (!ABALK.aan) return;
  let f = ABALK.frac; const a = AOEDE.el;
  if (ABALK.audio && a && a.duration > 0 && isFinite(a.duration)) f = Math.min(1, a.currentTime / a.duration);
  else if (!ABALK.audio && ABALK.start) f = Math.min(.97, (Date.now() - ABALK.start) / ABALK.duur);
  ABALK.frac = f; aoedeBalkZet((ABALK.klaar + ABALK.zin * f) / ABALK.tot);
  try { ABALK.raf = requestAnimationFrame(aoedeBalkTik); } catch (e) { }
}
function aoedeBalkStart(tot) { Object.assign(ABALK, { aan: true, tot: Math.max(1, tot), klaar: 0, zin: 0, frac: 0, start: 0, audio: false }); aoedeBalkZet(0); aoedeBalkTik(); }
function aoedeBalkZin(len, audio, tempo) { Object.assign(ABALK, { zin: len, frac: 0, audio: !!audio, start: audio ? 0 : Date.now(), duur: Math.max(600, len * 75 / (tempo || 1)) }); }
function aoedeBalkZinKlaar() { ABALK.klaar += ABALK.zin; Object.assign(ABALK, { zin: 0, frac: 0, start: 0 }); }
function aoedeBalkStop(af) { try { cancelAnimationFrame(ABALK.raf); } catch (e) { } if (!ABALK.aan) return; if (af) aoedeBalkZet(1); ABALK.aan = false; setTimeout(() => { if (!ABALK.aan) aoedeBalkZet(af ? 1 : 0); }, af ? 600 : 0); }
const aoedeZinnen = t => String(t).replace(/([.!?])\s+/g, '$1\n').split('\n').map(z => z.trim()).filter(Boolean);
function aoedeStop() { AOEDE.beurt++; AOEDE.bezig = false; aoedeBalkStop(false); try { if (AOEDE.el) AOEDE.el.pause(); } catch (e) { } try { if (AOEDE.klaar) AOEDE.klaar(false); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } }
// stukken: [{taal:'nl'|'en', t:'tekst'}]. o.tempo: tempo voor de apparaatstem; o.aoedeTempo: afspeeltempo van de opname; o.stem(taal): stem van het apparaat
async function aoedeLees(stukken, o = {}) {
  aoedeStop(); aoedeOntgrendel(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const rij = []; stukken.forEach(x => aoedeZinnen(x.t).forEach(z => rij.push({ z, taal: x.taal || 'nl' })));
  rij.slice(0, 3).forEach(x => aoedeUrl(x.z, x.taal));   // alvast ophalen
  aoedeBalkStart(rij.reduce((n, x) => n + x.z.length, 0));
  for (let i = 0; i < rij.length; i++) {
    if (beurt !== AOEDE.beurt) return;
    if (rij[i + 3]) aoedeUrl(rij[i + 3].z, rij[i + 3].taal);
    const { z, taal } = rij[i]; let url = await aoedeUrl(z, taal);
    if (!url && !AOEDE.vol && beurt === AOEDE.beurt) url = await aoedeUrl(z, taal);   // een nieuwe zin opnemen duurt soms even: nog één keer proberen
    if (beurt !== AOEDE.beurt) return;
    aoedeBalkZin(z.length, !!url);
    if (url && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; }
    if (url && beurt === AOEDE.beurt && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; }   // afspelen geweigerd (bijv. nog geen tik gehad): nog één keer
    if (beurt !== AOEDE.beurt) return;
    aoedeBalkZin(z.length, false, o.tempo || 1);
    await aoedeApparaat(z, taal, o.tempo || 1, o.stem ? o.stem(taal) : null);
    aoedeBalkZinKlaar();
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true); }
}
// iPhone/iPad: geluid mag pas na een tik. Ontgrendel het audio-element bij de eerste tik op de pagina,
// zodat ook het vanzelf voorlezen bij de volgende vraag met Aoede gaat (en niet met de stem van het apparaat).
try { if (typeof document !== 'undefined') ['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, aoedeOntgrendel, { capture: true, passive: true })); } catch (e) { }

/* ===== Tekeningen: verkeersborden, weggebruikers en verkeerssituaties (alles zelf getekend als SVG) ===== */
// Borden zijn getekend naar de vormen en kleuren uit het Reglement verkeersregels en verkeerstekens (RVV 1990, bijlage 1).
// Geen afbeeldingen van anderen: alle lijnen hieronder zijn eigen werk.

// ---------- pictogrammen (zwart op wit, in een vak van 100x100, midden 50,50) ----------
const PICTO = {
  fiets: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="62" r="13"/><circle cx="70" cy="62" r="13"/><path d="M30 62 L43 40 L63 40 L70 62 M43 40 L52 62 L63 40 M39 33 H48 M61 32 L64 40 M57 32 H66"/><circle cx="52" cy="62" r="2.5" fill="${k}"/></g>`,
  brommer: (k = '#111') => `<g fill="${k}"><circle cx="30" cy="66" r="9" fill="none" stroke="${k}" stroke-width="4.5"/><circle cx="71" cy="66" r="9" fill="none" stroke="${k}" stroke-width="4.5"/><path d="M24 56 Q30 44 46 46 L60 46 L66 32 L72 32 L74 36 L70 38 L78 58 L71 58 L64 44 L58 58 L36 58 Q30 56 24 56Z"/></g>`,
  voetganger: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M50 36 L46 56 L38 78 M46 56 L58 78 M48 42 L36 52 M48 42 L62 50"/></g><circle cx="52" cy="25" r="7" fill="${k}"/>`,
  kinderen: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M40 42 L37 58 L30 76 M37 58 L45 76 M39 46 L30 54 M39 46 L50 50 M62 50 L60 62 L55 76 M60 62 L66 76 M61 53 L52 52 M61 53 L70 60"/></g><circle cx="42" cy="31" r="6.5" fill="${k}"/><circle cx="63" cy="41" r="5.5" fill="${k}"/>`,
  auto: (k = '#111') => `<g fill="${k}"><path d="M18 62 L20 50 Q22 46 28 45 L36 34 Q38 32 42 32 L62 32 Q66 32 68 35 L76 45 Q82 46 82 50 L83 62 Z"/><circle cx="32" cy="64" r="7"/><circle cx="68" cy="64" r="7"/></g><g fill="#fff"><path d="M40 36 L60 36 L65 44 L36 44 Z"/></g>`,
  vrachtwagen: (k = '#111') => `<g fill="${k}"><rect x="14" y="30" width="48" height="30" rx="2"/><path d="M64 38 L76 38 L86 50 L86 60 L64 60 Z"/><circle cx="28" cy="64" r="7"/><circle cx="48" cy="64" r="7"/><circle cx="76" cy="64" r="7"/></g><path d="M68 41 L75 41 L82 50 L68 50Z" fill="#fff"/>`,
  tram: (k = '#111') => `<g fill="${k}"><path d="M30 28 L70 28 Q76 28 76 34 L76 70 L24 70 L24 34 Q24 28 30 28Z"/><rect x="47" y="14" width="6" height="14"/><path d="M38 14 L62 14" stroke="${k}" stroke-width="3"/></g><rect x="30" y="34" width="40" height="18" fill="#fff"/><circle cx="34" cy="62" r="3" fill="#fff"/><circle cx="66" cy="62" r="3" fill="#fff"/>`,
  verkeerslicht: () => `<rect x="38" y="20" width="24" height="60" rx="6" fill="#111"/><circle cx="50" cy="32" r="7" fill="#E0322F"/><circle cx="50" cy="50" r="7" fill="#F2B21B"/><circle cx="50" cy="68" r="7" fill="#2EA44F"/>`,
  bocht: (k = '#111') => `<path d="M58 82 L58 58 Q58 44 44 40 L40 39 Q32 36 32 26 L32 20" fill="none" stroke="${k}" stroke-width="8" stroke-linecap="round"/>`,
  drempel: (k = '#111') => `<path d="M14 70 L32 70 Q50 44 68 70 L86 70" fill="none" stroke="${k}" stroke-width="7" stroke-linejoin="round"/>`,
  versmalling: (k = '#111') => `<path d="M34 84 L34 62 L42 42 L42 18 M66 84 L66 62 L58 42 L58 18" fill="none" stroke="${k}" stroke-width="6" stroke-linejoin="round"/>`,
  zebra: (k = '#111') => `<g fill="${k}"><rect x="18" y="74" width="10" height="8"/><rect x="34" y="74" width="10" height="8"/><rect x="50" y="74" width="10" height="8"/><rect x="66" y="74" width="10" height="8"/></g>` + `<g fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 36 L46 52 L38 68 M46 52 L57 68 M48 41 L38 49 M48 41 L60 47"/></g><circle cx="52" cy="27" r="6" fill="${k}"/>`,
};

// ---------- bordvormen ----------
const ROOD = '#C8102E', BLAUW = '#0E4DA4', GEEL = '#F5B800';
function bordRond(inhoud, rand = ROOD) { return `<circle cx="50" cy="50" r="47" fill="${rand}"/><circle cx="50" cy="50" r="37" fill="#fff"/><g transform="translate(50 50) scale(.78) translate(-50 -50)">${inhoud}</g>`; }
function bordBlauw(inhoud) { return `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${BLAUW}"/><g transform="translate(50 50) scale(.8) translate(-50 -50)">${inhoud}</g>`; }
function bordDriehoek(inhoud) { return `<path d="M50 6 L96 88 L4 88 Z" fill="${ROOD}" stroke="${ROOD}" stroke-width="6" stroke-linejoin="round"/><path d="M50 22 L83 81 L17 81 Z" fill="#fff"/><g transform="translate(50 60) scale(.48) translate(-50 -50)">${inhoud}</g>`; }
function bordVierkant(inhoud, kleur = BLAUW) { return `<rect x="4" y="4" width="92" height="92" rx="8" fill="#fff"/><rect x="8" y="8" width="84" height="84" rx="6" fill="${kleur}"/>${inhoud}`; }
const wit = s => s.replace(/#111/g, '#fff');

// id: [naam, soort, svg-inhoud]
// soort: verbod · gebod · waarschuwing · voorrang · aanwijzing · parkeren · snelheid
const BORDEN = {
  'voorrang-geven': ['Voorrang verlenen', 'voorrang', `<path d="M4 10 L96 10 L50 92 Z" fill="${ROOD}" stroke="${ROOD}" stroke-width="6" stroke-linejoin="round"/><path d="M20 18 L80 18 L50 72 Z" fill="#fff"/>`],
  'stop': ['Stop, voorrang verlenen', 'voorrang', `<path d="M30 3 L70 3 L97 30 L97 70 L70 97 L30 97 L3 70 L3 30 Z" fill="#fff"/><path d="M31.5 7 L68.5 7 L93 31.5 L93 68.5 L68.5 93 L31.5 93 L7 68.5 L7 31.5 Z" fill="${ROOD}"/><text x="50" y="61" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="#fff">STOP</text>`],
  'voorrangsweg': ['Voorrangsweg', 'voorrang', `<path d="M50 2 L98 50 L50 98 L2 50 Z" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M50 18 L82 50 L50 82 L18 50 Z" fill="${GEEL}"/>`],
  'einde-voorrangsweg': ['Einde voorrangsweg', 'voorrang', `<path d="M50 2 L98 50 L50 98 L2 50 Z" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M50 18 L82 50 L50 82 L18 50 Z" fill="${GEEL}"/><g stroke="#222" stroke-width="5"><path d="M30 38 L62 70 M38 30 L70 62"/></g>`],
  'kruispunt-voorrangsweg': ['Kruispunt met een voorrangsweg: jij hebt voorrang', 'voorrang', bordDriehoek(`<path d="M50 6 L50 94" stroke="#111" stroke-width="16"/><path d="M14 50 L86 50" stroke="#111" stroke-width="7"/>`)],
  'zijweg': ['Zijweg van rechts: jij hebt voorrang', 'voorrang', bordDriehoek(`<path d="M44 6 L44 94" stroke="#111" stroke-width="16"/><path d="M44 50 L88 50" stroke="#111" stroke-width="7"/>`)],
  'kruispunt': ['Gevaarlijk kruispunt: verkeer van rechts gaat voor', 'waarschuwing', bordDriehoek(`<path d="M12 12 L88 88 M88 12 L12 88" stroke="#111" stroke-width="10"/>`)],
  'rotonde': ['Rotonde', 'gebod', bordBlauw(`<g fill="none" stroke="#fff" stroke-width="7"><path d="M50 22 A28 28 0 0 1 74 64"/><path d="M68 70 A28 28 0 0 1 26 64"/><path d="M26 58 A28 28 0 0 1 44 23"/></g><g fill="#fff"><path d="M41 15 L55 22 L42 31Z"/><path d="M81 58 L74 72 L67 59Z"/><path d="M18 66 L26 52 L34 65Z"/></g>`)],
  'gesloten': ['Gesloten voor alle voertuigen (in beide richtingen)', 'verbod', bordRond('')],
  'inrijden-verboden': ['Inrijden verboden (eenrichtingsweg)', 'verbod', `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${ROOD}"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>`],
  'eenrichtingsweg': ['Eenrichtingsweg', 'aanwijzing', bordVierkant(`<path d="M50 18 L70 42 L58 42 L58 82 L42 82 L42 42 L30 42 Z" fill="#fff"/>`)],
  'verboden-fietsers': ['Verboden voor fietsers', 'verbod', bordRond(PICTO.fiets())],
  'verboden-voetgangers': ['Verboden voor voetgangers', 'verbod', bordRond(PICTO.voetganger())],
  'verboden-vrachtauto': ['Verboden voor vrachtauto\'s', 'verbod', bordRond(PICTO.vrachtwagen())],
  'verboden-brommers': ['Verboden voor bromfietsen', 'verbod', bordRond(PICTO.brommer())],
  'verboden-auto': ['Verboden voor auto\'s', 'verbod', bordRond(PICTO.auto())],
  'inhaalverbod': ['Verboden in te halen', 'verbod', bordRond(`<g transform="translate(-4 4) scale(.55)"><path d="M18 62 L20 50 Q22 46 28 45 L36 34 Q38 32 42 32 L62 32 Q66 32 68 35 L76 45 Q82 46 82 50 L83 62 Z" fill="${ROOD}"/><circle cx="32" cy="64" r="7" fill="${ROOD}"/><circle cx="68" cy="64" r="7" fill="${ROOD}"/></g><g transform="translate(46 4) scale(.55)">${PICTO.auto()}</g>`)],
  'max30': ['Maximumsnelheid 30 km per uur', 'snelheid', bordRond('<text x="50" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">30</text>')],
  'max50': ['Maximumsnelheid 50 km per uur', 'snelheid', bordRond('<text x="50" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">50</text>')],
  'fietspad': ['Verplicht fietspad', 'gebod', bordBlauw(wit(PICTO.fiets()))],
  'fiets-bromfietspad': ['Verplicht fiets- en bromfietspad', 'gebod', bordBlauw(`<g transform="translate(20 4) scale(.6)">${wit(PICTO.fiets())}</g><g transform="translate(20 38) scale(.6)">${wit(PICTO.brommer())}</g>`)],
  'onverplicht-fietspad': ['Onverplicht fietspad (hier mag je fietsen, maar het hoeft niet)', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="#111"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="19" fill="#fff">fietspad</text>`],
  'voetpad': ['Voetpad', 'gebod', bordBlauw(wit(PICTO.voetganger()))],
  'rechtdoor': ['Verplicht rechtdoor', 'gebod', bordBlauw(`<path d="M50 14 L72 40 L58 40 L58 84 L42 84 L42 40 L28 40 Z" fill="#fff"/>`)],
  'rechtsaf': ['Verplicht rechtsaf', 'gebod', bordBlauw(`<path d="M34 86 L34 54 Q34 40 48 40 L62 40 L62 26 L84 48 L62 70 L62 56 L50 56 L50 86 Z" fill="#fff"/>`)],
  'parkeerverbod': ['Parkeerverbod', 'parkeren', `<circle cx="50" cy="50" r="47" fill="${ROOD}"/><circle cx="50" cy="50" r="37" fill="${BLAUW}"/><path d="M24 24 L76 76" stroke="${ROOD}" stroke-width="10"/>`],
  'stopverbod': ['Stopverbod (je mag hier niet eens even stilstaan)', 'parkeren', `<circle cx="50" cy="50" r="47" fill="${ROOD}"/><circle cx="50" cy="50" r="37" fill="${BLAUW}"/><path d="M24 24 L76 76 M76 24 L24 76" stroke="${ROOD}" stroke-width="10"/>`],
  'parkeren': ['Parkeerplaats', 'parkeren', bordVierkant('<text x="50" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="64" fill="#fff">P</text>')],
  'oversteekplaats': ['Oversteekplaats voor voetgangers (zebrapad)', 'aanwijzing', bordVierkant(`<path d="M50 14 L88 86 L12 86 Z" fill="#fff"/><g transform="translate(50 56) scale(.5) translate(-50 -50)">${PICTO.zebra()}</g>`)],
  'let-op-zebra': ['Pas op: oversteekplaats voor voetgangers', 'waarschuwing', bordDriehoek(PICTO.zebra())],
  'let-op-kinderen': ['Pas op: overstekende kinderen', 'waarschuwing', bordDriehoek(PICTO.kinderen())],
  'let-op-fietsers': ['Pas op: fietsers en bromfietsers steken over', 'waarschuwing', bordDriehoek(PICTO.fiets())],
  'let-op-verkeerslichten': ['Pas op: verkeerslichten', 'waarschuwing', bordDriehoek(PICTO.verkeerslicht())],
  'let-op-tram': ['Pas op: tram', 'waarschuwing', bordDriehoek(PICTO.tram())],
  'let-op-bocht': ['Gevaarlijke bocht', 'waarschuwing', bordDriehoek(PICTO.bocht())],
  'let-op-drempel': ['Drempel of verkeersdrempel', 'waarschuwing', bordDriehoek(PICTO.drempel())],
  'let-op-versmalling': ['De weg wordt smaller', 'waarschuwing', bordDriehoek(PICTO.versmalling())],
  'erf': ['Woonerf: stapvoets rijden, kinderen mogen op straat spelen', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><rect x="10" y="71" width="80" height="3" fill="#fff"/>`],
  'einde-erf': ['Einde woonerf', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><path d="M8 76 L92 24" stroke="${ROOD}" stroke-width="7"/>`],
  'bebouwde-kom': ['Begin bebouwde kom (hier geldt 50 km per uur, tenzij anders aangegeven)', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text>`],
  'einde-bebouwde-kom': ['Einde bebouwde kom', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text><path d="M8 72 L92 28" stroke="${ROOD}" stroke-width="6"/>`],
  'doodlopend': ['Doodlopende weg', 'aanwijzing', bordVierkant(`<rect x="42" y="36" width="16" height="48" fill="#fff"/><rect x="24" y="20" width="52" height="16" fill="${ROOD}"/>`)],
  'bushalte': ['Bushalte', 'aanwijzing', bordVierkant('<text x="50" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" fill="#fff">BUS</text>')],
  'autoweg': ['Autoweg (alleen voor motorvoertuigen die harder kunnen dan 60 km per uur)', 'aanwijzing', bordVierkant(`<g transform="translate(8 6) scale(.84)">${wit(PICTO.auto())}</g>`)],
  'autosnelweg': ['Autosnelweg', 'aanwijzing', bordVierkant(`<path d="M18 84 L40 30 M82 84 L60 30" stroke="#fff" stroke-width="8"/><path d="M50 44 L50 54 M50 64 L50 78" stroke="#fff" stroke-width="5"/><path d="M14 30 L86 30" stroke="#fff" stroke-width="10"/><path d="M22 30 L22 42 M78 30 L78 42" stroke="#fff" stroke-width="6"/>`)],
};
const BORDSOORT = { verbod: 'Verbodsbord', gebod: 'Gebodsbord', waarschuwing: 'Waarschuwingsbord', voorrang: 'Voorrangsbord', aanwijzing: 'Aanwijzingsbord', parkeren: 'Parkeerbord', snelheid: 'Snelheidsbord' };
function bordSvg(id, grootte) {
  const b = BORDEN[id]; if (!b) return '';
  return `<svg class="bord" viewBox="0 0 100 100" ${grootte ? `width="${grootte}" height="${grootte}"` : ''} role="img" aria-label="Verkeersbord">${b[2]}</svg>`;
}

// ---------- weggebruikers van bovenaf (neus naar boven, midden op 0,0) ----------
const KLEUREN = ['#2F6FB3', '#C8651A', '#6544B8', '#127F76', '#B73A3A', '#3B4252'];
function voertuig(soort, kleur) {
  kleur = kleur || '#2F6FB3';
  switch (soort) {
    case 'auto': return `<rect x="-11" y="-20" width="22" height="40" rx="6" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-8.5" y="-11" width="17" height="8" rx="2" fill="#cfe3f5"/><rect x="-8.5" y="9" width="17" height="5" rx="2" fill="#cfe3f5"/><rect x="-10" y="-21" width="5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="5" y="-21" width="5" height="2.5" rx="1" fill="#ffe9a8"/>`;
    case 'vrachtwagen': return `<rect x="-13" y="-44" width="26" height="20" rx="3" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10.5" y="-41" width="21" height="6" rx="1.5" fill="#cfe3f5"/><rect x="-14" y="-22" width="28" height="66" rx="2" fill="#e9e6df" stroke="#1b1f2a" stroke-width="1.2"/>`;
    case 'bus': return `<rect x="-13" y="-40" width="26" height="80" rx="5" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10" y="-36" width="20" height="7" rx="2" fill="#cfe3f5"/><rect x="-9" y="-24" width="18" height="58" rx="2" fill="rgba(255,255,255,.25)"/>`;
    case 'tram': return `<rect x="-13" y="-62" width="26" height="124" rx="8" fill="#F2C230" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10" y="-58" width="20" height="7" rx="2" fill="#cfe3f5"/><path d="M-13 -20 H13 M-13 22 H13" stroke="#1b1f2a" stroke-width="1.2"/>`;
    case 'fiets': return `<rect x="-1.6" y="-15" width="3.2" height="30" rx="1.5" fill="#1b1f2a"/><rect x="-7" y="-9" width="14" height="2.6" rx="1.3" fill="#1b1f2a"/><ellipse cx="0" cy="1" rx="6" ry="4.5" fill="${kleur}"/><circle cx="0" cy="-1" r="3.6" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/>`;
    case 'brommer': return `<rect x="-2.6" y="-17" width="5.2" height="34" rx="2.6" fill="#1b1f2a"/><rect x="-8" y="-10" width="16" height="3" rx="1.5" fill="#1b1f2a"/><ellipse cx="0" cy="2" rx="7" ry="5" fill="${kleur}"/><circle cx="0" cy="0" r="4.4" fill="#e8e8e8" stroke="#1b1f2a" stroke-width="1"/>`;
    case 'voetganger': return `<ellipse cx="0" cy="0" rx="7" ry="4.5" fill="${kleur}"/><circle cx="0" cy="0" r="3.6" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/>`;
    case 'hond': return `<ellipse cx="0" cy="3" rx="4" ry="8" fill="${kleur === '#2F6FB3' ? '#8B5A3C' : kleur}"/><circle cx="0" cy="-7" r="3.6" fill="${kleur === '#2F6FB3' ? '#8B5A3C' : kleur}"/><path d="M0 11 l2 5" stroke="#5a3a26" stroke-width="1.6" stroke-linecap="round"/>`;
    case 'bal': return `<circle r="5.5" fill="#fff" stroke="#1b1f2a" stroke-width="1"/><path d="M-5.5 0 H5.5 M0 -5.5 V5.5" stroke="#E0322F" stroke-width="1.6"/>`;
    case 'ambulance': return `<rect x="-11" y="-22" width="22" height="44" rx="5" fill="#fff" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-11" y="-2" width="22" height="5" fill="#F2C230"/><rect x="-6" y="-24" width="12" height="4" rx="1.5" fill="#2F6FB3"/><rect x="-8.5" y="-13" width="17" height="7" rx="2" fill="#cfe3f5"/>`;
  }
  return '';
}
// Gevaarherkenning: 'jij' (oranje ring + label, niet aantikbaar), richtingaanwijzer, pijl met wat iemand gaat doen, telefoon.
const VOORKANT = { auto: 20, ambulance: 22, vrachtwagen: 44, bus: 40, tram: 62, fiets: 15, brommer: 17, voetganger: 5, hond: 11, bal: 6 };
function jijSvg(x, y) { return `<g aria-hidden="true"><rect x="${x - 15}" y="${y - 9}" width="30" height="18" rx="9" fill="#F28C28" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">jij</text></g>`; }
function extraSvg(p) { // in het gedraaide assenstelsel van het voertuig: voorkant is -y, rechts is +x
  const f = VOORKANT[p.soort] || 20, groot = f >= 20; let s = '';
  if (p.jij) s += `<circle r="${groot ? f + 6 : f + 7}" fill="none" stroke="#F28C28" stroke-width="2.6" stroke-dasharray="5 3"/>`;
  if (p.knipper) { const k = p.knipper === 'r' ? 1 : -1; s += `<circle cx="${k * 11}" cy="${-f + 1}" r="3.4" fill="#F2B21B" stroke="#9a6400"/><circle cx="${k * 11}" cy="${f - 1}" r="3.4" fill="#F2B21B" stroke="#9a6400"/>`; }
  if (p.pijl) { const d = p.pijl === 'rd' ? `M0 ${-f - 4} V${-f - 52}` : p.pijl === 'r' ? `M0 ${-f - 4} V${-f - 16} Q0 ${-f - 30} 14 ${-f - 30} H46` : p.pijl === 'l' ? `M0 ${-f - 4} V${-f - 16} Q0 ${-f - 30} -14 ${-f - 30} H-46` : `M0 ${f + 4} V${f + 46}`; s += `<path d="${d}" fill="none" stroke="#0C1D48" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#vp)" opacity=".85"/>`; }
  if (p.telefoon) s += `<rect x="3" y="-9" width="6" height="9" rx="1.2" fill="#1b1f2a" stroke="#7FD3FF" stroke-width="1.4"/>`;
  return s;
}
const PIJLPUNT = '<defs><marker id="vp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#0C1D48"/></marker></defs>';
function labelSvg(t, x, y) { return `<g class="lbl"><circle class="raak" cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#0C1D48" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="700" font-size="13" fill="#0C1D48">${t}</text></g>`; }

// ---------- kruispunt van bovenaf ----------
// spec: { soort:'gelijk'|'voorrang'|'rotonde', armen:['n','o','z','w'], hoofd:'nz'|'wo' (de voorrangsweg),
//         tram:'nz'|'wo', fietspaden:true, zebra:['z'], lichten:false, uitrit:'w', onverhard:'o',
//         wie:[{ l:'A', soort:'auto', van:'z', naar:'l'|'rd'|'r', kleur }] }
// Rechts rijden: wie uit het zuiden komt rijdt rechts van de middenstreep omhoog.
const RICHTING = { z: 0, w: 90, n: 180, o: 270 }; // draaihoek: van 'z' rij je naar boven
function draai(x, y, hoek) { const r = hoek * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [150 + (x - 150) * c - (y - 150) * s, 150 + (x - 150) * s + (y - 150) * c]; }
function kruispuntSvg(k) {
  const armen = k.armen || ['n', 'o', 'z', 'w'];
  const B = 40; // halve wegbreedte
  const fp = !!k.fietspaden, F = 14;
  let s = '<rect width="300" height="300" fill="#CFE3BF"/>';
  // stoepen/fietspaden en asfalt per arm (getekend voor 'z' en daarna gedraaid)
  const arm = (a, laag) => `<g transform="rotate(${RICHTING[a]} 150 150)">${laag}</g>`;
  const isOnverhard = a => k.onverhard === a;
  // borden blijven rechtop staan, ook langs een gedraaide arm
  const bordOp = (a, x, y, id, sc) => { const [bx, by] = draai(x, y, RICHTING[a]); return `<g transform="translate(${bx} ${by}) scale(${sc}) translate(-50 -50)">${BORDEN[id][2]}</g>`; };
  for (const a of armen) {
    let l = '';
    if (fp) l += `<rect x="${150 - B - F - 8}" y="150" width="${2 * (B + F + 8)}" height="150" fill="#D9D5CC"/><rect x="${150 - B - F - 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/><rect x="${150 + B + 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/>`;
    else l += `<rect x="${150 - B - 9}" y="150" width="${2 * (B + 9)}" height="150" fill="#D9D5CC"/>`;
    l += `<rect x="${150 - B}" y="150" width="${2 * B}" height="150" fill="${isOnverhard(a) ? '#B79B6E' : '#5D6470'}"/>`;
    if (isOnverhard(a)) l += `<g fill="#9C8257">${Array.from({ length: 14 }, (_, i) => `<circle cx="${150 - B + 6 + (i * 37) % (2 * B - 10)}" cy="${150 + B + 10 + i * 8}" r="2"/>`).join('')}</g>`;
    else l += `<path d="M150 ${150 + B + 14} V300" stroke="#fff" stroke-width="2.5" stroke-dasharray="12 10"/>`;
    s += arm(a, l);
  }
  // middenvlak
  if (k.soort === 'rotonde') {
    s += `<circle cx="150" cy="150" r="${B + 46}" fill="${fp ? '#D9D5CC' : '#D9D5CC'}"/>`;
    if (fp) s += `<circle cx="150" cy="150" r="${B + 40}" fill="none" stroke="#B5543C" stroke-width="${F}"/>`;
    s += `<circle cx="150" cy="150" r="${B + 26}" fill="#5D6470"/><circle cx="150" cy="150" r="${B - 6}" fill="#9FC98A" stroke="#fff" stroke-width="3"/>`;
    for (const a of armen) s += arm(a, `<rect x="${150 - B}" y="${150 + B + 14}" width="${2 * B}" height="40" fill="#5D6470"/>`);
  } else s += `<rect x="${150 - B}" y="${150 - B}" width="${2 * B}" height="${2 * B}" fill="#5D6470"/>`;
  // tramrails
  if (k.tram) for (const a of (k.tram === 'nz' ? ['n', 'z'] : ['w', 'o'])) s += arm(a, `<path d="M${150 - 6} ${150 - B} V300 M${150 + 6} ${150 - B} V300" stroke="#A9AFB8" stroke-width="2"/>`);
  if (k.tram) s += k.tram === 'nz' ? `<path d="M144 0 V300 M156 0 V300" stroke="#A9AFB8" stroke-width="2"/>` : `<path d="M0 144 H300 M0 156 H300" stroke="#A9AFB8" stroke-width="2"/>`;
  // zebra's
  for (const a of (k.zebra || [])) s += arm(a, Array.from({ length: 8 }, (_, i) => `<rect x="${150 - B + 2 + i * 10}" y="${150 + B + (k.soort === 'rotonde' ? 60 : 16)}" width="6" height="22" fill="#fff"/>`).join(''));
  // haaientanden: bij de armen waar je voorrang moet verlenen
  const geven = k.soort === 'voorrang' ? armen.filter(a => !(k.hoofd || 'nz').includes(a)) : k.soort === 'rotonde' && k.haaientanden !== false ? armen : [];
  for (const a of geven) {
    const y = 150 + B + (k.soort === 'rotonde' ? 50 : 6);
    s += arm(a, Array.from({ length: 5 }, (_, i) => { const x = 150 + 3 + i * 7.4; return `<path d="M${x} ${y} L${x + 3.4} ${y + 7} L${x + 6.8} ${y} Z" fill="#fff"/>`; }).join(''));
    s += bordOp(a, 150 + B + (fp ? F + 10 : 12), y + 22, 'voorrang-geven', .18);
  }
  if (k.soort === 'voorrang') for (const a of armen.filter(a => (k.hoofd || 'nz').includes(a))) s += bordOp(a, 150 + B + (fp ? F + 10 : 12), 150 + B + 28, 'voorrangsweg', .17);
  if (k.soort === 'rotonde' && k.haaientanden !== false) s += bordOp('z', 150 + B + (fp ? F + 10 : 12), 150 + B + 92, 'rotonde', .17);
  // uitrit: een inrit met doorlopende stoep
  if (k.uitrit) s += arm(k.uitrit, `<rect x="${150 - 22}" y="${150 + B}" width="44" height="${150 - B}" fill="#8C8F96"/><rect x="${150 - 30}" y="${150 + B}" width="60" height="12" fill="#D9D5CC"/><path d="M${150 - 22} ${150 + B + 12} V300 M${150 + 22} ${150 + B + 12} V300" stroke="#B4B0A6" stroke-width="2"/>`);
  // weggebruikers
  const dat = [];
  for (const w of (k.wie || [])) {
    if (w.opRotonde) { // rijdt al op de rotonde, net vóór de plek waar de ander de rotonde op wil
      const h0 = RICHTING[w.van], t = 128 * Math.PI / 180, R = B + 12;
      const [px, py] = draai(150 + R * Math.cos(t), 150 + R * Math.sin(t), h0);
      const [lx, ly] = draai(150 + (R + 34) * Math.cos(t), 150 + (R + 34) * Math.sin(t), h0);
      dat.push(`<g${w.l ? ` data-wie="${w.l}"` : ''}><g transform="translate(${px} ${py}) rotate(${128 + h0})">${voertuig(w.soort, w.kleur)}</g>${w.l ? labelSvg(w.l, lx, ly) : ''}</g>`);
      continue;
    }
    const h = RICHTING[w.van]; const fietser = w.soort === 'fiets' || w.soort === 'brommer' && w.fietspad; const voet = w.soort === 'voetganger';
    let x = 150 + (fietser ? (fp ? B + 10 : 30) : 18), y = 150 + B + (w.soort === 'vrachtwagen' ? 62 : w.soort === 'bus' ? 58 : w.soort === 'tram' ? 84 : 32) + (k.soort === 'rotonde' ? 46 : 0) + (w.afstand || 0);
    if (w.soort === 'tram') x = 150;
    if (voet) { x = 150 + B + 4; y = 150 + B + 26 + (k.soort === 'rotonde' ? 46 : 0); }
    if (k.uitrit === w.van) { x = 150; y = 150 + B + 34; }
    const [px, py] = draai(x, y, h);
    let pijl = '';
    if (w.naar && !voet) {
      const ly = y - (w.soort === 'vrachtwagen' ? 50 : w.soort === 'tram' ? 68 : w.soort === 'bus' ? 46 : 24);
      let d;
      if (k.soort === 'rotonde') {
        const R = B + 6;
        d = w.naar === 'r' ? `M${x} ${ly} Q${x} ${150 + R * .55} ${150 + R + 4} ${150 + 18}` : w.naar === 'rd' ? `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 Q${150 + R} ${150 - R} ${150 + 18} ${150 - R - 10}` : `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 A${R} ${R} 0 0 0 150 ${150 - R} A${R} ${R} 0 0 0 ${150 - R - 4} ${150 - 18}`;
      } else if (w.naar === 'rd') d = `M${x} ${ly} L${x} ${150 - B - 16}`;
      else if (w.naar === 'r') d = `M${x} ${ly} L${x} ${150 + 22} Q${x} ${150 + 18 - 0} ${x + 10} ${150 + 18} L${150 + B + 14} ${150 + 18}`;
      else d = `M${x} ${ly} L${x} ${150 + 6} Q${x} ${150 - 18} ${150 - 8} ${150 - 18} L${150 - B - 16} ${150 - 18}`;
      pijl = `<g transform="rotate(${h} 150 150)"><path d="${d}" fill="none" stroke="#0C1D48" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#vp)" opacity=".85"/></g>`;
    }
    const rot = voet ? h - 90 : h;
    let lbl = '';
    if (w.l || w.jij) { const off = w.soort === 'fiets' || w.soort === 'brommer' || voet ? 18 : 26; const [lx, ly2] = draai(x + (fietser || voet ? off : -off - 4), y + 6, h); lbl = w.l ? labelSvg(w.l, lx, ly2) : jijSvg(lx, ly2); }
    dat.push(pijl + `<g${w.l ? ` data-wie="${w.l}"` : ''}><g transform="translate(${px} ${py}) rotate(${rot})">${voertuig(w.soort, w.kleur)}${extraSvg(Object.assign({}, w, { pijl: null }))}</g>${lbl}</g>`);
  }
  // lichten
  if (k.lichten) for (const a of armen) s += arm(a, `<g transform="translate(${150 + B + (fp ? F + 12 : 14)} ${150 + B + 8})"><rect x="-5" y="-13" width="10" height="26" rx="3" fill="#1b1f2a"/><circle cx="0" cy="-7" r="3" fill="${(k.lichten[a] || '') === 'rood' ? '#E0322F' : '#4a2a2a'}"/><circle cx="0" cy="0" r="3" fill="${(k.lichten[a] || '') === 'oranje' ? '#F2B21B' : '#4a422a'}"/><circle cx="0" cy="7" r="3" fill="${(k.lichten[a] || '') === 'groen' ? '#2EA44F' : '#2a4a32'}"/></g>`);
  // agent
  if (k.agent) s += `<g transform="translate(150 150) rotate(${RICHTING[k.agent] || 0})"><circle r="11" fill="#fff" stroke="#0C1D48" stroke-width="2"/><ellipse cx="0" cy="0" rx="9" ry="5.5" fill="#1F3B73"/><circle r="4.5" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/><path d="M-14 0 H-9 M9 0 H14" stroke="#1F3B73" stroke-width="3" stroke-linecap="round"/></g>`;
  return `<svg class="scene" viewBox="0 0 300 300" role="img" aria-label="Kruispunt van bovenaf"><defs><marker id="vp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#0C1D48"/></marker></defs>${s}${dat.join('')}</svg>`;
}

// ---------- rechte weg van bovenaf (links naar rechts) ----------
// spec: { fietspad:true|'beide', stoep:true, zebra:x, bushalte:x, parkeren:true, middenstreep:'onderbroken'|'doorgetrokken', bebouwd, nacht,
//         wie:[{ l, soort, x, baan:'rechts'|'links'|'fietspad'|'stoep'|'parkeer'|'fietspad-boven', richting:'o'|'w', kleur, deur:true }], borden:[{id,x}] }
function wegSvg(w) {
  const H = 220, fp = w.fietspad;
  let s = `<rect width="400" height="${H}" fill="${w.nacht ? '#22303F' : '#CFE3BF'}"/>`;
  // van boven naar beneden: stoep, fietspad, rijbaan (2 stroken), [parkeerstrook], fietspad, stoep
  const lagen = [];
  let y = 18;
  const voeg = (naam, h, kleur) => { lagen.push({ naam, y, h }); s += `<rect x="0" y="${y}" width="400" height="${h}" fill="${kleur}"/>`; y += h; };
  if (w.stoep !== false) voeg('stoep-boven', 20, '#D9D5CC');
  if (fp === 'beide') voeg('fietspad-boven', 22, '#B5543C');
  if (fp) voeg('berm-boven', 6, '#9FC98A');
  voeg('links', 44, '#5D6470'); voeg('rechts', 44, '#5D6470');
  if (w.parkeren) voeg('parkeer', 34, '#6B717C');
  if (fp) voeg('berm', 6, '#9FC98A');
  if (fp) voeg('fietspad', 22, '#B5543C');
  if (w.stoep !== false) voeg('stoep', 20, '#D9D5CC');
  const L = Object.fromEntries(lagen.map(l => [l.naam, l]));
  const mid = L.rechts.y;
  s += w.middenstreep === 'doorgetrokken' ? `<path d="M0 ${mid} H400" stroke="#fff" stroke-width="3"/>` : `<path d="M0 ${mid} H400" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`;
  // zijwegen (onder = aan jouw rechterkant als je naar rechts rijdt) en uitritten; haai: haaientanden voor wie uit de zijweg komt
  for (const z of (w.zijweg || [])) {
    const onder = z.kant !== 'boven', y0 = onder ? L.rechts.y + 44 : 0, y1 = onder ? H : L.links.y;
    s += `<rect x="${z.x - 26}" y="${y0}" width="52" height="${y1 - y0}" fill="${z.uitrit ? '#8C8F96' : '#5D6470'}"/>`;
    if (z.uitrit) { const sl = onder ? L.stoep : L['stoep-boven']; if (sl) s += `<rect x="${z.x - 32}" y="${sl.y}" width="64" height="${sl.h}" fill="#D9D5CC"/>`; }
    for (const fpn of onder ? ['fietspad'] : ['fietspad-boven']) if (L[fpn]) s += `<rect x="${z.x - 26}" y="${L[fpn].y}" width="52" height="${L[fpn].h}" fill="#B5543C"/>`;
    if (z.haai) { const y = onder ? L.rechts.y + 48 + (L.berm ? 34 : 0) : (L['fietspad-boven'] ? L['fietspad-boven'].y : L.links.y) - 12; s += Array.from({ length: 5 }, (_, i) => { const x = z.x - 20 + i * 8.6; return onder ? `<path d="M${x} ${y} L${x + 3.6} ${y + 7} L${x + 7.2} ${y} Z" fill="#fff"/>` : `<path d="M${x} ${y + 7} L${x + 3.6} ${y} L${x + 7.2} ${y + 7} Z" fill="#fff"/>`; }).join(''); }
  }
  if (w.parkeren) s += `<path d="M0 ${L.parkeer.y} H400" stroke="#fff" stroke-width="1.5"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 52} ${L.parkeer.y} v${L.parkeer.h}" stroke="#fff" stroke-width="1.5"/>`).join('');
  if (w.zebra != null) s += Array.from({ length: 9 }, (_, i) => `<rect x="${w.zebra - 15}" y="${L.links.y + 2 + i * 9.6}" width="30" height="5.6" fill="#fff"/>`).join('');
  if (w.bushalte != null) { const hy = (L.stoep || L.rechts).y; s += `<rect x="${w.bushalte}" y="${L.rechts.y + 44}" width="70" height="${(L.parkeer ? L.parkeer.h : 0) + 2}" fill="none"/><path d="M${w.bushalte} ${L.rechts.y + 42} h70" stroke="#F2C230" stroke-width="3" stroke-dasharray="6 4"/><g transform="translate(${w.bushalte + 80} ${hy + 10}) scale(.2) translate(-50 -50)">${BORDEN.bushalte[2]}</g>`; }
  for (const b of (w.borden || [])) { const by = b.boven ? 10 : H - 12; s += `<path d="M${b.x} ${by} v${b.boven ? 8 : -8}" stroke="#555" stroke-width="2"/><g transform="translate(${b.x} ${by}) scale(.2) translate(-50 -50)">${BORDEN[b.id][2]}</g>`; }
  let dat = '';
  for (const p of (w.wie || [])) {
    const laag = L[p.baan || 'rechts'] || L.rechts; const cy = p.y != null ? p.y : laag.y + laag.h / 2 + (p.dy || 0);
    const rot = p.richting === 'w' ? 270 : p.richting === 'n' ? 0 : p.richting === 's' ? 180 : 90;
    dat += `<g${p.l ? ` data-wie="${p.l}"` : ''}><g transform="translate(${p.x} ${cy}) rotate(${rot})">${voertuig(p.soort, p.kleur)}${extraSvg(p)}</g>`;
    if (p.deur) dat += `<path d="M${p.x - 6} ${cy - 11} l-14 -15" stroke="${p.kleur || "#2F6FB3"}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (p.licht) { const k = p.richting === 'w' ? -1 : 1; dat += `<path d="M${p.x + k * 16} ${cy} l${k * 46} -12 v24 Z" fill="rgba(255,240,170,.35)"/>`; }
    const klein = p.soort === 'fiets' || p.soort === 'voetganger' || p.soort === 'brommer' || p.soort === 'hond' || p.soort === 'bal';
    if (p.l) dat += labelSvg(p.l, p.x, cy - (klein ? 18 : 24) + (p.ldy || 0));
    dat += '</g>';
    if (p.jij) dat += jijSvg(p.x, cy + (klein ? 20 : 30) + (p.ldy || 0));
  }
  if (w.dodehoek) { const v = w.wie.find(x => x.soort === 'vrachtwagen'); if (v) { const cy = L.rechts.y + 22; dat = `<path d="M${v.x - 30} ${cy + 15} L${v.x + 44} ${cy + 15} L${v.x + 60} ${cy + 70} L${v.x - 40} ${cy + 70} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/><path d="M${v.x + 46} ${cy - 15} L${v.x + 80} ${cy - 22} L${v.x + 80} ${cy + 22} L${v.x + 46} ${cy + 15} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/>` + dat; } }
  return `<svg class="scene" viewBox="0 0 400 ${H}" role="img" aria-label="Weg van bovenaf">${PIJLPUNT}${s}${dat}</svg>`;
}

// ---------- fiets van opzij, met onderdelen ----------
function fietsSvg(f) {
  const nadruk = f.nadruk || '';
  const n = (id, s) => nadruk === id ? s.replace(/data-n/, 'class="nadruk"') : s;
  let s = '<rect width="400" height="240" fill="#EEF2F7" rx="12"/><path d="M0 214 H400" stroke="#C9CFD8" stroke-width="3"/>';
  s += '<g fill="none" stroke="#2B3445" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="110" cy="160" r="52"/><circle cx="292" cy="160" r="52"/><path d="M110 160 L170 90 L272 90 L292 160 M170 90 L205 160 L272 90 M205 160 L110 160"/><path d="M162 72 L184 72 M272 90 L262 52 L290 46"/></g>';
  s += '<g fill="none" stroke="#9AA3B2" stroke-width="2">' + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M110 160 l${(48 * Math.cos(a)).toFixed(1)} ${(48 * Math.sin(a)).toFixed(1)} M292 160 l${(48 * Math.cos(a)).toFixed(1)} ${(48 * Math.sin(a)).toFixed(1)}"/>`; }).join('') + '</g>';
  s += '<circle cx="205" cy="160" r="12" fill="#2B3445"/><path d="M60 96 L118 96" stroke="#2B3445" stroke-width="6" stroke-linecap="round"/>';
  const delen = {
    voorlicht: `<g data-n><rect x="292" y="70" width="18" height="12" rx="3" fill="#fff" stroke="#2B3445" stroke-width="2"/><path d="M312 70 L350 58 L350 94 L312 82Z" fill="rgba(255,240,170,.7)"/></g>`,
    achterlicht: `<g data-n><rect x="54" y="88" width="14" height="10" rx="2" fill="#E0322F" stroke="#2B3445" stroke-width="2"/></g>`,
    reflector: `<g data-n><rect x="58" y="102" width="16" height="10" rx="2" fill="#C8102E" stroke="#2B3445" stroke-width="1.5"/></g>`,
    spaakreflectoren: `<g data-n><rect x="128" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 131 138)"/><rect x="310" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 313 138)"/></g>`,
    pedaalreflectoren: `<g data-n><rect x="196" y="170" width="20" height="8" rx="2" fill="#F2B21B" stroke="#2B3445" stroke-width="1.5"/></g>`,
    bel: `<g data-n><circle cx="276" cy="52" r="7" fill="#C9CFD8" stroke="#2B3445" stroke-width="2"/></g>`,
    remmen: `<g data-n><path d="M282 44 L296 40" stroke="#2B3445" stroke-width="4" stroke-linecap="round"/><path d="M286 104 L298 108" stroke="#E0322F" stroke-width="5"/></g>`,
    witte_reflector: `<g data-n><rect x="296" y="86" width="10" height="8" fill="#fff" stroke="#2B3445" stroke-width="1.5"/></g>`,
  };
  for (const k in delen) s += n(k, delen[k]);
  if (f.labels) for (const [k, x, y, t] of [['voorlicht', 330, 40, 'A'], ['achterlicht', 42, 72, 'B'], ['spaakreflectoren', 140, 116, 'C'], ['pedaalreflectoren', 232, 194, 'D'], ['bel', 262, 30, 'E']]) if (!f.labels.length || f.labels.includes(k)) s += labelSvg(t, x, y);
  return `<svg class="scene" viewBox="0 0 400 240" role="img" aria-label="Fiets van opzij"><style>.nadruk{filter:drop-shadow(0 0 6px #F28C28)}</style>${s}</svg>`;
}

// ---------- hand van een fietser (richting aangeven) en verkeerslicht / agent ----------
function lichtSvg(l) {
  // l: { kleur:'rood'|'oranje'|'groen'|'knipper', soort:'auto'|'fiets'|'voetganger' }
  const aan = c => l.kleur === c || (l.kleur === 'knipper' && c === 'oranje');
  const p = l.soort === 'fiets' ? s => `<g transform="translate(-14 -14) scale(.28)">${PICTO.fiets(s)}</g>` : l.soort === 'voetganger' ? s => `<g transform="translate(-14 -14) scale(.28)">${PICTO.voetganger(s)}</g>` : null;
  const lamp = (c, y, kl) => `<circle cx="60" cy="${y}" r="20" fill="${aan(c) ? kl : '#3a3f4a'}"/>` + (p ? `<g transform="translate(60 ${y})">${p(aan(c) ? '#fff' : '#555')}</g>` : '');
  const lampen = l.soort === 'voetganger' ? lamp('rood', 52, '#E0322F') + lamp('groen', 102, '#2EA44F') : lamp('rood', 40, '#E0322F') + lamp('oranje', 88, '#F2B21B') + lamp('groen', 136, '#2EA44F');
  const h = l.soort === 'voetganger' ? 150 : 176;
  return `<svg class="scene klein" viewBox="0 0 120 ${h + 50}" role="img" aria-label="Verkeerslicht"><rect x="30" y="12" width="60" height="${h - 12}" rx="14" fill="#1b1f2a"/>${lampen}<rect x="56" y="${h}" width="8" height="50" fill="#6b717c"/>${l.kleur === 'knipper' ? '<text x="60" y="' + (h + 30) + '" text-anchor="middle" font-family="Lexend,Arial" font-size="11" fill="#fff" stroke="#0C1D48" stroke-width="3" paint-order="stroke">knippert</text>' : ''}</svg>`;
}
function agentSvg(a) {
  // a: { houding:'armen-uit'|'arm-omhoog' , zicht:'voor'|'zij' }  (jij kijkt naar de agent)
  const armen = a.houding === 'arm-omhoog' ? '<path d="M100 92 L100 36" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/><path d="M100 92 L132 130" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : a.zicht === 'zij' ? '<path d="M100 96 L40 96 M100 96 L160 96" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : '<path d="M100 96 L80 150 M100 96 L120 150" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>';
  return `<svg class="scene klein" viewBox="0 0 200 240" role="img" aria-label="Verkeersregelaar"><rect width="200" height="240" rx="12" fill="#EEF2F7"/>${armen}<rect x="80" y="80" width="40" height="80" rx="10" fill="#1F3B73"/><rect x="80" y="100" width="40" height="10" fill="#F2C230"/><path d="M88 160 L84 216 M112 160 L116 216" stroke="#1b1f2a" stroke-width="14" stroke-linecap="round"/><circle cx="100" cy="60" r="18" fill="#f1c9a5" stroke="#1b1f2a" stroke-width="1.5"/><rect x="80" y="38" width="40" height="12" rx="4" fill="#1F3B73"/>${a.zicht === 'zij' ? '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de zijkant</text>' : '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de voor- of achterkant</text>'}</svg>`;
}
function handSvg(h) {
  // h: 'links' | 'rechts' — fietser van achteren gezien steekt een arm uit
  const arm = h === 'links' ? '<path d="M86 92 L30 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="26" cy="92" r="8" fill="#f1c9a5"/>' : '<path d="M114 92 L170 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="174" cy="92" r="8" fill="#f1c9a5"/>';
  return `<svg class="scene klein" viewBox="0 0 200 220" role="img" aria-label="Fietser van achteren"><rect width="200" height="220" rx="12" fill="#EEF2F7"/><path d="M100 150 L100 206" stroke="#2B3445" stroke-width="8"/><rect x="92" y="196" width="16" height="16" rx="3" fill="#E0322F"/>${arm}<rect x="84" y="80" width="32" height="64" rx="12" fill="#2F6FB3"/><circle cx="100" cy="64" r="16" fill="#8B5A3C"/><text x="100" y="18" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je kijkt van achteren</text></svg>`;
}

// ---------- één ingang voor alle beelden ----------
function beeldSvg(b) {
  if (!b) return '';
  if (b.bord) return '<div class="beeld bordbeeld">' + [].concat(b.bord).map(id => bordSvg(id)).join('') + '</div>';
  if (b.kruis) return '<div class="beeld">' + kruispuntSvg(b.kruis) + '</div>';
  if (b.weg) return '<div class="beeld">' + wegSvg(b.weg) + '</div>';
  if (b.fiets) return '<div class="beeld">' + fietsSvg(b.fiets) + '</div>';
  if (b.licht) return '<div class="beeld klein">' + [].concat(b.licht).map(lichtSvg).join('') + '</div>';
  if (b.agent) return '<div class="beeld klein">' + agentSvg(b.agent) + '</div>';
  if (b.hand) return '<div class="beeld klein">' + handSvg(b.hand) + '</div>';
  return '';
}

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
  uitrit: 'wie uit een uitrit komt, laat al het andere verkeer voorgaan',
  onverhard: 'wie van een onverharde weg komt, laat het verkeer op de verharde weg voorgaan',
  rotonde: 'op deze rotonde staan haaientanden: wie al op de rotonde rijdt, gaat voor',
  'rotonde-rechts': 'deze rotonde heeft geen haaientanden; dan geldt gewoon: verkeer van rechts gaat voor',
  hoofdweg: 'wie op de voorrangsweg rijdt, gaat voor; bij de haaientanden moet je voorrang verlenen',
  tram: 'de tram gaat voor',
  afslaan: 'afslaand verkeer laat tegemoetkomend verkeer dat rechtdoor gaat voor',
  rechts: 'verkeer van rechts gaat voor',
};
function wieNaam(w) { return w.l + ' (' + (SOORTNAAM[w.soort] || w.soort) + ')'; }
function voorrangUitleg(k, res) {
  const st = res.volgorde;
  const zinnen = [];
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1]; const p = res.paren.find(([win, ver]) => win === a && ver === b);
    if (p) zinnen.push(a.l + ' gaat voor ' + b.l + ': ' + REDEN[p[2]] + '.');
    else { const q = res.paren.find(([win, ver]) => ver === b && st.indexOf(win) <= i); if (q) zinnen.push(q[0].l + ' gaat voor ' + b.l + ': ' + REDEN[q[2]] + '.'); }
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
  let pogingen = 0;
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
    const uitleg = voorrangUitleg(k, res) || (k.soort === 'rotonde' ? eerste.l + ' gaat voor: ' + REDEN[k.haaientanden === false ? 'rotonde-rechts' : 'rotonde'] + '.' : '');
    const basis = { id, ld, sub: wieTekst + '.', beeld: { kruis: k }, u: uitleg };
    if (k.soort === 'rotonde') {
      if (variant === 1) uit.push(Object.assign(basis, { t: 'klik', v: 'Wie mag als eerste? Tik erop.', wat: 'wie als eerste mag', o: labels, a: labels.indexOf(eerste.l) }));
      else uit.push(Object.assign(basis, { t: 'mk', v: vraag, o: labels, a: labels.indexOf(eerste.l) }));
    } else if (variant === 1 || k.wie.length < 3) uit.push(Object.assign(basis, { t: 'klik', v: 'Wie mag als eerste? Tik erop.', wat: 'wie als eerste mag', o: labels, a: labels.indexOf(eerste.l) }));
    else if (variant === 2) uit.push(Object.assign(basis, { t: 'volg', v: 'Zet ze in de goede volgorde: wie eerst, wie daarna?', o: res.volgorde.map(w => w.l + ': ' + (SOORTNAAM[w.soort] || w.soort)) }));
    else uit.push(Object.assign(basis, { t: 'mk', v: vraag, o: opties2, a: opties2.indexOf(goed) }));
  }
  return uit;
}

/* ===== Verkeersfilmpjes: één beschrijving per filmpje =====
   Wordt gebruikt door film/film.html (tekenen en opnemen) én door de app (filmvraag + 3 vragen erna).
   kruis: het kruispunt zonder weggebruikers (zie kruispuntSvg)
   wie: weggebruikers met letter, soort, kleur, van (z/o/n/w), naar (rd), stop (waar ze wachten, eigen assenstelsel)
   Wie eerst mag en de volgorde van wegrijden rekent voorrangVolgorde uit (zie tests).
   zeg: wat de stem (Aoede) zegt in elk deel; de tijden volgen vanzelf uit de lengte van de opnames.
   na: drie vragen over dit filmpje (zelfde vorm als VARIA), komen in de app direct na de filmvraag. */
const VRAAG_AB = (a, b) => ['Wie mag als eerste?', 'A: ' + a + '. Of B: ' + b + '?', 'Denk even na.'];
const FILMS = {
  'rechts-gaat-voor': {
    ld: '2V1', les: 'Rechts gaat voor', groep: 'Groep 5 – 6',
    titel: 'Rechts gaat voor', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Auto A en fietser B komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Rechts gaat voor.', 'Zonder borden of haaientanden gaat verkeer van rechts eerst. Ook een fietser.'],
    hint: { soort: 'rechts', van: 'A' },
    zeg: {
      titel: ['Rechts gaat voor.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Rechts gaat voor.', 'De fietser komt van rechts. Dus de auto wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de fietser in het filmpje eerst?', o: ['Hij kwam van rechts', 'Fietsers gaan altijd voor', 'Hij was er het eerst'], a: 0, u: 'Niet omdat het een fietser is. Hij kwam van rechts, en rechts gaat voor.' },
      { t: 'wn', v: 'In het filmpje kwam de fietser van rechts, gezien vanuit de auto.', a: true, u: 'De auto rijdt naar boven. De fietser komt van de rechterkant. Rechts gaat voor.' },
      { t: 'klik', v: 'Weer een kruispunt zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', kleur: '#127F76' }] } }, a: 'B', u: 'Voor auto A komt auto B van rechts. Dus B mag eerst.' },    ],
  },
  'rechts-auto': {
    ld: '2V1', les: 'Rechts gaat voor', groep: 'Groep 5 – 6',
    titel: 'Van rechts komt een auto', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Fietser B en auto A komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Rechts gaat voor.', 'Dat geldt voor iedereen. Hier komt de auto van rechts.'],
    hint: { soort: 'rechts', van: 'B' },
    zeg: {
      titel: ['Van rechts komt een auto.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Fietser B en auto A komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Rechts gaat voor, ook voor een auto.', 'Voor de fietser komt de auto van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de auto in het filmpje eerst?', o: ['Voor de fietser kwam de auto van rechts', 'Auto\'s gaan altijd voor', 'De auto reed harder'], a: 0, u: 'Rechts gaat voor. Voor de fietser kwam de auto van rechts.' },
      { t: 'wn', v: 'Een fietser gaat altijd voor op een auto.', a: false, u: 'Nee. Zonder borden gaat verkeer van rechts voor. Dat kan een auto zijn of een fietser.' },
      { t: 'klik', v: 'Weer een kruispunt zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'o', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'Voor fietser A komt auto B van rechts. Dus B mag eerst.' },
    ],
  },
  'haaientanden': {
    ld: '2V2', les: 'Haaientanden', groep: 'Groep 5 – 6',
    titel: 'Haaientanden', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'wo' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 226 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 214 }],
    intro: ['Kijk goed op de weg', 'Auto A en fietser B komen tegelijk aan. Fietser B komt van links.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Bij haaientanden geef je voorrang.', 'De punten wijzen naar de auto. De auto laat iedereen op de voorrangsweg voorgaan, ook van links.'],
    hint: { soort: 'haaientanden', arm: 'z' },
    zeg: {
      titel: ['Haaientanden.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Fietser B komt van links.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Bij haaientanden geef je voorrang.', 'De punten wijzen naar de auto.', 'De auto laat iedereen op de voorrangsweg voorgaan, ook van links.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'In het filmpje wezen de punten van de haaientanden naar de auto.', a: true, u: 'Ja. Wijzen de punten naar jou? Dan geef je voorrang.' },
      { t: 'in', v: 'Er liggen haaientanden voor de auto. De auto moet voorrang …', a: ['geven', 'verlenen'], getal: false, u: 'Haaientanden betekenen: voorrang geven (verlenen).' },
      { t: 'klik', v: 'Kijk goed naar de haaientanden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ l: 'A', soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#E0322F' }] } }, a: 'B', u: 'B rijdt op de voorrangsweg. A heeft haaientanden en wacht, ook al komt A van rechts.' },
    ],
  },
  'haaientanden-rechts': {
    ld: '2V2', les: 'Haaientanden', groep: 'Groep 5 – 6',
    titel: 'Haaientanden en rechts', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'nz' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 226 }],
    intro: ['Kijk goed op de weg', 'Fietser A en auto B komen tegelijk aan. Auto B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De auto']],
    antwoord: 'De fietser gaat eerst', regel: ['Haaientanden gaan voor rechts.', 'Voor auto B liggen haaientanden. Dan wacht de auto, ook al komt hij van rechts.'],
    hint: { soort: 'haaientanden', arm: 'o' },
    zeg: {
      titel: ['Haaientanden en rechts.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Fietser A en auto B komen tegelijk aan.', 'Auto B komt van rechts.'],
      vraag: VRAAG_AB('de fietser', 'de auto'),
      antwoord: ['De fietser gaat eerst.', 'Voor auto B liggen haaientanden.', 'Dan geldt rechts gaat voor niet. De auto wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Auto B kwam van rechts. Waarom moest auto B toch wachten?', o: ['Voor auto B lagen haaientanden', 'Fietsers gaan altijd voor', 'Auto B reed te hard'], a: 0, u: 'Haaientanden gaan voor de regel rechts gaat voor. Wie haaientanden heeft, laat iedereen voorgaan.' },
      { t: 'wn', v: 'Liggen er haaientanden voor jou? Dan geldt rechts gaat voor niet.', a: true, u: 'Klopt. Met haaientanden laat je iedereen op de voorrangsweg voorgaan, van links en van rechts.' },
      { t: 'volg', v: 'Er liggen haaientanden voor jou. Zet in de goede volgorde.', o: ['Je remt af', 'Je kijkt links en rechts', 'Je laat het verkeer op de voorrangsweg gaan', 'Je rijdt verder als de weg vrij is'], u: 'Eerst afremmen en kijken. Dan laat je het verkeer gaan. Is de weg vrij? Dan rijd je verder.' },
    ],
  },
  'drie-gelijk': {
    ld: '3V1', les: 'Drie weggebruikers', groep: 'Groep 7',
    titel: 'Drie weggebruikers', ondertitel: 'Een kruispunt zonder borden. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }, { l: 'C', soort: 'auto', kleur: '#127F76', van: 'w', naar: 'l', stop: 214 }],
    intro: ['Een kruispunt zonder borden', 'Auto A, fietser B en auto C komen tegelijk aan. Auto C gaat linksaf.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Auto A'], ['B', 'Fietser B'], ['C', 'Auto C']],
    antwoord: 'Fietser B gaat eerst', regel: ['Rechts gaat voor.', 'Rechts van fietser B komt niemand. Daarna auto A. Auto C slaat linksaf en gaat als laatste.'],
    hint: { soort: 'rechts', van: 'B' },
    zeg: {
      titel: ['Drie weggebruikers.', 'Een kruispunt zonder borden. Wie mag als eerste?'],
      kijk: ['Auto A, fietser B en auto C komen tegelijk aan.', 'Auto C gaat linksaf. Er staan geen borden.'],
      vraag: ['Wie mag als eerste?', 'Auto A, fietser B of auto C?', 'Denk even na.'],
      antwoord: ['Fietser B gaat eerst.', 'Rechts van fietser B komt niemand.', 'Daarna rijdt auto A. Auto C gaat als laatste.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'volg', v: 'In welke volgorde rijden ze weg? Zet ze in de goede volgorde.', o: ['Fietser B', 'Auto A', 'Auto C'], beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'o', naar: 'rd', kleur: '#E0322F' }, { l: 'C', soort: 'auto', van: 'w', naar: 'l', kleur: '#127F76' }] } }, u: 'Eerst B, want rechts van B komt niemand. Dan A, want B is weg. C wacht op allebei.' },
      { t: 'wn', v: 'Auto C moest op allebei de anderen wachten.', a: true, u: 'Klopt. Voor C komt A van rechts. En B gaat rechtdoor terwijl C linksaf slaat. Dus C gaat als laatste.' },
      { t: 'klik', v: 'Weer drie weggebruikers zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'o', naar: 'rd', kleur: '#2F6FB3' }, { l: 'C', soort: 'auto', van: 'z', naar: 'l', kleur: '#127F76' }] } }, a: 'A', u: 'Rechts van fietser A komt niemand, en A gaat rechtdoor. Dus A mag eerst. Daarna B, en dan C.' },
    ],
  },
  'drie-gelijk-2': {
    ld: '3V1', les: 'Drie weggebruikers', groep: 'Groep 7',
    titel: 'Wie is er het laatst?', ondertitel: 'Een kruispunt zonder borden. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'l', stop: 206 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 214 }, { l: 'C', soort: 'fiets', kleur: '#6544B8', van: 'n', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Fietser A, auto B en fietser C komen tegelijk aan. Fietser A gaat linksaf.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Auto B'], ['C', 'Fietser C']],
    antwoord: 'Fietser C gaat eerst', regel: ['Rechts gaat voor.', 'Rechts van fietser C komt niemand. Daarna auto B. Fietser A slaat linksaf en gaat als laatste.'],
    hint: { soort: 'rechts', van: 'C' },
    zeg: {
      titel: ['Wie is er het laatst?', 'Een kruispunt zonder borden. Wie mag als eerste?'],
      kijk: ['Fietser A, auto B en fietser C komen tegelijk aan.', 'Fietser A gaat linksaf. Er staan geen borden.'],
      vraag: ['Wie mag als eerste?', 'Fietser A, auto B of fietser C?', 'Denk even na.'],
      antwoord: ['Fietser C gaat eerst.', 'Rechts van fietser C komt niemand.', 'Daarna rijdt auto B. Fietser A gaat als laatste.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'klik', v: 'Dit is het kruispunt uit het filmpje. Tik op wie als laatste mag rijden.', wat: 'wie als laatste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'z', naar: 'l', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'o', naar: 'rd', kleur: '#2F6FB3' }, { l: 'C', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#6544B8' }] } }, a: 'A', u: 'Voor fietser A komt auto B van rechts. En C gaat rechtdoor terwijl A linksaf slaat. Dus A gaat als laatste.' },
      { t: 'mk', v: 'Waarom mocht fietser C in het filmpje als eerste?', o: ['Rechts van C kwam niemand', 'C kwam van links', 'C was het snelst'], a: 0, u: 'Rechts gaat voor. Rechts van C kwam niemand, dus C hoefde op niemand te wachten.' },
      { t: 'in', v: 'Op hoeveel weggebruikers moest fietser A wachten?', a: ['2', 'twee'], u: 'Eerst ging fietser C, daarna auto B. Fietser A wachtte dus op twee weggebruikers.' },
    ],
  },
  'verkeerslicht': {
    ld: '2B2', les: 'Verkeerslichten', groep: 'Groep 5 – 6',
    titel: 'Verkeerslichten', ondertitel: 'Kijk goed naar de lichten. Wie mag als eerste?',
    kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' } },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 206 }],
    volgorde: ['B', 'A'], // de lichten bepalen het, niet rechts gaat voor
    intro: ['Een kruispunt met lichten', 'Auto A en fietser B komen tegelijk aan. Kijk naar de lichten.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Groen is gaan.', 'De fietser heeft groen. De auto heeft rood en wacht.'],
    hint: { soort: 'licht', arm: 'w' },
    zeg: {
      titel: ['Verkeerslichten.', 'Kijk goed naar de lichten. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Kijk naar de lichten.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'De fietser heeft groen licht.', 'De auto heeft rood. Die wacht, ook al komt hij van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Heb je groen licht? Dan hoef je niet meer te kijken.', a: false, u: 'Ook bij groen kijk je goed om je heen. Niet iedereen stopt bij rood.' },
      { t: 'klik', v: 'Kijk naar de lichten. Tik op wie nu mag rijden.', wat: 'wie mag rijden', beeld: { kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' }, wie: [{ l: 'A', soort: 'fiets', van: 'w', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'B heeft groen licht. A heeft rood en wacht voor de streep.' },
      { t: 'in', v: 'Het licht springt van groen naar oranje. Welke kleur komt daarna?', a: ['rood'], getal: false, u: 'Na oranje komt rood. Bij oranje stop je, als dat nog veilig kan.' },
    ],
  },
  'licht-rechts': {
    ld: '2B2', les: 'Verkeerslichten', groep: 'Groep 5 – 6',
    titel: 'Licht of rechts?', ondertitel: 'Kijk goed naar de lichten. Wie mag als eerste?',
    kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' } },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 214 }],
    volgorde: ['A', 'B'],
    intro: ['Lichten en rechts', 'Fietser A en auto B komen tegelijk aan. Auto B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De auto']],
    antwoord: 'De fietser gaat eerst', regel: ['Het licht gaat voor.', 'Doen de lichten het? Dan geldt rechts gaat voor niet.'],
    hint: { soort: 'licht', arm: 'z' },
    zeg: {
      titel: ['Licht of rechts?', 'Kijk goed naar de lichten. Wie mag als eerste?'],
      kijk: ['Fietser A en auto B komen tegelijk aan.', 'Auto B komt van rechts.'],
      vraag: VRAAG_AB('de fietser', 'de auto'),
      antwoord: ['De fietser gaat eerst.', 'Het licht gaat voor op rechts.', 'Auto B heeft rood en wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Auto B kwam van rechts. Waarom moest auto B toch wachten?', o: ['Auto B had rood licht', 'Fietsers gaan altijd voor', 'Auto B reed te hard'], a: 0, u: 'Verkeerslichten gaan voor de regel rechts gaat voor.' },
      { t: 'wn', v: 'Doen de verkeerslichten het niet? Dan kijk je naar de borden en de haaientanden.', a: true, u: 'Klopt. Zijn er ook geen borden of haaientanden, dan gaat verkeer van rechts voor.' },
      { t: 'volg', v: 'Wat gaat voor? Zet ze van belangrijkst naar minst belangrijk.', o: ['Een agent die het verkeer regelt', 'Verkeerslichten', 'Borden en haaientanden', 'Rechts gaat voor'], u: 'Eerst de agent, dan de lichten, dan borden en haaientanden. Is er niets van dat alles? Dan gaat rechts voor.' },
    ],
  },
  'linksaf-hand': {
    ld: '2F2', les: 'Richting aangeven', groep: 'Groep 5 – 6',
    titel: 'Linksaf met je hand uit', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'l', stop: 206, arm: 'l', x: 162 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'n', naar: 'rd', stop: 206 }],
    intro: ['Fietser A gaat linksaf', 'Fietser A steekt de linkerhand uit. Fietser B komt van de andere kant en gaat rechtdoor.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Fietser B']],
    antwoord: 'Fietser B gaat eerst', regel: ['Linksaf? Laat tegemoetkomend verkeer eerst gaan.', 'Steek op tijd je hand uit. Wacht tot de weg vrij is.'],
    hint: { soort: 'arm', van: 'A' },
    zeg: {
      titel: ['Linksaf met je hand uit.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Fietser A wil linksaf en steekt de linkerhand uit.', 'Fietser B komt van de andere kant en gaat rechtdoor.'],
      vraag: VRAAG_AB('fietser A', 'fietser B'),
      antwoord: ['Fietser B gaat eerst.', 'Ga je linksaf? Dan laat je tegemoetkomend verkeer eerst gaan.', 'Fietser A wacht en gaat daarna.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Welke hand steek je uit als je linksaf gaat?', o: ['Je linkerhand', 'Je rechterhand', 'Allebei je handen'], a: 0, u: 'Ga je linksaf? Steek dan je linkerhand uit, op tijd voor de bocht.' },
      { t: 'wn', v: 'Tijdens het afslaan houd je je hand uitgestoken.', a: false, u: 'Pak je stuur weer met twee handen voordat je afslaat. Zo houd je je fiets goed in bedwang.' },
      { t: 'klik', v: 'Weer iemand die linksaf gaat. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'z', naar: 'l', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'Fietser A gaat linksaf. Auto B komt van de andere kant en gaat rechtdoor. Dus B mag eerst.' },
    ],
  },
  'rechtsaf-hand': {
    ld: '2F2', les: 'Richting aangeven', groep: 'Groep 5 – 6',
    titel: 'Rechtsaf met je hand uit', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', stop: 206, arm: 'r' }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'w', naar: 'rd', stop: 214 }],
    intro: ['Fietser A gaat rechtsaf', 'Fietser A steekt de rechterhand uit. Auto B komt van links en gaat rechtdoor.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Auto B']],
    antwoord: 'Fietser A gaat eerst', regel: ['Rechts gaat voor.', 'Heb je voorrang? Steek toch je hand uit. Dan weet iedereen wat je doet.'],
    hint: { soort: 'arm', van: 'A' },
    zeg: {
      titel: ['Rechtsaf met je hand uit.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Fietser A wil rechtsaf en steekt de rechterhand uit.', 'Auto B komt van links en gaat rechtdoor.'],
      vraag: VRAAG_AB('fietser A', 'auto B'),
      antwoord: ['Fietser A gaat eerst.', 'Voor auto B komt de fietser van rechts.', 'Toch steekt de fietser de hand uit. Zo weet de auto waar de fietser heen gaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Heb je voorrang? Dan hoef je geen richting aan te geven.', a: false, u: 'Je geeft altijd richting aan, ook als je voorrang hebt. Dan weet iedereen wat je gaat doen.' },
      { t: 'mk', v: 'Waarom steek je je hand uit als je afslaat?', o: ['Zodat anderen weten waar je heen gaat', 'Zodat je altijd voorrang krijgt', 'Zodat je harder mag fietsen'], a: 0, u: 'Met je hand laat je zien waar je heen gaat. Voorrang krijg je er niet door.' },
      { t: 'in', v: 'Je gaat rechtsaf. Welke hand steek je uit? Typ links of rechts.', a: ['rechts', 'rechter', 'rechterhand', 'je rechterhand', 'mijn rechterhand'], getal: false, u: 'Rechtsaf? Dan steek je je rechterhand uit.' },
    ],
  },
  'oversteken': {
    ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4',
    titel: 'Oversteken', ondertitel: 'Kijk goed. Wie gaat als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 262 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['A', 'B'], goed: 'A', // geen zebrapad: het kind wacht tot de weg vrij is
    intro: ['Geen zebrapad', 'Kind B wil oversteken. Auto A komt eraan.'],
    vraag: 'Wie gaat als eerste?', opties: [['A', 'De auto'], ['B', 'Het kind']],
    antwoord: 'De auto gaat eerst', regel: ['Wacht tot de weg vrij is.', 'Kijk links, rechts en weer links. Is de weg vrij? Steek dan recht over.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Oversteken.', 'Kijk goed. Wie gaat als eerste?'],
      kijk: ['Kind B wil oversteken.', 'Hier is geen zebrapad. Auto A komt eraan.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['De auto gaat eerst.', 'Het kind wacht tot de weg vrij is.', 'Kijk links, rechts en weer links. Dan steek je recht over.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Hoe steek je de straat over?', o: ['Recht over, in één keer', 'Schuin over de weg', 'Rennend tussen auto\'s door'], a: 0, u: 'Steek recht over. Dan ben je zo snel mogelijk aan de overkant.' },
      { t: 'wn', v: 'In het filmpje wachtte het kind tot de auto voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Dus wacht je tot de weg vrij is.' },
      { t: 'volg', v: 'Zet in de goede volgorde: zo kijk je voor je oversteekt.', o: ['Kijk naar links', 'Kijk naar rechts', 'Kijk weer naar links'], u: 'Links, rechts en weer links. Dan weet je zeker dat de weg vrij is.' },
    ],
  },
  'zebrapad': {
    ld: '1L3', les: 'Zebrapad', groep: 'Groep 3 – 4',
    titel: 'Het zebrapad', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk', zebra: ['z'] },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 262 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['B', 'A'], goed: 'B', // op het zebrapad laat de auto de voetganger voorgaan
    intro: ['Een zebrapad', 'Auto A komt eraan. Kind B wil oversteken op het zebrapad.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'Het kind']],
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'De auto stopt. Maar kijk wel goed of de auto echt stopt.'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Het zebrapad.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Auto A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Op het zebrapad gaat de voetganger voor.', 'Kijk wel goed of de auto echt stopt.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Op het zebrapad moet de auto stoppen voor wie oversteekt.', a: true, u: 'Ja. Op het zebrapad laat de auto de voetganger voorgaan.' },
      { t: 'mk', v: 'Je wilt oversteken op het zebrapad. Wat doe je eerst?', o: ['Kijken of de auto echt stopt', 'Snel de weg op rennen', 'Je ogen dichtdoen'], a: 0, u: 'Kijk eerst of de auto echt stopt. Pas dan steek je over.' },
      { t: 'volg', v: 'Zet in de goede volgorde: oversteken op het zebrapad.', o: ['Stop bij de stoeprand', 'Kijk of de auto stopt', 'Steek recht over'], u: 'Eerst stoppen, dan kijken, dan recht oversteken.' },
    ],
  },
  'dode-hoek': {
    ld: '3S1', les: 'De dode hoek', groep: 'Groep 7',
    titel: 'De dode hoek', ondertitel: 'Waar wacht je het veiligst?',
    kruis: { soort: 'gelijk', fietspaden: true },
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'r', stop: 234, geenLabel: true }, { l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 272, x: 200 }],
    volgorde: ['A', 'B', 'V'], goed: 'B', // fietsers rechtdoor gaan voor; de vrachtwagen slaat daarna af
    intro: ['De vrachtwagen slaat rechtsaf', 'Fietser A staat naast de cabine. Fietser B staat achter de vrachtwagen.'],
    vraag: 'Waar wacht je het veiligst?', opties: [['A', 'Naast de cabine'], ['B', 'Achter de vrachtwagen']],
    antwoord: 'Achter de vrachtwagen is het veiligst', regel: ['Blijf uit de dode hoek.', 'Naast de cabine ziet de chauffeur je niet. Wacht achter de vrachtwagen.'],
    hint: { soort: 'dodehoek' },
    zeg: {
      titel: ['De dode hoek.', 'Waar wacht je het veiligst?'],
      kijk: ['De vrachtwagen wil rechtsaf slaan.', 'Fietser A staat naast de cabine. Fietser B staat erachter.'],
      vraag: ['Waar wacht je het veiligst?', 'A: naast de cabine. Of B: achter de vrachtwagen?', 'Denk even na.'],
      antwoord: ['Achter de vrachtwagen is het veiligst.', 'Naast de cabine zit de dode hoek.', 'Daar kan de chauffeur je niet zien.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom is wachten naast de cabine gevaarlijk?', o: ['De chauffeur kan je daar niet zien', 'Daar is het fietspad te smal', 'Daar mag je niet fietsen'], a: 0, u: 'Naast de cabine zit de dode hoek. Slaat de vrachtwagen rechtsaf, dan ziet de chauffeur je niet.' },
      { t: 'wn', v: 'Een vrachtwagen die rechtsaf slaat, kan in de bocht over het fietspad gaan.', a: true, u: 'Een lange vrachtwagen maakt een grote bocht. De achterkant gaat soms over het fietspad.' },
      { t: 'in', v: 'Een vrachtwagen wil rechtsaf. Waar wacht je: voor, naast of achter de vrachtwagen?', a: ['achter', 'erachter', 'achter de vrachtwagen'], getal: false, u: 'Achter de vrachtwagen. Daar ben je uit de dode hoek en uit de bocht.' },
    ],
  },
  'dode-hoek-2': {
    ld: '3S1', les: 'De dode hoek', groep: 'Groep 7',
    titel: 'Zie jij de chauffeur?', ondertitel: 'Welke fietser ziet de chauffeur niet?',
    kruis: { soort: 'gelijk', fietspaden: true },
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#127F76', van: 'z', naar: 'r', stop: 234, geenLabel: true }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'A', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 272, x: 200 }],
    volgorde: ['B', 'A', 'V'], goed: 'B',
    intro: ['De vrachtwagen slaat rechtsaf', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
    vraag: 'Welke fietser ziet de chauffeur niet?', opties: [['A', 'Fietser A'], ['B', 'Fietser B']],
    antwoord: 'Fietser B ziet hij niet', regel: ['B staat in de dode hoek.', 'Zie je de chauffeur niet in zijn spiegel? Dan ziet hij jou ook niet.'],
    hint: { soort: 'dodehoek' },
    zeg: {
      titel: ['Zie jij de chauffeur?', 'Welke fietser ziet de chauffeur niet?'],
      kijk: ['De vrachtwagen wil rechtsaf slaan.', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
      vraag: ['Welke fietser ziet de chauffeur niet?', 'A: achter de vrachtwagen. Of B: naast de cabine?', 'Denk even na.'],
      antwoord: ['Fietser B ziet hij niet.', 'B staat in de dode hoek, naast de cabine.', 'Zie je de chauffeur niet in zijn spiegel? Dan ziet hij jou ook niet.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'klik', v: 'Tik op de fietser die veilig wacht.', wat: 'de fietser die veilig wacht', beeld: { weg: { fietspad: true, dodehoek: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }, { l: 'B', soort: 'fiets', x: 205, baan: 'fietspad' }, { l: 'A', soort: 'fiets', x: 50, baan: 'fietspad' }] } }, a: 'A', u: 'A wacht achter de vrachtwagen. B staat in de dode hoek, naast de cabine.' },
      { t: 'mm', v: 'Wat doe je bij een vrachtwagen die rechtsaf wil? Kies alles wat goed is.', o: ['Achter de vrachtwagen wachten', 'Oogcontact zoeken met de chauffeur', 'Snel nog rechts langs de vrachtwagen rijden', 'Naast de cabine gaan staan'], a: [0, 1], u: 'Wacht erachter en zoek oogcontact. Rijd nooit rechts langs een vrachtwagen die afslaat.' },
      { t: 'wn', v: 'Ook een bus heeft een dode hoek.', a: true, u: 'Bussen, vrachtwagens en grote bestelbussen hebben allemaal een dode hoek.' },
    ],
  },
  'rotonde': {
    ld: '3V2', les: 'De rotonde', groep: 'Groep 7',
    titel: 'De rotonde', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'rotonde' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'r', stop: 262 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', opRotonde: true }],
    intro: ['Een rotonde met haaientanden', 'Auto A wil de rotonde op. Fietser B rijdt al op de rotonde.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Wie op de rotonde rijdt, gaat voor.', 'Voor de rotonde liggen haaientanden. De auto wacht.'],
    hint: { soort: 'haaientanden', arm: 'z', dy: 44 },
    zeg: {
      titel: ['De rotonde.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A wil de rotonde op.', 'Fietser B rijdt al op de rotonde.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Voor de rotonde liggen haaientanden.', 'Wie al op de rotonde rijdt, gaat voor.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Liggen er haaientanden bij de rotonde? Dan gaat verkeer op de rotonde voor.', a: true, u: 'Klopt. Wie de rotonde op wil, laat het verkeer op de rotonde eerst gaan.' },
      { t: 'mk', v: 'Hoe rijd je over een rotonde?', o: ['Tegen de klok in', 'Met de klok mee', 'Dat mag je zelf kiezen'], a: 0, u: 'In Nederland rijd je op een rotonde tegen de klok in.' },
      { t: 'klik', v: 'Kijk naar de haaientanden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'rotonde', wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#127F76' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', opRotonde: true, kleur: '#2F6FB3' }] } }, a: 'B', u: 'B rijdt al op de rotonde. A heeft haaientanden en wacht.' },
    ],
  },
  'rotonde-zonder': {
    ld: '3V2', les: 'De rotonde', groep: 'Groep 7',
    titel: 'Rotonde zonder haaientanden', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'rotonde', haaientanden: false },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'r', stop: 262 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', opRotonde: true, hoek: 142 }],
    intro: ['Een rotonde zonder haaientanden', 'Auto A wil de rotonde op. Fietser B rijdt al op de rotonde.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Geen haaientanden? Dan gaat rechts voor.', 'Voor de fietser op de rotonde komt de auto van rechts.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Rotonde zonder haaientanden.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A wil de rotonde op.', 'Fietser B rijdt al op de rotonde.', 'Er liggen geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Zonder haaientanden geldt rechts gaat voor.', 'Voor de fietser komt de auto van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de auto in dit filmpje eerst?', o: ['Er lagen geen haaientanden, dus rechts gaat voor', 'Auto\'s gaan altijd voor', 'De auto was het snelst'], a: 0, u: 'Zonder haaientanden is de rotonde een gewoon kruispunt. Voor de fietser kwam de auto van rechts.' },
      { t: 'wn', v: 'Op elke rotonde gaat het verkeer op de rotonde voor.', a: false, u: 'Alleen als er haaientanden liggen. Zonder haaientanden gaat verkeer van rechts voor.' },
      { t: 'in', v: 'Liggen er geen haaientanden bij een rotonde? Dan gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Dan is de rotonde een gewoon kruispunt: rechts gaat voor.' },
    ],
  },
};
// Tijdlijn van een filmpje. duur(zin) geeft de lengte van de opname in seconden (0 als er geen is).
// Geeft de tijden van de delen (T), wanneer elke zin begint (stem) en de stop- en hervatpunten voor de app.
function filmTijdlijn(F, duur) {
  const stem = [], d = z => duur(z) || (0.5 + 0.36 * z.split(/\s+/).length);
  const zeg = F.zeg || {};
  const rij = (lijst, t) => { for (const z of (lijst || [])) { stem.push([+t.toFixed(2), z]); t += d(z) + 0.35; } return t - 0.35; };
  const T = {};
  T.titel = Math.max(3.2, rij(zeg.titel, 0.4) + 0.6);
  T.nadert = Math.max(T.titel + 4.4, rij(zeg.kijk, T.titel + 0.4) + 0.3);
  const vraagEind = rij(zeg.vraag, T.nadert + 0.2);
  T.vraag = Math.max(T.nadert + 5.6, vraagEind + 3.0);
  const antwEind = rij(zeg.antwoord, T.vraag + 0.2);
  const n = (F.wie || []).length;
  T.antwoord = T.vraag + 4.6;
  T.rijden = Math.max(antwEind + 0.6, T.antwoord + 0.2 + (n - 1) * 2.4 + 3.0 + 0.3);
  T.eind = Math.max(T.rijden + 3.9, rij(zeg.eind, T.rijden + 0.4) + 1.3);
  for (const k in T) T[k] = +T[k].toFixed(2);
  // app: stop na de vraag, ga na het antwoord verder vlak voor het antwoorddeel, stop voor de eindkaart
  return { T, stem, stop: +(vraagEind + 0.3).toFixed(2), door: +(T.vraag - 0.3).toFixed(2), tot: T.rijden };
}
if (typeof module !== 'undefined') module.exports = { FILMS, filmTijdlijn };

// Aoede-opnames (stemserver Op Niveau): tekst -> bestand + duur in seconden
const STEMDUUR = {
 "Oversteken.": {
  "bestand": "z87.mp3",
  "duur": 1.85
 },
 "Kijk goed. Wie gaat als eerste?": {
  "bestand": "z88.mp3",
  "duur": 3.62
 },
 "Kind B wil oversteken.": {
  "bestand": "z89.mp3",
  "duur": 1.97
 },
 "Hier is geen zebrapad. Auto A komt eraan.": {
  "bestand": "z90.mp3",
  "duur": 3.94
 },
 "A: de auto. Of B: het kind?": {
  "bestand": "z91.mp3",
  "duur": 5.06
 },
 "Het kind wacht tot de weg vrij is.": {
  "bestand": "z92.mp3",
  "duur": 2.38
 },
 "Kijk links, rechts en weer links. Dan steek je recht over.": {
  "bestand": "z93.mp3",
  "duur": 4.54
 },
 "Het zebrapad.": {
  "bestand": "z94.mp3",
  "duur": 1.54
 },
 "Auto A komt eraan.": {
  "bestand": "z95.mp3",
  "duur": 1.61
 },
 "Kind B wil oversteken op het zebrapad.": {
  "bestand": "z96.mp3",
  "duur": 3.02
 },
 "Het kind gaat eerst.": {
  "bestand": "z97.mp3",
  "duur": 1.73
 },
 "Op het zebrapad gaat de voetganger voor.": {
  "bestand": "z98.mp3",
  "duur": 2.86
 },
 "Kijk wel goed of de auto echt stopt.": {
  "bestand": "z99.mp3",
  "duur": 2.38
 },
 "Linksaf met je hand uit.": {
  "bestand": "z73.mp3",
  "duur": 2.33
 },
 "Kijk goed. Wie mag als eerste?": {
  "bestand": "z74.mp3",
  "duur": 3.38
 },
 "Fietser A wil linksaf en steekt de linkerhand uit.": {
  "bestand": "z75.mp3",
  "duur": 3.46
 },
 "Fietser B komt van de andere kant en gaat rechtdoor.": {
  "bestand": "z76.mp3",
  "duur": 3.26
 },
 "A: fietser A. Of B: fietser B?": {
  "bestand": "z77.mp3",
  "duur": 4.58
 },
 "Ga je linksaf? Dan laat je tegemoetkomend verkeer eerst gaan.": {
  "bestand": "z78.mp3",
  "duur": 4.46
 },
 "Fietser A wacht en gaat daarna.": {
  "bestand": "z79.mp3",
  "duur": 2.54
 },
 "Rechtsaf met je hand uit.": {
  "bestand": "z80.mp3",
  "duur": 1.9
 },
 "Fietser A wil rechtsaf en steekt de rechterhand uit.": {
  "bestand": "z81.mp3",
  "duur": 3.77
 },
 "Auto B komt van links en gaat rechtdoor.": {
  "bestand": "z82.mp3",
  "duur": 3.1
 },
 "A: fietser A. Of B: auto B?": {
  "bestand": "z83.mp3",
  "duur": 3.5
 },
 "Fietser A gaat eerst.": {
  "bestand": "z84.mp3",
  "duur": 1.94
 },
 "Voor auto B komt de fietser van rechts.": {
  "bestand": "z85.mp3",
  "duur": 3.17
 },
 "Toch steekt de fietser de hand uit. Zo weet de auto waar de fietser heen gaat.": {
  "bestand": "z86.mp3",
  "duur": 5.21
 },
 "Haaientanden.": {
  "bestand": "z00.mp3",
  "duur": 1.18
 },
 "Kijk goed naar de weg. Wie mag als eerste?": {
  "bestand": "z01.mp3",
  "duur": 4.54
 },
 "Auto A en fietser B komen tegelijk aan.": {
  "bestand": "z02.mp3",
  "duur": 3.29
 },
 "Fietser B komt van links.": {
  "bestand": "z03.mp3",
  "duur": 2.14
 },
 "Wie mag als eerste?": {
  "bestand": "z04.mp3",
  "duur": 1.97
 },
 "A: de auto. Of B: de fietser?": {
  "bestand": "z05.mp3",
  "duur": 4.54
 },
 "Denk even na.": {
  "bestand": "z06.mp3",
  "duur": 1.42
 },
 "De fietser gaat eerst.": {
  "bestand": "z07.mp3",
  "duur": 1.7
 },
 "Bij haaientanden geef je voorrang.": {
  "bestand": "z08.mp3",
  "duur": 2.33
 },
 "De punten wijzen naar de auto.": {
  "bestand": "z09.mp3",
  "duur": 1.97
 },
 "De auto laat iedereen op de voorrangsweg voorgaan, ook van links.": {
  "bestand": "z10.mp3",
  "duur": 3.74
 },
 "Nu jij! Drie vragen over dit filmpje.": {
  "bestand": "z11.mp3",
  "duur": 3.7
 },
 "Rechts gaat voor.": {
  "bestand": "z12.mp3",
  "duur": 1.54
 },
 "Kijk goed naar het kruispunt. Wie mag als eerste?": {
  "bestand": "z13.mp3",
  "duur": 4.54
 },
 "Er staan geen borden en geen haaientanden.": {
  "bestand": "z14.mp3",
  "duur": 3.02
 },
 "De fietser komt van rechts. Dus de auto wacht.": {
  "bestand": "z15.mp3",
  "duur": 3.89
 },
 "Van rechts komt een auto.": {
  "bestand": "z16.mp3",
  "duur": 1.78
 },
 "Fietser B en auto A komen tegelijk aan.": {
  "bestand": "z17.mp3",
  "duur": 3.05
 },
 "De auto gaat eerst.": {
  "bestand": "z18.mp3",
  "duur": 2.18
 },
 "Rechts gaat voor, ook voor een auto.": {
  "bestand": "z19.mp3",
  "duur": 2.54
 },
 "Voor de fietser komt de auto van rechts.": {
  "bestand": "z20.mp3",
  "duur": 2.42
 },
 "Haaientanden en rechts.": {
  "bestand": "z21.mp3",
  "duur": 1.82
 },
 "Fietser A en auto B komen tegelijk aan.": {
  "bestand": "z22.mp3",
  "duur": 3.05
 },
 "Auto B komt van rechts.": {
  "bestand": "z23.mp3",
  "duur": 1.94
 },
 "A: de fietser. Of B: de auto?": {
  "bestand": "z24.mp3",
  "duur": 3.58
 },
 "Voor auto B liggen haaientanden.": {
  "bestand": "z25.mp3",
  "duur": 2.3
 },
 "Dan geldt rechts gaat voor niet. De auto wacht.": {
  "bestand": "z26.mp3",
  "duur": 3.86
 },
 "Drie weggebruikers.": {
  "bestand": "z27.mp3",
  "duur": 2.18
 },
 "Een kruispunt zonder borden. Wie mag als eerste?": {
  "bestand": "z28.mp3",
  "duur": 4.22
 },
 "Auto A, fietser B en auto C komen tegelijk aan.": {
  "bestand": "z29.mp3",
  "duur": 3.62
 },
 "Auto A, fietser B of auto C?": {
  "bestand": "z30.mp3",
  "duur": 3.17
 },
 "Fietser B gaat eerst.": {
  "bestand": "z31.mp3",
  "duur": 1.85
 },
 "Rechts van fietser B komt niemand.": {
  "bestand": "z32.mp3",
  "duur": 2.57
 },
 "Daarna rijdt auto A. Auto C gaat als laatste.": {
  "bestand": "z33.mp3",
  "duur": 4.34
 },
 "Wie is er het laatst?": {
  "bestand": "z34.mp3",
  "duur": 2.06
 },
 "Fietser A, auto B en fietser C komen tegelijk aan.": {
  "bestand": "z35.mp3",
  "duur": 3.89
 },
 "Fietser A, auto B of fietser C?": {
  "bestand": "z36.mp3",
  "duur": 3.17
 },
 "Fietser C gaat eerst.": {
  "bestand": "z37.mp3",
  "duur": 2.5
 },
 "Rechts van fietser C komt niemand.": {
  "bestand": "z38.mp3",
  "duur": 2.5
 },
 "Daarna rijdt auto B. Fietser A gaat als laatste.": {
  "bestand": "z39.mp3",
  "duur": 4.3
 },
 "Auto C gaat linksaf. Er staan geen borden.": {
  "bestand": "z40.mp3",
  "duur": 3.1
 },
 "Fietser A gaat linksaf. Er staan geen borden.": {
  "bestand": "z41.mp3",
  "duur": 4.18
 },
 "Verkeerslichten.": {
  "bestand": "z42.mp3",
  "duur": 1.85
 },
 "Kijk goed naar de lichten. Wie mag als eerste?": {
  "bestand": "z43.mp3",
  "duur": 3.29
 },
 "Kijk naar de lichten.": {
  "bestand": "z44.mp3",
  "duur": 1.66
 },
 "De fietser heeft groen licht.": {
  "bestand": "z45.mp3",
  "duur": 1.9
 },
 "De auto heeft rood. Die wacht, ook al komt hij van rechts.": {
  "bestand": "z46.mp3",
  "duur": 4.7
 },
 "Licht of rechts?": {
  "bestand": "z47.mp3",
  "duur": 1.25
 },
 "Het licht gaat voor op rechts.": {
  "bestand": "z48.mp3",
  "duur": 2.06
 },
 "Auto B heeft rood en wacht.": {
  "bestand": "z49.mp3",
  "duur": 2.26
 },
 "De dode hoek.": {
  "bestand": "z50.mp3",
  "duur": 1.73
 },
 "Waar wacht je het veiligst?": {
  "bestand": "z51.mp3",
  "duur": 1.97
 },
 "De vrachtwagen wil rechtsaf slaan.": {
  "bestand": "z52.mp3",
  "duur": 2.45
 },
 "Fietser A staat naast de cabine. Fietser B staat erachter.": {
  "bestand": "z53.mp3",
  "duur": 5.3
 },
 "A: naast de cabine. Of B: achter de vrachtwagen?": {
  "bestand": "z54.mp3",
  "duur": 4.78
 },
 "Achter de vrachtwagen is het veiligst.": {
  "bestand": "z55.mp3",
  "duur": 2.5
 },
 "Naast de cabine zit de dode hoek.": {
  "bestand": "z56.mp3",
  "duur": 2.69
 },
 "Daar kan de chauffeur je niet zien.": {
  "bestand": "z57.mp3",
  "duur": 2.06
 },
 "Zie jij de chauffeur?": {
  "bestand": "z58.mp3",
  "duur": 1.54
 },
 "Welke fietser ziet de chauffeur niet?": {
  "bestand": "z59.mp3",
  "duur": 2.33
 },
 "Fietser A wacht erachter. Fietser B staat naast de cabine.": {
  "bestand": "z60.mp3",
  "duur": 4.82
 },
 "A: achter de vrachtwagen. Of B: naast de cabine?": {
  "bestand": "z61.mp3",
  "duur": 4.9
 },
 "Fietser B ziet hij niet.": {
  "bestand": "z62.mp3",
  "duur": 1.66
 },
 "B staat in de dode hoek, naast de cabine.": {
  "bestand": "z63.mp3",
  "duur": 3.14
 },
 "Zie je de chauffeur niet in zijn spiegel? Dan ziet hij jou ook niet.": {
  "bestand": "z64.mp3",
  "duur": 4.37
 },
 "De rotonde.": {
  "bestand": "z65.mp3",
  "duur": 1.97
 },
 "Auto A wil de rotonde op.": {
  "bestand": "z66.mp3",
  "duur": 2.26
 },
 "Fietser B rijdt al op de rotonde.": {
  "bestand": "z67.mp3",
  "duur": 2.66
 },
 "Voor de rotonde liggen haaientanden.": {
  "bestand": "z68.mp3",
  "duur": 2.26
 },
 "Wie al op de rotonde rijdt, gaat voor.": {
  "bestand": "z69.mp3",
  "duur": 2.57
 },
 "Rotonde zonder haaientanden.": {
  "bestand": "z70.mp3",
  "duur": 2.3
 },
 "Er liggen geen haaientanden.": {
  "bestand": "z71.mp3",
  "duur": 1.97
 },
 "Zonder haaientanden geldt rechts gaat voor.": {
  "bestand": "z72.mp3",
  "duur": 2.66
 }
};

/* ===== Inhoud: niveaus, domeinen, leerdoelen (met les) en vragen =====
   Gebaseerd op:
   - PO-kerndoel 35 (2006): "zich redzaam gedragen ... als verkeersdeelnemer"; SLO TULE-uitwerking (lopen, fietsen, passagier per groep)
   - PO nieuw kerndoel 28E (SLO 2026, in te voeren 1-8-2027): "neemt op een veilige en verantwoorde wijze deel aan het verkeer"
   - VO onderbouw kerndoel 35 (veiligheid, ook in het verkeer) en 42 (keuzes rond verkeer); nieuw VO: gevaren en noodsituaties
   - VVN Theoretisch Verkeersexamen groep 7 (25 vragen, geslaagd bij 16 goed) en CBR-theorie bromfiets AM (vanaf 15,5 jaar)
   - Regels: Reglement verkeersregels en verkeerstekens 1990 (RVV) en de Wegenverkeerswet 1994
   Alle teksten en vragen zijn eigen werk. Het goede antwoord staat in de lijst altijd eerst; de app schudt de volgorde. */

const NIVEAUS = [
  { nr: 1, naam: 'Groep 3 en 4', titel: 'Veilig lopen en meerijden', kd: 'PO-kerndoel 35 · nieuw 28E', sub: 'Stoep, oversteken, zebrapad, zien en gezien worden, meerijden en een veilige fiets' },
  { nr: 2, naam: 'Groep 5 en 6', titel: 'Op de fiets', kd: 'PO-kerndoel 35 · nieuw 28E', sub: 'Waar fiets je, richting aangeven, borden, verkeerslichten en de eerste voorrangsregels' },
  { nr: 3, naam: 'Groep 7', titel: 'Klaar voor het verkeersexamen', kd: 'PO-kerndoel 35 · nieuw 28E · VVN-examen', sub: 'Alle borden, kruispunten, rotondes, dode hoek en een proefexamen van 25 vragen' },
  { nr: 4, naam: 'Groep 8', titel: 'Op weg naar de middelbare school', kd: 'PO-kerndoel 35 · nieuw 28E', sub: 'Je nieuwe schoolroute, donker en slecht weer, afleiding, openbaar vervoer' },
  { nr: 5, naam: 'Klas 1 en 2', titel: 'Zelfstandig in het verkeer', kd: 'VO onderbouw kerndoel 35 en 42', sub: 'E-bike en speedpedelec, groepsdruk, alcohol, een ongeluk, wegen en snelheden' },
  { nr: 6, naam: 'Klas 3 en 4', titel: 'Op weg naar de brommer', kd: 'VO onderbouw kerndoel 35 en 42 · CBR-theorie AM', sub: 'Snorfiets en bromfiets, plaats op de weg, voorrang voor gevorderden en een proefexamen' },
];
const DOMEINEN = [
  ['L', 'Lopen en oversteken'], ['F', 'Fietsen'], ['B', 'Borden en lichten'], ['V', 'Voorrang'], ['S', 'Veilig en samen'], ['M', 'Brommer en scooter'],
];
const DOMNAAM = Object.fromEntries(DOMEINEN);

// Leerdoelen. les = korte uitleg die het kind eerst leest (de "cursus"), daarna oefenen.
// borden: verkeersborden waar automatisch vragen bij komen; voorrang: instellingen voor nagerekende kruispuntvragen.
const LEERDOELEN = [
  // ---------- Niveau 1: groep 3 en 4 ----------
  { id: '1L1', n: 1, d: 'L', naam: 'Stoep en straat', les: ['Lopen doe je op de stoep. De straat is voor auto\'s, fietsen en brommers.', 'Is er geen stoep? Loop dan aan de kant van de weg. Het liefst links, dan zie je de auto\'s aankomen.', 'Spelen doe je niet op straat, maar op het plein, in de tuin of in een speeltuin. Alleen in een woonerf mag je op straat spelen.'] },
  { id: '1L2', n: 1, d: 'L', naam: 'Oversteken', les: ['Zoek een plek waar je goed kunt kijken. Dus niet tussen geparkeerde auto\'s en niet vlak bij een bocht.', 'Stop bij de stoeprand. Kijk naar links, naar rechts en nog een keer naar links. Luister ook goed.', 'Is de weg vrij? Steek dan recht over. Loop door, ren niet en blijf kijken.'] },
  { id: '1L3', n: 1, d: 'L', naam: 'Zebrapad en voetgangerslicht', les: ['Op een zebrapad moeten auto\'s en fietsers jou laten oversteken. Maar kijk altijd eerst of ze ook echt stoppen.', 'Staat er een verkeerslicht voor voetgangers? Dan luister je naar het licht. Bij rood wacht je, bij groen mag je oversteken.', 'Ook bij groen kijk je eerst goed. Een auto die afslaat moet jou laten gaan, maar let goed op of hij dat ook doet.'] },
  { id: '1S1', n: 1, d: 'S', naam: 'Zien en gezien worden', les: ['In het donker zien auto\'s jou slecht. Draag lichte kleren of een fluorescerend hesje en reflectoren.', 'Een hesje valt overdag goed op. Reflectoren lichten op als er licht van een lamp op schijnt, dus in het donker.', 'Zelf kijken is net zo belangrijk: kijk de bestuurder aan, dan weet je of hij jou heeft gezien.'] },
  { id: '1S2', n: 1, d: 'S', naam: 'Meerijden in de auto en de bus', les: ['In de auto doe je altijd je gordel om, ook op de achterbank en ook bij een kort ritje.', 'Ben je kleiner dan 1,35 meter? Dan zit je op een kinderzitje of zitverhoger.', 'Uitstappen doe je aan de kant van de stoep. In de bus blijf je zitten tot de bus stilstaat, of je houdt je goed vast.'] },
  { id: '1F1', n: 1, d: 'F', naam: 'Je fiets in orde', les: ['Een veilige fiets heeft een bel en remmen die het goed doen.', 'Voor zit een witte of gele lamp, achter een rode lamp en een rode reflector. In het donker moeten je lampen aan.', 'Op de trappers zitten gele reflectoren, en in de wielen reflectoren of een witte streep op de banden. Zo zien anderen je van opzij.'] },
  { id: '1B1', n: 1, d: 'B', naam: 'Je eerste borden', les: ['Ronde borden met een rode rand zeggen wat niet mag. Ronde blauwe borden zeggen wat wel moet.', 'Driehoekige borden met een rode rand waarschuwen je: let op!', 'Een blauw vierkant bord met een zebra erop wijst je de oversteekplaats.'], borden: ['voetpad', 'fietspad', 'verboden-fietsers', 'verboden-voetgangers', 'oversteekplaats', 'let-op-kinderen', 'let-op-zebra', 'erf'] },

  // ---------- Niveau 2: groep 5 en 6 ----------
  { id: '2F1', n: 2, d: 'F', naam: 'Waar fiets je?', les: ['Is er een fietspad? Dan fiets je daar. Is er geen fietspad, dan fiets je op de rijbaan, aan de rechterkant.', 'Je mag met z\'n tweeën naast elkaar fietsen, als je anderen niet hindert. Met drie naast elkaar mag niet.', 'Op de stoep fietsen mag niet. De stoep is voor voetgangers.'] },
  { id: '2F2', n: 2, d: 'F', naam: 'Richting aangeven en afslaan', les: ['Ga je afslaan? Steek dan op tijd je hand uit naar de kant waar je heen gaat.', 'Kijk eerst achterom of er niemand aankomt. Pak dan je stuur weer met twee handen voordat je afslaat.', 'Linksaf is lastig: steek je linkerhand uit, kijk achterom en ga een stukje naar het midden van de weg. Laat tegemoetkomend verkeer dat rechtdoor gaat eerst gaan.'] },
  { id: '2B1', n: 2, d: 'B', naam: 'Borden: wat mag niet en wat moet?', les: ['Rond met een rode rand: dat mag niet (een verbodsbord). Een getal erin is de hoogste snelheid.', 'Rond en blauw: dat moet (een gebodsbord), zoals een verplicht fietspad of verplicht rechtdoor.', 'Een rood bord met een witte streep betekent: hier mag je niet in. Het is een eenrichtingsweg.'], borden: ['verboden-fietsers', 'verboden-brommers', 'verboden-vrachtauto', 'gesloten', 'inrijden-verboden', 'eenrichtingsweg', 'fietspad', 'fiets-bromfietspad', 'voetpad', 'rechtdoor', 'rechtsaf', 'max30', 'max50', 'parkeerverbod', 'parkeren'] },
  { id: '2B2', n: 2, d: 'B', naam: 'Verkeerslichten', les: ['Rood: stop voor de streep. Groen: je mag gaan, als het veilig is.', 'Oranje (geel): stop, behalve als je al zo dichtbij bent dat je niet meer veilig kunt stoppen.', 'Knippert het oranje licht? Dan let je extra goed op. De gewone voorrangsregels gelden dan.', 'Is er een apart licht met een fiets erop? Dan is dat licht voor jou als fietser.'] },
  { id: '2V1', n: 2, d: 'V', naam: 'Rechts gaat voor', les: ['Op een kruispunt zonder borden, haaientanden of lichten heet het een gelijkwaardig kruispunt.', 'Daar gaat verkeer van rechts voor. Een fietser van rechts gaat dus ook voor een auto.', 'Komt er iemand van links? Dan mag jij eerst, maar kijk altijd of hij jou ook laat gaan.'], voorrang: { vormen: ['gelijk'], soorten: ['auto', 'fiets'], n: [2], aantal: 14 } },
  { id: '2V2', n: 2, d: 'V', naam: 'Haaientanden en voorrangsweg', les: ['Haaientanden zijn witte driehoekjes op de weg. De punten wijzen naar jou: jij moet voorrang verlenen.', 'Bij haaientanden staat vaak het bord met de omgekeerde driehoek.', 'De weg zonder haaientanden is de voorrangsweg. Wie daar rijdt, gaat voor. Ook als hij van links komt.'], borden: ['voorrang-geven', 'stop', 'voorrangsweg'], voorrang: { vormen: ['voorrang', 'voorrang-t'], soorten: ['auto', 'fiets'], n: [2], aantal: 14 } },
  { id: '2S1', n: 2, d: 'S', naam: 'Fietsen met de klas', les: ['Fiets je met een groep? Dan fiets je met twee naast elkaar, niet meer.', 'Houd afstand van de fiets voor je, zodat je kunt remmen.', 'De begeleider zegt wat de groep doet. Bij een kruispunt blijf je bij elkaar, maar je let ook zelf op het verkeer.'] },

  // ---------- Niveau 3: groep 7 (verkeersexamen) ----------
  { id: '3B1', n: 3, d: 'B', naam: 'Alle borden voor het examen', les: ['Waarschuwingsborden zijn driehoekig met een rode rand. Ze vertellen wat er verderop komt, zoals een kruispunt of overstekende kinderen.', 'Het bord met de omgekeerde driehoek en het stopbord zeggen: voorrang verlenen. Bij het stopbord moet je ook echt stilstaan.', 'Blauwe rechthoekige borden geven informatie: een eenrichtingsweg, een woonerf, een doodlopende weg of een bushalte.'], borden: ['kruispunt', 'kruispunt-voorrangsweg', 'zijweg', 'voorrang-geven', 'stop', 'voorrangsweg', 'einde-voorrangsweg', 'rotonde', 'let-op-verkeerslichten', 'let-op-fietsers', 'let-op-tram', 'let-op-bocht', 'let-op-drempel', 'let-op-versmalling', 'inhaalverbod', 'stopverbod', 'erf', 'einde-erf', 'doodlopend', 'bushalte', 'onverplicht-fietspad', 'bebouwde-kom'] },
  { id: '3V1', n: 3, d: 'V', naam: 'Kruispunten met drie weggebruikers', les: ['Kijk eerst: is het een voorrangskruispunt (haaientanden) of een gelijkwaardig kruispunt?', 'Bij haaientanden: eerst het verkeer op de voorrangsweg, daarna de rest.', 'Op een gelijkwaardig kruispunt: verkeer van rechts gaat voor. Komen twee mensen recht tegenover elkaar? Dan gaat rechtdoor voor linksaf.', 'Een tram gaat bijna altijd voor.'], voorrang: { vormen: ['gelijk', 'gelijk', 'voorrang', 'tram'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen'], n: [3], aantal: 18 } },
  { id: '3V2', n: 3, d: 'V', naam: 'Rotonde, uitrit en bijzondere situaties', les: ['Op de meeste rotondes staan haaientanden. Dan gaat het verkeer op de rotonde voor. Zonder haaientanden geldt: rechts gaat voor.', 'Kom je uit een uitrit (een inrit over de stoep, van een huis, garage of parkeerplaats)? Dan laat je iedereen voorgaan.', 'Een ambulance, brandweer of politie met blauw zwaailicht en sirene laat je altijd voorgaan.', 'Binnen de bebouwde kom geef je een bus ruimte die bij de halte wil wegrijden.'], voorrang: { vormen: ['rotonde', 'rotonde', 'rotonde-zonder', 'uitrit', 'onverhard'], soorten: ['auto', 'fiets', 'brommer'], n: [2], aantal: 16 } },
  { id: '3S1', n: 3, d: 'S', naam: 'De dode hoek', les: ['Een vrachtwagen of bus heeft plekken waar de chauffeur jou niet kan zien. Dat heet de dode hoek. De grootste is rechts naast en vlak voor de vrachtwagen.', 'Ga dus nooit rechts naast een vrachtwagen staan bij een kruispunt. Blijf erachter, met ruimte.', 'Kun jij de chauffeur niet zien in zijn spiegel? Dan ziet hij jou ook niet.'] },
  { id: '3S2', n: 3, d: 'S', naam: 'Wie bepaalt wat je doet?', les: ['Een verkeersregelaar of agent gaat altijd voor. Daarna komen de verkeerslichten, dan de borden en dan de gewone verkeersregels.', 'Steekt de verkeersregelaar een arm omhoog? Dan stopt iedereen, behalve wie al op het kruispunt rijdt.', 'Een verkeersbrigadier bij school helpt kinderen oversteken. Ook naar hem of haar luister je.'] },
  { id: '3F1', n: 3, d: 'F', naam: 'Inhalen en bijzondere bewegingen', les: ['Inhalen doe je links. Kijk eerst achterom, geef je richting aan en houd ruimte.', 'Niet inhalen vlak voor een kruispunt of een oversteekplaats, en niet als je niet ver genoeg vooruit kunt kijken.', 'Ga je keren, achteruit, of wegrijden van de stoep of uit een uitrit? Dan laat je al het andere verkeer eerst gaan.'] },
  { id: '3L1', n: 3, d: 'L', naam: 'Voetganger en passagier', les: ['Ook als voetganger doe je mee aan het examen: oversteken, zebrapad, voetgangerslicht en lopen waar geen stoep is.', 'Stap je uit de bus? Wacht tot de bus weg is voordat je oversteekt. Dan kun je de weg goed zien.', 'Als passagier op de fiets (achterop) houd je je voeten weg van de spaken en zit je stil.'] },

  // ---------- Niveau 4: groep 8 ----------
  { id: '4F1', n: 4, d: 'F', naam: 'Je nieuwe schoolroute', les: ['De snelste route is niet altijd de veiligste. Kies liever fietspaden, rustige wegen en kruispunten met verkeerslichten.', 'Fiets de route samen met je ouder voordat school begint. Bekijk de lastige punten.', 'Ga op tijd weg. Wie haast heeft, neemt meer risico.'] },
  { id: '4F2', n: 4, d: 'F', naam: 'Donker, regen en gladheid', les: ['In het donker en bij slecht zicht (mist, regen) moeten je lampen aan. Ze mogen niet knipperen.', 'Een lamp mag ook aan je jas of tas, als hij goed te zien is en de goede kant op schijnt.', 'Bij regen of gladheid rem je eerder en rustiger, en houd je meer afstand. Let op natte bladeren, tramrails en witte strepen.'] },
  { id: '4S1', n: 4, d: 'S', naam: 'Afleiding onderweg', les: ['Tijdens het fietsen een telefoon vasthouden is verboden. Even een bericht lezen kan al gevaarlijk zijn.', 'Moet je iets op je telefoon doen? Stop dan op een veilige plek.', 'Met muziek in allebei je oren hoor je het verkeer slecht. Houd het geluid zacht of laat één oor vrij.'] },
  { id: '4S2', n: 4, d: 'S', naam: 'Met de bus, tram en trein', les: ['Bij de halte en op het perron wacht je op een veilige afstand. Op het perron blijf je achter de lijn.', 'Laat eerst mensen uitstappen, stap daarna in. Check in en uit met je pas.', 'Kijk in de dienstregeling of reisplanner hoe laat je bus of trein gaat, zodat je niet hoeft te rennen.'] },
  { id: '4S3', n: 4, d: 'S', naam: 'Grote voertuigen', les: ['Vrachtwagens en bussen hebben een lange remweg en een grote dode hoek.', 'Een vrachtwagen die rechtsaf gaat, maakt een grote bocht. Hij komt soms eerst naar links. Blijf dus achter hem.', 'Fiets je naast een geparkeerde vrachtwagen of bus? Houd ruimte: mensen kunnen ervoor of erachter vandaan komen.'] },
  { id: '4V1', n: 4, d: 'V', naam: 'Voorrang: alles door elkaar', les: ['Elke situatie begin je met dezelfde vragen: welk soort kruispunt is dit? Zijn er haaientanden, een tram, een uitrit?', 'Daarna kijk je per paar: wie komt van rechts, wie gaat rechtdoor?', 'Twijfel je in het echt? Ga dan niet. Oogcontact helpt.'], voorrang: { vormen: ['gelijk', 'voorrang', 'voorrang-t', 't', 'tram', 'rotonde', 'uitrit'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen', 'bus'], n: [2, 3], aantal: 18 } },

  // ---------- Niveau 5: klas 1 en 2 ----------
  { id: '5F1', n: 5, d: 'F', naam: 'E-bike, speedpedelec en fatbike', les: ['Een e-bike helpt je trappen tot 25 km per uur. Voor de wet is dat een gewone fiets.', 'Een speedpedelec helpt tot 45 km per uur. Dat is een bromfiets: je moet 16 zijn, een rijbewijs AM hebben, een helm dragen en hij heeft een geel kenteken.', 'Kan een fiets ook rijden zonder dat je trapt, bijvoorbeeld met een gashendel? Dan is het geen fiets maar een brommer, en zonder kenteken en rijbewijs mag je er niet mee de weg op. Opvoeren mag ook niet.'] },
  { id: '5S1', n: 5, d: 'S', naam: 'Groepsdruk en keuzes', les: ['In een groep doe je sneller dingen die je alleen niet zou doen, zoals door rood fietsen of met vieren naast elkaar.', 'Jongeren tussen 12 en 17 jaar hebben vaker een ongeluk op de fiets dan kinderen op de basisschool. Ze fietsen verder, sneller en vaker in groepen.', 'Je mag altijd je eigen keuze maken. Een echte vriend wacht wel even bij het rode licht.'] },
  { id: '5S2', n: 5, d: 'S', naam: 'Alcohol, drugs en verkeer', les: ['Alcohol en drugs maken je trager en je ziet gevaar slechter. Ook op de fiets.', 'Op de fiets mag je niet meer dan 0,5 promille alcohol in je bloed hebben. Met drugs mag je helemaal niet aan het verkeer deelnemen als bestuurder.', 'Onder de 18 mag je geen alcohol kopen. Stap niet achterop bij iemand die gedronken heeft.'] },
  { id: '5S3', n: 5, d: 'S', naam: 'Bij een ongeluk', les: ['Ben je bij een ongeluk betrokken? Dan mag je niet doorrijden. Blijf staan en help.', 'Zorg eerst dat je zelf veilig bent. Bel 112 als iemand gewond is of als het gevaarlijk is.', 'Stel een gewonde gerust, beweeg hem niet als het niet nodig is en houd hem warm. Wissel daarna namen en adressen uit.'] },
  { id: '5S4', n: 5, d: 'S', naam: 'Samen in het verkeer', les: ['Verkeersregels zijn afspraken waardoor iedereen weet wat de ander gaat doen. Zo blijft het voor iedereen veilig.', 'Voetgangers, fietsers, ouderen en kinderen zijn kwetsbaar: bij een botsing raken zij het snelst gewond. Houd daar rekening mee.', 'Nederland wil dat er niemand meer omkomt in het verkeer. Daar helpt iedereen aan mee, ook jij.'] },
  { id: '5B1', n: 5, d: 'B', naam: 'Wegen en snelheden', les: ['Binnen de bebouwde kom mag een auto meestal 50 km per uur. Steeds vaker is dat 30, dat staat dan op een bord.', 'In een woonerf rijdt iedereen stapvoets. Kinderen mogen daar op straat spelen.', 'Buiten de bebouwde kom is het meestal 80. Op een autoweg en een autosnelweg mogen fietsers en brommers niet komen.'], borden: ['bebouwde-kom', 'einde-bebouwde-kom', 'erf', 'einde-erf', 'max30', 'max50', 'autoweg', 'autosnelweg', 'doodlopend'] },

  // ---------- Niveau 6: klas 3 en 4 (brommer) ----------
  { id: '6M1', n: 6, d: 'M', naam: 'Snorfiets, bromfiets en rijbewijs AM', les: ['Een snorfiets mag maximaal 25 km per uur en heeft een blauw kenteken. Een bromfiets mag maximaal 45 km per uur en heeft een geel kenteken.', 'Voor allebei heb je een rijbewijs AM nodig. Het theorie-examen mag je doen vanaf 15,5 jaar, rijden mag vanaf 16 jaar.', 'Elke brommer of snorfiets moet verzekerd zijn (WA). Een helm is verplicht, op de bromfiets en sinds 1 januari 2023 ook op de snorfiets.'] },
  { id: '6M2', n: 6, d: 'M', naam: 'Plaats op de weg en snelheid', les: ['Een snorfiets rijdt op het fietspad. Een bromfiets rijdt op de rijbaan, tenzij er een bord voor een fiets- en bromfietspad staat.', 'Binnen de bebouwde kom mag een bromfiets op de rijbaan 45 km per uur, op het fiets- en bromfietspad 30.', 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40 km per uur.'], borden: ['fietspad', 'fiets-bromfietspad', 'onverplicht-fietspad', 'verboden-brommers', 'bebouwde-kom'] },
  { id: '6V1', n: 6, d: 'V', naam: 'Voorrang voor gevorderden', les: ['De volgorde van denken: verkeersregelaar, verkeerslichten, borden en haaientanden, dan de regels.', 'Bijzondere bewegingen (keren, achteruit, wegrijden van een parkeerplaats, uit een uitrit komen) maak je pas als niemand er last van heeft.', 'Fietsers en bromfietsers die rechtdoor gaan op een fietspad naast de weg, laat je voorgaan als je afslaat.'], voorrang: { vormen: ['gelijk', 'voorrang', 'voorrang-t', 't', 'tram', 'rotonde', 'rotonde-zonder', 'uitrit', 'onverhard'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen', 'bus'], n: [2, 3], aantal: 20 } },
  { id: '6B1', n: 6, d: 'B', naam: 'Borden en strepen op de weg', les: ['Een doorgetrokken streep mag je niet over. Een onderbroken streep wel, als het veilig is.', 'Haaientanden betekenen: voorrang verlenen. Een stopstreep met stopbord: eerst helemaal stilstaan.', 'Een inhaalverbod geldt voor het inhalen van motorvoertuigen. Let ook op borden die verderop gelden, zoals een waarschuwing voor een bocht of een versmalling.'], borden: ['inhaalverbod', 'stop', 'voorrang-geven', 'voorrangsweg', 'einde-voorrangsweg', 'kruispunt-voorrangsweg', 'zijweg', 'kruispunt', 'stopverbod', 'parkeerverbod', 'let-op-bocht', 'let-op-versmalling', 'let-op-drempel', 'autoweg', 'autosnelweg'] },
  { id: '6M3', n: 6, d: 'M', naam: 'Veilig rijden en gevaar zien', les: ['Hoe harder je rijdt, hoe langer je remweg. Bij twee keer zo hard is je remweg ongeveer vier keer zo lang.', 'Houd minstens twee seconden afstand tot je voorganger. Bij regen meer.', 'Zie je mogelijk gevaar? Laat dan alvast je gas los. Is het gevaar echt? Rem dan.'] },
  { id: '6S1', n: 6, d: 'S', naam: 'Wetten en verantwoordelijkheid', les: ['Als beginnende bestuurder (de eerste vijf jaar na je rijbewijs) mag je niet meer dan 0,2 promille alcohol in je bloed hebben.', 'Opvoeren van een snorfiets of bromfiets is verboden. Dan klopt je kenteken niet meer en ben je niet goed verzekerd.', 'Iemand meenemen achterop mag alleen als de brommer daarvoor is ingericht, met een zitplaats en voetsteunen.'] },
];

// ---------- vragen ----------
// [id, vraag, [goed, fout, fout...], uitleg, beeld?]
const VRAGENLIJST = {
  '1L1': [
    ['a', 'Waar loop je als er een stoep is?', ['Op de stoep', 'Op de straat', 'Op het fietspad'], 'De stoep is voor voetgangers. Daar ben je veilig voor auto\'s en fietsen.', { weg: { fietspad: true, wie: [{ l: 'A', soort: 'voetganger', x: 120, baan: 'stoep', richting: 'o' }, { soort: 'auto', x: 280, baan: 'rechts' }] } }],
    ['b', 'Er is geen stoep en geen fietspad. Waar loop je?', ['Aan de kant, het liefst links', 'Aan de kant, het liefst rechts', 'In het midden, daar zien ze je'], 'Loop zo veel mogelijk aan de kant. Links lopen is het fijnst: dan zie je de auto\'s die naar je toe komen.'],
    ['c', 'Waar mag je op straat spelen?', ['In een woonerf', 'Op een drukke weg met een fietspad', 'Op een kruispunt'], 'In een woonerf rijden auto\'s stapvoets en mogen kinderen op straat spelen. Op andere straten speel je niet op de weg.', { bord: 'erf' }],
    ['d', 'Je bal rolt de straat op. Wat doe je?', ['Stoppen bij de stoeprand en kijken', 'Er snel achteraan, voor er iets komt', 'Roepen dat de auto\'s moeten stoppen'], 'Een bal is te vervangen, jij niet. Stop bij de stoeprand en kijk of de weg vrij is voordat je hem pakt.'],
    ['e', 'Waarom loop je liever links als er geen stoep is?', ['Dan zie je de auto\'s aankomen', 'Dan lopen de auto\'s achter je', 'Dan rijden de auto\'s langzamer'], 'Aan de linkerkant kijk je het verkeer aan dat dicht langs jou rijdt. Zo kun je op tijd opzij gaan.'],
    ['f', 'Je loopt met je kleine broertje langs de weg. Waar loopt hij het veiligst?', ['Aan de kant van de huizen', 'Aan de kant van de straat', 'Een stukje voor je uit'], 'Wie het kleinst is, loopt het verst van de auto\'s af. Jij loopt aan de kant van de straat.'],
  ],
  '1L2': [
    ['a', 'Wat doe je eerst als je wilt oversteken?', ['Stoppen bij de stoeprand', 'Meteen gaan rennen', 'Je ogen dichtdoen en luisteren'], 'Altijd eerst stoppen bij de stoeprand. Daarna kijk en luister je.'],
    ['b', 'In welke volgorde kijk je bij het oversteken?', ['Links, rechts, nog een keer links', 'Rechts, links, nog een keer rechts', 'Alleen naar de kant van de auto\'s'], 'Verkeer van links komt het dichtst bij jou langs. Daarom kijk je links, rechts en nog een keer links.'],
    ['c', 'Waar steek je NIET over?', ['Tussen twee geparkeerde auto\'s', 'Bij een zebrapad', 'Op een plek waar je ver kunt kijken'], 'Tussen geparkeerde auto\'s zie jij het verkeer niet goed, en zien auto\'s jou niet.', { weg: { parkeren: true, wie: [{ soort: 'auto', x: 140, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 210, baan: 'parkeer', kleur: '#127F76' }, { l: 'A', soort: 'voetganger', x: 175, baan: 'stoep', richting: 'n' }, { soort: 'auto', x: 330, baan: 'rechts', richting: 'w' }] } }],
    ['d', 'Hoe steek je over als de weg vrij is?', ['Lopend, recht over, en blijf kijken', 'Rennend, zo ben je er snel overheen', 'Schuin over, dan is de weg korter'], 'Recht oversteken is de kortste weg. Lopen is veiliger dan rennen: dan struikel je niet.'],
    ['e', 'Je wilt oversteken vlak na een bocht. Is dat een goede plek?', ['Nee, auto\'s zien jou te laat', 'Ja, in een bocht rijden ze langzaam', 'Ja, als je eerst goed luistert'], 'Zoek een plek waar je goed kunt kijken en waar anderen jou goed zien. Na een bocht kan dat niet.'],
    ['f', 'Er staat een ijscowagen aan de overkant. Wat doe je?', ['Eerst stoppen en kijken', 'Snel gaan, voor hij wegrijdt', 'Oversteken achter de ijscowagen langs'], 'Als je iets leuks ziet, vergeet je snel te kijken. Juist dan stop je eerst.'],
    ['g', 'Je hoort een auto, maar je ziet hem niet. Wat doe je?', ['Wachten tot hij voorbij is', 'Snel oversteken, hij is nog ver', 'Oversteken als je hem niet ziet'], 'Luisteren hoort bij oversteken. Hoor je iets, maar zie je het niet? Wacht dan even.'],
  ],
  '1L3': [
    ['a', 'Je staat bij een zebrapad. Wie moet stoppen?', ['De auto\'s en fietsers', 'Jij, want auto\'s zijn groter', 'Wie het langzaamst gaat'], 'Bij een zebrapad laten auto\'s, brommers en fietsers voetgangers oversteken. Maar kijk wel of ze echt stoppen.', { weg: { zebra: 200, wie: [{ l: 'A', soort: 'voetganger', x: 200, baan: 'stoep', richting: 'n' }, { soort: 'auto', x: 90, baan: 'rechts' }] } }],
    ['b', 'Het voetgangerslicht is rood. Wat doe je?', ['Wachten', 'Oversteken als er niets aankomt', 'Rennen'], 'Bij rood wacht je, ook als er even niets aankomt. Zo zien andere kinderen ook het goede voorbeeld.', { licht: { kleur: 'rood', soort: 'voetganger' } }],
    ['c', 'Het voetgangerslicht is groen. Wat doe je?', ['Eerst kijken, dan oversteken', 'Meteen gaan, groen is veilig', 'Rennen, voor het weer rood wordt'], 'Groen betekent dat je mag. Kijk toch even, want een auto kan afslaan of door rood rijden.', { licht: { kleur: 'groen', soort: 'voetganger' } }],
    ['d', 'Een auto rijdt hard naar het zebrapad. Wat doe je?', ['Wachten tot hij stopt of voorbij is', 'Gewoon oversteken, want jij hebt voorrang', 'Je hand opsteken en lopen'], 'Je hebt voorrang op het zebrapad, maar dat helpt niet als de auto niet kan stoppen. Eerst zeker weten.'],
    ['e', 'Hoe heet dit bord?', ['Oversteekplaats voetgangers', 'Speelplaats voor kinderen', 'Hier mag je niet lopen'], 'Dit blauwe bord staat bij een zebrapad.', { bord: 'oversteekplaats' }],
    ['f', 'Bij school staat een verkeersbrigadier. Wat doe je?', ['Doen wat de brigadier zegt', 'Zelf oversteken waar je wilt', 'Wachten tot de brigadier weg is'], 'De verkeersbrigadier zorgt dat jij veilig kunt oversteken. Wacht op het teken.'],
  ],
  '1S1': [
    ['a', 'Wat draag je het beste als het donker is?', ['Lichte kleren met reflectoren', 'Donkere kleren met een muts', 'Een zwarte jas met een sjaal'], 'Lichte kleren en reflectoren vallen op in het licht van koplampen. Een donkere jas zie je bijna niet.'],
    ['b', 'Wanneer helpt een reflector?', ['Als er licht op schijnt', 'Ook in het donker zonder licht', 'Alleen als het regent'], 'Een reflector kaatst het licht terug, bijvoorbeeld van een koplamp. Dus vooral in het donker.'],
    ['c', 'Waarom draag je overdag een fluorescerend hesje?', ['De felle kleur valt overdag op', 'Het geeft zelf licht in het donker', 'Dan mag je overal oversteken'], 'Fluorescerend geel of oranje valt overdag heel goed op. In het donker helpen reflecterende strepen.'],
    ['d', 'Hoe weet je of een bestuurder jou ziet?', ['Je kijkt de bestuurder aan', 'Je steekt je hand op', 'Je wacht tot de auto toetert'], 'Als je de bestuurder aankijkt en hij kijkt terug, weet je bijna zeker dat hij je ziet.'],
    ['e', 'Je loopt in de mist. Wat is slim?', ['Iets met reflectie of een lampje', 'Een warme jas en een muts', 'Snel lopen, dan ben je er gauw'], 'In mist zien bestuurders je pas heel laat. Reflectie of een lampje helpt.'],
  ],
  '1S2': [
    ['a', 'Wanneer doe je de gordel om in de auto?', ['Altijd, ook bij een kort ritje', 'Alleen als je voorin zit', 'Alleen als de auto hard gaat'], 'De meeste ongelukken gebeuren dicht bij huis. Doe je gordel dus altijd om, ook achterin.'],
    ['b', 'Je bent kleiner dan 1,35 meter. Waar zit je in de auto?', ['Op een stoeltje of zitverhoger', 'Op de achterbank met een gordel', 'Voorin naast de bestuurder'], 'Met een zitverhoger loopt de gordel over je schouder en niet over je nek.'],
    ['c', 'Aan welke kant stap je uit de auto?', ['Aan de kant van de stoep', 'Aan de kant van de straat', 'Aan de kant waar je zit'], 'Aan de stoepkant stap je niet in het verkeer.'],
    ['d', 'Je zit in de bus. Wanneer sta je op om uit te stappen?', ['Als de bus stilstaat', 'Een halte van tevoren al', 'Als de deur opengaat, snel eruit'], 'Een bus kan hard remmen. Blijf zitten of houd je goed vast.'],
    ['e', 'Je zit achterop de fiets bij je ouder. Wat is belangrijk?', ['Stilzitten, voeten weg van de spaken', 'Je benen lekker laten bungelen naar buiten', 'Meesturen met je handen'], 'Een voet tussen de spaken doet veel pijn. Een fietszitje met voetsteunen helpt.'],
  ],
  '1F1': [
    ['a', 'Wat moet er aan een veilige fiets zitten?', ['Een bel die werkt', 'Een spiegel aan je stuur', 'Een toeter op je stuur'], 'Een fiets moet een bel hebben die je goed hoort.', { fiets: { nadruk: 'bel' } }],
    ['b', 'Welke kleur heeft het licht aan de voorkant van je fiets?', ['Wit of geel', 'Rood of oranje', 'Blauw of groen'], 'Voor wit of geel, achter rood. Zo weten anderen welke kant je op rijdt.', { fiets: { nadruk: 'voorlicht' } }],
    ['c', 'Welke kleur heeft het licht aan de achterkant?', ['Rood', 'Wit', 'Groen'], 'Achter zit een rode lamp. Daaronder zit ook een rode reflector.', { fiets: { nadruk: 'achterlicht' } }],
    ['d', 'Wat zit er op je trappers?', ['Gele reflectoren', 'Rode reflectoren', 'Kleine lampjes'], 'Pedaalreflectoren bewegen als je trapt. Daardoor val je goed op.', { fiets: { nadruk: 'pedaalreflectoren' } }],
    ['e', 'Waarvoor zijn de reflectoren in de wielen?', ['Zodat ze je van opzij zien', 'Zodat je wielen beter draaien', 'Zodat ze je van voren zien'], 'Van opzij ziet een auto in het donker vooral je wielen. Spaakreflectoren of witte strepen op je banden helpen dan.', { fiets: { nadruk: 'spaakreflectoren' } }],
    ['f', 'Je remmen doen het slecht. Wat doe je?', ['Laten maken voor je weer fietst', 'Fietsen en remmen met je voeten', 'Gewoon heel langzaam fietsen'], 'Met slechte remmen kun je niet op tijd stoppen. Eerst laten maken.', { fiets: { nadruk: 'remmen' } }],
    ['g', 'Wanneer moeten je fietslampen aan?', ['Als het donker is of slecht zicht', 'Alleen als het echt nacht is', 'Alleen in de winter'], 'In het donker en bij slecht zicht, zoals mist of hevige regen, moeten je lampen aan.'],
  ],
  '2F1': [
    ['a', 'Er is een fietspad naast de weg. Waar fiets je?', ['Op het fietspad', 'Op de rijbaan, rechts', 'Op de stoep, als het rustig is'], 'Is er een fietspad met een blauw bord? Dan moet je daar fietsen.', { weg: { fietspad: true, borden: [{ id: 'fietspad', x: 40 }], wie: [{ l: 'A', soort: 'fiets', x: 150, baan: 'fietspad' }, { soort: 'auto', x: 260, baan: 'rechts' }] } }],
    ['b', 'Er is geen fietspad. Waar fiets je?', ['Rechts op de rijbaan', 'Links op de rijbaan', 'Op de stoep'], 'Zonder fietspad fiets je op de rijbaan, zo veel mogelijk rechts.'],
    ['c', 'Hoeveel fietsers mogen naast elkaar fietsen?', ['Twee', 'Drie', 'Zoveel als er passen'], 'Met z\'n tweeën naast elkaar mag, als je anderen niet hindert. Komt er iemand aan? Ga dan achter elkaar.'],
    ['d', 'Mag je op de stoep fietsen?', ['Nee, de stoep is voor lopen', 'Ja, als je langzaam fietst', 'Ja, als je jonger bent dan 10'], 'Fietsen op de stoep mag niet. Je kunt voetgangers raken die er niet op rekenen.'],
    ['e', 'Je fietst met een vriend naast je. Er komt een auto van achteren op een smalle weg. Wat doen jullie?', ['Achter elkaar gaan fietsen', 'Naast elkaar blijven fietsen', 'Allebei de stoep op gaan'], 'Naast elkaar mag alleen als je anderen niet hindert. Op een smalle weg ga je achter elkaar.'],
    ['f', 'Aan welke kant van het fietspad fiets je?', ['Rechts', 'Links', 'In het midden'], 'Ook op het fietspad houd je rechts, zodat tegenliggers en inhalers ruimte hebben.'],
  ],
  '2F2': [
    ['a', 'Je wilt linksaf. Welke hand steek je uit?', ['Je linkerhand', 'Je rechterhand', 'Allebei'], 'Je steekt de hand uit naar de kant waar je heen gaat.', { hand: 'links' }],
    ['b', 'Wat doet deze fietser?', ['Hij gaat rechtsaf', 'Hij gaat linksaf', 'Hij zwaait naar iemand'], 'De fietser steekt zijn rechterhand uit: hij gaat naar rechts.', { hand: 'rechts' }],
    ['c', 'Wanneer steek je je hand uit?', ['Op tijd, voordat je afslaat', 'Pas als je de bocht al neemt', 'Alleen als er politie is'], 'Geef op tijd aan wat je gaat doen. Neem de bocht daarna met twee handen aan het stuur.'],
    ['d', 'Wat doe je voordat je je hand uitsteekt om linksaf te gaan?', ['Achterom kijken', 'Je ogen dichtdoen', 'Harder gaan fietsen'], 'Eerst kijken of er iemand achter je zit die je wil inhalen.'],
    ['e', 'Je gaat linksaf. Er komt een auto tegemoet die rechtdoor gaat. Wie gaat eerst?', ['De auto', 'Jij', 'Wie het eerst is'], 'Wie afslaat, laat tegemoetkomend verkeer dat rechtdoor gaat eerst gaan.'],
    ['f', 'Mag je met één hand fietsen als je je richting aangeeft?', ['Ja, even, en daarna weer twee', 'Nee, je stuur nooit loslaten', 'Ja, de hele bocht lang'], 'Je steekt je hand even uit. In de bocht zelf heb je je stuur met twee handen vast.'],
  ],
  '2B2': [
    ['a', 'Het licht is oranje en je bent nog ver van de streep. Wat doe je?', ['Stoppen', 'Harder fietsen', 'Doorrijden, oranje is bijna groen'], 'Oranje betekent: stop, als dat nog veilig kan. Ben je nog ver weg? Dan stop je.', { licht: { kleur: 'oranje' } }],
    ['b', 'Het licht knippert oranje. Wat betekent dat?', ['Opletten, gewone regels gelden', 'Je hebt altijd voorrang', 'Je moet altijd stoppen'], 'Een knipperend oranje licht doet niet mee: je kijkt naar de borden en de gewone regels.', { licht: { kleur: 'knipper' } }],
    ['c', 'Er is een verkeerslicht met een fietsje erop. Voor wie is dat licht?', ['Fietsers en bromfietsers', 'Alleen voor kinderen op de fiets', 'Auto\'s die een fietser zien'], 'Een licht met een fietsje is voor (brom)fietsers.', { licht: { kleur: 'rood', soort: 'fiets' } }],
    ['d', 'Het fietslicht is groen. Mag je dan zonder kijken gaan?', ['Nee, je kijkt eerst', 'Ja, bij groen is het altijd veilig', 'Ja, als niemand anders groen heeft'], 'Groen betekent dat je mag, niet dat het veilig is. Iemand kan door rood rijden.', { licht: { kleur: 'groen', soort: 'fiets' } }],
    ['e', 'Waar stop je bij een rood licht?', ['Voor de stopstreep', 'Midden op het kruispunt', 'Na het licht'], 'Je stopt voor de witte streep, zodat je het kruispunt vrijlaat.'],
    ['f', 'Bij het verkeerslicht ligt een fietsvak (opstelvak) vóór de auto\'s. Waarom?', ['Dan zien de auto\'s je goed', 'Dan mag je eerder door rood', 'Dan kun je daar even rusten'], 'In het opstelvak sta je voor de auto\'s, dus in hun zicht. Zo rijden ze je niet over het hoofd.'],
    ['g', 'Wat zie je bij dit bord?', ['Er komen verkeerslichten', 'Er komt een spoorwegovergang', 'Je moet hier altijd stoppen'], 'Dit waarschuwingsbord zegt: verderop staan verkeerslichten.', { bord: 'let-op-verkeerslichten' }],
  ],
  '2S1': [
    ['a', 'Je fietst met de klas naar het bos. Hoe fietsen jullie?', ['Hooguit twee naast elkaar', 'Met drie naast elkaar', 'In een dichte groep, kop aan kop'], 'Ook in een groep: hooguit twee naast elkaar, zodat ander verkeer erlangs kan.'],
    ['b', 'Waarom houd je afstand van de fiets voor je?', ['Zodat je op tijd kunt remmen', 'Om te laten zien dat je sneller bent', 'Dat hoeft niet'], 'Remt de fietser voor je? Dan heb je met afstand de tijd om ook te remmen.'],
    ['c', 'De begeleider is al over het kruispunt. Er komt een auto aan. Wat doe jij?', ['Zelf kijken en wachten', 'Snel de groep achterna fietsen', 'Gaan, de begeleider zorgt voor je'], 'Je let altijd zelf op. Ook als de groep al verder is.'],
    ['d', 'Iemand in de groep zwiept met zijn fiets. Wat is het gevaar?', ['Dat jullie elkaar raken en vallen', 'Dat jullie daardoor te langzaam gaan', 'Dat de groep te breed wordt op de weg'], 'In een groep fiets je dicht bij elkaar. Rustig en rechtuit fietsen voorkomt vallen.'],
  ],
  '3S1': [
    ['a', 'Waar is de dode hoek van een vrachtwagen het grootst?', ['Rechts naast en voor de cabine', 'Links naast de vrachtwagen', 'Vlak achter de aanhanger'], 'De chauffeur zit links hoog in de cabine. Rechts naast hem en vlak voor zijn neus kan hij veel niet zien.', { weg: { fietspad: true, dodehoek: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }, { l: 'A', soort: 'fiets', x: 200, baan: 'fietspad' }] } }],
    ['b', 'Je staat bij een rood licht. Een vrachtwagen naast je wil rechtsaf. Waar ga je staan?', ['Achter de vrachtwagen', 'Rechts naast de cabine', 'Vlak voor de vrachtwagen, waar hij je ziet'], 'Achter de vrachtwagen ben je uit de dode hoek. Wacht tot hij de bocht heeft genomen.'],
    ['c', 'Wanneer ziet de chauffeur jou bijna zeker?', ['Als jij hem in zijn spiegel ziet', 'Als jij een fluohesje draagt', 'Als jij hard belt'], 'Zie jij de chauffeur in zijn spiegel? Dan ziet hij jou meestal ook. Anders niet.'],
    ['d', 'Een vrachtwagen gaat rechtsaf en komt eerst een stukje naar links. Wat doe je?', ['Wachten tot hij de bocht maakt', 'Rechts langs, er is ruimte genoeg', 'Bellen en doorfietsen'], 'Een lange vrachtwagen heeft veel ruimte nodig om de bocht te maken. Rechts ervan word je klem gereden.'],
    ['e', 'Ook een bus heeft een dode hoek. Waar?', ['Rechts naast en voor de bus', 'Een bus heeft geen dode hoek', 'Alleen achter de bus'], 'Een bus is ook groot en hoog. Houd ook hier afstand.'],
    ['f', 'Wat is "zien en gezien worden" bij een vrachtwagen?', ['Jij ziet de chauffeur, hij ziet jou', 'Je draagt een fluohesje of reflectoren', 'Je belt hard als je eraan komt'], 'Ga op een plek staan waar je de chauffeur kunt zien. Dan kan hij jou ook zien.'],
  ],
  '3S2': [
    ['a', 'Waar luister je als eerste naar?', ['De verkeersregelaar', 'Het verkeerslicht', 'Het verkeersbord bij de kruising'], 'De volgorde: verkeersregelaar, dan verkeerslichten, dan borden, dan de gewone regels.'],
    ['b', 'Het licht is groen, maar de agent steekt een arm omhoog. Wat doe je?', ['Stoppen', 'Doorrijden, want het is groen', 'Toeteren'], 'De agent gaat voor het verkeerslicht. Een arm omhoog betekent: stop.', { agent: { houding: 'arm-omhoog' } }],
    ['c', 'Het verkeerslicht is rood, maar het bord zegt dat jij voorrang hebt. Wat geldt?', ['Het rode licht', 'Het bord', 'Rechts gaat voor'], 'Een verkeerslicht gaat voor een bord. Bij rood stop je.'],
    ['d', 'Je staat al op het kruispunt als de agent zijn arm omhoog doet. Wat doe je?', ['Rustig verder het kruispunt af', 'Midden op het kruispunt stoppen', 'Achteruit gaan'], 'Wie al op het kruispunt is, rijdt rustig door zodat het kruispunt vrij komt.'],
    ['e', 'Wat is de goede volgorde, van belangrijk naar minder belangrijk?', ['Regelaar, lichten, borden, regels', 'Borden, lichten, regelaar, regels', 'Regels, borden, lichten, regelaar'], 'Onthoud: een mens gaat voor een licht, een licht gaat voor een bord, een bord gaat voor een regel.'],
  ],
  '3F1': [
    ['a', 'Aan welke kant haal je een andere fietser in?', ['Links', 'Rechts', 'Maakt niet uit'], 'Inhalen doe je links. Kijk eerst achterom en houd ruimte.'],
    ['b', 'Wat doe je voordat je inhaalt?', ['Achterom kijken', 'Je ogen dichtdoen', 'Stoppen'], 'Misschien word jij zelf al ingehaald. Kijk dus eerst achterom.'],
    ['c', 'Waar haal je NIET in?', ['Vlak voor een oversteekplaats', 'Op een recht, breed fietspad', 'Als er niemand aankomt'], 'Bij een oversteekplaats kan iemand oversteken die jij achter de ander niet ziet.'],
    ['d', 'Je fietst weg van de stoep, waar je even stond. Wie gaat voor?', ['Al het andere verkeer', 'Jij, want je was er eerst', 'Wie van rechts komt'], 'Wegrijden van de kant is een bijzondere beweging. Dan laat je iedereen voorgaan.'],
    ['e', 'Je komt uit een uitrit van een parkeerplaats. Er fietst iemand van links op het fietspad. Wie gaat eerst?', ['De fietser op het fietspad', 'Jij, want je komt van rechts', 'Wie het hardst gaat'], 'Uit een uitrit komen is een bijzondere beweging. Ook verkeer van links gaat dan voor.', { kruis: { soort: 'gelijk', armen: ['w', 'o', 'z'], uitrit: 'z', fietspaden: true, wie: [{ l: 'A', soort: 'fiets', van: 'z', naar: 'r' }, { l: 'B', soort: 'fiets', van: 'w', naar: 'rd' }] } }],
    ['f', 'Je wilt keren op een rustige weg. Wanneer mag dat?', ['Als niemand er last van heeft', 'Altijd, ook als er een auto aankomt', 'Alleen op een kruispunt'], 'Keren is een bijzondere beweging. Je laat al het andere verkeer voorgaan.'],
  ],
  '3L1': [
    ['a', 'Je stapt uit de bus en wilt oversteken. Wat doe je?', ['Wachten tot de bus weg is', 'Voor de bus langs oversteken', 'Achter de bus langs rennen'], 'Zolang de bus er staat, zie je de weg niet goed en zien auto\'s jou niet.', { weg: { bushalte: 220, stoep: true, wie: [{ soort: 'bus', x: 250, baan: 'rechts', kleur: '#127F76' }, { l: 'A', soort: 'voetganger', x: 300, baan: 'stoep', richting: 'n' }] } }],
    ['b', 'Een auto slaat af en jij steekt de straat over waar hij in rijdt. Wie gaat voor?', ['Jij, de voetganger', 'De auto, die is groter', 'Wie het eerst is'], 'Wie afslaat, moet voetgangers laten gaan die de weg oversteken waar hij in rijdt. Kijk wel of hij je ziet.'],
    ['c', 'Je loopt op het fietspad, want er is geen stoep. Wat doe je als er een fietser aankomt?', ['Opzij gaan', 'In het midden blijven lopen', 'Stil blijven staan op het pad'], 'Is er geen stoep? Dan mag je op het fietspad lopen. Houd wel rekening met fietsers.'],
    ['d', 'Je zit achterop bij een vriend. Mag dat?', ['Ja, als er een goede zitplaats is', 'Nee, dat mag alleen bij een volwassene', 'Ja, staand op de bagagedrager'], 'Achterop meerijden mag, als dat veilig kan. Zit stil en houd je voeten weg van het wiel.'],
    ['e', 'Waar wacht je op de bus?', ['Bij de halte, uit de stoeprand', 'Op de stoeprand, dan ziet hij je', 'Op het fietspad naast de halte'], 'Wacht op een veilige plek bij de halte. De bus komt vlak langs de stoeprand.'],
  ],
  '4F1': [
    ['a', 'Welke route naar je nieuwe school is het beste?', ['De veiligste, ook als die langer is', 'De kortste, dan ben je er snel', 'De route die je vrienden nemen'], 'Een paar minuten langer fietsen op fietspaden en rustige wegen is vaak veel veiliger.'],
    ['b', 'Wanneer oefen je je nieuwe route?', ['Voordat school begint', 'Op de eerste schooldag, met vrienden', 'Pas als je de weg kwijt bent'], 'Als je de route al kent, weet je waar de lastige punten zijn en heb je minder stress.'],
    ['c', 'Je bent te laat. Wat is het gevaar?', ['Dat je risico\'s gaat nemen', 'Dat je te moe wordt om te fietsen', 'Dat je de weg niet meer weet'], 'Haast maakt dat je slechter oplet. Ga liever op tijd weg.'],
    ['d', 'Op je route ligt een druk kruispunt zonder lichten. Wat kun je doen?', ['Een route met lichten of een tunnel', 'Er altijd zo snel mogelijk over', 'Wachten tot iemand je erover helpt'], 'Kruispunten met lichten, tunnels of bruggen zijn vaak veiliger om over te steken.'],
    ['e', 'Hoe kun je vinden welke punten op je route gevaarlijk zijn?', ['De route samen fietsen en bespreken', 'Alleen goed kijken op een kaart of app', 'Vragen hoe lang de route ongeveer duurt'], 'Samen fietsen laat je zien waar je extra op moet letten: drukke kruispunten, uitritten, bushaltes.'],
  ],
  '4F2': [
    ['a', 'Mag je fietslamp knipperen?', ['Nee, hij moet blijven branden', 'Ja, dan val je beter op', 'Alleen de achterlamp mag knipperen'], 'Knipperende fietsverlichting mag niet: anderen kunnen dan slecht inschatten waar je bent.'],
    ['b', 'Mag je fietslamp aan je jas of tas?', ['Ja, als hij goed zichtbaar is', 'Nee, alleen vast aan de fiets', 'Alleen een rode lamp'], 'Verlichting mag ook op je lichaam of kleding, als hij goed zichtbaar is.'],
    ['c', 'Het regent hard en het is schemerig. Moeten je lampen aan?', ['Ja, bij slecht zicht ook', 'Nee, het is nog niet donker', 'Alleen de voorlamp is genoeg'], 'Niet alleen in het donker, ook bij slecht zicht (mist, hevige regen, sneeuw) doe je je lampen aan.'],
    ['d', 'Het is glad. Hoe rem je?', ['Eerder en rustig, met allebei', 'Laat en hard, met je voorrem', 'Alleen met je achterrem, hard'], 'Op een gladde weg glijdt je wiel snel weg als je hard remt. Rem dus vroeg en rustig.'],
    ['e', 'Waar is het extra glad als het nat is?', ['Op bladeren, rails en strepen', 'Op nieuw, zwart asfalt', 'Op een fietspad van stenen'], 'Bladeren, rails, putdeksels en wegverf worden spekglad als ze nat zijn.'],
    ['f', 'Er staat harde wind van opzij. Wat doe je?', ['Rustig, stuur stevig vast', 'Harder trappen, dan sta je stabiel', 'Dicht bij de stoeprand gaan'], 'Een windvlaag kan je opzij duwen. Houd je stuur stevig vast en houd ruimte.'],
  ],
  '4S1': [
    ['a', 'Mag je op de fiets je telefoon vasthouden?', ['Nee, dat is verboden', 'Ja, als je langzaam gaat', 'Ja, op het fietspad'], 'Een telefoon (of ander apparaat) vasthouden tijdens het fietsen is verboden. Je let dan niet op.'],
    ['b', 'Je krijgt een berichtje terwijl je fietst. Wat doe je?', ['Stoppen op een veilige plek', 'Snel lezen bij een rustig stuk', 'Lezen als je stilstaat voor rood'], 'Een berichtje kan wachten. Stop op een veilige plek als het echt moet.'],
    ['c', 'Wat is het gevaar van muziek in allebei je oren?', ['Je hoort het verkeer slecht', 'Je fietst er langzamer door', 'Je let beter op door de muziek'], 'Je hoort dan geen bel, toeter of sirene. Houd het zacht of laat één oor vrij.'],
    ['d', 'Hoelang kijk je niet naar de weg als je een berichtje leest?', ['Tientallen meters blind', 'Hooguit een meter of twee', 'Niets, je ziet de weg nog wel'], 'Bij 18 km per uur fiets je 5 meter per seconde. Drie seconden lezen is 15 meter zonder kijken.'],
    ['e', 'Mag je route-uitleg op je telefoon gebruiken als die vastzit aan je stuur?', ['Ja, in een houder, niet vasthouden', 'Nee, ook niet in een houder', 'Ja, en ook typen als het rustig is'], 'In een houder op je stuur mag je even kijken. Vasthouden mag niet. Let vooral op de weg.'],
  ],
  '4S2': [
    ['a', 'Waar wacht je op het perron?', ['Achter de lijn', 'Op de rand van het perron', 'Vooraan, zodat je snel instapt'], 'Een trein komt hard langs en zuigt lucht mee. Blijf achter de lijn.'],
    ['b', 'De bus komt aan. Wie gaat eerst: de mensen die uitstappen of jij?', ['Eerst uitstappen, dan instappen', 'Eerst instappen, dan uitstappen', 'Wie het snelst is'], 'Laat eerst mensen uitstappen. Dan gaat het sneller en veiliger.'],
    ['c', 'Hoe weet je hoe laat je bus gaat?', ['In de reisplanner', 'Bij de chauffeur van een andere bus', 'Dat staat op je ov-pas'], 'Met de dienstregeling of een reisplanner weet je wanneer je moet gaan. Dan hoef je niet te rennen.'],
    ['d', 'Je ziet de bus al bij de halte en je bent te laat. Wat doe je?', ['Niet zomaar oversteken', 'Snel voor de bus langs lopen', 'Rennen, de bus wacht toch'], 'Er komt altijd een volgende bus. Een ongeluk is veel erger.'],
    ['e', 'Waarom check je in en uit met je ov-pas?', ['Zodat je de goede prijs betaalt', 'Zodat de bus weet waar je bent', 'Zodat de deur opengaat'], 'Inchecken en uitchecken hoort bij reizen met bus, tram en trein.'],
  ],
  '4S3': [
    ['a', 'Waarom moet je oppassen met een vrachtwagen die rechtsaf slaat?', ['Grote bocht en een dode hoek', 'Hij rijdt altijd heel hard', 'Hij mag jou niet inhalen'], 'Een vrachtwagen neemt een wijde bocht en de chauffeur ziet je rechts naast hem niet.'],
    ['b', 'Hoe lang is de remweg van een volle vrachtwagen vergeleken met een fiets?', ['Veel langer', 'Even lang', 'Korter, hij heeft meer remmen'], 'Een vrachtwagen is zwaar. Hij kan niet zomaar stoppen als jij voor hem gaat fietsen.'],
    ['c', 'Er staat een bus bij de halte. Jij fietst erlangs. Waar let je op?', ['Overstekers en de bus die wegrijdt', 'Alleen op de chauffeur', 'Op de bus die achteruit kan rijden'], 'Rond een bus kunnen mensen plotseling tevoorschijn komen. En de bus wil misschien wegrijden.'],
    ['d', 'Binnen de bebouwde kom wil een bus wegrijden bij de halte. Wat doe je?', ['De bus ruimte geven', 'Snel erlangs, voor hij wegrijdt', 'Bellen, zodat de bus blijft staan'], 'Binnen de bebouwde kom geef je een bus die wil wegrijden bij de halte ruimte.'],
    ['e', 'Een vrachtwagen rijdt achteruit een inrit in en piept. Wat doe je?', ['Ruim afstand houden en wachten', 'Er snel achterlangs fietsen', 'Ernaast gaan staan om te kijken'], 'Een chauffeur die achteruitrijdt ziet bijna niets achter zich. Het piepen waarschuwt jou: blijf weg.'],
    ['f', 'Waar wacht je het veiligst achter een vrachtwagen bij een rood licht?', ['Een flink stuk erachter', 'Vlak tegen de achterkant', 'Rechts naast de cabine'], 'Met afstand erachter ben je uit de dode hoek en kun je zien wat de vrachtwagen doet.'],
  ],
};

/* ===== Vragen voor het voortgezet onderwijs (niveau 5 en 6) ===== */
Object.assign(VRAGENLIJST, {
  '5F1': [
    ['a', 'Een e-bike helpt je trappen tot 25 km per uur. Wat is dat voor de wet?', ['Een gewone fiets', 'Een bromfiets', 'Een snorfiets met blauw kenteken'], 'Een fiets met trapondersteuning tot 25 km per uur is voor de wet gewoon een fiets.'],
    ['b', 'Wat heb je nodig voor een speedpedelec (hulp tot 45 km per uur)?', ['Rijbewijs AM, helm, geel kenteken', 'Alleen een helm, het is een fiets', 'Een blauw kenteken, geen rijbewijs'], 'Een speedpedelec is een bromfiets. Je moet minstens 16 zijn en een rijbewijs AM hebben.'],
    ['c', 'Een fatbike kan met een gashendel rijden zonder dat je trapt. Wat is het dan?', ['Een brommer', 'Een gewone fiets', 'Een e-bike'], 'Een fiets moet je zelf aandrijven, met hooguit hulp tijdens het trappen. Rijdt hij zonder trappen, dan is het een brommer.'],
    ['d', 'Mag je een e-bike opvoeren zodat hij harder helpt dan 25 km per uur?', ['Nee, dan is het geen fiets meer', 'Ja, als je goed kunt fietsen', 'Ja, buiten de bebouwde kom'], 'Een opgevoerde e-bike is wettelijk geen fiets meer. Je rijdt dan zonder kenteken, rijbewijs en verzekering.'],
    ['e', 'Waarom heb je met een e-bike meer kans op een ongeluk dan met een gewone fiets?', ['Anderen schatten je snelheid fout', 'E-bikes remmen slechter dan fietsen', 'Je moet harder trappen'], 'Andere weggebruikers verwachten een fiets en denken dat je langzamer gaat. Houd daar rekening mee.'],
  ],
  '5S1': [
    ['a', 'Je vrienden fietsen door rood. Wat doe je?', ['Wachten: je maakt je eigen keuze', 'Achter ze aan, anders hoor je er niet bij', 'Bellen en doorfietsen'], 'Groepsdruk is sterk, maar een ongeluk heb je zelf. Een vriend wacht wel even.'],
    ['b', 'Waarom hebben jongeren in de brugklas vaker een fietsongeluk dan in groep 8?', ['Ze fietsen verder, sneller, in groepen', 'Hun fietsen zijn ouder en slechter onderhouden', 'Ze kennen de regels minder goed'], 'De route naar de middelbare school is langer en drukker, en je fietst vaker met vrienden.'],
    ['c', 'Je fietst met vier vrienden naast elkaar op een fietspad. Mag dat?', ['Nee, hooguit twee naast elkaar', 'Ja, op een fietspad mag dat', 'Ja, als er geen auto\'s zijn'], 'Ook met je vrienden: hooguit twee naast elkaar, en achter elkaar als je anderen hindert.'],
    ['d', 'Een vriend wil achterop bij jou terwijl jij al laat bent en hard wilt fietsen. Wat is verstandig?', ['Rustig fietsen, of niet doen', 'Extra hard, dan ben je er sneller', 'Hem op je stuur laten zitten'], 'Met iemand achterop rem je slechter en stuur je moeilijker. Doe het rustig of niet.'],
    ['e', 'Wat is een goed voorbeeld geven?', ['Zelf de regels volgen', 'Laten zien hoe snel je bent', 'Anderen hun fouten zeggen'], 'Jongere kinderen kijken naar wat oudere kinderen doen.'],
  ],
  '5S2': [
    ['a', 'Mag je fietsen als je alcohol hebt gedronken?', ['Hooguit 0,5 promille, beter niets', 'Ja, op een fiets geldt geen grens', 'Alleen overdag en langzaam'], 'Ook voor fietsers geldt een grens. Alcohol maakt je trager, ook in kleine hoeveelheden.'],
    ['b', 'Wat doet alcohol met je in het verkeer?', ['Je reageert trager', 'Je wordt juist scherper', 'Alleen je zicht wordt minder'], 'Met alcohol denk je dat je het goed doet, terwijl je trager reageert.'],
    ['c', 'Iemand die gedronken heeft, biedt je een lift op de brommer aan. Wat doe je?', ['Niet meegaan', 'Meegaan als je een helm hebt', 'Meegaan als het een kort stuk is'], 'Je kunt beter lopen, bellen of met iemand anders mee. Je stapt niet achterop bij iemand die gedronken heeft.'],
    ['d', 'Mag je onder invloed van drugs aan het verkeer meedoen als bestuurder?', ['Nee', 'Ja, op de fiets wel', 'Ja, met wiet wel'], 'Drugs maken je reactie trager of je overschat jezelf. Rijden onder invloed is verboden.'],
    ['e', 'Vanaf welke leeftijd mag je alcohol kopen in Nederland?', ['18 jaar', '16 jaar', '14 jaar'], 'Onder de 18 mag je geen alcohol kopen.'],
  ],
  '5S3': [
    ['a', 'Je ziet een ongeluk gebeuren. Wat doe je eerst?', ['Zorgen dat je zelf veilig bent', 'Meteen de weg op rennen', 'Iedereen roepen om te komen kijken'], 'Eerst je eigen veiligheid. Daarna help je, of je belt 112.'],
    ['b', 'Wanneer bel je 112?', ['Bij gewonden of gevaar', 'Bij een lekke band', 'Als je de weg kwijt bent'], '112 is voor spoed: als er gewonden zijn of als er direct gevaar is.'],
    ['c', 'Je bent zelf betrokken bij een ongeluk. Mag je doorrijden?', ['Nee, je blijft staan en helpt', 'Ja, als je haast hebt', 'Ja, als het niet jouw schuld is'], 'Doorrijden na een ongeluk is verboden. Je blijft en zorgt dat de ander geholpen wordt.'],
    ['d', 'Iemand ligt gewond op straat. Wat doe je NIET als het niet nodig is?', ['Hem verplaatsen', 'Hem geruststellen', 'Hem warm houden'], 'Verplaats een gewonde alleen als hij in gevaar is. Je kunt anders verwondingen erger maken.'],
    ['e', 'Wat wissel je uit na een klein ongeluk zonder gewonden?', ['Namen en adressen', 'Niets, het was maar klein', 'Alleen jullie telefoonnummers'], 'Dan kan de schade later netjes worden geregeld.'],
  ],
  '5S4': [
    ['a', 'Waarom zijn er verkeersregels?', ['Zodat je weet wat een ander doet', 'Zodat de politie kan bekeuren', 'Zodat auto\'s sneller kunnen'], 'Regels zijn afspraken. Als iedereen ze kent, kun je voorspellen wat de ander doet.'],
    ['b', 'Wie zijn kwetsbare verkeersdeelnemers?', ['Voetgangers, fietsers, ouderen', 'Vrachtwagenchauffeurs op de snelweg', 'Mensen in een bus of tram'], 'Zij hebben geen kreukelzone om zich heen. Bij een botsing raken zij het eerst gewond.'],
    ['c', 'Een oudere voetganger steekt langzaam over. Je hebt groen. Wat doe je?', ['Wachten tot hij veilig over is', 'Bellen, zodat hij opschiet', 'Om hem heen fietsen'], 'Rekening houden met elkaar hoort bij het verkeer, ook als jij mag.'],
    ['d', 'Wat wil Nederland bereiken met verkeersveiligheid?', ['Niemand meer dood in het verkeer', 'Iedereen een eigen auto', 'Overal 30 km per uur'], 'Het streven van het land is nul verkeersdoden. Iedereen helpt daaraan mee.'],
    ['e', 'Een automobilist maakt een fout en snijdt je af. Wat is verstandig?', ['Rustig blijven en ruimte nemen', 'Achter hem aan om het te zeggen', 'Boos bellen en gebaren maken'], 'Boos worden maakt het gevaarlijker. Veiligheid gaat voor gelijk krijgen.'],
  ],
  '5B1': [
    ['a', 'Hoe hard mag een auto meestal binnen de bebouwde kom?', ['50 km per uur', '80 km per uur', '30 km per uur'], 'Binnen de bebouwde kom is de standaard 50. Steeds meer straten zijn 30, dat staat dan op een bord.'],
    ['b', 'Hoe hard mag je rijden in een woonerf?', ['Stapvoets', '30 km per uur', '50 km per uur'], 'In een woonerf rijdt iedereen stapvoets (ongeveer wandeltempo), want daar spelen kinderen.', { bord: 'erf' }],
    ['c', 'Mag je met de fiets op een autoweg?', ['Nee', 'Ja', 'Alleen op de vluchtstrook'], 'Op een autoweg en een autosnelweg mogen alleen motorvoertuigen die harder kunnen dan 60 km per uur.', { bord: 'autoweg' }],
    ['d', 'Hoe hard mag een auto meestal buiten de bebouwde kom (geen autoweg)?', ['80 km per uur', '50 km per uur', '130 km per uur'], 'Buiten de bebouwde kom is het meestal 80 km per uur, tenzij een bord iets anders zegt.'],
    ['e', 'Je verlaat een woonerf met de fiets. Wie gaat voor?', ['Het verkeer op de weg', 'Jij, je komt van rechts', 'Wie het eerst bij de weg is'], 'Uit een woonerf komen is net als uit een uitrit komen: je laat iedereen voorgaan.'],
  ],
  '6M1': [
    ['a', 'Hoe hard mag een snorfiets maximaal?', ['25 km per uur', '45 km per uur', '30 km per uur'], 'Een snorfiets heeft een blauw kenteken en mag maximaal 25 km per uur.'],
    ['b', 'Welke kleur kenteken heeft een bromfiets?', ['Geel', 'Blauw', 'Wit'], 'Een bromfiets (tot 45 km per uur) heeft een geel kenteken, een snorfiets een blauw.'],
    ['c', 'Vanaf welke leeftijd mag je op een brommer of snorfiets rijden?', ['16 jaar, met rijbewijs AM', '15 jaar, met rijbewijs AM', '18 jaar, met rijbewijs B'], 'Theorie-examen vanaf 15,5 jaar, praktijkexamen en rijden vanaf 16.'],
    ['d', 'Wat moet je voor je brommer altijd regelen?', ['Een WA-verzekering', 'Een parkeervergunning', 'Een APK-keuring'], 'Elke brommer en snorfiets moet verzekerd zijn, zodat schade bij anderen betaald kan worden.'],
    ['e', 'Is een helm verplicht op een bromfiets?', ['Ja', 'Nee', 'Alleen buiten de bebouwde kom'], 'Op een bromfiets (geel kenteken) en een speedpedelec is een helm verplicht.'],
    ['g', 'Moet je op een snorfiets (blauw kenteken) een helm dragen?', ['Ja, sinds 2023', 'Nee, alleen op een bromfiets', 'Alleen buiten de bebouwde kom'], 'Sinds 1 januari 2023 geldt de helmplicht ook voor snorfietsers.'],
    ['f', 'Vanaf welke leeftijd mag je het theorie-examen voor rijbewijs AM doen?', ['15,5 jaar', '16 jaar', '14 jaar'], 'Je kunt het theorie-examen al een half jaar voor je zestiende doen.'],
  ],
  '6M2': [
    ['a', 'Waar rijdt een snorfiets?', ['Op het fietspad', 'Altijd op de rijbaan', 'Op de stoep'], 'Een snorfiets hoort op het fietspad, net als een fiets (tenzij een bord het verbiedt).'],
    ['b', 'Waar rijdt een bromfiets binnen de bebouwde kom als er alleen een fietspad is (rond blauw bord met alleen een fiets)?', ['Op de rijbaan', 'Op het fietspad', 'Op de stoep'], 'Een bromfiets mag niet op een gewoon verplicht fietspad. Alleen als er een brommer op het bord staat.', { bord: 'fietspad' }],
    ['c', 'Er staat dit bord. Waar rijdt de bromfiets?', ['Op het fiets- en bromfietspad', 'Op de rijbaan', 'Hij mag hier niet komen'], 'Dit bord zegt: fietsers en bromfietsers moeten hier het fietspad gebruiken.', { bord: 'fiets-bromfietspad' }],
    ['d', 'Hoe hard mag een bromfiets binnen de bebouwde kom op de rijbaan?', ['45 km per uur', '30 km per uur', '50 km per uur'], 'Op de rijbaan binnen de bebouwde kom mag een bromfiets 45.'],
    ['e', 'Hoe hard mag een bromfiets binnen de bebouwde kom op het fiets- en bromfietspad?', ['30 km per uur', '45 km per uur', '25 km per uur'], 'Op het fiets- en bromfietspad binnen de bebouwde kom is het maximaal 30, vanwege de fietsers.'],
    ['f', 'Hoe hard mag een bromfiets buiten de bebouwde kom op het fiets- en bromfietspad?', ['40 km per uur', '30 km per uur', '60 km per uur'], 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40 km per uur.'],
  ],
  '6M3': [
    ['a', 'Je rijdt twee keer zo hard. Wat gebeurt er met je remweg?', ['Vier keer zo lang', 'Twee keer zo lang', 'Hij blijft gelijk'], 'De remweg groeit met het kwadraat van de snelheid: twee keer zo hard is ongeveer vier keer zo lang.'],
    ['b', 'Hoeveel afstand houd je minstens tot je voorganger?', ['Twee seconden', 'Een halve seconde', 'Eén meter'], 'Kies een punt langs de weg. Tel "eenentwintig, tweeëntwintig" als je voorganger het passeert. Ben je er eerder? Dan zit je te dicht.'],
    ['c', 'Je ziet een bal de straat op rollen tussen geparkeerde auto\'s. Wat doe je?', ['Remmen', 'Gas loslaten', 'Niets'], 'Achter een bal komt vaak een kind aan. Hier is het gevaar echt: je remt.', { weg: { parkeren: true, wie: [{ soort: 'auto', x: 160, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 230, baan: 'parkeer', kleur: '#127F76' }, { l: 'A', soort: 'brommer', x: 60, baan: 'rechts' }] } }],
    ['d', 'Een auto voor je bij een uitrit staat stil met zijn neus een beetje op de weg. Je hebt voorrang. Wat doe je?', ['Gas los, klaar om te remmen', 'Doorrijden, jij hebt voorrang', 'Toeteren, en dan doorrijden'], 'Je hebt voorrang, maar weet niet zeker of hij jou ziet. Gas los en remklaar.'],
    ['e', 'Je rijdt op een lege, rechte weg en ziet niets bijzonders. Wat doe je?', ['Niets, gewoon rijden', 'Gas loslaten voor de zekerheid', 'Remmen tot je 30 rijdt'], 'Er is geen gevaar en niets wijst erop. Dan hoef je niets te doen.'],
    ['f', 'Wat is gevaarherkenning?', ['Op tijd gevaar zien en vertragen', 'Altijd hard remmen bij gevaar', 'Alleen letten op de borden'], 'Wie vooruit kijkt en vroeg ziet wat er kan gebeuren, hoeft minder vaak hard te remmen.'],
    ['g', 'Bij regen is je remweg...', ['langer', 'korter', 'even lang'], 'Op een natte weg hebben je banden minder grip. Houd meer afstand.'],
  ],
  '6S1': [
    ['a', 'Hoeveel alcohol mag een beginnende bestuurder (eerste vijf jaar) in zijn bloed hebben?', ['Niet meer dan 0,2 promille', 'Niet meer dan 0,5 promille', 'Niet meer dan 1 promille'], 'Voor beginnende bestuurders geldt 0,2 promille. Dat is in de praktijk: niet drinken als je rijdt.'],
    ['b', 'Mag je je snorfiets opvoeren?', ['Nee, dat is verboden', 'Ja, tot 30 km per uur', 'Ja, buiten de bebouwde kom'], 'Een opgevoerde snorfiets past niet meer bij zijn kenteken. Je bent strafbaar en de verzekering kan weigeren te betalen.'],
    ['c', 'Mag je iemand achterop meenemen op je brommer?', ['Alleen met zitplaats en voetsteunen', 'Altijd, als jullie een helm dragen', 'Nooit, het is altijd verboden'], 'Alleen met een duozitting en voetsteunen, en de passagier draagt ook een helm op een bromfiets.'],
    ['d', 'Je hebt geen rijbewijs AM, maar rijdt toch op een snorfiets. Wat is het gevolg?', ['Je bent strafbaar', 'Niets, een snorfiets is een fiets', 'Alleen een waarschuwing'], 'Zonder rijbewijs rijden is strafbaar. Bij een ongeluk kan het heel duur worden.'],
    ['e', 'Mag je op je brommer met je telefoon in de hand bellen?', ['Nee', 'Ja, als je langzaam rijdt', 'Ja, met één oortje'], 'Ook op de brommer is een telefoon vasthouden verboden.'],
  ],
  '3V2': [
    ['a', 'Er komt een ambulance met blauw zwaailicht en sirene. Wat doe je?', ['Aan de kant gaan', 'Doorrijden, je hebt voorrang', 'Erachter aan fietsen'], 'Voertuigen met blauw zwaailicht en sirene laat je altijd voorgaan. Maak ruimte.'],
    ['b', 'Er rijdt een tram over een gelijkwaardig kruispunt. Wie gaat voor?', ['De tram', 'Verkeer van rechts', 'Fietsers'], 'Een tram gaat voor, ook als hij van links komt.', { bord: 'let-op-tram' }],
  ],
  '6V1': [
    ['a', 'Je rijdt achteruit de weg op vanuit een parkeervak. Wie heeft voorrang?', ['Al het andere verkeer', 'Jij, als je van rechts komt', 'Verkeer van links'], 'Achteruitrijden en wegrijden van een parkeerplaats zijn bijzondere bewegingen. Iedereen gaat voor.'],
    ['b', 'Je slaat met je brommer rechtsaf. Rechts van je fietst iemand rechtdoor op het fietspad. Wie gaat eerst?', ['De fietser', 'Jij', 'Wie het snelst is'], 'Afslaand verkeer laat (brom)fietsers die rechtdoor gaan op het fietspad naast de weg voorgaan.'],
    ['c', 'Een politieauto met blauw zwaailicht en sirene komt achter je. Wat doe je?', ['Ruimte maken, veilig', 'Harder gaan rijden', 'Stoppen midden op de weg'], 'Voorrangsvoertuigen moet je zo snel en veilig mogelijk ruimte geven.'],
  ],
});
// gevaarherkenning-vragen (alleen niveau 6) hebben vaste antwoorden
const GEVAAR_OPTIES = ['Remmen', 'Gas loslaten', 'Niets'];

// ---------- proefexamens ----------
const EXAMENS = {
  vvn: { naam: 'Proefexamen verkeersexamen', niveau: 3, aantal: 25, goed: 16, uitleg: 'Zoals het theoretisch verkeersexamen van groep 7: 25 vragen over lopen, fietsen en meerijden. Met 16 of meer goed ben je geslaagd.', uit: [1, 2, 3],
    // toetsmatrijs: zoals het echte examen vooral voorrang, borden en fietssituaties (verbeterronde 5)
    matrijs: { '2V1': 3, '2V2': 3, '3V1': 3, '3V2': 2, '1B1': 1, '2B1': 2, '3B1': 2, '2B2': 1, '3S1': 1, '2F1': 1, '2F2': 1, '3F1': 1, '3S2': 1, '3L1': 1, '1L2': 1, '1S1': 1 } },
  am: { naam: 'Proefexamen brommer (AM)', niveau: 6, aantal: 50, goed: 43, minuten: 30, uitleg: 'Oefenen voor het theorie-examen bromfiets: 50 vragen in 30 minuten. Net als bij het CBR ben je geslaagd met 43 of meer goed. Kijk voor de echte regels van het examen bij het CBR.', uit: [3, 4, 5, 6],
    matrijs: { '6V1': 6, '4V1': 4, '3V1': 2, '3V2': 2, '6B1': 6, '3B1': 2, '5B1': 4, '6M2': 5, '6M1': 3, '6M3': 5, '6S1': 3, '4S3': 2, '3S1': 1, '4F2': 2, '4S1': 2, '5S2': 1 } },
};

/* ===== Vragen van andere soorten, zodat oefenen niet eentonig wordt =====
   t: wn waar/niet waar (a: true/false) · mm meer goede antwoorden (a: lijst) · in invullen (a: goede antwoorden als tekst)
      volg goede volgorde (o staat al goed, de app schudt) · klik tik op de tekening (a: letter)
   Kruispuntvragen krijgen hun afwisseling vanzelf (zie maakVoorrangVragen). */
const WEG_DODEHOEK = { weg: { fietspad: true, dodehoek: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }, { l: 'A', soort: 'fiets', x: 205, baan: 'fietspad' }, { l: 'B', soort: 'fiets', x: 50, baan: 'fietspad' }] } };
const VARIA = {
  // ---------- niveau 1 ----------
  '1L1': [
    { k: 'x1', t: 'wn', v: 'Is er geen stoep? Dan loop je het liefst aan de linkerkant van de weg.', a: true, u: 'Links lopen is het fijnst: dan zie je de auto\'s die naar je toe komen.' },
    { k: 'x2', t: 'mm', v: 'Waar mag je spelen?', o: ['Op het schoolplein', 'In een woonerf', 'In de speeltuin', 'Op een drukke straat'], a: [0, 1, 2], u: 'Op een drukke straat speel je niet. In een woonerf rijdt iedereen stapvoets, daar mag het wel.' },
    { k: 'x3', t: 'klik', v: 'Tik op het kind dat op de goede plek loopt.', wat: 'het goede kind', beeld: { weg: { wie: [{ l: 'A', soort: 'voetganger', x: 110, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'voetganger', x: 260, baan: 'rechts', richting: 'o' }, { soort: 'auto', x: 340, baan: 'links', richting: 'w' }] } }, a: 'A', u: 'A loopt op de stoep. B loopt op de straat, tussen de auto\'s. Dat is gevaarlijk.' },
  ],
  '1L2': [
    { k: 'x1', t: 'volg', v: 'Zet de stappen voor het oversteken in de goede volgorde.', o: ['Zoek een plek waar je goed kunt kijken', 'Stop bij de stoeprand', 'Kijk links, rechts en weer links', 'Steek recht over en blijf kijken'], u: 'Eerst een goede plek, dan stoppen, dan kijken en luisteren. Pas als de weg vrij is, steek je recht over.' },
    { k: 'x2', t: 'wn', v: 'Tussen twee geparkeerde auto\'s mag je best oversteken, als je maar goed kijkt.', a: false, u: 'Tussen geparkeerde auto\'s zie jij het verkeer niet goed, en de auto\'s zien jou niet. Zoek een betere plek.' },
    { k: 'x3', t: 'in', v: 'Bij de stoeprand kijk je eerst naar links, dan naar rechts en dan nog een keer naar …', a: ['links'], getal: false, u: 'Links, rechts en weer links. Het verkeer van links komt het dichtst bij jou langs.' },
    { k: 'x4', t: 'klik', v: 'Tik op het kind dat op een gevaarlijke plek wil oversteken.', wat: 'het kind op de gevaarlijke plek', beeld: { weg: { parkeren: true, wie: [{ soort: 'auto', x: 140, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 210, baan: 'parkeer', kleur: '#127F76' }, { l: 'A', soort: 'voetganger', x: 175, baan: 'stoep', richting: 'n' }, { l: 'B', soort: 'voetganger', x: 340, baan: 'stoep', richting: 'n' }] } }, a: 'A', u: 'A staat tussen geparkeerde auto\'s. B staat op een plek waar hij alles goed kan zien.' },
  ],
  '1L3': [
    { k: 'x1', t: 'wn', v: 'Op een zebrapad kun je zonder kijken oversteken, want de auto\'s moeten stoppen.', a: false, u: 'Auto\'s moeten stoppen, maar niet iedereen doet het. Kijk altijd eerst of ze echt stoppen.' },
    { k: 'x2', t: 'mm', v: 'Wie moeten jou laten oversteken op een zebrapad?', o: ['Auto\'s', 'Fietsers', 'Brommers', 'Een tram'], a: [0, 1, 2], u: 'Auto\'s, fietsers en brommers moeten stoppen. Een tram hoeft dat niet: die kan niet snel stoppen. Pas dus extra op bij trams.' },
    { k: 'x3', t: 'in', v: 'Welke kleur heeft het voetgangerslicht als je mag oversteken?', a: ['groen'], getal: false, u: 'Bij groen mag je oversteken. Kijk ook dan eerst of afslaande auto\'s jou laten gaan.' },
  ],
  '1S1': [
    { k: 'x1', t: 'wn', v: 'Reflectoren lichten overdag in de zon het beste op.', a: false, u: 'Reflectoren lichten op als er licht van een lamp op schijnt. Ze werken dus in het donker.' },
    { k: 'x2', t: 'mm', v: 'Wat helpt om in het donker gezien te worden?', o: ['Reflectoren', 'Lichte kleren', 'Een hesje met reflecterende strepen', 'Een zwarte jas'], a: [0, 1, 2], u: 'Licht en reflecterend valt op. Een zwarte jas zie je in het donker bijna niet.' },
    { k: 'x3', t: 'klik', v: 'Het is donker. Tik op de fietser die het slechtst te zien is.', wat: 'de fietser die je slecht ziet', beeld: { weg: { nacht: true, fietspad: true, wie: [{ l: 'A', soort: 'fiets', x: 110, baan: 'fietspad', licht: true }, { l: 'B', soort: 'fiets', x: 270, baan: 'fietspad' }] } }, a: 'B', u: 'B heeft geen licht aan. In het donker zien auto\'s hem bijna niet.' },
  ],
  '1S2': [
    { k: 'x1', t: 'wn', v: 'Op de achterbank hoef je geen gordel om.', a: false, u: 'Ook op de achterbank doe je altijd je gordel om, ook bij een kort ritje.' },
    { k: 'x2', t: 'in', v: 'Tot welke lengte zit je in de auto op een kinderzitje of zitverhoger?', sub: 'Tot … meter', eenheid: 'meter', a: ['1,35', '1.35'], u: 'Ben je kleiner dan 1,35 meter? Dan zit je op een kinderzitje of zitverhoger. Dan zit de gordel goed.' },
    { k: 'x3', t: 'volg', v: 'Je gaat met de auto naar school. Zet in de goede volgorde.', o: ['Instappen aan de kant van de stoep', 'Je gordel omdoen', 'Wachten tot de auto stilstaat bij school', 'Uitstappen aan de kant van de stoep'], u: 'De gordel gaat om voordat jullie wegrijden. Uitstappen doe je pas als de auto stilstaat, aan de kant van de stoep.' },
  ],
  '1F1': [
    { k: 'x1', t: 'mm', v: 'Wat moet er op je fiets zitten?', o: ['Een bel', 'Remmen die het goed doen', 'Een rode reflector achter', 'Een toeter'], a: [0, 1, 2], u: 'Een bel, goede remmen en reflectoren horen op elke fiets. Een toeter hoeft niet.' },
    { k: 'x2', t: 'in', v: 'Welke kleur heeft de lamp achter op je fiets?', a: ['rood'], getal: false, u: 'Achter zit een rode lamp. Voor zit een witte of gele lamp.' },
    { k: 'x3', t: 'wn', v: 'Op je trappers zitten gele reflectoren.', a: true, u: 'Gele reflectoren op de trappers zie je van voren en van achteren goed als je fietst.' },
  ],
  '1B1': [
    { k: 'x1', t: 'wn', v: 'Een rond blauw bord zegt wat je moet doen.', a: true, u: 'Rond en blauw: dat moet. Rond met een rode rand: dat mag niet.' },
    { k: 'x2', t: 'mm', v: 'Welke borden waarschuwen je? Kies ze allemaal.', o: ['bord:let-op-kinderen', 'bord:let-op-zebra', 'bord:fietspad', 'bord:verboden-fietsers'], a: [0, 1], u: 'Waarschuwingsborden zijn driehoekig met een rode rand.' },
    { k: 'x3', t: 'in', v: 'Welke vorm heeft een bord dat je waarschuwt?', a: ['driehoek', 'driehoekig', 'een driehoek', 'driehoeken'], getal: false, u: 'Een driehoek met een rode rand zegt: let op!' },
  ],
  // ---------- niveau 2 ----------
  '2F1': [
    { k: 'x1', t: 'wn', v: 'Als het rustig is, mag je met drie naast elkaar fietsen.', a: false, u: 'Met z\'n tweeën naast elkaar mag, als je niemand hindert. Met drie naast elkaar mag nooit.' },
    { k: 'x2', t: 'in', v: 'Met hoeveel mensen mag je hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Twee naast elkaar mag, als je anderen niet hindert.' },
    { k: 'x3', t: 'klik', v: 'Er is een fietspad. Tik op de fietser die op de goede plek fietst.', wat: 'de goede fietser', beeld: { weg: { fietspad: true, borden: [{ id: 'fietspad', x: 30 }], wie: [{ l: 'A', soort: 'fiets', x: 120, baan: 'fietspad' }, { l: 'B', soort: 'fiets', x: 230, baan: 'rechts', dy: 10 }, { l: 'C', soort: 'fiets', x: 330, baan: 'stoep' }] } }, a: 'A', u: 'Met het blauwe bord moet je op het fietspad fietsen. Op de rijbaan en de stoep hoor je niet.' },
  ],
  '2F2': [
    { k: 'x1', t: 'volg', v: 'Je gaat linksaf. Zet in de goede volgorde.', o: ['Achterom kijken', 'Je linkerhand uitsteken', 'Een stukje naar het midden van de weg gaan', 'Tegemoetkomend verkeer dat rechtdoor gaat laten gaan', 'Met twee handen aan het stuur afslaan'], u: 'Eerst kijken, dan je hand uit, voorsorteren, verkeer laten gaan en met twee handen afslaan.' },
    { k: 'x2', t: 'wn', v: 'Je houdt je hand uit terwijl je de bocht maakt.', a: false, u: 'Voordat je afslaat, pak je je stuur weer met twee handen. Dan heb je je fiets goed onder controle.' },
    { k: 'x3', t: 'mm', v: 'Wat doe je voordat je rechtsaf slaat?', o: ['Achterom kijken', 'Je rechterhand uitsteken', 'Je linkerhand uitsteken', 'Hard bellen'], a: [0, 1], u: 'Rechtsaf: je kijkt achterom en steekt je rechterhand uit.' },
  ],
  '2B1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag je hier hoogstens?', beeld: { bord: 'max30' }, eenheid: 'km per uur', a: ['30'], u: 'Het getal in een rond bord met een rode rand is de hoogste snelheid.' },
    { k: 'x2', t: 'wn', v: 'Een rond bord met een rode rand vertelt wat je moet doen.', a: false, u: 'Rond met een rode rand betekent: dat mag niet. Blauwe ronde borden zeggen wat moet.' },
    { k: 'x3', t: 'mm', v: 'Welke borden zeggen wat niet mag? Kies ze allemaal.', o: ['bord:verboden-fietsers', 'bord:inrijden-verboden', 'bord:fietspad', 'bord:rechtdoor'], a: [0, 1], u: 'Verbodsborden hebben rood. Blauwe ronde borden zijn gebodsborden: dat moet.' },
  ],
  '2B2': [
    { k: 'x1', t: 'volg', v: 'Het verkeerslicht springt van groen naar rood. Welke kleuren zie je na elkaar?', o: ['Groen', 'Oranje', 'Rood'], u: 'Na groen komt oranje (geel) en daarna rood.' },
    { k: 'x2', t: 'wn', v: 'Knippert het oranje licht? Dan gelden de gewone voorrangsregels.', a: true, u: 'Een knipperend oranje licht zegt: let extra op. Wie voorrang heeft, bepalen de borden en de gewone regels.' },
    { k: 'x3', t: 'klik', v: 'Tik op wie nu mag rijden.', wat: 'wie mag rijden', beeld: { kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' }, wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'w', naar: 'rd', kleur: '#E0322F' }] } }, a: 'B', u: 'B heeft groen licht. A heeft rood en wacht voor de streep.' },
  ],
  '2V1': [
    { k: 'x1', t: 'wn', v: 'Op een gelijkwaardig kruispunt gaat een fietser van rechts voor een auto.', a: true, u: 'Rechts gaat voor geldt voor iedereen: ook een fietser van rechts gaat voor.' },
    { k: 'x2', t: 'in', v: 'Op een kruispunt zonder borden, haaientanden of lichten gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
  ],
  '2V2': [
    { k: 'x1', t: 'wn', v: 'De punten van de haaientanden wijzen naar wie voorrang moet geven.', a: true, u: 'Wijzen de punten naar jou? Dan moet jij voorrang geven.' },
    { k: 'x2', t: 'mm', v: 'Waaraan zie je dat jij voorrang moet geven?', o: ['Haaientanden voor je op de weg', 'Een bord met een omgekeerde driehoek', 'Een stopbord', 'Een blauw bord met een fiets'], a: [0, 1, 2], u: 'Haaientanden, het bord met de omgekeerde driehoek en het stopbord betekenen allemaal: voorrang geven.' },
  ],
  '2S1': [
    { k: 'x1', t: 'wn', v: 'Als je met de klas fietst, let alleen de begeleider op het verkeer.', a: false, u: 'De begeleider zegt wat de groep doet, maar je let ook zelf op het verkeer.' },
    { k: 'x2', t: 'mm', v: 'Wat doe je als je met de klas fietst?', o: ['Twee naast elkaar fietsen', 'Afstand houden van de fiets voor je', 'Luisteren naar de begeleider', 'Met z\'n drieën naast elkaar fietsen'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Drie naast elkaar mag niet.' },
  ],
  // ---------- niveau 3 ----------
  '3B1': [
    { k: 'x1', t: 'wn', v: 'Bij een stopbord mag je doorrijden als er niemand aankomt.', a: false, u: 'Bij een stopbord moet je altijd helemaal stilstaan, ook als er niemand aankomt.' },
    { k: 'x2', t: 'mm', v: 'Welke borden geven informatie? Kies ze allemaal.', o: ['bord:doodlopend', 'bord:bushalte', 'bord:stop', 'bord:inhaalverbod'], a: [0, 1], u: 'Blauwe rechthoekige borden geven informatie, zoals een doodlopende weg of een bushalte.' },
    { k: 'x3', t: 'in', v: 'Je ziet een bord met een omgekeerde driehoek. Je moet voorrang …', a: ['geven', 'verlenen'], getal: false, u: 'Het bord met de omgekeerde driehoek betekent: voorrang geven (verlenen).' },
  ],
  '3V1': [
    { k: 'x1', t: 'wn', v: 'Komen twee auto\'s recht tegenover elkaar, dan gaat linksaf voor rechtdoor.', a: false, u: 'Het is andersom: rechtdoor gaat voor linksaf.' },
  ],
  '3V2': [
    { k: 'x1', t: 'wn', v: 'Kom je uit een uitrit, dan laat je ook verkeer van links voorgaan.', a: true, u: 'Uit een uitrit laat je iedereen voorgaan, van links en van rechts.' },
    { k: 'x2', t: 'mm', v: 'Wie laat je altijd voorgaan?', o: ['Een ambulance met zwaailicht en sirene', 'Een brandweerauto met zwaailicht en sirene', 'Een politieauto met zwaailicht en sirene', 'Een vuilniswagen'], a: [0, 1, 2], u: 'Hulpdiensten met blauw zwaailicht en sirene gaan altijd voor.' },
  ],
  '3S1': [
    { k: 'x1', t: 'klik', v: 'Tik op de fietser die in de dode hoek staat.', wat: 'de fietser in de dode hoek', beeld: WEG_DODEHOEK, a: 'A', u: 'A staat rechts naast de cabine: daar kan de chauffeur hem niet zien. B blijft er netjes achter.' },
    { k: 'x2', t: 'wn', v: 'Kun jij de chauffeur niet zien in zijn spiegel? Dan ziet hij jou ook niet.', a: true, u: 'Zie je zijn gezicht niet in de spiegel, dan sta je in de dode hoek.' },
    { k: 'x3', t: 'mm', v: 'Waar is het gevaarlijk om te staan bij een vrachtwagen?', o: ['Rechts naast de vrachtwagen', 'Vlak voor de vrachtwagen', 'Ruim achter de vrachtwagen', 'Aan de overkant van de straat'], a: [0, 1], u: 'Rechts naast en vlak voor de vrachtwagen is de dode hoek het grootst.' },
  ],
  '3S2': [
    { k: 'x1', t: 'volg', v: 'Wat bepaalt wie er mag? Zet van belangrijkst naar minst belangrijk.', o: ['De verkeersregelaar', 'De verkeerslichten', 'De borden', 'De gewone verkeersregels'], u: 'Een verkeersregelaar gaat boven alles. Daarna de lichten, dan de borden en dan de gewone regels.' },
    { k: 'x2', t: 'wn', v: 'Naar de verkeersbrigadier bij school hoef je niet te luisteren.', a: false, u: 'De verkeersbrigadier helpt je veilig oversteken. Naar hem of haar luister je.' },
  ],
  '3F1': [
    { k: 'x1', t: 'wn', v: 'Inhalen doe je aan de rechterkant.', a: false, u: 'Inhalen doe je links.' },
    { k: 'x2', t: 'mm', v: 'Wanneer haal je NIET in?', o: ['Vlak voor een kruispunt', 'Vlak voor een oversteekplaats', 'Als je niet ver genoeg vooruit kunt kijken', 'Op een recht, rustig fietspad'], a: [0, 1, 2], u: 'Op een recht, rustig fietspad kan inhalen veilig. Bij kruispunten, oversteekplaatsen en slecht zicht niet.' },
    { k: 'x3', t: 'volg', v: 'Je haalt een fietser in. Zet in de goede volgorde.', o: ['Achterom kijken', 'Richting aangeven', 'Links inhalen met ruimte', 'Weer rechts gaan fietsen'], u: 'Kijk eerst, geef je richting aan, haal links in met ruimte en ga daarna weer rechts fietsen.' },
  ],
  '3L1': [
    { k: 'x1', t: 'wn', v: 'Je stapt uit de bus. Je steekt meteen voor de bus langs over.', a: false, u: 'Wacht tot de bus weg is. Dan kun je de weg goed zien en zien anderen jou.' },
    { k: 'x2', t: 'volg', v: 'Je stapt uit de bus en moet oversteken. Zet in de goede volgorde.', o: ['Uitstappen', 'Wachten tot de bus weg is', 'Kijken naar links, rechts en weer links', 'Oversteken'], u: 'Eerst wacht je tot de bus weg is. Dan kijk je goed en steek je over.' },
  ],
  // ---------- niveau 4 ----------
  '4F1': [
    { k: 'x1', t: 'wn', v: 'De snelste route naar school is altijd de veiligste.', a: false, u: 'Een iets langere route over fietspaden en rustige wegen is vaak veiliger.' },
    { k: 'x2', t: 'mm', v: 'Wat maakt een schoolroute veiliger?', o: ['Fietspaden', 'Kruispunten met verkeerslichten', 'Rustige wegen', 'Zo kort mogelijk, ook door drukke straten'], a: [0, 1, 2], u: 'Fietspaden, lichten en rustige wegen maken je route veiliger.' },
    { k: 'x3', t: 'volg', v: 'Je bereidt je nieuwe schoolroute voor. Zet in de goede volgorde.', o: ['De route uitzoeken op de kaart', 'De route samen met je ouder fietsen', 'De lastige punten bespreken', 'Op de eerste schooldag op tijd weggaan'], u: 'Uitzoeken, oefenen, bespreken. En op tijd weg, want wie haast heeft, neemt meer risico.' },
  ],
  '4F2': [
    { k: 'x1', t: 'wn', v: 'Je fietslampen mogen knipperen.', a: false, u: 'Fietslampen mogen niet knipperen.' },
    { k: 'x2', t: 'mm', v: 'Waar kun je bij regen makkelijk uitglijden?', o: ['Natte bladeren', 'Tramrails', 'Witte strepen', 'Een stoeprand die je recht oprijdt'], a: [0, 1, 2], u: 'Natte bladeren, tramrails en witte strepen zijn glad. Rem eerder en rustiger.' },
  ],
  '4S1': [
    { k: 'x1', t: 'wn', v: 'Tijdens het fietsen je telefoon vasthouden is verboden.', a: true, u: 'Een telefoon vasthouden op de fiets is verboden. Je krijgt er een boete voor.' },
    { k: 'x2', t: 'mm', v: 'Je wilt een appje lezen. Wat is veilig?', o: ['Stoppen op een veilige plek', 'Wachten tot je er bent', 'Lezen terwijl je fietst', 'Snel lezen als het licht groen is'], a: [0, 1], u: 'Stop op een veilige plek of wacht tot je er bent.' },
  ],
  '4S2': [
    { k: 'x1', t: 'volg', v: 'Je gaat met de bus. Zet in de goede volgorde.', o: ['Op tijd bij de halte zijn', 'Wachten op een veilige afstand', 'Mensen eerst laten uitstappen', 'Instappen en inchecken'], u: 'Op tijd zijn, veilig wachten, eerst uitstappen laten en dan instappen.' },
    { k: 'x2', t: 'wn', v: 'Op het perron mag je over de lijn staan, zolang de trein er nog niet is.', a: false, u: 'Je blijft altijd achter de lijn. Een trein komt snel en zuigt lucht mee.' },
  ],
  '4S3': [
    { k: 'x1', t: 'wn', v: 'Een vrachtwagen die rechtsaf gaat, komt soms eerst een stukje naar links.', a: true, u: 'Hij maakt een grote bocht. Blijf achter hem en ga er niet rechts naast staan.' },
    { k: 'x2', t: 'mm', v: 'Wat heeft een vrachtwagen?', o: ['Een lange remweg', 'Een grote dode hoek', 'Een grote bocht bij afslaan', 'Een korte remweg'], a: [0, 1, 2], u: 'Een vrachtwagen is zwaar en lang: lange remweg, grote dode hoek en een grote bocht.' },
  ],
  '4V1': [
    { k: 'x1', t: 'wn', v: 'Twijfel je of iemand je voorrang geeft? Dan rijd je toch door, want jij hebt voorrang.', a: false, u: 'Twijfel je, ga dan niet. Voorrang heb je niet als de ander hem niet geeft.' },
  ],
  // ---------- niveau 5 ----------
  '5F1': [
    { k: 'x1', t: 'in', v: 'Tot welke snelheid helpt de motor van een e-bike je trappen?', eenheid: 'km per uur', a: ['25'], u: 'Een e-bike helpt tot 25 km per uur. Voor de wet is het dan een gewone fiets.' },
    { k: 'x2', t: 'in', v: 'Hoe oud moet je zijn om op een speedpedelec te rijden?', eenheid: 'jaar', a: ['16'], u: 'Een speedpedelec is een bromfiets: je moet 16 zijn en een rijbewijs AM hebben.' },
    { k: 'x3', t: 'mm', v: 'Wat heb je nodig voor een speedpedelec?', o: ['Rijbewijs AM', 'Een helm', 'Een geel kenteken', 'Rijbewijs B'], a: [0, 1, 2], u: 'Rijbewijs AM, een helm en een geel kenteken. Een autorijbewijs (B) is niet nodig.' },
    { k: 'x4', t: 'wn', v: 'Een fatbike met gashendel, waarmee je zonder trappen kunt rijden, is voor de wet een gewone fiets.', a: false, u: 'Rijdt hij zonder trappen, dan is het een brommer. Zonder kenteken en rijbewijs mag je er niet mee de weg op.' },
  ],
  '5S1': [
    { k: 'x1', t: 'wn', v: 'In een groep neem je sneller risico\'s dan alleen.', a: true, u: 'Groepsdruk is sterk. Weet dat van jezelf, dan kun je er beter mee omgaan.' },
    { k: 'x2', t: 'mm', v: 'Je vrienden willen met z\'n vieren naast elkaar fietsen. Wat kun je doen?', o: ['Zeggen dat je achter ze gaat fietsen', 'Voorstellen om twee aan twee te fietsen', 'Gewoon meedoen, iedereen doet het', 'Op de stoep gaan fietsen'], a: [0, 1], u: 'Je eigen keuze maken mag altijd. Twee aan twee is veilig en mag.' },
  ],
  '5S2': [
    { k: 'x1', t: 'in', v: 'Hoeveel promille alcohol mag je hoogstens in je bloed hebben op de fiets?', eenheid: 'promille', a: ['0,5', '0.5'], u: 'Op de fiets is de grens 0,5 promille. Maar ook minder maakt je al trager.' },
    { k: 'x2', t: 'in', v: 'Vanaf welke leeftijd mag je alcohol kopen?', eenheid: 'jaar', a: ['18'], u: 'Onder de 18 mag je geen alcohol kopen.' },
    { k: 'x3', t: 'wn', v: 'Na het gebruik van drugs mag je gewoon fietsen. Het verbod geldt alleen voor auto\'s.', a: false, u: 'Met drugs mag je helemaal niet aan het verkeer deelnemen als bestuurder. Ook niet op de fiets.' },
  ],
  '5S3': [
    { k: 'x1', t: 'volg', v: 'Je ziet een ongeluk met een gewonde. Zet in de goede volgorde.', o: ['Zorg dat je zelf veilig bent', 'Bel 112', 'Stel de gewonde gerust en houd hem warm', 'Wissel namen en adressen uit'], u: 'Eerst je eigen veiligheid, dan hulp inschakelen, dan helpen. Gegevens uitwisselen komt later.' },
    { k: 'x2', t: 'in', v: 'Welk nummer bel je bij een ongeluk met gewonden?', a: ['112'], u: '112 is het alarmnummer voor ambulance, brandweer en politie.' },
    { k: 'x3', t: 'mm', v: 'Wat doe je bij een gewonde?', o: ['Geruststellen', 'Warm houden', 'Niet onnodig verplaatsen', 'Snel overeind trekken'], a: [0, 1, 2], u: 'Geruststellen, warm houden en niet verplaatsen als het niet nodig is.' },
  ],
  '5S4': [
    { k: 'x1', t: 'mm', v: 'Wie zijn kwetsbaar in het verkeer?', o: ['Voetgangers', 'Fietsers', 'Ouderen en kinderen', 'Vrachtwagenchauffeurs'], a: [0, 1, 2], u: 'Wie geen kooi om zich heen heeft of minder snel reageert, raakt bij een botsing het snelst gewond.' },
    { k: 'x2', t: 'wn', v: 'Verkeersregels zijn afspraken, zodat je weet wat de ander gaat doen.', a: true, u: 'Doordat iedereen dezelfde regels kent, weet je wat je van de ander kunt verwachten.' },
  ],
  '5B1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een auto meestal binnen de bebouwde kom?', eenheid: 'km per uur', a: ['50'], u: 'Meestal 50, maar steeds vaker 30. Dat staat dan op een bord.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een auto meestal buiten de bebouwde kom?', eenheid: 'km per uur', a: ['80'], u: 'Buiten de bebouwde kom is het meestal 80 km per uur.' },
    { k: 'x3', t: 'mm', v: 'Waar mogen fietsers en brommers NIET komen?', o: ['bord:autoweg', 'bord:autosnelweg', 'bord:erf', 'bord:max30'], a: [0, 1], u: 'Op een autoweg en een autosnelweg mogen geen fietsers en brommers.' },
    { k: 'x4', t: 'volg', v: 'Zet van langzaam naar snel: hoe hard mag een auto hier meestal?', o: ['Woonerf', 'Zone 30', 'Binnen de bebouwde kom', 'Buiten de bebouwde kom', 'Autosnelweg'], u: 'Woonerf: stapvoets. Dan 30, 50, 80 en op de autosnelweg het hardst.' },
  ],
  // ---------- niveau 6 ----------
  '6M1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een snorfiets hoogstens?', eenheid: 'km per uur', a: ['25'], u: 'Een snorfiets (blauw kenteken) mag maximaal 25 km per uur.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een bromfiets hoogstens?', eenheid: 'km per uur', a: ['45'], u: 'Een bromfiets (geel kenteken) mag maximaal 45 km per uur.' },
    { k: 'x3', t: 'in', v: 'Vanaf welke leeftijd mag je het theorie-examen AM doen?', eenheid: 'jaar', a: ['15,5', '15.5', '15 en een half', 'vijftien en een half'], u: 'Theorie mag vanaf 15,5 jaar, rijden vanaf 16 jaar.' },
    { k: 'x4', t: 'mm', v: 'Wat is verplicht voor een snorfiets?', o: ['Rijbewijs AM', 'Een helm', 'Een WA-verzekering', 'Een geel kenteken'], a: [0, 1, 2], u: 'Rijbewijs AM, een helm (sinds 2023) en een verzekering. Een snorfiets heeft een blauw kenteken.' },
  ],
  '6M2': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een bromfiets binnen de bebouwde kom op het fiets- en bromfietspad?', eenheid: 'km per uur', a: ['30'], u: 'Binnen de bebouwde kom: 30 op het fiets- en bromfietspad, 45 op de rijbaan.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een bromfiets buiten de bebouwde kom op het fiets- en bromfietspad?', eenheid: 'km per uur', a: ['40'], u: 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40.' },
    { k: 'x3', t: 'klik', v: 'Binnen de bebouwde kom. Er staat een bord voor een fietspad. Tik op de bromfiets (geel kenteken) die op de goede plek rijdt.', wat: 'de goede bromfiets', beeld: { weg: { fietspad: true, bebouwd: true, borden: [{ id: 'fietspad', x: 30 }], wie: [{ l: 'A', soort: 'brommer', x: 150, baan: 'rechts' }, { l: 'B', soort: 'brommer', x: 280, baan: 'fietspad' }] } }, a: 'A', u: 'Op een fietspad met alleen een fiets op het bord mag een bromfiets niet. Hij rijdt op de rijbaan.' },
  ],
  '6V1': [
    { k: 'x1', t: 'wn', v: 'Ga je afslaan, dan laat je fietsers die rechtdoor gaan op het fietspad naast de weg voorgaan.', a: true, u: 'Wie rechtdoor gaat op een fietspad naast de weg, gaat voor op wie afslaat.' },
    { k: 'x2', t: 'mm', v: 'Welke zijn bijzondere bewegingen?', o: ['Keren', 'Achteruitrijden', 'Wegrijden van een parkeerplaats', 'Rechtdoor rijden op een kruispunt'], a: [0, 1, 2], u: 'Bij een bijzondere beweging laat je al het andere verkeer eerst gaan.' },
  ],
  '6B1': [
    { k: 'x1', t: 'wn', v: 'Over een doorgetrokken streep mag je heen als het veilig is.', a: false, u: 'Een doorgetrokken streep mag je nooit over. Een onderbroken streep wel, als het veilig is.' },
    { k: 'x2', t: 'mm', v: 'Bij welke borden moet je voorrang verlenen?', o: ['bord:voorrang-geven', 'bord:stop', 'bord:voorrangsweg', 'bord:einde-voorrangsweg'], a: [0, 1], u: 'De omgekeerde driehoek en het stopbord: voorrang verlenen. Bij het stopbord ook stilstaan.' },
  ],
  '6M3': [
    { k: 'x1', t: 'in', v: 'Hoeveel seconden afstand houd je minstens tot je voorganger?', eenheid: 'seconden', a: ['2', 'twee'], u: 'Minstens twee seconden, en bij regen meer.' },
    { k: 'x2', t: 'in', v: 'Je rijdt twee keer zo hard. Hoeveel keer zo lang is je remweg ongeveer?', eenheid: 'keer', a: ['4', 'vier'], u: 'Twee keer zo hard is ongeveer vier keer zo\'n lange remweg.' },
    { k: 'x3', t: 'volg', v: 'Je ziet een kind bij een bal langs de weg. Zet in de goede volgorde.', o: ['Je ziet mogelijk gevaar', 'Je laat je gas los', 'Het kind loopt de weg op', 'Je remt'], u: 'Mogelijk gevaar: gas los. Wordt het gevaar echt: remmen.' },
    { k: 'x4', t: 'wn', v: 'Rijd je twee keer zo hard, dan is je remweg ongeveer twee keer zo lang.', a: false, u: 'De remweg wordt ongeveer vier keer zo lang.' },
  ],
  '6S1': [
    { k: 'x1', t: 'in', v: 'Hoeveel promille alcohol mag een beginnende bestuurder hoogstens in zijn bloed hebben?', eenheid: 'promille', a: ['0,2', '0.2'], u: 'De eerste vijf jaar na je rijbewijs is de grens 0,2 promille.' },
    { k: 'x2', t: 'wn', v: 'Een opgevoerde snorfiets mag, als je er maar niet harder dan 25 mee rijdt.', a: false, u: 'Opvoeren is verboden. Je kenteken klopt dan niet meer en je bent niet goed verzekerd.' },
    { k: 'x3', t: 'mm', v: 'Wat moet je brommer hebben om iemand achterop mee te nemen?', o: ['Een zitplaats voor de passagier', 'Voetsteunen', 'Een extra spiegel', 'Een tweede kenteken'], a: [0, 1], u: 'Iemand achterop mag alleen met een zitplaats en voetsteunen.' },
  ],
};

/* ===== Extra vragen voor lessen die nog dun waren (verbeterronde 4, 11-12-2026) =====
   Doel: elke les minstens 12 vragen, met afwisselende vormen. Zelfde opbouw als VARIA (zie inhoud-varia.js).
   Meerkeuze: het goede antwoord staat eerst (de app schudt) en is niet het langste. */
const EXTRA = {
  // ---------- niveau 1: groep 3 en 4 ----------
  '1L1': [
    { k: 'y1', t: 'wn', v: 'Op de stoep ben je veiliger dan op de straat.', a: true, u: 'De stoep ligt hoger en is voor voetgangers. Auto\'s rijden daar niet.' },
    { k: 'y2', t: 'in', v: 'Je loopt op de stoep. Voor wie is de stoep?', sub: 'Typ één woord.', a: ['voetgangers', 'voetganger', 'lopers', 'mensen die lopen'], getal: false, u: 'De stoep is voor voetgangers: mensen die lopen.' },
    { k: 'y3', t: 'mk', v: 'Een auto rijdt een uitrit uit, over de stoep. Wat doe je?', o: ['Wachten tot hij weg is', 'Snel langs de voorkant lopen', 'Zwaaien en doorlopen'], a: 0, u: 'Een bestuurder die achteruit of uit een uitrit rijdt, ziet jou soms niet. Wacht even.' },
  ],
  '1L3': [
    { k: 'y1', t: 'volg', v: 'Je steekt over bij een zebrapad. Zet in de goede volgorde.', o: ['Stoppen bij de stoeprand', 'Kijken of de auto\'s stoppen', 'Oversteken en blijven kijken'], u: 'Eerst stoppen. Dan kijken of de auto\'s echt stoppen. Pas dan steek je over.' },
    { k: 'y2', t: 'wn', v: 'Het voetgangerslicht springt op rood als je halverwege bent. Dan loop je rustig door.', a: true, u: 'Ben je al op weg? Loop dan rustig door naar de overkant. Ga niet terug en ga niet rennen.' },
    { k: 'y3', t: 'mk', v: 'Bij het voetgangerslicht zit een knop. Waarvoor is die?', o: ['Zodat het licht weet dat je er bent', 'Zodat de auto\'s harder gaan', 'Zodat het licht altijd groen blijft'], a: 0, u: 'Met de knop laat je weten dat je wilt oversteken. Wacht daarna op groen.' },
  ],
  '1L2': [
    { k: 'y1', t: 'mm', v: 'Waar steek je veilig over? Kies alles wat klopt.', o: ['Bij een zebrapad', 'Bij een voetgangerslicht', 'Op een plek waar je ver kunt kijken', 'Vlak na een bocht'], a: [0, 1, 2], u: 'Een zebrapad, een voetgangerslicht of een plek waar je ver kijkt. Na een bocht zien auto\'s je te laat.' },
  ],
  '1F1': [
    { k: 'y1', t: 'wn', v: 'Een fiets zonder bel mag gewoon op de weg.', a: false, u: 'Een fiets moet een bel hebben die je goed hoort.' },
    { k: 'y2', t: 'mm', v: 'Wat controleer je voor je gaat fietsen? Kies alles wat klopt.', o: ['Je remmen', 'Je lampen', 'Je banden', 'De kleur van je fiets'], a: [0, 1, 2], u: 'Remmen, lampen en banden moeten in orde zijn. De kleur maakt niet uit.' },
  ],
  '1S1': [
    { k: 'y1', t: 'in', v: 'Het is donker. Wat draag je, zodat auto\'s je goed zien?', sub: 'Typ één woord.', a: ['reflectoren', 'reflector', 'reflectie', 'hesje', 'een hesje', 'lichte kleren', 'licht'], getal: false, u: 'Reflectoren, lichte kleren of een hesje met strepen. Dan zien bestuurders je op tijd.' },
    { k: 'y2', t: 'wn', v: 'Als jij een auto ziet, ziet de bestuurder jou ook altijd.', a: false, u: 'Jij ziet de grote auto wel, maar een bestuurder kan jou missen. Kijk of hij je echt ziet.' },
    { k: 'y3', t: 'mm', v: 'Wanneer zien bestuurders jou slecht? Kies alles wat klopt.', o: ['In het donker', 'In de mist', 'Als je tussen auto\'s staat', 'Op een zonnige, lege stoep'], a: [0, 1, 2], u: 'In het donker, in mist en tussen geparkeerde auto\'s ben je slecht te zien.' },
    { k: 'y4', t: 'mk', v: 'Je bent klein en staat achter een busje. Kan de bestuurder je zien?', o: ['Nee, het busje staat ervoor', 'Ja, bestuurders zitten hoog', 'Ja, als je stilstaat'], a: 0, u: 'Achter een busje of auto ben je onzichtbaar. Ga op een plek staan waar je ver kunt kijken.' },
  ],
  '1S2': [
    { k: 'y1', t: 'wn', v: 'Je stapt uit de auto aan de kant van de stoep.', a: true, u: 'Aan de kant van de stoep stap je veilig uit. Aan de andere kant rijden auto\'s en fietsers langs.' },
    { k: 'y2', t: 'mk', v: 'Hoe zit de gordel goed?', o: ['Over je schouder en heup', 'Onder je arm en over je buik', 'Over je nek en je buik'], a: 0, u: 'De gordel loopt over je schouder en laag over je heup. Niet langs je nek.' },
    { k: 'y3', t: 'wn', v: 'In de bus houd je je vast als je staat.', a: true, u: 'Een bus kan hard remmen of een bocht maken. Houd je dus goed vast.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je in de auto? Kies alles wat klopt.', o: ['Je gordel om', 'Rustig blijven zitten', 'Niet aan de bestuurder trekken', 'Je hoofd uit het raam'], a: [0, 1, 2], u: 'Met je gordel om en rustig zitten ben je veilig. De bestuurder moet goed kunnen opletten.' },
  ],
  // ---------- niveau 2: groep 5 en 6 ----------
  '2F1': [
    { k: 'y1', t: 'mk', v: 'Je ziet een rond blauw bord met een witte fiets. Wat betekent het?', o: ['Je moet hier fietsen', 'Hier mag je niet fietsen', 'Pas op: fietsers steken over'], a: 0, u: 'Een rond blauw bord is een gebod. Met een fiets erop: dit fietspad moet je gebruiken.', beeld: { bord: 'fietspad' } },
    { k: 'y2', t: 'wn', v: 'Op een fietsstrook (een strook op de rijbaan) mag je fietsen.', a: true, u: 'Een fietsstrook is een deel van de rijbaan voor fietsers. Daar fiets je, aan de rechterkant.' },
    { k: 'y3', t: 'mm', v: 'Waar fiets je NIET? Kies alles wat klopt.', o: ['Op de stoep', 'Op een voetpad', 'Midden op de rijbaan', 'Op het fietspad'], a: [0, 1, 2], u: 'De stoep en het voetpad zijn voor voetgangers. Op de rijbaan fiets je rechts, niet in het midden.' },
  ],
  '2F2': [
    { k: 'y1', t: 'in', v: 'Je gaat linksaf. Welke hand steek je uit?', sub: 'Typ links of rechts.', a: ['links', 'linker', 'linkerhand', 'je linkerhand'], getal: false, u: 'Linksaf: je steekt je linkerhand uit, op tijd voor de bocht.' },
    { k: 'y2', t: 'wn', v: 'Je kijkt achterom voordat je afslaat.', a: true, u: 'Achterom kijken laat zien of er iemand vlak achter je fietst. Dan pas sla je af.' },
    { k: 'y3', t: 'mk', v: 'Wanneer steek je je hand uit?', o: ['Op tijd, voor de bocht', 'Pas in de bocht zelf', 'Als je al bent afgeslagen'], a: 0, u: 'Steek je hand op tijd uit. Dan weet iedereen wat je gaat doen voordat je het doet.' },
  ],
  '2S1': [
    { k: 'y1', t: 'wn', v: 'In een groep let je alleen op de fietser voor je.', a: false, u: 'Je let op de fietser voor je, maar ook op het verkeer om je heen.' },
    { k: 'y2', t: 'mm', v: 'Wat doe je als je met de klas fietst? Kies alles wat klopt.', o: ['Hooguit twee naast elkaar', 'Afstand houden', 'Luisteren naar de begeleider', 'Inhalen in de bocht'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Inhalen in een bocht is gevaarlijk.' },
    { k: 'y3', t: 'in', v: 'Met hoeveel mensen mag je in een groep hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Ook in een groep: hooguit twee naast elkaar.' },
    { k: 'y4', t: 'volg', v: 'De groep steekt een drukke weg over. Zet in de goede volgorde.', o: ['Iedereen stopt aan de kant', 'De begeleider kijkt of het veilig is', 'De groep steekt samen over'], u: 'Eerst stoppen, dan kijkt de begeleider. Pas als het veilig is, steekt de hele groep over.' },
    { k: 'y5', t: 'mk', v: 'Je ketting loopt eraf tijdens de fietstocht. Wat doe je?', o: ['Arm opsteken, aan de kant stoppen', 'Meteen stoppen, precies waar je bent', 'Doortrappen tot de hele groep stopt'], a: 0, u: 'Laat zien dat je stopt en ga aan de kant. Zo rijdt niemand tegen je aan.' },
    { k: 'y6', t: 'wn', v: 'Een fluohesje helpt de groep om goed op te vallen.', a: true, u: 'Een fel hesje valt overdag goed op. Met reflecterende strepen ook in het donker.' },
  ],
  // ---------- niveau 3: groep 7 ----------
  '3S2': [
    { k: 'y1', t: 'volg', v: 'Wat gaat voor? Zet van belangrijkst naar minst belangrijk.', o: ['Een verkeersregelaar of agent', 'Verkeerslichten', 'Verkeersborden', 'De gewone regels'], u: 'Eerst de agent of verkeersregelaar, dan de lichten, dan de borden en dan de gewone regels.' },
    { k: 'y2', t: 'wn', v: 'Een agent steekt zijn hand op terwijl jij groen hebt. Dan stop je.', a: true, u: 'De aanwijzing van een agent gaat voor het verkeerslicht.' },
    { k: 'y3', t: 'mk', v: 'De lichten zijn uit. Er liggen haaientanden voor jou. Wat geldt?', o: ['De haaientanden', 'Rechts gaat voor', 'Wie het eerst is'], a: 0, u: 'Werken de lichten niet? Dan kijk je naar de borden en haaientanden.' },
    { k: 'y4', t: 'in', v: 'Wie gaat voor op een kruispunt zonder borden, lichten of agent? Verkeer van …', sub: 'Typ links of rechts.', a: ['rechts'], getal: false, u: 'Zonder borden, lichten of agent geldt: rechts gaat voor.' },
    { k: 'y5', t: 'mm', v: 'Wie mag jou in het verkeer aanwijzingen geven? Kies alles wat klopt.', o: ['Een politieagent', 'Een verkeersregelaar', 'Een klaar-over bij school', 'Een voorbijganger'], a: [0, 1, 2], u: 'Agenten, verkeersregelaars en klaar-overs mogen het verkeer regelen. Een voorbijganger niet.' },
  ],
  '3F1': [
    { k: 'y1', t: 'wn', v: 'Je haalt een fietser links in.', a: true, u: 'Inhalen doe je links. Kijk eerst achterom en laat het met je bel horen als het nodig is.' },
    { k: 'y2', t: 'volg', v: 'Je wilt een fietser inhalen. Zet in de goede volgorde.', o: ['Achterom kijken', 'Links langs de fietser gaan', 'Weer rechts gaan fietsen'], u: 'Eerst kijk je achterom. Dan haal je links in. Daarna ga je weer netjes rechts fietsen.' },
    { k: 'y3', t: 'mk', v: 'Je keert midden op de weg. Wie gaat voor?', o: ['Al het andere verkeer', 'Jij, want je was er eerst', 'Alleen verkeer van rechts'], a: 0, u: 'Keren is een bijzondere beweging. Dan laat je al het andere verkeer voorgaan.' },
  ],
  '3L1': [
    { k: 'y1', t: 'wn', v: 'Je stapt uit de auto. Je kijkt eerst of er een fietser aankomt.', a: true, u: 'Een fietser kan tegen een open deur rijden. Kijk dus eerst achterom voor je de deur opendoet.' },
    { k: 'y2', t: 'mk', v: 'Je loopt op een weg zonder stoep. Welke kant is het veiligst?', o: ['Links, verkeer komt naar je toe', 'Rechts, verkeer komt van achteren', 'Om en om, per stukje weg'], a: 0, u: 'Links lopen is het veiligst: dan zie je het verkeer dat dicht langs je komt.' },
    { k: 'y3', t: 'in', v: 'Je zit in de auto. Wat doe je altijd om, ook achterin?', sub: 'Typ één woord.', a: ['gordel', 'je gordel', 'de gordel', 'veiligheidsgordel'], getal: false, u: 'Je gordel. Ook achterin, en ook bij een kort ritje.' },
    { k: 'y4', t: 'mm', v: 'Je bent passagier in de auto. Wat helpt de bestuurder? Kies alles wat klopt.', o: ['Rustig zitten', 'Niet roepen of schoppen', 'Je gordel om', 'De muziek heel hard zetten'], a: [0, 1, 2], u: 'Een rustige passagier helpt de bestuurder op te letten. Harde muziek leidt af.' },
    { k: 'y5', t: 'wn', v: 'Een klaar-over helpt kinderen oversteken bij school.', a: true, u: 'Een klaar-over regelt het oversteken bij school. Wat hij aanwijst, doe je.' },
  ],
  // ---------- niveau 4: groep 8 ----------
  '4F1': [
    { k: 'y1', t: 'wn', v: 'Een rotonde met een fietspad eromheen is vaak veiliger dan een gewoon kruispunt.', a: true, u: 'Op een rotonde rijdt iedereen langzaam en in één richting. Daardoor gebeuren er minder ernstige ongelukken.' },
    { k: 'y2', t: 'mm', v: 'Welke plekken op je route zijn lastig? Kies alles wat klopt.', o: ['Een druk kruispunt', 'Een uitrit van een bedrijf', 'Een bushalte', 'Een rustig fietspad door het park'], a: [0, 1, 2], u: 'Bij kruispunten, uitritten en bushaltes kan veel tegelijk gebeuren. Daar let je extra op.' },
    { k: 'y3', t: 'mk', v: 'Hoe vaak fiets je de nieuwe route samen, voor school begint?', o: ['Een paar keer, ook in de spits', 'Eén keer, op een rustige zondag', 'Niet nodig, je hebt een kaart in je app'], a: 0, u: 'In de spits is het drukker dan op zondag. Fiets de route dus ook eens op een schoolochtend.' },
    { k: 'y4', t: 'in', v: 'Je vertrekt later. Wat neem je dan sneller? Risico\'s of tijd?', sub: 'Typ één woord.', a: ['risico\'s', 'risicos', 'risico'], getal: false, u: 'Met haast neem je sneller risico\'s. Ga dus op tijd weg.' },
  ],
  '4F2': [
    { k: 'y1', t: 'wn', v: 'Bij mist doe je je fietslampen aan, ook overdag.', a: true, u: 'Bij slecht zicht, zoals mist, moeten je lampen aan. Ook als het licht is.' },
    { k: 'y2', t: 'mm', v: 'Wat helpt als het glad is? Kies alles wat klopt.', o: ['Rustiger fietsen', 'Eerder remmen', 'Niet scherp sturen', 'Hard remmen met je voorrem'], a: [0, 1, 2], u: 'Rustig fietsen, vroeg remmen en zacht sturen. Hard remmen met je voorrem laat je onderuitgaan.' },
    { k: 'y3', t: 'in', v: 'Welke kleur heeft de lamp voor op je fiets?', sub: 'Typ wit of geel.', a: ['wit', 'geel', 'wit of geel'], getal: false, u: 'Voor: wit of geel. Achter: rood.' },
    { k: 'y4', t: 'mk', v: 'Het is donker en je lamp is kapot. Wat is verstandig?', o: ['Lopen met je fiets aan de hand', 'Fietsen, met reflectoren gaat het wel', 'Extra hard fietsen, dan ben je er snel'], a: 0, u: 'Zonder licht ben je in het donker slecht te zien. Loop met je fiets of regel een lampje.' },
  ],
  '4S1': [
    { k: 'y1', t: 'wn', v: 'Op de fiets mag je je telefoon in je hand houden als je belt.', a: false, u: 'Sinds 2019 mag je op de fiets geen telefoon vasthouden. In een houder mag wel.' },
    { k: 'y2', t: 'mm', v: 'Wat leidt je af op de fiets? Kies alles wat klopt.', o: ['Een berichtje lezen', 'Harde muziek in beide oren', 'Druk praten en omkijken', 'Op de weg letten'], a: [0, 1, 2], u: 'Een telefoon, harde muziek en druk praten halen je aandacht van de weg.' },
    { k: 'y3', t: 'mk', v: 'Je vriend zit op zijn telefoon terwijl jullie fietsen. Wat zeg je?', o: ['Doe dat straks, als je stilstaat', 'Laat mij ook even meekijken, leuk', 'Niets, het is zijn eigen keuze'], a: 0, u: 'Een vriend waarschuwen is goed vriendschap. Een berichtje kan wachten.' },
    { k: 'y4', t: 'in', v: 'Je fietst 18 km per uur: 5 meter per seconde. Je kijkt 3 seconden naar je telefoon. Hoeveel meter fiets je blind?', eenheid: 'meter', a: ['15'], getal: true, u: '3 seconden keer 5 meter is 15 meter. Zonder naar de weg te kijken.' },
    { k: 'y5', t: 'wn', v: 'Met één oortje in hoor je het verkeer beter dan met twee.', a: true, u: 'Met één oor vrij hoor je bellen, toeters en sirenes beter. Zet het geluid ook zachter.' },
  ],
  '4S2': [
    { k: 'y1', t: 'wn', v: 'Je mag over het spoor lopen als je geen trein ziet.', a: false, u: 'Over het spoor lopen is verboden en levensgevaarlijk. Een trein is stil en snel. Gebruik de overgang of tunnel.' },
    { k: 'y2', t: 'volg', v: 'Je reist met de bus. Zet in de goede volgorde.', o: ['Inchecken met je pas', 'Gaan zitten of je vasthouden', 'Op de knop drukken voor je halte', 'Uitchecken als je uitstapt'], u: 'Inchecken, zitten of vasthouden, op tijd op de knop drukken en uitchecken bij het uitstappen.' },
    { k: 'y3', t: 'mk', v: 'Je stapt uit de bus en wilt oversteken. Waar steek je over?', o: ['Als de bus is weggereden', 'Vlak voor de bus langs, hij staat stil', 'Vlak achter de bus langs, daar is ruimte'], a: 0, u: 'Wacht tot de bus weg is. Dan zie jij het verkeer en ziet het verkeer jou.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je bij een spoorwegovergang? Kies alles wat klopt.', o: ['Stoppen als de lichten knipperen', 'Wachten tot de bomen open zijn', 'Na een trein kijken of er een tweede komt', 'Snel onder de bomen door'], a: [0, 1, 2], u: 'Knipperen de lichten? Dan stop je. Ook als de bomen nog open zijn. Er kan ook een tweede trein komen.' },
    { k: 'y5', t: 'in', v: 'Hoe heet de lijn op het perron waarachter je wacht? De … lijn', sub: 'Typ de kleur.', a: ['witte', 'wit', 'gele', 'geel'], getal: false, u: 'Je wacht achter de lijn (vaak wit of geel), ver van de rand van het perron.' },
  ],
  '4S3': [
    { k: 'y1', t: 'wn', v: 'Een trekker rijdt langzaam. Toch kan inhalen gevaarlijk zijn, omdat hij zomaar linksaf kan slaan.', a: true, u: 'Een trekker slaat vaak af naar een weiland of erf. Kijk of hij knippert en haal pas in als je zeker weet wat hij doet.' },
    { k: 'y2', t: 'mm', v: 'Welke voertuigen hebben een dode hoek? Kies alles wat klopt.', o: ['Een vrachtwagen', 'Een bus', 'Een grote bestelbus', 'Een fiets'], a: [0, 1, 2], u: 'Alle grote voertuigen hebben een dode hoek. Een fietser kan gewoon om zich heen kijken.' },
    { k: 'y3', t: 'in', v: 'Een vrachtwagen slaat rechtsaf. Waar wacht je: voor, naast of achter de vrachtwagen?', a: ['achter', 'erachter', 'achter de vrachtwagen'], getal: false, u: 'Achter de vrachtwagen ben je uit de dode hoek en uit de bocht.' },
    { k: 'y4', t: 'mk', v: 'Een tram belt. Wat betekent dat?', o: ['Opzij, hij kan niet uitwijken', 'De tram gaat zo stoppen bij de halte', 'Je mag nu voor de tram langs'], a: 0, u: 'Een tram rijdt over rails en kan niet uitwijken. Hij remt ook slecht. Ga opzij.' },
  ],
  // ---------- niveau 5: klas 1 en 2 ----------
  '5F1': [
    { k: 'y1', t: 'wn', v: 'Voor een speedpedelec heb je een helm nodig.', a: true, u: 'Een speedpedelec is een bromfiets. Je hebt een helm, rijbewijs AM en een geel kenteken nodig.' },
    { k: 'y2', t: 'in', v: 'Tot welke snelheid helpt de motor van een gewone e-bike?', eenheid: 'km per uur', a: ['25'], getal: true, u: 'Tot 25 km per uur. Daarboven helpt de motor niet meer mee.' },
    { k: 'y3', t: 'mm', v: 'Een fatbike rijdt zonder trappen met een gashendel. Wat heb je dan nodig? Kies alles wat klopt.', o: ['Een kenteken', 'Rijbewijs AM', 'Een verzekering', 'Alleen een bel'], a: [0, 1, 2], u: 'Rijdt hij zonder trappen, dan is het een bromfiets. Dan heb je een kenteken, rijbewijs en verzekering nodig.' },
  ],
  '5S1': [
    { k: 'y1', t: 'wn', v: 'Vrienden kunnen je verleiden om sneller of gekker te fietsen.', a: true, u: 'In een groep durf je meer. Dat heet groepsdruk. Je mag altijd je eigen keuze maken.' },
    { k: 'y2', t: 'mk', v: 'Je vrienden gaan door rood. Jij twijfelt. Wat is slim?', o: ['Wachten, en ze straks inhalen', 'Snel achter ze aan', 'Alleen gaan als zij niets zeggen'], a: 0, u: 'Door rood fietsen is gevaarlijk, ook als anderen het doen. Je bent ze zo weer bij.' },
    { k: 'y3', t: 'mm', v: 'Hoe zeg je nee tegen groepsdruk? Kies alles wat klopt.', o: ['Gewoon zeggen dat je het niet doet', 'Een andere route of tijd kiezen', 'Een vriend zoeken die er ook zo over denkt', 'Meedoen, anders hoor je er niet bij'], a: [0, 1, 2], u: 'Nee zeggen mag. Vaak is er nog iemand die er net zo over denkt.' },
    { k: 'y4', t: 'wn', v: 'Brugklassers hebben vaker een fietsongeluk dan kinderen in groep 8.', a: true, u: 'De route is langer en drukker en je fietst vaker in een groep. Daardoor gebeurt er vaker iets.' },
    { k: 'y5', t: 'in', v: 'Met hoeveel mensen mag je hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Hooguit twee naast elkaar, en achter elkaar als je anderen hindert.' },
  ],
  '5S2': [
    { k: 'y1', t: 'wn', v: 'Na alcohol denk je vaak dat je nog goed kunt fietsen.', a: true, u: 'Alcohol maakt je overmoedig. Je denkt dat het goed gaat, maar je reageert trager.' },
    { k: 'y2', t: 'mm', v: 'Wat doet alcohol met je in het verkeer? Kies alles wat klopt.', o: ['Je reageert trager', 'Je ziet gevaar later', 'Je durft meer', 'Je wordt scherper'], a: [0, 1, 2], u: 'Je reageert trager, ziet gevaar later en neemt meer risico.' },
    { k: 'y3', t: 'mk', v: 'Je bent op een feest en iemand heeft gedronken. Hoe kom je veilig thuis?', o: ['Laten ophalen of samen lopen', 'Achterop bij die persoon, het is dichtbij', 'Zelf extra hard fietsen'], a: 0, u: 'Laat je ophalen of fiets samen met iemand die niets heeft gedronken.' },
    { k: 'y4', t: 'wn', v: 'Drugs en sommige medicijnen kunnen je rijgedrag ook slechter maken.', a: true, u: 'Niet alleen alcohol. Ook drugs en sommige medicijnen maken je trager of suf.' },
  ],
  '5S3': [
    { k: 'y1', t: 'wn', v: 'Na een klein ongeluk zonder gewonden en zonder gevaar bel je 112.', a: false, u: 'Niet waar. 112 is alleen voor spoed: gewonden, brand of gevaar. Zonder spoed bel je de politie op 0900-8844.' },
    { k: 'y2', t: 'mm', v: 'Wat vertel je als je 112 belt? Kies alles wat klopt.', o: ['Waar het ongeluk is', 'Wat er is gebeurd', 'Hoeveel gewonden er zijn', 'Hoe laat je thuis moet zijn'], a: [0, 1, 2], u: 'Zeg waar je bent, wat er is gebeurd en hoeveel mensen gewond zijn. Volg dan de vragen.' },
    { k: 'y3', t: 'wn', v: 'Een gewonde verplaats je alleen als het daar gevaarlijk is.', a: true, u: 'Verplaats een gewonde niet, tenzij hij daar gevaar loopt. Bijvoorbeeld midden op een drukke weg.' },
    { k: 'y4', t: 'mk', v: 'Iemand is gevallen en heeft pijn aan zijn been. Wat doe je eerst?', o: ['Kijken of het veilig is', 'Hem meteen laten opstaan', 'Snel verder fietsen'], a: 0, u: 'Eerst je eigen veiligheid en die van de gewonde. Daarna help je of bel je hulp.' },
  ],
  '5S4': [
    { k: 'y1', t: 'wn', v: 'Fietsers en voetgangers raken bij een botsing sneller gewond dan mensen in een auto.', a: true, u: 'Zij hebben geen kreukelzone. Daarom heten ze kwetsbare verkeersdeelnemers.' },
    { k: 'y2', t: 'mm', v: 'Hoe houd je rekening met anderen? Kies alles wat klopt.', o: ['Ruimte geven aan een oudere voetganger', 'Bellen als je iemand inhaalt', 'Rustig blijven bij een fout van een ander', 'Op de stoep fietsen als het druk is'], a: [0, 1, 2], u: 'Ruimte geven, laten horen dat je eraan komt en rustig blijven. Op de stoep fietsen mag niet.' },
    { k: 'y3', t: 'mk', v: 'Een kind steekt plotseling over. Jij hebt voorrang. Wat doe je?', o: ['Remmen, ook al heb je voorrang', 'Doorfietsen, jij hebt voorrang', 'Bellen en doorfietsen'], a: 0, u: 'Voorrang krijg je, je neemt het niet. Bij gevaar rem je altijd.' },
    { k: 'y4', t: 'in', v: 'Hoeveel verkeersdoden wil Nederland uiteindelijk per jaar?', a: ['0', 'nul', 'geen'], getal: false, u: 'Het doel is nul verkeersdoden. Iedereen helpt daaraan mee.' },
    { k: 'y5', t: 'wn', v: 'Als jij voorrang hebt, hoef je niet meer op te letten.', a: false, u: 'Je blijft altijd opletten. Een ander kan een fout maken.' },
  ],
  // ---------- niveau 6: brommer en scooter ----------
  '6M1': [
    { k: 'y1', t: 'wn', v: 'Een snorfiets heeft een blauw kenteken.', a: true, u: 'Snorfiets: blauw kenteken, hooguit 25 km per uur. Bromfiets: geel kenteken, hooguit 45 km per uur.' },
  ],
  '6M3': [
    { k: 'y1', t: 'mm', v: 'Waar zie je gevaar aankomen? Kies alles wat klopt.', o: ['Een bal rolt de straat op', 'Een kind loopt tussen auto\'s', 'Een bus zet zijn knipperlicht aan', 'Een lege, rechte weg'], a: [0, 1, 2], u: 'Een bal, een kind tussen auto\'s en een bus die wil wegrijden: daar kan zo iets gebeuren.' },
  ],
  '6S1': [
    { k: 'y1', t: 'wn', v: 'Voor een brommer of snorfiets moet je verzekerd zijn.', a: true, u: 'Elk motorvoertuig met een kenteken moet verzekerd zijn (WA). Zonder verzekering ben je strafbaar.' },
    { k: 'y2', t: 'mm', v: 'Wat heb je nodig om op een snorfiets te rijden? Kies alles wat klopt.', o: ['Rijbewijs AM', 'Een verzekering', 'Een helm', 'Een rijbewijs B'], a: [0, 1, 2], u: 'Rijbewijs AM, een verzekering en sinds 2023 ook een helm. Rijbewijs B is voor de auto.' },
    { k: 'y3', t: 'in', v: 'Vanaf welke leeftijd mag je op een brommer rijden?', eenheid: 'jaar', a: ['16'], getal: true, u: 'Vanaf 16 jaar, met rijbewijs AM.' },
    { k: 'y4', t: 'mk', v: 'Je veroorzaakt met je brommer schade aan een auto. Wie betaalt?', o: ['Jouw verzekering', 'De eigenaar van de auto', 'Niemand, het was een ongeluk'], a: 0, u: 'Je WA-verzekering betaalt de schade die jij bij een ander veroorzaakt.' },
  ],
};
for (const [ld, lijst] of Object.entries(EXTRA)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);

/* ===== Zie jij het gevaar? Gevaarherkenning (kwaliteitsslag stap 1, 12-12-2026) =====
   Groep 5 tot en met klas 2. Een tekening van bovenaf. Jij staat erin (oranje "jij"). Je tikt op de weggebruiker die
   voor jou gevaarlijk kan worden. Precies één goed antwoord; de rest doet niets geks.
   Gemaakt als vraagsoort 'klik' met gevaar: true. Elke vraag heeft een eigen hint (komt na de eerste fout bij oefenen).
   Bronnen: RVV 1990 (o.a. art. 15, 18 voorrang, art. 49 voetgangers op zebra, art. 50 bus bij halte), VVN-lesstof
   verkeersexamen, SWOV-factsheets dode hoek en afleiding. */
const GEVAAR = {
  // ---------- groep 5 en 6 ----------
  '2F1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst langs geparkeerde auto\'s.', hint: 'Kijk goed naar de deuren van de auto\'s.',
      beeld: { weg: { parkeren: true, wie: [{ soort: 'fiets', x: 60, baan: 'rechts', dy: 2, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 170, baan: 'parkeer', kleur: '#6544B8', deur: true }, { l: 'B', soort: 'auto', x: 280, baan: 'parkeer', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 350, baan: 'stoep', richting: 'o' }] } },
      a: 'A', u: 'Bij auto A gaat de deur open. Fiets niet vlak langs geparkeerde auto\'s. Houd zo\'n halve meter afstand.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst op het fietspad.', hint: 'Wat rolt er over de weg? En wie komt erachteraan?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'fiets', x: 50, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 150, baan: 'stoep', richting: 'o' }, { soort: 'bal', x: 248, baan: 'fietspad' }, { l: 'B', soort: 'voetganger', x: 268, baan: 'stoep', richting: 'n', kleur: '#E0322F' }, { l: 'C', soort: 'auto', x: 350, baan: 'rechts', kleur: '#2F6FB3' }] } },
      a: 'B', u: 'Er rolt een bal over het fietspad. Kind B rent er zo achteraan. Rem af en let goed op.' },
    { k: 'g3', v: 'Zie jij het gevaar? Jij fietst door een straat met huizen.', hint: 'Wie rijdt er achteruit?',
      beeld: { weg: { zijweg: [{ x: 220, kant: 'boven', uitrit: true }], wie: [{ soort: 'fiets', x: 70, baan: 'rechts', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'auto', x: 220, y: 10, richting: 'n', kleur: '#127F76', pijl: 'achter' }, { l: 'C', soort: 'fiets', x: 120, baan: 'links', richting: 'w' }] } },
      a: 'B', u: 'Auto B rijdt achteruit de uitrit uit. De bestuurder ziet jou slecht. Hij moet jou voor laten gaan, maar let zelf ook op.' },
    { k: 'g4', v: 'Zie jij het gevaar? Jij fietst op het fietspad.', hint: 'Kijk naar wat er naast het fietspad loopt.',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'fiets', x: 60, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 190, baan: 'stoep-boven', richting: 'o' }, { l: 'B', soort: 'hond', x: 235, baan: 'stoep', richting: 'n' }, { l: 'C', soort: 'fiets', x: 340, baan: 'fietspad', richting: 'o' }] } },
      a: 'B', u: 'Hond B loopt los en gaat zo het fietspad op. Rem af en bel als het nodig is.' },
  ],
  '2F2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor op het fietspad.', hint: 'Kijk naar de lampjes van de auto\'s.',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 300 }], wie: [{ soort: 'fiets', x: 150, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 220, baan: 'rechts', kleur: '#6544B8', knipper: 'r', pijl: 'r' }, { l: 'B', soort: 'voetganger', x: 90, baan: 'stoep-boven', richting: 'w' }, { l: 'C', soort: 'auto', x: 110, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Auto A knippert naar rechts. Hij slaat af over het fietspad, vlak voor jou. Hij moet jou voor laten gaan, maar kijk of hij jou ziet.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst rechtdoor.', hint: 'Wie slaat af en gaat dan voor jou langs?',
      beeld: { kruis: { soort: 'gelijk', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', van: 'n', naar: 'l', kleur: '#2F6FB3' }, { l: 'B', soort: 'voetganger', van: 'o' }, { l: 'C', soort: 'fiets', van: 'z', naar: 'rd', afstand: 60, kleur: '#127F76' }] } },
      a: 'A', u: 'Auto A komt jou tegemoet en slaat linksaf. Hij moet jou voor laten gaan, maar ziet jou misschien niet. Kijk hem aan voor je doorfietst.' },
    { k: 'g3', v: 'Zie jij het gevaar? Jij fietst rechtdoor op het fietspad.', hint: 'Wie gaat er over het fietspad heen?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 250 }], wie: [{ soort: 'fiets', x: 110, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 300, baan: 'links', richting: 'w', kleur: '#C8651A', knipper: 'l', pijl: 'l' }, { l: 'B', soort: 'auto', x: 60, baan: 'rechts', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 360, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'A', u: 'Auto A slaat linksaf de zijstraat in. Hij gaat dan over jouw fietspad. Hij moet jou voor laten gaan, maar let op of hij stopt.' },
  ],
  '2V1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor. Er staan geen borden.', hint: 'Op een kruispunt zonder borden: wie komt er van rechts?',
      beeld: { weg: { zijweg: [{ x: 230 }, { x: 230, kant: 'boven' }], wie: [{ soort: 'fiets', x: 110, baan: 'rechts', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 230, y: 30, richting: 's', kleur: '#2F6FB3' }, { l: 'B', soort: 'auto', x: 230, y: 175, richting: 'n', kleur: '#6544B8' }, { l: 'C', soort: 'voetganger', x: 350, baan: 'stoep', richting: 'o' }] } },
      a: 'B', u: 'Auto B komt van rechts. Op een kruispunt zonder borden gaat verkeer van rechts voor. Fietser A komt van links: die moet jou voor laten gaan.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst rechtdoor.', hint: 'Wie komt er uit een straat aan jouw rechterkant?',
      beeld: { weg: { zijweg: [{ x: 260 }], wie: [{ soort: 'fiets', x: 100, baan: 'rechts', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#127F76' }, { l: 'B', soort: 'fiets', x: 260, y: 168, richting: 'n', kleur: '#E0322F' }, { l: 'C', soort: 'voetganger', x: 180, baan: 'stoep-boven', richting: 'w' }] } },
      a: 'B', u: 'Fietser B komt van rechts uit de zijstraat. Hij heeft voorrang. Auto A rijdt op zijn eigen kant van de weg.' },
  ],
  '2V2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij staat bij de haaientanden.', hint: 'Haaientanden: wie heeft er voorrang op de grote weg?',
      beeld: { weg: { zijweg: [{ x: 200, haai: true }], wie: [{ soort: 'fiets', x: 200, y: 176, richting: 'n', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 80, baan: 'rechts', kleur: '#6544B8' }, { l: 'B', soort: 'auto', x: 90, baan: 'links', richting: 'w', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 330, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'A', u: 'Auto A komt van links en rijdt zo voor jou langs. Bij haaientanden laat je het verkeer op de grote weg voorgaan. Auto B is al voorbij.' },
  ],
  '2B2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij hebt groen en fietst rechtdoor.', hint: 'Wie heeft ook groen, en gaat er voor jou langs?',
      beeld: { kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' }, wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', van: 'n', naar: 'l', kleur: '#6544B8' }, { l: 'B', soort: 'auto', van: 'w', naar: 'rd', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', van: 'o' }] } },
      a: 'A', u: 'Auto A heeft ook groen en slaat linksaf. Hij moet jou voor laten gaan, maar kijk of hij dat echt doet. Auto B wacht voor het rode licht.' },
  ],
  '2S1': [
    { k: 'g1', v: 'Zie jij het gevaar? De bus staat bij de halte.', hint: 'Wie kan er vlak voor de bus de weg op lopen?',
      beeld: { weg: { bushalte: 200, wie: [{ soort: 'fiets', x: 50, baan: 'rechts', jij: true, kleur: '#C8651A' }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }, { l: 'A', soort: 'voetganger', x: 120, baan: 'stoep-boven', richting: 'o' }, { l: 'B', soort: 'voetganger', x: 262, baan: 'stoep', richting: 'n', kleur: '#E0322F' }, { l: 'C', soort: 'fiets', x: 360, baan: 'rechts' }] } },
      a: 'B', u: 'Kind B komt vlak voor de bus vandaan. Jij ziet hem pas laat, en hij jou ook. Fiets rustig langs een bus die stilstaat.' },
    { k: 'g2', v: 'Zie jij het gevaar? Het is donker. Jij fietst op het fietspad.', hint: 'Wie heeft geen licht, en rijdt aan de verkeerde kant?',
      beeld: { weg: { nacht: true, fietspad: true, wie: [{ soort: 'fiets', x: 70, baan: 'fietspad', jij: true, licht: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 140, baan: 'rechts', licht: true, kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', x: 270, baan: 'fietspad', richting: 'w', kleur: '#3B4252' }, { l: 'C', soort: 'voetganger', x: 340, baan: 'stoep', richting: 'o' }] } },
      a: 'B', u: 'Fietser B heeft geen licht en fietst aan de verkeerde kant. In het donker zie je hem bijna niet. Auto A heeft licht aan.' },
    { k: 'g3', v: 'Zie jij het gevaar? Je fietst met de klas.', hint: 'Wie haalt in en slaat meteen af?',
      beeld: { weg: { zijweg: [{ x: 320 }], wie: [{ soort: 'fiets', x: 150, baan: 'rechts', dy: 12, jij: true, kleur: '#C8651A' }, { soort: 'fiets', x: 110, baan: 'rechts', dy: 12, kleur: '#127F76' }, { l: 'A', soort: 'auto', x: 225, baan: 'rechts', dy: -6, kleur: '#6544B8', knipper: 'r', pijl: 'r' }, { l: 'B', soort: 'fiets', x: 50, baan: 'rechts', dy: 12, kleur: '#2F6FB3' }, { l: 'C', soort: 'auto', x: 90, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Auto A haalt jullie in en wil meteen rechtsaf. Dan snijdt hij jullie af. Let op als een auto naast je knippert.' },
  ],
  // ---------- groep 7 ----------
  '3S1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor op het fietspad.', hint: 'Wie gaat rechtsaf, en kan jou niet zien?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 320 }], wie: [{ soort: 'fiets', x: 220, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'vrachtwagen', x: 200, baan: 'rechts', richting: 'o', kleur: '#2F6FB3', knipper: 'r' }, { l: 'B', soort: 'fiets', x: 70, baan: 'fietspad', kleur: '#127F76' }, { l: 'C', soort: 'auto', x: 110, baan: 'links', richting: 'w', kleur: '#6544B8' }] } },
      a: 'A', u: 'Vrachtwagen A gaat rechtsaf. Jij zit in zijn dode hoek: de chauffeur ziet jou niet. Blijf achter de vrachtwagen.' },
    { k: 'g2', v: 'Je staat te wachten bij een vrachtwagen. Tik op de fietser die in gevaar is.', wat: 'de fietser in gevaar', hint: 'Waar kan de chauffeur niet kijken?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 330 }], wie: [{ soort: 'vrachtwagen', x: 190, baan: 'rechts', kleur: '#2F6FB3', knipper: 'r' }, { l: 'A', soort: 'fiets', x: 230, baan: 'fietspad', kleur: '#E0322F' }, { l: 'B', soort: 'fiets', x: 80, baan: 'fietspad', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 120, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'A', u: 'Fietser A staat rechts naast de cabine, in de dode hoek. Fietser B staat achter de vrachtwagen: daar is het veilig.' },
  ],
  '3L1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij wilt hier oversteken.', hint: 'Wie komt er naar de plek waar jij wilt oversteken?',
      beeld: { weg: { parkeren: true, wie: [{ soort: 'voetganger', x: 230, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 80, baan: 'rechts', kleur: '#6544B8' }, { l: 'B', soort: 'auto', x: 320, baan: 'parkeer', kleur: '#127F76' }, { l: 'C', soort: 'fiets', x: 110, baan: 'links', richting: 'w', kleur: '#2F6FB3' }] } },
      a: 'A', u: 'Auto A komt naar de plek waar jij wilt oversteken. Wacht tot hij voorbij is. Fietser C rijdt al van je weg.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij zit in de auto en wilt uitstappen.', hint: 'Wie komt er langs jouw deur?',
      beeld: { weg: { parkeren: true, wie: [{ soort: 'auto', x: 240, baan: 'parkeer', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 120, baan: 'rechts', dy: 14, kleur: '#2F6FB3' }, { l: 'B', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'w' }, { l: 'C', soort: 'auto', x: 70, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Fietser A komt van achteren langs jouw deur. Stap uit aan de kant van de stoep. Of kijk eerst goed achterom.' },
  ],
  '3F1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst op de weg.', hint: 'Wie rijdt er aan jouw kant van de weg, en komt jou tegemoet?',
      beeld: { weg: { wie: [{ soort: 'fiets', x: 70, baan: 'rechts', dy: 12, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 150, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'auto', x: 280, baan: 'rechts', dy: 4, richting: 'w', kleur: '#6544B8' }, { l: 'C', soort: 'fiets', x: 300, baan: 'links', dy: -10, richting: 'w', kleur: '#127F76' }] } },
      a: 'B', u: 'Auto B haalt fietser C in en rijdt nu op jouw kant van de weg. Ga zo ver mogelijk naar rechts en rem af.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij wilt fietser A inhalen.', hint: 'Is de weg vrij als je links gaat rijden?',
      beeld: { weg: { wie: [{ soort: 'fiets', x: 120, baan: 'rechts', dy: 10, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 190, baan: 'rechts', dy: 10, kleur: '#127F76' }, { l: 'B', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#6544B8' }, { l: 'C', soort: 'voetganger', x: 60, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'B', u: 'Auto B komt jou tegemoet. Inhalen mag alleen als de weg vrij is. Wacht tot de auto voorbij is.' },
  ],
  '3V2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor.', hint: 'Wie komt er van een uitrit?',
      beeld: { kruis: { soort: 'gelijk', uitrit: 'o', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', van: 'o', naar: 'l', kleur: '#6544B8' }, { l: 'B', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', van: 'w' }] } },
      a: 'A', u: 'Auto A komt van rechts, maar uit een uitrit. Wie van een uitrit komt, moet iedereen voor laten gaan. Toch is A het gevaar: misschien ziet hij jou niet.' },
  ],
  '3S2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst. Achter je hoor je een sirene.', hint: 'Wie moet je ruimte geven?',
      beeld: { weg: { wie: [{ soort: 'fiets', x: 230, baan: 'rechts', dy: 10, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'ambulance', x: 90, baan: 'rechts', dy: -6, pijl: 'rd' }, { l: 'B', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }, { l: 'C', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Ambulance A heeft zwaailicht en sirene aan. Ga zo ver mogelijk naar rechts en laat hem voorgaan.' },
  ],
  // ---------- groep 8 ----------
  '4F1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst naar school.', hint: 'Wie rijdt er zo over het fietspad?',
      beeld: { weg: { fietspad: 'beide', zijweg: [{ x: 210, kant: 'boven', uitrit: true }], wie: [{ soort: 'fiets', x: 320, baan: 'fietspad-boven', richting: 'w', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 90, baan: 'fietspad', kleur: '#127F76' }, { l: 'B', soort: 'auto', x: 210, y: 14, richting: 's', kleur: '#6544B8' }, { l: 'C', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'w' }] } },
      a: 'B', u: 'Auto B rijdt een uitrit uit, over jouw fietspad. Hij moet jou voor laten gaan, maar ziet jou misschien laat.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst op het fietspad.', hint: 'Wie kijkt niet waar hij loopt?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'fiets', x: 70, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 230, baan: 'stoep', richting: 'n', telefoon: true, kleur: '#6544B8' }, { l: 'B', soort: 'voetganger', x: 300, baan: 'stoep', richting: 'o' }, { l: 'C', soort: 'fiets', x: 375, baan: 'fietspad' }] } },
      a: 'A', u: 'Voetganger A kijkt op zijn telefoon en loopt zo het fietspad op. Rem af en bel op tijd.' },
    { k: 'g3', v: 'Zie jij het gevaar? Jij fietst langs een bouwplaats.', hint: 'Wie rijdt er achteruit?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 250, uitrit: true }], wie: [{ soort: 'fiets', x: 110, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'vrachtwagen', x: 250, y: 206, richting: 's', kleur: '#C8651A', pijl: 'achter' }, { l: 'B', soort: 'auto', x: 160, baan: 'links', richting: 'w', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 60, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'A', u: 'Vrachtwagen A rijdt achteruit de bouwplaats uit, over het fietspad. De chauffeur ziet jou niet. Wacht tot hij weg is.' },
  ],
  '4F2': [
    { k: 'g1', v: 'Zie jij het gevaar? Het is donker. Jij fietst op de weg.', hint: 'Wie zie je in het donker het slechtst?',
      beeld: { weg: { nacht: true, wie: [{ soort: 'fiets', x: 60, baan: 'rechts', dy: 12, jij: true, licht: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 170, baan: 'stoep-boven', richting: 'o', kleur: '#F2C230' }, { l: 'B', soort: 'voetganger', x: 260, baan: 'links', richting: 's', kleur: '#2B3040' }, { l: 'C', soort: 'auto', x: 340, baan: 'links', richting: 'w', licht: true, kleur: '#127F76' }] } },
      a: 'B', u: 'Voetganger B steekt over in donkere kleren. In het donker zie je hem bijna niet. Auto C heeft licht aan.' },
    { k: 'g2', v: 'Zie jij het gevaar? Het is donker. Jij wilt oversteken.', hint: 'Wie heeft geen licht aan?',
      beeld: { weg: { nacht: true, fietspad: true, wie: [{ soort: 'voetganger', x: 230, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 120, baan: 'fietspad', kleur: '#2B3040' }, { l: 'B', soort: 'auto', x: 80, baan: 'links', richting: 'w', licht: true, kleur: '#6544B8' }, { l: 'C', soort: 'fiets', x: 360, baan: 'fietspad', licht: true, kleur: '#127F76' }] } },
      a: 'A', u: 'Fietser A komt naar je toe zonder licht. Je ziet hem bijna niet. Auto B rijdt al van je weg.' },
  ],
  '4V1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst op de grote weg en hebt voorrang.', hint: 'Wie moet jou voor laten gaan, maar stopt niet?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 260, haai: true }], wie: [{ soort: 'fiets', x: 130, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 260, y: 198, richting: 'n', kleur: '#6544B8', pijl: 'rd', ldy: -2 }, { l: 'B', soort: 'auto', x: 80, baan: 'links', richting: 'w', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 360, baan: 'stoep-boven', richting: 'o' }] } },
      a: 'A', u: 'Auto A heeft haaientanden en moet jou voor laten gaan. Maar hij rijdt door. Rem af: voorrang krijg je, die neem je niet.' },
  ],
  '4S1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst achter een andere fietser.', hint: 'Wie let niet op de weg?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'fiets', x: 80, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 180, baan: 'fietspad', telefoon: true, kleur: '#6544B8' }, { l: 'B', soort: 'auto', x: 300, baan: 'rechts', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }] } },
      a: 'A', u: 'Fietser A kijkt op zijn telefoon. Hij kan zomaar remmen of opzij gaan. Houd afstand en haal pas in als het veilig is.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst op het fietspad.', hint: 'In welke auto let de bestuurder niet op?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 300 }], wie: [{ soort: 'fiets', x: 140, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 60, baan: 'rechts', kleur: '#127F76' }, { l: 'B', soort: 'auto', x: 300, y: 196, richting: 'n', telefoon: true, kleur: '#6544B8' }, { l: 'C', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#2F6FB3' }] } },
      a: 'B', u: 'De bestuurder van auto B kijkt op zijn telefoon. Hij moet jou voor laten gaan, maar ziet jou misschien niet. Kijk of hij stopt.' },
  ],
  '4S2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor over de rails.', hint: 'Wie heeft hier altijd voorrang?',
      beeld: { kruis: { soort: 'gelijk', tram: 'wo', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'tram', van: 'w', naar: 'rd' }, { l: 'B', soort: 'voetganger', van: 'n' }, { l: 'C', soort: 'auto', van: 'n', naar: 'rd', kleur: '#127F76' }] } },
      a: 'A', u: 'Tram A heeft op een gewoon kruispunt voorrang, ook als hij van links komt. Een tram kan niet uitwijken en remt slecht.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij stapt uit de bus en wilt oversteken.', hint: 'Wie kun je niet zien zolang de bus er staat?',
      beeld: { weg: { bushalte: 160, wie: [{ soort: 'voetganger', x: 240, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { soort: 'bus', x: 165, baan: 'rechts', kleur: '#2F6FB3' }, { l: 'A', soort: 'auto', x: 360, baan: 'links', richting: 'w', kleur: '#6544B8' }, { l: 'B', soort: 'voetganger', x: 80, baan: 'stoep', richting: 'w' }, { l: 'C', soort: 'fiets', x: 60, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Auto A komt aanrijden. Zolang de bus er staat, zie jij hem niet en hij jou ook niet. Wacht tot de bus weg is.' },
  ],
  '4S3': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst op de weg achter een bus.', hint: 'Kijk naar de lampjes van de bus.',
      beeld: { weg: { bushalte: 220, wie: [{ soort: 'fiets', x: 110, baan: 'rechts', dy: -8, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'bus', x: 225, baan: 'rechts', kleur: '#2F6FB3', knipper: 'l' }, { l: 'B', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }, { l: 'C', soort: 'auto', x: 340, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Bus A knippert naar links en gaat wegrijden. In de bebouwde kom laat je een bus die wegrijdt van de halte voorgaan.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij wilt de straat oversteken.', hint: 'Wie rijdt er achteruit?',
      beeld: { weg: { parkeren: true, wie: [{ soort: 'voetganger', x: 110, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'vrachtwagen', x: 190, baan: 'parkeer', dy: -6, richting: 'o', kleur: '#6544B8', pijl: 'achter' }, { l: 'B', soort: 'auto', x: 330, baan: 'parkeer', kleur: '#127F76' }, { l: 'C', soort: 'fiets', x: 300, baan: 'links', richting: 'w' }] } },
      a: 'A', u: 'Vrachtwagen A rijdt achteruit, jouw kant op. De chauffeur ziet jou niet. Steek nooit achter een vrachtwagen over die achteruitrijdt.' },
  ],
  // ---------- klas 1 en 2 ----------
  '5F1': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij wilt het fietspad oversteken.', hint: 'Wie gaat er veel harder dan een gewone fiets?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'voetganger', x: 220, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'brommer', x: 140, baan: 'fietspad', kleur: '#2F6FB3', pijl: 'rd' }, { l: 'B', soort: 'fiets', x: 330, baan: 'fietspad', kleur: '#127F76' }, { l: 'C', soort: 'auto', x: 80, baan: 'links', richting: 'w', kleur: '#6544B8' }] } },
      a: 'A', u: 'A is een speedpedelec of brommer en komt snel dichterbij. Schat de snelheid niet te laag: wacht tot hij voorbij is.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij wilt linksaf.', hint: 'Kijk achterom: wie komt er snel aan?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 330, kant: 'boven' }], wie: [{ soort: 'fiets', x: 230, baan: 'rechts', dy: -12, jij: true, kleur: '#C8651A', pijl: 'l' }, { l: 'A', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'brommer', x: 100, baan: 'rechts', kleur: '#2F6FB3', pijl: 'rd' }, { l: 'C', soort: 'fiets', x: 60, baan: 'fietspad', kleur: '#127F76' }] } },
      a: 'B', u: 'Brommer B komt snel van achteren. Kijk altijd achterom voor je linksaf gaat. Laat hem eerst voorbij.' },
    { k: 'g3', v: 'Zie jij het gevaar? Jij loopt op de stoep.', hint: 'Wie hoort niet op de stoep?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'voetganger', x: 250, baan: 'stoep', richting: 'w', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 120, baan: 'stoep', kleur: '#3B4252', pijl: 'rd' }, { l: 'B', soort: 'fiets', x: 330, baan: 'fietspad', kleur: '#127F76' }, { l: 'C', soort: 'auto', x: 160, baan: 'rechts', kleur: '#6544B8' }] } },
      a: 'A', u: 'Fietser A rijdt hard over de stoep, recht op je af. Een (fat)bike hoort op het fietspad. Ga opzij.' },
  ],
  '5S3': [
    { k: 'g1', v: 'Zie jij het gevaar? Er is een fietser gevallen. Jij wilt helpen.', hint: 'Eerst je eigen veiligheid: wie komt er aan?',
      beeld: { weg: { wie: [{ soort: 'voetganger', x: 310, baan: 'stoep-boven', richting: 's', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 80, baan: 'rechts', kleur: '#6544B8' }, { l: 'B', soort: 'fiets', x: 230, baan: 'links', richting: 's', kleur: '#E0322F' }, { l: 'C', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'w' }] } },
      a: 'A', u: 'Auto A komt eraan. Bij een ongeluk let je eerst op je eigen veiligheid. Waarschuw het verkeer en bel 112 als het nodig is.' },
  ],
  '5S4': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst langs een parkeerplaats.', hint: 'Wie rijdt er achteruit uit een parkeervak?',
      beeld: { weg: { parkeren: true, wie: [{ soort: 'fiets', x: 50, baan: 'rechts', dy: 8, jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 190, baan: 'parkeer', richting: 's', dy: 4, kleur: '#2F6FB3', pijl: 'achter' }, { l: 'B', soort: 'auto', x: 300, baan: 'parkeer', richting: 's', dy: 4, kleur: '#127F76' }, { l: 'C', soort: 'voetganger', x: 360, baan: 'stoep', richting: 'w' }] } },
      a: 'A', u: 'Auto A rijdt achteruit het parkeervak uit, de weg op. De bestuurder ziet jou slecht. Rem af en laat hem eerst gaan.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst door de stad.', hint: 'Wie gaat er de rotonde af, over het fietspad?',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 280 }], wie: [{ soort: 'fiets', x: 170, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 210, baan: 'rechts', kleur: '#6544B8', knipper: 'r', pijl: 'r' }, { l: 'B', soort: 'fiets', x: 60, baan: 'fietspad', kleur: '#127F76' }, { l: 'C', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#2F6FB3' }] } },
      a: 'A', u: 'Auto A slaat rechtsaf over jouw fietspad. Hij moet jou voor laten gaan. Maar kijk of de bestuurder jou ziet voordat je doorfietst.' },
  ],
};
for (const [ld, lijst] of Object.entries(GEVAAR)) VARIA[ld] = (VARIA[ld] || []).concat(lijst.map(x => Object.assign({ t: 'klik', gevaar: true, wat: 'het gevaar' }, x)));

/* ===== Groep 8 uitgebreid (kwaliteitsslag stap 2, 12-12-2026) =====
   Groep 8 had de minste vragen (79). Hier komen er vragen bij zonder meerkeuze: invullen, waar/niet waar, meer goede
   antwoorden en volgorde. Zelfde opbouw als VARIA (zie inhoud-varia.js). Feiten: RVV 1990, ProRail, VVN. */
const GROEP8 = {
  '4F1': [
    { k: 'z1', t: 'wn', v: 'Een fietstunnel of een kruispunt met verkeerslichten is vaak veiliger dan een druk kruispunt zonder lichten.', a: true, u: 'Bij lichten of in een tunnel hoef je niet zelf een gat in het verkeer te zoeken. Dat is veiliger, ook als het iets omfietsen is.' },
    { k: 'z2', t: 'in', v: 'Je fietst in het donker naar school. Wat moet er voor en achter op je fiets aan?', sub: 'Typ één woord.', a: ['licht', 'lampen', 'lampjes', 'verlichting', 'je licht', 'fietslampen', 'de lampen'], getal: false, u: 'Je licht moet aan: voor een witte of gele lamp, achter een rode.' },
    { k: 'z3', t: 'mm', v: 'Je fietst met een vriend naar school. Wat mag? Kies alles wat klopt.', o: ['Met zijn tweeën naast elkaar fietsen', 'Even stoppen op een veilige plek', 'Met zijn drieën naast elkaar fietsen', 'Bellen met je telefoon in je hand'], a: [0, 1], u: 'Met twee naast elkaar mag, met drie niet. Een telefoon in je hand op de fiets is verboden.' },
    { k: 'z4', t: 'wn', v: 'In de spits is het drukker. Dan is het slim om iets eerder weg te gaan.', a: true, u: 'Met wat extra tijd hoef je niet te haasten. Wie haast heeft, neemt meer risico.' },
    { k: 'z5', t: 'in', v: 'Je nieuwe school is 6 kilometer verderop. Je fietst 15 kilometer per uur. Hoeveel minuten fiets je?', eenheid: 'minuten', a: ['24', '24 minuten', '24 min'], u: '15 kilometer in 60 minuten is 1 kilometer in 4 minuten. 6 kilometer duurt dus 6 × 4 = 24 minuten.' },
    { k: 'z6', t: 'in', v: 'Je moet om 8.30 uur op school zijn. Je fietst 20 minuten en rekent 5 minuten extra. Hoe laat ga je weg?', sub: 'Bijvoorbeeld 7.50', a: ['8.05', '8:05', '08.05', '08:05', '8.05 uur', 'vijf over acht', '5 over 8'], getal: false, u: '20 + 5 = 25 minuten. 25 minuten voor 8.30 uur is 8.05 uur.' },
  ],
  '4F2': [
    { k: 'z1', t: 'wn', v: 'Reflecterende kleding helpt pas als er licht op schijnt.', a: true, u: 'Een reflector geeft zelf geen licht. Hij kaatst het licht van koplampen terug. Daarom heb je ook een lamp nodig.' },
    { k: 'z2', t: 'mm', v: 'Wat moet er op je fiets zitten? Kies alles wat klopt.', o: ['Een witte of gele lamp voor', 'Een rode lamp achter', 'Een rode reflector achter', 'Een knipperende lamp'], a: [0, 1, 2], u: 'Voor wit of geel licht, achter rood licht en een rode reflector. Een lamp die knippert mag niet.' },
    { k: 'z3', t: 'in', v: 'Het vriest en de weg is nat. Wat kan er dan op de weg liggen?', sub: 'Typ één woord.', a: ['ijs', 'ijzel', 'gladheid', 'rijp', 'een laagje ijs'], getal: false, u: 'Als het vriest, wordt nat wegdek ijs. Dan is het spiegelglad, vooral op bruggen.' },
    { k: 'z4', t: 'wn', v: 'Op nat blad rem je net zo goed als op droog asfalt.', a: false, u: 'Nat blad is glad. Je remweg wordt veel langer. Rem eerder en rustiger.' },
    { k: 'z5', t: 'in', v: 'Op een droge weg is je remweg 5 meter. Op een gladde weg is hij twee keer zo lang. Hoeveel meter is dat?', eenheid: 'meter', a: ['10'], u: 'Twee keer 5 meter is 10 meter. Houd bij gladheid dus veel meer afstand.' },
    { k: 'z6', t: 'mm', v: 'Het mist. Wat doe je? Kies alles wat klopt.', o: ['Je lampen aan', 'Langzamer fietsen', 'Meer afstand houden', 'Je muziek harder zetten'], a: [0, 1, 2], u: 'In de mist zie je minder en word je slechter gezien. Lampen aan, rustig aan en meer afstand.' },
    { k: 'z7', t: 'wn', v: 'In het donker ziet een automobilist een fietser zonder licht vaak pas heel laat.', a: true, u: 'Zonder licht zie je een fietser in het donker pas van dichtbij. Dan is er weinig tijd om te remmen.' },
  ],
  '4S1': [
    { k: 'z1', t: 'mm', v: 'Wanneer mag je je telefoon gebruiken? Kies alles wat klopt.', o: ['Als je stilstaat op een veilige plek', 'Als hij in een houder zit voor de route', 'Als je even met één hand fietst', 'Als je bij rood wacht, met hem in je hand'], a: [0, 1], u: 'Stilstaan buiten het verkeer mag, en een route bekijken in een houder ook. Vasthouden mag niet zolang je meedoet in het verkeer, ook niet bij rood.' },
    { k: 'z2', t: 'in', v: 'Je let niet op de weg, omdat je met iets anders bezig bent. Hoe heet dat? Af…', a: ['afleiding', 'afgeleid', 'afgeleid zijn'], getal: false, u: 'Dat heet afleiding. Een telefoon is de bekendste, maar ook muziek of kletsen kan je afleiden.' },
    { k: 'z3', t: 'wn', v: 'Met een koptelefoon en harde muziek hoor je een ambulance soms te laat.', a: true, u: 'Harde muziek in allebei je oren dempt geluiden van buiten. Dan hoor je een sirene of een bel te laat.' },
    { k: 'z4', t: 'volg', v: 'Er komt een belangrijk appje binnen terwijl je fietst. Zet in de goede volgorde.', o: ['Rustig verder fietsen', 'Een veilige plek zoeken om te stoppen', 'Stilstaan en dan pas kijken'], u: 'Eerst blijf je opletten. Dan zoek je een veilige plek. Pas als je stilstaat, kijk je op je telefoon.' },
    { k: 'z5', t: 'wn', v: 'Kletsen met een vriend naast je kan je ook afleiden.', a: true, u: 'Ook een gesprek trekt je aandacht weg van de weg. Blijf om je heen kijken.' },
    { k: 'z6', t: 'wn', v: 'Fietsen met een telefoon in je hand kan een boete opleveren.', a: true, u: 'Sinds 2019 is het verboden om op de fiets een telefoon vast te houden. De politie kan je een boete geven.' },
  ],
  '4S2': [
    { k: 'z1', t: 'wn', v: 'Bij een spoorwegovergang met rode knipperlichten mag je oversteken als je snel bent.', a: false, u: 'Knipperen de rode lichten? Dan komt er een trein. Je wacht altijd, ook als de bomen nog open zijn.' },
    { k: 'z2', t: 'volg', v: 'Je gaat met de trein. Zet in de goede volgorde.', o: ['Inchecken', 'Achter de lijn wachten', 'Mensen laten uitstappen', 'Instappen'], u: 'Eerst inchecken, dan wachten achter de lijn. Als de trein stopt, laat je eerst iedereen uitstappen.' },
    { k: 'z3', t: 'mm', v: 'Wat doe je in de bus? Kies alles wat klopt.', o: ['Gaan zitten of je goed vasthouden', 'Je tas niet in het gangpad zetten', 'Tijdens het rijden bij de chauffeur gaan praten', 'Op de trap bij de deur staan'], a: [0, 1], u: 'Een bus remt soms hard. Zit of houd je vast, en houd het gangpad vrij. De chauffeur moet zich op de weg richten.' },
    { k: 'z4', t: 'in', v: 'Er komt een trein. Wat gaat er dicht bij de spoorwegovergang? Typ één woord.', sub: 'Spoor…', a: ['spoorbomen', 'bomen', 'slagbomen', 'spoorboom'], getal: false, u: 'De spoorbomen gaan dicht en de lichten knipperen. Wacht tot de bomen open zijn en de lichten uit.' },
    { k: 'z5', t: 'wn', v: 'Je mag pas over het spoor als de spoorbomen open zijn en de lichten uit.', a: true, u: 'Soms komt er nog een tweede trein. Pas als de bomen open zijn en de lichten uit zijn, ga je.' },
    { k: 'z6', t: 'in', v: 'Een trein die 140 km per uur rijdt, heeft een lange remweg. Is dat ongeveer 100 meter of 1000 meter?', eenheid: 'meter', a: ['1000', '1.000', 'duizend'], u: 'Een trein heeft wel een kilometer nodig om te stoppen. Als de machinist jou ziet, is het te laat.' },
    { k: 'z7', t: 'wn', v: 'Op het perron kan een trein voorbijkomen die niet stopt. Daarom wacht je achter de lijn.', a: true, u: 'Een trein die doorrijdt, trekt veel wind mee. Achter de lijn sta je veilig.' },
  ],
  '4S3': [
    { k: 'z1', t: 'in', v: 'Naast een vrachtwagen is een plek waar de chauffeur jou niet kan zien. Hoe heet die plek? De dode …', a: ['hoek'], getal: false, u: 'Dat is de dode hoek. Rechts naast en vlak voor de cabine ziet de chauffeur jou niet.' },
    { k: 'z2', t: 'wn', v: 'Zie jij de spiegels van de chauffeur? Dan ziet de chauffeur jou ook zeker.', a: false, u: 'Ook als jij de spiegels ziet, kan de chauffeur jou missen. Blijf uit de dode hoek, achter de vrachtwagen.' },
    { k: 'z3', t: 'volg', v: 'Je staat bij rood. Een vrachtwagen komt naast je staan. Zet in de goede volgorde.', o: ['Achter de vrachtwagen gaan staan', 'Wachten tot hij de bocht heeft gemaakt', 'Pas daarna verder fietsen'], u: 'Achter de vrachtwagen ben je uit de dode hoek. Laat hem eerst gaan.' },
    { k: 'z4', t: 'in', v: 'Een vrachtwagen met aanhanger is soms wel 18 meter lang. Hoeveel fietsen van 2 meter is dat achter elkaar?', eenheid: 'fietsen', a: ['9'], u: '18 : 2 = 9. Zo lang is een vrachtwagen. Daarom heeft hij in een bocht zoveel ruimte nodig.' },
    { k: 'z5', t: 'mm', v: 'Je fietst langs een vuilniswagen die stilstaat. Waar let je op? Kies alles wat klopt.', o: ['Mensen die achter de wagen lopen', 'Dat hij achteruit kan rijden', 'Dat hij altijd blijft staan', 'Dat de chauffeur jou zeker ziet'], a: [0, 1], u: 'Bij een vuilniswagen lopen mensen heen en weer, en hij rijdt soms achteruit. Fiets er rustig en met afstand langs.' },
  ],
  '4V1': [
    { k: 'z1', t: 'wn', v: 'Bij haaientanden geef je voorrang aan verkeer van links én van rechts.', a: true, u: 'Haaientanden betekenen: voorrang verlenen aan al het verkeer op de andere weg, van beide kanten.' },
    { k: 'z2', t: 'in', v: 'Een kruispunt zonder borden, strepen of lichten. Van welke kant gaat het verkeer voor? Van …', a: ['rechts', 'rechts af', 'de rechterkant'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
    { k: 'z3', t: 'mm', v: 'Jij komt van een uitrit. Wie moet je voor laten gaan? Kies alles wat klopt.', o: ['Voetgangers op de stoep', 'Fietsers op het fietspad', 'Auto\'s op de weg', 'Niemand, als jij van rechts komt'], a: [0, 1, 2], u: 'Wie van een uitrit komt, laat iedereen voorgaan. Ook als je van rechts komt.' },
    { k: 'z4', t: 'wn', v: 'Een agent die het verkeer regelt, gaat voor verkeerslichten en borden.', a: true, u: 'Wat een agent aangeeft, gaat voor alles. Daarna komen de verkeerslichten, dan de borden en dan de gewone regels.' },
    { k: 'z5', t: 'volg', v: 'Wat gaat voor? Zet in de goede volgorde, van belangrijkst naar minst belangrijk.', o: ['Wat een agent aangeeft', 'Verkeerslichten', 'Verkeersborden', 'De gewone verkeersregels'], u: 'Agent, lichten, borden, regels. Staat het licht op groen, maar geeft de agent stop? Dan stop je.' },
    { k: 'z6', t: 'wn', v: 'Een ambulance met zwaailicht en sirene laat je altijd voorgaan.', a: true, u: 'Een ambulance, brandweer of politie met zwaailicht en sirene laat je altijd voorgaan. Maak ruimte.' },
  ],
};
for (const [ld, lijst] of Object.entries(GROEP8)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);

/* ===== Motor: vragen opbouwen, voortgang, beheersing en slim herhalen ===== */
// ---------- alle vragen klaarzetten ----------
const VRAGEN = {}; // id -> vraag
const LD = {};     // id -> leerdoel (met .items = vraag-id's)
function hashTekst(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function bordVragen(ld) {
  const uit = [], lijst = ld.borden || [];
  for (const b of lijst) {
    const rnd = zaadRnd(hashTekst(ld.id + b));
    const [naam, soort] = BORDEN[b];
    const zelfde = lijst.filter(x => x !== b && BORDEN[x][1] === soort), rest = Object.keys(BORDEN).filter(x => x !== b && !zelfde.includes(x) && BORDEN[x][0] !== naam);
    const pak = (pool, n) => { pool = pool.slice(); const u = []; while (u.length < n && pool.length) u.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return u; };
    let fout = pak(zelfde, 2); if (fout.length < 2) fout = fout.concat(pak(rest.filter(x => BORDEN[x][1] === soort), 2 - fout.length)); if (fout.length < 2) fout = fout.concat(pak(rest, 2 - fout.length));
    const kl = t => t.charAt(0).toLowerCase() + t.slice(1), uitleg = 'Dit is een ' + BORDSOORT[soort].toLowerCase() + ': ' + kl(naam) + '.';
    // Kwaliteitsslag stap 3 (minder meerkeuze): bij de helft van de borden wordt "Wat betekent dit bord?" een waar/niet waar-vraag.
    // Bij "niet waar" staat de betekenis van een bord dat erop lijkt (zelfde soort) in de zin.
    if ((lijst.indexOf(b) % 2 === 1 || lijst.indexOf(b) % 8 === 4)) { const echt = rnd() < .5; uit.push({ id: ld.id + '-b-' + b, ld: ld.id, t: 'wn', v: 'Dit bord betekent: ' + kl(echt ? naam : BORDEN[fout[0]][0]) + '.', beeld: { bord: b }, o: ['Waar', 'Niet waar'], a: echt ? 0 : 1, u: (echt ? '' : 'Niet waar. ') + uitleg, bordId: b }); }
    else uit.push({ id: ld.id + '-b-' + b, ld: ld.id, t: 'mk', v: 'Wat betekent dit bord?', beeld: { bord: b }, o: [naam].concat(fout.map(x => BORDEN[x][0])), a: 0, u: uitleg, bordId: b });
    uit.push({ id: ld.id + '-w-' + b, ld: ld.id, t: 'mk', v: 'Welk bord betekent: ' + naam.charAt(0).toLowerCase() + naam.slice(1) + '?', o: ['bord:' + b].concat(fout.map(x => 'bord:' + x)), a: 0, u: 'Dit is het goede bord: ' + naam.charAt(0).toLowerCase() + naam.slice(1) + '. Let op de vorm en de kleur.', bordId: b });
  }
  // soorten borden herkennen aan vorm en kleur: "Welke borden …? Kies ze allemaal." (meer goede antwoorden)
  // Alleen soorten met een duidelijke vorm en kleur; snelheids- en parkeerborden en het voetpadbord doen niet mee.
  const SOORTVRAAG = {
    verbod: ['Welke borden zeggen wat niet mag? Kies ze allemaal.', 'Een verbodsbord is rond en heeft rood. Het zegt wat niet mag.'],
    gebod: ['Welke borden zeggen wat je moet doen? Kies ze allemaal.', 'Een gebodsbord is rond en blauw. Het zegt wat je moet doen.'],
    waarschuwing: ['Welke borden waarschuwen je? Kies ze allemaal.', 'Een waarschuwingsbord is een driehoek met een rode rand. Het zegt: let op!'],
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
  if (q.t === 'in' && !Array.isArray(q.a)) q.a = [String(q.a)];
  if (q.t === 'klik' && !q.o) { const b = q.beeld.weg || q.beeld.kruis; q.o = b.wie.filter(w => w.l).map(w => w.l).sort(); }
  if (q.t === 'klik' && typeof q.a === 'string') q.a = q.o.indexOf(q.a);
  return q;
}
// Meerkeuzevragen met een kort, eenduidig antwoord die het kind beter zelf typt (standaardroutine vraagvormen).
// De vraagtekst en uitleg blijven gelijk; het goede antwoord uit de meerkeuze is het eerste antwoord hier.
const INVUL = {
  '2F1-c': { a: ['twee', '2'] },
  '2F1-f': { a: ['rechts', 'aan de rechterkant', 'rechterkant'] },
  '3F1-a': { a: ['links', 'aan de linkerkant', 'linkerkant'] },
  '5B1-b': { a: ['stapvoets', '15'], sub: 'Typ een woord of een getal.' },
  '5S2-e': { a: ['18'], eenheid: 'jaar', getal: true },
  '6M1-b': { a: ['geel'] },
  '6M1-f': { a: ['15,5', '15.5', 'vijftien en een half'], eenheid: 'jaar', getal: true },
  '6M3-g': { a: ['langer'] },
};
// Filmvragen: het filmpje stopt bij de vraag, het kind kiest, daarna speelt het antwoord. Daarna volgen direct 3 vragen
// over hetzelfde filmpje (q.na); die komen alleen samen met het filmpje en nooit los in een ronde, toets of examen.
const FILMMAP = 'media/film/';
function filmVragen(ld) {
  const uit = [];
  for (const [fid, F] of Object.entries(typeof FILMS === 'undefined' ? {} : FILMS)) {
    if (F.ld !== ld.id) continue;
    // een filmpje komt pas in de app als alle zinnen met Aoede zijn opgenomen (anders is er nog geen mp4)
    if (typeof STEMDUUR !== 'undefined' && Object.values(F.zeg || {}).some(l => l.some(z => !STEMDUUR[z]))) continue;
    const r = F.volgorde ? null : voorrangVolgorde(Object.assign({}, F.kruis, { wie: F.wie.map(w => Object.assign({}, w)) }));
    if (!F.volgorde && !r) throw new Error('filmpje ' + fid + ': geen eenduidige volgorde');
    const goed = F.goed || (F.volgorde ? F.volgorde[0] : r.volgorde[0].l);
    const TL = filmTijdlijn(F, z => (typeof STEMDUUR !== 'undefined' && STEMDUUR[z] || {}).duur || 0);
    const na = F.na.map((x, i) => Object.assign(maakVaria(ld.id, Object.assign({}, x, { k: 'film-' + fid + '-n' + (i + 1) })), { bij: fid }));
    uit.push({ id: ld.id + '-film-' + fid, ld: ld.id, t: 'film', film: fid, bron: FILMMAP + fid + '.mp4', bronStaand: FILMMAP + fid + '-staand.mp4', poster: FILMMAP + fid + '.jpg', posterStaand: FILMMAP + fid + '-staand.jpg', v: F.vraag, o: F.opties.map(o => o[1]),
      a: F.opties.findIndex(o => o[0] === goed), u: F.regel.join(' '), stop: TL.stop, door: TL.door, tot: TL.tot, na: na.map(q => q.id) }, ...na);
  }
  return uit;
}
const losseVraag = id => !VRAGEN[id].bij && VRAGEN[id].t !== 'film'; // voor toetsen en examens
function bouwVragen() {
  for (const ld of LEERDOELEN) {
    ld.items = []; LD[ld.id] = ld;
    const lijst = [];
    for (const [k, v, o, u, beeld] of (VRAGENLIJST[ld.id] || [])) { const id = ld.id + '-' + k, inv = INVUL[id];
      lijst.push(inv ? Object.assign({ id, ld: ld.id, t: 'in', v, u, beeld, getal: !!inv.getal }, inv) : { id, ld: ld.id, t: 'mk', v, o, a: 0, u, beeld }); }
    for (const x of (VARIA[ld.id] || [])) lijst.push(maakVaria(ld.id, x));
    lijst.push(...filmVragen(ld));
    lijst.push(...bordVragen(ld));
    if (ld.voorrang) lijst.push(...maakVoorrangVragen(Object.assign({ zaad: hashTekst(ld.id), ld: ld.id, prefix: ld.id + '-v' }, ld.voorrang)));
    for (const q of lijst) { if (VRAGEN[q.id]) throw new Error('dubbele vraag ' + q.id); VRAGEN[q.id] = q; ld.items.push(q.id); }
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
function noteer(id, goed) {
  const x = wst(id), nu = Date.now(); x.t = nu;
  gezinEvent({ t: 'antw', id, goed: !!goed });
  if (!goed) { x.f++; x.r = 0; x.b = false; x.k = 0; x.h = 0; x.due = 0; return; }
  x.g++; x.r++;
  if (x.r >= 2 && !x.k) { x.k = nu; x.h = 0; x.due = nu + HERHAAL[0] * DAG; }
  else if (x.k && x.due && nu >= x.due) { x.h = (x.h || 0) + 1; x.b = true; x.due = nu + HERHAAL[Math.min(x.h, HERHAAL.length - 1)] * DAG; }
}
function toetsGoed(id) { gezinEvent({ t: 'toets', id, goed: true }); const x = wst(id); x.g++; x.r = Math.max(x.r, 2); x.b = true; x.k = x.k || Date.now(); x.h = Math.max(x.h || 0, 1); x.due = Date.now() + HERHAAL[1] * DAG; }
function isDue(id) { const x = S.w[id]; return !!(x && x.k && x.due && Date.now() >= x.due); }
function telling(ids) { const t = [0, 0, 0, 0]; for (const id of ids) t[stap(id)]++; t.n = ids.length; return t; }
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
  ['1L1-c', '1L1-x2'], ['1L3-a', '1L3-film-zebrapad-n1'], ['1S2-c', '1S2-y1'], ['1F1-a', '1F1-x1'],
  ['1B1-x2', '1B1-s-waarschuwing'], ['2B1-x3', '2B1-s-verbod'],
  ['2F2-a', '2F2-y1', '2F2-film-linksaf-hand-n1'], ['2F2-d', '2F2-x3'],
  ['3F1-c', '3F1-x2'], ['3S1-b', '3S1-film-dode-hoek-n3'], ['3S1-e', '3S1-film-dode-hoek-2-n3'],
  ['5S2-b', '5S2-y2'], ['5B1-a', '5B1-x1'], ['5B1-d', '5B1-x2'], ['5F1-b', '5F1-x3', '5F1-y1'],
  ['6M1-a', '6M1-x1'], ['6M1-c', '6S1-y3'], ['6M1-x2', '6M2-d'], ['6M2-e', '6M2-x1'], ['6M2-f', '6M2-x2'],
  ['6S1-a', '6S1-x1'], ['6M3-a', '6M3-x2'], ['6M3-b', '6M3-x1'],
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
function gewicht(id) { const s = stap(id); if (s === 0) return 3; if (s === 1) return S.w[id].r === 0 && S.w[id].f ? 7 : 5; if (s === 2) return isDue(id) ? 5 : 1.2; return isDue(id) ? 4 : 0.4; }
function kiesRonde(ids, n) {
  // hooguit 5 nieuwe vragen tegelijk; een vraag komt hooguit 2 keer in een ronde (een filmpje 1 keer, met zijn 3 vragen erna)
  ids = ids.filter(id => !VRAGEN[id].bij);
  const bezig = ids.filter(id => stap(id) === 1).length;
  const nieuw = ids.filter(id => stap(id) === 0); const ruimte = Math.max(2, 5 - bezig);
  const toegestaan = new Set(ids.filter(id => stap(id) !== 0).concat(schud(nieuw).slice(0, ruimte)));
  const pool = ids.filter(id => toegestaan.has(id));
  const uit = []; let vorige = null;
  for (let i = 0; i < n; i++) {
    let tot = 0; const w = pool.map(id => { let g = gewicht(id); if (id === vorige) g = 0; if (uit.filter(x => x === id).length >= (VRAGEN[id].t === 'film' ? 1 : 2)) g = 0; if (g && heeftTweeling(id, uit)) g = 0; tot += g; return g; });
    if (!tot) break; let r = Math.random() * tot, k = 0; while (r > w[k] && k < pool.length - 1) { r -= w[k]; k++; }
    uit.push(pool[k]); vorige = pool[k];
  }
  return [].concat(...spreidVormen(uit).map(id => [id].concat(VRAGEN[id].na || [])));
}
// zet de gekozen vragen zo neer dat er nooit drie meerkeuzevragen achter elkaar komen en dezelfde vraag niet direct
// herhaald wordt (afwisselregel, standaardroutine vraagvormen). Zoekt zo dicht mogelijk bij de gekozen volgorde; lukt
// het niet (te weinig andere vragen), dan zo min mogelijk meerkeuze achter elkaar.
function spreidVormen(uit) {
  const mk = id => (VRAGEN[id].t || 'mk') === 'mk';
  const zoek = (maxMk) => { const r = [], over = uit.slice(); let stappen = 0;
    const stap = () => { if (!over.length) return true; if (++stappen > 5000) return false;
      const n = r.length, rij = n >= maxMk && r.slice(-maxMk).every(mk);
      for (let k = 0; k < over.length; k++) { const id = over[k];
        if (id === r[n - 1] || (rij && mk(id)) || over.indexOf(id) !== k) continue;
        r.push(id); over.splice(k, 1); if (stap()) return true; over.splice(k, 0, id); r.pop(); }
      return false; };
    return stap() ? r : null; };
  return zoek(2) || zoek(3) || zoek(99) || uit;
}
// een proefexamen: vragen verdeeld over de leerdoelen van de gekozen niveaus
function kiesExamen(ex) {
  if (ex.matrijs) { const uit = []; for (const [ld, n] of Object.entries(ex.matrijs)) { let k = 0; for (const id of schud(LD[ld].items.filter(losseVraag))) if (k < n && !heeftTweeling(id, uit)) { uit.push(id); k++; } } return schud(uit); }
  const lds = LEERDOELEN.filter(l => ex.uit.includes(l.n));
  const per = lds.map(l => schud(l.items.filter(losseVraag)));
  const uit = []; let i = 0;
  while (uit.length < ex.aantal && per.some(p => p.length)) { const p = per[i % per.length]; if (p.length) { const id = p.shift(); if (!heeftTweeling(id, uit)) uit.push(id); } i++; }
  return schud(uit);
}

// ---------- vraagsoorten ----------
// mk meerkeuze · wn waar/niet waar · mm meer goede antwoorden · in invullen · volg goede volgorde · klik tik op de tekening
const SOORTUITLEG = { mk: '', wn: 'Waar of niet waar?', mm: 'Er zijn meer goede antwoorden. Kies ze allemaal.', in: 'Typ het antwoord.', volg: 'Tik ze aan in de goede volgorde.', klik: 'Tik in de tekening.' };
function normInvul(s) { return String(s).toLowerCase().replace(/km\/u|\bkm\b|promille|jaar|meter|\bm\b|%/g, '').replace(/,/g, '.').replace(/\s+/g, ' ').trim(); }
function controleer(q, keuze) {
  const t = q.t || 'mk';
  if (t === 'mm') return Array.isArray(keuze) && keuze.slice().sort().join() === q.a.slice().sort().join();
  if (t === 'in') return q.a.some(x => normInvul(x) === normInvul(keuze));
  if (t === 'volg') return Array.isArray(keuze) && keuze.join() === q.o.map((_, k) => k).join();
  return keuze === q.a;
}
function goedeKeuze(q) { const t = q.t || 'mk'; return t === 'in' ? q.a[0] : t === 'volg' ? q.o.map((_, k) => k) : q.a; }
function fouteKeuze(q) {
  const t = q.t || 'mk';
  if (t === 'in') return 'weet ik niet';
  if (t === 'mm') return [q.o.findIndex((_, k) => !q.a.includes(k))];
  if (t === 'volg') return q.o.map((_, k) => k).reverse();
  return (q.a + 1) % q.o.length;
}
function antwTekst(q, keuze) {
  const t = q.t || 'mk', o = k => q.o[k].startsWith('bord:') ? bordSvg(q.o[k].slice(5), 44) : esc(q.o[k]);
  if (keuze == null) return '<i>geen antwoord</i>';
  if (t === 'in') return esc(keuze) + (q.eenheid ? ' ' + esc(q.eenheid) : '');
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
function zeg(t, alleenApparaat) { if (!S.stem) return;
  if (!alleenApparaat && typeof aoedeLees === 'function') { aoedeLees([{ taal: 'nl', t }], { tempo: .92, aoedeTempo: 1, stem: () => STEM }); return; }
  try { aoedeStop(); } catch (e) { } try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'nl-NL'; if (STEM) u.voice = STEM; u.rate = .92; speechSynthesis.speak(u); } catch (e) { } }
function piep(s) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, n = s === 'goed' ? [660, 990] : s === 'ster' ? [523, 659, 784, 1047] : s === 'tik' ? [880] : [300, 220]; n.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = s === 'fout' ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .08); g.gain.exponentialRampToValueAtTime(.14, t + i * .08 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .08 + .2); o.connect(g); g.connect(AC.destination); o.start(t + i * .08); o.stop(t + i * .08 + .22); }); } catch (e) { } }
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
const $ = s => document.querySelector(s);

/* ===== Dyslexiemodus (extra leessteun) =====
   Neutrale schakelaar S.leessteun. De ouder zet hem aan in het portaal op op-niveau.nl (komt mee bij koppelen en
   opslaan), of het kind zet hem aan bij Account. We bewaren alleen aan of uit: geen reden, geen verklaring.
   Alleen hulpmiddelen uit de landelijke richtlijnen voor scholen (Rijksoverheid, Protocol ERWD): voorlezen, meer
   ruimte in de tekst, extra tijd. Geen speciaal lettertype. Zelfde opbouw als Topo/Typen; alleen HULP_PUNTEN per vak. */
const leesSteun = () => !!(typeof S !== 'undefined' && S && S.leessteun);
const HULP_PUNTEN = [
  'De vraag en de antwoorden worden vanzelf voorgelezen, ook de uitleg. Verkeersborden lees je zelf.',
  'Meer ruimte tussen letters, woorden en regels.',
  'Bij het proefexamen 50% meer tijd (zoals bij het CBR).',
];
function hulpstandToepassen() { if (typeof document !== 'undefined' && document.body) document.body.classList.toggle('leessteun', leesSteun()); }
function zetLeessteun(aan) { S.leessteun = !!aan; if (aan) S.stem = true; bewaar(); hulpstandToepassen(); toast('Dyslexiemodus staat ' + (aan ? 'aan.' : 'uit.')); if (typeof profiel === 'function') try { profiel(); } catch (e) { } }
// Stand uit het ouderportaal: alleen overnemen als de ouder iets veranderde.
function steunVanServer(st) {
  if (!S || !st || typeof st !== 'object' || typeof st.lezen !== 'boolean') return;
  const was = S.steunSrv || {};
  if (st.lezen !== was.lezen) { S.leessteun = st.lezen; if (st.lezen) S.stem = true; }
  S.steunSrv = { lezen: !!st.lezen, rekenen: !!st.rekenen };
  try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { }
  hulpstandToepassen();
}
function steunKaartHtml(ouder) {   // ouder: in de ouderhoek (u), anders voor het kind (je)
  return '<div class="kaart steunkaart" style="margin-top:16px"><h3 class="kaartkop">Extra steun</h3>' +
    '<label class="steunvink"><input type="checkbox" id="leessteunVink"' + (leesSteun() ? ' checked' : '') + '> <b>Dyslexiemodus</b> <span class="zacht">(extra leessteun)</span></label>' +
    '<ul class="klein">' + HULP_PUNTEN.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' +
    '<p class="klein zacht" style="margin:8px 0 0">Deze hulpmiddelen komen uit de landelijke richtlijnen voor scholen. ' + (ouder ? 'U heeft geen verklaring nodig. We bewaren alleen of het aan is.' + (S.gezin ? ' U kunt het ook aanzetten in het ouderportaal op op-niveau.nl.' : '') : 'Je hebt geen verklaring nodig. We bewaren alleen of het aan is.' + (S.gezin ? ' Je ouder kan het ook aanzetten op op-niveau.nl.' : '')) + '</p></div>';
}
function steunKaartKnoppen() { const v = $('#leessteunVink'); if (v) v.onchange = () => zetLeessteun(v.checked); }

/* ===== Schermen ===== */
let SCHERM = 'home', R = null, OUDER_OPEN = false, PIN_IN = '';
const app = () => $('#app');
function ster(vul) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z" fill="' + (vul ? 'var(--goud)' : 'none') + '" stroke="' + (vul ? '#a8800f' : '#c8c4ba') + '" stroke-width="1.6" stroke-linejoin="round"/></svg>'; }
// Met de ouderomgeving aan kan je zonder koppeling alleen de gratis instaptoets doen (zoals in de andere vakken).
const ZONDER_ACCOUNT = ['welkom', 'gezinKoppel', 'gezinGesloten', 'instapKlas', 'uitslag', 'ouder'];
function go(s, a, b) {
  s = gezinBlok(s);
  if (gezinAan() && !S.gezin && !ZONDER_ACCOUNT.includes(s) && !(s === 'spel' && R && R.soort === 'instap')) s = 'welkom'; SCHERM = s; try { aoedeStop(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } if (R && R.klok) clearInterval(R.klok);
  window.scrollTo(0, 0); document.body.dataset.scherm = s; profiel(); band('');
  ({ welkom: schWelkom, home: schHome, niveau: schNiveau, les: schLes, spel: schSpel, uitslag: schUitslag, ouder: schOuder, gezinKoppel: schGezinKoppel, gezinGesloten: schGezinGesloten, instapKlas: schInstapKlas })[s](a, b);
  try { opnKnop(s); } catch (e) { }
}
function profiel() {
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
  if (gezinAan() && !S.gezin) { schWelkomAccount(); return; }
  band('Groep 3 tot en met klas 4', 'Veilig op weg', 'Leer de regels, de borden en de voorrang. Van oversteken tot het verkeersexamen en de brommer.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Welkom</span><h1>Verkeer op Niveau</h1><p class="zacht">Hoe heet jij?</p><input class="invoer" id="nm" maxlength="20" autocomplete="off" spellcheck="false" style="text-align:center">' +
    '<p class="zacht" style="margin:4px 0 0">In welke groep of klas zit je?</p>' + klasKeuze() +
    '<button class="knop groot" id="ok">Start</button>' + (gezinAan() ? '<button class="terug" id="gzWelkom" style="margin-top:8px">Ik heb een koppelcode van mijn ouder</button>' : '') + '</div></div>';
  const ok = () => { const v = $('#nm').value.trim(); if (!v) { $('#nm').focus(); return; } const n = klasNiveau(); if (!n) return; S.naam = v.slice(0, 20); S.niveau = n; bewaar(); zeg('Welkom!'); go('home'); };
  $('#ok').onclick = ok; const gzw = $('#gzWelkom'); if (gzw) gzw.onclick = () => go('gezinKoppel'); $('#nm').addEventListener('keydown', e => { if (e.key === 'Enter') ok(); }); $('#nm').focus();
}

// met de ouderomgeving aan: koppelen met de code van je ouder, of eerst de gratis instaptoets
function schWelkomAccount() {
  band('Groep 3 tot en met klas 4', 'Veilig op weg', 'Leer de regels, de borden en de voorrang. Van oversteken tot het verkeersexamen en de brommer.');
  const I = S.instap;
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Welkom</span><h1>Verkeer op Niveau</h1>' +
    (I ? '<p>Je deed de instaptoets. Jij zit op <b>niveau ' + I.n + '</b>: ' + esc(NIVEAUS[I.n - 1].naam) + ', ' + esc(NIVEAUS[I.n - 1].titel.toLowerCase()) + '.</p><p class="zacht">Wil je verder oefenen? Vraag je ouder of verzorger om Verkeer te koppelen.</p>'
      : '<p class="zacht">Heb je een koppelcode van je ouder? Of doe eerst de gratis instaptoets.</p>') +
    '<button class="knop groot" id="gzWelkom">Ik heb een koppelcode</button>' + (I ? '' : '<button class="knop zacht" id="instap" style="margin-top:10px">Gratis instaptoets</button>') +
    (OPN_APP ? '' : '<p class="klein zacht" style="margin-top:14px">Voor ouders: op <a href="https://op-niveau.nl/">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>') + '</div>' + uitlegHtml() + '</div>';
  $('#gzWelkom').onclick = () => go('gezinKoppel');
  const t = $('#instap'); if (t) t.onclick = () => OPN_VAK.test.start();
}

// ---------- dashboard ----------
function schHome() {
  if (!S.naam) { go('welkom'); return; }
  const d = vandaag(), gedaan = Math.min(3, S.dag[d] || 0);
  const aan = aanbevolen();
  band(NIVEAUS[(S.niveau || 1) - 1].naam + ' · ' + NIVEAUS[(S.niveau || 1) - 1].titel, 'Hallo ' + esc(S.naam) + '!', 'Lees een korte les en oefen daarna. Zo word je stap voor stap een slimme verkeersdeelnemer.');
  let h = '<div class="wrap"><div class="dash"><div>';
  if (S.examendatum && !S.dicht.n3) {
    const n = Math.round((new Date(S.examendatum + 'T12:00') - new Date(d + 'T12:00')) / DAG);
    if (n >= 0) h += '<div class="kaart overhoring" style="margin-bottom:18px"><div class="rij"><div><span class="eyebrow">Verkeersexamen</span><h2 style="font-size:24px;margin-top:4px">Oefen voor je examen</h2><p class="zacht klein" style="margin:4px 0 0">Doe het proefexamen: 25 vragen, 16 goed is geslaagd.</p></div><span class="sp"></span><div class="aftel"><span class="n">' + n + '</span><span class="klein">' + (n === 0 ? 'vandaag is<br>het examen' : n === 1 ? 'dag tot<br>het examen' : 'dagen tot<br>het examen') + '</span></div><button class="knop" data-ex="vvn">Proefexamen</button></div></div>';
  }
  const nh = teHerhalen().length, nf = foutenNu().length;
  if (nh || nf) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">' + (nh ? 'Herhalen' : 'Leer van je fouten') + '</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + (nh ? nh + (nh === 1 ? ' vraag' : ' vragen') + ' om te herhalen' : nf + (nf === 1 ? ' vraag' : ' vragen') + ' die nog niet lukten') + '</h2><p class="zacht klein" style="margin:4px 0 0">' + (nh ? 'Zo onthoud je het echt.' : 'Oefen ze nog een keer, met uitleg.') + '</p></div><span class="sp"></span><button class="knop" id="fouten">Oefen nu</button></div></div>';
  if (!S.instap) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Instaptoets</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">Op welk niveau zit jij?</h2><p class="zacht klein" style="margin:4px 0 0">12 vragen. Daarna weet je waar je kunt beginnen.</p></div><span class="sp"></span><button class="knop zacht" id="instap">Doe de test</button></div></div>';
  if (aan) h += '<div class="kaart" style="margin-bottom:18px"><span class="eyebrow">Hier ga je verder</span><div class="rij" style="margin-top:6px"><div><h2 style="font-size:24px">' + esc(aan.naam) + '</h2><p class="zacht klein" style="margin:4px 0 0">' + NIVEAUS[aan.n - 1].naam + ' · ' + DOMNAAM[aan.d] + ' · ' + pctGekend(aan.items) + '% gekend</p></div><span class="sp"></span>' + (S.gelezen[aan.id] ? '' : '<button class="knop zacht" data-les="' + aan.id + '">Eerst de les</button>') + '<button class="knop" data-oef="' + aan.id + '">Oefenen</button></div><div style="margin-top:12px">' + balk(aan.items) + '</div></div>';
  h += '<div class="sectie">Niveaus <small>alles staat open, kies wat je wilt</small></div><div class="niveaus">';
  for (const N of NIVEAUS) {
    if (S.dicht['n' + N.nr]) continue; const ids = idsVanNiveau(N.nr);
    h += '<button class="niv' + (N.nr === S.niveau ? ' eigen' : '') + '" data-n="' + N.nr + '"><span class="nr">' + N.nr + '</span><span class="gr">' + N.naam + '</span><h3>' + N.titel + '</h3><span class="zacht klein">' + N.sub + '</span>' + (N.nr === S.niveau ? '<span class="tip">Jouw niveau</span>' : '') + '<span class="pctrij"><b>' + pctGevuld(ids) + '%</b><span class="zacht">' + ldVanNiveau(N.nr).length + ' lessen · ' + ids.length + ' vragen</span></span>' + balk(ids) + '</button>';
  }
  h += '</div><div class="legenda" style="margin-top:12px"><span><i style="background:var(--s0)"></i>nog niet geoefend</span><span><i style="background:var(--s1)"></i>bezig</span><span><i style="background:var(--s2)"></i>gekend</span><span><i style="background:var(--s3)"></i>beheerst</span></div>';
  const ex = Object.entries(EXAMENS).filter(([, e]) => !S.dicht['n' + e.niveau]);
  if (ex.length) h += '<div class="sectie">Proefexamens</div><div class="examens">' + ex.map(([k, e]) => '<button class="ld" data-ex="' + k + '"><span class="dom">' + NIVEAUS[e.niveau - 1].naam + '</span><b>' + e.naam + '</b><small>' + e.aantal + ' vragen' + (e.minuten ? ' · ' + Math.round(e.minuten * (leesSteun() ? 1.5 : 1)) + ' minuten' : '') + ' · geslaagd bij ' + e.goed + ' goed</small>' + (S.best['ex:' + k] != null ? '<small>Beste score: ' + S.best['ex:' + k] + ' goed</small>' : '') + (S.stempel['ex:' + k] ? '<span class="stempel">GESLAAGD</span>' : '') + '</button>').join('') + '</div>';
  h += '</div><aside style="display:flex;flex-direction:column;gap:18px"><div class="kaart"><span class="eyebrow">Dagmissie</span><p style="margin:6px 0 10px">Doe vandaag drie oefenrondes. Dat is goed voor 30 extra punten.</p><div class="stip">' + [0, 1, 2].map(i => '<i class="' + (i < gedaan ? 'aan' : '') + '"></i>').join('') + '</div></div>' +
    '<div class="kaart"><span class="eyebrow">Sterren</span><div class="sterren" style="margin:8px 0">' + Array.from({ length: 10 }, (_, i) => ster(i < S.sterren % 10 || (S.sterren && S.sterren % 10 === 0))).join('') + '</div><p class="klein zacht" style="margin:0">' + S.meter + ' van de ' + PER_STER + ' punten tot je volgende ster. Je hebt er ' + S.sterren + '.</p></div>' +
    '<div class="kaart"><span class="eyebrow">Wat ken je al?</span><p class="klein zacht" style="margin:4px 0 0">Tot en met jouw niveau</p><div class="cats" style="margin-top:10px">' + DOMEINEN.map(([dm, n]) => { const ids = idsVanDomein(dm, Math.max(S.niveau || 1, 1)); return ids.length ? '<div class="cat"><b>' + n + '</b>' + balk(ids) + '<span>' + pctGekend(ids) + '%</span></div>' : ''; }).join('') + '</div></div></aside></div></div>';
  app().innerHTML = h;
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { piep('tik'); go('niveau', +b.dataset.n); });
  document.querySelectorAll('[data-les]').forEach(b => b.onclick = () => { piep('tik'); go('les', b.dataset.les); });
  document.querySelectorAll('[data-oef]').forEach(b => b.onclick = () => { piep('tik'); startRonde(LD[b.dataset.oef], 'oef'); });
  document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { piep('tik'); startExamen(b.dataset.ex); });
  const fo = $('#fouten'); if (fo) fo.onclick = () => { piep('tik'); OPN_VAK.herhaal(); };
  const ins = $('#instap'); if (ins) ins.onclick = () => { piep('tik'); startInstap(); };
}

// ---------- niveau ----------
function schNiveau(n) {
  const N = NIVEAUS[n - 1]; if (S.dicht['n' + n]) { go('home'); return; }
  const ids = idsVanNiveau(n);
  band(N.naam, N.titel, N.sub);
  let h = '<div class="wrap"><div class="rij" style="margin-bottom:14px"><button class="terug" data-terug>← Terug</button><span class="sp"></span><span class="chip">' + pctGevuld(ids) + '% gevuld</span></div>';
  if (n !== S.niveau) h += '<div class="rij" style="margin-bottom:14px"><button class="knop klein zacht" id="mijn">Dit is mijn niveau</button></div>';
  for (const [dm, dn] of DOMEINEN) {
    const lds = ldVanNiveau(n).filter(l => l.d === dm && !ldDicht(l)); if (!lds.length) continue;
    h += '<div class="sectie">' + dn + '</div><div class="lds">' + lds.map(l => '<button class="ld" data-ld="' + l.id + '"><b>' + esc(l.naam) + '</b><small>' + l.items.length + ' vragen · ' + pctGekend(l.items) + '% gekend' + (S.gelezen[l.id] ? ' · les gelezen' : '') + '</small>' + balk(l.items) + (S.stempel[l.id] ? '<span class="stempel">TOETS GEHAALD</span>' : '') + '</button>').join('') + '</div>';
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
    '<div class="kaart"><span class="eyebrow">Oefenen</span><p class="klein" style="margin:6px 0 10px">' + ld.items.length + ' vragen. Wat je fout doet, komt vaker terug. Na een paar dagen vragen we het nog eens, zodat je het echt onthoudt.</p><div class="pctrij"><b>' + pctGekend(ld.items) + '%</b><span class="zacht">gekend</span></div>' + balk(ld.items) +
    '<div class="rij" style="margin-top:12px"><button class="knop" id="oef">Slim oefenen</button><button class="knop zacht" id="toets">Toets</button></div><p class="klein zacht" style="margin:10px 0 0">' + (S.stempel[ld.id] ? 'Je hebt de toets gehaald. Je mag hem altijd opnieuw doen.' : 'Bij de toets krijg je pas aan het eind je uitslag. Met 80% goed haal je een stempel.') + '</p></div></div></div></div>';
  app().innerHTML = h;
  S.gelezen[id] = true; bewaar();
  document.querySelector('[data-terug]').onclick = () => go('niveau', ld.n);
  $('#lees').onclick = () => { const was = S.stem; S.stem = true; zeg(ld.les.join(' ')); S.stem = was; };
  $('#oef').onclick = () => startRonde(ld, 'oef');
  $('#toets').onclick = () => startRonde(ld, 'toets');
}

/* ===== Oefenen, toetsen, proefexamens, uitslag en ouderhoek ===== */
function startRonde(ld, soort) {
  const lijst = soort === 'toets' ? zonderTweelingen(schud(ld.items.filter(losseVraag))).slice(0, 12) : kiesRonde(ld.items, 10);
  R = { soort, ld, lijst, i: 0, antw: [], naam: (soort === 'toets' ? 'Toets: ' : '') + ld.naam };
  go('spel');
}
function startExamen(k) {
  const ex = EXAMENS[k];
  R = { soort: 'examen', ex, exk: k, lijst: kiesExamen(ex), i: 0, antw: [], naam: ex.naam, eind: ex.minuten ? Date.now() + ex.minuten * 60e3 * (leesSteun() ? 1.5 : 1) : 0 };   // dyslexiemodus: 50% extra tijd (CBR: 30 -> 45 min)
  go('spel');
}
function optieHtml(o) { return o.startsWith('bord:') ? bordSvg(o.slice(5)) : esc(o); }
function schSpel() {
  if (!R) { go('home'); return; }
  const id = R.lijst[R.i], q = VRAGEN[id], t = q.t || 'mk';
  if (!R.volg) R.volg = {};
  let volg = R.volg[R.i];
  if (!volg) {
    volg = t === 'wn' || t === 'film' ? q.o.map((_, k) => k) : schud(q.o ? q.o.map((_, k) => k) : []);
    if (t === 'volg' && volg.length > 1 && volg.every((k, i) => k === i)) volg.push(volg.shift());
    R.volg[R.i] = volg;
  }
  const allesBord = q.o && q.o.every(o => o.startsWith('bord:'));
  const metBeeld = !!q.beeld;
  const stappen = Array.from({ length: R.soort === 'instap' ? INSTAP_BLOK * INSTAP_BLOKKEN : R.lijst.length }, (_, k) => '<i class="' + (k < R.antw.length ? (R.soort === 'oef' ? (R.antw[k].goed ? 'ok' : 'x') : 'ok') : k === R.i ? 'nu' : '') + '"></i>').join('');
  let vak;
  if (t === 'in') vak = '<div class="invul"><input id="invul" inputmode="' + (q.getal === false ? 'text' : 'decimal') + '" autocomplete="off" aria-label="Jouw antwoord" placeholder="Jouw antwoord">' + (q.eenheid ? '<span class="eenheid">' + esc(q.eenheid) + '</span>' : '') + '</div><div class="rij"><button class="knop" id="check">Controleer</button></div>';
  else if (t === 'klik') vak = /tik/i.test(q.v) ? '' : '<p class="zacht klein" style="margin:0">Tik op ' + (q.wat || 'de goede weggebruiker') + ' in de tekening.</p>';
  else {
    vak = '<div class="opties' + (allesBord ? ' borden' : '') + (t === 'wn' ? ' wn' : '') + '">' + volg.map((k, nr) => '<button class="optie" data-k="' + k + '" aria-label="Antwoord ' + (nr + 1) + '"' + (t === 'mm' ? ' aria-pressed="false"' : '') + '>' + (t === 'mm' ? '<span class="vink" aria-hidden="true"></span>' : t === 'volg' ? '<span class="lt" aria-hidden="true"></span>' : '') + '<span>' + (t === 'film' ? '<b class="filmlt">' + FILMS[q.film].opties[k][0] + '</b> ' : '') + optieHtml(q.o[k]) + '</span></button>').join('') + '</div>';
    if (t === 'mm' || t === 'volg') vak += '<div class="rij">' + (t === 'volg' ? '<button class="knop zacht" id="opnieuw">Opnieuw</button>' : '') + '<button class="knop" id="check" disabled>Controleer</button></div>';
  }
  if (t === 'film') vak = '<p class="soortuitleg" id="filmtip">Kijk goed. Het filmpje stopt bij de vraag. Daarna kies je.</p>' + vak.replace('<div class="opties', '<div class="opties wacht');
  const uitleg = SOORTUITLEG[t] && t !== 'klik' && t !== 'in' ? '<p class="soortuitleg">' + SOORTUITLEG[t] + '</p>' : '';
  let h = '<div class="wrap"><div class="spelkop"><button class="terug" id="stop">✕ Stoppen</button><div class="voortgang">' + stappen + '</div>' + (R.eind ? '<span class="klok" id="klok"></span>' : '<span class="zacht klein">' + (R.i + 1) + ' / ' + R.lijst.length + '</span>') + '</div>' +
    (t === 'film' ? '<div class="filmvak' + (filmStaand() ? ' staand' : '') + '"><video id="film" src="' + (filmStaand() ? q.bronStaand : q.bron) + '" poster="' + (filmStaand() ? q.posterStaand : q.poster) + '" playsinline controls preload="auto" aria-label="Filmpje: ' + esc(FILMS[q.film].les) + '"></video></div>' : '') +
    '<div class="vraagvak' + (metBeeld ? '' : ' zonder') + (t === 'klik' ? ' klikvak' : '') + '">' + (metBeeld ? '<div id="beeld">' + beeldSvg(q.beeld) + '</div>' : '') +
    '<div style="display:flex;flex-direction:column;gap:14px"><div><div class="rij" style="margin-bottom:6px"><span class="eyebrow">' + esc(R.naam) + '</span><span class="sp"></span>' + (t === 'film' ? '' : '<button class="voorlees" id="lees">🔊</button>') + '</div><h2 class="vraag">' + esc(q.v) + '</h2>' + (q.sub ? '<p class="sub">' + esc(q.sub) + '</p>' : '') + uitleg + '</div>' +
    vak + '<div id="na"></div></div></div></div>';
  app().innerHTML = h;
  $('#stop').onclick = () => { R = null; go('home'); };
  // Voorleestekst: vraag, soortuitleg en antwoorden. Verkeersborden lezen we niet voor (dat is juist wat je moet herkennen).
  const leesTekst = () => [q.v, q.sub || '', SOORTUITLEG[t] || '', t === 'in' || t === 'klik' ? '' : volg.map(k => q.o[k].startsWith('bord:') ? '' : q.o[k]).filter(Boolean).join('. ')].filter(Boolean).join(' ');
  if ($('#lees')) $('#lees').onclick = () => { const was = S.stem; S.stem = true; zeg(leesTekst()); S.stem = was; };
  if (R.eind) { const tik = () => { const s = Math.max(0, Math.round((R.eind - Date.now()) / 1000)); const k = $('#klok'); if (k) k.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(R.klok); klaar(); } }; R.klok = setInterval(tik, 1000); tik(); }
  let beantwoord = false;
  const knoppen = () => document.querySelectorAll('[data-k]');
  // Hint voor de uitleg (thread 16): bij oefenen krijg je na je eerste fout een hint en nog één kans. Daarna pas de uitleg.
  // Geen hint bij waar/niet waar, filmpjes, meerkeuze met twee antwoorden en buiten het oefenen (toets, examen, instaptoets).
  const geefHint = keuze => {
    if (R.soort !== 'oef' || t === 'wn' || t === 'film' || (t === 'mk' && q.o.length < 3)) return false;
    const tekst = hintTekst(q, t, keuze);
    if (!tekst) return false;
    R.hint = R.hint || {}; R.hint[R.i] = true;
    noteer(id, false); bewaar();   // de eerste poging telt als fout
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
    R.antw.push(tweede ? { id, goed, keuze, hulp: true } : { id, goed, keuze });
    knoppen().forEach(b => { b.disabled = true; if (R.soort === 'oef') b.classList.remove('aan'); });
    document.querySelectorAll('#check,#opnieuw,#invul').forEach(b => b.disabled = true);
    document.querySelectorAll('[data-wie]').forEach(g => { g.classList.remove('klikbaar'); g.removeAttribute('tabindex'); g.onclick = null; });
    if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => { if (+b.dataset.k === keuze) b.classList.add('gekozen'); });
    if (t === 'film') filmVerder(q);
    if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (g) g.classList.add('gekozen'); }
    if (R.soort === 'oef') {
      if (!tweede) noteer(id, goed); if (goed) punten(tweede ? 5 : 10);   // na een hint telt de vraag niet als gekend (al als fout genoteerd)
      if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => { if (+b.dataset.k === q.a) b.classList.add('goed'); else if (+b.dataset.k === keuze) b.classList.add('fout'); });
      if (t === 'mm') knoppen().forEach(b => { const k = +b.dataset.k, isGoed = q.a.includes(k), gekozen = keuze.includes(k); if (gekozen) b.classList.add('vinkt'); if (isGoed) b.classList.add(gekozen ? 'goed' : 'gemist'); else if (gekozen) b.classList.add('fout'); });
      if (t === 'volg') knoppen().forEach(b => { const k = +b.dataset.k; b.classList.add(keuze[k] === k ? 'goed' : 'fout'); b.querySelector('.lt').textContent = k + 1; });
      if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[q.a] + '"]'); if (g) g.classList.add('isgoed'); if (!goed) { const f = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (f) f.classList.add('isfout'); } }
      if (t === 'in') $('#invul').classList.add(goed ? 'goed' : 'fout');
      piep(goed ? 'goed' : 'fout');
      const wat = goed ? (t === 'film' ? 'Goed zo! Kijk hoe het verder gaat.' : tweede ? 'Goed zo! Nu klopt het.' : 'Goed zo!') : t === 'film' ? 'Niet goed. Kijk in het filmpje hoe het zit.' : t === 'mk' || t === 'wn' ? 'Niet goed. Het goede antwoord is groen.' : t === 'volg' ? 'Niet goed. De goede volgorde is: ' + goedTekst(q) + '.' : t === 'mm' ? 'Niet helemaal. Goed is: ' + goedTekst(q) + '.' : t === 'in' ? 'Niet goed. Het goede antwoord is ' + goedTekst(q) + '.' : 'Niet goed. Het goede antwoord is ' + esc(q.o[q.a]) + '.';
      $('#na').innerHTML = '<div class="uitleg ' + (goed ? 'goed' : 'fout') + '"><b>' + wat + '</b><br>' + esc(q.u || '') + '</div><div class="rij" style="margin-top:12px"><button class="knop" id="verder">' + (R.i + 1 < R.lijst.length ? 'Volgende' : 'Klaar') + '</button></div>';
      if (leesSteun()) zeg(((goed ? (tweede ? 'Goed zo! Nu klopt het.' : 'Goed zo!') : 'Niet goed.') + ' ' + (q.u || '')).trim());   // dyslexiemodus: ook de uitleg voorlezen
      bewaar(); $('#verder').focus(t === 'film' ? { preventScroll: true } : undefined); $('#verder').onclick = volgende;
    } else { setTimeout(volgende, 250); }
  };
  R.kies = kies; // ook voor de rooktest
  if (t === 'film') filmSpeler(q, () => beantwoord);
  if (t === 'mk' || t === 'wn' || t === 'film') knoppen().forEach(b => b.onclick = () => kies(+b.dataset.k));
  if (t === 'mm') {
    const gekozen = new Set();
    knoppen().forEach(b => b.onclick = () => { const k = +b.dataset.k; gekozen.has(k) ? gekozen.delete(k) : gekozen.add(k); b.classList.toggle('aan', gekozen.has(k)); b.setAttribute('aria-pressed', gekozen.has(k)); $('#check').disabled = !gekozen.size; });
    $('#check').onclick = () => kies([...gekozen].sort());
  }
  if (t === 'volg') {
    let rij = [];
    const toon = () => { knoppen().forEach(b => { const p = rij.indexOf(+b.dataset.k); b.classList.toggle('aan', p >= 0); b.querySelector('.lt').textContent = p >= 0 ? p + 1 : ''; }); $('#check').disabled = rij.length < q.o.length; };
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
  if (t === 'klik') document.querySelectorAll('#beeld [data-wie]').forEach(g => {
    const k = q.o.indexOf(g.dataset.wie); if (k < 0) return;
    g.classList.add('klikbaar'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Weggebruiker ' + g.dataset.wie);
    g.onclick = () => kies(k); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(k); } };
  });
  document.onkeydown = e => {
    if (SCHERM !== 'spel') return;
    if (!beantwoord && (t === 'mk' || t === 'wn' || t === 'film') && !document.querySelector('.opties.wacht') && /^[1-4]$/.test(e.key) && volg[+e.key - 1] != null) { const b = document.querySelector('[data-k="' + volg[+e.key - 1] + '"]'); if (!b || !b.disabled) kies(volg[+e.key - 1]); }
    else if (!beantwoord && t === 'wn' && /^[wWnN]$/.test(e.key)) kies(/w/i.test(e.key) ? 0 : 1);
    else if (!beantwoord && t === 'klik' && /^[a-dA-D]$/.test(e.key) && q.o.includes(e.key.toUpperCase())) kies(q.o.indexOf(e.key.toUpperCase()));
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
  const open = () => { if (!opties.classList.contains('wacht')) return; opties.classList.remove('wacht'); const tip = $('#filmtip'); if (tip) tip.textContent = 'Het filmpje staat stil. Kies je antwoord.'; };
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
  if (t === 'klik') return LD[q.ld] && LD[q.ld].d === 'V' ? 'Kijk eerst wie er van rechts komt.' : 'Kijk nog eens goed naar de tekening.';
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
  if (t === 'klik') { const g = document.querySelector('[data-wie="' + q.o[keuze] + '"]'); if (g) { g.classList.add('isfout'); g.classList.remove('klikbaar'); g.onclick = null; g.removeAttribute('tabindex'); } }
}
function volgende() { if (!R) return; noodrem(); instapVerder(); R.i++; if (R.i >= R.lijst.length) klaar(); else go('spel'); }
function klaar() {
  if (!R || R.klaar) return; R.klaar = true; if (R.klok) clearInterval(R.klok);
  const goed = R.antw.filter(a => a.goed).length, van = R.lijst.length;
  if (R.soort === 'instap') { for (const a of R.antw) if (!a.goed) noteer(a.id, false); instapKlaar(); bewaar(); sync(); go('uitslag'); return; }
  if (R.soort !== 'oef') {
    for (const a of R.antw) a.goed ? toetsGoed(a.id) : noteer(a.id, false);
    const pct = goed / van; const naam = R.soort === 'examen' ? R.ex.naam : 'Toets ' + R.ld.naam;
    R.gehaald = R.soort === 'examen' ? goed >= R.ex.goed : pct >= 0.8;
    const sk = R.soort === 'examen' ? 'ex:' + R.exk : R.ld.id;
    if (R.gehaald && !S.stempel[sk]) { S.stempel[sk] = vandaag(); punten(R.soort === 'examen' ? 100 : 50); }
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
  else if (R.soort === 'oef') { kop = goed + ' van de ' + van + ' goed'; tekst = goed === van ? 'Alles goed! Knap gedaan.' : 'Wat fout ging, komt de volgende keer vaker terug.'; }
  else if (R.soort === 'examen') { kop = R.gehaald ? 'Geslaagd!' : 'Nog niet geslaagd'; tekst = goed + ' van de ' + van + ' goed. Je had er ' + R.ex.goed + ' nodig.' + (niet ? ' ' + niet + ' vragen had je niet meer gemaakt.' : ''); }
  else { kop = R.gehaald ? 'Toets gehaald!' : 'Toets nog niet gehaald'; tekst = goed + ' van de ' + van + ' goed. Met 80% goed haal je de stempel.'; }
  let h = '<div class="wrap" style="max-width:980px"><div class="kaart" style="text-align:center"><span class="eyebrow">' + esc(R.naam) + '</span><h1 style="font-size:34px;margin:6px 0">' + kop + '</h1><p class="zacht" style="margin:0 0 14px">' + tekst + '</p><div class="rij" style="justify-content:center">' +
    (R.soort === 'instap' ? '' : R.ld ? '<button class="knop" id="nog">Nog een ronde</button><button class="knop zacht" id="les">Terug naar de les</button>' : R.exk ? '<button class="knop" id="nogex">Nog een keer</button>' : '') + (fout.length && R.soort !== 'oef' && (!gezinAan() || S.gezin) ? '<button class="knop" id="oeffout">Oefen je fouten</button>' : '') + '<button class="knop zacht" id="thuis">Naar het begin</button></div></div>';
  if (fout.length && R.soort !== 'oef') h += '<div class="sectie">Dit ging fout</div><div class="fouten">' + fout.map(a => { const q = VRAGEN[a.id]; return '<div class="kaart"><div class="rij" style="align-items:flex-start;gap:16px">' + (q.beeld ? '<div style="flex:0 0 min(300px,100%)">' + beeldSvg(q.beeld) + '</div>' : '') + '<div style="flex:1;min-width:220px"><b>' + esc(q.v) + '</b>' + (q.sub ? '<p class="sub" style="font-size:15px">' + esc(q.sub) + '</p>' : '') + '<p class="klein" style="margin:8px 0 4px">Jouw antwoord: ' + antwTekst(q, a.keuze) + '</p><p class="klein" style="margin:0 0 8px">Goed antwoord: <b>' + goedTekst(q) + '</b></p><div class="uitleg fout" style="font-size:15px">' + esc(q.u || '') + '</div></div></div></div>'; }).join('') + '</div>';
  h += '</div>';
  app().innerHTML = h;
  if (STERWACHT) { const n = STERWACHT; STERWACHT = 0; setTimeout(() => { piep('ster'); toast(n > 1 ? n + ' nieuwe sterren!' : 'Je hebt een nieuwe ster!'); }, 200); }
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
  h += '<div class="kaart"><span class="eyebrow">Voortgang van ' + esc(S.naam) + '</span><table style="margin-top:8px"><tr><th>Niveau</th><th>Lessen gelezen</th><th>Gekend</th><th></th></tr>' + NIVEAUS.map(N => { const lds = ldVanNiveau(N.nr), ids = idsVanNiveau(N.nr); return '<tr><td><b>' + N.naam + '</b> · ' + N.titel + '</td><td>' + lds.filter(l => S.gelezen[l.id]).length + ' / ' + lds.length + '</td><td>' + pctGekend(ids) + '%</td><td style="min-width:120px">' + balk(ids) + '</td></tr>'; }).join('') + '</table>' +
    '<div class="rij" style="margin-top:12px"><label class="klein">Niveau van uw kind <select class="invoer" id="niv" style="width:auto;font-size:16px;padding:6px">' + NIVEAUS.map(N => '<option value="' + N.nr + '"' + (N.nr === S.niveau ? ' selected' : '') + '>' + N.naam + '</option>').join('') + '</select></label></div></div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Verkeersexamen groep 7</span><p class="klein">Weet u de datum van het verkeersexamen? Dan ziet uw kind een aftelling en een knop naar het proefexamen.</p><div class="rij"><input type="date" id="exd" class="invoer" style="width:auto;font-size:16px;padding:8px" value="' + esc(S.examendatum || '') + '"><button class="knop klein" id="exok">Bewaren</button>' + (S.examendatum ? '<button class="knop klein zacht" id="exweg">Weghalen</button>' : '') + '</div></div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Onderdelen dichtzetten</span><p class="klein">Alles staat open. Zet hier dicht wat uw kind (nog) niet moet zien.</p>' + NIVEAUS.map(N => '<details style="margin:8px 0"><summary><label><input type="checkbox" data-dicht="n' + N.nr + '" ' + (S.dicht['n' + N.nr] ? '' : 'checked') + '> <b>' + N.naam + '</b> · ' + N.titel + '</label></summary><div class="vinkjes" style="max-height:none">' + ldVanNiveau(N.nr).map(l => '<label><input type="checkbox" data-dicht="' + l.id + '" ' + (S.dicht[l.id] ? '' : 'checked') + '> ' + esc(l.naam) + '</label>').join('') + '</div></details>').join('') + '</div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Toetsen en proefexamens</span>' + (S.toetsen.length ? '<table style="margin-top:8px"><tr><th>Datum</th><th>Onderdeel</th><th>Goed</th><th></th></tr>' + S.toetsen.slice().reverse().map(t => '<tr><td>' + nlDatum(t.datum) + '</td><td>' + esc(t.naam) + '</td><td>' + t.goed + ' / ' + t.van + '</td><td>' + (t.gehaald ? '<b style="color:var(--goed)">gehaald</b>' : 'nog niet') + '</td></tr>').join('') + '</table>' : '<p class="zacht klein">Nog geen toetsen gemaakt.</p>') + '</div>';
  h += '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Waar het op gebaseerd is</span><p class="klein">De lessen volgen de kerndoelen voor verkeer: in de basisschool kerndoel 35 (en het nieuwe kerndoel 28E: "neemt op een veilige en verantwoorde wijze deel aan het verkeer"), in de onderbouw van het voortgezet onderwijs kerndoel 35 en 42. Niveau 3 bereidt voor op het theoretisch verkeersexamen van groep 7, niveau 6 op het theorie-examen voor de bromfiets (rijbewijs AM). De regels komen uit het Reglement verkeersregels en verkeerstekens (RVV 1990). Alle tekeningen zijn zelf gemaakt.</p></div>';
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
  R.rem = true; S.park = S.park || {}; S.park[R.ld.id] = Date.now() + NOODREM_DAGEN * DAG; bewaar();
  const rest = kanAl(R.ld, new Set(R.lijst));
  R.lijst = R.lijst.slice(0, R.i + 1).concat(spreidVormen(rest));
  toast('Even iets anders. Dit oefenen we over een paar dagen weer.');
  return true;
}

// ---------- leer van je fouten ----------
// Wat bij een toets, proefexamen of instaptoets fout ging, en wat bij het oefenen nog niet lukt (fout en daarna nog niet goed).
function foutenNu() { return Object.keys(S.w).filter(id => VRAGEN[id] && losseVraag(id) && S.w[id].f > 0 && stap(id) === 1 && S.w[id].r === 0 && !ldDicht(LD[VRAGEN[id].ld])); }
function teHerhalen() { return Object.keys(S.w).filter(id => VRAGEN[id] && !VRAGEN[id].bij && isDue(id) && !ldDicht(LD[VRAGEN[id].ld])); }
function startFouten(ids) {
  ids = spreidVormen(zonderTweelingen(schud(ids.filter(id => VRAGEN[id] && losseVraag(id)))).slice(0, 10));
  if (!ids.length) { toast('Er staan geen fouten klaar. Goed bezig!'); return; }
  R = { soort: 'oef', fouten: true, ld: null, lijst: ids, i: 0, antw: [], naam: 'Leer van je fouten' };
  go('spel');
}
function startHerhaal() {
  const ids = spreidVormen(zonderTweelingen(schud(teHerhalen())).slice(0, 10));
  if (!ids.length) { startFouten(foutenNu()); return; }
  R = { soort: 'oef', fouten: true, ld: null, lijst: ids, i: 0, antw: [], naam: 'Herhalen' };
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
  return spreidVormen(uit);
}
function startInstap() {
  const n = Math.min(6, Math.max(1, S.niveau || 1));
  R = { soort: 'instap', instap: { start: n, n, blok: 0, uitslag: [] }, lijst: instapBlok(n, new Set()), i: 0, antw: [], naam: 'Instaptoets' };
  go('spel');
}
// na elk blok van 4: het volgende blok kiezen. Geeft true als de ronde verder gaat.
function instapVerder() {
  if (!R || R.soort !== 'instap' || (R.i + 1) % INSTAP_BLOK) return false;
  const I = R.instap, blok = R.antw.slice(-INSTAP_BLOK), goed = blok.filter(a => a.goed).length;
  I.uitslag.push({ n: I.n, goed }); I.blok++;
  if (I.blok >= INSTAP_BLOKKEN) return false;
  const volgend = goed >= 3 ? Math.min(6, I.n + 1) : goed <= 1 ? Math.max(1, I.n - 1) : I.n;
  const al = new Set(R.lijst); let nieuw = instapBlok(volgend, al);
  if (!nieuw.length) nieuw = instapBlok(I.n, al);
  I.n = volgend; R.lijst = R.lijst.concat(nieuw);
  return true;
}
function instapKlaar() {
  const I = R.instap, gehaald = I.uitslag.filter(b => b.goed >= 3).map(b => b.n);
  const n = gehaald.length ? Math.max(...gehaald) : Math.max(1, I.start - 1);
  const d = DOMEINEN.map(([dm]) => { const a = R.antw.filter(x => VRAGEN[x.id].ld && LD[VRAGEN[x.id].ld].d === dm); return a.length ? Math.round(100 * a.filter(x => x.goed).length / a.length) : null; });
  S.instap = { n, d, t: Date.now() }; S.niveau = n; R.instapN = n;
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
  slim() { const ld = aanbevolen(); if (ld) startRonde(ld, 'oef'); },
  herhaal() { if (teHerhalen().length) startHerhaal(); else if (foutenNu().length) startFouten(foutenNu()); else this.slim(); },
  test: {
    uitslagScherm: 'uitslag', wat: 'instaptoets',
    heeftAccount() { return !!(S && !S.opnTest && (S.gezin || (!gezinAan() && S.naam))); },
    isTest() { return !!(S && S.opnTest); },
    start() { S = nieuweToestand(); Object.assign(S, { naam: 'Gast', opnTest: true }); bewaar(); go('instapKlas'); },
    klaar() { return !!(S && S.opnTest && S.instap); },
    mag(scherm) { return ['instapKlas', 'spel', 'uitslag'].includes(scherm); },
    uitslag() { const I = S.instap || {}; return { n: OPN_SCHAAL[I.n] || 0, delen: DOMEINEN.map(([, naam], k) => [naam, I.d && I.d[k] != null ? I.d[k] + '% goed' : '–']).filter(x => x[1] !== '–') }; }
  }
};
// groep of klas kiezen voor de instaptoets (zonder naam: de gratis test is anoniem)
function schInstapKlas() {
  band('Gratis instaptoets', 'Hoe goed ken jij het verkeer?', '12 vragen. Daarna weet je op welk niveau je zit.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Instaptoets</span><h2>In welke groep of klas zit je?</h2>' + klasKeuze() +
    '<button class="knop groot" id="ok">Start de instaptoets</button></div></div>';
  $('#ok').onclick = () => { const n = klasNiveau(); if (!n) return; S.niveau = n; bewaar(); startInstap(); };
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

/* ===== Ouderomgeving Op Niveau: koppelen met een ouderaccount, voortgang bewaren, abonnement =====
   Staat uit zolang GEZIN.url leeg is (zoals nu): dan werkt de app helemaal op het apparaat, zoals altijd.
   Bij de lancering vul je GEZIN.url in (of zet je window.GEZIN_URL). Dan:
   - koppelt een kind de app met de koppelcode uit het ouderportaal (link ...?koppel=ABCD-EFGH),
   - gaat de voortgang naar de ouderomgeving (functie app?app=verkeer) en terug naar andere apparaten,
   - stopt het oefenen netjes als het abonnement afloopt; niets gaat verloren. */
const GEZIN = { url: (typeof window !== 'undefined' && 'GEZIN_URL' in window) ? window.GEZIN_URL : 'https://pgdnappzbdlukhtjpkhk.supabase.co', portaal: 'https://op-niveau.nl/account.html', app: 'verkeer' };
const GEZIN_SLEUTEL_OUTBOX = 'verkeeropniveau-outbox';
const GEZIN_KOPPEL = (() => { try { return (new URLSearchParams(location.search).get('koppel') || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12); } catch (e) { return ''; } })();
let syncStatus = '', syncFout = '', _syncBezig = null, _vuil = false;

const gezinAan = () => !!GEZIN.url;
const gezinUrl = () => GEZIN.url.replace(/\/$/, '') + '/functions/v1/app?app=' + GEZIN.app;
function gezinToegang() { if (!S.gezin) return true; const t = S.toegang; return !t || (t.ok !== false && (!t.tot || Date.now() < t.tot)); }
function gezinBlok(naam) { return S.gezin && !gezinToegang() && !['gezinGesloten', 'gezinKoppel', 'welkom'].includes(naam) ? 'gezinGesloten' : naam; }

// ---------- outbox met antwoorden (blijft bewaard tot de server ze heeft) ----------
function outbox() { try { return JSON.parse(localStorage.getItem(GEZIN_SLEUTEL_OUTBOX) || '[]'); } catch (e) { return []; } }
function zetOutbox(l) { try { localStorage.setItem(GEZIN_SLEUTEL_OUTBOX, JSON.stringify(l.slice(-1000))); } catch (e) { } }
function gezinEvent(e) {
  if (!S.gezin) return;
  const l = outbox(); l.push(Object.assign({ eid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), tijd: Date.now() }, e)); zetOutbox(l);
}
function gezinVuil() { _vuil = true; }

// ---------- samenvoegen (zelfde regels als de server: nieuwste wint, tellers het hoogste) ----------
const GZ_MAX = new Set(['pt', 'sterren', 'g', 'f']);
function gzMerge(a, b, k) {
  if (a === undefined || a === null) return b; if (b === undefined || b === null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const ab = a.concat(b);
    if (ab.length && ab.every(x => x && typeof x === 'object' && (x.id || x.eid))) { const s = new Set(), u = []; ab.reverse().forEach(x => { const key = x.id || x.eid; if (!s.has(key)) { s.add(key); u.unshift(x); } }); return u; }
    return b;
  }
  if (typeof a === 'object' && typeof b === 'object') { const o = {}; for (const x of Object.keys(a).concat(Object.keys(b))) if (!(x in o)) o[x] = gzMerge(a[x], b[x], x); return o; }
  if (typeof a === 'number' && typeof b === 'number' && GZ_MAX.has(k)) return Math.max(a, b);
  return b;
}
function gezinNeemOver(staat) {
  if (!staat || typeof staat !== 'object') return;
  const eigen = { pin: S.pin, stem: S.stem, gezin: S.gezin, toegang: S.toegang };
  const [oud, nieuw] = (S.upd || 0) <= (staat.upd || 0) ? [S, staat] : [staat, S];
  const m = gzMerge(oud, nieuw); m.upd = Math.max(S.upd || 0, staat.upd || 0);
  for (const k of ['id', 'klas']) delete m[k];
  S = Object.assign(nieuweToestand(), m, eigen, { naam: staat.naam || S.naam });
  try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { }
}
function teVersturen() { const o = Object.assign({}, S); for (const k of ['pin', 'gezin', 'toegang', 'stem', 'opnTest']) delete o[k]; return o; }

async function gezinPost(d) {
  const r = await fetch(gezinUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  let j = {}; try { j = await r.json(); } catch (e) { }
  if (!r.ok || j.fout) { const f = new Error(j.fout || j.error || ('Fout ' + r.status)); f.status = r.status; throw f; }
  return j;
}
function gezinStand(t) { if (!t) return; const was = gezinToegang(); S.toegang = { ok: !!t.ok, tot: t.tot ? +new Date(t.tot) || t.tot : 0, status: t.status || '' }; try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { } return was; }

// ---------- koppelen ----------
// Koppelen in één keer: het startscherm op op-niveau.nl geeft de apparaatsleutel van dit vak mee in het #-deel (#opnk=id.sleutel).
// Is dit apparaat nog niet gekoppeld, dan haalt het vak daarmee naam, groep en voortgang op. De sleutel verloopt niet.
let GEZIN_SLEUTEL = (() => { try {
  const m = /[#&]opnk=([0-9a-fA-F-]{8,40})\.([A-Za-z0-9_-]{16,100})/.exec(decodeURIComponent(location.hash || ''));
  if (!m) return null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
  return { i: m[1], t: m[2] };
} catch (e) { return null; } })();
async function gezinKoppel(code) {
  const sl = !String(code || '').trim() && GEZIN_SLEUTEL;
  let j; try { j = await gezinPost(sl ? { actie: 'koppel', id: sl.i, token: sl.t } : { actie: 'koppel', code }); } catch (e) { GEZIN_SLEUTEL = null; throw e; }
  S.gezin = { id: j.id, code: j.code, naam: j.naam, klas: j.klas };
  S.naam = j.naam || S.naam; delete S.opnTest;
  if (j.staat) gezinNeemOver(j.staat);
  delete S.opnTest;
  // nieuw op dit apparaat en nog geen niveau: begin bij de groep uit het startscherm (OPN_GROEP) of uit het ouderaccount
  if (!j.staat && !S.instap) { const g = globalThis.OPN_GROEP || (/groep\s*(\d)/i.exec(String(j.klas || '')) || [])[1]; const i = Math.max(0, Math.min(9, (+g || 0) - 3)); if (+g >= 3) S.niveau = KLASSEN[i][1]; }
  if (j.steun) steunVanServer(j.steun);
  gezinStand(j.toegang); S.upd = Date.now(); bewaar(); _vuil = true;
  try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { }
  return j;
}
function schGezinKoppel() {
  band('Ouderaccount', 'Koppel dit apparaat', 'Met de koppelcode uit het ouderportaal bewaar je je voortgang veilig, ook op andere apparaten.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Koppelen</span><h2>Typ de koppelcode</h2><p class="zacht">Je ouder maakt de code in het ouderportaal. Hij is 7 dagen geldig.</p>' +
    '<input class="invoer" id="gzCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH" maxlength="12" value="' + esc(GEZIN_KOPPEL) + '">' +
    '<div class="rij" style="margin-top:12px"><button class="knop" id="gzStart">Koppelen</button>' + (S.naam ? '<button class="terug" id="gzTerug">← Terug</button>' : '') + '</div><div id="gzMelding"></div></div></div>';
  const doe = async () => {
    const b = $('#gzStart'); b.disabled = true; $('#gzMelding').innerHTML = '';
    try { await gezinKoppel($('#gzCode').value); toast('Gekoppeld! Welkom, ' + S.naam + '.'); if (typeof opnNaKoppelen === 'function' && opnNaKoppelen()) return; go('home'); }
    catch (e) { $('#gzMelding').innerHTML = '<div class="melding fout">' + esc(e.status === 429 ? 'Te vaak geprobeerd. Wacht een kwartiertje.' : e.message || 'Deze koppelcode klopt niet.') + '</div>'; b.disabled = false; }
  };
  $('#gzStart').onclick = doe; $('#gzCode').addEventListener('keydown', e => { if (e.key === 'Enter') doe(); });
  if ((GEZIN_KOPPEL || GEZIN_SLEUTEL) && !S.gezin) setTimeout(doe, 60);   // koppellink of startscherm: meteen stil koppelen
  const t = $('#gzTerug'); if (t) t.onclick = () => go('home');
}

// ---------- abonnement gestopt ----------
function schGezinGesloten() {
  band('Even pauze', 'Het abonnement loopt niet meer', '');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Even pauze</span><h2>Oefenen kan nu niet</h2><p>Het abonnement van Verkeer op Niveau loopt niet meer. Vraag je ouder om in het ouderportaal te kijken. Alles wat je geleerd hebt, blijft bewaard.</p>' +
    '<div class="rij" style="margin-top:12px"><button class="knop" id="gzOpnieuw">Opnieuw proberen</button><a class="knop zacht" href="' + GEZIN.portaal + '" target="_blank" rel="noopener">Naar het ouderportaal</a></div></div></div>';
  $('#gzOpnieuw').onclick = async () => { await sync(); if (gezinToegang()) go('home'); else toast('Het abonnement loopt nog niet.'); };
}

// ---------- opslaan bij de ouderomgeving ----------
function sync() {
  if (!gezinAan() || !S.gezin) return Promise.resolve();
  if (_syncBezig) return _syncBezig;
  _syncBezig = (async () => {
    const ev = outbox().slice(0, 300);
    try {
      const j = await gezinPost({ actie: 'sync2', id: S.gezin.id, code: S.gezin.code, staat: teVersturen(), events: ev, vak: opnDossierVak() || undefined });
      const was = gezinStand(j.toegang);
      if (j.toegang && j.toegang.ok) {
        const klaar = new Set(j.verwerkt || []); zetOutbox(outbox().filter(e => !klaar.has(e.eid)));
        if (j.staat) gezinNeemOver(j.staat);
        if (j.steun) steunVanServer(j.steun);
        _vuil = false;
      }
      syncStatus = 'ok'; syncFout = '';
      if (was && !gezinToegang() && SCHERM !== 'gezinGesloten') go('gezinGesloten');
    } catch (e) { syncStatus = 'fout'; syncFout = e.message || ''; }
    finally { _syncBezig = null; }
  })();
  return _syncBezig;
}

// ---------- ouderhoek: stand van de koppeling ----------
function gezinOuderKaart() {
  if (!gezinAan()) return '';
  if (!S.gezin) return '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Ouderaccount</span><p class="klein">Met een ouderaccount bewaart u de voortgang veilig en kunt u op meer apparaten oefenen. Maak in het ouderportaal een koppelcode en typ die hier.</p><div class="rij"><button class="knop klein" id="gzNaarKoppel">Koppelcode invoeren</button><a class="knop klein zacht" href="' + GEZIN.portaal + '" target="_blank" rel="noopener">Ouderportaal</a></div></div>';
  return '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Ouderaccount</span><p class="klein">Gekoppeld als <b>' + esc(S.gezin.naam || S.naam) + '</b>' + (S.gezin.klas ? ' (' + esc(S.gezin.klas) + ')' : '') + '. De voortgang wordt bewaard in de ouderomgeving' + (syncStatus === 'fout' ? '; nu even niet: ' + esc(syncFout) : '') + '.</p><a class="knop klein zacht" href="' + GEZIN.portaal + '" target="_blank" rel="noopener">Ouderportaal</a></div>';
}
function gezinOuderKnoppen() { const b = $('#gzNaarKoppel'); if (b) b.onclick = () => go('gezinKoppel'); }

// ---------- opstarten ----------
function gezinStart() {
  if (!gezinAan()) return null;
  setInterval(() => { if (_vuil || outbox().length) sync(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync(); });
  if ((GEZIN_KOPPEL || GEZIN_SLEUTEL) && !S.gezin) return 'gezinKoppel';   // al gekoppeld: code negeren
  if (S.gezin) sync().then(() => { if (!gezinToegang() && SCHERM !== 'gezinGesloten') go('gezinGesloten'); });
  return null;
}

// ===== Op Niveau-app (App Store en Google Play) · © 2026 Op Niveau =====
// De winkel-app zet "OpNiveauApp" in de user-agent. Dan: geen uitleg over het beginscherm, geen betaalknoppen (inStoreApp),
// een knop terug naar alle vakken, en na het koppelen terug naar op-niveau.nl (zo koppelt één link alle vakken achter elkaar).
// Ook vanaf het startscherm op op-niveau.nl/app in de browser (?schil=1): knop terug, voortgang mee terug, Slimme Start.
// Zelfde bestand in Rekenen, Taal, Topo en Typen. Wat per vak anders is, staat in OPN_VAK (src/opnvak.js).
const OPN_APP = /OpNiveauApp/.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
const OPN_START = 'https://op-niveau.nl/app/?winkel=1';
const OPN_SCHIL = OPN_APP || (() => { try {
  if (/[?&]schil=0/.test(location.search)) { ['opn-schil', 'opn-test', 'opn-terug', 'opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); return false; }   // ?schil=0: gewone site (bv. 'Meer over' na de instaptoets)
  if (/[?&]schil=1/.test(location.search)) sessionStorage.setItem('opn-schil', '1');
  return sessionStorage.getItem('opn-schil') === '1';
} catch (e) { return false; } })();
const OPN_TERUG = (() => { try {
  const t = new URLSearchParams(location.search).get('terug') || '';
  if (/^https:\/\/op-niveau\.nl\/[^\s<>"']*$/.test(t)) sessionStorage.setItem('opn-terug', t);
  return sessionStorage.getItem('opn-terug') || '';
} catch (e) { return ''; } })();
// ?koppelen=1: de app opent dit vak om een koppelcode in te typen (knop op het startscherm van de app)
let OPN_KOPPELEN = OPN_APP && (() => { try { return /[?&]koppelen=1/.test(location.search); } catch (e) { return false; } })();
// Slimme Start (?slim=15): meteen oefenen, een kwartier lang. Daarna terug naar alle vakken.
// Slimme Start voor alle vakken bestaat uit twee delen van 10 minuten: ?slim=10&deel=herhaal&volgend=Taal (eerst herhalen in dit vak),
// daarna via het startscherm ?slim=10&deel=nieuw in een ander vak (nieuwe stof).
(() => { try {
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || '');
  if (m) {
    sessionStorage.setItem('opn-slim-tot', String(Date.now() + Math.min(30, Math.max(5, +m[0])) * 60000)); sessionStorage.setItem('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    if (deel === 'herhaal' || deel === 'nieuw') sessionStorage.setItem('opn-slim-deel', deel); else sessionStorage.removeItem('opn-slim-deel');
    if (deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend)) sessionStorage.setItem('opn-slim-volgend', volgend); else sessionStorage.removeItem('opn-slim-volgend');
  }
} catch (e) { } })();
const opnSlimDeel = () => { try { return sessionStorage.getItem('opn-slim-deel') || ''; } catch (e) { return ''; } };
const opnSlimVolgend = () => { try { return sessionStorage.getItem('opn-slim-volgend') || ''; } catch (e) { return ''; } };
const opnSlimTot = () => { try { return +sessionStorage.getItem('opn-slim-tot') || 0; } catch (e) { return 0; } };
// Gratis instaptoets (?test=1, vanaf het startscherm bij een vak dat nog niet open is): zonder account één keer per vak
// per apparaat de instaptoets (Typen: de proefles). Daarna gaat het vak dicht: uitslag en "vraag je ouder om te koppelen".
// Er gaat niets naar de server; de uitslag (alleen getallen) staat in localStorage 'opn-test-<vak>'. Zie OPN_VAK.test.
let OPN_TEST = OPN_SCHIL && (() => { try {
  if (/[?&]test=1/.test(location.search)) sessionStorage.setItem('opn-test', '1');
  return sessionStorage.getItem('opn-test') === '1';
} catch (e) { return false; } })();
const opnTestSleutel = () => 'opn-test-' + (typeof OPN_VAK !== 'undefined' ? OPN_VAK.id : '');
function opnTestUitslag() { try { return JSON.parse(localStorage.getItem(opnTestSleutel()) || 'null'); } catch (e) { return null; } }
// true: dit scherm is overgenomen door de instaptoets (beginnen of het dichte vak)
function opnTestStap(scherm) {
  const T = typeof OPN_VAK !== 'undefined' && OPN_VAK.test;
  if (!T || typeof document === 'undefined' || !document.body) return false;
  if (T.heeftAccount()) { if (OPN_TEST) { OPN_TEST = false; try { sessionStorage.removeItem('opn-test'); } catch (e) { } } return false; }
  if (scherm === 'gezinKoppel') return false;   // koppelen mag altijd: dan vervangt het account de test
  // gewone browser zonder startscherm: de voorpagina en inloggen blijven gewoon bereikbaar (bijvoorbeeld voor de ouder)
  if (!OPN_SCHIL && ['voorpagina', 'welkom', 'inloggen', 'installeren', 'kopen'].includes(scherm)) return false;
  if (!T.isTest()) {
    if (!OPN_TEST) return false;
    if (!opnTestUitslag()) { setTimeout(() => T.start(), 0); return true; }
    opnTestDicht(); return true;                  // de test is op dit apparaat al gedaan
  }
  if (T.klaar() && !opnTestUitslag()) {
    const u = T.uitslag(); u.t = Date.now();
    try { localStorage.setItem(opnTestSleutel(), JSON.stringify(u)); } catch (e) { }
    if (scherm === T.uitslagScherm) return false;   // eerst de gewone uitslag van de toets laten zien
  }
  if (opnTestUitslag()) { opnTestDicht(); return true; }
  if (!T.mag(scherm)) { setTimeout(() => T.start(), 0); return true; }
  return false;
}
function opnTestDicht() {
  const u = opnTestUitslag() || {}, naam = OPN_VAK.naam || '', wat = OPN_VAK.test.wat || 'instaptoets', el = document.getElementById('app') || document.body;
  const esc2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const delen = (u.delen || []).map(([d, n]) => '<li style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;border-bottom:1px solid rgba(12,29,72,.1)"><span>' + esc2(d) + '</span><b>' + (typeof n === 'number' ? 'niveau ' + n : esc2(n || '–')) + '</b></li>').join('');
  el.innerHTML = '<div style="max-width:560px;margin:28px auto 90px;padding:0 16px"><div style="background:#fff;border:1px solid rgba(12,29,72,.12);border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 6px 24px rgba(12,29,72,.08);color:#0C1D48">' +
    '<div style="font:700 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#C8651A">Gratis ' + wat + '</div>' +
    '<h2 style="margin:10px 0 14px">' + (u.t ? 'Je ' + wat + ' voor ' + esc2(naam) + ' is klaar!' : 'Je hebt de ' + wat + ' voor ' + esc2(naam) + ' al gedaan') + '</h2>' +
    (u.n ? '<div style="display:inline-grid;place-items:center;width:110px;height:110px;border-radius:50%;border:10px solid #F28C28;font:800 40px/1 system-ui,sans-serif">' + u.n + '</div><p style="margin:8px 0 0"><b>Jij zit op niveau ' + u.n + '</b> van de 12 niveaus.</p>' : '') +
    (delen ? '<ul style="list-style:none;padding:0;margin:16px auto;max-width:340px;text-align:left">' + delen + '</ul>' : '') +
    '<p style="margin:16px 0 6px">Wil je verder oefenen op jouw niveau? Vraag je ouder of verzorger om ' + esc2(naam) + ' te koppelen.</p>' +
    (OPN_APP ? '' : '<p style="margin:0 0 6px;font-size:15px;color:#4A5578">Voor ouders: op <a href="https://op-niveau.nl/" style="color:#0C1D48;font-weight:700">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>') +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><button type="button" id="opnTestKoppel" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:0;background:#F28C28;color:#0C1D48;cursor:pointer">Ik heb een koppelcode</button>' +
    '<a id="opnTestTerug" href="' + esc2(opnStartUrl()) + '" style="font:700 16px/48px system-ui,sans-serif;min-height:48px;border-radius:12px;border:2px solid #0C1D48;color:#0C1D48;text-decoration:none">← Alle vakken</a></div>' +
    '<p style="margin:14px 0 0;font-size:14px;color:#4A5578">De gratis ' + wat + ' kun je één keer per vak doen.</p></div></div>';
  const k = document.getElementById('opnTestKoppel'); if (k) k.onclick = () => { if (typeof go === 'function') go('gezinKoppel'); };
  const a = document.getElementById('opnAlle'); if (a) a.hidden = true;
  window.scrollTo(0, 0);
}
// Het adres van het startscherm, met de voortgang van dit vak erbij (alleen getallen: niveau, procent, per onderdeel).
function opnStartUrl() {
  let u = OPN_APP ? OPN_START : 'https://op-niveau.nl/app/';
  if (location.hostname === 'raw.githack.com') u = 'https://raw.githack.com/Groefsema1984/doorsturen-op-niveau/claude/project-thread-jfgxyj/app/index.html';   // alleen de testlink
  try {
    const v = typeof OPN_VAK !== 'undefined' && OPN_VAK.voortgang && OPN_VAK.voortgang();
    if (v && v.d) u += (u.indexOf('?') > -1 ? '&' : '?') + 'vg=' + [OPN_VAK.id, v.n || 0, Math.round(v.p || 0), v.d.map(x => Math.max(0, Math.min(100, Math.round(x || 0)))).join('.'), Math.max(0, Math.min(999, Math.round(v.h || 0)))].join('~');
  } catch (e) { }
  return u;
}
// na het koppelen (of als dit apparaat al gekoppeld was): terug naar de koppelpagina op op-niveau.nl voor het volgende vak
function opnNaKoppelen() { if (!OPN_TERUG) return false; try { sessionStorage.removeItem('opn-terug'); } catch (e) { } location.href = OPN_TERUG; return true; }
// knop "Alle vakken" (in de winkel-app en vanaf het startscherm, alleen op het beginscherm van het vak).
// reclame: dit scherm is de voorpagina of het koopscherm van het vak (standaard: schermnaam 'voorpagina' of 'kopen').
function opnKnop(scherm, reclame) {
  if (opnTestStap(scherm)) return;
  if (!OPN_SCHIL || typeof document === 'undefined' || !document.body) return;
  if (OPN_KOPPELEN && scherm !== 'gezinKoppel') {
    OPN_KOPPELEN = false;
    const al = typeof S !== 'undefined' && S && S.gezin;
    if (al && opnNaKoppelen()) return;   // al gekoppeld: meteen terug
    if (!al && typeof go === 'function') { setTimeout(() => go('gezinKoppel'), 0); return; }
  }
  if (OPN_APP) {
    // de voorpagina en het koopscherm van een vak (met prijzen en aanmelden) horen niet in de winkel-app: terug naar alle vakken
    if (reclame === undefined ? (scherm === 'voorpagina' || scherm === 'kopen') : reclame) { location.replace(OPN_START); return; }
    // winkelregels: geen links naar prijzen, het ouderportaal of aanmelden, ook niet in het menu of de voettekst
    document.querySelectorAll('a[href]').forEach(l => { if (/prijzen|account\.html|aanmelden|kopen/.test(l.getAttribute('href') || '')) l.style.display = 'none'; });
  }
  // Slimme Start: zodra het kind op het beginscherm van het vak is (ingelogd), meteen beginnen (herhalen of slim oefenen)
  try {
    if (scherm === 'home' && sessionStorage.getItem('opn-slim-start') && typeof OPN_VAK !== 'undefined' && OPN_VAK.slim) {
      sessionStorage.removeItem('opn-slim-start');
      const herhaal = opnSlimDeel() === 'herhaal' && OPN_VAK.herhaal;
      setTimeout(() => herhaal ? OPN_VAK.herhaal() : OPN_VAK.slim(), 0);
    }
  } catch (e) { }
  let a = document.getElementById('opnAlle');
  if (!a) {
    a = document.createElement('a'); a.id = 'opnAlle'; a.textContent = '← Alle vakken';
    a.style.cssText = 'position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;background:#0C1D48;color:#fff;font:700 15px/1 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';
    a.onclick = () => { a.href = opnStartUrl(); };
    document.body.appendChild(a);
  }
  a.href = opnStartUrl();
  a.hidden = !['home', 'welkom', 'voorpagina', 'instapIntro'].includes(scherm);
  opnSlimBalk();
}
// Knopje rechtsboven tijdens Slimme Start: hoeveel minuten nog, daarna terug naar alle vakken (of door naar deel 2).
function opnSlimBalk() {
  const tot = opnSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; return; }
  const deel = opnSlimDeel(), volgend = opnSlimVolgend();
  const klaarUrl = () => { const u = opnStartUrl(); return volgend ? u + (u.indexOf('?') > -1 ? '&' : '?') + 'verder=1' : u; };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:61;background:#F28C28;color:#0C1D48;font:700 15px/1.2 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:70vw';
    b.onclick = e => { if (Date.now() < opnSlimTot()) { e.preventDefault(); return; } b.href = klaarUrl(); try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); } catch (x) { } };
    document.body.appendChild(b);
    setInterval(opnSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + wat + ' · nog ' + rest + ' min'; b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
  else {
    b.textContent = volgend ? '✓ Deel 1 klaar! Door naar deel 2: ' + volgend : deel === 'nieuw' ? '✓ Klaar voor vandaag! Terug naar alle vakken' : '✓ Kwartier geoefend! Terug naar alle vakken';
    b.href = klaarUrl(); b.style.pointerEvents = 'auto'; b.style.opacity = '1';
  }
}

// Groep uit de app: op-niveau.nl/app geeft ?groep= mee, alleen een getal 3-14 (3-8 = groep 3-8, 9-14 = klas 1-6).
// Het vak kiest daarmee zelf de groep voor als die nog niet bekend is. Er wordt niets anders bewaard dan dit getal, alleen in deze sessie.
globalThis.OPN_GROEP = (() => { try {
  const q = new URLSearchParams(location.search).get('groep'), n = +(q || sessionStorage.getItem('opn-groep') || 0);
  if (n >= 3 && n <= 14) { if (q) sessionStorage.setItem('opn-groep', String(n)); return n; }
} catch (e) { } return 0; })();

// ===== Makerstoegang (master.js) in Verkeer op Niveau =====
// Het startscherm van de Op Niveau-app opent een vak met #gsm=<code>; master.js controleert die en onthoudt hem.
// Is dit apparaat ontgrendeld (gsMaster) en niet gekoppeld aan een kind, dan werkt Verkeer zonder ouderomgeving:
// alles open op dit apparaat, geen instaptoets-slot, niets naar de server. Een gekoppeld apparaat blijft gewoon synchroniseren.
if (typeof gsMaster === 'function' && gsMaster() && !S.gezin) {
  GEZIN.url = '';
  opnTestStap = () => false;
}
