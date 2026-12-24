import { bracketPages } from './bracket-pages.mjs';
import { wmResult } from './wm-result.mjs';
import { matchPath } from './runde5.mjs';
// WM-Zusatzseiten: Spielseiten je Duell, Turnierbaum, Preisgeld, Weg der Deutschen, Über uns/Redaktion, Kicktipp-Alternative
// Wird aus build.mjs aufgerufen: wmExtra(ctx) – ctx enthält die Helfer aus build.mjs.
export function wmExtra(c) {
  const { DRAW, data, oom, GER, esc, slugify, write, page, intro, crumbNav, crumbs, pages, tippPromo, TV_DE, TZ, SITE, money } = c;
  if (!DRAW) return { matchUrl: () => null };
  const T = DRAW.ties;
  const oomOf = n => oom.find(r => r.player === n) || null;
  const slugT = t => `${slugify(t.p1)}-vs-${slugify(t.p2)}`;
  const matchUrl = t => `/darts-wm/${slugT(t)}/`;
  const plA = n => `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>${GER.has(n) ? ' <span class="flag" title="Deutschland">DE</span>' : ''}`;
  const ROUNDS = ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'];
  const BEST = [5, 5, 7, 7, 9, 11, 13];
  const PRIZE = [15000, 25000, 35000, 60000, 100000, 200000, 400000, 1000000];
  const gbp = n => '£' + n.toLocaleString('de-DE');
  const fmtD = iso => new Date(iso).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ });
  const fmtT = iso => new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  const sessOf = iso => (+fmtT(iso).slice(0, 2)) < 17 ? 'Nachmittags-Session' : 'Abend-Session';
  // Spiel aus der Datenbank zu einem Duell (Reihenfolge egal)
  const mOf = (a, b) => data.matches.find(m => (m.player1 === a && m.player2 === b) || (m.player1 === b && m.player2 === a)) || null;
  const winOf = (a, b) => { const m = mOf(a, b); if (!m || m.sets1 == null || m.sets2 == null || m.sets1 === m.sets2) return null; return m.sets1 > m.sets2 ? m.player1 : m.player2; };
  // Turnierbaum: Runde r (0 = 1. Runde), Index i → Spieler bzw. null, wenn noch offen
  const slots = [T.map(t => [t.p1, t.p2])];
  for (let r = 1; r < 7; r++) {
    const prev = slots[r - 1], cur = [];
    for (let i = 0; i < prev.length; i += 2) {
      const w = j => { const p = prev[j]; return p && p[0] && p[1] ? winOf(p[0], p[1]) : null; };
      cur.push([w(i), w(i + 1)]);
    }
    slots.push(cur);
  }
  const seedOf = n => { const t = T.find(t => t.p1 === n && t.seed); return t ? t.seed : null; };
  // gesetzter Spieler in einem Bereich von Duellen (Index von/bis)
  const seedIn = (from, to) => T.slice(from, to).filter(t => t.seed).sort((a, b) => a.seed - b.seed)[0] || null;
  const tieIdx = n => T.findIndex(t => t.p1 === n || t.p2 === n);
  const rk = n => { const r = oomOf(n); return r ? r.rank : null; };
  const pages0 = [];

  /* ---------- 1) Spielseiten je Erstrunden-Duell ---------- */
  for (const [i, t] of T.entries()) {
    const url = matchUrl(t), m = mOf(t.p1, t.p2), r1 = oomOf(t.p1), r2 = oomOf(t.p2);
    const done = m && m.sets1 != null && m.sets2 != null;
    const s1 = done ? (m.player1 === t.p1 ? m.sets1 : m.sets2) : null, s2 = done ? (m.player1 === t.p1 ? m.sets2 : m.sets1) : null;
    const when = m ? `${fmtD(m.starts_at)}, ca. ${fmtT(m.starts_at)} Uhr (${sessOf(m.starts_at)}${m.lock_at && m.lock_at !== m.starts_at ? ` ab ${fmtT(m.lock_at)} Uhr` : ''})` : 'folgt – die PDC veröffentlicht den Spielplan nach Sessions in den nächsten Tagen';
    const nb = T[i % 2 ? i - 1 : i + 1];
    const block = Math.floor(i / 4) * 4, rivalSeed = seedIn(i < block + 2 ? block + 2 : block, i < block + 2 ? block + 4 : block + 2);
    const fav = r1 && r2 ? (r1.rank < r2.rank ? t.p1 : t.p2) : r1 ? t.p1 : r2 ? t.p2 : null;
    const und = fav === t.p1 ? t.p2 : t.p1;
    const diff = r1 && r2 ? Math.abs(r1.rank - r2.rank) : null;
    const prev = fav ? `${t.seed && fav === t.p1 ? `Als Nummer ${t.seed} der Setzliste geht` : 'Laut Weltrangliste geht'} <b>${esc(fav)}</b> (Platz ${rk(fav)}) als Favorit in dieses Duell. ${oomOf(und) ? `${esc(und)} steht auf Platz ${rk(und)}${diff > 40 ? ' – ein deutlicher Unterschied, aber im Satzmodus über Best of 5 reichen zwei, drei starke Sätze für eine Überraschung.' : diff > 15 ? ' – der Favorit ist klar, aber kein Selbstläufer.' : ' – auf dem Papier ein ziemlich ausgeglichenes Duell.'}` : `${esc(und)} hat sich über die internationale Qualifikation oder die Pro-Tour-Wertung ins Feld gespielt und ist nicht unter den Top 128 der PDC-Weltrangliste – genau die Konstellation, aus der im Ally Pally immer wieder Überraschungen entstehen.`}`
      : 'Beide Spieler stehen nicht unter den Top 128 der PDC-Weltrangliste – ein offenes Duell zweier Qualifikanten.';
    const de = GER.has(t.p1) || GER.has(t.p2) ? `<p>Aus deutscher Sicht ${GER.has(t.p1) && GER.has(t.p2) ? 'ist es ein deutsches Duell – ein Deutscher ist sicher in der 2. Runde' : `zählt es: ${esc(GER.has(t.p1) ? t.p1 : t.p2)} ist einer von neun deutschen Spielern im Feld`}.</p>` : '';
    const nbUrl = matchUrl(nb);
    // gespielt → Ergebnisseite (Sieger, nächstes Spiel), sonst Vorschau
    const RES = wmResult({ lang: 'de', t, nb, data, mOf, esc, plUrl: n => `/spieler/${slugify(n)}/`, matchUrl, tipUrl: '/darts-tippspiel/', rn: r => r, sep: ':', gbp, prize: PRIZE[0] });
    const title = RES ? RES.title : `${t.p1} – ${t.p2}: Uhrzeit, TV & Vorschau | Darts-WM 2027`;
    const desc = RES ? RES.desc : `${t.p1} gegen ${t.p2} in der 1. Runde der Darts-WM 2027: wann das Spiel läuft, wo es im TV kommt, Weltranglisten-Vergleich und möglicher Weg in die 2. Runde.`;
    const faq0 = [
      [`Wann spielt ${t.p1} gegen ${t.p2}?`, m ? `Das Spiel ist für ${when} im Alexandra Palace angesetzt.` : 'Die Auslosung steht, die genaue Uhrzeit gibt die PDC mit dem Spielplan nach Sessions bekannt. Wir tragen sie hier ein, sobald sie feststeht.'],
      [`Wo läuft ${t.p1} gegen ${t.p2} im TV?`, `In Deutschland zeigen Sport1 (Free-TV) und DAZN die Darts-WM 2027.`],
      [`Wer ist Favorit bei ${t.p1} gegen ${t.p2}?`, fav ? `${fav} ist laut PDC-Weltrangliste (Platz ${rk(fav)}) der Favorit.` : 'Keiner der beiden steht in den Top 128 der Weltrangliste, das Duell gilt als offen.'],
      [`Gegen wen spielt der Sieger von ${t.p1} gegen ${t.p2}?`, `In der 2. Runde wartet der Sieger aus ${nb.p1} gegen ${nb.p2}.`]];
    const faq = RES ? [...RES.faq, faq0[2]] : faq0;
    const ld = [crumbs([['Darts aktuell', '/'], ['Darts-WM Auslosung', '/darts-wm-auslosung/'], [`${t.p1} – ${t.p2}`, url]]),
      { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${t.p1} vs ${t.p2} – PDC World Darts Championship 2027, 1. Runde`, sport: 'Darts', ...(m ? { startDate: m.starts_at } : { startDate: '2026-12-11' }), eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } },
        competitor: [t.p1, t.p2].map(n => ({ '@type': 'Person', name: n })), image: SITE + '/img/og.png', organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + url },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
    const cmp = (lab, a, b) => `<tr><th>${lab}</th><td>${a}</td><td>${b}</td></tr>`;
    const body = `<section class="band"><div class="wrap mt-page">
<div class="mt-head"><div class="mt-p">${t.seed ? `<span class="seed">(${t.seed})</span>` : ''}${plA(t.p1)}</div><div class="mt-s">${done ? `${s1}:${s2}` : 'vs'}</div><div class="mt-p">${plA(t.p2)}</div></div>
<dl class="mt-facts"><div><dt>Runde</dt><dd>1. Runde · Duell ${t.n} von 64</dd></div><div><dt>Modus</dt><dd>Best of 5 Sätze</dd></div><div><dt>Termin</dt><dd>${esc(when)}</dd></div><div><dt>TV</dt><dd>${TV_DE}</dd></div><div><dt>Ort</dt><dd>Alexandra Palace, London</dd></div><div><dt>Preisgeld</dt><dd>${gbp(PRIZE[0])} für den Verlierer, mindestens ${gbp(PRIZE[1])} für den Sieger</dd></div></dl>
${RES ? RES.html : ''}${RES ? (() => { const nx = data.matches.filter(x => x.round !== '1. Runde' && (x.player1 === RES.winner || x.player2 === RES.winner)).sort((a, b) => String(b.starts_at).localeCompare(String(a.starts_at)))[0], u = nx && matchPath(nx, T, slugify); return u ? `<p><a class="btn-y" href="${u}">${esc(nx.player1)} gegen ${esc(nx.player2)} (${esc(nx.round)}): ${nx.sets1 != null && nx.sets2 != null ? 'Ergebnis & Statistik' : 'Vorschau'}</a></p>` : ''; })() : ''}<h2>${RES ? 'Vorschau vor dem Spiel' : 'Vorschau'}</h2><p>${prev}</p>${de}
<h2>Vergleich</h2><div class="kt-scroll"><table class="mt-cmp"><thead><tr><th></th><th>${esc(t.p1)}</th><th>${esc(t.p2)}</th></tr></thead><tbody>
${cmp('Setzplatz', t.seed ? t.seed : '–', '–')}${cmp('PDC-Weltrangliste', r1 ? `Platz ${r1.rank}` : 'nicht in den Top 128', r2 ? `Platz ${r2.rank}` : 'nicht in den Top 128')}${cmp('Preisgeld (2 Jahre)', r1 ? money(r1.prize_k) : '–', r2 ? money(r2.prize_k) : '–')}</tbody></table></div>
<h2>Der Weg danach</h2><p>Der Sieger trifft in der <b>2. Runde</b> auf den Sieger aus <a href="${nbUrl}">${esc(nb.p1)} gegen ${esc(nb.p2)}</a>.${rivalSeed ? ` In der <b>3. Runde</b> wartet dann wahrscheinlich ${plA(rivalSeed.p1)} (gesetzt Nr. ${rivalSeed.seed}).` : ''} Den ganzen Weg zeigt der <a href="/darts-wm-turnierbaum/">Turnierbaum</a>.</p>
<h2>Häufige Fragen</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<p class="mt-nav">${i > 0 ? `<a class="btn-y" href="${matchUrl(T[i - 1])}">← Duell ${i}</a>` : ''} <a class="btn-y" href="/darts-wm-auslosung/">Alle 64 Duelle</a> ${i < T.length - 1 ? `<a class="btn-y" href="${matchUrl(T[i + 1])}">Duell ${i + 2} →</a>` : ''}</p>
${tippPromo}</div></section>`;
    write(url.slice(1) + 'index.html', page({ title, desc, url, ld },
      intro(`${esc(t.p1)} <span>vs</span> ${esc(t.p2)}`, RES ? `Ergebnis Darts-WM 2027, 1. Runde: ${esc(RES.winner)} gewinnt ${RES.score} gegen ${esc(RES.loser)}. Gespielt am ${esc(when)}.` : `Darts-WM 2027 · 1. Runde · ${m ? esc(when) : 'Termin folgt'} · TV: ${TV_DE}`, crumbNav([['Startseite', '/'], ['Darts-WM Auslosung', '/darts-wm-auslosung/'], [`${t.p1} – ${t.p2}`, url]]), [url, `${t.p1} gegen ${t.p2} – Darts-WM 2027`]) + body, ['app']));
    pages.push({ url, pri: '0.7', freq: 'daily' });
  }

  /* ---------- 2) Turnierbaum ---------- */
  const slotHtml = (p, r, i, k) => {
    if (r === 0) { const t = T[i]; return `<a class="tb-p" href="${matchUrl(t)}">${t.seed && k === 0 ? `<span class="seed">${t.seed}</span>` : ''}${esc([t.p1, t.p2][k])}${GER.has([t.p1, t.p2][k]) ? ' <span class="flag">DE</span>' : ''}</a>`; }
    return p ? `<span class="tb-p">${esc(p)}${GER.has(p) ? ' <span class="flag">DE</span>' : ''}</span>` : `<span class="tb-p tb-open">${r === 1 ? `Sieger Duell ${2 * i + k + 1}` : 'offen'}</span>`;
  };
  const cols = slots.map((rnd, r) => `<div class="tb-col"><h3>${ROUNDS[r]}<small>Best of ${BEST[r]}</small></h3><div class="tb-b">${rnd.map((pr, i) => `<div class="tb-m">${slotHtml(pr[0], r, i, 0)}${slotHtml(pr[1], r, i, 1)}</div>`).join('')}</div></div>`).join('');
  const qTitle = q => `${q + 1}. Viertel`;
  const qSeeds = [0, 1, 2, 3].map(q => T.slice(q * 16, q * 16 + 16).filter(t => t.seed).sort((a, b) => a.seed - b.seed).slice(0, 4));
  const BP = bracketPages({ lang: 'de', base: '/darts-wm-turnierbaum/', T, slots, mOf, winOf, BEST, rounds: ROUNDS, esc, slugify, plBase: '/spieler/', matchUrl, write, pages, page, intro, crumbNav, crumbsLd: crumbs, home: '/', homeLabel: 'Startseite', baseCrumb: 'Darts-WM Turnierbaum', promo: tippPromo, ger: GER, locale: 'de-DE', tz: TZ });
  write('darts-wm-turnierbaum/index.html', page(
    { title: 'Darts-WM 2027 Turnierbaum & Tabelle: alle Runden bis zum Finale | Darts aktuell', desc: 'Der komplette Turnierbaum der Darts-WM 2027 als Tabelle: alle 128 Spieler, wer in welcher Runde auf wen treffen kann – mit Ergebnissen, sobald gespielt wird. Auch als PDF zum Ausdrucken.', url: '/darts-wm-turnierbaum/',
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-WM Turnierbaum', '/darts-wm-turnierbaum/']]), { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', alternateName: 'Darts-WM 2027', sport: 'Darts', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + '/darts-wm-turnierbaum/' }] },
    intro('Darts-WM 2027 <span>Turnierbaum</span>', 'Alle 128 Spieler von der 1. Runde bis zum Finale am 3. Januar – die Sieger rücken automatisch weiter, sobald gespielt ist.', crumbNav([['Startseite', '/'], ['Darts-WM Turnierbaum', '/darts-wm-turnierbaum/']]), ['/darts-wm-turnierbaum/', 'Darts-WM 2027: der Turnierbaum'])
    + `<section class="band"><div class="wrap">${BP}
<p class="tb-dl"><a class="btn-y" href="/darts-wm-turnierbaum/darts-wm-2027-turnierbaum.pdf" download>Turnierbaum als PDF</a> <a class="btn-y" href="/darts-wm-turnierbaum/druck/">Druckansicht</a></p>
${tippPromo}</div></section>`, ['app']));
  pages.push({ url: '/darts-wm-turnierbaum/', pri: '0.9', freq: 'hourly' });

  /* ---------- 2b) Turnierbaum zum Ausdrucken (A4 quer, 5 Seiten) – daraus baut der Workflow die PDF ---------- */
  {
    const tbPdf = '/darts-wm-turnierbaum/darts-wm-2027-turnierbaum.pdf';
    const res = (a, b) => { const m = a && b ? mOf(a, b) : null; return m && m.sets1 != null && m.sets2 != null ? (m.player1 === a ? [m.sets1, m.sets2] : [m.sets2, m.sets1]) : ['', '']; };
    const nm = n => n ? `${c.flagSvg && c.countries[n] ? c.flagSvg(c.countries[n], 'de', 'f') : ''}${esc(n)}${seedOf(n) ? ` <i>(${seedOf(n)})</i>` : ''}` : '';
    const box = (pr, r) => { const [a, b] = pr; const [x, y] = res(a, b); return `<div class="m"><div class="p${a && winOf(a, b) === a ? ' w' : ''}"><span>${nm(a)}</span><b>${x}</b></div><div class="p${b && winOf(a, b) === b ? ' w' : ''}"><span>${nm(b)}</span><b>${y}</b></div></div>`; };
    const col = (r, from, n) => `<div class="c"><h3>${ROUNDS[r]}<small>Bo${BEST[r]}</small></h3><div class="cb">${slots[r].slice(from, from + n).map(pr => box(pr, r)).join('')}</div></div>`;
    const qPage = q => `<section class="pg"><header><h1>Darts-WM 2027 · Turnierbaum</h1><h2>${q + 1}. Viertel</h2></header><div class="tb">${col(0, q * 16, 16)}${col(1, q * 8, 8)}${col(2, q * 4, 4)}${col(3, q * 2, 2)}${col(4, q, 1)}</div><footer>dartsaktuell.com/darts-wm-turnierbaum · Stand ${new Date().toLocaleDateString('de-DE', { timeZone: TZ })}</footer></section>`;
    const champ = slots[6][0] && slots[6][0][0] && slots[6][0][1] ? winOf(slots[6][0][0], slots[6][0][1]) : null;
    const fin = `<section class="pg"><header><h1>Darts-WM 2027 · Turnierbaum</h1><h2>Halbfinale & Finale</h2></header><div class="tb fin">${col(5, 0, 2)}${col(6, 0, 1)}<div class="c"><h3>Weltmeister 2027<small>3. Januar</small></h3><div class="cb"><div class="champ">${champ ? nm(champ) : ''}</div></div></div></div><footer>dartsaktuell.com/darts-wm-turnierbaum · Tippe alle Spiele kostenlos: dartsaktuell.com/darts-tippspiel</footer></section>`;
    const css = `@page{size:A4 landscape;margin:8mm}*{box-sizing:border-box}body{margin:0;font:8.2pt/1.15 Arial,Helvetica,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{height:193mm;display:flex;flex-direction:column;page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto;break-after:auto}
header{display:flex;align-items:baseline;gap:12px;border-bottom:2.5px solid #111;padding-bottom:3px;margin-bottom:4px}h1{margin:0;font-size:14pt;text-transform:uppercase;letter-spacing:.02em}h2{margin:0;font-size:12pt;color:#b8860b;text-transform:uppercase}
footer{margin-top:auto;padding-top:3px;border-top:1px solid #bbb;font-size:7pt;color:#555}
.tb{flex:1;display:grid;grid-template-columns:1.35fr 1.2fr 1.1fr 1fr 1fr;gap:5mm;min-height:0}.tb.fin{grid-template-columns:1fr 1fr 1fr;gap:12mm;padding:0 10mm}
.c{display:flex;flex-direction:column;min-height:0}h3{margin:0 0 2px;font-size:8.5pt;text-transform:uppercase;display:flex;justify-content:space-between}h3 small{font-weight:400;color:#666}
.cb{flex:1;display:flex;flex-direction:column;justify-content:space-around}
.m{border:1px solid #888;border-radius:2px;background:#fff}.p{display:flex;justify-content:space-between;align-items:center;height:4.9mm;padding:0 3px;gap:3px}.p+.p{border-top:1px solid #ccc}
.p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.p b{min-width:6mm;height:4mm;border-left:1px solid #ccc;text-align:center;line-height:4mm}.p.w{background:#fff6cf;font-weight:700}.p i{font-style:normal;color:#777;font-size:7pt}
.fin .p{height:9mm;font-size:11pt}.fin .p b{height:7mm;line-height:7mm;min-width:10mm}.champ{border:2px solid #b8860b;border-radius:4px;height:16mm;display:flex;align-items:center;justify-content:center;font:700 15pt Arial;background:#fff6cf}
svg.f{width:10px;height:7px;margin-right:3px;vertical-align:-1px;box-shadow:0 0 0 .5px #999}
@media screen{body{background:#555}.pg{width:281mm;height:auto;min-height:210mm;margin:8mm auto;background:#fff;padding:8mm;box-shadow:0 4px 18px rgba(0,0,0,.4)}.bar{position:sticky;top:0;z-index:5;background:#111;padding:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.bar a,.bar button{color:#111;background:#f3c63f;border:0;padding:9px 14px;border-radius:8px;font:700 14px Arial;text-decoration:none;cursor:pointer;white-space:nowrap}}
@media print{.bar{display:none}}`;
    write('darts-wm-turnierbaum/druck/index.html', `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Darts-WM 2027 Turnierbaum zum Ausdrucken | Darts aktuell</title><link rel="canonical" href="${SITE}/darts-wm-turnierbaum/"><style>${css}</style></head><body><div class="bar"><a href="${tbPdf}" download>PDF herunterladen</a><button onclick="print()">Drucken</button><a href="/darts-wm-turnierbaum/">Zurück zum Turnierbaum</a></div>${[0, 1, 2, 3].map(qPage).join('')}${fin}<script>(function(){function f(){var z=Math.min(1,(innerWidth-12)/1090);[].forEach.call(document.querySelectorAll('.pg'),function(p){p.style.zoom=z})}f();addEventListener('resize',f);addEventListener('beforeprint',function(){[].forEach.call(document.querySelectorAll('.pg'),function(p){p.style.zoom=''})});addEventListener('afterprint',f)})()</script></body></html>`);
  }

  /* ---------- 3) Preisgeld ---------- */
  const pr = [['Weltmeister', 1, PRIZE[7]], ['Finalist', 1, PRIZE[6]], ['Halbfinale', 2, PRIZE[5]], ['Viertelfinale', 4, PRIZE[4]], ['Achtelfinale', 8, PRIZE[3]], ['3. Runde', 16, PRIZE[2]], ['2. Runde', 32, PRIZE[1]], ['1. Runde', 64, PRIZE[0]]];
  const pFaq = [['Wie viel Preisgeld bekommt der Darts-Weltmeister?', 'Der Weltmeister erhält 1 Million Pfund – so viel wie noch nie bei einer Darts-WM. Seit der WM 2026 ist das Preisgeld verdoppelt.'],
    ['Wie hoch ist das gesamte Preisgeld der Darts-WM?', 'Insgesamt werden 5 Millionen Pfund ausgeschüttet. Schon das Aus in der 1. Runde bringt 15.000 Pfund.'],
    ['Gibt es einen Bonus für einen 9-Darter?', 'Bei der WM 2026 gab es einen Bonus von 60.000 Pfund für einen 9-Darter. Ob er 2027 gleich bleibt, bestätigt die PDC vor Turnierbeginn.']];
  write('darts-wm-preisgeld/index.html', page(
    { title: 'Darts-WM 2027 Preisgeld: 1 Million für den Weltmeister | Darts aktuell', desc: 'Das Preisgeld der Darts-WM 2027 in der Übersicht: 1 Million Pfund für den Sieger, 5 Millionen insgesamt – was jede Runde bringt, in Pfund und Euro.', url: '/darts-wm-preisgeld/',
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-WM Preisgeld', '/darts-wm-preisgeld/']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
    intro('Darts-WM 2027 <span>Preisgeld</span>', '1 Million Pfund für den Weltmeister, 5 Millionen insgesamt – so viel bringt jede Runde im Ally Pally.', crumbNav([['Startseite', '/'], ['Darts-WM Preisgeld', '/darts-wm-preisgeld/']]), ['/darts-wm-preisgeld/', 'Darts-WM 2027: das Preisgeld'])
    + `<section class="band"><div class="wrap"><div class="kt-scroll"><table class="stack"><thead><tr><th>Platzierung</th><th class="r">Spieler</th><th class="r">Preisgeld je Spieler</th><th class="r">ca. in Euro</th></tr></thead><tbody>${pr.map(([l, n, v]) => `<tr><td data-l="Platzierung">${l}</td><td class="r" data-l="Spieler">${n}</td><td class="r" data-l="Preisgeld"><b>${gbp(v)}</b></td><td class="r" data-l="ca. in Euro">${(Math.round(v * 1.17 / 1000) * 1000).toLocaleString('de-DE')} €</td></tr>`).join('')}</tbody></table></div>
<p class="note">Euro-Werte grob umgerechnet (1 £ ≈ 1,17 €). Beträge wie bei der WM 2026; die PDC hat für 2027 keine Änderung angekündigt.</p>
<h2>Was die Deutschen mindestens verdienen</h2><p>Jeder der neun deutschen Spieler hat durch die Teilnahme schon ${gbp(PRIZE[0])} sicher. Für das deutsche Duell gilt: Ricardo Pietreczko oder Daniel Klose steht sicher in der 2. Runde und bekommt mindestens ${gbp(PRIZE[1])}.</p>
<h2>Häufige Fragen</h2><div class="faq">${pFaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<p><a class="btn-y" href="/darts-wm-turnierbaum/">Zum Turnierbaum</a> <a class="btn-y" href="/darts-wm-auslosung/">Zur Auslosung</a></p>${tippPromo}</div></section>`, ['app']));
  pages.push({ url: '/darts-wm-preisgeld/', pri: '0.8', freq: 'weekly' });

  /* ---------- 4) Weg der Deutschen ---------- */
  const gers = [...GER].filter(n => tieIdx(n) >= 0).sort((a, b) => (rk(a) || 999) - (rk(b) || 999));
  const pathOf = n => {
    const i = tieIdx(n), t = T[i], opp = t.p1 === n ? t.p2 : t.p1, nb = T[i % 2 ? i - 1 : i + 1];
    const b4 = Math.floor(i / 4) * 4, b8 = Math.floor(i / 8) * 8, b16 = Math.floor(i / 16) * 16, b32 = Math.floor(i / 32) * 32;
    const half = (from, size) => (i - from < size / 2 ? [from + size / 2, from + size] : [from, from + size / 2]);
    const s3 = seedIn(...half(b4, 4)), s4 = seedIn(...half(b8, 8)), s5 = seedIn(...half(b16, 16)), s6 = seedIn(...half(b32, 32)), s7 = seedIn(...(i < 32 ? [32, 64] : [0, 32]));
    const own = t.seed && t.p1 === n;
    return { n, t, opp, nb, rows: [['1. Runde', `${plA(opp)}`, matchUrl(t)], ['2. Runde', `Sieger aus ${esc(nb.p1)} – ${esc(nb.p2)}`, matchUrl(nb)],
      ['3. Runde', s3 ? `wahrscheinlich ${plA(s3.p1)} (${s3.seed})` : 'offen'], ['Achtelfinale', s4 ? `wahrscheinlich ${plA(s4.p1)} (${s4.seed})` : 'offen'],
      ['Viertelfinale', s5 ? `wahrscheinlich ${plA(s5.p1)} (${s5.seed})` : 'offen'], ['Halbfinale', s6 ? `wahrscheinlich ${plA(s6.p1)} (${s6.seed})` : 'offen'], ['Finale', s7 ? `wahrscheinlich ${plA(s7.p1)} (${s7.seed})` : 'offen']], own };
  };
  const gp = gers.map(pathOf);
  const gFaq = [['Wie viele Deutsche spielen bei der Darts-WM 2027?', `Neun: ${gers.join(', ')}.`],
    ['Gegen wen spielt Martin Schindler bei der WM?', 'Martin Schindler (gesetzt Nr. 12) trifft in der 1. Runde auf Mario Vandenbogaerde.'],
    ['Gibt es ein deutsches Duell bei der Darts-WM?', 'Ja, Ricardo Pietreczko und Daniel Klose treffen schon in der 1. Runde aufeinander.']];
  write('darts-wm-deutsche-spieler/index.html', page(
    { title: 'Deutsche bei der Darts-WM 2027: Wer spielt wann? Gegner, Termine & Ergebnisse | Darts aktuell', desc: 'Alle neun deutschen Spieler bei der Darts-WM 2027: Schindler, Springer, Clemens, Pietreczko, Hopp und Co. – Gegner, Termine und der mögliche Weg bis ins Finale.', url: '/darts-wm-deutsche-spieler/',
      ld: [crumbs([['Darts aktuell', '/'], ['Deutsche bei der Darts-WM', '/darts-wm-deutsche-spieler/']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: gFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
    intro('Die Deutschen bei der <span>Darts-WM 2027</span>', 'Neun deutsche Spieler – so viele wie noch nie. Gegner, Termine und der mögliche Weg bis ins Finale.', crumbNav([['Startseite', '/'], ['Deutsche bei der Darts-WM', '/darts-wm-deutsche-spieler/']]), ['/darts-wm-deutsche-spieler/', 'Die Deutschen bei der Darts-WM 2027'])
    + `<section class="band"><div class="wrap"><div class="wm-days" role="navigation">${gp.map(g => `<a href="#${slugify(g.n)}">${esc(g.n.split(' ').slice(-1)[0])}</a>`).join('')}</div>
${gp.map(g => { const m = mOf(g.t.p1, g.t.p2); return `<div class="dg" id="${slugify(g.n)}"><h2>${plA(g.n)}${g.own ? ` <small>gesetzt Nr. ${g.t.seed}</small>` : ''}</h2><p>${rk(g.n) ? `Platz ${rk(g.n)} der PDC-Weltrangliste.` : 'Über die Qualifikation ins Feld gekommen.'} Erstes Spiel: ${m ? `${fmtD(m.starts_at)}, ${fmtT(m.starts_at)} Uhr` : 'Termin folgt mit dem PDC-Spielplan'} · TV: ${TV_DE}</p>
<ol class="dg-path">${g.rows.map(([r, x, u]) => `<li><b>${r}</b> ${u ? `<a href="${u}">${x.replace(/<a [^>]*>|<\/a>/g, '')}</a>` : x}</li>`).join('')}</ol></div>`; }).join('')}
<p class="note">„Wahrscheinlich“ heißt: der bestgesetzte Spieler aus dem jeweiligen Teil des Turnierbaums – Überraschungen ausgeschlossen.</p>
<h2>Häufige Fragen</h2><div class="faq">${gFaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>${tippPromo}</div></section>`, ['app']));
  pages.push({ url: '/darts-wm-deutsche-spieler/', pri: '0.9', freq: 'daily' });

  /* ---------- 5) Über uns & Redaktion (für Google News) ---------- */
  write('ueber-uns/index.html', page(
    { title: 'Über uns – Darts aktuell', desc: 'Zwei Darts-Fans, eine Idee: Alex aus Gütersloh und Jonas aus Oelde stehen hinter Darts Aktuell – News, Spielpläne, Ergebnisse, Statistiken und die Oche-Liga an einem Ort.', url: '/ueber-uns/',
      ld: [crumbs([['Darts aktuell', '/'], ['Über uns', '/ueber-uns/']]), { '@context': 'https://schema.org', '@type': 'NewsMediaOrganization', name: 'Darts aktuell', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png', width: 512, height: 512 }, founder: [{ '@type': 'Person', name: 'Jonas Rembrink', homeLocation: 'Oelde' }, { '@type': 'Person', name: 'Alex', homeLocation: 'Gütersloh' }], foundingDate: '2026', address: { '@type': 'PostalAddress', addressLocality: 'Oelde', addressCountry: 'DE' }, publishingPrinciples: SITE + '/redaktion/', sameAs: ['https://www.instagram.com/darts_aktuell_com/', 'https://www.tiktok.com/@darts_aktuell_com'] }] },
    intro('Über <span>uns</span>', 'Zwei Darts-Fans. Eine gemeinsame Idee.', crumbNav([['Startseite', '/'], ['Über uns', '/ueber-uns/']]))
    + `<section class="band"><div class="wrap prose ueber">
<div class="team"><div class="ub-tm"><span class="ub-av">A</span><b>Alex</b><small>aus Gütersloh</small></div><div class="ub-tm"><span class="ub-av">J</span><b>Jonas</b><small>aus Oelde</small></div></div>
<p class="lead">Hinter Darts Aktuell stehen Alex aus Gütersloh und Jonas aus Oelde – zwei Freunde, die ihre Begeisterung für den Dartsport mit einer gemeinsamen Idee verbinden.</p>
<p>Kennengelernt haben wir uns über den Fußball. Alex war zunächst Mitspieler und später Spielertrainer in der Mannschaft, in der Jonas gespielt hat. Was uns neben dem Fußball verbindet, ist die Leidenschaft für den Dartsport. Ob Darts-WM, Premier League oder andere große Turniere: Wir verfolgen die Szene seit Jahren mit Begeisterung. Auch live waren wir bereits mehrfach dabei – unter anderem bei der European Championship in Dortmund und 2026 zum zweiten Mal bei der Darts-WM in London.</p>
<h2>Wie ist Darts Aktuell entstanden?</h2>
<p>Irgendwann haben wir uns gefragt: Warum gibt es eigentlich keine Plattform, auf der man als Darts-Fan die wichtigsten Informationen übersichtlich an einem Ort findet?</p>
<p>Aktuelle News, Spielpläne, Ergebnisse, Weltranglisten, Statistiken und alles Wissenswerte rund um die Spieler und Turniere – genau das haben wir gesucht. Da uns bestehende Angebote nicht vollständig überzeugt haben, entstand die Idee, selbst etwas auf die Beine zu stellen.</p>
<p>Aus dieser Idee wurde Darts Aktuell.</p>
<h2>Was uns antreibt</h2>
<p>Wir möchten der Darts-Community eine Plattform bieten, auf der Fans alles finden, was sie rund um ihren Sport interessiert. Ohne zwischen verschiedenen Webseiten und Apps wechseln zu müssen.</p>
<p>Neben aktuellen Informationen und Statistiken gehört dazu auch unsere <a href="/darts-tippspiel/">Oche-Liga</a>. Mit unserem kostenlosen Tippspiel möchten wir Fans, Freunde, Familien und Arbeitskollegen zusammenbringen. Gemeinsam tippen, mitfiebern und sich miteinander messen – denn genau das macht den Dartsport für uns auch abseits des Boards aus.</p>
<h2>Unsere Vision</h2>
<p>Darts Aktuell ist ein Projekt, das mit viel Leidenschaft entstanden ist und sich stetig weiterentwickeln soll. Wir möchten eine feste Anlaufstelle für Darts-Fans schaffen und den Sport in Deutschland aktiv mitgestalten.</p>
<p>Unsere Reise hat gerade erst begonnen. Wir haben noch viel vor – und freuen uns über jeden, der uns dabei begleitet.</p>
<p class="ueber-end">Schön, dass du Teil von Darts Aktuell bist!</p>
<p><a class="btn-y" href="/darts-tippspiel/">Zur Oche-Liga</a> <a class="btn-y" href="/redaktion/">So arbeitet die Redaktion</a></p>
<p class="muted">Hinweise, Korrekturen und Fragen gern per E-Mail – die Adresse steht im <a href="/impressum.html">Impressum</a>.</p></div></section>`, []));
  write('redaktion/index.html', page(
    { title: 'Redaktion & Grundsätze – Darts aktuell', desc: 'So arbeitet die Redaktion von Darts aktuell: Quellen, Faktencheck, Korrekturen, Unabhängigkeit und Umgang mit KI-Werkzeugen.', url: '/redaktion/',
      ld: [crumbs([['Darts aktuell', '/'], ['Redaktion', '/redaktion/']])] },
    intro('Redaktion & <span>Grundsätze</span>', 'Wie wir Nachrichten auswählen, prüfen und korrigieren.', crumbNav([['Startseite', '/'], ['Redaktion', '/redaktion/']]))
    + `<section class="band"><div class="wrap prose"><h2>Verantwortlich</h2><p>Herausgeber und verantwortlich für den Inhalt: Jonas Rembrink, Oelde (Anschrift im <a href="/impressum.html">Impressum</a>).</p>
<h2>Quellen und Faktencheck</h2><p>Ergebnisse, Auslosungen und Spielpläne übernehmen wir nur aus offiziellen Quellen (PDC) oder bestätigen sie mit mindestens einer zweiten seriösen Quelle. Jede Meldung nennt und verlinkt ihre Quelle. Fremde Texte übernehmen wir nicht, sondern fassen in eigenen Worten zusammen.</p>
<h2>Korrekturen</h2><p>Fehler korrigieren wir schnell und sichtbar. Hinweise bitte per E-Mail (siehe Impressum).</p>
<h2>Unabhängigkeit</h2><p>Darts aktuell ist kein offizielles Angebot der PDC und finanziert sich nicht über Wettanbieter. Wir veröffentlichen keine Wettquoten oder Wett-Tipps.</p>
<h2>Technik und KI</h2><p>Für Recherche, Grafiken und das Aktualisieren von Tabellen nutzen wir auch KI-Werkzeuge. Fakten werden dabei immer gegen die genannten Quellen geprüft.</p></div></section>`, []));
  pages.push({ url: '/ueber-uns/', pri: '0.4', freq: 'monthly' }, { url: '/redaktion/', pri: '0.3', freq: 'monthly' });

  /* ---------- 6) Kicktipp-Alternative ---------- */
  const kFaq = [['Ist das Darts-Tippspiel kostenlos?', 'Ja, komplett kostenlos, ohne Einsatz und ohne Gewinne. Anmeldung per E-Mail-Link oder Google – ganz ohne Passwort.'],
    ['Kann ich eine eigene Tipprunde für meinen Dartclub erstellen?', 'Ja. Du erstellst eine Tipprunde, teilst den Link per WhatsApp und alle sehen eine eigene Tabelle nur für eure Runde.'],
    ['Wie werden die Punkte vergeben?', 'Exaktes Satzergebnis 4 Punkte, richtiger Sieger mit knapp verfehlter Satzdifferenz 3 Punkte, richtiger Sieger 2 Punkte. Dazu Bonusfragen wie „Wer wird Weltmeister?“.']];
  write('darts-tippspiel-kostenlos/index.html', page(
    { title: 'Darts-WM Tippspiel kostenlos – die Kicktipp-Alternative für Darts | Darts aktuell', desc: 'Kostenloses Tippspiel zur Darts-WM 2027 mit eigenen Tipprunden für Dartclub, Freunde und Familie: Satzergebnisse tippen, Bonusfragen, Tabelle – ohne Einsatz, ohne Passwort.', url: '/darts-tippspiel-kostenlos/',
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-Tippspiel kostenlos', '/darts-tippspiel-kostenlos/']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: kFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
    intro('Darts-Tippspiel <span>kostenlos</span>', 'Wie Kicktipp – nur gemacht für Darts: Satzergebnisse tippen, Bonusfragen beantworten und in deiner eigenen Tipprunde gewinnen.', crumbNav([['Startseite', '/'], ['Darts-Tippspiel kostenlos', '/darts-tippspiel-kostenlos/']]), ['/darts-tippspiel-kostenlos/', 'Kostenloses Darts-WM Tippspiel'])
    + `<section class="band"><div class="wrap prose"><h2>In 3 Schritten zur eigenen Tipprunde</h2><ol class="steps3"><li><b>Anmelden</b> Per E-Mail-Link oder Google, ohne Passwort.</li><li><b>Tipprunde erstellen</b> Zum Beispiel „Dartclub Oelde“ oder „Stammtisch“.</li><li><b>Per WhatsApp einladen</b> Alle tippen, eure eigene Tabelle läuft automatisch.</li></ol>
<p><a class="btn-r" href="/darts-tippspiel/#gruenden">Jetzt Tipprunde erstellen</a> <a class="btn-y" href="/darts-tippspiel/">Zum Darts Tippspiel</a></p>
<h2>Warum Darts aktuell statt Kicktipp?</h2><ul><li><b>Gemacht für Darts:</b> Satzergebnisse statt Tore, Punkte für knappe Tipps</li><li><b>Alle WM-Spiele automatisch</b> – mit deutschen Uhrzeiten, nichts manuell einpflegen</li><li><b>Bonusfragen:</b> Weltmeister, Vize, bester Deutscher, Anzahl 9-Darter</li><li><b>Spieltagssieger, Tabelle und Tippübersicht</b> nach jedem Anwurf</li><li><b>Kostenlos, ohne Werbung für Wetten</b></li></ul>
<h2>Häufige Fragen</h2><div class="faq">${kFaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`, ['app']));
  pages.push({ url: '/darts-tippspiel-kostenlos/', pri: '0.8', freq: 'weekly' });

  return { matchUrl, mOf };
}
