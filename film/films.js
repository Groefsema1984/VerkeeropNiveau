/* ===== Verkeersfilmpjes: één beschrijving per filmpje =====
   kruis: het kruispunt zonder weggebruikers (zie kruispuntSvg)
   wie: weggebruikers met letter, soort, kleur, van (z/o/n/w), naar (rd), stop (waar ze wachten, eigen assenstelsel)
   goed: wie eerst mag; volgorde: wie daarna wegrijdt; hint: wat oplicht bij het antwoord
   Het antwoord wordt nagerekend met voorrangVolgorde (zie tests). */
const FILMS = {
  'rechts-gaat-voor': {
    ld: '2V1', les: 'Rechts gaat voor', groep: 'Groep 5 – 6',
    titel: 'Rechts gaat voor', ondertitel: 'Kijk goed naar het filmpje. Wie mag als eerste?',
    kruis: { soort: 'gelijk' },
    wie: [{ l: 'A', soort: 'auto', kleur: '#2F6FB3', van: 'z', naar: 'rd', stop: 214 }, { l: 'B', soort: 'fiets', kleur: '#E0322F', van: 'o', naar: 'rd', stop: 206 }],
    intro: ['Een kruispunt zonder borden', 'Auto A en fietser B komen tegelijk aan. Er staan geen borden, geen haaientanden en geen verkeerslichten.'],
    vraag: 'Wie mag als eerste?', opties: [['A', 'De auto'], ['B', 'De fietser']],
    antwoord: 'De fietser gaat eerst', regel: ['Rechts gaat voor.', 'Op een kruispunt zonder borden of haaientanden mag verkeer van rechts eerst. Ook een fietser.'],
    hint: { soort: 'rechts', van: 'A' },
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
    // stem (Aoede): [seconde, zin]; tijden: wanneer elk deel van het filmpje eindigt
    tijden: { titel: 6.8, nadert: 13.4, vraag: 25.0, antwoord: 30.0, rijden: 36.6, eind: 42.0 },
    stem: [[0.4, 'Haaientanden.'], [1.8, 'Kijk goed naar de weg. Wie mag als eerste?'], [7.2, 'Auto A en fietser B komen tegelijk aan.'], [10.8, 'Fietser B komt van links.'],
      [13.6, 'Wie mag als eerste?'], [15.9, 'A: de auto. Of B: de fietser?'], [20.7, 'Denk even na.'],
      [25.2, 'De fietser gaat eerst.'], [27.2, 'Bij haaientanden geef je voorrang.'], [29.8, 'De punten wijzen naar de auto.'], [32.1, 'De auto laat iedereen op de voorrangsweg voorgaan, ook van links.'],
      [37.0, 'Nu jij! Drie vragen over dit filmpje.']],
  },
};
