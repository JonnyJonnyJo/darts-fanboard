// Français (Französisch) – ALLE Texte und Adressen der /fr/-Seiten von dartsaktuell.com.
// Anleitung für die Übersetzung: docs/UEBERSETZUNG-ES-FR.md
// Jeder Block mit der TODO-Markierung im Kommentar darüber ist noch eine englische Kopie: übersetzen, dann die Markierung löschen.
// NICHT ändern: Schlüssel (links vom Doppelpunkt), Platzhalter wie {0} oder ${n}, Funktionsköpfe (a, b) =>, HTML-Tags, Adressen in paths/base
// (die sind schon in der Zielsprache und mit dem Build abgestimmt). Bei tpl-Paaren NUR den rechten Text übersetzen.

// Adressen: deutsche Adresse → Adresse in dieser Sprache (SEO: fertig, nicht mehr ändern – sonst brechen Links/hreflang)
const paths = {
  '/': '/fr/',
  '/darts-wm-ergebnisse/': '/fr/resultats-championnat-du-monde-flechettes/',
  '/darts-tipps/': '/fr/conseils-flechettes/',
  '/darts-tippspiel/tippabgabe/': '/fr/pronostics-flechettes/pronostiquer/',
  '/news/': '/fr/actualites/',
  '/darts-wm-spielplan/': '/fr/programme-championnat-du-monde-flechettes/',
  '/darts-tippspiel/': '/fr/pronostics-flechettes/',
  '/darts-tippspiel/tabelle/': '/fr/pronostics-flechettes/classement/',
  '/darts-punkte-rechner/': '/fr/compteur-flechettes/',
  '/checkout-rechner/': '/fr/calculateur-checkout/',
  '/pdc-weltrangliste/': '/fr/classement-pdc/',
  '/liveticker/': '/fr/resultats-en-direct/',
  '/darts-regeln/': '/fr/regles-flechettes/',
  '/newsletter/': '/fr/newsletter/',
  '/darts-wm-auslosung/': '/fr/tirage-championnat-du-monde-flechettes/',
  '/darts-wm-turnierbaum/': '/fr/tableau-championnat-du-monde-flechettes/',
  '/darts-wm-turnierbaum/viertel-1/': '/fr/tableau-championnat-du-monde-flechettes/quart-1/',
  '/darts-wm-turnierbaum/viertel-2/': '/fr/tableau-championnat-du-monde-flechettes/quart-2/',
  '/darts-wm-turnierbaum/viertel-3/': '/fr/tableau-championnat-du-monde-flechettes/quart-3/',
  '/darts-wm-turnierbaum/viertel-4/': '/fr/tableau-championnat-du-monde-flechettes/quart-4/',
  '/darts-wm-turnierbaum/halbfinale-finale/': '/fr/tableau-championnat-du-monde-flechettes/demi-finales-finale/',
  '/darts-wm-preisgeld/': '/fr/dotation-championnat-du-monde-flechettes/'
};
// Adress-Stämme: Finish-Seiten (co), Spieler (pl), WM-Übersicht + Spielseiten (wm), Abmeldung Erinnerung (unsub), Turniere (tour), Weltmeister (champ)
const base = {'co':'/fr/calculateur-checkout/', 'pl':'/fr/joueurs/', 'wm':'/fr/championnat-du-monde-flechettes/', 'unsub':'/fr/desinscription/', 'tour':'/fr/tournois-flechettes/', 'champ':'/fr/champions-du-monde/'};

export default {
  // Sprache, Zeitzone, Zahlenformat, Währung (Preis-Angabe im Tippspiel = kostenlos)
  code: 'fr', html: 'fr', locale: 'fr-FR', og: 'fr_FR', tz: 'Europe/Paris', name: 'Français', label: 'FR', currency: 'EUR',
  paths, base,
  // Runden, Bonusfragen, Turniernamen aus der Datenbank (links deutsch = Schlüssel, rechts Anzeige). TODO-ÜBERSETZEN
  rt: { '1. Runde': 'Round 1', '2. Runde': 'Round 2', '3. Runde': 'Round 3', 'Achtelfinale': 'Last 16', 'Viertelfinale': 'Quarter-final', 'Halbfinale': 'Semi-final', 'Finale': 'Final', 'Weltmeister': 'World Champion',
    'Abend 1': 'Night 1', 'Abend 2': 'Night 2', 'Abend 3': 'Night 3', 'Abend 4': 'Night 4', 'Abend 5': 'Night 5', 'Abend 6': 'Night 6', 'Abend 7': 'Night 7', 'Abend 8': 'Night 8', 'Abend 9': 'Night 9', 'Abend 10': 'Night 10', 'Abend 11': 'Night 11', 'Abend 12': 'Night 12', 'Abend 13': 'Night 13', 'Abend 14': 'Night 14', 'Abend 15': 'Night 15', 'Abend 16': 'Night 16', 'Abend 17': 'Night 17', 'Play-offs': 'Play-offs', 'Gruppenphase': 'Group stage',
    'Wer wird Weltmeister?': 'Who will be world champion?', 'Wer gewinnt das Bahrain Darts Masters?': 'Who will win the Bahrain Darts Masters?', 'Wer gewinnt das Dubai Darts Masters?': 'Who will win the Dubai Darts Masters?', 'Wer gewinnt die World Masters 2027?': 'Who will win the 2027 World Masters?', 'Wer gewinnt die Premier League 2027?': 'Who will win the 2027 Premier League?', 'Wer ist nach der Ligaphase Tabellenerster?': 'Who will top the table after the league phase?',
    'Wer wird Vize-Weltmeister?': 'Who will be the runner-up?', 'Wie weit kommt Titelverteidiger Luke Littler?': 'How far will defending champion Luke Littler go?', 'Wie weit kommt der beste deutsche Spieler?': 'How far will the best German player go?', 'Wie viele 9-Darter fallen im ganzen Turnier?': 'How many nine-darters will be thrown in the whole tournament?',
    'WM-Auslosung': 'World Championship draw', '17:30 Uhr': '17:30 CET', 'Darts-WM 2027': 'World Darts Championship 2027', 'Europameisterschaft': 'European Championship', 'Start in Glasgow, Finale in London': 'Opens in Glasgow, final in London', 'Darts-WM': 'World Championship', 'WM 2026': 'World Championship 2026', 'WM 2027': 'World Championship 2027' },

  // Tippspiel-App (tippspiel.js, Block /*W*/): alle Texte der Oche-Liga. cfg.nameKey: Datenbank-Spalte für Turniernamen (name_en, bis es eine eigene Spalte gibt). TODO-ÜBERSETZEN
  ocheW: {
   "cfg": {
    "lang": "fr",
    "locale": "fr-FR",
    "tz": "Europe/Paris",
    "base": "/fr/pronostics-flechettes/",
    "nameKey": "name_en"
   },
   "unitSets": "sets",
   "unitLegs": "legs",
   "live": "live", "locked": "Picks closed",
   "from": "from {0}",
   "ended": "finished",
   "clock": "{0}",
   "bestOf": "best of {0} {1}",
   "overall": "Overall table",
   "allPlayers": "All players",
   "group": "League",
   "viewLabel": "Table",
   "tabs": {
    "start": "Home",
    "tipp": "Picks",
    "tabelle": "Table",
    "runden": "Leagues",
    "konto": "Profile",
    "regeln": "Rules"
   },
   "joinTitle": "Play for free",
   "joinText": "Signing in takes ten seconds. No password, no stakes, no ads.",
   "google": "Sign in with Google",
   "apple": "Sign in with Apple",
   "emailBtn": "Sign in with email",
   "signIn": "Sign in",
   "dlgTitle": "Sign in and play",
   "dlgSub": "One account for your picks, the table and your leagues.",
   "or": "or get a sign-in link by email",
   "emailLabel": "Email address",
   "emailPh": "name@example.com",
   "sendLink": "Send sign-in link",
   "sending": "Sending …",
   "legal": "No password needed. By signing in you accept the <a href=\"/teilnahmebedingungen.html\">terms</a> and the <a href=\"/datenschutz.html\">privacy policy</a> (both in German).",
   "sentTitle": "Check your inbox",
   "sentText": "The sign-in link is on its way to <b>{0}</b>. Open it on this device and you are signed in straight away.",
   "sentAgain": "Use a different address",
   "close": "Close",
   "linkFail": "Could not send the link: {0}",
   "oauthFail": "Sign-in not possible: {0}",
   "nameTitle": "What should we call you in the table?",
   "nameSub": "Your player name is visible to all players. You can change it later.",
   "namePh": "e.g. Treble20Tom",
   "nameSave": "Let's go",
   "nameBanner": "Almost there: choose your player name.",
   "nameBtn": "Choose player name",
   "nameTaken": "That name is already taken.",
   "error": "Error: {0}",
   "demoLabel": "Your player name",
   "demoBtn": "Join",
   "needLoginTip": "Sign in and your pick counts.",
   "needName": "Choose your player name and your pick counts.",
   "inviteMsg": "You have been invited to the league <b>{0}</b> ({1} players). Sign in and you are added automatically.",
   "joined": "You are now in the league \"{0}\".",
   "hello": "Hi {0}",
   "rankL": "Rank",
   "ofN": "of {0}",
   "pointsL": "Points",
   "exactL": "Exact",
   "openL": "Open picks",
   "rank": "#{0}",
   "missing": [
    "1 pick still missing",
    "{0} picks still missing"
   ],
   "tipNow": "Pick now",
   "noOpen": "No match is open for picks right now.",
   "relDays": "in {0} days",
   "relHours": "in {0} h {1} min",
   "relMin": "in {0} min",
   "shareRank": "Share my rank",
   "signOut": "Sign out",
   "changeName": "Change name",
   "soon": "The matches for {0} will be added as soon as the schedule is out (tournament starts: {1}). Then you predict here day by day: exact score 4 points, one off 3, right winner 2.",
   "noBonus": "There are no bonus questions for this tournament.",
   "progress": "{0} of {1} picked",
   "dayDone": "Match day finished",
   "tapHint": "Choose the score you expect for each match, then tap “Save picks” below. You can change them until picks close (start of the session).",
   "wins": "{0} wins",
   "yourTip": "Your pick",
   "noTip": "No pick",
   "nextDay": "On to {0}",
   "lockAt": "Picks close {0}",
   "invT": "Picking is more fun with friends",
   "invS": "Invite friends to your league “{0}” – then you'll see who picks better.",
   "invS0": "Invite your friends – with your own league you get your own table. Free.",
   "invNew": "Create a league",
   "invLater": "Later",
   "invGen": "I'm predicting the Darts World Championship 2027 in the Oche League – free. Join me:",
   "tipSaved": "Pick saved: {0} {1}:{2} {3}",
   "tipFail": "Pick not saved: {0}",
   "stSaved": "Saved", "stSaving": "Saving …", "stErr": "Not saved – please save again", "stNone": "No pick yet", "stDraft": "Noted – saved after you sign in",
   "sumAll": "All {0} picks saved", "sumSome": "{0} of {1} picks saved", "checkBtn": "Check saved picks", "checking": "Checking …", "checkOk": "Checked at {0}: all {1} picks are safely on the server.", "checkMiss": "Checked at {0}: {1} picks saved, {2} still missing.", "checkFail": "Check failed: {0}",
   "stPend": "Not saved yet", "saveBtn": "Save picks", "saveBtnN": "Save {0} picks", "saveBtn1": "Save 1 pick", "pendN": "{0} picks not saved yet", "pend1": "1 pick not saved yet", "savingAll": "Saving …", "savedAll": "{0} picks saved ✓", "saved1": "1 pick saved ✓", "saveFail": "Saving failed: {0}. Please tap “Save picks” again.", "leaveWarn": "You have picks that are not saved yet.", "pendHint": "Pick your results first, then tap “Save picks” below.",
   "loadFail": "Could not load data: {0}",
   "ovIntro": "Here you see everyone's picks. They become visible as soon as each match has started.",
   "ovNote": "Picks become visible at the start of each match.",
   "top50": "top 50",
   "player": "Player",
   "pts": "Pts",
   "noTipsDay": "No picks for this day yet.",
   "legend": [
    "exact",
    "close",
    "winner",
    "wrong"
   ],
   "noPlayers": "No players yet. Be the first!",
   "nPlayers": "{0} players",
   "lastDay": "last match day: {0}",
   "thRank": "#",
   "thDay": "Day",
   "thDayT": "Points on the last match day",
   "thWins": "Wins",
   "thWinsT": "Days won",
   "thExact": "Exact",
   "thExactT": "Exact scores",
   "thBonus": "Bonus",
   "thPoints": "Points",
   "up": "up {0} places",
   "down": "down {0} places",
   "you": "You",
   "choose": "Please choose",
   "chooseNum": "Choose number",
   "choosePlayer": "Choose player",
   "answer": "Answer: {0}",
   "qPts": "{0} pts",
   "closes": "Closes {0}",
   "closed": "Closed",
   "saveFail": "Saving failed: {0}",
   "demoNo": "Not available in demo mode.",
   "groupsDown": "Leagues are not available right now.",
   "groupsIntro": "Your own table with friends, family, colleagues or your club: create a league, share the link on WhatsApp, done. Everyone plays as normal, the table and the picks then show just your league.",
   "gMembers": "{0} players",
   "gInvite": "Invite",
   "gCopy": "Copy link",
   "gTable": "Table",
   "gLeave": "Leave",
   "gNew": "Start a new league",
   "gNewPh": "e.g. The Red Lion darts team",
   "gJoin": "Got an invite?",
   "gJoinPh": "Code or link",
   "gJoinBtn": "Join",
   "gLeaveQ": "Your picks are kept. You can join again later with the code.",
   "gLeft": "You left the league.",
   "copied": "Invite link copied. Now paste it into WhatsApp, for example.",
   "sharePrompt": "Share this link:",
   "rulesFoot": "Free to play, no stakes, no prizes. <a href=\"/teilnahmebedingungen.html\">Terms (German)</a>",
   "remindLabel": "<b>Predictor emails</b> – every tournament morning: your points, the winner of the day in your leagues and a reminder if picks are missing",
   "remindOn": "Predictor emails on: every tournament morning you get your match day update.",
   "remindOff": "Predictor emails off.",
   "dayHead": "Top predictors on {0}",
   "dayLine": "{0} players, {1} matches",
   "pts": "pts",
   "accTitle": "Your account",
   "accName": "Player name",
   "accMail": "Signed in with",
   "accRename": "Change",
   "accRenamed": "Player name changed.",
   "shareHead": "MY RANK IN THE OCHE LEAGUE",
   "shareFoot": "{0} · unofficial fan site",
   "shareText": "I'm number {0} of {1} in the Oche League ({2}) – join in:",
   "shareOf": "of {0} players",
   "sharePts": "{0} points",
   "shareSub": "{0} exact scores · {1} bonus points",
   "shareCta": "Play: dartsaktuell.com/fr/pronostics-flechettes",
   "shareFile": "my-rank-darts-predictor.png",
   "shareTipsBtn": "Share my predictions as an image",
   "shareTipsHead": "MY WORLD CHAMPIONSHIP PICKS",
   "shareTipsText": "My predictions for {0} – can you beat me? Join in:",
   "shareTipsFile": "my-darts-predictions.png",
   "shareSaved": "Image saved. Now share it on WhatsApp or Instagram, for example.",
   "invite": "Predict the darts with me in our league \"{0}\" in the Oche League – World Championship, Premier League and more, free:",
   "inviteTitle": "Oche League",
   "linkExpired": "The sign-in link has expired or was already used. Please request a new one.",
   "authFail": "Sign-in failed: {0}",
   "homeTop": "Table",
   "homeAll": "Full table",
   "homeGo": "Keep picking",
   "homeEmpty": "The table is still empty. Grab first place.",
   "homeJoined": "{0} players are already in. The table starts with the first match.",
   "rules": [
    "<b>4 points</b> – exact score in sets or legs (pick 3-1, result 3-1)",
    "<b>3 points</b> – right winner, difference only one off (pick 3-1, result 3-2 or 3-0)",
    "<b>2 points</b> – right winner (pick 3-0, result 3-2)",
    "<b>0 points</b> – wrong winner",
    "<b>Bonus questions</b> – points as shown; every question shows its deadline (usually the start of the tournament)",
    "<b>Deadline</b> – the start of the session the match is played in (the time is shown above each block). After that all picks are visible.",
    "<b>Tie-break</b> – more exact scores rank higher",
    "<b>Day winner</b> – whoever scores the most points on a tournament day",
    "<b>Tournaments</b> – every tournament has its own table, and the overall table adds them all up. Your leagues count for every tournament."
   ],
   "ctxTour": "Tournament",
   "ctxMe": "#{0}, {1} points",
   "stepsTitle": "How the Oche League works",
   "todo": "Up next",
   "steps": [
    [
     "Pick the score",
     "One tap per match, for example 3-1. You can change it until picks close (start of the session)."
    ],
    [
     "Collect points",
     "4 points for the exact score, 3 for one off, 2 for the right winner."
    ],
    [
     "Beat your mates",
     "Start a league and share the link on WhatsApp. You get your own table."
    ]
   ],
   "tkTips": "Picks for {0}",
   "lockIn": "closes {0}",
   "allTippedDay": "All picked. You can change them until picks close (start of each session).",
   "tkEdit": "View",
   "tkBonus": "Bonus questions",
   "tkBonusOpen": [
    "1 question open",
    "{0} questions open"
   ],
   "tkBonusDone": "All answered.",
   "tkBonusBtn": "Answer",
   "bonusChip": "Bonus",
   "bonusHint": "Choose your answer. It is saved straight away and counts at the end of the tournament.",
   "bonusSavedOne": "Answer saved.",
   "tkLeague": "Your own league",
   "tkLeagueText": "Start a league for your darts club, office or family and invite people with a link.",
   "tkLeagueBtn": "Start a league",
   "dayWinner": "Day winner: {0} with {1} points",
   "miniAll": "Full table",
   "tmAll": "Overall",
   "tmDay": "Match day",
   "others": "Everyone's picks ({0})",
   "rulesTitle": "Rules",
   "tapHintOut": "Just start picking. We remember your picks and you sign in afterwards to save them.",
   "draftN": [
    "1 pick noted",
    "{0} picks noted"
   ],
   "draftBtn": "Sign in and save",
   "draftFirst": "Your pick is noted. Sign in so it counts.",
   "draftFlushed": [
    "Your noted pick has been saved.",
    "Your {0} noted picks have been saved."
   ],
   "gNewSub": "For your darts club, office, family or pub team. Takes ten seconds.",
   "gJoinHint": "You get the code or link from the person who invited you.",
   "gCodeBad": "That is not a valid code. It has eight characters.",
   "gWhy": [
    "Your own table just for your league",
    "See everyone's picks once a match starts",
    "Counts for every tournament, you only pick once"
   ],
   "gRank": "#{0} of {1}",
   "gLeader": "Leader: {0} with {1} points",
   "gAlone": "You are on your own so far. Invite your players.",
   "gActive": "Active table",
   "gwTitle": "Start a league",
   "gwSub": "Give your league a name. You get the invite link in the next step.",
   "gwLabel": "League name",
   "gwSugg": [
    "Darts club",
    "Pub team",
    "Office",
    "Family"
   ],
   "gwNext": "Next",
   "gwCreate": "Create league",
   "gwGuest": "You are not signed in yet. You sign in in the next step, then we create the league automatically.",
   "gwPending": "Almost done: sign in and we create \"{0}\".",
   "gdTitleNew": "\"{0}\" is ready",
   "gdTitleInvite": "Invite to \"{0}\"",
   "gdTitleJoined": "You're in: {0}",
   "gdSub": "Send the link to your people. Whoever opens it and signs in is in the league automatically.",
   "gdSubJoined": "{0} players are in this league. Your picks count here and in the overall table.",
   "gdWa": "Invite on WhatsApp",
   "gdShare": "Share another way",
   "gdLink": "Invite link",
   "gdCode": "Or pass on the code: {0}",
   "gdDone": "Go to the league table",
   "gdCopied": "Copied",
   "gdAlso": "Invite someone yourself",
   "gLeaveTitle": "Leave \"{0}\"?",
   "gCancel": "Cancel",
   "invEyebrow": "League invite",
   "invText": "{0} players are already in. Sign in and you are added automatically.",
   "invBad": "This invite is no longer valid."
  },

  // Startseiten-Vorlage index.html: [deutscher Originaltext (NICHT ändern, muss exakt passen), Übersetzung]. TODO-ÜBERSETZEN (rechte Seite)
  tpl: [
    ['<html lang="de">', '<html lang="fr">'],
    ['<meta property="og:locale" content="de_DE">', '<meta property="og:locale" content="fr_FR">'],
    ['"inLanguage":"de-DE"', '"inLanguage":"fr-FR"'],
    ['content="Darts aktuell – News, WM-Spielplan und Tippspiel"', 'content="Darts aktuell – darts news, World Championship schedule and predictor"'],
    ['aria-label="Darts aktuell – Startseite"', 'aria-label="Darts aktuell – home"'],
    ["this.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')", "this.setAttribute('aria-label',o?'Close menu':'Open menu')"],
    ["b.setAttribute('aria-label','Menü öffnen')", "b.setAttribute('aria-label','Open menu')"],
    ['<a href="/news/">Alle News</a> · <a href="/darts-wm-spielplan/">Darts-WM Spielplan</a> · <a href="/darts-tippspiel/">Darts-Tippspiel</a> · <a href="/checkout-rechner/">Checkout-Rechner</a> · <a href="/darts-punkte-rechner/">Punkte-Rechner</a>', '<a href="/news/">All news</a> · <a href="/darts-wm-spielplan/">World Darts Championship schedule</a> · <a href="/darts-tippspiel/">Darts predictor</a> · <a href="/checkout-rechner/">Checkout chart</a> · <a href="/darts-punkte-rechner/">Darts scorer</a>'],
    ['aria-label="Menü öffnen"', 'aria-label="Open menu"'],
    ['>Turniere</a>', '>Tournaments</a>'], ['>WM-Spielplan</a>', '>Schedule</a>'], ['>Liveticker</a>', '>Live scores</a>'], ['>Tippspiel</a>', '>Predictor</a>'], ['>Punkte-Rechner</a>', '>Scorer</a>'], ['>Weltrangliste</a>', '>Order of Merit</a>'], ['>Weltmeister</a>', '>Champions</a>'],
    ['<h1>Darts-News <span>&amp; WM 2027</span></h1>', '<h1>Darts news <span>&amp; World Championship 2027</span></h1>'],
    ['Alles rund um die Darts-WM im Ally Pally und die großen PDC-Turniere.', 'Everything about the World Darts Championship at Ally Pally and the big PDC events.'],
    ['aria-label="WM kompakt"', 'aria-label="World Championship at a glance"'], ['<h2>WM kompakt</h2>', '<h2>At a glance</h2>'],
    ['<p id="countLabel">Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.</p>', '<p id="countLabel">The World Championship is on! Final on Sunday 3 January at Alexandra Palace.</p>'],
    // Live-Kopf der Startseite (während der WM sichtbar) – war auf EN/NL noch deutsch
    ['<p class="eyebrow">Darts-WM 2027 · Alexandra Palace</p><h2>Live-Ergebnisse <span>&amp; Partien</span></h2>', '<p class="eyebrow">World Darts Championship 2027 · Alexandra Palace</p><h2>Live scores <span>&amp; matches</span></h2>'],
    ['Alle Spiele des Tages mit Zwischenstand in Sätzen und Legs – aktualisiert sich alle 30 Sekunden von selbst.', 'All of today’s matches with live scores in sets and legs – updates itself every 30 seconds.'],
    ['>Zum Liveticker</a>', '>Live scores</a>'], ['>Kompletter Spielplan</a> <a class="btn-ghost"', '>Full schedule</a> <a class="btn-ghost"'],
    ['<small>Tage</small>', '<small>Days</small>'], ['<small>Std</small>', '<small>Hrs</small>'], ['<small>Sek</small>', '<small>Sec</small>'],
    ['<li><b>Teilnehmer</b><span>128 Spieler</span></li>', '<li><b>Field</b><span>128 players</span></li>'],
    ['<li><b>Eröffnung</b><span>Fr 11.12., 20:00</span></li>', '<li><b>Opening night</b><span>Fri 11 Dec, 8pm</span></li>'],
    ['<li><b>Finale</b><span>So 3.1., 21:00</span></li>', '<li><b>Final</b><span>Sun 3 Jan, 9pm</span></li>'],
    ['<li><b>Titelverteidiger</b>', '<li><b>Defending champion</b>'], ['<li><b>Preisgeld</b><span>£5 Mio.</span></li>', '<li><b>Prize money</b><span>£5m</span></li>'],
    ['href="#spielplan">Spielplan</a>', 'href="#spielplan">Schedule</a>'], ['href="/darts-tippspiel/">Jetzt tippen</a></div>', 'href="/darts-tippspiel/">Make your picks</a></div>'],
    ['>Alle News</a></p>\n</div></section>', '>All news</a></p>\n</div></section>'],
    ["class=\"navacc-t\">Anmelden</span>", "class=\"navacc-t\">Sign in</span>"], ["<p class=\"eyebrow\">Oche-Liga, das kostenlose Darts Tippspiel</p>", "<p class=\"eyebrow\">Oche League, the free darts predictor</p>"], ["Tipp die Darts-WM. <span>Schlag deine Kumpels.</span>", "Call the World Championship. <span>Beat your mates.</span>"], ["Ein Fingertipp pro Spiel, Punkte für jedes richtige Ergebnis und eine eigene Tabelle für Dartclub, Büro oder Familie.", "One tap per match, points for every right result and your own table for the darts club, the office or the family."], [">Jetzt mittippen</a>", ">Play now</a>"], [">Tipprunde gründen</a>", ">Start a league</a>"], ["aria-label=\"Anmelden\"", "aria-label=\"Sign in\""],
    ['<h2>Darts-Weltrangliste</h2>', '<h2>PDC Order of Merit</h2>'], ['>Alle 128 Spieler →</a>', '>All 128 players →</a>'],
    [' · PDC Order of Merit nach Preisgeld</p>', ' · PDC Order of Merit by prize money</p>'],
    ['<th class="r">Platz</th><th></th><th>Spieler</th><th class="r">Preisgeld</th>', '<th class="r">Rank</th><th></th><th>Player</th><th class="r">Prize money</th>'],
    ['<h2>Turnierkalender</h2>', '<h2>Tournament calendar</h2>'],
    ['Die nächsten großen PDC-Turniere und wer 2026 die Titel geholt hat.', 'The next big PDC events and who won the titles in 2026.'],
    ['<h3 class="calh">Als Nächstes</h3>', '<h3 class="calh">Coming up</h3>'], ['style="margin-top:12px">Alle Termine</button>', 'style="margin-top:12px">All dates</button>'],
    ['<span id="calSeason">Sieger</span>', '<span id="calSeason">Winners</span>'], ['color:var(--soft)">Auswahl</small>', 'color:var(--soft)">selection</small>'],
    ['<th>Turnier</th><th>Sieger</th><th>Finale</th>', '<th>Event</th><th>Winner</th><th>Final</th>'],
    ['<h2>Der Weg zur Sid Waddell Trophy</h2>', '<h2>The road to the Sid Waddell Trophy</h2>'],
    ['Sieben Runden, 36 Sessions, alle Zeiten deutsche Zeit. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Seven rounds, 36 sessions, all times CET. No play from 24 to 26 December or on New Year\'s Eve.'],
    ['<h3 class="calh">Paarungen &amp; Ergebnisse</h3>', '<h3 class="calh">Matches &amp; results</h3>'], ['aria-label="Spieltag wählen"', 'aria-label="Choose a day"'],
    ['<h2>Oche-Liga – das Darts-Tippspiel</h2>', '<h2>Oche League – the darts predictor</h2>'],
    ['Kostenlos mittippen wie bei Kicktipp, nur für Darts: jetzt die WM, danach World Series, World Masters und Premier League. Spieltag für Spieltag tippen, Tipps der anderen nach dem Anwurf sehen, Spieltagssieger werden und mit Freunden in der eigenen Tipprunde um die Tabellenspitze kämpfen.', 'Free to play, like a fantasy league but for darts: the World Championship now, then the World Series, World Masters and Premier League. Predict every match day, see everyone\'s picks after the bull-up, win the day and battle your friends for top spot in your own league.'],
    ['Demo-Modus: Deine Tipps werden nur in diesem Browser gespeichert.', 'Demo mode: your picks are only saved in this browser.'],
    ['aria-label="Tippspiel"', 'aria-label="Predictor"'],
    ['<h2>Selbst werfen</h2>', '<h2>Throw yourself</h2>'],
    ['Punkte-Rechner fürs eigene Board, für 1 bis 4 Spieler: aufs Feld klicken oder die Zahl antippen, Rest und Average laufen mit, der Finish-Weg wird vorgeschlagen.', 'Darts scorer for your own board, for 1 to 4 players: tap the board or the number, the score left and the average update as you go, and the checkout is suggested.'],
    ['aria-label="Dartboard – auf ein Feld klicken, um einen Wurf einzutragen"', 'aria-label="Dartboard – tap a segment to enter a dart"'],
    ['id="miss">Daneben (0)</button>', 'id="miss">Miss (0)</button>'], ['id="undo">Rückgängig</button>', 'id="undo">Undo</button>'], ['id="newleg">Neues Spiel</button>', 'id="newleg">New game</button>'],
    ['aria-label="Wurf per Zahl eingeben"', 'aria-label="Enter a dart by number"'], ['<b id="turn">Am Board</b>', '<b id="turn">At the oche</b>'],
    ['<label for="qv">Ganze Aufnahme eintippen</label>', '<label for="qv">Enter a whole visit</label>'], ['placeholder="z. B. 100"', 'placeholder="e.g. 100"'], ['type="submit">Eintragen</button>', 'type="submit">Enter</button>'],
    ['<label for="pcount">Spieler</label>', '<label for="pcount">Players</label>'], ['<option value="1">1 (Training)</option>', '<option value="1">1 (practice)</option>'], ['<label for="start">Modus</label>', '<label for="start">Game</label>'],
    ['Board anklicken (äußerer Ring = Double, innerer Ring = Treble) oder unter dem Board erst Double/Triple und dann die Zahl tippen. Spielstand bleibt in deinem Browser gespeichert.', 'Tap the board (outer ring = double, inner ring = treble) or below the board tap Double/Triple first and then the number. The score is saved in your browser.'],
    ['<h2>Checkout-Rechner</h2>', '<h2>Checkout calculator</h2>'],
    ['Welcher Weg führt zum Finish? Der Rechner bevorzugt so wenige Darts wie möglich, die Profi-Doppel D20, D16 und D8 und die dicken Trebles oben im Board.', 'What is the best way out? The calculator prefers as few darts as possible, the pros\' favourite doubles D20, D16 and D8 and the big trebles at the top of the board.'],
    ['<label for="coin">Restpunkte</label>', '<label for="coin">Score left</label>'], ['aria-label="Restpunkte wählen"', 'aria-label="Choose the score left"'],
    ['<h2>Die WM in Zahlen</h2>', '<h2>The World Championship in numbers</h2>'], ['<div class="big">11.12. – 3.1.</div>', '<div class="big">11 Dec – 3 Jan</div>'],
    ['Turnierzeitraum, Finale am Sonntag, 3. Januar 2027. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Tournament dates, final on Sunday 3 January 2027. No play from 24 to 26 December or on New Year\'s Eve.'],
    ['Spieler im Feld, alle starten in der 1. Runde.', 'players in the field, all starting in round one.'], ['<div class="big">£5 Mio.</div>', '<div class="big">£5m</div>'],
    ['Gesamtpreisgeld, davon £1 Mio. für den Weltmeister und £400.000 für den Finalisten.', 'total prize fund, with £1m for the champion and £400,000 for the runner-up.'],
    ['Plätze pro Session: Erstmals wird in der Great Hall gespielt statt vor rund 3.200 Fans.', 'seats per session: for the first time it is played in the Great Hall instead of in front of around 3,200 fans.'],
    ['<p style="margin:0;opacity:.85">Titelverteidiger</p>', '<p style="margin:0;opacity:.85">Defending champion</p>'],
    ['gegen Gian van Veen im Finale am 3. Januar 2026 – mit fast 106 Punkten Average und einem 170er „Big Fish“. Es war Littlers zweiter WM-Titel in Folge und der erste Millionen-Scheck der Darts-Geschichte. Schafft er den Hattrick?', 'against Gian van Veen in the final on 3 January 2026 – with an average of almost 106 and a 170 "Big Fish". It was Littler\'s second world title in a row and the first million-pound cheque in darts history. Can he make it three?'],
    ['>Die letzten Weltmeister</h2>', '>Recent world champions</h2>'], ['<th>WM</th><th>Weltmeister</th><th>Finalgegner</th><th class="r">Sätze</th>', '<th>Year</th><th>Champion</th><th>Runner-up</th><th class="r">Sets</th>'],
    ['Inoffizielle Fanseite, nicht mit der PDC verbunden.', 'Unofficial fan site, not affiliated with the PDC.'],
    ['<b>Folge uns:</b>', '<b>Follow us:</b>'], ['<b>Folge Darts Aktuell auf Instagram &amp; TikTok</b><span>Ergebnisse, Abstimmungen und den Darts-Adventskalender jeden Tag – @darts_aktuell_com</span>', '<b>Follow Darts Aktuell on Instagram &amp; TikTok</b><span>Results, polls and daily darts content – @darts_aktuell_com</span>'],
    ['<a href="/ueber-uns/">Über uns</a> · <a href="/redaktion/">Redaktion</a>', '<a href="/ueber-uns/">About us (German)</a> · <a href="/redaktion/">Editorial team (German)</a>'],
    ['<a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a> · <a href="/teilnahmebedingungen.html">Teilnahmebedingungen Tippspiel</a>', '<a href="/impressum.html">Legal notice (German)</a> · <a href="/datenschutz.html">Privacy policy (German)</a> · <a href="/teilnahmebedingungen.html">Predictor terms (German)</a>'],
    ["\n  <p style=\"margin:8px 0 0\" class=\"ft-rg\"><b>Ratgeber:</b> <a href=\"/dart-ausruestung/\">Dart-Ausrüstung</a> · <a href=\"/dartscheibe-aufhaengen/\">Dartscheibe aufhängen</a> · <a href=\"/dartscheibe-kaufen/\">Dartscheibe kaufen</a> · <a href=\"/dartpfeile-fuer-anfaenger/\">Dartpfeile für Anfänger</a> · <a href=\"/elektronische-dartscheibe/\">E‑Dartscheibe</a> · <a href=\"/dart-beleuchtung/\">Beleuchtung</a> · <a href=\"/dartmatte/\">Dartmatte</a> · <a href=\"/darts-tipps/\">Darts-Tipps</a> · <a href=\"/darts-spiele/\">Darts-Spiele</a> · <a href=\"/darts-begriffe/\">Darts-Begriffe</a></p>", ''],
    ["<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">WM-Auslosung</a> · <a href=\"/darts-wm-turnierbaum/\">WM-Turnierbaum</a> · <a href=\"/darts-wm-ergebnisse/\">WM-Ergebnisse</a> · <a href=\"/darts-wm-deutsche-spieler/\">Deutsche bei der WM</a> · <a href=\"/darts-wm-preisgeld/\">WM-Preisgeld</a> · <a href=\"/darts-tippspiel-kostenlos/\">Tippspiel kostenlos</a> · <a href=\"/darts-adventskalender/\">Adventskalender</a> · <a href=\"/darts-regeln/\">Darts Regeln</a> · <a href=\"/newsletter/\">Newsletter</a></p>", "<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">World Championship draw</a> · <a href=\"/darts-wm-turnierbaum/\">Bracket</a> · <a href=\"/darts-wm-preisgeld/\">Prize money</a> · <a href=\"/darts-regeln/\">Darts rules</a> · <a href=\"/liveticker/\">Live scores</a> · <a href=\"/pdc-weltrangliste/\">PDC Order of Merit</a> · <a href=\"/newsletter/\">Newsletter</a></p>"],
    ["<b>📬 Darts-Newsletter</b><span>Einmal pro Woche die wichtigsten Darts-News, die nächsten Turniere und der Stand im Tippspiel – kostenlos, jederzeit abbestellbar.</span>", "<b>📬 Darts newsletter</b><span>The week in darts once a week: the big stories, the next tournaments and the predictor table – free, unsubscribe any time.</span>"],
    ["<label class=\"nl-l\" for=\"nlF\">E-Mail-Adresse</label>", "<label class=\"nl-l\" for=\"nlF\">Email address</label>"],
    ["placeholder=\"deine@email.de\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">Anmelden</button>", "placeholder=\"your@email.com\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">Sign up</button>"],
    ["Du bekommst zuerst eine Mail zum Bestätigen. Infos in der <a href=\"/datenschutz.html#newsletter\">Datenschutzerklärung</a>.", "We'll send you an email to confirm first. Details in our <a href=\"/datenschutz.html#newsletter\">privacy policy (German)</a>."],
    ['<b>Quellen zur WM 2027:</b>', '<b>Sources for the 2027 Worlds:</b>'], ['>Alexandra Palace – Termine</a>', '>Alexandra Palace – dates</a>'], ['>darts-wm.org – Spielplan nach Sessions</a>', '>darts-wm.org – schedule by session</a>'], ['>Sky Sports – Termine und Great Hall</a>', '>Sky Sports – dates and Great Hall</a>'], ['>Sky Sports – WM-Finale 2026</a>', '>Sky Sports – 2026 final</a>']
  ],

  // Texte in app.js (Punkte-Rechner, Checkout, Startseite) und news.js: [deutscher Code-Text (NICHT ändern), Übersetzung]. TODO-ÜBERSETZEN (rechte Seite)
  js: {
    'app.js': [
      ['const esc=s=>', 'const tr=s=>(window.DARTS_RT||{})[s]||s;const esc=s=>'],
      ["hSound?'Ansage aus':'Ansage an'", "hSound?'Announcer off':'Announcer on'"],
      ['Die WM 2027 ist vorbei – danke fürs Mitfiebern!', 'The 2027 World Championship is over – thanks for following along!'],
      ['Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.', 'The World Championship is on! Final on Sunday 3 January at Alexandra Palace.'],
      ["{c:'',n:'1. Runde',bo:'Best of 5',sp:'11.–19. Dez · 64 Spiele',d:[['Fr 11.12.','20:00','2026-12-11'],['Sa 12.12.',two,'2026-12-12'],['So 13.12.',two,'2026-12-13'],['Mo 14.12.','20:00','2026-12-14'],['Di 15.12.',two,'2026-12-15'],['Mi 16.12.',two,'2026-12-16'],['Do 17.12.',two,'2026-12-17'],['Fr 18.12.',two,'2026-12-18'],['Sa 19.12.',two,'2026-12-19']]}", "{c:'',n:'Round 1',bo:'Best of 5',sp:'11–19 Dec · 64 matches',d:[['Fri 11 Dec','20:00','2026-12-11'],['Sat 12 Dec',two,'2026-12-12'],['Sun 13 Dec',two,'2026-12-13'],['Mon 14 Dec','20:00','2026-12-14'],['Tue 15 Dec',two,'2026-12-15'],['Wed 16 Dec',two,'2026-12-16'],['Thu 17 Dec',two,'2026-12-17'],['Fri 18 Dec',two,'2026-12-18'],['Sat 19 Dec',two,'2026-12-19']]}"],
      ["{c:'',n:'2. Runde',bo:'Best of 5',sp:'20.–23. Dez · 32 Spiele',d:[['So 20.12.',two,'2026-12-20'],['Mo 21.12.',two,'2026-12-21'],['Di 22.12.',two,'2026-12-22'],['Mi 23.12.',two,'2026-12-23']]}", "{c:'',n:'Round 2',bo:'Best of 5',sp:'20–23 Dec · 32 matches',d:[['Sun 20 Dec',two,'2026-12-20'],['Mon 21 Dec',two,'2026-12-21'],['Tue 22 Dec',two,'2026-12-22'],['Wed 23 Dec',two,'2026-12-23']]}"],
      ["{c:'g',n:'3. Runde',bo:'Best of 7',sp:'27.–29. Dez · 16 Spiele',d:[['So 27.12.',two,'2026-12-27'],['Mo 28.12.',two,'2026-12-28'],['Di 29.12.',two,'2026-12-29']]}", "{c:'g',n:'Round 3',bo:'Best of 7',sp:'27–29 Dec · 16 matches',d:[['Sun 27 Dec',two,'2026-12-27'],['Mon 28 Dec',two,'2026-12-28'],['Tue 29 Dec',two,'2026-12-29']]}"],
      ["{c:'g',n:'Achtelfinale',bo:'Best of 7',sp:'29.–30. Dez · 8 Spiele',d:[['Di 29.12.','20:00','2026-12-29'],['Mi 30.12.',two,'2026-12-30']]}", "{c:'g',n:'Last 16',bo:'Best of 7',sp:'29–30 Dec · 8 matches',d:[['Tue 29 Dec','20:00','2026-12-29'],['Wed 30 Dec',two,'2026-12-30']]}"],
      ["{c:'r',n:'Viertel- & Halbfinale',bo:'Bo9 / Bo11',sp:'1.–2. Januar',d:[['Fr 01.01. VF',two,'2027-01-01'],['Sa 02.01. HF','20:30','2027-01-02']]}", "{c:'r',n:'Quarter- & semi-finals',bo:'Bo9 / Bo11',sp:'1–2 January',d:[['Fri 1 Jan QF',two,'2027-01-01'],['Sat 2 Jan SF','20:30','2027-01-02']]}"],
      ["{c:'f',n:'Finale',bo:'Best of 13',sp:'Sonntag, 3. Januar',d:[['So 03.01.','21:00','2027-01-03']]}", "{c:'f',n:'Final',bo:'Best of 13',sp:'Sunday 3 January',d:[['Sun 3 Jan','21:00','2027-01-03']]}"],
      ["toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})", "toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'})"],
      ["'<span>Kein Finish</span>'", "'<span>No checkout</span>'"],
      ["`${r.length} ${r.length===1?'Dart':'Darts'} bis zum Leg-Gewinn.`", "`${r.length} ${r.length===1?'dart':'darts'} to win the leg.`"],
      ['Diese Zahl lässt sich mit drei Darts nicht auf einem Doppel beenden – klassische „Bogey-Number“. Stell dir lieber ein gutes Finish für die nächste Aufnahme.', 'This score cannot be finished on a double with three darts – a classic bogey number. Better set up a good finish for your next visit.'],
      ["(t==='D'?'Double ':'Treble ')", "(t==='D'?'Double ':'Treble ')"],
      ['`Spieler ${i+1}`', '`Player ${i+1}`'],
      ['aria-label="Profil"', 'aria-label="Profile"'],
      ['bleibt auf ${S.rest[p]}.`', 'stays on ${S.rest[p]}.`'],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${sum} aus.`;', 'S.msg=`Game shot! ${S.names[p]} checks out ${sum}.`;'],
      ["S.msg='Diese Aufnahme ist mit drei Darts nicht möglich.'", "S.msg='That score is not possible with three darts.'"],
      ["S.msg='Erst die angefangene Aufnahme beenden oder rückgängig machen.'", "S.msg='Finish or undo the current visit first.'"],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${v} aus.`;legWon()', 'S.msg=`Game shot! ${S.names[p]} checks out ${v}.`;legWon()'],
      ['$(\'turn\').textContent=`Am Board: ${S.names[S.cur]}`;', '$(\'turn\').textContent=`At the oche: ${S.names[S.cur]}`;'],
      ["'Dart '+(i+1)", "'Dart '+(i+1)"],
      ['`Aufnahme: ${live}`', '`Visit: ${live}`'],
      ['`Finish-Weg: ${', '`Checkout: ${'],
      ["'Kein Finish mit den restlichen Darts – gut stellen.'", "'No checkout with the darts left – set up a finish.'"],
      ["S.msg='Letzte Eingabe zurückgenommen.'", "S.msg='Last entry undone.'"],
      ["S.msg='Neues Spiel – Game on!'", "S.msg='New game – game on!'"],
      ["'Training: allein gegen die Uhr.':`Neues Spiel mit ${n} Spielern.`", "'Practice: you against the board.':`New game with ${n} players.`"],
      ['||`Spieler ${+p+1}`', '||`Player ${+p+1}`'],
      ['aria-label="Name Spieler ${p+1}"', 'aria-label="Name of player ${p+1}"'],
      ['title="Gewonnene Legs"', 'title="Legs won"'],
      ['<span>Average<b>${avg}</b></span><span>180er<b>', '<span>Average<b>${avg}</b></span><span>180s<b>'],
      ['<span>Top-Finish<b>', '<span>Best checkout<b>'],
      ['data-act="undo">Zurück</button><button type="button" class="padact" data-act="new">Neues Spiel</button>', 'data-act="undo">Undo</button><button type="button" class="padact" data-act="new">New game</button>']
    ],
    'news.js': [
      ["const TZ = 'Europe/Berlin';", "const TZ = 'Europe/Paris';"],
      [": '/spieler/';", ": '/fr/joueurs/';"],
      ['const esc = s =>', "const tr = s => String(s ?? '').split(' · ').map(x => (window.DARTS_RT || {})[x] || x).join(' · ');\n  const esc = s =>"],
      ['const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d}.${+m}.`; };', 'const MON = [\'Jan\',\'Feb\',\'Mar\',\'Apr\',\'May\',\'Jun\',\'Jul\',\'Aug\',\'Sep\',\'Oct\',\'Nov\',\'Dec\'];\n  const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d} ${MON[m - 1]}`; };'],
      ['`${+a.slice(8)}.–${fmtDay(b)}`', '`${+a.slice(8)}–${fmtDay(b)}`'],
      ['`<a href="/news/${n.slug || slugify(n.title) || \'news\'}/">', '`<a href="/fr/actualites/${n.slug || slugify(n.title) || \'news\'}/">'],
      ['`<span class="src">Quelle: <a', '`<span class="src">Source: <a'],
      ["toLocaleString('de-DE');\n", "toLocaleString('fr-FR');\n"],
      ["'<h2>News werden geladen …</h2>'", "'<h2>Loading news …</h2>'"],
      ["'<span class=\"badge live\">Läuft</span>'", "'<span class=\"badge live\">Live</span>'"], ["'<span class=\"badge new\">Neu</span>'", "'<span class=\"badge new\">New</span>'"],
      ['<span class="nm">${esc(e.name)}</span><br><span class="ort">${esc(e.location)}</span>', '<span class="nm">${esc(tr(e.name))}</span><br><span class="ort">${esc(tr(e.location))}</span>'],
      ["'<li><span class=\"nm\">Neue Termine folgen.</span></li>'", "'<li><span class=\"nm\">More dates to follow.</span></li>'"],
      ["showAll ? 'Weniger anzeigen' : `Alle ${upcoming.length} Termine`", "showAll ? 'Show fewer' : `All ${upcoming.length} dates`"],
      ["season ? `Sieger ${season}` : 'Sieger'", "season ? `Winners ${season}` : 'Winners'"],
      ['<td>${esc(w.tournament)}</td>', '<td>${esc(tr(w.tournament))}</td>'],
      // Finale-Spalte kommt deutsch aus `winners` (z. B. „7:1 gegen Gian van Veen“)
      ["<td>${esc(w.final || '')}</td>", "<td>${esc(String(w.final || '').replace(/Finale gegen/g, 'Final v').replace(/gegen die Niederlande/g, 'v the Netherlands').replace(/\\bgegen\\b/g, 'v'))}</td>"],
      ["toLocaleDateString('de-DE', { weekday: 'short' })", "toLocaleDateString('fr-FR', { weekday: 'short' })"],
      ["toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ })", "toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TZ })"],
      ['`<li class="sess">${time} Uhr · ${esc(m.round)} · Best of ${m.best_of}</li>`', '`<li class="sess">${time} · ${esc(tr(m.round))} · best of ${m.best_of}</li>`'],
      ["sb.from('news').select('*')", "sb.from('news_intl').select('*').eq('lang', 'fr')"],
      ["return { news: n.items || [], events:", "return { news: [], events:"],
      ["toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })", "toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })"],
      ["'<h2>News konnten gerade nicht geladen werden.</h2><p>Bitte später noch einmal versuchen.</p>'", "'<h2>News could not be loaded right now.</h2><p>Please try again later.</p>'"],
      ["'Aktualisiert: ' + new Date(d.updated).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ }) + ' Uhr'", "'Updated: ' + new Date(d.updated).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TZ })"]
    ]
  },

  // Texte, die der Build erzeugt (Kopfzeilen, Seiten-Titel/Descriptions/FAQ der Hauptseiten). TODO-ÜBERSETZEN
  t: {
    home: 'Home', allNews: 'All news', share: 'Share:', shareAria: 'Share this page', shareLink: 'Share link', copied: 'Link copied ✓', crumbs: 'Breadcrumb',
    source: 'Source:', moreAt: 'More at the source:', published: 'Published on', moreNews: 'More darts news', toSchedule: 'Schedule', toPredictor: 'Predictor',
    promoB: 'A league for your darts club, your mates or your family', promoS: 'Free, set up in a minute – your own table, everyone\'s picks after the bull-up.', promoBtn: 'Create a league',
    noCheckout: 'no checkout', matchesH: 'All matches and results', time: 'Time (CET)', round: 'Round', p1: 'Player 1', result: 'Result', p2: 'Player 2',
    rank: 'Rank', player: 'Player', prize: 'Prize money', asOf: 'As of', germany: 'Germany', lang: 'Language',
    oomNoteTail: 'The list is updated automatically after every event.',
    nf: ['Missed the <span>board</span>', 'This page does not exist (any more). <a href="/fr/">Home</a> · <a href="/fr/actualites/">All news</a>', 'Page not found | Darts aktuell'],
    pages: {
      home: { title: 'Darts aktuell: darts news, results & World Championship 2027', desc: 'World Darts Championship 2027 at Ally Pally: schedule in CET, results, live scores, a free predictor with private leagues and daily darts news.' },
      news: { title: 'Darts news: World Championship 2027, Premier League & PDC', desc: 'Latest darts news: World Darts Championship 2027, the draw, results, Premier League and all big PDC events – updated daily.', h1: 'Darts <span>news</span>', intro: 'All the stories around the 2027 World Darts Championship and the big PDC events, newest first.' },
      schedule: { title: 'World Darts Championship 2027 schedule & Ally Pally order of play', desc: 'World Darts Championship 2027 schedule: the Ally Pally order of play for every session in CET, live on La chaîne L’Équipe, with match-ups and results.', h1: 'World Darts Championship 2027 <span>schedule</span>', intro: 'Every round, session and start time (CET) of the World Championship at Alexandra Palace – with match-ups and results as soon as they are known.', share: 'World Darts Championship 2027: full schedule in CET with results 🎯', crumb: 'Schedule' },
      predictor: { title: 'Darts Predictor 2027: free World Darts Championship game', descLive: n => `Free darts predictor for the 2027 World Darts Championship, ${n} players so far: predict every match and start a private league for your pub, club or office.`, desc: 'Free darts predictor for the 2027 World Darts Championship: predict every match, start a private league for your pub, club or office. No stakes.', h1: 'World Darts Championship predictor: the <span>Oche League</span>', intro: 'Free and with no stakes: predict the 2027 World Championship, then the World Series, World Masters and Premier League. Answer bonus questions, start a league for your pub, club or office and climb the table. Sign in with an email link or Google – no password.', share: 'Predict the darts with me in the Oche League – World Championship 2027 and more, free with private leagues 🎯', crumb: 'Predictor', cta: ['Join the Oche League – free', 'Takes 30 seconds · email link or Google · no password, no stakes'],
        guide: `<h2>How the Oche League predictor works</h2>
<p>Pick the score of every match at Alexandra Palace – from the opening night on Friday 11 December to the final on Sunday 3 January. Picks lock at the bull-up of each match, so you can play round by round and react to who is in form. Everything is free: no stakes, no prizes, no adverts for bookmakers.</p>
<h3>Scoring</h3>
<ul><li><b>4 points</b> – exact score in sets or legs (you pick 3-1, it finishes 3-1)</li>
<li><b>3 points</b> – right winner, difference only one out (you pick 3-1, it finishes 3-2 or 3-0)</li>
<li><b>2 points</b> – right winner</li>
<li><b>0 points</b> – wrong winner</li>
<li><b>Bonus questions</b> – world champion, runner-up, how far Luke Littler goes and how many nine-darters we see; they lock when the tournament starts on 11 December at 8pm CET</li>
<li><b>Tie-break</b> – more exact scores ranks higher. Whoever scores most on a single day is that day's winner.</li></ul>
<h3>After the World Championship</h3>
<p>The Oche League carries on all year: the Bahrain and Dubai Darts Masters in January, the World Masters from 27 January and the Premier League from 4 February. Every tournament has its own table, and the overall table adds up your points from all of them. Your private leagues stay together for every tournament.</p>
<h3>Start a private league for your pub, club or office</h3>
<p>Open the <b>Leagues</b> tab, give your league a name and share the invite link on WhatsApp, in your team chat or on the darts club noticeboard. Everyone gets their own table and can see the other players' picks once a match has started. It works like an office sweepstake – just with every match counting and no money changing hands.</p>
<h3>Key dates</h3>
<ul><li><b>11 Dec 2026</b> – opening night and bonus question deadline</li>
<li><b>11–19 Dec</b> – first round (best of 5 sets, 64 matches)</li>
<li><b>20–23 Dec</b> – second round · break from 24 to 26 December</li>
<li><b>27–29 Dec</b> – third round · <b>29–30 Dec</b> – last 16</li>
<li><b>1 Jan 2027</b> – quarter-finals · <b>2 Jan</b> – semi-finals · <b>3 Jan</b> – final</li></ul>
<p>Every session with CET start times is on the <a href="/fr/programme-championnat-du-monde-flechettes/">World Darts Championship schedule</a>, and scores update during play on the <a href="/fr/resultats-en-direct/">live scores</a> page.</p>`,
        faq: [['Is the darts predictor free?', 'Yes. The World Darts Championship predictor on Darts aktuell is completely free. There are no stakes and no prizes, and you sign in with an email link or Google – no password needed.'],
          ['How do I make a private darts predictor league?', 'Sign in, open the Leagues tab, choose a name and share the invite link. Friends who open the link join your league straight away and get their own table.'],
          ['When do predictions lock?', 'Each match locks at its bull-up. The bonus questions lock when the World Championship starts on 11 December 2026 at 8pm CET.'],
          ['How many points do I get for a correct prediction?', 'An exact set score is worth 4 points, the right winner with the set difference one out is worth 3 points and the right winner alone is worth 2 points.'],
          ['When is the 2027 World Darts Championship?', 'The PDC World Darts Championship runs from 11 December 2026 to 3 January 2027 at Alexandra Palace in London.'],
          ['Can I keep playing after the World Championship?', 'Yes. The Oche League continues with the World Series events, the World Masters and the Premier League. Each tournament has its own table plus an overall table, and your private leagues carry on.']] },
      scorer: { title: 'Darts scorer online: free 501 & 301 score counter', desc: 'Free online darts scorer: count 501, 301 or 701 for 1 to 4 players, tap the board or the numbers, with averages and checkout suggestions. No sign-up.', h1: 'Darts scorer <span>online</span>', intro: 'Keep score in your browser: choose the game, tap the board or the numbers – the score left, the average and the right checkout appear automatically.', share: 'Free darts scorer for your phone: 501/301 with checkout help 🎯', crumb: 'Darts scorer', app: 'Darts scorer' },
      checkout: { title: 'Darts checkout chart & calculator 170 to 2 | Darts aktuell', desc: 'Darts checkout chart: the best way to a double for every score from 170 to 2, with bogey numbers and pro finishes like 170, 167 and 121.', h1: 'Darts <span>checkout chart</span>', intro: 'Enter your score left and see the best way to a double. Below is the full checkout chart from 170 to 2.', share: 'Darts checkout chart: the best finish for every score from 170 to 2 🎯', crumb: 'Checkout chart', tableH: 'Checkout chart 170 to 2', tableP: 'Recommended routes with three darts. Doubles the pros prefer (D20, D16, D18) come first, and routes that still leave a finish after a miss. Bogey numbers without a checkout:', thRest: 'Score', thWay: 'Route', thDarts: 'Darts',
        faq: [['What is the highest checkout in darts?', 'The highest checkout is 170: treble 20, treble 20 and bull (T20 T20 Bull).'], ['Which scores cannot be finished with three darts?', 'Below 170 these scores cannot be checked out with three darts (bogey numbers): '], ['How do you check out 121?', 'A proven route for 121 is ']] },
      oom: { title: 'PDC Order of Merit: darts world rankings & prize money', desc: 'The current PDC Order of Merit: all top 128 players with their prize money from the last two years, risers and fallers.', h1: 'PDC Order of Merit <span>live</span>', intro: 'The official darts world rankings, based on prize money won over the last two years.', share: 'The current PDC Order of Merit with all prize money 🎯', crumb: 'Order of Merit', howH: 'How the Order of Merit works',
        how: ['The PDC does not use points but prize money: everything a player has won in ranking events over the last two years counts – every pound is a point. After two years the money drops off again, so every player has to defend last year\'s results. The World Championship pays by far the most and can shake up the rankings.', 'For the <a href="/fr/programme-championnat-du-monde-flechettes/">World Championship</a> the top 32 on the Order of Merit are seeded, joined by the best players from the Pro Tour rankings and international qualifiers. Anyone outside the top 64 at the end of the year loses their Tour Card.'],
        faq: [['Who is the number one in the darts world rankings?', ' leads the PDC Order of Merit with '], ['How is the PDC Order of Merit calculated?', 'The PDC Order of Merit counts the prize money from all ranking events over the last two years. Every pound counts, and after two years the money drops off again. The top 32 are seeded at the World Championship.']] }
    }
  },

  // Weitere Texte aus scripts/build.mjs (Spielplan, Tippspiel-Tabelle, Tippabgabe, Abmeldung, 404 …). TODO-ÜBERSETZEN
  build: {
    // WhatsApp-Einladung zum Tippspiel: [Knopftext, Nachrichtentext, Ziel]
    waInv: ['Invite friends on WhatsApp', 'Play the free World Darts Championship predictor with me 🎯', '/fr/pronostics-flechettes/'],
    // Spielkarten (Spielplan, Tippspiel): Status-Texte, Zusatz hinter der Uhrzeit ('' oder z. B. ' h'), Datumsformat
    mc: { done: 'Finished', live: 'Live', uhr: '', day: { weekday: 'short', day: 'numeric', month: 'short' } },
    // Spielplan: Tagesleiste
    today: 'Today', matchDays: 'Match days', dayNavMonth: 'short',
    // Spielplan: Tippspiel-Kasten oben [Überschrift, Text, Knopf]
    schedCta: ['🎯 Join the predictor – the World Championship is on!', 'Free, no subscription: predict the matches on the schedule and climb the live leaderboard. New matches every day until the final on 3 January.', 'Join now'],
    // Tippspiel-Seite: Hinweiszeile ganz oben [am Eröffnungstag, während der WM] (nach der WM ausgeblendet)
    joinNow: ['Join now – first match tonight', 'Join now – World Championship matches every day until 3 January'],
    // Seite Gesamttabelle Tippspiel
    tb: { t: 'Darts Predictor Leaderboard: Oche League table | Darts aktuell', d: 'The full darts predictor leaderboard: every player from every league with points, exact scores and bonus points – live during the Darts World Championship 2027.', h: 'Predictor <span>Leaderboard</span>', i: 'Every player of the Oche League from all leagues in one ranking – with points, exact scores and bonus points. The table updates itself after every result.', n: 'Leaderboard', p: 'Predictor', load: 'Loading leaderboard …', help: 'Points: exact score, correct winner and bonus questions – the rules are in the <a href="/fr/pronostics-flechettes/#konto">predictor under “Profile”</a>. Your private leagues with friends are in the predictor under “Table”.', go: 'Play now', sp: 'WC schedule', share: 'Darts predictor: the full leaderboard 🎯' },
    // Seite Tippabgabe: [Unteradresse (fertig), H1, Titel, Description]
    ta: ['pronostiquer/', 'Submit <span>picks</span>', 'Submit picks – Darts Predictor World Championship 2027 | Darts aktuell', 'Straight to your picks: sign in, predict the World Darts Championship and save them with one button.'],
    // Spielerseite ohne Spiel im Spielplan
    firstRound: { r1: 'First round', tbc: 'date to be confirmed', preview: 'Match preview', bracket: 'Bracket' },
    // Abmeldung Tipp-Erinnerung: [Adresse (fertig), Titel, H1, Laden, Erfolg, Fehler, Knopf, Knopf-Ziel]
    un: ['/fr/desinscription/', 'Unsubscribe from reminders', 'Stop <span>reminders</span>', 'One moment …', 'Done: you will not get any more reminders. You can switch them back on in the predictor at any time.', 'This link is invalid or was already used. You can switch reminders off in the predictor below your player name.', 'Go to the predictor', '/fr/pronostics-flechettes/'],
    // 404-Seite (wird per Skript auf /fr/… umgeschaltet)
    nf404: { h: 'Missed <span>the board</span>', p: 'This page does not exist (any more). Maybe you are looking for one of these:', a: [['/fr/','Home'],['/fr/resultats-en-direct/','Live scores'],['/fr/programme-championnat-du-monde-flechettes/','World Championship schedule'],['/fr/pronostics-flechettes/','Predictor'],['/fr/resultats-championnat-du-monde-flechettes/','Results'],['/fr/classement-pdc/','Order of Merit'],['/fr/actualites/','News']]}, nf404Title: 'Page not found',
    // Hell/Dunkel-Knopf
    theme: 'Switch light/dark mode',
    // Kürzel für Deutschland in der Weltrangliste, Rubrik „Hintergrund“ der News (wie in news_intl.tag)
    gerShort: 'GER', bgTag: 'Background',
    // Interne Links unter Spielplan/News (deutsche Adressen, werden automatisch umgeschrieben; 'res' = nur wenn es Ergebnisse gibt)
    wkLinks: { h: 'More on the World Darts Championship 2027', items: [['Schedule', '/darts-wm-spielplan/'], ['Results', '/darts-wm-ergebnisse/', 'res'], ['Bracket', '/darts-wm-turnierbaum/'], ['Predictor', '/darts-tippspiel/'], ['Darts news', '/news/'], ['Prize money', '/darts-wm-preisgeld/']] }
  },

  // Finish-Seiten 170–2 (co…), Spielerseiten (pl…), Liveticker (lt…). Hilfsfunktionen: lbl(r) Weg als Text, chips(r) Weg als HTML, co.suggest(), tm(k) Preisgeld. TODO-ÜBERSETZEN
  xt: ({ lbl, chips, co, tm }) => ({ coTitle: (v, r) => r ? `${v} checkout in darts: ${lbl(r)} – best way out | Darts aktuell` : `${v} in darts: no checkout possible | Darts aktuell`,
    coDesc: (v, r) => r ? `How to check out ${v} in darts: ${lbl(r)} (${r.length} ${r.length === 1 ? 'dart' : 'darts'}). With alternatives and a plan B if the first dart misses.` : `${v} cannot be finished on a double with three darts. Here is how to set up a finish instead.`,
    coH1: v => `${v} <span>checkout</span>`, coLead: (v, r) => r ? `The best way to check out <b>${v}</b>: ${chips(r)} – ${r.length} ${r.length === 1 ? 'dart' : 'darts'} to win the leg.` : `<b>${v}</b> is a bogey number: it cannot be finished on a double with three darts.`,
    crumb: 'Checkout chart', best: 'Recommended route', why: 'The route uses as few darts as possible, the doubles the pros prefer, and where possible still leaves a finish after a miss.',
    alts: 'Alternatives', planB: 'If the first dart misses', planBtxt: (f, n, left, r2) => `If ${f} only finds the single ${n}, you are left on <b>${left}</b>. ${r2 ? `Then go ${chips(r2)}.` : 'That is no longer a two-dart finish – use your second dart to leave a good double.'}`,
    setup: 'How to set up a finish', setupTxt: (s) => `Throw ${chips(s.d)} and leave yourself <b>${s.left}</b> – next visit you check it out with ${chips(co.suggest(s.left, 3))}.`,
    near: 'Other scores', calc: 'Checkout calculator', faqQ: v => `How do you check out ${v} in darts?`, faqA: (v, r) => r ? `The best way to check out ${v} is ${lbl(r)}.` : `${v} cannot be checked out with three darts (bogey number).`,
    plTitle: n => (n.length <= 15 ? `${n}: ranking, results & World Darts Championship 2027` : `${n}: ranking & World Darts Championship 2027`), plDesc: (n, r) => r ? `${n} is number ${r.rank} on the PDC Order of Merit (${tm(r.prize_k)}). World Darts Championship 2027 matches, CET start times and results.` : `${n} at the 2027 World Darts Championship: opponents, start times and results.`,
    plLead: (n, r) => r ? `${n} is <b>number ${r.rank}</b> on the PDC Order of Merit with ${tm(r.prize_k)} in prize money from the last two years.` : `${n} is in the field for the 2027 World Darts Championship.`, plCrumb: 'Players', mv: m => m > 0 ? ` Up ${m} ${m === 1 ? 'place' : 'places'} since the last update.` : m < 0 ? ` Down ${-m} ${-m === 1 ? 'place' : 'places'} since the last update.` : '',
    wm: 'At the 2027 World Darts Championship', wmNone: 'Not in the field for the 2027 World Darts Championship.', next: 'Next match', out: r => `Knocked out in ${r.toLowerCase()}.`, th: ['Date', 'Time (CET)', 'Round', 'Opponent', 'Result'], vs: 'vs', story: 'More on', neigh: 'Next to him in the rankings', toOom: 'Full Order of Merit', toTipp: 'Predict his matches', pro: 'Professional darts player',
    ltTitle: 'World Darts Championship live scores 2027 | Darts aktuell', ltDesc: 'World Darts Championship 2027 live: every match of the day with live set and leg scores, results and CET start times – updates automatically.', ltH1: 'World Championship <span>live scores</span>', ltIntro: 'Every match of the day with the live score in sets and legs. The page reloads every 30 seconds – just leave it open.', ltCrumb: 'Live scores', ltShare: 'World Darts Championship live scores 🎯' }),

  // Startseite: Woche, Tipprunden-Schritte, Werkzeug-Kacheln, Tippspiel-Karte. wm = Kurzname der WM, rounds = Runde anzeigen. TODO-ÜBERSETZEN
  hl: { loc: 'fr-FR', tz: 'Europe/Paris', tipp: '/fr/pronostics-flechettes/', sched: '/fr/programme-championnat-du-monde-flechettes/', wm: 'Worlds', rounds: false,
    openT: 'Next deadline: {0}', openN: '{0} matches waiting for your prediction.', openOne: '1 match waiting for your prediction.', openGo: 'Predict now', tour: 'World Darts Championship 2027',
    weekH: 'This <span>week</span>', weekS: 'What’s on in the darts world – all times CET.', weekA: 'Full schedule', today: 'Today', free: 'No PDC event', rest: 'no play', xmas: 'Christmas break',
    stepsH: 'Private <span>leagues</span>', stepsS: 'Start a league for your club, pub team or office – your own table, free and with no stakes.',
    steps: [['Start a league', 'Pick a name, done. Takes less than a minute.'], ['Share the link', 'Send it to your club, mates or colleagues on WhatsApp.'], ['Predict head to head', 'After every match you see who’s on top.']],
    stepsC: 'Start a league', toolsH: 'Throw <span>yourself</span>', toolsS: 'Tools for your own board.',
    tools: [['/fr/compteur-flechettes/', 'Darts scorer', 'Tap the board, remaining score and average update live.'], ['/fr/calculateur-checkout/', 'Checkout chart', 'The best route to the finish, from 170 down to 2.'], ['/fr/regles-flechettes/', 'Darts rules', '501, double-out, sets and legs explained simply.']] },

  // WM-Seiten: Spielseiten je Duell, Auslosung, Turnierbaum, Preisgeld (scripts/wm-intl.mjs). TV-Sender (tv, tvV, faq) für das Land anpassen! TODO-ÜBERSETZEN
  wm: {
    tv: 'La chaîne L’Équipe', rounds: ['First round', 'Second round', 'Third round', 'Last 16', 'Quarter-finals', 'Semi-finals', 'Final'],
    sess: ['afternoon session', 'evening session'], when: (d, t, s) => `${d}, ${t} CET (${s})`,
    whenOpen: 'to follow – the PDC confirms the times with the session schedule', v: 'v', seedNo: n => `seed ${n}`,
    // Spielseite
    mTitle: (a, b) => [`${a} v ${b}: start time, TV & preview | Worlds 2027`, `${a} v ${b}: World Darts Championship 2027`, `${a} v ${b}: Worlds 2027 preview`].find(t => t.length <= 62) || `${a} v ${b}: Worlds 2027`,
    mDesc: (a, b) => `${a} v ${b}, 2027 World Darts Championship first round: CET start time, La chaîne L’Équipe TV, ranking comparison and the road to round two.`,
    mIntro: when => `World Darts Championship 2027, first round. ${when || 'Start time to follow'}. TV: La chaîne L’Équipe.`,
    mIntroDone: (w, l, s, when) => `World Darts Championship 2027, first round result: ${w} beat ${l} ${s}. Played on ${when}.`,
    mShare: (a, b) => `${a} v ${b} – World Darts Championship 2027`,
    facts: { round: 'Round', roundV: n => `First round, match ${n} of 64`, mode: 'Format', modeV: 'Best of 5 sets', date: 'Date and time', tv: 'TV', tvV: 'La chaîne L’Équipe', venue: 'Venue', venueV: 'Alexandra Palace, London', prize: 'Prize money', prizeV: (l, w) => `${l} for the loser, at least ${w} for the winner` },
    hPrev: 'Preview', hCmp: 'Head to head on paper', hPath: 'What comes next', hFaq: 'Frequently asked questions',
    favSeed: (f, seed, rk) => `As the number ${seed} seed, <b>${f}</b> (world number ${rk}) goes into this match as the favourite.`,
    favRank: (f, rk) => `On the PDC Order of Merit, <b>${f}</b> (world number ${rk}) is the favourite.`,
    undRank: (u, rk) => `${u} is ranked ${rk}`,
    gapBig: ', a big gap on paper. But over best of five sets, two or three strong sets are enough for an upset.', gapMid: '. The favourite is clear, but this is no formality.', gapSmall: '. On paper this is a fairly even match.',
    undQual: u => `${u} came through the international qualifiers or the Pro Tour rankings and is outside the top 128 of the PDC Order of Merit. Matches like this have produced upsets at Ally Pally before.`,
    noFav: 'Neither player is in the top 128 of the PDC Order of Merit. This is an open match between two qualifiers.',
    cmp: { seed: 'Seed', oom: 'PDC Order of Merit', oomV: r => `No. ${r}`, oomNone: 'outside the top 128', prize: 'Prize money (2 years)' },
    path: (nbLink) => `The winner plays the winner of ${nbLink} in the <b>second round</b>.`,
    path3: (pl, seed) => ` In the <b>third round</b>, ${pl} (seed ${seed}) is the likely opponent.`,
    pathEnd: url => ` The full route is on the <a href="${url}">bracket</a>.`,
    faq: (a, b, when, fav, rk, nb) => [
      [`When does ${a} play ${b}?`, when ? `The match is scheduled for ${when} at Alexandra Palace.` : 'The draw has been made. The PDC confirms the exact time with the session schedule, and we add it here as soon as it is known.'],
      [`What channel is ${a} v ${b} on?`, 'La chaîne L’Équipe shows the 2027 World Darts Championship.'],
      [`Who is the favourite in ${a} v ${b}?`, fav ? `${fav} is the favourite on the PDC Order of Merit (world number ${rk}).` : 'Neither player is in the top 128 of the Order of Merit, so the match is seen as open.'],
      [`Who does the winner of ${a} v ${b} play next?`, `The winner of ${nb.p1} v ${nb.p2} in the second round.`]],
    navPrev: n => `← Match ${n}`, navAll: 'All 64 matches', navNext: n => `Match ${n} →`,
    // Auslosung
    draw: { url: '/fr/tirage-championnat-du-monde-flechettes/', crumb: 'World Championship draw',
      title: 'World Darts Championship 2027 draw: all 64 first-round matches | Darts aktuell',
      desc: 'The full 2027 World Darts Championship draw: all 64 first-round matches, the seeds and who Luke Littler, Luke Humphries and Michael van Gerwen face.',
      h1: 'World Darts Championship 2027 <span>draw</span>', intro: 'All 64 first-round matches at Alexandra Palace, with the seeds and a preview page for every match.',
      share: 'World Darts Championship 2027: the full draw', h2: 'The draw: all 64 first-round matches',
      lead: (date, sched) => `Drawn on ${date}. Seeds are shown with their seeding in brackets. Start times in CET are on the <a href="${sched}">World Championship schedule</a>. TV: La chaîne L’Équipe.`,
      topH: 'Who the top eight seeds play', sec: (q, b) => `Quarter ${q}, section ${b}`, preview: 'Preview',
      note: 'In the bracket, the winners of matches 1 and 2, 3 and 4 and so on meet in the second round.',
      stars: ['Luke Littler', 'Luke Humphries', 'Michael van Gerwen'],
      faqStar: (n, opp, champ) => [`Who does ${n} play in the first round of the 2027 World Darts Championship?`, `${champ ? 'Defending champion ' : ''}${n} plays ${opp} in the first round.`],
      faqWhen: date => ['When was the World Darts Championship draw made?', `The draw was made on ${date}. The tournament runs from 11 December 2026 to 3 January 2027 at Alexandra Palace in London.`],
      faqField: ['How many players are in the World Darts Championship?', '128 players. All of them start in the first round, and the 32 seeds cannot meet each other before the third round.'],
      toSched: 'World Championship schedule', toBracket: 'Bracket', toPrize: 'Prize money' },
    // Turnierbaum
    bracket: { url: '/fr/tableau-championnat-du-monde-flechettes/', crumb: 'World Championship bracket',
      title: 'World Darts Championship 2027 bracket: every round to the final | Darts aktuell',
      desc: 'The full bracket for the 2027 World Darts Championship: all 128 players, who can meet whom in each round, with winners filled in as matches are played.',
      h1: 'World Darts Championship 2027 <span>bracket</span>', intro: 'All 128 players from the first round to the final on 3 January. Winners move on automatically once a match has been played.',
      share: 'World Darts Championship 2027: the bracket', qH: 'The four quarters', q: n => `Quarter ${n}`,
      note: 'Swipe or scroll to see every round. Tap a first-round match to open its page with start time, TV and preview.',
      best: n => `Best of ${n} sets`, winner: n => `Winner match ${n}`, open: 'to be decided' },
    // Preisgeld
    prize: { url: '/fr/dotation-championnat-du-monde-flechettes/', crumb: 'World Championship prize money',
      title: 'World Darts Championship 2027 prize money: £1m for the winner',
      desc: 'World Darts Championship 2027 prize money round by round: £1 million for the champion, £5 million in total and £15,000 for a first-round exit.',
      h1: 'World Darts Championship 2027 <span>prize money</span>', intro: '£1 million for the world champion and £5 million in total. This is what each round pays at Ally Pally.',
      share: 'World Darts Championship 2027: the prize money', th: ['Stage', 'Players', 'Prize money per player'], euro: false,
      rows: ['Winner', 'Runner-up', 'Semi-finalists', 'Quarter-finalists', 'Last 16', 'Third round', 'Second round', 'First round'],
      note: 'Amounts as at the 2026 World Championship. The PDC has not announced a change for 2027.',
      rankH: 'Why the World Championship moves the rankings', rankP: oom => `The <a href="${oom}">PDC Order of Merit</a> adds up prize money from the last two years. That is why the World Championship changes the rankings more than any other tournament.`,
      faq: [['How much does the World Darts Championship winner get?', 'The world champion receives £1 million, the biggest prize in darts. The winner\'s cheque was doubled from £500,000 for the 2026 World Championship.'],
        ['What is the total prize fund at the World Darts Championship?', 'A total of £5 million is paid out. A first-round exit is already worth £15,000.'],
        ['Is there a bonus for a nine-darter?', 'At the 2026 World Championship there was a £60,000 bonus for a nine-darter. The PDC confirms before the tournament whether it stays the same for 2027.']] }
  },

  // WM-Ergebnisse (scripts/wm-results-intl.mjs). TODO-ÜBERSETZEN
  wmRes: { url: '/fr/resultats-championnat-du-monde-flechettes/', crumb: 'Results', hub: ['Worlds 2027', '/fr/championnat-du-monde-flechettes/'],
  title: 'World Darts Championship 2027 results: every score & who is out',
  desc: (n, d) => `All 2027 World Darts Championship results from Ally Pally (as of ${d}): ${n} matches played, scores by round and who is out or still in.`,
  h1: 'World Championship 2027 <span>results</span>', intro: (r, a, f) => `Every score from Ally Pally by round – newest first. ${r ? `Now playing: ${r}; ${a} of ${f} players are still in.` : ''}`,
  stand: (s, d, a) => `As of ${s} (CET) – ${d} of ${a} scheduled matches finished. Updated every 30 minutes.`,
  open: n => `${n} match${n === 1 ? '' : 'es'} to play`, out: 'Who is out of the World Darts Championship 2027?', alive: 'Still in', outIn: r => `Out in ${r}`,
  stat: 'Highest averages so far', statNote: (n, d) => `Based on ${n} of ${d} finished matches with statistics.`, th: ['Player', 'Average', 'Match'],
  near: [['Schedule', '/fr/programme-championnat-du-monde-flechettes/'], ['Bracket', '/fr/tableau-championnat-du-monde-flechettes/'], ['Live scores', '/fr/resultats-en-direct/'], ['Prize money', '/fr/dotation-championnat-du-monde-flechettes/'], ['Predictor', '/fr/pronostics-flechettes/'], ['Darts news', '/fr/actualites/']],
  locale: 'fr-FR', tz: 'Europe/Paris', beat: (w, s, l) => `${w} beat ${l} ${s}`,
  latestQ: 'What are the latest World Darts Championship results?' },

  // Rundennamen auf der Ergebnisseite (Mehrzahl). TODO-ÜBERSETZEN
  rn: { '1. Runde': 'Round 1', '2. Runde': 'Round 2', '3. Runde': 'Round 3', Achtelfinale: 'Last 16', Viertelfinale: 'Quarter-finals', Halbfinale: 'Semi-finals', Finale: 'Final' },

  // Turnierbaum-Unterseiten (scripts/bracket-pages.mjs). sub = Unteradressen (fertig, nicht ändern). TODO-ÜBERSETZEN
  bp: {
      sub: ['quart-1/', 'quart-2/', 'quart-3/', 'quart-4/', 'demi-finales-finale/'],
      q: n => `Quarter ${n}`, fin: 'Semi-finals & final', bo: n => `Best of ${n} sets`, nM: n => n === 1 ? '1 match' : `${n} matches`,
      duel: n => `Match ${n}`, winner: n => `Winner match ${n}`, open: 'to be decided', champ: 'World Champion 2027', champOpen: 'decided on 3 January',
      fav: 'Favourite', top: 'Seeds', alive: a => `${a} of 32 players still in`, go: q => `Open ${q}`, goFin: 'Open semi-finals & final',
      ger: null, overview: 'Overview', match: 'Match page',
      expH: 'How the four quarters work',
      exp: (s1q, s2q, sameHalf) => `<p>The World Championship starts with <b>128 players</b> in <b>64 first-round matches</b>. To keep the bracket readable it is split into <b>four equal quarters</b> of 32 players each. The seeding puts exactly one of the top four favourites in every quarter.</p>
  <p>Inside a quarter it goes round by round: <b>32 → 16 → 8 → 4 → 2 players</b>. Whoever wins the quarter-final wins the quarter and reaches the <b>semi-finals</b> at Alexandra Palace.</p>
  <p>The first semi-final is the winner of quarter 1 against the winner of quarter 2, the second is quarter 3 against quarter 4. ${sameHalf ? '' : `The No. 1 seed (quarter ${s1q}) and No. 2 seed (quarter ${s2q}) are in different halves, so they can only meet in the <b>final on 3 January</b>.`}</p>`,
      qIntro: (q, o, fav) => `Every match in quarter ${q} from the first round to the quarter-final${fav ? ` – the favourite is ${fav}` : ''}. The winner meets the winner of quarter ${o} in the semi-finals.`,
      finIntro: 'The four quarter winners play the semi-finals for a place in the final on 3 January.',
      sfNote: (a, b) => `Semi-final: winner quarter ${a} v winner quarter ${b}`,
      title: q => `World Darts Championship 2027 bracket: ${q} | Darts aktuell`, desc: (q, fav) => `The 2027 World Darts Championship bracket, ${q}: every match from the first round to the quarter-final${fav ? ` with favourite ${fav}` : ''} – with results.`,
      finTitle: 'World Darts Championship 2027 bracket: semi-finals & final | Darts aktuell', finDesc: 'Semi-finals and final of the 2027 World Darts Championship at Alexandra Palace – with results as soon as they are played.'
    },

  // Ergebnis-Block auf den WM-Spielseiten (scripts/wm-result.mjs). TODO-ÜBERSETZEN
  wmResult: {
    h: 'Result', loc: 'fr-FR', tz: 'Europe/Paris', uhr: ' CET', vs: 'v',
    won: (w, s, l) => `<b>${w}</b> beat ${l} ${s} in sets and goes through to the second round.`,
    inR: r => 'in the ' + ({ '2. Runde': 'second round', '3. Runde': 'third round', 'Achtelfinale': 'last 16', 'Viertelfinale': 'quarter-finals', 'Halbfinale': 'semi-finals', 'Finale': 'final' }[r] || r),
    out: (l, gbp) => `${l} is out and takes home ${gbp}.`,
    next: 'Next match', lock: 'Picks close', tip: 'Predict this match',
    nextOpp: (w, o, via) => `In the second round ${w} plays ${o}${via ? ` (${via})` : ''}. The date follows with the PDC schedule.`,
    nextOpen: (w, nb) => `In the second round ${w} plays the winner of ${nb}.`,
    via: (s, l) => `beat ${l} ${s}`,
    pathH: w => `${w}’s route from here`, th: ['Round', 'Date', 'Opponent', 'Result'], open: 'to play',
    elim: (w, rd, o) => `${w} went out ${rd} against ${o}.`,
    champ: w => `${w} is the 2027 world champion.`,
    all: w => `All matches of ${w}`,
    title: (a, b, s) => [`${a} v ${b} ${s}: World Darts Championship 2027 result`, `${a} v ${b} ${s}: Worlds 2027 result & next match`, `${a} v ${b} ${s}: Worlds 2027 result`].find(t => t.length <= 62) || `${a} v ${b} ${s}: result`, // ≤ ~62 Zeichen für Google UK (24.12.2026)
    desc: (w, l, s) => `World Darts Championship 2027 result: ${w} beat ${l} ${s}. The winner’s next opponent, date and route through the bracket.`,
    faqQ: (a, b) => `What was the result of ${a} v ${b}?`, faqA: (w, l, s) => `${w} beat ${l} ${s} in sets.`,
    faqNextQ: w => `Who does ${w} play next?`
  },

  // Tippspiel-Seite: Live-Zahlen, Top 10, nächste Spiele, FAQ (scripts/tipp-live.mjs). TODO-ÜBERSETZEN
  tippLive: {
    locale: 'fr-FR', tz: 'Europe/Paris', uhr: ' CET', asOf: 'As of',
    players: 'registered players', tips: 'predictions made', active: 'have already predicted',
    roundProg: (r, d, n) => `${r}: ${d} of ${n} matches played`,
    lbH: 'Live leaderboard: the predictor top 10', lbTh: ['Rank', 'Player', 'Points', 'Exact'],
    lbNote: (st) => `${st}. Overall table of all players, scored with the rules below. Players chose their own names.`,
    lbAll: 'Full leaderboard', lbEmpty: 'No points yet – the table fills up with the first result.',
    nextH: 'Next World Championship matches to predict', lockH: 'Picks close', nextBtn: 'Predict now', sched: 'Full schedule',
    resH: 'Latest results', resBtn: 'All results on the schedule',
    grpH: 'Start your own league: friends, colleagues or your darts club',
    grpP: 'Your private league with its own table. Free, no stakes, set up in a minute. You only predict once: your picks count in every league you are in.',
    grpSteps: [['Name it', 'For example “The Oche Arms” or “Accounts team”.'], ['Share the link', 'On WhatsApp, by email or in your group chat. Anyone who follows the link is in.'], ['Play each other', 'Your own table, and everyone’s picks once a match has started.']],
    grpBtn: 'Start a league', grpPick: 'Works for any group: mates, office, club, family, pub team.',
    introLive: (r, d, n, lock) => `The World Championship is on: ${r}, ${d} of ${n} matches played.${lock ? ` Next picks close ${lock}.` : ''}`,
    introPre: lock => `The World Championship starts on 11 December 2026.${lock ? ` First picks close ${lock}.` : ''}`,
    introPost: 'The 2027 World Championship is over. The table stays up, and the next PDC events follow.',
    fJoinQ: 'Can I still join the World Championship predictor?',
    fJoinA: (r, open, lock) => `Yes. ${r} is under way, with ${open} ${open === 1 ? 'match' : 'matches'} still to play${lock ? ` and the next picks closing ${lock}` : ''}. Every later round follows until the final on 3 January 2027. You can’t score on matches that have already started, but the late rounds count just the same.`,
    fJoinPost: 'The 2027 World Championship is over. You can still sign up and predict the next PDC events.',
    fLeadQ: 'Who is leading the darts predictor?',
    fLeadA: (st, top) => `At the top: ${top.map(r => `${r.display_name} (${r.points} points)`).join(', ')}. ${st}.`,
    fCountQ: 'How many people play the darts predictor?',
    fCountA: (st, p, a, t) => `${p} registered players, ${a} of them have already predicted, ${t} predictions in total. ${st}.`,
    fLockQ: 'When do the next picks close?',
    fLockA: (lock, n) => `The next picks close ${lock}, when the session with ${n === 1 ? 'the next match' : `the next ${n} matches`} starts. You can change your picks until then.`
  },

  // Seite Darts-Regeln (scripts/rules.mjs). Links in links: deutsche Adressen lassen (werden automatisch umgeschrieben). TODO-ÜBERSETZEN
  rules: {
    url: '/fr/regles-flechettes/', crumb: 'Darts rules', home: 'Home',
    title: 'Darts rules explained: 501, double out, legs & sets',
    desc: 'Darts rules for beginners: how 501 and double out work, dartboard height and oche distance, legs and sets, busting and checkouts – short and simple.',
    h1: 'Darts <span>rules</span>', intro: 'Everything you need for your first game – and to follow the World Darts Championship – in plain English.',
    s: [
      ['Darts in one sentence', 'Each player starts on <b>501</b> and throws three darts per visit. The score is deducted, and the first player to reach exactly <b>zero</b> – finishing on a <b>double</b> – wins the leg.'],
      ['The dartboard', 'The board has 20 numbered segments with 20 at the top. Each segment has two single areas, the thin outer <b>double ring</b> and the inner <b>treble ring</b>. In the centre is the <b>bull</b>: the outer bull scores 25, the bullseye 50 – and the bullseye counts as a double. Professional boards are made of compressed sisal fibres.'],
      ['Height and distance', 'The centre of the bullseye is <b>1.73 m</b> (5 ft 8 in) above the floor. The throw line (oche) is <b>2.37 m</b> (7 ft 9¼ in) from the face of the board; the diagonal from bull to oche is 2.93 m. Soft-tip darts use 2.44 m.'],
      ['A visit', 'You throw three darts per visit. The maximum is <b>180</b> (three treble 20s). Darts that bounce out or miss the board score nothing and cannot be rethrown.'],
      ['Double out and busting', 'A leg must be finished on a double or the bullseye – that is <b>double out</b>. If you score more than you need, leave exactly 1, or reach zero without a double, you have <b>bust</b>: the visit does not count and your score goes back to what it was.'],
      ['Legs and sets', 'One game from 501 to zero is a <b>leg</b>. Many events are played over a number of legs. The World Championship uses <b>sets</b>: a set goes to the first player to win 3 legs, and the final is best of 13 sets.'],
      ['Who throws first?', 'Players <b>bull up</b>: each throws one dart at the bull and the closest starts the first leg. After that, the throw alternates leg by leg.'],
      ['Checkouts', 'The highest possible finish is <b>170</b> (T20, T20, bull). Some scores below 170 cannot be finished in three darts: 169, 168, 166, 165, 163, 162 and 159. Our <a href="/fr/calculateur-checkout/">checkout chart</a> shows the best route for every score.'],
      ['Key terms', '<b>Average</b>: points per visit of three darts. <b>Nine-darter</b>: a leg in the minimum nine darts. <b>Madhouse</b>: 2 left, needing double 1. <b>Ton-plus finish</b>: a checkout of 100 or more. <b>Shanghai</b>: single, double and treble of the same number in one visit.']],
    faq: [['How does 501 darts work?', 'Both players start on 501 and subtract what they score. The first to reach exactly zero, finishing on a double, wins the leg.'],
      ['How high is a dartboard?', 'The centre of the bullseye is 1.73 m (5 ft 8 in) from the floor; the oche is 2.37 m from the board.'],
      ['What does double out mean?', 'The leg must be finished with a dart in a double or the bullseye.'],
      ['What happens if you bust?', 'If you go below zero, leave 1 or reach zero without a double, the visit is void and your score stays as before.'],
      ['What is the maximum score with three darts?', '180 – three treble 20s.']],
    more: 'Read more', links: [['/darts-punkte-rechner/', 'Darts scorer'], ['/checkout-rechner/', 'Checkout chart 170 to 2'], ['/darts-wm-spielplan/', 'World Championship schedule'], ['/darts-tippspiel/', 'Free predictor game']]
  },

  // Seite Darts-Tipps (scripts/tipps.mjs). TODO-ÜBERSETZEN
  tipps: {
    url: '/fr/conseils-flechettes/', crumb: 'Darts tips', home: 'Home',
    title: 'Darts tips for beginners: stance, grip, throw & practice',
    desc: 'Play better darts: stance, grip, throwing technique and aim for beginners, plus practice routines like Bob’s 27 and a training plan for advanced players.',
    h1: 'Darts tips: <span>get better</span>', intro: 'From the basics to a practice plan – hit treble 20 more often and finish with confidence.',
    s: [
      ['#', 'For beginners'],
      ['The right stance', 'Stand at the oche with the foot on your throwing side in front – the right foot for right-handers. Most players stand slightly side-on, with the front foot pointing roughly towards the board. About <b>two thirds of your weight</b> goes on the front leg; the back leg is only for balance. Above all, stand <b>the same way every time</b> – pick a spot on the oche for your toe.'],
      ['The grip', 'Hold the dart <b>loosely</b>, a bit like a pen – with three or four fingers and the point tilted slightly up. Squeezing until your knuckles go white will pull the throw off line. There is no single correct grip, but the dart must sit <b>in the same place</b> in your hand on every throw.'],
      ['The throwing action', 'Almost only your <b>forearm</b> moves. The elbow stays roughly in place and only lifts a little at the end. Draw back calmly to just in front of your face, accelerate smoothly and let the dart go. After release your hand keeps <b>pointing at the target</b> (follow-through) – don’t stop dead or push the dart.'],
      ['Aiming', 'Eye, dart and target form one line. Aim with your dominant eye and not “at the 20” but at <b>the smallest possible spot</b> – a particular hole in treble 20. The smaller the target in your head, the tighter the grouping.'],
      ['Breathing', 'Take one calm breath before each visit. Throw in the <b>natural pause</b> when your chest is still – usually halfway through breathing out. Don’t hold your breath until it gets uncomfortable. If you’re nervous, try box breathing: 4 seconds in, 4 hold, 4 out.'],
      ['Rhythm and routine', 'Good players do the same thing before every dart: set the feet, settle the dart, aim, throw. That <b>routine</b> keeps your throw the same under pressure. Don’t rush your darts, but don’t take so long that you start overthinking.'],
      ['The right equipment', 'For beginners, steel-tip darts of <b>21 to 25 grams</b> are a good range. Hang the board correctly: bullseye centre <b>1.73 m</b> above the floor, oche <b>2.37 m</b> from the board. Good, shadow-free lighting matters more than an expensive set of darts.'],
      ['First practice games', '<b>Around the Clock</b>: hit 1 to 20 in order and finish on the bull – later doubles only. <b>Target 60</b>: count ten visits at the 20 and try to raise your average. And spend a few minutes a day on <b>one favourite double</b>, such as D16 or D20.'],
      ['#', 'For advanced players'],
      ['Consistent scoring', 'Measure your <b>three-dart average</b> regularly, for example over 20 visits at treble 20, and write it down. If a dart blocks treble 20, switch to <b>treble 19</b> instead of breaking up your group. The aim isn’t the odd 180 but making your bad visits less bad.'],
      ['Doubles practice with Bob’s 27', 'The classic doubles routine: start on <b>27 points</b> and throw three darts at double 1, then double 2 up to double 20 and finally the bull. Each hit adds the value of the double; if all three darts miss, the double’s value is deducted. Drop below zero and the round is over. Write down your score to see whether your <b>checkout percentage</b> improves.'],
      ['Learn your checkout routes', 'Pros don’t calculate – they <b>know</b> the routes. Learn the common finishes from 170 down, for example with our <a href="/checkout-rechner/">checkout chart</a>. Also remember the scores that can’t be finished in three darts: 169, 168, 166, 165, 163, 162 and 159.'],
      ['Set up smartly', 'If you can’t finish, leave a <b>comfortable double</b> – such as 32 (D16) or 40 (D20). Even numbers are better than odd ones, because a miss into the single still leaves a double. 32 is popular because a miss into single 16 still leaves D8 and then D4.'],
      ['The 121 routine', 'Start on <b>121</b> and try to finish in nine darts or fewer. If you do, move on to 122; if not, stay on 121. It trains exactly what wins matches: scoring, setting up and hitting doubles against the clock.'],
      ['Mind and pressure', 'Matches are often won in the head. Keep your <b>routine</b> even after a bad visit and think only about the next dart. Practise pressure on purpose – for example “match dart” practice, where you get one attempt at a double before starting again.'],
      ['A simple practice plan', 'Better <b>three or four times a week for 45 to 60 minutes</b> than once for three hours. Example: 10 minutes warm-up, 20 minutes scoring, 20 minutes doubles and checkouts, 10 minutes playing a match. Stop when you get tired – tired throws build bad habits. Film your throw from the side now and then.'],
      ['Common mistakes', 'The arm swings sideways, the upper body moves during the throw, the elbow drops, the grip changes from dart to dart, or you throw too quickly. Work on <b>one thing at a time</b> – otherwise too much changes at once.']],
    faq: [['How can I improve at darts quickly?', 'Practise regularly in short sessions, keep your stance and grip the same, and track your average and checkout percentage so you can see progress.'],
      ['What dart weight is good for beginners?', 'Steel-tip darts between 20 and 24 grams are a good starting range. Above all, the dart should feel comfortable.'],
      ['How should you breathe when throwing darts?', 'Breathe calmly before the visit and throw in the natural pause when your chest is still.'],
      ['How do you practise doubles?', 'With routines like Bob’s 27 or Around the Clock on doubles only – plus a favourite double such as D16 or D20 that you practise often.'],
      ['How long should you practise darts?', 'Three or four sessions a week of 45 to 60 minutes do more than rare, very long sessions.']],
    more: 'Read more', links: [['/darts-regeln/', 'Darts rules explained'], ['/checkout-rechner/', 'Checkout chart 170 to 2'], ['/darts-punkte-rechner/', 'Darts scorer'], ['/darts-tippspiel/', 'Free predictor game']]
  },

  // Newsletter-Seite (scripts/newsletter.mjs). TODO-ÜBERSETZEN
  newsletter: {
    url: '/fr/newsletter/', crumb: 'Newsletter', home: 'Home',
    title: 'Darts newsletter: the week in darts by email | Darts aktuell',
    desc: 'Free weekly darts newsletter: big stories from the World Darts Championship and the PDC, what is coming up and the predictor table. Unsubscribe any time.',
    h1: 'Darts <span>newsletter</span>', intro: 'The week in darts, once a week in your inbox – free and with no bookmaker adverts.',
    get: "What you'll get", items: ['The big darts stories of the week – World Championship, Premier League and every major PDC event', 'The next tournaments and dates', 'The latest predictor table and ideas for your own league'],
    formH: 'Sign up for free', label: 'Your email address', ph: 'name@example.com', btn: 'Sign me up',
    legal: "We'll send you an email to confirm first (double opt-in). Every issue has a one-click unsubscribe link. Details in our <a href=\"/datenschutz.html#newsletter\">privacy policy (German)</a>.",
    faq: [['How often is the newsletter sent?', 'Once a week, usually on a Friday. During the World Championship, predictor players can also switch on separate match day emails.'],
      ['Does the newsletter cost anything?', 'No, it is free.'],
      ['How do I unsubscribe?', 'Every issue has an unsubscribe link at the bottom. One click is all it takes.']],
    share: 'The week in darts, free by email 📬'
  },

  // Navigation (Menü + Untermenüs), Startseiten-Kacheln, Spieler-Übersicht, abgeleitete Seiten Turniere/Weltmeister, WM-Übersicht (scripts/v2.mjs). TODO-ÜBERSETZEN
  v2: {
    home: '/fr/', pl: '/fr/joueurs/', menu: [
      ['Worlds 2027', '/fr/championnat-du-monde-flechettes/', [['Schedule', '/fr/programme-championnat-du-monde-flechettes/'], ['Results', '/fr/resultats-championnat-du-monde-flechettes/'], ['Bracket', '/fr/tableau-championnat-du-monde-flechettes/'], ['Draw', '/fr/tirage-championnat-du-monde-flechettes/'], ['Prize money', '/fr/dotation-championnat-du-monde-flechettes/'], ['Live scores', '/fr/resultats-en-direct/']]],
      ['Live scores', '/fr/resultats-en-direct/', []],
      ['Predictor', '/fr/pronostics-flechettes/', [['Submit picks', '/fr/pronostics-flechettes/pronostiquer/'], ['Oche League', '/fr/pronostics-flechettes/'], ['Leaderboard', '/fr/pronostics-flechettes/classement/'], ['Start a league', '/fr/pronostics-flechettes/#gruenden']]],
      ['Players', '/fr/joueurs/', [['All players A–Z', '/fr/joueurs/'], ['Order of Merit', '/fr/classement-pdc/']]],
      ['News', '/fr/actualites/', [['Latest news', '/fr/actualites/']]],
      ['Tournaments', '/fr/tournois-flechettes/', [['Calendar', '/fr/tournois-flechettes/'], ['World champions', '/fr/champions-du-monde/']]],
      ['Play', '/fr/compteur-flechettes/', [['Darts scorer', '/fr/compteur-flechettes/'], ['Checkout chart', '/fr/calculateur-checkout/'], ['Darts rules', '/fr/regles-flechettes/'], ['Darts tips: get better', '/fr/conseils-flechettes/']]],
      ['About us', '/ueber-uns/', [['About us (German)', '/ueber-uns/']]]
    ], open: 'Open menu', close: 'Close menu', allPl: 'All players', allPlH: 'All <span>players</span>', allPlS: 'Profiles with Order of Merit ranking, prize money and World Championship run – sorted by country.',
      rank: 'Order of Merit', prize: 'Prize money (2 yrs)', wmS: 'Worlds 2027', inWm: 'in the field', notWm: 'not in the field', out: 'eliminated', alive: 'still in', noRank: 'unranked',
      tiles: 'Everything <span>darts</span>', tilesS: 'Pick your section.', allNews: 'All news',
      tileTxt: ['Schedule, results, bracket, prize money', 'Oche League: predictions, private leagues, table', 'Profiles and the Order of Merit', 'The latest from the darts world', 'Calendar and all world champions', 'Scorer, checkout chart, rules'],
      tour: ['/fr/tournois-flechettes/', 'Darts tournaments 2026/27: PDC calendar & winners', 'All major PDC tournaments with dates and the 2026 winners.', 'Tournament <span>calendar</span>', 'All major PDC events in the coming months and who won the titles in 2026.'],
      champ: ['/fr/champions-du-monde/', 'PDC world champions: full list of winners since 1994', 'Every PDC world champion since 1994, records and the 2027 Worlds in numbers.', 'World <span>champions</span>', 'Every PDC world champion, records and the 2027 Worlds in numbers.'],
      plIdx: ['/fr/joueurs/', 'Darts players A–Z: profiles, Order of Merit & Worlds 2027', 'Every darts pro with a profile: ranking, prize money, country and World Championship run 2027.'],
    // Spieler-Übersicht: Gruppe ohne Land, Zahlenformat Preisgeld
    others: 'Others', moneyLoc: 'fr-FR',
    // WM-Übersicht /fr/championnat-du-monde-flechettes/: [Titel, Description, H1, Einleitung, Überschrift Spiele-Liste], Name im SportsEvent, Kachel-Texte je Unterseite
    hub: ['World Darts Championship 2027: schedule, results & bracket', 'Everything on the 2027 World Darts Championship at Ally Pally: schedule with start times, bracket, draw, prize money and all 64 first-round matches.', 'World Championship <span>2027</span>', '11 December 2026 to 3 January 2027 at Alexandra Palace, London. Pick your section.', 'Every first-round match'],
    hubName: 'World Darts Championship 2027',
    td: { '/fr/programme-championnat-du-monde-flechettes/': 'Every match with start times', '/fr/resultats-championnat-du-monde-flechettes/': 'All scores by round, who is out', '/fr/tableau-championnat-du-monde-flechettes/': 'The road to the final at a glance', '/fr/tirage-championnat-du-monde-flechettes/': 'All first-round pairings', '/fr/dotation-championnat-du-monde-flechettes/': 'Up to £1 million for the champion', '/fr/resultats-en-direct/': 'Live sets and legs' },
    // Ländernamen (Flaggen-Tooltips, Spieler nach Ländern, Liveticker)
    cname: { usa: 'USA', tur: 'Turkey', mac: 'Macau', arg: 'Argentina', por: 'Portugal', rsa: 'South Africa', eng: 'England', sco: 'Scotland', wal: 'Wales', nir: 'Northern Ireland', irl: 'Ireland', ned: 'Netherlands', ger: 'Germany', bel: 'Belgium', fra: 'France', aut: 'Austria', hun: 'Hungary', ltu: 'Lithuania', esp: 'Spain', lat: 'Latvia', pol: 'Poland', cze: 'Czechia', slo: 'Slovenia', swe: 'Sweden', sui: 'Switzerland', aus: 'Australia', nzl: 'New Zealand', can: 'Canada', jpn: 'Japan', chn: 'China', hkg: 'Hong Kong', ind: 'India', phi: 'Philippines', ken: 'Kenya' }
  },

  // Fußzeilen-Link zur App (die App ist deutsch). TODO-ÜBERSETZEN
  appFoot: 'App (German)',

  // Texte der Browser-Skripte (werden beim Bauen eingesetzt). TODO-ÜBERSETZEN
  client: {
    // Liveticker (live.js)
    live: { tz: 'Europe/Paris', loc: 'fr-FR', upN: 'Up next', nowH: 'On now', live: 'LIVE', kick: 'Start', kickCa: 'Start approx.', done: 'Finished', det: 'Details', detH: 'Match stats', setLog: 'Set by set', stAvg: '3-dart average', st180: '180s', st140: '140+', st100: '100+', stCo: 'Checkout %', stHi: 'Highest checkout', stWait: 'Stats are being loaded – check back a little later.', stNone: 'No stats available for this match.', next: 'Later', sets: 'Sets', legs: 'Legs in set', upd: 'Updated', none: 'The live ticker starts on Friday 11 December at 8pm CET with the opening night at Alexandra Palace. From then on you will see every match of the day here with live scores and results – the page updates itself.', noDay: 'No matches on this day.', err: 'The scores could not be loaded right now. Trying again in 30 seconds.', session: 'Session', uhr: '', today: 'Today', bo: 'Best of', sched: '/fr/programme-championnat-du-monde-flechettes/', schedT: 'Full schedule', tipp: '/fr/pronostics-flechettes/', rankL: '/fr/pronostics-flechettes/classement/', tippT: 'Make your picks', rankH: 'Predictor live: <span>Top 10</span>', rankP: 'pts', rankA: 'Full table', rankE: 'The table fills up as soon as the first matches are finished.', rankU: 'Updates automatically after every result.' },
    // Gesamttabelle Tippspiel (tabelle.js)
    tabelle: { loc: 'fr-FR', err: 'The leaderboard could not be loaded.', retry: 'The leaderboard could not be loaded right now. Trying again in a minute.', tour: 'Tournament', pts: 'points', overall: 'Overall', search: 'Search player …', players: n => `${n} players`, from: 'from all leagues', me: (r, p) => `You are <b>${r}${[11,12,13].includes(r % 100) ? 'th' : ({1:'st',2:'nd',3:'rd'})[r % 10] || 'th'}</b> with ${p} points`, at: t => `updated ${t}`, rank: 'Pos', player: 'Player', exact: 'Exact', exactT: 'Exact scores', win: 'Winner', winT: 'Correct winner', bonus: 'Bonus', tips: 'Picks', you: 'You', none: 'No player with that name.', empty: 'No players in this ranking yet.', group: 'Ranking' },
    // „App aufs Handy“-Hinweis (pwa.js)
    pwa: { title: 'Get Darts aktuell as an app', sub: 'Free · live scores & predictor', btn: 'Get the app', close: 'Close', foot: '📲 Install the app',
      iosH: 'Add the app to your iPhone', ios1: 'Tap the Share icon at the bottom (or top)', ios2: 'Choose “Add to Home Screen” (scroll down a little if needed)', ios3: 'Tap “Add” in the top right – done!',
      gH: 'Add the app to your phone', g1: 'Open the browser menu (⋮ or ☰)', g2: 'Choose “Install app” or “Add to Home screen”', g3: 'Confirm – the Darts aktuell icon is now on your phone', ok: 'Got it', done: 'Installed ✓',
      inH: 'Open in Safari first', in1: 'You are inside an app (e.g. Google, Instagram, TikTok), which has no “Add to Home Screen”.', in2: 'Tap ⋯ or the Share icon and choose “Open in Safari” (or “Open in browser”)', in3: 'In Safari: Share icon → “Add to Home Screen” → “Add”', copy: 'Copy link', copied: 'Link copied – paste it into Safari ✓' },
    // Newsletter-Formular: Rückmeldungen (nl.js)
    nl: { wait: 'One moment …', sent: 'Almost there: we have sent you an email. Please click “Confirm sign-up” in it.', already: "You're already signed up – thanks!", bad: 'Please enter a valid email address.', rate: 'Too many attempts – please try again later.', err: "That didn't work. Please try again in a moment.", confirmed: "✅ Thanks! Your sign-up is confirmed. You'll get the next newsletter.", unsubbed: "You're unsubscribed and won't get the newsletter any more.", badlink: 'This link is invalid or has expired.' },
    // Punkte-Rechner: Sprachansage (D/T = Double/Treble, vl = Stimme), Profile & Statistik, Statistik-Gruppen, Zahlenformat (app.js)
    hsay: { D: 'Double ', T: 'Treble ', bull: 'Bullseye', miss: 'No score', vl: 'fr-FR' },
    prof: {guest:'Guest',newP:'+ New player …',askName:'Name of the new player:',title:'My stats',intro:'Create a player and select it in the scorer above. Every visit is saved – even after a week off, your numbers are still there next time.',none:'No player created yet.',create:'Create player',namePh:'Your name',period:'Period',p:{g1:'Last game',g2:'Game before',g3:'3rd last game',today:'Today',d7:'7 days',d30:'30 days',all:'All time'},sum:(g,v,l)=>`${g} ${g===1?'game':'games'} · ${l} ${l===1?'leg':'legs'} · ${v} ${v===1?'visit':'visits'}`,same:'All your darts so far fall into this period – that is why the numbers match “All time”. Every leg counts as a separate game.',avg:'3-dart average',f9:'First 9 average',co:'Checkout rate',hiS:'Highest visit',hiCo:'Highest checkout',best:'Best leg',legs:'Legs won',dpl:'Darts per leg',m180:'180s',t140:'140+',t100:'100+',t60:'60+',trV:'Visits with a treble',trR:'Treble rate',busts:'Busts',favD:'Favourite double',favT:'Most hit treble',visits:'Visits',darts:'Darts',trend:'Average of recent games',dist:'Score distribution',ach:'Achievements',lastPlay:d=>d===0?'Last played: today':d===1?'Last played: yesterday':`Last played: ${d} days ago`,coNote:'Rate only from darts entered via board or number pad',noData:'No darts in this period yet. Select the player in the scorer above and start throwing.',rename:'Rename',del:'Delete',delQ:n=>`Delete player “${n}” and all stats?`,exp:'Save backup',imp:'Load backup',impOk:'Backup loaded.',bakT:'Backup',bakLast:d=>`Last backup on ${d}`,bakNever:'Never backed up – best save one now.',bakDone:n=>`Saved as “${n}” (usually in your Downloads folder). On another device just open it with “Load backup”.`,bakCopied:'Download not possible – the backup was copied to the clipboard instead.',impCnt:(p,v)=>`${p} new players, ${v} new visits added.`,impSame:'This backup is already fully in this browser – nothing new to add.',impBad:'This file is not a valid backup.',backup:'Your stats are stored in this browser only. Download a backup now and then – you can also use it to move to another device.',vsBefore:(a,b)=>`Last 7 days ${a} – before ${b}`,ins:{f9:d=>d>=0?`Strong starts: your first 9 darts are ${d.toFixed(1)} above your average.`:`You leave points early: your first 9 darts are ${(-d).toFixed(1)} below your average.`,co:q=>q<25?`Doubles practice pays off: only ${q.toFixed(0)}% of your darts at a double hit.`:`Sharp on the doubles: ${q.toFixed(0)}% of your darts at a double hit.`,pause:(d,a,b)=>`After ${d} days off: your last game averaged ${a}, before that ${b}.`},A:{first180:'First 180',ton:'100+ checkout',bull:'Bull finish',big:'170 checkout',leg15:'15-dart leg',leg12:'12-dart leg',avg60:'Game with 60+ average',avg80:'Game with 80+ average',legs50:'50 legs won',streak:'Played on 5 days'}},
    profGroups: ['Scoring', 'Finishing', 'Trebles & volume'],
    loc: 'fr-FR'
  }
};
