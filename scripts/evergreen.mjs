// Evergreen-Seiten (nur Deutsch, 22.12.2026): Weltmeister-Liste, Turnierkalender, Darts-Begriffe, Darts-Spiele
// sowie Steckbriefe für die deutschen Spieler und die Top-Stars (werden in die Spielerseiten eingebaut).
// Fakten geprüft gegen Wikipedia (Liste der WM-Finals, Spielerartikel) und die WDF-Regeln; Stand Dezember 2026.

const STAND = 'Dezember 2026';
const tbl = (head, rows, cls = '') => `<table class="stack rg-t${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${String(head[i]).replace(/<[^>]+>/g, '')}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const byline = src => `<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a>, Stand: ${STAND}${src ? `. Quellen: ${src}` : ''}</p>`;

/* ---------- Steckbriefe ---------- */
import { BIO_EXTRA } from './bio-extra.mjs';
import { R6_LINKS } from './runde6.mjs';
export const BIO = {
  'gabriel-clemens': { born: '1983-08-16', bornTxt: '16. August 1983', place: 'Saarlouis', nick: '„The German Giant“, „Gaga“', home: 'Saarwellingen (Saarland)', since: 'PDC-Tourkarte seit 2018 (über die Q-School)', wiki: 'https://de.wikipedia.org/wiki/Gabriel_Clemens',
    best: ['WM-Halbfinale 2023 – als erster Deutscher im WM-Viertel- und Halbfinale (2:6 gegen Michael Smith)', 'Players Championship 24 (2026): erster Pro-Tour-Titel', 'WM 2026: erster Deutscher mit einem Average über 100 bei einer WM', 'Zwei Neun-Darter auf der Pro Tour 2021'],
    txt: 'Clemens wechselte 2018 vom Verband BDO zur PDC und ist seitdem einer der bekanntesten deutschen Dartspieler. Sein größter Erfolg ist das WM-Halbfinale 2023, mit dem er Darts-Geschichte für Deutschland schrieb.' },
  'martin-schindler': { born: '1996-08-16', bornTxt: '16. August 1996', place: 'Strausberg', nick: '„The Wall“', home: 'Rodgau (Hessen)', since: 'PDC-Tourkarte seit 2017 (über die Q-School)', wiki: 'https://de.wikipedia.org/wiki/Martin_Schindler',
    best: ['Sieger der Players Championship Finals 2026 (11:8 im Finale gegen Kevin Doets)', 'Finalist der Europameisterschaft 2026 (gegen Ross Smith)', 'European Tour: International Darts Open 2024, Swiss Darts Trophy 2024, Austrian Darts Open 2025', 'Vor der WM 2027 war die 3. Runde (2023, 2024, 2026) sein bestes WM-Ergebnis'],
    txt: 'Schindler beendete das Jahr 2026 als bester Deutscher der Weltrangliste. 2026 gewann er mit den Players Championship Finals sein erstes großes TV-Turnier und stand im Finale der Europameisterschaft.' },
  'ricardo-pietreczko': { born: '1994-10-20', bornTxt: '20. Oktober 1994', place: 'Berlin', nick: '„Pikachu“', home: 'Laatzen (Niedersachsen)', since: 'PDC-Tourkarte seit 2022 (über die Q-School)', wiki: 'https://de.wikipedia.org/wiki/Ricardo_Pietreczko',
    best: ['European Tour: German Darts Championship 2023', 'Vor der WM 2027: Achtelfinale bei der WM 2025 als bestes WM-Ergebnis'],
    txt: 'Den Spitznamen „Pikachu“ bekam Pietreczko, weil sein Nachname bei einem Turnier falsch verstanden wurde. Mit dem Sieg bei der German Darts Championship 2023 holte er seinen ersten Titel auf der European Tour.' },
  'max-hopp': { born: '1996-08-20', bornTxt: '20. August 1996', place: 'Wiesbaden', nick: '„Maximiser“', home: 'Idstein (Hessen)', since: 'auf der PDC-Tour seit 2012, erste WM 2013', wiki: 'https://de.wikipedia.org/wiki/Max_Hopp_(Dartspieler)',
    best: ['PDC-Jugendweltmeister 2015 (6:5 gegen Nathan Aspinall)', 'Erster Deutscher mit einem Pro-Tour-Sieg (Players Championship 19, 2018)', 'European Tour: German Darts Open 2018', 'Halbfinale der Europameisterschaft 2018 – erster Deutscher in einem Major-Halbfinale', 'Beste WM-Ergebnisse vor 2027: 3. Runde 2019 und 2020'],
    txt: 'Hopp war der erste große deutsche Darts-Hoffnungsträger: Jugendweltmeister, erster deutscher Pro-Tour-Sieger und erster Deutscher in einem Major-Halbfinale.' },
  'luke-littler': { born: '2007-01-21', bornTxt: '21. Januar 2007', place: null, nick: '„The Nuke“', home: 'Warrington (England)', since: 'PDC-Profi seit 2024', wiki: 'https://de.wikipedia.org/wiki/Luke_Littler',
    best: ['Weltmeister 2025 und 2026, WM-Finalist 2024 (4:7 gegen Luke Humphries)', 'Jüngster Weltmeister der Darts-Geschichte (2025, mit 17 Jahren)', 'Premier League 2024 und 2026', 'World Matchplay 2025 und 2026, UK Open 2025 und 2026, World Grand Prix 2025', 'Grand Slam 2024 und 2025, Players Championship Finals 2025, World Masters 2026', 'World Cup of Darts 2026 (mit Luke Humphries)'],
    txt: 'Littler stand schon bei seiner ersten WM 2024 mit 16 Jahren im Finale und hat seitdem fast alle großen Titel gewonnen. Bei der WM 2027 geht er als Titelverteidiger auf den Hattrick.' },
  'luke-humphries': { born: '1995-02-11', bornTxt: '11. Februar 1995', place: 'Newbury', nick: '„Cool Hand Luke“', home: 'Crewe (England)', since: '', wiki: 'https://de.wikipedia.org/wiki/Luke_Humphries',
    best: ['Weltmeister 2024 (7:4 im Finale gegen Luke Littler)', 'Premier League 2025', 'World Grand Prix 2023 und 2026, Grand Slam 2023, World Matchplay 2024', 'Players Championship Finals 2023 und 2024, World Masters 2025', 'World Cup of Darts 2024 (mit Michael Smith) und 2026 (mit Luke Littler)'],
    txt: 'Humphries ist neben Littler der Spieler der letzten Jahre: Weltmeister 2024 und Sieger fast aller großen TV-Turniere.' },
  'michael-van-gerwen': { born: '1989-04-25', bornTxt: '25. April 1989', place: 'Boxtel', nick: '„Mighty Mike“ (MVG)', home: 'Vlijmen (Niederlande)', since: '', wiki: 'https://de.wikipedia.org/wiki/Michael_van_Gerwen',
    best: ['Weltmeister 2014, 2017 und 2019; dazu WM-Finals 2013, 2020, 2023 und 2025', 'Premier League: 7 Titel (2013, 2016–2019, 2022, 2023)', 'World Grand Prix 6×, Players Championship Finals 7×, Europameister 4×', 'World Matchplay, Grand Slam und UK Open je 3×', 'Jüngster Sieger der BDO World Masters (2006, mit 17)'],
    txt: 'Van Gerwen hat das Darts der 2010er-Jahre geprägt. 2014 wurde er mit 24 Jahren der damals jüngste Weltmeister – ein Rekord, den inzwischen Luke Littler hält.' },
  // Runde 3 (22.12.2026): Top-Spieler und weitere Deutsche, Fakten aus de- und en-Wikipedia (Quelltext geprüft)
  'michael-smith': { born: '1990-09-18', bornTxt: '18. September 1990', place: 'St Helens (England)', nick: '„Bully Boy“', home: 'St Helens (England)', since: 'PDC-Tourkarte seit 2011', wiki: 'https://de.wikipedia.org/wiki/Michael_Smith_(Dartspieler)',
    best: ['Weltmeister 2023 (Finale 7:4 gegen Michael van Gerwen)', 'WM-Finalist 2019 (3:7 gegen Michael van Gerwen) und 2022 (5:7 gegen Peter Wright)', 'Grand Slam of Darts 2022 (Finale 16:5 gegen Nathan Aspinall)', 'World Cup of Darts 2024 mit Luke Humphries für England (10:6 gegen Österreich)', 'Finale Premier League 2018 und World Matchplay 2019'],
    txt: 'Der Engländer gewann 2023 im dritten Anlauf die PDC-Weltmeisterschaft und stand im Verlauf der Saison 2023 auf Platz 1 der Weltrangliste. Im WM-Finale 2023 gelang ihm ein Neun-Darter, der als eines der besten Legs der Dartsgeschichte gilt.' },
  'gerwyn-price': { born: '1985-03-07', bornTxt: '7. März 1985', place: 'Markham (Wales)', nick: '„The Iceman“, „Gezzy“', home: 'Markham (Wales)', since: 'PDC-Tourkarte seit 2014', wiki: 'https://de.wikipedia.org/wiki/Gerwyn_Price',
    best: ['Weltmeister 2021 (Finale 7:3 gegen Gary Anderson), erster walisischer PDC-Weltmeister', 'Grand Slam of Darts 2018, 2019, 2021 und 2026', 'World Grand Prix 2020 (Finale 5:2 gegen Dirk van Duijvenbode)', 'World Cup of Darts 2020 und 2023 mit Jonny Clayton für Wales', 'Finale World Matchplay 2022 und 2026 (2026: 9:18 gegen Luke Littler)'],
    txt: 'Der frühere Rugbyprofi aus Wales wechselte 2014 zur PDC und stand zwischen 2021 und 2022 dreimal auf Platz 1 der Weltrangliste. Seinen Spitznamen „The Iceman“ trug er schon als Rugbyspieler.' },
  'peter-wright': { born: '1970-03-10', bornTxt: '10. März 1970', place: 'Livingston (Schottland)', nick: '„Snakebite“', home: 'Mendham (England)', since: 'PDC-Tourkarte seit 2011 (volles PDC-Programm seit 2008)', wiki: 'https://de.wikipedia.org/wiki/Peter_Wright_(Dartspieler)',
    best: ['Weltmeister 2020 (Finale 7:3 gegen Michael van Gerwen) und 2022 (Finale 7:5 gegen Michael Smith)', 'WM-Finalist 2014 (4:7 gegen Michael van Gerwen)', 'World Matchplay 2021, UK Open 2017 und Masters 2020', 'Europameister 2020 und 2023, Players Championship Finals 2021', 'World Cup of Darts 2019 (mit Gary Anderson) und 2021 (mit John Henderson) für Schottland'],
    txt: 'Der Schotte ist zweifacher PDC-Weltmeister und war 2022 als erster Schotte die Nummer 1 der PDC-Rangliste. Bekannt ist er für seine bunten Bühnenoutfits und Irokesenfrisuren.' },
  'rob-cross': { born: '1990-09-21', bornTxt: '21. September 1990', place: 'Pembury (England)', nick: '„Voltage“', home: 'Hastings (England)', since: 'PDC-Tourkarte seit 2017', wiki: 'https://de.wikipedia.org/wiki/Rob_Cross',
    best: ['Weltmeister 2018 (Finale 7:2 gegen Phil Taylor) in seinem ersten Profijahr', 'World Matchplay 2019 (Finale 18:13 gegen Michael Smith)', 'Europameister 2019 (11:6 gegen Gerwyn Price) und 2021 (11:8 gegen Michael van Gerwen)', 'Finale Premier League 2019, Grand Slam of Darts 2023 und Masters 2023'],
    txt: 'Der Engländer gewann die PDC-Weltmeisterschaft 2018 weniger als ein Jahr nach seinem Wechsel ins Profilager und schlug dabei im Finale Phil Taylor. In der Weltrangliste kam er 2018 und 2019 bis auf Platz 2.' },
  'stephen-bunting': { born: '1985-04-09', bornTxt: '9. April 1985', place: 'Liverpool (England)', nick: '„The Bullet“', home: 'St Helens (England)', since: 'Wechsel von der BDO zur PDC 2014', wiki: 'https://de.wikipedia.org/wiki/Stephen_Bunting',
    best: ['BDO-Weltmeister 2014 (Finale 7:4 gegen Alan Norris)', 'Masters 2024 (Finale 11:7 gegen Michael van Gerwen), sein erster PDC-Majortitel', 'BDO World Masters 2012 und 2013', 'Halbfinale PDC-Weltmeisterschaft 2021 und 2025'],
    txt: 'Der Engländer wurde 2014 Weltmeister der BDO und wechselte wenige Tage danach zur PDC. Dort gewann er 2024 das Masters und erreichte 2025 Platz 4 der Weltrangliste.' },
  'josh-rock': { born: '2001-04-13', bornTxt: '13. April 2001', place: 'Antrim (Nordirland)', nick: '„Rocky“', home: 'Broughshane (Nordirland)', since: 'PDC-Tourkarte seit 2022', wiki: 'https://de.wikipedia.org/wiki/Josh_Rock',
    best: ['World Cup of Darts 2025 mit Daryl Gurney für Nordirland', 'PDC-Juniorenweltmeister 2022 (Finale 6:1 gegen Nathan Girvan)', 'Halbfinale World Matchplay 2025 und UK Open 2025 und 2026', 'WM-Achtelfinale 2023 und 2026'],
    txt: 'Der Nordire holte sich 2022 über die Q-School die Tourkarte und wurde im selben Jahr Juniorenweltmeister. 2026 spielte er erstmals in der Premier League und kam in der Weltrangliste bis auf Platz 7.' },
  'gian-van-veen': { born: '2002-04-23', bornTxt: '23. April 2002', place: 'Poederoijen (Niederlande)', nick: '„The Giant“', home: 'Poederoijen (Niederlande)', since: 'PDC-Tourkarte seit 2023', wiki: 'https://de.wikipedia.org/wiki/Gian_van_Veen',
    best: ['WM-Finalist 2026 (1:7 gegen Luke Littler)', 'Europameister 2025 (Finale gegen Luke Humphries), sein erster PDC-Majortitel', 'Finale Grand Slam of Darts 2026', 'Finale World Cup of Darts 2026 mit Michael van Gerwen', 'PDC-Juniorenweltmeister 2024 und 2025'],
    txt: 'Der Niederländer (eigentlich Pieter Gerard van Veen) wurde zweimal in Folge Juniorenweltmeister und erreichte bei der WM 2026 das Finale. Danach löste er Michael van Gerwen als niederländische Nummer 1 ab; aktuell ist er Zweiter der Weltrangliste.' },
  'danny-noppert': { born: '1990-12-31', bornTxt: '31. Dezember 1990', place: 'Joure (Niederlande)', nick: '„The Freeze“', home: 'Joure (Niederlande)', since: 'Wechsel von der BDO zur PDC 2018 (Tourkarte seit 2018)', wiki: 'https://de.wikipedia.org/wiki/Danny_Noppert',
    best: ['UK Open 2022 (Finale 11:10 gegen Michael Smith), sein erster PDC-Majortitel', 'Finalist BDO-Weltmeisterschaft 2017', 'Finale World Series of Darts Finals 2019', 'Halbfinale World Matchplay 2022, Grand Slam of Darts 2025 und World Masters 2025', 'Beste PDC-WM: 3. Runde 2020, 2021, 2022 und 2023'],
    txt: 'Der Friese stand 2017 im Finale der BDO-Weltmeisterschaft und wechselte 2018 zur PDC. 2025 erreichte er mit Platz 6 seine beste Weltranglistenposition.' },
  'nathan-aspinall': { born: '1991-07-15', bornTxt: '15. Juli 1991', place: 'Stockport (England)', nick: '„The Asp“', home: 'Stockport (England)', since: 'PDC-Tourkarte 2015–2016 und seit 2018', wiki: 'https://de.wikipedia.org/wiki/Nathan_Aspinall',
    best: ['World Matchplay 2023 (Finale 18:6 gegen Jonny Clayton)', 'UK Open 2019 (Finale 11:5 gegen Rob Cross)', 'Halbfinale PDC-Weltmeisterschaft 2019 und 2020', 'Finale Premier League 2020, World Grand Prix 2022, Grand Slam of Darts 2022 und Players Championship Finals 2025'],
    txt: 'Der Engländer gewann mit der UK Open 2019 und dem World Matchplay 2023 zwei große Fernsehturniere. 2024 kam er in der Weltrangliste bis auf Platz 4.' },
  'dave-chisnall': { born: '1980-09-12', bornTxt: '12. September 1980', place: 'St Helens (England)', nick: '„Chizzy“', home: 'Morecambe (England)', since: 'Wechsel von der BDO zur PDC 2011', wiki: 'https://de.wikipedia.org/wiki/Dave_Chisnall',
    best: ['Finalist BDO-Weltmeisterschaft 2010', 'Halbfinale PDC-Weltmeisterschaft 2021 (3:6 gegen Gary Anderson)', 'Finale World Grand Prix 2013 und 2019', 'Finale Grand Slam of Darts 2014, Players Championship Finals 2016 und Masters 2016 und 2022'],
    txt: 'Der Engländer war 2010 Vizeweltmeister der BDO und wechselte 2011 zur PDC, wo er 26 Titel auf der Pro Tour gewann. In der Weltrangliste stand er 2017 und 2024 auf Platz 5.' },
  'jonny-clayton': { born: '1974-10-04', bornTxt: '4. Oktober 1974', place: 'Llanelli (Wales)', nick: '„The Ferret“', home: 'Pontyberem (Wales)', since: 'PDC-Tourkarte seit 2015', wiki: 'https://de.wikipedia.org/wiki/Jonny_Clayton',
    best: ['Premier League 2021 (Finale 11:5 gegen José de Sousa)', 'Masters, World Grand Prix (Finale 5:1 gegen Gerwyn Price) und World Series of Darts Finals, alle 2021', 'World Cup of Darts 2020 und 2023 mit Gerwyn Price für Wales', 'Finale World Matchplay 2023', 'Beste WM: Viertelfinale 2023 und 2026'],
    txt: 'Der Waliser gewann 2021 gleich vier große Einzeltitel, darunter die Premier League und den World Grand Prix. Seinen Spitznamen bekam er schon als Amateur-Rugbyspieler.' },
  'gary-anderson': { born: '1970-12-22', bornTxt: '22. Dezember 1970', place: 'Musselburgh (Schottland)', nick: '„The Flying Scotsman“', home: 'Burnham-on-Sea (England)', since: 'Wechsel von der BDO zur PDC 2009', wiki: 'https://de.wikipedia.org/wiki/Gary_Anderson_(Dartspieler)',
    best: ['Weltmeister 2015 (Finale 7:6 gegen Phil Taylor) und 2016 (Finale 7:5 gegen Adrian Lewis)', 'WM-Finalist 2011, 2017 und 2021', 'Premier League 2011 und 2015', 'World Matchplay 2018 und UK Open 2018', 'World Cup of Darts 2019 mit Peter Wright für Schottland'],
    txt: 'Der Schotte gewann die PDC-Weltmeisterschaft 2015 und 2016 und war von 2015 bis 2017 die Nummer 2 der Welt. Bei der WM 2026 stand er erneut im Halbfinale.' },
  'niko-springer': { born: '2000-07-11', bornTxt: '11. Juli 2000', place: 'Mainz (Deutschland)', nick: '„Meenzer Bub“', home: 'Siefersheim (Deutschland)', since: 'PDC-Tourkarte seit 2025', wiki: 'https://de.wikipedia.org/wiki/Niko_Springer',
    best: ['Hungarian Darts Trophy 2025, sein erster Titel auf der European Tour', 'Viertelfinale Grand Slam of Darts 2026', '2024 drei Turniersiege auf der PDC Development Tour', 'WM-Teilnahme 2025 und 2026 (jeweils 1. Runde)'],
    txt: 'Der Mainzer holte sich seine Tourkarte als Zweiter der Development Tour 2024 und gewann 2025 die Hungarian Darts Trophy. In der Bundesliga spielt er für den DC Nostra Dart Mus Kaiserslautern.' },
  'lukas-wenig': { born: '1994-09-18', bornTxt: '18. September 1994', place: 'Marburg (Deutschland)', nick: '„Luu“', home: 'Rottendorf (Deutschland)', since: 'PDC-Tourkarte seit 2024', wiki: 'https://de.wikipedia.org/wiki/Lukas_Wenig',
    best: ['Viertelfinale Grand Slam of Darts 2025, sein erstes Major-Viertelfinale', 'Erstes PDC-Ranglistenfinale bei Players Championship 23 (2025)', 'Beste WM: 2. Runde 2027'],
    txt: 'Der gebürtige Marburger erspielte sich im Januar 2024 über die Q-School die Tourkarte. 2025 erreichte er sein erstes Ranglistenfinale und das Viertelfinale beim Grand Slam of Darts.' },
  'beau-greaves': { born: '2004-01-09', bornTxt: '9. Januar 2004', place: 'Doncaster (England)', nick: '„Beau ’n’ Arrow“', home: 'Doncaster (England)', since: 'PDC-Tourkarte seit 2026', wiki: 'https://de.wikipedia.org/wiki/Beau_Greaves',
    best: ['WDF-Weltmeisterin 2022, 2023 und 2024; 2022 mit 18 Jahren jüngste Weltmeisterin', 'Women’s World Matchplay 2023, 2024 und 2026', 'Erste Frau mit einem PDC-Ranglistentitel: Players Championship 11 im April 2026 (Finale 8:7 gegen Michael Smith)', 'WDF World Masters 2022 und 2024'],
    txt: 'Die Engländerin gewann dreimal in Folge die Damen-Weltmeisterschaft der WDF und hält den Rekord von 61 Titeln in der PDC Women’s Series. Seit 2026 spielt sie mit Tourkarte auf der PDC Pro Tour, als vierte Frau überhaupt.' },
  'wessel-nijman': { born: '2000-06-26', bornTxt: '26. Juni 2000', place: 'Uitgeest (Niederlande)', nick: null, home: 'Uitgeest (Niederlande)', since: 'PDC-Tourkarte seit 2024', wiki: 'https://de.wikipedia.org/wiki/Wessel_Nijman',
    best: ['Sechs Players-Championship-Titel 2026, als erster Spieler seit Michael van Gerwen 2012 in einem Kalenderjahr', 'European Darts Trophy 2026 (Finale 8:3 gegen Gerwyn Price) und Slovak Darts Open 2026 (Finale 8:3 gegen Rob Cross)', 'Achtelfinale World Matchplay 2025 und 2026', 'Beste WM: 2. Runde 2025 und 2026'],
    txt: 'Der Niederländer kam 2024 über die Development Tour zur Tourkarte und hat seitdem elf PDC-Ranglistentitel gewonnen. 2026 rückte er erstmals in die Top 16 der Weltrangliste vor.' }
};
Object.assign(BIO, BIO_EXTRA);

export function bioBlock(slug, esc) {
  const b = BIO[slug]; if (!b) return '';
  const rows = [['Geboren', `${b.bornTxt}${b.place ? ' in ' + b.place : ''}`], ...(b.nick ? [['Spitzname', b.nick]] : []), ...(b.home ? [['Wohnort', b.home]] : []), ...(b.since ? [['Karriere', b.since]] : []), ...(b.walk ? [['Einlaufmusik', b.walk]] : [])];
  return `<h2>Steckbrief</h2>${tbl(['Angabe', 'Wert'], rows.map(([k, v]) => [`<b>${k}</b>`, esc(v)])).replace('class="stack rg-t', 'class="rg-t pl-sb')}<p>${esc(b.txt)}</p><h2>Größte Erfolge</h2><ul>${b.best.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${byline(`<a href="${b.wiki}" rel="noopener" target="_blank">Wikipedia</a>, PDC`)}`;
}
export function bioLd(slug, name, url, SITE) {
  const b = BIO[slug]; if (!b) return null;
  return { '@context': 'https://schema.org', '@type': 'Person', name, ...(b.nick ? { alternateName: b.nick.replace(/[„“]/g, '') } : {}), birthDate: b.born, ...(b.place ? { birthPlace: { '@type': 'Place', name: b.place } } : {}), jobTitle: 'Dartspieler', url: SITE + url, sameAs: [b.wiki] };
}

/* ---------- Weltmeister ---------- */
export const FINALS = [
  [1994, 'Dennis Priestley', '6:1', 'Phil Taylor'], [1995, 'Phil Taylor', '6:2', 'Rod Harrington'], [1996, 'Phil Taylor', '6:4', 'Dennis Priestley'], [1997, 'Phil Taylor', '6:3', 'Dennis Priestley'],
  [1998, 'Phil Taylor', '6:0', 'Dennis Priestley'], [1999, 'Phil Taylor', '6:2', 'Peter Manley'], [2000, 'Phil Taylor', '7:3', 'Dennis Priestley'], [2001, 'Phil Taylor', '7:0', 'John Part'],
  [2002, 'Phil Taylor', '7:0', 'Peter Manley'], [2003, 'John Part', '7:6', 'Phil Taylor'], [2004, 'Phil Taylor', '7:6', 'Kevin Painter'], [2005, 'Phil Taylor', '7:4', 'Mark Dudbridge'],
  [2006, 'Phil Taylor', '7:0', 'Peter Manley'], [2007, 'Raymond van Barneveld', '7:6', 'Phil Taylor'], [2008, 'John Part', '7:2', 'Kirk Shepherd'], [2009, 'Phil Taylor', '7:1', 'Raymond van Barneveld'],
  [2010, 'Phil Taylor', '7:3', 'Simon Whitlock'], [2011, 'Adrian Lewis', '7:5', 'Gary Anderson'], [2012, 'Adrian Lewis', '7:3', 'Andy Hamilton'], [2013, 'Phil Taylor', '7:4', 'Michael van Gerwen'],
  [2014, 'Michael van Gerwen', '7:4', 'Peter Wright'], [2015, 'Gary Anderson', '7:6', 'Phil Taylor'], [2016, 'Gary Anderson', '7:5', 'Adrian Lewis'], [2017, 'Michael van Gerwen', '7:3', 'Gary Anderson'],
  [2018, 'Rob Cross', '7:2', 'Phil Taylor'], [2019, 'Michael van Gerwen', '7:3', 'Michael Smith'], [2020, 'Peter Wright', '7:3', 'Michael van Gerwen'], [2021, 'Gerwyn Price', '7:3', 'Gary Anderson'],
  [2022, 'Peter Wright', '7:5', 'Michael Smith'], [2023, 'Michael Smith', '7:4', 'Michael van Gerwen'], [2024, 'Luke Humphries', '7:4', 'Luke Littler'], [2025, 'Luke Littler', '7:3', 'Michael van Gerwen'],
  [2026, 'Luke Littler', '7:1', 'Gian van Veen']];

const BEGRIFFE = [
  ['180 (Maximum)', 'Die höchste Punktzahl einer Aufnahme: dreimal Triple 20.'],
  ['Aufnahme (Visit)', 'Die drei Pfeile, die ein Spieler hintereinander wirft.'],
  ['Average', 'Durchschnittliche Punktzahl pro Aufnahme mit drei Pfeilen. Weltklasse-Spieler liegen bei 100 und mehr.'],
  ['Barrel', 'Das Griffstück des Pfeils; bestimmt Gewicht und Gefühl.'],
  ['Bed', 'Englisch für ein Feld der Scheibe, etwa das Triple-20-Bed.'],
  ['Big Fish', 'Das höchste mögliche Finish: 170 (T20, T20, Bull).'],
  ['Bogey Numbers', 'Reste, die sich mit drei Pfeilen nicht auschecken lassen: 169, 168, 166, 165, 163, 162 und 159.'],
  ['Bounce-out', 'Ein Pfeil prallt vom Draht ab und fällt heraus – er zählt null Punkte.'],
  ['Break', 'Ein Leg gewinnen, in dem der Gegner den Anwurf hatte.'],
  ['Bull / Bullseye', 'Die Mitte der Scheibe: das äußere Bull zählt 25, das innere Bullseye 50 Punkte und gilt als Doppel.'],
  ['Bust (Überworfen)', 'Wer mehr Punkte wirft, als er noch hat, auf 1 landet oder ohne Doppel auf 0 kommt, hat sich überworfen. Die Aufnahme zählt nicht.'],
  ['Caller', 'Der Schiedsrichter auf der Bühne, der die Punkte ansagt.'],
  ['Checkout', 'Das Auschecken eines Legs mit dem letzten Pfeil auf ein Doppel. Die Checkout-Quote gibt an, wie viele Würfe auf ein Doppel treffen.'],
  ['Doppel / Triple', 'Der äußere schmale Ring zählt doppelt, der innere Ring dreifach.'],
  ['Double In / Double Out', 'Beim Double Out muss das Leg mit einem Doppel beendet werden. Beim Double In (z. B. beim World Grand Prix) zählt ein Spieler erst ab dem ersten Doppel-Treffer.'],
  ['First-9-Average', 'Average der ersten neun Pfeile eines Legs – zeigt, wie stark jemand punktet, bevor es ans Auschecken geht.'],
  ['Flight', 'Die „Flügel“ am Ende des Pfeils, die den Flug stabilisieren.'],
  ['Hold', 'Ein Leg mit eigenem Anwurf gewinnen.'],
  ['Leg', 'Ein Spiel von 501 auf 0.'],
  ['Madhouse', 'Ein Rest von 2 Punkten – es bleibt nur das Doppel 1.'],
  ['Match Dart', 'Ein Wurf auf ein Doppel, mit dem das ganze Match entschieden würde.'],
  ['Neun-Darter', 'Ein Leg über 501 mit der Mindestzahl von neun Pfeilen – das perfekte Leg.'],
  ['Oche', 'Die Abwurflinie, 2,37 m waagerecht von der Scheibe entfernt.'],
  ['Order of Merit', 'Die PDC-Weltrangliste. Sie richtet sich nach dem Preisgeld der letzten zwei Jahre.'],
  ['Pro Tour', 'Die Turnierserie der PDC für Spieler mit Tourkarte, vor allem Players Championships und European Tour.'],
  ['Q-School', 'Die Qualifikationsturniere der PDC, bei denen Spieler eine Tourkarte für zwei Jahre gewinnen können.'],
  ['Robin Hood', 'Ein Pfeil steckt im Schaft eines anderen Pfeils.'],
  ['Satz (Set)', 'Mehrere Legs bilden einen Satz. Bei der WM gewinnt einen Satz, wer zuerst drei Legs holt.'],
  ['Schaft (Shaft)', 'Das Verbindungsstück zwischen Barrel und Flight.'],
  ['Shanghai', 'Single, Doppel und Triple derselben Zahl in einer Aufnahme; das Shanghai-Finish 120 lautet S20, T20, D20.'],
  ['Spider (Spinne)', 'Das Drahtgeflecht, das die Felder der Scheibe trennt.'],
  ['Stellen (Setup)', 'Einen Wurf so setzen, dass ein günstiges Doppel übrig bleibt, etwa 32 (D16) oder 40 (D20).'],
  ['Ton / Ton-plus', 'Eine Aufnahme mit 100 Punkten (Ton) bzw. über 100 Punkten.'],
  ['Tourkarte', 'Die Spielberechtigung für die PDC Pro Tour, gültig für zwei Jahre.'],
  ['Walk-on', 'Der Einlauf der Spieler auf die Bühne mit eigener Musik.'],
  ['Whitewash', 'Ein Sieg, bei dem der Gegner kein einziges Leg oder keinen Satz gewinnt.']];

const SPIELE = [
  ['501 und 301', 'Der Klassiker: Jeder startet bei 501 (oder 301) Punkten und zieht seine Würfe ab. Wer genau auf 0 kommt und mit einem Doppel beendet, gewinnt das Leg. Bei 301 wird oft zusätzlich mit Double In gespielt: Gezählt wird erst ab dem ersten Doppel-Treffer.', 'Wettkampf, Training', '/darts-regeln/'],
  ['Cricket', 'Gespielt wird auf 15 bis 20 und das Bull. Jede Zahl muss dreimal getroffen werden, um sie zu schließen (Doppel zählt zwei, Triple drei Treffer). Treffer auf eigene geschlossene Zahlen, die der Gegner noch offen hat, bringen Punkte. Wer alles geschlossen hat und nicht weniger Punkte hat, gewinnt.', 'Taktik, 2 Spieler oder Teams', ''],
  ['Around the Clock', 'Nacheinander die Zahlen 1 bis 20 treffen, zum Schluss das Bull. Wer zuerst durch ist, gewinnt. Schwerer: nur Doppel oder nur Triple zählen.', 'Einsteiger, Kinder, Training', ''],
  ['Shanghai', 'In Runde 1 zählt nur die 1, in Runde 2 nur die 2 und so weiter (meist 7 oder 20 Runden). Gezählt werden die Punkte auf der Rundenzahl. Wer in einer Aufnahme Single, Doppel und Triple der Rundenzahl trifft – ein „Shanghai“ –, gewinnt sofort.', 'Gruppen, Training', ''],
  ['Killer', 'Jeder bekommt eine eigene Zahl (zum Beispiel mit der schwachen Hand ausgeworfen). Wer sein eigenes Doppel trifft, wird zum „Killer“ und darf dann die Doppel der anderen treffen – jeder Treffer kostet dort ein Leben, meist hat jeder drei. Wer übrig bleibt, gewinnt.', 'Partys ab 3 Spielern', ''],
  ['Halve It', 'Vorher werden Ziele festgelegt, etwa 20, 16, D7, 14, T10, 17 und Bull. Pro Runde zählt nur das Ziel der Runde. Wer mit allen drei Pfeilen danebenwirft, dessen Punktestand wird halbiert.', 'Gruppen, Präzision', ''],
  ['Bob’s 27', 'Training für Doppel: Start mit 27 Punkten, dann je drei Pfeile auf Doppel 1 bis 20 und Bull. Treffer bringen den Doppelwert, ohne Treffer wird er abgezogen. Unter 0 ist Schluss.', 'Training allein', '/darts-tipps/'],
  ['Baseball', 'Neun „Innings“: In Inning 1 zählt die 1, in Inning 2 die 2 und so weiter. Single = 1 Run, Doppel = 2, Triple = 3. Wer nach neun Innings die meisten Runs hat, gewinnt.', 'Gruppen', ''],
  ['Count Up', 'Ohne Abziehen: Wer nach acht Runden die meisten Punkte gesammelt hat, gewinnt. Ideal zum Einwerfen und für E-Dartscheiben.', 'Einsteiger, E-Dart', '']];

export function evergreenPages({ data, page, intro, crumbNav, crumbs, write, pages, esc, slugify, SITE, tippPromo, plSlugs }) {
  const pl = n => `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>`;
  const plIf = (n, known) => known.has(slugify(n)) ? pl(n) : esc(n);
  const KNOWN = plSlugs; // nur auf Spielerseiten verlinken, die es gibt
  const art = (url, h) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: h, inLanguage: 'de', author: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + '/redaktion/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + url, dateModified: '2026-12-22' });
  const mk = (url, crumb, title, desc, h1, lead, body, faq, extraLd = [], freq = 'monthly') => {
    const items = [['Darts aktuell', '/'], [crumb, url]];
    write(url.slice(1) + 'index.html', page({ title, desc, url, type: 'article', ld: [crumbs(items), art(url, title.split(' | ')[0]), ...(faq ? [faqLd(faq)] : []), ...extraLd] },
      intro(h1, lead, crumbNav([['Startseite', '/'], [crumb, url]]), [url, title.split(' | ')[0] + ' 🎯']) + `<section class="band"><div class="wrap prose rg">${body}${faq ? `<h2 id="faq">Häufige Fragen</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>` : ''}</div></section><section class="band"><div class="wrap">${tippPromo}</div></section>`, []));
    pages.push({ url, pri: '0.8', freq });
  };

  // Weltmeister: feste Liste 1994–2026, neue WM-Sieger kommen automatisch aus der Tabelle `winners` (tournament „WM 2027“ usw.)
  {
    const extra = (data.winners || []).filter(w => /^WM (\d{4})$/.test(w.tournament || '') && +w.tournament.slice(3) > 2026)
      .map(w => { const m = String(w.final || '').match(/^(\d+:\d+) gegen (.+)$/); return [+w.tournament.slice(3), w.winner, m ? m[1] : '', m ? m[2] : '']; });
    // WM 2027: Sieger direkt aus dem Finale in `matches`, falls `winners` (Claude-Update) noch keinen Eintrag hat (Runde 4)
    const fin = (data.matches || []).find(m => m.round === 'Finale' && m.sets1 != null && m.sets2 != null && m.sets1 !== m.sets2 && /^WM27|^$/.test(m.ext_key || ''));
    if (fin && !extra.some(e => e[0] === 2027)) { const w1 = fin.sets1 > fin.sets2; extra.push([2027, w1 ? fin.player1 : fin.player2, `${Math.max(fin.sets1, fin.sets2)}:${Math.min(fin.sets1, fin.sets2)}`, w1 ? fin.player2 : fin.player1]); }
    const all = [...FINALS, ...extra].sort((a, b) => b[0] - a[0]);
    const cur = all[0];
    const cnt = {}; all.forEach(f => { cnt[f[1]] = (cnt[f[1]] || 0) + 1; });
    const rank = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const years = n => all.filter(f => f[1] === n).map(f => f[0]).sort().join(', ');
    const body = `${byline('Wikipedia (Liste der WM-Finals), PDC')}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#liste">Alle Weltmeister</a><a href="#rekord">Rekordweltmeister</a><a href="#rekorde">Rekorde</a><a href="#deutsche">Deutsche bei der WM</a><a href="#faq">FAQ</a></div>
<h2 id="liste">Alle PDC-Weltmeister seit 1994</h2><p>Die WM-Saison wird nach dem Jahr des Finales benannt: Die WM 2026 wurde vom Dezember 2025 bis Januar 2026 gespielt. Austragungsort war bis 2007 der Circus Tavern in Purfleet, seit 2008 ist es der Alexandra Palace („Ally Pally“) in London.</p>
${tbl(['WM', 'Weltmeister', 'Finale (Sätze)', 'Finalgegner'], all.map(f => [`<b>${f[0]}</b>`, plIf(f[1], KNOWN), esc(f[2]), plIf(f[3], KNOWN)]))}
<h2 id="rekord">Rekordweltmeister: WM-Titel pro Spieler</h2>${tbl(['Spieler', 'Titel', 'Jahre'], rank.map(([n, c]) => [plIf(n, KNOWN), `<b>${c}</b>`, years(n)]))}
<p>Phil Taylor gewann außerdem zwei WM-Titel beim früheren Verband BDO (1990 und 1992) und kommt damit auf insgesamt 16 WM-Titel.</p>
<h2 id="rekorde">WM-Rekorde</h2><ul>
<li><b>Jüngster Weltmeister:</b> Luke Littler, 2025 mit 17 Jahren. Schon 2024 stand er mit 16 Jahren im Finale.</li>
<li><b>Höchster Average in einem WM-Finale:</b> Phil Taylor mit 110,94 im Finale 2009.</li>
<li><b>Neun-Darter in einem WM-Finale:</b> Adrian Lewis (2011) und Michael Smith (2023).</li>
<li><b>Meiste Finals:</b> Phil Taylor stand in 19 PDC-WM-Finals.</li>
<li><b>Preisgeld:</b> Der Weltmeister 2026 bekam als erster 1 Million Pfund. Alle Beträge stehen unter <a href="/darts-wm-preisgeld/">WM-Preisgeld</a>.</li></ul>
<h2 id="deutsche">Deutsche bei der Darts-WM</h2><p>Ein deutscher Weltmeister steht noch aus. Am weitesten kam bisher <a href="/spieler/gabriel-clemens/">Gabriel Clemens</a>: 2023 erreichte er als erster Deutscher das Viertel- und das Halbfinale. Wie die Deutschen bei der aktuellen WM spielen, steht unter <a href="/darts-wm-deutsche-spieler/">Deutsche bei der WM</a>.</p>
<p class="co-near"><a href="/darts-wm-ergebnisse/">WM-Ergebnisse</a><a href="/darts-wm-spielplan/">WM-Spielplan</a><a href="/darts-wm-turnierbaum/">Turnierbaum</a><a href="/darts-turniere/">Turnierkalender</a></p>`;
    const taylorFinals = all.filter(f => f[1] === 'Phil Taylor' || f[3] === 'Phil Taylor').length;
    if (taylorFinals !== 19) console.warn('Weltmeister: Taylor-Finals prüfen', taylorFinals);
    const faq = [['Wer ist aktueller Darts-Weltmeister?', `${cur[1]} gewann die WM ${cur[0]}${cur[2] ? ` mit ${cur[2]} im Finale gegen ${cur[3]}` : ''}.`],
      ['Wer hat die meisten Darts-WM-Titel?', 'Phil Taylor mit 14 PDC-WM-Titeln, dazu kommen zwei Titel beim Verband BDO – insgesamt 16.'],
      ['Wer ist der jüngste Darts-Weltmeister?', 'Luke Littler. Er gewann die WM 2025 mit 17 Jahren.'],
      ['Hat schon einmal ein Deutscher die Darts-WM gewonnen?', 'Nein. Das beste Ergebnis eines Deutschen ist das Halbfinale von Gabriel Clemens bei der WM 2023.'],
      ['Wie oft war Michael van Gerwen Weltmeister?', 'Dreimal: 2014, 2017 und 2019.']];
    // Runde 6: Suchspitze „Darts Weltmeister 2027“ – nach dem Finale steht der neue Weltmeister in Titel, Beschreibung und erster Zeile,
    // vorher ein Hinweis aufs Finale am 3. Januar (die Seite wird alle 30 Minuten neu gebaut)
    const new27 = cur[0] === 2027;
    const wmBox = new27 ? `<div class="mt-result"><h2 id="weltmeister-2027">Darts-Weltmeister 2027: ${plIf(cur[1], KNOWN)}</h2><p><b>${esc(cur[1])}</b> gewinnt das WM-Finale am 3. Januar 2027${cur[2] ? ` mit <b>${esc(cur[2])}</b> Sätzen` : ''} gegen ${plIf(cur[3], KNOWN)} und bekommt 1 Million Pfund. Finale, Weg zum Titel und Bestwerte: <a href="/darts-wm-2027/">Darts-WM 2027: die Bilanz</a>.</p></div>`
      : `<div class="mt-result"><h2 id="weltmeister-2027">Wer wird Darts-Weltmeister 2027?</h2><p>Das Finale der WM 2027 steigt am <b>Sonntag, 3. Januar 2027</b>, im Alexandra Palace. Sobald es gespielt ist, steht der neue Weltmeister automatisch in dieser Liste. Wer noch dabei ist: <a href="/darts-wm-finale/">Darts-WM Finale 2027</a>, alle Resultate unter <a href="/darts-wm-ergebnisse/">WM-Ergebnisse</a>.</p></div>`;
    mk('/darts-weltmeister/', 'Darts-Weltmeister', new27 ? `Darts-Weltmeister 2027: ${cur[1]} – alle PDC-Weltmeister seit 1994 | Darts aktuell` : 'Darts-Weltmeister: alle PDC-Sieger seit 1994 – Liste, Finals & Rekorde | Darts aktuell',
      new27 ? `${cur[1]} ist Darts-Weltmeister 2027${cur[2] ? ` (${cur[2]} im Finale gegen ${cur[3]})` : ''}. Alle PDC-Weltmeister seit 1994 mit Finalgegner und Ergebnis, Rekordweltmeister Phil Taylor und die WM-Rekorde.` : `Alle Darts-Weltmeister der PDC seit 1994 mit Finalgegner und Ergebnis: Phil Taylor (14 Titel), Michael van Gerwen, Luke Littler und Co. Dazu Rekorde und das beste deutsche WM-Ergebnis.`,
      'Darts-<span>Weltmeister</span>', `Alle PDC-Weltmeister von Dennis Priestley 1994 bis ${esc(cur[1])} ${cur[0]} – mit Finalgegnern, Ergebnissen und Rekorden.`, body.replace('<h2 id="liste">', wmBox + '<h2 id="liste">'), faq);
  }

  // Turnierkalender: Termine aus `events` (Claude-Update), Sieger aus `winners`, dazu feste Erklärungen zu den Turnieren
  {
    const today = new Date().toISOString().slice(0, 10);
    const fmt = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
    const span = e => e.end && e.end !== e.start ? `${fmt(e.start).replace(/ \d{4}$/, e.start.slice(0, 4) === e.end.slice(0, 4) ? '' : ' ' + e.start.slice(0, 4))} bis ${fmt(e.end)}` : fmt(e.start);
    const evs = (data.events || []).filter(e => (e.end || e.start) >= today && !/Auslosung/.test(e.name));
    const ABOUT = {
      'World Masters': 'Major mit Satz-Format im Januar, ausgetragen in Milton Keynes.',
      'Premier League': 'Die Liga der Topspieler, 2027 erstmals wieder mit zehn statt acht: jeden Donnerstag ein Spieltag in einer anderen Stadt (11. Februar in Berlin), jeder Abend als K.-o.-Turnier, am Ende die Finals Night in London.',
      'UK Open': 'Das „FA Cup of Darts“: offenes Feld mit Amateuren, jede Runde wird neu ausgelost. Austragungsort ist Minehead.',
      'World Cup of Darts': 'Teamturnier der Nationen mit je zwei Spielern – ausgetragen in Frankfurt am Main.',
      'World Matchplay': 'Traditionsturnier in den Winter Gardens von Blackpool, gespielt wird über Legs. Rekordsieger ist Phil Taylor.',
      'World Grand Prix': 'Das Turnier mit Double In: Jedes Leg muss mit einem Doppel begonnen werden. Ausgetragen in Leicester.',
      'Europameisterschaft': 'Die besten Spieler der European-Tour-Rangliste spielen um den EM-Titel – seit einigen Jahren in Dortmund.',
      'Grand Slam of Darts': 'Gruppenphase mit Spielern der PDC und Qualifikanten anderer Turnierserien, ausgetragen in Wolverhampton.',
      'Players Championship Finals': 'Die besten 64 der Players-Championship-Rangliste, ausgetragen in Minehead. Sieger 2026: Martin Schindler.',
      'World Series Finals': 'Finale der World Series mit den besten Spielern der weltweiten Einladungsturniere.',
      'Darts-WM 2027': 'Die Weltmeisterschaft im Alexandra Palace mit 128 Spielern – das größte Turnier des Jahres.' };
    const about = n => { const k = Object.keys(ABOUT).find(k => n.includes(k)); return k ? ABOUT[k] : ''; };
    // Runde 6: eigene Turnierseiten verlinken
    const LINKS = { ...R6_LINKS, 'Premier League': '/premier-league-darts/', 'Darts-WM 2027': '/darts-wm/', 'Europameisterschaft': '/darts-in-deutschland/#em', 'World Cup of Darts': '/darts-in-deutschland/#world-cup' };
    const evLink = n => { const k = Object.keys(LINKS).find(k => n.includes(k)); return k ? LINKS[k] : ''; };
    const de = evs.filter(e => /Frankfurt|Dortmund|Berlin|München|Hildesheim|Riesa|Leverkusen|Göttingen|Jena|Stuttgart|Köln|Hamburg|Deutschland/i.test(e.location || ''));
    const seasons = [...new Set((data.winners || []).map(w => w.season))].sort((a, b) => b - a);
    const ws = seasons.length ? (data.winners || []).filter(w => w.season === seasons[0]) : [];
    const body = `${byline('PDC-Turnierkalender, eigene Recherche')}<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#termine">Termine</a>${de.length ? '<a href="#deutschland">In Deutschland</a>' : ''}${ws.length ? '<a href="#sieger">Sieger</a>' : ''}<a href="#faq">FAQ</a></div>
<h2 id="termine">Die nächsten großen Darts-Turniere</h2>${evs.length ? tbl(['Termin', 'Turnier', 'Ort', 'Worum es geht'], evs.map(e => [esc(span(e)), (u => u ? `<b><a href="${u}">${esc(e.name)}</a></b>` : `<b>${esc(e.name)}</b>`)(evLink(e.name)), esc(e.location || ''), esc(about(e.name))])) : '<p>Die neuen Termine werden gerade eingetragen.</p>'}
<p class="note">Termine laut PDC, ohne Gewähr. Die Liste aktualisiert sich automatisch, sobald neue Termine feststehen. TV: Die großen PDC-Turniere zeigt in Deutschland DAZN, die WM 2027 läuft zusätzlich bei SPORT1; ab 2027 teilen sich SPORT1 und ProSiebenSat.1/Joyn das Free-TV – siehe <a href="/darts-im-tv/">Darts im TV 2027</a>, tagesaktuell unter <a href="/darts-heute-im-tv/">Darts heute im TV</a>.</p>
${de.length ? `<h2 id="deutschland">Darts live in Deutschland</h2><ul>${de.map(e => `<li><b>${esc(e.name)}</b> – ${esc(e.location)}, ${esc(span(e))}</li>`).join('')}</ul><p>Dazu kommen sechs Turniere der European Tour in Kiel, Riesa, München, Sindelfingen, Göttingen und Leverkusen – alle Termine, Hallen und Tickets unter <a href="/darts-in-deutschland/">Darts in Deutschland 2027</a>. Die Premier League startet am 4. Februar: <a href="/premier-league-darts/">Premier League Darts 2027</a>.</p>` : ''}
${ws.length ? `<h2 id="sieger">Die Sieger ${seasons[0]}</h2>${tbl(['Turnier', 'Sieger', 'Finale'], ws.map(w => [esc(w.tournament), plIf(w.winner, KNOWN), esc(w.final || '')]))}` : ''}
<p class="co-near"><a href="/darts-heute/">Darts heute</a><a href="/darts-weltmeister/">Alle Weltmeister</a><a href="/pdc-weltrangliste/">Weltrangliste</a><a href="/darts-tippspiel/">Tippspiel</a></p>`;
    const next = evs.find(e => e.start > today);
    const faq = [['Welche Darts-Turniere gibt es?', 'Die wichtigsten PDC-Turniere sind die WM, die Premier League, World Masters, UK Open, World Matchplay, World Grand Prix, Europameisterschaft, Grand Slam of Darts, Players Championship Finals und der World Cup of Darts. Dazu kommen die European Tour und die Players Championships.'],
      ...(next ? [['Was ist das nächste große Darts-Turnier?', `${next.name}${next.location ? ' in ' + next.location : ''}, ${span(next)}.`]] : []),
      ['Wo kann man Darts in Deutschland live sehen?', de.length ? `Zum Beispiel ${de.map(e => `${e.name} (${e.location})`).join(' und ')} – dazu mehrere Turniere der European Tour in deutschen Städten.` : 'Bei Turnieren der European Tour in deutschen Städten sowie beim World Cup of Darts in Frankfurt.']];
    mk('/darts-turniere/', 'Darts-Turniere', `Darts-Turniere 2027: Turnierkalender mit allen Terminen & Orten | Darts aktuell`,
      `Darts-Turnierkalender 2027: alle großen PDC-Turniere mit Datum und Ort – Premier League, UK Open, World Cup in Frankfurt, World Matchplay, EM in Dortmund, Grand Slam und mehr.`,
      'Darts-<span>Turniere</span>', 'Alle großen PDC-Turniere der nächsten Monate mit Termin, Ort und kurzer Erklärung – plus die Sieger der letzten Saison.', body, faq, [], 'weekly');
  }

  // Darts-Begriffe (Glossar)
  {
    const letters = [...new Set(BEGRIFFE.map(([b]) => b[0].toUpperCase().replace(/\d/, '#')))];
    const body = `${byline('')}<p>Von Average bis Whitewash: die wichtigsten Begriffe aus dem Darts-Fernsehen und vom eigenen Board, kurz erklärt. Die Regeln selbst stehen unter <a href="/darts-regeln/">Darts-Regeln</a>.</p>
<div class="wm-days" role="navigation" aria-label="Buchstaben">${letters.map(l => `<a href="#b-${l === '#' ? '0' : l}">${l}</a>`).join('')}</div>
<dl class="glossar">${BEGRIFFE.map(([b, t], i) => { const l = b[0].toUpperCase().replace(/\d/, '#'); const first = i === 0 || BEGRIFFE[i - 1][0][0].toUpperCase().replace(/\d/, '#') !== l; return `<dt${first ? ` id="b-${l === '#' ? '0' : l}"` : ''}>${esc(b)}</dt><dd>${esc(t)}</dd>`; }).join('')}</dl>
<p class="co-near"><a href="/darts-regeln/">Darts-Regeln</a><a href="/darts-spiele/">Darts-Spiele</a><a href="/checkout-rechner/">Checkout-Tabelle</a><a href="/neun-darter/">Neun-Darter</a><a href="/darts-tipps/">Darts-Tipps</a></p>`;
    const dtLd = { '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Darts-Begriffe', inLanguage: 'de', hasDefinedTerm: BEGRIFFE.map(([b, t]) => ({ '@type': 'DefinedTerm', name: b, description: t })) };
    mk('/darts-begriffe/', 'Darts-Begriffe', 'Darts-Begriffe erklärt: Average, Checkout, Leg, Bust & mehr (Glossar) | Darts aktuell',
      'Darts-Glossar: Was bedeuten Average, Checkout, Leg, Satz, Bust, Madhouse, Big Fish, Bogey Numbers, Neun-Darter und Oche? Die wichtigsten Darts-Begriffe kurz erklärt.',
      'Darts-<span>Begriffe</span>', 'Die Sprache des Darts: alle wichtigen Begriffe aus TV und Kneipe von A bis Z.', body,
      [['Was bedeutet Leg beim Darts?', 'Ein Leg ist ein einzelnes Spiel von 501 auf 0. Mehrere Legs bilden einen Satz.'], ['Was ist ein Average im Darts?', 'Die durchschnittliche Punktzahl pro Aufnahme mit drei Pfeilen.'], ['Was heißt Madhouse beim Darts?', 'Ein Rest von 2 Punkten, bei dem nur noch das Doppel 1 bleibt.'], ['Was ist ein Big Fish?', 'Das höchste Finish 170: Triple 20, Triple 20, Bullseye.']], [dtLd]);
  }

  // Darts-Spiele (Spielvarianten)
  {
    const body = `${byline('')}<p>501 kennt jeder aus dem Fernsehen. Für Partys, Kinder und das Training gibt es aber viele weitere Spiele. Hier die beliebtesten mit Regeln in Kurzform.</p>
<div class="wm-days" role="navigation" aria-label="Spiele">${SPIELE.map(([n], i) => `<a href="#s${i + 1}">${esc(n)}</a>`).join('')}</div>
${SPIELE.map(([n, t, f, l], i) => `<h2 id="s${i + 1}">${esc(n)}</h2><p>${esc(t)}</p><p class="note"><b>Gut für:</b> ${esc(f)}${l ? ` · <a href="${l}">Mehr dazu</a>` : ''}</p>`).join('')}
<p class="co-near"><a href="/darts-punkte-rechner/">Punkte-Rechner (501/301)</a><a href="/darts-regeln/">Darts-Regeln</a><a href="/darts-begriffe/">Darts-Begriffe</a><a href="/dart-ausruestung/">Ausrüstung</a></p>`;
    mk('/darts-spiele/', 'Darts-Spiele', 'Darts-Spiele: Cricket, Around the Clock, Shanghai, Killer & mehr – Regeln | Darts aktuell',
      'Die beliebtesten Darts-Spiele mit Regeln: 501 und 301, Cricket, Around the Clock, Shanghai, Killer, Halve It, Bob’s 27, Baseball und Count Up – für Party, Kinder und Training.',
      'Darts-<span>Spiele</span>', 'Mehr als 501: die besten Dartspiele für Party, Familie und Training – mit Regeln in Kurzform.', body,
      [['Welche Dartspiele gibt es?', 'Neben 501 und 301 zum Beispiel Cricket, Around the Clock, Shanghai, Killer, Halve It, Baseball, Count Up und Bob’s 27 als Doppel-Training.'], ['Welches Dartspiel ist gut für Kinder?', 'Around the Clock und Count Up: einfache Regeln, kein Rechnen mit Doppeln, jeder Treffer zählt.'], ['Welches Dartspiel eignet sich für viele Spieler?', 'Killer und Shanghai machen mit drei oder mehr Spielern am meisten Spaß.']]);
  }
}
