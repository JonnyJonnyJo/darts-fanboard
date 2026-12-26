# Darts-Akademie – Bauplan (verbindlich für alle Beteiligten)

Ziel: Ein deutschsprachiger, adaptiver Darts-Kurs auf **/darts-kurs/**, der so gut ist, dass man ihn verkaufen könnte.
Vom Anfänger zum Pro-Niveau-Training in **60 Trainingstagen, 5 Stufen à 12 Tage**. Tägliche Lektion + Drills + Challenge am Board.
Start: **Einstufungstest** – 5 Darts auf ein Doppel nach Wahl, dann 5 Darts auf die Triple 20. Der Nutzer tippt auf einer
interaktiven Dartscheibe an, wo jeder Pfeil gelandet ist. Daraus: Startstufe, Schwächen (Tags), persönlicher Plan.

Sprache: Deutsch, Du-Form, klar, motivierend, fachlich korrekt. Keine erfundenen Fakten über reale Profis
(keine Zitate, keine erfundenen Zahlen). Allgemein bekannte Trainingsspiele sind ok (Bob's 27, 121, Around the Clock,
Shanghai, Halve-It, Doubles Around the Clock, JDC-Challenge, Catch 40 …) – Regeln korrekt wiedergeben.
Board-Maße (Standard): Abwurf 237 cm, Bullmitte 173 cm, Diagonale 293,4 cm.

## Dateien und Zuständigkeiten (strikt getrennt – nur eigene Dateien ändern!)
| Datei | Wer |
|---|---|
| `scripts/kurs/stufe-1.mjs` (Tage 1–12, kostenlos) · `schnupper.mjs` (Tag 13/25/37/49) · `lehrplan.mjs` (Stufen + Titel der Vollkurs-Tage) | siehe „Vollkurs“ unten |
| `scripts/kurs/remedial.mjs` (Schwächen-Module) | Agent Inhalt A |
| `kurs.js`, `scripts/kurs-page.mjs`, CSS-Block am **Ende** von `style.css` zwischen `/* === KURS START === */` und `/* === KURS END === */` | Agent App |
| `scripts/build.mjs`, `scripts/v2.mjs`, `scripts/kurs/index.mjs`, `docs/KURS-SPEC.md` | Hauptsession (nicht anfassen) |

`scripts/kurs/index.mjs` führt alles zusammen und wird beim Build als `/kurs-data.json` ausgeliefert
(`window.KURS_URL` zeigt darauf). Validierung: `node scripts/kurs/check.mjs` (Hauptsession) prüft das Schema.

## Datenschema

```js
// stufen-1-2.mjs / stufen-3-5.mjs
export const stufen = [ // genau die eigenen Stufen
  { n: 1, name: 'Fundament', ziel: 'Ein Satz, was man nach der Stufe kann', fuer: 'Für wen diese Stufe gedacht ist',
    meilenstein: 'Messbares Abschlussziel, z. B. „Around the Clock (Singles) in max. 45 Darts“' },
];
export const tage = [ /* Day-Objekte, fortlaufend, lückenlos */ ];
```

### Day
```js
{
  tag: 1,                 // 1..60, fortlaufend
  stufe: 1,               // 1..5 (Tage 1–12 = 1, 13–24 = 2, 25–36 = 3, 37–48 = 4, 49–60 = 5)
  titel: 'Der richtige Stand',
  fokus: 'stand',         // einer aus FOKUS (s. u.)
  minuten: 30,            // realistische Gesamtdauer 20–60
  lektion: {
    html: '<p>…</p><ul><li>…</li></ul>',   // 150–400 Wörter, nur <p>,<ul>,<ol>,<li>,<b>,<i>; Theorie + Warum
    merke: ['Kurzer Merksatz 1', 'Merksatz 2', 'Merksatz 3']  // 2–4
  },
  aufwaermen: 'Ein bis zwei Sätze: konkretes Aufwärmen (z. B. 3 Minuten lockere Würfe auf die 20).',
  drills: [               // 2–3 Drills
    {
      id: 't1-d1',        // eindeutig: t<tag>-d<n>
      titel: 'Stand-Check mit Spiegel',
      wie: '<p>Genaue Anleitung …</p>',   // was, wie oft, worauf achten
      eingabe: { typ: 'treffer', von: 30, label: 'Treffer in der 20 (von 30 Darts)' },
      ziel: { leicht: 8, normal: 12, schwer: 16 },   // Zielwert je Schwierigkeit
      tipp: 'Ein Fehlerbild + Korrektur in einem Satz.'
    }
  ],
  challenge: {            // genau 1, Abschluss des Tages, Medaillen
    id: 't1-c',
    titel: '20er-Bucket',
    wie: '<p>…</p>',
    eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 300, silber: 400, gold: 500 }
  },
  reflexion: 'Eine Frage zum Nachdenken nach dem Training.',
  test: false             // true NUR an Tag 12, 24, 36, 48, 60 (Zwischen-/Abschlusstest der Stufe)
}
```

**eingabe.typ**
- `treffer` – Anzahl Treffer, `von` = Anzahl Darts (Pflicht). Höher = besser.
- `punkte` – Gesamtpunkte (optional `max`). Höher = besser.
- `darts` – benötigte Darts (z. B. Around the Clock). **Niedriger = besser** → Zielwerte: leicht > normal > schwer, Medaillen bronze > silber > gold.
- `prozent` – Quote 0–100. Höher = besser.
- `erledigt` – nur abhaken (für Technik-/Mentalübungen ohne Messwert). Dann `ziel`/`medaillen` weglassen.

Zielwerte müssen **realistisch** zur Stufe passen (Stufe 1: Freizeitspieler, 3-Dart-Average ~20–35; Stufe 3: ~45–55;
Stufe 5: Ligaspieler mit 60–75+, Pro-Routinen). Lieber erreichbar und motivierend als frustrierend.

**FOKUS**: `stand`, `griff`, `zielen`, `wurf`, `rhythmus`, `atmung`, `gruppierung`, `scoring`, `doppel`, `checkout`, `bull`, `mental`, `match`, `test`.

**test: true** (Tage 12/24/36/48/60): Die App zeigt dort automatisch den interaktiven Einstufungstest erneut
(5 Darts Doppel nach Wahl + 5 Darts T20) **und** die Day-Drills. Inhalt liefert eine Lektion „Was du erreicht hast /
worauf es im Test ankommt“ + 1–2 Drills mit dem Meilenstein der Stufe + Challenge.

## Schwächen-Module (`remedial.mjs`)
```js
export const schwaechen = {
  tief:     { titel: 'Pfeile landen zu tief', warum: '<p>…</p>', fixes: ['…','…','…'], drill: { id:'r-tief', titel, wie, eingabe, ziel } },
  hoch:     { … }, links: { … }, rechts: { … },
  streuung: { … },  // große Streuung / keine Gruppierung
  doppel:   { … },  // schwach auf Doppel
  t20:      { … },  // schwach auf T20 / Scoring
  druck:    { … },  // nachlassen unter Druck (für spätere Stufen, z. B. wenn Challenges unter dem Ziel)
  kopf:     { … }   // Konzentration / Rhythmus verloren
};
```
Für Rechtshänder formuliert, mit Hinweis für Linkshänder, wo Links/Rechts sich vertauscht.

## App-Verhalten (Agent App)
- Einstufungstest: SVG-Dartscheibe (korrekte Segmentfolge 20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5; Radien in mm:
  Bull 6,35 / Single-Bull 15,9 / Triple 99–107 / Double 162–170), Antippen = Landepunkt, Zoom auf Ziel, Knopf „daneben (Board verfehlt)“,
  Rückgängig. Doppel zuerst frei wählen (D1–D20, Bull).
- Auswertung: Treffer, mittlerer Abstand zum Ziel (mm), Streuung, Richtungsfehler (dx/dy) → Tags (`tief`,`hoch`,`links`,`rechts`,`streuung`,`doppel`,`t20`),
  Startstufe 1–5 (Startstufe n ⇒ Start an Tag (n-1)*12+1). Ehrliche, verständliche Auswertung mit Grafik (Pfeile auf dem Board).
- Plan: heutiger Tag, Lektion, Drills mit Eingabe, Challenge mit Medaille, Reflexion, „Tag abschließen“.
- Adaptiv: Schwierigkeit pro Drill (leicht/normal/schwer) aus den letzten Ergebnissen; zweimal Ziel verfehlt ⇒ Wiederholungstag
  oder Schwächen-Modul einschieben; Gold/„schwer“ übertroffen ⇒ Bonus-Challenge bzw. Angebot, einen Tag zu überspringen.
  Schwächen-Tags aus Tests steuern, welche Schwächen-Drills eingestreut werden.
- Fortschritt: Kalender/Streak, Kurven je Messwert, Medaillen, Stufen-Urkunde (druckbar), Test-Vergleich (Start vs. jetzt).
- Speicherung: `localStorage` (`darts_kurs_v1`); wenn mit Tippspiel-Konto angemeldet (gleicher Supabase-Client wie tippspiel.js),
  Sync in Tabelle `public.kurs_progress (user_id uuid pk default auth.uid(), state jsonb, updated_at)` – RLS: nur eigene Zeile.
- Ohne JavaScript: Seite zeigt den kompletten Lehrplan (alle 60 Tagestitel, Stufenbeschreibungen) statisch – gut für Google.


---
# Version 2 (23.12.2026) – „10× ausführlicher“ + Tageszeit wie bei Duolingo (ersetzt bei Konflikten alles oben)

Der Nutzer wählt ein **Tagesziel: 15, 30, 45, 60 oder 90 Minuten** (jederzeit änderbar, auch nur für heute).
Die App stellt daraus den Tagesplan zusammen. Deshalb hat **jeder Tag einen Pool von 6–9 Drills mit Dauer und Priorität**.

## Day (v2) – Änderungen gegenüber v1
```js
{
  tag, stufe, titel, fokus, test,
  minuten: 45,                 // Richtwert „Standard-Tag“ (wird angezeigt, Plan richtet sich nach dem Tagesziel)
  lektion: {
    html: '<p>…</p>',          // Kern-Lektion 300–500 Wörter (das Wichtigste, immer sichtbar)
    vertiefung: [              // 3–6 aufklappbare Vertiefungen, je 150–450 Wörter, zusammen 900–2000 Wörter
      { titel: 'Biomechanik: warum der Ellenbogen der Drehpunkt ist', html: '<p>…</p>' }
    ],
    fehler: [                  // 3–6 typische Fehlerbilder
      { bild: 'Pfeil landet immer tief links', ursache: '…', korrektur: '…' }
    ],
    merke: ['…', '…', '…']    // 2–4
  },
  aufwaermen: { text: 'Konkretes Aufwärmen', minuten: 5 },
  drills: [                    // 6–9 Drills
    { id: 't1-d1', titel, wie: '<p>…</p>', minuten: 10, prio: 1,   // prio 1 = Kern (immer), 2 = empfohlen, 3 = Zusatz
      eingabe, ziel, tipp,
      varianten: { leichter: 'Ein Satz, wie man es leichter macht', schwerer: 'Ein Satz, wie man es schwerer macht' } }
  ],
  challenge: { id, titel, wie, eingabe, medaillen, minuten: 8 },
  reflexion: '…',
  hausaufgabe: 'Optional: kleine Aufgabe ohne Board für zwischendurch (Mentales, Video-Analyse, Griff-Gefühl …)'
}
```
**Zeit-Regeln (vom Prüfskript erzwungen):**
- jeder Drill `minuten` 5–30; `challenge.minuten` 5–15; `aufwaermen.minuten` 3–10
- prio-1-Drills zusammen 7–15 Min. ⇒ der 15-Minuten-Tag = Aufwärmen (gekürzt auf 3) + prio-1 + Challenge ≈ 15–25 Min.
- **jede Aufgabe ist echtes Board-Training** mit klarer Darts-Anzahl, Wiederholungen oder Zeitangabe, die zur Dauer passt (Faustregel: 1 Aufnahme à 3 Darts inkl. Holen ≈ 30–40 Sek. ⇒ 10 Min. ≈ 15–20 Aufnahmen ≈ 45–60 Darts)
- alle Drills zusammen + Aufwärmen + Challenge ≥ 90 Min. (damit auch der 90-Min-Tag voll wird)
- Drills innerhalb eines Tages unterschiedlich (nicht 6× dasselbe), aber alle zum Fokus des Tages bzw. zur Wiederholung passend
- ids: `t<tag>-d<n>` mit n = 1…9

## Schwächen-Module (v2)
`drill` bekommt zusätzlich `minuten` (8–15) und `varianten`; `warum` 250–500 Wörter; `fixes` 4–6.

## Research
Recherche-Ergebnisse (mit Quellen) liegen in `docs/kurs-research/*.md` – Autoren nutzen sie, schreiben aber in eigenen Worten
(nichts wörtlich übernehmen), keine Fakten über reale Profis, die nicht in den Quellen belegt sind; im Zweifel weglassen.


---
# Version 3 (24.12.2026) – 100 Trainingstage (5 Stufen à 20 Tage)
Jede Stufe wächst von 12 auf 20 Tage. Die bisherigen 12 Tage jeder Stufe bleiben (lektoriert!) und rücken nach dieser festen Tabelle
(die App migriert gespeicherte Fortschritte genau so – NICHT abweichen):

| alter Tag in der Stufe (k) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 (Test) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| neue Position in der Stufe (p) | 1 | 2 | 4 | 5 | 7 | 9 | 10 | 12 | 14 | 15 | 17 | 20 (Test) |

Neue Tage an den Positionen **3, 6, 8, 11, 13, 16, 18, 19** jeder Stufe. Globale Nummer: tag = (stufe−1)·20 + p.
Beim Umnummerieren: `tag`, alle Drill-ids `t<alt>-dN` → `t<neu>-dN` (N bleibt gleich!), `challenge.id` → `t<neu>-c`, Querverweise im Text
(„Tag 14“, „gestern“, „übermorgen“) anpassen. Stufentest jetzt an Tag 20/40/60/80/100 (`test: true`).
Neue Tage: v2-Schema wie alle anderen (Kern-Lektion 300–500 Wörter, 3–6 Vertiefungen, 3–6 Fehlerbilder, 6–9 Drills, Pool ≥ 90 Min., prio-1 7–15 Min.),
inhaltlich echte Ergänzung: Wiederholung/Festigung mit neuen Übungen, Themen, die bisher zu kurz kamen, Spieltage/Matchpraxis, Leistungstests
(z. B. Wochen-Benchmark), Mentales. Keine Kopien bestehender Tage. Die Steigerung über die 20 Tage muss stimmig bleiben.
Prüfen: `node scripts/kurs/check.mjs --tage A-B`.

## Vollkurs (seit 23.12.2026, verkauft von Marvin Rembrink)

- **Kostenlos** (im Repo, indexierbar): Einstufungstest, Stufe 1 komplett (Tag 1–20, `stufe-1.mjs`) und der erste Tag jeder weiteren Stufe (Tag 21, 41, 61, 81, `schnupper.mjs`).
- **Vollkurs** (76 Tage, seit Version 3): stehen in `/kurs-data.json` nur als Lehrplan-Eintrag `{tag, stufe, titel, fokus, minuten, test, locked: true}` (`lehrplan.mjs`).
  Die Inhalte liegen **nicht** in diesem Repo, sondern im Worker `darts-kurs` (Marvins Cloudflare, `https://darts-kurs.einstellungstest-app.workers.dev`,
  Quelle `~/Projects/darts-kurs-worker`, Inhalte in `content/src/stufe-1..5.mjs`, `node scripts/build-paid.mjs <repo>` erzeugt `content/paid.json`,
  `lehrplan.mjs` und `schnupper.mjs`). Inhalte der Vollkurs-Tage (Stufe 2–5 ohne deren ersten Tag) nur dort ändern, `build-paid.mjs` laufen lassen und den Worker neu deployen. Neue Tage für Stufe 2–5 also nicht hier anlegen, sondern Marvin/Claude Bescheid geben bzw. im Worker-Quellordner ergänzen.
- **Kauf**: `kurs-zugang.js` erzeugt einen Zugangscode `ET-XXXX-XXXX-XXXX`, `GET /kaufen` leitet zum Stripe-Zahlungslink (29,99 € bis 31.12.2026, ab 1.1.2027 99 €, Auswahl nach Datum im Worker),
  Rückkehr auf `/darts-kurs/danke/?session_id=…` → `POST /freischalten` (prüft über einstellungstest.app/shop-unlock + RevenueCat, Entitlement `darts_kurs`).
  `POST /inhalt` liefert die Tage für einen gültigen Code oder ein verknüpftes dartsaktuell-Konto (Supabase-Token, nur öffentliche Auth – keine Tabellen in Supabase).
- **kurs.js**: gesperrte Tage zeigen die Paywall (`lockedHtml`), gekaufte Inhalte werden beim Laden aus dem Browser-Cache und danach frisch vom Worker eingesetzt (`applyPaid`/`refreshPaid`).
  Unter „Mehr“: Vollkurs-Status, Trainingsplan drucken, Checkout-Trainer (Standardwege aus `kurs-data.json` → `checkouts`, gleiche Logik wie die Checkout-Tabelle). Stufe 5 bestanden → Abschlusszertifikat.
- **Seiten**: `scripts/kurs-shop.mjs` baut `/darts-kurs/danke/`, `/darts-kurs/zugang/`, `/darts-kurs/kaufbedingungen/` (Verkäufer, Widerrufsbelehrung, Button „Vertrag widerrufen“).
  Preis-Texte nie mit „statt“-Preis. Klicks: `/klick/kurs-*`.
