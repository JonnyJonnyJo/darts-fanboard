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
  const APP = !!$('ktPanel'); // ohne Spielfläche (Startseite): nur Kopfzeile und kleine Tabelle
  // Länder der Spieler (Flagge + Ländername unter dem Namen beim Tippen), Daten aus /flags.js wie beim Liveticker (20.12.2026)
  let FL = window.DARTS_FLAGS || null;
  if (APP && !FL) { const fs = document.createElement('script'); fs.src = '/flags.js'; fs.onload = () => { FL = window.DARTS_FLAGS || null; if (FL && typeof render === 'function') render(); }; document.head.appendChild(fs); }
  const ctry = n => { if (!FL) return ''; const c = FL.P[n]; if (!c) return ''; const lg = (window.DARTS_LANG || (typeof W !== 'undefined' && W.cfg && W.cfg.lang) || 'de'), nm = (FL.N[lg] || FL.N.de || {})[c] || c, f = FL.F[c]; return `<small class="mc-ctry">${f ? `<svg class="fl" viewBox="0 0 30 20" aria-hidden="true">${f}</svg>` : ''}${esc(nm)}</small>`; };
  if (!APP && !$('tHome')) return;

  /*W*/const W = {
    cfg: { lang: 'de', locale: 'de-DE', tz: 'Europe/Berlin', base: '/darts-tippspiel/', nameKey: '' },
    unitSets: 'Sätze', unitLegs: 'Legs', live: 'läuft', locked: 'Tipps zu', from: 'ab {0}', ended: 'beendet', clock: '{0} Uhr', bestOf: 'Best of {0} {1}',
    overall: 'Gesamtwertung', allPlayers: 'Alle Mitspieler', group: 'Tipprunde', viewLabel: 'Wertung',
    tabs: { start: 'Start', tipp: 'Tippen', tabelle: 'Tabelle', runden: 'Tipprunden', konto: 'Profil', regeln: 'Regeln' },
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
    progress: '{0} von {1} getippt', dayDone: 'Spieltag beendet', tapHint: 'Wähle bei jedem Spiel das Ergebnis, das du erwartest, und tippe dann unten auf „Tipps speichern“. Ändern kannst du bis zum Tippschluss (Beginn der Session).',
    wins: '{0} gewinnt', yourTip: 'Dein Tipp', noTip: 'Kein Tipp', nextDay: 'Weiter zum {0}', lockAt: 'Tippschluss {0}',
    invT: 'Zusammen tippen macht mehr Spaß', invS: 'Lade Freunde in deine Tipprunde „{0}“ ein – dann seht ihr, wer besser tippt.', invS0: 'Lade Freunde ein – mit einer eigenen Tipprunde habt ihr eure eigene Tabelle. Kostenlos.', invNew: 'Tipprunde gründen', invLater: 'Später', invGen: 'Ich tippe die Darts-WM 2027 in der Oche-Liga – kostenlos. Tipp mit:',
    tipSaved: 'Tipp gespeichert: {0} {1}:{2} {3}', stSaved: 'Gespeichert', stSaving: 'Speichert …', stErr: 'Nicht gespeichert – bitte nochmal speichern', stNone: 'Noch nicht getippt', stDraft: 'Vorgemerkt – wird nach der Anmeldung gespeichert',
    sumAll: 'Alle {0} Tipps gespeichert', sumSome: '{0} von {1} Tipps gespeichert', checkBtn: 'Gespeicherte Tipps prüfen', checking: 'Prüfe …', checkOk: 'Geprüft um {0} Uhr: Alle {1} Tipps liegen sicher auf dem Server.', checkMiss: 'Geprüft um {0} Uhr: {1} Tipps gespeichert, {2} fehlen noch.', checkFail: 'Prüfen hat nicht geklappt: {0}', stPend: 'Noch nicht gespeichert', saveBtn: 'Tipps speichern', saveBtnN: '{0} Tipps speichern', saveBtn1: '1 Tipp speichern', pendN: '{0} Tipps noch nicht gespeichert', pend1: '1 Tipp noch nicht gespeichert', savingAll: 'Speichert …', savedAll: '{0} Tipps gespeichert ✓', saved1: '1 Tipp gespeichert ✓', saveFail: 'Speichern hat nicht geklappt: {0}. Bitte nochmal auf „Tipps speichern“ tippen.', leaveWarn: 'Du hast Tipps, die noch nicht gespeichert sind.', pendHint: 'Erst Ergebnisse auswählen, dann unten auf „Tipps speichern“ tippen.', tipFail: 'Tipp nicht gespeichert: {0}', loadFail: 'Daten konnten nicht geladen werden: {0}',
    ovIntro: 'Hier siehst du die Tipps aller Mitspieler. Sie werden sichtbar, sobald das jeweilige Spiel begonnen hat.', ovNote: 'Tipps werden mit dem Anwurf sichtbar.', top50: 'Top 50',
    player: 'Spieler', pts: 'Pkt', noTipsDay: 'Noch keine Tipps für diesen Spieltag.', legend: ['exakt', 'knapp', 'Sieger', 'daneben'],
    noPlayers: 'Noch keine Mitspieler. Sei die oder der Erste!', nPlayers: '{0} Mitspieler', lastDay: 'letzter Spieltag: {0}',
    thRank: 'Pl.', thDay: 'Spieltag', thDayT: 'Punkte am letzten Spieltag', thWins: 'Siege', thWinsT: 'Spieltagssiege', thExact: 'Exakt', thExactT: 'Exakte Treffer', thBonus: 'Bonus', thPoints: 'Punkte',
    up: '{0} Plätze besser', down: '{0} Plätze schlechter', you: 'Du',
    choose: 'Bitte wählen', chooseNum: 'Anzahl wählen', choosePlayer: 'Spieler wählen', answer: 'Lösung: {0}', qPts: '{0} P.', closes: 'Tippschluss {0}', closed: 'Tippschluss vorbei',
    bonusSave: 'Bonus-Tipps speichern', saving: 'Speichere …', bonusSaved: '{0} Bonus-Tipps gespeichert.', bonusEmpty: 'Noch nichts ausgefüllt.', saveFail: 'Speichern fehlgeschlagen: {0}',
    demoNo: 'Im Demo-Modus nicht verfügbar.', groupsDown: 'Tipprunden sind gerade nicht erreichbar.',
    groupsIntro: 'Eigene Tabelle mit Freunden, Familie, Kollegen oder Verein: Runde erstellen, Link per WhatsApp teilen, fertig. Alle tippen ganz normal, Tabelle und Tippübersicht zeigen dann nur eure Runde.',
    gMembers: '{0} Mitspieler', gInvite: 'Einladen', gCopy: 'Link kopieren', gTable: 'Tabelle', gLeave: 'Verlassen',
    gNew: 'Neue Tipprunde gründen', gNewSub: 'Für Dartclub, Büro, Familie oder Stammtisch. Dauert zehn Sekunden.', gNewPh: 'z. B. Dartclub Oelde',
    gJoin: 'Einladung bekommen?', gJoinPh: 'Code oder Link', gJoinBtn: 'Beitreten', gJoinHint: 'Den Code oder Link bekommst du von der Person, die dich eingeladen hat.', gCodeBad: 'Das ist kein gültiger Code. Er hat acht Zeichen.',
    gWhy: ['Eigene Tabelle nur für eure Runde', 'Tipps der anderen nach dem Anwurf sehen', 'Gilt für alle Turniere, getippt wird nur einmal'],
    gRank: 'Platz {0} von {1}', gLeader: 'Vorn: {0} mit {1} Punkten', gAlone: 'Noch bist du allein. Lade deine Mitspieler ein.', gActive: 'Aktive Wertung',
    gwTitle: 'Tipprunde gründen', gwSub: 'Gib deiner Runde einen Namen. Den Einladungslink bekommst du im nächsten Schritt.', gwLabel: 'Name der Tipprunde', gwSugg: ['Dartclub', 'Stammtisch', 'Büro-Runde', 'Familie'],
    gwNext: 'Weiter', gwCreate: 'Tipprunde anlegen', gwGuest: 'Du bist noch nicht angemeldet. Im nächsten Schritt meldest du dich an, danach legen wir die Runde automatisch an.', gwPending: 'Fast fertig: Melde dich an, dann legen wir „{0}“ an.',
    gdTitleNew: '„{0}“ steht', gdTitleInvite: 'Einladen zu „{0}“', gdTitleJoined: 'Du bist dabei: {0}',
    gdSub: 'Schick den Link an deine Leute. Wer ihn öffnet und sich anmeldet, ist automatisch in der Runde.', gdSubJoined: '{0} Mitspieler tippen in dieser Runde. Deine Tipps zählen hier und in der Gesamtwertung.',
    gdWa: 'Per WhatsApp einladen', gdShare: 'Anders teilen', gdLink: 'Einladungslink', gdCode: 'Oder den Code weitergeben: {0}', gdDone: 'Zur Tabelle der Runde', gdCopied: 'Kopiert', gdAlso: 'Selbst jemanden einladen',
    gLeaveTitle: '„{0}“ verlassen?', gLeaveQ: 'Deine Tipps bleiben erhalten. Du kannst später mit dem Code wieder beitreten.', gCancel: 'Abbrechen', gLeft: 'Tipprunde verlassen.',
    invEyebrow: 'Einladung zur Tipprunde', invText: '{0} Mitspieler tippen schon. Melde dich an, dann bist du automatisch dabei.', invBad: 'Diese Einladung ist nicht mehr gültig.',
    copied: 'Einladungslink kopiert. Jetzt zum Beispiel in WhatsApp einfügen.', sharePrompt: 'Diesen Link teilen:',
    rulesFoot: 'Teilnahme kostenlos, kein Einsatz, keine Gewinne. <a href="/teilnahmebedingungen.html">Teilnahmebedingungen</a>',
    remindLabel: '<b>Tippspiel-Mails</b> – an jedem Turniertag morgens: deine Punkte, der Spieltagsbeste deiner Tipprunden und eine Erinnerung, wenn Tipps fehlen',
    dayHead: 'Tippsieger vom {0}', dayLine: '{0} Mitspieler, {1} Spiele', pts: 'P.',
    remindOn: 'Tippspiel-Mails an: Du bekommst an Turniertagen morgens dein Spieltags-Update.', remindOff: 'Tippspiel-Mails aus.',
    accTitle: 'Dein Konto', accName: 'Spielername', accMail: 'Angemeldet mit', accRename: 'Ändern', accRenamed: 'Spielername geändert.', accLogin: 'Du bist nicht angemeldet.',
    shareHead: 'MEIN PLATZ IN DER OCHE-LIGA', shareFoot: '{0} · inoffizielle Fanseite', shareText: 'Ich bin {0}. von {1} in der Oche-Liga ({2}) – tipp mit:',
    shareOf: 'von {0} Tippern', sharePts: '{0} Punkte', shareSub: '{0} exakte Treffer · {1} Bonuspunkte', shareCta: 'Tipp mit: dartsaktuell.com/darts-tippspiel', shareFile: 'mein-platz-darts-tippspiel.png',
    shareTipsBtn: 'Meine Tipps als Bild teilen', shareTipsHead: 'MEINE WM-TIPPS', shareTipsText: 'Meine Tipps für {0} – wer tippt besser? Mach mit:', shareTipsFile: 'meine-darts-tipps.png',
    shareSaved: 'Bild gespeichert. Jetzt zum Beispiel in WhatsApp oder Instagram teilen.',
    invite: 'Tipp mit mir in unserer Tipprunde „{0}“ in der Oche-Liga – Darts-WM, Premier League und mehr, kostenlos:', inviteTitle: 'Oche-Liga Tipprunde',
    linkExpired: 'Der Login-Link ist abgelaufen oder wurde schon benutzt. Bitte fordere einen neuen an.', authFail: 'Anmeldung fehlgeschlagen: {0}',
    ctxTour: 'Turnier', ctxMe: 'Platz {0}, {1} Punkte',
    stepsTitle: 'So funktioniert die Oche-Liga', todo: 'Als Nächstes',
    steps: [['Ergebnis tippen', 'Ein Fingertipp pro Spiel, zum Beispiel 3:1. Ändern kannst du bis zum Tippschluss (Beginn der Session).'], ['Punkte sammeln', '4 Punkte für das exakte Ergebnis, 3 für knapp daneben, 2 für den richtigen Sieger.'], ['Freunde schlagen', 'Gründe eine Tipprunde und teile den Link per WhatsApp. Ihr bekommt eure eigene Tabelle.']],
    tkTips: 'Tipps für {0}', lockIn: 'Tippschluss {0}', allTippedDay: 'Alles getippt. Ändern kannst du bis zum Tippschluss (Beginn der Session).', tkEdit: 'Ansehen',
    tkBonus: 'Bonusfragen', tkBonusOpen: ['1 Frage offen', '{0} Fragen offen'], tkBonusDone: 'Alle beantwortet.', tkBonusBtn: 'Beantworten', bonusChip: 'Bonus',
    bonusHint: 'Wähle deine Antwort. Sie wird sofort gespeichert und zählt am Turnierende.', bonusSavedOne: 'Antwort gespeichert.',
    tkLeague: 'Eigene Tipprunde', tkLeagueText: 'Gründe eine Runde für Dartclub, Büro oder Familie und lade per Link ein.', tkLeagueBtn: 'Runde gründen',
    dayWinner: 'Spieltagssieger: {0} mit {1} Punkten', miniAll: 'Ganze Tabelle', tmAll: 'Gesamt', tmDay: 'Spieltag', others: 'Tipps der anderen ({0})', rulesTitle: 'Regeln',
    tapHintOut: 'Tippe einfach los. Wir merken uns deine Tipps, zum Speichern meldest du dich danach an.',
    draftN: ['1 Tipp vorgemerkt', '{0} Tipps vorgemerkt'], draftBtn: 'Anmelden und speichern', draftFirst: 'Dein Tipp ist vorgemerkt. Melde dich an, damit er zählt.',
    draftFlushed: ['Dein vorgemerkter Tipp ist gespeichert.', 'Deine {0} vorgemerkten Tipps sind gespeichert.'],
    homeTop: 'Tabelle', homeAll: 'Ganze Tabelle', homeGo: 'Weiter tippen', homeEmpty: 'Noch ist die Tabelle leer. Hol dir Platz 1.', homeJoined: '{0} Tipper sind schon dabei. Die Tabelle startet mit dem ersten Spiel.',
    rules: [
      '<b>4 Punkte</b> – exaktes Ergebnis in Sätzen bzw. Legs (Tipp 3:1, Ergebnis 3:1)',
      '<b>3 Punkte</b> – richtiger Sieger, Differenz nur um 1 daneben (Tipp 3:1, Ergebnis 3:2 oder 3:0)',
      '<b>2 Punkte</b> – richtiger Sieger (Tipp 3:0, Ergebnis 3:2)',
      '<b>0 Punkte</b> – falscher Sieger',
      '<b>Bonusfragen</b> – Punkte laut Frage, der Tippschluss steht bei jeder Frage (meist der Turnierstart)',
      '<b>Tippschluss</b> – zu Beginn der Session, in der das Spiel läuft (die Uhrzeit steht über jedem Block). Danach sind alle Tipps in der Tippübersicht sichtbar.',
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
  const lockOf = m => m.lock_at || m.starts_at; // Tippschluss = Beginn der Session (Anwurfzeiten sind nur ungefähr)
  const isOpen = d => Date.now() < new Date(d && d.starts_at ? lockOf(d) : d).getTime();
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
  let gCtx = null, groupBoards = {}, afterLoad = null;
  let dlg = '', sentTo = '', dlgNote = '', loaded = false, tblMode = 'gesamt', tipDay = null, ovDay = null;
  const TAB_KEYS = ['start', 'tipp', 'tabelle', 'runden', 'konto'];
  // Alte Adressen (#uebersicht, #bonus, #regeln) führen an die neue Stelle
  const hashTab = () => { const h = location.hash.slice(1);
    if (h === 'uebersicht') { tblMode = 'tag'; return 'tabelle'; }
    if (h === 'bonus') { tipDay = 'bonus'; return 'tipp'; }
    if (h === 'regeln') return 'konto';
    return TAB_KEYS.includes(h) ? h : ''; };
  const ONLY = !!document.querySelector('.tp-only'); // Seite /darts-tippspiel/tippabgabe/: nur Tippen + Anmeldung
  let tab = ONLY ? 'tipp' : hashTab(), tabAuto = !ONLY && !tab; if (!tab) tab = 'tipp';
  // Tipps eines Gastes: im Browser vormerken, nach der Anmeldung speichern
  let drafts = {}; try { drafts = JSON.parse(localStorage.getItem('tippDraft')) || {}; } catch (e) {}
  const saveDrafts = () => { try { Object.keys(drafts).length ? localStorage.setItem('tippDraft', JSON.stringify(drafts)) : localStorage.removeItem('tippDraft'); } catch (e) {} };
  let pendT = {}; // ausgewählte, noch nicht gespeicherte Tipps – gespeichert wird alles auf einmal per Knopf (20.12.2026)
  const tipOf = id => profile ? (pendT[id] || myM[id]) : drafts[id];
  const tipSt = {}; // Speicherstatus je Spiel: 'saving' | 'ok' | 'err' (20.12.2026)
  const INVITE_URL = c => `${location.origin}${W.cfg.base}?runde=${c}`;
  const ls = { get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} } };
  const pend = { get: () => ls.get('tippRunde'), set: v => ls.set('tippRunde', v) };
  { const q = new URLSearchParams(location.search), c = q.get('runde');
    if (c && /^[A-Za-z2-9]{8}$/.test(c)) pend.set(c.toUpperCase());
    if (c) { q.delete('runde'); const rest = q.toString(); try { history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) {} } }
  const codeFrom = v => { const m = /(?:runde=|^|[^A-Za-z0-9])([A-Za-z2-9]{8})\s*$/.exec(String(v || '').trim()); return m ? m[1].toUpperCase() : ''; };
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
  function autoTour() {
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
    tours = tq.data || []; allQ = q.data; allM = (m.data || []).sort((a, b) => (a.starts_at < b.starts_at ? -1 : a.starts_at > b.starts_at ? 1 : 0) || (a.play_order ?? 99) - (b.play_order ?? 99) || String(a.ext_key || a.id).localeCompare(String(b.ext_key || b.id), 'en', { numeric: true })); // offizielle Spielfolge (27.12.2026)
    autoTour(); applyTour();
    const l = await sb.rpc('leaderboard', overallBoard || !tid ? {} : { p_tournament: tid });
    if (l.error) throw l.error;
    board = l.data;
  }
  async function loadDay() {
    const box = $('ktDay'); if (!box || !LIVE) return;
    try {
      const r = await sb.rpc('day_winners', {}); const d = (r.data || []).filter(x => x.rank <= 3);
      if (r.error || !d.length) { box.hidden = true; return; }
      const day = new Date(d[0].day + 'T12:00:00').toLocaleDateString(document.documentElement.lang || 'de', { weekday: 'short', day: 'numeric', month: 'numeric' });
      box.innerHTML = `<b class="kd-h">🏆 ${f(W.dayHead, esc(day))}</b><ol>${d.map(x => `<li><span class="kd-r">${x.rank}.</span> ${esc(x.display_name)} <b>${x.points} ${W.pts}</b></li>`).join('')}</ol><small>${f(W.dayLine, d[0].players, d[0].matches)}</small>`;
      box.hidden = false;
    } catch (e) { box.hidden = true; }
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
    try { const nx = localStorage.getItem('oche_next'); if (profile && nx && /^\/[a-z0-9\-\/]*(#t\d+)?$/i.test(nx)) { localStorage.removeItem('oche_next'); location.href = nx; } } catch (e) {} // zurück ins Forum (22.12.2026)
    try { const rp = await sb.from('reminder_prefs').select('enabled').eq('user_id', user.id).maybeSingle(); remind = rp.data ? rp.data.enabled : false; } catch (e) { remind = null; }
    (mt.data || []).forEach(t => myM[t.match_id] = { sets1: t.sets1, sets2: t.sets2 });
    try { const pp = JSON.parse(localStorage.getItem('oche_pend_' + user.id) || '{}'); pendT = {}; Object.entries(pp).forEach(([k, v]) => { const mm = myM[k]; if (!mm || mm.sets1 !== v.sets1 || mm.sets2 !== v.sets2) pendT[k] = v; }); } catch (e) { pendT = {}; }
    (bt.data || []).forEach(t => myB[t.question_id] = t.value);
    if (profile) {
      const pc = pend.get();
      let joined = null, joinErr = '';
      if (pc) { const j = await sb.rpc('join_tip_group', { p_code: pc }); pend.set(''); if (!j.error) joined = { code: pc, name: j.data }; else joinErr = j.error.message; }
      const g = await sb.rpc('my_tip_groups'); groupsOk = !g.error; groups = g.data || [];
      if (pc && groups.some(x => x.code === pc)) { // dabei (neu oder schon vorher Mitglied) → diese Runde zeigen
        setView(pc);
        if (joined) { const gg = groups.find(x => x.code === pc); afterLoad = () => { gCtx = { code: pc, name: gg.name || joined.name, members: gg.members, mode: 'joined' }; openDlg('ginvite'); }; }
      } else if (joinErr) say(joinErr, true);
      // Als Gast eine Runde benannt → jetzt anlegen
      const pn = ls.get('tippNewGroup');
      if (pn) { ls.set('tippNewGroup', ''); const r = await sb.rpc('create_tip_group', { p_name: pn });
        if (r.error) say(r.error.message, true);
        else { setView(r.data); const g2 = await sb.rpc('my_tip_groups'); groups = g2.data || groups; afterLoad = () => { gCtx = { code: r.data, name: pn, members: 1, mode: 'new' }; openDlg('ginvite'); }; } }
    } else groups = [];
  }
  async function loadInvite() {
    const pc = pend.get(); invite = null;
    if (!LIVE || !pc || profile) return;
    const r = await sb.rpc('tip_group_info', { p_code: pc });
    if (!r.error && r.data && r.data[0]) invite = { code: pc, ...r.data[0] }; else { pend.set(''); if (!r.error) say(W.invBad, true); }
  }
  async function loadView() {
    viewBoard = null;
    if (!LIVE) return;
    if (view && !groups.some(g => g.code === view)) setView('');
    const tp = tid ? { p_tournament: tid } : {};
    if (view) { const r = await sb.rpc('group_leaderboard', overallBoard ? { p_code: view } : { p_code: view, ...tp }); if (!r.error) viewBoard = r.data; }
    if (APP && groups.length) { // Stand je Tipprunde für die Übersicht (höchstens acht Runden)
      const gs = groups.slice(0, 8), rs = await Promise.all(gs.map(g => sb.rpc('group_leaderboard', { p_code: g.code, ...tp })));
      groupBoards = {}; gs.forEach((g, i) => { if (!rs[i].error) groupBoards[g.code] = rs[i].data || []; });
    } else groupBoards = {};
    if (matches.some(m => !isOpen(m))) {
      const o = await sb.rpc('tip_overview', view ? { p_code: view, ...tp } : tp);
      if (!o.error) overview = o.data || [];
    } else overview = [];
  }
  async function refresh() {
    loadDay();
    try { await loadPublic(); await loadMine(); await loadInvite(); await loadView(); }
    catch (e) { say(f(W.loadFail, e.message || e), true); }
    loaded = true;
    if (profile && Object.keys(drafts).length) await flushDrafts();
    if (tabAuto) { tab = profile ? 'start' : 'tipp'; tabAuto = false; }
    // Anmeldung abgeschlossen, aber noch kein Spielername → Dialog öffnen
    if (LIVE && user && !profile) { if (dlg !== 'name') openDlg('name', ls.get('tippNewGroup') ? f(W.gwPending, ls.get('tippNewGroup')) : ''); } else if (dlg === 'name' || (profile && (dlg === 'login' || dlg === 'sent'))) closeDlg();
    if (invite && !user && !dlg && !ls.get('tippInvSeen')) { ls.set('tippInvSeen', '1'); openDlg('login'); }
    render();
    if (afterLoad) { const fn = afterLoad; afterLoad = null; fn(); }
  }
  function setView(v) { view = v || ''; ls.set('tippView', view); }

  /* ---------- Hilfen ---------- */
  const days = () => [...new Set(matches.map(m => dayOf(m.starts_at)))].sort();
  const startedDays = () => days().filter(d => matches.some(m => dayOf(m.starts_at) === d && !isOpen(m)));
  const viewName = () => view ? (groups.find(g => g.code === view) || {}).name || W.group : W.allPlayers;
  const myName = () => profile && profile.display_name;
  const curBoard = () => view && viewBoard ? viewBoard : board;
  const openMatches = () => matches.filter(m => isOpen(m));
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
    } else if (dlg === 'gnew') {
      html = `${x}<h3>${W.gwTitle}</h3><p class="tp-dsub">${W.gwSub}</p>
        <form id="tgNew" class="tp-form"><label for="tgName">${W.gwLabel}</label><input id="tgName" maxlength="40" minlength="3" required placeholder="${W.gNewPh}" autocomplete="off">
        <div class="sugg">${W.gwSugg.map(t => `<button type="button" class="chip" data-sugg="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <button class="btn-r" type="submit">${profile ? W.gwCreate : W.gwNext}</button></form>${profile ? '' : `<p class="tp-legal">${W.gwGuest}</p>`}`;
    } else if (dlg === 'ginvite' && gCtx) {
      const url = INVITE_URL(gCtx.code), c = esc(gCtx.code), n = esc(gCtx.name);
      html = `${x}<div class="tp-sent">${gCtx.mode === 'invite' ? M_ICON : '<b>✓</b>'}</div><h3>${f(gCtx.mode === 'new' ? W.gdTitleNew : gCtx.mode === 'joined' ? W.gdTitleJoined : W.gdTitleInvite, n)}</h3>`
        + (gCtx.mode === 'joined' ? `<p class="tp-dsub">${f(W.gdSubJoined, gCtx.members)}</p><button class="btn-r" type="button" data-gotip>${W.tipNow}</button><button class="tbtn" type="button" data-gview="${c}">${W.gdDone}</button><button class="tbtn quiet" type="button" data-ginvite="${c}">${W.gdAlso}</button>`
        : `<p class="tp-dsub">${W.gdSub}</p><a class="tsocial tsocial-wa" href="${waHref(gCtx.code, gCtx.name)}" target="_blank" rel="noopener">${W.gdWa}</a>
          ${navigator.share ? `<button class="tsocial" type="button" data-gshare="${c}" data-gname="${n}">${W.gdShare}</button>` : ''}
          <div class="linkbox"><input id="tgLink" readonly value="${esc(url)}" aria-label="${W.gdLink}" onfocus="this.select()"><button class="tbtn" type="button" data-gcopy="${c}">${W.gCopy}</button></div>
          <p class="tp-legal">${f(W.gdCode, `<b>${c}</b>`)}</p><button class="tbtn" type="button" data-gview="${c}">${W.gdDone}</button>`);
    } else if (dlg === 'gleave' && gCtx) {
      html = `${x}<h3>${f(W.gLeaveTitle, esc(gCtx.name))}</h3><p class="tp-dsub">${W.gLeaveQ}</p><button class="btn-r danger" type="button" data-gleaveok="${esc(gCtx.code)}">${W.gLeave}</button><button class="tbtn" type="button" data-dlgclose>${W.gCancel}</button>`;
    } else if (dlg === 'sent') {
      html = `${x}<div class="tp-sent">${M_ICON}</div><h3>${W.sentTitle}</h3><p class="tp-dsub">${f(W.sentText, esc(sentTo))}</p>
        <button class="tbtn" type="button" data-dlg="login">${W.sentAgain}</button>`;
    } else {
      const prov = socials();
      html = x + (invite ? `<small class="dl-eye">${W.invEyebrow}</small><h3>${esc(invite.name)}</h3><p class="tp-dsub">${f(W.invText, invite.members)}</p>` : `<h3>${W.dlgTitle}</h3><p class="tp-dsub">${W.dlgSub}</p>`) + `${note}
        ${prov ? `<div class="tsocials">${prov}</div><p class="tp-or"><span>${W.or}</span></p>` : ''}
        <form id="tLogin" class="tp-form"><label for="tE">${W.emailLabel}</label><input id="tE" type="email" required autocomplete="email" placeholder="${W.emailPh}"><button class="btn-r" type="submit">${W.sendLink}</button></form>
        <p class="tp-legal">${W.legal}</p>`;
    }
    d.innerHTML = `<div class="tp-dlg-in">${html}<p class="tp-dmsg" id="tDMsg" role="alert"></p></div>`;
  }
  function openDlg(kind, note) {
    const d = $('tLoginDlg'); if (!d) return;
    if (!LIVE) { if (/^g/.test(kind)) return say(W.demoNo, true); const a = $('tAccount'); if (a) a.scrollIntoView({ block: 'center' }); const n = $('tN'); if (n) n.focus({ preventScroll: true }); return; }
    dlg = kind; dlgNote = note || ''; renderDlg();
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
    const i = d.querySelector('input'); if (i && (kind === 'name' || kind === 'gnew')) i.focus();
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

  /* ---------- Kopf des Tippspiels: Einstieg für Gäste ---------- */
  function renderAccount() {
    const a = $('tAccount');
    if (a) {
      if (!loaded) a.innerHTML = '<div class="tp-skel" aria-hidden="true"></div>';
      else if (!LIVE && !profile) a.innerHTML = `<div class="tp-join"><div><b>${W.joinTitle}</b><span>${W.joinText}</span></div><form id="tName" class="tp-form frow"><input id="tN" maxlength="24" minlength="2" required placeholder="${W.namePh}" aria-label="${W.demoLabel}"><button class="btn-r" type="submit">${W.demoBtn}</button></form></div>`;
      else if (LIVE && !user) a.innerHTML = `<div class="tp-join${invite ? ' inv' : ''}"><div>${invite ? `<small>${W.invEyebrow}</small><b>${esc(invite.name)}</b><span>${f(W.invText, invite.members)}</span>` : `<b>${W.joinTitle}</b><span>${W.joinText}</span>`}</div>
        <div class="tp-join-b">${socials()}<button class="tsocial tsocial-mail" type="button" data-dlg="login">${M_ICON}${W.emailBtn}</button></div></div>`;
      else if (LIVE && !profile) a.innerHTML = `<div class="tp-join"><div><b>${W.nameBanner}</b><span>${W.nameSub}</span></div><div class="tp-join-b"><button class="btn-r" type="button" data-dlg="name">${W.nameBtn}</button></div></div>`;
      else a.innerHTML = '';
    }
    renderNav(); renderHome();
  }

  /* ---------- Startseite der Website: kleine Tabelle im Kopfbereich ---------- */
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

  /* ---------- Leiste über dem Spiel: Turnier, Wertung, eigener Stand ---------- */
  function renderTours() {
    const bar = $('ktTours'); if (!bar) return;
    const list = shownTours(), me = profile ? curBoard().find(r => r.display_name === myName()) : null;
    const tour = list.length > 1 ? `<label class="ctx"><span>${W.ctxTour}</span><select id="tTour">${list.map(t => { const st = tStatus(t); return `<option value="${t.id}"${t.id === tid ? ' selected' : ''}>${esc(tName(t))} (${st === 'live' ? W.live : st === 'next' ? f(W.from, shortDay(t.starts_on)) : W.ended})</option>`; }).join('')}</select></label>` : '';
    const runde = groups.length ? `<label class="ctx"><span>${W.viewLabel}</span><select id="tRunde"><option value="">${W.allPlayers}</option>${groups.map(g => `<option value="${esc(g.code)}"${g.code === view ? ' selected' : ''}>${esc(g.name)} (${g.members})</option>`).join('')}</select></label>` : '';
    const chip = me ? `<button type="button" class="ctx-me" data-tab="tabelle"><span class="tp-av sm" aria-hidden="true">${initial(myName())}</span>${f(W.ctxMe, me.rank, me.points)}</button>` : '';
    bar.hidden = !(tour || runde || chip);
    bar.innerHTML = tour + runde + chip;
  }
  const IC = {
    start: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    tipp: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
    tabelle: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
    runden: '<path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a7 7 0 0 1 14 0v1M17 4a4 4 0 0 1 0 7M22 21v-1a6 6 0 0 0-3-5.2"/>',
    konto: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a8 8 0 0 1 16 0v1"/>'
  };
  const bonusOpen = () => questions.filter(q => isOpen(q.locks_at) && !myB[q.id]);
  function renderTabs() {
    const n = profile ? missingTips().length + bonusOpen().length : 0;
    $('ktTabs').innerHTML = TAB_KEYS.map(k => `<button type="button" role="tab" class="kt-tab${k === tab ? ' on' : ''}" data-tab="${k}" aria-selected="${k === tab}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg><span>${k === 'konto' && !profile ? W.tabs.regeln : W.tabs[k]}</span>${k === 'tipp' && n ? `<i>${n}</i>` : ''}</button>`).join('');
  }
  const dayChips = (list, sel, attr, marks, pre = '') => list.length > 1 || pre ? `<div class="kt-days" role="group">${pre}${list.map(d => { const mk = marks ? marks(d) : ''; return `<button type="button" class="dchip${d === sel ? ' on' : ''}${mk === 'past' ? ' past' : ''}" ${attr}="${d}" aria-pressed="${d === sel}"><small>${wd(d)}</small><b>${dm(d)}</b>${mk === 'ok' ? '<i class="ok">✓</i>' : mk && mk !== 'past' ? `<i>${mk}</i>` : ''}</button>`; }).join('')}</div>` : '';

  /* ---------- Spieltagswerte aus der Tippübersicht ---------- */
  function dayStats() {
    const done = days().filter(d => matches.some(m => dayOf(m.starts_at) === d && m.sets1 != null));
    const dayPts = {};
    overview.forEach(o => { if (o.points == null) return; const m = matches.find(x => x.id === o.match_id); if (!m) return; const d = dayOf(m.starts_at); const x = dayPts[o.display_name] = dayPts[o.display_name] || {}; x[d] = (x[d] || 0) + o.points; });
    const wins = {}, best = {};
    // Spieltagssieger erst, wenn alle Spiele des Tages ein Ergebnis haben (vorher „läuft“)
    const full = done.filter(d => matches.filter(m => dayOf(m.starts_at) === d).every(m => m.sets1 != null));
    full.forEach(d => { const b = Math.max(0, ...Object.values(dayPts).map(x => x[d] || 0)); if (b > 0) { best[d] = { p: b, n: [] }; Object.entries(dayPts).forEach(([n, x]) => { if ((x[d] || 0) === b) { wins[n] = (wins[n] || 0) + 1; best[d].n.push(n); } }); } });
    return { done, full, dayPts, wins, best, lastD: done[done.length - 1] };
  }

  /* ---------- Start: was steht an? ---------- */
  function nextDay() {
    const open = openMatches(); if (!open.length) return null;
    const d = dayOf(open[0].starts_at), rows = open.filter(m => dayOf(m.starts_at) === d);
    return { d, rows, miss: rows.filter(m => !tipOf(m.id)).length, lock: lockOf(rows[0]) };
  }
  const task = (ok, no, title, text, btn, attr) => `<li class="task${ok ? ' ok' : ''}"><span class="task-i" aria-hidden="true">${ok ? '✓' : no}</span><div><b>${title}</b><span>${text}</span></div>${btn ? `<button class="${ok ? 'tbtn' : 'btn-r'}" type="button" ${attr}>${btn}</button>` : ''}</li>`;
  function miniTable() {
    const list = curBoard(); if (!list.length) return '';
    const mi = list.findIndex(r => r.display_name === myName());
    const idx = [...new Set([0, 1, 2, mi - 1, mi, mi + 1].filter(i => i >= 0 && i < list.length))].sort((a, b) => a - b);
    let prev = -1;
    const rows = idx.map(i => { const r = list[i], gap = prev >= 0 && i > prev + 1 ? '<li class="gap" aria-hidden="true">…</li>' : ''; prev = i; return `${gap}<li${i === mi ? ' class="me"' : ''}><span class="hb-r">${r.rank}</span><span class="hb-n">${esc(r.display_name)}${i === mi ? `<em>${W.you}</em>` : ''}</span><b>${r.points}</b></li>`; }).join('');
    return `<section class="st-card"><header><h3>${W.tabs.tabelle}</h3><span>${esc(viewName())}, ${f(W.nPlayers, list.length)}</span></header><ol class="mini">${rows}</ol><button class="tbtn" type="button" data-tab="tabelle">${W.miniAll}</button></section>`;
  }
  function panelStart() {
    const nd = nextDay(), t = cur();
    if (!profile) {
      return `<h3 class="kt-h">${W.stepsTitle}</h3><ol class="steps">${W.steps.map((s, i) => `<li><span>0${i + 1}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol>
        <div class="st-go">${nd ? `<button class="btn-r big" type="button" data-gotip>${W.tipNow}</button><span class="tp-lock">${f(W.tkTips, dayLabel(nd.d, true))}, ${f(W.lockIn, rel(nd.lock))}</span>` : t && !matches.length ? `<p class="tp-empty">${f(W.soon, esc(tName(t)), dayLabel(t.starts_on, true))}</p>` : `<button class="btn-r big" type="button" data-tab="tabelle">${W.tabs.tabelle}</button>`}</div>${miniTable()}`;
    }
    const list = curBoard(), me = list.find(r => r.display_name === myName()), bq = bonusOpen(), allMiss = missingTips().length;
    const head = `<div class="tp-me"><div class="tp-me-top"><span class="tp-av" aria-hidden="true">${initial(myName())}</span><div class="tp-who"><b>${f(W.hello, esc(myName()))}</b><span>${esc(viewName())}${t ? ', ' + esc(tName(t)) : ''}</span></div>
        <div class="tp-me-act">${me ? `<button class="tp-ghost" id="tShareImg" type="button">${W.shareRank}</button>` : ''}</div></div>
      <div class="tp-stats"><div><b>${me ? f(W.rank, me.rank) : '–'}</b><span>${W.rankL}${list.length ? ' ' + f(W.ofN, list.length) : ''}</span></div><div><b>${me ? me.points : 0}</b><span>${W.pointsL}</span></div><div><b>${me ? me.exact_hits : 0}</b><span>${W.exactL}</span></div><div class="${allMiss ? 'warn' : ''}"><b>${allMiss}</b><span>${W.openL}</span></div></div></div>`;
    const tasks = [];
    if (nd) tasks.push(task(!nd.miss, 1, f(W.tkTips, dayLabel(nd.d, true)), nd.miss ? `${pl(W.missing, nd.miss)}, ${f(W.lockIn, rel(nd.lock))}` : W.allTippedDay, nd.miss ? W.tipNow : W.tkEdit, 'data-gotip'));
    else tasks.push(task(true, 1, W.tabs.tipp, matches.length ? W.noOpen : t ? f(W.soon, esc(tName(t)), dayLabel(t.starts_on, true)) : W.noOpen, '', ''));
    const openQ = questions.filter(q => isOpen(q.locks_at));
    if (openQ.length) tasks.push(task(!bq.length, 2, W.tkBonus, bq.length ? `${pl(W.tkBonusOpen, bq.length)}, ${f(W.closes, fmt(bq[0].locks_at))}` : W.tkBonusDone, bq.length ? W.tkBonusBtn : W.tkEdit, 'data-gobonus'));
    if (LIVE && groupsOk) { const g = groups.find(x => x.code === view) || groups[0];
      tasks.push(g ? task(g.members > 1, tasks.length + 1, esc(g.name), g.members > 1 ? f(W.gMembers, g.members) : W.gAlone, W.gInvite, `data-ginvite="${esc(g.code)}"`) : task(false, tasks.length + 1, W.tkLeague, W.tkLeagueText, W.tkLeagueBtn, 'data-newgroup')); }
    const ds = dayStats(), mine = ds.lastD ? (ds.dayPts[myName()] || {})[ds.lastD] : null, bd = ds.lastD ? ds.best[ds.lastD] : null;
    const lastBox = ds.lastD && (mine != null || bd) ? `<section class="st-card"><header><h3>${dayLabel(ds.lastD, true)}</h3><span>${ds.full.includes(ds.lastD) ? W.dayDone : W.live}</span></header><p class="st-big"><b>${mine != null ? mine : 0}</b> ${W.pointsL}</p>${bd ? `<p class="tp-lock">${f(W.dayWinner, esc(bd.n.slice(0, 2).join(', ')), bd.p)}</p>` : ''}<button class="tbtn" type="button" data-tmode="tag">${W.tmDay}</button></section>` : '';
    return head + `<h3 class="kt-h st-h">${W.todo}</h3><ul class="tasks">${tasks.join('')}</ul><div class="st-grid">${miniTable()}${lastBox}</div>`;
  }

  /* ---------- Tippen ---------- */
  const pendOpen = () => Object.keys(pendT).filter(id => { const m = matches.find(x => x.id === +id); return m && isOpen(m); });
  function savedBox(rows) {
    const pn = rows.filter(m => pendT[m.id]).length, ok = rows.filter(m => myM[m.id] && !pendT[m.id]).length, all = ok === rows.length;
    const btn = pn ? `<button class="btn-r big tp-savebtn" type="button" data-saveall>💾 ${pn === 1 ? W.saveBtn1 : f(W.saveBtnN, pn)}</button>` : `<button class="tbtn" type="button" id="tCheck">${W.checkBtn}</button>`;
    return `<div class="tp-saved${all ? ' all' : ''}${pn ? ' pend' : ''}" id="tSaved"><span id="tSavedT">${pn ? (pn === 1 ? W.pend1 : f(W.pendN, pn)) : all ? '✓ ' + f(W.sumAll, ok) : f(W.sumSome, ok, rows.length)}</span>${btn}<small id="tCheckR" aria-live="polite"></small></div>`;
  }
  // feste Leiste unten, solange Tipps nicht gespeichert sind
  function saveBar() {
    let bar = $('tSaveBar'); const n = profile ? pendOpen().length : 0;
    try { if (user) { const keep = {}; pendOpen().forEach(id => keep[id] = pendT[id]); localStorage.setItem('oche_pend_' + user.id, JSON.stringify(keep)); } } catch (e) {}
    if (!n) { if (bar) bar.remove(); document.body.classList.remove('has-savebar'); return; }
    if (!bar) { bar = document.createElement('div'); bar.id = 'tSaveBar'; bar.className = 'savebar'; document.body.appendChild(bar); }
    bar.innerHTML = `<span>● ${n === 1 ? W.pend1 : f(W.pendN, n)}</span><button class="btn-r" type="button" data-saveall>💾 ${n === 1 ? W.saveBtn1 : f(W.saveBtnN, n)}</button>`;
    document.body.classList.add('has-savebar');
  }
  window.addEventListener('beforeunload', e => { if (profile && pendOpen().length) { e.preventDefault(); e.returnValue = W.leaveWarn; return W.leaveWarn; } });
  async function saveAll(btn) {
    const ids = pendOpen(); if (!ids.length || !profile) return;
    Object.keys(pendT).forEach(id => { if (!ids.includes(id)) delete pendT[id]; });
    document.querySelectorAll('[data-saveall]').forEach(b => { b.disabled = true; b.textContent = '⏳ ' + W.savingAll; });
    ids.forEach(id => tipSt[id] = 'saving');
    const rows = ids.map(id => ({ match_id: +id, sets1: pendT[id].sets1, sets2: pendT[id].sets2 }));
    try {
      if (!LIVE) { const d = store.get(); d.m = d.m || {}; rows.forEach(r => d.m[r.match_id] = { sets1: r.sets1, sets2: r.sets2 }); store.set(d); }
      else { const { error } = await sb.from('match_tips').upsert(rows.map(r => ({ user_id: user.id, ...r })), { onConflict: 'user_id,match_id' }); if (error) throw error; }
      rows.forEach(r => { myM[r.match_id] = { sets1: r.sets1, sets2: r.sets2 }; delete pendT[r.match_id]; tipSt[r.match_id] = 'ok'; });
      renderPanel(); softUpdate();
      rows.forEach(r => { const c = $('mc' + r.match_id); if (c) c.classList.add('just'); });
      say(rows.length === 1 ? W.saved1 : f(W.savedAll, rows.length));
      const sv = $('tSaved'); if (sv) sv.classList.add('flash');
      setTimeout(showInviteBox, 1200);
    } catch (e) {
      ids.forEach(id => tipSt[id] = 'err');
      say(f(W.saveFail, e.message || e), true); renderPanel(); softUpdate();
    }
  }
  function matchCard(m) {
    const need = (m.best_of + 1) / 2, t = tipOf(m.id), open = isOpen(m);
    const done = m.sets1 != null && m.sets2 != null, p = done && t ? pts(t.sets1, t.sets2, m.sets1, m.sets2) : null;
    const side = (name, isA) => {
      const won = done && (isA ? m.sets1 > m.sets2 : m.sets2 > m.sets1), picked = t && (isA ? t.sets1 > t.sets2 : t.sets2 > t.sets1);
      const chips = open ? `<div class="mc-chips" role="group" aria-label="${esc(f(W.wins, name))}">${Array.from({ length: need }, (_, i) => { const a = isA ? need : i, b = isA ? i : need, on = t && t.sets1 === a && t.sets2 === b; return `<button type="button" class="oc${on ? ' on' : ''}" data-pick="${m.id}:${a}:${b}" aria-pressed="${!!on}">${a}:${b}</button>`; }).join('')}</div>` : '';
      return `<div class="mc-side${isA ? '' : ' b'}${picked ? ' pick' : ''}${won ? ' won' : ''}${done && !won ? ' lost' : ''}"><span class="mc-name">${esc(name)}${ctry(name)}</span>${chips}</div>`;
    };
    const mid = done ? `<span class="mc-res">${m.sets1}:${m.sets2}</span>` : open ? '<span class="mc-vs">:</span>' : ((m.live_s1 || 0) + (m.live_s2 || 0) + (m.live_l1 || 0) + (m.live_l2 || 0) > 0) ? `<span class="mc-live">${W.live}</span>` : `<span class="mc-wait">${W.locked}</span>`; // „läuft“ nur beim Spiel mit Zwischenstand, sonst „Tipps zu“ (21.12.2026)
    const oth = open ? [] : overview.filter(o => o.match_id === m.id).sort((a, b) => (b.points || 0) - (a.points || 0) || a.display_name.localeCompare(b.display_name));
    const others = oth.length ? `<details class="mc-oth"><summary>${f(W.others, oth.length)}</summary><ul>${oth.map(o => `<li${o.display_name === myName() ? ' class="me"' : ''}><span>${esc(o.display_name)}</span><b>${o.sets1}:${o.sets2}</b>${o.points != null ? `<span class="kt-pts p${o.points}">+${o.points}</span>` : ''}</li>`).join('')}</ul></details>` : '';
    const st = tipSt[m.id], stLine = !open ? '' : !profile ? (t ? `<div class="mc-st draft">🕓 ${W.stDraft}</div>` : '') : st === 'saving' && pendT[m.id] ? `<div class="mc-st saving" role="status">⏳ ${W.stSaving}</div>` : st === 'err' && pendT[m.id] ? `<div class="mc-st err" role="alert">⚠ ${W.stErr}</div>` : pendT[m.id] ? `<div class="mc-st pend">● ${W.stPend}: <b>${t.sets1}:${t.sets2}</b></div>` : t ? `<div class="mc-st ok" role="status"><span class="mc-ok">✓</span> ${W.stSaved}: <b>${t.sets1}:${t.sets2}</b></div>` : `<div class="mc-st none">${W.stNone}</div>`;
    const foot = open ? stLine : `<div class="mc-foot">${t ? `<span>${W.yourTip} <b>${t.sets1}:${t.sets2}</b></span>` : `<span class="none">${W.noTip}</span>`}${p != null ? `<span class="kt-pts${pcls(p)}">+${p}</span>` : ''}</div>${others}`;
    return `<article class="mc${open ? '' : ' closed'}${t ? ' tipped' : ''}${need > 4 ? ' many' : ''}" id="mc${m.id}">${m.lock_at && m.lock_at !== m.starts_at ? `<div class="mc-time">~${timeOf(m.starts_at)}</div>` : ''}<div class="mc-body">${side(m.player1, true)}${mid}${side(m.player2, false)}</div>${foot}</article>`;
  }
  function panelTipp() {
    const bqN = profile ? bonusOpen().length : 0;
    const pre = questions.length ? `<button type="button" class="dchip bq${tipDay === 'bonus' ? ' on' : ''}" data-tday="bonus" aria-pressed="${tipDay === 'bonus'}"><small>★</small><b>${W.bonusChip}</b>${bqN ? `<i>${bqN}</i>` : ''}</button>` : '';
    const ds = days();
    if (!matches.length) { const t = cur(); return (questions.length ? pre && `<div class="kt-days">${pre}</div>` : '') + (t ? `<p class="tp-empty">${f(W.soon, esc(tName(t)), dayLabel(t.starts_on, true))}</p>` : '') + (questions.length ? panelBonus() : ''); }
    if (tipDay !== 'bonus' && (!tipDay || !ds.includes(tipDay))) tipDay = ds.find(d => matches.some(m => dayOf(m.starts_at) === d && isOpen(m))) || ds[ds.length - 1];
    const marks = d => { const r = matches.filter(m => dayOf(m.starts_at) === d), o = r.filter(m => isOpen(m)); if (!o.length) return 'past'; const n = o.filter(m => !tipOf(m.id)).length; return n ? (profile ? String(n) : '') : 'ok'; };
    const chips = dayChips(ds, tipDay, 'data-tday', marks, pre);
    if (tipDay === 'bonus') return chips + panelBonus();
    const rows = matches.filter(m => dayOf(m.starts_at) === tipDay), openRows = rows.filter(m => isOpen(m));
    let lastHead = '';
    const body = rows.map(m => {
      const head = `${timeOf(lockOf(m))}|${m.round}|${m.best_of}|${m.unit || ''}`;
      const h = head !== lastHead ? `<h4 class="kt-sess"><b>${timeOf(lockOf(m))}</b><span>${esc(tr(m.round))}, ${f(W.bestOf, m.best_of, uWord(m))}</span></h4>` : ''; lastHead = head;
      return h + matchCard(m);
    }).join('');
    const tipped = openRows.filter(m => tipOf(m.id)).length;
    const prog = openRows.length ? `<div class="tp-prog"><span id="tProgT">${f(W.progress, tipped, openRows.length)}</span><div class="tp-bar"><i id="tProgB" style="width:${Math.round(tipped / openRows.length * 100)}%"></i></div></div>` : `<div class="tp-prog"><span>${W.dayDone}</span></div>`;
    const nd = ds[ds.indexOf(tipDay) + 1], dn = Object.keys(drafts).length;
    return chips
      + `<div class="tp-dayhead"><h3 class="kt-h">${dayLabel(tipDay, true)}</h3>${prog}</div>`
      + (openRows.length ? `<p class="tp-hint">${profile ? W.tapHint : W.tapHintOut} ${f(W.lockAt, fmt(lockOf(openRows[0])))}.</p>` : '')
      + `<div class="mc-list">${body}</div>`
      + (profile && openRows.length ? savedBox(openRows) : '')
      + (rows.some(m => tipOf(m.id)) ? `<p class="tp-share"><button class="tp-ghost" id="tShareTips" type="button">📲 ${W.shareTipsBtn}</button></p>` : '')
      + (nd ? `<p class="tp-next"><button class="tbtn" type="button" data-tday="${nd}">${f(W.nextDay, dayLabel(nd))} →</button></p>` : '')
      + (!profile && dn ? `<div class="draftbar"><span>${pl(W.draftN, dn)}</span><button class="btn-r" type="button" data-asklogin>${W.draftBtn}</button></div>` : '');
  }
  function panelBonus() {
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
    return `<div class="tp-dayhead"><h3 class="kt-h">${W.tkBonus}</h3></div><p class="tp-hint">${W.bonusHint}</p><div class="tq-grid">${html}</div>`;
  }

  /* ---------- Tabelle: Gesamt oder Spieltag ---------- */
  function tableHead() {
    const mode = `<div class="seg" role="group"><button type="button" class="${tblMode === 'gesamt' ? 'on' : ''}" data-tmode="gesamt" aria-pressed="${tblMode === 'gesamt'}">${W.tmAll}</button><button type="button" class="${tblMode === 'tag' ? 'on' : ''}" data-tmode="tag" aria-pressed="${tblMode === 'tag'}">${W.tmDay}</button></div>`;
    const sw = tours.length && tblMode === 'gesamt' ? `<div class="seg" role="group"><button type="button" class="${overallBoard ? '' : 'on'}" data-scope="t" aria-pressed="${!overallBoard}">${esc(tName(cur()))}</button><button type="button" class="${overallBoard ? 'on' : ''}" data-scope="all" aria-pressed="${overallBoard}">${W.overall}</button></div>` : '';
    return `<div class="tp-filter">${mode}${sw}</div>`;
  }
  function panelSpieltag() {
    const sd = startedDays();
    if (!sd.length) return tableHead() + `<p class="tp-empty">${W.ovIntro}</p>`;
    if (!ovDay || !sd.includes(ovDay)) ovDay = sd[sd.length - 1];
    const ms = matches.filter(m => dayOf(m.starts_at) === ovDay && !isOpen(m));
    const names = [...new Set(overview.map(o => o.display_name))];
    const by = {}; overview.forEach(o => { (by[o.display_name] = by[o.display_name] || {})[o.match_id] = o; });
    const rows = names.map(n => {
      let sum = 0;
      const cells = ms.map(m => { const o = (by[n] || {})[m.id]; if (o && o.points != null) sum += o.points; return `<td class="c${o ? pcls(o.points) : ''}">${o ? `${o.sets1}:${o.sets2}${o.points != null ? `<sup>${o.points}</sup>` : ''}` : '–'}</td>`; }).join('');
      return { n, sum, html: cells };
    }).filter(r => ms.some(m => (by[r.n] || {})[m.id])).sort((a, b) => b.sum - a.sum || a.n.localeCompare(b.n));
    return tableHead() + dayChips(sd, ovDay, 'data-oday')
      + `<div class="tp-dayhead"><h3 class="kt-h">${dayLabel(ovDay, true)}</h3><div class="tp-prog"><span>${esc(viewName())}${view ? '' : ', ' + W.top50}</span></div></div>`
      + `<div class="kt-scroll"><table class="kt-ov"><thead><tr><th class="sticky">${W.player}</th>${ms.map(m => `<th title="${esc(m.player1)} – ${esc(m.player2)}">${esc(last(m.player1))}<br>${esc(last(m.player2))}<br><span class="kt-res">${m.sets1 != null ? `${m.sets1}:${m.sets2}` : (m.live_s1 || 0) + (m.live_s2 || 0) + (m.live_l1 || 0) + (m.live_l2 || 0) > 0 ? W.live : W.locked}</span></th>`).join('')}<th>${W.pts}</th></tr></thead>
      <tbody>${rows.map(r => `<tr${r.n === myName() ? ' class="me"' : ''}><td class="sticky">${esc(r.n)}</td>${r.html}<td class="sum">${r.sum}</td></tr>`).join('') || `<tr><td class="note" colspan="${ms.length + 2}">${W.noTipsDay}</td></tr>`}</tbody></table></div>
      <p class="kt-legend">${[4, 3, 2, 0].map((p, i) => `<span><span class="c p${p}">${p}</span> ${W.legend[i]}</span>`).join('')}<span class="lg-note">${W.ovNote}</span></p>`;
  }
  function panelTabelle() {
    if (tblMode === 'tag') return panelSpieltag();
    const list = curBoard(), sw = tableHead();
    if (!list.length) return sw + `<p class="tp-empty">${W.noPlayers}</p>`;
    const { dayPts, wins, done } = dayStats();
    const lastD = overallBoard ? null : done[done.length - 1];
    const before = list.map(r => ({ n: r.display_name, p: r.points - ((dayPts[r.display_name] || {})[lastD] || 0) })).sort((a, b) => b.p - a.p);
    const prevRank = {}; before.forEach((r, i) => { prevRank[r.n] = i === 0 || r.p !== before[i - 1].p ? i + 1 : prevRank[before[i - 1].n]; });
    const known = n => !view ? Object.prototype.hasOwnProperty.call(dayPts, n) : true;
    const pod = list.length >= 3 && list[0].points > 0 ? `<ol class="podium">${[1, 0, 2].map(i => { const r = list[i]; return `<li class="pd${i + 1}${r.display_name === myName() ? ' me' : ''}"><span class="pd-av">${initial(r.display_name)}</span><b>${esc(r.display_name)}</b><span class="pd-p">${r.points} ${W.pointsL}</span><i>${r.rank}</i></li>`; }).join('')}</ol>` : '';
    return sw + `<p class="tp-meta"><b>${esc(viewName())}</b><span>${esc(overallBoard ? W.overall : tName(cur()))}</span><span>${f(W.nPlayers, list.length)}</span>${lastD ? `<span>${f(W.lastDay, dayLabel(lastD))}</span>` : ''}</p>${view ? `<p class="tg-nudge">${list.length < 2 ? `<span>${W.gAlone}</span>` : ''}<button class="tbtn" type="button" data-ginvite="${esc(view)}">${W.gInvite}</button></p>` : ''}${pod}
      <div class="kt-scroll"><table class="kt-tab-t"><thead><tr><th class="r">${W.thRank}</th>${lastD ? '<th></th>' : ''}<th>${W.player}</th>${lastD ? `<th class="r" title="${W.thDayT}">${W.thDay}</th><th class="r hm" title="${W.thWinsT}">${W.thWins}</th>` : ''}<th class="r hm" title="${W.thExactT}">${W.thExact}</th><th class="r hm">${W.thBonus}</th><th class="r">${W.thPoints}</th></tr></thead><tbody>${list.map(r => {
        const mv = lastD && known(r.display_name) ? prevRank[r.display_name] - r.rank : 0, me = r.display_name === myName();
        const arrow = mv > 0 ? `<span class="up" title="${f(W.up, mv)}">▲${mv}</span>` : mv < 0 ? `<span class="down" title="${f(W.down, -mv)}">▼${-mv}</span>` : '<span class="same">–</span>';
        return `<tr${me ? ' class="me"' : ''}><td class="r rk">${r.rank}</td>${lastD ? `<td class="mv">${arrow}</td>` : ''}<td class="nm">${esc(r.display_name)}${me ? `<em>${W.you}</em>` : ''}</td>${lastD ? `<td class="r">${known(r.display_name) ? (dayPts[r.display_name] || {})[lastD] || 0 : '–'}</td><td class="r hm">${wins[r.display_name] || ''}</td>` : ''}<td class="r hm">${r.exact_hits}</td><td class="r hm">${r.bonus_points}</td><td class="r"><b>${r.points}</b></td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  /* ---------- Tipprunden ---------- */
  function panelRunden() {
    if (!LIVE) return `<p class="tp-empty">${W.demoNo}</p>`;
    if (!groupsOk) return `<p class="tp-empty">${W.groupsDown}</p>`;
    const cards = groups.map(g => { const b = groupBoards[g.code], me = b && b.find(r => r.display_name === myName()), lead = b && b[0], c = esc(g.code);
      return `<li${g.code === view ? ' class="on"' : ''}><div class="tg-h"><span class="tp-av sm" aria-hidden="true">${initial(g.name)}</span><div><b>${esc(g.name)}${g.code === view ? `<em>${W.gActive}</em>` : ''}</b>
        <span>${f(W.gMembers, g.members)}${me ? ', ' + f(W.gRank, me.rank, b.length) : ''}</span>${g.members < 2 ? `<span>${W.gAlone}</span>` : lead && lead.points > 0 ? `<span>${f(W.gLeader, esc(lead.display_name), lead.points)}</span>` : ''}</div></div>
        <div class="tg-a"><button class="btn-r" type="button" data-ginvite="${c}">${W.gInvite}</button><button class="tbtn" type="button" data-gview="${c}">${W.gTable}</button><button class="tbtn quiet" type="button" data-gleave="${c}">${W.gLeave}</button></div></li>`; }).join('');
    const why = `<p class="tp-lead">${W.groupsIntro}</p><ul class="tg-why">${W.gWhy.map(t => `<li>${t}</li>`).join('')}</ul>`;
    return `<h3 class="kt-h">${W.tabs.runden}</h3>` + (groups.length ? `<ul class="tglist">${cards}</ul>` : why)
      + (invite && !profile ? `<p class="tp-note-box">${f(W.inviteMsg, esc(invite.name), invite.members)}</p>` : '')
      + `<div class="tg-forms"><div class="tg-new"><b>${W.gNew}</b><span>${W.gNewSub}</span><button class="btn-r" type="button" data-newgroup>${W.tkLeagueBtn}</button></div>
         <form id="tgJoin" class="tp-form"><label for="tgCode">${W.gJoin}</label><div class="frow"><input id="tgCode" required placeholder="${W.gJoinPh}" autocomplete="off" autocapitalize="characters"><button class="tbtn" type="submit">${W.gJoinBtn}</button></div><span class="tp-lock">${W.gJoinHint}</span></form></div>`;
  }

  /* ---------- Profil & Regeln ---------- */
  function panelKonto() {
    const rules = `<h3 class="kt-h st-h">${W.rulesTitle}</h3><div class="rule-pts">${[4, 3, 2, 0].map((p, i) => `<div><span class="c p${p}">${p}</span><b>${W.legend[i]}</b></div>`).join('')}</div>
      <ul class="trules">${W.rules.map(r => `<li>${r}</li>`).join('')}</ul><p class="tp-legal">${W.rulesFoot}</p>`;
    if (!profile) return rules.replace(' st-h', '');
    return `<h3 class="kt-h">${W.accTitle}</h3><div class="acc">
      ${LIVE ? `<form id="tRename" class="tp-form"><label for="tRn">${W.accName}</label><div class="frow"><input id="tRn" maxlength="24" minlength="2" required value="${esc(myName())}"><button class="tbtn" type="submit">${W.accRename}</button></div></form>` : `<p><b>${W.accName}:</b> ${esc(myName())}</p>`}
      ${LIVE && user && user.email ? `<p class="acc-row"><span>${W.accMail}</span><b>${esc(user.email)}</b></p>` : ''}
      ${LIVE && user && remind !== null ? `<label class="kt-remind"><input type="checkbox" id="tRemind"${remind ? ' checked' : ''}> <span>${W.remindLabel}</span></label>` : ''}
      <div class="acc-btns"><button class="tbtn" id="tOut" type="button">${LIVE ? W.signOut : W.changeName}</button></div></div>` + rules;
  }

  function renderPanel() {
    const P = { start: panelStart, tipp: panelTipp, tabelle: panelTabelle, runden: panelRunden, konto: panelKonto };
    const el = $('ktPanel'); el.dataset.tab = tab;
    el.innerHTML = loaded ? (P[tab] || panelStart)() : '<div class="tp-skel tall" aria-hidden="true"></div>';
    const on = el.querySelector('.kt-days .on'); if (on) { const b = on.parentNode, r = b.getBoundingClientRect(), o = on.getBoundingClientRect(); b.scrollLeft += (o.left + o.width / 2) - (r.left + b.clientWidth / 2); } // gewählter Tag mittig (20.12.2026)
  }
  function render() { if (!APP) { renderNav(); renderHome(); return; } $('tMode').hidden = LIVE; renderAccount(); renderTours(); renderTabs(); renderPanel(); saveBar(); }
  const toApp = () => { const k = document.querySelector('.kt'); if (k) k.scrollIntoView({ block: 'start' }); };
  function goTab(k, scroll) { if (ONLY && k !== 'tipp') { location.href = W.cfg.base + '#' + k; return; } tab = k; tabAuto = false; renderTabs(); renderPanel(); if (scroll) toApp(); }

  /* ---------- Aktionen ---------- */
  const inviteText = name => f(W.invite, name);
  const waHref = (code, name) => 'https://wa.me/?text=' + encodeURIComponent(`${inviteText(name)} ${INVITE_URL(code)}`);
  async function shareGroup(code, name) {
    const url = INVITE_URL(code), text = inviteText(name);
    if (navigator.share) { try { await navigator.share({ title: W.inviteTitle, text, url }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(`${text} ${url}`); say(W.copied); }
    catch (e) { prompt(W.sharePrompt, url); }
  }

  // Nach dem ersten gespeicherten Tipp des Tages: Freunde einladen (einmal pro Tag, wegklickbar)
  const GEN_URL = () => `${location.origin}${W.cfg.base}?utm_source=invite&utm_medium=tipbox`;
  function showInviteBox() {
    const today = new Date().toISOString().slice(0, 10);
    if (ls.get('tippInvDay') === today || document.getElementById('tInvBox')) return;
    ls.set('tippInvDay', today);
    const g = groups.find(x => x.code);
    const wa = g ? waHref(g.code, g.name) : 'https://wa.me/?text=' + encodeURIComponent(`${W.invGen} ${GEN_URL()}`);
    const box = document.createElement('div'); box.id = 'tInvBox'; box.className = 'tp-inv'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', W.invT);
    box.innerHTML = `<button type="button" class="tp-inv-x" data-invx aria-label="${W.invLater}">×</button><b>${W.invT}</b><p>${g ? f(W.invS, esc(g.name)) : W.invS0}</p><div class="tp-inv-a"><a class="tp-inv-wa" href="${wa}" target="_blank" rel="noopener" data-invx>${W.gdWa}</a>${g ? (navigator.share ? `<button type="button" class="tbtn" data-invshare="${esc(g.code)}">${W.gdShare}</button>` : `<button type="button" class="tbtn" data-ginvite="${esc(g.code)}" data-invx>${W.gdShare}</button>`) : (profile && LIVE ? `<button type="button" class="tbtn" data-newgroup data-invx>${W.invNew}</button>` : (navigator.share ? `<button type="button" class="tbtn" data-invgen>${W.gdShare}</button>` : ''))}</div>`;
    document.body.appendChild(box); requestAnimationFrame(() => box.classList.add('on'));
  }
  const hideInviteBox = () => { const b = document.getElementById('tInvBox'); if (b) { b.classList.remove('on'); setTimeout(() => b.remove(), 250); } };

  // Eigene Tipps des Spieltags als Bild (Story-Format) teilen
  async function shareTips() {
    const rows = matches.filter(m => dayOf(m.starts_at) === tipDay && tipOf(m.id)).slice(0, 8); if (!rows.length) return;
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#17211c'); g.addColorStop(1, '#0b0f0d'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    const F = 'Oswald, Impact, Arial Narrow, sans-serif'; x.textAlign = 'center';
    x.fillStyle = '#ffc83d'; x.font = `700 84px ${F}`; x.fillText(W.shareTipsHead, 540, 260);
    x.fillStyle = '#ffffff'; x.font = `600 46px ${F}`; x.fillText(dayLabel(tipDay, true), 540, 340);
    const top = 430, h = 150;
    rows.forEach((m, i) => {
      const y = top + i * (h + 18), t = tipOf(m.id);
      x.fillStyle = 'rgba(255,255,255,.07)'; x.beginPath(); x.roundRect ? x.roundRect(80, y, 920, h, 28) : x.rect(80, y, 920, h); x.fill();
      x.font = `600 42px ${F}`; x.fillStyle = '#ffffff';
      x.textAlign = 'right'; x.fillText(last(m.player1).slice(0, 14), 420, y + 92);
      x.textAlign = 'left'; x.fillText(last(m.player2).slice(0, 14), 660, y + 92);
      x.textAlign = 'center'; x.fillStyle = '#2bd67b'; x.font = `700 72px ${F}`; x.fillText(`${t.sets1}:${t.sets2}`, 540, y + 100);
    });
    x.textAlign = 'center'; x.fillStyle = '#ffc83d'; x.font = `700 52px ${F}`; x.fillText(W.shareCta, 540, 1780);
    x.fillStyle = 'rgba(255,255,255,.6)'; x.font = `400 30px ${F}`; x.fillText(f(W.shareFoot, W.overall), 540, 1840);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')); if (!blob) return;
    const file = new File([blob], W.shareTipsFile, { type: 'image/png' });
    const text = f(W.shareTipsText, dayLabel(tipDay, true)), url = location.origin + W.cfg.base + '?utm_source=share';
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: `${text} ${url}` }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    say(W.shareSaved);
  }

  async function shareImage() {
    const list = curBoard(), me = list.find(r => r.display_name === myName()); if (!me) return;
    const total = list.length, league = viewName(), scope = overallBoard ? W.overall : tName(cur()) || W.overall;
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, '#17211c'); g.addColorStop(1, '#0b0f0d'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    [[540, 470, 360, '#2bd67b'], [540, 470, 300, '#0b0f0d'], [540, 470, 230, '#2bd67b'], [540, 470, 170, '#0b0f0d']].forEach(([cx, cy, r, fl]) => { x.globalAlpha = .07; x.fillStyle = fl; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
    x.globalAlpha = 1; x.textAlign = 'center'; const F = 'Oswald, Impact, Arial Narrow, sans-serif';
    x.fillStyle = '#ffc83d'; x.font = `700 46px ${F}`; x.fillText(W.shareHead, 540, 130);
    x.fillStyle = '#ffffff'; x.font = `600 40px ${F}`; const sub = view ? `${scope} · ${league}` : scope; x.fillText(sub.length > 40 ? sub.slice(0, 39) + '…' : sub, 540, 200);
    x.fillStyle = '#ffffff'; x.font = `700 300px ${F}`; x.fillText(me.rank + '.', 540, 570);
    x.fillStyle = '#c4cdc8'; x.font = `500 44px ${F}`; x.fillText(f(W.shareOf, total), 540, 650);
    x.fillStyle = '#2bd67b'; x.beginPath(); x.roundRect ? x.roundRect(300, 720, 480, 130, 65) : x.rect(300, 720, 480, 130); x.fill();
    x.fillStyle = '#04140b'; x.font = `700 76px ${F}`; x.fillText(f(W.sharePts, me.points), 540, 812);
    x.fillStyle = '#ffffff'; x.font = `600 52px ${F}`; x.fillText(me.display_name, 540, 960);
    x.fillStyle = '#c4cdc8'; x.font = `400 36px ${F}`; x.fillText(f(W.shareSub, me.exact_hits, me.bonus_points), 540, 1020);
    x.fillStyle = '#ffc83d'; x.font = `700 44px ${F}`; x.fillText(W.shareCta, 540, 1220);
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

  // Bonusfrage: jede Antwort wird sofort gespeichert
  async function saveBonus(q, el) {
    const v = (el.value || '').trim(), old = myB[q.id] ?? '';
    if (!profile) { el.value = old; return askLogin(LIVE && user ? W.needName : W.needLoginTip); }
    if (!isOpen(q.locks_at) || v === '' || v === old) { if (v === '') el.value = old; return; }
    try {
      if (!LIVE) { const d = store.get(); d.b = d.b || {}; d.b[q.id] = v; store.set(d); }
      else { const { error } = await sb.from('bonus_tips').upsert([{ user_id: user.id, question_id: q.id, value: v }], { onConflict: 'user_id,question_id' }); if (error) throw error; }
      myB[q.id] = v; const box = el.closest('.tq'); if (box) box.classList.add('has');
      say(W.bonusSavedOne); renderTabs();
    } catch (e) { el.value = old; say(f(W.saveFail, e.message || e), true); }
  }

  // Ein Tipp = ein Fingertipp auf das Ergebnis; sofort speichern, bei Fehler zurücknehmen
  async function pickTip(mid, s1, s2) {
    const m = matches.find(x => x.id === mid); if (!m) return;
    if (!isOpen(m)) { renderPanel(); return; }
    if (!profile) { // Gast: Tipp vormerken, gespeichert wird nach der Anmeldung
      const first = !Object.keys(drafts).length;
      drafts[mid] = { sets1: s1, sets2: s2 }; saveDrafts(); renderPanel();
      if (first) askLogin(LIVE && user ? W.needName : W.draftFirst);
      return;
    }
    const saved = myM[mid];
    if (saved && saved.sets1 === s1 && saved.sets2 === s2) delete pendT[mid]; else pendT[mid] = { sets1: s1, sets2: s2 };
    delete tipSt[mid];
    const card = $('mc' + mid); if (card) { const tmp = document.createElement('div'); tmp.innerHTML = matchCard(m); card.replaceWith(tmp.firstChild); }
    softUpdate();
  }
  // Knopf „Gespeicherte Tipps prüfen“: holt die Tipps frisch vom Server und vergleicht (20.12.2026)
  async function checkSaved(btn) {
    const out = $('tCheckR'), rows = matches.filter(m => dayOf(m.starts_at) === tipDay && isOpen(m)); if (!out) return;
    btn.disabled = true; out.className = ''; out.textContent = W.checking;
    try {
      let srv = {};
      if (!LIVE) srv = (store.get().m) || {};
      else { const { data, error } = await sb.from('match_tips').select('match_id,sets1,sets2').eq('user_id', user.id).in('match_id', rows.map(m => m.id)); if (error) throw error; (data || []).forEach(t => srv[t.match_id] = t); }
      let ok = 0; rows.forEach(m => { const a = srv[m.id], b = myM[m.id]; if (a && b && a.sets1 === b.sets1 && a.sets2 === b.sets2) { ok++; tipSt[m.id] = 'ok'; } else if (a) { myM[m.id] = { sets1: a.sets1, sets2: a.sets2 }; ok++; tipSt[m.id] = 'ok'; } });
      const tm = new Date().toLocaleTimeString(W.cfg.locale, { hour: '2-digit', minute: '2-digit', timeZone: W.cfg.tz });
      renderPanel(); softUpdate();
      const o2 = $('tCheckR'); if (o2) { o2.className = ok === rows.length ? 'ok' : 'miss'; o2.textContent = ok === rows.length ? f(W.checkOk, tm, ok) : f(W.checkMiss, tm, ok, rows.length - ok); }
    } catch (e) { out.className = 'miss'; out.textContent = f(W.checkFail, e.message || e); btn.disabled = false; }
  }
  // Vorgemerkte Tipps eines Gastes nach der Anmeldung speichern
  async function flushDrafts() {
    const rows = Object.entries(drafts).map(([id, t]) => ({ m: matches.find(x => x.id === +id) || allM.find(x => x.id === +id), t })).filter(x => x.m && isOpen(x.m));
    drafts = {}; saveDrafts();
    if (!rows.length || !profile) return;
    try {
      if (!LIVE) { const d = store.get(); d.m = d.m || {}; rows.forEach(x => d.m[x.m.id] = x.t); store.set(d); }
      else { const { error } = await sb.from('match_tips').upsert(rows.map(x => ({ user_id: user.id, match_id: x.m.id, sets1: x.t.sets1, sets2: x.t.sets2 })), { onConflict: 'user_id,match_id' }); if (error) throw error; }
      rows.forEach(x => myM[x.m.id] = x.t); say(pl(W.draftFlushed, rows.length));
    } catch (e) { say(f(W.tipFail, e.message || e), true); }
  }
  // Zähler aktualisieren, ohne die Spielkarten neu zu zeichnen
  function softUpdate() {
    renderTours(); renderTabs(); renderNav();
    const rows = matches.filter(m => dayOf(m.starts_at) === tipDay && isOpen(m)), n = rows.filter(m => tipOf(m.id)).length;
    const box = $('tSaved'); if (box && rows.length) { const tmp = document.createElement('div'); tmp.innerHTML = savedBox(rows); box.replaceWith(tmp.firstChild); }
    saveBar();
    const t = $('tProgT'), b = $('tProgB'); if (t) t.textContent = f(W.progress, n, rows.length); if (b && rows.length) b.style.width = Math.round(n / rows.length * 100) + '%';
    const chip = $('ktPanel').querySelector('.kt-days .on i'); const left = rows.length - n;
    if (chip) { chip.textContent = left ? left : '✓'; chip.className = left ? '' : 'ok'; }
  }
  async function pickTour(id) {
    if (id === tid) return; tid = id; const c = cur(); if (c) tKeep.set(c.slug);
    tipDay = null; ovDay = null; overview = []; applyTour(); render(); await refresh();
  }

  if (APP) {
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
      const n = $('tgName').value.trim(); if (n.length < 3) return;
      if (!profile) { ls.set('tippNewGroup', n); openDlg(user ? 'name' : 'login', f(W.gwPending, n)); return; } // Gast: erst anmelden, dann wird die Runde angelegt
      const btn = e.target.querySelector('[type=submit]'); if (btn) btn.disabled = true;
      const r = await sb.rpc('create_tip_group', { p_name: n });
      if (r.error) { say(r.error.message, true); if (btn) btn.disabled = false; return; }
      setView(r.data); afterLoad = () => { gCtx = { code: r.data, name: n, members: 1, mode: 'new' }; openDlg('ginvite'); }; await refresh();
    }
    if (id === 'tgJoin') {
      e.preventDefault();
      const c = codeFrom($('tgCode').value);
      if (!c) { say(W.gCodeBad, true); return; }
      pend.set(c); // beitreten läuft beim Laden – für Gäste nach der Anmeldung
      if (!profile) { await loadInvite(); render(); if (invite) askLogin(); return; }
      await refresh();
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
    const nav = e.target.closest ? e.target.closest('#navAcc') : null;
    if (nav) { e.preventDefault(); if (!profile) return askLogin(); goTab('konto', true); return; } // Kopfzeile: hier direkt reagieren statt neu zu laden
    if (e.target.id === 'tLoginDlg' && dlg !== 'name') return closeDlg(); // Klick neben den Dialog
    const ix = e.target.closest ? e.target.closest('[data-invx],[data-invshare],[data-invgen]') : null;
    if (ix) { const dd = ix.dataset; hideInviteBox(); if (dd.invshare) { const g = groups.find(x => x.code === dd.invshare); if (g) shareGroup(g.code, g.name); return; } if ('invgen' in dd) { try { await navigator.share({ title: W.inviteTitle, text: W.invGen, url: GEN_URL() }); } catch (err) {} return; } if (ix.tagName === 'A') return; }
    const t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
    const d = t.dataset || {};
    if ('dlgclose' in d) return closeDlg();
    if (d.dlg) return openDlg(d.dlg);
    if ('asklogin' in d) return askLogin();
    if (d.pick) { const [mid, a, b] = d.pick.split(':').map(Number); return pickTip(mid, a, b); }
    if ('gotip' in d) { closeDlg(); const m = (profile ? missingTips() : openMatches().filter(x => !tipOf(x.id)))[0] || openMatches()[0]; tipDay = m ? dayOf(m.starts_at) : null; goTab('tipp', true); return; }
    if ('gobonus' in d) { tipDay = 'bonus'; goTab('tipp', true); return; }
    if (d.tmode) { tblMode = d.tmode; goTab('tabelle', tab !== 'tabelle'); return; }
    if (t.id === 'tOut') { if (LIVE) { await sb.auth.signOut(); ls.set('tippName', ''); } else { const s = store.get(); delete s.name; store.set(s); } tab = 'tipp'; await refresh(); return; }
    if (t.id === 'tShareImg') return shareImage();
    if (t.id === 'tShareTips') return shareTips();
    if (t.id === 'tCheck') return checkSaved(t);
    if (t.closest && t.closest('[data-saveall]')) return saveAll(t.closest('[data-saveall]'));
    if (d.tab) { goTab(d.tab, !t.classList.contains('kt-tab') || matchMedia('(max-width:700px)').matches); return; }
    if (d.tday) { tipDay = d.tday; renderPanel(); if (t.classList.contains('tbtn')) toApp(); return; }
    if (d.scope) { const all = d.scope === 'all'; if (all === overallBoard) return; overallBoard = all; await refresh(); return; }
    if (d.oday) { ovDay = d.oday; renderPanel(); return; }
    if (d.oauth && LIVE) {
      const { error } = await sb.auth.signInWithOAuth({ provider: d.oauth, options: { redirectTo: location.origin + W.cfg.base } });
      if (error) say(f(W.oauthFail, error.message), true);
      return;
    }
    if (d.sugg) { const i = $('tgName'); if (i) { i.value = d.sugg + ' '; i.focus(); } return; }
    if ('newgroup' in d) return openDlg('gnew');
    if (d.ginvite) { const g = groups.find(x => x.code === d.ginvite); if (g) { gCtx = { ...g, mode: 'invite' }; openDlg('ginvite'); } return; }
    if (d.gcopy) { const url = INVITE_URL(d.gcopy); try { await navigator.clipboard.writeText(url); } catch (err) { const i = $('tgLink'); if (i) { i.focus(); i.select(); try { document.execCommand('copy'); } catch (e2) {} } } t.textContent = W.gdCopied + ' ✓'; return; }
    if (d.gleaveok) { const r = await sb.rpc('leave_tip_group', { p_code: d.gleaveok }); closeDlg(); if (r.error) say(r.error.message, true); else { if (view === d.gleaveok) setView(''); say(W.gLeft); await refresh(); } return; }
    if (d.gshare) return shareGroup(d.gshare, d.gname);
    if (d.gview) { closeDlg(); setView(d.gview); tab = 'tabelle'; tblMode = 'gesamt'; await loadView(); render(); toApp(); return; }
    if (d.gleave) { const g = groups.find(x => x.code === d.gleave); if (g) { gCtx = { ...g }; openDlg('gleave'); } }
  });
  document.addEventListener('change', async e => {
    const id = e.target.id || '';
    if (id === 'tRemind' && LIVE && user) { await saveRemind(e.target.checked); return; }
    if (id === 'tRunde') { setView(e.target.value); await loadView(); render(); return; }
    if (id === 'tTour') { await pickTour(+e.target.value); return; }
    const q = /^bq(\d+)$/.exec(id); if (q) { const qq = questions.find(x => x.id === +q[1]); if (qq) await saveBonus(qq, e.target); }
  });
  const dl = $('tLoginDlg'); if (dl) { dl.addEventListener('close', () => { dlg = ''; dlgNote = ''; }); dl.addEventListener('cancel', e => { if (dlg === 'name') e.preventDefault(); }); }
  addEventListener('hashchange', () => { const h = hashTab(); if (h) goTab(h, true); else if (location.hash === '#login' && !profile) askLogin(); else if (location.hash === '#gruenden') openDlg('gnew'); });
  }

  /* ---------- Start ---------- */
  render();
  if (APP && authError) say(/expired|invalid/i.test(authError.get('error_code') || authError.get('error_description') || '') ? W.linkExpired : f(W.authFail, authError.get('error_description') || '?'), true);
  if (APP && (hashTab() || cameFromLink || authError)) setTimeout(toApp, 900);
  const wantLogin = APP && location.hash === '#login', wantNew = APP && location.hash === '#gruenden';
  if (LIVE) {
    sb.auth.onAuthStateChange((_ev, session) => { const u = session?.user || null; if ((u && u.id) !== (user && user.id)) { user = u; refresh(); } });
    sb.auth.getSession().then(({ data }) => { user = data.session?.user || null; return refresh(); }).then(() => { if (wantLogin && !profile) askLogin(); if (wantNew && !dlg) { tab = 'runden'; render(); openDlg('gnew'); } });
    if (APP) setInterval(() => { if (document.hidden || busy || dlg) return; loadPublic().then(loadView).then(() => { renderAccount(); renderTours(); renderTabs(); const a = document.activeElement; if (!(a && $('ktPanel').contains(a) && /^(INPUT|SELECT)$/.test(a.tagName)) && !$('ktPanel').querySelector('details[open]')) renderPanel(); }).catch(() => {}); }, 60000);
  } else refresh();
})();
