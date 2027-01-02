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
