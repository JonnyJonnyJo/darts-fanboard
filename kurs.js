/* Darts-Akademie – die Kurs-App auf /darts-kurs/ (Vanilla JS, Bauplan: docs/KURS-SPEC.md, Abschnitt „App-Verhalten“)
   Aufbau
   1. Hilfen, Speicher (localStorage „darts_kurs_v1“) und optionaler Sync mit dem Tippspiel-Konto (Supabase, Tabelle kurs_progress)
   2. Dartscheibe: Geometrie in mm (Board-Koordinaten: Ursprung = Bullmitte, x nach rechts, y nach OBEN), SVG, Feld-Erkennung
   3. Einstufungstest: interaktive Scheibe mit Lupe, Zoom, Nachjustieren, Tastatur; Auswertung (Schwellen siehe EINSTUFUNG)
   4. Kursplan: Tagesansicht, adaptive Regeln (siehe ADAPTIV), Stufentests, Wiederholungswoche
   5. Fortschritt: Plan-Übersicht, Serie, Medaillen, Kurven, Test-Vergleich, Urkunde (druckbar)
   Der Lehrplan kommt als JSON von window.KURS_URL ({ stufen, tage, schwaechen }). */
(() => {
  'use strict';
  const root = document.getElementById('kurs-app');
  if (!root) return;

  /* ================= 1. Hilfen ================= */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const OK_TAGS = new Set(['p', 'ul', 'ol', 'li', 'b', 'i', 'br', 'strong', 'em']);
  // Lehrplan-HTML: nur die erlaubten Tags, alle Attribute weg
  const san = h => String(h || '').replace(/<(\/?)([a-z0-9]+)[^>]*>/gi, (m, sl, t) => OK_TAGS.has(t.toLowerCase()) ? `<${sl}${t.toLowerCase()}>` : '');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const r1 = v => Math.round(v * 10) / 10;
  const mm = v => v == null || !isFinite(v) ? '–' : `${Math.round(v)} mm`;
  const isoDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fmtDate = ts => new Date(ts).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtShort = ts => new Date(ts).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, el = root) => el.querySelector(sel);

  const FOKUS = { stand: 'Stand', griff: 'Griff', zielen: 'Zielen', wurf: 'Wurf', rhythmus: 'Rhythmus', atmung: 'Atmung', gruppierung: 'Gruppierung', scoring: 'Scoring', doppel: 'Doppel', checkout: 'Checkout', bull: 'Bull', mental: 'Mentales', match: 'Matchplay', test: 'Stufentest', remedial: 'Schwächen-Training' };
  const DIFF = { leicht: 'Leicht', normal: 'Normal', schwer: 'Schwer' };
  const MEDAL = ['', 'Bronze', 'Silber', 'Gold'];
  const TAG_NAME = { tief: 'Zu tief', hoch: 'Zu hoch', links: 'Zu weit links', rechts: 'Zu weit rechts', streuung: 'Große Streuung', doppel: 'Doppel-Schwäche', t20: 'Scoring-Schwäche (T20)', druck: 'Druck', kopf: 'Konzentration & Rhythmus' };
  const ICON = {
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.6 5 10a5 5 0 0 1-10 0c0-2 1-3.7 1-3.7S9 10 10.5 10C10.5 6 12 2 12 2zm0 20a8 8 0 0 1-8-8c0-3.3 1.8-6.1 3.3-7.8l1.3 1.2C7.3 9 6 11.2 6 14a6 6 0 0 0 12 0c0-2.4-.9-4.6-2-6.3l1.6-1.1C18.9 8.5 20 11.1 20 14a8 8 0 0 1-8 8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    target: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h2v18H5zM8 4h10l-2 4 2 4H8z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.2 6.1 20.5l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 19a5 5 0 0 1-.6-10A6 6 0 0 1 18 8.6 4.5 4.5 0 0 1 17.5 19z"/></svg>'
  };
  const medalSvg = (m, size = 28) => m ? `<svg class="k-medal k-m${m}" width="${size}" height="${size}" viewBox="0 0 32 32" role="img" aria-label="${MEDAL[m]}-Medaille"><path d="M10 2h5l3 8h-5zM22 2h-5l-3 8h5z" class="k-ribbon"/><circle cx="16" cy="20" r="10"/><circle cx="16" cy="20" r="6.5" class="k-mi"/></svg>` : '';

  /* ---------- Speicher ---------- */
  const LS = 'darts_kurs_v1', VERSION = 1;
  const blank = () => ({
    v: VERSION, updated: 0, created: Date.now(),
    onboarded: false, hand: 'R', name: '',
    tests: [],          // [{ ts, ctx: 'start'|'tag'|'frei', day, dbl, d:[pt|null], t:[pt|null] }] pt = {x,y} in mm (Board-Koordinaten)
    rec: null,          // empfohlene Startstufe
    startStufe: 1, cur: 1, queue: [],
    tags: [],           // Schwächen-Tags aus dem letzten Board-Test
    days: {},           // { [tag]: { r:{id:wert}, c, diff:{id:stufe}, notiz, warm, read, done, runs, skipped, extra:[], noExtra:[], testIdx, bonus } }
    log: [],            // abgeschlossene Trainingstage (siehe finishDay)
    dates: [],          // Kalendertage mit abgeschlossenem Training (ISO)
    stufeDone: {},      // { [n]: { ts, level } }
    notice: null,       // Hinweis der adaptiven Logik für den nächsten Tag
    repeatWeek: null, draft: null
  });
  const migrate = s => {
    if (!s || typeof s !== 'object' || s.v !== VERSION) return blank();
    const b = blank();
    for (const k of Object.keys(b)) if (s[k] === undefined) s[k] = b[k];
    if (!Array.isArray(s.queue)) s.queue = [];
    return s;
  };
  let S;
  let storageOk = true;
  try { S = migrate(JSON.parse(localStorage.getItem(LS) || 'null')); } catch (e) { S = blank(); storageOk = false; }
  const save = (touch = true) => {
    if (touch) S.updated = Date.now();
    try { localStorage.setItem(LS, JSON.stringify(S)); storageOk = true; } catch (e) { if (storageOk) toast('Speichern im Browser nicht möglich (privater Modus?). Dein Fortschritt geht beim Schließen verloren.'); storageOk = false; }
    if (touch) Sync.schedule();
  };

  /* ---------- Sync mit dem Tippspiel-Konto (optional) ----------
     Gleicher Supabase-Client/gleiche Auth-Session wie tippspiel.js (window.DARTS_CONFIG, Speicher-Schlüssel des Clients).
     Tabelle public.kurs_progress (user_id = auth.uid(), RLS: nur eigene Zeile). Beim Laden gewinnt der neuere Stand (S.updated). */
  const Sync = {
    sb: null, user: null, status: 'off', at: 0, timer: 0,
    async init() {
      const C = window.DARTS_CONFIG || {};
      if (!C.supabaseUrl || !C.supabaseAnonKey || !window.supabase) { this.status = 'off'; return; }
      try {
        this.sb = window.DARTS_SB || window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey);
        if (!window.DARTS_SB) window.DARTS_SB = this.sb;
        const { data } = await this.sb.auth.getSession();
        this.user = data.session?.user || null;
        this.status = this.user ? 'ok' : 'anon';
        this.sb.auth.onAuthStateChange((_e, ses) => { const u = ses?.user || null; if ((u && u.id) !== (this.user && this.user.id)) { this.user = u; this.status = u ? 'ok' : 'anon'; if (u) this.pull(); paintSync(); } });
        if (this.user) await this.pull();
      } catch (e) { this.status = 'err'; }
      paintSync();
    },
    async pull() {
      if (!this.sb || !this.user) return;
      try {
        const { data, error } = await this.sb.from('kurs_progress').select('state,updated_at').eq('user_id', this.user.id).maybeSingle();
        if (error) throw error;
        const rs = data && data.state;
        if (rs && rs.v === VERSION && (rs.updated || 0) > (S.updated || 0)) {
          S = migrate(rs); save(false); this.at = Date.now(); this.status = 'ok';
          toast('Dein Kursstand wurde aus deinem Konto geladen.'); render();
        } else if (S.onboarded && (!rs || (S.updated || 0) > (rs.updated || 0))) await this.push();
        else { this.at = Date.now(); this.status = 'ok'; }
      } catch (e) { this.status = 'err'; }
      paintSync();
    },
    schedule() { if (!this.user) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 2500); },
    async push() {
      clearTimeout(this.timer); this.timer = 0;
      if (!this.sb || !this.user) return;
      this.status = 'saving'; paintSync();
      try {
        const { error } = await this.sb.from('kurs_progress').upsert({ user_id: this.user.id, state: S, updated_at: new Date(S.updated || Date.now()).toISOString() }, { onConflict: 'user_id' });
        if (error) throw error;
        this.status = 'ok'; this.at = Date.now();
      } catch (e) { this.status = 'err'; }
      paintSync();
    }
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && Sync.timer) Sync.push(); });
  const syncText = () => ({
    off: 'Dein Fortschritt wird in diesem Browser gespeichert.',
    anon: 'Gespeichert in diesem Browser. Mit deinem Tippspiel-Konto angemeldet, läuft dein Kurs auf jedem Gerät mit.',
    ok: `Mit deinem Konto synchronisiert${Sync.at ? ' · ' + new Date(Sync.at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : ''}`,
    saving: 'Wird mit deinem Konto synchronisiert …',
    err: 'Sync gerade nicht möglich – dein Stand ist im Browser gespeichert und wird später übertragen.'
  })[Sync.status];
  const paintSync = () => { root.querySelectorAll('[data-sync]').forEach(el => { el.textContent = syncText(); el.dataset.st = Sync.status; }); root.querySelectorAll('[data-login]').forEach(el => { el.hidden = Sync.status !== 'anon'; }); };

  /* ---------- Toast ---------- */
  let toastEl = null, toastT = 0;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'k-toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 4200);
  }

  /* ================= 2. Dartscheibe ================= */
  const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  const R = { bull: 6.35, sbull: 15.9, tIn: 99, tOut: 107, dIn: 162, dOut: 170, edge: 225 };
  const MISS_MM = 150; // ein Pfeil neben dem Board zählt in der Wertung mit 150 mm Abstand (deutlich schlechter als jeder Pfeil im Board nahe dem Ziel)
  const deg = Math.PI / 180;
  // Feld unter einem Punkt (Board-Koordinaten in mm)
  function fieldAt(x, y) {
    const r = Math.hypot(x, y);
    if (r <= R.bull) return { code: 'BULL', label: 'Bull', pts: 50 };
    if (r <= R.sbull) return { code: '25', label: '25', pts: 25 };
    if (r > R.dOut) return { code: 'OUT', label: r > R.edge ? 'Daneben' : 'Aus', pts: 0 };
    const a = ((90 - Math.atan2(y, x) / deg) % 360 + 360) % 360;      // Winkel im Uhrzeigersinn ab „oben“
    const n = ORDER[Math.floor((a + 9) / 18) % 20];
    if (r >= R.tIn && r <= R.tOut) return { code: 'T' + n, label: 'T' + n, pts: 3 * n };
    if (r >= R.dIn) return { code: 'D' + n, label: 'D' + n, pts: 2 * n };
    return { code: 'S' + n, label: 'S' + n, pts: n };
  }
  const polar = (r, idx) => { const t = (90 - idx * 18) * deg; return { x: r * Math.cos(t), y: r * Math.sin(t) }; };
  function targetCenter(code) {
    if (code === 'BULL') return { x: 0, y: 0 };
    const n = +code.slice(1), idx = ORDER.indexOf(n);
    return polar(code[0] === 'T' ? (R.tIn + R.tOut) / 2 : (R.dIn + R.dOut) / 2, idx);
  }
  const tLabel = code => code === 'BULL' ? 'Bull' : code;
  // SVG-Hilfen: Board-Punkt → SVG (y nach unten)
  const sp = (r, a) => [r * Math.sin(a * deg), -r * Math.cos(a * deg)].map(v => v.toFixed(2)).join(' ');
  const sector = (r0, r1, idx) => { const a0 = idx * 18 - 9, a1 = idx * 18 + 9; return `M${sp(r1, a0)}A${r1} ${r1} 0 0 1 ${sp(r1, a1)}L${sp(r0, a1)}A${r0} ${r0} 0 0 0 ${sp(r0, a0)}Z`; };
  function boardArt() {
    let s = `<g id="kb-art"><circle r="${R.edge}" fill="#141414"/><circle r="${R.edge - 1}" fill="none" stroke="#2a2a2a" stroke-width="2"/>`;
    ORDER.forEach((n, i) => {
      const dark = i % 2 === 0, sc = dark ? '#1c1c1c' : '#efe3c4', rc = dark ? '#d8262e' : '#0e8a4c';
      s += `<path d="${sector(R.sbull, R.tIn, i)}" fill="${sc}"/><path d="${sector(R.tIn, R.tOut, i)}" fill="${rc}"/><path d="${sector(R.tOut, R.dIn, i)}" fill="${sc}"/><path d="${sector(R.dIn, R.dOut, i)}" fill="${rc}"/>`;
    });
    s += `<circle r="${R.sbull}" fill="#0e8a4c"/><circle r="${R.bull}" fill="#d8262e"/><g fill="none" stroke="#b9b9b9" stroke-width=".7" opacity=".75">`;
    for (const r of [R.sbull, R.bull, R.tIn, R.tOut, R.dIn, R.dOut]) s += `<circle r="${r}"/>`;
    for (let i = 0; i < 20; i++) s += `<path d="M${sp(R.sbull, i * 18 - 9)}L${sp(R.dOut, i * 18 - 9)}"/>`;
    s += '</g><g fill="#f4f4f4" font-family="Oswald,Impact,sans-serif" font-size="23" font-weight="700" text-anchor="middle">';
    ORDER.forEach((n, i) => { const [x, y] = sp(197, i * 18).split(' '); s += `<text x="${x}" y="${y}" dominant-baseline="central">${n}</text>`; });
    return s + '</g></g>';
  }
  function ensureDefs() {
    if (document.getElementById('kb-art')) return;
    const d = document.createElement('div');
    d.innerHTML = `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${boardArt()}</defs></svg>`;
    document.body.appendChild(d.firstChild);
  }
  // Ziel-Hervorhebung
  function targetShape(code, cls = 'kb-tgt') {
    if (code === 'BULL') return `<circle class="${cls}" r="${R.bull}"/>`;
    const n = +code.slice(1), i = ORDER.indexOf(n);
    return code[0] === 'T' ? `<path class="${cls}" d="${sector(R.tIn, R.tOut, i)}"/>` : `<path class="${cls}" d="${sector(R.dIn, R.dOut, i)}"/>`;
  }
  // Pfeil-Marker: Doppel = Kreis, T20 = Raute (Form + Farbe, damit nicht nur die Farbe unterscheidet)
  function marker(p, kind, num, size, extra = '') {
    if (!p) return '';
    const x = p.x.toFixed(2), y = (-p.y).toFixed(2), s = size;
    const shape = kind === 'd' ? `<circle cx="${x}" cy="${y}" r="${s}"/>` : `<rect x="${(p.x - s * .85).toFixed(2)}" y="${(-p.y - s * .85).toFixed(2)}" width="${(s * 1.7).toFixed(2)}" height="${(s * 1.7).toFixed(2)}" transform="rotate(45 ${x} ${y})"/>`;
    return `<g class="kb-dart kb-${kind}${extra}">${shape}${num ? `<text x="${x}" y="${y}" font-size="${(s * 1.25).toFixed(2)}" text-anchor="middle" dominant-baseline="central">${num}</text>` : ''}</g>`;
  }

  /* ================= 3. Einstufungstest ================= */
  /* EINSTUFUNG – nachvollziehbare Schwellen (Abstände in mm vom Mittelpunkt des Zielfelds)
     Messgrößen je Ziel (5 Darts): Treffer im Zielfeld, Ø-Abstand der Darts im Board, Wertungs-Abstand (Fehlwürfe = MISS_MM),
     Streuung = RMS-Abstand der Darts von ihrem eigenen Mittelpunkt, Richtungsfehler = Mittelpunkt der Gruppe minus Ziel (dx rechts+, dy hoch+).
     Kennzahl D = Mittel der Wertungs-Abstände beider Ziele. Kalibriert per Simulation (normalverteilte Würfe auf T20):
       Ø-Abstand ≈ 50 mm ~ Average 35 · 35 mm ~ 42 · 27 mm ~ 49 · 22 mm ~ 56 · 19 mm ~ 65
     Stufe (seit 23.12. nach Treffern, nicht nach Abstand – der Abstand stufte zu gut ein, weil ein Pfeil in der S20 nur ~20 mm neben der T20 liegt):
       Punkte P = 3 × Volltreffer + 1 × „nah dran“ (gleiche Zahl bzw. beim Bull die 25, oder ≤ 15 mm vom Ziel, ohne Volltreffer) – max. 30
       P ≤ 6 → 1 · ≤ 12 → 2 · ≤ 17 → 3 · ≤ 22 → 4 · sonst 5
       Deckel nach Volltreffern (von 10): 0–1 → höchstens 2 · 2 → höchstens 3 · 3–4 → höchstens 4 · ab 5 → 5
       (Richtwert: Average 60 trifft T20 und Doppel je ~20–25 % ⇒ 2–3 Treffer von 10 ⇒ Stufe 3–4.)
       ≥ 2 Fehlwürfe neben das Board → höchstens Stufe 2
     Tags:  Richtung (tief/hoch/links/rechts), wenn der gemeinsame Richtungsfehler einer Achse ≥ 10 mm ist UND größer als sein
            Standardfehler (Streuung je Achse / √n) – sonst ist er bei 10 Darts nicht von Zufall zu unterscheiden. Pro Achse höchstens ein Tag.
            streuung: RMS-Streuung ≥ 45 mm. doppel: Doppel-Abstand ≥ 1,15 × T20-Abstand oder (0 Doppel-Treffer und Doppel-Abstand > 35 mm).
            t20: umgekehrt. */
  const LEVELS = [{ n: 5, min: 23 }, { n: 4, min: 18 }, { n: 3, min: 13 }, { n: 2, min: 7 }];
  function evalSet(code, darts) {
    const c = targetCenter(code), on = darts.filter(Boolean);
    const hits = on.filter(p => fieldAt(p.x, p.y).code === code).length;
    const num = code === 'BULL' ? null : code.slice(1);
    const near = on.filter((p, i) => { const f = fieldAt(p.x, p.y).code; if (f === code) return false; if (Math.hypot(p.x - c.x, p.y - c.y) <= 15) return true; return code === 'BULL' ? f === '25' : f.slice(1) === num && f !== 'OUT'; }).length;
    const dist = on.map(p => Math.hypot(p.x - c.x, p.y - c.y));
    const misses = darts.length - on.length;
    const mean = on.length ? dist.reduce((a, b) => a + b, 0) / on.length : null;
    const score = darts.length ? (dist.reduce((a, b) => a + b, 0) + misses * MISS_MM) / darts.length : null;
    let cx = null, cy = null, spread = null;
    if (on.length) { cx = on.reduce((a, p) => a + p.x, 0) / on.length; cy = on.reduce((a, p) => a + p.y, 0) / on.length; }
    if (on.length >= 2) spread = Math.sqrt(on.reduce((a, p) => a + (p.x - cx) ** 2 + (p.y - cy) ** 2, 0) / on.length);
    return { code, c, n: darts.length, on: on.length, hits, near, misses, mean, score, spread, cen: on.length ? { x: cx, y: cy } : null, bias: on.length ? { dx: cx - c.x, dy: cy - c.y } : null };
  }
  function evalTest(t) {
    const d = evalSet(t.dbl, t.d), tt = evalSet('T20', t.t);
    const D = (d.score + tt.score) / 2;
    const hits = d.hits + tt.hits, misses = d.misses + tt.misses;
    const near = d.near + tt.near, P = 3 * hits + near;
    let lvl = 1; for (const L of LEVELS) if (P >= L.min) { lvl = L.n; break; }
    const levelD = lvl; const why = [];
    const cap = hits <= 1 ? 2 : hits === 2 ? 3 : hits <= 4 ? 4 : 5;
    if (lvl > cap) { lvl = cap; why.push(`Mit ${hits} Volltreffer${hits === 1 ? '' : 'n'} von 10 starten wir höchstens in Stufe ${cap} – nah dran zählt, aber Treffer entscheiden.`); }
    if (misses >= 2 && lvl > 2) { lvl = 2; why.push(`${misses} Pfeile neben dem Board – erst die Konstanz, dann das Tempo.`); }
    // gemeinsamer Richtungsfehler und Streuung
    const sets = [d, tt].filter(s => s.on);
    const nOn = sets.reduce((a, s) => a + s.on, 0);
    const bias = nOn ? { dx: sets.reduce((a, s) => a + s.bias.dx * s.on, 0) / nOn, dy: sets.reduce((a, s) => a + s.bias.dy * s.on, 0) / nOn } : null;
    const all = [...t.d.filter(Boolean).map(p => [p, d.cen]), ...t.t.filter(Boolean).map(p => [p, tt.cen])];
    const spread = all.length >= 2 ? Math.sqrt(all.reduce((a, [p, c]) => a + (p.x - c.x) ** 2 + (p.y - c.y) ** 2, 0) / all.length) : null;
    const tags = [];
    if (bias && spread != null) {
      const se = (spread / Math.SQRT2) / Math.sqrt(nOn);
      if (Math.abs(bias.dy) >= 10 && Math.abs(bias.dy) > se) tags.push(bias.dy < 0 ? 'tief' : 'hoch');
      if (Math.abs(bias.dx) >= 10 && Math.abs(bias.dx) > se) tags.push(bias.dx < 0 ? 'links' : 'rechts');
    }
    if (spread != null && spread >= 45) tags.push('streuung');
    if (d.score >= tt.score * 1.15 || (d.hits === 0 && d.score > 35)) tags.push('doppel');
    if (tt.score >= d.score * 1.15 || (tt.hits === 0 && tt.score > 35)) tags.push('t20');
    return { d, t: tt, D, P, near, hits, misses, level: lvl, levelD, why, bias, spread, tags };
  }
  const de1 = v => v.toLocaleString('de-DE', { maximumFractionDigits: 1 });
  const nextLevelGap = P => { const L = [...LEVELS].reverse().find(l => P < l.min); return L ? `Bis Stufe ${L.n}: ${L.min} Punkte (jetzt ${P}).` : 'Du liegst bereits im besten Bereich.'; };
  const dirText = b => {
    if (!b) return 'keine Pfeile im Board';
    const v = Math.abs(b.dy) < 4 ? '' : `${Math.round(Math.abs(b.dy))} mm ${b.dy < 0 ? 'zu tief' : 'zu hoch'}`;
    const h = Math.abs(b.dx) < 4 ? '' : `${Math.round(Math.abs(b.dx))} mm ${b.dx < 0 ? 'links' : 'rechts'}`;
    return v || h ? [v, h].filter(Boolean).join(', ') : 'mittig';
  };

  /* ---------- interaktiver Test (Zustand in S.draft, damit ein Neuladen nichts verliert) ---------- */
  const DOUBLES = [...Array.from({ length: 20 }, (_, i) => 'D' + (i + 1)), 'BULL'];
  const VIEW_ZOOM = 250;
  let T = null; // { ctx, day, dbl, phase:'pick'|'d'|'t'|'done', d:[], t:[], sel, zoom, cur:{x,y} }
  function startTest(ctx, day) {
    const last = S.tests[S.tests.length - 1];
    T = { ctx, day: day || 0, dbl: last ? last.dbl : null, phase: 'pick', d: [], t: [], sel: null, zoom: true, cur: null };
    S.draft = T; save(false);
  }
  const tCode = () => T.phase === 't' ? 'T20' : T.dbl;
  const tArr = () => T.phase === 't' ? T.t : T.d;
  const viewBox = () => {
    if (!T.zoom) return [-240, -240, 480, 480];
    const c = targetCenter(tCode()), h = VIEW_ZOOM / 2;
    const x = clamp(c.x, -240 + h, 240 - h), y = clamp(-c.y, -240 + h, 240 - h);
    return [x - h, y - h, VIEW_ZOOM, VIEW_ZOOM];
  };
  function testHtml() {
    if (T.phase === 'pick') return `<div class="k-card k-test">
      <p class="k-eyebrow">${T.ctx === 'start' ? 'Einstufungstest · Schritt 1 von 3' : 'Board-Test'}</p>
      <h2 class="k-h">Wähle dein Doppel</h2>
      <p class="k-lead">Nimm das Doppel, das du im Spiel am liebsten checkst. Beliebt sind D16, D20 und D8. Danach wirfst du 5 Darts auf dein Doppel und 5 Darts auf die Triple 20.</p>
      <div class="k-dbl" role="group" aria-label="Doppel wählen">${DOUBLES.map(c => `<button type="button" class="k-chip${T.dbl === c ? ' on' : ''}" data-act="dbl" data-v="${c}" aria-pressed="${T.dbl === c}">${tLabel(c)}</button>`).join('')}</div>
      <div class="k-row"><button type="button" class="k-btn" data-act="phase" data-v="d"${T.dbl ? '' : ' disabled'}>Weiter mit ${T.dbl ? tLabel(T.dbl) : 'deinem Doppel'}</button>${T.ctx !== 'start' ? '<button type="button" class="k-btn k-ghost" data-act="cancelTest">Abbrechen</button>' : ''}</div>
    </div>`;
    const arr = tArr(), code = tCode(), full = arr.length >= 5;
    const stepNo = T.phase === 'd' ? 2 : 3;
    const dots = [...T.d.map((p, i) => ['d', p, i]), ...Array(5 - T.d.length).fill(['d']), ...T.t.map((p, i) => ['t', p, i]), ...Array(5 - T.t.length).fill(['t'])];
    return `<div class="k-card k-test">
      <p class="k-eyebrow">${T.ctx === 'start' ? `Einstufungstest · Schritt ${stepNo} von 3` : 'Board-Test'}</p>
      <h2 class="k-h">${T.phase === 'd' ? `5 Darts auf ${tLabel(code)}` : '5 Darts auf die Triple 20'}</h2>
      <p class="k-lead">${full ? 'Alle 5 Pfeile gesetzt. Tippe einen Pfeil unten an, um ihn zu korrigieren.' : `Wirf und tippe dann auf die Scheibe, wo Pfeil <b>${arr.length + 1}</b> steckt. Halte den Finger gedrückt und schieb ihn mit der Lupe genau auf die Stelle – losgelassen wird gesetzt.`}</p>
      <ol class="k-dots" aria-label="Fortschritt: ${T.d.length + T.t.length} von 10 Pfeilen">${dots.map(([k, p], i) => `<li class="${k}${p !== undefined ? ' set' : ''}${(k === 'd' && T.phase === 'd' && i === T.d.length) || (k === 't' && T.phase === 't' && i - 5 === T.t.length) ? ' now' : ''}"></li>`).join('')}</ol>
      <div class="kb-stage">
        <svg class="kb-svg" viewBox="${viewBox().join(' ')}" tabindex="0" role="application" aria-label="Dartscheibe. Tippe, wo dein Pfeil steckt. Tastatur: Pfeiltasten bewegen das Fadenkreuz, Enter setzt den Pfeil, Rücktaste macht rückgängig." aria-describedby="kbRead">
          <use href="#kb-art"/>${targetShape(code)}<g class="kb-marks"></g><g class="kb-cur"></g>
        </svg>
        <div class="kb-lens" hidden aria-hidden="true"><svg viewBox="0 0 10 10"><use href="#kb-art"/>${targetShape(code)}<g class="kb-marks"></g><path class="kb-cross" d=""/></svg></div>
        <div class="kb-read" id="kbRead" aria-live="polite"></div>
      </div>
      <div class="kb-ctl">
        <button type="button" class="k-btn k-ghost k-sm" data-act="undo"${arr.length || (T.phase === 't' && T.d.length) ? '' : ' disabled'}>Rückgängig</button>
        <button type="button" class="k-btn k-ghost k-sm" data-act="miss"${full ? ' disabled' : ''}>Board verfehlt</button>
        <button type="button" class="k-btn k-ghost k-sm" data-act="zoom" aria-pressed="${!T.zoom}">${T.zoom ? 'Ganzes Board' : 'Zoom aufs Ziel'}</button>
      </div>
      <div class="kb-list" role="group" aria-label="Gesetzte Pfeile – antippen zum Korrigieren">${arr.map((p, i) => `<button type="button" class="kb-pill${T.sel === i ? ' on' : ''}" data-act="sel" data-i="${i}" aria-pressed="${T.sel === i}"><b>${i + 1}</b> ${p ? fieldAt(p.x, p.y).label : 'Daneben'}</button>`).join('')}</div>
      <div class="kb-nudge"${arr.length && arr[T.sel ?? arr.length - 1] ? '' : ' hidden'}>
        <span>Pfeil ${(T.sel ?? arr.length - 1) + 1} feinjustieren</span>
        <div class="kb-pad">${[['↑', 0, 1, 'hoch'], ['←', -1, 0, 'links'], ['→', 1, 0, 'rechts'], ['↓', 0, -1, 'runter']].map(([s, x, y, l]) => `<button type="button" class="k-btn k-ghost k-sq" data-act="nudge" data-x="${x}" data-y="${y}" aria-label="2 mm nach ${l}">${s}</button>`).join('')}</div>
      </div>
      ${T.sel != null ? `<p class="kb-hint">Pfeil ${T.sel + 1} ausgewählt: tippe auf die Scheibe, um ihn neu zu setzen. <button type="button" class="k-link" data-act="sel" data-i="${T.sel}">Fertig</button></p>` : ''}
      <div class="k-row">${full ? `<button type="button" class="k-btn" data-act="${T.phase === 'd' ? 'phase' : 'evalTest'}" data-v="t">${T.phase === 'd' ? 'Weiter zur Triple 20' : 'Auswerten'}</button>` : ''}
        ${T.phase === 'd' ? '<button type="button" class="k-btn k-ghost" data-act="phase" data-v="pick">Doppel ändern</button>' : ''}${T.ctx !== 'start' ? '<button type="button" class="k-btn k-ghost" data-act="cancelTest">Abbrechen</button>' : ''}</div>
      <p class="k-small">Nur 3 Pfeile? Wirf 3, trag sie ein, zieh sie und wirf die letzten 2. Wirf normal, nicht vorsichtiger als sonst – der Test soll dein echtes Niveau zeigen.</p>
    </div>`;
  }
  // Marker & Lupe zeichnen (ohne die ganze Karte neu zu bauen)
  function paintBoard() {
    const svg = $('.kb-svg'); if (!svg) return;
    const vb = viewBox(), s = vb[2] * 0.024;
    const arr = tArr();
    const marks = arr.map((p, i) => marker(p, T.phase === 't' ? 't' : 'd', i + 1, s, T.sel === i ? ' sel' : '')).join('');
    svg.setAttribute('viewBox', vb.join(' '));
    svg.querySelector('.kb-marks').innerHTML = marks;
    const lens = $('.kb-lens svg'); if (lens) lens.querySelector('.kb-marks').innerHTML = arr.map((p, i) => marker(p, T.phase === 't' ? 't' : 'd', i + 1, 2.2)).join('');
    const cur = svg.querySelector('.kb-cur');
    if (T.cur && T.kb) { const x = T.cur.x, y = -T.cur.y, L = vb[2] * 0.05; cur.innerHTML = `<path class="kb-cross" d="M${x - L} ${y}H${x + L}M${x} ${y - L}V${y + L}"/><circle class="kb-cross" cx="${x}" cy="${y}" r="${L * .35}"/>`; } else cur.innerHTML = '';
  }
  function setRead(p) {
    const el = $('#kbRead'); if (!el) return;
    if (!p) { el.textContent = ''; el.classList.remove('on'); return; }
    const f = fieldAt(p.x, p.y), c = targetCenter(tCode());
    el.innerHTML = `<b>${esc(f.label)}</b> · ${Math.round(Math.hypot(p.x - c.x, p.y - c.y))} mm vom Ziel`;
    el.classList.toggle('hit', f.code === tCode()); el.classList.add('on');
  }
  function placeDart(p) {
    const arr = tArr();
    if (T.sel != null) { arr[T.sel] = p; T.sel = null; }
    else if (arr.length < 5) arr.push(p);
    else return toast('Alle 5 Pfeile sind gesetzt – tippe einen Pfeil in der Liste an, um ihn zu korrigieren.');
    if (navigator.vibrate && !reduced()) try { navigator.vibrate(12); } catch (e) { /* egal */ }
    S.draft = T; save(false); render();
    if (p) setRead(p);
  }
  function bindBoard() {
    const svg = $('.kb-svg'); if (!svg) return;
    const stage = $('.kb-stage'), lensBox = $('.kb-lens'), lens = lensBox.querySelector('svg');
    const toBoard = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return { x: q.x, y: -q.y }; };
    let active = false, last = null;
    const showLens = (e, p) => {
      const rect = stage.getBoundingClientRect(), sr = svg.getBoundingClientRect();
      const L = lensBox.offsetWidth || 132, pxPerMm = sr.width / viewBox()[2];
      const win = L / (pxPerMm * 3);           // 3-fache Vergrößerung
      lens.setAttribute('viewBox', `${p.x - win / 2} ${-p.y - win / 2} ${win} ${win}`);
      lens.querySelector('.kb-cross').setAttribute('d', `M${p.x - win * .3} ${-p.y}H${p.x - win * .07}M${p.x + win * .07} ${-p.y}H${p.x + win * .3}M${p.x} ${-p.y - win * .3}V${-p.y - win * .07}M${p.x} ${-p.y + win * .07}V${-p.y + win * .3}`);
      lens.querySelector('.kb-cross').setAttribute('stroke-width', win / 90);
      let lx = e.clientX - rect.left - L / 2, ly = e.clientY - rect.top - L - 46;
      if (ly < -10) ly = e.clientY - rect.top + 46;                 // oben kein Platz → unter dem Finger
      lensBox.style.transform = `translate(${clamp(lx, -6, rect.width - L + 6)}px,${ly}px)`;
      lensBox.hidden = false;
    };
    svg.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      if (tArr().length >= 5 && T.sel == null) { toast('Alle 5 Pfeile sind gesetzt – tippe einen Pfeil in der Liste an, um ihn zu korrigieren.'); return; }
      e.preventDefault(); active = true; T.kb = false;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { /* egal */ }
      last = toBoard(e); showLens(e, last); setRead(last);
    });
    svg.addEventListener('pointermove', e => { if (!active) return; last = toBoard(e); showLens(e, last); setRead(last); });
    const end = commit => e => {
      if (!active) return; active = false; lensBox.hidden = true;
      if (commit && last) { const p = toBoard(e); placeDart(Math.hypot(p.x, p.y) > 240 ? null : { x: r1(p.x), y: r1(p.y) }); }
      else setRead(null);
    };
    svg.addEventListener('pointerup', end(true));
    svg.addEventListener('pointercancel', end(false));
    svg.addEventListener('lostpointercapture', () => { if (active) { active = false; lensBox.hidden = true; } });
    // Tastatur: Fadenkreuz bewegen, Enter setzt
    svg.addEventListener('keydown', e => {
      const step = e.shiftKey ? 10 : 2, k = e.key;
      const mv = { ArrowUp: [0, step], ArrowDown: [0, -step], ArrowLeft: [-step, 0], ArrowRight: [step, 0] }[k];
      if (!T.cur) T.cur = { ...targetCenter(tCode()) };
      if (mv) { e.preventDefault(); T.kb = true; T.cur = { x: clamp(T.cur.x + mv[0], -235, 235), y: clamp(T.cur.y + mv[1], -235, 235) }; paintBoard(); setRead(T.cur); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (tArr().length < 5 || T.sel != null) { const p = { x: r1(T.cur.x), y: r1(T.cur.y) }; placeDart(p); } }
      else if (k === 'Backspace') { e.preventDefault(); act('undo'); }
    });
    svg.addEventListener('focus', () => { if (!T.cur) T.cur = { ...targetCenter(tCode()) }; });
    svg.addEventListener('blur', () => { if (!svg.isConnected || !T) return; T.kb = false; paintBoard(); });
    paintBoard();
  }
  // Ergebnis-Scheibe (alle Pfeile beider Ziele)
  function resultBoard(t, ev, label) {
    const pts = [...t.d.filter(Boolean), ...t.t.filter(Boolean), targetCenter(t.dbl), targetCenter('T20')];
    const xs = pts.map(p => p.x), ys = pts.map(p => -p.y);
    let x0 = Math.min(...xs) - 42, x1 = Math.max(...xs) + 42, y0 = Math.min(...ys) - 42, y1 = Math.max(...ys) + 42;
    const size = clamp(Math.max(x1 - x0, y1 - y0, 220), 220, 480), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const vx = clamp(cx - size / 2, -240, 240 - size), vy = clamp(cy - size / 2, -240, 240 - size);
    const s = size * 0.02;
    const cen = (e, k) => e.cen ? `<g class="kb-cen kb-${k}"><line x1="${e.c.x}" y1="${-e.c.y}" x2="${e.cen.x}" y2="${-e.cen.y}"/><circle cx="${e.cen.x}" cy="${-e.cen.y}" r="${s * .55}"/></g>` : '';
    return `<figure class="kb-res"><svg viewBox="${vx} ${vy} ${size} ${size}" role="img" aria-label="${esc(label || 'Deine Pfeile auf der Scheibe')}: ${ev.d.on + ev.t.on} von 10 Pfeilen im Board"><use href="#kb-art"/>${targetShape(t.dbl, 'kb-tgt kb-tgt-s')}${targetShape('T20', 'kb-tgt kb-tgt-s')}${cen(ev.d, 'd')}${cen(ev.t, 't')}${t.d.map(p => marker(p, 'd', '', s)).join('')}${t.t.map(p => marker(p, 't', '', s)).join('')}</svg>
      <figcaption><span class="kb-lg kb-lg-d"></span>${tLabel(t.dbl)} <span class="kb-lg kb-lg-t"></span>T20 <span class="kb-lg kb-lg-c"></span>Mitte deiner Gruppe</figcaption></figure>`;
  }
  const statCard = (e, name) => `<div class="k-stat"><h4>${esc(name)}</h4>
    <dl><div><dt>Treffer</dt><dd><b>${e.hits}</b>/5</dd></div><div><dt>Ø Abstand</dt><dd><b>${mm(e.mean)}</b></dd></div><div><dt>Streuung</dt><dd><b>${mm(e.spread)}</b></dd></div><div><dt>Richtung</dt><dd>${dirText(e.bias)}</dd></div></dl>
    ${e.misses ? `<p class="k-small">${e.misses} ${e.misses === 1 ? 'Pfeil' : 'Pfeile'} neben dem Board (in der Wertung mit ${MISS_MM} mm).</p>` : ''}</div>`;
  function weaknessHtml(tags) {
    const W = K.schwaechen || {};
    if (!tags.length) return '<p class="k-good">Keine klare Schwäche erkennbar – deine Pfeile liegen ausgewogen um das Ziel. Jetzt geht es um Konstanz.</p>';
    return `<div class="k-weak">${tags.map(tg => { const w = W[tg] || {}; return `<details class="k-acc"><summary><span class="k-tag">${esc(TAG_NAME[tg] || tg)}</span> ${esc(w.titel || '')}</summary><div class="k-prose">${san(w.warum)}${(w.fixes || []).length ? `<p><b>So arbeitest du daran:</b></p><ul>${w.fixes.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${S.hand === 'L' && /links|rechts/.test(tg) ? '<p class="k-small">Linkshänder: Bei Links/Rechts-Tipps gilt jeweils die Gegenseite.</p>' : ''}</div></details>`; }).join('')}</div>`;
  }
  function resultView(t, ev, opts = {}) {
    const st = stufe(ev.level);
    const strong = [];
    if (ev.d.hits) strong.push(`${ev.d.hits}× ${tLabel(t.dbl)} getroffen`);
    if (ev.t.hits) strong.push(`${ev.t.hits}× Triple 20`);
    if (ev.spread != null && ev.spread < 30) strong.push('enge Gruppierung');
    if (!ev.misses) strong.push('alle Pfeile im Board');
    return `<div class="k-card k-result">
      <p class="k-eyebrow">${opts.eyebrow || 'Deine Auswertung'}</p>
      <div class="k-res-top">
        ${resultBoard(t, ev)}
        <div class="k-res-main">
          <div class="k-level"><span>Empfohlene Startstufe</span><b>${ev.level}</b><em>${esc(st.name || 'Stufe ' + ev.level)}</em></div>
          <p class="k-lead">${ev.level <= 1 ? 'Ehrlich: Da ist noch viel Luft – und genau das ist die beste Ausgangslage. In Stufe 1 baust du Stand, Griff und Wurf so auf, dass jeder Pfeil gleich fliegt.' : ev.level <= 2 ? 'Gute Basis! Die Grundbewegung sitzt, jetzt geht es darum, die Pfeile enger zusammenzubringen.' : ev.level <= 3 ? 'Starker Start. Du triffst regelmäßig in die Nähe des Ziels – jetzt machen wir aus Nähe Punkte und Checkouts.' : ev.level <= 4 ? 'Richtig stark. Deine Gruppe ist eng, jetzt geht es um Finishing und Konstanz unter Druck.' : 'Top-Niveau im Test. Ab jetzt trainierst du wie ein Ligaspieler mit Pro-Routinen.'}</p>
          ${strong.length ? `<p class="k-small"><b>Was schon gut ist:</b> ${esc(strong.join(' · '))}</p>` : ''}
          <p class="k-small"><b>Wie die Stufe entsteht:</b> ${ev.hits} Volltreffer × 3 + ${ev.near} × nah dran = ${ev.P} Punkte (von 30) → Stufe ${ev.levelD}${ev.why.length ? '. ' + esc(ev.why.join(' ')) : '.'} ${esc(nextLevelGap(ev.P))} Ø-Abstand zum Ziel: ${de1(ev.D)} mm.</p>
        </div>
      </div>
      <div class="k-stats">${statCard(ev.d, 'Doppel ' + tLabel(t.dbl))}${statCard(ev.t, 'Triple 20')}</div>
      <h3 class="k-h3">Woran du arbeitest</h3>
      <p class="k-small">„Tief“ und „hoch“ meinen immer Richtung Boden bzw. Decke – auch bei Doppeln unten auf der Scheibe. Bei 10 Darts spielt Zufall mit; deshalb zeigen wir nur Muster, die deutlich sind.</p>
      ${weaknessHtml(ev.tags)}
      ${opts.footer || ''}
    </div>`;
  }

  /* ================= 4. Kursplan ================= */
  let K = { stufen: [], tage: [], schwaechen: {} };
  const day = n => K.tage.find(t => t.tag === n);
  const stufe = n => K.stufen.find(s => s.n === n) || { n, name: 'Stufe ' + n };
  const rec = n => (S.days[n] = S.days[n] || { r: {}, diff: {}, extra: [], noExtra: [] });
  const peek = n => S.days[n] || null;
  const isDone = n => !!(peek(n) && peek(n).done);
  const low = inp => inp && inp.typ === 'darts';
  const measured = d => d && d.eingabe && d.eingabe.typ !== 'erledigt' && (d.ziel || d.medaillen);
  const meets = (v, t, lo) => v != null && t != null && (lo ? v <= t : v >= t);
  const grade = (v, ziel, lo) => meets(v, ziel.schwer, lo) ? 3 : meets(v, ziel.normal, lo) ? 2 : meets(v, ziel.leicht, lo) ? 1 : 0;
  const medalOf = (v, m, lo) => v == null || !m ? 0 : meets(v, m.gold, lo) ? 3 : meets(v, m.silber, lo) ? 2 : meets(v, m.bronze, lo) ? 1 : 0;
  const UNIT = { treffer: 'Treffer', punkte: 'Punkte', darts: 'Darts', prozent: '%' };
  const goalText = (inp, v) => inp.typ === 'darts' ? `max. ${v} Darts` : inp.typ === 'prozent' ? `mind. ${v} %` : inp.typ === 'treffer' ? `mind. ${v} von ${inp.von}` : `mind. ${v} Punkte`;
  const maxOf = inp => inp.typ === 'treffer' ? inp.von : inp.typ === 'prozent' ? 100 : inp.max || (inp.typ === 'darts' ? 999 : 9999);
  function nextDay() {
    if (S.queue.length) return S.queue[0];
    for (let n = Math.max(1, S.cur); n <= 60; n++) if (day(n) && !isDone(n) && !(peek(n) && peek(n).skipped)) return n;
    return null;
  }

  /* ADAPTIV – Regeln
     a) Schwierigkeit je Drill (leicht/normal/schwer) wird beim ersten Öffnen eines Trainingstags festgelegt (bleibt dann stabil, kann
        per Hand umgestellt werden): Mittel der letzten bis zu 4 Drill-Noten im selben Fokus (bei < 2 Werten: die letzten 4 insgesamt).
        Note je Drill: 0 = unter „leicht“, 1 = leicht, 2 = normal, 3 = schwer erreicht. Mittel ≥ 2,5 → schwer · < 1,25 → leicht · sonst normal.
        Ohne Vorgeschichte: normal (schwer, wenn bewusst eine niedrigere als die empfohlene Startstufe gewählt wurde).
     b) Ein Tag gilt als „verfehlt“, wenn mehr als die Hälfte der Messungen (Drills mit Ziel + Challenge) das aktuelle Ziel bzw. Bronze
        verfehlt. Zwei verfehlte Tage in Folge ⇒ am nächsten Tag kommt ein passendes Schwächen-Modul als Zusatz-Drill dazu, und es wird
        angeboten, den letzten Tag zu wiederholen. Das Modul ergibt sich aus dem Fokus der verfehlten Tage (Doppel/Checkout → doppel,
        Scoring → t20, Gruppierung/Bull → streuung, Mentales/Matchplay → druck, Rhythmus/Atmung → kopf, Technik → Richtungs-Tag aus dem Test).
     c) Unabhängig davon wird an jedem 3. Kurstag (keine Testtage) ein Schwächen-Drill aus den Tags des letzten Board-Tests eingestreut (rotierend).
     d) Ein Tag ist „stark“, wenn die Challenge Gold ist und alle Drills mit Ziel „schwer“ erreichen. Dann gibt es eine Bonus-Challenge
        (Gold-Wert +15 % bzw. bei „darts“ −15 %). Zwei starke Tage in Folge ⇒ Angebot, den nächsten Tag zu überspringen (nicht vor Testtagen).
     e) Stufentest (Tag 12/24/36/48/60) bestanden, wenn die Meilenstein-Drills mindestens „normal“ erreichen ODER der Board-Test eine höhere
        Stufe als die aktuelle ergibt (Stufe 5: Board-Test Stufe 5). Ohne Mess-Drills entscheidet der Board-Test (≥ aktuelle Stufe).
        Bestanden ⇒ Urkunde + nächste Stufe. Nicht bestanden ⇒ Wiederholungswoche: die 3 schwächsten Tage der Stufe, danach der Test erneut
        (man darf sich bewusst dagegen entscheiden und weitergehen). */
  const lastGrades = fokus => {
    const by = [], all = [];
    for (let i = S.log.length - 1; i >= 0 && (by.length < 4 || all.length < 4); i--) {
      for (const d of S.log[i].drills) { if (d.grade == null || d.extra) continue; if (S.log[i].fokus === fokus && by.length < 4) by.push(d.grade); if (all.length < 4) all.push(d.grade); }
    }
    return by.length >= 2 ? by : all;
  };
  function autoDiff(fokus) {
    const g = lastGrades(fokus);
    if (!g.length) return S.rec && S.startStufe < S.rec ? 'schwer' : 'normal';
    const avg = g.reduce((a, b) => a + b, 0) / g.length;
    return avg >= 2.5 ? 'schwer' : avg < 1.25 ? 'leicht' : 'normal';
  }
  const FOKUS_TAG = { doppel: 'doppel', checkout: 'doppel', scoring: 't20', gruppierung: 'streuung', bull: 'streuung', mental: 'druck', match: 'druck', rhythmus: 'kopf', atmung: 'kopf' };
  const dirTag = () => S.tags.find(t => ['tief', 'hoch', 'links', 'rechts'].includes(t)) || 'streuung';
  const tagFor = fokus => FOKUS_TAG[fokus] || dirTag();
  // Zusatz-Drills des Tages: geplante (Regel c) + eingeschobene (Regel b), ohne die abgewählten
  function extrasFor(n) {
    const t = day(n), r = peek(n) || {}, W = K.schwaechen || {}, out = [];
    if (!t || t.test) return out;
    if (n % 3 === 0 && S.tags.length) out.push(S.tags[(n / 3) % S.tags.length]);
    for (const x of r.extra || []) out.push(x);
    return [...new Set(out)].filter(x => W[x] && W[x].drill && !(r.noExtra || []).includes(x));
  }
  const drillsFor = n => { const t = day(n); return [...(t.drills || []).map(d => ({ ...d, extra: false })), ...extrasFor(n).map(tg => ({ ...K.schwaechen[tg].drill, extra: tg, tipp: K.schwaechen[tg].drill.tipp || (K.schwaechen[tg].fixes || [])[0] }))]; };
  function dayMode(n) {
    if (isDone(n)) return 'done';
    const nx = nextDay();
    if (n === nx || S.queue.includes(n)) return 'active';
    if (n < (S.startStufe - 1) * 12 + 1 || (peek(n) && peek(n).skipped) || (nx != null && n < nx) || nx == null) return 'optional';
    return 'preview';
  }
  function freezeDiff(n) {
    const t = day(n), r = rec(n); let ch = false;
    const easier = S.notice && S.notice.type === 'struggle' && S.notice.day === n;   // Regel b: nach zwei verfehlten Tagen eine Stufe leichter
    const down = { schwer: 'normal', normal: 'leicht', leicht: 'leicht' };
    for (const d of drillsFor(n)) if (measured(d) && d.ziel && !r.diff[d.id]) { const a = d.extra ? 'normal' : autoDiff(t.fokus); r.diff[d.id] = easier ? down[a] : a; ch = true; }
    if (ch) save(false);
  }

  /* ---------- Tagesansicht ---------- */
  function inputHtml(id, inp, v, dis) {
    if (inp.typ === 'erledigt') return `<button type="button" class="k-done-btn${v ? ' on' : ''}" data-act="toggle" data-id="${esc(id)}" aria-pressed="${!!v}"${dis ? ' disabled' : ''}>${ICON.check}<span>${v ? 'Erledigt' : esc(inp.label || 'Als erledigt markieren')}</span></button>`;
    const mx = maxOf(inp);
    return `<div class="k-num"><label for="in-${esc(id)}">${esc(inp.label || UNIT[inp.typ])}</label>
      <div class="k-num-row"><button type="button" class="k-step" data-act="step" data-id="${esc(id)}" data-d="-1" aria-label="weniger"${dis ? ' disabled' : ''}>−</button>
      <input id="in-${esc(id)}" data-in="${esc(id)}" type="number" inputmode="numeric" min="0" max="${mx}" step="1" value="${v ?? ''}" placeholder="–"${dis ? ' disabled' : ''}>
      <button type="button" class="k-step" data-act="step" data-id="${esc(id)}" data-d="1" aria-label="mehr"${dis ? ' disabled' : ''}>+</button><span class="k-unit">${UNIT[inp.typ]}</span></div></div>`;
  }
  function drillFb(d, n) {
    const r = peek(n) || { r: {}, diff: {} }, v = r.r[d.id];
    if (!measured(d) || !d.ziel) return '';
    const df = r.diff[d.id] || 'normal', tg = d.ziel[df], lo = low(d.eingabe);
    if (v == null) return `<span class="k-fb">Dein Ziel: <b>${esc(goalText(d.eingabe, tg))}</b></span>`;
    const g = grade(v, d.ziel, lo);
    if (meets(v, tg, lo)) return `<span class="k-fb ok">${ICON.check} Ziel erreicht${g === 3 && df !== 'schwer' ? ' – sogar das Profi-Ziel „schwer“!' : g === 3 ? ' – stark!' : ''}</span>`;
    const gap = Math.abs(tg - v);
    return `<span class="k-fb miss">Noch ${gap} ${d.eingabe.typ === 'prozent' ? 'Prozentpunkte' : UNIT[d.eingabe.typ]} bis zum Ziel – zähl ehrlich, morgen passt sich das Ziel an.</span>`;
  }
  function chFb(c, n) {
    const v = (peek(n) || {}).c, lo = low(c.eingabe), m = medalOf(v, c.medaillen, lo);
    if (v == null) return '<span class="k-fb">Trag dein Ergebnis ein, um deine Medaille zu sehen.</span>';
    const nextT = m < 3 ? c.medaillen[['bronze', 'silber', 'gold'][m]] : null;
    return `<span class="k-fb ${m ? 'ok' : 'miss'}">${m ? `${MEDAL[m]}!` : 'Diesmal keine Medaille.'}${nextT != null ? ` Noch ${Math.abs(nextT - v)} bis ${MEDAL[m + 1]}.` : ' Mehr geht nicht.'}</span>`;
  }
  function stepsState(n) {
    const t = day(n), r = peek(n) || { r: {} }, ds = drillsFor(n);
    return [
      ['Lektion', !!r.read], ['Aufwärmen', !!r.warm],
      ['Drills', ds.every(d => r.r[d.id] != null)],
      ['Challenge', t.challenge ? (t.challenge.eingabe.typ === 'erledigt' ? !!r.c : r.c != null) : true],
      ...(t.test ? [['Board-Test', r.testIdx != null]] : []),
      ['Reflexion', !!(r.notiz && r.notiz.trim())]
    ];
  }
  const stepsHtml = n => `<ol class="k-steps">${stepsState(n).map(([l, ok]) => `<li class="${ok ? 'ok' : ''}"><span>${ok ? ICON.check : ''}</span>${l}</li>`).join('')}</ol>`;
  function noticeHtml(n, mode) {
    const out = [];
    const N = S.notice;
    if (mode === 'active' && N && N.type === 'struggle' && N.day === n) {
      const W = K.schwaechen[N.tag] || {};
      out.push(`<div class="k-note k-note-warn" role="note"><b>Zwei Tage in Folge unter dem Ziel – kein Problem, das gehört dazu.</b><p>Heute ist deshalb das Schwächen-Modul <b>${esc(W.titel || TAG_NAME[N.tag])}</b> als Zusatz-Drill dabei. Die Ziele sind automatisch eine Stufe leichter, bis es wieder läuft. Lieber den letzten Tag noch einmal machen?</p>
        <div class="k-row"><button type="button" class="k-btn k-sm" data-act="repeatPrev" data-v="${N.from}">Tag ${N.from} wiederholen</button><button type="button" class="k-btn k-ghost k-sm" data-act="dismissNotice">Mit Modul weiter</button></div></div>`);
    }
    if (mode === 'active' && N && N.type === 'skip' && N.day === n) {
      out.push(`<div class="k-note k-note-good" role="note"><b>Zwei starke Tage in Folge!</b><p>Du hast Gold geholt und alle Profi-Ziele geknackt. Wenn sich Tag ${n} zu leicht anfühlt, kannst du ihn überspringen – er bleibt im Plan und du kannst ihn jederzeit nachholen.</p>
        <div class="k-row"><button type="button" class="k-btn k-sm" data-act="skipDay" data-v="${n}">Tag ${n} überspringen</button><button type="button" class="k-btn k-ghost k-sm" data-act="dismissNotice">Nein, normal weiter</button></div></div>`);
    }
    if (mode === 'active' && S.repeatWeek && S.queue.includes(n)) {
      out.push(`<div class="k-note" role="note"><b>Wiederholungswoche Stufe ${S.repeatWeek.stufe}</b><p>Noch ${S.queue.length} ${S.queue.length === 1 ? 'Einheit' : 'Einheiten'}: deine schwächsten Tage der Stufe, danach der Stufentest erneut. So festigst du genau das, was im Test gefehlt hat.</p>
        <div class="k-row"><button type="button" class="k-btn k-ghost k-sm" data-act="skipRepeat">Trotzdem zur nächsten Stufe</button></div></div>`);
    }
    if (mode === 'preview') out.push(`<div class="k-note" role="note"><b>Vorschau</b><p>Diesen Tag schaltest du frei, wenn du die Tage davor abgeschlossen hast.${nextDay() ? ` Dein nächster Trainingstag ist <a href="#tag-${nextDay()}">Tag ${nextDay()}</a>.` : ''}</p></div>`);
    if (mode === 'optional' && !isDone(n)) out.push(`<div class="k-note" role="note"><b>${n < (S.startStufe - 1) * 12 + 1 ? 'Durch die Einstufung übersprungen' : peek(n) && peek(n).skipped ? 'Übersprungen' : 'Freiwillig'}</b><p>Du kannst diesen Tag jederzeit freiwillig trainieren. Dein Plan geht danach normal weiter.</p></div>`);
    return out.join('');
  }
  function dayHtml(n) {
    const t = day(n);
    if (!t) return `<div class="k-card"><p>Diesen Tag gibt es (noch) nicht.</p><a class="k-btn" href="#heute">Zu heute</a></div>`;
    const mode = dayMode(n), dis = mode === 'preview' || mode === 'done';
    if (mode === 'active' || mode === 'optional') freezeDiff(n);
    const r = peek(n) || { r: {}, diff: {} }, st = stufe(t.stufe), ds = drillsFor(n);
    const c = t.challenge;
    const prev = n > 1 ? n - 1 : null, nxt = n < 60 && day(n + 1) ? n + 1 : null;
    const testT = r.testIdx != null ? S.tests[r.testIdx] : null;
    return `<article class="k-day" aria-labelledby="dayH">
      <div class="k-daynav"><a class="k-ib" ${prev ? `href="#tag-${prev}"` : 'aria-disabled="true"'} aria-label="Vorheriger Tag">${ICON.back}</a><span>Tag <b>${n}</b> von 60</span><a class="k-ib" ${nxt ? `href="#tag-${nxt}"` : 'aria-disabled="true"'} aria-label="Nächster Tag">${ICON.next}</a></div>
      <header class="k-dayhead">
        <p class="k-eyebrow">Stufe ${t.stufe} · ${esc(st.name)}${t.test ? ' · Stufentest' : ''}</p>
        <h2 class="k-h" id="dayH">${esc(t.titel)}</h2>
        <div class="k-meta"><span>${ICON.target}${esc(FOKUS[t.fokus] || t.fokus)}</span><span>${ICON.clock}${t.minuten} Min.</span>${mode === 'done' ? `<span class="k-ok">${ICON.check}Abgeschlossen</span>` : ''}</div>
        ${stepsHtml(n)}
      </header>
      ${noticeHtml(n, mode)}
      ${mode === 'done' ? doneSummary(n) : ''}
      <section class="k-card k-lesson" aria-labelledby="lH"><details class="k-les"${r.read && mode !== 'preview' ? '' : ' open'}><summary><h3 class="k-h3" id="lH">Lektion</h3><span class="k-les-s">${r.read ? 'gelesen · aufklappen' : ''}</span></summary><div class="k-prose">${san(t.lektion && t.lektion.html)}</div>
        ${(t.lektion && t.lektion.merke || []).length ? `<div class="k-merke"><b>Merke</b><ul>${t.lektion.merke.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
        </details><button type="button" class="k-done-btn k-sm${r.read ? ' on' : ''}" data-act="read" aria-pressed="${!!r.read}"${dis ? ' disabled' : ''}>${ICON.check}<span>${r.read ? 'Gelesen' : 'Lektion gelesen'}</span></button>
      </section>
      <section class="k-card" aria-labelledby="wH"><h3 class="k-h3" id="wH">Aufwärmen</h3><p>${esc(t.aufwaermen)}</p>
        <button type="button" class="k-done-btn k-sm${r.warm ? ' on' : ''}" data-act="warm" aria-pressed="${!!r.warm}"${dis ? ' disabled' : ''}>${ICON.check}<span>${r.warm ? 'Aufgewärmt' : 'Aufwärmen erledigt'}</span></button>
      </section>
      ${t.test ? testDaySection(n, testT, dis) : ''}
      <h3 class="k-sect">Drills</h3>
      ${ds.map((d, i) => drillHtml(d, i, n, r, dis)).join('')}
      ${c ? `<section class="k-card k-chal" aria-labelledby="cH"><p class="k-eyebrow">Challenge des Tages</p><h3 class="k-h3" id="cH">${esc(c.titel)}</h3><div class="k-prose">${san(c.wie)}</div>
        ${c.medaillen ? `<div class="k-medals" role="list">${[1, 2, 3].map(m => `<div role="listitem" class="k-mrow${medalOf(r.c, c.medaillen, low(c.eingabe)) >= m ? ' got' : ''}" data-m="${m}">${medalSvg(m, 30)}<span>${MEDAL[m]}</span><b>${esc(goalText(c.eingabe, c.medaillen[['', 'bronze', 'silber', 'gold'][m]]).replace(/^mind\. |^max\. /, low(c.eingabe) ? '≤ ' : '≥ '))}</b></div>`).join('')}</div>` : ''}
        ${inputHtml('__c', c.eingabe, r.c, dis)}<div class="k-fbw" id="fb-__c">${c.medaillen ? chFb(c, n) : ''}</div>
        ${r.bonus ? `<p class="k-small">${ICON.star} Bonus-Challenge: Ziel ${esc(goalText(c.eingabe, r.bonus.ziel))}${r.bonus.v != null ? ` – geschafft mit ${r.bonus.v}${meets(r.bonus.v, r.bonus.ziel, low(c.eingabe)) ? ' ✓' : ''}` : ''}</p>` : ''}
      </section>` : ''}
      <section class="k-card" aria-labelledby="rH"><h3 class="k-h3" id="rH">Reflexion</h3><p>${esc(t.reflexion)}</p>
        <label class="k-vh" for="notiz">Deine Notiz</label><textarea id="notiz" data-note rows="3" placeholder="Deine Gedanken – nur für dich">${esc(r.notiz || '')}</textarea></section>
      <div class="k-finish">${mode === 'done' ? `<button type="button" class="k-btn k-ghost" data-act="again" data-v="${n}">Tag nochmal trainieren</button><a class="k-btn" href="#heute">${nextDay() ? `Weiter zu Tag ${nextDay()}` : 'Zur Übersicht'}</a>` : mode === 'preview' ? `<a class="k-btn" href="#heute">Zum aktuellen Tag</a>` : `<p class="k-small" id="finMsg" aria-live="polite"></p><button type="button" class="k-btn k-big" data-act="finish" data-v="${n}">Tag ${n} abschließen</button>`}</div>
    </article>`;
  }
  function drillHtml(d, i, n, r, dis) {
    const df = r.diff[d.id] || 'normal', lo = low(d.eingabe);
    return `<section class="k-card k-drill${d.extra ? ' k-extra' : ''}" aria-labelledby="dH${i}">
      <div class="k-drill-h"><span class="k-no">${d.extra ? ICON.star : i + 1}</span><div><p class="k-eyebrow">${d.extra ? `Schwächen-Training · ${esc(TAG_NAME[d.extra] || d.extra)}` : 'Drill ' + (i + 1)}</p><h3 class="k-h3" id="dH${i}">${esc(d.titel)}</h3></div></div>
      <div class="k-prose">${san(d.wie)}</div>
      ${measured(d) && d.ziel ? `<div class="k-diff" role="radiogroup" aria-label="Schwierigkeit">${['leicht', 'normal', 'schwer'].map(k => `<button type="button" role="radio" aria-checked="${df === k}" class="${df === k ? 'on' : ''}" data-act="diff" data-id="${esc(d.id)}" data-v="${k}"${dis ? ' disabled' : ''}><span>${DIFF[k]}</span><b>${lo ? '≤' : '≥'} ${d.ziel[k]}${d.eingabe.typ === 'prozent' ? ' %' : ''}</b></button>`).join('')}</div>` : ''}
      ${inputHtml(d.id, d.eingabe, r.r[d.id], dis)}
      <div class="k-fbw" id="fb-${esc(d.id)}">${drillFb(d, n)}</div>
      ${d.tipp ? `<p class="k-tipp"><b>Tipp:</b> ${esc(d.tipp)}</p>` : ''}
      ${d.extra && !dis ? `<button type="button" class="k-link" data-act="dropExtra" data-v="${esc(d.extra)}">Heute weglassen</button>` : ''}
    </section>`;
  }
  function testDaySection(n, testT, dis) {
    const first = S.tests[0];
    if (!testT) return `<section class="k-card k-testcall"><p class="k-eyebrow">Teil des Stufentests</p><h3 class="k-h3">Board-Test: 5 Darts Doppel + 5 Darts T20</h3><p>Der gleiche Test wie zu Beginn. So siehst du schwarz auf weiß, wie viel enger deine Pfeile heute liegen.</p>
      <button type="button" class="k-btn" data-act="dayTest" data-v="${n}"${dis ? ' disabled' : ''}>Board-Test starten</button></section>`;
    const ev = evalTest(testT);
    return `<section class="k-card"><p class="k-eyebrow">Board-Test · ${fmtDate(testT.ts)}</p><h3 class="k-h3">Dein Vergleich mit dem Start</h3>${first && first !== testT ? compareHtml(first, testT) : ''}${resultBoard(testT, ev, 'Board-Test heute')}
      ${dis ? '' : `<button type="button" class="k-link" data-act="dayTest" data-v="${n}">Board-Test wiederholen</button>`}</section>`;
  }
  function compareHtml(a, b) {
    const ea = evalTest(a), eb = evalTest(b);
    const row = (l, va, vb, fmt, lowerBetter) => {
      const dl = va != null && vb != null ? vb - va : null, better = dl == null || dl === 0 ? 0 : (lowerBetter ? dl < 0 : dl > 0) ? 1 : -1;
      return `<tr><th scope="row">${l}</th><td>${fmt(va)}</td><td>${fmt(vb)}</td><td class="${better > 0 ? 'up' : better < 0 ? 'down' : ''}">${dl == null ? '–' : (dl > 0 ? '+' : '') + fmt(dl).replace(' mm', '') + (fmt(dl).includes('mm') ? ' mm' : '')}</td></tr>`;
    };
    const n = v => v == null ? '–' : String(Math.round(v));
    return `<div class="k-tablewrap"><table class="k-cmp"><caption class="k-vh">Vergleich Start und jetzt</caption><thead><tr><th></th><th>Start<br><small>${fmtShort(a.ts)}</small></th><th>Jetzt<br><small>${fmtShort(b.ts)}</small></th><th>Δ</th></tr></thead><tbody>
      ${row('Ø Abstand gesamt', ea.D, eb.D, mm, true)}${row(`Ø Abstand Doppel${a.dbl !== b.dbl ? ` (${tLabel(a.dbl)}→${tLabel(b.dbl)})` : ''}`, ea.d.score, eb.d.score, mm, true)}${row('Ø Abstand T20', ea.t.score, eb.t.score, mm, true)}
      ${row('Treffer (von 10)', ea.hits, eb.hits, n, false)}${row('Streuung', ea.spread, eb.spread, mm, true)}${row('Test-Stufe', ea.level, eb.level, n, false)}</tbody></table></div><p class="k-small">Abstände inklusive Fehlwürfen neben dem Board (je ${MISS_MM} mm) – so wie sie in die Einstufung eingehen.</p>`;
  }
  function doneSummary(n) {
    const e = [...S.log].reverse().find(l => l.d === n);
    if (!e) return '';
    const met = e.drills.filter(d => d.met != null && !d.extra);
    return `<div class="k-card k-summary"><div>${e.ch && e.ch.medal ? medalSvg(e.ch.medal, 44) : ''}</div><div><b>Abgeschlossen am ${fmtDate(e.ts)}</b><p>${met.length ? `${met.filter(d => d.met).length} von ${met.length} Drill-Zielen erreicht` : 'Technik-Tag'}${e.ch && e.ch.v != null ? ` · Challenge: ${e.ch.v} ${UNIT[e.ch.typ] || ''}${e.ch.medal ? ' (' + MEDAL[e.ch.medal] + ')' : ''}` : ''}${e.runs > 1 ? ` · ${e.runs}. Durchgang` : ''}</p></div></div>`;
  }

  /* ---------- Tag abschließen + adaptive Auswertung ---------- */
  function missing(n) {
    const t = day(n), r = peek(n) || { r: {} }, out = [];
    drillsFor(n).forEach((d, i) => { if (measured(d) && r.r[d.id] == null) out.push(d.extra ? 'Schwächen-Drill' : `Drill ${i + 1}`); });
    if (t.challenge && measured(t.challenge) && r.c == null) out.push('Challenge');
    if (t.test && r.testIdx == null) out.push('Board-Test');
    return out;
  }
  function finishDay(n) {
    const miss = missing(n);
    if (miss.length) { const m = $('#finMsg'); if (m) { m.textContent = `Noch offen: ${miss.join(', ')}. Trag die Ergebnisse ein – nur so kann sich dein Plan anpassen.`; m.classList.add('warn'); } return; }
    const t = day(n), r = rec(n), c = t.challenge;
    const drills = drillsFor(n).map(d => {
      const v = r.r[d.id], lo = low(d.eingabe);
      if (!measured(d) || !d.ziel) return { id: d.id, typ: d.eingabe.typ, v: v ?? null, extra: d.extra || false };
      const df = r.diff[d.id] || 'normal';
      return { id: d.id, typ: d.eingabe.typ, v, diff: df, target: d.ziel[df], grade: grade(v, d.ziel, lo), met: meets(v, d.ziel[df], lo), normal: meets(v, d.ziel.normal, lo), extra: d.extra || false };
    });
    const chMedal = c && c.medaillen ? medalOf(r.c, c.medaillen, low(c.eingabe)) : null;
    const core = drills.filter(d => d.met != null && !d.extra);
    const total = core.length + (chMedal != null ? 1 : 0), fails = core.filter(d => !d.met).length + (chMedal === 0 ? 1 : 0);
    const verfehlt = total > 0 && fails * 2 > total;
    const stark = chMedal === 3 && core.every(d => d.grade === 3);
    r.done = Date.now(); r.runs = (r.runs || 0) + 1;
    const entry = { d: n, ts: r.done, date: isoDay(), stufe: t.stufe, fokus: t.fokus, drills, ch: c ? { v: r.c ?? null, typ: c.eingabe.typ, medal: chMedal, gold: c.medaillen ? c.medaillen.gold : null } : null, verfehlt, stark, runs: r.runs };
    const prevE = S.log[S.log.length - 1];
    S.log.push(entry);
    if (!S.dates.includes(entry.date)) S.dates.push(entry.date);
    // Plan weiterschieben
    const wasQueued = S.queue[0] === n;
    if (wasQueued) S.queue.shift();
    else if (n >= S.cur) S.cur = n + 1;
    if (S.notice && S.notice.day === n) S.notice = null;
    const msgs = [];
    let testOut = null;
    if (t.test && S.stufeDone[t.stufe] && !wasQueued) msgs.push('Stufentest erneut absolviert – deine Urkunde hast du schon. Vergleiche deine Werte im Fortschritt.');
    else if (t.test) testOut = stageTest(n, entry);
    else {
      const nx = nextDay();
      if (verfehlt && prevE && prevE.verfehlt && nx) {
        const tags = [tagFor(t.fokus), tagFor(prevE.fokus)];
        const tg = tags.find(x => S.tags.includes(x)) || tags[0];
        if (K.schwaechen[tg]) { const rn = rec(nx); if (!rn.extra.includes(tg)) rn.extra.push(tg); S.notice = { type: 'struggle', day: nx, from: n, tag: tg }; }
        msgs.push('Zwei Tage in Folge unter dem Ziel: Morgen gibt es ein passendes Schwächen-Modul und leichtere Ziele.');
      } else if (verfehlt) msgs.push('Heute lag einiges unter dem Ziel. Bleib dran – die Ziele passen sich deinem Stand an.');
      if (stark && prevE && prevE.stark && nx && day(nx) && !day(nx).test && !S.queue.length) { S.notice = { type: 'skip', day: nx }; msgs.push(`Zwei starke Tage in Folge – du kannst Tag ${nx} überspringen, wenn du willst.`); }
      if (!verfehlt && !stark) msgs.push('Solider Tag. Genau so entsteht Konstanz.');
    }
    if (S.repeatWeek && !S.queue.length && !t.test) S.repeatWeek = null;
    save();
    finishDialog(n, entry, msgs, testOut, stark);
  }
  function stageTest(n, entry) {
    const t = day(n), st = t.stufe, test = S.tests[rec(n).testIdx];
    const ev = evalTest(test);
    const core = entry.drills.filter(d => d.met != null && !d.extra);
    const drillsOk = core.length ? core.every(d => d.normal) : null;
    const pass = drillsOk === true || ev.level > st || (st === 5 && ev.level === 5) || (drillsOk === null && ev.level >= st);
    if (pass) {
      S.stufeDone[st] = { ts: Date.now(), level: ev.level };
      S.repeatWeek = null; S.queue = S.queue.filter(x => x !== n);
      if (S.cur <= n) S.cur = n + 1;
    } else {
      // Wiederholungswoche: die 3 schwächsten Tage der Stufe (nach Drill-Noten des letzten Durchgangs), dann der Test erneut
      const from = (st - 1) * 12 + 1, score = d => { const e = [...S.log].reverse().find(l => l.d === d); if (!e) return -1; const g = e.drills.filter(x => x.grade != null && !x.extra); return (g.length ? g.reduce((a, x) => a + x.grade, 0) / g.length : 1.5) + (e.ch && e.ch.medal != null ? e.ch.medal * .2 : 0); };
      const days = []; for (let d = from; d < n; d++) if (day(d)) days.push(d);
      const weak = days.sort((a, b) => score(a) - score(b) || a - b).slice(0, 3).sort((a, b) => a - b);
      for (const d of [...weak, n]) { const r = rec(d); r.done = null; r.r = {}; r.c = null; r.diff = {}; r.read = r.warm = false; r.skipped = false; if (d === n) r.testIdx = null; }
      S.queue = [...weak, n]; S.repeatWeek = { stufe: st, tries: ((S.repeatWeek && S.repeatWeek.tries) || 0) + 1 };
    }
    return { pass, ev, drillsOk, st };
  }
  let dlg = null, bonusDay = null, certN = null;
  function openDialog(html, cls = '', onClose = null) {
    closeDialog();
    const me = dlg = document.createElement('dialog'); dlg.className = 'k-dlg ' + cls; dlg.innerHTML = `<div class="k-dlg-in">${html}</div>`;
    dlg.setAttribute('aria-modal', 'true');
    document.body.appendChild(dlg);
    dlg.addEventListener('close', () => { me.remove(); if (dlg === me) dlg = null; if (onClose) onClose(); });
    dlg.addEventListener('click', e => { if (e.target === dlg) closeDialog(); });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const f = dlg.querySelector('[autofocus],button,input,a'); if (f) f.focus();
    return dlg;
  }
  const closeDialog = () => { const d = dlg; if (!d) return; dlg = null; try { d.close(); } catch (e) { /* egal */ } d.remove(); };
  function finishDialog(n, e, msgs, testOut, stark) {
    const t = day(n), c = t.challenge, nx = nextDay();
    const core = e.drills.filter(d => d.met != null && !d.extra);
    const streak = streaks().cur;
    let testHtml2 = '';
    if (testOut) testHtml2 = testOut.pass
      ? `<div class="k-note k-note-good"><b>Stufe ${testOut.st} bestanden!</b><p>${testOut.drillsOk ? 'Du hast den Meilenstein der Stufe erreicht.' : `Dein Board-Test zeigt Stufe ${testOut.ev.level}.`} ${testOut.st < 5 ? `Ab jetzt: Stufe ${testOut.st + 1} – ${esc(stufe(testOut.st + 1).name)}.` : 'Du hast die gesamte Darts-Akademie abgeschlossen. Riesig!'}</p><button type="button" class="k-btn k-sm" data-act="cert" data-v="${testOut.st}">Urkunde ansehen</button></div>`
      : `<div class="k-note k-note-warn"><b>Stufe ${testOut.st} noch nicht ganz geschafft.</b><p>Der Meilenstein ist noch nicht erreicht (Board-Test: Stufe ${testOut.ev.level}). Das ist normal – fast jeder braucht für eine Stufe mal eine Extrarunde. Jetzt folgt eine Wiederholungswoche mit deinen ${S.queue.length - 1} schwächsten Tagen, dann der Test erneut.</p></div>`;
    const bonus = stark && c && c.medaillen && !t.test ? (() => { const g = c.medaillen.gold, lo = low(c.eingabe); let z = lo ? Math.max(1, Math.floor(g * 0.85)) : Math.ceil(g * 1.15); z = Math.min(z, maxOf(c.eingabe)); rec(n).bonus = rec(n).bonus || { ziel: z, v: null }; bonusDay = n; save(false); return `<div class="k-note k-note-good"><b>${ICON.star} Bonus-Challenge freigeschaltet</b><p>Gold war dir zu wenig? Wiederhole „${esc(c.titel)}“ mit dem Ziel <b>${esc(goalText(c.eingabe, z))}</b>.</p>${inputHtml('__bonus', c.eingabe, rec(n).bonus.v, false)}<div class="k-fbw" id="fb-bonus"></div></div>`; })() : '';
    openDialog(`<div class="k-celebrate${reduced() ? '' : ' anim'}" aria-hidden="true">${e.ch && e.ch.medal ? medalSvg(e.ch.medal, 84) : `<span class="k-bigcheck">${ICON.check}</span>`}</div>
      <h2 class="k-h">Tag ${n} geschafft!</h2>
      <ul class="k-sumlist">${core.length ? `<li>${core.filter(d => d.met).length} von ${core.length} Drill-Zielen erreicht</li>` : ''}${e.ch && e.ch.v != null ? `<li>Challenge: ${e.ch.v} ${UNIT[e.ch.typ] || ''} – ${e.ch.medal ? MEDAL[e.ch.medal] : 'keine Medaille'}</li>` : ''}<li>${ICON.flame} Serie: ${streak} ${streak === 1 ? 'Tag' : 'Tage'}</li></ul>
      ${msgs.map(m => `<p>${esc(m)}</p>`).join('')}${testHtml2}${bonus}
      <div class="k-row"><button type="button" class="k-btn" data-act="closeGo" data-v="${nx || ''}">${nx ? `Weiter zu Tag ${nx}` : 'Zum Fortschritt'}</button><button type="button" class="k-btn k-ghost" data-act="closeGo" data-v="fortschritt">Fortschritt</button></div>`, 'k-dlg-fin', () => { bonusDay = null; render(); });
  }

  /* ================= 5. Fortschritt ================= */
  function streaks() {
    const set = new Set(S.dates); let cur = 0, best = 0;
    const d = new Date(); if (!set.has(isoDay(d))) d.setDate(d.getDate() - 1);
    while (set.has(isoDay(d))) { cur++; d.setDate(d.getDate() - 1); }
    const sorted = [...set].sort(); let run = 0, prev = null;
    for (const s of sorted) { const t = new Date(s + 'T12:00:00'); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
    return { cur, best, today: set.has(isoDay()) };
  }
  const bestMedal = n => { let m = 0; for (const l of S.log) if (l.d === n && l.ch && l.ch.medal > m) m = l.ch.medal; return m; };
  function planHtml() {
    const nx = nextDay();
    return `<div class="k-plan">${[1, 2, 3, 4, 5].map(sn => {
      const st = stufe(sn), ts = K.tage.filter(t => t.stufe === sn), done = ts.filter(t => isDone(t.tag)).length;
      return `<section class="k-card k-stage${S.stufeDone[sn] ? ' passed' : ''}" aria-labelledby="st${sn}"><div class="k-stage-h"><span class="k-sno">${sn}</span><div><h3 class="k-h3" id="st${sn}">${esc(st.name)}</h3>${st.ziel ? `<p class="k-small">${esc(st.ziel)}</p>` : ''}</div><span class="k-prog">${done}/${ts.length || 12}</span></div>
        <div class="k-bar" role="progressbar" aria-label="Stufe ${sn}" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${done}"><i style="width:${done / 12 * 100}%"></i></div>
        <ol class="k-tiles">${ts.map(t => { const n = t.tag, dn = isDone(n), sk = peek(n) && peek(n).skipped, pre = n < (S.startStufe - 1) * 12 + 1 && !dn, m = bestMedal(n);
          const cls = [dn ? 'done' : '', n === nx ? 'now' : '', sk || pre ? 'skip' : '', t.test ? 'test' : '', !dn && !sk && !pre && n !== nx && dayMode(n) === 'preview' ? 'lock' : '', m ? 'm' + m : ''].filter(Boolean).join(' ');
          return `<li><a class="k-tile ${cls}" href="#tag-${n}" aria-label="Tag ${n}: ${esc(t.titel)}${dn ? ', abgeschlossen' : sk || pre ? ', übersprungen' : n === nx ? ', heute dran' : ''}${m ? ', ' + MEDAL[m] : ''}"><b>${n}</b>${t.test ? ICON.flag : dn ? ICON.check : ''}</a></li>`; }).join('')}</ol>
        ${st.meilenstein ? `<p class="k-small"><b>Meilenstein:</b> ${esc(st.meilenstein)}</p>` : ''}
        ${S.stufeDone[sn] ? `<button type="button" class="k-btn k-ghost k-sm" data-act="cert" data-v="${sn}">Urkunde Stufe ${sn}</button>` : ''}</section>`;
    }).join('')}<p class="k-legend"><span class="k-tile done"></span>abgeschlossen <span class="k-tile now"></span>dran <span class="k-tile skip"></span>übersprungen <span class="k-tile test">${ICON.flag}</span>Stufentest</p></div>`;
  }
  // Liniendiagramm (SVG): eine y-Achse, direkte Beschriftung am Linienende, Tooltip, Tabellenansicht
  function lineChart({ id, series, yUnit, lowerBetter, ref, title }) {
    const W = 640, H = 240, P = { l: 44, r: 70, t: 16, b: 34 };
    const all = series.flatMap(s => s.pts);
    if (all.length < 1) return '<p class="k-small">Noch keine Daten.</p>';
    const xs = [...new Set(all.map(p => p.x))].sort((a, b) => a - b);
    let y0 = Math.min(...all.map(p => p.y), ref ?? Infinity), y1 = Math.max(...all.map(p => p.y), ref ?? -Infinity);
    const pad = Math.max(5, (y1 - y0) * .15); y0 = Math.max(0, Math.floor((y0 - pad) / 5) * 5); y1 = Math.ceil((y1 + pad) / 5) * 5;
    const X = x => xs.length === 1 ? (P.l + W - P.r) / 2 : P.l + (xs.indexOf(x) / (xs.length - 1)) * (W - P.l - P.r);
    const Y = y => P.t + (1 - (y - y0) / (y1 - y0 || 1)) * (H - P.t - P.b);
    const ticks = 4; let g = '';
    for (let i = 0; i <= ticks; i++) { const v = y0 + (y1 - y0) * i / ticks; g += `<line class="k-grid" x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="k-ax" x="${P.l - 8}" y="${Y(v)}" text-anchor="end" dominant-baseline="central">${Math.round(v)}</text>`; }
    const lbl = series[0].pts.length ? series : series;
    const step = Math.ceil(xs.length / 8);
    xs.forEach((x, i) => { if (i % step === 0 || i === xs.length - 1) { const p = all.find(q => q.x === x); g += `<text class="k-ax" x="${X(x)}" y="${H - 10}" text-anchor="middle">${esc(p.xl)}</text>`; } });
    if (ref != null) g += `<line class="k-ref" x1="${P.l}" x2="${W - P.r}" y1="${Y(ref)}" y2="${Y(ref)}"/><text class="k-ax" x="${W - P.r + 6}" y="${Y(ref)}" dominant-baseline="central">Gold</text>`;
    const ends = [];
    const lines = lbl.map((s, si) => {
      if (!s.pts.length) return '';
      const d = s.pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join('');
      const lp = s.pts[s.pts.length - 1]; ends.push({ y: Y(lp.y), name: s.name, si, x: X(lp.x) });
      return `<path class="k-line k-s${si + 1}" d="${d}"/>${s.pts.map(p => `<circle class="k-pt k-s${si + 1}" cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" tabindex="0" data-tip="${esc(`${s.name} · ${p.tl}: ${Math.round(p.y)} ${yUnit}`)}"><title>${esc(`${s.name} · ${p.tl}: ${Math.round(p.y)} ${yUnit}`)}</title></circle>`).join('')}`;
    }).join('');
    ends.sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 16) ends[i].y = ends[i - 1].y + 16;
    const labels = ends.map(e => `<text class="k-dl" x="${e.x + 9}" y="${e.y}" dominant-baseline="central">${esc(e.name)}</text>`).join('');
    const table = `<details class="k-tbl"><summary>Als Tabelle</summary><div class="k-tablewrap"><table><thead><tr><th>Zeitpunkt</th>${series.map(s => `<th>${esc(s.name)}</th>`).join('')}</tr></thead><tbody>${xs.map(x => `<tr><th scope="row">${esc(all.find(p => p.x === x).tl)}</th>${series.map(s => { const p = s.pts.find(q => q.x === x); return `<td>${p ? Math.round(p.y) + ' ' + yUnit : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></details>`;
    return `<figure class="k-chart" id="${id}"><figcaption>${esc(title)}${lowerBetter ? ' <small>(niedriger = besser)</small>' : ''}</figcaption>${series.length > 1 ? `<div class="k-legend2">${series.map((s, i) => `<span><i class="k-s${i + 1}"></i>${esc(s.name)}</span>`).join('')}</div>` : ''}<div class="k-chartbox"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">${g}${lines}${labels}</svg><div class="k-tip" hidden></div></div>${table}</figure>`;
  }
  function progressHtml() {
    const sk = streaks(), med = [0, 0, 0, 0];
    const doneDays = K.tage.filter(t => isDone(t.tag));
    doneDays.forEach(t => med[bestMedal(t.tag)]++);
    const mins = S.log.reduce((a, l) => a + ((day(l.d) || {}).minuten || 0), 0);
    const tests = S.tests.map((t, i) => ({ t, e: evalTest(t), i }));
    const s1 = { name: 'Doppel', pts: tests.filter(x => x.e.d.score != null).map(x => ({ x: x.i, y: x.e.d.score, xl: fmtShort(x.t.ts), tl: (x.t.ctx === 'start' ? 'Einstufung' : x.t.day ? 'Tag ' + x.t.day : 'Test') + ' ' + fmtShort(x.t.ts) })) };
    const s2 = { name: 'T20', pts: tests.filter(x => x.e.t.score != null).map(x => ({ x: x.i, y: x.e.t.score, xl: fmtShort(x.t.ts), tl: (x.t.ctx === 'start' ? 'Einstufung' : x.t.day ? 'Tag ' + x.t.day : 'Test') + ' ' + fmtShort(x.t.ts) })) };
    const chPts = S.log.filter(l => l.ch && l.ch.v != null && l.ch.gold).map((l, i) => ({ x: i, y: Math.min(200, l.ch.typ === 'darts' ? (l.ch.gold / Math.max(1, l.ch.v)) * 100 : (l.ch.v / l.ch.gold) * 100), xl: 'T' + l.d, tl: 'Tag ' + l.d + ' ' + fmtShort(l.ts) }));
    const first = S.tests[0], lastT = S.tests[S.tests.length - 1];
    return `<div class="k-prog-v">
      <div class="k-kpis">
        <div class="k-kpi"><span>Trainingstage</span><b>${doneDays.length}<small>/60</small></b></div>
        <div class="k-kpi k-kpi-fl"><span>Serie</span><b>${ICON.flame}${sk.cur}</b><small>${sk.today ? 'heute erledigt' : sk.cur ? 'heute trainieren hält sie' : 'starte heute'}</small></div>
        <div class="k-kpi"><span>Längste Serie</span><b>${sk.best}</b></div>
        <div class="k-kpi"><span>Medaillen</span><b class="k-kpi-m">${[3, 2, 1].map(m => `<em title="${MEDAL[m]}">${medalSvg(m, 22)}${med[m]}</em>`).join('')}</b></div>
        <div class="k-kpi"><span>Trainingszeit</span><b>${Math.floor(mins / 60)}<small> h </small>${mins % 60}<small> min</small></b></div>
      </div>
      <section class="k-card">${lineChart({ id: 'chT', title: 'Board-Test: Ø Abstand zum Ziel', yUnit: 'mm', lowerBetter: true, series: [s1, s2] })}
        ${tests.length < 2 ? '<p class="k-small">Die Kurve wächst mit jedem Stufentest (Tag 12, 24, 36 …). Du kannst den Board-Test auch zwischendurch unter „Mehr“ machen.</p>' : ''}</section>
      <section class="k-card">${lineChart({ id: 'chC', title: 'Challenges: Ergebnis in % vom Gold-Wert', yUnit: '%', ref: 100, series: [{ name: 'Challenge', pts: chPts }] })}</section>
      ${first && lastT && first !== lastT ? `<section class="k-card"><h3 class="k-h3">Start vs. jetzt</h3><div class="k-twin">${resultBoard(first, evalTest(first), 'Einstufung')}${resultBoard(lastT, evalTest(lastT), 'Letzter Test')}</div>${compareHtml(first, lastT)}</section>` : ''}
      <section class="k-card"><h3 class="k-h3">Medaillen-Sammlung</h3><ol class="k-mgrid">${K.tage.map(t => { const m = bestMedal(t.tag); return `<li class="${m ? 'm' + m : isDone(t.tag) ? 'nm' : ''}" title="Tag ${t.tag}${m ? ': ' + MEDAL[m] : ''}">${m ? medalSvg(m, 26) : `<span>${t.tag}</span>`}</li>`; }).join('')}</ol></section>
      <section class="k-card"><h3 class="k-h3">Urkunden</h3><div class="k-certs">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="k-cert-b${S.stufeDone[n] ? '' : ' off'}" data-act="cert" data-v="${n}"${S.stufeDone[n] ? '' : ' disabled'}>${S.stufeDone[n] ? ICON.star : ICON.lock}<span>Stufe ${n}</span><small>${esc(stufe(n).name)}</small></button>`).join('')}</div></section>
    </div>`;
  }
  function certHtml(n) {
    const st = stufe(n), d = S.stufeDone[n] || { ts: Date.now() };
    const name = S.name || 'Darts-Spieler:in';
    return `<div class="k-cert"><div class="k-cert-in"><p class="k-cert-k">Darts-Akademie · Darts aktuell</p><h2>Urkunde</h2><p>Hiermit wird bestätigt, dass</p><p class="k-cert-n">${esc(name)}</p>
      <p>die <b>Stufe ${n} – ${esc(st.name)}</b> der Darts-Akademie erfolgreich abgeschlossen hat.</p>${st.meilenstein ? `<p class="k-cert-m">Meilenstein: ${esc(st.meilenstein)}</p>` : ''}
      <svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true"><use href="#kb-art" transform="translate(50 50) scale(.2)"/></svg>
      <p class="k-cert-d">${fmtDate(d.ts)} · dartsaktuell.com/darts-kurs/</p></div></div>`;
  }
  function showCert(n) {
    certN = n;
    openDialog(`<h2 class="k-h">Urkunde Stufe ${n}</h2><label class="k-field">Name auf der Urkunde<input type="text" data-name value="${esc(S.name)}" maxlength="60" autocomplete="name"></label><div id="certPrev">${certHtml(n)}</div>
      <div class="k-row"><button type="button" class="k-btn" data-act="print" data-v="${n}">Drucken / als PDF speichern</button><button type="button" class="k-btn k-ghost" data-act="closeDlg">Schließen</button></div>`, 'k-dlg-cert');
  }
  function printCert(n) {
    let p = document.getElementById('k-print'); if (!p) { p = document.createElement('div'); p.id = 'k-print'; document.body.appendChild(p); }
    p.innerHTML = certHtml(n);
    document.documentElement.classList.add('k-printing');
    const done = () => { document.documentElement.classList.remove('k-printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1500);
  }
  function settingsHtml() {
    return `<div class="k-set">
      <section class="k-card"><h3 class="k-h3">Dein Profil</h3>
        <label class="k-field">Name (für Urkunden)<input type="text" data-name value="${esc(S.name)}" maxlength="60" autocomplete="name"></label>
        <div class="k-field"><span>Wurfhand</span><div class="k-seg" role="radiogroup" aria-label="Wurfhand">${[['R', 'Rechts'], ['L', 'Links']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${S.hand === k}" class="${S.hand === k ? 'on' : ''}" data-act="hand" data-v="${k}">${l}</button>`).join('')}</div></div></section>
      <section class="k-card"><h3 class="k-h3">Speichern & Sync</h3><p class="k-sync" data-sync></p>
        <p data-login hidden><a class="k-btn k-ghost k-sm" href="/darts-tippspiel/tippabgabe/#login">Mit Tippspiel-Konto anmelden</a></p></section>
      <section class="k-card"><h3 class="k-h3">Board-Test</h3><p>Mach den Test aus 5 Darts Doppel + 5 Darts T20 zwischendurch erneut. Er aktualisiert deine Schwächen-Drills – deine Stufe bleibt.</p><button type="button" class="k-btn k-ghost" data-act="freeTest">Board-Test machen</button>
        ${S.tests[0] ? `<p class="k-small">Einstufung am ${fmtDate(S.tests[0].ts)}: empfohlene Stufe ${S.rec}, gestartet in Stufe ${S.startStufe}. Aktuelle Schwächen: ${S.tags.length ? esc(S.tags.map(t => TAG_NAME[t] || t).join(', ')) : 'keine deutlichen'}.</p>` : ''}</section>
      <section class="k-card"><h3 class="k-h3">Neu anfangen</h3><p>Löscht deinen kompletten Kursfortschritt in diesem Browser${Sync.user ? ' und in deinem Konto' : ''}.</p><button type="button" class="k-btn k-danger" data-act="reset">Kurs zurücksetzen</button></section>
    </div>`;
  }

  /* ================= Onboarding ================= */
  function welcomeHtml() {
    return `<div class="k-card k-welcome">
      <p class="k-eyebrow">Darts-Akademie</p>
      <h2 class="k-h">Dein persönlicher Weg vom Anfänger zum Pro-Training</h2>
      <p class="k-lead">60 Trainingstage in 5 Stufen. Jeden Tag eine kurze Lektion, Drills mit Zielen und eine Challenge am Board. Der Kurs misst deine Ergebnisse und passt sich an – leichter, wenn es hakt, schneller, wenn du durchstartest.</p>
      <ol class="k-how"><li><b>Einstufungstest</b><span>5 Darts auf dein Lieblingsdoppel, 5 auf die T20 – du tippst auf der Scheibe an, wo sie stecken.</span></li><li><b>Dein Plan</b><span>Startstufe, Schwächen und passende Extra-Drills aus deinen Pfeilen.</span></li><li><b>Täglich besser</b><span>20–60 Minuten am Tag, Medaillen, Serie und Stufentests mit Urkunde.</span></li></ol>
      <div class="k-need"><b>Du brauchst:</b> eine Steeldarts-Scheibe (Bullmitte 1,73 m hoch, Abwurflinie 2,37 m entfernt), deine Pfeile und ca. 10 Minuten.</div>
      <div class="k-field"><span>Mit welcher Hand wirfst du?</span><div class="k-seg" role="radiogroup" aria-label="Wurfhand">${[['R', 'Rechts'], ['L', 'Links']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${S.hand === k}" class="${S.hand === k ? 'on' : ''}" data-act="hand" data-v="${k}">${l}</button>`).join('')}</div></div>
      <div class="k-row"><button type="button" class="k-btn k-big" data-act="begin">Einstufungstest starten</button></div>
      <p class="k-small" data-sync></p><p class="k-small" data-login hidden>Schon angefangen? <a href="/darts-tippspiel/tippabgabe/#login">Mit deinem Tippspiel-Konto anmelden</a> – dann geht's auf jedem Gerät weiter.</p>
    </div>`;
  }
  function placementResultHtml() {
    const t = S.tests[S.tests.length - 1], ev = evalTest(t);
    const pick = S._pick || ev.level;
    return resultView(t, ev, {
      footer: `<h3 class="k-h3">Wo möchtest du starten?</h3><p class="k-small">Wir empfehlen Stufe ${ev.level}. Du kannst bewusst tiefer einsteigen – die Ziele werden dann automatisch etwas anspruchsvoller.</p>
        <div class="k-stagepick" role="radiogroup" aria-label="Startstufe">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="${pick === n}" class="${pick === n ? 'on' : ''}${n === ev.level ? ' rec' : ''}" data-act="pickStage" data-v="${n}"${n > ev.level ? ' disabled' : ''}><b>${n}</b><span>${esc(stufe(n).name)}</span>${n === ev.level ? '<em>empfohlen</em>' : ''}</button>`).join('')}</div>
        <div class="k-row"><button type="button" class="k-btn k-big" data-act="startCourse">Mit Stufe ${pick} starten · Tag ${(pick - 1) * 12 + 1}</button><button type="button" class="k-btn k-ghost" data-act="redoPlacement">Test wiederholen</button></div>`
    });
  }

  /* ================= Rahmen, Navigation, Rendern ================= */
  const route = () => { const h = location.hash.replace('#', ''); const m = h.match(/^tag-(\d+)$/); return m ? { v: 'tag', n: +m[1] } : { v: ['plan', 'fortschritt', 'mehr'].includes(h) ? h : 'heute' }; };
  function headHtml(rt) {
    const nx = nextDay(), sk = streaks();
    const tabs = [['heute', 'Heute'], ['plan', 'Plan'], ['fortschritt', 'Fortschritt'], ['mehr', 'Mehr']];
    const cur = rt.v === 'tag' ? (rt.n === nx ? 'heute' : 'plan') : rt.v;
    const st = nx ? day(nx).stufe : 5;
    return `<div class="k-top"><div class="k-sum"><div><span>Stufe</span><b>${st}</b></div><div><span>Tag</span><b>${nx || 60}<small>/60</small></b></div><div class="k-fl${sk.today ? ' on' : ''}"><span>Serie</span><b>${ICON.flame}${sk.cur}</b></div><div class="k-sum-bar" aria-hidden="true"><i style="width:${(K.tage.filter(t => isDone(t.tag)).length / 60) * 100}%"></i></div></div>
      <div class="k-tabs" role="navigation" aria-label="Kurs-Bereiche">${tabs.map(([k, l]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}"${cur === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</div></div>`;
  }
  let lastView = '';
  function render() {
    ensureDefs();
    let html = '', rt = route(), key;
    const boardFocus = !!(document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('kb-svg'));
    if (T) { html = testHtml(); key = 'test-' + T.phase; }
    else if (!S.onboarded && S.tests.length && S.tests[S.tests.length - 1].ctx === 'start') { html = placementResultHtml(); key = 'placement'; }
    else if (!S.onboarded) { html = welcomeHtml(); key = 'welcome'; }
    else {
      key = rt.v + (rt.n || '');
      let body;
      if (rt.v === 'plan') body = planHtml();
      else if (rt.v === 'fortschritt') body = progressHtml();
      else if (rt.v === 'mehr') body = settingsHtml();
      else if (rt.v === 'tag') body = dayHtml(rt.n);
      else { const nx = nextDay(); body = nx ? dayHtml(nx) : completeHtml(); }
      html = headHtml(rt) + `<div class="k-view">${body}</div>`;
    }
    root.innerHTML = html;
    root.classList.add('k-on');
    paintSync();
    if (T && T.phase !== 'pick') { bindBoard(); if (boardFocus) { const sv = $('.kb-svg'); sv.focus({ preventScroll: true }); T.kb = true; paintBoard(); } }
    bindCharts();
    if (key !== lastView) {
      if (lastView) { const top = root.getBoundingClientRect().top + scrollY - 70; if (scrollY > top) scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' }); }
      lastView = key;
    }
  }
  function completeHtml() {
    return `<div class="k-card k-welcome"><p class="k-eyebrow">Geschafft</p><h2 class="k-h">Alle 60 Trainingstage abgeschlossen</h2><p class="k-lead">Du hast die Darts-Akademie durchgezogen. Halte dein Niveau mit 3–4 Einheiten pro Woche: Tage aus Stufe 4 und 5 kannst du jederzeit im Plan wiederholen.</p>
      <div class="k-row"><a class="k-btn" href="#fortschritt">Fortschritt & Urkunden</a><a class="k-btn k-ghost" href="#plan">Zum Plan</a></div></div>`;
  }
  function bindCharts() {
    root.querySelectorAll('.k-chartbox').forEach(box => {
      const tip = box.querySelector('.k-tip');
      const show = el => { const b = box.getBoundingClientRect(), r = el.getBoundingClientRect(); tip.textContent = el.dataset.tip; tip.hidden = false; tip.style.left = clamp(r.left - b.left + r.width / 2, 60, b.width - 60) + 'px'; tip.style.top = (r.top - b.top - 8) + 'px'; };
      box.addEventListener('pointerover', e => { const el = e.target.closest('[data-tip]'); if (el) show(el); });
      box.addEventListener('pointerout', e => { if (e.target.closest('[data-tip]')) tip.hidden = true; });
      box.addEventListener('focusin', e => { const el = e.target.closest('[data-tip]'); if (el) show(el); });
      box.addEventListener('focusout', () => { tip.hidden = true; });
    });
  }
  // Teil-Updates bei Eingaben (Fokus bleibt erhalten)
  function updateDay(n, id) {
    const t = day(n);
    if (id === '__c') { const el = $('#fb-__c'); if (el && t.challenge.medaillen) el.innerHTML = chFb(t.challenge, n); const v = (peek(n) || {}).c; root.querySelectorAll('.k-mrow').forEach(el2 => el2.classList.toggle('got', medalOf(v, t.challenge.medaillen, low(t.challenge.eingabe)) >= +el2.dataset.m)); }
    else if (id) { const d = drillsFor(n).find(x => x.id === id); const el = root.querySelector(`[id="fb-${CSS.escape(id)}"]`); if (d && el) el.innerHTML = drillFb(d, n); }
    const steps = $('.k-steps'); if (steps) steps.outerHTML = stepsHtml(n);
    const m = $('#finMsg'); if (m && m.classList.contains('warn')) { const mi = missing(n); m.textContent = mi.length ? `Noch offen: ${mi.join(', ')}.` : 'Alles eingetragen – du kannst abschließen.'; }
  }
  function bonusFb() {
    const el = dlg && dlg.querySelector('#fb-bonus'), r = bonusDay && peek(bonusDay); if (!el || !r || !r.bonus) return;
    const c = day(bonusDay).challenge, v = r.bonus.v;
    el.innerHTML = v == null ? '' : meets(v, r.bonus.ziel, low(c.eingabe)) ? `<span class="k-fb ok">${ICON.star} Bonus geknackt – Weltklasse-Einheit!</span>` : `<span class="k-fb">Knapp daneben ist auch stark. Gold hattest du schon.</span>`;
  }
  const curDayN = () => { const rt = route(); return rt.v === 'tag' ? rt.n : nextDay(); };
  function setVal(id, raw, n) {
    const t = day(n), r = rec(n);
    const inp = id === '__c' ? t.challenge.eingabe : id === '__bonus' ? t.challenge.eingabe : (drillsFor(n).find(d => d.id === id) || {}).eingabe;
    if (!inp) return;
    let v = raw === '' || raw == null ? null : Math.round(+raw);
    if (v != null && !isFinite(v)) v = null;
    if (v != null) v = clamp(v, 0, maxOf(inp));
    if (id === '__c') r.c = v; else if (id === '__bonus') { if (r.bonus) r.bonus.v = v; bonusFb(); } else if (v == null) delete r.r[id]; else r.r[id] = v;
    save();
    return v;
  }

  /* ---------- Aktionen ---------- */
  function act(a, el) {
    const v = el && el.dataset.v;
    const n = curDayN();
    switch (a) {
      case 'hand': S.hand = v; save(); render(); break;
      case 'begin': startTest('start'); render(); break;
      case 'dbl': T.dbl = v; S.draft = T; save(false); render(); break;
      case 'phase': if (v === 'd' && !T.dbl) return; if (v === 'pick') { T.d = []; T.t = []; } T.phase = v; T.sel = null; T.cur = null; S.draft = T; save(false); render(); if (v !== 'pick') requestAnimationFrame(() => $('.kb-svg')?.focus({ preventScroll: true })); break;
      case 'undo': { if (T.sel != null) T.sel = null; const arr = tArr(); if (arr.length) arr.pop(); else if (T.phase === 't') { T.phase = 'd'; T.d.pop(); } S.draft = T; save(false); render(); break; }
      case 'miss': placeDart(null); break;
      case 'zoom': T.zoom = !T.zoom; render(); break;
      case 'sel': { const i = +el.dataset.i; T.sel = T.sel === i ? null : i; render(); break; }
      case 'nudge': { const arr = tArr(), i = T.sel ?? arr.length - 1, p = arr[i]; if (!p) return; arr[i] = { x: r1(p.x + 2 * el.dataset.x), y: r1(p.y + 2 * el.dataset.y) }; S.draft = T; save(false); paintBoard(); setRead(arr[i]); const pill = root.querySelector(`.kb-pill[data-i="${i}"]`); if (pill) pill.innerHTML = `<b>${i + 1}</b> ${fieldAt(arr[i].x, arr[i].y).label}`; break; }
      case 'cancelTest': T = null; S.draft = null; save(false); render(); break;
      case 'evalTest': {
        const test = { ts: Date.now(), ctx: T.ctx, day: T.day, dbl: T.dbl, d: T.d.slice(), t: T.t.slice() };
        S.tests.push(test); const idx = S.tests.length - 1, ev = evalTest(test);
        S.tags = ev.tags;
        if (T.ctx === 'start') { S.rec = ev.level; S._pick = ev.level; }
        if (T.ctx === 'tag') { rec(T.day).testIdx = idx; }
        const ctx = T.ctx, dn = T.day; T = null; S.draft = null; save(); render();
        if (ctx === 'frei') openDialog(`${resultView(test, ev, { eyebrow: 'Board-Test', footer: '<p class="k-small">Deine Schwächen-Drills sind aktualisiert. Deine Stufe bleibt – die entscheidet der Stufentest.</p><div class="k-row"><button type="button" class="k-btn" data-act="closeDlg">Schließen</button></div>' })}`, 'k-dlg-wide');
        if (ctx === 'tag') { location.hash = 'tag-' + dn; toast('Board-Test gespeichert – Vergleich mit deinem Start siehst du im Tag.'); }
        break;
      }
      case 'pickStage': S._pick = +v; render(); break;
      case 'redoPlacement': S.tests.pop(); S._pick = null; startTest('start'); render(); break;
      case 'startCourse': { const p = S._pick || S.rec || 1; S.startStufe = p; S.cur = (p - 1) * 12 + 1; S.onboarded = true; delete S._pick; save(); location.hash = 'heute'; render(); toast(`Los geht's: Stufe ${p}, Tag ${S.cur}.`); break; }
      case 'read': case 'warm': { if (!n) return; const r = rec(n); r[a] = !r[a]; save(); el.classList.toggle('on', r[a]); el.setAttribute('aria-pressed', r[a]); el.querySelector('span').textContent = a === 'read' ? (r[a] ? 'Gelesen' : 'Lektion gelesen') : (r[a] ? 'Aufgewärmt' : 'Aufwärmen erledigt'); updateDay(n); break; }
      case 'toggle': { const id = el.dataset.id, r = rec(n); if (id === '__c') r.c = r.c ? null : 1; else if (r.r[id]) delete r.r[id]; else r.r[id] = 1; save(); const on = id === '__c' ? !!r.c : !!r.r[id]; el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); el.querySelector('span').textContent = on ? 'Erledigt' : ((id === '__c' ? day(n).challenge.eingabe : drillsFor(n).find(d => d.id === id).eingabe).label || 'Als erledigt markieren'); updateDay(n, id); break; }
      case 'step': { const id = el.dataset.id, dn = id === '__bonus' ? bonusDay : n, inEl = (el.closest('.k-num') || root).querySelector('input'); if (!dn || !inEl) return; const cur = inEl.value === '' ? null : +inEl.value; const nv = cur == null ? (+el.dataset.d > 0 ? 1 : 0) : cur + +el.dataset.d; const vv = setVal(id, String(nv), dn); inEl.value = vv ?? ''; if (id !== '__bonus') updateDay(dn, id); else bonusFb(); break; }
      case 'diff': { const r = rec(n); r.diff[el.dataset.id] = v; save(); const grp = el.parentElement; grp.querySelectorAll('button').forEach(b => { const on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); updateDay(n, el.dataset.id); break; }
      case 'dropExtra': { const r = rec(n); if (!r.noExtra.includes(v)) r.noExtra.push(v); save(); render(); break; }
      case 'finish': finishDay(+v); break;
      case 'again': { const r = rec(+v); r.done = null; r.r = {}; r.c = null; r.diff = {}; r.read = r.warm = false; r.bonus = null; if (day(+v).test) r.testIdx = null; save(); render(); break; }
      case 'closeGo': { const h = v === 'fortschritt' ? 'fortschritt' : 'heute'; if (location.hash.slice(1) !== h) history.replaceState(null, '', '#' + h); closeDialog(); break; } // onClose des Dialogs rendert
      case 'closeDlg': closeDialog(); break;
      case 'repeatPrev': { const d = +v; const r = rec(d); r.done = null; r.r = {}; r.c = null; r.diff = {}; r.read = r.warm = false; S.queue.unshift(d); S.notice = null; save(); location.hash = 'heute'; render(); break; }
      case 'dismissNotice': S.notice = null; save(); render(); break;
      case 'skipDay': { const d = +v; rec(d).skipped = true; if (S.cur <= d) S.cur = d + 1; S.notice = null; save(); location.hash = 'heute'; render(); toast(`Tag ${d} übersprungen – du findest ihn jederzeit im Plan.`); break; }
      case 'skipRepeat': { const last = S.queue[S.queue.length - 1]; S.queue = []; S.repeatWeek = null; if (last && S.cur <= last) S.cur = last + 1; save(); render(); break; }
      case 'dayTest': startTest('tag', +v); render(); break;
      case 'freeTest': startTest('frei'); render(); break;
      case 'cert': showCert(+v); break;
      case 'print': printCert(+v); break;
      case 'reset': openDialog(`<h2 class="k-h">Kurs wirklich zurücksetzen?</h2><p>Alle Trainingstage, Testergebnisse, Medaillen und Notizen werden gelöscht${Sync.user ? ' – auch in deinem Konto' : ''}. Das lässt sich nicht rückgängig machen.</p><div class="k-row"><button type="button" class="k-btn k-danger" data-act="resetYes">Ja, alles löschen</button><button type="button" class="k-btn k-ghost" data-act="closeDlg" autofocus>Abbrechen</button></div>`); break;
      case 'resetYes': { const hand = S.hand, name = S.name; S = blank(); S.hand = hand; S.name = name; T = null; save(); if (Sync.user) Sync.push(); closeDialog(); location.hash = ''; render(); toast('Kurs zurückgesetzt.'); break; }
    }
  }
  const mine = el => el && el.closest && el.closest('#kurs-app, .k-dlg');
  document.addEventListener('click', e => {
    if (!mine(e.target)) return;
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    e.preventDefault(); act(el.dataset.act, el);
  });
  document.addEventListener('input', e => {
    const el = e.target; if (!mine(el)) return;
    if (el.dataset.in != null) { const n = el.dataset.in === '__bonus' ? bonusDay : curDayN(); if (!n) return; setVal(el.dataset.in, el.value, n); if (el.dataset.in !== '__bonus') updateDay(n, el.dataset.in); }
    else if (el.dataset.note != null) { const n = curDayN(); if (!n) return; rec(n).notiz = el.value.slice(0, 2000); save(); updateDay(n); }
    else if (el.dataset.name != null) { S.name = el.value.slice(0, 60); save(); const p = document.getElementById('certPrev'); if (p && certN) p.innerHTML = certHtml(certN); }
  });
  document.addEventListener('change', e => { const el = e.target; if (!mine(el)) return; if (el.dataset.in != null) { const n = el.dataset.in === '__bonus' ? bonusDay : curDayN(); if (!n) return; const v = setVal(el.dataset.in, el.value, n); el.value = v ?? ''; if (el.dataset.in !== '__bonus') updateDay(n, el.dataset.in); } });
  window.addEventListener('hashchange', () => { if (T && T.ctx !== 'start') { T = null; S.draft = null; save(false); } closeDialog(); render(); });

  /* ---------- Start ---------- */
  root.innerHTML = '<div class="k-card k-loading" aria-busy="true"><span class="k-spin" aria-hidden="true"></span> Kurs wird geladen …</div>';
  const load = () => fetch(window.KURS_URL || '/kurs-data.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
    K = { stufen: j.stufen || [], tage: (j.tage || []).slice().sort((a, b) => a.tag - b.tag), schwaechen: j.schwaechen || {} };
    if (!K.tage.length) throw new Error('leer');
    if (S.draft && S.draft.phase) T = S.draft;
    if (S.cur > 60 && !S.queue.length) S.cur = 61;
    render();
    Sync.init();
  }).catch(() => { root.innerHTML = '<div class="k-card"><p><b>Der Kurs konnte nicht geladen werden.</b> Prüfe deine Verbindung und versuch es noch einmal.</p><button type="button" class="k-btn" id="kRetry">Erneut laden</button></div>'; document.getElementById('kRetry').onclick = load; });
  load();
})();
