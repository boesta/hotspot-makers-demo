import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { runInNewContext } from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const css = readFileSync(join(here, "styles.css"), "utf8");
const js = readFileSync(join(here, "app.js"), "utf8");
const logicSource = readFileSync(join(here, "logic.js"), "utf8");
const commissionerFont = readFileSync(join(here, "assets", "fonts", "commissioner-latin-variable.woff2"));
const literataFont = readFileSync(join(here, "assets", "fonts", "literata-latin-variable.woff2"));

execFileSync(process.execPath, ["--check", join(here, "app.js")], { stdio: "pipe" });
execFileSync(process.execPath, ["--check", join(here, "logic.js")], { stdio: "pipe" });

function includesAll(source, values, label) {
  for (const value of values) {
    assert.ok(source.includes(value), `${label}: ontbrekend fragment '${value}'`);
  }
}

function section(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `Kan sectie ${start} niet isoleren`);
  return source.slice(from, to);
}

includesAll(html, [
  'lang="nl"',
  'href="#main-content"',
  'data-action="skip-to-main"',
  'id="main-content"',
  'id="primary-nav"',
  'href="#/challenges"',
  'href="#/community"',
  'id="app-dialog"',
  'aria-live="polite"',
  'src="logic.js"',
  'src="app.js"',
  'href="styles.css"',
], "HTML-basis");

includesAll(html, ['class="demo-badge"', 'class="shell footer-compact"'], "Compacte header en footer");
assert.ok(!html.includes('class="demo-ribbon"'), "De conceptmelding mag geen extra paginabrede balk meer innemen");
includesAll(css, [".classic-forum-page", ".classic-forum-table", ".classic-topic-table", ".open-work-summary", ".footer-compact"], "Collaboration-first layout en compacte pagina-chrome");
includesAll(css, ["Hotspot Sans", "Hotspot Serif", "commissioner-latin-variable.woff2", "literata-latin-variable.woff2", "--clay", "--clay-dark", "--clay-soft"], "Lokale typografie en warme accentkleur");
assert.ok(commissionerFont.byteLength > 30_000 && literataFont.byteLength > 40_000, "Beide lokale webfonts moeten volledig aanwezig zijn");
assert.ok(!/Aptos|Corbel|--blue|rgb\(27 92 255/i.test(css), "Systeemfontkeuzes en het oude productblauw mogen niet terugkeren");

assert.equal((html.match(/<main\b/g) || []).length, 1, "Er moet exact één main-element zijn");
assert.equal((html.match(/<h1\b/g) || []).length, 0, "Dynamische routes beheren de unieke h1");
assert.ok(!/(?:src|href)=["']https?:\/\//i.test(html), "Demo mag geen externe assets nodig hebben");
assert.ok(!`${html}\n${js}`.includes("#/veiligheid"), "De verwijderde veiligheidsroute mag nergens meer gelinkt zijn");
for (const removedDemoGate of ["openRegistration", "openVerification", "register-form", "verify-email", "ageGroup", "veiligheidsroute", "18 jaar of ouder", "16 of 17 jaar"]) {
  assert.ok(!`${html}\n${js}`.includes(removedDemoGate), `De directe demo mag oude drempel '${removedDemoGate}' niet bevatten`);
}
const declaredActions = [...`${html}\n${js}`.matchAll(/data-action=["']([a-z0-9-]+)["']/g)].map((match) => match[1]);
const handledActions = [...js.matchAll(/action === ["']([a-z0-9-]+)["']/g)].map((match) => match[1]);
const unhandledActions = [...new Set(declaredActions.filter((action) => !handledActions.includes(action)))];
assert.deepEqual(unhandledActions, [], `Iedere zichtbare data-action moet een click-handler hebben: ${unhandledActions.join(", ")}`);

includesAll(css, [
  ":focus-visible",
  "@media (max-width: 980px)",
  "@media (max-width: 760px)",
  "@media (max-width: 480px)",
  "@media (prefers-reduced-motion: reduce)",
], "Responsieve en toegankelijke CSS");
assert.ok(!/\.primary-nav a\s*\{[^}]*min-height:\s*(?:[0-3]?\d|4[0-3])px/s.test(css), "Primaire navigatielinks moeten minimaal 44px hoog zijn");
assert.ok(!/\.header-actions \.button\s*\{[^}]*min-height:\s*(?:[0-3]?\d|4[0-3])px/s.test(css), "Headeracties moeten ook in mobiel landschap minimaal 44px hoog zijn");
assert.ok(!/\.community-search input\s*\{[^}]*min-height:\s*(?:[0-3]?\d|4[0-3])px/s.test(css), "Communityzoeken moet minimaal 44px hoog zijn");

const makerData = section(js, "const makers = [", "const calls = [");
const callData = section(js, "const calls = [", "const openWorkItems = [");
const openWorkData = section(js, "const openWorkItems = [", "const communityRooms = [");
const categoryData = section(js, "const categories = [", "const challenges = [");
const challengeData = section(js, "const challenges = [", "const featuredChallenge");
const challengeEntryData = section(js, "const challengeEntries = [", "const makers = [");
const communityData = section(js, "const communityPosts = [", "const communityTypes = [");
const roomData = section(js, "const communityRooms = [", "const communityPosts = [");
const expectedCategories = [
  "Schrijven & compositie",
  "Beats & productie",
  "Zang & instrumenten",
  "Opname, mix & mastering",
  "Live & sessies",
  "Bands & formaties",
  "Muziek voor beeld & media",
];
assert.equal((categoryData.match(/id: "/g) || []).length, 7, "Er moeten exact zeven hoofdrubrieken zijn");
includesAll(categoryData, expectedCategories, "Zeven hoofdrubrieken");
assert.equal((challengeData.match(/id: "/g) || []).length, 5, "Er moeten exact vijf challengeformats zijn");
assert.equal((challengeData.match(/format: "/g) || []).length, 5, "Ieder challengeformat moet een formatlabel hebben");
assert.equal((challengeData.match(/outcome: "/g) || []).length, 5, "Ieder challengeformat moet een concrete uitkomst hebben");
assert.equal((challengeData.match(/constraint: "/g) || []).length, 5, "Ieder challengeformat moet een creatieve of juridische grens hebben");
assert.equal((challengeData.match(/genres: \[/g) || []).length, 5, "Ieder challengeformat moet een herkenbare genre-ingang hebben");
includesAll(challengeData, [
  'id: "finish-together"',
  'id: "genre-switch"',
  'id: "hook-in-60"',
  'id: "score-the-scene"',
  'id: "stage-ready"',
], "Vijf onderscheidende challengeformats");
includesAll(challengeEntryData, [
  'challengeId: "finish-together"',
  'challengeId: "genre-switch"',
  'challengeId: "hook-in-60"',
  'challengeId: "score-the-scene"',
  'challengeId: "stage-ready"',
], "Voorbeeldwerk voor ieder challengeformat");
assert.equal((makerData.match(/badge: "Voorbeeldmaker"/g) || []).length, 12, "Er moeten 12 voorbeeldmakers zijn");
assert.equal((makerData.match(/exploring: \[/g) || []).length, 12, "Iedere voorbeeldmaker moet genres kunnen benoemen die diegene wil ontdekken");
assert.equal((challengeEntryData.match(/genres: \[/g) || []).length, 7, "Ieder stuk open challengewerk moet genrecontext hebben");
assert.equal((makerData.match(/portrait: "assets\//g) || []).length, 4, "Vier relevante makerprofielen moeten een definitief rolbeeld gebruiken");
includesAll(js, [
  "assets/hotspot-hero-editorial.webp",
  "assets/maker-songwriter-composer.webp",
  "assets/maker-producer-beatmaker.webp",
  "assets/maker-vocalist-instrumentalist.webp",
  "assets/maker-mix-mastering.webp",
], "Definitieve fictieve beeldassets");
assert.equal((callData.match(/published: /g) || []).length, 11, "Er moeten 11 voorbeeldoproepen zijn");
assert.ok((communityData.match(/typeLabel: /g) || []).length >= 5, "Er moeten minimaal 5 redactionele communityonderwerpen zijn");
assert.ok((communityData.match(/workStatus: /g) || []).length >= 5, "Actieve communityvoorbeelden moeten hun muzikale werkstatus benoemen");
assert.equal((roomData.match(/id: "/g) || []).length, 5, "Er moeten 5 doelgerichte communityruimtes zijn");
includesAll(communityData, [
  'type: "feedback"',
  'type: "release"',
  'type: "vraag"',
  'type: "samenwerking"',
  "comments:",
], "Gestructureerde communityfeed");
includesAll(roomData, [
  'id: "open-werk"',
  'id: "bijdragen"',
  'id: "samen-maken"',
  'id: "resultaten"',
  'id: "afspraken"',
], "Vijf procesgerichte samenwerkingsruimtes");
includesAll(openWorkData, ["existing:", "missing:", "role:", "firstStep:", "deadline:", "challengeEntryId:", "callId:", "communityPostId:"], "Centraal open-werkmodel verbindt routes");
for (const oldRoom of ['room: "werkbank"', 'room: "releases"', 'room: "songwriting"', 'room: "productie"', 'room: "praktijk"']) {
  assert.ok(!communityData.includes(oldRoom), `Oude forumruimte moet uit voorbeeldposts verdwijnen: ${oldRoom}`);
}
assert.ok(
  /archiv(?:e|ed|edAt|ed:)|older|histor/i.test(communityData),
  "Communitydata moet herkenbare oudere of gearchiveerde onderwerpen bevatten",
);
includesAll(makerData, ["Mix engineer", "Mastering engineer", "Recording engineer"], "Creatieve audiorollen");
includesAll(callData, ['category: "schrijven"', 'category: "productie"', 'category: "zang"', 'category: "mix"', 'category: "live"', 'category: "band"', 'category: "media"'], "Rubriekdekking in oproepen");
includesAll(callData, [
  "Bassist gezocht voor vaste indieband",
  "Drummer gezocht om tijdelijk in te vallen",
  "Toetsenist gezocht voor nieuwe soulformatie",
  'formation: "Vaste band"',
  'formation: "Tijdelijk invallen"',
  'formation: "Projectformatie"',
], "Bandleden en drie samenwerkingsvormen");
assert.ok(
  !/\bbetaald(?:e)?\b|\bonbetaald(?:e)?\b|\b(?:sessie|dag)?vergoeding\b|\bvacature(?:s)?\b|\bopdracht(?:en)?\b|\bdienst(?:en)?\b|\bofferte(?:s)?\b|\btarief|\bmarktplaats\b/i.test(callData),
  "Demo-oproepen mogen geen diensten, opdrachten, betaalconstructies of vacatures aanbieden",
);

includesAll(js, [
  "Van open werk naar gezamenlijke muziek",
  "Drie werken. Drie concrete openingen.",
  "Waarom dit steunbaar kan zijn",
  'data-action="filter-genre"',
  'class="field genre-field"',
  'class="field instrument-filter',
  'class="field formation-filter',
  'class="advanced-filters"',
  "showInstrument",
  "showFormation",
], "Collaboration-first homepage, genre en progressieve filters");

function oklchToken(name) {
  const match = css.match(new RegExp(`--${name}:\\s*oklch\\((\\d+(?:\\.\\d+)?)%\\s+(\\d+(?:\\.\\d+)?)\\s+(\\d+(?:\\.\\d+)?)\\)`));
  assert.ok(match, `Kleurtoken --${name} moet een vaste OKLCH-kleur zijn`);
  return { lightness: Number(match[1]) / 100, chroma: Number(match[2]), hue: Number(match[3]) * Math.PI / 180 };
}

function relativeLuminance({ lightness, chroma, hue }) {
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const lRoot = lightness + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = lightness - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = lightness - 0.0894841775 * a - 1.291485548 * b;
  const l = lRoot ** 3;
  const m = mRoot ** 3;
  const s = sRoot ** 3;
  const red = Math.min(1, Math.max(0, 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s));
  const green = Math.min(1, Math.max(0, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s));
  const blue = Math.min(1, Math.max(0, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(foreground, background) {
  const lighter = Math.max(relativeLuminance(oklchToken(foreground)), relativeLuminance(oklchToken(background)));
  const darker = Math.min(relativeLuminance(oklchToken(foreground)), relativeLuminance(oklchToken(background)));
  return (lighter + 0.05) / (darker + 0.05);
}

for (const [foreground, background] of [
  ["ink", "paper"],
  ["ink-soft", "paper"],
  ["clay", "surface"],
  ["coral", "paper"],
  ["clay-dark", "clay-soft"],
  ["tag-ink", "tag-surface"],
  ["green", "mint"],
  ["amber", "amber-soft"],
  ["red", "red-soft"],
]) {
  assert.ok(contrastRatio(foreground, background) >= 4.5, `${foreground} op ${background} moet minimaal 4.5:1 contrast halen`);
}

includesAll(section(css, "body::before {", "a {"), ["display: none"], "Rustige paginabasis zonder decoratieve kleurvlekken");
assert.ok(!section(css, ".category-link:hover {", ".hotspot-section").includes("background: var(--ink)"), "Rubriekhover mag niet als groot donker vlak concurreren");
assert.ok(!section(css, "\n.filters {", ".optional-label").includes("background: var(--ink)"), "Genreselectie mag niet als los donker vlak concurreren");
const tagStyles = section(css, ".tag-list {", ".status-pill.warning");
includesAll(tagStyles, ["background: var(--tag-surface)", "border-color: var(--tag-line)", ".status-pill.success::before", "background: var(--green)"], "Rustige tags met kleine groene statusindicator");
assert.ok(!tagStyles.includes("background: var(--coral-soft)"), "Profiel- en oproeptags mogen geen roze achtergrond gebruiken");

includesAll(js, [
  'page === "home"',
  'page === "challenges"',
  'page === "community"',
  'page === "oproepen"',
  'page === "oproep"',
  'page === "makers"',
  'page === "maker"',
  'page === "dashboard"',
], "Publieke routes");

includesAll(js, [
  "const featuredChallenge = challenges[0]",
  "function renderChallenges()",
  "function renderChallengeDetail(challengeId)",
  "function renderChallengeProject(challengeId)",
  "Werk komt vóór de match",
  "Wie deed wat?",
  "Makerskaart",
  "Conceptgrens",
  "Volledig fictief.",
], "Challengegedreven kern, detailreis, projectruimte en eerlijke conceptgrens");
includesAll(js, [
  'page === "challenges" && id && subId === "project"',
  "renderChallengeProject(id)",
  'page === "challenges" && id',
  "renderChallengeDetail(id)",
  'href="#/challenges/${escapeHtml(challenge.id)}"',
  'href="#/challenges/finish-together/project"',
], "Challenge-overzicht, detailroutes en projectroute");
includesAll(js, [
  "challengeJourney: {",
  "proposalCreated: false",
  "proposalAccepted: false",
  "sessionCompleted: false",
  "demoConfirmed: false",
  "ownerCreditsConfirmed: false",
  "collaboratorCreditsConfirmed: false",
  "entryId: null",
  'idea: ""',
  'data-action="challenge-proposal"',
  "function openChallengeProposal(entryId)",
  'id="challenge-proposal-form"',
  'form.id === "challenge-proposal-form"',
  "proposalCreated: true",
  "proposalAccepted: false",
  "sessionCompleted: false",
  "demoConfirmed: false",
  "ownerCreditsConfirmed: false",
  "collaboratorCreditsConfirmed: false",
  "entryId: entry.id",
  'window.location.hash = `#/challenges/${entry.challengeId}/project`',
], "Bijdragevoorstel van inzending naar een nog te accepteren fictief voorstel");
includesAll(js, [
  'action: "accept-challenge-match"',
  'action === "accept-challenge-match"',
  "state.challengeJourney.proposalAccepted = true",
  'action: "complete-challenge-session"',
  'action === "complete-challenge-session"',
  "state.challengeJourney.sessionCompleted = true",
  'action: "confirm-challenge-demo"',
  'action === "confirm-challenge-demo"',
  "state.challengeJourney.demoConfirmed = true",
  'action: "confirm-owner-credits"',
  'action === "confirm-owner-credits"',
  "state.challengeJourney.ownerCreditsConfirmed = true",
  'action: "confirm-collaborator-credits"',
  'action === "confirm-collaborator-credits"',
  "state.challengeJourney.collaboratorCreditsConfirmed = true",
  'data-action="${nextStep.action}"',
  'class="credits-checkpoint ${makerTeamConfirmed ? "is-confirmed" : ""}"',
  'class="project-result ${demoConfirmed ? "is-unlocked" : ""}"',
  "Makerskaart gereed",
  "Een afgeronde sessie telt nog niet automatisch als demo.",
  "De demo staat vast; de bevestiging van het makersteam is nog open.",
], "Match, sessie, demo en twee individuele makersbevestigingen blijven afzonderlijke fictieve stappen");
includesAll(js, [
  "Hotspot legt geen auteursrecht, eigendom of officiële verdeling vast.",
  "Informatie bij BumaStemra",
  "https://sena.nl/muziekmakers",
  'rel="noopener noreferrer"',
  "Tonen op Hotspot",
  "Officiële registratie",
], "Officiële rechtenregistratie blijft optionele externe informatie");
includesAll(css, [
  ".challenge-catalog-item",
  ".challenge-detail-hero",
  ".challenge-journey",
  ".challenge-entry-grid",
  ".proposal-context",
  ".project-hero",
  ".project-progress",
  ".project-workspace",
  ".credits-checkpoint",
  ".credits-checkpoint.is-confirmed",
  ".project-result:not(.is-unlocked) .result-art",
], "Challengecatalogus, detailreis, voorstel, projectruimte en makersbevestiging-stijlen");
for (const falseClaim of ["Hotspot by BumaStemra", "De Basis is partner", "in samenwerking met De Basis"]) {
  assert.ok(!`${html}\n${js}`.includes(falseClaim), `De demo mag geen onbewezen partnerclaim bevatten: ${falseClaim}`);
}

includesAll(js, [
  "#/community/topic/",
  "#/community/room/",
  "#/community/recent",
  "function renderCommunityTopic(",
  "function renderClassicCommunityRoom(",
  "function renderClassicCommunityRecent(",
  'page === "community" && id === "topic"',
  'page === "community" && id === "room"',
  'page === "community" && id === "recent"',
], "Permanente communityroutes");

includesAll(js, ["Recent", "Volgend", "Onbeantwoord", "Archief"], "Transparante communityweergaven");
assert.ok(/community(?:View|Sort|Tab)|feed(?:View|Sort|Tab)/.test(js), "De gekozen communityweergave moet in demostate worden bewaard");
assert.ok(/followed(?:Topics|Rooms)|following|isFollowed/.test(js), "De weergave Volgend moet op expliciet gevolgde onderwerpen of ruimtes steunen");

assert.ok(/id=["']community-search["']/.test(js), "Community moet een herkenbaar zoekveld hebben");
assert.ok(/community(?:Query|Search)|searchCommunity/.test(js), "Communityzoekterm moet worden verwerkt");
assert.ok(
  /post\.missing[\s\S]{0,180}post\.role[\s\S]{0,180}post\.firstStep/.test(js),
  "Open-werkzoeken moet ontbrekende bijdrage, rol en eerste stap doorzoeken",
);
assert.ok(
  /archiv(?:e|ed|edAt|ed:)[\s\S]{0,1000}(?:communityQuery|search)|(?:communityQuery|search)[\s\S]{0,1000}archiv(?:e|ed|edAt|ed:)/i.test(js),
  "Zoeken en archiefdata moeten samen vindbaar zijn",
);

assert.ok(
  /aria-label=["']Chronologische reacties["']|chronological|chronologisch/i.test(js),
  "Een topicpagina moet de chronologische reactiereeks expliciet maken",
);
assert.ok(/openCommunityReply|community-reply-form/.test(js), "Vanaf een topic moet een maker kunnen reageren");
assert.ok(
  /new-community-post[\s\S]{0,250}(?:room|communityRoom)|(?:room|communityRoom)[\s\S]{0,250}new-community-post/.test(js),
  "De universele composer moet ruimtecontext kunnen meenemen",
);
includesAll(js, [
  "ik hoor het zelf niet meer",
  "Wat hoor jij, en wat zou je zelf proberen?",
  "ik wil ${work ? work.role.toLocaleLowerCase",
  "ik kwam je profiel tegen. Heb je zin om even kennis te maken?",
], "Menselijke makerstaal in forum en privéberichten");
assert.ok(
  !/(gerichte vraag|concrete samenwerking|praat graag verder|bijdrage begint met een bedoeling)/i.test(`${makerData}\n${callData}\n${communityData}`),
  "Makersteksten mogen niet terugvallen op afstandelijke pitchtaal",
);

includesAll(js, [
  'data-action="new-community-post"',
  'data-action="toggle-useful"',
  'data-action="follow-room"',
  'data-action="open-conversation"',
  'data-action="mute-conversation"',
  'data-action="block-conversation"',
  'data-action="open-report"',
  'data-action="toggle-block"',
  'data-action="close-call"',
], "Kerninteracties");

assert.ok(
  /data-action=["'](?:community-view|community-sort|set-community-view|set-feed-view)["']/.test(js),
  "Communitytabs moeten met een expliciete actie zijn aangesloten",
);
assert.ok(
  /data-action=["'](?:follow-topic|follow-room|toggle-follow)["']/.test(js),
  "Makers moeten een onderwerp of ruimte expliciet kunnen volgen",
);

assert.ok(!js.includes("share-email-viewer"), "Er mag geen aparte actie zijn om het e-mailadres van de kijkende maker te tonen");
assert.ok(!js.includes("share-email-owner"), "Er mag geen aparte actie zijn om het e-mailadres van de oproepeigenaar te tonen");
assert.ok(!js.includes("emailShares"), "De demo mag geen e-mailvrijgavestatus bijhouden");
assert.ok(!`${html}\n${js}`.includes("mailto:"), "De demo mag geen mailto-link tonen");
assert.ok(!`${js}\n${logicSource}`.includes("consent-viewer"), "De normale privéroute mag geen tweede toestemming van de verzender vragen");
assert.ok(!`${js}\n${logicSource}`.includes("consent-owner"), "De normale privéroute mag geen tweede toestemming van de ontvanger vragen");
assert.ok(!`${js}\n${logicSource}`.includes("contactReleased"), "Een directe chat heeft geen aparte contactvrijgavestatus nodig");
assert.ok(!`${js}\n${logicSource}`.includes("giveConsent"), "De toestandskern mag geen dubbele-toestemmingsstap bevatten");
for (const removedContract of ["createInterest", "acceptInterest", "rejectInterest", "open-interest", "accept-interest", "reject-interest"]) {
  assert.ok(!`${js}\n${logicSource}`.includes(removedContract), `De directe DM-route mag oud verzoekcontract '${removedContract}' niet bevatten`);
}

const openConversationSource = section(js, "function openConversation(targetMakerId", "function openCommunityComposer(");
includesAll(openConversationSource, [
  "makerById(targetMakerId)",
  'id="conversation-form"',
  'data-target-maker-id=',
  "Stuur een bericht",
  "Stuur bericht",
], "Directe DM zonder registratie- of verificatiestap");
assert.ok(!/state\.user|verified|register|verification/i.test(openConversationSource), "De berichtcomposer mag geen accountpoort bevatten");

includesAll(js, [
  'directMessageButton(maker, "profile"',
  'directMessageButton(author, "topic"',
  'directMessageButton(owner, "call"',
], "Directe DM vanuit profiel, onderwerp en oproep");

includesAll(js, [
  "function unifiedActivitySection()",
  "function unifiedFeedItem(post)",
  "function classicForumIndex()",
  "function classicTopicTable(posts",
  'class="unified-feed-list"',
  'class="classic-forum-table"',
  'class="classic-topic-table"',
  "Nu actief",
  "Bekijk alles",
  "Open bijdragen",
  "Actieve teams",
  "Resultaten",
], "Gecombineerde werkfeed, procesindex en scanbare onderwerpenlijst");
const communityLandingSource = section(js, "function renderClassicCommunity()", "function renderClassicCommunityRecent()");
includesAll(communityLandingSource, ["communityDiscoveryControls()", "unifiedActivitySection()", "communityCollaborationBridge()", "classicForumIndex()", "classicForumHighlights()", "Deel open werk"], "Alles onder één Open werk-pagina met concrete makeractie");
includesAll(js, [
  "function communityGenres(post)",
  "function communityGenreFilter()",
  'id="community-genre"',
  "state.communityGenre",
  'name="genre" required',
  "Wil ontdekken",
  "Genre-ingang",
  "Huidige sound",
  "Buiten je bubbel",
], "Genres als ontdeklaag in community, challenges, projectruimte, profielen en dashboard");
includesAll(js, [
  "function communityCollaborationBridge()",
  "Van eerste schets naar gedeeld resultaat",
  "Open werk",
  "Bijdrage",
  "Resultaat &amp; makers",
  'href="#/challenges/finish-together"',
  "Je fictieve bijdrage staat klaar in deze demosessie",
], "Zichtbare communitybrug naar samenwerking en sessie-eerlijke feedback");
includesAll(css, [
  ".community-collaboration-bridge",
  ".unified-feed-signal",
  ".session-post-confirmation",
  ".community-discovery-controls",
  ".community-genre-filter",
  ".genre-tag-list",
  ".project-genre-profile",
  ".profile-genre-groups",
  ".genre-discovery-panel",
], "Leesbare communitybrug, werkstatus en sessiebevestiging");
assert.ok(!js.includes("function classicForumNav("), "Feed en forum mogen niet achter zichtbare wisseltabs staan");
for (const legacyCommunityFunction of ["function communityPost(post)", "function forumOverviewSection()", "function forumTopicRow(post)", "function roomTopicSections(posts)", "function renderCommunityRoom(roomId)", "function renderCommunity() {"]) {
  assert.ok(!js.includes(legacyCommunityFunction), `Legacy communitycode moet verwijderd zijn: ${legacyCommunityFunction}`);
}
assert.ok(!js.includes('action === "filter-room"'), "Verweesde legacy filter-room-actie moet verwijderd zijn");
includesAll(js, [
  'id="community-post-missing"',
  'id="community-post-role"',
  'id="community-post-first-step"',
  "Wat heb je concreet nodig?",
  "Pas rol, genre, fase of eerste stap aan",
  'role: "Maker met passende ervaring"',
  'id="composer-default-summary"',
  "Concept hersteld.",
  "communityDraftFromForm",
  'state.communityView = "actief"',
], "Gestructureerde collaboration-first composer");
includesAll(js, [
  'id="community-post-title-error"',
  'id="community-post-body-error"',
  'id="community-post-missing-error"',
  'id="community-post-role-error"',
  'id="community-post-first-step-error"',
  'aria-errormessage="community-post-title-error"',
  'data-autofocus',
], "Veldspecifieke composerfouten en bruikbare dialoogfocus");
includesAll(js, [
  'data-action="undo-challenge-step"',
  'data-action="restart-challenge-journey"',
  "Waarom deze stap?",
  'class="credits-card"',
  'aria-labelledby="credits-card-title"',
], "Omkeerbare projectroute en afzonderlijke Makerskaart");
includesAll(js, [
  'data-action="scroll-to-section"',
  'data-target="challenge-library"',
  'data-target="challenge-entries"',
  'action === "scroll-to-section"',
  'action === "skip-to-main"',
  "event.preventDefault()",
  "target.scrollIntoView",
], "Hashrouter-veilige sectie- en skiplinks");
includesAll(js, [
  'id="topic-useful-${escapeHtml(post.id)}"',
  'id="topic-follow-${escapeHtml(post.id)}"',
  'id="room-follow-${escapeHtml(room.id)}"',
  "selectionStart",
  "document.querySelector(selector)",
], "Stabiel focusherstel na lokale her-render");
includesAll(js, [
  "communitySearchTimer",
  "window.setTimeout(() =>",
  "220",
], "Gedebouncete communityzoekresultaten");
const communityPrioritySource = section(js, "function renderClassicCommunity()", "function renderClassicCommunityRecent()");
assert.ok(
  communityPrioritySource.indexOf("${unifiedActivitySection()}") < communityPrioritySource.indexOf("${communityCollaborationBridge()}"),
  "Actueel werk moet voor de uitlegroute verschijnen",
);
const homeSource = section(js, "function renderHome()", "function challengeCatalogItem(");
assert.ok(
  homeSource.indexOf('href="#/challenges/finish-together">Start de voorbeeldreis') < homeSource.indexOf('href="#/community">Bekijk open werk'),
  "De challenge moet de primaire homepageactie zijn",
);
assert.equal(
  (section(js, "function openCommunityComposer(", "function openCommunityReply(").match(/class="composer-step"/g) || []).length,
  1,
  "De communitycomposer moet één directe schrijfstap tonen en classificatie pas daarna uitklappen",
);
includesAll(css, [
  "--text-meta: 0.875rem",
  "--text-topic: 1.125rem",
  "--text-section: 1.5rem",
  ".topic-row-primary-link::after",
  ".classic-forum-page .community-genre-filter",
], "Forumtypografie, klikbare topicrijen en leesbare filterlabels");
includesAll(css, [
  "@media (forced-colors: active)",
  "outline: 3px solid Highlight",
  ".project-workspace.has-credits-card",
  ".credits-card",
  ".composer-defaults",
  ".challenge-catalog-outcome",
  "overflow: visible",
], "Forced-colors, mobiele route, composer en projectartefacten");
includesAll(js, ["Mijn Hotspot", "function collaborationTimeline()", "Voorbeeld van pilotrapportage", "Werkvragen met open rol", "Makersteam bevestigd"], "Persoonlijke samenwerkingsroute en veilige fictieve pilotmeting");
includesAll(css, [".advanced-filters", ".composer-step", ".pilot-report-panel", ".home-open-work-list", ".challenge-support-grid"], "Collaboration-first filters, composer, dashboard en pitchlayout");
assert.ok(!section(js, "function renderClassicCommunityRoom(", "function renderHome(").includes("forum-room-hero"), "Een forumruimte mag geen grote marketinghero gebruiken");
assert.ok(!section(js, "function renderClassicCommunityRoom(", "function renderHome(").includes("forum-room-index"), "Een forumruimte mag geen dubbele ruimtesidebar gebruiken");

const privateConversationSource = section(js, "function privateConversationPanel()", "function reportSummary()");
includesAll(privateConversationSource, [
  "state.interest?.chatOpen",
  'status !== "open"',
  'id="private-message-form"',
  "state.privateMessages",
  'data-action="mute-conversation"',
  'data-action="block-conversation"',
], "Direct privégesprek en acties voor de ontvanger");
assert.ok(
  /Hotspot[^.]{0,100}(?:nooit automatisch|vult geen)[^.]{0,60}e-mailadres/i.test(privateConversationSource),
  "Het privégesprek moet duidelijk zeggen dat Hotspot geen e-mail invult",
);
includesAll(js, [
  'data-action="open-report"',
  'data-target-type="privégesprek"',
  "Meld dit privégesprek",
], "Meldactie voor een privégesprek");
assert.ok(!privateConversationSource.includes("state.user.email"), "Het privégesprek mag het accountadres niet automatisch tonen");
assert.ok(!privateConversationSource.includes("owner.email"), "Het privégesprek mag het adres van de oproepeigenaar niet automatisch tonen");
assert.ok(!privateConversationSource.includes("containsDirectContactDetails"), "Een maker mag vrijwillig zelf contactinformatie in de privéchat typen");
includesAll(js, [
  "privateMessages:",
  'form.id === "private-message-form"',
], "Lokale privéberichten");
assert.ok(
  /state\.privateMessages\s*(?:=|\.push)/.test(js),
  "Het privéberichtformulier moet een bericht uitsluitend aan lokale demostate toevoegen",
);

const sandbox = { globalThis: {} };
runInNewContext(logicSource, sandbox);
const logic = sandbox.globalThis.HotspotLogic;
assert.ok(logic, "De uitvoerbare toestandskern moet beschikbaar zijn");

const privacyHelpers = section(js, "function containsDirectContactDetails", "function makerById");
const privacySandbox = { globalThis: {} };
runInNewContext(`${privacyHelpers}\nglobalThis.contactGuard = containsDirectContactDetails;\nglobalThis.withClosedCall = withClosedCall;\nglobalThis.closedCallOutcome = closedCallOutcome;`, privacySandbox);
const contactGuard = privacySandbox.globalThis.contactGuard;
assert.equal(contactGuard("Ik werk graag concreet samen aan melodie en arrangement."), false, "Veilige motivatie mag niet geblokkeerd worden");
for (const directContact of [
  "Mail mij op maker@example.nl",
  "Mijn werk staat op https://example.nl/portfolio",
  "Stuur een DM naar @makernaam",
  "Bel me op 06 1234 5678",
  "Voeg me toe op Discord",
  "Kom naar Muziekstraat 12",
]) {
  assert.equal(contactGuard(directContact), true, `Direct contactgegeven moet worden geblokkeerd: ${directContact}`);
}
includesAll(js, ["const publicFields = [", "[title,", "[body,", "[missing,", "[role,", "[firstStep,", "containsDirectContactDetails(value)"], "Alle openbare open-werkvelden gebruiken de contactguard");
assert.ok(js.includes("containsDirectContactDetails(reply)"), "Openbare communityreacties moeten de contactguard uitvoeren");
assert.ok(!/\bprijs(?:en)?\b|\btarief|\bofferte|\bboeking(?:en)?\b/i.test(communityData), "Communitydata mag geen commerciële marktplaatstaal bevatten");

let closedCalls = {};
closedCalls = privacySandbox.globalThis.withClosedCall(closedCalls, "cowriter-pop", "Match bevestigd");
assert.equal(privacySandbox.globalThis.closedCallOutcome(closedCalls, "cowriter-pop"), "Match bevestigd", "Gesloten open werk moet eigen uitkomst bewaren");
assert.equal(privacySandbox.globalThis.closedCallOutcome(closedCalls, "film-score"), "", "Sluiten van één oproep mag een andere oproep niet sluiten");
includesAll(js, ["closedCalls: {}", "form.dataset.callId", "withClosedCall(state.closedCalls"], "Oproepstatus per call-id");

const motivation = "Ik heb relevante ervaring en werk graag concreet samen aan dit project.";
const openConversation = logic.createConversation("marcel", motivation, {
  callId: "cowriter-pop",
  sourceType: "call",
  sourceId: "cowriter-pop",
  sourceLabel: "Oproep: Co-writer gezocht",
});
assert.equal(openConversation.targetMakerId, "marcel", "Een privégesprek moet aan de ontvangende maker gekoppeld zijn");
assert.equal(openConversation.callId, "cowriter-pop", "Een oproep mag als optionele gesprekscontext bewaard blijven");
assert.equal(openConversation.status, "open", "Een geverifieerde eerste DM moet het gesprek direct openen");
assert.equal(openConversation.chatOpen, true, "De chat moet zonder verzoek- of acceptatiestap direct openstaan");

const blockedRoute = logic.blockConversation(openConversation);
assert.equal(blockedRoute.status, "blocked", "Blokkeren moet de privéroute stoppen");
assert.equal(blockedRoute.chatOpen, false, "Blokkeren moet nieuwe privéberichten stoppen");
includesAll(js, [
  'action === "mute-conversation"',
  'action === "block-conversation"',
], "Dempen en blokkeren door de ontvanger");

assert.ok(js.includes('querySelector("#call-results")'), "Filterresultaten moeten dynamisch bijgewerkt worden");
assert.ok(js.includes('event.target.closest("#call-filters")'), "Filterevents moeten aangesloten zijn");
assert.ok(js.includes("const categoryInfo = categoryById(call.category)"), "Rubriekfilter mag de actieve filterwaarde niet overschrijven");
assert.ok(js.includes("main.focus"), "Nieuwe routes moeten toetsenbordfocus naar de hoofdinhoud verplaatsen");
includesAll(js, ["renderInPlace", "motivation-error", "closeMobileMenu"], "Focus, foutmelding en mobiele navigatie");
assert.equal((js.match(/target="_blank"/g) || []).length, 2, "Alleen de twee officiële informatiebronnen mogen extern openen");
assert.ok(!js.includes('href="https://example.com'), "Fictieve voorbeeldlinks mogen niet als externe navigatie verschijnen");
assert.ok(js.includes("dialog.showModal"), "Formulieren moeten in een semantisch modaal venster openen");

console.log("Hotspot demo-validatie geslaagd:");
console.log("- JavaScript-syntaxis geldig");
console.log("- vijf challengeformats met eigen voorbeeldwerk en expliciete grenzen aanwezig");
console.log("- challengeoverzicht, detailpagina's en projectroute zijn aangesloten");
console.log("- bijdragevoorstel, wederzijdse acceptatie, sessie en demo blijven afzonderlijke simulatiestappen");
console.log("- makersbevestiging meet twee individuele bijdragen apart van de creatieve demo-uitkomst");
console.log("- challenge-, proposal-, project- en checkpoint-selectors aanwezig");
console.log("- 7 hoofdrubrieken, 12 voorbeeldmakers en 11 demo-oproepen aanwezig");
console.log("- Bands & formaties bevat vaste band, tijdelijk invallen en projectformatie met eigen filter");
console.log("- film- en gamecomponisten zijn vindbaar via Muziek voor beeld & media");
console.log("- primaire tekst-, accent- en statuskleuren halen minimaal 4.5:1 contrast");
console.log("- decoratieve kleurvlekken en concurrerende donkere filter- en hovervlakken zijn teruggebracht");
console.log("- profiel- en oproeptags zijn neutraal; Open gebruikt alleen een kleine groene statusindicator");
console.log("- kernbediening heeft ook in mobiel landschap minimaal 44px hoge touchdoelen");
console.log("- open werk en genreroutes zijn prominent vanaf home, maker en oproep bereikbaar");
console.log("- centraal open-werkmodel verbindt challenge, werkfeed, oproep, maker en dashboard");
console.log("- vijf procesgerichte ruimtes vervangen overlappende vakgebied-forums");
console.log("- Nu actief, zoeken, samenwerkingsfasen en uitgelicht staan onder één Open werk-pagina");
console.log("- Recent, Onbeantwoord, Volgend en Archief zijn transparante weergaven");
console.log("- communityzoeken omvat actuele en oudere onderwerpen");
console.log("- chronologische threads, volgen, reageren en collaboration-first composer aangesloten");
console.log("- profielen, oproepen, forumberichten en privéberichtstarters gebruiken menselijke makerstaal");
console.log("- nuttig-markering, demo-bijdragen en vervolg naar maker of samenwerking aangesloten");
console.log("- hero en vier relevante makerrollen gebruiken de definitieve fictieve beelden");
console.log("- instrumentfilter is conditioneel en creatieve audiorollen zijn vindbaar");
console.log("- oproepdata bevat geen diensten, opdrachten, betaalconstructies of vacatures");
console.log("- openbare communitybijdragen blokkeren e-mail, telefoon, URL/social handle en herkenbaar direct contact");
console.log("- sluitstatus en uitkomst zijn per oproep geïsoleerd");
console.log("- directe DM heeft antwoorden, negeren, dempen, melden en blokkeren als duidelijke uitkomsten");
console.log("- veiligheidsroute, leeftijdskeuze, registratie en e-mailverificatie zijn uit de demo verwijderd");
console.log("- één compacte berichtcomposer opent direct vanuit profiel, onderwerp en oproep");
console.log("- procesoverzicht toont open bijdragen, actieve teams, resultaten en laatste activiteit");
console.log("- compacte feed toont drie actuele gesprekken en linkt door naar alle activiteit");
console.log("- Open werk toont de route van werkvraag naar voorstel, match, sessie, demo en makersteam");
console.log("- genres verbinden community, challenges, projectruimte, makerprofielen en persoonlijke ontdekking");
console.log("- fasepagina's gebruiken één scanbare werklijst zonder grote hero of dubbele sidebar");
console.log("- header, conceptmelding en footer gebruiken compacte pagina-chrome");
console.log("- lokale Commissioner/Literata-webfonts en warme kleiaccenten vervangen systeemfonts en productblauw");
console.log("- Hotspot toont nooit automatisch e-mail of andere contactinformatie");
console.log("- publieke routes, filters en directe privéroute aangesloten");
console.log("- melden, blokkeren, responsiviteit en toetsenbordbasis aanwezig");
