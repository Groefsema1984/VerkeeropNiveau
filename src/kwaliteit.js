// ===== Kwaliteit van de vragen: itemanalyse en "Klopt deze vraag niet?" =====
// Zelfde opzet als de andere Op Niveau-apps (kwaliteit.js, thread Platform en leermotor).
// 1. Itemanalyse: na elke oefenvraag gaat een klein event mee met de gewone opslag in de ouderomgeving:
//    vraagcode, leerdoel, vorm, goed of fout en bij een fout meerkeuze-antwoord welke keuze het kind koos.
//    Zo ziet de maandcontrole welke vraag of afleider niet werkt.
// 2. Twijfelvragen: onder de uitleg staat de knop "Klopt deze vraag niet?". Een melding gaat ook als event mee.
// Alleen tekst uit de app zelf, nooit iets wat een kind intypt, geen persoonsgegevens. Alleen als de app gekoppeld is.
const MELD_REDENEN = [['antwoord', 'Het goede antwoord klopt niet'], ['meer', 'Een ander antwoord is ook goed'], ['taal', 'Er staat een taalfout in'], ['onduidelijk', 'De vraag of de tekening is onduidelijk']];
const kwKaal = t => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const kwOptie = o => { o = String(o); return o.startsWith('bord:') && typeof BORDEN !== 'undefined' && BORDEN[o.slice(5)] ? 'Bord: ' + BORDEN[o.slice(5)][0] : o; };
const kwVraagCode = q => 'vk:' + q.id;
function itemEvent(q, goed, keuze) {
  if (!q || typeof gezinEvent !== 'function') return;
  const e = { t: 'item', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', goed: !!goed, vt: kwKaal(q.v).slice(0, 120) };
  if (!goed && ['mk', 'wn', 'klik'].includes(q.t || 'mk') && Array.isArray(q.o) && Number.isInteger(keuze) && q.o[keuze] !== undefined) e.kz = kwKaal(kwOptie(q.o[keuze])).slice(0, 80);
  gezinEvent(e);
}
const meldKan = () => !!(typeof S !== 'undefined' && S && S.gezin);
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
  gezinEvent({ t: 'melding', vc: kwVraagCode(q), sj: q.ld + '|' + (q.t || 'mk'), ld: q.ld, vorm: q.t || 'mk', reden: r ? r.value : 'antwoord',
    vraag: kwKaal(q.v).slice(0, 400), opties: Array.isArray(q.o) ? q.o.map(o => kwKaal(kwOptie(o))).join(' | ').slice(0, 400) : '' });
  if (typeof bewaar === 'function') bewaar();
  v.innerHTML = '<p class="klein zacht" style="margin:0">Dank je! We kijken deze vraag na.</p>';
}
