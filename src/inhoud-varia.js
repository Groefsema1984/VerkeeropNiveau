/* ===== Vragen van andere soorten, zodat oefenen niet eentonig wordt =====
   t: wn waar/niet waar (a: true/false) · mm meer goede antwoorden (a: lijst) · in invullen (a: goede antwoorden als tekst)
      volg goede volgorde (o staat al goed, de app schudt) · klik tik op de tekening (a: letter)
   Kruispuntvragen krijgen hun afwisseling vanzelf (zie maakVoorrangVragen). */
const WEG_DODEHOEK = { weg: { fietspad: true, dodehoek: true, wie: [{ soort: 'vrachtwagen', x: 160, baan: 'rechts' }, { l: 'A', soort: 'fiets', x: 205, baan: 'fietspad' }, { l: 'B', soort: 'fiets', x: 50, baan: 'fietspad' }] } };
const VARIA = {
  // ---------- niveau 1 ----------
  '1L1': [
    { k: 'x1', t: 'wn', v: 'Is er geen stoep? Dan loop je het liefst aan de linkerkant van de weg.', a: true, u: 'Links lopen is het fijnst: dan zie je de auto\'s die naar je toe komen.' },
    { k: 'x2', t: 'mm', v: 'Waar mag je spelen?', o: ['Op het schoolplein', 'In een woonerf', 'In de speeltuin', 'Op een drukke straat'], a: [0, 1, 2], u: 'Op een drukke straat speel je niet. In een woonerf rijdt iedereen stapvoets, daar mag het wel.' },
    { k: 'x3', t: 'klik', v: 'Tik op het kind dat op de goede plek loopt.', wat: 'het goede kind', beeld: { weg: { wie: [{ l: 'A', soort: 'voetganger', x: 110, baan: 'stoep', richting: 'o' }, { l: 'B', soort: 'voetganger', x: 260, baan: 'rechts', richting: 'o' }, { soort: 'auto', x: 340, baan: 'links', richting: 'w' }] } }, a: 'A', u: 'A loopt op de stoep. B loopt op de straat, tussen de auto\'s. Dat is gevaarlijk.' },
  ],
  '1L2': [
    { k: 'x1', t: 'volg', v: 'Zet de stappen voor het oversteken in de goede volgorde.', o: ['Zoek een plek waar je goed kunt kijken', 'Stop bij de stoeprand', 'Kijk links, rechts en weer links', 'Steek recht over en blijf kijken'], u: 'Eerst een goede plek, dan stoppen, dan kijken en luisteren. Pas als de weg vrij is, steek je recht over.' },
    { k: 'x2', t: 'wn', v: 'Tussen twee geparkeerde auto\'s mag je best oversteken, als je maar goed kijkt.', a: false, u: 'Tussen geparkeerde auto\'s zie jij het verkeer niet goed, en de auto\'s zien jou niet. Zoek een betere plek.' },
    { k: 'x3', t: 'in', v: 'Bij de stoeprand kijk je eerst naar links, dan naar rechts en dan nog een keer naar …', a: ['links'], getal: false, u: 'Links, rechts en weer links. Het verkeer van links komt het dichtst bij jou langs.' },
    { k: 'x4', t: 'klik', v: 'Tik op het kind dat op een gevaarlijke plek wil oversteken.', wat: 'het kind op de gevaarlijke plek', beeld: { weg: { parkeren: true, wie: [{ soort: 'auto', x: 140, baan: 'parkeer', kleur: '#6544B8' }, { soort: 'auto', x: 210, baan: 'parkeer', kleur: '#127F76' }, { l: 'A', soort: 'voetganger', x: 175, baan: 'stoep', richting: 'n' }, { l: 'B', soort: 'voetganger', x: 340, baan: 'stoep', richting: 'n' }] } }, a: 'A', u: 'A staat tussen geparkeerde auto\'s. B staat op een plek waar hij alles goed kan zien.' },
  ],
  '1L3': [
    { k: 'x1', t: 'wn', v: 'Op een zebrapad kun je zonder kijken oversteken, want de auto\'s moeten stoppen.', a: false, u: 'Auto\'s moeten stoppen, maar niet iedereen doet het. Kijk altijd eerst of ze echt stoppen.' },
    { k: 'x2', t: 'mm', v: 'Wie moeten jou laten oversteken op een zebrapad?', o: ['Auto\'s', 'Fietsers', 'Brommers', 'Een tram'], a: [0, 1, 2], u: 'Auto\'s, fietsers en brommers moeten stoppen. Een tram hoeft dat niet: die kan niet snel stoppen. Pas dus extra op bij trams.' },
    { k: 'x3', t: 'in', v: 'Welke kleur heeft het voetgangerslicht als je mag oversteken?', a: ['groen'], getal: false, u: 'Bij groen mag je oversteken. Kijk ook dan eerst of afslaande auto\'s jou laten gaan.' },
  ],
  '1S1': [
    { k: 'x1', t: 'wn', v: 'Reflectoren lichten overdag in de zon het beste op.', a: false, u: 'Reflectoren lichten op als er licht van een lamp op schijnt. Ze werken dus in het donker.' },
    { k: 'x2', t: 'mm', v: 'Wat helpt om in het donker gezien te worden?', o: ['Reflectoren', 'Lichte kleren', 'Een hesje met reflecterende strepen', 'Een zwarte jas'], a: [0, 1, 2], u: 'Licht en reflecterend valt op. Een zwarte jas zie je in het donker bijna niet.' },
    { k: 'x3', t: 'klik', v: 'Het is donker. Tik op de fietser die het slechtst te zien is.', wat: 'de fietser die je slecht ziet', beeld: { weg: { nacht: true, fietspad: true, wie: [{ l: 'A', soort: 'fiets', x: 110, baan: 'fietspad', licht: true }, { l: 'B', soort: 'fiets', x: 270, baan: 'fietspad' }] } }, a: 'B', u: 'B heeft geen licht aan. In het donker zien auto\'s hem bijna niet.' },
  ],
  '1S2': [
    { k: 'x1', t: 'wn', v: 'Op de achterbank hoef je geen gordel om.', a: false, u: 'Ook op de achterbank doe je altijd je gordel om, ook bij een kort ritje.' },
    { k: 'x2', t: 'in', v: 'Tot welke lengte zit je in de auto op een kinderzitje of zitverhoger?', sub: 'Tot … meter', eenheid: 'meter', a: ['1,35', '1.35'], u: 'Ben je kleiner dan 1,35 meter? Dan zit je op een kinderzitje of zitverhoger. Dan zit de gordel goed.' },
    { k: 'x3', t: 'volg', v: 'Je gaat met de auto naar school. Zet in de goede volgorde.', o: ['Instappen aan de kant van de stoep', 'Je gordel omdoen', 'Wachten tot de auto stilstaat bij school', 'Uitstappen aan de kant van de stoep'], u: 'De gordel gaat om voordat jullie wegrijden. Uitstappen doe je pas als de auto stilstaat, aan de kant van de stoep.' },
  ],
  '1F1': [
    { k: 'x1', t: 'mm', v: 'Wat moet er op je fiets zitten?', o: ['Een bel', 'Remmen die het goed doen', 'Een rode reflector achter', 'Een toeter'], a: [0, 1, 2], u: 'Een bel, goede remmen en reflectoren horen op elke fiets. Een toeter hoeft niet.' },
    { k: 'x2', t: 'in', v: 'Welke kleur heeft de lamp achter op je fiets?', a: ['rood'], getal: false, u: 'Achter zit een rode lamp. Voor zit een witte of gele lamp.' },
    { k: 'x3', t: 'wn', v: 'Op je trappers zitten gele reflectoren.', a: true, u: 'Gele reflectoren op de trappers zie je van voren en van achteren goed als je fietst.' },
  ],
  '1B1': [
    { k: 'x1', t: 'wn', v: 'Een rond blauw bord zegt wat je moet doen.', a: true, u: 'Rond en blauw: dat moet. Rond met een rode rand: dat mag niet.' },
    { k: 'x2', t: 'mm', v: 'Welke borden waarschuwen je? Kies ze allemaal.', o: ['bord:let-op-kinderen', 'bord:let-op-zebra', 'bord:fietspad', 'bord:verboden-fietsers'], a: [0, 1], u: 'Waarschuwingsborden zijn driehoekig met een rode rand.' },
    { k: 'x3', t: 'in', v: 'Welke vorm heeft een bord dat je waarschuwt?', a: ['driehoek', 'driehoekig', 'een driehoek', 'driehoeken'], getal: false, u: 'Een driehoek met een rode rand zegt: let op!' },
  ],
  // ---------- niveau 2 ----------
  '2F1': [
    { k: 'x1', t: 'wn', v: 'Als het rustig is, mag je met drie naast elkaar fietsen.', a: false, u: 'Met z\'n tweeën naast elkaar mag, als je niemand hindert. Met drie naast elkaar mag nooit.' },
    { k: 'x2', t: 'in', v: 'Met hoeveel mensen mag je hoogstens naast elkaar fietsen?', a: ['2', 'twee'], u: 'Twee naast elkaar mag, als je anderen niet hindert.' },
    { k: 'x3', t: 'klik', v: 'Er is een fietspad. Tik op de fietser die op de goede plek fietst.', wat: 'de goede fietser', beeld: { weg: { fietspad: true, borden: [{ id: 'fietspad', x: 30 }], wie: [{ l: 'A', soort: 'fiets', x: 120, baan: 'fietspad' }, { l: 'B', soort: 'fiets', x: 230, baan: 'rechts', dy: 10 }, { l: 'C', soort: 'fiets', x: 330, baan: 'stoep' }] } }, a: 'A', u: 'Met het blauwe bord moet je op het fietspad fietsen. Op de rijbaan en de stoep hoor je niet.' },
  ],
  '2F2': [
    { k: 'x1', t: 'volg', v: 'Je gaat linksaf. Zet in de goede volgorde.', o: ['Achterom kijken', 'Je linkerhand uitsteken', 'Een stukje naar het midden van de weg gaan', 'Tegemoetkomend verkeer dat rechtdoor gaat laten gaan', 'Met twee handen aan het stuur afslaan'], u: 'Eerst kijken, dan je hand uit, voorsorteren, verkeer laten gaan en met twee handen afslaan.' },
    { k: 'x2', t: 'wn', v: 'Je houdt je hand uit terwijl je de bocht maakt.', a: false, u: 'Voordat je afslaat, pak je je stuur weer met twee handen. Dan heb je je fiets goed onder controle.' },
    { k: 'x3', t: 'mm', v: 'Wat doe je voordat je rechtsaf slaat?', o: ['Achterom kijken', 'Je rechterhand uitsteken', 'Je linkerhand uitsteken', 'Hard bellen'], a: [0, 1], u: 'Rechtsaf: je kijkt achterom en steekt je rechterhand uit.' },
  ],
  '2B1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag je hier hoogstens?', beeld: { bord: 'max30' }, eenheid: 'km per uur', a: ['30'], u: 'Het getal in een rond bord met een rode rand is de hoogste snelheid.' },
    { k: 'x2', t: 'wn', v: 'Een rond bord met een rode rand vertelt wat je moet doen.', a: false, u: 'Rond met een rode rand betekent: dat mag niet. Blauwe ronde borden zeggen wat moet.' },
    { k: 'x3', t: 'mm', v: 'Welke borden zeggen wat niet mag? Kies ze allemaal.', o: ['bord:verboden-fietsers', 'bord:inrijden-verboden', 'bord:fietspad', 'bord:rechtdoor'], a: [0, 1], u: 'Verbodsborden hebben rood. Blauwe ronde borden zijn gebodsborden: dat moet.' },
  ],
  '2B2': [
    { k: 'x1', t: 'volg', v: 'Het verkeerslicht springt van groen naar rood. Welke kleuren zie je na elkaar?', o: ['Groen', 'Oranje', 'Rood'], u: 'Na groen komt oranje (geel) en daarna rood.' },
    { k: 'x2', t: 'wn', v: 'Knippert het oranje licht? Dan gelden de gewone voorrangsregels.', a: true, u: 'Een knipperend oranje licht zegt: let extra op. Wie voorrang heeft, bepalen de borden en de gewone regels.' },
    { k: 'x3', t: 'klik', v: 'Tik op wie nu mag rijden.', wat: 'wie mag rijden', beeld: { kruis: { soort: 'gelijk', lichten: { z: 'rood', n: 'rood', w: 'groen', o: 'groen' }, wie: [{ l: 'A', soort: 'auto', van: 'z', naar: 'rd', kleur: '#2F6FB3' }, { l: 'B', soort: 'fiets', van: 'w', naar: 'rd', kleur: '#E0322F' }] } }, a: 'B', u: 'B heeft groen licht. A heeft rood en wacht voor de streep.' },
  ],
  '2V1': [
    { k: 'x1', t: 'wn', v: 'Op een gelijkwaardig kruispunt gaat een fietser van rechts voor een auto.', a: true, u: 'Rechts gaat voor geldt voor iedereen: ook een fietser van rechts gaat voor.' },
    { k: 'x2', t: 'in', v: 'Op een kruispunt zonder borden, haaientanden of lichten gaat verkeer van … voor.', a: ['rechts'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
  ],
  '2V2': [
    { k: 'x1', t: 'wn', v: 'De punten van de haaientanden wijzen naar wie voorrang moet geven.', a: true, u: 'Wijzen de punten naar jou? Dan moet jij voorrang geven.' },
    { k: 'x2', t: 'mm', v: 'Waaraan zie je dat jij voorrang moet geven?', o: ['Haaientanden voor je op de weg', 'Een bord met een omgekeerde driehoek', 'Een stopbord', 'Een blauw bord met een fiets'], a: [0, 1, 2], u: 'Haaientanden, het bord met de omgekeerde driehoek en het stopbord betekenen allemaal: voorrang geven.' },
  ],
  '2S1': [
    { k: 'x1', t: 'wn', v: 'Als je met de klas fietst, let alleen de begeleider op het verkeer.', a: false, u: 'De begeleider zegt wat de groep doet, maar je let ook zelf op het verkeer.' },
    { k: 'x2', t: 'mm', v: 'Wat doe je als je met de klas fietst?', o: ['Twee naast elkaar fietsen', 'Afstand houden van de fiets voor je', 'Luisteren naar de begeleider', 'Met z\'n drieën naast elkaar fietsen'], a: [0, 1, 2], u: 'Twee naast elkaar, afstand houden en luisteren. Drie naast elkaar mag niet.' },
  ],
  // ---------- niveau 3 ----------
  '3B1': [
    { k: 'x1', t: 'wn', v: 'Bij een stopbord mag je doorrijden als er niemand aankomt.', a: false, u: 'Bij een stopbord moet je altijd helemaal stilstaan, ook als er niemand aankomt.' },
    { k: 'x2', t: 'mm', v: 'Welke borden geven informatie? Kies ze allemaal.', o: ['bord:doodlopend', 'bord:bushalte', 'bord:stop', 'bord:inhaalverbod'], a: [0, 1], u: 'Blauwe rechthoekige borden geven informatie, zoals een doodlopende weg of een bushalte.' },
    { k: 'x3', t: 'in', v: 'Je ziet een bord met een omgekeerde driehoek. Je moet voorrang …', a: ['geven', 'verlenen'], getal: false, u: 'Het bord met de omgekeerde driehoek betekent: voorrang geven (verlenen).' },
  ],
  '3V1': [
    { k: 'x1', t: 'wn', v: 'Komen twee auto\'s recht tegenover elkaar, dan gaat linksaf voor rechtdoor.', a: false, u: 'Het is andersom: rechtdoor gaat voor linksaf.' },
  ],
  '3V2': [
    { k: 'x1', t: 'wn', v: 'Kom je uit een uitrit, dan laat je ook verkeer van links voorgaan.', a: true, u: 'Uit een uitrit laat je iedereen voorgaan, van links en van rechts.' },
    { k: 'x2', t: 'mm', v: 'Wie laat je altijd voorgaan?', o: ['Een ambulance met zwaailicht en sirene', 'Een brandweerauto met zwaailicht en sirene', 'Een politieauto met zwaailicht en sirene', 'Een vuilniswagen'], a: [0, 1, 2], u: 'Hulpdiensten met blauw zwaailicht en sirene gaan altijd voor.' },
  ],
  '3S1': [
    { k: 'x1', t: 'klik', v: 'Tik op de fietser die in de dode hoek staat.', wat: 'de fietser in de dode hoek', beeld: WEG_DODEHOEK, a: 'A', u: 'A staat rechts naast de cabine: daar kan de chauffeur hem niet zien. B blijft er netjes achter.' },
    { k: 'x2', t: 'wn', v: 'Kun jij de chauffeur niet zien in zijn spiegel? Dan ziet hij jou ook niet.', a: true, u: 'Zie je zijn gezicht niet in de spiegel, dan sta je in de dode hoek.' },
    { k: 'x3', t: 'mm', v: 'Waar is het gevaarlijk om te staan bij een vrachtwagen?', o: ['Rechts naast de vrachtwagen', 'Vlak voor de vrachtwagen', 'Ruim achter de vrachtwagen', 'Aan de overkant van de straat'], a: [0, 1], u: 'Rechts naast en vlak voor de vrachtwagen is de dode hoek het grootst.' },
  ],
  '3S2': [
    { k: 'x1', t: 'volg', v: 'Wat bepaalt wie er mag? Zet van belangrijkst naar minst belangrijk.', o: ['De verkeersregelaar', 'De verkeerslichten', 'De borden', 'De gewone verkeersregels'], u: 'Een verkeersregelaar gaat boven alles. Daarna de lichten, dan de borden en dan de gewone regels.' },
    { k: 'x2', t: 'wn', v: 'Naar de verkeersbrigadier bij school hoef je niet te luisteren.', a: false, u: 'De verkeersbrigadier helpt je veilig oversteken. Naar hem of haar luister je.' },
  ],
  '3F1': [
    { k: 'x1', t: 'wn', v: 'Inhalen doe je aan de rechterkant.', a: false, u: 'Inhalen doe je links.' },
    { k: 'x2', t: 'mm', v: 'Wanneer haal je NIET in?', o: ['Vlak voor een kruispunt', 'Vlak voor een oversteekplaats', 'Als je niet ver genoeg vooruit kunt kijken', 'Op een recht, rustig fietspad'], a: [0, 1, 2], u: 'Op een recht, rustig fietspad kan inhalen veilig. Bij kruispunten, oversteekplaatsen en slecht zicht niet.' },
    { k: 'x3', t: 'volg', v: 'Je haalt een fietser in. Zet in de goede volgorde.', o: ['Achterom kijken', 'Richting aangeven', 'Links inhalen met ruimte', 'Weer rechts gaan fietsen'], u: 'Kijk eerst, geef je richting aan, haal links in met ruimte en ga daarna weer rechts fietsen.' },
  ],
  '3L1': [
    { k: 'x1', t: 'wn', v: 'Je stapt uit de bus. Je steekt meteen voor de bus langs over.', a: false, u: 'Wacht tot de bus weg is. Dan kun je de weg goed zien en zien anderen jou.' },
    { k: 'x2', t: 'volg', v: 'Je stapt uit de bus en moet oversteken. Zet in de goede volgorde.', o: ['Uitstappen', 'Wachten tot de bus weg is', 'Kijken naar links, rechts en weer links', 'Oversteken'], u: 'Eerst wacht je tot de bus weg is. Dan kijk je goed en steek je over.' },
  ],
  // ---------- niveau 4 ----------
  '4F1': [
    { k: 'x1', t: 'wn', v: 'De snelste route naar school is altijd de veiligste.', a: false, u: 'Een iets langere route over fietspaden en rustige wegen is vaak veiliger.' },
    { k: 'x2', t: 'mm', v: 'Wat maakt een schoolroute veiliger?', o: ['Fietspaden', 'Kruispunten met verkeerslichten', 'Rustige wegen', 'Zo kort mogelijk, ook door drukke straten'], a: [0, 1, 2], u: 'Fietspaden, lichten en rustige wegen maken je route veiliger.' },
    { k: 'x3', t: 'volg', v: 'Je bereidt je nieuwe schoolroute voor. Zet in de goede volgorde.', o: ['De route uitzoeken op de kaart', 'De route samen met je ouder fietsen', 'De lastige punten bespreken', 'Op de eerste schooldag op tijd weggaan'], u: 'Uitzoeken, oefenen, bespreken. En op tijd weg, want wie haast heeft, neemt meer risico.' },
  ],
  '4F2': [
    { k: 'x1', t: 'wn', v: 'Je fietslampen mogen knipperen.', a: false, u: 'Fietslampen mogen niet knipperen.' },
    { k: 'x2', t: 'mm', v: 'Waar kun je bij regen makkelijk uitglijden?', o: ['Natte bladeren', 'Tramrails', 'Witte strepen', 'Een stoeprand die je recht oprijdt'], a: [0, 1, 2], u: 'Natte bladeren, tramrails en witte strepen zijn glad. Rem eerder en rustiger.' },
  ],
  '4S1': [
    { k: 'x1', t: 'wn', v: 'Tijdens het fietsen je telefoon vasthouden is verboden.', a: true, u: 'Een telefoon vasthouden op de fiets is verboden. Je krijgt er een boete voor.' },
    { k: 'x2', t: 'mm', v: 'Je wilt een appje lezen. Wat is veilig?', o: ['Stoppen op een veilige plek', 'Wachten tot je er bent', 'Lezen terwijl je fietst', 'Snel lezen als het licht groen is'], a: [0, 1], u: 'Stop op een veilige plek of wacht tot je er bent.' },
  ],
  '4S2': [
    { k: 'x1', t: 'volg', v: 'Je gaat met de bus. Zet in de goede volgorde.', o: ['Op tijd bij de halte zijn', 'Wachten op een veilige afstand', 'Mensen eerst laten uitstappen', 'Instappen en inchecken'], u: 'Op tijd zijn, veilig wachten, eerst uitstappen laten en dan instappen.' },
    { k: 'x2', t: 'wn', v: 'Op het perron mag je over de lijn staan, zolang de trein er nog niet is.', a: false, u: 'Je blijft altijd achter de lijn. Een trein komt snel en zuigt lucht mee.' },
  ],
  '4S3': [
    { k: 'x1', t: 'wn', v: 'Een vrachtwagen die rechtsaf gaat, komt soms eerst een stukje naar links.', a: true, u: 'Hij maakt een grote bocht. Blijf achter hem en ga er niet rechts naast staan.' },
    { k: 'x2', t: 'mm', v: 'Wat heeft een vrachtwagen?', o: ['Een lange remweg', 'Een grote dode hoek', 'Een grote bocht bij afslaan', 'Een korte remweg'], a: [0, 1, 2], u: 'Een vrachtwagen is zwaar en lang: lange remweg, grote dode hoek en een grote bocht.' },
  ],
  '4V1': [
    { k: 'x1', t: 'wn', v: 'Twijfel je of iemand je voorrang geeft? Dan rijd je toch door, want jij hebt voorrang.', a: false, u: 'Twijfel je, ga dan niet. Voorrang heb je niet als de ander hem niet geeft.' },
  ],
  // ---------- niveau 5 ----------
  '5F1': [
    { k: 'x1', t: 'in', v: 'Tot welke snelheid helpt de motor van een e-bike je trappen?', eenheid: 'km per uur', a: ['25'], u: 'Een e-bike helpt tot 25 km per uur. Voor de wet is het dan een gewone fiets.' },
    { k: 'x2', t: 'in', v: 'Hoe oud moet je zijn om op een speed pedelec te rijden?', eenheid: 'jaar', a: ['16'], u: 'Een speed pedelec is een bromfiets: je moet 16 zijn en een rijbewijs AM hebben.' },
    { k: 'x3', t: 'mm', v: 'Wat heb je nodig voor een speed pedelec?', o: ['Rijbewijs AM', 'Een helm', 'Een geel kenteken', 'Rijbewijs B'], a: [0, 1, 2], u: 'Rijbewijs AM, een helm en een geel kenteken. Een autorijbewijs (B) is niet nodig.' },
    { k: 'x4', t: 'wn', v: 'Een fatbike met gashendel, waarmee je zonder trappen kunt rijden, is voor de wet een gewone fiets.', a: false, u: 'Rijdt hij zonder trappen, dan is het een brommer. Zonder kenteken en rijbewijs mag je er niet mee de weg op.' },
  ],
  '5S1': [
    { k: 'x1', t: 'wn', v: 'In een groep neem je sneller risico\'s dan alleen.', a: true, u: 'Groepsdruk is sterk. Weet dat van jezelf, dan kun je er beter mee omgaan.' },
    { k: 'x2', t: 'mm', v: 'Je vrienden willen met z\'n vieren naast elkaar fietsen. Wat kun je doen?', o: ['Zeggen dat je achter ze gaat fietsen', 'Voorstellen om twee aan twee te fietsen', 'Gewoon meedoen, iedereen doet het', 'Op de stoep gaan fietsen'], a: [0, 1], u: 'Je eigen keuze maken mag altijd. Twee aan twee is veilig en mag.' },
  ],
  '5S2': [
    { k: 'x1', t: 'in', v: 'Hoeveel promille alcohol mag je hoogstens in je bloed hebben op de fiets?', eenheid: 'promille', a: ['0,5', '0.5'], u: 'Op de fiets is de grens 0,5 promille. Maar ook minder maakt je al trager.' },
    { k: 'x2', t: 'in', v: 'Vanaf welke leeftijd mag je alcohol kopen?', eenheid: 'jaar', a: ['18'], u: 'Onder de 18 mag je geen alcohol kopen.' },
    { k: 'x3', t: 'wn', v: 'Na het gebruik van drugs mag je gewoon fietsen. Het verbod geldt alleen voor auto\'s.', a: false, u: 'Met drugs mag je helemaal niet aan het verkeer deelnemen als bestuurder. Ook niet op de fiets.' },
  ],
  '5S3': [
    { k: 'x1', t: 'volg', v: 'Je ziet een ongeluk met een gewonde. Zet in de goede volgorde.', o: ['Zorg dat je zelf veilig bent', 'Bel 112', 'Stel de gewonde gerust en houd hem warm', 'Wissel namen en adressen uit'], u: 'Eerst je eigen veiligheid, dan hulp inschakelen, dan helpen. Gegevens uitwisselen komt later.' },
    { k: 'x2', t: 'in', v: 'Welk nummer bel je bij een ongeluk met gewonden?', a: ['112'], u: '112 is het alarmnummer voor ambulance, brandweer en politie.' },
    { k: 'x3', t: 'mm', v: 'Wat doe je bij een gewonde?', o: ['Geruststellen', 'Warm houden', 'Niet onnodig verplaatsen', 'Snel overeind trekken'], a: [0, 1, 2], u: 'Gerust stellen, warm houden en niet verplaatsen als het niet nodig is.' },
  ],
  '5S4': [
    { k: 'x1', t: 'mm', v: 'Wie zijn kwetsbaar in het verkeer?', o: ['Voetgangers', 'Fietsers', 'Ouderen en kinderen', 'Vrachtwagenchauffeurs'], a: [0, 1, 2], u: 'Wie geen kooi om zich heen heeft of minder snel reageert, raakt bij een botsing het snelst gewond.' },
    { k: 'x2', t: 'wn', v: 'Verkeersregels zijn afspraken, zodat je weet wat de ander gaat doen.', a: true, u: 'Doordat iedereen dezelfde regels kent, weet je wat je van de ander kunt verwachten.' },
  ],
  '5B1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een auto meestal binnen de bebouwde kom?', eenheid: 'km per uur', a: ['50'], u: 'Meestal 50, maar steeds vaker 30. Dat staat dan op een bord.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een auto meestal buiten de bebouwde kom?', eenheid: 'km per uur', a: ['80'], u: 'Buiten de bebouwde kom is het meestal 80 km per uur.' },
    { k: 'x3', t: 'mm', v: 'Waar mogen fietsers en brommers NIET komen?', o: ['bord:autoweg', 'bord:autosnelweg', 'bord:erf', 'bord:max30'], a: [0, 1], u: 'Op een autoweg en een autosnelweg mogen geen fietsers en brommers.' },
    { k: 'x4', t: 'volg', v: 'Zet van langzaam naar snel: hoe hard mag een auto hier meestal?', o: ['Woonerf', 'Zone 30', 'Binnen de bebouwde kom', 'Buiten de bebouwde kom', 'Autosnelweg'], u: 'Woonerf: stapvoets. Dan 30, 50, 80 en op de autosnelweg het hardst.' },
  ],
  // ---------- niveau 6 ----------
  '6M1': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een snorfiets hoogstens?', eenheid: 'km per uur', a: ['25'], u: 'Een snorfiets (blauw kenteken) mag maximaal 25 km per uur.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een bromfiets hoogstens?', eenheid: 'km per uur', a: ['45'], u: 'Een bromfiets (geel kenteken) mag maximaal 45 km per uur.' },
    { k: 'x3', t: 'in', v: 'Vanaf welke leeftijd mag je het theorie-examen AM doen?', eenheid: 'jaar', a: ['15,5', '15.5', '15 en een half', 'vijftien en een half'], u: 'Theorie mag vanaf 15,5 jaar, rijden vanaf 16 jaar.' },
    { k: 'x4', t: 'mm', v: 'Wat is verplicht voor een snorfiets?', o: ['Rijbewijs AM', 'Een helm', 'Een WA-verzekering', 'Een geel kenteken'], a: [0, 1, 2], u: 'Rijbewijs AM, een helm (sinds 2023) en een verzekering. Een snorfiets heeft een blauw kenteken.' },
  ],
  '6M2': [
    { k: 'x1', t: 'in', v: 'Hoe hard mag een bromfiets binnen de bebouwde kom op het fiets- en bromfietspad?', eenheid: 'km per uur', a: ['30'], u: 'Binnen de bebouwde kom: 30 op het fiets- en bromfietspad, 45 op de rijbaan.' },
    { k: 'x2', t: 'in', v: 'Hoe hard mag een bromfiets buiten de bebouwde kom op het fiets- en bromfietspad?', eenheid: 'km per uur', a: ['40'], u: 'Buiten de bebouwde kom mag een bromfiets op het fiets- en bromfietspad 40.' },
    { k: 'x3', t: 'klik', v: 'Binnen de bebouwde kom. Er staat een bord voor een fietspad. Tik op de bromfiets (geel kenteken) die op de goede plek rijdt.', wat: 'de goede bromfiets', beeld: { weg: { fietspad: true, bebouwd: true, borden: [{ id: 'fietspad', x: 30 }], wie: [{ l: 'A', soort: 'brommer', x: 150, baan: 'rechts' }, { l: 'B', soort: 'brommer', x: 280, baan: 'fietspad' }] } }, a: 'A', u: 'Op een fietspad met alleen een fiets op het bord mag een bromfiets niet. Hij rijdt op de rijbaan.' },
  ],
  '6V1': [
    { k: 'x1', t: 'wn', v: 'Ga je afslaan, dan laat je fietsers die rechtdoor gaan op het fietspad naast de weg voorgaan.', a: true, u: 'Wie rechtdoor gaat op een fietspad naast de weg, gaat voor op wie afslaat.' },
    { k: 'x2', t: 'mm', v: 'Welke zijn bijzondere bewegingen?', o: ['Keren', 'Achteruitrijden', 'Wegrijden van een parkeerplaats', 'Rechtdoor rijden op een kruispunt'], a: [0, 1, 2], u: 'Bij een bijzondere beweging laat je al het andere verkeer eerst gaan.' },
  ],
  '6B1': [
    { k: 'x1', t: 'wn', v: 'Over een doorgetrokken streep mag je heen als het veilig is.', a: false, u: 'Een doorgetrokken streep mag je nooit over. Een onderbroken streep wel, als het veilig is.' },
    { k: 'x2', t: 'mm', v: 'Bij welke borden moet je voorrang verlenen?', o: ['bord:voorrang-geven', 'bord:stop', 'bord:voorrangsweg', 'bord:einde-voorrangsweg'], a: [0, 1], u: 'De omgekeerde driehoek en het stopbord: voorrang verlenen. Bij het stopbord ook stilstaan.' },
  ],
  '6M3': [
    { k: 'x1', t: 'in', v: 'Hoeveel seconden afstand houd je minstens tot je voorganger?', eenheid: 'seconden', a: ['2', 'twee'], u: 'Minstens twee seconden, en bij regen meer.' },
    { k: 'x2', t: 'in', v: 'Je rijdt twee keer zo hard. Hoeveel keer zo lang is je remweg ongeveer?', eenheid: 'keer', a: ['4', 'vier'], u: 'Twee keer zo hard is ongeveer vier keer zo\'n lange remweg.' },
    { k: 'x3', t: 'volg', v: 'Je ziet een kind bij een bal langs de weg. Zet in de goede volgorde.', o: ['Je ziet mogelijk gevaar', 'Je laat je gas los', 'Het kind loopt de weg op', 'Je remt'], u: 'Mogelijk gevaar: gas los. Wordt het gevaar echt: remmen.' },
    { k: 'x4', t: 'wn', v: 'Rijd je twee keer zo hard, dan is je remweg ongeveer twee keer zo lang.', a: false, u: 'De remweg wordt ongeveer vier keer zo lang.' },
  ],
  '6S1': [
    { k: 'x1', t: 'in', v: 'Hoeveel promille alcohol mag een beginnende bestuurder hoogstens in zijn bloed hebben?', eenheid: 'promille', a: ['0,2', '0.2'], u: 'De eerste vijf jaar na je rijbewijs is de grens 0,2 promille.' },
    { k: 'x2', t: 'wn', v: 'Een opgevoerde snorfiets mag, als je er maar niet harder dan 25 mee rijdt.', a: false, u: 'Opvoeren is verboden. Je kenteken klopt dan niet meer en je bent niet goed verzekerd.' },
    { k: 'x3', t: 'mm', v: 'Wat moet je brommer hebben om iemand achterop mee te nemen?', o: ['Een zitplaats voor de passagier', 'Voetsteunen', 'Een extra spiegel', 'Een tweede kenteken'], a: [0, 1], u: 'Iemand achterop mag alleen met een zitplaats en voetsteunen.' },
  ],
};
