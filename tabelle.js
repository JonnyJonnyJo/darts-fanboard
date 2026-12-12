// Seite /darts-tippspiel/tabelle/: alle Mitspieler der Oche-Liga aus allen Tipprunden in einer Tabelle (12.12.2026)
(function () {
  const C = window.DARTS_CONFIG || {};
  const sb = window.DARTS_SB || (window.supabase && C.supabaseUrl ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey) : null);
  const box = document.getElementById('lbAll'); if (!box) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = new Date().toISOString().slice(0, 10);
  let tours = [], tid = null, mode = 'tour', rows = [], q = '', me = '', at = null;

  async function init() {
    if (!sb) { box.innerHTML = '<p class="note">Die Tabelle konnte nicht geladen werden.</p>'; return; }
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
    if (r.error) { if (!rows.length) box.innerHTML = '<p class="note">Die Tabelle konnte gerade nicht geladen werden. Neuer Versuch in einer Minute.</p>'; return; }
    rows = r.data || []; at = new Date(); render();
  }

  function render() {
    const tName = (tours.find(x => x.id === tid) || {}).name || 'Turnier';
    const f = q.trim().toLowerCase();
    const list = f ? rows.filter(x => String(x.display_name || '').toLowerCase().includes(f)) : rows;
    const meRow = me && rows.find(x => x.display_name === me);
    const pod = !f && rows.length >= 3 && rows[0].points > 0
      ? `<ol class="lb-pod">${[1, 0, 2].map(i => { const x = rows[i]; return `<li class="p${i + 1}"><i>${x.rank}</i><b>${esc(x.display_name)}</b><span>${x.points} Punkte</span></li>`; }).join('')}</ol>` : '';
    const body = list.map(x => `<tr${x.display_name === me ? ' class="me"' : ''}><td class="r">${x.rank}.</td><td class="n">${esc(x.display_name)}${x.display_name === me ? ' <em>Du</em>' : ''}</td><td class="r hm">${x.exact_hits || 0}</td><td class="r hm">${x.winner_hits || 0}</td><td class="r hm">${x.bonus_points || 0}</td><td class="r hm">${x.tips || 0}</td><td class="r p">${x.points}</td></tr>`).join('');
    box.innerHTML = `<div class="lb-bar"><div class="lb-sw" role="group" aria-label="Wertung">
        <button type="button" data-m="tour" class="${mode === 'tour' ? 'on' : ''}">${esc(tName)}</button>
        <button type="button" data-m="all" class="${mode === 'all' ? 'on' : ''}">Gesamtwertung</button></div>
      <input type="search" id="lbQ" placeholder="Spieler suchen …" value="${esc(q)}" aria-label="Spieler suchen"></div>
      <p class="lb-meta"><b>${rows.length} Mitspieler</b> aus allen Tipprunden${meRow ? ` · Du bist auf Platz <b>${meRow.rank}</b> mit ${meRow.points} Punkten` : ''}${at ? ` · Stand ${at.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr` : ''}</p>
      ${pod}
      ${list.length ? `<div class="kt-scroll"><table class="kt-tab-t lb-t"><thead><tr><th class="r">Pl.</th><th>Spieler</th><th class="r hm" title="Exakte Ergebnisse">Exakt</th><th class="r hm" title="Richtiger Sieger">Sieger</th><th class="r hm">Bonus</th><th class="r hm">Tipps</th><th class="r">Punkte</th></tr></thead><tbody>${body}</tbody></table></div>`
        : `<p class="note">${f ? 'Kein Mitspieler mit diesem Namen gefunden.' : 'Noch keine Mitspieler in dieser Wertung.'}</p>`}`;
    box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (mode !== b.dataset.m) { mode = b.dataset.m; load(); } });
    const inp = box.querySelector('#lbQ');
    inp.oninput = () => { q = inp.value; const pos = inp.selectionStart; render(); const n = box.querySelector('#lbQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
  }

  init();
})();
