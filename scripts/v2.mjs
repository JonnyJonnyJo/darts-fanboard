// Darts aktuell – Struktur 2.0 (Dezember 2026)
// Läuft am Ende von build.mjs über alle fertigen HTML-Seiten:
//  - neue Navigation mit 6 Bereichen und Unterpunkten (DE/EN/NL)
//  - Spielernamen automatisch mit dem Spielerprofil verlinken, Flaggen davor
//  - schlanke Startseite (Tippspiel, Woche, 3 News, Bereichs-Kacheln), Rest auf eigene Seiten
//  - Spielerprofile mit Kopfkarte (Avatar, Flagge, Rang, Preisgeld, WM-Status) und A–Z-Übersicht
//  - Titelkarten für News im Instagram-Look
import fs from 'node:fs';
import path from 'node:path';
import { LANG_CODES, INTL, PATHS, BASES, langExt } from './i18n.mjs';
import { badge } from './badge.mjs';
import { BIO } from './evergreen.mjs';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Flaggen (eigene, vereinfachte SVGs) ---------- */
const H3 = (a, b, c) => `<rect width="30" height="20" fill="${b}"/><rect width="30" height="6.67" fill="${a}"/><rect y="13.33" width="30" height="6.67" fill="${c}"/>`;
const V3 = (a, b, c) => `<rect width="30" height="20" fill="${b}"/><rect width="10" height="20" fill="${a}"/><rect x="20" width="10" height="20" fill="${c}"/>`;
const NORDIC = (bg, cr) => `<rect width="30" height="20" fill="${bg}"/><rect x="9" width="4" height="20" fill="${cr}"/><rect y="8" width="30" height="4" fill="${cr}"/>`;
const STAR = (x, y, r, f) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)} `; } return `<polygon points="${p.trim()}" fill="${f}"/>`; };
const UK_CANTON = `<rect width="15" height="10" fill="#012169"/><path d="M0 0L15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M0 0L15 10M15 0L0 10" stroke="#C8102E" stroke-width=".8"/><path d="M7.5 0V10M0 5H15" stroke="#fff" stroke-width="3"/><path d="M7.5 0V10M0 5H15" stroke="#C8102E" stroke-width="1.6"/>`;
export const FLAGS = {
  eng: `<rect width="30" height="20" fill="#fff"/><rect x="12.5" width="5" height="20" fill="#CE1124"/><rect y="7.5" width="30" height="5" fill="#CE1124"/>`,
  sco: `<rect width="30" height="20" fill="#005EB8"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="3.6"/>`,
  wal: `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#00AB39"/><path d="M8 13c2-5 6-7 10-6l3-3 1 3 3 1-3 2c0 4-3 7-7 7l-2-2-3 1z" fill="#D30731"/>`,
  nir: `<rect width="30" height="20" fill="#fff"/><rect x="12.5" width="5" height="20" fill="#CE1124"/><rect y="7.5" width="30" height="5" fill="#CE1124"/>${STAR(15, 10, 3.6, '#fff')}<circle cx="15" cy="10.2" r="1.3" fill="#CE1124"/>`,
  irl: V3('#169B62', '#fff', '#FF883E'), ned: H3('#AE1C28', '#fff', '#21468B'), ger: H3('#000', '#DD0000', '#FFCE00'),
  bel: V3('#000', '#FDDA24', '#EF3340'), fra: V3('#002395', '#fff', '#ED2939'), aut: H3('#ED2939', '#fff', '#ED2939'),
  hun: H3('#CD2A3E', '#fff', '#436F4D'), ltu: H3('#FDB913', '#006A44', '#C1272D'), esp: `<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>`,
  lat: `<rect width="30" height="20" fill="#9E3039"/><rect y="8" width="30" height="4" fill="#fff"/>`,
  pol: `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#DC143C"/>`,
  cze: `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#D7141A"/><path d="M0 0L15 10L0 20Z" fill="#11457E"/>`,
  slo: `${H3('#fff', '#0000FF', '#FF0000')}<path d="M6 4h5v4c0 2-1.2 3.2-2.5 3.8C7.2 11.2 6 10 6 8z" fill="#005CE6" stroke="#E00" stroke-width=".5"/>`,
  swe: NORDIC('#006AA7', '#FECC00'), sui: `<rect width="30" height="20" fill="#DA291C"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>`,
  aus: `<rect width="30" height="20" fill="#012169"/>${UK_CANTON}${STAR(7.5, 15, 2.2, '#fff')}${STAR(23, 5, 1.4, '#fff')}${STAR(20, 10, 1.4, '#fff')}${STAR(26, 9, 1.4, '#fff')}${STAR(23, 16, 1.4, '#fff')}`,
  nzl: `<rect width="30" height="20" fill="#012169"/>${UK_CANTON}${STAR(23, 5, 1.5, '#C8102E')}${STAR(20, 10, 1.5, '#C8102E')}${STAR(26, 9, 1.5, '#C8102E')}${STAR(23, 16, 1.5, '#C8102E')}`,
  can: `<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#D80621"/><rect x="22.5" width="7.5" height="20" fill="#D80621"/><path d="M15 4l1.2 2.4 1.6-.6-.6 3.4 2.2-1.6.4 1.2 1.6-.4-1 2.4.8.6-3.6 2.4.4 1.2H15.4V17h-.8v-2.2H11.6l.4-1.2-3.6-2.4.8-.6-1-2.4 1.6.4.4-1.2 2.2 1.6-.6-3.4 1.6.6z" fill="#D80621"/>`,
  jpn: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>`,
  chn: `<rect width="30" height="20" fill="#DE2910"/>${STAR(6, 5.5, 3, '#FFDE00')}${STAR(11, 2.5, 1, '#FFDE00')}${STAR(12.5, 5, 1, '#FFDE00')}${STAR(12.5, 8, 1, '#FFDE00')}${STAR(11, 10.5, 1, '#FFDE00')}`,
  hkg: `<rect width="30" height="20" fill="#DE2910"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="15" cy="6.6" rx="1.7" ry="3.4" fill="#fff" transform="rotate(${a} 15 10)"/>`).join('')}`,
  ind: `${H3('#FF9933', '#fff', '#138808')}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/>`,
  phi: `<rect width="30" height="10" fill="#0038A8"/><rect y="10" width="30" height="10" fill="#CE1126"/><path d="M0 0L17 10L0 20Z" fill="#fff"/><circle cx="5.5" cy="10" r="2" fill="#FCD116"/>`,
  ken: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="5.6" fill="#000"/><rect y="7" width="30" height="6" fill="#BB0000"/><rect y="14.4" width="30" height="5.6" fill="#006600"/><ellipse cx="15" cy="10" rx="2.6" ry="5" fill="#BB0000" stroke="#000" stroke-width=".6"/>`,
  usa: `<rect width="30" height="20" fill="#fff"/>${[0,2,4,6,8,10,12].map(i => `<rect y="${i * 20 / 13}" width="30" height="${20 / 13}" fill="#B22234"/>`).join('')}<rect width="13" height="${20 * 7 / 13}" fill="#3C3B6E"/>`,
  tur: `<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/>${STAR(17.5, 10, 2.2, '#fff')}`,
  mac: `<rect width="30" height="20" fill="#00785E"/><path d="M10.5 12.5h9M11.5 14h7" stroke="#fff" stroke-width=".8"/><path d="M12 11.6c.6-2.6 1.8-4 3-4.6 1.2.6 2.4 2 3 4.6z" fill="#fff"/>${STAR(15, 4.2, 1.2, '#FBD116')}`,
  arg: `${H3('#74ACDF', '#fff', '#74ACDF')}<circle cx="15" cy="10" r="1.9" fill="#F6B40E"/>`,
  por: `<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="3.6" fill="#FFE900"/><circle cx="12" cy="10" r="2.2" fill="#FF0000"/>`,
  rsa: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.7" fill="#E03C31"/><rect y="13.3" width="30" height="6.7" fill="#001489"/><path d="M0 0L13 10L0 20" fill="none" stroke="#007749" stroke-width="5"/><path d="M0 2.5L10 10L0 17.5Z" fill="#000"/><path d="M0 1.5L11.3 10L0 18.5" fill="none" stroke="#FFB81C" stroke-width="1"/><path d="M13 10H30" stroke="#007749" stroke-width="5"/>`
};
export const CNAME = {
  de: { usa: 'USA', tur: 'Türkei', mac: 'Macau', arg: 'Argentinien', por: 'Portugal', rsa: 'Südafrika', eng: 'England', sco: 'Schottland', wal: 'Wales', nir: 'Nordirland', irl: 'Irland', ned: 'Niederlande', ger: 'Deutschland', bel: 'Belgien', fra: 'Frankreich', aut: 'Österreich', hun: 'Ungarn', ltu: 'Litauen', esp: 'Spanien', lat: 'Lettland', pol: 'Polen', cze: 'Tschechien', slo: 'Slowenien', swe: 'Schweden', sui: 'Schweiz', aus: 'Australien', nzl: 'Neuseeland', can: 'Kanada', jpn: 'Japan', chn: 'China', hkg: 'Hongkong', ind: 'Indien', phi: 'Philippinen', ken: 'Kenia' },
  en: { usa: 'USA', tur: 'Turkey', mac: 'Macau', arg: 'Argentina', por: 'Portugal', rsa: 'South Africa', eng: 'England', sco: 'Scotland', wal: 'Wales', nir: 'Northern Ireland', irl: 'Ireland', ned: 'Netherlands', ger: 'Germany', bel: 'Belgium', fra: 'France', aut: 'Austria', hun: 'Hungary', ltu: 'Lithuania', esp: 'Spain', lat: 'Latvia', pol: 'Poland', cze: 'Czechia', slo: 'Slovenia', swe: 'Sweden', sui: 'Switzerland', aus: 'Australia', nzl: 'New Zealand', can: 'Canada', jpn: 'Japan', chn: 'China', hkg: 'Hong Kong', ind: 'India', phi: 'Philippines', ken: 'Kenya' },
  nl: { usa: 'Verenigde Staten', tur: 'Turkije', mac: 'Macau', arg: 'Argentinië', por: 'Portugal', rsa: 'Zuid-Afrika', eng: 'Engeland', sco: 'Schotland', wal: 'Wales', nir: 'Noord-Ierland', irl: 'Ierland', ned: 'Nederland', ger: 'Duitsland', bel: 'België', fra: 'Frankrijk', aut: 'Oostenrijk', hun: 'Hongarije', ltu: 'Litouwen', esp: 'Spanje', lat: 'Letland', pol: 'Polen', cze: 'Tsjechië', slo: 'Slovenië', swe: 'Zweden', sui: 'Zwitserland', aus: 'Australië', nzl: 'Nieuw-Zeeland', can: 'Canada', jpn: 'Japan', chn: 'China', hkg: 'Hongkong', ind: 'India', phi: 'Filipijnen', ken: 'Kenia' },
  ...Object.fromEntries(Object.entries(langExt('v2')).map(([c, v]) => [c, v.cname]))
};
const CCOL = { eng: ['#CE1124', '#fff'], sco: ['#005EB8', '#fff'], wal: ['#00AB39', '#D30731'], nir: ['#CE1124', '#fff'], irl: ['#169B62', '#FF883E'], ned: ['#AE1C28', '#21468B'], ger: ['#DD0000', '#FFCE00'], bel: ['#EF3340', '#FDDA24'], fra: ['#002395', '#ED2939'], aut: ['#ED2939', '#fff'], swe: ['#006AA7', '#FECC00'], pol: ['#DC143C', '#fff'], aus: ['#012169', '#C8102E'], usa: ['#3C3B6E', '#B22234'], tur: ['#E30A17', '#fff'], mac: ['#00785E', '#fff'], arg: ['#74ACDF', '#fff'], por: ['#006600', '#FF0000'], rsa: ['#007749', '#FFB81C'] };
export const flagSvg = (c, lang = 'de', cls = 'fl') => FLAGS[c] ? `<svg class="${cls}" viewBox="0 0 30 20" role="img" aria-label="${esc(CNAME[lang][c] || c)}"><title>${esc(CNAME[lang][c] || c)}</title>${FLAGS[c]}</svg>` : '';

/* ---------- Texte & Navigation ---------- */
export const L = {
  de: { home: '/', pl: '/spieler/', menu: [
    ['WM 2027', '/darts-wm/', [['Spielplan', '/darts-wm-spielplan/'], ['Ergebnisse', '/darts-wm-ergebnisse/'], ['Turnierbaum', '/darts-wm-turnierbaum/'], ['Auslosung', '/darts-wm-auslosung/'], ['Deutsche bei der WM', '/darts-wm-deutsche-spieler/'], ['Preisgeld', '/darts-wm-preisgeld/'], ['WM 2027: Bilanz', '/darts-wm-2027/'], ['Heute im TV', '/darts-heute-im-tv/'], ['Liveticker', '/liveticker/']]],
    ['Liveticker', '/liveticker/', []],
    ['Tippspiel', '/darts-tippspiel/', [['Tippabgabe', '/darts-tippspiel/tippabgabe/'], ['Oche-Liga', '/darts-tippspiel/'], ['Tipprunden-Forum', '/darts-tippspiel/forum/'], ['Tabelle', '/darts-tippspiel/tabelle/'], ['Tipprunde gründen', '/darts-tippspiel/#gruenden'], ['Teilnahmebedingungen', '/teilnahmebedingungen.html']]],
    ['Spieler', '/spieler/', [['Alle Spieler A–Z', '/spieler/'], ['Weltrangliste', '/pdc-weltrangliste/'], ['Deutsche Spieler', '/spieler/#ger']]],
    ['News', '/news/', [['Aktuelle News', '/news/'], ['Ergebnisse gestern', '/darts-ergebnisse-gestern/'], ['Ergebnisse heute', '/darts-ergebnisse-heute/']]],
    ['Turniere', '/darts-turniere/', [['Turnierkalender', '/darts-turniere/'], ['Premier League 2027', '/premier-league-darts/'], ['Darts in Deutschland', '/darts-in-deutschland/'], ['Darts im TV', '/darts-im-tv/'], ['Darts heute', '/darts-heute/'], ['Weltmeister', '/darts-weltmeister/'], ['Preisgeld', '/darts-preisgeld/'], ['Rekorde', '/darts-rekorde/']]],
    ['Selbst spielen', '/darts-punkte-rechner/', [['Darts-Kurs: 100 Tage zum Profi', '/darts-kurs/'], ['Punkte-Rechner', '/darts-punkte-rechner/'], ['Autoscoring mit dem Handy (Beta)', '/darts-autoscoring/'], ['Checkout-Rechner', '/checkout-rechner/'], ['Darts-Regeln', '/darts-regeln/'], ['Darts-Tipps: besser werden', '/darts-tipps/'], ['Darts-Spiele', '/darts-spiele/'], ['Darts-Begriffe', '/darts-begriffe/'], ['Dartscheibe aufhängen', '/dartscheibe-aufhaengen/']]],
    ['Kaufberatung', '/dart-ausruestung/', [['Auto-Scoring im Vergleich', '/elektronische-dartscheibe/#auto-scoring'], ['Dartscheibe kaufen', '/dartscheibe-kaufen/'], ['Dartpfeile für Anfänger', '/dartpfeile-fuer-anfaenger/'], ['Elektronische Dartscheibe', '/elektronische-dartscheibe/'], ['Beleuchtung & Surround', '/dart-beleuchtung/'], ['Dartmatte', '/dartmatte/'], ['Alle Ratgeber zur Ausrüstung', '/dart-ausruestung/']]],
    ['Über uns', '/ueber-uns/', [['Über uns', '/ueber-uns/'], ['Redaktion', '/redaktion/'], ['Verbesserungsvorschläge', '/forum/']]]
  ], open: 'Menü öffnen', close: 'Menü schließen', allPl: 'Alle Spieler', allPlH: 'Alle <span>Spieler</span>', allPlS: 'Profile mit Weltranglistenplatz, Preisgeld und WM-Weg – sortiert nach Ländern.',
    rank: 'Weltrangliste', prize: 'Preisgeld (2 Jahre)', wmS: 'WM 2027', inWm: 'dabei', notWm: 'nicht dabei', out: 'ausgeschieden', alive: 'noch im Rennen', noRank: 'ohne Platz',
    tiles: 'Alles rund um <span>Darts</span>', tilesS: 'Wähle deinen Bereich.', allNews: 'Alle News',
    tileTxt: ['Spielplan, Ergebnisse, Turnierbaum, Deutsche, TV', 'Oche-Liga: tippen, Tipprunden, Tabelle', 'Profile, Weltrangliste, deutsche Spieler', 'Aktuelles, Ergebnisse von gestern und heute', 'Kalender, Darts heute, alle Weltmeister', 'Punkte-Rechner, Autoscoring, Checkout, Regeln'],
    tour: ['/darts-turniere/', 'Darts-Turniere 2026/27: Kalender & Sieger | Darts aktuell', 'Alle großen PDC-Turniere mit Terminen und die Sieger 2026 – vom Grand Slam bis zur WM.', 'Turnier<span>kalender</span>', 'Alle großen PDC-Turniere der nächsten Monate und wer 2026 die Titel geholt hat.'],
    champ: ['/darts-weltmeister/', 'Darts-Weltmeister: Liste aller PDC-Sieger & WM in Zahlen | Darts aktuell', 'Alle PDC-Weltmeister seit 1994, Rekorde und die WM 2027 in Zahlen.', 'Die <span>Weltmeister</span>', 'Alle PDC-Weltmeister, Rekorde und die WM 2027 in Zahlen.'],
    plIdx: ['/spieler/', 'Darts-Spieler A–Z: Profile, Weltrangliste & WM | Darts aktuell', 'Alle Darts-Profis mit Profil: Weltranglistenplatz, Preisgeld, Herkunft und Weg bei der Darts-WM 2027.'] },
  en: { home: '/en/', pl: '/en/players/', menu: [
    ['Worlds 2027', '/en/world-darts-championship/', [['Schedule', '/en/darts-world-championship-schedule/'], ['Results', '/en/world-darts-championship-results/'], ['Bracket', '/en/world-darts-championship-bracket/'], ['Draw', '/en/world-darts-championship-draw/'], ['Prize money', '/en/world-darts-championship-prize-money/'], ['Live scores', '/en/live-scores/']]],
    ['Live scores', '/en/live-scores/', []],
    ['Predictor', '/en/darts-predictor/', [['Submit picks', '/en/darts-predictor/submit-picks/'], ['Oche League', '/en/darts-predictor/'], ['Leaderboard', '/en/darts-predictor/leaderboard/'], ['Start a league', '/en/darts-predictor/#gruenden']]],
    ['Players', '/en/players/', [['All players A–Z', '/en/players/'], ['Order of Merit', '/en/pdc-order-of-merit/']]],
    ['News', '/en/news/', [['Latest news', '/en/news/']]],
    ['Tournaments', '/en/darts-tournaments/', [['Calendar', '/en/darts-tournaments/'], ['World champions', '/en/world-champions/']]],
    ['Play', '/en/darts-scorer/', [['Darts scorer', '/en/darts-scorer/'], ['Checkout chart', '/en/darts-checkout-chart/'], ['Darts rules', '/en/darts-rules/'], ['Darts tips: get better', '/en/darts-tips/']]],
    ['About us', '/ueber-uns/', [['About us (German)', '/ueber-uns/']]]
  ], open: 'Open menu', close: 'Close menu', allPl: 'All players', allPlH: 'All <span>players</span>', allPlS: 'Profiles with Order of Merit ranking, prize money and World Championship run – sorted by country.',
    rank: 'Order of Merit', prize: 'Prize money (2 yrs)', wmS: 'Worlds 2027', inWm: 'in the field', notWm: 'not in the field', out: 'eliminated', alive: 'still in', noRank: 'unranked',
    tiles: 'Everything <span>darts</span>', tilesS: 'Pick your section.', allNews: 'All news',
    tileTxt: ['Schedule, results, bracket, prize money', 'Oche League: predictions, private leagues, table', 'Profiles and the Order of Merit', 'The latest from the darts world', 'Calendar and all world champions', 'Scorer, checkout chart, rules'],
    tour: ['/en/darts-tournaments/', 'Darts tournaments 2026/27: PDC calendar & winners', 'All major PDC tournaments with dates and the 2026 winners.', 'Tournament <span>calendar</span>', 'All major PDC events in the coming months and who won the titles in 2026.'],
    champ: ['/en/world-champions/', 'PDC world champions: full list of winners since 1994', 'Every PDC world champion since 1994, records and the 2027 Worlds in numbers.', 'World <span>champions</span>', 'Every PDC world champion, records and the 2027 Worlds in numbers.'],
    plIdx: ['/en/players/', 'Darts players A–Z: profiles, Order of Merit & Worlds 2027', 'Every darts pro with a profile: ranking, prize money, country and World Championship run 2027.'] },
  nl: { home: '/nl/', pl: '/nl/spelers/', menu: [
    ['WK 2027', '/nl/wk-darts/', [['Speelschema', '/nl/wk-darts-speelschema/'], ['Uitslagen', '/nl/wk-darts-uitslagen/'], ['Toernooischema', '/nl/wk-darts-toernooischema/'], ['Loting', '/nl/wk-darts-loting/'], ['Prijzengeld', '/nl/wk-darts-prijzengeld/'], ['Live', '/nl/live-uitslagen/']]],
    ['Liveticker', '/nl/live-uitslagen/', []],
    ['WK-poule', '/nl/wk-darts-poule/', [['Voorspellingen invullen', '/nl/wk-darts-poule/voorspellen/'], ['Oche League', '/nl/wk-darts-poule/'], ['Stand', '/nl/wk-darts-poule/stand/'], ['Poule starten', '/nl/wk-darts-poule/#gruenden']]],
    ['Spelers', '/nl/spelers/', [['Alle spelers A–Z', '/nl/spelers/'], ['Wereldranglijst', '/nl/pdc-wereldranglijst/']]],
    ['Nieuws', '/nl/nieuws/', [['Laatste nieuws', '/nl/nieuws/']]],
    ['Toernooien', '/nl/darts-toernooien/', [['Kalender', '/nl/darts-toernooien/'], ['Wereldkampioenen', '/nl/wereldkampioenen/']]],
    ['Zelf spelen', '/nl/darts-scorebord/', [['Scorebord', '/nl/darts-scorebord/'], ['Uitgooitabel', '/nl/darts-uitgooi-tabel/'], ['Dartsregels', '/nl/darts-regels/'], ['Darts tips: beter worden', '/nl/darts-tips/']]],
    ['Over ons', '/ueber-uns/', [['Over ons (Duits)', '/ueber-uns/']]]
  ], open: 'Menu openen', close: 'Menu sluiten', allPl: 'Alle spelers', allPlH: 'Alle <span>spelers</span>', allPlS: 'Profielen met ranking, prijzengeld en WK-route – per land.',
    rank: 'Wereldranglijst', prize: 'Prijzengeld (2 jaar)', wmS: 'WK 2027', inWm: 'doet mee', notWm: 'doet niet mee', out: 'uitgeschakeld', alive: 'nog in de race', noRank: 'geen ranking',
    tiles: 'Alles over <span>darts</span>', tilesS: 'Kies je onderdeel.', allNews: 'Al het nieuws',
    tileTxt: ['Speelschema, uitslagen, toernooischema, prijzengeld', 'Oche League: voorspellen, eigen poules, stand', 'Profielen en de wereldranglijst', 'Het laatste dartsnieuws', 'Kalender en alle wereldkampioenen', 'Scorebord, uitgooitabel, regels'],
    tour: ['/nl/darts-toernooien/', 'Dartstoernooien 2026/27: kalender & winnaars | Darts aktuell', 'Dartskalender 2026/27: alle grote PDC-toernooien met data, van het WK darts en de Premier League tot de World Series, en de winnaars van 2026.', 'Toernooi<span>kalender</span>', 'Alle grote PDC-toernooien van de komende maanden en wie in 2026 won.'],
    champ: ['/nl/wereldkampioenen/', 'PDC-wereldkampioenen darts: alle winnaars | Darts aktuell', 'Alle PDC-wereldkampioenen sinds 1994, records en het WK 2027 in cijfers.', 'De <span>wereldkampioenen</span>', 'Alle PDC-wereldkampioenen, records en het WK 2027 in cijfers.'],
    plIdx: ['/nl/spelers/', 'Dartsspelers A–Z: profielen, ranking & WK | Darts aktuell', 'Alle dartsprofs met profiel: ranking, prijzengeld, land en WK-route 2027.'] },
  ...langExt('v2') // ES/FR: scripts/lang/<code>.mjs → v2
};
const ICONS = ['🏆', '🎯', '👤', '📰', '📅', '🧮'];

export function runV2({ OUT, oom = [], matches = [], countries = {}, playerNames = [], drawNames = [], slugify }) {
  const inDraw = new Set(drawNames);
  const PLANNED = new Set(Object.values(L).flatMap(T => [T.tour[0], T.champ[0], T.plIdx[0]]));
  const exists = rel => { const r = rel.replace(/#.*$/, ''); return PLANNED.has(r) || r === '/' || fs.existsSync(path.join(OUT, r.replace(/^\//, ''), 'index.html')) || (/\.html$/.test(r) && fs.existsSync(path.join(OUT, r.replace(/^\//, '')))); };
  const rankOf = new Map(oom.map(r => [r.player, r]));
  const PL = playerNames.filter(Boolean).map(n => ({ n, slug: slugify(n), c: countries[n] || null })).filter(p => p.slug && fs.existsSync(path.join(OUT, 'spieler', p.slug, 'index.html')));
  const bySlug = new Map(PL.map(p => [p.slug, p]));
  // Namen-Regex: längere Namen zuerst, Wortgrenzen
  const reName = PL.length ? new RegExp(`(?<![\\p{L}\\-])(${PL.map(p => p.n).sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\-])`, 'gu') : null;
  const byName = new Map(PL.map(p => [p.n, p]));
  const now = new Date();
  const wmOf = name => { const ms = matches.filter(m => m.player1 === name || m.player2 === name); if (!ms.length) return null;
    const lost = ms.some(m => m.sets1 != null && m.sets2 != null && (m.player1 === name ? m.sets1 < m.sets2 : m.sets2 < m.sets1)); return { ms, lost }; };

  const navHtml = (C, cur) => {
    const T = L[C];
    const items = T.menu.map(([lab, href, subs], i) => {
      const ok = subs.filter(([, u]) => exists(u));
      const act = cur && (cur === href || ok.some(([, u]) => u.replace(/#.*$/, '') === cur)) ? ' on' : '';
      return `<li class="nv${act}${!subs.length ? ' nv-live' : ''}"><a class="nv-a${!subs.length ? ' navlive' : ''}" href="${href}">${lab}</a>${ok.length > 1 ? `<button type="button" class="nv-x" aria-expanded="false" aria-label="${esc(lab)}"></button><ul class="nv-s">${ok.some(([, u]) => u === href) ? '' : `<li class="nv-ov"><a href="${href}">${lab}</a></li>`}${ok.map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ul>` : ''}</li>`;
    }).join('');
    return `<ul class="links nv-l" id="menu">${items}</ul>`;
  };
  const navJs = `<script>(function(){var m=document.getElementById('menu');if(!m)return;m.addEventListener('click',function(e){var x=e.target.closest('.nv-x');if(!x&&window.innerWidth<1200){var na=e.target.closest('.nv-a');if(na&&na.parentNode.querySelector('.nv-x')){e.preventDefault();x=na.parentNode.querySelector('.nv-x')}}if(x){var li=x.parentNode,o=!li.classList.contains('open');[].forEach.call(m.querySelectorAll('.nv.open'),function(n){if(n!==li){n.classList.remove('open');n.querySelector('.nv-x').setAttribute('aria-expanded','false')}});li.classList.toggle('open',o);x.setAttribute('aria-expanded',o);return}if(e.target.closest('a')){document.body.classList.remove('menu-open');var b=document.querySelector('.burger');if(b){b.setAttribute('aria-expanded','false')}}});document.addEventListener('click',function(e){if(!e.target.closest('#menu'))[].forEach.call(m.querySelectorAll('.nv.open'),function(n){n.classList.remove('open')})})})()</script>`;

  // Text-Knoten verlinken (nicht in a, script, style, h1, title, button, select, textarea, svg, code)
  const SKIP = new Set(['a', 'script', 'style', 'h1', 'title', 'button', 'select', 'textarea', 'svg', 'code', 'option', 'nav', 'label']);
  const linkify = (html, C, selfSlug) => {
    if (!reName) return html;
    const base = L[C].pl; let depth = 0; const stack = [];
    return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
      if (tag) {
        const t = tag.match(/^<\/?([a-zA-Z0-9]+)/); if (!t) return tag; const name = t[1].toLowerCase();
        if (tag.startsWith('</')) { if (SKIP.has(name) && stack.length && stack[stack.length - 1] === name) { stack.pop(); depth--; } }
        else if (SKIP.has(name) && !tag.endsWith('/>')) { stack.push(name); depth++; }
        return tag;
      }
      if (depth > 0 || !text.trim()) return text;
      return text.replace(reName, n => { const p = byName.get(n); if (!p || p.slug === selfSlug) return n; return `<a class="pl" href="${base}${p.slug}/">${n}</a>`; });
    });
  };
  // Flaggen vor Spieler-Links
  const flagify = (html, C) => {
    const base = L[C].pl.replace(/\//g, '\\/');
    return html.replace(new RegExp(`<a([^>]*?)href="${base}([a-z0-9-]+)\\/"([^>]*)>(?!<svg)`, 'g'), (m, a, slug, b) => { const p = bySlug.get(slug); return p && p.c ? `${m}${flagSvg(p.c, C)}` : m; })
      .replace(/ ?<span class="flag" title="[^"]*">(DE|GER|DU)<\/span>/g, '');
  };
  // Titelkarte für News (Instagram-Look): Spieler aus dem Titel, sonst Thema
  const card = (title, tag, C) => {
    const hit = reName ? [...String(title).matchAll(reName)].map(x => byName.get(x[1])).filter(Boolean) : [];
    const p = hit[0];
    if (p) { const ini = p.n.split(/\s+/).map(w => w[0]).filter(c => /\p{Lu}/u.test(c)).slice(0, 2).join(''); const col = CCOL[p.c] || ['#1f6d45', '#f3c63f'];
      return `<div class="tci" aria-hidden="true" style="--c1:${col[0]};--c2:${col[1]}"><span class="tci-tag">${esc(tag || 'News')}</span><span class="tci-av">${esc(ini)}</span><b class="tci-n">${esc(p.n.split(' ').slice(-1)[0])}</b>${p.c ? flagSvg(p.c, C, 'tci-f') : ''}${hit[1] && hit[1] !== p ? `<span class="tci-vs">vs ${esc(hit[1].n.split(' ').slice(-1)[0])}</span>` : ''}</div>`; }
    return `<div class="tci tci-t" aria-hidden="true"><b class="tci-n">${esc(String(tag || 'Darts').replace(/\s*\d{4}\/\d{2}$/, ''))}</b><svg class="tci-b" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="32" r="8" fill="currentColor"/></svg></div>`;
  };
  const cardify = (html, C) => html.replace(/<article class="(ncard|lead)([^"]*)"([^>]*)>([\s\S]*?)<(h[1-3])>([\s\S]*?)<\/\5>/g, (m, cls, rest, attrs, pre, h, inner) => {
    if (/tci/.test(pre)) return m; const title = inner.replace(/<[^>]+>/g, ''); const tag = (pre.match(/class="tag[^"]*">([^<]+)</) || [])[1] || '';
    return `<article class="${cls}${rest} has-tci"${attrs}>${card(title, tag, C)}${pre}<${h}>${inner}</${h}>`;
  });

  // Seite aus der Startseite ableiten (für Kalender & Weltmeister)
  const derive = (homeHtml, C, [url, title, desc, h1, lead], secIds) => {
    const head = homeHtml.slice(0, homeHtml.indexOf('</nav>') + 6).replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(desc)}"`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://dartsaktuell.com${url}">`)
      .replace(/<link rel="alternate" hreflang[^>]*>\n?/g, '').replace(/property="og:url" content="[^"]*"/, `property="og:url" content="https://dartsaktuell.com${url}"`)
      .replace(/property="og:title" content="[^"]*"/, `property="og:title" content="${esc(title)}"`).replace(' data-theme="dark"', '').replace('<body class="home">', '<body>');
    const secs = secIds.map(id => (homeHtml.match(new RegExp(`<section[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?<\\/div><\\/section>`)) || [''])[0]).join('\n');
    const tail = homeHtml.slice(homeHtml.indexOf('<footer'));
    return `${head}\n<section class="hero band"><div class="wrap"><div class="newshead"><p class="crumb"><a href="${L[C].home}">Darts aktuell</a> › ${h1.replace(/<[^>]+>/g, '')}</p><h1>${h1}</h1><p>${lead}</p></div></div></section>\n${secs}\n${tail}`;
  };

  // Spieler-Übersicht A–Z, nach Ländern
  const plIndex = (homeHtml, C) => {
    const T = L[C], groups = new Map();
    for (const p of PL) { const k = p.c || 'zz'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); }
    const order = ['ger', ...[...groups.keys()].filter(k => k !== 'ger' && k !== 'zz').sort((a, b) => (CNAME[C][a] || a).localeCompare(CNAME[C][b] || b)), 'zz'].filter(k => groups.has(k));
    const body = `<section class="band"><div class="wrap"><p class="pl-jump">${order.map(k => `<a href="#${k}">${k === 'zz' ? '–' : flagSvg(k, C) + ' ' + esc(CNAME[C][k])}</a>`).join('')}</p>${order.map(k => `<h2 id="${k}" class="pl-ch">${k === 'zz' ? (({ de: 'Weitere', en: 'Others', nl: 'Overige' })[C] || T.others) : flagSvg(k, C) + ' ' + esc(CNAME[C][k])}</h2><ul class="pl-grid">${groups.get(k).sort((a, b) => ((rankOf.get(a.n) || {}).rank || 999) - ((rankOf.get(b.n) || {}).rank || 999) || a.n.localeCompare(b.n)).map(p => { const r = rankOf.get(p.n); return `<li><a href="${T.pl}${p.slug}/"><span class="pg-r">${r ? '#' + r.rank : '–'}</span>${p.c ? flagSvg(p.c, C) : ''}<b>${esc(p.n)}</b></a></li>`; }).join('')}</ul>`).join('')}</div></section>`;
    return derive(homeHtml, C, [T.plIdx[0], T.plIdx[1], T.plIdx[2], T.allPlH, T.allPlS], []).replace('</div></div></section>\n\n', '</div></div></section>\n' + body + '\n');
  };

  // Kopfkarte im Spielerprofil
  const plCard = (C, slug) => {
    const p = bySlug.get(slug); if (!p) return ''; const T = L[C], r = rankOf.get(p.n), w = wmOf(p.n);
    const ini = p.n.split(/\s+/).map(x => x[0]).filter(c => /\p{Lu}/u.test(c)).slice(0, 2).join(''); const col = CCOL[p.c] || ['#1f6d45', '#f3c63f'];
    const mv = r && r.prev_rank ? r.prev_rank - r.rank : 0;
    const money = r && r.prize_k != null ? '£' + Math.round(Number(r.prize_k) * 1000).toLocaleString(T.moneyLoc || (C === 'en' ? 'en-GB' : 'de-DE')) : '–';
    return `<div class="plc" style="--c1:${col[0]};--c2:${col[1]}"><div class="plc-av plc-badge">${badge({ n: p.n, id: 'pg-' + slug, flag: FLAGS[p.c] || '', rk: r ? r.rank : null, nick: (BIO[slug] || {}).nick, label: p.n })}</div><div class="plc-d"><b class="plc-n">${p.c ? esc(CNAME[C][p.c]) : esc(p.n)}</b><dl class="plc-s"><div><dt>${T.rank}</dt><dd>${r ? '#' + r.rank : T.noRank}${mv ? ` <small class="${mv > 0 ? 'up' : 'down'}">${mv > 0 ? '▲' : '▼'}${Math.abs(mv)}</small>` : ''}</dd></div><div><dt>${T.prize}</dt><dd>${money}</dd></div><div><dt>${T.wmS}</dt><dd>${w ? (w.lost ? T.out : T.alive) : inDraw.has(p.n) ? T.inWm : T.notWm}</dd></div></dl></div></div>`;
  };

  const RE_LANG = new RegExp(`<html lang="(${LANG_CODES.join('|')})`);
  const RE_ANCH = id => new RegExp(`href="(\\/(?:(?:${INTL.join('|')})\\/)?)#${id}"`, 'g');
  const files = [];
  const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!['data', 'img', 'fonts'].includes(f.name)) walk(p); } else if (f.name.endsWith('.html') && f.name !== 'admin.html') files.push(p); } };
  walk(OUT);
  const homes = {};
  for (const fp of files) {
    let h = fs.readFileSync(fp, 'utf8');
    const C = (h.match(RE_LANG) || [, 'de'])[1];
    const rel = '/' + path.relative(OUT, fp).replace(/index\.html$/, '').split(path.sep).join('/');
    const T = L[C];
    // Navigation
    h = h.replace(/<div class="links" id="menu"[^>]*>[\s\S]*?<\/div>(\s*<div class="langsw">)/, (m, s) => navHtml(C, rel) + s)
      .replace(/<div class="links" id="menu"[^>]*>[\s\S]*?<\/div>(\n<\/div><\/nav>)/, (m, s) => navHtml(C, rel) + s);
    if (h.includes('nv-l') && !h.includes('data-nvjs')) h = h.replace('</nav>', '</nav>' + navJs.replace('<script>', '<script data-nvjs>'));
    // alte Anker auf neue Seiten
    h = h.replace(RE_ANCH('turniere'), (m, b) => `href="${BASES.tour[b.slice(1, -1) || 'de']}"`)
      .replace(RE_ANCH('geschichte'), (m, b) => `href="${BASES.champ[b.slice(1, -1) || 'de']}"`);
    const isHome = rel === T.home;
    const plSlug = rel.startsWith(T.pl) && rel !== T.pl ? rel.slice(T.pl.length).replace(/\/$/, '') : null;
    if (isHome) homes[C] = { fp, h };
    // Inhalt verlinken (zwischen Navigation und Footer)
    const a = h.indexOf('</nav>'), b = h.lastIndexOf('<footer');
    if (a > 0 && b > a) h = h.slice(0, a) + flagify(cardify(linkify(h.slice(a, b), C, plSlug), C), C) + h.slice(b);
    if (plSlug) h = h.replace('<section class="band"><div class="wrap pl-page">', `<section class="band"><div class="wrap pl-page">${plCard(C, plSlug)}`);
    if (!isHome) fs.writeFileSync(fp, h);
    else homes[C].h2 = h;
  }
  // Startseiten: abgeleitete Seiten aus dem vollen Stand, dann verschlanken
  for (const [C, { fp, h, h2 }] of Object.entries(homes)) {
    const T = L[C];
    const outP = u => path.join(OUT, u.replace(/^\//, ''), 'index.html');
    const mk = (u, html) => { fs.mkdirSync(path.dirname(outP(u)), { recursive: true }); fs.writeFileSync(outP(u), html); };
    // DE: /darts-turniere/ und /darts-weltmeister/ sind eigene Seiten (scripts/evergreen.mjs, 22.12.2026)
    if (h2.includes('id="turniere"') && C !== 'de') mk(T.tour[0], derive(h2, C, T.tour, ['turniere']));
    if (h2.includes('id="wm"') && C !== 'de') mk(T.champ[0], derive(h2, C, T.champ, ['wm']));
    mk(T.plIdx[0], plIndex(h2, C));
    // WM-Übersicht (Ziel des Menüpunkts „WM 2027“)
    { const [lab, hubU, subs] = T.menu[0];
      if (!fs.existsSync(outP(hubU))) {
        const HT = { de: ['Darts-WM 2027: Spielplan, Turnierbaum, Auslosung & alle Spiele | Darts aktuell', 'Alles zur Darts-WM 2027 im Ally Pally: Spielplan mit Anwurfzeiten, Turnierbaum, Auslosung, Deutsche, Preisgeld und alle 64 Erstrundenspiele.', 'Darts-WM <span>2027</span>', '11. Dezember 2026 bis 3. Januar 2027 im Alexandra Palace, London. Wähle deinen Bereich.', 'Alle Spiele der 1. Runde'],
          en: ['World Darts Championship 2027: schedule, results & bracket', 'Everything on the 2027 World Darts Championship at Ally Pally: schedule with start times, bracket, draw, prize money and all 64 first-round matches.', 'World Championship <span>2027</span>', '11 December 2026 to 3 January 2027 at Alexandra Palace, London. Pick your section.', 'Every first-round match'],
          nl: ['WK darts 2027: speelschema, uitslagen & loting | Darts aktuell', 'Alles over het WK darts 2027 in Ally Pally: speelschema met aanvangstijden, toernooischema, loting, prijzengeld en alle 64 eersterondewedstrijden.', 'WK darts <span>2027</span>', '11 december 2026 tot 3 januari 2027 in Alexandra Palace, Londen. Kies je onderdeel.', 'Alle wedstrijden van de eerste ronde'] }[C] || T.hub;
        // Kurzbeschreibungen der Kacheln (23.12.2026: Kacheln wirkten mit nur Titel leer)
        const TD = { '/darts-wm-spielplan/': 'Alle Spiele mit Anwurfzeiten, Tag für Tag', '/darts-wm-ergebnisse/': 'Alle Resultate nach Runden, wer raus ist', '/darts-wm-turnierbaum/': 'Der Weg bis zum Finale auf einen Blick', '/darts-wm-auslosung/': 'Alle Paarungen der 1. Runde', '/darts-wm-deutsche-spieler/': 'Gegner, Termine und Ergebnisse der Deutschen', '/darts-wm-preisgeld/': 'Bis zu 1 Mio. £ für den Weltmeister', '/darts-wm-2027/': 'Stand, Bestwerte und Bilanz der WM', '/darts-heute-im-tv/': 'Sender, Stream und Uhrzeiten von heute', '/liveticker/': 'Laufende Spiele mit Sätzen und Legs',
          '/en/darts-world-championship-schedule/': 'Every match with start times', '/en/world-darts-championship-results/': 'All scores by round, who is out', '/en/world-darts-championship-bracket/': 'The road to the final at a glance', '/en/world-darts-championship-draw/': 'All first-round pairings', '/en/world-darts-championship-prize-money/': 'Up to £1 million for the champion', '/en/live-scores/': 'Live sets and legs',
          '/nl/wk-darts-speelschema/': 'Alle wedstrijden met aanvangstijden', '/nl/wk-darts-uitslagen/': 'Alle uitslagen per ronde, wie is eruit', '/nl/wk-darts-toernooischema/': 'De weg naar de finale in één oogopslag', '/nl/wk-darts-loting/': 'Alle duels van de eerste ronde', '/nl/wk-darts-prijzengeld/': 'Tot £1 miljoen voor de wereldkampioen', '/nl/live-uitslagen/': 'Sets en legs live', ...Object.assign({}, ...Object.values(langExt('v2')).map(v => v.td || {})) };
        const tl = subs.filter(([, u]) => exists(u)).map(([l, u]) => `<a class="tile" href="${u}"><b>${l}</b>${TD[u] ? `<span>${TD[u]}</span>` : ''}<i aria-hidden="true">→</i></a>`).join('');
        const dir = path.join(OUT, hubU.replace(/^\//, ''));
        const games = fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'index.html'))).map(d => { const x = fs.readFileSync(path.join(dir, d.name, 'index.html'), 'utf8').match(/<h1>([\s\S]*?)<\/h1>/); return [hubU + d.name + '/', x ? x[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : d.name]; }).sort((a, b) => a[1].localeCompare(b[1])) : [];
        const body = `<section class="band"><div class="wrap"><div class="tiles areas">${tl}</div>${games.length ? `<h2 style="margin-top:34px">${HT[4]}</h2><ul class="wm-hub-l">${games.map(([u, t]) => `<li><a href="${u}">${esc(t.replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))}</a></li>`).join('')}</ul>` : ''}</div></section>`;
        // Strukturierte Daten für die WM-Übersicht: Turnier als SportsEvent + Brotkrumen (22.12.2026)
        const hubName = { de: 'Darts-WM 2027', en: 'World Darts Championship 2027', nl: 'WK darts 2027' }[C] || T.hubName;
        const hubLd = [{ '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', alternateName: hubName, sport: 'Darts', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: 'https://dartsaktuell.com' + hubU },
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Darts aktuell', item: 'https://dartsaktuell.com' + L[C].home }, { '@type': 'ListItem', position: 2, name: hubName, item: 'https://dartsaktuell.com' + hubU }] }];
        mk(hubU, derive(h2, C, [hubU, HT[0], HT[1], HT[2], HT[3]], []).replace('</div></div></section>\n\n', '</div></div></section>\n' + body + '\n').replace('</head>', `<script type="application/ld+json">${JSON.stringify(hubLd)}</script>\n</head>`));
      } }
    let s = h2.replace('<article class="lead has-tci" id="newsLead"', '<article class="lead has-tci" id="newsLead" data-ssr="1"');
    const cut = id => { s = s.replace(new RegExp(`<section[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?<\\/div><\\/section>\\n?`), ''); };
    ['rangliste', 'turniere', 'spielplan', 'tools', 'wm', 'tipprunden'].forEach(cut);
    // Der Spielplan-Abschnitt ist weg: Knopf „Spielplan“ im WM-Kasten auf die Spielplan-Seite statt ins Leere (#spielplan)
    s = s.replace(/href="#spielplan"/g, `href="${C === 'de' ? '/darts-wm-spielplan/' : PATHS[C]['/darts-wm-spielplan/']}"`);
    // News: Aufmacher + 2 Karten
    s = s.replace(/(<div class="newslist"[^>]*>)((?:\s*<article[\s\S]*?<\/article>)*)\s*(<\/div>)/, (m, o, inner, c) => { const cards = inner.match(/<article[\s\S]*?<\/article>/g) || []; return o + cards.slice(0, 2).join('') + c; });
    // Kacheln ohne den Liveticker-Punkt (keine Unterseiten), sonst verrutschen Titel, Symbol und Beschreibung um eins
    const tiles = `<section class="band hmx" id="bereiche"><div class="wrap"><div class="hm-head"><div><h2>${T.tiles}</h2><p>${T.tilesS}</p></div></div><div class="tiles areas">${T.menu.filter(m => m[2].length).slice(0, 6).map(([lab, href], i) => `<a class="tile" href="${href}"><em aria-hidden="true">${ICONS[i]}</em><b>${lab}</b><span>${T.tileTxt[i]}</span><i aria-hidden="true">→</i></a>`).join('')}</div></div></section>\n`;
    s = s.replace(/(<section[^>]*\bid="news"[^>]*>[\s\S]*?<\/div><\/section>\n?)/, `$1${tiles}`);
    fs.writeFileSync(fp, s);
  }
  // Sitemap ergänzen
  const sm = path.join(OUT, 'sitemap.xml');
  if (fs.existsSync(sm)) { let x = fs.readFileSync(sm, 'utf8'); const add = Object.values(L).flatMap(T => [T.tour[0], T.champ[0], T.plIdx[0], T.menu[0][1]]).filter(u => !x.includes(`dartsaktuell.com${u}<`)).map(u => `<url><loc>https://dartsaktuell.com${u}</loc><changefreq>daily</changefreq><priority>0.7</priority></url>`).join('\n'); if (add) fs.writeFileSync(sm, x.replace('</urlset>', add + '\n</urlset>')); }
  console.log(`Struktur 2.0: ${files.length} Seiten, ${PL.length} Spieler verlinkt`);
}
