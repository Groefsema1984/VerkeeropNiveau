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
