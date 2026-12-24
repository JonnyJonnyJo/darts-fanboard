# Übersetzung Spanisch (ES) und Französisch (FR)

Stand 24.12.2026, Branch `esfr`. Das Gerüst ist fertig: Der Build erzeugt alle `/es/`- und `/fr/`-Seiten (je ca. 428 Seiten plus News), mit hreflang, Sitemap, Sprachumschalter und Adressen in der Zielsprache. **Alle Texte sind noch englische Kopien.** Eure Aufgabe ist nur noch, Texte zu übersetzen.

**Pflichtlektüre vorher:** `docs/esfr-research.md`. Dort stehen TV-Sender je Land, Suchbegriffe, Spieler mit Länderbezug, Anrede und Formate. Zum Beispiel: Im Spanischen heißt das Tippspiel **„Pronósticos“**, nicht „porra“ (in Mexiko ist das eine Fangruppe) und nicht „polla“ (anderswo vulgär).

## 1. Welche Datei?

| Sprache | Datei | Wer |
|---|---|---|
| Spanisch | `scripts/lang/es.mjs` | ES-Übersetzer |
| Französisch | `scripts/lang/fr.mjs` | FR-Übersetzer |

Jeder arbeitet **nur in seiner Datei**. `scripts/i18n.mjs`, `scripts/build.mjs` und die anderen Skripte bitte nicht anfassen. Wenn dort doch etwas fehlt, notieren und melden.

Beide Dateien haben dieselbe Struktur. Über jedem Block steht ein Kommentar mit `TODO-ÜBERSETZEN`. Wenn der Block fertig ist, löscht ihr das Wort aus dem Kommentar. `node scripts/check-intl.mjs` zählt die offenen Blöcke.

## 2. Die Blöcke und wo sie erscheinen

| Block | Was | Erscheint auf |
|---|---|---|
| `paths`, `base` | Adressen. **Fertig, nicht ändern.** | überall (Links, hreflang, Sitemap) |
| `code`, `locale`, `tz`, `og`, `currency`, `name`, `label` | Sprache, Zeitzone (Madrid/Paris = MEZ), Zahlenformat. Fertig. | – |
| `rt` | Runden, Bonusfragen und Turniernamen aus der Datenbank. Links steht der deutsche DB-Wert (**nicht ändern**), rechts die Anzeige. | Tippspiel, Spielplan, Liveticker |
| `ocheW` | Alle Texte der Tippspiel-App (Oche-Liga). JSON-Format: doppelte Anführungszeichen. `cfg` nicht ändern. | `/es/pronosticos-dardos/`, Tippabgabe |
| `tpl` | Startseite und Bausteine aus `index.html` (Menü, Fußzeile, Abschnitte). Paare `[deutsch, übersetzt]`. | Startseite, Kopf und Fuß aller Seiten |
| `js` | Texte im Punkte-Rechner, Checkout und WM-Kasten (`app.js`) und auf den News- und Kalenderteilen (`news.js`). Paare `[deutscher Code, übersetzter Code]`. | Startseite, Rechner, Spielplan |
| `t` | Kopf-Texte (Startseite, Krümelpfad, Teilen) sowie Titel, Description, H1, Intro und FAQ der Seiten News, Spielplan, Tippspiel, Rechner, Checkout und Weltrangliste. | diese Hauptseiten |
| `build` | Tippspiel-Tabelle, Tippabgabe, Abmeldung, 404-Seite, Hell/Dunkel-Knopf, WhatsApp-Einladung, interne WM-Links | jeweilige Seite |
| `xt` | Finish-Seiten 2–170, Spielerseiten, Liveticker | `/es/calculadora-checkout/170/`, `/es/jugadores/…`, `/es/resultados-en-directo/` |
| `hl` | Startseite: „Diese Woche“, Tipprunden-Schritte, Werkzeug-Kacheln, Tippspiel-Karte | Startseite |
| `wm` | WM-Seiten: 64 Duell-Seiten, Auslosung, Turnierbaum, Preisgeld, mit TV-Angaben | `/es/mundial-dardos/…`, `/es/sorteo-…`, `/es/cuadro-…`, `/es/premios-…` |
| `wmRes`, `rn` | WM-Ergebnisse und Rundennamen (Mehrzahl) | `/es/resultados-mundial-dardos/` |
| `bp` | Turnierbaum-Unterseiten (vier Viertel, Halbfinale/Finale). `sub` nicht ändern. | `/es/cuadro-mundial-dardos/cuarto-1/` … |
| `wmResult` | Ergebnis-Kasten auf den Duell-Seiten, sobald gespielt ist | Duell-Seiten |
| `tippLive` | Tippspiel-Seite: Live-Zahlen, Top 10, nächste Spiele, FAQ | Tippspiel-Seite |
| `rules`, `tipps`, `newsletter` | Seiten Regeln, Darts-Tipps, Newsletter | `/es/reglas-dardos/`, `/es/consejos-dardos/`, `/es/boletin/` |
| `v2` | **Menü** mit Untermenüs, Startseiten-Kacheln, Spieler-Übersicht, Turnierkalender, Weltmeister, WM-Übersicht, Ländernamen (`cname`) | alle Seiten (Menü), `/es/jugadores/`, `/es/torneos-dardos/` … |
| `appFoot` | Link zur (deutschen) App in der Fußzeile | Fußzeile |
| `client` | Texte der Browser-Skripte: Liveticker (`live`), Gesamttabelle (`tabelle`), „App aufs Handy“ (`pwa`), Newsletter-Formular (`nl`), Sprachansage und Statistik im Punkte-Rechner (`hsay`, `prof`, `profGroups`) | Liveticker, Tabelle, Rechner, alle Seiten |

Die Adressen in Texten (zum Beispiel `href="/darts-tippspiel/"` in `rules.links` oder in den Startseiten-Paaren) dürfen deutsch bleiben. Der Build schreibt sie automatisch auf die `/es/`- bzw. `/fr/`-Adresse um. Adressen, die schon mit `/es/` bzw. `/fr/` beginnen, ebenfalls so lassen.

## 3. Regeln, damit nichts kaputtgeht

1. **`tpl`- und `js`-Paare: nur die rechte Seite übersetzen.** Die linke Seite ist der exakte deutsche Text aus `index.html`, `app.js` bzw. `news.js`. Weicht sie um ein Zeichen ab, meldet der Build `Übersetzung es/index.html: 1 Text(e) nicht gefunden`. Diese Meldung darf am Ende **nicht** erscheinen.
2. **Platzhalter und Code bleiben stehen:** `{0}`, `{1}` (Tippspiel), `${n}`, `${r.rank}` usw. (Template-Strings in Backticks), Funktionsköpfe wie `(v, r) =>`, Bedingungen wie `r.length === 1 ? 'dart' : 'darts'` (nur die Wörter in Anführungszeichen übersetzen), HTML-Tags wie `<b>`, `<span>`, `<a href="…">`, Schlüssel links vom Doppelpunkt.
3. **Apostroph!** Strings stehen meist in einfachen Anführungszeichen `'…'`. Ein französisches `l'équipe` beendet den String, der Build bricht ab (`SyntaxError`). Deshalb den typografischen Apostroph `’` nutzen (`l’équipe`, empfohlen) oder `\'` schreiben. In `ocheW` (JSON, doppelte Anführungszeichen) `"` nur als `\"`.
4. **Titel kurz halten:** `title` höchstens ca. 60 Zeichen, `desc` 140–158 Zeichen. Der Build entfernt „| Darts aktuell“ automatisch, wenn der Titel sonst länger als 65 Zeichen wäre.
5. **Menü kurz halten** (`v2.menu`, erste Ebene). Am Desktop ist der Platz knapp: Bei 1200–1599 px muss das ganze Menü neben Logo, Hell/Dunkel, Sprache und Anmelden passen. Lieber „Mundial 2027“ als „Campeonato Mundial de Dardos 2027“, lieber „Pronósticos“ als ein langes Wort. Nach dem Übersetzen die Kopfzeile bei 1200, 1440 und 1600 px ansehen (siehe Abschnitt 5).
6. **Zeiten:** Spanien und Frankreich haben MEZ wie Deutschland. Die Kopie ist schon auf MEZ umgestellt (13:30/20:00, Finale 21:00, „CET“). Nicht auf britische Zeit zurückstellen. Für Lateinamerika und Kanada gibt es keine eigene Zeitzone: im Text „hora peninsular“ bzw. „heure de Paris“ nennen.
7. **Rechtstexte, Darts-Kurs, Foren, „Über uns“** bleiben deutsch. Links dorthin mit dem Hinweis „(en alemán)“ bzw. „(en allemand)“ versehen, wie EN „(German)“.

## 4. Länder-Inhalte (aus `docs/esfr-research.md`)

- **TV-Sender:** Platzhalter sind eingesetzt (ES `PDCTV`, FR `La chaîne L’Équipe`). Betroffen sind `wm.tv`, `wm.facts.tvV`, `wm.mIntro`, `wm.mDesc`, `wm.faq` (Frage „Welcher Sender?“), `wm.draw.lead` und `t.pages.schedule`. Ländersätze aus der Recherche übernehmen: ES „PDCTV (de pago)“, DAZN nur mit Vorbehalt, kein Free-TV versprechen. FR: L’Équipe (frei empfangbar und im Stream). Schweiz DAZN, Kanada Premier Sports, Belgien offen.
- **Hervorgehobene Spieler:** `wm.draw.stars` (3 Namen, FAQ der Auslosung) und die Texte zur Auslosung bzw. zu den Bonusfragen an das Land anpassen (siehe Recherche, Abschnitte B.2 und C.2). Die Namen müssen exakt wie in der Datenbank geschrieben sein. `rt` (Bonusfrage „Wie weit kommt der beste deutsche Spieler?“) wird angezeigt, aber nicht geändert. Nur übersetzen.
- **Nummer für „Deutschland“** in der Weltrangliste: `build.gerShort` (Kürzel bleibt `GER`).
- **News-Rubrik „Hintergrund“:** `build.bgTag` muss genau so heißen, wie die täglichen ES/FR-News in `news_intl.tag` die Rubrik nennen (z. B. „Contexto“, „Analyse“). Sonst steht Hintergrund-News oben.
- **Turniernamen im Tippspiel:** `ocheW.cfg.nameKey` ist `name_en` (englische Namen), bis es in der Datenbank eine Spalte `name_es`/`name_fr` gibt.
- **Zahlen und Datum** kommen automatisch aus `es-ES` bzw. `fr-FR`. In den `js`-Paaren stehen noch englische Monatskürzel (`MON = ['Jan', …]`) und Wochentage (`'Fri 11 Dec'`). Diese bitte übersetzen.

## 5. Testen

```bash
node scripts/build.mjs                                            # ohne Daten (offline)
node --import /home/claude/qa1-tools/mock.mjs scripts/build.mjs   # mit Testdaten (Spielplan, Ergebnisse, News)
node scripts/check-intl.mjs                                       # Links, hreflang, lang, offene TODO-Blöcke
node scripts/validate.mjs
cd _site && python3 -m http.server 8000                           # ansehen: http://localhost:8000/es/
```

Schnell prüfen, ob eine Sprach-Datei gültiges JavaScript ist: `node -e "import('./scripts/lang/fr.mjs').then(()=>console.log('ok'))"`.

Fertig ist eine Sprache, wenn:
- der Build ohne `Übersetzung … nicht gefunden` und ohne `SyntaxError` durchläuft,
- `check-intl.mjs` 0 Probleme und 0 offene `TODO-ÜBERSETZEN`-Blöcke meldet,
- im Browser die Startseite, das Tippspiel (inkl. Anmelden-Dialog), der Liveticker, eine Spieler-, eine Finish- und eine Duell-Seite durchgesehen sind, am Handy (360 px) und am Desktop (1200, 1440, 1600 px),
- keine englischen Reste mehr sichtbar sind: `grep -rl "World Championship\|Predictor" _site/es | head` als grobe Suche.

## 6. Technik (für Entwickler)

- Zentrale Liste: `LANG_CODES` in `scripts/i18n.mjs`. Daraus entstehen `INTL`, `PATHS`, `BASES` (Adress-Stämme), `LANGS` und `langExt(key)`. Jedes Bau-Skript hängt so die Blöcke aus den Sprach-Dateien an seine EN/NL-Texte an (`...langExt('wm')` usw.).
- Browser-Skripte: Marker `/*+LANG:schlüssel*/` in `live.js`, `tabelle.js`, `pwa.js`, `nl.js` und `app.js` werden beim Bauen durch `,es:{…},fr:{…}` aus `client` ersetzt (`injectLangs`).
- Sprachumschalter: `langSwitch()` in `build.mjs`, CSS `.lsw-*` am Ende von `style.css`. Desktop 1360–1519 px und ab 1600 px zeigt eine Leiste, sonst einen Knopf mit Liste (Tastatur: Enter, Pfeiltasten, Esc).
- Neue Sprache: Datei `scripts/lang/<code>.mjs` mit derselben Struktur anlegen, in `i18n.mjs` importieren, in `EXTRA` eintragen und `LANG_CODES` ergänzen.
