/* ===== Extra vragen voor lessen die nog dun waren (verbeterronde 4, 11-12-2026) =====
   Doel: elke les minstens 12 vragen, met afwisselende vormen. Zelfde opbouw als VARIA (zie inhoud-varia.js).
   Meerkeuze: het goede antwoord staat eerst (de app schudt) en is niet het langste. */
const EXTRA = {
  // ---------- niveau 1: groep 3 en 4 ----------
  '1L1': [
    { k: 'y1', t: 'pl', v: 'Er is een stoep. Waar loop je?', beelden: [{ weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 200, baan: 'stoep-boven', richting: 'o', jij: true }, { soort: 'auto', x: 125, baan: 'rechts' }] } }, { weg: { kader: [80, 14, 260, 143], wie: [{ soort: 'voetganger', x: 200, baan: 'links', dy: -12, richting: 'o', jij: true }, { soort: 'auto', x: 300, baan: 'links', richting: 'w' }] } }], a: 0, u: 'De stoep is voor voetgangers. Daar ben je veilig.' },
    { k: 'y2', t: 'in', v: 'Je loopt op de stoep. Voor wie is de stoep?', sub: 'Typ één woord.', a: ['voetgangers', 'voetganger', 'lopers', 'mensen die lopen'], getal: false, u: 'De stoep is voor voetgangers: mensen die lopen.' },
    { k: 'y3', t: 'mk', v: 'Een auto komt uit een uitrit. Hij rijdt over de stoep. Wat doe je?', o: ['Wachten tot hij weg is', 'Snel langs de voorkant lopen', 'Zwaaien en doorlopen'], a: 0, u: 'Een bestuurder in een uitrit ziet je slecht. Wacht even.' },
  ],
  '1L3': [
    { k: 'y1', t: 'volg', v: 'Je steekt over bij een zebrapad. Zet in de goede volgorde.', o: ['Stoppen bij de stoeprand', 'Kijken of de auto\'s stoppen', 'Oversteken en blijven kijken'], u: 'Eerst stoppen. Dan kijken of de auto\'s echt stoppen. Pas dan steek je over.' },
    { k: 'y2', t: 'wn', v: 'Je bent halverwege en het licht wordt rood. Dan loop je rustig door.', a: true, u: 'Ben je al op weg? Loop dan rustig door naar de overkant. Ga niet terug en ga niet rennen.' },
    { k: 'y3', t: 'mk', v: 'Bij het voetgangerslicht zit een knop. Waarvoor is die?', o: ['Zodat het licht weet dat je er bent', 'Zodat de auto\'s harder gaan', 'Zodat het licht altijd groen blijft'], a: 0, u: 'Met de knop zeg je: ik wil oversteken. Wacht daarna op groen.' },
  ],
  '1L2': [
    { k: 'y1', t: 'mm', v: 'Waar steek je veilig over? Kies alles wat klopt.', o: ['Bij een zebrapad', 'Bij een voetgangerslicht', 'Op een plek waar je ver kunt kijken', 'Vlak na een bocht'], a: [0, 1, 2], u: 'Bij een zebrapad of een voetgangerslicht. Of waar je ver kunt kijken. Na een bocht zien auto\'s je te laat.' },
  ],
  '1F1': [
    { k: 'y1', t: 'wn', v: 'Een fiets zonder bel mag de weg op.', a: false, u: 'Een fiets moet een goede bel hebben.' },
    { k: 'y2', t: 'mm', v: 'Wat controleer je voor je gaat fietsen? Kies alles wat klopt.', o: ['Je remmen', 'Je lampen', 'Je banden', 'De kleur van je fiets'], a: [0, 1, 2], u: 'Remmen, lampen en banden moeten in orde zijn. De kleur maakt niet uit.' },
  ],
  '1S1': [
    { k: 'y1', t: 'in', v: 'Het is donker. Wat draag je, zodat auto\'s je goed zien?', sub: 'Typ één woord.', a: ['reflectoren', 'reflector', 'fluohesje', 'reflectievest', 'een reflectievest', 'veiligheidshesje', 'veiligheidsvest', 'een veiligheidsvest', 'hesjes', 'lichte kleding', 'reflectie', 'hesje', 'een hesje', 'lichte kleren', 'licht'], getal: false, u: 'Reflectoren, lichte kleren of een hesje met strepen. Dan zien bestuurders je op tijd.' },
    { k: 'y2', t: 'wn', v: 'Zie jij een auto? Dan ziet de bestuurder jou altijd.', a: false, u: 'Een auto is groot en makkelijk te zien. Jij bent klein, dus hij kan jou missen. Kijk of hij je echt ziet.' },
    { k: 'y3', t: 'mm', v: 'Wanneer zien bestuurders jou slecht? Kies alles wat klopt.', o: ['In het donker', 'In de mist', 'Als je tussen auto\'s staat', 'Op een zonnige, lege stoep'], a: [0, 1, 2], u: 'In donker en mist val je slecht op. Tussen geparkeerde auto\'s ook.' },
    { k: 'y4', t: 'mk', v: 'Je bent klein en staat achter een busje. Kan de bestuurder je zien?', o: ['Nee, het busje staat ervoor', 'Ja, bestuurders zitten hoog', 'Ja, als je stilstaat'], a: 0, u: 'Achter een busje of auto ben je onzichtbaar. Ga staan waar je ver kunt kijken.' },
  ],
  '1S2': [
    { k: 'y1', t: 'pl', v: 'Je stapt uit de auto. Welk plaatje is goed?', beelden: [{ weg: { kader: [60, 30, 280, 160], parkeren: true, wie: [{ soort: 'auto', x: 200, baan: 'parkeer', kleur: '#6544B8', deur: 'stoep' }, { soort: 'fiets', x: 80, baan: 'rechts', dy: 12 }] } }, { weg: { kader: [60, 30, 280, 160], parkeren: true, wie: [{ soort: 'auto', x: 200, baan: 'parkeer', kleur: '#6544B8', deur: true }, { soort: 'fiets', x: 80, baan: 'rechts', dy: 12 }] } }], a: 0, u: 'Aan de stoepkant stap je veilig uit. Aan de andere kant rijdt het verkeer.' },
    { k: 'y2', t: 'mk', v: 'Hoe zit de gordel goed?', o: ['Over je schouder en heup', 'Onder je arm en over je buik', 'Over je nek en je buik'], a: 0, u: 'De gordel loopt over je schouder. Onderaan zit hij laag op je heup. Niet langs je nek.' },
    { k: 'y3', t: 'wn', v: 'Sta je in de bus? Houd je dan vast.', a: true, u: 'Een bus kan hard remmen of draaien. Houd je dus goed vast.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je in de auto? Kies alles wat klopt.', o: ['Je gordel om', 'Rustig blijven zitten', 'Niet aan de bestuurder trekken', 'Je hoofd uit het raam'], a: [0, 1, 2], u: 'Doe je gordel om en zit rustig. De bestuurder moet goed kunnen opletten.' },
  ],
  // ---------- niveau 2: groep 5 en 6 ----------
  '2F1': [
    { k: 'y1', t: 'mk', v: 'Je ziet een rond blauw bord met een witte fiets. Wat betekent het?', o: ['Je moet hier fietsen', 'Hier mag je niet fietsen', 'Pas op: fietsers steken over'], a: 0, u: 'Een rond blauw bord is een gebod. Met een fiets erop: dit fietspad moet je gebruiken.', beeld: { bord: 'fietspad' } },
    { k: 'y2', t: 'wn', v: 'Op een fietsstrook (een strook op de rijbaan) mag je fietsen.', a: true, u: 'Een fietsstrook is een deel van de rijbaan voor fietsers. Daar fiets je, aan de rechterkant.' },
    { k: 'y3', t: 'mm', v: 'Waar fiets je NIET? Kies alles wat klopt.', o: ['Op de stoep', 'Op een voetpad', 'Midden op de rijbaan', 'Op het fietspad'], a: [0, 1, 2], u: 'De stoep en het voetpad zijn voor voetgangers. Op de rijbaan fiets je rechts, niet in het midden.' },
  ],
  '2F2': [
    { k: 'y1', t: 'in', v: 'Je gaat linksaf. Welke hand steek je uit?', sub: 'Typ links of rechts.', a: ['links', 'linker', 'linkerhand', 'je linkerhand'], getal: false, u: 'Linksaf: je steekt je linkerhand uit, op tijd voor de bocht.' },
    { k: 'y2', t: 'wn', v: 'Je kijkt achterom voordat je afslaat.', a: true, u: 'Achterom kijken laat zien of er iemand vlak achter je fietst. Dan pas sla je af.' },
    { k: 'y3', t: 'mk', v: 'Wanneer steek je je hand uit?', o: ['Op tijd, voor de bocht', 'Pas in de bocht zelf', 'Als je al bent afgeslagen'], a: 0, u: 'Steek je hand op tijd uit. Dan weet iedereen wat je gaat doen voordat je het doet.' },
  ],
  '2S1': [
    { k: 'y1', t: 'mk', v: 'Je fietst in een groep. Op wie let je?', o: ['Op het verkeer om je heen', 'Alleen op de fietser voor je', 'Alleen op de juf of meester'], a: 0, u: 'In een groep let je zelf ook op. Kijk naar al het verkeer om je heen.' },
    { k: 'y2', t: 'mm', v: 'Wat doe je als je met de klas fietst? Kies alles wat klopt.', o: ['Hooguit twee naast elkaar', 'Afstand houden', 'Luisteren naar de begeleider', 'Inhalen in de bocht'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Inhalen in een bocht is gevaarlijk.' },
    { k: 'y3', t: 'in', v: 'Met hoeveel mensen mag je in een groep hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Ook in een groep: hooguit twee naast elkaar.' },
    { k: 'y4', t: 'volg', v: 'De groep steekt een drukke weg over. Zet in de goede volgorde.', o: ['Iedereen stopt aan de kant', 'De begeleider kijkt of het veilig is', 'De groep steekt samen over'], u: 'Eerst stoppen, dan kijkt de begeleider. Pas als het veilig is, steekt de hele groep over.' },
    { k: 'y5', t: 'mk', v: 'Je ketting loopt eraf tijdens de fietstocht. Wat doe je?', o: ['Arm opsteken, aan de kant stoppen', 'Meteen stoppen, precies waar je bent', 'Doortrappen tot de hele groep stopt'], a: 0, u: 'Laat zien dat je stopt en ga aan de kant. Zo rijdt niemand tegen je aan.' },
    { k: 'y6', t: 'wn', v: 'Een fluohesje helpt de groep om goed op te vallen.', a: true, u: 'Een fel hesje valt overdag goed op. Met reflecterende strepen ook in het donker.' },
  ],
  // ---------- niveau 3: groep 7 ----------
  '3S2': [
    { k: 'y1', t: 'volg', v: 'Wat gaat voor? Zet van belangrijkst naar minst belangrijk.', o: ['Een verkeersregelaar of agent', 'Verkeerslichten', 'Verkeersborden', 'De gewone regels'], u: 'Eerst de agent of verkeersregelaar, dan de lichten. Daarna de borden en dan de gewone regels.' },
    { k: 'y2', t: 'wn', v: 'Een agent steekt zijn hand op terwijl jij groen hebt. Dan stop je.', a: true, u: 'De aanwijzing van een agent gaat voor het verkeerslicht.' },
    { k: 'y3', t: 'mk', v: 'De lichten zijn uit. Er liggen haaientanden voor jou. Wat geldt?', o: ['De haaientanden', 'Rechts gaat voor', 'Wie het eerst is'], a: 0, u: 'Werken de lichten niet? Dan kijk je naar de borden en haaientanden.' },
    { k: 'y4', t: 'in', v: 'Wie gaat voor op een kruispunt zonder borden, lichten of agent? Verkeer van …', sub: 'Typ links of rechts.', a: ['rechts'], getal: false, u: 'Zonder borden, lichten of agent geldt: rechts gaat voor.' },
    { k: 'y5', t: 'mm', v: 'Wie mag jou in het verkeer aanwijzingen geven? Kies alles wat klopt.', o: ['Een politieagent', 'Een verkeersregelaar', 'Een klaar-over bij school', 'Een voorbijganger'], a: [0, 1, 2], u: 'Agenten, verkeersregelaars en klaar-overs mogen het verkeer regelen. Een voorbijganger niet.' },
  ],
  '3F1': [
    { k: 'y1', t: 'in', v: 'Aan welke kant haal je een fietser in?', sub: 'Typ links of rechts.', a: ['links'], getal: false, u: 'Inhalen doe je links. Kijk eerst achterom.' },
    { k: 'y2', t: 'volg', v: 'Je wilt een fietser inhalen. Zet in de goede volgorde.', o: ['Achterom kijken', 'Links langs de fietser gaan', 'Weer rechts gaan fietsen'], u: 'Eerst kijk je achterom. Dan haal je links in. Daarna ga je weer netjes rechts fietsen.' },
    { k: 'y3', t: 'mk', v: 'Je keert midden op de weg. Wie gaat voor?', o: ['Al het andere verkeer', 'Jij, want je was er eerst', 'Alleen verkeer van rechts'], a: 0, u: 'Keren is een bijzondere beweging. Dan laat je al het andere verkeer voorgaan.' },
  ],
  '3L1': [
    { k: 'y1', t: 'wn', v: 'Je stapt uit de auto. Je kijkt eerst of er een fietser aankomt.', a: true, u: 'Een fietser kan tegen een open deur rijden. Kijk dus eerst achterom voor je de deur opendoet.' },
    { k: 'y2', t: 'mk', v: 'Je loopt op een weg zonder stoep. Welke kant is het veiligst?', o: ['Links, verkeer komt naar je toe', 'Rechts, verkeer komt van achteren', 'Om en om, per stukje weg'], a: 0, u: 'Links lopen is het veiligst: dan zie je het verkeer dat dicht langs je komt.' },
    { k: 'y3', t: 'in', v: 'Je zit in de auto. Wat doe je altijd om, ook achterin?', sub: 'Typ één woord.', a: ['gordel', 'je gordel', 'de gordel', 'veiligheidsgordel'], getal: false, u: 'Je gordel. Ook achterin, en ook bij een kort ritje.' },
    { k: 'y4', t: 'mm', v: 'Je bent passagier in de auto. Wat helpt de bestuurder? Kies alles wat klopt.', o: ['Rustig zitten', 'Niet roepen of schoppen', 'Je gordel om', 'De muziek heel hard zetten'], a: [0, 1, 2], u: 'Een rustige passagier helpt de bestuurder op te letten. Harde muziek leidt af.' },
    { k: 'y5', t: 'wn', v: 'Een klaar-over helpt kinderen oversteken bij school.', a: true, u: 'Een klaar-over regelt het oversteken bij school. Wat hij aanwijst, doe je.' },
  ],
  // ---------- niveau 4: groep 8 ----------
  '4F1': [
    { k: 'y1', t: 'wn', v: 'Een rotonde met een fietspad eromheen is vaak veiliger dan een gewoon kruispunt.', a: true, u: 'Op een rotonde rijdt iedereen langzaam en in één richting. Daardoor gebeuren er minder ernstige ongelukken.' },
    { k: 'y2', t: 'mm', v: 'Welke plekken op je route zijn lastig? Kies alles wat klopt.', o: ['Een druk kruispunt', 'Een uitrit van een bedrijf', 'Een bushalte', 'Een rustig fietspad door het park'], a: [0, 1, 2], u: 'Bij kruispunten, uitritten en bushaltes kan veel tegelijk gebeuren. Daar let je extra op.' },
    { k: 'y3', t: 'mk', v: 'Hoe vaak fiets je de nieuwe route samen, voor school begint?', o: ['Een paar keer, ook in de spits', 'Eén keer, op een rustige zondag', 'Niet nodig, je hebt een kaart in je app'], a: 0, u: 'In de spits is het drukker dan op zondag. Fiets de route dus ook eens op een schoolochtend.' },
    { k: 'y4', t: 'in', v: 'Je bent laat vertrokken en hebt haast. Typ het woord dat ontbreekt.', sub: 'Met haast neem je sneller r…', a: ['risico\'s', 'risicos', 'risico'], getal: false, u: 'Met haast neem je sneller risico\'s. Ga dus op tijd weg.' },
  ],
  '4F2': [
    { k: 'y1', t: 'mk', v: 'Het is mistig, maar het is overdag. Wat doe je met je fietslampen?', o: ['Je zet ze aan', 'Je laat ze uit', 'Je laat ze knipperen'], a: 0, u: 'Bij slecht zicht, zoals mist, moeten je lampen aan. Ook als het licht is.' },
    { k: 'y2', t: 'mm', v: 'Wat helpt als het glad is? Kies alles wat klopt.', o: ['Rustiger fietsen', 'Eerder remmen', 'Niet scherp sturen', 'Hard remmen met je voorrem'], a: [0, 1, 2], u: 'Rustig fietsen, vroeg remmen en zacht sturen. Hard remmen met je voorrem laat je onderuitgaan.' },
    { k: 'y3', t: 'in', v: 'Welke kleur heeft de lamp voor op je fiets?', sub: 'Typ wit of geel.', a: ['wit', 'geel', 'wit of geel'], getal: false, u: 'Voor: wit of geel. Achter: rood.' },
    { k: 'y4', t: 'mk', v: 'Het is donker en je lamp is kapot. Wat is verstandig?', o: ['Lopen met je fiets aan de hand', 'Fietsen, met reflectoren gaat het wel', 'Extra hard fietsen, dan ben je er snel'], a: 0, u: 'Zonder licht ben je in het donker slecht te zien. Loop met je fiets of regel een lampje.' },
  ],
  '4S1': [
    { k: 'y1', t: 'wn', v: 'Op de fiets mag je je telefoon in je hand houden als je belt.', a: false, u: 'Sinds 2019 mag je op de fiets geen telefoon vasthouden. In een houder mag wel.' },
    { k: 'y2', t: 'mm', v: 'Wat leidt je af op de fiets? Kies alles wat klopt.', o: ['Een berichtje lezen', 'Harde muziek in beide oren', 'Druk praten en omkijken', 'Op de weg letten'], a: [0, 1, 2], u: 'Een telefoon, harde muziek en druk praten halen je aandacht van de weg.' },
    { k: 'y3', t: 'mk', v: 'Je vriend zit op zijn telefoon terwijl jullie fietsen. Wat zeg je?', o: ['Doe dat straks, als je stilstaat', 'Laat mij ook even meekijken, leuk', 'Niets, het is zijn eigen keuze'], a: 0, u: 'Een vriend waarschuwen is echte vriendschap. Een berichtje kan wachten.' },
    { k: 'y4', t: 'in', v: 'Je fietst 18 km per uur: 5 meter per seconde. Je kijkt 3 seconden naar je telefoon. Hoeveel meter fiets je blind?', eenheid: 'meter', a: ['15'], getal: true, u: '3 seconden keer 5 meter is 15 meter. Zonder naar de weg te kijken.' },
    { k: 'y5', t: 'wn', v: 'Met één oortje in hoor je het verkeer beter dan met twee.', a: true, u: 'Met één oor vrij hoor je bellen, toeters en sirenes beter. Zet het geluid ook zachter.' },
  ],
  '4S2': [
    { k: 'y1', t: 'wn', v: 'Je mag over het spoor lopen als je geen trein ziet.', a: false, u: 'Over het spoor lopen is verboden en levensgevaarlijk. Een trein is stil en snel. Gebruik de overgang of tunnel.' },
    { k: 'y2', t: 'volg', v: 'Je reist met de bus. Zet in de goede volgorde.', o: ['Inchecken met je pas', 'Gaan zitten of je vasthouden', 'Op de knop drukken voor je halte', 'Uitchecken als je uitstapt'], u: 'Inchecken, zitten of vasthouden, op tijd op de knop drukken en uitchecken bij het uitstappen.' },
    { k: 'y3', t: 'mk', v: 'Je stapt uit de bus en wilt oversteken. Wanneer steek je over?', o: ['Als de bus is weggereden', 'Vlak voor de bus langs, hij staat stil', 'Vlak achter de bus langs, daar is ruimte'], a: 0, u: 'Wacht tot de bus weg is. Dan zie jij het verkeer en ziet het verkeer jou.' },
    { k: 'y4', t: 'mm', v: 'Wat doe je bij een spoorwegovergang? Kies alles wat klopt.', o: ['Stoppen als de lichten knipperen', 'Wachten tot de bomen open en de lichten uit zijn', 'Na een trein kijken of er een tweede komt', 'Snel onder de bomen door'], a: [0, 1, 2], u: 'Knipperen de lichten? Dan stop je. Ook als de bomen nog open zijn. Er kan ook een tweede trein komen.' },
    { k: 'y5', t: 'in', v: 'Hoe heet de lijn op het perron waarachter je wacht? De … lijn', sub: 'Typ de kleur.', a: ['witte', 'wit', 'gele', 'geel'], getal: false, u: 'Je wacht achter de lijn, ver van de rand van het perron. Die lijn is vaak wit of geel.' },
  ],
  '4S3': [
    { k: 'y1', t: 'wn', v: 'Een trekker rijdt langzaam. Toch kan inhalen gevaarlijk zijn, omdat hij zomaar linksaf kan slaan.', a: true, u: 'Een trekker slaat vaak af naar een weiland of erf. Kijk of hij knippert en haal pas in als je zeker weet wat hij doet.' },
    { k: 'y2', t: 'mm', v: 'Welke voertuigen hebben een dode hoek? Kies alles wat klopt.', o: ['Een vrachtwagen', 'Een bus', 'Een grote bestelbus', 'Een fiets'], a: [0, 1, 2], u: 'Alle grote voertuigen hebben een dode hoek. Een fietser kan gewoon om zich heen kijken.' },
    { k: 'y3', t: 'in', v: 'Een vrachtwagen slaat rechtsaf. Waar wacht je: voor, naast of achter de vrachtwagen?', a: ['achter', 'erachter', 'achter de vrachtwagen'], getal: false, u: 'Achter de vrachtwagen ben je uit de dode hoek en uit de bocht.' },
    { k: 'y4', t: 'mk', v: 'Een tram belt. Wat betekent dat?', o: ['Opzij, hij kan niet uitwijken', 'De tram gaat zo stoppen bij de halte', 'Je mag nu voor de tram langs'], a: 0, u: 'Een tram rijdt over rails en kan niet uitwijken. Hij remt ook slecht. Ga opzij.' },
  ],
  // ---------- niveau 5: klas 1 en 2 ----------
  '5F1': [
    { k: 'y1', t: 'wn', v: 'Voor een speedpedelec heb je een helm nodig.', a: true, u: 'Een speedpedelec is een bromfiets. Je hebt een helm, rijbewijs AM en een geel kenteken nodig.' },
    { k: 'y2', t: 'in', v: 'Tot welke snelheid helpt de motor van een gewone e-bike?', eenheid: 'km per uur', a: ['25'], getal: true, u: 'Tot 25 km per uur. Daarboven helpt de motor niet meer mee.' },
    { k: 'y3', t: 'mm', v: 'Een fatbike rijdt zonder trappen met een gashendel. Wat heb je dan nodig? Kies alles wat klopt.', o: ['Een kenteken', 'Rijbewijs AM', 'Een verzekering', 'Alleen een bel'], a: [0, 1, 2], u: 'Rijdt hij zonder trappen, dan is het een bromfiets. Dan heb je een kenteken, rijbewijs en verzekering nodig.' },
  ],
  '5S1': [
    { k: 'y1', t: 'wn', v: 'Vrienden kunnen je verleiden om sneller of gekker te fietsen.', a: true, u: 'In een groep durf je meer. Dat heet groepsdruk. Je mag altijd je eigen keuze maken.' },
    { k: 'y2', t: 'mk', v: 'Je vrienden gaan door rood. Jij twijfelt. Wat is slim?', o: ['Wachten, en ze straks inhalen', 'Snel achter ze aan', 'Alleen gaan als zij niets zeggen'], a: 0, u: 'Door rood fietsen is gevaarlijk, ook als anderen het doen. Je bent ze zo weer bij.' },
    { k: 'y3', t: 'mm', v: 'Hoe zeg je nee tegen groepsdruk? Kies alles wat klopt.', o: ['Gewoon zeggen dat je het niet doet', 'Een andere route of tijd kiezen', 'Een vriend zoeken die er ook zo over denkt', 'Meedoen, anders hoor je er niet bij'], a: [0, 1, 2], u: 'Nee zeggen mag. Vaak is er nog iemand die er net zo over denkt.' },
    { k: 'y4', t: 'wn', v: 'Brugklassers hebben vaker een fietsongeluk dan kinderen in groep 8.', a: true, u: 'De route is langer en drukker en je fietst vaker in een groep. Daardoor gebeurt er vaker iets.' },
    { k: 'y5', t: 'in', v: 'Met hoeveel mensen mag je hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Hooguit twee naast elkaar, en achter elkaar als je anderen hindert.' },
  ],
  '5S2': [
    { k: 'y1', t: 'wn', v: 'Na alcohol denk je vaak dat je nog goed kunt fietsen.', a: true, u: 'Alcohol maakt je overmoedig. Je denkt dat het goed gaat, maar je reageert trager.' },
    { k: 'y2', t: 'mm', v: 'Wat doet alcohol met je in het verkeer? Kies alles wat klopt.', o: ['Je reageert trager', 'Je ziet gevaar later', 'Je durft meer', 'Je wordt scherper'], a: [0, 1, 2], u: 'Je reageert trager, ziet gevaar later en neemt meer risico.' },
    { k: 'y3', t: 'mk', v: 'Je bent op een feest en iemand heeft gedronken. Hoe kom je veilig thuis?', o: ['Laten ophalen of samen lopen', 'Achterop bij die persoon, het is dichtbij', 'Zelf extra hard fietsen'], a: 0, u: 'Laat je ophalen of fiets samen met iemand die niets heeft gedronken.' },
    { k: 'y4', t: 'wn', v: 'Drugs en sommige medicijnen kunnen je rijgedrag ook slechter maken.', a: true, u: 'Niet alleen alcohol. Ook drugs en sommige medicijnen maken je trager of suf.' },
  ],
  '5S3': [
    { k: 'y1', t: 'mk', v: 'Een klein ongeluk: geen gewonden en geen gevaar. Wie bel je?', o: ['De politie op 0900-8844', 'Het alarmnummer 112', 'Niemand, je rijdt door'], a: 0, u: '112 is alleen voor spoed. Zonder gewonden en zonder gevaar bel je de politie op 0900-8844.' },
    { k: 'y2', t: 'mm', v: 'Wat vertel je als je 112 belt? Kies alles wat klopt.', o: ['Waar het ongeluk is', 'Wat er is gebeurd', 'Hoeveel gewonden er zijn', 'Hoe laat je thuis moet zijn'], a: [0, 1, 2], u: 'Zeg waar je bent, wat er is gebeurd en hoeveel mensen gewond zijn. Volg dan de vragen.' },
    { k: 'y3', t: 'wn', v: 'Een gewonde verplaats je alleen als het daar gevaarlijk is.', a: true, u: 'Verplaats een gewonde niet, tenzij hij daar gevaar loopt. Bijvoorbeeld midden op een drukke weg.' },
    { k: 'y4', t: 'mk', v: 'Iemand is gevallen en heeft pijn aan zijn been. Wat doe je eerst?', o: ['Kijken of het veilig is', 'Hem meteen laten opstaan', 'Snel verder fietsen'], a: 0, u: 'Eerst je eigen veiligheid en die van de gewonde. Daarna help je of bel je hulp.' },
  ],
  '5S4': [
    { k: 'y1', t: 'wn', v: 'Fietsers en voetgangers raken bij een botsing sneller gewond dan mensen in een auto.', a: true, u: 'Zij hebben geen kreukelzone. Daarom heten ze kwetsbare verkeersdeelnemers.' },
    { k: 'y2', t: 'mm', v: 'Hoe houd je rekening met anderen? Kies alles wat klopt.', o: ['Ruimte geven aan een oudere voetganger', 'Bellen als iemand je niet hoort aankomen', 'Rustig blijven bij een fout van een ander', 'Op de stoep fietsen als het druk is'], a: [0, 1, 2], u: 'Ruimte geven, laten horen dat je eraan komt en rustig blijven. Op de stoep fietsen mag niet.' },
    { k: 'y3', t: 'mk', v: 'Een kind steekt plotseling over. Jij hebt voorrang. Wat doe je?', o: ['Remmen, ook al heb je voorrang', 'Doorfietsen, jij hebt voorrang', 'Bellen en doorfietsen'], a: 0, u: 'Voorrang krijg je, je neemt het niet. Bij gevaar rem je altijd.' },
    { k: 'y4', t: 'in', v: 'Hoeveel verkeersdoden wil Nederland uiteindelijk per jaar?', a: ['0', 'nul', 'geen'], getal: false, u: 'Het doel is nul verkeersdoden. Iedereen helpt daaraan mee.' },
    { k: 'y5', t: 'wn', v: 'Als jij voorrang hebt, hoef je niet meer op te letten.', a: false, u: 'Je blijft altijd opletten. Een ander kan een fout maken.' },
  ],
  // ---------- niveau 6: brommer en scooter ----------
  '6M1': [
    { k: 'y1', t: 'in', v: 'Welke kleur heeft het kenteken van een snorfiets?', a: ['blauw'], getal: false, u: 'Snorfiets: blauw kenteken, hooguit 25 km per uur. Bromfiets: geel kenteken, hooguit 45 km per uur.' },
  ],
  '6M3': [
    { k: 'y1', t: 'mm', v: 'Waar zie je gevaar aankomen? Kies alles wat klopt.', o: ['Een bal rolt de straat op', 'Een kind loopt tussen auto\'s', 'Een bus zet zijn knipperlicht aan', 'Een lege, rechte weg'], a: [0, 1, 2], u: 'Een bal, een kind tussen auto\'s en een bus die wil wegrijden: daar kan zo iets gebeuren.' },
  ],
  '6S1': [
    { k: 'y1', t: 'wn', v: 'Voor een brommer of snorfiets moet je verzekerd zijn.', a: true, u: 'Elk motorvoertuig met een kenteken moet verzekerd zijn (WA). Zonder verzekering ben je strafbaar.' },
    { k: 'y2', t: 'mm', v: 'Wat heb je nodig om op een snorfiets te rijden? Kies alles wat klopt.', o: ['Rijbewijs AM', 'Een verzekering', 'Een helm', 'Een rijbewijs B'], a: [0, 1, 2], u: 'Rijbewijs AM, een verzekering en sinds 2023 ook een helm. Rijbewijs B is voor de auto.' },
    { k: 'y3', t: 'in', v: 'Vanaf welke leeftijd mag je op een brommer rijden?', eenheid: 'jaar', a: ['16'], getal: true, u: 'Vanaf 16 jaar, met rijbewijs AM.' },
    { k: 'y4', t: 'mk', v: 'Je veroorzaakt met je brommer schade aan een auto. Wie betaalt?', o: ['Jouw verzekering', 'De eigenaar van de auto', 'Niemand, het was een ongeluk'], a: 0, u: 'Je WA-verzekering betaalt de schade die jij bij een ander veroorzaakt.' },
  ],
};
// Grote ronde 22-12: gaten in de inhoud. Fietsstraat (geen eigen bord in het RVV, dus de gewone regels) en e-step
// (bron: rijksoverheid.nl, elektrische step, gewijzigd 27-10-2026; minimumleeftijd 16 jaar voor een e-step zonder trapondersteuning
// (bijzondere bromfiets): art. 5 RVV 1990 (ingevoegd bij Stb. 2010, 803): jonger dan 16 niet op rijbaan of fietspad). De e-step valt onder de houdbaarheid van 5F1.
EXTRA['2F1'] = (EXTRA['2F1'] || []).concat([
  { k: 'fs1', t: 'mm', v: 'Wat geldt in een fietsstraat? Kies er twee.', o: ['Auto\'s mogen er ook rijden', 'De gewone verkeersregels gelden', 'Auto\'s zijn er verboden', 'Fietsers hebben altijd voorrang'], a: [0, 1], u: 'Een fietsstraat is ingericht voor fietsers. Auto\'s mogen er ook rijden. Voor de wet gelden de gewone regels. Fietsers hebben dus niet altijd voorrang.' },
]);
EXTRA['5F1'] = (EXTRA['5F1'] || []).concat([
  { k: 'es1', t: 'mm', v: 'Je wilt op een elektrische step zonder trappen de weg op. Wat moet? Kies er drie.', o: ['Hij is goedgekeurd en heeft een kenteken', 'Je hebt een WA-verzekering', 'Je bent minstens 16 jaar', 'Je hebt rijbewijs B', 'Je rijdt op de stoep'], a: [0, 1, 2], u: 'Alleen een goedgekeurde e-step met kenteken mag de weg op. Je moet minstens 16 jaar zijn en een WA-verzekering hebben. Op de stoep mag je niet rijden.' },
  { k: 'es2', t: 'mk', v: 'Je e-step uit de winkel is niet goedgekeurd. Waar mag je ermee rijden?', o: ['Op privéterrein', 'Op het fietspad', 'Op de rijbaan'], a: 0, u: 'Een e-step die niet is goedgekeurd, mag alleen op privéterrein, als de eigenaar het goedvindt. Niet op de openbare weg. Je kunt een boete krijgen en de step kan in beslag worden genomen.' },
]);
/* ===== Borden toepassen (ronde 28-12, panel Onderwijskwaliteit, akkoord Sander) =====
   Niet alleen "Wat betekent dit bord?", maar: je bent in een situatie met dit bord, wat doe je of wat mag je? */
const fietsBij = (bord, baan) => ({ weg: { fietspad: true, borden: [{ id: bord, x: 40 }], wie: [{ soort: 'fiets', x: 150, baan: baan || 'rechts', jij: true }] } });
const SITUATIE = {
  '1B1': [
    { k: 's1', t: 'in', v: 'Je fietst. Je ziet dit bord. Mag je hier fietsen?', sub: 'Typ ja of nee.', beeld: { bord: 'voetpad' }, a: ['nee'], getal: false, u: 'Dit bord zegt: voetpad. Hier loop je. Fietsen mag hier niet.' },
    { k: 's2', t: 'wn', v: 'Je loopt. Je ziet dit bord. Je mag hier lopen.', beeld: { bord: 'verboden-voetgangers' }, a: false, u: 'Dit bord zegt: lopen mag hier niet. Zoek een andere weg.' },
    { k: 's3', t: 'wn', v: 'Een auto ziet dit bord. Dan rijdt hij rustig.', beeld: { bord: 'let-op-kinderen' }, a: true, u: 'Hier kunnen kinderen de weg op komen. Een auto rijdt dan rustig.' },
    { k: 's4', t: 'wn', v: 'Je fietst. Je ziet dit bord. Je moet hier fietsen.', beeld: fietsBij('fietspad', 'fietspad'), a: true, u: 'Op dit blauwe bord staat een fiets. Hier fiets je.' },
    { k: 's5', t: 'in', v: 'Je ziet dit bord. Mag je hier op straat spelen?', sub: 'Typ ja of nee.', beeld: { bord: 'erf' }, a: ['ja'], getal: false, u: 'Dit is een woonerf. Daar mag je op straat spelen.' },
  ],
  '2B1': [
    { k: 's1', t: 'wn', v: 'Je fietst. Aan het begin van een straat staat dit bord. Er staat geen bordje onder. Je mag de straat in fietsen.', beeld: { bord: 'inrijden-verboden' }, a: false, u: 'Inrijden verboden geldt ook voor fietsers. Alleen een bordje eronder kan fietsers toelaten.' },
    { k: 's2', t: 'wn', v: 'Je fietst. Je ziet dit bord. Je mag hier fietsen.', beeld: { bord: 'verboden-brommers' }, a: true, u: 'Dit bord is alleen verboden voor bromfietsen. Fietsen mag wel.' },
    { k: 's3', t: 'mk', v: 'Je fietst op de weg. Naast de weg is een pad met dit bord. Waar fiets je?', beeld: fietsBij('fiets-bromfietspad', 'rechts'), o: ['Op het pad met het bord', 'Gewoon op de rijbaan', 'Op de stoep ernaast'], a: 0, u: 'Een verplicht fiets- en bromfietspad. Als fietser moet je daar fietsen.' },
    { k: 's4', t: 'in', v: 'Je fietst naar een kruispunt met dit bord. Welke kant mag je op?', sub: 'Typ links, rechts of rechtdoor.', beeld: { bord: 'rechtsaf' }, a: ['rechts', 'rechtsaf', 'naar rechts'], getal: false, u: 'Verplicht rechtsaf: je mag alleen naar rechts.' },
    { k: 's5', t: 'wn', v: 'Bij dit bord mag je vader even stoppen, zodat jij kunt uitstappen.', beeld: { bord: 'parkeerverbod' }, a: true, u: 'Bij een parkeerverbod mag je even stoppen. Iemand mag dan in- of uitstappen. Parkeren mag niet.' },
  ],
  '3B1': [
    { k: 's1', t: 'in', v: 'Je fietst op een weg met dit bord. Van rechts komt een auto uit de zijweg. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'zijweg' }, a: ['jij', 'ik'], getal: false, u: 'Dit bord zegt: jij rijdt op de weg met voorrang. De auto uit de zijweg moet wachten.' },
    { k: 's2', t: 'in', v: 'Je fietst langs dit bord. Bij het volgende kruispunt staan geen borden. Er komt een fietser van rechts. Wie gaat voor?', sub: 'Typ jij of de fietser.', beeld: { bord: 'einde-voorrangsweg' }, a: ['de fietser', 'fietser', 'de fietser van rechts'], getal: false, u: 'De voorrangsweg is voorbij. Zonder borden gaat verkeer van rechts voor.' },
    { k: 's3', t: 'wn', v: 'Je fietst een straat in met dit bord. Aan het eind kun je gewoon verder rijden.', beeld: { bord: 'doodlopend' }, a: false, u: 'Dit bord zegt: doodlopende weg. Aan het eind kun je niet verder.' },
    { k: 's4', t: 'wn', v: 'Bij dit bord mag je moeder je even uit de auto laten.', beeld: { bord: 'stopverbod' }, a: false, u: 'Stopverbod: hier mag je niet eens even stilstaan. Ook niet om iemand uit te laten.' },
    { k: 's5', t: 'mk', v: 'Je fietst vrij hard en ziet dit bord. Wat doe je?', beeld: { bord: 'let-op-drempel' }, o: ['Ik fiets rustiger', 'Ik fiets juist harder', 'Ik ga op de stoep'], a: 0, u: 'Er komt een drempel. Rem op tijd af, dan blijf je in balans.' },
  ],
  '4B1': [
    { k: 's1', t: 'mk', v: 'Je fietst naar je nieuwe school. Naast de weg is een pad met dit bord. Waar fiets je?', beeld: fietsBij('fietspad', 'rechts'), o: ['Op het pad met het bord', 'Gewoon op de rijbaan', 'Op de stoep ernaast'], a: 0, u: 'Een verplicht fietspad. Als fietser moet je daar fietsen.' },
    { k: 's2', t: 'wn', v: 'Je wilt een straat in met dit bord, tegen de pijl in. Er staat geen bordje onder. Op de fiets mag dat.', beeld: { bord: 'eenrichtingsweg' }, a: false, u: 'In een eenrichtingsweg mag je alleen met de pijl mee. Alleen een bordje met uitgezonderd fietsers maakt het anders.' },
    { k: 's3', t: 'wn', v: 'Je fietst over tramrails. Je steekt ze zo recht mogelijk over.', beeld: { bord: 'let-op-tram' }, a: true, u: 'Rails zo recht mogelijk oversteken. Anders kan je wiel erin klem raken.' },
    { k: 's4', t: 'in', v: 'Je fietst op een weg met dit bord. Een auto komt van rechts uit een zijstraat. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'voorrangsweg' }, a: ['jij', 'ik', 'ikzelf'], getal: false, u: 'Je rijdt op een voorrangsweg. Het verkeer uit de zijstraat moet jou voor laten gaan.' },
    { k: 's5', t: 'mk', v: 'Je fietst en ziet dit bord. Even later ligt er een straat met haaientanden voor je. Wat doe je?', beeld: { bord: 'voorrang-geven' }, o: ['Ik laat het verkeer op de andere weg voorgaan', 'Ik ga eerst, want ik kom van rechts', 'Ik fiets snel door voor de auto'], a: 0, u: 'Bij dit bord en haaientanden geef je voorrang. Het verkeer op de andere weg gaat eerst.' },
  ],
  '5B1': [
    { k: 's1', t: 'wn', v: 'Op een weg met dit bord mag je fietsen.', beeld: { bord: 'autoweg' }, a: false, u: 'Op een autoweg mogen alleen motorvoertuigen die harder dan 50 kunnen en mogen. Fietsen mag er niet.' },
    { k: 's2', t: 'wn', v: 'Je fietst een straat in met dit bord. Kinderen mogen hier op straat spelen.', beeld: { bord: 'erf' }, a: true, u: 'In een woonerf mogen kinderen op straat spelen. Daarom rijdt iedereen er heel langzaam.' },
    { k: 's3', t: 'in', v: 'Je fietst langs dit bord het erf uit. Er komt een auto van rechts op de gewone weg. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'einde-erf' }, a: ['de auto', 'auto'], getal: false, u: 'Uit een woonerf komen is een bijzondere beweging. Je laat al het verkeer voorgaan.' },
  ],
  '6B1': [
    { k: 's1', t: 'wn', v: 'Op een weg met dit bord mag je met je brommer rijden.', beeld: { bord: 'autoweg' }, a: false, u: 'Een brommer mag niet harder dan 45. Op een autoweg mag je dus niet.' },
    { k: 's2', t: 'wn', v: 'Je rijdt op je brommer en ziet dit bord. Bij het kruispunt komt een auto van rechts. Die auto gaat voor.', beeld: { bord: 'kruispunt-voorrangsweg' }, a: false, u: 'Dit bord zegt: kruispunt met een voorrangsweg, jij hebt voorrang. De auto moet wachten.' },
    { k: 's3', t: 'mk', v: 'Je rijdt op je brommer en ziet dit bord. Wat doe je?', beeld: { bord: 'let-op-versmalling' }, o: ['Snelheid minderen en ruimte maken', 'Harder gaan om eerst te zijn', 'Toeteren en doorrijden'], a: 0, u: 'De weg wordt smaller. Rij rustig en laat tegenliggers de ruimte.' },
    { k: 's4', t: 'in', v: 'Je rijdt op je brommer langs dit bord. Bij het volgende kruispunt staan geen borden. Er komt een auto van rechts. Wie gaat voor?', sub: 'Typ jij of de auto.', beeld: { bord: 'einde-voorrangsweg' }, a: ['de auto', 'auto', 'de auto van rechts'], getal: false, u: 'Na het einde van de voorrangsweg gaat zonder borden verkeer van rechts voor.' },
  ],
};
for (const [ld, lijst] of Object.entries(SITUATIE)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);
/* ===== Meer verschillende vragen in dunne lessen (Sander 28-12: "ik krijg iedere keer dezelfde vragen") =====
   5F1 had 17 vragen maar 8 verschillende feiten (tweelingen tellen als één). Elke vraag hieronder gaat over een eigen feit. */
const DUN = {
  '5F1': [
    { k: 'f1', t: 'wn', v: 'Op een gewone e-bike heb je een kenteken nodig.', a: false, u: 'Een e-bike die helpt tot 25 km per uur, is een fiets. Daar hoort geen kenteken bij.' },
    { k: 'f2', t: 'mk', v: 'Waar rijd je met een speedpedelec binnen de bebouwde kom meestal?', o: ['Op de rijbaan', 'Op het fietspad', 'Op de stoep'], a: 0, u: 'Een speedpedelec is een bromfiets. Binnen de bebouwde kom rijd je meestal op de rijbaan. Staat er een bord fiets- en bromfietspad? Dan rijd je daar.' },
    { k: 'f3', t: 'wn', v: 'De motor van een e-bike helpt alleen als je zelf trapt.', a: true, u: 'De motor helpt mee als jij trapt. Stop je met trappen, dan stopt de hulp ook.' },
    { k: 'f4', t: 'mk', v: 'Een vriend heeft zijn fatbike opgevoerd. Hij gaat nu 40 km per uur. Wat kan de politie doen?', o: ['De fatbike afpakken en een boete geven', 'Niets, want het blijft een gewone fiets', 'Alleen zeggen dat hij voorzichtig moet zijn'], a: 0, u: 'Een opgevoerde fatbike mag niet op de weg. De politie kan een boete geven en de fiets in beslag nemen.' },
    { k: 'f5', t: 'wn', v: 'Met een speedpedelec mag je ook op de autosnelweg rijden.', a: false, u: 'Een speedpedelec is een bromfiets. Op de autoweg en de autosnelweg mag je er niet rijden.' },
    { k: 'f6', t: 'in', v: 'Hoe hard mag je met een speedpedelec hoogstens op een fiets- en bromfietspad binnen de bebouwde kom?', eenheid: 'km per uur', a: ['30'], u: 'Op een fiets- en bromfietspad binnen de bebouwde kom mag een bromfiets hoogstens 30. Ook een speedpedelec.' },
    { k: 'f7', t: 'wn', v: 'Op een snelle e-bike is je remweg langer dan op een gewone fiets.', a: true, u: 'Je gaat harder en je fiets is zwaarder. Daardoor heb je meer meters nodig om te stoppen.' },
    { k: 'f8', t: 'mk', v: 'Je bent 14 en wilt een fatbike. Welke mag je op de weg gebruiken?', o: ['Een die alleen helpt als je zelf trapt', 'Een met een gashendel, zodat je niet trapt', 'Een die je net zo hard helpt als een brommer'], a: 0, u: 'Alleen een fatbike die helpt als je zelf trapt, en niet te hard, is een fiets. Die mag je zonder rijbewijs gebruiken.' },
    { k: 'f9', t: 'wn', v: 'Een speedpedelec moet verzekerd zijn.', a: true, u: 'Een speedpedelec is een bromfiets. Je moet hem verzekeren, net als een brommer.' },
    { k: 'f10', t: 'wn', v: 'Voor een gewone e-bike heb je een rijbewijs nodig.', a: false, u: 'Voor een gewone e-bike heb je geen rijbewijs nodig. Hij is voor de wet een fiets.' },
    { k: 'f11', t: 'mk', v: 'Je fietst op een fiets- en bromfietspad. Achter je komt een speedpedelec snel aan. Wat doe je?', o: ['Rechts houden en rustig doorfietsen', 'Midden op het pad gaan fietsen', 'Ineens remmen om hem te laten schrikken'], a: 0, u: 'Houd rechts, dan kan hij je veilig inhalen. Ineens remmen of slingeren is gevaarlijk.' },
  ],
  '5S2': [
    { k: 'f1', t: 'in', v: 'Hoeveel uur duurt het ongeveer voordat je lichaam één glas alcohol heeft afgebroken?', eenheid: 'uur', a: ['1', 'een', 'één', '1,5', '1.5', 'anderhalf'], u: 'Ongeveer één glas per uur, soms langer. Je kunt dat niet sneller maken.' },
    { k: 'f2', t: 'wn', v: 'Koffie drinken helpt om alcohol sneller uit je bloed te krijgen.', a: false, u: 'Koffie, water of een frisse neus helpen niet. Alleen tijd haalt alcohol uit je bloed.' },
    { k: 'f3', t: 'mk', v: 'Wat doet wiet (cannabis) met je in het verkeer?', o: ['Je reageert trager', 'Je ziet alles scherper', 'Je schat afstand beter in'], a: 0, u: 'Wiet maakt je trager en je schat afstand en snelheid slechter in.' },
  ],
  '6M3': [
    { k: 'f1', t: 'wn', v: 'In de mist rijd je langzamer en houd je meer afstand.', a: true, u: 'In de mist zie je minder ver. Rij langzamer, zodat je op tijd kunt stoppen.' },
    { k: 'f2', t: 'in', v: 'Voordat je remt, moet je eerst schrikken en reageren. Hoe heet de afstand die je dan nog rijdt? De …', a: ['reactieafstand', 'reactie afstand', 'reactieweg'], getal: false, u: 'Dat is de reactieafstand. Daarna komt de remweg. Samen is dat je stopafstand.' },
    { k: 'f3', t: 'mk', v: 'Wat helpt het meest om op tijd gevaar te zien?', o: ['Ver vooruit en om je heen kijken', 'Alleen vlak voor je wiel kijken', 'Je muziek wat harder zetten'], a: 0, u: 'Kijk ver vooruit en ook opzij en achter je. Dan zie je gevaar eerder.' },
  ],
  '6S1': [
    { k: 'f1', t: 'mk', v: 'De politie houdt je aan op je brommer. Wat moet je laten zien?', o: ['Je rijbewijs', 'Je schoolpas', 'Je zwemdiploma'], a: 0, u: 'Je rijbewijs moet je altijd bij je hebben als je op je brommer rijdt.' },
    { k: 'f2', t: 'mk', v: 'Je verkoopt je brommer. Wat moet er met het kenteken gebeuren?', o: ['Op naam van de koper zetten', 'Eraf halen en weggooien', 'Niets, de koper doet het later'], a: 0, u: 'Je laat het kenteken overschrijven op naam van de koper. Anders krijg jij zijn boetes.' },
  ],
  '3S2': [
    { k: 'f1', t: 'in', v: 'Een agent staat met zijn zij naar jou toe. Zijn armen zijn gespreid. Mag je doorrijden?', sub: 'Typ ja of nee.', a: ['ja'], getal: false, u: 'Zie je de zijkant van de agent? Dan mag je door. Zie je zijn borst of rug? Dan stop je.' },
    { k: 'f2', t: 'wn', v: 'Staat een agent met zijn borst of rug naar je toe? Dan moet je stoppen.', a: true, u: 'Borst of rug naar je toe: stoppen. Zijkant naar je toe: je mag door.' },
  ],
  '5S3': [
    { k: 'f1', t: 'mk', v: 'Na een ongeluk zet een volwassene een rode driehoek op de weg. Waarvoor is die?', o: ['Om ander verkeer te waarschuwen', 'Om de gewonde op te leggen', 'Om de schade op te meten'], a: 0, u: 'Een gevarendriehoek waarschuwt ander verkeer. Zo rijdt niemand tegen het ongeluk aan.' },
    { k: 'f2', t: 'wn', v: 'Bij een ongeluk met alleen schade vul je samen een schadeformulier in.', a: true, u: 'Met het schadeformulier regelen de verzekeringen later wie wat betaalt.' },
  ],
};
for (const [ld, lijst] of Object.entries(DUN)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);
// Kwaliteitscontrole 1-1: lessen met te weinig andere vragen dan meerkeuze (3x meerkeuze over de rondegrens). Typ- of waar/niet waar-vragen erbij (6M2 twee: een derde was steeds een tweeling van een bestaande vraag).
const DUN2 = {
  '3S1': [
    { k: 'k1', t: 'wn', v: 'Achter een vrachtwagen wachten is veiliger dan ernaast.', a: true, u: 'Rechts naast de vrachtwagen sta je in de dode hoek. Daar ziet de chauffeur jou niet. Wacht achter de vrachtwagen, met wat afstand.' },
    { k: 'k2', t: 'wn', v: 'Sta je vlak voor een hoge vrachtwagen, dan kan de chauffeur je altijd zien.', a: false, u: 'Vlak voor de cabine kijkt de chauffeur over jou heen. Ook daar is een dode hoek. Blijf dus op afstand.' },
    { k: 'k3', t: 'wn', v: 'Een bus heeft geen dode hoek.', a: false, u: 'Ook een bus heeft een dode hoek: rechts naast en vlak voor de bus.' },
  ],
  '5S1': [
    { k: 'k1', t: 'wn', v: 'Fietsen je vrienden door rood, dan mag jij ook.', a: false, u: 'Rood is rood, ook als je vrienden doorfietsen. Jij wacht tot het groen is.' },
    { k: 'k2', t: 'wn', v: 'Met zijn drieën naast elkaar fietsen mag, als het fietspad breed is.', a: false, u: 'Je mag hooguit met twee naast elkaar fietsen. Ook op een breed fietspad.' },
    { k: 'k3', t: 'in', v: 'Je vrienden fietsen door rood. Jij wacht. Bij welke kleur mag jij gaan?', a: ['groen', 'bij groen', 'groen licht'], u: 'Bij groen mag je gaan. Kijk dan ook nog even of het veilig is.' },
  ],
  '6S1': [
    { k: 'k1', t: 'wn', v: 'Haal je je rijbewijs AM op je 16e, dan ben je 5 jaar beginner.', a: false, u: 'Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner. Met rijbewijs B is het 5 jaar.' },
    { k: 'k2', t: 'in', v: 'Je haalt je rijbewijs AM op je 16e. Hoeveel jaar ben je dan beginnend bestuurder?', a: ['7', 'zeven', '7 jaar', 'zeven jaar'], u: 'Haal je je brommerrijbewijs (AM) op je 16e of 17e? Dan ben je 7 jaar beginner. Met rijbewijs B is het 5 jaar.' },
    { k: 'k3', t: 'wn', v: 'Na het opvoeren van je snorfiets klopt je kenteken niet meer.', a: true, u: 'Een opgevoerde snorfiets gaat harder dan mag. Dan klopt je kenteken niet meer en ben je niet goed verzekerd.' },
  ],
  '6M2': [
    { k: 'k1', t: 'wn', v: 'Een bromfiets mag op elk fietspad rijden.', a: false, u: 'Op een gewoon fietspad mag een bromfiets niet. Alleen als er een bord voor een fiets- en bromfietspad staat.' },
    { k: 'k3', t: 'wn', v: 'Een snorfiets mag hoogstens 25 km per uur.', a: true, u: 'Een snorfiets heeft een blauw kenteken en mag hoogstens 25 km per uur.' },
  ],
};
for (const [ld, lijst] of Object.entries(DUN2)) EXTRA[ld] = (EXTRA[ld] || []).concat(lijst);

for (const [ld, lijst] of Object.entries(EXTRA)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);
