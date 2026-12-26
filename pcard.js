/* Spieler-Kurzprofil als Popup (25.12.2026)
   Antippen eines Spielernamens (Liveticker: .pc-open, sonst Links auf Spielerseiten) öffnet ein Fenster mit
   Daten und Fakten: Land, Weltranglistenplatz, Preisgeld, WM-2027-Weg mit Averages, nächstes Spiel, Steckbrief.
   Bild: eigenes Abzeichen (Landesfarben, Initialen, Spitznamen-Symbol) – keine Pressefotos (Urheber- und Persönlichkeitsrechte).
   Daten: /spieler-daten.json (wird beim Bauen alle 30 Minuten neu erzeugt). Schließen: ×, Esc, Klick daneben. */
(function () {
  'use strict';
  const LANG = (document.documentElement.lang || 'de').slice(0, 2);
  const BASE = { de: '/spieler/', en: '/en/players/', nl: '/nl/spelers/', es: '/es/jugadores/', fr: '/fr/joueurs/' };
  const T = {
    de: { rank: 'Weltrangliste', prize: 'Preisgeld (2 Jahre)', age: 'Alter', years: 'Jahre', home: 'Wohnort', wm: 'WM 2027', in: 'noch dabei', out: r => `ausgeschieden (${r})`, next: 'Nächstes Spiel', vs: 'gegen', avg: 'Ø', best: 'Bester Average', profile: 'Zum Spielerprofil', close: 'Schließen', none: 'Für diesen Spieler liegen noch keine Daten vor.', nick: 'Spitzname', country: 'Land', noRank: 'nicht in den Top 128',
      R: ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'], loc: 'de-DE', tz: 'Europe/Berlin', clock: ' Uhr' },
    en: { rank: 'Order of Merit', prize: 'Prize money (2 years)', age: 'Age', years: '', home: 'Lives in', wm: 'Worlds 2027', in: 'still in', out: r => `out (${r})`, next: 'Next match', vs: 'v', avg: 'avg', best: 'Best average', profile: 'Player profile', close: 'Close', none: 'No data for this player yet.', nick: 'Nickname', country: 'Country', noRank: 'outside the top 128',
      R: ['Round 1', 'Round 2', 'Round 3', 'Last 16', 'Quarter-final', 'Semi-final', 'Final'], loc: 'en-GB', tz: 'Europe/London', clock: '' },
    nl: { rank: 'Wereldranglijst', prize: 'Prijzengeld (2 jaar)', age: 'Leeftijd', years: 'jaar', home: 'Woont in', wm: 'WK 2027', in: 'nog in het toernooi', out: r => `uitgeschakeld (${r})`, next: 'Volgende partij', vs: 'tegen', avg: 'gem.', best: 'Beste gemiddelde', profile: 'Spelersprofiel', close: 'Sluiten', none: 'Nog geen gegevens voor deze speler.', nick: 'Bijnaam', country: 'Land', noRank: 'buiten de top 128',
      R: ['1e ronde', '2e ronde', '3e ronde', 'Achtste finale', 'Kwartfinale', 'Halve finale', 'Finale'], loc: 'nl-NL', tz: 'Europe/Amsterdam', clock: ' uur' },
    es: { rank: 'Orden de Mérito', prize: 'Premios (2 años)', age: 'Edad', years: 'años', home: 'Reside en', wm: 'Mundial 2027', in: 'sigue en juego', out: r => `eliminado (${r})`, next: 'Próximo partido', vs: 'contra', avg: 'prom.', best: 'Mejor promedio', profile: 'Perfil del jugador', close: 'Cerrar', none: 'Aún no hay datos de este jugador.', nick: 'Apodo', country: 'País', noRank: 'fuera del top 128',
      R: ['1.ª ronda', '2.ª ronda', '3.ª ronda', 'Octavos', 'Cuartos', 'Semifinal', 'Final'], loc: 'es-ES', tz: 'Europe/Madrid', clock: ' h' },
    fr: { rank: 'Classement PDC', prize: 'Gains (2 ans)', age: 'Âge', years: 'ans', home: 'Domicile', wm: 'Mondiaux 2027', in: 'toujours en lice', out: r => `éliminé (${r})`, next: 'Prochain match', vs: 'contre', avg: 'moy.', best: 'Meilleure moyenne', profile: 'Fiche du joueur', close: 'Fermer', none: 'Pas encore de données pour ce joueur.', nick: 'Surnom', country: 'Pays', noRank: 'hors du top 128',
      R: ['1er tour', '2e tour', '3e tour', 'Huitièmes', 'Quarts', 'Demi-finale', 'Finale'], loc: 'fr-FR', tz: 'Europe/Paris', clock: '' }
  }[LANG] || null;
  if (!T) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  let DATA = null, loading = null, FL = window.DARTS_FLAGS || null;
  const load = () => loading || (loading = Promise.all([
    fetch('__PDATA__').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(d => { DATA = d; }),
    FL ? Promise.resolve() : new Promise(res => { const s = document.createElement('script'); s.src = '/flags.js'; s.onload = () => { FL = window.DARTS_FLAGS || null; res(); }; s.onerror = res; document.head.appendChild(s); })
  ]));
  const nf = (v, d = 0) => Number(v).toLocaleString(T.loc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = k => '£' + nf(Math.round(k * 1000));
  const flagSvg = c => { const f = FL && FL.F && FL.F[c]; const nm = c && FL && FL.N && (FL.N[LANG] || {})[c] || ''; return f ? `<svg class="pc-flag" viewBox="0 0 30 20" role="img" aria-label="${esc(nm)}"><title>${esc(nm)}</title>${f}</svg>` : ''; };
  const cname = c => (c && FL && FL.N && (FL.N[LANG] || {})[c]) || '';
  // Abzeichen statt Foto: Landesfarben, Initialen, Symbol zum Spitznamen, Ranglistenplatz (Quelltext aus scripts/badge.mjs, beim Bauen eingesetzt)
  /*__BADGE__*/
  const avatar = (n, d) => `<div class="pc-av pc-badge" aria-hidden="true">${badge({ n, id: 'pc-' + slug(n), flag: d && d.c && FL && FL.F ? FL.F[d.c] || '' : '', rk: d && d.rk, nick: d && d.nick })}</div>`;

  // Name aus dem Link-Ziel (Slug) bestimmen – der Linktext kann Flaggen-Titel o. Ä. enthalten
  const bySlug = (name, href) => { const m = String(href || '').match(/\/([a-z0-9-]+)\/?$/); const sl = m ? m[1] : slug(name);
    for (const n of Object.keys(DATA || {})) if (slug(n) === sl) return n; return null; };
  let box = null, lastFocus = null;
  const close = () => { if (!box) return; box.remove(); box = null; document.documentElement.classList.remove('pc-lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); };
  const open = async (name, href) => {
    lastFocus = document.activeElement;
    close();
    box = document.createElement('div'); box.className = 'pc-wrap';
    box.innerHTML = `<div class="pc-back" data-pc-close></div><div class="pc" role="dialog" aria-modal="true" aria-label="${esc(name)}"><button type="button" class="pc-x" data-pc-close aria-label="${T.close}">×</button><div class="pc-body"><p class="pc-load">…</p></div></div>`;
    document.body.appendChild(box); document.documentElement.classList.add('pc-lock');
    box.querySelector('.pc-x').focus();
    await load();
    if (!box) return;
    if (bySlug && !(DATA || {})[name]) { const sl = bySlug(name, href); if (sl) { name = sl; const h2 = box.querySelector('.pc'); if (h2) h2.setAttribute('aria-label', name); } }
    const d = (DATA || {})[name];
    const url = href || BASE[LANG] + slug(name) + '/';
    const rows = [];
    if (d && d.c) rows.push([T.country, `${flagSvg(d.c)} ${esc(cname(d.c) || d.c.toUpperCase())}`]);
    if (d) rows.push([T.rank, d.rk ? `<b>#${d.rk}</b>` : T.noRank]);
    if (d && d.pk != null) rows.push([T.prize, money(d.pk)]);
    if (d && d.nick) rows.push([T.nick, '„' + esc(d.nick) + '“']);
    if (d && d.age) rows.push([T.age, `${d.age}${T.years ? ' ' + T.years : ''}`]);
    if (d && d.home && LANG === 'de') rows.push([T.home, esc(d.home)]);
    // Steckbrief (bisher nur auf Deutsch gepflegt, Quelle Wikipedia)
    const bio = d && d.bio && LANG === 'de' ? d.bio : null;
    if (bio) {
      rows.unshift(['Geboren', esc(bio.b + (bio.pl ? ' in ' + bio.pl : ''))]);
      if (bio.si) rows.push(['Karriere', esc(bio.si)]);
      if (bio.wk) rows.push(['Einlaufmusik', esc(bio.wk)]);
    }
    let wm = '';
    if (d && d.wm) {
      const w = d.wm, R = i => T.R[i] || '';
      const st = w.st === 'out' ? `<span class="pc-out">${esc(T.out(R(w.out)))}</span>` : w.st === 'in' ? `<span class="pc-in">${esc(T.in)}</span>` : '';
      const res = (w.res || []).map(x => `<li><span class="pc-rd">${esc(R(x.r))}</span> <span class="${x.a > x.b ? 'pc-w' : 'pc-l'}">${x.a}:${x.b}</span> ${esc(T.vs)} ${esc(x.o)}${x.av != null ? ` <small>${T.avg} ${nf(x.av, 2)}</small>` : ''}</li>`).join('');
      const best = (w.res || []).filter(x => x.av != null).reduce((m, x) => Math.max(m, x.av), 0);
      let nx = '';
      if (w.nx && w.st !== 'out') { const t = new Date(w.nx.t); nx = `<p class="pc-next"><b>${T.next}:</b> ${esc(R(w.nx.r))}, ${esc(T.vs)} ${esc(w.nx.o)} – ${esc(t.toLocaleDateString(T.loc, { weekday: 'short', day: 'numeric', month: 'short', timeZone: T.tz }))}, ${esc(t.toLocaleTimeString(T.loc, { hour: '2-digit', minute: '2-digit', timeZone: T.tz }))}${T.clock}</p>`; }
      wm = `<h3 class="pc-h3">${T.wm} ${st}</h3>${res ? `<ul class="pc-res">${res}</ul>` : ''}${best ? `<p class="pc-best">${T.best}: <b>${nf(best, 2)}</b></p>` : ''}${nx}`;
    }
    box.querySelector('.pc-body').innerHTML = `<div class="pc-head">${avatar(name, d)}<h2 class="pc-name">${esc(name)}</h2></div>
      ${rows.length ? `<dl class="pc-dl">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : `<p>${T.none}</p>`}${wm}${bio ? `<h3 class="pc-h3">Über ${esc(name.split(' ')[0])}</h3><p class="pc-txt">${esc(bio.t)}</p>${bio.best && bio.best.length ? `<h3 class="pc-h3">Größte Erfolge</h3><ul class="pc-ach">${bio.best.slice(0, 5).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${bio.w ? `<p class="pc-src">Quelle: <a href="${esc(bio.w)}" target="_blank" rel="noopener">Wikipedia</a></p>` : ''}` : ''}
      <a class="btn-y pc-go" href="${esc(url)}">${T.profile} →</a>`;
  };
  // Klicks abfangen (Capture-Phase, damit z. B. das Aufklappen der Spielkarte im Liveticker nicht mit auslöst)
  const baseRe = new RegExp('^(?:https?://[^/]+)?(' + Object.values(BASE).map(b => b.replace(/\//g, '\\/')).join('|') + ')([a-z0-9-]+)\\/?$');
  document.addEventListener('click', e => {
    if (e.target.closest('[data-pc-close]')) { e.preventDefault(); close(); return; }
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const b = e.target.closest('.pc-open');
    if (b) { e.preventDefault(); e.stopPropagation(); open(b.dataset.pl || b.textContent.trim()); return; }
    const a = e.target.closest('a[href]');
    if (!a || a.closest('.pc, nav, .crumbs, footer, .pc-noop') || location.pathname === a.pathname) return;
    const m = (a.getAttribute('href') || '').match(baseRe);
    if (!m) return;
    const c = a.cloneNode(true); c.querySelectorAll('svg, .flag, title').forEach(x => x.remove());
    const name = (c.textContent || '').replace(/\s+/g, ' ').trim();
    if (!name || name.length > 40) return;
    e.preventDefault(); e.stopPropagation(); open(name, a.getAttribute('href'));
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    const b = e.target.closest && e.target.closest('.pc-open');
    if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); open(b.dataset.pl || b.textContent.trim()); }
  }, true);
})();
