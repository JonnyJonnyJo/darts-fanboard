// Liveticker-Schnappschuss beim Bauen (SEO Runde 3, 22.12.2026, Core Web Vitals):
// Startseite und /liveticker/ hatten ein leeres <div id="live">, das live.js erst nach dem Laden von supabase-js füllte.
// Der nachträglich eingefügte Block schob alles darunter nach unten (Lighthouse mobil: CLS 1,18 auf der Startseite).
// Jetzt steht der Stand vom letzten Build (alle 30 Minuten) schon im HTML – mit demselben Markup wie live.js,
// damit beim Ersetzen nichts springt. live.js überschreibt den Inhalt wie bisher alle 30 Sekunden.
// Logik (Status, geschätzte Anwurfzeit, Reihenfolge) 1:1 aus live.js übernommen, nur Deutsch.

const TX = { tz: 'Europe/Berlin', loc: 'de-DE', upN: 'Als Nächstes', nowH: 'Läuft gerade', live: 'LIVE', kick: 'Anwurf', kickCa: 'Anwurf ca.', done: 'Beendet', det: 'Details', legs: 'Legs im Satz', upd: 'Aktualisiert', noDay: 'An diesem Tag wird nicht gespielt.', uhr: ' Uhr', today: 'Heute', bo: 'Best of',
  rankH: 'Tippspiel live: <span>Top 10</span>', rankP: 'Pkt.', rankA: 'Ganze Tabelle', rankL: '/darts-tippspiel/tabelle/', rankE: 'Die Tabelle füllt sich, sobald die ersten Spiele beendet sind.', rankU: 'Aktualisiert sich automatisch nach jedem Ergebnis.' };

export function liveSnapshot({ matches: all, FL, top, now = Date.now() }) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TX.tz });
  const timeOf = iso => new Date(iso).toLocaleTimeString(TX.loc, { hour: '2-digit', minute: '2-digit', timeZone: TX.tz });
  const dayLabel = d => new Date(d + 'T12:00:00Z').toLocaleDateString(TX.loc, { weekday: 'short', day: 'numeric', month: 'short' });
  const flag = n => { const c = FL.P[n], f = c && FL.F[c]; const nm = c ? ((FL.N.de || {})[c] || c) : ''; return f ? `<svg class="lt-f" viewBox="0 0 30 20" role="img" aria-label="${esc(nm)}"><title>${esc(nm)}</title>${f}</svg>` : '<span class="lt-f lt-f0" aria-hidden="true"></span>'; };
  const matches = (all || []).filter(m => m.starts_at && m.player1 && m.player2);
  if (!matches.length) return null;
  const started = m => now >= new Date(m.starts_at).getTime();
  const hasLive = m => (m.live_s1 || 0) + (m.live_s2 || 0) + (m.live_l1 || 0) + (m.live_l2 || 0) > 0;
  const isDone = m => m.sets1 != null && m.sets2 != null;
  const ord = (a, b) => a.starts_at < b.starts_at ? -1 : a.starts_at > b.starts_at ? 1 : (a.play_order ?? 99) - (b.play_order ?? 99) || String(a.ext_key || a.id).localeCompare(String(b.ext_key || b.id), 'en', { numeric: true });
  const DUR = { 3: 25, 5: 40, 7: 55, 9: 70, 11: 85, 13: 100 };
  const ST = new Map(), EST = new Map();
  const byDay = {}; matches.forEach(m => (byDay[dayOf(m.starts_at)] = byDay[dayOf(m.starts_at)] || []).push(m));
  Object.values(byDay).forEach(list => {
    list.sort(ord);
    const open = list.filter(m => !isDone(m));
    let live = open.filter(hasLive);
    if (!live.length && open.length && started(open[0]) && now - new Date(open[0].starts_at).getTime() < 6 * 3600e3) live = [open[0]];
    if (live.length > 1) live = [live.sort((x, y) => String(y.live_at || '').localeCompare(String(x.live_at || '')))[0]];
    const liveM = live[0];
    list.forEach(m => ST.set(m, isDone(m) ? 'done' : m === liveM ? 'live' : 'next'));
    const after = liveM ? open.filter(m => m !== liveM && ord(m, liveM) > 0) : open;
    if (liveM && after[0]) ST.set(after[0], 'up');
    const sess = {}; list.forEach(m => (sess[m.starts_at] = sess[m.starts_at] || []).push(m));
    Object.values(sess).forEach(sl => sl.forEach((m, i) => {
      if (isDone(m) || m === liveM) return;
      const d = (DUR[m.best_of] || 40) * 60e3;
      let t = new Date(m.starts_at).getTime() + i * d;
      const ahead = sl.filter(o => o !== m && !isDone(o) && ord(o, m) < 0).length;
      if (ahead && started(sl[0])) t = Math.max(t, now + (ahead - (liveM ? 0.5 : 0)) * d);
      EST.set(m, { t: Math.ceil(t / 300e3) * 300e3, exact: i === 0 && !ahead });
    }));
  });
  const state = m => ST.get(m) || (isDone(m) ? 'done' : 'next');
  const days = [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
  const today = new Date(now).toLocaleDateString('sv-SE', { timeZone: TX.tz });
  const day = days.includes(today) ? today : (days.find(d => d > today) || days[days.length - 1]);
  const rows = matches.filter(m => dayOf(m.starts_at) === day).sort(ord);
  const card = (m, st) => {
    const s1 = st === 'done' ? m.sets1 : m.live_s1, s2 = st === 'done' ? m.sets2 : m.live_s2;
    const w1 = st === 'done' && m.sets1 > m.sets2, w2 = st === 'done' && m.sets2 > m.sets1;
    const legs = st === 'live' && m.live_l1 != null && m.live_l2 != null ? `<span class="lt-legs">${TX.legs}: <b>${m.live_l1}:${m.live_l2}</b></span>` : '';
    const badge = st === 'live' ? `<span class="lt-badge live"><span class="lt-dot"></span>${TX.live}</span>` : st === 'done' ? `<span class="lt-badge done">${TX.done}</span>` : st === 'up' ? `<span class="lt-badge up">${TX.upN}</span>` : '';
    const e = (st === 'up' || st === 'next') && EST.get(m), kick = e ? `<span class="lt-kick">${e.exact ? TX.kick : TX.kickCa} ${new Date(e.t).toLocaleTimeString(TX.loc, { hour: '2-digit', minute: '2-digit', timeZone: TX.tz })}${TX.uhr}</span>` : '';
    const topL = badge || legs || kick ? `<div class="lt-top">${badge}${legs}${kick}</div>` : '';
    const note = st === 'live' && m.live_note ? `<p class="lt-note">${esc(m.live_note)}</p>` : '';
    const sc = v => v != null ? v : st === 'live' ? 0 : '–';
    const row = (n, s, w) => `<div class="lt-pl${w ? ' win' : ''}">${flag(n)}<span class="lt-n">${esc(n)}</span><b class="lt-s">${sc(s)}</b></div>`;
    const can = st === 'done';
    return `<li class="lt-m ${st === 'up' ? 'next up' : st}${can ? ' can' : ''}"${can ? ` data-m="${m.id}" role="button" tabindex="0" aria-expanded="false"` : ''}>${topL}${row(m.player1, s1, w1)}${row(m.player2, s2, w2)}${note}${can ? `<span class="lt-more">${TX.det} ▾</span>` : ''}</li>`;
  };
  let last = '';
  const list = rows.map(m => {
    const t = timeOf(m.starts_at);
    const head = t !== last ? `<li class="lt-sess"><time>${t}${TX.uhr}</time><span>${esc(m.round)} · ${TX.bo} ${m.best_of}</span></li>` : ''; last = t;
    return head + card(m, state(m));
  }).join('');
  const nowM = matches.filter(m => state(m) === 'live');
  const nowBox = nowM.length ? `<div class="lt-now"><p class="lt-now-h"><span class="lt-dot"></span>${TX.nowH}</p><ol class="lt-list">${nowM.map(m => card(m, 'live')).join('')}</ol></div>` : '';
  const upd = matches.reduce((a, m) => m.live_at && m.live_at > a ? m.live_at : a, '');
  const live = nowBox + `<div class="days scroll lt-days" role="group">${days.map(d => `<button type="button" class="dchip${d === day ? ' on' : ''}" data-d="${d}">${d === today ? TX.today : dayLabel(d)}</button>`).join('')}</div>`
    + `<ol class="lt-list">${list || `<li class="lt-sess">${TX.noDay}</li>`}</ol>`
    + (upd ? `<p class="note">${TX.upd}: ${new Date(upd).toLocaleString(TX.loc, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TX.tz })}${TX.uhr}</p>` : '');
  const t10 = (top || []).filter(r => r.points > 0).slice(0, 10);
  const rank = `<h3 class="lr-h">${TX.rankH}</h3>` + (t10.length
    ? `<ol class="lr-list">${t10.map(r => `<li><span class="lr-r">${r.rank}.</span><span class="lr-n">${esc(r.display_name)}</span><b>${r.points} ${TX.rankP}</b></li>`).join('')}</ol>`
    : `<p class="note">${TX.rankE}</p>`) + `<p class="note">${TX.rankU}</p><a class="lr-all" href="${TX.rankL}">${TX.rankA} →</a>`;
  return { live, rank };
}
