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
      { t: 'wn', v: 'Doen de verkeerslichten het niet? Dan kijk je naar de borden en de haaientanden.', a: true, u: 'Klopt. Zijn er ook geen borden of haaientanden, dan gaat verkeer van rechts voor.' },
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
      { t: 'mk', v: 'Hoe steek je de straat over?', o: ['Recht over, in één keer', 'Schuin over de weg', 'Rennend tussen auto\'s door'], a: 0, u: 'Steek recht over. Dan ben je zo snel mogelijk aan de overkant.' },
      { t: 'wn', v: 'In het filmpje wachtte het kind tot de auto voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Dus wacht je tot de weg vrij is.' },
      { t: 'volg', v: 'Zet in de goede volgorde: zo kijk je voor je oversteekt.', o: ['Kijk naar links', 'Kijk naar rechts', 'Kijk weer naar links'], u: 'Links, rechts en weer links. Dan weet je zeker dat de weg vrij is.' },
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
    antwoord: 'Het kind gaat eerst', regel: ['Op het zebrapad gaat de voetganger voor.', 'De auto stopt. Maar kijk wel goed of de auto echt stopt.'],
    hint: { soort: 'zebra', arm: 'z' },
    zeg: {
      titel: ['Het zebrapad.', 'Kijk goed. Wie mag als eerste?'],
      kijk: ['Auto A komt eraan.', 'Kind B wil oversteken op het zebrapad.'],
      vraag: VRAAG_AB('de auto', 'het kind'),
      antwoord: ['Het kind gaat eerst.', 'Op het zebrapad gaat de voetganger voor.', 'Kijk wel goed of de auto echt stopt.'],
      eind: ['Nu jij! Drie vragen over dit filmpje.'],
    },
    na: [
      { t: 'wn', v: 'Op het zebrapad moet de auto stoppen voor wie oversteekt.', a: true, u: 'Ja. Op het zebrapad laat de auto de voetganger voorgaan.' },
      { t: 'mk', v: 'Je wilt oversteken op het zebrapad. Wat doe je eerst?', o: ['Kijken of de auto echt stopt', 'Snel de weg op rennen', 'Je ogen dichtdoen'], a: 0, u: 'Kijk eerst of de auto echt stopt. Pas dan steek je over.' },
      { t: 'volg', v: 'Zet in de goede volgorde: oversteken op het zebrapad.', o: ['Stop bij de stoeprand', 'Kijk of de auto stopt', 'Steek recht over'], u: 'Eerst stoppen, dan kijken, dan recht oversteken.' },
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
      { t: 'wn', v: 'In het filmpje wachtte het kind tot de fietser voorbij was.', a: true, u: 'Ja. Er was geen zebrapad. Dus wacht je tot de weg vrij is, ook voor een fietser.' },
      { t: 'mk', v: 'Waarom zie je een fietser soms te laat?', o: ['Je hoort hem bijna niet', 'Fietsers rijden altijd heel langzaam', 'Fietsers gaan nooit over straat'], a: 0, u: 'Een fietser maakt bijna geen geluid. Daarom kijk je extra goed.' },
      { t: 'mm', v: 'Op wie let je als je oversteekt? Kies alles wat klopt.', o: ['Auto\'s', 'Fietsers', 'Brommers', 'Vogels in de lucht'], a: [0, 1, 2], u: 'Let op alles wat over de weg rijdt: auto\'s, fietsers en brommers.' },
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
      { t: 'wn', v: 'De chauffeur van een vrachtwagen zit hoog. Een klein kind ziet hij daardoor slecht.', a: true, u: 'Ja. Vlak voor en naast de vrachtwagen ziet hij bijna niets. Blijf daar uit de buurt.' },
      { t: 'mk', v: 'Hoe weet je dat de chauffeur jou ziet?', o: ['Hij kijkt je aan en staat stil', 'Je hoort de motor van zijn wagen', 'Je ziet de vrachtwagen van ver'], a: 0, u: 'Kijk de chauffeur aan. Staat hij echt stil? Dan pas loop je.' },
      { t: 'volg', v: 'Zet in de goede volgorde: een vrachtwagen bij het zebrapad.', o: ['Stop bij de stoeprand', 'Kijk de chauffeur aan', 'Wacht tot de vrachtwagen stilstaat', 'Steek recht over'], u: 'Eerst stoppen en de chauffeur aankijken. Staat hij stil? Steek dan recht over.' },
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
      { t: 'mk', v: 'Waarom wacht je met ruim afstand achter de stopstreep van een kruispunt als er een vrachtwagen komt?', o: ['Hij is lang en draait wijd', 'Hij rijdt altijd heel hard', 'Hij mag over het fietspad'], a: 0, u: 'Een vrachtwagen is lang. In een bocht komt de achterkant dicht langs de stoep.' },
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
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#B73A3A', van: 'z', naar: 'r', stop: 234, geenLabel: true }, { l: 'A', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'B', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 272, x: 200 }],
    volgorde: ['A', 'B', 'V'], goed: 'B', // fietsers rechtdoor gaan voor; de vrachtwagen slaat daarna af
    intro: ['De vrachtwagen slaat rechtsaf', 'Fietser A staat naast de cabine. Fietser B staat achter de vrachtwagen.'],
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
    wie: [{ l: 'V', soort: 'vrachtwagen', kleur: '#127F76', van: 'z', naar: 'r', stop: 234, geenLabel: true }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'z', naar: 'rd', stop: 206, x: 200 }, { l: 'A', soort: 'fiets', kleur: '#6544B8', van: 'z', naar: 'rd', stop: 272, x: 200 }],
    volgorde: ['B', 'A', 'V'], goed: 'B',
    intro: ['De vrachtwagen slaat rechtsaf', 'Fietser A wacht erachter. Fietser B staat naast de cabine.'],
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
      { t: 'mk', v: 'Waarom mocht de auto in dit filmpje eerst?', o: ['Er lagen geen haaientanden, dus rechts gaat voor', 'Auto\'s gaan altijd voor', 'De auto was het snelst'], a: 0, u: 'Zonder haaientanden is de rotonde een gewoon kruispunt. Voor de fietser kwam de auto van rechts.' },
      { t: 'wn', v: 'Op elke rotonde gaat het verkeer op de rotonde voor.', a: false, u: 'Alleen als er haaientanden liggen. Zonder haaientanden gaat verkeer van rechts voor.' },
      { t: 'in', v: 'Liggen er geen haaientanden bij een rotonde? Dan gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Dan is de rotonde een gewoon kruispunt: rechts gaat voor.' },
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
