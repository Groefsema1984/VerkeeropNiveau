/* ===== Meer beeld in groep 8 en klas 1-2 (grote ronde 22-12, punt "te weinig beeld vergeleken met het examen") · © 2026 Op Niveau =====
   Een tekening bij vragen die nu alleen tekst hebben. Alleen bij vragen waar de tekening de situatie laat zien
   en het antwoord niet verklapt. Borden zijn altijd officiële RVV-borden (src/rvv.js). */
const JIJ = '#C8651A';
const BIJBEELD = {
  // groep 8 (niveau 4)
  '4S3-a': { kruis: { soort: 'gelijk', fietspaden: true, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#2F6FB3' }, { soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4S3-f': { kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' }, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#2F6FB3' }] } },
  '4S3-y3': { kruis: { soort: 'gelijk', fietspaden: true, wie: [{ soort: 'vrachtwagen', van: 'z', naar: 'r', kleur: '#127F76' }] } },
  '4S3-c': { weg: { bushalte: 200, wie: [{ soort: 'fiets', x: 50, baan: 'rechts', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }, { soort: 'voetganger', x: 262, baan: 'stoep', richting: 'n' }] } },
  '4S3-d': { weg: { bushalte: 200, wie: [{ soort: 'fiets', x: 90, baan: 'rechts', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4S2-y3': { weg: { bushalte: 160, wie: [{ soort: 'voetganger', x: 105, baan: 'stoep', richting: 'n', jij: true, kleur: JIJ }, { soort: 'bus', x: 165, baan: 'rechts', kleur: '#2F6FB3' }, { soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#6544B8' }] } },
  '4S2-d': { weg: { bushalte: 200, wie: [{ soort: 'voetganger', x: 150, baan: 'stoep-boven', richting: 'o', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4V1-z1': { kruis: { soort: 'voorrang', hoofd: 'nz', wie: [{ soort: 'auto', van: 'w', naar: 'rd', kleur: '#2F6FB3' }] } },
  '4V1-x1': { bord: 'voorrangsweg' },
  '4V1-z2': { kruis: { soort: 'gelijk', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4V1-z4': { agent: { houding: 'arm-omhoog', zicht: 'voor' } },
  '4F1-y1': { kruis: { soort: 'rotonde', fietspaden: true, wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4F1-d': { kruis: { soort: 'gelijk', wie: [{ soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }, { soort: 'auto', van: 'o', naar: 'l', kleur: '#6544B8' }, { soort: 'auto', van: 'w', naar: 'rd', kleur: '#127F76' }, { soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  // klas 1 en 2 (niveau 5)
  '5B1-a': { bord: 'bebouwde-kom' },
  '5B1-x1': { bord: 'bebouwde-kom' },
  '5B1-d': { bord: 'einde-bebouwde-kom' },
  '5B1-x2': { bord: 'einde-bebouwde-kom' },
  '5B1-e': { bord: 'einde-erf' },
};

// Korte beschrijving per plaatje bij "kies het goede plaatje", voor de schermlezer (keuring 22-12: keuzes moeten te onderscheiden zijn).
const PL_ALT = {
  '1L1-y1': ['Jij loopt op de stoep.', 'Jij loopt op de straat, er komt een auto aan.'],
  '1L1-g8': ['Jij loopt achter je vriendje op de stoep.', 'Je vriendje loopt op de stoep, jij loopt ernaast op de straat.'],
  '1L2-x2': ['Jij wacht op de stoep bij het zebrapad.', 'Jij staat tussen twee geparkeerde auto\'s.'],
  '1L3-g1': ['Een straat met witte strepen over de weg.', 'Een straat zonder strepen.', 'Een straat met een geparkeerde auto.'],
  '1L3-g4': ['Jij wacht op de stoep bij het zebrapad.', 'Jij staat al op de straat bij het zebrapad.'],
  '1S2-y1': ['De deur van de auto gaat open aan de kant van de stoep.', 'De deur van de auto gaat open aan de kant van de straat.'],
  '1S2-g2': ['Jij wacht op de stoep bij de bushalte.', 'Jij loopt voor de bus langs de straat op.'],
  '2F1-x1': ['Twee fietsers naast elkaar, de derde fietst erachter.', 'Drie fietsers naast elkaar.'],
  '2V2-x1': ['De auto komt van de zijweg bij de haaientanden.', 'De auto rijdt rechtdoor op de voorrangsweg.'],
  '3F1-x1': ['Jij haalt de fietser links in.', 'Jij haalt de fietser rechts in.'],
  '6M1-z1': ['Jij rijdt met je brommer op het fiets- en bromfietspad.', 'Jij rijdt met je brommer op de rijbaan.'],
  '6B1-x1': ['Jij rijdt achter de vrachtwagen.', 'Jij haalt de vrachtwagen in over de doorgetrokken streep.'],
};
