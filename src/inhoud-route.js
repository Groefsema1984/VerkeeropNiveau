/* ===== Route slepen: sleep het poppetje naar de goede plek (Sander 25-12, voorstel I1 in 09-verkeer.md, literatuur thread 16) =====
   Gesimuleerd oefenen met directe uitleg: het kind kiest zelf waar het gaat staan of rijdt, en ziet daarna de goede
   route in groen. Plekken staan in de tekening (kruispunt 300 x 300, weg 400 x 220; bij een weg mag een plek op een baan
   liggen: { x, baan, dy }). De nummers staan niet in de goede volgorde, zodat ze niets verklappen.
   Zelfde opbouw als VARIA (zie inhoud-varia.js), vraagsoort 'route' (zie route.js). */
const ROUTE = {
  '1L2': [
    { k: 'r1', t: 'route', jij: 'voetganger', v: 'Je wilt oversteken. Sleep het poppetje naar de beste plek. Sleep het daarna naar de overkant.',
      beeld: { weg: { parkeren: true, zebra: 310, wie: [{ soort: 'auto', x: 40, baan: 'parkeer', richting: 'o', kleur: '#2F6FB3' }, { soort: 'auto', x: 95, baan: 'parkeer', richting: 'o', kleur: '#6544B8' }, { soort: 'auto', x: 185, baan: 'parkeer', richting: 'o', kleur: '#127F76' }, { soort: 'auto', x: 240, baan: 'parkeer', richting: 'o', kleur: '#8A5A2B' }] } },
      start: { x: 140, baan: 'stoep' }, plekken: [{ id: '2', x: 140, baan: 'parkeer' }, { id: '1', x: 310, baan: 'stoep' }, { id: '3', x: 310, baan: 'stoep-boven' }, { id: '4', x: 375, baan: 'stoep-boven' }],
      a: ['1', '3'], fout: { '2': 'Tussen auto\'s zien ze jou niet.', '4': 'Loop recht over. Schuin duurt langer.' },
      u: 'Steek over bij het zebrapad. Loop recht naar de overkant. Dan ben je snel over.' },
  ],
  '1S2': [
    { k: 'r1', t: 'route', jij: 'voetganger', v: 'Je stapt uit de bus. Je wilt naar de overkant. Sleep het poppetje naar waar je wacht.',
      beeld: { weg: { bushalte: 200, wie: [{ soort: 'bus', x: 235, baan: 'rechts', richting: 'o' }] } },
      start: { x: 240, baan: 'stoep' }, plekken: [{ id: '3', x: 310, baan: 'rechts' }, { id: '1', x: 160, baan: 'rechts' }, { id: '2', x: 120, baan: 'stoep' }],
      a: ['2'], fout: { '3': 'Voor de bus zien auto\'s jou niet.', '1': 'Achter de bus zien auto\'s jou niet.' },
      u: 'Wacht op de stoep. Wacht tot de bus weg is. Dan zie je de hele straat.' },
  ],
  '2F2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Je fietst op straat en wilt linksaf. Er is geen fietspad. Sleep het poppetje eerst naar waar je gaat staan. Sleep daarna naar de straat waar je heen gaat.',
      beeld: { kruis: { soort: 'gelijk' } },
      start: [178, 272], plekken: [{ id: '2', x: 186, y: 214 }, { id: '1', x: 160, y: 214 }, { id: '4', x: 48, y: 132 }, { id: '3', x: 48, y: 168 }],
      a: ['1', '4'], lijn: [[160, 214], [158, 142], [130, 132], [48, 132]],   // ruime bocht: eerst tot voorbij het midden
      fout: { '2': 'Vanaf de kant moet je straks schuin voor het verkeer langs.', '3': 'In de nieuwe straat rijd je ook rechts.' },
      u: 'Je gaat vlak rechts van de middenstreep staan. Zo kan het verkeer achter je rechts langs. Daarna rijd je rechts in de nieuwe straat.' },
    { k: 'r2', t: 'route', jij: 'fiets', v: 'Je fietst op straat en gaat rechtsaf. Er is geen fietspad. Sleep het poppetje eerst naar waar je fietst voor de bocht. Sleep daarna naar de nieuwe straat.',
      beeld: { kruis: { soort: 'gelijk' } },
      start: [178, 272], plekken: [{ id: '2', x: 186, y: 214 }, { id: '1', x: 160, y: 214 }, { id: '4', x: 252, y: 168 }, { id: '3', x: 252, y: 132 }],
      a: ['2', '4'], fout: { '1': 'Naar het midden ga je alleen als je linksaf gaat.', '3': 'Links in de straat komt het verkeer je tegemoet.' },
      u: 'Bij rechtsaf blijf je rechts aan de kant. Je neemt een korte bocht en fietst rechts verder.' },
  ],
  '2V2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Jij komt uit de zijstraat. Er liggen haaientanden. Sleep het poppetje naar de plek waar je wacht.',
      beeld: { weg: { zijweg: [{ x: 200, haai: true }], wie: [{ soort: 'auto', x: 70, baan: 'rechts', richting: 'o', kleur: '#2F6FB3' }] } },
      start: { x: 200, baan: 'rechts', dy: 96 }, plekken: [{ id: '2', x: 200, baan: 'rechts', dy: 0 }, { id: '1', x: 200, baan: 'rechts', dy: 50 }, { id: '3', x: 200, baan: 'links', dy: 0 }],
      a: ['1'], fout: { '2': 'Daar sta je op de grote weg. Wacht ervoor.', '3': 'Daar sta je midden op de grote weg.' },
      u: 'Je wacht vóór de haaientanden. Het verkeer op de grote weg gaat eerst.' },
  ],
  '3S1': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Een vrachtwagen wil rechtsaf de zijstraat in. Jij fietst rechtdoor op het fietspad. Sleep het poppetje naar de plek waar je wacht.',
      beeld: { weg: { fietspad: true, zijweg: [{ x: 330 }], wie: [{ soort: 'vrachtwagen', x: 220, baan: 'rechts', richting: 'o', knipper: 'r' }] } },
      start: { x: 30, baan: 'fietspad' }, plekken: [{ id: '4', x: 292, baan: 'fietspad' }, { id: '1', x: 248, baan: 'fietspad' }, { id: '2', x: 205, baan: 'fietspad' }, { id: '3', x: 95, baan: 'fietspad' }],
      a: ['3'], fout: { '4': 'Voor de vrachtwagen uit is gevaarlijk. Hij kan elk moment afslaan.', '1': 'Naast de cabine zit je in de dode hoek.', '2': 'Naast de vrachtwagen ziet de chauffeur je niet. In de bocht kan hij je raken.' },
      u: 'Wacht achter de vrachtwagen. Naast de vrachtwagen zit je in de dode hoek. De chauffeur ziet je dan niet.' },
  ],
  '3V2': [
    { k: 'r1', t: 'route', jij: 'fiets', v: 'Je fietst op het fietspad naar de rotonde. Je wilt linksaf. Het fietspad gaat maar één kant op. Sleep het poppetje in drie stappen naar de straat links.',
      beeld: { kruis: { soort: 'rotonde', fietspaden: true } },
      start: [200, 272], plekken: [{ id: '3', x: 214, y: 86 }, { id: '1', x: 86, y: 86 }, { id: '4', x: 30, y: 100 }, { id: '2', x: 30, y: 200 }],
      a: ['3', '1', '4'], fout: { '2': 'Dat fietspad is voor wie naar de rotonde toe fietst. Daar fiets je tegen het verkeer in.' },
      u: 'Op de rotonde fiets je tegen de klok in, net als de auto\'s. Linksaf is dus driekwart rondje. Je fietst daarna rechts de nieuwe straat in.' },
  ],
};
for (const [ld, lijst] of Object.entries(ROUTE)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);
