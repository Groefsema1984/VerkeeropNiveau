/* ===== Groep 8 uitgebreid (kwaliteitsslag stap 2, 12-12-2026) =====
   Groep 8 had de minste vragen (79). Hier komen er vragen bij zonder meerkeuze: invullen, waar/niet waar, meer goede
   antwoorden en volgorde. Zelfde opbouw als VARIA (zie inhoud-varia.js). Feiten: RVV 1990, ProRail, VVN. */
const GROEP8 = {
  '4F1': [
    { k: 'z1', t: 'wn', v: 'Een fietstunnel of kruispunt met verkeerslichten is vaak veiliger dan een druk kruispunt zonder lichten.', a: true, u: 'Bij lichten of in een tunnel zoek je zelf geen gat in het verkeer. Dat is veiliger, ook als het iets omfietsen is.' },
    { k: 'z2', t: 'in', v: 'Je fietst in het donker naar school. Wat moet er voor en achter op je fiets aan?', sub: 'Typ één woord.', a: ['licht', 'lampen', 'lampjes', 'verlichting', 'je licht', 'fietslampen', 'de lampen'], getal: false, u: 'Je licht moet aan: voor een witte of gele lamp, achter een rode.' },
    { k: 'z3', t: 'mm', v: 'Je fietst met een vriend naar school. Wat mag? Kies alles wat klopt.', o: ['Met zijn tweeën naast elkaar fietsen', 'Even stoppen op een veilige plek', 'Met zijn drieën naast elkaar fietsen', 'Bellen met je telefoon in je hand'], a: [0, 1], u: 'Met twee naast elkaar mag, met drie niet. Een telefoon in je hand op de fiets is verboden.' },
    { k: 'z4', t: 'wn', v: 'In de spits is het drukker. Dan is het slim om iets eerder weg te gaan.', a: true, u: 'Met wat extra tijd hoef je niet te haasten. Wie haast heeft, neemt meer risico.' },
    { k: 'z5', t: 'in', v: 'Je nieuwe school is 6 kilometer verderop. Je fietst 15 kilometer per uur. Hoeveel minuten fiets je?', eenheid: 'minuten', a: ['24', '24 minuten', '24 min'], u: '15 kilometer in 60 minuten is 1 kilometer in 4 minuten. 6 kilometer duurt dus 6 × 4 = 24 minuten.' },
    { k: 'z6', t: 'in', v: 'Je moet om 8.30 uur op school zijn. Je fietst 20 minuten en rekent 5 minuten extra. Hoe laat ga je weg?', sub: 'Bijvoorbeeld 7.50', a: ['8.05', '8:05', '08.05', '08:05', '8.05 uur', 'vijf over acht', '5 over 8'], getal: false, u: '20 + 5 = 25 minuten. 25 minuten voor 8.30 uur is 8.05 uur.' },
  ],
  '4F2': [
    { k: 'z1', t: 'in', v: 'Reflecterende kleding helpt pas als er … op schijnt.', sub: 'Typ één woord.', a: ['licht', 'een lamp', 'lamp', 'koplampen'], getal: false, u: 'Een reflector geeft zelf geen licht. Hij kaatst het licht van koplampen terug. Daarom heb je ook een lamp nodig.' },
    { k: 'z2', t: 'mm', v: 'Wat moet je in het donker hebben als je fietst? Kies alles wat klopt.', o: ['Een witte of gele lamp voor', 'Een rode lamp achter', 'Een rode reflector achter', 'Een knipperende lamp'], a: [0, 1, 2], u: 'Voor wit of geel licht, achter rood licht en een rode reflector. Een lamp die knippert mag niet.' },
    { k: 'z3', t: 'in', v: 'Het vriest en de weg is nat. Wat kan er dan op de weg liggen?', sub: 'Typ één woord.', a: ['ijs', 'ijzel', 'gladheid', 'rijp', 'een laagje ijs'], getal: false, u: 'Als het vriest, wordt nat wegdek ijs. Dan is het spiegelglad, vooral op bruggen.' },
    { k: 'z4', t: 'mk', v: 'Waar is je remweg het langst?', o: ['Op nat blad', 'Op droog asfalt', 'Op droge klinkers'], a: 0, u: 'Nat blad is glad. Je remweg wordt veel langer. Rem eerder en rustiger.' },
    { k: 'z5', t: 'in', v: 'Op een droge weg is je remweg 5 meter. Op een gladde weg is hij twee keer zo lang. Hoeveel meter is dat?', eenheid: 'meter', a: ['10'], u: 'Twee keer 5 meter is 10 meter. Houd bij gladheid dus veel meer afstand.' },
    { k: 'z6', t: 'mm', v: 'Het mist. Wat doe je? Kies alles wat klopt.', o: ['Je lampen aan', 'Langzamer fietsen', 'Meer afstand houden', 'Je muziek harder zetten'], a: [0, 1, 2], u: 'In de mist zie je minder en word je slechter gezien. Lampen aan, rustig aan en meer afstand.' },
    { k: 'z7', t: 'wn', v: 'In het donker ziet een automobilist een fietser zonder licht vaak pas heel laat.', a: true, u: 'Zonder licht zie je een fietser in het donker pas van dichtbij. Dan is er weinig tijd om te remmen.' },
  ],
  '4S1': [
    { k: 'z1', t: 'mm', v: 'Wanneer mag je je telefoon gebruiken? Kies alles wat klopt.', o: ['Als je stilstaat op een veilige plek', 'Als hij in een houder zit voor de route', 'Als je even met één hand fietst', 'Als je bij rood wacht, met hem in je hand'], a: [0, 1], u: 'Stilstaan buiten het verkeer mag, en een route bekijken in een houder ook. Vasthouden mag niet zolang je meedoet in het verkeer, ook niet bij rood.' },
    { k: 'z2', t: 'in', v: 'Je let niet op de weg, omdat je met iets anders bezig bent. Hoe heet dat? Af…', a: ['afleiding', 'afgeleid', 'afgeleid zijn'], getal: false, u: 'Dat heet afleiding. Een telefoon is de bekendste, maar ook muziek of kletsen kan je afleiden.' },
    { k: 'z3', t: 'wn', v: 'Met een koptelefoon en harde muziek hoor je een ambulance soms te laat.', a: true, u: 'Harde muziek in allebei je oren dempt geluiden van buiten. Dan hoor je een sirene of een bel te laat.' },
    { k: 'z4', t: 'volg', v: 'Er komt een belangrijk appje binnen terwijl je fietst. Zet in de goede volgorde.', o: ['Rustig verder fietsen', 'Een veilige plek zoeken om te stoppen', 'Stilstaan en dan pas kijken'], u: 'Eerst blijf je opletten. Dan zoek je een veilige plek. Pas als je stilstaat, kijk je op je telefoon.' },
    { k: 'z5', t: 'wn', v: 'Kletsen met een vriend naast je kan je ook afleiden.', a: true, u: 'Ook een gesprek trekt je aandacht weg van de weg. Blijf om je heen kijken.' },
    { k: 'z6', t: 'wn', v: 'Fietsen met een telefoon in je hand kan een boete opleveren.', a: true, u: 'Sinds 2019 is het verboden om op de fiets een telefoon vast te houden. De politie kan je een boete geven.' },
  ],
  '4S2': [
    { k: 'z1', t: 'mk', v: 'Bij de spoorwegovergang knipperen de rode lichten. Wat doe je?', o: ['Je blijft wachten', 'Je steekt snel over', 'Je kijkt en dan ga je'], a: 0, u: 'Knipperen de rode lichten? Dan komt er een trein. Je wacht tot de lichten uit zijn en de bomen open.' },
    { k: 'z2', t: 'volg', v: 'Je gaat met de trein. Zet in de goede volgorde.', o: ['Inchecken', 'Achter de lijn wachten', 'Mensen laten uitstappen', 'Instappen'], u: 'Eerst inchecken, dan wachten achter de lijn. Als de trein stopt, laat je eerst iedereen uitstappen.' },
    { k: 'z3', t: 'mm', v: 'Wat doe je in de bus? Kies alles wat klopt.', o: ['Gaan zitten of je goed vasthouden', 'Je tas niet in het gangpad zetten', 'Tijdens het rijden bij de chauffeur gaan praten', 'Op de trap bij de deur staan'], a: [0, 1], u: 'Een bus remt soms hard. Zit of houd je vast, en houd het gangpad vrij. De chauffeur moet zich op de weg richten.' },
    { k: 'z4', t: 'in', v: 'Er komt een trein. Wat gaat er dicht bij de spoorwegovergang? Typ één woord.', sub: 'Spoor…', a: ['spoorbomen', 'bomen', 'slagbomen', 'spoorboom'], getal: false, u: 'De spoorbomen gaan dicht en de lichten knipperen. Wacht tot de bomen open zijn en de lichten uit.' },
    { k: 'z5', t: 'wn', v: 'Je mag pas over het spoor als de spoorbomen open zijn en de lichten uit.', a: true, u: 'Soms komt er nog een tweede trein. Pas als de bomen open zijn en de lichten uit zijn, ga je.' },
    { k: 'z6', t: 'in', v: 'Een trein die 140 km per uur rijdt, heeft een lange remweg. Is dat ongeveer 100 meter of 1000 meter?', eenheid: 'meter', a: ['1000', '1.000', 'duizend'], u: 'Een trein heeft wel een kilometer nodig om te stoppen. Als de machinist jou ziet, is het te laat.' },
    { k: 'z7', t: 'wn', v: 'Op het perron kan een trein voorbijkomen die niet stopt. Daarom wacht je achter de lijn.', a: true, u: 'Een trein die doorrijdt, trekt veel wind mee. Achter de lijn sta je veilig.' },
  ],
  '4S3': [
    { k: 'z1', t: 'in', v: 'Naast een vrachtwagen is een plek waar de chauffeur jou niet kan zien. Hoe heet die plek? De dode …', a: ['hoek'], getal: false, u: 'Dat is de dode hoek. Rechts naast en vlak voor de cabine ziet de chauffeur jou niet.' },
    { k: 'z2', t: 'wn', v: 'Zie jij de spiegels van de chauffeur? Dan ziet de chauffeur jou ook zeker.', a: false, u: 'Ook als jij de spiegels ziet, kan de chauffeur jou missen. Blijf uit de dode hoek, achter de vrachtwagen.' },
    { k: 'z3', t: 'volg', v: 'Je staat bij rood. Een vrachtwagen komt naast je staan. Zet in de goede volgorde.', o: ['Achter de vrachtwagen gaan staan', 'Wachten tot hij de bocht heeft gemaakt', 'Pas daarna verder fietsen'], u: 'Achter de vrachtwagen ben je uit de dode hoek. Laat hem eerst gaan.' },
    { k: 'z4', t: 'in', v: 'Een vrachtwagen met aanhanger is soms wel 18 meter lang. Hoeveel fietsen van 2 meter is dat achter elkaar?', eenheid: 'fietsen', a: ['9'], u: '18 : 2 = 9. Een vrachtwagen is dus zo lang als 9 fietsen achter elkaar. Daarom heeft hij in een bocht zoveel ruimte nodig.' },
    { k: 'z5', t: 'mm', v: 'Je fietst langs een vuilniswagen die stilstaat. Waar let je op? Kies alles wat klopt.', o: ['Mensen die achter de wagen lopen', 'Dat hij achteruit kan rijden', 'Dat hij altijd blijft staan', 'Dat de chauffeur jou zeker ziet'], a: [0, 1], u: 'Bij een vuilniswagen lopen mensen heen en weer, en hij rijdt soms achteruit. Fiets er rustig en met afstand langs.' },
  ],
  '4V1': [
    { k: 'z1', t: 'wn', v: 'Bij haaientanden geef je voorrang aan verkeer van links én van rechts.', a: true, u: 'Haaientanden betekenen: voorrang verlenen aan al het verkeer op de andere weg, van beide kanten.' },
    { k: 'z2', t: 'in', v: 'Een kruispunt zonder borden, strepen of lichten. Van welke kant gaat het verkeer voor? Van …', a: ['rechts', 'rechts af', 'de rechterkant'], getal: false, u: 'Op een gelijkwaardig kruispunt gaat verkeer van rechts voor.' },
    { k: 'z3', t: 'mm', v: 'Jij komt van een uitrit. Wie moet je voor laten gaan? Kies alles wat klopt.', o: ['Voetgangers op de stoep', 'Fietsers op het fietspad', 'Auto\'s op de weg', 'Niemand, als jij van rechts komt'], a: [0, 1, 2], u: 'Wie van een uitrit komt, laat iedereen voorgaan. Ook als je van rechts komt.' },
    { k: 'z4', t: 'wn', v: 'Een agent die het verkeer regelt, gaat voor verkeerslichten en borden.', a: true, u: 'Wat een agent aangeeft, gaat voor alles. Daarna komen de verkeerslichten, dan de borden en dan de gewone regels.' },
    { k: 'z5', t: 'volg', v: 'Wat gaat voor? Zet in de goede volgorde, van belangrijkst naar minst belangrijk.', o: ['Wat een agent aangeeft', 'Verkeerslichten', 'Verkeersborden', 'De gewone verkeersregels'], u: 'Agent, lichten, borden, regels. Staat het licht op groen, maar geeft de agent stop? Dan stop je.' },
    { k: 'z6', t: 'wn', v: 'Een ambulance met zwaailicht en sirene laat je altijd voorgaan.', a: true, u: 'Een ambulance, brandweer of politie met zwaailicht en sirene laat je altijd voorgaan. Maak ruimte.' },
  ],
  // klas 3-4: snorfiets, bromfiets en rijbewijs AM had maar 12 vragen (Sander 12-12: steeds dezelfde vraag)
  '6M1': [
    { k: 'z1', t: 'pl', v: 'Langs de weg staat het bord fiets- en bromfietspad. Waar rijd je met je brommer?', beelden: [{ weg: { fietspad: true, borden: [{ x: 40, y: 190, sc: .34, id: 'fiets-bromfietspad' }], wie: [{ soort: 'brommer', x: 200, baan: 'fietspad', jij: true }, { soort: 'auto', x: 300, baan: 'rechts' }] } }, { weg: { fietspad: true, borden: [{ x: 40, y: 190, sc: .34, id: 'fiets-bromfietspad' }], wie: [{ soort: 'brommer', x: 200, baan: 'rechts', jij: true }, { soort: 'auto', x: 300, baan: 'links', richting: 'w' }] } }], a: 0, u: 'Het blauwe bord met fiets en brommer betekent: hier moeten fietsers en brommers rijden.' },
    { k: 'z2', t: 'wn', v: 'Heeft je brommer een duozitting? Dan mag er iemand achterop. Die draagt ook een helm.', a: true, u: 'Waar. Op een brommer draagt ook de passagier een helm.' },
    { k: 'z3', t: 'wn', v: 'Je mag je brommer opvoeren, zodat hij harder kan.', a: false, u: 'Niet waar. Opvoeren is verboden. Een brommer mag niet harder kunnen dan de wet toestaat.' },
    { k: 'z4', t: 'mm', v: 'Je gaat op je brommer naar school. Wat moet? Kies alles wat klopt.', o: ['Je rijbewijs bij je hebben', 'Een helm op', 'Een fietsbel op je stuur', 'Een reflecterend hesje aan'], a: [0, 1], u: 'Je rijbewijs heb je bij je en je draagt een helm. Een bel of hesje is niet verplicht.' },
    { k: 'z5', t: 'volg', v: 'Zet in de goede volgorde: zo krijg je je rijbewijs AM.', o: ['Het theorie-examen halen', 'Het praktijkexamen halen', 'Je rijbewijs aanvragen bij de gemeente'], u: 'Eerst theorie, dan het praktijkexamen. Daarna vraag je je rijbewijs aan bij de gemeente.' },
    { k: 'z6', t: 'wn', v: 'Op je brommer mag je je telefoon niet in je hand houden.', a: true, u: 'Waar. Een telefoon vasthouden mag niet, ook niet op een fiets of brommer.' },
    { k: 'z7', t: 'wn', v: 'Een brommer heeft een kenteken nodig.', a: true, u: 'Waar. Een bromfiets heeft een geel kenteken, een snorfiets een blauw.' },
  ],
};
for (const [ld, lijst] of Object.entries(GROEP8)) VARIA[ld] = (VARIA[ld] || []).concat(lijst);
