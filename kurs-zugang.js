/* Darts-Akademie Vollkurs – Kauf und Zugang (Verkäufer: Marvin Rembrink, Bezahlung über Stripe)
   - Kostenlos: Einstufungstest, Stufe 1 (Tag 1–20) und der erste Tag jeder weiteren Stufe (21, 41, 61, 81). Alles im Lehrplan-JSON.
   - Vollkurs: die übrigen 76 Tage liefert nach dem Kauf der Worker darts-kurs (Cloudflare) – sie stehen nicht im Repo.
   - Zugang: Zugangscode (ET-XXXX-XXXX-XXXX, im Browser gespeichert) und/oder dartsaktuell-Konto (Supabase-Anmeldung).
   - Einführungspreis 29,99 € bis 31.12.2026 23:59 (Berlin), danach 99 € – Preis kommt vom Build (data-Attribut) und wird
     hier nach Datum nachgezogen; den Zahlungslink wählt der Worker serverseitig nach Datum.
   Seiten: /darts-kurs/ (über kurs.js), /darts-kurs/danke/, /darts-kurs/zugang/, Angebotsboxen auf anderen Seiten. */
(() => {
  'use strict';
  const API = window.DARTS_KURS_API || 'https://darts-kurs.einstellungstest-app.workers.dev';
  const K_CODE = 'darts_kurs_zugang', K_PEND = 'darts_kurs_kauf', K_INH = 'darts_kurs_inhalt';
  const LAUNCH_END = Date.UTC(2026, 11, 31, 23, 0, 0);
  const CODE_RE = /^ET-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* voll/privat */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* */ } }
  };
  const launch = () => Date.now() < LAUNCH_END;
  const price = () => launch() ? { eur: '29,99', launch: true } : { eur: '99,00', launch: false };
  const priceLine = () => launch()
    ? '<b>Einführungspreis 29,99 €</b> bis 31.12.2026, danach 99 €'
    : '<b>99,00 €</b>';
  const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const newCode = () => {
    const b = new Uint8Array(12); crypto.getRandomValues(b);
    const s = [...b].map(x => ALPH[x % 32]).join('');
    return `ET-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
  };
  const code = () => { const c = ls.get(K_CODE); return c && CODE_RE.test(c.code) ? c.code : null; };
  const setCode = c => { ls.set(K_CODE, { code: c, t: Date.now() }); };

  // Zählt wie track.js (eigene Besucherzählung der Seite, keine Cookies): /klick/kurs-…
  function countClick(what) {
    try {
      const C = window.DARTS_CONFIG; if (!C || location.hostname !== 'dartsaktuell.com' || navigator.webdriver) return;
      fetch(C.supabaseUrl + '/rest/v1/rpc/track_view', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey }, body: JSON.stringify({ p_path: '/klick/kurs-' + what, p_ref: location.pathname.slice(0, 60) }) }).catch(() => {});
    } catch (e) { /* */ }
  }

  /* ---------- Supabase-Anmeldung (gleiche Sitzung wie Tippspiel/Kurs-Sync) ---------- */
  function sb() {
    const C = window.DARTS_CONFIG || {};
    if (window.DARTS_SB) return window.DARTS_SB;
    if (!C.supabaseUrl || !window.supabase) return null;
    try { window.DARTS_SB = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey); return window.DARTS_SB; } catch (e) { return null; }
  }
  async function token() {
    const c = sb(); if (!c) return null;
    try { const { data } = await c.auth.getSession(); return data.session ? data.session.access_token : null; } catch (e) { return null; }
  }
  async function call(path, body, method = 'POST') {
    const t = await token();
    const headers = { 'content-type': 'application/json' };
    if (t) headers.authorization = 'Bearer ' + t;
    const res = await fetch(API + path, { method, headers, body: method === 'POST' ? JSON.stringify(body || {}) : undefined });
    let j = {}; try { j = await res.json(); } catch (e) { /* */ }
    return { status: res.status, ...j };
  }

  /* ---------- Kurs-Inhalte ---------- */
  const cached = () => { const c = ls.get(K_INH); return c && Array.isArray(c.tage) && c.tage.length ? c : null; };
  /** Holt die Vollkurs-Tage (Code oder Konto). null = kein Zugang; 'offline' = Netz weg (Cache behalten). */
  async function inhalt() {
    try {
      const r = await call('/inhalt', { code: code() || undefined });
      if (r.ok && Array.isArray(r.tage)) {
        if (r.code && CODE_RE.test(r.code) && !code()) setCode(r.code);
        ls.set(K_INH, { v: r.v, at: Date.now(), tage: r.tage });
        return r.tage;
      }
      if (r.status === 403) { ls.del(K_INH); if (r.error === 'kein-kauf') ls.del(K_CODE); return null; }
      return 'offline';
    } catch (e) { return 'offline'; }
  }
  const hasAccess = () => !!(code() || cached());

  /* ---------- Kaufen ---------- */
  function buy(q) {
    const c = newCode();
    ls.set(K_PEND, { code: c, t: Date.now(), q });
    countClick('kaufen-' + (q || 'kurs'));
    location.href = `${API}/kaufen?code=${encodeURIComponent(c)}&q=${encodeURIComponent(q || 'kurs')}${window.DARTS_KURS_TEST ? '&test=1' : ''}`;
  }

  const LEGAL = `<p class="kz-legal">Einmalzahlung, Endpreis, kein Abo. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Verkäufer: Marvin Rembrink, Berlin. Bezahlt wird auf der sicheren Seite von Stripe (Shopname dort und auf dem Kontoauszug: „Einstellungstest App“). Zugang sofort und unbegrenzt, auf allen Geräten. 14 Tage Widerrufsrecht. <a href="/darts-kurs/kaufbedingungen/">Kaufbedingungen und Widerrufsbelehrung</a></p>`;
  const FEATURES = ['Alle 100 Trainingstage in 5 Stufen: Lektionen, Fehlerbilder, 6–8 Drills pro Tag, Challenges', 'Stufentests mit Board-Vergleich und Urkunden, Abschlusstest an Tag 100 mit Zertifikat', 'Checkout-Trainer: alle Finishes von 2 bis 170 üben, mit Standardweg', 'Trainingsplan deiner Stufe zum Ausdrucken (PDF), mit Feldern für deine Ergebnisse', 'Mentaltraining, Matchsimulationen, Druck- und Doppel-Training ab Stufe 2'];

  /** Angebotsbox (Kursseite, Paywall). q = Zählquelle. */
  function offerHtml(q, opts = {}) {
    const p = price();
    return `<div class="kz-offer${opts.compact ? ' kz-compact' : ''}">
      ${opts.title === false ? '' : `<p class="kz-eyebrow">Darts-Akademie Vollkurs</p><h3 class="kz-h">${esc(opts.title || 'Alle 100 Tage freischalten')}</h3>`}
      ${opts.compact ? '' : `<ul class="kz-list">${FEATURES.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`}
      <p class="kz-price" data-kz-price>${priceLine()}</p>
      <button type="button" class="k-btn k-big kz-buy" data-kz="buy" data-q="${esc(q)}">Vollkurs freischalten · ${p.eur} €</button>
      ${LEGAL}
      <p class="kz-have"><a href="/darts-kurs/zugang/" data-social="kurs-zugang">Schon gekauft? Zugangscode eingeben</a></p>
    </div>`;
  }

  /* ---------- Checkout-Trainer (Vollkurs) ---------- */
  const BOGEY = new Set([169, 168, 166, 165, 163, 162, 159]);
  function parseDart(tok) {
    tok = tok.trim().toUpperCase().replace(/^S(?=\d)/, '');
    if (tok === 'BULL' || tok === 'BULLSEYE' || tok === 'DB' || tok === 'D25' || tok === '50') return { v: 50, dbl: true, l: 'Bull' };
    if (tok === '25' || tok === 'SB' || tok === 'OUTER') return { v: 25, dbl: false, l: '25' };
    let m = tok.match(/^([DT])(\d{1,2})$/);
    if (m) { const n = +m[2]; if (n < 1 || n > 20) return null; return { v: n * (m[1] === 'D' ? 2 : 3), dbl: m[1] === 'D', l: m[1] + n }; }
    m = tok.match(/^(\d{1,2})$/);
    if (m) { const n = +m[1]; if (n < 1 || n > 20) return null; return { v: n, dbl: false, l: String(n) }; }
    return null;
  }
  function checkRoute(score, text) {
    const toks = String(text || '').split(/[\s,;+]+/).filter(Boolean);
    if (!toks.length) return { ok: false, msg: 'Gib deinen Weg ein, z. B. „T20 T19 D12“.' };
    if (toks.length > 3) return { ok: false, msg: 'Höchstens drei Darts pro Aufnahme.' };
    const d = toks.map(parseDart);
    if (d.some(x => !x)) return { ok: false, msg: 'Schreibweise: 20 (Single), T20 (Triple), D20 (Doppel), 25, Bull.' };
    const sum = d.reduce((a, x) => a + x.v, 0);
    if (sum !== score) return { ok: false, msg: `Dein Weg ergibt ${sum}, gesucht sind ${score}.` };
    if (!d[d.length - 1].dbl) return { ok: false, msg: 'Der letzte Dart muss ein Doppel (oder Bull) sein.' };
    return { ok: true, darts: d.length };
  }
  function trainerHtml() {
    return `<div class="kz-co" data-kz-co><p class="kz-eyebrow">Checkout-Trainer</p><h3 class="kz-h">Welcher Weg checkt <span data-co-score>…</span>?</h3>
      <p class="kz-small">Schreib deinen Weg (z. B. <b>T20 T19 D12</b>), Enter prüft. Danach siehst du den Standardweg aus der <a href="/checkout-rechner/">Checkout-Tabelle</a>. Bereich: <select data-co-range aria-label="Bereich"><option value="2-40">2–40</option><option value="41-100" selected>41–100</option><option value="101-130">101–130</option><option value="131-170">131–170</option><option value="2-170">alle</option></select></p>
      <form data-co-form class="kz-row"><label class="k-vh" for="coIn">Dein Weg</label><input id="coIn" data-co-in autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="z. B. T20 T19 D12"><button class="k-btn" type="submit">Prüfen</button><button class="k-btn k-ghost" type="button" data-co-next>Nächste Zahl</button></form>
      <p class="kz-fb" data-co-fb aria-live="polite"></p><p class="kz-small" data-co-stat></p></div>`;
  }
  function mountTrainer(box) {
    if (!box || box.dataset.on) return; box.dataset.on = '1';
    const T = window.DARTS_CHECKOUTS || {};
    let score = 0, tries = 0, solved = 0, first = 0;
    const $ = s => box.querySelector(s);
    const next = () => {
      const [a, b] = $('[data-co-range]').value.split('-').map(Number);
      do score = a + Math.floor(Math.random() * (b - a + 1)); while (BOGEY.has(score) || score < 2);
      $('[data-co-score]').textContent = score; $('[data-co-in]').value = ''; $('[data-co-fb]').textContent = ''; tries = 0;
    };
    $('[data-co-form]').addEventListener('submit', e => {
      e.preventDefault();
      const r = checkRoute(score, $('[data-co-in]').value); tries++;
      const std = T[score] ? T[score].join(' ') : '';
      if (r.ok) { solved++; if (tries === 1) first++; $('[data-co-fb]').innerHTML = `✓ Richtig – ${r.darts} Dart${r.darts > 1 ? 's' : ''}.${std ? ` Standardweg: <b>${esc(std)}</b>` : ''}`; }
      else $('[data-co-fb]').innerHTML = `${esc(r.msg)}${tries >= 2 && std ? ` Tipp: <b>${esc(std)}</b>` : ''}`;
      $('[data-co-stat]').textContent = `Heute: ${solved} gelöst, ${first} davon im ersten Versuch.`;
    });
    $('[data-co-next]').addEventListener('click', next);
    $('[data-co-range]').addEventListener('change', next);
    next();
  }

  /* ---------- Trainingsplan zum Ausdrucken (Vollkurs) ---------- */
  function printPlan(K, stufeN, nameOf) {
    const tage = K.tage.filter(t => t.stufe === stufeN && !t.locked);
    const st = K.stufen.find(s => s.n === stufeN) || { name: '' };
    const goal = (inp, z) => { if (!inp || !z) return ''; const n = z.normal; return inp.typ === 'darts' ? `max. ${n} Darts` : inp.typ === 'prozent' ? `${n} %` : inp.typ === 'treffer' ? `${n} von ${inp.von}` : inp.typ === 'punkte' ? `${n} Punkte` : ''; };
    const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const html = `<div class="kz-plan"><h1>Trainingsplan Stufe ${stufeN}: ${esc(st.name)}</h1><p class="kz-plan-sub">Darts-Akademie · dartsaktuell.com/darts-kurs/${nameOf ? ' · ' + esc(nameOf) : ''}</p>
      ${st.meilenstein ? `<p><b>Meilenstein:</b> ${esc(st.meilenstein)}</p>` : ''}
      ${tage.map(t => `<section class="kz-plan-day"><h2>Tag ${t.tag}: ${esc(t.titel)} <small>ca. ${t.minuten} Min.</small></h2>
        <p><b>Aufwärmen:</b> ${esc(t.aufwaermen && t.aufwaermen.text || '')}</p>
        <table><thead><tr><th>Drill</th><th>Ziel (normal)</th><th>Ergebnis</th></tr></thead><tbody>
        ${(t.drills || []).filter(d => d.prio !== 3).map(d => `<tr><td><b>${esc(d.titel)}</b> (${d.minuten} Min.)<br><span>${esc(strip(d.wie)).slice(0, 220)}</span></td><td>${esc(goal(d.eingabe, d.ziel))}</td><td class="kz-blank"></td></tr>`).join('')}
        ${t.challenge ? `<tr><td><b>Challenge: ${esc(t.challenge.titel)}</b></td><td>${t.challenge.medaillen ? `Gold ${esc(String(t.challenge.medaillen.gold))}` : ''}</td><td class="kz-blank"></td></tr>` : ''}
        </tbody></table><p class="kz-plan-note">Datum: ________ Notiz: ______________________________________</p></section>`).join('')}</div>`;
    let p = document.getElementById('k-print'); if (!p) { p = document.createElement('div'); p.id = 'k-print'; document.body.appendChild(p); }
    p.innerHTML = html;
    document.documentElement.classList.add('k-printing');
    const done = () => { document.documentElement.classList.remove('k-printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1500);
  }

  /* ---------- Klicks (überall, wo kurs-zugang.js läuft) ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-kz]');
    if (!b) return;
    if (b.dataset.kz === 'buy') { e.preventDefault(); buy(b.dataset.q || 'kurs'); }
  });
  // Preis nach Datum nachziehen (Seiten, die vor dem 1.1.2027 gebaut wurden)
  const fixPrices = () => { if (launch()) return; document.querySelectorAll('[data-kz-price]').forEach(el => { el.innerHTML = priceLine(); }); document.querySelectorAll('[data-kz="buy"]').forEach(el => { el.textContent = el.textContent.replace('29,99', '99,00'); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixPrices); else fixPrices();

  /* ---------- Danke-Seite ---------- */
  async function danke(el) {
    const q = new URLSearchParams(location.search);
    const session = q.get('session_id') || '';
    const pend = ls.get(K_PEND);
    // Kauf in einem anderen Browser begonnen (z. B. Banking-App): neuer Code, der Kauf zieht zu diesem Code um.
    const c = pend && CODE_RE.test(pend.code) ? pend.code : newCode();
    if (!/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(session)) { el.innerHTML = `<div class="k-card"><p><b>Hier fehlt die Zahlungsbestätigung.</b> Wenn du bezahlt hast, gib deinen Zugangscode ein oder melde dich bei uns.</p><a class="k-btn" href="/darts-kurs/zugang/">Zugangscode eingeben</a></div>`; return; }
    el.innerHTML = '<div class="k-card k-loading" aria-busy="true"><span class="k-spin" aria-hidden="true"></span> Zahlung wird geprüft …</div>';
    let r = { ok: false };
    for (let i = 0; i < 4 && !r.ok; i++) {
      if (i) await new Promise(res => setTimeout(res, 2500 * i));
      try { r = await call('/freischalten', { session, code: c }); } catch (e) { r = { ok: false, error: 'netz' }; }
      if (r.status === 400 || r.status === 429) break;
    }
    if (!r.ok) {
      el.innerHTML = `<div class="k-card"><h2 class="k-h">Die Freischaltung hat noch nicht geklappt</h2><p>${r.error === 'nicht-bezahlt' ? 'Die Zahlung ist noch nicht bestätigt (bei manchen Zahlungsarten kann das etwas dauern).' : 'Wir erreichen den Server gerade nicht.'} Lade die Seite in ein paar Minuten neu – dein Kauf geht nicht verloren.</p>
        <p>Dein Zugangscode für diesen Kauf: <b class="kz-code">${esc(c)}</b> – bitte notieren. Klappt es nicht, schreib an <a href="mailto:einstellungstest.app@gmail.com?subject=Darts-Akademie%20Freischaltung">einstellungstest.app@gmail.com</a> mit diesem Code.</p>
        <button type="button" class="k-btn" onclick="location.reload()">Erneut prüfen</button></div>`;
      ls.set(K_PEND, { code: c, t: Date.now() });
      return;
    }
    setCode(c); ls.del(K_PEND); ls.del(K_INH);
    countClick('gekauft');
    el.innerHTML = `<div class="k-card kz-done"><p class="kz-eyebrow">Danke für deinen Kauf</p><h2 class="k-h">Der Vollkurs ist freigeschaltet</h2>
      <p>Dein Zugangscode:</p><p class="kz-code kz-code-big" id="kzCode">${esc(c)}</p>
      <div class="kz-row"><button type="button" class="k-btn k-ghost k-sm" data-copy>Code kopieren</button><button type="button" class="k-btn k-ghost k-sm" data-save>Als Datei speichern</button></div>
      <p class="kz-small">Bewahre den Code auf: Damit öffnest du den Kurs auf jedem Gerät („Schon gekauft? Zugangscode eingeben“). Die Zahlungsbestätigung kommt per E-Mail von Stripe.</p>
      <div data-konto>${r.konto ? '<p class="kz-ok">✓ Der Kurs ist auch mit deinem dartsaktuell-Konto verknüpft – einfach anmelden, auf jedem Gerät.</p>' : '<p class="kz-small">Tipp: Melde dich mit deinem dartsaktuell-Konto an und verknüpfe den Kauf – dann brauchst du den Code nicht mehr. <a href="/darts-kurs/zugang/#konto">Konto verknüpfen</a></p>'}</div>
      <a class="k-btn k-big" href="/darts-kurs/#heute">Weiter zum Kurs</a></div>`;
    el.querySelector('[data-copy]').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(c); el.querySelector('[data-copy]').textContent = 'Kopiert ✓'; };
    el.querySelector('[data-save]').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([`Darts-Akademie Vollkurs (dartsaktuell.com)\nZugangscode: ${c}\nKurs: https://dartsaktuell.com/darts-kurs/\nCode eingeben: https://dartsaktuell.com/darts-kurs/zugang/\nVerkäufer: Marvin Rembrink, Torstraße 37, 10119 Berlin\n`], { type: 'text/plain' })); a.download = 'darts-akademie-zugangscode.txt'; a.click(); };
    history.replaceState(null, '', location.pathname);
  }

  /* ---------- Zugang-Seite: Code eingeben, Konto verknüpfen ---------- */
  async function zugang(el) {
    const c = code();
    const t = await token();
    let st = { login: !!t, konto: false };
    if (t) { try { st = await call('/status', null, 'GET'); } catch (e) { /* */ } }
    if (st.konto && st.code && !c) setCode(st.code);
    const cur = code();
    el.innerHTML = `<div class="k-card"><h2 class="k-h" id="code">Zugangscode eingeben</h2>
        ${cur ? `<p class="kz-ok">✓ In diesem Browser ist der Vollkurs freigeschaltet (Code <b class="kz-code">${esc(cur)}</b>).</p><a class="k-btn" href="/darts-kurs/#heute">Zum Kurs</a>` : `<form data-kz-form class="kz-row"><label class="k-vh" for="kzIn">Zugangscode</label><input id="kzIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ET-XXXX-XXXX-XXXX" maxlength="17"><button class="k-btn" type="submit">Freischalten</button></form><p class="kz-fb" data-kz-fb aria-live="polite"></p>`}
      </div>
      <div class="k-card" id="konto"><h2 class="k-h">Mit dartsaktuell-Konto</h2>
        ${!st.login ? `<p>Melde dich mit dem Konto vom Darts-Tippspiel an. Ist dein Kauf verknüpft, ist der Kurs auf jedem Gerät sofort freigeschaltet – ohne Code.</p><a class="k-btn k-ghost" href="/darts-tippspiel/tippabgabe/#login">Anmelden</a>`
        : st.konto ? '<p class="kz-ok">✓ Dein Konto ist mit dem Vollkurs verknüpft.</p>'
        : cur ? '<p>Du bist angemeldet. Verknüpfe den Kauf mit deinem Konto, dann bist du auf jedem Gerät freigeschaltet.</p><button type="button" class="k-btn" data-link>Kauf mit meinem Konto verknüpfen</button><p class="kz-fb" data-link-fb aria-live="polite"></p>'
        : '<p>Du bist angemeldet, mit deinem Konto ist aber noch kein Kauf verknüpft. Gib oben deinen Zugangscode ein oder kaufe den Vollkurs.</p>'}
      </div>
      <p class="kz-small">Code verloren? Schreib an <a href="mailto:einstellungstest.app@gmail.com?subject=Darts-Akademie%20Zugangscode">einstellungstest.app@gmail.com</a> mit der E-Mail-Adresse, mit der du bei Stripe bezahlt hast.</p>`;
    const f = el.querySelector('[data-kz-form]');
    if (f) f.addEventListener('submit', async e => {
      e.preventDefault();
      const v = el.querySelector('#kzIn').value.trim().toUpperCase().replace(/\s+/g, '').replace(/^ET(?!-)/, 'ET-').replace(/^(ET-[A-Z0-9]{4})(?!-)([A-Z0-9])/, '$1-$2').replace(/^(ET-[A-Z0-9]{4}-[A-Z0-9]{4})(?!-)([A-Z0-9])/, '$1-$2');
      const fb = el.querySelector('[data-kz-fb]');
      if (!CODE_RE.test(v)) { fb.textContent = 'Der Code sieht so aus: ET-XXXX-XXXX-XXXX.'; return; }
      fb.textContent = 'Wird geprüft …';
      try {
        const r = await call('/inhalt', { code: v });
        if (r.ok) { setCode(v); ls.set(K_INH, { v: r.v, at: Date.now(), tage: r.tage }); countClick('code-ok'); fb.innerHTML = '✓ Freigeschaltet. <a href="/darts-kurs/#heute">Weiter zum Kurs</a>'; if (t) call('/verknuepfen', { code: v }).catch(() => {}); }
        else fb.textContent = r.status === 429 ? 'Zu viele Versuche – bitte in ein paar Minuten noch einmal.' : 'Zu diesem Code finden wir keinen Kauf. Bitte prüf die Schreibweise.';
      } catch (err) { fb.textContent = 'Keine Verbindung – bitte gleich noch einmal.'; }
    });
    const l = el.querySelector('[data-link]');
    if (l) l.addEventListener('click', async () => {
      const fb = el.querySelector('[data-link-fb]');
      const r = await call('/verknuepfen', { code: code() }).catch(() => ({}));
      fb.textContent = r.ok ? '✓ Verknüpft. Ab jetzt reicht die Anmeldung.' : 'Das hat nicht geklappt – bitte später noch einmal.';
    });
  }

  window.DartsKursZugang = { API, price, priceLine, offerHtml, code, hasAccess, cached, inhalt, buy, trainerHtml, mountTrainer, printPlan, checkRoute, countClick };
  const d = document.getElementById('kz-danke'); if (d) danke(d);
  const z = document.getElementById('kz-zugang'); if (z) zugang(z);
})();
