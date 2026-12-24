// WM-Ergebnisse auf Englisch und Niederländisch (23.12.2026) – Gegenstück zu /darts-wm-ergebnisse/ (scripts/build.mjs)
// /en/world-darts-championship-results/ und /nl/wk-darts-uitslagen/, alle 30 Minuten aus `matches` neu gebaut.
import { INTL, langExt } from './i18n.mjs';
const ROUNDS = ['Finale', 'Halbfinale', 'Viertelfinale', 'Achtelfinale', '3. Runde', '2. Runde', '1. Runde'];
export const RN = {
  en: { '1. Runde': 'Round 1', '2. Runde': 'Round 2', '3. Runde': 'Round 3', Achtelfinale: 'Last 16', Viertelfinale: 'Quarter-finals', Halbfinale: 'Semi-finals', Finale: 'Final' },
  nl: { '1. Runde': '1e ronde', '2. Runde': '2e ronde', '3. Runde': '3e ronde', Achtelfinale: 'Achtste finales', Viertelfinale: 'Kwartfinales', Halbfinale: 'Halve finales', Finale: 'Finale' },
  ...langExt('rn')
};
export const X = {
  en: { url: '/en/world-darts-championship-results/', crumb: 'Results', hub: ['Worlds 2027', '/en/world-darts-championship/'],
    title: 'World Darts Championship 2027 results: every score & who is out',
    desc: (n, d) => `All 2027 World Darts Championship results from Ally Pally (as of ${d}): ${n} matches played, scores by round and who is out or still in.`,
    h1: 'World Championship 2027 <span>results</span>', intro: (r, a, f) => `Every score from Ally Pally by round – newest first. ${r ? `Now playing: ${r}; ${a} of ${f} players are still in.` : ''}`,
    stand: (s, d, a) => `As of ${s} (UK time) – ${d} of ${a} scheduled matches finished. Updated every 30 minutes.`,
    open: n => `${n} match${n === 1 ? '' : 'es'} to play`, out: 'Who is out of the World Darts Championship 2027?', alive: 'Still in', outIn: r => `Out in ${r}`,
    stat: 'Highest averages so far', statNote: (n, d) => `Based on ${n} of ${d} finished matches with statistics.`, th: ['Player', 'Average', 'Match'],
    near: [['Schedule', '/en/darts-world-championship-schedule/'], ['Bracket', '/en/world-darts-championship-bracket/'], ['Live scores', '/en/live-scores/'], ['Prize money', '/en/world-darts-championship-prize-money/'], ['Predictor', '/en/darts-predictor/'], ['Darts news', '/en/news/']],
    locale: 'en-GB', tz: 'Europe/London', beat: (w, s, l) => `${w} beat ${l} ${s}` },
  nl: { url: '/nl/wk-darts-uitslagen/', crumb: 'Uitslagen', hub: ['WK 2027', '/nl/wk-darts/'],
    title: 'WK darts 2027 uitslagen per ronde & wie is eruit | Darts aktuell',
    desc: (n, d) => `Alle uitslagen van het WK darts 2027 in Ally Pally (stand ${d}): ${n} wedstrijden gespeeld, uitslagen per ronde, uitgeschakelde spelers en wie nog meedoet.`,
    h1: 'WK darts 2027 <span>uitslagen</span>', intro: (r, a, f) => `Alle uitslagen uit Ally Pally per ronde – nieuwste eerst. ${r ? `Nu bezig: ${r}; ${a} van de ${f} spelers doen nog mee.` : ''}`,
    stand: (s, d, a) => `Stand: ${s} uur – ${d} van ${a} geplande wedstrijden gespeeld. Elke 30 minuten bijgewerkt.`,
    open: n => `nog ${n} wedstrijd${n === 1 ? '' : 'en'}`, out: 'Wie is uitgeschakeld op het WK darts 2027?', alive: 'Nog in het toernooi', outIn: r => `Uitgeschakeld in de ${r}`,
    stat: 'Hoogste gemiddelden tot nu toe', statNote: (n, d) => `Op basis van ${n} van ${d} gespeelde wedstrijden met statistieken.`, th: ['Speler', 'Gemiddelde', 'Wedstrijd'],
    near: [['Speelschema', '/nl/wk-darts-speelschema/'], ['Toernooischema', '/nl/wk-darts-toernooischema/'], ['Live-uitslagen', '/nl/live-uitslagen/'], ['Prijzengeld', '/nl/wk-darts-prijzengeld/'], ['WK-poule', '/nl/wk-darts-poule/'], ['Dartsnieuws', '/nl/nieuws/']],
    locale: 'nl-NL', tz: 'Europe/Amsterdam', beat: (w, s, l) => `${w} wint ${s} van ${l}` },
  ...langExt('wmRes')
};

export function wmResultsIntl({ data, esc, slugify, write, crumbs, pages, PAGERS, PL_BASE }) {
  const isDone = m => m.sets1 != null && m.sets2 != null;
  const all = (data.matches || []).filter(m => m.player1 && m.player2 && m.starts_at && /^WM27-/.test(m.ext_key || 'WM27-'));
  const done = all.filter(isDone);
  if (!done.length) return 0;
  const loser = m => m.sets1 > m.sets2 ? m.player2 : m.player1;
  const out = new Map(); for (const m of done) out.set(loser(m), m);
  const field = new Set(all.flatMap(m => [m.player1, m.player2]).filter(n => !/^(tbd|tba)$/i.test(n)));
  const alive = [...field].filter(n => !out.has(n)).sort((a, b) => a.localeCompare(b));
  // früheste Runde mit noch offenen Spielen = laufende Runde
  const curRound = [...ROUNDS].reverse().find(r => all.some(m => m.round === r && !isDone(m))) || null;
  const st = done.filter(m => m.stats && m.stats.p1 && m.stats.p2);
  const perf = st.flatMap(m => [[m.player1, m.stats.p1, m], [m.player2, m.stats.p2, m]]).filter(p => p[1].average != null).sort((a, b) => b[1].average - a[1].average).slice(0, 10);
  let n = 0;
  for (const C of INTL) {
    const PG = PAGERS[C]; if (!PG) continue;
    const x = X[C], r = RN[C], url = x.url;
    const pl = nm => `<a href="${PL_BASE[C]}${slugify(nm)}/">${esc(nm)}</a>`;
    const fd = iso => new Date(iso).toLocaleDateString(x.locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: x.tz });
    const stand = new Date().toLocaleString(x.locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: x.tz });
    const card = m => { const w1 = m.sets1 > m.sets2; return `<li><span class="wr-d">${esc(fd(m.starts_at))}</span> <span class="${w1 ? 'wr-w' : ''}">${pl(m.player1)}</span> <b>${m.sets1}–${m.sets2}</b> <span class="${w1 ? '' : 'wr-w'}">${pl(m.player2)}</span></li>`; };
    const roundsIn = ROUNDS.filter(R => done.some(m => m.round === R));
    const toc = `<div class="wm-days" role="navigation" aria-label="${esc(x.crumb)}">${roundsIn.map(R => `<a href="#${slugify(r[R])}">${esc(r[R])}</a>`).join('')}<a href="#out">${esc(x.alive)}</a></div>`;
    const rounds = roundsIn.map(R => { const rs = done.filter(m => m.round === R).sort((a, b) => b.starts_at.localeCompare(a.starts_at)); const op = all.filter(m => m.round === R && !isDone(m)).length;
      return `<h2 id="${slugify(r[R])}">${esc(r[R])}: ${rs.length}${op ? ` <small>(${x.open(op)})</small>` : ''}</h2><ul class="wr-list">${rs.map(card).join('')}</ul>`; }).join('');
    const outBy = [...ROUNDS].reverse().map(R => [R, [...out.entries()].filter(([, m]) => m.round === R).map(([nm]) => nm).sort((a, b) => a.localeCompare(b))]).filter(([, l]) => l.length);
    const statBox = perf.length >= 5 ? `<h2 id="stats">${esc(x.stat)}</h2><p class="note">${esc(x.statNote(st.length, done.length))}</p><table class="stack"><thead><tr>${x.th.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${perf.map(([nm, s, m]) => `<tr><td data-l="${x.th[0]}">${pl(nm)}</td><td data-l="${x.th[1]}">${s.average.toLocaleString(x.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td><td data-l="${x.th[2]}">${esc(m.player1)} ${m.sets1}–${m.sets2} ${esc(m.player2)}</td></tr>`).join('')}</tbody></table>` : '';
    const body = `<section class="band"><div class="wrap dh"><p class="note dh-stand">${esc(x.stand(stand, done.length, all.length))}</p>${toc}${rounds}
<h2 id="out">${esc(x.out)}</h2>${outBy.map(([R, l]) => `<p><b>${esc(x.outIn(r[R]))}:</b> ${l.map(pl).join(', ')}</p>`).join('')}
<h3>${esc(x.alive)} (${alive.length})</h3><p>${alive.map(pl).join(', ')}</p>${statBox}
<p class="co-near">${x.near.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join('')}</p>${PG.promo || ''}</div></section>`;
    const last = [...done].sort((a, b) => b.starts_at.localeCompare(a.starts_at)).slice(0, 5);
    const faq = [[x.out, `${out.size}: ${last.map(loser).join(', ')} …`], [x.latestQ || (C === 'en' ? 'What are the latest World Darts Championship results?' : 'Wat zijn de laatste uitslagen van het WK darts?'), last.map(m => x.beat(m.sets1 > m.sets2 ? m.player1 : m.player2, `${Math.max(m.sets1, m.sets2)}–${Math.min(m.sets1, m.sets2)}`, loser(m))).join('; ') + '.']];
    write(url.slice(1) + 'index.html', PG.page({ title: x.title, desc: x.desc(done.length, stand.split(',')[0]), url, de: '/darts-wm-ergebnisse/',
      ld: [crumbs([['Darts aktuell', PG.home], [x.hub[0], x.hub[1]], [x.crumb, url]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
      PG.intro(x.h1, esc(x.intro(curRound ? r[curRound] : '', alive.length, field.size)), PG.crumbs([[PG.T.home, PG.home], [x.hub[0], x.hub[1]], [x.crumb, url]]), [url, x.crumb]) + body, ['app']));
    pages.push({ url, pri: '0.8', freq: 'hourly' }); n++;
  }
  return n;
}
