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
