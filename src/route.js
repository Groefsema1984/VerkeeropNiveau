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
