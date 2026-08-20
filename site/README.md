# Hotspot - challenge-first conceptdemo

Deze map bevat een statische, responsieve conceptdemo van Hotspot als onafhankelijk, challenge-gedreven makersplatform. De challengebibliotheek toont solo-, duo- en teamformats. `Finish Together` demonstreert daarnaast de volledige samenwerkingslogica: van onafgemaakt werk en inhoudelijke feedback naar een concreet bijdragevoorstel, wederzijdse match, kleine projectruimte, Rights Checkpoint en gezamenlijk resultaat.

Er is geen installatie, database of echt account nodig. Alle makers, werken, challenges, voorstellen, matches, projectversies, credits, prijzen en partners zijn fictieve voorbeelddata. Interacties bestaan alleen tijdelijk in het browsergeheugen.

## Wat de demo laat zien

De demo onderzoekt één productvraag:

> Kan een creatieve challenge makers solo of samen naar een bevestigd resultaat brengen, en helpt de samenwerkingsroute wanneer een bijdrage ontbreekt?

De challenge is de voordeur. Profielen, communitygesprekken en berichten ondersteunen de route, maar vormen niet langer de hoofdpropositie.

De volledige voorbeeldroute van **Finish Together** is:

1. Een maker opent een challenge met opdracht, termijn, deelnamevorm, beoogd resultaat en duidelijk fictieve prijs.
2. De maker bekijkt werk in uitvoering met een concrete open rol.
3. Een tweede maker formuleert een inhoudelijk bijdragevoorstel met idee, rol en eerstvolgende stap.
4. Het voorstel opent een fictieve projectruimte, maar telt nog niet als match.
5. De browser simuleert daarna afzonderlijk wederzijdse acceptatie, een sessie en een door beide makers bevestigde demo.
6. Beide makers doorlopen vervolgens een apart fictief Rights Checkpoint voor rollen, open masterstatus, samples/AI en showcasekeuze.
7. De demo en de Credits Card blijven twee afzonderlijke pilotuitkomsten: creatief resultaat en zorgvuldige credits.

Er wordt niets verzonden, geüpload, opgeslagen, juridisch vastgelegd of werkelijk gematcht.

## Tien voorbeeldformats

De challengebibliotheek maakt onderscheid tussen pilotkern, pilotopties en latere kansen:

1. **Finish Together** - de volledige samenwerkingsreis met een studiodag als fictieve prijs.
2. **Finish My Demo** - rond een bestaande schets solo of samen af, met een fictieve mix- en mastersessie als prijs.
3. **Pass the Track** - een muzikale estafette voor een duo of trio, met een fictieve gezamenlijke studiosessie als prijs.
4. **Blind Collab** - kies eerst het werk en de open rol; naam, profiel en bereik volgen pas na het bijdragevoorstel. De fictieve prijs is een luistersessie met twee coaches.
5. **One Source, Many Songs** - werk solo of samen vanuit hetzelfde fictieve bronpakket. De fictieve prijs is een compilatiepremière met makersgesprek.
6. **Genre Switch** - combineer solo of als duo twee genres, met een fictieve coachingssessie als prijs.
7. **Hook in 60 Seconds** - schrijf solo, als duo of als trio een korte hook. De fictieve prijs is feedback van een songwritingcoach.
8. **Score the Scene** - maak solo of als duo muziek voor een fictieve documentaire- of filmscène. De fictieve prijs is plaatsing in die scènesimulatie plus feedback van een mediacomponist.
9. **One Month, One Song** - schrijf en produceer binnen dertig dagen een nummer voor het fictieve label Northlight Records. De prijs is een expliciet fictieve digitale labelrelease.
10. **First Spin** - maak een radio-edit voor het fictieve Hotspot Radio. De fictieve programmapartner levert het thema, selecteert en draait de gekozen track; de prijs is expliciet airplay plus een studio-interview.

`Finish Together`, `Pass the Track` en `Blind Collab` vragen om een tweede maker omdat samenwerking onderdeel van het format is. De andere formats kunnen solo, als duo of met een klein team. `Score the Scene` blijft een latere Screen-route. `One Month, One Song` en `First Spin` tonen fictieve label- en radiosamenwerkingen zonder een echte partnerclaim te doen.

## Eerlijke conceptgrenzen

De demo bewijst niet dat:

- makers deze behoefte daadwerkelijk hebben;
- een bijdragevoorstel tot een echte match of sessie leidt;
- de credits of rechten juridisch zijn overeengekomen;
- een studiodag, mediabrief, labelpartner, labelrelease, radiopartner, uitzending of airplay beschikbaar is;
- BumaStemra, Buma Cultuur, De Basis, een studio, festival of mediapartij Hotspot ondersteunt;
- de voorbeeldresultaten, pilotcijfers of makers bestaan.

`Simuleer bevestiging door beide makers` verandert alleen lokale demostatus. De Rights Checkpoint is een productconcept en geen contract, split sheet, juridische beoordeling of BumaStemra-registratie. Makers houden in een echt product hun rechten; openbaar of commercieel gebruik zou afzonderlijke, begrijpelijke toestemming en voorwaarden vereisen.

## Starten

Start vanuit de projectmap een lokale webserver:

```powershell
python -m http.server 8765 --directory demo
```

Open daarna:

```text
http://127.0.0.1:8765/#/challenges
```

De demo werkt technisch ook door `index.html` rechtstreeks te openen, maar een lokale HTTP-server geeft betrouwbaarder browsergedrag.

## Aanbevolen pitchroute van vijf minuten

1. Open `#/challenges` en leg uit waarom Hotspot begint met maken in plaats van netwerken om te netwerken.
2. Toon de tien formats en benoem expliciet dat alleen **Finish Together** de volledige kernreis demonstreert.
3. Open `#/challenges/finish-together`; toon opdracht, deelnamevorm, creatieve regel, fictieve prijs en de zeven stappen van bijdrage naar credits.
4. Kies bij **Het refrein mist iemand die terugzingt** voor **Stel jouw bijdrage voor** en vul een concrete fictieve toevoeging in.
5. Toon dat het voorstel nog geen match is; simuleer eerst wederzijdse acceptatie en daarna pas de sessie met bevestigde demo.
6. Open het Rights Checkpoint en simuleer de bevestiging door beide makers. Benoem demo en credits als twee aparte meetuitkomsten.
7. Ga terug naar het pilotbewijspaneel: welke funnelstappen financiële ondersteuning moet helpen toetsen, zonder eigendom of exclusiviteit.
8. Positioneer Studio als voorwaardelijke mogelijke prijs, Screen en Podium als latere kansenlagen, en sluit af met de conceptgrens.

De route kan rechtstreeks worden gestart via:

```text
http://127.0.0.1:8765/#/challenges/finish-together
```

De fictieve projectruimte is ook direct zichtbaar via:

```text
http://127.0.0.1:8765/#/challenges/finish-together/project
```

## Secundaire communityroutes

De bestaande Community-, onderwerp-, profiel-, oproep- en berichtroutes blijven in de conceptdemo aanwezig om te laten zien waar feedback en makercontext vandaan kunnen komen. Zij zijn ondersteunend:

- een algemene feed of forum is niet de kern van Hotspot;
- een los direct bericht is nog geen wederzijdse match;
- een profielview of like telt niet als samenwerking;
- betaalde diensten, vacatures, offertes, boekingen en commerciële marktplaatstaal blijven uitgesloten.

## Validatie

Voer zonder extra packages uit:

```powershell
node demo/validate.mjs
```

De structurele validator controleert JavaScript-syntaxis en statische productgrenzen. De challenge-first controle hoort minimaal te bevestigen:

- de route `#/challenges` en detailroutes voor tien voorbeeldformats;
- de namen **Finish Together**, **Finish My Demo**, **Pass the Track**, **Blind Collab**, **One Source, Many Songs**, **Genre Switch**, **Hook in 60 Seconds**, **Score the Scene**, **One Month, One Song** en **First Spin**;
- het onderscheid tussen pilotkern, pilotopties en `Later: Screen`;
- de kernstappen werk, feedback, open rol, bijdragevoorstel, wederzijdse match, projectruimte, Rights Checkpoint en resultaat;
- een fictieve voorstelinteractie, afzonderlijke acceptatie, sessie en route naar `#/challenges/finish-together/project`;
- lokale versiestatus zonder opslag of netwerkverzoek;
- de conceptlabels bij challenge, prijs, voorstel, project, credits en resultaat;
- uitsluiting van echte partnerclaims, commerciële exploitatie, pay-to-play en rechtenoverdracht;
- responsieve breekpunten, toetsenbordbasis en gereduceerde beweging;
- de ondersteunende community- en veiligheidsroutes die nog in de demo aanwezig zijn.

De validator vervangt geen browsertest. Controleer daarnaast op desktop en mobiel:

- challengecatalogus en detailnavigatie;
- bijdragevoorsteldialoog, invoerfouten en annuleren;
- overgang naar de projectruimte;
- Rights Checkpoint vóór en na fictieve bevestiging;
- terugnavigatie en directe hash-routes;
- focusverplaatsing, toetsenbordbediening en zichtbare conceptlabels;
- gedrag na pagina-herlaad: lokale demostatus mag verdwijnen.

## Prototypegrens

Dit is bewust geen pilotproduct. Er is geen backend, authenticatie, autorisatie, echte chat, permanente opslag, bestandsupload, zoekindex, notificatie-, matching-, contract-, rechten- of moderatiesysteem. De demo gebruikt geen echte challenge-inschrijving, studiodag, festivalplek, mediabrief of partnerkoppeling.

Gebruik de demo niet voor echte persoonsgegevens, creatieve bestanden, contactinformatie, credits, rechtenafspraken of samenwerkingen. Na validatie moet de gekozen ervaring opnieuw als productiecode worden gebouwd en onafhankelijk worden getoetst op privacy, veiligheid, toegankelijkheid, auteursrecht en jongerenveiligheid.

## Bestanden

- `index.html` - semantische paginaschil, navigatie en dialoogcontainer.
- `styles.css` - volledig lokale, responsieve vormgeving.
- `logic.js` - kleine, pure toestandskern voor uitvoerbare interactietests.
- `app.js` - fictieve demodata, hash-routes en tijdelijke browserinteracties.
- `validate.mjs` - packagevrije structurele validatie.
- `assets/` - lokale, fictieve en tekstvrije conceptbeelden.
- `assets/fonts/` - lokaal meegeleverde Commissioner- en Literata-webfonts met OFL-licenties.
