// SEO-Runde 6 (nur Deutsch, 31.12.2026): Turnierseiten für die Saison 2027 – die Majors, die nach der WM als Nächstes
// gesucht werden und ab 2027 im deutschen Free-TV laufen (World Masters + UK Open bei SPORT1, World Matchplay bei ProSiebenSat.1/Joyn).
//  - /world-masters-darts/    World Masters 2027 (27.–31. Januar, Milton Keynes)
//  - /uk-open-darts/          UK Open 2027 (5.–7. März, Minehead)
//  - /world-matchplay-darts/  World Matchplay 2027 (17.–25. Juli, Blackpool)
// Jede Seite: Termin, Ort, TV, Teilnehmer/Qualifikation, Modus, Preisgeld, alle Sieger, FAQ, SportsEvent-Schema.
// Sieger 2027 kommen automatisch aus der Tabelle `winners` (Claude-Update), sobald dort eine Zeile mit season 2027 steht.
// Fakten mit Quellen (Stand 31.12.2026): PDC-Kalender 2027 (dartsnews.com, 25.9.2026), Wikipedia (Turnierseiten und Ausgaben 2026:
// Format, Preisgeld, Finals), SPORT1 und ran.de (TV-Rechte ab 2027, 19.2.2026).

const STAND = '31. Dezember 2026';
const tbl = (head, rows, cls = '') => `<table class="stack rg-t${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${String(head[i]).replace(/<[^>]+>/g, '')}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const a = (u, t) => `<a href="${u}" rel="noopener" target="_blank">${t}</a>`;
const fmtD = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
const fmtDm = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', timeZone: 'Europe/Berlin' });
const fmtWd = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', timeZone: 'Europe/Berlin' });
const gbp = n => '£' + Number(n).toLocaleString('de-DE');
const strip = s => String(s).replace(/<[^>]+>/g, '');

const SRC = {
  cal: ['https://dartsnews.com/pdc/pdc-calendar-2027-unveiled-brand-new-major-unveiled-as-european-tour-also-takes-event-to-france-for-first-time', 'PDC-Kalender 2027 (dartsnews.com)'],
  s1: ['https://www.sport1.de/news/darts-sport/2026/02/darts-sport1-baut-darts-prasenz-im-free-tv-weiter-aus', 'SPORT1, 19.2.2026'],
  ran: ['https://ran.joyn.de/sports/darts/darts-wm/darts-wm-live-im-free-tv-und-stream-prosiebensat1-erwirbt-uebertragungsrechte-fuer-die-weltmeisterschaften-ab2027-90915', 'ran.de, 19.2.2026'],
  wmaW: ['https://en.wikipedia.org/wiki/PDC_World_Masters', 'Wikipedia: PDC World Masters'],
  wma26: ['https://en.wikipedia.org/wiki/2026_PDC_World_Masters', 'Wikipedia: World Masters 2026'],
  ukoW: ['https://en.wikipedia.org/wiki/UK_Open', 'Wikipedia: UK Open'],
  uko26: ['https://en.wikipedia.org/wiki/2026_UK_Open', 'Wikipedia: UK Open 2026'],
  wmpW: ['https://en.wikipedia.org/wiki/World_Matchplay_(darts)', 'Wikipedia: World Matchplay'],
  wmp26: ['https://en.wikipedia.org/wiki/2026_World_Matchplay', 'Wikipedia: World Matchplay 2026']
};
const srcs = (...k) => k.map(x => a(SRC[x][0], SRC[x][1])).join(', ');

/* ---------- Turniere ---------- */
// finals: [Jahr, Sieger, Ergebnis, Finalgegner]
const T = [
  {
    url: '/world-masters-darts/', key: /World Masters/, name: 'World Masters', crumb: 'World Masters', acc: 'die World Masters', dat: 'bei den World Masters', pl: true,
    start: '2027-01-27', end: '2027-01-31', city: 'Milton Keynes', country: 'GB', venue: 'Arena MK',
    tv: 'SPORT1', tvTxt: 'Neu ab 2027: Die World Masters laufen im <b>Free-TV bei SPORT1</b>, dazu wie bisher komplett bei <b>DAZN</b>. SPORT1 hat die Turniere über eine Unterlizenz von DAZN für fünf Jahre erworben.',
    tvSrc: 's1', unit: 'Sätze', field: '32 Spieler', mode: 'Sätze (jeder Satz Best of 3 Legs)',
    prize: { total: 500000, win: 100000, rows: [['Sieger', 1, 100000], ['Finalist', 1, 50000], ['Halbfinale', 2, 30000], ['Viertelfinale', 4, 17500], ['2. Runde', 8, 10000], ['1. Runde', 16, 5000]], note: 'Dazu kleinere Prämien für die Spieler, die in der Vorrunde ausscheiden.' },
    title: 'World Masters Darts 2027: Termin, TV bei SPORT1, Spieler & Sieger | Darts aktuell',
    desc: 'World Masters 2027 vom 27. bis 31. Januar in Milton Keynes: wer spielt (Top 24 + 8 Qualifikanten), Satz-Modus, erstmals im Free-TV bei SPORT1, Preisgeld 500.000 Pfund und alle Sieger seit 2013.',
    h1: 'World Masters <span>2027</span>', lead: 'Das erste Major nach der WM: Termin, TV, wer dabei ist, der besondere Satz-Modus und alle Sieger.',
    intro: s => `<p>Die <b>World Masters</b> (offiziell Winmau World Masters) sind das erste große PDC-Turnier nach der WM. ${s}Gespielt wird im Satz-Modus mit kurzen Sätzen über nur drei Legs – das macht das Turnier unberechenbar: 2025 und 2026 ging das Finale jeweils über die volle Distanz bis 6:5.</p>`,
    qual: `<p>Im Hauptturnier stehen <b>32 Spieler</b>: die <b>Top 24 der PDC-Weltrangliste nach der WM</b> und <b>acht Qualifikanten</b>. Die acht Plätze werden in einer Vorrunde am Tag vor dem Hauptturnier vergeben, in der die übrigen Tour-Card-Spieler und Spieler aus den Nachwuchs- und Partner-Touren antreten. Die Top 16 sind gesetzt und werden den übrigen 16 Spielern zugelost. So lief es 2025 und 2026; dass sich das Format für 2027 ändert, ist nicht bekannt.</p>`,
    showTop24: true,
    format: [['Vorrunde', 'Best of 5 Sätze (3 zum Sieg)'], ['1. Runde', 'Best of 5 Sätze (3 zum Sieg)'], ['2. Runde', 'Best of 7 Sätze (4 zum Sieg)'], ['Viertelfinale', 'Best of 7 Sätze (4 zum Sieg)'], ['Halbfinale', 'Best of 9 Sätze (5 zum Sieg)'], ['Finale', 'Best of 11 Sätze (6 zum Sieg)']],
    formatNote: 'Jeder Satz geht über Best of 3 Legs à 501 Punkte mit Double-Out – also zwei gewonnene Legs pro Satz.',
    history: `<p>Das Turnier startete 2013 als „The Masters“ in Edinburgh mit den 16 besten Spielern der Welt; Phil Taylor gewann das erste Finale 10:1 gegen Adrian Lewis. Seit 2015 wird in Milton Keynes gespielt, 2021 wuchs das Feld auf 24 Spieler. Zur Ausgabe 2025 benannte die PDC das Turnier in <b>World Masters</b> um – nach dem Vorbild des traditionsreichen Turniers des früheren Verbands BDO –, erweiterte das Feld auf 32 Spieler, führte die Vorrunde ein und stellte von Legs auf Sätze um. Bis 2024 wurde das Finale über Legs gespielt (meist Best of 21), seit 2025 über Sätze.</p>`,
    finals: [[2026, 'Luke Littler', '6:5', 'Luke Humphries'], [2025, 'Luke Humphries', '6:5', 'Jonny Clayton'], [2024, 'Stephen Bunting', '11:7', 'Michael van Gerwen'], [2023, 'Chris Dobey', '11:7', 'Rob Cross'],
      [2022, 'Joe Cullen', '11:9', 'Dave Chisnall'], [2021, 'Jonny Clayton', '11:8', 'Mervyn King'], [2020, 'Peter Wright', '11:10', 'Michael Smith'], [2019, 'Michael van Gerwen', '11:5', 'James Wade'],
      [2018, 'Michael van Gerwen', '11:9', 'Raymond van Barneveld'], [2017, 'Michael van Gerwen', '11:7', 'Gary Anderson'], [2016, 'Michael van Gerwen', '11:6', 'Dave Chisnall'], [2015, 'Michael van Gerwen', '11:6', 'Raymond van Barneveld'],
      [2014, 'James Wade', '11:10', 'Mervyn King'], [2013, 'Phil Taylor', '10:1', 'Adrian Lewis']],
    finalsNote: 'Bis 2024 Legs, seit 2025 Sätze. Bis 2020 hieß das Turnier „The Masters“, gespielt 2013 und 2014 in Edinburgh, seit 2015 in Milton Keynes.',
    defending: 'Luke Littler gewann 2026 sein erstes World-Masters-Finale mit 6:5 gegen den Vorjahressieger Luke Humphries. Humphries gelang im selben Turnier ein Neun-Darter.',
    src: ['cal', 'wmaW', 'wma26', 's1'],
    faqX: [['Wer spielt bei den World Masters 2027?', 'Die Top 24 der PDC-Weltrangliste nach der WM 2027 sind direkt dabei, dazu acht Qualifikanten aus einer Vorrunde am Tag vor dem Hauptturnier – zusammen 32 Spieler.'],
      ['Warum werden bei den World Masters nur drei Legs pro Satz gespielt?', 'Das ist der traditionelle Modus der World Masters, den die PDC 2025 mit der Umbenennung übernommen hat. Bei der WM gehen Sätze dagegen über Best of 5 Legs.']]
  },
  {
    url: '/uk-open-darts/', key: /UK Open/, name: 'UK Open', crumb: 'UK Open', acc: 'die UK Open', dat: 'bei den UK Open', pl: true,
    start: '2027-03-05', end: '2027-03-07', city: 'Minehead', country: 'GB', venue: 'Butlin’s Resort',
    tv: 'SPORT1', tvTxt: 'Die UK Open laufen ab 2027 im <b>Free-TV bei SPORT1</b> und komplett bei <b>DAZN</b>. SPORT1 hat die Turniere über eine Unterlizenz von DAZN für fünf Jahre erworben.',
    tvSrc: 's1', unit: 'Legs', field: 'rund 160 Spieler', mode: 'Legs, offene Auslosung jeder Runde',
    prize: { total: 750000, win: 120000, rows: [['Sieger', 1, 120000], ['Finalist', 1, 60000], ['Halbfinale', 2, 35000], ['Viertelfinale', 4, 20000], ['Letzte 16 (6. Runde)', 8, 12500], ['Letzte 32 (5. Runde)', 16, 7500], ['Letzte 64 (4. Runde)', 32, 3000], ['Letzte 96 (3. Runde)', 32, 2000], ['Letzte 128 (2. Runde)', 32, 1250]], note: 'Wer in der 1. Runde verliert, bekommt kein Preisgeld.' },
    title: 'UK Open Darts 2027: Termin, TV, Modus & alle Sieger | Darts aktuell',
    desc: 'UK Open 2027 vom 5. bis 7. März in Minehead: das „FA Cup of Darts“ mit Amateuren und offener Auslosung jeder Runde, TV bei SPORT1 und DAZN, 750.000 Pfund Preisgeld und alle Sieger seit 2003.',
    h1: 'UK Open <span>2027</span>', lead: 'Das „FA Cup of Darts“: Profis und Amateure, jede Runde neu ausgelost. Termin, TV, Modus und alle Sieger.',
    intro: s => `<p>Die <b>UK Open</b> heißen auch das „FA Cup of Darts“: Neben den Profis spielen Amateure mit, und jede Runde wird neu ausgelost – auch der Weltranglistenerste kann früh auf einen Topspieler treffen. ${s}An drei Tagen wird an bis zu acht Boards parallel gespielt, erst ab dem Viertelfinale steht nur noch eine Bühne im Mittelpunkt.</p>`,
    qual: `<p>2026 standen <b>157 Spieler</b> im Feld: 126 Tour-Card-Spieler, 15 der besten Spieler der Challenge Tour und der Development Tour und 16 Amateure aus den Qualifikationsturnieren in britischen Darts-Clubs. Gesetzt ist niemand, aber die Besten steigen später ein: Plätze 97 bis 128 der Weltrangliste ab der 1. Runde (mit allen Qualifikanten), Plätze 65 bis 96 ab der 2. Runde, 33 bis 64 ab der 3. Runde und die Top 32 erst ab der 4. Runde. Jede Runde wird offen ausgelost.</p>`,
    format: [['1. bis 3. Runde', 'Best of 11 Legs (6 zum Sieg)'], ['4. Runde bis Viertelfinale', 'Best of 19 Legs (10 zum Sieg)'], ['Halbfinale und Finale', 'Best of 21 Legs (11 zum Sieg)']],
    formatNote: 'Gespielt wird über Legs à 501 Punkte mit Double-Out, ohne Sätze. Modus und Zahlen: Ausgabe 2026.',
    history: `<p>Die PDC trägt die UK Open seit 2003 aus. Bis 2013 war Bolton der Austragungsort, seit 2014 ist es das Butlin’s Resort im Badeort Minehead in Südwestengland; nur 2021 wurde in Milton Keynes gespielt. Mehrere Außenseiter haben hier ihren ersten großen Titel geholt, etwa Andrew Gilding 2023 und Danny Noppert 2022.</p>`,
    finals: [[2026, 'Luke Littler', '11:7', 'James Wade'], [2025, 'Luke Littler', '11:2', 'James Wade'], [2024, 'Dimitri Van den Bergh', '11:10', 'Luke Humphries'], [2023, 'Andrew Gilding', '11:10', 'Michael van Gerwen'],
      [2022, 'Danny Noppert', '11:10', 'Michael Smith'], [2021, 'James Wade', '11:5', 'Luke Humphries'], [2020, 'Michael van Gerwen', '11:9', 'Gerwyn Price'], [2019, 'Nathan Aspinall', '11:5', 'Rob Cross'],
      [2018, 'Gary Anderson', '11:7', 'Corey Cadby'], [2017, 'Peter Wright', '11:6', 'Gerwyn Price'], [2016, 'Michael van Gerwen', '11:4', 'Peter Wright'], [2015, 'Michael van Gerwen', '11:5', 'Peter Wright'],
      [2014, 'Adrian Lewis', '11:1', 'Terry Jenkins'], [2013, 'Phil Taylor', '11:4', 'Andy Hamilton'], [2012, 'Robert Thornton', '11:5', 'Phil Taylor'], [2011, 'James Wade', '11:8', 'Wes Newton'],
      [2010, 'Phil Taylor', '11:5', 'Gary Anderson'], [2009, 'Phil Taylor', '11:6', 'Colin Osborne'], [2008, 'James Wade', '11:7', 'Gary Mawson'], [2007, 'Raymond van Barneveld', '16:8', 'Vincent van der Voort'],
      [2006, 'Raymond van Barneveld', '13:7', 'Barrie Bates'], [2005, 'Phil Taylor', '13:7', 'Mark Walsh'], [2004, 'Roland Scholten', '11:6', 'John Part'], [2003, 'Phil Taylor', '18:8', 'Shayne Burgess']],
    finalsNote: 'Ergebnisse in Legs. Austragungsort: Bolton (2003–2013), Minehead (seit 2014, außer 2021 in Milton Keynes).',
    defending: 'Luke Littler gewann 2025 und 2026, beide Male im Finale gegen James Wade (11:2 und 11:7). Er ist nach Raymond van Barneveld, Phil Taylor und Michael van Gerwen der vierte Spieler, der seinen Titel verteidigt hat. 2026 warf Danny Noppert einen Neun-Darter.',
    src: ['cal', 'ukoW', 'uko26', 's1'],
    faqX: [['Warum heißen die UK Open „FA Cup of Darts“?', 'Weil wie im englischen Fußball-Pokal Profis und Amateure im selben Wettbewerb spielen und jede Runde offen ausgelost wird – ohne gesetzte Spieler.'],
      ['Können Amateure bei den UK Open mitspielen?', 'Ja. 16 Plätze gehen an Amateure, die sich über Qualifikationsturniere in britischen Darts-Clubs durchsetzen (Stand 2026).']]
  },
  {
    url: '/world-matchplay-darts/', key: /Matchplay/, name: 'World Matchplay', crumb: 'World Matchplay', acc: 'das World Matchplay', dat: 'beim World Matchplay', pl: false,
    start: '2027-07-17', end: '2027-07-25', city: 'Blackpool', country: 'GB', venue: 'Winter Gardens',
    tv: 'ProSiebenSat.1/Joyn', tvTxt: 'Neu ab 2027: Das World Matchplay läuft im <b>Free-TV bei ProSiebenSat.1 und im Stream bei Joyn</b>, dazu komplett bei <b>DAZN</b>. Auf welchem Sender der Gruppe die Spiele laufen, steht noch nicht fest.',
    tvSrc: 'ran', unit: 'Legs', field: '32 Spieler', mode: 'Legs, zwei Legs Vorsprung nötig',
    prize: { total: 1000000, win: 225000, rows: [['Sieger', 1, 225000], ['Finalist', 1, 125000], ['Halbfinale', 2, 65000], ['Viertelfinale', 4, 35000], ['2. Runde', 8, 22500], ['1. Runde', 16, 12500]], note: 'Der Sieger bekommt außerdem die Phil Taylor Trophy.' },
    title: 'World Matchplay Darts 2027: Termin, TV, Modus & alle Sieger | Darts aktuell',
    desc: 'World Matchplay 2027 vom 17. bis 25. Juli in den Winter Gardens Blackpool: wer sich qualifiziert, Modus über Legs, erstmals im Free-TV bei ProSiebenSat.1/Joyn, 1 Million Pfund Preisgeld und alle Sieger seit 1994.',
    h1: 'World Matchplay <span>2027</span>', lead: 'Neun Tage Blackpool, nur Legs, zwei Legs Vorsprung: Termin, TV, Qualifikation und alle Sieger des Traditionsturniers.',
    intro: s => `<p>Das <b>World Matchplay</b> gibt es seit 1994, so lange wie die PDC-WM. Mit 1 Million Pfund Preisgeld gehört es nach WM und Premier League zu den höchstdotierten Turnieren des Jahres. ${s}Gespielt wird nur über Legs, und jedes Spiel muss mit zwei Legs Vorsprung gewonnen werden – das Finale geht über bis zu 35 Legs.</p>`,
    qual: `<p>Im Feld stehen <b>32 Spieler</b>: die <b>Top 16 der PDC-Weltrangliste</b> (gesetzt) und die <b>besten 16 der Pro-Tour-Rangliste</b> (nur Ergebnisse der letzten zwölf Monate), die nicht schon über die Weltrangliste dabei sind. Das Feld steht nach dem letzten Players-Championship-Turnier vor dem Matchplay fest – 2026 war das der 7. Juli. In der 1. Runde trifft jeder Gesetzte auf einen Spieler aus der Pro-Tour-Rangliste.</p>`,
    format: [['1. Runde', 'Best of 19 Legs (Sudden Death bei 12:12)'], ['2. Runde', 'Best of 21 Legs (Sudden Death bei 13:13)'], ['Viertelfinale', 'Best of 31 Legs (Sudden Death bei 18:18)'], ['Halbfinale', 'Best of 33 Legs (Sudden Death bei 19:19)'], ['Finale', 'Best of 35 Legs (Sudden Death bei 20:20)']],
    formatNote: 'Jedes Spiel muss mit zwei Legs Vorsprung gewonnen werden. Gelingt das bis zum angegebenen Stand nicht, entscheidet ein einziges Sudden-Death-Leg. Modus der Ausgabe 2026.',
    history: `<p>Seit 1994 wird das World Matchplay in den <b>Winter Gardens in Blackpool</b> gespielt; nur 2020 wich die PDC wegen der Corona-Pandemie nach Milton Keynes aus. Rekordsieger ist Phil Taylor, nach dem auch der Siegerpokal benannt ist. Am letzten Turniertag findet seit einigen Jahren zusätzlich das Women’s World Matchplay statt, 2027 am 25. Juli.</p>`,
    finals: [[2026, 'Luke Littler', '18:9', 'Gerwyn Price'], [2025, 'Luke Littler', '18:13', 'James Wade'], [2024, 'Luke Humphries', '18:15', 'Michael van Gerwen'], [2023, 'Nathan Aspinall', '18:6', 'Jonny Clayton'],
      [2022, 'Michael van Gerwen', '18:14', 'Gerwyn Price'], [2021, 'Peter Wright', '18:9', 'Dimitri Van den Bergh'], [2020, 'Dimitri Van den Bergh', '18:10', 'Gary Anderson'], [2019, 'Rob Cross', '18:13', 'Michael Smith'],
      [2018, 'Gary Anderson', '21:19', 'Mensur Suljović'], [2017, 'Phil Taylor', '18:8', 'Peter Wright'], [2016, 'Michael van Gerwen', '18:10', 'Phil Taylor'], [2015, 'Michael van Gerwen', '18:12', 'James Wade'],
      [2014, 'Phil Taylor', '18:9', 'Michael van Gerwen'], [2013, 'Phil Taylor', '18:13', 'Adrian Lewis'], [2012, 'Phil Taylor', '18:15', 'James Wade'], [2011, 'Phil Taylor', '18:8', 'James Wade'],
      [2010, 'Phil Taylor', '18:12', 'Raymond van Barneveld'], [2009, 'Phil Taylor', '18:4', 'Terry Jenkins'], [2008, 'Phil Taylor', '18:9', 'James Wade'], [2007, 'James Wade', '18:7', 'Terry Jenkins'],
      [2006, 'Phil Taylor', '18:11', 'James Wade'], [2005, 'Colin Lloyd', '18:12', 'John Part'], [2004, 'Phil Taylor', '18:8', 'Mark Dudbridge'], [2003, 'Phil Taylor', '18:12', 'Wayne Mardle'],
      [2002, 'Phil Taylor', '18:16', 'John Part'], [2001, 'Phil Taylor', '18:10', 'Richie Burnett'], [2000, 'Phil Taylor', '18:12', 'Alan Warriner'], [1999, 'Rod Harrington', '19:17', 'Peter Manley'],
      [1998, 'Rod Harrington', '19:17', 'Ronnie Baxter'], [1997, 'Phil Taylor', '16:11', 'Alan Warriner'], [1996, 'Peter Evison', '16:14', 'Dennis Priestley'], [1995, 'Phil Taylor', '16:11', 'Dennis Priestley'],
      [1994, 'Larry Butler', '16:12', 'Dennis Priestley']],
    finalsNote: 'Ergebnisse in Legs. Austragungsort: Winter Gardens, Blackpool (2020: Milton Keynes).',
    defending: 'Luke Littler gewann 2025 (18:13 gegen James Wade) und 2026 (18:9 gegen Gerwyn Price). 2026 warf er im Turnier einen Neun-Darter, den elften in der Geschichte des Matchplay.',
    src: ['cal', 'wmpW', 'wmp26', 'ran'],
    faqX: [['Wer qualifiziert sich für das World Matchplay?', 'Die Top 16 der PDC-Weltrangliste und die 16 besten Spieler der Pro-Tour-Rangliste der letzten zwölf Monate, die nicht schon über die Weltrangliste qualifiziert sind.'],
      ['Wer hat das World Matchplay am häufigsten gewonnen?', 'Phil Taylor mit 16 Titeln zwischen 1995 und 2017. Der Siegerpokal heißt deshalb Phil Taylor Trophy.']]
  }];

export function runde6Pages(c) {
  const { data, oom, oomMeta, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, plSlugs } = c;
  const pl = n => plSlugs.has(slugify(n)) ? `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n);
  const today = new Date().toISOString().slice(0, 10);
  const art = (url, h) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: h, inLanguage: 'de', author: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + '/redaktion/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + url, dateModified: '2026-12-31' });
  const made = [];
  for (const t of T) {
    // Sieger 2027 aus `winners` (Format wie „6:5 gegen Luke Humphries“)
    const w27 = today >= t.start ? (data.winners || []).find(w => w.season === 2027 && t.key.test(w.tournament || '')) : null; // erst ab Turnierstart
    const m27 = w27 && String(w27.final || '').match(/^(\d+:\d+) gegen (.+)$/);
    const finals = [...(w27 ? [[2027, w27.winner, m27 ? m27[1] : '', m27 ? m27[2] : '']] : []), ...t.finals];
    const cnt = {}; finals.forEach(f => { cnt[f[1]] = (cnt[f[1]] || 0) + 1; });
    const rank = Object.entries(cnt).filter(([, k]) => k > 1).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
    const years = n => finals.filter(f => f[1] === n).map(f => f[0]).sort().join(', ');
    const span = t.start.slice(5, 7) === t.end.slice(5, 7) ? `${+t.start.slice(8)}. bis ${fmtD(t.end)}` : `${fmtDm(t.start)} bis ${fmtD(t.end)}`;
    const days = Math.round((Date.parse(t.start) - Date.parse(today)) / 864e5);
    const state = today > t.end ? 'done' : today >= t.start ? 'live' : 'soon';
    const when = `Das Turnier läuft vom <b>${span}</b> (${fmtWd(t.start)} bis ${fmtWd(t.end)}) in ${esc(t.city)} (${esc(t.venue)}).`;
    let status = '';
    if (state === 'live') status = `<p><b>Das Turnier läuft gerade.</b> Ergebnisse und Spiele des Tages: <a href="/darts-heute/">Darts heute</a> und <a href="/darts-ergebnisse-heute/">Ergebnisse heute</a>.</p>`;
    else if (state === 'done' && w27) status = `<p><b>${esc(w27.winner)} gewinnt ${esc(t.acc)} 2027</b>${m27 ? ` mit ${esc(m27[1])} im Finale gegen ${pl(m27[2])}` : ''}.</p>`;
    else if (state === 'done') status = `<p>Das Turnier ist gespielt. Den Sieger tragen wir hier ein, sobald das Ergebnis in unserer Datenbank steht – bis dahin: <a href="/darts-ergebnisse-gestern/">Ergebnisse von gestern</a>.</p>`;
    else if (days <= 60) status = `<p>Noch <b>${days} ${days === 1 ? 'Tag' : 'Tage'}</b> bis zum Start.</p>`;
    // World Masters: Top 24 erst nach der WM sinnvoll (die Rangliste ändert sich durch das WM-Preisgeld stark)
    let top24 = '';
    if (t.showTop24) {
      const asOf = oomMeta && oomMeta.as_of ? String(oomMeta.as_of).slice(0, 10) : '';
      if (asOf >= '2027-01-04' && oom.length >= 24) top24 = `<h3>Die Top 24 der Weltrangliste</h3><p>Stand ${fmtD(asOf)}: Diese Spieler sind direkt im Hauptfeld, die Top 16 sind gesetzt.</p>${tbl(['Platz', 'Spieler'], oom.slice(0, 24).map(r => [r.rank <= 16 ? `<b>${r.rank}</b>` : String(r.rank), pl(r.player)]))}`;
      else top24 = `<p>Welche 24 Spieler direkt dabei sind, entscheidet die Weltrangliste <b>nach dem WM-Finale am 3. Januar 2027</b>: Dann fällt das Preisgeld der WM 2025 heraus und das der WM 2027 kommt hinzu, die Plätze verschieben sich deutlich. Die aktuelle Rangliste: <a href="/pdc-weltrangliste/">PDC-Weltrangliste</a>.</p>`;
    }
    const facts = [['Termin', span], ['Ort', `${t.city}, ${t.venue}`], ['TV & Stream', `DAZN, ${t.tv} (Free-TV)`], ['Feld', t.field], ['Modus', t.mode], ['Preisgeld', `${gbp(t.prize.total)}, Sieger ${gbp(t.prize.win)}`], ['Titelverteidiger', w27 && state === 'done' ? `${w27.winner} (Sieger 2027)` : finals[0][1]]];
    const sum = t.prize.rows.reduce((s, r) => s + r[1] * r[2], 0);
    const body = `<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a>, Stand: ${STAND}. Quellen: ${srcs(...t.src)}</p>
<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#termin">Termin</a><a href="#spieler">Spieler</a><a href="#modus">Modus</a><a href="#tv">TV</a><a href="#preisgeld">Preisgeld</a><a href="#sieger">Sieger</a><a href="#faq">FAQ</a></div>
<div class="mt-result r5-quick"><h2 id="termin">Wann ${t.pl ? 'sind' : 'ist'} ${esc(t.acc)} 2027?</h2><p>${when}</p>${status}<dl class="mt-facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
${t.intro('')}
<h2 id="spieler">Wer spielt mit?</h2>${t.qual}${top24}
<h3>Titelverteidiger</h3><p>${esc(t.defending)}</p>
<h2 id="modus">Modus</h2>${tbl(['Runde', 'Distanz'], t.format.map(r => [`<b>${esc(r[0])}</b>`, esc(r[1])]))}<p>${esc(t.formatNote)} Alle Begriffe erklärt: <a href="/darts-regeln/">Darts-Regeln</a>, <a href="/darts-begriffe/">Darts-Begriffe</a>.</p>
<h2 id="tv">Wo ${t.pl ? 'laufen' : 'läuft'} ${esc(t.acc)} im TV?</h2><p>${t.tvTxt} Welche Sessions das Free-TV zeigt, geben die Sender kurz vorher bekannt. Alle Sender und Turniere 2027: <a href="/darts-im-tv/">Darts im TV</a>, tagesaktuell unter <a href="/darts-heute-im-tv/">Darts heute im TV</a>.</p>
<h2 id="preisgeld">Preisgeld</h2><p>Insgesamt <b>${gbp(t.prize.total)}</b>, der Sieger bekommt <b>${gbp(t.prize.win)}</b> (Beträge der Ausgabe 2026; ein neues Preisgeld für 2027 tragen wir ein, sobald die PDC es veröffentlicht).</p>
${tbl(['Erreicht', 'Spieler', 'Preisgeld je Spieler'], t.prize.rows.map(r => [`<b>${esc(r[0])}</b>`, String(r[1]), gbp(r[2])]))}<p class="note">${esc(t.prize.note)}${sum < t.prize.total ? ` Die Tabelle summiert sich auf ${gbp(sum)}, der Rest geht an die Vorrunden.` : ''} Preisgeld aller Turniere: <a href="/darts-preisgeld/">Darts-Preisgeld</a>.</p>
<h2 id="geschichte">Geschichte</h2>${t.history}
<h2 id="sieger">Alle Sieger</h2>${tbl(['Jahr', 'Sieger', 'Finale', 'Finalgegner'], finals.map(f => [`<b>${f[0]}</b>`, pl(f[1]), esc(f[2]), pl(f[3])]))}<p class="note">${esc(t.finalsNote)}</p>
${rank.length ? `<p><b>Mehrfachsieger:</b> ${rank.map(([n, k]) => `${pl(n)} ${k}-mal (${years(n)})`).join('; ')}.</p>` : ''}
<p class="co-near"><a href="/darts-turniere/">Turnierkalender 2027</a><a href="/premier-league-darts/">Premier League 2027</a><a href="/darts-im-tv/">Darts im TV</a><a href="/pdc-weltrangliste/">Weltrangliste</a><a href="/darts-weltmeister/">Alle Weltmeister</a></p>`;
    const top = rank[0];
    const faq = [[`Wann ${t.pl ? 'sind' : 'ist'} ${t.acc} 2027?`, `Vom ${span} in ${t.city} (${t.venue}).`],
      [`Wo kann man ${t.acc} 2027 im TV sehen?`, `In Deutschland komplett bei DAZN, dazu im Free-TV bei ${t.tv} (Rechte ab 2027).`],
      [`Wie viel Preisgeld gibt es ${t.dat}?`, `Insgesamt ${gbp(t.prize.total)}, der Sieger bekommt ${gbp(t.prize.win)} (Stand der Ausgabe 2026).`],
      [`Wer hat ${t.acc} zuletzt gewonnen?`, `${finals[0][1]}${finals[0][2] ? ` mit ${finals[0][2]} im Finale gegen ${finals[0][3]}` : ''} (${finals[0][0]}).`],
      ...(top && !t.faqX.some(q => /häufigsten/.test(q[0])) ? [[`Wer ist Rekordsieger ${t.dat}?`, `${top[0]} mit ${top[1]} Titeln (${years(top[0])}).`]] : []),
      ...t.faqX];
    const evLd = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${t.name} 2027`, sport: 'Darts', startDate: t.start, endDate: t.end, eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: t.venue, address: { '@type': 'PostalAddress', addressLocality: t.city, addressCountry: t.country } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + t.url };
    const trail = [['Darts aktuell', '/'], ['Darts-Turniere', '/darts-turniere/'], [t.crumb, t.url]];
    const html = page({ title: t.title, desc: t.desc, url: t.url, type: 'article', ld: [crumbs(trail), art(t.url, t.title.split(' | ')[0]), faqLd(faq), evLd] },
      intro(t.h1, t.lead, crumbNav([['Startseite', '/'], ['Darts-Turniere', '/darts-turniere/'], [t.crumb, t.url]]), [t.url, t.title.split(' | ')[0] + ' 🎯'])
      + `<section class="band"><div class="wrap prose rg">${body}<h2 id="faq">Häufige Fragen</h2><div class="faq">${faq.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div></div></section><section class="band"><div class="wrap">${tippPromo}</div></section>`, []);
    write(t.url.slice(1) + 'index.html', html);
    pages.push({ url: t.url, pri: '0.8', freq: 'weekly' });
    made.push(t.name);
  }
  return made;
}

// Links für andere Seiten (Turnierkalender, TV, Preisgeld)
export const R6_LINKS = Object.fromEntries(T.map(t => [t.name, t.url]));
