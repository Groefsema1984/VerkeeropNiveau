/* ===== Echte foto's: herken de situatie op straat (grote ronde 22-12, "Wat kan erbij") · © 2026 Op Niveau =====
   Alleen foto's met een vrije licentie (CC0, CC BY of CC BY-SA) van Wikimedia Commons. Er staan geen herkenbare
   personen op. Kentekens en gezichten zijn onherkenbaar gemaakt; soms is de foto bijgesneden ("bewerkt").
   Naamsvermelding staat onder elke foto en op uitleg/fotos.html. De alt-tekst is voor de schermlezer: hij beschrijft
   wat je ziet, maar verklapt het antwoord niet. Voorlezen leest de foto nooit voor (alleen vraag en antwoorden). */
const FOTO_BRON = {
  fietsstraat: { maker: 'Donald Trung Quoc Don', licentie: 'CC BY-SA 4.0', titel: 'Fietsstraat - Auto te gast sign, Deventer (2023) 02.jpg' },
  zebrapad: { maker: 'G.Lanting', licentie: 'CC BY-SA 4.0', titel: 'Zebrapad Heksenwiellaan DSCF1015.jpg' },
  fietsstrook: { maker: 'Maurits90', licentie: 'CC0', titel: 'Fietsstrook Herenweg Oudorp.jpg', bewerkt: true },
  bushalte: { maker: 'G.Lanting', licentie: 'CC BY 4.0', titel: 'Bushalte Heksenwiellaan P1030432.jpg', bewerkt: true },
  haaientanden: { maker: 'M.Minderhoud (Michiel1972)', licentie: 'CC BY-SA 3.0', titel: 'Haaientanden (verkeer).jpg' },
  'fietsers-twee-kanten': { maker: 'Donald Trung Quoc Don', licentie: 'CC BY-SA 4.0', titel: 'Haaientanden bicycle crossing sign, Berkel en Rodenrijs (2020) 02.jpg', bewerkt: true },
  'fietsers-uitgezonderd': { maker: 'Dqfn13', licentie: 'CC BY-SA 4.0', titel: 'Pompsteeg, Hoorn.jpg', bewerkt: true },
  'uitgezonderd-bord': { maker: 'Dqfn13', licentie: 'CC BY-SA 4.0', titel: 'Pompsteeg, Hoorn.jpg', bewerkt: true },
  tramrails: { maker: 'Marcel Douwe Dekker', licentie: 'CC BY-SA 2.0', titel: '2024 Van Aerssenlaan, Rotterdam gezien vanaf de Stadhoudersweg.jpg', bewerkt: true },
};
const FOTO_VRAGEN = {
  '1L3': [
    { k: 'f1', t: 'wn', v: 'Kijk naar de foto. Je wilt hier oversteken. De auto\'s moeten dan stoppen.', a: true, u: 'Dit is een zebrapad. Auto\'s moeten dan stoppen. Kijk wel eerst of ze echt stoppen.', beeld: { foto: 'zebrapad', alt: 'Een weg met witte strepen. Naast de weg staat een blauw bord.' } },
  ],
  '2F1': [
    { k: 'f1', t: 'mk', v: 'Je fietst in deze straat. Waar fiets je?', o: ['Op de rode strook', 'Midden op de rijbaan', 'Op de stoep'], a: 0, u: 'De rode strook is een fietsstrook. Daar fiets je. De stoep is voor voetgangers.', beeld: { foto: 'fietsstrook', alt: 'Een straat met aan beide kanten een rode strook met een fiets erop. Er rijden auto\'s.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de foto. In deze straat mag een auto niet rijden.', a: false, u: 'Er staat: auto te gast. Een auto mag hier dus wel rijden. Hij past zich aan de fietsers aan.', beeld: { foto: 'fietsstraat', alt: 'Een blauw vlak op een rode weg. Er staat een fietser en een auto op. Op de weg staan woorden, ook: auto te gast.' } },
  ],
  '2V2': [
    { k: 'f1', t: 'mk', v: 'Je fietst naar deze witte driehoeken op de weg. Wat moet je doen?', o: ['Voorrang geven', 'Gewoon doorrijden', 'Afstappen en lopen'], a: 0, u: 'Dit zijn haaientanden. Je geeft voorrang aan het verkeer op de andere weg.', beeld: { foto: 'haaientanden', alt: 'Een weg met een rij witte driehoeken over de breedte. Daarachter ligt een andere weg.' } },
  ],
  '3B1': [
    { k: 'f1', t: 'mk', v: 'Je fietst en komt bij deze borden. Waar let je extra op?', o: ['Fietsers van twee kanten', 'Alleen fietsers van rechts', 'Alleen verkeer van links'], a: 0, u: 'Kijk naar het bordje onder de driehoek. Daar staan een fiets en twee pijlen. Er komen hier fietsers van links en van rechts.', beeld: { foto: 'fietsers-twee-kanten', alt: 'Een driehoekig bord met een rode rand. Eronder een bordje met een fiets en twee pijlen.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de borden. Je fietst. Je mag deze straat in rijden.', a: true, u: 'Het rode bord betekent: hier mag je niet in. Op het bordje eronder staat: uitgezonderd fietsers en bromfietsers. Jij mag er dus wel in.', beeld: { foto: 'uitgezonderd-bord', alt: 'Een rond rood bord met een witte streep. Eronder een wit bordje met het woord uitgezonderd, een fiets en een brommer.' } },
    { k: 'f3', t: 'in', v: 'Kijk naar het blauwe bord onderaan. Hoe hard mag je hier rijden?', sub: 'Typ een woord of een getal.', a: ['stapvoets', 'stapvoets rijden', '15', '15 km per uur', 'vijftien', 'hooguit 15', 'niet harder dan 15'], getal: false, u: 'Dit blauwe bord staat bij een woonerf. Daar rijd je stapvoets: hooguit 15 km per uur.', beeld: { foto: 'fietsers-uitgezonderd', alt: 'Een smal straatje. Op de hoek staat een paal met een rond rood bord, een klein wit bordje en een blauw bord met een huis en mensen.' } },
  ],
  '4S2': [
    { k: 'f1', t: 'mk', v: 'Je fietst hier over de tramrails. Hoe steek je de rails over?', o: ['Zo recht mogelijk', 'Schuin, dat gaat sneller', 'Een stukje in de rails'], a: 0, u: 'Je voorwiel kan in de gleuf van de rail schieten. Steek daarom zo recht mogelijk over. Kijk ook of er een tram komt.', beeld: { foto: 'tramrails', alt: 'Een kruispunt met een rood fietspad. Over het fietspad lopen gebogen tramrails.' } },
    { k: 'f2', t: 'wn', v: 'Kijk naar de foto. Je wilt de weg oversteken. Dat doe je het best bij het zebrapad.', a: true, u: 'Bij een zebrapad moeten auto\'s voor je stoppen. Daarom steek je daar het veiligst over.', beeld: { foto: 'bushalte', alt: 'Een kruispunt met een bushalte. Er staat een bus. Links staat een blauw bord met een lopend poppetje.' } },
  ],
};
for (const [ld, lijst] of Object.entries(FOTO_VRAGEN)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);
function fotoHtml(b) {
  const bron = FOTO_BRON[b.foto] || {};
  return '<figure class="beeld foto"><img src="media/foto/' + b.foto + '.jpg" alt="' + esc(b.alt || '') + '" loading="lazy">' +
    '<figcaption>Foto: ' + esc(bron.maker || '') + ' · ' + esc(bron.licentie || '') + ' · Wikimedia Commons' + (bron.bewerkt ? ' (bewerkt)' : '') + ' · <a href="uitleg/fotos.html" target="_blank" rel="noopener">bronnen</a></figcaption></figure>';
}
