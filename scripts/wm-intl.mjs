import { bracketPages } from './bracket-pages.mjs';
import { wmResult } from './wm-result.mjs';
import { INTL, BASES, langExt } from './i18n.mjs';
// WM-Seiten auf Englisch, Niederländisch (hier) und Spanisch/Französisch (scripts/lang/*.mjs → wm): Auslosung, Turnierbaum, Preisgeld und eine Seite je Erstrunden-Duell.
// Gegenstück zu wm-extra.mjs (deutsch). Wird aus build.mjs aufgerufen, nachdem PAGERS für en/nl gefüllt ist.
export const WM_MATCH_BASE = BASES.wm;

export const X = {
  en: {
    tv: 'Sky Sports', rounds: ['First round', 'Second round', 'Third round', 'Last 16', 'Quarter-finals', 'Semi-finals', 'Final'],
    sess: ['afternoon session', 'evening session'], when: (d, t, s) => `${d}, ${t} UK time (${s})`,
    whenOpen: 'to follow – the PDC confirms the times with the session schedule', v: 'v', seedNo: n => `seed ${n}`,
    // Spielseite
    mTitle: (a, b) => [`${a} v ${b}: start time, TV & preview | Worlds 2027`, `${a} v ${b}: World Darts Championship 2027`, `${a} v ${b}: Worlds 2027 preview`].find(t => t.length <= 62) || `${a} v ${b}: Worlds 2027`,
    mDesc: (a, b) => `${a} v ${b}, 2027 World Darts Championship first round: UK start time, Sky Sports TV, ranking comparison and the road to round two.`,
    mIntro: when => `World Darts Championship 2027, first round. ${when || 'Start time to follow'}. TV: Sky Sports.`,
    mIntroDone: (w, l, s, when) => `World Darts Championship 2027, first round result: ${w} beat ${l} ${s}. Played on ${when}.`,
    mShare: (a, b) => `${a} v ${b} – World Darts Championship 2027`,
    facts: { round: 'Round', roundV: n => `First round, match ${n} of 64`, mode: 'Format', modeV: 'Best of 5 sets', date: 'Date and time', tv: 'TV', tvV: 'Sky Sports (UK)', venue: 'Venue', venueV: 'Alexandra Palace, London', prize: 'Prize money', prizeV: (l, w) => `${l} for the loser, at least ${w} for the winner` },
    hPrev: 'Preview', hCmp: 'Head to head on paper', hPath: 'What comes next', hFaq: 'Frequently asked questions',
    favSeed: (f, seed, rk) => `As the number ${seed} seed, <b>${f}</b> (world number ${rk}) goes into this match as the favourite.`,
    favRank: (f, rk) => `On the PDC Order of Merit, <b>${f}</b> (world number ${rk}) is the favourite.`,
    undRank: (u, rk) => `${u} is ranked ${rk}`,
    gapBig: ', a big gap on paper. But over best of five sets, two or three strong sets are enough for an upset.', gapMid: '. The favourite is clear, but this is no formality.', gapSmall: '. On paper this is a fairly even match.',
    undQual: u => `${u} came through the international qualifiers or the Pro Tour rankings and is outside the top 128 of the PDC Order of Merit. Matches like this have produced upsets at Ally Pally before.`,
    noFav: 'Neither player is in the top 128 of the PDC Order of Merit. This is an open match between two qualifiers.',
    cmp: { seed: 'Seed', oom: 'PDC Order of Merit', oomV: r => `No. ${r}`, oomNone: 'outside the top 128', prize: 'Prize money (2 years)' },
    path: (nbLink) => `The winner plays the winner of ${nbLink} in the <b>second round</b>.`,
    path3: (pl, seed) => ` In the <b>third round</b>, ${pl} (seed ${seed}) is the likely opponent.`,
    pathEnd: url => ` The full route is on the <a href="${url}">bracket</a>.`,
    faq: (a, b, when, fav, rk, nb) => [
      [`When does ${a} play ${b}?`, when ? `The match is scheduled for ${when} at Alexandra Palace.` : 'The draw has been made. The PDC confirms the exact time with the session schedule, and we add it here as soon as it is known.'],
      [`What channel is ${a} v ${b} on?`, 'In the UK, Sky Sports shows the 2027 World Darts Championship.'],
      [`Who is the favourite in ${a} v ${b}?`, fav ? `${fav} is the favourite on the PDC Order of Merit (world number ${rk}).` : 'Neither player is in the top 128 of the Order of Merit, so the match is seen as open.'],
      [`Who does the winner of ${a} v ${b} play next?`, `The winner of ${nb.p1} v ${nb.p2} in the second round.`]],
    navPrev: n => `← Match ${n}`, navAll: 'All 64 matches', navNext: n => `Match ${n} →`,
    // Auslosung
    draw: { url: '/en/world-darts-championship-draw/', crumb: 'World Championship draw',
      title: 'World Darts Championship 2027 draw: all 64 first-round matches | Darts aktuell',
      desc: 'The full 2027 World Darts Championship draw: all 64 first-round matches, the seeds and who Luke Littler, Luke Humphries and Michael van Gerwen face.',
      h1: 'World Darts Championship 2027 <span>draw</span>', intro: 'All 64 first-round matches at Alexandra Palace, with the seeds and a preview page for every match.',
      share: 'World Darts Championship 2027: the full draw', h2: 'The draw: all 64 first-round matches',
      lead: (date, sched) => `Drawn on ${date}. Seeds are shown with their seeding in brackets. Start times in UK time are on the <a href="${sched}">World Championship schedule</a>. TV: Sky Sports.`,
      topH: 'Who the top eight seeds play', sec: (q, b) => `Quarter ${q}, section ${b}`, preview: 'Preview',
      note: 'In the bracket, the winners of matches 1 and 2, 3 and 4 and so on meet in the second round.',
      stars: ['Luke Littler', 'Luke Humphries', 'Michael van Gerwen'],
      faqStar: (n, opp, champ) => [`Who does ${n} play in the first round of the 2027 World Darts Championship?`, `${champ ? 'Defending champion ' : ''}${n} plays ${opp} in the first round.`],
      faqWhen: date => ['When was the World Darts Championship draw made?', `The draw was made on ${date}. The tournament runs from 11 December 2026 to 3 January 2027 at Alexandra Palace in London.`],
      faqField: ['How many players are in the World Darts Championship?', '128 players. All of them start in the first round, and the 32 seeds cannot meet each other before the third round.'],
      toSched: 'World Championship schedule', toBracket: 'Bracket', toPrize: 'Prize money' },
    // Turnierbaum
    bracket: { url: '/en/world-darts-championship-bracket/', crumb: 'World Championship bracket',
      title: 'World Darts Championship 2027 bracket: every round to the final | Darts aktuell',
      desc: 'The full bracket for the 2027 World Darts Championship: all 128 players, who can meet whom in each round, with winners filled in as matches are played.',
      h1: 'World Darts Championship 2027 <span>bracket</span>', intro: 'All 128 players from the first round to the final on 3 January. Winners move on automatically once a match has been played.',
      share: 'World Darts Championship 2027: the bracket', qH: 'The four quarters', q: n => `Quarter ${n}`,
      note: 'Swipe or scroll to see every round. Tap a first-round match to open its page with start time, TV and preview.',
      best: n => `Best of ${n} sets`, winner: n => `Winner match ${n}`, open: 'to be decided' },
    // Preisgeld
    prize: { url: '/en/world-darts-championship-prize-money/', crumb: 'World Championship prize money',
      title: 'World Darts Championship 2027 prize money: £1m for the winner',
      desc: 'World Darts Championship 2027 prize money round by round: £1 million for the champion, £5 million in total and £15,000 for a first-round exit.',
      h1: 'World Darts Championship 2027 <span>prize money</span>', intro: '£1 million for the world champion and £5 million in total. This is what each round pays at Ally Pally.',
      share: 'World Darts Championship 2027: the prize money', th: ['Stage', 'Players', 'Prize money per player'], euro: false,
      rows: ['Winner', 'Runner-up', 'Semi-finalists', 'Quarter-finalists', 'Last 16', 'Third round', 'Second round', 'First round'],
      note: 'Amounts as at the 2026 World Championship. The PDC has not announced a change for 2027.',
      rankH: 'Why the World Championship moves the rankings', rankP: oom => `The <a href="${oom}">PDC Order of Merit</a> adds up prize money from the last two years. That is why the World Championship changes the rankings more than any other tournament.`,
      faq: [['How much does the World Darts Championship winner get?', 'The world champion receives £1 million, the biggest prize in darts. The winner\'s cheque was doubled from £500,000 for the 2026 World Championship.'],
        ['What is the total prize fund at the World Darts Championship?', 'A total of £5 million is paid out. A first-round exit is already worth £15,000.'],
        ['Is there a bonus for a nine-darter?', 'At the 2026 World Championship there was a £60,000 bonus for a nine-darter. The PDC confirms before the tournament whether it stays the same for 2027.']] }
  },
  nl: {
    tv: 'Viaplay', rounds: ['Eerste ronde', 'Tweede ronde', 'Derde ronde', 'Achtste finales', 'Kwartfinales', 'Halve finales', 'Finale'],
    sess: ['middagsessie', 'avondsessie'], when: (d, t, s) => `${d}, ${t} uur (${s})`,
    whenOpen: 'volgt – de PDC maakt de tijden bekend met het speelschema per sessie', v: '–', seedNo: n => `nummer ${n} van de plaatsingslijst`,
    mTitle: (a, b) => `${a} – ${b}${`${a}${b}`.length > 26 ? '' : ': tijd, tv & uitslag'} | WK darts 2027`, // lange Namen: Titel ≤ 65 Zeichen
    mDesc: (a, b) => `${a} tegen ${b}, eerste ronde WK darts 2027: aanvangstijd in Nederlandse tijd, tv, wereldranglijst en uitslag.`,
    mIntro: when => `WK darts 2027, eerste ronde. ${when || 'Tijd volgt'}. Tv: Viaplay (NL), VTM 2 en VTM GO (BE).`,
    mIntroDone: (w, l, s, when) => `Uitslag WK darts 2027, eerste ronde: ${w} wint met ${s} van ${l}. Gespeeld op ${when}.`,
    mShare: (a, b) => `${a} tegen ${b} – WK darts 2027`,
    facts: { round: 'Ronde', roundV: n => `Eerste ronde, wedstrijd ${n} van 64`, mode: 'Format', modeV: 'Best of 5 sets', date: 'Datum en tijd', tv: 'Tv', tvV: 'Viaplay (NL), VTM 2 / VTM GO (BE)', venue: 'Locatie', venueV: 'Alexandra Palace, Londen', prize: 'Prijzengeld', prizeV: (l, w) => `${l} voor de verliezer, minimaal ${w} voor de winnaar` },
    hPrev: 'Voorbeschouwing', hCmp: 'Vergelijking', hPath: 'De route daarna', hFaq: 'Veelgestelde vragen',
    favSeed: (f, seed, rk) => `Als nummer ${seed} van de plaatsingslijst begint <b>${f}</b> (nummer ${rk} van de wereld) als favoriet aan deze wedstrijd.`,
    favRank: (f, rk) => `Op basis van de PDC-wereldranglijst is <b>${f}</b> (nummer ${rk} van de wereld) de favoriet.`,
    undRank: (u, rk) => `${u} staat op plek ${rk}`,
    gapBig: ', op papier een groot verschil. Maar over best of 5 sets zijn twee of drie sterke sets genoeg voor een verrassing.', gapMid: '. De favoriet is duidelijk, maar een formaliteit is het niet.', gapSmall: '. Op papier is dit een redelijk gelijkwaardige wedstrijd.',
    undQual: u => `${u} plaatste zich via de internationale kwalificatie of de Pro Tour-ranglijst en staat buiten de top 128 van de PDC-wereldranglijst. Juist zulke wedstrijden leverden in Ally Pally al vaker een verrassing op.`,
    noFav: 'Geen van beide spelers staat in de top 128 van de PDC-wereldranglijst. Dit is een open wedstrijd tussen twee qualifiers.',
    cmp: { seed: 'Plaatsing', oom: 'PDC-wereldranglijst', oomV: r => `plek ${r}`, oomNone: 'buiten de top 128', prize: 'Prijzengeld (2 jaar)' },
    path: (nbLink) => `De winnaar speelt in de <b>tweede ronde</b> tegen de winnaar van ${nbLink}.`,
    path3: (pl, seed) => ` In de <b>derde ronde</b> wacht dan waarschijnlijk ${pl} (geplaatst als nummer ${seed}).`,
    pathEnd: url => ` De hele route staat in het <a href="${url}">toernooischema</a>.`,
    faq: (a, b, when, fav, rk, nb) => [
      [`Hoe laat speelt ${a} tegen ${b}?`, when ? `De wedstrijd staat gepland op ${when} in Alexandra Palace.` : 'De loting is bekend. De precieze tijd maakt de PDC bekend met het speelschema per sessie, we zetten hem hier neer zodra hij vaststaat.'],
      [`Op welke zender is ${a} tegen ${b}?`, 'In Nederland zendt Viaplay het WK darts 2027 uit, in België is het gratis te zien op VTM 2 en via VTM GO.'],
      [`Wie is favoriet bij ${a} tegen ${b}?`, fav ? `${fav} is op basis van de PDC-wereldranglijst (nummer ${rk}) de favoriet.` : 'Geen van beiden staat in de top 128 van de wereldranglijst, de wedstrijd geldt als open.'],
      [`Tegen wie speelt de winnaar van ${a} tegen ${b}?`, `In de tweede ronde tegen de winnaar van ${nb.p1} – ${nb.p2}.`]],
    navPrev: n => `← Wedstrijd ${n}`, navAll: 'Alle 64 wedstrijden', navNext: n => `Wedstrijd ${n} →`,
    draw: { url: '/nl/wk-darts-loting/', crumb: 'Loting WK darts',
      title: 'Loting WK darts 2027: alle duels eerste ronde | Darts aktuell',
      desc: 'Loting WK darts 2027: alle 64 duels van de eerste ronde, de geplaatste spelers per kwart en de tegenstanders van Van Gerwen, Van Veen en Littler.',
      h1: 'Loting <span>WK darts 2027</span>', intro: 'Alle 64 wedstrijden van de eerste ronde in Alexandra Palace, met de geplaatste spelers en een voorbeschouwing per wedstrijd.',
      share: 'WK darts 2027: de complete loting', h2: 'De loting: alle 64 wedstrijden van de eerste ronde',
      lead: (date, sched) => `Geloot op ${date}. Bij geplaatste spelers staat de plaatsing tussen haakjes. De begintijden in Nederlandse tijd staan in het <a href="${sched}">speelschema van het WK darts</a>. Tv: Viaplay (NL), VTM 2 en VTM GO (BE).`,
      topH: 'Tegen wie spelen de acht hoogst geplaatste spelers?', sec: (q, b) => `Kwart ${q}, blok ${b}`, preview: 'Vooruitblik',
      note: 'In het toernooischema spelen de winnaars van wedstrijd 1 en 2, 3 en 4 enzovoort in de tweede ronde tegen elkaar.',
      stars: ['Michael van Gerwen', 'Gian van Veen', 'Luke Littler'],
      faqStar: (n, opp, champ) => [`Tegen wie speelt ${n} in de eerste ronde van het WK darts 2027?`, `${champ ? 'Titelverdediger ' : ''}${n} speelt in de eerste ronde tegen ${opp}.`],
      faqWhen: date => ['Wanneer was de loting van het WK darts 2027?', `De loting was op ${date}. Het WK wordt gespeeld van 11 december 2026 tot en met 3 januari 2027 in Alexandra Palace in Londen.`],
      faqField: ['Hoeveel spelers doen mee aan het WK darts?', '128 spelers. Ze beginnen allemaal in de eerste ronde. De 32 geplaatste spelers kunnen elkaar op zijn vroegst in de derde ronde treffen.'],
      toSched: 'Speelschema WK darts', toBracket: 'Toernooischema', toPrize: 'Prijzengeld' },
    bracket: { url: '/nl/wk-darts-toernooischema/', crumb: 'Toernooischema WK darts',
      title: 'WK darts 2027 toernooischema tot de finale | Darts aktuell',
      desc: 'Het complete toernooischema van het WK darts 2027: alle 128 spelers, wie in welke ronde tegen wie kan spelen, met de winnaars zodra er gespeeld is.',
      h1: 'WK darts 2027 <span>toernooischema</span>', intro: 'Alle 128 spelers van de eerste ronde tot de finale op 3 januari. De winnaars schuiven automatisch door zodra er gespeeld is.',
      share: 'WK darts 2027: het toernooischema', qH: 'De vier kwarten', q: n => `Kwart ${n}`,
      note: 'Veeg of scroll om alle rondes te zien. Tik op een wedstrijd uit de eerste ronde voor de pagina met tijd, tv en voorbeschouwing.',
      best: n => `Best of ${n} sets`, winner: n => `Winnaar wedstrijd ${n}`, open: 'nog open' },
    prize: { url: '/nl/wk-darts-prijzengeld/', crumb: 'Prijzengeld WK darts',
      title: 'WK darts prijzengeld 2027: 1 miljoen pond | Darts aktuell',
      desc: 'Het prijzengeld van het WK darts 2027 per ronde: 1 miljoen pond voor de winnaar, 5 miljoen in totaal, in ponden en omgerekend naar euro.',
      h1: 'Prijzengeld <span>WK darts 2027</span>', intro: '1 miljoen pond voor de wereldkampioen en 5 miljoen in totaal. Dit levert elke ronde in Ally Pally op.',
      share: 'WK darts 2027: het prijzengeld', th: ['Fase', 'Spelers', 'Prijzengeld per speler', 'ca. in euro'], euro: true,
      rows: ['Wereldkampioen', 'Verliezend finalist', 'Halve finale', 'Kwartfinale', 'Achtste finale', 'Derde ronde', 'Tweede ronde', 'Eerste ronde'],
      note: 'Euro-bedragen grof omgerekend (1 £ ≈ 1,17 €). Bedragen zoals bij het WK 2026; de PDC heeft voor 2027 geen wijziging aangekondigd.',
      rankH: 'Waarom het WK zo zwaar telt voor de ranglijst', rankP: oom => `De <a href="${oom}">PDC-wereldranglijst</a> telt het prijzengeld van de laatste twee jaar op. Daarom verandert het WK de ranglijst meer dan elk ander toernooi.`,
      faq: [['Hoeveel prijzengeld krijgt de wereldkampioen darts?', 'De wereldkampioen krijgt 1 miljoen pond, de hoogste prijs in het darts. Voor het WK 2026 is de hoofdprijs verdubbeld: daarvoor was die 500.000 pond.'],
        ['Hoe hoog is het totale prijzengeld van het WK darts?', 'In totaal wordt 5 miljoen pond uitgekeerd. Wie in de eerste ronde verliest, krijgt al 15.000 pond.'],
        ['Is er een bonus voor een negendarter?', 'Bij het WK 2026 was er een bonus van 60.000 pond voor een negendarter. Of dat in 2027 zo blijft, bevestigt de PDC voor het begin van het toernooi.']] }
  },
  ...langExt('wm')
};

export function wmIntl(c) {
  const { DRAW, data, oom, esc, slugify, write, crumbs, pages, PAGERS, PATHS, PL_BASE, SITE } = c;
  if (!DRAW) return;
  const T = DRAW.ties;
  const BEST = [5, 5, 7, 7, 9, 11, 13];
  const PRIZE = [15000, 25000, 35000, 60000, 100000, 200000, 400000, 1000000];
  const oomOf = n => oom.find(r => r.player === n) || null;
  const rk = n => { const r = oomOf(n); return r ? r.rank : null; };
  const slugT = t => `${slugify(t.p1)}-vs-${slugify(t.p2)}`;
  const mOf = (a, b) => data.matches.find(m => (m.player1 === a && m.player2 === b) || (m.player1 === b && m.player2 === a)) || null;
  const winOf = (a, b) => { const m = mOf(a, b); if (!m || m.sets1 == null || m.sets2 == null || m.sets1 === m.sets2) return null; return m.sets1 > m.sets2 ? m.player1 : m.player2; };
  const slots = [T.map(t => [t.p1, t.p2])];
  for (let r = 1; r < 7; r++) {
    const prev = slots[r - 1], cur = [];
    for (let i = 0; i < prev.length; i += 2) { const w = j => { const p = prev[j]; return p && p[0] && p[1] ? winOf(p[0], p[1]) : null; }; cur.push([w(i), w(i + 1)]); }
    slots.push(cur);
  }
  const seedIn = (from, to) => T.slice(from, to).filter(t => t.seed).sort((a, b) => a.seed - b.seed)[0] || null;
  const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const faqHtml = faq => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

  for (const C of INTL) {
    const PG = PAGERS[C]; if (!PG) continue;
    const x = X[C], MAP = PATHS[C], home = PG.home, loc = PG.L.locale, tz = PG.L.tz;
    const base = WM_MATCH_BASE[C], matchUrl = t => `${base}${slugT(t)}/`;
    const sched = MAP['/darts-wm-spielplan/'], oomUrl = MAP['/pdc-weltrangliste/'];
    const out = (url, html) => write(url.slice(1) + 'index.html', html);
    const plA = n => `<a href="${PL_BASE[C]}${slugify(n)}/">${esc(n)}</a>`;
    const gbp = n => '£' + n.toLocaleString(loc);
    const money = k => '£' + Math.round(Number(k) * 1000).toLocaleString(loc);
    const fmtD = iso => new Date(iso).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz });
    const fmtT = iso => new Date(iso).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', timeZone: tz });
    const whenOf = m => x.when(fmtD(m.starts_at), fmtT(m.starts_at), x.sess[(+fmtT(m.starts_at).slice(0, 2)) < 17 ? 0 : 1]);
    const drawn = new Date(DRAW.drawn + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz });
    const links = `<p><a class="btn-y" href="${sched}">${x.draw.toSched}</a> <a class="btn-y" href="${x.draw.url}">${x.draw.crumb}</a> <a class="btn-y" href="${x.bracket.url}">${x.draw.toBracket}</a> <a class="btn-y" href="${x.prize.url}">${x.draw.toPrize}</a></p>`;

    /* ---------- Spielseiten ---------- */
    for (const [i, t] of T.entries()) {
      const url = matchUrl(t), de = `${WM_MATCH_BASE.de}${slugT(t)}/`, m = mOf(t.p1, t.p2), r1 = oomOf(t.p1), r2 = oomOf(t.p2);
      const done = m && m.sets1 != null && m.sets2 != null;
      const s1 = done ? (m.player1 === t.p1 ? m.sets1 : m.sets2) : null, s2 = done ? (m.player1 === t.p1 ? m.sets2 : m.sets1) : null;
      const when = m ? whenOf(m) : null;
      const nb = T[i % 2 ? i - 1 : i + 1];
      const block = Math.floor(i / 4) * 4, rivalSeed = seedIn(i < block + 2 ? block + 2 : block, i < block + 2 ? block + 4 : block + 2);
      const fav = r1 && r2 ? (r1.rank < r2.rank ? t.p1 : t.p2) : r1 ? t.p1 : r2 ? t.p2 : null;
      const und = fav === t.p1 ? t.p2 : t.p1;
      const diff = r1 && r2 ? Math.abs(r1.rank - r2.rank) : null;
      const prev = fav ? `${t.seed && fav === t.p1 ? x.favSeed(esc(fav), t.seed, rk(fav)) : x.favRank(esc(fav), rk(fav))} ${oomOf(und) ? x.undRank(esc(und), rk(und)) + (diff > 40 ? x.gapBig : diff > 15 ? x.gapMid : x.gapSmall) : x.undQual(esc(und))}` : x.noFav;
      const RES = wmResult({ lang: C, t, nb, data, mOf, esc, plUrl: n => `${PL_BASE[C]}${slugify(n)}/`, matchUrl, tipUrl: MAP['/darts-tippspiel/'], rn: r => (PG.L.rt || {})[r] || r, sep: '-', gbp, prize: PRIZE[0] });
      const faq0 = x.faq(t.p1, t.p2, when, fav, fav ? rk(fav) : null, nb);
      const faq = RES ? [...RES.faq, faq0[2]] : faq0;
      const ld = [crumbs([['Darts aktuell', home], [x.draw.crumb, x.draw.url], [`${t.p1} ${x.v} ${t.p2}`, url]]),
        { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${t.p1} vs ${t.p2} – PDC World Darts Championship 2027, ${x.rounds[0]}`, sport: 'Darts', startDate: m ? m.starts_at : '2026-12-11', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } },
          competitor: [t.p1, t.p2].map(n => ({ '@type': 'Person', name: n })), image: SITE + '/img/og.png', organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + url },
        faqLd(faq)];
      const cmp = (lab, a, b) => `<tr><th>${lab}</th><td>${a}</td><td>${b}</td></tr>`;
      const f = x.facts;
      const body = `<section class="band"><div class="wrap mt-page">
<div class="mt-head"><div class="mt-p">${t.seed ? `<span class="seed">(${t.seed})</span>` : ''}${plA(t.p1)}</div><div class="mt-s">${done ? `${s1}-${s2}` : x.v}</div><div class="mt-p">${plA(t.p2)}</div></div>
<dl class="mt-facts"><div><dt>${f.round}</dt><dd>${f.roundV(t.n)}</dd></div><div><dt>${f.mode}</dt><dd>${f.modeV}</dd></div><div><dt>${f.date}</dt><dd>${esc(when || x.whenOpen)}</dd></div><div><dt>${f.tv}</dt><dd>${f.tvV}</dd></div><div><dt>${f.venue}</dt><dd>${f.venueV}</dd></div><div><dt>${f.prize}</dt><dd>${f.prizeV(gbp(PRIZE[0]), gbp(PRIZE[1]))}</dd></div></dl>
${RES ? RES.html : ''}<h2>${x.hPrev}</h2><p>${prev}</p>
<h2>${x.hCmp}</h2><div class="kt-scroll"><table class="mt-cmp"><thead><tr><th></th><th>${esc(t.p1)}</th><th>${esc(t.p2)}</th></tr></thead><tbody>
${cmp(x.cmp.seed, t.seed ? t.seed : '–', '–')}${cmp(x.cmp.oom, r1 ? x.cmp.oomV(r1.rank) : x.cmp.oomNone, r2 ? x.cmp.oomV(r2.rank) : x.cmp.oomNone)}${cmp(x.cmp.prize, r1 ? money(r1.prize_k) : '–', r2 ? money(r2.prize_k) : '–')}</tbody></table></div>
<h2>${x.hPath}</h2><p>${x.path(`<a href="${matchUrl(nb)}">${esc(nb.p1)} ${x.v} ${esc(nb.p2)}</a>`)}${rivalSeed ? x.path3(plA(rivalSeed.p1), rivalSeed.seed) : ''}${x.pathEnd(x.bracket.url)}</p>
<h2>${x.hFaq}</h2>${faqHtml(faq)}
<p class="mt-nav">${i > 0 ? `<a class="btn-y" href="${matchUrl(T[i - 1])}">${x.navPrev(i)}</a>` : ''} <a class="btn-y" href="${x.draw.url}">${x.navAll}</a> ${i < T.length - 1 ? `<a class="btn-y" href="${matchUrl(T[i + 1])}">${x.navNext(i + 2)}</a>` : ''}</p>
${PG.promo}</div></section>`;
      out(url, PG.page({ title: RES ? RES.title : x.mTitle(t.p1, t.p2), desc: RES ? RES.desc : x.mDesc(t.p1, t.p2), url, de, ld },
        PG.intro(`${esc(t.p1)} <span>${x.v === 'v' ? 'v' : 'vs'}</span> ${esc(t.p2)}`, RES ? esc(x.mIntroDone(RES.winner, RES.loser, RES.score, when)) : esc(x.mIntro(when)), PG.crumbs([[PG.T.home, home], [x.draw.crumb, x.draw.url], [`${t.p1} ${x.v} ${t.p2}`, url]]), [url, x.mShare(t.p1, t.p2)]) + body, ['app']));
      pages.push({ url, pri: '0.7', freq: 'daily' });
    }

    /* ---------- Auslosung ---------- */
    {
      const d = x.draw;
      const tie = t => `<li><span class="dn">${t.n}</span>${t.seed ? `<span class="seed">(${t.seed})</span> ` : ''}${plA(t.p1)} <i>${x.v}</i> ${plA(t.p2)} <a class="dv" href="${matchUrl(t)}">${d.preview}</a></li>`;
      const top = T.filter(t => t.seed && t.seed <= 8).sort((a, b) => a.seed - b.seed);
      const secs = Array.from({ length: 16 }, (_, i) => T.slice(i * 4, i * 4 + 4));
      const faq = [...d.stars.map(n => { const t = T.find(t => t.p1 === n || t.p2 === n); return t ? d.faqStar(n, t.p1 === n ? t.p2 : t.p1, n === 'Luke Littler') : null; }).filter(Boolean), d.faqWhen(drawn), d.faqField];
      const body = `<section class="band"><div class="wrap draw"><h2>${d.h2}</h2>
<p>${d.lead(drawn, sched)}</p>
<div class="draw-ger"><h3>${d.topH}</h3><ul class="draw-list">${top.map(tie).join('')}</ul></div>
<div class="draw-grid">${secs.map((s, i) => `<div class="draw-sec"><h3>${d.sec(Math.floor(i / 4) + 1, i + 1)}</h3><ul class="draw-list">${s.map(tie).join('')}</ul></div>`).join('')}</div>
<p class="note">${d.note}</p>
<h2>${x.hFaq}</h2>${faqHtml(faq)}</div></section><section class="band"><div class="wrap">${PG.promo}${links}</div></section>`;
      out(d.url, PG.page({ title: d.title, desc: d.desc, url: d.url, de: '/darts-wm-auslosung/', ld: [crumbs([['Darts aktuell', home], [d.crumb, d.url]]), faqLd(faq)] },
        PG.intro(d.h1, d.intro, PG.crumbs([[PG.T.home, home], [d.crumb, d.url]]), [d.url, d.share]) + body, ['app']));
      pages.push({ url: d.url, pri: '0.9', freq: 'daily' });
    }

    /* ---------- Turnierbaum ---------- */
    {
      const b = x.bracket;
      const slotHtml = (p, r, i, k) => {
        if (r === 0) { const t = T[i]; return `<a class="tb-p" href="${matchUrl(t)}">${t.seed && k === 0 ? `<span class="seed">${t.seed}</span>` : ''}${esc([t.p1, t.p2][k])}</a>`; }
        return p ? `<span class="tb-p">${esc(p)}</span>` : `<span class="tb-p tb-open">${r === 1 ? b.winner(2 * i + k + 1) : b.open}</span>`;
      };
      const cols = slots.map((rnd, r) => `<div class="tb-col"><h3>${x.rounds[r]}<small>${b.best(BEST[r])}</small></h3><div class="tb-b">${rnd.map((pr, i) => `<div class="tb-m">${slotHtml(pr[0], r, i, 0)}${slotHtml(pr[1], r, i, 1)}</div>`).join('')}</div></div>`).join('');
      const qSeeds = [0, 1, 2, 3].map(q => T.slice(q * 16, q * 16 + 16).filter(t => t.seed).sort((a, b) => a.seed - b.seed).slice(0, 4));
      const BP = bracketPages({ lang: C, base: b.url, T, slots, mOf, winOf, BEST, rounds: x.rounds, esc, slugify, plBase: PL_BASE[C], matchUrl, write, pages, page: PG.page, intro: PG.intro, crumbNav: PG.crumbs, crumbsLd: crumbs, home, homeLabel: PG.T.home, baseCrumb: b.crumb, promo: PG.promo, ger: null, locale: loc, tz });
      out(b.url, PG.page({ title: b.title, desc: b.desc, url: b.url, de: '/darts-wm-turnierbaum/', ld: [crumbs([['Darts aktuell', home], [b.crumb, b.url]])] },
        PG.intro(b.h1, b.intro, PG.crumbs([[PG.T.home, home], [b.crumb, b.url]]), [b.url, b.share])
        + `<section class="band"><div class="wrap">${BP}${PG.promo}${links}</div></section>`, ['app']));
      pages.push({ url: b.url, pri: '0.9', freq: 'hourly' });
    }

    /* ---------- Preisgeld ---------- */
    {
      const p = x.prize, n = [1, 1, 2, 4, 8, 16, 32, 64], v = [...PRIZE].reverse();
      const eur = a => '€' + (Math.round(a * 1.17 / 1000) * 1000).toLocaleString(loc);
      out(p.url, PG.page({ title: p.title, desc: p.desc, url: p.url, de: '/darts-wm-preisgeld/', ld: [crumbs([['Darts aktuell', home], [p.crumb, p.url]]), faqLd(p.faq)] },
        PG.intro(p.h1, p.intro, PG.crumbs([[PG.T.home, home], [p.crumb, p.url]]), [p.url, p.share])
        + `<section class="band"><div class="wrap"><div class="kt-scroll"><table class="stack"><thead><tr><th>${p.th[0]}</th>${p.th.slice(1).map(h => `<th class="r">${h}</th>`).join('')}</tr></thead><tbody>${p.rows.map((l, i) => `<tr><td data-l="${p.th[0]}">${l}</td><td class="r" data-l="${p.th[1]}">${n[i]}</td><td class="r" data-l="${p.th[2]}"><b>${gbp(v[i])}</b></td>${p.euro ? `<td class="r" data-l="${p.th[3] || ''}">${eur(v[i])}</td>` : ''}</tr>`).join('')}</tbody></table></div>
<p class="note">${p.note}</p>
<h2>${p.rankH}</h2><p>${p.rankP(oomUrl)}</p>
<h2>${x.hFaq}</h2>${faqHtml(p.faq)}
${PG.promo}${links}</div></section>`, ['app']));
      pages.push({ url: p.url, pri: '0.8', freq: 'weekly' });
    }
  }
}
