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
function itemEvent(q, goed, keuze, sec) {
  if (!q || typeof gezinEvent !== 'function') return;
  const e = { t: 'item', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', goed: !!goed, vt: kwKaal(q.v).slice(0, 120) };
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
  if (typeof gegeven === 'string' && gegeven && d.reden === 'meer') d.gegeven = gegeven;
  try { fetch(basis + '/functions/v1/teller', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(() => {}); } catch (e) {}
}
// Getypt antwoord bij een melding "Er zijn meer goede antwoorden" (Sander 25-12-2026; keuring 16 MG-01 t/m MG-14 en
// privacy 19): een WITTE LIJST. Mee gaat alleen een antwoord van hooguit 3 woorden met alleen letters (na NFKC), waarvan
// elk woord in kleine letters in de woordenlijst staat (OpenTaal, alleen de kleine-letterwoorden; bij Engels ook de
// Engelse lijst) of in de vraag of de opties. Een woord van de blokkeerlijst (voornamen, woonplaatsen, straatnamen,
// contact, social, school, familie, 'ik', 'mijn') of een telwoord mag alleen als het in de vraag of de opties staat.
// Al het andere wordt null. De lijst: tools/meldwoorden/meldwoorden.txt (app: /meldwoorden.txt). Opgeslagen in kleine
// letters. Letterlijk dezelfde regel in de app (src/kwaliteit.js) en op de server (_shared/regels.js).
const MELD_GEGEVEN_MAX=30;
const MELD_TEL=/^(nul|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig|zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)$|(een|twee|drie|vier|vijf|zes|zeven|acht|negen)[eë]n(twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)$|honderd|duizend|miljoen|miljard|hundred|thousand|million/;
function meldLijstUitTekst(t){
  const w={blok:new Set(),nl:new Set(),en:new Set()};let deel=null;
  for(const r of String(t).split('\n')){ if(r==='#blok'||r==='#nl'||r==='#en'){deel=w[r.slice(1)];continue} if(deel&&r&&r[0]!=='#') deel.add(r) }
  return w;
}
function meldGegeven(g,vraag,opties,w,engels){
  if(typeof g!=='string'||!w||!w.nl||!w.nl.size) return null;
  const n=g.normalize('NFKC');
  if(/[\p{C}\p{N}<>&@]/u.test(n)) return null;
  const s=n.toLowerCase().replace(/\s+/g,' ').trim();
  if(s.length<2||s.length>MELD_GEGEVEN_MAX||!/^[a-zà-öø-ÿ' -]+$/.test(s)) return null;
  const woorden=s.split(' ');
  if(woorden.length>3) return null;
  const bekend=new Set(String((vraag==null?'':vraag)+' '+(opties==null?'':opties)).normalize('NFKC').toLowerCase().split(/[^a-zà-öø-ÿ'-]+/));
  for(const x of woorden){
    const k=x.replace(/^['-]+|['-]+$/g,'');
    if(k.length<2) return null;
    if(bekend.has(k)) continue;
    if(w.blok.has(k)||MELD_TEL.test(k)) return null;
    if(!w.nl.has(k)&&!(engels&&w.en.has(k))) return null;
  }
  return s;
}
// De woordenlijst (/meldwoorden.txt, ruim 7 MB, gecomprimeerd 2 MB) laden we pas bij een melding met een getypt
// antwoord. Lukt dat niet (offline, oude browser), dan gaat het getypte antwoord niet mee.
let MELD_LIJST=null;
function meldLijst(){
  if(!MELD_LIJST) MELD_LIJST=fetch('/meldwoorden.txt').then(r=>r.ok?r.text():Promise.reject(r.status)).then(meldLijstUitTekst).catch(()=>{MELD_LIJST=null;return null});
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
