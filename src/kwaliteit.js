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
function meldAnoniem(m, getypt, bij) {
  const basis = (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.url) ? GEZIN.url.replace(/\/$/, '') : 'https://pgdnappzbdlukhtjpkhk.supabase.co';
  const d = { actie: 'melding', app: typeof GEZIN_APP !== 'undefined' ? GEZIN_APP : (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.app) || 'onbekend' };
  ['vc', 'sj', 'ld', 'niv', 'reden', 'vraag', 'opties'].forEach(k => { if (m[k] != null && m[k] !== '') d[k] = String(m[k]); });
  // getypt antwoord alleen als apart, gefilterd argument (nooit een veld uit het event zelf)
  if (getypt && d.reden === 'meer') { const g = meldGegeven(getypt, d.vraag, d.opties); if (g) d.gegeven = g; }
  if (bij) { if (!d.gegeven) return; d.bij = 1; }
  try { fetch(basis + '/functions/v1/teller', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(() => {}); } catch (e) {}
}
// Getypt antwoord bij een melding "Een ander antwoord is ook goed" (Sander 25-12-2026, keuring 16 + 19): letterlijk
// dezelfde regel als meldGegeven op de server (_shared/regels.js in Rekenen). Weg bij meer dan 30 tekens, een cijfer, @,
// url of schuine streep, woorden als heet/naam/woon/adres/mail/telefoon, of een woord met een hoofdletter dat niet in de
// vraag of de opties staat (waarschijnlijk een naam).
const MELD_GEGEVEN_MAX = 30;
function meldGegeven(g, vraag, opties) {
  const s = String(g == null ? '' : g).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!s || s.length > MELD_GEGEVEN_MAX) return null;
  if (/[0-9@\/\\]/.test(s) || /https?:|www\.|\.(nl|com|be|org|net|eu|io)\b/i.test(s)) return null;
  if (/(^|[^\p{L}])(heet|heten|naam|woon|woont|adres|mail|email|telefoon|mobiel)([^\p{L}]|$)/iu.test(s)) return null;
  const bekend = new Set(String((vraag == null ? '' : vraag) + ' ' + (opties == null ? '' : opties)).replace(/<[^>]+>/g, ' ').toLowerCase().split(/[^\p{L}]+/u).filter(Boolean));
  for (const w of s.split(/[^\p{L}]+/u).filter(Boolean)) if (/\p{Lu}/u.test(w) && !bekend.has(w.toLowerCase())) return null;
  return s;
}
function meldVerstuur(e, getypt) {
  const gekoppeld = typeof S !== 'undefined' && S && (S.gezin || S.school) && typeof gezinEvent === 'function';
  if (gekoppeld) { gezinEvent(e); if (typeof bewaar === 'function') bewaar(); if (getypt) meldAnoniem(e, getypt, true); return; }
  meldAnoniem(e, getypt);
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
  const getypt = reden === 'meer' && q.t === 'in' && a && !a.goed ? meldGegeven(a.keuze, vraag, opties) : null;
  meldVerstuur({ t: 'melding', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', reden, vraag, opties }, getypt);
  v.innerHTML = '<p class="klein zacht" style="margin:0">Dank je! We kijken deze vraag na.</p>';
}
