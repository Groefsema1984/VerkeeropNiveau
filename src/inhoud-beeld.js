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
  '4S3-d': { weg: { bushalte: 200, bebouwd: true, wie: [{ soort: 'fiets', x: 90, baan: 'rechts', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4S2-y3': { weg: { bushalte: 160, wie: [{ soort: 'voetganger', x: 105, baan: 'stoep', richting: 'n', jij: true, kleur: JIJ }, { soort: 'bus', x: 165, baan: 'rechts', kleur: '#2F6FB3' }, { soort: 'auto', x: 330, baan: 'links', richting: 'w', kleur: '#6544B8' }] } },
  '4S2-d': { weg: { bushalte: 200, wie: [{ soort: 'voetganger', x: 150, baan: 'stoep-boven', richting: 'o', jij: true, kleur: JIJ }, { soort: 'bus', x: 205, baan: 'rechts', kleur: '#2F6FB3' }] } },
  '4V1-z1': { bord: 'voorrang-geven' },
  '4V1-x1': { bord: 'voorrangsweg' },
  '4V1-z2': { kruis: { soort: 'gelijk', wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4V1-z4': { agent: { houding: 'armen-uit', zicht: 'voor' } },
  '4F1-y1': { kruis: { soort: 'rotonde', fietspaden: true, wie: [{ soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  '4F1-d': { kruis: { soort: 'gelijk', wie: [{ soort: 'auto', van: 'n', naar: 'rd', kleur: '#2F6FB3' }, { soort: 'auto', van: 'o', naar: 'l', kleur: '#6544B8' }, { soort: 'auto', van: 'w', naar: 'rd', kleur: '#127F76' }, { soort: 'fiets', van: 'z', naar: 'rd', jij: true, kleur: JIJ }] } },
  // klas 1 en 2 (niveau 5)
  '5B1-a': { bord: 'bebouwde-kom' },
  '5B1-x1': { bord: 'bebouwde-kom' },
  '5B1-d': { bord: 'einde-bebouwde-kom' },
  '5B1-x2': { bord: 'einde-bebouwde-kom' },
  '5B1-e': { bord: 'einde-erf' },
};
