# Hotspot — werkende conceptdemo

Deze map bevat een statische, responsieve browserdemo voor de BumaStemra-pitch. Er is geen installatie, database of echt account nodig. Alle profielen, onderwerpen, oproepen, adressen en handelingen zijn fictieve voorbeelddata en leven alleen in het browsergeheugen.

## Wat de demo bewijst

De demo beantwoordt één productvraag:

> Kan een herkenbaar makersforum blijvende gesprekken direct laten doorgroeien naar samenwerking, zonder de rust en vindbaarheid te verliezen?

De forum-first community werkt als volgt:

1. **Alles staat onder één Community-pagina.** Bovenaan toont een compacte feed vier actuele gesprekken; direct daaronder staan vijf vaste forumruimtes met aantallen onderwerpen, open vragen en het laatste bericht.
2. **Geen wisseltabs tussen feed en forum.** De link **Bekijk alles** opent via `#/community/recent` alleen de volledige activiteitslijst voor wie verder wil zoeken of filteren.
3. **Ieder bericht is een permanent forumonderwerp.** Via `#/community/topic/:id` krijgt het een eigen pagina met context en chronologische reacties.
4. **Ruimtes zijn blijvende forumcategorieën.** Via `#/community/room/:id` zie je één compacte lijst; vastgepinde en onbeantwoorde onderwerpen krijgen alleen een subtiele statusmarkering.
5. Makers wisselen tussen **Recent**, **Onbeantwoord**, **Volgend** en **Archief**. Er is geen ondoorzichtig ‘Voor jou’-algoritme.
6. Zoeken vindt actuele en oudere onderwerpen op titel, inhoud, maker en ruimte.
7. De universele knop **Nieuw onderwerp** blijft beschikbaar; vanuit een ruimte wordt die ruimte vooraf ingevuld.
8. Uitgelichte makers en releases staan uitsluitend onderaan de Community-pagina en concurreren niet met de compacte feed of forumruimtes.
9. Vanuit een profiel, onderwerp of oproep opent **Stuur bericht** meteen een compacte composer, zonder registratie- of toestemmingsronde.
10. Hotspot toont nooit automatisch e-mailadressen of andere contactinformatie.

De community bevat vijf vaste bijdragevormen: feedback, releases, makers, vragen en samenwerking. Releases tonen credits en maakproces. Losse promotielinks, externe embeds, volgersaantallen, ranglijsten en commerciële marktplaatstaal ontbreken.

Mix-, mastering- en recording engineers staan als creatieve makers in Hotspot. **Bands & formaties** is een eigen samenwerkingsroute voor een vast bandlid, tijdelijk invallen of een nieuwe projectformatie. Film- en gamecomponisten zijn expliciet vindbaar via **Muziek voor beeld & media**. De demo bevat bewust geen betaalde diensten, opdrachten, vacatures, tarieven, offertes of boekingen.

## Starten

Start vanuit de projectmap een lokale webserver:

```powershell
python -m http.server 8765 --directory demo
```

Open daarna:

```text
http://127.0.0.1:8765/#/community
```

De demo werkt technisch ook door `index.html` direct te openen, maar een lokale HTTP-server geeft betrouwbaarder browsergedrag.

## Aanbevolen pitchroute van vijf minuten

1. Open **Community** en toon in één scherm de compacte feed **Nu actief**, de zoekingang en de klassieke forumruimtes.
2. Klik **Bekijk alles**, wissel naar **Onbeantwoord** en zoek daarna op een term uit een ouder onderwerp.
3. Open een onderwerp. Toon de context, ruimte, tags en chronologische reacties; markeer één reactie als `Nuttig`.
4. Ga via de ruimtelink naar de bijbehorende forumcategorie. Keer daarna via **Community** terug en open **Bekijk alles** om tussen **Recent** en **Archief** te wisselen.
5. Klik **Nieuw onderwerp** vanuit de ruimte en laat zien dat ruimte en bijdragevorm vooraf richting geven.
6. Reageer in het onderwerp en toon dat nieuwe activiteit het onderwerp weer bovenaan bij **Recent** brengt. Demo-mutaties blijven alleen in het browsergeheugen.
7. Open vanuit het onderwerp een maker of samenwerkingsoproep. Daarmee wordt zichtbaar dat interactie geen doel op zichzelf is.
8. Klik vanuit het onderwerp, een makersprofiel of een oproep op **Stuur bericht**. De compacte composer opent onmiddellijk. Verstuur het fictieve bericht en toon daarna **Dempen**, **Melden** en **Blokkeren**; negeren vereist geen actie.

## Validatie

Voer zonder extra packages uit:

```powershell
node demo/validate.mjs
```

De validator controleert JavaScript-syntaxis en statisch onder meer:

- de forumindex, vijf bijdragevormen en vijf ruimtes;
- het forumoverzicht met ruimte-aantallen, open vragen en laatste activiteit in een conventionele tabel;
- afzonderlijke topic- en ruimte-routes;
- de vier transparante forumweergaven **Recent**, **Onbeantwoord**, **Volgend** en **Archief**;
- zoeken in actuele én oudere onderwerpen;
- permanente topics, chronologische reacties en reageren;
- de universele composer en vooraf ingevulde ruimtecontext;
- redactionele uitlichtingen en vervolgstappen naar maker of samenwerking;
- de zeven samenwerkingsrubrieken, waaronder Bands & formaties met drie samenwerkingsvormen, lokale beeldassets en uitsluiting van commerciële inhoud;
- afwezigheid van de oude veiligheidsroute, leeftijdskeuzes, registratie en e-mailverificatie;
- de directe privéroute vanuit profiel, onderwerp en oproep: de compacte berichtcomposer opent meteen en de ontvanger kan antwoorden, negeren, dempen, melden of blokkeren;
- contactgegevensfiltering in titel, context, vraag en openbare reactie;
- afwezigheid van verzoek-, acceptatie- en toestemmingsrondes, aparte e-maildeelknoppen en automatische e-mailweergave;
- melden/blokkeren, responsieve breekpunten en toetsenbordbasis.
- compacte header, geïntegreerd demolabel en een footer van één rij.

De structurele validator vervangt geen browsertest. Controleer daarnaast op desktop en mobiel minimaal zoeken, sorteren, topic- en ruimtenavigatie, reageren, lege resultaten, focusverplaatsing en terugnavigatie.

## Prototypegrens

Dit is bewust geen pilotproduct. Er is geen backend, echte privéchat, permanente opslag, authenticatie, autorisatie, zoekindex, notificatie- of moderatiesysteem. Berichten bestaan alleen in het lokale browsergeheugen. De demo toont geen e-mailadres en maakt geen `mailto:`-link; typ er ook geen echte contactinformatie in. Na validatie moet de gekozen ervaring opnieuw als productiecode worden gebouwd en beveiligd. Gebruik de demo niet voor echte persoonsgegevens of echte samenwerkingen.

## Bestanden

- `index.html` — semantische paginaschil en dialoogcontainer.
- `styles.css` — volledig lokale, responsieve vormgeving.
- `logic.js` — kleine, pure toestandskern voor uitvoerbare interactietests.
- `app.js` — fictieve demodata, hash-routes en browserinteracties in geheugen.
- `validate.mjs` — packagevrije structurele validatie.
- `assets/` — lokale, fictieve en tekstvrije conceptbeelden voor hero en makerrollen.
- `assets/fonts/` — lokaal meegeleverde Commissioner- en Literata-webfonts met OFL-licenties; de demo gebruikt geen externe fontdienst of geïnstalleerd systeemfont als primaire keuze.
