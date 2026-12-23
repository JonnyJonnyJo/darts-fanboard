# Recherche-Dossier 03: Trainingsplanung, Statistik und Leistungs-Benchmarks

*Grundlage für die Autoren der Darts-Akademie auf dartsaktuell.com (60 Trainingstage, 5 Stufen à 12 Tage). Stand: Dezember 2026.*

---

## 0. Wie dieses Dossier zu lesen ist

Darts-Benchmarks sind ein Feld voller Halbwissen. Viele Zahlen, die im Netz kursieren („ein Kneipenspieler hat 50 Average“), sind Erfahrungswerte ohne saubere Datengrundlage. Damit die Autoren wissen, worauf sie bauen, ist jede Aussage gekennzeichnet:

- **[belegt]**: steht so in einer zitierten Quelle (Studie, Statistik-Auswertung, Verband, Hersteller-Ratgeber). Die Güte der Quelle wird jeweils mitgenannt. Ein Hersteller-Blog ist schwächer als eine Studie.
- **[Modell]**: eigene Rechnung bzw. Simulation für dieses Dossier (Gauß-Streumodell auf einer Standardscheibe, Methode in Abschnitt 3). Diese Zahlen sind gut für Größenordnungen und innere Stimmigkeit, aber keine Messwerte echter Spieler.
- **[Erfahrungswert / unsicher]**: verbreitete Faustregeln, Forenangaben, eigene Schätzungen. Im Kurs nur als „Richtwert“ formulieren, nie als Fakt.

Rechnerische Aussagen zum Checkout (Abschnitt 7) sind per Skript vollständig geprüft: Jede angegebene Route ergibt die richtige Summe und endet auf einem Doppel, und die Bogey-Listen wurden durch vollständiges Aufzählen aller Wurfkombinationen ermittelt.

**Wichtigster Befund für den Kurs vorweg:** Zehn Pfeile (5 auf ein Doppel, 5 auf die T20) reichen statistisch nicht, um jemanden sicher in eine von fünf Stufen einzuordnen. Ein einzelner Treffer ist fast kein Beleg für hohes Niveau (Abschnitt 2.5). Die Einstufung sollte deshalb konservativ sein und in den ersten Kurstagen nachjustieren. Das passt zur Rückmeldung des Nutzers, der mit einem einzigen Treffer in Stufe 4 gelandet ist.

---

## 1. Die Kennzahlen: Definitionen, die im Kurs einheitlich sein müssen

### 1.1 3-Dart-Average (3DA)

- **Definition [belegt]:** erzielte Punkte geteilt durch geworfene Pfeile, mal drei. Die Formel gilt für ein Leg, ein Match, ein Turnier oder eine Saison gleichermaßen ([Darts Atlas Guide](https://guides.dartsatlas.com/stats/averages); [Dartscorner, Darts Maths](https://www.dartscorner.co.uk/blogs/how-to/darts-maths)).
- **Bust-Regel [belegt]:** Wer sich mit dem ersten oder zweiten Pfeil überwirft, dem wird in der Regel die ganze Aufnahme mit drei Pfeilen angerechnet ([Darts Atlas](https://guides.dartsatlas.com/stats/averages); [Wikipedia: High dart average](https://en.wikipedia.org/wiki/High_dart_average)).
- **Rechenbeispiel [belegt, Dartscorner]:** 501 in 15 Darts ergibt 33,40 pro Pfeil bzw. 100,20 pro Aufnahme.
- **Historisch [belegt]:** Der frühere BDO-Bereich rechnete mit dem 1-Dart-Average. Ein 1-Dart-Average von 30 entspricht einem 3DA von 90. Paul Nicholson schildert, dass für seine Generation ein 30er-Schnitt (1-Dart) das große Ziel war ([Sporting Life](https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610)). Für den Kurs gilt: **immer 3-Dart-Average** verwenden und das auch so beschriften.
- **Wichtiger Hinweis [belegt]:** Turnier-Averages auf Wikipedia sind teils einfache Mittelwerte von Match-Averages und weichen dann vom echten 3DA ab ([Wikipedia](https://en.wikipedia.org/wiki/High_dart_average)).

**Faustformel Darts pro Leg ↔ Average [Mathematik]:** Für ein gewonnenes 501-Leg gilt `Darts pro Leg = 1503 / 3DA` bzw. `3DA = 1503 / Darts`. Beispiele: 15 Darts ergeben 100,2; 18 Darts 83,5; 21 Darts 71,6; 24 Darts 62,6; 30 Darts 50,1; 45 Darts 33,4.

### 1.2 First-9-Average

- **Definition [belegt]:** Durchschnitt der ersten drei Aufnahmen (neun Pfeile) eines Legs, also reines Scoring ohne Checkout-Phase ([DartCounter Statistics](https://dartcounter.net/darts-manual/dartcounter-statistics)).
- Er liegt fast immer **über** dem Match-Average, weil am Ende des Legs mit kleinen Zahlen und Doppeln gespielt wird (Setup-Würfe, Fehlversuche auf Doppel). DartCounter weist darauf hin: Ein starker First-9-Average bei schwacher Checkout-Quote zeigt ein Finish-Problem an.
- **Einschränkung [belegt]:** Paul Nicholson hält auch den First-9 für nicht wesentlich aussagekräftiger, weil Spieler langsam starten und später stark scoren können ([Sporting Life](https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610)).

### 1.3 Checkout-Quote vs. Doppelquote: unbedingt sauber trennen

In der Praxis kursieren zwei verschiedene Größen unter ähnlichem Namen:

1. **Doppelquote (Treffer pro Pfeil auf ein Doppel):** Treffer / Pfeile, die auf ein finishendes Doppel geworfen wurden. Das ist die Zahl, die PDC-Statistiken meist meinen, wenn von „Checkout-%“ die Rede ist. Ein Spieler mit 40 % braucht im Mittel 2,5 Pfeile pro gecheckten Leg auf dem Doppel.
2. **Checkout-Quote pro Chance/Aufnahme:** Wie oft wird ein Leg beendet, wenn man auf einem Finish steht? DartCounter beschreibt seine Checkout-Prozentzahl als Anteil der Chancen, die zum Leg-Gewinn führen ([DartCounter](https://dartcounter.net/darts-manual/dartcounter-statistics)). Je nach App wird pro Pfeil oder pro Gelegenheit gezählt.

**Empfehlung für den Kurs:** Im Kurs nur **„Doppelquote = Treffer ÷ Pfeile aufs Doppel“** verwenden. Das ist eindeutig, am Board leicht zu zählen und mit den Profi-Zahlen in Abschnitt 2.3 vergleichbar. Wer eine App nutzt, sollte einmal nachsehen, wie sie zählt.

### 1.4 Scoring-Raten: 100+, 140+, 180

- Gezählt wird pro Aufnahme (drei Pfeile). „100+“ heißt mindestens 100 Punkte in einer Aufnahme.
- Typische Darstellung: absolute Anzahl im Match oder **pro Leg**. Pro Leg ist für den Vergleich besser.
- **Belegte Spitzenwerte:** Luke Littler kam 2025 auf der Pro Tour auf 0,433 180er pro Leg, laut Dartsnews der höchste Wert unter den Top 25 ([Dartsnews, 180er 2025](https://dartsnews.com/pdc/ross-smith-leads-the-way-the-biggest-180-hitters-on-the-pdc-pro-tour-in-2025-revealed)). Absolut führte Ross Smith 2025 mit 481 180ern auf der Pro Tour (Players Championship plus European Tour); 14 Spieler kamen über 300 (gleiche Quelle).
- Für Amateure gibt es **keine verlässlichen veröffentlichten Raten pro Leg**. Im Kurs eignen sich 180er nicht als Ziel für Stufe 1–3. Sinnvoller sind „Aufnahmen ≥ 60“ bzw. „≥ 100“ als persönliche Zähler.

### 1.5 Darts pro Leg

- **[belegt]** DartCounter führt „Darts per Leg“ als Kennzahl; weniger ist besser ([DartCounter](https://dartcounter.net/darts-manual/dartcounter-statistics)).
- Für Einsteiger ist das die **anschaulichste Kennzahl** („Ich brauche 39 Pfeile für 501, Ziel diese Woche: 36“). Sie verbindet Scoring und Finish in einer Zahl und motiviert besser als ein abstrakter Average.

### 1.6 Alternative Kennzahlen aus der Praxis

- **ATA („Average To Arrive at a double“) [belegt]:** Paul Nicholson schlägt vor zu messen, wie schnell man ein Doppel-Finish erreicht. Er zählt die Punkte bis zum ersten Doppel-Finish und rechnet daraus einen Schnitt. Sein Argument: Der Average bestraft Spieler, die viele Pfeile aufs Doppel brauchen, doppelt, und verzerrt Legs mit gleichem Ergebnis ([Sporting Life](https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610)).
- **Kursidee:** Zwei getrennte Kennzahlen führen, nämlich **„Scoring bis 100 Rest“** (z. B. Pfeile von 501 bis ≤ 100) und **„Pfeile ab Finish“**. So sieht der Nutzer, wo er Legs verliert.

### 1.7 Kritischer Blick auf den Average (für eine Motivations-Lektion)

Nicholson argumentiert sinngemäß, dass der Average für Fans und Analysen nützlich, fürs eigene Training aber oft schädlich ist. Spieler sollten auf gewonnene Legs und Matches schauen, und der Average steige mit Training und Siegen von allein. Er beschreibt außerdem, dass Spieler in der Nähe eines Meilensteins (z. B. erstmals 90) verkrampfen ([Sporting Life](https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610)). Für den Kurs heißt das: **Prozessziele** („10 Aufnahmen mit Routine“, „Doppelquote zählen“) vor **Ergebniszielen** („Average 60“).

---

## 2. Benchmarks nach Niveau

### 2.1 Was belegt ist (Profis)

| Kennzahl | Wert | Quelle / Güte |
|---|---|---|
| Weltklasse-Grenze | 3DA 100 gilt als Weltklasse | [Sporting Life](https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610) (Nicholson, Experte) |
| Top 50 der PDC 2026 (Statistikseite) | Rang 1 ca. 101, Rang 50 ca. 91,7 | [Darts Orakel, Spielerstatistik](https://dartsorakel.com/stats/player) (Stat-Spalte vermutlich 3DA, nicht ausdrücklich beschriftet: **leicht unsicher**) |
| Guter ProTour-Average | 89–93 | [Dartscorner](https://www.dartscorner.co.uk/blogs/darts-fun/are-darts-players-getting-better) (Hersteller-Blog) |
| TV-Rekord (Match) | 123,40, van Gerwen, Premier League 2016 | [Wikipedia](https://en.wikipedia.org/wiki/High_dart_average) |
| Höchster PDC-Livestream-Average | 123,83, Gary Anderson (Players Championship 2024) | [Wikipedia](https://en.wikipedia.org/wiki/High_dart_average); [Dartsnews](https://dartsnews.com/pdc/these-were-the-highest-averages-on-the-players-championship-circuit-in-2024) |
| T20-Trefferquote Top 16 (2019) | 41,2 % (117.600 Versuche); T19 41,7 %; T18 36,9 %; T17 33,5 % | [Empirical-Bayes-Studie, arXiv 2302.10750](https://arxiv.org/html/2302.10750v3) (Wissenschaft, PDC-Daten) |
| Doppelquote Top 16 (2019) | im Mittel 40,2 %; D20 je nach Spieler ca. 27–47 % | gleiche Studie |
| Checkout-Erfolg Profis | rund 42 % der Checkout-Versuche | [Ötting et al., PLOS ONE 2020](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0228870) (Wissenschaft, PDC 2017–2018, 122 Spieler; die genaue Zähleinheit „Versuch“ ist im Detail zu prüfen) |
| Doppel 1 (PDC seit 2017) | 35,7 % (1.463 / 4.094) | [Dartsnews, Doppel 1](https://dartsnews.com/pdc/analysis-why-double-one-is-darts-most-feared-checkout-and-the-stats-that-prove-it) (Statistikanalyse) |
| Doppel 12 (Stage, 2023–03/2024) | Bühnenschnitt ca. 39 %; Bestwert 47,3 % | [Red Dragon, Stat of the Week](https://reddragondarts.com/blogs/news/stat-of-the-week-assessing-the-pdcs-best-double-12-hitters) |
| 180 pro Leg (Spitzenwert 2025) | 0,433 (Littler) | [Dartsnews](https://dartsnews.com/pdc/ross-smith-leads-the-way-the-biggest-180-hitters-on-the-pdc-pro-tour-in-2025-revealed) |

**Kernaussage für Autoren:** Selbst Weltklasse-Profis treffen die T20 und ihre Doppel nur mit **etwa 40 %** pro Pfeil. Das ist eine starke Botschaft für Einsteiger: Auch die Besten verfehlen mehr als jeden zweiten Pfeil aufs Doppel. Wer 20 % Doppelquote erreicht, trifft halb so gut wie ein Profi.

**Druck:** Die Bielefelder Studie (Ötting, Deutscher u. a., PLOS ONE 2020) fand über 32.000 Aufnahmen hinweg **keinen Beleg** für systematisches „Choking“ oder Über-sich-Hinauswachsen unter Druck. Einzelne Spieler reagieren unterschiedlich, im Mittel aber nicht signifikant ([PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0228870)). Das taugt für eine Mental-Lektion: Druck fühlt sich groß an, messbar ist er bei Geübten oft klein. Routine hilft.

### 2.2 Amateur-Niveaus: die (wenigen) Quellen

**Dartscorner-Staffel [belegt, Hersteller-Blog, ohne Datengrundlage, daher als Richtwert verwenden]** ([Dartscorner](https://www.dartscorner.co.uk/blogs/darts-fun/are-darts-players-getting-better)):

| Niveau (Dartscorner) | 3DA |
|---|---|
| Anfänger | ca. 35–45 |
| Kneipenspieler | 46–55 |
| Superliga / County | 56–70 |
| PDC Challenge Tour | 71–85 |
| PDC-Tourspieler | 86–99 |
| Weltklasse | 100+ |

**Forenangaben [Erfahrungswert / unsicher]** ([boards.ie](https://www.boards.ie/discussion/comment/106231938)): In einer Kneipenliga gilt ein 60er-Average (etwa 24 Darts pro Leg) als konkurrenzfähig. Wer Legs meist in 18–21 Darts gewinnt, gewinnt dort viele Spiele. 18 Darts oder weniger werden als County-Niveau bezeichnet. Viele Kneipenspieler verlieren Legs am Doppel, nicht beim Scoring.

**Deutsche Ligen:** Für Kreis-, Bezirks-, Landes- oder Verbandsligen des DDV bzw. der Landesverbände wurde **keine veröffentlichte Average-Staffel** gefunden. Die Ligastruktur ist beschrieben (DDV mit 13 Landesverbänden; Steeldart-Bundesliga Nord/Süd; darunter Regional-, Bezirks- und Kreisligen; [mydartpfeil](https://mydartpfeil.com/en/blogs/dartsport/dart-liga-und-verbaende-in-deutschland)), Averages pro Liga aber nicht. Viele Ligen veröffentlichen Spielerstatistiken auf nuLiga oder Vereinsseiten. Eine eigene Auswertung wäre ein mögliches späteres Content-Projekt für dartsaktuell.com. **Im Kurs keine Aussage wie „Verbandsliga = 65 Average“ als Fakt.** Höchstens: „grob vergleichbar mit der englischen County- bzw. Superliga-Ebene (ca. 56–70 laut Dartscorner)“.

**Richtwerte für Übungen [belegt, Ratgeber-Niveau]:**
- 30 Darts aufs Bullseye, Treffer im Bull: 1 = Anfänger, 2 = Kneipe, 3 = Superliga, 5 = County, 8 = Profi ([Dartscorner, Practice Routines](https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game)). Gemeint ist laut Kontext das Bullseye (50). Unsere Simulation bestätigt diese Staffel erstaunlich gut (Abschnitt 3.3).
- „201“ (201 auf Doppel auschecken), benötigte Darts: 10–12 gut, 7–9 exzellent, 4–6 Profi (gleiche Quelle).
- T20-Trefferquote: Amateur 15 %+, Clubspieler 25 %+, Profi 40 %+; an anderer Stelle derselben Seite Anfänger 10–15 %, Club 20–30 %, Profi 40–50 % ([dartsweb, Treble 20 Challenge](https://dartsweb.pages.dev/practice/treble-20); kleine Ratgeberseite, **unsicher**). Die Clubwerte wirken nach unserem Modell eher hoch (Abschnitt 3).
- 100 Darts auf die 20 (Single = 1, Double = 2, Triple = 3 Punkte): Anfänger etwa 70–80 Punkte. 50 Darts aufs Bull: etwa 10 Treffer (Single- und Bullseye zusammen) ([mydartpfeil, Trainingsplan](https://mydartpfeil.com/en/blogs/spiele/dart-trainingsplan); Ratgeber).

### 2.3 Zusammengeführte Benchmark-Tabelle für den Kurs

Die folgende Tabelle führt die Dartscorner-Staffel (Average), die Mathematik (Darts/Leg) und unser Streumodell (Trefferquoten) zusammen. Die Average-Spalte ist [belegt, Richtwert], die Darts/Leg-Spalte [Mathematik], die Quoten-Spalten sind [Modell] und mit den Profi-Messwerten abgeglichen.

| Niveau | 3DA | Darts/Leg (501) | T20 pro Pfeil | Doppel pro Pfeil | Bullseye in 30 Pfeilen |
|---|---|---|---|---|---|
| Neueinsteiger | unter 35 | 45+ | 2–5 % | 2–6 % | 0–1 |
| Anfänger | 35–45 | 33–43 | 5–9 % | 6–12 % | ca. 1 |
| Kneipenspieler | 46–55 | 27–33 | 9–13 % | 12–17 % | ca. 2 |
| Liga-/County-Niveau | 56–70 | 21–27 | 13–22 % | 17–26 % | 3–4 |
| Top-Amateur / Challenge Tour | 71–85 | 18–21 | 23–33 % | 27–36 % | 5–7 |
| Tour-Profi | 86–99 | 15–17,5 | 35–41 % | 36–42 % | 8–10 |
| Weltklasse | 100+ | ≤ 15 | 41–46 % | 40–48 % | 10+ |

**So liest man das:** Die Quoten sind Bandbreiten für einen „typischen“ Spieler. Echte Spieler streuen vertikal oft stärker als horizontal ([Tibshirani et al.](https://www.stat.cmu.edu/~ryantibs/papers/darts.pdf) fanden das z. B. bei einem Autor). Wer seitlich präzise ist, trifft die T20 häufiger als das Modell sagt, Doppel aber womöglich seltener. Die Zahlen sind Orientierung, keine Grenzwerte.

### 2.4 Vorschlag: Zuordnung zu den fünf Kursstufen

| Kursstufe | Zielgruppe | Einstieg (grob) | Meilenstein am Stufenende (Vorschlag) |
|---|---|---|---|
| 1 Fundament | Neueinsteiger | unter 35 3DA, Doppel < 6 % | Around the Clock (Singles) in ≤ 45 Pfeilen; 501 in ≤ 45 Pfeilen |
| 2 Kontrolle | Anfänger | 35–45 | 100 Pfeile auf die 20 ≥ 1.500 Punkte; Bob's 27 überleben (≥ 1 Punkt nach D20) |
| 3 Scoring & Doppel | Kneipenniveau | 45–55 | Doppelquote ≥ 15 % über 60 Doppelpfeile; 501 in ≤ 30 Pfeilen |
| 4 Finish & Liga | Ligaspieler | 55–70 | Bob's 27 ≥ 150; 121-Spiel bis ≥ 125; 501 in ≤ 24 Pfeilen |
| 5 Pro-Routine | ambitioniert | 70+ | Bob's 27 ≥ 300; 30 Bullseye-Pfeile ≥ 5; Legs ≤ 20 Pfeile im Schnitt |

Die Meilensteinwerte sind aus Modell und Quellen abgeleitet ([Modell] + Ratgeber-Benchmarks). Vor dem Livegang sollten sie mit 3–5 Testspielern verschiedener Stärke überprüft werden.

### 2.5 Statistik der Einstufung: Warum 10 Pfeile nicht reichen (wichtig!)

Wie wahrscheinlich ist eine bestimmte Trefferzahl in 5 Pfeilen bei echter Quote p? [Binomialrechnung]

| echte Quote p | 0 Treffer | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 3 % (Neueinsteiger) | 86 % | 13 % | 1 % | 0 | 0 | 0 |
| 6 % (Anfänger) | 73 % | 23 % | 3 % | 0 | 0 | 0 |
| 10 % | 59 % | 33 % | 7 % | 1 % | 0 | 0 |
| 15 % (Kneipe/Liga) | 44 % | 39 % | 14 % | 2 % | 0 | 0 |
| 20 % (Liga) | 33 % | 41 % | 20 % | 5 % | 1 % | 0 |
| 30 % (Top-Amateur) | 17 % | 36 % | 31 % | 13 % | 3 % | 0 |
| 40 % (Profi) | 8 % | 26 % | 35 % | 23 % | 8 % | 1 % |

**Folgerungen:**
1. **Ein Treffer** kommt bei einem Anfänger (6 %) in fast jedem vierten Test vor und bei einem Liga-Spieler (20 %) in 41 %. Ein einzelner Treffer sagt also fast nichts. Daraus Stufe 4 abzuleiten ist statistisch nicht haltbar.
2. **Null Treffer** ist bei Neueinsteigern, Anfängern und sogar bei Kneipenspielern das häufigste Ergebnis. Auch 0 Treffer trennt diese Gruppen nicht.
3. Erst **2 oder mehr Treffer auf beiden Zielen** sind ein brauchbares Signal für Stufe 3+. 3+ Treffer sind ein Signal für 4–5.
4. **Mehr Information aus denselben Pfeilen holen:** Nicht nur „Treffer ja/nein“ werten, sondern auch die Nähe: Wie viele Pfeile im richtigen Zahlensegment (20er-Segment bei T20, richtiges Segment beim Doppel)? Wie viele auf der Scheibe? Laut Modell landet ein Neueinsteiger (σ ≈ 30 mm) nur etwa 41 % seiner Pfeile im 20er-Segment, ein Kneipenspieler (σ ≈ 18 mm) etwa 63 %, ein Profi (σ ≈ 8 mm) über 95 % (Abschnitt 3.1). **Das Segment ist ein viel stabileres Signal als der Treble-Treffer.**

**Empfehlung für die Einstufungslogik:**
- Konservativ einstufen. Im Zweifel die niedrigere Stufe wählen, denn Unterforderung frustriert weniger als Überforderung, und eine Hochstufung fühlt sich wie ein Erfolg an.
- Mit 0–1 Volltreffer insgesamt höchstens Stufe 1–2, egal wo die anderen Pfeile lagen.
- Stufe 3 nur mit ≥ 2 Volltreffern und überwiegend Pfeilen im richtigen Segment, Stufe 4 mit ≥ 4 Volltreffern (beide Ziele zusammen) und Stufe 5 mit ≥ 6 Volltreffern.
- In Woche 1 einen **Bestätigungstest** einbauen (z. B. Tag 3: 30 Pfeile auf die T20 plus 30 Pfeile auf das Lieblingsdoppel). Danach automatisch hoch- oder herunterstufen. Mit 30 Pfeilen ist die Unsicherheit deutlich kleiner: Bei echter Quote 10 % liegt die Trefferzahl meist zwischen 1 und 5. Bei 30 % liegt sie meist zwischen 6 und 12.
- Optional einen **Bull-Test** anbieten: 30 Pfeile auf die Mitte und Treffer in Single- plus Bullseye zählen. Das misst die Gesamtstreuung gut (Tabelle in 3.1, letzte Spalte).

---

## 3. Zusammenhang Trefferquote ↔ Average (Faustformeln und Simulation)

### 3.1 Das Modell

**Grundlage [belegt]:** Tibshirani, Price und Taylor (Stanford/CMU) modellieren Würfe als Zielpunkt plus zweidimensionale Normalverteilung mit Streuung σ (in mm). Daraus berechnen sie den erwarteten Punktwert und den optimalen Zielpunkt ([Tibshirani et al., „A statistician plays darts“](https://www.stat.cmu.edu/~ryantibs/papers/darts.pdf)). Die Imperial-College-Gruppe (Haugh u. a.) hat solche Modelle mit echten PDC-Daten auf Profis angepasst ([arXiv 2302.10750](https://arxiv.org/html/2302.10750v3); [Imperial Business School](https://www.imperial.ac.uk/business-school/ib-knowledge/strategy-leadership/how-use-analytics-play-darts-pro/)).

**Eigene Simulation für dieses Dossier [Modell]:** Standardscheibe mit Radien Bullseye 6,35 mm, Single-Bull 15,9 mm, Triple-Ring 99–107 mm, Doppel-Ring 162–170 mm und Standard-Zahlenfolge. Zielpunkt Mitte T20 bzw. Mitte Doppel bzw. Bullseye, isotrope Normalstreuung σ, 400.000 Würfe pro Zeile.

| σ (mm) | T20-Treffer | Pfeil im 20er-Segment | Punkte/Pfeil | Scoring-3DA* | Doppel-Treffer | Bullseye (50) | Bull gesamt (25+50) |
|---|---|---|---|---|---|---|---|
| 5 | 57,7 % | 99,9 % | 43,1 | 129 | 57,7 % | 55,3 % | 99 % |
| 8 | 36,5 % | 95,6 % | 33,9 | 102 | 38,3 % | 27,2 % | 86 % |
| 10 | 27,7 % | 89,3 % | 29,5 | 88 | 30,8 % | 18,2 % | 72 % |
| 12 | 21,5 % | 82,2 % | 25,8 | 78 | 25,4 % | 13,1 % | 59 % |
| 15 | 15,1 % | 71,7 % | 21,6 | 65 | 19,2 % | 8,6 % | 43 % |
| 18 | 11,0 % | 62,9 % | 18,7 | 56 | 15,0 % | 6,0 % | 32 % |
| 20 | 9,2 % | 58,1 % | 17,3 | 52 | 12,8 % | 4,9 % | 27 % |
| 25 | 6,1 % | 48,0 % | 14,9 | 45 | 8,9 % | 3,2 % | 18 % |
| 30 | 4,3 % | 40,8 % | 13,6 | 41 | 6,6 % | 2,2 % | 13 % |
| 40 | 2,5 % | 31,3 % | 12,2 | 37 | 3,9 % | 1,3 % | 8 % |
| 60 | 1,1 % | 21,5 % | 10,3 | 31 | 1,8 % | 0,6 % | 4 % |

*Scoring-3DA = Durchschnitt pro Aufnahme bei Dauerbeschuss der T20, ohne Checkout-Phase. Das entspricht grob einem First-9-Average.

**Plausibilitätscheck:** Profis treffen real etwa 41 % T20 und etwa 40 % Doppel ([arXiv](https://arxiv.org/html/2302.10750v3)). Im Modell entspricht das σ ≈ 7–8 mm mit einem Scoring-Schnitt um 100–105. Das passt zur Realität: Top-Spieler mit 95–101 Match-Average und First-9-Werten darüber. Auch die Dartscorner-Bull-Staffel passt (siehe 3.3).

### 3.2 Vom Scoring zum Match-Average (mit Checkout)

Zweite Simulation [Modell]: Komplette 501-Legs mit Double-Out und einfacher Strategie: T20 scoren, ab ≤ 100 Rest Standardwege wie in Abschnitt 7, Bust-Regel, 1.500 Legs pro Zeile.

| σ (mm) | Darts pro Leg | Match-3DA |
|---|---|---|
| 6 | 14,6 | 103 |
| 8 | 17,0 | 88 |
| 10 | 19,9 | 76 |
| 12 | 23,0 | 65 |
| 15 | 28,4 | 53 |
| 18 | 33,9 | 44 |
| 20 | 37,8 | 40 |
| 25 | 48,2 | 31 |
| 30 | 59,9 | 25 |

**Erkenntnisse:**
- Der **Abstand zwischen Scoring- und Match-Average** wächst, je schwächer der Spieler ist: bei σ 8 rund 14 Punkte, bei σ 20 rund 12 Punkte, bei σ 30 rund 16 Punkte. Bei Anfängern frisst die Doppelphase einen großen Teil der Pfeile. **Doppeltraining lohnt sich für Einsteiger überproportional**, weil sie oft 15–25 Pfeile pro Leg nur am Doppel verbringen.
- Faustformel **[Modell, gültig für T20-Quoten von etwa 10–40 %]**: `Scoring-Average ≈ 38 + 1,75 × T20-Quote (in %)`. Jeder Prozentpunkt mehr T20 bringt also rund 1,75 Punkte Scoring-Average. Beispiele: 10 % → ca. 55; 20 % → ca. 73; 30 % → ca. 90; 40 % → ca. 108 (am oberen Ende überschätzt die Formel leicht).
- Faustformel **Match-Average ≈ Scoring-Average minus 10 bis 15** (Mittelfeld), bei sehr schwachen Spielern eher mehr. **[Modell / Größenordnung]**

### 3.3 Abgleich mit Übungs-Benchmarks

Dritte Simulation [Modell], gleiche Streuwerte:

| σ (mm) | Doppel pro Pfeil | Bob's 27 (D1–D20): erwartete Punkte / Anteil ohne Bust | Around the Clock Singles (1–20 + Bull), Pfeile | Doppel-Runde D1–D20, Pfeile | Bullseye-Treffer in 30 Pfeilen |
|---|---|---|---|---|---|
| 6 | 49,5 % | 594 / 100 % | 21 | 40 | 12,9 |
| 8 | 38,5 % | 408 / 98 % | 21 | 52 | 8,1 |
| 10 | 30,8 % | 255 / 87 % | 22 | 65 | 5,5 |
| 12 | 25,4 % | 146 / 65 % | 23 | 79 | 3,9 |
| 15 | 19,4 % | 47 / 31 % | 26 | 103 | 2,6 |
| 18 | 15,0 % | 10 / 9 % | 30 | 133 | 1,8 |
| 20 | 12,7 % | 4 / 4 % | 33 | 157 | 1,5 |
| 25 | 8,9 % | 0 / 0 % | 43 | 225 | 1,0 |
| 30 | 6,6 % | 0 / 0 % | 54 | 305 | 0,7 |

(Bob's 27: Punkte = 0, wenn man unterwegs bustet. „Around the Clock Singles“: jedes Feld der Zahl zählt, ein Pfeil auf das große Single-Feld gezielt.)

**Abgleich mit Quellen:**
- Dartscorner-Bull-Staffel (1 / 2 / 3 / 5 / 8 Bullseye-Treffer in 30 Pfeilen für Anfänger / Kneipe / Superliga / County / Profi) entspricht im Modell σ ≈ 25 / 18 / 15 / 10–12 / 8. Die Averages dazu (31–45 / 44–56 / 53–65 / 65–88 / 88–102) passen zur Dartscorner-Average-Staffel. **Zwei unabhängige Richtwerte stimmen überein.** Das stärkt beide.
- Dolfdarts nennt für „Doubles Around the World“ (D1–D20 plus Bull) 80–120 Pfeile für einen starken Mittelklassespieler ([dolfdarts](https://dolfdarts.com/games/doubles-around-the-world)). Das entspricht im Modell σ ≈ 12–15, also einem Match-Average von etwa 53–65. Stimmig.
- **Bob's 27 ist ein brutaler Test für Einsteiger:** Unterhalb von etwa 15 % Doppelquote bustet man fast immer vor D20. Für Stufe 1–2 sollte der Kurs deshalb eine **entschärfte Variante** nutzen (Abschnitt 4.1).

### 3.4 Wohin zielen? (Theorie vs. Kurspraxis)

- **[belegt]** Nach Tibshirani et al. ist die T20-Mitte nur bis zu einer Streuung von etwa 16 mm der beste Zielpunkt. Darüber liegt das Optimum in der T19-Gegend. Bei sehr großer Streuung (über 60 mm) liegt es leicht links unterhalb der Mitte ([Tibshirani et al.](https://www.stat.cmu.edu/~ryantibs/papers/darts.pdf); populär zusammengefasst bei [RTÉ Brainstorm](https://www.rte.ie/brainstorm/2024/1213/1486234-darts-dartboard-strategies-maths)). Laut RTÉ erzielt ein sehr ungenauer Spieler mit Ziel T20 etwa 10,2 Punkte pro Pfeil, mit völlig zufälligen Würfen dagegen 12,8.
- **Kurspraxis:** Der Gewinn durch einen anderen Zielpunkt ist für Anfänger klein (wenige Punkte Average). Der Lerneffekt durch ein festes Hauptziel ist groß. Empfehlung: In Stufe 1–2 die T20 als Hauptziel beibehalten und **die 19 als bewusste Ausweichoption** in einer Lektion erklären (Stichwort Fehlwurfzonen: 20 liegt zwischen 1 und 5, 19 zwischen 7 und 3). Das ist spannend und faktisch korrekt, ohne Einsteiger zu verwirren.

---

## 4. Trainingsspiele: Regeln und Benchmarks

Regeln knapp und korrekt. Benchmarks mit Herkunft. Wo die Quellen nichts hergeben, steht ein Modell-Vorschlag.

### 4.1 Bob's 27

- **Regeln [belegt]:** Startwert 27. Ziele nacheinander D1 bis D20 (Variante mit Bull am Schluss). Pro Ziel drei Pfeile. Jeder Treffer addiert den Doppelwert (D1 = 2 … D20 = 40, Bull = 50). Wer alle drei verfehlt, zieht den Doppelwert ab. Bei 0 oder weniger ist das Spiel vorbei ([dartsweb](https://dartsweb.pages.dev/practice/bobs-27); [GoDartsPro](https://www.godartspro.com/?p=827)). Erfunden von Bob Anderson ([Darts World](https://dartsworld.com/2020/06/game-of-the-day-bobs-27/)).
- **Maximum [Mathematik]:** Ohne Bull 27 + 3 × 420 = **1.287**. Mit Bull 27 + 1.260 + 150 = **1.437** (dartsweb nennt 1.437 für die Bull-Variante).
- **Belegte Richtwerte:** Dartsweb nennt nur Stufen wie „ohne Bust durchkommen“, dann „über 100“, dann „über 200“. Darts World erwähnt Ergebnisse Bob Andersons zwischen 120 und 154 bei einem Masters-Wettbewerb 1986 (Einzelangabe, Variante unklar). **Weitere belegte Niveau-Werte wurden nicht gefunden.**
- **Vorschlag Kurs-Staffel [Modell]:** Bust = Anfänger. 1–100 = Kneipe. 100–250 = Liga. 250–400 = Top-Amateur. 400+ = Profi-Niveau.
- **Einsteigervariante (Vorschlag):** „Bob's 27 light“: kein Ende bei Bust, Minuspunkte werden nur notiert. Oder nur D20, D16, D10, D8 (die Kursdoppel) dreimal durchlaufen. So bleibt der Spannungsbogen, ohne dass Einsteiger nach fünf Doppeln aufhören müssen.

### 4.2 Around the Clock (Singles / Doppel / Trebles)

- **Regeln [belegt]:** 1 bis 20, dann Bull. Man bleibt auf der Zahl, bis sie getroffen ist. Varianten: rückwärts, zufällig, nur Singles, nur Doppel, nur Trebles, mehrere Treffer pro Ziel, Double springt zwei Zahlen weiter und Treble drei ([DartCounter, Around the Clock](https://dartcounter.net/games/around-the-clock)). Gemessen wird in benötigten Pfeilen oder als Trefferquote.
- **Benchmarks:** DartCounter nennt keine. Für die Doppelversion gibt Dolfdarts 80–120 Pfeile für starke Mittelklasse an (siehe 3.3).
- **Vorschlag [Modell]:** Singles (jedes Feld der Zahl, Bull = Single oder Bullseye): unter 25 Pfeile stark, 25–35 solide, 35–50 Einsteiger, über 50 Neueinsteiger. Doppel D1–D20: unter 60 Profi, 60–80 Top-Amateur, 80–130 Liga, 130–200 Kneipe, über 200 Anfänger.
- **Hinweis:** In „Singles (jedes Feld)“ streben selbst gute Spieler gegen 21 Pfeile. Für Fortgeschrittene ist daher „nur das innere oder äußere Singlefeld“ oder „nur Trebles“ die sinnvollere Variante.

### 4.3 „180 Around the Clock“ (Punktvariante)

- **Regeln [belegt]:** 20 Runden (Zahlen 1–20), je drei Pfeile, dann weiter. Treble = 3 Punkte, Single oder Doppel der Zielzahl = 1 Punkt. Maximum 180 ([dolfdarts](https://dolfdarts.com/games/180-around-the-clock)).
- **Benchmarks [belegt, Ratgeber]:** Anfänger ca. 60, Mittelklasse ca. 100, fortgeschritten 140+.

### 4.4 121 (Checkout-Leiter)

- **Regeln [belegt]:** 121 mit Doppel-Out in einer festen Pfeilzahl auschecken (Standard 9; schwerer 6; leichter für Einsteiger 12). Bei Erfolg wird das Ziel um eins erhöht, bei Misserfolg geht es zurück auf 121 oder auf einen „Banker“ ([Sporting Life, Nicholson-Spiele](https://www.sportinglife.com/darts/news/darts-tips-paul-nicholsons-five-practice-games-to-play-online-or-at-home/179678)). Dartscorner beschreibt eine Variante, in der man bei Erfolg eins hoch und bei Misserfolg eins herunter geht. 9–12 Pfeile gelten dort als sinnvoller Einstieg, manche Spieler trainieren mit 6 ([Dartscorner](https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game)).
- **Benchmark:** Nicholson erwähnt, dass ein Zweierteam in rund 40 Minuten von 121 bis 170 kam (Einzelanekdote).
- **Vorschlag Kurs [Erfahrungswert / Modell]:** Stufe 3 mit 12 Pfeilen, Ziel nach 15 Minuten ≥ 124. Stufe 4 mit 9 Pfeilen, Ziel ≥ 125. Stufe 5 mit 9 Pfeilen, Ziel ≥ 130. Messgröße ist „höchste erreichte Zahl in X Minuten“.

### 4.5 Catch 40 (John Part)

- **Regeln [belegt]:** Alle Finishes von 61 bis 100 (40 Zahlen), je höchstens 6 Pfeile. Punkte: Check mit 2 Pfeilen = 3, mit 3 Pfeilen = 2, mit 4–6 Pfeilen = 1. Ausnahme: 99 mit 3 Pfeilen = 3. Maximum 120 ([GoDartsPro, Catch 40](https://www.godartspro.com/?p=835)).
- **Benchmarks:** In der Quelle keine.
- **Achtung Mathematik:** 99 ist als einzige Zahl zwischen 61 und 100 nicht mit zwei Pfeilen checkbar (Abschnitt 7.2), daher die Sonderregel. Alle anderen Zahlen von 61 bis 100 gehen mit zwei Pfeilen, meist über ein Treble oder das Bull.
- **Vorschlag [Erfahrungswert, unsicher]:** Unter 40 Einsteiger, 40–60 Liga, 60–80 stark, 80+ sehr stark. Bitte mit Testspielern validieren.

### 4.6 JDC Challenge

- **Regeln [belegt]:** Drei Teile hintereinander. (1) Shanghai auf 10–15: je drei Pfeile pro Zahl, Punkte nach Feldwert; ein Shanghai (Single, Doppel und Treble derselben Zahl in einer Aufnahme) bringt 100 Bonus. (2) Je ein Pfeil auf D1–D20 und Bull; jeder Doppeltreffer = 50 Punkte, Bullseye = 100. (3) Shanghai auf 15–20 wie Teil 1 ([dolfdarts, JDC Challenge](https://dolfdarts.com/games/jdc-challenge)). Entwickelt im Umfeld der Junior Darts Corporation. Detailregeln variieren je nach Quelle (z. B. ob Single-Bull zählt), also vorher festlegen.
- **Benchmarks [belegt, Ratgeber]:** Farbgrade nach Gesamtpunkten: Weiß 0–149, Lila 150–299, Gelb 300–449, Grün 450–599, Blau 600–699, Rot 700–849, Schwarz 850+ (Elite).
- **Maximum:** Dolfdarts schreibt, es gebe kein theoretisches Maximum. Nach den dort beschriebenen Regeln ist die Summe aber endlich. Unsere Rechnung: Shanghai-Teile maximal (6n + 100) pro Zahl, insgesamt 1.050 + 1.230; dazu 1.100 im Doppelteil; zusammen ca. 3.380. **Unsicher**, weil die Bonusregeln je nach Version anders gezählt werden. Im Kurs kein Maximum nennen.
- **Für den Kurs ideal:** Die Farbgrade sind fertige Gamification-Stufen (ähnlich Gürtelfarben). Für Stufe 3–5 als wiederkehrende Wochen-Challenge sehr gut geeignet.

### 4.7 Scoring-Challenge mit Schwellenwert

- **Regeln [belegt]:** Gegen einen virtuellen Gegner bis 10 Punkte. Jede Aufnahme über einer Schwelle (60/80/100/120/140/180) gibt dir einen Punkt, darunter bekommt ihn der Gegner ([dolfdarts, Scoring Challenge](https://dolfdarts.com/games/scoring-challenge)).
- **Staffel [belegt, Ratgeber]:** 60+ Anfänger, 80+ Mittelklasse, 100+ fortgeschritten, 120+ Experte, 140+ Profi. Die Quelle empfiehlt die Schwelle, bei der man etwa 60 % der Spiele gewinnt, und das Hochstufen ab ca. 70–75 % Siegquote. **Das ist eine fertige adaptive Schwierigkeitsregel, die sich direkt für den Kurs übernehmen lässt.**
- **Achtung:** „Aufnahme ≥ 60“ ist für Einsteiger anspruchsvoll. Mit σ 25 liegt der Schnitt bei etwa 45 pro Aufnahme. Für Stufe 1 eine Schwelle 40 oder 45 ergänzen.

### 4.8 100 Pfeile auf die T20 (bzw. „Straight Scoring“)

- **Belegt:** Ratgeber empfehlen, über eine feste Zeit oder Pfeilzahl auf T20 zu werfen und zu zählen ([Dartscorner](https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game)). Variante mit 1/2/3 Punkten für Single, Doppel und Triple: Anfänger ca. 70–80 auf 100 Pfeile ([mydartpfeil](https://mydartpfeil.com/en/blogs/spiele/dart-trainingsplan)).
- **Echte Punktzahl auf 100 Pfeile [Modell]:** σ 30 → ca. 1.360; σ 25 → ca. 1.490; σ 20 → ca. 1.730; σ 15 → ca. 2.160; σ 12 → ca. 2.580; σ 10 → ca. 2.950; σ 8 → ca. 3.390.
- **Vorschlag Staffel (Punkte auf 100 Pfeile):** unter 1.400 Neueinsteiger, 1.400–1.700 Anfänger, 1.700–2.100 Kneipe, 2.100–2.600 Liga, 2.600–3.000 Top-Amateur, 3.000+ Profi-Bereich.

### 4.9 Weitere Spiele mit belegten Benchmarks

- **Golf (Nicholson) [belegt]:** 18 Löcher = Zahlen 1–18. Treble = Birdie, Doppel = Par, Single = Bogey, kein Treffer = Doppel-Bogey. Laut Nicholson sind 9 unter Par ein guter Profiwert, 18 unter Par das Ideal ([Sporting Life](https://www.sportinglife.com/darts/news/darts-tips-paul-nicholsons-five-practice-games-to-play-online-or-at-home/179678)). Die genaue Zählweise (welcher Pfeil zählt) ist in der Zusammenfassung nicht vollständig. Vor Verwendung festlegen.
- **Halve-It [belegt]:** Start bei 40 Punkten. Feste Zielreihe von 15 bis Bull. Wer ein Ziel komplett verfehlt, halbiert seinen Stand. Variante „Whitlock-Regel“: 100 Bonus für Shanghai (gleiche Quelle). Benchmarks nicht belegt.
- **„201“ [belegt, Ratgeber]:** 10–12 Pfeile gut, 7–9 exzellent, 4–6 Profi ([Dartscorner](https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game)).
- **Bull-Finishes 81–90 mit drei Pfeilen** und **„The Invisible Man“** (501 mit Pfeillimit) werden dort ebenfalls als Routinen genannt.

---

## 5. Trainingsplanung: Wie strukturiert man Training?

### 5.1 Was die Forschung zum Üben sagt

1. **Gezieltes Alleintraining wirkt [belegt].** Duffy, Baluch und Ericsson (2004) untersuchten Profi- und Amateur-Dartspieler. Die Stunden **gezielten Alleintrainings** hingen deutlich mit dem Dart-Average zusammen (r ≈ 0,5), die Stunden in Wettkämpfen dagegen nicht ([Zusammenfassung in SHAPE America, „In Pursuit of Excellence“](https://www.shapeamerica.org/Common/Uploaded%20files/document_manager/publications/strategies/2025/In-Pursuit-of-Excellence-Utilizing-Deliberate-Practice-and-Other-Types-of-Practice.pdf); Originalnachweis im [Middlesex-Repositorium](https://repository.mdx.ac.uk/item/8575z)). **Kursbotschaft:** Strukturiertes Üben mit Ziel und Zählen bringt mehr als einfach „Legs spielen“.
2. **Merkmale guten Übens („deliberate practice“) [belegt, gleiche SHAPE-Quelle]:** klares Ziel pro Einheit, sofortiges Feedback, volle Konzentration, wettkampfnahe Aufgaben, Wiederholung mit steigender Schwierigkeit, genug Erholung. Einsteiger halten volle Konzentration erfahrungsgemäß nur 15–20 Minuten am Stück. Diese Angabe aus dem Artikel passt perfekt zur Mindesteinheit von 15 Minuten.
3. **Verteilen statt Ballen [belegt].** Lee und Genovese (1988) fanden in ihrer Meta-Analyse: Gemassedes Üben (kaum Pausen zwischen den Versuchen) verschlechtert die Leistung im Training und auch das Behalten ([McMaster Experts](https://experts.mcmaster.ca/scholarly-works/1313849)). **Kursbotschaft:** Täglich 20 Minuten schlagen einmal pro Woche 2 Stunden. Lange Einheiten brauchen Pausen.
4. **Erst geblockt, dann gemischt [belegt].** Beim „Contextual-Interference“-Effekt bringt geblocktes Üben (immer dasselbe Ziel) schnellere Fortschritte im Training. Gemischtes bzw. zufälliges Üben (Zielwechsel) bringt aber besseres Behalten und bessere Übertragung auf neue Situationen. Für Einsteiger ist zu viel Abwechslung oft überfordernd. Empfohlen wird der Übergang von geblockt über seriell zu zufällig, sobald die Grundbewegung stabil ist (Shea & Morgan 1979, zusammengefasst bei [UBC KIN366 Wiki](https://wiki.ubc.ca/Course:KIN366/ConceptLibrary/Contextual_Interference); Review in [Psychonomic Bulletin & Review](https://link.springer.com/10.3758/s13423-015-0887-3)). Die Befundlage im Sport ist gemischt. **Kursbotschaft:** Stufe 1–2 viel geblockt (100 auf die 20). Stufe 3–5 zunehmend Zufalls-Checkouts, Doppelwechsel, Spielsituationen.
5. **Ziele [belegt].** Konkrete, herausfordernde Ziele bringen mehr als „gib dein Bestes“, vorausgesetzt man ist dem Ziel verpflichtet und bekommt Feedback. Bei **neuen, komplexen Aufgaben** wirken dagegen **Lernziele** besser („probiere drei Griffvarianten und notiere, welche am geradesten fliegt“) als harte Leistungsziele (Locke & Latham, zusammengefasst bei [Wikipedia: Goal setting](https://en.wikipedia.org/wiki/Goal_setting)). **Kursbotschaft:** Stufe 1 mit Lern- und Prozesszielen, ab Stufe 2 mit konkreten Zahlenzielen (leicht/normal/schwer).

### 5.2 Was Praktiker empfehlen

- **Dauer und Pausen [Ratgeber, schwache Evidenz]:** Mikko Laiho (GoDartsPro) empfiehlt bei Winmau Einheiten von etwa 45–55 Minuten inklusive kurzer Pause oder zwei Blöcke à 20–25 Minuten, 3–5 Minuten Pause zwischen Konzentrationsphasen, nach 45–60 Minuten eine längere Pause von 30+ Minuten und an einem Trainingstag höchstens etwa 3,5 Stunden. Die Begründungen stammen überwiegend aus anderen Bereichen (Pomodoro-Technik, Musikerstudie) ([Winmau](https://winmau.com/news/post/practice-makes-perfect-how-much-should-you-practice-at-darts)).
- **Regelmäßigkeit [Ratgeber]:** Dartscorner nennt „eine Stunde einmal pro Woche oder 30 Minuten täglich“. Wichtiger seien ein konkretes Ziel pro Übung, ein Fokus auf eine Sache und die Pre-Throw-Routine auch im Training ([Dartscorner](https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game)). Nach der Forschung oben ist täglich kürzer die bessere Wahl.
- **Test → Training → Test [Ratgeber, deutsch]:** Der Trainingsplan von darts1.de (Anton Pein) ist als Leistungsüberprüfung aufgebaut: Tag 1 Test, Tage 2–10 gezieltes Training der Schwachstellen, Tag 11 erneuter Test. Schwache Felder werden so lange geübt, bis eine Trefferzahl (25 oder 50 je nach Stärke) erreicht ist. Pro Tag werden zwei Zahlen geübt, am selben Tag nur gegenüberliegende Felder. Schwache Checkzahlen trainiert man, bis jede zehnmal gecheckt ist ([darts1.de, PDF](https://www.darts1.de/downloads/Anleitung-Trainingsplan-darts1-AntonPein.pdf)). **Das deckt sich exakt mit der Kursstruktur (12 Tage, Test am Ende) und ist ein gutes Argument für die Didaktik.**
- **Vier-Wochen-Plan für Anfänger [Ratgeber]:** 3 Einheiten pro Woche: (1) Grundlagen: Singles 1–20, Doppel-Runde, Trebles 10–20 mit Pfeilzählung; (2) Scoring: 100 Pfeile auf die 20, 19, 18 und 50 aufs Bull mit 1-2-3-Punktwertung; (3) Average und Druck: 34 Aufnahmen werten, 10 Legs spielen. Ergebnisse in einer Tabelle notieren und nach vier Wochen den nächsten Plan daraus ableiten ([mydartpfeil](https://mydartpfeil.com/en/blogs/spiele/dart-trainingsplan)).
- **Pre-Throw-Routine auch im Training [Ratgeber]:** Dartscorner betont, dass das Training dieselbe Routine haben soll wie das Match.

### 5.3 Zeitbedarf: Wie viele Pfeile passen in 15 Minuten?

**[Eigene Schätzung / Erfahrungswert, unsicher]:** Eine Aufnahme inklusive Pfeile holen dauert allein am Board ca. 20–30 Sekunden. Daraus ergeben sich etwa 2–3 Aufnahmen pro Minute.

| Zeit | Aufnahmen | Pfeile (ca.) |
|---|---|---|
| 5 min | 10–15 | 30–45 |
| 10 min | 20–30 | 60–90 |
| 15 min | 30–45 | 90–135 |
| 30 min | 60–90 | 180–270 |

Daraus folgt: **Eine 15-Minuten-Einheit hat realistisch rund 100 Pfeile.** Wer Ergebnisse notiert oder Checkouts rechnet, kommt eher auf 75–90. Aufgabenbeschreibungen im Kurs sollten so dimensioniert sein. „100 Pfeile auf T20 plus Bob's 27 plus 121 in 15 Minuten“ ist unrealistisch.

### 5.4 Vorschlag: Tagesbausteine nach Zeitbudget (Duolingo-Prinzip)

Der Nutzer wählt ein Tagesziel: **15 / 30 / 45 / 60 Minuten**. Jeder Kurstag besteht aus Bausteinen, die je nach Budget kombiniert werden.

| Baustein | 15 min | 30 min | 45 min | 60 min |
|---|---|---|---|---|
| Aufwärmen (Körper + lockere Würfe) | 2 | 4 | 5 | 6 |
| Lektion lesen / Technikfokus | 1 (Kurzfassung) | 3 | 4 | 5 |
| Hauptdrill (Tagesfokus, geblockt) | 7 | 10 | 14 | 18 |
| Zweitdrill (anderer Schwerpunkt oder Schwäche-Modul) | – | 6 | 10 | 12 |
| Challenge (Medaille, unter „Druck“) | 4 | 5 | 8 | 10 |
| Spielform (Legs, 121, Scoring-Challenge) | – | – | – | 6 |
| Cool-down + Eintrag/Reflexion | 1 | 2 | 4 | 3 |

**Regeln dafür:**
- Der **Hauptdrill und die Challenge** sind in jeder Variante gleich. Bei mehr Zeit kommen Pfeile und Zusatzbausteine hinzu, aber kein anderes Thema. So bleibt der Lernpfad für alle identisch und die Medaillen bleiben vergleichbar.
- Die Zielwerte (leicht/normal/schwer) sollten sich auf die **Pfeilzahl** beziehen. Wer im 15-Minuten-Modus 60 statt 100 Pfeile wirft, bekommt anteilig skalierte Ziele.
- Mindestens 15 Minuten echte Board-Zeit, Lesen nicht mitgerechnet. So hat es der Nutzer gewünscht.

### 5.5 Wochen- und Stufenstruktur (Periodisierung für 60 Tage)

Klassische Periodisierung im Kleinen [Ableitung aus 5.1/5.2, Vorschlag]:

**Pro Stufe (12 Tage):**
- Tage 1–3: **Lernphase.** Neue Technik bzw. neues Thema, viel geblockt, Lern- und Prozessziele.
- Tage 4–8: **Aufbau.** Zahlenziele, Steigerung der Pfeilzahl bzw. Schwierigkeit, erste Wechsel-Drills.
- Tage 9–10: **Anwenden.** Zufällige bzw. gemischte Aufgaben, Spielformen, Challenges mit Konsequenz (z. B. „bei Fehlwurf von vorn“).
- Tag 11: **Leichter Tag** (aktive Erholung): kurze Einheit, Lieblingsspiel, Rückblick. Er kann auch der vom Nutzer gewählte Ruhetag sein.
- Tag 12: **Stufentest** mit festem Protokoll, identisch zum Einstufungs- und Bestätigungstest, damit Fortschritt messbar ist.

**Pro Woche:** 5–6 Trainingstage, 1–2 freie Tage. Kurstage zählen als „Trainingstage“ und nicht als Kalendertage. Wer einen Tag auslässt, macht beim nächsten Mal einfach den nächsten Kurstag. Das deckt sich mit dem Habit-Befund unten: Ein ausgelassener Tag schadet der Gewohnheit kaum.

**Themenverteilung über den Kurs (Vorschlag):**
| Stufe | Scoring | Doppel | Checkout/Setup | Technik/Mental |
|---|---|---|---|---|
| 1 | 35 % | 25 % | 5 % | 35 % |
| 2 | 35 % | 30 % | 10 % | 25 % |
| 3 | 30 % | 30 % | 25 % | 15 % |
| 4 | 25 % | 30 % | 30 % | 15 % |
| 5 | 25 % | 25 % | 30 % | 20 % (Match-Simulation, Druck) |

Begründung: Laut Simulation verlieren Einsteiger überproportional viele Pfeile am Doppel (3.2). Deshalb gehört Doppeltraining schon in Stufe 1 hinein, wenn auch spielerisch (z. B. „Doppel-Ring treffen, egal welche Zahl“).

### 5.6 Aufwärmen, Abkühlen, Belastung, Verletzungen

**Belegt bzw. sinnvoll übertragbar:**
- **Darts-spezifische Verletzungsstudien sind rar.** In der Recherche fand sich keine belastbare epidemiologische Studie zu Darts. Ein Hobby-Ratgeber beschreibt Ellenbogenbeschwerden (Epicondylitis, „Thrower's Elbow“) durch wiederholte Belastung und rät zu Aufwärmen, Pausen und sofortigem Aufhören bei Schmerz sowie zum Arzt bei anhaltenden Beschwerden ([darthelp](https://darthelp.com/articles/can-you-get-tennis-elbow-playing-darts/), **ohne medizinische Quellen, unsicher**).
- **Übertragbare Evidenz aus Wurfsportarten:** Ein strukturiertes Schulter-Aufwärmprogramm (OSTRC, dreimal pro Woche als Teil des Warm-ups) senkte im Elite-Handball die Wahrscheinlichkeit für Schulterprobleme um etwa 28 %. Die Prävalenz lag bei 17 % gegenüber 23 % ([Andersson et al., BJSM 2017](https://bjsm.bmj.com/lookup/doi/10.1136/bjsports-2016-096226); cluster-randomisierte Studie mit 660 Spielern). Darts belastet die Schulter viel geringer als Handball. **Im Kurs also nur als Analogie verwenden**, etwa: „In Wurfsportarten senkt ein kurzes Schulter-Warm-up nachweislich Beschwerden; für Darts reichen 2–5 Minuten Mobilisation.“
- **Dartitis** ist ein bekanntes Phänomen: Blockaden beim Loslassen des Pfeils, vergleichbar mit den „Yips“ im Golf. Es wird als mögliche Form der Dystonie bzw. als teils psychisch bedingt beschrieben. Betroffen waren u. a. Eric Bristow und in jüngerer Zeit mehrere Profis. Eine gesicherte Behandlung gibt es nicht ([Wikipedia: Dartitis](https://en.wikipedia.org/wiki/Dartitis)). **Für den Kurs:** Keine Heilsversprechen geben. Eine Mental-Lektion kann Routine, Atmung und „Wurf abbrechen und neu ansetzen“ als Strategien vorstellen und bei anhaltenden Problemen auf ärztliche oder sportpsychologische Hilfe verweisen.

**Vorschlag Aufwärmprotokoll (2–5 Minuten) [Ableitung, keine darts-spezifische Studie]:**
1. Schulterkreisen vorwärts und rückwärts, je 10×.
2. Arm-Pendeln locker, Handgelenke kreisen, Finger öffnen und schließen.
3. Unterarm sanft dehnen (Handfläche nach außen bzw. innen, je 15 s).
4. 2–3 Aufnahmen locker auf die Mitte oder Lieblingszahl, ohne zu zählen.
5. 2–3 Aufnahmen auf das Tagesziel mit voller Routine.

**Cool-down (1–3 Minuten):** Unterarm und Schulter locker dehnen und dann **notieren** (Ergebnis, ein Satz Reflexion). Das Notieren ist der wertvollste Teil, denn Feedback ist der Kern guten Übens.

**Belastungsregeln für den Kurs [Vorschlag]:**
- Schmerz ist ein Stoppsignal. Keine Challenge rechtfertigt Training mit Schmerz.
- Ab 45 Minuten Pausen von 3–5 Minuten alle 20–25 Minuten einplanen.
- Nicht mehr als 60 Minuten pro Kurstag vorschlagen. Wer mehr will, nutzt freie Zusatzspiele.
- Bei Ermüdung („die Pfeile fallen ab, die Gruppierung wird breiter“) lieber aufhören, denn müdes Üben prägt eine schlechte Bewegung ein (Ratgeber-Konsens, z. B. GoDartsPro / Winmau).

---

## 6. Motivation und Gewohnheitsbildung

### 6.1 Was belegt ist

- **Gewohnheiten brauchen Wochen bis Monate [belegt].** In der UCL-Studie (Lally u. a.) brauchten Teilnehmer im Mittel **66 Tage**, bis eine neue tägliche Handlung weitgehend automatisch lief. **Ein einzelner verpasster Tag beeinträchtigte die Gewohnheitsbildung nicht signifikant.** Sehr unregelmäßige Teilnehmer bildeten dagegen keine Gewohnheit ([UCL News](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit)). **Kursbotschaft:** 60 Trainingstage sind fast genau die Zeitspanne, die eine echte Trainingsgewohnheit braucht. Ein Marketing-Argument, sachlich gedeckt. Und: Ein verpasster Tag ist kein Drama.
- **Streaks wirken [belegt, Unternehmensblog].** Laut Duolingo sind Lernende, die eine 7-Tage-Streak erreichen, 3,6-mal so wahrscheinlich, ihren Kurs abzuschließen. Die Erlaubnis, bis zu zwei „Streak Freezes“ bereitzuhalten, erhöhte die täglich aktiven Lernenden leicht (+0,38 %), ohne dass mehr Tage ausgelassen wurden. Duolingo verweist auf Forschung (UPenn/UCLA), nach der etwas „Spielraum“ motivierender sein kann als starre Regeln. Neue Streaks fühlen sich lohnender an, weil der relative Zuwachs groß ist (Tag 2 → 3 = +50 %) ([Duolingo Blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)). **Achtung:** Das sind Firmenangaben. Korrelation (7-Tage-Streak, Abschluss) ist nicht Kausalität.
- **Ziele und Feedback [belegt]:** Konkrete, herausfordernde Ziele mit Feedback steigern Leistung, Verbindlichkeit ist der wichtigste Faktor, und bei neuen, komplexen Aufgaben sind Lernziele besser als Leistungsziele (Locke & Latham, [Wikipedia](https://en.wikipedia.org/wiki/Goal_setting)).
- **Selbstangepasste Schwierigkeit [belegt, Ratgeber]:** Die Faustregel der Scoring-Challenge (Ziel so wählen, dass man rund 60 % gewinnt; ab 70–75 % hochstufen) ist im Kern das „Challenge-Point“-Prinzip: Aufgaben sollen fordern, aber erreichbar sein ([dolfdarts](https://dolfdarts.com/games/scoring-challenge); UBC-Wiki zur Contextual Interference).

### 6.2 Konkrete Gamification-Elemente für den Kurs (Vorschlag)

1. **Tagesziel-Wahl** 15/30/45/60 Minuten, jederzeit änderbar. Der Inhalt bleibt gleich, nur der Umfang skaliert (5.4).
2. **Trainings-Streak** zählt Kurstage, nicht Kalendertage. Dazu **1–2 „Ruhetag-Joker“** pro Woche (analog zum Streak Freeze). Wer einen Tag auslässt, verliert nichts außer der Streak-Zahl, und auch die ist durch Joker geschützt.
3. **Medaillen pro Challenge** (Bronze/Silber/Gold) plus **persönliche Bestwerte** pro Spiel („Neuer PB in Bob's 27!“). Persönliche Bestwerte motivieren stärker als Vergleiche mit Profis.
4. **Stufentest als „Prüfung“** am Tag 12/24/36/48/60 mit Urkunde bzw. Badge. JDC-Farbgrade (4.6) als zusätzliche „Gürtel“.
5. **Wochenrückblick:** drei Zahlen (Doppelquote, Punkte auf 100 Pfeile, Darts pro Leg) mit Pfeil nach oben oder unten. Das ist sofortiges, einfaches Feedback.
6. **Adaptive Schwierigkeit:** Wer an drei Kurstagen hintereinander „schwer“ schafft, bekommt das Angebot, die Schwierigkeit oder Stufe zu erhöhen. Wer zweimal hintereinander „leicht“ verfehlt, bekommt ein Schwächen-Modul.
7. **Ehrliche Kommunikation über Plateaus:** Fortschritt im Darts ist nicht linear. Eine Lektion „Warum dein Average stagniert“ (Nicholson: der Average spiegelt die Vergangenheit; Contextual Interference: gemischtes Training fühlt sich schlechter an, wirkt aber nachhaltiger).
8. **Kleine Erfolge sichtbar machen:** „Erstes Doppel des Tages“, „erste 100er-Aufnahme“, „erstes Leg unter 30 Pfeilen“. Gerade in Stufe 1–2 sind solche Erstmals-Abzeichen wichtig, weil echte Trefferquoten dort sehr niedrig sind (Abschnitt 2.3).

---

## 7. Checkout-Grundlagen (rechnerisch geprüft)

### 7.1 Regeln

- 501 bzw. 301 **Double-Out**: Das Leg muss mit einem Doppel oder dem Bullseye (gilt als Doppel 25 = 50) beendet werden.
- **Bust:** Rest unter 0, genau 1, oder 0 ohne Doppel. Die Aufnahme zählt dann nicht und der Rest geht auf den Stand vor der Aufnahme zurück.
- **Single-Bull (25)** ist kein Doppel und kann nicht finishen.

### 7.2 Was mit wie vielen Pfeilen geht (vollständig nachgerechnet)

- **1 Pfeil:** alle geraden Zahlen von 2 bis 40 (D1–D20) und 50 (Bullseye).
- **2 Pfeile:** höchstes Finish **110** (T20 + Bull). Zwischen 41 und 110 sind mit zwei Pfeilen **nicht** möglich: **99, 102, 103, 105, 106, 108, 109**. Diese brauchen drei Pfeile.
- **3 Pfeile:** höchstes Finish **170** (T20, T20, Bull). Zwischen 2 und 170 sind **nicht** checkbar (die „Bogeys“): **159, 162, 163, 165, 166, 168, 169**.
- Daher die Faustregel: **Nie auf einem Bogey stehen bleiben.** Wer z. B. 300 Rest hat, sollte nicht genau 141 scoren (Rest 159), wenn sich das vermeiden lässt.

### 7.3 Prinzipien

1. **Gerader Rest:** Unter 40 sollte der Rest gerade sein, sonst braucht man erst einen Setup-Pfeil auf ein Single.
2. **Lieblingsdoppel und „Teilbarkeit“:** Ein Rest, der sich oft halbieren lässt, verzeiht Fehlwürfe ins Single (innen am Doppel vorbei). Beispiel **32 (D16):** Single 16 → 16 Rest (D8) → Single 8 → 8 (D4) → Single 4 → 4 (D2) → Single 2 → 2 (D1). Das sind fünf Versuche, ohne je einen Setup-Pfeil zu brauchen. **40 (D20):** Single 20 → 20 (D10) → Single 10 → 10 (D5). Danach ist der Rest **ungerade** (5 geht nicht als Doppel), also nach zwei Halbierungen Schluss. **36 (D18):** Single 18 → 18 (D9) → ungerade 9. Diese Halbierungslogik beschreibt auch der Hinweis auf die Arbeit von David Kohler (1982), Reste wie 2, 4, 8, 16 und 32 zu bevorzugen ([RTÉ Brainstorm](https://www.rte.ie/brainstorm/2024/1213/1486234-darts-dartboard-strategies-maths)).
3. **Die „Schulen“ (40 vs. 32 vs. 16):**
   - **D20 (40):** Liegt oben, wo man beim Scoring ohnehin hinzielt. Der Pfeil landet bei einem Fehlwurf nach außen im Aus (0 Punkte, aber kein Bust und der Rest bleibt gleich), nach innen auf Single 20 (Rest 20 → D10). Nachteile: seitliche Fehlwürfe gehen in die 1 (Rest 39 → ungerade) oder die 5 (Rest 35 → ungerade). Und die Halbierungskette ist kurz (40 → 20 → 10 → 5).
   - **D16 (32):** Die längste Halbierungskette, deshalb bei vielen Spielern Standard. Seitliche Nachbarn sind 8 (Rest 24 → D12, gerade) und 7 (Rest 25 → ungerade).
   - **D8 (16) und D4 (8):** Kurze Reste mit derselben Halbierungslogik, gut als „Notausgang“.
   - **Fazit für den Kurs:** Es gibt kein objektiv „richtiges“ Lieblingsdoppel. Profi-Statistiken zeigen große individuelle Unterschiede (D20 von etwa 27 % bis 47 % je nach Spieler in der arXiv-Studie; Imperial-Analyse: der eine trifft D8 besser, der andere D9). Empfehlung: **D20 und D16 als Hauptdoppel trainieren, D8/D10/D4 als Ausweich-Doppel**, und jeder ermittelt sein eigenes Stärke-Doppel über die Doppel-Runde.
4. **Setup-Pfeile:** Ist mit den verbleibenden Pfeilen kein Finish mehr möglich, stellt man den Rest auf eine Zahl, die mit **einem Pfeil** (gerade bis 40) oder wenigstens **zwei Pfeilen** geht. Beispiel: 47 Rest, nur noch ein Pfeil: auf Single 15 werfen (Rest 32 → D16) oder Single 7 (Rest 40 → D20). Allgemein gilt: Mit dem letzten Pfeil einer Aufnahme lieber ein sicheres großes Single-Feld wählen, das einen Standard-Rest (40, 32, 36, 24, 16) hinterlässt, als ein riskantes Treble.
5. **Fehlwurf-Folgen mitdenken (warum Standardwege so sind):**
   - **100:** T20 D20. Landet der erste Pfeil in der Single 20, bleibt 80 → T20 D10 oder T16 D16. Weiter möglich.
   - **81:** T19 D12. Single 19 → 62 → T10 D16. Alternativ T15 D18. Single 15 → 66 → T10 D18.
   - **64:** T16 D8. Single 16 → 48 → 16 D16. Mit zwei Pfeilen bleibt es ein Finish.
   - **60:** Single 20, dann D20. **Achtung:** Trifft man hier die T20, bleibt 0 ohne Doppel, also Bust. Bei 60 deshalb auf das große Single-Feld zielen, nicht auf die T20. Das ist ein beliebter Lektionsinhalt.
   - **50:** 18 D16 oder 10 D20 oder direkt das Bullseye. Viele Profis nehmen mit drei Pfeilen in der Hand den Weg über ein Single, mit einem Pfeil das Bull.
6. **Bull-Finishes:** 170 (T20 T20 Bull), 167 (T20 T19 Bull), 164 (T20 T18 Bull), 161 (T20 T17 Bull) sowie mit zwei Pfeilen 110, 107, 104 und 101 (T20 / T19 / T18 / T17 + Bull) und 50. Außerdem Wege über das Single-Bull: 125 = 25 T20 D20, 65 = 25 D20, 61 = 25 D18, 75 = T17 D12 (alternativ 25 + Bull).
7. **Profi-Statistik zum Bewusstsein:** Selbst auf D1 checken PDC-Spieler nur in 35,7 % der Fälle, und laut derselben Quelle sind Bull, D3, D5 und D19 noch schlechter ([Dartsnews](https://dartsnews.com/pdc/analysis-why-double-one-is-darts-most-feared-checkout-and-the-stats-that-prove-it)). Ungerade bzw. seltene Doppel trainiert niemand gern, und genau deshalb lohnt die Doppel-Runde.

### 7.4 Standardwege 2–170 (alle per Skript geprüft)

Ein Weg pro Zahl. Häufige Alternativen stehen in Klammern, wo sie verbreitet sind. Alle Wege enden auf einem Doppel bzw. dem Bull. Die Liste ist eine **sinnvolle Standardtabelle**, keine einzige „richtige“ Lösung. Verschiedene Spieler und Schulen wählen andere Wege, vor allem je nach Lieblingsdoppel.

**Drei-Pfeil-Finishes 101–170 (ohne Bogeys):**

| Rest | Weg | Rest | Weg | Rest | Weg |
|---|---|---|---|---|---|
| 170 | T20 T20 Bull | 146 | T20 T18 D16 | 124 | T20 T16 D8 |
| 167 | T20 T19 Bull | 145 | T20 T15 D20 | 123 | T19 T16 D9 |
| 164 | T20 T18 Bull | 144 | T20 T20 D12 | 122 | T18 T20 D4 |
| 161 | T20 T17 Bull | 143 | T20 T17 D16 | 121 | T17 T10 D20 |
| 160 | T20 T20 D20 | 142 | T20 T14 D20 | 120 | T20 20 D20 |
| 158 | T20 T20 D19 | 141 | T20 T19 D12 | 119 | T19 T12 D13 |
| 157 | T20 T19 D20 | 140 | T20 T20 D10 | 118 | T20 18 D20 |
| 156 | T20 T20 D18 | 139 | T20 T13 D20 | 117 | T20 17 D20 |
| 155 | T20 T19 D19 | 138 | T20 T18 D12 | 116 | T20 16 D20 |
| 154 | T20 T18 D20 | 137 | T20 T19 D10 | 115 | T20 15 D20 |
| 153 | T20 T19 D18 | 136 | T20 T20 D8 | 114 | T20 14 D20 |
| 152 | T20 T20 D16 | 135 | T20 T17 D12 | 113 | T20 13 D20 |
| 151 | T20 T17 D20 | 134 | T20 T14 D16 | 112 | T20 12 D20 |
| 150 | T20 T18 D18 | 133 | T20 T19 D8 | 111 | T20 11 D20 |
| 149 | T20 T19 D16 | 132 | T20 T16 D12 | 109 | T20 9 D20 |
| 148 | T20 T16 D20 | 131 | T20 T13 D16 | 108 | T20 16 D16 |
| 147 | T20 T17 D18 | 130 | T20 T18 D8 | 106 | T20 14 D16 |
| | | 129 | T19 T16 D12 | 105 | T20 13 D16 |
| | | 128 | T18 T14 D16 | 103 | T19 6 D20 |
| | | 127 | T20 T17 D8 | 102 | T20 10 D16 |
| | | 126 | T19 T19 D6 | | |
| | | 125 | 25 T20 D20 | | |

**Zwei-Pfeil-Finishes mit Bull:** 110 T20 Bull · 107 T19 Bull · 104 T18 Bull · 101 T17 Bull. (Alternativ mit drei Pfeilen z. B. 104 T19 15 D16 = 57 + 15 + 32; 101 T20 9 D16 = 60 + 9 + 32.)

**61–100 (zwei Pfeile, außer 99):**

| Rest | Weg | Rest | Weg | Rest | Weg | Rest | Weg |
|---|---|---|---|---|---|---|---|
| 100 | T20 D20 | 90 | T18 D18 (T20 D15) | 80 | T20 D10 (T16 D16) | 70 | T10 D20 (T18 D8) |
| 99 | T19 10 D16 (3 Pfeile) | 89 | T19 D16 | 79 | T13 D20 (T19 D11) | 69 | T19 D6 (T15 D12) |
| 98 | T20 D19 | 88 | T16 D20 (T20 D14) | 78 | T18 D12 | 68 | T20 D4 (T16 D10) |
| 97 | T19 D20 | 87 | T17 D18 | 77 | T19 D10 (T15 D16) | 67 | T17 D8 |
| 96 | T20 D18 | 86 | T18 D16 | 76 | T20 D8 | 66 | T10 D18 |
| 95 | T19 D19 | 85 | T15 D20 | 75 | T17 D12 | 65 | 25 D20 (T19 D4) |
| 94 | T18 D20 | 84 | T20 D12 | 74 | T14 D16 | 64 | T16 D8 |
| 93 | T19 D18 | 83 | T17 D16 | 73 | T19 D8 | 63 | T13 D12 |
| 92 | T20 D16 | 82 | Bull D16 (T14 D20) | 72 | T16 D12 | 62 | T10 D16 |
| 91 | T17 D20 | 81 | T19 D12 (T15 D18) | 71 | T13 D16 | 61 | 25 D18 (T15 D8) |

**41–60 (Single + Doppel):**

| Rest | Weg | Rest | Weg | Rest | Weg | Rest | Weg |
|---|---|---|---|---|---|---|---|
| 60 | 20 D20 | 55 | 15 D20 | 50 | 18 D16 (10 D20 / Bull) | 45 | 13 D16 (5 D20) |
| 59 | 19 D20 | 54 | 14 D20 | 49 | 17 D16 (9 D20) | 44 | 12 D16 (4 D20) |
| 58 | 18 D20 | 53 | 13 D20 | 48 | 16 D16 (8 D20) | 43 | 11 D16 (3 D20) |
| 57 | 17 D20 | 52 | 20 D16 (12 D20) | 47 | 15 D16 (7 D20) | 42 | 10 D16 (2 D20) |
| 56 | 16 D20 | 51 | 19 D16 (11 D20) | 46 | 6 D20 (14 D16) | 41 | 9 D16 (1 D20) |

**2–40:**
- Gerade Zahlen: direkt aufs Doppel (Rest ÷ 2), z. B. 40 = D20, 32 = D16, 24 = D12, 16 = D8, 8 = D4, 2 = D1.
- Ungerade Zahlen: erst ein Single, sodass ein gutes Doppel bleibt: 39 = 7 D16 · 37 = 5 D16 · 35 = 3 D16 · 33 = 1 D16 · 31 = 15 D8 · 29 = 13 D8 · 27 = 11 D8 · 25 = 9 D8 · 23 = 7 D8 · 21 = 5 D8 · 19 = 3 D8 · 17 = 1 D8 · 15 = 7 D4 · 13 = 5 D4 · 11 = 3 D4 · 9 = 1 D4 · 7 = 3 D2 · 5 = 1 D2 · 3 = 1 D1.
- Variante der „40er-Schule“: 39 = 19 D10, 37 = 17 D10, 35 = 15 D10, 33 = 13 D10 usw. Beide Varianten sind gültig.

### 7.5 Didaktische Reihenfolge für den Kurs (Vorschlag)

1. Stufe 1: Doppel-Ring kennenlernen, gerade Reste 2–40, „ungerade → erst Single“.
2. Stufe 2: 41–60 (Single + Doppel), Bust-Regeln, die 60-Falle.
3. Stufe 3: 61–100 mit Trebles, Bull als Doppel, Lieblingsdoppel finden.
4. Stufe 4: 101–170, Bogeys, Setup-Würfe mit dem dritten Pfeil, 121-Spiel und Catch 40.
5. Stufe 5: Fehlwurf-Planung („Was, wenn der erste Pfeil Single ist?“), Zufalls-Checkouts unter Zeitdruck, Match-Simulation.

---

## 8. Konkrete Empfehlungen für die Kursautoren (Kurzfassung)

1. **Einstufung konservativ** gestalten (2.5). Mit 0–1 Volltreffer maximal Stufe 2. In Woche 1 ein Bestätigungstest mit 30 + 30 Pfeilen und automatischer Umstufung. Die Lage im Segment mitwerten.
2. **Kennzahlen einheitlich:** 3-Dart-Average, Doppelquote = Treffer ÷ Doppelpfeile, Darts pro Leg. Im Wochenrückblick genau diese drei.
3. **Realistische Zielwerte:** Für Stufe 1–2 sind 5–12 % Doppelquote und 5–10 % T20 normal. Aufgaben wie „triff 3 von 10 Doppeln“ sind für Einsteiger zu schwer (ca. 1–3 % Wahrscheinlichkeit bei p = 6 %). Das Ziel lieber in Segment- oder Ringtreffern formulieren („6 von 30 Pfeilen in den Doppelring“).
4. **15 Minuten ≈ 100 Pfeile.** Aufgaben entsprechend bemessen. Bei längeren Zeitbudgets Bausteine ergänzen, das Thema nicht wechseln.
5. **Geblockt → gemischt** über die Stufen. Stufe 1–2 viel Wiederholung auf einem Ziel, ab Stufe 3 Zufallselemente.
6. **Doppel früh** trainieren, weil Einsteiger überproportional viele Pfeile am Doppel verlieren.
7. **Bob's 27 erst ab Stufe 3** in Originalform. Davor die „light“-Variante.
8. **Fertige Staffeln nutzen:** JDC-Farbgrade, Scoring-Challenge-Schwellen (60/80/100/120/140) mit 60-%-Regel, Dartscorner-Bull-Staffel (1/2/3/5/8), 180-Around-the-Clock (60/100/140).
9. **Motivation:** Streak in Trainingstagen mit 1–2 Jokern pro Woche, persönliche Bestwerte vor Profivergleich, „Erstmals“-Abzeichen, ehrliche Plateau-Lektion.
10. **Gesundheit:** 2–5 Minuten Aufwärmen, Pausen ab 45 Minuten, bei Schmerz aufhören, keine medizinischen Versprechen.
11. **Keine erfundenen Profi-Zahlen.** Alle Profi-Werte in diesem Dossier haben eine Quelle. Was dort nicht steht, gehört nicht in den Kurs.

---

## 9. Unsicherheiten und offene Punkte

- **Amateur-Averages pro Liga in Deutschland:** nicht belegt. Die Dartscorner-Staffel ist ein Hersteller-Richtwert ohne Methodik, wird aber durch die Bull-Staffel und unser Modell gestützt.
- **Simulationswerte** beruhen auf einem idealisierten Streumodell (rund, ohne systematischen Zielfehler, ohne Ermüdung, ohne „Abprallen“ oder Draht). Echte Spieler streuen vertikal meist stärker. Die Werte zeigen Zusammenhänge und Größenordnungen, nicht exakte Benchmarks.
- **„Checkout %“** wird in Quellen unterschiedlich definiert (pro Pfeil oder pro Gelegenheit). Die 42 % aus der PLOS-Studie und die etwa 40 % Doppelquote aus der arXiv-Studie sind nicht zwingend dieselbe Größe.
- **Darts Orakel:** Die Stat-Spalte ist auf der abgerufenen Seite nicht beschriftet. Die Werte (ca. 92–101) sprechen klar für den 3DA, aber das ist eine Ableitung.
- **JDC Challenge:** Regeldetails und Maximum variieren je nach Quelle.
- **Bob's 27, Catch 40, 121:** Für Amateur-Niveaus gibt es kaum belegte Benchmarks. Die vorgeschlagenen Staffeln sind Modell- bzw. Erfahrungswerte und sollten mit Testspielern validiert werden.
- **Verletzungen:** Keine darts-spezifische Studie gefunden. Die Handball-Evidenz ist nur eine Analogie.
- **Duolingo-Zahlen** sind Unternehmensangaben und keine unabhängige Forschung.
- **Duffy/Baluch/Ericsson 2004:** Der Befund (r ≈ 0,5 für Alleintraining) stammt aus einer Sekundärquelle (SHAPE America). Das Original wurde nicht im Volltext eingesehen.
- **Zeit pro Aufnahme** (20–30 s) ist eine eigene Schätzung.
- Einige PDC-Statistikseiten (pdc.tv „Stats Analysis“) waren beim Abruf nicht lesbar. Dort gibt es wahrscheinlich weitere passende Daten (z. B. Doppelquoten je Segment), die später nachrecherchiert werden könnten.

---

## 10. Quellen

**Wissenschaft / Statistik**
- Ötting, Deutscher, Schneemann, Langrock, Gehrmann, Scholten (2020): Performance under pressure in skill tasks: An analysis of professional darts. PLOS ONE. https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0228870
- Haugh u. a.: An Empirical Bayes Approach for Estimating Skill Models for Professional Darts Players (arXiv 2302.10750). https://arxiv.org/html/2302.10750v3
- Tibshirani, Price, Taylor: A statistician plays darts. https://www.stat.cmu.edu/~ryantibs/papers/darts.pdf
- Imperial College Business School: How to use analytics to play darts like a pro. https://www.imperial.ac.uk/business-school/ib-knowledge/strategy-leadership/how-use-analytics-play-darts-pro/
- RTÉ Brainstorm: Darts-Strategien und Mathematik. https://www.rte.ie/brainstorm/2024/1213/1486234-darts-dartboard-strategies-maths
- Lee & Genovese (1988), Distribution of practice in motor skill acquisition (Meta-Analyse). https://experts.mcmaster.ca/scholarly-works/1313849
- Contextual Interference (Shea & Morgan 1979, Übersicht). https://wiki.ubc.ca/Course:KIN366/ConceptLibrary/Contextual_Interference und Review: https://link.springer.com/10.3758/s13423-015-0887-3
- SHAPE America: In Pursuit of Excellence, Deliberate Practice (mit Duffy/Baluch/Ericsson 2004). https://www.shapeamerica.org/Common/Uploaded%20files/document_manager/publications/strategies/2025/In-Pursuit-of-Excellence-Utilizing-Deliberate-Practice-and-Other-Types-of-Practice.pdf
- Duffy, Baluch, Ericsson, Repositoriumseintrag. https://repository.mdx.ac.uk/item/8575z
- Andersson u. a. (2017), BJSM: Schulter-Präventionsprogramm im Handball. https://bjsm.bmj.com/lookup/doi/10.1136/bjsports-2016-096226
- UCL (Lally u. a.): How long does it take to form a habit? https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit
- Goal setting (Locke & Latham, Überblick). https://en.wikipedia.org/wiki/Goal_setting

**Darts-Statistik und Analysen**
- Wikipedia: High dart average. https://en.wikipedia.org/wiki/High_dart_average
- Darts Orakel, Spielerstatistik. https://dartsorakel.com/stats/player
- Dartsnews: Höchste Averages Players Championship 2024. https://dartsnews.com/pdc/these-were-the-highest-averages-on-the-players-championship-circuit-in-2024
- Dartsnews: 180er Pro Tour 2025. https://dartsnews.com/pdc/ross-smith-leads-the-way-the-biggest-180-hitters-on-the-pdc-pro-tour-in-2025-revealed
- Dartsnews: Doppel 1. https://dartsnews.com/pdc/analysis-why-double-one-is-darts-most-feared-checkout-and-the-stats-that-prove-it
- Red Dragon: Beste D12-Spieler. https://reddragondarts.com/blogs/news/stat-of-the-week-assessing-the-pdcs-best-double-12-hitters
- Sporting Life (Paul Nicholson): Averages – nützlich oder irreführend? https://www.sportinglife.com/darts/news/averages-in-darts-should-players-focus-on-improving-them-are-they-useful-or-misleading-and-is-there-a-better-alternative/198610
- Wikipedia: Dartitis. https://en.wikipedia.org/wiki/Dartitis

**Ratgeber / Trainingsspiele**
- Darts Atlas: 3-Dart-Average. https://guides.dartsatlas.com/stats/averages
- DartCounter: Statistiken. https://dartcounter.net/darts-manual/dartcounter-statistics
- DartCounter: Around the Clock. https://dartcounter.net/games/around-the-clock
- Dartscorner: Are darts players getting better (Average-Staffel). https://www.dartscorner.co.uk/blogs/darts-fun/are-darts-players-getting-better
- Dartscorner: Practice Routines (Bull-, 201-, 121-Benchmarks). https://www.dartscorner.co.uk/blogs/how-to/darts-practice-routines-to-help-improve-your-game
- Dartscorner: Darts Maths. https://www.dartscorner.co.uk/blogs/how-to/darts-maths
- Sporting Life: Paul Nicholsons fünf Trainingsspiele. https://www.sportinglife.com/darts/news/darts-tips-paul-nicholsons-five-practice-games-to-play-online-or-at-home/179678
- GoDartsPro: Catch 40. https://www.godartspro.com/?p=835
- GoDartsPro: Bob's 27. https://www.godartspro.com/?p=827
- Darts World: Bob's 27. https://dartsworld.com/2020/06/game-of-the-day-bobs-27/
- dartsweb: Bob's 27. https://dartsweb.pages.dev/practice/bobs-27
- dartsweb: Treble 20 Challenge. https://dartsweb.pages.dev/practice/treble-20
- dolfdarts: JDC Challenge. https://dolfdarts.com/games/jdc-challenge
- dolfdarts: Scoring Challenge. https://dolfdarts.com/games/scoring-challenge
- dolfdarts: 180 Around the Clock. https://dolfdarts.com/games/180-around-the-clock
- dolfdarts: Doubles Around the World. https://dolfdarts.com/games/doubles-around-the-world
- Winmau (Mikko Laiho): How much should you practice? https://winmau.com/news/post/practice-makes-perfect-how-much-should-you-practice-at-darts
- darts1.de (Anton Pein): Anleitung Trainingsplan (PDF). https://www.darts1.de/downloads/Anleitung-Trainingsplan-darts1-AntonPein.pdf
- mydartpfeil: Dart-Trainingsplan. https://mydartpfeil.com/en/blogs/spiele/dart-trainingsplan
- mydartpfeil: Dart-Ligen und Verbände in Deutschland. https://mydartpfeil.com/en/blogs/dartsport/dart-liga-und-verbaende-in-deutschland
- darthelp: Tennisarm durch Darts? https://darthelp.com/articles/can-you-get-tennis-elbow-playing-darts/
- boards.ie (Forum): Averages im Ligabetrieb. https://www.boards.ie/discussion/comment/106231938
- Duolingo Blog: How the streak builds habit. https://blog.duolingo.com/how-duolingo-streak-builds-habit
