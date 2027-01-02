const BOUW = 'cfe080b8e1';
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
  { naam: 'TikTok', url: 'https://www.tiktok.com/@opniveau.nl',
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

// ===== Uitspraak bij het voorlezen: gelijk in alle vakken van Op Niveau =====
// Dit bestand is in elk vak hetzelfde (Rekenen, Taal, Engels, Topo, Typen, Verkeer, Geschiedenis, N&T, Burgerschap, Begrijpend Lezen).
// Het verandert alleen wat de stem hoort, nooit wat er op het scherm staat. Alleen voor Nederlandse tekst.
// Bron van de regels: luistermoment Sander 22-12 (onderwijskwaliteit/luistermoment/uitslag-sander-22-12.md).
//  - Romeins cijfer na een vorstennaam, ook vlak voor een punt: "Willem V." -> "Willem de Vijfde."
//  - cijfers in subscript gewoon uitspreken: CO₂ -> CO2, H₂O -> H2O
//  - eenheden voluit, ook in breuken: g/cm³ -> gram per kubieke centimeter, 10 N/kg -> 10 newton per kilogram
//  - m²/cm² = vierkante, m³/cm³ = kubieke
//  - een afkorting tussen haakjes direct na het voluit geschreven woord niet voorlezen: kilowattuur (kWh) -> kilowattuur
//  - een eenheid los tussen haakjes: (mm) -> in millimeter (een losse hoofdletter niet: "Verbanden (V)" kan een domeincode zijn)
//  - dubbele punt met spaties tussen getallen = gedeeld door; × (of x tussen getallen) = keer
//  - ",0" achter een geheel getal voor een eenheid niet uitspreken: 1,0 g/cm³ -> 1 gram per kubieke centimeter
//  - luisterronde 2: 1,5 -> anderhalf, andere kommagetallen met "komma" (geld niet), = -> is, H₂O -> H twee O,
//    maat tussen haakjes met een korte pauze, iets dat tussen haakjes herhaald wordt maar één keer
// Kloktijden (12:30), schaal (1:100 zonder spaties) en losse letters zoals "groep 8A" blijven ongemoeid.
const UITSPRAAK_EENHEID = {
  km: 'kilometer', m: 'meter', dm: 'decimeter', cm: 'centimeter', mm: 'millimeter',
  'km²': 'vierkante kilometer', 'm²': 'vierkante meter', 'dm²': 'vierkante decimeter', 'cm²': 'vierkante centimeter', 'mm²': 'vierkante millimeter',
  'km³': 'kubieke kilometer', 'm³': 'kubieke meter', 'dm³': 'kubieke decimeter', 'cm³': 'kubieke centimeter', 'mm³': 'kubieke millimeter',
  kg: 'kilogram', g: 'gram', mg: 'milligram', l: 'liter', dl: 'deciliter', cl: 'centiliter', ml: 'milliliter',
  h: 'uur', u: 'uur', min: 'minuut', s: 'seconde',
  N: 'newton', kN: 'kilonewton', J: 'joule', kJ: 'kilojoule', W: 'watt', kW: 'kilowatt', Wh: 'wattuur', kWh: 'kilowattuur',
  V: 'volt', Pa: 'pascal', hPa: 'hectopascal', kPa: 'kilopascal', Hz: 'hertz', dB: 'decibel', '°C': 'graden Celsius', 'Ω': 'ohm'
};
// eenheden die zonder getal ervoor ook herkenbaar zijn (geen losse letters en geen "Pa": die kunnen ook iets anders zijn)
const UITSPRAAK_LOS = ['km²', 'm²', 'dm²', 'cm²', 'mm²', 'km³', 'm³', 'dm³', 'cm³', 'mm³', 'kWh', 'km', 'cm', 'mm', 'kg', 'mg', 'ml', 'kW', 'Wh', 'hPa', 'kPa', 'Hz', 'dB', '°C'];
const UITSPRAAK_TEL = ['Eerste', 'Tweede', 'Derde', 'Vierde', 'Vijfde', 'Zesde', 'Zevende', 'Achtste', 'Negende', 'Tiende', 'Elfde', 'Twaalfde', 'Dertiende', 'Veertiende', 'Vijftiende', 'Zestiende', 'Zeventiende', 'Achttiende', 'Negentiende', 'Twintigste'];
const UITSPRAAK_VORST = 'Willem|Karel|Filips|Hendrik|Lodewijk|Frederik|Floris|Dirk|Jan|Otto|Eduard|Richard|George|Elizabeth|Elisabeth|Jacobus|Jakob|Leopold|Albert|Boudewijn|Maximiliaan|Ferdinand|Napoleon|Alexander|Nicolaas|Peter|Catharina|Gustaaf|Christiaan|Paulus|Pius|Leo|Gregorius|Innocentius|Bonifatius|Johannes|Benedictus|Constantijn|Rudolf|Maria|Henri|Louis|Charles|Henry';
const UITSPRAAK_GETAL = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf'];
function uitspraakGetal(n) { return UITSPRAAK_GETAL[+n] || n; }
function uitspraakRomeins(r) {
  const w = { I: 1, V: 5, X: 10 }; let n = 0;
  for (let i = 0; i < r.length; i++) { const a = w[r[i]], b = w[r[i + 1]] || 0; n += a < b ? -a : a; }
  return n;
}
// tussen haakjes: geen losse kleine letters, want (m), (v) en (o) zijn ook het geslacht van een woord
const UITSPRAAK_HAAKJES = () => Object.keys(UITSPRAAK_EENHEID).filter(e => !/^[a-z]$/.test(e)).sort((a, b) => b.length - a.length).map(UITSPRAAK_ESC).join('|');
const UITSPRAAK_MEER = { s: 'seconden', min: 'minuten' };
const UITSPRAAK_ESC = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// langste eerst, zodat "kWh" niet als "kW" + "h" gelezen wordt
const UITSPRAAK_ALLE = Object.keys(UITSPRAAK_EENHEID).sort((a, b) => b.length - a.length).map(UITSPRAAK_ESC).join('|');
// na een eenheid mag geen letter of cijfer komen (dus "m" in "meter" of "min" in "minder" telt niet)
const UITSPRAAK_NA = '(?![\\p{L}\\p{N}²³-])';
// 1,5 wordt alleen "anderhalf" vóór een tijd, maat of aantal (anderhalf uur, anderhalve meter) of na "door" (90 gedeeld door anderhalf);
// in een vraag over kommagetallen ("Is 1,5 groter dan 1,25?") hoort het kind hetzelfde getal als het ziet
const UITSPRAAK_HALF_HET = ['uur', 'jaar', 'miljoen', 'miljard', 'kilo', 'gram', 'kilogram', 'procent', 'keer'];
const UITSPRAAK_HALF_DE = ['meter', 'kilometer', 'centimeter', 'millimeter', 'liter', 'deciliter', 'milliliter', 'minuut', 'seconde', 'dag', 'week', 'maand', 'eeuw'];
function UITSPRAAK_ANDERHALF(woord, ervoor) {
  const w = String(woord || '').trim().toLowerCase();
  if (UITSPRAAK_HALF_HET.includes(w)) return 'anderhalf';
  if (UITSPRAAK_HALF_DE.includes(w)) return 'anderhalve';
  if (/\bdoor $/.test(ervoor) && w) return 'anderhalf';
  return '';
}
const UITSPRAAK_REGELS = [
  // cijfers in subscript: CO₂ -> CO2
  [/(\p{L})([₀-₉]+)(?=\p{L})/gu, (m, l, c) => l + ' ' + uitspraakGetal([...c].map(x => x.charCodeAt(0) - 0x2080).join('')) + ' '],   // H₂O -> H twee O
  [/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080)],   // CO₂ -> CO2 (zo goedgekeurd)
  // Romeins cijfer na een vorstennaam vlak voor een leesteken: Willem V. -> Willem de Vijfde.
  [new RegExp('\\b(' + UITSPRAAK_VORST + ') (X{0,2}(?:IX|IV|V?I{0,3}))(?=[.,;:!?)])', 'g'), (m, naam, r) => { const n = r ? uitspraakRomeins(r) : 0; return n >= 1 && n <= 20 ? naam + ' de ' + UITSPRAAK_TEL[n - 1] : m; }],
  // ",0" achter een geheel getal vlak voor een eenheid: 1,0 g/cm³ -> 1 g/cm³
  [new RegExp('(\\d),0 ?(?=(?:' + UITSPRAAK_ALLE + ')' + UITSPRAAK_NA + ')', 'gu'), '$1 '],
  // breuk van eenheden: g/cm³, km/h, N/kg -> gram per kubieke centimeter, kilometer per uur, newton per kilogram
  [new RegExp('(^|[^\\p{L}])(' + UITSPRAAK_ALLE + ')\\/(' + UITSPRAAK_ALLE + ')' + UITSPRAAK_NA, 'gu'), (m, voor, a, b) => voor + UITSPRAAK_EENHEID[a] + ' per ' + UITSPRAAK_EENHEID[b]],
  // afkorting tussen haakjes direct na het voluit geschreven woord: kilowattuur (kWh), pascal (Pa) -> weg
  [new RegExp('(\\p{L}+) \\((' + UITSPRAAK_HAAKJES() + ')\\)', 'gu'), (m, woord, e) => UITSPRAAK_EENHEID[e].toLowerCase().endsWith(woord.toLowerCase()) ? woord : /^[A-Z]$/.test(e) ? m : woord + ', in ' + (UITSPRAAK_MEER[e] || UITSPRAAK_EENHEID[e]) + ','] ,
  // eenheid na een getal: 50 mm, 10 N, 3 h -> 50 millimeter, 10 newton, 3 uur (een losse kleine letter alleen met een spatie: 1920s of 18s blijft)
  [new RegExp('(\\d+(?:,\\d+)?)( ?)(' + UITSPRAAK_ALLE + ')' + UITSPRAAK_NA, 'gu'), (m, d, sp, e, op, str) => !sp && /^[a-z]$/.test(e) ? m : e === 'min' && /^ ?\d/.test(str.slice(op + m.length)) ? m : d + ' ' + (d !== '1' && UITSPRAAK_MEER[e] || UITSPRAAK_EENHEID[e])],   // "10 min 7" is min (minus), geen minuten
  // losse eenheid die geen gewoon woord kan zijn: per cm³, in kWh -> per kubieke centimeter, in kilowattuur
  [new RegExp('(^|[^\\p{L}])(' + UITSPRAAK_LOS.sort((a, b) => b.length - a.length).map(UITSPRAAK_ESC).join('|') + ')' + UITSPRAAK_NA, 'gu'), (m, voor, e) => voor + UITSPRAAK_EENHEID[e]],
  // rekentekens tussen getallen
  // schaal en verhouding: schaal 1 : 100 -> 1 op 100, verhouding 2 : 3 : 5 -> 2 staat tot 3 staat tot 5 (vóór de deelregel)
  [/\b(schaal\p{L}*|verhouding\p{L}*)([^.?!:]{0,40}?)(\d+(?:[ .]\d{3})*(?: : \d+(?:[ .]\d{3})*)+)/giu, (m, w, tussen, getal) => w + tussen + getal.replace(/ : /g, /^verhouding/i.test(w) ? ' staat tot ' : ' op ')],
  [/(\d) : (?=\d)/g, '$1 gedeeld door '],
  [/ = *(?=[.?!]|$)/g, ' is ' + 'puntje '.repeat(3).trim()],   // open plek na het isteken
  [/ = /g, ' is '],
  // kommagetallen: 1,5 voor een woord = anderhalf ("anderhalf uur", "door anderhalf is"), in een som blijft het 1 komma 5; andere kommagetallen met het woord komma (de stem liet de komma soms weg). Geld blijft zoals het is.
  [/(^|[^\d.,€])(€ ?)?(\d+),(\d+)(?!\d|[.,]\d| ?(?:euro|cent))(?=( \p{L}+)?)/gu, (m, voor, eur, a, b, woord, op, str) => eur ? m : voor + (a === '1' && b === '5' && UITSPRAAK_ANDERHALF(woord, str.slice(Math.max(0, op - 12), op + voor.length)) || (a + ' komma ' + (b[0] === '0' ? b.split('').join(' ') : b)))],
  [/ × /g, ' keer '],
  [/(\d) ?[×x] ?(?=\d)/g, '$1 keer '],
  // staat tussen haakjes nog eens hetzelfde als ervoor (kilometer per uur (km/h)), dan één keer
  [/([^()]{2,60}) \(([^()]{2,60})\)/g, (m, voor, in_) => voor.toLowerCase().endsWith(in_.toLowerCase()) ? voor : m],
  // een maat tussen haakjes krijgt een korte pauze: (1 gram per kubieke centimeter) -> , 1 gram per kubieke centimeter,
  [/ \(((?:\d[\d.]*(?: komma \d+)?|anderhalf) [\p{L} ]+)\)/gu, ', $1,'],
  [/,(\s*,)+/g, ','], [/,\s*([.?!])/g, '$1'], [/,\s*$/, '']
];
// gaat de vraag over hoe je een afkorting of eenheid schrijft (Taal), dan blijven de eenheden zoals ze er staan
const UITSPRAAK_SCHRIJFVRAAG = /afkort|schrijf je|spelling|een punt\b|zonder punt|geen punt/i;
function aoedeUitspraak(t) {
  let x = String(t ?? '');
  const regels = UITSPRAAK_SCHRIJFVRAAG.test(x) ? UITSPRAAK_REGELS.slice(0, 2) : UITSPRAAK_REGELS;   // alleen subscript en Romeinse cijfers
  for (const [r, v] of regels) x = x.replace(r, v);
  return x.replace(/[ \t]{2,}/g, ' ');
}
if (typeof module !== 'undefined') module.exports = { aoedeUitspraak };

// Op Niveau · voorleesstem Aoede (Google Chirp 3 HD). Zelfde bestand in alle vakken: bij een wijziging overal bijwerken.
// De app stuurt alleen de tekst van een zin en de taal naar de server van Op Niveau (functie "stem"), nooit iets over het kind.
// De server neemt elke zin één keer op en geeft een vast geluidsbestand terug. Lukt dat niet (geen internet, dagrem vol, oude browser),
// dan proberen we het nog een keer. Lukt het dan nog niet, dan stopt het voorlezen met een korte melding.
// Vaste regel Sander (12-12): alleen Aoede, NOOIT de computerstem als terugval (aoedeApparaat wordt niet meer gebruikt).
// Is de dagrem vol, dan blijven zinnen die al zijn opgenomen gewoon werken: de server geeft die eerst, vóór de dagrem (14-12).
const AOEDE = { url: 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/stem', uit: false, vol: false, urls: new Map(), reserve: new Map(), el: null, beurt: 0, klaar: null, bezig: false };
function aoedeOntgrendel() {   // iPhone/iPad: geluid mag pas na een tik; tijdens de tik het audio-element even stil laten spelen
  try { if (AOEDE.el || typeof Audio === 'undefined') return; const a = new Audio(); AOEDE.el = a;
    a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA'; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { }
}
function aoedeUrl(t, taal) {
  t = String(t).replace(/\s+/g, ' ').trim(); const k = taal + '|' + t;
  if (AOEDE.urls.has(k)) return AOEDE.urls.get(k);
  if (AOEDE.uit || !t || t.length > 300 || !/[A-Za-zÀ-ÿ0-9]/.test(t) || typeof fetch !== 'function') return Promise.resolve(null);
  const p = new Promise(ok => {
    const stop = typeof AbortController === 'function' ? new AbortController() : null; const tijd = setTimeout(() => { try { stop && stop.abort(); } catch (e) { } AOEDE.urls.delete(k); ok(null); }, 12000);
    fetch(AOEDE.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ t, taal, gh: 1 }),   /* gh: 1 = deze app speelt de reserve af als stem(2).op-niveau.nl niet laadt */ signal: stop ? stop.signal : undefined })
      .then(r => r.json()).then(j => { clearTimeout(tijd); if (j && j.ok && j.url) { if (j.reserve) AOEDE.reserve.set(j.url, j.reserve); return ok(j.url); } if (j && j.fout === 'vol') AOEDE.vol = true; AOEDE.urls.delete(k); ok(null); })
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
// stukken: [{taal:'nl'|'en', t:'tekst'}]. Nederlandse tekst gaat eerst langs aoedeUitspraak (uitspraak.js, gelijk in alle vakken). o.tempo: tempo voor de apparaatstem; o.aoedeTempo: afspeeltempo van de opname; o.stem(taal): stem van het apparaat
async function aoedeLees(stukken, o = {}) {
  aoedeStop(); aoedeOntgrendel(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const rij = []; stukken.forEach(x => aoedeZinnen((x.taal || 'nl') === 'nl' && typeof aoedeUitspraak === 'function' ? aoedeUitspraak(x.t) : x.t).forEach(z => rij.push({ z, taal: x.taal || 'nl' })));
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
    // laadt stem.op-niveau.nl of stem2.op-niveau.nl niet (404, netwerk, CSP)? Dan dezelfde opname van Supabase (keuring 16, 1-1-2027)
    const res = url && AOEDE.reserve.get(url);
    if (res && beurt === AOEDE.beurt && await aoedeSpeel(res, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; }
    if (beurt !== AOEDE.beurt) return;
    if (!url && !AOEDE.vol) { await new Promise(r => setTimeout(r, 1500)); if (beurt !== AOEDE.beurt) return; url = await aoedeUrl(z, taal);   // derde poging na een korte pauze
      if (url && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; } }
    if (beurt !== AOEDE.beurt) return;
    // geen computerstem: stoppen met een korte melding
    AOEDE.bezig = false; aoedeBalkStop(false);
    try { if (typeof melding === 'function') melding('Voorlezen lukt nu even niet. Probeer het zo nog eens.', 4000); } catch (e) { }
    return;
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true); }
}
// iPhone/iPad: geluid mag pas na een tik. Ontgrendel het audio-element bij de eerste tik op de pagina,
// zodat ook het vanzelf voorlezen bij de volgende vraag met Aoede gaat (en niet met de stem van het apparaat).
try { if (typeof document !== 'undefined') ['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, aoedeOntgrendel, { capture: true, passive: true })); } catch (e) { }

// Officiële Nederlandse verkeersborden (RVV 1990, bijlage 1), tekeningen van Wikimedia Commons (publiek domein).
// Code per bord: zie RVV_CODE. A1 (30) is gemaakt uit A1 130 (cijfer 1 weggelaten). Elk bord in een vlak van 100 x 100.
const RVV_CODE = {"voorrang-geven": "B6", "stop": "B7", "voorrangsweg": "B1", "einde-voorrangsweg": "B2", "kruispunt-voorrangsweg": "B3", "zijweg": "B5", "kruispunt": "J8", "rotonde": "D1", "gesloten": "C1", "inrijden-verboden": "C2", "eenrichtingsweg": "C3", "verboden-fietsers": "C14", "verboden-voetgangers": "C16", "verboden-vrachtauto": "C7", "verboden-brommers": "C13", "verboden-auto": "C6", "inhaalverbod": "F1", "max30": "A1 (30)", "max50": "A1", "fietspad": "G11", "fiets-bromfietspad": "G12a", "onverplicht-fietspad": "G13", "voetpad": "G7", "rechtdoor": "D4", "rechtsaf": "D5", "parkeerverbod": "E1", "stopverbod": "E2", "parkeren": "E4", "oversteekplaats": "L2", "let-op-zebra": "J22", "let-op-kinderen": "J21", "let-op-fietsers": "J24", "let-op-verkeerslichten": "J32", "let-op-tram": "J14", "let-op-bocht": "J2", "let-op-drempel": "J38", "let-op-versmalling": "J17", "erf": "G5", "einde-erf": "G6", "bebouwde-kom": "H1", "einde-bebouwde-kom": "H2", "doodlopend": "L8", "bushalte": "L3", "autoweg": "G3", "autosnelweg": "G1"};
const RVV = {
"voorrang-geven": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,0 C 11,0 27.820331,0 11,0 C -3.9165388,0 3.7804912,16.14695 3.7804912,16.14695 L 164.90679,291.9255 C 164.90679,291.9255 161.40064,285.80923 164.90679,291.9255 C 171.16011,302.85324 179.31089,302.37209 185.11873,292.39849 L 346.21203,16.14695 C 346.21203,16.14695 353.91732,0 339,0 C 322.17219,0 339,0 339,0 L 11,0\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,226.302 L 283.20852,40.42447 L 66.297261,40.42447 L 175.483,226.302\" /> </svg>",
"stop": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 1000.4 1000.4003\" preserveAspectRatio=\"xMidYMid meet\"><defs > </defs> <g transform=\"translate(1402.1878,1871.318)\"> <rect style=\"color:#000000;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.8735441;marker:none;visibility:visible;display:inline;overflow:visible\" width=\"0\" height=\"27.202072\" x=\"578.73834\" y=\"298.1684\" rx=\"249.48199\" ry=\"27.202072\" /> <path style=\"fill:#c1121c;fill-opacity:1;stroke:none\" d=\"m -1109.0945,-871.11783 -292.8933,-292.89317 1e-4,-414.2135 292.8931,-292.8935 414.2135,3e-4 292.8933,292.8932 -2e-4,414.2136 -292.8931,292.89317 z\" /> <path d=\"m -1105.5323,-879.71786 -287.8555,-287.85534 10e-5,-407.0891 287.8553,-287.8557 407.08905,4e-4 287.85555,287.8553 -2e-4,407.0892 -287.85535,287.85534 z\" style=\"fill:#ffffff;fill-opacity:1;stroke:none\" /> <path style=\"fill:#c1121c;fill-opacity:1;stroke:none\" d=\"m -1363.9878,-1179.7512 0,-382.7332 270.6332,-270.6333 382.73362,-3e-4 270.6331,270.6336 8e-5,382.7333 -270.6336,270.63334 -382.7331,-1.5e-4 z\" /> <path d=\"m -1298.8384,-1286.0149 c 13.928,32.4345 41.5113,45.4246 67.9225,45.4246 33.6342,0 57.8105,-22.5489 57.8105,-57.7611 0,-32.4616 -14.1732,-34.259 -43.6645,-52.9953 l -37.0412,-20.7243 c -16.708,-10.3212 -63.3434,-36.601 -68.6857,-75.762 -6.8958,-50.1903 26.3023,-94.4438 85.3938,-94.4438 57.2926,0 82.9407,29.0303 92.0988,59.9942 l -31.6173,19.4715 c -12.456,-28.6218 -38.1041,-38.8342 -60.4815,-38.8342 -20.742,0 -51.6233,16.2853 -42.7923,54.0302 3.7341,16.1764 28.2102,26.8244 42.5742,36.6011 l 46.8535,25.844 c 28.5373,18.3005 58.4646,34.5858 58.4646,86.165 0,77.0148 -56.7475,99.0462 -98.5858,99.0462 -45.2726,0 -65.1696,-15.8496 -76.0448,-28.9213 -10.3029,-12.4727 -18.8341,-22.4673 -22.4592,-36.1927 l 30.2544,-20.9421\" style=\"fill:#ffffff;stroke:none\" /> <path d=\"m -1127.8601,-1533.6712 183.24364,0 0,43.5182 -69.85774,0 0,281.5886 -43.5282,0 0,-281.5886 -69.8577,0 0,-43.5182\" style=\"fill:#ffffff;stroke:none\" /> <path d=\"m -831.01246,-1199.9588 c -79.0158,0 -103.1648,-100.9525 -103.1648,-171.159 0,-70.2065 24.149,-171.159 103.1648,-171.159 78.8795,0 103.0558,100.9525 103.0558,171.159 0,70.2065 -24.1763,171.159 -103.0558,171.159 z m 0,-304.8727 c -46.0085,0 -64.5428,57.2164 -64.5428,133.7137 0,76.579 18.5343,133.8227 64.5428,133.8227 45.8722,0 64.8426,-56.1816 64.8426,-132.6517 0,-76.6062 -18.9704,-134.8847 -64.8426,-134.8847\" style=\"fill:#ffffff;stroke:none\" /> <path d=\"m -637.02986,-1208.5644 -39.8214,0 0,-325.1068 117.12,0 c 42.16542,0 84.84865,38.9431 84.84865,91.4755 0,45.3428 -32.78925,99.8087 -84.84865,100.2171 l -77.2986,0 0,133.4142 z m 0,-177.0141 65.3604,0 c 31.5354,0 57.61965,-22.8756 57.51065,-56.1815 -0.10903,-32.1349 -27.06545,-49.0466 -56.12065,-49.0466 l -66.7504,0 0,105.2281\" style=\"fill:#ffffff;stroke:none\" /> </g> </svg>",
"voorrangsweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><path style=\"fill:#f7fbf5;stroke:#2a2d2f;stroke-width:8.38;fill-opacity:1\" d=\"M 292.43043,158.12034 C 296.93833,153.65636 296.93833,146.33474 292.43043,141.86189 L 158.14285,7.5699063 C 153.63495,3.0615563 146.35841,3.0615563 141.85051,7.5699063 L 7.5629237,141.86189 C 3.0638949,146.33474 3.0638949,153.65636 7.5629237,158.12034 L 141.85051,292.45669 C 146.35841,296.92954 153.63495,296.92954 158.14285,292.45669 L 292.43043,158.12034 z \" /> <path style=\"fill:#f0ca00;stroke:none;fill-opacity:1\" d=\"M 248,150 L 150,52 L 52,150 L 150,248 L 248,150\" /> </svg>",
"einde-voorrangsweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><path style=\"fill:#f7fbf5;stroke:#2a2d2f;stroke-width:8.38;fill-opacity:1\" d=\"M 292.43043,158.12034 C 296.93833,153.65636 296.93833,146.33474 292.43043,141.86189 L 158.14285,7.5699063 C 153.63495,3.0615563 146.35841,3.0615563 141.85051,7.5699063 L 7.5629237,141.86189 C 3.0638949,146.33474 3.0638949,153.65636 7.5629237,158.12034 L 141.85051,292.45669 C 146.35841,296.92954 153.63495,296.92954 158.14285,292.45669 L 292.43043,158.12034 z \" /> <path style=\"fill:#f0ca00;stroke:none;fill-opacity:1\" d=\"M 248,150 L 150,52 L 52,150 L 150,248 L 248,150\" /> <path style=\"fill:none;stroke:#2a2d2f;stroke-width:8.38\" d=\"M 236.44561,85.870235 L 85.874311,236.41147 M 225.31781,74.680575 L 74.711022,225.24843 M 214.1279,63.517545 L 63.547732,214.09428\" /> </svg>",
"kruispunt-voorrangsweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 175.12826,233.3245 L 193.04676,251.03722 L 193.04676,184.94072 L 226.72233,184.94072 L 226.72233,169.74791 L 193.04676,169.74791 L 193.04676,133.10737 L 175.12826,102.20797 L 157.20975,133.10737 L 157.20975,169.74791 L 123.53418,169.74791 L 123.53418,184.94072 L 157.20975,184.94072 L 157.20975,251.03722 L 175.12826,233.3245\" /> </svg>",
"zijweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><g transform=\"translate(350,0) scale(-1,1)\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 175.12808,233.3272 L 193.04152,251.0346 L 193.04152,133.12161 L 175.12808,102.20729 L 157.21383,133.12161 L 157.21383,169.71473 L 123.55245,169.71473 L 123.55245,184.93459 L 157.21383,184.93459 L 157.21383,251.0346 L 175.12808,233.3272\" /> </g></svg>",
"kruispunt": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 224.48982,233.50727 L 144.88729,154.78941 L 127.14012,172.32368 L 206.74264,251.04982 L 224.48982,233.50727 z M 206.74264,154.78941 L 127.14012,233.50727 L 144.88729,251.04982 L 224.48982,172.32368 L 206.74264,154.78941\" /> </svg>",
"rotonde": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> <g > <path fill=\"#f7fbf5\" d=\"M 125.8265,83.5365 C 103.47375,91.666214 86.4323,110.76959 81.22171,134.36995 L 81.25526,134.26926 L 98.69107,131.81107 C 104.06949,130.24217 107.93757,133.28768 104.55615,138.03625 L 67.65399,182.08235 C 64.33966,186.05063 61.84764,185.82419 59.26332,181.36077 L 30.70985,131.48384 C 28.22622,126.20667 32.54741,123.88273 37.56504,126.40805 L 51.88791,131.08958 L 51.85436,131.08958 C 58.44101,96.448346 82.925,68.132987 115.33816,56.144092 L 125.8265,83.5365\" /> <path fill=\"#f7fbf5\" d=\"M 104.91696,203.48451 C 123.10791,218.75386 148.2128,223.96391 171.22002,216.72349 L 171.16128,216.68993 L 160.31216,202.83016 C 156.24268,198.96248 156.96426,194.11322 162.77063,194.66688 L 219.37407,204.56678 C 224.45043,205.48132 225.49927,207.74654 222.91494,212.23502 L 194.00069,261.85186 C 190.66122,266.66763 186.49944,264.08352 186.17219,258.47922 L 183.09282,243.73004 L 183.09282,243.76361 C 149.79025,255.40023 113.01394,248.35278 86.4323,226.2627 L 104.91696,203.48451\" /> <path fill=\"#f7fbf5\" d=\"M 219.23983,161.63652 C 223.4016,138.20407 215.37174,113.88223 197.54154,97.564177 L 197.57511,97.664867 L 190.98844,113.98292 C 189.6795,119.42782 185.12335,121.22325 182.69846,115.94607 L 162.96361,61.974929 C 161.22673,57.125669 162.66993,55.061826 167.81342,55.061826 L 225.30629,55.288355 C 231.10423,55.783307 230.94481,60.699693 226.25442,63.778767 L 215.04449,73.804418 L 215.07805,73.770856 C 241.79394,96.809131 254.05272,132.17185 248.24637,166.22577 L 219.23983,161.63652\" /> </g> </svg>",
"gesloten": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> </svg>",
"inrijden-verboden": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#c1121c\" /> <path fill=\"#f7fbf5\" d=\"M 280.92589,177.40964 C 282.70061,168.69912 283.88103,159.19082 283.88103,149.93487 C 283.88103,140.2312 282.86342,130.78802 280.89333,121.69489 L 18.854305,121.62976 C 16.916773,130.75545 15.866598,140.2312 15.866598,149.93487 C 15.866598,159.34549 16.851646,168.56887 18.699628,177.40964 L 280.92589,177.40964\" /> </svg>",
"eenrichtingsweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 600.0 600.0\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#0e518d\" d=\"M0,30 a30,30 0 0,1 30,-30 h540 a30,30 0 0,1 30,30 v540 a30,30 0 0,1 -30,30 h-540 a30,30 0 0,1 -30,-30 z\" /> <path fill=\"#f7fbf5\" d=\"M 345.25166,510.83034 V 342.88666 l 106.22862,24.71656 c 25.71743,10.16144 45.9555,-3.13834 31.4343,-27.97365 L 320.84045,106.83249 c -14.6569,-20.814838 -27.02366,-20.814838 -41.68057,0 L 117.08575,339.62957 c -14.52119,24.83531 5.71687,38.13509 31.43431,27.97365 l 106.22862,-24.71656 v 167.94368 z\" /> <path style=\"fill:none;stroke-width:15;stroke:#f7fbf5\" d=\"M21.5,44 a22.5,22.5 0 0,1 22.5,-22.5 h512 a22.5,22.5 0 0,1 22.5,22.5 v512 a22.5,22.5 0 0,1 -22.5,22.5 h-512 a22.5,22.5 0 0,1 -22.5,-22.5 z\" /> </svg>",
"verboden-fietsers": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <g > <path fill=\"#2a2d2f\" d=\"M 96.93414,200.60448 C 115.98279,200.60448 131.42919,185.15765 131.42919,166.10848 C 131.42919,147.0593 115.98279,131.62065 96.93414,131.62065 C 77.88548,131.62065 62.44725,147.0593 62.44725,166.10848 C 62.44725,185.15765 77.88548,200.60448 96.93414,200.60448\" /> <path fill=\"#f7fbf5\" d=\"M 96.90146,192.1173 C 111.26147,192.1173 122.94225,180.4362 122.94225,166.08397 C 122.94225,151.6909 111.26147,140.04248 96.90146,140.04248 C 82.51695,140.04248 70.86884,151.6909 70.86884,166.08397 C 70.86884,180.4362 82.51695,192.1173 96.90146,192.1173\" /> <path fill=\"#2a2d2f\" d=\"M 141.82754,98.36628 L 141.82754,89.911779 L 126.89574,89.911779 C 120.13233,89.911779 118.22093,98.36628 118.22093,98.36628 C 113.53228,111.7056 94.35293,165.9206 94.35293,165.9206 C 92.40885,170.8381 100.19332,173.58275 102.0067,168.8858 C 103.82825,164.2297 125.75217,102.45058 125.75217,102.45058 C 127.21431,97.794478 131.55989,98.36628 131.55989,98.36628 L 141.82754,98.36628\" /> <path fill=\"#2a2d2f\" d=\"M 208.04041,161.86898 C 204.6587,154.55808 192.08757,127.69155 184.10706,110.59467 L 118.79271,110.59467 L 113.53228,124.5058 L 154.04743,170.25813 L 203.25374,170.25813 C 212.85975,170.25813 208.04041,161.86898 208.04041,161.86898\" /> <path fill=\"#f7fbf5\" d=\"M 198.91633,161.8363 C 193.29648,150 184.90756,131.9719 178.93648,119.23705 L 119.81376,119.13903 L 157.7232,161.80363 L 198.91633,161.8363\" /> <path fill=\"#2a2d2f\" d=\"M 198.33637,98.36628 L 198.33637,105.10538 L 169.24061,104.97468 C 164.20072,104.97468 164.1027,98.36628 169.24061,98.36628 C 171.85449,98.36628 198.33637,98.36628 198.33637,98.36628\" /> <path fill=\"#2a2d2f\" d=\"M 170.19631,166.10848 C 170.19631,147.0593 185.64272,131.62065 204.69137,131.62065 C 223.74003,131.62065 239.17826,147.0593 239.17826,166.10848 C 239.17826,185.15765 223.74003,200.60448 204.69137,200.60448 C 185.64272,200.60448 170.19631,185.15765 170.19631,166.10848 z M 204.6587,192.1173 C 219.01871,192.1173 230.69132,180.4362 230.69132,166.08397 C 230.69132,151.6909 219.01871,140.04248 204.6587,140.04248 C 190.26602,140.04248 178.61791,151.6909 178.61791,166.08397 C 178.61791,180.4362 190.26602,192.1173 204.6587,192.1173\" /> <path fill=\"#2a2d2f\" d=\"M 159.95317,168.4447 L 190.33136,103.85558 L 182.7021,100.2859 L 152.23405,165.25078 L 159.95317,168.4447\" /> </g> </svg>",
"verboden-voetgangers": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <g > <path fill=\"#2a2d2f\" d=\"M 147.90861,82.141982 C 156.36403,82.141982 163.25908,75.279797 163.25908,66.791929 C 163.25908,58.30406 156.36403,51.441876 147.90861,51.441876 C 139.42051,51.441876 132.55814,58.30406 132.55814,66.791929 C 132.55814,75.279797 139.42051,82.141982 147.90861,82.141982\" /> <path fill=\"#2a2d2f\" d=\"M 147.90861,84.437546 C 143.18665,84.437546 138.93851,86.545217 136.13638,89.927294 L 92.41327,134.67037 L 97.96852,140.47872 L 132.81139,113.76522 C 133.51397,128.64145 136.52034,144.21207 136.52034,144.21207 L 109.10353,242.88048 L 119.34807,242.88048 L 151.60939,168.58917 L 163.2264,200.40846 L 191.08436,241.95736 L 199.44992,234.99714 L 177.17172,191.56932 L 167.18044,141.40185 L 166.92718,114.46777 L 174.62284,120.05555 L 179.94935,146.98963 L 187.60416,147.43077 L 185.27586,114.01846 L 160.2282,88.015685 C 154.64027,82.909893 147.90861,84.437546 147.90861,84.437546\" /> </g> </svg>",
"verboden-vrachtauto": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <path fill=\"#2a2d2f\" d=\"M 103.09375 109.125 L 102.78125 154.3125 C 102.78125 154.3125 101.47872 155.15979 101.25 153.46875 C 100.42499 147.43983 98.81511 130.77876 97.5 120.28125 L 70.59375 120.28125 L 58.53125 148.125 L 61.28125 169.03125 L 57.8125 169.03125 L 57.8125 175.78125 L 75.25 175.78125 C 75.47054 158.57678 102.77519 158.97111 103.09375 175.375 L 161.625 175.0625 C 163.69977 159.51638 183.22395 162.09375 192.25 162.09375 C 201.08819 162.09375 217.81522 159.25989 219.1875 175.3125 L 239.625 175.3125 L 239.625 109.125 L 103.09375 109.125 z M 74.90625 126.46875 L 91.96875 126.46875 L 92.28125 127.40625 L 93.15625 145.96875 L 67.1875 145.96875 L 74.90625 126.46875 z M 89.1875 164.375 C 82.164647 164.375 76.46875 170.07089 76.46875 177.09375 C 76.46875 184.1166 82.164647 189.8125 89.1875 189.8125 C 96.210353 189.8125 101.90625 184.1166 101.90625 177.09375 C 101.90625 170.07089 96.210353 164.375 89.1875 164.375 z M 176.09375 164.375 C 169.07089 164.375 163.375 170.07089 163.375 177.09375 C 163.375 184.1166 169.07089 189.8125 176.09375 189.8125 C 183.1166 189.8125 188.8125 184.1166 188.8125 177.09375 C 188.8125 170.07089 183.1166 164.375 176.09375 164.375 z M 205.3125 164.375 C 198.28965 164.375 192.59375 170.07089 192.59375 177.09375 C 192.59375 184.1166 198.28965 189.8125 205.3125 189.8125 C 212.33536 189.8125 218.03125 184.1166 218.03125 177.09375 C 218.03125 170.07089 212.33536 164.375 205.3125 164.375\" /> </svg>",
"verboden-brommers": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <g > <path fill=\"#2a2d2f\" d=\"M 206.69099,199.03603 C 224.43407,199.03603 238.82606,184.64178 238.82606,166.89813 C 238.82606,149.15448 224.43407,134.7684 206.69099,134.7684 C 188.94874,134.7684 174.58779,149.15448 174.58779,166.89813 C 174.58779,184.64178 188.94874,199.03603 206.69099,199.03603\" /> <path fill=\"#f7fbf5\" d=\"M 206.69099,188.24442 C 218.4982,188.24442 228.07189,178.70272 228.07189,166.89813 C 228.07189,155.09354 218.4982,145.55183 206.69099,145.55183 C 194.88379,145.55183 185.34277,155.09354 185.34277,166.89813 C 185.34277,178.70272 194.88379,188.24442 206.69099,188.24442\" /> <path fill=\"#2a2d2f\" d=\"M 94.84077,199.03603 C 112.58384,199.03603 126.97583,184.64178 126.97583,166.89813 C 126.97583,149.15448 112.58384,134.7684 94.84077,134.7684 C 77.09851,134.7684 62.73756,149.15448 62.73756,166.89813 C 62.73756,184.64178 77.09851,199.03603 94.84077,199.03603\" /> <path fill=\"#f7fbf5\" d=\"M 94.84077,188.24442 C 106.64797,188.24442 116.22166,178.70272 116.22166,166.89813 C 116.22166,155.09354 106.64797,145.55183 94.84077,145.55183 C 83.06542,145.55183 73.49173,155.09354 73.49173,166.89813 C 73.49173,178.70272 83.06542,188.24442 94.84077,188.24442\" /> <path fill=\"#2a2d2f\" d=\"M 142.35714,91.716363 L 128.06073,91.716363 C 128.06073,91.716363 120.6895,91.013806 116.76411,100.93947 L 89.79862,165.74626 C 89.79862,165.74626 87.69256,170.59881 92.09667,172.19998 C 96.46811,173.82567 99.69174,168.05 99.69174,168.05 L 127.61386,102.78572 L 142.35714,102.78572 L 142.35714,91.716363\" /> <path fill=\"#2a2d2f\" d=\"M 117.6897,115.45625 L 141.91027,115.93824 L 151.57955,131.37816 L 144.20832,152.60191 L 150.43093,161.60444 L 207.84042,161.82501 C 207.84042,161.82501 212.91443,161.60444 212.91443,166.44882 C 212.91443,171.26869 208.31915,172.19998 208.31915,172.19998 L 151.35653,172.45323 C 151.35653,172.45323 144.20832,173.82567 139.13432,164.60257 C 139.13432,164.60257 115.61549,126.08447 115.39247,126.08447 C 115.13677,126.08447 117.6897,115.45625 117.6897,115.45625\" /> <path fill=\"#2a2d2f\" d=\"M 229.28504,115.7095 L 229.76377,128.38003 L 199.31976,130.00572 C 199.31976,130.00572 191.72469,130.93701 188.24617,135.30757 C 184.79951,139.67813 179.94935,137.83188 178.57689,134.60502 C 177.1734,131.37816 171.39683,121.23193 171.39683,121.23193 C 171.39683,121.23193 169.32262,115.7095 176.47083,115.7095 L 229.28504,115.7095\" /> <path fill=\"#2a2d2f\" d=\"M 96.02206,135.75688 L 96.46811,129.08259 C 96.46811,129.08259 85.87406,127.93889 81.46994,130.68377 L 83.54415,137.15383 L 96.02206,135.75688\" /> </g> </svg>",
"verboden-auto": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <path fill=\"#2a2d2f\" d=\"M 150.16337,181.31689 L 194.5107,181.31689 L 194.5107,201.96879 C 194.5107,205.98807 197.41872,205.82469 197.41872,205.82469 L 210.81523,205.82469 C 210.81523,205.82469 213.72325,205.98807 213.72325,201.96879 L 213.72325,181.31689 L 214.99754,181.31689 L 224.02385,170.98276 L 224.02385,138.07695 L 214.99754,131.3128 L 201.94412,98.25178 C 172.74955,94.36321 150,94.0446 150,94.19982 C 150,94.0446 127.28312,94.36321 98.08855,98.25178 L 85.00245,131.3128 L 75.96798,138.07695 L 75.96798,170.98276 L 85.00245,181.31689 L 86.30943,181.31689 L 86.30943,201.96879 C 86.30943,205.98807 89.21745,205.82469 89.21745,205.82469 L 102.58128,205.82469 C 102.58128,205.82469 105.4893,205.98807 105.4893,201.96879 L 105.4893,181.31689 L 150.16337,181.31689\" /> <path fill=\"#f7fbf5\" d=\"M 150,129.04991 C 150,128.88653 188.22904,130.00572 206.92697,131.47619 L 207.08217,131.41083 L 197.10015,106.13512 C 167.8974,102.27923 150,101.95245 150,102.11584 C 150,101.95245 132.1026,102.27923 102.89985,106.13512 L 92.91782,131.41083 L 93.07303,131.47619 C 111.77095,130.00572 150,128.88653 150,129.04991\" /> <path fill=\"#f7fbf5\" d=\"M 111.03578,160.03594 L 86.21141,160.03594 C 83.56477,160.03594 83.40958,157.29107 83.40958,157.29107 L 83.40958,144.46532 C 83.40958,144.46532 83.56477,141.72045 86.21141,141.72045 L 106.79627,141.72045 C 109.4429,141.72045 110.36595,143.5667 110.7172,144.36729 C 111.29718,145.67437 113.97648,157.29107 113.97648,157.29107 C 113.97648,159.83988 111.03578,160.03594 111.03578,160.03594\" /> <path fill=\"#f7fbf5\" d=\"M 188.96422,160.03594 L 213.78859,160.03594 C 216.46789,160.03594 216.59042,157.29107 216.59042,157.29107 L 216.59042,144.46532 C 216.59042,144.46532 216.46789,141.72045 213.78859,141.72045 L 193.2364,141.72045 C 190.5571,141.72045 189.63405,143.5667 189.2828,144.36729 C 188.70282,145.67437 186.0562,157.29107 186.0562,157.29107 C 186.0562,159.83988 188.96422,160.03594 188.96422,160.03594\" /> </svg>",
"inhaalverbod": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /> <path fill=\"#c1121c\" d=\"M 61.16843,156.36794 C 60.62604,156.36794 60.17922,155.91863 60.17922,155.34678 L 60.17922,146.37693 C 60.17922,145.80508 60.62604,145.35577 61.16843,145.35577 L 61.80639,145.35577 C 62.34878,145.35577 62.7956,145.80508 62.7956,146.37693 L 62.7956,155.34678 C 62.7956,155.91863 62.34878,156.36794 61.80639,156.36794 L 61.16843,156.36794 z M 86.63138,153.10841 L 108.13749,153.10841 L 108.13749,156.55584 L 86.63138,156.55584 L 86.63138,153.10841 z M 97.48001,165.29695 L 121.98561,165.29695 L 121.98561,176.14574 C 121.98561,178.28609 123.61278,178.18806 123.61278,178.18806 L 130.98406,178.18806 C 130.98406,178.18806 132.61124,178.28609 132.61124,176.14574 L 132.61124,165.29695 L 133.31291,165.29695 L 138.29082,159.83988 L 138.29082,142.54554 L 133.31291,138.97557 L 126.10173,122.28576 C 109.95663,120.24344 97.38444,120.08006 97.38444,120.17809 C 97.38444,120.08006 84.81225,120.24344 68.699,122.28576 L 61.45596,138.97557 L 56.47806,142.54554 L 56.47806,159.83988 L 61.45596,165.29695 L 62.18949,165.29695 L 62.18949,176.14574 C 62.18949,178.28609 63.78481,178.18806 63.78481,178.18806 L 71.18795,178.18806 C 71.18795,178.18806 72.78326,178.28609 72.78326,176.14574 L 72.78326,165.29695 L 97.48001,165.29695 z M 65.92251,138.87754 L 65.8588,139.03276 L 71.34724,126.42758 C 87.49316,124.38526 97.38444,124.23005 97.38444,124.32808 C 97.38444,124.23005 107.27571,124.38526 123.42164,126.42758 L 128.94193,138.87754 L 128.84636,139.06544 C 128.94193,139.03276 97.38444,138.77951 97.38444,138.87754 C 97.38444,138.77951 65.92251,138.87754 65.92251,138.87754 z M 133.05805,156.36794 C 132.51566,156.36794 132.1007,155.91863 132.1007,155.34678 L 132.1007,146.37693 C 132.1007,145.80508 132.51566,145.35577 133.05805,145.35577 L 133.69602,145.35577 C 134.23841,145.35577 134.68523,145.80508 134.68523,146.37693 L 134.68523,155.34678 C 134.68523,155.91863 134.23841,156.36794 133.69602,156.36794 L 133.05805,156.36794\" /> <path fill=\"#2a2d2f\" d=\"M 166.11529,156.36794 C 166.65768,156.36794 167.07264,155.91863 167.07264,155.34678 L 167.07264,146.37693 C 167.07264,145.80508 166.65768,145.35577 166.11529,145.35577 L 165.47651,145.35577 C 164.93412,145.35577 164.48812,145.80508 164.48812,146.37693 L 164.48812,155.34678 C 164.48812,155.91863 164.93412,156.36794 165.47651,156.36794 L 166.11529,156.36794 z M 201.59695,165.29695 L 177.09135,165.29695 L 177.09135,176.14574 C 177.09135,178.28609 175.49603,178.18806 175.49603,178.18806 L 168.09371,178.18806 C 168.09371,178.18806 166.49758,178.28609 166.49758,176.14574 L 166.49758,165.29695 L 165.76404,165.29695 L 160.78614,159.83988 L 160.78614,142.54554 L 165.76404,138.97557 L 173.00708,122.28576 C 189.12115,120.24344 201.69252,120.08006 201.69252,120.17809 C 201.69252,120.08006 214.26471,120.24344 230.37877,122.28576 L 237.62181,138.97557 L 242.59972,142.54554 L 242.59972,159.83988 L 237.62181,165.29695 L 236.91932,165.29695 L 236.91932,176.14574 C 236.91932,178.28609 235.29215,178.18806 235.29215,178.18806 L 227.88982,178.18806 C 227.88982,178.18806 226.29451,178.28609 226.29451,176.14574 L 226.29451,165.29695 L 201.59695,165.29695 z M 201.69252,138.87754 C 201.69252,138.77951 233.25001,139.03276 233.15444,139.06544 L 233.25001,138.87754 L 227.72972,126.42758 C 211.58461,124.38526 201.69252,124.23005 201.69252,124.32808 C 201.69252,124.23005 191.80124,124.38526 175.65532,126.42758 L 170.13584,139.03276 L 170.23141,138.87754 C 170.23141,138.87754 201.69252,138.77951 201.69252,138.87754 z M 190.93946,156.55584 L 212.47825,156.55584 L 212.47825,153.10841 L 190.93946,153.10841 L 190.93946,156.55584 z M 238.00492,156.36794 C 238.54731,156.36794 238.99331,155.91863 238.99331,155.34678 L 238.99331,146.37693 C 238.99331,145.80508 238.54731,145.35577 238.00492,145.35577 L 237.36614,145.35577 C 236.82375,145.35577 236.40879,145.80508 236.40879,146.37693 L 236.40879,155.34678 C 236.40879,155.91863 236.82375,156.36794 237.36614,156.36794 L 238.00492,156.36794\" /> </svg>",
"max30": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"39\" /><path fill=\"#2a2d2f\" transform=\"translate(-20 0)\" d=\"m 134.5625,100 c -2.31123,1e-4 -4.73549,0.40646 -7.3125,1.25 -2.57707,0.84374 -5.06806,2.00129 -7.46875,3.46875 -2.40074,1.46765 -4.57543,3.25508 -6.53125,5.34375 -1.95585,2.08885 -3.49643,4.32083 -4.5625,6.71875 l 11.625,5.875 c 0.44486,-1.06601 1.11158,-2.20581 2,-3.40625 0.88837,-1.20028 1.94236,-2.25426 3.1875,-3.1875 1.24509,-0.93308 2.663,-1.72111 4.21875,-2.34375 1.55568,-0.62247 3.25864,-0.90616 5.125,-0.90625 1.9558,9e-5 3.83465,0.35051 5.65625,1.0625 1.82151,0.71216 3.41667,1.64483 4.75,2.84375 1.33323,1.19908 2.38721,2.61835 3.1875,4.21875 0.80019,1.60055 1.18745,3.24758 1.1875,4.9375 -5e-5,1.86639 -0.17594,3.67292 -0.53125,5.40625 -0.35541,1.73346 -1.07671,3.26053 -2.1875,4.59375 -1.11089,1.33334 -2.75927,2.40642 -4.9375,3.25 -2.17832,0.8437 -5.03748,1.28131 -8.59375,1.28125 l 0,13.0625 c 1.06876,-0.35532 2.4022,-0.53121 4,-0.53125 1.68995,4e-5 3.4284,0.29725 5.25,0.875 1.82151,0.57785 3.4699,1.47503 4.9375,2.71875 1.46751,1.2438 2.66054,2.92902 3.59375,5.0625 0.93311,2.13355 1.4062,4.72812 1.40625,7.75 -5e-5,3.28779 -0.66678,6.04473 -2,8.3125 -1.33333,2.26781 -2.91498,4.10983 -4.78125,5.53125 -1.86637,1.42146 -3.82969,2.43995 -5.875,3.0625 -2.0454,0.62257 -3.7661,0.93751 -5.1875,0.9375 -1.511,1e-5 -3.17712,-0.19362 -5,-0.59375 -1.82295,-0.40011 -3.61174,-1.08457 -5.34375,-2.0625 -1.73207,-0.9779 -3.3818,-2.34683 -4.9375,-4.125 -1.55574,-1.77814 -2.76651,-4.0946 -3.65625,-6.9375 L 103.5,177.875 c 3.20095,7.91288 7.53395,13.57797 13,17 5.46602,3.42204 11.55097,5.125 18.21875,5.125 3.91163,0 7.65024,-0.68446 11.25,-2.0625 3.59967,-1.37804 6.79421,-3.34136 9.59375,-5.875 2.79942,-2.53363 5.05994,-5.55093 6.75,-9.0625 1.68993,-3.51154 2.60485,-7.39191 2.78125,-11.65625 l 0,-1.34375 c -7e-5,-3.82212 -0.42417,-7.17347 -1.3125,-10.0625 -0.88846,-2.88896 -1.90697,-5.32537 -3.0625,-7.28125 -1.15566,-1.95579 -2.27637,-3.48286 -3.34375,-4.59375 -1.0675,-1.11079 -1.7697,-1.83209 -2.125,-2.1875 0.3553,-0.44482 0.91846,-1.17828 1.71875,-2.15625 0.80018,-0.97786 1.60595,-2.26231 2.40625,-3.90625 0.80017,-1.64382 1.48464,-3.64398 2.0625,-6 0.57774,-2.35589 0.87493,-5.18092 0.875,-8.46875 -7e-5,-3.64576 -0.82494,-7.02699 -2.46875,-10.09375 -1.64394,-3.06659 -3.76541,-5.73347 -6.34375,-8 -2.57845,-2.26634 -5.49218,-4.02389 -8.78125,-5.3125 -3.28916,-1.28842 -6.58728,-1.9374 -9.875,-1.9375 l -0.28125,0 z m 76.21875,0.125 c -5.77803,1e-4 -10.72317,1.35128 -14.8125,4.0625 -4.08938,2.71141 -7.42298,6.34085 -10,10.875 -2.57705,4.53431 -4.47364,9.70993 -5.71875,15.53125 -1.24513,5.82146 -1.87501,11.83968 -1.875,18.0625 l 0,1.0625 c 0.0895,6.31243 0.73714,12.46971 1.9375,18.46875 1.20035,5.9991 3.0792,11.3506 5.65625,16.0625 2.57702,4.71192 5.91063,8.49952 10,11.34375 4.08933,2.84424 9.03447,4.28125 14.8125,4.28125 5.68843,0 10.56685,-1.41927 14.65625,-4.21875 4.0893,-2.79947 7.44064,-6.4835 10.0625,-11.0625 2.62173,-4.57897 4.56867,-9.79007 5.8125,-15.65625 1.24369,-5.86612 1.87493,-11.90208 1.875,-18.125 l 0,-1.09375 c -0.0869,-6.30962 -0.75496,-12.41926 -2,-18.375 -1.24519,-5.9556 -3.17303,-11.25253 -5.75,-15.875 -2.5771,-4.62231 -5.9107,-8.32407 -10,-11.125 -4.0894,-2.80074 -8.96782,-4.21865 -14.65625,-4.21875 z M 210.78125,112.9375 c 3.28772,9e-5 6.14959,0.98175 8.59375,2.9375 2.44407,1.95592 4.46197,4.6037 6.0625,7.9375 1.60042,3.33395 2.77571,7.21296 3.53125,11.65625 0.75542,4.44342 1.15619,9.18278 1.15625,14.25 -6e-5,5.06732 -0.40083,9.87341 -1.15625,14.40625 -0.75553,4.53291 -1.93083,8.49639 -3.53125,11.875 -1.60053,3.37865 -3.61843,6.06328 -6.0625,8.0625 -2.44416,1.99925 -5.30603,3.00001 -8.59375,3 -3.37732,1e-5 -6.25557,-1.00075 -8.65625,-3 -2.40074,-1.99922 -4.38181,-4.68385 -5.9375,-8.0625 -1.55574,-3.37861 -2.73103,-7.34209 -3.53125,-11.875 -0.80026,-4.53284 -1.21877,-9.33893 -1.21875,-14.40625 -2e-5,-5.06722 0.3695,-9.80658 1.125,-14.25 0.75546,-4.44329 1.962,-8.32231 3.5625,-11.65625 1.60045,-3.3338 3.59926,-5.98158 6,-7.9375 2.40068,-1.95575 5.27893,-2.93741 8.65625,-2.9375\" /></svg>",
"max50": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"50\" cy=\"50\" r=\"43.5\" fill=\"#f7fbf5\" stroke=\"#c1121c\" stroke-width=\"13\" /> <g > <path fill=\"#2a2d2f\" d=\"M 29.727338,42.532742 C 31.248298,41.650557 31.567411,41.258475 35.587909,41.258475 C 41.129094,41.258475 49.903885,43.0773 49.521058,53.467476 C 49.372121,57.720478 47.755318,66.016827 35.556052,66.016827 C 29.089384,66.016827 21.569535,61.880905 21.463346,61.902687 L 24.983935,56.010564 C 25.026411,56.20116 31.950238,59.487571 35.556052,59.487571 C 39.470087,59.487571 42.979786,57.646963 42.979786,53.957579 C 42.979786,50.276363 41.852544,47.627086 35.683479,47.77684 C 34.566856,47.809513 31.152728,47.989218 29.270179,49.797152 L 23.526689,48.266943 L 23.601022,31.015329 L 46.500376,31.015329 L 46.500376,37.525526 L 29.801943,37.525526 L 29.727338,42.532742\" /> <path fill=\"#2a2d2f\" d=\"M 67.453195,30.429929 C 76.568337,30.429929 81.790409,37.727013 81.790409,48.117189 C 81.790409,58.518256 76.419399,65.858905 67.453195,65.858905 C 58.48699,65.858905 53.094743,58.678901 53.094743,48.117189 C 53.094743,37.727013 58.48699,30.429929 67.453195,30.429929 z M 67.453195,59.487571 C 72.111646,59.487571 75.408966,56.08408 75.408966,48.117189 C 75.408966,40.618618 72.111646,36.959185 67.453195,36.959185 C 62.784125,36.959185 59.795299,40.618618 59.795299,48.117189 C 59.795299,55.776404 62.784125,59.487571 67.453195,59.487571\" /> </g> </svg>",
"fietspad": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 40.13024,168.25261 C 40.13024,144.4042 59.47123,125.06102 83.31697,125.06102 C 107.16273,125.06102 126.47002,144.4042 126.47002,168.25261 C 126.47002,192.10103 107.16273,211.4105 83.31697,211.4105 C 59.47123,211.4105 40.13024,192.10103 40.13024,168.25261 z M 83.24961,200.78318 C 101.24339,200.78318 115.84386,186.18106 115.84386,168.18523 C 115.84386,150.18948 101.24339,135.58738 83.24961,135.58738 C 65.25585,135.58738 50.65537,150.18948 50.65537,168.18523 C 50.65537,186.18106 65.25585,200.78318 83.24961,200.78318 z\" /> <path fill=\"#f7fbf5\" d=\"M 139.52961,83.418936 L 139.52961,72.858975 L 120.77803,72.858975 C 112.35793,72.858975 109.92452,83.418936 109.92452,83.418936 C 104.07254,100.12626 80.0584,168.0253 80.0584,168.0253 C 77.625,174.13897 87.35863,177.59154 89.66573,171.73897 C 91.93076,165.8863 119.36345,88.547344 119.36345,88.547344 C 121.24115,82.694764 126.6637,83.418936 126.6637,83.418936 L 139.52961,83.418936\" /> <path fill=\"#f7fbf5\" d=\"M 222.37504,162.92214 C 218.13973,153.77683 202.41099,120.12632 192.44999,98.745219 L 110.64865,98.745219 L 104.07254,116.14311 L 154.78685,173.4484 L 216.39678,173.4484 C 228.39543,173.4484 222.37504,162.92214 222.37504,162.92214\" /> <path fill=\"#0e518d\" d=\"M 210.93213,162.85475 C 203.89293,148.05893 193.43515,125.49049 185.96651,109.56627 L 111.92851,109.43995 L 159.35898,162.85475 L 210.93213,162.85475\" /> <path fill=\"#f7fbf5\" d=\"M 210.24168,83.418936 L 210.24168,91.839986 L 173.79945,91.705217 C 167.51806,91.705217 167.38334,83.418936 173.79945,83.418936 C 177.09172,83.418936 210.24168,83.418936 210.24168,83.418936\" /> <path fill=\"#f7fbf5\" d=\"M 175.01195,168.25261 C 175.01195,144.4042 194.35294,125.06102 218.19869,125.06102 C 242.01917,125.06102 261.35175,144.4042 261.35175,168.25261 C 261.35175,192.10103 242.01917,211.4105 218.19869,211.4105 C 194.35294,211.4105 175.01195,192.10103 175.01195,168.25261 z M 218.13973,200.78318 C 236.12509,200.78318 250.73399,186.18106 250.73399,168.18523 C 250.73399,150.18948 236.12509,135.58738 218.13973,135.58738 C 200.14597,135.58738 185.53708,150.18948 185.53708,168.18523 C 185.53708,186.18106 200.14597,200.78318 218.13973,200.78318\" /> <path fill=\"#f7fbf5\" d=\"M 162.18812,171.14948 L 200.21333,90.290476 L 190.67336,85.818943 L 152.52184,167.13266 L 162.18812,171.14948\" /> </g> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> </svg>",
"fiets-bromfietspad": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 195.07351,136.48858 C 209.01546,136.48858 220.32348,125.18025 220.32348,111.23791 C 220.32348,97.3037 209.01546,86.027885 195.07351,86.027885 C 181.13968,86.027885 169.86418,97.3037 169.86418,111.23791 C 169.86418,125.18025 181.13968,136.48858 195.07351,136.48858\" /> <path fill=\"#0e518d\" d=\"M 195.07351,128.04188 C 204.34917,128.04188 211.87701,120.51383 211.87701,111.23791 C 211.87701,101.97011 204.34917,94.474585 195.07351,94.474585 C 185.83849,94.474585 178.31065,101.97011 178.31065,111.23791 C 178.31065,120.51383 185.83849,128.04188 195.07351,128.04188\" /> <path fill=\"#f7fbf5\" d=\"M 107.21076,136.48858 C 121.15271,136.48858 132.45261,125.18025 132.45261,111.23791 C 132.45261,97.3037 121.15271,86.027885 107.21076,86.027885 C 93.26881,86.027885 81.96079,97.3037 81.96079,111.23791 C 81.96079,125.18025 93.26881,136.48858 107.21076,136.48858\" /> <path fill=\"#0e518d\" d=\"M 107.21076,128.04188 C 116.4783,128.04188 124.00614,120.51383 124.00614,111.23791 C 124.00614,101.97011 116.4783,94.474585 107.21076,94.474585 C 97.9351,94.474585 90.43977,101.97011 90.43977,111.23791 C 90.43977,120.51383 97.9351,128.04188 107.21076,128.04188\" /> <path fill=\"#f7fbf5\" d=\"M 144.5573,52.17605 L 133.31432,52.17605 C 133.31432,52.17605 127.50179,51.631364 124.42074,59.411434 L 103.2436,110.35178 C 103.2436,110.35178 101.58521,114.16458 105.04833,115.40029 C 108.47895,116.66851 111.02345,112.16469 111.02345,112.16469 L 132.93224,60.874769 L 144.5573,60.874769 L 144.5573,52.17605\" /> <path fill=\"#f7fbf5\" d=\"M 125.15239,70.849841 L 144.17522,71.199416 L 151.79249,83.361362 L 145.97995,100.03526 L 150.87386,107.08366 L 196.00027,107.27064 C 196.00027,107.27064 199.99993,107.08366 199.99993,110.88833 C 199.99993,114.70114 196.34983,115.40029 196.34983,115.40029 L 151.60551,115.5954 C 151.60551,115.5954 145.97995,116.66851 142.01279,109.43313 C 142.01279,109.43313 123.53463,79.166466 123.33953,79.166466 C 123.15255,79.166466 125.15239,70.849841 125.15239,70.849841\" /> <path fill=\"#f7fbf5\" d=\"M 212.86067,71.036823 L 213.21024,80.979377 L 189.29349,82.247601 C 189.29349,82.247601 183.29398,82.979269 180.59501,86.442497 C 177.86353,89.873206 174.08335,88.40987 172.97775,85.865292 C 171.89653,83.361362 167.35219,75.386182 167.35219,75.386182 C 167.35219,75.386182 165.73444,71.036823 171.35186,71.036823 L 212.86067,71.036823\" /> <path fill=\"#f7fbf5\" d=\"M 108.12938,86.792071 L 108.47895,81.515933 C 108.47895,81.515933 100.16256,80.629802 96.69943,82.784157 L 98.3497,87.865184 L 108.12938,86.792071\" /> </g> <g > <path fill=\"#f7fbf5\" d=\"M 109.14556,233.02809 C 124.10369,233.02809 136.23278,220.89867 136.23278,205.90761 C 136.23278,190.94907 124.10369,178.81963 109.14556,178.81963 C 94.18743,178.81963 82.05834,190.94907 82.05834,205.90761 C 82.05834,220.89867 94.18743,233.02809 109.14556,233.02809\" /> <path fill=\"#0e518d\" d=\"M 109.11304,226.32927 C 120.42106,226.32927 129.56666,217.18342 129.56666,205.87509 C 129.56666,194.56676 120.42106,185.42091 109.11304,185.42091 C 97.81316,185.42091 88.66756,194.56676 88.66756,205.87509 C 88.66756,217.18342 97.81316,226.32927 109.11304,226.32927\" /> <path fill=\"#f7fbf5\" d=\"M 144.42723,152.68283 L 144.42723,146.04904 L 132.68023,146.04904 C 127.37172,146.04904 125.88403,152.68283 125.88403,152.68283 C 122.20141,163.16194 107.1132,205.77753 107.1132,205.77753 C 105.593,209.62285 111.69007,211.78534 113.11272,208.10261 C 114.54349,204.41176 131.78599,155.89404 131.78599,155.89404 C 132.96476,152.21131 136.36285,152.68283 136.36285,152.68283 L 144.42723,152.68283\" /> <path fill=\"#f7fbf5\" d=\"M 196.43925,202.57446 C 193.7728,196.85931 183.89556,175.70598 177.67655,162.30833 L 126.32302,162.30833 L 122.20141,173.20205 L 154.01995,209.17573 L 192.69159,209.17573 C 200.21942,209.17573 196.43925,202.57446 196.43925,202.57446\" /> <path fill=\"#0e518d\" d=\"M 189.26911,202.54194 C 184.85483,193.23349 178.27813,179.07165 173.61184,169.07219 L 127.11971,169.00715 L 156.90589,202.54194 L 189.26911,202.54194\" /> <path fill=\"#f7fbf5\" d=\"M 188.82199,152.68283 L 188.82199,157.95897 L 165.95394,157.86141 C 162.0193,157.86141 161.92174,152.68283 165.95394,152.68283 C 168.0188,152.68283 188.82199,152.68283 188.82199,152.68283\" /> <path fill=\"#f7fbf5\" d=\"M 166.71809,205.90761 C 166.71809,190.94907 178.84719,178.81963 193.80532,178.81963 C 208.79596,178.81963 220.92506,190.94907 220.92506,205.90761 C 220.92506,220.89867 208.79596,233.02809 193.80532,233.02809 C 178.84719,233.02809 166.71809,220.89867 166.71809,205.90761 z M 193.7728,226.32927 C 205.08082,226.32927 214.25893,217.18342 214.25893,205.87509 C 214.25893,194.56676 205.08082,185.42091 193.7728,185.42091 C 182.50543,185.42091 173.32731,194.56676 173.32731,205.87509 C 173.32731,217.18342 182.50543,226.32927 193.7728,226.32927\" /> <path fill=\"#f7fbf5\" d=\"M 158.68624,207.75304 L 182.52982,156.96715 L 176.5303,154.17868 L 152.58917,205.24098 L 158.68624,207.75304\" /> </g> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> </svg>",
"onverplicht-fietspad": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 100\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"300\" height=\"100\" fill=\"#0e518d\" /> <path fill=\"#f7fbf5\" d=\"M 26.149505,71.540996 L 26.149505,47.622659 L 22.596029,47.622659 L 22.596029,40.697107 L 26.149505,40.697107 L 26.149505,39.05364 C 26.367214,32.303918 28.855425,30.515191 33.894043,30.515191 C 35.50361,30.515191 37.058739,30.90504 38.691626,31.14201 L 38.691626,36.546372 C 37.571933,36.485222 36.421132,36.607532 35.293662,36.607532 C 32.984291,36.607532 32.890995,38.159281 32.859888,40.039727 L 32.859888,40.697107 L 38.753833,40.697107 L 38.753833,47.622659 L 32.859888,47.622659 L 32.859888,71.540996 L 26.149505,71.540996\" /> <path fill=\"#f7fbf5\" d=\"M 51.420366,71.540996 L 58.954965,71.540996 L 58.954965,40.727687 L 51.420366,40.727687 L 51.420366,71.540996 z M 55.245978,38.39624 C 57.345408,38.39624 59.017173,36.752773 59.017173,34.727095 C 59.017173,32.663178 57.345408,31.0197 55.245978,31.0197 C 53.185434,31.0197 51.513671,32.663178 51.513671,34.727095 C 51.513671,36.752773 53.185434,38.39624 55.245978,38.39624\" /> <path fill=\"#f7fbf5\" d=\"M 95.461654,66.702293 C 93.370004,70.554907 89.295563,72.465925 84.225826,72.465925 C 75.050572,72.465925 71.411559,65.479224 71.411559,56.375126 C 71.411559,47.355108 75.625971,39.802758 84.684603,39.802758 C 93.214481,39.978577 97.28893,45.80336 97.28893,54.341799 L 97.28893,57.238916 L 77.904234,57.238916 C 77.297725,61.152679 78.635136,66.404164 84.163628,66.404164 C 89.544381,66.404164 90.788486,63.507068 90.788486,63.270088 L 95.461654,66.702293 z M 90.819575,52.759492 C 90.905119,48.165387 88.99231,44.610893 84.319142,44.610893 C 80.3069,44.610893 77.904234,48.280048 77.904234,52.759492 L 90.819575,52.759492\" /> <path fill=\"#f7fbf5\" d=\"M 113.08126,40.819418 L 113.08126,32.877216 L 119.79165,31.0197 L 119.79165,40.819418 L 128.02606,40.880577 L 128.02606,46.61364 L 119.79165,46.667149 L 119.79165,63.002548 C 119.79165,65.211685 121.4323,65.930244 123.83499,65.930244 C 126.29208,65.930244 127.96386,63.063698 127.96386,62.910819 L 126.81306,70.379099 C 125.95773,73.390865 113.3223,75.661153 113.08126,64.676606 L 113.08126,46.789449 L 107.00848,46.728299 L 107.00848,40.880577 L 113.08126,40.819418\" /> <path fill=\"#f7fbf5\" d=\"M 159.2453,47.653228 C 157.18474,46.728299 152.16945,45.298851 149.9534,45.298851 C 147.94728,45.298851 146.2522,46.25437 146.2522,47.981928 C 146.2522,50.703223 150.59101,51.865123 155.02312,53.539169 C 159.49412,55.182647 163.7474,57.422365 163.7474,62.314579 C 163.7474,68.200531 157.79125,72.557655 150.77761,72.557655 C 145.28023,72.557655 139.50292,69.39301 137.47349,65.035886 L 142.87755,62.857318 C 144.39382,65.150535 147.30969,66.794024 150.77761,66.794024 C 153.84122,66.794024 156.48494,65.540384 156.48494,62.910819 C 156.48494,61.244409 155.54409,60.464722 153.84122,59.539782 L 146.73428,56.436276 C 142.54321,54.57877 139.47181,52.881782 139.47181,48.639316 C 139.47181,43.624803 144.48712,39.649868 150.59101,39.649868 C 156.15059,39.649868 162.13006,42.875674 161.98233,42.875674 L 159.2453,47.653228\" /> <path fill=\"#f7fbf5\" d=\"M 177.44032,46.25437 C 177.37812,44.396852 177.23038,42.546985 177.44032,40.605377 L 184.18181,40.605377 L 184.15849,42.875674 L 184.18181,42.875674 C 185.18486,41.652616 187.2843,39.833338 191.6231,39.802758 C 201.25712,39.711018 203.53537,47.775538 203.53537,56.138176 C 203.53537,64.049787 198.5823,71.456907 191.50647,71.540996 C 188.59061,71.602145 186.70891,71.242876 184.36843,68.047651 L 184.15849,68.047651 L 184.15849,78.649987 L 177.44032,82.082184 L 177.44032,46.25437 z M 184.15849,62.253429 C 185.09934,63.690527 187.8908,65.723855 191.47537,65.150535 C 193.62922,64.791275 197.15159,61.810069 197.15159,56.015867 C 197.15159,50.252225 195.26989,45.97918 191.53758,45.86452 C 187.85969,45.74221 185.06823,46.8506 184.15849,48.608746 L 184.15849,62.253429\" /> <path fill=\"#f7fbf5\" d=\"M 214.70901,46.61364 C 216.13973,41.622046 220.81288,39.802758 226.25584,39.802758 C 232.69409,39.802758 239.07012,41.713776 239.07012,50.313375 L 239.07012,65.035886 C 239.07012,66.404164 239.13232,68.97258 239.31116,71.540996 C 239.31116,71.540996 232.56969,71.724457 232.56969,71.571576 C 232.66299,70.738357 232.53858,68.643881 232.63188,66.946902 L 233.17616,66.946902 C 231.23226,70.822438 227.74098,72.465925 223.4255,72.465925 C 216.34968,72.465925 212.70287,67.061563 212.70287,61.06095 C 212.70287,53.89846 219.93425,50.642064 224.12531,50.787305 C 228.68184,50.970764 232.53858,52.400201 232.53858,52.400201 C 232.53858,47.056989 232.81072,44.373923 226.4969,44.373923 C 223.48772,44.373923 220.33081,45.62755 220.02755,48.731047 L 214.70901,46.61364 z M 224.28082,55.595428 C 219.05559,55.595428 218.50352,60.671101 218.50352,60.671101 C 218.50352,64.493146 220.72735,66.977483 224.24972,66.977483 C 228.13755,66.977483 231.80765,64.676606 232.53858,62.016459 L 232.53858,57.238916 C 232.53858,57.238916 229.41276,55.595428 224.28082,55.595428\" /> <path fill=\"#f7fbf5\" d=\"M 278.25162,65.899664 C 278.31382,67.718951 278.46156,69.56882 278.25162,71.540996 L 271.51013,71.540996 L 271.54124,69.2707 L 271.51013,69.2707 C 270.47597,70.470828 268.40765,72.320695 264.06884,72.351267 C 254.44258,72.435355 252.1643,64.347906 252.1643,55.985287 C 252.1643,48.073657 257.10963,40.697107 264.18548,40.574807 C 267.10134,40.521298 268.99082,40.880577 271.32352,44.068153 L 271.54124,44.068153 L 271.54124,33.504036 L 278.25162,30.04126 L 278.25162,65.899664 z M 271.54124,49.862376 C 270.60038,48.432927 267.80115,46.43018 264.21657,46.995839 C 262.06271,47.324539 258.54036,50.343944 258.54036,56.107597 C 258.54036,61.9018 260.39096,66.289503 264.16214,66.289503 C 267.83226,66.289503 270.63148,65.303415 271.54124,63.537648 L 271.54124,49.862376\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:6.70733976\" d=\"M 276.30771,92.233521 C 285.02421,92.233521 292.10005,85.277409 292.10005,76.70839 L 292.10005,23.26096 C 292.10005,14.691942 285.02421,7.7358299 276.30771,7.7358299 L 23.661293,7.7358299 C 14.944785,7.7358299 7.868942,14.691942 7.868942,23.26096 L 7.868942,76.70839 C 7.868942,85.277409 14.944785,92.233521 23.661293,92.233521 L 276.30771,92.233521 z\" /> </svg>",
"voetpad": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 122.71466,71.477838 C 131.20213,71.477838 138.07294,64.631545 138.07294,56.151557 C 138.07294,47.663121 131.20213,40.783132 122.71466,40.783132 C 114.22719,40.783132 107.39007,47.663121 107.39007,56.151557 C 107.39007,64.631545 114.22719,71.477838 122.71466,71.477838\" /> <path fill=\"#f7fbf5\" d=\"M 204.87807,151.90736 C 211.05844,151.90736 216.05999,146.87159 216.05999,140.69053 C 216.05999,134.53472 211.05844,129.50739 204.87807,129.50739 C 198.69772,129.50739 193.69617,134.53472 193.69617,140.69053 C 193.69617,146.87159 198.69772,151.90736 204.87807,151.90736\" /> <path fill=\"#f7fbf5\" d=\"M 122.62204,76.378928 L 132.58302,76.378928 C 143.73126,76.842093 151.1662,94.930469 151.1662,94.930469 L 172.74694,137.46527 L 166.26345,141.38101 L 140.24531,101.44837 L 139.79063,137.46527 L 159.06427,249.60002 L 149.28852,249.60002 L 122.62204,165.5579 L 95.91345,249.60002 L 86.13771,249.60002 L 105.41975,137.46527 L 104.2662,100.98529 L 88.01539,146.97258 L 80.3531,144.4042 L 94.03578,94.930469 C 94.03578,94.930469 96.60391,76.378928 112.61894,76.378928 L 122.62204,76.378928\" /> <path fill=\"#f7fbf5\" d=\"M 169.52205,145.09476 L 174.61621,141.86942 L 185.77285,154.63577 L 205.04648,154.63577 C 210.60375,154.63577 213.39923,158.8126 213.39923,158.8126 L 238.23012,184.33684 L 233.36329,189.70101 L 215.47058,172.26951 L 211.52154,190.39157 L 232.90019,240.78319 L 226.15568,243.81473 L 204.08659,206.40842 L 188.07153,248.90944 L 181.58806,248.90944 L 192.93836,188.97684 L 192.93836,165.78521 L 181.58806,163.45259 L 169.52205,145.09476\" /> </g> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> </svg>",
"rechtdoor": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> <path fill=\"#f7fbf5\" d=\"M 162.2836,259.67606 L 162.2836,113.53672 L 193.33247,120.74433 C 200.83137,123.69979 206.7515,119.82656 202.50863,112.55156 L 155.14592,44.53396 C 150.87023,38.44625 147.25215,38.44625 142.97645,44.53396 L 95.613746,112.55156 C 91.370866,119.82656 97.291006,123.69979 104.7899,120.74433 L 135.83877,113.53672 L 135.83877,259.67606 L 162.2836,259.67606\" /> </svg>",
"rechtsaf": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"150\" fill=\"#0e518d\" /> <circle cx=\"150\" cy=\"150\" r=\"141.942\" fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"6.736\" /> <path fill=\"#f7fbf5\" d=\"M 150.47872,116.98343 L 182.88732,116.98343 L 175.5389,148.50936 C 172.55755,156.11788 176.4879,162.12242 183.86991,157.82272 L 252.92818,109.76123 C 259.09246,105.40267 259.09246,101.72437 252.92818,97.399407 L 183.86991,49.304316 C 176.4879,45.013033 172.55755,51.009162 175.5389,58.626102 L 183.57598,89.001492 L 150.67189,89.001492 C 94.9667,89.035089 95.20186,144.86466 95.20186,144.86466 L 95.20186,254.96177 L 123.05024,254.96177 L 123.05024,144.86466 C 123.05024,117.47054 150.47872,116.98343 150.47872,116.98343\" /> </svg>",
"parkeerverbod": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#0e518d\" stroke=\"#c1121c\" stroke-width=\"39\" /> <path fill=\"#c1121c\" d=\"M 250.95649,235.82778 L 64.7869,49.650541 L 51.76515,62.706126 L 237.90279,248.84242 L 250.95649,235.82778\" /> </svg>",
"stopverbod": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 300\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"150\" cy=\"150\" r=\"130.5\" fill=\"#0e518d\" stroke=\"#c1121c\" stroke-width=\"39\" /> <path fill=\"#c1121c\" d=\"M 237.90166,49.650541 L 51.7295,235.82778 L 64.75197,248.84242 L 250.92413,62.706126 L 237.90166,49.650541\" /> <path fill=\"#c1121c\" d=\"M 250.92413,235.82778 L 64.75197,49.650541 L 51.7295,62.706126 L 237.90166,248.84242 L 250.92413,235.82778\" /> </svg>",
"parkeren": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 600.0 600.0\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#0e518d\" d=\"M0,30 a30,30 0 0,1 30,-30 h540 a30,30 0 0,1 30,30 v540 a30,30 0 0,1 -30,30 h-540 a30,30 0 0,1 -30,-30 z\" /> <path fill=\"#f7fbf5\" d=\"m 301.46739,288.70027 c 67.80514,0 81.56296,-32.97803 81.56296,-59.1026 0,-27.99062 -10.95875,-61.10436 -81.56296,-61.10436 H 226.48647 V 288.70027 Z M 226.48647,516.42511 H 147.41722 V 91.018685 h 180.56492 c 85.83788,0 135.22011,58.763325 135.22011,136.271875 0,66.93998 -41.01897,135.67814 -134.79601,135.67814 H 226.48647 Z\" /> <path style=\"fill:none;stroke-width:15;stroke:#f7fbf5\" d=\"M21.5,44 a22.5,22.5 0 0,1 22.5,-22.5 h512 a22.5,22.5 0 0,1 22.5,22.5 v512 a22.5,22.5 0 0,1 -22.5,22.5 h-512 a22.5,22.5 0 0,1 -22.5,-22.5 z\" /> </svg>",
"oversteekplaats": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 600.0 600.0\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#0e518d\" d=\"M0,30 a30,30 0 0,1 30,-30 h540 a30,30 0 0,1 30,30 v540 a30,30 0 0,1 -30,30 h-540 a30,30 0 0,1 -30,-30 z\" /> <path fill=\"#f7fbf5\" d=\"M 300,64.308 60,480 540,480 Z\" /> <path fill=\"#2a2d2f\" d=\"m 360.66224,366.64194 h 28.2049 l 30.87202,94.71645 h -53.2259 l -7.70134,-44.02431 19.53672,-14.76924 z m -71.17736,0 h 30.73867 l 7.96805,94.71645 h -26.60462 -26.60462 l 6.43445,-75.94652 z m 165.90047,94.72478 h 51.62563 l -51.62563,-94.71645 h -39.3735 z m -307.58674,0 H 96.17298 l 51.62563,-94.71645 h 39.3735 z m 88.86877,0 h -53.20924 l 30.85536,-94.71645 h 38.85675 z m 66.15148,-264.93433 c -6.48446,0 -12.30214,2.93384 -16.1528,7.55131 l -60.04376,61.444 7.65133,7.96805 47.82497,-36.65636 c 0.95016,20.40354 5.10088,41.75725 5.10088,41.75725 l -37.6232,135.50686 h 14.0191 l 44.32437,-102.01771 15.9361,43.67425 36.1396,53.87602 11.46866,-9.56833 -28.47161,-56.42646 -13.71905,-68.86196 -0.31672,-36.98976 10.51849,7.65133 7.33461,36.98976 10.51849,0.63344 -3.18388,-45.90797 -34.43931,-35.7062 c -7.63466,-7.01788 -16.88627,-4.91752 -16.88627,-4.91752 m 0,-3.13388 c 11.63535,0 21.07033,-9.43497 21.07033,-21.07033 0,-11.63535 -9.43498,-21.07032 -21.07033,-21.07032 -11.63535,0 -21.07033,9.43497 -21.07033,21.07032 0,11.63536 9.43498,21.07033 21.07033,21.07033\" /> <path style=\"fill:none;stroke-width:15;stroke:#f7fbf5\" d=\"M21.5,44 a22.5,22.5 0 0,1 22.5,-22.5 h512 a22.5,22.5 0 0,1 22.5,22.5 v512 a22.5,22.5 0 0,1 -22.5,22.5 h-512 a22.5,22.5 0 0,1 -22.5,-22.5 z\" /> </svg>",
"let-op-zebra": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <g > <path fill=\"#2a2d2f\" d=\"M 176.02598,131.52073 C 181.2829,131.52073 185.56198,127.2943 185.56198,122.11033 C 185.56198,116.9181 181.2829,112.69167 176.02598,112.69167 C 170.76905,112.69167 166.48997,116.9181 166.48997,122.11033 C 166.48997,127.2943 170.76905,131.52073 176.02598,131.52073\" /> <path fill=\"#2a2d2f\" d=\"M 176.02598,132.90753 C 173.08411,132.90753 170.47654,134.22829 168.74652,136.29197 L 141.58439,163.73899 L 145.04442,167.31329 L 166.65713,150.93588 C 167.08336,160.02435 168.97218,169.57509 168.97218,169.57509 L 151.9645,230.13187 L 158.29955,230.13187 L 178.34103,184.53268 L 185.52855,204.03863 L 201.88434,228.12597 L 207.04096,223.84176 L 194.17865,198.62352 L 187.97732,167.86636 L 187.8436,151.35688 L 192.60742,154.77434 L 195.90866,171.28382 L 200.67249,171.57274 L 199.23499,151.0597 L 183.66481,135.13631 C 180.20478,131.97474 176.02598,132.90753 176.02598,132.90753\" /> <path fill=\"#2a2d2f\" d=\"M 146.12255,251.28052 L 122.0945,251.28052 L 136.03495,208.97497 L 153.59422,208.97497 L 146.12255,251.28052\" /> <path fill=\"#2a2d2f\" d=\"M 105.96437,251.28052 L 82.65508,251.28052 L 105.96437,208.97497 L 123.75766,208.97497 L 105.96437,251.28052\" /> <path fill=\"#2a2d2f\" d=\"M 244.97604,251.28052 L 268.28532,251.28052 L 244.97604,208.97497 L 227.18274,208.97497 L 244.97604,251.28052\" /> <path fill=\"#2a2d2f\" d=\"M 169.98345,208.97497 L 183.89047,208.97497 L 187.48422,251.28052 L 163.45617,251.28052 L 166.36461,217.36179 L 169.98345,208.97497\" /> <path fill=\"#2a2d2f\" d=\"M 202.17686,208.97497 L 214.90545,208.97497 L 228.84589,251.28052 L 204.81785,251.28052 L 201.32438,231.60947 L 210.17507,224.99742 L 202.17686,208.97497\" /> </g> </svg>",
"let-op-kinderen": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <g > <path fill=\"#2a2d2f\" d=\"M 137.29118,178.05218 C 142.25045,178.05218 146.29067,174.0543 146.29067,169.15045 C 146.29067,164.24661 142.25045,160.25704 137.29118,160.25704 C 132.29829,160.25704 128.25891,164.24661 128.25891,169.15045 C 128.25891,174.0543 132.29829,178.05218 137.29118,178.05218\" /> <path fill=\"#2a2d2f\" d=\"M 140.08277,179.83086 C 137.81672,179.99709 135.84579,181.16903 134.59799,182.85628 L 115.57992,207.07629 L 119.65294,210.19314 L 132.88941,196.65354 C 134.3676,203.66853 136.60086,208.53913 136.60086,208.53913 L 129.50671,255.61605 L 135.22189,255.29189 L 146.55301,223.17586 L 151.84104,233.95601 L 176.86941,242.43384 L 176.96779,234.15549 L 159.55992,227.97997 L 152.8265,206.71889 L 151.28272,193.31228 L 154.73184,193.40371 L 162.77865,202.1392 L 166.6877,197.55951 L 157.06349,187.66039 L 145.79794,181.6511 C 142.97357,179.44853 140.08277,179.83086 140.08277,179.83086\" /> <path fill=\"#2a2d2f\" d=\"M 189.31801,152.11167 C 194.57324,150.93973 197.82476,145.77823 196.64254,140.61672 C 195.42669,135.42197 190.23788,132.20538 184.98265,133.37732 C 179.7602,134.54094 176.50785,139.70244 177.69091,144.86395 C 178.87312,150.0587 184.09557,153.27529 189.31801,152.11167\" /> <path fill=\"#2a2d2f\" d=\"M 191.09134,154.2145 C 188.16858,154.87112 185.86889,156.74954 184.62109,159.21809 L 164.65119,191.42554 L 168.88818,194.185 L 185.93448,174.22053 C 188.43093,183.21368 192.50394,192.27333 192.50394,192.27333 L 189.51476,256.33084 L 195.82104,254.90125 L 205.24767,205.06488 L 216.90757,222.81846 L 245.77856,238.6022 L 249.94996,233.17472 L 224.2649,215.51257 L 211.02843,186.29729 L 207.08742,169.89849 L 212.605,172.23405 L 219.69999,187.91805 L 224.49529,187.13676 L 218.35296,167.0393 L 199.20457,154.67164 C 195.03318,152.33608 191.09134,154.2145 191.09134,154.2145\" /> </g> </svg>",
"let-op-fietsers": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <g > <path fill=\"#2a2d2f\" d=\"M 129.87553,252.86155 C 145.69872,252.86155 158.5159,240.1917 158.5159,224.55042 C 158.5159,208.90913 145.69872,196.23928 129.87553,196.23928 C 114.06071,196.23928 101.24351,208.90913 101.24351,224.55042 C 101.24351,240.1917 114.06071,252.86155 129.87553,252.86155\" /> <path fill=\"#f7fbf5\" d=\"M 129.85048,245.8952 C 141.78258,245.8952 151.46854,236.32058 151.46854,224.5174 C 151.46854,212.71422 141.78258,203.13961 129.85048,203.13961 C 117.91004,203.13961 108.22408,212.71422 108.22408,224.5174 C 108.22408,236.32058 117.91004,245.8952 129.85048,245.8952\" /> <path fill=\"#2a2d2f\" d=\"M 167.15812,168.93513 L 167.15812,162.0018 L 154.76677,162.0018 C 149.1556,162.0018 147.56075,168.93513 147.56075,168.93513 C 143.67802,179.89641 127.72959,224.38534 127.72959,224.38534 C 126.12641,228.42153 132.58928,230.67487 134.08392,226.83677 C 135.58691,223.00692 153.82323,172.31926 153.82323,172.31926 C 155.02562,168.44815 158.6495,168.93513 158.6495,168.93513 L 167.15812,168.93513\" /> <path fill=\"#2a2d2f\" d=\"M 222.15097,221.06724 C 219.31198,215.07485 208.87453,193.02023 202.2864,178.98848 L 148.01166,178.98848 L 143.67802,190.37071 L 177.30331,227.96756 L 218.17639,227.96756 C 226.1339,227.96756 222.15097,221.06724 222.15097,221.06724\" /> <path fill=\"#f7fbf5\" d=\"M 214.5525,221.03422 C 209.89322,211.32755 202.9377,196.52817 197.98618,186.08689 L 148.86334,185.98785 L 180.33436,221.03422 L 214.5525,221.03422\" /> <path fill=\"#2a2d2f\" d=\"M 214.09325,168.93513 L 214.09325,174.44879 L 189.92847,174.38276 C 185.75347,174.38276 185.65329,168.93513 189.92847,168.93513 C 192.11615,168.93513 214.09325,168.93513 214.09325,168.93513\" /> <path fill=\"#2a2d2f\" d=\"M 190.71336,224.55042 C 190.71336,208.90913 203.56395,196.23928 219.34538,196.23928 C 235.16856,196.23928 247.98576,208.90913 247.98576,224.55042 C 247.98576,240.1917 235.16856,252.86155 219.34538,252.86155 C 203.56395,252.86155 190.71336,240.1917 190.71336,224.55042 z M 219.31198,245.8952 C 231.25242,245.8952 240.93838,236.32058 240.93838,224.5174 C 240.93838,212.71422 231.25242,203.13961 219.31198,203.13961 C 207.37988,203.13961 197.69393,212.71422 197.69393,224.5174 C 197.69393,236.32058 207.37988,245.8952 219.31198,245.8952\" /> <path fill=\"#2a2d2f\" d=\"M 182.1964,226.44883 L 207.41328,173.45006 L 201.11742,170.51164 L 175.80033,223.84057 L 182.1964,226.44883\" /> </g> </svg>",
"let-op-verkeerslichten": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 175.70986,248.77153 C 189.24326,248.77153 200.23654,237.93806 200.23654,224.52794 L 200.23654,140.98017 C 200.23654,127.57005 189.24326,116.70366 175.70986,116.70366 C 162.14315,116.70366 151.14154,127.57005 151.14154,140.98017 L 151.14154,224.52794 C 151.14154,237.93806 162.14315,248.77153 175.70986,248.77153\" /> <path fill=\"#f0ca00\" d=\"M 175.76817,200.47369 C 185.52886,200.47369 193.40738,192.66141 193.40738,183.0463 C 193.40738,173.43118 185.52886,165.61067 175.76817,165.61067 C 166.04076,165.61067 158.13726,173.43118 158.13726,183.0463 C 158.13726,192.66141 166.04076,200.47369 175.76817,200.47369\" /> <path fill=\"#c1121c\" d=\"M 175.76817,159.37896 C 185.52886,159.37896 193.40738,151.59137 193.40738,141.94333 C 193.40738,132.32822 185.52886,124.51594 175.76817,124.51594 C 166.04076,124.51594 158.13726,132.32822 158.13726,141.94333 C 158.13726,151.59137 166.04076,159.37896 175.76817,159.37896\" /> <path fill=\"#008754\" d=\"M 175.76817,240.67113 C 185.52886,240.67113 193.40738,232.88354 193.40738,223.2355 C 193.40738,213.62038 185.52886,205.8081 175.76817,205.8081 C 166.04076,205.8081 158.13726,213.62038 158.13726,223.2355 C 158.13726,232.88354 166.04076,240.67113 175.76817,240.67113\" /> </svg>",
"let-op-tram": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <g > <path fill=\"#2a2d2f\" d=\"M 172.85352,193.49816 L 146.86169,211.09068 L 120.90317,193.49816 L 146.86169,175.90564 L 172.85352,193.49816\" /> <path fill=\"#f7fbf5\" d=\"M 166.83235,193.53109 L 146.86169,207.03214 L 126.8827,193.53109 L 126.8827,193.49816 L 146.86169,179.95596 L 166.83235,193.49816 L 166.83235,193.53109\" /> <path fill=\"#2a2d2f\" d=\"M 129.91412,249.64275 C 129.06466,252.21948 126.62454,254.04706 123.72638,254.04706 C 120.15365,254.04706 117.25549,251.19043 117.25549,247.65052 L 117.25549,246.04522 L 151.54206,246.04522 L 151.57536,247.65052 C 151.57536,251.19043 148.68553,254.04706 145.10447,254.04706 C 142.20632,254.04706 139.79951,252.21948 138.95838,249.64275 L 129.91412,249.64275\" /> <path fill=\"#2a2d2f\" d=\"M 216.96719,249.64275 C 217.80832,252.21948 220.24843,254.04706 223.14659,254.04706 C 226.72766,254.04706 229.61749,251.19043 229.61749,247.65052 L 229.61749,246.04522 L 195.33092,246.04522 L 195.29761,247.65052 C 195.29761,251.19043 198.19577,254.04706 201.77683,254.04706 C 204.63335,254.04706 207.07347,252.21948 207.95623,249.64275 L 216.96719,249.64275\" /> <path fill=\"#2a2d2f\" d=\"M 190.51731,247.71638 L 191.59163,242.95809 L 233.42341,242.95809 L 234.53103,247.71638 L 246.89818,247.71638 L 246.89818,227.96699 L 242.82578,212.53134 L 243.54199,208.00355 L 103.331,208.00355 L 104.04721,212.53134 L 99.983116,227.96699 L 99.983116,247.71638 L 112.34194,247.71638 L 113.44957,242.95809 L 155.28968,242.95809 L 156.35567,247.71638 L 190.51731,247.71638\" /> <path fill=\"#f7fbf5\" d=\"M 229.22607,212.53134 L 240.29404,212.53134 L 244.39144,227.96699 L 229.22607,227.96699 L 229.22607,212.53134\" /> <path fill=\"#f7fbf5\" d=\"M 207.59813,227.96699 L 226.33624,227.96699 L 226.33624,212.49841 L 207.59813,212.49841 L 207.59813,227.96699\" /> <path fill=\"#f7fbf5\" d=\"M 185.92855,227.96699 L 204.69998,227.96699 L 204.69998,212.49841 L 185.92855,212.49841 L 185.92855,227.96699\" /> <path fill=\"#f7fbf5\" d=\"M 163.80927,227.96699 L 183.06371,227.96699 L 183.06371,212.49841 L 163.80927,212.49841 L 163.80927,227.96699\" /> <path fill=\"#f7fbf5\" d=\"M 117.64691,212.53134 L 106.58725,212.53134 L 102.48986,227.96699 L 117.64691,227.96699 L 117.64691,212.53134\" /> <path fill=\"#f7fbf5\" d=\"M 120.54506,227.96699 L 139.28317,227.96699 L 139.28317,212.49841 L 120.54506,212.49841 L 120.54506,227.96699\" /> <path fill=\"#f7fbf5\" d=\"M 142.173,227.96699 L 160.94441,227.96699 L 160.94441,212.49841 L 142.173,212.49841 L 142.173,227.96699\" /> </g> </svg>",
"let-op-bocht": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 187.57118,163.41417 L 203.11947,136.40162 C 203.11947,136.40162 171.66479,136.36869 171.69809,136.36869 C 171.69809,136.36869 120.1647,159.97276 120.1647,209.92251 L 120.1647,256.13446 L 135.81293,240.69754 L 151.20299,255.91217 L 151.06973,209.92251 C 151.06973,179.01574 187.57118,163.41417 187.57118,163.41417\" /> </svg>",
"let-op-drempel": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 174.58851,190.25 C 146.7706,190.25 139.18001,220.43581 103.78084,220.46875 L 103.78084,238.75 L 174.58851,238.75 L 245.39618,238.75 L 245.39618,220.46875 C 210.03032,220.43581 202.37478,190.25 174.58851,190.25 z \" /> </svg>",
"let-op-versmalling": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 350 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#c1121c\" d=\"M 11,300 C 11,300 27.820331,300 11,300 C -3.9165388,300 3.7804912,283.85305 3.7804912,283.85305 L 164.90679,8.074496 C 164.90679,8.074496 161.40064,14.190767 164.90679,8.074496 C 171.16011,-2.85324 179.31089,-2.372093 185.11873,7.601505 L 346.21203,283.85305 C 346.21203,283.85305 353.91732,300 339,300 C 322.17219,300 339,300 339,300 L 11,300\" /> <path fill=\"#f7fbf5\" d=\"M 175.483,73.698 L 283.20852,259.57553 L 66.297261,259.57553 L 175.483,73.698\" /> <path fill=\"#2a2d2f\" d=\"M 141.09335,202.86558 L 141.09335,254.34071 L 127.85097,254.34071 L 127.88353,197.51237 L 153.84561,171.75415 L 153.81305,171.72937 L 153.81305,120.51033 L 167.05459,120.51033 L 167.05459,177.21476 L 141.09335,202.86558 L 141.09335,202.86558 z M 208.90086,202.86558 L 208.90086,254.34071 L 222.10985,254.34071 L 222.10985,197.51237 L 196.11519,171.75415 L 196.14776,171.72937 L 196.14776,120.51033 L 182.90622,120.51033 L 182.93877,177.21476 L 208.90086,202.86558 L 208.90086,202.86558\" /> </svg>",
"erf": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 200\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"300\" height=\"200\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 136.8597,60.63155 L 155.05083,60.63155 L 155.05083,69.09622 C 155.05083,70.74744 156.22801,70.67791 156.22801,70.67791 L 161.73117,70.67791 C 161.73117,70.67791 162.93154,70.74744 162.93154,69.09622 L 162.93154,60.63155 L 163.45344,60.63155 L 167.17053,56.40212 L 167.17053,42.93165 L 163.45344,40.15067 L 158.08366,26.5933 C 146.12634,25.0116 136.79592,24.87256 136.79592,24.94208 C 136.79592,24.87256 127.4597,25.0116 115.50238,26.5933 L 110.13259,40.15067 L 106.41551,42.93165 L 106.41551,56.40212 L 110.13259,60.63155 L 110.6545,60.63155 L 110.6545,69.09622 C 110.6545,70.74744 111.85487,70.67791 111.85487,70.67791 L 117.33483,70.67791 C 117.33483,70.67791 118.5352,70.74744 118.5352,69.09622 L 118.5352,60.63155 L 136.8597,60.63155\" /> <path fill=\"#0e518d\" d=\"M 136.79592,39.22367 C 136.79592,39.15413 152.47033,39.60605 160.14806,40.22019 L 160.21765,40.19701 L 156.11783,29.832 C 144.13151,28.24451 136.79592,28.11126 136.79592,28.18079 C 136.79592,28.11126 129.45452,28.24451 117.474,29.832 L 113.36838,40.19701 L 113.43797,40.22019 C 121.11571,39.60605 136.79592,39.15413 136.79592,39.22367\" /> <path fill=\"#0e518d\" d=\"M 152.76028,51.91777 L 162.95474,51.91777 C 164.04492,51.91777 164.10871,50.78798 164.10871,50.78798 L 164.10871,45.53885 C 164.10871,45.53885 164.04492,44.40328 162.95474,44.40328 L 154.52894,44.40328 C 153.44455,44.40328 153.03282,45.17385 152.89945,45.51567 C 152.67329,46.03711 151.5831,50.78798 151.5831,50.78798 C 151.5831,51.84824 152.76028,51.91777 152.76028,51.91777\" /> <path fill=\"#0e518d\" d=\"M 120.82577,51.91777 L 110.63131,51.91777 C 109.54111,51.91777 109.47732,50.78798 109.47732,50.78798 L 109.47732,45.53885 C 109.47732,45.53885 109.54111,44.40328 110.63131,44.40328 L 119.0571,44.40328 C 120.14149,44.40328 120.55322,45.17385 120.68659,45.51567 C 120.91275,46.03711 122.00294,50.78798 122.00294,50.78798 C 122.00294,51.84824 120.82577,51.91777 120.82577,51.91777\" /> </g> <g > <path fill=\"#f7fbf5\" d=\"M 62.836815,62.44499 C 56.718988,62.44499 51.755134,57.48555 51.755134,51.39633 C 51.755134,45.28972 56.718988,40.33027 62.836815,40.33027 C 68.948856,40.33027 73.91271,45.28972 73.91271,51.39633 C 73.91271,57.48555 68.948856,62.44499 62.836815,62.44499\" /> <path fill=\"#f7fbf5\" d=\"M 62.836815,64.09621 C 66.234969,64.09621 69.290989,65.63156 71.326396,68.05334 L 102.86078,100.30713 L 98.853753,104.49021 L 73.732936,85.25498 C 73.211036,95.96182 71.036449,107.16113 71.036449,107.16113 L 90.810692,178.29674 L 83.422891,178.29674 L 60.163521,124.75094 L 51.778327,147.6768 L 31.667758,177.61888 L 25.64271,172.61308 L 41.723039,141.31527 L 48.925267,105.17387 L 49.08764,85.75324 L 43.555492,89.75672 L 39.705025,109.17735 L 34.178678,109.51919 L 35.854565,85.4114 L 53.952914,66.67443 C 57.965748,62.98382 62.836815,64.09621 62.836815,64.09621\" /> </g> <g > <path fill=\"#f7fbf5\" d=\"M 157.47478,112.9317 C 155.50315,113.07075 153.82727,114.06728 152.76028,115.53889 L 136.38419,136.62812 L 139.89833,139.32221 L 151.26996,127.55512 C 152.55731,133.66752 154.48255,137.87378 154.48255,137.87378 L 148.37051,178.85874 L 153.28217,178.56905 L 163.04752,150.6374 L 167.57646,160.02906 L 189.14254,167.38712 L 189.23533,160.19129 L 174.23938,154.82628 L 168.44049,136.31526 L 167.10095,124.65824 L 170.09316,124.75094 L 177.02284,133.59799 L 180.78054,130.40564 L 172.08218,119.72197 L 162.41543,114.51919 C 159.9683,112.57249 157.47478,112.9317 157.47478,112.9317\" /> <path fill=\"#f7fbf5\" d=\"M 155.07403,111.37318 C 159.33042,111.37318 162.82136,107.90852 162.82136,103.63274 C 162.82136,99.35695 159.33042,95.89229 155.07403,95.89229 C 150.79445,95.89229 147.30351,99.35695 147.30351,103.63274 C 147.30351,107.90852 150.79445,111.37318 155.07403,111.37318\" /> <path fill=\"#f7fbf5\" d=\"M 126.60146,178.09396 C 131.24638,178.09396 135.00406,174.33382 135.00406,169.69303 C 135.00406,165.05804 131.24638,161.29789 126.60146,161.29789 C 121.95655,161.29789 118.19887,165.05804 118.19887,169.69303 C 118.19887,174.33382 121.95655,178.09396 126.60146,178.09396\" /> </g> <path fill=\"#f7fbf5\" d=\"M 204.49801,60.4983 L 204.49801,48.25032 L 214.78525,48.25032 L 214.78525,52.73469 L 214.76205,52.78103 L 235.35394,37.30013 L 275.49388,67.82739 L 275.49388,119.7915 L 264.98048,119.7915 L 264.98048,79.93632 L 245.38601,79.93632 L 245.38601,119.7915 L 194.78487,119.7915 L 194.78487,67.82739 L 204.5444,60.47513 L 204.49801,60.4983 z M 205.56501,109.49601 L 235.12777,109.49601 L 235.12777,79.93632 L 205.56501,79.93632 L 205.56501,109.49601 z M 235.12777,109.49601 L 235.12777,109.49601 z\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:6.76430559\" d=\"M 276.30572,192.10324 C 285.02726,192.10324 292.09611,185.04066 292.09611,176.32687 L 292.09611,23.65008 C 292.09611,14.93628 285.02726,7.87951 276.30572,7.87951 L 23.671083,7.87951 C 14.949549,7.87951 7.8806944,14.93628 7.8806944,23.65008 L 7.8806944,176.32687 C 7.8806944,185.04066 14.949549,192.10324 23.671083,192.10324 L 276.30572,192.10324 z\" /> </svg>",
"einde-erf": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 300 200\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"300\" height=\"200\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 136.8597,60.63155 L 155.05083,60.63155 L 155.05083,69.09622 C 155.05083,70.74744 156.22801,70.67791 156.22801,70.67791 L 161.73117,70.67791 C 161.73117,70.67791 162.93154,70.74744 162.93154,69.09622 L 162.93154,60.63155 L 163.45344,60.63155 L 167.17053,56.40212 L 167.17053,42.93165 L 163.45344,40.15067 L 158.08366,26.5933 C 146.12634,25.0116 136.79592,24.87256 136.79592,24.94208 C 136.79592,24.87256 127.4597,25.0116 115.50238,26.5933 L 110.13259,40.15067 L 106.41551,42.93165 L 106.41551,56.40212 L 110.13259,60.63155 L 110.6545,60.63155 L 110.6545,69.09622 C 110.6545,70.74744 111.85487,70.67791 111.85487,70.67791 L 117.33483,70.67791 C 117.33483,70.67791 118.5352,70.74744 118.5352,69.09622 L 118.5352,60.63155 L 136.8597,60.63155\" /> <path fill=\"#0e518d\" d=\"M 136.79592,39.22367 C 136.79592,39.15413 152.47033,39.60605 160.14806,40.22019 L 160.21765,40.19701 L 156.11783,29.832 C 144.13151,28.24451 136.79592,28.11126 136.79592,28.18079 C 136.79592,28.11126 129.45452,28.24451 117.474,29.832 L 113.36838,40.19701 L 113.43797,40.22019 C 121.11571,39.60605 136.79592,39.15413 136.79592,39.22367\" /> <path fill=\"#0e518d\" d=\"M 152.76028,51.91777 L 162.95474,51.91777 C 164.04492,51.91777 164.10871,50.78798 164.10871,50.78798 L 164.10871,45.53885 C 164.10871,45.53885 164.04492,44.40328 162.95474,44.40328 L 154.52894,44.40328 C 153.44455,44.40328 153.03282,45.17385 152.89945,45.51567 C 152.67329,46.03711 151.5831,50.78798 151.5831,50.78798 C 151.5831,51.84824 152.76028,51.91777 152.76028,51.91777\" /> <path fill=\"#0e518d\" d=\"M 120.82577,51.91777 L 110.63131,51.91777 C 109.54111,51.91777 109.47732,50.78798 109.47732,50.78798 L 109.47732,45.53885 C 109.47732,45.53885 109.54111,44.40328 110.63131,44.40328 L 119.0571,44.40328 C 120.14149,44.40328 120.55322,45.17385 120.68659,45.51567 C 120.91275,46.03711 122.00294,50.78798 122.00294,50.78798 C 122.00294,51.84824 120.82577,51.91777 120.82577,51.91777\" /> </g> <g > <path fill=\"#f7fbf5\" d=\"M 62.836815,62.44499 C 56.718988,62.44499 51.755134,57.48555 51.755134,51.39633 C 51.755134,45.28972 56.718988,40.33027 62.836815,40.33027 C 68.948856,40.33027 73.91271,45.28972 73.91271,51.39633 C 73.91271,57.48555 68.948856,62.44499 62.836815,62.44499\" /> <path fill=\"#f7fbf5\" d=\"M 62.836815,64.09621 C 66.234969,64.09621 69.290989,65.63156 71.326396,68.05334 L 102.86078,100.30713 L 98.853753,104.49021 L 73.732936,85.25498 C 73.211036,95.96182 71.036449,107.16113 71.036449,107.16113 L 90.810692,178.29674 L 83.422891,178.29674 L 60.163521,124.75094 L 51.778327,147.6768 L 31.667758,177.61888 L 25.64271,172.61308 L 41.723039,141.31527 L 48.925267,105.17387 L 49.08764,85.75324 L 43.555492,89.75672 L 39.705025,109.17735 L 34.178678,109.51919 L 35.854565,85.4114 L 53.952914,66.67443 C 57.965748,62.98382 62.836815,64.09621 62.836815,64.09621\" /> </g> <g > <path fill=\"#f7fbf5\" d=\"M 157.47478,112.9317 C 155.50315,113.07075 153.82727,114.06728 152.76028,115.53889 L 136.38419,136.62812 L 139.89833,139.32221 L 151.26996,127.55512 C 152.55731,133.66752 154.48255,137.87378 154.48255,137.87378 L 148.37051,178.85874 L 153.28217,178.56905 L 163.04752,150.6374 L 167.57646,160.02906 L 189.14254,167.38712 L 189.23533,160.19129 L 174.23938,154.82628 L 168.44049,136.31526 L 167.10095,124.65824 L 170.09316,124.75094 L 177.02284,133.59799 L 180.78054,130.40564 L 172.08218,119.72197 L 162.41543,114.51919 C 159.9683,112.57249 157.47478,112.9317 157.47478,112.9317\" /> <path fill=\"#f7fbf5\" d=\"M 155.07403,111.37318 C 159.33042,111.37318 162.82136,107.90852 162.82136,103.63274 C 162.82136,99.35695 159.33042,95.89229 155.07403,95.89229 C 150.79445,95.89229 147.30351,99.35695 147.30351,103.63274 C 147.30351,107.90852 150.79445,111.37318 155.07403,111.37318\" /> <path fill=\"#f7fbf5\" d=\"M 126.60146,178.09396 C 131.24638,178.09396 135.00406,174.33382 135.00406,169.69303 C 135.00406,165.05804 131.24638,161.29789 126.60146,161.29789 C 121.95655,161.29789 118.19887,165.05804 118.19887,169.69303 C 118.19887,174.33382 121.95655,178.09396 126.60146,178.09396\" /> </g> <path fill=\"#f7fbf5\" d=\"M 204.49801,60.4983 L 204.49801,48.25032 L 214.78525,48.25032 L 214.78525,52.73469 L 214.76205,52.78103 L 235.35394,37.30013 L 275.49388,67.82739 L 275.49388,119.7915 L 264.98048,119.7915 L 264.98048,79.93632 L 245.38601,79.93632 L 245.38601,119.7915 L 194.78487,119.7915 L 194.78487,67.82739 L 204.5444,60.47513 L 204.49801,60.4983 z M 205.56501,109.49601 L 235.12777,109.49601 L 235.12777,79.93632 L 205.56501,79.93632 L 205.56501,109.49601 z M 235.12777,109.49601 L 235.12777,109.49601 z\" /> <path fill=\"#c1121c\" d=\"M 26.843077,192.36975 L 291.84676,20.89224 C 291.57421,12.58402 283.42096,7.92006 273.38308,7.9664 L 7.8343077,179.67566 L 7.9502811,179.90161 C 10.032081,187.1438 16.329689,192.75793 26.843077,192.36975\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:6.76430559\" d=\"M 276.30572,192.10324 C 285.02726,192.10324 292.09611,185.04066 292.09611,176.32687 L 292.09611,23.65008 C 292.09611,14.93628 285.02726,7.87951 276.30572,7.87951 L 23.671083,7.87951 C 14.949549,7.87951 7.8806944,14.93628 7.8806944,23.65008 L 7.8806944,176.32687 C 7.8806944,185.04066 14.949549,192.10324 23.671083,192.10324 L 276.30572,192.10324 z\" /> </svg>",
"bebouwde-kom": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 341 100\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"341\" height=\"100\" fill=\"#0e518d\" /> <path fill=\"#f7fbf5\" d=\"M 28.52421,71.63984 L 28.52421,28.14 L 35.22838,28.14 L 35.22838,45.43456 L 55.3881,45.43456 L 55.3881,28.14 L 62.09228,28.14 L 62.09228,71.63984 L 55.3881,71.63984 L 55.3881,52.04093 L 35.22838,52.04093 L 35.22838,71.63984 L 28.52421,71.63984\" /> <path fill=\"#f7fbf5\" d=\"M 102.35664,66.44912 C 100.11406,70.57024 95.8728,72.62293 90.55352,72.62293 C 80.89858,72.62293 77.09011,65.1593 77.09011,55.45422 C 77.09011,45.83566 81.51234,37.75857 91.00992,37.75857 C 99.98815,37.97092 104.22941,44.1762 104.22941,53.29928 L 104.22941,56.37439 L 83.91231,56.37439 C 83.26707,60.55056 84.68344,66.14239 90.4591,66.14239 C 96.11674,66.14239 97.4072,63.04368 97.43868,62.79202 L 102.35664,66.44912 z M 97.43868,51.60837 C 97.55671,46.69291 95.53445,42.88637 90.64795,42.88637 C 86.4303,42.88637 83.91231,46.81875 83.91231,51.60837 L 97.43868,51.60837\" /> <path fill=\"#f7fbf5\" d=\"M 118.70791,71.63984 L 118.70791,29.76801 L 126.11239,26.07945 L 126.11239,71.63984 L 118.70791,71.63984\" /> <path fill=\"#f7fbf5\" d=\"M 150.27731,42.792 L 149.78157,42.792 C 151.81172,38.58437 155.77756,37.53837 159.18473,37.38893 C 163.74074,37.17658 168.4069,40.12587 168.80821,43.07514 C 168.35182,39.75621 175.88221,37.38893 179.81658,37.38893 C 183.93194,37.38893 191.12398,40.03149 191.12398,47.89622 L 191.12398,71.63984 L 183.34965,71.63984 L 183.34965,51.7342 C 182.91687,48.54112 184.08931,43.93239 176.8658,43.93239 C 174.89862,43.93239 172.25471,44.9784 171.85341,47.09401 C 171.27113,50.2635 171.1767,53.55095 171.1767,54.34529 L 171.1767,71.63984 L 163.79581,71.63984 L 163.79581,51.7342 C 163.79581,45.89857 160.82142,44.11327 157.37491,44.11327 C 154.24315,44.11327 151.90614,45.74128 150.67075,48.60404 C 149.93895,50.35001 150.39534,53.55095 150.39534,54.34529 L 150.39534,71.63984 L 143.42362,71.63984 L 143.42362,38.40348 L 150.27731,38.40348 L 150.27731,42.792\" /> <path fill=\"#f7fbf5\" d=\"M 233.44995,54.80931 C 233.44995,65.28514 230.00344,72.65439 218.93999,72.65439 C 207.84505,72.65439 204.00511,65.28514 204.00511,54.80931 C 204.00511,44.36495 207.84505,36.95638 218.93999,36.95638 C 230.00344,36.95638 233.44995,44.36495 233.44995,54.80931 z M 218.93999,68.0142 C 224.25926,68.0142 226.74577,61.99768 226.74577,54.80931 C 226.74577,47.65241 224.47171,41.59656 218.93999,41.59656 C 212.36171,41.59656 210.70141,47.65241 210.70141,54.80931 C 210.70141,61.99768 213.19581,68.0142 218.93999,68.0142\" /> <path fill=\"#f7fbf5\" d=\"M 253.3028,42.9493 L 252.62609,42.9493 C 254.78214,38.71021 258.03978,37.56983 261.39188,37.56983 C 263.76037,37.56983 273.93466,37.38893 273.93466,48.38383 L 273.93466,71.63984 L 266.73476,71.63984 L 266.73476,51.67128 C 266.73476,46.94458 265.4128,43.93239 260.86467,43.93239 C 260.86467,43.93239 257.48897,43.19311 254.8136,45.89857 C 253.86148,46.81875 253.46017,47.99059 253.46017,54.55764 L 253.46017,71.63984 L 246.26814,71.63984 L 246.26814,37.97092 L 253.3028,37.97092 L 253.3028,42.9493\" /> <path fill=\"#f7fbf5\" d=\"M 315.97737,65.37165 C 316.04031,67.43221 316.19769,69.46131 315.97737,71.63984 L 308.60435,71.63984 L 308.63583,69.12312 L 308.60435,69.12312 C 307.49486,70.47586 305.22078,72.50497 300.49167,72.53641 C 289.97903,72.62293 287.48463,63.68859 287.48463,54.40821 C 287.48463,45.62331 292.89832,37.4204 300.64117,37.29455 C 303.8044,37.23164 305.83454,37.63274 308.38402,41.16401 L 308.63583,41.16401 L 308.63583,29.39836 L 315.97737,25.59183 L 315.97737,65.37165 z M 308.63583,47.62095 C 307.62076,46.02441 304.54408,43.7751 300.64117,44.38855 C 298.30416,44.78965 294.46421,48.10856 294.46421,54.53404 C 294.46421,60.92021 296.49435,65.80421 300.57823,65.80421 C 304.60703,65.80421 307.65223,64.72674 308.63583,62.76056 L 308.63583,47.62095\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:5.93152094\" d=\"M 317.70062,92.22971 C 326.27755,92.22971 333.22566,85.28514 333.22566,76.71259 L 333.22566,23.28747 C 333.22566,14.71492 326.27755,7.77035 317.70062,7.77035 L 23.29936,7.77035 C 14.69094,7.77035 7.74284,14.71492 7.74284,23.28747 L 7.74284,76.71259 C 7.74284,85.28514 14.69094,92.22971 23.29936,92.22971 L 317.70062,92.22971 z \" /> </svg>",
"einde-bebouwde-kom": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 341 100\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"341\" height=\"100\" fill=\"#0e518d\" /> <path fill=\"#f7fbf5\" d=\"M 28.52421,71.63984 L 28.52421,28.14 L 35.22838,28.14 L 35.22838,45.43456 L 55.3881,45.43456 L 55.3881,28.14 L 62.09228,28.14 L 62.09228,71.63984 L 55.3881,71.63984 L 55.3881,52.04093 L 35.22838,52.04093 L 35.22838,71.63984 L 28.52421,71.63984\" /> <path fill=\"#f7fbf5\" d=\"M 102.35664,66.44912 C 100.11406,70.57024 95.8728,72.62293 90.55352,72.62293 C 80.89858,72.62293 77.09011,65.1593 77.09011,55.45422 C 77.09011,45.83566 81.51234,37.75857 91.00992,37.75857 C 99.98815,37.97092 104.22941,44.1762 104.22941,53.29928 L 104.22941,56.37439 L 83.91231,56.37439 C 83.26707,60.55056 84.68344,66.14239 90.4591,66.14239 C 96.11674,66.14239 97.4072,63.04368 97.43868,62.79202 L 102.35664,66.44912 z M 97.43868,51.60837 C 97.55671,46.69291 95.53445,42.88637 90.64795,42.88637 C 86.4303,42.88637 83.91231,46.81875 83.91231,51.60837 L 97.43868,51.60837\" /> <path fill=\"#f7fbf5\" d=\"M 118.70791,71.63984 L 118.70791,29.76801 L 126.11239,26.07945 L 126.11239,71.63984 L 118.70791,71.63984\" /> <path fill=\"#f7fbf5\" d=\"M 150.27731,42.792 L 149.78157,42.792 C 151.81172,38.58437 155.77756,37.53837 159.18473,37.38893 C 163.74074,37.17658 168.4069,40.12587 168.80821,43.07514 C 168.35182,39.75621 175.88221,37.38893 179.81658,37.38893 C 183.93194,37.38893 191.12398,40.03149 191.12398,47.89622 L 191.12398,71.63984 L 183.34965,71.63984 L 183.34965,51.7342 C 182.91687,48.54112 184.08931,43.93239 176.8658,43.93239 C 174.89862,43.93239 172.25471,44.9784 171.85341,47.09401 C 171.27113,50.2635 171.1767,53.55095 171.1767,54.34529 L 171.1767,71.63984 L 163.79581,71.63984 L 163.79581,51.7342 C 163.79581,45.89857 160.82142,44.11327 157.37491,44.11327 C 154.24315,44.11327 151.90614,45.74128 150.67075,48.60404 C 149.93895,50.35001 150.39534,53.55095 150.39534,54.34529 L 150.39534,71.63984 L 143.42362,71.63984 L 143.42362,38.40348 L 150.27731,38.40348 L 150.27731,42.792\" /> <path fill=\"#f7fbf5\" d=\"M 233.44995,54.80931 C 233.44995,65.28514 230.00344,72.65439 218.93999,72.65439 C 207.84505,72.65439 204.00511,65.28514 204.00511,54.80931 C 204.00511,44.36495 207.84505,36.95638 218.93999,36.95638 C 230.00344,36.95638 233.44995,44.36495 233.44995,54.80931 z M 218.93999,68.0142 C 224.25926,68.0142 226.74577,61.99768 226.74577,54.80931 C 226.74577,47.65241 224.47171,41.59656 218.93999,41.59656 C 212.36171,41.59656 210.70141,47.65241 210.70141,54.80931 C 210.70141,61.99768 213.19581,68.0142 218.93999,68.0142\" /> <path fill=\"#f7fbf5\" d=\"M 253.3028,42.9493 L 252.62609,42.9493 C 254.78214,38.71021 258.03978,37.56983 261.39188,37.56983 C 263.76037,37.56983 273.93466,37.38893 273.93466,48.38383 L 273.93466,71.63984 L 266.73476,71.63984 L 266.73476,51.67128 C 266.73476,46.94458 265.4128,43.93239 260.86467,43.93239 C 260.86467,43.93239 257.48897,43.19311 254.8136,45.89857 C 253.86148,46.81875 253.46017,47.99059 253.46017,54.55764 L 253.46017,71.63984 L 246.26814,71.63984 L 246.26814,37.97092 L 253.3028,37.97092 L 253.3028,42.9493\" /> <path fill=\"#f7fbf5\" d=\"M 315.97737,65.37165 C 316.04031,67.43221 316.19769,69.46131 315.97737,71.63984 L 308.60435,71.63984 L 308.63583,69.12312 L 308.60435,69.12312 C 307.49486,70.47586 305.22078,72.50497 300.49167,72.53641 C 289.97903,72.62293 287.48463,63.68859 287.48463,54.40821 C 287.48463,45.62331 292.89832,37.4204 300.64117,37.29455 C 303.8044,37.23164 305.83454,37.63274 308.38402,41.16401 L 308.63583,41.16401 L 308.63583,29.39836 L 315.97737,25.59183 L 315.97737,65.37165 z M 308.63583,47.62095 C 307.62076,46.02441 304.54408,43.7751 300.64117,44.38855 C 298.30416,44.78965 294.46421,48.10856 294.46421,54.53404 C 294.46421,60.92021 296.49435,65.80421 300.57823,65.80421 C 304.60703,65.80421 307.65223,64.72674 308.63583,62.76056 L 308.63583,47.62095\" /> <path fill=\"#c1121c\" d=\"M 28.83109,92.74879 L 331.84075,14.58908 L 332.02173,14.62054 C 329.19686,10.47582 324.45987,7.77035 319.11699,7.77035 L 311.76759,7.77035 L 311.36628,7.89618 L 10.20576,85.56041 L 10.26872,85.77276 C 13.06213,89.92535 17.79911,92.65441 23.20493,92.65441 L 28.61863,92.65441 L 28.83109,92.74879\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:5.93152094\" d=\"M 317.70062,92.22971 C 326.27755,92.22971 333.22566,85.28514 333.22566,76.71259 L 333.22566,23.28747 C 333.22566,14.71492 326.27755,7.77035 317.70062,7.77035 L 23.29936,7.77035 C 14.69094,7.77035 7.74284,14.71492 7.74284,23.28747 L 7.74284,76.71259 C 7.74284,85.28514 14.69094,92.22971 23.29936,92.22971 L 317.70062,92.22971 z \" /> </svg>",
"doodlopend": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"200\" height=\"300\" fill=\"#0e518d\" /> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:6.72582531\" d=\"M 175.62623,292.09141 C 184.58296,292.09141 191.86981,285.0188 191.86981,276.30711 L 191.86981,23.66005 C 191.86981,14.956562 184.58296,7.875758 175.62623,7.875758 L 24.34006,7.875758 C 15.38333,7.875758 8.10491,14.956562 8.10491,23.66005 L 8.10491,276.30711 C 8.10491,285.0188 15.38333,292.09141 24.34006,292.09141 L 175.62623,292.09141\" /> <path fill=\"#f7fbf5\" d=\"M 91.339466,266.16306 L 108.86528,266.16306 L 108.86528,77.69097 L 91.339466,77.69097 L 91.339466,266.16306\" /> <path fill=\"#c1121c\" d=\"M 64.352496,77.9914 L 135.85138,77.9914 L 135.85138,41.61372 L 64.352496,41.61372 L 64.352496,77.9914\" /> </svg>",
"bushalte": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 225 300\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#0e518d\" d=\"M 10.65625,0 C 4.76521,0 0,4.76521 0,10.65625 l 0,278.6875 C 0,295.23479 4.76521,300 10.65625,300 l 25,0 153.6875,0 25,0 C 220.23479,300 225,295.23479 225,289.34375 l 0,-278.6875 C 225,4.76521 220.23479,0 214.34375,0 l -25,0 -153.6875,0 -25,0\" /> <path fill=\"none\" stroke=\"#f7fbf5\" stroke-width=\"7.67\" d=\"m 22.84375,10.84375 c -6.62741,0 -12,5.372584 -12,12 l 0,254.3125 c 0,6.62741 5.37259,12 12,12 l 25,0 129.3125,0 25,0 c 6.62743,0 12,-5.37259 12,-12 l 0,-254.3125 c 0,-6.627416 -5.37257,-12 -12,-12 l -25,0 -129.3125,0 -25,0\" /> <path fill=\"#f7fbf5\" d=\"M 43.92857,70 C 37.61672,70 32.5,75.116742 32.5,81.428567 l 0,137.142863 C 32.5,224.88326 37.61672,230 43.92857,230 l 137.14286,0 c 6.3118,0 11.42857,-5.11674 11.42857,-11.42857 l 0,-137.142863 c 0,-6.311825 -5.11677,-11.428571 -11.42857,-11.428571 l -137.14286,0\" /> <path fill=\"#2a2d2f\" d=\"m 48.375,127.15625 -2.90625,0.9375 -1.59375,0.96875 -0.65625,1.625 0,0.3125 0,27 -0.625,0 0,1.90625 0.625,1.59375 11.25,0 c -7.3e-4,-0.0423 0,-0.0825 0,-0.125 0,-3.93894 3.13401,-7.125 7,-7.125 3.86599,0 7,3.18606 7,7.125 0,0.0427 7.3e-4,0.0824 0,0.125 l 73.03125,0 c -7.3e-4,-0.0426 0,-0.0823 0,-0.125 0,-3.93894 3.13401,-7.125 7,-7.125 3.86599,0 7,3.18606 7,7.125 0,0.0427 7.3e-4,0.0824 0,0.125 l 21.0625,0 1.90625,-0.625 0.96875,-1.9375 0,-28.25 -0.65625,-1.625 -0.9375,-1.59375 -3.53125,-0.3125 -125.9375,0 z m -3.15625,3.4375 14.03125,0.0312 1,1 0,11.1875 -1,1 -14.03125,0 -1,-1 0,-11.21875 1,-1 z m 16.875,0.0312 25,0 1,1 0,11.1875 -1,1 -25,0 -1,-1 0,-11.1875 1,-1 z m 28,0 25,0 1,1 0,11.1875 -1,1 -25,0 -1,-1 0,-11.1875 1,-1 z m 28,0 25,0 1,1 0,11.1875 -1,1 -25,0 -1,-1 0,-11.1875 1,-1 z m 28,0 25,0 1,1 0,11.1875 -1,1 -25,0 -1,-1 0,-11.1875 1,-1 z M 61.5,155.28125 c -3.31371,0 -6,2.71752 -6,6.09375 0,3.37623 2.68629,6.125 6,6.125 3.31371,0 6,-2.74877 6,-6.125 0,-3.37623 -2.68629,-6.09375 -6,-6.09375 z m 87.03125,0 c -3.31371,0 -6,2.71752 -6,6.09375 0,3.37623 2.68629,6.125 6,6.125 3.31371,0 6,-2.74877 6,-6.125 0,-3.37623 -2.68629,-6.09375 -6,-6.09375\" /> </svg>",
"autoweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 600.0 600.0\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#0e518d\" d=\"M0,30 a30,30 0 0,1 30,-30 h540 a30,30 0 0,1 30,30 v540 a30,30 0 0,1 -30,30 h-540 a30,30 0 0,1 -30,-30 z\" /> <path fill=\"#f7fbf5\" d=\"m 297.16039,149.00391 c -13.08711,0.019 -69.8324,1.85991 -140.17578,11.18164 l -35.96289,91.0625 -24.88672,18.64453 v 90.60351 l 24.88672,28.4336 h 3.54492 v 56.8457 c 0,11.11143 7.99023,10.66992 7.99023,10.66992 h 36.86328 c 0,0 8.00586,0.44151 8.00586,-10.66992 v -56.8457 h 122.14258 0.88086 122.14062 v 56.8457 c 0,11.11143 7.99024,10.66992 7.99024,10.66992 h 36.86328 c 0,0 8.00781,0.44151 8.00781,-10.66992 v -56.8457 h 3.54493 l 24.86914,-28.4336 v -90.60351 l -24.86914,-18.64453 -35.98047,-91.0625 c -80.39243,-10.6534 -143.00782,-11.53481 -143.00782,-11.09375 0,-0.0551 -0.97807,-0.0906 -2.84765,-0.0879 z m 0.57031,21.76953 c 1.50499,-0.003 2.27539,0.0308 2.27539,0.0859 0,-0.44107 49.29702,0.4423 129.68945,11.0957 l 27.49805,69.58594 -0.40625,0.15234 c -51.51969,-4.00351 -156.78125,-7.10708 -156.78125,-6.66602 0,-0.44106 -105.26156,2.66251 -156.78125,6.66602 l -0.4082,-0.15234 27.49804,-69.58594 c 70.34338,-9.32173 116.88107,-11.16263 127.41602,-11.18164 z M 124.34398,279.88672 h 56.62695 c 7.32845,0 9.92368,5.13976 10.89063,7.32812 1.54373,3.56244 8.87305,35.53907 8.87305,35.53907 0,7.10792 -7.99024,7.54882 -7.99024,7.54882 h -68.40039 c -7.32845,0 -7.76953,-7.54882 -7.76953,-7.54882 v -35.30274 c 0,0 0.44108,-7.56445 7.76953,-7.56445 z m 294.69531,0 h 56.625 c 7.32845,0 7.76954,7.56445 7.76954,7.56445 v 35.30274 c 0,0 -0.44109,7.54882 -7.76954,7.54882 h -68.39843 c 0,0 -7.99024,-0.4409 -7.99024,-7.54882 0,0 7.32798,-31.97663 8.88867,-35.53907 0.94999,-2.18836 3.54655,-7.32812 10.875,-7.32812 z\" /> <path style=\"fill:none;stroke-width:15;stroke:#f7fbf5\" d=\"M21.5,44 a22.5,22.5 0 0,1 22.5,-22.5 h512 a22.5,22.5 0 0,1 22.5,22.5 v512 a22.5,22.5 0 0,1 -22.5,22.5 h-512 a22.5,22.5 0 0,1 -22.5,-22.5 z\" /> </svg>",
"autosnelweg": "<svg x=\"2\" y=\"2\" width=\"96\" height=\"96\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"xMidYMid meet\"><rect width=\"200\" height=\"300\" fill=\"#0e518d\" /> <g > <path fill=\"#f7fbf5\" d=\"M 72.67439,93.28798 L 92.93245,25.61055 L 97.14938,25.61055 L 92.73847,93.28798 L 72.67439,93.28798\" /> <path fill=\"#f7fbf5\" d=\"M 90.46134,128.02816 L 81.17568,270.70967 L 19.49903,270.70967 L 62.25857,128.05275 L 90.46134,128.02816\" /> <path fill=\"#f7fbf5\" d=\"M 127.32563,93.28798 L 107.06757,25.61055 L 102.8169,25.61055 L 107.22781,93.28798 L 127.32563,93.28798\" /> <path fill=\"#f7fbf5\" d=\"M 109.50495,128.02816 L 118.82434,270.70967 L 180.46725,270.70967 L 137.74145,128.05275 L 109.50495,128.02816\" /> <path fill=\"#f7fbf5\" d=\"M 152.33196,110.67037 L 152.33196,128.02816 L 164.72127,128.02816 L 164.72127,110.67037 L 180.0034,110.67037 L 180.0034,101.96686 L 19.99662,101.96686 L 19.99662,110.67037 L 35.27875,110.67037 L 35.27875,128.02816 L 47.63432,128.02816 L 47.63432,110.67037 L 152.33196,110.67037\" /> </g> <path style=\"fill:none;stroke:#f7fbf5;stroke-width:6.72582531\" d=\"M 175.62623,292.09141 C 184.58296,292.09141 191.86981,285.0188 191.86981,276.30711 L 191.86981,23.66005 C 191.86981,14.956562 184.58296,7.875758 175.62623,7.875758 L 24.34006,7.875758 C 15.38333,7.875758 8.10491,14.956562 8.10491,23.66005 L 8.10491,276.30711 C 8.10491,285.0188 15.38333,292.09141 24.34006,292.09141 L 175.62623,292.09141 z\" /> </svg>"
};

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
  'onverplicht-fietspad': ['Onverplicht fietspad', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="#111"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="19" fill="#fff">fietspad</text>`, 'Hier mag je fietsen, maar het hoeft niet.'],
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
  'erf': ['Woonerf', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><rect x="10" y="71" width="80" height="3" fill="#fff"/>`],
  'einde-erf': ['Einde woonerf', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><path d="M8 76 L92 24" stroke="${ROOD}" stroke-width="7"/>`],
  'bebouwde-kom': ['Begin bebouwde kom', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text>`],
  'einde-bebouwde-kom': ['Einde bebouwde kom', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text><path d="M8 72 L92 28" stroke="${ROOD}" stroke-width="6"/>`],
  'doodlopend': ['Doodlopende weg', 'aanwijzing', bordVierkant(`<rect x="42" y="36" width="16" height="48" fill="#fff"/><rect x="24" y="20" width="52" height="16" fill="${ROOD}"/>`)],
  'bushalte': ['Bushalte', 'aanwijzing', bordVierkant('<text x="50" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" fill="#fff">BUS</text>')],
  'autoweg': ['Autoweg', 'aanwijzing', bordVierkant(`<g transform="translate(8 6) scale(.84)">${wit(PICTO.auto())}</g>`)],
  'autosnelweg': ['Autosnelweg', 'aanwijzing', bordVierkant(`<path d="M18 84 L40 30 M82 84 L60 30" stroke="#fff" stroke-width="8"/><path d="M50 44 L50 54 M50 64 L50 78" stroke="#fff" stroke-width="5"/><path d="M14 30 L86 30" stroke="#fff" stroke-width="10"/><path d="M22 30 L22 42 M78 30 L78 42" stroke="#fff" stroke-width="6"/>`)],
};
// officiële RVV-tekeningen (src/rvv.js) vervangen de eigen tekeningen
if (typeof RVV !== "undefined") for (const k in RVV) if (BORDEN[k]) BORDEN[k][2] = RVV[k];
// Het echte bord toont de naam van een plaats (hier Helmond). Uitleg erbij, zodat kinderen niet denken dat het om die ene plaats gaat.
BORDEN["bebouwde-kom"][3] = "Hier mag een auto meestal 50 km per uur. Op het bord staat de naam van de plaats. Hier is dat Helmond, maar elke plaats heeft zo'n bord met de eigen naam.";
BORDEN.erf[3] = "In een woonerf rijdt iedereen heel langzaam. Hooguit 15 km per uur. Kinderen mogen er op straat spelen.";
BORDEN["einde-bebouwde-kom"][3] = "De rode streep door de plaatsnaam betekent: je gaat die plaats uit. Hier is dat Helmond.";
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
// letters blijven altijd binnen de tekening (minstens 14 px van de rand)
let LBL_W = 300, LBL_H = 300;
let LBL_VERMIJD = [];  // [x, y, straal] van borden die een letter niet mag bedekken
function labelSvg(t, x, y) {
  for (const [bx, by, r] of LBL_VERMIJD) { const dx = x - bx, dy = y - by, d = Math.hypot(dx, dy), min = r + 12; if (d < min) { const f = d < 1 ? 1 : d; x = bx + (d < 1 ? min : dx / f * min); y = by + (d < 1 ? 0 : dy / f * min); } }
  x = Math.max(14, Math.min(LBL_W - 14, x)); y = Math.max(14, Math.min(LBL_H - 14, y)); return `<g class="lbl"><circle class="raak" cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#0C1D48" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="700" font-size="13" fill="#0C1D48">${t}</text></g>`; }

// ---------- kruispunt van bovenaf ----------
// spec: { soort:'gelijk'|'voorrang'|'rotonde', armen:['n','o','z','w'], hoofd:'nz'|'wo' (de voorrangsweg),
//         tram:'nz'|'wo', fietspaden:true, zebra:['z'], lichten:false, uitrit:'w', onverhard:'o',
//         wie:[{ l:'A', soort:'auto', van:'z', naar:'l'|'rd'|'r', kleur }] }
// Rechts rijden: wie uit het zuiden komt rijdt rechts van de middenstreep omhoog.
const RICHTING = { z: 0, w: 90, n: 180, o: 270 }; // draaihoek: van 'z' rij je naar boven
function draai(x, y, hoek) { const r = hoek * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [150 + (x - 150) * c - (y - 150) * s, 150 + (x - 150) * s + (y - 150) * c]; }
const KRUIS_NAAR = ['l', 'rd', 'r'];   // linksaf, rechtdoor, rechtsaf (keuring 22-12: een andere waarde werd stil linksaf)
function kruispuntSvg(k) { (k.wie || []).forEach(w => { if (w.naar != null && !KRUIS_NAAR.includes(w.naar)) throw new Error('kruispunt: onbekende richting naar: ' + w.naar); }); LBL_W = 300; LBL_H = 300; LBL_VERMIJD = []; const pkleuren = new Set();
  const armen = k.armen || ['n', 'o', 'z', 'w'];
  const B = 40; // halve wegbreedte
  const fp = !!k.fietspaden, F = 14;
  let s = '<rect width="300" height="300" fill="#CFE3BF"/>';
  // stoepen/fietspaden en asfalt per arm (getekend voor 'z' en daarna gedraaid)
  const arm = (a, laag) => `<g transform="rotate(${RICHTING[a]} 150 150)">${laag}</g>`;
  const isOnverhard = a => k.onverhard === a;
  // borden blijven rechtop staan, ook langs een gedraaide arm
  const bordOp = (a, x, y, id, sc) => { const [bx, by] = draai(x, y, RICHTING[a]); LBL_VERMIJD.push([bx, by, 50 * sc]); return `<g transform="translate(${bx} ${by}) scale(${sc}) translate(-50 -50)">${BORDEN[id][2]}</g>`; };
  // eerst de stoepen en fietspaden van alle armen, daarna het asfalt: zo ligt er nergens een half stuk stoep op de rijbaan
  for (const a of armen) {
    let l = '';
    if (fp) l += `<rect x="${150 - B - F - 8}" y="150" width="${2 * (B + F + 8)}" height="150" fill="#D9D5CC"/><rect x="${150 - B - F - 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/><rect x="${150 + B + 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/>`;
    else l += `<rect x="${150 - B - 9}" y="150" width="${2 * (B + 9)}" height="150" fill="#D9D5CC"/>`;
    s += arm(a, l);
  }
  for (const a of armen) {
    let l = '';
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
  // lichten: een letter mag het verkeerslicht niet bedekken (kwaliteitscontrole 2-1)
  if (k.lichten) for (const a of armen) { const [lx0, ly0] = draai(150 + B + (fp ? F + 12 : 14), 150 + B + 8, RICHTING[a]); LBL_VERMIJD.push([lx0, ly0, 14]); }
  for (const w of (k.wie || [])) {
    if (w.opRotonde) { // rijdt al op de rotonde, net vóór de plek waar de ander de rotonde op wil
      const h0 = RICHTING[w.van], t = 128 * Math.PI / 180, R = B + 12;
      const [px, py] = draai(150 + R * Math.cos(t), 150 + R * Math.sin(t), h0);
      const [lx, ly] = draai(150 + (R + 34) * Math.cos(t), 150 + (R + 34) * Math.sin(t), h0);
      dat.push(`<g${w.l ? ` data-wie="${w.l}"` : ''}><g transform="translate(${px} ${py}) rotate(${128 + h0})">${voertuig(w.soort, w.kleur)}</g>${w.l ? labelSvg(w.l, lx, ly) : ''}</g>`);
      continue;
    }
    const h = RICHTING[w.van]; const fietser = w.soort === 'fiets' || w.soort === 'brommer' && w.fietspad; const voet = w.soort === 'voetganger';
    let x = 150 + (fietser ? (fp ? B + 10 : 30) : 18), y = 150 + B + (w.soort === 'vrachtwagen' ? 62 : w.soort === 'bus' ? 58 : w.soort === 'tram' ? 84 : 32) + (k.soort === 'rotonde' ? (w.soort === 'bus' ? 26 : 46) : 0) + (w.afstand || 0);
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
        d = w.naar === 'r' ? `M${x} ${ly} Q${x} ${150 + R * .55} ${Math.max(150 + R + 4, x + 30)} ${150 + 18}` : w.naar === 'rd' ? `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 Q${150 + R} ${150 - R} ${150 + 18} ${150 - R - 10}` : `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 A${R} ${R} 0 0 0 150 ${150 - R} A${R} ${R} 0 0 0 ${150 - R - 4} ${150 - 18}`;
      } else if (fietser && fp && w.naar === 'r') d = `M${x} ${ly} L${x} ${150 + B + 22} Q${x} ${150 + B + 10} ${x + 12} ${150 + B + 10} L${x + 40} ${150 + B + 10}`;   // fietser met fietspaden: blijft op het fietspad (kwaliteitscontrole 1-1)
      else if (fietser && fp && w.naar === 'l') d = `M${x} ${ly} L${x} ${150 - B + 2} Q${x} ${150 - B - 10} ${x - 12} ${150 - B - 10} L${150 - B - 16} ${150 - B - 10}`;
      else if (w.naar === 'rd') d = `M${x} ${ly} L${x} ${150 - B - 16}`;
      else if (w.naar === 'r') d = `M${x} ${ly} L${x} ${150 + 28} Q${x} ${150 + 18} ${x + 10} ${150 + 18} L${Math.max(150 + B + 14, x + 34)} ${150 + 18}`;
      else d = `M${x} ${ly} L${x} ${150 + 6} Q${x} ${150 - 18} ${150 - 8} ${150 - 18} L${150 - B - 16} ${150 - 18}`;
      const pk = /^#[0-9A-Fa-f]{6}$/.test(w.kleur || '') ? w.kleur : '#0C1D48'; pkleuren.add(pk);
      pijl = `<g transform="rotate(${h} 150 150)"><path d="${d}" fill="none" stroke="${pk}" stroke-width="3.4" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#vp${pk.slice(1)})" opacity=".95"/></g>`;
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
  return `<svg class="scene" viewBox="0 0 300 300" role="img" aria-label="Kruispunt van bovenaf"><defs>${[...pkleuren].map(c => `<marker id="vp${c.slice(1)}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${c}"/></marker>`).join('')}</defs>${s}${dat.join('')}</svg>`;
}

// ---------- rechte weg van bovenaf (links naar rechts) ----------
// spec: { fietspad:true|'beide', stoep:true, zebra:x, bushalte:x, parkeren:true, middenstreep:'onderbroken'|'doorgetrokken', bebouwd, nacht,
//         wie:[{ l, soort, x, baan:'rechts'|'links'|'fietspad'|'stoep'|'parkeer'|'fietspad-boven', richting:'o'|'w', kleur, deur:true }], borden:[{id,x}] }
function wegSvg(w) { LBL_W = 400; LBL_H = 220; LBL_VERMIJD = [];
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
  const L = Object.fromEntries(lagen.map(l => [l.naam, l])); WEG_L = L;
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
  for (const b of (w.borden || [])) { const by = b.y != null ? b.y : b.boven ? 10 : H - 12; s += `<path d="M${b.x} ${by} v${b.boven ? 8 : -8}" stroke="#555" stroke-width="2"/><g transform="translate(${b.x} ${by}) scale(${b.sc || .2}) translate(-50 -50)">${BORDEN[b.id][2]}</g>`; }
  let dat = '';
  for (const p of (w.wie || [])) {
    const laag = L[p.baan || 'rechts'] || L.rechts; const cy = p.y != null ? p.y : laag.y + laag.h / 2 + (p.dy || 0);
    const rot = p.richting === 'w' ? 270 : p.richting === 'n' ? 0 : p.richting === 's' ? 180 : 90;
    dat += `<g${p.l ? ` data-wie="${p.l}"` : ''}><g transform="translate(${p.x} ${cy}) rotate(${rot})">${voertuig(p.soort, p.kleur)}${extraSvg(p)}</g>`;
    if (p.deur === 'stoep') dat += `<path d="M${p.x - 6} ${cy + 11} l-14 15" stroke="${p.kleur || "#2F6FB3"}" stroke-width="4.5" stroke-linecap="round"/>`;
    else if (p.deur) dat += `<path d="M${p.x - 6} ${cy - 11} l-14 -15" stroke="${p.kleur || "#2F6FB3"}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (p.licht) { const k = p.richting === 'w' ? -1 : 1; dat += `<path d="M${p.x + k * 16} ${cy} l${k * 46} -12 v24 Z" fill="rgba(255,240,170,.35)"/>`; }
    const klein = p.soort === 'fiets' || p.soort === 'voetganger' || p.soort === 'brommer' || p.soort === 'hond' || p.soort === 'bal';
    if (p.l) dat += labelSvg(p.l, p.x, cy - (klein ? 18 : 24) + (p.ldy || 0));
    dat += '</g>';
    if (p.jij) { const jy = cy + (klein ? 20 : 30) + (p.ldy || 0); dat += jijSvg(p.x, jy > H - 10 ? cy - (klein ? 20 : 30) : jy); }
  }
  if (w.dodehoek) { const v = w.wie.find(x => x.soort === 'vrachtwagen'); if (v) { const cy = L.rechts.y + 22; dat = `<path d="M${v.x - 30} ${cy + 15} L${v.x + 44} ${cy + 15} L${v.x + 60} ${cy + 70} L${v.x - 40} ${cy + 70} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/><path d="M${v.x + 46} ${cy - 15} L${v.x + 80} ${cy - 22} L${v.x + 80} ${cy + 22} L${v.x + 46} ${cy + 15} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/>` + dat; } }
  // w.kader = [x, y, breedte, hoogte]: alleen dit stuk tonen (groter), bv. bij "kies het goede plaatje"
  return `<svg class="scene" viewBox="${w.kader ? w.kader.join(' ') : '0 0 400 ' + H}" role="img" aria-label="Weg van bovenaf">${PIJLPUNT}${s}${dat}</svg>`;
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
    voorlicht: `<g data-n=""><rect x="292" y="70" width="18" height="12" rx="3" fill="#fff" stroke="#2B3445" stroke-width="2"/><path d="M312 70 L350 58 L350 94 L312 82Z" fill="rgba(255,240,170,.7)"/></g>`,
    achterlicht: `<g data-n=""><rect x="54" y="88" width="14" height="10" rx="2" fill="#E0322F" stroke="#2B3445" stroke-width="2"/></g>`,
    reflector: `<g data-n=""><rect x="58" y="102" width="16" height="10" rx="2" fill="#C8102E" stroke="#2B3445" stroke-width="1.5"/></g>`,
    spaakreflectoren: `<g data-n=""><rect x="128" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 131 138)"/><rect x="310" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 313 138)"/></g>`,
    pedaalreflectoren: `<g data-n=""><rect x="196" y="170" width="20" height="8" rx="2" fill="#F2B21B" stroke="#2B3445" stroke-width="1.5"/></g>`,
    bel: `<g data-n=""><circle cx="276" cy="52" r="7" fill="#C9CFD8" stroke="#2B3445" stroke-width="2"/></g>`,
    remmen: `<g data-n=""><path d="M282 44 L296 40" stroke="#2B3445" stroke-width="4" stroke-linecap="round"/><path d="M286 104 L298 108" stroke="#E0322F" stroke-width="5"/></g>`,
    witte_reflector: `<g data-n=""><rect x="296" y="86" width="10" height="8" fill="#fff" stroke="#2B3445" stroke-width="1.5"/></g>`,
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
  const armen = a.houding === 'arm-omhoog' ? '<path d="M114 90 L136 22" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/><circle cx="137" cy="18" r="8" fill="#f1c9a5"/><path d="M86 92 L72 146" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : a.zicht === 'zij' ? '<path d="M100 96 L40 96 M100 96 L160 96" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : '<path d="M100 96 L80 150 M100 96 L120 150" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>';
  return `<svg class="scene klein" viewBox="0 0 200 240" role="img" aria-label="Verkeersregelaar"><rect width="200" height="240" rx="12" fill="#EEF2F7"/><rect x="80" y="80" width="40" height="80" rx="10" fill="#1F3B73"/>${armen}<rect x="80" y="100" width="40" height="10" fill="#F2C230"/><path d="M88 160 L84 216 M112 160 L116 216" stroke="#1b1f2a" stroke-width="14" stroke-linecap="round"/><circle cx="100" cy="60" r="18" fill="#f1c9a5" stroke="#1b1f2a" stroke-width="1.5"/><rect x="80" y="38" width="40" height="12" rx="4" fill="#1F3B73"/>${a.houding === 'arm-omhoog' ? '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">een arm omhoog</text>' : a.zicht === 'zij' ? '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de zijkant</text>' : '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de voor- of achterkant</text>'}</svg>`;
}
function handSvg(h) {
  // h: 'links' | 'rechts' — fietser van achteren gezien steekt een arm uit
  const arm = h === 'links' ? '<path d="M86 92 L30 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="26" cy="92" r="8" fill="#f1c9a5"/>' : '<path d="M114 92 L170 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="174" cy="92" r="8" fill="#f1c9a5"/>';
  return `<svg class="scene klein" viewBox="0 0 200 220" role="img" aria-label="Fietser van achteren"><rect width="200" height="220" rx="12" fill="#EEF2F7"/><path d="M100 150 L100 206" stroke="#2B3445" stroke-width="8"/><rect x="92" y="196" width="16" height="16" rx="3" fill="#E0322F"/>${arm}<rect x="84" y="80" width="32" height="64" rx="12" fill="#2F6FB3"/><circle cx="100" cy="64" r="16" fill="#8B5A3C"/><text x="100" y="18" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je kijkt van achteren</text></svg>`;
}

// ---------- één ingang voor alle beelden ----------
function beeldSvg(b) {
  if (!b) return '';
  if (b.foto) return fotoHtml(b);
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
      { t: 'mk', v: 'Waarom mocht de auto in het filmpje eerst?', o: ['Vanuit de fietser gezien kwam de auto van rechts', 'Auto\'s gaan altijd voor', 'De auto reed harder'], a: 0, u: 'Rechts gaat voor. Vanuit de fietser gezien kwam de auto van rechts.' },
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
      { t: 'in', v: 'Er liggen haaientanden voor de auto. De auto moet voorrang …', a: ['geven', 'verlenen', 'geef', 'geeft'], getal: false, u: 'Haaientanden betekenen: voorrang geven (verlenen).' },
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
      { t: 'wn', v: 'Liggen er haaientanden voor jou? Dan geldt rechts gaat voor niet.', a: true, u: 'Klopt. Met haaientanden laat je iedereen op de voorrangsweg voorgaan. Dat geldt voor verkeer van links en van rechts.' },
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
      { t: 'wn', v: 'Doen de verkeerslichten het niet? Dan kijk je naar de borden en de haaientanden.', a: true, u: 'Klopt. Zijn er ook geen borden of haaientanden? Dan gaat verkeer van rechts voor.' },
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
      { t: 'mk', v: 'Hoe steek je de straat over?', o: ['Recht over, in één keer', 'Schuin over de weg', 'Rennend tussen auto\'s door'], a: 0, u: 'Steek recht over. Dan ben je snel aan de overkant.' },
      { t: 'wn', v: 'Het kind wachtte tot de auto voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Dus wacht je tot de weg vrij is.' },
      { t: 'volg', v: 'Zet in de goede volgorde. Zo kijk je voor je oversteekt.', o: ['Kijk naar links', 'Kijk naar rechts', 'Kijk weer naar links'], u: 'Links, rechts en weer links. Dan weet je zeker: de weg is vrij.' },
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
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'De auto stopt. Kijk wel goed: stopt de auto echt?'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Het zebrapad.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Auto A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Op het zebrapad gaat de voetganger voor.', 'Kijk wel goed of de auto echt stopt.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Bij het zebrapad moet de auto stoppen.', a: true, u: 'Ja. De auto laat de voetganger voorgaan.' },
      { t: 'mk', v: 'Je wilt oversteken op het zebrapad. Wat doe je eerst?', o: ['Kijken of de auto echt stopt', 'Snel de weg op rennen', 'Je ogen dichtdoen'], a: 0, u: 'Kijk eerst of de auto echt stopt. Pas dan steek je over.' },
      { t: 'volg', v: 'Oversteken op het zebrapad. Zet in de goede volgorde.', o: ['Stop bij de stoeprand', 'Kijk of de auto stopt', 'Steek recht over'], u: 'Eerst stoppen, dan kijken, dan recht oversteken.' },
    ],
  },
  'oversteken-fiets': {
    ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4',
    titel: 'Let op de fietser', ondertitel: 'Kijk goed. Wie gaat als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 258 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['A', 'B'], goed: 'A', // geen zebrapad: het kind wacht tot de fietser voorbij is
    intro: ['Ook een fietser', 'Kind B wil oversteken. Fietser A komt eraan.'],
    vraag: 'Wie gaat als eerste?', opties: [['A', 'De fietser'], ['B', 'Het kind']],
    antwoord: 'De fietser gaat eerst', regel: ['Let ook op fietsers.', 'Een fietser is stil en kan snel zijn. Wacht tot de weg vrij is.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Let op de fietser.', 'Kijk goed. Wie gaat als eerste?'],
      kijk: ['Kind B wil oversteken.', 'Hier is geen zebrapad. Fietser A komt eraan.'],
      vraag: VRAAG_AB('de fietser', 'het kind'),
      antwoord: ['De fietser gaat eerst.', 'Een fietser maakt bijna geen geluid.', 'Kijk dus goed, en wacht tot de weg vrij is.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Het kind wachtte tot de fietser voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Wacht dus tot de weg vrij is. Ook een fietser moet voorbij zijn.' },
      { t: 'mk', v: 'Waarom merk je een fietser laat op?', o: ['Je hoort hem bijna niet', 'Fietsers rijden altijd heel langzaam', 'Fietsers gaan nooit over straat'], a: 0, u: 'Een fietser maakt bijna geen geluid. Daarom kijk je extra goed.' },
      { t: 'mm', v: 'Op wie let je als je oversteekt? Kies alles wat klopt.', o: ['Auto\'s', 'Fietsers', 'Brommers', 'Vogels in de lucht'], a: [0, 1, 2], u: 'Let op auto\'s, fietsers en brommers.' },
    ],
  },
  'zebrapad-vrachtwagen': {
    ld: '1S1', les: 'Zien en gezien worden', groep: 'Groep 3 – 4',
    titel: 'Ziet de chauffeur je?', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk', zebra: ['z'] },
    wie: [{ l: 'A', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'rd', stop: 296 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['B', 'A'], goed: 'B', // op het zebrapad laat de vrachtwagen de voetganger voorgaan
    intro: ['Een grote vrachtwagen', 'Vrachtwagen A komt eraan. Kind B wil oversteken op het zebrapad.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De vrachtwagen'], ['B', 'Het kind']],
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'Kijk de chauffeur aan. Loop pas als hij echt stilstaat.'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Ziet de chauffeur je?', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Vrachtwagen A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de vrachtwagen', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Maar een chauffeur zit hoog en ziet een kind niet goed.', 'Kijk hem aan, en loop pas als hij echt stilstaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'De chauffeur van een vrachtwagen zit hoog. Een klein kind ziet hij daardoor slecht.', a: true, u: 'Ja. Naast en voor zijn wagen ziet hij weinig. Blijf daar uit de buurt.' },
      { t: 'mk', v: 'Hoe weet je dat de chauffeur jou ziet?', o: ['Hij kijkt je aan en staat stil', 'Je hoort de motor van zijn wagen', 'Je ziet de vrachtwagen van ver'], a: 0, u: 'Kijk de chauffeur aan. Staat hij echt stil? Dan pas loop je.' },
      { t: 'volg', v: 'Een vrachtwagen bij het zebrapad. Zet in de goede volgorde.', o: ['Stop bij de stoeprand', 'Wacht tot hij stilstaat en je ziet', 'Steek recht over'], u: 'Eerst stop je. Wacht tot hij stilstaat en je ziet. Steek dan recht over.' },
    ],
  },
  'vrachtwagen-rechts': {
    ld: '4S3', les: 'Grote voertuigen', groep: 'Groep 8',
    titel: 'Een vrachtwagen van rechts', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206 }, { l: 'B', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'o', naar: 'rd', stop: 234 }],
    intro: ['Een kruispunt zonder borden', 'Fietser A en vrachtwagen B komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De vrachtwagen']],
    antwoord: 'De vrachtwagen gaat eerst', regel: ['Rechts gaat voor, ook voor een vrachtwagen.', 'Houd ruim afstand. Een vrachtwagen is lang en heeft veel ruimte nodig.'],
    hint: { soort: 'rechts', van: 'A' },
    zeg: {
      titel: ['Een vrachtwagen van rechts.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Fietser A en vrachtwagen B komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de fietser', 'de vrachtwagen'),
      antwoord: ['De vrachtwagen gaat eerst.', 'Hij komt van rechts, en rechts gaat voor.', 'Wacht met ruim afstand. Een vrachtwagen is lang.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'In het filmpje kwam de vrachtwagen van rechts, gezien vanuit de fietser.', a: true, u: 'De fietser rijdt naar boven. De vrachtwagen komt van de rechterkant. Rechts gaat voor.' },
      { t: 'mk', v: 'Er komt een vrachtwagen bij het kruispunt. Waarom wacht je ruim achter de stopstreep?', o: ['Hij is lang en draait wijd', 'Hij rijdt altijd heel hard', 'Hij mag over het fietspad'], a: 0, u: 'Een vrachtwagen is lang. In een bocht komt de achterkant dicht langs de stoep.' },
      { t: 'wn', v: 'Een vrachtwagen gaat altijd voor, omdat hij groot is.', a: false, u: 'Groot of klein maakt niet uit. Hier ging hij voor omdat hij van rechts kwam.' },
    ],
  },
  'voorrangsweg-linksaf': {
    ld: '4V1', les: 'Voorrang: alles door elkaar', groep: 'Groep 8',
    titel: 'Linksaf op de voorrangsweg', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'nz' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'l', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }],
    intro: ['Kijk goed op de weg', 'Auto A gaat linksaf. Fietser B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Haaientanden gaan voor rechts.', 'Voor fietser B liggen haaientanden. Dan wacht hij, ook als de auto linksaf gaat.'],
    hint: { soort: 'haaientanden', arm: 'o' },
    zeg: {
      titel: ['Linksaf op de voorrangsweg.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A gaat linksaf.', 'Fietser B komt van rechts.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Voor fietser B liggen haaientanden.', 'Dan wacht hij, ook als de auto afslaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Fietser B kwam van rechts. Waarom moest hij toch wachten?', o: ['Voor hem lagen haaientanden', 'Auto\'s gaan altijd voor', 'De auto was groter'], a: 0, u: 'Haaientanden gaan voor de regel rechts gaat voor. Ook als het verkeer op de voorrangsweg afslaat.' },
      { t: 'wn', v: 'Op de voorrangsweg mag je ook bij het afslaan voorgaan op verkeer van de zijweg.', a: true, u: 'Klopt. Wie op de voorrangsweg rijdt, gaat voor op de zijweg. Rechtdoor of afslaand.' },
      { t: 'in', v: 'Hoe heten de witte driehoeken op de weg die zeggen: voorrang geven?', sub: 'Typ één woord.', a: ['haaientanden', 'haaientand'], getal: false, u: 'Dat zijn haaientanden. Wie ze voor zich heeft, laat het verkeer op de andere weg voorgaan.' },
    ],
  },
  'dode-hoek': {
    ld: '3S1', les: 'De dode hoek', groep: 'Groep 7',
    titel: 'De dode hoek', ondertitel: 'Waar wacht je het veiligst?',
    kruis: { soort: 'gelijk', fietspaden: true },
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'r', stop: 222, schaal: .85, geenLabel: true, halt: .1 }, { l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 286, x: 200 }],
    volgorde: ['V'], goed: 'B', gevaarLabel: { l: 'A', tekst: 'Hij ziet je niet!' }, // de vrachtwagen rijdt een stukje op en stopt vóór de bocht; de fietsers blijven staan (geen truck door een fietser heen)
    intro: ['De vrachtwagen wil rechtsaf', 'Fietser A staat naast de cabine. Fietser B staat achter de vrachtwagen.'],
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
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#127F76', van: 'z', naar: 'r', stop: 222, schaal: .85, geenLabel: true, halt: .1 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'A', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 286, x: 200 }],
    volgorde: ['V'], goed: 'B', goedIsGevaar: true, gevaarLabel: { l: 'B', tekst: 'Hij ziet je niet!' }, // vrachtwagen stopt vóór de bocht, fietsers blijven staan; B staat in gevaar: rode cirkel
    intro: ['De vrachtwagen wil rechtsaf', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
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
      { t: 'mk', v: 'Waarom mocht de auto in dit filmpje eerst?', o: ['Er lagen geen haaientanden, dus rechts gaat voor', 'Auto\'s gaan altijd voor', 'De auto was het snelst'], a: 0, u: 'Zonder haaientanden is de rotonde een gewoon kruispunt. Vanuit de fietser gezien kwam de auto van rechts.' },
      { t: 'wn', v: 'Op elke rotonde gaat het verkeer op de rotonde voor.', a: false, u: 'Alleen als er haaientanden liggen. Zonder haaientanden gaat verkeer van rechts voor.' },
      { t: 'in', v: 'Liggen er geen haaientanden bij een rotonde? Dan gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Dan is de rotonde een gewoon kruispunt: rechts gaat voor.' },
    ],
  },
};
// ---------- Gevaar zien (grote ronde 22-12): het filmpje stopt vlak voor het gevaar. Wat gebeurt er nu? Wat doe je nu? ----------
// Opname met film/gevaar.html (een straat van bovenaf, tekening uit de app). Elke weggebruiker: x = [begin, stopmoment, eind],
// dy = verschuiving naar boven (-) of beneden (+) op zijn strook; wacht = seconden na de vraag voor hij verder gaat.
const ZEG_EIND = ['Nu jij! Drie vragen over dit filmpje.'];
Object.assign(FILMS, {
  'gevaar-portier': {
    bron: 'zorgplicht: art. 5 WVW 1994 (nagekeken 24-12-2026)', ld: '2F1', les: 'Waar fiets je?', groep: 'Groep 5 – 6', titel: 'Pas op: een portier', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { parkeren: true }, portierY: 132, portierLang: 20, portierDik: 7, gevaarPlek: [236, 122], gevaarOnder: true, wie: [   // grotere deur (kwaliteitscontrole 2-1)
      { soort: 'auto', baan: 'parkeer', x: [150, 150, 150], kleur: '#6544B8' },
      { soort: 'auto', baan: 'parkeer', x: [250, 250, 250], kleur: '#2F6FB3', deurOpen: 'stop' },
      { soort: 'auto', baan: 'parkeer', x: [352, 352, 352], kleur: '#127F76' },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [20, 196, 214, 300, 380], dy: [13, 13, -15, -15, -6], wacht: 1.5 }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Remmen en ruim om de deur heen'], ['B', 'Gewoon doorfietsen langs de deur']],
    intro: ['Je fietst langs geparkeerde auto\'s', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'Remmen en ruim om de deur heen', regel: ['Houd afstand van geparkeerde auto\'s.', 'Gaat er een portier open? Kijk eerst achterom. Komt er iemand aan? Rem dan.'],
    na: [
      { t: 'mk', v: 'Hoe fiets je langs geparkeerde auto\'s?', o: ['Met ruimte ertussen', 'Zo dicht mogelijk erlangs', 'Over de stoep ernaast'], a: 0, u: 'Houd ruimte tussen jou en de auto\'s. De stoep is voor voetgangers.' },
      { t: 'wn', v: 'Wie uitstapt, kijkt altijd eerst naar fietsers.', a: false, u: 'Vaak wel, maar niet altijd. Reken er dus niet op.' },
      { t: 'in', v: 'Een auto staat geparkeerd. Iemand stapt uit. Wat gaat er open?', sub: 'Typ één woord.', a: ['portier', 'het portier', 'deur', 'de deur', 'autodeur', 'portieren'], getal: false, u: 'Het portier: de deur van de auto.' },
    ],
  },
  'gevaar-bal': {
    ld: '1L1', les: 'Stoep en straat', groep: 'Groep 3 – 4', titel: 'Je bal rolt weg', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: {}, gevaarPlek: [200, 96], wie: [
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', x: [70, 176, 176], richting: 'o' },
      { soort: 'bal', baan: 'rechts', x: [186, 204, 212], dy: [30, -2, -8] },
      { soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', x: [520, 320, -80] }] },
    goed: 'B', vraag: 'Wat doe je nu?', opties: [['A', 'De bal pakken'], ['B', 'Op de stoep blijven']],
    intro: ['Je bal rolt de straat op', 'Er komt een auto aan.'],
    antwoord: 'Op de stoep blijven', regel: ['Eerst kijken, dan de bal.', 'Wacht tot de auto weg is.'],
    na: [
      { t: 'in', v: 'Een auto rijdt hard en remt. Wat kan hij niet meteen?', sub: 'Typ één woord.', a: ['stoppen', 'stilstaan', 'stil staan'], getal: false, u: 'Stoppen. Remmen kan wel, meteen stilstaan niet. Een auto rijdt eerst nog een stuk door.' },
      { t: 'mk', v: 'Je bal ligt op straat. Wat doe je eerst?', o: ['Eerst kijken', 'Meteen de straat op', 'Heel hard roepen'], a: 0, u: 'Eerst kijken. Is de straat vrij? Dan pak je de bal.' },
      { t: 'wn', v: 'Ligt je bal ver op straat? Vraag dan een grote mens om hulp.', a: true, u: 'Een grote mens helpt je. Zo blijf jij veilig op de stoep.' },
    ],
  },
  'gevaar-uitrit': {
    bron: 'RVV 1990 art. 54 (nagekeken 24-12-2026)', ld: '3V2', les: 'De uitrit', groep: 'Groep 7', titel: 'Een auto uit de uitrit', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { fietspad: true, zijweg: [{ x: 230, uitrit: true }] }, gevaarPlek: [230, 149], duur: 3.6, wie: [
      { soort: 'auto', baan: 'stoep', richting: 's', kleur: '#2F6FB3', x: [230, 230, 230], dy: [40, 8, -60] },
      { soort: 'fiets', baan: 'fietspad', jij: true, kleur: '#C8651A', x: [10, 150, 390], wacht: 2.2 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt achteruit het fietspad op'], ['B', 'De auto blijft staan tot jij voorbij bent']],
    intro: ['Een auto rijdt achteruit een uitrit uit', 'Jij fietst op het fietspad.'],
    antwoord: 'De auto rijdt achteruit het fietspad op', regel: ['Rem af bij een uitrit.', 'Wie uit een uitrit komt, moet voorrang geven aan jou. Toch ziet een bestuurder die achteruitrijdt je slecht.'],
    na: [
      { t: 'mk', v: 'Wie heeft voorrang: jij op het fietspad of de auto uit de uitrit?', o: ['Jij op het fietspad', 'De auto uit de uitrit', 'Wie het eerst komt'], a: 0, u: 'Wie uit een uitrit komt, geeft voorrang aan iedereen. Jij hebt dus voorrang.' },
      { t: 'wn', v: 'Een bestuurder die achteruitrijdt, ziet fietsers altijd goed.', a: false, u: 'Achteruit zie je veel minder. Een fietser valt dan makkelijk weg.' },
      { t: 'in', v: 'Je hebt voorrang, maar de auto rijdt toch door. Wat doe je?', sub: 'Typ één woord.', a: ['remmen', 'afremmen', 'stoppen', 'wachten', 'rem', 'ik rem', 'ik stop', 'ik wacht'], getal: false, u: 'Remmen. Voorrang krijg je, je neemt hem niet.' },
    ],
  },
  'gevaar-bus': {
    bron: 'RVV 1990 art. 56 (nagekeken 24-12-2026)', ld: '4S2', les: 'Bus, tram en trein', groep: 'Groep 8', titel: 'De bus bij de halte', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { bushalte: 196 }, duur: 3.4, wie: [
      { soort: 'bus', baan: 'rechts', kleur: '#2F6FB3', x: [232, 232, 470], dy: [8, 8, 0], knipper: 'l' },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [10, 140, 390], dy: [8, 8, 8], wacht: 2.4 }] },
    goed: 'B', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De bus blijft nog lang staan'], ['B', 'De bus rijdt weg van de halte']],
    intro: ['Je fietst achter een bus', 'De bus staat bij de halte. Kijk naar het knipperlicht.'],
    antwoord: 'De bus rijdt weg van de halte', regel: ['Laat de bus voorgaan.', 'Binnen de bebouwde kom laat je een lijnbus voorgaan die van de halte wegrijdt.'],
    na: [
      { t: 'mk', v: 'Een lijnbus wil wegrijden van de halte. Wat doe jij?', o: ['Je laat de bus voorgaan', 'Je haalt de bus snel in', 'Je belt en rijdt door'], a: 0, u: 'Binnen de bebouwde kom laat je de bus voorgaan. Wacht even achter de bus.' },
      { t: 'wn', v: 'Achter een stilstaande bus zie je goed wat er voor de bus gebeurt.', a: false, u: 'Een bus is groot. Je ziet niet wat er voor de bus gebeurt.' },
      { t: 'in', v: 'Wat laat de bus zien als hij wil wegrijden?', sub: 'Typ één woord.', a: ['knipperlicht', 'het knipperlicht', 'knipperlichten', 'richtingaanwijzer', 'de richtingaanwijzer', 'knipperen'], getal: false, u: 'Het knipperlicht. Zo zegt de chauffeur: ik ga rijden.' },
    ],
  },
  'gevaar-zebrapad': {
    bron: 'RVV 1990 art. 49 lid 2 (nagekeken 24-12-2026)', ld: '1L3', les: 'Zebrapad', groep: 'Groep 3 – 4', titel: 'Stopt de auto?', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { zebra: 200 }, gevaarPlek: [150, 104], gevaarWeg: 0.45, gevaarWacht: 2, duur: 3.0, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [200, 200, 200], dy: [0, 0, -100], wacht: 2.6 },
      { soort: 'auto', baan: 'rechts', kleur: '#2F6FB3', x: [-160, 120, 520] }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Wachten en kijken'], ['B', 'Meteen oversteken']],
    intro: ['Je wilt oversteken bij het zebrapad', 'Er komt een auto aan.'],
    antwoord: 'Wachten en kijken', regel: ['Een auto moet jou voor laten gaan. Deze doet het niet.', 'Kijk dus of de auto echt stopt.'],
    na: [
      { t: 'wn', v: 'Bij een zebrapad stopt elke auto.', a: false, u: 'Een auto moet jou voor laten gaan. Maar niet elke auto doet het. Kijk dus goed.' },
      { t: 'mk', v: 'De auto stopt niet. Wat doe je?', o: ['Je wacht op de stoep', 'Je rent snel over', 'Je zwaait en loopt'], a: 0, u: 'Je wacht. Pas als het veilig is, steek je over.' },
      { t: 'in', v: 'De auto is weg. Wat doe je eerst?', sub: 'Typ één woord.', a: ['kijken', 'goed kijken', 'kijk', 'opnieuw kijken', 'nog een keer kijken', 'links en rechts kijken'], getal: false, u: 'Eerst nog een keer kijken. Is het veilig? Dan steek je over.' },
    ],
  },
  'gevaar-hond': {
    ld: '4F1', les: 'Je nieuwe schoolroute', groep: 'Groep 8', titel: 'Een losse hond', ondertitel: 'Wat kan er gebeuren?',
    gevaar: { weg: { fietspad: true }, gevaarPlek: [200, 148], gevaarWacht: 2, duur: 3.2, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'voetganger', baan: 'stoep', kleur: '#6544B8', richting: 'w', x: [380, 350, 340] },
      { soort: 'hond', baan: 'stoep', richting: 'w', kleur: '#F2D9A2', x: [340, 236, 200], dy: [4, -8, -22] },   // lichte hond: valt op tegen het rode fietspad
      { soort: 'fiets', baan: 'fietspad', jij: true, kleur: '#C8651A', x: [0, 120, 150] }] },
    goed: 'B', vraag: 'Wat kan er nu gebeuren?', opties: [['A', 'Niets, een hond blijft altijd op de stoep'], ['B', 'De hond rent het fietspad op']],
    intro: ['Je fietst naar school', 'Naast het fietspad loopt een hond zonder lijn.'],
    antwoord: 'De hond rent het fietspad op', regel: ['Zie je een los dier? Rem af.', 'Een hond of een kind kan zomaar de weg op komen.'],
    na: [
      { t: 'mk', v: 'Je ziet een kind met een bal op de stoep. Wat doe je?', o: ['Afremmen en goed opletten', 'Harder fietsen om voorbij te zijn', 'Hard bellen en doorrijden'], a: 0, u: 'Een kind kan zomaar achter de bal aan rennen. Rem af en let goed op.' },
      { t: 'wn', v: 'Een hond zonder lijn blijft altijd bij zijn baasje.', a: false, u: 'Een losse hond kan zomaar wegrennen, ook de weg op.' },
      { t: 'in', v: 'Je ziet gevaar. Waar leg je je vingers alvast op?', sub: 'Typ één woord.', a: ['rem', 'remmen', 'de rem', 'de remmen', 'op de rem', 'op de remmen', 'handrem', 'remhendel', 'remhendels'], getal: false, u: 'Op de remmen. Dan kun je meteen stoppen.' },
    ],
  },
  'gevaar-inhalen': {
    bron: 'RVV 1990 art. 3 en 11 (nagekeken 24-12-2026)', ld: '3F1', les: 'Inhalen', groep: 'Groep 7', titel: 'Inhalen', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: {}, gevaarPlek: [290, 60], gevaarWeg: 0.6, gevaarWacht: 2, duur: 3.2, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'fiets', baan: 'rechts', kleur: '#6544B8', x: [150, 236, 244], dy: [8, 8, 8] },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [20, 196, 222, 278, 300], dy: [8, 8, -26, -26, 8], wacht: 2.4 },
      { soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', x: [520, 320, -80] }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Wachten tot de auto voorbij is'], ['B', 'Nu meteen inhalen']],
    intro: ['Je wilt een fietser inhalen', 'Er komt een auto van voren.'],
    antwoord: 'Wachten tot de auto voorbij is', regel: ['Haal alleen in als het veilig is.', 'Komt er iets van voren? Is er ruimte? Kijk ook achterom.'],
    na: [
      { t: 'mk', v: 'Wanneer haal je een fietser in?', o: ['Als er genoeg ruimte is', 'Als je haast hebt', 'Als er een auto van voren komt'], a: 0, u: 'Alleen als er ruimte is en er niets van voren of van achteren komt.' },
      { t: 'wn', v: 'Voor je inhaalt, kijk je even achterom.', a: true, u: 'Zo zie je of er iemand achter je zit die al aan het inhalen is.' },
      { t: 'in', v: 'Je hebt de fietser ingehaald. Naar welke kant ga je dan weer?', sub: 'Typ één woord.', a: ['rechts', 'naar rechts', 'rechterkant', 'de rechterkant', 'terug naar rechts'], getal: false, u: 'Naar rechts. Je fietst altijd zo veel mogelijk rechts.' },
    ],
  },
  'gevaar-donker': {
    bron: 'RVV 1990 art. 35 (nagekeken 24-12-2026)', ld: '4F2', les: 'Donker, regen en gladheid', groep: 'Groep 8', titel: 'Fietsen in het donker', ondertitel: 'Waar zit het gevaar?',
    gevaar: { weg: { nacht: true }, gevaarPlek: [230, 58], gevaarOnder: true, gevaarWeg: 0.5, gevaarWacht: 2, duur: 3.2, wie: [   // B rijdt op de rijbaan, niet op de stoep; teken 2 s in beeld voor iedereen rijdt (kwaliteitscontrole 2-1)
      { l: 'B', soort: 'fiets', baan: 'links', richting: 'w', kleur: '#4A5262', x: [430, 230, 60], dy: [-5, -5, -5] },
      { l: 'A', soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', licht: true, x: [560, 316, -80], dy: [8, 8, 8], wacht: 0.4 },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', licht: true, x: [20, 120, 290], dy: [8, 8, 8] }] },
    goed: 'B', vraag: 'Waar zit het gevaar?', opties: [['A', 'Auto A met licht'], ['B', 'Fietser B zonder licht']],
    intro: ['Het is donker. Jij fietst met licht', 'Van voren komen een fietser en een auto.'],
    antwoord: 'Fietser B zonder licht', regel: ['Zet in het donker altijd je licht aan.', 'Een fietser zonder licht zie je pas heel laat.'],
    na: [
      { t: 'mk', v: 'Waarom zie je een fietser zonder licht in het donker zo laat?', o: ['Hij valt weg in het donker', 'Hij fietst altijd te hard', 'Hij fietst op de stoep'], a: 0, u: 'Zonder licht valt een fietser weg tegen de donkere weg. Je ziet hem pas als hij dichtbij is.' },
      { t: 'wn', v: 'Met lichte of reflecterende kleren word je in het donker beter gezien.', a: true, u: 'Licht en reflecterend valt op in het licht van een auto.' },
      { t: 'in', v: 'Welke kleur heeft het achterlicht van een fiets?', sub: 'Typ één woord.', a: ['rood', 'rode', 'rood licht'], getal: false, u: 'Rood. Zo zien anderen je van achteren.' },
    ],
  },
  'gevaar-uitstappen': {
    ld: '1S2', les: 'Meerijden in de auto en de bus', groep: 'Groep 3 – 4', titel: 'Uit de bus', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { bushalte: 300 }, gevaarPlek: [306, 66], gevaarWeg: 0.6, duur: 3.0, wie: [
      { soort: 'bus', baan: 'rechts', kleur: '#2F6FB3', x: [236, 236, 236, 520], dy: [8, 8, 8, 8], wacht: 1.4 },
      { soort: 'auto', baan: 'rechts', kleur: '#6544B8', x: [-140, 100, 180, 330, 560], dy: [8, 8, -36, -36, 8] },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [250, 304, 304], dy: [0, 0, -150], wacht: 3.6 }] },
    goed: 'B', vraag: 'Wat doe je nu?', opties: [['A', 'Voor de bus langs oversteken'], ['B', 'Wachten tot de bus weg is']],
    intro: ['Je stapt uit de bus', 'Je wilt de straat oversteken.'],
    antwoord: 'Wachten tot de bus weg is', regel: ['Steek nooit voor of achter een bus over.', 'Wacht tot de bus weg is. Dan zie je de hele straat.'],
    na: [
      { t: 'wn', v: 'Naast een bus zie je de auto\'s goed.', a: false, u: 'Nee. De bus staat in de weg. Je ziet de auto niet.' },
      { t: 'mk', v: 'Waar wacht je tot de bus weg is?', o: ['Op de stoep', 'Voor de bus', 'Op de straat'], a: 0, u: 'Op de stoep. Daar ben je veilig.' },
      { t: 'in', v: 'Waar steek je het veiligst over?', sub: 'Typ één woord.', a: ['zebrapad', 'het zebrapad', 'bij het zebrapad', 'een zebrapad', 'oversteekplaats', 'zebra', 'zebra pad', 'stoplicht', 'verkeerslicht', 'voetgangerslicht', 'bij het stoplicht', 'bij het verkeerslicht'], getal: false, u: 'Bij een zebrapad of een stoplicht. Daar moeten auto\'s voor je stoppen.' },
    ],
  },
  'gevaar-telefoon': {
    bron: 'RVV 1990 art. 15 lid 1 en art. 61a (nagekeken 24-12-2026)', ld: '4S1', les: 'Afleiding onderweg', groep: 'Groep 8', titel: 'Telefoon op de fiets', ondertitel: 'Wie is in gevaar?',
    gevaar: { weg: { fietspad: true, zijweg: [{ x: 260 }] }, gevaarPlek: [260, 149], duur: 3.2, wie: [
      { soort: 'auto', baan: 'stoep', richting: 'n', kleur: '#2F6FB3', x: [260, 260, 260], dy: [52, 22, -8], knipper: 'l' },
      { l: 'A', soort: 'fiets', baan: 'fietspad', kleur: '#6544B8', telefoon: true, x: [60, 206, 232] },
      { l: 'B', soort: 'fiets', baan: 'fietspad', kleur: '#127F76', x: [0, 120, 190] }] },
    goed: 'A', vraag: 'Wie is in gevaar?', opties: [['A', 'Fietser A met telefoon'], ['B', 'Fietser B zonder telefoon']],
    intro: ['Twee fietsers rijden naar een zijweg', 'Uit de zijweg komt een auto.'],
    antwoord: 'Fietser A met telefoon', regel: ['De auto komt van rechts. Hij mag eerst.', 'A kijkt op zijn scherm en ziet hem te laat. Telefoon weg op de fiets.'],
    na: [
      { t: 'wn', v: 'Op de fiets mag je je telefoon vasthouden als je muziek luistert.', a: false, u: 'Een telefoon vasthouden op de fiets is verboden. Ook voor muziek.' },
      { t: 'mk', v: 'Je krijgt een bericht terwijl je fietst. Wat doe je?', o: ['Je stopt eerst op een veilige plek', 'Je leest het snel onder het fietsen', 'Je typt met één hand terug'], a: 0, u: 'Eerst stoppen op een veilige plek. Pas dan pak je je telefoon.' },
      { t: 'in', v: 'Waar kijkt een fietser met telefoon vaak naar in plaats van naar de weg?', sub: 'Typ één woord.', a: ['scherm', 'het scherm', 'telefoon', 'zijn telefoon', 'de telefoon', 'mobiel'], getal: false, u: 'Naar het scherm. Dan zie je gevaar te laat.' },
    ],
  },
  // ---------- Voorspellen voor groep 3-4 (advies 16, 25-12): het filmpje stopt en vraagt "Wat gebeurt er nu?". Het kind voorspelt
  // uit wat het ziet (de auto rijdt al achteruit, het knipperlicht, de geparkeerde auto's). proef: 'voorspel' = eerst bij de
  // helft van de leerdoelen van elk kind (meting in motor.js).
  'gevaar-achteruit': {
    proef: 'voorspel', ld: '1L1', les: 'Stoep en straat', groep: 'Groep 3 – 4', titel: 'Een auto rijdt achteruit', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { zijweg: [{ x: 236, uitrit: true }] }, gevaarPlek: [236, 136], duur: 3.4, wie: [
      { soort: 'auto', baan: 'stoep', richting: 's', kleur: '#2F6FB3', x: [236, 236, 236], dy: [44, 30, -54] },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'o', x: [70, 178, 178, 330], wacht: 2.2 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt over de stoep'], ['B', 'De auto blijft stilstaan']],
    intro: ['Je loopt op de stoep', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'De auto rijdt over de stoep', regel: ['Blijf staan bij een uitrit.', 'De bestuurder ziet jou slecht. Wacht tot de auto weg is.'],
    na: [
      { t: 'wn', v: 'Achteruit ziet een bestuurder kinderen goed.', a: false, u: 'Nee. Achteruit zie je weinig. En een kind is klein.' },
      { t: 'mk', v: 'De auto rijdt achteruit. Wat doe jij?', o: ['Ik blijf staan', 'Ik loop er snel langs', 'Ik ren achter de auto'], a: 0, u: 'Blijf staan. Loop pas als de auto weg is.' },
      { t: 'in', v: 'Wat doe je altijd bij een uitrit?', sub: 'Typ één woord.', a: ['kijken', 'goed kijken', 'opletten', 'uitkijken', 'oppassen', 'kijk', 'ik kijk', 'stoppen', 'stop', 'blijven staan', 'blijf staan', 'staan', 'stilstaan', 'stil staan', 'wachten', 'wacht'], getal: false, u: 'Kijken en blijven staan. Komt er een auto? Dan wacht je.' },
    ],
  },
  'gevaar-knipper': {
    proef: 'voorspel', ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4', titel: 'De auto knippert', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { zijweg: [{ x: 250 }] }, gevaarPlek: [250, 132], duur: 3.4, wie: [
      { soort: 'auto', baan: 'rechts', richting: 'o', richtingNa: 's', draai: 0.5, kleur: '#2F6FB3', x: [-120, 150, 250, 250], dy: [0, 0, 0, 96], knipper: 'r' },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'o', x: [80, 206, 206, 330], wacht: 2.4 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt jouw straat in'], ['B', 'De auto rijdt rechtdoor']],
    intro: ['Je wilt een straat oversteken', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'De auto rijdt jouw straat in', regel: ['Het knipperlicht zegt: ik ga afslaan.', 'Wacht tot de auto de straat in is.'],
    na: [
      { t: 'mk', v: 'Wat zegt het knipperlicht van een auto?', o: ['Ik ga afslaan', 'Ik ga stoppen', 'Ik ga harder rijden'], a: 0, u: 'Het knipperlicht zegt: ik ga die kant op.' },
      { t: 'wn', v: 'Een auto met knipperlicht rijdt altijd rechtdoor.', a: false, u: 'Nee. Met knipperlicht gaat de auto afslaan.' },
      { t: 'in', v: 'De auto knippert naar jouw straat. Wat doe je?', sub: 'Typ één woord.', a: ['wachten', 'ik wacht', 'wacht', 'stoppen', 'blijven staan', 'stilstaan', 'stil staan'], getal: false, u: 'Wachten. Steek pas over als de auto weg is.' },
    ],
  },
  'gevaar-geparkeerd': {
    proef: 'voorspel', ld: '1S1', les: 'Zien en gezien worden', groep: 'Groep 3 – 4', titel: 'Tussen geparkeerde auto\'s', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { parkeren: true }, gevaarPlek: [200, 106], duur: 3.2, wie: [
      { soort: 'auto', baan: 'parkeer', x: [148, 148, 148], kleur: '#6544B8' },
      { soort: 'auto', baan: 'parkeer', x: [252, 252, 252], kleur: '#127F76' },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [200, 200, 200], dy: [0, -26, -26], wacht: 3.4 },
      { soort: 'auto', baan: 'rechts', richting: 'o', kleur: '#2F6FB3', x: [-150, 96, 520] }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt gewoon door'], ['B', 'De auto stopt voor jou']],
    intro: ['Je wilt oversteken', 'Je staat tussen geparkeerde auto\'s.'],
    antwoord: 'De auto rijdt gewoon door', regel: ['Hier ziet de bestuurder jou niet.', 'Zoek een plek waar je goed kunt kijken.'],
    na: [
      { t: 'wn', v: 'Tussen geparkeerde auto\'s steek je goed over.', a: false, u: 'Nee. Daar zie jij de auto\'s niet. En zij zien jou niet.' },
      { t: 'mk', v: 'Waar steek je het best over?', o: ['Waar je ver kunt kijken', 'Tussen twee auto\'s', 'Vlak achter een bus'], a: 0, u: 'Kies een plek waar je ver kunt kijken.' },
      { t: 'in', v: 'De auto ziet jou niet. Wat doe je?', sub: 'Typ één woord.', a: ['wachten', 'ik wacht', 'wacht', 'stoppen', 'blijven staan', 'stilstaan', 'stil staan', 'teruglopen', 'terug'], getal: false, u: 'Wachten. Loop dan naar een plek met zicht.' },
    ],
  },
});
// Gevaarclips: de stem leest letterlijk voor wat er op het scherm staat (norm A8, keuring 16 V1).
for (const F of Object.values(FILMS)) if (F.gevaar) {
  const zin = t => /[.!?]$/.test(t) ? t : t + '.';
  F.zeg = { titel: [zin(F.titel), F.ondertitel], kijk: F.intro.map(zin), vraag: [F.vraag, F.opties.map(([l, t]) => l + ': ' + t.charAt(0).toLowerCase() + t.slice(1) + '.').join(' Of '), 'Denk even na.'],
    antwoord: [zin(F.antwoord), ...F.regel], eind: ZEG_EIND };
}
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
  const n = (F.volgorde || F.wie || []).length;
  T.antwoord = T.vraag + 4.6;
  T.rijden = Math.max(antwEind + 0.6, T.antwoord + 0.2 + (n - 1) * (F.wegTussen || 2.4) + 3.0 + 0.3);
  if (F.gevaar) { const w = Math.max(0, ...F.gevaar.wie.map(x => x.wacht || 0)); T.rijden = Math.max(antwEind + 0.6, T.vraag + 0.4 + w + (F.gevaar.gevaarWacht || 0) + (F.gevaar.duur || 3.2) + 0.8); }   // gevaar zien: wacht tot iedereen klaar is
  T.eind = Math.max(T.rijden + 3.9, rij(zeg.eind, T.rijden + 0.4) + 1.3);
  for (const k in T) T[k] = +T[k].toFixed(2);
  // app: stop na de vraag, ga na het antwoord verder vlak voor het antwoorddeel, stop voor de eindkaart
  return { T, stem, stop: +(vraagEind + 0.3).toFixed(2), door: +(T.vraag - 0.3).toFixed(2), tot: T.rijden };
}
if (typeof module !== 'undefined') module.exports = { FILMS, filmTijdlijn };

// Aoede-opnames (stemserver Op Niveau): tekst -> bestand + duur in seconden
const STEMDUUR = {
 "Naast het fietspad loopt een hond zonder lijn.": {
  "bestand": "z247.mp3",
  "duur": 2.81
 },
 "Een auto moet jou voor laten gaan. Deze doet het niet.": {
  "bestand": "z246.mp3",
  "duur": 3.94
 },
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
 },
 "Let op de fietser.": {
  "bestand": "z100.mp3",
  "duur": 1.7
 },
 "Hier is geen zebrapad. Fietser A komt eraan.": {
  "bestand": "z101.mp3",
  "duur": 4.06
 },
 "A: de fietser. Of B: het kind?": {
  "bestand": "z102.mp3",
  "duur": 3.05
 },
 "Een fietser maakt bijna geen geluid.": {
  "bestand": "z103.mp3",
  "duur": 2.5
 },
 "Kijk dus goed, en wacht tot de weg vrij is.": {
  "bestand": "z104.mp3",
  "duur": 3.1
 },
 "Ziet de chauffeur je?": {
  "bestand": "z105.mp3",
  "duur": 1.54
 },
 "Vrachtwagen A komt eraan.": {
  "bestand": "z106.mp3",
  "duur": 2.02
 },
 "A: de vrachtwagen. Of B: het kind?": {
  "bestand": "z107.mp3",
  "duur": 4.18
 },
 "Maar een chauffeur zit hoog en ziet een kind niet goed.": {
  "bestand": "z108.mp3",
  "duur": 3.29
 },
 "Kijk hem aan, en loop pas als hij echt stilstaat.": {
  "bestand": "z109.mp3",
  "duur": 3.29
 },
 "Een vrachtwagen van rechts.": {
  "bestand": "z110.mp3",
  "duur": 1.97
 },
 "Fietser A en vrachtwagen B komen tegelijk aan.": {
  "bestand": "z111.mp3",
  "duur": 3.53
 },
 "A: de fietser. Of B: de vrachtwagen?": {
  "bestand": "z112.mp3",
  "duur": 4.73
 },
 "De vrachtwagen gaat eerst.": {
  "bestand": "z113.mp3",
  "duur": 2.06
 },
 "Hij komt van rechts, en rechts gaat voor.": {
  "bestand": "z114.mp3",
  "duur": 2.33
 },
 "Wacht met ruim afstand. Een vrachtwagen is lang.": {
  "bestand": "z115.mp3",
  "duur": 4.1
 },
 "Linksaf op de voorrangsweg.": {
  "bestand": "z116.mp3",
  "duur": 2.14
 },
 "Auto A gaat linksaf.": {
  "bestand": "z117.mp3",
  "duur": 2.38
 },
 "Fietser B komt van rechts.": {
  "bestand": "z118.mp3",
  "duur": 2.14
 },
 "Voor fietser B liggen haaientanden.": {
  "bestand": "z119.mp3",
  "duur": 2.3
 },
 "Dan wacht hij, ook als de auto afslaat.": {
  "bestand": "z120.mp3",
  "duur": 2.98
 },
 "Je bal rolt de straat op.": {
  "bestand": "z121.mp3",
  "duur": 2.18
 },
 "Er komt een auto aan.": {
  "bestand": "z122.mp3",
  "duur": 1.82
 },
 "Jij fietst op het fietspad.": {
  "bestand": "z123.mp3",
  "duur": 2.45
 },
 "De bus staat bij de halte.": {
  "bestand": "z124.mp3",
  "duur": 2.21
 },
 "Je wilt oversteken bij het zebrapad.": {
  "bestand": "z125.mp3",
  "duur": 2.54
 },
 "Je wilt een fietser inhalen.": {
  "bestand": "z126.mp3",
  "duur": 1.9
 },
 "Je stapt uit de bus.": {
  "bestand": "z127.mp3",
  "duur": 1.7
 },
 "Wachten tot de bus weg is.": {
  "bestand": "z128.mp3",
  "duur": 2.5
 },
 "Pas op: een portier.": {
  "bestand": "z129.mp3",
  "duur": 2.26
 },
 "Wat doe je nu?": {
  "bestand": "z130.mp3",
  "duur": 1.46
 },
 "Je fietst langs geparkeerde auto's.": {
  "bestand": "z131.mp3",
  "duur": 2.54
 },
 "Kijk goed naar de blauwe auto.": {
  "bestand": "z132.mp3",
  "duur": 2.09
 },
 "Het portier gaat open. Wat doe je nu?": {
  "bestand": "z133.mp3",
  "duur": 3.1
 },
 "A: remmen en ruim om de deur heen. Of B: snel erlangs.": {
  "bestand": "z134.mp3",
  "duur": 5.14
 },
 "Remmen en ruim om de deur heen.": {
  "bestand": "z135.mp3",
  "duur": 2.3
 },
 "Snel erlangs is gevaarlijk. Het portier kan helemaal opengaan.": {
  "bestand": "z136.mp3",
  "duur": 4.58
 },
 "Je bal rolt weg.": {
  "bestand": "z137.mp3",
  "duur": 1.54
 },
 "A: op de stoep blijven. Of B: snel de bal pakken.": {
  "bestand": "z138.mp3",
  "duur": 4.54
 },
 "Op de stoep blijven.": {
  "bestand": "z139.mp3",
  "duur": 1.54
 },
 "Een auto kan niet meteen stoppen.": {
  "bestand": "z140.mp3",
  "duur": 2.14
 },
 "Pak de bal als de auto weg is.": {
  "bestand": "z141.mp3",
  "duur": 2.42
 },
 "Een auto uit de uitrit.": {
  "bestand": "z142.mp3",
  "duur": 1.85
 },
 "Wat gebeurt er nu?": {
  "bestand": "z143.mp3",
  "duur": 1.54
 },
 "Een auto rijdt achteruit een uitrit uit.": {
  "bestand": "z144.mp3",
  "duur": 2.81
 },
 "A: de auto rijdt het fietspad op. Of B: de auto blijft staan.": {
  "bestand": "z145.mp3",
  "duur": 5.14
 },
 "De auto rijdt achteruit het fietspad op.": {
  "bestand": "z146.mp3",
  "duur": 2.62
 },
 "De bestuurder ziet je niet goed.": {
  "bestand": "z147.mp3",
  "duur": 2.38
 },
 "Rem af en laat hem gaan.": {
  "bestand": "z148.mp3",
  "duur": 2.33
 },
 "De bus bij de halte.": {
  "bestand": "z149.mp3",
  "duur": 2.09
 },
 "Je fietst achter een bus.": {
  "bestand": "z150.mp3",
  "duur": 1.78
 },
 "Kijk naar het knipperlicht. Wat gebeurt er nu?": {
  "bestand": "z151.mp3",
  "duur": 3.86
 },
 "A: de bus rijdt weg. Of B: de bus blijft staan.": {
  "bestand": "z152.mp3",
  "duur": 4.94
 },
 "De bus rijdt weg van de halte.": {
  "bestand": "z153.mp3",
  "duur": 2.06
 },
 "Het knipperlicht zegt: ik ga rijden.": {
  "bestand": "z154.mp3",
  "duur": 2.57
 },
 "Laat de bus voorgaan.": {
  "bestand": "z155.mp3",
  "duur": 1.82
 },
 "Stopt de auto?": {
  "bestand": "z156.mp3",
  "duur": 1.78
 },
 "A: wachten en kijken. Of B: meteen oversteken.": {
  "bestand": "z157.mp3",
  "duur": 5.38
 },
 "Wachten en kijken.": {
  "bestand": "z158.mp3",
  "duur": 2.06
 },
 "Deze auto stopt niet!": {
  "bestand": "z159.mp3",
  "duur": 1.85
 },
 "Steek pas over als het veilig is.": {
  "bestand": "z160.mp3",
  "duur": 2.5
 },
 "Een losse hond.": {
  "bestand": "z161.mp3",
  "duur": 1.37
 },
 "Je fietst naar school.": {
  "bestand": "z162.mp3",
  "duur": 1.9
 },
 "Op de stoep loopt een hond zonder lijn.": {
  "bestand": "z163.mp3",
  "duur": 3.02
 },
 "A: de hond rent het fietspad op. Of B: de hond blijft op de stoep.": {
  "bestand": "z164.mp3",
  "duur": 5.9
 },
 "De hond rent het fietspad op.": {
  "bestand": "z165.mp3",
  "duur": 2.74
 },
 "Een los dier doet wat het wil.": {
  "bestand": "z166.mp3",
  "duur": 2.14
 },
 "Rem af en wees klaar om te stoppen.": {
  "bestand": "z167.mp3",
  "duur": 2.5
 },
 "Inhalen.": {
  "bestand": "z168.mp3",
  "duur": 0.82
 },
 "Er komt een auto van voren.": {
  "bestand": "z169.mp3",
  "duur": 2.14
 },
 "A: wachten tot de auto voorbij is. Of B: nu snel inhalen.": {
  "bestand": "z170.mp3",
  "duur": 5.02
 },
 "Wachten tot de auto voorbij is.": {
  "bestand": "z171.mp3",
  "duur": 2.21
 },
 "Pas daarna is er ruimte.": {
  "bestand": "z172.mp3",
  "duur": 2.57
 },
 "Kijk ook even achterom.": {
  "bestand": "z173.mp3",
  "duur": 2.14
 },
 "Fietsen in het donker.": {
  "bestand": "z174.mp3",
  "duur": 1.58
 },
 "Waar zit het gevaar?": {
  "bestand": "z175.mp3",
  "duur": 1.66
 },
 "Het is donker. Jij fietst met licht.": {
  "bestand": "z176.mp3",
  "duur": 3.1
 },
 "Van voren komen een fietser en een auto.": {
  "bestand": "z177.mp3",
  "duur": 3.17
 },
 "A: de fietser zonder licht. Of B: de auto met licht.": {
  "bestand": "z178.mp3",
  "duur": 5.78
 },
 "Fietser A zonder licht.": {
  "bestand": "z179.mp3",
  "duur": 1.66
 },
 "De auto ziet hem pas heel laat.": {
  "bestand": "z180.mp3",
  "duur": 2.38
 },
 "En jij ook.": {
  "bestand": "z181.mp3",
  "duur": 1.01
 },
 "Uit de bus.": {
  "bestand": "z182.mp3",
  "duur": 1.3
 },
 "Je wilt de straat oversteken.": {
  "bestand": "z183.mp3",
  "duur": 2.26
 },
 "A: wachten tot de bus weg is. Of B: voor de bus langs oversteken.": {
  "bestand": "z184.mp3",
  "duur": 5.66
 },
 "Die zie je niet achter de bus.": {
  "bestand": "z185.mp3",
  "duur": 2.14
 },
 "Telefoon op de fiets.": {
  "bestand": "z186.mp3",
  "duur": 1.9
 },
 "Wie is in gevaar?": {
  "bestand": "z187.mp3",
  "duur": 1.61
 },
 "Twee fietsers rijden naar een zijweg.": {
  "bestand": "z188.mp3",
  "duur": 2.54
 },
 "Uit de zijweg komt een auto.": {
  "bestand": "z189.mp3",
  "duur": 2.3
 },
 "A: de fietser met telefoon. Of B: de fietser zonder telefoon.": {
  "bestand": "z190.mp3",
  "duur": 5.21
 },
 "Fietser A met telefoon.": {
  "bestand": "z191.mp3",
  "duur": 2.21
 },
 "Hij kijkt op zijn scherm.": {
  "bestand": "z192.mp3",
  "duur": 1.73
 },
 "De auto ziet hij te laat.": {
  "bestand": "z193.mp3",
  "duur": 1.85
 },
 "A: remmen en ruim om de deur heen. Of B: gewoon doorfietsen langs de deur.": {
  "bestand": "z194.mp3",
  "duur": 6.46
 },
 "Houd afstand van geparkeerde auto's.": {
  "bestand": "z195.mp3",
  "duur": 2.57
 },
 "Een portier kan zomaar opengaan. Fiets niet vlak langs de auto's.": {
  "bestand": "z196.mp3",
  "duur": 4.58
 },
 "A: de bal pakken. Of B: op de stoep blijven.": {
  "bestand": "z197.mp3",
  "duur": 5.5
 },
 "Eerst kijken, dan de bal.": {
  "bestand": "z198.mp3",
  "duur": 2.45
 },
 "Wacht tot de auto weg is.": {
  "bestand": "z199.mp3",
  "duur": 2.42
 },
 "A: de auto rijdt achteruit het fietspad op. Of B: de auto blijft staan tot jij voorbij bent.": {
  "bestand": "z200.mp3",
  "duur": 6.34
 },
 "Rem af bij een uitrit.": {
  "bestand": "z201.mp3",
  "duur": 1.7
 },
 "Wie uit een uitrit komt, moet voorrang geven aan jou. Toch ziet een bestuurder die achteruitrijdt je slecht.": {
  "bestand": "z202.mp3",
  "duur": 6.62
 },
 "De bus staat bij de halte. Kijk naar het knipperlicht.": {
  "bestand": "z203.mp3",
  "duur": 3.89
 },
 "A: de bus blijft nog lang staan. Of B: de bus rijdt weg van de halte.": {
  "bestand": "z204.mp3",
  "duur": 5.42
 },
 "Binnen de bebouwde kom laat je een lijnbus voorgaan die van de halte wegrijdt.": {
  "bestand": "z205.mp3",
  "duur": 4.54
 },
 "Een auto moet stoppen. Deze doet het niet.": {
  "bestand": "z206.mp3",
  "duur": 2.81
 },
 "Kijk dus of de auto echt stopt.": {
  "bestand": "z207.mp3",
  "duur": 2.21
 },
 "Wat kan er gebeuren?": {
  "bestand": "z208.mp3",
  "duur": 1.61
 },
 "Wat kan er nu gebeuren?": {
  "bestand": "z209.mp3",
  "duur": 1.82
 },
 "A: de hond blijft gewoon op de stoep. Of B: de hond rent het fietspad op.": {
  "bestand": "z210.mp3",
  "duur": 5.74
 },
 "Zie je een los dier? Rem af.": {
  "bestand": "z211.mp3",
  "duur": 2.57
 },
 "Een hond of een kind kan zomaar de weg op komen.": {
  "bestand": "z212.mp3",
  "duur": 3.05
 },
 "A: wachten tot de auto voorbij is. Of B: nu meteen inhalen.": {
  "bestand": "z213.mp3",
  "duur": 5.09
 },
 "Haal alleen in als het veilig is.": {
  "bestand": "z214.mp3",
  "duur": 2.5
 },
 "Komt er iets van voren? Is er ruimte? Kijk ook achterom.": {
  "bestand": "z215.mp3",
  "duur": 4.94
 },
 "A: auto A met licht. Of B: fietser B zonder licht.": {
  "bestand": "z216.mp3",
  "duur": 5.02
 },
 "Fietser B zonder licht.": {
  "bestand": "z217.mp3",
  "duur": 1.7
 },
 "Zet in het donker altijd je licht aan.": {
  "bestand": "z218.mp3",
  "duur": 2.9
 },
 "Een fietser zonder licht zie je pas heel laat.": {
  "bestand": "z219.mp3",
  "duur": 3.1
 },
 "A: voor de bus langs oversteken. Of B: wachten tot de bus weg is.": {
  "bestand": "z220.mp3",
  "duur": 5.57
 },
 "Steek nooit voor of achter een bus over.": {
  "bestand": "z221.mp3",
  "duur": 2.66
 },
 "Wacht tot de bus weg is. Dan zie je de hele straat.": {
  "bestand": "z222.mp3",
  "duur": 3.41
 },
 "A: fietser A met telefoon. Of B: fietser B zonder telefoon.": {
  "bestand": "z223.mp3",
  "duur": 5.66
 },
 "De auto komt van rechts. Hij mag eerst.": {
  "bestand": "z224.mp3",
  "duur": 3.89
 },
 "A kijkt op zijn scherm en ziet hem te laat. Telefoon weg op de fiets.": {
  "bestand": "z225.mp3",
  "duur": 4.9
 },
 "A: niets, een hond blijft altijd op de stoep. Of B: de hond rent het fietspad op.": {
  "bestand": "z226.mp3",
  "duur": 7.18
 },
 "Een auto rijdt achteruit.": {
  "bestand": "z227.mp3",
  "duur": 2.5
 },
 "Je loopt op de stoep.": {
  "bestand": "z228.mp3",
  "duur": 1.9
 },
 "A: de auto rijdt over de stoep. Of B: de auto blijft stilstaan.": {
  "bestand": "z229.mp3",
  "duur": 5.18
 },
 "De auto rijdt over de stoep.": {
  "bestand": "z230.mp3",
  "duur": 2.18
 },
 "Blijf staan bij een uitrit.": {
  "bestand": "z231.mp3",
  "duur": 1.85
 },
 "De bestuurder ziet jou slecht. Wacht tot de auto weg is.": {
  "bestand": "z232.mp3",
  "duur": 3.94
 },
 "De auto knippert.": {
  "bestand": "z233.mp3",
  "duur": 1.94
 },
 "Je wilt een straat oversteken.": {
  "bestand": "z234.mp3",
  "duur": 2.33
 },
 "A: de auto rijdt jouw straat in. Of B: de auto rijdt rechtdoor.": {
  "bestand": "z235.mp3",
  "duur": 5.42
 },
 "De auto rijdt jouw straat in.": {
  "bestand": "z236.mp3",
  "duur": 2.21
 },
 "Het knipperlicht zegt: ik ga afslaan.": {
  "bestand": "z237.mp3",
  "duur": 2.98
 },
 "Wacht tot de auto de straat in is.": {
  "bestand": "z238.mp3",
  "duur": 2.74
 },
 "Tussen geparkeerde auto's.": {
  "bestand": "z239.mp3",
  "duur": 2.14
 },
 "Je wilt oversteken.": {
  "bestand": "z240.mp3",
  "duur": 1.73
 },
 "Je staat tussen geparkeerde auto's.": {
  "bestand": "z241.mp3",
  "duur": 2.54
 },
 "A: de auto rijdt gewoon door. Of B: de auto stopt voor jou.": {
  "bestand": "z242.mp3",
  "duur": 5.86
 },
 "De auto rijdt gewoon door.": {
  "bestand": "z243.mp3",
  "duur": 1.97
 },
 "Hier ziet de bestuurder jou niet.": {
  "bestand": "z244.mp3",
  "duur": 2.57
 },
 "Zoek een plek waar je goed kunt kijken.": {
  "bestand": "z245.mp3",
  "duur": 2.38
 },
 "Gaat er een portier open? Kijk eerst achterom. Komt er iemand aan? Rem dan.": {
  "bestand": "z317.mp3",
  "duur": 5.38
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
  { id: '1L1', n: 1, d: 'L', naam: 'Stoep en straat', les: ['Lopen doe je op de stoep. De straat is voor auto\'s, fietsen en brommers.', 'Is er geen stoep? Loop dan aan de kant van de weg. Loop het liefst links. Dan zie je de auto\'s aankomen.', 'Speel liever niet op straat. Speel op het plein of in de speeltuin. Dat is veiliger. In een woonerf mag je op straat spelen.'] },
  { id: '1L2', n: 1, d: 'L', naam: 'Oversteken', les: ['Zoek een plek waar je goed kunt kijken. Dus niet tussen geparkeerde auto\'s. En niet vlak bij een bocht.', 'Stop bij de stoeprand. Kijk links, rechts en dan weer links. Luister ook goed.', 'Is de weg vrij? Steek dan recht over. Loop door, ren niet en blijf kijken.'] },
  { id: '1L3', n: 1, d: 'L', naam: 'Zebrapad en voetgangerslicht', les: ['Op een zebrapad moeten auto\'s en fietsers stoppen. Kijk wel eerst of ze echt stoppen.', 'Staat er een verkeerslicht voor voetgangers? Dan luister je naar het licht. Bij rood wacht je. Bij groen mag je oversteken.', 'Ook bij groen kijk je eerst goed. Een auto die afslaat, moet jou laten gaan. Let goed op of hij dat doet.'] },
  { id: '1S1', n: 1, d: 'S', naam: 'Zien en gezien worden', les: ['In het donker zien auto\'s jou slecht. Draag lichte kleren, een fel hesje en reflectoren.', 'Een hesje valt overdag goed op. Een lamp laat reflectoren oplichten in het donker.', 'Zelf kijken is net zo belangrijk. Kijk de bestuurder aan. Dan weet je of hij jou ziet.'] },
  { id: '1S2', n: 1, d: 'S', naam: 'Meerijden in de auto en de bus', les: ['Doe in de auto altijd je gordel om. Ook achterin en bij een kort ritje.', 'Ben je kleiner dan 1,35 meter? Dan zit je op een kinderzitje of zitverhoger.', 'Uitstappen doe je aan de stoepkant. Blijf in de bus zitten tot hij stilstaat. Of houd je goed vast.'] },
  { id: '1F1', n: 1, d: 'F', naam: 'Je fiets in orde', les: ['Een veilige fiets heeft een bel. Ook de remmen moeten goed zijn.', 'Voor zit een witte of gele lamp. Achter zit een rode lamp met rode reflector. In het donker moeten je lampen aan.', 'Op de trappers zitten gele of oranje reflectoren. In de wielen zitten ook reflectoren. Of je banden hebben een witte streep. Zo zien anderen je van opzij.'] },
  { id: '1B1', n: 1, d: 'B', naam: 'Je eerste borden', les: ['Rond met een rode rand: dat mag niet. Ronde blauwe borden zeggen wat wel moet.', 'Een driehoek met rode rand zegt: let op!', 'Een blauw vierkant bord wijst het zebrapad aan.'], borden: ['voetpad', 'fietspad', 'verboden-fietsers', 'verboden-voetgangers', 'oversteekplaats', 'let-op-kinderen', 'let-op-zebra', 'erf'] },

  // ---------- Niveau 2: groep 5 en 6 ----------
  { id: '2F1', n: 2, d: 'F', naam: 'Waar fiets je?', les: ['Is er een fietspad? Dan fiets je daar. Is er geen fietspad? Dan fiets je rechts op de rijbaan.', 'Een rode strook op de weg is een fietsstrook. Daar fiets je.', 'Je mag met twee naast elkaar fietsen. Maar je mag anderen niet hinderen. Met drie naast elkaar mag niet.', 'Op de stoep fietsen mag niet. De stoep is voor voetgangers.'] },
  { id: '2F2', n: 2, d: 'F', naam: 'Richting aangeven en afslaan', les: ['Ga je afslaan? Steek dan op tijd je hand uit naar die kant.', 'Kijk eerst achterom of er niemand aankomt. Pak dan je stuur weer met twee handen voordat je afslaat.', 'Linksaf is lastig. Kijk achterom en steek je linkerhand uit. Ga dan een stukje naar het midden van de weg. Laat tegemoetkomend verkeer dat rechtdoor gaat eerst gaan.'] },
  { id: '2B1', n: 2, d: 'B', naam: 'Borden: wat mag niet en wat moet?', les: ['Rond met een rode rand: dat mag niet (een verbodsbord). Een getal erin is de hoogste snelheid.', 'Rond en blauw: dat moet. Dat heet een gebodsbord, bijvoorbeeld voor een verplicht fietspad.', 'Rood met een witte streep: hier mag je niet in. Het is een eenrichtingsweg.'], borden: ['verboden-fietsers', 'verboden-brommers', 'verboden-vrachtauto', 'gesloten', 'inrijden-verboden', 'eenrichtingsweg', 'fietspad', 'fiets-bromfietspad', 'voetpad', 'rechtdoor', 'rechtsaf', 'max30', 'max50', 'parkeerverbod', 'parkeren'] },
  { id: '2B2', n: 2, d: 'B', naam: 'Verkeerslichten', les: ['Rood: stop voor de streep. Groen: je mag gaan, als het veilig is.', 'Oranje (geel): stop. Ben je al te dichtbij om veilig te stoppen? Ga dan door.', 'Knippert het oranje licht? Dan let je extra goed op. De gewone voorrangsregels gelden dan.', 'Is er een apart licht met een fiets erop? Dan is dat licht voor jou als fietser.'] },
  { id: '2V1', n: 2, d: 'V', naam: 'Rechts gaat voor', les: ['Een kruispunt zonder borden, haaientanden of lichten heet gelijkwaardig.', 'Daar gaat verkeer van rechts voor. Een fietser van rechts gaat dus ook voor een auto.', 'Komt er iemand van links? Dan mag jij eerst. Kijk wel of hij jou ook laat gaan.'], voorrang: { vormen: ['gelijk'], soorten: ['auto', 'fiets'], n: [2], aantal: 14 } },
  { id: '2V2', n: 2, d: 'V', naam: 'Haaientanden en voorrangsweg', les: ['Haaientanden zijn witte driehoekjes op de weg. De punten wijzen naar jou: jij moet voorrang verlenen.', 'Bij haaientanden staat vaak het bord met de omgekeerde driehoek.', 'De weg zonder haaientanden is de voorrangsweg. Wie daar rijdt, gaat voor. Ook als hij van links komt.'], borden: ['voorrang-geven', 'stop', 'voorrangsweg'], voorrang: { vormen: ['voorrang', 'voorrang-t'], soorten: ['auto', 'fiets'], n: [2], aantal: 14 } },
  { id: '2S1', n: 2, d: 'S', naam: 'Fietsen met de klas', les: ['Fiets je met een groep? Dan fiets je met twee naast elkaar, niet meer.', 'Houd afstand van de fiets voor je, zodat je kunt remmen.', 'De begeleider zegt wat de groep doet. Bij een kruispunt blijf je bij elkaar. Je let ook zelf op het verkeer.'] },

  // ---------- Niveau 3: groep 7 (verkeersexamen) ----------
  { id: '3B1', n: 3, d: 'B', naam: 'Alle borden voor het examen', les: ['Waarschuwingsborden zijn driehoekig met een rode rand. Ze vertellen wat er verderop komt, zoals een kruispunt of overstekende kinderen.', 'Het bord met de omgekeerde driehoek en het stopbord zeggen: voorrang verlenen. Bij het stopbord moet je ook echt stilstaan.', 'Blauwe rechthoekige borden geven informatie: een eenrichtingsweg, een woonerf, een doodlopende weg of een bushalte.'], borden: ['kruispunt', 'kruispunt-voorrangsweg', 'zijweg', 'voorrang-geven', 'stop', 'voorrangsweg', 'einde-voorrangsweg', 'rotonde', 'let-op-verkeerslichten', 'let-op-fietsers', 'let-op-tram', 'let-op-bocht', 'let-op-drempel', 'let-op-versmalling', 'inhaalverbod', 'stopverbod', 'erf', 'einde-erf', 'doodlopend', 'bushalte', 'onverplicht-fietspad', 'bebouwde-kom'] },
  { id: '3V1', n: 3, d: 'V', naam: 'Kruispunten met drie weggebruikers', les: ['Kijk eerst: is het een voorrangskruispunt (haaientanden) of een gelijkwaardig kruispunt?', 'Bij haaientanden: eerst het verkeer op de voorrangsweg, daarna de rest.', 'Op een gelijkwaardig kruispunt: verkeer van rechts gaat voor. Komen twee mensen recht tegenover elkaar? Dan gaat rechtdoor voor linksaf.', 'Een tram gaat bijna altijd voor.'], voorrang: { vormen: ['gelijk', 'gelijk', 'voorrang', 'tram'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen'], n: [3], aantal: 18 } },
  { id: '3V2', n: 3, d: 'V', naam: 'Rotonde, uitrit en bijzondere situaties', les: ['Op de meeste rotondes staan haaientanden. Dan gaat het verkeer op de rotonde voor. Zonder haaientanden geldt: rechts gaat voor.', 'Kom je uit een uitrit? Dat is een inrit over de stoep, van een huis, garage of parkeerplaats. Dan laat je iedereen voorgaan.', 'Een ambulance, brandweer of politie met blauw zwaailicht en sirene laat je altijd voorgaan.', 'Binnen de bebouwde kom geef je een bus ruimte die bij de halte wil wegrijden.'], voorrang: { vormen: ['rotonde', 'rotonde', 'rotonde-zonder', 'uitrit', 'onverhard'], soorten: ['auto', 'fiets', 'brommer'], n: [2], aantal: 16 } },
  { id: '3S1', n: 3, d: 'S', naam: 'De dode hoek', les: ['Een vrachtwagen of bus heeft plekken waar de chauffeur jou niet kan zien. Dat heet de dode hoek. De grootste is rechts naast en vlak voor de vrachtwagen.', 'Ga dus nooit rechts naast een vrachtwagen staan bij een kruispunt. Blijf erachter, met ruimte.', 'Kun jij de chauffeur niet zien in zijn spiegel? Dan ziet hij jou ook niet.'] },
  { id: '3S2', n: 3, d: 'S', naam: 'Wie bepaalt wat je doet?', les: ['Een verkeersregelaar of agent gaat altijd voor. Daarna komen de verkeerslichten, dan de borden en dan de gewone verkeersregels.', 'Steekt de verkeersregelaar een arm omhoog? Dan stopt iedereen, behalve wie al op het kruispunt rijdt.', 'Een verkeersbrigadier bij school helpt kinderen oversteken. Ook naar hem of haar luister je.'] },
  { id: '3F1', n: 3, d: 'F', naam: 'Inhalen en bijzondere bewegingen', les: ['Inhalen doe je links. Kijk eerst achterom, geef je richting aan en houd ruimte.', 'Haal niet in vlak voor een kruispunt of een oversteekplaats. Ook niet als je niet ver genoeg vooruit kunt kijken.', 'Ga je keren, achteruit, of wegrijden van de stoep of uit een uitrit? Dan laat je al het andere verkeer eerst gaan.'] },
  { id: '3L1', n: 3, d: 'L', naam: 'Voetganger en passagier', les: ['Ook als voetganger doe je mee aan het examen. Denk aan oversteken, zebrapad, voetgangerslicht en lopen waar geen stoep is.', 'Stap je uit de bus? Wacht tot de bus weg is voordat je oversteekt. Dan kun je de weg goed zien.', 'Zit je achterop de fiets? Houd je voeten weg van de spaken en zit stil.'] },

  // ---------- Niveau 4: groep 8 ----------
  { id: '4B1', n: 4, d: 'B', naam: 'Borden op je nieuwe route', les: ['Op weg naar je nieuwe school kom je veel borden tegen. Kijk wat ze voor jou als fietser betekenen.', 'Een rond blauw bord met een fiets zegt: hier moet je fietsen. Een rond bord met een rode rand zegt: dit mag niet.', 'Voorrangsborden en haaientanden zeggen wie er eerst mag. Kijk daar altijd naar bij een kruispunt.'], borden: ['fietspad', 'fiets-bromfietspad', 'onverplicht-fietspad', 'verboden-fietsers', 'inrijden-verboden', 'eenrichtingsweg', 'voorrang-geven', 'voorrangsweg', 'let-op-tram', 'let-op-fietsers', 'bushalte', 'erf'] },
  { id: '4F1', n: 4, d: 'F', naam: 'Je nieuwe schoolroute', les: ['De snelste route is niet altijd de veiligste. Kies liever fietspaden, rustige wegen en kruispunten met verkeerslichten.', 'Fiets de route samen met je ouder voordat school begint. Bekijk de lastige punten.', 'Ga op tijd weg. Wie haast heeft, neemt meer risico.'] },
  { id: '4F2', n: 4, d: 'F', naam: 'Donker, regen en gladheid', les: ['In het donker en bij slecht zicht (mist, regen) moeten je lampen aan. Ze mogen niet knipperen.', 'Een lamp mag ook aan je jas of tas. Hij moet dan goed te zien zijn en de goede kant op schijnen.', 'Bij regen of gladheid rem je eerder en rustiger, en houd je meer afstand. Let op natte bladeren, tramrails en witte strepen.'] },
  { id: '4S1', n: 4, d: 'S', naam: 'Afleiding onderweg', les: ['Tijdens het fietsen een telefoon vasthouden is verboden. Even een bericht lezen kan al gevaarlijk zijn.', 'Moet je iets op je telefoon doen? Stop dan op een veilige plek.', 'Met muziek in allebei je oren hoor je het verkeer slecht. Houd het geluid zacht of laat één oor vrij.'] },
  { id: '4S2', n: 4, d: 'S', naam: 'Met de bus, tram en trein', les: ['Bij de halte en op het perron wacht je op een veilige afstand. Op het perron blijf je achter de lijn.', 'Laat eerst mensen uitstappen, stap daarna in. Check in en uit met je pas.', 'Kijk in de dienstregeling of reisplanner hoe laat je bus of trein gaat. Dan hoef je niet te rennen.'] },
  { id: '4S3', n: 4, d: 'S', naam: 'Grote voertuigen', les: ['Vrachtwagens en bussen hebben een lange remweg en een grote dode hoek.', 'Een vrachtwagen die rechtsaf gaat, maakt een grote bocht. Hij komt soms eerst naar links. Blijf dus achter hem.', 'Fiets je naast een geparkeerde vrachtwagen of bus? Houd ruimte: mensen kunnen ervoor of erachter vandaan komen.'] },
  { id: '4V1', n: 4, d: 'V', naam: 'Voorrang: alles door elkaar', les: ['Elke situatie begin je met dezelfde vragen: welk soort kruispunt is dit? Zijn er haaientanden, een tram, een uitrit?', 'Daarna kijk je per paar: wie komt van rechts, wie gaat rechtdoor?', 'Twijfel je in het echt? Ga dan niet. Oogcontact helpt.'], voorrang: { vormen: ['gelijk', 'voorrang', 'voorrang-t', 't', 'tram', 'rotonde', 'uitrit'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen', 'bus'], n: [2, 3, 3], aantal: 18 } },

  // ---------- Niveau 5: klas 1 en 2 ----------
  { id: '5F1', n: 5, d: 'F', naam: 'E-bike, speedpedelec en fatbike', les: ['Een e-bike helpt je trappen tot 25 km per uur. Voor de wet is dat een gewone fiets.', 'Een speedpedelec helpt tot 45 km per uur. Dat is een bromfiets: je moet 16 zijn, een rijbewijs AM hebben en een helm dragen. Hij heeft een geel kenteken.', 'Kan een fiets ook rijden zonder dat je trapt, bijvoorbeeld met een gashendel? Dan is het geen fiets maar een brommer. Zonder kenteken en rijbewijs mag je er niet mee de weg op. Opvoeren mag ook niet.'] },
  { id: '5S1', n: 5, d: 'S', naam: 'Groepsdruk en keuzes', les: ['In een groep doe je sneller dingen die je alleen niet zou doen. Denk aan door rood fietsen of met vieren naast elkaar.', 'Jongeren tussen 12 en 17 jaar hebben vaker een ongeluk op de fiets dan kinderen op de basisschool. Ze fietsen verder, sneller en vaker in groepen.', 'Je mag altijd je eigen keuze maken. Een echte vriend wacht wel even bij het rode licht.'] },
  { id: '5S2', n: 5, d: 'S', naam: 'Alcohol, drugs en verkeer', les: ['Alcohol en drugs maken je trager en je ziet gevaar slechter. Ook op de fiets.', 'Op de fiets mag je niet meer dan 0,5 promille alcohol in je bloed hebben. Rijden met drugs op is verboden als je daardoor niet goed kunt rijden. Ook op de fiets.', 'Onder de 18 mag je geen alcohol kopen. Stap niet achterop bij iemand die gedronken heeft.'] },
  { id: '5S3', n: 5, d: 'S', naam: 'Bij een ongeluk', les: ['Ben je bij een ongeluk betrokken? Dan mag je niet doorrijden. Blijf staan en help.', 'Zorg eerst dat je zelf veilig bent. Bel 112 als iemand gewond is of als het gevaarlijk is.', 'Stel een gewonde gerust, beweeg hem niet als het niet nodig is en houd hem warm. Wissel daarna namen en adressen uit.'] },
  { id: '5S4', n: 5, d: 'S', naam: 'Samen in het verkeer', les: ['Verkeersregels zijn afspraken waardoor iedereen weet wat de ander gaat doen. Zo blijft het voor iedereen veilig.', 'Voetgangers, fietsers, ouderen en kinderen zijn kwetsbaar: bij een botsing raken zij het snelst gewond. Houd daar rekening mee.', 'Nederland wil dat er niemand meer omkomt in het verkeer. Daar helpt iedereen aan mee, ook jij.'] },
  { id: '5B1', n: 5, d: 'B', naam: 'Wegen en snelheden', les: ['Binnen de bebouwde kom mag een auto meestal 50 km per uur. Steeds vaker is dat 30, dat staat dan op een bord.', 'In een woonerf rijdt iedereen stapvoets: hooguit 15 km per uur. Kinderen mogen daar op straat spelen.', 'Buiten de bebouwde kom is het meestal 80. Op een autoweg en een autosnelweg mogen fietsers en brommers niet komen.'], borden: ['bebouwde-kom', 'einde-bebouwde-kom', 'erf', 'einde-erf', 'max30', 'max50', 'autoweg', 'autosnelweg', 'doodlopend'] },

  // ---------- Niveau 6: klas 3 en 4 (brommer) ----------
  { id: '6M1', n: 6, d: 'M', naam: 'Snorfiets, bromfiets en rijbewijs AM', les: ['Een snorfiets mag maximaal 25 km per uur en heeft een blauw kenteken. Een bromfiets mag maximaal 45 km per uur en heeft een geel kenteken.', 'Voor allebei heb je een rijbewijs AM nodig. Het theorie-examen mag je doen vanaf 15,5 jaar, rijden mag vanaf 16 jaar.', 'Elke brommer of snorfiets moet verzekerd zijn (WA). Een helm is verplicht, op de bromfiets en sinds 1 januari 2023 ook op de snorfiets.'] },
  { id: '6M2', n: 6, d: 'M', naam: 'Plaats op de weg en snelheid', les: ['Een snorfiets rijdt op het fietspad. Een bromfiets rijdt op de rijbaan, tenzij er een bord voor een fiets- en bromfietspad staat.', 'Binnen de bebouwde kom mag een bromfiets op de rijbaan 45 km per uur, op het fiets- en bromfietspad 30.', 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40 km per uur.'], borden: ['fietspad', 'fiets-bromfietspad', 'onverplicht-fietspad', 'verboden-brommers', 'bebouwde-kom'] },
  { id: '6V1', n: 6, d: 'V', naam: 'Voorrang voor gevorderden', les: ['De volgorde van denken: verkeersregelaar, verkeerslichten, borden en haaientanden, dan de regels.', 'Bijzondere bewegingen zijn keren, achteruitrijden, wegrijden van een parkeerplaats en uit een uitrit komen. Die maak je pas als niemand er last van heeft.', 'Fietsers en bromfietsers die rechtdoor gaan op een fietspad naast de weg, laat je voorgaan als je afslaat.'], voorrang: { vormen: ['gelijk', 'voorrang', 'voorrang-t', 't', 'tram', 'rotonde', 'rotonde-zonder', 'uitrit', 'onverhard'], soorten: ['auto', 'fiets', 'brommer', 'vrachtwagen', 'bus'], n: [2, 3, 3], aantal: 20 } },
  { id: '6B1', n: 6, d: 'B', naam: 'Borden en strepen op de weg', les: ['Een doorgetrokken streep mag je niet over. Een onderbroken streep wel, als het veilig is.', 'Haaientanden betekenen: voorrang verlenen. Een stopstreep met stopbord: eerst helemaal stilstaan.', 'Bij een inhaalverbod mogen motorvoertuigen, zoals auto\'s en motoren, elkaar niet inhalen. Let ook op borden die verderop gelden, zoals een waarschuwing voor een bocht of een versmalling.'], borden: ['inhaalverbod', 'stop', 'voorrang-geven', 'voorrangsweg', 'einde-voorrangsweg', 'kruispunt-voorrangsweg', 'zijweg', 'kruispunt', 'stopverbod', 'parkeerverbod', 'let-op-bocht', 'let-op-versmalling', 'let-op-drempel', 'autoweg', 'autosnelweg'] },
  { id: '6M3', n: 6, d: 'M', naam: 'Veilig rijden en gevaar zien', les: ['Hoe harder je rijdt, hoe langer je remweg. Bij twee keer zo hard is je remweg ongeveer vier keer zo lang.', 'Houd minstens twee seconden afstand tot je voorganger. Bij regen meer.', 'Zie je mogelijk gevaar? Laat dan alvast je gas los. Is het gevaar echt? Rem dan.'] },
  { id: '6S1', n: 6, d: 'S', naam: 'Wetten en verantwoordelijkheid', les: ['Ben je een beginnende bestuurder? Dan mag je niet meer dan 0,2 promille alcohol in je bloed hebben.', 'Je bent 5 jaar beginner na je rijbewijs. Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner.', 'Opvoeren van een snorfiets of bromfiets is verboden. Dan klopt je kenteken niet meer en ben je niet goed verzekerd.', 'Iemand meenemen achterop mag alleen als de brommer daarvoor is ingericht, met een zitplaats en voetsteunen.'] },
];

// ---------- vragen ----------
// [id, vraag, [goed, fout, fout...], uitleg, beeld?]
const VRAGENLIJST = {
  '1L1': [
    ['a', 'Waar loop je als er een stoep is?', ['Op de stoep', 'Op de straat', 'Op het fietspad'], 'De stoep is voor voetgangers. Daar ben je veilig voor auto\'s en fietsen.', { weg: { fietspad: true, wie: [{ soort: 'auto', x: 280, baan: 'rechts' }] } }],
    ['b', 'Er is geen stoep en geen fietspad. Waar loop je?', ['Aan de kant, het liefst links', 'Aan de kant, het liefst rechts', 'In het midden, daar zien ze je'], 'Loop zo veel mogelijk aan de kant. Loop het liefst links. Dan zie je de auto\'s aankomen.'],
    ['c', 'Waar mag je op straat spelen?', ['In een woonerf', 'Op een drukke weg met een fietspad', 'Op een kruispunt'], 'In een woonerf rijden auto\'s heel langzaam. Daar mogen kinderen op straat spelen. Op een drukke weg is spelen gevaarlijk. Op een kruispunt ook.', { bord: 'erf' }],
    ['d', 'Je bal rolt de straat op. Wat doe je?', ['Stoppen bij de stoeprand en kijken', 'Er snel achteraan, voor er iets komt', 'Roepen dat de auto\'s moeten stoppen'], 'Een bal is te vervangen, jij niet. Stop bij de stoeprand. Kijk of de weg vrij is. Pak je bal pas daarna.'],
    ['e', 'Er is geen stoep. Waarom loop je liever links?', ['Dan zie je de auto\'s aankomen', 'Dan lopen de auto\'s achter je', 'Dan rijden de auto\'s langzamer'], 'Links zie je de auto\'s aankomen. Zo kun je op tijd opzij gaan.'],
    ['f', 'Je loopt met je broertje langs de weg. Waar loopt hij het veiligst?', ['Aan de kant van de huizen', 'Aan de kant van de straat', 'Een stukje voor je uit'], 'De kleinste loopt het verst van de auto\'s. Jij loopt aan de kant van de straat.'],
  ],
  '1L2': [
    ['a', 'Wat doe je eerst als je wilt oversteken?', ['Stoppen bij de stoeprand', 'Meteen gaan rennen', 'Je ogen dichtdoen en luisteren'], 'Altijd eerst stoppen bij de stoeprand. Daarna kijk en luister je.'],
    ['b', 'In welke volgorde kijk je bij het oversteken?', ['Links, rechts, nog een keer links', 'Rechts, links, nog een keer rechts', 'Alleen naar de kant van de auto\'s'], 'Verkeer van links rijdt het dichtst langs jou. Daarom kijk je links, rechts en weer links.'],
    ['c', 'Waar steek je NIET over?', ['Tussen twee geparkeerde auto\'s', 'Bij een zebrapad', 'Op een plek waar je ver kunt kijken'], 'Tussen geparkeerde auto\'s zie je het verkeer slecht. En de auto\'s zien jou niet.', { weg: { parkeren: true, wie: [{ soort: 'auto', x: 140, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 210, baan: 'parkeer', kleur: '#127F76' }, { soort: 'auto', x: 330, baan: 'rechts', richting: 'w' }] } }],
    ['d', 'De weg is vrij. Hoe steek je over?', ['Lopend, recht over, en blijf kijken', 'Rennend, zo ben je er snel overheen', 'Schuin over, dan is de weg korter'], 'Recht oversteken is de kortste weg. Lopen is veiliger dan rennen. Dan struikel je niet.'],
    ['e', 'Je wilt oversteken vlak na een bocht. Is dat een goede plek?', ['Nee, auto\'s zien jou te laat', 'Ja, in een bocht rijden ze langzaam', 'Ja, als je eerst goed luistert'], 'Zoek een plek waar je ver kunt kijken. Daar zien anderen jou ook goed. Na een bocht kan dat niet.'],
    ['f', 'Er staat een ijscowagen aan de overkant. Wat doe je?', ['Eerst stoppen en kijken', 'Snel gaan, voor hij wegrijdt', 'Oversteken achter de ijscowagen langs'], 'Zie je iets leuks? Dan vergeet je snel te kijken. Juist dan stop je eerst.'],
    ['g', 'Je hoort een auto, maar ziet hem niet. Wat doe je?', ['Wachten tot hij voorbij is', 'Snel oversteken, hij is nog ver', 'Oversteken als je hem niet ziet'], 'Luisteren hoort bij oversteken. Hoor je iets, maar zie je het niet? Wacht dan even.'],
  ],
  '1L3': [
    ['a', 'Je staat bij een zebrapad. Wie moet stoppen?', ['De auto\'s en fietsers', 'Jij, want auto\'s zijn groter', 'Wie het langzaamst gaat'], 'Bij een zebrapad moeten auto\'s en fietsers stoppen. Maar kijk wel of ze echt stoppen.', { weg: { zebra: 200, wie: [{ soort: 'voetganger', x: 200, baan: 'stoep', richting: 'n' }, { soort: 'auto', x: 90, baan: 'rechts' }] } }],
    ['b', 'Het voetgangerslicht is rood. Wat doe je?', ['Wachten', 'Oversteken als er niets aankomt', 'Rennen'], 'Bij rood wacht je altijd. Ook als het rustig is. Zo zien andere kinderen ook het goede voorbeeld.', { licht: { kleur: 'rood', soort: 'voetganger' } }],
    ['c', 'Het voetgangerslicht is groen. Wat doe je?', ['Eerst kijken, dan oversteken', 'Meteen gaan, groen is veilig', 'Rennen, voor het weer rood wordt'], 'Groen betekent dat je mag. Kijk toch eerst. Een auto kan afslaan of door rood rijden.', { licht: { kleur: 'groen', soort: 'voetganger' } }],
    ['d', 'Een auto rijdt hard naar het zebrapad. Wat doe je?', ['Wachten tot hij stopt of voorbij is', 'Gewoon oversteken, want jij hebt voorrang', 'Je hand opsteken en lopen'], 'Je hebt voorrang op het zebrapad. Maar een snelle auto stopt niet op tijd. Eerst zeker weten.'],
    ['e', 'Hoe heet dit bord?', ['Oversteekplaats voetgangers', 'Speelplaats voor kinderen', 'Hier mag je niet lopen'], 'Dit blauwe bord staat bij een zebrapad.', { bord: 'oversteekplaats' }],
    ['f', 'Bij school staat een verkeersbrigadier. Wat doe je?', ['Doen wat de brigadier zegt', 'Zelf oversteken waar je wilt', 'Wachten tot de brigadier weg is'], 'De verkeersbrigadier zorgt dat jij veilig kunt oversteken. Wacht op het teken.'],
  ],
  '1S1': [
    ['a', 'Het is donker. Wat draag je het beste?', ['Lichte kleren met reflectoren', 'Donkere kleren met een muts', 'Een zwarte jas met een sjaal'], 'Koplampen laten lichte kleren en reflectoren opvallen. Een donkere jas zie je bijna niet.'],
    ['b', 'Wanneer helpt een reflector?', ['Als er licht op schijnt', 'Ook in het donker zonder licht', 'Alleen als het regent'], 'Een reflector kaatst licht van koplampen terug. Zonder licht erop doet hij niets.'],
    ['c', 'Waarom draag je overdag een fel geel hesje?', ['De felle kleur valt overdag op', 'Het geeft zelf licht in het donker', 'Dan mag je overal oversteken'], 'Fel geel of oranje valt overdag goed op. In het donker helpen reflecterende strepen.'],
    ['d', 'Hoe weet je of een bestuurder jou ziet?', ['Je kijkt de bestuurder aan', 'Je steekt je hand op', 'Je wacht tot de auto toetert'], 'Kijk de bestuurder aan. Kijkt hij terug? Dan ziet hij je bijna zeker.'],
    ['e', 'Je loopt in de mist. Wat is slim?', ['Iets met reflectie of een lampje', 'Een warme jas en een muts', 'Snel lopen, dan ben je er gauw'], 'In mist zien bestuurders je pas heel laat. Reflectie of een lampje helpt.'],
  ],
  '1S2': [
    ['a', 'Je zit in de auto. Wanneer doe je je gordel om?', ['Altijd, ook bij een kort ritje', 'Alleen als je voorin zit', 'Alleen als de auto hard gaat'], 'De meeste ongelukken gebeuren dicht bij huis. Doe je gordel dus altijd om, ook achterin.'],
    ['b', 'Je bent kleiner dan 1,35 meter. Waar zit je in de auto?', ['Op een stoeltje of zitverhoger', 'Op de achterbank met een gordel', 'Voorin naast de bestuurder'], 'Met een zitverhoger zit de gordel goed. Hij loopt over je schouder, niet je nek.'],
    ['c', 'Aan welke kant stap je uit de auto?', ['Aan de kant van de stoep', 'Aan de kant van de straat', 'Aan de kant waar je zit'], 'Aan de stoepkant stap je niet op straat.'],
    ['d', 'Je zit in de bus. Wanneer sta je op om uit te stappen?', ['Als de bus stilstaat', 'Een halte van tevoren al', 'Als de deur opengaat, snel eruit'], 'Een bus kan hard remmen. Blijf zitten of houd je goed vast.'],
    ['e', 'Je zit achterop de fiets bij je ouder. Wat is belangrijk?', ['Stilzitten, voeten weg van de spaken', 'Je benen lekker laten bungelen naar buiten', 'Meesturen met je handen'], 'Een voet tussen de spaken doet veel pijn. Een fietszitje met voetsteunen helpt.'],
  ],
  '1F1': [
    ['a', 'Wat moet er aan een veilige fiets zitten?', ['Een bel die werkt', 'Een spiegel aan je stuur', 'Een toeter op je stuur'], 'Een fiets moet een goede bel hebben.'],
    ['b', 'Welke kleur heeft je voorlamp?', ['Wit of geel', 'Rood of oranje', 'Blauw of groen'], 'Voor wit of geel, achter rood. Zo weten anderen welke kant je op rijdt.'],
    ['c', 'Welke kleur heeft het licht aan de achterkant?', ['Rood', 'Wit', 'Groen'], 'Achter zit een rode lamp. Daaronder zit ook een rode reflector.'],
    ['d', 'Wat zit er op je trappers?', ['Gele of oranje reflectoren', 'Rode reflectoren', 'Kleine lampjes'], 'Ze zijn ambergeel. Dat lijkt op oranje. Ze bewegen als je trapt. Zo val je op.'],
    ['e', 'Waarvoor zijn de reflectoren in de wielen?', ['Zodat ze je van opzij zien', 'Zodat je wielen beter draaien', 'Zodat ze je van voren zien'], 'Van opzij ziet een auto vooral je wielen. Wielreflectoren of reflecterende banden helpen dan.', { fiets: { nadruk: 'spaakreflectoren' } }],
    ['f', 'Je remmen doen het slecht. Wat doe je?', ['Laten maken voor je weer fietst', 'Fietsen en remmen met je voeten', 'Gewoon heel langzaam fietsen'], 'Met slechte remmen stop je niet op tijd. Eerst laten maken.', { fiets: { nadruk: 'remmen' } }],
    ['g', 'Wanneer moeten je fietslampen aan?', ['Als het donker is of slecht zicht', 'Alleen als het echt nacht is', 'Alleen in de winter'], 'In het donker moeten je lampen aan. Ook bij mist of hevige regen.'],
  ],
  '2F1': [
    ['a', 'Er is een fietspad naast de weg. Waar fiets je?', ['Op het fietspad', 'Op de rijbaan, rechts', 'Op de stoep, als het rustig is'], 'Is er een fietspad met een blauw bord? Dan moet je daar fietsen.', { weg: { fietspad: true, borden: [{ id: 'fietspad', x: 40 }], wie: [{ soort: 'auto', x: 260, baan: 'rechts' }] } }],
    ['b', 'Er is geen fietspad. Waar fiets je?', ['Rechts op de rijbaan', 'Links op de rijbaan', 'Op de stoep'], 'Zonder fietspad fiets je op de rijbaan, zo veel mogelijk rechts.'],
    ['c', 'Hoeveel fietsers mogen naast elkaar fietsen?', ['Twee', 'Drie', 'Zoveel als er passen'], 'Met z\'n tweeën naast elkaar mag, als je anderen niet hindert. Komt er iemand aan? Ga dan achter elkaar.'],
    ['d', 'Mag je op de stoep fietsen?', ['Nee, de stoep is voor lopen', 'Ja, als je langzaam fietst', 'Ja, als je jonger bent dan 10'], 'Fietsen op de stoep mag niet. Je kunt voetgangers raken die er niet op rekenen.'],
    ['e', 'Je fietst met een vriend naast je. Er komt een auto van achteren op een smalle weg. Wat doen jullie?', ['Achter elkaar gaan fietsen', 'Naast elkaar blijven fietsen', 'Allebei de stoep op gaan'], 'Naast elkaar mag alleen als je anderen niet hindert. Op een smalle weg ga je achter elkaar.'],
    ['f', 'Aan welke kant van het fietspad fiets je?', ['Rechts', 'Links', 'In het midden'], 'Ook op het fietspad houd je rechts. Dan hebben tegenliggers en inhalers ruimte.'],
  ],
  '2F2': [
    ['a', 'Je wilt linksaf. Welke hand steek je uit?', ['Je linkerhand', 'Je rechterhand', 'Allebei'], 'Je steekt de hand uit naar de kant waar je heen gaat.'],
    ['b', 'Wat doet deze fietser?', ['Hij gaat rechtsaf', 'Hij gaat linksaf', 'Hij zwaait naar iemand'], 'De fietser steekt zijn rechterhand uit: hij gaat naar rechts.', { hand: 'rechts' }],
    ['c', 'Wanneer steek je je hand uit?', ['Op tijd, voordat je afslaat', 'Pas als je de bocht al neemt', 'Alleen als er politie is'], 'Geef op tijd aan wat je gaat doen. Neem de bocht daarna met twee handen aan het stuur.'],
    ['d', 'Wat doe je voordat je je hand uitsteekt om linksaf te gaan?', ['Achterom kijken', 'Je ogen dichtdoen', 'Harder gaan fietsen'], 'Eerst kijken of er iemand achter je zit die je wil inhalen.'],
    ['e', 'Je gaat linksaf. Er komt een auto tegemoet die rechtdoor gaat. Wie gaat eerst?', ['De auto', 'Jij', 'Wie het eerst is'], 'Wie afslaat, laat tegemoetkomend verkeer dat rechtdoor gaat eerst gaan.'],
    ['f', 'Mag je met één hand fietsen als je je richting aangeeft?', ['Ja, even, en daarna weer twee', 'Nee, je stuur nooit loslaten', 'Ja, de hele bocht lang'], 'Je steekt je hand even uit. In de bocht zelf heb je je stuur met twee handen vast.'],
  ],
  '2B2': [
    ['a', 'Het licht is oranje en je bent nog ver van de streep. Wat doe je?', ['Stoppen', 'Harder fietsen', 'Doorrijden, oranje is bijna groen'], 'Oranje betekent: stop, als dat nog veilig kan. Ben je nog ver weg? Dan stop je.', { licht: { kleur: 'oranje' } }],
    ['b', 'Het licht knippert oranje. Wat betekent dat?', ['Opletten, gewone regels gelden', 'Je hebt altijd voorrang', 'Je moet altijd stoppen'], 'Een knipperend oranje licht zegt: let extra op. Verder gelden de borden en de gewone regels.', { licht: { kleur: 'knipper' } }],
    ['c', 'Er is een verkeerslicht met een fietsje erop. Voor wie is dat licht?', ['Fietsers en bromfietsers', 'Alleen voor kinderen op de fiets', 'Auto\'s die een fietser zien'], 'Een licht met een fietsje is voor (brom)fietsers.', { licht: { kleur: 'rood', soort: 'fiets' } }],
    ['d', 'Het fietslicht is groen. Mag je dan zonder kijken gaan?', ['Nee, je kijkt eerst', 'Ja, bij groen is het altijd veilig', 'Ja, als niemand anders groen heeft'], 'Groen betekent dat je mag, niet dat het veilig is. Iemand kan door rood rijden.', { licht: { kleur: 'groen', soort: 'fiets' } }],
    ['e', 'Waar stop je bij een rood licht?', ['Voor de stopstreep', 'Midden op het kruispunt', 'Na het licht'], 'Je stopt voor de witte streep, zodat je het kruispunt vrijlaat.'],
    ['f', 'Bij het verkeerslicht ligt een fietsvak (opstelvak) vóór de auto\'s. Waarom?', ['Dan zien de auto\'s je goed', 'Dan mag je eerder door rood', 'Dan kun je daar even rusten'], 'In het opstelvak sta je voor de auto\'s, dus in hun zicht. Zo rijden ze je niet over het hoofd.'],
    ['g', 'Wat zie je bij dit bord?', ['Er komen verkeerslichten', 'Er komt een spoorwegovergang', 'Je moet hier altijd stoppen'], 'Dit waarschuwingsbord zegt: verderop staan verkeerslichten.', { bord: 'let-op-verkeerslichten' }],
  ],
  '2S1': [
    ['a', 'Je fietst met de klas naar het bos. Hoe fietsen jullie?', ['Hooguit twee naast elkaar', 'Met drie naast elkaar', 'In een dichte groep, kop aan kop'], 'Ook in een groep fiets je hooguit met twee naast elkaar. Dan kan ander verkeer erlangs.'],
    ['b', 'Waarom houd je afstand van de fiets voor je?', ['Zodat je op tijd kunt remmen', 'Om te laten zien dat je sneller bent', 'Dat hoeft niet'], 'Remt de fietser voor je? Dan heb je met afstand de tijd om ook te remmen.'],
    ['c', 'De begeleider is al over het kruispunt. Er komt een auto aan. Wat doe jij?', ['Zelf kijken en wachten', 'Snel de groep achterna fietsen', 'Gaan, de begeleider zorgt voor je'], 'Je let altijd zelf op. Ook als de groep al verder is.'],
    ['d', 'Iemand in de groep zwiept met zijn fiets. Wat is het gevaar?', ['Dat jullie elkaar raken en vallen', 'Dat jullie daardoor te langzaam gaan', 'Dat de groep te breed wordt op de weg'], 'In een groep fiets je dicht bij elkaar. Rustig en rechtuit fietsen voorkomt vallen.'],
  ],
  '3S1': [
    ['a', 'Waar is de dode hoek van een vrachtwagen het grootst?', ['Rechts naast en voor de cabine', 'Links naast de vrachtwagen', 'Vlak achter de aanhanger'], 'De chauffeur zit links hoog in de cabine. Rechts naast hem en vlak voor zijn neus kan hij veel niet zien.', { weg: { fietspad: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }] } }],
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
    ['e', 'Wat is de goede volgorde, van belangrijk naar minder belangrijk?', ['Regelaar, lichten, borden, regels', 'Borden, lichten, regelaar, regels', 'Regels, borden, lichten, regelaar'], 'Onthoud: een mens gaat voor een licht. Een licht gaat voor een bord. Een bord gaat voor een regel.'],
  ],
  '3F1': [
    ['a', 'Aan welke kant haal je een andere fietser in?', ['Links', 'Rechts', 'Maakt niet uit'], 'Inhalen doe je links. Kijk eerst achterom en houd ruimte.'],
    ['b', 'Wat doe je voordat je inhaalt?', ['Achterom kijken', 'Je ogen dichtdoen', 'Stoppen'], 'Misschien word jij zelf al ingehaald. Kijk dus eerst achterom.'],
    ['c', 'Waar haal je NIET in?', ['Vlak voor een oversteekplaats', 'Op een recht, breed fietspad', 'Als er niemand aankomt'], 'Bij een oversteekplaats kan iemand oversteken die jij achter de ander niet ziet.'],
    ['d', 'Je fietst weg van de stoep, waar je even stond. Wie gaat voor?', ['Al het andere verkeer', 'Jij, want je was er eerst', 'Wie van rechts komt'], 'Wegrijden van de kant is een bijzondere beweging. Dan laat je iedereen voorgaan.'],
    ['e', 'Je komt uit een uitrit van een parkeerplaats. Er fietst iemand van links op het fietspad. Wie gaat eerst?', ['De fietser op het fietspad', 'Jij, want je komt van rechts', 'Wie het hardst gaat'], 'Uit een uitrit komen is een bijzondere beweging. Ook verkeer van links gaat dan voor.', { kruis: { soort: 'gelijk', armen: ['w', 'o', 'z'], uitrit: 'z', fietspaden: true, wie: [{ soort: 'fiets', van: 'z', naar: 'r', jij: true, kleur: '#C8651A' }, { soort: 'fiets', van: 'w', naar: 'rd' }] } }],
    ['f', 'Je wilt keren op een rustige weg. Wanneer mag dat?', ['Als niemand er last van heeft', 'Altijd, ook als er een auto aankomt', 'Alleen op een kruispunt'], 'Keren is een bijzondere beweging. Je laat al het andere verkeer voorgaan.'],
  ],
  '3L1': [
    ['a', 'Je stapt uit de bus en wilt oversteken. Wat doe je?', ['Wachten tot de bus weg is', 'Voor de bus langs oversteken', 'Achter de bus langs rennen'], 'Zolang de bus er staat, zie je de weg niet goed. En auto\'s zien jou niet.', { weg: { bushalte: 220, stoep: true, wie: [{ soort: 'bus', x: 250, baan: 'rechts', kleur: '#127F76' }, { soort: 'voetganger', x: 300, baan: 'stoep', richting: 'n' }] } }],
    ['b', 'Een auto slaat af en jij steekt de straat over waar hij in rijdt. Wie gaat voor?', ['Jij, de voetganger', 'De auto, die is groter', 'Wie het eerst is'], 'Wie afslaat, moet voetgangers laten gaan die de weg oversteken waar hij in rijdt. Kijk wel of hij je ziet.'],
    ['c', 'Je loopt op het fietspad, want er is geen stoep. Wat doe je als er een fietser aankomt?', ['Opzij gaan', 'In het midden blijven lopen', 'Stil blijven staan op het pad'], 'Is er geen stoep? Dan mag je op het fietspad lopen. Houd wel rekening met fietsers.'],
    ['d', 'Je zit achterop bij een vriend. Mag dat?', ['Ja, als er een goede zitplaats is', 'Nee, dat mag alleen bij een volwassene', 'Ja, staand op de bagagedrager'], 'Achterop meerijden mag, als dat veilig kan. Zit stil en houd je voeten weg van het wiel.'],
    ['e', 'Waar wacht je op de bus?', ['Bij de halte, weg van de rand', 'Op de stoeprand, dan ziet hij je', 'Op het fietspad naast de halte'], 'Wacht op een veilige plek bij de halte. De bus komt vlak langs de stoeprand.'],
  ],
  '4F1': [
    ['a', 'Welke route naar je nieuwe school is het beste?', ['De veiligste, ook als die langer is', 'De kortste, dan ben je er snel', 'De route die je vrienden nemen'], 'Een paar minuten langer fietsen op fietspaden en rustige wegen is vaak veel veiliger.'],
    ['b', 'Wanneer oefen je je nieuwe route?', ['Voordat school begint', 'Op de eerste schooldag, met vrienden', 'Pas als je de weg kwijt bent'], 'Ken je de route al? Dan weet je waar de lastige punten zijn en heb je minder stress.'],
    ['c', 'Je bent te laat. Wat is het gevaar?', ['Dat je risico\'s gaat nemen', 'Dat je te moe wordt om te fietsen', 'Dat je de weg niet meer weet'], 'Haast maakt dat je slechter oplet. Ga liever op tijd weg.'],
    ['d', 'Op je route ligt een druk kruispunt zonder lichten. Wat kun je doen?', ['Een route kiezen met lichten of een tunnel', 'Er altijd zo snel mogelijk overheen gaan', 'Wachten tot iemand je erover helpt'], 'Kruispunten met lichten, tunnels of bruggen zijn vaak veiliger om over te steken.'],
    ['e', 'Hoe kun je vinden welke punten op je route gevaarlijk zijn?', ['De route samen fietsen en bespreken', 'Alleen goed kijken op een kaart of app', 'Vragen hoe lang de route ongeveer duurt'], 'Samen fietsen laat je zien waar je extra op moet letten: drukke kruispunten, uitritten, bushaltes.'],
  ],
  '4F2': [
    ['a', 'Mag je fietslamp knipperen?', ['Nee, hij moet blijven branden', 'Ja, dan val je beter op', 'Alleen de achterlamp mag knipperen'], 'Knipperende fietsverlichting mag niet: anderen kunnen dan slecht inschatten waar je bent.'],
    ['b', 'Mag je fietslamp aan je jas of tas?', ['Ja, als hij goed zichtbaar is', 'Nee, alleen vast aan de fiets', 'Alleen een rode lamp'], 'Verlichting mag ook op je lichaam of kleding, als hij goed zichtbaar is.'],
    ['c', 'Het regent hard en het is schemerig. Moeten je lampen aan?', ['Ja, bij slecht zicht ook', 'Nee, het is nog niet donker', 'Alleen de voorlamp is genoeg'], 'Niet alleen in het donker doe je je lampen aan. Ook bij slecht zicht, zoals mist, hevige regen of sneeuw.'],
    ['d', 'Het is glad. Hoe rem je?', ['Eerder en rustig, met allebei', 'Laat en hard, met je voorrem', 'Alleen met je achterrem, hard'], 'Op een gladde weg glijdt je wiel snel weg als je hard remt. Rem dus vroeg en rustig.'],
    ['e', 'Waar is het extra glad als het nat is?', ['Op bladeren, rails en strepen', 'Op nieuw, zwart asfalt', 'Op een fietspad van stenen'], 'Bladeren, rails, putdeksels en wegverf worden spekglad als ze nat zijn.'],
    ['f', 'Er staat harde wind van opzij. Wat doe je?', ['Rustig fietsen en je stuur stevig vasthouden', 'Harder trappen, dan sta je stabiel', 'Dicht bij de stoeprand gaan fietsen'], 'Een windvlaag kan je opzij duwen. Houd je stuur stevig vast en houd ruimte.'],
  ],
  '4S1': [
    ['a', 'Mag je op de fiets je telefoon vasthouden?', ['Nee, dat is verboden', 'Ja, als je langzaam gaat', 'Ja, op het fietspad'], 'Een telefoon (of ander apparaat) vasthouden tijdens het fietsen is verboden. Je let dan niet op.'],
    ['b', 'Je krijgt een berichtje terwijl je fietst. Wat doe je?', ['Stoppen op een veilige plek', 'Snel lezen bij een rustig stuk', 'Lezen terwijl je langzaam doorfietst'], 'Een berichtje kan wachten. Stop op een veilige plek als het echt moet.'],
    ['c', 'Wat is het gevaar van muziek in allebei je oren?', ['Je hoort het verkeer slecht', 'Je fietst er langzamer door', 'Je let beter op door de muziek'], 'Je hoort dan geen bel, toeter of sirene. Houd het zacht of laat één oor vrij.'],
    ['d', 'Hoe ver fiets je zonder naar de weg te kijken als je een berichtje leest?', ['Al snel 15 meter of meer', 'Hooguit een meter of twee', 'Geen meter, je ziet de weg nog wel'], 'Bij 18 km per uur fiets je 5 meter per seconde. Drie seconden lezen is 15 meter zonder kijken.'],
    ['e', 'Mag je route-uitleg op je telefoon gebruiken als die vastzit aan je stuur?', ['Ja, in een houder, niet vasthouden', 'Nee, ook niet in een houder', 'Ja, en ook typen als het rustig is'], 'In een houder op je stuur mag je even kijken. Vasthouden mag niet. Let vooral op de weg.'],
  ],
  '4S2': [
    ['a', 'Waar wacht je op het perron?', ['Achter de lijn', 'Op de rand van het perron', 'Vooraan, zodat je snel instapt'], 'Een trein komt hard langs en zuigt lucht mee. Blijf achter de lijn.'],
    ['b', 'De bus komt aan. Wie gaat eerst: de mensen die uitstappen of jij?', ['Eerst uitstappen, dan instappen', 'Eerst instappen, dan uitstappen', 'Wie het snelst is'], 'Laat eerst mensen uitstappen. Dan gaat het sneller en veiliger.'],
    ['c', 'Hoe weet je hoe laat je bus gaat?', ['In de reisplanner', 'Bij de chauffeur van een andere bus', 'Dat staat op je ov-pas'], 'Met de dienstregeling of een reisplanner weet je wanneer je moet gaan. Dan hoef je niet te rennen.'],
    ['d', 'Je ziet de bus al bij de halte en je bent te laat. Wat doe je?', ['Rustig blijven en veilig oversteken', 'Snel voor de bus langs lopen', 'Rennen, de bus wacht toch'], 'Er komt altijd een volgende bus. Een ongeluk is veel erger.'],
    ['e', 'Waarom check je in en uit met je ov-pas?', ['Zodat je de goede prijs betaalt', 'Zodat de bus weet waar je bent', 'Zodat de deur opengaat'], 'Inchecken en uitchecken hoort bij reizen met bus, tram en trein.'],
  ],
  '4S3': [
    ['a', 'Waarom moet je oppassen met een vrachtwagen die rechtsaf slaat?', ['Grote bocht en een dode hoek', 'Hij rijdt altijd heel hard', 'Hij mag jou niet inhalen'], 'Een vrachtwagen neemt een wijde bocht en de chauffeur ziet je rechts naast hem niet.'],
    ['b', 'Hoe lang is de remweg van een volle vrachtwagen vergeleken met een fiets?', ['Veel langer', 'Even lang', 'Korter, hij heeft meer remmen'], 'Een vrachtwagen is zwaar. Hij kan niet zomaar stoppen als jij voor hem gaat fietsen.'],
    ['c', 'Er staat een bus bij de halte. Jij fietst erlangs. Waar let je op?', ['Overstekers en de bus die wegrijdt', 'Alleen op de chauffeur', 'Op de bus die achteruit kan rijden'], 'Rond een bus kunnen mensen plotseling tevoorschijn komen. En de bus wil misschien wegrijden.'],
    ['d', 'Binnen de bebouwde kom wil een bus wegrijden bij de halte. Wat doe je?', ['De bus ruimte geven', 'Snel erlangs, voor hij wegrijdt', 'Bellen, zodat de bus blijft staan'], 'Binnen de bebouwde kom geef je een bus die wil wegrijden bij de halte ruimte.'],
    ['e', 'Een vrachtwagen rijdt achteruit een inrit in en piept. Wat doe je?', ['Ruim afstand houden en wachten', 'Er snel achterlangs fietsen', 'Ernaast gaan staan om te kijken'], 'Een chauffeur die achteruitrijdt ziet bijna niets achter zich. Het piepen waarschuwt jou: blijf weg.'],
    ['f', 'Waar wacht je het veiligst achter een vrachtwagen bij een rood licht?', ['Een flink stuk erachter', 'Vlak tegen de achterkant', 'Rechts naast de cabine'], 'Met afstand erachter ben je uit de dode hoek. Dan zie je ook wat de vrachtwagen doet.'],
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
    ['a', 'Waarom zijn er verkeersregels?', ['Zodat je weet wat een ander doet', 'Zodat de politie boetes kan uitdelen', 'Zodat auto\'s sneller kunnen doorrijden'], 'Regels zijn afspraken. Als iedereen ze kent, kun je voorspellen wat de ander doet.'],
    ['b', 'Wie zijn kwetsbare verkeersdeelnemers?', ['Voetgangers, fietsers, ouderen', 'Vrachtwagenchauffeurs op de snelweg', 'Mensen in een bus of tram'], 'Zij hebben geen kreukelzone om zich heen. Bij een botsing raken zij het eerst gewond.'],
    ['c', 'Een oudere voetganger steekt langzaam over. Je hebt groen. Wat doe je?', ['Wachten tot hij veilig over is', 'Bellen, zodat hij een beetje opschiet', 'Voorzichtig om hem heen fietsen'], 'Rekening houden met elkaar hoort bij het verkeer, ook als jij mag.'],
    ['d', 'Wat wil Nederland bereiken met verkeersveiligheid?', ['Niemand meer dood in het verkeer', 'Iedereen in Nederland een eigen auto', 'Overal in het land 30 km per uur'], 'Het streven van het land is nul verkeersdoden. Iedereen helpt daaraan mee.'],
    ['e', 'Een automobilist maakt een fout en snijdt je af. Wat is verstandig?', ['Rustig blijven en ruimte nemen', 'Achter hem aan om het te zeggen', 'Boos bellen en gebaren maken'], 'Boos worden maakt het gevaarlijker. Veiligheid gaat voor gelijk krijgen.'],
  ],
  '5B1': [
    ['a', 'Hoe hard mag een auto meestal binnen de bebouwde kom?', ['50 km per uur', '80 km per uur', '30 km per uur'], 'Binnen de bebouwde kom is de standaard 50. Steeds meer straten zijn 30, dat staat dan op een bord.'],
    ['b', 'Hoe hard mag je rijden in een woonerf?', ['Stapvoets: hooguit 15 km per uur', '30 km per uur', '50 km per uur'], 'In een woonerf rijdt iedereen stapvoets: hooguit 15 km per uur. Daar spelen kinderen.', { bord: 'erf' }],
    ['c', 'Mag je met de fiets op een autoweg?', ['Nee', 'Ja', 'Alleen op de vluchtstrook'], 'Op een autoweg mogen alleen motorvoertuigen die harder dan 50 km per uur kunnen en mogen. Op een autosnelweg is dat 60.', { bord: 'autoweg' }],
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
    ['b', 'Binnen de bebouwde kom is er alleen een fietspad. Op het ronde blauwe bord staat alleen een fiets. Waar rijdt een bromfiets?', ['Op de rijbaan', 'Op het fietspad', 'Op de stoep'], 'Een bromfiets mag niet op een gewoon verplicht fietspad. Alleen als er een brommer op het bord staat.', { bord: 'fietspad' }],
    ['c', 'Er staat dit bord. Waar rijdt de bromfiets?', ['Op het fiets- en bromfietspad', 'Op de rijbaan', 'Hij mag hier niet komen'], 'Dit bord zegt: fietsers en bromfietsers moeten hier het fietspad gebruiken.', { bord: 'fiets-bromfietspad' }],
    ['d', 'Hoe hard mag een bromfiets binnen de bebouwde kom op de rijbaan?', ['45 km per uur', '30 km per uur', '50 km per uur'], 'Op de rijbaan binnen de bebouwde kom mag een bromfiets 45.'],
    ['e', 'Hoe hard mag een bromfiets binnen de bebouwde kom op het fiets- en bromfietspad?', ['30 km per uur', '45 km per uur', '25 km per uur'], 'Op het fiets- en bromfietspad binnen de bebouwde kom is het maximaal 30, vanwege de fietsers.'],
    ['f', 'Hoe hard mag een bromfiets buiten de bebouwde kom op het fiets- en bromfietspad?', ['40 km per uur', '30 km per uur', '60 km per uur'], 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40 km per uur.'],
  ],
  '6M3': [
    ['a', 'Je rijdt twee keer zo hard. Wat gebeurt er met je remweg?', ['Vier keer zo lang', 'Twee keer zo lang', 'Hij blijft gelijk'], 'De remweg groeit met het kwadraat van de snelheid: twee keer zo hard is ongeveer vier keer zo lang.'],
    ['b', 'Hoeveel afstand houd je minstens tot je voorganger?', ['Twee seconden', 'Een halve seconde', 'Eén meter'], 'Kies een punt langs de weg. Tel "eenentwintig, tweeëntwintig" als je voorganger het passeert. Ben je er eerder? Dan zit je te dicht.'],
    ['c', 'Er rolt een bal tussen geparkeerde auto\'s de straat op. Er rent een kind achteraan. Wat doe je?', ['Remmen', 'Gas loslaten', 'Niets'], 'Het kind komt de straat op. Het gevaar is echt: je remt.', { weg: { parkeren: true, wie: [{ soort: 'auto', x: 160, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 240, baan: 'parkeer', kleur: '#127F76' }, { soort: 'bal', x: 200, baan: 'rechts' }, { soort: 'voetganger', x: 200, baan: 'parkeer', richting: 'n' }, { soort: 'brommer', x: 60, baan: 'rechts', jij: true, kleur: '#C8651A' }] } }],
    ['d', 'Een auto voor je bij een uitrit staat stil met zijn neus een beetje op de weg. Je hebt voorrang. Wat doe je?', ['Gas los, klaar om te remmen', 'Doorrijden, jij hebt voorrang', 'Toeteren, en dan doorrijden'], 'Je hebt voorrang, maar weet niet zeker of hij jou ziet. Gas los en remklaar.'],
    ['e', 'Je rijdt op een lege, rechte weg en ziet niets bijzonders. Wat doe je?', ['Niets, gewoon rijden', 'Gas loslaten voor de zekerheid', 'Remmen tot je 30 rijdt'], 'Er is geen gevaar en niets wijst erop. Dan hoef je niets te doen.'],
    ['f', 'Wat is gevaarherkenning?', ['Op tijd gevaar zien en vertragen', 'Altijd hard remmen bij gevaar', 'Alleen letten op de borden'], 'Wie vooruit kijkt en vroeg ziet wat er kan gebeuren, hoeft minder vaak hard te remmen.'],
    ['g', 'Bij regen is je remweg …', ['langer', 'korter', 'even lang'], 'Op een natte weg hebben je banden minder grip. Houd meer afstand.'],
  ],
  '6S1': [
    ['a', 'Hoeveel alcohol mag een beginnende bestuurder in zijn bloed hebben?', ['Niet meer dan 0,2 promille', 'Niet meer dan 0,5 promille', 'Niet meer dan 1 promille'], 'Voor beginnende bestuurders geldt 0,2 promille. Dat is in de praktijk: niet drinken als je rijdt.'],
    ['b', 'Mag je je snorfiets opvoeren?', ['Nee, dat is verboden', 'Ja, tot 30 km per uur', 'Ja, buiten de bebouwde kom'], 'Een opgevoerde snorfiets past niet meer bij zijn kenteken. Je bent strafbaar en de verzekering kan weigeren te betalen.'],
    ['c', 'Mag je iemand achterop meenemen op je brommer?', ['Alleen met zitplaats en voetsteunen', 'Altijd, als jullie een helm dragen', 'Nooit, het is altijd verboden'], 'Alleen met een duozitting en voetsteunen, en de passagier draagt ook een helm op een bromfiets.'],
    ['d', 'Je hebt geen rijbewijs AM, maar rijdt toch op een snorfiets. Wat is het gevolg?', ['Je bent strafbaar', 'Niets, een snorfiets is een fiets', 'Alleen een waarschuwing'], 'Zonder rijbewijs rijden is strafbaar. Bij een ongeluk kan het heel duur worden.'],
    ['e', 'Mag je op je brommer met je telefoon in de hand bellen?', ['Nee', 'Ja, als je langzaam rijdt', 'Ja, met één oortje'], 'Ook op de brommer is een telefoon vasthouden verboden.'],
  ],
  '3V2': [
    ['a', 'Er komt een ambulance met blauw zwaailicht en sirene. Wat doe je?', ['Aan de kant gaan', 'Doorrijden, je hebt voorrang', 'Erachter aan fietsen'], 'Voertuigen met blauw zwaailicht en sirene laat je altijd voorgaan. Maak ruimte.'],
    ['b', 'Er rijdt een tram over een gelijkwaardig kruispunt. Wie gaat voor?', ['De tram', 'Verkeer van rechts', 'Fietsers'], 'Een tram gaat voor, ook als hij van links komt.'],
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
    { k: 'x1', t: 'in', v: 'Er is geen stoep. Aan welke kant loop je het liefst?', sub: 'Typ links of rechts.', a: ['links'], getal: false, u: 'Loop het liefst links. Dan zie je de auto\'s aankomen.' },
    { k: 'x2', t: 'mm', v: 'Waar mag je spelen?', o: ['Op het schoolplein', 'In een woonerf', 'In de speeltuin', 'Op een drukke straat'], a: [0, 1, 2], u: 'Op een drukke straat speel je niet. In een woonerf mag het wel. Daar rijdt iedereen heel langzaam.' },
    { k: 'x3', t: 'klik', v: 'Tik op het kind dat goed loopt.', wat: 'het goede kind', beeld: { weg: { wie: [{ l: 'A', soort: 'voetganger', x: 110, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'voetganger', x: 260, baan: 'rechts', richting: 'o' }, { soort: 'auto', x: 340, baan: 'links', richting: 'w' }] } }, a: 'A', u: 'A loopt op de stoep. B loopt midden op de straat. Daar rijden de auto\'s.' },
  ],
  '1L2': [
    { k: 'x1', t: 'volg', v: 'Oversteken: zet de stappen in de goede volgorde.', o: ['Zoek een plek waar je goed kunt kijken', 'Stop bij de stoeprand', 'Kijk links, rechts en weer links', 'Steek recht over en blijf kijken'], u: 'Eerst een goede plek. Dan stoppen, kijken en luisteren. Is de weg vrij? Steek dan recht over.' },
    { k: 'x2', t: 'pl', v: 'Waar steek je het veiligst over?', beelden: [{ weg: { kader: [60, 14, 300, 170], zebra: 260, wie: [{ soort: 'voetganger', x: 260, baan: 'stoep-boven', richting: 's', jij: true }, { soort: 'auto', x: 90, baan: 'rechts' }] } }, { weg: { kader: [60, 14, 300, 170], parkeren: true, wie: [{ soort: 'auto', x: 150, baan: 'parkeer' }, { soort: 'auto', x: 245, baan: 'parkeer' }, { soort: 'voetganger', x: 197, baan: 'parkeer', richting: 'n', jij: true }, { soort: 'auto', x: 90, baan: 'rechts' }] } }], a: 0, u: 'Tussen geparkeerde auto\'s zie je het verkeer slecht. En de auto\'s zien jou niet. Steek over bij een zebrapad.' },
    { k: 'x3', t: 'in', v: 'Je kijkt links, rechts en dan weer …', a: ['links'], getal: false, u: 'Links, rechts en weer links. Verkeer van links rijdt het dichtst langs jou.' },
    { k: 'x4', t: 'klik', v: 'Tik op het kind op een gevaarlijke plek.', wat: 'het kind op de gevaarlijke plek', beeld: { weg: { parkeren: true, wie: [{ soort: 'auto', x: 140, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 210, baan: 'parkeer', kleur: '#127F76' }, { l: 'A', soort: 'voetganger', x: 175, baan: 'stoep', richting: 'n' }, { l: 'B', soort: 'voetganger', x: 340, baan: 'stoep', richting: 'n' }] } }, a: 'A', u: 'A staat tussen geparkeerde auto\'s. B kan vanaf zijn plek alles goed zien.' },
  ],
  '1L3': [
    { k: 'x1', t: 'wn', v: 'Auto\'s moeten stoppen bij een zebrapad. Dus je hoeft niet te kijken.', a: false, u: 'Auto\'s moeten stoppen, maar niet iedereen doet het. Kijk altijd eerst of ze echt stoppen.' },
    { k: 'x2', t: 'mm', v: 'Wie moeten jou laten oversteken op een zebrapad?', o: ['Auto\'s', 'Fietsers', 'Een tram', 'Niemand'], a: [0, 1, 2], u: 'Auto\'s, fietsers en trams moeten stoppen. Ook brommers en bussen. Maar een tram remt slecht. Pas dus extra op bij trams.' },
    { k: 'x3', t: 'in', v: 'Je mag oversteken. Welke kleur heeft het voetgangerslicht?', a: ['groen'], getal: false, u: 'Bij groen mag je oversteken. Kijk dan toch of afslaande auto\'s stoppen.' },
  ],
  '1S1': [
    { k: 'x1', t: 'in', v: 'Een reflector werkt als er … op schijnt.', sub: 'Typ één woord.', a: ['licht', 'een lamp', 'lamp', 'lampen'], getal: false, u: 'Een lamp laat reflectoren oplichten. Ze werken dus in het donker.' },
    { k: 'x2', t: 'mm', v: 'Hoe word je in het donker goed gezien?', o: ['Reflectoren', 'Lichte kleren', 'Een hesje met reflecterende strepen', 'Een zwarte jas'], a: [0, 1, 2], u: 'Licht en reflecterend valt op. Een zwarte jas valt in het donker weg.' },
    { k: 'x3', t: 'klik', v: 'Het is donker. Tik op de fietser die het minst opvalt.', wat: 'de fietser die je slecht ziet', beeld: { weg: { nacht: true, fietspad: true, wie: [{ l: 'A', soort: 'fiets', x: 110, baan: 'fietspad', licht: true }, { l: 'B', soort: 'fiets', x: 270, baan: 'fietspad' }] } }, a: 'B', u: 'B heeft geen licht aan. In het donker zien auto\'s hem bijna niet.' },
  ],
  '1S2': [
    { k: 'x1', t: 'mk', v: 'Waar doe je je gordel om?', o: ['Voorin en achterin', 'Alleen voorin', 'Alleen op de snelweg'], a: 0, u: 'Ook achterin doe je altijd je gordel om. Ook bij een kort ritje.' },
    { k: 'x2', t: 'in', v: 'Tot welke lengte zit je op een zitverhoger?', sub: 'Tot … meter', eenheid: 'meter', a: ['1,35', '1.35', '1,35 m', '1,35m'], u: 'Ben je kleiner dan 1,35 meter? Dan zit je op een kinderzitje of zitverhoger. Dan zit de gordel goed.' },
    { k: 'x3', t: 'volg', v: 'Je gaat met de auto naar school. Zet in de goede volgorde.', o: ['Instappen aan de kant van de stoep', 'Je gordel omdoen', 'Wachten tot de auto stilstaat bij school', 'Uitstappen aan de kant van de stoep'], u: 'De gordel gaat om voordat jullie wegrijden. Stap pas uit als de auto stilstaat. Doe dat aan de kant van de stoep.' },
  ],
  '1F1': [
    { k: 'x1', t: 'mm', v: 'Wat moet er op je fiets zitten?', o: ['Een bel', 'Remmen die het goed doen', 'Een rode reflector achter', 'Een toeter'], a: [0, 1, 2], u: 'Een bel, goede remmen en reflectoren zijn verplicht. Een toeter hoeft niet.' },
    { k: 'x2', t: 'in', v: 'Welke kleur heeft je achterlamp?', a: ['rood'], getal: false, u: 'Achter zit een rode lamp. Voor zit een witte of gele lamp.' },
    { k: 'x3', t: 'in', v: 'Welke kleur hebben de reflectoren op je trappers?', a: ['geel', 'oranje', 'oranjegeel', 'geel of oranje', 'ambergeel', 'amber', 'oranje of geel'], getal: false, u: 'Reflectoren op je trappers zijn geel of oranje. Ze vallen goed op.' },
  ],
  '1B1': [
    { k: 'x1', t: 'wn', v: 'Een rond blauw bord zegt wat moet.', a: true, u: 'Rond en blauw: dat moet. Rond met een rode rand: dat mag niet.' },
    { k: 'x2', t: 'mm', v: 'Welke borden waarschuwen je? Kies ze allemaal.', o: ['bord:let-op-kinderen', 'bord:let-op-zebra', 'bord:fietspad', 'bord:verboden-fietsers'], a: [0, 1], u: 'Waarschuwingsborden zijn driehoekig met een rode rand.' },
    { k: 'x3', t: 'in', v: 'Welke vorm heeft een bord dat je waarschuwt?', a: ['driehoek', 'driehoekig', 'een driehoek', 'driehoeken'], getal: false, u: 'Een driehoek met rode rand zegt: let op!' },
  ],
  // ---------- niveau 2 ----------
  '2F1': [
    { k: 'x1', t: 'pl', v: 'Je fietst met vrienden op de weg. Hoe mag dat?', beelden: [{ weg: { kader: [100, 56, 200, 96], wie: [{ soort: 'fiets', x: 200, baan: 'rechts', dy: 8 }, { soort: 'fiets', x: 200, baan: 'rechts', dy: -8, kleur: '#C8651A' }, { soort: 'fiets', x: 150, baan: 'rechts', dy: 8, kleur: '#6544B8' }] } }, { weg: { kader: [100, 56, 200, 96], wie: [{ soort: 'fiets', x: 200, baan: 'rechts', dy: 14 }, { soort: 'fiets', x: 200, baan: 'rechts', dy: 0, kleur: '#C8651A' }, { soort: 'fiets', x: 200, baan: 'rechts', dy: -14, kleur: '#6544B8' }] } }], a: 0, u: 'Met z\'n tweeën naast elkaar mag, als je niemand hindert. Met drie naast elkaar mag nooit.' },
    { k: 'x2', t: 'in', v: 'Met hoeveel mensen mag je hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Twee naast elkaar mag, als je anderen niet hindert.' },
    { k: 'x3', t: 'klik', v: 'Er is een fietspad. Tik op de fietser die op de goede plek fietst.', wat: 'de goede fietser', beeld: { weg: { fietspad: true, borden: [{ id: 'fietspad', x: 30 }], wie: [{ l: 'A', soort: 'fiets', x: 120, baan: 'fietspad' }, { l: 'B', soort: 'fiets', x: 230, baan: 'rechts', dy: 10 }, { l: 'C', soort: 'fiets', x: 330, baan: 'stoep' }] } }, a: 'A', u: 'Met het blauwe bord moet je op het fietspad fietsen. Op de rijbaan en de stoep hoor je niet.' },
  ],
  '2F2': [
    { k: 'x1', t: 'volg', v: 'Je gaat linksaf. Zet in de goede volgorde.', o: ['Achterom kijken', 'Je linkerhand uitsteken', 'Een stukje naar het midden van de weg gaan', 'Tegemoetkomend verkeer dat rechtdoor gaat laten gaan', 'Met twee handen aan het stuur afslaan'], u: 'Eerst kijken, dan je hand uit en voorsorteren. Laat het verkeer gaan en sla af met twee handen.' },
    { k: 'x2', t: 'mk', v: 'Je gaat afslaan. Wanneer steek je je hand uit?', o: ['Voor je de bocht maakt', 'Tijdens de hele bocht', 'Pas na de bocht'], a: 0, u: 'Je steekt je hand uit vóór de bocht. In de bocht heb je twee handen nodig om te sturen.' },
    { k: 'x3', t: 'mm', v: 'Wat doe je voordat je rechtsaf slaat?', o: ['Achterom kijken', 'Je rechterhand uitsteken', 'Je linkerhand uitsteken', 'Hard bellen'], a: [0, 1], u: 'Rechtsaf: je kijkt achterom en steekt je rechterhand uit.' },
  ],
  '2B1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag je hier hoogstens?', beeld: { bord: 'max30' }, eenheid: 'km per uur', a: ['30'], u: 'Het getal op dit bord is de hoogste snelheid.' },
    { k: 'x2', t: 'mk', v: 'Wat vertelt een rond bord met een rode rand?', o: ['Wat niet mag', 'Wat je moet doen', 'Waar je naartoe gaat'], a: 0, u: 'Een rond bord met een rode rand is een verbodsbord. Het zegt wat niet mag.' },
    { k: 'x3', t: 'mm', v: 'Welke borden zeggen wat niet mag? Kies ze allemaal.', o: ['bord:verboden-fietsers', 'bord:inrijden-verboden', 'bord:fietspad', 'bord:rechtdoor'], a: [0, 1], u: 'Verbodsborden hebben rood. Blauwe ronde borden zijn gebodsborden: dat moet.' },
  ],
  '2B2': [
    { k: 'x1', t: 'volg', v: 'Het verkeerslicht springt van groen naar rood. Welke kleuren zie je na elkaar?', o: ['Groen', 'Oranje', 'Rood'], u: 'Na groen komt oranje (geel) en daarna rood.' },
    { k: 'x2', t: 'wn', v: 'Knippert het oranje licht? Dan gelden de gewone voorrangsregels.', a: true, u: 'Een knipperend oranje licht zegt: let extra op. Wie voorrang heeft, bepalen de borden en de gewone regels.' },
    { k: 'x3', t: 'klik', v: 'Tik op wie nu mag rijden.', wat: 'wie mag rijden', beeld: { kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' }, wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'w', naar: 'rd', kleur: '#E0322F' }] } }, a: 'B', u: 'B heeft groen licht. A heeft rood en wacht voor de streep.' },
  ],
  '2V1': [
    { k: 'x1', t: 'wn', v: 'Op een gelijkwaardig kruispunt gaat een fietser van rechts voor een auto.', a: true, u: 'Rechts gaat voor geldt voor iedereen. Ook een fietser van rechts gaat voor.' },
    { k: 'x2', t: 'in', v: 'Een kruispunt heeft geen borden, haaientanden of lichten. Verkeer van … gaat voor.', a: ['rechts'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
  ],
  '2V2': [
    { k: 'x1', t: 'pl', v: 'In welk plaatje moet de auto voorrang geven?', beelden: [{ kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ soort: 'auto', van: 'o', naar: 'rd', kleur: '#2F6FB3' }] } }, { kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }] } }], a: 0, u: 'Bij de auto in het goede plaatje liggen haaientanden. Hij moet voorrang geven. De andere auto rijdt op de voorrangsweg.' },
    { k: 'x2', t: 'mm', v: 'Waaraan zie je dat jij voorrang moet geven?', o: ['Haaientanden voor je op de weg', 'Een bord met een omgekeerde driehoek', 'Een stopbord', 'Een blauw bord met een fiets'], a: [0, 1, 2], u: 'Haaientanden, een omgekeerde driehoek en een stopbord zeggen allemaal: voorrang geven.' },
  ],
  '2S1': [
    { k: 'x1', t: 'wn', v: 'Fiets je met de klas? Dan let alleen de begeleider op het verkeer.', a: false, u: 'De begeleider zegt wat de groep doet. Maar je let ook zelf op het verkeer.' },
    { k: 'x2', t: 'mm', v: 'Wat doe je als je met de klas fietst?', o: ['Twee naast elkaar fietsen', 'Afstand houden van de fiets voor je', 'Luisteren naar de begeleider', 'Met z\'n drieën naast elkaar fietsen'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Drie naast elkaar mag niet.' },
  ],
  // ---------- niveau 3 ----------
  '3B1': [
    { k: 'x1', t: 'mk', v: 'Wat doe je altijd bij een stopbord?', o: ['Helemaal stoppen', 'Langzaam doorrijden', 'Alleen even kijken'], a: 0, u: 'Bij een stopbord stop je altijd helemaal, ook als er niemand aankomt. Daarna geef je voorrang.' },
    { k: 'x2', t: 'mm', v: 'Welke borden geven informatie? Kies ze allemaal.', o: ['bord:doodlopend', 'bord:bushalte', 'bord:stop', 'bord:inhaalverbod'], a: [0, 1], u: 'Blauwe rechthoekige borden geven informatie, zoals een doodlopende weg of een bushalte.' },
    { k: 'x3', t: 'in', v: 'Je ziet een bord met een omgekeerde driehoek. Je moet voorrang …', a: ['geven', 'verlenen', 'geef', 'geeft'], getal: false, u: 'Het bord met de omgekeerde driehoek betekent: voorrang geven (verlenen).' },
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
    { k: 'x2', t: 'mk', v: 'Een verkeersbrigadier bij school stopt het verkeer. Wat doe jij?', o: ['Je doet wat de brigadier zegt', 'Je fietst gewoon door', 'Je kijkt alleen naar het licht'], a: 0, u: 'Een verkeersbrigadier mag het verkeer regelen. Je moet doen wat de brigadier zegt.' },
  ],
  '3F1': [
    { k: 'x1', t: 'pl', v: 'Jij haalt een fietser in. Welk plaatje is goed?', beelden: [{ weg: { kader: [110, 50, 200, 100], wie: [{ soort: 'fiets', x: 220, baan: 'rechts', dy: 8, kleur: '#C8651A' }, { soort: 'fiets', x: 195, baan: 'rechts', dy: -12, jij: true, pijl: 'rd', ldy: -40 }] } }, { weg: { kader: [110, 50, 200, 100], wie: [{ soort: 'fiets', x: 220, baan: 'rechts', dy: -8, kleur: '#C8651A' }, { soort: 'fiets', x: 195, baan: 'rechts', dy: 12, jij: true, pijl: 'rd' }] } }], a: 0, u: 'Inhalen doe je links. Kijk eerst achterom en steek je hand uit.' },
    { k: 'x2', t: 'mm', v: 'Wanneer haal je NIET in?', o: ['Vlak voor een kruispunt', 'Vlak voor een oversteekplaats', 'Als je niet ver genoeg vooruit kunt kijken', 'Op een recht, rustig fietspad'], a: [0, 1, 2], u: 'Op een recht, rustig fietspad kan inhalen veilig. Bij kruispunten, oversteekplaatsen en slecht zicht niet.' },
    { k: 'x3', t: 'volg', v: 'Je haalt een fietser in. Zet in de goede volgorde.', o: ['Achterom kijken', 'Richting aangeven', 'Links inhalen met ruimte', 'Weer rechts gaan fietsen'], u: 'Kijk eerst en geef je richting aan. Haal links in met ruimte en ga daarna weer rechts fietsen.' },
  ],
  '3L1': [
    { k: 'x1', t: 'wn', v: 'Je stapt uit de bus. Je steekt meteen voor de bus langs over.', a: false, u: 'Wacht tot de bus weg is. Dan kun je de weg goed zien en zien anderen jou.' },
    { k: 'x2', t: 'volg', v: 'Je stapt uit de bus en moet oversteken. Zet in de goede volgorde.', o: ['Uitstappen', 'Wachten tot de bus weg is', 'Kijken naar links, rechts en weer links', 'Oversteken'], u: 'Eerst wacht je tot de bus weg is. Dan kijk je goed en steek je over.' },
  ],
  // ---------- niveau 4 ----------
  '4F1': [
    { k: 'x1', t: 'wn', v: 'De snelste route naar school is altijd de veiligste.', a: false, u: 'Een iets langere route over fietspaden en rustige wegen is vaak veiliger.' },
    { k: 'x2', t: 'mm', v: 'Wat maakt een schoolroute veiliger?', o: ['Fietspaden', 'Kruispunten met verkeerslichten', 'Rustige wegen', 'Zo kort mogelijk, ook door drukke straten'], a: [0, 1, 2], u: 'Fietspaden, lichten en rustige wegen maken je route veiliger.' },
    { k: 'x3', t: 'volg', v: 'Je bereidt je nieuwe schoolroute voor. Zet in de goede volgorde.', o: ['De route uitzoeken op de kaart', 'De route samen met je ouder fietsen', 'Na het fietsen praten over wat lastig was', 'Op de eerste schooldag op tijd weggaan'], u: 'Uitzoeken, samen fietsen, napraten. En op tijd weg, want wie haast heeft, neemt meer risico.' },
  ],
  '4F2': [
    { k: 'x1', t: 'mk', v: 'Hoe moeten je fietslampen branden?', o: ['Gewoon aan, niet knipperen', 'Knipperend, dat valt op', 'Alleen het achterlicht aan'], a: 0, u: 'Fietslampen mogen niet knipperen. Ze moeten gewoon branden, voor wit of geel en achter rood.' },
    { k: 'x2', t: 'mm', v: 'Waar kun je bij regen makkelijk uitglijden?', o: ['Natte bladeren', 'Tramrails', 'Witte strepen', 'Een stoeprand die je recht oprijdt'], a: [0, 1, 2], u: 'Natte bladeren, tramrails en witte strepen zijn glad. Rem eerder en rustiger.' },
  ],
  '4S1': [
    { k: 'x1', t: 'wn', v: 'Tijdens het fietsen je telefoon vasthouden is verboden.', a: true, u: 'Een telefoon vasthouden op de fiets is verboden. Je krijgt er een boete voor.' },
    { k: 'x2', t: 'mm', v: 'Je wilt een appje lezen. Wat is veilig?', o: ['Stoppen op een veilige plek', 'Wachten tot je er bent', 'Lezen terwijl je fietst', 'Snel lezen als het licht groen is'], a: [0, 1], u: 'Stop op een veilige plek of wacht tot je er bent.' },
  ],
  '4S2': [
    { k: 'x1', t: 'volg', v: 'Je gaat met de bus. Zet in de goede volgorde.', o: ['Op tijd bij de halte zijn', 'Wachten op een veilige afstand', 'Mensen eerst laten uitstappen', 'Instappen en inchecken'], u: 'Op tijd zijn, veilig wachten, eerst uitstappen laten en dan instappen.' },
    { k: 'x2', t: 'wn', v: 'Is de trein er nog niet? Dan mag je op het perron over de lijn staan.', a: false, u: 'Je blijft altijd achter de lijn. Een trein komt snel en zuigt lucht mee.' },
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
    { k: 'x3', t: 'wn', v: 'Na het gebruik van drugs mag je gewoon fietsen. Het verbod geldt alleen voor auto\'s.', a: false, u: 'Rijden met drugs op is verboden als je daardoor niet goed kunt rijden. Dat geldt ook op de fiets.' },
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
    { k: 'x4', t: 'volg', v: 'Zet van langzaam naar snel: hoe hard mag een auto hier meestal?', o: ['Woonerf', 'Zone 30', 'Binnen de bebouwde kom', 'Buiten de bebouwde kom', 'Autosnelweg'], u: 'Woonerf: hooguit 15. Dan 30, 50, 80 en op de autosnelweg het hardst.' },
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
    { k: 'x1', t: 'pl', v: 'Midden op de weg staat een doorgetrokken streep. Welk plaatje is goed?', beelden: [{ weg: { middenstreep: 'doorgetrokken', wie: [{ soort: 'vrachtwagen', x: 250, baan: 'rechts' }, { soort: 'brommer', x: 150, baan: 'rechts', jij: true }] } }, { weg: { middenstreep: 'doorgetrokken', wie: [{ soort: 'vrachtwagen', x: 250, baan: 'rechts' }, { soort: 'brommer', x: 230, baan: 'links', jij: true, pijl: 'rd' }] } }], a: 0, u: 'Een doorgetrokken streep mag je nooit over. Een onderbroken streep wel, als het veilig is.' },
    { k: 'x2', t: 'mm', v: 'Bij welke borden moet je voorrang verlenen?', o: ['bord:voorrang-geven', 'bord:stop', 'bord:voorrangsweg', 'bord:einde-voorrangsweg'], a: [0, 1], u: 'De omgekeerde driehoek en het stopbord: voorrang verlenen. Bij het stopbord ook stilstaan.' },
  ],
  '6M3': [
    { k: 'x1', t: 'in', v: 'Hoeveel seconden afstand houd je minstens tot je voorganger?', eenheid: 'seconden', a: ['2', 'twee'], u: 'Minstens twee seconden, en bij regen meer.' },
    { k: 'x2', t: 'in', v: 'Je rijdt twee keer zo hard. Hoeveel keer zo lang is je remweg ongeveer?', eenheid: 'keer', a: ['4', 'vier'], u: 'Twee keer zo hard is ongeveer vier keer zo\'n lange remweg.' },
    { k: 'x3', t: 'volg', v: 'Je ziet een kind bij een bal langs de weg. Zet in de goede volgorde.', o: ['Je ziet mogelijk gevaar', 'Je laat je gas los', 'Het kind loopt de weg op', 'Je remt'], u: 'Mogelijk gevaar: gas los. Wordt het gevaar echt: remmen.' },
    { k: 'x4', t: 'wn', v: 'Rijd je twee keer zo hard, dan is je remweg ongeveer twee keer zo lang.', a: false, u: 'De remweg wordt ongeveer vier keer zo lang.' },
  ],
  '6S1': [
    { k: 'x1', t: 'in', v: 'Hoeveel promille alcohol mag een beginnende bestuurder hoogstens in zijn bloed hebben?', eenheid: 'promille', a: ['0,2', '0.2'], u: 'Als beginnende bestuurder is de grens 0,2 promille. Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner. Met rijbewijs B is het 5 jaar.' },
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
    { k: 'y1', t: 'pl', v: 'Er is een stoep. Waar loop je?', beelden: [{ weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 200, baan: 'stoep-boven', richting: 'o', jij: true }, { soort: 'auto', x: 125, baan: 'rechts' }] } }, { weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 200, baan: 'links', dy: -12, richting: 'o', jij: true }, { soort: 'auto', x: 300, baan: 'links', richting: 'w' }] } }], a: 0, u: 'De stoep is voor voetgangers. Daar ben je veilig.' },
    { k: 'y2', t: 'in', v: 'Je loopt op de stoep. Voor wie is de stoep?', sub: 'Typ één woord.', a: ['voetgangers', 'voetganger', 'lopers', 'mensen die lopen'], getal: false, u: 'De stoep is voor voetgangers: mensen die lopen.' },
    { k: 'y3', t: 'mk', v: 'Een auto komt uit een uitrit. Hij rijdt over de stoep. Wat doe je?', o: ['Wachten tot hij weg is', 'Snel langs de voorkant lopen', 'Zwaaien en doorlopen'], a: 0, u: 'Een bestuurder in een uitrit ziet je slecht. Wacht even.' },
  ],
  '1L3': [
    { k: 'y1', t: 'volg', v: 'Je steekt over bij een zebrapad. Zet in de goede volgorde.', o: ['Stoppen bij de stoeprand', 'Kijken of de auto\'s stoppen', 'Oversteken en blijven kijken'], u: 'Eerst stoppen. Dan kijken of de auto\'s echt stoppen. Pas dan steek je over.' },
    { k: 'y2', t: 'wn', v: 'Je bent halverwege en het licht wordt rood. Dan loop je rustig door.', a: true, u: 'Ben je al op weg? Loop dan rustig door naar de overkant. Ga niet terug en ga niet rennen.' },
    { k: 'y3', t: 'mk', v: 'Bij het voetgangerslicht zit een knop. Waarvoor is die?', o: ['Zodat het licht weet dat je er bent', 'Zodat de auto\'s harder gaan', 'Zodat het licht altijd groen blijft'], a: 0, u: 'Met de knop zeg je: ik wil oversteken. Wacht daarna op groen.' },
  ],
  '1L2': [
    { k: 'y1', t: 'mm', v: 'Waar steek je veilig over? Kies alles wat klopt.', o: ['Bij een zebrapad', 'Bij een voetgangerslicht', 'Op een plek waar je ver kunt kijken', 'Vlak na een bocht'], a: [0, 1, 2], u: 'Bij een zebrapad of een voetgangerslicht. Of waar je ver kunt kijken. Na een bocht zien auto\'s je te laat.' },
  ],
  '1F1': [
    { k: 'y1', t: 'wn', v: 'Een fiets zonder bel mag de weg op.', a: false, u: 'Een fiets moet een goede bel hebben.' },
    { k: 'y2', t: 'mm', v: 'Wat controleer je voor je gaat fietsen? Kies alles wat klopt.', o: ['Je remmen', 'Je lampen', 'Je banden', 'De kleur van je fiets'], a: [0, 1, 2], u: 'Remmen, lampen en banden moeten in orde zijn. De kleur maakt niet uit.' },
  ],
  '1S1': [
    { k: 'y1', t: 'in', v: 'Het is donker. Wat draag je, zodat auto\'s je goed zien?', sub: 'Typ één woord.', a: ['reflectoren', 'reflector', 'fluohesje', 'reflectievest', 'een reflectievest', 'veiligheidshesje', 'veiligheidsvest', 'een veiligheidsvest', 'hesjes', 'lichte kleding', 'reflectie', 'hesje', 'een hesje', 'lichte kleren', 'licht'], getal: false, u: 'Reflectoren, lichte kleren of een hesje met strepen. Dan zien bestuurders je op tijd.' },
    { k: 'y2', t: 'wn', v: 'Zie jij een auto? Dan ziet de bestuurder jou altijd.', a: false, u: 'Een auto is groot en makkelijk te zien. Jij bent klein, dus hij kan jou missen. Kijk of hij je echt ziet.' },
    { k: 'y3', t: 'mm', v: 'Wanneer zien bestuurders jou slecht? Kies alles wat klopt.', o: ['In het donker', 'In de mist', 'Als je tussen auto\'s staat', 'Op een zonnige, lege stoep'], a: [0, 1, 2], u: 'In donker en mist val je slecht op. Tussen geparkeerde auto\'s ook.' },
    { k: 'y4', t: 'mk', v: 'Je bent klein en staat achter een busje. Kan de bestuurder je zien?', o: ['Nee, het busje staat ervoor', 'Ja, bestuurders zitten hoog', 'Ja, als je stilstaat'], a: 0, u: 'Achter een busje of auto ben je onzichtbaar. Ga staan waar je ver kunt kijken.' },
  ],
  '1S2': [
    { k: 'y1', t: 'pl', v: 'Je stapt uit de auto. Welk plaatje is goed?', beelden: [{ weg: { kader: [60, 30, 280, 160], parkeren: true, wie: [{ soort: 'auto', x: 200, baan: 'parkeer', kleur: '#6544B8', deur: 'stoep' }, { soort: 'fiets', x: 80, baan: 'rechts', dy: 12 }] } }, { weg: { kader: [60, 30, 280, 160], parkeren: true, wie: [{ soort: 'auto', x: 200, baan: 'parkeer', kleur: '#6544B8', deur: true }, { soort: 'fiets', x: 80, baan: 'rechts', dy: 12 }] } }], a: 0, u: 'Aan de stoepkant stap je veilig uit. Aan de andere kant rijdt het verkeer.' },
    { k: 'y2', t: 'mk', v: 'Hoe zit de gordel goed?', o: ['Over je schouder en heup', 'Onder je arm en over je buik', 'Over je nek en je buik'], a: 0, u: 'De gordel loopt over je schouder. Onderaan zit hij laag op je heup. Niet langs je nek.' },
    { k: 'y3', t: 'wn', v: 'Sta je in de bus? Houd je dan vast.', a: true, u: 'Een bus kan hard remmen of draaien. Houd je dus goed vast.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je in de auto? Kies alles wat klopt.', o: ['Je gordel om', 'Rustig blijven zitten', 'Niet aan de bestuurder trekken', 'Je hoofd uit het raam'], a: [0, 1, 2], u: 'Doe je gordel om en zit rustig. De bestuurder moet goed kunnen opletten.' },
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
    { k: 'y1', t: 'mk', v: 'Je fietst in een groep. Op wie let je?', o: ['Op het verkeer om je heen', 'Alleen op de fietser voor je', 'Alleen op de juf of meester'], a: 0, u: 'In een groep let je zelf ook op. Kijk naar al het verkeer om je heen.' },
    { k: 'y2', t: 'mm', v: 'Wat doe je als je met de klas fietst? Kies alles wat klopt.', o: ['Hooguit twee naast elkaar', 'Afstand houden', 'Luisteren naar de begeleider', 'Inhalen in de bocht'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Inhalen in een bocht is gevaarlijk.' },
    { k: 'y3', t: 'in', v: 'Met hoeveel mensen mag je in een groep hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Ook in een groep: hooguit twee naast elkaar.' },
    { k: 'y4', t: 'volg', v: 'De groep steekt een drukke weg over. Zet in de goede volgorde.', o: ['Iedereen stopt aan de kant', 'De begeleider kijkt of het veilig is', 'De groep steekt samen over'], u: 'Eerst stoppen, dan kijkt de begeleider. Pas als het veilig is, steekt de hele groep over.' },
    { k: 'y5', t: 'mk', v: 'Je ketting loopt eraf tijdens de fietstocht. Wat doe je?', o: ['Arm opsteken, aan de kant stoppen', 'Meteen stoppen, precies waar je bent', 'Doortrappen tot de hele groep stopt'], a: 0, u: 'Laat zien dat je stopt en ga aan de kant. Zo rijdt niemand tegen je aan.' },
    { k: 'y6', t: 'wn', v: 'Een fluohesje helpt de groep om goed op te vallen.', a: true, u: 'Een fel hesje valt overdag goed op. Met reflecterende strepen ook in het donker.' },
  ],
  // ---------- niveau 3: groep 7 ----------
  '3S2': [
    { k: 'y1', t: 'volg', v: 'Wat gaat voor? Zet van belangrijkst naar minst belangrijk.', o: ['Een verkeersregelaar of agent', 'Verkeerslichten', 'Verkeersborden', 'De gewone regels'], u: 'Eerst de agent of verkeersregelaar, dan de lichten. Daarna de borden en dan de gewone regels.' },
    { k: 'y2', t: 'wn', v: 'Een agent steekt zijn hand op terwijl jij groen hebt. Dan stop je.', a: true, u: 'De aanwijzing van een agent gaat voor het verkeerslicht.' },
    { k: 'y3', t: 'mk', v: 'De lichten zijn uit. Er liggen haaientanden voor jou. Wat geldt?', o: ['De haaientanden', 'Rechts gaat voor', 'Wie het eerst is'], a: 0, u: 'Werken de lichten niet? Dan kijk je naar de borden en haaientanden.' },
    { k: 'y4', t: 'in', v: 'Wie gaat voor op een kruispunt zonder borden, lichten of agent? Verkeer van …', sub: 'Typ links of rechts.', a: ['rechts'], getal: false, u: 'Zonder borden, lichten of agent geldt: rechts gaat voor.' },
    { k: 'y5', t: 'mm', v: 'Wie mag jou in het verkeer aanwijzingen geven? Kies alles wat klopt.', o: ['Een politieagent', 'Een verkeersregelaar', 'Een klaar-over bij school', 'Een voorbijganger'], a: [0, 1, 2], u: 'Agenten, verkeersregelaars en klaar-overs mogen het verkeer regelen. Een voorbijganger niet.' },
  ],
  '3F1': [
    { k: 'y1', t: 'in', v: 'Aan welke kant haal je een fietser in?', sub: 'Typ links of rechts.', a: ['links'], getal: false, u: 'Inhalen doe je links. Kijk eerst achterom.' },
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
    { k: 'y4', t: 'in', v: 'Je bent laat vertrokken en hebt haast. Typ het woord dat ontbreekt.', sub: 'Met haast neem je sneller r…', a: ['risico\'s', 'risicos', 'risico'], getal: false, u: 'Met haast neem je sneller risico\'s. Ga dus op tijd weg.' },
  ],
  '4F2': [
    { k: 'y1', t: 'mk', v: 'Het is mistig, maar het is overdag. Wat doe je met je fietslampen?', o: ['Je zet ze aan', 'Je laat ze uit', 'Je laat ze knipperen'], a: 0, u: 'Bij slecht zicht, zoals mist, moeten je lampen aan. Ook als het licht is.' },
    { k: 'y2', t: 'mm', v: 'Wat helpt als het glad is? Kies alles wat klopt.', o: ['Rustiger fietsen', 'Eerder remmen', 'Niet scherp sturen', 'Hard remmen met je voorrem'], a: [0, 1, 2], u: 'Rustig fietsen, vroeg remmen en zacht sturen. Hard remmen met je voorrem laat je onderuitgaan.' },
    { k: 'y3', t: 'in', v: 'Welke kleur heeft de lamp voor op je fiets?', sub: 'Typ wit of geel.', a: ['wit', 'geel', 'wit of geel'], getal: false, u: 'Voor: wit of geel. Achter: rood.' },
    { k: 'y4', t: 'mk', v: 'Het is donker en je lamp is kapot. Wat is verstandig?', o: ['Lopen met je fiets aan de hand', 'Fietsen, met reflectoren gaat het wel', 'Extra hard fietsen, dan ben je er snel'], a: 0, u: 'Zonder licht ben je in het donker slecht te zien. Loop met je fiets of regel een lampje.' },
  ],
  '4S1': [
    { k: 'y1', t: 'wn', v: 'Op de fiets mag je je telefoon in je hand houden als je belt.', a: false, u: 'Sinds 2019 mag je op de fiets geen telefoon vasthouden. In een houder mag wel.' },
    { k: 'y2', t: 'mm', v: 'Wat leidt je af op de fiets? Kies alles wat klopt.', o: ['Een berichtje lezen', 'Harde muziek in beide oren', 'Druk praten en omkijken', 'Op de weg letten'], a: [0, 1, 2], u: 'Een telefoon, harde muziek en druk praten halen je aandacht van de weg.' },
    { k: 'y3', t: 'mk', v: 'Je vriend zit op zijn telefoon terwijl jullie fietsen. Wat zeg je?', o: ['Doe dat straks, als je stilstaat', 'Laat mij ook even meekijken, leuk', 'Niets, het is zijn eigen keuze'], a: 0, u: 'Een vriend waarschuwen is echte vriendschap. Een berichtje kan wachten.' },
    { k: 'y4', t: 'in', v: 'Je fietst 18 km per uur: 5 meter per seconde. Je kijkt 3 seconden naar je telefoon. Hoeveel meter fiets je blind?', eenheid: 'meter', a: ['15'], getal: true, u: '3 seconden keer 5 meter is 15 meter. Zonder naar de weg te kijken.' },
    { k: 'y5', t: 'wn', v: 'Met één oortje in hoor je het verkeer beter dan met twee.', a: true, u: 'Met één oor vrij hoor je bellen, toeters en sirenes beter. Zet het geluid ook zachter.' },
  ],
  '4S2': [
    { k: 'y1', t: 'wn', v: 'Je mag over het spoor lopen als je geen trein ziet.', a: false, u: 'Over het spoor lopen is verboden en levensgevaarlijk. Een trein is stil en snel. Gebruik de overgang of tunnel.' },
    { k: 'y2', t: 'volg', v: 'Je reist met de bus. Zet in de goede volgorde.', o: ['Inchecken met je pas', 'Gaan zitten of je vasthouden', 'Op de knop drukken voor je halte', 'Uitchecken als je uitstapt'], u: 'Inchecken, zitten of vasthouden, op tijd op de knop drukken en uitchecken bij het uitstappen.' },
    { k: 'y3', t: 'mk', v: 'Je stapt uit de bus en wilt oversteken. Wanneer steek je over?', o: ['Als de bus is weggereden', 'Vlak voor de bus langs, hij staat stil', 'Vlak achter de bus langs, daar is ruimte'], a: 0, u: 'Wacht tot de bus weg is. Dan zie jij het verkeer en ziet het verkeer jou.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je bij een spoorwegovergang? Kies alles wat klopt.', o: ['Stoppen als de lichten knipperen', 'Wachten tot de bomen open en de lichten uit zijn', 'Na een trein kijken of er een tweede komt', 'Snel onder de bomen door'], a: [0, 1, 2], u: 'Knipperen de lichten? Dan stop je. Ook als de bomen nog open zijn. Er kan ook een tweede trein komen.' },
    { k: 'y5', t: 'in', v: 'Hoe heet de lijn op het perron waarachter je wacht? De … lijn', sub: 'Typ de kleur.', a: ['witte', 'wit', 'gele', 'geel'], getal: false, u: 'Je wacht achter de lijn, ver van de rand van het perron. Die lijn is vaak wit of geel.' },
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
    { k: 'y1', t: 'mk', v: 'Een klein ongeluk: geen gewonden en geen gevaar. Wie bel je?', o: ['De politie op 0900-8844', 'Het alarmnummer 112', 'Niemand, je rijdt door'], a: 0, u: '112 is alleen voor spoed. Zonder gewonden en zonder gevaar bel je de politie op 0900-8844.' },
    { k: 'y2', t: 'mm', v: 'Wat vertel je als je 112 belt? Kies alles wat klopt.', o: ['Waar het ongeluk is', 'Wat er is gebeurd', 'Hoeveel gewonden er zijn', 'Hoe laat je thuis moet zijn'], a: [0, 1, 2], u: 'Zeg waar je bent, wat er is gebeurd en hoeveel mensen gewond zijn. Volg dan de vragen.' },
    { k: 'y3', t: 'wn', v: 'Een gewonde verplaats je alleen als het daar gevaarlijk is.', a: true, u: 'Verplaats een gewonde niet, tenzij hij daar gevaar loopt. Bijvoorbeeld midden op een drukke weg.' },
    { k: 'y4', t: 'mk', v: 'Iemand is gevallen en heeft pijn aan zijn been. Wat doe je eerst?', o: ['Kijken of het veilig is', 'Hem meteen laten opstaan', 'Snel verder fietsen'], a: 0, u: 'Eerst je eigen veiligheid en die van de gewonde. Daarna help je of bel je hulp.' },
  ],
  '5S4': [
    { k: 'y1', t: 'wn', v: 'Fietsers en voetgangers raken bij een botsing sneller gewond dan mensen in een auto.', a: true, u: 'Zij hebben geen kreukelzone. Daarom heten ze kwetsbare verkeersdeelnemers.' },
    { k: 'y2', t: 'mm', v: 'Hoe houd je rekening met anderen? Kies alles wat klopt.', o: ['Ruimte geven aan een oudere voetganger', 'Bellen als iemand je niet hoort aankomen', 'Rustig blijven bij een fout van een ander', 'Op de stoep fietsen als het druk is'], a: [0, 1, 2], u: 'Ruimte geven, laten horen dat je eraan komt en rustig blijven. Op de stoep fietsen mag niet.' },
    { k: 'y3', t: 'mk', v: 'Een kind steekt plotseling over. Jij hebt voorrang. Wat doe je?', o: ['Remmen, ook al heb je voorrang', 'Doorfietsen, jij hebt voorrang', 'Bellen en doorfietsen'], a: 0, u: 'Voorrang krijg je, je neemt het niet. Bij gevaar rem je altijd.' },
    { k: 'y4', t: 'in', v: 'Hoeveel verkeersdoden wil Nederland uiteindelijk per jaar?', a: ['0', 'nul', 'geen'], getal: false, u: 'Het doel is nul verkeersdoden. Iedereen helpt daaraan mee.' },
    { k: 'y5', t: 'wn', v: 'Als jij voorrang hebt, hoef je niet meer op te letten.', a: false, u: 'Je blijft altijd opletten. Een ander kan een fout maken.' },
  ],
  // ---------- niveau 6: brommer en scooter ----------
  '6M1': [
    { k: 'y1', t: 'in', v: 'Welke kleur heeft het kenteken van een snorfiets?', a: ['blauw'], getal: false, u: 'Snorfiets: blauw kenteken, hooguit 25 km per uur. Bromfiets: geel kenteken, hooguit 45 km per uur.' },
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
// Grote ronde 22-12: gaten in de inhoud. Fietsstraat (geen eigen bord in het RVV, dus de gewone regels) en e-step
// (bron: rijksoverheid.nl, elektrische step, gewijzigd 27-10-2026; minimumleeftijd 16 jaar voor een e-step zonder trapondersteuning
// (bijzondere bromfiets): art. 5 RVV 1990 (ingevoegd bij Stb. 2010, 803): jonger dan 16 niet op rijbaan of fietspad). De e-step valt onder de houdbaarheid van 5F1.
EXTRA['2F1'] = (EXTRA['2F1'] || []).concat([
  { k: 'fs1', t: 'mm', v: 'Wat geldt in een fietsstraat? Kies er twee.', o: ['Auto\'s mogen er ook rijden', 'De gewone verkeersregels gelden', 'Auto\'s zijn er verboden', 'Fietsers hebben altijd voorrang'], a: [0, 1], u: 'Een fietsstraat is ingericht voor fietsers. Auto\'s mogen er ook rijden. Voor de wet gelden de gewone regels. Fietsers hebben dus niet altijd voorrang.' },
]);
EXTRA['5F1'] = (EXTRA['5F1'] || []).concat([
  { k: 'es1', t: 'mm', v: 'Je wilt op een elektrische step zonder trappen de weg op. Wat moet? Kies er drie.', o: ['Hij is goedgekeurd en heeft een kenteken', 'Je hebt een WA-verzekering', 'Je bent minstens 16 jaar', 'Je hebt rijbewijs B', 'Je rijdt op de stoep'], a: [0, 1, 2], u: 'Alleen een goedgekeurde e-step met kenteken mag de weg op. Je moet minstens 16 jaar zijn en een WA-verzekering hebben. Op de stoep mag je niet rijden.' },
  { k: 'es2', t: 'mk', v: 'Je e-step uit de winkel is niet goedgekeurd. Waar mag je ermee rijden?', o: ['Op privéterrein', 'Op het fietspad', 'Op de rijbaan'], a: 0, u: 'Een e-step die niet is goedgekeurd, mag alleen op privéterrein, als de eigenaar het goedvindt. Niet op de openbare weg. Je kunt een boete krijgen en de step kan in beslag worden genomen.' },
]);
/* ===== Borden toepassen (ronde 28-12, panel Onderwijskwaliteit, akkoord Sander) =====
   Niet alleen "Wat betekent dit bord?", maar: je bent in een situatie met dit bord, wat doe je of wat mag je? */
const fietsBij = (bord, baan) => ({ weg: { fietspad: true, borden: [{ id: bord, x: 40 }], wie: [{ soort: 'fiets', x: 150, baan: baan || 'rechts', jij: true }] } });
const SITUATIE = {
  '1B1': [
    { k: 's1', t: 'in', v: 'Je fietst. Je ziet dit bord. Mag je hier fietsen?', sub: 'Typ ja of nee.', beeld: { bord: 'voetpad' }, a: ['nee'], getal: false, u: 'Dit bord zegt: voetpad. Hier loop je. Fietsen mag hier niet.' },
    { k: 's2', t: 'wn', v: 'Je loopt. Je ziet dit bord. Je mag hier lopen.', beeld: { bord: 'verboden-voetgangers' }, a: false, u: 'Dit bord zegt: lopen mag hier niet. Zoek een andere weg.' },
    { k: 's3', t: 'wn', v: 'Een auto ziet dit bord. Dan rijdt hij rustig.', beeld: { bord: 'let-op-kinderen' }, a: true, u: 'Hier kunnen kinderen de weg op komen. Een auto rijdt dan rustig.' },
    { k: 's4', t: 'wn', v: 'Je fietst. Je ziet dit bord. Je moet hier fietsen.', beeld: fietsBij('fietspad', 'fietspad'), a: true, u: 'Op dit blauwe bord staat een fiets. Hier fiets je.' },
    { k: 's5', t: 'in', v: 'Je ziet dit bord. Mag je hier op straat spelen?', sub: 'Typ ja of nee.', beeld: { bord: 'erf' }, a: ['ja'], getal: false, u: 'Dit is een woonerf. Daar mag je op straat spelen.' },
  ],
  '2B1': [
    { k: 's1', t: 'wn', v: 'Je fietst. Aan het begin van een straat staat dit bord. Er staat geen bordje onder. Je mag de straat in fietsen.', beeld: { bord: 'inrijden-verboden' }, a: false, u: 'Inrijden verboden geldt ook voor fietsers. Alleen een bordje eronder kan fietsers toelaten.' },
    { k: 's2', t: 'wn', v: 'Je fietst. Je ziet dit bord. Je mag hier fietsen.', beeld: { bord: 'verboden-brommers' }, a: true, u: 'Dit bord is alleen verboden voor bromfietsen. Fietsen mag wel.' },
    { k: 's3', t: 'mk', v: 'Je fietst op de weg. Naast de weg is een pad met dit bord. Waar fiets je?', beeld: fietsBij('fiets-bromfietspad', 'rechts'), o: ['Op het pad met het bord', 'Gewoon op de rijbaan', 'Op de stoep ernaast'], a: 0, u: 'Een verplicht fiets- en bromfietspad. Als fietser moet je daar fietsen.' },
    { k: 's4', t: 'in', v: 'Je fietst naar een kruispunt met dit bord. Welke kant mag je op?', sub: 'Typ links, rechts of rechtdoor.', beeld: { bord: 'rechtsaf' }, a: ['rechts', 'rechtsaf', 'naar rechts'], getal: false, u: 'Verplicht rechtsaf: je mag alleen naar rechts.' },
    { k: 's5', t: 'wn', v: 'Bij dit bord mag je vader even stoppen, zodat jij kunt uitstappen.', beeld: { bord: 'parkeerverbod' }, a: true, u: 'Bij een parkeerverbod mag je even stoppen. Iemand mag dan in- of uitstappen. Parkeren mag niet.' },
  ],
  '3B1': [
    { k: 's1', t: 'in', v: 'Je fietst op een weg met dit bord. Van rechts komt een auto uit de zijweg. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'zijweg' }, a: ['jij', 'ik'], getal: false, u: 'Dit bord zegt: jij rijdt op de weg met voorrang. De auto uit de zijweg moet wachten.' },
    { k: 's2', t: 'in', v: 'Je fietst langs dit bord. Bij het volgende kruispunt staan geen borden. Er komt een fietser van rechts. Wie gaat voor?', sub: 'Typ jij of de fietser.', beeld: { bord: 'einde-voorrangsweg' }, a: ['de fietser', 'fietser', 'de fietser van rechts'], getal: false, u: 'De voorrangsweg is voorbij. Zonder borden gaat verkeer van rechts voor.' },
    { k: 's3', t: 'wn', v: 'Je fietst een straat in met dit bord. Aan het eind kun je gewoon verder rijden.', beeld: { bord: 'doodlopend' }, a: false, u: 'Dit bord zegt: doodlopende weg. Aan het eind kun je niet verder.' },
    { k: 's4', t: 'wn', v: 'Bij dit bord mag je moeder je even uit de auto laten.', beeld: { bord: 'stopverbod' }, a: false, u: 'Stopverbod: hier mag je niet eens even stilstaan. Ook niet om iemand uit te laten.' },
    { k: 's5', t: 'mk', v: 'Je fietst vrij hard en ziet dit bord. Wat doe je?', beeld: { bord: 'let-op-drempel' }, o: ['Ik fiets rustiger', 'Ik fiets juist harder', 'Ik ga op de stoep'], a: 0, u: 'Er komt een drempel. Rem op tijd af, dan blijf je in balans.' },
  ],
  '4B1': [
    { k: 's1', t: 'mk', v: 'Je fietst naar je nieuwe school. Naast de weg is een pad met dit bord. Waar fiets je?', beeld: fietsBij('fietspad', 'rechts'), o: ['Op het pad met het bord', 'Gewoon op de rijbaan', 'Op de stoep ernaast'], a: 0, u: 'Een verplicht fietspad. Als fietser moet je daar fietsen.' },
    { k: 's2', t: 'wn', v: 'Je wilt een straat in met dit bord, tegen de pijl in. Er staat geen bordje onder. Op de fiets mag dat.', beeld: { bord: 'eenrichtingsweg' }, a: false, u: 'In een eenrichtingsweg mag je alleen met de pijl mee. Alleen een bordje met uitgezonderd fietsers maakt het anders.' },
    { k: 's3', t: 'wn', v: 'Je fietst over tramrails. Je steekt ze zo recht mogelijk over.', beeld: { bord: 'let-op-tram' }, a: true, u: 'Rails zo recht mogelijk oversteken. Anders kan je wiel erin klem raken.' },
    { k: 's4', t: 'in', v: 'Je fietst op een weg met dit bord. Een auto komt van rechts uit een zijstraat. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'voorrangsweg' }, a: ['jij', 'ik', 'ikzelf'], getal: false, u: 'Je rijdt op een voorrangsweg. Het verkeer uit de zijstraat moet jou voor laten gaan.' },
    { k: 's5', t: 'mk', v: 'Je fietst en ziet dit bord. Even later ligt er een straat met haaientanden voor je. Wat doe je?', beeld: { bord: 'voorrang-geven' }, o: ['Ik laat het verkeer op de andere weg voorgaan', 'Ik ga eerst, want ik kom van rechts', 'Ik fiets snel door voor de auto'], a: 0, u: 'Bij dit bord en haaientanden geef je voorrang. Het verkeer op de andere weg gaat eerst.' },
  ],
  '5B1': [
    { k: 's1', t: 'wn', v: 'Op een weg met dit bord mag je fietsen.', beeld: { bord: 'autoweg' }, a: false, u: 'Op een autoweg mogen alleen motorvoertuigen die harder dan 50 kunnen en mogen. Fietsen mag er niet.' },
    { k: 's2', t: 'wn', v: 'Je fietst een straat in met dit bord. Kinderen mogen hier op straat spelen.', beeld: { bord: 'erf' }, a: true, u: 'In een woonerf mogen kinderen op straat spelen. Daarom rijdt iedereen er heel langzaam.' },
    { k: 's3', t: 'in', v: 'Je fietst langs dit bord het erf uit. Er komt een auto van rechts op de gewone weg. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'einde-erf' }, a: ['de auto', 'auto'], getal: false, u: 'Uit een woonerf komen is een bijzondere beweging. Je laat al het verkeer voorgaan.' },
  ],
  '6B1': [
    { k: 's1', t: 'wn', v: 'Op een weg met dit bord mag je met je brommer rijden.', beeld: { bord: 'autoweg' }, a: false, u: 'Een brommer mag niet harder dan 45. Op een autoweg mag je dus niet.' },
    { k: 's2', t: 'wn', v: 'Je rijdt op je brommer en ziet dit bord. Bij het kruispunt komt een auto van rechts. Die auto gaat voor.', beeld: { bord: 'kruispunt-voorrangsweg' }, a: false, u: 'Dit bord zegt: kruispunt met een voorrangsweg, jij hebt voorrang. De auto moet wachten.' },
    { k: 's3', t: 'mk', v: 'Je rijdt op je brommer en ziet dit bord. Wat doe je?', beeld: { bord: 'let-op-versmalling' }, o: ['Snelheid minderen en ruimte maken', 'Harder gaan om eerst te zijn', 'Toeteren en doorrijden'], a: 0, u: 'De weg wordt smaller. Rij rustig en laat tegenliggers de ruimte.' },
    { k: 's4', t: 'in', v: 'Je rijdt op je brommer langs dit bord. Bij het volgende kruispunt staan geen borden. Er komt een auto van rechts. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'einde-voorrangsweg' }, a: ['de auto', 'auto', 'de auto van rechts'], getal: false, u: 'Na het einde van de voorrangsweg gaat zonder borden verkeer van rechts voor.' },
  ],
};
for (const [ld, lijst] of Object.entries(SITUATIE)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);
/* ===== Meer verschillende vragen in dunne lessen (Sander 28-12: "ik krijg iedere keer dezelfde vragen") =====
   5F1 had 17 vragen maar 8 verschillende feiten (tweelingen tellen als één). Elke vraag hieronder gaat over een eigen feit. */
const DUN = {
  '5F1': [
    { k: 'f1', t: 'wn', v: 'Op een gewone e-bike heb je een kenteken nodig.', a: false, u: 'Een e-bike die helpt tot 25 km per uur, is een fiets. Daar hoort geen kenteken bij.' },
    { k: 'f2', t: 'mk', v: 'Waar rijd je met een speedpedelec binnen de bebouwde kom meestal?', o: ['Op de rijbaan', 'Op het fietspad', 'Op de stoep'], a: 0, u: 'Een speedpedelec is een bromfiets. Binnen de bebouwde kom rijd je meestal op de rijbaan. Staat er een bord fiets- en bromfietspad? Dan rijd je daar.' },
    { k: 'f3', t: 'wn', v: 'De motor van een e-bike helpt alleen als je zelf trapt.', a: true, u: 'De motor helpt mee als jij trapt. Stop je met trappen, dan stopt de hulp ook.' },
    { k: 'f4', t: 'mk', v: 'Een vriend heeft zijn fatbike opgevoerd. Hij gaat nu 40 km per uur. Wat kan de politie doen?', o: ['De fatbike afpakken en een boete geven', 'Niets, want het blijft een gewone fiets', 'Alleen zeggen dat hij voorzichtig moet zijn'], a: 0, u: 'Een opgevoerde fatbike mag niet op de weg. De politie kan een boete geven en de fiets in beslag nemen.' },
    { k: 'f5', t: 'wn', v: 'Met een speedpedelec mag je ook op de autosnelweg rijden.', a: false, u: 'Een speedpedelec is een bromfiets. Op de autoweg en de autosnelweg mag je er niet rijden.' },
    { k: 'f6', t: 'in', v: 'Hoe hard mag je met een speedpedelec hoogstens op een fiets- en bromfietspad binnen de bebouwde kom?', eenheid: 'km per uur', a: ['30'], u: 'Op een fiets- en bromfietspad binnen de bebouwde kom mag een bromfiets hoogstens 30. Ook een speedpedelec.' },
    { k: 'f7', t: 'wn', v: 'Op een snelle e-bike is je remweg langer dan op een gewone fiets.', a: true, u: 'Je gaat harder en je fiets is zwaarder. Daardoor heb je meer meters nodig om te stoppen.' },
    { k: 'f8', t: 'mk', v: 'Je bent 14 en wilt een fatbike. Welke mag je op de weg gebruiken?', o: ['Een die alleen helpt als je zelf trapt', 'Een met een gashendel, zodat je niet trapt', 'Een die je net zo hard helpt als een brommer'], a: 0, u: 'Alleen een fatbike die helpt als je zelf trapt, en niet te hard, is een fiets. Die mag je zonder rijbewijs gebruiken.' },
    { k: 'f9', t: 'wn', v: 'Een speedpedelec moet verzekerd zijn.', a: true, u: 'Een speedpedelec is een bromfiets. Je moet hem verzekeren, net als een brommer.' },
    { k: 'f10', t: 'wn', v: 'Voor een gewone e-bike heb je een rijbewijs nodig.', a: false, u: 'Voor een gewone e-bike heb je geen rijbewijs nodig. Hij is voor de wet een fiets.' },
    { k: 'f11', t: 'mk', v: 'Je fietst op een fiets- en bromfietspad. Achter je komt een speedpedelec snel aan. Wat doe je?', o: ['Rechts houden en rustig doorfietsen', 'Midden op het pad gaan fietsen', 'Ineens remmen om hem te laten schrikken'], a: 0, u: 'Houd rechts, dan kan hij je veilig inhalen. Ineens remmen of slingeren is gevaarlijk.' },
  ],
  '5S2': [
    { k: 'f1', t: 'in', v: 'Hoeveel uur duurt het ongeveer voordat je lichaam één glas alcohol heeft afgebroken?', eenheid: 'uur', a: ['1', 'een', 'één', '1,5', '1.5', 'anderhalf'], u: 'Ongeveer één glas per uur, soms langer. Je kunt dat niet sneller maken.' },
    { k: 'f2', t: 'wn', v: 'Koffie drinken helpt om alcohol sneller uit je bloed te krijgen.', a: false, u: 'Koffie, water of een frisse neus helpen niet. Alleen tijd haalt alcohol uit je bloed.' },
    { k: 'f3', t: 'mk', v: 'Wat doet wiet (cannabis) met je in het verkeer?', o: ['Je reageert trager', 'Je ziet alles scherper', 'Je schat afstand beter in'], a: 0, u: 'Wiet maakt je trager en je schat afstand en snelheid slechter in.' },
  ],
  '6M3': [
    { k: 'f1', t: 'wn', v: 'In de mist rijd je langzamer en houd je meer afstand.', a: true, u: 'In de mist zie je minder ver. Rij langzamer, zodat je op tijd kunt stoppen.' },
    { k: 'f2', t: 'in', v: 'Voordat je remt, moet je eerst schrikken en reageren. Hoe heet de afstand die je dan nog rijdt? De …', a: ['reactieafstand', 'reactie afstand', 'reactieweg'], getal: false, u: 'Dat is de reactieafstand. Daarna komt de remweg. Samen is dat je stopafstand.' },
    { k: 'f3', t: 'mk', v: 'Wat helpt het meest om op tijd gevaar te zien?', o: ['Ver vooruit en om je heen kijken', 'Alleen vlak voor je wiel kijken', 'Je muziek wat harder zetten'], a: 0, u: 'Kijk ver vooruit en ook opzij en achter je. Dan zie je gevaar eerder.' },
  ],
  '6S1': [
    { k: 'f1', t: 'mk', v: 'De politie houdt je aan op je brommer. Wat moet je laten zien?', o: ['Je rijbewijs', 'Je schoolpas', 'Je zwemdiploma'], a: 0, u: 'Je rijbewijs moet je altijd bij je hebben als je op je brommer rijdt.' },
    { k: 'f2', t: 'mk', v: 'Je verkoopt je brommer. Wat moet er met het kenteken gebeuren?', o: ['Op naam van de koper zetten', 'Eraf halen en weggooien', 'Niets, de koper doet het later'], a: 0, u: 'Je laat het kenteken overschrijven op naam van de koper. Anders krijg jij zijn boetes.' },
  ],
  '3S2': [
    { k: 'f1', t: 'in', v: 'Een agent staat met zijn zij naar jou toe. Zijn armen zijn gespreid. Mag je doorrijden?', sub: 'Typ ja of nee.', a: ['ja'], getal: false, u: 'Zie je de zijkant van de agent? Dan mag je door. Zie je zijn borst of rug? Dan stop je.' },
    { k: 'f2', t: 'wn', v: 'Staat een agent met zijn borst of rug naar je toe? Dan moet je stoppen.', a: true, u: 'Borst of rug naar je toe: stoppen. Zijkant naar je toe: je mag door.' },
  ],
  '5S3': [
    { k: 'f1', t: 'mk', v: 'Na een ongeluk zet een volwassene een rode driehoek op de weg. Waarvoor is die?', o: ['Om ander verkeer te waarschuwen', 'Om de gewonde op te leggen', 'Om de schade op te meten'], a: 0, u: 'Een gevarendriehoek waarschuwt ander verkeer. Zo rijdt niemand tegen het ongeluk aan.' },
    { k: 'f2', t: 'wn', v: 'Bij een ongeluk met alleen schade vul je samen een schadeformulier in.', a: true, u: 'Met het schadeformulier regelen de verzekeringen later wie wat betaalt.' },
  ],
};
for (const [ld, lijst] of Object.entries(DUN)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);
// Kwaliteitscontrole 1-1: lessen met te weinig andere vragen dan meerkeuze (3x meerkeuze over de rondegrens). Typ- of waar/niet waar-vragen erbij (6M2 twee: een derde was steeds een tweeling van een bestaande vraag).
const DUN2 = {
  '3S1': [
    { k: 'k1', t: 'wn', v: 'Achter een vrachtwagen wachten is veiliger dan ernaast.', a: true, u: 'Rechts naast de vrachtwagen sta je in de dode hoek. Daar ziet de chauffeur jou niet. Wacht achter de vrachtwagen, met wat afstand.' },
    { k: 'k2', t: 'wn', v: 'Sta je vlak voor een hoge vrachtwagen, dan kan de chauffeur je altijd zien.', a: false, u: 'Vlak voor de cabine kijkt de chauffeur over jou heen. Ook daar is een dode hoek. Blijf dus op afstand.' },
    { k: 'k3', t: 'wn', v: 'Een bus heeft geen dode hoek.', a: false, u: 'Ook een bus heeft een dode hoek: rechts naast en vlak voor de bus.' },
  ],
  '5S1': [
    { k: 'k1', t: 'wn', v: 'Fietsen je vrienden door rood, dan mag jij ook.', a: false, u: 'Rood is rood, ook als je vrienden doorfietsen. Jij wacht tot het groen is.' },
    { k: 'k2', t: 'wn', v: 'Met zijn drieën naast elkaar fietsen mag, als het fietspad breed is.', a: false, u: 'Je mag hooguit met twee naast elkaar fietsen. Ook op een breed fietspad.' },
    { k: 'k3', t: 'in', v: 'Je vrienden fietsen door rood. Jij wacht. Bij welke kleur mag jij gaan?', a: ['groen', 'bij groen', 'groen licht'], u: 'Bij groen mag je gaan. Kijk dan ook nog even of het veilig is.' },
  ],
  '6S1': [
    { k: 'k1', t: 'wn', v: 'Haal je je rijbewijs AM op je 16e, dan ben je 5 jaar beginner.', a: false, u: 'Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner. Met rijbewijs B is het 5 jaar.' },
    { k: 'k2', t: 'in', v: 'Je haalt je rijbewijs AM op je 16e. Hoeveel jaar ben je dan beginnend bestuurder?', a: ['7', 'zeven', '7 jaar', 'zeven jaar'], u: 'Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner. Met rijbewijs B is het 5 jaar.' },
    { k: 'k3', t: 'wn', v: 'Na het opvoeren van je snorfiets klopt je kenteken niet meer.', a: true, u: 'Een opgevoerde snorfiets gaat harder dan mag. Dan klopt je kenteken niet meer en ben je niet goed verzekerd.' },
  ],
  '6M2': [
    { k: 'k1', t: 'wn', v: 'Een bromfiets mag op elk fietspad rijden.', a: false, u: 'Op een gewoon fietspad mag een bromfiets niet. Alleen als er een bord voor een fiets- en bromfietspad staat.' },
    { k: 'k3', t: 'wn', v: 'Een snorfiets mag hoogstens 25 km per uur.', a: true, u: 'Een snorfiets heeft een blauw kenteken en mag hoogstens 25 km per uur.' },
  ],
};
for (const [ld, lijst] of Object.entries(DUN2)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);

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
      a: 'A', u: 'Bij auto A gaat de deur open. Fiets niet vlak langs geparkeerde auto\'s. Houd minstens een meter afstand.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst op het fietspad.', hint: 'Wat rolt er over de weg? En wie komt erachteraan?',
      beeld: { weg: { fietspad: true, wie: [{ soort: 'fiets', x: 50, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 150, baan: 'stoep', richting: 'o' }, { soort: 'bal', x: 248, baan: 'fietspad' }, { l: 'B', soort: 'voetganger', x: 268, baan: 'stoep', richting: 'n', kleur: '#E0322F' }, { l: 'C', soort: 'auto', x: 350, baan: 'rechts', kleur: '#2F6FB3' }] } },
      a: 'B', u: 'Er rolt een bal over het fietspad. Kind B rent er zo achteraan. Rem af en let goed op.' },
    { k: 'g3', v: 'Zie jij het gevaar? Jij fietst door een straat met huizen.', hint: 'Wie rijdt er achteruit?',
      beeld: { weg: { zijweg: [{ x: 220, kant: 'boven', uitrit: true }], wie: [{ soort: 'fiets', x: 70, baan: 'rechts', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'auto', x: 220, y: 30, richting: 'n', kleur: '#127F76', pijl: 'achter' }, { l: 'C', soort: 'fiets', x: 120, baan: 'links', richting: 'w' }] } },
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
      beeld: { kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' }, wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', van: 'n', naar: 'l', kleur: '#6544B8' }, { l: 'B', soort: 'auto', van: 'w', kleur: '#127F76' }, { l: 'C', soort: 'voetganger', van: 'o' }] } },
      a: 'A', u: 'Auto A heeft ook groen en slaat linksaf. Hij moet jou voor laten gaan. Kijk wel of hij dat echt doet. Auto B wacht voor het rode licht.' },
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
      beeld: { weg: { fietspad: 'beide', zijweg: [{ x: 210, kant: 'boven', uitrit: true }], wie: [{ soort: 'fiets', x: 320, baan: 'fietspad-boven', richting: 'w', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'fiets', x: 90, baan: 'fietspad', kleur: '#127F76' }, { l: 'B', soort: 'auto', x: 210, y: 30, richting: 's', kleur: '#6544B8' }, { l: 'C', soort: 'voetganger', x: 330, baan: 'stoep', richting: 'w' }] } },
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
      beeld: { weg: { fietspad: true, zijweg: [{ x: 300, haai: true }], wie: [{ soort: 'fiets', x: 140, baan: 'fietspad', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'auto', x: 60, baan: 'rechts', kleur: '#127F76' }, { l: 'B', soort: 'auto', x: 300, y: 196, richting: 'n', telefoon: true, kleur: '#6544B8' }, { l: 'C', soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#2F6FB3' }] } },
      a: 'B', u: 'De bestuurder van auto B kijkt op zijn telefoon. Hij heeft haaientanden en moet jou voor laten gaan. Maar hij ziet jou misschien niet. Kijk of hij stopt.' },
  ],
  '4S2': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst rechtdoor over de rails.', hint: 'Wie heeft hier altijd voorrang?',
      beeld: { kruis: { soort: 'gelijk', tram: 'wo', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: '#C8651A' }, { l: 'A', soort: 'tram', van: 'w', naar: 'rd' }, { l: 'B', soort: 'voetganger', van: 'n' }, { l: 'C', soort: 'auto', van: 'n', naar: 'rd', kleur: '#127F76' }] } },
      a: 'A', u: 'Tram A heeft op een gewoon kruispunt voorrang, ook als hij van links komt. Een tram kan niet uitwijken en remt slecht.' },
    { k: 'g2', v: 'Zie jij het gevaar? Jij stapt uit de bus en wilt oversteken.', hint: 'Wie kun je niet zien zolang de bus er staat?',
      beeld: { weg: { bushalte: 160, wie: [{ soort: 'voetganger', x: 105, baan: 'stoep', richting: 'n', jij: true, kleur: '#C8651A' }, { soort: 'bus', x: 165, baan: 'rechts', kleur: '#2F6FB3' }, { l: 'A', soort: 'auto', x: 360, baan: 'links', richting: 'w', kleur: '#6544B8' }, { l: 'B', soort: 'voetganger', x: 30, baan: 'stoep', richting: 'w' }, { l: 'C', soort: 'fiets', x: 50, baan: 'links', richting: 'w', kleur: '#127F76' }] } },
      a: 'A', u: 'Auto A komt aanrijden. Zolang de bus er staat, zie jij hem niet en hij jou ook niet. Wacht tot de bus weg is.' },
  ],
  '4S3': [
    { k: 'g1', v: 'Zie jij het gevaar? Jij fietst in de bebouwde kom achter een bus.', hint: 'Kijk naar de lampjes van de bus.',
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
      a: 'A', u: 'Fietser A rijdt hard over de stoep, recht op je af. Een fiets of fatbike hoort op het fietspad. Ga opzij.' },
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
    { k: 'g2', v: 'Zie jij het gevaar? Jij fietst door de stad.', hint: 'Wie slaat er af, over jouw fietspad?',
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
    { k: 'z1', t: 'wn', v: 'Een fietstunnel of kruispunt met verkeerslichten is vaak veiliger dan een druk kruispunt zonder lichten.', a: true, u: 'Bij lichten of in een tunnel zoek je zelf geen gat in het verkeer. Dat is veiliger, ook als het iets omfietsen is.' },
    { k: 'z2', t: 'in', v: 'Je fietst in het donker naar school. Wat moet er voor en achter op je fiets aan?', sub: 'Typ één woord.', a: ['licht', 'lampen', 'lampjes', 'verlichting', 'je licht', 'fietslampen', 'de lampen'], getal: false, u: 'Je licht moet aan: voor een witte of gele lamp, achter een rode.' },
    { k: 'z3', t: 'mm', v: 'Je fietst met een vriend naar school. Wat mag? Kies alles wat klopt.', o: ['Met zijn tweeën naast elkaar fietsen', 'Even stoppen op een veilige plek', 'Met zijn drieën naast elkaar fietsen', 'Bellen met je telefoon in je hand'], a: [0, 1], u: 'Met twee naast elkaar mag, met drie niet. Een telefoon in je hand op de fiets is verboden.' },
    { k: 'z4', t: 'wn', v: 'In de spits is het drukker. Dan is het slim om iets eerder weg te gaan.', a: true, u: 'Met wat extra tijd hoef je niet te haasten. Wie haast heeft, neemt meer risico.' },
    { k: 'z5', t: 'in', v: 'Je nieuwe school is 6 kilometer verderop. Je fietst 15 kilometer per uur. Hoeveel minuten fiets je?', eenheid: 'minuten', a: ['24', '24 minuten', '24 min'], u: '15 kilometer in 60 minuten is 1 kilometer in 4 minuten. 6 kilometer duurt dus 6 × 4 = 24 minuten.' },
    { k: 'z6', t: 'in', v: 'Je moet om 8.30 uur op school zijn. Je fietst 20 minuten en rekent 5 minuten extra. Hoe laat ga je weg?', sub: 'Bijvoorbeeld 7.50', a: ['8.05', '8:05', '08.05', '08:05', '8.05 uur', 'vijf over acht', '5 over 8'], getal: false, u: '20 + 5 = 25 minuten. 25 minuten voor 8.30 uur is 8.05 uur.' },
  ],
  '4F2': [
    { k: 'z1', t: 'in', v: 'Reflecterende kleding helpt pas als er … op schijnt.', sub: 'Typ één woord.', a: ['licht', 'een lamp', 'lamp', 'koplampen'], getal: false, u: 'Een reflector geeft zelf geen licht. Hij kaatst het licht van koplampen terug. Daarom heb je ook een lamp nodig.' },
    { k: 'z2', t: 'mm', v: 'Wat moet je in het donker hebben als je fietst? Kies alles wat klopt.', o: ['Een witte of gele lamp voor', 'Een rode lamp achter', 'Een rode reflector achter', 'Een knipperende lamp'], a: [0, 1, 2], u: 'Voor wit of geel licht, achter rood licht en een rode reflector. Een lamp die knippert mag niet.' },
    { k: 'z3', t: 'in', v: 'Het vriest en de weg is nat. Wat kan er dan op de weg liggen?', sub: 'Typ één woord.', a: ['ijs', 'ijzel', 'gladheid', 'rijp', 'een laagje ijs'], getal: false, u: 'Als het vriest, wordt nat wegdek ijs. Dan is het spiegelglad, vooral op bruggen.' },
    { k: 'z4', t: 'mk', v: 'Waar is je remweg het langst?', o: ['Op nat blad', 'Op droog asfalt', 'Op droge klinkers'], a: 0, u: 'Nat blad is glad. Je remweg wordt veel langer. Rem eerder en rustiger.' },
    { k: 'z5', t: 'in', v: 'Op een droge weg is je remweg 5 meter. Op een gladde weg is hij twee keer zo lang. Hoeveel meter is dat?', eenheid: 'meter', a: ['10'], u: 'Twee keer 5 meter is 10 meter. Houd bij gladheid dus veel meer afstand.' },
    { k: 'z6', t: 'mm', v: 'Het mist. Wat doe je? Kies alles wat klopt.', o: ['Je lampen aan', 'Langzamer fietsen', 'Meer afstand houden', 'Je muziek harder zetten'], a: [0, 1, 2], u: 'In de mist zie je minder en word je slechter gezien. Lampen aan, rustig aan en meer afstand.' },
    { k: 'z7', t: 'wn', v: 'In het donker ziet een automobilist een fietser zonder licht vaak pas heel laat.', a: true, u: 'Zonder licht zie je een fietser in het donker pas van dichtbij. Dan is er weinig tijd om te remmen.' },
  ],
  '4S1': [
    { k: 'z1', t: 'mm', v: 'Wanneer mag je je telefoon gebruiken? Kies alles wat klopt.', o: ['Als je stilstaat op een veilige plek', 'Als hij in een houder zit voor de route', 'Als je even met één hand fietst', 'Als je langzaam fietst op een rustig pad'], a: [0, 1], u: 'Tijdens het fietsen mag je je telefoon niet vasthouden. In een houder mag je de route bekijken. Stilstaan op een veilige plek is het beste.' },
    { k: 'z2', t: 'in', v: 'Je let niet op de weg, omdat je met iets anders bezig bent. Hoe heet dat? Af…', a: ['afleiding', 'afgeleid', 'afgeleid zijn'], getal: false, u: 'Dat heet afleiding. Een telefoon is de bekendste, maar ook muziek of kletsen kan je afleiden.' },
    { k: 'z3', t: 'wn', v: 'Met een koptelefoon en harde muziek hoor je een ambulance soms te laat.', a: true, u: 'Harde muziek in allebei je oren dempt geluiden van buiten. Dan hoor je een sirene of een bel te laat.' },
    { k: 'z4', t: 'volg', v: 'Er komt een belangrijk appje binnen terwijl je fietst. Zet in de goede volgorde.', o: ['Rustig verder fietsen', 'Een veilige plek zoeken om te stoppen', 'Stilstaan en dan pas kijken'], u: 'Eerst blijf je opletten. Dan zoek je een veilige plek. Pas als je stilstaat, kijk je op je telefoon.' },
    { k: 'z5', t: 'wn', v: 'Kletsen met een vriend naast je kan je ook afleiden.', a: true, u: 'Ook een gesprek trekt je aandacht weg van de weg. Blijf om je heen kijken.' },
    { k: 'z6', t: 'wn', v: 'Fietsen met een telefoon in je hand kan een boete opleveren.', a: true, u: 'Sinds 2019 is het verboden om op de fiets een telefoon vast te houden. De politie kan je een boete geven.' },
  ],
  '4S2': [
    { k: 'z1', t: 'mk', v: 'Bij de spoorwegovergang knipperen de rode lichten. Wat doe je?', o: ['Je blijft wachten', 'Je steekt snel over', 'Je kijkt en dan ga je'], a: 0, u: 'Knipperen de rode lichten? Dan komt er een trein. Je wacht tot de lichten uit zijn en de bomen open.' },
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
    { k: 'z4', t: 'in', v: 'Een vrachtwagen met aanhanger is soms wel 18 meter lang. Hoeveel fietsen van 2 meter is dat achter elkaar?', eenheid: 'fietsen', a: ['9'], u: '18 : 2 = 9. Een vrachtwagen is dus zo lang als 9 fietsen achter elkaar. Daarom heeft hij in een bocht zoveel ruimte nodig.' },
    { k: 'z5', t: 'mm', v: 'Je fietst langs een vuilniswagen die stilstaat. Waar let je op? Kies alles wat klopt.', o: ['Mensen die achter de wagen lopen', 'Dat hij achteruit kan rijden', 'Dat hij altijd blijft staan', 'Dat de chauffeur jou zeker ziet'], a: [0, 1], u: 'Bij een vuilniswagen lopen mensen heen en weer, en hij rijdt soms achteruit. Fiets er rustig en met afstand langs.' },
  ],
  '4V1': [
    { k: 'z1', t: 'wn', v: 'Bij haaientanden geef je voorrang aan verkeer van links én van rechts.', a: true, u: 'Haaientanden betekenen: voorrang verlenen aan al het verkeer op de andere weg, van beide kanten.' },
    { k: 'z2', t: 'in', v: 'Een kruispunt zonder borden, strepen of lichten. Van welke kant gaat het verkeer voor? Van …', a: ['rechts', 'de rechterkant'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
    { k: 'z3', t: 'mm', v: 'Jij komt van een uitrit. Wie moet je voor laten gaan? Kies alles wat klopt.', o: ['Voetgangers op de stoep', 'Fietsers op het fietspad', 'Auto\'s op de weg', 'Niemand, als jij van rechts komt'], a: [0, 1, 2], u: 'Wie van een uitrit komt, laat iedereen voorgaan. Ook als je van rechts komt.' },
    { k: 'z4', t: 'wn', v: 'Een agent die het verkeer regelt, gaat voor verkeerslichten en borden.', a: true, u: 'Wat een agent aangeeft, gaat voor alles. Daarna komen de verkeerslichten, dan de borden en dan de gewone regels.' },
    { k: 'z5', t: 'volg', v: 'Wat gaat voor? Zet in de goede volgorde, van belangrijkst naar minst belangrijk.', o: ['Wat een agent aangeeft', 'Verkeerslichten', 'Verkeersborden', 'De gewone verkeersregels'], u: 'Agent, lichten, borden, regels. Staat het licht op groen, maar geeft de agent stop? Dan stop je.' },
    { k: 'z6', t: 'wn', v: 'Een ambulance met zwaailicht en sirene laat je altijd voorgaan.', a: true, u: 'Een ambulance, brandweer of politie met zwaailicht en sirene laat je altijd voorgaan. Maak ruimte.' },
  ],
  // klas 3-4: snorfiets, bromfiets en rijbewijs AM had maar 12 vragen (Sander 12-12: steeds dezelfde vraag)
  '6M1': [
    { k: 'z1', t: 'pl', v: 'Langs de weg staat het bord fiets- en bromfietspad. Waar rijd je met je brommer?', beelden: [{ weg: { fietspad: true, borden: [{ x: 40, y: 190, sc: .34, id: 'fiets-bromfietspad' }], wie: [{ soort: 'brommer', x: 200, baan: 'fietspad', jij: true }, { soort: 'auto', x: 300, baan: 'rechts' }] } }, { weg: { fietspad: true, borden: [{ x: 40, y: 190, sc: .34, id: 'fiets-bromfietspad' }], wie: [{ soort: 'brommer', x: 200, baan: 'rechts', jij: true }, { soort: 'auto', x: 300, baan: 'links', richting: 'w' }] } }], a: 0, u: 'Het blauwe bord met fiets en brommer betekent: hier moeten fietsers en brommers rijden.' },
    { k: 'z2', t: 'wn', v: 'Heeft je brommer een duozitting? Dan mag er iemand achterop. Die draagt ook een helm.', a: true, u: 'Waar. Op een brommer draagt ook de passagier een helm.' },
    { k: 'z3', t: 'wn', v: 'Je mag je brommer opvoeren, zodat hij harder kan.', a: false, u: 'Niet waar. Opvoeren is verboden. Een brommer mag niet harder kunnen dan de wet toestaat.' },
    { k: 'z4', t: 'mm', v: 'Je gaat op je brommer naar school. Wat moet? Kies alles wat klopt.', o: ['Je rijbewijs bij je hebben', 'Een helm op', 'Een fietsbel op je stuur', 'Een reflecterend hesje aan'], a: [0, 1], u: 'Je rijbewijs heb je bij je en je draagt een helm. Een bel of hesje is niet verplicht.' },
    { k: 'z5', t: 'volg', v: 'Zet in de goede volgorde: zo krijg je je rijbewijs AM.', o: ['Het theorie-examen halen', 'Het praktijkexamen halen', 'Je rijbewijs aanvragen bij de gemeente'], u: 'Eerst theorie, dan het praktijkexamen. Daarna vraag je je rijbewijs aan bij de gemeente.' },
    { k: 'z6', t: 'wn', v: 'Op je brommer mag je je telefoon niet in je hand houden.', a: true, u: 'Waar. Een telefoon vasthouden mag niet, ook niet op een fiets of brommer.' },
    { k: 'z7', t: 'wn', v: 'Een brommer heeft een kenteken nodig.', a: true, u: 'Waar. Een bromfiets heeft een geel kenteken, een snorfiets een blauw.' },
  ],
};
for (const [ld, lijst] of Object.entries(GROEP8)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);

/* ===== Groep 3 en 4 uitgebreid (implementatievoorstel punt 5, 14-12-2026) =====
   Elke les van niveau 1 krijgt minstens 20 vragen. Vooral waar/niet waar, volgorde, meer goede antwoorden en tikken,
   zodat er weinig meerkeuze bij komt. Korte zinnen voor beginnende lezers. Geen feit dat al in een andere vraag van
   dit niveau staat (tweelingregel). Zelfde opbouw als VARIA (zie inhoud-varia.js). */
const GROEP34 = {
  '1L1': [
    { k: 'g1', t: 'mk', v: 'Een auto heeft witte lampen achter aan. Wat gaat hij doen?', o: ['Achteruitrijden', 'Naar voren wegrijden', 'Linksaf slaan'], a: 0, u: 'Witte lampen achter betekenen: deze auto rijdt achteruit. Blijf uit de buurt.' },
    { k: 'g2', t: 'volg', v: 'Er staat een auto helemaal op de stoep. Zet in de goede volgorde.', o: ['Stop vlak voor de auto', 'Kijk of er verkeer aankomt', 'Loop er met een boog omheen', 'Ga meteen weer op de stoep'], u: 'Eerst stoppen en kijken. Is het veilig? Loop met een boog om de auto. Ga dan snel terug naar de stoep.' },
    { k: 'g3', t: 'mm', v: 'Wie horen er op de stoep? Kies alles wat klopt.', o: ['Een moeder met een kinderwagen', 'Een man met zijn hond', 'Een kind dat naar school loopt', 'Een auto die hard rijdt'], a: [0, 1, 2], u: 'De stoep is voor mensen die lopen. Auto\'s rijden op de straat.' },
    { k: 'g4', t: 'in', v: 'De rand tussen stoep en straat heet de …', sub: 'Typ één woord.', a: ['stoeprand'], getal: false, u: 'Dat is de stoeprand. Daar stop je altijd voor je oversteekt.' },
    { k: 'g5', t: 'wn', v: 'Is de straat druk? Geef dan een grote mens een hand.', a: true, u: 'Met een hand blijf je dicht bij elkaar. Zo loop je niet zomaar de straat op.' },
    { k: 'g6', t: 'mk', v: 'Wie mogen op een voetpad?', o: ['Voetgangers', 'Auto\'s', 'Brommers'], a: 0, u: 'Een voetpad is alleen voor mensen die lopen.' },
    { k: 'g7', t: 'klik', v: 'Er is een fietspad. Tik op het kind dat goed loopt.', wat: 'het kind dat goed loopt', beeld: { weg: { fietspad: true, wie: [{ l: 'A', soort: 'voetganger', x: 250, baan: 'fietspad', richting: 'w' }, { l: 'B', soort: 'voetganger', x: 120, baan: 'stoep', richting: 'o' }, { soort: 'fiets', x: 60, baan: 'fietspad', richting: 'o' }] } }, a: 'B', u: 'B loopt op de stoep. A loopt op het fietspad. Daar komt een fietser aan.' },
    { k: 'g8', t: 'pl', v: 'De stoep is smal. Hoe loop je met een vriendje?', beelden: [{ weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 180, baan: 'stoep-boven', richting: 'o', jij: true }, { soort: 'voetganger', x: 215, baan: 'stoep-boven', richting: 'o', kleur: '#C8651A' }, { soort: 'auto', x: 125, baan: 'links', richting: 'w' }] } }, { weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 200, baan: 'stoep-boven', richting: 'o', kleur: '#C8651A' }, { soort: 'voetganger', x: 200, baan: 'links', dy: -14, richting: 'o', jij: true }, { soort: 'auto', x: 300, baan: 'links', richting: 'w' }] } }], a: 0, u: 'Achter elkaar past iedereen op de stoep. Niemand loopt dan op straat.' },
  ],
  '1L2': [
    { k: 'g1', t: 'mk', v: 'Er komt een snelle auto aan. Wanneer steek je over?', o: ['Als hij voorbij is', 'Snel voor hem langs', 'Als hij toetert'], a: 0, u: 'Rijdt een auto hard? Dan stopt hij pas laat. Wacht tot hij voorbij is.' },
    { k: 'g2', t: 'mk', v: 'Je steekt over. Op wie let je?', o: ['Op al het verkeer', 'Alleen op auto\'s', 'Alleen op bussen'], a: 0, u: 'Let ook op fietsers en brommers. Een fietser kan heel snel zijn.' },
    { k: 'g3', t: 'mk', v: 'Je steekt over. Wat doe je met je telefoon?', o: ['Je stopt hem weg', 'Je kijkt erop', 'Je belt even'], a: 0, u: 'Bij het oversteken let je op het verkeer. Dus je stopt je telefoon weg.' },
    { k: 'g4', t: 'in', v: 'Je wilt oversteken. Je kijkt en je … of er iets komt.', sub: 'Typ één woord.', a: ['luistert', 'luister'], getal: false, u: 'Kijken én luisteren. Soms hoor je een auto al eerder.' },
    { k: 'g5', t: 'wn', v: 'Een grote vrachtwagen rijdt voorbij. Daarachter kan nog een auto komen.', a: true, u: 'Achter een vrachtwagen zie je niets aankomen. Wacht tot hij weg is en kijk opnieuw.' },
    { k: 'g6', t: 'wn', v: 'Een auto knippert met een oranje lampje. Hij gaat misschien afslaan.', a: true, u: 'Het oranje knipperlicht betekent: ik ga afslaan. Let extra goed op die auto.' },
    { k: 'g7', t: 'wn', v: 'Een elektrische auto hoor je bijna niet aankomen.', a: true, u: 'Elektrische auto\'s maken weinig geluid. Kijk dus goed, ook als je niets hoort.' },
  ],
  '1L3': [
    { k: 'g1', t: 'pl', v: 'Op welk plaatje zie je een zebrapad?', beelden: [{ weg: { zebra: 220, wie: [{ soort: 'auto', x: 90, baan: 'rechts' }] } }, { weg: { wie: [{ soort: 'auto', x: 90, baan: 'rechts' }] } }, { weg: { parkeren: true, wie: [{ soort: 'auto', x: 160, baan: 'parkeer' }, { soort: 'auto', x: 90, baan: 'rechts' }] } }], a: 0, u: 'Een zebrapad heeft witte strepen. Ze lijken op een zebra.' },
    { k: 'g2', t: 'volg', v: 'Je steekt over bij een voetgangerslicht. Zet in de goede volgorde.', o: ['Druk op de knop', 'Wacht tot het licht groen is', 'Kijk of de auto\'s stoppen', 'Steek over'], u: 'Eerst op de knop drukken. Dan wachten op groen. Kijk dan of de auto\'s echt stoppen. Pas dan steek je over.' },
    { k: 'g3', t: 'wn', v: 'Er zijn twee rijstroken. Eén auto stopt voor het zebrapad. Je kijkt ook naar de andere strook.', a: true, u: 'Op de andere strook komt misschien een auto. Die ziet jou soms niet.' },
    { k: 'g4', t: 'pl', v: 'Je wilt oversteken bij het zebrapad. Waar wacht je?', beelden: [{ weg: { kader: [70, 14, 280, 140], zebra: 220, wie: [{ soort: 'voetganger', x: 220, baan: 'stoep-boven', richting: 's', jij: true }, { soort: 'auto', x: 90, baan: 'rechts' }] } }, { weg: { kader: [70, 14, 280, 140], zebra: 220, wie: [{ soort: 'voetganger', x: 220, baan: 'links', richting: 's', jij: true }, { soort: 'auto', x: 90, baan: 'rechts' }] } }], a: 0, u: 'Op de stoep ben je veilig. Stoppen de auto\'s? Dan loop je de strepen op.' },
    { k: 'g5', t: 'wn', v: 'Je hebt groen licht. Een auto die afslaat, moet jou laten oversteken.', a: true, u: 'Afslaande auto\'s moeten wachten tot jij over bent. Kijk wel altijd of ze dat ook doen.' },
    { k: 'g6', t: 'wn', v: 'Je staat bij het zebrapad op de stoep. Een auto moet jou dan al laten gaan.', a: true, u: 'Wil je oversteken? Dan moet een auto al stoppen. Maar kijk eerst of hij het echt doet.' },
    { k: 'g7', t: 'wn', v: 'Wil iemand bij een zebrapad oversteken? Dan moet een bus ook stoppen.', a: true, u: 'Een bus moet stoppen, net als een auto. Een tram moet ook stoppen.' },
  ],
  '1S1': [
    { k: 'g1', t: 'wn', v: 'Een chauffeur ziet niet alles rond zijn vrachtwagen.', a: true, u: 'Naast en voor de wagen ziet hij weinig. Blijf daar ver vandaan.' },
    { k: 'g2', t: 'wn', v: 'Met een capuchon op zie je opzij minder.', a: true, u: 'Een capuchon zit voor je oren en ogen. Draai je hoofd dus extra goed.' },
    { k: 'g3', t: 'mk', v: 'Je hebt muziek op. Wat hoor je dan slecht?', o: ['Het verkeer', 'Je muziek', 'Niets, je hoort alles'], a: 0, u: 'Dan hoor je geen auto of fietsbel. Doe je oortjes uit in het verkeer.' },
    { k: 'g4', t: 'mm', v: 'Wat kun je horen in het verkeer? Kies alles wat klopt.', o: ['Een sirene van een ambulance', 'Een fietsbel', 'Een auto die toetert', 'Een reflector'], a: [0, 1, 2], u: 'Een sirene, bel en toeter hoor je. Een reflector hoor je niet: die zie je.' },
    { k: 'g5', t: 'volg', v: 'Je hoort een sirene. Zet in de goede volgorde.', o: ['Stop en blijf op de stoep', 'Wacht tot de auto met zwaailicht voorbij is', 'Kijk of je weer verder kunt'], u: 'Eerst stoppen. Dan wachten. Kijk daarna of je verder kunt.' },
    { k: 'g6', t: 'wn', v: 'Een kind is kleiner dan een auto. Daardoor zien bestuurders een kind minder snel.', a: true, u: 'Kinderen zijn klein. Een bestuurder ziet jou daardoor soms pas laat.' },
    { k: 'g7', t: 'wn', v: 'Laag zonlicht kan een bestuurder verblinden. Dan ziet hij jou slecht.', a: true, u: 'Schijnt de zon in zijn ogen? Dan ziet de bestuurder bijna niets. Wacht dus extra goed.' },
    { k: 'g8', t: 'wn', v: 'Bestuurders letten niet altijd goed op. Daarom let jij zelf ook goed op.', a: true, u: 'Iedereen maakt weleens een fout. Als jij goed oplet, ben je veiliger.' },
  ],
  '1S2': [
    { k: 'g1', t: 'wn', v: 'Je schreeuwt niet in de auto. Zo kan de bestuurder goed opletten.', a: true, u: 'De bestuurder moet op de weg letten. Rustig zijn in de auto is veilig.' },
    { k: 'g2', t: 'pl', v: 'Je stapt uit de bus. Welk plaatje is veilig?', beelden: [{ weg: { kader: [100, 24, 280, 150], bushalte: 180, wie: [{ soort: 'bus', x: 235, baan: 'rechts', richting: 'o' }, { soort: 'voetganger', x: 160, baan: 'stoep', richting: 'n', jij: true }] } }, { weg: { kader: [100, 24, 280, 150], bushalte: 180, wie: [{ soort: 'bus', x: 235, baan: 'rechts', richting: 'o' }, { soort: 'voetganger', x: 300, baan: 'rechts', richting: 'n', jij: true }, { soort: 'auto', x: 330, baan: 'links', richting: 'w' }] } }], a: 0, u: 'Voor of achter de bus zie je weinig. Wacht op de stoep. Steek pas over als de bus weg is.' },
    { k: 'g3', t: 'volg', v: 'Je gaat met de bus. Zet in de goede volgorde.', o: ['Wachten bij de halte', 'Instappen als de bus stilstaat', 'Gaan zitten of je vasthouden', 'Op de knop drukken voor je halte'], u: 'Wacht bij de halte. Stap in als de bus stilstaat. Zit of houd je vast. Druk op tijd op de knop.' },
    { k: 'g4', t: 'wn', v: 'Een autostoeltje past bij je lengte en gewicht.', a: true, u: 'Is het stoeltje te groot of te klein? Dan beschermt het je slecht.' },
    { k: 'g5', t: 'mm', v: 'Je stapt uit de auto. Wat doe je? Kies alles wat klopt.', o: ['Eerst kijken of er een fietser aankomt', 'Wachten tot de auto stilstaat', 'De deur voorzichtig openen', 'De deur snel wijd openzwaaien'], a: [0, 1, 2], u: 'Een fietser kan zomaar tegen de deur rijden. Kijk eerst en open de deur rustig.' },
    { k: 'g6', t: 'wn', v: 'Je wilt iets pakken in de auto. Dan mag je gordel even los.', a: false, u: 'Je gordel blijft om zolang de auto rijdt. Vraag of iemand het voor je pakt.' },
    { k: 'g7', t: 'wn', v: 'In de bus houd je je tas vast.', a: true, u: 'Een tas in het gangpad is gevaarlijk. Iemand kan erover vallen.' },
    { k: 'g8', t: 'wn', v: 'Remt de auto hard? Dan vliegen losse spullen door de auto.', a: true, u: 'Leg spullen in de kofferbak. Of zet ze goed vast. Dan kunnen ze niemand raken.' },
  ],
  '1F1': [
    { k: 'g1', t: 'wn', v: 'Kun je met je tenen bij de grond? Dan staat je zadel goed.', a: true, u: 'Raken je tenen de grond vanaf je zadel? Dan kun je snel stoppen en staan.' },
    { k: 'g2', t: 'wn', v: 'Met een lekke band kun je gewoon fietsen.', a: false, u: 'Met een lekke band stuur je slecht. Laat hem eerst maken.' },
    { k: 'g3', t: 'wn', v: 'Een sjaal kan in je spaken komen.', a: true, u: 'Stop je sjaal goed weg. Anders raakt hij vast en val je.' },
    { k: 'g4', t: 'volg', v: 'Je gaat wegfietsen. Zet in de goede volgorde.', o: ['Naast je fiets staan', 'Kijken of er verkeer aankomt', 'Opstappen', 'Wegfietsen'], u: 'Eerst kijken, dan pas opstappen en wegrijden.' },
    { k: 'g5', t: 'wn', v: 'Je tas hoort achterop of in een fietstas.', a: true, u: 'Een tas aan je stuur raakt je wiel. Achterop is veilig.' },
    { k: 'g6', t: 'wn', v: 'Een fietshelm beschermt je hoofd als je valt.', a: true, u: 'Een helm vangt de klap op. Zet hem goed vast onder je kin.' },
    { k: 'g7', t: 'mm', v: 'Wat kan er kapotgaan aan je fiets? Kies alles wat klopt.', o: ['De band', 'De ketting', 'De remmen', 'De stoeprand'], a: [0, 1, 2], u: 'Band, ketting en remmen kunnen kapotgaan. De stoeprand hoort niet bij je fiets.' },
    { k: 'g8', t: 'wn', v: 'Kun je niet goed bij de trappers? Dan is je fiets te groot.', a: true, u: 'Een te grote fiets stuur je slecht. Kies een fiets die bij je past.' },
  ],
};
for (const [ld, lijst] of Object.entries(GROEP34)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);

/* ===== Meer beeld in groep 8 en klas 1-2 (grote ronde 22-12, punt "te weinig beeld vergeleken met het examen") · © 2026 Op Niveau =====
   Een tekening bij vragen die nu alleen tekst hebben. Alleen bij vragen waar de tekening de situatie laat zien
   en het antwoord niet verklapt. Borden zijn altijd officiële RVV-borden (src/rvv.js). */
const JIJ = '#C8651A';
const BIJBEELD = {
  // groep 8 (niveau 4)
  '4S3-a': { kruis: { soort: 'gelijk', fietspaden: true, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#2F6FB3' }, { soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4S3-f': { kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' }, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#2F6FB3' }] } },
  '4S3-y3': { kruis: { soort: 'gelijk', fietspaden: true, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#127F76' }] } },
  '4S3-c': { weg: { bushalte: 200, wie: [{ soort: 'fiets', x: 50, baan: 'rechts', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }, { soort: 'voetganger', x: 262, baan: 'stoep', richting: 'n' }] } },
  '4S3-d': { weg: { bushalte: 200, wie: [{ soort: 'fiets', x: 90, baan: 'rechts', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4S2-y3': { weg: { bushalte: 160, wie: [{ soort: 'voetganger', x: 105, baan: 'stoep', richting: 'n', jij: true, kleur: JIJ }, { soort: 'bus', x: 165, baan: 'rechts', kleur: '#2F6FB3' }, { soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#6544B8' }] } },
  '4S2-d': { weg: { bushalte: 200, wie: [{ soort: 'voetganger', x: 150, baan: 'stoep-boven', richting: 'o', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4V1-z1': { kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }] } },
  '4V1-x1': { bord: 'voorrangsweg' },
  '4V1-z2': { kruis: { soort: 'gelijk', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4V1-z4': { agent: { houding: 'arm-omhoog', zicht: 'voor' } },
  '4F1-y1': { kruis: { soort: 'rotonde', fietspaden: true, wie: [] } },   // geen fietser meer op de rijbaan (kwaliteitscontrole 1-1): alleen de rotonde met het fietspad eromheen
  '4F1-d': { kruis: { soort: 'gelijk', wie: [{ soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }, { soort: 'auto', van: 'o', naar: 'l', kleur: '#6544B8' }, { soort: 'auto', van: 'w', naar: 'rd', kleur: '#127F76' }, { soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  // klas 1 en 2 (niveau 5)
  '5B1-a': { bord: 'bebouwde-kom' },
  '5B1-x1': { bord: 'bebouwde-kom' },
  '5B1-d': { bord: 'einde-bebouwde-kom' },
  '5B1-x2': { bord: 'einde-bebouwde-kom' },
  '5B1-e': { bord: 'einde-erf' },
};

// Korte beschrijving per plaatje bij "kies het goede plaatje", voor de schermlezer (keuring 22-12: keuzes moeten te onderscheiden zijn).
const PL_ALT = {
  '1L1-y1': ['Jij loopt op de stoep.', 'Jij loopt op straat.'],
  '1L1-g8': ['Jij loopt achter je vriendje.', 'Jij loopt naast je vriendje, op straat.'],
  '1L2-x2': ['Jij staat bij het zebrapad.', 'Jij staat tussen geparkeerde auto\'s.'],
  '1L3-g1': ['Witte strepen over de weg.', 'Een weg zonder strepen.', 'Een weg met een geparkeerde auto.'],
  '1L3-g4': ['Jij staat bij de stoeprand.', 'Jij staat al op straat.'],
  '1S2-y1': ['De deur gaat open aan de stoepkant.', 'De deur gaat open aan de straatkant.'],
  '1S2-g2': ['Jij wacht bij de bushalte.', 'Jij steekt voor de bus over.'],
  '2F1-x1': ['Twee fietsers naast elkaar, de derde fietst erachter.', 'Drie fietsers naast elkaar.'],
  '2V2-x1': ['De auto staat bij de haaientanden.', 'De auto rijdt rechtdoor op de grote weg.'],
  '3F1-x1': ['Jij haalt de fietser links in.', 'Jij haalt de fietser rechts in.'],
  '6M1-z1': ['Jij rijdt met je brommer op het fiets- en bromfietspad.', 'Jij rijdt met je brommer op de rijbaan.'],
  '6B1-x1': ['Jij rijdt achter de vrachtwagen.', 'Jij haalt de vrachtwagen in over de doorgetrokken streep.'],
};

/* ===== Echte foto's: herken de situatie op straat (grote ronde 22-12, "Wat kan erbij") · © 2026 Op Niveau =====
   Alleen foto's met een vrije licentie (CC0, CC BY of CC BY-SA) van Wikimedia Commons. Er staan geen herkenbare
   personen op. Kentekens en gezichten zijn onherkenbaar gemaakt; soms is de foto bijgesneden ("bewerkt").
   Naamsvermelding staat onder elke foto en op uitleg/fotos.html. De alt-tekst is voor de schermlezer: hij beschrijft
   wat je ziet, maar verklapt het antwoord niet. Voorlezen leest de foto nooit voor (alleen vraag en antwoorden). */
const FOTO_BRON = {
  fietsstraat: { maker: 'Donald Trung Quoc Don', licentie: 'CC BY-SA 4.0', titel: 'Fietsstraat - Auto te gast sign, Deventer (2023) 02.jpg' },
  zebrapad: { maker: 'G.Lanting', licentie: 'CC BY-SA 4.0', titel: 'Zebrapad Heksenwiellaan DSCF1015.jpg' },
  fietsstrook: { maker: 'Maurits90', licentie: 'CC0', titel: 'Fietsstrook Herenweg Oudorp.jpg', bewerkt: true },
  bushalte: { maker: 'G.Lanting', licentie: 'CC BY 4.0', titel: 'Bushalte Heksenwiellaan P1030432.jpg', bewerkt: true },
  haaientanden: { maker: 'M.Minderhoud (Michiel1972)', licentie: 'CC BY-SA 3.0', titel: 'Haaientanden (verkeer).jpg' },
  'fietsers-twee-kanten': { maker: 'Donald Trung Quoc Don', licentie: 'CC BY-SA 4.0', titel: 'Haaientanden bicycle crossing sign, Berkel en Rodenrijs (2020) 02.jpg', bewerkt: true },
  'fietsers-uitgezonderd': { maker: 'Dqfn13', licentie: 'CC BY-SA 4.0', titel: 'Pompsteeg, Hoorn.jpg', bewerkt: true },
  'uitgezonderd-bord': { maker: 'Dqfn13', licentie: 'CC BY-SA 4.0', titel: 'Pompsteeg, Hoorn.jpg', bewerkt: true },
  tramrails: { maker: 'Marcel Douwe Dekker', licentie: 'CC BY-SA 2.0', titel: '2024 Van Aerssenlaan, Rotterdam gezien vanaf de Stadhoudersweg.jpg', bewerkt: true },
};
const FOTO_VRAGEN = {
  '1L3': [
    { k: 'f1', t: 'wn', v: 'Kijk naar de foto. Je wilt hier oversteken. De auto\'s moeten dan stoppen.', a: true, u: 'Dit is een zebrapad. Auto\'s moeten dan stoppen. Kijk wel eerst of ze echt stoppen.', beeld: { foto: 'zebrapad', alt: 'Een weg met witte strepen. Naast de weg staat een blauw bord.' } },
  ],
  '2F1': [
    { k: 'f1', t: 'mk', v: 'Je fietst in deze straat. Waar fiets je?', o: ['Op de rode strook', 'Midden op de rijbaan', 'Op de stoep'], a: 0, u: 'De rode strook is een fietsstrook. Daar fiets je. De stoep is voor voetgangers.', beeld: { foto: 'fietsstrook', alt: 'Een straat met auto\'s. Aan de kant ligt een gekleurde strook.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de foto. In deze straat mag een auto niet rijden.', a: false, u: 'Er staat: auto te gast. Een auto mag hier dus wel rijden. Hij past zich aan de fietsers aan.', beeld: { foto: 'fietsstraat', alt: 'Een blauw vlak op een rode weg. Er staat een fietser en een auto op. Op de weg staan woorden, ook: auto te gast.' } },
  ],
  '2V2': [
    { k: 'f1', t: 'mk', v: 'Je fietst naar deze witte driehoeken op de weg. Wat moet je doen?', o: ['Voorrang geven', 'Gewoon doorrijden', 'Afstappen en lopen'], a: 0, u: 'Dit zijn haaientanden. Je geeft voorrang aan het verkeer op de andere weg.', beeld: { foto: 'haaientanden', alt: 'Een weg met een rij witte driehoeken over de breedte. Daarachter ligt een andere weg.' } },
  ],
  '3B1': [
    { k: 'f1', t: 'mk', v: 'Je fietst en komt bij deze borden. Waar let je extra op?', o: ['Fietsers van twee kanten', 'Alleen fietsers van rechts', 'Alleen verkeer van links'], a: 0, u: 'Kijk naar het bordje onder de driehoek. Daar staan een fiets en twee pijlen. Er komen hier fietsers van links en van rechts.', beeld: { foto: 'fietsers-twee-kanten', alt: 'Een driehoekig bord met een rode rand. Eronder een bordje met een fiets en twee pijlen.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de borden. Je fietst. Je mag deze straat in rijden.', a: true, u: 'Het rode bord betekent: hier mag je niet in. Op het bordje eronder staat: uitgezonderd fietsers en bromfietsers. Jij mag er dus wel in.', beeld: { foto: 'uitgezonderd-bord', alt: 'Een rond rood bord met een witte streep. Eronder een wit bordje met het woord uitgezonderd, een fiets en een brommer.' } },
    { k: 'f3', t: 'in', v: 'Kijk naar het blauwe bord onderaan. Hoe hard mag je hier rijden?', sub: 'Typ een woord of een getal.', a: ['stapvoets', 'stapvoets rijden', '15', '15 km per uur', 'vijftien', 'hooguit 15', 'niet harder dan 15'], getal: false, u: 'Dit blauwe bord staat bij een woonerf. Daar rijd je stapvoets: hooguit 15 km per uur.', beeld: { foto: 'fietsers-uitgezonderd', alt: 'Een smal straatje. Op de hoek staat een paal met een rond rood bord, een klein wit bordje en een blauw bord met een huis en mensen.' } },
  ],
  '4S2': [
    { k: 'f1', t: 'mk', v: 'Je fietst hier over de tramrails. Hoe steek je de rails over?', o: ['Zo recht mogelijk', 'Schuin, dat gaat sneller', 'Een stukje in de rails'], a: 0, u: 'Je voorwiel kan in de gleuf van de rail schieten. Steek daarom zo recht mogelijk over. Kijk ook of er een tram komt.', beeld: { foto: 'tramrails', alt: 'Een kruispunt met een rood fietspad. Over het fietspad lopen gebogen tramrails.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de foto. Je wilt de weg oversteken. Dat doe je het best bij het zebrapad.', a: true, u: 'Bij een zebrapad moeten auto\'s voor je stoppen. Daarom steek je daar het veiligst over.', beeld: { foto: 'bushalte', alt: 'Een kruispunt met een bushalte. Er staat een bus. Links staat een blauw bord met een lopend poppetje.' } },
  ],
};
for (const [ld, lijst] of Object.entries(FOTO_VRAGEN)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);
function fotoHtml(b) {
  const bron = FOTO_BRON[b.foto] || {};
  return '<figure class="beeld foto"><img src="media/foto/' + b.foto + '.jpg" alt="' + esc(b.alt || '') + '" loading="lazy">' +
    '<figcaption>Foto: ' + esc(bron.maker || '') + ' · ' + esc(bron.licentie || '') + ' · Wikimedia Commons' + (bron.bewerkt ? ' (bewerkt)' : '') + ' · <a href="uitleg/fotos.html" target="_blank" rel="noopener">bronnen</a></figcaption></figure>';
}

/* ===== Route slepen: sleep het poppetje naar de goede plek (Sander 25-12, voorstel I1 in 09-verkeer.md, literatuur thread 16) =====
   Gesimuleerd oefenen met directe uitleg: het kind kiest zelf waar het gaat staan of rijdt, en ziet daarna de goede
   route in groen. Plekken staan in de tekening (kruispunt 300 x 300, weg 400 x 220; bij een weg mag een plek op een baan
   liggen: { x, baan, dy }). De nummers staan niet in de goede volgorde, zodat ze niets verklappen.
   Zelfde opbouw als VARIA (zie inhoud-varia.js), vraagsoort 'route' (zie route.js). */
const ROUTE = {
  '1L2': [
    { k: 'r1', t: 'route', jij: 'voetganger', v: 'Je wilt oversteken. Sleep het poppetje naar de beste plek. Sleep het daarna naar de overkant.',
      beeld: { weg: { parkeren: true, zebra: 310, wie: [{ soort: 'auto', x: 40, baan: 'parkeer', richting: 'o', kleur: '#2F6FB3' }, { soort: 'auto', x: 95, baan: 'parkeer', richting: 'o', kleur: '#6544B8' }, { soort: 'auto', x: 185, baan: 'parkeer', richting: 'o', kleur: '#127F76' }, { soort: 'auto', x: 240, baan: 'parkeer', richting: 'o', kleur: '#8A5A2B' }] } },
      start: { x: 140, baan: 'stoep' }, plekken: [{ id: '2', x: 140, baan: 'parkeer' }, { id: '1', x: 310, baan: 'stoep' }, { id: '3', x: 310, baan: 'stoep-boven' }, { id: '4', x: 375, baan: 'stoep-boven' }],
      a: ['1', '3'], fout: { '2': 'Tussen auto\'s zien ze jou niet.', '4': 'Loop recht over. Schuin duurt langer.' },
      u: 'Steek over bij het zebrapad. Loop recht naar de overkant. Dan ben je snel over.' },
  ],
  '1S2': [
    { k: 'r1', t: 'route', jij: 'voetganger', v: 'Je stapt uit de bus. Je wilt naar de overkant. Sleep het poppetje naar waar je wacht.',
      beeld: { weg: { bushalte: 200, wie: [{ soort: 'bus', x: 235, baan: 'rechts', richting: 'o' }] } },
      start: { x: 240, baan: 'stoep' }, plekken: [{ id: '3', x: 310, baan: 'rechts' }, { id: '1', x: 160, baan: 'rechts' }, { id: '2', x: 120, baan: 'stoep' }],
      a: ['2'], fout: { '3': 'Voor de bus zien auto\'s jou niet.', '1': 'Achter de bus zien auto\'s jou niet.' },
      u: 'Wacht op de stoep. Wacht tot de bus weg is. Dan zie je de hele straat.' },
  ],
  '2F2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Je fietst op straat en wilt linksaf. Er is geen fietspad. Sleep het poppetje eerst naar waar je gaat staan. Sleep daarna naar de straat waar je heen gaat.',
      beeld: { kruis: { soort: 'gelijk' } },
      start: [178, 272], plekken: [{ id: '2', x: 186, y: 214 }, { id: '1', x: 160, y: 214 }, { id: '4', x: 48, y: 132 }, { id: '3', x: 48, y: 168 }],
      a: ['1', '4'], lijn: [[160, 214], [158, 142], [130, 132], [48, 132]],   // ruime bocht: eerst tot voorbij het midden
      fout: { '2': 'Vanaf de kant moet je straks schuin voor het verkeer langs.', '3': 'In de nieuwe straat rijd je ook rechts.' },
      u: 'Je gaat vlak rechts van de middenstreep staan. Zo kan het verkeer achter je rechts langs. Daarna rijd je rechts in de nieuwe straat.' },
    { k: 'r2', t: 'route', jij: 'fiets', v: 'Je fietst op straat en gaat rechtsaf. Er is geen fietspad. Sleep het poppetje eerst naar waar je fietst voor de bocht. Sleep daarna naar de nieuwe straat.',
      beeld: { kruis: { soort: 'gelijk' } },
      start: [178, 272], plekken: [{ id: '2', x: 186, y: 214 }, { id: '1', x: 160, y: 214 }, { id: '4', x: 252, y: 168 }, { id: '3', x: 252, y: 132 }],
      a: ['2', '4'], fout: { '1': 'Naar het midden ga je alleen als je linksaf gaat.', '3': 'Links in de straat komt het verkeer je tegemoet.' },
      u: 'Bij rechtsaf blijf je rechts aan de kant. Je neemt een korte bocht en fietst rechts verder.' },
  ],
  '2V2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Jij komt uit de zijstraat. Er liggen haaientanden. Sleep het poppetje naar de plek waar je wacht.',
      beeld: { weg: { zijweg: [{ x: 200, haai: true }], wie: [{ soort: 'auto', x: 70, baan: 'rechts', richting: 'o', kleur: '#2F6FB3' }] } },
      start: { x: 200, baan: 'rechts', dy: 96 }, plekken: [{ id: '2', x: 200, baan: 'rechts', dy: 0 }, { id: '1', x: 200, baan: 'rechts', dy: 50 }, { id: '3', x: 200, baan: 'links', dy: 0 }],
      a: ['1'], fout: { '2': 'Daar sta je op de grote weg. Wacht ervoor.', '3': 'Daar sta je midden op de grote weg.' },
      u: 'Je wacht vóór de haaientanden. Het verkeer op de grote weg gaat eerst.' },
  ],
  '3S1': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Een vrachtwagen wil rechtsaf de zijstraat in. Jij fietst rechtdoor op het fietspad. Sleep het poppetje naar de plek waar je wacht.',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 330 }], wie: [{ soort: 'vrachtwagen', x: 220, baan: 'rechts', richting: 'o', knipper: 'r' }] } },
      start: { x: 30, baan: 'fietspad' }, plekken: [{ id: '4', x: 292, baan: 'fietspad' }, { id: '1', x: 248, baan: 'fietspad' }, { id: '2', x: 205, baan: 'fietspad' }, { id: '3', x: 95, baan: 'fietspad' }],
      a: ['3'], fout: { '4': 'Voor de vrachtwagen uit is gevaarlijk. Hij kan elk moment afslaan.', '1': 'Naast de cabine zit je in de dode hoek.', '2': 'Naast de vrachtwagen ziet de chauffeur je niet. In de bocht kan hij je raken.' },
      u: 'Wacht achter de vrachtwagen. Naast de vrachtwagen zit je in de dode hoek. De chauffeur ziet je dan niet.' },
  ],
  '3V2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Je fietst op het fietspad naar de rotonde. Je wilt linksaf. Het fietspad gaat maar één kant op. Sleep het poppetje in drie stappen naar de straat links.',
      beeld: { kruis: { soort: 'rotonde', fietspaden: true } },
      start: [200, 272], plekken: [{ id: '3', x: 214, y: 86 }, { id: '1', x: 86, y: 86 }, { id: '4', x: 30, y: 100 }, { id: '2', x: 30, y: 200 }],
      a: ['3', '1', '4'], fout: { '2': 'Dat fietspad is voor wie naar de rotonde toe fietst. Daar fiets je tegen het verkeer in.' },
      u: 'Op de rotonde fiets je tegen de klok in, net als de auto\'s. Linksaf is dus driekwart rondje. Je fietst daarna rechts de nieuwe straat in.' },
  ],
};
for (const [ld, lijst] of Object.entries(ROUTE)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);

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
  '1L1-film-gevaar-bal-n1': ['direct stoppen', 'opeens stoppen'],   // remmen blijft fout: remmen kan wel meteen, stilstaan niet (keuring 16)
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
const ECHTWOORDEN = new Set("aanbevelen aandragen aandrijver aangever aanhangen aankomend aankomst aankopen aanmelder aanrijgen aanrijpen aanval aanvanger aanvetten aanvrage aanvrager aanwetten aanwijzen aanwinst aanwrijven aanzetter aanzitten aapje accept achten achterbak achterbalk achterban achterband achtereen achteren achtergaan achterin achterkaft achterlap achterman achternicht achterom achterop achterruit acteren actie actief adder adderen ader aderen afbakken afgeleide afhakken aflaat aflakken afleider afpikken afplakken afslaan afspreken afstaan afstaand afstampen afstel afstelling afstippen afstoppen aftakken aftappen afweiden afzakken agens agente agentes albast alert alle allee altemaal alter amen amper ander andere anderen anders andoren anjer anker ankeren anonymus aparte apert aren argument aria aride arme armee arren aster auctie audit automobiliste baadje baar baden bader baken baksis balderen balen ballen bamis band bande banden banen bank banken bannen baren barst baseliner basen bassen baten bazen bazig beaat beat bebaard bebouwd bedaard bedaren bede bedelen bedijken beeldend beemd been beentje beer beestje begeleiden begijn begin beginnen beginner begon begonnen behaard behalen beharen beiaard beiden beier beige bejaard bekekene bekende beker bekeren bekijven bekken beklag beladen beleden belegen belle beller bemalen beminnen bende bengelen benig bepaald bepalen bepalend beperkt bepreken berecht bereid bereiden bereids bereizen berekenen beren berin berken berokken berst berucht beschermd besje bespreker bessen best bestaand bestek bestel bestuurder betaald betalen betaler betamen bete betel betelen beten betrekken betrokkene beulen beunen beurs beurt bevak beval bevaren bevek bevelend beven bever beviel bevoelen bevolen bewaakt bewaarde bewaasd bewaken beweger bewenen bewening beweren bewering bewogen bezie bezinnen bezit bezwaar bezwaard bezwaren bidet bies biest biet bietje bijzonder biker billen binden binken bissen blaar blaasje bladderen bladen blak blaken blakeren blameren blanke blaren blaten blauw blauwen blazen blekken blieven blij blijf blijft blijk blijken blijvend blijver blikken blinde blink blode bloei bloem bloes blok blokker blond blonk blussen bock boden boede boenen boertje boete boeten boeter bogen bojaar bokken bolder bollen bomen bomer bommen bonden bonder boor boorden boost borat borden border bordes boren borgen borst bosje bossen bost boten boter bots botte bouwplaat boven bovenal bovien boxen bozig braak braden brak brand branden brandend brander breek brein breuk briet broed brokken bromfietsen bromfietser brommen brommer brommers bronzen brugge brugklasser brui bruid bruine bruis buien buigen buiken builen buisje buizen bullen bulten bundelen burin bushalte bussel buste buten butsen buur buurt buut cachet catchy categoriek charta checken checks chick cijfer claus closet complet consent contant contest context continu controle controleur controller convent crypt crypte daardoor daarmede daarop daarvan daarvoor daarzonder dabben dacht dagen dager daken dalen danken datanet daten datums dauwen dazen dealen decaliter decameter deciel decimaal deden deftig degen deken dekken deler deleten deletie delgen delven denkend denker dennen deren detail deugen deuken deunen dezen diaken dialoog dicht dichten dichter dichtzitten diezelfde dinges directe displays dixit docht dode doder doelen doen doge doken dokker dolen domen donder donker donkeren donkerte donkey doodlopen doodrijden doodtrappen doorlopend doorloper doornat doorrijder doortrapper dopen doren douw douwen doven draad draai draaier draak draden dragee dragen drager dragon dralen drang draven drenken driegen driekaart dringen drinker droeg drogen droger drong dronken droom droop drug drukken drukkend drukker drukte drums druus dubbel dubbelen dunken duren durf duur duurte duwer dwingen echt echten echter eender eenduidig eerst eerste eest eggen eiken eind einden einder eindje einze eisen elektrisch elkaars ellips engel enigen enkel enten entrijs eraan erachten erdoor erker ermede ernstig ervan erven ervoer ester eter etter ever evers examen export falie falset fase ficus fiets fietsen fietser filekaart film filmer filmpje filmvlak fits fitter flank flets flik floer floot flor florist fluor fluoresceren foor fort forte forto foto foton fout friste futloos gaden gamen gapen garages garen gashandel gasten gate gaven gazen gebaar gebal gebed gebedel gebeente gebeft gebel gebied gebieden geblaseerd gebobd gebod geboren geborgen gebruiker gebruis gedaas gedicht gedogen gedrongen geduld geen geest gefaseerd gegeerd gegeven gehaaid gehaakt gehoon geien gein gekken gekkerd gekleurd gekozene gelaagd gelal geld geldend gelding geleden geleed geleerde gelegen geleid geleiden gelen gelid gelieerd gelig gelijkaardig gelijke gelik gelubd gelui geluimd gemarkeerd gemeden gemis gemond genezen genist gepaald geraakt geraden geregel gereken geren gericht geroep geroepen gerst geruit geruststellend geslaagde gesmaakt gestaagd gestart getalm getapt getogen getrek gevaarlijk geval gevallen gevallene geveerd gevel gever gevoeg gevorderde gewaar gewand gewend geweven gewezen gewicht gewin gewold gewond gewonde geworden gewricht gezegeld gezicht gezien gezin gezind gezocht gezoden gezond gladden glanzen godin goed goedje goelijk gokker golden gondel goot gorden gorgel gouden grafen granen gratie gratig gratin graven grazen green greep grepen gres griep gries grijn grijns grijp grind griot groede groef groei groeien groen groene groenen groente groep groet groeten groeve groeven groeze grofte grootje groots grootte grot grote groter gulden haagt haaientanden haal haarde haas haast haat hadden hagen haken haler hall hallen halo halt halte halter halve halzen handeg handel hangen hanzen hard harden harder haren harst harsten haten have haven hazen healer hebber hebbes heden heeft heen heenweg heet heft heften heiden heien helder helen helft helhond hellen helmen helper henen henry herder herhaald herkenner hert hertalen hese hesen heten hevig hinder hoede hoeden hoeder hoef hoen hoeren hoest hoeven hogen holding holen holte honen hoofdwet hoofs hoogst hoogte hoogzit hoon hoor hoorn hopen horde horden horen horren hort horten houden houder housen hout houten houting houwen houwer hoven hozen http huiden huiken huilen huiven huren hypo icon ijdel ijzen ijzer indalen ineen informatief ingoed inhaken inkoud inleggen inrijgen insect instaan instampen instant instapper instoppen intens intron inval invallen invers inversie invoegen invoelen invuller inwijden inwit inzet issue item jarig jarige jogger jonge jongen jonger jongere jongeren jongleren jonker jouwe juiste jurist kaal kaantje kaar kaard kaars kaart kaats kabel kade kadee kaden kader kadet kaften kakel kaker kalmeren kalot kamer kamfer kamper kanaal kanen kansen kanton kapel kapen kaper kapo kapok kareel karen karet karot kart kartel karten kassen kasten kater katten kavel kazer keen keer keet keken kelen kendo kenen kennel kennen kenner kenteren kepen keper keppel kerel keren kering kerken kermen kern kerndeel kernen kersen kerven keten ketsen keur keuren keurig keurling keuze keuzen keuzes keven kezen kicken kieken kielen kiemen kienen kiepen kieren kiezel kiezer kijk kijker kijkgraag kijven kikken kilometer kindeken kinken kipper klaaf klaas klappen klaren klasse klaveren kleden klei kleien klein kleine kleinen kleinte kleppen kleren kletser kleumen kleun kleunen kleuren kleuring kleven klieren klinker klipper klissen kloet kloffie klont kloot klop klopje kloppen klopper klossen klotsen kluis klussen klutsen knal knappen knapper knapperen kniezen knijper knippen knipper knipperen knippers knisperen knoeien knopen knoppen knotje koeken koelen koen koepel koer koeren koetsen koken koker kolen komen komend kommen kompel kooien koopje kopbal kopen koper koppel koppen kopper kopt kopten koren koriste kort korten korter kortte koster koten koter kotter kouter kozen kramer krassen krijg krijger krijn krijs krijsen krijt krijten kring kringen kris kropen kroppen kruid kruiding kruif kruik kruim kruin kruit kubiek kuis kunde kunnen kuren kwaal kwader kwadrant kwant kwark kwart kwartje kwarto kwarts kwast kwetsen kwijl kwint laagjes laagte laatje laatst laatste label labiel lade laden lader lading lage lagen lager laken lambel lamel lammen lamoen landelijk landen landing lang lange langen langer langoer langs langst lans lapel lappen laren large laser lassen lasten laster lastig latei laten latent later latex lating latten lauden laven lazen lazer leasen lede leden leder leegte leen leer leerdoek leerlinge leertijd leesdoel leest leestest leestijd legen legende leger leggen legger leghen leiden leien leken lekken lekker lekkere lekkers lemen lenen lengen lengte lente lenzen leren lest letten letter leugen leuk leus leuter leuzen leven levend lever lezen lezer libel licht lichten lichter lichtgevend lichtpen lieden liegen lier lieve lieven lieverd lifter liggen liggend ligger lijden lijk lijkbus lijmen lijnen lijs lijst lijven lijzen likken likker link linken linkerd linkerrand linkerwand linkse lissen list listig liter loden loding loepen loever logen loggen loken lokker lompen lonen lonend loop loops loot lopen lopend loper lossen losser loten loven lozen lucht luchten luchtje luis luister lukken lussen lusten luster lustig luwte maagd maan maart maat mach macht mager maken maker makken makker malen maler mand manen maner manken mankeren maren marina maripa marker markt marmel marmer marter masker massage mastel masten matchen maten mater matter mazen medegaan medica medina medio meegaand meelijden meent meer meerijder meers mees meest meester meesteren meet meien meier melen melkkan melklijst menen mengen mennen meren merker messen mest mesten mester meteen meten meter methode metier metsen metser metten middel mieter mieters mijden milderen mindere minste misser missive mist misten mitsen mobiel mobile modaal modder model modest moede moeders moeien moeilijke moeken moeren moes moest moet moeten mogen moker molen molest moor moreen moren morgen morgens morren morsen mossen most moto motten mouten moven naakt naaste nachts nader naken namen namens natie natten neen neet negen neger neggen neigen nekton nemen nemer nepen neren neten neven nicht niet nietes nieuw nieuws nimmer niveau niveaus noemen noest nomen nood noor noords noot numeri nummer oeverkant officieel omdat omdijken omdolen omdopen omgaand omgekeerd omhalen omkat omstaan omvallen omverslaan omvoeren onbekend onbekende onder onderbouwd onderbreken onderdaan onderdeken onderen ondergaan onderhoudend onderhouder onderhout onderwijl ondier oneens oneer onfris ongekend ongeslagen ongevoerd onverhard onverlicht onzer oogsten oortje ootje ootjes opalen opdat opdoen opeen open openbaren opendoen opener opengaan opeten opgaan opgave opgaven opgeven opgevoed opgraven ophaler opkijken oplassen opleg oplettend oplichter opluchten opmalen oppassend oppasser oprichten oproeren opslaan opstaand opstapper opsteker opstoken opstoppen optassen optie optiek opvallend opveren opvoeden opvullen opwassen opzet opzetten orante orde order ordner orgaan origine oude ouder ouderdeel oudere ouderen ouders over overall overeen overlang overschot overschrijden overschrijver overstaan oversteek oversteker overtal overval overwal paaps paar paard paart paas pacen padden paden pakker pakket palen panden panding panen parel paren pareren paret parkeerdak pars parsen parten paspen passagiere passend passer passie passiva patch pater patsen pauken paus pausen pauze peer pekken penter peper peren permutatie pester peuter pieken pielen piep piepa piepel pieper pieren piesen piet pijler pijnen pijnpunt pijpen pikken pikker pillen pimpen pinken pint pinten pipet pissen plaat plaatje placet plaid plakken plan plane planting plassen platen platje plein pleit pleuren plint plokken plukken poef poepen pointe pokken politie politieagente politiek polster pompsteen popster porfier porfieren porster portal porteren portie portiek portier positie positron postaal posten poter potter praatje prakken pralen pramen prater precieus pref pressen prijken prins print printer proefexamen proefvak prof profiel profiler pudding punch punker punter puren pussen putdeksel putten raak raat racen raden radijs radium radix ragen rail raio rake rakel raken raket rakken ramen rammen ranken rapen ratio raven razen reactief rebel rebels recent recht rechte rechten rechter rechthoekig rechts rechtse rechtte rechute redactie redden rede reden reder reel reen reet refactie reflecteren reflectief regel regelbaar regelgen regels regen regenen regent regeren regest regio reien reiken reilen reis reizend rekel reken rekenen rekest rekken relatie remhendel remmer remover renderen renen renet rennen renner renten repel repelaar repelen repen resem rest resten reten revelaar revelen reven revers rexist rezen richter richtig richtingaanwijzer rieken rietje rijdek rijder rijen rijgen rijken rijmen rijpen rijst rijten rijtje rijven rijzen risico rist risten rite ritme rode roden roede roeien roeipen roemen roeper roeren roerpen roeten roeven roezen roken rond rondas ronde ronden rondje rondo rondom rondte rotatie rotje rotonde rotte rouge router ruften ruigte ruiten ruizen rund rundleren runnen russen rustig rusting sagen salet satan saven scala scalp schaaf schaak schaap schaar schab schadde schaden schaft schaften schalen schande schap schar scharde schare schart schatter schede scheen scheien schel schelen schelm schelp schemering schenen schep schepel scheper scheppen schepper scheren scherf scherm schermer scherp scherpen scheten schiep schieter schiften schijf schijn schijt schijten schijven schik schikken schil schild schim schimp schip schoen schoepen schol schold schonen schoof schoolgaan schoolman schools schooltas schoon schoor schoot schop schoren schot schoten schouwer schoven schraal schreeuw schrijn schrijnen schril schrokken schub schuif schuim schuins schuit schuld schulp schut schutten schuw scone scope scoren scorer scrip scullen seconde sectio seizing seraf serie sering serve servet shaken shirt shit shoppen short sids signaal silene sinas sinus sirene sits situatie situatief sjappen sjoel sjoelen skaat slaaf slaak slaan slaap slacht slachter slager slagpen slaken slangen slapen slappen slat slaven slecht slechten slechtje slechts sleden slee sleep sleet sleeuw slemp slet sleten slice sliep slim sloep sloor slopen sloven sluiken sluipen sluit sluiter sluizen smaden smaken smal smaler small smalt smalte smart smarten smeden smeder smeken smeren smeten smoel smoeltje smoor smukken smullen smuller snaken snappen sneden sneep snellen sneven snoep snorfietser snoten snuit snuiten soep solide solied sommig soppen spaak spaan spaat spade spaden spalken spalling spanen sparen sparing spats specht speed speek speels speeltuig speen speer speet spek speken spel spelden spelen speler speling spellen speller spelles spenen sperren speten spiegel spiegelglas spies spiets spijs spijts spillen spit spleen splits spoel spoelen spoken spoog spook spoorboot spoot spore sport sporten spoten spread sprei spreng spring sprint sprits sproke spuit spuiten spullen staaf staag staak staal staan staand staande staar staart staarten staat staats stad stage stagen staken stalen stampen stand stang stank stans stap stappen stapper star staren starren start starten starter stater statie statten steak steden stee steef steeg steek steel steels steen stegen stek stekel steken steker stekken stel stele stelen stellen steller stelling stempel sten stenen steng stenig step steppen ster sterk sterke sterken stern sterven steunen steur steuren steven stiel stift stikken stilstaan stilstaand stilzetten stippen stipt stoefen stoeien stoel stoep stoepa stoepband stoepen stoeprand stoer stoet stoken stokken stol stollen stolp stolpen stomp stompen stond stonde stoned stonk stool stoop stoot stop stoppel stoppen stopper store storen storing stort storten stoten stout stoven straal straat straatkat strak stralen strand stras straten stratus streed streek strek streken streks strelen streng strepen streven strike string strofe stroken stronk stroom stroop stropen stroppen struiken stuiken stuit stuiten stuken sturing stuurs stuwen stylen stylo suizing sullen systeem tabee tabel tabla tablet taboe taken takken tandem tanen tanken tapen tappen tassen tast teen tegel tegemoetkomen tegen tegenligger tehuis teilen teken telefoonnummer telen teler teling telkens tellen teller temen temer tenen tengel tenten tepel teren tergen terig terugkopen test tets teug teugel teugen tevens tezen thee tiend tienden tienen tier tijken tikkel tikker tiktak tillen time timen tinken tintel titel titels titer tittel tjappen toch tochtig toekeren toen toeslaan toestaan toet toeten toeter toeters toetser toezang togen token tokken tolken tollen tomen tonen toost toren tossen touche track train tram tramp tramrail trans translatie transparant trant trap trapper tras tree treil trek trekkar trekken trekker trekpen triangel trien trippen truc truck tuisen tukken tullen tunnel tweed tweern twijfel type uitboeken uitdeler uitdelgen uitdelven uitgeloten uitgestoten uitglijder uithoeken uitkijken uitkijker uitleggen uitlogen uitrotten uitstampen uitstap uitstekend uitstekken uitstoppen uittappen uitweg uitwijken uitwijzen uitzieken uitzitten vaag vadem vader vagen vake vaker vale valies vallei vamen vandaag vandaal vandaan vandaar vang vangst varen variante varken vasten vasthoudend vatten veder veest veevoer veilig veiling velgen vellen verachten verantwoord verantwoorden verbeiden verbenen verbinden verblijden verblinding verbodene verbond verbonden verbood verdek verdere verderf verdichting verdijd verdragen vereelt veren verenen vergiet vergoden verhangen verhard verharden verharder verhoopt verhouting verkeerd verkeersdeelnemer verkeersdode verkeersregel verkeersregelaar verkeersteken verknoopt verkoop verlakt verlangen verleden verleed verlegen verleider verleien verlenen verlener verlengen verleren verlezen verlicht verloden verlonen verluchting verluiden vermenen vernachten verpachten verplichting verrel verrichting vers verslinden verso verst verstellen verstoren verstuwen verte verteller vertillen vertrekken vertrokkene vervagen vervanger vervellen vervenen verver verwachter verweer verweiden verwelkt verzachten verzekerde verzenen verziend verzorgen vest vide vierel vierkant vierkanten vigeren vijfje villen vinder vinger vink vinken vinkje viseren vlaag vlagen vlakken vlieden vliegden vliegend vliegens vlieger vliemen vlieten vliezen vloeien vlogen voeden voeg voegen voelen voerder voeren voerplaats voetbad voetganger vogel voile volgen volgend volgende volgens volger volgorden volgordes volkoren vollen voller volleren volley volte volwassen vonden vonken vooraan vooraf vooral vooras voorbil voorgaan voorgaand voorgang voorhal voorhang voorlang voorleden voorleer voorleven voorlezer voorman voorn voorrand voorrangsregel voorruit voorspeld voorspelden voorspelen voorspellen voorspeller voorst voorstel voorstellen voorsteller voortaan voortellen voortgaan voorval voorwal voorzang voorzanger voorzij vore voren vorig vorken vormen vormend vormer vorsen vorst vort vozen vraagstaart vraat vrachtwagen vrachtwagenchauffeur vrager vreten vriendin vrind vroed vuiligheid vullen vuren vurig waaraan waardoor waarmede waarop waarschuwend waarvan waarvoor wachtel wachter waden wagen wagon waken waker walen walgen wallen wamen wandelaar wandelmars wanen wangen wankel wankelen wapen ware waren warm warmen warmer warmte wassen watten wecken weel ween wegel wegen wegens weger wegeren weggebruiker wegrenner weken wekken welk welken welker wellen wenen wenken weren werk werken werkend werker werpen werst werven wespen westelijk westen western weten wetland wetten weven wezel wezen wicht wieden wiegen wieken wielen wiemen wijd wijde wijden wijdte wijken wijle wijlen wijs wijten wijze wijzen wijzer wikkel wilde wilgen willen willens winde windel windelen winket winner winst winters wisse wissel wissen wisser wist witje witsel witten witter woeden woelen woerd wogen wollen wonden worden worgen worst wouden wreken zaaien zaan zacht zachte zachts zaden zander zavel zede zeden zeen zeer zegen zegge zegger zeiden zeiker zeken zekere zekers zelfstandige zemen zender zenen zengen zepen zeper zetten zetter zever zich zicht zichter zieken ziften zijnen zingen zinken zitten zittend zitter zoal zocht zoeker zoelen zoemen zoenen zoeten zoeven zogen zolder zondags zonde zonden zondig zonnen zonnig zorg zowaar zowat zucht zuigen zuipen zwaai zwaan zwaard zwaarden zwaarte zwakte zware zwart zwarte zwarten zwartje zweven zwiep".split(' '));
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

// ===== Terugknop van de browser en de telefoon (kwaliteitscontrole 1-1, zoals src/terug.js in Taal) =====
// Elk scherm krijgt een plek in de geschiedenis van de browser. Terug gaat dan naar het vorige scherm van Verkeer, en niet
// meer de app uit. Midden in een toets vraagt de app eerst of je wilt stoppen (dezelfde vraag als de knop Stoppen).
let TERUG_BEZIG = false;
const TERUG_OVERSLAAN = ['spel', 'uitslag'];   // een afgelopen ronde of uitslag sla je met terug over
function geschiedenis(s, a) {
  if (TERUG_BEZIG) return;
  const st = history.state, nieuw = { verkeer: 1, s, a: typeof a === 'string' || typeof a === 'number' ? a : null };
  try { if (!st || !st.verkeer || st.s === s) history.replaceState(nieuw, ''); else history.pushState(nieuw, ''); } catch (e) { }
}
window.addEventListener('popstate', e => {
  const st = e.state;
  if (SCHERM === 'spel' && R) {   // tijdens een ronde of toets: blijf staan en doe wat de knop Stoppen doet
    try { history.pushState({ verkeer: 1, s: 'spel', a: null }, ''); } catch (x) { }
    const knop = $('#stop'); if (knop) knop.click();
    return;
  }
  if (!st || !st.verkeer) return;
  if (TERUG_OVERSLAAN.includes(st.s)) { try { history.back(); } catch (x) { } return; }
  TERUG_BEZIG = true;
  try { go(st.s, st.a == null ? undefined : st.a); } catch (x) { go('home'); } finally { TERUG_BEZIG = false; }
});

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
    (R.soort === 'instap' ? '' : R.ld ? '<button class="knop" id="nog">Nog een ronde</button><button class="knop zacht" id="les">Terug naar de les</button>' : R.exk ? '<button class="knop" id="nogex">Nog een keer</button>' : '') + (fout.length && R.soort !== 'oef' && (!gezinAan() || S.gezin) ? '<button class="knop" id="oeffout">Oefen je fouten</button>' : '') + '<button class="knop zacht" id="thuis">Naar het begin</button></div></div>';
  if (fout.length && R.soort !== 'oef') h += '<div class="sectie">Dit ging fout</div><div class="fouten">' + fout.map(a => { const q = VRAGEN[a.id]; return '<div class="kaart"><div class="rij" style="align-items:flex-start;gap:16px">' + (q.beeld ? '<div style="flex:0 0 min(300px,100%)">' + beeldSvg(q.beeld) + '</div>' : '') + '<div style="flex:1;min-width:220px"><b>' + esc(q.v) + '</b>' + (q.sub ? '<p class="sub" style="font-size:15px">' + esc(q.sub) + '</p>' : '') + '<p class="klein" style="margin:8px 0 4px">Jouw antwoord: <span class="vrij">' + antwTekst(q, a.keuze) + '</span>' + (a.zk === true ? ' (zeker)' : a.zk === false ? ' (twijfel)' : '') + '</p><p class="klein" style="margin:0 0 8px">Goed antwoord: <b>' + goedTekst(q) + '</b></p><div class="uitleg fout" style="font-size:15px">' + esc(q.u || '') + '</div></div></div></div>'; }).join('') + '</div>';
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

// ===== Toets bewaren en na herladen verdergaan (kwaliteitscontrole 1-1, advies rapport) =====
// Alleen voor de lestoets, de instaptoets en het proefexamen. Alleen op dit apparaat (localStorage), hoogstens één dag,
// zonder persoonsgegevens: de nummers van de vragen, de gegeven antwoorden en waar je was. Bij het proefexamen loopt de
// klok niet door terwijl de app dicht was: de resterende tijd wordt bewaard.
const HERVAT_SLEUTEL = 'verkeeropniveau-lopend', HERVAT_SOORTEN = ['toets', 'instap', 'examen'];
function hervatBewaar() {
  try {
    if (!R || R.klaar || !HERVAT_SOORTEN.includes(R.soort)) return;
    const o = { t: Date.now(), soort: R.soort, ld: R.ld ? R.ld.id : null, exk: R.exk || null, lijst: R.lijst, i: R.i, antw: R.antw, naam: R.naam,
      instap: R.instap || null, gr: (typeof S !== 'undefined' && S && S.groep) || 0, niv: (typeof S !== 'undefined' && S && S.niveau) || 0, rest: R.eind ? Math.max(0, R.eind - Date.now()) : 0, hint: R.hint || null, keuze: !!R.keuze };
    localStorage.setItem(HERVAT_SLEUTEL, JSON.stringify(o));
  } catch (e) { }
}
function hervatWeg() { try { localStorage.removeItem(HERVAT_SLEUTEL); } catch (e) { } }
function hervatLees() {
  try {
    const o = JSON.parse(localStorage.getItem(HERVAT_SLEUTEL) || 'null');
    if (!o || !HERVAT_SOORTEN.includes(o.soort) || !(Date.now() - o.t < DAG) || !Array.isArray(o.lijst) || !o.lijst.every(id => VRAGEN[id])) { hervatWeg(); return null; }
    if (o.soort === 'toets' && !LD[o.ld] || o.soort === 'examen' && !EXAMENS[o.exk] || !(o.i >= 0 && o.i < o.lijst.length)) { hervatWeg(); return null; }
    return o;
  } catch (e) { hervatWeg(); return null; }
}
function hervatStart(o) {
  R = { soort: o.soort, lijst: o.lijst, i: o.i, antw: o.antw || [], naam: o.naam, keuze: o.keuze };
  if (o.soort === 'toets') R.ld = LD[o.ld];
  if (o.soort === 'examen') { R.ex = EXAMENS[o.exk]; R.exk = o.exk; R.eind = o.rest ? Date.now() + o.rest : 0; }
  if (o.soort === 'instap') { R.instap = o.instap; if (S && o.gr && !S.groep) S.groep = o.gr; if (S && o.niv && !S.niveau) S.niveau = o.niv; }
  if (o.hint) R.hint = o.hint;
  go('spel');
}
// Op het beginscherm: vraag of het kind verder wil met de toets die nog open stond.
function hervatVraag() {
  const o = hervatLees(); if (!o || (R && !R.klaar)) return;
  const wat = o.soort === 'instap' ? 'de instaptoets' : o.soort === 'examen' ? 'het ' + EXAMENS[o.exk].naam.toLowerCase() : 'de toets ' + LD[o.ld].naam;
  const d = document.createElement('div'); d.className = 'kaart hervat'; d.id = 'hervat'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Verder met je toets');
  d.innerHTML = '<p style="margin:0 0 10px"><b>Je was bezig met ' + esc(wat) + '.</b> Je was bij vraag ' + (o.i + 1) + ' van ' + o.lijst.length + '.</p><div class="rij"><button class="knop" id="hervatJa">Verder met de toets</button><button class="knop zacht" id="hervatNee">Opnieuw beginnen</button></div>';
  const w = document.querySelector('#app .wrap') || document.querySelector('#app'); if (!w) return;
  w.prepend(d);
  $('#hervatJa').onclick = () => hervatStart(o);
  $('#hervatNee').onclick = () => { hervatWeg(); d.remove(); };
}

/* ===== Vraagsoort 'route': sleep het poppetje naar de goede plek (Sander 25-12, voorstel I1, literatuur 16) =====
   Het kind sleept zichzelf (jij) over de tekening naar een genummerde plek, of tikt op de plek (zonder slepen, ook met
   het toetsenbord: Tab en Enter, of het cijfer). Bij twee of drie stappen zet het kind de plekken na elkaar; de lijn laat
   de route zien. Pas als alle stappen gezet zijn, wordt nagekeken. Telt niet als meerkeuze.
   Vraag: { t:'route', v, beeld, start:[x,y] of {x,baan}, jij:'fiets'|'voetganger', plekken:[{ id:'1', x, y }|{ id, x, baan, dy }], a:['2','4'],
            fout:{ '1': 'waarom plek 1 niet goed is' }, u } */
let WEG_L = null;   // lagen van de laatst getekende weg (wegSvg), voor plekken die op een baan liggen
function routePunt(p) {
  if (Array.isArray(p)) return { x: p[0], y: p[1] };
  if (p.baan && WEG_L) { const l = WEG_L[p.baan] || WEG_L.rechts; return { x: p.x, y: l.y + l.h / 2 + (p.dy || 0) }; }
  return { x: p.x, y: p.y };
}
function routeJijSvg(soort) {
  const icoon = soort === 'voetganger'
    ? '<circle cx="0" cy="-4" r="3.2" fill="#fff"/><path d="M0 -1 V5 M-4 2 H4 M0 5 L-3 10 M0 5 L3 10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
    : '<circle cx="-5" cy="4" r="3.6" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="5" cy="4" r="3.6" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M-5 4 L-1 -3 L5 4 M-1 -3 H3 M1 -6 H4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  return '<circle r="15" fill="#C8651A" stroke="#fff" stroke-width="2.5"/>' + icoon;
}
// tekening + plekken + jij; geeft html terug (de plekken krijgen data-plek)
function routeBeeldHtml(q) {
  let html = beeldSvg(q.beeld);
  const st = routePunt(q.start);
  const plekken = q.plekken.map(p => { const c = routePunt(p); return `<g class="plek" data-plek="${esc(p.id)}" tabindex="0" role="button" aria-label="Plek ${esc(p.id)}"><circle class="raak" cx="${c.x}" cy="${c.y}" r="24" fill="transparent"/><circle class="rond" cx="${c.x}" cy="${c.y}" r="13"/><text x="${c.x}" y="${c.y + 5}" text-anchor="middle">${esc(p.id)}</text></g>`; }).join('');
  const laag = `<g class="routelaag"><path id="routeLijn" d="M${st.x} ${st.y}" fill="none" stroke="#C8651A" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>${plekken}<g id="routeJij" class="routejij" transform="translate(${st.x} ${st.y})" aria-hidden="true">${routeJijSvg(q.jij)}</g></g>`;
  html = html.replace('role="img"', 'role="group"');   // schermlezers moeten de plekken (knoppen) in de tekening kunnen vinden
  const i = html.lastIndexOf('</svg>');
  return i < 0 ? html : html.slice(0, i) + laag + html.slice(i);
}
function routeVak(q) {
  return '<p class="soortuitleg" id="routeTip">' + (q.a.length > 1 ? 'Stap 1 van ' + q.a.length + '. ' : '') + 'Sleep het poppetje naar een plek, of tik op de plek.</p>' +
    '<div class="rij"><button class="knop zacht" id="opnieuw">Opnieuw</button></div>';
}
// Interactie. kies(keuze) wordt aangeroepen met de rij gekozen plekken zodra alle stappen gezet zijn.
function routeStart(q, kies, klaar) {
  const svg = document.querySelector('#beeld svg'), jij = $('#routeJij'), lijn = $('#routeLijn'); if (!svg || !jij) return;
  const st = routePunt(q.start), punt = {}; q.plekken.forEach(p => punt[p.id] = routePunt(p));
  let rij = [], sleep = false;
  const zetJij = (x, y) => jij.setAttribute('transform', `translate(${x} ${y})`);
  const teken = () => {
    const pts = [st].concat(rij.map(id => punt[id]));
    lijn.setAttribute('d', pts.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join(' '));
    const nu = pts[pts.length - 1]; zetJij(nu.x, nu.y);
    document.querySelectorAll('.plek').forEach(g => { const n = rij.indexOf(g.dataset.plek); g.classList.toggle('gekozen', n >= 0); });
    const tip = $('#routeTip'); if (tip && !klaar()) tip.textContent = (q.a.length > 1 ? 'Stap ' + Math.min(rij.length + 1, q.a.length) + ' van ' + q.a.length + '. ' : '') + 'Sleep het poppetje naar een plek, of tik op de plek.';
  };
  const zet = id => {
    if (klaar() || rij.length >= q.a.length || !punt[id]) return;
    if (rij[rij.length - 1] === id) return;   // twee keer dezelfde plek achter elkaar telt niet
    const g = document.querySelector('.plek[data-plek="' + id + '"]'); if (g && g.classList.contains('isfout')) { teken(); return; }   // rood na de hint: niet meer te kiezen (ook niet met slepen of een cijfer)
    rij.push(id); teken();
    if (rij.length === q.a.length) kies(rij.slice());
  };
  const reset = () => { if (klaar()) return; rij = []; teken(); };
  R.routeReset = reset;
  const svgPunt = e => { const m = svg.getScreenCTM(); if (!m) return null; const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(m.inverse()); };
  const dichtst = p => { let best = null, bd = 34; for (const id of Object.keys(punt)) { const d = Math.hypot(punt[id].x - p.x, punt[id].y - p.y); if (d < bd) { bd = d; best = id; } } return best; };
  jij.style.touchAction = 'none'; svg.style.touchAction = 'pinch-zoom';
  jij.addEventListener('pointerdown', e => { if (klaar() || rij.length >= q.a.length) return; sleep = true; try { jij.setPointerCapture(e.pointerId); } catch (x) { } jij.classList.add('sleept'); e.preventDefault(); });
  jij.addEventListener('pointermove', e => { if (!sleep) return; const p = svgPunt(e); if (p) zetJij(p.x, p.y); });
  const los = e => { if (!sleep) return; sleep = false; jij.classList.remove('sleept'); const p = svgPunt(e), id = p && dichtst(p); if (id) zet(id); else teken(); };
  jij.addEventListener('pointerup', los); jij.addEventListener('pointercancel', () => { sleep = false; jij.classList.remove('sleept'); teken(); });
  document.querySelectorAll('.plek').forEach(g => {
    g.onclick = () => zet(g.dataset.plek);
    g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); zet(g.dataset.plek); } };   // niet doorgeven: anders slaat Enter de uitleg over
  });
  const knop = $('#opnieuw'); if (knop) knop.onclick = reset;
  R.routeToets = k => { if (punt[k]) zet(k); };
  teken();
}
// na het antwoord (oefenen): goede plekken groen, foute rood, en de goede route als groene lijn
function routeNakijk(q, keuze) {
  document.querySelectorAll('.plek').forEach(g => { g.onclick = null; g.onkeydown = null; g.removeAttribute('tabindex'); const id = g.dataset.plek; if (q.a.includes(id)) g.classList.add('isgoed'); else if ((keuze || []).includes(id)) g.classList.add('isfout'); });
  const laag = document.querySelector('.routelaag'); if (!laag) return;
  const pts = [routePunt(q.start)].concat(q.lijn ? q.lijn.map(routePunt) : q.a.map(id => routePunt(q.plekken.find(p => p.id === id))));   // q.lijn: de echte route (bijv. een ruime bocht)
  const goed = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  goed.setAttribute('d', pts.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join(' ')); goed.setAttribute('class', 'routegoed');
  laag.insertBefore(goed, laag.firstChild);
}
// eerste foute plek met de uitleg waarom die plek niet goed is
function routeFoutTekst(q, keuze) { const id = (keuze || []).find((k, i) => k !== q.a[i]); return id && q.fout && q.fout[id] ? q.fout[id] : ''; }

/* ===== Balk bovenin: in alle vakken gelijk (Sander 25-12, ontwerp thread 20, platform/balk/voorstel-balk.png) =====
   Dashboard · Niveaus · Planning · Foutenbank · Oefentoets · Ouders · Account. Docent valt weg: Verkeer heeft geen eigen
   docentoverzicht (wat niet in een vak zit, hoort er niet bij; thread 20, 25-12). Zelfde stijl als Rekenen:
   pilknoppen onder de kop, de actieve knop oranje. Voor Verkeer:
   - Planning = herhalen en aftellen naar het verkeersexamen
   - Foutenbank = Leer van je fouten
   - Oefentoets = de proefexamens (verkeersexamen en brommer); de lestoets blijft bij de les
   De uitlegfilmpjes blijven bij de les (en onder Niveaus). */
const KOP = {
  menu: [['home', 'Dashboard'], ['niveaus', 'Niveaus'], ['planning', 'Planning'], ['fouten', 'Foutenbank'], ['oefentoets', 'Oefentoets'], ['ouder', 'Ouders'], ['account', 'Account']],
  bij: { niveau: 'niveaus', les: 'niveaus', films: 'niveaus' },   // onder welk knop een scherm valt
  zonder: ['welkom', 'gezinKoppel', 'gezinGesloten', 'schoolLogin', 'instapKlas', 'spel'],   // geen balk (eerste keer, inloggen, tijdens een vraag)
};
function kopBalk() {
  const m = $('#appmenu'); if (!m) return;
  const binnen = !!S.naam && !KOP.zonder.includes(SCHERM) && (typeof gezinToegang !== 'function' || gezinToegang());
  let aan = KOP.bij[SCHERM] || SCHERM;
  if (SCHERM === 'uitslag' && R) aan = R.soort === 'examen' ? 'oefentoets' : R.fouten ? (R.naam === 'Herhalen' ? 'planning' : 'fouten') : 'niveaus';
  m.innerHTML = binnen ? KOP.menu.map(([k, t]) => '<button data-kop="' + k + '"' + (aan === k ? ' class="aan" aria-current="page"' : '') + '>' + t + '</button>').join('') : '';
  if (m.parentNode) m.parentNode.hidden = !binnen;   // oude iPads kennen :has() niet
  document.body.classList.toggle('metbalk', binnen);   // Ouders staat dan in de balk, niet nog een keer rechtsboven
  const actief = m.querySelector('.aan'); if (actief) m.scrollLeft = Math.max(0, actief.offsetLeft - 24);   // smal scherm: de actieve knop in beeld
  const meer = () => m.classList.toggle('meer', m.scrollLeft + m.clientWidth < m.scrollWidth - 4);
  m.onscroll = meer; meer();
  m.querySelectorAll('[data-kop]').forEach(b => b.onclick = () => { piep('tik'); if (b.dataset.kop !== 'ouder') OUDER_OPEN = false; if (R && R.klok) clearInterval(R.klok); go(b.dataset.kop); });
}

// ---------- Niveaus: eerst de instaptoets, dan alle niveaus ----------
function schNiveaus() {
  band('Alle niveaus', 'Niveaus', 'Van groep 3 tot en met klas 4. Kies een niveau en dan een les.');
  let h = '<div class="wrap">';
  // met een account (ouder of school) één keer per maand opnieuw, meteen weer als het niveau omhoog ging (instapMag, Sander 28-12)
  const im = instapMag();
  if (!im.mag) h += '<div class="kaart instapkaart" style="margin-bottom:18px"><span class="eyebrow">Jouw niveau</span><p style="margin:6px 0 0">' + 'Je mag de toets één keer per maand doen. Dat kan weer vanaf <b>' + instapVanafTekst(im) + '</b>. Ging je niveau de vorige keer omhoog? Dan mag het meteen weer. ' + (S.school ? '' : 'Je ouder kan het ook eerder toestaan.') + '</p><p class="zacht klein" style="margin:6px 0 0">Haal je alle toetsen van je niveau? Dan ga je vanzelf omhoog.</p></div>';
  else h += '<div class="kaart instapkaart" style="margin-bottom:18px"><div class="rij"><div><span class="eyebrow">Instaptoets</span><h2 style="font-size:24px;margin-top:4px">' + (S.instap ? 'Doe de instaptoets opnieuw' : 'Doe de instaptoets') + '</h2><p class="zacht klein" style="margin:4px 0 0">12 vragen. Daarna weet je op welk niveau je kunt beginnen.</p></div><span class="sp"></span><button class="knop" id="instap">' + (S.instap ? 'Opnieuw' : 'Doe de test') + '</button></div></div>';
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

/* ===== Ouderomgeving Op Niveau: koppelen met een ouderaccount, voortgang bewaren, abonnement =====
   Staat uit zolang GEZIN.url leeg is (zoals nu): dan werkt de app helemaal op het apparaat, zoals altijd.
   Bij de lancering vul je GEZIN.url in (of zet je window.GEZIN_URL). Dan:
   - koppelt een kind de app met de koppelcode uit het ouderportaal (link ...?koppel=ABCD-EFGH),
   - gaat de voortgang naar de ouderomgeving (functie app?app=verkeer) en terug naar andere apparaten,
   - stopt het oefenen netjes als het abonnement afloopt; niets gaat verloren. */
const GEZIN = { url: (typeof window !== 'undefined' && 'GEZIN_URL' in window) ? window.GEZIN_URL : 'https://pgdnappzbdlukhtjpkhk.supabase.co', portaal: 'https://op-niveau.nl/account.html', app: 'verkeer' };
const GEZIN_SLEUTEL_OUTBOX = 'verkeeropniveau-outbox';
const GEZIN_KOPPEL = (() => { try { return (new URLSearchParams(location.search).get('koppel') || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12); } catch (e) { return ''; } })();
let syncStatus = '', syncFout = '', _syncBezig = null, _vuil = false, syncTijd = 0, syncTerug = '-';

const gezinAan = () => !!GEZIN.url;
const gezinUrl = () => GEZIN.url.replace(/\/$/, '') + '/functions/v1/app?app=' + GEZIN.app;
function gezinToegang() { if (!S.gezin) return true; const t = S.toegang; return !t || (t.ok !== false && (!t.tot || Date.now() < t.tot)); }
function gezinBlok(naam) { return S.gezin && !gezinToegang() && !['gezinGesloten', 'gezinKoppel', 'welkom'].includes(naam) ? 'gezinGesloten' : naam; }

// ---------- outbox met antwoorden (blijft bewaard tot de server ze heeft) ----------
function outbox() { try { return JSON.parse(localStorage.getItem(GEZIN_SLEUTEL_OUTBOX) || '[]'); } catch (e) { return []; } }
function zetOutbox(l) { try { localStorage.setItem(GEZIN_SLEUTEL_OUTBOX, JSON.stringify(l.slice(-1000))); } catch (e) { } }
function gezinEvent(e) {
  if (!S.gezin && !S.school) return;
  if (S.school && typeof schoolAan === 'function' && !schoolAan()) return;   // school uitgezet: niets meer naar de school
  const l = outbox(); l.push(Object.assign({ eid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), tijd: Date.now() }, e)); zetOutbox(l);
}
function gezinVuil() { _vuil = true; }

// ---------- samenvoegen (zelfde regels als de server: nieuwste wint, tellers het hoogste) ----------
const GZ_MAX = new Set(['pt', 'sterren', 'g', 'f', 'instapVrij']);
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
  const eigen = { pin: S.pin, stem: S.stem, gezin: S.gezin, toegang: S.toegang, school: S.school, zaad: S.zaad };
  if (S.school) eigen.leessteun = S.leessteun;   // schoolaccount: dyslexiemodus alleen op dit apparaat
  const [oud, nieuw] = (S.upd || 0) <= (staat.upd || 0) ? [S, staat] : [staat, S];
  const m = gzMerge(oud, nieuw); m.upd = Math.max(S.upd || 0, staat.upd || 0);
  for (const k of ['id', 'klas']) delete m[k];
  S = Object.assign(nieuweToestand(), m, eigen, { naam: staat.naam || S.naam });
  try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { }
}
function teVersturen() { const o = Object.assign({}, S); for (const k of ['pin', 'gezin', 'toegang', 'stem', 'opnTest', 'school', 'zaad']) delete o[k]; return o; }   // zaad (proef werkvormen) blijft op het apparaat: alleen de arm gaat mee met een item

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
  S.gezin = { id: j.id, code: j.code, naam: j.naam, klas: j.klas }; S.demoAcc = !!j.demo;
  // demo voor scholen: de proefleerling zit in de groep die op het startscherm is gekozen (?groep=3..8), anders groep 6 (zelfde regel als Rekenen PR 211)
  if (j.demo && globalThis.OPN_GROEP >= 3 && globalThis.OPN_GROEP <= 8) S.gezin.klas = 'groep ' + globalThis.OPN_GROEP;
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
  if (!gezinAan() || !(S.gezin || S.school)) return Promise.resolve();
  if (S.school && typeof schoolAan === 'function' && !schoolAan()) return Promise.resolve();   // school uitgezet: niets versturen
  if (_syncBezig) return _syncBezig;
  if (S.school) {   // schoolaccount (school.js): naar de functie school, met de samenvatting voor de leerkracht
    _syncBezig = schoolSync().then(() => { syncStatus = 'ok'; syncFout = ''; syncTijd = Date.now(); _vuil = false; })
      .catch(e => { syncStatus = 'fout'; syncFout = e.message || ''; if (e.status === 401) { toast('Log opnieuw in met je inlogcode.'); } })
      .finally(() => { _syncBezig = null; });
    return _syncBezig;
  }
  _syncBezig = (async () => {
    const ev = outbox().slice(0, 300);
    try {
      const j = await gezinPost({ actie: 'sync2', id: S.gezin.id, code: S.gezin.code, staat: teVersturen(), events: ev, vak: opnDossierVak() || undefined });
      const was = gezinStand(j.toegang);
      if (j.toegang && j.toegang.ok) {
        const klaar = new Set(j.verwerkt || []); zetOutbox(outbox().filter(e => !klaar.has(e.eid)));
        syncTerug = j.staat && j.staat.w ? String(Object.keys(j.staat.w).length) : '0';
        if (j.staat) {
          const voor = JSON.stringify(teVersturen()); gezinNeemOver(j.staat);
          // Voortgang van een ander apparaat binnengekomen: het startscherm opnieuw tekenen (niet midden in een oefening).
          if (JSON.stringify(teVersturen()) !== voor && SCHERM === 'home') go('home');
        }
        if (j.steun) steunVanServer(j.steun);
        _vuil = false;
      }
      syncStatus = 'ok'; syncFout = ''; syncTijd = Date.now();
      if (was && !gezinToegang() && SCHERM !== 'gezinGesloten') go('gezinGesloten');
    } catch (e) { syncStatus = 'fout'; syncFout = e.message || ''; }
    finally { _syncBezig = null; }
  })();
  return _syncBezig;
}

// ---------- ouderhoek: stand van de koppeling ----------
function gezinOuderKaart() {
  if (!gezinAan()) return '';
  if (S.school) return schoolKaartHtml();
  if (!S.gezin) return '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Ouderaccount</span><p class="klein">Met een ouderaccount bewaart u de voortgang veilig en kunt u op meer apparaten oefenen. Maak in het ouderportaal een koppelcode en typ die hier.</p><div class="rij"><button class="knop klein" id="gzNaarKoppel">Koppelcode invoeren</button><a class="knop klein zacht" href="' + GEZIN.portaal + '" target="_blank" rel="noopener">Ouderportaal</a></div></div>';
  return '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Ouderaccount</span><p class="klein">Gekoppeld als <b>' + esc(S.gezin.naam || S.naam) + '</b>' + (S.gezin.klas ? ' (' + esc(S.gezin.klas) + ')' : '') + '. De voortgang wordt bewaard in de ouderomgeving' + (syncStatus === 'fout' ? '; nu even niet: ' + esc(syncFout) : '') + '.' + (syncStatus === 'ok' && syncTijd ? ' Laatst opgeslagen om ' + new Date(syncTijd).toTimeString().slice(0, 5) + '.' : '') + (S.gezin.id ? ' <span class="zacht">Kenmerk ' + esc(String(S.gezin.id).slice(0, 4).toUpperCase()) + ' · ' + Object.keys(S.w || {}).length + '/' + syncTerug + (S.toegang && S.toegang.ok === false ? ' · geen toegang' : '') + '</span>' : '') + '</p><a class="knop klein zacht" href="' + GEZIN.portaal + '" target="_blank" rel="noopener">Ouderportaal</a></div>';
}
function gezinOuderKnoppen() {
  const b = $('#gzNaarKoppel'); if (b) b.onclick = () => go('gezinKoppel');
  const u = $('#scUit'); if (u) u.onclick = () => schoolUitloggen();
  // ouderhoek open: meteen opslaan en laten zien of het lukte (ook na een fout)
  if (S.gezin && !_syncBezig && Date.now() - syncTijd > 5000) { const voor = syncStatus + syncTijd; sync().then(() => { if (SCHERM === 'ouder' && syncStatus + syncTijd !== voor) schOuder(); }); }
}

// ---------- opstarten ----------
function gezinStart() {
  if (!gezinAan()) return null;
  setInterval(() => { if (_vuil || outbox().length) sync(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync(); });
  // Demo voor scholen: "Opnieuw beginnen" geeft ?opnieuw=1 mee. Alleen bij een proefleerling van een democode
  // (S.demoAcc, of de bijnaam Demo die de server daar altijd geeft) begint dit vak opnieuw. Echte leerlingen blijven ongemoeid.
  if (GEZIN_KOPPEL && /[?&]opnieuw=1/.test(location.search) && S.gezin && (S.demoAcc || S.gezin.naam === 'Demo')) {
    try { [SLEUTEL, GEZIN_SLEUTEL_OUTBOX].forEach(k => localStorage.removeItem(k)); } catch (e) { } S = nieuweToestand(); }
  if ((GEZIN_KOPPEL || GEZIN_SLEUTEL) && !S.gezin) return 'gezinKoppel';   // al gekoppeld: code negeren
  if (S.school) sync();
  if (S.gezin) sync().then(() => { if (!gezinToegang() && SCHERM !== 'gezinGesloten') go('gezinGesloten'); });
  return null;
}

/* ===== Op school: inloggen met de inlogcode van het kaartje en een kleine samenvatting voor de leerkracht · © 2026 Op Niveau =====
   Alles loopt via het EU-platform van Op Niveau (Supabase, functie `school`), net als in Rekenen en Engels.
   Op de server staat van een leerling alleen een nummer in de klas. Een naam blijft op dit apparaat.
   De leerkracht ziet de klas in het gedeelde overzicht van alle vakken (Rekenen, kwaliteit/). Dit vak levert daarvoor:
   - een samenvatting met alleen getallen (samenvattingRij), bij elke opslag;
   - 'fout'-events zonder getypte antwoorden (voor de moeilijkste regels van de klas);
   - 'signaal'-events: vastgelopen (de noodrem ging aan).
   SCHOOL_AAN: staat aan sinds het gedeelde overzicht (Rekenen PR 287) live is. Met window.SCHOOL_AAN = false (of SCHOOL_AAN hieronder op
   false en opnieuw uitrollen) is de knop weg, kan niemand inloggen en stuurt ook een apparaat dat al is ingelogd niets meer naar de school. */

const SCHOOL_AAN = (typeof window !== 'undefined' && 'SCHOOL_AAN' in window) ? !!window.SCHOOL_AAN : true;
const schoolAan = () => SCHOOL_AAN && gezinAan();
const schoolUrl = () => GEZIN.url.replace(/\/$/, '') + '/functions/v1/school?app=' + GEZIN.app;

async function schoolPost(d) {
  let r; try { r = await fetch(schoolUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); }
  catch (e) { throw new Error('Geen verbinding met de server.'); }
  let j = {}; try { j = await r.json(); } catch (e) { }
  if (!r.ok || j.fout) { const f = new Error(j.fout || ('Fout ' + r.status)); f.status = r.status; throw f; }
  return j;
}

// ---------- leerling: inloggen ----------
async function schoolInloggen(code) {
  if (!schoolAan()) throw new Error('Inloggen met een schoolkaartje kan nu niet.');
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length !== 10) throw new Error('Een inlogcode heeft 10 tekens, bijvoorbeeld ABCDE-FGHJK.');
  const j = await schoolPost({ actie: 'aanmelden', code });
  const eigen = { pin: S.pin, stem: S.stem };
  S = Object.assign(nieuweToestand(), eigen);
  if (j.staat) gezinNeemOver(j.staat);
  S.school = { id: j.id, code: j.code, nr: String(j.nr || j.naam || ''), klas: String(j.klasnaam || ''), naam: String(j.school || '') };
  S.naam = String(j.naam || ('Leerling ' + (j.nr || '')));
  delete S.opnTest; delete S.gezin; delete S.toegang;
  // nieuw en nog geen niveau: begin bij de groep van de klas
  if (!j.staat && !S.instap) { const g = (/groep\s*(\d)/i.exec(String(j.klas || '')) || [])[1]; if (+g >= 3) S.niveau = KLASSEN[Math.min(9, +g - 3)][1]; }
  try { localStorage.removeItem(GEZIN_SLEUTEL_OUTBOX); } catch (e) { }
  S.upd = Date.now(); bewaar(); gezinVuil();
  return j;
}
function schSchoolLogin() {
  if (!schoolAan()) return go(S.niveau ? 'home' : 'welkom');
  band('Op school', 'Log in met je kaartje', 'Je leerkracht geeft je een kaartje met een inlogcode. Daarmee kom je op elk apparaat terug bij je eigen voortgang.');
  app().innerHTML = '<div class="wrap"><div class="welkom kaart"><span class="eyebrow">Op school</span><h2>Typ je inlogcode</h2><p class="zacht">De code staat op je kaartje.</p>' +
    (Object.keys(S.w || {}).length ? '<div class="melding" id="scLet">Let op: wat je hier zonder kaartje hebt geoefend, gaat niet mee. Na het inloggen zie je de voortgang van je kaartje.</div>' : '') +
    '<input class="invoer" id="scCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE-FGHJK" maxlength="13">' +
    '<div class="rij" style="margin-top:12px"><button class="knop" id="scStart">Inloggen</button><button class="terug" id="scTerug">← Terug</button></div><div id="scMelding"></div></div></div>';
  const doe = async () => {
    const b = $('#scStart'); b.disabled = true; $('#scMelding').innerHTML = '';
    try { await schoolInloggen($('#scCode').value); toast('Welkom, ' + S.naam + '!'); sync(); go(S.niveau ? 'home' : 'welkom'); }
    catch (e) { $('#scMelding').innerHTML = '<div class="melding fout">' + esc(e.status === 429 ? 'Te vaak geprobeerd. Wacht een kwartiertje.' : e.message || 'Deze inlogcode klopt niet.') + '</div>'; b.disabled = false; }
  };
  $('#scStart').onclick = doe; $('#scCode').addEventListener('keydown', e => { if (e.key === 'Enter') doe(); });
  $('#scTerug').onclick = () => go(S.niveau ? 'home' : 'welkom');
}
function schoolKnopHtml() { return schoolAan() && !S.school && !S.gezin ? '<button class="terug" id="scWelkom" style="margin-top:8px">Ik heb een inlogcode van school</button>' : ''; }
function schoolKnopAan() { const b = $('#scWelkom'); if (b) b.onclick = () => go('schoolLogin'); }

// ---------- opslaan bij de school ----------
// De dyslexiemodus (leessteun) blijft op dit apparaat: die hoort bij één kind en gaat niet naar de school.
function schoolStaat() { const o = teVersturen(); o.naam = ''; delete o.leessteun; return o; }
async function schoolSync() {
  const ev = outbox().slice(0, 300);
  let j = await schoolPost({ actie: 'sync2', id: S.school.id, code: S.school.code, staat: schoolStaat(), events: ev, samenvatting: samenvattingRij(), vak: opnDossierVak() || undefined });
  if (j.vraagStaat) j = await schoolPost({ actie: 'sync2', id: S.school.id, code: S.school.code, staat: schoolStaat(), events: [], samenvatting: samenvattingRij() });
  const klaar = new Set(j.verwerkt || []); zetOutbox(outbox().filter(e => !klaar.has(e.eid)));
  if (j.staat) { const voor = JSON.stringify(teVersturen()); gezinNeemOver(j.staat); if (JSON.stringify(teVersturen()) !== voor && SCHERM === 'home') go('home'); }
  return j;
}
function schoolKaartHtml() {
  return '<div class="kaart" style="margin-top:16px"><span class="eyebrow">Schoolaccount</span><p class="klein">' + esc(S.school.naam) + (S.school.klas ? ' · ' + esc(S.school.klas) : '') + ' · nummer ' + esc(S.school.nr) +
    '. De voortgang wordt bewaard bij de school. Je leerkracht ziet alleen getallen, geen antwoorden en geen naam.</p>' +
    '<p class="klein zacht">Laatst opgeslagen: ' + (syncTijd ? new Date(syncTijd).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }) : 'nog niet') + (syncStatus === 'fout' ? ' (lukte niet: ' + esc(syncFout) + ')' : '') + '</p>' +
    '<button class="knop zacht klein" id="scUit">Uitloggen op dit apparaat</button></div>';
}
function schoolUitloggen() { if (!S.school) return; delete S.school; S = Object.assign(nieuweToestand(), { pin: S.pin, stem: S.stem }); try { localStorage.removeItem(GEZIN_SLEUTEL_OUTBOX); } catch (e) { } bewaar(); go('welkom'); }

// ---------- wat de leerkracht ziet (alleen getallen, geen antwoorden, geen naam) ----------
// Signalen in dezelfde woorden als Rekenen: vastgelopen (event), herhaalTeLaat en terugval (hieronder).
// Verkeer heeft geen knop "ik weet het zeker"; "Terugval" telt vragen die het kind al kende en daarna fout had.
const EXAMENNIVEAU = 3, EXAMEN_GEKEND = 70;
function lesPctGoed(ld) { let g = 0, f = 0; for (const id of ld.items) { const x = S.w[id]; if (x) { g += x.g || 0; f += x.f || 0; } } return g + f ? Math.round(100 * g / (g + f)) : ''; }
function herhaalTeLaat() { const grens = Date.now() - 7 * DAG; return LEERDOELEN.filter(ld => ld.items.some(id => { const x = S.w[id]; return x && x.k && x.due && x.due < grens; })).length; }
function terugvalOpen() { return Object.values(S.w).filter(x => x && x.tv && !x.k).length; }
function opExamenniveau() { const ids = [].concat(...LEERDOELEN.filter(l => l.n === EXAMENNIVEAU).map(l => l.items)).filter(id => VRAGEN[id] && !VRAGEN[id].bij && vraagAan(id)); return ids.length && pctGekend(ids) >= EXAMEN_GEKEND ? 1 : 0; }
function samenvattingRij() {
  const w = Object.values(S.w || {});
  const r = {
    'Huidig niveau': S.niveau || 0,
    'Opgaven gemaakt': w.reduce((a, x) => a + (x.g || 0) + (x.f || 0), 0),
    'Oefendagen': Object.values(S.dag || {}).filter(x => x >= 1).length,
    'Op examenniveau': opExamenniveau(),
    'Herhalen te laat': herhaalTeLaat(),
    'Terugval (open)': terugvalOpen(),
    'Proefexamens': Object.keys(EXAMENS).filter(k => S.stempel && S.stempel['ex:' + k]).length,
    'Vastgelopen': (S.vast || []).filter(t => t > Date.now() - 14 * DAG).length,   // keer dat de noodrem afging, laatste 14 dagen
  };
  // % goed per les van het eigen niveau, ná de vaste kolommen: de server bewaart alleen de eerste 40 velden (8 vast + hooguit 30 lessen)
  for (const ld of LEERDOELEN.filter(l => l.n === (S.niveau || 1)).slice(0, 30)) r['Les ' + ld.id + ' %'] = lesPctGoed(ld);
  return r;
}

// ===== Kwaliteit van de vragen: itemanalyse en "Klopt deze vraag niet?" =====
// Zelfde opzet als de andere Op Niveau-apps (kwaliteit.js, thread Platform en leermotor).
// 1. Itemanalyse: na elke oefenvraag gaat een klein event mee met de gewone opslag in de ouderomgeving:
//    vraagcode, leerdoel, vorm, goed of fout en bij een fout meerkeuze-antwoord welke keuze het kind koos.
//    Zo ziet de maandcontrole welke vraag of afleider niet werkt.
// 2. Twijfelvragen: onder de uitleg staat de knop "Klopt deze vraag niet?". Een melding gaat ook als event mee.
// Alleen tekst uit de app zelf, nooit iets wat een kind intypt, geen persoonsgegevens. Alleen als de app gekoppeld is.
const MELD_REDENEN = [['antwoord', 'Het goede antwoord klopt niet'], ['meer', 'Een ander antwoord is ook goed'], ['taal', 'Er staat een taalfout in'], ['onduidelijk', 'De vraag of de tekening is onduidelijk']];
const kwKaal = t => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const kwOptie = o => { o = String(o); if (o.startsWith('beeld:')) return 'Plaatje ' + (+o.slice(6) + 1); return o.startsWith('bord:') && typeof BORDEN !== 'undefined' && BORDEN[o.slice(5)] ? 'Bord: ' + BORDEN[o.slice(5)][0] : o; };
const kwVraagCode = q => 'vk:' + q.id;
// herh: herhaalstap (0 = na 2 dagen, 1 = na 7 dagen ...) als de vraag een geplande herhaling was, anders -1
function itemEvent(q, goed, keuze, sec, herh, zk) {
  if (!q || typeof gezinEvent !== 'function') return;
  const e = { t: 'item', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', goed: !!goed, vt: kwKaal(q.v).slice(0, 120) };
  if (Number.isInteger(herh) && herh >= 0) { e.bron = 'onderhoud'; e.h = Math.min(herh, 4); }   // leereffect: onthouden na 2, 7, 14, 30, 60 dagen
  const p = typeof proefVan === 'function' ? proefVan(q.ld) : null; if (p) e.proef = p;   // proef nieuwe werkvorm per leerdoel: { route: 'n' (aan) | 'o' (uit) }
  if (zk === true || zk === false) e.zeker = zk;   // Zeker (true) of Twijfel (false), zelfde veld als de motorvakken
  if (Number.isFinite(sec)) e.sec = Math.min(90, Math.max(0, Math.round(sec)));   // denktijd: de server telt hiermee de minuten per week
  if (!goed && ['mk', 'pl', 'wn', 'klik'].includes(q.t || 'mk') && Array.isArray(q.o) && Number.isInteger(keuze) && q.o[keuze] !== undefined) e.kz = kwKaal(kwOptie(q.o[keuze])).slice(0, 80);
  gezinEvent(e);
}
const meldKan = () => true;   // sinds 14-12 voor iedereen, ook zonder koppeling
// Meldknop zonder koppeling (Sander 14-12-2026, thread 20): voor elk kind en elke ouder, ook in de demo. Gekoppeld gaat
// de melding zoals altijd mee met de opslag; zonder koppeling anoniem naar de server. Geen tekstveld, geen account,
// niets wat het kind intypt: alleen app, vraagcode, vaste reden en de vraag zoals de app hem toonde.
function meldAnoniem(m, gegeven) {
  const basis = (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.url) ? GEZIN.url.replace(/\/$/, '') : 'https://pgdnappzbdlukhtjpkhk.supabase.co';
  const d = { actie: 'melding', app: typeof GEZIN_APP !== 'undefined' ? GEZIN_APP : (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.app) || 'onbekend' };
  ['vc', 'sj', 'ld', 'niv', 'reden', 'vraag', 'opties'].forEach(k => { if (m[k] != null && m[k] !== '') d[k] = String(m[k]); });
  // getypt antwoord alleen als apart argument dat al door de witte lijst kwam (nooit een veld uit het event zelf)
  if (typeof gegeven === 'string' && gegeven && d.reden === 'meer') d.gegeven = gegeven;   /* geen vlag kg: die koppelde meldingen aan elkaar (R5-01) */
  try { fetch(basis + '/functions/v1/teller', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(() => {}); } catch (e) {}
}
// Getypt antwoord bij een melding "Er zijn meer goede antwoorden" (Sander 25-12-2026; keuring 16 en privacy 19, ronde 3):
// een WITTE LIJST met alleen de woordenschat van DIT vak. Mee gaat alleen een antwoord van hooguit 2 woorden met alleen
// letters (na NFKC), waarvan elk woord in de lesstof van het vak staat, of een gewone vorm daarvan is (lampjes, katten,
// bomen, verdampt), of uit twee woorden van de lesstof bestaat (fietslampje). Woorden uit de vraag of de opties mogen
// ook. Een woord van de stoplijst (contact, social, school, familie, 'ik', 'mijn') of een telwoord mag alleen als het in
// de vraag of de opties staat. Een voornaam alleen als hij zelf in de lesstof staat (roos, merel), nooit via een
// vorm of samenstelling. Al het andere wordt null. De lijst per vak: meldwoorden.txt (gemaakt door
// tools/meldwoorden/maak.py in Rekenen). Opgeslagen in kleine letters. Letterlijk dezelfde regel in de app
// (src/kwaliteit.js) en op de server (_shared/regels.js). In beheer is een getypt antwoord pas te zien als het minstens
// 3 keer los gemeld is.
const MELD_GEGEVEN_MAX=30;
const MELD_TEL=/^(nul|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig|honderd|duizend|miljoen|zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)(de|ste|e|en|s)?$/;
function meldLijstUitTekst(t){
  const w={blok:new Set(),naam:new Set(),nl:new Set(),en:new Set(),groep:new Set()};let deel=null;
  for(const r of String(t).split('\n')){ if(r==='#blok'||r==='#naam'||r==='#nl'||r==='#en'||r==='#groep'){deel=w[r.slice(1)];continue} if(deel&&r&&r[0]!=='#') deel.add(r) }
  return w;
}
// de vormen van een getypt woord terug naar het woord uit de lesstof: lampjes -> lamp, katten -> kat, bomen -> boom,
// verdampt -> verdampen. Alleen gewone uitgangen; een meervoud op -s alleen na -el, -er, -en, -em of -je (tafels).
const MELD_AF=['etjes','etje','tjes','pjes','jes','tje','pje','je','en','e'], MELD_WW=['ten','den','te','de','t','d'], MELD_EN=['ies','es','ed','ing','s'];
function meldStammen(k,engels){
  const uit=new Set([k]);
  const stam=b=>{ uit.add(b);
    if(b.length>=4&&b[b.length-1]===b[b.length-2]) uit.add(b.slice(0,-1));
    const l=/[^aeiou][aeiou][^aeiou]$/.test(b)?b.slice(0,-2)+b[b.length-2]+b.slice(-2):null;
    for(const x of l?[b,l]:[b]){ uit.add(x); if(x.endsWith('v')) uit.add(x.slice(0,-1)+'f'); if(x.endsWith('z')) uit.add(x.slice(0,-1)+'s') } };
  for(const s of MELD_AF) if(k.endsWith(s)&&k.length-s.length>=3) stam(k.slice(0,-s.length));
  if(/(el|er|en|em|je)s$/.test(k)) uit.add(k.slice(0,-1));
  for(const s of MELD_WW) if(k.endsWith(s)&&k.length-s.length>=3){ const b=k.slice(0,-s.length); uit.add(b+'en'); if(b.endsWith('v')) uit.add(b.slice(0,-1)+'ven'); if(b.endsWith('z')) uit.add(b.slice(0,-1)+'zen') }
  if(k.length>=6&&k.startsWith('ge')) for(const s of ['t','d']) if(k.endsWith(s)) uit.add(k.slice(2,-1)+'en');
  if(engels) for(const s of MELD_EN) if(k.endsWith(s)&&k.length-s.length>=3){ const b=k.slice(0,-s.length); uit.add(b); if(s==='ies'||s==='ied') uit.add(b+'y'); if(s==='ed'||s==='ing') uit.add(b+'e') }
  return uit;
}
function meldGegeven(g,vraag,opties,w,engels){
  if(typeof g!=='string'||!w||!w.nl||!w.nl.size) return null;
  const n=g.normalize('NFKC');
  if(/[\p{C}\p{N}<>&@:\/]/u.test(n)) return null;
  const s=n.toLowerCase().replace(/\s+/g,' ').trim();
  if(s.length<2||s.length>MELD_GEGEVEN_MAX||!/^[a-zà-öø-ÿ' -]+$/.test(s)) return null;
  // ronde 5 (keuring 16, 25-12): één woord, eventueel met een lidwoord ervoor. Meer woorden alleen als die hele woordgroep
  // letterlijk zo een antwoord van dit vak is (tweede kamer, rode loper): een lijst van woordgroepen, niet per woord.
  // Zo kan een voornaam + achternaam of een naam + woonplaats er nooit door. Geen samenstellingen buiten de lijst.
  const kern=s.replace(/^(?:de|het|een|'t|the|an|a) /,'');
  if(kern.indexOf(' ')>-1||kern.indexOf('-')>-1) return w.groep&&w.groep.has(kern)?s:null;
  const k=kern.replace(/^'+|'+$/g,'');
  if(k.length<2) return null;
  for(const y of meldStammen(k,engels)) if(w.blok.has(y)) return null;   // ook mailtje, appjes: de stoplijst geldt voor elke vorm
  const bekend=new Set(String((vraag==null?'':vraag)+' '+(opties==null?'':opties)).normalize('NFKC').toLowerCase().split(/[^a-zà-öø-ÿ'-]+/));
  if(k.length>2&&bekend.has(k)) return s;   // staat in de vraag of de opties van deze melding
  if(MELD_TEL.test(k)||/^(een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)(jarig|jarige|jaar)/.test(k)) return null;
  if(w.nl.has(k)) return s;   // precies een antwoordwoord van dit vak (ook roos de bloem)
  if(w.naam&&w.naam.has(k)) return null;
  // een gewone vorm van een antwoordwoord (lampjes -> lamp), maar nooit van een voornaam of plaats (roosje, merels: keuring R4-09)
  const st=[...meldStammen(k,engels)];
  if(w.naam&&st.some(y=>w.naam.has(y))) return null;
  for(const y of st) if(y.length>=2&&w.nl.has(y)) return s;
  return null;
}
// De woordenlijst van dit vak (meldwoorden.txt, rond 100 kB) laden we pas bij een melding met een getypt antwoord.
// Lukt dat niet (offline, oude browser), dan gaat het getypte antwoord niet mee. Relatief pad: werkt ook als het vak
// later onder op-niveau.nl/<vak>/ staat (privacy 19, R2-11).
let MELD_LIJST=null;
function meldLijst(){
  if(!MELD_LIJST) MELD_LIJST=fetch('meldwoorden.txt').then(r=>r.ok?r.text():Promise.reject(r.status)).then(meldLijstUitTekst).catch(()=>{MELD_LIJST=null;return null});
  return MELD_LIJST;
}
function meldVerstuur(e, getypt) {
  const gekoppeld = typeof S !== 'undefined' && S && (S.gezin || S.school) && typeof gezinEvent === 'function';
  const gewoon = () => { if (gekoppeld) { gezinEvent(e); if (typeof bewaar === 'function') bewaar(); } else meldAnoniem(e); };
  // getypt antwoord (Sander 25-12-2026, keuring 16 + 19): door de witte lijst; gaat het mee, dan alleen in een losse
  // melding zonder koppeling, en slaan we het gekoppelde meldevent over (MG-07)
  if (typeof getypt !== 'string' || !getypt.trim() || e.reden !== 'meer') return gewoon();
  return meldLijst().then(w => { const g = meldGegeven(getypt, e.vraag, e.opties, w, false); if (g) meldAnoniem(e, g); else gewoon(); });
}
function meldKnop(q) {
  const na = document.getElementById('na'); if (!na || !meldKan() || !q) return;
  const v = document.createElement('div'); v.id = 'meldVak'; v.style.marginTop = '10px'; na.appendChild(v); meldDicht(q);
}
function meldDicht(q) {
  const v = document.getElementById('meldVak'); if (!v) return;
  v.innerHTML = '<button type="button" class="knop zacht klein" id="meldOpen">Klopt deze vraag niet?</button>';
  document.getElementById('meldOpen').onclick = () => meldOpen(q);
}
function meldOpen(q) {
  const v = document.getElementById('meldVak'); if (!v) return;
  v.innerHTML = '<div class="kaart" style="padding:14px"><b>Wat klopt er niet?</b>' +
    MELD_REDENEN.map(([k, t], i) => '<label style="display:block;margin-top:8px"><input type="radio" name="meldReden" value="' + k + '"' + (i ? '' : ' checked') + '> ' + t + '</label>').join('') +
    '<div class="rij" style="margin-top:12px;gap:8px"><button type="button" class="knop klein" id="meldStuur">Versturen</button><button type="button" class="knop zacht klein" id="meldTerug">Annuleren</button></div></div>';
  document.getElementById('meldStuur').onclick = () => meldStuur(q);
  document.getElementById('meldTerug').onclick = () => meldDicht(q);
}
function meldStuur(q) {
  const v = document.getElementById('meldVak'); if (!v) return;
  const r = document.querySelector('input[name="meldReden"]:checked'), reden = r ? r.value : 'antwoord';
  const vraag = kwKaal(q.v).slice(0, 400), opties = Array.isArray(q.o) ? q.o.map(o => kwKaal(kwOptie(o))).join(' | ').slice(0, 400) : '';
  // het getypte antwoord: alleen bij een typvraag, een fout antwoord en de reden "Een ander antwoord is ook goed"
  const a = (typeof R !== 'undefined' && R && Array.isArray(R.antw)) ? R.antw.filter(x => x && x.id === q.id).pop() : null;
  const getypt = reden === 'meer' && q.t === 'in' && a && !a.goed && typeof a.keuze === 'string' ? a.keuze : null;
  meldVerstuur({ t: 'melding', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', reden, vraag, opties }, getypt);
  v.innerHTML = '<p class="klein zacht" style="margin:0">Dank je! We kijken deze vraag na.</p>';
}

// ===== Uitlegfilmpjes (thread Uitlegfilmpjes, zelfde opzet als Rekenen PR 179) =====
// De filmpjes staan op media.op-niveau.nl/uitleg/films (sinds 29-12, eigen media-site; eerder op-niveau.nl) (één plek voor alle vakken). films.json geeft {id,vak,groep,titel},
// koppeling.json per vak: film-id -> lijst les-id's. Lukt het laden niet (offline, nog geen films), dan verschijnt er niets.
// Na 2 fouten in dezelfde les in één oefenronde: een kaartje met "Bekijk de uitleg" (nooit verplicht, hoogstens 1x per dag
// per les). In de les staat een knop naar het filmpje, en er is een bibliotheek (scherm 'films').
// Wat er aangeboden en bekeken is, blijft alleen op dit apparaat (localStorage), er gaat niets naar de server.
// Let op: de pagina heeft een strenge CSP (geen onclick in HTML), dus alle knoppen krijgen een addEventListener.
const UF_BASIS = 'https://media.op-niveau.nl/uitleg/films/', UF_VAK = 'verkeer', UF_SLEUTEL = 'opn-films-' + UF_VAK, UF_FOUTEN = 2;
const UF_GROEP = { 1: 3, 2: 5, 3: 7, 4: 8, 5: 9, 6: 10 };   // niveau van Verkeer -> groep (9 = klas 1)
let UF = null;   // null = nog niet geladen, false = niet beschikbaar, anders {lijst, perLd, perId}
function ufLaden() {
  if (UF !== null || ufLaden.bezig || typeof fetch !== 'function') return; ufLaden.bezig = true;
  const haal = f => fetch(UF_BASIS + f, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(r.status));
  Promise.all([haal('films.json'), haal('koppeling.json')]).then(([lijst, kop]) => UF = ufVerwerk(lijst, kop))
    .catch(() => { UF = false; }).finally(() => { ufLaden.bezig = false; ufKaartVullen(); if (typeof SCHERM !== 'undefined' && SCHERM === 'films') go('films'); if (typeof SCHERM !== 'undefined' && SCHERM === 'les') ufLesKnop(ufLesKnop.id); });
}
function ufVerwerk(lijst, kop) {
  const k = (kop && kop[UF_VAK]) || {}, perLd = {}, perId = {};
  const eigen = (Array.isArray(lijst) ? lijst : []).filter(f => f && f.vak === UF_VAK && /^[a-z0-9-]+$/.test(f.id || '') && f.titel);
  eigen.forEach(f => { perId[f.id] = f; (Array.isArray(k[f.id]) ? k[f.id] : []).forEach(ld => { if (LD[ld]) (perLd[ld] = perLd[ld] || []).push(f); }); });
  return eigen.length ? { lijst: eigen, perLd, perId } : false;
}
const ufLocal = () => { try { return JSON.parse(localStorage.getItem(UF_SLEUTEL)) || {}; } catch (e) { return {}; } };
function ufLocalZet(f) { const d = ufLocal(); f(d); try { localStorage.setItem(UF_SLEUTEL, JSON.stringify(d)); } catch (e) { } }
const ufDag = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const ufUrl = (f, ext) => UF_BASIS + UF_VAK + '/' + f.id + ext;
const ufGroep = niv => UF_GROEP[niv] || 5;
// bij meer films voor één les: de film waarvan de groep het dichtst bij de les ligt
function ufVoorLd(ld) {
  const l = UF && UF.perLd[ld]; if (!l || !l.length || !LD[ld]) return null; const g = ufGroep(LD[ld].n);
  return l.slice().sort((a, b) => Math.abs(a.groep - g) - Math.abs(b.groep - g) || a.groep - b.groep)[0];
}
// kaartje onder de uitleg bij een fout antwoord in een oefenronde (spel.js). Geeft true als er een kaartje is.
function ufNaFout(q, vak) {
  if (!q || !UF || !R || R.soort !== 'oef' || !vak) return false;
  if (R.fouten) return ufHulp(q, vak);   // herhalen of Leer van je fouten: het filmpje achter een hulpknop
  R.ufFout = R.ufFout || {}; const n = R.ufFout[q.ld] = (R.ufFout[q.ld] || 0) + 1;
  if (n < UF_FOUTEN) return false; const f = ufVoorLd(q.ld); if (!f) return false;
  const d = ufLocal(); if (d.a && d.a[q.ld] === ufDag()) return false;
  ufLocalZet(x => { x.a = Object.assign({}, x.a, { [q.ld]: ufDag() }); });
  const k = document.createElement('div'); k.className = 'kaart filmkaart'; k.style.marginTop = '12px';
  k.innerHTML = '<span class="eyebrow">Uitlegfilmpje</span><p class="klein" style="margin:6px 0 10px">Lastig? In het filmpje "' + esc(f.titel) + '" zie je hoe het werkt.</p><div class="filmbeeld">' + ufVideo(f) + '</div>';
  vak.appendChild(k); return true;
}
// Herhaling (Sander 29-12, "Ja, alle drie"): de vraag komt eerst zonder filmpje terug (zelf ophalen werkt beter dan opnieuw
// kijken, Roediger en Karpicke 2006). Gaat hij fout, dan staat het filmpje erbij achter een hulpknop: het kind kiest zelf
// (Kalyuga 2007). Hoogstens 1x per dag per les; de dag telt zodra de knop er staat.
function ufHulp(q, vak) {
  const f = ufVoorLd(q.ld); if (!f) return false;
  const d = ufLocal(); if (d.a && d.a[q.ld] === ufDag()) return false;
  ufLocalZet(x => { x.a = Object.assign({}, x.a, { [q.ld]: ufDag() }); });
  const k = document.createElement('details'); k.className = 'kaart filmkaart filmhulp'; k.style.marginTop = '12px';
  k.innerHTML = '<summary class="knop zacht klein">Hulp: bekijk het filmpje "' + esc(f.titel) + '"</summary><div class="filmbeeld" style="margin-top:10px">' + ufVideo(f) + '</div>';
  vak.appendChild(k); return true;
}
// Kijkvraag (Sander 29-12): is een filmpje met vragen (films.json, veld vragen: 'vraag|goed|fout[|fout[|fout]]|seconde|uitleg')
// uitgekeken, dan volgt één vraag over wat er te zien was. Bij een fout: een knop om terug te kijken vanaf die seconde.
// Vragen vlak na een filmpje helpen beter onthouden en minder wegdromen (Szpunar, Khan en Schacter 2013). Zelfde vorm als
// src/kijkvraag.js in Rekenen. Het antwoord blijft op dit apparaat; welke vraag aan de beurt is, telt localStorage (k).
function ufKvLees(t) {
  const p = String(t == null ? '' : t).split('|').map(x => x.trim()), n = p.length;
  if (n < 5 || n > 7 || !p[0] || !p[1]) return null;
  const sec = Number(p[n - 2]), fout = p.slice(2, n - 2).filter(Boolean);
  if (!fout.length || fout.length !== n - 4 || !(sec >= 0) || fout.includes(p[1])) return null;
  return { vraag: p[0], goed: p[1], fout, sec: Math.floor(sec), uitleg: p[n - 1] };
}
const ufKvVragen = f => (f && Array.isArray(f.vragen) ? f.vragen : []).map(ufKvLees).filter(Boolean);
const ufKvTijd = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function ufKvKies(f) {
  const l = ufKvVragen(f); if (!l.length) return null;
  const k = (ufLocal().k || {})[f.id] || 0; ufLocalZet(x => { x.k = Object.assign({}, x.k, { [f.id]: k + 1 }); });
  return l[k % l.length];
}
document.addEventListener('ended', e => {
  const v = e.target; if (!v || !v.dataset || !v.dataset.ufv || !v.parentNode || !UF) return;
  const f = UF.perId[v.dataset.ufv]; if (!f || v.parentNode.querySelector('.kijkvraag')) return;
  const q = ufKvKies(f); if (!q) return;
  const mix = [{ t: q.goed, goed: true }].concat(q.fout.map(t => ({ t, goed: false }))).map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const blok = document.createElement('div'); blok.className = 'kijkvraag'; blok.setAttribute('role', 'group'); blok.setAttribute('aria-label', 'Kijkvraag');
  blok.innerHTML = '<span class="eyebrow">Kijkvraag</span><p class="kvvraag">' + esc(q.vraag) + '</p><div class="kvopties">' +
    mix.map((o, i) => '<button class="knop zacht klein kvoptie" type="button" data-kv="' + i + '"><b>' + 'ABCD'[i] + '</b> ' + esc(o.t) + '</button>').join('') + '</div><div class="kvfb" aria-live="polite"></div>';
  blok._kv = { q, mix, v }; v.parentNode.appendChild(blok);
  try { blok.querySelector('.kvoptie').focus({ preventScroll: true }); } catch (x) { }
}, true);
document.addEventListener('click', e => {
  const b = e.target && e.target.closest && e.target.closest('.kvoptie'); if (!b) return;
  const blok = b.closest('.kijkvraag'), x = blok && blok._kv; if (!x || blok.dataset.klaar) return; blok.dataset.klaar = '1';
  const o = x.mix[+b.dataset.kv]; if (!o) return; try { piep(o.goed ? 'goed' : 'fout'); } catch (y) { }
  blok.querySelectorAll('.kvoptie').forEach((k, i) => { k.disabled = true; if (x.mix[i].goed) k.classList.add('kvgoed'); else if (k === b) k.classList.add('kvfout'); });
  const fb = blok.querySelector('.kvfb');
  fb.innerHTML = o.goed ? '<p><b>Goed gezien!</b> ' + esc(x.q.uitleg) + '</p>' : '<p><b>Het goede antwoord is: ' + esc(x.q.goed) + '.</b> ' + esc(x.q.uitleg) + '</p><p><button class="knop zacht klein kvterug" type="button">Kijk terug vanaf ' + ufKvTijd(x.q.sec) + '</button></p>';
  const t = fb.querySelector('.kvterug'); if (t) t.addEventListener('click', () => { try { x.v.currentTime = x.q.sec; x.v.play(); } catch (y) { } });
});
// filmpje in de les (scherm 'les'), meteen als beeld
function ufLesKnop(ld) {
  const f = ufVoorLd(ld), plek = document.querySelector('.kaart.les'); if (!f || !plek || plek.querySelector('.ufknop')) return;
  const p = document.createElement('div'); p.className = 'filmbeeld ufknop';
  p.innerHTML = ufVideo(f); plek.appendChild(p);
}
// Het filmpje staat meteen als beeld (poster): één tik en het speelt af (wens Sander 25-12). Geen knop of venster meer.
function ufVideo(f) {
  return '<video class="filmvideo" controls playsinline preload="none" crossorigin="anonymous" data-ufv="' + f.id + '" aria-label="Uitlegfilmpje: ' + esc(f.titel) + '" poster="' + ufUrl(f, '-poster.jpg') + '"><source src="' + ufUrl(f, '.mp4') + '" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="' + ufUrl(f, '.vtt') + '" default></video>';
}
document.addEventListener('play', e => {
  const v = e.target; if (!v || !v.dataset || !v.dataset.ufv) return;
  try { aoedeStop(); } catch (x) { }
  document.querySelectorAll('video').forEach(w => { if (w !== v) try { w.pause(); } catch (x) { } });
  const id = v.dataset.ufv; ufLocalZet(x => { x.b = Object.assign({}, x.b, { [id]: 1 }); });
}, true);
function ufOpen(id) {
  const f = UF && UF.perId[id]; if (!f) return;
  try { aoedeStop(); } catch (e) { }
  ufSluit(); const terug = document.activeElement;
  const laag = document.createElement('div'); laag.className = 'filmlaag'; laag.id = 'filmLaag';
  laag.setAttribute('role', 'dialog'); laag.setAttribute('aria-modal', 'true'); laag.setAttribute('aria-label', f.titel);
  laag.innerHTML = '<div class="filmvak"><h2>' + esc(f.titel) + '</h2><video controls playsinline preload="metadata" crossorigin="anonymous" data-ufv="' + f.id + '" poster="' + ufUrl(f, '-poster.jpg') + '"><source src="' + ufUrl(f, '.mp4') + '" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="' + ufUrl(f, '.vtt') + '" default></video><div class="rij" style="margin-top:12px"><button class="knop zacht" type="button" data-ufsluit>Sluiten</button></div></div>';
  laag.addEventListener('click', e => { if (e.target === laag || e.target.hasAttribute('data-ufsluit')) ufSluit(); });
  laag._terug = terug; document.body.appendChild(laag); document.body.classList.add('filmopen');
  const v = laag.querySelector('video'); v.addEventListener('play', () => ufLocalZet(x => { x.b = Object.assign({}, x.b, { [id]: 1 }); }), { once: true });
  try { v.focus(); } catch (e) { }
}
function ufSluit() {
  const l = document.getElementById('filmLaag'); if (!l) return;
  try { l.querySelector('video').pause(); } catch (e) { }
  l.remove(); document.body.classList.remove('filmopen'); try { l._terug && l._terug.focus(); } catch (e) { }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('filmLaag')) ufSluit(); });
// kaart op het beginscherm (gevuld zodra de lijst geladen is)
function ufKaartVullen() {
  const el = document.getElementById('ufKaart'); if (!el) return;
  if (!UF) { el.innerHTML = ''; el.hidden = true; return; }
  const g = ufGroep(S.niveau || 1), n = UF.lijst.filter(f => f.groep === g).length; el.hidden = false;
  el.innerHTML = '<span class="eyebrow">Uitlegfilmpjes</span><p class="klein" style="margin:6px 0 10px">' + (n ? n + (n === 1 ? ' filmpje' : ' filmpjes') + ' bij jouw niveau.' : 'Korte filmpjes die laten zien hoe het werkt.') + '</p><button class="knop zacht klein" type="button">Bekijk de uitlegfilmpjes</button>';
  el.querySelector('button').addEventListener('click', () => { piep('tik'); go('films'); });
}
// de bibliotheek: filmpjes van het eigen niveau bovenaan, de rest per groep om door te bladeren
function schFilms() {
  band('Uitlegfilmpjes', 'Kijk hoe het werkt', 'Korte filmpjes over verkeer. Kijk zo vaak als je wilt.');
  const terug = '<p><button class="knop zacht" type="button" data-ufterug>Terug</button></p>';
  let h = '<div class="wrap">';
  if (UF === null) { ufLaden(); h += '<div class="kaart"><p>Even laden…</p></div>'; }
  else if (!UF) h += '<div class="kaart"><p>De filmpjes zijn nu niet te laden. Probeer het later nog eens.</p></div>';
  else {
    const b = ufLocal().b || {}, g = ufGroep(S.niveau || 1);
    const tegel = f => '<div class="filmtegel">' + ufVideo(f) + '<span><b>' + esc(f.titel) + '</b>' + (b[f.id] ? '<small>✓ bekeken</small>' : '') + '</span></div>';
    const groepen = [...new Set(UF.lijst.map(f => f.groep))].sort((x, y) => Math.abs(x - g) - Math.abs(y - g) || x - y);
    const naam = x => x <= 8 ? 'groep ' + x : 'klas ' + (x - 8);
    const blok = x => '<div class="filmrij">' + UF.lijst.filter(f => f.groep === x).map(tegel).join('') + '</div>';
    h += '<div class="kaart"><span class="eyebrow">' + (groepen[0] === g ? 'Bij jouw niveau' : 'Het dichtst bij jouw niveau') + ' (' + naam(groepen[0]) + ')</span>' + blok(groepen[0]) + '</div>' +
      groepen.slice(1).map(x => '<details class="kaart" style="margin-top:14px"><summary class="eyebrow">' + naam(x) + '</summary>' + blok(x) + '</details>').join('');
  }
  app().innerHTML = h + terug + '</div>';
  document.querySelectorAll('[data-uf]').forEach(k => k.addEventListener('click', () => ufOpen(k.dataset.uf)));
  document.querySelector('[data-ufterug]').addEventListener('click', () => go('home'));
}
// inhaken zonder de schermen zelf te veranderen: kaart op het beginscherm, knop in de les
if (typeof schHome === 'function') {
  const _home = schHome, _les = schLes;
  schHome = function () {
    _home.apply(this, arguments); ufLaden();
    const aside = document.querySelector('.dash aside'); if (aside && !document.getElementById('ufKaart')) { const k = document.createElement('div'); k.className = 'kaart'; k.id = 'ufKaart'; k.hidden = true; aside.prepend(k); ufKaartVullen(); }
  };
  schLes = function (id) { _les.apply(this, arguments); ufLesKnop.id = id; ufLaden(); ufLesKnop(id); };
}

// ===== Op Niveau-app (App Store en Google Play) · © 2026 Op Niveau =====
// De winkel-app zet "OpNiveauApp" in de user-agent. Dan: geen uitleg over het beginscherm, geen betaalknoppen (inStoreApp),
// een knop terug naar alle vakken, en na het koppelen terug naar op-niveau.nl (zo koppelt één link alle vakken achter elkaar).
// Ook vanaf het startscherm op op-niveau.nl/app in de browser (?schil=1): knop terug, voortgang mee terug, Slimme Start.
// Zelfde bestand in Rekenen, Taal, Topo en Typen. Wat per vak anders is, staat in OPN_VAK (src/opnvak.js).
const OPN_APP = /OpNiveauApp/.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
const OPN_START = 'https://op-niveau.nl/app/?winkel=1';
const OPN_SCHIL = OPN_APP || (() => { try {
  if (/[?&]schil=0/.test(location.search)) { ['opn-schil', 'opn-test', 'opn-terug', 'opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => sessionStorage.removeItem(k)); return false; }   // ?schil=0: gewone site (bv. 'Meer over' na de instaptoets)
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
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || ''), s = (x => x && +x[0] >= 15 ? x : null)(/^[1-9]\d{1,4}$/.exec(q.get('slims') || ''));   /* slims onder 15 is ongeldig, niet ophogen (keuring 16 V2) */
  if (m || s) {   // slims: de resterende seconden van een blok dat eerder vandaag gestopt is (Sander 25-12)
    sessionStorage.setItem('opn-slim-tot', String(Date.now() + (s ? Math.min(q.get('deel') ? 600 : 900, +s[0]) * 1000 : Math.min(30, Math.max(5, +m[0])) * 60000))); sessionStorage.setItem('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    if (deel === 'herhaal' || deel === 'nieuw') sessionStorage.setItem('opn-slim-deel', deel); else sessionStorage.removeItem('opn-slim-deel');
    // werd dit blok vandaag al eens afgebroken (app helemaal afgesloten)? Dan verder met de bewaarde rest (Sander 25-12)
    // alleen via "Ga verder waar je was" (?slimverder=1); een nieuwe Slimme Start begint met de volle tijd (keuring 16 SR1)
    if (!s && (deel === 'herhaal' || deel === 'nieuw')) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-vak') || 'null');
      if (q.get('slimverder') === '1' && o && o.d === vandaag && o.deel === deel) { sessionStorage.setItem('opn-slim-tot', String(Date.now() + (o.rest >= 15 ? Math.min(600, o.rest) * 1000 : 0)));
        if (o.rest < 15) sessionStorage.removeItem('opn-slim-start'); }   /* niets meer over: meteen de klaar-knop, geen nieuwe ronde (SR2b) */   /* minder dan 15 s over telt als klaar (SR2) */
      else localStorage.removeItem('opn-slimrest-vak'); }
    /* Slimme Start van één vak (15 min): app dicht of tabblad weg? Dan verder met de rest, op weg naar de ster (Sander 27-12).
       Gestopt via Stoppen of het menu: dan geeft het startscherm de rest mee als ?slims=. */
    if (!s && !deel) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-vak') || 'null');
      if (o && o.d === vandaag && o.deel === 'vak' && o.rest >= 15) sessionStorage.setItem('opn-slim-tot', String(Date.now() + Math.min(900, o.rest) * 1000));
      else localStorage.removeItem('opn-slimrest-vak'); }
    if (deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend)) sessionStorage.setItem('opn-slim-volgend', volgend); else sessionStorage.removeItem('opn-slim-volgend');
    /* gelezen: weg uit het adres. De terugknop (Android, iOS vegen) in deel 2 start zo geen nieuw deel 1 (keuring 16 SR18) */
    ['slim', 'slims', 'slimverder', 'deel', 'volgend'].forEach(k => q.delete(k)); const z = q.toString();
    history.replaceState(history.state, '', location.pathname + (z ? '?' + z : '') + location.hash);
  }
} catch (e) { } })();
const opnSlimDeel = () => { try { return sessionStorage.getItem('opn-slim-deel') || ''; } catch (e) { return ''; } };
const opnSlimVolgend = () => { try { return sessionStorage.getItem('opn-slim-volgend') || ''; } catch (e) { return ''; } };
// Een oude Slimme Start (tabblad bleef bv. 's nachts open, tijd al meer dan een uur om) telt niet meer: dan verdwijnt
// het klokje en begint de Slimme Start vanaf het startscherm weer met de volle tijd. Zo kan een oud tabblad ook niet
// meteen "deel 1 klaar" zeggen. Een Slimme Start die over middernacht loopt, loopt gewoon door.
const OPN_SLIM_OUD = 3600000;
const opnSlimTot = () => { try {
  const tot = +sessionStorage.getItem('opn-slim-tot') || 0;
  if (tot && Date.now() - tot > OPN_SLIM_OUD) { ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => sessionStorage.removeItem(k)); return 0; }
  return +sessionStorage.getItem('opn-slim-tot') || 0; } catch (e) { return 0; } };
// De resterende tijd van een blok ook op dit apparaat bewaren (Sander 25-12): wordt de app midden in een blok helemaal
// afgesloten, dan gaat dit vak bij de volgende Slimme Start van vandaag verder met die rest ('opn-slimrest-vak', alleen hier).
// 'nog 5 minuten', 'nog 1 minuut', onder een minuut 'nog even' (keuring 16 T1: 'min' kent groep 3 niet, en in Rekenen is het het minteken)
const opnMinuten = tot => { const ms = tot - Date.now(), r = Math.ceil(ms / 60000); return ms < 60000 ? 'even' : r === 1 ? '1 minuut' : r + ' minuten'; };
function opnSlimBewaar() { try {
  const tot = +sessionStorage.getItem('opn-slim-tot') || 0, deel = opnSlimDeel() || (tot ? 'vak' : ''); if (!deel) return;   /* 'vak' = Slimme Start van één vak (Sander 27-12) */
  const d = new Date(), rest = Math.round((tot - Date.now()) / 1000);
  if (tot) localStorage.setItem('opn-slimrest-vak', JSON.stringify({ d: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), deel, rest: rest >= 15 ? rest : 0 }));   /* 0 = klaar (SR2) */
  else localStorage.removeItem('opn-slimrest-vak'); } catch (e) { } }
if (typeof document !== 'undefined') { const opnWeerInBeeld = () => { if (document.hidden) { opnSlimBewaar(); return; } if (typeof opnSlimBalk === 'function' && document.body) opnSlimBalk(); };
  document.addEventListener('visibilitychange', opnWeerInBeeld); window.addEventListener('pageshow', opnWeerInBeeld); window.addEventListener('pagehide', opnSlimBewaar); }
// Gratis instaptoets (?test=1, vanaf het startscherm bij een vak dat nog niet open is): zonder account één keer per vak
// per apparaat de instaptoets (Typen: de proefles). Daarna gaat het vak dicht: uitslag en "vraag je ouder om te koppelen".
// Er gaat niets naar de server; de uitslag (alleen getallen) staat in localStorage 'opn-test-<vak>'. Zie OPN_VAK.test.
let OPN_TEST = OPN_SCHIL && (() => { try {
  if (/[?&]test=1/.test(location.search)) sessionStorage.setItem('opn-test', '1');
  return sessionStorage.getItem('opn-test') === '1';
} catch (e) { return false; } })();
// Liep de instaptoets al in DIT bezoek? Alleen dan gaat Stoppen of een ander scherm in de winkel-app terug naar Alle vakken.
// Na sluiten of herladen begint de toets gewoon opnieuw, anders zit een kind er op dit apparaat nooit meer in
// (kwaliteitscontrole 1-1 tweede ronde, zelfde regel als Typen en Topo). Ook toestellen die nu al vastzitten komen zo weer in de toets.
let OPN_TEST_BEZIG = false;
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
    if (!opnTestUitslag()) { OPN_TEST_BEZIG = true; setTimeout(() => T.start(), 0); return true; }
    opnTestDicht(); return true;                  // de test is op dit apparaat al gedaan
  }
  if (T.klaar() && !opnTestUitslag()) {
    const u = T.uitslag(); u.t = Date.now();
    try { localStorage.setItem(opnTestSleutel(), JSON.stringify(u)); } catch (e) { }
    if (scherm === T.uitslagScherm) return false;   // eerst de gewone uitslag van de toets laten zien
  }
  if (opnTestUitslag()) { opnTestDicht(); return true; }
  // In de winkel-app is er geen andere uitweg: Stoppen (of een ander scherm) gaat dan terug naar Alle vakken (kwaliteitscontrole 1-1, thread 12)
  if (!T.mag(scherm)) { if (OPN_SCHIL && OPN_TEST_BEZIG) { OPN_TEST_BEZIG = false; location.href = opnStartUrl(); return true; } OPN_TEST_BEZIG = true; setTimeout(() => T.start(), 0); return true; }
  OPN_TEST_BEZIG = true;
  return false;
}
// Regel voor ouders onder de uitslag van de instaptoets. Alleen in de browser: in de winkel-app geen oproep of link naar
// aanmelden (Apple 3.1.1(a), NL-winkel; Google Play betalingsbeleid). Nieuwjaarsactie t/m 31 januari 2027: 30 dagen gratis.
function opnOuderRegel() {
  if (OPN_APP) return '<p style="margin:0 0 6px;font-size:15px;color:#4A5578">Voor ouders: heeft u al een account? Maak dan in het ouderportaal een QR-code en scan die hier met <b>Ik heb een koppelcode</b>.</p>';
  const d = new Date(), actie = d >= new Date(2026, 11, 31) && d < new Date(2027, 1, 1);
  if (!actie) return '<p style="margin:0 0 6px;font-size:15px;color:#4A5578">Voor ouders: op <a href="https://op-niveau.nl/" style="color:#0C1D48;font-weight:700">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>';
  return '<div style="margin:14px 0 6px;padding:12px 14px;border-radius:12px;background:#FFF3E6;border:2px solid #F28C28;font-size:15px;text-align:left">' +
    '<b>Voor ouders: nu 30 dagen gratis</b><br>Maak vóór 1 februari een account en probeer alle vakken 30 dagen gratis, zonder betaalgegevens. Daarna stopt het vanzelf. Na het aanmelden koppelt u dit apparaat met een QR-code.' +
    '<br><a href="https://op-niveau.nl/account.html?aanmelden=1&van=instaptoets" style="display:inline-block;margin-top:8px;color:#0C1D48;font-weight:700">Account maken →</a></div>';
}
function opnTestDicht() {
  const u = opnTestUitslag() || {}, naam = OPN_VAK.naam || '', wat = OPN_VAK.test.wat || 'instaptoets', el = document.getElementById('app') || document.body;
  const esc2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const delen = (u.delen || []).map(([d, n]) => '<li style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;border-bottom:1px solid rgba(12,29,72,.1)"><span>' + esc2(d) + '</span><b>' + (typeof n === 'number' ? 'niveau ' + n : esc2(n || '–')) + '</b></li>').join('');
  // groep 3-4: korte zinnen (hooguit 8 woorden), geen niveaugetal, en de stem leest het voor (keuring 16, 22-12)
  const gr = (() => { try { const g = Number(globalThis.OPN_GROEP || 0); if (g) return g; const k = typeof S !== 'undefined' && S ? String(S.groep || S.klas || '') : ''; return /^(groep )?[3-8]$/i.test(k.trim()) ? Number(k.replace(/\D/g, '')) : 0; } catch (e) { return 0; } })();
  if (gr >= 3 && gr <= 4) {
    // net klaar (minder dan 10 minuten geleden): "Goed gedaan" en vanzelf voorlezen; later terug: "al gedaan" en wachten op de knop
    const vers = !!(u.t && Date.now() - u.t < 10 * 60 * 1000);
    const kop = vers ? 'Goed gedaan, je bent klaar!' : 'Deze toets heb je al gedaan.', zin = 'Wil je verder oefenen? Vraag thuis of op school om hulp.', slot = 'Deze toets doe je één keer.';
    el.innerHTML = '<div style="max-width:560px;margin:28px auto 90px;padding:0 16px"><div style="background:#fff;border:1px solid rgba(12,29,72,.12);border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 6px 24px rgba(12,29,72,.08);color:#0C1D48;font-size:20px">' +
      '<h2 id="opnTestKop" tabindex="-1" style="margin:6px 0 14px">' + kop + '</h2><p style="margin:0 0 6px">' + zin + '</p>' +
      opnOuderRegel() +
      '<div style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><button type="button" id="opnTestLees" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:' + (vers ? '2px solid #0C1D48;background:#fff' : '0;background:#F28C28') + ';color:#0C1D48;cursor:pointer"><span aria-hidden="true">🔊 </span>Lees voor</button>' +
      '<button type="button" id="opnTestKoppel" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:' + (vers ? '0;background:#F28C28' : '2px solid #0C1D48;background:#fff') + ';color:#0C1D48;cursor:pointer">Ik heb een koppelcode</button>' +
      '<a id="opnTestTerug" href="' + esc2(opnStartUrl()) + '" style="font:700 16px/48px system-ui,sans-serif;min-height:48px;border-radius:12px;border:2px solid #0C1D48;color:#0C1D48;text-decoration:none"><span aria-hidden="true">← </span>Alle vakken</a></div>' +
      '<p style="margin:14px 0 0;font-size:15px;color:#4A5578">' + slot + '</p></div></div>';
    // voorlezen met de eigen stem en het eigen tempo van het vak
    const lees = () => { const t = kop + ' ' + zin + ' ' + slot; try {
      if (typeof zegNu === 'function') zegNu(t);
      else if (typeof speelStukken === 'function') speelStukken([{ taal: 'nl', t }]);
      else if (typeof aoedeLees === 'function') aoedeLees([{ taal: 'nl', t }], typeof roosTempo === 'function' ? { aoedeTempo: roosTempo() } : {});
    } catch (e) { } };
    clearTimeout(globalThis.OPN_JONG_TIMER);
    const l = document.getElementById('opnTestLees'); if (l) l.onclick = () => { clearTimeout(globalThis.OPN_JONG_TIMER); lees(); };
    if (vers && !globalThis.OPN_JONG_GELEZEN) globalThis.OPN_JONG_TIMER = setTimeout(() => { globalThis.OPN_JONG_GELEZEN = true; lees(); }, 500);   // hooguit één keer per bezoek vanzelf
    const k = document.getElementById('opnTestKoppel'); if (k) k.onclick = () => { clearTimeout(globalThis.OPN_JONG_TIMER); if (typeof go === 'function') go('gezinKoppel'); };
    const a = document.getElementById('opnAlle'); if (a) a.hidden = true;
    window.scrollTo(0, 0); try { document.getElementById('opnTestKop').focus({ preventScroll: true }); } catch (e) { }
    return;
  }
  el.innerHTML = '<div style="max-width:560px;margin:28px auto 90px;padding:0 16px"><div style="background:#fff;border:1px solid rgba(12,29,72,.12);border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 6px 24px rgba(12,29,72,.08);color:#0C1D48">' +
    '<div style="font:700 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#C8651A">Gratis ' + wat + '</div>' +
    '<h2 style="margin:10px 0 14px">' + (u.t ? 'Je ' + wat + ' voor ' + esc2(naam) + ' is klaar!' : 'Je hebt de ' + wat + ' voor ' + esc2(naam) + ' al gedaan') + '</h2>' +
    (u.n ? '<div style="display:inline-grid;place-items:center;width:110px;height:110px;border-radius:50%;border:10px solid #F28C28;font:800 40px/1 system-ui,sans-serif">' + u.n + '</div><p style="margin:8px 0 0"><b>Jij zit op niveau ' + u.n + '</b> van de 12 niveaus.</p>' : '') +
    (delen ? '<ul style="list-style:none;padding:0;margin:16px auto;max-width:340px;text-align:left">' + delen + '</ul>' : '') +
    '<p style="margin:16px 0 6px">Wil je verder oefenen op jouw niveau? Vraag je ouder of verzorger om ' + esc2(naam) + ' te koppelen.</p>' +
    opnOuderRegel() +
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
    // een instaptoets zonder uitslag geeft geen voortgang door (anders toont het startscherm "Bekijk je instaptoets" bij een toets die niet af is)
    const T = typeof OPN_VAK !== 'undefined' && OPN_VAK.test, halfTest = !!(T && !T.heeftAccount() && T.isTest() && !opnTestUitslag());
    const v = !halfTest && typeof OPN_VAK !== 'undefined' && OPN_VAK.voortgang && OPN_VAK.voortgang();
    if (v && v.d) u += (u.indexOf('?') > -1 ? '&' : '?') + 'vg=' + [OPN_VAK.id, v.n || 0, Math.round(v.p || 0), v.d.map(x => Math.max(0, Math.min(100, Math.round(x || 0)))).join('.'), Math.max(0, Math.min(999, Math.round(v.h || 0)))].join('~');
  } catch (e) { }
  try {   // nog tijd over in een blok van de Slimme Start? Dan onthoudt het startscherm die rest voor vandaag (Sander 25-12)
    const tot = opnSlimTot(), deel = opnSlimDeel() || (tot ? 'vak' : '');
    /* slimvak: het startscherm geeft rest en ster alleen aan het vak dat ze stuurt (keuring 16 V1) */
    const sv = deel === 'vak' && typeof OPN_VAK !== 'undefined' && /^[a-z]{2,20}$/.test(OPN_VAK.id || '') ? 'slimvak=' + OPN_VAK.id : '';
    if (deel && tot - Date.now() >= 15000) u += (u.indexOf('?') > -1 ? '&' : '?') + 'slimrest=' + Math.round((tot - Date.now()) / 1000) + '&slimdeel=' + deel + (sv ? '&' + sv : '');
    else if (sv) u += (u.indexOf('?') > -1 ? '&' : '?') + sv;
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
  if (OPN_SCHIL) {
    // de voorpagina en het koopscherm van een vak (met prijzen en aanmelden) horen niet in de winkel-app: terug naar alle vakken
    if (reclame === undefined ? (scherm === 'voorpagina' || scherm === 'kopen') : reclame) { location.replace(opnStartUrl()); return; }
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
  opnSchermNu = scherm;
  opnSlimBalk();
  // Slimme Start: ronde klaar, maar het blok van 10 minuten loopt nog: verder in dit vak (zie opnSlimNaRonde)
  if (scherm === 'uitslag' && typeof R !== 'undefined' && R && R.soort === 'oef') opnSlimNaRonde(document.querySelector('#app .kaart'), R);
}
// Klokje bovenaan (strook onder de kop) tijdens Slimme Start: hoeveel minuten nog, daarna terug naar alle vakken (of door naar deel 2).
// Na de tijd is het klokje alleen klikbaar buiten een vraag (keuring 16 SR20); in een vraag maakt het kind die eerst af.
let opnSchermNu = '';
const OPN_SLIM_BEZIG = ['quiz', 'oefentoets', 'examen', 'exTaalQ', 'lokaalQuiz', 'begrippenspel', 'spel', 'les', 'instap', 'typen', 'oefen',
  'herhaal', 'foutloos', 'haas', 'luister', 'paren', 'regen', 'schrijf', 'snel', 'niveautoets', 'opfris', 'echt', 'eigen', 'accent'];   /* alleen op een scherm met een vraag of een opdracht moet het kind eerst afmaken (keuring 16 SR28) */
// Komt de volgende vraag in beeld terwijl het klokje boven uit beeld is gescrold, dan terug naar boven (Topo, keuring 25-12).
function opnSlimInBeeld() {
  const b = document.getElementById('opnSlim');
  if (b && !b.hidden && b.getBoundingClientRect().top < 0) window.scrollTo(0, 0);   /* ook half uit beeld telt (keuring 16) */
}
function opnSlimBalk() {
  opnSlimBewaar();   /* elke 20 seconden (en bij terugkomen) de rest bewaren */
  const tot = opnSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; const a = document.getElementById('opnAlle'); if (a) a.style.bottom = 'calc(12px + env(safe-area-inset-bottom))'; return; }
  const deel = opnSlimDeel(), volgend = opnSlimVolgend();
  const klaarUrl = () => { const u = opnStartUrl(); return u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1'); /* slimklaar: vinkje van vandaag op het startscherm */ };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.setAttribute('role', 'status');   /* -webkit-touch-callout:none in de stijl hieronder: iPad opent dan geen voorvertoning bij lang indrukken (melding Sander 25-12) */
    b.style.cssText = 'display:block;position:relative;z-index:9;box-sizing:border-box;width:100%;background:#F28C28;color:#0C1D48;font:700 15px/1.25 system-ui,sans-serif;padding:9px 16px;text-align:center;text-decoration:none;-webkit-touch-callout:none';
    /* niet meer zwevend: zwevend viel de klok over de naamknop (iPad) en over antwoorden (iPhone, meldingen 25-12) */
    b.onclick = e => { if (Date.now() < opnSlimTot()) { e.preventDefault(); return; } b.href = klaarUrl(); try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (x) { } };
    /* Een strook in de pagina, direct onder de kop: zo dekt het klokje nooit een antwoord af (melding 25-12, iPhone: knop lag over antwoord C) */
    const kop = document.querySelector('body>header,body>.topnav,body>.app-kop');
    if (kop && kop.parentNode === document.body) kop.after(b); else document.body.insertBefore(b, document.body.firstChild);
    setInterval(opnSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + (deel ? wat + ' · nog ' + opnMinuten(tot) : 'Nog ' + opnMinuten(tot) + ' voor een ster'); b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
  else {
    const vrij = !OPN_SLIM_BEZIG.includes(opnSchermNu);
    b.textContent = !vrij ? '⏱ Tijd is om · maak dit af' : volgend ? '✓ Klaar! Naar deel 2 →' : '✓ Klaar! Terug naar alle vakken →';   /* kort: 1-2 regels (SR20) */
    if (vrij) { b.href = klaarUrl(); b.style.pointerEvents = 'auto'; b.style.opacity = '1'; } else { b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
    b.style.fontSize = '17px'; b.style.padding = '12px 16px';
  }
  /* 'Alle vakken' blijft linksonder; het klokje staat nu bovenaan in de pagina en dekt niets af */
  try { const a = document.getElementById('opnAlle'); if (a) a.style.bottom = 'calc(12px + env(safe-area-inset-bottom))'; } catch (e) { }
}

// Slimme Start-blok van 10 minuten (Sander 25-12): is een ronde klaar en loopt de tijd nog, dan gaat het kind in hetzelfde
// vak verder (OPN_VAK.verder: na het herhalen nieuwe stof, bij voorkeur in hetzelfde onderdeel). Er komt dus geen herhaling
// van steeds dezelfde twee of drie vragen. Is de tijd om, dan wijst één grote knop naar deel 2 of terug naar alle vakken.
// el: de kaart met de uitslag van de ronde; vorig: de ronde die net klaar is (alleen om het onderdeel te kiezen).
// Tijd om tijdens een ronde die binnen de Slimme Start begon: de ronde stopt na de vraag van nu (keuring 16 SB2).
// Een ronde die pas na de tijd begint (bijvoorbeeld Nog een ronde) loopt gewoon door.
function opnSlimVoorbij(ses) {
  const t = opnSlimTot(); if (!t || !ses) return false;
  if (ses.slimTot == null) ses.slimTot = Date.now() < t ? t : 0;
  return !!ses.slimTot && Date.now() >= ses.slimTot;
}
function opnSlimNaRonde(el, vorig) {
  try {
    const tot = opnSlimTot(); if (!tot || !el || typeof OPN_VAK === 'undefined' || typeof document === 'undefined') return false;
    const volgend = opnSlimVolgend(), deel = opnSlimDeel(), rest = Math.ceil((tot - Date.now()) / 60000);
    const knop = document.createElement('div'); knop.id = 'opnSlimVerder';
    knop.style.cssText = 'margin:0 0 16px;padding:14px 16px;border-radius:14px;background:#FFF3E6;border:2px solid #F28C28;color:#0C1D48;text-align:center';
    const b = document.createElement(rest > 0 ? 'button' : 'a'); b.type = 'button';
    b.style.cssText = 'display:block;width:100%;font:700 18px/1.2 system-ui,sans-serif;min-height:52px;border-radius:12px;border:0;background:#F28C28;color:#0C1D48;cursor:pointer;text-decoration:none;padding:14px 12px;margin-top:8px';
    b.style.webkitTouchCallout = 'none'; b.setAttribute('draggable', 'false');
    const p = document.createElement('p'); p.style.cssText = 'margin:0;font:600 16px/1.35 system-ui,sans-serif';
    if (rest > 0 && typeof OPN_VAK.verder === 'function') {
      const herh = !!(vorig && (vorig.fouten || (vorig.ctx && (vorig.ctx.modus === 'herhaal' || vorig.ctx.modus === 'fouten'))));
      const nog = 'Nog ' + opnMinuten(tot);   /* minuten voluit, onder een minuut 'Nog even' (keuring 16 SB2b, T1, T3) */
      p.textContent = herh ? 'Goed herhaald! Nu krijg je nieuwe vragen. ' + nog + '.' : 'Goed bezig! ' + nog + ' oefenen.';
      /* Slimme Start van één vak: de knop noemt de minuten tot de ster (Sander 27-12) */
      if (!deel) { p.textContent = herh ? 'Goed herhaald! Nu krijg je nieuwe vragen.' : 'Goed bezig!'; b.textContent = 'Speel nog ' + opnMinuten(tot) + ' voor een ster →'; }
      else b.textContent = 'Verder oefenen →';
      b.onclick = () => { if (Date.now() >= opnSlimTot()) { knop.remove(); opnSlimNaRonde(el, vorig); return; }   /* tijd intussen om: geen nieuwe ronde meer */
        try { OPN_VAK.verder(vorig); } catch (e) { } };
    } else if (rest <= 0) {
      p.textContent = volgend ? 'Deel 1 is klaar!' : 'Je Slimme Start is klaar!';
      b.textContent = volgend ? 'Door naar deel 2: ' + volgend + ' →' : 'Terug naar alle vakken →';
      const u = opnStartUrl(); b.href = u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1');
      b.onclick = () => { try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (e) { } };
      const vanzelf = document.createElement('small'); vanzelf.style.cssText = 'display:block;margin-top:8px;font:500 14px/1.3 system-ui,sans-serif';
      /* vanzelf verder pas na 20 s rust: tikken, scrollen of een toets zet de teller terug, en een open feestvenster (nieuwe ster) of
         een tabblad op de achtergrond houdt hem stil (keuring 16 SR21). De tekst telt zichtbaar af. */
      let n = 20; const zet = () => { vanzelf.textContent = 'Over ' + n + (n === 1 ? ' seconde' : ' seconden') + ' ga je vanzelf verder.'; }; zet(); setTimeout(() => knop.appendChild(vanzelf), 0);
      const rust = () => { n = 20; zet(); }, ev = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel'];
      ev.forEach(x => addEventListener(x, rust, { passive: true }));
      const tik = setInterval(() => { if (!document.body.contains(b)) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); return; }
        if (document.hidden || document.querySelector('.feest')) return; n--; zet();
        if (n <= 0) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); b.onclick(); location.href = b.href; } }, 1000);
    } else return false;
    knop.appendChild(p); knop.appendChild(b);
    if (rest > 0) {   // stoppen mag altijd; het startscherm onthoudt de resterende tijd voor vandaag (Sander 25-12)
      const st = document.createElement('button'); st.type = 'button'; st.textContent = 'Stoppen';
      st.style.cssText = 'display:block;margin:10px auto 0;background:none;border:0;color:#0C1D48;font:600 15px/1.2 system-ui,sans-serif;text-decoration:underline;cursor:pointer;min-height:44px;min-width:120px;padding:8px 16px;border-radius:10px';
      st.onfocus = () => { st.style.outline = '3px solid #0C1D48'; st.style.outlineOffset = '2px'; }; st.onblur = () => { st.style.outline = ''; };
      st.onclick = () => { const u = opnStartUrl(), bijna = opnSlimTot() - Date.now() < 15000;   /* minder dan 15 s over: telt als klaar (keuring 16 SR2) */
        try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-start'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (e) { }
        location.href = bijna ? u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1') : u; };
      knop.appendChild(st);
    }
    el.insertBefore(knop, el.firstChild);
    // tijdens het blok geen andere wegen uit de uitslag: de andere knoppen onderaan verdwijnen (stoppen mag; de rest blijft bewaard)
    el.querySelectorAll('.voet button, .voet a, .rij button, .rij a').forEach(x => { if (!knop.contains(x)) x.style.display = 'none'; });
    try { b.focus({ preventScroll: true }); } catch (e) { }
    return true;
  } catch (e) { return false; }
}

// Groep uit de app: op-niveau.nl/app geeft ?groep= mee, alleen een getal 3-14 (3-8 = groep 3-8, 9-14 = klas 1-6).
// Het vak kiest daarmee zelf de groep voor als die nog niet bekend is. Er wordt niets anders bewaard dan dit getal, alleen in deze sessie.
globalThis.OPN_GROEP = (() => { try {
  const q = new URLSearchParams(location.search).get('groep'), n = +(q || sessionStorage.getItem('opn-groep') || 0);
  if (n >= 3 && n <= 14) { if (q) sessionStorage.setItem('opn-groep', String(n)); return n; }
} catch (e) { } return 0; })();

// In de app (winkel-app of het startscherm van op-niveau.nl/app) leidt niets naar buiten: geen andere sites, geen prijzen,
// aanmelden, sociale media of winkels. Alleen links binnen dit scherm, bestanden die de app zelf maakt (blob:/data:)
// en de knop terug naar alle vakken mogen. Ook wat later op het scherm komt, wordt meteen nagekeken.
(function opnLinkWacht() {
  if (typeof OPN_SCHIL === 'undefined' || !OPN_SCHIL || typeof document === 'undefined') return;
  const magLink = h => {
    if (!h || /^(#|javascript:|blob:|data:)/i.test(h)) return true;
    let u; try { u = new URL(h, location.href); } catch (e) { return false; }
    if (u.origin === location.origin && u.pathname === location.pathname) return true;
    try { const s = new URL(opnStartUrl(), location.href); return u.origin === s.origin && u.pathname === s.pathname; } catch (e) { return false; }
  };
  const ruim = () => document.querySelectorAll('a[href]').forEach(a => {
    if (a.id !== 'opnAlle' && a.style.display !== 'none' && !magLink(a.getAttribute('href'))) a.style.display = 'none';
  });
  const begin = () => {
    const st = document.createElement('style'); st.textContent = '.voettekst{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
    ruim(); if (document.body) new MutationObserver(ruim).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin); else begin();
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && a.id !== 'opnAlle' && !magLink(a.getAttribute('href'))) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  const open = window.open; window.open = function (u) { return magLink(String(u || '')) ? open.apply(window, arguments) : null; };
})();

/* iPhone/iPad-app: de statusbalk (klok, batterij) krijgt de achtergrond van de pagina, zodat tekst die omhoog schuift
   er niet onderdoor loopt (Sander 25-12, titel "Instaptoets" onder de klok). In een gewone browser is de hoogte 0. */
function opnStatusBalk(){ try { if (document.getElementById('opnStatusBalk') || !document.body) return;
  const kl = x => x && x !== 'transparent' && !/rgba\(0, 0, 0, 0\)/.test(x) ? x : '';
  const d = document.createElement('div'); d.id = 'opnStatusBalk'; d.setAttribute('aria-hidden', 'true');
  d.style.cssText = 'position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top);z-index:9997;pointer-events:none;background:' + (kl(getComputedStyle(document.body).backgroundColor) || kl(getComputedStyle(document.documentElement).backgroundColor) || '#fff');
  document.body.appendChild(d) } catch (e) { } }
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', opnStatusBalk); else opnStatusBalk() }

// ===== Makerstoegang (master.js) in Verkeer op Niveau =====
// Het startscherm van de Op Niveau-app opent een vak met #gsm=<code>; master.js controleert die en onthoudt hem.
// Is dit apparaat ontgrendeld (gsMaster) en niet gekoppeld aan een kind, dan werkt Verkeer zonder ouderomgeving:
// alles open op dit apparaat, geen instaptoets-slot, niets naar de server. Een gekoppeld apparaat blijft gewoon synchroniseren.
if (typeof gsMaster === 'function' && gsMaster() && !S.gezin) {
  GEZIN.url = '';
  opnTestStap = () => false;
}
