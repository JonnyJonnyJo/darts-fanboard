// Español (Spanisch) – ALLE Texte und Adressen der /es/-Seiten von dartsaktuell.com.
// Anleitung für die Übersetzung: docs/UEBERSETZUNG-ES-FR.md
// Jeder Block mit der TODO-Markierung im Kommentar darüber ist noch eine englische Kopie: übersetzen, dann die Markierung löschen.
// NICHT ändern: Schlüssel (links vom Doppelpunkt), Platzhalter wie {0} oder ${n}, Funktionsköpfe (a, b) =>, HTML-Tags, Adressen in paths/base
// (die sind schon in der Zielsprache und mit dem Build abgestimmt). Bei tpl-Paaren NUR den rechten Text übersetzen.

// Adressen: deutsche Adresse → Adresse in dieser Sprache (SEO: fertig, nicht mehr ändern – sonst brechen Links/hreflang)
const paths = {
  '/': '/es/',
  '/darts-wm-ergebnisse/': '/es/resultados-mundial-dardos/',
  '/darts-tipps/': '/es/consejos-dardos/',
  '/darts-tippspiel/tippabgabe/': '/es/pronosticos-dardos/pronosticar/',
  '/news/': '/es/noticias/',
  '/darts-wm-spielplan/': '/es/calendario-mundial-dardos/',
  '/darts-tippspiel/': '/es/pronosticos-dardos/',
  '/darts-tippspiel/tabelle/': '/es/pronosticos-dardos/clasificacion/',
  '/darts-punkte-rechner/': '/es/marcador-dardos/',
  '/checkout-rechner/': '/es/calculadora-checkout/',
  '/pdc-weltrangliste/': '/es/clasificacion-pdc/',
  '/liveticker/': '/es/resultados-en-directo/',
  '/darts-regeln/': '/es/reglas-dardos/',
  '/newsletter/': '/es/boletin/',
  '/darts-wm-auslosung/': '/es/sorteo-mundial-dardos/',
  '/darts-wm-turnierbaum/': '/es/cuadro-mundial-dardos/',
  '/darts-wm-turnierbaum/viertel-1/': '/es/cuadro-mundial-dardos/cuarto-1/',
  '/darts-wm-turnierbaum/viertel-2/': '/es/cuadro-mundial-dardos/cuarto-2/',
  '/darts-wm-turnierbaum/viertel-3/': '/es/cuadro-mundial-dardos/cuarto-3/',
  '/darts-wm-turnierbaum/viertel-4/': '/es/cuadro-mundial-dardos/cuarto-4/',
  '/darts-wm-turnierbaum/halbfinale-finale/': '/es/cuadro-mundial-dardos/semifinales-final/',
  '/darts-wm-preisgeld/': '/es/premios-mundial-dardos/'
};
// Adress-Stämme: Finish-Seiten (co), Spieler (pl), WM-Übersicht + Spielseiten (wm), Abmeldung Erinnerung (unsub), Turniere (tour), Weltmeister (champ)
const base = {'co':'/es/calculadora-checkout/', 'pl':'/es/jugadores/', 'wm':'/es/mundial-dardos/', 'unsub':'/es/darse-de-baja/', 'tour':'/es/torneos-dardos/', 'champ':'/es/campeones-del-mundo/'};

export default {
  // Sprache, Zeitzone, Zahlenformat, Währung (Preis-Angabe im Tippspiel = kostenlos)
  code: 'es', html: 'es', locale: 'es-ES', og: 'es_ES', tz: 'Europe/Madrid', name: 'Español', label: 'ES', currency: 'EUR',
  paths, base,
  // Runden, Bonusfragen, Turniernamen aus der Datenbank (links deutsch = Schlüssel, rechts Anzeige).
  rt: { '1. Runde': 'Primera ronda', '2. Runde': 'Segunda ronda', '3. Runde': 'Tercera ronda', 'Achtelfinale': 'Octavos de final', 'Viertelfinale': 'Cuartos de final', 'Halbfinale': 'Semifinal', 'Finale': 'Final', 'Weltmeister': 'Campeón del mundo',
    'Abend 1': 'Jornada 1', 'Abend 2': 'Jornada 2', 'Abend 3': 'Jornada 3', 'Abend 4': 'Jornada 4', 'Abend 5': 'Jornada 5', 'Abend 6': 'Jornada 6', 'Abend 7': 'Jornada 7', 'Abend 8': 'Jornada 8', 'Abend 9': 'Jornada 9', 'Abend 10': 'Jornada 10', 'Abend 11': 'Jornada 11', 'Abend 12': 'Jornada 12', 'Abend 13': 'Jornada 13', 'Abend 14': 'Jornada 14', 'Abend 15': 'Jornada 15', 'Abend 16': 'Jornada 16', 'Abend 17': 'Jornada 17', 'Play-offs': 'Play-offs', 'Gruppenphase': 'Fase de grupos',
    'Wer wird Weltmeister?': '¿Quién será campeón del mundo?', 'Wer gewinnt das Bahrain Darts Masters?': '¿Quién ganará el Bahrain Darts Masters?', 'Wer gewinnt das Dubai Darts Masters?': '¿Quién ganará el Dubai Darts Masters?', 'Wer gewinnt die World Masters 2027?': '¿Quién ganará el World Masters 2027?', 'Wer gewinnt die Premier League 2027?': '¿Quién ganará la Premier League 2027?', 'Wer ist nach der Ligaphase Tabellenerster?': '¿Quién será líder al acabar la fase de liga?',
    'Wer wird Vize-Weltmeister?': '¿Quién será subcampeón?', 'Wie weit kommt Titelverteidiger Luke Littler?': '¿Hasta dónde llegará el vigente campeón Luke Littler?', 'Wie weit kommt der beste deutsche Spieler?': '¿Hasta dónde llegará el mejor jugador alemán?', 'Wie viele 9-Darter fallen im ganzen Turnier?': '¿Cuántos nueve dardos (9-darters) habrá en todo el torneo?',
    'WM-Auslosung': 'Sorteo del Mundial', '17:30 Uhr': '17:30 h', 'Darts-WM 2027': 'Mundial de Dardos 2027', 'Europameisterschaft': 'Campeonato de Europa', 'Start in Glasgow, Finale in London': 'Arranca en Glasgow, final en Londres', 'Darts-WM': 'Mundial de Dardos', 'WM 2026': 'Mundial 2026', 'WM 2027': 'Mundial 2027',
    // Orte im Turnierkalender (events.location)
    'Alexandra Palace, London': 'Alexandra Palace, Londres', 'Frankfurt': 'Fráncfort', 'Salzburg': 'Salzburgo', 'Amsterdam': 'Ámsterdam' },

  // Tippspiel-App (tippspiel.js, Block /*W*/): alle Texte der Oche-Liga. cfg.nameKey: Datenbank-Spalte für Turniernamen (name_en, bis es eine eigene Spalte gibt).
  ocheW: {
   "cfg": {
    "lang": "es",
    "locale": "es-ES",
    "tz": "Europe/Madrid",
    "base": "/es/pronosticos-dardos/",
    "nameKey": "name_en"
   },
   "unitSets": "sets",
   "unitLegs": "legs",
   "live": "en directo", "locked": "Pronósticos cerrados",
   "from": "desde {0}",
   "ended": "terminado",
   "clock": "{0}",
   "bestOf": "al mejor de {0} {1}",
   "overall": "Clasificación general",
   "allPlayers": "Todos los jugadores",
   "group": "Liga",
   "viewLabel": "Clasificación",
   "tabs": {
    "start": "Inicio",
    "tipp": "Pronosticar",
    "tabelle": "Tabla",
    "runden": "Ligas",
    "konto": "Perfil",
    "regeln": "Reglas"
   },
   "joinTitle": "Juega gratis",
   "joinText": "Entrar lleva diez segundos. Sin contraseña, sin apuestas, sin anuncios.",
   "google": "Entrar con Google",
   "apple": "Entrar con Apple",
   "emailBtn": "Entrar con email",
   "signIn": "Entrar",
   "dlgTitle": "Entra y juega",
   "dlgSub": "Una sola cuenta para tus pronósticos, la clasificación y tus ligas.",
   "or": "o recibe un enlace de acceso por email",
   "emailLabel": "Correo electrónico",
   "emailPh": "nombre@ejemplo.com",
   "sendLink": "Enviar enlace de acceso",
   "sending": "Enviando…",
   "legal": "No necesitas contraseña. Al entrar aceptas las <a href=\"/teilnahmebedingungen.html\">condiciones de participación</a> y la <a href=\"/datenschutz.html\">política de privacidad</a> (ambas en alemán).",
   "sentTitle": "Revisa tu correo",
   "sentText": "El enlace de acceso va de camino a <b>{0}</b>. Ábrelo en este dispositivo y entrarás directamente.",
   "sentAgain": "Usar otra dirección",
   "close": "Cerrar",
   "linkFail": "No se pudo enviar el enlace: {0}",
   "oauthFail": "No se pudo iniciar sesión: {0}",
   "nameTitle": "¿Con qué nombre quieres aparecer en la clasificación?",
   "nameSub": "Todos los jugadores verán tu nombre. Puedes cambiarlo más adelante.",
   "namePh": "p. ej. Triple20Toni",
   "nameSave": "¡Vamos!",
   "nameBanner": "Ya casi está: elige tu nombre de jugador.",
   "nameBtn": "Elegir nombre",
   "nameTaken": "Ese nombre ya está en uso. Prueba con otro.",
   "error": "Error: {0}",
   "demoLabel": "Tu nombre de jugador",
   "demoBtn": "Participar",
   "needLoginTip": "Entra y tu pronóstico contará.",
   "needName": "Elige tu nombre de jugador y tu pronóstico contará.",
   "inviteMsg": "Te han invitado a la liga <b>{0}</b> ({1} jugadores). Entra y te añadimos automáticamente.",
   "joined": "Ya estás en la liga \"{0}\".",
   "hello": "Hola, {0}",
   "rankL": "Puesto",
   "ofN": "de {0}",
   "pointsL": "Puntos",
   "exactL": "Exactos",
   "openL": "Pendientes",
   "rank": "#{0}",
   "missing": [
    "Te falta 1 pronóstico",
    "Te faltan {0} pronósticos"
   ],
   "tipNow": "Pronosticar ya",
   "noOpen": "Ahora mismo no hay ningún partido abierto para pronosticar.",
   "relDays": "en {0} días",
   "relHours": "en {0} h {1} min",
   "relMin": "en {0} min",
   "shareRank": "Compartir mi puesto",
   "signOut": "Cerrar sesión",
   "changeName": "Cambiar nombre",
   "soon": "Los partidos de {0} se añadirán en cuanto se publique el calendario (comienzo del torneo: {1}). Después pronosticas aquí jornada a jornada: resultado exacto 4 puntos, a uno 3, ganador correcto 2.",
   "noBonus": "Este torneo no tiene preguntas extra.",
   "progress": "{0} de {1} pronosticados",
   "dayDone": "Jornada terminada",
   "tapHint": "Elige el resultado que esperas en cada partido y pulsa «Guardar pronósticos» abajo. Puedes cambiarlos hasta el cierre (inicio de la sesión).",
   "wins": "gana {0}",
   "yourTip": "Tu pronóstico",
   "noTip": "Sin pronóstico",
   "nextDay": "Ir a {0}",
   "lockAt": "Cierre: {0}",
   "invT": "Con amigos se pronostica mejor",
   "invS": "Invita a tus amigos a tu liga «{0}» y descubre quién sabe más de dardos.",
   "invS0": "Invita a tus amigos: con tu propia liga tienes tu propia clasificación. Gratis.",
   "invNew": "Crear una liga",
   "invLater": "Más tarde",
   "invGen": "Estoy jugando a los pronósticos del Mundial de Dardos 2027 en la Liga Oche, gratis. Únete:",
   "tipSaved": "Pronóstico guardado: {0} {1}-{2} {3}",
   "tipFail": "Pronóstico no guardado: {0}",
   "stSaved": "Guardado", "stSaving": "Guardando…", "stErr": "No guardado: vuelve a guardar", "stNone": "Sin pronóstico", "stDraft": "Anotado: se guarda al entrar",
   "sumAll": "Los {0} pronósticos están guardados", "sumSome": "{0} de {1} pronósticos guardados", "checkBtn": "Comprobar pronósticos guardados", "checking": "Comprobando…", "checkOk": "Comprobado a las {0}: tus {1} pronósticos están guardados en el servidor.", "checkMiss": "Comprobado a las {0}: {1} pronósticos guardados, faltan {2}.", "checkFail": "No se pudo comprobar: {0}",
   "stPend": "Aún sin guardar", "saveBtn": "Guardar pronósticos", "saveBtnN": "Guardar {0} pronósticos", "saveBtn1": "Guardar 1 pronóstico", "pendN": "{0} pronósticos sin guardar", "pend1": "1 pronóstico sin guardar", "savingAll": "Guardando…", "savedAll": "{0} pronósticos guardados ✓", "saved1": "1 pronóstico guardado ✓", "saveFail": "No se pudo guardar: {0}. Pulsa otra vez «Guardar pronósticos».", "leaveWarn": "Tienes pronósticos sin guardar.", "pendHint": "Elige primero tus resultados y luego pulsa «Guardar pronósticos» abajo.",
   "loadFail": "No se pudieron cargar los datos: {0}",
   "ovIntro": "Aquí ves los pronósticos de todos. Se hacen visibles en cuanto empieza cada partido.",
   "ovNote": "Los pronósticos se ven al empezar cada partido.",
   "top50": "top 50",
   "player": "Jugador",
   "pts": "Pts",
   "noTipsDay": "Todavía no hay pronósticos para este día.",
   "legend": [
    "exacto",
    "a uno",
    "ganador",
    "fallo"
   ],
   "noPlayers": "Aún no hay jugadores. ¡Sé el primero!",
   "nPlayers": "{0} jugadores",
   "lastDay": "última jornada: {0}",
   "thRank": "#",
   "thDay": "Día",
   "thDayT": "Puntos en la última jornada",
   "thWins": "Vict.",
   "thWinsT": "Jornadas ganadas",
   "thExact": "Exactos",
   "thExactT": "Resultados exactos",
   "thBonus": "Extra",
   "thPoints": "Puntos",
   "up": "sube {0} puestos",
   "down": "baja {0} puestos",
   "you": "Tú",
   "choose": "Elige",
   "chooseNum": "Elige un número",
   "choosePlayer": "Elige un jugador",
   "answer": "Respuesta: {0}",
   "qPts": "{0} pts",
   "closes": "Cierra {0}",
   "closed": "Cerrada",
   "saveFail": "No se pudo guardar: {0}",
   "demoNo": "No disponible en el modo demo.",
   "groupsDown": "Las ligas no están disponibles en este momento.",
   "groupsIntro": "Tu propia clasificación con amigos, familia, compañeros de trabajo o tu club: crea una liga, comparte el enlace por WhatsApp y listo. Todos juegan igual, pero la tabla y los pronósticos muestran solo tu liga.",
   "gMembers": "{0} jugadores",
   "gInvite": "Invitar",
   "gCopy": "Copiar enlace",
   "gTable": "Clasificación",
   "gLeave": "Salir",
   "gNew": "Crear una liga nueva",
   "gNewPh": "p. ej. Peña Dardera del Bar Manolo",
   "gJoin": "¿Te han invitado?",
   "gJoinPh": "Código o enlace",
   "gJoinBtn": "Unirme",
   "gLeaveQ": "Tus pronósticos se conservan. Puedes volver a unirte más tarde con el código.",
   "gLeft": "Has salido de la liga.",
   "copied": "Enlace de invitación copiado. Ahora pégalo, por ejemplo, en WhatsApp.",
   "sharePrompt": "Comparte este enlace:",
   "rulesFoot": "Gratis, sin apuestas y sin premios. <a href=\"/teilnahmebedingungen.html\">Condiciones (en alemán)</a>",
   "remindLabel": "<b>Emails de pronósticos</b>: cada mañana de torneo, tus puntos, el ganador del día en tus ligas y un aviso si te faltan pronósticos",
   "remindOn": "Emails de pronósticos activados: cada mañana de torneo recibirás el resumen de la jornada.",
   "remindOff": "Emails de pronósticos desactivados.",
   "dayHead": "Mejores pronosticadores del {0}",
   "dayLine": "{0} jugadores, {1} partidos",
   "pts": "pts",
   "accTitle": "Tu cuenta",
   "accName": "Nombre de jugador",
   "accMail": "Has entrado con",
   "accRename": "Cambiar",
   "accRenamed": "Nombre de jugador cambiado.",
   "shareHead": "MI PUESTO EN LA LIGA OCHE",
   "shareFoot": "{0} · web no oficial de aficionados",
   "shareText": "Voy {0}.º de {1} en la Liga Oche ({2}). ¡Únete!",
   "shareOf": "de {0} jugadores",
   "sharePts": "{0} puntos",
   "shareSub": "{0} resultados exactos · {1} puntos extra",
   "shareCta": "Juega en: dartsaktuell.com/es/pronosticos-dardos",
   "shareFile": "mi-puesto-pronosticos-dardos.png",
   "shareTipsBtn": "Compartir mis pronósticos como imagen",
   "shareTipsHead": "MIS PRONÓSTICOS DEL MUNDIAL",
   "shareTipsText": "Mis pronósticos para {0}. ¿Me superas? Únete:",
   "shareTipsFile": "mis-pronosticos-dardos.png",
   "shareSaved": "Imagen guardada. Ahora compártela, por ejemplo, en WhatsApp o Instagram.",
   "invite": "Juega conmigo a los pronósticos de dardos en nuestra liga \"{0}\" de la Liga Oche: Mundial, Premier League y más, gratis:",
   "inviteTitle": "Liga Oche",
   "linkExpired": "El enlace de acceso ha caducado o ya se ha usado. Pide uno nuevo.",
   "authFail": "No se pudo iniciar sesión: {0}",
   "homeTop": "Clasificación",
   "homeAll": "Clasificación completa",
   "homeGo": "Seguir pronosticando",
   "homeEmpty": "La clasificación aún está vacía. ¡Hazte con el primer puesto!",
   "homeJoined": "Ya hay {0} jugadores dentro. La clasificación arranca con el primer partido.",
   "rules": [
    "<b>4 puntos</b>: resultado exacto en sets o legs (pronóstico 3-1, resultado 3-1)",
    "<b>3 puntos</b>: ganador correcto y diferencia a solo uno (pronóstico 3-1, resultado 3-2 o 3-0)",
    "<b>2 puntos</b>: ganador correcto (pronóstico 3-0, resultado 3-2)",
    "<b>0 puntos</b>: ganador equivocado",
    "<b>Preguntas extra</b>: los puntos que se indican; cada pregunta muestra su plazo (normalmente el inicio del torneo)",
    "<b>Cierre</b>: el inicio de la sesión en la que se juega el partido (la hora aparece encima de cada bloque). A partir de ahí se ven todos los pronósticos.",
    "<b>Desempate</b>: gana quien tenga más resultados exactos",
    "<b>Ganador del día</b>: quien sume más puntos en una jornada del torneo",
    "<b>Torneos</b>: cada torneo tiene su propia clasificación y la general los suma todos. Tus ligas cuentan para todos los torneos."
   ],
   "ctxTour": "Torneo",
   "ctxMe": "#{0}, {1} puntos",
   "stepsTitle": "Así funciona la Liga Oche",
   "todo": "Lo próximo",
   "steps": [
    [
     "Elige el resultado",
     "Un toque por partido, por ejemplo 3-1. Puedes cambiarlo hasta el cierre (inicio de la sesión)."
    ],
    [
     "Suma puntos",
     "4 puntos por el resultado exacto, 3 si fallas por uno, 2 por el ganador correcto."
    ],
    [
     "Gana a tus amigos",
     "Crea una liga y comparte el enlace por WhatsApp. Tu liga tiene su propia clasificación."
    ]
   ],
   "tkTips": "Pronósticos para {0}",
   "lockIn": "cierra {0}",
   "allTippedDay": "Todo pronosticado. Puedes cambiarlo hasta el cierre (inicio de cada sesión).",
   "tkEdit": "Ver",
   "tkBonus": "Preguntas extra",
   "tkBonusOpen": [
    "1 pregunta pendiente",
    "{0} preguntas pendientes"
   ],
   "tkBonusDone": "Todas respondidas.",
   "tkBonusBtn": "Responder",
   "bonusChip": "Extra",
   "bonusHint": "Elige tu respuesta. Se guarda al momento y cuenta al final del torneo.",
   "bonusSavedOne": "Respuesta guardada.",
   "tkLeague": "Tu propia liga",
   "tkLeagueText": "Crea una liga para tu club de dardos, tu oficina o tu familia e invita a la gente con un enlace.",
   "tkLeagueBtn": "Crear una liga",
   "dayWinner": "Ganador del día: {0} con {1} puntos",
   "miniAll": "Clasificación completa",
   "tmAll": "General",
   "tmDay": "Jornada",
   "others": "Pronósticos de todos ({0})",
   "rulesTitle": "Reglas",
   "tapHintOut": "Empieza a pronosticar sin más. Recordamos tus pronósticos y después entras para guardarlos.",
   "draftN": [
    "1 pronóstico anotado",
    "{0} pronósticos anotados"
   ],
   "draftBtn": "Entrar y guardar",
   "draftFirst": "Tu pronóstico está anotado. Entra para que cuente.",
   "draftFlushed": [
    "Tu pronóstico anotado se ha guardado.",
    "Tus {0} pronósticos anotados se han guardado."
   ],
   "gNewSub": "Para tu club de dardos, la oficina, la familia o el equipo del bar. Lleva diez segundos.",
   "gJoinHint": "El código o el enlace te lo da la persona que te invitó.",
   "gCodeBad": "Ese código no es válido. Tiene ocho caracteres.",
   "gWhy": [
    "Una clasificación solo para tu liga",
    "Los pronósticos de todos, en cuanto empieza el partido",
    "Vale para todos los torneos: pronosticas una sola vez"
   ],
   "gRank": "#{0} de {1}",
   "gLeader": "Líder: {0} con {1} puntos",
   "gAlone": "Por ahora estás solo. Invita a tu gente.",
   "gActive": "Clasificación activa",
   "gwTitle": "Crear una liga",
   "gwSub": "Ponle nombre a tu liga. En el siguiente paso tendrás el enlace de invitación.",
   "gwLabel": "Nombre de la liga",
   "gwSugg": [
    "Club de dardos",
    "Equipo del bar",
    "Oficina",
    "Familia"
   ],
   "gwNext": "Siguiente",
   "gwCreate": "Crear liga",
   "gwGuest": "Todavía no has entrado. En el siguiente paso inicias sesión y creamos la liga automáticamente.",
   "gwPending": "Casi listo: entra y creamos «{0}».",
   "gdTitleNew": "«{0}» está lista",
   "gdTitleInvite": "Invitar a «{0}»",
   "gdTitleJoined": "Ya estás dentro: {0}",
   "gdSub": "Envía el enlace a tu gente. Quien lo abra y entre se une a la liga automáticamente.",
   "gdSubJoined": "En esta liga hay {0} jugadores. Tus pronósticos cuentan aquí y en la clasificación general.",
   "gdWa": "Invitar por WhatsApp",
   "gdShare": "Compartir de otra forma",
   "gdLink": "Enlace de invitación",
   "gdCode": "O pasa el código: {0}",
   "gdDone": "Ir a la clasificación de la liga",
   "gdCopied": "Copiado",
   "gdAlso": "Invita tú también",
   "gLeaveTitle": "¿Salir de «{0}»?",
   "gCancel": "Cancelar",
   "invEyebrow": "Invitación a una liga",
   "invText": "Ya hay {0} jugadores dentro. Entra y te añadimos automáticamente.",
   "invBad": "Esta invitación ya no es válida."
  },

  // Startseiten-Vorlage index.html: [deutscher Originaltext (NICHT ändern, muss exakt passen), Übersetzung].
  tpl: [
    ['<html lang="de">', '<html lang="es">'],
    ['<meta property="og:locale" content="de_DE">', '<meta property="og:locale" content="es_ES">'],
    ['"inLanguage":"de-DE"', '"inLanguage":"es-ES"'],
    ['content="Darts aktuell – News, WM-Spielplan und Tippspiel"', 'content="Darts aktuell – noticias de dardos, calendario del Mundial y pronósticos"'],
    ['aria-label="Darts aktuell – Startseite"', 'aria-label="Darts aktuell – inicio"'],
    ["this.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')", "this.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')"],
    ["b.setAttribute('aria-label','Menü öffnen')", "b.setAttribute('aria-label','Abrir menú')"],
    ['<a href="/news/">Alle News</a> · <a href="/darts-wm-spielplan/">Darts-WM Spielplan</a> · <a href="/darts-tippspiel/">Darts-Tippspiel</a> · <a href="/checkout-rechner/">Checkout-Rechner</a> · <a href="/darts-punkte-rechner/">Punkte-Rechner</a>', '<a href="/news/">Todas las noticias</a> · <a href="/darts-wm-spielplan/">Calendario del Mundial de Dardos</a> · <a href="/darts-tippspiel/">Pronósticos de dardos</a> · <a href="/checkout-rechner/">Tabla de checkout</a> · <a href="/darts-punkte-rechner/">Marcador de dardos</a>'],
    ['aria-label="Menü öffnen"', 'aria-label="Abrir menú"'],
    ['>Turniere</a>', '>Torneos</a>'], ['>WM-Spielplan</a>', '>Calendario</a>'], ['>Liveticker</a>', '>En directo</a>'], ['>Tippspiel</a>', '>Pronósticos</a>'], ['>Punkte-Rechner</a>', '>Marcador</a>'], ['>Weltrangliste</a>', '>Ranking PDC</a>'], ['>Weltmeister</a>', '>Campeones</a>'],
    ['<h1>Darts-News <span>&amp; WM 2027</span></h1>', '<h1>Noticias de dardos <span>y Mundial 2027</span></h1>'],
    ['Alles rund um die Darts-WM im Ally Pally und die großen PDC-Turniere.', 'Todo sobre el Mundial de Dardos en el Ally Pally y los grandes torneos de la PDC.'],
    ['aria-label="WM kompakt"', 'aria-label="El Mundial en breve"'], ['<h2>WM kompakt</h2>', '<h2>El Mundial en breve</h2>'],
    ['<p id="countLabel">Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.</p>', '<p id="countLabel">¡El Mundial está en marcha! La final, el domingo 3 de enero en el Alexandra Palace.</p>'],
    // Live-Kopf der Startseite (während der WM sichtbar) – war auf EN/NL noch deutsch
    ['<p class="eyebrow">Darts-WM 2027 · Alexandra Palace</p><h2>Live-Ergebnisse <span>&amp; Partien</span></h2>', '<p class="eyebrow">Mundial de Dardos 2027 · Alexandra Palace</p><h2>Resultados en directo <span>y partidos</span></h2>'],
    ['Alle Spiele des Tages mit Zwischenstand in Sätzen und Legs – aktualisiert sich alle 30 Sekunden von selbst.', 'Todos los partidos del día con el marcador en sets y legs, en vivo: se actualiza solo cada 30 segundos.'],
    ['>Zum Liveticker</a>', '>Ver en directo</a>'], ['>Kompletter Spielplan</a> <a class="btn-ghost"', '>Calendario completo</a> <a class="btn-ghost"'],
    ['<small>Tage</small>', '<small>Días</small>'], ['<small>Std</small>', '<small>Horas</small>'], ['<small>Sek</small>', '<small>Seg</small>'],
    ['<li><b>Teilnehmer</b><span>128 Spieler</span></li>', '<li><b>Participantes</b><span>128 jugadores</span></li>'],
    ['<li><b>Eröffnung</b><span>Fr 11.12., 20:00</span></li>', '<li><b>Inauguración</b><span>Vie 11 dic, 20:00 h</span></li>'],
    ['<li><b>Finale</b><span>So 3.1., 21:00</span></li>', '<li><b>Final</b><span>Dom 3 ene, 21:00 h</span></li>'],
    ['<li><b>Titelverteidiger</b>', '<li><b>Vigente campeón</b>'], ['<li><b>Preisgeld</b><span>£5 Mio.</span></li>', '<li><b>Premios</b><span>5 mill. £</span></li>'],
    ['href="#spielplan">Spielplan</a>', 'href="#spielplan">Calendario</a>'], ['href="/darts-tippspiel/">Jetzt tippen</a></div>', 'href="/darts-tippspiel/">Haz tus pronósticos</a></div>'],
    ['>Alle News</a></p>\n</div></section>', '>Todas las noticias</a></p>\n</div></section>'],
    ["class=\"navacc-t\">Anmelden</span>", "class=\"navacc-t\">Entrar</span>"], ["<p class=\"eyebrow\">Oche-Liga, das kostenlose Darts Tippspiel</p>", "<p class=\"eyebrow\">Liga Oche, los pronósticos de dardos gratis</p>"], ["Tipp die Darts-WM. <span>Schlag deine Kumpels.</span>", "Pronostica el Mundial. <span>Gana a tus amigos.</span>"], ["Ein Fingertipp pro Spiel, Punkte für jedes richtige Ergebnis und eine eigene Tabelle für Dartclub, Büro oder Familie.", "Un toque por partido, puntos por cada resultado acertado y una clasificación propia para tu club de dardos, la oficina o la familia."], [">Jetzt mittippen</a>", ">Jugar ahora</a>"], [">Tipprunde gründen</a>", ">Crear una liga</a>"], ["aria-label=\"Anmelden\"", "aria-label=\"Entrar\""],
    ['<h2>Darts-Weltrangliste</h2>', '<h2>Ranking mundial de dardos</h2>'], ['>Alle 128 Spieler →</a>', '>Los 128 jugadores →</a>'],
    [' · PDC Order of Merit nach Preisgeld</p>', ' · Orden de Mérito de la PDC por premios</p>'],
    ['<th class="r">Platz</th><th></th><th>Spieler</th><th class="r">Preisgeld</th>', '<th class="r">Puesto</th><th></th><th>Jugador</th><th class="r">Premios</th>'],
    ['<h2>Turnierkalender</h2>', '<h2>Calendario de torneos</h2>'],
    ['Die nächsten großen PDC-Turniere und wer 2026 die Titel geholt hat.', 'Los próximos grandes torneos de la PDC y quién ganó los títulos en 2026.'],
    ['<h3 class="calh">Als Nächstes</h3>', '<h3 class="calh">Próximamente</h3>'], ['style="margin-top:12px">Alle Termine</button>', 'style="margin-top:12px">Todas las fechas</button>'],
    ['<span id="calSeason">Sieger</span>', '<span id="calSeason">Ganadores</span>'], ['color:var(--soft)">Auswahl</small>', 'color:var(--soft)">selección</small>'],
    ['<th>Turnier</th><th>Sieger</th><th>Finale</th>', '<th>Torneo</th><th>Ganador</th><th>Final</th>'],
    ['<h2>Der Weg zur Sid Waddell Trophy</h2>', '<h2>El camino hacia el trofeo Sid Waddell</h2>'],
    ['Sieben Runden, 36 Sessions, alle Zeiten deutsche Zeit. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Siete rondas y 36 sesiones. Todas las horas en hora peninsular española (en Canarias, una hora menos). Sin partidos del 24 al 26 de diciembre ni en Nochevieja.'],
    ['<h3 class="calh">Paarungen &amp; Ergebnisse</h3>', '<h3 class="calh">Partidos y resultados</h3>'], ['aria-label="Spieltag wählen"', 'aria-label="Elegir día"'],
    ['<h2>Oche-Liga – das Darts-Tippspiel</h2>', '<h2>Liga Oche: el juego de pronósticos de dardos</h2>'],
    ['Kostenlos mittippen wie bei Kicktipp, nur für Darts: jetzt die WM, danach World Series, World Masters und Premier League. Spieltag für Spieltag tippen, Tipps der anderen nach dem Anwurf sehen, Spieltagssieger werden und mit Freunden in der eigenen Tipprunde um die Tabellenspitze kämpfen.', 'Gratis y sin apuestas: ahora el Mundial y después las World Series, el World Masters y la Premier League. Pronostica jornada a jornada, mira los pronósticos de los demás en cuanto empieza el partido, gana la jornada y pelea con tus amigos por el liderato en tu propia liga.'],
    ['Demo-Modus: Deine Tipps werden nur in diesem Browser gespeichert.', 'Modo demo: tus pronósticos solo se guardan en este navegador.'],
    ['aria-label="Tippspiel"', 'aria-label="Pronósticos"'],
    ['<h2>Selbst werfen</h2>', '<h2>Lanza tú</h2>'],
    ['Punkte-Rechner fürs eigene Board, für 1 bis 4 Spieler: aufs Feld klicken oder die Zahl antippen, Rest und Average laufen mit, der Finish-Weg wird vorgeschlagen.', 'Marcador para tu propia diana, de 1 a 4 jugadores: toca el sector o el número, los puntos restantes y el promedio se actualizan solos y te sugiere el cierre.'],
    ['aria-label="Dartboard – auf ein Feld klicken, um einen Wurf einzutragen"', 'aria-label="Diana: toca un sector para anotar un dardo"'],
    ['id="miss">Daneben (0)</button>', 'id="miss">Fallo (0)</button>'], ['id="undo">Rückgängig</button>', 'id="undo">Deshacer</button>'], ['id="newleg">Neues Spiel</button>', 'id="newleg">Nueva partida</button>'],
    ['aria-label="Wurf per Zahl eingeben"', 'aria-label="Anotar un dardo por número"'], ['<b id="turn">Am Board</b>', '<b id="turn">En la línea</b>'],
    ['<label for="qv">Ganze Aufnahme eintippen</label>', '<label for="qv">Anotar la tirada completa</label>'], ['placeholder="z. B. 100"', 'placeholder="p. ej. 100"'], ['type="submit">Eintragen</button>', 'type="submit">Anotar</button>'],
    ['<option value="501">501 Double-Out</option><option value="301">301 Double-Out</option><option value="701">701 Double-Out</option>', '<option value="501">501 · cierre en doble</option><option value="301">301 · cierre en doble</option><option value="701">701 · cierre en doble</option>'],
    ['<label for="pcount">Spieler</label>', '<label for="pcount">Jugadores</label>'], ['<option value="1">1 (Training)</option>', '<option value="1">1 (entrenamiento)</option>'], ['<label for="start">Modus</label>', '<label for="start">Modo</label>'],
    ['Board anklicken (äußerer Ring = Double, innerer Ring = Treble) oder unter dem Board erst Double/Triple und dann die Zahl tippen. Spielstand bleibt in deinem Browser gespeichert.', 'Toca la diana (anillo exterior = doble, anillo interior = triple) o, debajo de la diana, pulsa primero Doble/Triple y luego el número. La partida queda guardada en tu navegador.'],
    ['<h2>Checkout-Rechner</h2>', '<h2>Calculadora de checkout</h2>'],
    ['Welcher Weg führt zum Finish? Der Rechner bevorzugt so wenige Darts wie möglich, die Profi-Doppel D20, D16 und D8 und die dicken Trebles oben im Board.', '¿Cuál es el mejor camino para cerrar? La calculadora prioriza usar los menos dardos posibles, los dobles favoritos de los profesionales (D20, D16 y D8) y los triples grandes de la parte de arriba de la diana.'],
    ['<label for="coin">Restpunkte</label>', '<label for="coin">Puntos restantes</label>'], ['aria-label="Restpunkte wählen"', 'aria-label="Elegir puntos restantes"'],
    ['<h2>Die WM in Zahlen</h2>', '<h2>El Mundial en cifras</h2>'], ['<div class="big">11.12. – 3.1.</div>', '<div class="big">11 dic – 3 ene</div>'],
    ['Turnierzeitraum, Finale am Sonntag, 3. Januar 2027. Spielfrei vom 24. bis 26. Dezember und an Silvester.', 'Fechas del torneo, con la final el domingo 3 de enero de 2027. Sin partidos del 24 al 26 de diciembre ni en Nochevieja.'],
    ['Spieler im Feld, alle starten in der 1. Runde.', 'jugadores en el cuadro; todos empiezan en la primera ronda.'], ['<div class="big">£5 Mio.</div>', '<div class="big">5 mill. £</div>'],
    ['Gesamtpreisgeld, davon £1 Mio. für den Weltmeister und £400.000 für den Finalisten.', 'en premios en total: 1 millón de libras para el campeón y 400.000 £ para el finalista.'],
    ['Plätze pro Session: Erstmals wird in der Great Hall gespielt statt vor rund 3.200 Fans.', 'asientos por sesión: por primera vez se juega en el Great Hall, en lugar de ante unos 3.200 aficionados.'],
    ['<p style="margin:0;opacity:.85">Titelverteidiger</p>', '<p style="margin:0;opacity:.85">Vigente campeón</p>'],
    ['gegen Gian van Veen im Finale am 3. Januar 2026 – mit fast 106 Punkten Average und einem 170er „Big Fish“. Es war Littlers zweiter WM-Titel in Folge und der erste Millionen-Scheck der Darts-Geschichte. Schafft er den Hattrick?', 'ante Gian van Veen en la final del 3 de enero de 2026, con un promedio de casi 106 y un cierre de 170, el famoso «Big Fish». Fue su segundo título mundial seguido y el primer cheque de un millón de libras en la historia de los dardos. ¿Conseguirá el triplete?'],
    ['>Die letzten Weltmeister</h2>', '>Los últimos campeones del mundo</h2>'], ['<th>WM</th><th>Weltmeister</th><th>Finalgegner</th><th class="r">Sätze</th>', '<th>Año</th><th>Campeón</th><th>Finalista</th><th class="r">Sets</th>'],
    ['Inoffizielle Fanseite, nicht mit der PDC verbunden.', 'Web no oficial de aficionados, sin vínculo con la PDC.'],
    ['<b>Folge uns:</b>', '<b>Síguenos:</b>'], ['<b>Folge Darts Aktuell auf Instagram &amp; TikTok</b><span>Ergebnisse, Abstimmungen und den Darts-Adventskalender jeden Tag – @darts_aktuell_com</span>', '<b>Sigue a Darts Aktuell en Instagram y TikTok</b><span>Resultados, encuestas y contenido de dardos cada día (en alemán) – @darts_aktuell_com</span>'],
    ['<a href="/ueber-uns/">Über uns</a> · <a href="/redaktion/">Redaktion</a>', '<a href="/ueber-uns/">Quiénes somos (en alemán)</a> · <a href="/redaktion/">Redacción (en alemán)</a>'],
    ['<a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a> · <a href="/teilnahmebedingungen.html">Teilnahmebedingungen Tippspiel</a>', '<a href="/impressum.html">Aviso legal (en alemán)</a> · <a href="/datenschutz.html">Privacidad (en alemán)</a> · <a href="/teilnahmebedingungen.html">Condiciones de los pronósticos (en alemán)</a>'],
    ["\n  <p style=\"margin:8px 0 0\" class=\"ft-rg\"><b>Ratgeber:</b> <a href=\"/dart-ausruestung/\">Dart-Ausrüstung</a> · <a href=\"/dartscheibe-aufhaengen/\">Dartscheibe aufhängen</a> · <a href=\"/dartscheibe-kaufen/\">Dartscheibe kaufen</a> · <a href=\"/dartpfeile-fuer-anfaenger/\">Dartpfeile für Anfänger</a> · <a href=\"/elektronische-dartscheibe/\">E‑Dartscheibe</a> · <a href=\"/dart-beleuchtung/\">Beleuchtung</a> · <a href=\"/dartmatte/\">Dartmatte</a> · <a href=\"/darts-tipps/\">Darts-Tipps</a> · <a href=\"/darts-spiele/\">Darts-Spiele</a> · <a href=\"/darts-begriffe/\">Darts-Begriffe</a></p>", ''],
    ["<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">WM-Auslosung</a> · <a href=\"/darts-wm-turnierbaum/\">WM-Turnierbaum</a> · <a href=\"/darts-wm-ergebnisse/\">WM-Ergebnisse</a> · <a href=\"/darts-wm-deutsche-spieler/\">Deutsche bei der WM</a> · <a href=\"/darts-wm-preisgeld/\">WM-Preisgeld</a> · <a href=\"/darts-tippspiel-kostenlos/\">Tippspiel kostenlos</a> · <a href=\"/darts-adventskalender/\">Adventskalender</a> · <a href=\"/darts-regeln/\">Darts Regeln</a> · <a href=\"/newsletter/\">Newsletter</a></p>", "<p style=\"margin:8px 0 0\"><a href=\"/darts-wm-auslosung/\">Sorteo del Mundial</a> · <a href=\"/darts-wm-turnierbaum/\">Cuadro</a> · <a href=\"/darts-wm-preisgeld/\">Premios</a> · <a href=\"/darts-regeln/\">Reglas de los dardos</a> · <a href=\"/darts-tipps/\">Consejos</a> · <a href=\"/liveticker/\">Dardos en directo</a> · <a href=\"/pdc-weltrangliste/\">Ranking PDC</a> · <a href=\"/newsletter/\">Boletín</a></p>"],
    ["<b>📬 Darts-Newsletter</b><span>Einmal pro Woche die wichtigsten Darts-News, die nächsten Turniere und der Stand im Tippspiel – kostenlos, jederzeit abbestellbar.</span>", "<b>📬 Boletín de dardos</b><span>Una vez por semana: lo más importante del mundo de los dardos, los próximos torneos y la clasificación de los pronósticos. Gratis y te das de baja cuando quieras.</span>"],
    ["<label class=\"nl-l\" for=\"nlF\">E-Mail-Adresse</label>", "<label class=\"nl-l\" for=\"nlF\">Correo electrónico</label>"],
    ["placeholder=\"deine@email.de\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">Anmelden</button>", "placeholder=\"tu@email.com\"><input class=\"nl-hp\" name=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"btn-r\" type=\"submit\">Suscribirme</button>"],
    ["Du bekommst zuerst eine Mail zum Bestätigen. Infos in der <a href=\"/datenschutz.html#newsletter\">Datenschutzerklärung</a>.", "Primero te enviamos un email para confirmar. Más información en la <a href=\"/datenschutz.html#newsletter\">política de privacidad (en alemán)</a>."],
    ['<b>Quellen zur WM 2027:</b>', '<b>Fuentes sobre el Mundial 2027:</b>'], ['>Alexandra Palace – Termine</a>', '>Alexandra Palace – fechas</a>'], ['>darts-wm.org – Spielplan nach Sessions</a>', '>darts-wm.org – calendario por sesiones</a>'], ['>Sky Sports – Termine und Great Hall</a>', '>Sky Sports – fechas y Great Hall</a>'], ['>Sky Sports – WM-Finale 2026</a>', '>Sky Sports – final del Mundial 2026</a>']
  ],

  // Texte in app.js (Punkte-Rechner, Checkout, Startseite) und news.js: [deutscher Code-Text (NICHT ändern), Übersetzung].
  js: {
    'app.js': [
      ['const esc=s=>', 'const tr=s=>(window.DARTS_RT||{})[s]||s;const esc=s=>'],
      ["hSound?'Ansage aus':'Ansage an'", "hSound?'Quitar voz':'Activar voz'"],
      ['Die WM 2027 ist vorbei – danke fürs Mitfiebern!', 'El Mundial 2027 ha terminado. ¡Gracias por vivirlo con nosotros!'],
      ['Die WM läuft! Finale am Sonntag, 3. Januar, im Alexandra Palace.', '¡El Mundial está en marcha! La final, el domingo 3 de enero en el Alexandra Palace.'],
      ["{c:'',n:'1. Runde',bo:'Best of 5',sp:'11.–19. Dez · 64 Spiele',d:[['Fr 11.12.','20:00','2026-12-11'],['Sa 12.12.',two,'2026-12-12'],['So 13.12.',two,'2026-12-13'],['Mo 14.12.','20:00','2026-12-14'],['Di 15.12.',two,'2026-12-15'],['Mi 16.12.',two,'2026-12-16'],['Do 17.12.',two,'2026-12-17'],['Fr 18.12.',two,'2026-12-18'],['Sa 19.12.',two,'2026-12-19']]}", "{c:'',n:'Primera ronda',bo:'Al mejor de 5',sp:'11–19 dic · 64 partidos',d:[['Vie 11 dic','20:00','2026-12-11'],['Sáb 12 dic',two,'2026-12-12'],['Dom 13 dic',two,'2026-12-13'],['Lun 14 dic','20:00','2026-12-14'],['Mar 15 dic',two,'2026-12-15'],['Mié 16 dic',two,'2026-12-16'],['Jue 17 dic',two,'2026-12-17'],['Vie 18 dic',two,'2026-12-18'],['Sáb 19 dic',two,'2026-12-19']]}"],
      ["{c:'',n:'2. Runde',bo:'Best of 5',sp:'20.–23. Dez · 32 Spiele',d:[['So 20.12.',two,'2026-12-20'],['Mo 21.12.',two,'2026-12-21'],['Di 22.12.',two,'2026-12-22'],['Mi 23.12.',two,'2026-12-23']]}", "{c:'',n:'Segunda ronda',bo:'Al mejor de 5',sp:'20–23 dic · 32 partidos',d:[['Dom 20 dic',two,'2026-12-20'],['Lun 21 dic',two,'2026-12-21'],['Mar 22 dic',two,'2026-12-22'],['Mié 23 dic',two,'2026-12-23']]}"],
      ["{c:'g',n:'3. Runde',bo:'Best of 7',sp:'27.–29. Dez · 16 Spiele',d:[['So 27.12.',two,'2026-12-27'],['Mo 28.12.',two,'2026-12-28'],['Di 29.12.',two,'2026-12-29']]}", "{c:'g',n:'Tercera ronda',bo:'Al mejor de 7',sp:'27–29 dic · 16 partidos',d:[['Dom 27 dic',two,'2026-12-27'],['Lun 28 dic',two,'2026-12-28'],['Mar 29 dic',two,'2026-12-29']]}"],
      ["{c:'g',n:'Achtelfinale',bo:'Best of 7',sp:'29.–30. Dez · 8 Spiele',d:[['Di 29.12.','20:00','2026-12-29'],['Mi 30.12.',two,'2026-12-30']]}", "{c:'g',n:'Octavos de final',bo:'Al mejor de 7',sp:'29–30 dic · 8 partidos',d:[['Mar 29 dic','20:00','2026-12-29'],['Mié 30 dic',two,'2026-12-30']]}"],
      ["{c:'r',n:'Viertel- & Halbfinale',bo:'Bo9 / Bo11',sp:'1.–2. Januar',d:[['Fr 01.01. VF',two,'2027-01-01'],['Sa 02.01. HF','20:30','2027-01-02']]}", "{c:'r',n:'Cuartos y semifinales',bo:'Bo9 / Bo11',sp:'1–2 de enero',d:[['Vie 1 ene · cuartos',two,'2027-01-01'],['Sáb 2 ene · semis','20:30','2027-01-02']]}"],
      ["{c:'f',n:'Finale',bo:'Best of 13',sp:'Sonntag, 3. Januar',d:[['So 03.01.','21:00','2027-01-03']]}", "{c:'f',n:'Final',bo:'Al mejor de 13',sp:'Domingo 3 de enero',d:[['Dom 3 ene','21:00','2027-01-03']]}"],
      ["toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})", "toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'})"],
      ["'<span>Kein Finish</span>'", "'<span>Sin cierre</span>'"],
      ["`${r.length} ${r.length===1?'Dart':'Darts'} bis zum Leg-Gewinn.`", "`${r.length} ${r.length===1?'dardo':'dardos'} para ganar el leg.`"],
      ['Diese Zahl lässt sich mit drei Darts nicht auf einem Doppel beenden – klassische „Bogey-Number“. Stell dir lieber ein gutes Finish für die nächste Aufnahme.', 'Esta puntuación no se puede cerrar en un doble con tres dardos: es un clásico «bogey number». Mejor déjate un buen cierre para la siguiente tirada.'],
      ["(t==='D'?'Double ':'Treble ')", "(t==='D'?'Doble ':'Triple ')"],
      ['`Spieler ${i+1}`', '`Jugador ${i+1}`'],
      ['aria-label="Profil"', 'aria-label="Perfil"'],
      ['bleibt auf ${S.rest[p]}.`', 'se queda en ${S.rest[p]}.`'],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${sum} aus.`;', 'S.msg=`¡Game shot! ${S.names[p]} cierra ${sum}.`;'],
      ["S.msg='Diese Aufnahme ist mit drei Darts nicht möglich.'", "S.msg='Esa puntuación no es posible con tres dardos.'"],
      ["S.msg='Erst die angefangene Aufnahme beenden oder rückgängig machen.'", "S.msg='Primero termina o deshaz la tirada en curso.'"],
      ['S.msg=`Game shot! ${S.names[p]} checkt ${v} aus.`;legWon()', 'S.msg=`¡Game shot! ${S.names[p]} cierra ${v}.`;legWon()'],
      ['$(\'turn\').textContent=`Am Board: ${S.names[S.cur]}`;', '$(\'turn\').textContent=`En la línea: ${S.names[S.cur]}`;'],
      ["'Dart '+(i+1)", "'Dardo '+(i+1)"],
      ['`Aufnahme: ${live}`', '`Tirada: ${live}`'],
      ['`Finish-Weg: ${', '`Cierre: ${'],
      ["'Kein Finish mit den restlichen Darts – gut stellen.'", "'Sin cierre con los dardos que quedan: déjate un buen doble.'"],
      ["S.msg='Letzte Eingabe zurückgenommen.'", "S.msg='Última anotación deshecha.'"],
      ["S.msg='Neues Spiel – Game on!'", "S.msg='Nueva partida: ¡game on!'"],
      ["'Training: allein gegen die Uhr.':`Neues Spiel mit ${n} Spielern.`", "'Entrenamiento: tú solo contra la diana.':`Nueva partida con ${n} jugadores.`"],
      ['||`Spieler ${+p+1}`', '||`Jugador ${+p+1}`'],
      ['aria-label="Name Spieler ${p+1}"', 'aria-label="Nombre del jugador ${p+1}"'],
      ['title="Gewonnene Legs"', 'title="Legs ganados"'],
      ['<span>Average<b>${avg}</b></span><span>180er<b>', '<span>Promedio<b>${avg}</b></span><span>180<b>'],
      ['<span>Top-Finish<b>', '<span>Mejor cierre<b>'],
      ['aria-pressed="${mult===2}">Double</button>', 'aria-pressed="${mult===2}">Doble</button>'],
      ['data-act="undo">Zurück</button><button type="button" class="padact" data-act="new">Neues Spiel</button>', 'data-act="undo">Deshacer</button><button type="button" class="padact" data-act="new">Nueva partida</button>']
    ],
    'news.js': [
      ["const TZ = 'Europe/Berlin';", "const TZ = 'Europe/Madrid';"],
      [": '/spieler/';", ": '/es/jugadores/';"],
      ['const esc = s =>', "const tr = s => String(s ?? '').split(' · ').map(x => (window.DARTS_RT || {})[x] || x).join(' · ');\n  const esc = s =>"],
      ['const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d}.${+m}.`; };', 'const MON = [\'ene\',\'feb\',\'mar\',\'abr\',\'may\',\'jun\',\'jul\',\'ago\',\'sept\',\'oct\',\'nov\',\'dic\'];\n  const fmtDay = iso => { const [, m, d] = iso.split(\'-\'); return `${+d} ${MON[m - 1]}`; };'],
      ['`${+a.slice(8)}.–${fmtDay(b)}`', '`${+a.slice(8)}–${fmtDay(b)}`'],
      ['`<a href="/news/${n.slug || slugify(n.title) || \'news\'}/">', '`<a href="/es/noticias/${n.slug || slugify(n.title) || \'news\'}/">'],
      ['`<span class="src">Quelle: <a', '`<span class="src">Fuente: <a'],
      ["toLocaleString('de-DE');\n", "toLocaleString('es-ES');\n"],
      ["'<h2>News werden geladen …</h2>'", "'<h2>Cargando noticias…</h2>'"],
      ["'<span class=\"badge live\">Läuft</span>'", "'<span class=\"badge live\">En juego</span>'"], ["'<span class=\"badge new\">Neu</span>'", "'<span class=\"badge new\">Nuevo</span>'"],
      ['<span class="nm">${esc(e.name)}</span><br><span class="ort">${esc(e.location)}</span>', '<span class="nm">${esc(tr(e.name))}</span><br><span class="ort">${esc(tr(e.location))}</span>'],
      ["'<li><span class=\"nm\">Neue Termine folgen.</span></li>'", "'<li><span class=\"nm\">Pronto habrá más fechas.</span></li>'"],
      ["showAll ? 'Weniger anzeigen' : `Alle ${upcoming.length} Termine`", "showAll ? 'Ver menos' : `Las ${upcoming.length} fechas`"],
      ["season ? `Sieger ${season}` : 'Sieger'", "season ? `Ganadores ${season}` : 'Ganadores'"],
      ['<td>${esc(w.tournament)}</td>', '<td>${esc(tr(w.tournament))}</td>'],
      // Finale-Spalte kommt deutsch aus `winners` (z. B. „7:1 gegen Gian van Veen“)
      ["<td>${esc(w.final || '')}</td>", "<td>${esc(String(w.final || '').replace(/Finale gegen/g, 'Final ante').replace(/gegen die Niederlande/g, 'ante Países Bajos').replace(/\\bgegen\\b/g, 'ante'))}</td>"],
      ["toLocaleDateString('de-DE', { weekday: 'short' })", "toLocaleDateString('es-ES', { weekday: 'short' })"],
      ["toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ })", "toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: TZ })"],
      ['`<li class="sess">${time} Uhr · ${esc(m.round)} · Best of ${m.best_of}</li>`', '`<li class="sess">${time} h · ${esc(tr(m.round))} · al mejor de ${m.best_of}</li>`'],
      ["sb.from('news').select('*')", "sb.from('news_intl').select('*').eq('lang', 'es')"],
      ["return { news: n.items || [], events:", "return { news: [], events:"],
      ["toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })", "toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })"],
      ["'<h2>News konnten gerade nicht geladen werden.</h2><p>Bitte später noch einmal versuchen.</p>'", "'<h2>Ahora mismo no se han podido cargar las noticias.</h2><p>Vuelve a intentarlo más tarde.</p>'"],
      ["'Aktualisiert: ' + new Date(d.updated).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ }) + ' Uhr'", "'Actualizado: ' + new Date(d.updated).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TZ }) + ' h'"]
    ]
  },

  // Texte, die der Build erzeugt (Kopfzeilen, Seiten-Titel/Descriptions/FAQ der Hauptseiten).
  t: {
    home: 'Inicio', allNews: 'Todas las noticias', share: 'Compartir:', shareAria: 'Compartir esta página', shareLink: 'Compartir enlace', copied: 'Enlace copiado ✓', crumbs: 'Ruta de navegación',
    source: 'Fuente:', moreAt: 'Más en la fuente:', published: 'Publicado el', moreNews: 'Más noticias de dardos', toSchedule: 'Calendario', toPredictor: 'Pronósticos',
    promoB: 'Una liga para tu club de dardos, tus amigos o tu familia', promoS: 'Gratis y lista en un minuto: una clasificación propia y los pronósticos de todos en cuanto empieza cada partido.', promoBtn: 'Crear una liga',
    noCheckout: 'sin cierre', matchesH: 'Todos los partidos y resultados', time: 'Hora (España)', round: 'Ronda', p1: 'Jugador 1', result: 'Resultado', p2: 'Jugador 2',
    rank: 'Puesto', player: 'Jugador', prize: 'Premios', asOf: 'Actualizado', germany: 'Alemania', lang: 'Idioma',
    oomNoteTail: 'La lista se actualiza automáticamente después de cada torneo.',
    nf: ['Fuera de la <span>diana</span>', 'Esta página no existe (o ya no existe). <a href="/es/">Inicio</a> · <a href="/es/noticias/">Todas las noticias</a>', 'Página no encontrada | Darts aktuell'],
    pages: {
      home: { title: 'Darts aktuell: Mundial de Dardos 2027, resultados y noticias', desc: 'Mundial de Dardos 2027 en el Ally Pally: calendario en hora española, resultados en directo, pronósticos gratis con ligas privadas y noticias de dardos.' },
      news: { title: 'Noticias de dardos: Mundial 2027, Premier League y PDC', desc: 'Últimas noticias de dardos: Mundial de Dardos 2027, sorteo, resultados, Premier League y todos los grandes torneos de la PDC. Actualizado cada día.', h1: 'Noticias de <span>dardos</span>', intro: 'Toda la actualidad del Mundial de Dardos 2027 y de los grandes torneos de la PDC, de lo más reciente a lo más antiguo.' },
      schedule: { title: 'Calendario Mundial de Dardos 2027: horarios y partidos', desc: 'Calendario del Mundial de Dardos 2027 en el Ally Pally: todas las sesiones en hora española, emparejamientos y resultados. En directo en PDCTV (de pago).', h1: 'Calendario del Mundial de Dardos <span>2027</span>', intro: 'Todas las rondas, sesiones y horarios del Mundial en el Alexandra Palace, en hora peninsular española. En Latinoamérica es antes: las 13:30 h en España son las 6:30 en Ciudad de México y las 9:30 en Buenos Aires. Con emparejamientos y resultados en cuanto se conocen.', share: 'Mundial de Dardos 2027: calendario completo en hora española, con resultados 🎯', crumb: 'Calendario' },
      predictor: { title: 'Pronósticos Mundial de Dardos 2027: juego gratis', descLive: n => `Juego de pronósticos gratis del Mundial de Dardos 2027, ya con ${n} jugadores: pronostica cada partido y crea una liga privada con tus amigos.`, desc: 'Juego de pronósticos gratis del Mundial de Dardos 2027: pronostica cada partido y crea una liga privada con tus amigos, tu club o tu oficina. Sin apuestas.', h1: 'Pronósticos del Mundial de Dardos: la <span>Liga Oche</span>', intro: 'Gratis y sin apuestas: pronostica el Mundial 2027 y después las World Series, el World Masters y la Premier League. Responde a las preguntas extra, crea una liga para tu bar, tu club o tu oficina y escala en la clasificación. Entras con un enlace por email o con Google, sin contraseña.', share: 'Juega conmigo a los pronósticos de dardos en la Liga Oche: Mundial 2027 y más, gratis y con ligas privadas 🎯', crumb: 'Pronósticos', cta: ['Únete a la Liga Oche, gratis', 'En 30 segundos · enlace por email o Google · sin contraseña ni apuestas'],
        guide: `<h2>Cómo funciona la Liga Oche</h2>
<p>Pronostica el resultado de cada partido en el Alexandra Palace, desde la inauguración del viernes 11 de diciembre hasta la final del domingo 3 de enero. Cada pronóstico se cierra cuando empieza el partido, así que puedes jugar ronda a ronda y reaccionar según quién esté en forma. Todo es gratis: sin apuestas, sin premios y sin anuncios de casas de apuestas.</p>
<h3>Puntuación</h3>
<ul><li><b>4 puntos</b>: resultado exacto en sets o legs (pronosticas 3-1 y acaba 3-1)</li>
<li><b>3 puntos</b>: ganador correcto con la diferencia a solo uno (pronosticas 3-1 y acaba 3-2 o 3-0)</li>
<li><b>2 puntos</b>: ganador correcto</li>
<li><b>0 puntos</b>: ganador equivocado</li>
<li><b>Preguntas extra</b>: campeón del mundo, subcampeón, hasta dónde llega Luke Littler y cuántos nueve dardos veremos; se cierran al empezar el torneo, el 11 de diciembre a las 20:00 h (hora peninsular)</li>
<li><b>Desempate</b>: va por delante quien tenga más resultados exactos. Quien más puntos sume en un día es el ganador de la jornada.</li></ul>
<h3>Después del Mundial</h3>
<p>La Liga Oche sigue todo el año: el Bahrain y el Dubai Darts Masters en enero, el World Masters desde el 27 de enero y la Premier League desde el 4 de febrero. Cada torneo tiene su propia clasificación y la general suma tus puntos de todos. Tus ligas privadas se mantienen para todos los torneos.</p>
<h3>Crea una liga privada para tu bar, tu club o tu oficina</h3>
<p>Abre la pestaña <b>Ligas</b>, ponle nombre a tu liga y comparte el enlace de invitación por WhatsApp, en el chat del equipo o en el tablón del club de dardos. La liga tiene su propia clasificación y todos ven los pronósticos de los demás en cuanto empieza cada partido. Es como la porra o la quiniela de la oficina, pero con todos los partidos y sin dinero de por medio.</p>
<h3>Fechas clave</h3>
<ul><li><b>11 dic 2026</b>: inauguración y cierre de las preguntas extra</li>
<li><b>11–19 dic</b>: primera ronda (al mejor de 5 sets, 64 partidos)</li>
<li><b>20–23 dic</b>: segunda ronda · descanso del 24 al 26 de diciembre</li>
<li><b>27–29 dic</b>: tercera ronda · <b>29–30 dic</b>: octavos de final</li>
<li><b>1 ene 2027</b>: cuartos de final · <b>2 ene</b>: semifinales · <b>3 ene</b>: final</li></ul>
<p>Todas las sesiones con su hora de inicio (hora peninsular) están en el <a href="/es/calendario-mundial-dardos/">calendario del Mundial de Dardos</a>, y los marcadores se actualizan durante el juego en la página de <a href="/es/resultados-en-directo/">resultados en directo</a>.</p>`,
        faq: [['¿El juego de pronósticos de dardos es gratis?', 'Sí. Los pronósticos del Mundial de Dardos en Darts aktuell son totalmente gratis. No hay apuestas ni premios, y entras con un enlace por email o con Google, sin contraseña.'],
          ['¿Cómo creo una liga privada de pronósticos de dardos?', 'Entra, abre la pestaña Ligas, elige un nombre y comparte el enlace de invitación. Tus amigos que abran el enlace se unen a tu liga al momento y la liga tiene su propia clasificación.'],
          ['¿Cuándo se cierran los pronósticos?', 'Cada partido se cierra cuando empieza. Las preguntas extra se cerraron al empezar el Mundial, el 11 de diciembre de 2026 a las 20:00 h (hora peninsular).'],
          ['¿Cuántos puntos da un pronóstico acertado?', 'El resultado exacto en sets vale 4 puntos, el ganador correcto con la diferencia de sets a solo uno vale 3 puntos y acertar solo el ganador vale 2 puntos.'],
          ['¿Cuándo es el Mundial de Dardos 2027?', 'El Mundial de Dardos de la PDC se juega del 11 de diciembre de 2026 al 3 de enero de 2027 en el Alexandra Palace de Londres.'],
          ['¿Puedo seguir jugando después del Mundial?', 'Sí. La Liga Oche continúa con las World Series, el World Masters y la Premier League. Cada torneo tiene su propia clasificación, además de una general, y tus ligas privadas siguen activas.']] },
      scorer: { title: 'Marcador de dardos online: contador gratis de 501 y 301', desc: 'Marcador de dardos online gratis: cuenta 501, 301 o 701 para 1 a 4 jugadores, toca la diana o los números, con promedio y sugerencia de cierre. Sin registro.', h1: 'Marcador de dardos <span>online</span>', intro: 'Lleva la cuenta en tu navegador: elige el juego, toca la diana o los números y verás al momento los puntos restantes, el promedio y el cierre adecuado.', share: 'Marcador de dardos gratis para el móvil: 501/301 con ayuda para el cierre 🎯', crumb: 'Marcador de dardos', app: 'Marcador de dardos' },
      checkout: { title: 'Tabla de checkout de dardos: cierres de 170 a 2 | Darts aktuell', desc: 'Tabla de checkout de dardos: el mejor camino al doble para cada puntuación de 170 a 2, con los bogey numbers y cierres de profesional como 170, 167 y 121.', h1: 'Tabla de <span>checkout</span>', intro: 'Introduce los puntos que te quedan y verás el mejor camino para cerrar en un doble. Debajo tienes la tabla completa de checkout de 170 a 2.', share: 'Tabla de checkout de dardos: el mejor cierre para cada puntuación de 170 a 2 🎯', crumb: 'Tabla de checkout', tableH: 'Tabla de checkout de 170 a 2', tableP: 'Caminos recomendados con tres dardos. Primero van los dobles que prefieren los profesionales (D20, D16, D18) y los caminos que, si fallas, todavía te dejan cierre. Bogey numbers, sin cierre posible:', thRest: 'Puntos', thWay: 'Camino', thDarts: 'Dardos',
        faq: [['¿Cuál es el cierre más alto en los dardos?', 'El checkout más alto es 170: triple 20, triple 20 y bull (T20 T20 Bull).'], ['¿Qué puntuaciones no se pueden cerrar con tres dardos?', 'Por debajo de 170, estas puntuaciones no se pueden cerrar con tres dardos (bogey numbers): '], ['¿Cómo se cierra 121?', 'Un camino probado para 121 es ']] },
      oom: { title: 'Clasificación PDC: ranking mundial de dardos y premios', desc: 'Ranking PDC al día: los 128 mejores jugadores de dardos con sus premios de los dos últimos años y quién sube y baja.', h1: 'Clasificación PDC <span>al día</span>', intro: 'El ranking mundial oficial de dardos (Orden de Mérito de la PDC), basado en los premios ganados en los dos últimos años.', share: 'La Orden de Mérito de la PDC al día, con todos los premios 🎯', crumb: 'Clasificación PDC', howH: 'Cómo funciona la Orden de Mérito',
        how: ['La PDC no reparte puntos, sino que cuenta los premios: suma todo lo que un jugador ha ganado en torneos puntuables en los dos últimos años, y cada libra es un punto. Pasados dos años ese dinero caduca, así que cada jugador tiene que defender los resultados del año anterior. El Mundial es, con diferencia, el torneo que más paga y puede darle la vuelta al ranking.', 'En el <a href="/es/calendario-mundial-dardos/">Mundial</a> son cabezas de serie los 32 primeros de la Orden de Mérito; a ellos se suman los mejores de la clasificación del Pro Tour y los clasificados internacionales. Quien acaba el año fuera del top 64 pierde su Tour Card.'],
        faq: [['¿Quién es el número uno del ranking mundial de dardos?', ' lidera la Orden de Mérito de la PDC con '], ['¿Cómo se calcula la Orden de Mérito de la PDC?', 'La Orden de Mérito de la PDC suma los premios de todos los torneos puntuables de los dos últimos años. Cuenta cada libra y, pasados dos años, ese dinero caduca. Los 32 primeros son cabezas de serie en el Mundial.']] }
    }
  },

  // Weitere Texte aus scripts/build.mjs (Spielplan, Tippspiel-Tabelle, Tippabgabe, Abmeldung, 404 …).
  build: {
    // WhatsApp-Einladung zum Tippspiel: [Knopftext, Nachrichtentext, Ziel]
    waInv: ['Invitar amigos por WhatsApp', 'Juega conmigo a los pronósticos gratis del Mundial de Dardos 🎯', '/es/pronosticos-dardos/'],
    // Spielkarten (Spielplan, Tippspiel): Status-Texte, Zusatz hinter der Uhrzeit ('' oder z. B. ' h'), Datumsformat
    mc: { done: 'Terminado', live: 'En directo', uhr: ' h', day: { weekday: 'short', day: 'numeric', month: 'short' } },
    // Spielplan: Tagesleiste
    today: 'Hoy', matchDays: 'Días de partido', dayNavMonth: 'short',
    // Spielplan: Tippspiel-Kasten oben [Überschrift, Text, Knopf]
    schedCta: ['🎯 Únete a los pronósticos: ¡el Mundial está en marcha!', 'Gratis y sin suscripción: pronostica los partidos del calendario y escala en la clasificación en vivo. Partidos nuevos cada día hasta la final del 3 de enero.', 'Unirme ahora'],
    // Tippspiel-Seite: Hinweiszeile ganz oben [am Eröffnungstag, während der WM] (nach der WM ausgeblendet)
    joinNow: ['Únete ya: el primer partido es esta noche', 'Únete ya: partidos del Mundial cada día hasta el 3 de enero'],
    // Seite Gesamttabelle Tippspiel
    tb: { t: 'Clasificación de pronósticos de dardos: Liga Oche | Darts aktuell', d: 'Clasificación completa de los pronósticos de dardos: todos los jugadores de todas las ligas con puntos, exactos y extras, en vivo en el Mundial 2027.', h: 'Clasificación de <span>pronósticos</span>', i: 'Todos los jugadores de la Liga Oche, de todas las ligas, en un único ranking, con puntos, resultados exactos y puntos extra. La tabla se actualiza sola después de cada resultado.', n: 'Clasificación', p: 'Pronósticos', load: 'Cargando clasificación…', help: 'Puntos: resultado exacto, ganador correcto y preguntas extra. Las reglas están en los <a href="/es/pronosticos-dardos/#konto">pronósticos, en «Perfil»</a>. Tus ligas privadas con amigos están en los pronósticos, en «Tabla».', go: 'Jugar ahora', sp: 'Calendario', share: 'Pronósticos de dardos: la clasificación completa 🎯' },
    // Seite Tippabgabe: [Unteradresse (fertig), H1, Titel, Description]
    ta: ['pronosticar/', 'Haz tus <span>pronósticos</span>', 'Haz tus pronósticos del Mundial de Dardos 2027 | Darts aktuell', 'Directo a tus pronósticos: entra, pronostica los partidos del Mundial de Dardos 2027 y guárdalo todo con un solo botón. Gratis y sin apuestas.'],
    // Spielerseite ohne Spiel im Spielplan
    firstRound: { r1: 'Primera ronda', tbc: 'fecha por confirmar', preview: 'Previa del partido', bracket: 'Cuadro' },
    // Abmeldung Tipp-Erinnerung: [Adresse (fertig), Titel, H1, Laden, Erfolg, Fehler, Knopf, Knopf-Ziel]
    un: ['/es/darse-de-baja/', 'Darse de baja de los avisos', 'Dejar de recibir <span>avisos</span>', 'Un momento…', 'Hecho: ya no recibirás más avisos. Puedes volver a activarlos en los pronósticos cuando quieras.', 'Este enlace no es válido o ya se ha usado. Puedes desactivar los avisos en los pronósticos, debajo de tu nombre de jugador.', 'Ir a los pronósticos', '/es/pronosticos-dardos/'],
    // 404-Seite (wird per Skript auf /es/… umgeschaltet)
    nf404: { h: 'Fuera de <span>la diana</span>', p: 'Esta página no existe (o ya no existe). Quizá buscas una de estas:', a: [['/es/','Inicio'],['/es/resultados-en-directo/','Dardos en directo'],['/es/calendario-mundial-dardos/','Calendario del Mundial'],['/es/pronosticos-dardos/','Pronósticos'],['/es/resultados-mundial-dardos/','Resultados'],['/es/clasificacion-pdc/','Clasificación PDC'],['/es/noticias/','Noticias']]}, nf404Title: 'Página no encontrada',
    // Hell/Dunkel-Knopf
    theme: 'Cambiar entre modo claro y oscuro',
    // Kürzel für Deutschland in der Weltrangliste, Rubrik „Hintergrund“ der News (wie in news_intl.tag)
    gerShort: 'GER', bgTag: 'Contexto',
    // Interne Links unter Spielplan/News (deutsche Adressen, werden automatisch umgeschrieben; 'res' = nur wenn es Ergebnisse gibt)
    wkLinks: { h: 'Más sobre el Mundial de Dardos 2027', items: [['Calendario', '/darts-wm-spielplan/'], ['Resultados', '/darts-wm-ergebnisse/', 'res'], ['Cuadro', '/darts-wm-turnierbaum/'], ['Pronósticos', '/darts-tippspiel/'], ['Noticias de dardos', '/news/'], ['Premios', '/darts-wm-preisgeld/']] }
  },

  // Finish-Seiten 170–2 (co…), Spielerseiten (pl…), Liveticker (lt…). Hilfsfunktionen: lbl(r) Weg als Text, chips(r) Weg als HTML, co.suggest(), tm(k) Preisgeld.
  xt: ({ lbl, chips, co, tm }) => ({ coTitle: (v, r) => r ? `Checkout ${v} en dardos: ${lbl(r)}, el mejor cierre | Darts aktuell` : `${v} en dardos: sin cierre posible | Darts aktuell`,
    coDesc: (v, r) => r ? `Cómo cerrar ${v} en dardos: ${lbl(r)} (${r.length} ${r.length === 1 ? 'dardo' : 'dardos'}). Con alternativas y un plan B si fallas el primer dardo.` : `${v} no se puede cerrar en un doble con tres dardos. Te explicamos cómo dejarte un buen cierre.`,
    coH1: v => `Checkout <span>${v}</span>`, coLead: (v, r) => r ? `El mejor camino para cerrar <b>${v}</b>: ${chips(r)}, ${r.length} ${r.length === 1 ? 'dardo' : 'dardos'} para ganar el leg.` : `<b>${v}</b> es un bogey number: no se puede cerrar en un doble con tres dardos.`,
    crumb: 'Tabla de checkout', best: 'Camino recomendado', why: 'Este camino usa los menos dardos posibles y los dobles que prefieren los profesionales y, si se puede, todavía te deja cierre aunque falles.',
    alts: 'Alternativas', planB: 'Si fallas el primer dardo', planBtxt: (f, n, left, r2) => `Si el ${f} solo cae en el ${n} simple, te quedan <b>${left}</b>. ${r2 ? `Entonces sigue con ${chips(r2)}.` : 'Con dos dardos ya no hay cierre: usa el segundo dardo para dejarte un buen doble.'}`,
    setup: 'Cómo dejarte un cierre', setupTxt: (s) => `Lanza ${chips(s.d)} y déjate <b>${s.left}</b>: en la siguiente tirada lo cierras con ${chips(co.suggest(s.left, 3))}.`,
    near: 'Otras puntuaciones', calc: 'Calculadora de checkout', faqQ: v => `¿Cómo se cierra ${v} en dardos?`, faqA: (v, r) => r ? `El mejor camino para cerrar ${v} es ${lbl(r)}.` : `${v} no se puede cerrar con tres dardos (bogey number).`,
    plTitle: n => (n.length <= 15 ? `${n}: ranking, resultados y Mundial de Dardos 2027` : `${n}: ranking y Mundial de Dardos 2027`), plDesc: (n, r) => r ? `${n} es el número ${r.rank} de la Orden de Mérito de la PDC (${tm(r.prize_k)}). Partidos del Mundial de Dardos 2027, horarios en hora española y resultados.` : `${n} en el Mundial de Dardos 2027: rivales, horarios y resultados.`,
    plLead: (n, r) => r ? `${n} es el <b>número ${r.rank}</b> de la Orden de Mérito de la PDC, con ${tm(r.prize_k)} en premios en los dos últimos años.` : `${n} forma parte del cuadro del Mundial de Dardos 2027.`, plCrumb: 'Jugadores', mv: m => m > 0 ? ` Sube ${m} ${m === 1 ? 'puesto' : 'puestos'} desde la última actualización.` : m < 0 ? ` Baja ${-m} ${-m === 1 ? 'puesto' : 'puestos'} desde la última actualización.` : '',
    wm: 'En el Mundial de Dardos 2027', wmNone: 'No participa en el Mundial de Dardos 2027.', next: 'Próximo partido', out: r => `Eliminado en ${r.toLowerCase()}.`, th: ['Fecha', 'Hora (España)', 'Ronda', 'Rival', 'Resultado'], vs: 'vs.', story: 'Más sobre', neigh: 'A su lado en el ranking', toOom: 'Clasificación PDC completa', toTipp: 'Pronostica sus partidos', pro: 'Jugador profesional de dardos',
    ltTitle: 'Mundial de Dardos 2027 en directo: resultados en vivo', ltDesc: 'Mundial de Dardos 2027 en directo: los partidos del día con el marcador en vivo de sets y legs, resultados y horarios en hora española. Se actualiza solo.', ltH1: 'Mundial de Dardos <span>en directo</span>', ltIntro: 'Todos los partidos del día con el marcador en vivo en sets y legs. La página se actualiza cada 30 segundos: solo tienes que dejarla abierta. Horarios en hora peninsular española.', ltCrumb: 'En directo', ltShare: 'Mundial de Dardos 2027: resultados en directo 🎯' }),

  // Startseite: Woche, Tipprunden-Schritte, Werkzeug-Kacheln, Tippspiel-Karte. wm = Kurzname der WM, rounds = Runde anzeigen.
  hl: { loc: 'es-ES', tz: 'Europe/Madrid', tipp: '/es/pronosticos-dardos/', sched: '/es/calendario-mundial-dardos/', wm: 'Mundial', rounds: false,
    openT: 'Próximo cierre: {0}', openN: '{0} partidos esperan tu pronóstico.', openOne: '1 partido espera tu pronóstico.', openGo: 'Pronosticar ya', tour: 'Mundial de Dardos 2027',
    weekH: 'Esta <span>semana</span>', weekS: 'Lo que se juega en el mundo de los dardos, en hora peninsular española.', weekA: 'Calendario completo', today: 'Hoy', free: 'Sin torneo PDC', rest: 'sin partidos', xmas: 'Descanso de Navidad',
    stepsH: 'Ligas <span>privadas</span>', stepsS: 'Crea una liga para tu club, el equipo del bar o la oficina: una clasificación propia, gratis y sin apuestas.',
    steps: [['Crea una liga', 'Elige un nombre y listo. Lleva menos de un minuto.'], ['Comparte el enlace', 'Envíalo por WhatsApp a tu club, tus amigos o tus compañeros.'], ['Pronostica cara a cara', 'Después de cada partido verás quién va por delante.']],
    stepsC: 'Crear una liga', toolsH: 'Lanza <span>tú</span>', toolsS: 'Herramientas para tu propia diana.',
    tools: [['/es/marcador-dardos/', 'Marcador de dardos', 'Toca la diana: los puntos restantes y el promedio se actualizan al momento.'], ['/es/calculadora-checkout/', 'Tabla de checkout', 'El mejor camino al cierre, de 170 a 2.'], ['/es/reglas-dardos/', 'Reglas de los dardos', '501, cierre en doble, sets y legs explicados de forma sencilla.']] },

  // WM-Seiten: Spielseiten je Duell, Auslosung, Turnierbaum, Preisgeld (scripts/wm-intl.mjs). TV-Sender (tv, tvV, faq) für das Land anpassen! Spanien/Lateinamerika: PDCTV (de pago), siehe docs/esfr-research.md B.1.
  wm: {
    tv: 'PDCTV', rounds: ['Primera ronda', 'Segunda ronda', 'Tercera ronda', 'Octavos de final', 'Cuartos de final', 'Semifinales', 'Final'],
    sess: ['sesión de tarde', 'sesión de noche'], when: (d, t, s) => `${d}, ${t} h, hora peninsular (${s})`,
    whenOpen: 'por confirmar: la PDC fija las horas con el calendario de sesiones', v: 'vs.', seedNo: n => `cabeza de serie ${n}`,
    // Spielseite
    mTitle: (a, b) => [`${a} vs. ${b}: horario, TV y previa | Mundial 2027`, `${a} vs. ${b}: Mundial de Dardos 2027`, `${a} vs. ${b}: previa Mundial 2027`].find(t => t.length <= 62) || `${a} vs. ${b}: Mundial 2027`,
    mDesc: (a, b) => `${a} vs. ${b}, primera ronda del Mundial de Dardos 2027: horario en España, dónde verlo (PDCTV), comparativa en el ranking y el camino a la segunda ronda.`,
    mIntro: when => `Mundial de Dardos 2027, primera ronda. ${when || 'Horario por confirmar'}. Dónde verlo: PDCTV (de pago).`,
    mIntroDone: (w, l, s, when) => `Mundial de Dardos 2027, resultado de primera ronda: ${w} ganó a ${l} por ${s}. Se jugó el ${when}.`,
    mShare: (a, b) => `${a} vs. ${b} – Mundial de Dardos 2027`,
    facts: { round: 'Ronda', roundV: n => `Primera ronda, partido ${n} de 64`, mode: 'Formato', modeV: 'Al mejor de 5 sets', date: 'Fecha y hora', tv: 'Dónde verlo', tvV: 'PDCTV (de pago, España y Latinoamérica)', venue: 'Sede', venueV: 'Alexandra Palace, Londres', prize: 'Premios', prizeV: (l, w) => `${l} para el que pierde, al menos ${w} para el que gana` },
    hPrev: 'Previa', hCmp: 'Cara a cara sobre el papel', hPath: 'Qué viene después', hFaq: 'Preguntas frecuentes',
    favSeed: (f, seed, rk) => `Como cabeza de serie número ${seed}, <b>${f}</b> (número ${rk} del mundo) llega a este partido como favorito.`,
    favRank: (f, rk) => `Según la Orden de Mérito de la PDC, <b>${f}</b> (número ${rk} del mundo) es el favorito.`,
    undRank: (u, rk) => `${u} es el número ${rk}`,
    gapBig: ', una gran diferencia sobre el papel. Pero al mejor de cinco sets bastan dos o tres sets buenos para dar la sorpresa.', gapMid: '. El favorito está claro, pero no es un mero trámite.', gapSmall: '. Sobre el papel es un partido bastante igualado.',
    undQual: u => `${u} llegó a través de las clasificaciones internacionales o del ranking del Pro Tour y está fuera del top 128 de la Orden de Mérito de la PDC. Partidos así ya han dado sorpresas en el Ally Pally.`,
    noFav: 'Ninguno de los dos está en el top 128 de la Orden de Mérito de la PDC. Es un partido abierto entre dos clasificados.',
    cmp: { seed: 'Cabeza de serie', oom: 'Orden de Mérito PDC', oomV: r => `N.º ${r}`, oomNone: 'fuera del top 128', prize: 'Premios (2 años)' },
    path: (nbLink) => `El ganador se enfrenta al ganador del ${nbLink} en la <b>segunda ronda</b>.`,
    path3: (pl, seed) => ` En la <b>tercera ronda</b>, el rival más probable es ${pl} (cabeza de serie ${seed}).`,
    pathEnd: url => ` El camino completo está en el <a href="${url}">cuadro</a>.`,
    faq: (a, b, when, fav, rk, nb) => [
      [`¿Cuándo juegan ${a} y ${b}?`, when ? `El partido está programado para el ${when}, en el Alexandra Palace.` : 'El sorteo ya se ha hecho. La PDC confirma la hora exacta con el calendario de sesiones y la añadiremos aquí en cuanto se sepa.'],
      [`¿Dónde ver ${a} vs. ${b}?`, 'En España y Latinoamérica, el Mundial de Dardos 2027 se puede ver en PDCTV, la plataforma de streaming de pago de la PDC. Según la información disponible, no hay emisión en abierto.'],
      [`¿Quién es el favorito en el ${a} vs. ${b}?`, fav ? `${fav} es el favorito según la Orden de Mérito de la PDC (número ${rk} del mundo).` : 'Ninguno de los dos está en el top 128 de la Orden de Mérito, así que se considera un partido abierto.'],
      [`¿Contra quién juega el ganador del ${a} vs. ${b}?`, `Contra el ganador del ${nb.p1} vs. ${nb.p2}, en la segunda ronda.`]],
    navPrev: n => `← Partido ${n}`, navAll: 'Los 64 partidos', navNext: n => `Partido ${n} →`,
    // Auslosung
    draw: { url: '/es/sorteo-mundial-dardos/', crumb: 'Sorteo del Mundial',
      title: 'Sorteo Mundial de Dardos 2027: los 64 partidos de primera ronda',
      desc: 'Sorteo completo del Mundial de Dardos 2027: los 64 partidos de primera ronda, los cabezas de serie y los rivales de Luke Littler y del español Cristo Reyes.',
      h1: 'Sorteo del Mundial de Dardos <span>2027</span>', intro: 'Los 64 partidos de primera ronda en el Alexandra Palace, con los cabezas de serie y una página de previa para cada partido.',
      share: 'Mundial de Dardos 2027: el sorteo completo', h2: 'El sorteo: los 64 partidos de primera ronda',
      lead: (date, sched) => `Sorteo celebrado el ${date}. Los cabezas de serie llevan su número entre paréntesis. Los horarios en hora española están en el <a href="${sched}">calendario del Mundial</a>. Dónde verlo en España y Latinoamérica: PDCTV (de pago).`,
      topH: 'Los rivales de los ocho primeros cabezas de serie', sec: (q, b) => `Cuarto ${q}, sección ${b}`, preview: 'Previa',
      note: 'En el cuadro, los ganadores de los partidos 1 y 2, 3 y 4, etc. se enfrentan en la segunda ronda.',
      stars: ['Luke Littler', 'Cristo Reyes', 'Jesus Salate'],
      faqStar: (n, opp, champ) => [`¿Contra quién juega ${n} en la primera ronda del Mundial de Dardos 2027?`, `${champ ? 'El vigente campeón ' : ''}${n} se enfrenta a ${opp} en la primera ronda.`],
      faqWhen: date => ['¿Cuándo fue el sorteo del Mundial de Dardos?', `El sorteo se celebró el ${date}. El torneo se juega del 11 de diciembre de 2026 al 3 de enero de 2027 en el Alexandra Palace de Londres.`],
      faqField: ['¿Cuántos jugadores participan en el Mundial de Dardos?', '128 jugadores. Todos empiezan en la primera ronda y los 32 cabezas de serie no pueden cruzarse entre sí antes de la tercera ronda.'],
      toSched: 'Calendario del Mundial', toBracket: 'Cuadro', toPrize: 'Premios' },
    // Turnierbaum
    bracket: { url: '/es/cuadro-mundial-dardos/', crumb: 'Cuadro del Mundial',
      title: 'Cuadro Mundial de Dardos 2027: todas las rondas hasta la final',
      desc: 'Cuadro completo del Mundial de Dardos 2027: los 128 jugadores, quién puede cruzarse con quién en cada ronda y los ganadores según se juegan.',
      h1: 'Cuadro del Mundial de Dardos <span>2027</span>', intro: 'Los 128 jugadores, desde la primera ronda hasta la final del 3 de enero. Los ganadores avanzan automáticamente en cuanto se juega cada partido.',
      share: 'Mundial de Dardos 2027: el cuadro', qH: 'Los cuatro cuartos del cuadro', q: n => `Cuarto ${n}`,
      note: 'Desliza o desplázate para ver todas las rondas. Toca un partido de primera ronda para abrir su página con horario, dónde verlo y previa.',
      best: n => `Al mejor de ${n} sets`, winner: n => `Ganador partido ${n}`, open: 'por decidir' },
    // Preisgeld
    prize: { url: '/es/premios-mundial-dardos/', crumb: 'Premios del Mundial',
      title: 'Premios Mundial de Dardos 2027: 1 millón de libras al campeón',
      desc: 'Premios del Mundial de Dardos 2027 ronda a ronda: 1 millón de libras para el campeón, 5 millones en total y 15.000 £ por caer en primera ronda.',
      h1: 'Premios del Mundial de Dardos <span>2027</span>', intro: '1 millón de libras para el campeón del mundo y 5 millones en total. Esto es lo que paga cada ronda en el Ally Pally.',
      share: 'Mundial de Dardos 2027: los premios', th: ['Ronda', 'Jugadores', 'Premio por jugador'], euro: false,
      rows: ['Campeón', 'Subcampeón', 'Semifinalistas', 'Cuartofinalistas', 'Octavos de final', 'Tercera ronda', 'Segunda ronda', 'Primera ronda'],
      note: 'Cantidades según el Mundial 2026. La PDC no ha anunciado cambios para 2027.',
      rankH: 'Por qué el Mundial mueve el ranking', rankP: oom => `La <a href="${oom}">Orden de Mérito de la PDC</a> suma los premios de los dos últimos años. Por eso el Mundial cambia el ranking más que ningún otro torneo.`,
      faq: [['¿Cuánto gana el campeón del Mundial de Dardos?', 'El campeón del mundo se lleva 1 millón de libras, el mayor premio de los dardos. El cheque del ganador se duplicó, desde 500.000 £, a partir del Mundial 2026.'],
        ['¿Cuánto dinero se reparte en el Mundial de Dardos?', 'Se reparten 5 millones de libras en total. Caer en primera ronda ya supone 15.000 £.'],
        ['¿Hay un premio por hacer un nueve dardos?', 'En el Mundial 2026 había un premio de 60.000 £ por un nueve dardos (leg perfecto). La PDC confirma antes del torneo si se mantiene para 2027.']] }
  },

  // WM-Ergebnisse (scripts/wm-results-intl.mjs).
  wmRes: { url: '/es/resultados-mundial-dardos/', crumb: 'Resultados', hub: ['Mundial 2027', '/es/mundial-dardos/'],
  title: 'Resultados Mundial de Dardos 2027: marcadores y eliminados',
  desc: (n, d) => `Todos los resultados del Mundial de Dardos 2027 en el Ally Pally (a ${d}): ${n} partidos jugados, marcadores por ronda y quién sigue vivo o está eliminado.`,
  h1: 'Resultados del Mundial de Dardos <span>2027</span>', intro: (r, a, f) => `Todos los marcadores del Ally Pally por ronda, de lo más reciente a lo más antiguo. ${r ? `Ahora se juega: ${r}; siguen vivos ${a} de ${f} jugadores.` : ''}`,
  stand: (s, d, a) => `Actualizado: ${s} (hora peninsular) – ${d} de ${a} partidos programados terminados. Se actualiza cada 30 minutos.`,
  open: n => `${n} ${n === 1 ? 'partido' : 'partidos'} por jugar`, out: '¿Quién está eliminado del Mundial de Dardos 2027?', alive: 'Siguen vivos', outIn: r => `Eliminados en ${String(r).toLowerCase()}`,
  stat: 'Mejores promedios hasta ahora', statNote: (n, d) => `Sobre ${n} de ${d} partidos terminados con estadísticas.`, th: ['Jugador', 'Promedio', 'Partido'],
  near: [['Calendario', '/es/calendario-mundial-dardos/'], ['Cuadro', '/es/cuadro-mundial-dardos/'], ['En directo', '/es/resultados-en-directo/'], ['Premios', '/es/premios-mundial-dardos/'], ['Pronósticos', '/es/pronosticos-dardos/'], ['Noticias de dardos', '/es/noticias/']],
  locale: 'es-ES', tz: 'Europe/Madrid', beat: (w, s, l) => `${w} ganó a ${l} por ${s}`,
  latestQ: '¿Cuáles son los últimos resultados del Mundial de Dardos?' },

  // Rundennamen auf der Ergebnisseite (Mehrzahl).
  rn: { '1. Runde': 'Primera ronda', '2. Runde': 'Segunda ronda', '3. Runde': 'Tercera ronda', Achtelfinale: 'Octavos de final', Viertelfinale: 'Cuartos de final', Halbfinale: 'Semifinales', Finale: 'Final' },

  // Turnierbaum-Unterseiten (scripts/bracket-pages.mjs). sub = Unteradressen (fertig, nicht ändern).
  bp: {
      sub: ['cuarto-1/', 'cuarto-2/', 'cuarto-3/', 'cuarto-4/', 'semifinales-final/'],
      q: n => `Cuarto ${n}`, fin: 'Semifinales y final', bo: n => `Al mejor de ${n} sets`, nM: n => n === 1 ? '1 partido' : `${n} partidos`,
      duel: n => `Partido ${n}`, winner: n => `Ganador partido ${n}`, open: 'por decidir', champ: 'Campeón del mundo 2027', champOpen: 'se decide el 3 de enero',
      fav: 'Favorito', top: 'Cabezas de serie', alive: a => `Siguen vivos ${a} de 32 jugadores`, go: q => `Abrir ${q}`, goFin: 'Abrir semifinales y final',
      ger: null, overview: 'Vista general', match: 'Página del partido',
      expH: 'Cómo funcionan los cuatro cuartos del cuadro',
      exp: (s1q, s2q, sameHalf) => `<p>El Mundial arranca con <b>128 jugadores</b> en <b>64 partidos de primera ronda</b>. Para que el cuadro se lea mejor, lo dividimos en <b>cuatro cuartos iguales</b> de 32 jugadores cada uno. Por el reparto de cabezas de serie, en cada cuarto hay exactamente uno de los cuatro grandes favoritos.</p>
  <p>Dentro de cada cuarto se avanza ronda a ronda: <b>32 → 16 → 8 → 4 → 2 jugadores</b>. Quien gana el partido de cuartos de final gana su cuarto y se mete en las <b>semifinales</b> del Alexandra Palace.</p>
  <p>La primera semifinal enfrenta al ganador del cuarto 1 con el del cuarto 2; la segunda, al del cuarto 3 con el del cuarto 4. ${sameHalf ? '' : `El cabeza de serie n.º 1 (cuarto ${s1q}) y el n.º 2 (cuarto ${s2q}) están en mitades distintas, así que solo pueden cruzarse en la <b>final del 3 de enero</b>.`}</p>`,
      qIntro: (q, o, fav) => `Todos los partidos del cuarto ${q}, desde la primera ronda hasta los cuartos de final${fav ? `; el favorito es ${fav}` : ''}. El ganador se cruza en semifinales con el ganador del cuarto ${o}.`,
      finIntro: 'Los cuatro ganadores de cada cuarto juegan las semifinales por una plaza en la final del 3 de enero.',
      sfNote: (a, b) => `Semifinal: ganador del cuarto ${a} vs. ganador del cuarto ${b}`,
      title: q => `Cuadro Mundial de Dardos 2027: ${q} | Darts aktuell`, desc: (q, fav) => `Cuadro del Mundial de Dardos 2027, ${q.toLowerCase()}: de la primera ronda a cuartos de final${fav ? `, con ${fav} como favorito` : ''}, con resultados.`,
      finTitle: 'Cuadro Mundial de Dardos 2027: semifinales y final', finDesc: 'Semifinales y final del Mundial de Dardos 2027 en el Alexandra Palace, con los resultados en cuanto se jueguen.'
    },

  // Ergebnis-Block auf den WM-Spielseiten (scripts/wm-result.mjs).
  wmResult: {
    h: 'Resultado', loc: 'es-ES', tz: 'Europe/Madrid', uhr: ' h', vs: 'vs.',
    won: (w, s, l) => `<b>${w}</b> ganó a ${l} por ${s} en sets y pasa a la segunda ronda.`,
    inR: r => 'en ' + ({ '2. Runde': 'la segunda ronda', '3. Runde': 'la tercera ronda', 'Achtelfinale': 'los octavos de final', 'Viertelfinale': 'los cuartos de final', 'Halbfinale': 'las semifinales', 'Finale': 'la final' }[r] || r),
    out: (l, gbp) => `${l} queda eliminado y se lleva ${gbp}.`,
    next: 'Próximo partido', lock: 'Cierre de pronósticos', tip: 'Pronostica este partido',
    nextOpp: (w, o, via) => `En la segunda ronda, ${w} se enfrenta a ${o}${via ? ` (${via})` : ''}. La fecha se conocerá con el calendario de la PDC.`,
    nextOpen: (w, nb) => `En la segunda ronda, ${w} se enfrenta al ganador del ${nb}.`,
    via: (s, l) => `ganó a ${l} por ${s}`,
    pathH: w => `El camino de ${w} a partir de aquí`, th: ['Ronda', 'Fecha', 'Rival', 'Resultado'], open: 'por jugar',
    elim: (w, rd, o) => `${w} cayó ${rd} ante ${o}.`,
    champ: w => `${w} es el campeón del mundo 2027.`,
    all: w => `Todos los partidos de ${w}`,
    title: (a, b, s) => [`${a} vs. ${b} ${s}: resultado Mundial de Dardos 2027`, `${a} vs. ${b} ${s}: resultado y próximo partido`, `${a} vs. ${b} ${s}: resultado Mundial 2027`].find(t => t.length <= 62) || `${a} vs. ${b} ${s}: resultado`,
    desc: (w, l, s) => `Resultado del Mundial de Dardos 2027: ${w} ganó a ${l} por ${s}. Próximo rival del ganador, fecha y su camino en el cuadro.`,
    faqQ: (a, b) => `¿Cómo quedó el ${a} vs. ${b}?`, faqA: (w, l, s) => `${w} ganó a ${l} por ${s} en sets.`,
    faqNextQ: w => `¿Contra quién juega ahora ${w}?`
  },

  // Tippspiel-Seite: Live-Zahlen, Top 10, nächste Spiele, FAQ (scripts/tipp-live.mjs).
  tippLive: {
    locale: 'es-ES', tz: 'Europe/Madrid', uhr: ' h', asOf: 'Actualizado',
    players: 'jugadores registrados', tips: 'pronósticos hechos', active: 'ya han pronosticado',
    roundProg: (r, d, n) => `${r}: ${d} de ${n} partidos jugados`,
    lbH: 'Clasificación en vivo: el top 10 de los pronósticos', lbTh: ['Puesto', 'Jugador', 'Puntos', 'Exactos'],
    lbNote: (st) => `${st}. Clasificación general de todos los jugadores, puntuada con las reglas de abajo. Cada jugador elige su propio nombre.`,
    lbAll: 'Clasificación completa', lbEmpty: 'Todavía no hay puntos: la tabla se llena con el primer resultado.',
    nextH: 'Próximos partidos del Mundial para pronosticar', lockH: 'Cierre de pronósticos', nextBtn: 'Pronosticar ya', sched: 'Calendario completo',
    resH: 'Últimos resultados', resBtn: 'Todos los resultados en el calendario',
    grpH: 'Crea tu propia liga: amigos, compañeros o tu club de dardos',
    grpP: 'Tu liga privada con su propia clasificación. Gratis, sin apuestas y lista en un minuto. Pronosticas una sola vez: tus pronósticos cuentan en todas las ligas en las que estés.',
    grpSteps: [['Ponle nombre', 'Por ejemplo, «Los del Bar Paco» o «Contabilidad».'], ['Comparte el enlace', 'Por WhatsApp, por email o en el chat del grupo. Quien abra el enlace, entra.'], ['Compite con ellos', 'Una clasificación propia y los pronósticos de todos en cuanto empieza cada partido.']],
    grpBtn: 'Crear una liga', grpPick: 'Vale para cualquier grupo: amigos, oficina, club, familia, el equipo del bar.',
    introLive: (r, d, n, lock) => `El Mundial está en marcha. ${r}: ${d} de ${n} partidos jugados.${lock ? ` Próximo cierre de pronósticos: ${lock}.` : ''}`,
    introPre: lock => `El Mundial empieza el 11 de diciembre de 2026.${lock ? ` Primer cierre de pronósticos: ${lock}.` : ''}`,
    introPost: 'El Mundial 2027 ha terminado. La clasificación sigue disponible y llegan los próximos torneos de la PDC.',
    fJoinQ: '¿Todavía puedo unirme a los pronósticos del Mundial?',
    fJoinA: (r, open, lock) => `Sí. Ahora se juega: ${r}, con ${open} ${open === 1 ? 'partido' : 'partidos'} por jugar${lock ? ` y el próximo cierre de pronósticos ${lock}` : ''}. Después vienen todas las rondas hasta la final del 3 de enero de 2027. No puedes puntuar en partidos que ya han empezado, pero las rondas finales cuentan igual.`,
    fJoinPost: 'El Mundial 2027 ha terminado. Aún puedes registrarte y pronosticar los próximos torneos de la PDC.',
    fLeadQ: '¿Quién lidera los pronósticos de dardos?',
    fLeadA: (st, top) => `En cabeza: ${top.map(r => `${r.display_name} (${r.points} puntos)`).join(', ')}. ${st}.`,
    fCountQ: '¿Cuánta gente juega a los pronósticos de dardos?',
    fCountA: (st, p, a, t) => `${p} jugadores registrados, de los que ${a} ya han pronosticado, con ${t} pronósticos en total. ${st}.`,
    fLockQ: '¿Cuándo es el próximo cierre de pronósticos?',
    fLockA: (lock, n) => `El próximo cierre es ${lock}, cuando empieza la sesión con ${n === 1 ? 'el próximo partido' : `los próximos ${n} partidos`}. Hasta entonces puedes cambiar tus pronósticos.`
  },

  // Seite Darts-Regeln (scripts/rules.mjs). Links in links: deutsche Adressen lassen (werden automatisch umgeschrieben).
  rules: {
    url: '/es/reglas-dardos/', crumb: 'Reglas de los dardos', home: 'Inicio',
    title: 'Reglas de los dardos: 501, cierre en doble, legs y sets',
    desc: 'Reglas de los dardos para principiantes: cómo funcionan el 501 y el cierre en doble, altura de la diana y distancia de tiro, legs y sets, bust y checkouts.',
    h1: 'Reglas de los <span>dardos</span>', intro: 'Todo lo que necesitas para tu primera partida y para seguir el Mundial de Dardos, explicado de forma sencilla.',
    s: [
      ['Los dardos en una frase', 'Cada jugador empieza con <b>501</b> puntos y lanza tres dardos por turno. Lo que anota se resta, y gana el leg el primero que llega exactamente a <b>cero</b> cerrando en un <b>doble</b>.'],
      ['La diana', 'La diana tiene 20 sectores numerados, con el 20 arriba. Cada sector tiene dos zonas de simple, el fino <b>anillo de dobles</b> exterior y el <b>anillo de triples</b> interior. En el centro está el <b>bull</b>: el bull exterior vale 25 y el centro (bullseye) 50, y el bullseye cuenta como doble. Las dianas profesionales son de fibras de sisal prensadas (punta de acero o steel); en los bares de España son muy habituales las dianas electrónicas (soft).'],
      ['Altura y distancia', 'El centro del bullseye está a <b>1,73 m</b> del suelo. La línea de tiro (oche) está a <b>2,37 m</b> de la cara de la diana; la diagonal del bull a la línea es de 2,93 m. En los dardos electrónicos (punta blanda) la distancia es de 2,44 m.'],
      ['Una tirada', 'Se lanzan tres dardos por turno (tirada). El máximo es <b>180</b> (tres triples 20). Los dardos que rebotan o caen fuera de la diana no puntúan y no se repiten.'],
      ['Cierre en doble y bust', 'Un leg se tiene que cerrar en un doble o en el bullseye: es el <b>double out</b> o cierre en doble. Si anotas más de lo que necesitas, te quedas exactamente en 1 o llegas a cero sin doble, te has pasado (<b>bust</b>): la tirada no cuenta y vuelves a la puntuación que tenías.'],
      ['Legs y sets', 'Una partida de 501 a cero es un <b>leg</b>. Muchos torneos se juegan a un número de legs. El Mundial se juega por <b>sets</b>: un set lo gana el primero que se lleva 3 legs, y la final es al mejor de 13 sets.'],
      ['¿Quién empieza?', 'Los jugadores hacen el <b>bull-up</b>: cada uno lanza un dardo al centro y empieza el primer leg quien quede más cerca. Después, el saque se alterna leg a leg.'],
      ['Checkouts', 'El cierre más alto posible es <b>170</b> (T20, T20, bull). Algunas puntuaciones por debajo de 170 no se pueden cerrar con tres dardos: 169, 168, 166, 165, 163, 162 y 159. Nuestra <a href="/es/calculadora-checkout/">tabla de checkout</a> muestra el mejor camino para cada puntuación.'],
      ['Términos clave', '<b>Average (promedio)</b>: puntos por tirada de tres dardos. <b>Nueve dardos (9-darter)</b>: un leg perfecto con el mínimo de nueve dardos. <b>Madhouse</b>: quedarse en 2 y necesitar el doble 1. <b>Ton-plus finish</b>: un cierre de 100 o más. <b>Shanghai</b>: simple, doble y triple del mismo número en una tirada.']],
    faq: [['¿Cómo se juega al 501 en los dardos?', 'Los dos jugadores empiezan con 501 y restan lo que anotan. Gana el leg el primero que llega exactamente a cero cerrando en un doble.'],
      ['¿A qué altura se cuelga una diana?', 'El centro del bullseye debe estar a 1,73 m del suelo; la línea de tiro, a 2,37 m de la diana (2,44 m en dardos electrónicos).'],
      ['¿Qué significa cerrar en doble (double out)?', 'Que el leg se tiene que terminar con un dardo en un doble o en el bullseye.'],
      ['¿Qué pasa si te pasas (bust)?', 'Si bajas de cero, te quedas en 1 o llegas a cero sin doble, la tirada se anula y tu puntuación se queda como estaba.'],
      ['¿Cuál es la puntuación máxima con tres dardos?', '180: tres triples 20.']],
    more: 'Sigue leyendo', links: [['/darts-punkte-rechner/', 'Marcador de dardos'], ['/checkout-rechner/', 'Tabla de checkout de 170 a 2'], ['/darts-wm-spielplan/', 'Calendario del Mundial'], ['/darts-tippspiel/', 'Juego de pronósticos gratis']]
  },

  // Seite Darts-Tipps (scripts/tipps.mjs).
  tipps: {
    url: '/es/consejos-dardos/', crumb: 'Consejos de dardos', home: 'Inicio',
    title: 'Consejos de dardos para principiantes: técnica y entrenamiento',
    desc: 'Mejora en los dardos: postura, agarre, técnica de lanzamiento y puntería para principiantes, más rutinas como el Bob’s 27 y un plan de entrenamiento.',
    h1: 'Consejos de dardos: <span>mejora tu juego</span>', intro: 'De lo básico a un plan de entrenamiento: acierta más veces el triple 20 y cierra con confianza.',
    s: [
      ['#', 'Para principiantes'],
      ['La postura correcta', 'Colócate en la línea de tiro con el pie del lado con el que lanzas delante: el derecho si eres diestro. La mayoría de jugadores se pone algo de lado, con el pie delantero apuntando más o menos hacia la diana. Alrededor de <b>dos tercios del peso</b> van sobre la pierna delantera; la de atrás solo sirve para mantener el equilibrio. Lo más importante: colócate <b>siempre igual</b>. Elige un punto de la línea para la punta del pie.'],
      ['El agarre', 'Sujeta el dardo <b>sin apretar</b>, un poco como un bolígrafo, con tres o cuatro dedos y la punta ligeramente hacia arriba. Si aprietas hasta que se te ponen blancos los nudillos, el lanzamiento se desvía. No hay un único agarre correcto, pero el dardo tiene que quedar <b>en el mismo sitio</b> de la mano en cada lanzamiento.'],
      ['El movimiento de lanzamiento', 'Casi solo se mueve el <b>antebrazo</b>. El codo se queda más o menos quieto y solo sube un poco al final. Lleva el dardo hacia atrás con calma hasta justo delante de la cara, acelera de forma fluida y suéltalo. Después de soltarlo, la mano sigue <b>apuntando al objetivo</b> (acompañamiento): no frenes en seco ni empujes el dardo.'],
      ['La puntería', 'Ojo, dardo y objetivo forman una línea. Apunta con el ojo dominante y no «al 20», sino al <b>punto más pequeño posible</b>: un agujero concreto del triple 20. Cuanto más pequeño sea el objetivo en tu cabeza, más juntos quedarán los dardos.'],
      ['La respiración', 'Respira una vez con calma antes de cada tirada. Lanza en la <b>pausa natural</b>, cuando el pecho está quieto, normalmente a mitad de la espiración. No aguantes la respiración hasta que resulte incómodo. Si estás nervioso, prueba la respiración cuadrada: 4 segundos inspirando, 4 aguantando, 4 espirando.'],
      ['Ritmo y rutina', 'Los buenos jugadores hacen lo mismo antes de cada dardo: colocar los pies, asentar el dardo, apuntar, lanzar. Esa <b>rutina</b> mantiene tu lanzamiento igual bajo presión. No lances con prisa, pero tampoco tardes tanto que empieces a darle demasiadas vueltas.'],
      ['El material adecuado', 'Para empezar, los dardos de punta de acero de <b>21 a 25 gramos</b> son una buena opción. Cuelga bien la diana: centro del bullseye a <b>1,73 m</b> del suelo y línea de tiro a <b>2,37 m</b> de la diana. Una buena iluminación sin sombras importa más que un juego de dardos caro.'],
      ['Primeros juegos de práctica', '<b>Around the Clock</b> (la vuelta al reloj): acierta del 1 al 20 en orden y termina en el bull; más adelante, solo dobles. <b>Objetivo 60</b>: cuenta diez tiradas al 20 e intenta subir tu promedio. Y dedica unos minutos al día a <b>un doble favorito</b>, como el D16 o el D20.'],
      ['#', 'Para jugadores avanzados'],
      ['Puntuar con regularidad', 'Mide tu <b>promedio de tres dardos</b> con frecuencia, por ejemplo en 20 tiradas al triple 20, y apúntalo. Si un dardo te tapa el triple 20, cambia al <b>triple 19</b> en lugar de deshacer tu agrupación. El objetivo no es el 180 ocasional, sino que tus malas tiradas sean menos malas.'],
      ['Practicar dobles con el Bob’s 27', 'La rutina clásica de dobles: empiezas con <b>27 puntos</b> y lanzas tres dardos al doble 1, luego al doble 2 y así hasta el doble 20 y, por último, al bull. Cada acierto suma el valor del doble; si fallas los tres dardos, se resta. Si bajas de cero, se acaba la ronda. Apunta tu puntuación para ver si mejora tu <b>porcentaje de checkout</b>.'],
      ['Apréndete los caminos de cierre', 'Los profesionales no calculan: se <b>saben</b> los caminos. Apréndete los cierres más habituales desde 170 hacia abajo, por ejemplo con nuestra <a href="/checkout-rechner/">tabla de checkout</a>. Recuerda también las puntuaciones que no se pueden cerrar con tres dardos: 169, 168, 166, 165, 163, 162 y 159.'],
      ['Déjate bien el cierre', 'Si no puedes cerrar, déjate un <b>doble cómodo</b>, como 32 (D16) o 40 (D20). Los números pares son mejores que los impares, porque si fallas al simple te sigue quedando un doble. El 32 es muy popular porque si fallas al 16 simple aún te queda el D8 y después el D4.'],
      ['La rutina del 121', 'Empieza en <b>121</b> e intenta cerrar en nueve dardos o menos. Si lo consigues, pasa a 122; si no, sigue en 121. Entrena justo lo que gana partidos: puntuar, dejarse el cierre y acertar dobles con el reloj en contra.'],
      ['Cabeza y presión', 'Muchos partidos se ganan con la cabeza. Mantén tu <b>rutina</b> incluso después de una mala tirada y piensa solo en el siguiente dardo. Practica la presión a propósito, por ejemplo con ejercicios de «dardo de partido», en los que tienes un solo intento al doble antes de volver a empezar.'],
      ['Un plan de entrenamiento sencillo', 'Mejor <b>tres o cuatro veces por semana, de 45 a 60 minutos</b>, que una vez durante tres horas. Ejemplo: 10 minutos de calentamiento, 20 de puntuación, 20 de dobles y cierres y 10 jugando un partido. Para cuando estés cansado: los lanzamientos cansados crean malos hábitos. De vez en cuando, grábate lanzando de perfil.'],
      ['Errores frecuentes', 'El brazo se va hacia un lado, el tronco se mueve durante el lanzamiento, el codo cae, el agarre cambia de un dardo a otro o lanzas demasiado rápido. Trabaja <b>una sola cosa cada vez</b>: si no, cambian demasiadas cosas a la vez.']],
    faq: [['¿Cómo puedo mejorar rápido en los dardos?', 'Practica con regularidad en sesiones cortas, mantén siempre la misma postura y el mismo agarre, y apunta tu promedio y tu porcentaje de checkout para ver tu progreso.'],
      ['¿Qué peso de dardo es bueno para principiantes?', 'Los dardos de punta de acero de entre 20 y 24 gramos son un buen punto de partida. Sobre todo, el dardo tiene que resultarte cómodo.'],
      ['¿Cómo hay que respirar al lanzar dardos?', 'Respira con calma antes de la tirada y lanza en la pausa natural, cuando el pecho está quieto.'],
      ['¿Cómo se practican los dobles?', 'Con rutinas como el Bob’s 27 o el Around the Clock solo a dobles, además de un doble favorito, como el D16 o el D20, que practiques a menudo.'],
      ['¿Cuánto tiempo hay que entrenar a los dardos?', 'Tres o cuatro sesiones por semana de 45 a 60 minutos dan más resultado que sesiones muy largas de vez en cuando.']],
    more: 'Sigue leyendo', links: [['/darts-regeln/', 'Reglas de los dardos explicadas'], ['/checkout-rechner/', 'Tabla de checkout de 170 a 2'], ['/darts-punkte-rechner/', 'Marcador de dardos'], ['/darts-tippspiel/', 'Juego de pronósticos gratis']]
  },

  // Newsletter-Seite (scripts/newsletter.mjs).
  newsletter: {
    url: '/es/boletin/', crumb: 'Boletín', home: 'Inicio',
    title: 'Boletín de dardos: la semana de los dardos por email',
    desc: 'Boletín semanal de dardos gratis: lo más destacado del Mundial de Dardos y de la PDC, lo que viene y la clasificación de los pronósticos. Baja cuando quieras.',
    h1: 'Boletín de <span>dardos</span>', intro: 'La semana de los dardos, una vez por semana en tu correo: gratis y sin anuncios de casas de apuestas.',
    get: 'Qué recibirás', items: ['Las grandes noticias de dardos de la semana: Mundial, Premier League y todos los grandes torneos de la PDC', 'Los próximos torneos y fechas', 'La clasificación actual de los pronósticos e ideas para tu propia liga'],
    formH: 'Suscríbete gratis', label: 'Tu correo electrónico', ph: 'nombre@ejemplo.com', btn: 'Suscribirme',
    legal: 'Primero te enviamos un email para confirmar (doble opt-in). Cada envío incluye un enlace para darte de baja con un clic. Más información en la <a href="/datenschutz.html#newsletter">política de privacidad (en alemán)</a>.',
    faq: [['¿Cada cuánto se envía el boletín?', 'Una vez por semana, normalmente los viernes. Durante el Mundial, quienes juegan a los pronósticos pueden activar además emails diarios con el resumen de la jornada.'],
      ['¿El boletín cuesta algo?', 'No, es gratis.'],
      ['¿Cómo me doy de baja?', 'Cada envío lleva al final un enlace para darte de baja. Basta con un clic.']],
    share: 'La semana de los dardos, gratis en tu correo 📬'
  },

  // Navigation (Menü + Untermenüs), Startseiten-Kacheln, Spieler-Übersicht, abgeleitete Seiten Turniere/Weltmeister, WM-Übersicht (scripts/v2.mjs).
  v2: {
    home: '/es/', pl: '/es/jugadores/', menu: [
      ['Mundial 2027', '/es/mundial-dardos/', [['Calendario', '/es/calendario-mundial-dardos/'], ['Resultados', '/es/resultados-mundial-dardos/'], ['Cuadro', '/es/cuadro-mundial-dardos/'], ['Sorteo', '/es/sorteo-mundial-dardos/'], ['Premios', '/es/premios-mundial-dardos/'], ['En directo', '/es/resultados-en-directo/']]],
      ['Directo', '/es/resultados-en-directo/', []],
      ['Pronósticos', '/es/pronosticos-dardos/', [['Pronosticar', '/es/pronosticos-dardos/pronosticar/'], ['Liga Oche', '/es/pronosticos-dardos/'], ['Clasificación', '/es/pronosticos-dardos/clasificacion/'], ['Crear una liga', '/es/pronosticos-dardos/#gruenden']]],
      ['Jugadores', '/es/jugadores/', [['Todos los jugadores (A–Z)', '/es/jugadores/'], ['Clasificación PDC', '/es/clasificacion-pdc/']]],
      ['Noticias', '/es/noticias/', [['Últimas noticias', '/es/noticias/']]],
      ['Torneos', '/es/torneos-dardos/', [['Calendario', '/es/torneos-dardos/'], ['Campeones del mundo', '/es/campeones-del-mundo/']]],
      ['Jugar', '/es/marcador-dardos/', [['Marcador de dardos', '/es/marcador-dardos/'], ['Tabla de checkout', '/es/calculadora-checkout/'], ['Reglas de los dardos', '/es/reglas-dardos/'], ['Consejos para mejorar', '/es/consejos-dardos/']]],
      ['Nosotros', '/ueber-uns/', [['Quiénes somos (en alemán)', '/ueber-uns/']]]
    ], open: 'Abrir menú', close: 'Cerrar menú', allPl: 'Todos los jugadores', allPlH: 'Todos los <span>jugadores</span>', allPlS: 'Perfiles con puesto en la Orden de Mérito, premios y recorrido en el Mundial, ordenados por país.',
      rank: 'Orden de Mérito', prize: 'Premios (2 años)', wmS: 'Mundial 2027', inWm: 'participa', notWm: 'no participa', out: 'eliminado', alive: 'sigue vivo', noRank: 'sin ranking',
      tiles: 'Todo sobre <span>dardos</span>', tilesS: 'Elige tu sección.', allNews: 'Todas las noticias',
      tileTxt: ['Calendario, resultados, cuadro y premios', 'Liga Oche: pronósticos, ligas privadas y clasificación', 'Perfiles y la Orden de Mérito', 'Lo último del mundo de los dardos', 'Calendario y todos los campeones del mundo', 'Marcador, tabla de checkout y reglas'],
      tour: ['/es/torneos-dardos/', 'Torneos de dardos 2026/27: calendario PDC y ganadores', 'Todos los grandes torneos de la PDC con sus fechas y los ganadores de 2026.', 'Calendario de <span>torneos</span>', 'Todos los grandes torneos de la PDC de los próximos meses y quién ganó los títulos en 2026.'],
      champ: ['/es/campeones-del-mundo/', 'Campeones del mundo de dardos PDC: lista desde 1994', 'Todos los campeones del mundo de la PDC desde 1994, récords y el Mundial 2027 en cifras.', 'Campeones <span>del mundo</span>', 'Todos los campeones del mundo de la PDC, récords y el Mundial 2027 en cifras.'],
      plIdx: ['/es/jugadores/', 'Jugadores de dardos A–Z: perfiles, ranking PDC y Mundial 2027', 'Todos los profesionales de los dardos con perfil: ranking, premios, país y recorrido en el Mundial 2027.'],
    // Spieler-Übersicht: Gruppe ohne Land, Zahlenformat Preisgeld
    others: 'Otros', moneyLoc: 'es-ES',
    // WM-Übersicht /es/mundial-dardos/: [Titel, Description, H1, Einleitung, Überschrift Spiele-Liste], Name im SportsEvent, Kachel-Texte je Unterseite
    hub: ['Mundial de Dardos 2027: calendario, resultados y cuadro', 'Todo sobre el Mundial de Dardos 2027 en el Ally Pally: calendario con horarios, cuadro, sorteo, premios, dónde verlo y los 64 partidos de primera ronda.', 'Mundial de Dardos <span>2027</span>', 'Del 11 de diciembre de 2026 al 3 de enero de 2027 en el Alexandra Palace de Londres. En España y Latinoamérica se ve en PDCTV (de pago). Elige tu sección.', 'Todos los partidos de primera ronda'],
    hubName: 'Mundial de Dardos 2027',
    td: { '/es/calendario-mundial-dardos/': 'Todos los partidos con horarios', '/es/resultados-mundial-dardos/': 'Todos los marcadores por ronda y los eliminados', '/es/cuadro-mundial-dardos/': 'El camino a la final de un vistazo', '/es/sorteo-mundial-dardos/': 'Todos los emparejamientos de primera ronda', '/es/premios-mundial-dardos/': 'Hasta 1 millón de libras para el campeón', '/es/resultados-en-directo/': 'Sets y legs en vivo' },
    // Ländernamen (Flaggen-Tooltips, Spieler nach Ländern, Liveticker)
    cname: { usa: 'Estados Unidos', tur: 'Turquía', mac: 'Macao', arg: 'Argentina', por: 'Portugal', rsa: 'Sudáfrica', eng: 'Inglaterra', sco: 'Escocia', wal: 'Gales', nir: 'Irlanda del Norte', irl: 'Irlanda', ned: 'Países Bajos', ger: 'Alemania', bel: 'Bélgica', fra: 'Francia', aut: 'Austria', hun: 'Hungría', ltu: 'Lituania', esp: 'España', lat: 'Letonia', pol: 'Polonia', cze: 'Chequia', slo: 'Eslovenia', swe: 'Suecia', sui: 'Suiza', aus: 'Australia', nzl: 'Nueva Zelanda', can: 'Canadá', jpn: 'Japón', chn: 'China', hkg: 'Hong Kong', ind: 'India', phi: 'Filipinas', ken: 'Kenia' }
  },

  // Fußzeilen-Link zur App (die App ist deutsch).
  appFoot: 'App (en alemán)',

  // Texte der Browser-Skripte (werden beim Bauen eingesetzt).
  client: {
    // Liveticker (live.js)
    live: { tz: 'Europe/Madrid', loc: 'es-ES', upN: 'A continuación', nowH: 'En juego', live: 'EN DIRECTO', kick: 'Inicio', kickCa: 'Inicio aprox.', done: 'Terminado', det: 'Detalles', detH: 'Estadísticas del partido', setLog: 'Set a set', stAvg: 'Promedio (3 dardos)', st180: '180', st140: '140+', st100: '100+', stCo: '% de checkout', stHi: 'Cierre más alto', stWait: 'Cargando estadísticas: vuelve a mirar en un rato.', stNone: 'No hay estadísticas para este partido.', next: 'Más tarde', sets: 'Sets', legs: 'Legs del set', upd: 'Actualizado', none: 'Los resultados en directo empiezan el viernes 11 de diciembre a las 20:00 h (hora peninsular) con la inauguración en el Alexandra Palace. A partir de ahí verás aquí todos los partidos del día con el marcador en vivo y los resultados: la página se actualiza sola.', noDay: 'No hay partidos este día.', err: 'Ahora mismo no se han podido cargar los marcadores. Lo intentamos de nuevo en 30 segundos.', session: 'Sesión', uhr: ' h', today: 'Hoy', bo: 'Al mejor de', sched: '/es/calendario-mundial-dardos/', schedT: 'Calendario completo', tipp: '/es/pronosticos-dardos/', rankL: '/es/pronosticos-dardos/clasificacion/', tippT: 'Haz tus pronósticos', rankH: 'Pronósticos en vivo: <span>top 10</span>', rankP: 'pts', rankA: 'Clasificación completa', rankE: 'La clasificación se llena en cuanto terminan los primeros partidos.', rankU: 'Se actualiza automáticamente después de cada resultado.' },
    // Gesamttabelle Tippspiel (tabelle.js)
    tabelle: { loc: 'es-ES', err: 'No se pudo cargar la clasificación.', retry: 'Ahora mismo no se ha podido cargar la clasificación. Lo intentamos de nuevo en un minuto.', tour: 'Torneo', pts: 'puntos', overall: 'General', search: 'Buscar jugador…', players: n => `${n} jugadores`, from: 'de todas las ligas', me: (r, p) => `Vas <b>${r}.º</b> con ${p} puntos`, at: t => `actualizado ${t}`, rank: 'Pos.', player: 'Jugador', exact: 'Exactos', exactT: 'Resultados exactos', win: 'Ganador', winT: 'Ganador acertado', bonus: 'Extra', tips: 'Pronós.', you: 'Tú', none: 'Ningún jugador con ese nombre.', empty: 'Todavía no hay jugadores en este ranking.', group: 'Ranking' },
    // „App aufs Handy“-Hinweis (pwa.js)
    pwa: { title: 'Ten Darts aktuell como app', sub: 'Gratis · en directo y pronósticos', btn: 'Instalar la app', close: 'Cerrar', foot: '📲 Instalar la app',
      iosH: 'Añade la app a tu iPhone', ios1: 'Toca el icono de Compartir abajo (o arriba)', ios2: 'Elige «Añadir a pantalla de inicio» (desplázate un poco hacia abajo si hace falta)', ios3: 'Toca «Añadir» arriba a la derecha y listo',
      gH: 'Añade la app a tu móvil', g1: 'Abre el menú del navegador (⋮ o ☰)', g2: 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio»', g3: 'Confirma: el icono de Darts aktuell ya está en tu móvil', ok: 'Entendido', done: 'Instalada ✓',
      inH: 'Ábrela primero en Safari', in1: 'Estás dentro de una app (p. ej. Google, Instagram o TikTok), que no tiene «Añadir a pantalla de inicio».', in2: 'Toca ⋯ o el icono de Compartir y elige «Abrir en Safari» (o «Abrir en el navegador»)', in3: 'En Safari: icono de Compartir → «Añadir a pantalla de inicio» → «Añadir»', copy: 'Copiar enlace', copied: 'Enlace copiado: pégalo en Safari ✓' },
    // Newsletter-Formular: Rückmeldungen (nl.js)
    nl: { wait: 'Un momento…', sent: 'Ya casi está: te hemos enviado un email. Haz clic en «Confirmar suscripción».', already: 'Ya estás suscrito. ¡Gracias!', bad: 'Introduce un correo electrónico válido.', rate: 'Demasiados intentos. Vuelve a intentarlo más tarde.', err: 'No ha funcionado. Inténtalo de nuevo en un momento.', confirmed: '✅ ¡Gracias! Tu suscripción está confirmada. Recibirás el próximo boletín.', unsubbed: 'Te has dado de baja y ya no recibirás el boletín.', badlink: 'Este enlace no es válido o ha caducado.' },
    // Punkte-Rechner: Sprachansage (D/T = Double/Treble, vl = Stimme), Profile & Statistik, Statistik-Gruppen, Zahlenformat (app.js)
    hsay: { D: 'Doble ', T: 'Triple ', bull: 'Diana', miss: 'Sin puntos', vl: 'es-ES' },
    prof: {guest:'Invitado',newP:'+ Nuevo jugador…',askName:'Nombre del nuevo jugador:',title:'Mis estadísticas',intro:'Crea un jugador y selecciónalo arriba en el marcador. Cada tirada se guarda: aunque pases una semana sin jugar, tus números seguirán ahí la próxima vez.',none:'Todavía no has creado ningún jugador.',create:'Crear jugador',namePh:'Tu nombre',period:'Periodo',p:{g1:'Última partida',g2:'Penúltima partida',g3:'Antepenúltima partida',today:'Hoy',d7:'7 días',d30:'30 días',all:'Todo'},sum:(g,v,l)=>`${g} ${g===1?'partida':'partidas'} · ${l} ${l===1?'leg':'legs'} · ${v} ${v===1?'tirada':'tiradas'}`,same:'Todos tus dardos hasta ahora caen en este periodo: por eso los números coinciden con «Todo». Cada leg cuenta como una partida aparte.',avg:'Promedio (3 dardos)',f9:'Promedio primeros 9',co:'% de checkout',hiS:'Tirada más alta',hiCo:'Cierre más alto',best:'Mejor leg',legs:'Legs ganados',dpl:'Dardos por leg',m180:'180',t140:'140+',t100:'100+',t60:'60+',trV:'Tiradas con triple',trR:'% de triples',busts:'Busts',favD:'Doble favorito',favT:'Triple más acertado',visits:'Tiradas',darts:'Dardos',trend:'Promedio de las últimas partidas',dist:'Reparto de puntuaciones',ach:'Logros',lastPlay:d=>d===0?'Última partida: hoy':d===1?'Última partida: ayer':`Última partida: hace ${d} días`,coNote:'Porcentaje calculado solo con dardos anotados en la diana o en el teclado numérico',noData:'Todavía no hay dardos en este periodo. Selecciona el jugador arriba en el marcador y empieza a lanzar.',rename:'Renombrar',del:'Borrar',delQ:n=>`¿Borrar el jugador «${n}» y todas sus estadísticas?`,exp:'Guardar copia',imp:'Cargar copia',impOk:'Copia cargada.',bakT:'Copia de seguridad',bakLast:d=>`Última copia: ${d}`,bakNever:'Nunca has hecho una copia: mejor guarda una ahora.',bakDone:n=>`Guardada como «${n}» (normalmente en tu carpeta de descargas). En otro dispositivo, ábrela con «Cargar copia».`,bakCopied:'No se pudo descargar: la copia se ha copiado al portapapeles.',impCnt:(p,v)=>`${p} jugadores nuevos y ${v} tiradas nuevas añadidos.`,impSame:'Esta copia ya está completa en este navegador: no hay nada nuevo que añadir.',impBad:'Este archivo no es una copia válida.',backup:'Tus estadísticas solo se guardan en este navegador. Descarga una copia de vez en cuando: también te sirve para pasarlas a otro dispositivo.',vsBefore:(a,b)=>`Últimos 7 días ${a}, antes ${b}`,ins:{f9:d=>d>=0?`Empiezas fuerte: tus primeros 9 dardos están ${d.toFixed(1).replace('.', ',')} puntos por encima de tu promedio.`:`Te dejas puntos al principio: tus primeros 9 dardos están ${(-d).toFixed(1).replace('.', ',')} puntos por debajo de tu promedio.`,co:q=>q<25?`Practicar dobles te vendrá bien: solo aciertas el ${q.toFixed(0)} % de tus dardos al doble.`:`Muy fino en los dobles: aciertas el ${q.toFixed(0)} % de tus dardos al doble.`,pause:(d,a,b)=>`Tras ${d} días sin jugar: tu última partida fue de ${a} de promedio; antes, ${b}.`},A:{first180:'Primer 180',ton:'Cierre de 100+',bull:'Cierre en el bull',big:'Cierre de 170',leg15:'Leg en 15 dardos',leg12:'Leg en 12 dardos',avg60:'Partida con promedio de 60+',avg80:'Partida con promedio de 80+',legs50:'50 legs ganados',streak:'5 días jugados'}},
    profGroups: ['Puntuación', 'Cierres', 'Triples y volumen'],
    loc: 'es-ES'
  }
};
