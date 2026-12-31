// SEO-Runde 4 (nur Deutsch, 22.12.2026): Seiten für die Zeit nach der WM und die nächsten Suchspitzen.
//  - /darts-wm-2027/        Jahresarchiv der WM 2027 (Weltmeister, Finale, Weg des Siegers, Rekorde, Deutsche) – füllt sich
//                           automatisch aus `matches`; noindex bis das Finale gespielt ist
//  - /premier-league-darts/ Premier League Darts 2027: Spielplan aller 17 Abende, Berlin, neues Format mit 10 Spielern, TV
//  - /darts-im-tv/          Wer zeigt 2027 welches Turnier in Deutschland (DAZN, SPORT1, ProSiebenSat.1/Joyn)
//  - /darts-in-deutschland/ European Tour in Deutschland, World Cup Frankfurt, EM Dortmund, Premier League Berlin + Tickets
//  - /darts-preisgeld/      Preisgeld aller großen Turniere und was Profis laut Weltrangliste verdienen (live aus order_of_merit)
//  - /darts-rekorde/        Rekorde (Averages, 180er, Neun-Darter, Titel) + WM-2027-Bestwerte aus den Spielstatistiken
//  - wmNachher(): nach dem Finale schalten die WM-Seiten (gleiche Adressen) auf „Ergebnis & Weltmeister“ um und zeigen auf die WM 2028
//  - Weiterleitungen für 24 gelöschte News-Adressen (canonical + meta refresh, nicht in der Sitemap)
// Fakten mit Quellen (Stand 22.12.2026): PDC-Kalender 2027 (über dartsnews.com, 25.9.2026), Sky Sports (Premier-League-Format, 9.12.2026),
// SPORT1 und ran.de (TV-Rechte, 19.2.2026), pdc-europe.tv (Termine, Hallen, Tickets in Deutschland), Wikipedia (Rekorde, Premier-League-Sieger).
import fs from 'node:fs';
import path from 'node:path';

const STAND = '22. Dezember 2026';
const tbl = (head, rows, cls = '', stack = true) => `<table class="${stack ? 'stack ' : ''}rg-t${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${String(head[i]).replace(/<[^>]+>/g, '')}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const byline = (src, stand = STAND) => `<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a>, Stand: ${stand}${src ? `. Quellen: ${src}` : ''}</p>`;
const a = (u, t) => `<a href="${u}" rel="noopener" target="_blank">${t}</a>`;
const fmtD = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
const fmtDs = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'Europe/Berlin' });
const gbp = n => '£' + Number(n).toLocaleString('de-DE');
const num = (x, d = 2) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- Quellen ---------- */
const SRC = {
  cal: ['https://dartsnews.com/pdc/pdc-calendar-2027-unveiled-brand-new-major-unveiled-as-european-tour-also-takes-event-to-france-for-first-time', 'PDC-Kalender 2027 (dartsnews.com, 25.9.2026)'],
  plVen: ['https://www.flashscore.co.uk/news/darts-premier-league-premier-league-darts-schedule-confirmed-with-glasgow-opener-and-o2-finale/KvQ1tCif/', 'Spielorte (Flashscore)'],
  plFmt: ['https://www.skysports.com/darts/news/13621876/premier-league-darts-increased-to-10-players-with-new-format-revealed', 'Sky Sports, 9.12.2026'],
  plPts: ['https://www.flashscore.com/news/darts-premier-league-pdc-unveils-new-premier-league-format-as-competition-returns-to-10-players/06eRJcG6/', 'Flashscore'],
  plWiki: ['https://en.wikipedia.org/wiki/Premier_League_Darts', 'Wikipedia: Premier League Darts'],
  pdce: ['https://pdc-europe.tv/turniere', 'PDC Europe: Turniere'],
  pdceT: ['https://pdc-europe.tv/tickets', 'PDC Europe: Tickets'],
  s1: ['https://www.sport1.de/news/darts-sport/2026/02/darts-sport1-baut-darts-prasenz-im-free-tv-weiter-aus', 'SPORT1, 19.2.2026'],
  ran: ['https://ran.joyn.de/sports/darts/darts-wm/darts-wm-live-im-free-tv-und-stream-prosiebensat1-erwirbt-uebertragungsrechte-fuer-die-weltmeisterschaften-ab2027-90915', 'ran.de, 19.2.2026'],
  dazn: ['https://dartsnews.com/pdc/dazn-extends-pdc-rights-through-2032-historic-tv-debut-for-players-championships-challenge-and-development-tour', 'dartsnews.com, 19.2.2026'],
  prize: ['https://pdpa.co.uk/news/biggest-prize-money-in-history-announced-by-the-pdc/', 'PDPA/PDC, 31.3.2025'],
  em: ['https://dartsnews.com/pdc/pdc-announces-major-expansion-european-championship-to-48-players-and-new-tournament-with-ps750000-prize-fund', 'dartsnews.com, 25.9.2026'],
  eo: ['https://www.pdc.tv/news/2026/october/14/160-player-field-confirmed-for-inaugural-european-open-at-salzburgarena/', 'PDC, 14.10.2026'],
  avg: ['https://en.wikipedia.org/wiki/High_dart_average', 'Wikipedia: High dart average'],
  wmWiki: ['https://en.wikipedia.org/wiki/PDC_World_Darts_Championship', 'Wikipedia: PDC World Darts Championship'],
  gwr: ['https://www.guinnessworldrecords.com/world-records/443656-highest-match-average-in-a-premier-league-darts-match', 'Guinness World Records'],
  ndf: ['https://en.wikipedia.org/wiki/Nine-dart_finish', 'Wikipedia: Nine-dart finish']
};
const src = (...k) => k.map(x => a(SRC[x][0], SRC[x][1])).join(', ');

/* ---------- feste Daten ---------- */
// Premier League 2027: alle Abende donnerstags (PDC-Kalender 2027, Spielorte laut Flashscore, Berlin bestätigt auf pdc-europe.tv)
const PL27 = [
  ['2027-02-04', 'Glasgow', 'OVO Hydro'], ['2027-02-11', 'Berlin', 'Uber Arena'], ['2027-02-18', 'Newcastle', 'Utilita Arena'], ['2027-02-25', 'Belfast', 'The O2 Belfast'],
  ['2027-03-04', 'Cardiff', 'Utilita Arena'], ['2027-03-11', 'Nottingham', 'Motorpoint Arena'], ['2027-03-18', 'Dublin', '3Arena'], ['2027-03-25', 'Antwerpen', 'AFAS Dome'],
  ['2027-04-01', 'Brighton', 'Brighton Centre'], ['2027-04-08', 'Manchester', 'AO Arena'], ['2027-04-15', 'Rotterdam', 'Rotterdam Ahoy'], ['2027-04-22', 'Liverpool', 'M&S Bank Arena'],
  ['2027-04-29', 'Birmingham', 'Utilita Arena'], ['2027-05-06', 'Leeds', 'First Direct Arena'], ['2027-05-13', 'Aberdeen', 'P&J Live'], ['2027-05-20', 'Sheffield', 'Utilita Arena'],
  ['2027-05-27', 'London', 'The O2 (Finals Night)']];
const PL_WIN = [[2026, 'Luke Littler', '11:10', 'Luke Humphries'], [2025, 'Luke Humphries', '11:8', 'Luke Littler'], [2024, 'Luke Littler', '11:7', 'Luke Humphries'], [2023, 'Michael van Gerwen', '11:5', 'Gerwyn Price'],
  [2022, 'Michael van Gerwen', '11:10', 'Joe Cullen'], [2021, 'Jonny Clayton', '11:5', 'José de Sousa'], [2020, 'Glen Durrant', '11:8', 'Nathan Aspinall'], [2019, 'Michael van Gerwen', '11:5', 'Rob Cross'],
  [2018, 'Michael van Gerwen', '11:4', 'Michael Smith'], [2017, 'Michael van Gerwen', '11:10', 'Peter Wright'], [2016, 'Michael van Gerwen', '11:3', 'Phil Taylor'], [2015, 'Gary Anderson', '11:7', 'Michael van Gerwen'],
  [2014, 'Raymond van Barneveld', '10:6', 'Michael van Gerwen'], [2013, 'Michael van Gerwen', '10:8', 'Phil Taylor'], [2012, 'Phil Taylor', '10:7', 'Simon Whitlock'], [2011, 'Gary Anderson', '10:4', 'Adrian Lewis'],
  [2010, 'Phil Taylor', '10:8', 'James Wade'], [2009, 'James Wade', '13:8', 'Mervyn King'], [2008, 'Phil Taylor', '16:8', 'James Wade'], [2007, 'Phil Taylor', '16:6', 'Terry Jenkins'],
  [2006, 'Phil Taylor', '16:6', 'Roland Scholten'], [2005, 'Phil Taylor', '16:4', 'Colin Lloyd']];
// Turniere in Deutschland 2027 (pdc-europe.tv, Stand 22.12.2026)
const DE27 = [
  { s: '2027-02-11', e: '2027-02-11', n: 'Premier League, 2. Spieltag', c: 'Berlin', v: 'Uber Arena', tv: 'DAZN, SPORT1', u: 'https://pdc-europe.tv/turniere' },
  { s: '2027-02-12', e: '2027-02-14', n: 'Baltic Sea Darts Open (European Tour 1)', c: 'Kiel', v: 'MERKUR Ostseehalle', tv: 'DAZN', u: 'https://pdc-europe.tv/turniere/baltic-sea-darts-open-2027' },
  { s: '2027-02-26', e: '2027-02-28', n: 'International Darts Open (European Tour 3)', c: 'Riesa', v: 'WT Energiesysteme Arena', tv: 'DAZN', u: 'https://pdc-europe.tv/turniere/international-darts-open-2027' },
  { s: '2027-03-27', e: '2027-03-29', n: 'German Darts Grand Prix (European Tour 5)', c: 'München', v: 'Zenith', tv: 'DAZN, ProSiebenSat.1/Joyn', u: 'https://pdc-europe.tv/turniere/german-darts-grand-prix-2027' },
  { s: '2027-04-02', e: '2027-04-04', n: 'European Darts Grand Prix (European Tour 6)', c: 'Sindelfingen', v: 'Glaspalast', tv: 'DAZN', u: 'https://pdc-europe.tv/turniere/european-darts-grand-prix-2027' },
  { s: '2027-04-16', e: '2027-04-18', n: 'European Darts Trophy (European Tour 7)', c: 'Göttingen', v: 'Lokhalle', tv: 'DAZN', u: 'https://pdc-europe.tv/turniere/european-darts-trophy-2027' },
  { s: '2027-06-10', e: '2027-06-13', n: 'World Cup of Darts', c: 'Frankfurt am Main', v: 'Eissporthalle Frankfurt', tv: 'DAZN, ProSiebenSat.1/Joyn', u: 'https://pdc-europe.tv/turniere/world-cup-of-darts-2027' },
  { s: '2027-07-09', e: '2027-07-11', n: 'German Darts Open (European Tour 10)', c: 'Leverkusen', v: 'Ostermann-Arena', tv: 'DAZN, SPORT1', u: 'https://pdc-europe.tv/turniere/german-darts-open-2027' },
  { s: '2027-10-26', e: '2027-10-31', n: 'Europameisterschaft (European Championship)', c: 'Dortmund', v: 'Westfalenhalle', tv: 'DAZN, ProSiebenSat.1/Joyn', u: 'https://pdc-europe.tv/turniere/european-championship-2027' }];
// Preisgeld (PDC-Erhöhung vom 31.3.2025, gilt ab 2026; EM und European Open 2027 laut PDC-Kalender 2027)
const PRIZE = [
  ['Weltmeisterschaft (WM)', 5000000, 1000000, '/darts-wm-preisgeld/'], ['Premier League', 1250000, 350000, '/premier-league-darts/'], ['World Matchplay', 1000000, 225000, '/world-matchplay-darts/'], ['Grand Slam of Darts', 1000000, 200000],
  ['Europameisterschaft (ab 2027)', 1000000, null, '/darts-in-deutschland/#em'], ['World Grand Prix', 750000, 150000], ['Players Championship Finals', 750000, 130000], ['UK Open', 750000, 120000, '/uk-open-darts/'], ['European Open (neu 2027)', 750000, null],
  ['World Masters', 500000, 100000, '/world-masters-darts/'], ['World Cup of Darts (Team)', 500000, 'je £50.000 pro Spieler des Siegerteams'], ['European-Tour-Turnier', 230000, 35000, '/darts-in-deutschland/'], ['Players Championship (Pro Tour)', 150000, 15000]];
// 24 News-Adressen, deren Datenbankzeilen früher gelöscht wurden (aus alten lokalen Builds wiederhergestellt) → beste aktuelle Seite
const GONE = {
  'auslosung-am-montag-wer-bekommt-wen-im-ally-pally': '/darts-wm-auslosung/',
  'darts-wm-2027-spielplan-littler-eroeffnet-am-11-dezember-sessions-um-1': '/darts-wm-spielplan/',
  'dubai-darts-masters-2027-world-series-kehrt-nach-zehn-jahren-nach-duba': '/darts-turniere/',
  'humphries-dreht-ein-0-3-gegen-price': '/spieler/luke-humphries/',
  'mehr-platz-im-ally-pally-wm-zieht-in-die-great-hall': '/darts-wm/',
  'minehead-ohne-littler-nijman-ist-topgesetzt': '/darts-turniere/',
  'neues-major-in-salzburg': '/darts-turniere/',
  'neun-deutsche-bei-der-wm-schindler-gegen-vandenbogaerde-deutsches-duel': '/darts-wm-deutsche-spieler/',
  'phil-taylor-beendet-karriere-endgueltig-16-facher-weltmeister-hoert-na': '/darts-weltmeister/',
  'players-championship-finals-2026-schindler-clemens-hopp-und-springer-s': '/spieler/martin-schindler/',
  'players-championship-finals-clayton-wirft-humphries-raus-morris-weiter': '/darts-turniere/',
  'players-championship-finals-heute-schindler-gegen-menzies-clemens-gege': '/spieler/martin-schindler/',
  'players-championship-finals-heute-schindler-gegen-zonneveld-im-viertel': '/spieler/martin-schindler/',
  'players-championship-finals-martin-schindler-schlaegt-doets-11-8-erste': '/spieler/martin-schindler/',
  'players-championship-finals-price-van-veen-und-nijman-raus-clemens-wei': '/darts-turniere/',
  'players-championship-finals-schindler-dreht-1-5-gegen-menzies-deutsche': '/spieler/martin-schindler/',
  'players-championship-finals-schindler-gewinnt-deutsches-duell-gegen-cl': '/spieler/martin-schindler/',
  'players-championship-finals-schindler-mit-100er-average-weiter-springe': '/spieler/martin-schindler/',
  'players-championship-finals-schindler-schlaegt-zonneveld-10-7-und-steh': '/spieler/martin-schindler/',
  'price-holt-seinen-vierten-grand-slam-titel': '/spieler/gerwyn-price/',
  'ross-smith-siegt-in-dortmund-schindler-schreibt-geschichte': '/darts-in-deutschland/#em',
  'vier-frauen-vier-hammerlose-greaves-gegen-wade-sherrock-gegen-barry': '/darts-wm-auslosung/',
  'weltrangliste-vor-der-darts-wm-schindler-springt-auf-platz-12-doets-17': '/pdc-weltrangliste/',
  'wm-auslosung-littler-gegen-kist-wade-gegen-beau-greaves-alle-64-erstru': '/darts-wm-auslosung/' };

const ROUNDS = ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'];
const R_PRIZE = [15000, 25000, 35000, 60000, 100000, 200000, 400000];
const inR = r => /Runde/.test(r) ? `in der ${r}` : `im ${r}`;

/* ---------- WM-Stand aus den Spielen ---------- */
export function wmStand(data, wmId) {
  const isWm = m => wmId != null && m.tournament_id != null ? m.tournament_id === wmId : !m.tournament_id || /^WM27/.test(m.ext_key || '');
  const M = (data.matches || []).filter(m => isWm(m) && m.player1 && m.player2);
  const done = m => m.sets1 != null && m.sets2 != null && m.sets1 !== m.sets2;
  const win = m => m.sets1 > m.sets2 ? m.player1 : m.player2, lose = m => m.sets1 > m.sets2 ? m.player2 : m.player1;
  const sc = m => `${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)}`;
  const fin = M.find(m => m.round === 'Finale' && done(m)) || null;
  const next = (data.events || []).find(e => /WM 2028/.test(e.name || '')) || null; // trägt das Claude-Update ein, sobald die PDC die Termine nennt
  return { M, done, win, lose, sc, fin, champ: fin ? win(fin) : null, ru: fin ? lose(fin) : null, score: fin ? sc(fin) : null, next };
}
const nextWmTxt = S => S.next ? `Die nächste WM, die <b>Darts-WM 2028</b>, läuft vom ${fmtD(S.next.start)} bis ${fmtD(S.next.end || S.next.start)}${S.next.location ? ` (${S.next.location})` : ''}.`
  : 'Die nächste WM, die <b>Darts-WM 2028</b>, steigt im Dezember 2027 wieder im Alexandra Palace in London. Die genauen Termine hat die PDC noch nicht veröffentlicht; wir tragen sie ein, sobald sie feststehen. Im deutschen Free-TV läuft sie dann erstmals bei ProSiebenSat.1/Joyn statt bei SPORT1.';

export function runde4Pages(c) {
  const { data, DRAW, GER, oom, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, plSlugs, wmId, plTour } = c;
  const pl = n => plSlugs.has(slugify(n)) ? `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n);
  const art = (url, h, mod = '2026-12-22') => ({ '@context': 'https://schema.org', '@type': 'Article', headline: h, inLanguage: 'de', author: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + '/redaktion/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + url, dateModified: mod }); // festes Datum der letzten inhaltlichen Änderung (nicht „heute“: sonst wirkt jede Seite täglich neu)
  const mk = ({ url, crumb, parent, title, desc, h1, lead, body, faq, ld = [], freq = 'monthly', noindex = false, pri = '0.8', mod }) => {
    const trail = [['Darts aktuell', '/'], ...(parent ? [parent] : []), [crumb, url]];
    let html = page({ title, desc, url, type: 'article', ld: [crumbs(trail), art(url, title.split(' | ')[0], mod), ...(faq ? [faqLd(faq)] : []), ...ld] },
      intro(h1, lead, crumbNav([['Startseite', '/'], ...(parent ? [parent] : []), [crumb, url]]), [url, title.split(' | ')[0] + ' 🎯']) + `<section class="band"><div class="wrap prose rg">${body}${faq ? `<h2 id="faq">Häufige Fragen</h2><div class="faq">${faq.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div>` : ''}</div></section><section class="band"><div class="wrap">${tippPromo}</div></section>`, []);
    if (noindex) html = /<meta name="robots" content="[^"]*">/.test(html) ? html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">') : html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
    write(url.slice(1) + 'index.html', html);
    if (!noindex) pages.push({ url, pri, freq });
  };
  const S = wmStand(data, wmId);
  const out = { S };

  /* ---------- 1) /darts-wm-2027/: Jahresarchiv ---------- */
  {
    const url = '/darts-wm-2027/';
    const { M, done, win, lose, sc, fin, champ, ru, score } = S;
    const D = M.filter(done);
    const byR = r => D.filter(m => m.round === r);
    const ri = r => ROUNDS.indexOf(r);
    const curR = ROUNDS.find(r => M.some(m => m.round === r && !done(m))) || [...ROUNDS].reverse().find(r => byR(r).length) || ROUNDS[0];
    const field = new Set(DRAW ? DRAW.ties.flatMap(t => [t.p1, t.p2]) : M.filter(m => m.round === '1. Runde').flatMap(m => [m.player1, m.player2]));
    const outSet = new Set(D.map(lose)); const alive = [...field].filter(n => !outSet.has(n));
    // Statistiken (Bzzoiro-Feed in matches.stats)
    const st = D.filter(m => m.stats && m.stats.p1 && m.stats.p2);
    const ent = st.flatMap(m => [[m.player1, m.player2, m.stats.p1, m], [m.player2, m.player1, m.stats.p2, m]]);
    const res = (p, m) => { const me1 = m.player1 === p; return `${me1 ? m.sets1 : m.sets2}:${me1 ? m.sets2 : m.sets1}`; };
    const topAvg = ent.filter(e => e[2].average).sort((x, y) => y[2].average - x[2].average).slice(0, 10);
    const top180 = ent.filter(e => e[2]['180s'] != null).sort((x, y) => y[2]['180s'] - x[2]['180s']).slice(0, 5);
    const topCo = ent.filter(e => e[2].highest_checkout).sort((x, y) => y[2].highest_checkout - x[2].highest_checkout).slice(0, 8);
    const comb180 = st.map(m => [m, (m.stats.p1['180s'] || 0) + (m.stats.p2['180s'] || 0)]).sort((x, y) => y[1] - x[1]).slice(0, 3);
    const sum180 = st.reduce((s, m) => s + (m.stats.p1['180s'] || 0) + (m.stats.p2['180s'] || 0), 0);
    const cov = `Statistiken liegen für ${st.length} von ${D.length} beendeten Spielen vor${st.length < D.length ? ' (der Statistik-Feed läuft erst seit dem 21. Dezember, ältere Spiele werden nachgetragen)' : ''}.`;
    const statsHtml = st.length ? `<h2 id="rekorde">Bestwerte der WM 2027</h2><p>${cov}</p>
<h3>Höchste Averages</h3>${tbl(['#', 'Spieler', 'Average', 'Spiel', 'Runde'], topAvg.map((e, i) => [i + 1, pl(e[0]), `<b>${num(e[2].average)}</b>`, `gegen ${pl(e[1])} (${res(e[0], e[3])})`, esc(e[3].round)]))}
<h3>Meiste 180er in einem Spiel</h3>${tbl(['Spieler', '180er', 'Spiel', 'Runde'], top180.map(e => [pl(e[0]), `<b>${e[2]['180s']}</b>`, `gegen ${pl(e[1])}`, esc(e[3].round)]))}
${comb180.length ? `<p>Die meisten 180er zusammen: ${comb180.map(([m, n]) => `${pl(m.player1)} gegen ${pl(m.player2)} mit <b>${n}</b> (${esc(m.round)})`).join('; ')}. Insgesamt fielen in den erfassten Spielen ${sum180.toLocaleString('de-DE')} Maximum-Würfe.</p>` : ''}
<h3>Höchste Finishes</h3>${tbl(['Spieler', 'Finish', 'Spiel', 'Runde'], topCo.map(e => [pl(e[0]), `<b>${e[2].highest_checkout}</b>`, `gegen ${pl(e[1])}`, esc(e[3].round)]))}
<p>Zum Vergleich: die Rekorde aller WMs stehen unter <a href="/darts-rekorde/">Darts-Rekorde</a>.</p>` : '';
    // Weg des Weltmeisters / Finale
    const statLine = (m, p) => { if (!m.stats || !m.stats.p1) return ''; const s = m.player1 === p ? m.stats.p1 : m.stats.p2; return s && s.average ? `${num(s.average)}` : ''; };
    const pathOf = p => D.filter(m => m.player1 === p || m.player2 === p).sort((x, y) => ri(x.round) - ri(y.round));
    let top = '';
    if (fin) {
      const f1 = fin.stats && fin.stats.p1 ? fin.stats : null;
      const sOf = p => f1 ? (fin.player1 === p ? f1.p1 : f1.p2) : null;
      const fs1 = sOf(champ), fs2 = sOf(ru);
      top = `<div class="mt-result"><h2 id="weltmeister">Weltmeister 2027: ${pl(champ)}</h2><p><b>${esc(champ)}</b> gewinnt das Finale am ${fmtD(fin.starts_at.slice(0, 10))} im Alexandra Palace mit <b>${score}</b> Sätzen gegen ${pl(ru)} und bekommt 1 Million Pfund Preisgeld. ${esc(ru)} erhält als Finalist 400.000 Pfund.</p>
${fs1 && fs2 ? tbl(['Finale', esc(champ), esc(ru)], [['Average', num(fs1.average), num(fs2.average)], ['180er', fs1['180s'], fs2['180s']], ['Checkout-Quote', num(fs1.checkout_pct, 1) + ' %', num(fs2.checkout_pct, 1) + ' %'], ['Höchstes Finish', fs1.highest_checkout, fs2.highest_checkout]]) : ''}
<h3>Der Weg von ${esc(champ)} zum Titel</h3>${tbl(['Runde', 'Gegner', 'Ergebnis', 'Average'], pathOf(champ).map(m => [esc(m.round), pl(m.player1 === champ ? m.player2 : m.player1), res(champ, m), statLine(m, champ) || '–']))}</div>`;
    } else {
      top = `<div class="mt-result"><h2 id="stand">Stand der WM 2027</h2><p>Die WM läuft noch: Aktuell wird ${esc(inR(curR))} gespielt, ${alive.length} von ${field.size} Spielern sind noch im Rennen. Das Finale steigt am Sonntag, 3. Januar 2027, im Alexandra Palace. Sobald es gespielt ist, stehen hier automatisch Weltmeister, Finale mit Statistik und der Weg des Siegers.</p><p><a class="btn-y" href="/darts-wm-ergebnisse/">Alle Ergebnisse bis jetzt</a></p></div>`;
    }
    const sf = byR('Halbfinale'), qf = byR('Viertelfinale');
    const ko = (sf.length || qf.length) ? `<h2 id="ko">Halbfinale und Viertelfinale</h2>${sf.length ? `<h3>Halbfinale</h3><ul>${sf.map(m => `<li>${pl(win(m))} – ${pl(lose(m))} ${sc(m)}</li>`).join('')}</ul>` : ''}${qf.length ? `<h3>Viertelfinale</h3><ul>${qf.map(m => `<li>${pl(win(m))} – ${pl(lose(m))} ${sc(m)}</li>`).join('')}</ul>` : ''}` : '';
    // Preisgeld nach Runde (wer hat was bekommen)
    const prizeRows = [];
    if (fin) prizeRows.push(['Weltmeister', gbp(1000000), pl(champ)], ['Finalist', gbp(400000), pl(ru)]);
    if (sf.length) prizeRows.push(['Halbfinale', gbp(200000), sf.map(m => pl(lose(m))).join(', ')]);
    if (qf.length) prizeRows.push(['Viertelfinale', gbp(100000), qf.map(m => pl(lose(m))).join(', ')]);
    const prizeHtml = prizeRows.length ? `<h2 id="preisgeld">Wer hat wie viel Preisgeld bekommen?</h2>${tbl(['Platz', 'Preisgeld', 'Spieler'], prizeRows)}<p>Alle Beträge pro Runde unter <a href="/darts-wm-preisgeld/">WM-Preisgeld</a>.</p>` : '';
    // Deutsche
    const ger = (DRAW && DRAW.german ? DRAW.german : [...field].filter(n => GER.has(n)));
    const gerRows = ger.map(g => { const ms = pathOf(g); const lost = ms.find(m => lose(m) === g); const last = ms[ms.length - 1];
      return [pl(g), lost ? `Aus ${esc(inR(lost.round))}` : champ === g ? '<b>Weltmeister</b>' : last ? `noch dabei (zuletzt ${esc(last.round)})` : 'noch nicht gespielt', ms.map(m => `${m.player1 === g ? esc(m.player2) : esc(m.player1)} ${res(g, m)}`).join(', ') || '–']; });
    const best = ger.map(g => { const ms = pathOf(g); const wins = ms.filter(m => win(m) === g); return [g, wins.length ? ri(wins[wins.length - 1].round) + 1 : ri((ms[0] || {}).round || '1. Runde')]; }).sort((x, y) => y[1] - x[1])[0];
    const gerHtml = ger.length ? `<h2 id="deutsche">Die Deutschen bei der WM 2027</h2>${tbl(['Spieler', 'Ergebnis', 'Spiele'], gerRows)}<p>Mehr dazu unter <a href="/darts-wm-deutsche-spieler/">Deutsche bei der WM</a>. Bestes deutsches WM-Ergebnis bleibt das Halbfinale von Gabriel Clemens 2023.</p>` : '';
    const body = `${byline('eigene Spieldaten (Ergebnisse und Statistiken aus der Spiel-Datenbank), PDC', fin ? fmtD(fin.starts_at.slice(0, 10)) : fmtD(new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' })))}<div class="wm-days" role="navigation" aria-label="Inhalt">${fin ? '<a href="#weltmeister">Weltmeister</a>' : '<a href="#stand">Stand</a>'}${ko ? '<a href="#ko">K.-o.-Runden</a>' : ''}${statsHtml ? '<a href="#rekorde">Bestwerte</a>' : ''}${gerHtml ? '<a href="#deutsche">Deutsche</a>' : ''}<a href="#wm2028">WM 2028</a></div>
${top}${ko}${statsHtml}${prizeHtml}${gerHtml}
<h2 id="wm2028">Wie geht es weiter?</h2><p>${nextWmTxt(S)}</p><p>Schon im Februar startet die <a href="/premier-league-darts/">Premier League Darts 2027</a> mit erstmals zehn Spielern, der zweite Spieltag ist am 11. Februar in Berlin. Alle Turniere stehen im <a href="/darts-turniere/">Turnierkalender</a>, wer was zeigt unter <a href="/darts-im-tv/">Darts im TV</a>.</p>
<p class="co-near"><a href="/darts-weltmeister/">Alle Weltmeister</a><a href="/darts-wm-ergebnisse/">WM-Ergebnisse</a><a href="/darts-wm-turnierbaum/">Turnierbaum</a><a href="/darts-rekorde/">Darts-Rekorde</a></p>`;
    const faq = fin ? [['Wer ist Darts-Weltmeister 2027?', `${champ}. Er gewann das Finale am 3. Januar 2027 mit ${score} gegen ${ru}.`],
      ['Wie viel Preisgeld bekommt der Darts-Weltmeister 2027?', '1 Million Pfund. Der Finalist bekommt 400.000 Pfund, das Preisgeld der WM beträgt insgesamt 5 Millionen Pfund.'],
      ...(topAvg[0] ? [['Wer hatte den höchsten Average bei der WM 2027?', `${topAvg[0][0]} mit ${num(topAvg[0][2].average)} gegen ${topAvg[0][1]} (${topAvg[0][3].round}), soweit Statistiken vorliegen.`]] : []),
      ...(best ? [['Wie weit sind die Deutschen bei der WM 2027 gekommen?', `Am weitesten kam ${best[0]} (${ROUNDS[Math.min(best[1], 6)] || ''}).`]] : []),
      ['Wann ist die nächste Darts-WM?', S.next ? `Die Darts-WM 2028 läuft vom ${fmtD(S.next.start)} bis ${fmtD(S.next.end || S.next.start)}.` : 'Die Darts-WM 2028 beginnt im Dezember 2027 im Alexandra Palace in London; die genauen Termine nennt die PDC noch.']] : null;
    const title = fin ? `Darts-WM 2027: Weltmeister ${champ} – Finale, Ergebnisse & Rekorde | Darts aktuell` : 'Darts-WM 2027: Bilanz, Bestwerte & Weg zum Titel | Darts aktuell';
    const desc = fin ? `${champ} ist Darts-Weltmeister 2027 (${score} im Finale gegen ${ru}). Das Finale mit Statistik, der Weg des Weltmeisters, Halb- und Viertelfinale, Bestwerte der WM und das Abschneiden der Deutschen.` : 'Die Bilanz der Darts-WM 2027: Stand, Bestwerte (Averages, 180er, Finishes) und Abschneiden der Deutschen – nach dem Finale mit Weltmeister und Weg zum Titel.';
    mk({ url, crumb: 'WM 2027: Bilanz', parent: ['Darts-WM 2027', '/darts-wm/'], title, desc, h1: fin ? `Darts-WM 2027: <span>${esc(champ)}</span> ist Weltmeister` : 'Darts-WM 2027: <span>Bilanz</span>', lead: fin ? `Finale, Weg zum Titel, Bestwerte und die Deutschen – die WM 2027 im Ally Pally auf einen Blick.` : 'Stand, Bestwerte und die Deutschen. Nach dem Finale am 3. Januar 2027 stehen hier automatisch Weltmeister, Finale und der Weg zum Titel.', body, faq, freq: fin ? 'monthly' : 'daily', noindex: !fin, pri: '0.9',
      ld: fin ? [{ '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', alternateName: 'Darts-WM 2027', sport: 'Darts', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + url }] : [] });
    out.topAvg = topAvg; out.statsN = st.length; out.doneN = D.length;
  }

  /* ---------- 2) /premier-league-darts/ ---------- */
  {
    const url = '/premier-league-darts/';
    const today = new Date().toISOString().slice(0, 10);
    const plM = plTour ? (data.matches || []).filter(m => m.tournament_id === plTour.id && m.player1 && m.player2) : [];
    const players = [...new Set(plM.flatMap(m => [m.player1, m.player2]).filter(n => !/^(tbd|tba|offen)$/i.test(n)))];
    const nextN = PL27.find(n => n[0] >= today);
    const cnt = {}; PL_WIN.forEach(w => { cnt[w[1]] = (cnt[w[1]] || 0) + 1; });
    const rank = Object.entries(cnt).sort((x, y) => y[1] - x[1]).slice(0, 5);
    const body = `${byline(src('cal', 'plVen', 'plFmt', 'plPts', 's1', 'plWiki'))}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#spielplan">Spielplan</a><a href="#berlin">Berlin</a><a href="#format">Format</a><a href="#spieler">Spieler</a><a href="#tv">TV</a><a href="#preisgeld">Preisgeld</a><a href="#sieger">Sieger</a><a href="#faq">FAQ</a></div>
<p>Die Premier League ist nach der WM das wichtigste Darts-Turnier des Jahres: 17 Donnerstage von Februar bis Mai, jede Woche in einer anderen Arena, am Ende die Play-offs in der Londoner O2. 2027 ändert die PDC das Format: Statt acht spielen wieder <b>zehn Spieler</b> mit.</p>
<h2 id="spielplan">Spielplan Premier League Darts 2027</h2><p>Alle Spieltage sind donnerstags. Die Uhrzeiten (meist ab 20 Uhr deutscher Zeit) gibt die PDC mit dem Tagesplan bekannt.</p>
${tbl(['Tag', 'Datum', 'Stadt', 'Halle'], PL27.map((n, i) => [i === 16 ? '<b>Finale</b>' : `${i + 1}`, fmtDs(n[0]) + n[0].slice(0, 4), /Berlin|Rotterdam/.test(n[1]) ? `<b>${esc(n[1])}</b>` : esc(n[1]), esc(n[2])]), '', false)}
<p class="note">Termine laut PDC-Kalender 2027, Hallen laut Veranstalter. Änderungen sind möglich.</p>
<h2 id="berlin">Premier League in Berlin: 11. Februar 2027</h2><p>Der zweite Spieltag findet am <b>Donnerstag, 11. Februar 2027, in der Uber Arena</b> in Berlin-Friedrichshain statt – der einzige Abend in Deutschland. Karten verkauft PDC Europe über ihre Turnierseite (${a('https://pdc-europe.tv/turniere', 'pdc-europe.tv')}); Wiederverkaufsseiten verlangen oft ein Vielfaches. Beim Berlin-Abend 2026 (26. März) gewann Luke Littler vor 12.000 Zuschauern, im Finale schlug er Michael van Gerwen 6:4. Weitere Abende in der Nähe: Rotterdam (15. April) und Antwerpen (25. März).</p>
<h2 id="format">Neues Format 2027: zehn Spieler</h2><ul>
<li><b>Zehn statt acht Spieler.</b> An jedem der ersten 15 Abende spielen acht, zwei setzen aus. Jeder Spieler fehlt an drei der ersten 15 Abende.</li>
<li><b>Jeder Abend ist ein K.-o.-Turnier</b> mit Viertelfinale, Halbfinale und Finale. Punkte wie bisher: 5 für den Abendsieger, 3 für den Finalisten, 2 für jeden Halbfinal-Verlierer.</li>
<li><b>Nach Abend 15</b> scheiden Platz 9 und 10 aus. Die übrigen acht spielen Abend 16 in Sheffield.</li>
<li><b>Finals Night</b> am 27. Mai in der O2 in London: die besten vier der Tabelle spielen Halbfinale und Finale um den Titel.</li></ul>
<h2 id="spieler">Welche Spieler sind 2027 dabei?</h2>${players.length ? `<p>Dabei sind: ${players.map(pl).join(', ')}.</p>` : `<p>Die zehn Teilnehmer gibt die PDC nach der WM bekannt, die am 3. Januar 2027 endet. In den letzten Jahren waren die besten vier der Weltrangliste nach der WM gesetzt, die übrigen Plätze vergab die PDC per Einladung. Titelverteidiger ist <a href="/spieler/luke-littler/">Luke Littler</a>. Sobald das Feld feststeht, ergänzen wir es hier.</p>`}<p>Wer gerade oben steht, zeigt die <a href="/pdc-weltrangliste/">PDC-Weltrangliste</a>.</p>
<h2 id="tv">Premier League Darts im TV</h2><p>In Deutschland zeigt <b>DAZN</b> alle Spieltage live. Neu ab 2027: Die Premier League läuft zusätzlich im <b>Free-TV bei SPORT1</b> – Teil eines Fünf-Jahres-Vertrags, den SPORT1 über DAZN geschlossen hat (Quelle: SPORT1, 19.2.2026). Was an welchem Tag läuft, steht unter <a href="/darts-heute-im-tv/">Darts heute im TV</a>, die Rechte aller Turniere unter <a href="/darts-im-tv/">Darts im TV 2027</a>.</p>
<h2 id="preisgeld">Preisgeld</h2><p>2026 schüttete die Premier League insgesamt 1,25 Millionen Pfund aus, der Sieger bekam 350.000 Pfund, jeder Abendsieger zusätzlich 10.000 Pfund. Die Beträge für 2027 hat die PDC noch nicht getrennt veröffentlicht. Preisgeld aller Turniere: <a href="/darts-preisgeld/">Darts-Preisgeld</a>.</p>
<h2 id="sieger">Alle Premier-League-Sieger</h2>${tbl(['Jahr', 'Sieger', 'Finale', 'Finalgegner'], PL_WIN.map(w => [`<b>${w[0]}</b>`, pl(w[1]), w[2], pl(w[3])]))}
<p>Rekordsieger: ${rank.map(([n, k]) => `${pl(n)} (${k})`).join(', ')}. Bis 2009 wurde das Finale über mehr Legs gespielt.</p>
<p class="co-near"><a href="/darts-turniere/">Turnierkalender 2027</a><a href="/darts-in-deutschland/">Darts in Deutschland</a><a href="/darts-im-tv/">Darts im TV</a><a href="/darts-tippspiel/">Tippspiel</a></p>`;
    const faq = [['Wann startet die Premier League Darts 2027?', 'Am Donnerstag, 4. Februar 2027, in der OVO Hydro in Glasgow. Die Finals Night ist am 27. Mai 2027 in der O2 in London.'],
      ['Wann ist die Premier League Darts 2027 in Berlin?', 'Am Donnerstag, 11. Februar 2027 (2. Spieltag), in der Uber Arena in Berlin.'],
      ['Wie viele Spieler sind 2027 in der Premier League?', 'Zehn. An den ersten 15 Abenden spielen jeweils acht, nach Abend 15 scheiden die letzten beiden aus, die besten vier erreichen die Finals Night.'],
      ['Wo läuft die Premier League Darts im TV?', 'Live bei DAZN und ab 2027 zusätzlich im Free-TV bei SPORT1.'],
      ['Wer hat die Premier League Darts 2026 gewonnen?', 'Luke Littler, mit 11:10 im Finale gegen Luke Humphries.'],
      ['Wer hat die meisten Premier-League-Titel?', 'Michael van Gerwen mit sieben Titeln, vor Phil Taylor mit sechs.']];
    const evLd = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'Premier League Darts 2027', sport: 'Darts', startDate: '2027-02-04', endDate: '2027-05-27', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'OVO Hydro', address: { '@type': 'PostalAddress', addressLocality: 'Glasgow', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' },
      subEvent: PL27.map((n, i) => ({ '@type': 'SportsEvent', name: `Premier League Darts 2027, ${i === 16 ? 'Finals Night' : 'Spieltag ' + (i + 1)} (${n[1]})`, sport: 'Darts', startDate: n[0], location: { '@type': 'Place', name: n[2].replace(/ \(.*\)$/, ''), address: { '@type': 'PostalAddress', addressLocality: n[1] } } })), url: SITE + url };
    mk({ url, crumb: 'Premier League Darts', parent: ['Darts-Turniere', '/darts-turniere/'], title: 'Premier League Darts 2027: Spielplan, Spieler, Berlin & TV | Darts aktuell',
      desc: 'Premier League Darts 2027: alle 17 Spieltage vom 4. Februar (Glasgow) bis 27. Mai (London), Berlin am 11. Februar, neues Format mit zehn Spielern, TV bei DAZN und SPORT1, Preisgeld und alle Sieger.',
      h1: 'Premier League Darts <span>2027</span>', lead: `17 Donnerstage, zehn Spieler, ein Abend in Berlin: Spielplan, Format, TV und alle Sieger der Premier League.${nextN ? ` Nächster Spieltag: ${fmtD(nextN[0])} in ${nextN[1]}.` : ''}`, body, faq, ld: [evLd], freq: 'weekly', pri: '0.9' });
  }

  /* ---------- 3) /darts-im-tv/ ---------- */
  {
    const url = '/darts-im-tv/';
    const ev = (data.events || []);
    const when = re => { const e = ev.find(x => re.test(x.name || '')); return e ? (e.end && e.end !== e.start ? `${fmtDs(e.start)} – ${fmtDs(e.end)}` : fmtDs(e.start)) : ''; };
    const rows = [
      ['Darts-WM 2027 (läuft)', when(/Darts-WM 2027/) || 'bis 3.1.2027', 'DAZN', 'SPORT1 (zum letzten Mal)'],
      ['World Series (z. B. Bahrain, Dubai)', when(/Bahrain/) ? `ab ${when(/Bahrain/).split(' – ')[0]}` : '', 'DAZN', 'vier World-Series-Turniere bei SPORT1'],
      ['World Masters', when(/World Masters/), 'DAZN', 'SPORT1'],
      ['Premier League', 'Feb. – Mai', 'DAZN', 'SPORT1'],
      ['UK Open', when(/UK Open/), 'DAZN', 'SPORT1'],
      ['European Tour (15 Turniere)', 'Feb. – Okt.', 'DAZN (alle)', 'SPORT1: German Darts Open und vier European-Tour-Turniere; ProSiebenSat.1/Joyn: German Darts Grand Prix'],
      ['World Cup of Darts (Frankfurt)', when(/World Cup/), 'DAZN', 'ProSiebenSat.1/Joyn'],
      ['European Open (Salzburg, neu)', when(/European Open/), 'DAZN', 'noch nicht bekannt'],
      ['World Matchplay', when(/Matchplay/), 'DAZN', 'ProSiebenSat.1/Joyn'],
      ['World Series Finals', when(/World Series Finals/), 'DAZN', 'SPORT1'],
      ['World Grand Prix', when(/World Grand Prix/), 'DAZN', 'SPORT1'],
      ['Europameisterschaft (Dortmund)', when(/Europameisterschaft/), 'DAZN', 'ProSiebenSat.1/Joyn'],
      ['Grand Slam of Darts', when(/Grand Slam/), 'DAZN', 'SPORT1'],
      ['Players Championship Finals', ev.filter(x => /Players Championship Finals/.test(x.name || '')).slice(-1).map(e => `${fmtDs(e.start)} – ${fmtDs(e.end)}`)[0] || '', 'DAZN', 'SPORT1'],
      ['Darts-WM 2028 (ab Dez. 2027)', 'Dez. 2027 – Jan. 2028', 'DAZN', 'ProSiebenSat.1/Joyn (neu)'],
      ['Players Championships (Pro Tour)', 'ganzjährig', 'DAZN (neu, bisher nur PDCTV)', '–']];
    const TV_LINK = { 'World Masters': '/world-masters-darts/', 'UK Open': '/uk-open-darts/', 'World Matchplay': '/world-matchplay-darts/', 'Premier League': '/premier-league-darts/', 'Darts-WM 2027 (läuft)': '/darts-wm/' }; // Runde 6
    const body = `${byline(src('s1', 'ran', 'dazn'))}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#tabelle">Übersicht</a><a href="#dazn">DAZN</a><a href="#sport1">SPORT1</a><a href="#pro7">ProSiebenSat.1</a><a href="#wm">WM im Free-TV</a><a href="#faq">FAQ</a></div>
<p>Ab 2027 ändert sich, wo Darts im deutschen Fernsehen läuft. <b>DAZN</b> bleibt der Sender für alle PDC-Turniere und gibt einzelne Turniere an zwei Free-TV-Partner weiter: <b>SPORT1</b> und <b>ProSiebenSat.1</b> (mit dem Streamingdienst Joyn). Die größte Änderung: Die WM läuft im Dezember 2026 zum letzten Mal bei SPORT1, ab der WM 2028 im Free-TV bei ProSiebenSat.1.</p>
<h2 id="tabelle">Welcher Sender zeigt welches Darts-Turnier 2027?</h2>${tbl(['Turnier', 'Termin', 'Pay-TV / Stream', 'Free-TV'], rows.map(r => [(u => u ? `<b><a href="${u}">${esc(r[0])}</a></b>` : `<b>${esc(r[0])}</b>`)(TV_LINK[r[0]]), esc(r[1] || ''), esc(r[2]), esc(r[3])]))}
<p class="note">Stand der Rechte: Ankündigungen vom 19. Februar 2026. Welche vier World-Series- und European-Tour-Turniere SPORT1 zeigt, ist noch nicht im Einzelnen veröffentlicht. Termine aus unserem <a href="/darts-turniere/">Turnierkalender</a>.</p>
<h2 id="dazn">DAZN: alle PDC-Turniere</h2><p>DAZN hat seinen Vertrag mit der PDC im Februar 2026 langfristig verlängert (für Deutschland, Österreich und die Schweiz). Damit zeigt DAZN weiter alle Majors, die World Series und die komplette European Tour. Neu dazu kommen die Players-Championship-Turniere der Pro Tour, die bisher nur beim PDC-eigenen Stream PDCTV liefen. DAZN ist ein Abo-Dienst; welches Abo-Paket Darts enthält, steht auf der DAZN-Seite.</p>
<h2 id="sport1">SPORT1: Premier League, Grand Slam und mehr</h2><p>SPORT1 hat über eine Unterlizenz von DAZN einen Fünf-Jahres-Vertrag geschlossen. Ab 2027 zeigt SPORT1 im Free-TV: Premier League, Grand Slam of Darts, World Masters, UK Open, World Grand Prix, Players Championship Finals, die German Darts Open, die World Series Finals sowie je vier Turniere der World Series und der European Tour. Die WM im Dezember 2026 zeigt SPORT1 nach eigener Aussage „ein letztes Mal“.</p>
<h2 id="pro7">ProSiebenSat.1 und Joyn: WM, EM, World Cup, Matchplay</h2><p>ProSiebenSat.1 überträgt ab 2027 im Free-TV und bei Joyn die Weltmeisterschaft, die Europameisterschaft, den World Cup of Darts, das World Matchplay und den German Darts Grand Prix – gemeinsam mit DAZN. Auf welchem Sender der Gruppe die Spiele laufen, steht noch nicht fest.</p>
<h2 id="wm">Läuft die Darts-WM weiter im Free-TV?</h2><p>Ja. Die laufende WM 2027 zeigt SPORT1 noch kostenlos. Ab der WM 2028 (Dezember 2027 bis Januar 2028) läuft sie im Free-TV bei ProSiebenSat.1 und im Stream bei Joyn, dazu wie bisher bei DAZN.</p>
<p>Was heute konkret läuft: <a href="/darts-heute-im-tv/">Darts heute im TV</a>. Termine: <a href="/darts-turniere/">Turnierkalender</a>, <a href="/premier-league-darts/">Premier League 2027</a>, <a href="/darts-in-deutschland/">Turniere in Deutschland</a>.</p>`;
    const faq = [['Wer überträgt Darts 2027 in Deutschland?', 'DAZN zeigt alle PDC-Turniere. Im Free-TV laufen ab 2027 Premier League, Grand Slam, World Masters, UK Open, World Grand Prix und Players Championship Finals bei SPORT1; WM, EM, World Cup und World Matchplay bei ProSiebenSat.1 und Joyn.'],
      ['Ist die Darts-WM 2027 die letzte auf SPORT1?', 'Ja. SPORT1 zeigt die WM im Dezember 2026 laut eigener Mitteilung ein letztes Mal. Ab der WM 2028 läuft sie im Free-TV bei ProSiebenSat.1/Joyn.'],
      ['Wo kann man die Premier League Darts kostenlos sehen?', 'Ab 2027 im Free-TV bei SPORT1. Alle Spieltage zeigt außerdem DAZN.'],
      ['Zeigt DAZN auch die Players Championships?', 'Ja, ab 2027 laut der Vertragsverlängerung vom Februar 2026. Bisher liefen sie nur im PDC-Stream PDCTV.']];
    mk({ url, crumb: 'Darts im TV', parent: ['Darts-Turniere', '/darts-turniere/'], title: 'Darts im TV 2027: Wer zeigt welches Turnier? DAZN, SPORT1, ProSieben | Darts aktuell',
      desc: 'Darts im TV 2027: Welcher Sender zeigt welches PDC-Turnier in Deutschland? DAZN überträgt alle, SPORT1 Premier League & Grand Slam, ProSiebenSat.1/Joyn WM, EM, World Cup und Matchplay – die Übersicht.',
      h1: 'Darts im <span>TV</span> 2027', lead: 'DAZN, SPORT1 oder ProSieben? Welcher Sender 2027 welches Darts-Turnier zeigt – und warum die WM 2028 nicht mehr bei SPORT1 läuft.', body, faq, freq: 'weekly', pri: '0.9' });
  }

  /* ---------- 4) /darts-in-deutschland/ ---------- */
  {
    const url = '/darts-in-deutschland/';
    const today = new Date().toISOString().slice(0, 10);
    const span = e => e.s === e.e ? fmtD(e.s) : `${fmtD(e.s).replace(/ \d{4}$/, '')} bis ${fmtD(e.e)}`;
    const up = DE27.filter(e => e.e >= today);
    const body = `${byline(src('pdce', 'pdceT', 'em', 'cal'))}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#termine">Termine</a><a href="#tickets">Tickets</a><a href="#european-tour">European Tour</a><a href="#em">Darts-EM Dortmund</a><a href="#world-cup">World Cup Frankfurt</a><a href="#faq">FAQ</a></div>
<p>2027 kommt die PDC so oft nach Deutschland wie selten: sechs Turniere der European Tour, der World Cup of Darts in Frankfurt, die Europameisterschaft in Dortmund – erstmals mit 48 Spielern – und ein Abend der Premier League in Berlin. Hier alle Termine mit Halle, TV-Sender und dem offiziellen Weg zu Tickets.</p>
<h2 id="termine">Alle PDC-Turniere in Deutschland 2027</h2>${tbl(['Termin', 'Turnier', 'Ort', 'TV'], up.map(e => [esc(span(e)), `<b>${esc(e.n)}</b>`, `${esc(e.c)}, ${esc(e.v)}`, esc(e.tv)]))}
<p class="note">Termine und Hallen laut PDC Europe (Stand 22.12.2026). TV laut den Rechte-Ankündigungen vom Februar 2026, Einzelheiten unter <a href="/darts-im-tv/">Darts im TV</a>.</p>
<h2 id="tickets">Wie bekommt man Tickets?</h2><ul><li><b>Offizieller Verkauf:</b> Für alle Turniere in Deutschland verkauft PDC Europe die Karten über ihre Turnierseiten auf ${a('https://pdc-europe.tv/turniere', 'pdc-europe.tv')}; der Ticketpartner ist affilitix. Alle Turniere oben waren am 22. Dezember im Verkauf.</li>
<li><b>Vorkaufsrecht:</b> Wer sich kostenlos bei „PDC Europe Family“ registriert, kommt früher an Karten (${a('https://pdc-europe.tv/tickets', 'pdc-europe.tv/tickets')}).</li>
<li><b>Preise:</b> Sie hängen von Session und Platz ab. Die Nachmittags-Sessions am Freitag sind am günstigsten, die Abende am Samstag und Sonntag mit Halbfinale und Finale am teuersten.</li>
<li><b>Vorsicht bei Zweitmarkt-Seiten:</b> Dort werden Karten oft für ein Vielfaches angeboten, und nicht jedes Ticket wird am Einlass akzeptiert.</li></ul>
<h2 id="european-tour">European Tour: sechs Stationen in Deutschland</h2><p>Die European Tour ist die Turnierserie der PDC in Europa: 15 Turniere 2027 an Wochenenden von Februar bis Oktober. Bisher spielten jeweils 48 Spieler: die besten 16 der Pro-Tour-Rangliste und Qualifikanten, darunter Spieler aus dem Gastgeberland. Ein Turnier bringt 230.000 Pfund Preisgeld, der Sieger bekommt 35.000 Pfund. Deutsche Stationen 2027: Kiel, Riesa, München, Sindelfingen, Göttingen und Leverkusen. Die übrigen Turniere sind in Krakau, Liévin (erstmals in Frankreich), Graz, Prag, Bratislava, Gent, Basel, Budapest und Maastricht. Die besten der European-Tour-Rangliste qualifizieren sich für die EM.</p>
<h2 id="em">Darts-EM 2027 in Dortmund</h2><p>Die <b>Europameisterschaft</b> (European Championship) läuft vom <b>26. bis 31. Oktober 2027 in der Westfalenhalle Dortmund</b>. Neu ist das größere Feld: <b>48 statt 32 Spieler</b> über sechs Tage – 26./27. Oktober die erste Runde, 28./29. Oktober die Runde der letzten 32, 30. Oktober das Achtelfinale, 31. Oktober Viertelfinale, Halbfinale und Finale. Das Preisgeld steigt auf 1 Million Pfund. Wie die 48 Plätze genau vergeben werden, hat die PDC noch nicht veröffentlicht; bisher qualifizierten sich die besten 32 der European-Tour-Rangliste.</p>
<p>2026 gewann Ross Smith die EM mit 11:8 gegen <a href="/spieler/martin-schindler/">Martin Schindler</a>, der als erster Deutscher ein EM-Finale erreichte. 2025 siegte <a href="/spieler/gian-van-veen/">Gian van Veen</a>. Im Free-TV läuft die EM ab 2027 bei ProSiebenSat.1/Joyn, dazu bei DAZN.</p>
<h2 id="world-cup">World Cup of Darts 2027 in Frankfurt</h2><p>Die Team-WM der Nationen findet vom <b>10. bis 13. Juni 2027 in der Eissporthalle Frankfurt</b> statt: Gruppenphase am 10. und 11. Juni, Achtelfinale am 12. Juni, Viertelfinale bis Finale am 13. Juni. Jedes Land schickt zwei Spieler, Deutschland seine zwei bestplatzierten der Weltrangliste. Free-TV: ProSiebenSat.1/Joyn.</p>
<h2 id="premier-league">Premier League in Berlin</h2><p>Am <b>11. Februar 2027</b> macht die Premier League in der Uber Arena in Berlin Station. Spielplan, Format und Spieler: <a href="/premier-league-darts/">Premier League Darts 2027</a>.</p>
<p class="co-near"><a href="/darts-turniere/">Turnierkalender</a><a href="/darts-im-tv/">Darts im TV</a><a href="/darts-preisgeld/">Preisgeld</a><a href="/spieler/#ger">Deutsche Spieler</a></p>`;
    const faq = [['Wann ist die Darts-EM 2027?', 'Vom 26. bis 31. Oktober 2027 in der Westfalenhalle Dortmund, erstmals mit 48 Spielern.'],
      ['Welche Darts-Turniere finden 2027 in Deutschland statt?', 'Die European-Tour-Turniere in Kiel, Riesa, München, Sindelfingen, Göttingen und Leverkusen, der World Cup of Darts in Frankfurt, die Europameisterschaft in Dortmund und ein Premier-League-Abend in Berlin.'],
      ['Wo kauft man Tickets für Darts-Turniere in Deutschland?', 'Offiziell über die Turnierseiten von PDC Europe (pdc-europe.tv), Ticketpartner ist affilitix. Vor Zweitmarkt-Seiten mit Aufpreis wird gewarnt.'],
      ['Wann ist der World Cup of Darts 2027?', 'Vom 10. bis 13. Juni 2027 in der Eissporthalle Frankfurt.']];
    mk({ url, crumb: 'Darts in Deutschland', parent: ['Darts-Turniere', '/darts-turniere/'], title: 'Darts in Deutschland 2027: European Tour, EM Dortmund, World Cup & Tickets | Darts aktuell',
      desc: 'Alle PDC-Turniere in Deutschland 2027: European Tour in Kiel, Riesa, München, Sindelfingen, Göttingen und Leverkusen, Darts-EM in Dortmund, World Cup in Frankfurt, Premier League Berlin – mit Hallen, TV und offiziellen Tickets.',
      h1: 'Darts in <span>Deutschland</span> 2027', lead: 'European Tour, Darts-EM in Dortmund, World Cup in Frankfurt und Premier League in Berlin: alle Termine, Hallen und wie du an offizielle Tickets kommst.', body, faq,
      ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'PDC-Turniere in Deutschland 2027', itemListElement: DE27.map((e, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'SportsEvent', name: e.n, sport: 'Darts', startDate: e.s, endDate: e.e, eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: e.v, address: { '@type': 'PostalAddress', addressLocality: e.c, addressCountry: 'DE' } }, organizer: { '@type': 'Organization', name: 'PDC Europe', url: 'https://pdc-europe.tv' }, url: e.u } })) }], freq: 'weekly', pri: '0.9' });
  }

  /* ---------- 5) /darts-preisgeld/ ---------- */
  {
    const url = '/darts-preisgeld/';
    const r = n => oom.find(x => x.rank === n);
    const k = x => x ? gbp(Math.round(Number(x.prize_k) * 1000)) : '–';
    const top10 = oom.slice(0, 10);
    const marks = [1, 16, 32, 64, 100, 128].map(n => [n, r(n)]).filter(x => x[1]);
    const ger = oom.filter(x => x.country === 'de').slice(0, 5);
    const body = `${byline(src('prize', 'em', 'eo') + ', PDC-Weltrangliste (Order of Merit)')}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#turniere">Preisgeld pro Turnier</a><a href="#verdienst">Was verdient ein Profi?</a><a href="#top10">Top 10</a><a href="#faq">FAQ</a></div>
<p>Darts ist für die Spitze ein Millionengeschäft: Seit 2026 bekommt der Weltmeister 1 Million Pfund. Für die meisten Profis sieht es anders aus. Hier das Preisgeld aller großen Turniere und was die Spieler laut Weltrangliste tatsächlich einspielen.</p>
<h2 id="turniere">Preisgeld pro Turnier 2027</h2>${tbl(['Turnier', 'Preisgeld gesamt', 'Sieger'], PRIZE.map(p => [p[3] ? `<a href="${p[3]}"><b>${esc(p[0])}</b></a>` : `<b>${esc(p[0])}</b>`, gbp(p[1]), p[2] == null ? 'noch nicht veröffentlicht' : typeof p[2] === 'string' ? esc(p[2]) : gbp(p[2])]))}
<p class="note">Beträge laut PDC-Ankündigung vom 31. März 2025 (gültig ab 2026; die PDC hat für 2027 bisher nur EM und European Open neu festgelegt). Alle Beträge in britischen Pfund; 1 Pfund entspricht etwa 1,15 bis 1,20 Euro.</p>
<h2 id="verdienst">Was verdient ein Darts-Profi?</h2><p>Die PDC-Weltrangliste (Order of Merit) ist eine Preisgeld-Rangliste: Sie zählt das Preisgeld der letzten zwei Jahre. Sie zeigt damit ziemlich genau, was die Profis an Preisgeld verdienen. Stand der Rangliste: aktuell laut <a href="/pdc-weltrangliste/">PDC-Weltrangliste</a>.</p>
${tbl(['Platz', 'Spieler', 'Preisgeld in 2 Jahren', 'pro Jahr (rund)'], marks.map(([n, x]) => [`<b>${n}</b>`, pl(x.player), k(x), gbp(Math.round(Number(x.prize_k) * 500 / 1000) * 1000)]))}
<p>Wer auf Platz 64 steht, kommt also auf deutlich weniger, als die Millionen an der Spitze vermuten lassen. Davon gehen Reisen, Hotels, Startgelder, Trainer und Steuern ab – die Profis sind selbstständig. Zusätzliches Geld kommt von Sponsoren (Dartpfeil-Hersteller, Bekleidung), Schaukämpfen und eigenen Kanälen; diese Beträge werden nicht veröffentlicht. Eine Tourkarte für zwei Jahre erspielt man sich über die Q-School oder die Challenge Tour.</p>
${ger.length ? `<h3>Die besten Deutschen</h3>${tbl(['Platz', 'Spieler', 'Preisgeld in 2 Jahren'], ger.map(x => [x.rank, pl(x.player), k(x)]))}` : ''}
<h2 id="top10">Die Top 10 nach Preisgeld</h2>${tbl(['Platz', 'Spieler', 'Preisgeld in 2 Jahren'], top10.map(x => [x.rank, pl(x.player), k(x)]))}
<p class="co-near"><a href="/darts-wm-preisgeld/">WM-Preisgeld</a><a href="/pdc-weltrangliste/">Weltrangliste</a><a href="/premier-league-darts/">Premier League</a><a href="/darts-rekorde/">Darts-Rekorde</a></p>`;
    const faq = [['Wie viel Preisgeld bekommt der Darts-Weltmeister?', '1 Million Pfund. Die WM schüttet insgesamt 5 Millionen Pfund aus.'],
      ['Was verdient ein Darts-Profi im Jahr?', marks.find(x => x[0] === 64) ? `Das hängt stark vom Platz ab. Laut Weltrangliste spielt die Nummer 1 in zwei Jahren ${k(r(1))} ein, Platz 64 ${k(r(64))} – davon gehen Reise- und Startkosten ab. Sponsorengelder kommen dazu.` : 'Das hängt stark vom Platz in der Weltrangliste ab; die Spitze verdient Millionen, viele Tourkarten-Spieler nur einen Bruchteil.'],
      ['Wie viel Preisgeld gibt es in der Premier League Darts?', '2026 insgesamt 1,25 Millionen Pfund, 350.000 Pfund für den Sieger.'],
      ['Wie viel bekommt der Sieger eines European-Tour-Turniers?', '35.000 Pfund von insgesamt 230.000 Pfund.']];
    mk({ url, crumb: 'Darts-Preisgeld', parent: ['Darts-Turniere', '/darts-turniere/'], title: 'Darts-Preisgeld 2027: Was verdient ein Darts-Profi? Alle Turniere | Darts aktuell',
      desc: 'Darts-Preisgeld 2027 pro Turnier: WM 1 Million Pfund für den Sieger, Premier League, World Matchplay, Grand Slam, EM, European Tour – und was Profis laut Weltrangliste wirklich einspielen.',
      h1: 'Darts-<span>Preisgeld</span> 2027', lead: 'Vom WM-Titel für 1 Million Pfund bis zum Pro-Tour-Turnier: das Preisgeld aller großen Turniere und was ein Darts-Profi wirklich verdient.', body, faq, freq: 'weekly' });
  }

  /* ---------- 6) /darts-rekorde/ ---------- */
  {
    const url = '/darts-rekorde/';
    const t = out.topAvg || [];
    const body = `${byline(src('avg', 'wmWiki', 'gwr', 'plWiki'))}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#average">Average</a><a href="#wm">WM-Rekorde</a><a href="#titel">Titel</a><a href="#wm2027">WM 2027</a><a href="#faq">FAQ</a></div>
<h2 id="average">Höchster Average</h2><ul>
<li><b>Höchster TV-Average:</b> ${pl('Michael van Gerwen')} spielte am 25. Februar 2016 in der Premier League in Aberdeen gegen ${pl('Michael Smith')} einen Average von <b>123,40</b> – bis heute der höchste Wert in einem Fernsehspiel (auch von Guinness World Records geführt).</li>
<li><b>Höchster Average auf der Pro Tour:</b> ${pl('Gary Anderson')} kam 2024 beim Players Championship 15 auf <b>123,83</b> – nicht im Fernsehen, sondern im Stream.</li>
<li><b>Höchster WM-Average:</b> Michael van Gerwen mit <b>114,05</b> im Halbfinale 2017 gegen Raymond van Barneveld.</li>
<li><b>Höchster Average in einem WM-Finale:</b> Phil Taylor mit 110,94 im Finale 2009.</li></ul>
<p>Zur Einordnung: Ein Average über 100 gilt bei Profis als sehr stark, Hobbyspieler liegen meist zwischen 30 und 60. Was der Wert bedeutet, steht unter <a href="/darts-begriffe/">Darts-Begriffe</a>.</p>
<h2 id="wm">WM-Rekorde</h2>${tbl(['Rekord', 'Wert', 'Wer, wann'], [
  ['Meiste 180er bei einer WM', '83', `${pl('Michael Smith')}, WM 2022`],
  ['Meiste 180er eines Spielers in einem WM-Spiel', '24', `${pl('Peter Wright')} (Halbfinale 2022) und Michael Smith (Finale 2022)`],
  ['Meiste 180er in einem WM-Spiel (beide)', '42', `Gary Anderson (22) und Michael van Gerwen (20), Finale 2017`],
  ['<a href="/neun-darter/">Neun-Darter</a> bei PDC-Weltmeisterschaften', '16', 'der erste von Raymond van Barneveld 2009 (Viertelfinale gegen Jelle Klaasen)'],
  ['Neun-Darter in einem WM-Finale', '2', 'Adrian Lewis (2011) und Michael Smith (2023)'],
  ['Jüngster Weltmeister', '17 Jahre, 347 Tage', `${pl('Luke Littler')}, 3. Januar 2025 (7:3 gegen Michael van Gerwen)`],
  ['Meiste WM-Titel (PDC)', '14', 'Phil Taylor; mit zwei BDO-Titeln insgesamt 16']])}
<p class="note">Rekorde laut Wikipedia (Stand nach der WM 2026). Was bei der laufenden WM 2027 dazukommt, tragen wir nach dem Turnier nach.</p>
<h2 id="titel">Rekordsieger der großen Turniere</h2><ul>
<li><b>WM:</b> Phil Taylor, 14 PDC-Titel – alle Sieger unter <a href="/darts-weltmeister/">Darts-Weltmeister</a>.</li>
<li><b>Premier League:</b> Michael van Gerwen, 7 Titel, vor Phil Taylor mit 6 – alle Sieger unter <a href="/premier-league-darts/#sieger">Premier League Darts</a>.</li>
<li><b>Preisgeld:</b> Seit 2026 gibt es für den WM-Titel 1 Million Pfund – mehr unter <a href="/darts-preisgeld/">Darts-Preisgeld</a>.</li></ul>
<h2 id="wm2027">Bestwerte der WM 2027</h2>${t.length ? `<p>Die höchsten Averages der laufenden WM (${out.statsN} von ${out.doneN} Spielen mit Statistik):</p>${tbl(['Spieler', 'Average', 'Gegner', 'Runde'], t.slice(0, 5).map(e => [pl(e[0]), `<b>${num(e[2].average)}</b>`, pl(e[1]), esc(e[3].round)]))}<p>Alle Bestwerte, auch 180er und Finishes: <a href="/darts-wm-2027/#rekorde">WM 2027: Bilanz</a>.</p>` : '<p>Die Bestwerte der WM 2027 erscheinen hier, sobald Spielstatistiken vorliegen.</p>'}
<p class="co-near"><a href="/darts-weltmeister/">Alle Weltmeister</a><a href="/darts-wm-2027/">WM 2027</a><a href="/darts-preisgeld/">Preisgeld</a><a href="/neun-darter/">Neun-Darter</a><a href="/darts-tipps/">Besser werden</a></p>`;
    const faq = [['Was ist der höchste Average im Darts?', 'Im Fernsehen 123,40 von Michael van Gerwen (Premier League 2016 gegen Michael Smith). Auf der Pro Tour spielte Gary Anderson 2024 sogar 123,83.'],
      ['Was ist der höchste Average bei einer Darts-WM?', '114,05 von Michael van Gerwen im WM-Halbfinale 2017 gegen Raymond van Barneveld.'],
      ['Wer hat die meisten 180er bei einer WM geworfen?', 'Michael Smith mit 83 bei der WM 2022.'],
      ['Wie viele Neun-Darter gab es bei der Darts-WM?', 'Bei PDC-Weltmeisterschaften bis einschließlich 2026 insgesamt 16, der erste 2009 von Raymond van Barneveld.'],
      ['Wer ist der jüngste Darts-Weltmeister?', 'Luke Littler, 2025 mit 17 Jahren und 347 Tagen.']];
    mk({ url, crumb: 'Darts-Rekorde', parent: ['Darts-Turniere', '/darts-turniere/'], title: 'Darts-Rekorde: höchster Average, meiste 180er, Neun-Darter & Titel | Darts aktuell',
      desc: 'Die wichtigsten Darts-Rekorde: höchster TV-Average (123,40, van Gerwen), höchster WM-Average, meiste 180er bei einer WM, Neun-Darter, jüngster Weltmeister, Rekordsieger – plus die Bestwerte der WM 2027.',
      h1: 'Darts-<span>Rekorde</span>', lead: 'Höchster Average, meiste 180er, Neun-Darter und Rekordtitel – die Bestmarken des Profi-Darts, belegt und mit den Bestwerten der laufenden WM.', body, faq });
  }

  /* ---------- 6b) /neun-darter/ (23.12.2026, Suchbegriff „Neun-Darter“) ----------
     Wege und Anzahl sind gerechnet (keine Fremddaten); WM-Fakten wie auf /darts-rekorde/ (Wikipedia, Stand nach der WM 2026). */
  {
    const url = '/neun-darter/';
    const SEG = []; for (let n = 1; n <= 20; n++) SEG.push(['S' + n, n], ['D' + n, 2 * n], ['T' + n, 3 * n]); SEG.push(['25', 25], ['Bull', 50]);
    const memo = new Map();
    const ways = (rem, k) => { if (k === 0) return rem === 0 ? 1 : 0; const key = rem * 10 + k; if (memo.has(key)) return memo.get(key); let s = 0; for (const [, v] of SEG) if (v <= rem) s += ways(rem - v, k - 1); memo.set(key, s); return s; };
    const DBL = SEG.filter(([n]) => n[0] === 'D' || n === 'Bull');
    const byD = DBL.map(([n, v]) => [n, v, ways(501 - v, 8)]).filter(x => x[2]);
    const total = byD.reduce((s, x) => s + x[2], 0);
    const dName = n => n === 'Bull' ? 'Bull (50)' : `Doppel ${n.slice(1)}`;
    // Alle Wege für die letzten drei Pfeile nach zwei 180ern (Rest 141): zwei beliebige Pfeile + Doppel, Reihenfolge der ersten beiden egal
    const r141 = []; const seen = new Set();
    for (const [d, dv] of DBL) for (const [a1, v1] of SEG) for (const [a2, v2] of SEG) {
      if (v1 + v2 + dv !== 141 || v1 < v2 || (v1 === v2 && a1 > a2)) continue;
      const k = [a1, a2, d].join(' '); if (!seen.has(k)) { seen.add(k); r141.push([a1, a2, d]); }
    }
    r141.sort((x, y) => (SEG.find(s => s[0] === y[0])[1] - SEG.find(s => s[0] === x[0])[1]) || x[2].localeCompare(y[2]));
    const lbl = n => n === '25' ? 'Single-Bull (25)' : n === 'Bull' ? 'Bull' : ({ S: 'Single ', D: 'Doppel ', T: 'Triple ' })[n[0]] + n.slice(1);
    const pct = x => (x / total * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' %';
    const body = `${byline(src('ndf', 'wmWiki') + ', Wege und Anzahl: eigene Berechnung', '23. Dezember 2026')}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#was">Was ist das?</a><a href="#wege">Die Wege</a><a href="#anzahl">Wie viele?</a><a href="#wm">Bei der WM</a><a href="#faq">FAQ</a></div>
<h2 id="was">Was ist ein Neun-Darter?</h2>
<p>Ein Leg im Standardspiel 501 beginnt bei 501 Punkten und muss mit einem Doppel beendet werden (Double Out). Ein einzelner Pfeil bringt höchstens 60 Punkte (Triple 20). Nach acht Pfeilen sind also maximal 480 Punkte weg – der neunte Pfeil muss ein Doppel sein, das den Rest genau trifft. Weniger als neun Pfeile gehen nicht. Ein Leg mit genau neun Pfeilen heißt <b>Neun-Darter</b> (englisch „nine-darter“ oder „nine-dart finish“): das perfekte Leg.</p>
<p>Wer einen Neun-Darter wirft, spielt in diesem Leg einen Drei-Dart-Average von <b>167</b> (501 Punkte geteilt durch drei Aufnahmen) – mehr geht in einem Leg nicht. Was der Average genau misst, steht unter <a href="/darts-begriffe/">Darts-Begriffe</a>.</p>
<h2 id="wege">So wirft man einen Neun-Darter</h2>
<p>Der klassische Weg sind zwei Aufnahmen mit 180 Punkten (sechsmal Triple 20) und danach ein Finish über <b>141</b> mit den letzten drei Pfeilen, meist Triple 20, Triple 19, Doppel 12. Es geht aber auch anders, zum Beispiel 180, 171 (dreimal Triple 19) und 150 (Triple 20, Triple 20, Doppel 15).</p>
<h3>Alle Wege für die 141 nach zwei 180ern</h3>
${tbl(['Pfeil 7', 'Pfeil 8', 'Pfeil 9 (Doppel)'], r141.map(([a1, a2, d]) => [lbl(a1), lbl(a2), `<b>${lbl(d)}</b>`]))}
<p>Die beiden Pfeile vor dem Doppel lassen sich natürlich auch in umgekehrter Reihenfolge werfen. Welcher Weg für jede Restzahl am sichersten ist, zeigt die <a href="/checkout-rechner/">Checkout-Tabelle</a> – für die 141 direkt unter <a href="/checkout-rechner/141/">Checkout 141</a>.</p>
<h2 id="anzahl">Wie viele Neun-Darter gibt es?</h2>
<p>Wir haben alle Möglichkeiten durchgerechnet: Zählt man jede Reihenfolge der neun Pfeile einzeln (Triple 20 – Triple 19 ist etwas anderes als Triple 19 – Triple 20), gibt es genau <b>${total.toLocaleString('de-DE')}</b> verschiedene Neun-Darter. Beendet werden kann er nur auf ${byD.length} Feldern:</p>
${tbl(['Letzter Pfeil', 'Rest vor Pfeil 9', 'Wurffolgen', 'Anteil'], byD.map(([n, v, w]) => [dName(n), String(v), w.toLocaleString('de-DE'), pct(w)]), '', false)}
<p>Dass so viele Wege auf Bull enden, hat einen einfachen Grund: Dann müssen die acht Pfeile davor nur 451 Punkte bringen, was viel Spielraum lässt. Bei Doppel 12 dagegen müssen sieben der acht Pfeile Triple 20 sein und einer Triple 19 – das ergibt nur acht Reihenfolgen.</p>
<h2 id="wm">Neun-Darter bei der Darts-WM</h2><ul>
<li><b>16 Neun-Darter</b> gab es bei PDC-Weltmeisterschaften bis einschließlich 2026.</li>
<li>Den <b>ersten</b> warf ${pl('Raymond van Barneveld')} 2009 im Viertelfinale gegen Jelle Klaasen.</li>
<li><b>In einem WM-Finale</b> gelang er bisher zweimal: ${pl('Adrian Lewis')} 2011 und ${pl('Michael Smith')} 2023.</li>
<li>Den ersten Neun-Darter, der live im Fernsehen lief, warf John Lowe 1984 beim World Matchplay – die Prämie lag bei 102.000 Pfund.</li></ul>
<p>Ob bei der laufenden WM 2027 einer dazukommt, steht in den <a href="/news/">Darts-News</a> und bei den <a href="/darts-wm-ergebnisse/">WM-Ergebnissen</a>. Weitere Bestmarken wie der höchste Average und die meisten 180er stehen unter <a href="/darts-rekorde/">Darts-Rekorde</a>.</p>
<p class="co-near"><a href="/darts-rekorde/">Darts-Rekorde</a><a href="/checkout-rechner/">Checkout-Tabelle</a><a href="/darts-begriffe/">Darts-Begriffe</a><a href="/darts-weltmeister/">Alle Weltmeister</a></p>`;
    const faq = [['Was ist ein Neun-Darter?', 'Ein Leg über 501 Punkte mit der Mindestzahl von neun Pfeilen, beendet auf einem Doppel. Schneller kann man ein Leg nicht gewinnen, deshalb gilt der Neun-Darter als perfektes Leg.'],
      ['Wie wirft man einen Neun-Darter?', 'Klassisch mit zweimal 180 (sechsmal Triple 20) und dann 141, zum Beispiel Triple 20, Triple 19, Doppel 12. Andere Wege sind etwa 180, 171 und 150.'],
      ['Wie viele Möglichkeiten gibt es für einen Neun-Darter?', `${total.toLocaleString('de-DE')}, wenn jede Reihenfolge der Pfeile einzeln zählt. Der letzte Pfeil ist immer Doppel 12, 15, 17, 18, 20 oder Bull.`],
      ['Wie viele Neun-Darter gab es bei der Darts-WM?', 'Bei PDC-Weltmeisterschaften bis einschließlich 2026 insgesamt 16. Der erste gelang Raymond van Barneveld 2009, im Finale trafen Adrian Lewis (2011) und Michael Smith (2023).'],
      ['Welcher Average ergibt sich bei einem Neun-Darter?', '167 Punkte pro Aufnahme: 501 Punkte geteilt durch drei Aufnahmen mit je drei Pfeilen.']];
    if (byD.map(x => x[0]).join() !== 'D12,D15,D17,D18,D20,Bull') console.warn('Neun-Darter: unerwartete Doppel', byD.map(x => x[0]).join());
    mk({ url, crumb: 'Neun-Darter', parent: ['Darts-Rekorde', '/darts-rekorde/'], title: 'Neun-Darter: das perfekte Leg – alle Wege & WM-Neun-Darter | Darts aktuell',
      desc: `Was ist ein Neun-Darter? Das perfekte Leg über 501 mit neun Pfeilen: der klassische Weg 180, 180, 141, alle ${total.toLocaleString('de-DE')} Wurffolgen und die Neun-Darter bei der WM.`,
      h1: 'Der <span>Neun-Darter</span>', lead: 'Neun Pfeile, 501 Punkte, kein Wurf daneben: wie das perfekte Leg funktioniert, welche Wege es gibt und wie oft es bei der WM gelang.', body, faq, mod: '2026-12-23', pri: '0.7' });
  }

  /* ---------- 7) Weiterleitungen für gelöschte News ---------- */
  {
    const OUT = c.OUT;
    let n = 0;
    for (const [slug, to] of Object.entries(GONE)) {
      const dir = path.join(OUT, 'news', slug);
      if (fs.existsSync(path.join(dir, 'index.html'))) continue; // Artikel gibt es (wieder) → nicht überschreiben
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><title>Weitergeleitet | Darts aktuell</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><p>Dieser Artikel ist nicht mehr online. Weiter zu <a href="${to}">${SITE.replace('https://', '')}${to}</a>.</p></body></html>\n`);
      n++;
    }
    console.log(`Runde 4: ${n} Weiterleitungen für alte News-Adressen`);
  }
  console.log(`Runde 4: WM-Archiv (${S.champ ? 'Weltmeister ' + S.champ : 'WM läuft, noindex'}), Premier League, Darts im TV, Darts in Deutschland, Preisgeld, Rekorde`);
  return out;
}

/* ---------- Nach dem Finale: WM-Seiten umschalten (gleiche Adressen) + Ausblick-Box ---------- */
export function wmNachher({ OUT, S, esc, slugify }) {
  const rd = f => { const p = path.join(OUT, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
  const wr = (f, h) => fs.writeFileSync(path.join(OUT, f), h);
  const setMeta = (h, title, desc) => h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`).replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`).replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  const afterHero = (h, box) => { const i = h.indexOf('<section class="hero band">'); if (i < 0) return null; const j = h.indexOf('</div></section>', i); return j < 0 ? null : h.slice(0, j + 16) + box + h.slice(j + 16); };
  const ahead = `<p><b>Wie geht es weiter?</b> Die <a href="/premier-league-darts/">Premier League Darts 2027</a> startet am 4. Februar, am 11. Februar ist sie in Berlin. Dazu: <a href="/darts-in-deutschland/">Turniere in Deutschland</a> und <a href="/darts-im-tv/">wer 2027 was im TV zeigt</a>.</p>`;
  let n = 0;
  if (S.champ) {
    const nx = S.next ? `Die Darts-WM 2028 läuft vom ${fmtD(S.next.start)} bis ${fmtD(S.next.end || S.next.start)}.` : 'Die nächste WM (2028) beginnt im Dezember 2027 im Ally Pally; die Termine folgen.';
    const box = `<section class="band"><div class="wrap"><div class="mt-result"><h2>Weltmeister 2027: <a href="/spieler/${slugify(S.champ)}/">${esc(S.champ)}</a></h2><p>${esc(S.champ)} gewinnt das Finale am 3. Januar 2027 mit <b>${esc(S.score)}</b> gegen ${esc(S.ru)}. Finale, Weg zum Titel und Bestwerte: <a href="/darts-wm-2027/">Darts-WM 2027: die Bilanz</a>. ${esc(nx)}</p>${ahead}</div></div></section>`;
    const P = [
      ['darts-wm/index.html', `Darts-WM 2027: Weltmeister ${S.champ} – Ergebnis, Finale & alle Spiele | Darts aktuell`, `Darts-WM 2027 Ergebnis: ${S.champ} ist Weltmeister (${S.score} gegen ${S.ru}). Alle Spiele, Turnierbaum, Ergebnisse und Ausblick auf die WM 2028.`],
      ['darts-wm-ergebnisse/index.html', `Darts-WM 2027 Ergebnis: ${S.champ} ist Weltmeister – alle Resultate | Darts aktuell`, `Alle Ergebnisse der Darts-WM 2027: ${S.champ} gewinnt das Finale ${S.score} gegen ${S.ru}. Alle Runden, alle Resultate, das Abschneiden der Deutschen.`],
      ['darts-wm-spielplan/index.html', `Darts-WM Spielplan: WM 2027 mit allen Ergebnissen, Ausblick WM 2028 | Darts aktuell`, `Der Spielplan der Darts-WM 2027 mit allen Ergebnissen bis zum Finale (${S.champ} – ${S.ru} ${S.score}) und was zur WM 2028 im Dezember 2027 schon feststeht.`],
      ['darts-wm-turnierbaum/index.html', `Darts-WM 2027 Turnierbaum: alle Ergebnisse bis zum Finale | Darts aktuell`, `Der komplette Turnierbaum der Darts-WM 2027 mit allen Ergebnissen: ${S.champ} gewinnt das Finale ${S.score} gegen ${S.ru}.`]];
    for (const [f, t, d] of P) { let h = rd(f); if (!h) continue; h = setMeta(h, t, d); const h2 = afterHero(h, box); if (h2) { wr(f, h2.replace('11. Dezember 2026 bis 3. Januar 2027 im Alexandra Palace, London. Wähle deinen Bereich.', `Weltmeister 2027: ${esc(S.champ)}. Alle Spiele, Ergebnisse und der Ausblick auf die WM 2028.`)); n++; } else console.warn('WM-Umschaltung: Kopfbereich nicht gefunden in', f); }
  } else {
    // vor dem Finale: Ausblick-Box nur auf der WM-Übersicht
    const f = 'darts-wm/index.html', h = rd(f);
    // unter den Kacheln statt ganz oben: während der laufenden WM ist der Premier-League-Hinweis nicht das Wichtigste (23.12.2026)
    const hook = '<h2 style="margin-top:34px">';
    if (h) { const h2 = h.includes(hook) ? h.replace(hook, `${ahead.replace('<p>', '<p class="note" style="margin-top:22px">')}${hook}`) : afterHero(h, `<section class="band"><div class="wrap">${ahead.replace('<p>', '<p class="note">')}</div></section>`); if (h2) { wr(f, h2); n++; } else console.warn('WM-Übersicht: Kopfbereich nicht gefunden'); }
  }
  console.log(`Runde 4: WM-Seiten ${S.champ ? 'auf Weltmeister ' + S.champ + ' umgestellt' : 'mit Ausblick'} (${n})`);
}
