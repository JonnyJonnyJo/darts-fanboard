// Tippspiel-Seiten (DE/EN/NL): Live-Zahlen, Top 10, nächste Spiele mit Tippschluss, letzte Ergebnisse,
// Tipprunden-Block und FAQ zum aktuellen Turnierstand. Alles wird beim Bauen berechnet; der Build läuft
// alle 30 Minuten (.github/workflows/veroeffentlichen.yml), dadurch bleiben die Seiten von selbst aktuell.
// Datenquellen (nur lesend, alles öffentlich mit dem anon-Key):
//   profiles      → Zahl der registrierten Mitspieler (count)
//   rpc/leaderboard → Rangliste mit Punkten nach den Regeln der App (4/3/2/0 + Bonusfragen), Tipps je Spieler
//   matches       → nächste Spiele, Tippschluss (lock_at), Ergebnisse

export async function loadTippLive({ URL_, KEY }) {
  const h = { apikey: KEY, Authorization: `Bearer ${KEY}` };
  const r1 = await fetch(`${URL_}/rest/v1/profiles?select=id`, { method: 'HEAD', headers: { ...h, Prefer: 'count=exact', Range: '0-0' } });
  const m = (r1.headers.get('content-range') || '').match(/\/(\d+)$/);
  const players = m ? +m[1] : null;
  let board = [];
  const r2 = await fetch(`${URL_}/rest/v1/rpc/leaderboard`, { method: 'POST', headers: { ...h, 'Content-Type': 'application/json' }, body: '{}' });
  if (r2.ok) board = await r2.json();
  if (!Array.isArray(board)) board = [];
  return {
    players,
    active: board.filter(r => r.tips > 0).length,
    tips: board.length ? board.reduce((a, r) => a + (r.tips || 0), 0) : null,
    top: board.filter(r => r.points > 0).sort((a, b) => a.rank - b.rank).slice(0, 10),
    at: new Date()
  };
}

import { langExt } from './i18n.mjs';
export const TX = {
  de: {
    locale: 'de-DE', tz: 'Europe/Berlin', uhr: ' Uhr', asOf: 'Stand',
    players: 'Mitspieler registriert', tips: 'Tipps abgegeben', active: 'haben schon getippt',
    roundProg: (r, d, n) => `${r}: ${d} von ${n} Spielen gespielt`,
    lbH: 'Live-Tabelle: die Top 10 im Darts Tippspiel', lbTh: ['Platz', 'Spieler', 'Punkte', 'Exakt'],
    lbNote: (st) => `${st}. Gesamtwertung aller Mitspieler, berechnet nach den Punkteregeln unten. Die Namen haben die Mitspieler selbst gewählt.`,
    lbAll: 'Komplette Tabelle', lbEmpty: 'Noch keine Punkte vergeben – die Tabelle füllt sich mit dem ersten Ergebnis.',
    nextH: 'Die nächsten WM-Spiele zum Tippen', lockH: 'Tippschluss', nextBtn: 'Jetzt tippen', sched: 'Kompletter Spielplan',
    resH: 'Die letzten Ergebnisse', resBtn: 'Alle Ergebnisse im Spielplan',
    grpH: 'Eigene Tipprunde gründen: mit Freunden, Kollegen oder dem Dartclub',
    grpP: 'Deine private Liga mit eigener Tabelle. Kostenlos, ohne Einsatz, in einer Minute erstellt. Getippt wird nur einmal: deine Tipps zählen in allen deinen Tipprunden.',
    grpSteps: [['Namen geben', 'Zum Beispiel „Dartclub Bullseye“ oder „Büro 3. Stock“.'], ['Link teilen', 'Per WhatsApp, Mail oder im Gruppenchat. Wer dem Link folgt, ist dabei.'], ['Gegeneinander tippen', 'Eure eigene Tabelle und die Tipps der anderen nach dem Anwurf.']],
    grpBtn: 'Tipprunde gründen', grpPick: 'Passt für jede Runde: Freundeskreis, Kollegen, Verein, Familie, Stammtisch.',
    introLive: (r, d, n, lock) => `Die WM läuft: ${r}, ${d} von ${n} Spielen gespielt.${lock ? ` Nächster Tippschluss: ${lock}.` : ''}`,
    introPre: lock => `Die WM beginnt am 11. Dezember 2026.${lock ? ` Erster Tippschluss: ${lock}.` : ''}`,
    introPost: 'Die WM 2027 ist vorbei. Die Tabelle bleibt stehen, weiter geht es mit den nächsten PDC-Turnieren.',
    fJoinQ: 'Kann ich beim WM-Tippspiel jetzt noch einsteigen?',
    fJoinA: (r, open, lock) => `Ja. Gerade läuft die ${r}, ${open} ${open === 1 ? 'Spiel ist' : 'Spiele sind'} darin noch offen${lock ? `, der nächste Tippschluss ist ${lock}` : ''}. Bis zum Finale am 3. Januar 2027 kommen alle weiteren Runden dazu. Punkte aus Spielen, die schon begonnen haben, kannst du nicht nachholen, aber die späten Runden zählen genauso.`,
    fJoinPost: 'Die WM 2027 ist beendet. Du kannst dich trotzdem anmelden und die nächsten PDC-Turniere tippen.',
    fLeadQ: 'Wer führt im Darts Tippspiel?',
    fLeadA: (st, top) => `Vorn liegen ${top.map(r => `${r.display_name} (${r.points} Punkte)`).join(', ')}. ${st}.`,
    fCountQ: 'Wie viele spielen beim Darts Tippspiel mit?',
    fCountA: (st, p, a, t) => `${p} registrierte Mitspieler, ${a} davon haben schon getippt, zusammen ${t} Tipps. ${st}.`,
    fLockQ: 'Wann ist der nächste Tippschluss?',
    fLockA: (lock, n) => `Der nächste Tippschluss ist ${lock}. Dann beginnt die Session mit ${n === 1 ? 'dem nächsten Spiel' : `den nächsten ${n} Spielen`}. Bis dahin kannst du deine Tipps ändern.`
  },
  en: {
    locale: 'en-GB', tz: 'Europe/London', uhr: ' UK time', asOf: 'As of',
    players: 'registered players', tips: 'predictions made', active: 'have already predicted',
    roundProg: (r, d, n) => `${r}: ${d} of ${n} matches played`,
    lbH: 'Live leaderboard: the predictor top 10', lbTh: ['Rank', 'Player', 'Points', 'Exact'],
    lbNote: (st) => `${st}. Overall table of all players, scored with the rules below. Players chose their own names.`,
    lbAll: 'Full leaderboard', lbEmpty: 'No points yet – the table fills up with the first result.',
    nextH: 'Next World Championship matches to predict', lockH: 'Picks close', nextBtn: 'Predict now', sched: 'Full schedule',
    resH: 'Latest results', resBtn: 'All results on the schedule',
    grpH: 'Start your own league: friends, colleagues or your darts club',
    grpP: 'Your private league with its own table. Free, no stakes, set up in a minute. You only predict once: your picks count in every league you are in.',
    grpSteps: [['Name it', 'For example “The Oche Arms” or “Accounts team”.'], ['Share the link', 'On WhatsApp, by email or in your group chat. Anyone who follows the link is in.'], ['Play each other', 'Your own table, and everyone’s picks once a match has started.']],
    grpBtn: 'Start a league', grpPick: 'Works for any group: mates, office, club, family, pub team.',
    introLive: (r, d, n, lock) => `The World Championship is on: ${r}, ${d} of ${n} matches played.${lock ? ` Next picks close ${lock}.` : ''}`,
    introPre: lock => `The World Championship starts on 11 December 2026.${lock ? ` First picks close ${lock}.` : ''}`,
    introPost: 'The 2027 World Championship is over. The table stays up, and the next PDC events follow.',
    fJoinQ: 'Can I still join the World Championship predictor?',
    fJoinA: (r, open, lock) => `Yes. ${r} is under way, with ${open} ${open === 1 ? 'match' : 'matches'} still to play${lock ? ` and the next picks closing ${lock}` : ''}. Every later round follows until the final on 3 January 2027. You can’t score on matches that have already started, but the late rounds count just the same.`,
    fJoinPost: 'The 2027 World Championship is over. You can still sign up and predict the next PDC events.',
    fLeadQ: 'Who is leading the darts predictor?',
    fLeadA: (st, top) => `At the top: ${top.map(r => `${r.display_name} (${r.points} points)`).join(', ')}. ${st}.`,
    fCountQ: 'How many people play the darts predictor?',
    fCountA: (st, p, a, t) => `${p} registered players, ${a} of them have already predicted, ${t} predictions in total. ${st}.`,
    fLockQ: 'When do the next picks close?',
    fLockA: (lock, n) => `The next picks close ${lock}, when the session with ${n === 1 ? 'the next match' : `the next ${n} matches`} starts. You can change your picks until then.`
  },
  nl: {
    locale: 'nl-NL', tz: 'Europe/Amsterdam', uhr: ' uur', asOf: 'Stand',
    players: 'deelnemers aangemeld', tips: 'voorspellingen gedaan', active: 'hebben al voorspeld',
    roundProg: (r, d, n) => `${r}: ${d} van ${n} wedstrijden gespeeld`,
    lbH: 'Live stand: de top 10 van de WK darts poule', lbTh: ['Plaats', 'Speler', 'Punten', 'Exact'],
    lbNote: (st) => `${st}. Totaalstand van alle deelnemers, berekend met de puntentelling hieronder. De namen hebben de deelnemers zelf gekozen.`,
    lbAll: 'Volledige stand', lbEmpty: 'Nog geen punten – de stand vult zich met de eerste uitslag.',
    nextH: 'De volgende WK-wedstrijden om te voorspellen', lockH: 'Voorspellen tot', nextBtn: 'Nu voorspellen', sched: 'Volledig speelschema',
    resH: 'De laatste uitslagen', resBtn: 'Alle uitslagen in het speelschema',
    grpH: 'Start je eigen poule: met vrienden, collega’s of je dartclub',
    grpP: 'Je eigen poule met een eigen stand. Gratis, zonder inzet, in een minuut gemaakt. Je voorspelt maar één keer: je voorspellingen tellen in al je poules.',
    grpSteps: [['Naam kiezen', 'Bijvoorbeeld „Dartclub De Roos” of „Kantoor 2e verdieping”.'], ['Link delen', 'Via WhatsApp, mail of de groepsapp. Wie de link volgt, doet mee.'], ['Tegen elkaar spelen', 'Jullie eigen stand en de voorspellingen van de anderen na de start.']],
    grpBtn: 'Poule starten', grpPick: 'Past bij elke groep: vrienden, collega’s, vereniging, familie, café.',
    introLive: (r, d, n, lock) => `Het WK is bezig: ${r.toLowerCase()}, ${d} van ${n} wedstrijden gespeeld.${lock ? ` Volgende deadline: ${lock}.` : ''}`,
    introPre: lock => `Het WK begint op 11 december 2026.${lock ? ` Eerste deadline: ${lock}.` : ''}`,
    introPost: 'Het WK 2027 is voorbij. De stand blijft staan, daarna volgen de volgende PDC-toernooien.',
    fJoinQ: 'Kan ik nu nog meedoen met de WK darts poule?',
    fJoinA: (r, open, lock) => `Ja. De ${r.toLowerCase()} is bezig, ${open} ${open === 1 ? 'wedstrijd staat' : 'wedstrijden staan'} nog open${lock ? `, de volgende deadline is ${lock}` : ''}. Tot de finale op 3 januari 2027 komen alle volgende rondes erbij. Punten voor wedstrijden die al begonnen zijn kun je niet meer halen, maar de late rondes tellen net zo goed mee.`,
    fJoinPost: 'Het WK 2027 is afgelopen. Je kunt je nog steeds aanmelden en de volgende PDC-toernooien voorspellen.',
    fLeadQ: 'Wie staat bovenaan in de WK darts poule?',
    fLeadA: (st, top) => `Bovenaan staan ${top.map(r => `${r.display_name} (${r.points} punten)`).join(', ')}. ${st}.`,
    fCountQ: 'Hoeveel mensen doen mee met de WK darts poule?',
    fCountA: (st, p, a, t) => `${p} aangemelde deelnemers, ${a} daarvan hebben al voorspeld, samen ${t} voorspellingen. ${st}.`,
    fLockQ: 'Wanneer is de volgende deadline?',
    fLockA: (lock, n) => `De volgende deadline is ${lock}. Dan begint de sessie met ${n === 1 ? 'de volgende wedstrijd' : `de volgende ${n} wedstrijden`}. Tot dan kun je je voorspellingen aanpassen.`
  },
  ...langExt('tippLive')
};

// c: { live, matches, mCards, esc, lang, rt, now, waInvite, tableUrl, schedUrl }
export function tippLiveBlocks(c) {
  const X = TX[c.lang], { esc, live } = c, rt = c.rt || {}, now = c.now || new Date();
  const R = r => rt[r] || r;
  const num = n => Number(n).toLocaleString(X.locale);
  const lk = m => m.lock_at || m.starts_at;
  const fmtDT = d => new Date(d).toLocaleDateString(X.locale, { weekday: 'short', day: 'numeric', month: c.lang === 'de' ? 'numeric' : 'short', timeZone: X.tz }) + ', ' + new Date(d).toLocaleTimeString(X.locale, { hour: '2-digit', minute: '2-digit', timeZone: X.tz }) + X.uhr;
  const stamp = d => new Date(d).toLocaleDateString(X.locale, { day: 'numeric', month: c.lang === 'de' ? '2-digit' : 'long', year: 'numeric', timeZone: X.tz }) + ', ' + new Date(d).toLocaleTimeString(X.locale, { hour: '2-digit', minute: '2-digit', timeZone: X.tz }) + X.uhr;
  const st = live ? `${X.asOf}: ${stamp(live.at)}` : '';
  const ms = (c.matches || []).filter(m => m.starts_at && m.player1 && m.player2 && (!m.tournament_id || m.tournament_id === c.wmId || !c.wmId));
  const done = ms.filter(m => m.sets1 != null && m.sets2 != null);
  const open = ms.filter(m => m.sets1 == null && new Date(lk(m)) > now).sort((a, b) => lk(a).localeCompare(lk(b)) || a.starts_at.localeCompare(b.starts_at));
  const unfinished = ms.filter(m => m.sets1 == null).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  // aktuelle Runde: Runde des frühesten noch nicht beendeten Spiels, sonst die zuletzt gespielte
  const curRound = unfinished.length ? unfinished[0].round : done.length ? done.sort((a, b) => b.starts_at.localeCompare(a.starts_at))[0].round : null;
  const inRound = curRound ? ms.filter(m => m.round === curRound) : [];
  const doneIn = inRound.filter(m => m.sets1 != null).length, openIn = inRound.length - doneIn;
  const stage = !ms.length ? 'none' : !done.length && open.length ? 'pre' : unfinished.length || open.length ? 'live' : 'post';
  const nextLock = open.length ? fmtDT(lk(open[0])) : '';
  const nextN = open.length ? open.filter(m => lk(m) === lk(open[0])).length : 0;

  // Hero: Zahlen + Stand
  const chip = (n, l) => `<li><b>${n}</b><span>${l}</span></li>`;
  const stats = live && live.players != null ? `<ul class="tp-stats" aria-label="${esc(st)}">${chip(num(live.players), X.players)}${live.tips ? chip(num(live.tips), X.tips) : ''}${stage === 'live' && curRound ? chip(`${doneIn}/${inRound.length}`, esc(R(curRound))) : ''}</ul><p class="tp-stand">${esc(st)}</p>` : '';
  const introAdd = stage === 'live' && curRound ? X.introLive(R(curRound), doneIn, inRound.length, nextLock) : stage === 'pre' ? X.introPre(nextLock) : stage === 'post' ? X.introPost : '';

  // Top 10
  const top = live ? live.top : [];
  const lb = live ? `<div class="tp-live-col"><h2>${X.lbH}</h2>${top.length ? `<div class="oom-wrap"><table class="oom tp-top"><thead><tr><th>${X.lbTh[0]}</th><th>${X.lbTh[1]}</th><th class="r">${X.lbTh[2]}</th><th class="r">${X.lbTh[3]}</th></tr></thead><tbody>${top.map(r => `<tr><td class="oom-rk"><b${r.rank <= 3 ? ` class="rk${r.rank}"` : ''}>${r.rank}</b></td><td class="tp-nm">${esc(r.display_name)}</td><td class="r"><b>${r.points}</b></td><td class="r">${r.exact_hits}</td></tr>`).join('')}</tbody></table></div>` : `<p>${X.lbEmpty}</p>`}<p class="note">${esc(X.lbNote(st))}</p><p><a class="btn-y" href="${c.tableUrl}">${X.lbAll}</a></p></div>` : '';

  // Nächste Spiele (3–5) nach Tippschluss gruppiert
  const nx = open.slice(0, 5);
  const locks = [...new Set(nx.map(lk))];
  const next = nx.length ? `<div class="tp-live-col"><h2>${X.nextH}</h2>${locks.map(l => `<p class="lt-sess">${X.lockH} <time datetime="${esc(l)}">${fmtDT(l)}</time></p>${c.mCards(nx.filter(m => lk(m) === l), { lang: c.lang, tz: X.tz, locale: X.locale, rt, showDay: true })}`).join('')}<p><a class="btn-r" href="#tipp">${X.nextBtn}</a> <a class="btn-y" href="${c.schedUrl}">${X.sched}</a></p></div>` : '';
  const last = done.sort((a, b) => b.starts_at.localeCompare(a.starts_at)).slice(0, 5);
  const res = last.length ? `<div class="tp-live-col"><h2>${X.resH}</h2>${c.mCards(last, { lang: c.lang, tz: X.tz, locale: X.locale, rt, showDay: true })}<p><a class="btn-y" href="${c.schedUrl}">${X.resBtn}</a></p></div>` : '';

  const grp = `<div class="tp-grp"><h2>${X.grpH}</h2><p>${X.grpP}</p><ol class="steps3">${X.grpSteps.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('')}</ol><div class="tp-grp-cta"><a class="btn-r big" href="#gruenden">${X.grpBtn}</a>${c.waInvite || ''}</div><p class="note">${X.grpPick}</p></div>`;

  const body = `<section class="band tp-live" id="live-stand"><div class="wrap"><div class="tp-live-grid">${lb}${next}</div>${res ? `<div class="tp-live-grid">${res}</div>` : ''}${grp}</div></section>`;

  // FAQ zum Turnierstand
  const faq = [];
  if (stage === 'live' && curRound) faq.push([X.fJoinQ, X.fJoinA(R(curRound), openIn, nextLock)]);
  else if (stage === 'post') faq.push([X.fJoinQ, X.fJoinPost]);
  if (top.length >= 3) faq.push([X.fLeadQ, X.fLeadA(st, top.slice(0, 3))]);
  if (live && live.players != null && live.tips) faq.push([X.fCountQ, X.fCountA(st, num(live.players), num(live.active), num(live.tips))]);
  if (nextLock) faq.push([X.fLockQ, X.fLockA(nextLock, nextN)]);
  return { stats, introAdd, body, faq, dateModified: (live ? live.at : now).toISOString(), stage };
}
