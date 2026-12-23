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
  if (Number.isFinite(sec)) e.sec = Math.min(1800, Math.max(0, Math.round(sec)));   // denktijd: de server telt hiermee de minuten per week
  if (!goed && ['mk', 'pl', 'wn', 'klik'].includes(q.t || 'mk') && Array.isArray(q.o) && Number.isInteger(keuze) && q.o[keuze] !== undefined) e.kz = kwKaal(kwOptie(q.o[keuze])).slice(0, 80);
  gezinEvent(e);
}
const meldKan = () => true;   // sinds 14-12 voor iedereen, ook zonder koppeling
// Meldknop zonder koppeling (Sander 14-12-2026, thread 20): voor elk kind en elke ouder, ook in de demo. Gekoppeld gaat
// de melding zoals altijd mee met de opslag; zonder koppeling anoniem naar de server. Geen tekstveld, geen account,
// niets wat het kind intypt: alleen app, vraagcode, vaste reden en de vraag zoals de app hem toonde.
function meldAnoniem(m) {
  const basis = (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.url) ? GEZIN.url.replace(/\/$/, '') : 'https://pgdnappzbdlukhtjpkhk.supabase.co';
  const d = { actie: 'melding', app: typeof GEZIN_APP !== 'undefined' ? GEZIN_APP : (typeof GEZIN !== 'undefined' && GEZIN && GEZIN.app) || 'onbekend' };
  ['vc', 'sj', 'ld', 'niv', 'reden', 'vraag', 'opties'].forEach(k => { if (m[k] != null && m[k] !== '') d[k] = String(m[k]); });
  try { fetch(basis + '/functions/v1/teller', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(() => {}); } catch (e) {}
}
function meldVerstuur(e) {
  if (typeof S !== 'undefined' && S && (S.gezin || S.school) && typeof gezinEvent === 'function') { gezinEvent(e); if (typeof bewaar === 'function') bewaar(); }
  else meldAnoniem(e);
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
  const r = document.querySelector('input[name="meldReden"]:checked');
  meldVerstuur({ t: 'melding', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', reden: r ? r.value : 'antwoord',
    vraag: kwKaal(q.v).slice(0, 400), opties: Array.isArray(q.o) ? q.o.map(o => kwKaal(kwOptie(o))).join(' | ').slice(0, 400) : '' });
  v.innerHTML = '<p class="klein zacht" style="margin:0">Dank je! We kijken deze vraag na.</p>';
}
