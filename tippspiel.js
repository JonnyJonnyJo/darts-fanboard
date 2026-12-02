/* Oche-Liga – das Darts-Tippspiel (Supabase oder Demo-Modus)
   Mehrere Turniere (Sätze oder Legs), Turnier- und Gesamtwertung, Tipprunden gelten für alle Turniere.
   Aufbau: Login-Dialog · Mein Bereich · Reiter Tippen / Alle Tipps / Tabelle / Bonus / Tipprunden / Regeln / Konto
   Alle Texte stehen im Block W – scripts/i18n.mjs ersetzt ihn je Sprache als Ganzes. */
(() => {
  const CFG = window.DARTS_CONFIG || {};
  const $ = id => document.getElementById(id);
  const tr = s => String(s ?? '').split(' · ').map(x => (window.DARTS_RT || {})[x] || x).join(' · ');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Ältere Login-Links: ".../#tippspiel#access_token=..." → Token-Teil freilegen, damit die Anmeldung erkannt wird
  const AUTH_RE = /(access_token|error_description|error)=/;
  if (/#[^#]*#/.test(location.hash) && AUTH_RE.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#' + location.hash.split('#').pop());
  const authError = AUTH_RE.test(location.hash) && /error/.test(location.hash) ? new URLSearchParams(location.hash.slice(1)) : null;
  const cameFromLink = /access_token=/.test(location.hash) || /[?&]code=/.test(location.search);
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase);
  const sb = LIVE ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
  window.DARTS_SB = sb;
  if (!$('ktPanel')) return;

  /*W*/const W = {
    cfg: { lang: 'de', locale: 'de-DE', tz: 'Europe/Berlin', base: '/darts-tippspiel/', nameKey: '' },
    unitSets: 'Sätze', unitLegs: 'Legs', live: 'läuft', from: 'ab {0}', ended: 'beendet', clock: '{0} Uhr', bestOf: 'Best of {0} {1}',
    overall: 'Gesamtwertung', toursLabel: 'Turniere der Oche-Liga', allPlayers: 'Alle Mitspieler', group: 'Tipprunde', viewLabel: 'Wertung',
    tabs: { tipp: 'Tippen', uebersicht: 'Alle Tipps', tabelle: 'Tabelle', bonus: 'Bonus', runden: 'Tipprunden', regeln: 'Regeln', konto: 'Konto' },
    joinTitle: 'Kostenlos mittippen', joinText: 'Anmelden dauert zehn Sekunden. Kein Passwort, kein Einsatz, keine Werbung.',
    google: 'Mit Google anmelden', apple: 'Mit Apple anmelden', emailBtn: 'Mit E-Mail anmelden', signIn: 'Anmelden',
    dlgTitle: 'Anmelden und mittippen', dlgSub: 'Ein Konto für deine Tipps, die Tabelle und deine Tipprunden.', or: 'oder mit Login-Link per E-Mail',
    emailLabel: 'E-Mail-Adresse', emailPh: 'name@beispiel.de', sendLink: 'Login-Link senden', sending: 'Sende …',
    legal: 'Kein Passwort nötig. Mit der Anmeldung akzeptierst du die <a href="/teilnahmebedingungen.html">Teilnahmebedingungen</a> und die <a href="/datenschutz.html">Datenschutzerklärung</a>.',
    sentTitle: 'Schau in dein Postfach', sentText: 'Der Login-Link ist an <b>{0}</b> unterwegs. Öffne ihn auf diesem Gerät, dann bist du sofort angemeldet.', sentAgain: 'Andere Adresse verwenden', close: 'Schließen',
    linkFail: 'Link konnte nicht gesendet werden: {0}', oauthFail: 'Anmeldung nicht möglich: {0}',
    nameTitle: 'Wie heißt du in der Tabelle?', nameSub: 'Dein Spielername ist für alle Mitspieler sichtbar. Du kannst ihn später ändern.', namePh: 'z. B. Treble20Tom', nameSave: 'Los geht’s', nameBanner: 'Fast geschafft: Wähle noch deinen Spielernamen.', nameBtn: 'Spielernamen wählen',
    nameTaken: 'Dieser Name ist schon vergeben.', error: 'Fehler: {0}',
    demoLabel: 'Dein Spielername', demoBtn: 'Mitspielen',
    needLoginTip: 'Melde dich an, dann zählt dein Tipp.', needName: 'Wähle noch deinen Spielernamen, dann zählt dein Tipp.',
    inviteMsg: 'Du bist zur Tipprunde <b>{0}</b> eingeladen ({1} Mitspieler). Nach der Anmeldung bist du automatisch dabei.',
    joined: 'Du bist jetzt in der Tipprunde „{0}“.',
    hello: 'Hallo {0}', rankL: 'Platz', ofN: 'von {0}', pointsL: 'Punkte', exactL: 'Exakt', openL: 'Offene Tipps', rank: '{0}.',
    missing: ['1 Tipp fehlt noch', '{0} Tipps fehlen noch'], tipNow: 'Jetzt tippen', allTipped: 'Alle offenen Spiele sind getippt.', noOpen: 'Gerade ist kein Spiel zum Tippen offen.',
    nextLock: 'Nächster Tippschluss: {0}', relDays: 'in {0} Tagen', relHours: 'in {0} Std {1} Min', relMin: 'in {0} Min',
    shareRank: 'Platz teilen', signOut: 'Abmelden', changeName: 'Name ändern',
    soon: 'Die Spiele für {0} werden eingetragen, sobald der Spielplan feststeht (Turnierstart: {1}). Dann tippst du hier Spieltag für Spieltag: exakt 4 Punkte, knapp daneben 3, richtiger Sieger 2.',
    bonusNow: 'Jetzt schon die Bonusfragen tippen', noBonus: 'Für dieses Turnier gibt es keine Bonusfragen.',
    progress: '{0} von {1} getippt', dayDone: 'Spieltag beendet', tapHint: 'Tippe auf das Ergebnis, das du erwartest. Gespeichert wird sofort, ändern kannst du bis zum Anwurf.',
    wins: '{0} gewinnt', yourTip: 'Dein Tipp', noTip: 'Kein Tipp', saved: 'Gespeichert', result: 'Ergebnis', nextDay: 'Weiter zum {0}', lockAt: 'Tippschluss {0}',
    tipSaved: 'Tipp gespeichert: {0} {1}:{2} {3}', tipFail: 'Tipp nicht gespeichert: {0}', loadFail: 'Daten konnten nicht geladen werden: {0}',
    ovIntro: 'Hier siehst du die Tipps aller Mitspieler. Sie werden sichtbar, sobald das jeweilige Spiel begonnen hat.', ovNote: 'Tipps werden mit dem Anwurf sichtbar.', top50: 'Top 50',
    player: 'Spieler', pts: 'Pkt', noTipsDay: 'Noch keine Tipps für diesen Spieltag.', legend: ['exakt', 'knapp', 'Sieger', 'daneben'],
    noPlayers: 'Noch keine Mitspieler. Sei die oder der Erste!', nPlayers: '{0} Mitspieler', lastDay: 'letzter Spieltag: {0}',
    thRank: 'Pl.', thDay: 'Spieltag', thDayT: 'Punkte am letzten Spieltag', thWins: 'Siege', thWinsT: 'Spieltagssiege', thExact: 'Exakt', thExactT: 'Exakte Treffer', thBonus: 'Bonus', thPoints: 'Punkte',
    up: '{0} Plätze besser', down: '{0} Plätze schlechter', you: 'Du',
    choose: 'Bitte wählen', chooseNum: 'Anzahl wählen', choosePlayer: 'Spieler wählen', answer: 'Lösung: {0}', qPts: '{0} P.', closes: 'Tippschluss {0}', closed: 'Tippschluss vorbei',
    bonusSave: 'Bonus-Tipps speichern', saving: 'Speichere …', bonusSaved: '{0} Bonus-Tipps gespeichert.', bonusEmpty: 'Noch nichts ausgefüllt.', saveFail: 'Speichern fehlgeschlagen: {0}',
    demoNo: 'Im Demo-Modus nicht verfügbar.', groupsDown: 'Tipprunden sind gerade nicht erreichbar.',
    groupsIntro: 'Eigene Tabelle mit Freunden, Familie, Kollegen oder Verein: Runde erstellen, Link per WhatsApp teilen, fertig. Alle tippen ganz normal, Tabelle und Tippübersicht zeigen dann nur eure Runde.',
    gMembers: '{0} Mitspieler', gCode: 'Code {0}', gInvite: 'Einladen', gCopy: 'Link kopieren', gTable: 'Tabelle', gLeave: 'Verlassen',
    gNew: 'Neue Tipprunde gründen', gNewPh: 'z. B. Dartclub Oelde', gCreate: 'Erstellen', gJoin: 'Mit Code beitreten', gJoinPh: '8 Zeichen', gJoinBtn: 'Beitreten',
    gCreated: 'Tipprunde „{0}“ erstellt. Jetzt Link teilen!', gLeaveQ: 'Tipprunde wirklich verlassen? Deine Tipps bleiben erhalten.', gLeft: 'Tipprunde verlassen.', gLogin: 'Melde dich an, um eine Tipprunde zu gründen oder beizutreten.',
    copied: 'Einladungslink kopiert. Jetzt zum Beispiel in WhatsApp einfügen.', sharePrompt: 'Diesen Link teilen:',
    rulesFoot: 'Teilnahme kostenlos, kein Einsatz, keine Gewinne. <a href="/teilnahmebedingungen.html">Teilnahmebedingungen</a>',
    remindLabel: '<b>Tippspiel-Mails</b> – an jedem Turniertag morgens: deine Punkte, der Spieltagsbeste deiner Tipprunden und eine Erinnerung, wenn Tipps fehlen',
    remindOn: 'Tippspiel-Mails an: Du bekommst an Turniertagen morgens dein Spieltags-Update.', remindOff: 'Tippspiel-Mails aus.',
    accTitle: 'Dein Konto', accName: 'Spielername', accMail: 'Angemeldet mit', accRename: 'Ändern', accRenamed: 'Spielername geändert.', accLogin: 'Du bist nicht angemeldet.',
    shareHead: 'MEIN PLATZ IN DER OCHE-LIGA', shareFoot: '{0} · inoffizielle Fanseite', shareText: 'Ich bin {0}. von {1} in der Oche-Liga ({2}) – tipp mit:',
    shareOf: 'von {0} Tippern', sharePts: '{0} Punkte', shareSub: '{0} exakte Treffer · {1} Bonuspunkte', shareCta: 'Tipp mit: dartsaktuell.com/darts-tippspiel', shareFile: 'mein-platz-darts-tippspiel.png',
    shareSaved: 'Bild gespeichert. Jetzt zum Beispiel in WhatsApp oder Instagram teilen.',
    invite: 'Tipp mit mir in unserer Tipprunde „{0}“ in der Oche-Liga – Darts-WM, Premier League und mehr, kostenlos:', inviteTitle: 'Oche-Liga Tipprunde',
    linkExpired: 'Der Login-Link ist abgelaufen oder wurde schon benutzt. Bitte fordere einen neuen an.', authFail: 'Anmeldung fehlgeschlagen: {0}',
    homeTop: 'Tabelle', homeAll: 'Ganze Tabelle', homeGo: 'Weiter tippen', homeEmpty: 'Noch ist die Tabelle leer. Hol dir Platz 1.', homeJoined: '{0} Tipper sind schon dabei. Die Tabelle startet mit dem ersten Spiel.',
    rules: [
      '<b>4 Punkte</b> – exaktes Ergebnis in Sätzen bzw. Legs (Tipp 3:1, Ergebnis 3:1)',
      '<b>3 Punkte</b> – richtiger Sieger, Differenz nur um 1 daneben (Tipp 3:1, Ergebnis 3:2 oder 3:0)',
      '<b>2 Punkte</b> – richtiger Sieger (Tipp 3:0, Ergebnis 3:2)',
      '<b>0 Punkte</b> – falscher Sieger',
      '<b>Bonusfragen</b> – Punkte laut Frage, der Tippschluss steht bei jeder Frage (meist der Turnierstart)',
      '<b>Tippschluss</b> – bei jedem Spiel der Anwurf. Danach sind alle Tipps in der Tippübersicht sichtbar.',
      '<b>Gleichstand</b> – mehr exakte Treffer liegen vorne',
      '<b>Spieltagssieger</b> – wer an einem Turniertag die meisten Punkte holt',
      '<b>Turniere</b> – jedes Turnier hat eine eigene Tabelle, die Gesamtwertung zählt alle Turniere zusammen. Deine Tipprunden gelten für alle Turniere.'
    ]
  };/*W*/

  const TZ = W.cfg.tz, LOC = W.cfg.locale;
  const f = (s, ...a) => String(s).replace(/\{(\d)\}/g, (_, i) => a[+i]);
  const pl = (arr, n) => f(arr[n === 1 ? 0 : 1], n);
  const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
  const dayLabel = (d, long) => new Date(d + 'T12:00:00').toLocaleDateString(LOC, long ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short', day: 'numeric', month: 'numeric' });
  const wd = d => new Date(d + 'T12:00:00').toLocaleDateString(LOC, { weekday: 'short' }).replace('.', '');
  const dm = d => new Date(d + 'T12:00:00').toLocaleDateString(LOC, { day: 'numeric', month: 'numeric' });
  const timeOf = iso => f(W.clock, new Date(iso).toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit', timeZone: TZ }));
  const fmt = d => new Date(d).toLocaleString(LOC, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: TZ });
  const shortDay = d => new Date(d + 'T12:00:00').toLocaleDateString(LOC, { day: 'numeric', month: 'short' });
  const isOpen = d => Date.now() < new Date(d).getTime();
  const last = n => String(n || '').trim().split(/\s+/).pop();
  const rel = iso => { const m = Math.max(1, Math.round((new Date(iso) - Date.now()) / 6e4)); return m >= 2880 ? f(W.relDays, Math.floor(m / 1440)) : m >= 60 ? f(W.relHours, Math.floor(m / 60), m % 60) : f(W.relMin, m); };
  // Punkte wie in der Datenbank (public.tip_points): exakt 4, Sieger + Satzdifferenz knapp daneben 3, Sieger 2
  const pts = (t1, t2, r1, r2) => {
    if ([t1, t2, r1, r2].some(v => v == null)) return null;
    if (t1 === r1 && t2 === r2) return 4;
    if (Math.sign(t1 - t2) !== Math.sign(r1 - r2)) return 0;
    return Math.abs((t1 - t2) - (r1 - r2)) === 1 ? 3 : 2;
  };
  const tName = t => t ? ((W.cfg.nameKey && t[W.cfg.nameKey]) || t.name) : '';
  const uWord = m => ((m && m.unit) || (cur() || {}).unit) === 'legs' ? W.unitLegs : W.unitSets;

  let tours = [], tid = null, allM = [], allQ = [], overallBoard = false;
  let user = null, profile = null, questions = [], matches = [], board = [], myM = {}, myB = {}, busy = false;
  let remind = null, groups = [], groupsOk = true, view = '', viewBoard = null, invite = null, overview = [];
  let dlg = '', sentTo = '', dlgNote = '', loaded = false;
  const TAB_KEYS = ['tipp', 'uebersicht', 'tabelle', 'bonus', 'runden', 'regeln', 'konto'];
  const hashTab = () => TAB_KEYS.includes(location.hash.slice(1)) ? location.hash.slice(1) : '';
  let tab = hashTab() || 'tipp', tipDay = null, ovDay = null;
  const INVITE_URL = c => `${location.origin}${W.cfg.base}?runde=${c}`;
  const ls = { get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} } };
  const pend = { get: () => ls.get('tippRunde'), set: v => ls.set('tippRunde', v) };
  { const c = new URLSearchParams(location.search).get('runde'); if (c && /^[A-Za-z2-9]{8}$/.test(c)) pend.set(c.toUpperCase()); }
  view = ls.get('tippView');

  /* ---------- Demo-Modus ---------- */
  const DEMO_LOCK = '2026-12-11T20:00:00+01:00';
  const ROUNDS = ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale', 'Weltmeister'];
  const DEMO_Q = [
    { id: 1, question: 'Wer wird Weltmeister?', points: 10, kind: 'text', locks_at: DEMO_LOCK },
    { id: 2, question: 'Wer wird Vize-Weltmeister?', points: 6, kind: 'text', locks_at: DEMO_LOCK },
    { id: 3, question: 'Wie weit kommt Titelverteidiger Luke Littler?', points: 5, kind: 'select', options: ROUNDS, locks_at: DEMO_LOCK },
    { id: 4, question: 'Wie weit kommt der beste deutsche Spieler?', points: 5, kind: 'select', options: ROUNDS, locks_at: DEMO_LOCK },
    { id: 5, question: 'Wie viele 9-Darter fallen im ganzen Turnier?', points: 5, kind: 'number', locks_at: DEMO_LOCK }
  ];
  const store = {
    get() { try { return JSON.parse(localStorage.getItem('tippDemo')) || {}; } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem('tippDemo', JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Meldungen (kleine Einblendung unten) ---------- */
  let sayT = 0;
  const say = (t, bad) => {
    const m = $('tMsg'); if (!m) return;
    m.textContent = t; m.classList.toggle('bad', !!bad); m.classList.toggle('on', !!t);
    const dm = $('tDMsg'); if (dm) dm.textContent = bad && dlg ? t : ''; // im offenen Dialog liegt die Einblendung hinter dem Schleier
    clearTimeout(sayT); if (t) sayT = setTimeout(() => m.classList.remove('on'), bad ? 8000 : 3500);
  };

  /* ---------- Turniere ---------- */
  const todayStr = () => new Date().toLocaleDateString('sv-SE', { timeZone: TZ });
  const addDays = (d, n) => new Date(Date.parse(d + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const tStatus = t => { const d = todayStr(); return d < t.starts_on ? 'next' : d > t.ends_on ? 'done' : 'live'; };
  const cur = () => tours.find(t => t.id === tid) || null;
  const tKeep = { get() { try { return sessionStorage.getItem('tippTour') || ''; } catch (e) { return ''; } }, set(v) { try { sessionStorage.setItem('tippTour', v); } catch (e) {} } };
  // Turniere der letzten 60 und der nächsten 120 Tage, das gewählte immer
  const shownTours = () => tours.filter(t => t.id === tid || (t.ends_on >= addDays(todayStr(), -60) && t.starts_on <= addDays(todayStr(), 120)));
  function pickTour() {
    if (!tours.length) { tid = null; return; }
    if (tid && tours.some(t => t.id === tid)) return;
    const want = new URLSearchParams(location.search).get('turnier') || tKeep.get(), hit = tours.find(t => t.slug === want);
    if (hit) { tid = hit.id; return; }
    const d = todayStr();
    const t = tours.find(t => tStatus(t) === 'live') || [...tours].reverse().find(t => tStatus(t) === 'done' && addDays(t.ends_on, 3) >= d) || tours.find(t => tStatus(t) === 'next') || tours[tours.length - 1];
    tid = t.id;
  }
  function applyTour() { matches = allM.filter(m => m.tournament_id === tid); questions = allQ.filter(q => q.tournament_id === tid); }

  /* ---------- Laden ---------- */
  async function loadPublic() {
    if (!LIVE) { questions = DEMO_Q; matches = []; const d = store.get(); board = d.name ? [{ rank: 1, display_name: d.name, points: 0, exact_hits: 0, winner_hits: 0, bonus_points: 0, tips: Object.keys(d.b || {}).length }] : []; return; }
    const [tq, q, m] = await Promise.all([
      sb.from('tournaments').select('*').order('starts_on'),
      sb.from('bonus_questions').select('*').order('sort'),
      sb.from('matches').select('*').order('starts_at')
    ]);
    if (tq.error || q.error || m.error) throw (tq.error || q.error || m.error);
    tours = tq.data || []; allQ = q.data; allM = m.data; pickTour(); applyTour();
    const l = await sb.rpc('leaderboard', overallBoard || !tid ? {} : { p_tournament: tid });
    if (l.error) throw l.error;
    board = l.data;
  }
  async function loadMine() {
    myM = {}; myB = {};
    if (!LIVE) { const d = store.get(); profile = d.name ? { display_name: d.name } : null; myB = d.b || {}; myM = d.m || {}; return; }
    if (!user) { profile = null; groups = []; return; }
    const [p, mt, bt] = await Promise.all([
      sb.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      sb.from('match_tips').select('*').eq('user_id', user.id),
      sb.from('bonus_tips').select('*').eq('user_id', user.id)
    ]);
    profile = p.data || null;
    try { const rp = await sb.from('reminder_prefs').select('enabled').eq('user_id', user.id).maybeSingle(); remind = rp.data ? rp.data.enabled : false; } catch (e) { remind = null; }
    (mt.data || []).forEach(t => myM[t.match_id] = { sets1: t.sets1, sets2: t.sets2 });
    (bt.data || []).forEach(t => myB[t.question_id] = t.value);
    if (profile) {
      const pc = pend.get();
      if (pc) { const j = await sb.rpc('join_tip_group', { p_code: pc }); pend.set(''); if (!j.error) { say(f(W.joined, j.data)); setView(pc); } else say(j.error.message, true); }
      const g = await sb.rpc('my_tip_groups'); groupsOk = !g.error; groups = g.data || [];
    } else groups = [];
  }
  async function loadInvite() {
    const pc = pend.get(); invite = null;
    if (!LIVE || !pc || profile) return;
    const r = await sb.rpc('tip_group_info', { p_code: pc });
    if (!r.error && r.data && r.data[0]) invite = { code: pc, ...r.data[0] }; else pend.set('');
  }
  async function loadView() {
    viewBoard = null;
    if (!LIVE) return;
    if (view && !groups.some(g => g.code === view)) setView('');
    const tp = tid ? { p_tournament: tid } : {};
    if (view) { const r = await sb.rpc('group_leaderboard', overallBoard ? { p_code: view } : { p_code: view, ...tp }); if (!r.error) viewBoard = r.data; }
    if (matches.some(m => !isOpen(m.starts_at))) {
      const o = await sb.rpc('tip_overview', view ? { p_code: view, ...tp } : tp);
      if (!o.error) overview = o.data || [];
    } else overview = [];
  }
  async function refresh() {
    try { await loadPublic(); await loadMine(); await loadInvite(); await loadView(); }
    catch (e) { say(f(W.loadFail, e.message || e), true); }
    loaded = true;
    // Anmeldung abgeschlossen, aber noch kein Spielername → Dialog öffnen
    if (LIVE && user && !profile) { if (dlg !== 'name') openDlg('name'); } else if (dlg === 'name' || (dlg && profile)) closeDlg();
    if (invite && !user && !dlg && !ls.get('tippInvSeen')) { ls.set('tippInvSeen', '1'); openDlg('login'); }
    render();
  }
  function setView(v) { view = v || ''; ls.set('tippView', view); }

  /* ---------- Hilfen ---------- */
  const days = () => [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
  const startedDays = () => days().filter(d => matches.some(m => dayOf(m.starts_at) === d && !isOpen(m.starts_at)));
  const viewName = () => view ? (groups.find(g => g.code === view) || {}).name || W.group : W.allPlayers;
  const myName = () => profile && profile.display_name;
  const curBoard = () => view && viewBoard ? viewBoard : board;
  const openMatches = () => matches.filter(m => isOpen(m.starts_at));
  const missingTips = () => profile ? openMatches().filter(m => !myM[m.id]) : [];
  const pcls = p => p == null ? '' : ` p${p}`;
  const initial = n => esc(String(n || '?').trim().charAt(0).toUpperCase());
  const G_ICON = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const A_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>';
  const M_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18v12H3z M3 7l9 6 9-6"/></svg>';
  const socials = () => (CFG.oauth || []).map(p => `<button class="tsocial tsocial-${p}" type="button" data-oauth="${p}">${p === 'google' ? G_ICON + W.google : A_ICON + W.apple}</button>`).join('');

  /* ---------- Login-Dialog ---------- */
  function renderDlg() {
    const d = $('tLoginDlg'); if (!d) return;
    const x = `<button class="tp-x" type="button" data-dlgclose aria-label="${W.close}">×</button>`;
    const inv = invite ? `<p class="tp-note-box">${f(W.inviteMsg, esc(invite.name), invite.members)}</p>` : '';
    const note = dlgNote ? `<p class="tp-note-box">${esc(dlgNote)}</p>` : '';
    let html;
    if (dlg === 'name') {
      html = `${x}<h3>${W.nameTitle}</h3><p class="tp-dsub">${W.nameSub}</p>${note}
        <form id="tName" class="tp-form"><input id="tN" maxlength="24" minlength="2" required placeholder="${W.namePh}" autocomplete="nickname" aria-label="${W.accName}"><button class="btn-r" type="submit">${W.nameSave}</button></form>`;
    } else if (dlg === 'sent') {
      html = `${x}<div class="tp-sent">${M_ICON}</div><h3>${W.sentTitle}</h3><p class="tp-dsub">${f(W.sentText, esc(sentTo))}</p>
        <button class="tbtn" type="button" data-dlg="login">${W.sentAgain}</button>`;
    } else {
      const prov = socials();
      html = `${x}<h3>${W.dlgTitle}</h3><p class="tp-dsub">${W.dlgSub}</p>${inv}${note}
        ${prov ? `<div class="tsocials">${prov}</div><p class="tp-or"><span>${W.or}</span></p>` : ''}
        <form id="tLogin" class="tp-form"><label for="tE">${W.emailLabel}</label><input id="tE" type="email" required autocomplete="email" placeholder="${W.emailPh}"><button class="btn-r" type="submit">${W.sendLink}</button></form>
        <p class="tp-legal">${W.legal}</p>`;
    }
    d.innerHTML = `<div class="tp-dlg-in">${html}<p class="tp-dmsg" id="tDMsg" role="alert"></p></div>`;
  }
  function openDlg(kind, note) {
    const d = $('tLoginDlg'); if (!d) return;
    if (!LIVE) { const a = $('tAccount'); if (a) a.scrollIntoView({ block: 'center' }); const n = $('tN'); if (n) n.focus({ preventScroll: true }); return; }
    dlg = kind; dlgNote = note || ''; renderDlg();
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
    const i = d.querySelector('input'); if (i && kind === 'name') i.focus();
  }
  function closeDlg() { const d = $('tLoginDlg'); dlg = ''; dlgNote = ''; if (d && d.open) { try { d.close(); } catch (e) { d.removeAttribute('open'); } } }
  const askLogin = note => openDlg(LIVE && user && !profile ? 'name' : 'login', note);

  /* ---------- Kopfzeile der Seite: Anmelden-Knopf ---------- */
  function renderNav() {
    const a = $('navAcc'); if (!a) return;
    const n = myName();
    if (LIVE) ls.set('tippName', n || '');
    a.classList.toggle('in', !!n);
    const t = a.querySelector('.navacc-t'), i = a.querySelector('.navacc-i');
    if (t) t.textContent = n || W.signIn;
    if (i) i.textContent = n ? String(n).trim().charAt(0).toUpperCase() : '';
  }

  /* ---------- Mein Bereich ---------- */
  function renderAccount() {
    const a = $('tAccount'); if (!a) return;
    if (!loaded) { a.innerHTML = '<div class="tp-skel" aria-hidden="true"></div>'; return; }
    if (!LIVE && !profile) {
      a.innerHTML = `<div class="tp-join"><div><b>${W.joinTitle}</b><span>${W.joinText}</span></div><form id="tName" class="tp-form frow"><input id="tN" maxlength="24" minlength="2" required placeholder="${W.namePh}" aria-label="${W.demoLabel}"><button class="btn-r" type="submit">${W.demoBtn}</button></form></div>`;
    } else if (LIVE && !user) {
      a.innerHTML = `<div class="tp-join"><div><b>${W.joinTitle}</b><span>${invite ? f(W.inviteMsg, esc(invite.name), invite.members) : W.joinText}</span></div>
        <div class="tp-join-b">${socials()}<button class="tsocial tsocial-mail" type="button" data-dlg="login">${M_ICON}${W.emailBtn}</button></div></div>`;
    } else if (LIVE && !profile) {
      a.innerHTML = `<div class="tp-join"><div><b>${W.nameBanner}</b><span>${W.nameSub}</span></div><div class="tp-join-b"><button class="btn-r" type="button" data-dlg="name">${W.nameBtn}</button></div></div>`;
    } else {
      const list = curBoard(), me = list.find(r => r.display_name === myName());
      const open = openMatches(), miss = missingTips(), next = (miss[0] || open[0]);
      const cta = miss.length ? `<button class="btn-r tp-cta" type="button" data-gotip>${pl(W.missing, miss.length)}<span>${W.tipNow}</span></button>` : `<p class="tp-ok">${open.length ? W.allTipped : W.noOpen}</p>`;
      const runde = groups.length ? `<label class="tp-view"><span>${W.viewLabel}</span><select id="tRunde"><option value="">${W.allPlayers}</option>${groups.map(g => `<option value="${esc(g.code)}"${g.code === view ? ' selected' : ''}>${esc(g.name)} (${g.members})</option>`).join('')}</select></label>` : '';
      a.innerHTML = `<div class="tp-me">
        <div class="tp-me-top"><span class="tp-av" aria-hidden="true">${initial(myName())}</span><div class="tp-who"><b>${f(W.hello, esc(myName()))}</b><span>${esc(viewName())}${cur() ? ', ' + esc(tName(cur())) : ''}</span></div>
          <div class="tp-me-act">${me ? `<button class="tp-ghost" id="tShareImg" type="button">${W.shareRank}</button>` : ''}<button class="tp-ghost" type="button" data-tab="konto">${W.tabs.konto}</button></div></div>
        <div class="tp-stats">
          <div><b>${me ? f(W.rank, me.rank) : '–'}</b><span>${W.rankL}${list.length ? ' ' + f(W.ofN, list.length) : ''}</span></div>
          <div><b>${me ? me.points : 0}</b><span>${W.pointsL}</span></div>
          <div><b>${me ? me.exact_hits : 0}</b><span>${W.exactL}</span></div>
          <div class="${miss.length ? 'warn' : ''}"><b>${miss.length}</b><span>${W.openL}</span></div>
        </div>
        <div class="tp-me-foot">${cta}${next ? `<span class="tp-lock">${f(W.nextLock, fmt(next.starts_at))} (${rel(next.starts_at)})</span>` : ''}${runde}</div>
      </div>`;
    }
    renderNav(); renderHome();
  }

  /* ---------- Startseite: kleine Tabelle im Kopfbereich ---------- */
  function renderHome() {
    const h = $('tHome'); if (!h || !loaded) return;
    const top = board.slice(0, 5), t = cur(), started = top.length && top[0].points > 0;
    h.hidden = false;
    h.innerHTML = `<div class="hb-head"><b>${W.homeTop}</b><span>${t ? esc(tName(t)) : ''}</span></div>`
      + (top.length && !started ? `<p class="hb-empty">${f(W.homeJoined, board.length)}</p><div class="hb-avs" aria-hidden="true">${board.slice(0, 8).map(r => `<span>${initial(r.display_name)}</span>`).join('')}${board.length > 8 ? `<span class="more">+${board.length - 8}</span>` : ''}</div>`
      : top.length ? `<ol class="hb-list">${top.map(r => `<li${r.display_name === myName() ? ' class="me"' : ''}><span class="hb-r">${r.rank}</span><span class="hb-n">${esc(r.display_name)}</span><b>${r.points}</b></li>`).join('')}</ol>` : `<p class="hb-empty">${W.homeEmpty}</p>`)
      + `<a class="hb-all" href="${W.cfg.base}#tabelle">${W.homeAll} (${f(W.nPlayers, board.length)})</a>`;
    const c = $('tHomeCta'); if (c && profile) { const n = missingTips().length; c.textContent = n ? pl(W.missing, n) : W.homeGo; }
  }

  /* ---------- Turniere & Reiter ---------- */
  function renderTours() {
    const bar = $('ktTours'); if (!bar) return;
    const list = shownTours();
    bar.hidden = list.length < 2;
    bar.setAttribute('aria-label', W.toursLabel);
    bar.innerHTML = list.map(t => { const st = tStatus(t); return `<button type="button" class="kt-tour${t.id === tid ? ' on' : ''}${st === 'live' ? ' live' : ''}${st === 'done' ? ' done' : ''}" data-tour="${t.id}" aria-pressed="${t.id === tid}"><b>${esc(tName(t))}</b><span>${st === 'live' ? W.live : st === 'next' ? f(W.from, shortDay(t.starts_on)) : W.ended}</span></button>`; }).join('');
  }
  function renderTabs() {
    const miss = missingTips().length, bq = profile ? questions.filter(q => isOpen(q.locks_at) && !myB[q.id]).length : 0;
    const keys = TAB_KEYS.filter(k => k !== 'konto' || user || (!LIVE && profile) || (!loaded && tab === 'konto'));
    if (loaded && !keys.includes(tab)) tab = 'tipp';
    $('ktTabs').innerHTML = keys.map(k => { const n = k === 'tipp' ? miss : k === 'bonus' ? bq : 0; return `<button type="button" role="tab" class="kt-tab${k === tab ? ' on' : ''}" data-tab="${k}" aria-selected="${k === tab}">${W.tabs[k]}${n ? `<i>${n}</i>` : ''}</button>`; }).join('');
    const on = $('ktTabs').querySelector('.on'); if (on && on.scrollIntoView && $('ktTabs').scrollWidth > $('ktTabs').clientWidth) $('ktTabs').scrollLeft = Math.max(0, on.offsetLeft - 24);
  }
  const dayChips = (list, sel, attr, marks) => list.length > 1 ? `<div class="kt-days" role="group">${list.map(d => { const mk = marks ? marks(d) : ''; return `<button type="button" class="dchip${d === sel ? ' on' : ''}${mk === 'past' ? ' past' : ''}" ${attr}="${d}" aria-pressed="${d === sel}"><small>${wd(d)}</small><b>${dm(d)}</b>${mk === 'ok' ? '<i class="ok">✓</i>' : mk && mk !== 'past' ? `<i>${mk}</i>` : ''}</button>`; }).join('')}</div>` : '';

  /* ---------- Tippen ---------- */
  function matchCard(m) {
    const need = (m.best_of + 1) / 2, t = myM[m.id], open = isOpen(m.starts_at);
    const done = m.sets1 != null && m.sets2 != null, p = done && t ? pts(t.sets1, t.sets2, m.sets1, m.sets2) : null;
    const side = (name, isA) => {
      const won = done && (isA ? m.sets1 > m.sets2 : m.sets2 > m.sets1), picked = t && (isA ? t.sets1 > t.sets2 : t.sets2 > t.sets1);
      const chips = open ? `<div class="mc-chips" role="group" aria-label="${esc(f(W.wins, name))}">${Array.from({ length: need }, (_, i) => { const a = isA ? need : i, b = isA ? i : need, on = t && t.sets1 === a && t.sets2 === b; return `<button type="button" class="oc${on ? ' on' : ''}" data-pick="${m.id}:${a}:${b}" aria-pressed="${!!on}">${a}:${b}</button>`; }).join('')}</div>` : '';
      return `<div class="mc-side${isA ? '' : ' b'}${picked ? ' pick' : ''}${won ? ' won' : ''}${done && !won ? ' lost' : ''}"><span class="mc-name">${esc(name)}</span>${chips}</div>`;
    };
    const mid = done ? `<span class="mc-res">${m.sets1}:${m.sets2}</span>` : open ? '<span class="mc-vs">:</span>' : `<span class="mc-live">${W.live}</span>`;
    const foot = open ? '' : `<div class="mc-foot">${t ? `<span>${W.yourTip} <b>${t.sets1}:${t.sets2}</b></span>` : `<span class="none">${W.noTip}</span>`}${p != null ? `<span class="kt-pts${pcls(p)}">+${p}</span>` : ''}</div>`;
    return `<article class="mc${open ? '' : ' closed'}${t ? ' tipped' : ''}${need > 4 ? ' many' : ''}" id="mc${m.id}"><div class="mc-body">${side(m.player1, true)}${mid}${side(m.player2, false)}</div>${foot}</article>`;
  }
  function panelTipp() {
    if (!matches.length) { const t = cur(); return (t ? `<p class="tp-empty">${f(W.soon, esc(tName(t)), dayLabel(t.starts_on, true))}</p>` : '') + (questions.length ? `<p><button class="btn-r" type="button" data-tab="bonus">${W.bonusNow}</button></p>` : ''); }
    const ds = days();
    if (!tipDay || !ds.includes(tipDay)) tipDay = ds.find(d => matches.some(m => dayOf(m.starts_at) === d && isOpen(m.starts_at))) || ds[ds.length - 1];
    const rows = matches.filter(m => dayOf(m.starts_at) === tipDay), openRows = rows.filter(m => isOpen(m.starts_at));
    const marks = d => { const r = matches.filter(m => dayOf(m.starts_at) === d), o = r.filter(m => isOpen(m.starts_at)); if (!o.length) return 'past'; if (!profile) return ''; const n = o.filter(m => !myM[m.id]).length; return n ? String(n) : 'ok'; };
    let lastHead = '';
    const body = rows.map(m => {
      const head = `${timeOf(m.starts_at)}|${m.round}|${m.best_of}|${m.unit || ''}`;
      const h = head !== lastHead ? `<h4 class="kt-sess"><b>${timeOf(m.starts_at)}</b><span>${esc(tr(m.round))}, ${f(W.bestOf, m.best_of, uWord(m))}</span></h4>` : ''; lastHead = head;
      return h + matchCard(m);
    }).join('');
    const tipped = openRows.filter(m => myM[m.id]).length;
    const prog = openRows.length ? `<div class="tp-prog"><span id="tProgT">${profile ? f(W.progress, tipped, openRows.length) : f(W.lockAt, fmt(openRows[0].starts_at))}</span>${profile ? `<div class="tp-bar"><i id="tProgB" style="width:${Math.round(tipped / openRows.length * 100)}%"></i></div>` : ''}</div>` : `<div class="tp-prog"><span>${W.dayDone}</span></div>`;
    const ni = ds.indexOf(tipDay), nd = ds[ni + 1];
    return dayChips(ds, tipDay, 'data-tday', marks)
      + `<div class="tp-dayhead"><h3 class="kt-h">${dayLabel(tipDay, true)}</h3>${prog}</div>`
      + (openRows.length ? `<p class="tp-hint">${W.tapHint}</p>` : '')
      + `<div class="mc-list">${body}</div>`
      + (nd ? `<p class="tp-next"><button class="tbtn" type="button" data-tday="${nd}">${f(W.nextDay, dayLabel(nd))} →</button></p>` : '');
  }

  /* ---------- Alle Tipps ---------- */
  function viewSwitch() {
    const sw = tours.length ? `<div class="seg" role="group"><button type="button" class="${overallBoard ? '' : 'on'}" data-scope="t" aria-pressed="${!overallBoard}">${esc(tName(cur()))}</button><button type="button" class="${overallBoard ? 'on' : ''}" data-scope="all" aria-pressed="${overallBoard}">${W.overall}</button></div>` : '';
    return `<div class="tp-filter">${sw}</div>`;
  }
  function panelUebersicht() {
    const sd = startedDays();
    if (!sd.length) return `<p class="tp-empty">${W.ovIntro}</p>`;
    if (!ovDay || !sd.includes(ovDay)) ovDay = sd[sd.length - 1];
    const ms = matches.filter(m => dayOf(m.starts_at) === ovDay && !isOpen(m.starts_at));
    const names = [...new Set(overview.map(o => o.display_name))];
    const by = {}; overview.forEach(o => { (by[o.display_name] = by[o.display_name] || {})[o.match_id] = o; });
    const rows = names.map(n => {
      let sum = 0;
      const cells = ms.map(m => { const o = (by[n] || {})[m.id]; if (o && o.points != null) sum += o.points; return `<td class="c${o ? pcls(o.points) : ''}">${o ? `${o.sets1}:${o.sets2}${o.points != null ? `<sup>${o.points}</sup>` : ''}` : '–'}</td>`; }).join('');
      return { n, sum, html: cells };
    }).filter(r => ms.some(m => (by[r.n] || {})[m.id])).sort((a, b) => b.sum - a.sum || a.n.localeCompare(b.n));
    return dayChips(sd, ovDay, 'data-oday')
      + `<div class="tp-dayhead"><h3 class="kt-h">${dayLabel(ovDay, true)}</h3><div class="tp-prog"><span>${esc(viewName())}${view ? '' : ', ' + W.top50}</span></div></div>`
      + `<div class="kt-scroll"><table class="kt-ov"><thead><tr><th class="sticky">${W.player}</th>${ms.map(m => `<th title="${esc(m.player1)} – ${esc(m.player2)}">${esc(last(m.player1))}<br>${esc(last(m.player2))}<br><span class="kt-res">${m.sets1 != null ? `${m.sets1}:${m.sets2}` : W.live}</span></th>`).join('')}<th>${W.pts}</th></tr></thead>
      <tbody>${rows.map(r => `<tr${r.n === myName() ? ' class="me"' : ''}><td class="sticky">${esc(r.n)}</td>${r.html}<td class="sum">${r.sum}</td></tr>`).join('') || `<tr><td class="note" colspan="${ms.length + 2}">${W.noTipsDay}</td></tr>`}</tbody></table></div>
      <p class="kt-legend">${[4, 3, 2, 0].map((p, i) => `<span><span class="c p${p}">${p}</span> ${W.legend[i]}</span>`).join('')}<span class="lg-note">${W.ovNote}</span></p>`;
  }

  /* ---------- Tabelle ---------- */
  function panelTabelle() {
    const list = curBoard(), sw = viewSwitch();
    if (!list.length) return sw + `<p class="tp-empty">${W.noPlayers}</p>`;
    // Spieltagspunkte aus der Tippübersicht: Spieltagssieger, Punkte am letzten Spieltag, Bewegung gegenüber vorher
    const done = days().filter(d => matches.some(m => dayOf(m.starts_at) === d && m.sets1 != null));
    const dayPts = {};
    overview.forEach(o => { if (o.points == null) return; const m = matches.find(x => x.id === o.match_id); if (!m) return; const d = dayOf(m.starts_at); const x = dayPts[o.display_name] = dayPts[o.display_name] || {}; x[d] = (x[d] || 0) + o.points; });
    const wins = {};
    done.forEach(d => { const best = Math.max(0, ...Object.values(dayPts).map(x => x[d] || 0)); if (best > 0) Object.entries(dayPts).forEach(([n, x]) => { if ((x[d] || 0) === best) wins[n] = (wins[n] || 0) + 1; }); });
    const lastD = overallBoard ? null : done[done.length - 1];
    const before = list.map(r => ({ n: r.display_name, p: r.points - ((dayPts[r.display_name] || {})[lastD] || 0) })).sort((a, b) => b.p - a.p);
    const prevRank = {}; before.forEach((r, i) => { prevRank[r.n] = i === 0 || r.p !== before[i - 1].p ? i + 1 : prevRank[before[i - 1].n]; });
    const known = n => !view ? Object.prototype.hasOwnProperty.call(dayPts, n) : true;
    const pod = list.length >= 3 && list[0].points > 0 ? `<ol class="podium">${[1, 0, 2].map(i => { const r = list[i]; return `<li class="pd${i + 1}${r.display_name === myName() ? ' me' : ''}"><span class="pd-av">${initial(r.display_name)}</span><b>${esc(r.display_name)}</b><span class="pd-p">${r.points} ${W.pointsL}</span><i>${r.rank}</i></li>`; }).join('')}</ol>` : '';
    return sw + `<p class="tp-meta"><b>${esc(viewName())}</b><span>${esc(overallBoard ? W.overall : tName(cur()))}</span><span>${f(W.nPlayers, list.length)}</span>${lastD ? `<span>${f(W.lastDay, dayLabel(lastD))}</span>` : ''}</p>${pod}
      <div class="kt-scroll"><table class="kt-tab-t"><thead><tr><th class="r">${W.thRank}</th>${lastD ? '<th></th>' : ''}<th>${W.player}</th>${lastD ? `<th class="r" title="${W.thDayT}">${W.thDay}</th><th class="r hm" title="${W.thWinsT}">${W.thWins}</th>` : ''}<th class="r hm" title="${W.thExactT}">${W.thExact}</th><th class="r hm">${W.thBonus}</th><th class="r">${W.thPoints}</th></tr></thead><tbody>${list.map(r => {
        const mv = lastD && known(r.display_name) ? prevRank[r.display_name] - r.rank : 0, me = r.display_name === myName();
        const arrow = mv > 0 ? `<span class="up" title="${f(W.up, mv)}">▲${mv}</span>` : mv < 0 ? `<span class="down" title="${f(W.down, -mv)}">▼${-mv}</span>` : '<span class="same">–</span>';
        return `<tr${me ? ' class="me"' : ''}><td class="r rk">${r.rank}</td>${lastD ? `<td class="mv">${arrow}</td>` : ''}<td class="nm">${esc(r.display_name)}${me ? `<em>${W.you}</em>` : ''}</td>${lastD ? `<td class="r">${known(r.display_name) ? (dayPts[r.display_name] || {})[lastD] || 0 : '–'}</td><td class="r hm">${wins[r.display_name] || ''}</td>` : ''}<td class="r hm">${r.exact_hits}</td><td class="r hm">${r.bonus_points}</td><td class="r"><b>${r.points}</b></td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  /* ---------- Bonus ---------- */
  function panelBonus() {
    const can = !!profile;
    if (!questions.length) return `<p class="tp-empty">${W.noBonus}</p>`;
    const html = questions.map(q => {
      const open = isOpen(q.locks_at), v = myB[q.id] ?? '', dis = !open ? 'disabled' : '';
      const opts = Array.isArray(q.options) ? q.options : [];
      const input = q.kind === 'select'
        ? `<select id="bq${q.id}" ${dis}><option value="">${W.choose}</option>${opts.map(o => `<option value="${esc(o)}"${o === v ? ' selected' : ''}>${esc(tr(o))}</option>`).join('')}</select>`
        : (() => { // Dropdown auch für Spieler- und Zahlenfragen
            let list = q.kind === 'number' ? Array.from({ length: 16 }, (_, i) => String(i)).concat(['16+'])
              : [...new Set([...matches.flatMap(m => [m.player1, m.player2]), ...[...document.querySelectorAll('#tPlayers option')].map(o => o.value || o.textContent)].filter(n => n && !/^(tbd|tba|offen)$/i.test(n)))];
            if (q.kind !== 'number') list = list.sort((a, b) => a.localeCompare(b, 'de'));
            if (v && !list.includes(v)) list.unshift(v);
            return `<select id="bq${q.id}" ${dis}><option value="">${q.kind === 'number' ? W.chooseNum : W.choosePlayer}</option>${list.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
          })();
      const res = q.answer ? `<span class="tres">${f(W.answer, esc(tr(q.answer.split('|')[0])))}</span>` : '';
      return `<div class="tq${v ? ' has' : ''}"><div class="tq-top"><label for="bq${q.id}">${esc(tr(q.question))}</label><span class="tpts">${f(W.qPts, q.points)}</span></div>${input}<span class="tq-lock">${open ? f(W.closes, fmt(q.locks_at)) : W.closed}</span>${res}</div>`;
    }).join('');
    return `<div class="tq-grid">${html}</div><div class="kt-save"><button class="btn-r" id="tBonusSave" type="button"${!questions.some(q => isOpen(q.locks_at)) ? ' disabled' : ''}>${W.bonusSave}</button>${can ? '' : `<span class="tp-lock">${W.needLoginTip}</span>`}</div>`;
  }

  /* ---------- Tipprunden ---------- */
  function panelRunden() {
    if (!LIVE) return `<p class="tp-empty">${W.demoNo}</p>`;
    if (!groupsOk) return `<p class="tp-empty">${W.groupsDown}</p>`;
    const intro = `<p class="tp-lead">${W.groupsIntro}</p>`;
    if (!profile) return intro + (invite ? `<p class="tp-note-box">${f(W.inviteMsg, esc(invite.name), invite.members)}</p>` : '') + `<p><button class="btn-r" type="button" data-asklogin>${W.signIn}</button> <span class="tp-lock">${W.gLogin}</span></p>`;
    const share = !!navigator.share;
    return intro + (groups.length ? `<ul class="tglist">${groups.map(g => `<li${g.code === view ? ' class="on"' : ''}><div class="tg-h"><span class="tp-av sm" aria-hidden="true">${initial(g.name)}</span><div><b>${esc(g.name)}</b><span>${f(W.gMembers, g.members)}, ${f(W.gCode, esc(g.code))}</span></div></div>
      <div class="tg-a"><a class="tbtn twa" href="${waHref(g.code, g.name)}" target="_blank" rel="noopener">WhatsApp</a><button class="tbtn" type="button" data-gshare="${esc(g.code)}" data-gname="${esc(g.name)}">${share ? W.gInvite : W.gCopy}</button><button class="tbtn" type="button" data-gview="${esc(g.code)}">${W.gTable}</button><button class="tbtn quiet" type="button" data-gleave="${esc(g.code)}">${W.gLeave}</button></div></li>`).join('')}</ul>` : '')
      + `<div class="tg-forms"><form id="tgNew" class="tp-form"><label for="tgName">${W.gNew}</label><div class="frow"><input id="tgName" maxlength="40" minlength="3" required placeholder="${W.gNewPh}"><button class="btn-r" type="submit">${W.gCreate}</button></div></form>
         <form id="tgJoin" class="tp-form"><label for="tgCode">${W.gJoin}</label><div class="frow"><input id="tgCode" maxlength="8" minlength="8" required placeholder="${W.gJoinPh}" style="text-transform:uppercase"><button class="tbtn" type="submit">${W.gJoinBtn}</button></div></form></div>`;
  }

  function panelRegeln() {
    return `<div class="rule-pts">${[4, 3, 2, 0].map((p, i) => `<div><span class="c p${p}">${p}</span><b>${W.legend[i]}</b></div>`).join('')}</div>
      <ul class="trules">${W.rules.map(r => `<li>${r}</li>`).join('')}</ul><p class="tp-legal">${W.rulesFoot}</p>`;
  }

  /* ---------- Konto ---------- */
  function panelKonto() {
    if (!profile) return `<p class="tp-empty">${W.accLogin}</p><p><button class="btn-r" type="button" data-asklogin>${W.signIn}</button></p>`;
    const me = curBoard().find(r => r.display_name === myName());
    return `<h3 class="kt-h">${W.accTitle}</h3><div class="acc">
      ${LIVE ? `<form id="tRename" class="tp-form"><label for="tRn">${W.accName}</label><div class="frow"><input id="tRn" maxlength="24" minlength="2" required value="${esc(myName())}"><button class="tbtn" type="submit">${W.accRename}</button></div></form>` : `<p><b>${W.accName}:</b> ${esc(myName())}</p>`}
      ${LIVE && user && user.email ? `<p class="acc-row"><span>${W.accMail}</span><b>${esc(user.email)}</b></p>` : ''}
      ${LIVE && user && remind !== null ? `<label class="kt-remind"><input type="checkbox" id="tRemind"${remind ? ' checked' : ''}> <span>${W.remindLabel}</span></label>` : ''}
      <div class="acc-btns">${me ? `<button class="tbtn" id="tShareImg2" type="button" data-shareimg>${W.shareRank}</button>` : ''}<button class="tbtn" id="tOut" type="button">${LIVE ? W.signOut : W.changeName}</button></div></div>`;
  }

  function renderPanel() {
    const P = { tipp: panelTipp, uebersicht: panelUebersicht, tabelle: panelTabelle, bonus: panelBonus, runden: panelRunden, regeln: panelRegeln, konto: panelKonto };
    const el = $('ktPanel'); el.innerHTML = (P[tab] || panelTipp)(); el.dataset.tab = tab;
    const on = el.querySelector('.kt-days .on'); if (on) { const b = on.parentNode; b.scrollLeft = Math.max(0, on.offsetLeft - b.clientWidth / 2 + on.clientWidth / 2); }
  }
  function render() { $('tMode').hidden = LIVE; renderAccount(); renderTours(); renderTabs(); renderPanel(); }
  function goTab(k, scroll) { tab = k; renderTabs(); renderPanel(); if (scroll) $('ktTabs').scrollIntoView({ block: 'start' }); }

  /* ---------- Aktionen ---------- */
  const inviteText = name => f(W.invite, name);
  const waHref = (code, name) => 'https://wa.me/?text=' + encodeURIComponent(`${inviteText(name)} ${INVITE_URL(code)}`);
  async function shareGroup(code, name) {
    const url = INVITE_URL(code), text = inviteText(name);
    if (navigator.share) { try { await navigator.share({ title: W.inviteTitle, text, url }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(`${text} ${url}`); say(W.copied); }
    catch (e) { prompt(W.sharePrompt, url); }
  }

  async function shareImage() {
    const list = curBoard(), me = list.find(r => r.display_name === myName()); if (!me) return;
    const total = list.length, league = viewName(), scope = overallBoard ? W.overall : tName(cur()) || W.overall;
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, '#0b4426'); g.addColorStop(1, '#06301b'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    [[540, 470, 360, '#0b4426'], [540, 470, 300, '#efe3c4'], [540, 470, 230, '#0b4426'], [540, 470, 170, '#efe3c4']].forEach(([cx, cy, r, fl]) => { x.globalAlpha = .12; x.fillStyle = fl; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
    x.globalAlpha = 1; x.textAlign = 'center'; const F = 'Oswald, Impact, Arial Narrow, sans-serif';
    x.fillStyle = '#f3c63f'; x.font = `700 46px ${F}`; x.fillText(W.shareHead, 540, 130);
    x.fillStyle = '#ffffff'; x.font = `600 40px ${F}`; const sub = view ? `${scope} · ${league}` : scope; x.fillText(sub.length > 40 ? sub.slice(0, 39) + '…' : sub, 540, 200);
    x.fillStyle = '#ffffff'; x.font = `700 300px ${F}`; x.fillText(me.rank + '.', 540, 570);
    x.fillStyle = '#efe3c4'; x.font = `500 44px ${F}`; x.fillText(f(W.shareOf, total), 540, 650);
    x.fillStyle = '#e1262f'; x.beginPath(); x.roundRect ? x.roundRect(300, 720, 480, 130, 65) : x.rect(300, 720, 480, 130); x.fill();
    x.fillStyle = '#fff'; x.font = `700 76px ${F}`; x.fillText(f(W.sharePts, me.points), 540, 812);
    x.fillStyle = '#ffffff'; x.font = `600 52px ${F}`; x.fillText(me.display_name, 540, 960);
    x.fillStyle = '#efe3c4'; x.font = `400 36px ${F}`; x.fillText(f(W.shareSub, me.exact_hits, me.bonus_points), 540, 1020);
    x.fillStyle = '#f3c63f'; x.font = `700 44px ${F}`; x.fillText(W.shareCta, 540, 1220);
    x.fillStyle = 'rgba(255,255,255,.6)'; x.font = `400 26px ${F}`; x.fillText(f(W.shareFoot, scope), 540, 1280);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')); if (!blob) return;
    const file = new File([blob], W.shareFile, { type: 'image/png' });
    const text = f(W.shareText, me.rank, total, view ? `${scope} · ${league}` : scope), url = location.origin + W.cfg.base;
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: `${text} ${url}` }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    say(W.shareSaved);
  }
  async function saveRemind(on) {
    const { error } = await sb.from('reminder_prefs').upsert({ user_id: user.id, enabled: on, lang: W.cfg.lang }, { onConflict: 'user_id' });
    if (error) { say(f(W.saveFail, error.message), true); return; }
    remind = on; say(on ? W.remindOn : W.remindOff);
  }

  async function saveBonus() {
    if (!profile) return askLogin(W.needLoginTip);
    if (busy) return; busy = true; say(W.saving);
    const rows = questions.filter(q => isOpen(q.locks_at)).map(q => ({ q, v: (($('bq' + q.id) || {}).value || '').trim() })).filter(x => x.v !== '');
    try {
      if (!LIVE) { const d = store.get(); d.b = d.b || {}; rows.forEach(x => d.b[x.q.id] = x.v); store.set(d); }
      else if (rows.length) {
        const { error } = await sb.from('bonus_tips').upsert(rows.map(x => ({ user_id: user.id, question_id: x.q.id, value: x.v })), { onConflict: 'user_id,question_id' });
        if (error) throw error;
      }
      busy = false;
      say(rows.length ? f(W.bonusSaved, rows.length) : W.bonusEmpty);
      await refresh(); return;
    } catch (e) { say(f(W.saveFail, e.message || e), true); }
    busy = false;
  }

  // Ein Tipp = ein Fingertipp auf das Ergebnis; sofort speichern, bei Fehler zurücknehmen
  async function pickTip(mid, s1, s2) {
    const m = matches.find(x => x.id === mid); if (!m) return;
    if (!profile) return askLogin(LIVE && user ? W.needName : W.needLoginTip);
    if (!isOpen(m.starts_at)) { renderPanel(); return; }
    const old = myM[mid]; if (old && old.sets1 === s1 && old.sets2 === s2) return;
    myM[mid] = { sets1: s1, sets2: s2 };
    const card = $('mc' + mid); if (card) { const tmp = document.createElement('div'); tmp.innerHTML = matchCard(m); card.replaceWith(tmp.firstChild); const n = $('mc' + mid); if (n) n.classList.add('just'); }
    softUpdate();
    try {
      if (!LIVE) { const d = store.get(); d.m = d.m || {}; d.m[mid] = myM[mid]; store.set(d); }
      else { const { error } = await sb.from('match_tips').upsert([{ user_id: user.id, match_id: mid, sets1: s1, sets2: s2 }], { onConflict: 'user_id,match_id' }); if (error) throw error; }
      say(f(W.tipSaved, last(m.player1), s1, s2, last(m.player2)));
    } catch (e) {
      if (old) myM[mid] = old; else delete myM[mid];
      say(f(W.tipFail, e.message || e), true); renderPanel(); softUpdate();
    }
  }
  // Zähler aktualisieren, ohne die Spielkarten neu zu zeichnen
  function softUpdate() {
    renderAccount(); renderTabs();
    const rows = matches.filter(m => dayOf(m.starts_at) === tipDay && isOpen(m.starts_at)), n = rows.filter(m => myM[m.id]).length;
    const t = $('tProgT'), b = $('tProgB'); if (t && profile) t.textContent = f(W.progress, n, rows.length); if (b && rows.length) b.style.width = Math.round(n / rows.length * 100) + '%';
    const chip = $('ktPanel').querySelector('.kt-days .on i'); const left = rows.length - n;
    if (chip) { chip.textContent = left ? left : '✓'; chip.className = left ? '' : 'ok'; }
  }

  document.addEventListener('submit', async e => {
    const id = e.target.id;
    if (id === 'tLogin') {
      e.preventDefault();
      const email = $('tE').value.trim(), btn = e.target.querySelector('button'); if (btn) { btn.disabled = true; btn.textContent = W.sending; }
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + W.cfg.base } });
      if (error) { say(f(W.linkFail, error.message), true); if (btn) { btn.disabled = false; btn.textContent = W.sendLink; } return; }
      sentTo = email; openDlg('sent');
    }
    if (id === 'tgNew') {
      e.preventDefault();
      const n = $('tgName').value.trim();
      const r = await sb.rpc('create_tip_group', { p_name: n });
      if (r.error) { say(r.error.message, true); return; }
      say(f(W.gCreated, n)); setView(r.data); await refresh(); shareGroup(r.data, n);
    }
    if (id === 'tgJoin') {
      e.preventDefault();
      const c = $('tgCode').value.trim().toUpperCase();
      const r = await sb.rpc('join_tip_group', { p_code: c });
      if (r.error) { say(r.error.message, true); return; }
      say(f(W.joined, r.data)); setView(c); tab = 'tabelle'; await refresh();
    }
    if (id === 'tName') {
      e.preventDefault();
      const n = $('tN').value.trim();
      if (n.length < 2) return;
      if (!LIVE) { const d = store.get(); d.name = n; store.set(d); await refresh(); return; }
      const { error } = await sb.from('profiles').insert({ id: user.id, display_name: n });
      if (error) { say(error.code === '23505' ? W.nameTaken : f(W.error, error.message), true); return; }
      closeDlg(); await refresh();
    }
    if (id === 'tRename') {
      e.preventDefault();
      const n = $('tRn').value.trim();
      if (n.length < 2 || n === myName()) return;
      const { error } = await sb.from('profiles').update({ display_name: n }).eq('id', user.id);
      if (error) { say(error.code === '23505' ? W.nameTaken : f(W.error, error.message), true); return; }
      say(W.accRenamed); await refresh();
    }
  });
  document.addEventListener('click', async e => {
    const nav = e.target.closest ? e.target.closest('#navAcc, #tHomeCta, [data-opentipp]') : null;
    if (nav) { // Kopfzeile / Startseiten-Knopf: auf dieser Seite direkt reagieren statt neu zu laden
      e.preventDefault();
      if (nav.id === 'navAcc' && !profile) return askLogin();
      goTab(nav.id === 'navAcc' ? 'konto' : 'tipp'); $('tippspiel').scrollIntoView({ block: 'start' }); return;
    }
    if (e.target.id === 'tLoginDlg' && dlg !== 'name') return closeDlg(); // Klick neben den Dialog
    const t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
    const d = t.dataset || {};
    if ('dlgclose' in d) return closeDlg();
    if (d.dlg) return openDlg(d.dlg);
    if ('asklogin' in d) return askLogin();
    if (d.pick) { const [mid, a, b] = d.pick.split(':').map(Number); return pickTip(mid, a, b); }
    if ('gotip' in d) { const m = missingTips()[0]; if (m) tipDay = dayOf(m.starts_at); goTab('tipp', true); return; }
    if (t.id === 'tOut') { if (LIVE) { await sb.auth.signOut(); ls.set('tippName', ''); } else { const s = store.get(); delete s.name; store.set(s); } tab = 'tipp'; await refresh(); return; }
    if (t.id === 'tBonusSave') return saveBonus();
    if (t.id === 'tShareImg' || 'shareimg' in d) return shareImage();
    if (d.tab) { goTab(d.tab, !t.classList.contains('kt-tab')); return; }
    if (d.tday) { tipDay = d.tday; renderPanel(); if (t.classList.contains('tbtn')) $('ktTabs').scrollIntoView({ block: 'start' }); return; }
    if (d.tour) { if (+d.tour === tid) return; tid = +d.tour; const c = cur(); if (c) tKeep.set(c.slug); tipDay = null; ovDay = null; overview = []; applyTour(); render(); await refresh(); return; }
    if (d.scope) { const all = d.scope === 'all'; if (all === overallBoard) return; overallBoard = all; await refresh(); return; }
    if (d.oday) { ovDay = d.oday; renderPanel(); return; }
    if (d.oauth && LIVE) {
      const { error } = await sb.auth.signInWithOAuth({ provider: d.oauth, options: { redirectTo: location.origin + W.cfg.base } });
      if (error) say(f(W.oauthFail, error.message), true);
      return;
    }
    if (d.gshare) return shareGroup(d.gshare, d.gname);
    if (d.gview) { setView(d.gview); tab = 'tabelle'; await loadView(); render(); return; }
    if (d.gleave && confirm(W.gLeaveQ)) {
      const r = await sb.rpc('leave_tip_group', { p_code: d.gleave });
      if (r.error) say(r.error.message, true); else { if (view === d.gleave) setView(''); say(W.gLeft); await refresh(); }
    }
  });
  document.addEventListener('change', async e => {
    if (e.target.id === 'tRemind' && LIVE && user) { await saveRemind(e.target.checked); return; }
    if (e.target.id === 'tRunde') { setView(e.target.value); await loadView(); render(); return; }
  });
  const dl = $('tLoginDlg'); if (dl) dl.addEventListener('close', () => { dlg = ''; dlgNote = ''; });
  addEventListener('hashchange', () => { const h = hashTab(); if (h) goTab(h, true); else if (location.hash === '#login' && !profile) askLogin(); });

  /* ---------- Start ---------- */
  render();
  if (authError) say(/expired|invalid/i.test(authError.get('error_code') || authError.get('error_description') || '') ? W.linkExpired : f(W.authFail, authError.get('error_description') || '?'), true);
  if (hashTab()) setTimeout(() => { const s = $('ktTabs'); if (s) s.scrollIntoView({ block: 'start' }); }, 600);
  if (cameFromLink || authError) setTimeout(() => { const s = $('tippspiel'); if (s) s.scrollIntoView({ block: 'start' }); }, 1200);
  const wantLogin = location.hash === '#login';
  if (LIVE) {
    sb.auth.onAuthStateChange((_ev, session) => { const u = session?.user || null; if ((u && u.id) !== (user && user.id)) { user = u; refresh(); } });
    sb.auth.getSession().then(({ data }) => { user = data.session?.user || null; return refresh(); }).then(() => { if (wantLogin && !profile) askLogin(); });
    setInterval(() => { if (document.hidden || busy) return; loadPublic().then(loadView).then(() => { renderAccount(); renderTabs(); if (tab !== 'bonus' && tab !== 'konto' && tab !== 'runden') renderPanel(); }).catch(() => {}); }, 60000);
  } else refresh();
})();
