"use strict";

// HOTSPOT CONCEPTDEMO — throwaway browserprototype.
// Vraag: maakt de demo begrijpelijk hoe een challenge van gedeeld werk naar samenwerking en resultaat groeit?
// Alle data en mutaties leven uitsluitend in het browsergeheugen.

const categories = [
  { id: "schrijven", label: "Schrijven & compositie", note: "Van eerste zin tot arrangement", mark: "01" },
  { id: "productie", label: "Beats & productie", note: "Bouw samen aan een eigen geluid", mark: "02" },
  { id: "zang", label: "Zang & instrumenten", note: "Vind een stem of muzikale partij", mark: "03" },
  { id: "mix", label: "Opname, mix & mastering", note: "Maak een track samen af", mark: "04" },
  { id: "live", label: "Live & sessies", note: "Repetities, opnames en podium", mark: "05" },
  { id: "band", label: "Bands & formaties", note: "Vind een vast bandlid, invaller of nieuwe formatie", mark: "06" },
  { id: "media", label: "Muziek voor beeld & media", note: "Film, games, podcasts en podium", mark: "07" },
];

const challenges = [
  {
    id: "finish-together",
    index: "01",
    title: "Finish Together",
    format: "Samenwerkingschallenge",
    status: "Fictief open in de demo",
    scope: "Pilotkern",
    duration: "21 dagen",
    prize: "Studiodag met engineer",
    participation: "Samen: maker met onafgemaakt werk + maker met de ontbrekende creatieve rol",
    requiresCollaboration: true,
    prompt: "Deel een onafgemaakt idee, vind een maker die iets concreets toevoegt en lever samen een eerste demo op.",
    audience: "Songwriters, componisten en producers",
    outcome: "Gezamenlijke demo met bevestigde rollen en credits",
    constraint: "Werk met iemand met wie je nog niet eerder maakte.",
    genres: ["Genrevrij", "Pop", "Electronic"],
    color: "clay",
  },
  {
    id: "finish-my-demo",
    index: "02",
    title: "Finish My Demo",
    format: "Afmaakchallenge",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "14 dagen",
    prize: "Fictieve mix- en mastersessie",
    participation: "Solo, duo of klein team",
    prompt: "Pak één demo die al te lang blijft liggen en maak binnen twee weken een deelbare eindversie.",
    audience: "Makers met een sterke schets die nog niet af voelt",
    outcome: "Afgeronde demo, korte changelog en complete credits",
    constraint: "Nieuw werk toevoegen mag, maar de kern van de bestaande demo blijft herkenbaar.",
    genres: ["Genrevrij", "Pop", "Electronic"],
    color: "amber",
  },
  {
    id: "pass-the-track",
    index: "03",
    title: "Pass the Track",
    format: "Muzikale estafette",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "12 dagen",
    prize: "Fictieve gezamenlijke studiosessie",
    participation: "Duo of trio: iedere maker bouwt voort op de vorige versie",
    requiresCollaboration: true,
    prompt: "Start met één minuut muziek, geef het bestand door en laat iedere volgende maker één duidelijke laag toevoegen.",
    audience: "Producers, instrumentalisten, songwriters en sounddesigners",
    outcome: "Drie versies, één eindmix en zichtbare bijdragecredits",
    constraint: "Iedere maker voegt toe zonder het eerdere werk volledig te vervangen.",
    genres: ["Genrevrij", "Electronic", "Hip-hop"],
    color: "coral",
  },
  {
    id: "blind-collab",
    index: "04",
    title: "Blind Collab",
    format: "Samenwerkingsbeperking",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "10 dagen",
    prize: "Fictieve luistersessie met twee coaches",
    participation: "Duo: de tweede maker kiest eerst het werk en de rol, daarna pas het profiel",
    requiresCollaboration: true,
    prompt: "Reageer op een open muziekschets zonder eerst naam, profiel of bereik van de maker te zien en bouw daarna samen verder.",
    audience: "Makers die het werk vóór netwerk, naam of bereik willen zetten",
    outcome: "Inhoudelijk bijdragevoorstel, profielonthulling en één gezamenlijke versie",
    constraint: "Naam, profiel en volgeraantallen blijven verborgen tot het bijdragevoorstel is gedaan.",
    genres: ["Experimental", "Pop", "Electronic"],
    color: "blue",
  },
  {
    id: "one-source-many-songs",
    index: "05",
    title: "One Source, Many Songs",
    format: "Bronmateriaalchallenge",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "9 dagen",
    prize: "Fictieve compilatiepremière met makersgesprek",
    participation: "Solo, duo of klein team",
    prompt: "Maak een nieuw stuk met hetzelfde fictieve bronpakket van veldopnames, akkoorden en één stemfragment.",
    audience: "Producers, componisten en songwriters",
    outcome: "Een eigen track plus bronverantwoording en credits",
    constraint: "Gebruik uitsluitend het oefenpakket; er is geen extern sample- of exploitatierecht.",
    genres: ["Ambient", "Hip-hop", "Experimental"],
    color: "green",
  },
  {
    id: "genre-switch",
    index: "06",
    title: "Genre Switch",
    format: "Creatieve beperking",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "14 dagen",
    prize: "Coachingssessie voor maker of duo",
    participation: "Solo of duo: combineer twee genres in één track",
    prompt: "Combineer twee genres in één track waarin beide muzikale handschriften hoorbaar blijven, alleen of samen met een andere maker.",
    audience: "Makers die buiten hun vaste genre willen werken",
    outcome: "Eén hybride demo plus een korte maakreflectie",
    constraint: "Werk je samen, dan krijgt geen van beide makers alleen de rol van uitvoerder.",
    genres: ["Cross-genre", "Indie", "Electronic"],
    color: "amber",
  },
  {
    id: "hook-in-60",
    index: "07",
    title: "Hook in 60 Seconds",
    format: "Korte schrijfchallenge",
    status: "Fictief voorbeeldformat",
    scope: "Pilotoptie",
    duration: "7 dagen",
    prize: "Feedbacksessie met een songwritingcoach",
    participation: "Solo, duo of trio: songwriter, vocalist en/of producer",
    prompt: "Schrijf alleen of samen een hook die binnen zestig seconden een herkenbaar muzikaal idee neerzet.",
    audience: "Songwriters, vocalisten en producers",
    outcome: "Hookdemo, tekstfragment en volledige teamcredits",
    constraint: "Geen echte reclamebrief en geen commercieel gebruik.",
    genres: ["Pop", "R&B", "Hip-hop"],
    color: "coral",
  },
  {
    id: "score-the-scene",
    index: "08",
    title: "Score the Scene",
    format: "Fictieve mediabrief",
    status: "Fictief toekomstvoorbeeld",
    scope: "Later: Screen",
    duration: "10 dagen",
    prize: "Fictieve plaatsing in de scène + feedback van een mediacomponist",
    participation: "Solo of duo: componist of producer, eventueel met sounddesigner",
    prompt: "Maak alleen of samen zestig seconden muziek voor een fictieve documentaire- of filmscène.",
    audience: "Componisten, producers en sounddesigners",
    outcome: "Muziekcue met cue sheet en heldere gebruiksgrens",
    constraint: "Oefenbrief: er is geen opdrachtgever en niemand exploiteert het werk.",
    genres: ["Documentaire", "Film", "Cinematic"],
    color: "blue",
  },
  {
    id: "one-month-one-song",
    index: "09",
    title: "One Month, One Song",
    format: "Releasechallenge",
    status: "Fictieve partnersamenwerking",
    scope: "Pilotoptie",
    duration: "30 dagen",
    prize: "Labelrelease via Northlight Records",
    participation: "Solo, duo of klein team",
    partner: "Northlight Records · fictief label",
    partnership: "Het fictieve label levert een maandbrief, tussentijdse feedback en brengt de geselecteerde track uit als digitale single.",
    prompt: "Schrijf, produceer en rond binnen één maand één origineel nummer af voor een fictieve labelselectie.",
    audience: "Artiesten, songwriters en producers",
    outcome: "Complete master, artworkbrief, credits en korte releasetekst",
    constraint: "Northlight Records, de selectie en de labelrelease bestaan uitsluitend binnen de conceptdemo.",
    genres: ["Genrevrij", "Pop", "Alternative"],
    color: "clay",
  },
  {
    id: "first-spin",
    index: "10",
    title: "First Spin",
    format: "Radiochallenge",
    status: "Fictieve partnersamenwerking",
    scope: "Pilotoptie",
    duration: "21 dagen",
    prize: "Airplay + studio-interview bij Hotspot Radio",
    participation: "Solo, duo of klein team",
    partner: "Hotspot Radio · fictief radiostation",
    partnership: "De fictieve muziekredactie kiest het maandthema, denkt mee over de selectie en draait de geselecteerde track in een speciale uitzending.",
    prompt: "Maak een radio-edit rond het weekthema van Hotspot Radio en vertel in één minuut hoe het nummer ontstond.",
    audience: "Songwriters, artiesten en producers",
    outcome: "Complete track, radio-edit, credits en korte makersintro",
    constraint: "Hotspot Radio, de samenwerking, uitzending en airplay bestaan uitsluitend binnen de conceptdemo.",
    genres: ["Genrevrij", "Pop", "Alternative"],
    color: "green",
  },
];

const featuredChallenge = challenges[0];

const challengeEntries = [
  {
    id: "refrein-zonder-tweede-stem",
    challengeId: "finish-together",
    makerId: "daan",
    title: "Het refrein mist iemand die terugzingt",
    excerpt: "De melodie en eerste verse staan. In het refrein wil ik geen koorlaag, maar een tweede stem die echt antwoord geeft.",
    need: "Tweede stem en twee regels tekst",
    offer: "Ik voeg een korte antwoordmelodie toe en test die in één online sessie.",
    progress: "Schets · 0:46",
    genres: ["Nederlandstalig", "Pop"],
  },
  {
    id: "beat-zoekt-tekst",
    challengeId: "finish-together",
    makerId: "jasper",
    title: "Deze beat heeft ruimte, maar nog geen verhaal",
    excerpt: "De groove werkt, alleen ik blijf losse slogans schrijven. Ik zoek iemand die vanuit één echt beeld een verse kan openen.",
    need: "Tekstschrijver of rapper",
    offer: "Ik schrijf een eerste verse en laat genoeg ruimte voor de productie om te antwoorden.",
    progress: "Beatdraft · 1:12",
    genres: ["Hip-hop", "R&B"],
  },
  {
    id: "piano-naar-productie",
    challengeId: "finish-together",
    makerId: "milan",
    title: "Van pianostuk naar iets dat durft te bewegen",
    excerpt: "Het motief is af, maar iedere productie die ik probeer maakt het kleiner. Ik zoek ritme zonder dat het meteen een beat wordt.",
    need: "Producer of percussionist",
    offer: "Ik maak drie ritmische texturen en kies er daarna samen één voor de demo.",
    progress: "Pianoschets · 1:38",
    genres: ["Neoklassiek", "Electronic"],
  },
  {
    id: "demo-die-eindelijk-af-is",
    challengeId: "finish-my-demo",
    makerId: "lotte",
    title: "Deze mix mist nog één duidelijke eindbeslissing",
    excerpt: "De track is muzikaal af, maar ik blijf wisselen tussen twee drops. Ik wil deze week kiezen en daarna echt afronden.",
    need: "Optioneel: producer voor één gerichte luisterronde",
    offer: "Ik deel beide versies en verwerk alleen feedback die de hoofdkeuze scherper maakt.",
    progress: "Demomix · 3:18",
    genres: ["Electronic", "House"],
  },
  {
    id: "estafette-van-piano-naar-beat",
    challengeId: "pass-the-track",
    makerId: "milan",
    title: "Wie geeft dit pianomotief de volgende laag?",
    excerpt: "Ik start met zestig seconden piano. De volgende maker voegt ritme toe; een derde maker mag de ruimte en textuur bouwen.",
    need: "Producer en optioneel sounddesigner",
    offer: "Ik lever een droge pianoversie, tempo en heldere overdrachtsnotities.",
    progress: "Ronde 1 · 1:00",
    genres: ["Piano", "Electronic"],
  },
  {
    id: "zelfde-brief-andere-oren",
    challengeId: "blind-collab",
    makerId: "raya",
    title: "Kies deze hook op geluid, niet op profiel",
    excerpt: "Je hoort alleen de schets en leest welke bijdrage ontbreekt. Mijn naam en profiel worden pas zichtbaar nadat je een concreet voorstel hebt gedaan.",
    need: "Songwriter of producer voor een antwoord op de tweede helft",
    offer: "Ik beschrijf eerst mijn muzikale toevoeging; daarna bekijken we of onze werkwijzen passen.",
    progress: "Blinde werkschets · 0:34",
    genres: ["R&B", "Pop"],
  },
  {
    id: "een-bron-drie-richtingen",
    challengeId: "one-source-many-songs",
    makerId: "sophia",
    title: "Van hetzelfde stationsgeluid naar een eigen track",
    excerpt: "Ik gebruik alleen de fictieve veldopname, het akkoordvel en één stemklank uit het bronpakket en bouw daarmee een compacte soundwereld.",
    need: "Optioneel: componist voor harmonische tegenkleur",
    offer: "Ik maak eerst een soloversie en zet daarna één concrete open rol klaar.",
    progress: "Bronpakket gekozen",
    genres: ["Ambient", "Experimental"],
  },
  {
    id: "folk-meets-club",
    challengeId: "genre-switch",
    makerId: "sem",
    title: "Akoestische vertelling zoekt een clubritme",
    excerpt: "Mijn couplet voelt als folk. Ik wil testen of een dansbare puls het verhaal groter maakt zonder de gitaar glad te trekken.",
    need: "Elektronische producer",
    offer: "Ik bouw een ritme uit gitaarbijgeluiden, niet uit een standaard drumpakket.",
    progress: "Couplet · 0:58",
    genres: ["Folk", "Electronic"],
  },
  {
    id: "hook-vraag-en-antwoord",
    challengeId: "hook-in-60",
    makerId: "raya",
    title: "Eén zin, twee stemmen",
    excerpt: "Ik heb een melodie van vier maten. De hook wordt sterker als een tweede maker de laatste woorden steeds anders teruggeeft.",
    need: "Topliner of vocalist",
    offer: "Ik schrijf drie korte antwoorden en neem een ruwe dubbel op.",
    progress: "Voice memo · 0:22",
    genres: ["R&B", "Pop"],
  },
  {
    id: "fictieve-documentairecue",
    challengeId: "score-the-scene",
    makerId: "nina",
    title: "De nachttrein vertrekt zonder dialoog",
    excerpt: "Fictieve documentairescène: reizigers nemen afscheid terwijl alleen stationsgeluid en kleine blikken het verhaal dragen.",
    need: "Optioneel: sounddesigner voor een subtiele overgang",
    offer: "Ik schrijf een pianocue die ruimte laat voor de stemmen en omgevingsklank.",
    progress: "Oefenbrief · 0:60",
    genres: ["Documentaire", "Cinematic"],
  },
  {
    id: "nummer-in-een-maand",
    challengeId: "one-month-one-song",
    makerId: "daan",
    title: "Van lege sessie naar master in dertig dagen",
    excerpt: "Ik begin met één tekstregel en wil iedere week een duidelijke mijlpaal halen: schets, arrangement, mix en fictieve labelmaster.",
    need: "Optioneel: producer of vocalist voor één afgebakende bijdrage",
    offer: "Ik deel wekelijks één versie en leg alle bijdragen meteen vast in de credits.",
    progress: "Week 1 · schrijfschets",
    genres: ["Nederlandstalig", "Pop"],
  },
  {
    id: "eerste-single-in-dertig-dagen",
    challengeId: "first-spin",
    makerId: "kai",
    title: "Kan deze schets binnen één maand mijn eerste radiosingle worden?",
    excerpt: "Het refrein en de productie staan, maar de coupletten missen nog focus. Ik wil een complete radio-edit maken voor de fictieve First Spin-uitzending.",
    need: "Tekstschrijver of producer met frisse oren",
    offer: "Ik kies deze week de definitieve structuur en deel daarna één nieuwe radio-edit.",
    progress: "Schets · 1:54",
    genres: ["Alternative", "Electronic"],
  },
];

const makers = [
  {
    id: "daan",
    name: "Daan van Dijk",
    initials: "DV",
    roles: ["Songwriter", "Producer"],
    genres: ["Pop", "Alternatief", "Nederlandstalig"],
    exploring: ["Soul", "Electronic"],
    region: "Amsterdam",
    online: true,
    bio: "Ik schrijf Nederlandstalige pop. Vaak begin ik met een melodie en een halve tekst; ik zoek mensen die het leuk vinden om daar samen een song van te maken.",
    link: "https://example.com/demo-daan",
    email: "daan@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
    portrait: "assets/maker-songwriter-composer.webp",
  },
  {
    id: "raya",
    name: "Raya de Wit",
    initials: "RW",
    roles: ["Songwriter", "Vocalist"],
    genres: ["R&B", "Soul", "Pop"],
    exploring: ["Afropop", "Hip-hop"],
    region: "Den Haag",
    online: true,
    bio: "Ik zing en schrijf, vooral soul en R&B. Ik hou van warme koortjes, goede hooks en takes waar nog een beetje leven in zit.",
    link: "https://example.com/demo-raya",
    email: "raya@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
    portrait: "assets/maker-vocalist-instrumentalist.webp",
  },
  {
    id: "jasper",
    name: "Jasper Voorhees",
    initials: "JV",
    roles: ["Producer", "Beatmaker", "Recording engineer"],
    genres: ["Hip-hop", "Trap", "R&B"],
    exploring: ["Jazz", "Spoken word"],
    region: "Haarlem",
    online: true,
    bio: "Ik maak beats en neem vocalen op in Haarlem. Veel groove, veel ruimte en liever samen zoeken dan een track dichttimmeren.",
    link: "https://example.com/demo-jasper",
    email: "jasper@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
    portrait: "assets/maker-producer-beatmaker.webp",
  },
  {
    id: "nina",
    name: "Nina Polak",
    initials: "NP",
    roles: ["Componist", "Arrangeur"],
    genres: ["Film", "Ambient", "Neoklassiek"],
    exploring: ["Electronic", "Folk"],
    region: "Arnhem",
    online: true,
    bio: "Ik maak muziek voor film en theater, meestal met piano, veldopnames en strijkers. Altijd benieuwd naar mensen die beeld en geluid samen willen uitproberen.",
    link: "https://example.com/demo-nina",
    email: "nina@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "lotte",
    name: "Lotte Janssen",
    initials: "LJ",
    roles: ["Producer", "Mix engineer", "Mastering engineer"],
    genres: ["Electronic", "House", "Techno"],
    exploring: ["Indie", "Soul"],
    region: "Utrecht",
    online: true,
    bio: "Ik produceer en mix elektronische muziek. Stuur me vooral iets dat nog niet af is; daar valt meestal het leukste gesprek over te voeren.",
    link: "https://example.com/demo-lotte",
    email: "lotte@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
    portrait: "assets/maker-mix-mastering.webp",
  },
  {
    id: "milan",
    name: "Milan Bakker",
    initials: "MB",
    roles: ["Componist", "Pianist"],
    genres: ["Instrumentaal", "Piano", "Neoklassiek"],
    exploring: ["Ambient", "Electronic"],
    region: "Rotterdam",
    online: false,
    bio: "Pianist en componist. Ik maak kleine, instrumentale stukken voor theater en korte film en speel graag met andere akoestische muzikanten.",
    link: "https://example.com/demo-milan",
    email: "milan@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "amara",
    name: "Amara Mensah",
    initials: "AM",
    roles: ["Vocalist", "Topliner"],
    genres: ["Afropop", "Soul", "Dance"],
    exploring: ["House", "Nederlandstalig"],
    region: "Almere",
    online: true,
    bio: "Ik schrijf toplines en zing demo's in. Het liefst werk ik in een paar uur een goed idee uit met een producer die snel durft te kiezen.",
    link: "https://example.com/demo-amara",
    email: "amara@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "sem",
    name: "Sem de Boer",
    initials: "SB",
    roles: ["Gitarist", "Songwriter"],
    genres: ["Indie", "Rock", "Folk"],
    exploring: ["Electronic", "Hip-hop"],
    region: "Groningen",
    online: true,
    bio: "Ik speel gitaar en schrijf liedjes. Geef me een goed verhaal, een rare akkoordwissel en een repetitieruimte, dan ben ik blij.",
    link: "https://example.com/demo-sem",
    email: "sem@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "sophia",
    name: "Sophia Chen",
    initials: "SC",
    roles: ["Producer", "Sounddesigner"],
    genres: ["Games", "Electronic", "Cinematic"],
    exploring: ["Neoklassiek", "Rock"],
    region: "Eindhoven",
    online: true,
    bio: "Ik maak sound en muziek voor games. Ik kan lang blij worden van een synth die net anders reageert als je ergens tegenaan loopt.",
    link: "https://example.com/demo-sophia",
    email: "sophia@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "youssef",
    name: "Youssef El Amrani",
    initials: "YE",
    roles: ["Rapper", "Tekstschrijver"],
    genres: ["Hip-hop", "Spoken word", "Pop"],
    exploring: ["Soul", "Electronic"],
    region: "Tilburg",
    online: true,
    bio: "Ik schrijf en rap in het Nederlands. Ik zoek beats waarop de tekst niet hoeft te vechten om ruimte.",
    link: "https://example.com/demo-youssef",
    email: "youssef@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "eefje",
    name: "Eefje Mulder",
    initials: "EM",
    roles: ["Cellist", "Arrangeur"],
    genres: ["Klassiek", "Film", "Folk"],
    exploring: ["Ambient", "Electronic"],
    region: "Zwolle",
    online: false,
    bio: "Ik speel cello en schrijf strijkerspartijen. Van één losse laag tot een klein ensemble, live of op afstand.",
    link: "https://example.com/demo-eefje",
    email: "eefje@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
  {
    id: "kai",
    name: "Kai Vermeer",
    initials: "KV",
    roles: ["DJ", "Producer"],
    genres: ["Dance", "House", "UK garage"],
    exploring: ["Indie", "Afropop"],
    region: "Breda",
    online: true,
    bio: "Ik maak house en UK garage. Op zoek naar vocalisten, gitaristen en producers die een schets snel durven openbreken.",
    link: "https://example.com/demo-kai",
    email: "kai@demo.hotspot.invalid",
    badge: "Voorbeeldmaker",
  },
];

const calls = [
  {
    id: "cowriter-pop",
    ownerId: "daan",
    title: "Co-writer gezocht voor Nederlandstalige pop",
    type: "Co-write",
    role: "Songwriter",
    genre: "Pop",
    region: "Amsterdam",
    online: true,
    category: "schrijven",
    instrument: "",
    summary: "Ik heb een refrein en een eerste couplet over opnieuw beginnen. Wie wil het lied met me afschrijven?",
    project: "Een nieuwe Nederlandstalige popsong die ik zelf wil uitbrengen.",
    seeking: "Iemand die goed is met tekst én melodie en eerlijk zegt wanneer een regel niet werkt.",
    style: "MEAU, Froukje en Racoon — emotioneel, direct en melodisch.",
    timing: "Twee schrijfsessies in augustus. Als het klikt, maken we in september de demo af.",
    terms: "Voor we beginnen spreken we even af hoe we credits en de song verdelen.",
    published: "12 juli 2026",
  },
  {
    id: "vocalist-soul",
    ownerId: "jasper",
    title: "Vocalist gezocht voor warme neo-soul demo",
    type: "Demo-opname",
    role: "Vocalist",
    genre: "R&B",
    region: "Haarlem",
    online: false,
    category: "zang",
    instrument: "Stem",
    summary: "De track staat, maar mist nog een stem met een eigen kleur. Ik wil de vocal samen in de studio uitzoeken.",
    project: "Neo-soul demo met live keys en een ontspannen groove.",
    seeking: "Een vocalist die lekker achter de tel kan zingen, harmonieën hoort en ook durft te improviseren.",
    style: "Cleo Sol, H.E.R. en Jordan Rakei.",
    timing: "Opname in september in Haarlem.",
    terms: "We spreken vooraf af wat er met de demo gebeurt en hoe je in de credits komt.",
    published: "10 juli 2026",
  },
  {
    id: "film-score",
    ownerId: "nina",
    title: "Sounddesigner voor korte film",
    type: "Co-productie",
    role: "Sounddesigner",
    genre: "Film",
    region: "Online",
    online: true,
    category: "media",
    instrument: "",
    summary: "Ik zoek iemand die stationsgeluid kan ombouwen tot een subtiele soundwereld voor een korte documentaire.",
    project: "Documentaire van twaalf minuten over nachttreinen in Europa.",
    seeking: "Een sounddesigner die met veldopnames kan werken zonder alles glad te trekken.",
    style: "Textuur, stilte en organische elektronica.",
    timing: "Eerste montage in augustus; definitieve mix in oktober.",
    terms: "Voor de eerste sessie spreken we af wie wat maakt, waar het gebruikt wordt en hoe de credits lopen.",
    published: "9 juli 2026",
  },
  {
    id: "feedback-clubmix",
    ownerId: "lotte",
    title: "Wie wil mijn clubmix ruilen voor eerlijke feedback?",
    type: "Feedback",
    role: "Mix engineer",
    genre: "Electronic",
    region: "Online",
    online: true,
    category: "mix",
    instrument: "",
    summary: "Ik zit te lang op deze mix. Wie wil één keer echt goed luisteren? Ik luister net zo kritisch naar jouw track.",
    project: "Clubtrack van zes minuten met veel laag en percussie.",
    seeking: "Een producer of mixer met een goede luisteromgeving.",
    style: "Minimalistisch, ruimtelijk en percussief.",
    timing: "We wisselen de komende twee weken één track en onze notities uit.",
    terms: "Wederzijdse feedback; geen gebruik van elkaars audio zonder toestemming.",
    published: "8 juli 2026",
  },
  {
    id: "live-cellist",
    ownerId: "milan",
    title: "Cellist gezocht voor intieme livesessie",
    type: "Livesessie",
    role: "Cellist",
    genre: "Neoklassiek",
    region: "Rotterdam",
    online: false,
    category: "live",
    instrument: "Cello",
    summary: "Ik neem drie stukken live op met piano en strijkers en mis nog een cellist.",
    project: "Drie instrumentale composities, live opgenomen voor video.",
    seeking: "Een cellist die van blad kan spelen, maar niet schrikt als we een passage ter plekke anders doen.",
    style: "Intiem, akoestisch en filmisch.",
    timing: "Repetitie en opname in oktober.",
    terms: "Iedereen krijgt de opname voor het eigen portfolio en staat duidelijk in de credits. We delen pas iets als iedereen akkoord is.",
    published: "6 juli 2026",
  },
  {
    id: "afropop-producer",
    ownerId: "amara",
    title: "Producer voor energieke afropop single",
    type: "Co-productie",
    role: "Producer",
    genre: "Afropop",
    region: "Almere",
    online: true,
    category: "productie",
    instrument: "",
    summary: "Topline en tekst zijn er al. Ik zoek een producer die samen met mij de track wil bouwen.",
    project: "Toegankelijke afropop single met ruimte voor live percussie.",
    seeking: "Een producer die met mij wil zoeken naar de juiste groove, niet alleen een beat wil opsturen.",
    style: "Dansbaar, warm en melodisch.",
    timing: "Start in augustus, releaseplan bepalen we samen.",
    terms: "Co-productie; credits en eventuele verdeling vooraf samen vastleggen.",
    published: "4 juli 2026",
  },
  {
    id: "bassist-indieband",
    ownerId: "sem",
    title: "Bassist gezocht voor vaste indieband",
    type: "Vaste band",
    formation: "Vaste band",
    role: "Bassist",
    genre: "Indie",
    region: "Groningen",
    online: false,
    category: "band",
    instrument: "Basgitaar",
    summary: "We zijn met z'n drieën, hebben acht eigen nummers en zoeken een bassist die echt onderdeel van de band wil worden.",
    project: "Nederlandstalige indie met twee gitaren en zang. We repeteren iedere week en willen weer gaan spelen.",
    seeking: "Een bassist die niet alleen de grondtonen volgt, meedenkt over arrangementen en meestal bij de repetitie kan zijn.",
    style: "Gelaagde gitaren, melodische baslijnen en Nederlandstalige indie.",
    timing: "Kennismaken in augustus; vanaf september wekelijks repeteren in Groningen.",
    terms: "We zoeken een vast bandlid. Voor nieuw werk maken we samen duidelijke afspraken over credits en splits.",
    published: "18 juli 2026",
  },
  {
    id: "drummer-invaller",
    ownerId: "daan",
    title: "Drummer gezocht om tijdelijk in te vallen",
    type: "Tijdelijk invallen",
    formation: "Tijdelijk invallen",
    role: "Drummer",
    genre: "Pop",
    region: "Amsterdam",
    online: false,
    category: "band",
    instrument: "Drums",
    summary: "Onze drummer kan twee showcases niet. Wie kan de set met ons instuderen en invallen?",
    project: "Een compacte liveset van zeven eigen nummers met zang, gitaar, bas en toetsen.",
    seeking: "Een drummer die thuis goed voorbereidt, niet alles vol speelt en op korte termijn één repetitie kan doen.",
    style: "Melodieuze pop met een organische, kleine livebezetting.",
    timing: "Eén repetitie eind augustus en twee showcases in september.",
    terms: "Het gaat om één repetitie en twee shows. Als je iets nieuws aan de set toevoegt, spreken we daar vooraf credits over af.",
    published: "17 juli 2026",
  },
  {
    id: "toetsenist-soulformatie",
    ownerId: "raya",
    title: "Toetsenist gezocht voor nieuwe soulformatie",
    type: "Projectformatie",
    formation: "Projectformatie",
    role: "Toetsenist",
    genre: "Soul",
    region: "Den Haag",
    online: false,
    category: "band",
    instrument: "Toetsen",
    summary: "Ik wil een nieuwe soulband beginnen en zoek een toetsenist om de eerste drie songs mee uit te werken.",
    project: "Een nieuwe bezetting die eerst drie songs uitwerkt en daarna beslist over een langer vervolg.",
    seeking: "Iemand met lekkere voicings, goede sounds en zin om samen aan arrangementen te sleutelen.",
    style: "Warme neo-soul, open grooves en veel ruimte voor samenspel.",
    timing: "Drie proefsessies in september in Den Haag.",
    terms: "We proberen eerst drie sessies. Daarna kijken we samen of we als band verder willen. Credits spreken we per song af.",
    published: "16 juli 2026",
  },
  {
    id: "game-composer",
    ownerId: "sophia",
    title: "Componist gezocht voor kleine gamejam",
    type: "Gamejam",
    role: "Componist",
    genre: "Games",
    region: "Eindhoven",
    online: true,
    category: "media",
    instrument: "",
    summary: "We bouwen in één weekend een kleine game en missen nog iemand voor de muziek.",
    project: "Experimentele gamejam met een team van vier makers.",
    seeking: "Een componist die snel kan werken en het leuk vindt als muziek op de speler reageert.",
    style: "Speels, elektronisch en reactief.",
    timing: "Weekend van 18–20 september.",
    terms: "Creatieve gamejam; iedereen behoudt eigen werk en krijgt credits.",
    published: "2 juli 2026",
  },
  {
    id: "guitar-hooks",
    ownerId: "kai",
    title: "Gitarist voor UK-garage hooks",
    type: "Remote sessie",
    role: "Gitarist",
    genre: "Dance",
    region: "Online",
    online: true,
    category: "zang",
    instrument: "Gitaar",
    summary: "Ik heb twee UK-garage schetsen die nog één goede gitaarhook kunnen gebruiken.",
    project: "Twee UK-garage ideeën met veel ruimte in het middengebied.",
    seeking: "Een gitarist die thuis clean kan opnemen en een paar korte, ritmische ideeën wil proberen.",
    style: "Clean, kort en verrassend.",
    timing: "Bestanden uitwisselen in augustus.",
    terms: "We kiezen de hook samen. Voor we iets uitbrengen spreken we credits en gebruik af.",
    published: "1 juli 2026",
  },
];

const openWorkItems = [
  {
    id: "work-refrein",
    ownerId: "daan",
    title: "Een half refrein zoekt een antwoordstem",
    existing: "Melodie, eerste verse en een ruwe refreinschets van 0:46.",
    missing: "Een tweede stem die inhoudelijk antwoordt, plus twee regels tekst.",
    role: "Vocalist / topliner",
    firstStep: "Test in één online sessie drie korte antwoordregels.",
    deadline: "Binnen 7 dagen",
    genre: "Nederlandstalig · Pop",
    discipline: "Songwriting · Zang",
    stage: "Bijdrage gezocht",
    challengeEntryId: "refrein-zonder-tweede-stem",
    callId: "cowriter-pop",
    communityPostId: "refrein-zonder-slot",
  },
  {
    id: "work-gitaarhooks",
    ownerId: "kai",
    title: "Twee UK-garage schetsen zoeken één gitaarhook",
    existing: "Twee productieschetsen met ritme, bas en ruimte in het middengebied.",
    missing: "Een korte, cleane gitaarhook die niet nog een extra laag wordt.",
    role: "Gitarist",
    firstStep: "Stuur drie droge takes; kies daarna samen één richting.",
    deadline: "In augustus",
    genre: "UK garage · Dance",
    discipline: "Gitaar · Productie",
    stage: "Bijdrage gezocht",
    callId: "guitar-hooks",
    communityPostId: "gitaarhooks-gevraagd",
  },
  {
    id: "work-pianoritme",
    ownerId: "milan",
    title: "Pianomotief zoekt ritme zonder vaste beat",
    existing: "Een volledig pianomotief van 1:38.",
    missing: "Ritmische beweging die de compositie niet kleiner maakt.",
    role: "Producer / percussionist",
    firstStep: "Maak drie texturen en kies er samen één voor de demo.",
    deadline: "Binnen 10 dagen",
    genre: "Neoklassiek · Electronic",
    discipline: "Compositie · Productie",
    stage: "Open werk",
    challengeEntryId: "piano-naar-productie",
  },
  {
    id: "result-nachtlijn",
    ownerId: "nina",
    title: "Nachtlijn",
    existing: "Gezamenlijke score gebouwd uit eigen stationsopnames.",
    missing: "Geen open bijdrage; het team deelt resultaat en credits.",
    role: "Teamresultaat",
    firstStep: "Bespreek de gemaakte keuzes en controleer de credits.",
    deadline: "Afgerond voorbeeld",
    genre: "Film · Ambient",
    discipline: "Compositie · Sounddesign",
    stage: "Resultaat bevestigd",
    communityPostId: "release-nachtlijn",
  },
];

const communityRooms = [
  { id: "open-werk", label: "Open werk", note: "Schetsen, vragen en frisse oren", description: "Bekijk wat er al ligt. Reageer inhoudelijk of help de maker de ontbrekende bijdrage scherper te maken." },
  { id: "bijdragen", label: "Bijdragen gezocht", note: "Eén duidelijke rol of toevoeging", description: "Hier staat werk met een concrete ontbrekende bijdrage, gewenste rol en eerste haalbare stap." },
  { id: "samen-maken", label: "Samen aan het maken", note: "Matches, sessies en tussenversies", description: "Volg teams die een voorstel wederzijds accepteerden en nu samen naar een klein resultaat werken." },
  { id: "resultaten", label: "Resultaten & credits", note: "Demo's, releases en volledige teams", description: "Bekijk wat teams samen afronden en hoe zij rollen, credits en open rechtenpunten zichtbaar maken." },
  { id: "afspraken", label: "Afspraken & rechten", note: "Credits, splits en sessieafspraken", description: "Bespreek praktische en juridische aandachtspunten vóór publicatie, in gewone mensentaal." },
];

const communityPosts = [
  {
    id: "refrein-zonder-slot",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    workStatus: "Feedback op refrein",
    genres: ["R&B", "Pop"],
    room: "bijdragen",
    makerId: "raya",
    title: "Mijn refrein komt nog niet binnen. Horen jullie waarom?",
    excerpt: "De coupletten voelen goed, maar bij het refrein gebeurt er nog te weinig. Ik wil niet gewoon harder gaan zingen. De mix is nog ruw; het gaat me nu vooral om de melodie.",
    prompt: "Wat doet maat drie voor jullie: komt hij eindelijk los of raak ik jullie daar kwijt?",
    age: "42 min",
    createdDays: 0,
    activityHours: 1,
    useful: 6,
    comments: [
      { makerId: "daan", text: "Voor mij zit het vooral in de tekst van maat drie. Die wordt ineens best vaag. Ik zou de melodie laten staan en daar één duidelijkere zin proberen." },
      { makerId: "milan", text: "Die sprong vind ik juist goed. Misschien de basnoot eronder niet meteen laten oplossen? Dan blijft er spanning zonder dat je harder hoeft." },
    ],
    link: { href: "#/oproep/cowriter-pop", label: "Bekijk verwante co-write" },
  },
  {
    id: "release-nachtlijn",
    type: "release",
    typeLabel: "Nieuwe release",
    workStatus: "Gezamenlijk resultaat",
    genres: ["Film", "Ambient"],
    room: "resultaten",
    makerId: "nina",
    title: "Nachtlijn is uit — bijna alle ritmes komen van het station",
    excerpt: "We namen piepende deuren, omroepen en een rolkoffer op en bouwden daar de score mee. Best spannend om zoveel weg te laten, maar nu klinkt de trein nog echt als een trein.",
    prompt: "Credits: compositie Nina · sounddesign Sophia · cello Eefje",
    age: "Gisteren",
    createdDays: 1,
    activityHours: 18,
    useful: 11,
    comments: [
      { makerId: "eefje", text: "Die cellolaag was één take. We hebben de adem en boogwissels gewoon laten zitten; zonder die geluiden werd het meteen te netjes." },
      { makerId: "sophia", text: "Voor de zekerheid hebben we alleen onze eigen opnames gebruikt, plus geluid waar we toestemming voor hadden." },
    ],
    link: { href: "#/maker/nina", label: "Ontmoet de maker" },
  },
  {
    id: "credits-voor-de-sessie",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    workStatus: "Credits vóór de sessie",
    genres: ["Genrevrij"],
    room: "afspraken",
    makerId: "youssef",
    title: "Hoe beginnen jullie over credits zonder dat het meteen zwaar wordt?",
    excerpt: "Ik wil het wel op tijd bespreken, maar ook niet de sessie openen alsof we bij een advocaat zitten. Hoe gooien jullie dit normaal op tafel?",
    prompt: "Heb je een zin die je zelf echt gebruikt?",
    age: "2 uur",
    createdDays: 0,
    activityHours: 2,
    useful: 9,
    comments: [
      { makerId: "lotte", text: "Ik zeg meestal gewoon: ‘Zullen we straks even opschrijven wie wat heeft gedaan?’ Dan weet iedereen dat het gesprek nog komt, zonder dat je meteen percentages hoeft te roepen." },
    ],
    link: { href: "#/community/room/afspraken", label: "Bekijk afspraken & rechten" },
  },
  {
    id: "maker-lotte",
    type: "samenwerking",
    typeLabel: "Teamupdate",
    workStatus: "Mixruil gestart",
    genres: ["Electronic", "House"],
    room: "samen-maken",
    makerId: "lotte",
    title: "Lotte en Jasper testen twee mixrichtingen op dezelfde hook",
    excerpt: "De match is bevestigd. Lotte maakt een droge, ritmische mix en Jasper een bredere versie; vrijdag kiezen ze samen welke richting het refrein sterker maakt.",
    prompt: "Eerste kleine resultaat: twee versies en één gezamenlijke keuze.",
    age: "Deze week",
    createdDays: 5,
    activityHours: 38,
    pinned: true,
    useful: 14,
    comments: [
      { makerId: "jasper", text: "Die vraag hielp bij mijn mix echt. Vooral toen ze vroeg wat er juist níét netjes hoefde te klinken." },
    ],
    link: { href: "#/challenges/finish-together/project", label: "Bekijk hoe een team verder werkt" },
  },
  {
    id: "gitaarhooks-gevraagd",
    type: "samenwerking",
    typeLabel: "Samenwerking gezocht",
    workStatus: "Gitaarbijdrage gezocht",
    genres: ["UK garage", "Dance"],
    room: "bijdragen",
    makerId: "kai",
    title: "Wie wil gitaar proberen op twee UK-garage schetsen?",
    excerpt: "De tracks hebben al genoeg lagen; ik zoek juist één klein gitaarmotief dat blijft hangen. Liefst iemand die thuis een paar droge takes kan opnemen.",
    prompt: "Klinkt dit als iets voor jou? Stuur Kai een bericht via de oproep.",
    age: "3 uur",
    createdDays: 0,
    activityHours: 3,
    useful: 4,
    comments: [
      { makerId: "sem", text: "Zal ik eerst drie korte dingen droog inspelen? Dan kunnen we er eentje kiezen voordat ik helemaal losga met effecten." },
    ],
    link: { href: "#/oproep/guitar-hooks", label: "Open de samenwerkingsoproep" },
  },
  {
    id: "couplet-van-perspectief",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "jasper",
    title: "Mijn tweede couplet wisselt van perspectief — werkt dat?",
    excerpt: "In het eerste couplet zit je helemaal bij één persoon. In het tweede kijk ik ineens naar de hele kamer. Ik twijfel of dat mooi openbreekt of gewoon voelt alsof er een ander lied begint.",
    prompt: "Blijven jullie bij hetzelfde verhaal, of raak ik je kwijt?",
    age: "13 dagen geleden",
    createdDays: 13,
    activityHours: 120,
    useful: 8,
    comments: [
      { makerId: "raya", text: "Vanaf regel twee werkt het voor mij. De eerste regel klinkt nu wel alsof iemand anders het verhaal overneemt." },
      { makerId: "youssef", text: "Kun je één ding uit het eerste couplet terug laten komen? Een jas, glas, wat dan ook. Dan voelt het nog als dezelfde kamer." },
    ],
    link: { href: "#/oproep/cowriter-pop", label: "Bekijk de co-write" },
  },
  {
    id: "kick-en-bas-kleine-speakers",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "open-werk",
    makerId: "milan",
    title: "Mijn kick en bas verdwijnen op kleine speakers. Wat checken jullie eerst?",
    excerpt: "In de studio beweegt het lekker, op mijn telefoon blijft er bijna niks over. Ik heb genoeg plugins; ik zoek vooral een simpele manier om dit voortaan eerder te horen.",
    prompt: "Wat is jullie vaste check voor kick en bas?",
    age: "6 weken geleden · gisteren weer actief",
    createdDays: 45,
    activityHours: 24,
    useful: 16,
    comments: [
      { makerId: "lotte", text: "Ik zet hem heel zacht en in mono. Als ik alleen nog de tik hoor, check ik of de bas ook genoeg boventonen heeft." },
      { makerId: "kai", text: "Voor mij helpt één vaste referentietrack meer dan tien verschillende speakers. Dan hoor ik tenminste waar mijn laag afwijkt." },
    ],
    link: { href: "#/maker/milan", label: "Bekijk Milans profiel" },
  },
  {
    id: "release-onderstroom",
    type: "release",
    typeLabel: "Nieuwe release",
    room: "resultaten",
    makerId: "sophia",
    title: "Onderstroom is uit — uiteindelijk hebben we de helft weggegooid",
    excerpt: "De eerste versie zat behoorlijk vol. Na samen luisteren bleven alleen ritmische ruis, twee stemmen en één lage synth over. Dat bleek genoeg.",
    prompt: "Credits: productie Sophia · vocalen Raya · mix Lotte",
    age: "3 weken geleden",
    createdDays: 21,
    activityHours: 48,
    useful: 12,
    comments: [
      { makerId: "raya", text: "Ik vond die lege ruimte eerst best ongemakkelijk. Nu hoor ik juist iedere ademhaling, dus gelukkig hebben we hem niet weer volgezet." },
    ],
    link: { href: "#/maker/sophia", label: "Ontmoet Sophia" },
  },
  {
    id: "demo-zonder-reactie",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "sem",
    title: "Meteen zang, of eerst acht maten intro?",
    excerpt: "Ik heb twee versies. De ene begint direct met de eerste zin, de andere laat de gitaren acht maten lopen. Verder zijn ze precies hetzelfde en ik hoor het zelf niet meer.",
    prompt: "Welke versie zou jij niet wegklikken?",
    age: "7 dagen geleden",
    createdDays: 7,
    activityHours: 168,
    useful: 1,
    comments: [],
    link: { href: "#/maker/sem", label: "Bekijk Sems profiel" },
  },
  {
    id: "snare-zonder-transient",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "milan",
    title: "Is deze snare te zacht geworden?",
    excerpt: "Ik heb de transient flink afgerond. Op mijn koptelefoon vind ik dat fijn, maar op kleine speakers wordt het misschien allemaal een beetje slap.",
    prompt: "Mis je de klap, of krijgt de zang zo juist genoeg ruimte?",
    age: "9 dagen geleden",
    createdDays: 9,
    activityHours: 74,
    useful: 5,
    comments: [],
    link: { href: "#/maker/milan", label: "Bekijk Milans profiel" },
  },
  {
    id: "scratchvocal-of-eindtake",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "raya",
    title: "De scratchvocal voelt beter dan de eindtake. Wat zouden jullie bewaren?",
    excerpt: "De eerste opname ruist en sommige woorden zitten niet helemaal lekker, maar er zit een haast in die ik daarna niet meer terugkreeg.",
    prompt: "Welke momenten uit de scratch zouden jullie in de nette take plakken?",
    age: "2 weken geleden",
    createdDays: 14,
    activityHours: 96,
    useful: 10,
    comments: [
      { makerId: "nina", text: "Die inademing voor het tweede refrein zou ik sowieso houden. Daardoor geloof ik de inzet meteen, ook als de rest uit de nette take komt." },
      { makerId: "lotte", text: "Kies niet alleen per hele zin. Soms is één woord uit de scratch al genoeg om de nette take weer te laten leven." },
    ],
    link: { href: "#/maker/raya", label: "Bekijk Raya's profiel" },
  },
  {
    id: "release-kleine-uren",
    type: "release",
    typeLabel: "Nieuwe release",
    room: "resultaten",
    makerId: "sem",
    title: "Kleine uren is uit — we mochten per stuk maar één laag toevoegen",
    excerpt: "We bleven maar nieuwe dingen stapelen. Toen maakten we één regel: per deel mocht ieder van ons maar één nieuw element toevoegen. Ineens was de track af.",
    prompt: "Credits: tekst en zang Sem · productie Kai · mix Milan",
    age: "8 dagen geleden",
    createdDays: 8,
    activityHours: 82,
    useful: 7,
    comments: [
      { makerId: "kai", text: "Die regel scheelde echt. We stopten met alle drie tegelijk problemen oplossen en het was meteen duidelijker wie wat had bedacht." },
    ],
    link: { href: "#/maker/sem", label: "Ontmoet Sem" },
  },
  {
    id: "release-glaslijn",
    type: "release",
    typeLabel: "Nieuwe release",
    room: "resultaten",
    makerId: "eefje",
    title: "Glaslijn is uit — de cello werd uiteindelijk bijna een drumloop",
    excerpt: "Ik speelde vier korte bewegingen op cello. Sophia knipte ze tot een pulserende laag, maar je hoort de boog en mijn timing nog steeds terug.",
    prompt: "Credits: cello en arrangement Eefje · sounddesign Sophia · mix Lotte",
    age: "17 dagen geleden",
    createdDays: 17,
    activityHours: 132,
    useful: 13,
    comments: [
      { makerId: "sophia", text: "We hebben de aanzet van de boog expres niet strak geknipt. Zodra ik dat wel deed, klonk het meteen als een preset." },
      { makerId: "daan", text: "Leuk dat jullie ook de bronopnames noemen in de credits. Dan hoor je pas hoeveel van die groove al in het spel zat." },
    ],
    link: { href: "#/maker/eefje", label: "Ontmoet Eefje" },
  },
  {
    id: "brug-na-tweede-refrein",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "open-werk",
    makerId: "jasper",
    title: "Brug erbij, of maak ik het lied dan alleen maar langer?",
    excerpt: "Na het tweede refrein weet je wel waar het heen gaat. Ik heb een brug geprobeerd, maar nu zitten er vier verschillende ideeën in één track.",
    prompt: "Wat zouden jullie aan het laatste refrein veranderen zonder een nieuw deel toe te voegen?",
    age: "10 dagen geleden",
    createdDays: 10,
    activityHours: 88,
    useful: 6,
    comments: [
      { makerId: "raya", text: "Wat als je de eerste twee regels van het laatste refrein weglaat? Dan val je er middenin en voelt het toch anders." },
    ],
    link: { href: "#/maker/jasper", label: "Bekijk Jaspers profiel" },
  },
  {
    id: "klinker-op-hoge-noot",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "open-werk",
    makerId: "sem",
    title: "Mijn belangrijkste woord klinkt gekunsteld op de hoge noot",
    excerpt: "De melodie wil daar een lange noot, maar zodra ik het zing klinkt het woord niet meer alsof ik het echt zou zeggen.",
    prompt: "Veranderen jullie dan de melodie, de woordvolgorde of stiekem de klinker?",
    age: "3 weken geleden",
    createdDays: 22,
    activityHours: 164,
    useful: 15,
    comments: [
      { makerId: "raya", text: "Ik probeer eerst de woordvolgorde. Pas als dat niks doet verander ik de klinker een beetje, anders hoor je meteen dat de melodie heeft gewonnen." },
      { makerId: "eefje", text: "Misschien de medeklinker net vóór de tel zetten? Dan kan de klinker lang door, maar blijft het woord wel duidelijk." },
    ],
    link: { href: "#/maker/sem", label: "Bekijk Sems profiel" },
  },
  {
    id: "vocal-doubles-breedte",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "lotte",
    title: "Maken deze brede doubles het refrein groter of juist vager?",
    excerpt: "Met brede doubles wordt het refrein groot, maar de woorden schuiven ook naar de zijkant. Ik heb daarom een smallere, donkerdere versie gemaakt.",
    prompt: "In welke versie blijft de hoofdvocal het best overeind?",
    age: "12 dagen geleden",
    createdDays: 12,
    activityHours: 92,
    useful: 9,
    comments: [
      { makerId: "milan", text: "De smallere versie voor mij. Misschien alleen de laatste twee woorden breed trekken? Dan krijg je het effect toch even." },
    ],
    link: { href: "#/maker/lotte", label: "Bekijk Lottes profiel" },
  },
  {
    id: "roommic-in-mono",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "open-werk",
    makerId: "daan",
    title: "Mijn roommics verdwijnen bijna helemaal in mono. Waar begin ik?",
    excerpt: "In stereo is de diepte precies goed, maar in mono blijft er bijna niks van de ruimte over. Voor ik plugins ga proberen wil ik snappen waar het misgaat.",
    prompt: "Wat zouden jullie als eerste solo zetten of omdraaien?",
    age: "4 weken geleden",
    createdDays: 28,
    activityHours: 204,
    useful: 18,
    comments: [
      { makerId: "milan", text: "Ik zou beginnen met mid plus één roomkanaal. Werkt dat, zet dan pas de tweede room erbij. Dan hoor je snel waar hij wegvalt." },
      { makerId: "sophia", text: "Check ook even wat er echt links en rechts zit. Misschien draagt één kant vooral vertraagde reflecties en eet die in mono de andere op." },
    ],
    link: { href: "#/maker/daan", label: "Bekijk Daans profiel" },
  },
  {
    id: "eerste-kwartier-sessie",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "afspraken",
    makerId: "youssef",
    title: "Wat spreken jullie af voordat een nieuwe sessie echt begint?",
    excerpt: "Als we niks afspreken, blijkt na een uur vaak dat iedereen iets anders dacht te gaan maken. Ik wil ook niet eerst een halve vergadering houden.",
    prompt: "Welke twee of drie vragen stellen jullie altijd aan het begin?",
    age: "11 dagen geleden",
    createdDays: 11,
    activityHours: 90,
    useful: 12,
    comments: [
      { makerId: "nina", text: "Ik vraag wat er vandaag echt af moet, wat nog gewoon een experiment mag zijn en wie aan het eind de bestanden heeft." },
      { makerId: "jasper", text: "Wij kiezen vaak één referentie voor de energie en eentje voor wat we juist níét willen maken. Dat laatste helpt verrassend goed." },
    ],
    link: { href: "#/community/room/afspraken", label: "Bekijk afspraken & rechten" },
  },
  {
    id: "stems-en-versienamen",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "afspraken",
    makerId: "kai",
    title: "Hoe noemen jullie stems zonder na een week gek te worden?",
    excerpt: "We hebben nu drie exports die bijna hetzelfde heten en natuurlijk werkt iemand alweer in de verkeerde versie. Wat is jullie simpele systeem?",
    prompt: "Hoe zetten jullie datum, maker en versie in één bestandsnaam?",
    age: "19 dagen geleden",
    createdDays: 19,
    activityHours: 148,
    useful: 4,
    comments: [],
    link: { href: "#/maker/kai", label: "Bekijk Kai's profiel" },
  },
  {
    id: "splits-na-de-sessie",
    type: "vraag",
    typeLabel: "Vraag aan makers",
    room: "afspraken",
    makerId: "daan",
    title: "Splitsheet na de sessie: wat schrijven jullie sowieso op?",
    excerpt: "Oud onderwerp, maar nog steeds handig: wat leg je dezelfde dag vast zodat je drie maanden later niet hoeft te gokken?",
    prompt: "Uit het archief · met een voorbeeld van een korte recap-mail.",
    age: "2 maanden geleden",
    createdDays: 68,
    activityHours: 240,
    archived: true,
    useful: 23,
    comments: [
      { makerId: "youssef", text: "Wij zetten dezelfde dag de namen, rollen, werktitel en open punten in een mail. Percentages pas als iedereen die mail heeft gezien." },
      { makerId: "lotte", text: "Schrijf ook op wie de sessiebestanden bewaart en wie een volgende versie rondstuurt. Dat scheelt later echt gedoe." },
      { makerId: "nina", text: "Een korte afspraak over samples en veldopnames hoort er voor mij altijd bij." },
    ],
    link: { href: "#/community/room/afspraken", label: "Bekijk afspraken & rechten" },
  },
  {
    id: "eerste-mix-buitenbeeld",
    type: "feedback",
    typeLabel: "Werk in uitvoering",
    room: "open-werk",
    makerId: "lotte",
    title: "Een maand niet geluisterd — dit hoorde ik daarna pas",
    excerpt: "Ik zat zo lang in deze mix dat alles een probleem werd. Na een maand hoorde ik ineens dat maar twee dingen me echt stoorden.",
    prompt: "Uit het archief · hoe resetten jullie je oren als je te lang aan een mix zit?",
    age: "5 weken geleden",
    createdDays: 36,
    activityHours: 310,
    archived: true,
    useful: 18,
    comments: [
      { makerId: "milan", text: "Voor ik pauze neem schrijf ik één zin op over wat de track moet doen. Als ik terugkom luister ik eerst alleen met die zin erbij." },
    ],
    link: { href: "#/maker/lotte", label: "Bekijk Lottes profiel" },
  },
  {
    id: "koorlaag-op-afstand",
    type: "samenwerking",
    typeLabel: "Teamupdate",
    workStatus: "Opnamesessie bezig",
    room: "samen-maken",
    makerId: "eefje",
    title: "Vier stemmen op afstand bouwen nu één koorlaag",
    excerpt: "De match staat. Iedereen neemt thuis één stem op met dezelfde gidsstem en bestandsnamen; zondag kiest het team samen de eerste koorversie.",
    prompt: "Volgende stap: vier losse takes samenbrengen tot één hoorbare teamversie.",
    age: "4 dagen geleden · vandaag actief",
    createdDays: 4,
    activityHours: 6,
    useful: 27,
    comments: [
      { makerId: "sophia", text: "Een goede gidsstem en vaste bestandsnamen hielpen veel meer dan nóg een videogesprek." },
      { makerId: "raya", text: "Iedereen stuurde eerst een eigen take zonder de anderen te horen. Pas daarna kozen we samen, anders gaat de eerste versie alles bepalen." },
    ],
    link: { href: "#/challenges/finish-together/project", label: "Bekijk de projectroute" },
  },
];

const communityTypes = [
  { id: "alles", label: "Alles" },
  { id: "feedback", label: "Feedback" },
  { id: "release", label: "Releases" },
  { id: "vraag", label: "Vragen" },
  { id: "maker", label: "Makers" },
  { id: "samenwerking", label: "Samenwerken" },
];

const communityViews = [
  { id: "actief", label: "Recent" },
  { id: "onbeantwoord", label: "Onbeantwoord" },
  { id: "volgend", label: "Volgend" },
  { id: "archief", label: "Archief" },
];

const initialState = () => ({
  user: { id: "demo-user", name: "Jij", initials: "JI" },
  filters: { query: "", category: "", genre: "", role: "", instrument: "", formation: "", region: "" },
  makerQuery: "",
  interest: null,
  blocked: new Set(),
  reports: [],
  closedCalls: {},
  communityFilter: "alles",
  communityView: "actief",
  communityQuery: "",
  communityGenre: "",
  followedTopics: new Set(["refrein-zonder-slot", "credits-voor-de-sessie"]),
  followedRooms: new Set(["bijdragen", "afspraken"]),
  privateMessages: [],
  usefulPosts: new Set(),
  userCommunityPosts: [],
  communityReplies: {},
  challengeJourney: {
    proposalCreated: false,
    proposalAccepted: false,
    sessionCompleted: false,
    demoConfirmed: false,
    ownerCreditsConfirmed: false,
    collaboratorCreditsConfirmed: false,
    entryId: null,
    idea: "",
  },
});

let state = initialState();
let lastFocusedElement = null;

const main = document.querySelector("#main-content");
const dialog = document.querySelector("#app-dialog");
const dialogContent = document.querySelector("#dialog-content");
const headerActions = document.querySelector("#header-actions");
const toastRegion = document.querySelector("#toast-region");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function containsDirectContactDetails(value = "") {
  const text = String(value);
  const patterns = [
    /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
    /\b(?:https?:\/\/|www\.)\S+/i,
    /\b[a-z0-9-]+\.(?:nl|com|net|org|io|me|music)(?:\/\S*)?\b/i,
    /(?:^|\s)@[a-z0-9._-]{2,}\b/i,
    /\b(?:\+?31|0)\s*(?:\(?\d{1,3}\)?[\s.-]*){2,}\d{2,}\b/i,
    /\b(?:whatsapp|signal|telegram|discord|snapchat|instagram|tiktok|telefoon|bel me|app me)\b/i,
    /\b[\p{L}][\p{L}'-]*(?:straat|laan|weg|plein|gracht|kade|dreef)\s+\d{1,4}[a-z]?\b/iu,
  ];
  return patterns.some((pattern) => pattern.test(text));
}

function withClosedCall(closedCalls, callId, outcome) {
  if (!callId || !String(outcome).trim()) throw new Error("Oproep en uitkomst zijn verplicht.");
  return { ...closedCalls, [callId]: String(outcome).trim() };
}

function closedCallOutcome(closedCalls, callId) {
  return closedCalls[callId] || "";
}

function makerById(id) {
  return makers.find((maker) => maker.id === id);
}

function callById(id) {
  return calls.find((call) => call.id === id);
}

function categoryById(id) {
  return categories.find((category) => category.id === id);
}

function challengeById(id) {
  return challenges.find((challenge) => challenge.id === id);
}

function challengeEntryById(id) {
  return challengeEntries.find((entry) => entry.id === id);
}

function openWorkById(id) {
  return openWorkItems.find((item) => item.id === id);
}

function openWorkForSource({ challengeEntryId = null, callId = null, communityPostId = null } = {}) {
  return openWorkItems.find((item) =>
    (challengeEntryId && item.challengeEntryId === challengeEntryId) ||
    (callId && item.callId === callId) ||
    (communityPostId && item.communityPostId === communityPostId),
  );
}

function openWorkForPost(post) {
  const linked = openWorkForSource({ communityPostId: post?.id });
  if (linked || !post?.missing) return linked;
  return {
    id: `session-${post.id}`,
    ownerId: post.makerId || "demo-user",
    title: post.title,
    existing: post.excerpt,
    missing: post.missing,
    role: post.role,
    firstStep: post.firstStep,
    deadline: post.deadline,
    genre: communityGenres(post).join(" · "),
    discipline: post.discipline,
    stage: post.workStatus || "Open werk",
    communityPostId: post.id,
  };
}

function openWorkHref(item) {
  if (!item) return "#/community";
  if (item.callId) return `#/oproep/${item.callId}`;
  if (item.challengeEntryId) {
    const entry = challengeEntryById(item.challengeEntryId);
    return entry ? `#/challenges/${entry.challengeId}` : "#/challenges";
  }
  if (item.communityPostId) return `#/community/topic/${item.communityPostId}`;
  return "#/community";
}

function openWorkSummary(item, { compact = false } = {}) {
  if (!item) return "";
  if (compact) {
    return `<div class="open-work-compact"><span>${escapeHtml(item.stage)}</span><strong>${escapeHtml(item.missing)}</strong><small>${escapeHtml(item.firstStep)}</small></div>`;
  }
  return `<section class="open-work-summary" aria-label="Open werk">
    <div class="open-work-summary-head"><span>${escapeHtml(item.stage)}</span><strong>${escapeHtml(item.title)}</strong></div>
    <dl>
      <div><dt>Wat ligt er al?</dt><dd>${escapeHtml(item.existing)}</dd></div>
      <div><dt>Welke bijdrage ontbreekt?</dt><dd>${escapeHtml(item.missing)}</dd></div>
      <div><dt>Eerste kleine stap</dt><dd>${escapeHtml(item.firstStep)}</dd></div>
      <div><dt>Rol en termijn</dt><dd>${escapeHtml(item.role)} · ${escapeHtml(item.deadline)}</dd></div>
    </dl>
    ${genreTags(item.genre.split(" · "), "Genres van dit open werk")}
  </section>`;
}

function entriesForChallenge(challengeId) {
  return challengeEntries.filter((entry) => entry.challengeId === challengeId);
}

function communityRoomById(id) {
  return communityRooms.find((room) => room.id === id);
}

function allCommunityPosts() {
  return [...state.userCommunityPosts, ...communityPosts];
}

function communityPostById(id) {
  return allCommunityPosts().find((post) => post.id === id);
}

function communityComments(post) {
  return [...(post.comments || []), ...(state.communityReplies[post.id] || [])];
}

function unique(items) {
  return [...new Set(items)].sort((a, b) => a.localeCompare(b, "nl"));
}

const imageDimensions = {
  "assets/maker-songwriter-composer.webp": [800, 1000],
  "assets/maker-vocalist-instrumentalist.webp": [800, 1202],
  "assets/maker-producer-beatmaker.webp": [800, 1200],
  "assets/maker-mix-mastering.webp": [800, 1200],
};

function imageSizeAttributes(src) {
  const [width, height] = imageDimensions[src] || [];
  return width && height ? `width="${width}" height="${height}"` : "";
}

function avatar(maker, size = "") {
  if (maker.portrait) {
    return `<img class="avatar avatar-photo ${size}" src="${escapeHtml(maker.portrait)}" ${imageSizeAttributes(maker.portrait)} alt="" loading="lazy" decoding="async" />`;
  }
  return `<span class="avatar ${size}" aria-hidden="true">${escapeHtml(maker.initials)}</span>`;
}

function tags(items) {
  return `<div class="tag-list">${items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}</div>`;
}

function communityGenres(post) {
  if (post.genres?.length) return post.genres;
  if (post.room === "afspraken") return ["Genrevrij"];
  const author = post.author || makerById(post.makerId);
  return author?.genres?.slice(0, 2) || ["Genrevrij"];
}

function communityGenreOptions() {
  return unique(allCommunityPosts().flatMap((post) => communityGenres(post)));
}

function genreTags(items, label = "Genres") {
  return `<div class="genre-tag-list" aria-label="${escapeHtml(label)}">${items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>`;
}

function routeInfo() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  return { page: parts[0] || "home", id: parts[1] || null, subId: parts[2] || null };
}

function setDocumentTitle(label) {
  document.title = `${label} — Hotspot conceptdemo`;
}

function renderHeader() {
  const { page } = routeInfo();
  const onOpenWork = ["community", "oproepen", "oproep"].includes(page);
  headerActions.innerHTML = `
    <a class="button ${onOpenWork ? "button-secondary" : ""}" href="${onOpenWork ? "#/community" : "#/challenges/finish-together"}">${onOpenWork ? "Bekijk open werk" : "Start voorbeeldreis"}</a>
  `;

  const navPage = ["oproepen", "oproep"].includes(page) ? "community" : page === "maker" ? "makers" : page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === navPage;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function callCard(call) {
  const owner = makerById(call.ownerId);
  const category = categoryById(call.category);
  const work = openWorkForSource({ callId: call.id });
  const closed = Boolean(closedCallOutcome(state.closedCalls, call.id));
  const cardTags = call.formation
    ? [call.formation, call.role, call.genre]
    : [call.role, call.genre, call.online ? "Online mogelijk" : call.region];
  return `
    <article class="call-card">
      <div class="card-top">
        <span class="badge">${escapeHtml(work?.stage || category?.label || "Open werk")}</span>
        <span class="status-pill ${closed ? "warning" : "success"}">${closed ? "Gesloten" : "Open"}</span>
      </div>
      <h3><a href="#/oproep/${call.id}">${escapeHtml(call.title)}</a></h3>
      <p class="muted">${escapeHtml(call.summary)}</p>
      ${work ? openWorkSummary(work, { compact: true }) : ""}
      ${tags(cardTags)}
      <div class="card-bottom">
        <div class="maker-row">
          ${avatar(owner)}
          <div>
            <strong>${escapeHtml(owner.name)}</strong>
            <div class="small muted">${escapeHtml(call.region)}</div>
          </div>
        </div>
        <span class="call-card-action">Bekijk bijdrage →</span>
      </div>
    </article>`;
}

function makerCard(maker) {
  const blocked = state.blocked.has(maker.id);
  const currentWork = openWorkItems.find((item) => item.ownerId === maker.id);
  return `
    <article class="maker-card">
      <div class="card-top">
        <span class="badge">Demoprofiel</span>
        ${blocked ? '<span class="status-pill danger">Geblokkeerd</span>' : ""}
      </div>
      ${maker.portrait ? `<img class="maker-card-image" src="${escapeHtml(maker.portrait)}" ${imageSizeAttributes(maker.portrait)} alt="Fictief portret van ${escapeHtml(maker.name)}" loading="lazy" decoding="async" />` : `<div class="maker-card-placeholder">${avatar(maker, "avatar-lg")}</div>`}
      <h3>${escapeHtml(maker.name)}</h3>
      <p class="meta"><span>${escapeHtml(maker.roles.join(" · "))}</span><span>${escapeHtml(maker.region)}</span></p>
      ${tags(maker.genres)}
      <p class="maker-exploring"><span>Wil ontdekken</span>${escapeHtml(maker.exploring.join(" · "))}</p>
      <p class="maker-exploring"><span>Kan bijdragen met</span>${escapeHtml(maker.roles.slice(0, 2).join(" · "))}</p>
      ${currentWork ? `<a class="maker-current-work" href="${openWorkHref(currentWork)}"><span>Werkt nu aan</span><strong>${escapeHtml(currentWork.title)}</strong></a>` : ""}
      <p class="availability">Beschikbaar voor samenwerking</p>
      <a class="button button-secondary" href="#/maker/${maker.id}">Bekijk profiel</a>
    </article>`;
}

function filteredCommunityPosts({ roomId = null } = {}) {
  const query = state.communityQuery.trim().toLocaleLowerCase("nl");
  let posts = allCommunityPosts().filter((post) => {
    const author = post.author || makerById(post.makerId);
    const room = communityRoomById(post.room);
    const genres = communityGenres(post);
    const haystack = `${post.title} ${post.excerpt} ${post.prompt} ${post.missing || ""} ${post.role || ""} ${post.firstStep || ""} ${post.discipline || ""} ${post.deadline || ""} ${post.typeLabel} ${post.workStatus || ""} ${author?.name || ""} ${room?.label || ""} ${genres.join(" ")}`.toLocaleLowerCase("nl");
    return (!roomId || post.room === roomId) && (!state.communityGenre || genres.includes(state.communityGenre)) && (!query || haystack.includes(query));
  });
  if (state.communityFilter !== "alles") posts = posts.filter((post) => post.type === state.communityFilter);
  if (state.communityView === "archief") posts = posts.filter((post) => post.archived || post.createdDays >= 30);
  else posts = posts.filter((post) => !post.archived);
  if (state.communityView === "volgend") posts = posts.filter((post) => state.followedTopics.has(post.id) || state.followedRooms.has(post.room));
  if (state.communityView === "onbeantwoord") posts = posts.filter((post) => communityComments(post).length === 0);
  const key = state.communityView === "nieuw" ? "createdDays" : "activityHours";
  return posts.sort((a, b) => (a[key] ?? 9999) - (b[key] ?? 9999));
}

function communityViewControls() {
  return `<div class="community-view-tabs" aria-label="Kies welke gesprekken je ziet">
    ${communityViews.map((view) => `<button type="button" data-action="community-view" data-view="${view.id}" aria-pressed="${state.communityView === view.id}">${escapeHtml(view.label)}</button>`).join("")}
  </div>`;
}

function communitySearch() {
  return `<label class="community-search" for="community-search"><span>Zoek in gesprekken</span><input id="community-search" type="search" value="${escapeHtml(state.communityQuery)}" placeholder="Titel, maker, genre of onderwerp" /></label>`;
}

function communityGenreFilter() {
  return `<label class="community-genre-filter" for="community-genre"><span>Genre</span><select id="community-genre"><option value="">Alle genres</option>${communityGenreOptions().map((genre) => `<option value="${escapeHtml(genre)}" ${state.communityGenre === genre ? "selected" : ""}>${escapeHtml(genre)}</option>`).join("")}</select></label>`;
}

function communityDiscoveryControls() {
  return `<div class="community-discovery-controls">${communitySearch()}${communityGenreFilter()}<p>Vind werk binnen je sound of kies bewust iets buiten je vaste genre.</p></div>`;
}

function activityLabel(post) {
  const hours = post.activityHours ?? 9999;
  if (hours < 1) return "zojuist";
  if (hours < 24) return `${hours}u geleden`;
  if (hours < 48) return "gisteren";
  return `${Math.round(hours / 24)}d geleden`;
}

function roomStats(roomId) {
  const topics = allCommunityPosts().filter((post) => post.room === roomId);
  const current = topics.filter((post) => !post.archived);
  const latest = [...current].sort((a, b) => (a.activityHours ?? 9999) - (b.activityHours ?? 9999))[0] || topics[0];
  return {
    total: topics.length,
    openContributions: ["open-werk", "bijdragen"].includes(roomId) ? current.length : 0,
    activeTeams: roomId === "samen-maken" ? current.length : 0,
    results: roomId === "resultaten" ? topics.length : 0,
    latest,
  };
}

function renderCommunityTopic(topicId) {
  const post = communityPostById(topicId);
  if (!post) return renderNotFound();
  const author = post.author || makerById(post.makerId);
  const room = communityRoomById(post.room);
  const comments = communityComments(post);
  const followed = state.followedTopics.has(post.id);
  const markedUseful = state.usefulPosts.has(post.id);
  const work = openWorkForPost(post);
  const contributionHref = work && (work.callId || work.challengeEntryId) ? openWorkHref(work) : "";
  const sessionOnly = state.userCommunityPosts.some((item) => item.id === post.id);
  const related = allCommunityPosts().filter((item) => item.room === post.room && item.id !== post.id).slice(0, 3);
  setDocumentTitle(post.title);
  main.innerHTML = `
    <section class="forum-topic-hero">
      <div class="shell">
        <nav class="breadcrumbs" aria-label="Kruimelpad"><a href="#/community">Open werk</a><span aria-hidden="true">/</span><a href="#/community/room/${escapeHtml(room.id)}">${escapeHtml(room.label)}</a><span aria-hidden="true">/</span><span>Werkdetail</span></nav>
      </div>
    </section>
    <section class="section topic-page">
      <div class="shell topic-page-grid">
        <article class="topic-thread">
          <header class="topic-opening">
            <div class="topic-kicker"><span>${escapeHtml(post.typeLabel)}</span>${post.archived ? "<b>Archief</b>" : ""}${post.pinned ? "<b>Uitgelicht</b>" : ""}</div>
            <h1>${escapeHtml(post.title)}</h1>
            <div class="post-author">${post.makerId ? `<a href="#/maker/${post.makerId}" aria-label="Bekijk ${escapeHtml(author.name)}">${avatar(author)}</a>` : avatar(author)}<div><strong>${escapeHtml(author.name)}</strong><span>${escapeHtml(author.roles?.join(" · ") || "Demomaker")} · ${escapeHtml(post.age)}</span></div></div>
            <p class="topic-excerpt">${escapeHtml(post.excerpt)}</p>
            <p class="post-prompt"><strong>${escapeHtml(post.prompt)}</strong></p>
            ${openWorkSummary(work)}
            ${sessionOnly ? '<div class="session-post-confirmation" role="status"><span aria-hidden="true">✓</span><div><strong>Je fictieve bijdrage staat klaar in deze demosessie.</strong><p>Na verversen verdwijnt dit voorbeeld. Er is niets openbaar geplaatst of opgeslagen.</p><a href="#/challenges/finish-together">Bekijk hoe werk een samenwerking wordt →</a></div></div>' : ""}
            <div class="topic-actions">${contributionHref ? `<a class="button" href="${contributionHref}">Stel een bijdrage voor</a>` : ""}<button class="post-action" type="button" data-action="toggle-useful" data-post-id="${escapeHtml(post.id)}" aria-pressed="${markedUseful}">${markedUseful ? "✓ Nuttig" : "+ Nuttig"} <b>${post.useful + (markedUseful ? 1 : 0)}</b></button><button class="post-action" type="button" data-action="follow-topic" data-post-id="${escapeHtml(post.id)}" aria-pressed="${followed}">${followed ? "Gevolgd" : "Volg werk"}</button>${post.makerId ? directMessageButton(author, "topic", post.id, `Open werk: ${post.title}`, "Stuur privébericht", "post-action") : ""}</div>
          </header>
          <section class="thread-replies" aria-labelledby="thread-heading">
            <div class="thread-heading"><div><span class="eyebrow">Chronologisch gesprek</span><h2 id="thread-heading">${comments.length} ${comments.length === 1 ? "reactie" : "reacties"}</h2></div><button id="topic-reply-button" class="button" type="button" data-action="new-comment" data-post-id="${escapeHtml(post.id)}">Schrijf een reactie</button></div>
            <ol>${comments.map((comment, index) => { const maker = comment.author || makerById(comment.makerId); return `<li><div class="reply-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>${avatar(maker)}<div><p><a href="${comment.makerId ? `#/maker/${comment.makerId}` : "#/community"}">${escapeHtml(maker.name)}</a><span>Reactie ${index + 1}</span></p><div>${escapeHtml(comment.text)}</div></div></li>`; }).join("") || '<li class="thread-empty"><div><strong>Nog geen reacties</strong><p>Wat hoor jij? Laat de eerste reactie achter.</p></div></li>'}</ol>
          </section>
        </article>
        <aside class="topic-sidebar">
          <section><span class="eyebrow">In deze fase</span><h2>${escapeHtml(room.label)}</h2><p>${escapeHtml(room.note)}</p><a href="#/community/room/${escapeHtml(room.id)}">Bekijk alles in deze fase →</a></section>
          <section><span class="eyebrow">Verder lezen</span>${related.map((item) => `<a class="related-topic" href="#/community/topic/${item.id}"><strong>${escapeHtml(item.title)}</strong><span>${communityComments(item).length} reacties</span></a>`).join("")}</section>
          <section class="privacy-context"><strong>Contact blijft privé</strong><p>Reacties zijn openbaar. Hotspot toont nooit automatisch contactinformatie; wie iets wil delen, typt dat zelf in een privégesprek.</p></section>
        </aside>
      </div>
    </section>`;
}

function unifiedCommunityPosts() {
  const query = state.communityQuery.trim().toLocaleLowerCase("nl");
  return allCommunityPosts()
    .filter((post) => {
      if (!query && post.archived) return false;
      const author = post.author || makerById(post.makerId);
      const room = communityRoomById(post.room);
      const genres = communityGenres(post);
      const haystack = `${post.title} ${post.excerpt} ${post.prompt} ${post.missing || ""} ${post.role || ""} ${post.firstStep || ""} ${post.discipline || ""} ${post.deadline || ""} ${post.typeLabel} ${post.workStatus || ""} ${author?.name || ""} ${room?.label || ""} ${genres.join(" ")}`.toLocaleLowerCase("nl");
      return (!state.communityGenre || genres.includes(state.communityGenre)) && (!query || haystack.includes(query));
    })
    .sort((a, b) => (a.activityHours ?? 9999) - (b.activityHours ?? 9999));
}

function unifiedFeedItem(post) {
  const author = post.author || makerById(post.makerId);
  const room = communityRoomById(post.room);
  const comments = communityComments(post);
  const work = openWorkForPost(post);
  return `<article class="unified-feed-item">
    <a class="unified-feed-avatar" href="${post.makerId ? `#/maker/${post.makerId}` : "#/community"}" aria-label="Bekijk ${escapeHtml(author.name)}">${avatar(author, "small")}</a>
    <div class="unified-feed-copy">
      <div class="unified-feed-context"><span class="unified-feed-signal">${escapeHtml(post.workStatus || post.typeLabel)}</span>${genreTags(communityGenres(post), "Genres bij dit gesprek")}</div>
      <p><strong>${escapeHtml(author.name)}</strong><span> in </span><a href="#/community/room/${room.id}">${escapeHtml(room.label)}</a><span> · ${activityLabel(post)}</span></p>
      <h3><a href="#/community/topic/${post.id}">${escapeHtml(post.title)}</a></h3>
      <p class="unified-feed-excerpt">${escapeHtml(post.excerpt)}</p>
      ${work ? openWorkSummary(work, { compact: true }) : ""}
      <div class="unified-feed-actions"><a class="button button-secondary" href="${work ? openWorkHref(work) : `#/community/topic/${post.id}`}">${work ? "Bekijk wat ontbreekt" : "Open gesprek"}</a><a href="#/community/topic/${post.id}">Lees ${comments.length} ${comments.length === 1 ? "reactie" : "reacties"}</a></div>
    </div>
  </article>`;
}

function unifiedActivitySection() {
  const results = unifiedCommunityPosts();
  const visible = results.slice(0, state.communityQuery ? 8 : 3);
  const filtering = Boolean(state.communityQuery || state.communityGenre);
  const title = filtering ? "Gevonden in de community" : "Nu actief";
  const note = filtering ? `${results.length} ${results.length === 1 ? "onderwerp gevonden" : "onderwerpen gevonden"}${state.communityGenre ? ` binnen ${state.communityGenre}` : ""}` : "Nieuwe onderwerpen en recente reacties uit alle ruimtes.";
  return `<section class="unified-activity" aria-labelledby="unified-activity-title">
    <header class="classic-section-head"><div><h2 id="unified-activity-title">${title}</h2><p id="community-summary" aria-live="polite">${note}</p></div>${filtering ? '<button class="text-button" type="button" data-action="community-reset">Wis filters</button>' : '<a class="section-more" href="#/community/recent">Bekijk alles →</a>'}</header>
    <div class="unified-feed-list">${visible.length ? visible.map(unifiedFeedItem).join("") : '<div class="empty-state"><h2>Niets gevonden</h2><p>Probeer een andere maker, ruimte of zoekterm.</p><button class="button button-secondary" type="button" data-action="community-reset">Wis zoekopdracht</button></div>'}</div>
  </section>`;
}

function communityCollaborationBridge() {
  return `<section class="community-collaboration-bridge" aria-labelledby="community-bridge-title">
    <header><span class="eyebrow">Pilotindicatoren · fictief voorbeeld</span><h2 id="community-bridge-title">Een gesprek telt pas als het tot een concrete bijdrage leidt.</h2><p>Hotspot meet niet hoeveel mensen alleen posten, maar hoeveel werkvragen leiden tot een voorstel, wederzijdse match en afgesproken vervolgstap.</p></header>
    <ol>
      <li><b>01 · Werkvraag</b><strong>Actueel werk op tafel</strong><span>De maker laat horen wat er al ligt.</span></li>
      <li><b>02 · Open bijdrage</b><strong>Eén rol en klein resultaat</strong><span>Een ander ziet precies wat die kan toevoegen.</span></li>
      <li><b>03 · Voorstel</b><strong>Bijdrage + eerste stap</strong><span>Geen algemeen “laten we connecten”.</span></li>
      <li><b>04 · Wederzijdse match</b><strong>Beide makers kiezen bewust</strong><span>Een reactie of bericht telt nog niet.</span></li>
      <li><b>05 · Sessie</b><strong>Een afspraak met een einde</strong><span>Demo en credits blijven aparte vervolgresultaten.</span></li>
    </ol>
    <div class="community-bridge-action"><a class="button" href="#/challenges/finish-together">Doorloop de bewijsroute</a><small>Fictieve voorbeeldroute · geen echte match, opname of inschrijving</small></div>
  </section>`;
}

function classicForumIndex() {
  return `<section class="classic-forum-index" aria-labelledby="classic-forum-rooms">
    <header class="classic-section-head"><div><h2 id="classic-forum-rooms">Van open werk naar resultaat</h2><p>Kies de fase waarin je wilt bijdragen. Discipline en genre blijven filters.</p></div><a class="section-more" href="#/oproepen">Bekijk alle bijdragen →</a></header>
    <div class="classic-forum-table" role="table" aria-label="Communityruimtes">
      <div class="classic-forum-table-head" role="row"><span role="columnheader">Fase</span><span role="columnheader">Open bijdragen</span><span role="columnheader">Actieve teams</span><span role="columnheader">Resultaten</span><span role="columnheader">Laatste activiteit</span></div>
      <div role="rowgroup">
        ${communityRooms.map((room) => {
          const stats = roomStats(room.id);
          const latestAuthor = stats.latest?.author || makerById(stats.latest?.makerId);
          return `<div class="classic-forum-room" role="row">
            <div class="classic-room-name" role="cell"><a href="#/community/room/${room.id}">${escapeHtml(room.label)}</a><span>${escapeHtml(room.note)}</span></div>
            <div class="classic-room-number" role="cell"><strong>${stats.openContributions}</strong><span>open bijdragen</span></div>
            <div class="classic-room-number" role="cell"><strong>${stats.activeTeams}</strong><span>actieve teams</span></div>
            <div class="classic-room-number" role="cell"><strong>${stats.results}</strong><span>resultaten</span></div>
            <div class="classic-room-latest" role="cell">${stats.latest ? `<a href="#/community/topic/${stats.latest.id}">${escapeHtml(stats.latest.title)}</a><span>${activityLabel(stats.latest)}${latestAuthor ? ` · ${escapeHtml(latestAuthor.name)}` : ""}</span>` : "<span>Nog geen onderwerp</span>"}</div>
          </div>`;
        }).join("")}
      </div>
    </div>
  </section>`;
}

function classicTopicRow(post, { showRoom = false } = {}) {
  const author = post.author || makerById(post.makerId);
  const room = communityRoomById(post.room);
  const comments = communityComments(post);
  const work = openWorkForPost(post);
  const statusLabel = post.workStatus || (post.pinned ? "Uitgelicht" : comments.length === 0 ? "Reactie gezocht" : "In gesprek");
  return `<article class="classic-topic-row">
    <div class="classic-topic-copy">
      <div class="classic-topic-labels"><span>${escapeHtml(statusLabel)}</span>${communityGenres(post).map((genre) => `<span class="topic-genre">${escapeHtml(genre)}</span>`).join("")}${showRoom && room ? `<a href="#/community/room/${room.id}">${escapeHtml(room.label)}</a>` : ""}${post.archived ? "<b>Archief</b>" : ""}</div>
      <h2><a href="#/community/topic/${escapeHtml(post.id)}">${escapeHtml(post.title)}</a></h2>
      ${work ? `<p class="classic-topic-need"><span>Ontbreekt</span>${escapeHtml(work.missing)}</p>` : ""}
      <small>${escapeHtml(author.name)} · ${escapeHtml(post.age)} · ${comments.length} ${comments.length === 1 ? "reactie" : "reacties"}</small>
    </div>
    <div class="classic-topic-last"><strong>${activityLabel(post)}</strong><small>${showRoom && room ? escapeHtml(room.label) : "laatste activiteit"}</small></div>
  </article>`;
}

function classicTopicTable(posts, options = {}) {
  if (!posts.length) return '<div class="empty-state"><h2>Niets gevonden</h2><p>Probeer een andere weergave of zoekterm.</p><button class="button button-secondary" type="button" data-action="community-reset">Toon recente onderwerpen</button></div>';
  const sorted = [...posts].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || (a.activityHours ?? 9999) - (b.activityHours ?? 9999));
  return `<section class="classic-topic-table" aria-label="Onderwerpen">
    <div class="classic-topic-head" aria-hidden="true"><span>Werk en ontbrekende bijdrage</span><span>Laatste activiteit</span></div>
    <div>${sorted.map((post) => classicTopicRow(post, options)).join("")}</div>
  </section>`;
}

function classicForumToolbar() {
  return `<div class="classic-forum-toolbar">${communitySearch()}${communityGenreFilter()}${communityViewControls()}</div>`;
}

function classicForumHighlights() {
  return `<section class="classic-highlights" aria-labelledby="classic-highlights-title">
    <header class="classic-section-head"><div><h2 id="classic-highlights-title">Uitgelicht</h2><p>Twee redactionele ingangen, buiten de forumlijst.</p></div></header>
    <div class="classic-highlight-list">
      <a href="#/community/topic/release-nachtlijn"><span class="classic-highlight-type">Release</span><strong>Nachtlijn: stationsgeluid als compositie</strong><small>Open het maakverhaal →</small></a>
      <a href="#/maker/lotte"><span class="classic-highlight-type">Maker</span><strong>Lotte Janssen luistert met je mix mee</strong><small>Bekijk het profiel →</small></a>
    </div>
  </section>`;
}

function renderClassicCommunity() {
  setDocumentTitle("Open werk");
  main.innerHTML = `<section class="classic-forum-page"><div class="shell">
    <header class="classic-forum-page-head"><div><span class="eyebrow">Samenwerken begint bij werk</span><h1>Zie wat er al ligt. Voeg iets concreets toe.</h1><p>Van een ruwe schets tot een teamresultaat: kies de fase waarin jij iets kunt bijdragen.</p></div><button class="button" type="button" data-action="new-community-post">Deel open werk</button></header>
    <div class="unified-community-search">${communityDiscoveryControls()}</div>
    ${unifiedActivitySection()}
    ${communityCollaborationBridge()}
    ${classicForumIndex()}
    ${classicForumHighlights()}
  </div></section>`;
}

function renderClassicCommunityRecent() {
  setDocumentTitle("Alle activiteit");
  const posts = filteredCommunityPosts();
  main.innerHTML = `<section class="classic-forum-page"><div class="shell">
    <nav class="breadcrumbs" aria-label="Kruimelpad"><a href="#/community">Open werk</a><span aria-hidden="true">/</span><span>Alle activiteit</span></nav>
    <header class="classic-forum-page-head is-compact"><div><span class="eyebrow">Werkplaats</span><h1>Alle activiteit</h1><p>Bekijk actuele werkvragen, bijdragen, teams en resultaten.</p></div><button class="button" type="button" data-action="new-community-post">Deel open werk</button></header>
    ${classicForumToolbar()}
    <p class="results-summary" id="community-summary" tabindex="-1" aria-live="polite">${posts.length} ${posts.length === 1 ? "onderwerp" : "onderwerpen"}</p>
    ${classicTopicTable(posts, { showRoom: true })}
  </div></section>`;
}

function renderClassicCommunityRoom(roomId) {
  const room = communityRoomById(roomId);
  if (!room) return renderNotFound();
  const posts = filteredCommunityPosts({ roomId });
  const stats = roomStats(room.id);
  const following = state.followedRooms.has(room.id);
  setDocumentTitle(room.label);
  main.innerHTML = `<section class="classic-forum-page"><div class="shell">
    <nav class="breadcrumbs" aria-label="Kruimelpad"><a href="#/community">Open werk</a><span aria-hidden="true">/</span><span>${escapeHtml(room.label)}</span></nav>
    <header class="classic-forum-page-head is-compact"><div><span class="eyebrow">Samenwerkingsfase</span><h1>${escapeHtml(room.label)}</h1><p>${escapeHtml(room.description)}</p><span class="classic-room-summary">${stats.openContributions} open bijdragen · ${stats.activeTeams} actieve teams · ${stats.results} resultaten · laatst actief ${stats.latest ? activityLabel(stats.latest) : "—"}</span></div><div class="classic-forum-actions"><button class="button" type="button" data-action="new-community-post" data-room="${escapeHtml(room.id)}">Deel werk in deze fase</button><button class="text-button" type="button" data-action="follow-room" data-room="${escapeHtml(room.id)}" aria-pressed="${following}">${following ? "✓ Fase gevolgd" : "+ Volg deze fase"}</button></div></header>
    ${classicForumToolbar()}
    <p class="results-summary" id="community-summary" tabindex="-1" aria-live="polite">${posts.length} ${posts.length === 1 ? "onderwerp" : "onderwerpen"}</p>
    ${classicTopicTable(posts)}
  </div></section>`;
}

function renderHome() {
  setDocumentTitle("Samen maken vanuit open werk");
  const visibleWork = openWorkItems.filter((item) => item.stage !== "Resultaat bevestigd").slice(0, 3);
  main.innerHTML = `
    <section class="hero collaboration-home-hero">
      <div class="shell hero-grid">
        <div>
          <span class="eyebrow">Van open werk naar gezamenlijke muziek</span>
          <h1>Laat zien wat er ligt. <span>Vind wat nog ontbreekt.</span></h1>
          <p class="lead">Hotspot helpt muziekmakers niet alleen contact te leggen, maar een concrete bijdrage voor te stellen en samen naar een bevestigd resultaat te werken.</p>
          <div class="hero-actions">
            <a class="button" href="#/community">Bekijk open werk <span aria-hidden="true">→</span></a>
            <a class="button button-secondary" href="#/challenges/finish-together">Doorloop de challenge</a>
          </div>
          <div class="genre-shortcuts" aria-label="Ontdek open werk per genre">
            <span>Begin bij je geluid</span>
            ${["Pop", "R&B", "Electronic", "Afropop", "Neoklassiek"].map((genre) => `<button type="button" data-action="filter-genre" data-genre="${escapeHtml(genre)}">${escapeHtml(genre)}</button>`).join("")}
          </div>
          <div class="trust-line" aria-label="Belangrijkste productafspraken"><span>Werk eerst</span><span>Match is wederzijds</span><span>Makers houden hun werk</span></div>
        </div>
        <div class="hero-visual" aria-label="Redactioneel conceptbeeld en open werk">
          <img src="assets/hotspot-hero-editorial.webp" width="1200" height="568" alt="Fictieve muziekmakers in een warme, redactionele studiosetting" fetchpriority="high" decoding="async" />
          <div class="hero-card">${callCard(calls[0])}</div>
        </div>
      </div>
    </section>

    <section class="section home-open-work">
      <div class="shell">
        <div class="section-heading"><div><span class="eyebrow">Nu in de fictieve werkplaats</span><h2>Drie werken. Drie concrete openingen.</h2></div><a class="button button-secondary" href="#/oproepen">Bekijk alle bijdragen</a></div>
        <div class="home-open-work-list">${visibleWork.map((item, index) => `<a href="${openWorkHref(item)}"><span>0${index + 1}</span><div><small>${escapeHtml(item.stage)} · ${escapeHtml(item.genre)}</small><h3>${escapeHtml(item.title)}</h3><p><b>Ontbreekt</b> ${escapeHtml(item.missing)}</p></div><strong>Bekijk werk →</strong></a>`).join("")}</div>
      </div>
    </section>

    <section class="section section-tint home-proof-route">
      <div class="shell">
        <div class="section-heading"><div><span class="eyebrow">Eén bewijsroute</span><h2>Contact is het begin, niet het resultaat.</h2></div><p>De pilot kan per stap meten waar makers verder komen of netjes stoppen.</p></div>
        <ol class="challenge-flow challenge-flow-seven">
          <li><b>01</b><strong>Werkvraag</strong><span>Actueel werk.</span></li>
          <li><b>02</b><strong>Open rol</strong><span>Wat ontbreekt.</span></li>
          <li><b>03</b><strong>Voorstel</strong><span>Concrete toevoeging.</span></li>
          <li><b>04</b><strong>Match</strong><span>Wederzijds akkoord.</span></li>
          <li><b>05</b><strong>Sessie</strong><span>Samen gemaakt.</span></li>
          <li><b>06</b><strong>Demo</strong><span>Door beiden bevestigd.</span></li>
          <li><b>07</b><strong>Credits</strong><span>Rollen gecontroleerd.</span></li>
        </ol>
        <div class="home-proof-actions"><a class="button" href="#/challenges/finish-together/project">Open de voorbeeldprojectruimte</a><a href="#/dashboard">Bekijk fictieve pilotmeting →</a></div>
      </div>
    </section>

    <section class="section home-support-case">
      <div class="shell support-case-grid">
        <div><span class="eyebrow">Waarom dit steunbaar kan zijn</span><h2>Nieuwe makerverbindingen worden zichtbaar als creatieve resultaten.</h2><p>Hotspot kan in een afgebakende pilot meten hoeveel complete werkvragen leiden tot voorstellen, wederzijdse matches, sessies, demo's en bevestigde credits.</p><a class="button" href="#/challenges">Bekijk het volledige pilotconcept</a></div>
        <dl><div><dt>Pilotkern</dt><dd>Gratis challenges voor solo makers en samenwerkingen</dd></div><div><dt>Fictieve prijs</dt><dd>Voor maker of team; bestaat niet in de conceptdemo</dd></div><div><dt>Latere doorstroom</dt><dd>Eerlijke briefs voor media en betaalde podiumkansen</dd></div><div><dt>Conceptgrens</dt><dd>Geen partner, prijs of inschrijving is bevestigd</dd></div></dl>
      </div>
    </section>`;
}


function challengeCatalogItem(challenge) {
  return `
    <a class="challenge-catalog-item tone-${escapeHtml(challenge.color)}" href="#/challenges/${escapeHtml(challenge.id)}">
      <span class="challenge-catalog-index">${escapeHtml(challenge.index)}</span>
      <span class="challenge-catalog-copy"><small>${escapeHtml(challenge.scope)} · ${escapeHtml(challenge.duration)}</small><strong>${escapeHtml(challenge.title)}</strong><span>${escapeHtml(challenge.prompt)}</span><span class="challenge-catalog-detail"><b>Deelname</b>${escapeHtml(challenge.participation)}</span>${challenge.partner ? `<span class="challenge-catalog-detail challenge-catalog-partner"><b>Fictieve partner</b>${escapeHtml(challenge.partner)}</span>` : ""}<span class="challenge-catalog-detail challenge-catalog-prize"><b>Fictieve prijs</b>${escapeHtml(challenge.prize)}</span><span class="challenge-genre-line"><b>Genre-ingang</b>${challenge.genres.map((genre) => `<i>${escapeHtml(genre)}</i>`).join("")}</span></span>
      <span class="challenge-catalog-outcome"><small>Uitkomst</small>${escapeHtml(challenge.outcome)}</span>
      <span class="challenge-catalog-arrow" aria-hidden="true">↗</span>
    </a>`;
}

function challengeEntryCard(entry) {
  const maker = makerById(entry.makerId);
  const work = openWorkForSource({ challengeEntryId: entry.id });
  return `
    <article class="challenge-entry">
      <div class="challenge-entry-maker">${avatar(maker)}<div><span>${escapeHtml(entry.progress)}</span><strong>${escapeHtml(maker.name)}</strong></div></div>
      <h3>${escapeHtml(entry.title)}</h3>
      ${genreTags(entry.genres, "Genres van dit open werk")}
      <p>${escapeHtml(entry.excerpt)}</p>
      ${work ? openWorkSummary(work) : `<dl><div><dt>Welke bijdrage ontbreekt?</dt><dd>${escapeHtml(entry.need)}</dd></div><div><dt>Eerste kleine stap</dt><dd>${escapeHtml(entry.offer)}</dd></div></dl>`}
      <button class="button button-secondary" type="button" data-action="challenge-proposal" data-entry-id="${escapeHtml(entry.id)}">Stel jouw bijdrage voor</button>
    </article>`;
}

function renderChallenges() {
  setDocumentTitle("Challenges");
  main.innerHTML = `
    <section class="page-hero challenge-page-hero">
      <div class="shell challenge-hero-grid">
        <div>
          <span class="eyebrow">Een gezamenlijke deadline brengt werk in beweging</span>
          <h1>Niet netwerken om te netwerken. <span>Begin met maken.</span></h1>
          <p class="lead">Tien voorbeeldformats laten zien hoe actueel werk solo of samen kan groeien naar een concreet, bevestigd resultaat.</p>
          <div class="hero-actions"><a class="button" href="#/challenges/finish-together">Start de voorbeeldreis</a><a class="button button-secondary" href="#challenge-library">Bekijk alle formats</a></div>
        </div>
        <aside class="challenge-brief" aria-label="Fictieve challengebrief">
          <div class="card-top"><span class="badge">${escapeHtml(featuredChallenge.format)}</span><span class="status-pill success">${escapeHtml(featuredChallenge.status)}</span></div>
          <span class="spotlight-index">#${escapeHtml(featuredChallenge.index)}</span>
          <h2>${escapeHtml(featuredChallenge.title)}</h2>
          <p>${escapeHtml(featuredChallenge.prompt)}</p>
          <dl><div><dt>Termijn</dt><dd>${escapeHtml(featuredChallenge.duration)}</dd></div><div><dt>Deelname</dt><dd>${escapeHtml(featuredChallenge.participation)}</dd></div><div><dt>Resultaat</dt><dd>${escapeHtml(featuredChallenge.outcome)}</dd></div><div><dt>Fictieve prijs</dt><dd>${escapeHtml(featuredChallenge.prize)}</dd></div></dl>
          <a class="button button-light" href="#/challenges/finish-together">Open challenge #01</a>
          <p class="small">Fictief concept · deze prijs bestaat niet en kan niet worden gewonnen.</p>
        </aside>
      </div>
    </section>

    <section class="section challenge-core-section">
      <div class="shell">
        <div class="section-heading"><div><span class="eyebrow">De kernlus</span><h2>Werk komt vóór de match.</h2></div><p>Iedere stap heeft een eigen bewijsdefinitie. Zo telt een reactie niet automatisch als samenwerking.</p></div>
        <ol class="challenge-flow challenge-flow-seven"><li><b>01</b><strong>Werkvraag</strong><span>Actueel werk.</span></li><li><b>02</b><strong>Open rol</strong><span>Wat ontbreekt.</span></li><li><b>03</b><strong>Voorstel</strong><span>Bijdrage + stap.</span></li><li><b>04</b><strong>Match</strong><span>Wederzijds akkoord.</span></li><li><b>05</b><strong>Sessie</strong><span>Samen gemaakt.</span></li><li><b>06</b><strong>Demo</strong><span>Samen bevestigd.</span></li><li><b>07</b><strong>Credits</strong><span>Rollen gecontroleerd.</span></li></ol>
      </div>
    </section>

    <section class="section section-tint" id="challenge-library">
      <div class="shell">
        <div class="section-heading"><div><span class="eyebrow">Formatbibliotheek</span><h2>Vijf aanleidingen om werk in beweging te brengen.</h2></div><p>De maker kiest per format voor solo, duo of klein team. Screen en Stage blijven herkenbaar als latere routes.</p></div>
        <div class="challenge-catalog">${challenges.map(challengeCatalogItem).join("")}</div>
      </div>
    </section>

    <section class="section challenge-support-section">
      <div class="shell challenge-support-grid">
        <div class="challenge-support-copy"><span class="eyebrow">Wat ondersteuning mogelijk maakt</span><h2>Bewijs eerst de samenwerking. Bouw daarna door.</h2><p>Financiering kan discovery, programmabegeleiding, een veilige concept-MVP en onafhankelijke evaluatie mogelijk maken. Makers houden hun werk; Hotspot claimt geen rechten.</p><a class="button" href="#/challenges/finish-together/project">Bekijk wat de pilot meet</a></div>
        <div class="challenge-support-proof"><span>Te bewijzen in de pilot</span><ol><li><b>01</b><strong>Voorstellen → matches</strong><small>Kiezen beide makers bewust?</small></li><li><b>02</b><strong>Matches → sessies</strong><small>Vindt er echt een werksessie plaats?</small></li><li><b>03</b><strong>Sessies → resultaten</strong><small>Worden demo en credits apart bevestigd?</small></li></ol></div>
        <div class="challenge-opportunity-strip"><article><span>Studio · voorwaardelijk</span><strong>Neem het teamwerk verder op</strong><p>Alleen na financiering en een bevestigde studiopartner.</p></article><article><span>Screen · later</span><strong>Werk vanuit een eerlijke brief</strong><p>Met transparante vergoeding en gebruiksrechten.</p></article><article><span>Stage · later</span><strong>Laat de samenwerking horen</strong><p>Betaald, zonder pay-to-play en met volledige credits.</p></article></div>
      </div>
    </section>

    <section class="section concept-boundary"><div class="shell"><p><strong>Conceptgrens.</strong> Er is geen partner, prijs, festivalplek, studio of echte inschrijving aan deze demo gekoppeld.</p></div></section>`;
}


function renderChallengeDetail(challengeId) {
  const challenge = challengeById(challengeId);
  if (!challenge) return renderNotFound();
  const entries = entriesForChallenge(challenge.id);
  const isCore = challenge.id === "finish-together";
  const journeyHeading = challenge.requiresCollaboration ? "Samenwerking met een duidelijk einde" : "Solo of samen, met een duidelijk einde";
  const journeyCopy = challenge.requiresCollaboration
    ? "Deze challenge vraagt bewust om een tweede maker. Iedere stap maakt de volgende gezamenlijke beslissing kleiner."
    : "De maker kiest zelfstandig werken of een open rol plaatsen. Alleen bij samenwerking zijn een voorstel en wederzijdse match nodig.";
  const journeySteps = challenge.requiresCollaboration
    ? '<li><b>01</b><span><strong>Bijdrage</strong>Deel actueel werk.</span></li><li><b>02</b><span><strong>Open rol</strong>Zeg wat ontbreekt.</span></li><li><b>03</b><span><strong>Voorstel</strong>Benoem jouw toevoeging.</span></li><li><b>04</b><span><strong>Match</strong>Kies wederzijds.</span></li><li><b>05</b><span><strong>Sessie</strong>Maak samen.</span></li><li><b>06</b><span><strong>Demo</strong>Bevestig het resultaat.</span></li><li><b>07</b><span><strong>Credits</strong>Leg rollen vast.</span></li>'
    : '<li><b>01</b><span><strong>Challenge</strong>Kies het format.</span></li><li><b>02</b><span><strong>Maak</strong>Werk aan je idee.</span></li><li><b>03</b><span><strong>Kies</strong>Solo of samen.</span></li><li><b>04</b><span><strong>Versie</strong>Deel je voortgang.</span></li><li><b>05</b><span><strong>Feedback</strong>Verbeter gericht.</span></li><li><b>06</b><span><strong>Resultaat</strong>Bevestig de versie.</span></li><li><b>07</b><span><strong>Credits</strong>Leg bijdragen vast.</span></li>';
  setDocumentTitle(challenge.title);
  main.innerHTML = `
    <section class="challenge-detail-hero tone-${escapeHtml(challenge.color)}">
      <div class="shell challenge-detail-grid">
        <div class="challenge-detail-title"><a class="back-link" href="#/challenges">← Alle challenges</a><span class="eyebrow">${escapeHtml(challenge.scope)} · ${escapeHtml(challenge.format)}</span><span class="challenge-number">#${escapeHtml(challenge.index)}</span><h1>${escapeHtml(challenge.title)}</h1><p class="lead">${escapeHtml(challenge.prompt)}</p><div class="hero-actions"><a class="button" href="#challenge-entries">Bekijk voorbeeldwerk</a>${isCore ? '<a class="button button-secondary" href="#/challenges/finish-together/project">Open voorbeeldproject</a>' : '<a class="button button-secondary" href="#/challenges/finish-together/project">Bekijk volledige samenwerkingsreis</a>'}</div></div>
        <aside class="challenge-detail-brief"><span class="badge">${escapeHtml(challenge.status)}</span><dl><div><dt>Voor wie</dt><dd>${escapeHtml(challenge.audience)}</dd></div><div><dt>Deelname</dt><dd>${escapeHtml(challenge.participation)}</dd></div>${challenge.partner ? `<div><dt>Fictieve partner</dt><dd>${escapeHtml(challenge.partner)}</dd></div><div><dt>Samenwerking</dt><dd>${escapeHtml(challenge.partnership)}</dd></div>` : ""}<div><dt>Genre-ingang</dt><dd>${escapeHtml(challenge.genres.join(" · "))}</dd></div><div><dt>Termijn</dt><dd>${escapeHtml(challenge.duration)}</dd></div><div><dt>Resultaat</dt><dd>${escapeHtml(challenge.outcome)}</dd></div><div><dt>Fictieve prijs</dt><dd>${escapeHtml(challenge.prize)} — niet beschikbaar; alleen een conceptvoorbeeld</dd></div></dl><p><strong>Creatieve regel</strong>${escapeHtml(challenge.constraint)}</p></aside>
      </div>
    </section>

    <section class="section challenge-journey-section"><div class="shell"><div class="section-heading"><div><span class="eyebrow">Zo werkt deze challenge</span><h2>${escapeHtml(journeyHeading)}</h2></div><p>${escapeHtml(journeyCopy)}</p></div><ol class="challenge-journey challenge-journey-seven">${journeySteps}</ol></div></section>

    <section class="section" id="challenge-entries"><div class="shell"><div class="section-heading"><div><span class="eyebrow">Voorbeeldinzendingen</span><h2>Solo afronden of iemand laten aansluiten?</h2></div><p>Een maker kan zelfstandig doorwerken of een concrete open rol toevoegen. De voorbeelden hieronder kiezen voor samenwerking; alle inhoud is fictief.</p></div><div class="challenge-entry-grid">${entries.map(challengeEntryCard).join("")}</div>${entries.length === 1 ? `<p class="challenge-entry-note">Dit format heeft in de conceptdemo één voorbeeldinzending. De eerste pilot test solo- en samenwerkingsroutes handmatig.</p>` : ""}</div></section>

    <section class="section challenge-reward-section"><div class="shell challenge-reward-grid"><div><span class="eyebrow">Fictieve prijs</span><h2>${escapeHtml(challenge.prize)}</h2><p>Deze prijs bestaat niet en kan niet worden gewonnen in de conceptdemo. Het voorbeeld laat zien hoe een toekomstige prijs de maker of het team verder kan helpen. Feedback, een afgerond werk en correcte credits blijven de belangrijkste opbrengst.</p></div><div class="reward-rules"><div><b>01</b><span><strong>Het maakproces telt</strong>De jury kijkt naar ontwikkeling, keuzes en samenwerking waar die relevant is.</span></div><div><b>02</b><span><strong>Geen populariteitswedstrijd</strong>Volgers bepalen niet wie wint.</span></div><div><b>03</b><span><strong>Geen rechtenruil</strong>De prijs geeft geen gebruiks- of eigendomsrecht.</span></div></div></div></section>

    <section class="section concept-boundary"><div class="shell"><p><strong>Conceptgrens</strong> Alle inzendingen, deelnemers, matches, prijzen en resultaten op deze pagina zijn fictief. ${escapeHtml(challenge.scope)} beschrijft de productvolgorde, geen toezegging van een partner.</p></div></section>`;
}

function renderChallengeProject(challengeId) {
  const challenge = challengeById(challengeId);
  if (!challenge) return renderNotFound();
  const selectedEntry = challengeEntryById(state.challengeJourney.entryId) || entriesForChallenge(challenge.id)[0] || challengeEntries[0];
  const owner = makerById(selectedEntry.makerId);
  const collaborator = state.challengeJourney.proposalCreated ? state.user : makerById("raya");
  const matchAccepted = state.challengeJourney.proposalAccepted;
  const sessionCompleted = state.challengeJourney.sessionCompleted;
  const demoConfirmed = state.challengeJourney.demoConfirmed;
  const ownerCreditsConfirmed = state.challengeJourney.ownerCreditsConfirmed;
  const collaboratorCreditsConfirmed = state.challengeJourney.collaboratorCreditsConfirmed;
  const rightsConfirmed = ownerCreditsConfirmed && collaboratorCreditsConfirmed;
  const collaboratorRole = state.challengeJourney.proposalCreated ? "Vocalist / bijdrager" : "Vocalist / co-writer";
  const proposalIdea = state.challengeJourney.proposalCreated
    ? state.challengeJourney.idea
    : "Vocalist / topliner: ik schrijf drie korte antwoordregels en neem een ruwe dubbel op.";
  const projectAvatar = (maker) => `<span class="avatar avatar-lg" aria-hidden="true">${escapeHtml(maker.initials)}</span>`;
  const progressClass = (done, current) => (done ? "done" : current ? "current" : "");
  const nextStep = !matchAccepted
    ? { number: "Stap 4 van 7", title: "Kies bewust voor deze match", body: "Een voorstel is nog geen samenwerking. Simuleer dat beide makers doel, rol en eerste stap accepteren.", action: "accept-challenge-match", label: "Bevestig de fictieve match" }
    : !sessionCompleted
      ? { number: "Stap 5 van 7", title: "Rond de eerste schrijfsessie af", body: "Het team heeft 90 minuten voor één refrein. Pas na de sessie kan een nieuwe versie ontstaan.", action: "complete-challenge-session", label: "Markeer sessie als afgerond" }
      : !demoConfirmed
        ? { number: "Stap 6 van 7", title: "Bevestig samen welke demo telt", body: "De sessie is afgerond. Beide makers kiezen nu bewust welke versie de gezamenlijke demo wordt.", action: "confirm-challenge-demo", label: "Bevestig de fictieve demo" }
        : !ownerCreditsConfirmed
          ? { number: "Stap 7 van 7", title: `${owner.name} controleert de credits`, body: "De creatieve demo staat vast. Nu bevestigt iedere maker afzonderlijk de eigen rol en de open rechtenpunten.", action: "confirm-owner-credits", label: `Simuleer akkoord van ${owner.name}` }
          : !collaboratorCreditsConfirmed
            ? { number: "Stap 7 van 7", title: `${collaborator.name} controleert de credits`, body: "De eerste maker heeft bevestigd. De Credits Card wordt pas gereed na het afzonderlijke akkoord van de tweede maker.", action: "confirm-collaborator-credits", label: `Simuleer akkoord van ${collaborator.name}` }
            : { number: "Route afgerond", title: "Demo en credits zijn door beiden bevestigd", body: "De creatieve uitkomst en de Credits Card zijn twee afzonderlijke, zichtbare pilotresultaten.", action: null, label: null };
  const nextStepAction = nextStep.action
    ? `<button class="button project-primary-action" type="button" data-action="${nextStep.action}">${escapeHtml(nextStep.label)}</button>`
    : '<span class="project-complete-mark"><b aria-hidden="true">✓</b> Voorbeeldroute voltooid</span>';
  setDocumentTitle(`Projectruimte · ${challenge.title}`);
  main.innerHTML = `
    <section class="project-hero"><div class="shell"><a class="back-link" href="#/challenges/${escapeHtml(challenge.id)}">← Terug naar ${escapeHtml(challenge.title)}</a><div class="project-hero-grid"><div class="project-hero-copy"><span class="eyebrow">Fictieve projectruimte · ${matchAccepted ? "match bevestigd" : "voorstel ontvangen"}</span><h1>Antwoord in de verte</h1><p class="lead">Van een half refrein naar een mogelijke gezamenlijke demo met een tweede stem die echt antwoord geeft.</p></div><div class="project-team" aria-label="Fictief makersteam"><div>${projectAvatar(owner)}<span><strong>${escapeHtml(owner.name)}</strong>Songwriter / producer</span></div><span class="project-team-plus">+</span><div>${projectAvatar(collaborator)}<span><strong>${escapeHtml(collaborator.name)}</strong>${escapeHtml(collaboratorRole)}</span></div></div></div></div></section>

    <section class="project-progress-section"><div class="shell"><ol class="project-progress project-progress-seven"><li class="done"><span>1</span>Bijdrage</li><li class="done"><span>2</span>Open rol</li><li class="done"><span>3</span>Voorstel</li><li class="${progressClass(matchAccepted, !matchAccepted)}"><span>4</span>Match</li><li class="${progressClass(sessionCompleted, matchAccepted && !sessionCompleted)}"><span>5</span>Sessie</li><li class="${progressClass(demoConfirmed, sessionCompleted && !demoConfirmed)}"><span>6</span>Demo</li><li class="${progressClass(rightsConfirmed, demoConfirmed && !rightsConfirmed)}"><span>7</span>Credits</li></ol></div></section>

    <section class="section project-workspace-section"><div class="shell project-workspace">
      <section class="project-next-step ${rightsConfirmed ? "is-complete" : ""}" tabindex="-1"><div><span>${escapeHtml(nextStep.number)} · Nu te doen</span><h2>${escapeHtml(nextStep.title)}</h2><p>${escapeHtml(nextStep.body)}</p></div><div class="project-next-action">${nextStepAction}<small>Conceptdemo: deze actie wijzigt alleen tijdelijke browserstatus.</small></div></section>

      <section class="project-block project-work-panel"><div class="project-block-head"><div><span class="eyebrow">Werkafspraak</span><h2>Maak het refrein af zonder er een koor van te maken.</h2></div><span class="project-status">${demoConfirmed ? "Demo bevestigd" : sessionCompleted ? "Sessie afgerond" : matchAccepted ? "Match bevestigd" : "Voorstel open"}</span></div><p class="project-goal-copy">De tweede stem reageert inhoudelijk op de laatste regel. Na de sessie kiezen beide makers samen welke take in de demo blijft.</p><div class="project-genre-profile"><div><span>Huidige sound</span>${genreTags(selectedEntry.genres, "Huidige genres van het project")}</div><div><span>Ruimte om te ontdekken</span><strong>${escapeHtml(collaborator.exploring?.[0] || "Een onverwachte genre-invloed")}</strong></div></div><div class="project-agreement"><span><b>Eerste sessie</b>${matchAccepted ? "Donderdag · 19:30" : "Na de match"}</span><span><b>Werkvorm</b>${matchAccepted ? "Online · 90 minuten" : "Nog niet vastgelegd"}</span><span><b>Klein resultaat</b>Één afgemaakt refrein</span></div><div class="project-proposal-summary"><span>${state.challengeJourney.proposalCreated ? "Jouw fictieve voorstel" : "Fictief voorbeeldvoorstel"}</span><strong>${escapeHtml(proposalIdea)}</strong><p>${matchAccepted ? "Dit voorstel is door beide makers geaccepteerd." : "Dit voorstel wacht nog op wederzijdse acceptatie."}</p></div></section>

      <section class="project-block project-versions"><div class="project-block-head"><div><span class="eyebrow">Versies</span><h2>Van schets naar gedeelde demo</h2></div><button class="button button-secondary" type="button" data-action="fake-music" data-maker-name="het voorbeeldteam">Beluister fictief</button></div><div class="version-list"><div><span>V1</span><div><strong>Refrein · ruwe schets</strong><small>Daan · dag 01 · 0:46</small></div><em>Start</em></div>${sessionCompleted ? `<div><span>V2</span><div><strong>Antwoordmelodie + tekstvariant</strong><small>${escapeHtml(collaborator.name)} · dag 06 · 0:52</small></div><em>Na sessie</em></div>` : '<div class="version-placeholder"><span>—</span><div><strong>Volgende versie verschijnt na de sessie</strong><small>Een match alleen telt nog niet als nieuw werk.</small></div></div>'}${demoConfirmed ? '<div class="selected"><span>V3</span><div><strong>Eerste gezamenlijke demo</strong><small>Team · dag 18 · 2:37</small></div><em>Door beiden bevestigd</em></div>' : sessionCompleted ? '<div class="version-placeholder"><span>V3</span><div><strong>Demo wacht op bevestiging</strong><small>Een sessie alleen telt nog niet als creatieve uitkomst.</small></div></div>' : ""}</div></section>

      <aside class="credits-checkpoint ${rightsConfirmed ? "is-confirmed" : ""}"><span class="eyebrow">Credits & rechten</span><h2>${rightsConfirmed ? "Credits Card gereed" : demoConfirmed ? "Iedere maker bevestigt zelf" : "Open na de demo"}</h2><p>${rightsConfirmed ? "Beide makers hebben hun rollen en de open rechtenpunten afzonderlijk bevestigd." : demoConfirmed ? "De demo staat vast. De credits blijven een afzonderlijke check per maker." : "Eerst de match, sessie en demo. Daarna worden rollen en toestemming gecontroleerd."}</p><dl><div><dt>${escapeHtml(owner.name)}</dt><dd>Tekst, melodie, productie</dd><span class="credit-state ${ownerCreditsConfirmed ? "is-done" : ""}">${ownerCreditsConfirmed ? "Bevestigd" : "Wacht"}</span></div><div><dt>${escapeHtml(collaborator.name)}</dt><dd>Antwoordmelodie, tekst, zang</dd><span class="credit-state ${collaboratorCreditsConfirmed ? "is-done" : ""}">${collaboratorCreditsConfirmed ? "Bevestigd" : "Wacht"}</span></div><div><dt>Open punt</dt><dd>Master nog afzonderlijk afspreken</dd></div><div><dt>Showcase</dt><dd>${rightsConfirmed ? "Concepttoestemming bevestigd" : "Nog niet door beiden bevestigd"}</dd></div></dl>${rightsConfirmed ? '<div class="confirmed-mark"><span aria-hidden="true">✓</span> Door beide makers bevestigd</div>' : '<p class="checkpoint-note">De grote actiebalk bovenaan leidt je stap voor stap door deze controle.</p>'}</aside>

      <section class="project-result ${demoConfirmed ? "is-unlocked" : ""}"><div><span class="eyebrow">Creatieve uitkomst</span><h2>${demoConfirmed ? "Demo door beiden bevestigd" : sessionCompleted ? "Sessie afgerond, demo nog open" : "Demo nog niet bevestigd"}</h2><p>${demoConfirmed ? rightsConfirmed ? "De demo en Credits Card zijn als twee aparte pilotuitkomsten zichtbaar." : "De demo staat vast; de individuele creditschecks zijn nog open." : sessionCompleted ? "Een afgeronde sessie telt nog niet automatisch als demo." : "Een voorstel of match telt nog niet als afgeronde samenwerking."}</p></div><div class="result-art"><span>FT—01</span><strong>Antwoord<br />in de verte</strong><small>${escapeHtml(owner.name)} × ${escapeHtml(collaborator.name)}</small></div></section>
    </div></section>

    <section class="section concept-boundary"><div class="shell"><p><strong>Volledig fictief.</strong> Deze projectruimte demonstreert de productlogica. Er bestaan geen echte bestanden, afspraken, splits, inschrijving of prijs.</p></div></section>`;
}

function filterOptions(values, selected, label) {
  return `<option value="">${label}</option>${values
    .map((value) => `<option value="${escapeHtml(value)}" ${selected === value ? "selected" : ""}>${escapeHtml(value)}</option>`)
    .join("")}`;
}

function categoryFilterOptions(selected) {
  return `<option value="">Alle rubrieken</option>${categories
    .map((category) => `<option value="${category.id}" ${selected === category.id ? "selected" : ""}>${escapeHtml(category.label)}</option>`)
    .join("")}`;
}

function filteredCalls() {
  const { query, category, genre, role, instrument, formation, region } = state.filters;
  const normalized = query.trim().toLocaleLowerCase("nl");
  return calls.filter((call) => {
    const owner = makerById(call.ownerId);
    const categoryInfo = categoryById(call.category);
    const haystack = `${call.title} ${call.summary} ${call.role} ${call.genre} ${call.instrument} ${call.formation || ""} ${categoryInfo?.label || ""} ${call.region} ${owner.name}`.toLocaleLowerCase("nl");
    return (
      (!normalized || haystack.includes(normalized)) &&
      (!category || call.category === category) &&
      (!genre || call.genre === genre) &&
      (!role || call.role === role) &&
      (!instrument || call.instrument === instrument) &&
      (!formation || call.formation === formation) &&
      (!region || (region === "Online" ? call.online : call.region === region))
    );
  });
}

function renderCallResults() {
  const resultNode = document.querySelector("#call-results");
  const summaryNode = document.querySelector("#call-results-summary");
  if (!resultNode || !summaryNode) return;
  const results = filteredCalls();
  summaryNode.textContent = `${results.length} van ${calls.length} demo-oproepen gevonden`;
  resultNode.innerHTML = results.length
    ? results.map(callCard).join("")
    : `<div class="empty-state"><h2>Geen oproepen gevonden</h2><p>Pas één of meer filters aan.</p><button class="button button-secondary" type="button" data-action="clear-filters">Wis filters</button></div>`;
}

function renderCalls() {
  setDocumentTitle("Bijdragen gezocht");
  const roles = unique(calls.map((call) => call.role));
  const genres = unique(calls.map((call) => call.genre));
  const instruments = unique(calls.map((call) => call.instrument).filter(Boolean));
  const formations = unique(calls.map((call) => call.formation).filter(Boolean));
  const regions = unique(["Online", ...calls.map((call) => call.region).filter((region) => region !== "Online")]);
  const showInstrument = ["zang", "live", "band"].includes(state.filters.category) || ["Bassist", "Cellist", "Drummer", "Gitarist", "Toetsenist", "Vocalist"].includes(state.filters.role);
  const showFormation = state.filters.category === "band";
  main.innerHTML = `
    <section class="page-hero">
      <div class="shell">
        <span class="eyebrow">Bijdragen gezocht</span>
        <h1>Zie precies wat jij kunt toevoegen.</h1>
        <p class="lead">Ieder werk benoemt wat er al ligt, welke bijdrage ontbreekt en wat een haalbare eerste stap is. Pas na akkoord van beide makers telt het als match.</p>
      </div>
    </section>
    <section class="section" style="padding-top: 0">
      <div class="shell">
        <form class="filters collaboration-filters" id="call-filters" aria-label="Filter open werk">
          <div class="field">
            <label for="query">Zoeken</label>
            <input id="query" name="query" type="search" value="${escapeHtml(state.filters.query)}" placeholder="Titel, maker, rol of plaats" />
          </div>
          <div class="field genre-field"><label for="genre">Genre</label><select id="genre" name="genre">${filterOptions(genres, state.filters.genre, "Alle genres")}</select></div>
          <div class="field"><label for="role">Gezochte rol</label><select id="role" name="role">${filterOptions(roles, state.filters.role, "Alle rollen")}</select></div>
          <div class="field"><label for="region">Online of regio</label><select id="region" name="region">${filterOptions(regions, state.filters.region, "Alle regio's")}</select></div>
          <details class="advanced-filters"><summary>Meer filters</summary><div>
            <div class="field"><label for="category">Discipline</label><select id="category" name="category">${categoryFilterOptions(state.filters.category)}</select></div>
            <div class="field instrument-filter ${showInstrument ? "" : "is-hidden"}"><label for="instrument">Instrument <span class="optional-label">optioneel</span></label><select id="instrument" name="instrument" ${showInstrument ? "" : "disabled"}>${filterOptions(instruments, state.filters.instrument, "Alle instrumenten")}</select></div>
            <div class="field formation-filter ${showFormation ? "" : "is-hidden"}"><label for="formation">Samenwerkingsvorm</label><select id="formation" name="formation" ${showFormation ? "" : "disabled"}>${filterOptions(formations, state.filters.formation, "Alle vormen")}</select></div>
          </div></details>
        </form>
        <p class="results-summary" id="call-results-summary" aria-live="polite"></p>
        <div class="call-grid" id="call-results"></div>
      </div>
    </section>`;
  renderCallResults();
}

function renderMakers() {
  setDocumentTitle("Ontdek makers");
  const query = state.makerQuery.trim().toLocaleLowerCase("nl");
  const filtered = makers.filter((maker) =>
    `${maker.name} ${maker.roles.join(" ")} ${maker.genres.join(" ")} ${maker.exploring.join(" ")} ${maker.region}`.toLocaleLowerCase("nl").includes(query),
  );
  main.innerHTML = `
    <section class="page-hero">
      <div class="shell">
        <span class="eyebrow">Openbare demoprofielen</span>
        <h1>Ontdek makers</h1>
        <p class="lead">Bekijk iemands vaste sound én welke genres die maker wil ontdekken. Privé contactgegevens blijven verborgen.</p>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="shell">
        <div class="filters" style="grid-template-columns:1fr">
          <div class="field">
            <label for="maker-search">Zoek op naam, rol, genre, nieuwsgierigheid of regio</label>
            <input id="maker-search" type="search" value="${escapeHtml(state.makerQuery)}" placeholder="Bijvoorbeeld producer, pop of Utrecht" />
          </div>
        </div>
        <p class="results-summary" aria-live="polite">${filtered.length} van ${makers.length} demoprofielen gevonden</p>
        <div class="maker-grid" id="maker-results">
          ${filtered.length ? filtered.map(makerCard).join("") : '<div class="empty-state"><h2>Geen makers gevonden</h2><p>Probeer een andere zoekterm.</p></div>'}
        </div>
      </div>
    </section>`;
}

function directMessageButton(owner, sourceType, sourceId, sourceLabel, label = "Stuur privébericht", className = "button") {
  const isBlocked = state.blocked.has(owner.id);
  const existing = state.interest && state.interest.targetMakerId === owner.id && state.interest.status === "open";
  if (isBlocked) return `<button class="button" type="button" disabled>Contact geblokkeerd</button>`;
  if (existing) return `<a class="button" href="#/dashboard">Open privégesprek</a>`;
  return `<button class="${escapeHtml(className)}" type="button" data-action="open-conversation" data-target-maker-id="${escapeHtml(owner.id)}" data-source-type="${escapeHtml(sourceType)}" data-source-id="${escapeHtml(sourceId)}" data-source-label="${escapeHtml(sourceLabel)}">${escapeHtml(label)}</button>`;
}

function interestButton(call, owner) {
  if (closedCallOutcome(state.closedCalls, call.id)) return `<button class="button" type="button" disabled>Oproep gesloten</button>`;
  return directMessageButton(owner, "call", call.id, `Open werk: ${call.title}`, "Stel jouw bijdrage voor");
}

function renderCallDetail(id) {
  const call = callById(id);
  if (!call) return renderNotFound();
  const owner = makerById(call.ownerId);
  const work = openWorkForSource({ callId: call.id });
  const blocked = state.blocked.has(owner.id);
  const callOutcome = closedCallOutcome(state.closedCalls, call.id);
  setDocumentTitle(call.title);
  main.innerHTML = `
    <section class="page-hero">
      <div class="shell"><a href="#/oproepen">← Alle bijdragen</a></div>
    </section>
    <div class="shell detail-layout">
      <article class="panel">
        <div class="card-top">
          <span class="badge">Fictieve demo-oproep</span>
          <span class="status-pill ${callOutcome ? "warning" : "success"}">${callOutcome ? "Gesloten" : "Open"}</span>
        </div>
        <h1 class="detail-title">${escapeHtml(call.title)}</h1>
        <div class="detail-author">
          ${avatar(owner, "avatar-lg")}
          <div>
            <strong>${escapeHtml(owner.name)}</strong>
            <div class="meta"><span>${escapeHtml(owner.roles.join(" · "))}</span><span>${escapeHtml(owner.region)}</span></div>
          </div>
        </div>
        ${openWorkSummary(work)}
        ${blocked ? '<div class="notice danger"><strong>Je hebt deze maker geblokkeerd.</strong><br />Nieuwe privéberichten en notificaties zijn gestopt.</div>' : ""}
        <h2>Projectcontext</h2>
        <ul class="fact-list">
          <li><strong>Project</strong><span>${escapeHtml(call.project)}</span></li>
          <li><strong>Wat ik zoek</strong><span>${escapeHtml(call.seeking)}</span></li>
          <li><strong>Stijl</strong><span>${escapeHtml(call.style)}</span></li>
          <li><strong>Planning</strong><span>${escapeHtml(call.timing)}</span></li>
          <li><strong>Afspraken</strong><span>${escapeHtml(call.terms)}</span></li>
        </ul>
        ${tags([call.type, call.role, call.genre, call.online ? "Online mogelijk" : call.region])}
        <div class="privacy-note"><strong>Van voorstel naar match</strong><br />Benoem je bijdrage en eerste kleine stap. Pas als beide makers hetzelfde voorstel accepteren, telt het als match.</div>
        <div class="action-stack">
          ${interestButton(call, owner)}
          <button class="button button-secondary" type="button" data-action="open-report" data-target-type="oproep" data-target-id="${call.id}">Meld deze oproep</button>
        </div>
      </article>
      <aside aria-label="Over de maker en oproep">
        <section class="panel">
          <h2>Over ${escapeHtml(owner.name.split(" ")[0])}</h2>
          <p>${escapeHtml(owner.bio)}</p>
          ${tags(owner.genres)}
          <a class="button button-secondary" href="#/maker/${owner.id}">Bekijk openbaar profiel</a>
        </section>
        <section class="panel">
          <h2>Projectfeiten</h2>
          <ul class="fact-list">
            <li><strong>Gepubliceerd</strong><span>${escapeHtml(call.published)}</span></li>
            <li><strong>Locatie</strong><span>${escapeHtml(call.region)}</span></li>
            <li><strong>Werkwijze</strong><span>${call.online ? "Online mogelijk" : "Op locatie"}</span></li>
          </ul>
        </section>
      </aside>
    </div>`;
}

function renderMakerDetail(id) {
  const maker = makerById(id);
  if (!maker) return renderNotFound();
  const makerCalls = calls.filter((call) => call.ownerId === maker.id);
  const makerWork = openWorkItems.filter((item) => item.ownerId === maker.id);
  const blocked = state.blocked.has(maker.id);
  setDocumentTitle(maker.name);
  main.innerHTML = `
    <section class="page-hero"><div class="shell"><a href="#/makers">← Alle makers</a></div></section>
    <div class="shell detail-layout">
      <article class="panel">
        <div class="profile-hero">
          ${avatar(maker, "avatar-xl")}
          <div>
            <span class="badge">Fictief demoprofiel</span>
            <h1>${escapeHtml(maker.name)}</h1>
            <p class="meta"><span>${escapeHtml(maker.roles.join(" · "))}</span><span>${escapeHtml(maker.region)}</span></p>
            <p class="availability">Beschikbaar voor samenwerking</p>
          </div>
        </div>
        ${blocked ? '<div class="notice danger"><strong>Geblokkeerd.</strong> Deze maker kan geen nieuwe privéacties met jou starten.</div>' : ""}
        <hr style="border:0;border-top:1px solid var(--line);margin:1.7rem 0" />
        <h2>Over mij</h2>
        <p class="lead">${escapeHtml(maker.bio)}</p>
        <div class="profile-genre-groups"><section><span class="eyebrow">Maakt vooral</span>${genreTags(maker.genres, "Hoofdgenres")}</section><section><span class="eyebrow">Wil ontdekken</span>${genreTags(maker.exploring, "Genres die deze maker wil ontdekken")}</section></div>
        <section class="profile-contribution"><span class="eyebrow">Kan bijdragen met</span><h2>${escapeHtml(maker.roles.join(" · "))}</h2><p>Bekijk eerst het werk en stel daarna een concrete toevoeging met een kleine eerste stap voor.</p></section>
        <p class="small muted">De muzieklink is fictief en opent geen externe website.</p>
        <button class="button button-secondary" type="button" data-action="fake-music" data-maker-name="${escapeHtml(maker.name)}">Bekijk fictieve muzieklink</button>
        <div class="profile-actions">
          ${makerWork.length ? `<a class="button" href="${openWorkHref(makerWork[0])}">Bekijk open werk</a>` : ""}
          ${directMessageButton(maker, "profile", maker.id, `Profiel van ${maker.name}`, "Stuur privébericht", makerWork.length ? "button button-secondary" : "button")}
          <button class="button ${blocked ? "button-secondary" : "button-danger"}" type="button" data-action="toggle-block" data-maker-id="${maker.id}">${blocked ? "Blokkade opheffen" : "Blokkeer maker"}</button>
          <button class="button button-secondary" type="button" data-action="open-report" data-target-type="profiel" data-target-id="${maker.id}">Meld profiel</button>
        </div>
      </article>
      <aside>
        <section class="panel">
          <h2>Openbare informatie</h2>
          <ul class="fact-list">
            <li><strong>Naam</strong><span>Echte naam of artiestennaam</span></li>
            <li><strong>Regio</strong><span>${escapeHtml(maker.region)} — geen exact adres</span></li>
            <li><strong>Contact</strong><span>Niet openbaar</span></li>
          </ul>
        </section>
      </aside>
    </div>
    ${makerWork.length || makerCalls.length ? `<section class="section section-tint"><div class="shell"><div class="section-heading"><div><span class="eyebrow">Werkt nu aan</span><h2>Open werk van ${escapeHtml(maker.name.split(" ")[0])}</h2></div></div>${makerWork.length ? `<div class="profile-open-work-list">${makerWork.map((item) => `<a href="${openWorkHref(item)}">${openWorkSummary(item, { compact: true })}<span>Bekijk wat ontbreekt →</span></a>`).join("")}</div>` : `<div class="call-grid">${makerCalls.map(callCard).join("")}</div>`}</div></section>` : ""}`;
}

function statusTimeline() {
  const hasInterest = Boolean(state.interest);
  const open = hasInterest && state.interest.status === "open";
  const items = [
    [hasInterest, "Privébericht verstuurd", hasInterest ? state.interest.motivation : "Nog niet verstuurd"],
    [open, "Gesprek geopend", open ? "Je kunt direct verder praten" : "Gesprek gesloten"],
  ];
  return `<ol class="timeline">${items.map(([done, title, text]) => `<li class="${done ? "" : "pending"}"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></li>`).join("")}</ol>`;
}

function collaborationTimeline() {
  const journey = state.challengeJourney;
  const items = [
    [journey.proposalCreated, "Voorstel verstuurd", "Bijdrage en eerste stap benoemd"],
    [journey.proposalAccepted, "Wederzijds geaccepteerd", "Beide makers kiezen hetzelfde voorstel"],
    [journey.sessionCompleted, "Sessie bevestigd", "Een afgesproken werksessie vond plaats"],
    [journey.demoConfirmed, "Gezamenlijke demo bevestigd", "Bijdragen van meerdere makers zijn hoorbaar"],
    [journey.ownerCreditsConfirmed && journey.collaboratorCreditsConfirmed, "Credits door alle makers bevestigd", "Rollen en namen zijn afzonderlijk gecontroleerd"],
  ];
  return `<ol class="timeline collaboration-timeline">${items.map(([done, title, text]) => `<li class="${done ? "" : "pending"}"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></li>`).join("")}</ol>`;
}

function privateConversationPanel() {
  if (!state.interest?.chatOpen || state.interest.status !== "open") return "";
  const owner = makerById(state.interest.targetMakerId);
  if (!owner) return "";
  return `
    <section class="panel wide">
      <div class="contact-release"><strong>Gesprek met ${escapeHtml(owner.name)}</strong><p>Alleen jullie zien dit gesprek. Hotspot vult geen e-mailadres of telefoonnummer in.</p></div>
      <section class="private-chat" aria-labelledby="private-chat-title">
        <div><span class="eyebrow">Alleen beide makers</span><h3 id="private-chat-title">Privégesprek met ${escapeHtml(owner.name)}</h3></div>
        <ol aria-live="polite">${state.privateMessages.map((message) => `<li><strong>${escapeHtml(message.sender)}</strong><span>${escapeHtml(message.text)}</span><small>Zojuist · fictief</small></li>`).join("") || '<li class="private-chat-empty"><strong>Nog geen berichten</strong><span>Begin over de inhoud of een praktische volgende stap. Je kiest zelf welke contactinformatie je eventueel deelt.</span></li>'}</ol>
        <form id="private-message-form" class="form-stack"><div class="field"><label for="private-message">Nieuw bericht</label><textarea id="private-message" name="message" required minlength="2" maxlength="600" placeholder="Schrijf een bericht"></textarea><p class="field-help">Privé voor jullie beiden. Je kiest zelf wat je deelt.</p></div><div class="dialog-actions"><button class="button" type="submit">Stuur bericht</button><button class="button button-ghost" type="button" data-action="mute-conversation">${state.interest.muted ? "Niet meer dempen" : "Dempen"}</button><button class="button button-secondary" type="button" data-action="block-conversation">Blokkeren</button></div></form>
      </section>
    </section>`;
}

function reportSummary() {
  if (!state.reports.length) return "";
  return `
    <section class="panel wide">
      <span class="eyebrow">Melding verwerkt</span>
      <h2>We hebben je melding ontvangen</h2>
      <p class="notice success">De melding staat in de fictieve wachtrij. Bedreiging en privacyschending krijgen voorrang.</p>
      <ul class="fact-list">${state.reports.map((report) => `<li><strong>${escapeHtml(report.category)}</strong><span>${escapeHtml(report.targetType)} · status: ontvangen</span></li>`).join("")}</ul>
    </section>`;
}

function renderDashboard() {
  setDocumentTitle("Mijn Hotspot");
  const call = state.interest?.callId ? callById(state.interest.callId) : null;
  const conversationOpen = state.interest?.status === "open" && state.interest.chatOpen;
  const sourceTitle = state.interest?.sourceLabel || "Kies een maker of gesprek";
  const callOutcome = call ? closedCallOutcome(state.closedCalls, call.id) : "";
  const callClosed = Boolean(callOutcome);
  main.innerHTML = `
    <div class="shell dashboard-shell dashboard-shell-simple">
      <div>
        <section class="page-hero" style="padding-top:0">
          <span class="eyebrow">Jouw samenwerkingsroute · fictieve demo</span>
          <h1>Mijn Hotspot</h1>
          <p class="lead">Volg werk, voorstellen, sessies en resultaten op één plek. Iedere stap wordt afzonderlijk bevestigd.</p>
        </section>
        <div class="dashboard-grid">
          <section class="panel">
            <h2>Open werk</h2>
            <p><strong>${openWorkItems.filter((item) => item.stage !== "Resultaat bevestigd").length}</strong> fictieve werkvragen</p>
            <a class="button" href="#/community">Bekijk wat je kunt toevoegen</a>
          </section>
          <section class="panel">
            <h2>Gesprekken & beheer</h2>
            <p><strong>${state.interest ? "1" : "0"}</strong> actief gesprek · <strong>${state.blocked.size}</strong> geblokkeerd · <strong>${state.reports.length}</strong> meldingen</p>
            <button class="button button-secondary" type="button" data-action="reset-demo">Wis demostatus</button>
          </section>
          <section class="panel wide genre-discovery-panel">
            <div><span class="eyebrow">Buiten je bubbel</span><h2>Ontdek een bijdrage die je zelf niet zou maken.</h2><p>Genre helpt zoeken, maar hoeft de uitkomst niet vooraf vast te zetten.</p></div>
            <div class="genre-discovery-actions"><button type="button" data-action="filter-genre" data-genre="Pop">Werk binnen Pop</button><button type="button" data-action="filter-genre" data-genre="Electronic">Ontdek Electronic</button><a href="#/challenges/genre-switch">Probeer Genre Switch</a></div>
          </section>
          <section class="panel wide collaboration-route-panel">
            <div><span class="eyebrow">Van voorstel naar bevestigd resultaat</span><h2>Een match is nog geen sessie. Een sessie is nog geen demo.</h2><p>Doorloop Finish Together om de status per stap in deze demo te veranderen.</p></div>
            ${collaborationTimeline()}
            <a class="button button-secondary" href="#/challenges/finish-together/project">Open de voorbeeldprojectruimte</a>
          </section>
          <section class="panel wide pilot-report-panel">
            <div><span class="eyebrow">Voorbeeld van pilotrapportage</span><h2>Meten wat samenwerking daadwerkelijk oplevert</h2><p>Fictieve voorbeeldcijfers om de meetmethode te tonen; er is geen partner aan deze conceptdemo gekoppeld.</p></div>
            <dl><div><dt>Werkvragen met open rol</dt><dd>10 van 12 <span>(83%)</span></dd></div><div><dt>Concrete voorstellen</dt><dd>8 van 10 <span>(80%)</span></dd></div><div><dt>Wederzijdse matches</dt><dd>6 van 8 <span>(75%)</span></dd></div><div><dt>Sessies bevestigd</dt><dd>4 van 6 <span>(67%)</span></dd></div><div><dt>Demo's bevestigd</dt><dd>3 van 4 <span>(75%)</span></dd></div><div><dt>Credits compleet</dt><dd>2 van 3 <span>(67%)</span></dd></div></dl>
          </section>
          <section class="panel wide" id="dashboard-status" tabindex="-1">
            <span class="eyebrow">Samenwerkingsstatus</span>
            <h2>${escapeHtml(sourceTitle)}</h2>
            ${statusTimeline()}
            ${state.interest ? `<div class="action-stack"><button class="button button-secondary" type="button" data-action="open-report" data-target-type="privégesprek" data-target-id="${escapeHtml(state.interest.targetMakerId)}">Meld dit privégesprek</button></div>` : ""}
            ${state.interest?.status === "blocked" ? '<div class="notice danger"><strong>Privégesprek geblokkeerd.</strong> Nieuwe berichten en notificaties zijn gestopt.</div>' : ""}
            ${call && conversationOpen && !callClosed ? `<div class="action-stack"><button class="button button-secondary" type="button" data-action="close-call" data-call-id="${escapeHtml(call.id)}">Sluit oproep en registreer uitkomst</button></div>` : ""}
            ${callClosed ? `<div class="notice success"><strong>Oproep gesloten.</strong> Demo-uitkomst: ${escapeHtml(callOutcome)}. Nieuwe interesses zijn alleen voor deze oproep gestopt.</div>` : ""}
          </section>
          ${privateConversationPanel()}
          ${reportSummary()}
        </div>
      </div>
    </div>`;
}

function renderNotFound() {
  setDocumentTitle("Pagina niet gevonden");
  main.innerHTML = `<section class="section"><div class="shell panel" style="max-width:700px"><span class="eyebrow">404</span><h1 style="font-size:3rem">Deze demopagina bestaat niet.</h1><a class="button" href="#/">Terug naar Hotspot</a></div></section>`;
}

let lastRenderedHash = null;

function closeMobileMenu({ restoreFocus = false } = {}) {
  const nav = document.querySelector("#primary-nav");
  const toggle = document.querySelector(".mobile-menu");
  const wasOpen = nav.classList.contains("open");
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  if (restoreFocus && wasOpen) toggle.focus();
}

function render({ focusMain = window.location.hash !== lastRenderedHash } = {}) {
  const { page, id, subId } = routeInfo();
  if (page === "home") renderHome();
  else if (page === "challenges" && id && subId === "project") renderChallengeProject(id);
  else if (page === "challenges" && id) renderChallengeDetail(id);
  else if (page === "challenges") renderChallenges();
  else if (page === "community" && id === "topic") renderCommunityTopic(subId);
  else if (page === "community" && id === "room") renderClassicCommunityRoom(subId);
  else if (page === "community" && id === "recent") renderClassicCommunityRecent();
  else if (page === "community") renderClassicCommunity();
  else if (page === "oproepen") renderCalls();
  else if (page === "oproep") renderCallDetail(id);
  else if (page === "makers") renderMakers();
  else if (page === "maker") renderMakerDetail(id);
  else if (page === "dashboard") renderDashboard();
  else renderNotFound();
  renderHeader();
  closeMobileMenu();
  lastRenderedHash = window.location.hash;
  if (focusMain) {
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => main.focus({ preventScroll: true }));
  }
}

function renderInPlace(selector = "#dashboard-status") {
  const activeId = document.activeElement?.id;
  render({ focusMain: false });
  requestAnimationFrame(() => {
    const target = activeId ? document.getElementById(activeId) : document.querySelector(selector);
    target?.focus?.({ preventScroll: true });
  });
}

function openDialog(content) {
  lastFocusedElement = document.activeElement;
  dialogContent.innerHTML = content;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  requestAnimationFrame(() => dialog.querySelector("input, textarea, select, button")?.focus());
}

function closeDialog() {
  if (dialog.open && typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  dialogContent.innerHTML = "";
  lastFocusedElement?.focus?.();
}

function dialogShell(title, intro, body) {
  return `<div class="dialog-body"><div class="dialog-head"><div><h2 id="dialog-title">${escapeHtml(title)}</h2><p class="muted">${escapeHtml(intro)}</p></div><button class="icon-button" type="button" data-action="close-dialog" aria-label="Venster sluiten">×</button></div>${body}</div>`;
}

function openConversation(targetMakerId, sourceType = "profile", sourceId = targetMakerId, sourceLabel = "Makersprofiel") {
  const owner = makerById(targetMakerId);
  if (!owner) return;
  if (state.blocked.has(owner.id)) {
    toast("Je hebt deze maker geblokkeerd. Hef de blokkade op om een privébericht te sturen.");
    return;
  }
  const firstName = owner.name.split(" ")[0];
  const work = sourceType === "call" ? openWorkForSource({ callId: sourceId }) : null;
  const starter = sourceType === "call"
    ? `Hoi ${firstName}, ik wil ${work ? work.role.toLocaleLowerCase("nl") : "een concrete bijdrage"} proberen. Mijn eerste kleine stap: `
    : sourceType === "topic"
      ? `Hoi ${firstName}, ik las je bericht. Ik wilde er nog even op doorgaan — heb je daar zin in?`
      : `Hoi ${firstName}, ik kwam je profiel tegen. Heb je zin om even kennis te maken?`;
  openDialog(
    dialogShell(
      sourceType === "call" ? "Stel jouw bijdrage voor" : "Stuur een bericht",
      sourceType === "call" ? `Aan ${owner.name} · benoem je toevoeging en eerste stap` : `Aan ${owner.name} · ${sourceLabel}`,
      `<form id="conversation-form" class="form-stack compact-message-form" data-target-maker-id="${escapeHtml(owner.id)}" data-source-type="${escapeHtml(sourceType)}" data-source-id="${escapeHtml(sourceId)}" data-source-label="${escapeHtml(sourceLabel)}">
        ${work ? openWorkSummary(work, { compact: true }) : ""}
        <div class="field"><label for="motivation">${sourceType === "call" ? "Jouw bijdrage en eerste stap" : "Bericht"}</label><textarea id="motivation" name="motivation" required minlength="2" maxlength="600" aria-describedby="motivation-help" aria-errormessage="motivation-error">${escapeHtml(starter)}</textarea><p class="field-help" id="motivation-help">Alleen zichtbaar voor jullie beiden. Dit voorstel is nog geen match.</p><p class="field-error" id="motivation-error" role="alert" hidden></p></div>
        <div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Blijf kijken</button><button class="button" type="submit">${sourceType === "call" ? "Verstuur fictief voorstel" : "Stuur bericht"}</button></div>
      </form>`,
    ),
  );
}

function openCommunityComposer(roomId = null) {
  const selectedRoom = roomId || "open-werk";
  openDialog(
    dialogShell(
      "Deel open werk",
      "Laat een andere maker binnen een minuut begrijpen wat die kan toevoegen.",
      `<form id="community-post-form" class="form-stack">
        <fieldset class="composer-step"><legend><span>1</span> Wat ligt er al?</legend><div class="field"><label for="community-post-title">Werktitel</label><input id="community-post-title" name="title" required minlength="8" maxlength="90" placeholder="Bijvoorbeeld: half refrein met antwoordmelodie" /></div><div class="field"><label for="community-post-body">Huidige schets</label><textarea id="community-post-body" name="body" required minlength="30" maxlength="500" aria-describedby="community-post-help community-post-error" placeholder="Beschrijf wat al staat, hoe lang de schets is en welke keuzes vastliggen."></textarea><p class="field-help" id="community-post-help">Openbaar in deze fictieve demo. Deel geen contactgegevens of externe links.</p><p class="field-error" id="community-post-error" role="alert" hidden></p></div></fieldset>
        <fieldset class="composer-step"><legend><span>2</span> Welke bijdrage ontbreekt?</legend><div class="field"><label for="community-post-missing">Ontbrekende bijdrage</label><textarea id="community-post-missing" name="missing" required minlength="12" maxlength="220" placeholder="Bijvoorbeeld: een tweede stem die twee regels tekst terugzingt."></textarea></div><div class="field"><label for="community-post-role">Gewenste rol</label><input id="community-post-role" name="role" required minlength="3" maxlength="80" placeholder="Bijvoorbeeld: vocalist / topliner" /></div></fieldset>
        <fieldset class="composer-step"><legend><span>3</span> Wat is de eerste kleine stap?</legend><div class="field"><label for="community-post-first-step">Eerste stap</label><textarea id="community-post-first-step" name="firstStep" required minlength="12" maxlength="220" placeholder="Bijvoorbeeld: test in één online sessie drie korte antwoordregels."></textarea></div></fieldset>
        <details class="composer-details"><summary>Genre, discipline en termijn</summary><div><div class="field"><label for="community-post-genre">Genre</label><select id="community-post-genre" name="genre" required><option value="">Kies een genre</option>${unique(["Genrevrij", ...makers.flatMap((maker) => maker.genres)]).map((genre) => `<option value="${escapeHtml(genre)}">${escapeHtml(genre)}</option>`).join("")}</select></div><div class="field"><label for="community-post-discipline">Discipline</label><select id="community-post-discipline" name="discipline" required>${categories.map((category) => `<option>${escapeHtml(category.label)}</option>`).join("")}</select></div><div class="field"><label for="community-post-deadline">Termijn</label><input id="community-post-deadline" name="deadline" required maxlength="60" value="Binnen 7 dagen" /></div><div class="field"><label for="community-post-room">Samenwerkingsfase</label><select id="community-post-room" name="room" required>${communityRooms.map((room) => `<option value="${room.id}" ${room.id === selectedRoom ? "selected" : ""}>${escapeHtml(room.label)}</option>`).join("")}</select></div></div></details>
        <div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Blijf kijken</button><button class="button" type="submit">Plaats fictief open werk</button></div>
      </form>`,
    ),
  );
}

function openCommunityReply(postId) {
  const post = [...state.userCommunityPosts, ...communityPosts].find((item) => item.id === postId);
  if (!post) return;
  openDialog(
    dialogShell(
      "Schrijf een reactie",
      `Je reageert op ‘${post.title}’.`,
      `<form id="community-reply-form" class="form-stack" data-post-id="${escapeHtml(post.id)}">
        <div class="field"><label for="community-reply">Jouw reactie</label><textarea id="community-reply" name="reply" required minlength="20" maxlength="400" aria-describedby="community-reply-help community-reply-error" placeholder="Wat hoor jij, en wat zou je zelf proberen?"></textarea><p class="field-help" id="community-reply-help">Reageer op het werk, niet op de persoon. Deel geen contactgegevens of links.</p><p class="field-error" id="community-reply-error" role="alert" hidden></p></div>
        <div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Annuleren</button><button class="button" type="submit">Plaats demo-reactie</button></div>
      </form>`,
    ),
  );
}

function openReport(targetType, targetId) {
  openDialog(
    dialogShell(
      "Meld ongewenste inhoud",
      "Je melding is privé. Bedreiging en gedeelde persoonsgegevens krijgen voorrang.",
      `<form id="report-form" class="form-stack" data-target-type="${escapeHtml(targetType)}" data-target-id="${escapeHtml(targetId)}">
        <div class="field"><label for="report-category">Reden</label><select id="report-category" name="category" required><option value="">Kies een categorie</option><option>Intimidatie of discriminatie</option><option>Ongewenste commerciële benadering</option><option>Impersonatie of misleiding</option><option>Persoonsgegevens gedeeld</option><option>Bedreiging of stalking</option><option>Anders</option></select></div>
        <div class="field"><label for="report-note">Toelichting (optioneel)</label><textarea id="report-note" name="note" maxlength="500" placeholder="Beschrijf kort wat er gebeurde."></textarea></div>
        <div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Annuleren</button><button class="button" type="submit">Verstuur demo-melding</button></div>
      </form>`,
    ),
  );
}

function openCloseCall(callId) {
  openDialog(
    dialogShell(
      "Sluit de demo-oproep",
      "Nieuwe interesses stoppen. De uitkomst wordt in een echte pilot alleen geaggregeerd gebruikt.",
      `<form id="close-call-form" class="form-stack" data-call-id="${escapeHtml(callId)}"><fieldset><legend class="fieldset-legend">Tot welke bevestigde stap kwam dit open werk?</legend><div class="form-stack" style="margin-top:.6rem"><label class="choice"><input type="radio" name="outcome" value="Geen passende match" required /> Geen passende match</label><label class="choice"><input type="radio" name="outcome" value="Match bevestigd" required /> Match door beide makers bevestigd</label><label class="choice"><input type="radio" name="outcome" value="Sessie bevestigd" required /> Sessie door beide makers bevestigd</label><label class="choice"><input type="radio" name="outcome" value="Demo bevestigd" required /> Gezamenlijke demo bevestigd</label><label class="choice"><input type="radio" name="outcome" value="Netjes gestopt" required /> Samenwerking netjes gestopt</label></div></fieldset><p class="field-help">Credits blijven een aparte controle. Een demo is niet automatisch een release, registratie of inkomstenbron.</p><div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Laat open</button><button class="button" type="submit">Sluit en registreer fictief</button></div></form>`,
    ),
  );
}

function openChallengeProposal(entryId) {
  const entry = challengeEntryById(entryId);
  if (!entry) return;
  const owner = makerById(entry.makerId);
  openDialog(
    dialogShell(
      "Stel jouw bijdrage voor",
      `Aan ${owner.name} · ${entry.title}`,
      `<form id="challenge-proposal-form" class="form-stack" data-entry-id="${escapeHtml(entry.id)}">
        <div class="proposal-context"><span>Open rol</span><strong>${escapeHtml(entry.need)}</strong><p>Een goed voorstel zegt wat je toevoegt en wat de eerste kleine stap wordt.</p></div>
        <div class="field"><label for="challenge-role">Jouw rol</label><select id="challenge-role" name="role" required><option value="">Kies een rol</option><option>Vocalist / topliner</option><option>Songwriter / tekstschrijver</option><option>Producer / beatmaker</option><option>Instrumentalist</option><option>Arrangeur / sounddesigner</option></select></div>
        <div class="field"><label for="challenge-idea">Wat wil je toevoegen?</label><textarea id="challenge-idea" name="idea" required minlength="20" maxlength="280" aria-describedby="challenge-idea-help" placeholder="Bijvoorbeeld: ik schrijf drie korte antwoordregels en neem vóór vrijdag een ruwe dubbel op.">${escapeHtml(entry.offer)}</textarea><p class="field-help" id="challenge-idea-help">Fictieve demo: dit wordt niet opgeslagen of verstuurd.</p></div>
        <label class="choice"><input type="checkbox" name="available" required /> Ik kan binnen zeven dagen een eerste kleine stap zetten.</label>
        <div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Annuleren</button><button class="button" type="submit">Verstuur fictief voorstel</button></div>
      </form>`,
    ),
  );
}

function toast(message) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  toastRegion.appendChild(node);
  window.setTimeout(() => node.remove(), 4200);
}

function resetDemo() {
  state = initialState();
  closeDialog();
  toast("De demo is teruggezet. Alle lokale simulatiestatus is gewist.");
  window.location.hash = "#/";
  render();
}

document.addEventListener("click", (event) => {
  const actionNode = event.target.closest("[data-action]");
  if (!actionNode) {
    if (!event.target.closest(".header-inner")) closeMobileMenu();
    return;
  }
  const action = actionNode.dataset.action;

  if (action === "toggle-menu") {
    const nav = document.querySelector("#primary-nav");
    const isOpen = nav.classList.toggle("open");
    actionNode.setAttribute("aria-expanded", String(isOpen));
  } else if (action === "fake-music") {
    toast(`Conceptdemo: de fictieve muzieklink van ${actionNode.dataset.makerName} opent niet extern.`);
  } else if (action === "close-dialog") {
    closeDialog();
  } else if (action === "open-conversation") {
    openConversation(actionNode.dataset.targetMakerId, actionNode.dataset.sourceType, actionNode.dataset.sourceId, actionNode.dataset.sourceLabel);
  } else if (action === "challenge-proposal") {
    openChallengeProposal(actionNode.dataset.entryId);
  } else if (action === "accept-challenge-match") {
    state.challengeJourney.proposalAccepted = true;
    renderInPlace(".project-next-step");
    toast("Wederzijdse acceptatie gesimuleerd. De match is nu bevestigd.");
  } else if (action === "complete-challenge-session") {
    state.challengeJourney.sessionCompleted = true;
    renderInPlace(".project-next-step");
    toast("Sessie fictief afgerond. De demo wacht nog op bevestiging door beide makers.");
  } else if (action === "confirm-challenge-demo") {
    if (!state.challengeJourney.sessionCompleted) return;
    state.challengeJourney.demoConfirmed = true;
    renderInPlace(".project-next-step");
    toast("Demobevestiging door beide makers gesimuleerd. De creditscheck staat nu open.");
  } else if (action === "confirm-owner-credits") {
    if (!state.challengeJourney.demoConfirmed) return;
    state.challengeJourney.ownerCreditsConfirmed = true;
    renderInPlace(".project-next-step");
    toast("Eerste individuele creditsbevestiging gesimuleerd. De tweede maker wacht nog.");
  } else if (action === "confirm-collaborator-credits") {
    if (!state.challengeJourney.demoConfirmed || !state.challengeJourney.ownerCreditsConfirmed) return;
    state.challengeJourney.collaboratorCreditsConfirmed = true;
    renderInPlace(".project-next-step");
    toast("Tweede individuele creditsbevestiging gesimuleerd. De Credits Card is gereed.");
  } else if (action === "new-community-post") {
    openCommunityComposer(actionNode.dataset.room || null);
  } else if (action === "new-comment") {
    openCommunityReply(actionNode.dataset.postId);
  } else if (action === "toggle-useful") {
    const postId = actionNode.dataset.postId;
    if (state.usefulPosts.has(postId)) state.usefulPosts.delete(postId);
    else state.usefulPosts.add(postId);
    renderInPlace();
  } else if (action === "follow-topic") {
    const postId = actionNode.dataset.postId;
    if (state.followedTopics.has(postId)) state.followedTopics.delete(postId);
    else state.followedTopics.add(postId);
    renderInPlace();
    toast(state.followedTopics.has(postId) ? "Onderwerp gevolgd. Nieuwe activiteit verschijnt onder Volgend." : "Onderwerp niet meer gevolgd.");
  } else if (action === "follow-room") {
    const roomId = actionNode.dataset.room;
    if (state.followedRooms.has(roomId)) state.followedRooms.delete(roomId);
    else state.followedRooms.add(roomId);
    renderInPlace();
    toast(state.followedRooms.has(roomId) ? "Ruimte gevolgd." : "Ruimte niet meer gevolgd.");
  } else if (action === "community-view") {
    state.communityView = actionNode.dataset.view;
    renderInPlace("#community-summary");
  } else if (action === "community-reset") {
    state.communityFilter = "alles";
    state.communityView = "actief";
    state.communityQuery = "";
    state.communityGenre = "";
    renderInPlace("#community-summary");
  } else if (action === "open-report") {
    openReport(actionNode.dataset.targetType, actionNode.dataset.targetId);
  } else if (action === "toggle-block") {
    const makerId = actionNode.dataset.makerId;
    if (state.blocked.has(makerId)) {
      state.blocked.delete(makerId);
      toast("De demo-blokkade is opgeheven.");
    } else {
      state.blocked.add(makerId);
      if (state.interest?.targetMakerId === makerId) state.interest = HotspotLogic.blockConversation(state.interest);
      toast("Maker geblokkeerd. Nieuwe privéberichten zijn gestopt.");
    }
    renderInPlace();
  } else if (action === "mute-conversation") {
    state.interest = { ...state.interest, muted: !state.interest.muted };
    toast(state.interest.muted ? "Notificaties voor dit gesprek zijn gedempt." : "Notificaties voor dit gesprek staan weer aan.");
    renderInPlace();
  } else if (action === "block-conversation") {
    const ownerId = state.interest?.targetMakerId;
    if (ownerId) state.blocked.add(ownerId);
    state.interest = HotspotLogic.blockConversation(state.interest);
    toast("Privégesprek geblokkeerd. Nieuwe berichten zijn gestopt.");
    renderInPlace();
  } else if (action === "close-call") {
    openCloseCall(actionNode.dataset.callId);
  } else if (action === "clear-filters") {
    state.filters = { query: "", category: "", genre: "", role: "", instrument: "", formation: "", region: "" };
    renderCalls();
  } else if (action === "filter-genre") {
    state.filters = { query: "", category: "", genre: actionNode.dataset.genre, role: "", instrument: "", formation: "", region: "" };
    window.location.hash = "#/oproepen";
    render();
  } else if (action === "filter-category") {
    state.filters = { query: "", category: actionNode.dataset.category, genre: "", role: "", instrument: "", formation: "", region: "" };
    window.location.hash = "#/oproepen";
    render();
  } else if (action === "reset-demo") {
    resetDemo();
  }
});

document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);

  if (form.id === "challenge-proposal-form") {
    const entry = challengeEntryById(form.dataset.entryId);
    if (!entry) return;
    state.challengeJourney = {
      proposalCreated: true,
      proposalAccepted: false,
      sessionCompleted: false,
      demoConfirmed: false,
      ownerCreditsConfirmed: false,
      collaboratorCreditsConfirmed: false,
      entryId: entry.id,
      idea: `${String(data.get("role"))}: ${String(data.get("idea")).trim()}`,
    };
    closeDialog();
    window.location.hash = `#/challenges/${entry.challengeId}/project`;
    render();
    toast("Fictief voorstel verstuurd. Simuleer nu een bewuste acceptatie door beide makers.");
  } else if (form.id === "community-post-form") {
    const title = String(data.get("title")).trim();
    const body = String(data.get("body")).trim();
    const missing = String(data.get("missing")).trim();
    const role = String(data.get("role")).trim();
    const firstStep = String(data.get("firstStep")).trim();
    const deadline = String(data.get("deadline")).trim();
    const discipline = String(data.get("discipline")).trim();
    const room = String(data.get("room"));
    const error = form.querySelector("#community-post-error");
    const publicFields = [
      [title, "#community-post-title"],
      [body, "#community-post-body"],
      [missing, "#community-post-missing"],
      [role, "#community-post-role"],
      [firstStep, "#community-post-first-step"],
    ];
    const unsafeSelector = publicFields.find(([value]) => containsDirectContactDetails(value))?.[1];
    const unsafeField = unsafeSelector ? form.querySelector(unsafeSelector) : null;
    if (unsafeField) {
      unsafeField.setAttribute("aria-invalid", "true");
      error.hidden = false;
      error.textContent = "Verwijder contactgegevens, social handles en externe links uit je open werk.";
      unsafeField.focus();
      return;
    }
    const type = room === "resultaten" ? "release" : ["bijdragen", "samen-maken"].includes(room) ? "samenwerking" : room === "afspraken" ? "vraag" : "feedback";
    const typeLabel = room === "resultaten" ? "Gezamenlijk resultaat" : room === "samen-maken" ? "Teamupdate" : room === "afspraken" ? "Vraag over afspraken" : "Open werk";
    const workStatus = room === "resultaten" ? "Resultaat bevestigd" : room === "samen-maken" ? "Samen aan het maken" : room === "bijdragen" ? "Bijdrage gezocht" : room === "afspraken" ? "Afspraak te bespreken" : "Feedback of bijdrage welkom";
    const nameParts = state.user.name.trim().split(/\s+/);
    const postId = `demo-post-${Date.now()}`;
    state.userCommunityPosts.unshift({
      id: postId,
      type,
      typeLabel,
      workStatus,
      room,
      author: { name: state.user.name, initials: nameParts.map((part) => part[0]).join("").slice(0, 2).toUpperCase(), roles: ["Demomaker"] },
      title,
      excerpt: body,
      prompt: `Ontbreekt: ${missing} Eerste stap: ${firstStep}`,
      missing,
      role,
      firstStep,
      deadline,
      discipline,
      genres: [String(data.get("genre"))],
      age: "Zojuist",
      createdDays: 0,
      activityHours: 0,
      useful: 0,
      comments: [],
      link: { href: `#/community/topic/${postId}`, label: "Bekijk open werk" },
    });
    state.communityFilter = "alles";
    state.communityView = "actief";
    state.communityQuery = "";
    state.communityGenre = "";
    closeDialog();
    window.location.hash = `#/community/topic/${postId}`;
    render();
    toast("Fictief open werk geplaatst. Het voorbeeld verdwijnt na verversen en is nergens opgeslagen.");
  } else if (form.id === "community-reply-form") {
    const reply = String(data.get("reply")).trim();
    const error = form.querySelector("#community-reply-error");
    if (containsDirectContactDetails(reply)) {
      form.querySelector("#community-reply").setAttribute("aria-invalid", "true");
      error.hidden = false;
      error.textContent = "Verwijder contactgegevens, social handles en externe links uit deze openbare reactie.";
      form.querySelector("#community-reply").focus();
      return;
    }
    const nameParts = state.user.name.trim().split(/\s+/);
    state.communityReplies[form.dataset.postId] = [
      ...(state.communityReplies[form.dataset.postId] || []),
      { text: reply, author: { name: state.user.name, initials: nameParts.map((part) => part[0]).join("").slice(0, 2).toUpperCase(), roles: ["Demomaker"] } },
    ];
    closeDialog();
    render({ focusMain: false });
    requestAnimationFrame(() => (document.querySelector("#topic-reply-button") || document.querySelector(`#discussion-toggle-${form.dataset.postId}`))?.focus());
    toast("Demo-reactie geplaatst. Er is niets opgeslagen.");
  } else if (form.id === "conversation-form") {
    const motivation = String(data.get("motivation")).trim();
    const sourceType = form.dataset.sourceType;
    const sourceId = form.dataset.sourceId;
    state.interest = HotspotLogic.createConversation(form.dataset.targetMakerId, motivation, {
      callId: sourceType === "call" ? sourceId : null,
      sourceType,
      sourceId,
      sourceLabel: form.dataset.sourceLabel,
    });
    state.privateMessages = [{ sender: state.user.name, text: motivation }];
    closeDialog();
    window.location.hash = "#/dashboard";
    toast("Privégesprek gestart. Alleen beide makers zien de berichten.");
    render();
  } else if (form.id === "private-message-form") {
    state.privateMessages.push({ sender: state.user.name, text: String(data.get("message")).trim() });
    render({ focusMain: false });
    requestAnimationFrame(() => document.querySelector("#private-message")?.focus());
    toast("Fictief privébericht verstuurd. Er is niets opgeslagen.");
  } else if (form.id === "report-form") {
    state.reports.push({
      targetType: form.dataset.targetType,
      targetId: form.dataset.targetId,
      category: String(data.get("category")),
      note: String(data.get("note") || ""),
    });
    closeDialog();
    toast("Melding ontvangen in de fictieve moderatiewachtrij.");
    if (routeInfo().page === "dashboard") renderInPlace();
  } else if (form.id === "close-call-form") {
    state.closedCalls = withClosedCall(state.closedCalls, form.dataset.callId, String(data.get("outcome")));
    closeDialog();
    toast("Oproep gesloten en demo-uitkomst geregistreerd.");
    renderInPlace();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "community-search") {
    state.communityQuery = event.target.value;
    renderInPlace("#community-summary");
  }
  if (event.target.id === "community-genre") {
    state.communityGenre = event.target.value;
    renderInPlace("#community-summary");
  }
  if (event.target.id === "motivation") {
    event.target.removeAttribute("aria-invalid");
    const error = document.querySelector("#motivation-error");
    if (error) {
      error.hidden = true;
      error.textContent = "";
    }
  }
  if (["community-post-body", "community-post-missing", "community-post-role", "community-post-first-step", "community-reply"].includes(event.target.id)) {
    event.target.removeAttribute("aria-invalid");
    const error = event.target.parentElement.querySelector(".field-error");
    if (error) {
      error.hidden = true;
      error.textContent = "";
    }
  }
  if (event.target.closest("#call-filters")) {
    state.filters[event.target.name] = event.target.value;
    const showInstrument = ["zang", "live", "band"].includes(state.filters.category) || ["Bassist", "Cellist", "Drummer", "Gitarist", "Toetsenist", "Vocalist"].includes(state.filters.role);
    const showFormation = state.filters.category === "band";
    const instrumentField = document.querySelector(".instrument-filter");
    const instrumentSelect = document.querySelector("#instrument");
    const formationField = document.querySelector(".formation-filter");
    const formationSelect = document.querySelector("#formation");
    instrumentField?.classList.toggle("is-hidden", !showInstrument);
    if (instrumentSelect) instrumentSelect.disabled = !showInstrument;
    if (!showInstrument) state.filters.instrument = "";
    formationField?.classList.toggle("is-hidden", !showFormation);
    if (formationSelect) formationSelect.disabled = !showFormation;
    if (!showFormation) state.filters.formation = "";
    renderCallResults();
  }
  if (event.target.id === "maker-search") {
    state.makerQuery = event.target.value;
    const query = state.makerQuery.trim().toLocaleLowerCase("nl");
    const filtered = makers.filter((maker) =>
      `${maker.name} ${maker.roles.join(" ")} ${maker.genres.join(" ")} ${maker.exploring.join(" ")} ${maker.region}`.toLocaleLowerCase("nl").includes(query),
    );
    const grid = document.querySelector("#maker-results");
    const summary = grid.previousElementSibling;
    summary.textContent = `${filtered.length} van ${makers.length} demoprofielen gevonden`;
    grid.innerHTML = filtered.length ? filtered.map(makerCard).join("") : '<div class="empty-state"><h2>Geen makers gevonden</h2><p>Probeer een andere zoekterm.</p></div>';
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.querySelector("#primary-nav").classList.contains("open")) {
    event.preventDefault();
    closeMobileMenu({ restoreFocus: true });
  }
});

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  if (!window.location.hash) window.location.hash = "#/";
  render();
});
