// Runde 5 (nur Deutsch, 23.12.2026): Kalender-Export, WM-Statistik, WM-Bilanz auf den Spielerseiten, Rückblick-Seiten je WM.
//  - /kalender/*.ics       Kalenderdateien zum Eintragen und Abonnieren: WM-Sessions, Spiele der Deutschen, ein Kalender je Spieler,
//                          Turnierkalender. Alles wird bei jedem Build (alle 30 Minuten) neu geschrieben; Abos aktualisieren sich von selbst.
//  - /darts-kalender/      Anleitung + alle Links
//  - /darts-wm-statistik/  Ranglisten je Spieler aus den Spielstatistiken (matches.stats): Average, 180er, Checkout-Quote, Finishes
//  - playerWm()            WM-Bilanz-Block für die Spielerseiten
//  - /darts-wm-JJJJ/       Rückblick je WM 1994–2026, nur aus der geprüften Finalliste abgeleitet (Titelzahl, Titelverteidiger, Finalduelle).
//                          Indexiert werden nur die letzten Jahre (INDEX_AB), ältere Seiten sind noindex,follow.
// Keine Wett- oder Quoten-Inhalte.
import { wmStand } from './runde4.mjs';
import { FINALS, BIO } from './evergreen.mjs';

const INDEX_AB = 2020; // Rückblick-Seiten ab diesem Jahr kommen in die Sitemap, ältere bleiben erreichbar, aber noindex
const SITE = 'https://dartsaktuell.com';
const TBD = /^(tbd|tba|n\.?\s?n\.?)$/i;
const named = m => m.player1 && m.player2 && !TBD.test(m.player1) && !TBD.test(m.player2);
const num = (x, d = 2) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const tbl = (head, rows) => `<table class="stack rg-t"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${String(head[i]).replace(/<[^>]+>/g, '')}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const byline = (src, stand) => `<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a> · Stand: ${stand}${src ? ` · Quellen: ${src}` : ''}</p>`;
const standNow = () => new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
const ord = n => `${n}.`;

/* ---------- Kalender (.ics) ---------- */
const icsText = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// Zeilen auf höchstens 75 Byte kürzen (RFC 5545), ohne ein UTF-8-Zeichen zu zerschneiden
const fold = line => {
  const out = []; let cur = '', bytes = 0;
  for (const ch of line) { const b = Buffer.byteLength(ch); if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; } cur += ch; bytes += b; }
  out.push(cur); return out.join('\r\n ');
};
const utc = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const ymd = d => String(d).replace(/-/g, '');
const addDay = (d, n) => new Date(new Date(d + 'T12:00:00Z').getTime() + n * 864e5).toISOString().slice(0, 10);

export function icsFile(calName, calDesc, events) {
  const stamp = utc(new Date());
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Darts aktuell//dartsaktuell.com//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${icsText(calName)}`, `X-WR-CALDESC:${icsText(calDesc)}`, 'X-WR-TIMEZONE:Europe/Berlin', 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H'];
  for (const e of events) {
    L.push('BEGIN:VEVENT', `UID:${e.uid}@dartsaktuell.com`, `DTSTAMP:${stamp}`);
    if (e.allDay) L.push(`DTSTART;VALUE=DATE:${ymd(e.allDay[0])}`, `DTEND;VALUE=DATE:${ymd(addDay(e.allDay[1], 1))}`);
    else L.push(`DTSTART:${utc(e.start)}`, `DTEND:${utc(e.end)}`);
    L.push(`SUMMARY:${icsText(e.summary)}`);
    if (e.description) L.push(`DESCRIPTION:${icsText(e.description)}`);
    if (e.location) L.push(`LOCATION:${icsText(e.location)}`);
    if (e.url) L.push(`URL:${e.url}`);
    L.push('END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return L.map(fold).join('\r\n') + '\r\n';
}

export function calendarFiles({ data, wmId, write, slugify, GER, TZ = 'Europe/Berlin', TV = 'Sport1 (Free-TV) & DAZN' }) {
  const S = wmStand(data, wmId);
  const M = S.M.filter(named).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const hour = iso => +new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', hour12: false, timeZone: TZ }).slice(0, 2);
  const sess = iso => hour(iso) < 17 ? 'Nachmittags-Session' : 'Abend-Session';
  const key = m => String(m.ext_key || `${m.round}-${m.player1}-${m.player2}`).replace(/[^A-Za-z0-9-]/g, '');
  const plan = 'https://dartsaktuell.com/darts-wm-spielplan/';
  const out = { sessions: null, deutsche: null, turniere: null, players: new Map(), counts: {} };
  const scoreTxt = m => m.sets1 != null && m.sets2 != null ? ` (Ergebnis ${m.sets1}:${m.sets2})` : '';

  // 1) Sessions: ein Termin je Session mit allen Paarungen
  const groups = new Map(); for (const m of M) { if (!groups.has(m.starts_at)) groups.set(m.starts_at, []); groups.get(m.starts_at).push(m); }
  const sessEvents = [...groups.entries()].map(([at, ms]) => ({
    uid: `wm27-session-${utc(at)}`, start: at, end: new Date(new Date(at).getTime() + 4 * 36e5),
    summary: `Darts-WM: ${sess(at)} (${ms.length} ${ms.length === 1 ? 'Spiel' : 'Spiele'}, ${[...new Set(ms.map(m => m.round))].join('/')})`,
    description: `${ms.map(m => `${m.player1} – ${m.player2} (${m.round})${scoreTxt(m)}`).join('\n')}\n\nSession-Beginn laut Spielplan, das Ende ist geschätzt; die einzelnen Spiele laufen nacheinander. TV: ${TV}.\n${plan}`,
    location: 'Alexandra Palace, London', url: plan }));
  if (sessEvents.length) { write('kalender/darts-wm-2027-sessions.ics', icsFile('Darts-WM 2027: alle Sessions', 'Alle Sessions der PDC-Darts-WM 2027 mit deutscher Uhrzeit (Darts aktuell, dartsaktuell.com)', sessEvents)); out.sessions = '/kalender/darts-wm-2027-sessions.ics'; }
  out.counts.sessions = sessEvents.length;

  // 2) Spiele eines Spielers (je Spiel ein Termin); Deutsche gesammelt
  const gameEvent = (m, who) => {
    const opp = m.player1 === who ? m.player2 : m.player1;
    return { uid: `wm27-${key(m)}-${slugify(who)}`, start: m.starts_at, end: new Date(new Date(m.starts_at).getTime() + 3 * 36e5),
      summary: `Darts-WM: ${who} – ${opp} (${m.round})`,
      description: `${m.player1} – ${m.player2}, ${m.round}${scoreTxt(m)}.\nDie Ansetzung gilt für die ${sess(m.starts_at)}; wann genau das Spiel beginnt, hängt von den Spielen davor ab. TV: ${TV}.\n${plan}`,
      location: 'Alexandra Palace, London', url: plan };
  };
  const names = [...new Set(M.flatMap(m => [m.player1, m.player2]))];
  for (const n of names) {
    const mine = M.filter(m => m.player1 === n || m.player2 === n); if (!mine.length) continue;
    const slug = slugify(n); if (!slug) continue;
    write(`kalender/spieler/${slug}.ics`, icsFile(`Darts-WM 2027: ${n}`, `Alle WM-Spiele von ${n} mit deutscher Uhrzeit (Darts aktuell, dartsaktuell.com)`, mine.map(m => gameEvent(m, n))));
    out.players.set(slug, { name: n, games: mine.length });
  }
  out.counts.players = out.players.size;
  // Ein Termin je Spiel, auch wenn zwei Deutsche gegeneinander spielen
  const ger = M.filter(m => GER.has(m.player1) || GER.has(m.player2)).map(m => gameEvent(m, GER.has(m.player1) ? m.player1 : m.player2));
  if (ger.length) { write('kalender/darts-wm-2027-deutsche.ics', icsFile('Darts-WM 2027: die Deutschen', 'Alle WM-Spiele der deutschen Spieler mit deutscher Uhrzeit (Darts aktuell, dartsaktuell.com)', ger)); out.deutsche = '/kalender/darts-wm-2027-deutsche.ics'; }
  out.counts.deutsche = ger.length;

  // 3) Turnierkalender (ganztägig)
  const ev = (data.events || []).filter(e => e.start && e.end && e.name);
  if (ev.length) {
    write('kalender/darts-turniere.ics', icsFile('Darts-Turniere (PDC)', 'Die großen PDC-Turniere mit Datum und Ort (Darts aktuell, dartsaktuell.com). Termine laut PDC, ohne Gewähr.',
      ev.map(e => ({ uid: `turnier-${slugify(e.name)}-${e.start}`, allDay: [String(e.start).slice(0, 10), String(e.end).slice(0, 10)], summary: e.name, location: e.location || '', description: 'Termine laut PDC, ohne Gewähr.\nhttps://dartsaktuell.com/darts-turniere/', url: SITE + '/darts-turniere/' }))));
    out.turniere = '/kalender/darts-turniere.ics';
  }
  out.counts.turniere = ev.length;
  return out;
}

const calLinks = (u, name) => `<a class="btn-y" href="${u}" download>${name}: eintragen (.ics)</a> <a href="webcal://dartsaktuell.com${u}">Abonnieren</a>`;

/* ---------- WM-Bilanz auf der Spielerseite ---------- */
export function playerWm(S, name, { esc, cal }) {
  const mine = S.M.filter(m => (m.player1 === name || m.player2 === name) && S.done(m));
  const slug = cal && cal.players && [...cal.players.entries()].find(([, v]) => v.name === name);
  const calHtml = slug ? `<p class="co-near">${calLinks(`/kalender/spieler/${slug[0]}.ics`, 'Spiele von ' + esc(name))}</p>` : '';
  if (!mine.length) return calHtml ? `<h2>WM-Spiele im Kalender</h2>${calHtml}` : '';
  const wins = mine.filter(m => S.win(m) === name).length;
  const sets = mine.reduce((a, m) => { const me1 = m.player1 === name; return [a[0] + (me1 ? m.sets1 : m.sets2), a[1] + (me1 ? m.sets2 : m.sets1)]; }, [0, 0]);
  const st = mine.filter(m => m.stats && m.stats.p1 && m.stats.p2).map(m => m.player1 === name ? m.stats.p1 : m.stats.p2);
  const mean = f => { const v = st.map(f).filter(x => typeof x === 'number'); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const avg = mean(s => s.average), co = mean(s => s.checkout_pct);
  const n180 = st.reduce((a, s) => a + (s['180s'] || 0), 0), hi = st.reduce((a, s) => Math.max(a, s.highest_checkout || 0), 0);
  const head = ['Spiele', 'Siege', 'Sätze'], row = [mine.length, wins, `${sets[0]}:${sets[1]}`];
  if (st.length) head.push('Ø Average', '180er', 'Höchstes Finish', 'Ø Checkout-Quote'), row.push(`<b>${num(avg)}</b>`, n180, hi || '–', co != null ? num(co, 1) + ' %' : '–');
  return `<h2>WM-Bilanz 2027</h2>${tbl(head, [row])}<p class="note">${st.length ? `Statistiken liegen für ${st.length} von ${mine.length} beendeten Spielen vor; Average und Checkout-Quote sind der Mittelwert dieser Spiele. ` : 'Zu diesen Spielen liegen noch keine Statistiken vor. '}Alle Spieler im Vergleich: <a href="/darts-wm-statistik/">WM-Statistik</a>.</p>${calHtml}`;
}

/* ---------- Seiten ---------- */
export function runde5Pages(c) {
  const { data, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE: SITE_, tippPromo, plSlugs, wmId, cal } = c;
  const pl = n => plSlugs.has(slugify(n)) ? `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n);
  const art = (url, h) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: h, inLanguage: 'de', author: { '@type': 'Organization', name: 'Darts aktuell', url: SITE_ + '/redaktion/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE_ + '/img/icon-512.png' } }, mainEntityOfPage: SITE_ + url, dateModified: new Date().toISOString().slice(0, 10) });
  const mk = ({ url, crumb, parent, title, desc, h1, lead, body, faq, ld = [], freq = 'weekly', noindex = false, pri = '0.7' }) => {
    const trail = [['Darts aktuell', '/'], ...(parent ? [parent] : []), [crumb, url]];
    let html = page({ title, desc, url, type: 'article', ld: [crumbs(trail), art(url, title.split(' | ')[0]), ...(faq ? [faqLd(faq)] : []), ...ld] },
      intro(h1, lead, crumbNav([['Startseite', '/'], ...(parent ? [parent] : []), [crumb, url]]), [url, title.split(' | ')[0] + ' 🎯']) + `<section class="band"><div class="wrap prose rg">${body}${faq ? `<h2 id="faq">Häufige Fragen</h2><div class="faq">${faq.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div>` : ''}</div></section><section class="band"><div class="wrap">${tippPromo}</div></section>`, []);
    if (noindex) html = /<meta name="robots" content="[^"]*">/.test(html) ? html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">') : html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
    write(url.slice(1) + 'index.html', html);
    if (!noindex) pages.push({ url, pri, freq });
  };
  const S = wmStand(data, wmId), stand = standNow();

  /* ---- WM-Statistik ---- */
  {
    const D = S.M.filter(S.done), st = D.filter(m => m.stats && m.stats.p1 && m.stats.p2);
    if (st.length) {
      const by = new Map();
      for (const m of st) for (const [n, s, opp] of [[m.player1, m.stats.p1, m.player2], [m.player2, m.stats.p2, m.player1]]) {
        const e = by.get(n) || { n, g: 0, avg: [], co: [], s180: 0, hi: 0 }; e.g++;
        if (typeof s.average === 'number') e.avg.push(s.average); if (typeof s.checkout_pct === 'number') e.co.push(s.checkout_pct);
        e.s180 += s['180s'] || 0; e.hi = Math.max(e.hi, s.highest_checkout || 0); by.set(n, e);
      }
      const P = [...by.values()].map(e => ({ ...e, a: e.avg.length ? e.avg.reduce((x, y) => x + y, 0) / e.avg.length : null, c: e.co.length ? e.co.reduce((x, y) => x + y, 0) / e.co.length : null }));
      const topA = P.filter(p => p.a != null).sort((x, y) => y.a - x.a || x.n.localeCompare(y.n, 'de')).slice(0, 15);
      const top180 = P.filter(p => p.s180 > 0).sort((x, y) => y.s180 - x.s180 || x.g - y.g || x.n.localeCompare(y.n, 'de')).slice(0, 15);
      const topC = P.filter(p => p.c != null).sort((x, y) => y.c - x.c || x.n.localeCompare(y.n, 'de')).slice(0, 10);
      const topH = P.filter(p => p.hi > 0).sort((x, y) => y.hi - x.hi || x.n.localeCompare(y.n, 'de')).slice(0, 10);
      const total180 = P.reduce((a, p) => a + p.s180, 0);
      const cov = `Die Werte stammen aus den Spielstatistiken von ${st.length} der ${D.length} beendeten Partien${st.length < D.length ? ' (der Statistik-Feed läuft erst seit dem 21. Dezember; ältere Spiele werden nachgetragen, die Ranglisten verändern sich dadurch noch)' : ''}.`;
      const body = `${byline('eigene Spieldaten (Spielstatistiken je Partie), PDC', stand)}
<p>Wer wirft die meisten 180er, wer hat den höchsten Average und wer trifft die Doppel am sichersten? Diese Seite fasst die Statistiken der Darts-WM 2027 <b>je Spieler</b> zusammen. ${esc(cov)} Die besten Einzelspiele stehen unter <a href="/darts-wm-2027/">WM 2027: Bilanz</a>, die Rekorde aller Zeiten unter <a href="/darts-rekorde/">Darts-Rekorde</a>.</p>
<div class="wm-days" role="navigation" aria-label="Inhalt"><a href="#average">Average</a><a href="#180er">180er</a><a href="#checkout">Checkout-Quote</a><a href="#finish">Höchste Finishes</a><a href="#faq">FAQ</a></div>
<h2 id="average">Höchster Durchschnitts-Average</h2><p>Mittelwert der Spiel-Averages. Ein Spieler zählt ab seinem ersten Spiel mit Statistik.</p>${tbl(['#', 'Spieler', 'Ø Average', 'Spiele'], topA.map((p, i) => [i + 1, pl(p.n), `<b>${num(p.a)}</b>`, p.g]))}
<h2 id="180er">Die meisten 180er</h2><p>In den erfassten Spielen fielen bisher <b>${total180.toLocaleString('de-DE')}</b> Maximum-Würfe, im Schnitt ${num(total180 / st.length, 1)} pro Spiel.</p>${tbl(['#', 'Spieler', '180er', 'Spiele'], top180.map((p, i) => [i + 1, pl(p.n), `<b>${p.s180}</b>`, p.g]))}
<h2 id="checkout">Beste Checkout-Quote</h2><p>Mittelwert der Checkout-Quoten (Anteil der getroffenen Doppel-Würfe) je Spiel.</p>${tbl(['#', 'Spieler', 'Ø Checkout-Quote', 'Spiele'], topC.map((p, i) => [i + 1, pl(p.n), `<b>${num(p.c, 1)} %</b>`, p.g]))}
<h2 id="finish">Höchste Finishes</h2>${tbl(['#', 'Spieler', 'Höchstes Finish', 'Spiele'], topH.map((p, i) => [i + 1, pl(p.n), `<b>${p.hi}</b>`, p.g]))}
<p class="co-near"><a href="/darts-wm-ergebnisse/">WM-Ergebnisse</a><a href="/darts-wm-2027/">WM 2027: Bilanz</a><a href="/darts-rekorde/">Darts-Rekorde</a><a href="/liveticker/">Liveticker</a></p>`;
      const faq = [['Wer hat bei der Darts-WM 2027 die meisten 180er geworfen?', `Nach den bisher erfassten Statistiken ${top180[0] ? `${top180[0].n} mit ${top180[0].s180} (in ${top180[0].g} ${top180[0].g === 1 ? 'Spiel' : 'Spielen'})` : 'noch niemand'}. Stand: ${stand}.`],
        ['Wer hat den höchsten Average bei der WM 2027?', topA[0] ? `Im Mittel der erfassten Spiele liegt ${topA[0].n} mit ${num(topA[0].a)} vorn. Stand: ${stand}.` : 'Dazu liegen noch keine Statistiken vor.'],
        ['Woher kommen die Statistiken?', 'Aus den Spielstatistiken je Partie, die wir mit den Ergebnissen in unserer Datenbank speichern. Average und Checkout-Quote sind hier der Mittelwert über die Spiele eines Spielers, nicht über alle Legs gewichtet.']];
      mk({ url: '/darts-wm-statistik/', crumb: 'WM-Statistik', parent: ['Darts-WM 2027', '/darts-wm/'], title: 'Darts-WM 2027 Statistik: 180er, Average & Checkout-Quote je Spieler | Darts aktuell',
        desc: `Darts-WM 2027 in Zahlen: Ranglisten je Spieler mit Average, 180ern, Checkout-Quote und höchstem Finish, berechnet aus den Statistiken von ${st.length} WM-Spielen.`,
        h1: 'Darts-WM 2027 <span>Statistik</span>', lead: 'Average, 180er, Checkout-Quote und höchste Finishes: die Ranglisten aller WM-Spieler, laufend aktualisiert.', body, faq, freq: 'hourly', pri: '0.8' });
    }
  }

  /* ---- Kalender-Seite ---- */
  if (cal && (cal.sessions || cal.deutsche || cal.turniere)) {
    const de = [...cal.players.entries()].filter(([, v]) => c.GER.has(v.name)).sort((a, b) => a[1].name.localeCompare(b[1].name, 'de'));
    const body = `${byline('PDC, eigene Spieldaten', stand)}
<p>Trag die Darts-WM und die großen Turniere in deinen Kalender ein: mit deutscher Uhrzeit, Gegner und Runde. Zum <b>Abonnieren</b> aktualisiert sich der Kalender von selbst, wenn sich Paarungen oder Zeiten ändern (wir bauen die Seite alle 30 Minuten neu). Bei einmaligem Eintragen bleibt der Stand von heute.</p>
<h2>Kalender zum Eintragen</h2><ul class="cal-list">
${cal.sessions ? `<li><b>WM-Sessions:</b> alle ${cal.counts.sessions} Sessions mit den Paarungen. ${calLinks(cal.sessions, 'WM-Sessions')}</li>` : ''}
${cal.deutsche ? `<li><b>Die Deutschen bei der WM:</b> ${cal.counts.deutsche} Spiele von Clemens, Schindler, Pietreczko, Hopp und Co. ${calLinks(cal.deutsche, 'Die Deutschen')}</li>` : ''}
${cal.turniere ? `<li><b>Darts-Turniere:</b> ${cal.counts.turniere} große PDC-Turniere mit Ort, ganztägig. ${calLinks(cal.turniere, 'Turniere')}</li>` : ''}</ul>
${de.length ? `<h2>Ein Spieler</h2><p>Für jeden WM-Spieler gibt es einen eigenen Kalender, auf seiner Spielerseite unter „WM-Bilanz“. Die deutschen Spieler:</p><ul class="cal-list">${de.map(([s, v]) => `<li>${pl(v.name)}: ${calLinks(`/kalender/spieler/${s}.ics`, esc(v.name.split(' ').pop()))}</li>`).join('')}</ul>` : ''}
<h2>So geht es</h2><ul><li><b>iPhone und Mac:</b> auf „Abonnieren“ tippen und bestätigen. Die Datei „.ics“ öffnet sich in der Kalender-App.</li>
<li><b>Google Kalender:</b> im Browser unter „Weitere Kalender“ → „Per URL“ den Link der .ics-Datei einfügen (Rechtsklick auf „eintragen“ → Link kopieren). Google lädt Abos nur alle paar Stunden neu.</li>
<li><b>Outlook:</b> „Kalender hinzufügen“ → „Aus dem Internet“ und den Link einfügen.</li></ul>
<p class="note">Die Ansetzung gilt je Session. Wann ein einzelnes Spiel genau beginnt, hängt von den Spielen davor ab; die Zeit im Kalender ist der Session-Beginn laut Spielplan. Alle Zeiten: deutsche Zeit. Den vollen Plan gibt es im <a href="/darts-wm-spielplan/">WM-Spielplan</a>.</p>
<p class="co-near"><a href="/darts-wm-spielplan/">WM-Spielplan</a><a href="/darts-turniere/">Turnierkalender</a><a href="/darts-wm-deutsche-spieler/">Deutsche Spieler</a><a href="/darts-heute/">Darts heute</a></p>`;
    const faq = [['Wie trage ich die Darts-WM in meinen Kalender ein?', 'Auf dieser Seite bei „WM-Sessions“ oder bei einem Spieler auf „eintragen“ klicken oder „Abonnieren“ wählen. Die Datei öffnet sich in der Kalender-App; beim Abonnieren aktualisiert sie sich automatisch.'],
      ['Sind die Uhrzeiten deutsche Zeit?', 'Ja. Die Kalender enthalten die Zeiten als feste Zeitpunkte, dein Gerät zeigt sie in deiner Zeitzone an. In Deutschland entspricht das der Zeit im Spielplan.'],
      ['Warum steht im Kalender die Session-Zeit und nicht die Anwurfzeit?', 'Die PDC legt Sessions fest, die einzelnen Spiele laufen nacheinander. Wann ein Spiel genau beginnt, steht erst kurz vorher fest.']];
    mk({ url: '/darts-kalender/', crumb: 'Darts-Kalender', title: 'Darts-Kalender: WM-Spielplan und Turniere als .ics zum Abonnieren | Darts aktuell',
      desc: 'Darts-Kalender zum Eintragen und Abonnieren: WM-Sessions, Spiele der deutschen Spieler und alle großen PDC-Turniere für Apple, Google und Outlook.',
      h1: 'Darts-<span>Kalender</span>', lead: 'WM-Spiele und Turniere mit deutscher Uhrzeit direkt in dein Handy: zum Eintragen oder Abonnieren.', body, faq, freq: 'daily', pri: '0.8' });
  }

  /* ---- Rückblick je WM (aus FINALS abgeleitet) ---- */
  {
    const all = [...FINALS].sort((a, b) => a[0] - b[0]);
    const y1 = all[0][0], y2 = all[all.length - 1][0];
    const titles = (n, upTo) => all.filter(f => f[1] === n && f[0] <= upTo).length;
    const finalsOf = (n, upTo) => all.filter(f => (f[1] === n || f[3] === n) && f[0] <= upTo);
    const sets = s => String(s).split(':').map(Number);
    const bio = n => { const b = BIO[slugify(n)]; return b && b.txt ? `<h2>Zu ${esc(n)} (Stand Dezember 2026)</h2><p>${esc(b.txt)}</p>` : ''; };
    for (const [y, w, sc, r] of all) {
      const [sw, sl] = sets(sc), need = sw;
      const prev = all.find(f => f[0] === y - 1), next = all.find(f => f[0] === y + 1);
      const nTitle = titles(w, y), nFinW = finalsOf(w, y).length, nFinR = finalsOf(r, y).length;
      const earlier = all.filter(f => f[0] < y && ((f[1] === w && f[3] === r) || (f[1] === r && f[3] === w)));
      const facts = [];
      facts.push(`<li><b>Titel Nr. ${nTitle}:</b> ${esc(w)} ${nTitle === 1 ? 'holte sich bei der PDC-WM zum ersten Mal den Titel' : `gewann damit seinen ${ord(nTitle)} PDC-WM-Titel`} (PDC-WM-Finale Nr. ${nFinW}).</li>`);
      if (prev) facts.push(`<li><b>Titelverteidiger</b> war ${esc(prev[1])}${prev[1] === w ? '; er verteidigte den Titel erfolgreich' : `; den Titel holte diesmal ${esc(w)}`}.</li>`);
      facts.push(`<li><b>Finalgegner</b> ${esc(r)} stand ${nFinR === 1 ? 'zum ersten Mal' : `zum ${ord(nFinR)} Mal`} in einem PDC-WM-Finale.</li>`);
      if (earlier.length) facts.push(`<li><b>Wiedersehen im Finale:</b> ${esc(w)} und ${esc(r)} trafen sich schon ${earlier.map(f => `${f[0]} (${f[1]} gewann ${f[2]})`).join(' und ')} im WM-Finale.</li>`);
      if (sl === 0) facts.push(`<li><b>Zu null:</b> ${esc(r)} gewann im Finale keinen Satz.</li>`);
      else if (sl === need - 1) facts.push(`<li><b>Entscheidungssatz:</b> Beim ${esc(sc)} ging es bis zum letzten möglichen Satz.</li>`);
      const winEra = y <= 2007 ? 'Das Finale wurde im Circus Tavern in Purfleet gespielt.' : 'Gespielt wurde im Alexandra Palace in London.';
      const body = `${byline('Wikipedia (Liste der WM-Finals), PDC', stand)}
<p>Bei der Darts-WM ${y} gewann <b>${pl(w)}</b> das Finale mit <b>${esc(sc)}</b> gegen <b>${pl(r)}</b>. ${winEra}</p>
<h2>Das Finale ${y} in Zahlen</h2><ul>${facts.join('')}</ul>
${bio(w)}${y >= 2020 && BIO[slugify(r)] ? bio(r) : ''}
<h2>Weitere WMs</h2><p class="co-near">${prev ? `<a href="/darts-wm-${prev[0]}/">WM ${prev[0]}</a>` : ''}${next ? `<a href="/darts-wm-${next[0]}/">WM ${next[0]}</a>` : `<a href="/darts-wm-${y + 1}/">WM ${y + 1}</a>`}<a href="/darts-weltmeister/">Alle Weltmeister</a><a href="/darts-wm-preisgeld/">WM-Preisgeld</a><a href="/darts-rekorde/">Darts-Rekorde</a></p>`;
      const faq = [[`Wer wurde ${y} Darts-Weltmeister?`, `${w} gewann die PDC-WM ${y} mit ${sc} im Finale gegen ${r}.`],
        [`Wer war Finalgegner bei der WM ${y}?`, `${r} verlor das Finale gegen ${w} mit ${sl}:${sw}.`]];
      mk({ url: `/darts-wm-${y}/`, crumb: `WM ${y}`, parent: ['Darts-Weltmeister', '/darts-weltmeister/'], title: `Darts-WM ${y}: ${w} ist Weltmeister (${sc} gegen ${r}) | Darts aktuell`,
        desc: `Darts-WM ${y} im Rückblick: ${w} schlug ${r} im Finale mit ${sc}. Finalduell, Titelzahl, Titelverteidiger und Einordnung.`,
        h1: `Darts-WM ${y}: <span>${esc(w)}</span> ist Weltmeister`, lead: `Rückblick auf die PDC-Weltmeisterschaft ${y}: Finale ${esc(sc)} gegen ${esc(r)}.`, body, faq, freq: 'yearly', pri: '0.5', noindex: y < INDEX_AB });
    }
  }
}
