# Redaktionsregeln für das automatische Update

Diese Datei steuert den geplanten Claude-Auftrag, der die Fanseite „Ally Pally Fanboard“
(https://jonnyjonnyjo.github.io/darts-fanboard/) aktuell hält. Die Seite ist deutschsprachig und eine **inoffizielle Fanseite**.

## Wo die Inhalte stehen

Alle Inhalte liegen in der Supabase-Datenbank, Projekt-ID **`puxtqvnafzrbmynaefza`** (Name „darts-fanboard“).
Geändert wird ausschließlich mit dem Supabase-Connector (`execute_sql`) und nur in diesen Tabellen:

| Tabelle | Inhalt | Spalten |
|---|---|---|
| `news` | Meldungen auf der Startseite | `published_at` (date), `when_label`, `tag`, `title`, `teaser`, `url`, `source`, `is_top`, `slug`, `body` (Artikeltext: Absätze durch Leerzeilen, `## ` Zwischenüberschrift, `- ` Liste, `[Text](/pfad/)` Link, `**fett**`) |
| `events` | Turnierkalender | `starts_on`, `ends_on` (date), `name`, `location`, `flag` (`'wm'`, `'new'` oder null) |
| `winners` | Sieger | `season` (int), `tournament`, `winner`, `final` |
| `matches` | WM-Paarungen & Ergebnisse (= Tippspiel!) | `ext_key`, `round`, `starts_at` (timestamptz), `player1`, `player2`, `best_of`, `sets1`, `sets2` |
| `site_status` | Zeitstempel „Aktualisiert“ (eine Zeile, id = 1) | `updated_at`, `note` |

Niemals ändern: `profiles`, `match_tips`, `bonus_tips`, `bonus_questions` (Tipps der Mitspieler), Rechte, Policies oder das Schema.
Nie `drop`, `truncate` oder `delete` ohne `where`.

## Ablauf jedes Laufs

1. Aktuellen Stand lesen: `select * from news order by published_at desc;`, `select * from events order by starts_on;`, `select * from winners;`, `select ext_key, round, starts_at, player1, player2, sets1, sets2 from matches order by starts_at;`, `select * from site_status;`
2. **Recherchieren**, was seit `site_status.updated_at` passiert ist (WebSearch/WebFetch):
   - PDC-Majors und TV-Turniere: Ergebnisse, Finals, Sieger, Auslosungen, Spielpläne
   - Darts-WM: Teilnehmerfeld, Auslosung, Spielplan nach Sessions, Ergebnisse, Ausfälle
   - Deutsche Spieler (Schindler, Clemens, Springer, Hopp, Pietreczko …) besonders beachten
   - Neue offizielle Turniertermine für die nächsten 12 Monate
   - Gute Quellen: pdc.tv (offiziell), sportschau.de, sport1.de, ran.de, kicker.de, skysports.com, sportinglife.com, flashscore, dartsnews.com
3. **Prüfen:** Ergebnisse, Spielstände, Termine und Namen nur übernehmen, wenn pdc.tv oder zwei unabhängige Quellen sie bestätigen. Keine Gerüchte, Spekulationen oder Wettquoten. Im Zweifel weglassen.
4. Tabellen aktualisieren (Regeln unten).
5. Immer am Ende: `update site_status set updated_at = now(), note = '<kurz, was geändert wurde>' where id = 1;` – auch wenn es nichts Neues gab (dann `note = 'keine Neuigkeiten'`).
6. In 2–3 Sätzen berichten, was geändert wurde.

## Regeln für `news`

- **Immer eigene Worte.** Niemals Sätze aus Artikeln übernehmen, keine wörtlichen Zitate. Fakten zusammenfassen.
- `title`: deutsch, max. 110 Zeichen, sachlich-sportlich. `teaser`: 1–3 Sätze, max. 420 Zeichen (wer, was, Ergebnis).
- `url`: https-Link zum Artikel, auf dem die Meldung beruht; `source`: Name der Seite.
- `tag`: Turnier oder Thema (z. B. „WM 2027“, „Grand Slam“, „European Tour“). `when_label`: kurze Anzeige wie `So 22.11.` oder `Vorschau · 27.–29.11.` (max. 40 Zeichen).
- Genau **eine** Meldung hat `is_top = true` – die wichtigste aktuelle Geschichte (während der WM fast immer WM). Vor dem Setzen einer neuen Top-Meldung: `update news set is_top = false where is_top;`
- Pro Lauf höchstens 5 neue Meldungen. Entwickelt sich eine Geschichte weiter, die bestehende Zeile aktualisieren statt eine zweite anzulegen.
- **Keine Meldungen löschen.** Jede Meldung hat eine eigene Seite (`/news/<slug>/`), die Google schon kennt; gelöschte Zeilen werden zu 404-Fehlern (bis 22.12. sind so 24 Seiten verschwunden). Kurze oder veraltete Meldungen nimmt der Build selbst aus dem Google-Index (siehe unten).
- Keine eigenen News für Themen, die die Seite selbst baut und alle 30 Minuten aktualisiert: Darts heute, Ergebnisse heute/gestern, Spielplan heute, TV heute, Live-Ticker und **WM-Ergebnisse** (`/darts-wm-ergebnisse/`). Solche Artikel konkurrieren bei Google mit diesen Seiten; vorhandene zeigen per canonical dorthin (`NEWS_CANON` in `scripts/build.mjs`). Tagesberichte zu einzelnen Spielen sind weiter erwünscht.
- Keine Wettanbieter, Quoten, Werbung, Privatleben-Themen oder Fotos. Bei Texten in SQL einfache Anführungszeichen verdoppeln (`''`).

### Eigener Mehrwert statt Nacherzählung (seit 22.12.2026)

Google wertet Seiten ab, die nur fremde Meldungen kurz nacherzählen oder sich gegenseitig fast gleichen. Der Build setzt deshalb automatisch `noindex` (Seite bleibt sichtbar, kommt aber nicht in Google) bei:
- Meldungen **ohne `body` oder mit weniger als 150 Wörtern** im `body` (gemessen am 22.12.: 40 von 75 Meldungen waren nur Titel + Teaser),
- **älteren Tagesvorschauen** `darts-wm-heute-TT-MM` – nur die neueste ist indexierbar.

Daraus folgt für jeden Lauf:
- **Lieber eine gute Meldung als drei kurze.** Pro WM-Tag genau **ein** Tagesartikel (`slug` = `darts-wm-heute-TT-MM`) mit Spielplan; die Ergebnisse des Vortags und die Vorschau kommen als Abschnitte in diesen Artikel bzw. in eine Story mit eigenem Thema – keine zusätzlichen Teaser-Meldungen „Darts-WM heute: …“ oder „Darts-WM 2027 Ergebnisse: …“ ohne `body`.
- Eine echte Nachricht (Sensation, deutscher Spieler, Rekord, Ausfall) bekommt einen `body` mit **mindestens 300 Wörtern** und einen eigenen `slug`. Pflicht im Text:
  1. **Eigene Zahlen** aus unserer Datenbank: Satzergebnis aus `matches`, Average, 180er, Checkout-Quote und höchstes Finish aus `matches.stats` (wenn vorhanden), Satzverlauf aus `matches.set_log`, Weltranglistenplatz aus `order_of_merit`. Nur Zahlen, die in `matches` stehen oder von pdc.tv bzw. zwei Quellen bestätigt sind.
  2. **Einordnung**: Was bedeutet das Ergebnis (nächster Gegner und Termin, bisherige WM-Bilanz, Duell früherer Jahre, Rekord)?
  3. **Interne Links** (relativ, ohne Domain): Spielerseiten `/spieler/<name>/` (z. B. `/spieler/gabriel-clemens/`), WM-Duell `/darts-wm/<spieler1>-vs-<spieler2>/` (1. Runde), `/darts-wm-ergebnisse/`, `/darts-wm-turnierbaum/`, `/darts-wm-deutsche-spieler/`. Der Build verlinkt Spielernamen zusätzlich automatisch.
  4. Quelle in `url`/`source` wie bisher; im Text nur eigene Sätze.
- **Titel einzigartig und mit Thema der Geschichte** („Greaves dreht 0:2 gegen Clemens – neun Legs in Folge“), nicht mit Seitennamen beginnen, die es als eigene Seite gibt („Darts-WM 2027 Ergebnisse“, „Darts heute“, „Spielplan heute“, „Weltrangliste“, „Preisgeld“, „Auslosung“, „Weltmeister-Liste“). Vor dem Anlegen prüfen: `select slug, title from news where title ilike '%<Stichwort>%';` – gibt es die Geschichte schon, die Zeile aktualisieren (`body` ergänzen, Absatz `**Update TT.MM.:** …` oben einfügen – daraus macht der Build das Änderungsdatum).
- **Immer `slug` setzen** (klein, mit Bindestrichen, ohne Datum außer bei Tagesartikeln).
- **Fakten gegenprüfen**: Jedes Ergebnis im Text muss zu `matches` passen (Sieger zuerst: „X schlägt Y 3:2“, nicht „besiegt … 2:3“). Keine Superlative („erstmals“, „Rekord“, „zweite Frau“) ohne Quelle, die genau das sagt.

## Regeln für `events` und `winners`

- `events`: große Turniere der nächsten 12 Monate (Majors, World Series, Bahrain/Saudi Masters, WM, Auslosungen). Einträge löschen, deren `ends_on` mehr als 60 Tage zurückliegt. Keine Duplikate (vorher nach `name` und `starts_on` prüfen).
- `winners`: Ist ein Turnier beendet, Sieger eintragen: `season` = Jahr, `tournament`, `winner`, `final` (z. B. `16:11 gegen Gian van Veen`). Die WM zählt zur Saison des Finaljahres. Die Seite zeigt automatisch die neueste Saison.

## Regeln für `matches` (WM & Tippspiel)

- Erst nach der offiziellen Auslosung eintragen. Spielzeiten aus dem offiziellen Spielplan nach Sessions (pdc.tv „schedule of play“); alle Spiele einer Session bekommen den Session-Beginn – ab dann ist das Tippen gesperrt.
- Immer als Upsert:
  `insert into matches (ext_key, round, starts_at, player1, player2, best_of, sets1, sets2) values (...) on conflict (ext_key) do update set round = excluded.round, starts_at = excluded.starts_at, player1 = excluded.player1, player2 = excluded.player2, best_of = excluded.best_of, sets1 = excluded.sets1, sets2 = excluded.sets2;`
- `ext_key`: `WM27-R1-001` … (`R1`, `R2`, `R3`, `AF`, `VF`, `HF`, `F`), fortlaufend je Runde, **nie ändern**.
- `play_order` ab der 3. Runde **immer setzen**: offizielle Spielfolge innerhalb der Session (1 = erstes Spiel, dann 2, 3 …) laut „order of play“ auf pdc.tv, nicht nach Turnierbaum. Danach richten sich Liveticker (welches Spiel ist „LIVE“), Spielplan und Tippspiel. Ändert die PDC die Spielfolge, nur `play_order` anpassen.
- `round` exakt: `1. Runde`, `2. Runde`, `3. Runde`, `Achtelfinale`, `Viertelfinale`, `Halbfinale`, `Finale`; `best_of` 5, 5, 7, 7, 9, 11, 13. Die Datenbank lehnt unmögliche Ergebnisse ab.
- `starts_at` mit Zeitzone, z. B. `'2026-12-11 20:00+01'`.
- Paarungen späterer Runden eintragen, sobald beide Spieler feststehen.
- `sets1`/`sets2` **nur bei beendeten Spielen** und nur aus bestätigter Quelle, sonst null. Spielernamen wie bei der PDC, Reihenfolge wie im offiziellen Spielplan.
- Eine bereits eingetragene Startzeit nie nach hinten verschieben (sonst könnte nach Anwurf noch getippt werden).
- Nach dem WM-Finale die richtigen Antworten der Langzeit-Tipps **nicht** selbst eintragen – das macht Jonas in admin.html. Stattdessen im Bericht die Ergebnisse nennen (Weltmeister, Vize, Littlers Runde, beste deutsche Runde, Zahl der 9-Darter).

## Auslosung der WM (Mo 30.11.2026, ab ca. 17:30 Uhr deutscher Zeit)

Die Seite baut sich alle 30 Minuten automatisch neu. Sobald `matches` gefüllt ist, erscheinen ohne weiteres Zutun:
Spielplan nach Tagen und Sessions (Nachmittag/Abend) mit TV-Hinweis „Sport1 (Free-TV) & DAZN“, eine Tabelle „Die Deutschen bei der WM“,
der Block „Heute bei der WM“ bzw. „Nächste WM-Spiele“ auf der Startseite und Gegner/Termin auf jeder Spielerseite (`/spieler/<name>/`).

Am Auslosungsabend und am Tag danach:
1. **Auslosung (Paarungen):** pdc.tv-Meldung „World Championship draw“ prüfen (zweite Quelle: skysports.com oder sportinglife.com). Die 64 Erstrunden-Paarungen erst eintragen, wenn auch der **Spielplan nach Sessions** („schedule of play“) mit Tag und Session jeder Partie veröffentlicht ist – `starts_at` ist Pflicht und bestimmt die Tipp-Sperre.
2. Ist der Spielplan noch nicht da: nur eine News mit den Paarungen der deutschen Spieler und den Top-Duellen schreiben (`is_top = true`), `matches` noch leer lassen und im nächsten Lauf erneut prüfen.
3. **Eintragen:** `ext_key` `WM27-R1-001` … `WM27-R1-064` in der Reihenfolge des Spielplans (erster Spieltag zuerst, innerhalb der Session in Spielreihenfolge). `round = '1. Runde'`, `best_of = 5`, `sets1/sets2 = null`.
   Session-Beginn deutscher Zeit (Nachmittag meist 13:30, Abend 20:00 – immer mit dem offiziellen Spielplan abgleichen), z. B. `'2026-12-11 20:00+01'`.
4. Spielernamen genau wie bei der PDC schreiben (z. B. „Ricardo Pietreczko“, „Gabriel Clemens“, „Martin Schindler“), damit die Spielerseiten passen. Deutsche Spieler werden automatisch markiert.
5. Danach prüfen: `select count(*) from matches where round = '1. Runde';` muss 64 ergeben; keine Doppelungen von Spielern.
6. News: je eine Meldung zur Auslosung (Top) und eine zu den deutschen Spielern mit Gegner und Termin (eigene Worte).

## Ton

Fan-nah, aber faktentreu und fair zu allen Spielern. Deutsch, kurze Sätze, Fachbegriffe wie im deutschen Darts-TV (Leg, Set, Average, Checkout).

- 28.12.2026 Spielfolge: Website UND App (MarvinRem/dartsaktuell-app, `compareMatches`) sortieren Sessions nach starts_at → play_order → ext_key. `select * from v_spielfolge_probleme;` muss leer sein; Morgenlauf (A3b) und Liveticker prüfen das. play_order ist je Session eindeutig (Index matches_session_play_order_uq).
