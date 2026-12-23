# Verkeer op Niveau

Verkeer leren met korte lessen en oefenvragen, van groep 3 tot en met klas 4. Doorlopend van de basisschool naar het voortgezet onderwijs: van veilig oversteken via het verkeersexamen van groep 7 tot de theorie voor de brommer. Onderdeel van **Op Niveau**.

> **Live sinds 11-12-2026** op verkeeropniveau.nl (GitHub Pages, vindbaar). Nieuw materiaal gaat pas live na een groene keuring door Onderwijskwaliteit (zie KWALITEIT.md §7).

## Wat zit erin

| Niveau | Voor | Lessen |
|---|---|---|
| 1 | Groep 3 en 4 · Veilig lopen en meerijden | stoep en straat, oversteken, zebrapad en voetgangerslicht, zien en gezien worden, meerijden, je fiets in orde, eerste borden |
| 2 | Groep 5 en 6 · Op de fiets | waar fiets je, richting aangeven, borden (verbod en gebod), verkeerslichten, rechts gaat voor, haaientanden, fietsen met de klas |
| 3 | Groep 7 · Klaar voor het verkeersexamen | alle borden, kruispunten met drie weggebruikers, rotonde/uitrit/tram, dode hoek, wie bepaalt wat je doet, inhalen, voetganger en passagier + **proefexamen** (25 vragen, geslaagd bij 16) |
| 4 | Groep 8 · Op weg naar de middelbare school | nieuwe schoolroute, donker en gladheid, afleiding, bus/tram/trein, grote voertuigen, voorrang door elkaar |
| 5 | Klas 1 en 2 · Zelfstandig in het verkeer | e-bike/speed pedelec/fatbike, groepsdruk, alcohol en drugs, bij een ongeluk, samen in het verkeer, wegen en snelheden |
| 6 | Klas 3 en 4 · Op weg naar de brommer | snorfiets/bromfiets/rijbewijs AM, plaats op de weg, voorrang voor gevorderden, borden en strepen, veilig rijden, wetten + **proefexamen AM** (50 vragen, 30 minuten) |

- **39 lessen** ("cursus"): eerst een korte les (met voorlezen), daarna oefenen.
- **837 vragen** in 39 lessen, elk met uitleg bij een fout (stand 22-12-2026, zie DEKKING.md). Acht vormen, zodat oefenen niet eentonig wordt: meerkeuze, kies het goede plaatje, waar/niet waar (hooguit 15%), meer goede antwoorden aanvinken, zelf invullen, in de goede volgorde zetten, tikken op de tekening (wie mag eerst, zie jij het gevaar?) en filmpjes met vragen. De verkeersborden zijn de officiële RVV-tekeningen (publiek domein, `src/rvv.js`); kruispunten, wegen, de fiets, verkeerslichten, agent en handsignalen zijn zelf getekend (SVG).
- **Voorrangsmotor** (`src/voorrang.js`): rekent elke kruispuntvraag na (gelijkwaardig, voorrangsweg, T-splitsing, rotonde met en zonder haaientanden, tram, uitrit, onverharde weg). Alleen situaties met één duidelijke volgorde komen in de app; linksaf tegen tegemoetkomend rechtsaf wordt bewust niet gebruikt.
- **Slim oefenen**: per vraag nieuw, bezig, gekend (2x achter elkaar goed) en beheerst (na een paar dagen nog goed, of goed in een toets). Gekende vragen komen terug na 2, 7, 14, 30 en 60 dagen, net als in de andere vakken.
- **Toets** per les (80% goed = stempel) en twee **proefexamens**.
- **Ouderhoek** (pincode): voortgang per niveau, niveau van het kind, datum van het verkeersexamen (aftelling op het dashboard), onderdelen dichtzetten, toetsuitslagen, alles wissen.
- **Ouderomgeving** (`src/gezin.js`): staat uit zolang `GEZIN.url` leeg is. Aan: koppelen met de koppelcode uit het ouderportaal, voortgang via de functie `app?app=verkeer` (pakket of extra `verkeer`, €2,50 per maand of €20 per jaar, zie RekenenopNiveau `platform/`).

## Waar het op gebaseerd is

- **PO kerndoel 35** (2006): *"De leerlingen leren zich redzaam te gedragen in sociaal opzicht, als verkeersdeelnemer en als consument."* Uitwerking SLO (TULE): lopen, fietsen en passagier per groep.
- **PO nieuw kerndoel 28E** (SLO 2026, invoering 1 augustus 2027): *"De leerling neemt op een veilige en verantwoorde wijze deel aan het verkeer."*
- **VO onderbouw kerndoel 35** (veiligheid van jezelf en anderen, ook in het verkeer) en **42** (keuzes rond verkeer). In de nieuwe VO-kerndoelen valt dit onder gevaren en noodsituaties.
- **VVN Theoretisch Verkeersexamen** (groep 7): proefexamen van 25 vragen. De app gebruikt 16 goed als oefengrens; die grens staat niet in de VVN-bronnen die we lazen, controleer hem bij VVN. **CBR-theorie bromfiets (AM)**: vanaf 15,5 jaar, 50 vragen in 30 minuten, 43 goed (cbr.nl, nagekeken 11-12-2026).
- Regels: **RVV 1990** en de **Wegenverkeerswet 1994**. Alle teksten en tekeningen zijn eigen werk; er is geen materiaal van VVN, CBR of anderen gebruikt.

## Bouwen en testen

```sh
npm run bouw    # bouwt index.html + app.<versie>.js + sw.js uit src/
npm test        # inhoud (elke vraag, elk beeld) en voorrangsmotor
npm run rook    # rooktest in Chromium (Playwright), computer en telefoon
npm run gezin   # koppelen en opslaan tegen de echte serverlogica (RekenenopNiveau/platform naast deze repo)
```

Niet `index.html` of `app.*.js` met de hand aanpassen. Huisstijl: `huisstijl/` (pakket Op Niveau v1) met het nieuwe vak `verkeer` (#B73A3A, in de banner #F2836B).

© 2026 Op Niveau. Alle rechten voorbehouden.


## Houdbaarheid

Regels die gaan veranderen krijgen een datum in `HOUDBAAR` (`src/motor.js`). `node tools/houdbaar.js` (in `npm test`) meldt ze terug zodra de datum voorbij is; `--json` geeft de lijst voor de weekmonitor. Nu: e-bike, fatbike, speedpedelec en e-step (helmplicht tot 18 jaar, wetsvoorstel met doel 1-9-2027), nakijken vóór 1-6-2027.
