// Seite /darts-tippspiel/tabelle/: alle Mitspieler der Oche-Liga aus allen Tipprunden in einer Tabelle (12.12.2026)
(function () {
  const C = window.DARTS_CONFIG || {};
  const sb = window.DARTS_SB || (window.supabase && C.supabaseUrl ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey) : null);
  const box = document.getElementById('lbAll'); if (!box) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = new Date().toISOString().slice(0, 10);
  const LG = (document.documentElement.lang || 'de').slice(0, 2);
  const TX = {
    de: { loc: 'de-DE', err: 'Die Tabelle konnte nicht geladen werden.', retry: 'Die Tabelle konnte gerade nicht geladen werden. Neuer Versuch in einer Minute.', tour: 'Turnier', pts: 'Punkte', overall: 'Gesamtwertung', search: 'Spieler suchen …', players: n => `${n} Mitspieler`, from: 'aus allen Tipprunden', me: (r, p) => `Du bist auf Platz <b>${r}</b> mit ${p} Punkten`, at: t => `Stand ${t} Uhr`, rank: 'Pl.', player: 'Spieler', exact: 'Exakt', exactT: 'Exakte Ergebnisse', win: 'Sieger', winT: 'Richtiger Sieger', bonus: 'Bonus', tips: 'Tipps', you: 'Du', none: 'Kein Mitspieler mit diesem Namen gefunden.', empty: 'Noch keine Mitspieler in dieser Wertung.', group: 'Wertung' },
    en: { loc: 'en-GB', err: 'The leaderboard could not be loaded.', retry: 'The leaderboard could not be loaded right now. Trying again in a minute.', tour: 'Tournament', pts: 'points', overall: 'Overall', search: 'Search player …', players: n => `${n} players`, from: 'from all leagues', me: (r, p) => `You are <b>${r}${[11,12,13].includes(r % 100) ? 'th' : ({1:'st',2:'nd',3:'rd'})[r % 10] || 'th'}</b> with ${p} points`, at: t => `updated ${t}`, rank: 'Pos', player: 'Player', exact: 'Exact', exactT: 'Exact scores', win: 'Winner', winT: 'Correct winner', bonus: 'Bonus', tips: 'Picks', you: 'You', none: 'No player with that name.', empty: 'No players in this ranking yet.', group: 'Ranking' },
    nl: { loc: 'nl-NL', err: 'De ranglijst kon niet worden geladen.', retry: 'De ranglijst kon nu niet worden geladen. Over een minuut opnieuw.', tour: 'Toernooi', pts: 'punten', overall: 'Totaalklassement', search: 'Speler zoeken …', players: n => `${n} deelnemers`, from: 'uit alle poules', me: (r, p) => `Je staat <b>${r}e</b> met ${p} punten`, at: t => `stand ${t} uur`, rank: 'Pl.', player: 'Speler', exact: 'Exact', exactT: 'Exacte uitslagen', win: 'Winnaar', winT: 'Juiste winnaar', bonus: 'Bonus', tips: 'Tips', you: 'Jij', none: 'Geen speler met deze naam gevonden.', empty: 'Nog geen deelnemers in dit klassement.', group: 'Klassement' } ,es:{"loc":"es-ES","err":"No se pudo cargar la clasificación.","retry":"Ahora mismo no se ha podido cargar la clasificación. Lo intentamos de nuevo en un minuto.","tour":"Torneo","pts":"puntos","overall":"General","search":"Buscar jugador…","players":n => `${n} jugadores`,"from":"de todas las ligas","me":(r, p) => `Vas <b>${r}.º</b> con ${p} puntos`,"at":t => `actualizado ${t}`,"rank":"Pos.","player":"Jugador","exact":"Exactos","exactT":"Resultados exactos","win":"Ganador","winT":"Ganador acertado","bonus":"Extra","tips":"Pronós.","you":"Tú","none":"Ningún jugador con ese nombre.","empty":"Todavía no hay jugadores en este ranking.","group":"Ranking"},fr:{"loc":"fr-FR","err":"Impossible de charger le classement.","retry":"Impossible de charger le classement pour le moment. Nouvel essai dans une minute.","tour":"Tournoi","pts":"points","overall":"Général","search":"Chercher un joueur…","players":n => `${n} joueurs`,"from":"toutes ligues confondues","me":(r, p) => `Vous êtes <b>${r === 1 ? '1er' : r + 'e'}</b> avec ${p} points`,"at":t => `mis à jour ${t}`,"rank":"Rang","player":"Joueur","exact":"Exacts","exactT":"Scores exacts","win":"Vainq.","winT":"Bon vainqueur","bonus":"Bonus","tips":"Pronos","you":"Vous","none":"Aucun joueur à ce nom.","empty":"Aucun joueur dans ce classement pour l’instant.","group":"Classement"}
  }[LG] || null; const X = TX || {};
  let tours = [], tid = null, mode = 'tour', rows = [], q = '', me = '', at = null;

  async function init() {
    if (!sb) { box.innerHTML = `<p class="note">${X.err}</p>`; return; }
    try {
      const t = await sb.from('tournaments').select('id,name,starts_on,ends_on').order('starts_on');
      tours = t.data || [];
      const run = tours.find(x => x.starts_on <= today && x.ends_on >= today);
      const past = tours.filter(x => x.starts_on <= today);
      const cur = run || past[past.length - 1] || tours[0];
      tid = cur ? cur.id : null;
      const s = await sb.auth.getSession();
      const uid = s && s.data && s.data.session && s.data.session.user && s.data.session.user.id;
      if (uid) { const p = await sb.from('profiles').select('display_name').eq('id', uid).maybeSingle(); me = (p.data && p.data.display_name) || ''; }
    } catch (e) {}
    await load();
    setInterval(() => { if (!document.hidden) load(); }, 60000);
  }

  async function load() {
    const r = await sb.rpc('leaderboard', mode === 'tour' && tid ? { p_tournament: tid } : {});
    if (r.error) { if (!rows.length) box.innerHTML = `<p class="note">${X.retry}</p>`; return; }
    rows = r.data || []; at = new Date(); render();
  }

  function render() {
    const tName = (tours.find(x => x.id === tid) || {}).name || X.tour;
    const f = q.trim().toLowerCase();
    const list = f ? rows.filter(x => String(x.display_name || '').toLowerCase().includes(f)) : rows;
    const meRow = me && rows.find(x => x.display_name === me);
    const pod = !f && rows.length >= 3 && rows[0].points > 0
      ? `<ol class="lb-pod">${[1, 0, 2].map(i => { const x = rows[i]; return `<li class="p${i + 1}"><i>${x.rank}</i><b>${esc(x.display_name)}</b><span>${x.points} ${X.pts}</span></li>`; }).join('')}</ol>` : '';
    const body = list.map(x => `<tr${x.display_name === me ? ' class="me"' : ''}><td class="r">${x.rank}.</td><td class="n">${esc(x.display_name)}${x.display_name === me ? ` <em>${X.you}</em>` : ''}</td><td class="r hm">${x.exact_hits || 0}</td><td class="r hm">${x.winner_hits || 0}</td><td class="r hm">${x.bonus_points || 0}</td><td class="r hm">${x.tips || 0}</td><td class="r p">${x.points}</td></tr>`).join('');
    box.innerHTML = `<div class="lb-bar"><div class="lb-sw" role="group" aria-label="${X.group}">
        <button type="button" data-m="tour" class="${mode === 'tour' ? 'on' : ''}">${esc(tName)}</button>
        <button type="button" data-m="all" class="${mode === 'all' ? 'on' : ''}">${X.overall}</button></div>
      <input type="search" id="lbQ" placeholder="${X.search}" value="${esc(q)}" aria-label="${X.search}"></div>
      <p class="lb-meta"><b>${X.players(rows.length)}</b> ${X.from}${meRow ? ` · ${X.me(meRow.rank, meRow.points)}` : ''}${at ? ` · ${X.at(at.toLocaleTimeString(X.loc, { hour: '2-digit', minute: '2-digit' }))}` : ''}</p>
      ${pod}
      ${list.length ? `<div class="kt-scroll"><table class="kt-tab-t lb-t"><thead><tr><th class="r">${X.rank}</th><th>${X.player}</th><th class="r hm" title="${X.exactT}">${X.exact}</th><th class="r hm" title="${X.winT}">${X.win}</th><th class="r hm">${X.bonus}</th><th class="r hm">${X.tips}</th><th class="r">${X.pts.charAt(0).toUpperCase() + X.pts.slice(1)}</th></tr></thead><tbody>${body}</tbody></table></div>`
        : `<p class="note">${f ? X.none : X.empty}</p>`}`;
    box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (mode !== b.dataset.m) { mode = b.dataset.m; load(); } });
    const inp = box.querySelector('#lbQ');
    inp.oninput = () => { q = inp.value; const pos = inp.selectionStart; render(); const n = box.querySelector('#lbQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
  }

  init();
})();
