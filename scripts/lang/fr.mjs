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
  // Runden, Bonusfragen, Turniernamen aus der Datenbank (links deutsch = Schlüssel, rechts Anzeige).
  rt: { '1. Runde': '1er tour', '2. Runde': '2e tour', '3. Runde': '3e tour', 'Achtelfinale': 'Huitièmes de finale', 'Viertelfinale': 'Quarts de finale', 'Halbfinale': 'Demi-finales', 'Finale': 'Finale', 'Weltmeister': 'Champion du monde',
    'Abend 1': 'Soirée 1', 'Abend 2': 'Soirée 2', 'Abend 3': 'Soirée 3', 'Abend 4': 'Soirée 4', 'Abend 5': 'Soirée 5', 'Abend 6': 'Soirée 6', 'Abend 7': 'Soirée 7', 'Abend 8': 'Soirée 8', 'Abend 9': 'Soirée 9', 'Abend 10': 'Soirée 10', 'Abend 11': 'Soirée 11', 'Abend 12': 'Soirée 12', 'Abend 13': 'Soirée 13', 'Abend 14': 'Soirée 14', 'Abend 15': 'Soirée 15', 'Abend 16': 'Soirée 16', 'Abend 17': 'Soirée 17', 'Play-offs': 'Play-offs', 'Gruppenphase': 'Phase de groupes',
    'Wer wird Weltmeister?': 'Qui sera champion du monde ?', 'Wer gewinnt das Bahrain Darts Masters?': 'Qui remportera le Bahrain Darts Masters ?', 'Wer gewinnt das Dubai Darts Masters?': 'Qui remportera le Dubai Darts Masters ?', 'Wer gewinnt die World Masters 2027?': 'Qui remportera les World Masters 2027 ?', 'Wer gewinnt die Premier League 2027?': 'Qui remportera la Premier League 2027 ?', 'Wer ist nach der Ligaphase Tabellenerster?': 'Qui sera en tête après la phase de ligue ?',
    'Wer wird Vize-Weltmeister?': 'Qui sera vice-champion du monde ?', 'Wie weit kommt Titelverteidiger Luke Littler?': 'Jusqu’où ira le tenant du titre Luke Littler ?', 'Wie weit kommt der beste deutsche Spieler?': 'Jusqu’où ira le meilleur joueur allemand ?', 'Wie viele 9-Darter fallen im ganzen Turnier?': 'Combien de 9-darters pendant tout le tournoi ?',
    'WM-Auslosung': 'Tirage au sort des Mondiaux', '17:30 Uhr': '17 h 30', 'Darts-WM 2027': 'Championnat du monde de fléchettes 2027', 'Europameisterschaft': 'Championnat d’Europe', 'Start in Glasgow, Finale in London': 'Début à Glasgow, finale à Londres', 'Darts-WM': 'Championnat du monde', 'WM 2026': 'Mondiaux 2026', 'WM 2027': 'Mondiaux 2027' },

  // Tippspiel-App (tippspiel.js, Block /*W*/): alle Texte der Oche-Liga. cfg.nameKey: Datenbank-Spalte für Turniernamen (name_en, bis es eine eigene Spalte gibt).
  ocheW: {
   "cfg": {
    "lang": "fr",
    "locale": "fr-FR",
    "tz": "Europe/Paris",
    "base": "/fr/pronostics-flechettes/",
    "nameKey": "name_en"
   },
   "unitSets": "sets",
   "unitLegs": "manches",
   "live": "en direct", "locked": "Pronostics clos",
   "from": "dès {0}",
   "ended": "terminé",
   "clock": "{0}",
   "bestOf": "au meilleur des {0} {1}",
   "overall": "Classement général",
   "allPlayers": "Tous les joueurs",
   "group": "Ligue",
   "viewLabel": "Classement",
   "tabs": {
    "start": "Accueil",
    "tipp": "Pronos",
    "tabelle": "Classement",
    "runden": "Ligues",
    "konto": "Profil",
    "regeln": "Règles"
   },
   "joinTitle": "Jouez gratuitement",
   "joinText": "L’inscription prend dix secondes. Sans mot de passe, sans mise, sans publicité.",
   "google": "Se connecter avec Google",
   "apple": "Se connecter avec Apple",
   "emailBtn": "Se connecter par e-mail",
   "signIn": "Connexion",
   "dlgTitle": "Connectez-vous et jouez",
   "dlgSub": "Un seul compte pour vos pronostics, le classement et vos ligues.",
   "or": "ou recevez un lien de connexion par e-mail",
   "emailLabel": "Adresse e-mail",
   "emailPh": "nom@exemple.fr",
   "sendLink": "Envoyer le lien de connexion",
   "sending": "Envoi…",
   "legal": "Aucun mot de passe nécessaire. En vous connectant, vous acceptez les <a href=\"/teilnahmebedingungen.html\">conditions de participation</a> et la <a href=\"/datenschutz.html\">politique de confidentialité</a> (en allemand).",
   "sentTitle": "Consultez votre boîte mail",
   "sentText": "Le lien de connexion est en route vers <b>{0}</b>. Ouvrez-le sur cet appareil et vous serez connecté immédiatement.",
   "sentAgain": "Utiliser une autre adresse",
   "close": "Fermer",
   "linkFail": "Impossible d’envoyer le lien : {0}",
   "oauthFail": "Connexion impossible : {0}",
   "nameTitle": "Quel nom afficher dans le classement ?",
   "nameSub": "Votre pseudo est visible par tous les joueurs. Vous pourrez le modifier plus tard.",
   "namePh": "p. ex. Triple20Tom",
   "nameSave": "C’est parti",
   "nameBanner": "Presque fini : choisissez votre pseudo.",
   "nameBtn": "Choisir un pseudo",
   "nameTaken": "Ce pseudo est déjà pris.",
   "error": "Erreur : {0}",
   "demoLabel": "Votre pseudo",
   "demoBtn": "Participer",
   "needLoginTip": "Connectez-vous pour que votre pronostic compte.",
   "needName": "Choisissez votre pseudo pour que votre pronostic compte.",
   "inviteMsg": "Vous êtes invité dans la ligue <b>{0}</b> ({1} joueurs). Connectez-vous et vous y serez ajouté automatiquement.",
   "joined": "Vous faites maintenant partie de la ligue « {0} ».",
   "hello": "Bonjour {0}",
   "rankL": "Rang",
   "ofN": "sur {0}",
   "pointsL": "Points",
   "exactL": "Exacts",
   "openL": "Pronos ouverts",
   "rank": "#{0}",
   "missing": [
    "Il manque encore 1 pronostic",
    "Il manque encore {0} pronostics"
   ],
   "tipNow": "Pronostiquer",
   "noOpen": "Aucun match n’est ouvert aux pronostics pour le moment.",
   "relDays": "dans {0} jours",
   "relHours": "dans {0} h {1} min",
   "relMin": "dans {0} min",
   "shareRank": "Partager mon classement",
   "signOut": "Se déconnecter",
   "changeName": "Changer de pseudo",
   "soon": "Les matchs de {0} seront ajoutés dès que le programme sera publié (début du tournoi : {1}). Vous pronostiquerez ensuite ici jour après jour : score exact 4 points, à un set près 3, bon vainqueur 2.",
   "noBonus": "Pas de questions bonus pour ce tournoi.",
   "progress": "{0} sur {1} pronostiqués",
   "dayDone": "Journée terminée",
   "tapHint": "Choisissez le score attendu pour chaque match, puis touchez « Enregistrer » en bas. Vous pouvez les modifier jusqu’à la clôture (début de la session).",
   "wins": "victoire de {0}",
   "yourTip": "Votre prono",
   "noTip": "Pas de prono",
   "nextDay": "Suite : {0}",
   "lockAt": "Clôture {0}",
   "invT": "Les pronos, c’est mieux entre amis",
   "invS": "Invitez vos amis dans votre ligue « {0} » et voyez qui pronostique le mieux.",
   "invS0": "Invitez vos amis : avec votre propre ligue, vous avez votre propre classement. Gratuit.",
   "invNew": "Créer une ligue",
   "invLater": "Plus tard",
   "invGen": "Je pronostique le Championnat du monde de fléchettes 2027 dans la Ligue Oche, gratuitement. Rejoignez-moi :",
   "tipSaved": "Prono enregistré : {0} {1}-{2} {3}",
   "tipFail": "Prono non enregistré : {0}",
   "stSaved": "Enregistré", "stSaving": "Enregistrement…", "stErr": "Non enregistré, veuillez réessayer", "stNone": "Pas encore de prono", "stDraft": "Noté, enregistré après connexion",
   "sumAll": "Les {0} pronos sont enregistrés", "sumSome": "{0} pronos sur {1} enregistrés", "checkBtn": "Vérifier les pronos enregistrés", "checking": "Vérification…", "checkOk": "Vérifié à {0} : les {1} pronos sont bien sur le serveur.", "checkMiss": "Vérifié à {0} : {1} pronos enregistrés, {2} manquants.", "checkFail": "Échec de la vérification : {0}",
   "stPend": "Pas encore enregistré", "saveBtn": "Enregistrer", "saveBtnN": "Enregistrer {0} pronos", "saveBtn1": "Enregistrer 1 prono", "pendN": "{0} pronos pas encore enregistrés", "pend1": "1 prono pas encore enregistré", "savingAll": "Enregistrement…", "savedAll": "{0} pronos enregistrés ✓", "saved1": "1 prono enregistré ✓", "saveFail": "Échec de l’enregistrement : {0}. Touchez à nouveau « Enregistrer ».", "leaveWarn": "Certains pronos ne sont pas encore enregistrés.", "pendHint": "Choisissez d’abord vos résultats, puis touchez « Enregistrer » en bas.",
   "loadFail": "Impossible de charger les données : {0}",
   "ovIntro": "Retrouvez ici les pronostics de tous les joueurs. Ils deviennent visibles dès le début de chaque match.",
   "ovNote": "Les pronostics sont visibles dès le début de chaque match.",
   "top50": "top 50",
   "player": "Joueur",
   "pts": "Pts",
   "noTipsDay": "Pas encore de pronostics pour cette journée.",
   "legend": [
    "exact",
    "proche",
    "vainqueur",
    "raté"
   ],
   "noPlayers": "Aucun joueur pour l’instant. Soyez le premier !",
   "nPlayers": "{0} joueurs",
   "lastDay": "dernière journée : {0}",
   "thRank": "#",
   "thDay": "Jour",
   "thDayT": "Points lors de la dernière journée",
   "thWins": "Vict.",
   "thWinsT": "Journées gagnées",
   "thExact": "Exacts",
   "thExactT": "Scores exacts",
   "thBonus": "Bonus",
   "thPoints": "Points",
   "up": "{0} places gagnées",
   "down": "{0} places perdues",
   "you": "Vous",
   "choose": "Veuillez choisir",
   "chooseNum": "Choisir un nombre",
   "choosePlayer": "Choisir un joueur",
   "answer": "Réponse : {0}",
   "qPts": "{0} pts",
   "closes": "Clôture {0}",
   "closed": "Clos",
   "saveFail": "Échec de l’enregistrement : {0}",
   "demoNo": "Indisponible en mode démo.",
   "groupsDown": "Les ligues sont momentanément indisponibles.",
   "groupsIntro": "Votre propre classement entre amis, en famille, entre collègues ou au club : créez une ligue, partagez le lien sur WhatsApp, c’est tout. Chacun joue normalement, et le classement comme les pronostics peuvent n’afficher que votre ligue.",
   "gMembers": "{0} joueurs",
   "gInvite": "Inviter",
   "gCopy": "Copier le lien",
   "gTable": "Classement",
   "gLeave": "Quitter",
   "gNew": "Créer une nouvelle ligue",
   "gNewPh": "p. ex. Les Flèches du Bar des Sports",
   "gJoin": "Vous avez reçu une invitation ?",
   "gJoinPh": "Code ou lien",
   "gJoinBtn": "Rejoindre",
   "gLeaveQ": "Vos pronostics sont conservés. Vous pourrez revenir plus tard avec le code.",
   "gLeft": "Vous avez quitté la ligue.",
   "copied": "Lien d’invitation copié. Collez-le maintenant dans WhatsApp, par exemple.",
   "sharePrompt": "Partagez ce lien :",
   "rulesFoot": "Jeu gratuit, sans mise ni lots. <a href=\"/teilnahmebedingungen.html\">Conditions (en allemand)</a>",
   "remindLabel": "<b>E-mails Pronostics</b> : chaque matin de tournoi, vos points, le vainqueur du jour dans vos ligues et un rappel s’il manque des pronos",
   "remindOn": "E-mails activés : chaque matin de tournoi, vous recevez le point sur la journée.",
   "remindOff": "E-mails Pronostics désactivés.",
   "dayHead": "Meilleurs pronostiqueurs du {0}",
   "dayLine": "{0} joueurs, {1} matchs",
   "pts": "pts",
   "accTitle": "Votre compte",
   "accName": "Pseudo",
   "accMail": "Connecté avec",
   "accRename": "Modifier",
   "accRenamed": "Pseudo modifié.",
   "shareHead": "MON CLASSEMENT DANS LA LIGUE OCHE",
   "shareFoot": "{0} · site de fans non officiel",
   "shareText": "Je suis n° {0} sur {1} dans la Ligue Oche ({2}). Venez jouer :",
   "shareOf": "sur {0} joueurs",
   "sharePts": "{0} points",
   "shareSub": "{0} scores exacts · {1} points bonus",
   "shareCta": "Jouer : dartsaktuell.com/fr/pronostics-flechettes",
   "shareFile": "mon-classement-pronostics-flechettes.png",
   "shareTipsBtn": "Partager mes pronostics en image",
   "shareTipsHead": "MES PRONOS POUR LES MONDIAUX",
   "shareTipsText": "Mes pronostics pour {0}. Ferez-vous mieux ? Venez jouer :",
   "shareTipsFile": "mes-pronostics-flechettes.png",
   "shareSaved": "Image enregistrée. Partagez-la maintenant sur WhatsApp ou Instagram, par exemple.",
   "invite": "Venez pronostiquer les fléchettes avec moi dans notre ligue « {0} » de la Ligue Oche : Championnat du monde, Premier League et plus encore, gratuitement :",
   "inviteTitle": "Ligue Oche",
   "linkExpired": "Le lien de connexion a expiré ou a déjà été utilisé. Demandez-en un nouveau.",
   "authFail": "Échec de la connexion : {0}",
   "homeTop": "Classement",
   "homeAll": "Classement complet",
   "homeGo": "Continuer à pronostiquer",
   "homeEmpty": "Le classement est encore vide. Prenez la première place !",
   "homeJoined": "{0} joueurs sont déjà inscrits. Le classement démarre avec le premier match.",
   "rules": [
    "<b>4 points</b> : score exact en sets ou en manches (prono 3-1, résultat 3-1)",
    "<b>3 points</b> : bon vainqueur, écart à un près (prono 3-1, résultat 3-2 ou 3-0)",
    "<b>2 points</b> : bon vainqueur (prono 3-0, résultat 3-2)",
    "<b>0 point</b> : mauvais vainqueur",
    "<b>Questions bonus</b> : points indiqués ; chaque question affiche sa date limite (en général le début du tournoi)",
    "<b>Clôture</b> : début de la session où se joue le match (l’heure figure au-dessus de chaque bloc). Ensuite, tous les pronostics deviennent visibles.",
    "<b>Départage</b> : le plus grand nombre de scores exacts l’emporte",
    "<b>Vainqueur du jour</b> : celui qui marque le plus de points sur une journée de tournoi",
    "<b>Tournois</b> : chaque tournoi a son propre classement, et le classement général les additionne tous. Vos ligues comptent pour tous les tournois."
   ],
   "ctxTour": "Tournoi",
   "ctxMe": "#{0}, {1} points",
   "stepsTitle": "Comment fonctionne la Ligue Oche",
   "todo": "À venir",
   "steps": [
    [
     "Pronostiquez le score",
     "Une touche par match, par exemple 3-1. Modifiable jusqu’à la clôture (début de la session)."
    ],
    [
     "Marquez des points",
     "4 points pour le score exact, 3 à un set près, 2 pour le bon vainqueur."
    ],
    [
     "Battez vos amis",
     "Créez une ligue et partagez le lien sur WhatsApp. Vous avez votre propre classement."
    ]
   ],
   "tkTips": "Pronostics pour {0}",
   "lockIn": "clôture {0}",
   "allTippedDay": "Tout est pronostiqué. Modifiable jusqu’à la clôture (début de chaque session).",
   "tkEdit": "Voir",
   "tkBonus": "Questions bonus",
   "tkBonusOpen": [
    "1 question ouverte",
    "{0} questions ouvertes"
   ],
   "tkBonusDone": "Toutes répondues.",
   "tkBonusBtn": "Répondre",
   "bonusChip": "Bonus",
   "bonusHint": "Choisissez votre réponse. Elle est enregistrée aussitôt et compte à la fin du tournoi.",
   "bonusSavedOne": "Réponse enregistrée.",
   "tkLeague": "Votre propre ligue",
   "tkLeagueText": "Créez une ligue pour votre club, votre bureau ou votre famille et invitez avec un simple lien.",
   "tkLeagueBtn": "Créer une ligue",
   "dayWinner": "Vainqueur du jour : {0} avec {1} points",
   "miniAll": "Classement complet",
   "tmAll": "Général",
   "tmDay": "Journée",
   "others": "Pronostics de tous ({0})",
   "rulesTitle": "Règles",
   "tapHintOut": "Commencez simplement à pronostiquer. Nous gardons vos pronos en mémoire, et vous vous connectez ensuite pour les enregistrer.",
   "draftN": [
    "1 prono noté",
    "{0} pronos notés"
   ],
   "draftBtn": "Se connecter et enregistrer",
   "draftFirst": "Votre prono est noté. Connectez-vous pour qu’il compte.",
   "draftFlushed": [
    "Votre prono noté a été enregistré.",
    "Vos {0} pronos notés ont été enregistrés."
   ],
   "gNewSub": "Pour votre club, votre bureau, votre famille ou votre équipe de bar. Dix secondes suffisent.",
   "gJoinHint": "Le code ou le lien vous est donné par la personne qui vous invite.",
   "gCodeBad": "Ce code n’est pas valide. Il comporte huit caractères.",
   "gWhy": [
    "Un classement rien que pour votre ligue",
    "Les pronos de chacun visibles dès le début du match",
    "Valable pour tous les tournois, vous ne pronostiquez qu’une fois"
   ],
   "gRank": "#{0} sur {1}",
   "gLeader": "En tête : {0} avec {1} points",
   "gAlone": "Vous êtes seul pour l’instant. Invitez vos joueurs.",
   "gActive": "Classement actif",
   "gwTitle": "Créer une ligue",
   "gwSub": "Donnez un nom à votre ligue. Vous recevrez le lien d’invitation à l’étape suivante.",
   "gwLabel": "Nom de la ligue",
   "gwSugg": [
    "Club de fléchettes",
    "Équipe du bar",
    "Bureau",
    "Famille"
   ],
   "gwNext": "Suivant",
   "gwCreate": "Créer la ligue",
   "gwGuest": "Vous n’êtes pas encore connecté. Vous vous connectez à l’étape suivante, puis nous créons la ligue automatiquement.",
   "gwPending": "Presque fini : connectez-vous et nous créons « {0} ».",
   "gdTitleNew": "« {0} » est prête",
   "gdTitleInvite": "Inviter dans « {0} »",
   "gdTitleJoined": "Vous y êtes : {0}",
   "gdSub": "Envoyez le lien à vos proches. Toute personne qui l’ouvre et se connecte rejoint automatiquement la ligue.",
   "gdSubJoined": "{0} joueurs dans cette ligue. Vos pronos comptent ici et dans le classement général.",
   "gdWa": "Inviter sur WhatsApp",
   "gdShare": "Partager autrement",
   "gdLink": "Lien d’invitation",
   "gdCode": "Ou transmettez le code : {0}",
   "gdDone": "Voir le classement de la ligue",
   "gdCopied": "Copié",
   "gdAlso": "Inviter vous-même",
   "gLeaveTitle": "Quitter « {0} » ?",
   "gCancel": "Annuler",
   "invEyebrow": "Invitation à une ligue",
   "invText": "{0} joueurs sont déjà inscrits. Connectez-vous et vous serez ajouté automatiquement.",
   "invBad": "Cette invitation n’est plus valable."
  },

  // Startseiten-Vorlage index.html: [deutscher Originaltext (NICHT ändern, muss exakt passen), Übersetzung].
  tpl: [
    ['<html lang="de">', '<html lang="fr">'],
    ['<meta property="og:locale" content="de_DE">', '<meta property="og:locale" content="fr_FR">'],
    ['"inLanguage":"de-DE"', '"inLanguage":"fr-FR"'],
    ['content="Darts aktuell – News, WM-Spielplan und Tippspiel"', 'content="Darts aktuell – actu fléchettes, programme des Mondiaux et pronostics"'],
    ['aria-label="Darts aktuell – Startseite"', 'aria-label="Darts aktuell – accueil"'],
    ["this.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')", "this.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')"],
    ["b.setAttribute('aria-label','Menü öffnen')", "b.setAttribute('aria-label','Ouvrir le menu')"],
    ['<a href="/news/">Alle News</a> · <a href="/darts-wm-spielplan/">Darts-WM Spielplan</a> · <a href="/darts-tippspiel/">Darts-Tippspiel</a> · <a href="/checkout-rechner/">Checkout-Rechner</a> · <a href="/darts-punkte-rechner/">Punkte-Rechner</a>', '<a href="/news/">Toutes les actus</a> · <a href="/darts-wm-spielplan/">Programme des Mondiaux</a> · <a href="/darts-tippspiel/">Pronostics fléchettes</a> · <a href="/checkout-rechner/">Calculateur de checkout</a> · <a href="/darts-punkte-rechner/">Compteur de points</a>'],
    ['aria-label="Menü öffnen"', 'aria-label="Ouvrir le menu"'],
    ['>Turniere</a>', '>Tournois</a>'], ['>WM-Spielplan</a>', '>Programme</a>'], ['>Liveticker</a>', '>En direct</a>'], ['>Tippspiel</a>', '>Pronostics</a>'], ['>Punkte-Rechner</a>', '>Compteur</a>'], ['>Weltrangliste</a>', '>Classement PDC</a>'], ['>Weltmeister</a>', '>Champions</a>'],
    ['<h1>Darts-News <span>&amp; WM 2027</span></h1>', '<h1>Actu fléchettes <span>&amp; Mondiaux 2027</span></h1>'],
    ['Alles rund um die Darts-WM im Ally Pally und die großen PDC-Turniere.', 'Tout sur le Championnat du monde de fléchettes à l’Ally Pally et les grands tournois PDC.'],
    ['aria-label="WM kompakt"', 'aria-label="Les Mondiaux en bref"'], ['<h2>WM kompakt</h2>', '<h2>En bref</h2>'],
    ['<p id="countLabel">Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.</p>', '<p id="countLabel">Les Mondiaux battent leur plein ! Finale le dimanche 3 janvier à l’Alexandra Palace.</p>'],
    // Live-Kopf der Startseite (während der WM sichtbar) – war auf EN/NL noch deutsch
    ['<p class="eyebrow">Darts-WM 2027 · Alexandra Palace</p><h2>Live-Ergebnisse <span>&amp; Partien</span></h2>', '<p class="eyebrow">Championnat du monde 2027 · Alexandra Palace</p><h2>Résultats en direct <span>&amp; matchs</span></h2>'],
    ['Alle Spiele des Tages mit Zwischenstand in Sätzen und Legs – aktualisiert sich alle 30 Sekunden von selbst.', 'Tous les matchs du jour avec le score en sets et en manches, mis à jour automatiquement toutes les 30 secondes.'],
    ['>Zum Liveticker</a>', '>Suivre en direct</a>'], ['>Kompletter Spielplan</a> <a class="btn-ghost"', '>Programme complet</a> <a class="btn-ghost"'],
    ['<small>Tage</small>', '<small>Jours</small>'], ['<small>Std</small>', '<small>H</small>'], ['<small>Sek</small>', '<small>Sec</small>'],
    ['<li><b>Teilnehmer</b><span>128 Spieler</span></li>', '<li><b>Participants</b><span>128 joueurs</span></li>'],
    ['<li><b>Eröffnung</b><span>Fr 11.12., 20:00</span></li>', '<li><b>Ouverture</b><span>ven. 11 déc., 20 h</span></li>'],
    ['<li><b>Finale</b><span>So 3.1., 21:00</span></li>', '<li><b>Finale</b><span>dim. 3 janv., 21 h</span></li>'],
    ['<li><b>Titelverteidiger</b>', '<li><b>Tenant du titre</b>'], ['<li><b>Preisgeld</b><span>£5 Mio.</span></li>', '<li><b>Dotation</b><span>5 M£</span></li>'],
    ['href="#spielplan">Spielplan</a>', 'href="#spielplan">Programme</a>'], ['href="/darts-tippspiel/">Jetzt tippen</a></div>', 'href="/darts-tippspiel/">Faire mes pronos</a></div>'],
    ['>Alle News</a></p>\n</div></section>', '>Toutes les actus</a></p>\n</div></section>'],
    ["class=\"navacc-t\">Anmelden</span>", "class=\"navacc-t\">Connexion</span>"], ["<p class=\"eyebrow\">Oche-Liga, das kostenlose Darts Tippspiel</p>", "<p class=\"eyebrow\">Ligue Oche, le concours de pronostics fléchettes gratuit</p>"], ["Tipp die Darts-WM. <span>Schlag deine Kumpels.</span>", "Pronostiquez les Mondiaux. <span>Battez vos amis.</span>"], ["Ein Fingertipp pro Spiel, Punkte für jedes richtige Ergebnis und eine eigene Tabelle für Dartclub, Büro oder Familie.", "Une touche par match, des points pour chaque bon résultat et votre propre classement pour le club, le bureau ou la famille."], [">Jetzt mittippen</a>", ">Jouer maintenant</a>"], [">Tipprunde gründen</a>", ">Créer une ligue</a>"], ["aria-label=\"Anmelden\"", "aria-label=\"Connexion\""],
    ['<h2>Darts-Weltrangliste</h2>', '<h2>Classement PDC</h2>'], ['>Alle 128 Spieler →</a>', '>Les 128 joueurs →</a>'],
    [' · PDC Order of Merit nach Preisgeld</p>', ' · Order of Merit PDC selon les gains</p>'],
    ['<th class="r">Platz</th><th></th><th>Spieler</th><th class="r">Preisgeld</th>', '<th class="r">Rang</th><th></th><th>Joueur</th><th class="r">Gains</th>'],
    ['<h2>Turnierkalender</h2>', '<h2>Calendrier des tournois</h2>'],
    ['Die nächsten großen PDC-Turniere und wer 2026 die Titel geholt hat.', 'Les prochains grands tournois PDC et les vainqueurs de 2026.'],
    ['<h3 class="calh">Als Nächstes</h3>', '<h3 class="calh">À venir</h3>'], ['style="margin-top:12px">Alle Termine</button>', 'style="margin-top:12px">Toutes les dates</button>'],
    ['<span id="calSeason">Sieger</span>', '<span id="calSeason">Vainqueurs</span>'], ['color:var(--soft)">Auswahl</small>', 'color:var(--soft)">sélection</small>'],
    ['<th>Turnier</th><th>Sieger</th><th>Finale</th>', '<th>Tournoi</th><th>Vainqueur</th><th>Finale</th>'],
    ['<h2>Der Weg zur Sid Waddell Trophy</h2>', '<h2>En route vers le Sid Waddell Trophy</h2>'],
    ['Sieben Runden, 36 Sessions, alle Zeiten deutsche Zeit. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Sept tours, 36 sessions, tous les horaires à l’heure de Paris. Pas de matchs du 24 au 26 décembre ni le 31 décembre.'],
    ['<h3 class="calh">Paarungen &amp; Ergebnisse</h3>', '<h3 class="calh">Affiches &amp; résultats</h3>'], ['aria-label="Spieltag wählen"', 'aria-label="Choisir une journée"'],
    ['<h2>Oche-Liga – das Darts-Tippspiel</h2>', '<h2>Ligue Oche, les pronostics fléchettes</h2>'],
    ['Kostenlos mittippen wie bei Kicktipp, nur für Darts: jetzt die WM, danach World Series, World Masters und Premier League. Spieltag für Spieltag tippen, Tipps der anderen nach dem Anwurf sehen, Spieltagssieger werden und mit Freunden in der eigenen Tipprunde um die Tabellenspitze kämpfen.', 'Un concours de pronostics gratuit, comme pour le foot, mais pour les fléchettes : les Mondiaux maintenant, puis les World Series, les World Masters et la Premier League. Pronostiquez journée après journée, découvrez les pronos des autres dès le début du match, remportez la journée et disputez la première place à vos amis dans votre propre ligue.'],
    ['Demo-Modus: Deine Tipps werden nur in diesem Browser gespeichert.', 'Mode démo : vos pronostics sont enregistrés uniquement dans ce navigateur.'],
    ['aria-label="Tippspiel"', 'aria-label="Pronostics"'],
    ['<h2>Selbst werfen</h2>', '<h2>À vous de lancer</h2>'],
    ['Punkte-Rechner fürs eigene Board, für 1 bis 4 Spieler: aufs Feld klicken oder die Zahl antippen, Rest und Average laufen mit, der Finish-Weg wird vorgeschlagen.', 'Compteur de points pour votre propre cible, de 1 à 4 joueurs : touchez la case ou le nombre, le reste et la moyenne se mettent à jour et le finish vous est proposé.'],
    ['aria-label="Dartboard – auf ein Feld klicken, um einen Wurf einzutragen"', 'aria-label="Cible – touchez une case pour saisir une fléchette"'],
    ['id="miss">Daneben (0)</button>', 'id="miss">Raté (0)</button>'], ['id="undo">Rückgängig</button>', 'id="undo">Annuler</button>'], ['id="newleg">Neues Spiel</button>', 'id="newleg">Nouvelle partie</button>'],
    ['aria-label="Wurf per Zahl eingeben"', 'aria-label="Saisir une fléchette par nombre"'], ['<b id="turn">Am Board</b>', '<b id="turn">À l’oche</b>'],
    ['<label for="qv">Ganze Aufnahme eintippen</label>', '<label for="qv">Saisir une volée entière</label>'], ['placeholder="z. B. 100"', 'placeholder="p. ex. 100"'], ['type="submit">Eintragen</button>', 'type="submit">Valider</button>'],
    ['<label for="pcount">Spieler</label>', '<label for="pcount">Joueurs</label>'], ['<option value="1">1 (Training)</option>', '<option value="1">1 (entraînement)</option>'], ['<label for="start">Modus</label>', '<label for="start">Jeu</label>'],
    ['Board anklicken (äußerer Ring = Double, innerer Ring = Treble) oder unter dem Board erst Double/Triple und dann die Zahl tippen. Spielstand bleibt in deinem Browser gespeichert.', 'Touchez la cible (anneau extérieur = double, anneau intérieur = triple) ou, sous la cible, touchez d’abord Double/Triple puis le nombre. La partie reste enregistrée dans votre navigateur.'],
    ['<h2>Checkout-Rechner</h2>', '<h2>Calculateur de checkout</h2>'],
    ['Welcher Weg führt zum Finish? Der Rechner bevorzugt so wenige Darts wie möglich, die Profi-Doppel D20, D16 und D8 und die dicken Trebles oben im Board.', 'Quel chemin mène au finish ? Le calculateur privilégie le moins de fléchettes possible, les doubles préférés des pros (D20, D16 et D8) et les gros triples du haut de la cible.'],
    ['<label for="coin">Restpunkte</label>', '<label for="coin">Points restants</label>'], ['aria-label="Restpunkte wählen"', 'aria-label="Choisir les points restants"'],
    ['<h2>Die WM in Zahlen</h2>', '<h2>Les Mondiaux en chiffres</h2>'], ['<div class="big">11.12. – 3.1.</div>', '<div class="big">11 déc. – 3 janv.</div>'],
    ['Turnierzeitraum, Finale am Sonntag, 3. Januar 2027. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Dates du tournoi, finale le dimanche 3 janvier 2027. Pas de matchs du 24 au 26 décembre ni le 31 décembre.'],
    ['<div class="big">5.200+</div>', '<div class="big">5 200+</div>'], ['Spieler im Feld, alle starten in der 1. Runde.', 'joueurs au départ, tous entrent en lice au 1er tour.'], ['<div class="big">£5 Mio.</div>', '<div class="big">5 M£</div>'],
    ['Gesamtpreisgeld, davon £1 Mio. für den Weltmeister und £400.000 für den Finalisten.', 'de dotation totale, dont 1 million de livres pour le champion du monde et 400 000 £ pour le finaliste.'],
    ['Plätze pro Session: Erstmals wird in der Great Hall gespielt statt vor rund 3.200 Fans.', 'places par session : pour la première fois, on joue dans le Great Hall, au lieu de quelque 3 200 spectateurs auparavant.'],
    ['<p style="margin:0;opacity:.85">Titelverteidiger</p>', '<p style="margin:0;opacity:.85">Tenant du titre</p>'],
    ['gegen Gian van Veen im Finale am 3. Januar 2026 – mit fast 106 Punkten Average und einem 170er „Big Fish“. Es war Littlers zweiter WM-Titel in Folge und der erste Millionen-Scheck der Darts-Geschichte. Schafft er den Hattrick?', 'face à Gian van Veen en finale le 3 janvier 2026, avec près de 106 de moyenne et un « Big Fish » (finish à 170). C’était le deuxième titre mondial d’affilée de Littler et le premier chèque d’un million de l’histoire des fléchettes. Réussira-t-il le triplé ?'],
    ['>Die letzten Weltmeister</h2>', '>Les derniers champions du monde</h2>'], ['<th>WM</th><th>Weltmeister</th><th>Finalgegner</th><th class="r">Sätze</th>', '<th>Édition</th><th>Champion</th><th>Finaliste</th><th class="r">Sets</th>'],
    ['Inoffizielle Fanseite, nicht mit der PDC verbunden.', 'Site de fans non officiel, sans lien avec la PDC.'],
    ['<b>Folge uns:</b>', '<b>Suivez-nous :</b>'], ['<b>Folge Darts Aktuell auf Instagram &amp; TikTok</b><span>Ergebnisse, Abstimmungen und den Darts-Adventskalender jeden Tag – @darts_aktuell_com</span>', '<b>Suivez Darts Aktuell sur Instagram &amp; TikTok</b><span>Résultats, sondages et fléchettes au quotidien (en allemand) – @darts_aktuell_com</span>'],
    ['<a href="/ueber-uns/">Über uns</a> · <a href="/redaktion/">Redaktion</a>', '<a href="/ueber-uns/">Qui sommes-nous (en allemand)</a> · <a href="/redaktion/">Rédaction (en allemand)</a>'],
    ['<a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a> · <a href="/teilnahmebedingungen.html">Teilnahmebedingungen Tippspiel</a>', '<a href="/impressum.html">Mentions légales (en allemand)</a> · <a href="/datenschutz.html">Confidentialité (en allemand)</a> · <a href="/teilnahmebedingungen.html">Conditions des pronostics (en allemand)</a>'],
    ["\n  <p style=\"margin:8px 0 0\" class=\"ft-rg\"><b>Ratgeber:</b> <a href=\"/dart-ausruestung/\">Dart-Ausrüstung</a> · <a href=\"/dartscheibe-aufhaengen/\">Dartscheibe aufhängen</a> · <a href=\"/dartscheibe-kaufen/\">Dartscheibe kaufen</a> · <a href=\"/dartpfeile-fuer-anfaenger/\">Dartpfeile für Anfänger</a> · <a href=\"/elektronische-dartscheibe/\">E‑Dartscheibe</a> · <a href=\"/dart-beleuchtung/\">Beleuchtung</a> · <a href=\"/dartmatte/\">Dartmatte</a> · <a href=\"/darts-tipps/\">Darts-Tipps</a> · <a href=\"/darts-spiele/\">Darts-Spiele</a> · <a href=\"/darts-begriffe/\">Darts-Begriffe</a></p>", ''],
    ["<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">WM-Auslosung</a> · <a href=\"/darts-wm-turnierbaum/\">WM-Turnierbaum</a> · <a href=\"/darts-wm-ergebnisse/\">WM-Ergebnisse</a> · <a href=\"/darts-wm-deutsche-spieler/\">Deutsche bei der WM</a> · <a href=\"/darts-wm-preisgeld/\">WM-Preisgeld</a> · <a href=\"/darts-tippspiel-kostenlos/\">Tippspiel kostenlos</a> · <a href=\"/darts-adventskalender/\">Adventskalender</a> · <a href=\"/darts-regeln/\">Darts Regeln</a> · <a href=\"/newsletter/\">Newsletter</a></p>", "<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">Tirage au sort</a> · <a href=\"/darts-wm-turnierbaum/\">Tableau</a> · <a href=\"/darts-wm-preisgeld/\">Dotation</a> · <a href=\"/darts-regeln/\">Règles des fléchettes</a> · <a href=\"/darts-tipps/\">Conseils fléchettes</a> · <a href=\"/liveticker/\">Résultats en direct</a> · <a href=\"/pdc-weltrangliste/\">Classement PDC</a> · <a href=\"/newsletter/\">Newsletter</a></p>"],
    ["<b>📬 Darts-Newsletter</b><span>Einmal pro Woche die wichtigsten Darts-News, die nächsten Turniere und der Stand im Tippspiel – kostenlos, jederzeit abbestellbar.</span>", "<b>📬 Newsletter fléchettes</b><span>Une fois par semaine : l’essentiel de l’actu, les prochains tournois et le classement des pronostics. Gratuit, désinscription à tout moment.</span>"],
    ["<label class=\"nl-l\" for=\"nlF\">E-Mail-Adresse</label>", "<label class=\"nl-l\" for=\"nlF\">Adresse e-mail</label>"],
    ["placeholder=\"deine@email.de\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">Anmelden</button>", "placeholder=\"vous@exemple.fr\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">S’inscrire</button>"],
    ["Du bekommst zuerst eine Mail zum Bestätigen. Infos in der <a href=\"/datenschutz.html#newsletter\">Datenschutzerklärung</a>.", "Vous recevrez d’abord un e-mail de confirmation. Détails dans notre <a href=\"/datenschutz.html#newsletter\">politique de confidentialité (en allemand)</a>."],
    ['<b>Quellen zur WM 2027:</b>', '<b>Sources sur les Mondiaux 2027 :</b>'], ['>Alexandra Palace – Termine</a>', '>Alexandra Palace – dates</a>'], ['>darts-wm.org – Spielplan nach Sessions</a>', '>darts-wm.org – programme par session</a>'], ['>Sky Sports – Termine und Great Hall</a>', '>Sky Sports – dates et Great Hall</a>'], ['>Sky Sports – WM-Finale 2026</a>', '>Sky Sports – finale 2026</a>']
  ],

  // Texte in app.js (Punkte-Rechner, Checkout, Startseite) und news.js: [deutscher Code-Text (NICHT ändern), Übersetzung].
  js: {
    'app.js': [
      ['const esc=s=>', 'const tr=s=>(window.DARTS_RT||{})[s]||s;const esc=s=>'],
      ["hSound?'Ansage aus':'Ansage an'", "hSound?'Couper l’annonce':'Activer l’annonce'"],
      ['Die WM 2027 ist vorbei – danke fürs Mitfiebern!', 'Les Mondiaux 2027 sont terminés. Merci de les avoir suivis avec nous !'],
      ['Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.', 'Les Mondiaux battent leur plein ! Finale le dimanche 3 janvier à l’Alexandra Palace.'],
      ["{c:'',n:'1. Runde',bo:'Best of 5',sp:'11.–19. Dez · 64 Spiele',d:[['Fr 11.12.','20:00','2026-12-11'],['Sa 12.12.',two,'2026-12-12'],['So 13.12.',two,'2026-12-13'],['Mo 14.12.','20:00','2026-12-14'],['Di 15.12.',two,'2026-12-15'],['Mi 16.12.',two,'2026-12-16'],['Do 17.12.',two,'2026-12-17'],['Fr 18.12.',two,'2026-12-18'],['Sa 19.12.',two,'2026-12-19']]}", "{c:'',n:'1er tour',bo:'Best of 5',sp:'11–19 déc. · 64 matchs',d:[['ven. 11 déc.','20:00','2026-12-11'],['sam. 12 déc.',two,'2026-12-12'],['dim. 13 déc.',two,'2026-12-13'],['lun. 14 déc.','20:00','2026-12-14'],['mar. 15 déc.',two,'2026-12-15'],['mer. 16 déc.',two,'2026-12-16'],['jeu. 17 déc.',two,'2026-12-17'],['ven. 18 déc.',two,'2026-12-18'],['sam. 19 déc.',two,'2026-12-19']]}"],
      ["{c:'',n:'2. Runde',bo:'Best of 5',sp:'20.–23. Dez · 32 Spiele',d:[['So 20.12.',two,'2026-12-20'],['Mo 21.12.',two,'2026-12-21'],['Di 22.12.',two,'2026-12-22'],['Mi 23.12.',two,'2026-12-23']]}", "{c:'',n:'2e tour',bo:'Best of 5',sp:'20–23 déc. · 32 matchs',d:[['dim. 20 déc.',two,'2026-12-20'],['lun. 21 déc.',two,'2026-12-21'],['mar. 22 déc.',two,'2026-12-22'],['mer. 23 déc.',two,'2026-12-23']]}"],
      ["{c:'g',n:'3. Runde',bo:'Best of 7',sp:'27.–29. Dez · 16 Spiele',d:[['So 27.12.',two,'2026-12-27'],['Mo 28.12.',two,'2026-12-28'],['Di 29.12.',two,'2026-12-29']]}", "{c:'g',n:'3e tour',bo:'Best of 7',sp:'27–29 déc. · 16 matchs',d:[['dim. 27 déc.',two,'2026-12-27'],['lun. 28 déc.',two,'2026-12-28'],['mar. 29 déc.',two,'2026-12-29']]}"],
      ["{c:'g',n:'Achtelfinale',bo:'Best of 7',sp:'29.–30. Dez · 8 Spiele',d:[['Di 29.12.','20:00','2026-12-29'],['Mi 30.12.',two,'2026-12-30']]}", "{c:'g',n:'Huitièmes de finale',bo:'Best of 7',sp:'29–30 déc. · 8 matchs',d:[['mar. 29 déc.','20:00','2026-12-29'],['mer. 30 déc.',two,'2026-12-30']]}"],
      ["{c:'r',n:'Viertel- & Halbfinale',bo:'Bo9 / Bo11',sp:'1.–2. Januar',d:[['Fr 01.01. VF',two,'2027-01-01'],['Sa 02.01. HF','20:30','2027-01-02']]}", "{c:'r',n:'Quarts & demi-finales',bo:'Bo9 / Bo11',sp:'1er–2 janvier',d:[['ven. 1er janv. QF',two,'2027-01-01'],['sam. 2 janv. DF','20:30','2027-01-02']]}"],
      ["{c:'f',n:'Finale',bo:'Best of 13',sp:'Sonntag, 3. Januar',d:[['So 03.01.','21:00','2027-01-03']]}", "{c:'f',n:'Finale',bo:'Best of 13',sp:'Dimanche 3 janvier',d:[['dim. 3 janv.','21:00','2027-01-03']]}"],
      ["toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})", "toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'})"],
      ["'<span>Kein Finish</span>'", "'<span>Pas de finish</span>'"],
      ["`${r.length} ${r.length===1?'Dart':'Darts'} bis zum Leg-Gewinn.`", "`${r.length} ${r.length===1?'fléchette':'fléchettes'} pour gagner la manche.`"],
      ['Diese Zahl lässt sich mit drei Darts nicht auf einem Doppel beenden – klassische „Bogey-Number“. Stell dir lieber ein gutes Finish für die nächste Aufnahme.', 'Ce score ne peut pas se terminer sur un double en trois fléchettes : c’est un « bogey number » classique. Mieux vaut vous laisser un bon finish pour la volée suivante.'],
      ["(t==='D'?'Double ':'Treble ')", "(t==='D'?'Double ':'Triple ')"],
      ['`Spieler ${i+1}`', '`Joueur ${i+1}`'],
      ['aria-label="Profil"', 'aria-label="Profil"'],
      ['bleibt auf ${S.rest[p]}.`', 'reste à ${S.rest[p]}.`'],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${sum} aus.`;', 'S.msg=`Game shot ! ${S.names[p]} termine ${sum}.`;'],
      ["S.msg='Diese Aufnahme ist mit drei Darts nicht möglich.'", "S.msg='Ce score est impossible en trois fléchettes.'"],
      ["S.msg='Erst die angefangene Aufnahme beenden oder rückgängig machen.'", "S.msg='Terminez ou annulez d’abord la volée en cours.'"],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${v} aus.`;legWon()', 'S.msg=`Game shot ! ${S.names[p]} termine ${v}.`;legWon()'],
      ['$(\'turn\').textContent=`Am Board: ${S.names[S.cur]}`;', '$(\'turn\').textContent=`À l’oche : ${S.names[S.cur]}`;'],
      ["'Dart '+(i+1)", "'Fléchette '+(i+1)"],
      ['`Aufnahme: ${live}`', '`Volée : ${live}`'],
      ['`Finish-Weg: ${', '`Finish : ${'],
      ["'Kein Finish mit den restlichen Darts – gut stellen.'", "'Pas de finish avec les fléchettes restantes : préparez le suivant.'"],
      ["S.msg='Letzte Eingabe zurückgenommen.'", "S.msg='Dernière saisie annulée.'"],
      ["S.msg='Neues Spiel – Game on!'", "S.msg='Nouvelle partie. Game on !'"],
      ["'Training: allein gegen die Uhr.':`Neues Spiel mit ${n} Spielern.`", "'Entraînement : seul face à la cible.':`Nouvelle partie à ${n} joueurs.`"],
      ['||`Spieler ${+p+1}`', '||`Joueur ${+p+1}`'],
      ['aria-label="Name Spieler ${p+1}"', 'aria-label="Nom du joueur ${p+1}"'],
      ['title="Gewonnene Legs"', 'title="Manches gagnées"'],
      ['<span>Average<b>${avg}</b></span><span>180er<b>', '<span>Moyenne<b>${avg}</b></span><span>180<b>'],
      ['<span>Top-Finish<b>', '<span>Meilleur finish<b>'],
      ['data-act="undo">Zurück</button><button type="button" class="padact" data-act="new">Neues Spiel</button>', 'data-act="undo">Annuler</button><button type="button" class="padact" data-act="new">Nouvelle partie</button>']
    ],
    'news.js': [
      ["const TZ = 'Europe/Berlin';", "const TZ = 'Europe/Paris';"],
      [": '/spieler/';", ": '/fr/joueurs/';"],
      ['const esc = s =>', "const tr = s => String(s ?? '').split(' · ').map(x => (window.DARTS_RT || {})[x] || x).join(' · ');\n  const esc = s =>"],
      ['const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d}.${+m}.`; };', 'const MON = [\'janv.\',\'févr.\',\'mars\',\'avr.\',\'mai\',\'juin\',\'juil.\',\'août\',\'sept.\',\'oct.\',\'nov.\',\'déc.\'];\n  const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d} ${MON[m - 1]}`; };'],
      ['`${+a.slice(8)}.–${fmtDay(b)}`', '`${+a.slice(8)}–${fmtDay(b)}`'],
      ['`<a href="/news/${n.slug || slugify(n.title) || \'news\'}/">', '`<a href="/fr/actualites/${n.slug || slugify(n.title) || \'news\'}/">'],
      ['`<span class="src">Quelle: <a', '`<span class="src">Source : <a'],
      ["toLocaleString('de-DE');\n", "toLocaleString('fr-FR');\n"],
      ["'<h2>News werden geladen …</h2>'", "'<h2>Chargement des actus…</h2>'"],
      ["'<span class=\"badge live\">Läuft</span>'", "'<span class=\"badge live\">En cours</span>'"], ["'<span class=\"badge new\">Neu</span>'", "'<span class=\"badge new\">Nouveau</span>'"],
      ['<span class="nm">${esc(e.name)}</span><br><span class="ort">${esc(e.location)}</span>', '<span class="nm">${esc(tr(e.name))}</span><br><span class="ort">${esc(tr(e.location))}</span>'],
      ["'<li><span class=\"nm\">Neue Termine folgen.</span></li>'", "'<li><span class=\"nm\">D’autres dates suivront.</span></li>'"],
      ["showAll ? 'Weniger anzeigen' : `Alle ${upcoming.length} Termine`", "showAll ? 'Afficher moins' : `Les ${upcoming.length} dates`"],
      ["season ? `Sieger ${season}` : 'Sieger'", "season ? `Vainqueurs ${season}` : 'Vainqueurs'"],
      ['<td>${esc(w.tournament)}</td>', '<td>${esc(tr(w.tournament))}</td>'],
      // Finale-Spalte kommt deutsch aus `winners` (z. B. „7:1 gegen Gian van Veen“)
      ["<td>${esc(w.final || '')}</td>", "<td>${esc(String(w.final || '').replace(/Finale gegen/g, 'Finale contre').replace(/gegen die Niederlande/g, 'contre les Pays-Bas').replace(/\\bgegen\\b/g, 'contre'))}</td>"],
      ["toLocaleDateString('de-DE', { weekday: 'short' })", "toLocaleDateString('fr-FR', { weekday: 'short' })"],
      ["toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ })", "toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TZ })"],
      ['`<li class="sess">${time} Uhr · ${esc(m.round)} · Best of ${m.best_of}</li>`', '`<li class="sess">${time} · ${esc(tr(m.round))} · best of ${m.best_of}</li>`'],
      ["sb.from('news').select('*')", "sb.from('news_intl').select('*').eq('lang', 'fr')"],
      ["return { news: n.items || [], events:", "return { news: [], events:"],
      ["toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })", "toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })"],
      ["'<h2>News konnten gerade nicht geladen werden.</h2><p>Bitte später noch einmal versuchen.</p>'", "'<h2>Impossible de charger les actus pour le moment.</h2><p>Veuillez réessayer plus tard.</p>'"],
      ["'Aktualisiert: ' + new Date(d.updated).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ }) + ' Uhr'", "'Mis à jour : ' + new Date(d.updated).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TZ })"]
    ]
  },

  // Texte, die der Build erzeugt (Kopfzeilen, Seiten-Titel/Descriptions/FAQ der Hauptseiten).
  t: {
    home: 'Accueil', allNews: 'Toutes les actus', share: 'Partager :', shareAria: 'Partager cette page', shareLink: 'Partager le lien', copied: 'Lien copié ✓', crumbs: 'Fil d’Ariane',
    source: 'Source :', moreAt: 'Plus d’infos à la source :', published: 'Publié le', moreNews: 'Plus d’actus fléchettes', toSchedule: 'Programme', toPredictor: 'Pronostics',
    promoB: 'Une ligue pour votre club, vos amis ou votre famille', promoS: 'Gratuit, créé en une minute : votre propre classement et les pronos de chacun dès le début du match.', promoBtn: 'Créer une ligue',
    noCheckout: 'pas de finish', matchesH: 'Tous les matchs et résultats', time: 'Heure (Paris)', round: 'Tour', p1: 'Joueur 1', result: 'Résultat', p2: 'Joueur 2',
    rank: 'Rang', player: 'Joueur', prize: 'Gains', asOf: 'Mise à jour ', germany: 'Allemagne', lang: 'Langue',
    oomNoteTail: 'La liste est mise à jour automatiquement après chaque tournoi.',
    nf: ['À côté de la <span>cible</span>', 'Cette page n’existe pas (ou plus). <a href="/fr/">Accueil</a> · <a href="/fr/actualites/">Toutes les actus</a>', 'Page introuvable | Darts aktuell'],
    pages: {
      home: { title: 'Darts aktuell : fléchettes, Mondiaux 2027 et résultats en direct', desc: 'Championnat du monde de fléchettes 2027 à l’Ally Pally : programme à l’heure de Paris, résultats en direct, pronostics gratuits et actu darts au quotidien.' },
      news: { title: 'Actu fléchettes : Mondiaux 2027, Premier League et PDC', desc: 'Toute l’actu des fléchettes (darts) : Championnat du monde 2027, tirage, résultats, Premier League et grands tournois PDC. Mis à jour chaque jour.', h1: 'Actu <span>fléchettes</span>', intro: 'Toutes les infos autour du Championnat du monde de fléchettes 2027 et des grands tournois PDC, des plus récentes aux plus anciennes.' },
      schedule: { title: 'Programme du Championnat du monde de fléchettes 2027', desc: 'Programme des Mondiaux de fléchettes 2027 : chaque session à l’heure de Paris, affiches et résultats. En France, en clair sur La chaîne L’Équipe.', h1: 'Championnat du monde 2027 : <span>programme</span>', intro: 'Tous les tours, sessions et horaires (heure de Paris) du Championnat du monde à l’Alexandra Palace, avec les affiches et les résultats dès qu’ils sont connus. En France, les Mondiaux sont diffusés en clair sur La chaîne L’Équipe et en streaming sur lequipe.fr.', share: 'Championnat du monde de fléchettes 2027 : tout le programme et les résultats 🎯', crumb: 'Programme' },
      predictor: { title: 'Pronostics Championnat du monde de fléchettes 2027 gratuits', descLive: n => `Concours de pronostics gratuit pour le Championnat du monde de fléchettes 2027, déjà ${n} joueurs : pronostiquez chaque match et créez votre ligue privée.`, desc: 'Pronostics gratuits pour le Championnat du monde de fléchettes 2027 : pronostiquez chaque match et créez une ligue privée entre amis. Sans mise d’argent.', h1: 'Pronostics des Mondiaux : la <span>Ligue Oche</span>', intro: 'Gratuit et sans mise d’argent : pronostiquez le Championnat du monde 2027, puis les World Series, les World Masters et la Premier League. Répondez aux questions bonus, créez une ligue pour votre bar, votre club ou votre bureau et grimpez au classement. Connexion par lien e-mail ou Google, sans mot de passe.', share: 'Venez pronostiquer les fléchettes avec moi dans la Ligue Oche : Mondiaux 2027 et plus, gratuit, avec ligues privées 🎯', crumb: 'Pronostics', cta: ['Rejoindre la Ligue Oche', '30 secondes · lien e-mail ou Google · sans mot de passe, sans mise'],
        guide: `<h2>Comment fonctionnent les pronostics de la Ligue Oche</h2>
<p>Pronostiquez le score de chaque match à l’Alexandra Palace, de la soirée d’ouverture le vendredi 11 décembre à la finale le dimanche 3 janvier. Les pronostics se ferment au début de chaque session : vous pouvez donc jouer tour par tour et suivre la forme des joueurs. Tout est gratuit : pas de mise, pas de lots, pas de publicité pour des bookmakers.</p>
<h3>Barème</h3>
<ul><li><b>4 points</b> : score exact en sets ou en manches (vous pronostiquez 3-1, le match se termine 3-1)</li>
<li><b>3 points</b> : bon vainqueur, écart à un près (vous pronostiquez 3-1, le match se termine 3-2 ou 3-0)</li>
<li><b>2 points</b> : bon vainqueur</li>
<li><b>0 point</b> : mauvais vainqueur</li>
<li><b>Questions bonus</b> : champion du monde, finaliste, parcours de Luke Littler et nombre de 9-darters ; clôture au début du tournoi, le 11 décembre à 20 h (heure de Paris)</li>
<li><b>Départage</b> : le plus grand nombre de scores exacts passe devant. Celui qui marque le plus sur une journée est le vainqueur du jour.</li></ul>
<h3>Après le Championnat du monde</h3>
<p>La Ligue Oche continue toute l’année : Bahrain et Dubai Darts Masters en janvier, World Masters à partir du 27 janvier et Premier League à partir du 4 février. Chaque tournoi a son propre classement, et le classement général additionne vos points de tous les tournois. Vos ligues privées restent les mêmes pour chaque tournoi.</p>
<h3>Créez une ligue privée pour votre bar, votre club ou votre bureau</h3>
<p>Ouvrez l’onglet <b>Ligues</b>, donnez un nom à votre ligue et partagez le lien d’invitation sur WhatsApp, dans le groupe de l’équipe ou sur le panneau d’affichage du club. Chaque ligue a son propre classement, et chacun voit les pronostics des autres dès qu’un match a commencé. C’est comme un concours entre collègues, sauf que chaque match compte et qu’aucun argent ne circule.</p>
<h3>Dates clés</h3>
<ul><li><b>11 déc. 2026</b> : soirée d’ouverture et clôture des questions bonus</li>
<li><b>11–19 déc.</b> : 1er tour (au meilleur des 5 sets, 64 matchs)</li>
<li><b>20–23 déc.</b> : 2e tour · pause du 24 au 26 décembre</li>
<li><b>27–29 déc.</b> : 3e tour · <b>29–30 déc.</b> : huitièmes de finale</li>
<li><b>1er janv. 2027</b> : quarts de finale · <b>2 janv.</b> : demi-finales · <b>3 janv.</b> : finale</li></ul>
<p>Toutes les sessions avec leurs horaires (heure de Paris) figurent dans le <a href="/fr/programme-championnat-du-monde-flechettes/">programme du Championnat du monde</a>, et les scores défilent pendant les matchs sur la page <a href="/fr/resultats-en-direct/">résultats en direct</a>.</p>`,
        faq: [['Les pronostics fléchettes sont-ils gratuits ?', 'Oui. Le concours de pronostics du Championnat du monde sur Darts aktuell est entièrement gratuit. Pas de mise, pas de lots, et vous vous connectez par lien e-mail ou avec Google, sans mot de passe.'],
          ['Comment créer une ligue privée ?', 'Connectez-vous, ouvrez l’onglet Ligues, choisissez un nom et partagez le lien d’invitation. Les amis qui ouvrent le lien rejoignent aussitôt votre ligue et ont leur propre classement.'],
          ['Quand les pronostics sont-ils clos ?', 'Chaque match est clos au début de sa session. Les questions bonus étaient closes au début du Championnat du monde, le 11 décembre 2026 à 20 h (heure de Paris).'],
          ['Combien de points rapporte un bon pronostic ?', 'Un score exact en sets rapporte 4 points, le bon vainqueur avec un écart à un set près 3 points et le bon vainqueur seul 2 points.'],
          ['Quand a lieu le Championnat du monde de fléchettes 2027 ?', 'Le Championnat du monde PDC se déroule du 11 décembre 2026 au 3 janvier 2027 à l’Alexandra Palace de Londres.'],
          ['Peut-on continuer à jouer après le Championnat du monde ?', 'Oui. La Ligue Oche continue avec les World Series, les World Masters et la Premier League. Chaque tournoi a son propre classement, plus un classement général, et vos ligues privées continuent.']] },
      scorer: { title: 'Compteur de points fléchettes en ligne gratuit : 501 et 301', desc: 'Compteur de fléchettes en ligne gratuit : 501, 301 ou 701 de 1 à 4 joueurs, touchez la cible ou les nombres, avec moyenne et finish proposé. Sans inscription.', h1: 'Compteur de points <span>en ligne</span>', intro: 'Comptez les points dans votre navigateur : choisissez le jeu, touchez la cible ou les nombres. Le reste, la moyenne et le bon finish s’affichent automatiquement.', share: 'Compteur de fléchettes gratuit sur mobile : 501/301 avec aide au finish 🎯', crumb: 'Compteur de points', app: 'Compteur de points' },
      checkout: { title: 'Table des checkouts fléchettes de 170 à 2 et calculateur', desc: 'Table des checkouts (finishs) aux fléchettes : le meilleur chemin vers un double pour chaque score de 170 à 2, avec les bogey numbers et les finishs de pro.', h1: 'Table des <span>checkouts</span>', intro: 'Indiquez vos points restants et découvrez le meilleur chemin vers un double. Plus bas, la table complète des checkouts de 170 à 2.', share: 'Table des checkouts aux fléchettes : le meilleur finish pour chaque score de 170 à 2 🎯', crumb: 'Table des checkouts', tableH: 'Table des checkouts de 170 à 2', tableP: 'Chemins conseillés en trois fléchettes. Les doubles préférés des pros (D20, D16, D18) passent en premier, ainsi que les chemins qui laissent encore un finish après un raté. Bogey numbers sans finish possible :', thRest: 'Score', thWay: 'Chemin', thDarts: 'Fléchettes',
        faq: [['Quel est le plus gros finish aux fléchettes ?', 'Le plus gros finish est 170 : triple 20, triple 20 et bull (T20 T20 Bull).'], ['Quels scores ne peuvent pas se terminer en trois fléchettes ?', 'Sous 170, ces scores ne peuvent pas se terminer en trois fléchettes (bogey numbers) : '], ['Comment finir 121 ?', 'Un chemin éprouvé pour 121 : ']] },
      oom: { title: 'Classement PDC : classement mondial des fléchettes et gains', desc: 'Classement PDC (Order of Merit) : les 128 meilleurs joueurs de fléchettes, leurs gains sur deux ans, hausses et baisses.', h1: 'Classement PDC <span>en direct</span>', intro: 'Le classement mondial officiel des fléchettes (Order of Merit), basé sur les gains des deux dernières années.', share: 'Le classement PDC actuel avec tous les gains 🎯', crumb: 'Classement PDC', howH: 'Comment fonctionne l’Order of Merit',
        how: ['La PDC ne compte pas des points mais des gains : tout ce qu’un joueur a remporté dans les tournois classés au cours des deux dernières années compte, chaque livre valant un point. Au bout de deux ans, ces gains sont retirés, si bien que chaque joueur doit défendre ses résultats de l’année précédente. Le Championnat du monde rapporte de loin le plus et peut bouleverser le classement.', 'Au <a href="/fr/programme-championnat-du-monde-flechettes/">Championnat du monde</a>, les 32 premiers de l’Order of Merit sont têtes de série, rejoints par les meilleurs joueurs du classement Pro Tour et par des qualifiés internationaux. Celui qui se trouve hors du top 64 en fin d’année perd sa Tour Card.'],
        faq: [['Qui est le numéro un mondial des fléchettes ?', ' est en tête du classement PDC avec '], ['Comment est calculé le classement PDC ?', 'L’Order of Merit de la PDC additionne les gains de tous les tournois classés des deux dernières années. Chaque livre compte, et au bout de deux ans les gains sont retirés. Les 32 premiers sont têtes de série au Championnat du monde.']] }
    }
  },

  // Weitere Texte aus scripts/build.mjs (Spielplan, Tippspiel-Tabelle, Tippabgabe, Abmeldung, 404 …).
  build: {
    // WhatsApp-Einladung zum Tippspiel: [Knopftext, Nachrichtentext, Ziel]
    waInv: ['Inviter des amis sur WhatsApp', 'Viens faire tes pronostics gratuits pour le Championnat du monde de fléchettes avec moi 🎯', '/fr/pronostics-flechettes/'],
    // Spielkarten (Spielplan, Tippspiel): Status-Texte, Zusatz hinter der Uhrzeit ('' oder z. B. ' h'), Datumsformat
    mc: { done: 'Terminé', live: 'En direct', uhr: '', day: { weekday: 'short', day: 'numeric', month: 'short' } },
    // Spielplan: Tagesleiste
    today: 'Aujourd’hui', matchDays: 'Journées', dayNavMonth: 'short',
    // Spielplan: Tippspiel-Kasten oben [Überschrift, Text, Knopf]
    schedCta: ['🎯 Participez aux pronostics, les Mondiaux sont lancés !', 'Gratuit, sans abonnement : pronostiquez les matchs du programme et grimpez au classement en direct. De nouveaux matchs chaque jour jusqu’à la finale du 3 janvier.', 'Participer'],
    // Tippspiel-Seite: Hinweiszeile ganz oben [am Eröffnungstag, während der WM] (nach der WM ausgeblendet)
    joinNow: ['Participez maintenant, premier match ce soir', 'Participez maintenant, des matchs chaque jour jusqu’au 3 janvier'],
    // Seite Gesamttabelle Tippspiel
    tb: { t: 'Classement des pronostics fléchettes : Ligue Oche | Darts aktuell', d: 'Classement complet des pronostics fléchettes : tous les joueurs de toutes les ligues avec points, scores exacts et bonus, en direct pendant les Mondiaux.', h: 'Classement des <span>pronostics</span>', i: 'Tous les joueurs de la Ligue Oche, toutes ligues confondues, dans un seul classement, avec points, scores exacts et points bonus. Le classement se met à jour après chaque résultat.', n: 'Classement', p: 'Pronostics', load: 'Chargement du classement…', help: 'Points : score exact, bon vainqueur et questions bonus. Les règles sont dans les <a href="/fr/pronostics-flechettes/#konto">pronostics, onglet « Profil »</a>. Vos ligues privées entre amis se trouvent dans les pronostics, onglet « Classement ».', go: 'Jouer maintenant', sp: 'Programme', share: 'Pronostics fléchettes : le classement complet 🎯' },
    // Seite Tippabgabe: [Unteradresse (fertig), H1, Titel, Description]
    ta: ['pronostiquer/', 'Faire mes <span>pronostics</span>', 'Faire mes pronostics : Championnat du monde de fléchettes 2027', 'Accès direct à vos pronostics : connectez-vous, pronostiquez les matchs du Championnat du monde de fléchettes 2027 et enregistrez-les d’un seul bouton.'],
    // Spielerseite ohne Spiel im Spielplan
    firstRound: { r1: '1er tour', tbc: 'date à confirmer', preview: 'Présentation du match', bracket: 'Tableau' },
    // Abmeldung Tipp-Erinnerung: [Adresse (fertig), Titel, H1, Laden, Erfolg, Fehler, Knopf, Knopf-Ziel]
    un: ['/fr/desinscription/', 'Se désinscrire des rappels', 'Arrêter les <span>rappels</span>', 'Un instant…', 'C’est fait : vous ne recevrez plus de rappels. Vous pouvez les réactiver à tout moment dans les pronostics.', 'Ce lien n’est pas valide ou a déjà été utilisé. Vous pouvez désactiver les rappels dans les pronostics, sous votre pseudo.', 'Aller aux pronostics', '/fr/pronostics-flechettes/'],
    // 404-Seite (wird per Skript auf /fr/… umgeschaltet)
    nf404: { h: 'À côté de <span>la cible</span>', p: 'Cette page n’existe pas (ou plus). Vous cherchez peut-être l’une de celles-ci :', a: [['/fr/','Accueil'],['/fr/resultats-en-direct/','Résultats en direct'],['/fr/programme-championnat-du-monde-flechettes/','Programme des Mondiaux'],['/fr/pronostics-flechettes/','Pronostics'],['/fr/resultats-championnat-du-monde-flechettes/','Résultats'],['/fr/classement-pdc/','Classement PDC'],['/fr/actualites/','Actus']]}, nf404Title: 'Page introuvable',
    // Hell/Dunkel-Knopf
    theme: 'Passer en mode clair/sombre',
    // Kürzel für Deutschland in der Weltrangliste, Rubrik „Hintergrund“ der News (wie in news_intl.tag)
    gerShort: 'GER', bgTag: 'Analyse',
    // Interne Links unter Spielplan/News (deutsche Adressen, werden automatisch umgeschrieben; 'res' = nur wenn es Ergebnisse gibt)
    wkLinks: { h: 'Plus sur le Championnat du monde de fléchettes 2027', items: [['Programme', '/darts-wm-spielplan/'], ['Résultats', '/darts-wm-ergebnisse/', 'res'], ['Tableau', '/darts-wm-turnierbaum/'], ['Pronostics', '/darts-tippspiel/'], ['Actu fléchettes', '/news/'], ['Dotation', '/darts-wm-preisgeld/']] }
  },

  // Finish-Seiten 170–2 (co…), Spielerseiten (pl…), Liveticker (lt…). Hilfsfunktionen: lbl(r) Weg als Text, chips(r) Weg als HTML, co.suggest(), tm(k) Preisgeld.
  xt: ({ lbl, chips, co, tm }) => ({ coTitle: (v, r) => r ? `Finish ${v} aux fléchettes : ${lbl(r)} | Darts aktuell` : `${v} aux fléchettes : pas de finish possible | Darts aktuell`,
    coDesc: (v, r) => r ? `Comment finir ${v} aux fléchettes : ${lbl(r)} (${r.length} ${r.length === 1 ? 'fléchette' : 'fléchettes'}). Avec des alternatives et un plan B si la première fléchette rate.` : `${v} ne peut pas se terminer sur un double en trois fléchettes. Voici comment préparer un finish à la place.`,
    coH1: v => `Finish <span>${v}</span>`, coLead: (v, r) => r ? `Le meilleur chemin pour finir <b>${v}</b> : ${chips(r)}, soit ${r.length} ${r.length === 1 ? 'fléchette' : 'fléchettes'} pour gagner la manche.` : `<b>${v}</b> est un bogey number : impossible de le terminer sur un double en trois fléchettes.`,
    crumb: 'Table des checkouts', best: 'Chemin conseillé', why: 'Ce chemin utilise le moins de fléchettes possible, les doubles préférés des pros et, si possible, laisse encore un finish après un raté.',
    alts: 'Alternatives', planB: 'Si la première fléchette rate', planBtxt: (f, n, left, r2) => `Si votre ${f} ne touche que le simple ${n}, il vous reste <b>${left}</b>. ${r2 ? `Enchaînez alors avec ${chips(r2)}.` : 'Ce n’est plus un finish en deux fléchettes : utilisez la deuxième pour vous laisser un bon double.'}`,
    setup: 'Comment préparer un finish', setupTxt: (s) => `Lancez ${chips(s.d)} pour vous laisser <b>${s.left}</b> : à la volée suivante, vous finissez avec ${chips(co.suggest(s.left, 3))}.`,
    near: 'Autres scores', calc: 'Calculateur de checkout', faqQ: v => `Comment finir ${v} aux fléchettes ?`, faqA: (v, r) => r ? `Le meilleur chemin pour finir ${v} est ${lbl(r)}.` : `${v} ne peut pas se terminer en trois fléchettes (bogey number).`,
    plTitle: n => (n.length <= 15 ? `${n} : classement, résultats et Mondiaux 2027` : `${n} : classement PDC et Mondiaux 2027`), plDesc: (n, r) => r ? `${n} est n° ${r.rank} au classement PDC (${tm(r.prize_k)}). Ses matchs au Championnat du monde de fléchettes 2027, horaires (heure de Paris) et résultats.` : `${n} au Championnat du monde de fléchettes 2027 : adversaires, horaires et résultats.`,
    plLead: (n, r) => r ? `${n} est <b>n° ${r.rank}</b> au classement PDC (Order of Merit) avec ${tm(r.prize_k)} de gains sur les deux dernières années.` : `${n} fait partie des joueurs du Championnat du monde de fléchettes 2027.`, plCrumb: 'Joueurs', mv: m => m > 0 ? ` En hausse de ${m} ${m === 1 ? 'place' : 'places'} depuis la dernière mise à jour.` : m < 0 ? ` En baisse de ${-m} ${-m === 1 ? 'place' : 'places'} depuis la dernière mise à jour.` : '',
    wm: 'Au Championnat du monde de fléchettes 2027', wmNone: 'Ne participe pas au Championnat du monde de fléchettes 2027.', next: 'Prochain match ', out: r => (/tour/i.test(r) ? `Éliminé au ${r.toLowerCase()}.` : `Éliminé en ${r.toLowerCase()}.`), th: ['Date', 'Heure (Paris)', 'Tour', 'Adversaire', 'Résultat'], vs: 'contre', story: 'Plus sur', neigh: 'Ses voisins au classement', toOom: 'Classement PDC complet', toTipp: 'Pronostiquer ses matchs', pro: 'Joueur professionnel de fléchettes',
    ltTitle: 'Mondiaux de fléchettes 2027 en direct : résultats live', ltDesc: 'Mondiaux de fléchettes 2027 en direct : tous les matchs du jour, score en sets et manches, résultats et horaires (heure de Paris). Mise à jour automatique.', ltH1: 'Mondiaux 2027 <span>en direct</span>', ltIntro: 'Tous les matchs du jour avec le score en direct, en sets et en manches. La page se recharge toutes les 30 secondes : laissez-la simplement ouverte.', ltCrumb: 'En direct', ltShare: 'Championnat du monde de fléchettes 2027 : les résultats en direct 🎯' }),

  // Startseite: Woche, Tipprunden-Schritte, Werkzeug-Kacheln, Tippspiel-Karte. wm = Kurzname der WM, rounds = Runde anzeigen.
  hl: { loc: 'fr-FR', tz: 'Europe/Paris', tipp: '/fr/pronostics-flechettes/', sched: '/fr/programme-championnat-du-monde-flechettes/', wm: 'Mondiaux', rounds: false,
    openT: 'Prochaine clôture : {0}', openN: '{0} matchs attendent votre pronostic.', openOne: '1 match attend votre pronostic.', openGo: 'Pronostiquer', tour: 'Championnat du monde de fléchettes 2027',
    weekH: 'Cette <span>semaine</span>', weekS: 'Le programme des fléchettes, tous les horaires à l’heure de Paris.', weekA: 'Programme complet', today: 'Aujourd’hui', free: 'Pas de tournoi PDC', rest: 'pas de matchs', xmas: 'Trêve de Noël',
    stepsH: 'Ligues <span>privées</span>', stepsS: 'Créez une ligue pour votre club, votre équipe de bar ou votre bureau : votre propre classement, gratuit et sans mise.',
    steps: [['Créez une ligue', 'Choisissez un nom, c’est tout. Moins d’une minute.'], ['Partagez le lien', 'Envoyez-le à votre club, vos amis ou vos collègues sur WhatsApp.'], ['Affrontez-vous', 'Après chaque match, vous voyez qui mène.']],
    stepsC: 'Créer une ligue', toolsH: 'À vous de <span>lancer</span>', toolsS: 'Des outils pour votre propre cible.',
    tools: [['/fr/compteur-flechettes/', 'Compteur de points', 'Touchez la cible, le reste et la moyenne se mettent à jour en direct.'], ['/fr/calculateur-checkout/', 'Table des checkouts', 'Le meilleur chemin vers le finish, de 170 à 2.'], ['/fr/regles-flechettes/', 'Règles des fléchettes', '501, double de sortie, sets et manches expliqués simplement.']] },

  // WM-Seiten: Spielseiten je Duell, Auslosung, Turnierbaum, Preisgeld (scripts/wm-intl.mjs). TV-Sender (tv, tvV, faq) für das Land anpassen!
  wm: {
    tv: 'La chaîne L’Équipe', rounds: ['1er tour', '2e tour', '3e tour', 'Huitièmes de finale', 'Quarts de finale', 'Demi-finales', 'Finale'],
    sess: ['session de l’après-midi', 'session du soir'], when: (d, t, s) => `${d}, ${t} (heure de Paris, ${s})`,
    whenOpen: 'à venir : la PDC confirme les horaires avec le programme des sessions', v: '–', seedNo: n => `tête de série n° ${n}`,
    // Spielseite
    mTitle: (a, b) => [`${a} – ${b} : horaire, TV et analyse | Mondiaux 2027`, `${a} – ${b} : Championnat du monde de fléchettes 2027`, `${a} – ${b} : Mondiaux de fléchettes 2027`].find(t => t.length <= 62) || `${a} – ${b} : Mondiaux 2027`,
    mDesc: (a, b) => `${a} – ${b}, 1er tour des Mondiaux de fléchettes 2027 : horaire (heure de Paris), TV, classement PDC et suite du tableau.`,
    mIntro: when => `Championnat du monde de fléchettes 2027, 1er tour. ${when || 'Horaire à venir'}. TV : La chaîne L’Équipe (France, en clair), DAZN (Suisse).`,
    mIntroDone: (w, l, s, when) => `Championnat du monde de fléchettes 2027, résultat du 1er tour : ${w} bat ${l} ${s}. Match joué le ${when}.`,
    mShare: (a, b) => `${a} – ${b} : Championnat du monde de fléchettes 2027`,
    facts: { round: 'Tour', roundV: n => `1er tour, match ${n} sur 64`, mode: 'Format', modeV: 'Au meilleur des 5 sets', date: 'Date et heure', tv: 'TV', tvV: 'La chaîne L’Équipe (France, en clair et sur lequipe.fr), DAZN (Suisse)', venue: 'Lieu', venueV: 'Alexandra Palace, Londres', prize: 'Dotation', prizeV: (l, w) => `${l} pour le perdant, au moins ${w} pour le vainqueur` },
    hPrev: 'Présentation', hCmp: 'Le duel sur le papier', hPath: 'La suite', hFaq: 'Questions fréquentes',
    favSeed: (f, seed, rk) => `Tête de série n° ${seed}, <b>${f}</b> (n° ${rk} mondial) aborde ce match en favori.`,
    favRank: (f, rk) => `Au classement PDC, <b>${f}</b> (n° ${rk} mondial) part favori.`,
    undRank: (u, rk) => `${u} est n° ${rk} mondial`,
    gapBig: ', un gros écart sur le papier. Mais au meilleur des cinq sets, deux ou trois bons sets suffisent pour créer la surprise.', gapMid: '. Le favori est clair, mais ce n’est pas une formalité.', gapSmall: '. Sur le papier, le match est assez équilibré.',
    undQual: u => `${u} est passé par les qualifications internationales ou le classement Pro Tour et ne figure pas dans le top 128 du classement PDC. Ce genre d’affiche a déjà produit des surprises à l’Ally Pally.`,
    noFav: 'Aucun des deux joueurs ne figure dans le top 128 du classement PDC. Un match ouvert entre deux qualifiés.',
    cmp: { seed: 'Tête de série', oom: 'Classement PDC', oomV: r => `N° ${r}`, oomNone: 'hors du top 128', prize: 'Gains (2 ans)' },
    path: (nbLink) => `Le vainqueur affrontera le vainqueur de ${nbLink} au <b>2e tour</b>.`,
    path3: (pl, seed) => ` Au <b>3e tour</b>, l’adversaire probable est ${pl} (tête de série n° ${seed}).`,
    pathEnd: url => ` Le parcours complet figure dans le <a href="${url}">tableau</a>.`,
    faq: (a, b, when, fav, rk, nb) => [
      [`Quand se joue ${a} – ${b} ?`, when ? `Le match est programmé le ${when} à l’Alexandra Palace.` : 'Le tirage a eu lieu. La PDC confirme l’horaire exact avec le programme des sessions, et nous l’ajoutons ici dès qu’il est connu.'],
      [`Sur quelle chaîne voir ${a} – ${b} ?`, 'En France, le Championnat du monde de fléchettes 2027 est diffusé en clair sur La chaîne L’Équipe et en streaming sur lequipe.fr. En Suisse, il est sur DAZN (payant). En Belgique et au Canada, renseignez-vous auprès de votre diffuseur.'],
      [`Qui est favori de ${a} – ${b} ?`, fav ? `${fav} est favori selon le classement PDC (n° ${rk} mondial).` : 'Aucun des deux joueurs ne figure dans le top 128 du classement, le match est donc considéré comme ouvert.'],
      [`Qui affrontera le vainqueur de ${a} – ${b} ?`, `Le vainqueur de ${nb.p1} – ${nb.p2}, au 2e tour.`]],
    navPrev: n => `← Match ${n}`, navAll: 'Les 64 matchs', navNext: n => `Match ${n} →`,
    // Auslosung
    draw: { url: '/fr/tirage-championnat-du-monde-flechettes/', crumb: 'Tirage au sort',
      title: 'Tirage du Championnat du monde de fléchettes 2027 : 64 matchs',
      desc: 'Le tirage complet du Championnat du monde de fléchettes 2027 : les 64 matchs du 1er tour, les têtes de série et les adversaires de Littler ou Van Gerwen.',
      h1: 'Championnat du monde 2027 : <span>tirage au sort</span>', intro: 'Les 64 matchs du 1er tour à l’Alexandra Palace, avec les têtes de série et une page de présentation pour chaque match.',
      share: 'Championnat du monde de fléchettes 2027 : le tirage complet', h2: 'Le tirage : les 64 matchs du 1er tour',
      lead: (date, sched) => `Tirage effectué le ${date}. Les têtes de série sont indiquées avec leur rang entre parenthèses. Les horaires (heure de Paris) figurent dans le <a href="${sched}">programme des Mondiaux</a>. TV en France : La chaîne L’Équipe (en clair).`,
      topH: 'Les adversaires des huit premières têtes de série', sec: (q, b) => `Quart ${q}, section ${b}`, preview: 'Présentation',
      note: 'Dans le tableau, les vainqueurs des matchs 1 et 2, 3 et 4, etc. se retrouvent au 2e tour.',
      stars: ['Luke Littler', 'Luke Humphries', 'Michael van Gerwen'],
      faqStar: (n, opp, champ) => [`Qui ${n} affronte-t-il au 1er tour du Championnat du monde de fléchettes 2027 ?`, `${champ ? 'Tenant du titre, ' : ''}${n} affronte ${opp} au 1er tour.`],
      faqWhen: date => ['Quand a eu lieu le tirage au sort des Mondiaux ?', `Le tirage a eu lieu le ${date}. Le tournoi se déroule du 11 décembre 2026 au 3 janvier 2027 à l’Alexandra Palace de Londres.`],
      faqField: ['Combien de joueurs participent au Championnat du monde de fléchettes ?', '128 joueurs. Tous entrent en lice au 1er tour, et les 32 têtes de série ne peuvent pas se rencontrer avant le 3e tour.'],
      toSched: 'Programme des Mondiaux', toBracket: 'Tableau', toPrize: 'Dotation' },
    // Turnierbaum
    bracket: { url: '/fr/tableau-championnat-du-monde-flechettes/', crumb: 'Tableau',
      title: 'Tableau du Championnat du monde de fléchettes 2027',
      desc: 'Le tableau complet du Championnat du monde de fléchettes 2027 : les 128 joueurs, les affiches possibles à chaque tour et les vainqueurs au fil des matchs.',
      h1: 'Championnat du monde 2027 : <span>tableau</span>', intro: 'Les 128 joueurs, du 1er tour à la finale du 3 janvier. Les vainqueurs avancent automatiquement dès qu’un match est joué.',
      share: 'Championnat du monde de fléchettes 2027 : le tableau', qH: 'Les quatre quarts de tableau', q: n => `Quart ${n}`,
      note: 'Faites glisser ou défiler pour voir tous les tours. Touchez un match du 1er tour pour ouvrir sa page avec horaire, TV et présentation.',
      best: n => `Au meilleur des ${n} sets`, winner: n => `Vainqueur match ${n}`, open: 'à déterminer' },
    // Preisgeld
    prize: { url: '/fr/dotation-championnat-du-monde-flechettes/', crumb: 'Dotation',
      title: 'Dotation du Championnat du monde de fléchettes 2027 : 1 M£',
      desc: 'La dotation du Championnat du monde de fléchettes 2027 tour par tour : 1 million de livres pour le champion, 5 millions au total, 15 000 £ dès le 1er tour.',
      h1: 'Championnat du monde 2027 : <span>dotation</span>', intro: '1 million de livres pour le champion du monde et 5 millions au total. Voici ce que rapporte chaque tour à l’Ally Pally.',
      share: 'Championnat du monde de fléchettes 2027 : la dotation', th: ['Tour atteint', 'Joueurs', 'Gains par joueur'], euro: false,
      rows: ['Vainqueur', 'Finaliste', 'Demi-finalistes', 'Quarts de finale', 'Huitièmes de finale', '3e tour', '2e tour', '1er tour'],
      note: 'Montants du Championnat du monde 2026. La PDC n’a annoncé aucun changement pour 2027.',
      rankH: 'Pourquoi les Mondiaux font bouger le classement', rankP: oom => `Le <a href="${oom}">classement PDC</a> additionne les gains des deux dernières années. C’est pourquoi le Championnat du monde modifie le classement plus que tout autre tournoi.`,
      faq: [['Combien gagne le champion du monde de fléchettes ?', 'Le champion du monde reçoit 1 million de livres sterling, le plus gros prix des fléchettes. Le chèque du vainqueur a doublé (il était de 500 000 £) à partir du Championnat du monde 2026.'],
        ['Quelle est la dotation totale du Championnat du monde de fléchettes ?', '5 millions de livres sterling sont distribués au total. Une élimination au 1er tour rapporte déjà 15 000 £.'],
        ['Y a-t-il une prime pour un 9-darter ?', 'Au Championnat du monde 2026, un 9-darter rapportait une prime de 60 000 £. La PDC confirme avant le tournoi si elle est reconduite en 2027.']] }
  },

  // WM-Ergebnisse (scripts/wm-results-intl.mjs).
  wmRes: { url: '/fr/resultats-championnat-du-monde-flechettes/', crumb: 'Résultats', hub: ['Mondiaux 2027', '/fr/championnat-du-monde-flechettes/'],
  title: 'Résultats du Championnat du monde de fléchettes 2027',
  desc: (n, d) => `Tous les résultats du Championnat du monde de fléchettes 2027 à l’Ally Pally (au ${d}) : ${n} matchs joués, scores par tour, éliminés et qualifiés.`,
  h1: 'Championnat du monde 2027 : <span>résultats</span>', intro: (r, a, f) => `Tous les scores de l’Ally Pally par tour, des plus récents aux plus anciens. ${r ? `En cours : ${r} ; ${a} joueurs sur ${f} sont encore en lice.` : ''}`,
  stand: (s, d, a) => `Au ${s} (heure de Paris) : ${d} matchs terminés sur ${a} programmés. Mise à jour toutes les 30 minutes.`,
  open: n => `${n} match${n === 1 ? '' : 's'} à jouer`, out: 'Qui est éliminé du Championnat du monde de fléchettes 2027 ?', alive: 'Encore en lice', outIn: r => (/tour/i.test(r) ? `Éliminés au ${r.toLowerCase()}` : `Éliminés en ${r.toLowerCase()}`),
  stat: 'Meilleures moyennes jusqu’ici', statNote: (n, d) => `Sur la base de ${n} des ${d} matchs terminés avec statistiques.`, th: ['Joueur', 'Moyenne', 'Match'],
  near: [['Programme', '/fr/programme-championnat-du-monde-flechettes/'], ['Tableau', '/fr/tableau-championnat-du-monde-flechettes/'], ['En direct', '/fr/resultats-en-direct/'], ['Dotation', '/fr/dotation-championnat-du-monde-flechettes/'], ['Pronostics', '/fr/pronostics-flechettes/'], ['Actu fléchettes', '/fr/actualites/']],
  locale: 'fr-FR', tz: 'Europe/Paris', beat: (w, s, l) => `${w} bat ${l} ${s}`,
  latestQ: 'Quels sont les derniers résultats du Championnat du monde de fléchettes ?' },

  // Rundennamen auf der Ergebnisseite (Mehrzahl).
  rn: { '1. Runde': '1er tour', '2. Runde': '2e tour', '3. Runde': '3e tour', Achtelfinale: 'Huitièmes de finale', Viertelfinale: 'Quarts de finale', Halbfinale: 'Demi-finales', Finale: 'Finale' },

  // Turnierbaum-Unterseiten (scripts/bracket-pages.mjs). sub = Unteradressen (fertig, nicht ändern).
  bp: {
      sub: ['quart-1/', 'quart-2/', 'quart-3/', 'quart-4/', 'demi-finales-finale/'],
      q: n => `Quart ${n}`, fin: 'Demi-finales et finale', bo: n => `Au meilleur des ${n} sets`, nM: n => n === 1 ? '1 match' : `${n} matchs`,
      duel: n => `Match ${n}`, winner: n => `Vainqueur match ${n}`, open: 'à déterminer', champ: 'Champion du monde 2027', champOpen: 'désigné le 3 janvier',
      fav: 'Favori', top: 'Têtes de série', alive: a => `${a} joueurs sur 32 encore en lice`, go: q => `Ouvrir le ${q.toLowerCase()}`, goFin: 'Ouvrir demi-finales et finale',
      ger: null, overview: 'Vue d’ensemble', match: 'Page du match',
      expH: 'Comment fonctionnent les quatre quarts de tableau',
      exp: (s1q, s2q, sameHalf) => `<p>Le Championnat du monde débute avec <b>128 joueurs</b> et <b>64 matchs au 1er tour</b>. Pour rester lisible, le tableau est divisé en <b>quatre quarts égaux</b> de 32 joueurs chacun. Grâce aux têtes de série, chaque quart compte exactement l’un des quatre grands favoris.</p>
  <p>À l’intérieur d’un quart, on avance tour par tour : <b>32 → 16 → 8 → 4 → 2 joueurs</b>. Le vainqueur du quart de finale remporte son quart de tableau et file en <b>demi-finales</b> à l’Alexandra Palace.</p>
  <p>La première demi-finale oppose le vainqueur du quart 1 à celui du quart 2, la seconde le quart 3 au quart 4. ${sameHalf ? '' : `La tête de série n° 1 (quart ${s1q}) et la n° 2 (quart ${s2q}) sont dans des moitiés différentes : elles ne peuvent se retrouver qu’en <b>finale, le 3 janvier</b>.`}</p>`,
      qIntro: (q, o, fav) => `Tous les matchs du quart ${q}, du 1er tour au quart de finale${fav ? ` ; le favori est ${fav}` : ''}. Le vainqueur affronte celui du quart ${o} en demi-finale.`,
      finIntro: 'Les quatre vainqueurs de quart se disputent les demi-finales pour une place en finale le 3 janvier.',
      sfNote: (a, b) => `Demi-finale : vainqueur du quart ${a} – vainqueur du quart ${b}`,
      title: q => `Tableau des Mondiaux de fléchettes 2027 : ${q} | Darts aktuell`, desc: (q, fav) => `Tableau des Mondiaux de fléchettes 2027, ${q.toLowerCase()} : tous les matchs du 1er tour au quart de finale${fav ? ` avec le favori ${fav}` : ''}, et les résultats.`,
      finTitle: 'Mondiaux de fléchettes 2027 : demi-finales et finale', finDesc: 'Demi-finales et finale du Championnat du monde de fléchettes 2027 à l’Alexandra Palace, avec les résultats dès qu’ils sont joués.'
    },

  // Ergebnis-Block auf den WM-Spielseiten (scripts/wm-result.mjs).
  wmResult: {
    h: 'Résultat', loc: 'fr-FR', tz: 'Europe/Paris', uhr: ' (heure de Paris)', vs: 'contre',
    won: (w, s, l) => `<b>${w}</b> bat ${l} ${s} en sets et se qualifie pour le 2e tour.`,
    inR: r => ({ '2. Runde': 'au 2e tour', '3. Runde': 'au 3e tour', 'Achtelfinale': 'en huitièmes de finale', 'Viertelfinale': 'en quarts de finale', 'Halbfinale': 'en demi-finales', 'Finale': 'en finale' }[r] || r),
    out: (l, gbp) => `${l} est éliminé et repart avec ${gbp}.`,
    next: 'Prochain match ', lock: 'Clôture des pronos', tip: 'Pronostiquer ce match',
    nextOpp: (w, o, via) => `Au 2e tour, ${w} affronte ${o}${via ? ` (${via})` : ''}. La date suivra avec le programme de la PDC.`,
    nextOpen: (w, nb) => `Au 2e tour, ${w} affronte le vainqueur de ${nb}.`,
    via: (s, l) => `vainqueur de ${l} ${s}`,
    pathH: w => `La suite du parcours de ${w}`, th: ['Tour', 'Date', 'Adversaire', 'Résultat'], open: 'à jouer',
    elim: (w, rd, o) => `${w} a été éliminé ${rd} par ${o}.`,
    champ: w => `${w} est champion du monde 2027.`,
    all: w => `Tous les matchs de ${w}`,
    title: (a, b, s) => [`${a} – ${b} ${s} : résultat des Mondiaux de fléchettes 2027`, `${a} – ${b} ${s} : résultat et prochain match`, `${a} – ${b} ${s} : résultat Mondiaux 2027`].find(t => t.length <= 62) || `${a} – ${b} ${s} : résultat`, // ≤ ~62 Zeichen
    desc: (w, l, s) => `Championnat du monde de fléchettes 2027 : ${w} bat ${l} ${s}. Prochain adversaire, date et parcours dans le tableau.`,
    faqQ: (a, b) => `Quel a été le résultat de ${a} – ${b} ?`, faqA: (w, l, s) => `${w} a battu ${l} ${s} en sets.`,
    faqNextQ: w => `Qui ${w} affronte-t-il au prochain tour ?`
  },

  // Tippspiel-Seite: Live-Zahlen, Top 10, nächste Spiele, FAQ (scripts/tipp-live.mjs).
  tippLive: {
    locale: 'fr-FR', tz: 'Europe/Paris', uhr: ' (heure de Paris)', asOf: 'Mise à jour ',
    players: 'joueurs inscrits', tips: 'pronostics enregistrés', active: 'ont déjà pronostiqué',
    roundProg: (r, d, n) => `${r} : ${d} matchs joués sur ${n}`,
    lbH: 'Classement en direct : le top 10 des pronostics', lbTh: ['Rang', 'Joueur', 'Points', 'Exacts'],
    lbNote: (st) => `${st}. Classement général de tous les joueurs, selon les règles ci-dessous. Les pseudos ont été choisis par les joueurs.`,
    lbAll: 'Classement complet', lbEmpty: 'Pas encore de points : le classement se remplit dès le premier résultat.',
    nextH: 'Prochains matchs des Mondiaux à pronostiquer', lockH: 'Clôture des pronos', nextBtn: 'Pronostiquer', sched: 'Programme complet',
    resH: 'Derniers résultats', resBtn: 'Tous les résultats dans le programme',
    grpH: 'Créez votre ligue : amis, collègues ou club de fléchettes',
    grpP: 'Votre ligue privée avec son propre classement. Gratuit, sans mise, créée en une minute. Vous ne pronostiquez qu’une fois : vos pronos comptent dans toutes vos ligues.',
    grpSteps: [['Donnez-lui un nom', 'Par exemple « Les Flèches du Bar des Sports » ou « Service compta ».'], ['Partagez le lien', 'Sur WhatsApp, par e-mail ou dans votre groupe. Toute personne qui suit le lien est dedans.'], ['Affrontez-vous', 'Votre propre classement, et les pronos de chacun dès qu’un match a commencé.']],
    grpBtn: 'Créer une ligue', grpPick: 'Pour tous les groupes : amis, bureau, club, famille, équipe de bar.',
    introLive: (r, d, n, lock) => `Les Mondiaux battent leur plein : ${r}, ${d} matchs joués sur ${n}.${lock ? ` Prochaine clôture des pronos : ${lock}.` : ''}`,
    introPre: lock => `Le Championnat du monde commence le 11 décembre 2026.${lock ? ` Première clôture des pronos : ${lock}.` : ''}`,
    introPost: 'Les Mondiaux 2027 sont terminés. Le classement reste en ligne, et les prochains tournois PDC arrivent.',
    fJoinQ: 'Peut-on encore rejoindre les pronostics des Mondiaux ?',
    fJoinA: (r, open, lock) => `Oui. Phase en cours : ${r}, avec encore ${open} ${open === 1 ? 'match' : 'matchs'} à jouer${lock ? ` (prochaine clôture : ${lock})` : ''}. Tous les tours suivants arrivent jusqu’à la finale du 3 janvier 2027. Les matchs déjà commencés ne rapportent plus de points, mais les derniers tours comptent tout autant.`,
    fJoinPost: 'Les Mondiaux 2027 sont terminés. Vous pouvez toujours vous inscrire et pronostiquer les prochains tournois PDC.',
    fLeadQ: 'Qui mène le concours de pronostics fléchettes ?',
    fLeadA: (st, top) => `En tête : ${top.map(r => `${r.display_name} (${r.points} points)`).join(', ')}. ${st}.`,
    fCountQ: 'Combien de personnes participent aux pronostics fléchettes ?',
    fCountA: (st, p, a, t) => `${p} joueurs inscrits, dont ${a} ont déjà pronostiqué, pour ${t} pronostics au total. ${st}.`,
    fLockQ: 'Quand a lieu la prochaine clôture des pronos ?',
    fLockA: (lock, n) => `Prochaine clôture : ${lock}, au début de la session avec ${n === 1 ? 'le prochain match' : `les ${n} prochains matchs`}. Vous pouvez modifier vos pronos jusque-là.`
  },

  // Seite Darts-Regeln (scripts/rules.mjs). Links in links: deutsche Adressen lassen (werden automatisch umgeschrieben).
  rules: {
    url: '/fr/regles-flechettes/', crumb: 'Règles des fléchettes', home: 'Accueil',
    title: 'Règles des fléchettes expliquées : 501, double out, sets',
    desc: 'Les règles des fléchettes (darts) pour débuter : 501 et double de sortie, hauteur de la cible, distance de tir, manches, sets et bust. Simple et clair.',
    h1: 'Règles des <span>fléchettes</span>', intro: 'Tout ce qu’il faut savoir pour votre première partie et pour suivre le Championnat du monde, en termes simples.',
    s: [
      ['Les fléchettes en une phrase', 'Chaque joueur part de <b>501</b> et lance trois fléchettes par volée. Les points marqués sont déduits, et le premier à atteindre exactement <b>zéro</b>, en finissant sur un <b>double</b>, remporte la manche (leg).'],
      ['La cible', 'La cible compte 20 secteurs numérotés, avec le 20 en haut. Chaque secteur comprend deux zones simples, le fin <b>anneau des doubles</b> à l’extérieur et l’<b>anneau des triples</b> à l’intérieur. Au centre se trouve le <b>bull</b> : le bull extérieur vaut 25, le centre (bullseye) 50, et le bullseye compte comme un double. Les cibles professionnelles sont en fibres de sisal compressées.'],
      ['Hauteur et distance', 'Le centre du bullseye se trouve à <b>1,73 m</b> du sol. La ligne de tir (oche) est à <b>2,37 m</b> de la face de la cible ; la diagonale du bull à l’oche mesure 2,93 m. Pour les fléchettes électroniques (soft), la distance est de 2,44 m.'],
      ['Une volée', 'Vous lancez trois fléchettes par volée. Le maximum est <b>180</b> (trois triples 20). Les fléchettes qui rebondissent ou manquent la cible ne rapportent rien et ne peuvent pas être relancées.'],
      ['Double de sortie et bust', 'Une manche doit se terminer sur un double ou sur le bullseye : c’est le <b>double out</b> (double de sortie). Si vous marquez plus que nécessaire, s’il vous reste exactement 1 ou si vous atteignez zéro sans double, c’est un <b>bust</b> : la volée est annulée et votre score revient à ce qu’il était.'],
      ['Manches et sets', 'Une partie de 501 à zéro s’appelle une <b>manche</b> (leg). Beaucoup de tournois se jouent en un certain nombre de manches. Le Championnat du monde se joue en <b>sets</b> : un set revient au premier joueur qui gagne 3 manches, et la finale se joue au meilleur des 13 sets.'],
      ['Qui commence ?', 'Les joueurs font un <b>bull-up</b> : chacun lance une fléchette vers le bull, et le plus proche commence la première manche. Ensuite, la mise en jeu alterne d’une manche à l’autre.'],
      ['Les finishs', 'Le plus gros finish possible est <b>170</b> (T20, T20, bull). Certains scores sous 170 ne peuvent pas se terminer en trois fléchettes : 169, 168, 166, 165, 163, 162 et 159. Notre <a href="/fr/calculateur-checkout/">table des checkouts</a> donne le meilleur chemin pour chaque score.'],
      ['Le vocabulaire', '<b>Moyenne</b> (average) : points par volée de trois fléchettes. <b>9-darter</b> : une manche gagnée avec le minimum de neuf fléchettes (leg parfait). <b>Madhouse</b> : il reste 2, il faut le double 1. <b>Ton-plus finish</b> : un finish de 100 ou plus. <b>Shanghai</b> : simple, double et triple du même nombre dans une même volée.']],
    faq: [['Comment se joue le 501 aux fléchettes ?', 'Les deux joueurs partent de 501 et soustraient les points marqués. Le premier à atteindre exactement zéro, en finissant sur un double, gagne la manche.'],
      ['À quelle hauteur accrocher une cible de fléchettes ?', 'Le centre du bullseye doit être à 1,73 m du sol ; l’oche est à 2,37 m de la cible.'],
      ['Que signifie double out ?', 'La manche doit se terminer par une fléchette dans un double ou dans le bullseye.'],
      ['Que se passe-t-il en cas de bust ?', 'Si vous passez sous zéro, s’il vous reste 1 ou si vous atteignez zéro sans double, la volée est annulée et votre score reste le même qu’avant.'],
      ['Quel est le score maximum en trois fléchettes ?', '180, soit trois triples 20.']],
    more: 'Pour aller plus loin', links: [['/darts-punkte-rechner/', 'Compteur de points'], ['/checkout-rechner/', 'Table des checkouts de 170 à 2'], ['/darts-wm-spielplan/', 'Programme des Mondiaux'], ['/darts-tippspiel/', 'Pronostics gratuits']]
  },

  // Seite Darts-Tipps (scripts/tipps.mjs).
  tipps: {
    url: '/fr/conseils-flechettes/', crumb: 'Conseils fléchettes', home: 'Accueil',
    title: 'Conseils fléchettes pour débuter : position, prise, lancer',
    desc: 'Progressez aux fléchettes : position, prise, technique de lancer et visée pour débutants, plus des exercices comme le Bob’s 27 et un plan d’entraînement.',
    h1: 'Conseils fléchettes : <span>progresser</span>', intro: 'Des bases au plan d’entraînement : touchez plus souvent le triple 20 et finissez avec assurance.',
    s: [
      ['#', 'Pour les débutants'],
      ['La bonne position', 'Placez-vous à l’oche avec le pied du côté du bras lanceur devant : le pied droit pour les droitiers. La plupart des joueurs se tiennent légèrement de profil, le pied avant orienté à peu près vers la cible. Environ <b>deux tiers du poids</b> reposent sur la jambe avant ; la jambe arrière sert seulement à l’équilibre. Surtout, placez-vous <b>toujours de la même façon</b> : choisissez un repère sur l’oche pour la pointe du pied.'],
      ['La prise', 'Tenez la fléchette <b>sans serrer</b>, un peu comme un stylo, avec trois ou quatre doigts et la pointe légèrement relevée. Serrer jusqu’à en avoir les phalanges blanches fait dévier le lancer. Il n’existe pas de prise parfaite, mais la fléchette doit se trouver <b>au même endroit</b> dans la main à chaque lancer.'],
      ['Le geste', 'C’est presque uniquement l’<b>avant-bras</b> qui bouge. Le coude reste à peu près en place et ne se lève qu’un peu à la fin. Ramenez calmement la fléchette juste devant votre visage, accélérez de façon fluide et lâchez-la. Après le lâcher, la main continue de <b>pointer vers la cible</b> (accompagnement) : ne vous arrêtez pas net et ne poussez pas la fléchette.'],
      ['La visée', 'L’œil, la fléchette et la cible forment une seule ligne. Visez avec votre œil directeur, et pas « le 20 » en général mais <b>le plus petit point possible</b> : un trou précis dans le triple 20. Plus la cible est petite dans votre tête, plus le groupement est serré.'],
      ['La respiration', 'Prenez une respiration calme avant chaque volée. Lancez pendant la <b>pause naturelle</b>, quand la poitrine est immobile, en général à mi-expiration. Ne retenez pas votre souffle jusqu’à l’inconfort. Si vous êtes nerveux, essayez la respiration carrée : 4 secondes d’inspiration, 4 de rétention, 4 d’expiration.'],
      ['Rythme et routine', 'Les bons joueurs font la même chose avant chaque fléchette : placer les pieds, positionner la fléchette, viser, lancer. Cette <b>routine</b> garde votre geste constant sous la pression. Ne précipitez pas vos lancers, mais ne prenez pas non plus tant de temps que vous commencez à trop réfléchir.'],
      ['Le bon matériel', 'Pour débuter, des fléchettes à pointe acier (steel) de <b>21 à 25 grammes</b> sont une bonne fourchette. Accrochez la cible correctement : centre du bullseye à <b>1,73 m</b> du sol, oche à <b>2,37 m</b> de la cible. Un bon éclairage sans ombres compte davantage qu’un jeu de fléchettes hors de prix.'],
      ['Premiers exercices', '<b>Le tour de l’horloge</b> (Around the Clock) : touchez les nombres de 1 à 20 dans l’ordre et terminez au bull, puis uniquement sur les doubles. <b>Objectif 60</b> : comptez dix volées sur le 20 et essayez d’améliorer votre moyenne. Et consacrez quelques minutes par jour à <b>un double préféré</b>, comme le D16 ou le D20.'],
      ['#', 'Pour les joueurs confirmés'],
      ['Un scoring régulier', 'Mesurez régulièrement votre <b>moyenne sur trois fléchettes</b>, par exemple sur 20 volées au triple 20, et notez-la. Si une fléchette bouche le triple 20, passez au <b>triple 19</b> plutôt que de disperser votre groupement. Le but n’est pas le 180 occasionnel, mais de rendre vos mauvaises volées moins mauvaises.'],
      ['Travailler les doubles avec le Bob’s 27', 'L’exercice classique pour les doubles : partez de <b>27 points</b> et lancez trois fléchettes sur le double 1, puis le double 2 et ainsi de suite jusqu’au double 20, et enfin le bull. Chaque double touché ajoute sa valeur ; si les trois fléchettes ratent, la valeur du double est retirée. Passez sous zéro et la partie est finie. Notez votre score pour voir si votre <b>pourcentage de finish</b> progresse.'],
      ['Apprendre les chemins de finish', 'Les pros ne calculent pas, ils <b>connaissent</b> les chemins. Apprenez les finishs courants à partir de 170, par exemple avec notre <a href="/checkout-rechner/">table des checkouts</a>. Retenez aussi les scores impossibles à terminer en trois fléchettes : 169, 168, 166, 165, 163, 162 et 159.'],
      ['Bien se placer', 'Si vous ne pouvez pas finir, laissez-vous un <b>double confortable</b>, comme 32 (D16) ou 40 (D20). Les nombres pairs valent mieux que les impairs, car un raté dans le simple laisse encore un double. Le 32 est apprécié parce qu’un raté dans le simple 16 laisse encore D8, puis D4.'],
      ['L’exercice du 121', 'Partez de <b>121</b> et essayez de finir en neuf fléchettes ou moins. Si vous réussissez, passez à 122 ; sinon, restez à 121. Cet exercice travaille exactement ce qui fait gagner des matchs : marquer, se placer et toucher les doubles dans un temps limité.'],
      ['Le mental et la pression', 'Les matchs se gagnent souvent dans la tête. Gardez votre <b>routine</b>, même après une mauvaise volée, et ne pensez qu’à la fléchette suivante. Entraînez-vous volontairement sous pression, par exemple avec des « fléchettes de match » : une seule tentative sur un double avant de tout recommencer.'],
      ['Un plan d’entraînement simple', 'Mieux vaut <b>trois ou quatre séances de 45 à 60 minutes par semaine</b> qu’une seule de trois heures. Exemple : 10 minutes d’échauffement, 20 minutes de scoring, 20 minutes de doubles et de finishs, 10 minutes de match. Arrêtez-vous quand la fatigue arrive : les lancers fatigués installent de mauvaises habitudes. Filmez de temps en temps votre geste de profil.'],
      ['Les erreurs fréquentes', 'Le bras part sur le côté, le haut du corps bouge pendant le lancer, le coude tombe, la prise change d’une fléchette à l’autre ou vous lancez trop vite. Travaillez <b>un seul point à la fois</b> : sinon, trop de choses changent en même temps.']],
    faq: [['Comment progresser rapidement aux fléchettes ?', 'Entraînez-vous régulièrement par séances courtes, gardez toujours la même position et la même prise, et suivez votre moyenne et votre pourcentage de finish pour mesurer vos progrès.'],
      ['Quel poids de fléchette choisir pour débuter ?', 'Des fléchettes à pointe acier entre 20 et 24 grammes sont un bon point de départ. Avant tout, la fléchette doit être agréable en main.'],
      ['Comment respirer en lançant des fléchettes ?', 'Respirez calmement avant la volée et lancez pendant la pause naturelle, quand la poitrine est immobile.'],
      ['Comment s’entraîner sur les doubles ?', 'Avec des exercices comme le Bob’s 27 ou le tour de l’horloge uniquement sur les doubles, plus un double préféré, comme le D16 ou le D20, que vous travaillez souvent.'],
      ['Combien de temps s’entraîner aux fléchettes ?', 'Trois ou quatre séances de 45 à 60 minutes par semaine apportent plus que de rares séances très longues.']],
    more: 'Pour aller plus loin', links: [['/darts-regeln/', 'Les règles des fléchettes'], ['/checkout-rechner/', 'Table des checkouts de 170 à 2'], ['/darts-punkte-rechner/', 'Compteur de points'], ['/darts-tippspiel/', 'Pronostics gratuits']]
  },

  // Newsletter-Seite (scripts/newsletter.mjs).
  newsletter: {
    url: '/fr/newsletter/', crumb: 'Newsletter', home: 'Accueil',
    title: 'Newsletter fléchettes : l’actu de la semaine par e-mail',
    desc: 'Newsletter fléchettes hebdomadaire et gratuite : l’essentiel du Championnat du monde et de la PDC, les rendez-vous à venir et le classement des pronostics.',
    h1: 'Newsletter <span>fléchettes</span>', intro: 'L’actu des fléchettes une fois par semaine dans votre boîte mail, gratuitement et sans publicité pour des bookmakers.',
    get: 'Au programme', items: ['Les grandes infos de la semaine : Championnat du monde, Premier League et tous les grands tournois PDC', 'Les prochains tournois et leurs dates', 'Le dernier classement des pronostics et des idées pour votre propre ligue'],
    formH: 'Inscription gratuite', label: 'Votre adresse e-mail', ph: 'nom@exemple.fr', btn: 'Je m’inscris',
    legal: 'Vous recevrez d’abord un e-mail de confirmation (double opt-in). Chaque numéro contient un lien de désinscription en un clic. Détails dans notre <a href="/datenschutz.html#newsletter">politique de confidentialité (en allemand)</a>.',
    faq: [['À quelle fréquence la newsletter est-elle envoyée ?', 'Une fois par semaine, en général le vendredi. Pendant le Championnat du monde, les joueurs des pronostics peuvent aussi activer des e-mails quotidiens sur chaque journée.'],
      ['La newsletter est-elle payante ?', 'Non, elle est gratuite.'],
      ['Comment se désinscrire ?', 'Chaque numéro contient un lien de désinscription en bas de l’e-mail. Un clic suffit.']],
    share: 'L’actu des fléchettes chaque semaine, gratuitement par e-mail 📬'
  },

  // Navigation (Menü + Untermenüs), Startseiten-Kacheln, Spieler-Übersicht, abgeleitete Seiten Turniere/Weltmeister, WM-Übersicht (scripts/v2.mjs).
  v2: {
    home: '/fr/', pl: '/fr/joueurs/', menu: [
      ['Mondiaux', '/fr/championnat-du-monde-flechettes/', [['Programme', '/fr/programme-championnat-du-monde-flechettes/'], ['Résultats', '/fr/resultats-championnat-du-monde-flechettes/'], ['Tableau', '/fr/tableau-championnat-du-monde-flechettes/'], ['Tirage au sort', '/fr/tirage-championnat-du-monde-flechettes/'], ['Dotation', '/fr/dotation-championnat-du-monde-flechettes/'], ['En direct', '/fr/resultats-en-direct/']]],
      ['En direct', '/fr/resultats-en-direct/', []],
      ['Pronostics', '/fr/pronostics-flechettes/', [['Faire mes pronos', '/fr/pronostics-flechettes/pronostiquer/'], ['Ligue Oche', '/fr/pronostics-flechettes/'], ['Classement', '/fr/pronostics-flechettes/classement/'], ['Créer une ligue', '/fr/pronostics-flechettes/#gruenden']]],
      ['Joueurs', '/fr/joueurs/', [['Tous les joueurs de A à Z', '/fr/joueurs/'], ['Classement PDC', '/fr/classement-pdc/']]],
      ['Actus', '/fr/actualites/', [['Dernières actus', '/fr/actualites/']]],
      ['Tournois', '/fr/tournois-flechettes/', [['Calendrier', '/fr/tournois-flechettes/'], ['Champions du monde', '/fr/champions-du-monde/']]],
      ['Jouer', '/fr/compteur-flechettes/', [['Compteur de points', '/fr/compteur-flechettes/'], ['Table des checkouts', '/fr/calculateur-checkout/'], ['Règles des fléchettes', '/fr/regles-flechettes/'], ['Conseils pour progresser', '/fr/conseils-flechettes/']]],
      ['À propos', '/ueber-uns/', [['Qui sommes-nous (en allemand)', '/ueber-uns/']]]
    ], open: 'Ouvrir le menu', close: 'Fermer le menu', allPl: 'Tous les joueurs', allPlH: 'Tous les <span>joueurs</span>', allPlS: 'Fiches avec classement PDC, gains et parcours aux Mondiaux, classées par pays.',
      rank: 'Classement PDC', prize: 'Gains (2 ans)', wmS: 'Mondiaux 2027', inWm: 'qualifié', notWm: 'non qualifié', out: 'éliminé', alive: 'encore en lice', noRank: 'non classé',
      tiles: 'Tout sur les <span>fléchettes</span>', tilesS: 'Choisissez votre rubrique.', allNews: 'Toutes les actus',
      tileTxt: ['Programme, résultats, tableau, dotation', 'Ligue Oche : pronostics, ligues privées, classement', 'Fiches joueurs et classement PDC', 'Les dernières nouvelles des fléchettes', 'Calendrier et tous les champions du monde', 'Compteur, table des checkouts, règles'],
      tour: ['/fr/tournois-flechettes/', 'Tournois de fléchettes 2026/27 : calendrier PDC et vainqueurs', 'Tous les grands tournois PDC avec leurs dates et les vainqueurs 2026.', 'Calendrier des <span>tournois</span>', 'Tous les grands tournois PDC des prochains mois et les vainqueurs de 2026.'],
      champ: ['/fr/champions-du-monde/', 'Champions du monde PDC de fléchettes : palmarès depuis 1994', 'Tous les champions du monde PDC depuis 1994, les records et les Mondiaux 2027 en chiffres.', 'Champions <span>du monde</span>', 'Tous les champions du monde PDC, les records et les Mondiaux 2027 en chiffres.'],
      plIdx: ['/fr/joueurs/', 'Joueurs de fléchettes de A à Z : fiches, classement PDC', 'Tous les pros des fléchettes avec leur fiche : classement, gains, pays et parcours au Championnat du monde 2027.'],
    // Spieler-Übersicht: Gruppe ohne Land, Zahlenformat Preisgeld
    others: 'Autres', moneyLoc: 'fr-FR',
    // WM-Übersicht /fr/championnat-du-monde-flechettes/: [Titel, Description, H1, Einleitung, Überschrift Spiele-Liste], Name im SportsEvent, Kachel-Texte je Unterseite
    hub: ['Championnat du monde de fléchettes 2027 : programme, résultats', 'Tout sur le Championnat du monde de fléchettes 2027 à l’Ally Pally : programme et horaires, tableau, tirage, dotation et les 64 matchs du 1er tour.', 'Championnat du monde <span>2027</span>', 'Du 11 décembre 2026 au 3 janvier 2027 à l’Alexandra Palace de Londres. En France, en clair sur La chaîne L’Équipe. Choisissez votre rubrique.', 'Tous les matchs du 1er tour'],
    hubName: 'Championnat du monde de fléchettes PDC 2027',
    td: { '/fr/programme-championnat-du-monde-flechettes/': 'Tous les matchs avec leurs horaires', '/fr/resultats-championnat-du-monde-flechettes/': 'Tous les scores par tour, les éliminés', '/fr/tableau-championnat-du-monde-flechettes/': 'Le chemin vers la finale en un coup d’œil', '/fr/tirage-championnat-du-monde-flechettes/': 'Toutes les affiches du 1er tour', '/fr/dotation-championnat-du-monde-flechettes/': 'Jusqu’à 1 million de livres pour le champion', '/fr/resultats-en-direct/': 'Sets et manches en direct' },
    // Ländernamen (Flaggen-Tooltips, Spieler nach Ländern, Liveticker)
    cname: { usa: 'États-Unis', tur: 'Turquie', mac: 'Macao', arg: 'Argentine', por: 'Portugal', rsa: 'Afrique du Sud', eng: 'Angleterre', sco: 'Écosse', wal: 'Pays de Galles', nir: 'Irlande du Nord', irl: 'Irlande', ned: 'Pays-Bas', ger: 'Allemagne', bel: 'Belgique', fra: 'France', aut: 'Autriche', hun: 'Hongrie', ltu: 'Lituanie', esp: 'Espagne', lat: 'Lettonie', pol: 'Pologne', cze: 'Tchéquie', slo: 'Slovénie', swe: 'Suède', sui: 'Suisse', aus: 'Australie', nzl: 'Nouvelle-Zélande', can: 'Canada', jpn: 'Japon', chn: 'Chine', hkg: 'Hong Kong', ind: 'Inde', phi: 'Philippines', ken: 'Kenya' }
  },

  // Fußzeilen-Link zur App (die App ist deutsch).
  appFoot: 'Appli (en allemand)',

  // Texte der Browser-Skripte (werden beim Bauen eingesetzt).
  client: {
    // Liveticker (live.js)
    live: { tz: 'Europe/Paris', loc: 'fr-FR', upN: 'À suivre', nowH: 'En cours', live: 'EN DIRECT', kick: 'Début', kickCa: 'Début vers', done: 'Terminé', det: 'Détails', detH: 'Statistiques du match', setLog: 'Set par set', stAvg: 'Moyenne (3 fléchettes)', st180: '180', st140: '140+', st100: '100+', stCo: 'Finish %', stHi: 'Meilleur finish', stWait: 'Les statistiques sont en cours de chargement, revenez un peu plus tard.', stNone: 'Pas de statistiques disponibles pour ce match.', next: 'Plus tard', sets: 'Sets', legs: 'Manches dans le set ', upd: 'Mis à jour ', none: 'Le direct commence le vendredi 11 décembre à 20 h (heure de Paris) avec la soirée d’ouverture à l’Alexandra Palace. Vous verrez alors ici tous les matchs du jour avec le score en direct et les résultats, la page se met à jour toute seule.', noDay: 'Pas de matchs ce jour-là.', err: 'Impossible de charger les scores pour le moment. Nouvel essai dans 30 secondes.', session: 'Session', uhr: '', today: 'Aujourd’hui', bo: 'Best of', sched: '/fr/programme-championnat-du-monde-flechettes/', schedT: 'Programme complet', tipp: '/fr/pronostics-flechettes/', rankL: '/fr/pronostics-flechettes/classement/', tippT: 'Faire mes pronos', rankH: 'Pronostics en direct : <span>top 10</span>', rankP: 'pts', rankA: 'Classement complet', rankE: 'Le classement se remplit dès que les premiers matchs sont terminés.', rankU: 'Mis à jour automatiquement après chaque résultat.' },
    // Gesamttabelle Tippspiel (tabelle.js)
    tabelle: { loc: 'fr-FR', err: 'Impossible de charger le classement.', retry: 'Impossible de charger le classement pour le moment. Nouvel essai dans une minute.', tour: 'Tournoi', pts: 'points', overall: 'Général', search: 'Chercher un joueur…', players: n => `${n} joueurs`, from: 'toutes ligues confondues', me: (r, p) => `Vous êtes <b>${r === 1 ? '1er' : r + 'e'}</b> avec ${p} points`, at: t => `mis à jour ${t}`, rank: 'Rang', player: 'Joueur', exact: 'Exacts', exactT: 'Scores exacts', win: 'Vainq.', winT: 'Bon vainqueur', bonus: 'Bonus', tips: 'Pronos', you: 'Vous', none: 'Aucun joueur à ce nom.', empty: 'Aucun joueur dans ce classement pour l’instant.', group: 'Classement' },
    // „App aufs Handy“-Hinweis (pwa.js)
    pwa: { title: 'Darts aktuell en appli', sub: 'Gratuit · direct et pronostics', btn: 'Installer l’appli', close: 'Fermer', foot: '📲 Installer l’appli',
      iosH: 'Ajouter l’appli à votre iPhone', ios1: 'Touchez l’icône Partager en bas (ou en haut)', ios2: 'Choisissez « Sur l’écran d’accueil » (faites défiler un peu si besoin)', ios3: 'Touchez « Ajouter » en haut à droite, c’est fait !',
      gH: 'Ajouter l’appli à votre téléphone', g1: 'Ouvrez le menu du navigateur (⋮ ou ☰)', g2: 'Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil »', g3: 'Confirmez : l’icône Darts aktuell est maintenant sur votre téléphone', ok: 'Compris', done: 'Installée ✓',
      inH: 'Ouvrez d’abord dans Safari', in1: 'Vous êtes dans une appli (Google, Instagram, TikTok…) qui ne propose pas « Sur l’écran d’accueil ».', in2: 'Touchez ⋯ ou l’icône Partager et choisissez « Ouvrir dans Safari » (ou « Ouvrir dans le navigateur »)', in3: 'Dans Safari : icône Partager → « Sur l’écran d’accueil » → « Ajouter »', copy: 'Copier le lien', copied: 'Lien copié, collez-le dans Safari ✓' },
    // Newsletter-Formular: Rückmeldungen (nl.js)
    nl: { wait: 'Un instant…', sent: 'Presque fini : nous vous avons envoyé un e-mail. Cliquez sur « Confirmer l’inscription » dans ce message.', already: 'Vous êtes déjà inscrit, merci !', bad: 'Veuillez saisir une adresse e-mail valide.', rate: 'Trop de tentatives, veuillez réessayer plus tard.', err: 'Cela n’a pas fonctionné. Veuillez réessayer dans un instant.', confirmed: '✅ Merci ! Votre inscription est confirmée. Vous recevrez la prochaine newsletter.', unsubbed: 'Vous êtes désinscrit et ne recevrez plus la newsletter.', badlink: 'Ce lien n’est pas valide ou a expiré.' },
    // Punkte-Rechner: Sprachansage (D/T = Double/Treble, vl = Stimme), Profile & Statistik, Statistik-Gruppen, Zahlenformat (app.js)
    hsay: { D: 'Double ', T: 'Triple ', bull: 'Bullseye', miss: 'Pas de score', vl: 'fr-FR' },
    prof: {guest:'Invité',newP:'+ Nouveau joueur…',askName:'Nom du nouveau joueur :',title:'Mes statistiques',intro:'Créez un joueur et sélectionnez-le dans le compteur ci-dessus. Chaque volée est enregistrée : même après une semaine de pause, vos chiffres sont toujours là.',none:'Aucun joueur créé pour l’instant.',create:'Créer un joueur',namePh:'Votre nom',period:'Période',p:{g1:'Dernière partie',g2:'Avant-dernière',g3:'3e dernière partie',today:'Aujourd’hui',d7:'7 jours',d30:'30 jours',all:'Depuis le début'},sum:(g,v,l)=>`${g} ${g===1?'partie':'parties'} · ${l} ${l===1?'manche':'manches'} · ${v} ${v===1?'volée':'volées'}`,same:'Toutes vos fléchettes tombent dans cette période, d’où des chiffres identiques à « Depuis le début ». Chaque manche compte comme une partie distincte.',avg:'Moyenne (3 fléchettes)',f9:'Moyenne des 9 premières',co:'Taux de finish',hiS:'Meilleure volée',hiCo:'Meilleur finish',best:'Meilleure manche',legs:'Manches gagnées',dpl:'Fléchettes par manche',m180:'180',t140:'140+',t100:'100+',t60:'60+',trV:'Volées avec un triple',trR:'Taux de triples',busts:'Busts',favD:'Double préféré',favT:'Triple le plus touché',visits:'Volées',darts:'Fléchettes',trend:'Moyenne des dernières parties',dist:'Répartition des scores',ach:'Succès',lastPlay:d=>d===0?'Dernière partie : aujourd’hui':d===1?'Dernière partie : hier':`Dernière partie : il y a ${d} jours`,coNote:'Taux calculé uniquement avec les fléchettes saisies sur la cible ou le pavé numérique',noData:'Pas encore de fléchettes sur cette période. Sélectionnez le joueur dans le compteur ci-dessus et lancez.',rename:'Renommer',del:'Supprimer',delQ:n=>`Supprimer le joueur « ${n} » et toutes ses statistiques ?`,exp:'Enregistrer une sauvegarde',imp:'Charger une sauvegarde',impOk:'Sauvegarde chargée.',bakT:'Sauvegarde',bakLast:d=>`Dernière sauvegarde le ${d}`,bakNever:'Aucune sauvegarde pour l’instant, mieux vaut en faire une maintenant.',bakDone:n=>`Enregistrée sous « ${n} » (en général dans le dossier Téléchargements). Sur un autre appareil, ouvrez-la simplement avec « Charger une sauvegarde ».`,bakCopied:'Téléchargement impossible : la sauvegarde a été copiée dans le presse-papiers.',impCnt:(p,v)=>`${p} nouveaux joueurs et ${v} nouvelles volées ajoutés.`,impSame:'Cette sauvegarde est déjà entièrement dans ce navigateur : rien de nouveau à ajouter.',impBad:'Ce fichier n’est pas une sauvegarde valide.',backup:'Vos statistiques sont enregistrées uniquement dans ce navigateur. Téléchargez une sauvegarde de temps en temps : elle permet aussi de passer à un autre appareil.',vsBefore:(a,b)=>`7 derniers jours : ${a}, avant : ${b}`,ins:{f9:d=>d>=0?`Départs solides : vos 9 premières fléchettes sont ${d.toFixed(1).replace('.', ',')} au-dessus de votre moyenne.`:`Vous perdez des points en début de manche : vos 9 premières fléchettes sont ${(-d).toFixed(1).replace('.', ',')} sous votre moyenne.`,co:q=>q<25?`L’entraînement aux doubles paiera : seulement ${q.toFixed(0)} % de vos fléchettes sur un double touchent.`:`Précis sur les doubles : ${q.toFixed(0)} % de vos fléchettes sur un double touchent.`,pause:(d,a,b)=>`Après ${d} jours de pause : ${a} de moyenne lors de votre dernière partie, ${b} avant.`},A:{first180:'Premier 180',ton:'Finish de 100+',bull:'Finish au bull',big:'Finish à 170',leg15:'Manche en 15 fléchettes',leg12:'Manche en 12 fléchettes',avg60:'Partie à 60+ de moyenne',avg80:'Partie à 80+ de moyenne',legs50:'50 manches gagnées',streak:'Joué 5 jours'}},
    profGroups: ['Scoring', 'Finish', 'Triples et volume'],
    loc: 'fr-FR'
  }
};
