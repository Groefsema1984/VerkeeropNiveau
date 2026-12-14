// ===== Uitlegfilmpjes (thread Uitlegfilmpjes, zelfde opzet als Rekenen PR 179) =====
// De filmpjes staan op op-niveau.nl/uitleg/films (één plek voor alle vakken). films.json geeft {id,vak,groep,titel},
// koppeling.json per vak: film-id -> lijst les-id's. Lukt het laden niet (offline, nog geen films), dan verschijnt er niets.
// Na 2 fouten in dezelfde les in één oefenronde: een kaartje met "Bekijk de uitleg" (nooit verplicht, hoogstens 1x per dag
// per les). In de les staat een knop naar het filmpje, en er is een bibliotheek (scherm 'films').
// Wat er aangeboden en bekeken is, blijft alleen op dit apparaat (localStorage), er gaat niets naar de server.
// Let op: de pagina heeft een strenge CSP (geen onclick in HTML), dus alle knoppen krijgen een addEventListener.
const UF_BASIS = 'https://op-niveau.nl/uitleg/films/', UF_VAK = 'verkeer', UF_SLEUTEL = 'opn-films-' + UF_VAK, UF_FOUTEN = 2;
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
  R.ufFout = R.ufFout || {}; const n = R.ufFout[q.ld] = (R.ufFout[q.ld] || 0) + 1;
  if (n < UF_FOUTEN) return false; const f = ufVoorLd(q.ld); if (!f) return false;
  const d = ufLocal(); if (d.a && d.a[q.ld] === ufDag()) return false;
  ufLocalZet(x => { x.a = Object.assign({}, x.a, { [q.ld]: ufDag() }); });
  const k = document.createElement('div'); k.className = 'kaart filmkaart'; k.style.marginTop = '12px';
  k.innerHTML = '<span class="eyebrow">Uitlegfilmpje</span><p class="klein" style="margin:6px 0 10px">Lastig? In het filmpje "' + esc(f.titel) + '" zie je hoe het werkt.</p><button class="knop zacht klein" type="button">▶ Bekijk de uitleg</button>';
  k.querySelector('button').addEventListener('click', () => ufOpen(f.id)); vak.appendChild(k); return true;
}
// knop in de les (scherm 'les')
function ufLesKnop(ld) {
  const f = ufVoorLd(ld), plek = document.querySelector('.kaart.les'); if (!f || !plek || plek.querySelector('.ufknop')) return;
  const p = document.createElement('p'); p.style.margin = '10px 0 0';
  p.innerHTML = '<button class="knop zacht klein ufknop" type="button">▶ Bekijk ook het uitlegfilmpje</button>';
  p.querySelector('button').addEventListener('click', () => ufOpen(f.id)); plek.appendChild(p);
}
function ufOpen(id) {
  const f = UF && UF.perId[id]; if (!f) return;
  try { aoedeStop(); } catch (e) { }
  ufSluit(); const terug = document.activeElement;
  const laag = document.createElement('div'); laag.className = 'filmlaag'; laag.id = 'filmLaag';
  laag.setAttribute('role', 'dialog'); laag.setAttribute('aria-modal', 'true'); laag.setAttribute('aria-label', f.titel);
  laag.innerHTML = '<div class="filmvak"><h2>' + esc(f.titel) + '</h2><video controls playsinline preload="metadata" crossorigin="anonymous" poster="' + ufUrl(f, '-poster.jpg') + '"><source src="' + ufUrl(f, '.mp4') + '" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="' + ufUrl(f, '.vtt') + '" default></video><div class="rij" style="margin-top:12px"><button class="knop zacht" type="button" data-ufsluit>Sluiten</button></div></div>';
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
    const tegel = f => '<button class="filmtegel" type="button" data-uf="' + f.id + '"><img src="' + ufUrl(f, '-poster.jpg') + '" alt="" loading="lazy"><span><b>' + esc(f.titel) + '</b>' + (b[f.id] ? '<small>✓ bekeken</small>' : '') + '</span></button>';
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
