// SEO-Runde 5 (nur Deutsch, 24.12.2026): die Schlussphase der WM 2027 (27.12.–3.1.), das größte Suchfenster des Jahres.
//  - Spielseiten auch für die 2. Runde bis zum Finale (/darts-wm/<spieler1>-vs-<spieler2>/), sobald beide Spieler in `matches`
//    stehen: Vorschau mit WM-Weg, Averages/180er/Finishes aus unseren Spielstatistiken, Weltrangliste, Live-/Ergebnisblock,
//    Satzverlauf, nächste Runde – und SportsEvent-Daten. Bisher gab es Spielseiten nur für die 64 Erstrunden-Duelle.
//  - Rundenseiten /darts-wm-3-runde/, /darts-wm-achtelfinale/, /darts-wm-viertelfinale/, /darts-wm-halbfinale/, /darts-wm-finale/:
//    klare Antwort auf „Wann ist das Viertelfinale/Finale?“ (Datum, Uhrzeit, TV, Preisgeld), Paarungen bzw. mögliche Paarungen,
//    wer noch dabei ist, Ergebnisse – alles aus `matches`, also bei jedem 30-Minuten-Build aktuell.
//  - matchPath(): Adresse der Spielseite zu einer Zeile aus `matches` (für Links aus Spielplan, Ergebnissen, Spielerseiten).
// Quellen (Stand 24.12.2026): Wikipedia „2027 PDC World Darts Championship“ (Format, Preisgeld, Paarungen), Sky Sports (Termine der Runden),
// SPORT1/DAZN (TV, wie im Rest der Seite). Statistiken: Live-Datenfeed der Seite (nicht für jedes Spiel vorhanden, das steht dabei).

export const ROUNDS = ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'];
const BEST = [5, 5, 7, 7, 9, 11, 13];
const PRIZE = [15000, 25000, 35000, 60000, 100000, 200000, 400000, 1000000];
// Termine laut Sky Sports (Spielplan der PDC); Uhrzeiten kommen aus `matches`, sobald die Spiele eingetragen sind
const DAYS = ['11.–19. Dezember 2026', '20.–23. Dezember 2026', 'Sonntag, 27. bis Dienstag, 29. Dezember 2026', 'Dienstag, 29. und Mittwoch, 30. Dezember 2026', 'Freitag, 1. Januar 2027', 'Samstag, 2. Januar 2027', 'Sonntag, 3. Januar 2027'];
const DAY0 = ['2026-12-11', '2026-12-20', '2026-12-27', '2026-12-29', '2027-01-01', '2027-01-02', '2027-01-03'];
const DAY1 = ['2026-12-19', '2026-12-23', '2026-12-29', '2026-12-30', '2027-01-01', '2027-01-02', '2027-01-03'];
// Sessions, solange die Spiele noch nicht eingetragen sind (Muster der PDC-Spielpläne 2025 und 2026)
const SESS_HINT = ['', '', 'je eine Nachmittags- und eine Abend-Session', 'Nachmittags- und Abend-Sessions', 'Nachmittags- und Abend-Session (je zwei Viertelfinals)', 'eine Abend-Session mit beiden Halbfinals', 'Abend-Session; Anwurf traditionell gegen 21 Uhr deutscher Zeit (20 Uhr in London)'];
const ROUND_URL = { '3. Runde': '/darts-wm-3-runde/', 'Achtelfinale': '/darts-wm-achtelfinale/', 'Viertelfinale': '/darts-wm-viertelfinale/', 'Halbfinale': '/darts-wm-halbfinale/', 'Finale': '/darts-wm-finale/' };
const SRC = {
  wiki: ['https://en.wikipedia.org/wiki/2027_PDC_World_Darts_Championship', 'Wikipedia: 2027 PDC World Darts Championship'],
  sky: ['https://www.skysports.com/news/13618783/world-darts-championship-2027-schedule-and-dates-for-luke-littler-michael-van-gerwen-beau-greaves-matches-confirmed', 'Sky Sports (Termine)'],
  s1: ['https://www.sport1.de/news/darts-sport/2026/02/darts-sport1-baut-darts-prasenz-im-free-tv-weiter-aus', 'SPORT1 (TV-Rechte)']
};
const srcLinks = (...k) => k.map(x => `<a href="${SRC[x][0]}" rel="noopener" target="_blank">${SRC[x][1]}</a>`).join(', ');
const gbp = n => '£' + Number(n).toLocaleString('de-DE');
const eur = n => (Math.round(n * 1.17 / 1000) * 1000).toLocaleString('de-DE') + ' €';
const num = (x, d = 2) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const real = n => n && !/^(tbd|tba|offen|n\.n\.)$/i.test(String(n).trim());
const isDone = m => m && m.sets1 != null && m.sets2 != null && m.sets1 !== m.sets2;
const isLive = m => m && !isDone(m) && m.live_s1 != null && m.live_s2 != null;
const winner = m => isDone(m) ? (m.sets1 > m.sets2 ? m.player1 : m.player2) : null;
const loser = m => isDone(m) ? (m.sets1 > m.sets2 ? m.player2 : m.player1) : null;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Adresse der Spielseite zu einer Zeile aus `matches`: 1. Runde in der Reihenfolge der Auslosung (wie wm-extra.mjs), danach wie in der Datenbank
export function matchPath(m, ties, slugify) {
  if (!m || !real(m.player1) || !real(m.player2)) return null;
  if (m.round === '1. Runde') {
    const t = (ties || []).find(t => (t.p1 === m.player1 && t.p2 === m.player2) || (t.p1 === m.player2 && t.p2 === m.player1));
    return t ? `/darts-wm/${slugify(t.p1)}-vs-${slugify(t.p2)}/` : null;
  }
  if (!ROUNDS.includes(m.round)) return null;
  return `/darts-wm/${slugify(m.player1)}-vs-${slugify(m.player2)}/`;
}

export function runde5Pages(c) {
  const { data, DRAW, GER, oom, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, TZ, plSlugs, FINALS } = c;
  if (!DRAW || !data.matches || !data.matches.length) return { n: 0 };
  const T = DRAW.ties, all = data.matches.filter(m => m.starts_at && ROUNDS.includes(m.round));
  const mOf = (a, b) => all.find(m => (m.player1 === a && m.player2 === b) || (m.player1 === b && m.player2 === a)) || null;
  const winOf = (a, b) => { const m = a && b ? mOf(a, b) : null; return winner(m); };
  const oomOf = n => oom.find(r => r.player === n) || null;
  const seedOf = n => { const t = T.find(t => t.p1 === n && t.seed); return t ? t.seed : null; };
  const mp = m => matchPath(m, T, slugify);
  const pl = n => real(n) ? (plSlugs.has(slugify(n)) ? `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n)) + (GER.has(n) ? ' <span class="flag" title="Deutschland">DE</span>' : '') : 'offen';
  const fD = iso => new Date(iso).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ });
  const fDs = iso => new Date(iso).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: TZ });
  const fT = iso => new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
  const sess = iso => (+fT(iso).slice(0, 2)) < 17 ? 'Nachmittags-Session' : 'Abend-Session';
  const today = dayOf(new Date().toISOString());
  const stand = new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }); // nur das Datum: sonst gilt jede Seite bei jedem Build als geändert (lastmod/IndexNow)
  const byline = `<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a>, Stand: ${stand}. Ergebnisse werden alle 30 Minuten aktualisiert. Quellen: ${srcLinks('wiki', 'sky', 's1')}</p>`;
  const TV = 'SPORT1 (Free-TV und kostenloser Stream) und DAZN';

  // Turnierbaum aus der Auslosung: slots[r][i] = [Spieler A, Spieler B] (null = noch offen)
  const slots = [T.map(t => [t.p1, t.p2])];
  for (let r = 1; r < 7; r++) { const prev = slots[r - 1], cur = []; for (let i = 0; i < prev.length; i += 2) cur.push([winOf(...(prev[i] || [])), winOf(...(prev[i + 1] || []))]); slots.push(cur); }
  const slotIdx = (r, a, b) => slots[r] ? slots[r].findIndex(p => p && ((p[0] === a && p[1] === b) || (p[0] === b && p[1] === a))) : -1;
  // Abweichung Datenbank ↔ Turnierbaum melden (dann fehlt nur der Hinweis „nächste Runde“, sonst nichts)
  const miss = all.filter(m => m.round !== '1. Runde' && real(m.player1) && real(m.player2) && slotIdx(ROUNDS.indexOf(m.round), m.player1, m.player2) < 0);
  if (miss.length) console.warn(`Runde 5: ${miss.length} Spiele passen nicht in den Turnierbaum aus data/draw.json (z. B. ${miss[0].player1} – ${miss[0].player2})`);

  // WM-Bilanz eines Spielers bis vor ein bestimmtes Spiel (oder insgesamt)
  const before = (n, m0) => all.filter(m => (m.player1 === n || m.player2 === n) && isDone(m) && (!m0 || (m !== m0 && ROUNDS.indexOf(m.round) < ROUNDS.indexOf(m0.round)))).sort((a, b) => ROUNDS.indexOf(a.round) - ROUNDS.indexOf(b.round));
  const me = (m, n) => m.player1 === n ? 'p1' : 'p2';
  const agg = (n, ms) => {
    const st = ms.filter(m => m.stats && m.stats[me(m, n)] && m.stats[me(m, n)].average != null).map(m => m.stats[me(m, n)]);
    const sets = ms.reduce((s, m) => { const k = me(m, n); s[0] += k === 'p1' ? m.sets1 : m.sets2; s[1] += k === 'p1' ? m.sets2 : m.sets1; return s; }, [0, 0]);
    const mean = k => { const v = st.map(x => x[k]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
    return { n: ms.length, statN: st.length, sets, avg: mean('average'), co: mean('checkout_pct'), t80: st.length ? st.reduce((a, x) => a + (x['180s'] || 0), 0) : null, hi: st.length ? Math.max(...st.map(x => x.highest_checkout || 0)) : null, best: st.length ? Math.max(...st.map(x => x.average || 0)) : null };
  };
  const scoreFor = (m, n) => me(m, n) === 'p1' ? `${m.sets1}:${m.sets2}` : `${m.sets2}:${m.sets1}`;
  const opp = (m, n) => m.player1 === n ? m.player2 : m.player1;
  const avgOf = (m, n) => m.stats && m.stats[me(m, n)] && m.stats[me(m, n)].average != null ? num(m.stats[me(m, n)].average) : '–';
  const inR = r => /Runde/.test(r) ? `in der ${r}` : `im ${r}`;
  const ofR = r => /Runde/.test(r) ? `der ${r}` : `des ${r}s`;

  /* ---------- 1) Spielseiten 2. Runde bis Finale ---------- */
  let nM = 0;
  const done1 = new Set();
  for (const m of all.filter(m => m.round !== '1. Runde')) {
    const url = mp(m); if (!url || done1.has(url)) continue; done1.add(url);
    const r = ROUNDS.indexOf(m.round), A = m.player1, B = m.player2, d = isDone(m), live = isLive(m);
    const W = winner(m), L = loser(m);
    const fa = before(A, m), fb = before(B, m), ga = agg(A, fa), gb = agg(B, fb);
    const r1 = oomOf(A), r2 = oomOf(B);
    const when = `${fD(m.starts_at)}, ca. ${fT(m.starts_at)} Uhr (${sess(m.lock_at || m.starts_at)}${m.lock_at && m.lock_at !== m.starts_at ? ` ab ${fT(m.lock_at)} Uhr` : ''})`;
    const roundUrl = ROUND_URL[m.round];
    // nächste Runde aus dem Turnierbaum
    let nextHtml = '', nextFaq = '';
    if (r < 6) {
      const i = slotIdx(r, A, B), nr = ROUNDS[r + 1];
      const later = W ? all.find(x => x.round === nr && (x.player1 === W || x.player2 === W)) : null;
      if (later && real(later.player1) && real(later.player2)) {
        const o = opp(later, W), u = mp(later);
        nextHtml = `<p>${esc(W)} trifft ${inR(nr)} auf ${pl(o)}${isDone(later) ? ` – <a href="${u}">Ergebnis: ${esc(later.player1)} ${later.sets1}:${later.sets2} ${esc(later.player2)}</a>` : ` – <a href="${u}">Vorschau: ${esc(W)} gegen ${esc(o)}</a> (${fDs(later.starts_at)}, ca. ${fT(later.starts_at)} Uhr)`}.</p>`;
        nextFaq = `${W} trifft ${inR(nr)} auf ${o}${isDone(later) ? '' : ` (${fDs(later.starts_at)}, ca. ${fT(later.starts_at)} Uhr)`}.`;
      } else if (i >= 0) {
        const nb = slots[r][i ^ 1] || [null, null], nbM = real(nb[0]) && real(nb[1]) ? mOf(nb[0], nb[1]) : null, nbW = winner(nbM);
        const who = W ? esc(W) : 'Der Sieger';
        if (nbW) { nextHtml = `<p>${who} trifft ${inR(nr)} auf ${pl(nbW)} (${esc(nbM.player1)} ${nbM.sets1}:${nbM.sets2} ${esc(nbM.player2)}).</p>`; nextFaq = `${W || 'Der Sieger'} trifft ${inR(nr)} auf ${nbW}.`; }
        else if (nbM) { nextHtml = `<p>${who} trifft ${inR(nr)} auf den Sieger aus <a href="${mp(nbM)}">${esc(nbM.player1)} gegen ${esc(nbM.player2)}</a> (${fDs(nbM.starts_at)}, ca. ${fT(nbM.starts_at)} Uhr).</p>`; nextFaq = `${W || 'Der Sieger'} trifft ${inR(nr)} auf den Sieger aus ${nbM.player1} gegen ${nbM.player2}.`; }
        else { const cand = nb.filter(real); nextHtml = `<p>${who} trifft ${inR(nr)} auf ${cand.length ? cand.map(pl).join(' oder ') : 'einen Spieler aus dem Nachbar-Ast des Turnierbaums'}.</p>`; nextFaq = `${W || 'Der Sieger'} trifft ${inR(nr)} auf ${cand.length ? cand.join(' oder ') : 'einen Spieler aus dem Nachbar-Ast'}.`; }
      }
    }
    // Vorschau-Text nur aus Daten
    const fav = r1 && r2 ? (r1.rank < r2.rank ? A : B) : r1 ? A : r2 ? B : null, und = fav === A ? B : A;
    const rkTxt = fav ? `Laut PDC-Weltrangliste ${d ? 'ging' : 'geht'} <b>${esc(fav)}</b> (Platz ${oomOf(fav).rank}${seedOf(fav) ? `, an ${seedOf(fav)} gesetzt` : ''}) als Favorit in die Partie; ${esc(und)} ${oomOf(und) ? `${d ? 'stand' : 'steht'} auf Platz ${oomOf(und).rank}` : 'ist nicht unter den Top 128'}.` : 'Beide stehen nicht unter den Top 128 der Weltrangliste.';
    const formTxt = ga.statN && gb.statN ? (() => { const df = ga.avg - gb.avg, hi = df >= 0 ? A : B;
      return ` Bei dieser WM spielte ${esc(A)} bisher im Schnitt <b>${num(ga.avg)}</b> Punkte (${ga.statN} ${ga.statN === 1 ? 'Spiel' : 'Spiele'} mit Statistik), ${esc(B)} <b>${num(gb.avg)}</b>${Math.abs(df) >= 1.5 ? ` – vom Average her hat ${esc(hi)} die Nase vorn` : ' – fast gleichauf'}.`; })() : '';
    const setTxt = fa.length && fb.length ? ` Auf dem Weg hierher gewann ${esc(A)} ${ga.sets[0]}:${ga.sets[1]} Sätze, ${esc(B)} ${gb.sets[0]}:${gb.sets[1]}.` : '';
    const deTxt = GER.has(A) || GER.has(B) ? `<p>Aus deutscher Sicht: ${GER.has(A) && GER.has(B) ? `ein deutsches Duell – ein Deutscher ${d ? 'war' : 'ist'} sicher in der nächsten Runde` : (() => { const g = GER.has(A) ? A : B; return d ? (g === W ? `${esc(g)} ist weiter und bleibt im Rennen um den Titel` : `${esc(g)} ist ausgeschieden`) : `${esc(g)} ist einer der Deutschen, die bei dieser WM noch dabei sind`; })()}.</p>` : '';
    const prevTxt = `<p>${rkTxt}${formTxt}${setTxt} Gespielt wird über <b>Best of ${BEST[r]} Sätze</b> – wer zuerst ${(BEST[r] + 1) / 2} Sätze gewinnt, ist weiter.</p>${deTxt}`;
    // WM-Weg beider Spieler
    const pathT = (n, ms) => ms.length ? `<h3>${esc(n)}</h3><div class="kt-scroll"><table class="mt-cmp mt-path"><thead><tr><th>Runde</th><th>Gegner</th><th>Ergebnis</th><th>Average</th></tr></thead><tbody>${ms.map(x => `<tr><td><a href="${mp(x)}">${esc(x.round)}</a></td><td>${pl(opp(x, n))}</td><td>${scoreFor(x, n)}</td><td>${avgOf(x, n)}</td></tr>`).join('')}</tbody></table></div>` : '';
    const row = (lab, a, b) => `<tr><th>${lab}</th><td>${a}</td><td>${b}</td></tr>`;
    const cmp = `<div class="kt-scroll"><table class="mt-cmp"><thead><tr><th></th><th>${esc(A)}</th><th>${esc(B)}</th></tr></thead><tbody>
${row('Setzplatz', seedOf(A) || '–', seedOf(B) || '–')}${row('PDC-Weltrangliste', r1 ? `Platz ${r1.rank}` : 'nicht in den Top 128', r2 ? `Platz ${r2.rank}` : 'nicht in den Top 128')}
${row('WM-Average bisher', ga.statN ? num(ga.avg) : '–', gb.statN ? num(gb.avg) : '–')}${row('Bester WM-Average', ga.statN ? num(ga.best) : '–', gb.statN ? num(gb.best) : '–')}
${row('180er bei dieser WM', ga.statN ? ga.t80 : '–', gb.statN ? gb.t80 : '–')}${row('Höchstes Finish', ga.statN && ga.hi ? ga.hi : '–', gb.statN && gb.hi ? gb.hi : '–')}
${row('Doppelquote (Schnitt)', ga.statN && ga.co != null ? num(ga.co, 1) + ' %' : '–', gb.statN && gb.co != null ? num(gb.co, 1) + ' %' : '–')}${row('Sätze bei dieser WM', fa.length ? `${ga.sets[0]}:${ga.sets[1]}` : '–', fb.length ? `${gb.sets[0]}:${gb.sets[1]}` : '–')}</tbody></table></div>
<p class="note">Werte aus den Spielstatistiken unseres Live-Datenfeeds; ${ga.statN < fa.length || gb.statN < fb.length ? 'nicht für jedes Spiel liegen Statistiken vor, gezählt sind nur Spiele mit Werten.' : 'gezählt sind alle bisherigen WM-Spiele.'}</p>`;
    // Ergebnis/Live
    let resHtml = '';
    if (d) {
      const S = m.stats && m.stats.p1 && m.stats.p2 ? m.stats : null, sc = `${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)}`;
      const k = (x, f) => x == null ? '–' : f(x);
      const statT = S ? `<h3>Statistik des Spiels</h3><div class="kt-scroll"><table class="mt-cmp"><thead><tr><th></th><th>${esc(A)}</th><th>${esc(B)}</th></tr></thead><tbody>${[['Average', 'average', v => num(v)], ['180er', '180s', v => v], ['140+', '140_plus', v => v], ['100+', '100_plus', v => v], ['Doppelquote', 'checkout_pct', v => num(v, 1) + ' %'], ['Höchstes Finish', 'highest_checkout', v => v]].map(([l, key, f]) => row(l, k(S.p1[key], f), k(S.p2[key], f))).join('')}</tbody></table></div>` : '';
      const log = Array.isArray(m.set_log) && m.set_log.length ? `<p><b>Satzverlauf:</b> ${m.set_log.map(s => `${s.s1}:${s.s2}`).join(' – ')}</p>` : '';
      resHtml = `<div class="mt-result"><h2>Ergebnis</h2><p><b>${esc(W)}</b> gewinnt ${/Runde/.test(m.round) ? `sein Spiel der ${m.round}` : `das ${m.round}`} mit ${sc} Sätzen gegen ${pl(L)}${m.round === 'Finale' ? ` und ist <b>Weltmeister 2027</b> (${gbp(PRIZE[7])})` : ''}. ${esc(L)} scheidet aus und bekommt ${gbp(PRIZE[r])} Preisgeld.</p>${log}${statT}${nextHtml}</div>`;
    } else if (live) resHtml = `<div class="mt-result"><h2>Live</h2><p>Das Spiel läuft gerade: <b>${esc(A)} ${m.live_s1}:${m.live_s2} ${esc(B)}</b> (Sätze${m.live_l1 != null && m.live_l2 != null ? `, im laufenden Satz ${m.live_l1}:${m.live_l2} Legs` : ''}).</p><p><a class="btn-r" href="/liveticker/">Zum Live-Ticker</a></p></div>`;
    const title = d ? `${A} – ${B} ${m.sets1}:${m.sets2}: Ergebnis & Statistik | Darts-WM 2027` : `${A} gegen ${B}: Uhrzeit, TV & Vorschau | Darts-WM 2027`;
    const desc = d ? `Darts-WM 2027, ${m.round}: ${W} schlägt ${L} mit ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)}. Satzverlauf, Average, 180er, Finishes und der nächste Gegner.`
      : `${A} gegen ${B} ${inR(m.round)} der Darts-WM 2027: ${fDs(m.starts_at)}, ca. ${fT(m.starts_at)} Uhr, live bei SPORT1 und DAZN. Averages, WM-Weg und Weltrangliste im Vergleich.`;
    const faq = [
      ...(d ? [[`Wie ist ${A} gegen ${B} ausgegangen?`, `${W} hat ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)} nach Sätzen gewonnen.`]] : []),
      [`Wann spielt ${A} gegen ${B}?`, `${d ? 'Das Spiel war' : 'Das Spiel ist'} für ${strip(when)} im Alexandra Palace in London angesetzt. Die Uhrzeit ist ungefähr – je nach Länge der Spiele davor geht es etwas früher oder später los.`],
      [`Wo läuft ${A} gegen ${B} im TV?`, `In Deutschland überträgt ${TV} die Darts-WM 2027 live.`],
      [`Wer ist Favorit bei ${A} gegen ${B}?`, strip(rkTxt + formTxt)],
      ...(nextFaq ? [[`Gegen wen spielt der Sieger von ${A} gegen ${B}?`, nextFaq]] : [])];
    const trail = [['Darts aktuell', '/'], ['Darts-WM 2027', '/darts-wm/'], roundUrl ? [`WM ${m.round}`, roundUrl] : ['WM-Ergebnisse', '/darts-wm-ergebnisse/'], [`${A} – ${B}`, url]];
    const ld = [crumbs(trail), { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${A} vs ${B} – PDC World Darts Championship 2027, ${m.round}`, sport: 'Darts', startDate: m.starts_at,
      endDate: new Date(new Date(m.starts_at).getTime() + (r >= 4 ? 3 : 2) * 3600e3).toISOString(), eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      description: d ? `${W} gewinnt ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)} gegen ${L} (${m.round}, Best of ${BEST[r]} Sätze).` : `${m.round} der Darts-WM 2027, Best of ${BEST[r]} Sätze.`,
      location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', streetAddress: 'Alexandra Palace Way', addressLocality: 'London', postalCode: 'N22 7AY', addressCountry: 'GB' } },
      competitor: [A, B].map(n => ({ '@type': 'Person', name: n })), performer: [A, B].map(n => ({ '@type': 'Person', name: n })), image: SITE + '/img/og.png', organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + url,
      superEvent: { '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', startDate: '2026-12-11', endDate: '2027-01-03', url: SITE + '/darts-wm/' } }, faqLd(faq)];
    const body = `<section class="band"><div class="wrap mt-page">
<div class="mt-head"><div class="mt-p">${seedOf(A) ? `<span class="seed">(${seedOf(A)})</span>` : ''}${pl(A)}</div><div class="mt-s">${d ? `${m.sets1}:${m.sets2}` : live ? `${m.live_s1}:${m.live_s2}` : 'vs'}</div><div class="mt-p">${seedOf(B) ? `<span class="seed">(${seedOf(B)})</span>` : ''}${pl(B)}</div></div>
<dl class="mt-facts"><div><dt>Runde</dt><dd>${roundUrl ? `<a href="${roundUrl}">${esc(m.round)}</a>` : esc(m.round)}</dd></div><div><dt>Modus</dt><dd>Best of ${BEST[r]} Sätze</dd></div><div><dt>Termin</dt><dd>${esc(when)}</dd></div><div><dt>TV</dt><dd>SPORT1 (Free-TV) &amp; DAZN</dd></div><div><dt>Ort</dt><dd>Alexandra Palace, London</dd></div><div><dt>Preisgeld</dt><dd>${gbp(PRIZE[r])} für den Verlierer, ${r === 6 ? `${gbp(PRIZE[7])} für den Weltmeister` : `mindestens ${gbp(PRIZE[r + 1])} für den Sieger`}</dd></div></dl>
${resHtml}<h2>${d ? 'Vorschau vor dem Spiel' : 'Vorschau'}</h2>${prevTxt}
<h2>Vergleich: Weltrangliste und WM-Form</h2>${cmp}
${fa.length || fb.length ? `<h2>So kamen beide ${inR(m.round)}</h2>${pathT(A, fa)}${pathT(B, fb)}` : ''}
${!d && nextHtml ? `<h2>Der Weg danach</h2>${nextHtml}` : ''}
<h2>Häufige Fragen</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<p class="mt-nav">${roundUrl ? `<a class="btn-y" href="${roundUrl}">${m.round === 'Finale' ? 'Alles zum Finale' : `Alle Spiele ${ofR(m.round)}`}</a> ` : ''}<a class="btn-y" href="/darts-wm-spielplan/">WM-Spielplan</a> <a class="btn-y" href="/darts-wm-turnierbaum/">Turnierbaum</a> ${d ? '' : '<a class="btn-y" href="/darts-tippspiel/">Dieses Spiel tippen</a>'}</p>
${byline}${tippPromo}</div></section>`;
    write(url.slice(1) + 'index.html', page({ title, desc, url, ld }, intro(`${esc(A)} <span>vs</span> ${esc(B)}`,
      d ? `Ergebnis Darts-WM 2027, ${esc(m.round)}: ${esc(W)} gewinnt ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)} gegen ${esc(L)}. Gespielt am ${esc(fD(m.starts_at))}.` : `Darts-WM 2027 · ${esc(m.round)} · ${esc(when)} · TV: SPORT1 &amp; DAZN`,
      crumbNav([['Startseite', '/'], ['Darts-WM 2027', '/darts-wm/'], trail[2], [`${A} – ${B}`, url]]), [url, `${A} gegen ${B} – Darts-WM 2027`]) + body, []));
    pages.push({ url, pri: r >= 4 ? '0.8' : '0.7', freq: d ? 'daily' : 'hourly' });
    nM++;
  }

  /* ---------- 2) Rundenseiten: 3. Runde, Achtelfinale, Viertelfinale, Halbfinale, Finale ---------- */
  const field = new Set(T.flatMap(t => [t.p1, t.p2]));
  const out = new Set(all.filter(isDone).map(loser));
  const alive = [...field].filter(n => !out.has(n));
  const rk = n => (oomOf(n) || {}).rank || 999;
  const card = m => { const d = isDone(m), live = isLive(m), u = mp(m), w = winner(m);
    const side = (n, s) => `<div class="lt-pl${w === n ? ' win' : ''}"><span class="lt-n">${pl(n)}</span><b class="lt-s">${s}</b></div>`;
    return `<li class="lt-m ${d ? 'done' : live ? 'live' : 'next'}${GER.has(m.player1) || GER.has(m.player2) ? ' de' : ''}"><div class="lt-top mc-top"><span><b>${fDs(m.starts_at)} · ca. ${fT(m.starts_at)} Uhr</b>${u ? ` · <a href="${u}">${d ? 'Bericht & Statistik' : 'Vorschau'}</a>` : ''}</span>${d ? '<span class="lt-badge done">Beendet</span>' : live ? '<span class="lt-badge live"><span class="lt-dot"></span>Live</span>' : ''}</div>${side(m.player1, d ? m.sets1 : live ? m.live_s1 : '–')}${side(m.player2, d ? m.sets2 : live ? m.live_s2 : '–')}</li>`; };
  const rPages = [];
  for (const rn of ['3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale']) {
    const r = ROUNDS.indexOf(rn), url = ROUND_URL[rn];
    const rows = all.filter(m => m.round === rn && real(m.player1) && real(m.player2)).sort((a, b) => a.starts_at.localeCompare(b.starts_at) || (a.play_order ?? 99) - (b.play_order ?? 99) || String(a.ext_key || '').localeCompare(String(b.ext_key || ''), 'en', { numeric: true }));
    const nGames = 2 ** (6 - r), allDone = rows.length === nGames && rows.every(isDone), prevDone = all.filter(m => m.round === ROUNDS[r - 1]).length === 2 ** (7 - r) && all.filter(m => m.round === ROUNDS[r - 1]).every(isDone);
    const tStart = rows.length ? rows[0].starts_at : null, days = rows.length ? [...new Set(rows.map(m => dayOf(m.starts_at)))] : [];
    const dayTxt = rows.length === nGames ? days.map(x => fD(x + 'T12:00:00Z')).join(', ') : DAYS[r];
    const sessTxt = rows.length ? [...new Set(rows.map(m => `${fDs(m.lock_at || m.starts_at)} ab ${fT(m.lock_at || m.starts_at)} Uhr`))].join(', ') : SESS_HINT[r];
    const fin = rn === 'Finale', fm = fin ? rows[0] : null, champ = fin && isDone(fm) ? winner(fm) : null;
    const name = fin ? 'Finale' : rn, h = fin ? 'Darts-WM <span>Finale 2027</span>' : `Darts-WM 2027 <span>${rn}</span>`;
    // Paarungen: eingetragen oder aus dem Turnierbaum
    let pairs = '';
    if (rows.length) pairs = `<h2 id="spiele">${rows.length === nGames ? `Alle ${nGames === 1 ? '' : nGames + ' '}${nGames === 1 ? 'Finale' : 'Spiele'}` : `Spiele (${rows.length} von ${nGames} eingetragen)`}</h2><ol class="lt-list mc-list">${rows.map(card).join('')}</ol>`;
    if (rows.length < nGames) {
      const prev = slots[r - 1] || [];
      // offenes Feld: die noch lebenden Spieler aus diesem Ast des Turnierbaums nennen (statt „offen gegen offen“)
      const region = j => { const size = 2 ** (r - 1), ps = T.slice(j * size, (j + 1) * size).flatMap(t => [t.p1, t.p2]).filter(n => alive.includes(n)).sort((a, b) => rk(a) - rk(b));
        return ps.length ? `Sieger aus dem Ast mit ${ps.slice(0, 4).map(n => pl(n)).join(', ')}${ps.length > 4 ? ` und ${ps.length - 4} weiteren` : ''}` : 'offen'; };
      const lab = (pair, j) => { if (!pair || !real(pair[0]) || !real(pair[1])) return region(j); const pm = mOf(pair[0], pair[1]); const w = winner(pm); return w ? pl(w) : pm ? `Sieger aus <a href="${mp(pm)}">${esc(pm.player1)} – ${esc(pm.player2)}</a>` : `Sieger aus ${esc(pair[0])} – ${esc(pair[1])}`; };
      const list = [];
      for (let i = 0; i < nGames; i++) { const a = prev[2 * i], b = prev[2 * i + 1], have = slots[r][i] && rows.some(m => [m.player1, m.player2].includes(slots[r][i][0]) && [m.player1, m.player2].includes(slots[r][i][1])); if (!have) list.push(`<li>${lab(a, 2 * i)} <i>gegen</i> ${lab(b, 2 * i + 1)}</li>`); }
      if (list.length && !(fin && !rows.length)) pairs += `<h2 id="paarungen">${rows.length ? 'Noch offene Paarungen' : 'Die Paarungen'}</h2><p>So ergibt sich ${fin ? 'das Finale' : `${/Runde/.test(rn) ? 'die' : 'das'} ${rn}`} aus dem Turnierbaum – die Namen rücken automatisch nach, sobald gespielt ist:</p><ul class="r5-pairs">${list.join('')}</ul>`;
    }
    const aliveHere = [...alive].sort((a, b) => rk(a) - rk(b));
    const aliveBox = !allDone && !champ && alive.length <= 32 ? `<h2 id="dabei">Wer ist noch dabei?</h2><p>${alive.length} von 128 Spielern sind noch im Rennen${alive.some(n => GER.has(n)) ? `, darunter ${alive.filter(n => GER.has(n)).length === 1 ? 'ein Deutscher' : alive.filter(n => GER.has(n)).length + ' Deutsche'}: ${alive.filter(n => GER.has(n)).map(n => esc(n)).join(', ')}` : ' – kein Deutscher mehr'}:</p><p class="co-near r5-alive">${aliveHere.map(n => `${pl(n)}${seedOf(n) ? ` <small>(${seedOf(n)})</small>` : ''}`).join(' ')}</p>` : '';
    const resBox = allDone ? `<h2>Ergebnisse</h2><ul>${rows.map(m => `<li><a href="${mp(m)}">${esc(winner(m))} schlägt ${esc(loser(m))} ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)}</a></li>`).join('')}</ul>` : '';
    const prizeTxt = fin ? `${gbp(PRIZE[7])} (ca. ${eur(PRIZE[7])}) für den Weltmeister, ${gbp(PRIZE[6])} (ca. ${eur(PRIZE[6])}) für den Finalisten` : `${gbp(PRIZE[r])} (ca. ${eur(PRIZE[r])}) für jeden Verlierer, mindestens ${gbp(PRIZE[r + 1])} für jeden Sieger`;
    const timeAns = fm ? `${fD(fm.lock_at || fm.starts_at)}, ab ca. ${fT(fm.lock_at || fm.starts_at)} Uhr deutscher Zeit` : null;
    const whenAns = fin ? `Das Finale der Darts-WM 2027 steigt am Sonntag, 3. Januar 2027, im Alexandra Palace in London${timeAns ? ` – Anwurf ${timeAns.replace(/^[^,]+, /, '')}` : ' in der Abend-Session; Anwurf traditionell gegen 21 Uhr deutscher Zeit (20 Uhr in London), die genaue Zeit steht im Spielplan der PDC'}.`
      : `${/Runde/.test(rn) ? 'Die' : 'Das'} ${rn} der Darts-WM 2027 ${rows.length === nGames ? 'wird' : 'wird laut Spielplan'} am ${dayTxt} gespielt (${sessTxt}).`;
    const quick = `<div class="mt-result r5-quick"><h2>${fin ? 'Wann ist das Darts-WM Finale?' : `Wann ist ${/Runde/.test(rn) ? 'die' : 'das'} ${rn}?`}</h2><p><b>${esc(whenAns)}</b></p><dl class="mt-facts"><div><dt>Termin</dt><dd>${esc(dayTxt)}</dd></div><div><dt>Uhrzeit</dt><dd>${esc(sessTxt)}</dd></div><div><dt>TV &amp; Stream</dt><dd>SPORT1 (Free-TV, kostenloser Stream) &amp; DAZN</dd></div><div><dt>Modus</dt><dd>Best of ${BEST[r]} Sätze (${(BEST[r] + 1) / 2} zum Sieg)</dd></div><div><dt>Spiele</dt><dd>${nGames}</dd></div><div><dt>Preisgeld</dt><dd>${prizeTxt}</dd></div></dl>${fin && fm && real(fm.player1) ? `<p>Im Finale: ${pl(fm.player1)} gegen ${pl(fm.player2)} – <a href="${mp(fm)}">${isDone(fm) ? 'Bericht & Statistik' : 'Vorschau, WM-Weg & Statistik'}</a>.</p>` : ''}${champ ? `<p><b>${esc(champ)} ist Darts-Weltmeister 2027</b> (${Math.max(fm.sets1, fm.sets2)}:${Math.min(fm.sets1, fm.sets2)} gegen ${esc(loser(fm))}).</p>` : ''}</div>`;
    // Extra fürs Finale: Favoriten nach Hälften, letzte Finals
    let extra = '';
    if (fin) {
      const half = h0 => alive.filter(n => { const i = T.findIndex(t => t.p1 === n || t.p2 === n); return h0 ? i < 32 : i >= 32; }).sort((a, b) => rk(a) - rk(b));
      if (!fm && alive.length > 2) extra += `<h2>Wer kann noch ins Finale?</h2><p>Das Finale bestreiten der Sieger der oberen und der Sieger der unteren Hälfte des Turnierbaums.</p><p><b>Obere Hälfte:</b> ${half(true).map(n => pl(n)).join(', ') || '–'}</p><p><b>Untere Hälfte:</b> ${half(false).map(n => pl(n)).join(', ') || '–'}</p>`;
      if (FINALS && FINALS.length) extra += `<h2>Die letzten WM-Finals</h2><div class="kt-scroll"><table class="mt-cmp"><thead><tr><th>WM</th><th>Weltmeister</th><th>Ergebnis</th><th>Finalist</th></tr></thead><tbody>${FINALS.slice(-8).reverse().map(([y, w, s, l]) => `<tr><td>${y}</td><td>${pl(w)}</td><td>${s}</td><td>${pl(l)}</td></tr>`).join('')}</tbody></table></div><p>Alle Sieger seit 1994: <a href="/darts-weltmeister/">Darts-Weltmeister-Liste</a>. Seit 2008 ist der Alexandra Palace („Ally Pally“) in London Austragungsort.</p>`;
    }
    const howTxt = `<h2>So läuft ${fin ? 'das Finale' : `${/Runde/.test(rn) ? 'die' : 'das'} ${rn}`}</h2><p>Gespielt wird im Satzmodus über <b>Best of ${BEST[r]} Sätze</b>; jeder Satz geht über Best of 5 Legs à 501 Punkte mit Double-Out. Steht es im Entscheidungssatz 2:2 nach Legs, muss ein Spieler mit zwei Legs Vorsprung gewinnen; bei 5:5 entscheidet ein Sudden-Death-Leg. ${r < 6 ? `Die Sieger ziehen ${inR(ROUNDS[r + 1])} ein (${DAYS[r + 1]}).` : 'Der Sieger bekommt die Sid Waddell Trophy und 1 Million Pfund.'}</p>`;
    const faq = [[fin ? 'Wann ist das Finale der Darts-WM 2027?' : `Wann ist ${/Runde/.test(rn) ? 'die' : 'das'} ${rn} der Darts-WM 2027?`, whenAns],
      [`Wo läuft ${fin ? 'das Darts-WM Finale' : `${/Runde/.test(rn) ? 'die' : 'das'} ${rn}`} im TV?`, `Live in Deutschland bei ${TV}.`],
      [`Wie viel Preisgeld gibt es ${fin ? 'im Finale' : inR(rn)}?`, `${prizeTxt}.`],
      ...(rows.length ? [[fin ? 'Wer spielt im Finale der Darts-WM 2027?' : `Wer spielt ${inR(rn)}?`, rows.map(m => isDone(m) ? `${winner(m)} schlug ${loser(m)} ${Math.max(m.sets1, m.sets2)}:${Math.min(m.sets1, m.sets2)}` : `${m.player1} gegen ${m.player2} (${fDs(m.starts_at)})`).join('; ') + '.']] : alive.length <= 32 ? [[`Wer ist bei der Darts-WM 2027 noch dabei?`, `${alive.length} Spieler: ${alive.sort((a, b) => rk(a) - rk(b)).join(', ')}.`]] : []),
      ...(fin && champ ? [['Wer ist Darts-Weltmeister 2027?', `${champ} – ${Math.max(fm.sets1, fm.sets2)}:${Math.min(fm.sets1, fm.sets2)} im Finale gegen ${loser(fm)}.`]] : [])];
    const nav = `<div class="wm-days" role="navigation" aria-label="WM-Runden">${['3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'].map(x => x === rn ? `<a class="on" aria-current="page" href="${ROUND_URL[x]}">${x}</a>` : `<a href="${ROUND_URL[x]}">${x}</a>`).join('')}<a href="/darts-wm-ergebnisse/">Alle Ergebnisse</a><a href="/darts-wm-turnierbaum/">Turnierbaum</a></div>`;
    const title = fin ? (champ ? `Darts-WM Finale 2027: ${fm.player1} – ${fm.player2} ${fm.sets1}:${fm.sets2} | Darts aktuell` : fm && real(fm.player1) ? `Darts-WM Finale 2027: ${fm.player1} – ${fm.player2}, Uhrzeit & TV | Darts aktuell` : 'Darts-WM Finale 2027: Datum, Uhrzeit, TV & wer noch dabei ist | Darts aktuell')
      : `Darts-WM 2027 ${rn}: Termine, Uhrzeit, TV & ${allDone ? 'Ergebnisse' : 'Paarungen'} | Darts aktuell`;
    const desc = fin ? (champ ? `${champ} ist Darts-Weltmeister 2027: ${Math.max(fm.sets1, fm.sets2)}:${Math.min(fm.sets1, fm.sets2)} im Finale gegen ${loser(fm)} am 3. Januar 2027 im Ally Pally. Ergebnis, Statistik, Weg ins Finale, Preisgeld und die letzten Finals.` // Runde 6
      : fm && real(fm.player1) ? `Darts-WM Finale 2027: ${fm.player1} gegen ${fm.player2} am Sonntag, 3. Januar 2027 im Ally Pally – Uhrzeit, TV (SPORT1 & DAZN), WM-Weg beider Finalisten, 1 Million Pfund Preisgeld.` : `Wann ist das Darts-WM Finale 2027? Sonntag, 3. Januar 2027 im Ally Pally – Uhrzeit, TV (SPORT1 & DAZN), Finalisten, 1 Million Pfund Preisgeld und die letzten Finals.`)
      : `${rn} der Darts-WM 2027: ${dayTxt}, Best of ${BEST[r]} Sätze, live bei SPORT1 und DAZN. ${allDone ? 'Alle Ergebnisse' : 'Alle Paarungen'}, Uhrzeiten, Preisgeld und wer noch dabei ist.`;
    const evLd = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `PDC World Darts Championship 2027 – ${name}`, sport: 'Darts', startDate: tStart || DAY0[r], endDate: rows.length ? new Date(new Date(rows[rows.length - 1].starts_at).getTime() + 3 * 3600e3).toISOString() : DAY1[r],
      eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', description: `${name} der Darts-WM 2027 im Alexandra Palace, Best of ${BEST[r]} Sätze.`,
      location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', streetAddress: 'Alexandra Palace Way', addressLocality: 'London', postalCode: 'N22 7AY', addressCountry: 'GB' } },
      organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, image: SITE + '/img/og.png', url: SITE + url,
      ...(rows.length ? { subEvent: rows.map(m => ({ '@type': 'SportsEvent', name: `${m.player1} vs ${m.player2}`, startDate: m.starts_at, url: SITE + mp(m) })) } : {}) };
    const trail = [['Darts aktuell', '/'], ['Darts-WM 2027', '/darts-wm/'], [fin ? 'Finale' : rn, url]];
    const lead = fin ? (champ ? `${esc(champ)} ist Weltmeister 2027. Ergebnis, Statistik und der Weg zum Titel.` : 'Sonntag, 3. Januar 2027, Alexandra Palace: Uhrzeit, TV, Preisgeld – und wer noch Weltmeister werden kann.') : `${esc(dayTxt)} · Best of ${BEST[r]} Sätze · live bei SPORT1 und DAZN`;
    write(url.slice(1) + 'index.html', page({ title, desc, url, ld: [crumbs(trail), evLd, faqLd(faq)] },
      intro(h, lead, crumbNav([['Startseite', '/'], ['Darts-WM 2027', '/darts-wm/'], [fin ? 'Finale' : rn, url]]), [url, strip(title.split(' | ')[0])])
      + `<section class="band"><div class="wrap mt-page">${nav}${quick}${pairs}${resBox}${aliveBox}${extra}${howTxt}<h2>Häufige Fragen</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<p class="mt-nav"><a class="btn-y" href="/darts-wm-spielplan/">WM-Spielplan</a> <a class="btn-y" href="/darts-wm-ergebnisse/">WM-Ergebnisse</a> <a class="btn-r" href="/darts-tippspiel/">Jetzt tippen</a></p>${byline}${tippPromo}</div></section>`, []));
    pages.push({ url, pri: '0.9', freq: 'hourly' });
    rPages.push(url);
  }
  console.log(`Runde 5: ${nM} Spielseiten ab der 2. Runde, ${rPages.length} Rundenseiten`);
  return { n: nM, rounds: rPages, matchPath: mp };
}

// Rundenseiten auf bestehenden WM-Seiten verlinken (Leiste über dem Tippspiel-Hinweis), damit Google sie findet
export function linkRounds({ OUT, fs, path }) {
  const bar = `<div class="wm-days r5-rounds" role="navigation" aria-label="WM-Runden"><a href="/darts-wm-3-runde/">3. Runde</a><a href="/darts-wm-achtelfinale/">Achtelfinale</a><a href="/darts-wm-viertelfinale/">Viertelfinale</a><a href="/darts-wm-halbfinale/">Halbfinale</a><a href="/darts-wm-finale/">Finale</a></div>`;
  let n = 0;
  for (const f of ['darts-wm/index.html', 'darts-wm-spielplan/index.html', 'darts-wm-ergebnisse/index.html', 'darts-wm-turnierbaum/index.html']) {
    const p = path.join(OUT, f); if (!fs.existsSync(p)) continue;
    const h = fs.readFileSync(p, 'utf8'); if (h.includes('r5-rounds')) continue;
    const i = h.indexOf('<section class="band">'); if (i < 0) { console.warn('Runde 5: Platz für die Runden-Leiste nicht gefunden in', f); continue; }
    const j = h.indexOf('>', h.indexOf('<div class="wrap', i)) + 1; if (j <= 0) continue;
    fs.writeFileSync(p, h.slice(0, j) + bar + h.slice(j)); n++;
  }
  return n;
}
