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
      { t: 'mk', v: 'Waarom mocht de auto in het filmpje eerst?', o: ['Vanuit de fietser gezien kwam de auto van rechts', 'Auto\'s gaan altijd voor', 'De auto reed harder'], a: 0, u: 'Rechts gaat voor. Vanuit de fietser gezien kwam de auto van rechts.' },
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
      { t: 'in', v: 'Er liggen haaientanden voor de auto. De auto moet voorrang …', a: ['geven', 'verlenen', 'geef', 'geeft'], getal: false, u: 'Haaientanden betekenen: voorrang geven (verlenen).' },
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
      { t: 'wn', v: 'Liggen er haaientanden voor jou? Dan geldt rechts gaat voor niet.', a: true, u: 'Klopt. Met haaientanden laat je iedereen op de voorrangsweg voorgaan. Dat geldt voor verkeer van links en van rechts.' },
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
  'verkeerslicht': {
    ld: '2B2', les: 'Verkeerslichten', groep: 'Groep 5 – 6',
    titel: 'Verkeerslichten', ondertitel: 'Kijk goed naar de lichten. Wie mag als eerste?',
    kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' } },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'w', naar: 'rd', stop: 206 }],
    volgorde: ['B', 'A'], // de lichten bepalen het, niet rechts gaat voor
    intro: ['Een kruispunt met lichten', 'Auto A en fietser B komen tegelijk aan. Kijk naar de lichten.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Groen is gaan.', 'De fietser heeft groen. De auto heeft rood en wacht.'],
    hint: { soort: 'licht', arm: 'w' },
    zeg: {
      titel: ['Verkeerslichten.', 'Kijk goed naar de lichten. Wie mag als eerste?'],
      kijk: ['Auto A en fietser B komen tegelijk aan.', 'Kijk naar de lichten.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'De fietser heeft groen licht.', 'De auto heeft rood. Die wacht, ook al komt hij van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Heb je groen licht? Dan hoef je niet meer te kijken.', a: false, u: 'Ook bij groen kijk je goed om je heen. Niet iedereen stopt bij rood.' },
      { t: 'klik', v: 'Kijk naar de lichten. Tik op wie nu mag rijden.', wat: 'wie mag rijden', beeld: { kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' }, wie: [{ l: 'A', soort: 'fiets', van: 'w', naar: 'rd', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'B heeft groen licht. A heeft rood en wacht voor de streep.' },
      { t: 'in', v: 'Het licht springt van groen naar oranje. Welke kleur komt daarna?', a: ['rood'], getal: false, u: 'Na oranje komt rood. Bij oranje stop je, als dat nog veilig kan.' },
    ],
  },
  'licht-rechts': {
    ld: '2B2', les: 'Verkeerslichten', groep: 'Groep 5 – 6',
    titel: 'Licht of rechts?', ondertitel: 'Kijk goed naar de lichten. Wie mag als eerste?',
    kruis: { soort: 'gelijk', lichten: { z: 'groen', n: 'groen', w: 'rood', o: 'rood' } },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206 }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'o', naar: 'rd', stop: 214 }],
    volgorde: ['A', 'B'],
    intro: ['Lichten en rechts', 'Fietser A en auto B komen tegelijk aan. Auto B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De auto']],
    antwoord: 'De fietser gaat eerst', regel: ['Het licht gaat voor.', 'Doen de lichten het? Dan geldt rechts gaat voor niet.'],
    hint: { soort: 'licht', arm: 'z' },
    zeg: {
      titel: ['Licht of rechts?', 'Kijk goed naar de lichten. Wie mag als eerste?'],
      kijk: ['Fietser A en auto B komen tegelijk aan.', 'Auto B komt van rechts.'],
      vraag: VRAAG_AB('de fietser', 'de auto'),
      antwoord: ['De fietser gaat eerst.', 'Het licht gaat voor op rechts.', 'Auto B heeft rood en wacht.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Auto B kwam van rechts. Waarom moest auto B toch wachten?', o: ['Auto B had rood licht', 'Fietsers gaan altijd voor', 'Auto B reed te hard'], a: 0, u: 'Verkeerslichten gaan voor de regel rechts gaat voor.' },
      { t: 'wn', v: 'Doen de verkeerslichten het niet? Dan kijk je naar de borden en de haaientanden.', a: true, u: 'Klopt. Zijn er ook geen borden of haaientanden? Dan gaat verkeer van rechts voor.' },
      { t: 'volg', v: 'Wat gaat voor? Zet ze van belangrijkst naar minst belangrijk.', o: ['Een agent die het verkeer regelt', 'Verkeerslichten', 'Borden en haaientanden', 'Rechts gaat voor'], u: 'Eerst de agent, dan de lichten, dan borden en haaientanden. Is er niets van dat alles? Dan gaat rechts voor.' },
    ],
  },
  'linksaf-hand': {
    ld: '2F2', les: 'Richting aangeven', groep: 'Groep 5 – 6',
    titel: 'Linksaf met je hand uit', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'l', stop: 206, arm: 'l', x: 162 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'n', naar: 'rd', stop: 206 }],
    intro: ['Fietser A gaat linksaf', 'Fietser A steekt de linkerhand uit. Fietser B komt van de andere kant en gaat rechtdoor.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Fietser B']],
    antwoord: 'Fietser B gaat eerst', regel: ['Linksaf? Laat tegemoetkomend verkeer eerst gaan.', 'Steek op tijd je hand uit. Wacht tot de weg vrij is.'],
    hint: { soort: 'arm', van: 'A' },
    zeg: {
      titel: ['Linksaf met je hand uit.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Fietser A wil linksaf en steekt de linkerhand uit.', 'Fietser B komt van de andere kant en gaat rechtdoor.'],
      vraag: VRAAG_AB('fietser A', 'fietser B'),
      antwoord: ['Fietser B gaat eerst.', 'Ga je linksaf? Dan laat je tegemoetkomend verkeer eerst gaan.', 'Fietser A wacht en gaat daarna.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Welke hand steek je uit als je linksaf gaat?', o: ['Je linkerhand', 'Je rechterhand', 'Allebei je handen'], a: 0, u: 'Ga je linksaf? Steek dan je linkerhand uit, op tijd voor de bocht.' },
      { t: 'wn', v: 'Tijdens het afslaan houd je je hand uitgestoken.', a: false, u: 'Pak je stuur weer met twee handen voordat je afslaat. Zo houd je je fiets goed in bedwang.' },
      { t: 'klik', v: 'Weer iemand die linksaf gaat. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'gelijk', wie: [{ l: 'A', soort: 'fiets', van: 'z', naar: 'l', kleur: '#E0322F' }, { l: 'B', soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }] } }, a: 'B', u: 'Fietser A gaat linksaf. Auto B komt van de andere kant en gaat rechtdoor. Dus B mag eerst.' },
    ],
  },
  'rechtsaf-hand': {
    ld: '2F2', les: 'Richting aangeven', groep: 'Groep 5 – 6',
    titel: 'Rechtsaf met je hand uit', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', stop: 206, arm: 'r' }, { l: 'B', soort: 'auto', kleur: '#2F6FB3', van: 'w', naar: 'rd', stop: 214 }],
    intro: ['Fietser A gaat rechtsaf', 'Fietser A steekt de rechterhand uit. Auto B komt van links en gaat rechtdoor.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'Fietser A'], ['B', 'Auto B']],
    antwoord: 'Fietser A gaat eerst', regel: ['Rechts gaat voor.', 'Heb je voorrang? Steek toch je hand uit. Dan weet iedereen wat je doet.'],
    hint: { soort: 'arm', van: 'A' },
    zeg: {
      titel: ['Rechtsaf met je hand uit.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Fietser A wil rechtsaf en steekt de rechterhand uit.', 'Auto B komt van links en gaat rechtdoor.'],
      vraag: VRAAG_AB('fietser A', 'auto B'),
      antwoord: ['Fietser A gaat eerst.', 'Voor auto B komt de fietser van rechts.', 'Toch steekt de fietser de hand uit. Zo weet de auto waar de fietser heen gaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Heb je voorrang? Dan hoef je geen richting aan te geven.', a: false, u: 'Je geeft altijd richting aan, ook als je voorrang hebt. Dan weet iedereen wat je gaat doen.' },
      { t: 'mk', v: 'Waarom steek je je hand uit als je afslaat?', o: ['Zodat anderen weten waar je heen gaat', 'Zodat je altijd voorrang krijgt', 'Zodat je harder mag fietsen'], a: 0, u: 'Met je hand laat je zien waar je heen gaat. Voorrang krijg je er niet door.' },
      { t: 'in', v: 'Je gaat rechtsaf. Welke hand steek je uit? Typ links of rechts.', a: ['rechts', 'rechter', 'rechterhand', 'je rechterhand', 'mijn rechterhand'], getal: false, u: 'Rechtsaf? Dan steek je je rechterhand uit.' },
    ],
  },
  'oversteken': {
    ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4',
    titel: 'Oversteken', ondertitel: 'Kijk goed. Wie gaat als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 262 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['A', 'B'], goed: 'A', // geen zebrapad: het kind wacht tot de weg vrij is
    intro: ['Geen zebrapad', 'Kind B wil oversteken. Auto A komt eraan.'],
    vraag: 'Wie gaat als eerste?', opties: [['A', 'De auto'], ['B', 'Het kind']],
    antwoord: 'De auto gaat eerst', regel: ['Wacht tot de weg vrij is.', 'Kijk links, rechts en weer links. Is de weg vrij? Steek dan recht over.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Oversteken.', 'Kijk goed. Wie gaat als eerste?'],
      kijk: ['Kind B wil oversteken.', 'Hier is geen zebrapad. Auto A komt eraan.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['De auto gaat eerst.', 'Het kind wacht tot de weg vrij is.', 'Kijk links, rechts en weer links. Dan steek je recht over.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Hoe steek je de straat over?', o: ['Recht over, in één keer', 'Schuin over de weg', 'Rennend tussen auto\'s door'], a: 0, u: 'Steek recht over. Dan ben je snel aan de overkant.' },
      { t: 'wn', v: 'Het kind wachtte tot de auto voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Dus wacht je tot de weg vrij is.' },
      { t: 'volg', v: 'Zet in de goede volgorde. Zo kijk je voor je oversteekt.', o: ['Kijk naar links', 'Kijk naar rechts', 'Kijk weer naar links'], u: 'Links, rechts en weer links. Dan weet je zeker: de weg is vrij.' },
    ],
  },
  'zebrapad': {
    ld: '1L3', les: 'Zebrapad', groep: 'Groep 3 – 4',
    titel: 'Het zebrapad', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk', zebra: ['z'] },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 262 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['B', 'A'], goed: 'B', // op het zebrapad laat de auto de voetganger voorgaan
    intro: ['Een zebrapad', 'Auto A komt eraan. Kind B wil oversteken op het zebrapad.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'Het kind']],
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'De auto stopt. Kijk wel goed: stopt de auto echt?'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Het zebrapad.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Auto A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Op het zebrapad gaat de voetganger voor.', 'Kijk wel goed of de auto echt stopt.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Bij het zebrapad moet de auto stoppen.', a: true, u: 'Ja. De auto laat de voetganger voorgaan.' },
      { t: 'mk', v: 'Je wilt oversteken op het zebrapad. Wat doe je eerst?', o: ['Kijken of de auto echt stopt', 'Snel de weg op rennen', 'Je ogen dichtdoen'], a: 0, u: 'Kijk eerst of de auto echt stopt. Pas dan steek je over.' },
      { t: 'volg', v: 'Oversteken op het zebrapad. Zet in de goede volgorde.', o: ['Stop bij de stoeprand', 'Kijk of de auto stopt', 'Steek recht over'], u: 'Eerst stoppen, dan kijken, dan recht oversteken.' },
    ],
  },
  'oversteken-fiets': {
    ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4',
    titel: 'Let op de fietser', ondertitel: 'Kijk goed. Wie gaat als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 258 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['A', 'B'], goed: 'A', // geen zebrapad: het kind wacht tot de fietser voorbij is
    intro: ['Ook een fietser', 'Kind B wil oversteken. Fietser A komt eraan.'],
    vraag: 'Wie gaat als eerste?', opties: [['A', 'De fietser'], ['B', 'Het kind']],
    antwoord: 'De fietser gaat eerst', regel: ['Let ook op fietsers.', 'Een fietser is stil en kan snel zijn. Wacht tot de weg vrij is.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Let op de fietser.', 'Kijk goed. Wie gaat als eerste?'],
      kijk: ['Kind B wil oversteken.', 'Hier is geen zebrapad. Fietser A komt eraan.'],
      vraag: VRAAG_AB('de fietser', 'het kind'),
      antwoord: ['De fietser gaat eerst.', 'Een fietser maakt bijna geen geluid.', 'Kijk dus goed, en wacht tot de weg vrij is.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Het kind wachtte tot de fietser voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Wacht dus tot de weg vrij is. Ook een fietser moet voorbij zijn.' },
      { t: 'mk', v: 'Waarom merk je een fietser laat op?', o: ['Je hoort hem bijna niet', 'Fietsers rijden altijd heel langzaam', 'Fietsers gaan nooit over straat'], a: 0, u: 'Een fietser maakt bijna geen geluid. Daarom kijk je extra goed.' },
      { t: 'mm', v: 'Op wie let je als je oversteekt? Kies alles wat klopt.', o: ['Auto\'s', 'Fietsers', 'Brommers', 'Vogels in de lucht'], a: [0, 1, 2], u: 'Let op auto\'s, fietsers en brommers.' },
    ],
  },
  'zebrapad-vrachtwagen': {
    ld: '1S1', les: 'Zien en gezien worden', groep: 'Groep 3 – 4',
    titel: 'Ziet de chauffeur je?', ondertitel: 'Kijk goed. Wie mag als eerste?',
    kruis: { soort: 'gelijk', zebra: ['z'] },
    wie: [{ l: 'A', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'rd', stop: 296 }, { l: 'B', soort: 'voetganger', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 214, x: 83 }],
    volgorde: ['B', 'A'], goed: 'B', // op het zebrapad laat de vrachtwagen de voetganger voorgaan
    intro: ['Een grote vrachtwagen', 'Vrachtwagen A komt eraan. Kind B wil oversteken op het zebrapad.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De vrachtwagen'], ['B', 'Het kind']],
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'Kijk de chauffeur aan. Loop pas als hij echt stilstaat.'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Ziet de chauffeur je?', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Vrachtwagen A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de vrachtwagen', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Maar een chauffeur zit hoog en ziet een kind niet goed.', 'Kijk hem aan, en loop pas als hij echt stilstaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'De chauffeur van een vrachtwagen zit hoog. Een klein kind ziet hij daardoor slecht.', a: true, u: 'Ja. Naast en voor zijn wagen ziet hij weinig. Blijf daar uit de buurt.' },
      { t: 'mk', v: 'Hoe weet je dat de chauffeur jou ziet?', o: ['Hij kijkt je aan en staat stil', 'Je hoort de motor van zijn wagen', 'Je ziet de vrachtwagen van ver'], a: 0, u: 'Kijk de chauffeur aan. Staat hij echt stil? Dan pas loop je.' },
      { t: 'volg', v: 'Een vrachtwagen bij het zebrapad. Zet in de goede volgorde.', o: ['Stop bij de stoeprand', 'Wacht tot hij stilstaat en je ziet', 'Steek recht over'], u: 'Eerst stop je. Wacht tot hij stilstaat en je ziet. Steek dan recht over.' },
    ],
  },
  'vrachtwagen-rechts': {
    ld: '4S3', les: 'Grote voertuigen', groep: 'Groep 8',
    titel: 'Een vrachtwagen van rechts', ondertitel: 'Kijk goed naar het kruispunt. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206 }, { l: 'B', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'o', naar: 'rd', stop: 234 }],
    intro: ['Een kruispunt zonder borden', 'Fietser A en vrachtwagen B komen tegelijk aan. Er staan geen borden en geen haaientanden.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De fietser'], ['B', 'De vrachtwagen']],
    antwoord: 'De vrachtwagen gaat eerst', regel: ['Rechts gaat voor, ook voor een vrachtwagen.', 'Houd ruim afstand. Een vrachtwagen is lang en heeft veel ruimte nodig.'],
    hint: { soort: 'rechts', van: 'A' },
    zeg: {
      titel: ['Een vrachtwagen van rechts.', 'Kijk goed naar het kruispunt. Wie mag als eerste?'],
      kijk: ['Fietser A en vrachtwagen B komen tegelijk aan.', 'Er staan geen borden en geen haaientanden.'],
      vraag: VRAAG_AB('de fietser', 'de vrachtwagen'),
      antwoord: ['De vrachtwagen gaat eerst.', 'Hij komt van rechts, en rechts gaat voor.', 'Wacht met ruim afstand. Een vrachtwagen is lang.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'In het filmpje kwam de vrachtwagen van rechts, gezien vanuit de fietser.', a: true, u: 'De fietser rijdt naar boven. De vrachtwagen komt van de rechterkant. Rechts gaat voor.' },
      { t: 'mk', v: 'Er komt een vrachtwagen bij het kruispunt. Waarom wacht je ruim achter de stopstreep?', o: ['Hij is lang en draait wijd', 'Hij rijdt altijd heel hard', 'Hij mag over het fietspad'], a: 0, u: 'Een vrachtwagen is lang. In een bocht komt de achterkant dicht langs de stoep.' },
      { t: 'wn', v: 'Een vrachtwagen gaat altijd voor, omdat hij groot is.', a: false, u: 'Groot of klein maakt niet uit. Hier ging hij voor omdat hij van rechts kwam.' },
    ],
  },
  'voorrangsweg-linksaf': {
    ld: '4V1', les: 'Voorrang: alles door elkaar', groep: 'Groep 8',
    titel: 'Linksaf op de voorrangsweg', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'voorrang', hoofd: 'nz' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'l', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }],
    intro: ['Kijk goed op de weg', 'Auto A gaat linksaf. Fietser B komt van rechts.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Haaientanden gaan voor rechts.', 'Voor fietser B liggen haaientanden. Dan wacht hij, ook als de auto linksaf gaat.'],
    hint: { soort: 'haaientanden', arm: 'o' },
    zeg: {
      titel: ['Linksaf op de voorrangsweg.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A gaat linksaf.', 'Fietser B komt van rechts.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Voor fietser B liggen haaientanden.', 'Dan wacht hij, ook als de auto afslaat.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Fietser B kwam van rechts. Waarom moest hij toch wachten?', o: ['Voor hem lagen haaientanden', 'Auto\'s gaan altijd voor', 'De auto was groter'], a: 0, u: 'Haaientanden gaan voor de regel rechts gaat voor. Ook als het verkeer op de voorrangsweg afslaat.' },
      { t: 'wn', v: 'Op de voorrangsweg mag je ook bij het afslaan voorgaan op verkeer van de zijweg.', a: true, u: 'Klopt. Wie op de voorrangsweg rijdt, gaat voor op de zijweg. Rechtdoor of afslaand.' },
      { t: 'in', v: 'Hoe heten de witte driehoeken op de weg die zeggen: voorrang geven?', sub: 'Typ één woord.', a: ['haaientanden', 'haaientand'], getal: false, u: 'Dat zijn haaientanden. Wie ze voor zich heeft, laat het verkeer op de andere weg voorgaan.' },
    ],
  },
  'dode-hoek': {
    ld: '3S1', les: 'De dode hoek', groep: 'Groep 7',
    titel: 'De dode hoek', ondertitel: 'Waar wacht je het veiligst?',
    kruis: { soort: 'gelijk', fietspaden: true },
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'r', stop: 222, schaal: .85, geenLabel: true, halt: .1 }, { l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 286, x: 200 }],
    volgorde: ['V'], goed: 'B', gevaarLabel: { l: 'A', tekst: 'Hij ziet je niet!' }, // de vrachtwagen rijdt een stukje op en stopt vóór de bocht; de fietsers blijven staan (geen truck door een fietser heen)
    intro: ['De vrachtwagen wil rechtsaf', 'Fietser A staat naast de cabine. Fietser B staat achter de vrachtwagen.'],
    vraag: 'Waar wacht je het veiligst?', opties: [['A', 'Naast de cabine'], ['B', 'Achter de vrachtwagen']],
    antwoord: 'Achter de vrachtwagen is het veiligst', regel: ['Blijf uit de dode hoek.', 'Naast de cabine ziet de chauffeur je niet. Wacht achter de vrachtwagen.'],
    hint: { soort: 'dodehoek' },
    zeg: {
      titel: ['De dode hoek.', 'Waar wacht je het veiligst?'],
      kijk: ['De vrachtwagen wil rechtsaf slaan.', 'Fietser A staat naast de cabine. Fietser B staat erachter.'],
      vraag: ['Waar wacht je het veiligst?', 'A: naast de cabine. Of B: achter de vrachtwagen?', 'Denk even na.'],
      antwoord: ['Achter de vrachtwagen is het veiligst.', 'Naast de cabine zit de dode hoek.', 'Daar kan de chauffeur je niet zien.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom is wachten naast de cabine gevaarlijk?', o: ['De chauffeur kan je daar niet zien', 'Daar is het fietspad te smal', 'Daar mag je niet fietsen'], a: 0, u: 'Naast de cabine zit de dode hoek. Slaat de vrachtwagen rechtsaf, dan ziet de chauffeur je niet.' },
      { t: 'wn', v: 'Een vrachtwagen die rechtsaf slaat, kan in de bocht over het fietspad gaan.', a: true, u: 'Een lange vrachtwagen maakt een grote bocht. De achterkant gaat soms over het fietspad.' },
      { t: 'in', v: 'Een vrachtwagen wil rechtsaf. Waar wacht je: voor, naast of achter de vrachtwagen?', a: ['achter', 'erachter', 'achter de vrachtwagen'], getal: false, u: 'Achter de vrachtwagen. Daar ben je uit de dode hoek en uit de bocht.' },
    ],
  },
  'dode-hoek-2': {
    ld: '3S1', les: 'De dode hoek', groep: 'Groep 7',
    titel: 'Zie jij de chauffeur?', ondertitel: 'Welke fietser ziet de chauffeur niet?',
    kruis: { soort: 'gelijk', fietspaden: true },
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#127F76', van: 'z', naar: 'r', stop: 222, schaal: .85, geenLabel: true, halt: .1 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'A', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 286, x: 200 }],
    volgorde: ['V'], goed: 'B', goedIsGevaar: true, gevaarLabel: { l: 'B', tekst: 'Hij ziet je niet!' }, // vrachtwagen stopt vóór de bocht, fietsers blijven staan; B staat in gevaar: rode cirkel
    intro: ['De vrachtwagen wil rechtsaf', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
    vraag: 'Welke fietser ziet de chauffeur niet?', opties: [['A', 'Fietser A'], ['B', 'Fietser B']],
    antwoord: 'Fietser B ziet hij niet', regel: ['B staat in de dode hoek.', 'Zie je de chauffeur niet in zijn spiegel? Dan ziet hij jou ook niet.'],
    hint: { soort: 'dodehoek' },
    zeg: {
      titel: ['Zie jij de chauffeur?', 'Welke fietser ziet de chauffeur niet?'],
      kijk: ['De vrachtwagen wil rechtsaf slaan.', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
      vraag: ['Welke fietser ziet de chauffeur niet?', 'A: achter de vrachtwagen. Of B: naast de cabine?', 'Denk even na.'],
      antwoord: ['Fietser B ziet hij niet.', 'B staat in de dode hoek, naast de cabine.', 'Zie je de chauffeur niet in zijn spiegel? Dan ziet hij jou ook niet.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'klik', v: 'Tik op de fietser die veilig wacht.', wat: 'de fietser die veilig wacht', beeld: { weg: { fietspad: true, dodehoek: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }, { l: 'B', soort: 'fiets', x: 205, baan: 'fietspad' }, { l: 'A', soort: 'fiets', x: 50, baan: 'fietspad' }] } }, a: 'A', u: 'A wacht achter de vrachtwagen. B staat in de dode hoek, naast de cabine.' },
      { t: 'mm', v: 'Wat doe je bij een vrachtwagen die rechtsaf wil? Kies alles wat goed is.', o: ['Achter de vrachtwagen wachten', 'Oogcontact zoeken met de chauffeur', 'Snel nog rechts langs de vrachtwagen rijden', 'Naast de cabine gaan staan'], a: [0, 1], u: 'Wacht erachter en zoek oogcontact. Rijd nooit rechts langs een vrachtwagen die afslaat.' },
      { t: 'wn', v: 'Ook een bus heeft een dode hoek.', a: true, u: 'Bussen, vrachtwagens en grote bestelbussen hebben allemaal een dode hoek.' },
    ],
  },
  'rotonde': {
    ld: '3V2', les: 'De rotonde', groep: 'Groep 7',
    titel: 'De rotonde', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'rotonde' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'r', stop: 262 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', opRotonde: true }],
    intro: ['Een rotonde met haaientanden', 'Auto A wil de rotonde op. Fietser B rijdt al op de rotonde.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Wie op de rotonde rijdt, gaat voor.', 'Voor de rotonde liggen haaientanden. De auto wacht.'],
    hint: { soort: 'haaientanden', arm: 'z', dy: 44 },
    zeg: {
      titel: ['De rotonde.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A wil de rotonde op.', 'Fietser B rijdt al op de rotonde.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De fietser gaat eerst.', 'Voor de rotonde liggen haaientanden.', 'Wie al op de rotonde rijdt, gaat voor.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Liggen er haaientanden bij de rotonde? Dan gaat verkeer op de rotonde voor.', a: true, u: 'Klopt. Wie de rotonde op wil, laat het verkeer op de rotonde eerst gaan.' },
      { t: 'mk', v: 'Hoe rijd je over een rotonde?', o: ['Tegen de klok in', 'Met de klok mee', 'Dat mag je zelf kiezen'], a: 0, u: 'In Nederland rijd je op een rotonde tegen de klok in.' },
      { t: 'klik', v: 'Kijk naar de haaientanden. Tik op wie als eerste mag.', wat: 'wie als eerste mag', beeld: { kruis: { soort: 'rotonde', wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#127F76' }, { l: 'B', soort: 'auto', van: 'z', naar: 'rd', opRotonde: true, kleur: '#2F6FB3' }] } }, a: 'B', u: 'B rijdt al op de rotonde. A heeft haaientanden en wacht.' },
    ],
  },
  'rotonde-zonder': {
    ld: '3V2', les: 'De rotonde', groep: 'Groep 7',
    titel: 'Rotonde zonder haaientanden', ondertitel: 'Kijk goed naar de weg. Wie mag als eerste?',
    kruis: { soort: 'rotonde', haaientanden: false },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'r', stop: 262 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'r', opRotonde: true, hoek: 142 }],
    intro: ['Een rotonde zonder haaientanden', 'Auto A wil de rotonde op. Fietser B rijdt al op de rotonde.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De auto gaat eerst', regel: ['Geen haaientanden? Dan gaat rechts voor.', 'Voor de fietser op de rotonde komt de auto van rechts.'],
    hint: { soort: 'geen' },
    zeg: {
      titel: ['Rotonde zonder haaientanden.', 'Kijk goed naar de weg. Wie mag als eerste?'],
      kijk: ['Auto A wil de rotonde op.', 'Fietser B rijdt al op de rotonde.', 'Er liggen geen haaientanden.'],
      vraag: VRAAG_AB('de auto', 'de fietser'),
      antwoord: ['De auto gaat eerst.', 'Zonder haaientanden geldt rechts gaat voor.', 'Voor de fietser komt de auto van rechts.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'mk', v: 'Waarom mocht de auto in dit filmpje eerst?', o: ['Er lagen geen haaientanden, dus rechts gaat voor', 'Auto\'s gaan altijd voor', 'De auto was het snelst'], a: 0, u: 'Zonder haaientanden is de rotonde een gewoon kruispunt. Vanuit de fietser gezien kwam de auto van rechts.' },
      { t: 'wn', v: 'Op elke rotonde gaat het verkeer op de rotonde voor.', a: false, u: 'Alleen als er haaientanden liggen. Zonder haaientanden gaat verkeer van rechts voor.' },
      { t: 'in', v: 'Liggen er geen haaientanden bij een rotonde? Dan gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Dan is de rotonde een gewoon kruispunt: rechts gaat voor.' },
    ],
  },
};
// ---------- Gevaar zien (grote ronde 22-12): het filmpje stopt vlak voor het gevaar. Wat gebeurt er nu? Wat doe je nu? ----------
// Opname met film/gevaar.html (een straat van bovenaf, tekening uit de app). Elke weggebruiker: x = [begin, stopmoment, eind],
// dy = verschuiving naar boven (-) of beneden (+) op zijn strook; wacht = seconden na de vraag voor hij verder gaat.
const ZEG_EIND = ['Nu jij! Drie vragen over dit filmpje.'];
Object.assign(FILMS, {
  'gevaar-portier': {
    bron: 'zorgplicht: art. 5 WVW 1994 (nagekeken 24-12-2026)', ld: '2F1', les: 'Waar fiets je?', groep: 'Groep 5 – 6', titel: 'Pas op: een portier', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { parkeren: true }, portierY: 132, portierLang: 20, portierDik: 7, gevaarPlek: [236, 122], gevaarOnder: true, wie: [   // grotere deur (kwaliteitscontrole 2-1)
      { soort: 'auto', baan: 'parkeer', x: [150, 150, 150], kleur: '#6544B8' },
      { soort: 'auto', baan: 'parkeer', x: [250, 250, 250], kleur: '#2F6FB3', deurOpen: 'stop' },
      { soort: 'auto', baan: 'parkeer', x: [352, 352, 352], kleur: '#127F76' },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [20, 196, 214, 300, 380], dy: [13, 13, -15, -15, -6], wacht: 1.5 }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Remmen en ruim om de deur heen'], ['B', 'Gewoon doorfietsen langs de deur']],
    intro: ['Je fietst langs geparkeerde auto\'s', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'Remmen en ruim om de deur heen', regel: ['Houd afstand van geparkeerde auto\'s.', 'Gaat er een portier open? Kijk eerst achterom. Komt er iemand aan? Rem dan.'],
    na: [
      { t: 'mk', v: 'Hoe fiets je langs geparkeerde auto\'s?', o: ['Met ruimte ertussen', 'Zo dicht mogelijk erlangs', 'Over de stoep ernaast'], a: 0, u: 'Houd ruimte tussen jou en de auto\'s. De stoep is voor voetgangers.' },
      { t: 'wn', v: 'Wie uitstapt, kijkt altijd eerst naar fietsers.', a: false, u: 'Vaak wel, maar niet altijd. Reken er dus niet op.' },
      { t: 'in', v: 'Een auto staat geparkeerd. Iemand stapt uit. Wat gaat er open?', sub: 'Typ één woord.', a: ['portier', 'het portier', 'deur', 'de deur', 'autodeur', 'portieren'], getal: false, u: 'Het portier: de deur van de auto.' },
    ],
  },
  'gevaar-bal': {
    ld: '1L1', les: 'Stoep en straat', groep: 'Groep 3 – 4', titel: 'Je bal rolt weg', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: {}, gevaarPlek: [200, 96], wie: [
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', x: [70, 176, 176], richting: 'o' },
      { soort: 'bal', baan: 'rechts', x: [186, 204, 212], dy: [30, -2, -8] },
      { soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', x: [520, 320, -80] }] },
    goed: 'B', vraag: 'Wat doe je nu?', opties: [['A', 'De bal pakken'], ['B', 'Op de stoep blijven']],
    intro: ['Je bal rolt de straat op', 'Er komt een auto aan.'],
    antwoord: 'Op de stoep blijven', regel: ['Eerst kijken, dan de bal.', 'Wacht tot de auto weg is.'],
    na: [
      { t: 'in', v: 'Een auto rijdt hard en remt. Wat kan hij niet meteen?', sub: 'Typ één woord.', a: ['stoppen', 'stilstaan', 'stil staan'], getal: false, u: 'Stoppen. Remmen kan wel, meteen stilstaan niet. Een auto rijdt eerst nog een stuk door.' },
      { t: 'mk', v: 'Je bal ligt op straat. Wat doe je eerst?', o: ['Eerst kijken', 'Meteen de straat op', 'Heel hard roepen'], a: 0, u: 'Eerst kijken. Is de straat vrij? Dan pak je de bal.' },
      { t: 'wn', v: 'Ligt je bal ver op straat? Vraag dan een grote mens om hulp.', a: true, u: 'Een grote mens helpt je. Zo blijf jij veilig op de stoep.' },
    ],
  },
  'gevaar-uitrit': {
    bron: 'RVV 1990 art. 54 (nagekeken 24-12-2026)', ld: '3V2', les: 'De uitrit', groep: 'Groep 7', titel: 'Een auto uit de uitrit', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { fietspad: true, zijweg: [{ x: 230, uitrit: true }] }, gevaarPlek: [230, 149], duur: 3.6, wie: [
      { soort: 'auto', baan: 'stoep', richting: 's', kleur: '#2F6FB3', x: [230, 230, 230], dy: [40, 8, -60] },
      { soort: 'fiets', baan: 'fietspad', jij: true, kleur: '#C8651A', x: [10, 150, 390], wacht: 2.2 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt achteruit het fietspad op'], ['B', 'De auto blijft staan tot jij voorbij bent']],
    intro: ['Een auto rijdt achteruit een uitrit uit', 'Jij fietst op het fietspad.'],
    antwoord: 'De auto rijdt achteruit het fietspad op', regel: ['Rem af bij een uitrit.', 'Wie uit een uitrit komt, moet voorrang geven aan jou. Toch ziet een bestuurder die achteruitrijdt je slecht.'],
    na: [
      { t: 'mk', v: 'Wie heeft voorrang: jij op het fietspad of de auto uit de uitrit?', o: ['Jij op het fietspad', 'De auto uit de uitrit', 'Wie het eerst komt'], a: 0, u: 'Wie uit een uitrit komt, geeft voorrang aan iedereen. Jij hebt dus voorrang.' },
      { t: 'wn', v: 'Een bestuurder die achteruitrijdt, ziet fietsers altijd goed.', a: false, u: 'Achteruit zie je veel minder. Een fietser valt dan makkelijk weg.' },
      { t: 'in', v: 'Je hebt voorrang, maar de auto rijdt toch door. Wat doe je?', sub: 'Typ één woord.', a: ['remmen', 'afremmen', 'stoppen', 'wachten', 'rem', 'ik rem', 'ik stop', 'ik wacht'], getal: false, u: 'Remmen. Voorrang krijg je, je neemt hem niet.' },
    ],
  },
  'gevaar-bus': {
    bron: 'RVV 1990 art. 56 (nagekeken 24-12-2026)', ld: '4S2', les: 'Bus, tram en trein', groep: 'Groep 8', titel: 'De bus bij de halte', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { bushalte: 196 }, duur: 3.4, wie: [
      { soort: 'bus', baan: 'rechts', kleur: '#2F6FB3', x: [232, 232, 470], dy: [8, 8, 0], knipper: 'l' },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [10, 140, 390], dy: [8, 8, 8], wacht: 2.4 }] },
    goed: 'B', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De bus blijft nog lang staan'], ['B', 'De bus rijdt weg van de halte']],
    intro: ['Je fietst achter een bus', 'De bus staat bij de halte. Kijk naar het knipperlicht.'],
    antwoord: 'De bus rijdt weg van de halte', regel: ['Laat de bus voorgaan.', 'Binnen de bebouwde kom laat je een lijnbus voorgaan die van de halte wegrijdt.'],
    na: [
      { t: 'mk', v: 'Een lijnbus wil wegrijden van de halte. Wat doe jij?', o: ['Je laat de bus voorgaan', 'Je haalt de bus snel in', 'Je belt en rijdt door'], a: 0, u: 'Binnen de bebouwde kom laat je de bus voorgaan. Wacht even achter de bus.' },
      { t: 'wn', v: 'Achter een stilstaande bus zie je goed wat er voor de bus gebeurt.', a: false, u: 'Een bus is groot. Je ziet niet wat er voor de bus gebeurt.' },
      { t: 'in', v: 'Wat laat de bus zien als hij wil wegrijden?', sub: 'Typ één woord.', a: ['knipperlicht', 'het knipperlicht', 'knipperlichten', 'richtingaanwijzer', 'de richtingaanwijzer', 'knipperen'], getal: false, u: 'Het knipperlicht. Zo zegt de chauffeur: ik ga rijden.' },
    ],
  },
  'gevaar-zebrapad': {
    bron: 'RVV 1990 art. 49 lid 2 (nagekeken 24-12-2026)', ld: '1L3', les: 'Zebrapad', groep: 'Groep 3 – 4', titel: 'Stopt de auto?', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { zebra: 200 }, gevaarPlek: [150, 104], gevaarWeg: 0.45, gevaarWacht: 2, duur: 3.0, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [200, 200, 200], dy: [0, 0, -100], wacht: 2.6 },
      { soort: 'auto', baan: 'rechts', kleur: '#2F6FB3', x: [-160, 120, 520] }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Wachten en kijken'], ['B', 'Meteen oversteken']],
    intro: ['Je wilt oversteken bij het zebrapad', 'Er komt een auto aan.'],
    antwoord: 'Wachten en kijken', regel: ['Een auto moet jou voor laten gaan. Deze doet het niet.', 'Kijk dus of de auto echt stopt.'],
    na: [
      { t: 'wn', v: 'Bij een zebrapad stopt elke auto.', a: false, u: 'Een auto moet jou voor laten gaan. Maar niet elke auto doet het. Kijk dus goed.' },
      { t: 'mk', v: 'De auto stopt niet. Wat doe je?', o: ['Je wacht op de stoep', 'Je rent snel over', 'Je zwaait en loopt'], a: 0, u: 'Je wacht. Pas als het veilig is, steek je over.' },
      { t: 'in', v: 'De auto is weg. Wat doe je eerst?', sub: 'Typ één woord.', a: ['kijken', 'goed kijken', 'kijk', 'opnieuw kijken', 'nog een keer kijken', 'links en rechts kijken'], getal: false, u: 'Eerst nog een keer kijken. Is het veilig? Dan steek je over.' },
    ],
  },
  'gevaar-hond': {
    ld: '4F1', les: 'Je nieuwe schoolroute', groep: 'Groep 8', titel: 'Een losse hond', ondertitel: 'Wat kan er gebeuren?',
    gevaar: { weg: { fietspad: true }, gevaarPlek: [200, 148], gevaarWacht: 2, duur: 3.2, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'voetganger', baan: 'stoep', kleur: '#6544B8', richting: 'w', x: [380, 350, 340] },
      { soort: 'hond', baan: 'stoep', richting: 'w', kleur: '#F2D9A2', x: [340, 236, 200], dy: [4, -8, -22] },   // lichte hond: valt op tegen het rode fietspad
      { soort: 'fiets', baan: 'fietspad', jij: true, kleur: '#C8651A', x: [0, 120, 150] }] },
    goed: 'B', vraag: 'Wat kan er nu gebeuren?', opties: [['A', 'Niets, een hond blijft altijd op de stoep'], ['B', 'De hond rent het fietspad op']],
    intro: ['Je fietst naar school', 'Naast het fietspad loopt een hond zonder lijn.'],
    antwoord: 'De hond rent het fietspad op', regel: ['Zie je een los dier? Rem af.', 'Een hond of een kind kan zomaar de weg op komen.'],
    na: [
      { t: 'mk', v: 'Je ziet een kind met een bal op de stoep. Wat doe je?', o: ['Afremmen en goed opletten', 'Harder fietsen om voorbij te zijn', 'Hard bellen en doorrijden'], a: 0, u: 'Een kind kan zomaar achter de bal aan rennen. Rem af en let goed op.' },
      { t: 'wn', v: 'Een hond zonder lijn blijft altijd bij zijn baasje.', a: false, u: 'Een losse hond kan zomaar wegrennen, ook de weg op.' },
      { t: 'in', v: 'Je ziet gevaar. Waar leg je je vingers alvast op?', sub: 'Typ één woord.', a: ['rem', 'remmen', 'de rem', 'de remmen', 'op de rem', 'op de remmen', 'handrem', 'remhendel', 'remhendels'], getal: false, u: 'Op de remmen. Dan kun je meteen stoppen.' },
    ],
  },
  'gevaar-inhalen': {
    bron: 'RVV 1990 art. 3 en 11 (nagekeken 24-12-2026)', ld: '3F1', les: 'Inhalen', groep: 'Groep 7', titel: 'Inhalen', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: {}, gevaarPlek: [290, 60], gevaarWeg: 0.6, gevaarWacht: 2, duur: 3.2, wie: [   // teken 2 s eerder in beeld (kwaliteitscontrole 2-1)
      { soort: 'fiets', baan: 'rechts', kleur: '#6544B8', x: [150, 236, 244], dy: [8, 8, 8] },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', x: [20, 196, 222, 278, 300], dy: [8, 8, -26, -26, 8], wacht: 2.4 },
      { soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', x: [520, 320, -80] }] },
    goed: 'A', vraag: 'Wat doe je nu?', opties: [['A', 'Wachten tot de auto voorbij is'], ['B', 'Nu meteen inhalen']],
    intro: ['Je wilt een fietser inhalen', 'Er komt een auto van voren.'],
    antwoord: 'Wachten tot de auto voorbij is', regel: ['Haal alleen in als het veilig is.', 'Komt er iets van voren? Is er ruimte? Kijk ook achterom.'],
    na: [
      { t: 'mk', v: 'Wanneer haal je een fietser in?', o: ['Als er genoeg ruimte is', 'Als je haast hebt', 'Als er een auto van voren komt'], a: 0, u: 'Alleen als er ruimte is en er niets van voren of van achteren komt.' },
      { t: 'wn', v: 'Voor je inhaalt, kijk je even achterom.', a: true, u: 'Zo zie je of er iemand achter je zit die al aan het inhalen is.' },
      { t: 'in', v: 'Je hebt de fietser ingehaald. Naar welke kant ga je dan weer?', sub: 'Typ één woord.', a: ['rechts', 'naar rechts', 'rechterkant', 'de rechterkant', 'terug naar rechts'], getal: false, u: 'Naar rechts. Je fietst altijd zo veel mogelijk rechts.' },
    ],
  },
  'gevaar-donker': {
    bron: 'RVV 1990 art. 35 (nagekeken 24-12-2026)', ld: '4F2', les: 'Donker, regen en gladheid', groep: 'Groep 8', titel: 'Fietsen in het donker', ondertitel: 'Waar zit het gevaar?',
    gevaar: { weg: { nacht: true }, gevaarPlek: [230, 58], gevaarOnder: true, gevaarWeg: 0.5, gevaarWacht: 2, duur: 3.2, wie: [   // B rijdt op de rijbaan, niet op de stoep; teken 2 s in beeld voor iedereen rijdt (kwaliteitscontrole 2-1)
      { l: 'B', soort: 'fiets', baan: 'links', richting: 'w', kleur: '#4A5262', x: [430, 230, 60], dy: [-5, -5, -5] },
      { l: 'A', soort: 'auto', baan: 'links', richting: 'w', kleur: '#2F6FB3', licht: true, x: [560, 316, -80], dy: [8, 8, 8], wacht: 0.4 },
      { soort: 'fiets', baan: 'rechts', jij: true, kleur: '#C8651A', licht: true, x: [20, 120, 290], dy: [8, 8, 8] }] },
    goed: 'B', vraag: 'Waar zit het gevaar?', opties: [['A', 'Auto A met licht'], ['B', 'Fietser B zonder licht']],
    intro: ['Het is donker. Jij fietst met licht', 'Van voren komen een fietser en een auto.'],
    antwoord: 'Fietser B zonder licht', regel: ['Zet in het donker altijd je licht aan.', 'Een fietser zonder licht zie je pas heel laat.'],
    na: [
      { t: 'mk', v: 'Waarom zie je een fietser zonder licht in het donker zo laat?', o: ['Hij valt weg in het donker', 'Hij fietst altijd te hard', 'Hij fietst op de stoep'], a: 0, u: 'Zonder licht valt een fietser weg tegen de donkere weg. Je ziet hem pas als hij dichtbij is.' },
      { t: 'wn', v: 'Met lichte of reflecterende kleren word je in het donker beter gezien.', a: true, u: 'Licht en reflecterend valt op in het licht van een auto.' },
      { t: 'in', v: 'Welke kleur heeft het achterlicht van een fiets?', sub: 'Typ één woord.', a: ['rood', 'rode', 'rood licht'], getal: false, u: 'Rood. Zo zien anderen je van achteren.' },
    ],
  },
  'gevaar-uitstappen': {
    ld: '1S2', les: 'Meerijden in de auto en de bus', groep: 'Groep 3 – 4', titel: 'Uit de bus', ondertitel: 'Wat doe je nu?',
    gevaar: { weg: { bushalte: 300 }, gevaarPlek: [306, 66], gevaarWeg: 0.6, duur: 3.0, wie: [
      { soort: 'bus', baan: 'rechts', kleur: '#2F6FB3', x: [236, 236, 236, 520], dy: [8, 8, 8, 8], wacht: 1.4 },
      { soort: 'auto', baan: 'rechts', kleur: '#6544B8', x: [-140, 100, 180, 330, 560], dy: [8, 8, -36, -36, 8] },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [250, 304, 304], dy: [0, 0, -150], wacht: 3.6 }] },
    goed: 'B', vraag: 'Wat doe je nu?', opties: [['A', 'Voor de bus langs oversteken'], ['B', 'Wachten tot de bus weg is']],
    intro: ['Je stapt uit de bus', 'Je wilt de straat oversteken.'],
    antwoord: 'Wachten tot de bus weg is', regel: ['Steek nooit voor of achter een bus over.', 'Wacht tot de bus weg is. Dan zie je de hele straat.'],
    na: [
      { t: 'wn', v: 'Naast een bus zie je de auto\'s goed.', a: false, u: 'Nee. De bus staat in de weg. Je ziet de auto niet.' },
      { t: 'mk', v: 'Waar wacht je tot de bus weg is?', o: ['Op de stoep', 'Voor de bus', 'Op de straat'], a: 0, u: 'Op de stoep. Daar ben je veilig.' },
      { t: 'in', v: 'Waar steek je het veiligst over?', sub: 'Typ één woord.', a: ['zebrapad', 'het zebrapad', 'bij het zebrapad', 'een zebrapad', 'oversteekplaats', 'zebra', 'zebra pad', 'stoplicht', 'verkeerslicht', 'voetgangerslicht', 'bij het stoplicht', 'bij het verkeerslicht'], getal: false, u: 'Bij een zebrapad of een stoplicht. Daar moeten auto\'s voor je stoppen.' },
    ],
  },
  'gevaar-telefoon': {
    bron: 'RVV 1990 art. 15 lid 1 en art. 61a (nagekeken 24-12-2026)', ld: '4S1', les: 'Afleiding onderweg', groep: 'Groep 8', titel: 'Telefoon op de fiets', ondertitel: 'Wie is in gevaar?',
    gevaar: { weg: { fietspad: true, zijweg: [{ x: 260 }] }, gevaarPlek: [260, 149], duur: 3.2, wie: [
      { soort: 'auto', baan: 'stoep', richting: 'n', kleur: '#2F6FB3', x: [260, 260, 260], dy: [52, 22, -8], knipper: 'l' },
      { l: 'A', soort: 'fiets', baan: 'fietspad', kleur: '#6544B8', telefoon: true, x: [60, 206, 232] },
      { l: 'B', soort: 'fiets', baan: 'fietspad', kleur: '#127F76', x: [0, 120, 190] }] },
    goed: 'A', vraag: 'Wie is in gevaar?', opties: [['A', 'Fietser A met telefoon'], ['B', 'Fietser B zonder telefoon']],
    intro: ['Twee fietsers rijden naar een zijweg', 'Uit de zijweg komt een auto.'],
    antwoord: 'Fietser A met telefoon', regel: ['De auto komt van rechts. Hij mag eerst.', 'A kijkt op zijn scherm en ziet hem te laat. Telefoon weg op de fiets.'],
    na: [
      { t: 'wn', v: 'Op de fiets mag je je telefoon vasthouden als je muziek luistert.', a: false, u: 'Een telefoon vasthouden op de fiets is verboden. Ook voor muziek.' },
      { t: 'mk', v: 'Je krijgt een bericht terwijl je fietst. Wat doe je?', o: ['Je stopt eerst op een veilige plek', 'Je leest het snel onder het fietsen', 'Je typt met één hand terug'], a: 0, u: 'Eerst stoppen op een veilige plek. Pas dan pak je je telefoon.' },
      { t: 'in', v: 'Waar kijkt een fietser met telefoon vaak naar in plaats van naar de weg?', sub: 'Typ één woord.', a: ['scherm', 'het scherm', 'telefoon', 'zijn telefoon', 'de telefoon', 'mobiel'], getal: false, u: 'Naar het scherm. Dan zie je gevaar te laat.' },
    ],
  },
  // ---------- Voorspellen voor groep 3-4 (advies 16, 25-12): het filmpje stopt en vraagt "Wat gebeurt er nu?". Het kind voorspelt
  // uit wat het ziet (de auto rijdt al achteruit, het knipperlicht, de geparkeerde auto's). proef: 'voorspel' = eerst bij de
  // helft van de leerdoelen van elk kind (meting in motor.js).
  'gevaar-achteruit': {
    proef: 'voorspel', ld: '1L1', les: 'Stoep en straat', groep: 'Groep 3 – 4', titel: 'Een auto rijdt achteruit', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { zijweg: [{ x: 236, uitrit: true }] }, gevaarPlek: [236, 136], duur: 3.4, wie: [
      { soort: 'auto', baan: 'stoep', richting: 's', kleur: '#2F6FB3', x: [236, 236, 236], dy: [44, 30, -54] },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'o', x: [70, 178, 178, 330], wacht: 2.2 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt over de stoep'], ['B', 'De auto blijft stilstaan']],
    intro: ['Je loopt op de stoep', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'De auto rijdt over de stoep', regel: ['Blijf staan bij een uitrit.', 'De bestuurder ziet jou slecht. Wacht tot de auto weg is.'],
    na: [
      { t: 'wn', v: 'Achteruit ziet een bestuurder kinderen goed.', a: false, u: 'Nee. Achteruit zie je weinig. En een kind is klein.' },
      { t: 'mk', v: 'De auto rijdt achteruit. Wat doe jij?', o: ['Ik blijf staan', 'Ik loop er snel langs', 'Ik ren achter de auto'], a: 0, u: 'Blijf staan. Loop pas als de auto weg is.' },
      { t: 'in', v: 'Wat doe je altijd bij een uitrit?', sub: 'Typ één woord.', a: ['kijken', 'goed kijken', 'opletten', 'uitkijken', 'oppassen', 'kijk', 'ik kijk', 'stoppen', 'stop', 'blijven staan', 'blijf staan', 'staan', 'stilstaan', 'stil staan', 'wachten', 'wacht'], getal: false, u: 'Kijken en blijven staan. Komt er een auto? Dan wacht je.' },
    ],
  },
  'gevaar-knipper': {
    proef: 'voorspel', ld: '1L2', les: 'Oversteken', groep: 'Groep 3 – 4', titel: 'De auto knippert', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { zijweg: [{ x: 250 }] }, gevaarPlek: [250, 132], duur: 3.4, wie: [
      { soort: 'auto', baan: 'rechts', richting: 'o', richtingNa: 's', draai: 0.5, kleur: '#2F6FB3', x: [-120, 150, 250, 250], dy: [0, 0, 0, 96], knipper: 'r' },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'o', x: [80, 206, 206, 330], wacht: 2.4 }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt jouw straat in'], ['B', 'De auto rijdt rechtdoor']],
    intro: ['Je wilt een straat oversteken', 'Kijk goed naar de blauwe auto.'],
    antwoord: 'De auto rijdt jouw straat in', regel: ['Het knipperlicht zegt: ik ga afslaan.', 'Wacht tot de auto de straat in is.'],
    na: [
      { t: 'mk', v: 'Wat zegt het knipperlicht van een auto?', o: ['Ik ga afslaan', 'Ik ga stoppen', 'Ik ga harder rijden'], a: 0, u: 'Het knipperlicht zegt: ik ga die kant op.' },
      { t: 'wn', v: 'Een auto met knipperlicht rijdt altijd rechtdoor.', a: false, u: 'Nee. Met knipperlicht gaat de auto afslaan.' },
      { t: 'in', v: 'De auto knippert naar jouw straat. Wat doe je?', sub: 'Typ één woord.', a: ['wachten', 'ik wacht', 'wacht', 'stoppen', 'blijven staan', 'stilstaan', 'stil staan'], getal: false, u: 'Wachten. Steek pas over als de auto weg is.' },
    ],
  },
  'gevaar-geparkeerd': {
    proef: 'voorspel', ld: '1S1', les: 'Zien en gezien worden', groep: 'Groep 3 – 4', titel: 'Tussen geparkeerde auto\'s', ondertitel: 'Wat gebeurt er nu?',
    gevaar: { weg: { parkeren: true }, gevaarPlek: [200, 106], duur: 3.2, wie: [
      { soort: 'auto', baan: 'parkeer', x: [148, 148, 148], kleur: '#6544B8' },
      { soort: 'auto', baan: 'parkeer', x: [252, 252, 252], kleur: '#127F76' },
      { soort: 'voetganger', baan: 'stoep', jij: true, kleur: '#C8651A', richting: 'n', x: [200, 200, 200], dy: [0, -26, -26], wacht: 3.4 },
      { soort: 'auto', baan: 'rechts', richting: 'o', kleur: '#2F6FB3', x: [-150, 96, 520] }] },
    goed: 'A', vraag: 'Wat gebeurt er nu?', opties: [['A', 'De auto rijdt gewoon door'], ['B', 'De auto stopt voor jou']],
    intro: ['Je wilt oversteken', 'Je staat tussen geparkeerde auto\'s.'],
    antwoord: 'De auto rijdt gewoon door', regel: ['Hier ziet de bestuurder jou niet.', 'Zoek een plek waar je goed kunt kijken.'],
    na: [
      { t: 'wn', v: 'Tussen geparkeerde auto\'s steek je goed over.', a: false, u: 'Nee. Daar zie jij de auto\'s niet. En zij zien jou niet.' },
      { t: 'mk', v: 'Waar steek je het best over?', o: ['Waar je ver kunt kijken', 'Tussen twee auto\'s', 'Vlak achter een bus'], a: 0, u: 'Kies een plek waar je ver kunt kijken.' },
      { t: 'in', v: 'De auto ziet jou niet. Wat doe je?', sub: 'Typ één woord.', a: ['wachten', 'ik wacht', 'wacht', 'stoppen', 'blijven staan', 'stilstaan', 'stil staan', 'teruglopen', 'terug'], getal: false, u: 'Wachten. Loop dan naar een plek met zicht.' },
    ],
  },
});
// Gevaarclips: de stem leest letterlijk voor wat er op het scherm staat (norm A8, keuring 16 V1).
for (const F of Object.values(FILMS)) if (F.gevaar) {
  const zin = t => /[.!?]$/.test(t) ? t : t + '.';
  F.zeg = { titel: [zin(F.titel), F.ondertitel], kijk: F.intro.map(zin), vraag: [F.vraag, F.opties.map(([l, t]) => l + ': ' + t.charAt(0).toLowerCase() + t.slice(1) + '.').join(' Of '), 'Denk even na.'],
    antwoord: [zin(F.antwoord), ...F.regel], eind: ZEG_EIND };
}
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
  const n = (F.volgorde || F.wie || []).length;
  T.antwoord = T.vraag + 4.6;
  T.rijden = Math.max(antwEind + 0.6, T.antwoord + 0.2 + (n - 1) * (F.wegTussen || 2.4) + 3.0 + 0.3);
  if (F.gevaar) { const w = Math.max(0, ...F.gevaar.wie.map(x => x.wacht || 0)); T.rijden = Math.max(antwEind + 0.6, T.vraag + 0.4 + w + (F.gevaar.gevaarWacht || 0) + (F.gevaar.duur || 3.2) + 0.8); }   // gevaar zien: wacht tot iedereen klaar is
  T.eind = Math.max(T.rijden + 3.9, rij(zeg.eind, T.rijden + 0.4) + 1.3);
  for (const k in T) T[k] = +T[k].toFixed(2);
  // app: stop na de vraag, ga na het antwoord verder vlak voor het antwoorddeel, stop voor de eindkaart
  return { T, stem, stop: +(vraagEind + 0.3).toFixed(2), door: +(T.vraag - 0.3).toFixed(2), tot: T.rijden };
}
if (typeof module !== 'undefined') module.exports = { FILMS, filmTijdlijn };
