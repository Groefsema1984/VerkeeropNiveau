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
