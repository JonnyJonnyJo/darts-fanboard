/* Darts aktuell – Liveticker: Spiele des Tages mit Zwischenständen, aktualisiert sich alle 30 Sekunden.
   Daten: Tabelle matches (sets1/sets2 = Endstand, live_s1/live_s2/live_l1/live_l2 = Zwischenstand). */
(() => {
  const box = document.getElementById('live');
  if (!box) return;
  const LANG = window.DARTS_LANG || 'de';
  const RT = window.DARTS_RT || {};
  const tr = s => RT[s] || s;
  const TX = {
    de: { tz: 'Europe/Berlin', loc: 'de-DE', upN: 'Als Nächstes', nowH: 'Läuft gerade', live: 'LIVE', kick: 'Anwurf', kickCa: 'Anwurf ca.', done: 'Beendet', det: 'Details', detH: 'Spielstatistik', setLog: 'Satzverlauf', stAvg: '3-Dart-Average', st180: '180er', st140: '140+', st100: '100+', stCo: 'Checkout-Quote', stHi: 'Höchstes Finish', stWait: 'Die Statistik wird nachgeladen – schau etwas später noch mal rein.', stNone: 'Für dieses Spiel gibt es keine Statistik.', next: 'Später', sets: 'Sätze', legs: 'Legs im Satz', upd: 'Aktualisiert', none: 'Heute stehen keine Spiele an. Sobald wieder gespielt wird, siehst du hier alle Spiele des Tages mit Zwischenständen und Ergebnissen – die Seite aktualisiert sich von selbst. Den nächsten Spieltag findest du im Spielplan.', noDay: 'An diesem Tag wird nicht gespielt.', err: 'Die Spielstände konnten gerade nicht geladen werden. Neuer Versuch in 30 Sekunden.', session: 'Session', uhr: ' Uhr', today: 'Heute', bo: 'Best of', sched: '/darts-wm-spielplan/', schedT: 'Zum kompletten Spielplan', tipp: '/darts-tippspiel/', tippT: 'Jetzt mittippen', rankH: 'Tippspiel live: <span>Top 10</span>', rankP: 'Pkt.', rankA: 'Ganze Tabelle', rankL: '/darts-tippspiel/tabelle/', rankE: 'Die Tabelle füllt sich, sobald die ersten Spiele beendet sind.', rankU: 'Aktualisiert sich automatisch nach jedem Ergebnis.' },
    en: { tz: 'Europe/London', loc: 'en-GB', upN: 'Up next', nowH: 'On now', live: 'LIVE', kick: 'Start', kickCa: 'Start approx.', done: 'Finished', det: 'Details', detH: 'Match stats', setLog: 'Set by set', stAvg: '3-dart average', st180: '180s', st140: '140+', st100: '100+', stCo: 'Checkout %', stHi: 'Highest checkout', stWait: 'Stats are being loaded – check back a little later.', stNone: 'No stats available for this match.', next: 'Later', sets: 'Sets', legs: 'Legs in set', upd: 'Updated', none: 'No matches today. As soon as play resumes you will see every match of the day here with live scores and results – the page updates itself. The next day of play is in the schedule.', noDay: 'No matches on this day.', err: 'The scores could not be loaded right now. Trying again in 30 seconds.', session: 'Session', uhr: '', today: 'Today', bo: 'Best of', sched: '/en/darts-world-championship-schedule/', schedT: 'Full schedule', tipp: '/en/darts-predictor/', rankL: '/en/darts-predictor/leaderboard/', tippT: 'Make your picks', rankH: 'Predictor live: <span>Top 10</span>', rankP: 'pts', rankA: 'Full table', rankE: 'The table fills up as soon as the first matches are finished.', rankU: 'Updates automatically after every result.' },
    nl: { tz: 'Europe/Amsterdam', loc: 'nl-NL', upN: 'Hierna', nowH: 'Nu bezig', live: 'LIVE', kick: 'Aanvang', kickCa: 'Aanvang ca.', done: 'Afgelopen', det: 'Details', detH: 'Wedstrijdstatistieken', setLog: 'Setverloop', stAvg: '3-dart gemiddelde', st180: '180s', st140: '140+', st100: '100+', stCo: 'Checkout %', stHi: 'Hoogste finish', stWait: 'De statistieken worden opgehaald – kijk straks nog eens.', stNone: 'Voor deze partij zijn geen statistieken.', next: 'Later', sets: 'Sets', legs: 'Legs in de set', upd: 'Bijgewerkt', none: 'Vandaag geen wedstrijden. Zodra er weer gespeeld wordt, zie je hier alle partijen van de dag met tussenstanden en uitslagen – de pagina ververst vanzelf. De volgende speeldag staat in het speelschema.', noDay: 'Op deze dag wordt niet gespeeld.', err: 'De standen konden nu niet worden geladen. Nieuwe poging over 30 seconden.', session: 'Sessie', uhr: ' uur', today: 'Vandaag', bo: 'Best of', sched: '/nl/wk-darts-speelschema/', schedT: 'Compleet speelschema', tipp: '/nl/wk-darts-poule/', rankL: '/nl/wk-darts-poule/stand/', tippT: 'Nu voorspellen', rankH: 'Poule live: <span>top 10</span>', rankP: 'ptn', rankA: 'Volledige stand', rankE: 'De stand vult zich zodra de eerste partijen voorbij zijn.', rankU: 'Ververst automatisch na elke uitslag.' } ,es:{"tz":"Europe/Madrid","loc":"es-ES","upN":"A continuación","nowH":"En juego","live":"EN DIRECTO","kick":"Inicio","kickCa":"Inicio aprox.","done":"Terminado","det":"Detalles","detH":"Estadísticas del partido","setLog":"Set a set","stAvg":"Promedio (3 dardos)","st180":"180","st140":"140+","st100":"100+","stCo":"% de checkout","stHi":"Cierre más alto","stWait":"Cargando estadísticas: vuelve a mirar en un rato.","stNone":"No hay estadísticas para este partido.","next":"Más tarde","sets":"Sets","legs":"Legs del set","upd":"Actualizado","none":"Hoy no hay partidos. En cuanto se vuelva a jugar, verás aquí todos los partidos del día con el marcador en vivo y los resultados: la página se actualiza sola. La próxima jornada está en el calendario.","noDay":"No hay partidos este día.","err":"Ahora mismo no se han podido cargar los marcadores. Lo intentamos de nuevo en 30 segundos.","session":"Sesión","uhr":" h","today":"Hoy","bo":"Al mejor de","sched":"/es/calendario-mundial-dardos/","schedT":"Calendario completo","tipp":"/es/pronosticos-dardos/","rankL":"/es/pronosticos-dardos/clasificacion/","tippT":"Haz tus pronósticos","rankH":"Pronósticos en vivo: <span>top 10</span>","rankP":"pts","rankA":"Clasificación completa","rankE":"La clasificación se llena en cuanto terminan los primeros partidos.","rankU":"Se actualiza automáticamente después de cada resultado."},fr:{"tz":"Europe/Paris","loc":"fr-FR","upN":"À suivre","nowH":"En cours","live":"EN DIRECT","kick":"Début","kickCa":"Début vers","done":"Terminé","det":"Détails","detH":"Statistiques du match","setLog":"Set par set","stAvg":"Moyenne (3 fléchettes)","st180":"180","st140":"140+","st100":"100+","stCo":"Finish %","stHi":"Meilleur finish","stWait":"Les statistiques sont en cours de chargement, revenez un peu plus tard.","stNone":"Pas de statistiques disponibles pour ce match.","next":"Plus tard","sets":"Sets","legs":"Manches dans le set ","upd":"Mis à jour ","none":"Pas de match aujourd’hui. Dès la reprise, vous verrez ici tous les matchs du jour avec le score en direct et les résultats, la page se met à jour toute seule. La prochaine journée figure au programme.","noDay":"Pas de matchs ce jour-là.","err":"Impossible de charger les scores pour le moment. Nouvel essai dans 30 secondes.","session":"Session","uhr":"","today":"Aujourd’hui","bo":"Best of","sched":"/fr/programme-championnat-du-monde-flechettes/","schedT":"Programme complet","tipp":"/fr/pronostics-flechettes/","rankL":"/fr/pronostics-flechettes/classement/","tippT":"Faire mes pronos","rankH":"Pronostics en direct : <span>top 10</span>","rankP":"pts","rankA":"Classement complet","rankE":"Le classement se remplit dès que les premiers matchs sont terminés.","rankU":"Mis à jour automatiquement après chaque résultat."}
  }[LANG] || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TX.tz });
  const timeOf = iso => new Date(iso).toLocaleTimeString(TX.loc, { hour: '2-digit', minute: '2-digit', timeZone: TX.tz });
  const dayLabel = d => new Date(d + 'T12:00:00Z').toLocaleDateString(TX.loc, { weekday: 'short', day: 'numeric', month: 'short' });
  const C = window.DARTS_CONFIG || {};
  const sb = window.DARTS_SB || (window.supabase && C.supabaseUrl ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey) : null);
  let matches = [], day = null, picked = false;
  let FL = window.DARTS_FLAGS || { P: {}, F: {}, N: {} };
  if (!window.DARTS_FLAGS) { const fs = document.createElement('script'); fs.src = '/flags.js?t=' + Date.now(); fs.onload = () => { FL = window.DARTS_FLAGS || FL; if (matches.length) render(); }; document.head.appendChild(fs); }
  const flag = n => { const c = FL.P[n], f = c && FL.F[c]; const nm = c ? ((FL.N[LANG] || {})[c] || c) : ''; return f ? `<svg class="lt-f" viewBox="0 0 30 20" role="img" aria-label="${esc(nm)}"><title>${esc(nm)}</title>${f}</svg>` : '<span class="lt-f lt-f0" aria-hidden="true"></span>'; };

  // Live-Status (12.12.2026): Auf der Bühne läuft immer nur ein Spiel. Ein Spiel gilt erst als live, wenn alle früheren Spiele des Tages beendet sind –
  // außer der Liveticker hat schon einen Zwischenstand gemeldet. Läuft das Spiel davor länger, steht beim nächsten „Als Nächstes“ statt „LIVE“.
  const started = m => Date.now() >= new Date(m.starts_at).getTime();
  const hasLive = m => (m.live_s1 || 0) + (m.live_s2 || 0) + (m.live_l1 || 0) + (m.live_l2 || 0) > 0;
  const isDone = m => m.sets1 != null && m.sets2 != null;
  // Reihenfolge innerhalb einer Session: alle Spiele haben dieselbe Startzeit, die Spielnummer (ext_key) gibt die Reihenfolge vor (21.12.2026)
  const ord = (a, b) => a.starts_at < b.starts_at ? -1 : a.starts_at > b.starts_at ? 1 : String(a.ext_key || a.id).localeCompare(String(b.ext_key || b.id), 'en', { numeric: true });
  const DUR = { 3: 25, 5: 40, 7: 55, 9: 70, 11: 85, 13: 100 }; // grobe Spieldauer in Minuten je Best of
  // Status je Spiel: nur EIN Spiel ist live (das mit Zwischenstand, sonst das erste offene, sobald die Session begonnen hat), das nächste „Als Nächstes“, der Rest „später“
  let ST = new Map(), EST = new Map();
  const computeStates = () => {
    ST = new Map(); EST = new Map();
    const byDay = {}; matches.forEach(m => (byDay[dayOf(m.starts_at)] = byDay[dayOf(m.starts_at)] || []).push(m));
    Object.values(byDay).forEach(list => {
      list.sort(ord);
      const open = list.filter(m => !isDone(m));
      let live = open.filter(hasLive);
      if (!live.length && open.length && started(open[0]) && Date.now() - new Date(open[0].starts_at).getTime() < 6 * 3600e3) live = [open[0]];
      if (live.length > 1) live = [live.sort((x, y) => String(y.live_at || '').localeCompare(String(x.live_at || '')))[0]];
      const liveM = live[0];
      list.forEach(m => ST.set(m, isDone(m) ? 'done' : m === liveM ? 'live' : 'next'));
      const after = liveM ? open.filter(m => m !== liveM && ord(m, liveM) > 0) : open;
      if (liveM && after[0]) ST.set(after[0], 'up');
      // geplante Anwurfzeit: Session-Beginn + vorherige Spiele der Session, nie früher als „jetzt + noch offene Spiele davor“
      const sess = {}; list.forEach(m => (sess[m.starts_at] = sess[m.starts_at] || []).push(m));
      Object.values(sess).forEach(sl => sl.forEach((m, i) => {
        if (isDone(m) || m === liveM) return;
        const d = (DUR[m.best_of] || 40) * 60e3;
        let t = new Date(m.starts_at).getTime() + i * d;
        const ahead = sl.filter(o => o !== m && !isDone(o) && ord(o, m) < 0).length;
        if (ahead && started(sl[0])) t = Math.max(t, Date.now() + (ahead - (liveM ? 0.5 : 0)) * d);
        EST.set(m, { t: Math.ceil(t / 300e3) * 300e3, exact: i === 0 && !ahead });
      }));
    });
  };
  const state = m => ST.get(m) || (isDone(m) ? 'done' : 'next');
  // Spiel-Details zum Aufklappen (21.12.2026): Satzverlauf (selbst mitgeschrieben) + Statistik von Bzzoiro nach Spielende
  const openD = new Set();
  const num = (v, d = 0) => v == null ? '–' : Number(v).toLocaleString(TX.loc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const details = m => {
    const lg = Array.isArray(m.set_log) ? m.set_log : [];
    const sets = lg.length > 1 ? `<p class="lt-dh">${TX.setLog}</p><p class="lt-sets">${lg.map(x => `<span>${x.s1}:${x.s2}</span>`).join('<i>›</i>')}</p>` : '';
    const S = m.stats, p1 = S && S.p1, p2 = S && S.p2;
    let tab;
    if (p1 && p2) {
      const rows = [[TX.stAvg, 'average', 2], [TX.st180, '180s', 0], [TX.st140, '140_plus', 0], [TX.st100, '100_plus', 0], [TX.stCo, 'checkout_pct', 1, ' %'], [TX.stHi, 'highest_checkout', 0]];
      tab = `<table class="lt-st"><thead><tr><th>${esc(m.player1)}</th><th></th><th>${esc(m.player2)}</th></tr></thead><tbody>${rows.map(([l, k, d, u]) => { const a = p1[k], b = p2[k], wa = a != null && b != null && +a > +b, wb = a != null && b != null && +b > +a; return `<tr><td${wa ? ' class="w"' : ''}>${num(a, d)}${a != null && u ? u : ''}</td><th>${l}</th><td${wb ? ' class="w"' : ''}>${num(b, d)}${b != null && u ? u : ''}</td></tr>`; }).join('')}</tbody></table>`;
    } else tab = `<p class="lt-dw">${Date.now() - new Date(m.live_at || m.starts_at).getTime() < 2 * 864e5 ? TX.stWait : TX.stNone}</p>`;
    return `<div class="lt-det"><p class="lt-dh">${TX.detH}</p>${tab}${sets}</div>`;
  };
  function render() {
    // Startseite hat darunter schon die Knopfreihe (.lh-cta) -> dort keine doppelten Knöpfe (23.12.2026)
    if (!matches.length) { box.innerHTML = `<p class="lt-empty">${TX.none}</p>` + (document.querySelector('.lh-cta') ? '' : `<p><a class="btn-y" href="${TX.sched}">${TX.schedT}</a> <a class="btn-r" href="${TX.tipp}">${TX.tippT}</a></p>`); return; }
    const days = [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: TX.tz });
    if (!picked || !days.includes(day)) day = days.includes(today) ? today : (days.find(d => d > today) || days[days.length - 1]);
    computeStates();
    const rows = matches.filter(m => dayOf(m.starts_at) === day).sort(ord);
    let last = '';
    const card = (m, st) => {
      const s1 = st === 'done' ? m.sets1 : m.live_s1, s2 = st === 'done' ? m.sets2 : m.live_s2;
      const w1 = st === 'done' && m.sets1 > m.sets2, w2 = st === 'done' && m.sets2 > m.sets1;
      const legs = st === 'live' && m.live_l1 != null && m.live_l2 != null ? `<span class="lt-legs">${TX.legs}: <b>${m.live_l1}:${m.live_l2}</b></span>` : '';
      const badge = st === 'live' ? `<span class="lt-badge live"><span class="lt-dot"></span>${TX.live}</span>` : st === 'done' ? `<span class="lt-badge done">${TX.done}</span>` : st === 'up' ? `<span class="lt-badge up">${TX.upN}</span>` : '';
      const e = (st === 'up' || st === 'next') && EST.get(m), kick = e ? `<span class="lt-kick">${e.exact ? TX.kick : TX.kickCa} ${new Date(e.t).toLocaleTimeString(TX.loc, { hour: '2-digit', minute: '2-digit', timeZone: TX.tz })}${TX.uhr}</span>` : '';
      const top = badge || legs || kick ? `<div class="lt-top">${badge}${legs}${kick}</div>` : '';
      // live_note wird nur auf Deutsch gepflegt → auf EN/NL nicht anzeigen (23.12.2026)
      const note = st === 'live' && m.live_note && LANG === 'de' ? `<p class="lt-note">${esc(m.live_note)}</p>` : '';
      const sc = v => v != null ? v : st === 'live' ? 0 : '–';
      const row = (n, s, w) => `<div class="lt-pl${w ? ' win' : ''}">${flag(n)}<span class="lt-n">${esc(n)}</span><b class="lt-s">${sc(s)}</b></div>`;
      const can = st === 'done', op = can && openD.has(m.id);
      return `<li class="lt-m ${st === 'up' ? 'next up' : st}${can ? ' can' : ''}${op ? ' open' : ''}"${can ? ` data-m="${m.id}" role="button" tabindex="0" aria-expanded="${op}"` : ''}>${top}${row(m.player1, s1, w1)}${row(m.player2, s2, w2)}${note}${can ? `<span class="lt-more">${TX.det} ${op ? '▴' : '▾'}</span>` : ''}${op ? details(m) : ''}</li>`;
    };
    const list = rows.map(m => {
      const st = state(m), t = timeOf(m.starts_at);
      const head = t !== last ? `<li class="lt-sess"><time>${t}${TX.uhr}</time><span>${esc(tr(m.round))} · ${TX.bo} ${m.best_of}</span></li>` : ''; last = t;
      return head + card(m, st);
    }).join('');
    const nowM = matches.filter(m => state(m) === 'live');
    const nowBox = nowM.length ? `<div class="lt-now"><p class="lt-now-h"><span class="lt-dot"></span>${TX.nowH}</p><ol class="lt-list">${nowM.map(m => card(m, 'live')).join('')}</ol></div>` : '';
    const upd = matches.reduce((a, m) => m.live_at && m.live_at > a ? m.live_at : a, '');
    box.innerHTML = nowBox + `<div class="days scroll lt-days" role="group">${days.map(d => `<button type="button" class="dchip${d === day ? ' on' : ''}" data-d="${d}">${d === today ? TX.today : dayLabel(d)}</button>`).join('')}</div>`
            + `<ol class="lt-list">${list || `<li class="lt-sess">${TX.noDay}</li>`}</ol>`
      + (upd ? `<p class="note">${TX.upd}: ${new Date(upd).toLocaleString(TX.loc, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TX.tz })}${TX.uhr}</p>` : '');
    // gewählten Tag (sonst heute) in der Tagesleiste mittig anzeigen, auch nach dem automatischen Neuladen (20.12.2026)
    const strip = box.querySelector('.lt-days'), on = strip && strip.querySelector('.dchip.on');
    if (on) { const r = strip.getBoundingClientRect(), o = on.getBoundingClientRect(); strip.scrollLeft += (o.left + o.width / 2) - (r.left + strip.clientWidth / 2); }
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { day = b.dataset.d; picked = true; render(); return; } const c = e.target.closest('[data-m]'); if (c) { const id = +c.dataset.m; openD.has(id) ? openD.delete(id) : openD.add(id); render(); } });
  box.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-m]')) { e.preventDefault(); e.target.click(); } });
  async function load() {
    if (!sb) { render(); return; }
    const { data, error } = await sb.from('matches').select('*').order('starts_at');
    if (error) { box.insertAdjacentHTML('afterbegin', `<p class="note">${TX.err}</p>`); return; }
    matches = data || []; render(); loadRank();
  }
  // Tippspiel-Rangliste live (Top 10 der WM), lädt neu, sobald sich ein Endergebnis ändert, sonst jede Minute
  const rbox = document.getElementById('liveRank'); let rankSig = '', rankAt = 0;
  async function loadRank() {
    if (!rbox || !sb) return;
    const wm = matches.find(m => /^WM\d/.test(m.ext_key || '')) || matches[0]; if (!wm) return;
    const sig = matches.filter(m => m.sets1 != null).map(m => m.id + ':' + m.sets1 + m.sets2).join(',');
    if (sig === rankSig && Date.now() - rankAt < 60000) return;
    const { data, error } = await sb.rpc('leaderboard', { p_tournament: wm.tournament_id });
    if (error) return;
    rankSig = sig; rankAt = Date.now();
    const top = (data || []).filter(r => r.points > 0).slice(0, 10);
    rbox.innerHTML = `<h3 class="lr-h">${TX.rankH}</h3>` + (top.length
      ? `<ol class="lr-list">${top.map(r => `<li><span class="lr-r">${r.rank}.</span><span class="lr-n">${esc(r.display_name)}</span><b>${r.points} ${TX.rankP}</b></li>`).join('')}</ol>`
      : `<p class="note">${TX.rankE}</p>`) + `<p class="note">${TX.rankU}</p><a class="lr-all" href="${TX.rankL || TX.tipp + '#tabelle'}">${TX.rankA} →</a>`;
  }
  load();
  setInterval(() => { if (!document.hidden) load(); }, 30000);
})();
