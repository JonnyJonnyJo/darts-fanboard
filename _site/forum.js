// Forum (22.12.2026): ein Skript für beide Foren. <div id="forum" data-board="feedback|tippspiel">
// Lesen ohne Anmeldung, Schreiben mit dem Tippspiel-Konto (Supabase). Admins: Status, Anpinnen, Ausblenden.
(() => {
  const root = document.getElementById('forum'); if (!root) return;
  const BOARD = root.dataset.board, FB = BOARD === 'feedback';
  const CFG = window.DARTS_CONFIG || {};
  const sb = window.supabase && CFG.supabaseUrl ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
  const T = {
    newT: FB ? 'Neuer Vorschlag' : 'Neues Thema', title: FB ? 'Was sollen wir verbessern?' : 'Titel', body: FB ? 'Beschreib deinen Vorschlag – je genauer, desto besser.' : 'Dein Beitrag',
    send: 'Veröffentlichen', reply: 'Antworten', replyPh: 'Deine Antwort …', back: '← Alle Themen', empty: FB ? 'Noch keine Vorschläge – schreib den ersten!' : 'Noch keine Themen – starte die erste Diskussion!',
    login: 'Zum Mitschreiben anmelden', loginTxt: 'Mitlesen kann jeder. Zum Schreiben brauchst du dein kostenloses Tippspiel-Konto (Google oder Login-Link per E-Mail).',
    noProfile: 'Leg im Tippspiel zuerst deinen Spielernamen fest, dann kannst du hier schreiben.', toProfile: 'Spielernamen festlegen',
    del: 'Löschen', delQ: 'Diesen Beitrag wirklich löschen?', hide: 'Ausblenden', show: 'Wieder zeigen', pin: 'Anpinnen', unpin: 'Lösen', pinned: '📌 Angepinnt', hiddenL: 'ausgeblendet',
    replies: n => n === 1 ? '1 Antwort' : `${n} Antworten`, votes: 'Daumen hoch', sortNew: 'Neueste', sortTop: 'Beliebteste',
    st: { offen: 'Offen', geplant: 'Geplant', umgesetzt: 'Umgesetzt ✓', abgelehnt: 'Abgelehnt' }, err: 'Das hat nicht geklappt: ', load: 'Lädt …', report: 'Melden',
    rules: 'Bitte freundlich bleiben: keine Beleidigungen, keine Werbung, keine persönlichen Daten. Beiträge, die dagegen verstoßen, werden entfernt.'
  };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = d => { const t = new Date(d), s = (Date.now() - t) / 1000; if (s < 60) return 'gerade eben'; if (s < 3600) return `vor ${Math.floor(s / 60)} Min.`; if (s < 86400) return `vor ${Math.floor(s / 3600)} Std.`; return t.toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: t.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined, timeZone: 'Europe/Berlin' }); };
  let user = null, profile = null, admin = false, sort = 'new', myVotes = new Set();

  async function session() {
    if (!sb) return;
    const { data } = await sb.auth.getSession(); user = data.session ? data.session.user : null;
    if (user) { const p = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle(); profile = p.data || null; admin = !!(profile && profile.is_admin); }
  }
  const loginBox = () => !user ? `<div class="fo-login"><p>${T.loginTxt}</p><button class="btn-r" type="button" data-login>${T.login}</button></div>`
    : !profile ? `<div class="fo-login"><p>${T.noProfile}</p><button class="btn-r" type="button" data-login>${T.toProfile}</button></div>` : '';
  const can = () => !!(user && profile);
  const name = r => esc((r.profiles && r.profiles.display_name) || 'Mitspieler');

  async function list() {
    if (root.dataset.title) document.title = root.dataset.title; // nach „Zurück“ aus einem Thema
    root.innerHTML = `<p class="fo-wait">${T.load}</p>`;
    if (!sb) { root.innerHTML = `<p class="fo-wait">${T.err}keine Verbindung</p>`; return; }
    let q = sb.from('forum_threads').select('id,title,body,created_at,last_at,replies,votes,status,pinned,hidden,user_id,profiles!forum_threads_user_id_fkey(display_name)').eq('board', BOARD).order('pinned', { ascending: false });
    q = sort === 'top' ? q.order('votes', { ascending: false }).order('last_at', { ascending: false }) : q.order('last_at', { ascending: false });
    const { data, error } = await q.limit(200);
    if (error) { root.innerHTML = `<p class="fo-wait">${T.err}${esc(error.message)}</p>`; return; }
    if (FB && user) { const v = await sb.from('forum_votes').select('thread_id').eq('user_id', user.id); myVotes = new Set((v.data || []).map(x => x.thread_id)); }
    const rows = (data || []).map(t => `<li class="fo-t${t.pinned ? ' pin' : ''}${t.hidden ? ' hid' : ''}"><a href="#t${t.id}">
      <span class="fo-tt">${t.pinned ? `<em>${T.pinned}</em> ` : ''}${esc(t.title)}</span>
      <span class="fo-meta">${name(t)} · ${when(t.created_at)} · ${T.replies(t.replies)}${FB ? ` · 👍 ${t.votes}` : ''}${t.hidden ? ` · ${T.hiddenL}` : ''}</span>
      ${FB ? `<span class="fo-st s-${t.status}">${T.st[t.status]}</span>` : ''}</a></li>`).join('');
    root.innerHTML = `<div class="fo-bar">${can() ? `<button class="btn-r" type="button" data-new>＋ ${T.newT}</button>` : ''}${FB ? `<div class="fo-sort"><button type="button" data-sort="new" class="${sort === 'new' ? 'on' : ''}">${T.sortNew}</button><button type="button" data-sort="top" class="${sort === 'top' ? 'on' : ''}">${T.sortTop}</button></div>` : ''}</div>
      ${loginBox()}<div id="foNew"></div>
      ${rows ? `<ul class="fo-list">${rows}</ul>` : `<p class="fo-wait">${T.empty}</p>`}<p class="fo-rules">${T.rules}</p>`;
  }

  function newForm() {
    const box = document.getElementById('foNew'); if (!box) return;
    box.innerHTML = `<form class="fo-form" data-form="thread"><input name="title" maxlength="120" required minlength="3" placeholder="${esc(T.title)}"><textarea name="body" rows="5" maxlength="4000" required placeholder="${esc(T.body)}"></textarea><button class="btn-r" type="submit">${T.send}</button><small class="fo-msg" aria-live="polite"></small></form>`;
    box.querySelector('input').focus();
  }

  async function thread(id) {
    root.innerHTML = `<p class="fo-wait">${T.load}</p>`;
    const [t, p] = await Promise.all([
      sb.from('forum_threads').select('*,profiles!forum_threads_user_id_fkey(display_name)').eq('id', id).eq('board', BOARD).maybeSingle(),
      sb.from('forum_posts').select('*,profiles!forum_posts_user_id_fkey(display_name)').eq('thread_id', id).order('created_at')]);
    if (!t.data) { root.innerHTML = `<p><a href="#">${T.back}</a></p><p class="fo-wait">${T.err}Thema nicht gefunden.</p>`; return; }
    const th = t.data;
    let voted = false; if (FB && user) { const v = await sb.from('forum_votes').select('thread_id').eq('thread_id', id).eq('user_id', user.id).maybeSingle(); voted = !!v.data; }
    const own = r => user && (r.user_id === user.id);
    const tools = (r, kind) => `${own(r) || admin ? `<button type="button" class="fo-x" data-del="${kind}:${r.id}">${T.del}</button>` : ''}${admin ? `<button type="button" class="fo-x" data-hide="${kind}:${r.id}:${r.hidden ? 0 : 1}">${r.hidden ? T.show : T.hide}</button>` : ''}${user && !own(r) ? `<a class="fo-x" href="mailto:info@dartsaktuell.com?subject=${encodeURIComponent('Forum melden: ' + kind + ' ' + r.id)}">${T.report}</a>` : ''}`;
    document.title = th.title + ' – Forum | Darts aktuell';
    root.innerHTML = `<p><a href="#" class="fo-back">${T.back}</a></p>
      <article class="fo-th${th.hidden ? ' hid' : ''}"><h2>${esc(th.title)}</h2>
        <p class="fo-meta">${name(th)} · ${when(th.created_at)}${FB ? ` · <span class="fo-st s-${th.status}">${T.st[th.status]}</span>` : ''}${th.pinned ? ` · ${T.pinned}` : ''}</p>
        <div class="fo-body">${esc(th.body)}</div>
        <div class="fo-acts">${FB ? `<button type="button" class="fo-vote${voted ? ' on' : ''}" data-vote="${th.id}" ${can() ? '' : 'disabled'}>👍 ${th.votes} ${T.votes}</button>` : ''}${tools(th, 't')}
          ${admin ? `${FB ? `<select data-status="${th.id}">${Object.keys(T.st).map(k => `<option value="${k}"${k === th.status ? ' selected' : ''}>${T.st[k]}</option>`).join('')}</select>` : ''}<button type="button" class="fo-x" data-pin="${th.id}:${th.pinned ? 0 : 1}">${th.pinned ? T.unpin : T.pin}</button>` : ''}</div>
      </article>
      <ol class="fo-posts">${(p.data || []).map(r => `<li class="${r.hidden ? 'hid' : ''}"><p class="fo-meta">${name(r)} · ${when(r.created_at)}${r.hidden ? ` · ${T.hiddenL}` : ''}</p><div class="fo-body">${esc(r.body)}</div><div class="fo-acts">${tools(r, 'p')}</div></li>`).join('')}</ol>
      ${can() ? `<form class="fo-form" data-form="post" data-id="${th.id}"><textarea name="body" rows="3" maxlength="4000" required placeholder="${esc(T.replyPh)}"></textarea><button class="btn-r" type="submit">${T.reply}</button><small class="fo-msg" aria-live="polite"></small></form>` : loginBox()}`;
  }

  const route = () => { const m = location.hash.match(/^#t(\d+)$/); if (m) thread(+m[1]); else list(); };

  root.addEventListener('click', async e => {
    const b = e.target.closest('button, a'); if (!b) return;
    if (b.matches('[data-login]')) { try { localStorage.setItem('oche_next', location.pathname + location.hash); } catch (x) {} location.href = '/darts-tippspiel/tippabgabe/' + (user ? '' : '#login'); return; }
    if (b.matches('[data-new]')) return newForm();
    if (b.matches('[data-sort]')) { sort = b.dataset.sort; return list(); }
    if (b.matches('.fo-back')) { e.preventDefault(); history.pushState(null, '', location.pathname); document.title = root.dataset.title || document.title; return list(); }
    if (b.matches('[data-vote]')) { const id = +b.dataset.vote; b.disabled = true; const r = b.classList.contains('on') ? await sb.from('forum_votes').delete().eq('thread_id', id).eq('user_id', user.id) : await sb.from('forum_votes').insert({ thread_id: id }); if (r.error) alertMsg(r.error); return thread(id); }
    if (b.matches('[data-del]')) { if (!confirm(T.delQ)) return; const [k, id] = b.dataset.del.split(':'); const r = await sb.from(k === 't' ? 'forum_threads' : 'forum_posts').delete().eq('id', +id); if (r.error) return alertMsg(r.error); if (k === 't') { history.pushState(null, '', location.pathname); return list(); } return route(); }
    if (b.matches('[data-hide]')) { const [k, id, v] = b.dataset.hide.split(':'); const r = await sb.from(k === 't' ? 'forum_threads' : 'forum_posts').update({ hidden: v === '1' }).eq('id', +id); if (r.error) return alertMsg(r.error); return route(); }
    if (b.matches('[data-pin]')) { const [id, v] = b.dataset.pin.split(':'); const r = await sb.from('forum_threads').update({ pinned: v === '1' }).eq('id', +id); if (r.error) return alertMsg(r.error); return route(); }
  });
  root.addEventListener('change', async e => { const s = e.target.closest('[data-status]'); if (!s) return; const r = await sb.from('forum_threads').update({ status: s.value }).eq('id', +s.dataset.status); if (r.error) alertMsg(r.error); route(); });
  const alertMsg = err => alert(T.err + (err.message || err));
  root.addEventListener('submit', async e => {
    const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
    const btn = f.querySelector('button[type=submit]'), msg = f.querySelector('.fo-msg'); btn.disabled = true; msg.textContent = '';
    const fd = new FormData(f);
    const r = f.dataset.form === 'thread'
      ? await sb.from('forum_threads').insert({ board: BOARD, title: String(fd.get('title')).trim(), body: String(fd.get('body')).trim() }).select('id').single()
      : await sb.from('forum_posts').insert({ thread_id: +f.dataset.id, body: String(fd.get('body')).trim() });
    if (r.error) { btn.disabled = false; msg.textContent = T.err + r.error.message; return; }
    if (f.dataset.form === 'thread') location.hash = 't' + r.data.id; else thread(+f.dataset.id);
  });
  window.addEventListener('hashchange', route);
  root.dataset.title = document.title;
  session().then(route);
})();
