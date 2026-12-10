/* ===== Verkeersfilmpjes: één beschrijving per filmpje =====
   Wordt gebruikt door film/film.html (tekenen en opnemen) én door de app (filmvraag + 3 vragen erna).
   kruis: het kruispunt zonder weggebruikers (zie kruispuntSvg)
   wie: weggebruikers met letter, soort, kleur, van (z/o/n/w), naar (rd), stop (waar ze wachten, eigen assenstelsel)
   Wie eerst mag en de volgorde van wegrijden rekent voorrangVolgorde uit (zie tests).
   zeg: wat de stem (Aoede) zegt in elk deel; de tijden volgen vanzelf uit de lengte van de opnames.
   na: drie vragen over dit filmpje (zelfde vorm als VARIA), komen in de app direct na de filmvraag. */
const VRAAG_AB = (a, b) => ['Wie mag als eerste?', 'A: ' + a + '. Of B: ' + b + '?', 'Denk even na.'];
const FILMS = {
  'rechts-gaat-voor': {
    ld: '2V1', les: 'Rechts gaat voor', groep: 'Groep 5 – 6',
    titel: 'Rechts gaat voor', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Auto A en fietser B komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Rechts gaat voor.', 'Zonder borden of haaientanden gaat verkeer van rechts eerst. Ook een fietser.'],
    hint: { soort: 'rechts', van: 'A' },
    zeg: {
      titel: ['Rechts gaat voor.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Rechts gaat voor.', 'De fietser komt van rechts. Dus de auto wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de fietser in het filmpje eerst?', o: ['Hij kwam van rechts', 'Fietsers gaan altijd voor', 'Hij was er het eerst'], a: 0, u: 'Niet omdat het een fietser is. Hij kwam van rechts, en rechts gaat voor.' },
      { t: 'wn', v: 'In het filmpje kwam de fietser van rechts, gezien vanuit de auto.', a: true, u: 'De auto rijdt naar boven. De fietser komt van de rechterkant. Rechts gaat voor.' },
      { t: 'klik', v: 'Weer een kruispunt zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', kleur: '#127F76' }] } }, a: 'B', u: 'Voor auto A komt auto B van rechts. Dus B mag eerst.' },    ],
  },
  'rechts-auto': {
    ld: '2V1', les: 'Rechts gaat voor', groep: 'Groep 5 – 6',
    titel: 'Van rechts komt een auto', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Fietser B en auto A komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Rechts gaat voor.', 'Dat geldt voor iedereen. Hier komt de auto van rechts.'],
    hint: { soort: 'rechts', van: 'B' },
    zeg: {
      titel: ['Van rechts komt een auto.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Fietser B en auto A komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Rechts gaat voor, ook voor een auto.', 'Voor de fietser komt de auto van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de auto in het filmpje eerst?', o: ['Voor de fietser kwam de auto van rechts', 'Auto\'s gaan altijd voor', 'De auto reed harder'], a: 0, u: 'Rechts gaat voor. Voor de fietser kwam de auto van rechts.' },
      { t: 'wn', v: 'Een fietser gaat altijd voor op een auto.', a: false, u: 'Nee. Zonder borden gaat verkeer van rechts voor. Dat kan een auto zijn of een fietser.' },
      { t: 'klik', v: 'Weer een kruispunt zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'o', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'Voor fietser A komt auto B van rechts. Dus B mag eerst.' },
    ],
  },
  'haaientanden': {
    ld: '2V2', les: 'Haaientanden', groep: 'Groep 5 – 6',
    titel: 'Haaientanden', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'wo' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 226 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 214 }],
    intro: ['Kijk goed op de weg', 'Auto A en fietser B komen tegelijk aan. Fietser B komt van links.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Bij haaientanden geef je voorrang.', 'De punten wijzen naar de auto. De auto laat iedereen op de voorrangsweg voorgaan, ook van links.'],
    hint: { soort: 'haaientanden', arm: 'z' },
    zeg: {
      titel: ['Haaientanden.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Fietser B komt van links.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Bij haaientanden geef je voorrang.', 'De punten wijzen naar de auto.', 'De auto laat iedereen op de voorrangsweg voorgaan, ook van links.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'In het filmpje wezen de punten van de haaientanden naar de auto.', a: true, u: 'Ja. Wijzen de punten naar jou? Dan geef je voorrang.' },
      { t: 'in', v: 'Er liggen haaientanden voor de auto. De auto moet voorrang …', a: ['geven', 'verlenen'], getal: false, u: 'Haaientanden betekenen: voorrang geven (verlenen).' },
      { t: 'klik', v: 'Kijk goed naar de haaientanden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ l: 'A', soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#E0322F' }] } }, a: 'B', u: 'B rijdt op de voorrangsweg. A heeft haaientanden en wacht, ook al komt A van rechts.' },
    ],
  },
  'haaientanden-rechts': {
    ld: '2V2', les: 'Haaientanden', groep: 'Groep 5 – 6',
    titel: 'Haaientanden en rechts', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'nz' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 226 }],
    intro: ['Kijk goed op de weg', 'Fietser A en auto B komen tegelijk aan. Auto B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De auto']],
    antwoord: 'De fietser gaat eerst', regel: ['Haaientanden gaan voor rechts.', 'Voor auto B liggen haaientanden. Dan wacht de auto, ook al komt hij van rechts.'],
    hint: { soort: 'haaientanden', arm: 'o' },
    zeg: {
      titel: ['Haaientanden en rechts.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Fietser A en auto B komen tegelijk aan.', 'Auto B komt van rechts.'],
      vraag: VRAAG_AB('de fietser', 'de auto'),
      antwoord: ['De fietser gaat eerst.', 'Voor auto B liggen haaientanden.', 'Dan geldt rechts gaat voor niet. De auto wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Auto B kwam van rechts. Waarom moest auto B toch wachten?', o: ['Voor auto B lagen haaientanden', 'Fietsers gaan altijd voor', 'Auto B reed te hard'], a: 0, u: 'Haaientanden gaan voor de regel rechts gaat voor. Wie haaientanden heeft, laat iedereen voorgaan.' },
      { t: 'wn', v: 'Liggen er haaientanden voor jou? Dan geldt rechts gaat voor niet.', a: true, u: 'Klopt. Met haaientanden laat je iedereen op de voorrangsweg voorgaan, van links en van rechts.' },
      { t: 'volg', v: 'Er liggen haaientanden voor jou. Zet in de goede volgorde.', o: ['Je remt af', 'Je kijkt links en rechts', 'Je laat het verkeer op de voorrangsweg gaan', 'Je rijdt verder als de weg vrij is'], u: 'Eerst afremmen en kijken. Dan laat je het verkeer gaan. Is de weg vrij? Dan rijd je verder.' },
    ],
  },
  'drie-gelijk': {
    ld: '3V1', les: 'Drie weggebruikers', groep: 'Groep 7',
    titel: 'Drie weggebruikers', ondertitel: 'Een kruispunt zonder borden. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }, { l: 'C', soort: 'auto', kleur: '#127F76', van: 'w', naar: 'l', stop: 214 }],
    intro: ['Een kruispunt zonder borden', 'Auto A, fietser B en auto C komen tegelijk aan. Auto C gaat linksaf.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Auto A'], ['B', 'Fietser B'], ['C', 'Auto C']],
    antwoord: 'Fietser B gaat eerst', regel: ['Rechts gaat voor.', 'Rechts van fietser B komt niemand. Daarna auto A. Auto C slaat linksaf en gaat als laatste.'],
    hint: { soort: 'rechts', van: 'B' },
    zeg: {
      titel: ['Drie weggebruikers.', 'Een kruispunt zonder borden. Wie mag als eerste?'],
      kijk: ['Auto A, fietser B en auto C komen tegelijk aan.', 'Auto C gaat linksaf. Er staan geen borden.'],
      vraag: ['Wie mag als eerste?', 'Auto A, fietser B of auto C?', 'Denk even na.'],
      antwoord: ['Fietser B gaat eerst.', 'Rechts van fietser B komt niemand.', 'Daarna rijdt auto A. Auto C gaat als laatste.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'volg', v: 'In welke volgorde rijden ze weg? Zet ze in de goede volgorde.', o: ['Fietser B', 'Auto A', 'Auto C'], beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'o', naar: 'rd', kleur: '#E0322F' }, { l: 'C', soort: 'auto', van: 'w', naar: 'l', kleur: '#127F76' }] } }, u: 'Eerst B, want rechts van B komt niemand. Dan A, want B is weg. C wacht op allebei.' },
      { t: 'wn', v: 'Auto C moest op allebei de anderen wachten.', a: true, u: 'Klopt. Voor C komt A van rechts. En B gaat rechtdoor terwijl C linksaf slaat. Dus C gaat als laatste.' },
      { t: 'klik', v: 'Weer drie weggebruikers zonder borden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'o', naar: 'rd', kleur: '#2F6FB3' }, { l: 'C', soort: 'auto', van: 'z', naar: 'l', kleur: '#127F76' }] } }, a: 'A', u: 'Rechts van fietser A komt niemand, en A gaat rechtdoor. Dus A mag eerst. Daarna B, en dan C.' },
    ],
  },
  'drie-gelijk-2': {
    ld: '3V1', les: 'Drie weggebruikers', groep: 'Groep 7',
    titel: 'Wie is er het laatst?', ondertitel: 'Een kruispunt zonder borden. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'l', stop: 206 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 214 }, { l: 'C', soort: 'fiets', kleur: '#6544B8', van: 'n', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Fietser A, auto B en fietser C komen tegelijk aan. Fietser A gaat linksaf.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Auto B'], ['C', 'Fietser C']],
    antwoord: 'Fietser C gaat eerst', regel: ['Rechts gaat voor.', 'Rechts van fietser C komt niemand. Daarna auto B. Fietser A slaat linksaf en gaat als laatste.'],
    hint: { soort: 'rechts', van: 'C' },
    zeg: {
      titel: ['Wie is er het laatst?', 'Een kruispunt zonder borden. Wie mag als eerste?'],
      kijk: ['Fietser A, auto B en fietser C komen tegelijk aan.', 'Fietser A gaat linksaf. Er staan geen borden.'],
      vraag: ['Wie mag als eerste?', 'Fietser A, auto B of fietser C?', 'Denk even na.'],
      antwoord: ['Fietser C gaat eerst.', 'Rechts van fietser C komt niemand.', 'Daarna rijdt auto B. Fietser A gaat als laatste.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'klik', v: 'Dit is het kruispunt uit het filmpje. Tik op wie als laatste mag rijden.', wat: 'wie als laatste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'z', naar: 'l', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'o', naar: 'rd', kleur: '#2F6FB3' }, { l: 'C', soort: 'fiets', van: 'n', naar: 'rd', kleur: '#6544B8' }] } }, a: 'A', u: 'Voor fietser A komt auto B van rechts. En C gaat rechtdoor terwijl A linksaf slaat. Dus A gaat als laatste.' },
      { t: 'mk', v: 'Waarom mocht fietser C in het filmpje als eerste?', o: ['Rechts van C kwam niemand', 'C kwam van links', 'C was het snelst'], a: 0, u: 'Rechts gaat voor. Rechts van C kwam niemand, dus C hoefde op niemand te wachten.' },
      { t: 'in', v: 'Op hoeveel weggebruikers moest fietser A wachten?', a: ['2', 'twee'], u: 'Eerst ging fietser C, daarna auto B. Fietser A wachtte dus op twee weggebruikers.' },
    ],
  },
};
// Tijdlijn van een filmpje. duur(zin) geeft de lengte van de opname in seconden (0 als er geen is).
// Geeft de tijden van de delen (T), wanneer elke zin begint (stem) en de stop- en hervatpunten voor de app.
function filmTijdlijn(F, duur) {
  const stem = [], d = z => duur(z) || (0.5 + 0.36 * z.split(/\s+/).length);
  const zeg = F.zeg || {};
  const rij = (lijst, t) => { for (const z of (lijst || [])) { stem.push([+t.toFixed(2), z]); t += d(z) + 0.35; } return t - 0.35; };
  const T = {};
  T.titel = Math.max(3.2, rij(zeg.titel, 0.4) + 0.6);
  T.nadert = Math.max(T.titel + 4.4, rij(zeg.kijk, T.titel + 0.4) + 0.3);
  const vraagEind = rij(zeg.vraag, T.nadert + 0.2);
  T.vraag = Math.max(T.nadert + 5.6, vraagEind + 3.0);
  const antwEind = rij(zeg.antwoord, T.vraag + 0.2);
  const n = (F.wie || []).length;
  T.antwoord = T.vraag + 4.6;
  T.rijden = Math.max(antwEind + 0.6, T.antwoord + 0.2 + (n - 1) * 2.4 + 3.0 + 0.3);
  T.eind = Math.max(T.rijden + 3.9, rij(zeg.eind, T.rijden + 0.4) + 1.3);
  for (const k in T) T[k] = +T[k].toFixed(2);
  // app: stop na de vraag, ga na het antwoord verder vlak voor het antwoorddeel, stop voor de eindkaart
  return { T, stem, stop: +(vraagEind + 0.3).toFixed(2), door: +(T.vraag - 0.3).toFixed(2), tot: T.rijden };
}
if (typeof module !== 'undefined') module.exports = { FILMS, filmTijdlijn };
