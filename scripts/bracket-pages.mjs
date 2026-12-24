// Turnierbaum aufgeteilt: Übersicht mit Erklärung der vier Viertel + je eine Seite pro Viertel + Halbfinale/Finale (12.12.2026)
import fs from 'node:fs';
import path from 'node:path';
import { flagSvg } from './v2.mjs';
import { langExt } from './i18n.mjs';

const CTRY = JSON.parse(fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data', 'countries.json'), 'utf8'));

export const BP_LABELS = {
  de: {
    sub: ['viertel-1/', 'viertel-2/', 'viertel-3/', 'viertel-4/', 'halbfinale-finale/'],
    q: n => `${n}. Viertel`, fin: 'Halbfinale & Finale', bo: n => `Best of ${n} Sätze`, nM: n => n === 1 ? '1 Spiel' : `${n} Spiele`,
    duel: n => `Duell ${n}`, winner: n => `Sieger Duell ${n}`, open: 'offen', champ: 'Weltmeister 2027', champOpen: 'wird am 3. Januar ermittelt',
    fav: 'Favorit', top: 'Gesetzt', alive: a => `${a} von 32 Spielern noch dabei`, go: q => `Zum ${q}`, goFin: 'Zu Halbfinale & Finale',
    ger: 'Deutsche', overview: 'Übersicht', match: 'Spielseite',
    expH: 'So funktionieren die vier Viertel',
    exp: (s1q, s2q, sameHalf) => `<p>Bei der Darts-WM spielen <b>128 Spieler</b> in <b>64 Duellen</b> der 1. Runde. Damit der Turnierbaum übersichtlich bleibt, ist er in <b>vier gleich große Viertel</b> mit je 32 Spielern aufgeteilt. Die Setzliste sorgt dafür, dass in jedem Viertel genau einer der vier Topfavoriten steht.</p>
<p>Innerhalb eines Viertels geht es Runde für Runde weiter: <b>32 → 16 → 8 → 4 → 2 Spieler</b>. Wer das Viertelfinale gewinnt, ist Viertelsieger und steht im <b>Halbfinale</b> im Alexandra Palace.</p>
<p>Im 1. Halbfinale treffen die Sieger aus Viertel 1 und 2 aufeinander, im 2. Halbfinale die Sieger aus Viertel 3 und 4. ${sameHalf ? '' : `Die Nummer 1 (${s1q}. Viertel) und die Nummer 2 der Setzliste (${s2q}. Viertel) stehen in verschiedenen Hälften – sie können sich also frühestens im <b>Finale am 3. Januar</b> begegnen.`}</p>`,
    qIntro: (q, o, fav) => `Alle Spiele im ${q}. Viertel von der 1. Runde bis zum Viertelfinale${fav ? ` – Favorit ist ${fav}` : ''}. Der Viertelsieger trifft im Halbfinale auf den Sieger aus dem ${o}. Viertel.`,
    finIntro: 'Die vier Viertelsieger spielen im Halbfinale um den Einzug ins Finale am 3. Januar.',
    sfNote: (a, b) => `Halbfinale: Sieger ${a}. Viertel gegen Sieger ${b}. Viertel`,
    title: q => `Darts-WM 2027 Turnierbaum: ${q} | Darts aktuell`, desc: (q, fav) => `Der Turnierbaum der Darts-WM 2027 im ${q}: alle Spiele von der 1. Runde bis zum Viertelfinale${fav ? ` mit Favorit ${fav}` : ''} – mit Ergebnissen.`,
    finTitle: 'Darts-WM 2027 Turnierbaum: Halbfinale & Finale | Darts aktuell', finDesc: 'Halbfinale und Finale der Darts-WM 2027: wer im Alexandra Palace um den Titel spielt – mit Ergebnissen, sobald gespielt ist.'
  },
  en: {
    sub: ['quarter-1/', 'quarter-2/', 'quarter-3/', 'quarter-4/', 'semi-finals-final/'],
    q: n => `Quarter ${n}`, fin: 'Semi-finals & final', bo: n => `Best of ${n} sets`, nM: n => n === 1 ? '1 match' : `${n} matches`,
    duel: n => `Match ${n}`, winner: n => `Winner match ${n}`, open: 'to be decided', champ: 'World Champion 2027', champOpen: 'decided on 3 January',
    fav: 'Favourite', top: 'Seeds', alive: a => `${a} of 32 players still in`, go: q => `Open ${q}`, goFin: 'Open semi-finals & final',
    ger: null, overview: 'Overview', match: 'Match page',
    expH: 'How the four quarters work',
    exp: (s1q, s2q, sameHalf) => `<p>The World Championship starts with <b>128 players</b> in <b>64 first-round matches</b>. To keep the bracket readable it is split into <b>four equal quarters</b> of 32 players each. The seeding puts exactly one of the top four favourites in every quarter.</p>
<p>Inside a quarter it goes round by round: <b>32 → 16 → 8 → 4 → 2 players</b>. Whoever wins the quarter-final wins the quarter and reaches the <b>semi-finals</b> at Alexandra Palace.</p>
<p>The first semi-final is the winner of quarter 1 against the winner of quarter 2, the second is quarter 3 against quarter 4. ${sameHalf ? '' : `The No. 1 seed (quarter ${s1q}) and No. 2 seed (quarter ${s2q}) are in different halves, so they can only meet in the <b>final on 3 January</b>.`}</p>`,
    qIntro: (q, o, fav) => `Every match in quarter ${q} from the first round to the quarter-final${fav ? ` – the favourite is ${fav}` : ''}. The winner meets the winner of quarter ${o} in the semi-finals.`,
    finIntro: 'The four quarter winners play the semi-finals for a place in the final on 3 January.',
    sfNote: (a, b) => `Semi-final: winner quarter ${a} v winner quarter ${b}`,
    title: q => `World Darts Championship 2027 bracket: ${q} | Darts aktuell`, desc: (q, fav) => `The 2027 World Darts Championship bracket, ${q}: every match from the first round to the quarter-final${fav ? ` with favourite ${fav}` : ''} – with results.`,
    finTitle: 'World Darts Championship 2027 bracket: semi-finals & final | Darts aktuell', finDesc: 'Semi-finals and final of the 2027 World Darts Championship at Alexandra Palace – with results as soon as they are played.'
  },
  nl: {
    sub: ['kwart-1/', 'kwart-2/', 'kwart-3/', 'kwart-4/', 'halve-finales-finale/'],
    q: n => `Kwart ${n}`, fin: 'Halve finales & finale', bo: n => `Best of ${n} sets`, nM: n => n === 1 ? '1 wedstrijd' : `${n} wedstrijden`,
    duel: n => `Wedstrijd ${n}`, winner: n => `Winnaar wedstrijd ${n}`, open: 'nog open', champ: 'Wereldkampioen 2027', champOpen: 'bekend op 3 januari',
    fav: 'Favoriet', top: 'Geplaatst', alive: a => `${a} van 32 spelers nog over`, go: q => `Naar ${q}`, goFin: 'Naar halve finales & finale',
    ger: null, overview: 'Overzicht', match: 'Wedstrijdpagina',
    expH: 'Zo werken de vier kwarten',
    exp: (s1q, s2q, sameHalf) => `<p>Het WK begint met <b>128 spelers</b> in <b>64 wedstrijden</b> in de eerste ronde. Om het schema overzichtelijk te houden is het verdeeld in <b>vier gelijke kwarten</b> van 32 spelers. Door de plaatsing staat in elk kwart precies één van de vier topfavorieten.</p>
<p>Binnen een kwart gaat het ronde na ronde verder: <b>32 → 16 → 8 → 4 → 2 spelers</b>. Wie de kwartfinale wint, wint het kwart en staat in de <b>halve finale</b> in Alexandra Palace.</p>
<p>In de eerste halve finale spelen de winnaars van kwart 1 en 2, in de tweede die van kwart 3 en 4. ${sameHalf ? '' : `De nummer 1 (kwart ${s1q}) en nummer 2 van de plaatsing (kwart ${s2q}) zitten in verschillende helften en kunnen elkaar dus pas in de <b>finale op 3 januari</b> treffen.`}</p>`,
    qIntro: (q, o, fav) => `Alle wedstrijden in kwart ${q} van de eerste ronde tot de kwartfinale${fav ? ` – favoriet is ${fav}` : ''}. De winnaar speelt in de halve finale tegen de winnaar van kwart ${o}.`,
    finIntro: 'De vier kwartwinnaars spelen de halve finales om een plek in de finale op 3 januari.',
    sfNote: (a, b) => `Halve finale: winnaar kwart ${a} tegen winnaar kwart ${b}`,
    title: q => `WK darts 2027 toernooischema: ${q} | Darts aktuell`, desc: (q, fav) => `Het toernooischema van het WK darts 2027, ${q}: alle wedstrijden van de eerste ronde tot de kwartfinale${fav ? ` met favoriet ${fav}` : ''} – met uitslagen.`,
    finTitle: 'WK darts 2027: halve finales & finale | Darts aktuell', finDesc: 'De halve finales en de finale van het WK darts 2027 in Alexandra Palace – met uitslagen zodra er gespeeld is.'
  },
  ...langExt('bp')
};

// ctx: { lang, base, T, slots, mOf, winOf, BEST, rounds, esc, slugify, plBase, matchUrl, write, pages, page(meta, body, scripts), intro(h1, text, crumbHtml, share), crumbNav(items), crumbsLd(items), home, homeLabel, baseCrumb, promo, ger(Set) }
export function bracketPages(c) {
  const L = BP_LABELS[c.lang], T = c.T, S = c.slots, esc = c.esc;
  const url = k => c.base + L.sub[k];
  const fl = n => CTRY[n] ? flagSvg(CTRY[n], c.lang, 'lt-f') : '<span class="lt-f lt-f0" aria-hidden="true"></span>';
  const seedOf = n => { const t = T.find(t => t.p1 === n && t.seed); return t ? t.seed : null; };
  const plA = n => `<a href="${c.plBase}${c.slugify(n)}/">${esc(n)}</a>`;
  const nameH = n => `${plA(n)}${seedOf(n) ? ` (${seedOf(n)})` : ''}`;
  const res = (a, b) => { const m = a && b ? c.mOf(a, b) : null; return m && m.sets1 != null && m.sets2 != null ? (m.player1 === a ? [m.sets1, m.sets2] : [m.sets2, m.sets1]) : null; };
  const qSeeds = [0, 1, 2, 3].map(q => T.slice(q * 16, q * 16 + 16).filter(t => t.seed).sort((a, b) => a.seed - b.seed));
  const qOfSeed = s => qSeeds.findIndex(l => l.some(t => t.seed === s)) + 1;
  const decided = (q) => { let n = 0; for (let r = 0; r < 5; r++) { const cnt = 16 >> r; S[r].slice(q * cnt, q * cnt + cnt).forEach(([a, b]) => { if (a && b && c.winOf(a, b)) n++; }); } return n; };

  // Karten
  const card = (pr, r, i) => {
    const [a, b] = pr, sc = res(a, b), w = a && b ? c.winOf(a, b) : null;
    const st = w ? 'done' : 'next';
    const slot = (p, k) => p
      ? `<div class="lt-pl${w === p ? ' win' : ''}">${fl(p)}<span class="lt-n">${plA(p)}${seedOf(p) && r === 0 ? ` <small class="bp-seed">${seedOf(p)}</small>` : ''}</span><b class="lt-s">${sc ? sc[k] : '–'}</b></div>`
      : `<div class="lt-pl bp-open"><span class="lt-f lt-f0" aria-hidden="true"></span><span class="lt-n">${r === 1 ? L.winner(2 * i + k + 1) : L.open}</span><b class="lt-s">–</b></div>`;
    const m = r === 0 ? c.mOf(a, b) : (a && b ? c.mOf(a, b) : null);
    const when = m && m.starts_at ? new Date(m.starts_at).toLocaleString(c.locale, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: c.tz }) : '';
    const top = r === 0 ? `<div class="lt-top bp-top"><a href="${c.matchUrl(T[i])}">${L.duel(i + 1)} ›</a>${when ? `<span>${esc(when)}</span>` : ''}</div>` : (when ? `<div class="lt-top bp-top"><span></span><span>${esc(when)}</span></div>` : '');
    return `<li class="lt-m ${st}">${top}${slot(a, 0)}${slot(b, 1)}</li>`;
  };
  const roundSec = (r, from, n) => `<section class="bp-r" id="r${r + 1}"><h2>${c.rounds[r]} <small>${L.bo(c.BEST[r])} · ${L.nM(n)}</small></h2><ol class="lt-list bp-grid">${S[r].slice(from, from + n).map((pr, j) => card(pr, r, from + j)).join('')}</ol></section>`;
  const tabs = cur => `<div class="bp-tabs" role="navigation" aria-label="${esc(c.baseCrumb)}"><a href="${c.base}">${L.overview}</a>${[0, 1, 2, 3].map(q => `<a href="${url(q)}"${cur === q ? ' class="on" aria-current="page"' : ''}>${L.q(q + 1)}</a>`).join('')}<a href="${url(4)}"${cur === 4 ? ' class="on" aria-current="page"' : ''}>${L.fin}</a></div>`;
  const roundJump = r => `<p class="bp-jump">${r.map(i => `<a href="#r${i + 1}">${c.rounds[i]}</a>`).join('')}</p>`;

  // Unterseiten Viertel
  for (let q = 0; q < 4; q++) {
    const fav = qSeeds[q][0] ? qSeeds[q][0].p1 : '';
    const o = q % 2 === 0 ? q + 2 : q;
    const u = url(q);
    const nav = q < 3 ? `<a class="btn-y" href="${url(q + 1)}">${L.q(q + 2)} →</a>` : `<a class="btn-y" href="${url(4)}">${L.fin} →</a>`;
    c.write(u.slice(1) + 'index.html', c.page({ title: L.title(L.q(q + 1)), desc: L.desc(L.q(q + 1), fav), url: u, de: BP_LABELS.de && ('/darts-wm-turnierbaum/' + BP_LABELS.de.sub[q]), ld: [c.crumbsLd([['Darts aktuell', c.home], [c.baseCrumb, c.base], [L.q(q + 1), u]])] },
      c.intro(`${esc(c.baseCrumb)}: <span>${L.q(q + 1)}</span>`, esc(L.qIntro(q + 1, o, fav)), c.crumbNav([[c.homeLabel, c.home], [c.baseCrumb, c.base], [L.q(q + 1), u]]), null)
      + `<section class="band"><div class="wrap">${tabs(q)}
<div class="bp-facts"><span><b>${L.top}:</b> ${qSeeds[q].slice(0, 8).map(t => nameH(t.p1)).join(' · ')}</span><span>${L.alive(32 - decided(q))}</span><span>${L.sfNote(q < 2 ? 1 : 3, q < 2 ? 2 : 4)}</span></div>
${roundJump([0, 1, 2, 3, 4])}
${roundSec(0, q * 16, 16)}${roundSec(1, q * 8, 8)}${roundSec(2, q * 4, 4)}${roundSec(3, q * 2, 2)}${roundSec(4, q, 1)}
<p class="lb-cta">${q > 0 ? `<a class="btn-y" href="${url(q - 1)}">← ${L.q(q)}</a>` : ''} ${nav}</p>${c.promo}</div></section>`, ['app']));
    c.pages.push({ url: u, pri: '0.7', freq: 'hourly' });
  }
  // Halbfinale & Finale
  {
    const u = url(4);
    const f = S[6][0], champ = f && f[0] && f[1] ? c.winOf(f[0], f[1]) : null;
    c.write(u.slice(1) + 'index.html', c.page({ title: L.finTitle, desc: L.finDesc, url: u, de: '/darts-wm-turnierbaum/' + BP_LABELS.de.sub[4], ld: [c.crumbsLd([['Darts aktuell', c.home], [c.baseCrumb, c.base], [L.fin, u]])] },
      c.intro(`${esc(c.baseCrumb)}: <span>${L.fin}</span>`, esc(L.finIntro), c.crumbNav([[c.homeLabel, c.home], [c.baseCrumb, c.base], [L.fin, u]]), null)
      + `<section class="band"><div class="wrap">${tabs(4)}
${roundSec(5, 0, 2)}${roundSec(6, 0, 1)}
<div class="bp-champ"><span>🏆 ${L.champ}</span><b>${champ ? nameH(champ) : L.champOpen}</b></div>
<p class="lb-cta"><a class="btn-y" href="${url(3)}">← ${L.q(4)}</a> <a class="btn-y" href="${c.base}">${L.overview}</a></p>${c.promo}</div></section>`, ['app']));
    c.pages.push({ url: u, pri: '0.7', freq: 'hourly' });
  }

  // Übersicht (wird auf der Turnierbaum-Hauptseite eingebaut)
  const s1q = qOfSeed(1), s2q = qOfSeed(2);
  const sameHalf = (s1q <= 2) === (s2q <= 2);
  const qCard = q => {
    const s = qSeeds[q], fav = s[0];
    const ger = c.ger && L.ger ? T.slice(q * 16, q * 16 + 16).flatMap(t => [t.p1, t.p2]).filter(n => c.ger.has(n)) : [];
    return `<a class="bp-q" href="${url(q)}"><span class="bp-qn">${L.q(q + 1)}</span>${fav ? `<span class="bp-fav">${fl(fav.p1)}<b>${esc(fav.p1)}</b> <small>${L.fav} · ${fav.seed}</small></span>` : ''}
<span class="bp-more">${s.slice(1, 4).map(t => `${fl(t.p1)}${esc(t.p1)} (${t.seed})`).join('<br>')}</span>
${ger.length ? `<span class="bp-ger"><b>${L.ger}:</b> ${ger.map(esc).join(', ')}</span>` : ''}
<span class="bp-alive">${L.alive(32 - decided(q))}</span><span class="bp-go">${L.go(L.q(q + 1))} →</span></a>`;
  };
  return `<h2>${L.expH}</h2>${L.exp(s1q, s2q, sameHalf)}
<div class="bp-qs">${[0, 1, 2, 3].map(qCard).join('')}<a class="bp-q bp-fin" href="${url(4)}"><span class="bp-qn">${L.fin}</span><span class="bp-more">${L.sfNote(1, 2)}<br>${L.sfNote(3, 4)}</span><span class="bp-go">${L.goFin} →</span></a></div>`;
}
