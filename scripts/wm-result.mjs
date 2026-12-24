// Ergebnis-Block für die WM-Spielseiten (DE/EN/NL): Ergebnis, Sieger und dessen nächstes Spiel.
// Wird von wm-extra.mjs (DE) und wm-intl.mjs (EN/NL) genutzt. Alles aus `matches` berechnet → der
// 30-Minuten-Build macht aus einer Vorschau automatisch eine Ergebnisseite.

import { langExt } from './i18n.mjs';
export const TX = {
  de: {
    h: 'Ergebnis', loc: 'de-DE', tz: 'Europe/Berlin', uhr: ' Uhr', vs: 'gegen',
    won: (w, s, l) => `<b>${w}</b> gewinnt mit ${s} Sätzen gegen ${l} und steht in der 2. Runde.`,
    inR: r => /Runde/.test(r) ? `in der ${r}` : `im ${r}`,
    out: (l, gbp) => `${l} scheidet aus und bekommt ${gbp} Preisgeld.`,
    next: 'Nächstes Spiel', lock: 'Tippschluss', tip: 'Dieses Spiel tippen',
    nextOpp: (w, o, via) => `In der 2. Runde trifft ${w} auf ${o}${via ? ` (${via})` : ''}. Der Termin folgt mit dem Spielplan der PDC.`,
    nextOpen: (w, nb) => `In der 2. Runde wartet auf ${w} der Sieger aus ${nb}.`,
    via: (s, l) => `${s} gegen ${l}`,
    pathH: w => `Der weitere Weg von ${w}`, th: ['Runde', 'Datum', 'Gegner', 'Ergebnis'], open: 'offen',
    elim: (w, rd, o) => `${w} ist ${rd} gegen ${o} ausgeschieden.`,
    champ: w => `${w} ist Weltmeister 2027.`,
    all: w => `Alle Spiele von ${w}`,
    title: (a, b, s) => `${a} – ${b} ${s}: Ergebnis & nächstes Spiel | Darts-WM 2027`,
    desc: (w, l, s) => `Ergebnis Darts-WM 2027, 1. Runde: ${w} schlägt ${l} mit ${s}. Sieger, Gegner und Termin in der nächsten Runde und der Weg im Turnierbaum.`,
    faqQ: (a, b) => `Wie ist ${a} gegen ${b} ausgegangen?`, faqA: (w, l, s) => `${w} hat mit ${s} Sätzen gegen ${l} gewonnen.`,
    faqNextQ: w => `Gegen wen spielt ${w} als Nächstes?`
  },
  en: {
    h: 'Result', loc: 'en-GB', tz: 'Europe/London', uhr: ' UK time', vs: 'v',
    won: (w, s, l) => `<b>${w}</b> beat ${l} ${s} in sets and goes through to the second round.`,
    inR: r => 'in the ' + ({ '2. Runde': 'second round', '3. Runde': 'third round', 'Achtelfinale': 'last 16', 'Viertelfinale': 'quarter-finals', 'Halbfinale': 'semi-finals', 'Finale': 'final' }[r] || r),
    out: (l, gbp) => `${l} is out and takes home ${gbp}.`,
    next: 'Next match', lock: 'Picks close', tip: 'Predict this match',
    nextOpp: (w, o, via) => `In the second round ${w} plays ${o}${via ? ` (${via})` : ''}. The date follows with the PDC schedule.`,
    nextOpen: (w, nb) => `In the second round ${w} plays the winner of ${nb}.`,
    via: (s, l) => `beat ${l} ${s}`,
    pathH: w => `${w}’s route from here`, th: ['Round', 'Date', 'Opponent', 'Result'], open: 'to play',
    elim: (w, rd, o) => `${w} went out ${rd} against ${o}.`,
    champ: w => `${w} is the 2027 world champion.`,
    all: w => `All matches of ${w}`,
    title: (a, b, s) => [`${a} v ${b} ${s}: World Darts Championship 2027 result`, `${a} v ${b} ${s}: Worlds 2027 result & next match`, `${a} v ${b} ${s}: Worlds 2027 result`].find(t => t.length <= 62) || `${a} v ${b} ${s}: result`, // ≤ ~62 Zeichen für Google UK (24.12.2026)
    desc: (w, l, s) => `World Darts Championship 2027 result: ${w} beat ${l} ${s}. The winner’s next opponent, date and route through the bracket.`,
    faqQ: (a, b) => `What was the result of ${a} v ${b}?`, faqA: (w, l, s) => `${w} beat ${l} ${s} in sets.`,
    faqNextQ: w => `Who does ${w} play next?`
  },
  nl: {
    h: 'Uitslag', loc: 'nl-NL', tz: 'Europe/Amsterdam', uhr: ' uur', vs: 'tegen',
    won: (w, s, l) => `<b>${w}</b> wint met ${s} in sets van ${l} en staat in de tweede ronde.`,
    inR: r => 'in de ' + ({ '2. Runde': 'tweede ronde', '3. Runde': 'derde ronde', 'Achtelfinale': 'achtste finale', 'Viertelfinale': 'kwartfinale', 'Halbfinale': 'halve finale', 'Finale': 'finale' }[r] || r),
    out: (l, gbp) => `${l} ligt eruit en krijgt ${gbp} prijzengeld.`,
    next: 'Volgende wedstrijd', lock: 'Voorspellen tot', tip: 'Deze wedstrijd voorspellen',
    nextOpp: (w, o, via) => `In de tweede ronde speelt ${w} tegen ${o}${via ? ` (${via})` : ''}. De datum volgt met het speelschema van de PDC.`,
    nextOpen: (w, nb) => `In de tweede ronde wacht op ${w} de winnaar van ${nb}.`,
    via: (s, l) => `won met ${s} van ${l}`,
    pathH: w => `De verdere weg van ${w}`, th: ['Ronde', 'Datum', 'Tegenstander', 'Uitslag'], open: 'nog te spelen',
    elim: (w, rd, o) => `${w} is ${rd} uitgeschakeld door ${o}.`,
    champ: w => `${w} is wereldkampioen 2027.`,
    all: w => `Alle wedstrijden van ${w}`,
    title: (a, b, s) => `${a} – ${b} ${s}: uitslag | WK darts 2027`, // ≤ 65 Zeichen (SEO NL)
    desc: (w, l, s) => `Uitslag WK darts 2027, eerste ronde: ${w} wint met ${s} van ${l}. De volgende tegenstander, datum en de weg in het toernooischema.`,
    faqQ: (a, b) => `Hoe is ${a} tegen ${b} afgelopen?`, faqA: (w, l, s) => `${w} heeft met ${s} in sets van ${l} gewonnen.`,
    faqNextQ: w => `Tegen wie speelt ${w} hierna?`
  },
  ...langExt('wmResult')
};

// c: { lang, t, nb, data, mOf, esc, plUrl(name), matchUrl(tie), tipUrl, rn(round), sep (':' oder '-'), gbp(n), prize }
export function wmResult(c) {
  const X = TX[c.lang], { t, nb, esc } = c;
  const m = c.mOf(t.p1, t.p2);
  if (!m || m.sets1 == null || m.sets2 == null || m.sets1 === m.sets2) return null;
  const w = m.sets1 > m.sets2 ? m.player1 : m.player2, l = w === m.player1 ? m.player2 : m.player1;
  const ws = Math.max(m.sets1, m.sets2), ls = Math.min(m.sets1, m.sets2), sc = `${ws}${c.sep}${ls}`;
  const s1 = m.player1 === t.p1 ? m.sets1 : m.sets2, s2 = m.player1 === t.p1 ? m.sets2 : m.sets1;
  const pl = n => `<a href="${c.plUrl(n)}">${esc(n)}</a>`;
  const fmt = iso => new Date(iso).toLocaleDateString(X.loc, { weekday: 'short', day: 'numeric', month: c.lang === 'de' ? 'numeric' : 'short', timeZone: X.tz }) + ', ' + new Date(iso).toLocaleTimeString(X.loc, { hour: '2-digit', minute: '2-digit', timeZone: X.tz }) + X.uhr;
  // spätere Spiele des Siegers
  const later = c.data.matches.filter(x => x !== m && x.round !== m.round && (x.player1 === w || x.player2 === w) && x.starts_at > m.starts_at).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const isDone = x => x.sets1 != null && x.sets2 != null;
  const oppOf = x => x.player1 === w ? x.player2 : x.player1;
  const nextM = later.find(x => !isDone(x));
  const lostM = later.find(x => isDone(x) && (x.player1 === w ? x.sets1 < x.sets2 : x.sets2 < x.sets1));
  const lastRound = later.length ? later[later.length - 1] : null;
  let p = `<p>${X.won(esc(w), sc, pl(l))} ${X.out(esc(l), c.gbp(c.prize))}</p>`;
  let nextTxt = '';
  if (lostM) p += `<p>${X.elim(esc(w), X.inR(lostM.round), pl(oppOf(lostM)))}</p>`;
  else if (nextM) nextTxt = `<p class="mt-next"><b>${X.next}:</b> ${esc(c.rn(nextM.round))}, ${X.vs} ${pl(oppOf(nextM))}, ${fmt(nextM.starts_at)}${nextM.lock_at && nextM.lock_at !== nextM.starts_at ? ` (${X.lock} ${fmt(nextM.lock_at)})` : ''}</p><p><a class="btn-r" href="${c.tipUrl}">${X.tip}</a></p>`;
  else if (lastRound && isDone(lastRound) && lastRound.round === 'Finale') p += `<p>${X.champ(esc(w))}</p>`;
  else if (!later.length && nb) {
    const nm = c.mOf(nb.p1, nb.p2), nbDone = nm && nm.sets1 != null && nm.sets2 != null && nm.sets1 !== nm.sets2;
    if (nbDone) { const o = nm.sets1 > nm.sets2 ? nm.player1 : nm.player2, ol = o === nm.player1 ? nm.player2 : nm.player1;
      nextTxt = `<p class="mt-next">${X.nextOpp(esc(w), pl(o), `<a href="${c.matchUrl(nb)}">${X.via(`${Math.max(nm.sets1, nm.sets2)}${c.sep}${Math.min(nm.sets1, nm.sets2)}`, esc(ol))}</a>`)}</p>`; }
    else nextTxt = `<p class="mt-next">${X.nextOpen(esc(w), `<a href="${c.matchUrl(nb)}">${esc(nb.p1)} ${X.vs} ${esc(nb.p2)}</a>${nm ? ` (${fmt(nm.starts_at)})` : ''}`)}</p>`;
  }
  const path = later.length ? `<h3>${X.pathH(esc(w))}</h3><div class="kt-scroll"><table class="mt-cmp mt-path"><thead><tr>${X.th.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${later.map(x => { const me1 = x.player1 === w; return `<tr><td>${esc(c.rn(x.round))}</td><td>${fmt(x.starts_at)}</td><td>${pl(oppOf(x))}</td><td>${isDone(x) ? `${me1 ? x.sets1 : x.sets2}${c.sep}${me1 ? x.sets2 : x.sets1}` : X.open}</td></tr>`; }).join('')}</tbody></table></div>` : '';
  const html = `<div class="mt-result"><h2>${X.h}</h2>${p}${nextTxt}${path}<p><a class="btn-y" href="${c.plUrl(w)}">${X.all(esc(w))}</a></p></div>`;
  // FAQ: nächstes Spiel des Siegers
  let nextA = '';
  if (lostM) nextA = X.elim(w, X.inR(lostM.round), oppOf(lostM));
  else if (nextM) nextA = `${c.rn(nextM.round)}, ${X.vs} ${oppOf(nextM)}, ${fmt(nextM.starts_at)}.`;
  else if (nb) { const nm = c.mOf(nb.p1, nb.p2), nbDone = nm && nm.sets1 != null && nm.sets2 != null && nm.sets1 !== nm.sets2;
    nextA = nbDone ? X.nextOpp(w, nm.sets1 > nm.sets2 ? nm.player1 : nm.player2, '') : X.nextOpen(w, `${nb.p1} ${X.vs} ${nb.p2}`); }
  const faq = [[X.faqQ(t.p1, t.p2), X.faqA(w, l, sc)], ...(nextA ? [[X.faqNextQ(w), nextA]] : [])];
  return { html, winner: w, loser: l, score: sc, s1, s2, title: X.title(t.p1, t.p2, `${s1}${c.sep}${s2}`), desc: X.desc(w, l, sc), faq };
}
