/* Darts-News, Turnierkalender, Paarungen & Ergebnisse
   Die Inhalte kommen aus der Supabase-Datenbank (Tabellen news, events, winners, matches, site_status).
   Ein geplanter Claude-Auftrag hält sie automatisch aktuell (siehe CLAUDE-UPDATE.md).
   Ist die Datenbank nicht erreichbar, springen die Dateien in data/ als Reserve ein. */
(() => {
  const $ = id => document.getElementById(id);
  const tr = s => String(s ?? '').split(' · ').map(x => (window.DARTS_RT || {})[x] || x).join(' · ');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
  const TZ = 'Europe/Paris';
  const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: TZ });
  const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
  const MON = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
  const fmtDay = iso => { const [, m, d] = iso.split('-'); return `${+d} ${MON[m - 1]}`; };
  const span = (a, b) => a === b ? fmtDay(a) : (a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)}–${fmtDay(b)}` : `${fmtDay(a)}–${fmtDay(b)}`);
  const load = f => fetch(f, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

  let fileNews = [];

  /* ---------- News ---------- */
  const slugify = s => String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
  const link = n => `<a href="/fr/actualites/${n.slug || slugify(n.title) || 'news'}/">${esc(n.title)}</a>`;
  function card(n, lead) {
    const u = safeUrl(n.url);
    const src = u ? `<span class="src">Source : <a href="${esc(u)}" rel="noopener" target="_blank">${esc(n.source || 'Link')}</a></span>` : '';
    const meta = `<div class="meta"><span class="tag">${esc(n.tag)}</span><span class="when">${esc(n.when)}</span></div>`;
    return lead ? `${meta}<h2>${link(n)}</h2><p>${esc(n.teaser)}</p>${src}`
                : `<article class="ncard">${meta}<h3>${link(n)}</h3><p>${esc(n.teaser)}</p>${src}</article>`;
  }
  // Weltrangliste live nachladen (Startseite: Top 10, Ranglisten-Seite: alle)
  async function renderOOM() {
    const top = $('oomTop'), all = $('oomBody');
    if (!sb || (!top && !all)) return;
    const { data, error } = await sb.from('order_of_merit').select('*').order('rank').order('player').limit(all ? 200 : 10);
    if (error || !data || !data.length) return;
    const money = k => '£' + Math.round(Number(k) * 1000).toLocaleString('fr-FR');
    const box = all || top, fm = {};
    box.querySelectorAll('tr').forEach(tr => { const a = tr.querySelector('.pl-link'), f = tr.querySelector('.oom-f'); if (a && f) fm[a.getAttribute('href').split('/').filter(Boolean).pop()] = f.outerHTML; });
    const plBase = (box.querySelector('.pl-link') || {}).getAttribute ? box.querySelector('.pl-link').getAttribute('href').replace(/[^/]+\/$/, '') : '/fr/joueurs/';
    const row = r => { const mv = r.prev_rank ? r.prev_rank - r.rank : 0, f = fm[slugify(r.player)] || '<span class="lt-f lt-f0 oom-f" aria-hidden="true"></span>', de = r.country === 'de' || /Deutschland|Germany|Duitsland/.test(f);
      return `<tr${de ? ' class="de"' : ''}><td class="oom-rk"><b${r.rank <= 3 ? ` class="rk${r.rank}"` : ''}>${r.rank}</b></td><td class="mv">${mv > 0 ? `<span class="up">▲${mv}</span>` : mv < 0 ? `<span class="down">▼${-mv}</span>` : ''}</td><td class="oom-pl"><span class="oom-pn">${f}<a class="pl-link" href="${plBase}${slugify(r.player)}/">${esc(r.player)}</a></span></td><td class="r oom-pz">${money(r.prize_k)}</td></tr>`; };
    (all || top).innerHTML = data.map(row).join('');
  }
  function renderNews() {
    if (!$('newsLead') || $('newsLead').dataset.ssr) return;
    const all = [...fileNews].sort((a, b) => (a.tag === 'Hintergrund') - (b.tag === 'Hintergrund') || String(b.date).localeCompare(String(a.date)));
    if (!all.length) { $('newsLead').innerHTML = '<h2>Chargement des actus…</h2>'; return; }
    const li = Math.max(0, all.findIndex(n => n.top && n.tag !== 'Hintergrund'));
    $('newsLead').innerHTML = card(all[li], true);
    $('newsList').innerHTML = all.filter((_, i) => i !== li).slice(0, 6).map(n => card(n, false)).join('');
  }

  /* ---------- Kalender & Sieger ---------- */
  let events = [], winners = [], showAll = false;
  function renderCalendar() {
    if (!$('calNext')) return;
    const t = today(), upcoming = events.filter(e => e.end >= t).sort((a, b) => a.start.localeCompare(b.start));
    const list = showAll ? upcoming : upcoming.slice(0, 7);
    $('calNext').innerHTML = list.map(e => {
      const live = e.start <= t && t <= e.end;
      const badge = live ? '<span class="badge live">En cours</span>' : e.flag === 'new' ? '<span class="badge new">Nouveau</span>' : e.flag === 'wm' ? '<span class="badge wm">WM</span>' : '';
      const yr = e.start.slice(0, 4) !== t.slice(0, 4) ? ` <small>${e.start.slice(0, 4)}</small>` : '';
      return `<li${live ? ' class="on"' : ''}><span class="dt">${span(e.start, e.end)}${yr}</span><span><span class="nm">${esc(tr(e.name))}</span><br><span class="ort">${esc(tr(e.location))}</span></span>${badge}</li>`;
    }).join('') || '<li><span class="nm">D’autres dates suivront.</span></li>';
    $('calMore').hidden = upcoming.length <= 7;
    $('calMore').textContent = showAll ? 'Afficher moins' : `Les ${upcoming.length} dates`;
    const season = winners.reduce((m, w) => Math.max(m, w.season || 0), 0);
    $('calSeason').textContent = season ? `Vainqueurs ${season}` : 'Vainqueurs';
    $('calWin').innerHTML = winners.filter(w => w.season === season).map(w => `<tr><td>${esc(tr(w.tournament))}</td><td><b>${esc(w.winner)}</b></td><td>${esc(String(w.final || '').replace(/Finale gegen/g, 'Finale contre').replace(/gegen die Niederlande/g, 'contre les Pays-Bas').replace(/\bgegen\b/g, 'contre'))}</td></tr>`).join('');
  }
  if ($('calMore')) $('calMore').addEventListener('click', () => { showAll = !showAll; renderCalendar(); });

  /* ---------- Paarungen & Ergebnisse (WM) ---------- */
  let matches = [], day = null;
  function renderMatches() {
    const box = $('wmGames');
    if (!box) return;
    if (!matches.length) { box.hidden = true; return; }
    box.hidden = false;
    const days = [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
    const t = today();
    if (!day || !days.includes(day)) day = days.find(d => d >= t) || days[days.length - 1];
    $('wmDays').innerHTML = days.map(d => {
      const wd = new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short' });
      return `<button type="button" class="dchip${d === day ? ' on' : ''}" data-day="${d}" aria-pressed="${d === day}">${wd} ${fmtDay(d)}</button>`;
    }).join('');
    const rows = matches.filter(m => dayOf(m.starts_at) === day).sort((a, b) => a.starts_at.localeCompare(b.starts_at) || String(a.key || '').localeCompare(String(b.key || ''), 'en', { numeric: true }));
    let lastTime = '';
    $('wmList').innerHTML = rows.map(m => {
      const time = new Date(m.starts_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
      const head = time !== lastTime ? `<li class="sess">${time} · ${esc(tr(m.round))} · best of ${m.best_of}</li>` : ''; lastTime = time;
      const done = m.sets1 != null && m.sets2 != null;
      const w1 = done && m.sets1 > m.sets2, w2 = done && m.sets2 > m.sets1;
      return `${head}<li class="gm"><span class="p1${w1 ? ' win' : ''}">${esc(m.player1)}</span><span class="sc">${done ? `${m.sets1}:${m.sets2}` : '–:–'}</span><span class="p2${w2 ? ' win' : ''}">${esc(m.player2)}</span></li>`;
    }).join('');
  }
  if ($('wmDays')) $('wmDays').addEventListener('click', e => { const d = e.target.closest('[data-day]'); if (d) { day = d.dataset.day; renderMatches(); } });

  /* ---------- Laden: zuerst aus der Datenbank, sonst aus data/*.json ---------- */
  const C = window.DARTS_CONFIG;
  const sb = window.DARTS_SB || (window.supabase && C && C.supabaseUrl && C.supabaseAnonKey ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey) : null);
  const fromDb = async () => {
    const [n, e, w, m, s] = await Promise.all([
      sb.from('news_intl').select('*').eq('lang', 'fr').order('published_at', { ascending: false }).order('id', { ascending: false }).limit(30),
      sb.from('events').select('*').order('starts_on'),
      sb.from('winners').select('*').order('id'),
      sb.from('matches').select('*').order('starts_at'),
      sb.from('site_status').select('*').eq('id', 1).maybeSingle()
    ]);
    if (n.error || !n.data || !n.data.length) throw new Error('keine News in der Datenbank');
    return {
      news: n.data.filter((r, _, all) => r.is_top || (r.body && r.body.trim()) || !/^Darts-WM (heute\b|2027 Ergebnisse\b|[^:]*Spielplan\b)/.test(r.title || '') || !all.some(x => /^darts-wm-heute-\d{1,2}-\d{1,2}$/.test(x.slug || '') && x.published_at === r.published_at)).map(r => ({ slug: r.slug, top: r.is_top, tag: r.tag === 'WM 2026/27' ? 'WM 2027' : r.tag, title: r.title, teaser: r.teaser, url: r.url, source: r.source, date: r.published_at,
        when: r.when_label || new Date(r.published_at + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }) })),
      events: (e.data || []).map(r => ({ start: r.starts_on, end: r.ends_on, name: r.name, location: r.location, flag: r.flag })),
      winners: w.data || [],
      matches: (m.data || []).map(r => ({ key: r.ext_key, round: r.round, starts_at: r.starts_at, player1: r.player1, player2: r.player2, best_of: r.best_of, sets1: r.sets1, sets2: r.sets2 })),
      updated: s.data && s.data.updated_at
    };
  };
  const fromFiles = async () => {
    const [n, e, m] = await Promise.all([load('/data/news.json'), load('/data/events.json'), load('/data/matches.json')]);
    return { news: [], events: e.upcoming || [], winners: e.winners || [], matches: m.matches || [], updated: n.updated };
  };
  const refresh = async (first) => {
    renderOOM().catch(() => {});
    let d = null;
    if (sb) { try { d = await fromDb(); } catch (err) { d = null; } }
    if (!d && first) { try { d = await fromFiles(); } catch (err) { d = null; } }
    if (!d) { if (first && $('newsLead') && !$('newsLead').children.length) $('newsLead').innerHTML = '<h2>Impossible de charger les actus pour le moment.</h2><p>Veuillez réessayer plus tard.</p>'; return; }
    fileNews = d.news; events = d.events; winners = d.winners; matches = d.matches;
    if (d.updated && $('newsUpdated')) $('newsUpdated').textContent = 'Mis à jour : ' + new Date(d.updated).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TZ });
    renderNews(); renderCalendar(); renderMatches();
  };
  refresh(true);
  // Während des Turniers alle 5 Minuten neu laden
  setInterval(() => refresh(false), 300000);
})();
