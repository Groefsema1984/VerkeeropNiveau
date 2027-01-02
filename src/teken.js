/* ===== Tekeningen: verkeersborden, weggebruikers en verkeerssituaties (alles zelf getekend als SVG) ===== */
// Borden zijn getekend naar de vormen en kleuren uit het Reglement verkeersregels en verkeerstekens (RVV 1990, bijlage 1).
// Geen afbeeldingen van anderen: alle lijnen hieronder zijn eigen werk.

// ---------- pictogrammen (zwart op wit, in een vak van 100x100, midden 50,50) ----------
const PICTO = {
  fiets: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="62" r="13"/><circle cx="70" cy="62" r="13"/><path d="M30 62 L43 40 L63 40 L70 62 M43 40 L52 62 L63 40 M39 33 H48 M61 32 L64 40 M57 32 H66"/><circle cx="52" cy="62" r="2.5" fill="${k}"/></g>`,
  brommer: (k = '#111') => `<g fill="${k}"><circle cx="30" cy="66" r="9" fill="none" stroke="${k}" stroke-width="4.5"/><circle cx="71" cy="66" r="9" fill="none" stroke="${k}" stroke-width="4.5"/><path d="M24 56 Q30 44 46 46 L60 46 L66 32 L72 32 L74 36 L70 38 L78 58 L71 58 L64 44 L58 58 L36 58 Q30 56 24 56Z"/></g>`,
  voetganger: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M50 36 L46 56 L38 78 M46 56 L58 78 M48 42 L36 52 M48 42 L62 50"/></g><circle cx="52" cy="25" r="7" fill="${k}"/>`,
  kinderen: (k = '#111') => `<g fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M40 42 L37 58 L30 76 M37 58 L45 76 M39 46 L30 54 M39 46 L50 50 M62 50 L60 62 L55 76 M60 62 L66 76 M61 53 L52 52 M61 53 L70 60"/></g><circle cx="42" cy="31" r="6.5" fill="${k}"/><circle cx="63" cy="41" r="5.5" fill="${k}"/>`,
  auto: (k = '#111') => `<g fill="${k}"><path d="M18 62 L20 50 Q22 46 28 45 L36 34 Q38 32 42 32 L62 32 Q66 32 68 35 L76 45 Q82 46 82 50 L83 62 Z"/><circle cx="32" cy="64" r="7"/><circle cx="68" cy="64" r="7"/></g><g fill="#fff"><path d="M40 36 L60 36 L65 44 L36 44 Z"/></g>`,
  vrachtwagen: (k = '#111') => `<g fill="${k}"><rect x="14" y="30" width="48" height="30" rx="2"/><path d="M64 38 L76 38 L86 50 L86 60 L64 60 Z"/><circle cx="28" cy="64" r="7"/><circle cx="48" cy="64" r="7"/><circle cx="76" cy="64" r="7"/></g><path d="M68 41 L75 41 L82 50 L68 50Z" fill="#fff"/>`,
  tram: (k = '#111') => `<g fill="${k}"><path d="M30 28 L70 28 Q76 28 76 34 L76 70 L24 70 L24 34 Q24 28 30 28Z"/><rect x="47" y="14" width="6" height="14"/><path d="M38 14 L62 14" stroke="${k}" stroke-width="3"/></g><rect x="30" y="34" width="40" height="18" fill="#fff"/><circle cx="34" cy="62" r="3" fill="#fff"/><circle cx="66" cy="62" r="3" fill="#fff"/>`,
  verkeerslicht: () => `<rect x="38" y="20" width="24" height="60" rx="6" fill="#111"/><circle cx="50" cy="32" r="7" fill="#E0322F"/><circle cx="50" cy="50" r="7" fill="#F2B21B"/><circle cx="50" cy="68" r="7" fill="#2EA44F"/>`,
  bocht: (k = '#111') => `<path d="M58 82 L58 58 Q58 44 44 40 L40 39 Q32 36 32 26 L32 20" fill="none" stroke="${k}" stroke-width="8" stroke-linecap="round"/>`,
  drempel: (k = '#111') => `<path d="M14 70 L32 70 Q50 44 68 70 L86 70" fill="none" stroke="${k}" stroke-width="7" stroke-linejoin="round"/>`,
  versmalling: (k = '#111') => `<path d="M34 84 L34 62 L42 42 L42 18 M66 84 L66 62 L58 42 L58 18" fill="none" stroke="${k}" stroke-width="6" stroke-linejoin="round"/>`,
  zebra: (k = '#111') => `<g fill="${k}"><rect x="18" y="74" width="10" height="8"/><rect x="34" y="74" width="10" height="8"/><rect x="50" y="74" width="10" height="8"/><rect x="66" y="74" width="10" height="8"/></g>` + `<g fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 36 L46 52 L38 68 M46 52 L57 68 M48 41 L38 49 M48 41 L60 47"/></g><circle cx="52" cy="27" r="6" fill="${k}"/>`,
};

// ---------- bordvormen ----------
const ROOD = '#C8102E', BLAUW = '#0E4DA4', GEEL = '#F5B800';
function bordRond(inhoud, rand = ROOD) { return `<circle cx="50" cy="50" r="47" fill="${rand}"/><circle cx="50" cy="50" r="37" fill="#fff"/><g transform="translate(50 50) scale(.78) translate(-50 -50)">${inhoud}</g>`; }
function bordBlauw(inhoud) { return `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${BLAUW}"/><g transform="translate(50 50) scale(.8) translate(-50 -50)">${inhoud}</g>`; }
function bordDriehoek(inhoud) { return `<path d="M50 6 L96 88 L4 88 Z" fill="${ROOD}" stroke="${ROOD}" stroke-width="6" stroke-linejoin="round"/><path d="M50 22 L83 81 L17 81 Z" fill="#fff"/><g transform="translate(50 60) scale(.48) translate(-50 -50)">${inhoud}</g>`; }
function bordVierkant(inhoud, kleur = BLAUW) { return `<rect x="4" y="4" width="92" height="92" rx="8" fill="#fff"/><rect x="8" y="8" width="84" height="84" rx="6" fill="${kleur}"/>${inhoud}`; }
const wit = s => s.replace(/#111/g, '#fff');

// id: [naam, soort, svg-inhoud]
// soort: verbod · gebod · waarschuwing · voorrang · aanwijzing · parkeren · snelheid
const BORDEN = {
  'voorrang-geven': ['Voorrang verlenen', 'voorrang', `<path d="M4 10 L96 10 L50 92 Z" fill="${ROOD}" stroke="${ROOD}" stroke-width="6" stroke-linejoin="round"/><path d="M20 18 L80 18 L50 72 Z" fill="#fff"/>`],
  'stop': ['Stop, voorrang verlenen', 'voorrang', `<path d="M30 3 L70 3 L97 30 L97 70 L70 97 L30 97 L3 70 L3 30 Z" fill="#fff"/><path d="M31.5 7 L68.5 7 L93 31.5 L93 68.5 L68.5 93 L31.5 93 L7 68.5 L7 31.5 Z" fill="${ROOD}"/><text x="50" y="61" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="#fff">STOP</text>`],
  'voorrangsweg': ['Voorrangsweg', 'voorrang', `<path d="M50 2 L98 50 L50 98 L2 50 Z" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M50 18 L82 50 L50 82 L18 50 Z" fill="${GEEL}"/>`],
  'einde-voorrangsweg': ['Einde voorrangsweg', 'voorrang', `<path d="M50 2 L98 50 L50 98 L2 50 Z" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M50 18 L82 50 L50 82 L18 50 Z" fill="${GEEL}"/><g stroke="#222" stroke-width="5"><path d="M30 38 L62 70 M38 30 L70 62"/></g>`],
  'kruispunt-voorrangsweg': ['Kruispunt met een voorrangsweg: jij hebt voorrang', 'voorrang', bordDriehoek(`<path d="M50 6 L50 94" stroke="#111" stroke-width="16"/><path d="M14 50 L86 50" stroke="#111" stroke-width="7"/>`)],
  'zijweg': ['Zijweg van rechts: jij hebt voorrang', 'voorrang', bordDriehoek(`<path d="M44 6 L44 94" stroke="#111" stroke-width="16"/><path d="M44 50 L88 50" stroke="#111" stroke-width="7"/>`)],
  'kruispunt': ['Gevaarlijk kruispunt: verkeer van rechts gaat voor', 'waarschuwing', bordDriehoek(`<path d="M12 12 L88 88 M88 12 L12 88" stroke="#111" stroke-width="10"/>`)],
  'rotonde': ['Rotonde', 'gebod', bordBlauw(`<g fill="none" stroke="#fff" stroke-width="7"><path d="M50 22 A28 28 0 0 1 74 64"/><path d="M68 70 A28 28 0 0 1 26 64"/><path d="M26 58 A28 28 0 0 1 44 23"/></g><g fill="#fff"><path d="M41 15 L55 22 L42 31Z"/><path d="M81 58 L74 72 L67 59Z"/><path d="M18 66 L26 52 L34 65Z"/></g>`)],
  'gesloten': ['Gesloten voor alle voertuigen (in beide richtingen)', 'verbod', bordRond('')],
  'inrijden-verboden': ['Inrijden verboden (eenrichtingsweg)', 'verbod', `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${ROOD}"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>`],
  'eenrichtingsweg': ['Eenrichtingsweg', 'aanwijzing', bordVierkant(`<path d="M50 18 L70 42 L58 42 L58 82 L42 82 L42 42 L30 42 Z" fill="#fff"/>`)],
  'verboden-fietsers': ['Verboden voor fietsers', 'verbod', bordRond(PICTO.fiets())],
  'verboden-voetgangers': ['Verboden voor voetgangers', 'verbod', bordRond(PICTO.voetganger())],
  'verboden-vrachtauto': ['Verboden voor vrachtauto\'s', 'verbod', bordRond(PICTO.vrachtwagen())],
  'verboden-brommers': ['Verboden voor bromfietsen', 'verbod', bordRond(PICTO.brommer())],
  'verboden-auto': ['Verboden voor auto\'s', 'verbod', bordRond(PICTO.auto())],
  'inhaalverbod': ['Verboden in te halen', 'verbod', bordRond(`<g transform="translate(-4 4) scale(.55)"><path d="M18 62 L20 50 Q22 46 28 45 L36 34 Q38 32 42 32 L62 32 Q66 32 68 35 L76 45 Q82 46 82 50 L83 62 Z" fill="${ROOD}"/><circle cx="32" cy="64" r="7" fill="${ROOD}"/><circle cx="68" cy="64" r="7" fill="${ROOD}"/></g><g transform="translate(46 4) scale(.55)">${PICTO.auto()}</g>`)],
  'max30': ['Maximumsnelheid 30 km per uur', 'snelheid', bordRond('<text x="50" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">30</text>')],
  'max50': ['Maximumsnelheid 50 km per uur', 'snelheid', bordRond('<text x="50" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">50</text>')],
  'fietspad': ['Verplicht fietspad', 'gebod', bordBlauw(wit(PICTO.fiets()))],
  'fiets-bromfietspad': ['Verplicht fiets- en bromfietspad', 'gebod', bordBlauw(`<g transform="translate(20 4) scale(.6)">${wit(PICTO.fiets())}</g><g transform="translate(20 38) scale(.6)">${wit(PICTO.brommer())}</g>`)],
  'onverplicht-fietspad': ['Onverplicht fietspad', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="#111"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="19" fill="#fff">fietspad</text>`, 'Hier mag je fietsen, maar het hoeft niet.'],
  'voetpad': ['Voetpad', 'gebod', bordBlauw(wit(PICTO.voetganger()))],
  'rechtdoor': ['Verplicht rechtdoor', 'gebod', bordBlauw(`<path d="M50 14 L72 40 L58 40 L58 84 L42 84 L42 40 L28 40 Z" fill="#fff"/>`)],
  'rechtsaf': ['Verplicht rechtsaf', 'gebod', bordBlauw(`<path d="M34 86 L34 54 Q34 40 48 40 L62 40 L62 26 L84 48 L62 70 L62 56 L50 56 L50 86 Z" fill="#fff"/>`)],
  'parkeerverbod': ['Parkeerverbod', 'parkeren', `<circle cx="50" cy="50" r="47" fill="${ROOD}"/><circle cx="50" cy="50" r="37" fill="${BLAUW}"/><path d="M24 24 L76 76" stroke="${ROOD}" stroke-width="10"/>`],
  'stopverbod': ['Stopverbod (je mag hier niet eens even stilstaan)', 'parkeren', `<circle cx="50" cy="50" r="47" fill="${ROOD}"/><circle cx="50" cy="50" r="37" fill="${BLAUW}"/><path d="M24 24 L76 76 M76 24 L24 76" stroke="${ROOD}" stroke-width="10"/>`],
  'parkeren': ['Parkeerplaats', 'parkeren', bordVierkant('<text x="50" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="64" fill="#fff">P</text>')],
  'oversteekplaats': ['Oversteekplaats voor voetgangers (zebrapad)', 'aanwijzing', bordVierkant(`<path d="M50 14 L88 86 L12 86 Z" fill="#fff"/><g transform="translate(50 56) scale(.5) translate(-50 -50)">${PICTO.zebra()}</g>`)],
  'let-op-zebra': ['Pas op: oversteekplaats voor voetgangers', 'waarschuwing', bordDriehoek(PICTO.zebra())],
  'let-op-kinderen': ['Pas op: overstekende kinderen', 'waarschuwing', bordDriehoek(PICTO.kinderen())],
  'let-op-fietsers': ['Pas op: fietsers en bromfietsers steken over', 'waarschuwing', bordDriehoek(PICTO.fiets())],
  'let-op-verkeerslichten': ['Pas op: verkeerslichten', 'waarschuwing', bordDriehoek(PICTO.verkeerslicht())],
  'let-op-tram': ['Pas op: tram', 'waarschuwing', bordDriehoek(PICTO.tram())],
  'let-op-bocht': ['Gevaarlijke bocht', 'waarschuwing', bordDriehoek(PICTO.bocht())],
  'let-op-drempel': ['Drempel of verkeersdrempel', 'waarschuwing', bordDriehoek(PICTO.drempel())],
  'let-op-versmalling': ['De weg wordt smaller', 'waarschuwing', bordDriehoek(PICTO.versmalling())],
  'erf': ['Woonerf', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><rect x="10" y="71" width="80" height="3" fill="#fff"/>`],
  'einde-erf': ['Einde woonerf', 'aanwijzing', `<rect x="2" y="18" width="96" height="64" rx="5" fill="#fff"/><rect x="5" y="21" width="90" height="58" rx="4" fill="${BLAUW}"/><path d="M14 56 L28 44 L42 56 L42 70 L14 70 Z" fill="#fff"/><g transform="translate(36 22) scale(.5)">${wit(PICTO.kinderen())}</g><g transform="translate(58 34) scale(.42)">${wit(PICTO.auto())}</g><path d="M8 76 L92 24" stroke="${ROOD}" stroke-width="7"/>`],
  'bebouwde-kom': ['Begin bebouwde kom', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text>`],
  'einde-bebouwde-kom': ['Einde bebouwde kom', 'aanwijzing', `<rect x="2" y="26" width="96" height="48" rx="5" fill="#fff"/><rect x="5" y="29" width="90" height="42" rx="4" fill="${BLAUW}"/><text x="50" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Velstad</text><path d="M8 72 L92 28" stroke="${ROOD}" stroke-width="6"/>`],
  'doodlopend': ['Doodlopende weg', 'aanwijzing', bordVierkant(`<rect x="42" y="36" width="16" height="48" fill="#fff"/><rect x="24" y="20" width="52" height="16" fill="${ROOD}"/>`)],
  'bushalte': ['Bushalte', 'aanwijzing', bordVierkant('<text x="50" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" fill="#fff">BUS</text>')],
  'autoweg': ['Autoweg', 'aanwijzing', bordVierkant(`<g transform="translate(8 6) scale(.84)">${wit(PICTO.auto())}</g>`)],
  'autosnelweg': ['Autosnelweg', 'aanwijzing', bordVierkant(`<path d="M18 84 L40 30 M82 84 L60 30" stroke="#fff" stroke-width="8"/><path d="M50 44 L50 54 M50 64 L50 78" stroke="#fff" stroke-width="5"/><path d="M14 30 L86 30" stroke="#fff" stroke-width="10"/><path d="M22 30 L22 42 M78 30 L78 42" stroke="#fff" stroke-width="6"/>`)],
};
// officiële RVV-tekeningen (src/rvv.js) vervangen de eigen tekeningen
if (typeof RVV !== "undefined") for (const k in RVV) if (BORDEN[k]) BORDEN[k][2] = RVV[k];
// Het echte bord toont de naam van een plaats (hier Helmond). Uitleg erbij, zodat kinderen niet denken dat het om die ene plaats gaat.
BORDEN["bebouwde-kom"][3] = "Hier mag een auto meestal 50 km per uur. Op het bord staat de naam van de plaats. Hier is dat Helmond, maar elke plaats heeft zo'n bord met de eigen naam.";
BORDEN.erf[3] = "In een woonerf rijdt iedereen heel langzaam. Hooguit 15 km per uur. Kinderen mogen er op straat spelen.";
BORDEN["einde-bebouwde-kom"][3] = "De rode streep door de plaatsnaam betekent: je gaat die plaats uit. Hier is dat Helmond.";
const BORDSOORT = { verbod: 'Verbodsbord', gebod: 'Gebodsbord', waarschuwing: 'Waarschuwingsbord', voorrang: 'Voorrangsbord', aanwijzing: 'Aanwijzingsbord', parkeren: 'Parkeerbord', snelheid: 'Snelheidsbord' };
function bordSvg(id, grootte) {
  const b = BORDEN[id]; if (!b) return '';
  return `<svg class="bord" viewBox="0 0 100 100" ${grootte ? `width="${grootte}" height="${grootte}"` : ''} role="img" aria-label="Verkeersbord">${b[2]}</svg>`;
}

// ---------- weggebruikers van bovenaf (neus naar boven, midden op 0,0) ----------
const KLEUREN = ['#2F6FB3', '#C8651A', '#6544B8', '#127F76', '#B73A3A', '#3B4252'];
function voertuig(soort, kleur) {
  kleur = kleur || '#2F6FB3';
  switch (soort) {
    case 'auto': return `<rect x="-11" y="-20" width="22" height="40" rx="6" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-8.5" y="-11" width="17" height="8" rx="2" fill="#cfe3f5"/><rect x="-8.5" y="9" width="17" height="5" rx="2" fill="#cfe3f5"/><rect x="-10" y="-21" width="5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="5" y="-21" width="5" height="2.5" rx="1" fill="#ffe9a8"/>`;
    case 'vrachtwagen': return `<rect x="-13" y="-44" width="26" height="20" rx="3" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10.5" y="-41" width="21" height="6" rx="1.5" fill="#cfe3f5"/><rect x="-14" y="-22" width="28" height="66" rx="2" fill="#e9e6df" stroke="#1b1f2a" stroke-width="1.2"/>`;
    case 'bus': return `<rect x="-13" y="-40" width="26" height="80" rx="5" fill="${kleur}" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10" y="-36" width="20" height="7" rx="2" fill="#cfe3f5"/><rect x="-9" y="-24" width="18" height="58" rx="2" fill="rgba(255,255,255,.25)"/>`;
    case 'tram': return `<rect x="-13" y="-62" width="26" height="124" rx="8" fill="#F2C230" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-10" y="-58" width="20" height="7" rx="2" fill="#cfe3f5"/><path d="M-13 -20 H13 M-13 22 H13" stroke="#1b1f2a" stroke-width="1.2"/>`;
    case 'fiets': return `<rect x="-1.6" y="-15" width="3.2" height="30" rx="1.5" fill="#1b1f2a"/><rect x="-7" y="-9" width="14" height="2.6" rx="1.3" fill="#1b1f2a"/><ellipse cx="0" cy="1" rx="6" ry="4.5" fill="${kleur}"/><circle cx="0" cy="-1" r="3.6" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/>`;
    case 'brommer': return `<rect x="-2.6" y="-17" width="5.2" height="34" rx="2.6" fill="#1b1f2a"/><rect x="-8" y="-10" width="16" height="3" rx="1.5" fill="#1b1f2a"/><ellipse cx="0" cy="2" rx="7" ry="5" fill="${kleur}"/><circle cx="0" cy="0" r="4.4" fill="#e8e8e8" stroke="#1b1f2a" stroke-width="1"/>`;
    case 'voetganger': return `<ellipse cx="0" cy="0" rx="7" ry="4.5" fill="${kleur}"/><circle cx="0" cy="0" r="3.6" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/>`;
    case 'hond': return `<ellipse cx="0" cy="3" rx="4" ry="8" fill="${kleur === '#2F6FB3' ? '#8B5A3C' : kleur}"/><circle cx="0" cy="-7" r="3.6" fill="${kleur === '#2F6FB3' ? '#8B5A3C' : kleur}"/><path d="M0 11 l2 5" stroke="#5a3a26" stroke-width="1.6" stroke-linecap="round"/>`;
    case 'bal': return `<circle r="5.5" fill="#fff" stroke="#1b1f2a" stroke-width="1"/><path d="M-5.5 0 H5.5 M0 -5.5 V5.5" stroke="#E0322F" stroke-width="1.6"/>`;
    case 'ambulance': return `<rect x="-11" y="-22" width="22" height="44" rx="5" fill="#fff" stroke="#1b1f2a" stroke-width="1.2"/><rect x="-11" y="-2" width="22" height="5" fill="#F2C230"/><rect x="-6" y="-24" width="12" height="4" rx="1.5" fill="#2F6FB3"/><rect x="-8.5" y="-13" width="17" height="7" rx="2" fill="#cfe3f5"/>`;
  }
  return '';
}
// Gevaarherkenning: 'jij' (oranje ring + label, niet aantikbaar), richtingaanwijzer, pijl met wat iemand gaat doen, telefoon.
const VOORKANT = { auto: 20, ambulance: 22, vrachtwagen: 44, bus: 40, tram: 62, fiets: 15, brommer: 17, voetganger: 5, hond: 11, bal: 6 };
function jijSvg(x, y) { return `<g aria-hidden="true"><rect x="${x - 15}" y="${y - 9}" width="30" height="18" rx="9" fill="#F28C28" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">jij</text></g>`; }
function extraSvg(p) { // in het gedraaide assenstelsel van het voertuig: voorkant is -y, rechts is +x
  const f = VOORKANT[p.soort] || 20, groot = f >= 20; let s = '';
  if (p.jij) s += `<circle r="${groot ? f + 6 : f + 7}" fill="none" stroke="#F28C28" stroke-width="2.6" stroke-dasharray="5 3"/>`;
  if (p.knipper) { const k = p.knipper === 'r' ? 1 : -1; s += `<circle cx="${k * 11}" cy="${-f + 1}" r="3.4" fill="#F2B21B" stroke="#9a6400"/><circle cx="${k * 11}" cy="${f - 1}" r="3.4" fill="#F2B21B" stroke="#9a6400"/>`; }
  if (p.pijl) { const d = p.pijl === 'rd' ? `M0 ${-f - 4} V${-f - 52}` : p.pijl === 'r' ? `M0 ${-f - 4} V${-f - 16} Q0 ${-f - 30} 14 ${-f - 30} H46` : p.pijl === 'l' ? `M0 ${-f - 4} V${-f - 16} Q0 ${-f - 30} -14 ${-f - 30} H-46` : `M0 ${f + 4} V${f + 46}`; s += `<path d="${d}" fill="none" stroke="#0C1D48" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#vp)" opacity=".85"/>`; }
  if (p.telefoon) s += `<rect x="3" y="-9" width="6" height="9" rx="1.2" fill="#1b1f2a" stroke="#7FD3FF" stroke-width="1.4"/>`;
  return s;
}
const PIJLPUNT = '<defs><marker id="vp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#0C1D48"/></marker></defs>';
// letters blijven altijd binnen de tekening (minstens 14 px van de rand)
let LBL_W = 300, LBL_H = 300;
let LBL_VERMIJD = [];  // [x, y, straal] van borden die een letter niet mag bedekken
function labelSvg(t, x, y) {
  for (const [bx, by, r] of LBL_VERMIJD) { const dx = x - bx, dy = y - by, d = Math.hypot(dx, dy), min = r + 12; if (d < min) { const f = d < 1 ? 1 : d; x = bx + (d < 1 ? min : dx / f * min); y = by + (d < 1 ? 0 : dy / f * min); } }
  x = Math.max(14, Math.min(LBL_W - 14, x)); y = Math.max(14, Math.min(LBL_H - 14, y)); return `<g class="lbl"><circle class="raak" cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#0C1D48" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="700" font-size="13" fill="#0C1D48">${t}</text></g>`; }

// ---------- kruispunt van bovenaf ----------
// spec: { soort:'gelijk'|'voorrang'|'rotonde', armen:['n','o','z','w'], hoofd:'nz'|'wo' (de voorrangsweg),
//         tram:'nz'|'wo', fietspaden:true, zebra:['z'], lichten:false, uitrit:'w', onverhard:'o',
//         wie:[{ l:'A', soort:'auto', van:'z', naar:'l'|'rd'|'r', kleur }] }
// Rechts rijden: wie uit het zuiden komt rijdt rechts van de middenstreep omhoog.
const RICHTING = { z: 0, w: 90, n: 180, o: 270 }; // draaihoek: van 'z' rij je naar boven
function draai(x, y, hoek) { const r = hoek * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [150 + (x - 150) * c - (y - 150) * s, 150 + (x - 150) * s + (y - 150) * c]; }
const KRUIS_NAAR = ['l', 'rd', 'r'];   // linksaf, rechtdoor, rechtsaf (keuring 22-12: een andere waarde werd stil linksaf)
function kruispuntSvg(k) { (k.wie || []).forEach(w => { if (w.naar != null && !KRUIS_NAAR.includes(w.naar)) throw new Error('kruispunt: onbekende richting naar: ' + w.naar); }); LBL_W = 300; LBL_H = 300; LBL_VERMIJD = []; const pkleuren = new Set();
  const armen = k.armen || ['n', 'o', 'z', 'w'];
  const B = 40; // halve wegbreedte
  const fp = !!k.fietspaden, F = 14;
  let s = '<rect width="300" height="300" fill="#CFE3BF"/>';
  // stoepen/fietspaden en asfalt per arm (getekend voor 'z' en daarna gedraaid)
  const arm = (a, laag) => `<g transform="rotate(${RICHTING[a]} 150 150)">${laag}</g>`;
  const isOnverhard = a => k.onverhard === a;
  // borden blijven rechtop staan, ook langs een gedraaide arm
  const bordOp = (a, x, y, id, sc) => { const [bx, by] = draai(x, y, RICHTING[a]); LBL_VERMIJD.push([bx, by, 50 * sc]); return `<g transform="translate(${bx} ${by}) scale(${sc}) translate(-50 -50)">${BORDEN[id][2]}</g>`; };
  // eerst de stoepen en fietspaden van alle armen, daarna het asfalt: zo ligt er nergens een half stuk stoep op de rijbaan
  for (const a of armen) {
    let l = '';
    if (fp) l += `<rect x="${150 - B - F - 8}" y="150" width="${2 * (B + F + 8)}" height="150" fill="#D9D5CC"/><rect x="${150 - B - F - 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/><rect x="${150 + B + 3}" y="${150 + B + 4}" width="${F}" height="${150 - B}" fill="#B5543C"/>`;
    else l += `<rect x="${150 - B - 9}" y="150" width="${2 * (B + 9)}" height="150" fill="#D9D5CC"/>`;
    s += arm(a, l);
  }
  for (const a of armen) {
    let l = '';
    l += `<rect x="${150 - B}" y="150" width="${2 * B}" height="150" fill="${isOnverhard(a) ? '#B79B6E' : '#5D6470'}"/>`;
    if (isOnverhard(a)) l += `<g fill="#9C8257">${Array.from({ length: 14 }, (_, i) => `<circle cx="${150 - B + 6 + (i * 37) % (2 * B - 10)}" cy="${150 + B + 10 + i * 8}" r="2"/>`).join('')}</g>`;
    else l += `<path d="M150 ${150 + B + 14} V300" stroke="#fff" stroke-width="2.5" stroke-dasharray="12 10"/>`;
    s += arm(a, l);
  }
  // middenvlak
  if (k.soort === 'rotonde') {
    s += `<circle cx="150" cy="150" r="${B + 46}" fill="${fp ? '#D9D5CC' : '#D9D5CC'}"/>`;
    if (fp) s += `<circle cx="150" cy="150" r="${B + 40}" fill="none" stroke="#B5543C" stroke-width="${F}"/>`;
    s += `<circle cx="150" cy="150" r="${B + 26}" fill="#5D6470"/><circle cx="150" cy="150" r="${B - 6}" fill="#9FC98A" stroke="#fff" stroke-width="3"/>`;
    for (const a of armen) s += arm(a, `<rect x="${150 - B}" y="${150 + B + 14}" width="${2 * B}" height="40" fill="#5D6470"/>`);
  } else s += `<rect x="${150 - B}" y="${150 - B}" width="${2 * B}" height="${2 * B}" fill="#5D6470"/>`;
  // tramrails
  if (k.tram) for (const a of (k.tram === 'nz' ? ['n', 'z'] : ['w', 'o'])) s += arm(a, `<path d="M${150 - 6} ${150 - B} V300 M${150 + 6} ${150 - B} V300" stroke="#A9AFB8" stroke-width="2"/>`);
  if (k.tram) s += k.tram === 'nz' ? `<path d="M144 0 V300 M156 0 V300" stroke="#A9AFB8" stroke-width="2"/>` : `<path d="M0 144 H300 M0 156 H300" stroke="#A9AFB8" stroke-width="2"/>`;
  // zebra's
  for (const a of (k.zebra || [])) s += arm(a, Array.from({ length: 8 }, (_, i) => `<rect x="${150 - B + 2 + i * 10}" y="${150 + B + (k.soort === 'rotonde' ? 60 : 16)}" width="6" height="22" fill="#fff"/>`).join(''));
  // haaientanden: bij de armen waar je voorrang moet verlenen
  const geven = k.soort === 'voorrang' ? armen.filter(a => !(k.hoofd || 'nz').includes(a)) : k.soort === 'rotonde' && k.haaientanden !== false ? armen : [];
  for (const a of geven) {
    const y = 150 + B + (k.soort === 'rotonde' ? 50 : 6);
    s += arm(a, Array.from({ length: 5 }, (_, i) => { const x = 150 + 3 + i * 7.4; return `<path d="M${x} ${y} L${x + 3.4} ${y + 7} L${x + 6.8} ${y} Z" fill="#fff"/>`; }).join(''));
    s += bordOp(a, 150 + B + (fp ? F + 10 : 12), y + 22, 'voorrang-geven', .18);
  }
  if (k.soort === 'voorrang') for (const a of armen.filter(a => (k.hoofd || 'nz').includes(a))) s += bordOp(a, 150 + B + (fp ? F + 10 : 12), 150 + B + 28, 'voorrangsweg', .17);
  if (k.soort === 'rotonde' && k.haaientanden !== false) s += bordOp('z', 150 + B + (fp ? F + 10 : 12), 150 + B + 92, 'rotonde', .17);
  // uitrit: een inrit met doorlopende stoep
  if (k.uitrit) s += arm(k.uitrit, `<rect x="${150 - 22}" y="${150 + B}" width="44" height="${150 - B}" fill="#8C8F96"/><rect x="${150 - 30}" y="${150 + B}" width="60" height="12" fill="#D9D5CC"/><path d="M${150 - 22} ${150 + B + 12} V300 M${150 + 22} ${150 + B + 12} V300" stroke="#B4B0A6" stroke-width="2"/>`);
  // weggebruikers
  const dat = [];
  // lichten: een letter mag het verkeerslicht niet bedekken (kwaliteitscontrole 2-1)
  if (k.lichten) for (const a of armen) { const [lx0, ly0] = draai(150 + B + (fp ? F + 12 : 14), 150 + B + 8, RICHTING[a]); LBL_VERMIJD.push([lx0, ly0, 14]); }
  for (const w of (k.wie || [])) {
    if (w.opRotonde) { // rijdt al op de rotonde, net vóór de plek waar de ander de rotonde op wil
      const h0 = RICHTING[w.van], t = 128 * Math.PI / 180, R = B + 12;
      const [px, py] = draai(150 + R * Math.cos(t), 150 + R * Math.sin(t), h0);
      const [lx, ly] = draai(150 + (R + 34) * Math.cos(t), 150 + (R + 34) * Math.sin(t), h0);
      dat.push(`<g${w.l ? ` data-wie="${w.l}"` : ''}><g transform="translate(${px} ${py}) rotate(${128 + h0})">${voertuig(w.soort, w.kleur)}</g>${w.l ? labelSvg(w.l, lx, ly) : ''}</g>`);
      continue;
    }
    const h = RICHTING[w.van]; const fietser = w.soort === 'fiets' || w.soort === 'brommer' && w.fietspad; const voet = w.soort === 'voetganger';
    let x = 150 + (fietser ? (fp ? B + 10 : 30) : 18), y = 150 + B + (w.soort === 'vrachtwagen' ? 62 : w.soort === 'bus' ? 58 : w.soort === 'tram' ? 84 : 32) + (k.soort === 'rotonde' ? (w.soort === 'bus' ? 26 : 46) : 0) + (w.afstand || 0);
    if (w.soort === 'tram') x = 150;
    if (voet) { x = 150 + B + 4; y = 150 + B + 26 + (k.soort === 'rotonde' ? 46 : 0); }
    if (k.uitrit === w.van) { x = 150; y = 150 + B + 34; }
    const [px, py] = draai(x, y, h);
    let pijl = '';
    if (w.naar && !voet) {
      const ly = y - (w.soort === 'vrachtwagen' ? 50 : w.soort === 'tram' ? 68 : w.soort === 'bus' ? 46 : 24);
      let d;
      if (k.soort === 'rotonde') {
        const R = B + 6;
        d = w.naar === 'r' ? `M${x} ${ly} Q${x} ${150 + R * .55} ${Math.max(150 + R + 4, x + 30)} ${150 + 18}` : w.naar === 'rd' ? `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 Q${150 + R} ${150 - R} ${150 + 18} ${150 - R - 10}` : `M${x} ${ly} Q${150 + R} ${150 + R * .6} ${150 + R} 150 A${R} ${R} 0 0 0 150 ${150 - R} A${R} ${R} 0 0 0 ${150 - R - 4} ${150 - 18}`;
      } else if (fietser && fp && w.naar === 'r') d = `M${x} ${ly} L${x} ${150 + B + 22} Q${x} ${150 + B + 10} ${x + 12} ${150 + B + 10} L${x + 40} ${150 + B + 10}`;   // fietser met fietspaden: blijft op het fietspad (kwaliteitscontrole 1-1)
      else if (fietser && fp && w.naar === 'l') d = `M${x} ${ly} L${x} ${150 - B + 2} Q${x} ${150 - B - 10} ${x - 12} ${150 - B - 10} L${150 - B - 16} ${150 - B - 10}`;
      else if (w.naar === 'rd') d = `M${x} ${ly} L${x} ${150 - B - 16}`;
      else if (w.naar === 'r') d = `M${x} ${ly} L${x} ${150 + 28} Q${x} ${150 + 18} ${x + 10} ${150 + 18} L${Math.max(150 + B + 14, x + 34)} ${150 + 18}`;
      else d = `M${x} ${ly} L${x} ${150 + 6} Q${x} ${150 - 18} ${150 - 8} ${150 - 18} L${150 - B - 16} ${150 - 18}`;
      const pk = /^#[0-9A-Fa-f]{6}$/.test(w.kleur || '') ? w.kleur : '#0C1D48'; pkleuren.add(pk);
      pijl = `<g transform="rotate(${h} 150 150)"><path d="${d}" fill="none" stroke="${pk}" stroke-width="3.4" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#vp${pk.slice(1)})" opacity=".95"/></g>`;
    }
    const rot = voet ? h - 90 : h;
    let lbl = '';
    if (w.l || w.jij) { const off = w.soort === 'fiets' || w.soort === 'brommer' || voet ? 18 : 26; const [lx, ly2] = draai(x + (fietser || voet ? off : -off - 4), y + 6, h); lbl = w.l ? labelSvg(w.l, lx, ly2) : jijSvg(lx, ly2); }
    dat.push(pijl + `<g${w.l ? ` data-wie="${w.l}"` : ''}><g transform="translate(${px} ${py}) rotate(${rot})">${voertuig(w.soort, w.kleur)}${extraSvg(Object.assign({}, w, { pijl: null }))}</g>${lbl}</g>`);
  }
  // lichten
  if (k.lichten) for (const a of armen) s += arm(a, `<g transform="translate(${150 + B + (fp ? F + 12 : 14)} ${150 + B + 8})"><rect x="-5" y="-13" width="10" height="26" rx="3" fill="#1b1f2a"/><circle cx="0" cy="-7" r="3" fill="${(k.lichten[a] || '') === 'rood' ? '#E0322F' : '#4a2a2a'}"/><circle cx="0" cy="0" r="3" fill="${(k.lichten[a] || '') === 'oranje' ? '#F2B21B' : '#4a422a'}"/><circle cx="0" cy="7" r="3" fill="${(k.lichten[a] || '') === 'groen' ? '#2EA44F' : '#2a4a32'}"/></g>`);
  // agent
  if (k.agent) s += `<g transform="translate(150 150) rotate(${RICHTING[k.agent] || 0})"><circle r="11" fill="#fff" stroke="#0C1D48" stroke-width="2"/><ellipse cx="0" cy="0" rx="9" ry="5.5" fill="#1F3B73"/><circle r="4.5" fill="#f1c9a5" stroke="#1b1f2a" stroke-width=".8"/><path d="M-14 0 H-9 M9 0 H14" stroke="#1F3B73" stroke-width="3" stroke-linecap="round"/></g>`;
  return `<svg class="scene" viewBox="0 0 300 300" role="img" aria-label="Kruispunt van bovenaf"><defs>${[...pkleuren].map(c => `<marker id="vp${c.slice(1)}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${c}"/></marker>`).join('')}</defs>${s}${dat.join('')}</svg>`;
}

// ---------- rechte weg van bovenaf (links naar rechts) ----------
// spec: { fietspad:true|'beide', stoep:true, zebra:x, bushalte:x, parkeren:true, middenstreep:'onderbroken'|'doorgetrokken', bebouwd, nacht,
//         wie:[{ l, soort, x, baan:'rechts'|'links'|'fietspad'|'stoep'|'parkeer'|'fietspad-boven', richting:'o'|'w', kleur, deur:true }], borden:[{id,x}] }
function wegSvg(w) { LBL_W = 400; LBL_H = 220; LBL_VERMIJD = [];
  const H = 220, fp = w.fietspad;
  let s = `<rect width="400" height="${H}" fill="${w.nacht ? '#22303F' : '#CFE3BF'}"/>`;
  // van boven naar beneden: stoep, fietspad, rijbaan (2 stroken), [parkeerstrook], fietspad, stoep
  const lagen = [];
  let y = 18;
  const voeg = (naam, h, kleur) => { lagen.push({ naam, y, h }); s += `<rect x="0" y="${y}" width="400" height="${h}" fill="${kleur}"/>`; y += h; };
  if (w.stoep !== false) voeg('stoep-boven', 20, '#D9D5CC');
  if (fp === 'beide') voeg('fietspad-boven', 22, '#B5543C');
  if (fp) voeg('berm-boven', 6, '#9FC98A');
  voeg('links', 44, '#5D6470'); voeg('rechts', 44, '#5D6470');
  if (w.parkeren) voeg('parkeer', 34, '#6B717C');
  if (fp) voeg('berm', 6, '#9FC98A');
  if (fp) voeg('fietspad', 22, '#B5543C');
  if (w.stoep !== false) voeg('stoep', 20, '#D9D5CC');
  const L = Object.fromEntries(lagen.map(l => [l.naam, l])); WEG_L = L;
  const mid = L.rechts.y;
  s += w.middenstreep === 'doorgetrokken' ? `<path d="M0 ${mid} H400" stroke="#fff" stroke-width="3"/>` : `<path d="M0 ${mid} H400" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`;
  // zijwegen (onder = aan jouw rechterkant als je naar rechts rijdt) en uitritten; haai: haaientanden voor wie uit de zijweg komt
  for (const z of (w.zijweg || [])) {
    const onder = z.kant !== 'boven', y0 = onder ? L.rechts.y + 44 : 0, y1 = onder ? H : L.links.y;
    s += `<rect x="${z.x - 26}" y="${y0}" width="52" height="${y1 - y0}" fill="${z.uitrit ? '#8C8F96' : '#5D6470'}"/>`;
    if (z.uitrit) { const sl = onder ? L.stoep : L['stoep-boven']; if (sl) s += `<rect x="${z.x - 32}" y="${sl.y}" width="64" height="${sl.h}" fill="#D9D5CC"/>`; }
    for (const fpn of onder ? ['fietspad'] : ['fietspad-boven']) if (L[fpn]) s += `<rect x="${z.x - 26}" y="${L[fpn].y}" width="52" height="${L[fpn].h}" fill="#B5543C"/>`;
    if (z.haai) { const y = onder ? L.rechts.y + 48 + (L.berm ? 34 : 0) : (L['fietspad-boven'] ? L['fietspad-boven'].y : L.links.y) - 12; s += Array.from({ length: 5 }, (_, i) => { const x = z.x - 20 + i * 8.6; return onder ? `<path d="M${x} ${y} L${x + 3.6} ${y + 7} L${x + 7.2} ${y} Z" fill="#fff"/>` : `<path d="M${x} ${y + 7} L${x + 3.6} ${y} L${x + 7.2} ${y + 7} Z" fill="#fff"/>`; }).join(''); }
  }
  if (w.parkeren) s += `<path d="M0 ${L.parkeer.y} H400" stroke="#fff" stroke-width="1.5"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 52} ${L.parkeer.y} v${L.parkeer.h}" stroke="#fff" stroke-width="1.5"/>`).join('');
  if (w.zebra != null) s += Array.from({ length: 9 }, (_, i) => `<rect x="${w.zebra - 15}" y="${L.links.y + 2 + i * 9.6}" width="30" height="5.6" fill="#fff"/>`).join('');
  if (w.bushalte != null) { const hy = (L.stoep || L.rechts).y; s += `<rect x="${w.bushalte}" y="${L.rechts.y + 44}" width="70" height="${(L.parkeer ? L.parkeer.h : 0) + 2}" fill="none"/><path d="M${w.bushalte} ${L.rechts.y + 42} h70" stroke="#F2C230" stroke-width="3" stroke-dasharray="6 4"/><g transform="translate(${w.bushalte + 80} ${hy + 10}) scale(.2) translate(-50 -50)">${BORDEN.bushalte[2]}</g>`; }
  for (const b of (w.borden || [])) { const by = b.y != null ? b.y : b.boven ? 10 : H - 12; s += `<path d="M${b.x} ${by} v${b.boven ? 8 : -8}" stroke="#555" stroke-width="2"/><g transform="translate(${b.x} ${by}) scale(${b.sc || .2}) translate(-50 -50)">${BORDEN[b.id][2]}</g>`; }
  let dat = '';
  for (const p of (w.wie || [])) {
    const laag = L[p.baan || 'rechts'] || L.rechts; const cy = p.y != null ? p.y : laag.y + laag.h / 2 + (p.dy || 0);
    const rot = p.richting === 'w' ? 270 : p.richting === 'n' ? 0 : p.richting === 's' ? 180 : 90;
    dat += `<g${p.l ? ` data-wie="${p.l}"` : ''}><g transform="translate(${p.x} ${cy}) rotate(${rot})">${voertuig(p.soort, p.kleur)}${extraSvg(p)}</g>`;
    if (p.deur === 'stoep') dat += `<path d="M${p.x - 6} ${cy + 11} l-14 15" stroke="${p.kleur || "#2F6FB3"}" stroke-width="4.5" stroke-linecap="round"/>`;
    else if (p.deur) dat += `<path d="M${p.x - 6} ${cy - 11} l-14 -15" stroke="${p.kleur || "#2F6FB3"}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (p.licht) { const k = p.richting === 'w' ? -1 : 1; dat += `<path d="M${p.x + k * 16} ${cy} l${k * 46} -12 v24 Z" fill="rgba(255,240,170,.35)"/>`; }
    const klein = p.soort === 'fiets' || p.soort === 'voetganger' || p.soort === 'brommer' || p.soort === 'hond' || p.soort === 'bal';
    if (p.l) dat += labelSvg(p.l, p.x, cy - (klein ? 18 : 24) + (p.ldy || 0));
    dat += '</g>';
    if (p.jij) { const jy = cy + (klein ? 20 : 30) + (p.ldy || 0); dat += jijSvg(p.x, jy > H - 10 ? cy - (klein ? 20 : 30) : jy); }
  }
  if (w.dodehoek) { const v = w.wie.find(x => x.soort === 'vrachtwagen'); if (v) { const cy = L.rechts.y + 22; dat = `<path d="M${v.x - 30} ${cy + 15} L${v.x + 44} ${cy + 15} L${v.x + 60} ${cy + 70} L${v.x - 40} ${cy + 70} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/><path d="M${v.x + 46} ${cy - 15} L${v.x + 80} ${cy - 22} L${v.x + 80} ${cy + 22} L${v.x + 46} ${cy + 15} Z" fill="rgba(224,50,47,.28)" stroke="#E0322F" stroke-dasharray="5 4"/>` + dat; } }
  // w.kader = [x, y, breedte, hoogte]: alleen dit stuk tonen (groter), bv. bij "kies het goede plaatje"
  return `<svg class="scene" viewBox="${w.kader ? w.kader.join(' ') : '0 0 400 ' + H}" role="img" aria-label="Weg van bovenaf">${PIJLPUNT}${s}${dat}</svg>`;
}

// ---------- fiets van opzij, met onderdelen ----------
function fietsSvg(f) {
  const nadruk = f.nadruk || '';
  const n = (id, s) => nadruk === id ? s.replace(/data-n/, 'class="nadruk"') : s;
  let s = '<rect width="400" height="240" fill="#EEF2F7" rx="12"/><path d="M0 214 H400" stroke="#C9CFD8" stroke-width="3"/>';
  s += '<g fill="none" stroke="#2B3445" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="110" cy="160" r="52"/><circle cx="292" cy="160" r="52"/><path d="M110 160 L170 90 L272 90 L292 160 M170 90 L205 160 L272 90 M205 160 L110 160"/><path d="M162 72 L184 72 M272 90 L262 52 L290 46"/></g>';
  s += '<g fill="none" stroke="#9AA3B2" stroke-width="2">' + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M110 160 l${(48 * Math.cos(a)).toFixed(1)} ${(48 * Math.sin(a)).toFixed(1)} M292 160 l${(48 * Math.cos(a)).toFixed(1)} ${(48 * Math.sin(a)).toFixed(1)}"/>`; }).join('') + '</g>';
  s += '<circle cx="205" cy="160" r="12" fill="#2B3445"/><path d="M60 96 L118 96" stroke="#2B3445" stroke-width="6" stroke-linecap="round"/>';
  const delen = {
    voorlicht: `<g data-n=""><rect x="292" y="70" width="18" height="12" rx="3" fill="#fff" stroke="#2B3445" stroke-width="2"/><path d="M312 70 L350 58 L350 94 L312 82Z" fill="rgba(255,240,170,.7)"/></g>`,
    achterlicht: `<g data-n=""><rect x="54" y="88" width="14" height="10" rx="2" fill="#E0322F" stroke="#2B3445" stroke-width="2"/></g>`,
    reflector: `<g data-n=""><rect x="58" y="102" width="16" height="10" rx="2" fill="#C8102E" stroke="#2B3445" stroke-width="1.5"/></g>`,
    spaakreflectoren: `<g data-n=""><rect x="128" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 131 138)"/><rect x="310" y="130" width="6" height="16" fill="#F2B21B" transform="rotate(-35 313 138)"/></g>`,
    pedaalreflectoren: `<g data-n=""><rect x="196" y="170" width="20" height="8" rx="2" fill="#F2B21B" stroke="#2B3445" stroke-width="1.5"/></g>`,
    bel: `<g data-n=""><circle cx="276" cy="52" r="7" fill="#C9CFD8" stroke="#2B3445" stroke-width="2"/></g>`,
    remmen: `<g data-n=""><path d="M282 44 L296 40" stroke="#2B3445" stroke-width="4" stroke-linecap="round"/><path d="M286 104 L298 108" stroke="#E0322F" stroke-width="5"/></g>`,
    witte_reflector: `<g data-n=""><rect x="296" y="86" width="10" height="8" fill="#fff" stroke="#2B3445" stroke-width="1.5"/></g>`,
  };
  for (const k in delen) s += n(k, delen[k]);
  if (f.labels) for (const [k, x, y, t] of [['voorlicht', 330, 40, 'A'], ['achterlicht', 42, 72, 'B'], ['spaakreflectoren', 140, 116, 'C'], ['pedaalreflectoren', 232, 194, 'D'], ['bel', 262, 30, 'E']]) if (!f.labels.length || f.labels.includes(k)) s += labelSvg(t, x, y);
  return `<svg class="scene" viewBox="0 0 400 240" role="img" aria-label="Fiets van opzij"><style>.nadruk{filter:drop-shadow(0 0 6px #F28C28)}</style>${s}</svg>`;
}

// ---------- hand van een fietser (richting aangeven) en verkeerslicht / agent ----------
function lichtSvg(l) {
  // l: { kleur:'rood'|'oranje'|'groen'|'knipper', soort:'auto'|'fiets'|'voetganger' }
  const aan = c => l.kleur === c || (l.kleur === 'knipper' && c === 'oranje');
  const p = l.soort === 'fiets' ? s => `<g transform="translate(-14 -14) scale(.28)">${PICTO.fiets(s)}</g>` : l.soort === 'voetganger' ? s => `<g transform="translate(-14 -14) scale(.28)">${PICTO.voetganger(s)}</g>` : null;
  const lamp = (c, y, kl) => `<circle cx="60" cy="${y}" r="20" fill="${aan(c) ? kl : '#3a3f4a'}"/>` + (p ? `<g transform="translate(60 ${y})">${p(aan(c) ? '#fff' : '#555')}</g>` : '');
  const lampen = l.soort === 'voetganger' ? lamp('rood', 52, '#E0322F') + lamp('groen', 102, '#2EA44F') : lamp('rood', 40, '#E0322F') + lamp('oranje', 88, '#F2B21B') + lamp('groen', 136, '#2EA44F');
  const h = l.soort === 'voetganger' ? 150 : 176;
  return `<svg class="scene klein" viewBox="0 0 120 ${h + 50}" role="img" aria-label="Verkeerslicht"><rect x="30" y="12" width="60" height="${h - 12}" rx="14" fill="#1b1f2a"/>${lampen}<rect x="56" y="${h}" width="8" height="50" fill="#6b717c"/>${l.kleur === 'knipper' ? '<text x="60" y="' + (h + 30) + '" text-anchor="middle" font-family="Lexend,Arial" font-size="11" fill="#fff" stroke="#0C1D48" stroke-width="3" paint-order="stroke">knippert</text>' : ''}</svg>`;
}
function agentSvg(a) {
  // a: { houding:'armen-uit'|'arm-omhoog' , zicht:'voor'|'zij' }  (jij kijkt naar de agent)
  const armen = a.houding === 'arm-omhoog' ? '<path d="M114 90 L136 22" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/><circle cx="137" cy="18" r="8" fill="#f1c9a5"/><path d="M86 92 L72 146" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : a.zicht === 'zij' ? '<path d="M100 96 L40 96 M100 96 L160 96" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>' : '<path d="M100 96 L80 150 M100 96 L120 150" stroke="#1F3B73" stroke-width="14" stroke-linecap="round"/>';
  return `<svg class="scene klein" viewBox="0 0 200 240" role="img" aria-label="Verkeersregelaar"><rect width="200" height="240" rx="12" fill="#EEF2F7"/><rect x="80" y="80" width="40" height="80" rx="10" fill="#1F3B73"/>${armen}<rect x="80" y="100" width="40" height="10" fill="#F2C230"/><path d="M88 160 L84 216 M112 160 L116 216" stroke="#1b1f2a" stroke-width="14" stroke-linecap="round"/><circle cx="100" cy="60" r="18" fill="#f1c9a5" stroke="#1b1f2a" stroke-width="1.5"/><rect x="80" y="38" width="40" height="12" rx="4" fill="#1F3B73"/>${a.houding === 'arm-omhoog' ? '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">een arm omhoog</text>' : a.zicht === 'zij' ? '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de zijkant</text>' : '<text x="100" y="232" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je ziet de voor- of achterkant</text>'}</svg>`;
}
function handSvg(h) {
  // h: 'links' | 'rechts' — fietser van achteren gezien steekt een arm uit
  const arm = h === 'links' ? '<path d="M86 92 L30 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="26" cy="92" r="8" fill="#f1c9a5"/>' : '<path d="M114 92 L170 92" stroke="#2F6FB3" stroke-width="12" stroke-linecap="round"/><circle cx="174" cy="92" r="8" fill="#f1c9a5"/>';
  return `<svg class="scene klein" viewBox="0 0 200 220" role="img" aria-label="Fietser van achteren"><rect width="200" height="220" rx="12" fill="#EEF2F7"/><path d="M100 150 L100 206" stroke="#2B3445" stroke-width="8"/><rect x="92" y="196" width="16" height="16" rx="3" fill="#E0322F"/>${arm}<rect x="84" y="80" width="32" height="64" rx="12" fill="#2F6FB3"/><circle cx="100" cy="64" r="16" fill="#8B5A3C"/><text x="100" y="18" text-anchor="middle" font-family="Lexend,Arial" font-size="12" fill="#596278">je kijkt van achteren</text></svg>`;
}

// ---------- één ingang voor alle beelden ----------
function beeldSvg(b) {
  if (!b) return '';
  if (b.foto) return fotoHtml(b);
  if (b.bord) return '<div class="beeld bordbeeld">' + [].concat(b.bord).map(id => bordSvg(id)).join('') + '</div>';
  if (b.kruis) return '<div class="beeld">' + kruispuntSvg(b.kruis) + '</div>';
  if (b.weg) return '<div class="beeld">' + wegSvg(b.weg) + '</div>';
  if (b.fiets) return '<div class="beeld">' + fietsSvg(b.fiets) + '</div>';
  if (b.licht) return '<div class="beeld klein">' + [].concat(b.licht).map(lichtSvg).join('') + '</div>';
  if (b.agent) return '<div class="beeld klein">' + agentSvg(b.agent) + '</div>';
  if (b.hand) return '<div class="beeld klein">' + handSvg(b.hand) + '</div>';
  return '';
}
