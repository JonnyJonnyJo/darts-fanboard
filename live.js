/* Darts aktuell – Liveticker: Spiele des Tages mit Zwischenständen, aktualisiert sich alle 30 Sekunden.
   Daten: Tabelle matches (sets1/sets2 = Endstand, live_s1/live_s2/live_l1/live_l2 = Zwischenstand). */
(() => {
  const box = document.getElementById('live');
  if (!box) return;
  const LANG = window.DARTS_LANG || 'de';
  const RT = window.DARTS_RT || {};
  const tr = s => RT[s] || s;
  const TX = {
    de: { tz: 'Europe/Berlin', loc: 'de-DE', upN: 'Als Nächstes', nowH: 'Läuft gerade', live: 'LIVE', done: 'Beendet', next: 'Später', sets: 'Sätze', legs: 'Legs im Satz', upd: 'Aktualisiert', none: 'Der Liveticker startet am Freitag, 11. Dezember, um 20:00 Uhr mit dem Eröffnungsabend im Alexandra Palace. Ab dann siehst du hier alle Spiele des Tages mit Zwischenständen und Ergebnissen – die Seite aktualisiert sich von selbst.', noDay: 'An diesem Tag wird nicht gespielt.', err: 'Die Spielstände konnten gerade nicht geladen werden. Neuer Versuch in 30 Sekunden.', session: 'Session', uhr: ' Uhr', today: 'Heute', bo: 'Best of', sched: '/darts-wm-spielplan/', schedT: 'Zum kompletten Spielplan', tipp: '/darts-tippspiel/', tippT: 'Jetzt mittippen', rankH: 'Tippspiel live: <span>Top 10</span>', rankP: 'Pkt.', rankA: 'Ganze Tabelle', rankL: '/darts-tippspiel/tabelle/', rankE: 'Die Tabelle füllt sich, sobald die ersten Spiele beendet sind.', rankU: 'Aktualisiert sich automatisch nach jedem Ergebnis.' },
    en: { tz: 'Europe/London', loc: 'en-GB', upN: 'Up next', nowH: 'On now', live: 'LIVE', done: 'Finished', next: 'Later', sets: 'Sets', legs: 'Legs in set', upd: 'Updated', none: 'The live ticker starts on Friday 11 December at 7pm UK time with the opening night at Alexandra Palace. From then on you will see every match of the day here with live scores and results – the page updates itself.', noDay: 'No matches on this day.', err: 'The scores could not be loaded right now. Trying again in 30 seconds.', session: 'Session', uhr: '', today: 'Today', bo: 'Best of', sched: '/en/darts-world-championship-schedule/', schedT: 'Full schedule', tipp: '/en/darts-predictor/', rankL: '/en/darts-predictor/leaderboard/', tippT: 'Make your picks', rankH: 'Predictor live: <span>Top 10</span>', rankP: 'pts', rankA: 'Full table', rankE: 'The table fills up as soon as the first matches are finished.', rankU: 'Updates automatically after every result.' },
    nl: { tz: 'Europe/Amsterdam', loc: 'nl-NL', upN: 'Hierna', nowH: 'Nu bezig', live: 'LIVE', done: 'Afgelopen', next: 'Later', sets: 'Sets', legs: 'Legs in de set', upd: 'Bijgewerkt', none: 'De liveticker start op vrijdag 11 december om 20:00 uur met de openingsavond in Alexandra Palace. Vanaf dan zie je hier alle partijen van de dag met tussenstanden en uitslagen – de pagina ververst vanzelf.', noDay: 'Op deze dag wordt niet gespeeld.', err: 'De standen konden nu niet worden geladen. Nieuwe poging over 30 seconden.', session: 'Sessie', uhr: ' uur', today: 'Vandaag', bo: 'Best of', sched: '/nl/wk-darts-speelschema/', schedT: 'Compleet speelschema', tipp: '/nl/wk-darts-poule/', rankL: '/nl/wk-darts-poule/stand/', tippT: 'Nu voorspellen', rankH: 'Poule live: <span>top 10</span>', rankP: 'ptn', rankA: 'Volledige stand', rankE: 'De stand vult zich zodra de eerste partijen voorbij zijn.', rankU: 'Ververst automatisch na elke uitslag.' }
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
  const state = m => {
    if (m.sets1 != null && m.sets2 != null) return 'done';
    if (hasLive(m)) return 'live';
    if (!started(m) || Date.now() - new Date(m.starts_at).getTime() > 6 * 3600e3) return 'next';
    const d = dayOf(m.starts_at);
    const before = matches.filter(o => o !== m && dayOf(o.starts_at) === d && o.starts_at < m.starts_at);
    if (before.some(o => !(o.sets1 != null && o.sets2 != null))) return 'up';
    return 'live';
  };
  function render() {
    if (!matches.length) { box.innerHTML = `<p class="lt-empty">${TX.none}</p><p><a class="btn-y" href="${TX.sched}">${TX.schedT}</a> <a class="btn-r" href="${TX.tipp}">${TX.tippT}</a></p>`; return; }
    const days = [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: TX.tz });
    if (!picked || !days.includes(day)) day = days.includes(today) ? today : (days.find(d => d > today) || days[days.length - 1]);
    const rows = matches.filter(m => dayOf(m.starts_at) === day);
    let last = '';
    const card = (m, st) => {
      const s1 = st === 'done' ? m.sets1 : m.live_s1, s2 = st === 'done' ? m.sets2 : m.live_s2;
      const w1 = st === 'done' && m.sets1 > m.sets2, w2 = st === 'done' && m.sets2 > m.sets1;
      const legs = st === 'live' && m.live_l1 != null && m.live_l2 != null ? `<span class="lt-legs">${TX.legs}: <b>${m.live_l1}:${m.live_l2}</b></span>` : '';
      const badge = st === 'live' ? `<span class="lt-badge live"><span class="lt-dot"></span>${TX.live}</span>` : st === 'done' ? `<span class="lt-badge done">${TX.done}</span>` : st === 'up' ? `<span class="lt-badge up">${TX.upN}</span>` : '';
      const top = badge || legs ? `<div class="lt-top">${badge}${legs}</div>` : '';
      const note = st === 'live' && m.live_note ? `<p class="lt-note">${esc(m.live_note)}</p>` : '';
      const sc = v => v != null ? v : st === 'live' ? 0 : '–';
      const row = (n, s, w) => `<div class="lt-pl${w ? ' win' : ''}">${flag(n)}<span class="lt-n">${esc(n)}</span><b class="lt-s">${sc(s)}</b></div>`;
      return `<li class="lt-m ${st === 'up' ? 'next up' : st}">${top}${row(m.player1, s1, w1)}${row(m.player2, s2, w2)}${note}</li>`;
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
  box.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { day = b.dataset.d; picked = true; render(); } });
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
