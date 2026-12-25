// Stufe 4 – Matchpraxis (Tage 61–80), Darts-Akademie v3 (siehe docs/KURS-SPEC.md „Version 3“)
// Zielwerte: Kurs-Richtwerte, kalibriert mit dem Streumodell aus docs/kurs-research/03 (σ ≈ 13–17 mm).
export const stufen = [
 {
  "n": 4,
  "name": "Matchpraxis",
  "ziel": "Du spielst 501 mit Plan: Du kennst Checkout-Wege bis 170 samt Plan B nach einem Fehlwurf, hältst unter Druck an deiner Routine fest und wirfst deine Doppel auch dann sauber, wenn es zählt.",
  "fuer": "Für Spieler mit einem 3-Dart-Average von etwa 50–58, die Checkouts bis 100 kennen und jetzt Legs und Matches gewinnen wollen.",
  "meilenstein": "Drei Legs 501 (Double-Out) im Schnitt in höchstens 27 Darts (entspricht einem 3-Dart-Average von gut 55) und eine Doppelquote von mindestens 20 % über fünf Test-Legs."
 }
];

export const tage = [
 {
  "tag": 61,
  "stufe": 4,
  "titel": "Checkouts mit Plan B",
  "fokus": "checkout",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Willkommen in Stufe 4. Ab jetzt geht es nicht mehr nur darum, Ziele zu treffen, sondern Legs zu gewinnen. Die Checkout-Wege bis 100 kennst du aus Stufe 3. Heute lernst du, was Matchspieler von Trainingsspielern unterscheidet: Sie wissen schon vor dem ersten Dart, was sie tun, wenn er nicht sitzt.</p>\n<p>Im Match läuft ein Finish selten nach Plan. Der erste Dart landet in der Single statt im Triple, in der Nachbarzahl oder knapp innen am Doppel. Wer dann stockt, rechnet und hadert, verliert den Rhythmus. Wer einen <b>Plan B</b> parat hat, wirft einfach weiter. Plan B ist der fertige Weg für den Rest, der nach dem häufigsten Fehlwurf übrig bleibt.</p>\n<p><b>Die drei häufigsten Fehlwürfe und ihre Folgen:</b></p>\n<ul><li><b>Single statt Triple:</b> 100 = T20 D20. Fällt nur die Single 20, bleiben 80 = T20 D10 (oder T16 D16). 92 = T20 D16, nach Single 20 bleiben 72 = T16 D12. 81 = T19 D12, nach Single 19 bleiben 62 = T10 D16.</li>\n<li><b>Nachbarzahl:</b> Bei 100 landet der erste Dart in der 5. Es bleiben 95 = T19 D19, immer noch ein Zwei-Dart-Finish. Landet er in der 1, bleiben 99. Das geht mit zwei Darts nicht mehr, also stellst du dich: T19, danach 10, Rest 32 für die nächste Aufnahme.</li>\n<li><b>Single innen am Doppel:</b> Auf D20 geworfen, Single 20 getroffen: 20 = D10. Auf D16, Single 16: 16 = D8. Gute Doppel lassen sich halbieren.</li></ul>\n<p>Daraus folgt eine Gewohnheit, die du ab heute vor jedem Finish anwendest: <b>Plan A und Plan B, bevor der erste Dart fliegt.</b> Beispiel 87: Plan A ist T17 D18. Fällt nur die Single 17, bleiben 70, Plan B ist T10 D20 oder T18 D8. Nach dem ersten Dart musst du nicht mehr rechnen, nur noch werfen.</p>\n<p>Manchmal ist Plan B sogar der Grund, einen bestimmten Plan A zu wählen. Bei 97 ist T19 D20 klassisch, weil nach Single 19 die 78 = T18 D12 bleibt, ein vertrauter Weg. Solche Rechnungen erledigst du im Training, damit du sie im Match nicht machen musst. Ruhe am Board ist zum großen Teil vorbereitete Rechenarbeit.</p>",
   "vertiefung": [
    {
     "titel": "Die Statistik hinter Plan B: warum der erste Dart meist nicht sitzt",
     "html": "<p>Plan B klingt nach Ausnahme. In Wahrheit ist er auf deinem Niveau der Normalfall. Nach dem Streumodell aus unserer Recherche trifft ein Spieler mit einem Average um 50 bis 60 die T20 nur mit etwa 12 bis 18 Prozent seiner Darts. In der 20 als Segment landen dagegen rund zwei Drittel bis drei Viertel. Das sind Modellwerte, keine Messungen, aber die Größenordnung ist eindeutig.</p>\n<p>Übersetzt heißt das: Bei einem Finish wie 100 wird dein erster Dart in etwa fünf von sechs Versuchen <i>nicht</i> die T20 sein. Meistens ist es die Single 20, manchmal die 1 oder die 5. Wer nur Plan A kennt, ist also in der Mehrzahl der Fälle unvorbereitet.</p>\n<p>Zum Vergleich: Selbst Weltklasse-Profis treffen die T20 laut einer Auswertung von PDC-Daten nur mit rund 41 Prozent. Auch dort ist der zweite Dart oft ein Plan-B-Dart. Der Unterschied ist, dass er ohne Zögern kommt.</p>\n<p>Die gute Nachricht: Der häufigste Fehlwurf, die Single statt des Triples, ist zugleich der gutmütigste. Fast jeder Standardweg zwischen 61 und 100 ist so gebaut, dass nach der Single noch ein Zwei-Dart-Finish oder wenigstens ein Single-plus-Doppel-Rest bleibt. Du musst diese Reste nur kennen. Genau deshalb trainierst du heute nicht den perfekten Wurf, sondern den zweiten Gedanken.</p>"
    },
    {
     "titel": "Nachbarn kennen: welche Zahl neben deinem Triple liegt",
     "html": "<p>Neben der Single gibt es den seitlichen Fehlwurf in die Nachbarzahl. Für Rechtshänder ist eine Seite oft häufiger als die andere, deshalb lohnt es sich, die Nachbarn deiner Finish-Triples auswendig zu kennen:</p>\n<ul><li><b>T20:</b> links die 5, rechts die 1.</li><li><b>T19:</b> links die 7, rechts die 3.</li><li><b>T18:</b> links die 1, rechts die 4.</li><li><b>T17:</b> links die 3, rechts die 2.</li><li><b>T16:</b> links die 8, rechts die 7.</li></ul>\n<p>Rechne ein Beispiel durch. Bei 87 = T17 D18 bringt die Single 2 den Rest 85 = T15 D20, die Single 3 den Rest 84 = T20 D12. Beide Reste sind weiter Zwei-Dart-Finishes. Bei 81 = T19 D12 führt die 7 zu 74 = T14 D16 und die 3 zu 78 = T18 D12.</p>\n<p>Anders bei 100: Die 5 lässt 95 = T19 D19 übrig, die 1 dagegen 99, und 99 ist die einzige Zahl zwischen 61 und 100, die sich nicht mit zwei Darts checken lässt. Mit den zwei restlichen Darts spielst du dann auf einen guten Rest, zum Beispiel T19 und danach 10, damit 32 stehen bleibt. Selbst ein Fehlwurf, der kein Finish mehr erlaubt, hat also einen Plan.</p>\n<p>Linkshänder lesen die Seiten gespiegelt, die Nachbarzahlen bleiben natürlich dieselben.</p>"
    },
    {
     "titel": "Wege so wählen, dass Plan B gut ist",
     "html": "<p>Für viele Reste gibt es mehrere gültige Wege. Ein guter Matchspieler wählt nicht den Weg mit dem schönsten Plan A, sondern den mit dem besten Plan B. Drei Beispiele zeigen das Prinzip:</p>\n<p><b>81:</b> T19 D12 oder T15 D18. Nach Single 19 bleiben 62 = T10 D16. Nach Single 15 bleiben 66 = T10 D18. Beides ist spielbar. Entscheidend ist, welches Doppel und welches Triple du sicherer triffst. Wer die D16 liebt, nimmt die 19.</p>\n<p><b>64:</b> T16 D8. Fällt nur die Single 16, bleiben 48 = 16 D16. Selbst nach dem Fehlwurf hast du noch einen sauberen Zwei-Dart-Weg auf dein Lieblingsdoppel.</p>\n<p><b>60:</b> Hier liegt die bekannte Falle aus Stufe 3. Der Weg heißt 20 D20, und du zielst auf das große Single-Feld. Triffst du stattdessen die T20, steht 0 ohne Doppel, also Bust.</p>\n<p>Ein zweiter Grundsatz: <b>Gerade Reste unter 41 sind gut, ungerade kosten einen Dart.</b> Wenn ein Weg nach dem Fehlwurf einen ungeraden Rest wie 35 oder 39 hinterlässt, brauchst du erst einen Setup-Dart. Wege, die nach der Single einen geraden Rest lassen, sparen dir im Match oft eine ganze Aufnahme.</p>\n<p>Du musst diese Abwägungen nicht für alle Zahlen sofort beherrschen. Beginne mit den Resten, auf denen du im Spiel am häufigsten stehst: 100, 96, 92, 84, 80 und 81. Für sie schreibst du heute deine Plan-B-Liste.</p>"
    },
    {
     "titel": "Hintergrund: warum Entscheidungen vor dem Wurf entlasten",
     "html": "<p>Eine Meta-Analyse über Routinen im Sport (Rupprecht, Tran und Gröpel, 2021, rund 800 Athletinnen und Athleten aus 15 Sportarten) fand, dass feste Abläufe vor der Ausführung die Leistung verbessern, im Labor wie im Wettkampf, mit und ohne Druck. Besonders gut passen solche Routinen zu Aufgaben mit einigen Sekunden Vorbereitungszeit, und genau so eine Aufgabe ist jeder Dart.</p>\n<p>Die Ansage von Plan A und Plan B ist ein Baustein dieser Vorbereitung. Dass gerade das Vorab-Entscheiden den Unterschied macht, ist für Darts nicht eigens untersucht; es ist Trainerwissen, das gut zur Routine-Forschung passt. Die Logik ist einfach: Was vor dem Wurf entschieden ist, muss während der Aufnahme nicht mehr entschieden werden.</p>\n<p>Wichtig ist, dass die Ansage kurz bleibt. Ein Weg, ein Plan B, fertig. Wer vor jedem Dart drei Varianten durchgeht, baut keine Routine, sondern eine Grübelschleife. Übe die Ansage deshalb so lange, bis sie wie ein Satz klingt, den du schon hundertmal gesagt hast: kurz, gleich, ohne Zwischenfrage.</p>"
    },
    {
     "titel": "Selbstanalyse: dein Plan-B-Heft",
     "html": "<p>Rechenwissen festigt sich am schnellsten, wenn du es aufschreibst und nach dem Training überprüfst. Lege dir dafür ein kleines Heft oder eine Notiz im Handy an. Pro Zeile steht ein Rest, daneben Plan A, der Rest nach der Single und Plan B, zum Beispiel: „92: T20 D16, Single 20 = 72: T16 D12“.</p>\n<p>Markiere nach jeder Einheit die Reste, bei denen du am Board gezögert hast. Zögern ist ein ehrlicheres Signal als ein verfehltes Doppel. Ein verfehltes Doppel ist normal, Zögern zeigt dir eine Wissenslücke, die du ohne Board schließen kannst.</p>\n<p>Ein bewährter Ablauf für die erste Woche dieser Stufe:</p>\n<ol><li>Vor dem Training zwei Minuten Liste lesen, laut.</li><li>Im Training bei jedem Finish Plan A und Plan B ansagen, bevor du wirfst.</li><li>Nach dem Training ein Kreuz neben jeden Rest, bei dem du rechnen musstest.</li><li>Am nächsten Tag zuerst die angekreuzten Reste wiederholen.</li></ol>\n<p>Nach einigen Tagen wirst du merken, dass die Kreuze weniger werden. Das ist ein echter, messbarer Fortschritt, auch wenn deine Trefferquote noch gleich ist. Im Match wirkt er sofort: Ein Spieler, der nicht rechnen muss, hat mehr Aufmerksamkeit für den Wurf.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Nach einem Fehlwurf stehst du lange an der Linie und rechnest",
     "ursache": "Plan B war nicht vorbereitet, der Kopf muss die Rechnung unter Zeitdruck erledigen.",
     "korrektur": "Sag vor jedem Finish laut Plan A und Plan B. Erst wenn beide feststehen, nimmst du den ersten Dart."
    },
    {
     "bild": "Bust bei 60 oder ähnlichen Resten, weil du auf das Triple zielst",
     "ursache": "Gewohnheit aus dem Scoring: Der Arm will automatisch die T20.",
     "korrektur": "Bei 60 heißt das Ziel bewusst „großes Single-Feld“. Benenne vorher den Punkt, etwa die Mitte zwischen Triple- und Doppelring."
    },
    {
     "bild": "Der Plan-B-Dart auf das Doppel wird hektisch und landet tief",
     "ursache": "Der Fehlwurf davor hat Ärger ausgelöst, der Wurf wird schneller und kürzer.",
     "korrektur": "Nach dem Fehlwurf einmal ausatmen und die Kurzform deiner Routine durchlaufen. Plan B verdient dieselbe Sorgfalt wie Plan A."
    },
    {
     "bild": "Nach Single 1 bei 100 wirfst du trotzdem auf ein Triple ohne Ziel",
     "ursache": "Du hast nicht erkannt, dass 99 mit zwei Darts kein Finish ist.",
     "korrektur": "Merke 99 als Stell-Rest: T19, danach 10, Rest 32 für die nächste Aufnahme."
    }
   ],
   "merke": [
    "Vor jedem Finish: Plan A und Plan B ansagen.",
    "Der häufigste Fehlwurf ist die Single statt des Triples – kenne den Rest.",
    "Rechnen im Training, werfen im Match."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Schultern und Handgelenke lockern, dann 6 Aufnahmen locker auf die T20 und zum Schluss je 6 Darts auf D20, D16, D10 und D8 mit voller Routine.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t61-d1",
    "titel": "Plan-B-Karten",
    "wie": "<p>Schreib die Reste 80, 81, 84, 87, 92, 94, 96, 97, 98 und 100 auf zehn Zettel. Zieh einen Zettel, sag Plan A und Plan B laut. Dann wirfst du den ersten Dart <b>bewusst in die Single</b> der Triple-Zahl deines Wegs (bei 100 also auf das große Single-Feld der 20). Mit den zwei restlichen Darts spielst du den tatsächlichen Rest.</p>\n<p>Landet der erste Dart woanders, spielst du ehrlich mit dem echten Rest weiter. Zwei Durchgänge = 20 Karten. Punkte: Check = 3 Punkte, nach der Aufnahme steht ein direkt checkbares Doppel (gerader Rest bis 40 oder 50) = 1 Punkt.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Plan-B-Punkte aus 20 Karten"
    },
    "ziel": {
     "leicht": 6,
     "normal": 9,
     "schwer": 12
    },
    "tipp": "Wenn du nach dem absichtlichen Single-Dart noch rechnen musst, sitzt Plan B nicht – sag den Weg vor dem Wurf laut, bis er ohne Nachdenken kommt.",
    "varianten": {
     "leichter": "Nur ein Durchgang mit 10 Karten, Ziel halbieren; du darfst die Liste neben das Board legen.",
     "schwerer": "Zieh die Zettel verdeckt und gib dir für die Ansage von Plan A und B höchstens drei Sekunden."
    }
   },
   {
    "id": "t61-d2",
    "titel": "Finish-Leiter 61–100 nach Liste",
    "wie": "<p>Arbeite diese 20 Reste der Reihe nach ab: 61, 98, 74, 87, 66, 93, 70, 81, 95, 62, 84, 77, 90, 68, 99, 72, 86, 64, 79, 100. Pro Rest genau eine Aufnahme (3 Darts). Vor jedem Rest sagst du Plan A und Plan B an.</p>\n<p>Zähle die gecheckten Reste. Notiere zusätzlich, bei welchem Rest du nach dem ersten Dart zögern musstest.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Gecheckte Reste (von 20)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 4
    },
    "tipp": "Wenn du auf dem Plan-B-Rest das Doppel hektisch verfehlst, setz zwischen dem zweiten und dritten Dart kurz ab – ein Plan B braucht dieselbe Routine wie Plan A.",
    "varianten": {
     "leichter": "Nimm nur die geraden Reste der Liste und spiele jeden mit zwei Aufnahmen.",
     "schwerer": "Spiele die Liste rückwärts und zähle nur Checks, bei denen du den Weg vorher korrekt angesagt hast."
    }
   },
   {
    "id": "t61-d3",
    "titel": "Ansage nach dem ersten Dart",
    "wie": "<p>Nimm 15 Reste zwischen 80 und 100 (zum Beispiel 80 bis 94). Wirf den ersten Dart auf das Triple deines Wegs. Sobald er steckt, sagst du innerhalb von drei Sekunden laut den neuen Rest und den Weg dafür. Danach wirfst du die zwei restlichen Darts.</p>\n<p>Gezählt wird nicht der Check, sondern die richtige und rechtzeitige Ansage. Kontrolliere die Rechnung nach der Aufnahme.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Richtige Ansagen in 3 Sekunden (von 15)"
    },
    "ziel": {
     "leicht": 10,
     "normal": 12,
     "schwer": 14
    },
    "tipp": "Wenn du bei Nachbarzahlen hängen bleibst, lerne zuerst die Nachbarn der T20 (1 und 5) und der T19 (7 und 3) – sie kommen am häufigsten vor.",
    "varianten": {
     "leichter": "Fünf Sekunden für die Ansage, Reste nur 80 bis 87.",
     "schwerer": "Lass dir die Reste zufällig zurufen oder per Würfel-App bestimmen und verlange die Ansage in zwei Sekunden."
    }
   },
   {
    "id": "t61-d4",
    "titel": "Catch 20: die Reste 61–80",
    "wie": "<p>Die erste Hälfte von Catch 40, dem Checkout-Spiel nach John Part: Du spielst die Reste von 61 bis 80 der Reihe nach, jeden mit höchstens 6 Darts (zwei Aufnahmen), Double-Out. Punkte: Check mit 2 Darts = 3, mit 3 Darts = 2, mit 4 bis 6 Darts = 1, nicht geschafft = 0.</p>\n<p>Vor jedem Rest Plan A und B festlegen. Maximal sind 60 Punkte möglich.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Catch-Punkte 61–80"
    },
    "ziel": {
     "leicht": 10,
     "normal": 13,
     "schwer": 17
    },
    "tipp": "Wenn du nach einer verpatzten ersten Aufnahme ohne Plan in die zweite gehst, verschenkst du Punkte – rechne den neuen Rest aus, bevor du die Darts ziehst.",
    "varianten": {
     "leichter": "Erlaube dir 9 Darts pro Rest und zähle nur Checks.",
     "schwerer": "Nur 3 Darts pro Rest; ein Check mit 2 Darts bringt 3, mit 3 Darts 2 Punkte."
    }
   },
   {
    "id": "t61-d5",
    "titel": "Halbierer: 40 und 32",
    "wie": "<p>Spiele abwechselnd zehnmal Rest 40 und zehnmal Rest 32, je eine Aufnahme (3 Darts). Landet ein Dart innen in der Single, spielst du die Halbierung weiter: 40 → Single 20 → 20 = D10; 32 → Single 16 → 16 = D8.</p>\n<p>Zähle die Checks aus 20 Aufnahmen.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Checks aus 20 Aufnahmen"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 12
    },
    "tipp": "Wenn du nach einer Single sofort wieder aufs alte Doppel zielst, hast du nicht umgeschaltet – sag den neuen Rest laut, bevor du wirfst.",
    "varianten": {
     "leichter": "Spiele nur Rest 32 mit zwei Aufnahmen pro Versuch.",
     "schwerer": "Nur Rest 40, und nach jedem Fehlwurf außen (kein Punkt) zählt die Aufnahme als verloren."
    }
   },
   {
    "id": "t61-d6",
    "titel": "Plan-B-Leg 301",
    "wie": "<p>Spiele zwei Legs 301 mit Double-Out. Sobald du auf einem Finish stehst, sagst du vor dem ersten Dart Plan A und Plan B an, auch in der Bust-Gefahr unter 40.</p>\n<p>Trage die Darts des besseren Legs ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 301"
    },
    "ziel": {
     "leicht": 21,
     "normal": 18,
     "schwer": 15
    },
    "tipp": "Wenn das Leg vor allem am Ende lange dauert, schau auf die ungeraden Reste – meist hast du dich ohne Setup-Gedanken auf eine ungerade Zahl geworfen.",
    "varianten": {
     "leichter": "Spiele 201 statt 301.",
     "schwerer": "Spiele 301 mit nur einer Ansage-Sekunde und verlange von dir einen Check innerhalb von zwei Aufnahmen, sobald du unter 100 stehst."
    }
   }
  ],
  "challenge": {
   "id": "t61-c",
   "titel": "Catch 20: die Reste 81–100",
   "wie": "<p>Die zweite Hälfte von Catch 40: Reste von 81 bis 100 der Reihe nach, je höchstens 6 Darts, Double-Out. Punkte: Check mit 2 Darts = 3, mit 3 Darts = 2, mit 4 bis 6 Darts = 1. Ausnahme: 99 ist nicht mit zwei Darts machbar, ein Check mit 3 Darts bringt dort 3 Punkte.</p>\n<p>Vor jedem Rest Plan A und Plan B ansagen. Dieses Ergebnis vergleichst du im Stufentest.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 60,
    "label": "Catch-Punkte 81–100"
   },
   "medaillen": {
    "bronze": 7,
    "silber": 10,
    "gold": 14
   },
   "minuten": 15
  },
  "reflexion": "Bei welchem Rest hat dir ein vorbereiteter Plan B heute tatsächlich einen Check oder einen guten Rest gerettet?",
  "hausaufgabe": "Schreib dein Plan-B-Heft für die Reste 81 bis 100: Plan A, Rest nach der Single, Plan B. Lies es morgen vor dem Training einmal laut."
 },
 {
  "tag": 62,
  "stufe": 4,
  "titel": "Checkouts 101–120: das T20-Muster",
  "fokus": "checkout",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Über 100 beginnt für viele Spieler das Niemandsland: Man scort einfach weiter und hofft auf einen guten Rest. Dabei lassen sich alle Reste von 101 bis 120 mit drei Darts checken, und fast alle folgen einem einzigen Muster. Wer es einmal verstanden hat, braucht keine Tabelle mehr.</p>\n<p><b>Das T20-Muster:</b> erster Dart T20, zweiter Dart eine Single, dritter Dart D20 oder D16. Die Single ergibt sich aus der Rechnung <b>Rest minus 60 minus Doppel</b>.</p>\n<ul><li>Über D20 (minus 100): 110 = T20 10 D20 · 113 = T20 13 D20 · 116 = T20 16 D20 · 118 = T20 18 D20 · 120 = T20 20 D20</li>\n<li>Über D16 (minus 92): 101 = T20 9 D16 · 103 = T20 11 D16 · 105 = T20 13 D16 · 108 = T20 16 D16</li></ul>\n<p>Das Schöne an diesem Muster ist sein Plan B. Fällt der erste Dart nur in die Single 20, bleibt ein Rest zwischen 81 und 100, also ein Zwei-Dart-Finish, das du aus Stufe 3 kennst: 116 → Single 20 → 96 = T20 D18. 112 → Single 20 → 92 = T20 D16. Du hast weiter eine echte Chance.</p>\n<p><b>Die Ausnahme 119:</b> Nach Single 20 bliebe 99, und 99 ist mit zwei Darts nicht machbar. Deshalb lautet der klassische Weg 119 = T19 T12 D13. Fällt dort nur die Single 19, bleiben 100 = T20 D20.</p>\n<p><b>Die Bull-Wege:</b> 101, 104, 107 und 110 gehen auch mit zwei Darts über das Bull: 101 = T17 Bull, 104 = T18 Bull, 107 = T19 Bull, 110 = T20 Bull. Das brauchst du, wenn nur noch zwei Darts in der Hand sind. Mit drei Darts ist der Weg über Single und Doppel für die meisten Spieler sicherer, weil das Doppelfeld größer ist als das Bullseye.</p>\n<p>Realistisch gesehen ist ein Rest über 100 auf deinem Niveau meist ein <b>Zwei-Aufnahmen-Finish</b>. Die erste Aufnahme soll entweder checken oder einen Rest stellen, den du in der zweiten sicher kennst. Das T20-Muster leistet beides zugleich. Heute schleifst du es ein, bis du bei jedem Rest zwischen 101 und 120 sofort weißt, welche Single der zweite Dart braucht.</p>",
   "vertiefung": [
    {
     "titel": "Die Rechnung im Kopf: zwei Schritte statt einer Tabelle",
     "html": "<p>Die Formel „Rest minus 60 minus Doppel“ klingt nach Mathe, ist aber am Board in zwei Sekunden erledigt, wenn du sie in feste Schritte zerlegst.</p>\n<ol><li><b>Minus 100</b> (T20 plus D20): Ergibt sich eine Zahl zwischen 1 und 20, ist das deine Single. 114 minus 100 = 14, also 114 = T20 14 D20.</li>\n<li>Ist das Ergebnis zu klein oder magst du die D16 lieber, rechnest du <b>minus 92</b> (T20 plus D16). 104 minus 92 = 12, also 104 = T20 12 D16.</li></ol>\n<p>Bei Resten von 101 bis 109 ist der Weg über D16 oft der natürlichere, weil „minus 100“ nur sehr kleine Singles wie 3 oder 5 liefert. Kleine Singles sind nicht schlechter, aber viele von ihnen, etwa die 2, 3, 7 oder 8, liegen weit weg vom gewohnten Scoring-Bereich. Ab 110 passt die D20 fast immer.</p>\n<p>Noch ein Trick für den Kopf: Der Rest nach einem T20-Treffer ist immer Rest minus 60 und liegt bei 101 bis 120 zwischen 41 und 60. Diese Reste kennst du aus Stufe 3 als Single plus Doppel. Du musst also im Grunde nur einen Rechenschritt machen und dann einen vertrauten Weg abrufen.</p>\n<p>Übe die beiden Schritte ohne Board: beim Warten, beim Spazierengehen, mit zufälligen Zahlen. Nach einer Woche sollte die Antwort schneller kommen als dein Griff zum nächsten Dart.</p>"
    },
    {
     "titel": "Fehlwurf-Bäume: was nach Single 20, 1 oder 5 bleibt",
     "html": "<p>Nimm 116 = T20 16 D20 als Beispiel und spiel alle typischen ersten Darts durch:</p>\n<ul><li><b>T20:</b> Rest 56 = 16 D20. Zwei Darts, ein Standardweg.</li>\n<li><b>Single 20:</b> Rest 96 = T20 D18. Ein Zwei-Dart-Finish.</li>\n<li><b>Single 5:</b> Rest 111. Mit zwei Darts geht das nicht, also stellst du: T20 bringt 51, danach 11 und es bleiben 40. Oder du spielst sicher 19 und 20, dann bleiben 72 = T16 D12.</li>\n<li><b>Single 1:</b> Rest 115. Wieder kein Finish mit zwei Darts. T20 bringt 55, danach 15 und es bleiben 40.</li></ul>\n<p>Das Muster zeigt dir etwas Wichtiges: Nach einem Fehlwurf in die Nachbarzahl ist das Ziel nicht mehr der Check, sondern ein <b>guter Rest für die nächste Aufnahme</b>. Die beste Stellung ist ein gerader Rest bis 40, am liebsten 40 oder 32. Fast genauso gut ist jede Zahl, die du sicher als Zwei-Dart-Finish kennst.</p>\n<p>Gefährlich wird es nur, wenn du nach dem Fehlwurf planlos weiter auf die T20 wirfst. Dann landest du schnell auf ungeraden Resten unter 40 oder auf Zahlen, für die du erst wieder rechnen musst. Mach dir deshalb zur Regel: Nach jedem Fehlwurf über 100 fragst du dich nur eins: Welcher Rest soll nach dieser Aufnahme stehen?</p>"
    },
    {
     "titel": "Bull oder Doppel? Was das Streumodell sagt",
     "html": "<p>Bei 110 hast du die Wahl: T20 Bull mit zwei Darts oder T20 10 D20 mit drei. Welche Variante besser ist, hängt von deiner Treffsicherheit ab, und hier hilft das Streumodell aus unserer Recherche.</p>\n<p>Für einen Spieler mit einem Average um 55 liefert das Modell ungefähr diese Werte pro Dart: Bullseye knapp 9 Prozent, ein Doppel wie die D20 rund 20 Prozent, das große Single-Feld einer Zahl rund 80 Prozent. Das sind Modellzahlen, echte Spieler streuen oft stärker in der Höhe, aber die Rangfolge ist klar: Das Doppel ist mehr als doppelt so oft zu treffen wie das Bullseye.</p>\n<p>Daraus folgt eine einfache Regel: <b>Mit drei Darts spielst du über Single und Doppel, mit zwei Darts über das Bull.</b> Die Single kostet dich fast nichts, sie bringt dich aber auf ein Ziel, das du sicherer triffst.</p>\n<p>Eine Ausnahme gibt es: Steht dein Gegner bereits auf seinem Doppel und dir bleiben nur zwei Darts, ist das Bull die einzige Chance auf den Sieg in dieser Aufnahme. Dann wirfst du es, auch wenn die Quote klein ist. Wie das Bull sich anfühlt, misst du heute im Bull-Test. Notiere dein Ergebnis: Es ist die ehrlichste Grundlage für die Entscheidung, wann du im Match das Bull wählst und wann lieber den Umweg über Single und Doppel.</p>"
    },
    {
     "titel": "Selbstanalyse: D20-Spieler oder D16-Spieler?",
     "html": "<p>Viele Reste zwischen 101 und 120 lassen sich über beide Doppel spielen. 109 = T20 9 D20 oder 109 = T20 17 D16. 112 = T20 12 D20 oder 112 = T20 20 D16. Welche Variante du nimmst, ist weniger wichtig als dass du sie <b>immer gleich</b> nimmst. Eine feste Entscheidung spart dir am Board Bedenkzeit.</p>\n<p>So findest du deine Variante: Schau in deine Notizen aus dem heutigen Doppel-Drill und aus den letzten Tagen. Triffst du eine der beiden Doppel spürbar besser, baust du deine Wege auf ihr auf. Liegen beide gleichauf, entscheidet der Plan B: Die D16 lässt sich öfter halbieren (32, 16, 8, 4, 2), die D20 liegt dafür direkt im Blickfeld des Scorings.</p>\n<p>Notiere deine Wahl im Plan-B-Heft, Rest für Rest von 101 bis 120. Ändere sie in den nächsten Wochen nicht ohne guten Grund. Gerade im Match ist ein vertrauter Weg mehr wert als ein theoretisch minimal besserer.</p>"
    },
    {
     "titel": "Ein Profi-Prinzip: das Zwei-Aufnahmen-Denken",
     "html": "<p>Aus Spieler-Sicht ist ein Finish über 100 kein einzelner Versuch, sondern ein kleiner Plan über zwei Aufnahmen. Das ist kein Geheimwissen, sondern die logische Folge der Trefferquoten. Auch gute Spieler checken viele dieser Reste erst mit der zweiten Aufnahme.</p>\n<p>Für dich bedeutet das:</p>\n<ul><li><b>Aufnahme 1:</b> Du spielst das T20-Muster. Klappt der Check, wunderbar. Klappt er nicht, ist das Ziel ein Rest bis 100 ohne Bogey, idealerweise ein gerader Rest bis 40.</li>\n<li><b>Aufnahme 2:</b> Du checkst einen Rest, den du kennst, mit voller Routine.</li></ul>\n<p>Die Unterscheidung klingt klein, verändert aber dein Verhalten: Ein Spieler, der nur an den Check denkt, wirft nach einem Fehlwurf oft weiter auf das ursprüngliche Ziel. Ein Spieler mit Zwei-Aufnahmen-Plan schaltet sofort auf „stellen“ um.</p>\n<p>Die heutige Challenge misst genau das. Du hast für jeden Rest zwei Aufnahmen. Am Ende zählt nicht, wie spektakulär die erste war, sondern ob die zweite einen bekannten Weg vor sich hatte.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Der mittlere Single-Dart landet in der Nachbarzahl",
     "ursache": "Der Dart wird als unwichtig empfunden und nachlässig geworfen.",
     "korrektur": "Wähle auch für die Single einen konkreten Punkt, am besten die Mitte des großen Single-Felds, und spiele die Kurzform deiner Routine."
    },
    {
     "bild": "Bei 119 wirfst du auf die T20 und stehst nach Single 20 auf 99",
     "ursache": "Das T20-Muster wird blind angewendet, die Ausnahme ist nicht gespeichert.",
     "korrektur": "119 = T19 T12 D13 als Sonderfall auswendig lernen; Plan B nach Single 19 ist 100 = T20 D20."
    },
    {
     "bild": "Nach einem Fehlwurf in die 1 oder 5 wirfst du planlos weiter auf die T20",
     "ursache": "Du hältst am Check fest, obwohl er nicht mehr möglich ist.",
     "korrektur": "Frag dich nach jedem Fehlwurf: Welcher Rest soll nach dieser Aufnahme stehen? Dann stellst du gezielt auf 40 oder 32."
    },
    {
     "bild": "Du rechnest falsch und überwirfst dich unter 40",
     "ursache": "Die Single wurde im Kopf nicht kontrolliert, zum Beispiel falsche Subtraktion bei D16-Wegen.",
     "korrektur": "Rechne in zwei Schritten: erst minus 60, dann den bekannten Weg für 41–60 abrufen."
    }
   ],
   "merke": [
    "101–120: T20, Single, Doppel – Single = Rest minus 60 minus Doppel.",
    "Single 20 statt T20? Dann bleibt ein Zwei-Dart-Finish von 81 bis 100.",
    "Ausnahme 119: T19 T12 D13.",
    "Mit drei Darts übers Doppel, mit zwei Darts übers Bull."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann 6 Aufnahmen auf die T20, 2 Aufnahmen auf die T19 und je 5 Darts auf D20, D16 und Bull.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t62-d1",
    "titel": "T20-Muster am Board",
    "wie": "<p>Spiele diese 15 Reste der Reihe nach, je eine Aufnahme (3 Darts): 116, 103, 112, 108, 120, 105, 114, 101, 118, 110, 107, 113, 102, 117, 111. Der erste Dart geht immer auf die T20. Danach spielst du den tatsächlichen Rest weiter: als Check, wenn möglich, sonst als Stellung.</p>\n<p>Punkte: Check = 3, nach der Aufnahme steht ein direkt checkbarer Rest (gerade bis 40 oder 50) = 1.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "punkte",
     "max": 45,
     "label": "Muster-Punkte aus 15 Resten"
    },
    "ziel": {
     "leicht": 3,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn du nach einem T20-Treffer kurz überlegen musst, lerne die Reste 41–60 noch einmal: Single plus Doppel, meist über D20 oder D16.",
    "varianten": {
     "leichter": "Spiele nur die Reste 110 bis 118 und gib dir zwei Aufnahmen pro Rest.",
     "schwerer": "Zähle nur Checks (3 Punkte) und streiche die Stellpunkte."
    }
   },
   {
    "id": "t62-d2",
    "titel": "Der mittlere Dart: Single-Präzision",
    "wie": "<p>15 Aufnahmen nach Liste: Du tust so, als hätte der erste Dart die T20 getroffen. Dart 1 wirfst du auf die T20, Dart 2 auf die Single, die der Weg verlangt, Dart 3 auf das Doppel. Singles nach Liste: 16, 11, 12, 16, 20, 13, 14, 9, 18, 10, 15, 13, 10, 17, 11 (das sind die Singles für die Reste aus dem ersten Drill).</p>\n<p>Gezählt wird nur Dart 2: Landet er im richtigen Segment (Single, Doppel oder Triple der Zahl)?</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Mittlere Darts im richtigen Segment (von 15)"
    },
    "ziel": {
     "leicht": 10,
     "normal": 12,
     "schwer": 14
    },
    "tipp": "Wenn die Single-Darts in die Nachbarn rutschen, ziel auf die Mitte des großen äußeren Feldes – dort ist das Segment am breitesten.",
    "varianten": {
     "leichter": "Nimm nur Singles aus der oberen Board-Hälfte (20, 18, 13, 14, 12, 9).",
     "schwerer": "Zähle nur Treffer im großen äußeren Single-Feld; Triple und Doppel gelten als daneben."
    }
   },
   {
    "id": "t62-d3",
    "titel": "Bull-Test: 30 Darts",
    "wie": "<p>Wirf 30 Darts auf das Bull, mit voller Routine vor jedem Dart. Gezählt wird nur das Bullseye (50). Diese Staffel ist ein verbreiteter Richtwert aus einem Händler-Ratgeber: 1 Treffer Anfänger, 2 Kneipenspieler, 3 Superliga, 5 County, 8 Profi.</p>",
    "minuten": 6,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Bullseye-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 4
    },
    "tipp": "Wenn die Darts über dem Bull in der 20 landen, nimmst du die Höhe der T20 mit – fixiere vor jedem Dart bewusst den Mittelpunkt.",
    "varianten": {
     "leichter": "Zähle Single-Bull (25) und Bullseye zusammen; Ziel dann 10 / 12 / 15.",
     "schwerer": "Werte 45 Darts statt 30 und vergleiche die erste mit der zweiten Hälfte."
    }
   },
   {
    "id": "t62-d4",
    "titel": "121 mit Banker (9 Darts)",
    "wie": "<p>Das Checkout-Spiel nach Paul Nicholson: Starte bei 121. Du hast 9 Darts (drei Aufnahmen), um mit Double-Out zu checken. Gelingt es, geht es eine Zahl höher (122, 123 …). Gelingt es nicht, geht es zurück auf deinen <b>Banker</b>: die letzte Zahl, die du mit den ersten 3 Darts gecheckt hast, sonst 121.</p>\n<p>Spiele 15 Minuten. Trage die höchste Zahl ein, die du gecheckt hast.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "Höchste gecheckte Zahl"
    },
    "ziel": {
     "leicht": 122,
     "normal": 123,
     "schwer": 125
    },
    "tipp": "Wenn du in der dritten Aufnahme oft auf einem ungeraden Rest stehst, hast du in der zweiten nur gescort – stell bewusst auf ein Doppel.",
    "varianten": {
     "leichter": "12 Darts pro Zahl, Misserfolg nur eine Zahl zurück.",
     "schwerer": "6 Darts pro Zahl mit Banker."
    }
   },
   {
    "id": "t62-d5",
    "titel": "Rest-Ansage nach dem T20-Dart",
    "wie": "<p>Alle 19 Reste von 101 bis 120 außer 119, in beliebiger Reihenfolge. Erster Dart auf die T20. Sobald er steckt, sagst du in höchstens drei Sekunden laut den neuen Rest und den Weg. Dann wirfst du die zwei anderen Darts.</p>\n<p>Zähle die richtigen Ansagen; kontrolliere nach jeder Aufnahme.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 19,
     "label": "Richtige Ansagen (von 19)"
    },
    "ziel": {
     "leicht": 13,
     "normal": 16,
     "schwer": 18
    },
    "tipp": "Wenn dich die Nachbarzahlen bremsen, merke dir nur zwei Rechnungen: nach Single 1 ist der Rest um 1 kleiner, nach Single 5 um 5.",
    "varianten": {
     "leichter": "Fünf Sekunden Zeit, Reste nur 110 bis 118.",
     "schwerer": "Ansage in zwei Sekunden, und auch der Stell-Plan nach einem Nachbar-Treffer muss stimmen."
    }
   },
   {
    "id": "t62-d6",
    "titel": "Nach dem T20: Reste 41–60 mit zwei Darts",
    "wie": "<p>Simuliere die Lage nach einem T20-Treffer: Spiele 20 Reste zwischen 41 und 60 (zum Beispiel 41 bis 60 der Reihe nach) mit nur <b>zwei Darts</b>: Single, dann Doppel.</p>\n<p>Zähle die Checks.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Checks mit 2 Darts (von 20)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 5
    },
    "tipp": "Wenn der Single-Dart sitzt, aber das Doppel nie, ist der Übergang zu schnell – setz nach der Single kurz ab und spiele die Kurzform der Routine.",
    "varianten": {
     "leichter": "Drei Darts pro Rest.",
     "schwerer": "Zufällige Reihenfolge und vorher die Ansage des Wegs in zwei Sekunden."
    }
   },
   {
    "id": "t62-d7",
    "titel": "Die Muster-Doppel: D20 und D16",
    "wie": "<p>30 Darts, abwechselnd auf D20 und D16 (Dart für Dart wechseln). Das sind die beiden Doppel, auf denen das T20-Muster endet. Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn eine der beiden Doppel deutlich schlechter läuft, wechselst du beim Zielpunkt zu schnell – nimm dir vor jedem Wechsel einen neuen Blick.",
    "varianten": {
     "leichter": "Je 15 Darts am Stück, erst D20, dann D16.",
     "schwerer": "Wechsel zwischen D20, D16 und D8, und nach jedem Fehlwurf ins Single spielst du das halbierte Doppel."
    }
   }
  ],
  "challenge": {
   "id": "t62-c",
   "titel": "Zwei Aufnahmen für 101–120",
   "wie": "<p>Spiele diese zehn Reste: 101, 104, 106, 109, 111, 113, 115, 117, 118, 120. Für jeden Rest hast du zwei Aufnahmen (6 Darts). Erste Aufnahme nach dem T20-Muster, nach einem Fehlwurf gezielt stellen. Zähle die Checks.</p>",
   "eingabe": {
    "typ": "treffer",
    "von": 10,
    "label": "Gecheckte Reste (von 10)"
   },
   "medaillen": {
    "bronze": 2,
    "silber": 3,
    "gold": 5
   },
   "minuten": 12
  },
  "reflexion": "Wusstest du heute nach einer Single 20 sofort den neuen Rest – oder musstest du rechnen? Bei welchen Zahlen?",
  "hausaufgabe": "Nimm zehnmal am Tag eine zufällige Zahl zwischen 101 und 120 (Uhrzeit, Hausnummer, Kassenbon) und sag den Weg in zwei Schritten: minus 100 oder minus 92."
 },
 {
  "tag": 63,
  "stufe": 4,
  "titel": "Zufalls-Checkouts: 61 bis 120 gemischt",
  "fokus": "checkout",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>An den ersten beiden Tagen dieser Stufe hast du Plan B und das T20-Muster gelernt. Du hast dabei mit Listen gearbeitet: 61, 98, 74, 87 und so weiter, Rest für Rest in fester Reihenfolge. Das ist der richtige Einstieg, denn neues Wissen braucht Ordnung. Im Match kommt aber kein Rest in einer Reihenfolge. Nach einer 140 stehst du auf 81, nach einer schwachen Aufnahme auf 113, nach einem Fehlwurf auf 79. Heute trainierst du deshalb das, was im Match wirklich verlangt wird: <b>Abrufen statt Ablesen</b>.</p>\n<p>Der Unterschied ist größer, als er klingt. Wer eine Liste abarbeitet, weiß schon vor dem Rest ungefähr, welcher Weg als Nächstes kommt. Bei einer Zufallszahl muss der Kopf den Weg selbst finden, und zwar schnell. Genau diese Arbeit macht dein Wissen matchfest.</p>\n<p><b>So erzeugst du Zufallsreste:</b></p>\n<ul><li>Mit einer Zufallszahlen-App auf dem Handy (Bereich einstellen, zum Beispiel 61 bis 120).</li>\n<li>Mit einem Zettel-Stapel: Schreib die Reste auf kleine Zettel, misch sie und zieh verdeckt.</li>\n<li>Mit Würfeln für die Plan-B-Übung: Der Würfel entscheidet, wo dein erster Dart „gelandet“ ist.</li></ul>\n<p>Für jeden gezogenen Rest gilt derselbe Ablauf wie an den letzten Tagen, nur ohne Vorbereitung: Rest lesen, Plan A und Plan B laut ansagen, dann werfen. Beispiel 113: Plan A ist T20 13 D20. Fällt nur die Single 20, bleiben 93 = T19 D18. Beispiel 74: T14 D16, nach Single 14 bleiben 60 = 20 D20.</p>\n<p>Erwarte heute nicht, dass sich das leichter anfühlt als die Listen. Im Gegenteil: Gemischtes Üben fühlt sich meistens schwerer an und die Trefferzahlen sind oft etwas niedriger. Das ist kein Rückschritt. Du übst jetzt die schwierigere und wichtigere Fähigkeit, den richtigen Weg im richtigen Moment zu finden.</p>\n<p>Zwei Regeln für heute: Erstens, <b>kein Spickzettel am Board</b>. Wenn du einen Weg nicht weißt, sagst du deinen besten Vorschlag und prüfst ihn erst nach der Aufnahme. Zweitens, <b>jeder Fehler wird notiert</b>. Die Reste, bei denen du gezögert oder falsch gerechnet hast, kommen heute Abend in dein Plan-B-Heft. Morgen geht es mit den großen Finishes bis 170 weiter, und die bauen auf genau diesen Resten auf: Nach dem ersten T20 stehst du fast immer irgendwo zwischen 61 und 110.</p>",
   "vertiefung": [
    {
     "titel": "Wissenschaft: Warum gemischtes Üben sich schlechter anfühlt",
     "html": "<p>In der Bewegungsforschung heißt das Phänomen <b>Kontextinterferenz</b>. Bekannt wurde es durch Versuche von Shea und Morgan (1979). Grob gesagt: Wer immer dieselbe Aufgabe wiederholt (geblockt), macht im Training schnellere Fortschritte. Wer die Aufgaben mischt, wirkt im Training schwächer, behält das Gelernte aber oft besser und kann es leichter auf neue Situationen übertragen.</p>\n<p>Ganz so eindeutig ist die Lage allerdings nicht. Im Sport sind die Befunde gemischt, und speziell für Wurfaufgaben gibt es Hinweise, dass eine zu große Abwechslung nicht hilft. In einer Studie mit Ballwürfen auf ein Wandziel (Caballero und Kollegen, 2024) zeigte eine Gruppe mit nur leichter Variation die größte Verbesserung, die Unterschiede zwischen den Gruppen waren aber nicht signifikant.</p>\n<p>Für dich heißt das: Die Mischung soll sinnvoll begrenzt sein. Du mischst heute nicht das ganze Board durcheinander, sondern Reste aus einem Bereich, den du bereits kennst, nämlich 61 bis 120. Die Bewegungen bleiben dieselben (T20, T19, große Singles, deine Doppel), nur die Reihenfolge wird unberechenbar. Das ist eine moderate Form der Variation und passt zu dem, was die Forschung für Wurfbewegungen nahelegt.</p>\n<p>Und wenn sich der Tag zäh anfühlt? Dann bist du genau dort, wo Lernen stattfindet. Bewerte dich heute nicht nach der Medaille allein, sondern danach, wie viele Reste du ohne Zögern richtig angesagt hast.</p>"
    },
    {
     "titel": "Die Klammer-Wertung: warum ein großer Rest mehr zählt",
     "html": "<p>Für die Hauptübung des Tages nutzt du die Punktwertung einer bekannten Darts-App für zufällige Checkouts. Dort ist jeder Rest einer <b>Klammer</b> zugeordnet, und schwerere Klammern bringen mehr Punkte:</p>\n<ul><li>41–60: 2 Punkte</li><li>61–80: 3 Punkte</li><li>81–90: 4 Punkte</li><li>91–100: 5 Punkte</li><li>101–130: 8 Punkte</li></ul>\n<p>Das Prinzip der Leiter: Gelingt der Check, rückst du eine Klammer höher. Gelingt er nicht, rutschst du eine Klammer tiefer. So landest du von selbst in dem Bereich, der zu deinem aktuellen Können passt. Die Übung stellt sich also automatisch auf dich ein, ähnlich wie die Schwierigkeitsstufen der Akademie.</p>\n<p>Warum lohnt sich das? Weil die Wertung ehrlich abbildet, was ein Rest im Match wert ist. Ein Check von 113 ist seltener und wertvoller als ein Check von 52. Wer nur einfache Reste übt, sammelt zwar viele Erfolgserlebnisse, kommt im Match aber selten in diese Lage. Wer die Leiter spielt, verbringt seine Zeit dort, wo er gerade an der Grenze ist.</p>\n<p>Ein Hinweis zur Fairness: Einzelne Durchgänge schwanken stark. Ein paar Treffer mehr oder weniger am Doppel machen schnell zehn Punkte Unterschied. Vergleiche dich deshalb über mehrere Tage, nicht über einen einzelnen Lauf.</p>"
    },
    {
     "titel": "Das Hubbe-Prinzip: auch ein verfehlter Check kann gut sein",
     "html": "<p>Eine weitere Übung des Tages folgt dem Prinzip eines Trainingsspiels, das auf einer Trainingsplattform unter dem Namen „Hubbe“ beschrieben wird. Im Original geht es um die Reste 101 bis 130 mit je drei Darts. Die Wertung ist das Besondere:</p>\n<ul><li><b>5 Punkte:</b> Rest gecheckt.</li><li><b>3 Punkte:</b> Du hattest einen Dart auf ein Finish-Doppel, hast es aber verfehlt.</li><li><b>1 Punkt:</b> Nach drei Darts bleibt ein Rest, den du mit einem Dart checken kannst (gerade bis 40 oder 50).</li></ul>\n<p>Heute spielst du die Reste 101 bis 120, die du vom T20-Muster kennst, in zufälliger Reihenfolge. Die Wertung belohnt genau das Denken, das du für Reste über 100 brauchst: Auch wenn der Check nicht fällt, ist eine Aufnahme gut, die dich an ein Doppel bringt oder ein Doppel stehen lässt. Beispiel 116: Erster Dart T20, zweiter Dart Single 16, dritter Dart knapp neben der D20. Kein Check, aber 3 Punkte, denn du hattest deine Chance. Fällt der erste Dart nur in die Single 20, spielst du auf 96 = T20 D18 weiter. Bleiben danach 36 stehen, gibt es immerhin 1 Punkt.</p>\n<p>Diese Sichtweise ist für dein Matchspiel wichtig. Viele Spieler bewerten eine Aufnahme nur nach „gecheckt oder nicht“. Die Hubbe-Wertung zeigt dir, dass es dazwischen gute und schlechte Aufnahmen gibt, und dass du die guten bewusst herbeiführen kannst.</p>"
    },
    {
     "titel": "Selbstanalyse: dein Zögern-Protokoll",
     "html": "<p>Am Ende dieses Tages solltest du wissen, welche Reste zwischen 61 und 120 dir noch nicht sicher im Kopf sitzen. Dafür brauchst du kein Board, nur einen Stift. Führe während aller Übungen eine einfache Strichliste mit drei Spalten:</p>\n<ol><li><b>Sofort gewusst:</b> Plan A und Plan B kamen ohne Nachdenken.</li><li><b>Gezögert:</b> Du wusstest den Weg, musstest aber kurz rechnen.</li><li><b>Falsch oder unsicher:</b> Der Weg war falsch, oder du hättest ihn ohne Prüfung nicht gewusst.</li></ol>\n<p>Schreib bei Spalte 2 und 3 den Rest dazu. Nach dem Training überträgst du diese Reste in dein Plan-B-Heft und markierst sie. Am nächsten Tag liest du zuerst die markierten Reste laut.</p>\n<p>Warum ist Zögern so wichtig? Im Match kostet jedes Rechnen an der Linie Aufmerksamkeit, die dem Wurf fehlt. Außerdem verrät dich Zögern oft schon vor dem Fehler: Wer unsicher ist, wird langsamer oder hektischer. Eine leere Spalte 3 ist deshalb ein echtes Trainingsziel, auch wenn sie in keiner Statistik auftaucht.</p>\n<p>Typisch auf deinem Niveau sind Lücken bei Resten, die nicht über die T20 laufen: 79 (T13 D20 oder T19 D11), 71 (T13 D16), 63 (T13 D12) oder 75 (T17 D12). Wenn diese Reste in deiner Spalte 3 auftauchen, bist du in guter Gesellschaft. Wichtig ist nur, dass sie dort nicht bleiben.</p>"
    },
    {
     "titel": "Die T13-Familie und andere Wege abseits der 20",
     "html": "<p>Im Zufallsmodus fallen vor allem die Reste auf, die nicht über die T20 oder T19 laufen. Sie kommen in Listen seltener dran und sitzen deshalb weniger fest. Am besten lernst du sie als kleine Familien.</p>\n<p><b>Die T13-Familie:</b> 79 = T13 D20, 71 = T13 D16, 63 = T13 D12. Das Triple ist immer 39, nur das Doppel wechselt. Auch Plan B folgt einem Muster: Fällt nur die Single 13, bleibt 79 minus 13 = 66 = T10 D18, aus 71 werden 58 = 18 D20, aus 63 werden 50 = 18 D16 oder das Bull.</p>\n<p><b>Die T17-Wege:</b> 75 = T17 D12, 67 = T17 D8. Nach Single 17 bleiben 58 bzw. 50, beides Single-plus-Doppel-Reste, die du kennst.</p>\n<p><b>Über das Single-Bull:</b> 65 = 25 D20 und 61 = 25 D18. Wer das Bull nicht mag, spielt 61 als T15 D8 und 65 als T19 D4.</p>\n<p><b>Zwei Wege für eine Zahl:</b> 69 geht als T19 D6 oder als T15 D12. Wer die D12 lieber mag, nimmt die 15.</p>\n<p>Wenn du diese Familien einmal laut durchgehst, merkst du: Es sind gar nicht so viele Ausnahmen. Mit dem T20-Muster für 101 bis 120, den T20- und T19-Wegen für die meisten Reste zwischen 80 und 100 und diesen wenigen Familien hast du den ganzen Bereich von 61 bis 120 abgedeckt. Genau diese Reste trägst du heute in dein Plan-B-Heft ein, wenn sie in deinem Zögern-Protokoll auftauchen.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du ziehst einen Rest und stehst mehrere Sekunden rechnend an der Linie",
     "ursache": "Die Wege sind als Liste gespeichert, aber noch nicht einzeln abrufbar.",
     "korrektur": "Sag deinen besten Vorschlag sofort laut, wirf und prüf erst danach. Unsichere Reste kommen ins Plan-B-Heft."
    },
    {
     "bild": "Nach einem Fehlwurf wirfst du automatisch weiter auf den ursprünglichen Weg",
     "ursache": "Im Zufallsmodus fehlt die Routine aus den Listen, der Kopf bleibt bei Plan A hängen.",
     "korrektur": "Nach jedem Dart einmal kurz den neuen Rest nennen. Erst dann entscheidest du über das nächste Ziel."
    },
    {
     "bild": "Bei Resten wie 79, 71 oder 63 wählst du einen umständlichen Weg",
     "ursache": "Diese Reste laufen nicht über T20 oder T19 und kommen in Listen seltener dran.",
     "korrektur": "Lerne die T13-Wege als kleine Familie: 79 = T13 D20, 71 = T13 D16, 63 = T13 D12."
    },
    {
     "bild": "Die Ergebnisse sind schlechter als bei den Listen und du wirst ungeduldig",
     "ursache": "Gemischtes Üben fühlt sich schwerer an, das ist normal.",
     "korrektur": "Bewerte heute auch dein Zögern-Protokoll. Weniger Zögern ist ein echter Fortschritt, auch ohne Medaille."
    }
   ],
   "merke": [
    "Im Match kommt kein Rest nach Liste: Abrufen statt Ablesen.",
    "Erst ansagen, dann werfen, dann prüfen – kein Spickzettel am Board.",
    "Gemischtes Üben fühlt sich schwerer an und macht dein Wissen matchfest."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, 6 Aufnahmen locker auf die T20, dann je 5 Darts auf D20, D16 und D12; zum Schluss liest du die markierten Reste aus deinem Plan-B-Heft einmal laut.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t63-d1",
    "titel": "Klammer-Leiter bis 130",
    "wie": "<p>Du spielst 10 zufällige Checkouts mit je höchstens 6 Darts (zwei Aufnahmen), Double-Out. Die Klammern: 41–60 = 2 Punkte, 61–80 = 3, 81–90 = 4, 91–100 = 5, 101–130 = 8. Du startest in der Klammer 61–80. Ziehe per App oder Zettel einen Rest aus deiner aktuellen Klammer, sag Plan A und Plan B an und spiele ihn.</p>\n<p>Gecheckt: Du bekommst die Punkte der Klammer und rückst eine Klammer höher (höchstens bis 101–130). Nicht gecheckt: eine Klammer tiefer (nie unter 41–60). Trage die Gesamtpunkte nach 10 Checkouts ein.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "punkte",
     "max": 80,
     "label": "Klammer-Punkte aus 10 Checkouts"
    },
    "ziel": {
     "leicht": 9,
     "normal": 14,
     "schwer": 20
    },
    "tipp": "Wenn du in der Klammer 101–130 jedes Mal scheiterst, prüfe die erste Aufnahme: Sie soll einen Zwei-Dart-Rest stellen, nicht alles riskieren.",
    "varianten": {
     "leichter": "Starte in der Klammer 41–60 und erlaube 9 Darts pro Checkout.",
     "schwerer": "Nur 3 Darts pro Checkout und Start in der Klammer 81–90."
    }
   },
   {
    "id": "t63-d2",
    "titel": "Zettel-Stapel 61–120",
    "wie": "<p>Ziehe 20 zufällige Reste zwischen 61 und 120 (App oder Zettel-Stapel). Pro Rest genau eine Aufnahme mit 3 Darts. Vor dem ersten Dart sagst du Plan A und Plan B laut, ohne Spickzettel.</p>\n<p>Punkte: Check = 3. Kein Check, aber nach der Aufnahme steht ein Rest, den du mit einem Dart checken kannst (gerade bis 40 oder 50) = 1. Führe nebenbei dein Zögern-Protokoll.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Stapel-Punkte aus 20 Resten"
    },
    "ziel": {
     "leicht": 12,
     "normal": 15,
     "schwer": 19
    },
    "tipp": "Wenn du viele Reste über 100 ziehst und kaum Punkte holst, spielst du den zweiten Dart zu riskant – nach einer Single 20 ist ein gerader Rest bis 40 schon ein Gewinn.",
    "varianten": {
     "leichter": "Nur Reste von 61 bis 100 und zwei Aufnahmen pro Rest.",
     "schwerer": "Gib dir für die Ansage höchstens zwei Sekunden; eine zu späte Ansage kostet den Punkt."
    }
   },
   {
    "id": "t63-d3",
    "titel": "Plan-B-Würfel",
    "wie": "<p>Ziehe einen zufälligen Rest zwischen 61 und 98 und sag deinen Weg an. Den ersten Dart wirfst du nicht, sondern würfelst ihn: 1–2 = das Triple deines Wegs, 3–4 = die Single derselben Zahl, 5 = die linke Nachbarzahl, 6 = die rechte Nachbarzahl (bei T20 also 5 und 1). Rechne den neuen Rest aus und spiele ihn mit den zwei restlichen Darts.</p>\n<p>Beispiel 84 = T20 D12: Würfel 5, die Single 5 bleibt stehen, Rest 79 = T13 D20. Würfel 6, die Single 1, Rest 83 = T17 D16. Beginnt dein Weg mit dem Single-Bull (61, 65) oder dem Bullseye (82), gilt: 1–4 = Single-Bull, 5–6 = daneben. 15 Versuche. Punkte: Check = 3, direkt checkbarer Rest (gerade bis 40 oder 50) = 1.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 45,
     "label": "Würfel-Punkte aus 15 Versuchen"
    },
    "ziel": {
     "leicht": 12,
     "normal": 15,
     "schwer": 19
    },
    "tipp": "Wenn du nach dem Würfeln lange rechnest, lerne die Nachbarn deiner Finish-Triples: T20 hat 5 und 1, T19 hat 7 und 3, T17 hat 3 und 2.",
    "varianten": {
     "leichter": "Nur Reste von 80 bis 98, bei denen fast immer die T20 oder T19 beginnt.",
     "schwerer": "Die Ansage des neuen Wegs muss innerhalb von zwei Sekunden nach dem Würfeln kommen."
    }
   },
   {
    "id": "t63-d4",
    "titel": "Hubbe-Prinzip 101–120",
    "wie": "<p>Spiele alle 20 Reste von 101 bis 120 in zufälliger Reihenfolge, je eine Aufnahme mit 3 Darts. Wertung nach dem Hubbe-Prinzip aus der Vertiefung: Check = 5 Punkte. Mindestens ein Dart auf ein Finish-Doppel, aber kein Check = 3 Punkte. Nach der Aufnahme steht ein direkt checkbarer Rest (gerade bis 40 oder 50) = 1 Punkt.</p>\n<p>Nutze das T20-Muster: Single = Rest minus 60 minus Doppel. Bei 119 gilt die Ausnahme T19 T12 D13.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 100,
     "label": "Hubbe-Punkte aus 20 Resten"
    },
    "ziel": {
     "leicht": 11,
     "normal": 16,
     "schwer": 22
    },
    "tipp": "Wenn du kaum 3er-Wertungen hast, sitzt der mittlere Dart nicht – ziel für die Single auf die Mitte des großen äußeren Feldes.",
    "varianten": {
     "leichter": "Nur die Reste 110 bis 120, dafür jeden zweimal.",
     "schwerer": "Erweitere auf 101 bis 130 wie im Original und spiele jeden Rest einmal."
    }
   },
   {
    "id": "t63-d5",
    "titel": "Zufalls-Doppel",
    "wie": "<p>60 Darts auf Doppel, aber das Ziel wechselt zufällig: Vor jedem Dart bestimmst du per Würfel das Doppel (1 = D20, 2 = D16, 3 = D10, 4 = D8, 5 = D18, 6 = D12). Kurzform der Routine vor jedem Dart, neuer Blick auf das neue Ziel.</p>\n<p>Zähle die Treffer im jeweils gewürfelten Doppel.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Doppel-Treffer (von 60 Darts)"
    },
    "ziel": {
     "leicht": 8,
     "normal": 11,
     "schwer": 14
    },
    "tipp": "Wenn die Treffer nach Zielwechseln einbrechen, nimmst du den Blick vom alten Doppel mit – schau vor jedem Dart bewusst zuerst auf das neue Feld.",
    "varianten": {
     "leichter": "Nur zwei Doppel im Wechsel (D20 und D16), Würfel gerade oder ungerade.",
     "schwerer": "Nimm alle Doppel von D1 bis D20, zum Beispiel mit einer Zufallszahlen-App."
    }
   },
   {
    "id": "t63-d6",
    "titel": "Five Checkouts (Expert-Stufe)",
    "wie": "<p>Ein Spiel aus einer Fan-Regelsammlung, die mehrere Schwierigkeitsstufen beschreibt. Du spielst die Expert-Stufe: Ziehe einen zufälligen Rest zwischen 41 und 99 und spiele ihn mit einer Aufnahme (3 Darts). Gelingt der Check, ziehst du den nächsten Rest. Gelingt er nicht, verlierst du ein Leben und ziehst ebenfalls neu. Du hast drei Leben, mit fünf Checks hast du gewonnen.</p>\n<p>Spiele 12 Minuten lang Spiel um Spiel und trag die meisten Checks ein, die dir in einem Spiel gelungen sind (0 bis 5).</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 5,
     "label": "Meiste Checks in einem Spiel (0–5)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn du bei Resten über 60 fast immer ein Leben verlierst, denk an die Lage im Match: Mit drei Darts ist dort ein Check eine echte Chance, aber keine Pflicht – Routine statt Hektik.",
    "varianten": {
     "leichter": "Intermediate-Stufe: Reste von 2 bis 99, drei Leben.",
     "schwerer": "Profi-Stufe: Reste von 41 bis 99 ohne Leben, der erste Fehlversuch beendet das Spiel."
    }
   }
  ],
  "challenge": {
   "id": "t63-c",
   "titel": "Zufalls-Zehn",
   "wie": "<p>Ziehe 10 zufällige Reste zwischen 61 und 120. Für jeden Rest hast du zwei Aufnahmen (6 Darts), Double-Out. Plan A und Plan B vor dem ersten Dart, nach einem Fehlwurf gezielt stellen.</p>\n<p>Punkte pro Check nach Klammer: 61–80 = 3, 81–100 = 5, 101–120 = 8. Trage die Summe ein.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 80,
    "label": "Zufalls-Punkte aus 10 Resten"
   },
   "medaillen": {
    "bronze": 12,
    "silber": 18,
    "gold": 26
   },
   "minuten": 12
  },
  "reflexion": "Bei welchen Resten hast du heute gezögert – und liegt das an fehlendem Wissen oder daran, dass sie in deinen Listen selten vorkamen?",
  "hausaufgabe": "Übertrage alle Reste aus Spalte 2 und 3 deines Zögern-Protokolls ins Plan-B-Heft und lass dir morgen früh fünf davon zufällig nennen (oder zieh sie als Zettel)."
 },
 {
  "tag": 64,
  "stufe": 4,
  "titel": "Die großen Finishes bis 170",
  "fokus": "checkout",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Kaum etwas sorgt am Board für so viel Jubel wie ein großes Finish. Die 170 ist das höchstmögliche: T20, T20, Bull. Du wirst sie nicht jeden Abend spielen. Aber du musst im richtigen Moment wissen, ob ein Check möglich ist, welcher Weg der beste ist und wann du besser nur stellst.</p>\n<p><b>Die Bull-Finishes:</b> 170 = T20 T20 Bull · 167 = T20 T19 Bull · 164 = T20 T18 Bull · 161 = T20 T17 Bull.</p>\n<p><b>Die T20-T20-Familie:</b> 160 = T20 T20 D20 · 156 = T20 T20 D18 · 152 = T20 T20 D16 · 144 = T20 T20 D12 · 140 = T20 T20 D10 · 136 = T20 T20 D8.</p>\n<p><b>Weitere wichtige Wege:</b> 157 = T20 T19 D20 · 154 = T20 T18 D20 · 150 = T20 T18 D18 · 141 = T20 T19 D12 · 132 = T20 T16 D12 · 130 = T20 T18 D8 (oder T20 20 Bull) · 124 = T20 T16 D8 · 121 = T17 T10 D20.</p>\n<p>Das Prinzip dahinter: Der erste Dart ist fast immer die T20, weil du sie am meisten trainierst. Danach stellst du dir nur eine Frage: <b>Kenne ich für den Rest einen Zwei-Dart-Weg?</b> Nach T20 bleiben bei 170 noch 110 = T20 Bull, bei 140 noch 80 = T20 D10. Große Finishes sind also nichts anderes als ein T20 plus ein Zwei-Dart-Finish, das du schon kennst.</p>\n<p>Genauso wichtig ist die <b>Bogey-Liste</b>, die du aus Stufe 3 kennst: 159, 162, 163, 165, 166, 168 und 169 kannst du mit drei Darts nicht checken. Wer dort steht, spielt auf einen guten Rest. Wer sie kennt, vermeidet sie schon eine Aufnahme vorher.</p>\n<p>Und dann die Matchfrage: <b>Gehen oder stellen?</b> Steht dein Gegner noch weit über 100, kannst du von 140 aus auch scoren und dir für die nächste Aufnahme ein sicheres Finish stellen. Steht er auf einem Doppel, kann jede Aufnahme deine letzte sein. Dann versuchst du den Check, auch wenn er schwer ist. Diese Abwägung macht aus einem Werfer einen Matchspieler.</p>",
   "vertiefung": [
    {
     "titel": "Die Familien: große Finishes ohne Auswendiglernen",
     "html": "<p>Statt 40 einzelne Wege zu pauken, merkst du dir drei Familien. Alle beginnen mit der T20, und der zweite Dart bestimmt die Familie:</p>\n<ul><li><b>T20 T20 plus Doppel:</b> Rest minus 120 ergibt das Doppel. 160 → D20, 156 → D18, 152 → D16, 144 → D12, 140 → D10, 136 → D8.</li>\n<li><b>T20 T19 plus Doppel:</b> Rest minus 117. 157 → D20, 153 → D18, 149 → D16, 141 → D12, 137 → D10.</li>\n<li><b>T20 T18 plus Doppel:</b> Rest minus 114. 154 → D20, 150 → D18, 146 → D16, 138 → D12.</li></ul>\n<p>Mit diesen drei Rechnungen hast du fast alle geraden und ungeraden Reste zwischen 136 und 160 abgedeckt. Die Bull-Finishes 170, 167, 164 und 161 sind dieselbe Idee mit dem Bull als Doppel: minus 120, minus 117, minus 114 und minus 111 ergeben jeweils 50.</p>\n<p>Für die Zahlen dazwischen hilft eine Faustregel: Ist der Rest nach dem ersten T20 ein Zwei-Dart-Finish, nimmst du diesen Weg. 145 minus 60 = 85 = T15 D20, also 145 = T20 T15 D20. 142 minus 60 = 82, hier wählen viele 142 = T20 T14 D20.</p>\n<p>Lerne zuerst die Bull-Finishes und die T20-T20-Familie. Das sind zehn Wege, und sie decken die Reste ab, auf denen du nach zwei guten Aufnahmen am häufigsten stehst.</p>"
    },
    {
     "titel": "Realismus: wie oft große Finishes wirklich fallen",
     "html": "<p>Für die 170 brauchst du zwei T20-Treffer und ein Bullseye hintereinander. Nach dem Streumodell aus unserer Recherche liegt das für einen Spieler mit Average um 55 bei grob zwei von tausend Versuchen. Das ist eine Modellzahl, sie zeigt aber die Größenordnung: Ein 170er ist ein Glücksmoment, kein Trainingsziel.</p>\n<p>Ganz anders sieht es aus, wenn du über zwei oder drei Aufnahmen denkst. Im Modell checkt ein Spieler deines Niveaus einen Rest zwischen 121 und 150 mit sechs Darts in etwa jedem fünften Versuch, einen Rest zwischen 151 und 170 mit neun Darts in etwa vier von zehn Versuchen. Der Weg über mehrere Aufnahmen ist also kein Notbehelf, sondern der Normalfall.</p>\n<p>Was heißt das für dein Training? Der Wert der großen Finishes liegt im <b>ersten Dart und im Plan danach</b>. Wenn du bei 150 die T20 triffst, stehst du auf 90 und kennst den Weg. Wenn du sie verfehlst, weißt du, wohin du stellst. Beides bringt dich näher an den Check, auch wenn er erst in der nächsten Aufnahme fällt.</p>\n<p>Wer dagegen jede große Zahl als Alles-oder-nichts-Versuch wirft, verliert im Match oft den Überblick: Der zweite Dart geht auf ein Triple, obwohl die Single schon einen guten Rest gestellt hätte.</p>"
    },
    {
     "titel": "Bogeys vermeiden: rechne eine Aufnahme voraus",
     "html": "<p>Die Bogey-Zahlen 159, 162, 163, 165, 166, 168 und 169 sind tückisch, weil sie fast genauso aussehen wie gute Finishes. Wer auf einer davon stehen bleibt, verliert eine ganze Aufnahme, bevor ein Check überhaupt möglich wird.</p>\n<p>Die Gefahr lauert eine Aufnahme vorher. Ein Beispiel: Du stehst nach zwei Darts auf 219. Jetzt bringt dich die T20 auf 159, die T19 auf 162, die T18 auf 165 und die T17 auf 168. Alle vier sind Bogeys. Der dritte Dart sollte deshalb auf ein großes Single-Feld gehen, etwa die 20. Dann stehst du auf 199 und hast in der nächsten Aufnahme freie Bahn.</p>\n<p>Auch innerhalb eines großen Finishes droht der Bogey. Bei 170 lässt die Single 1 den Rest 169 und die Single 5 den Rest 165 stehen. Mit zwei Darts ist dort nichts zu holen, also scorst du sauber herunter und stellst dir einen Weg für die nächste Aufnahme.</p>\n<p>Gewöhne dir ab heute an: Sobald dein Rest unter 230 fällt, rechnest du vor dem dritten Dart kurz durch, wo dich ein Triple-Treffer hinbringen würde. Das dauert eine Sekunde und erspart dir im Match ganze Aufnahmen.</p>"
    },
    {
     "titel": "Gehen oder stellen: die Taktik-Matrix",
     "html": "<p>Ob du einen großen Rest angreifst, hängt vom Spielstand ab. Eine einfache Matrix hilft:</p>\n<ul><li><b>Gegner über 170:</b> Er kann in seiner nächsten Aufnahme nicht checken. Du darfst bei schweren Resten wie 158 oder 151 auch sicher stellen, etwa mit drei Darts auf einen Rest um 40 bis 100.</li>\n<li><b>Gegner zwischen 100 und 170:</b> Er kann checken, aber nur mit Glück. Du gehst auf Finishes mit Bull nur, wenn der Weg dorthin ohnehin über T20 führt, und stellst sonst auf einen Zwei-Dart-Rest.</li>\n<li><b>Gegner unter 100 oder auf einem Doppel:</b> Jede Aufnahme kann deine letzte sein. Jetzt greifst du jeden möglichen Weg an, auch das Bull mit dem dritten Dart.</li></ul>\n<p>Die Matrix ist eine Faustregel, kein Gesetz. Sie hilft dir aber, eine Entscheidung zu treffen, bevor du an die Linie gehst. Wer die Entscheidung erst nach dem ersten Dart trifft, wird oft von seinen Gefühlen gesteuert: Nach einem T20-Treffer will man unbedingt weiter, nach einem Fehlwurf gibt man vorschnell auf.</p>\n<p>Übe die Matrix heute im 501-Drill: Stell dir vor jeder Aufnahme über 100 einen Gegnerstand vor, sag ihn laut und entscheide dann.</p>"
    },
    {
     "titel": "Der Big-Fish-Moment im Kopf",
     "html": "<p>Bei großen Finishes steigt die Aufregung, besonders vor dem letzten Dart aufs Bull. Typisch ist, dass Spieler den dritten Dart schneller werfen, um den Moment hinter sich zu bringen, oder dass sie nach zwei T20 vor Freude den Blick verlieren.</p>\n<p>Zwei Dinge helfen. Erstens: <b>Der Bull-Dart bekommt einen eigenen, neuen Zielpunkt.</b> Nach zwei Darts auf die T20 ist dein Körper auf deren Höhe eingestellt. Setz deshalb kurz ab, atme aus und fixiere den Mittelpunkt neu. Zweitens: <b>Die Routine bleibt gleich lang.</b> Ob 170 oder 40 Rest, der Ablauf vor dem Dart unterscheidet sich nicht.</p>\n<p>Ein ehrlicher Hinweis: Die Forschung zu Blickfixierung (Quiet Eye) zeigt im Golf klare Vorteile, bei Darts sind die Ergebnisse gemischt. Ein ruhiger Blick auf einen kleinen Punkt gehört trotzdem zu einer guten Routine und schadet nicht. Versprechen kann dir niemand mehr Treffer dadurch, aber er nimmt dem Moment die Hektik. Teste es heute in der Challenge: Notiere, ob dein Bull-Dart nach bewusstem Absetzen anders landet als ohne.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Der Bull-Dart nach zwei T20-Darts landet zu hoch in der 20",
     "ursache": "Der Arm behält die Höhe der T20, der Zielpunkt wurde nicht neu gesetzt.",
     "korrektur": "Nach dem zweiten Dart kurz absetzen, ausatmen und den Bull-Mittelpunkt bewusst neu fixieren."
    },
    {
     "bild": "Du bleibst auf einem Bogey wie 165 oder 162 stehen",
     "ursache": "Der dritte Dart einer Aufnahme ging ohne Vorausrechnung auf die T20.",
     "korrektur": "Ab einem Rest unter 230 vor dem dritten Dart prüfen, wohin ein Triple-Treffer führt; bei Bogey-Gefahr ein großes Single-Feld wählen."
    },
    {
     "bild": "Nach einer Single 20 bei 150 wirfst du weiter auf Triples ohne Plan",
     "ursache": "Du hältst am großen Finish fest, obwohl mit zwei Darts keines mehr geht.",
     "korrektur": "Bei 130 und mehr mit zwei Darts: Ziel ist ein Zwei-Dart-Rest für die nächste Aufnahme, zum Beispiel 150 minus T20 minus 20 = 70."
    },
    {
     "bild": "Du greifst große Finishes an, obwohl der Gegner weit weg ist, und stehst danach schlecht",
     "ursache": "Gefühl statt Taktik: Der große Check reizt.",
     "korrektur": "Vor jeder Aufnahme über 100 den Gegnerstand prüfen und die Taktik-Matrix anwenden."
    }
   ],
   "merke": [
    "170, 167, 164, 161: T20 plus T20/T19/T18/T17 plus Bull.",
    "Großes Finish = T20 plus ein Zwei-Dart-Weg, den du kennst.",
    "Bogeys 159, 162, 163, 165, 166, 168, 169 – eine Aufnahme vorher vermeiden.",
    "Gegner auf dem Doppel? Dann ist jede Aufnahme ein Angriff."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, 6 Aufnahmen T20, dann 10 Darts aufs Bull und je 5 Darts auf D20 und D16.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t64-d1",
    "titel": "Zwei Aufnahmen für 121–150",
    "wie": "<p>Spiele diese zehn Reste: 121, 124, 127, 130, 132, 136, 140, 141, 144, 150. Für jeden Rest hast du zwei Aufnahmen (6 Darts). Vor dem ersten Dart sagst du den Weg an, nach einem Fehlwurf entscheidest du laut: weiter checken oder stellen?</p>\n<p>Zähle die Checks.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Gecheckte Reste (von 10)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn du in der zweiten Aufnahme oft auf einem ungeraden Rest stehst, hast du in der ersten nur gescort – denk schon in Aufnahme eins an den Rest für Aufnahme zwei.",
    "varianten": {
     "leichter": "Drei Aufnahmen (9 Darts) pro Rest.",
     "schwerer": "Nur eine Aufnahme pro Rest; zusätzlich 1 Punkt für jeden gestellten Rest bis 40 notieren."
    }
   },
   {
    "id": "t64-d2",
    "titel": "T20 – T19 – Bull",
    "wie": "<p>15 Aufnahmen mit fester Reihenfolge: Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf das Bull. Das ist der Weg der 167 und trainiert die Zielwechsel der großen Finishes. Zähle alle Treffer: T20, T19 sowie Single-Bull oder Bullseye.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Treffer auf T20, T19 und Bull (von 45 Darts)"
    },
    "ziel": {
     "leicht": 8,
     "normal": 10,
     "schwer": 13
    },
    "tipp": "Wenn der Bull-Dart regelmäßig in der 20 oberhalb des Bulls steckt, nimmst du die Triple-Höhe mit – setz vor dem dritten Dart kurz ab.",
    "varianten": {
     "leichter": "Dart 2 auch auf die T20 statt T19.",
     "schwerer": "Nur Bullseye (50) zählt beim dritten Dart."
    }
   },
   {
    "id": "t64-d3",
    "titel": "Drei Aufnahmen für 151–170",
    "wie": "<p>Spiele diese zehn Reste: 170, 167, 164, 161, 160, 158, 157, 156, 154, 152. Für jeden Rest hast du drei Aufnahmen (9 Darts). Wie im Match: Erst den großen Weg versuchen, nach einem Fehlwurf stellen, dann checken.</p>\n<p>Zähle die Checks.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Gecheckte Reste (von 10)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 4,
     "schwer": 5
    },
    "tipp": "Wenn dich der Rest nach Single 1 oder 5 aus dem Konzept bringt, merk dir: 169 und 165 sind Bogeys – dann zuerst sauber auf einen Zwei-Dart-Rest herunterscoren.",
    "varianten": {
     "leichter": "Vier Aufnahmen pro Rest.",
     "schwerer": "Nur zwei Aufnahmen pro Rest."
    }
   },
   {
    "id": "t64-d4",
    "titel": "Stell-Aufnahme aus 171–200",
    "wie": "<p>Spiele die ungeraden Reste von 171 bis 199 (171, 173 … 199, das sind 15). Je eine Aufnahme. Ziel ist nicht der Check, sondern ein guter Rest: Nach der Aufnahme sollst du auf 170 oder weniger stehen und <b>nicht</b> auf einem Bogey (159, 162, 163, 165, 166, 168, 169).</p>\n<p>Vor dem dritten Dart rechnest du kurz: Wohin bringt mich ein Triple-Treffer? Zähle die gelungenen Aufnahmen.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Gute Reste nach der Aufnahme (von 15)"
    },
    "ziel": {
     "leicht": 12,
     "normal": 13,
     "schwer": 14
    },
    "tipp": "Wenn du auf Bogeys landest, rechnest du nicht vor dem dritten Dart – sag den möglichen Rest laut, bevor du wirfst.",
    "varianten": {
     "leichter": "Nur die Reste 181 bis 199.",
     "schwerer": "Ein Rest zählt nur, wenn er 130 oder weniger beträgt und kein Bogey ist."
    }
   },
   {
    "id": "t64-d5",
    "titel": "Wechselfelder T20 – T19 – T18",
    "wie": "<p>20 Aufnahmen: Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf die T18. Das sind die Triples, mit denen fast alle großen Finishes beginnen. Zähle alle Triple-Treffer.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Triple-Treffer (von 60 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 11
    },
    "tipp": "Wenn T19 und T18 deutlich schlechter laufen, wechselst du ohne neuen Blick – fixiere vor jedem Zielwechsel den neuen Punkt eine halbe Sekunde.",
    "varianten": {
     "leichter": "Zähle Treffer im richtigen Segment statt nur im Triple; Ziel dann 36 / 42 / 48.",
     "schwerer": "Eine Aufnahme ohne Triple-Treffer setzt die Zählung auf null."
    }
   },
   {
    "id": "t64-d6",
    "titel": "501 mit Finish-Plan",
    "wie": "<p>Spiele zwei Legs 501 mit Double-Out. Vor jeder Aufnahme mit einem Rest über 100 sagst du einen gedachten Gegnerstand an (zum Beispiel „Gegner 80“) und entscheidest nach der Taktik-Matrix: gehen oder stellen. Trage die Darts des besseren Legs ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 501"
    },
    "ziel": {
     "leicht": 30,
     "normal": 27,
     "schwer": 23
    },
    "tipp": "Wenn das Leg zwischen 170 und 100 ins Stocken gerät, stellst du zu selten auf Zwei-Dart-Reste – plane den Rest nach der Aufnahme schon vorher.",
    "varianten": {
     "leichter": "Spiele 301 statt 501.",
     "schwerer": "Ein Leg gilt nur, wenn du von einem Rest über 100 mit höchstens zwei Aufnahmen checkst."
    }
   },
   {
    "id": "t64-d7",
    "titel": "Die Doppel der großen Finishes",
    "wie": "<p>30 Darts im Kreis auf D20, D18, D16, D12, D10 und D8, Dart für Dart wechseln. Das sind die Doppel der T20-T20-Familie. Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn die seitlicheren Doppel (D12, D8) kaum fallen, zielst du zu zentral im Feld – suche dir bei jedem Doppel einen eigenen Punkt in der Mitte des Feldes.",
    "varianten": {
     "leichter": "Nur D20, D16 und D8.",
     "schwerer": "Ein Treffer zählt nur, wenn er mit dem ersten Dart nach einem Zielwechsel fällt und du vorher den Finish-Weg (zum Beispiel „136 = T20 T20 D8“) laut gesagt hast."
    }
   }
  ],
  "challenge": {
   "id": "t64-c",
   "titel": "Big-Fish-Versuche",
   "wie": "<p>15 Versuche auf die 170, im Darts-Jargon der „Big Fish“: T20, T20, Bull. Spiele immer alle drei Darts, auch wenn der erste verfehlt. Punkte: jedes T20 = 1, Single-Bull = 1, Bullseye = 2. Ein kompletter 170er-Check bringt 5 Bonuspunkte.</p>",
   "eingabe": {
    "typ": "punkte",
    "label": "Big-Fish-Punkte aus 15 Versuchen"
   },
   "medaillen": {
    "bronze": 8,
    "silber": 11,
    "gold": 14
   },
   "minuten": 9
  },
  "reflexion": "Welches große Finish würdest du im Match am liebsten einmal spielen – und kennst du jetzt nicht nur den Weg, sondern auch deinen Plan B dafür?",
  "hausaufgabe": "Lerne die drei Familien (minus 120, minus 117, minus 114) und sag dir morgen früh fünf zufällige Reste zwischen 136 und 160 mit Weg auf."
 },
 {
  "tag": 65,
  "stufe": 4,
  "titel": "Deine Wurfroutine – matchfest",
  "fokus": "mental",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Bis hierhin hast du vor allem an Technik und Wissen gearbeitet. Ab heute kommt ein Faktor dazu, der im Match oft größer ist als beide: dein Kopf. Das stärkste Werkzeug dafür kennst du schon aus Stufe 1 und 2, deine <b>Wurfroutine</b>, also eine immer gleiche Abfolge von Handgriffen und Gedanken vor jedem Dart. Heute machst du sie matchfest.</p>\n<p><b>Warum hilft eine Routine?</b> Unter Druck neigt der Kopf dazu, abzuschweifen: „Wenn ich jetzt verfehle …“, „Er checkt bestimmt gleich …“. Eine Routine lenkt die Aufmerksamkeit auf etwas, das du steuern kannst. Gleichzeitig sagt sie deinem Körper: Dieser Wurf ist wie tausend Würfe im Training. Was genau du tust, ist weniger wichtig, als dass du es immer gleich tust.</p>\n<p><b>Ein bewährtes Grundgerüst</b>, das du an dich anpasst:</p>\n<ol><li><b>Fuß in die Marke:</b> Stand an derselben Stelle der Abwurflinie einnehmen.</li>\n<li><b>Ausatmen:</b> einmal ruhig aus, Schultern locker.</li>\n<li><b>Ziel wählen:</b> nicht „die 20“, sondern ein Punkt, etwa die Mitte des Triple-Feldes.</li>\n<li><b>Blick einrasten:</b> Dart in die Ziellinie bringen, kurz ruhig halten.</li>\n<li><b>Werfen und halten:</b> Arm nach dem Abwurf kurz in Richtung Ziel stehen lassen.</li></ol>\n<p>Die ganze Routine dauert nur einige Sekunden. Vor dem ersten Dart läuft sie komplett, vor Dart zwei und drei die <b>Kurzform</b> aus Punkt, Blick und Wurf. Entscheidend ist, dass sie beim dritten Dart und beim Matchdart genauso abläuft. Viele Spieler werden unter Druck schneller („schnell hinter mich bringen“) oder langsamer („diesmal muss er sitzen“). Beides zerstört den Rhythmus.</p>\n<p>Ein zweiter Baustein ist der <b>Fokus auf das Ziel</b>: Im Moment des Abwurfs denkst du an den Punkt auf dem Board, nicht an deinen Ellenbogen. Technikgedanken gehören ins Techniktraining, nicht in den Wettkampfwurf.</p>\n<p>Heute schreibst du deine Routine auf, misst, ob sie immer gleich lang dauert, und testest sie unter Zeitdruck. Ab morgen begleitet sie dich durch jede Druckübung dieser Stufe. Nimm dir dafür Zeit: Eine gute Routine baut man nicht an einem Tag, aber heute legst du ihr Fundament.</p>",
   "vertiefung": [
    {
     "titel": "Was die Forschung über Routinen weiß",
     "html": "<p>Routinen gehören zu den am besten untersuchten Werkzeugen der Sportpsychologie. Eine Meta-Analyse von Rupprecht, Tran und Gröpel (2021) fasste Studien aus 15 Sportarten mit rund 800 Athletinnen und Athleten zusammen. Ergebnis: Wer eine feste Routine vor der Ausführung nutzte, schnitt besser ab, und zwar im Labor wie im Wettkampf, mit und ohne Druck, unabhängig von Alter, Geschlecht und Leistungsniveau.</p>\n<p>Besonders gut wirkten Routinen bei Aufgaben, bei denen man einige Sekunden Vorbereitungszeit hat und die Ausführung selbst startet, wie beim Aufschlag oder Putt. Darts passt genau in dieses Muster: Du bestimmst, wann der Dart fliegt.</p>\n<p>Was die Forschung nicht sagt: welche Routine die beste ist. Die Wirkung hing nicht von einer bestimmten Art ab. Das deckt sich mit der Beobachtung, dass Profis sehr unterschiedliche Abläufe haben. Für dich heißt das: Kopiere keine fremde Routine, sondern baue eine, die sich natürlich anfühlt und die du hundertmal gleich wiederholen kannst.</p>\n<p>Wie lange sollte sie dauern? Auch dazu gibt es keine feste Zahl. In der Praxis bewähren sich Routinen, die vor dem ersten Dart einer Aufnahme einige Sekunden dauern und vor den Folgedarts deutlich kürzer sind. Wichtiger als die Länge ist die Gleichmäßigkeit, und die kannst du messen, wie die nächste Vertiefung zeigt.</p>\n<p>Ehrlich bleibt auch: Für Darts selbst gibt es kaum eigene Studien zu Routinen. Die Übertragung aus anderen Präzisionssportarten ist aber naheliegend, und schaden kann eine kurze, feste Routine nicht.</p>"
    },
    {
     "titel": "Gleiche Dauer als Messgröße",
     "html": "<p>Wie erkennst du, ob deine Routine wirklich gleich ist? Am einfachsten über die Zeit. Filme dich mit dem Handy von der Seite und miss bei einigen Aufnahmen die Zeit vom Setzen des Fußes bis zum Loslassen des ersten Darts. Schwankt sie stark, läuft deine Routine nicht stabil.</p>\n<p>Typische Muster, die du im Video erkennen kannst:</p>\n<ul><li><b>Schrumpfen unter Druck:</b> Beim Doppel oder im Leg-Ende wird die Routine kürzer, Schritte fallen weg.</li>\n<li><b>Dehnen unter Druck:</b> Der Dart wird länger im Ziel gehalten, oft mit mehrfachem Ansetzen.</li>\n<li><b>Ungleiche Kurzform:</b> Dart zwei und drei kommen mal sofort, mal nach langer Pause.</li></ul>\n<p>Für den heutigen Drill legst du deine persönliche Sollzeit fest, zum Beispiel sechs Sekunden für die volle Routine. Eine Toleranz von etwa einer Sekunde nach oben und unten ist ein vernünftiger Kurs-Richtwert, keine wissenschaftliche Grenze.</p>\n<p>Das Video hat noch einen zweiten Nutzen: Du siehst deine Routine von außen. Viele Spieler sind überrascht, wie oft sie zwischen den Darts an der Kleidung zupfen, die Flights richten oder den Fuß neu setzen. Nichts davon ist verboten. Es sollte aber Teil der Routine sein und nicht mal da, mal weg.</p>\n<p>Ein Hinweis zum mehrfachen Ansetzen: Gelegentliches Abbrechen und neu Beginnen ist normal und sogar sinnvoll, wenn etwas nicht stimmt. Wird es zur Gewohnheit oder fällt dir das Loslassen zunehmend schwer, lies die Vertiefung zur Reset-Routine in dieser Stufe und nimm das Thema ernst.</p>"
    },
    {
     "titel": "Fokus nach außen: was die Studien zeigen – und was nicht",
     "html": "<p>In einer Darts-Studie von Lohse, Sherwood und Healy (2010) warfen Teilnehmende genauer und mit kürzerer Vorbereitungszeit, wenn sie auf die Flugbahn und das Ziel achteten statt auf ihre Armbewegung. Auch die Muskelaktivität war ökonomischer.</p>\n<p>Das klingt eindeutig, ist es aber nicht ganz. Eine Untersuchung mit Darts-Anfängern (Querfurth und andere, 2016) fand keinen Genauigkeitsvorteil durch einen äußeren Fokus. Eine kritische Neubewertung vieler Studien (McKay und andere, 2024) kam nach Korrektur für Veröffentlichungsverzerrungen auf praktisch keinen durchschnittlichen Effekt, aber auf große Unterschiede zwischen den Studien.</p>\n<p>Was bleibt für die Praxis? Eine Arbeitsteilung, die auch viele Trainer empfehlen: <b>Technik übst du in eigenen Blöcken bewusst</b>, gern mit innerem Fokus. <b>Im Zielwurf, im Spiel und unter Druck bleibt der Kopf beim Ziel.</b> Ein kurzes Schlüsselwort wie „Punkt“ oder „durch“ hilft, die Aufmerksamkeit dort zu halten.</p>\n<p>Wichtig ist, dass das Schlüsselwort positiv formuliert ist. „Nicht tief“ lenkt die Aufmerksamkeit auf genau das, was du vermeiden willst. „Punkt“ oder „durch“ sagt dir, was zu tun ist. Eine Meta-Analyse zum Selbstgespräch im Sport (Hatzigeorgiadis und andere, 2011) fand gerade bei feinmotorischen Aufgaben Vorteile für kurze, anweisende Formulierungen.</p>\n<p>Im heutigen Cue-Vergleich probierst du beides aus und entscheidest anhand deiner eigenen Zahlen. Das ist der ehrlichste Weg, solange die Forschung keine klare Antwort hat.</p>"
    },
    {
     "titel": "Die Dritte-Dart-Falle und die freie Hand",
     "html": "<p>Viele Spieler kennen das: Dart eins und zwei sitzen ordentlich, der dritte fällt aus der Reihe. Eine häufige Ursache aus dem Trainerwissen: Mit dem letzten Dart ist die freie Hand leer, und damit verändert sich unbemerkt die Körperhaltung. Andere werden beim dritten Dart ungeduldig, weil sie gedanklich schon beim Pfeileziehen sind.</p>\n<p>Zwei einfache Gegenmittel:</p>\n<ul><li><b>Freie Hand immer gleich halten:</b> Leg sie zum Beispiel locker an die Hüfte oder halte sie in derselben Position, egal ob sie noch Darts trägt oder nicht. Manche Spieler behalten im Training einen vierten Dart in der Hand.</li>\n<li><b>Kurzform bewusst durchziehen:</b> Gerade vor dem dritten Dart sprichst du dein Schlüsselwort innerlich mit.</li></ul>\n<p>Prüfe dich heute im Drill „Dritter Dart wie der erste“. Wenn der dritte Dart deutlich schlechter abschneidet als deine allgemeine Segment-Quote, hast du ein klares Arbeitsfeld gefunden, das sich ohne Technikumbau lösen lässt.</p>\n<p>Achte auch auf das Pfeileziehen selbst. Wer die Darts hektisch aus dem Board reißt, kommt mit erhöhtem Tempo zurück an die Linie. Ein ruhiger, immer gleicher Weg zum Board und zurück ist der unsichtbare Teil deiner Routine und verbindet die Aufnahmen zu einem gleichmäßigen Rhythmus.</p>\n<p>Für Linkshänder gilt alles genauso, nur mit der rechten Hand als freier Hand.</p>"
    },
    {
     "titel": "Routine im Training: warum sie nicht nur fürs Match ist",
     "html": "<p>Ein verbreiteter Fehler: Die Routine wird nur im Match genutzt, im Training wirft man „mal eben so“. Dann ist sie im Ernstfall ein Fremdkörper, der zusätzliche Aufmerksamkeit kostet, statt Ruhe zu geben.</p>\n<p>Ratgeber wie Darts Corner betonen deshalb, die Routine auch im Training durchzuziehen. Das passt zu einem Grundsatz des motorischen Lernens: Was du unter denselben Bedingungen übst, unter denen du es später brauchst, überträgt sich besser.</p>\n<p>Ein praktischer Kompromiss für lange Trainingseinheiten: In Aufwärmblöcken darfst du locker werfen. Sobald ein Drill gezählt wird, läuft die Routine. Und in jeder Challenge sowieso. So wird sie mit jeder Einheit selbstverständlicher, bis du irgendwann nicht mehr an sie denken musst. Genau dann ist sie matchfest.</p>\n<p>Eine kleine Selbstkontrolle für die nächsten Tage: Setze dir nach jedem gezählten Drill eine Note von 1 bis 10, wie konsequent du die Routine durchgezogen hast. Liegt die Note dauerhaft unter 7, ist die Routine entweder zu lang oder noch nicht deine eigene. Passe sie an, statt dich zu zwingen.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Die Routine wird unter Druck immer kürzer",
     "ursache": "Der Wunsch, den unangenehmen Moment schnell hinter sich zu bringen.",
     "korrektur": "Kürze die Pausen zwischen den Schritten, nie die Schritte selbst; kontrolliere die Dauer per Video."
    },
    {
     "bild": "Du setzt beim Doppel drei-, viermal neu an",
     "ursache": "Zu lange im Ziel verharrt, Zweifel wachsen, der Dart „klebt“.",
     "korrektur": "Eine feste Zahl von Ansätzen erlauben (einer, höchstens zwei), dann ausatmen und werfen oder komplett neu beginnen."
    },
    {
     "bild": "Der dritte Dart fällt regelmäßig ab",
     "ursache": "Freie Hand verändert die Haltung, oder du bist gedanklich schon beim Pfeileziehen.",
     "korrektur": "Freie Hand immer gleich halten und vor dem dritten Dart das Schlüsselwort bewusst innerlich sprechen."
    },
    {
     "bild": "Im Wurf denkst du an Ellenbogen und Finger",
     "ursache": "Technikgedanken aus dem Training wandern in den Wettkampfwurf.",
     "korrektur": "Technik in eigenen Blöcken üben; im gezählten Wurf nur ein Ziel-Cue wie „Punkt“."
    }
   ],
   "merke": [
    "Immer gleich ist wichtiger als perfekt.",
    "Ziel ist ein Punkt, nicht ein Feld.",
    "Technik im Training, Fokus aufs Ziel im Wurf."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann 8 lockere Aufnahmen auf die 20; beobachte dabei, welche Schritte deine bisherige Routine ohnehin schon hat.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t65-d1",
    "titel": "Routine aufschreiben und einschleifen",
    "wie": "<p>Schreib deine Routine in drei bis fünf Schritten auf einen Zettel und leg ihn ans Board. Wirf 20 Aufnahmen auf die T20: vor jeder Aufnahme die volle Routine, vor Dart zwei und drei die Kurzform. Lies die Schritte in den ersten Aufnahmen halblaut mit.</p>\n<p>Zähle die Aufnahmen mit 60 oder mehr Punkten.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Aufnahmen mit 60+ (von 20)"
    },
    "ziel": {
     "leicht": 7,
     "normal": 9,
     "schwer": 11
    },
    "tipp": "Wenn du die Routine nach ein paar Aufnahmen „vergisst“, ist sie zu lang – streiche einen Schritt, bis sie dir natürlich vorkommt.",
    "varianten": {
     "leichter": "Zähle Aufnahmen mit 41 oder mehr; Ziel dann 14 / 16 / 18.",
     "schwerer": "Zähle Aufnahmen mit 81 oder mehr; Ziel dann 3 / 4 / 6."
    }
   },
   {
    "id": "t65-d2",
    "titel": "Routine-Stoppuhr",
    "wie": "<p>Stell das Handy seitlich auf und filme 15 Aufnahmen auf die T20. Lege vorher deine Sollzeit für die volle Routine fest (zum Beispiel 6 Sekunden). Miss danach im Video für jede Aufnahme die Zeit vom Setzen des Fußes bis zum Loslassen des ersten Darts.</p>\n<p>Zähle die Aufnahmen, die höchstens eine Sekunde von deiner Sollzeit abweichen.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Aufnahmen im Zeitfenster ±1 s (von 15)"
    },
    "ziel": {
     "leicht": 9,
     "normal": 11,
     "schwer": 13
    },
    "tipp": "Wenn die Zeiten nach einem Fehlwurf nach oben springen, hängst du gedanklich noch am letzten Dart – setz dort bewusst den Reset ein.",
    "varianten": {
     "leichter": "Toleranz ±2 Sekunden.",
     "schwerer": "Miss zusätzlich Dart zwei und drei: Auch die Kurzform muss im Fenster ±0,5 Sekunden liegen."
    }
   },
   {
    "id": "t65-d3",
    "titel": "Routine unter Zeitdruck",
    "wie": "<p>15 Aufnahmen auf dein Lieblingsdoppel. Eine Stoppuhr läuft: Jede Aufnahme muss innerhalb von 30 Sekunden geworfen sein, die Routine bleibt vollständig. Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Doppel-Treffer (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn du unter Zeitdruck Schritte überspringst, kürze die Pausen zwischen den Schritten – nicht die Schritte selbst.",
    "varianten": {
     "leichter": "45 Sekunden pro Aufnahme.",
     "schwerer": "20 Sekunden pro Aufnahme und wechselndes Doppel (D20, D16, D10)."
    }
   },
   {
    "id": "t65-d4",
    "titel": "Cue-Vergleich: innen gegen außen",
    "wie": "<p>60 Darts auf die T20 in vier Blöcken zu 15 Darts. Block 1 und 3 mit innerem Cue (zum Beispiel „lockerer Arm“), Block 2 und 4 mit äußerem Cue (zum Beispiel „Dart fliegt in den Punkt“). Notiere je Block die Darts im 20er-Segment.</p>\n<p>Trage die Summe aller vier Blöcke ein und vergleiche die Blöcke im Notizfeld.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Darts im 20er-Segment (von 60)"
    },
    "ziel": {
     "leicht": 36,
     "normal": 41,
     "schwer": 46
    },
    "tipp": "Wenn die Blöcke sehr unterschiedlich ausfallen, hast du einen Hinweis auf deinen besseren Cue – nimm ihn in deine Routine auf.",
    "varianten": {
     "leichter": "Zwei Blöcke à 15 Darts.",
     "schwerer": "Zähle nur Triple-Treffer; Ziel dann 7 / 9 / 12."
    }
   },
   {
    "id": "t65-d5",
    "titel": "Dritter Dart wie der erste",
    "wie": "<p>20 Aufnahmen auf die T20 mit voller Routine. Gezählt wird nur der <b>dritte</b> Dart: Steckt er im 20er-Segment? Halte die freie Hand bei allen drei Darts in derselben Position.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Dritte Darts im 20er-Segment (von 20)"
    },
    "ziel": {
     "leicht": 12,
     "normal": 14,
     "schwer": 16
    },
    "tipp": "Wenn der dritte Dart häufiger tief landet, wirst du am Ende der Aufnahme ungeduldig – sprich vor dem dritten Dart dein Schlüsselwort.",
    "varianten": {
     "leichter": "Zähle alle drei Darts und vergleiche den Anteil des dritten mit dem Schnitt.",
     "schwerer": "Zähle nur dritte Darts, die im Triple oder im kleinen Single-Feld oberhalb des Triples stecken."
    }
   },
   {
    "id": "t65-d6",
    "titel": "Routine-Leg 501",
    "wie": "<p>Spiele zwei Legs 501 mit Double-Out und voller Routine bei jedem Dart, auch beim Pfeileziehen-Rhythmus: gleiches Tempo, gleicher Weg zurück zur Linie. Trage die Darts des besseren Legs ein.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 501"
    },
    "ziel": {
     "leicht": 30,
     "normal": 27,
     "schwer": 23
    },
    "tipp": "Wenn die Routine im Leg-Ende verschwindet, sag vor jedem Doppel-Dart innerlich deinen ersten Routineschritt.",
    "varianten": {
     "leichter": "Spiele 301.",
     "schwerer": "Spiele drei Legs und trage den Durchschnitt (aufgerundet) ein."
    }
   },
   {
    "id": "t65-d7",
    "titel": "Bull mit Routine",
    "wie": "<p>30 Darts auf das Bull, jeder mit der Kurzform der Routine und bewusster Ausatmung. Zähle Single-Bull und Bullseye.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Treffer im Bull, 25 oder 50 (von 30)"
    },
    "ziel": {
     "leicht": 9,
     "normal": 12,
     "schwer": 15
    },
    "tipp": "Wenn die Darts im Bull links-rechts streuen, prüfe deinen Stand – ein Bull verzeiht seitliche Fehler weniger als die 20.",
    "varianten": {
     "leichter": "Ziel senken auf 7 / 10 / 12 und nach jeder Aufnahme kurz die Lage notieren.",
     "schwerer": "Nur Bullseye (50) zählt; Ziel dann 2 / 3 / 5."
    }
   }
  ],
  "challenge": {
   "id": "t65-c",
   "titel": "Gleich bleiben über 15 Aufnahmen",
   "wie": "<p>15 Aufnahmen auf die T20 mit voller Routine. Zähle die Aufnahmen mit 60 oder mehr Punkten. Achte besonders darauf, dass Aufnahme 13, 14 und 15 genauso sauber ablaufen wie die erste.</p>",
   "eingabe": {
    "typ": "treffer",
    "von": 15,
    "label": "Aufnahmen mit 60+ (von 15)"
   },
   "medaillen": {
    "bronze": 5,
    "silber": 7,
    "gold": 9
   },
   "minuten": 10
  },
  "reflexion": "Welcher Schritt deiner Routine gibt dir am meisten Ruhe – und welcher fühlt sich noch fremd an?",
  "hausaufgabe": "Spiele deine Routine dreimal am Tag ohne Board im Kopf durch: Fuß, Atem, Punkt, Blick, Wurf. Dauer stoppen und mit deiner Sollzeit vergleichen."
 },
 {
  "tag": 66,
  "stufe": 4,
  "titel": "Matchrhythmus: Tempo halten, im Fluss entscheiden",
  "fokus": "rhythmus",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Gestern hast du deine Wurfroutine matchfest gemacht: gleiche Schritte, gleiche Dauer, vor jedem Dart. Heute weitest du den Blick aus. Eine Aufnahme besteht nicht nur aus drei Würfen, sondern aus einem ganzen Kreislauf: werfen, zum Board gehen, Darts ziehen, zurückgehen, an der Linie ankommen, Routine, wieder werfen. Dieser Kreislauf ist dein <b>Matchrhythmus</b>. Läuft er gleichmäßig, wirfst du wie im Training. Gerät er durcheinander, fühlt sich plötzlich jede Aufnahme fremd an.</p>\n<p>Die häufigste Störung im Match ist das <b>Rechnen an der Linie</b>. Wer erst an der Oche überlegt, welcher Rest bleibt und welcher Weg passt, unterbricht seine Routine. Matchspieler erledigen das auf dem Rückweg. Wenn sie an der Linie ankommen, ist die Entscheidung gefallen, und es bleibt nur noch der Wurf. Das trainierst du heute mit einem Leg im Matchtempo.</p>\n<p>Die zweite Störung ist ein verändertes Tempo. Manche Spieler werden im Match schneller, um den Moment hinter sich zu bringen, andere langsamer, weil sie „diesmal sicher“ treffen wollen. Für beides gibt es Gegenmittel:</p>\n<ul><li><b>Den eigenen Takt kennen:</b> Wie schnell wirfst du, wenn alles locker läuft? Diesen Takt kannst du mit Musik oder einem Zählrhythmus im Kopf festhalten.</li>\n<li><b>Nicht am Ziel hängen:</b> Wenn der Blick eingerastet ist, fliegt der Dart. Langes Zielen macht den Wurf selten genauer, aber oft verkrampfter.</li>\n<li><b>Zurückfinden:</b> Wer merkt, dass er schneller geworden ist, setzt kurz ab, atmet einmal aus und startet die Routine neu.</li></ul>\n<p>Wichtig ist eine Unterscheidung: <b>Matchtempo heißt nicht schneller werfen.</b> Es heißt, dass die Zeit zwischen den Aufnahmen für das Denken genutzt wird, damit an der Linie nur noch geworfen wird. Dein Wurf selbst bleibt so schnell oder langsam, wie er für dich natürlich ist.</p>\n<p>Heute spielst du dafür ein Leg mit Zeitvorgabe, übst Scoring im Takt mit und ohne Musik, wirfst Doppel ohne Zögern und vergleichst dein eigenes Tempo mit einem absichtlich hektischen. Achte dabei auf dich selbst: Wann wirst du schneller? Wann bleibst du hängen? Morgen setzt du deinen Rhythmus zum ersten Mal unter echten Druck, und dann ist es Gold wert, wenn du weißt, wie sich dein normaler Takt anfühlt.</p>",
   "vertiefung": [
    {
     "titel": "Was die Forschung über Tempo und Genauigkeit weiß",
     "html": "<p>Zum Thema Wurftempo gibt es einige kleine, aber interessante Studien, auch direkt aus dem Darts.</p>\n<ul><li><b>Genauigkeit gegen Tempo:</b> In einer Untersuchung mit zwölf Sportstudierenden (van den Tillaar und Aune, 2019) wurden die Darts langsamer, je stärker Genauigkeit betont wurde. Verbessert hat sich dabei vor allem die Konstanz, also die Streuung, weniger der mittlere Abstand zum Ziel. Ein bewusst vorsichtiger, „geschobener“ Wurf ist also keine Garantie für mehr Treffer.</li>\n<li><b>Timing ist nicht der Engpass:</b> Eine Studie mit dem Titel „Timing is not the limiting factor“ (Smeets, Frens und Brenner, 2002) fand, dass Werfer ihre Bewegung eher so gestalten, dass Fehler in der Geschwindigkeit wenig schaden. Gleichmäßiges Tempo ist demnach wichtiger als der perfekte Loslass-Moment.</li>\n<li><b>Fokus und Vorbereitungszeit:</b> In einer Darts-Studie (Lohse, Sherwood und Healy, 2010) verkürzte ein Fokus auf das Ziel statt auf den Körper die Vorbereitungszeit zwischen den Würfen und verbesserte die Genauigkeit. Neuere Auswertungen bezweifeln allerdings, dass dieser Effekt so allgemein gilt; er hängt vermutlich von Bedingungen ab, die man noch nicht genau kennt.</li></ul>\n<p>Was heißt das für dich? Keine dieser Studien sagt dir, wie schnell du werfen sollst. Sie sprechen aber gemeinsam gegen zwei typische Matchfehler: das zögerliche Zielen ohne Ende und das hektische Durchwerfen. Dein Ziel ist ein gleichmäßiges, eigenes Tempo, das unter Druck so bleibt, wie es im Training ist.</p>"
    },
    {
     "titel": "Der Aufnahme-Kreislauf: Rechnen auf dem Rückweg",
     "html": "<p>Zerlege eine Aufnahme im Match einmal in ihre Schritte, und du siehst, wie viel Zeit es außerhalb des Wurfs gibt:</p>\n<ol><li>Drei Darts werfen, Routine vor jedem Dart.</li><li>Zum Board gehen und dabei die Punkte zusammenzählen.</li><li>Darts ziehen, ruhig und immer gleich, mit leichter Drehung.</li><li>Zurückgehen und dabei den neuen Rest und den Weg festlegen.</li><li>An der Linie ankommen: Fuß in die Marke, Routine.</li></ol>\n<p>Die Schritte 2 und 4 sind deine Denkzeit. Wer sie nutzt, kommt mit einer fertigen Entscheidung an die Linie. Ein Beispiel: Du stehst auf 245 und wirfst 60, 20, 5. Auf dem Weg zum Board zählst du 85, beim Ziehen weißt du: Rest 160 = T20 T20 D20. Auf dem Rückweg sagst du dir den Weg einmal vor. An der Linie ist nichts mehr zu klären.</p>\n<p>Ein Tipp aus der Praxis: Rechne in zwei Schritten. Erst die Summe der Aufnahme, dann die Subtraktion. Wer beides auf einmal versucht, verrechnet sich unter Druck schneller. Und wenn du dir einmal unsicher bist, rechnest du lieber an der Linie nach, als mit einem falschen Weg zu werfen. Das kostet einen Moment, aber keinen Bust.</p>\n<p>Im Training schleichen sich oft Gewohnheiten ein, die im Match fehlen: das Board anstarren und rechnen, den Zettel lesen, kurz aufs Handy schauen. Heute trainierst du bewusst den Matchablauf, damit er selbstverständlich wird.</p>"
    },
    {
     "titel": "Musik und Takt im Kopf",
     "html": "<p>Aus den ersten Stufen kennst du die Idee, mit Musik zu trainieren. Ein Coaching-Artikel empfiehlt, Musik zu wählen, deren Tempo zum eigenen Wurftempo passt, und den Takt im Match im Kopf abzuspielen, um Rhythmus und Ruhe zu halten. Langsame Werfer nehmen ruhige Titel, zügige Werfer schnellere.</p>\n<p>In Stufe 4 geht es um den zweiten Teil dieser Idee: die <b>Übertragung</b>. Im Match läuft keine Musik, und auch die Stoppuhr ist nicht dabei. Was du mitnimmst, ist das Gefühl für deinen Takt. Deshalb wirfst du heute zuerst mit Musik und dann ohne, mit dem Takt nur noch im Kopf. Gelingt der zweite Block genauso gleichmäßig wie der erste, hast du ein Werkzeug, das überall funktioniert.</p>\n<p>Wer keine Musik mag, nimmt einen inneren Zählrhythmus, zum Beispiel „und eins – und zwei – Wurf“. Wichtig ist nicht, welchen Takt du wählst, sondern dass du ihn immer gleich verwendest.</p>\n<p>Ein ehrlicher Hinweis: Für die Wirkung von Musik auf die Wurfgenauigkeit im Darts gibt es keine Studien, die wir dir nennen könnten. Es ist Trainerwissen. Es kostet nichts, es auszuprobieren, und viele Spieler finden damit leichter in einen gleichmäßigen Ablauf. Probier es heute ehrlich aus und entscheide danach, ob es zu dir passt.</p>"
    },
    {
     "titel": "Matchtempo ist kein Schnellwerfen",
     "html": "<p>Die heutige Hauptübung gibt dir ein Zeitlimit pro Aufnahme. Das ist ein Kurs-Vorschlag für Entscheidungstraining, keine Aufforderung, schneller zu werfen. Der Profi Stephen Bunting rät in einem Bericht über seine Regeln fürs Finishen unter Druck, ruhig zu atmen und sein <b>eigenes Tempo</b> zu halten. Genau darum geht es: Das Limit zwingt dich, Rechnen und Entscheiden vor die Linie zu verlegen, damit an der Linie dein normaler Rhythmus Platz hat.</p>\n<p>Das Zeitlimit von 20 Sekunden gilt ab dem Moment, in dem du nach dem Pfeileziehen wieder an der Linie stehst. Für drei Darts mit Routine reicht das locker, wenn der Weg schon feststeht. Knapp wird es nur, wenn du an der Linie noch rechnest oder zögerst. Dann zeigt dir die Uhr genau die Stelle, an der dein Kreislauf hakt.</p>\n<p>Zwei Dinge solltest du vermeiden. Erstens: die Routine kürzen, um Zeit zu sparen. Wenn die Zeit nicht reicht, liegt das Problem vor der Linie, nicht in der Routine. Zweitens: sich vom Tempo eines Gegners anstecken lassen. Im echten Match spielen manche Gegner sehr zügig, andere sehr langsam. Dein Rhythmus gehört dir. Wenn du merkst, dass du dich angepasst hast, setz kurz ab und finde in deinen Takt zurück, so wie du es heute in der Übung „Zurück in den eigenen Takt“ trainierst.</p>"
    },
    {
     "titel": "Selbstcheck: deine Tempo-Signatur",
     "html": "<p>Jeder Spieler hat eine typische Art, aus dem Rhythmus zu fallen. Die einen werden nach einem guten Wurf übermütig schnell, die anderen bleiben nach einem Fehlwurf lange über dem nächsten Dart hängen. Diese Muster zu kennen, ist der erste Schritt, sie zu steuern.</p>\n<p>Beobachte dich heute bei allen Übungen und beantworte am Ende drei Fragen:</p>\n<ul><li>Wann wurde ich schneller? (Nach Treffern, nach Fehlern, gegen Ende einer Übung?)</li><li>Wann bin ich hängen geblieben? (Bei Doppeln, beim dritten Dart, bei ungewohnten Zielen?)</li><li>Was hat mich zurück in den Takt gebracht? (Ausatmen, Absetzen, der Takt im Kopf?)</li></ul>\n<p>Schreib die Antworten in einem Satz auf, zum Beispiel: „Nach einem Fehlwurf werde ich schneller; Absetzen und Ausatmen bringen mich zurück.“ Dieser Satz ist deine <b>Tempo-Signatur</b>.</p>\n<p>Sie ist zugleich eine gute Vorbereitung auf morgen. Dann geht es um Muss-Treffer mit Folgen, und du wirst beobachten, wie dein ganzer Körper auf Druck reagiert. Das Tempo ist dabei meist das erste Signal, weil man es von außen sehen und selbst gut messen kann. Wer seine Tempo-Signatur kennt, erkennt Druck früher und kann gegensteuern, bevor der Wurf darunter leidet.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du kommst an die Linie und musst erst noch rechnen",
     "ursache": "Die Denkzeit auf dem Rückweg wird nicht genutzt.",
     "korrektur": "Summe beim Gang zum Board, neuer Rest und Weg beim Ziehen und auf dem Rückweg. An der Linie wird nur noch geworfen."
    },
    {
     "bild": "Unter Zeitdruck kürzt du die Routine",
     "ursache": "Die Zeit wird an der falschen Stelle gespart.",
     "korrektur": "Routine bleibt vollständig. Wenn die Zeit knapp ist, verlege das Rechnen konsequent vor die Linie."
    },
    {
     "bild": "Beim Doppel bleibst du lange über dem Ziel hängen",
     "ursache": "Der Wunsch, „diesmal sicher“ zu treffen, verlängert das Zielen und spannt den Arm an.",
     "korrektur": "Blick einrasten, dann werfen. Wenn du merkst, dass du hängst, setz ab und starte die Routine neu."
    },
    {
     "bild": "Nach zwei guten Aufnahmen wirst du immer schneller",
     "ursache": "Übermut: Der Rhythmus wird vom Ergebnis getrieben, nicht von der Routine.",
     "korrektur": "Nach jeder Aufnahme den Takt im Kopf neu starten, egal wie sie war."
    }
   ],
   "merke": [
    "Rechnen auf dem Rückweg, werfen an der Linie.",
    "Matchtempo heißt nicht schneller werfen, sondern früher entscheiden.",
    "Kenne deinen eigenen Takt – und finde nach jeder Störung in ihn zurück."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann 8 Aufnahmen locker auf die T20 in deinem natürlichen Tempo; achte darauf, wie lange eine Aufnahme vom Ankommen an der Linie bis zum dritten Dart dauert.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t66-d1",
    "titel": "Matchtempo-Leg 501",
    "wie": "<p>Spiele zwei Legs 501 mit Double-Out. Regel: Ab dem Moment, in dem du nach dem Pfeileziehen wieder an der Linie stehst, hast du 20 Sekunden für die ganze Aufnahme (Handy-Stoppuhr oder langsam mitzählen). Rest und Weg legst du auf dem Rückweg fest. Die Routine bleibt vollständig.</p>\n<p>Überschreitest du die 20 Sekunden, notierst du einen Strich. Trage die Darts des besseren Legs ein und schau auf deine Striche: Sie zeigen, wo du an der Linie noch rechnest.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 501"
    },
    "ziel": {
     "leicht": 30,
     "normal": 27,
     "schwer": 23
    },
    "tipp": "Wenn die Striche sich im Finish-Bereich häufen, rechne unter 170 schon beim Gang zum Board den Weg für beide möglichen Fälle: Treffer und Single.",
    "varianten": {
     "leichter": "Spiele 301 statt 501 und erlaube dir 25 Sekunden pro Aufnahme.",
     "schwerer": "15 Sekunden pro Aufnahme, und jeder Strich kostet dich drei Darts zusätzlich auf deinem Zettel."
    }
   },
   {
    "id": "t66-d2",
    "titel": "Kopf-Takt: erst mit Musik, dann ohne",
    "wie": "<p>Wähle einen Titel, dessen Tempo zu deinem Wurf passt. Wirf 10 Aufnahmen auf die T20 mit Musik und lass dich vom Takt tragen. Dann schaltest du die Musik aus und wirfst 10 weitere Aufnahmen, den Takt nur noch im Kopf.</p>\n<p>Trage die Gesamtpunkte der 10 Aufnahmen <b>ohne Musik</b> ein. Notiere zum Vergleich auch die Punkte mit Musik.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 1800,
     "label": "Punkte aus 10 Aufnahmen ohne Musik"
    },
    "ziel": {
     "leicht": 540,
     "normal": 620,
     "schwer": 700
    },
    "tipp": "Wenn der zweite Block deutlich unruhiger läuft, zähl den Takt halblaut mit, bis er auch innerlich trägt.",
    "varianten": {
     "leichter": "Nimm statt Musik einen einfachen Zählrhythmus und wirf auf die große 20.",
     "schwerer": "Wechsle im zweiten Block nach jeder Aufnahme zwischen T20 und T19, der Takt bleibt gleich."
    }
   },
   {
    "id": "t66-d3",
    "titel": "Drei-Sekunden-Regel auf der D16",
    "wie": "<p>45 Darts auf die D16. Regel: Sobald dein Blick auf dem Zielpunkt eingerastet ist, verlässt der Dart innerhalb von etwa drei Sekunden die Hand (innerlich „einundzwanzig, zweiundzwanzig“). Merkst du, dass du hängen bleibst, setzt du ab und beginnst die Routine neu. Dieser Dart zählt nicht als geworfen.</p>\n<p>Zähle die Treffer und notiere, wie oft du absetzen musstest.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "D16-Treffer (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn du sehr oft absetzen musst, ist dein Zielpunkt zu unklar – wähle einen festen Punkt in der Mitte des Doppelfeldes, bevor du den Dart hebst.",
    "varianten": {
     "leichter": "Vier Sekunden Zeit und abwechselnd D16 und D8.",
     "schwerer": "Zwei Sekunden, und jedes Absetzen zählt als Fehlwurf."
    }
   },
   {
    "id": "t66-d4",
    "titel": "Zurück in den eigenen Takt",
    "wie": "<p>Drei Blöcke mit je 5 Aufnahmen auf die T20. Block A in deinem eigenen Tempo. Block B absichtlich hektisch, wie im Match, wenn du den Moment schnell hinter dich bringen willst. Block C wieder im eigenen Tempo: Setz vorher kurz ab, atme einmal lang aus und starte deinen Takt neu.</p>\n<p>Zähle die Darts im 20er-Segment in Block A und C zusammen (30 Darts). Notiere Block B getrennt.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Darts im 20er-Segment, Block A und C (von 30)"
    },
    "ziel": {
     "leicht": 18,
     "normal": 21,
     "schwer": 24
    },
    "tipp": "Wenn Block C schlechter ist als Block A, hat die Hektik nachgewirkt – nimm dir vor Block C mehr Zeit für das Ausatmen und den ersten Dart.",
    "varianten": {
     "leichter": "Nur zwei Blöcke: hektisch, dann eigenes Tempo, und gezählt wird der zweite Block.",
     "schwerer": "Wiederhole den Wechsel hektisch–eigenes Tempo dreimal und zähle alle Blöcke im eigenen Tempo."
    }
   },
   {
    "id": "t66-d5",
    "titel": "Priestley-Trebles im Fluss",
    "wie": "<p>Eine Triple-Übung, die eine Trainingsplattform Dennis Priestley zuschreibt. Die genaue Originalwertung ist nicht öffentlich, deshalb spielst du die Kurs-Fassung: je 3 Darts auf die Triples von 10 bis 20 der Reihe nach (33 Darts), dann ein zweiter Durchgang (66 Darts insgesamt).</p>\n<p>Halte bei jedem Zielwechsel denselben Takt. Zähle die Triple-Treffer.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 66,
     "label": "Triple-Treffer (von 66 Darts)"
    },
    "ziel": {
     "leicht": 7,
     "normal": 9,
     "schwer": 12
    },
    "tipp": "Wenn die kleinen Triples deutlich schlechter laufen als T19 und T20, nimmst du dir beim Zielwechsel keinen neuen Blick – erst schauen, dann den Dart heben.",
    "varianten": {
     "leichter": "Nur ein Durchgang, dafür je 6 Darts pro Triple.",
     "schwerer": "Ein Triple-Treffer erlaubt den nächsten Dart schon auf das nächste Triple; zähle, wie viele Darts du für zwei komplette Durchgänge brauchst."
    }
   },
   {
    "id": "t66-d6",
    "titel": "Takt-Doppel D20 und D10",
    "wie": "<p>30 Darts, abwechselnd auf D20 und D10 (Dart für Dart wechseln). Wirf die Doppel im selben Takt wie deine Scoring-Darts, ohne extra lange zu zielen. Die D10 ist der Halbierungsrest der D20.</p>\n<p>Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn die D10 rechts am Board deutlich schlechter läuft, ist der Blickwechsel zu schnell – der Takt gilt für den Wurf, nicht für das Umschauen.",
    "varianten": {
     "leichter": "Je 15 Darts am Stück, erst D20, dann D10.",
     "schwerer": "Dreierwechsel D20, D10, D5: nach jedem Treffer innen in die Single spielst du sofort das halbierte Doppel."
    }
   },
   {
    "id": "t66-d7",
    "titel": "Freie Hand, gleicher Takt",
    "wie": "<p>15 Aufnahmen auf die T19. Halte die freie Hand bei allen drei Darts in derselben Position. Ein bekannter Trick aus einem Fehlerkatalog für Darts: Behalte einen vierten Dart in der freien Hand, damit sie beim dritten Wurf nicht leer ist und sich die Haltung nicht verändert.</p>\n<p>Zähle die Darts im 19er-Segment.</p>",
    "minuten": 8,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Darts im 19er-Segment (von 45)"
    },
    "ziel": {
     "leicht": 27,
     "normal": 31,
     "schwer": 35
    },
    "tipp": "Wenn vor allem der dritte Dart ausbricht, schau auf deine freie Hand: Sie sinkt oft nach unten, sobald sie leer ist.",
    "varianten": {
     "leichter": "Auf die große 19 statt auf die T19 zielen.",
     "schwerer": "Zähle nur Aufnahmen, in denen alle drei Darts im 19er-Segment stecken."
    }
   }
  ],
  "challenge": {
   "id": "t66-c",
   "titel": "Scoring-Duell 70+",
   "wie": "<p>Du spielst bis 10 gegen einen gedachten Gegner. Jede Aufnahme auf die T20 mit <b>70 oder mehr</b> Punkten bringt dir einen Punkt, jede Aufnahme darunter bringt ihn dem Gegner. Das Spiel endet, sobald einer 10 Punkte hat (höchstens 19 Aufnahmen).</p>\n<p>Die Spielform stammt aus einem englischsprachigen Trainingsratgeber, der empfiehlt, die Schwelle so zu wählen, dass man etwa 60 Prozent der Spiele gewinnt. Aus Stufe 3 kennst du sie mit der Schwelle 60, jetzt steigt sie. Halte in jeder Aufnahme deinen Takt. Trage deine Punkte bei Spielende ein (10 = gewonnen).</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 10,
    "label": "Deine Punkte bei Spielende (10 = gewonnen)"
   },
   "medaillen": {
    "bronze": 4,
    "silber": 6,
    "gold": 9
   },
   "minuten": 10
  },
  "reflexion": "Wie lautet deine Tempo-Signatur – wann wirst du schneller, wann bleibst du hängen, und was bringt dich zurück in den Takt?",
  "hausaufgabe": "Spiele zweimal am Tag im Kopf eine Aufnahme mit allem Drum und Dran durch: werfen, zählen, ziehen, auf dem Rückweg den Weg festlegen, an der Linie nur noch werfen."
 },
 {
  "tag": 67,
  "stufe": 4,
  "titel": "Druck-Training: Muss-Treffer",
  "fokus": "doppel",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Im Training triffst du dein Doppel, im Match plötzlich nicht mehr. Das kennen fast alle Darts-Spieler. Der Grund ist selten die Technik, sondern die <b>Bedeutung</b> des Wurfs. Im Training hat ein verfehlter Dart keine Folgen, im Match kostet er vielleicht das Leg. Dein Körper reagiert darauf: Die Muskeln spannen sich an, der Atem wird flacher, der Wurf kürzer oder hektischer.</p>\n<p>Die gute Nachricht: <b>An Druck kann man sich gewöhnen.</b> Dafür brauchst du im Training Situationen, in denen ein Fehlwurf eine spürbare Folge hat. Das klingt banal, ist aber gut begründet: In einer Studie mit Darts-Anfängern hielten diejenigen, die unter milder Anspannung trainiert hatten, ihre Leistung später auch unter hoher Anspannung. Die Vergleichsgruppe fiel ab.</p>\n<p><b>Bewährte Druckmittel für das Solo-Training:</b></p>\n<ul><li><b>Strafen:</b> Ein verfehlter Muss-Treffer kostet etwas, zum Beispiel zehn Kniebeugen oder den Neustart der Übung.</li>\n<li><b>Leben:</b> Du hast drei Versuche, jeder Fehlwurf kostet einen. Wer alle verliert, ist raus.</li>\n<li><b>Serien:</b> Eine Übung ist erst bestanden, wenn mehrere Treffer in Folge gelingen. Je länger die Serie, desto größer der Druck.</li>\n<li><b>Zuschauer:</b> Jemand schaut zu, oder du filmst dich. Schon das verändert das Gefühl an der Linie.</li></ul>\n<p>Wichtig: Druck-Training <b>ergänzt</b> normales Training, es ersetzt es nicht. Wer nur unter Druck übt, verliert Lockerheit und Spaß. Ein Block von 15 bis 20 Minuten pro Einheit reicht.</p>\n<p>Heute arbeitest du mit allen vier Mitteln: einer Serie mit Strafe, einem Spiel mit Leben, dem Klassiker Bob’s 27 und einem Durchgang vor der Kamera. Die Zielwerte sind bewusst so gesetzt, dass du nicht jede Übung schaffst. Genau das gehört dazu: Druck entsteht nur, wenn Scheitern möglich ist. Bewerte deinen Tag deshalb nicht nur nach Medaillen, sondern danach, ob du deine Routine auch im Scheitern gehalten hast.</p>\n<p>Beobachte dich heute genau. Wirst du bei Muss-Treffern schneller oder langsamer? Hältst du die Luft an? Ziehen sich die Schultern hoch? Was du heute bemerkst, ist das Material für die nächsten Tage, an denen du mit Atmung und Reset gegensteuerst. Deine Routine ist dabei der Anker: Gerade beim Muss-Treffer läuft sie vollständig.</p>",
   "vertiefung": [
    {
     "titel": "Was die Forschung über Druck im Darts zeigt",
     "html": "<p>Darts ist eine der wenigen Sportarten, in denen Druck mit großen Datenmengen untersucht wurde. Eine Arbeitsgruppe der Universität Bielefeld (Ötting und andere, 2020) wertete über 32.000 Checkout-Würfe von 122 PDC-Profis aus. Ergebnis: Im Durchschnitt gab es <b>keinen Leistungsabfall</b> unter Druck, aber auch kein Über-sich-Hinauswachsen. Einzelne Spieler wichen in beide Richtungen ab.</p>\n<p>Das heißt nicht, dass Druck keine Rolle spielt. Es heißt, dass Spieler, die sehr viel und regelmäßig unter Wettkampfbedingungen werfen, im Schnitt nicht einbrechen. Profis haben sich über Jahre an genau diese Situationen gewöhnt.</p>\n<p>Wie man diese Gewöhnung im Training beschleunigt, zeigt eine Studie von Oudejans und Pijpers (2010). Darts-Anfänger trainierten entweder normal oder in leichter Höhe an einer Kletterwand, also mit milder Angst. Im Test unter hoher Angst hielt die Gruppe mit Angst-Training ihre Leistung, die normale Gruppe nicht. Die Studie ist klein, und wir kennen sie aus einer Zusammenfassung, aber ihr Kern passt zu vielen Befunden aus anderen Sportarten.</p>\n<p>Für dich heißt das: Druck ist trainierbar, und zwar mit <b>milden</b> Mitteln. Du brauchst keine Extremsituationen, sondern regelmäßige kleine Konsequenzen, die dir wichtig genug sind, dass der Puls ein wenig steigt.</p>"
    },
    {
     "titel": "Die Druck-Werkzeugkiste richtig dosieren",
     "html": "<p>Nicht jedes Druckmittel passt zu jedem Tag. Eine kleine Übersicht, wann welches Werkzeug sinnvoll ist:</p>\n<ul><li><b>Strafen</b> eignen sich für kurze Übungen mit klarer Erfolgsbedingung. Die Strafe sollte spürbar, aber nicht frustrierend sein. Zehn Kniebeugen sind gut, eine komplette Wiederholung einer 20-Minuten-Übung ist zu viel.</li>\n<li><b>Leben</b> erzeugen einen wachsenden Druck. Beim ersten Fehlwurf ist noch alles entspannt, beim letzten Leben wird jede Aufnahme zum Matchdart. Das bildet den Verlauf eines echten Legs gut ab.</li>\n<li><b>Serien</b> erzeugen Druck aus dem Erfolg heraus: Je näher du dem Ziel kommst, desto mehr steht auf dem Spiel. Genau dieses Gefühl kennst du von einem Matchdart, wenn du 2:2 stehst.</li>\n<li><b>Publikum</b> ist das realistischste Mittel, weil es soziale Bewertung einbringt. Ein Handyvideo reicht oft schon, wenn du dir vornimmst, es jemandem zu zeigen.</li></ul>\n<p>Eine Faustregel aus der Trainingspraxis: Ein Druck-Block sollte so schwer sein, dass du ihn etwa in jedem zweiten Versuch schaffst. Ist er viel leichter, entsteht kein Druck; ist er viel schwerer, entsteht Frust. Die Zielwerte der heutigen Drills sind so gewählt, dass „normal“ etwa diese Grenze trifft.</p>\n<p>Kombiniere die Mittel nicht alle auf einmal. Eine Serie mit Strafe und Publikum und nur einem Leben ist für die meisten Spieler zu viel. Steigere lieber über die Wochen: erst ein Mittel, dann zwei. So bleibt der Druck im Bereich, in dem du lernst, statt nur zu kämpfen.</p>"
    },
    {
     "titel": "Deine Druck-Signatur erkennen",
     "html": "<p>Jeder Spieler reagiert anders auf Druck, aber fast jeder auf eine wiederkehrende Weise. Diese persönliche „Druck-Signatur“ zu kennen, ist der erste Schritt, um gegenzusteuern. Achte heute auf vier Bereiche:</p>\n<ol><li><b>Tempo:</b> Wirfst du bei Muss-Treffern schneller oder langsamer als sonst? Miss es notfalls per Video.</li>\n<li><b>Atmung:</b> Hältst du die Luft an, während du zielst? Viele merken das erst, wenn sie bewusst darauf achten.</li>\n<li><b>Griff und Schultern:</b> Wird der Griff fester, ziehen die Schultern nach oben? Ein fester Griff macht den Release ungleichmäßig.</li>\n<li><b>Blick:</b> Springt der Blick zwischen Doppel und Nachbarfeld hin und her, statt auf einem Punkt zu ruhen?</li></ol>\n<p>Notiere nach dem Training in einem Satz, was dir aufgefallen ist, zum Beispiel: „Bei der dritten Aufnahme der Serie Luft angehalten, Dart tief.“ Solche Notizen sind wertvoller als jede Trefferzahl, weil sie dir zeigen, wo du ansetzen musst.</p>\n<p>Ein häufiges Bild bei Rechtshändern: Unter Druck landen Doppel-Darts gehäuft zu tief. Ursache ist oft ein Wurf, der aus Vorsicht nicht mehr durchgeschwungen wird. Linkshänder erleben dasselbe, die Seitentendenzen sind lediglich gespiegelt.</p>\n<p>Deine Signatur ist kein Makel, sondern eine Information. Profis haben ebenfalls Reaktionen auf Druck, sie kennen sie nur und haben Gegenmittel eingeübt. Diese Gegenmittel lernst du in den nächsten Tagen: Atmung, Reset und ein klarer Zielpunkt auf dem Doppel.</p>"
    },
    {
     "titel": "Bob’s 27: das klassische Druckspiel",
     "html": "<p>Bob’s 27 wurde von Bob Anderson erfunden und gehört zu den bekanntesten Doppel-Trainingsspielen. In diesem Kurs gilt immer diese Fassung:</p>\n<ul><li>Du startest mit <b>27 Punkten</b>.</li>\n<li>Du spielst <b>D1 bis D20 und zum Schluss das Bull</b>, je drei Darts pro Ziel.</li>\n<li>Jeder Treffer bringt den Wert des Doppels: D1 = 2, D7 = 14, D20 = 40, Bull = 50.</li>\n<li>Verfehlst du mit allen drei Darts, wird der Wert des Doppels <b>abgezogen</b>.</li>\n<li>Fällt dein Stand auf <b>0 oder darunter</b>, ist das Spiel sofort vorbei.</li></ul>\n<p>Das Maximum liegt bei 1.437 Punkten. Was macht das Spiel so gut für Drucktraining? Am Anfang ist alles harmlos, D1 kostet nur 2 Punkte. Doch die Doppel werden wertvoller, und wer früh wenig gesammelt hat, steht ab etwa D10 bei jeder Aufnahme vor dem Aus.</p>\n<p>Belegte Niveaustaffeln gibt es kaum. Unser Kurs-Richtwert aus dem Streumodell: Ein Spieler deines Niveaus übersteht oft einen großen Teil der Doppel, scheitert aber häufig in der zweiten Hälfte. Deshalb trägst du heute wie in Stufe 2 und 3 die <b>Runde ein, in der dein Spiel endet</b>, und nicht die Punkte. Wer komplett durchkommt, notiert seine Punkte als persönlichen Bestwert.</p>"
    },
    {
     "titel": "Gesundheit: Strafen mit Maß",
     "html": "<p>Kniebeugen, Hampelmänner oder Liegestütze sind beliebte Strafen, weil sie den Puls heben und damit auch körperlich ein wenig Matchgefühl erzeugen. Trotzdem gilt: Jede Strafe muss für dich körperlich unbedenklich sein. Wenn du Knie- oder Rückenprobleme hast, nimm eine andere Konsequenz, etwa eine Strafaufnahme auf die T20 oder den Neustart der Übung.</p>\n<p>Ein zweiter Punkt betrifft den Wurfarm. Druck-Übungen verleiten dazu, länger zu werfen, als gut ist, weil man die Serie unbedingt noch schaffen will. Halte dich an die angegebenen Abbruchgrenzen. Müde Wiederholungen trainieren eher die Fehler mit als die Treffer.</p>\n<p>Und schließlich die Psyche: Druck-Training darf unangenehm sein, aber es soll dich nicht dauerhaft frustrieren. Wenn du nach einem Block schlechte Laune hast, beende die Einheit mit einem leichten Spiel, das du magst. Der letzte Eindruck einer Einheit prägt, mit welchem Gefühl du zur nächsten kommst.</p>\n<p>Schmerz ist immer ein Stoppsignal. Keine Challenge rechtfertigt Training mit Schmerzen. Bei anhaltenden Beschwerden lass dich ärztlich beraten.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "In der dritten Aufnahme einer Serie verkrampfst du",
     "ursache": "Du hältst beim Zielen die Luft an, die Muskeln spannen sich.",
     "korrektur": "Vor jedem Dart hörbar ausatmen und erst dann den Blick einrasten."
    },
    {
     "bild": "Unter Druck landen die Doppel-Darts tief",
     "ursache": "Der Wurf wird vorsichtig geführt und nicht mehr durchgeschwungen.",
     "korrektur": "Bewusst durchschwingen wie beim Scoring und den Arm nach dem Wurf kurz zum Ziel stehen lassen."
    },
    {
     "bild": "Nach einer Strafe wirfst du sofort weiter, noch außer Atem",
     "ursache": "Der Wunsch, den Fehler schnell wiedergutzumachen.",
     "korrektur": "Nach jeder Strafe zwei lange Ausatmungen, dann volle Routine."
    },
    {
     "bild": "Du gibst die Übung nach wenigen Versuchen frustriert auf",
     "ursache": "Die Druckübung ist für dich gerade zu schwer.",
     "korrektur": "Wechsle auf die leichtere Variante; Druck soll fordern, nicht entmutigen."
    }
   ],
   "merke": [
    "Druck lässt sich trainieren – mit kleinen, spürbaren Konsequenzen.",
    "Beim Muss-Treffer: volle Routine, gleiches Tempo.",
    "Druck-Blöcke kurz halten, Spaß behalten."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann je 10 Darts auf D20, D16 und D8 ganz ohne Druck, nur zum Einwerfen.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t67-d1",
    "titel": "Drei in Folge",
    "wie": "<p>Wähle dein Lieblingsdoppel. Du musst es in <b>drei aufeinanderfolgenden Aufnahmen</b> jeweils mindestens einmal treffen. Sobald du in einer Aufnahme triffst, ist sie beendet (die restlichen Darts bleiben in der Hand). Verfehlst du mit allen drei Darts, beginnt die Serie von vorn und du machst 10 Kniebeugen oder eine andere kleine Strafe.</p>\n<p>Zähle alle geworfenen Darts, bis die Serie steht. Nach 75 Darts brichst du ab und trägst 75 ein.</p>",
    "minuten": 13,
    "prio": 1,
    "eingabe": {
     "typ": "darts",
     "label": "Darts bis zur Dreierserie (max. 75)"
    },
    "ziel": {
     "leicht": 60,
     "normal": 40,
     "schwer": 25
    },
    "tipp": "Wenn du in der dritten Aufnahme plötzlich verkrampfst, hältst du wahrscheinlich die Luft an – atme vor jedem Dart hörbar aus.",
    "varianten": {
     "leichter": "Zwei Aufnahmen in Folge statt drei.",
     "schwerer": "Vier Aufnahmen in Folge, und das Doppel wechselt jedes Mal (D20, D16, D10, D8)."
    }
   },
   {
    "id": "t67-d2",
    "titel": "Drei Leben",
    "wie": "<p>Du spielst die Doppel in dieser Reihenfolge: D20, D16, D10, D8, D12, D18, D4, D2, dann wieder von vorn. Pro Aufnahme ein Doppel, drei Darts. Triffst du mindestens einmal, geht es zum nächsten Doppel. Verfehlst du mit allen drei Darts, verlierst du ein Leben und versuchst dasselbe Doppel erneut.</p>\n<p>Nach drei verlorenen Leben ist der Durchgang vorbei. Spiele zwei Durchgänge und trage die meisten geschafften Doppel ein.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "Geschaffte Doppel im besseren Durchgang"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 5
    },
    "tipp": "Wenn du beim letzten Leben schneller wirst, setz bewusst eine Pause von zehn Sekunden vor die Aufnahme.",
    "varianten": {
     "leichter": "Fünf Leben statt drei.",
     "schwerer": "Nur ein Leben, aber du darfst den Durchgang dreimal starten."
    }
   },
   {
    "id": "t67-d3",
    "titel": "Bob’s 27",
    "wie": "<p>Spiele Bob’s 27 nach den Regeln aus der Vertiefung: Start 27 Punkte, D1 bis D20 und Bull, je drei Darts, Treffer addieren den Doppelwert, drei Fehlwürfe ziehen ihn ab, Ende bei 0 oder darunter.</p>\n<p>Spiele bis zu zwei Durchgänge. Trage für den besseren Durchgang die Runde ein, in der das Spiel endete (D1 = 1 bis Bull = 21, alles überstanden = 22). Wenn du durchkommst, notiere die Punkte als persönlichen Bestwert.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 22,
     "label": "Runde, in der das Spiel endete (1–21, alles überstanden = 22)"
    },
    "ziel": {
     "leicht": 11,
     "normal": 16,
     "schwer": 21
    },
    "tipp": "Wenn du immer an denselben Doppeln scheiterst, notiere sie – das sind deine Zusatzziele für die nächsten Doppel-Tage.",
    "varianten": {
     "leichter": "Light-Variante: Du darfst ins Minus gehen und spielst bis zum Bull weiter; eingetragen wird die Runde, in der du erstmals auf 0 oder darunter fällst.",
     "schwerer": "Starte mit 0 statt 27 Punkten – schon ein Fehlwurf auf D1 beendet das Spiel."
    }
   },
   {
    "id": "t67-d4",
    "titel": "Doppel vor der Kamera",
    "wie": "<p>Stell das Handy so auf, dass es dich und das Board filmt, und nimm dir vor, das Video jemandem zu zeigen. Wirf 15 Aufnahmen auf dein Lieblingsdoppel mit voller Routine. Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Doppel-Treffer vor der Kamera (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn du vor der Kamera schneller wirst, schau dir im Video deine Routine an – meist fällt das Ausatmen weg.",
    "varianten": {
     "leichter": "10 Aufnahmen, Ziel 4 / 6 / 7.",
     "schwerer": "Echtes Publikum: Lass eine Person zusehen und nach jeder Aufnahme laut die Treffer zählen."
    }
   },
   {
    "id": "t67-d5",
    "titel": "Thriller 60",
    "wie": "<p>Eine verkürzte Fassung des Druckspiels Thriller: 20 Aufnahmen (60 Darts) auf die 20. Du addierst die Punkte, die in der 20 landen (Single 20, Doppel 40, Triple 60). Eine Aufnahme ganz ohne Treffer in der 20 setzt deinen Stand auf <b>0</b>. Trage den Stand nach 20 Aufnahmen ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Thriller-Stand nach 20 Aufnahmen"
    },
    "ziel": {
     "leicht": 500,
     "normal": 800,
     "schwer": 1100
    },
    "tipp": "Wenn dich die Null-Gefahr nervös macht und du auf die Single „schiebst“, verlierst du Punkte – bleib beim normalen Zielpunkt T20, das Segment verzeiht viel.",
    "varianten": {
     "leichter": "Eine Nullaufnahme halbiert den Stand statt ihn zu löschen.",
     "schwerer": "Thriller in voller Länge: 33 Aufnahmen (99 Darts)."
    }
   },
   {
    "id": "t67-d6",
    "titel": "Letzter Dart zählt",
    "wie": "<p>Wirf Aufnahmen auf die D16. Die Übung endet erst, wenn du die D16 mit dem <b>ersten</b> Dart einer Aufnahme triffst. Treffer mit Dart zwei oder drei zählen nicht. Zähle alle geworfenen Darts (höchstens 60, dann trägst du 60 ein).</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts bis zum Erst-Dart-Treffer (max. 60)"
    },
    "ziel": {
     "leicht": 30,
     "normal": 15,
     "schwer": 6
    },
    "tipp": "Wenn der erste Dart einer Aufnahme regelmäßig schlechter ist, fehlt dir das Einwerfen auf das Ziel – das ist im Match normal, also genau das richtige Training.",
    "varianten": {
     "leichter": "Jeder Dart darf treffen, nicht nur der erste.",
     "schwerer": "Wechsle nach jeder Aufnahme das Doppel (D16, D20, D10, D8)."
    }
   }
  ],
  "challenge": {
   "id": "t67-c",
   "titel": "Muss-Treffer-Leiter",
   "wie": "<p>Spiele die Doppel D1 bis D20 der Reihe nach, pro Doppel nur <b>eine</b> Aufnahme (3 Darts). Triffst du, geht es zum nächsten Doppel. Verfehlst du, ist die Leiter zu Ende. Du hast fünf Versuche, der beste zählt. Trage die Anzahl der getroffenen Doppel in Folge ein.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 20,
    "label": "Doppel in Folge (bester von 5 Versuchen)"
   },
   "medaillen": {
    "bronze": 2,
    "silber": 3,
    "gold": 5
   },
   "minuten": 10
  },
  "reflexion": "Was verändert sich bei dir körperlich, wenn ein Wurf plötzlich „zählt“ – Tempo, Atmung, Griff oder Blick?",
  "hausaufgabe": "Schreib deine Druck-Signatur in einem Satz auf (zum Beispiel „Ich werde schneller und halte die Luft an“) und lege den Zettel für morgen ans Board."
 },
 {
  "tag": 68,
  "stufe": 4,
  "titel": "Frustration: erst scoren, dann das Doppel verdienen",
  "fokus": "doppel",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Gestern hast du erlebt, wie sich Muss-Treffer anfühlen, und deine Druck-Signatur aufgeschrieben. Heute kommt eine Form von Druck dazu, die im Match ständig vorkommt, im Training aber oft fehlt: <b>Die Chance auf das Doppel muss man sich erst erarbeiten.</b></p>\n<p>Im Training wirfst du dein Doppel so oft du willst. Im Match bekommst du die Gelegenheit erst, wenn das Scoring vorher gepasst hat, und sie kommt selten. Nach mehreren Aufnahmen auf die T20 wechselst du plötzlich auf ein ganz anderes Ziel, mit einem anderen Winkel und einer anderen Bedeutung. Genau dieser Wechsel ist eine eigene Fähigkeit, und genau ihn trainiert das Spiel <b>Frustration</b>.</p>\n<p>Die Grundidee stammt vom Profi Raymond Smith: Du arbeitest dich durch die Doppel. Mit dem dritten Dart einer Aufnahme darfst du nur dann auf das Doppel werfen, wenn die ersten beiden Darts genug gepunktet haben. Verfehlst du die Punkteschwelle, ist die Aufnahme ohne Doppelversuch vorbei. Jede Doppelchance wird dadurch kostbar, so wie im Match. Im Original liegt die Schwelle bei 60 Punkten mit zwei Darts. Für diese Stufe nutzt der Kurs eine eigene Fassung mit <b>40 Punkten</b>, damit du genug Doppelversuche bekommst. Die Originalschwelle ist dein Ziel für später.</p>\n<p>Drei Dinge machen den Wechsel von der T20 aufs Doppel schwierig:</p>\n<ul><li><b>Neuer Zielpunkt:</b> Der Arm ist auf die Höhe der T20 eingestellt. Ohne bewussten neuen Blick landet der Doppel-Dart oft zu hoch oder zu tief.</li>\n<li><b>Neue Bedeutung:</b> Zwei Scoring-Darts sind Routine, der dritte plötzlich ein Muss-Treffer. Hier zeigt sich deine Druck-Signatur.</li>\n<li><b>Ärger über das Scoring:</b> Wer die Schwelle knapp verpasst hat, wirft die nächste Aufnahme oft hektisch.</li></ul>\n<p>Leg deshalb heute den Zettel mit deiner Druck-Signatur ans Board. Überlege dir vor dem Training ein <b>Gegenmittel</b> für dein Muster: Wenn du unter Druck schneller wirst, ist es vielleicht das Wort „ruhig“. Wenn du die Luft anhältst, ein bewusstes Ausatmen. Wenn dein Blick flattert, ein fester Punkt auf dem Doppel. Dieses Gegenmittel setzt du bei jedem verdienten Doppelversuch ein.</p>\n<p>Zusätzlich spielst du heute <b>Doubles Lock</b>, ein Doppelspiel mit Rückfallgefahr, und den <b>420-Countdown</b> über alle Doppel. Beide verlangen, dass du Doppel für Doppel konzentriert bleibst, auch wenn der letzte Versuch danebenging. Morgen folgt mit Halve-It ein Spiel, in dem Scoring und Doppel ebenfalls in einer Runde zusammenkommen.</p>",
   "vertiefung": [
    {
     "titel": "Frustration: Herkunft und Fassungen",
     "html": "<p>Das Spiel beschreibt der Profi Raymond Smith in einem Artikel über Trainingsroutinen. Der Kern: Doppel der Reihe nach, und nur wer mit Dart 1 und 2 mindestens 60 Punkte erzielt, darf mit Dart 3 aufs Doppel. Smith beschreibt außerdem acht Ränge, die die Regeln verschärfen, zum Beispiel ab Rang 3: Wer die Schwelle verfehlt, muss ein Doppel zurück. Er empfiehlt die Ränge 1 bis 3, das Spiel mindestens einmal pro Woche und vor Turnieren zwei Wochen lang täglich.</p>\n<p>Wie bei vielen Trainingsspielen gibt es mehrere Fassungen. Eine Fan-Regelsammlung nennt eine Schwelle von 80 Punkten (60 für Fortgeschrittene) und spielt alle Doppel von D1 bis D20 plus Bull. Eine Trainingsplattform lässt die Schwelle frei wählen und spielt von der D20 abwärts.</p>\n<p>Der Kurs legt sich für heute fest: <b>D20 abwärts, Schwelle 40 Punkte mit Dart 1 und 2, beide auf die T20.</b> Mit zwei Singles 20 hast du die Schwelle genau erreicht. Ein Dart in die 1 oder 5 kostet dich die Chance, außer der andere trifft das Triple oder Doppel der 20. Die Schwelle ist damit erreichbar, aber nicht geschenkt.</p>\n<p>Warum D20 abwärts? Die hohen Doppel D20, D16 und D10 kennst du am besten. So beginnt jeder Durchgang auf vertrautem Terrain, und die ungewohnten Doppel kommen erst, wenn du schon im Spiel bist. Das entspricht dem Match: Die meisten Doppelchancen liegen auf deinen Lieblingsfeldern, aber nicht alle.</p>"
    },
    {
     "titel": "Technik: der Wechsel von der T20 aufs Doppel",
     "html": "<p>Nach zwei Darts auf die T20 ist dein Körper auf deren Höhe und Richtung eingestellt. Für das Doppel musst du drei Dinge neu setzen, auch wenn es eilig wirkt.</p>\n<ol><li><b>Neuer Blick:</b> Nimm den Blick ganz vom Triple-Feld weg und suche dir auf dem Doppel einen konkreten Punkt, etwa die Mitte des Feldes. Bei D16 oder D8 sitzt das Ziel unten links bzw. links am Board, also in einer ganz anderen Richtung.</li>\n<li><b>Kurzform der Routine:</b> Punkt, Blick, Wurf. Nicht weniger, auch wenn die Aufnahme schon „läuft“.</li>\n<li><b>Gleicher Wurf:</b> Du wirfst das Doppel mit derselben Bewegung wie die T20. Viele Spieler werden beim Doppel vorsichtiger und „schieben“ den Dart. Das fühlt sich sicherer an, macht den Wurf aber eher unruhiger.</li></ol>\n<p>Hilfreich ist ein kleines Absetzen nach dem zweiten Dart: Arm kurz sinken lassen, einmal ausatmen, dann neu ansetzen. Das dauert eine Sekunde und trennt die Scoring-Bewegung sauber von der Doppel-Bewegung.</p>\n<p>Ob das Doppel sitzt, kannst du nicht erzwingen. Was du steuern kannst, ist dieser Ablauf. Werte deine Doppelversuche heute deshalb auch danach, ob du den Wechsel sauber gemacht hast. Eine Strichliste mit „Wechsel sauber ja/nein“ zeigt dir nach der Einheit mehr als die Trefferzahl allein.</p>"
    },
    {
     "titel": "Warum knappe Chancen Druck erzeugen",
     "html": "<p>Frustration trägt seinen Namen zu Recht. Wer zweimal die Schwelle verpasst und beim dritten Mal das Doppel verfehlt, spürt, wie sich Ärger aufbaut. Genau das ist gewollt.</p>\n<p>In einer Studie mit Darts-Anfängern (Oudejans und Pijpers, 2010) trainierte eine Gruppe unter milder Anspannung, weil sie auf niedriger Höhe an einer Kletterwand warf. Diese Gruppe hielt ihre Leistung später auch unter hoher Anspannung, die Vergleichsgruppe fiel dagegen ab. Die Studie zeigt, dass ein wenig Druck im Training hilft, mit großem Druck im Ernstfall umzugehen.</p>\n<p>Frustration erzeugt solchen milden Druck ganz ohne Strafen. Der Mechanismus ist die <b>Knappheit</b>: Weil du nicht jede Aufnahme aufs Doppel werfen darfst, zählt jeder Versuch mehr. Genau so fühlt sich das Doppel im Match an, wenn du dir den Rest mühsam erarbeitet hast.</p>\n<p>Auch der Blick auf die Profis beruhigt: Eine Auswertung von über 32.000 Checkout-Würfen aus der PDC (Ötting und Kollegen, 2020) fand im Mittel keinen Leistungsabfall unter Druck. Wer viel und regelmäßig unter Druck wirft, bricht im Schnitt nicht ein. Das ist kein Versprechen für jeden einzelnen Wurf, aber ein gutes Argument, Druck nicht zu meiden, sondern zu trainieren.</p>\n<p>Ein Wort zur Dosierung: Frustration ist anstrengend. Spiele es lieber einmal konzentriert als dreimal hintereinander. Wenn du merkst, dass nur noch Ärger übrig ist und die Routine zerfällt, beende die Übung und wirf zum Abschluss ein paar lockere Aufnahmen.</p>"
    },
    {
     "titel": "Druck-Signatur und Gegenmittel",
     "html": "<p>Deine Druck-Signatur von gestern beschreibt, wie dein Körper auf Muss-Treffer reagiert. Heute machst du daraus einen Plan. Ein paar typische Muster und mögliche Gegenmittel:</p>\n<ul><li><b>„Ich werde schneller.“</b> Gegenmittel: das Wort „ruhig“ und ein kurzes Absetzen vor dem Doppel-Dart.</li>\n<li><b>„Ich halte die Luft an.“</b> Gegenmittel: bewusst ausatmen, bevor der Blick einrastet.</li>\n<li><b>„Mein Arm wird fest.“</b> Gegenmittel: das Wort „locker“ und ein leichter Griff, wie bei der Druckskala aus Stufe 1.</li>\n<li><b>„Mein Blick springt.“</b> Gegenmittel: ein konkreter Punkt auf dem Doppel, zum Beispiel die Mitte des Feldes.</li></ul>\n<p>Warum ein einzelnes Wort? Eine Meta-Analyse über 32 Studien (Hatzigeorgiadis und Kollegen, 2011) fand, dass Selbstgespräch die sportliche Leistung verbessert. Kurze, anweisende Hinweise wirkten besonders bei feinmotorischen Aufgaben, und Darts ist eine solche Aufgabe. Wirksamer war das Selbstgespräch, wenn es vorher im Training geübt wurde.</p>\n<p>Genau das tust du heute. Dein Gegenmittel ist nur dann im Match verfügbar, wenn es im Training zur Gewohnheit geworden ist. Setze es deshalb bei jedem verdienten Doppelversuch ein, auch wenn du dich gerade gar nicht unter Druck fühlst. In ein paar Tagen ergänzt du es um die Atmung und den Reset nach Fehlern.</p>"
    },
    {
     "titel": "Doubles Lock und 420: zwei Spiele, zwei Arten Druck",
     "html": "<p><b>Doubles Lock</b> wird auf einer Trainingsplattform und in einer Fan-Regelsammlung beschrieben, in leicht unterschiedlichen Lesarten. Der Kurs spielt diese Fassung: Du startest auf der D20 und arbeitest dich abwärts. Mit mindestens einem Treffer in einer Aufnahme geht es zum nächsten Doppel. Triffst du ein Doppel in einer Aufnahme zweimal oder öfter, ist es <b>gesperrt</b>, also gesichert. Verfehlst du mit allen drei Darts, fällst du zurück: an den Anfang (D20) oder, wenn du schon ein Doppel gesperrt hast, auf das Doppel direkt nach dem zuletzt gesperrten.</p>\n<p>Der Druck entsteht hier durch die Fallhöhe. Je weiter du kommst, desto mehr kann ein einziger schwacher Versuch kosten. Das ist die Lage im Match, wenn du lange auf ein Leg hingearbeitet hast und jetzt der entscheidende Wurf kommt.</p>\n<p>Der <b>420-Countdown</b> stammt von derselben Trainingsplattform: Du startest bei 420, das ist die Summe aller Doppel von D1 bis D20. Mit je drei Darts auf D1, D2 bis D20 ziehst du jeden Treffer von deinem Stand ab. Hier gibt es keinen Rückfall, aber jede Zahl zählt einzeln, und die großen Doppel am Ende sind am meisten wert. Wer bei D17 bis D20 nachlässt, verschenkt die meisten Punkte. Das trainiert Konzentration bis zum letzten Dart.</p>\n<p>Im Kurs trägst du beim 420-Countdown die abgezogenen Punkte ein, also 420 minus deinen Endstand. So bedeutet eine höhere Zahl wie überall in der Akademie ein besseres Ergebnis.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Der Doppel-Dart nach zwei T20-Darts landet zu hoch im Single oder darüber",
     "ursache": "Der Arm behält die Höhe der T20, der Zielpunkt wurde nicht neu gesetzt.",
     "korrektur": "Nach Dart 2 kurz absetzen, ausatmen und den Blick bewusst auf einen Punkt im Doppelfeld legen."
    },
    {
     "bild": "Nach einer verpassten Schwelle wird die nächste Aufnahme hektisch",
     "ursache": "Ärger über das Scoring überträgt sich auf den nächsten Wurf.",
     "korrektur": "Nach jeder Aufnahme ohne Doppelversuch einmal lang ausatmen. Die neue Aufnahme beginnt bei null."
    },
    {
     "bild": "Du wirfst das verdiente Doppel vorsichtig und „geschoben“",
     "ursache": "Die Bedeutung des Wurfs macht den Arm fest und den Wurf kürzer.",
     "korrektur": "Gleicher Wurf wie auf die T20, mit vollem Durchschwingen. Setz dein Gegenmittel aus der Druck-Signatur ein."
    },
    {
     "bild": "Bei Doubles Lock spielst du nach einem Rückfall frustriert weiter",
     "ursache": "Die verlorene Strecke beschäftigt dich noch beim nächsten Dart.",
     "korrektur": "Ein Wort für den Fehler, einmal ausatmen, dann voller Fokus auf das aktuelle Doppel. Nur dieses zählt."
    }
   ],
   "merke": [
    "Im Match musst du dir die Doppelchance verdienen – trainiere den Wechsel von der T20 aufs Doppel.",
    "Nach zwei Scoring-Darts: absetzen, neuer Blick, gleicher Wurf.",
    "Dein Gegenmittel aus der Druck-Signatur gehört zu jedem verdienten Doppelversuch."
   ]
  },
  "aufwaermen": {
   "text": "Lies deinen Zettel mit der Druck-Signatur und leg dein Gegenmittel fest. Dann 2 Minuten Mobilisation, 6 Aufnahmen locker auf die T20 und je 6 Darts auf D20, D16 und D10.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t68-d1",
    "titel": "Scoring, dann Doppel",
    "wie": "<p>15 Aufnahmen. Dart 1 und 2 gehen auf die T20, Dart 3 immer auf ein Doppel, das reihum wechselt: D20, D16, D10, D8, D12, dann wieder von vorn. Vor dem dritten Dart setzt du kurz ab, atmest aus und legst den Blick neu.</p>\n<p>Zähle die Treffer mit dem dritten Dart. Notiere zusätzlich, wie oft der Wechsel sauber war.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Doppel-Treffer mit Dart 3 (von 15)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 4
    },
    "tipp": "Wenn die dritten Darts fast immer in der Höhe der T20 landen, ist dein Absetzen zu kurz – lass den Arm wirklich einmal sinken.",
    "varianten": {
     "leichter": "Dart 3 geht immer auf dein Lieblingsdoppel.",
     "schwerer": "Dart 3 auf ein zufällig gewürfeltes Doppel aus D1 bis D20."
    }
   },
   {
    "id": "t68-d2",
    "titel": "Frustration (Kurs-Fassung 40+)",
    "wie": "<p>Du arbeitest dich von der D20 abwärts. In jeder Aufnahme wirfst du Dart 1 und 2 auf die T20. Nur wenn diese beiden zusammen mindestens 40 Punkte bringen, darfst du mit Dart 3 auf das aktuelle Doppel werfen. Treffer: nächstes Doppel (D19, D18 …). Sonst bleibst du auf demselben Doppel.</p>\n<p>Spiele 25 Aufnahmen und trag ein, wie viele Doppel du geschafft hast.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 20,
     "label": "Geschaffte Doppel in 25 Aufnahmen"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 4
    },
    "tipp": "Wenn du die Schwelle oft knapp verfehlst, wirfst du die Scoring-Darts zu vorsichtig – auf die T20 voll werfen, die große 20 kommt von allein.",
    "varianten": {
     "leichter": "Schwelle 26 Punkte, du darfst also schon mit Single 20 und Single 5 aufs Doppel.",
     "schwerer": "Rang-3-Regel nach Raymond Smith: Verfehlst du die Schwelle, geht es ein Doppel zurück."
    }
   },
   {
    "id": "t68-d3",
    "titel": "Doubles Lock",
    "wie": "<p>Start auf der D20, dann abwärts. Pro Aufnahme 3 Darts auf das aktuelle Doppel. Mindestens ein Treffer: nächstes Doppel. Zwei oder drei Treffer: Das Doppel ist zusätzlich <b>gesperrt</b>. Kein Treffer: Du fällst zurück auf die D20 oder, wenn du schon etwas gesperrt hast, auf das Doppel direkt nach dem zuletzt gesperrten.</p>\n<p>Spiele 20 Aufnahmen. Trag ein, wie viele Doppel du auf deinem weitesten Weg geschafft hattest (D20 geschafft = 1, D19 geschafft = 2 …).</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 20,
     "label": "Weitester Stand: geschaffte Doppel"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 5
    },
    "tipp": "Wenn du nach einem Rückfall gleich wieder auf der D20 scheiterst, nimm dir vor dem ersten Dart des Neustarts bewusst die volle Routine.",
    "varianten": {
     "leichter": "Bei einem Fehlversuch fällst du nur ein Doppel zurück.",
     "schwerer": "Gesperrt wird ein Doppel erst mit drei Treffern in einer Aufnahme."
    }
   },
   {
    "id": "t68-d4",
    "titel": "Gegenmittel-Doppel",
    "wie": "<p>15 Aufnahmen auf dein Lieblingsdoppel. Vor jeder Aufnahme sagst du dein Gegenmittel aus der Druck-Signatur halblaut (zum Beispiel „ruhig“ oder „ausatmen“) und setzt es um. Verfehlst du mit allen drei Darts, machst du 5 Kniebeugen, sofern das für dich körperlich unbedenklich ist.</p>\n<p>Zähle die Treffer.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Treffer auf dem Lieblingsdoppel (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn das Gegenmittel sich wie ein Pflichtprogramm anfühlt, ist es noch zu lang – kürze es auf ein Wort oder eine Handlung.",
    "varianten": {
     "leichter": "Ohne Kniebeugen, nur mit Gegenmittel.",
     "schwerer": "Jede Aufnahme ohne Treffer kostet zusätzlich eine Aufnahme: Die Übung läuft, bis du 15 Aufnahmen mit Treffer hast oder 25 geworfen sind; gezählt werden die Treffer."
    }
   },
   {
    "id": "t68-d5",
    "titel": "420-Countdown",
    "wie": "<p>Start bei 420, der Summe aller Doppel. Wirf je 3 Darts auf D1, D2 und so weiter bis D20. Jeder Treffer wird abgezogen (D7 = 14, D20 = 40). Ziel im Spiel ist es, auf 0 oder darunter zu kommen.</p>\n<p>Trage die abgezogenen Punkte ein, also 420 minus deinen Endstand (unter 0 zählt als 420).</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 420,
     "label": "Abgezogene Punkte (420 minus Endstand)"
    },
    "ziel": {
     "leicht": 180,
     "normal": 240,
     "schwer": 300
    },
    "tipp": "Wenn du bei den hohen Doppeln am Ende nachlässt, erinnere dich: D17 bis D20 sind zusammen mehr als ein Drittel der 420 wert.",
    "varianten": {
     "leichter": "Nur die geraden Doppel D2 bis D20, Start bei 220.",
     "schwerer": "Rückwärts von D20 bis D1 und Bull am Ende (Bullseye = 50); Start bei 470."
    }
   },
   {
    "id": "t68-d6",
    "titel": "301 mit Doppelquote",
    "wie": "<p>Spiele zwei Legs 301 mit Double-Out. Zähle jeden Dart, mit dem du das Leg hättest beenden können (bei Rest 32 jeder Dart auf die D16, bei Rest 50 jeder Dart aufs Bullseye), und die Treffer darunter. Setup-Darts auf Singles zählen nicht.</p>\n<p>Berechne deine Doppelquote über beide Legs: Treffer geteilt durch Doppel-Darts, mal 100.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "prozent",
     "label": "Doppelquote über 2 Legs 301 (%)"
    },
    "ziel": {
     "leicht": 10,
     "normal": 18,
     "schwer": 28
    },
    "tipp": "Wenn die Quote stark schwankt, liegt das an der kleinen Zahl der Doppel-Darts – vergleiche deine Werte über mehrere Tage.",
    "varianten": {
     "leichter": "Spiele 201 und zähle über drei Legs.",
     "schwerer": "Vor jedem Doppel-Dart muss die Aufnahme davor mindestens 40 Punkte gebracht haben, sonst wirfst du in dieser Aufnahme nur Setup-Darts."
    }
   }
  ],
  "challenge": {
   "id": "t68-c",
   "titel": "Frustration-Punkte",
   "wie": "<p>20 Aufnahmen. Dart 1 und 2 auf die T20. Bringen sie zusammen mindestens 40 Punkte, bekommst du 1 Punkt und darfst mit Dart 3 auf dein Lieblingsdoppel werfen. Ein Treffer dort bringt 3 weitere Punkte.</p>\n<p>Setz vor jedem verdienten Doppel-Dart dein Gegenmittel ein. Trage die Gesamtpunkte ein.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 80,
    "label": "Frustration-Punkte aus 20 Aufnahmen"
   },
   "medaillen": {
    "bronze": 12,
    "silber": 16,
    "gold": 21
   },
   "minuten": 10
  },
  "reflexion": "Hat dein Gegenmittel bei den verdienten Doppelversuchen geholfen – und woran hast du gemerkt, dass der Druck stieg?",
  "hausaufgabe": "Ergänze deinen Zettel mit der Druck-Signatur um dein Gegenmittel und einen Satz dazu, wann du es heute gebraucht hast. Der Zettel bleibt am Board."
 },
 {
  "tag": 69,
  "stufe": 4,
  "titel": "Halve-It: jede Runde zählt",
  "fokus": "scoring",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Halve-It ist eines der bekanntesten Trainings- und Kneipenspiele überhaupt und zugleich ein hervorragendes Druck-Training ohne Strafen. Das Prinzip: Du spielst mehrere Runden auf vorgegebene Ziele. Triffst du in einer Runde dein Ziel, bekommst du die Punkte. Triffst du es mit keinem der drei Darts, wird dein bisheriger Stand <b>halbiert</b>. Daher der Name.</p>\n<p>Halve-It gibt es in vielen Varianten. In diesem Kurs spielst du diese Reihenfolge, je eine Aufnahme mit drei Darts:</p>\n<ol><li>20</li><li>19</li><li>ein beliebiges Doppel</li><li>18</li><li>ein beliebiges Triple</li><li>17</li><li>Bull (Single-Bull 25 oder Bullseye 50)</li></ol>\n<p>In den Zahlen-Runden zählt jeder Dart in der Zahl mit seinem Wert: Single, Doppel und Triple. In der Doppel-Runde zählt jedes getroffene Doppel mit seinem Wert, in der Triple-Runde jedes getroffene Triple. Du startest mit <b>40 Punkten</b>, damit eine frühe Halbierung nicht gleich alles auslöscht. Ungerade Stände rundest du beim Halbieren auf.</p>\n<p>Ein Durchgang dauert nur sieben Aufnahmen, also wenige Minuten. Trotzdem spürst du darin fast alles, was ein Leg ausmacht: Scoring, Doppel, Zielwechsel und den Moment, in dem ein guter Stand plötzlich auf dem Spiel steht.</p>\n<p><b>Warum ist das Spiel so wertvoll?</b></p>\n<ul><li><b>Jede Runde hat Gewicht.</b> Ein hoher Stand nach vier Runden kann durch eine einzige Nullrunde halbiert werden. Genau dieses Gefühl, „ich darf jetzt nicht verfehlen“, erzeugt echten Druck.</li>\n<li><b>Es zwingt zu Zielwechseln.</b> Wie im Match stellst du dich ständig auf neue Ziele ein, ohne Einwerfphase.</li>\n<li><b>Es belohnt kluge Entscheidungen.</b> In der Doppel- und Triple-Runde wählst du das Ziel selbst. Wirf auf das Feld, das du am sichersten triffst, nicht auf das wertvollste.</li></ul>\n<p>Ein taktischer Hinweis: Sobald du in einer Runde einen Treffer hast, ist die Halbierung abgewendet. Mit den restlichen Darts kannst du freier angreifen, zum Beispiel auf das Triple statt auf das große Single-Feld. Dieses Umschalten zwischen „sichern“ und „angreifen“ brauchst du später auch im Match, wenn du entscheidest, ob du stellst oder auf ein großes Finish gehst.</p>",
   "vertiefung": [
    {
     "titel": "Herkunft und Varianten",
     "html": "<p>Halve-It ist so alt und so verbreitet, dass es keine einzig richtige Fassung gibt. Drei Varianten sind gut dokumentiert:</p>\n<ul><li><b>Die Fassung von Paul Nicholson:</b> Start mit 40 Punkten, dazu Aufgaben wie die Zahlen 15 bis 20, ein Doppel, ein Triple, „drei Farben“, eine Aufnahme mit 65 oder mehr, „Triangle“ (alle drei Darts im selben Segment) und das Bull.</li>\n<li><b>Die Sprint-Fassung</b> eines Fachmagazins: 20, 19, 18, 17, beliebiges Doppel, beliebiges Triple, Bull. Sieben Aufnahmen, 21 Darts, ideal für kurze Einheiten.</li>\n<li><b>Die Whitlock-Regel:</b> Ein Shanghai (Single, Doppel und Triple derselben Zahl in einer Aufnahme) in den Zahlenrunden bringt 100 Bonuspunkte.</li></ul>\n<p>Unsere Kursfassung nutzt die Ziele der Sprint-Fassung in veränderter Reihenfolge, damit Zahlen, Doppel und Triple häufiger wechseln, und übernimmt den Startwert 40 aus der Nicholson-Fassung. Wenn du mit Freunden spielst, einigt euch vorher auf eine Fassung. Die Regeln unterscheiden sich in Details, etwa beim Runden oder beim Bull.</p>\n<p>Eine weitere bekannte Spielidee ist die Fassung mit drei Leben: Statt den Stand zu halbieren, kostet jede verfehlte Runde ein Leben. Sie eignet sich gut für Partnerspiele, weil niemand nach einer Runde chancenlos ist.</p>"
    },
    {
     "titel": "Taktik: sichern, dann angreifen",
     "html": "<p>Halve-It ist ein Spiel der Erwartungswerte. Ein Beispiel aus der Doppel-Runde: Die D20 bringt 40 Punkte, die D16 nur 32. Wenn du die D16 aber deutlich öfter triffst, ist sie die bessere Wahl, denn eine Nullrunde kostet dich die Hälfte deines Stands. Bei 200 Punkten sind das 100 Punkte, viel mehr als der Unterschied zwischen D20 und D16.</p>\n<p>Daraus ergibt sich eine Faustregel: <b>Je höher dein Stand, desto wichtiger die Sicherheit.</b> Bei 40 Punkten am Anfang ist eine Halbierung harmlos, da darfst du mutig sein. Bei 250 Punkten vor der Bull-Runde wählst du den sichersten Weg.</p>\n<p>In den Zahlenrunden gilt dasselbe. Der erste Dart geht auf das Feld, das dir die Runde am wahrscheinlichsten rettet. Für die meisten Spieler ist das das Triple, weil das Segment dort zwar schmal ist, du es aber am häufigsten trainierst. Verfehlst du es, landest du meist trotzdem in der Single. Spieler mit großer Seitenstreuung zielen besser auf die Mitte des großen Single-Feldes, wo das Segment am breitesten ist.</p>\n<p>Sobald ein Treffer sitzt, wechselst du auf Angriff: Die restlichen Darts gehen auf das Triple. Dieses Umschalten im Kopf ist das, was Halve-It so matchnah macht.</p>"
    },
    {
     "titel": "Zielwechsel: warum gemischtes Üben sich schwerer anfühlt",
     "html": "<p>In den ersten Stufen hast du viel <b>geblockt</b> trainiert: 30 Darts auf dasselbe Ziel, dann 30 auf das nächste. Das bringt schnelle Fortschritte im Training. Halve-It ist das Gegenteil: Jedes Ziel bekommt nur eine Aufnahme.</p>\n<p>Die Lernforschung beschreibt dazu den Effekt der „Kontextinterferenz“. Geblocktes Üben fühlt sich besser an und bringt im Training bessere Zahlen. Gemischtes Üben führt dagegen oft zu besserem Behalten und zu besserer Übertragung auf neue Situationen. Für Wurfaufgaben ist die Befundlage allerdings gemischt; eine Studie mit Ballwürfen fand etwa, dass Ziele nahe am Hauptziel am meisten brachten.</p>\n<p>Für den Kurs heißt das: Ab dieser Stufe trainierst du zunehmend gemischt, aber mit Zielen, die du im Match wirklich brauchst: 20, 19, 18, 17, Doppel, Bull. Erwarte nicht, dass deine Trefferzahlen dabei so gut aussehen wie bei 30 Darts auf dasselbe Feld. Das ist kein Rückschritt, sondern der ehrlichere Test.</p>\n<p>Ein praktischer Tipp für jeden Zielwechsel: Nimm dir vor dem ersten Dart auf ein neues Ziel einen bewussten neuen Blick. Viele Fehlwürfe nach Zielwechseln entstehen, weil der Körper noch auf das alte Ziel eingestellt ist.</p>"
    },
    {
     "titel": "Eine Beispielrunde zum Mitrechnen",
     "html": "<p>Damit die Rechnung sitzt, hier ein vollständiges Spiel:</p>\n<ol><li><b>Start:</b> 40 Punkte.</li>\n<li><b>Runde 20:</b> Single 20, T20, daneben = 80 Punkte. Stand 120.</li>\n<li><b>Runde 19:</b> alle drei daneben. Halbierung: Stand 60.</li>\n<li><b>Doppel-Runde:</b> D16 getroffen = 32. Stand 92.</li>\n<li><b>Runde 18:</b> eine Single 18. Stand 110.</li>\n<li><b>Triple-Runde:</b> T19 getroffen = 57. Stand 167.</li>\n<li><b>Runde 17:</b> alle daneben. Halbierung von 167 ergibt 83,5, aufgerundet 84.</li>\n<li><b>Bull-Runde:</b> ein Single-Bull = 25. Endstand 109.</li></ol>\n<p>Du siehst: Zwei Nullrunden haben aus einem ordentlichen Spiel ein mittelmäßiges gemacht. Ohne die Nullrunde bei der 17 wären es weit über 190 Punkte gewesen. Genau deshalb lohnt es sich, in den späten Runden auf Sicherheit zu spielen.</p>\n<p>Rechne zur Übung eine Alternative durch: Hätte der Spieler in der Triple-Runde statt der T19 die T20 getroffen, stünde er nach dieser Runde bei 170 statt 167. Der Unterschied ist winzig. Die Nullrunde bei der 17 hat dagegen 83 Punkte gekostet. Diese Rechnung zeigt besser als jede Regel, warum Sicherheit in den späten Runden wichtiger ist als der Wert des Ziels.</p>\n<p>Notiere dir beim Spielen nach jeder Runde den Zwischenstand. Das ist nicht nur für die Auswertung nützlich, sondern trainiert auch das Kopfrechnen, das du im 501 für jeden Rest brauchst.</p>"
    },
    {
     "titel": "Druck ohne Strafe: warum das Halbieren wirkt",
     "html": "<p>Halve-It erzeugt Druck auf elegante Weise: Niemand muss Kniebeugen machen, und trotzdem fühlt sich die Bull-Runde mit 250 Punkten auf dem Konto ganz anders an als die erste Runde. Der Grund ist der drohende Verlust. Viele Menschen empfinden einen drohenden Verlust stärker als einen gleich großen möglichen Gewinn.</p>\n<p>Diese Eigenschaft macht das Spiel zum idealen Übergang zwischen Training und Match. Du lernst, mit einer Situation umzugehen, in der vorheriger Erfolg auf dem Spiel steht, genau wie bei einem Leg, das du lange geführt hast und das plötzlich kippen kann.</p>\n<p>Achte heute in der Challenge darauf, ob du in den späten Runden anders wirfst als in den frühen. Wenn du merkst, dass du vorsichtiger wirst und die Darts kürzer werden, ist das deine Druck-Signatur aus dem letzten Training. Setz dann bewusst deine Routine und die Ausatmung ein.</p>\n<p>Ein letzter Gedanke: Halve-It eignet sich auch hervorragend für Abende mit Freunden oder im Verein. Gegen andere gespielt, kommt zum drohenden Verlust noch der Vergleich hinzu, und der Druck steigt weiter. Wer dort ruhig bleibt, nimmt diese Ruhe auch ins Ligaspiel mit.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "In der Doppel-Runde wirfst du aus Ehrgeiz auf die D20, obwohl die D16 dein Doppel ist",
     "ursache": "Wert statt Wahrscheinlichkeit entscheidet.",
     "korrektur": "Vor dem Spiel festlegen: Doppel- und Triple-Runde gehen auf dein sicherstes Feld."
    },
    {
     "bild": "Die 17 und die 19 rutschen in die Nachbarzahlen",
     "ursache": "Seitliche Ungenauigkeit auf schmalen, schräg liegenden Segmenten.",
     "korrektur": "Zielpunkt auf die Mitte des großen äußeren Single-Feldes legen, dort ist das Segment am breitesten."
    },
    {
     "bild": "Die Bull-Runde landet oberhalb des Bulls",
     "ursache": "Nach den Zahlenrunden bleibt der Arm auf Höhe der Triples.",
     "korrektur": "Vor dem ersten Bull-Dart absetzen, ausatmen und den Mittelpunkt neu fixieren."
    },
    {
     "bild": "Nach einer Halbierung wirfst du die nächsten Runden hektisch",
     "ursache": "Ärger über den Verlust, Wunsch nach schneller Wiedergutmachung.",
     "korrektur": "Nach jeder Nullrunde einmal tief ausatmen und den Stand laut sagen; dann normale Routine."
    }
   ],
   "merke": [
    "Eine Nullrunde halbiert alles – erst sichern, dann angreifen.",
    "Freie Wahl? Nimm das Ziel, das du am sichersten triffst.",
    "Jeder Zielwechsel braucht einen neuen Blick."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann je 2 Aufnahmen auf 20, 19, 18 und 17 und zum Schluss 2 Aufnahmen aufs Bull.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t69-d1",
    "titel": "Sicher treffen auf wechselnde Zahlen",
    "wie": "<p>12 Runden mit je 5 Darts: ein Dart auf die 20, einer auf die 19, einer auf die 18, einer auf die 17, einer auf das Bull. Bei den Zahlen zielst du auf das große Single-Feld. Zähle jeden Dart im richtigen Segment bzw. im Bull (25 oder 50).</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Treffer im richtigen Segment (von 60 Darts)"
    },
    "ziel": {
     "leicht": 36,
     "normal": 41,
     "schwer": 46
    },
    "tipp": "Wenn die 17 und die 19 oft in die Nachbarn rutschen, bist du seitlich ungenau – bleib auf der Mitte des großen Single-Feldes und setz vor jedem Wechsel neu an.",
    "varianten": {
     "leichter": "Nur 20, 19 und Bull im Wechsel.",
     "schwerer": "Zähle bei den Zahlen nur Triple- oder Doppeltreffer als Treffer; Ziel dann 8 / 11 / 14."
    }
   },
   {
    "id": "t69-d2",
    "titel": "Triangle: drei im selben Segment",
    "wie": "<p>Eine Aufgabe aus der Halve-It-Fassung von Paul Nicholson: 20 Aufnahmen auf die T20. Gezählt werden Aufnahmen, bei denen <b>alle drei Darts</b> im 20er-Segment stecken.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Aufnahmen mit allen drei Darts in der 20 (von 20)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn der dritte Dart regelmäßig ausbricht, prüfe deine freie Hand und dein Tempo am Ende der Aufnahme.",
    "varianten": {
     "leichter": "Ziel auf die 19 – viele Spieler streuen dort weniger in die Nachbarn.",
     "schwerer": "Nur Aufnahmen mit drei Darts in der 20 und mindestens einem Triple zählen."
    }
   },
   {
    "id": "t69-d3",
    "titel": "Doppel-Runde mit freier Wahl",
    "wie": "<p>15 Aufnahmen. Vor jeder Aufnahme sagst du laut ein Doppel an (frei wählbar, gern immer dasselbe). Gezählt werden Aufnahmen, in denen mindestens ein Dart das angesagte Doppel trifft, so wie die Doppel-Runde im Halve-It.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Aufnahmen mit Doppel-Treffer (von 15)"
    },
    "ziel": {
     "leicht": 5,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn du nach zwei Fehlwürfen in einer Aufnahme das Doppel wechselst, verlierst du den Rhythmus – bleib innerhalb der Aufnahme beim angesagten Feld.",
    "varianten": {
     "leichter": "Jedes beliebige Doppel zählt, egal welches angesagt war.",
     "schwerer": "Das Doppel wechselt nach jeder Aufnahme im Kreis: D20, D16, D10, D8, D12."
    }
   },
   {
    "id": "t69-d4",
    "titel": "Triple-Runde mit freier Wahl",
    "wie": "<p>15 Aufnahmen auf ein angesagtes Triple (T20, T19 oder T18). Gezählt werden Aufnahmen mit mindestens einem Treffer im angesagten Triple.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Aufnahmen mit Triple-Treffer (von 15)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn deine Triple-Treffer immer in der ersten Aufnahme nach dem Wechsel fehlen, nimm dir einen bewussten neuen Blick vor dem ersten Dart.",
    "varianten": {
     "leichter": "Nur T20, und jeder Triple-Treffer egal welcher Zahl zählt.",
     "schwerer": "Wechsel nach jeder Aufnahme: T20, T19, T18 im Kreis."
    }
   },
   {
    "id": "t69-d5",
    "titel": "Bull-Punkte",
    "wie": "<p>30 Darts auf das Bull mit voller Kurzroutine. Addiere die Punkte: Single-Bull 25, Bullseye 50, alles andere 0. Trage die Summe ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 1500,
     "label": "Bull-Punkte aus 30 Darts"
    },
    "ziel": {
     "leicht": 250,
     "normal": 350,
     "schwer": 450
    },
    "tipp": "Wenn die Darts in einer senkrechten Linie streuen, kommt der Fehler aus der Höhe – achte auf ein gleichmäßiges Durchschwingen.",
    "varianten": {
     "leichter": "Wirf 45 Darts und rechne die Summe auf 30 Darts um (mal 2, geteilt durch 3).",
     "schwerer": "Eine Aufnahme ganz ohne Bull-Treffer halbiert deinen Stand."
    }
   },
   {
    "id": "t69-d6",
    "titel": "Zahlenrotation 20–19–18–17",
    "wie": "<p>16 Aufnahmen. Die Zahl wechselt mit jeder Aufnahme: 20, 19, 18, 17, dann wieder 20 und so weiter. Ziel ist das Triple. Du zählst nur Punkte in der Zahl der jeweiligen Aufnahme (Single, Doppel, Triple). Trage die Summe ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Punkte aus 16 Aufnahmen"
    },
    "ziel": {
     "leicht": 650,
     "normal": 800,
     "schwer": 950
    },
    "tipp": "Wenn die 17 deutlich weniger bringt als die anderen Zahlen, liegt sie dir als untere Zahl nicht – zielt dein Kopf mit nach unten? Halte ihn ruhig.",
    "varianten": {
     "leichter": "Nur 20 und 19 im Wechsel.",
     "schwerer": "Jede Aufnahme mit weniger als 20 Punkten in der Zielzahl zieht 20 Punkte ab."
    }
   },
   {
    "id": "t69-d7",
    "titel": "65+-Aufgabe",
    "wie": "<p>Noch eine Aufgabe aus der Nicholson-Fassung: 15 Aufnahmen auf die T20. Gezählt werden Aufnahmen mit <b>65 oder mehr</b> Punkten. Ein T20 allein reicht also nicht, ein zweiter Dart muss mindestens in der 5 oder einem besseren Feld landen.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Aufnahmen mit 65+ (von 15)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn du nach einem frühen T20 mit dem dritten Dart verkrampfst, sag dir: Die Aufgabe ist schon fast erfüllt, wirf ihn wie jeden anderen.",
    "varianten": {
     "leichter": "Schwelle 60 statt 65.",
     "schwerer": "Schwelle 81."
    }
   }
  ],
  "challenge": {
   "id": "t69-c",
   "titel": "Halve-It",
   "wie": "<p>Spiele zwei komplette Durchgänge Halve-It nach den Regeln der Lektion: Start 40 Punkte, Reihenfolge 20, 19, beliebiges Doppel, 18, beliebiges Triple, 17, Bull. Nullrunde = Stand halbieren (aufrunden). Trage dein besseres Ergebnis ein.</p>",
   "eingabe": {
    "typ": "punkte",
    "label": "Bestes Halve-It-Ergebnis"
   },
   "medaillen": {
    "bronze": 180,
    "silber": 250,
    "gold": 330
   },
   "minuten": 10
  },
  "reflexion": "In welcher Runde hattest du am meisten Druck – und wie bist du damit umgegangen?",
  "hausaufgabe": "Rechne die Beispielrunde aus der Vertiefung einmal ohne Vorlage nach und erfinde eine eigene Halve-It-Aufgabe, die zu deiner Schwäche passt."
 },
 {
  "tag": 70,
  "stufe": 4,
  "titel": "Atmung und Puls unter Kontrolle",
  "fokus": "atmung",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Wenn es eng wird, beschleunigt sich der Puls, die Atmung wird flach und schnell, die Schultern gehen hoch. Das ist eine völlig normale Stressreaktion. Für eine Präzisionssportart wie Darts ist sie aber ungünstig: Muskelspannung und leichtes Zittern machen den Wurf unruhiger, und der Kopf wird hektischer. Vielleicht hast du genau das vor ein paar Tagen im Druck-Training an dir beobachtet.</p>\n<p>Die Atmung ist der einfachste Hebel, um gegenzusteuern, denn anders als den Puls kannst du sie direkt beeinflussen. Drei Techniken haben sich in der Praxis bewährt:</p>\n<ul><li><b>Ausatmen vor dem Wurf:</b> Atme ruhig ein und lass die Luft langsam ausströmen. Viele Spieler werfen am Ende der Ausatmung oder in der kurzen natürlichen Pause danach. Wichtig ist, beim langen Zielen nicht die Luft anzuhalten.</li>\n<li><b>Lange Ausatmung zwischen den Aufnahmen:</b> Auf dem Weg zum Board oder beim Pfeileziehen etwa vier Sekunden ein und sechs Sekunden aus. Eine verlängerte Ausatmung wird allgemein als beruhigend empfunden.</li>\n<li><b>Box-Atmung in Pausen:</b> vier Sekunden ein, vier halten, vier aus, vier halten, zwei bis drei Durchgänge. Gut vor einem Match oder zwischen zwei Legs.</li></ul>\n<p>Heute trainierst du zusätzlich mit <b>erhöhtem Puls</b>. Das ist ein einfacher Trick, um die körperliche Seite von Matchdruck nachzustellen: Mit ein paar Kniebeugen oder Hampelmännern bringst du den Puls nach oben und wirfst dann sofort auf Doppel. Du wirst merken, wie viel schwerer das ist, und wie sehr dir zwei bewusste Ausatmungen helfen, wieder ruhig zu werden. Mach die Übungen nur in einem Umfang, der für dich körperlich unbedenklich ist.</p>\n<p>Ehrlich gesagt: Atmung ist kein Zaubertrick, der jeden Wurf rettet, und für Darts gibt es dazu kaum eigene Studien. Aber sie ist ein Anker, den du überallhin mitnimmst, in die Liga, ins Turnier, zum entscheidenden Matchdart. Am Ende des Tages baust du sie als festen Schritt in deine Routine ein, sodass du nicht mehr daran denken musst.</p>",
   "vertiefung": [
    {
     "titel": "Was man über Atmung und Präzision weiß – und was nicht",
     "html": "<p>Die Forschung zu Atmung beim Darts ist dünn. Was es gibt, kommt aus verwandten Präzisionssportarten und sollte entsprechend vorsichtig gelesen werden.</p>\n<p>Aus dem Schießsport ist bekannt, dass der Schuss häufig in der natürlichen Atempause nach dem Ausatmen fällt. Ein Bericht über Biathlon beschreibt außerdem, dass Spitzenschützen bevorzugt zwischen zwei Herzschlägen abdrücken, und zwar eher unbewusst, als Ergebnis vieler Wiederholungen. Das stammt aus einer populärwissenschaftlichen Quelle und ist nicht für Darts untersucht.</p>\n<p>Etwas besser belegt ist ein Befund aus dem Golf: In einer Studie zum Blicktraining beim Putten (Moore und andere, 2012) ging die bessere Leistung mit einer stärkeren Verlangsamung der Herzfrequenz kurz vor der Ausführung einher. Ruhe im Körper und gute Ausführung hängen dort also zusammen.</p>\n<p>Was folgt daraus für dich? Keine Wunderformel, aber eine vernünftige Empfehlung: Wirf nach einem ruhigen Ausatmen und erzwinge kein Luftanhalten. Langes Anhalten erhöht eher die Spannung. Ob dir die Ausatmung messbar hilft, prüfst du heute selbst, indem du die Doppel in Ruhe und mit erhöhtem Puls vergleichst.</p>\n<p>Ein Vergleich, der dir bei der Einordnung hilft: Auch in anderen Präzisionssportarten wie Bogenschießen oder Golf gehört eine ruhige, kontrollierte Atmung zum Standardrepertoire. Sie ist dort Teil der Routine, nicht ein Extra-Trick für besondere Momente.</p>"
    },
    {
     "titel": "Drei Atemtechniken im Detail",
     "html": "<p><b>1. Der Ausatem-Wurf.</b> Atme vor dem Dart normal ein, dann langsam aus, und beginne die Wurfbewegung, wenn die Ausatmung zur Ruhe kommt. Achte darauf, dass sich beim Ausatmen nicht der Wurfarm mitbewegt. Wenn doch, atme etwas früher aus, noch bevor du den Dart in die Ziellinie bringst.</p>\n<p><b>2. Der Atem-Anker zwischen den Aufnahmen.</b> Vier Sekunden ein, sechs Sekunden aus. Die Zahlen sind ein Kurs-Vorschlag, kein Studienwert. Wichtig ist nur, dass die Ausatmung länger dauert als die Einatmung. Ideal ist der Weg vom Board zurück zur Linie: Darts ziehen, einatmen, zur Linie gehen, ausatmen.</p>\n<p><b>3. Die Box-Atmung.</b> Vier Sekunden ein, vier halten, vier aus, vier halten. Zwei bis drei Runden reichen. Diese Technik ist eher für Pausen gedacht, also vor dem Match, zwischen Legs oder wenn du nach einem bitteren Fehlwurf merkst, dass du aufgewühlt bist. Während einer Aufnahme ist sie zu lang.</p>\n<p>Ein Warnhinweis: Mehr ist nicht besser. Wer zu viele tiefe Atemzüge hintereinander macht, kann sich leicht schwindelig fühlen. Bleib bei ruhigen, normalen Atemzügen mit langer Ausatmung. Wenn dir unwohl wird, mach eine Pause.</p>"
    },
    {
     "titel": "Puls-Training: Matchstress im Wohnzimmer",
     "html": "<p>Im Match steigt der Puls nicht durch Bewegung, sondern durch Aufregung. Trotzdem fühlt sich ein erhöhter Puls ähnlich an: Das Herz klopft, die Hände werden unruhiger, der Atem geht schneller. Ein paar Kniebeugen vor dem Wurf sind deshalb eine einfache Möglichkeit, diese Körperlage im Training herzustellen.</p>\n<p>Das Ziel ist nicht, dich zu erschöpfen. Zehn Kniebeugen oder fünfzehn Hampelmänner reichen, um den Puls spürbar zu heben. Danach gehst du direkt an die Linie, machst zwei lange Ausatmungen und wirfst. Mit der Zeit lernst du, dass du auch mit klopfendem Herzen eine saubere Routine durchziehen kannst.</p>\n<p>Die Idee passt zu einem Befund, den du aus dem Druck-Training kennst: Wer unter milder Anspannung übt, bleibt später unter stärkerer Anspannung stabiler. Ob sich das eins zu eins auf körperliche Belastung übertragen lässt, ist nicht untersucht. Es ist eine Trainingsidee, die in der Praxis viele Spieler nutzen.</p>\n<p>Sicherheit geht vor: Wenn Kniebeugen für dich ungeeignet sind, nimm Wadenheben, Treppensteigen oder schnelles Gehen auf der Stelle. Bei Herz-Kreislauf-Beschwerden verzichte auf diesen Teil und mach die Übungen nur mit Atemfokus.</p>\n<p>Nach einigen Tagen kannst du die Belastung variieren: einmal Kniebeugen, einmal schnelles Treppensteigen, einmal eine Minute zügiges Gehen. Wichtig ist nur, dass der Puls spürbar höher ist als in Ruhe, wenn du an die Linie trittst.</p>"
    },
    {
     "titel": "Atmung fest in die Routine einbauen",
     "html": "<p>Eine Atemtechnik nützt im Match nur, wenn du nicht an sie denken musst. Deshalb bekommt sie heute einen festen Platz in deiner Routine. Ein Vorschlag, der zu dem Grundgerüst aus dieser Stufe passt:</p>\n<ol><li><b>Beim Pfeileziehen:</b> einatmen.</li><li><b>Auf dem Weg zur Linie:</b> lange ausatmen (Atem-Anker).</li><li><b>Fuß in die Marke.</b></li><li><b>Vor dem ersten Dart:</b> ein ruhiger Atemzug, beim Ausatmen Blick auf den Punkt.</li><li><b>Wurf</b> am Ende der Ausatmung.</li><li><b>Vor Dart zwei und drei:</b> kurzes Ausatmen als Teil der Kurzform.</li></ol>\n<p>Wichtig: Die Atmung darf die Routine nicht verlängern. Wenn du merkst, dass du durch die Atemschritte langsamer wirst, verlagere den Atem-Anker vollständig auf den Weg zum Board. Dort kostet er keine Zeit.</p>\n<p>Schreib die überarbeitete Routine auf deinen Routine-Zettel. In den nächsten Tagen wirst du sie in Reset-Situationen und im Match gegen den Geist brauchen.</p>\n<p>Ein Tipp für die Umsetzung: Übe die neue Reihenfolge zuerst ohne Darts, fünfmal hintereinander, als Trockenlauf an der Linie. Erst dann wirfst du. So verbindet sich der Ablauf schneller mit dem Ort, an dem du ihn brauchst, und du musst während der ersten Drills weniger nachdenken.</p>"
    },
    {
     "titel": "Selbstcheck: Hältst du die Luft an?",
     "html": "<p>Die meisten Spieler wissen nicht, wie sie beim Zielen atmen. Ein einfacher Test: Filme dich bei fünf Aufnahmen von der Seite, möglichst mit Ton. Achte auf Brustkorb und Schultern. Heben sie sich vor dem Wurf und bleiben oben, hältst du wahrscheinlich die Luft an. Hörst du ein deutliches Ausatmen nach dem Wurf, ist das ein weiteres Zeichen.</p>\n<p>Ein zweiter Test ohne Kamera: Leg beim Zielen bewusst die Aufmerksamkeit auf den Bauch. Bewegt er sich noch, oder ist alles starr? Viele merken erst dabei, wie angespannt sie sind.</p>\n<p>Luftanhalten ist nicht automatisch falsch. Manche Spieler werfen in einer kurzen Atempause sehr gut. Problematisch wird es, wenn das Anhalten lange dauert, etwa weil du über dem Doppel hängen bleibst. Dann steigt die Spannung von Sekunde zu Sekunde. Notiere dir heute nach dem Puls-Drill, wie du geatmet hast, und vergleiche mit der Ruhe-Runde.</p>\n<p>Wenn du feststellst, dass du die Luft anhältst, versuche nicht, das sofort komplett zu ändern. Beginne damit, vor jedem ersten Dart einer Aufnahme bewusst auszuatmen. Dart zwei und drei folgen nach einigen Tagen von allein.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du hältst beim Zielen auf das Doppel lange die Luft an",
     "ursache": "Konzentration wird mit Anspannung verwechselt; das Ziel „klebt“.",
     "korrektur": "Am Ende einer ruhigen Ausatmung werfen; wenn du über dem Ziel hängst, absetzen und neu beginnen."
    },
    {
     "bild": "Beim Ausatmen bewegt sich der Wurfarm mit",
     "ursache": "Die Ausatmung fällt in die Phase, in der der Dart schon in der Ziellinie ist.",
     "korrektur": "Früher ausatmen, bevor der Dart in die Ziellinie kommt; der Wurf beginnt, wenn die Atmung ruhig ist."
    },
    {
     "bild": "Nach den Kniebeugen wirfst du sofort, die Darts streuen stark",
     "ursache": "Der Puls ist hoch, und die Atmung bekommt keine Chance.",
     "korrektur": "Die zwei langen Ausatmungen sind Pflicht, auch wenn es sich zäh anfühlt."
    },
    {
     "bild": "Dir wird leicht schwindelig",
     "ursache": "Zu viele tiefe Atemzüge hintereinander.",
     "korrektur": "Normal tief atmen, nur die Ausatmung verlängern; bei Unwohlsein Pause machen."
    }
   ],
   "merke": [
    "Nicht die Luft anhalten – am Ende der Ausatmung werfen.",
    "Lange Ausatmung beruhigt, Box-Atmung für Pausen.",
    "Atmung ist ein fester Schritt deiner Routine."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Box-Atmung im Stehen (4 ein, 4 halten, 4 aus, 4 halten), dann 6 lockere Aufnahmen auf die 20 mit Ausatmung vor jedem Dart.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t70-d1",
    "titel": "Doppel im Ruhepuls",
    "wie": "<p>10 Aufnahmen auf dein Lieblingsdoppel mit voller Routine und bewusster Ausatmung vor jedem Dart. Zähle die Treffer. Das ist dein Vergleichswert für den nächsten Drill.</p>",
    "minuten": 6,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer in Ruhe (von 30 Darts)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn du beim Ausatmen den Arm mitbewegst, atme etwas früher aus – der Wurf beginnt erst, wenn die Ausatmung zur Ruhe kommt.",
    "varianten": {
     "leichter": "Wähle das Doppel, das dir heute beim Einwerfen am besten lag, und nimm dir nach jeder Aufnahme eine kurze Pause.",
     "schwerer": "Wechsel nach jeder Aufnahme zwischen D20 und D16."
    }
   },
   {
    "id": "t70-d2",
    "titel": "Doppel mit erhöhtem Puls",
    "wie": "<p>Vor jeder Aufnahme 10 Kniebeugen oder 15 Hampelmänner, dann direkt an die Linie, zwei lange Ausatmungen, dann drei Darts auf dein Lieblingsdoppel. 10 Aufnahmen. Zähle die Treffer und vergleiche mit dem Ruhewert.</p>",
    "minuten": 9,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer mit erhöhtem Puls (von 30 Darts)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 5,
     "schwer": 6
    },
    "tipp": "Wenn du nach der Belastung sofort losfeuerst, gibst du der Atmung keine Chance – die zwei Ausatmungen sind Pflicht.",
    "varianten": {
     "leichter": "Nur 5 Kniebeugen pro Aufnahme.",
     "schwerer": "Nur eine Ausatmung vor dem Wurf, und das Doppel wechselt jede Aufnahme."
    }
   },
   {
    "id": "t70-d3",
    "titel": "Atem-Anker-Checkouts 41–60",
    "wie": "<p>15 Reste zwischen 41 und 60 (zum Beispiel alle Reste von 41 bis 55). Je eine Aufnahme (3 Darts). Vor jedem einzelnen Dart atmest du bewusst aus. Zähle die Checks.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Checks aus 15 Resten"
    },
    "ziel": {
     "leicht": 3,
     "normal": 4,
     "schwer": 6
    },
    "tipp": "Wenn der Single-Dart sitzt und du beim Doppel hastig wirst, setz zwischen Dart eins und zwei bewusst einen Atem-Anker.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Rest.",
     "schwerer": "Nur zwei Darts pro Rest: Single und Doppel."
    }
   },
   {
    "id": "t70-d4",
    "titel": "Box-Atmung zwischen den Legs",
    "wie": "<p>Spiele zwei Legs 301 mit Double-Out. Vor jedem Leg und zwischen den Legs machst du drei Runden Box-Atmung. Trage die Darts des besseren Legs ein.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 301"
    },
    "ziel": {
     "leicht": 21,
     "normal": 18,
     "schwer": 15
    },
    "tipp": "Wenn das zweite Leg schlechter wird als das erste, war die Pause vermutlich zu kurz oder zu unruhig – nimm dir für die Box-Atmung wirklich Zeit.",
    "varianten": {
     "leichter": "Spiele 201.",
     "schwerer": "Spiele drei Legs und trage den Durchschnitt (aufgerundet) ein."
    }
   },
   {
    "id": "t70-d5",
    "titel": "Puls-Scoring",
    "wie": "<p>Fünf Blöcke: 15 Hampelmänner, dann zwei lange Ausatmungen, dann drei Aufnahmen auf die T20. Insgesamt 15 Aufnahmen. Addiere alle Punkte.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 2700,
     "label": "Punkte aus 15 Aufnahmen"
    },
    "ziel": {
     "leicht": 720,
     "normal": 840,
     "schwer": 960
    },
    "tipp": "Wenn die erste Aufnahme nach der Belastung immer die schlechteste ist, verlängere die Ausatmung, bevor du den ersten Dart nimmst.",
    "varianten": {
     "leichter": "Belastung nur vor jedem zweiten Block.",
     "schwerer": "Belastung vor jeder Aufnahme, dafür nur 10 Hampelmänner."
    }
   },
   {
    "id": "t70-d6",
    "titel": "Ausatmen aufs Bull",
    "wie": "<p>30 Darts auf das Bull, vor jedem Dart eine bewusste Ausatmung. Zähle Single-Bull und Bullseye.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Treffer im Bull, 25 oder 50 (von 30)"
    },
    "ziel": {
     "leicht": 9,
     "normal": 12,
     "schwer": 15
    },
    "tipp": "Wenn die Darts nach oben wandern, wirfst du zu Beginn der Ausatmung – warte, bis die Luft draußen ist.",
    "varianten": {
     "leichter": "Wirf 45 Darts und trage die beste Serie von 30 aufeinanderfolgenden Darts ein.",
     "schwerer": "Nur Bullseye (50) zählt."
    }
   },
   {
    "id": "t70-d7",
    "titel": "121 mit Atem-Anker",
    "wie": "<p>Das 121-Spiel mit 9 Darts und Banker: Start 121, Check in höchstens 9 Darts bringt dich eine Zahl höher, ein Fehlschlag zurück auf deinen Banker (die letzte Zahl, die du mit den ersten 3 Darts gecheckt hast, sonst 121). Zwischen jeder Aufnahme ein Atem-Anker: vier Sekunden ein, sechs aus.</p>\n<p>15 Minuten. Trage die höchste gecheckte Zahl ein.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Höchste gecheckte Zahl"
    },
    "ziel": {
     "leicht": 122,
     "normal": 123,
     "schwer": 125
    },
    "tipp": "Wenn du nach einem Fehlschlag sofort das nächste Finish anwirfst, nimm den Atem-Anker bewusst vor dem Neustart.",
    "varianten": {
     "leichter": "12 Darts pro Zahl.",
     "schwerer": "6 Darts pro Zahl."
    }
   }
  ],
  "challenge": {
   "id": "t70-c",
   "titel": "Puls-Leg",
   "wie": "<p>Spiele zwei Legs 301 mit Double-Out. Vor jeder Aufnahme, in der du ein Doppel werfen kannst (Rest 2–40 gerade oder 50, oder ein Finish mit dieser Aufnahme), machst du 10 Kniebeugen und zwei lange Ausatmungen. Trage die Darts des besseren Legs ein.</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts im besseren Puls-Leg 301"
   },
   "medaillen": {
    "bronze": 24,
    "silber": 20,
    "gold": 16
   },
   "minuten": 12
  },
  "reflexion": "Wie groß war der Unterschied zwischen deinem Ruhewert und dem Wert mit erhöhtem Puls – und hat die Ausatmung spürbar geholfen?",
  "hausaufgabe": "Übe zweimal täglich für eine Minute den Atem-Anker (4 Sekunden ein, 6 aus) im Alltag, zum Beispiel an einer roten Ampel oder vor dem Einschlafen."
 },
 {
  "tag": 71,
  "stufe": 4,
  "titel": "Halbzeit-Benchmark: Wo stehst du?",
  "fokus": "match",
  "minuten": 60,
  "test": false,
  "lektion": {
   "html": "<p>Du hast die erste Hälfte von Stufe 4 hinter dir. Plan B, das T20-Muster, Zufalls-Checkouts, die großen Finishes, deine matchfeste Routine, dein Matchrhythmus, Druck-Training, Frustration, Halve-It und die Atmung: In zehn Trainingstagen ist viel zusammengekommen. Heute hältst du an und misst, was davon schon wirkt.</p>\n<p>Dafür wiederholst du vier Tests aus den letzten Tagen, und zwar <b>genau so wie beim ersten Mal</b>: Catch 20 mit den Resten 61 bis 80 vom ersten Tag dieser Stufe, den Bull-Test mit 30 Darts, die 15 Aufnahmen mit 60 oder mehr Punkten vom Routine-Tag und die Muss-Treffer-Leiter aus dem Druck-Training. Dazu kommen zwei Legs 501 als Zwischenstand auf dem Weg zum Meilenstein und als Challenge ein Klassiker, den du aus früheren Stufen kennst: 100 Darts auf die 20.</p>\n<p>Warum ein Benchmark-Tag mitten in der Stufe? Weil gutes Training einem einfachen Kreislauf folgt: <b>testen, gezielt üben, wieder testen.</b> Ohne Messung weißt du nicht, ob deine Übungen wirken oder ob du an der falschen Stelle arbeitest. Und ohne Vergleichswert fühlt sich Fortschritt oft kleiner an, als er ist.</p>\n<p>Damit der Vergleich ehrlich ist, gelten drei Regeln:</p>\n<ul><li><b>Gleiche Bedingungen:</b> gleiche Übung, gleiche Zählweise, gleiches Aufwärmen wie beim ersten Mal.</li>\n<li><b>Kein Wiederholen:</b> Jeder Test wird einmal gespielt. Ein schlechter Durchgang gehört genauso zu deinem Bild wie ein guter.</li>\n<li><b>Alles notieren:</b> Schreib die alten Werte neben die neuen, bevor du anfängst. Dann siehst du die Entwicklung sofort.</li></ul>\n<p>Erwarte keine Sprünge in allen Disziplinen. Nach zehn Tagen ist es normal, dass sich zwei Werte verbessern, einer gleich bleibt und einer sogar leicht schlechter ist. Einzelne Durchgänge schwanken stark, besonders bei Doppeln und beim Bull. Wichtiger als jede einzelne Zahl ist das Muster: Wo hast du dich bewegt, wo nicht?</p>\n<p>Genau dieses Muster nutzt du am Ende des Tages. In der Übung „Gezielte Nacharbeit“ suchst du dir die Disziplin aus, die am wenigsten Fortschritt zeigt, und gibst ihr eine eigene Einheit. Diese Schwäche nimmst du in die zweite Hälfte der Stufe mit, in der es um das ganze Board, Fehler, Matchdarts und schließlich echte Matches gegen den Geist geht. Wer jetzt weiß, wo er steht, kann diese Tage gezielt nutzen.</p>",
   "vertiefung": [
    {
     "titel": "Testen, üben, wieder testen: das Prinzip dahinter",
     "html": "<p>Der Kreislauf aus Test, gezieltem Training und erneutem Test ist im Darts keine Erfindung dieses Kurses. Ein Trainingsplan nach Anton Pein, den ein deutscher Darts-Händler veröffentlicht hat, ist genau so aufgebaut: Am ersten Tag ein Leistungstest, danach mehrere Tage gezieltes Training der schwachen Felder, am Ende der gleiche Test noch einmal. Der Test bestimmt also, was trainiert wird.</p>\n<p>Auch die Forschung zum gezielten Üben stützt diese Idee. Eine Untersuchung mit Profi- und Amateur-Dartspielern (Duffy, Baluch und Ericsson, 2004) fand, dass die Stunden gezielten Alleintrainings deutlich mit dem Average zusammenhingen, die Stunden im Wettkampf dagegen nicht. Zu den Merkmalen guten Übens zählen ein klares Ziel, sofortige Rückmeldung und Aufgaben, die an der Leistungsgrenze liegen. Ein Benchmark liefert genau die Rückmeldung, die dir sagt, wo diese Grenze gerade verläuft.</p>\n<p>Die Akademie arbeitet im Großen nach demselben Prinzip: Einstufungstest, Training, Stufentest. Heute wendest du es im Kleinen an, mitten in der Stufe. Der Vorteil: Du musst nicht bis zum Stufentest warten, um zu erfahren, ob du an der richtigen Stelle arbeitest. Und du hast noch neun Trainingstage Zeit, um gezielt nachzulegen.</p>"
    },
    {
     "titel": "Wie viel Schwankung ist normal?",
     "html": "<p>Bevor du deine neuen Werte bewertest, ein ehrlicher Blick auf die Statistik. Kleine Stichproben schwanken stark, und viele Darts-Tests sind kleine Stichproben.</p>\n<p>Ein Beispiel aus unserer Recherche: Wer mit einer echten Doppelquote von 20 Prozent auf fünf Darts wirft, trifft in einem Drittel der Fälle gar nicht, in vier von zehn Fällen einmal und in einem von fünf Fällen zweimal. Dasselbe Können führt also zu ganz unterschiedlichen Ergebnissen. Mit 30 Darts wird das Bild deutlich stabiler, aber auch dann liegen zwischen einem guten und einem schwachen Durchgang schnell drei oder vier Treffer.</p>\n<p>Für deinen Benchmark heißt das:</p>\n<ul><li>Eine Verbesserung um einen Treffer beim Bull-Test ist erfreulich, aber noch kein Beweis.</li>\n<li>Ein Rückgang um einen Treffer ist kein Rückschritt, sondern wahrscheinlich normale Schwankung.</li>\n<li>Aussagekräftig sind <b>deutliche</b> Unterschiede oder Entwicklungen, die du über mehrere Tests hinweg siehst.</li></ul>\n<p>Deshalb vergleichst du nicht nur mit dem ersten Wert, sondern auch mit dem, was du an den Tagen dazwischen in ähnlichen Übungen erreicht hast. Ein Bild aus vielen Zahlen ist ehrlicher als eine einzelne Zahl. Am Stufentest kommt dann der dritte Messpunkt dazu, etwa bei Catch 20, und die Entwicklung wird noch klarer.</p>"
    },
    {
     "titel": "Deine Benchmark-Tabelle",
     "html": "<p>Lege dir für heute eine einfache Tabelle an, auf Papier oder im Handy. Pro Test eine Zeile, vier Spalten:</p>\n<ol><li><b>Test:</b> zum Beispiel „Catch 20 (61–80)“.</li><li><b>Erster Wert:</b> dein Ergebnis vom ersten Durchgang in dieser Stufe.</li><li><b>Heute:</b> dein neues Ergebnis.</li><li><b>Tendenz:</b> ein Pfeil nach oben, unten oder zur Seite.</li></ol>\n<p>Für die 100 Darts auf die 20 nimmst du als ersten Wert dein Ergebnis aus der letzten Stufe, in der du sie gespielt hast. Bist du erst in dieser Stufe eingestiegen, ist heute dein erster Wert. Für die zwei Legs 501 gibt es noch keinen direkten Vergleich in dieser Stufe. Nimm deine besten Legs aus den Übungen der letzten Tage als groben Anhaltspunkt und notiere den heutigen Schnitt als Startwert für die Matches gegen den Geist und den Stufentest.</p>\n<p>Fülle die Spalte „Tendenz“ erst aus, wenn alle Tests gespielt sind. So beeinflusst ein schwacher Test nicht deine Stimmung für den nächsten. Danach schaust du auf das Gesamtbild und beantwortest eine Frage: Welche Disziplin hat sich am wenigsten bewegt?</p>\n<p>Ein Tipp für die Zeit nach dem Kurs: Drei Zahlen sind genug, um die Entwicklung über Wochen zu verfolgen, nämlich Doppelquote, Punkte auf 100 Darts und Darts pro Leg. Mit deiner heutigen Tabelle hast du alle drei, und du kannst sie in den nächsten Wochen einfach fortschreiben.</p>"
    },
    {
     "titel": "Prozessziele statt Ergebnisdruck",
     "html": "<p>Ein Benchmark-Tag hat eine Tücke: Er verführt dazu, jede Zahl als Prüfung zu sehen. Wer mit dem Gedanken „heute muss ich besser sein“ an die Linie geht, wirft oft verkrampfter als im normalen Training.</p>\n<p>Der Ex-Profi Paul Nicholson hat dazu in einer Kolumne über den Average einen interessanten Gedanken formuliert. Sinngemäß: Der Average sei für Fans und Analysen nützlich, für das eigene Training aber oft eher schädlich. Spieler sollten auf gewonnene Legs und Matches schauen, der Average steige mit Training und Siegen von allein. Er beschreibt außerdem, dass Spieler in der Nähe eines Meilensteins, etwa beim ersten 90er-Schnitt, verkrampfen.</p>\n<p>Übertragen auf heute heißt das: Die Zahlen sind ein Messinstrument, kein Urteil. Dein Ziel für jeden Test ist ein <b>Prozessziel</b>: volle Routine bei jedem Dart, Atem-Anker vor den Doppeln, Plan A und Plan B vor jedem Finish. Das kannst du immer erreichen, egal wie die Darts fallen.</p>\n<p>Wenn du am Ende des Tages sagen kannst, dass du jeden Test mit deiner Routine gespielt hast, ist der Benchmark gelungen, auch wenn eine Zahl schlechter ist als beim ersten Mal. Du hast dann ehrliche Daten und weißt, woran du arbeiten wirst. Mehr kann ein Benchmark nicht leisten.</p>"
    },
    {
     "titel": "Selbstanalyse: welche Schwäche zuerst?",
     "html": "<p>Nach dem Benchmark musst du dich entscheiden, wo du in den nächsten Tagen zusätzlich ansetzt. Eine einfache Zuordnung hilft:</p>\n<ul><li><b>Catch 20 schwach, aber Doppel und Bull okay:</b> Dir fehlen eher Wege und Triples für die Finishes. Nacharbeit: Zufalls-Reste ansagen und spielen, Plan-B-Heft wiederholen.</li>\n<li><b>Muss-Treffer-Leiter und Bull schwach:</b> Präzision unter Druck auf kleinen Zielen. Nacharbeit: Doppel mit Konsequenz, Atem-Anker vor jedem Doppel.</li>\n<li><b>60+-Aufnahmen und 100 Darts schwach:</b> Scoring-Konstanz. Nacharbeit: Aufnahmen auf die T20 mit voller Routine und Gruppen-Blick.</li>\n<li><b>Legs langsam, Einzeltests aber gut:</b> Die Teile sind da, die Verbindung fehlt. Nacharbeit: Stellen und Rechnen im Leg, Bogeys vermeiden.</li></ul>\n<p>Wähle <b>eine</b> Schwäche, nicht drei. Wer an allem gleichzeitig arbeitet, arbeitet an nichts richtig. Für die gewählte Schwäche reservierst du in den nächsten Tagen zusätzlich zum Tagesplan einen kleinen Block, zum Beispiel zehn Minuten zu Beginn oder am Ende jeder Einheit.</p>\n<p>Die Akademie berücksichtigt deine Ergebnisse ebenfalls: Wenn du Zielwerte mehrfach verfehlst, schlägt sie dir Wiederholungen oder Schwächen-Module vor. Deine eigene Entscheidung ist trotzdem wertvoll, denn du kennst Details, die in keiner Zahl stehen: etwa, dass du beim Bull-Test müde warst oder bei der Leiter an einem bestimmten Doppel immer hängen bleibst.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du spielst einen schwachen Test gleich noch einmal, bis die Zahl passt",
     "ursache": "Der Wunsch nach einer guten Zahl ist stärker als der nach einer ehrlichen.",
     "korrektur": "Jeder Test einmal, ohne Wiederholung. Ein schlechter Durchgang ist Information, keine Niederlage."
    },
    {
     "bild": "Nach einem schlechten Test spielst du alle weiteren verkrampft",
     "ursache": "Du bewertest während des Benchmarks statt danach.",
     "korrektur": "Werte erst eintragen, Tendenz erst am Ende ausfüllen. Zwischen den Tests einmal lang ausatmen."
    },
    {
     "bild": "Die Bedingungen sind anders als beim ersten Mal",
     "ursache": "Anderes Aufwärmen, andere Reihenfolge oder andere Zählweise.",
     "korrektur": "Lies vor jedem Test kurz die Regeln vom ersten Mal nach und halte sie exakt ein."
    },
    {
     "bild": "Du willst nach dem Benchmark alle Schwächen gleichzeitig angehen",
     "ursache": "Jede schwache Zahl wirkt dringend.",
     "korrektur": "Wähle eine Schwäche für die nächsten Tage. Die anderen kommen später an die Reihe."
    }
   ],
   "merke": [
    "Testen, gezielt üben, wieder testen.",
    "Gleiche Bedingungen, kein Wiederholen, alles notieren.",
    "Eine Schwäche auswählen und gezielt nacharbeiten."
   ]
  },
  "aufwaermen": {
   "text": "Dasselbe Aufwärmen wie am ersten Tag dieser Stufe: 2 Minuten Schultern und Handgelenke lockern, 6 Aufnahmen locker auf die T20, dann je 6 Darts auf D20, D16, D10 und D8 mit voller Routine.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t71-d1",
    "titel": "Benchmark: Catch 20 (61–80)",
    "wie": "<p>Genau wie am ersten Tag dieser Stufe: die Reste von 61 bis 80 der Reihe nach, jeden mit höchstens 6 Darts (zwei Aufnahmen), Double-Out. Punkte: Check mit 2 Darts = 3, mit 3 Darts = 2, mit 4 bis 6 Darts = 1, nicht geschafft = 0. Vor jedem Rest Plan A und Plan B.</p>\n<p>Trage die Punkte ein und schreib deinen ersten Wert daneben.</p>",
    "minuten": 15,
    "prio": 1,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Catch-Punkte 61–80"
    },
    "ziel": {
     "leicht": 10,
     "normal": 13,
     "schwer": 17
    },
    "tipp": "Wenn du viele Reste erst mit der zweiten Aufnahme checkst, liegt die Reserve im ersten Dart – nimm dir für das Triple die volle Routine.",
    "varianten": {
     "leichter": "Erlaube dir 9 Darts pro Rest und zähle nur Checks.",
     "schwerer": "Nur 3 Darts pro Rest; Check mit 2 Darts = 3, mit 3 Darts = 2 Punkte."
    }
   },
   {
    "id": "t71-d2",
    "titel": "Benchmark: Bull-Test (30 Darts)",
    "wie": "<p>Wie im Bull-Test vom zweiten Tag dieser Stufe: 30 Darts auf das Bull, volle Routine vor jedem Dart. Gezählt wird nur das Bullseye (50).</p>\n<p>Zur Einordnung die verbreitete Staffel aus einem Händler-Ratgeber: 1 Treffer Anfänger, 2 Kneipenspieler, 3 Superliga, 5 County, 8 Profi.</p>",
    "minuten": 6,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Bullseye-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 4
    },
    "tipp": "Wenn die Darts über dem Bull landen, nimmst du die Höhe der T20 mit – fixiere vor jedem Dart bewusst den Mittelpunkt.",
    "varianten": {
     "leichter": "Zähle Single-Bull und Bullseye zusammen; Ziel dann 10 / 12 / 15.",
     "schwerer": "Werte 45 Darts und vergleiche die erste mit der zweiten Hälfte."
    }
   },
   {
    "id": "t71-d3",
    "titel": "Benchmark: 15 Aufnahmen 60+",
    "wie": "<p>Wie die Challenge vom Routine-Tag: 15 Aufnahmen auf die T20 mit voller Routine. Zähle die Aufnahmen mit 60 oder mehr Punkten. Achte besonders darauf, dass die letzten drei Aufnahmen genauso sauber ablaufen wie die erste.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Aufnahmen mit 60+ (von 15)"
    },
    "ziel": {
     "leicht": 5,
     "normal": 7,
     "schwer": 9
    },
    "tipp": "Wenn die 60er vor allem am Anfang fallen und später nachlassen, prüfe deine Routine-Dauer: Sie wird gegen Ende oft kürzer.",
    "varianten": {
     "leichter": "Zähle Aufnahmen mit 41 oder mehr Punkten.",
     "schwerer": "Zähle Aufnahmen mit 80 oder mehr Punkten."
    }
   },
   {
    "id": "t71-d4",
    "titel": "Benchmark: Muss-Treffer-Leiter",
    "wie": "<p>Wie die Challenge aus dem Druck-Training: die Doppel D1 bis D20 der Reihe nach, pro Doppel nur eine Aufnahme (3 Darts). Triffst du, geht es zum nächsten Doppel, verfehlst du, ist die Leiter zu Ende. Fünf Versuche, der beste zählt.</p>\n<p>Trage die Anzahl der getroffenen Doppel in Folge ein.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 20,
     "label": "Doppel in Folge (bester von 5 Versuchen)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 5
    },
    "tipp": "Wenn die Leiter fast immer an D1 oder D3 scheitert, sind das keine Zufälle – genau diese kleinen Doppel gehören in deine Nacharbeit.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Doppel.",
     "schwerer": "Nur zwei Darts pro Doppel."
    }
   },
   {
    "id": "t71-d5",
    "titel": "Zwischenstand: zwei Legs 501",
    "wie": "<p>Spiele zwei Legs 501 mit Double-Out am Stück, mit voller Routine. Notiere pro Leg die geworfenen Darts (bei einem Bust zählen alle drei Darts der Aufnahme). Bilde den Durchschnitt und runde auf.</p>\n<p>Das ist dein Zwischenstand auf dem Weg zum Meilenstein: drei Legs im Schnitt in höchstens 27 Darts.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "darts",
     "label": "Darts pro Leg im Schnitt (2 Legs, aufgerundet)"
    },
    "ziel": {
     "leicht": 33,
     "normal": 30,
     "schwer": 27
    },
    "tipp": "Wenn ein Leg völlig misslingt, spiel es trotzdem zu Ende und notiere es ehrlich – der Zwischenstand soll dein echtes Bild zeigen.",
    "varianten": {
     "leichter": "Zwei Legs 301; Ziel dann 21 / 19 / 17.",
     "schwerer": "Drei Legs am Stück wie im Stufentest."
    }
   },
   {
    "id": "t71-d6",
    "titel": "Gezielte Nacharbeit",
    "wie": "<p>Wähle anhand deiner Benchmark-Tabelle die Disziplin mit dem geringsten Fortschritt und wirf dafür 60 Darts. Vorschläge: für Catch 20 zwanzig Zufallsreste zwischen 61 und 80 mit je einer Aufnahme; für Bull und Leiter 60 Darts abwechselnd auf Bull und dein schwächstes Doppel; für die 60er 20 Aufnahmen auf die T20 mit Gruppen-Blick; für die Legs fünfmal von 170 bis zum Check.</p>\n<p>Hake die Übung ab und notiere, was dir aufgefallen ist.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "erledigt",
     "label": "60 Darts Nacharbeit erledigt"
    },
    "tipp": "Wenn du dich nicht entscheiden kannst, nimm die Disziplin, bei der du am stärksten gezögert hast – nicht die mit der schlechtesten Zahl.",
    "varianten": {
     "leichter": "30 Darts statt 60.",
     "schwerer": "90 Darts, aufgeteilt auf drei Blöcke mit kurzer Pause."
    }
   },
   {
    "id": "t71-d7",
    "titel": "Benchmark: Plan-B-Karten",
    "wie": "<p>Wie am ersten Tag dieser Stufe: die Reste 80, 81, 84, 87, 92, 94, 96, 97, 98 und 100 auf zehn Zettel. Zieh einen Zettel, sag Plan A und Plan B laut, wirf den ersten Dart bewusst in die Single der Triple-Zahl deines Wegs und spiel mit den zwei restlichen Darts den tatsächlichen Rest. Zwei Durchgänge = 20 Karten.</p>\n<p>Punkte: Check = 3, direkt checkbarer Rest (gerade bis 40 oder 50) = 1.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Plan-B-Punkte aus 20 Karten"
    },
    "ziel": {
     "leicht": 6,
     "normal": 9,
     "schwer": 12
    },
    "tipp": "Wenn die Ansage inzwischen ohne Nachdenken kommt, hat sich dein Plan-B-Heft schon gelohnt – auch wenn die Punkte noch schwanken.",
    "varianten": {
     "leichter": "Ein Durchgang mit 10 Karten, Ziel halbieren.",
     "schwerer": "Verdeckte Karten und höchstens zwei Sekunden für die Ansage."
    }
   }
  ],
  "challenge": {
   "id": "t71-c",
   "titel": "100 Darts auf die 20",
   "wie": "<p>Ein Klassiker, den du aus früheren Stufen kennst: 100 Darts auf die 20, gezielt auf die T20. Wertung: Single 20 = 1, Doppel 20 = 2, Triple 20 = 3 Punkte, alles andere 0.</p>\n<p>Zur Orientierung nennen deutschsprachige Ratgeber 70 bis 80 Punkte als realistisches Startziel für Anfänger, 100 als anspruchsvoll und 120 als hohe Hürde für langjährige Freizeitspieler. Vergleiche mit deinem Wert aus der letzten Stufe, falls du einen hast.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 300,
    "label": "Punkte aus 100 Darts (1-2-3-Wertung)"
   },
   "medaillen": {
    "bronze": 90,
    "silber": 100,
    "gold": 115
   },
   "minuten": 15
  },
  "reflexion": "Welche Disziplin hat sich in der ersten Hälfte dieser Stufe am meisten bewegt – und welche Schwäche nimmst du dir für die zweite Hälfte vor?",
  "hausaufgabe": "Häng deine Benchmark-Tabelle neben das Board und schreib die gewählte Schwäche groß darunter. Plane für die nächsten Tage je zehn Minuten Nacharbeit ein."
 },
 {
  "tag": 72,
  "stufe": 4,
  "titel": "Shanghai: Präzision über das ganze Board",
  "fokus": "zielen",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Im 501 wirfst du die meiste Zeit auf T20, T19 und dein Lieblingsdoppel. Doch Finishes verlangen auch andere Ziele: die T17 bei 91, die T14 bei 74, die T13 bei 71, die D7 nach einem Fehlwurf. Wer nur die 20 kennt, gerät bei ungewohnten Zielen ins Wanken, und das oft genau dann, wenn es um das Leg geht.</p>\n<p><b>Shanghai</b> ist das klassische Spiel, um das ganze Board zu trainieren. Die Regeln: Du spielst die Zahlen 1 bis 20 der Reihe nach, pro Zahl eine Aufnahme mit drei Darts. Gezählt wird nur die Zahl der jeweiligen Runde: Single = einfacher Wert, Doppel = doppelter, Triple = dreifacher Wert. In Runde 7 bringt eine T7 also 21 Punkte. Triffst du in einer Runde Single, Doppel und Triple derselben Zahl, ist das ein <b>Shanghai</b>. Im Spiel gegeneinander gewinnt ein Shanghai sofort, im Solo-Training dieses Kurses gibt es dafür 100 Bonuspunkte.</p>\n<p><b>Was du dabei lernst:</b></p>\n<ul><li><b>Jedes Segment hat seinen eigenen Winkel.</b> Die 3 und die 17 unten verlangen eine andere Flugbahn als die 20 oben. Bei der 6 und der 11 an den Seiten liegen Doppel- und Triplefeld fast senkrecht: Dort entscheidet die Seitengenauigkeit über das Feld, die Höhe über das Segment.</li>\n<li><b>Zielwechsel nach jeder Aufnahme.</b> Wie im Match stellst du dich ständig neu ein, ohne Einwerfphase.</li>\n<li><b>Risiko und Sicherheit.</b> Wer immer auf das Triple zielt, punktet höher, riskiert aber Fehlwürfe in die Nachbarn. Wer auf die Single geht, sammelt sicher. Probier heute beides und vergleiche.</li></ul>\n<p>Viele Spieler empfinden eine Board-Seite als ungewohnter als die andere. Welche, hängt von Wurfhand, Stand und Armführung ab. Bei Linkshändern ist es oft gespiegelt.</p>\n<p>Notiere dir heute nach jedem Spiel die drei Zahlen, die dir am schwersten fielen. Das sind wertvolle Zusatzziele, besonders wenn sie in deinen Finish-Wegen vorkommen. Zum Schluss spielst du wieder die <b>JDC Challenge</b> aus Stufe 3, einen Leistungstest, mit dem du dich über Farbgrade einordnen kannst.</p>",
   "vertiefung": [
    {
     "titel": "Geometrie des Boards: warum die Seiten anders sind",
     "html": "<p>Ein paar Maße der Standardscheibe erklären, warum sich manche Zahlen schwerer anfühlen. Der Triple-Ring liegt zwischen 99 und 107 Millimetern vom Mittelpunkt, ist also nur 8 Millimeter tief. Der Doppel-Ring liegt zwischen 162 und 170 Millimetern, ebenfalls 8 Millimeter tief. Die Breite eines Segments wächst nach außen: Auf Höhe des Triple-Rings ist es gut 3 Zentimeter breit, auf Höhe des Doppel-Rings gut 5 Zentimeter.</p>\n<p>Daraus folgt: Für ein Triple musst du in einer Richtung auf etwa 4 Millimeter genau sein, in der anderen auf etwa 1,5 Zentimeter. Welche Richtung welche ist, hängt von der Lage der Zahl ab.</p>\n<ul><li><b>Oben und unten (20, 3):</b> Die Höhe entscheidet über das Feld, die Seite über das Segment.</li>\n<li><b>Rechts und links (6, 11):</b> Genau umgekehrt. Hier entscheidet die Seitengenauigkeit über das Feld, die Höhe über das Segment.</li></ul>\n<p>Viele Spieler streuen in der Höhe stärker als zur Seite; ein Statistiker-Team, das eigene Würfe vermessen hat, fand dieses Muster zum Beispiel bei einem der Autoren. Für solche Spieler können die Triples an den Seiten etwas leichter sein, als sie aussehen, weil die Höhenstreuung dort nur über das Segment entscheidet. Bei der 20 und der 3 ist es umgekehrt. Prüfe heute im Triple-Rundgang, ob das auch bei dir so ist.</p>"
    },
    {
     "titel": "Ungewohnte Ziele in deinen Finish-Wegen",
     "html": "<p>Shanghai ist kein Selbstzweck. Fast jede Zahl auf dem Board taucht in einem Standardweg auf. Ein paar Beispiele aus dem Bereich bis 100:</p>\n<ul><li>91 = T17 D20 · 87 = T17 D18 · 75 = T17 D12 · 67 = T17 D8</li>\n<li>74 = T14 D16 · 71 = T13 D16 · 79 = T13 D20 · 63 = T13 D12</li>\n<li>69 = T15 D12 · 85 = T15 D20 · 62 = T10 D16 · 66 = T10 D18</li></ul>\n<p>Und bei ungeraden Resten unter 40 brauchst du kleine Singles für den Setup-Dart: 39 = 7 D16, 37 = 5 D16, 23 = 7 D8, 21 = 5 D8.</p>\n<p>Wenn dir eine dieser Zahlen im Shanghai schwerfällt, hast du zwei Möglichkeiten. Entweder du trainierst sie gezielt, wie heute im Schwächen-Nachschlag. Oder du wählst für die betroffenen Reste bewusst einen anderen Weg. Bei 69 geht statt T15 D12 auch T19 D6, bei 87 statt T17 D18 auch T19 D15. Beide Lösungen sind legitim. Wichtig ist, dass du die Entscheidung vor dem Match triffst und nicht am Board.</p>"
    },
    {
     "titel": "Shanghai, JDC Challenge und die Farbgrade",
     "html": "<p>Neben dem klassischen Shanghai gibt es einen Leistungstest, der Shanghai-Runden mit Doppeln kombiniert: die <b>JDC Challenge</b>, entwickelt im Umfeld der Junior Darts Corporation. Sie hat drei Teile mit zusammen 57 Darts:</p>\n<ol><li><b>Shanghai 10–15:</b> je drei Darts auf 10, 11, 12, 13, 14, 15. Punkte nach Feldwert, ein Shanghai bringt 100 Bonus.</li>\n<li><b>Doppel-Runde:</b> je <b>ein</b> Dart auf D1 bis D20, dann ein Dart auf das Bull. Jedes getroffene Doppel bringt 50 Punkte, das Bullseye 100. Das Single-Bull zählt in diesem Kurs nicht.</li>\n<li><b>Shanghai 15–20:</b> wie Teil 1, je drei Darts auf 15 bis 20. Die 15 kommt also zweimal vor.</li></ol>\n<p>Für die Gesamtpunkte gibt es Farbgrade, die auf den JDC-Gründer Steve Brown zurückgehen: Weiß 0–149, Lila 150–299, Gelb 300–449, Grün 450–599, Blau 600–699, Rot 700–849, Schwarz 850–1.249, Gold ab 1.250. Gedacht sind sie für den Monatsdurchschnitt; eine Trainingsplattform empfiehlt dafür mindestens zehn Durchgänge im Monat.</p>\n<p>Ein einzelner Durchgang schwankt stark, weil die Shanghai-Boni große Sprünge erzeugen. Sieh dein heutiges Ergebnis deshalb als ersten Messpunkt, nicht als Urteil.</p>"
    },
    {
     "titel": "Deine Schwächen-Karte",
     "html": "<p>Nach einer Runde Shanghai hast du 20 kleine Messwerte, einen pro Zahl. Einzeln sagen sie wenig, weil drei Darts zu wenig sind. Über mehrere Runden ergibt sich aber ein klares Bild. Führe dafür eine einfache Strichliste: Pro Zahl notierst du nach jedem Shanghai die Punkte. Nach drei bis fünf Runden siehst du, welche Zahlen dauerhaft unter deinem Schnitt liegen.</p>\n<p>Typische Muster und was sie bedeuten können:</p>\n<ul><li><b>Die untere Hälfte schwächelt</b> (3, 17, 19, 7, 2): Oft senkt sich der Kopf mit, oder der Ellenbogen sackt beim tieferen Ziel ab.</li>\n<li><b>Eine Seite schwächelt:</b> Stand oder Körperausrichtung passt nicht zu dieser Wurfrichtung. Ein paar Zentimeter Verschiebung an der Linie können helfen.</li>\n<li><b>Einzelne Zahlen schwächeln:</b> meist schlicht fehlende Gewohnheit. Diese Zahlen kommen in den Schwächen-Nachschlag.</li></ul>\n<p>Ändere aufgrund einer Runde nichts an der Technik. Erst wenn sich ein Muster über mehrere Tage bestätigt, lohnt eine Anpassung, und dann immer nur eine auf einmal.</p>\n<p>Hilfreich ist auch ein Blick auf die Art der Fehlwürfe. Landen die Darts bei einer schwachen Zahl im richtigen Segment, aber nie im Triple, ist das eine Frage der Feinjustierung und braucht schlicht Wiederholungen. Landen sie in den Nachbarsegmenten, stimmt die Richtung nicht, und dann lohnt der Blick auf Stand und Ausrichtung.</p>"
    },
    {
     "titel": "Triple oder Single: die Risiko-Frage im Shanghai",
     "html": "<p>Im Shanghai stellt sich bei jeder Zahl dieselbe Frage: Zielst du auf das Triple oder auf das große Single-Feld? Das Triple bringt bei einem Treffer das Dreifache, liegt aber näher an den Nachbarfeldern, weil das Segment dort schmaler ist. Das große Single-Feld ist breiter und sicherer.</p>\n<p>Nach dem Streumodell aus unserer Recherche lohnt sich das Triple für die meisten Spieler deines Niveaus trotzdem, weil ein Fehlwurf nach oben oder unten meist noch in der Single derselben Zahl landet. Seitliche Fehlwürfe kosten in beiden Fällen.</p>\n<p>Spiele heute zur Probe ein Shanghai 1–7 komplett auf die Singles und eines komplett auf die Triples. Vergleiche die Punkte. Das Ergebnis ist deine persönliche Antwort, und sie überträgt sich direkt auf das Match: Wer das Triple sicher genug trifft, geht bei Finishes wie 91 oder 74 selbstbewusst auf den Triple-Weg.</p>\n<p>Eine Ausnahme gibt es in den letzten Runden: Wenn du im Shanghai gegen einen Partner spielst und knapp führst, kann die sichere Single klüger sein, genauso wie du im Halve-It bei hohem Stand auf Sicherheit spielst. Die Frage „Wie viel steht auf dem Spiel?“ entscheidet mit, nicht nur die Trefferquote.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Bei den Seitenzahlen 6 und 11 rutschen die Darts ins Nachbarsegment",
     "ursache": "Die Höhe stimmt nicht; an den Seiten entscheidet sie über das Segment.",
     "korrektur": "Bewusst auf die Mitte des Segments in der Höhe zielen und den Kopf ruhig halten."
    },
    {
     "bild": "Die unteren Zahlen (3, 17, 19) landen zu tief",
     "ursache": "Kopf und Oberkörper wandern mit nach unten, der Ellenbogen sackt ab.",
     "korrektur": "Kopf ruhig halten, nur die Augen bewegen; Arm wie gewohnt durchschwingen."
    },
    {
     "bild": "Nach jedem Zielwechsel ist der erste Dart der schlechteste",
     "ursache": "Kein neuer Blick, der Körper ist noch auf das alte Ziel eingestellt.",
     "korrektur": "Vor jedem neuen Ziel absetzen, den Punkt bewusst fixieren, dann die volle Routine."
    },
    {
     "bild": "Du wechselst innerhalb einer Runde zwischen Triple und Single hin und her",
     "ursache": "Unsicherheit über die Strategie.",
     "korrektur": "Vor dem Spiel festlegen: Triple als Standard, Single nur bei Zahlen, die du als schwach notiert hast."
    }
   ],
   "merke": [
    "Jedes Segment hat seinen eigenen Winkel.",
    "An den Seiten: seitlich genau fürs Feld, in der Höhe genau fürs Segment.",
    "Notiere deine schwächsten Zahlen – sie stecken in deinen Finish-Wegen."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann einmal Around the Clock 1–20 auf die Singles, locker und ohne Zeitdruck (jede Zahl ein Dart, Fehlwürfe einfach weiter).",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t72-d1",
    "titel": "Triple-Rundgang",
    "wie": "<p>60 Darts: je ein Dart auf die Triples von 1 bis 20, dann von 20 zurück bis 1, dann noch einmal von 1 bis 20. Zähle alle Darts im richtigen Segment (Single, Doppel oder Triple der Zahl).</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Darts im richtigen Segment (von 60)"
    },
    "ziel": {
     "leicht": 36,
     "normal": 41,
     "schwer": 46
    },
    "tipp": "Wenn Darts bei den seitlichen Zahlen ins Nachbarsegment rutschen, stimmt die Höhe nicht – das Segment ist dort ein schmaler Keil, ziele auf seine Mitte.",
    "varianten": {
     "leichter": "Nur zwei Durchgänge (40 Darts); Ziel dann 24 / 27 / 31.",
     "schwerer": "Zähle nur Treffer im Triple; Ziel dann 7 / 9 / 12."
    }
   },
   {
    "id": "t72-d2",
    "titel": "JDC Challenge",
    "wie": "<p>Spiele die JDC Challenge nach den Regeln aus der Vertiefung: Shanghai 10–15 (je 3 Darts, Shanghai +100), dann je ein Dart auf D1 bis D20 und Bull (Doppel = 50, Bullseye = 100), dann Shanghai 15–20. Trage die Gesamtpunkte ein und schau, welchem Farbgrad sie entsprechen.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "JDC-Punkte"
    },
    "ziel": {
     "leicht": 500,
     "normal": 620,
     "schwer": 750
    },
    "tipp": "Wenn die Doppel-Runde dich viele Punkte kostet, liegt es meist am Rhythmus – nimm dir für jeden der 21 Einzeldarts eine volle Routine.",
    "varianten": {
     "leichter": "Nur Teil 1 und Teil 3 (Shanghai) spielen; Ziel dann 350 / 450 / 550.",
     "schwerer": "Zwei Durchgänge; der schwächere zählt."
    }
   },
   {
    "id": "t72-d3",
    "titel": "Shanghai 1–7: Triple gegen Single",
    "wie": "<p>Spiele dreimal Shanghai 1–7 (je 21 Darts): einmal komplett auf die Singles, einmal komplett auf die Triples, einmal nach deiner Wahl. Shanghai = 100 Bonus. Trage das beste Ergebnis ein und notiere, welche Strategie gewonnen hat.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "Bestes Shanghai 1–7"
    },
    "ziel": {
     "leicht": 80,
     "normal": 95,
     "schwer": 110
    },
    "tipp": "Wenn die Triple-Runde deutlich schlechter ausfällt, streust du seitlich zu stark – dann ist die Single im Shanghai für dich vorerst die bessere Wahl.",
    "varianten": {
     "leichter": "Zwei Durchgänge, beide auf die Singles.",
     "schwerer": "Nur der Triple-Durchgang zählt."
    }
   },
   {
    "id": "t72-d4",
    "titel": "Clutch Trebles T10–T16",
    "wie": "<p>Je 9 Darts auf T16, T15, T14, T13, T12, T11 und T10 (63 Darts). Diese Triples brauchst du für Finishes zwischen 62 und 88. Zähle die Triple-Treffer.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 63,
     "label": "Triple-Treffer (von 63 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 11
    },
    "tipp": "Wenn die T11 und T14 an der linken Seite schwächeln, prüfe die Höhe deiner Darts – seitlich am Board entscheidet sie über das Segment.",
    "varianten": {
     "leichter": "Zähle Treffer im richtigen Segment; Ziel dann 40 / 44 / 48.",
     "schwerer": "Nur 6 Darts pro Triple, und vor jedem Wechsel sagst du einen Finish-Weg mit diesem Triple an."
    }
   },
   {
    "id": "t72-d5",
    "titel": "Doppel-Rundgang mit einem Dart",
    "wie": "<p>Zweimal je ein Dart auf D1, D2 … D20 und dann ein Dart aufs Bull (42 Darts). Das ist Teil 2 der JDC Challenge als eigener Test. Zähle die Treffer (beim Bull nur das Bullseye).</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 42,
     "label": "Doppel-Treffer (von 42 Darts)"
    },
    "ziel": {
     "leicht": 5,
     "normal": 7,
     "schwer": 9
    },
    "tipp": "Wenn die Treffer vor allem bei den unteren Doppeln fehlen, nimm dir dort mehr Zeit für den neuen Blick.",
    "varianten": {
     "leichter": "Nur die Doppel 10 bis 20 und Bull, dafür drei Durchgänge.",
     "schwerer": "Ein Durchgang zählt nur, wenn du mindestens zwei Doppel in Folge triffst; zähle die längste Serie."
    }
   },
   {
    "id": "t72-d6",
    "titel": "Schwächen-Nachschlag",
    "wie": "<p>Nimm die drei Zahlen, die dir heute im Shanghai oder im Triple-Rundgang am schwersten fielen. Wirf je 15 Darts auf ihr Triple (45 Darts). Zähle die Darts im richtigen Segment.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Darts im richtigen Segment (von 45)"
    },
    "ziel": {
     "leicht": 27,
     "normal": 31,
     "schwer": 35
    },
    "tipp": "Wenn es sich auch nach 15 Darts nicht bessert, prüfe deinen Stand: Bei einer Seite des Boards hilft manchmal eine kleine Verschiebung an der Linie.",
    "varianten": {
     "leichter": "Ziele auf das große Single-Feld statt auf das Triple.",
     "schwerer": "Zähle nur Triple-Treffer; Ziel dann 5 / 7 / 9."
    }
   },
   {
    "id": "t72-d7",
    "titel": "Finishes mit ungewohnten Triples",
    "wie": "<p>Spiele diese zehn Reste mit je einer Aufnahme (3 Darts): 62, 66, 71, 74, 75, 79, 67, 63, 69, 73. Vor dem ersten Dart sagst du den Weg an (zum Beispiel 74 = T14 D16). Zähle die Checks.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Checks (von 10)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 4
    },
    "tipp": "Wenn du auf ungewohnten Triples zögerst, nimm dir vorher drei Probedarts auf genau dieses Triple – im Match fehlt dir die Zeit dafür, im Training nicht.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Rest.",
     "schwerer": "Nur zwei Darts pro Rest."
    }
   }
  ],
  "challenge": {
   "id": "t72-c",
   "titel": "Shanghai 1–20",
   "wie": "<p>Spiele eine komplette Runde Shanghai von 1 bis 20 nach den Regeln der Lektion: je eine Aufnahme pro Zahl, Single/Doppel/Triple zählen einfach/doppelt/dreifach, Shanghai = 100 Bonuspunkte. Trage deine Gesamtpunkte ein und notiere deine drei schwächsten Zahlen.</p>",
   "eingabe": {
    "typ": "punkte",
    "label": "Shanghai-Punkte (1–20)"
   },
   "medaillen": {
    "bronze": 480,
    "silber": 570,
    "gold": 670
   },
   "minuten": 12
  },
  "reflexion": "Welche drei Zahlen waren heute deine schwächsten – und kommen sie in deinen Finish-Wegen vor?",
  "hausaufgabe": "Schau deine Plan-B-Liste durch: Bei welchen Resten brauchst du eine deiner schwachen Zahlen? Notiere für jeden einen alternativen Weg."
 },
 {
  "tag": 73,
  "stufe": 4,
  "titel": "Ungeliebte Doppel: einmal rund um den Ring",
  "fokus": "doppel",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Gestern hast du im Shanghai das ganze Board mit Triples und Singles abgeklappert und deine drei schwächsten Zahlen gefunden. Heute machst du dasselbe mit dem Doppelring. Denn im Match suchst du dir dein Doppel nicht immer aus. Ein Fehlwurf, ein Split oder ein ungerader Rest, und plötzlich stehst du auf der D7, der D13 oder der D1.</p>\n<p>Fast jeder Spieler hat Lieblingsdoppel und ungeliebte Doppel. Die Lieblinge trainiert man gern, die anderen meidet man. Das ist menschlich, aber im Match teuer. Wie groß die Unterschiede selbst bei Profis sind, zeigen zwei Zahlen aus unserer Recherche: Laut einer Statistikanalyse checken PDC-Spieler auf der D1 nur in 35,7 Prozent der Fälle, und noch schlechter sieht es dort beim Bull, der D3, der D5 und der D19 aus. Und in einer wissenschaftlichen Auswertung lagen die Quoten der Top-Spieler auf der D20 je nach Spieler zwischen etwa 27 und 47 Prozent.</p>\n<p>Was du daraus lernst: <b>Ungeliebte Doppel sind normal, aber trainierbar.</b> Und jeder Spieler hat sein eigenes Profil. Deshalb arbeitest du heute einmal rund um den Ring und findest heraus, wo deines liegt.</p>\n<p>Drei Werkzeuge helfen dir dabei:</p>\n<ul><li><b>Farbsätze:</b> Die Doppel sind abwechselnd rot und grün. Mit einem kompletten Farbsatz erwischst du Doppel aus allen Board-Bereichen, oben, unten und an den Seiten.</li>\n<li><b>Leichte und schwere Doppel:</b> Eine Trainingsplattform teilt die Doppel in einen leichten und einen schweren Satz ein. Der schwere Satz enthält fast alle ungeraden Doppel und das Bull, also genau die Felder, die man ungern trainiert.</li>\n<li><b>Halbierungsketten:</b> Landet ein Dart innen in der Single, bleibt bei geraden Doppeln ein neues Doppel übrig (D20 wird zur D10, D10 zur D5). Diese Ketten trainierst du heute im schnellen Wechsel.</li></ul>\n<p>Zusätzlich holst du die Schwächen von gestern nach: Die Doppel deiner drei schwächsten Shanghai-Zahlen bekommen eine eigene Übung. Und für die Seiten-Doppel D6 und D11 probierst du einen kleinen Standversatz aus.</p>\n<p>Morgen geht es um den Umgang mit Fehlern. Ungeliebte Doppel sind dafür ein gutes Übungsfeld: Hier gehen mehr Darts daneben als auf der D16, und du kannst schon heute üben, einen Fehlwurf sachlich abzuhaken, statt dich darüber zu ärgern.</p>",
   "vertiefung": [
    {
     "titel": "Profi-Zahlen: auch die Besten haben Lieblingsfelder",
     "html": "<p>Die Recherche zu diesem Kurs hat mehrere Quellen zu Doppelquoten von Profis zusammengetragen. Sie zeichnen ein klares Bild: Kein Profi trifft alle Doppel gleich gut.</p>\n<ul><li>Eine wissenschaftliche Auswertung von PDC-Daten (Top 16, Saison 2019) kam auf eine mittlere Doppelquote von rund 40 Prozent pro Dart. Auf der D20 reichte die Spanne je nach Spieler von etwa 27 bis 47 Prozent.</li>\n<li>Eine Statistikanalyse zur D1 fand seit 2017 eine Checkout-Quote von 35,7 Prozent (1.463 von 4.094 Versuchen). Laut derselben Quelle liegen Bull, D3, D5 und D19 noch darunter.</li>\n<li>Eine Analyse der Imperial College Business School beschreibt, dass der eine Spieler die D8 besser trifft, der andere die D9.</li></ul>\n<p>Für dich heißt das zweierlei. Erstens: Wenn du auf der D1 oder D3 deutlich schlechter triffst als auf der D16, bist du in bester Gesellschaft. Zweitens: Es lohnt sich, dein persönliches Profil zu kennen. Wer weiß, dass er die D10 besser trifft als die D20, kann manche Wege bewusst darauf ausrichten. 80 kannst du zum Beispiel als T20 D10 oder als T16 D16 spielen, 60 als 20 D20 oder als T10 D15.</p>\n<p>Daraus folgt eine einfache Idee: Wege nach den eigenen Stärken wählen statt stur nach einer Standardtabelle. Die Grundlage dafür ist ehrliches Messen, und genau das tust du heute.</p>"
    },
    {
     "titel": "Rot, grün, leicht, schwer: die Doppelsätze",
     "html": "<p>Ein Händler-Ratgeber beschreibt das Spiel <b>Red/Green Doubles</b>: Entweder wirfst du auf alle roten Doppel (2, 3, 7, 8, 10, 12, 13, 14, 18, 20) oder auf alle grünen (1, 4, 5, 6, 9, 11, 15, 16, 17, 19), je drei Darts. Die Trefferzahl geteilt durch 30 ist eine schnelle Doppelquote über das ganze Board.</p>\n<p>Ein wichtiger Hinweis: Welche Doppel rot und welche grün sind, hängt von der Bauart des Boards ab. Auf Standard-Boards ist die D20 rot. Prüfe es kurz an deinem eigenen Board. Heute spielst du die Gruppe, zu der die D16 gehört, auf Standard-Boards also die grünen Doppel. In dieser Gruppe stecken viele Felder, die man selten bewusst trainiert: D1, D9, D11, D17, D19.</p>\n<p>Die Trainingsplattform GoDartsPro nutzt eine andere Einteilung, das Spiel <b>NDR</b>. Der leichte Satz: D2, D4, D5, D8, D10, D12, D16, D18, D20. Der schwere Satz: D1, D3, D6, D7, D9, D11, D13, D14, D15, D17, D19 und Bull. Gemessen werden die Darts, die du brauchst, um jedes Doppel eines Satzes einmal zu treffen.</p>\n<p>Warum zwei Einteilungen? Die Farbsätze mischen leichte und schwere Doppel und geben dir eine ehrliche Gesamtquote. Der schwere NDR-Satz konzentriert sich auf die Problemfelder. Zusammen zeigen sie dir, ob deine Doppelquote vor allem an wenigen ungeliebten Feldern hängt oder ob du überall gleichmäßig triffst.</p>"
    },
    {
     "titel": "Halbierungsketten und ungerade Reste",
     "html": "<p>Landet ein Dart innen am Doppel in der Single, entscheidet die Zahl, wie es weitergeht. Bei geraden Doppeln bleibt wieder ein Doppel: 40 wird nach Single 20 zur 20 (D10), 32 nach Single 16 zur 16 (D8). Eine Trainingsplattform beschreibt dazu die Übung <b>Switching Doubles</b> mit festen Ketten: 16-8-4, 20-10-5, 12-6-3 und 8-4-2. Du wirfst je einen Dart auf jedes Doppel einer Kette und trainierst so genau die Doppel, die nach einem Single-Fehlwurf übrig bleiben.</p>\n<p>Bei ungeraden Doppeln ist nach dem Single-Fehlwurf Schluss mit Halbieren. Dann bleibt ein ungerader Rest, für den du erst einen Setup-Dart brauchst:</p>\n<ul><li>38 (D19), Single 19: Rest 19 = 3 D8</li><li>34 (D17), Single 17: Rest 17 = 1 D8</li><li>30 (D15), Single 15: Rest 15 = 7 D4</li><li>26 (D13), Single 13: Rest 13 = 5 D4</li><li>22 (D11), Single 11: Rest 11 = 3 D4</li><li>18 (D9), Single 9: Rest 9 = 1 D4</li><li>14 (D7), Single 7: Rest 7 = 3 D2</li><li>6 (D3), Single 3: Rest 3 = 1 D1</li></ul>\n<p>Eine Ausnahme verdient besondere Aufmerksamkeit: Bei Rest 2 bedeutet die Single 1 einen <b>Bust</b>, denn Rest 1 ist nicht checkbar. Deshalb wirfst du die D1 mit besonders klarem Zielpunkt eher auf die Mitte des Doppelfeldes.</p>\n<p>Diese Wege kennst du teilweise schon aus Stufe 3. Heute spielst du sie gemischt und als Teil einer Doppel-Einheit, damit sie dir im Match ohne Nachdenken einfallen.</p>"
    },
    {
     "titel": "Seiten-Doppel: Stand und Winkel anpassen",
     "html": "<p>Die Doppel an den Seiten des Boards, vor allem D6 rechts und D11 links, verlangen etwas anderes als die D20 oben oder die D3 unten. Gestern im Shanghai hast du es bei den Zahlen gemerkt: An den Seiten verlaufen Doppel- und Triplefeld fast senkrecht. Ob du im Doppel landest oder knapp innen bzw. außen, entscheidet dort die seitliche Genauigkeit. Die Höhe entscheidet, ob du im richtigen Segment bist.</p>\n<p>Für Problem-Doppel gibt der Profi Raymond Smith in einem Artikel über Trainingsroutinen einen praktischen Hinweis: Wenn ein Doppel nicht laufen will, die Standlinie oder den Körperwinkel leicht verändern. Konkret heißt das: ein paar Zentimeter auf der Abwurflinie nach links oder rechts rücken oder den Oberkörper minimal anders ausrichten, sodass der Arm natürlicher auf das Ziel zeigt.</p>\n<p>Wichtig ist dabei die Dosierung. Du baust nicht deine ganze Technik um, sondern probierst eine kleine Anpassung für bestimmte Ziele. Aus der Technik-Recherche gilt die Regel: nur eine Änderung zur Zeit, und erst nach einer ausreichenden Zahl von Würfen urteilen.</p>\n<p>Heute vergleichst du deshalb zwei Blöcke direkt: einmal mit deinem normalen Stand, einmal mit einem kleinen Versatz. Notiere, welcher Block auf welcher Seite besser lief. Ein einzelner Vergleich ist noch kein Beweis, aber ein guter Anfang. Wiederhole ihn an einem der nächsten Tage, bevor du etwas dauerhaft änderst. Linkshänder lesen die Seiten gespiegelt: Für sie verhält sich die D11 oft so wie für Rechtshänder die D6.</p>"
    },
    {
     "titel": "Mentales: ungeliebte Doppel ohne Vorurteil",
     "html": "<p>Bei ungeliebten Doppeln entscheidet oft schon der Gedanke vor dem Wurf mit. Wer auf der D7 steht und denkt „nicht schon wieder die D7“, hat den Fehlwurf im Kopf, bevor der Dart die Hand verlässt.</p>\n<p>Die verbreitete Trainerannahme lautet, dass Verbotsformulierungen wie „nicht daneben“ die Aufmerksamkeit auf genau das lenken, was man vermeiden will. Es gibt Forschung zu negativen Anweisungen beim Zielen, die wir aber nur aus einer Kurzfassung kennen. Belegt ist dagegen der allgemeine Befund, dass kurze, anweisende Selbstgespräche bei feinmotorischen Aufgaben helfen können.</p>\n<p>Für heute heißt das: Ersetze jeden negativen Gedanken über ein Doppel durch eine kurze Anweisung. Aus „Die D7 kann ich nicht“ wird „Mitte D7“. Aus „Bloß nicht innen“ bei der D1 wird „Punkt außen“. Das Wort beschreibt, wohin der Dart soll, nicht, wohin er nicht soll.</p>\n<p>Und noch etwas hilft: das ungeliebte Doppel bewusst ohne Ergebnisdruck zu werfen. Ein paar Darts nur auf saubere Routine und einen ruhigen Blick, ohne zu zählen. Erst wenn sich der Ablauf normal anfühlt, beginnst du die Zählung. So nimmst du dem Doppel die Bedeutung, die es in deinem Kopf bekommen hat.</p>\n<p>Morgen geht es genau darum: wie du nach Fehlern weiterwirfst, ohne dass der letzte Dart den nächsten beeinflusst.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Auf ungeliebten Doppeln wirfst du vorsichtiger und kürzer",
     "ursache": "Die Erwartung, ohnehin zu verfehlen, macht den Wurf zögerlich.",
     "korrektur": "Gleicher Wurf wie auf die D16: konkreter Punkt, volle Kurzroutine, durchschwingen."
    },
    {
     "bild": "Nach einem Split auf einem ungeraden Doppel weißt du den Weg nicht",
     "ursache": "Die Setup-Wege für ungerade Reste unter 20 sind nicht gespeichert.",
     "korrektur": "Lerne die Liste aus der Vertiefung: 19 = 3 D8, 17 = 1 D8, 15 = 7 D4, 13 = 5 D4, 11 = 3 D4, 9 = 1 D4, 7 = 3 D2."
    },
    {
     "bild": "Bei Rest 2 überwirfst du dich mit der Single 1",
     "ursache": "Der Zielpunkt liegt zu weit innen am Doppelfeld.",
     "korrektur": "Auf der D1 bewusst auf die Mitte des Doppelfeldes zielen. Außen vorbei kostet nichts, innen vorbei ist Bust."
    },
    {
     "bild": "Seiten-Doppel landen immer knapp innen oder außen",
     "ursache": "An den Seiten entscheidet die seitliche Genauigkeit über das Feld, die Armlinie passt nicht ganz.",
     "korrektur": "Teste einen kleinen Standversatz auf der Abwurflinie und vergleiche zwei Blöcke direkt."
    }
   ],
   "merke": [
    "Ungeliebte Doppel sind normal – und trainierbar.",
    "Ungerade Doppel lassen nach einem Single einen ungeraden Rest: Setup-Wege kennen.",
    "Rest 2: Single 1 ist Bust – auf die Mitte der D1 zielen."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann einmal je ein Dart auf jedes Doppel von D1 bis D20 im Uhrzeigersinn ab der D20, locker und ohne zu zählen; zum Schluss 6 Darts auf dein Lieblingsdoppel.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t73-d1",
    "titel": "Die Farbe der D16",
    "wie": "<p>Red/Green Doubles mit der Farbgruppe der D16, auf Standard-Boards die grünen Doppel: D1, D4, D5, D6, D9, D11, D15, D16, D17, D19. Je 3 Darts pro Doppel, es geht immer weiter, auch ohne Treffer (30 Darts).</p>\n<p>Prüfe vorher an deinem Board, welche Doppel dieselbe Farbe wie die D16 haben. Zähle die Treffer und notiere die Doppel ohne Treffer.</p>",
    "minuten": 10,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Doppel-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn die Doppel unten am Board (D17, D19) deutlich schlechter laufen, ist dein Zielpunkt oft zu tief – ziel dort bewusst auf die Mitte des Feldes.",
    "varianten": {
     "leichter": "Spiele nur die fünf Doppel der Farbgruppe mit je 6 Darts, die du am meisten magst.",
     "schwerer": "Spiele beide Farbgruppen hintereinander (60 Darts) und vergleiche die Quoten."
    }
   },
   {
    "id": "t73-d2",
    "titel": "NDR: der schwere Satz",
    "wie": "<p>Der schwere Doppelsatz nach dem Spiel NDR einer Trainingsplattform: D1, D3, D6, D7, D9, D11, D13, D14, D15, D17, D19 und zum Schluss das Bull (nur Bullseye). Du bleibst auf jedem Ziel, bis du es getroffen hast, dann geht es zum nächsten. Zähle alle Darts.</p>\n<p>Nach 100 Darts brichst du ab und trägst 100 ein.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "darts",
     "label": "Darts für den schweren Satz (max. 100)"
    },
    "ziel": {
     "leicht": 90,
     "normal": 72,
     "schwer": 58
    },
    "tipp": "Wenn ein einzelnes Doppel sehr viele Darts frisst, ist das kein Zufall – schreib es auf, es gehört in deine Nacharbeit der nächsten Tage.",
    "varianten": {
     "leichter": "Spiele den leichten Satz: D2, D4, D5, D8, D10, D12, D16, D18, D20.",
     "schwerer": "Zwei Treffer pro Doppel, bevor es weitergeht; Abbruch bei 150 Darts."
    }
   },
   {
    "id": "t73-d3",
    "titel": "Switching Doubles",
    "wie": "<p>Die Halbierungsketten aus der Vertiefung: 16-8-4, 20-10-5, 12-6-3, 8-4-2. Pro Aufnahme spielst du eine Kette, je ein Dart auf jedes ihrer drei Doppel. Danach kommt die nächste Kette dran. 20 Aufnahmen, also jede Kette fünfmal (60 Darts).</p>\n<p>Zähle alle Treffer. Triffst du alle drei Doppel einer Kette, notiere das als Bonus.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Doppel-Treffer (von 60 Darts)"
    },
    "ziel": {
     "leicht": 8,
     "normal": 10,
     "schwer": 13
    },
    "tipp": "Wenn die kleinen Doppel D3, D4 und D5 kaum fallen, nimm dir dort mehr Zeit für den Blickwechsel – sie liegen in ganz anderen Richtungen als D20 und D16.",
    "varianten": {
     "leichter": "Nur die Ketten 16-8-4 und 20-10-5.",
     "schwerer": "Ein Treffer mit dem ersten Dart ist Pflicht, sonst zählt die ganze Aufnahme nicht."
    }
   },
   {
    "id": "t73-d4",
    "titel": "Die gefürchtete D1",
    "wie": "<p>30 Darts auf die D1. Ziel ist die Mitte des Doppelfeldes, denn bei Rest 2 bedeutet die Single 1 einen Bust. Volle Kurzroutine vor jedem Dart.</p>\n<p>Zähle die Treffer und zusätzlich die Darts in der Single 1 innen.</p>",
    "minuten": 8,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "D1-Treffer (von 30 Darts)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn viele Darts innen in der Single 1 landen, verschiebe deinen Zielpunkt ein kleines Stück nach außen – außen vorbei kostet im Match nichts.",
    "varianten": {
     "leichter": "Abwechselnd D1 und D2.",
     "schwerer": "Abwechselnd D1, D3 und D5, die drei Doppel, die laut der Profi-Statistik besonders schwer fallen."
    }
   },
   {
    "id": "t73-d5",
    "titel": "Ungerade Reste: D19 bis D1",
    "wie": "<p>Spiele diese neun Reste je zweimal mit einer Aufnahme (3 Darts): 38, 34, 30, 26, 22, 18, 14, 6, 2. Landet ein Dart innen in der Single, spielst du den Setup-Weg aus der Vertiefung weiter (zum Beispiel 38, Single 19, Rest 19 = 3 D8).</p>\n<p>Zähle die Checks aus 18 Aufnahmen.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 18,
     "label": "Checks (von 18 Aufnahmen)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 6,
     "schwer": 8
    },
    "tipp": "Wenn du nach dem Split zögerst, sag den Setup-Weg schon vor dem ersten Dart als Plan B an.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Rest, dafür jeder Rest nur einmal.",
     "schwerer": "Zufällige Reihenfolge per Zettel, und ein Bust bei Rest 2 kostet zwei Checks."
    }
   },
   {
    "id": "t73-d6",
    "titel": "Die Doppel deiner Schwachzahlen",
    "wie": "<p>Nimm die drei Zahlen, die dir gestern im Shanghai am schwersten fielen, und wirf je 15 Darts auf ihr Doppel (45 Darts). Wer seine Liste nicht mehr hat, nimmt die drei Doppel mit den wenigsten Treffern aus der ersten Übung.</p>\n<p>Zähle die Treffer.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Treffer auf den drei Doppeln (von 45 Darts)"
    },
    "ziel": {
     "leicht": 5,
     "normal": 7,
     "schwer": 9
    },
    "tipp": "Wenn eine Zahl als Triple und als Doppel schwach ist, liegt es meist an der Richtung, nicht an der Höhe – prüfe Stand und Armlinie für dieses Segment.",
    "varianten": {
     "leichter": "Nur zwei Schwachzahlen, dafür je 20 Darts.",
     "schwerer": "Wechsle nach jedem Dart zwischen den drei Doppeln."
    }
   },
   {
    "id": "t73-d7",
    "titel": "Seiten-Doppel mit Standversatz",
    "wie": "<p>30 Darts auf die Seiten-Doppel: Block 1 mit deinem normalen Stand, je 8 Darts abwechselnd auf D6 und D11 (insgesamt 16). Block 2 mit einem kleinen Versatz auf der Abwurflinie (ein paar Zentimeter, Richtung nach Gefühl), wieder abwechselnd D6 und D11 (14 Darts).</p>\n<p>Zähle alle Treffer und notiere die beiden Blöcke getrennt.</p>",
    "minuten": 8,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Treffer auf D6 und D11 (von 30 Darts)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn der Versatz sich fremd anfühlt, ist er zu groß – schon zwei, drei Zentimeter verändern die Armlinie spürbar.",
    "varianten": {
     "leichter": "Nur ein Seiten-Doppel, das du lieber magst, 30 Darts in zwei Blöcken.",
     "schwerer": "Drei Blöcke: normaler Stand, Versatz links, Versatz rechts, je 10 Darts."
    }
   }
  ],
  "challenge": {
   "id": "t73-c",
   "titel": "Doppel-Rennen solo",
   "wie": "<p>Eine Solo-Fassung des Partnerspiels „One Dart Double Race“: Die Ziele sind D1 bis D20 und das Bull. Pro Aufnahme wirfst du je einen Dart auf die nächsten drei offenen Doppel der Reihe. Getroffene Doppel streichst du. Triffst du alle drei, darfst du eine Zusatzaufnahme werfen, die nicht mitgezählt wird.</p>\n<p>Spiele 20 Aufnahmen. Trage ein, wie viele der 21 Ziele du gestrichen hast.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 21,
    "label": "Gestrichene Ziele (von 21)"
   },
   "medaillen": {
    "bronze": 8,
    "silber": 10,
    "gold": 13
   },
   "minuten": 12
  },
  "reflexion": "Welches Doppel war heute dein größtes Sorgenkind – und gibt es einen Weg, bei dem du es im Match vermeiden oder bewusst ansteuern kannst?",
  "hausaufgabe": "Schreib dein Doppel-Profil auf: deine drei besten und deine drei schwächsten Doppel. Prüfe in deinem Plan-B-Heft, ob es Wege gibt, die du auf ein besseres Doppel umstellen kannst."
 },
 {
  "tag": 74,
  "stufe": 4,
  "titel": "Umgang mit Fehlern: die Reset-Routine",
  "fokus": "mental",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Jeder Spieler wirft schlechte Aufnahmen. Auch auf höchstem Niveau gehen Doppel daneben, landen Darts in der 1 oder der 5, kippt ein sicher geglaubtes Leg. Der Unterschied liegt nicht darin, <b>ob</b> Fehler passieren, sondern <b>wie schnell</b> du sie hinter dir lässt.</p>\n<p><b>Typische Fehler-Spiralen im Darts:</b></p>\n<ul><li><b>Hadern:</b> Du denkst beim nächsten Dart noch an den letzten. Die Aufmerksamkeit ist geteilt, der Wurf wird ungenau.</li>\n<li><b>Überkorrigieren:</b> Nach einem tiefen Dart zielst du bewusst höher und produzierst den nächsten Fehler in die andere Richtung.</li>\n<li><b>Hektik:</b> Du willst den Fehler sofort wiedergutmachen und wirfst schneller als sonst.</li>\n<li><b>Ergebnis-Denken:</b> „Wenn ich jetzt nicht treffe, ist das Leg weg.“ Der Kopf ist bei der Folge, nicht beim Wurf.</li></ul>\n<p>Die Gegenstrategie ist eine kurze <b>Reset-Routine</b>, die du nach einem Fehler bewusst einsetzt. In diesem Kurs nutzen wir eine eigene, einfache Vorlage in drei Schritten, den <b>3-R-Reset</b>:</p>\n<ol><li><b>Registrieren:</b> sachlich in einem Wort benennen, was passiert ist („tief“), ohne Bewertung wie „schon wieder“.</li>\n<li><b>Rausatmen:</b> einmal lang ausatmen, gern verbunden mit einer kleinen Geste wie dem Ausschütteln der Wurfhand.</li>\n<li><b>Routine:</b> zurück zum ersten Schritt deiner normalen Wurfroutine.</li></ol>\n<p>Ein Gedanke, der vielen Spielern hilft: <b>Prozessziele statt Ergebnisziele.</b> „Ich werfe diesen Dart mit voller Routine“ kannst du immer erreichen. „Ich muss diesen Dart treffen“ liegt nicht vollständig in deiner Hand. Wer sich auf den Prozess konzentriert, wirft freier.</p>\n<p>Das gilt besonders für die Momente, in denen ein Leg kippt. Du hast drei Matchdarts verfehlt, der Gegner steht plötzlich auf einem Finish. Jetzt entscheidet sich, ob dich der Fehler in die Spirale zieht oder ob du die nächste Aufnahme wie jede andere wirfst. Genau diesen Moment simulierst du heute in der Challenge, mit einem bewusst verpatzten Start.</p>\n<p>Und schließlich: Ein schlechtes Leg sagt nichts über das nächste. Jedes Leg beginnt bei 501, für dich und für deinen Gegner. Heute übst du den Reset so oft, dass er zur automatischen Reaktion wird, auch dann, wenn er sich am Anfang übertrieben anfühlt.</p>",
   "vertiefung": [
    {
     "titel": "Warum Fehler im Kopf nachwirken",
     "html": "<p>Ein Fehlwurf ist ein kleines Ereignis mit großer Wirkung auf die Aufmerksamkeit. Der Kopf möchte verstehen, was schiefgelaufen ist, und beginnt zu analysieren, während du schon den nächsten Dart in der Hand hast. Genau diese Gleichzeitigkeit ist das Problem: Du kannst nicht gleichzeitig den letzten Wurf auswerten und den nächsten mit voller Aufmerksamkeit ausführen.</p>\n<p>Das ist Trainerwissen, keine Laborregel, aber es deckt sich mit der Erfahrung fast aller Spieler. Typisch ist auch, dass sich Fehler häufen: Nach einem schlechten Dart folgt öfter ein zweiter, weil Spannung und Grübeln zunehmen.</p>\n<p>Der Reset unterbricht diese Kette. Er gibt dem Kopf eine kurze, klare Aufgabe (benennen, ausatmen, neu beginnen) und schließt das Thema damit ab. Die Analyse verschiebst du bewusst auf später: nach der Aufnahme, nach dem Leg, nach dem Training. Dort ist sie sinnvoll, im Wurf stört sie.</p>\n<p>Wichtig ist, dass der Reset kurz bleibt. Er soll nicht länger dauern als zwei, drei Sekunden. Ein langer, theatralischer Reset würde selbst zur Unterbrechung deines Rhythmus.</p>"
    },
    {
     "titel": "Der 3-R-Reset in der Praxis",
     "html": "<p>Der 3-R-Reset ist eine Kurs-Vorlage, kein wissenschaftlich geprüftes Verfahren. Er setzt sich aber aus Bausteinen zusammen, die gut begründet sind: sachliches Benennen statt Bewerten, eine ruhige Ausatmung und die Rückkehr zu einer festen Routine, für die es klare Belege gibt.</p>\n<p><b>Registrieren:</b> Ein Wort reicht: „tief“, „links“, „Single“. Dieses Wort ist eine Beobachtung, keine Kritik. Es hilft dir später auch bei der Auswertung, weil du Muster erkennst.</p>\n<p><b>Rausatmen:</b> Eine lange Ausatmung, wie du sie im Atem-Training geübt hast. Viele Spieler verbinden sie mit einer kleinen körperlichen Geste: Wurfhand ausschütteln, kurz die Schultern fallen lassen, einen Schritt zurück von der Linie. Die Geste markiert für den Kopf das Ende des Fehlers.</p>\n<p><b>Routine:</b> Zurück zum ersten Schritt deiner normalen Routine, so als wäre der Fehler nie passiert.</p>\n<p>Wann setzt du ihn ein? Nach jedem Dart, der dich ärgert. Im Training heute auch nach Aufnahmen, die einfach nur schwach waren, damit er sich einschleift. Fühlt er sich albern an, mach die Geste kleiner, aber lass sie nicht weg.</p>"
    },
    {
     "titel": "Selbstgespräch: was du dir sagst, zählt",
     "html": "<p>Eine Meta-Analyse von Hatzigeorgiadis und Kollegen (2011) wertete 32 Studien zum Selbstgespräch im Sport aus. Ergebnis: Gezieltes Selbstgespräch verbessert die Leistung. Kurze, anweisende Hinweise wie „Ellenbogen hoch“ wirkten besonders bei feinmotorischen Aufgaben und bei Technik, motivierende eher bei Kraft und Ausdauer. Am besten wirkten sie, wenn sie im Training geübt worden waren.</p>\n<p>Darts ist eine feinmotorische Aufgabe. Für dich passen deshalb kurze, anweisende Schlüsselwörter: „Punkt“, „durch“, „locker“, „gleich“ oder „nächster Dart“ als Reset-Wort.</p>\n<p>Genauso wichtig ist, was du dir <b>nicht</b> sagst. Verbotsformulierungen wie „nicht wieder tief“ lenken die Aufmerksamkeit nach verbreiteter Trainerannahme auf genau das, was vermieden werden soll. Formuliere um: aus „nicht tief“ wird „Mitte T20“, aus „bloß nicht daneben“ wird „Punkt“.</p>\n<p>Übe heute im Cue-Drill ein festes Wort. Nach einigen Tagen wird es zum Signal, das deinen Körper ohne Nachdenken in den richtigen Modus bringt.</p>\n<p>Ein guter Moment für dein Reset-Wort ist der Weg zurück vom Board. Während du die Darts ziehst, sagst du es einmal innerlich. Danach gehört der letzte Wurf der Vergangenheit an, und der nächste beginnt mit deiner normalen Routine.</p>"
    },
    {
     "titel": "Korrigieren oder nicht? Muster gegen Ausreißer",
     "html": "<p>Nach einem Fehlwurf stellt sich die Frage: War das ein Ausreißer oder ein Muster? Die Antwort entscheidet, ob du etwas ändern solltest.</p>\n<p>Ein einzelner Dart sagt fast nichts. Auch bei perfekter Technik streuen Darts, und auf deinem Niveau landet ein großer Teil nicht dort, wo du hinzielst. Wer nach jedem Fehlwurf den Zielpunkt verschiebt, jagt dem Zufall hinterher und vergrößert die Streuung. Das ist das Überkorrigieren aus der Lektion.</p>\n<p>Ein Muster erkennst du erst über viele Darts. Eine bewährte Unterscheidung aus der Fehleranalyse:</p>\n<ul><li><b>Die Gruppe sitzt verschoben</b>, etwa alle Darts eher links: ein systematischer Fehler. Er lässt sich oft durch Stand, Ausrichtung oder Zielpunkt korrigieren.</li>\n<li><b>Die Gruppe ist nur breit</b>, ohne klare Richtung: ein Streuungsfehler. Er braucht Wiederholung, Lockerheit und eine stabile Routine, keine schnelle Korrektur.</li></ul>\n<p>Trainerfaustregel: Ändere höchstens eine Sache auf einmal und gib der Änderung mindestens 50 bis 100 Darts, bevor du urteilst. Im Match änderst du gar nichts, sondern nutzt den Reset.</p>"
    },
    {
     "titel": "Prozessziele: warum der Average nicht dein Ziel sein sollte",
     "html": "<p>Die Zielsetzungsforschung (Locke und Latham, zusammengefasst in vielen Übersichtsarbeiten) zeigt: Konkrete, herausfordernde Ziele mit Rückmeldung steigern die Leistung. Bei komplexen Aufgaben, die man noch lernt, wirken aber Lernziele oft besser als harte Leistungsziele.</p>\n<p>Ein ehemaliger PDC-Profi, Paul Nicholson, argumentiert ähnlich für den Average: Er sei für Fans und Statistik nützlich, fürs eigene Training aber oft hinderlich. Spieler in der Nähe eines Meilensteins verkrampften leicht. Der Average steige mit gutem Training und gewonnenen Legs von allein.</p>\n<p>Für dich heißt das im Match: Dein Ziel für den nächsten Dart ist ein Prozessziel. „Volle Routine“, „Ausatmen vor dem Doppel“, „Reset nach jedem Fehlwurf“. Diese Ziele kannst du bei jedem Dart erreichen, auch wenn er nicht trifft.</p>\n<p>Ein Trick für die Auswertung: Notiere nach jedem Training nicht nur die Zahlen, sondern auch eine Prozessnote von 1 bis 10, wie konsequent du Routine und Reset durchgezogen hast. Oft steigt diese Note zuerst, die Zahlen folgen später.</p>"
    },
    {
     "titel": "Dartitis: sachlich betrachtet",
     "html": "<p>Manche Spieler kennen ein besonderes Problem: Der Dart lässt sich nicht flüssig loslassen. Es kommt zu Zucken, Verkrampfen, mehrfachem Ansetzen oder Abbrechen des Wurfs. Im Darts heißt das „Dartitis“, in anderen Sportarten spricht man von „Yips“.</p>\n<p>In einer Online-Befragung mit über 1.200 Sportlern aus Tennis, Minigolf, Darts und Bogenschießen (Klämpl, Lobinger und Lehmann, 2020) gab rund ein Drittel der befragten Dartsspieler an, aktuell von solchen Störungen betroffen zu sein. Das beruht auf Selbstauskunft und ist keine verlässliche Häufigkeit, zeigt aber, dass das Thema verbreitet ist. Die Ursache ist nicht geklärt; diskutiert werden eine neurologische Komponente und gelernte Reaktionen auf Angst.</p>\n<p>Gelegentliches Zögern ist normal und kein Grund zur Sorge. Hält ein Loslass-Problem aber über Wochen an oder wird stärker, mach eine Pause, variiere deinen Rhythmus und hol dir Unterstützung bei Sportpsychologen oder Ärzten. Dieser Kurs kann und will hier keine Diagnose stellen und keine Heilung versprechen.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Nach einem tiefen Dart zielst du beim nächsten bewusst höher",
     "ursache": "Überkorrektur nach einem einzelnen Ausreißer.",
     "korrektur": "Zielpunkt nur nach einem Muster über viele Darts ändern; nach einem Einzelfehler Reset und gleicher Punkt."
    },
    {
     "bild": "Nach einem Fehlwurf wird die nächste Aufnahme hektisch",
     "ursache": "Wunsch nach sofortiger Wiedergutmachung.",
     "korrektur": "3-R-Reset: benennen, lang ausatmen, Routine von vorn."
    },
    {
     "bild": "Du schimpfst innerlich und hörst es noch beim nächsten Dart",
     "ursache": "Negatives Selbstgespräch bindet Aufmerksamkeit.",
     "korrektur": "Ein festes positives Schlüsselwort einüben, zum Beispiel „Punkt“ oder „nächster Dart“."
    },
    {
     "bild": "Der Reset wird zu lang und bringt dich aus dem Rhythmus",
     "ursache": "Geste und Gedanken werden ausgedehnt.",
     "korrektur": "Reset auf zwei bis drei Sekunden begrenzen; eine Ausatmung, eine kleine Geste."
    }
   ],
   "merke": [
    "Registrieren – Rausatmen – Routine.",
    "Prozessziel statt Ergebnisziel.",
    "Ein Fehler ist ein Ausreißer, bis viele Darts ein Muster zeigen.",
    "Jedes Leg beginnt bei 501."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann 8 Aufnahmen auf die T20 mit voller Routine; nach jeder schwachen Aufnahme probierst du deine Reset-Geste aus.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t74-d1",
    "titel": "Reset-Routine einschleifen",
    "wie": "<p>20 Aufnahmen auf die T20. Nach jeder Aufnahme unter 41 Punkten führst du den 3-R-Reset komplett durch: ein Wort, lange Ausatmung mit Geste, Routine von vorn. Zähle die Aufnahmen mit 41 oder mehr Punkten.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Aufnahmen mit 41+ (von 20)"
    },
    "ziel": {
     "leicht": 13,
     "normal": 15,
     "schwer": 17
    },
    "tipp": "Wenn sich die Reset-Geste albern anfühlt, mach sie kleiner – aber lass sie nicht weg. Sie soll zur automatischen Reaktion werden.",
    "varianten": {
     "leichter": "Reset nur nach Aufnahmen unter 26 Punkten.",
     "schwerer": "Reset nach jeder Aufnahme unter 60; gezählt werden Aufnahmen mit 60+, Ziel dann 7 / 9 / 11."
    }
   },
   {
    "id": "t74-d2",
    "titel": "Kein Korrektur-Chaos",
    "wie": "<p>45 Darts auf die T20 mit einer Regel: Du darfst deinen Zielpunkt nur nach einer kompletten Aufnahme ändern, nie nach einem einzelnen Dart. Am besten änderst du ihn gar nicht. Zähle die Darts im 20er-Segment.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Darts im 20er-Segment (von 45)"
    },
    "ziel": {
     "leicht": 27,
     "normal": 31,
     "schwer": 35
    },
    "tipp": "Wenn du dich doch beim Korrigieren nach einem Dart ertappst, sag dir „gleicher Punkt“ als Schlüsselwort vor dem nächsten Wurf.",
    "varianten": {
     "leichter": "Auf die 19 statt die 20.",
     "schwerer": "Zähle nur Darts im Triple oder im kleinen Single-Feld zwischen Triple und Bull; Ziel dann 12 / 15 / 18."
    }
   },
   {
    "id": "t74-d3",
    "titel": "Fehler-Provokation",
    "wie": "<p>15 Aufnahmen. Den ersten Dart wirfst du absichtlich in die Single 1, als hättest du die T20 verfehlt. Dann folgt der komplette 3-R-Reset, danach gehen Dart zwei und drei auf die T20. Addiere nur die Punkte von Dart zwei und drei.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 1800,
     "label": "Punkte von Dart 2 und 3 aus 15 Aufnahmen"
    },
    "ziel": {
     "leicht": 480,
     "normal": 560,
     "schwer": 640
    },
    "tipp": "Wenn Dart zwei nach dem „Fehler“ schlechter ist als Dart drei, war der Reset zu kurz – nimm dir die volle Ausatmung.",
    "varianten": {
     "leichter": "Den ersten Dart in die Single 20 statt in die 1.",
     "schwerer": "Den ersten Dart in die 5 und dann auf die T19 wechseln (wie bei einem blockierten Triple)."
    }
   },
   {
    "id": "t74-d4",
    "titel": "Doppel nach Fehlwurf",
    "wie": "<p>45 Darts auf die D16. Nach jedem Fehlwurf ein Mini-Reset: ein Wort, eine Ausatmung. Erst dann der nächste Dart. Zähle die Treffer.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "D16-Treffer (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn die Treffer im letzten Drittel nachlassen, wird der Reset vermutlich schlampig – halte ihn bis zum letzten Dart gleich.",
    "varianten": {
     "leichter": "Nimm dein Lieblingsdoppel statt der D16.",
     "schwerer": "Wechsle nach jedem Fehlwurf ins halbierte Doppel (D16 → D8 → D4) und erst nach einem Treffer zurück zur D16."
    }
   },
   {
    "id": "t74-d5",
    "titel": "Zwei Legs mit Reset-Protokoll",
    "wie": "<p>Spiele zwei Legs 501 mit Double-Out. Mach nach jeder Aufnahme einen Strich, wenn du einen Reset gebraucht und auch wirklich durchgeführt hast. Trage die Darts des besseren Legs ein und notiere die Zahl der Resets.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 501"
    },
    "ziel": {
     "leicht": 30,
     "normal": 27,
     "schwer": 23
    },
    "tipp": "Wenn auf einen Fehlwurf ohne Reset meist ein zweiter folgt, hast du deinen Beweis, warum der Reset sich lohnt.",
    "varianten": {
     "leichter": "Spiele 301.",
     "schwerer": "Drei Legs, der Durchschnitt (aufgerundet) zählt."
    }
   },
   {
    "id": "t74-d6",
    "titel": "Cue-Wort-Training",
    "wie": "<p>Wähle ein festes, positives Schlüsselwort (zum Beispiel „Punkt“). 30 Darts auf die T19, vor jedem Dart sagst du das Wort innerlich. Zähle die Darts im 19er-Segment.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Darts im 19er-Segment (von 30)"
    },
    "ziel": {
     "leicht": 18,
     "normal": 21,
     "schwer": 24
    },
    "tipp": "Wenn das Wort nach ein paar Darts verschwindet, ist es zu lang – ein einziges Wort mit einer Silbe funktioniert am besten.",
    "varianten": {
     "leichter": "Auf die 20 statt die 19.",
     "schwerer": "Zähle nur Triple-Treffer; Ziel dann 3 / 5 / 7."
    }
   }
  ],
  "challenge": {
   "id": "t74-c",
   "titel": "Fehlstart-Leg",
   "wie": "<p>Spiele ein Leg 501, bei dem deine erste Aufnahme nicht zählt, als hättest du einen Totalausfall gehabt: Du stehst in Aufnahme zwei noch auf 501. Die drei Darts der ersten Aufnahme zählen trotzdem zur Darts-Zahl. Nach der Fehlstart-Aufnahme machst du einen vollständigen Reset. Spiele zwei Legs und trage das bessere ein (inklusive der drei Fehlstart-Darts).</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts im besseren Fehlstart-Leg (inkl. 3 Fehlstart-Darts)"
   },
   "medaillen": {
    "bronze": 35,
    "silber": 31,
    "gold": 27
   },
   "minuten": 12
  },
  "reflexion": "Welcher Gedanke kommt dir nach einem Fehler typischerweise als Erstes – und welches Wort setzt du ihm ab heute entgegen?",
  "hausaufgabe": "Schreib drei negative Sätze auf, die du dir am Board manchmal sagst, und formuliere jeden in ein kurzes, positives Schlüsselwort um."
 },
 {
  "tag": 75,
  "stufe": 4,
  "titel": "501-Matchsimulation gegen den Geist",
  "fokus": "match",
  "minuten": 60,
  "test": false,
  "lektion": {
   "html": "<p>Heute spielst du dein erstes richtiges Match, gegen einen Gegner, der nie müde wird und nie einen schlechten Tag hat: den <b>Geist</b>. Der Geist ist ein gedachter Spieler mit festem Tempo. In diesem Kurs checkt er jedes Leg nach genau <b>27 Darts</b>, also in seiner neunten Aufnahme. Das entspricht einem soliden Leg auf dem Niveau dieser Stufe und ist zugleich dein Meilenstein für den Stufentest.</p>\n<p><b>So funktioniert das Match:</b> Du spielst 501 mit Double-Out und beginnst jedes Leg. Checkst du spätestens in deiner neunten Aufnahme, gewinnst du das Leg, denn du wirfst vor dem Geist. Brauchst du länger, gewinnt der Geist. Spiel jedes Leg trotzdem zu Ende, damit deine Statistik vollständig ist.</p>\n<p>Der Geist bringt in dein Training, was sonst fehlt: einen <b>Gegner mit Tempo</b>. Ab deiner siebten Aufnahme weißt du, dass er bald checkt. Steht er „auf dem Doppel“, zählt jede deiner Aufnahmen. Genau dieses Gefühl kennst du aus Liga- und Turnierspielen.</p>\n<p>Zusätzlich führst du heute eine einfache <b>Match-Statistik</b>:</p>\n<ul><li><b>Darts pro Leg:</b> alle geworfenen Darts bis zum Check.</li>\n<li><b>3-Dart-Average:</b> alle erzielten Punkte geteilt durch alle Darts, mal drei. Für ein gewonnenes 501-Leg gilt die Abkürzung 1.503 geteilt durch die Darts: 27 Darts ergeben 55,7.</li>\n<li><b>Doppelquote:</b> getroffene Doppel geteilt durch alle Darts, die du auf ein checkendes Doppel geworfen hast.</li></ul>\n<p><b>Taktische Hinweise für heute:</b> Scoren, bis du unter 170 bist, dann gezielt stellen, Bogeys vermeiden und auf dein Lieblingsdoppel spielen. Wenn der Geist nah ist, greifst du an: In Aufnahme acht und neun versuchst du jedes mögliche Finish. Und bei jedem Dart läuft deine Routine, nach jedem Fehler der Reset. Das Match ist der Ernstfall für alles, was du in dieser Stufe geübt hast.</p>\n<p>Der Geist ist streng, aber fair. Wenn du mehr als die Hälfte der Legs gewinnst, spielst du bereits auf dem Niveau des Stufenziels. Wenn nicht, ist das heute kein Urteil, sondern eine Messung, aus der du lernst.</p>",
   "vertiefung": [
    {
     "titel": "Der Geist und die Mathematik",
     "html": "<p>Warum 27 Darts? Für ein gewonnenes Leg 501 gilt eine einfache Formel: Average = 1.503 geteilt durch die Darts. 27 Darts ergeben einen 3-Dart-Average von 55,7, 24 Darts 62,6, 30 Darts 50,1. Die Formel stimmt nur für gewonnene Legs, bei denen alle 501 Punkte erzielt wurden.</p>\n<p>Ein Average um 55 liegt nach einer verbreiteten Händler-Staffel im Bereich zwischen Kneipen- und Ligaspieler. Solche Staffeln sind Richtwerte ohne strenge Datenbasis, geben aber eine Orientierung.</p>\n<p>Nach dem Streumodell aus unserer Recherche gewinnt ein Spieler, der im Schnitt 28 Darts pro Leg braucht, gegen den Geist etwa die Hälfte seiner Legs. Das zeigt dir, wie eng das Duell ist: Ein Dart mehr oder weniger am Doppel entscheidet. Genau deshalb lohnt es sich, im Finish keine Darts zu verschenken.</p>\n<p>Beim Match-Average über mehrere Legs zählst du alle Punkte und alle Darts zusammen, auch aus verlorenen Legs. Ein Beispiel: In fünf Legs hast du 2.300 Punkte mit 125 Darts erzielt. Dann ist dein Average 2.300 geteilt durch 125, mal 3, also 55,2. Notiere die Zahlen nach jedem Leg, dann ist die Rechnung am Ende schnell erledigt.</p>"
    },
    {
     "titel": "Die drei Phasen eines Legs",
     "html": "<p>Ein Leg lässt sich in drei Phasen teilen, und jede verlangt etwas anderes:</p>\n<ol><li><b>Scoring (501 bis etwa 170):</b> Möglichst viele Punkte, Hauptziel T20, bei Blockaden T19. Hier gewinnst du Zeit.</li>\n<li><b>Stellen (etwa 170 bis zum Finish-Bereich):</b> Bogeys vermeiden, auf Zwei-Dart-Reste oder dein Lieblingsdoppel stellen. Hier entscheidest du, wie viele Aufnahmen das Finish braucht.</li>\n<li><b>Finish:</b> Doppel und Wege. Hier entscheidet sich, ob du gewinnst.</li></ol>\n<p>Ein ehemaliger Profi, Paul Nicholson, hat dazu eine interessante Kennzahl vorgeschlagen: den „Average to arrive at a double“. Dabei misst man, wie schnell man auf einem checkbaren Doppel ankommt, unabhängig davon, wie viele Darts man dann für das Doppel braucht. So lassen sich Scoring-Stärke und Doppel-Stärke trennen.</p>\n<p>Für den Kurs nutzen wir eine vereinfachte Fassung: Notiere in jedem Leg, nach wie vielen Darts du zum ersten Mal auf ein Doppel werfen konntest, und wie viele Darts du danach noch gebraucht hast. Liegt das Problem vorn, trainierst du Scoring. Liegt es hinten, trainierst du Doppel und Wege.</p>\n<p>Ein typisches Bild auf deinem Niveau: Das Scoring ist ordentlich, aber nach dem ersten Doppel-Wurf vergehen noch sechs, neun oder mehr Darts. Dann liegen die größten Reserven nicht in der T20, sondern am Doppel und in klugen Setups.</p>"
    },
    {
     "titel": "Taktik gegen einen Gegner mit Tempo",
     "html": "<p>Gegen den Geist kennst du den Stand des Gegners genau. Im echten Match musst du ihn beobachten, aber die Logik ist dieselbe. Drei taktische Grundsätze:</p>\n<ul><li><b>Frühe Aufnahmen ernst nehmen.</b> Viele Spieler werfen die ersten Aufnahmen locker, „es ist ja noch Zeit“. Gegen einen Gegner mit Tempo ist jede schwache Aufnahme am Anfang eine Aufnahme, die dir am Ende fehlt.</li>\n<li><b>Stellen nach Gegnerstand.</b> Steht der Geist noch weit weg (bis zu seiner sechsten Aufnahme), stellst du sauber auf dein Lieblingsdoppel. Ab seiner siebten Aufnahme gilt: Jedes Finish, das du mit dieser Aufnahme erreichen kannst, wird angegriffen.</li>\n<li><b>Nie auf einem toten Rest stehen bleiben.</b> Wenn dir nach Aufnahme acht ein Bogey bleibt, hast du keine Chance mehr. Plane deshalb schon in Aufnahme sechs und sieben auf Reste, die mit drei Darts checkbar sind.</li></ul>\n<p>Diese Grundsätze sind Trainerwissen, keine Gesetze. Sie helfen dir aber, Entscheidungen vor dem Wurf zu treffen und nicht im Affekt. Sag vor jeder Aufnahme laut den Stand des Geistes, etwa „Geist in Aufnahme sieben“. Das hält die Taktik bewusst.</p>\n<p>Noch ein Wort zu Legs, die schon verloren sind: Auch wenn der Geist gecheckt hat, spielst du dein Leg mit derselben Sorgfalt zu Ende. Erstens bleibt deine Statistik ehrlich. Zweitens trainierst du damit eine Fähigkeit, die im echten Match Gold wert ist: nach einem Rückschlag nicht abzuschalten.</p>"
    },
    {
     "titel": "Deine Match-Statistik führen",
     "html": "<p>Statistik klingt trocken, ist aber das wirksamste Feedback, das du dir selbst geben kannst. Ein einfacher Zettel reicht. Pro Leg eine Zeile mit diesen Spalten:</p>\n<ul><li>Darts bis zum Check</li><li>Darts bis zum ersten Doppel-Wurf</li><li>Darts auf ein checkendes Doppel</li><li>Gewonnen gegen den Geist: ja oder nein</li></ul>\n<p>Zur Doppelquote: Zähle nur Darts, mit denen du das Leg hättest beenden können, also bei Rest 32 jeden Dart auf die D16, bei Rest 50 jeden Dart auf das Bullseye. Setup-Darts auf Singles zählen nicht. Die Quote ist dann Treffer geteilt durch diese Darts. Ein Check bei vier Doppel-Darts ergibt 25 Prozent.</p>\n<p>Zum Vergleich: Selbst Weltklasse-Profis treffen ihre Doppel laut einer Auswertung von PDC-Daten nur mit rund 40 Prozent pro Dart. Auf deinem Niveau ist ein Wert um 20 Prozent ein gutes Ergebnis. Für den Stufentest peilst du 20 Prozent an, für Stufe 5 dann 25.</p>\n<p>Werte die Statistik nach dem Match in Ruhe aus, nicht zwischen den Legs. Während des Spiels genügt es, die Zahlen zu notieren.</p>"
    },
    {
     "titel": "Was die Forschung über Matchpraxis sagt",
     "html": "<p>Eine Untersuchung mit Profi- und Amateur-Dartspielern (Duffy, Baluch und Ericsson, 2004) kam zu einem bemerkenswerten Ergebnis: Die Stunden gezielten Alleintrainings hingen deutlich mit dem Average zusammen, die Stunden im Wettkampf dagegen nicht. Wir kennen die Studie aus einer Zusammenfassung, die Kernaussage wird aber häufig zitiert.</p>\n<p>Heißt das, Matchpraxis ist wertlos? Nein. Es heißt, dass Spielen allein nicht automatisch besser macht. Das Match gegen den Geist ist deshalb kein freies Spielen, sondern gezieltes Training mit Statistik, festen Regeln und Auswertung. Es verbindet die Vorteile beider Welten: echten Spielverlauf und klare Rückmeldung.</p>\n<p>Praktisch bedeutet das für deine Woche: Matchsimulationen sind die Generalprobe, nicht der Hauptteil. Die meisten Trainingsminuten gehören weiter den gezielten Drills. Aus der Statistik der Legs weißt du dann, welche Drills du brauchst.</p>\n<p>Ein Vorschlag für die Wochen nach dieser Stufe: ein Match gegen den Geist pro Woche, an den anderen Tagen gezielte Drills. Vergleiche die Match-Statistik von Woche zu Woche. Steigt die Zahl der gewonnenen Legs, wirkt dein Training. Stagniert sie, zeigt dir die Statistik, in welcher Phase du ansetzen musst. So wird aus dem Match ein Messinstrument statt eines Selbstzwecks.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Die ersten drei Aufnahmen eines Legs sind deutlich schwächer als der Rest",
     "ursache": "Fehlende Spannung, „es ist ja noch Zeit“.",
     "korrektur": "Vor der ersten Aufnahme dieselbe volle Routine wie vor einem Matchdart; einwerfen gehört vor das Leg, nicht hinein."
    },
    {
     "bild": "Du stehst in Aufnahme acht oder neun auf einem Bogey",
     "ursache": "In Aufnahme sechs und sieben wurde nur gescort, nicht gestellt.",
     "korrektur": "Ab etwa 230 Rest vor dem dritten Dart rechnen und Reste ansteuern, die mit drei Darts checkbar sind."
    },
    {
     "bild": "Nach einem verlorenen Leg wird das nächste hektisch",
     "ursache": "Ärger und der Wunsch, sofort auszugleichen.",
     "korrektur": "Zwischen den Legs Box-Atmung und ein kurzer Blick auf die Statistik, dann Reset und neues Leg bei 501."
    },
    {
     "bild": "Die Statistik wird ungenau, weil du mitten im Leg rechnest",
     "ursache": "Zu viel gleichzeitig: werfen, rechnen, notieren.",
     "korrektur": "Nach jeder Aufnahme nur den Rest notieren; alles andere nach dem Leg."
    }
   ],
   "merke": [
    "Der Geist checkt in Aufnahme 9 – du musst schneller sein.",
    "Average = Punkte geteilt durch Darts mal 3; gewonnenes 501-Leg: 1.503 geteilt durch Darts.",
    "Gegner nah am Doppel? Dann ist jede Aufnahme ein Angriff."
   ]
  },
  "aufwaermen": {
   "text": "Matchvorbereitung: 2 Minuten Mobilisation, 6 Aufnahmen T20, 2 Aufnahmen T19, dann Doppel-Rotation D20, D16, D10, D8 mit je 5 Darts und zum Schluss zwei Runden Box-Atmung.",
   "minuten": 10
  },
  "drills": [
   {
    "id": "t75-d1",
    "titel": "Zwei Legs gegen den Geist",
    "wie": "<p>Spiele zwei Legs 501 (Double-Out) gegen den Geist nach den Regeln der Lektion: Du gewinnst ein Leg, wenn du spätestens in deiner neunten Aufnahme checkst. Notiere pro Leg die Darts und ob du gewonnen hast. Trage die Summe der Darts aus beiden Legs ein.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "darts",
     "label": "Darts aus beiden Legs zusammen"
    },
    "ziel": {
     "leicht": 64,
     "normal": 56,
     "schwer": 50
    },
    "tipp": "Wenn du ein Leg früh verloren glaubst und dann locker weiterwirfst, verschenkst du Statistik – spiel jedes Leg mit voller Routine zu Ende.",
    "varianten": {
     "leichter": "Der Geist checkt erst nach 30 Darts (zehnte Aufnahme).",
     "schwerer": "Der Geist checkt nach 24 Darts (achte Aufnahme)."
    }
   },
   {
    "id": "t75-d2",
    "titel": "Best of 5 gegen den Geist",
    "wie": "<p>Ein komplettes Match: fünf Legs 501 gegen den Geist (Check spätestens in der neunten Aufnahme). Führe die Statistik aus der Vertiefung: Darts pro Leg, Darts bis zum ersten Doppel-Wurf, Darts auf checkende Doppel. Zwischen den Legs zwei Runden Box-Atmung. Trage die Zahl deiner gewonnenen Legs ein und berechne danach deinen Match-Average und deine Doppelquote.</p>",
    "minuten": 30,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 5,
     "label": "Gewonnene Legs (von 5)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 3,
     "schwer": 4
    },
    "tipp": "Wenn du die Legs vor allem am Doppel verlierst, zeigt es die Statistik sofort – dann gehört der nächste Trainingsschwerpunkt den Doppeln.",
    "varianten": {
     "leichter": "Best of 3 statt Best of 5.",
     "schwerer": "Best of 7, und der Geist checkt nach 24 Darts."
    }
   },
   {
    "id": "t75-d3",
    "titel": "First-9-Check",
    "wie": "<p>Fünfmal die ersten drei Aufnahmen eines Legs: Jeweils von 501 aus drei Aufnahmen auf die T20 werfen, dann neu beginnen (insgesamt 15 Aufnahmen). Berechne den Schnitt pro Aufnahme über alle 15 Aufnahmen (Gesamtpunkte geteilt durch 15) und trage ihn gerundet ein.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "First-9-Schnitt (Punkte pro Aufnahme)"
    },
    "ziel": {
     "leicht": 50,
     "normal": 57,
     "schwer": 64
    },
    "tipp": "Wenn die erste Aufnahme jedes Durchgangs die schwächste ist, brauchst du einen klaren Start-Auslöser – etwa die volle Routine mit Atem-Anker vor Dart eins.",
    "varianten": {
     "leichter": "Zählt nur die besten 12 der 15 Aufnahmen.",
     "schwerer": "Jede Aufnahme unter 41 kostet 20 Punkte Abzug."
    }
   },
   {
    "id": "t75-d4",
    "titel": "Finish-Phase ab 100",
    "wie": "<p>Fünfmal von Rest 100 aus bis zum Check, mit Double-Out und Bust-Regel. Das trainiert genau die Phase, in der Legs gegen den Geist entschieden werden. Zähle alle Darts aus den fünf Finishes zusammen.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "darts",
     "label": "Darts für fünf Finishes ab 100"
    },
    "ziel": {
     "leicht": 55,
     "normal": 47,
     "schwer": 40
    },
    "tipp": "Wenn ein einzelnes Finish die Summe sprengt, hast du dich wahrscheinlich auf einen ungeraden oder kleinen Rest gestellt – plane ab 60 Rest bewusst auf 40 oder 32.",
    "varianten": {
     "leichter": "Starte bei 80 statt 100.",
     "schwerer": "Starte bei 121."
    }
   },
   {
    "id": "t75-d5",
    "titel": "Geist am Doppel: zwei Aufnahmen",
    "wie": "<p>Der Geist steht auf seinem Doppel, du hast noch genau zwei Aufnahmen. Spiele diese zehn Reste mit je 6 Darts: 64, 98, 71, 85, 76, 92, 67, 81, 96, 60. Zähle die Checks.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Checks mit zwei Aufnahmen (von 10)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 4,
     "schwer": 6
    },
    "tipp": "Wenn du in der zweiten Aufnahme oft auf einem ungeraden Rest stehst, war die erste Aufnahme kein Plan B, sondern nur Scoring.",
    "varianten": {
     "leichter": "Drei Aufnahmen pro Rest.",
     "schwerer": "Nur eine Aufnahme pro Rest."
    }
   },
   {
    "id": "t75-d6",
    "titel": "Rest-Rechnen in Echtzeit",
    "wie": "<p>Spiele zwei Legs 301. Nach jeder Aufnahme sagst du, noch bevor du die Darts ziehst, laut den neuen Rest und – sobald er checkbar ist – den Weg. Falsch gerechnet? Dann zählt die nächste Aufnahme nicht (null Punkte). Trage die Darts des besseren Legs ein.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im besseren Leg 301"
    },
    "ziel": {
     "leicht": 21,
     "normal": 18,
     "schwer": 15
    },
    "tipp": "Wenn du dich oft verrechnest, zähle die Aufnahme zuerst zusammen und ziehe dann ab – nicht beides in einem Schritt.",
    "varianten": {
     "leichter": "Spiele 201.",
     "schwerer": "Spiele 501."
    }
   }
  ],
  "challenge": {
   "id": "t75-c",
   "titel": "Das Entscheidungsleg",
   "wie": "<p>Stell dir vor, es steht 2:2 gegen den Geist. Ein Leg entscheidet. Spiele 501 mit Double-Out, voller Routine und Reset. Du hast zwei Anläufe, der bessere zählt. Trage die Darts ein. Gewonnen hast du, wenn du in 27 Darts oder weniger checkst.</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts im besseren Entscheidungsleg"
   },
   "medaillen": {
    "bronze": 30,
    "silber": 27,
    "gold": 23
   },
   "minuten": 12
  },
  "reflexion": "In welcher Phase der Legs hast du gegen den Geist verloren – beim Scoring am Anfang, beim Stellen oder am Doppel?",
  "hausaufgabe": "Werte deine Statistik aus: Wie viele Darts brauchst du im Schnitt bis zum ersten Doppel-Wurf, wie viele danach? Schreib auf, welche Phase dein nächster Trainingsschwerpunkt ist."
 },
 {
  "tag": 76,
  "stufe": 4,
  "titel": "Leichter Tag: Trefferbild lesen, Kräfte sammeln",
  "fokus": "gruppierung",
  "minuten": 30,
  "test": false,
  "lektion": {
   "html": "<p>Gestern hast du dein erstes Match gegen den Geist gespielt, mit Statistik, Taktik und einem Entscheidungsleg. Das war der längste und anstrengendste Tag dieser Stufe. Heute ist bewusst ein <b>leichter Tag</b>. Das heißt nicht, dass du nichts tust. Es heißt, dass du weniger wirfst, ruhiger wirfst und den Kopf für etwas anderes nutzt: Auswerten, Hinschauen, Pflegen.</p>\n<p>Warum ein leichter Tag nach einem harten? Aus der Lernforschung ist gut bekannt, dass verteiltes Üben mit Pausen dem langen Block am Stück überlegen ist, besonders für das Behalten. Dazu kommt die Ermüdung: In einer kleinen Pilotstudie mit Profis zeigte ausgerechnet der Daumenmuskel, der beim Loslassen arbeitet, Ermüdungszeichen, und der Score hing damit zusammen. Wer müde weiterwirft, trainiert die Fehler mit. Ein ruhiger Tag gibt Arm und Kopf Zeit, das Gelernte zu setzen.</p>\n<p>Heute stehen drei Dinge auf dem Plan:</p>\n<ul><li><b>Trefferbild lesen:</b> Mit einer Diagnose-Session an zwei Zielen schaust du, ob deine Darts systematisch in eine Richtung wandern oder einfach breit streuen. Das sind zwei verschiedene Fehler mit verschiedenen Lösungen.</li>\n<li><b>Match auswerten:</b> Deine Statistik von gestern verrät dir, in welcher Phase du Legs verloren hast. Die teuersten Reste spielst du heute in Ruhe nach.</li>\n<li><b>Material pflegen:</b> Board drehen, Spitzen prüfen, Flights kontrollieren. Ausgeleierte Segmente und stumpfe Spitzen führen zu Abprallern und verfälschen deine Statistik.</li></ul>\n<p>Dein Kern für heute ist bewusst klein: ein lockeres Einspielen ohne Zählen. Wenn du dein Tagesziel kurz hältst, ist das völlig in Ordnung. Wer mehr Zeit hat, nimmt die Diagnose und die Match-Nachlese dazu, denn sie bringen dir mehr als jede weitere Wiederholung.</p>\n<p>Zum Abschluss wartet ein Spiel, das einfach Spaß macht: Mickey Mouse, ein Schließ-Spiel über die Zahlen 20 bis 12 und das Bull. Kein Doppelstress, kein Checkout-Rechnen, nur Treffen. Auch das gehört zu gutem Training, denn wer Freude am Board hat, bleibt dran. Morgen geht es mit Matchdarts weiter, und dafür sollst du frisch sein.</p>",
   "vertiefung": [
    {
     "titel": "Diagnose: verschobene Gruppe oder breite Streuung?",
     "html": "<p>Wenn Darts das Ziel verfehlen, kann das zwei sehr unterschiedliche Ursachen haben. Die Technik-Recherche zu diesem Kurs empfiehlt deshalb eine einfache Unterscheidung:</p>\n<ul><li><b>Systematische Verschiebung:</b> Die Darts liegen eng beieinander, aber nicht dort, wo du hinwolltest, zum Beispiel immer etwas links. Das deutet eher auf Ausrichtung, Stand oder Zielpunkt hin und ist oft leicht zu korrigieren.</li>\n<li><b>Breite Streuung:</b> Die Darts liegen rund um das Ziel verteilt, mal hier, mal dort. Das deutet eher auf Release, Griff oder Tempo hin und braucht Wiederholung, keine schnelle Korrektur.</li></ul>\n<p>Diese Unterscheidung entspricht der Art, wie auch Studien Treffgenauigkeit messen: Sie trennen den mittleren Fehler (wo liegt die Gruppe im Schnitt?) von der Konstanz (wie eng ist sie?). In einer Darts-Studie verbesserte sich bei mehr Betonung der Genauigkeit vor allem die Konstanz, weniger der mittlere Fehler.</p>\n<p>So gehst du heute vor: Nach jeder Aufnahme notierst du grob, wo die drei Darts im Verhältnis zum Ziel lagen: oben, unten, links, rechts oder mittig. Nach 30 Darts pro Ziel schaust du auf das Muster. Liegt der Schwerpunkt verschoben, prüfst du an einem der nächsten Tage Stand und Zielpunkt. Ist die Gruppe nur breit, bleibst du bei deiner Technik und setzt auf Routine und Wiederholung.</p>\n<p>Wichtig: Nur eine Korrektur zur Zeit, und nach jeder Änderung erst einmal 50 bis 100 Darts beobachten, bevor du urteilst.</p>"
    },
    {
     "titel": "Match-Nachlese: wo die Legs verloren gingen",
     "html": "<p>Gestern hast du für jedes Leg notiert, nach wie vielen Darts du zum ersten Mal auf ein Doppel werfen konntest und wie viele Darts du danach noch gebraucht hast. Das ist die vereinfachte Fassung einer Kennzahl, die der Ex-Profi Paul Nicholson vorgeschlagen hat. Heute nutzt du sie.</p>\n<p>Schau dir deine Zettel in Ruhe an und beantworte drei Fragen:</p>\n<ol><li><b>Vorne oder hinten?</b> Lagen die verlorenen Legs eher am langsamen Scoring (spät am ersten Doppel) oder an vielen Darts danach?</li>\n<li><b>Welche Reste waren teuer?</b> Bei welchen Resten hast du die meisten Darts gebraucht oder eine Aufnahme ohne Doppelchance verschenkt, etwa auf einem Bogey oder einem ungeraden Rest?</li>\n<li><b>Wo hat die Routine gewackelt?</b> Gab es Aufnahmen, in denen du gerechnet, gezögert oder gehetzt hast?</li></ol>\n<p>Aus Frage 2 machst du die heutige Übung „Match-Nachlese“: Die fünf teuersten Reste spielst du je dreimal in Ruhe nach. Wenn du gestern keine Statistik geführt hast, nimm fünf Reste, bei denen du im Match erfahrungsgemäß ins Stocken gerätst.</p>\n<p>Die Antwort auf Frage 1 entscheidet über deinen Schwerpunkt für die letzten Tage vor dem Stufentest. Liegt das Problem vorn, gehören Scoring und Stellen in deine Nacharbeit. Liegt es hinten, die Doppel und die Wege. Notiere die Entscheidung neben deiner Benchmark-Tabelle.</p>"
    },
    {
     "titel": "Board und Darts pflegen",
     "html": "<p>Nach vielen Wochen Training auf die gleichen Felder zeigt dein Material Spuren. Die Recherche fasst die Empfehlungen von Herstellern und Händlern so zusammen:</p>\n<ul><li><b>Board drehen:</b> Nummernring abnehmen, das Board um ein Segment versetzen, Ring wieder aufsetzen. So leiern die stark beanspruchten Felder wie die 20 und die 19 nicht aus. Als Faustwert nennt ein Händler bei ein bis zwei Stunden Training pro Woche etwa einmal im Monat, bei ein bis zwei Stunden täglich etwa einmal pro Woche.</li>\n<li><b>Sisal trocken halten:</b> kein Wasser, keine feuchten Räume, keine direkte Sonne.</li>\n<li><b>Darts mit leichter Drehung ziehen</b>, nicht reißen. Lose Fasern mit einer Fusselrolle aufnehmen, abstehende Fäden abschneiden.</li>\n<li><b>Spitzen prüfen:</b> leicht angeraut, nicht nadelspitz. Zu spitze Spitzen bohren sich ins Sisal, glatt polierte rutschen an den Drähten ab.</li>\n<li><b>Flights und Schäfte prüfen:</b> Ein verbogener Flight oder ein lockerer Schaft kann einen einzelnen Ausreißer pro Aufnahme erklären.</li></ul>\n<p>Warum gehört das in einen Trainingstag? Weil Abpraller und kaputte Flights deine Statistik verfälschen. Wer sich über einen Bounce-out ärgert, sucht den Fehler oft in der Technik, obwohl er im Material liegt. Nach der Pflege wirfst du heute 45 Darts auf die T19 und achtest bewusst darauf, ob die Abpraller weniger werden.</p>"
    },
    {
     "titel": "Kopfkino: was Visualisierung kann und was nicht",
     "html": "<p>Eine Übung des Tages verbindet Würfe mit kurzem Kopfkino: Vor jeder Aufnahme stellst du dir einige Sekunden lang vor, wie der Dart fliegt und im Ziel landet. Was ist davon zu halten?</p>\n<p>Eine große Meta-Analyse über 86 Studien mit zusammen rund 3.600 Sportlerinnen und Sportlern (Liu und Kollegen, 2025) fand, dass mentales Vorstellen die Leistung im Mittel verbessert, mit einem mittleren Effekt. Am besten wirkte es in Kombination mit anderen mentalen Techniken, etwa Selbstgespräch. Die günstigste Dosis lag in der Analyse bei etwa zehn Minuten pro Einheit, dreimal pro Woche.</p>\n<p>Zwei Einschränkungen gehören dazu. Die Autoren bewerten die Qualität der Belege selbst als niedrig, unter anderem wegen möglicher Verzerrungen bei der Veröffentlichung. Und Darts war in der Auswertung nicht vertreten. Visualisierung ist also ein vielversprechendes Werkzeug, aber kein garantierter Treffer-Turbo.</p>\n<p>Für einen leichten Tag passt sie trotzdem gut: Sie kostet keine Kraft, verbindet Kopf und Wurf und bereitet dich auf die nächsten Tage vor, in denen du vor wichtigen Würfen bewusst abrufen willst, was du kannst. Mach es konkret: Stand, Griff, Atem, die Flugbahn und der Dart im Triple, so detailliert wie möglich. Und kombiniere das Bild mit deinem Schlüsselwort.</p>"
    },
    {
     "titel": "Ermüdung erkennen und Pausen setzen",
     "html": "<p>Ein leichter Tag ist eine gute Gelegenheit, ein Gefühl für deine eigene Ermüdung zu entwickeln. Die Technik-Recherche zu diesem Kurs nennt einige Zeichen, auf die du achten kannst:</p>\n<ul><li>Die Gruppe wird gegen Ende einer Einheit deutlich breiter, obwohl du dich nicht anders fühlst.</li><li>Die Darts fallen ab und landen öfter tief.</li><li>Der Griff wird fester, weil die feinen Muskeln müde werden und andere einspringen.</li><li>Die Routine wird kürzer, du willst „nur noch schnell fertig werden“.</li></ul>\n<p>Trainerwissen empfiehlt in solchen Fällen: Qualität vor Menge. Müde Wiederholungen trainieren den Fehler mit. Kurze Pausen von ein bis zwei Minuten alle 10 bis 15 Minuten helfen, und ein lockerer Griff spart genau die Kraft, die beim Loslassen gebraucht wird.</p>\n<p>Ein Grundsatz gilt immer, nicht nur heute: Schmerz ist ein Stoppsignal. Keine Challenge und kein Zielwert rechtfertigt Training mit Schmerzen im Wurfarm. Wer anhaltende Beschwerden hat, macht Pause und lässt sie im Zweifel ärztlich abklären.</p>\n<p>Mit dem Ermüdungs-Check des Tages bekommst du eine einfache Messung dafür. Wenn du ihn ab und zu am Ende einer langen Einheit wiederholst, lernst du, wie lange du konzentriert werfen kannst. Diese Grenze ist sehr persönlich, und sie verschiebt sich mit regelmäßigem Training.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du nutzt den leichten Tag für ein besonders langes Training",
     "ursache": "Das Gefühl, nach dem Match etwas wiedergutmachen zu müssen.",
     "korrektur": "Halte dich an ein kurzes Tagesziel. Erholung ist Teil des Trainings, kein verlorener Tag."
    },
    {
     "bild": "Nach der Diagnose änderst du gleich mehrere Dinge an deiner Technik",
     "ursache": "Jedes auffällige Muster wirkt dringend.",
     "korrektur": "Nur eine Korrektur zur Zeit und erst nach 50 bis 100 Darts urteilen. Breite Streuung braucht Wiederholung, keine Umbauten."
    },
    {
     "bild": "Ein Abpraller oder Ausreißer bringt dich aus der Ruhe",
     "ursache": "Der Fehler wird in der Technik gesucht, obwohl er im Material liegen kann.",
     "korrektur": "Board drehen, Spitzen und Flights prüfen. Erst wenn das Material in Ordnung ist, lohnt der Blick auf die Technik."
    },
    {
     "bild": "Die Match-Nachlese wird zur Grübelei über verlorene Legs",
     "ursache": "Die Statistik wird als Urteil gelesen, nicht als Information.",
     "korrektur": "Beantworte nur die drei Fragen aus der Vertiefung und mach daraus eine konkrete Übung. Dann ist das Thema für heute erledigt."
    }
   ],
   "merke": [
    "Ein leichter Tag ist Training: weniger werfen, mehr hinschauen.",
    "Verschobene Gruppe heißt Ausrichtung prüfen, breite Streuung heißt Wiederholung.",
    "Erst das Material prüfen, dann die Technik."
   ]
  },
  "aufwaermen": {
   "text": "3 Minuten ruhige Mobilisation für Schultern, Handgelenke und Finger, dann 6 Aufnahmen ganz locker auf die große 20, ohne zu zählen.",
   "minuten": 7
  },
  "drills": [
   {
    "id": "t76-d1",
    "titel": "Lockeres Einspielen nach Wahl",
    "wie": "<p>15 Aufnahmen (45 Darts) mit deinem Lieblingsspiel oder auf dein Lieblingsziel, ganz ohne Zählen und ohne Zielwert. Ob Around the Clock, die T20 oder dein Lieblingsdoppel: Hauptsache, die Bewegung ist locker und deine Routine läuft wie von selbst.</p>\n<p>Hake die Übung ab, wenn du fertig bist.</p>",
    "minuten": 8,
    "prio": 1,
    "eingabe": {
     "typ": "erledigt",
     "label": "15 lockere Aufnahmen erledigt"
    },
    "tipp": "Wenn du merkst, dass du doch wieder mitzählst, wechsle das Ziel bei jeder Aufnahme – dann wird es von selbst zum Spiel.",
    "varianten": {
     "leichter": "10 Aufnahmen, und du darfst zwischendurch sitzen.",
     "schwerer": "15 Aufnahmen mit geschlossenem Kopfkino vor jeder Aufnahme."
    }
   },
   {
    "id": "t76-d2",
    "titel": "Diagnose an zwei Zielen",
    "wie": "<p>30 Darts auf die T20, dann 30 Darts auf die D16. Nach jeder Aufnahme notierst du grob die Lage der drei Darts zum Ziel: oben, unten, links, rechts oder mittig. Am Ende schaust du für jedes Ziel: verschobene Gruppe oder breite Streuung?</p>\n<p>Gezählt werden die Darts im richtigen Segment (20 bzw. 16, jedes Feld der Zahl).</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "Darts im richtigen Segment (von 60)"
    },
    "ziel": {
     "leicht": 32,
     "normal": 36,
     "schwer": 40
    },
    "tipp": "Wenn T20 und D16 in dieselbe Richtung verschoben sind, liegt es wahrscheinlich an Stand oder Ausrichtung, nicht am Ziel.",
    "varianten": {
     "leichter": "Nur ein Ziel, die T20, mit 45 Darts.",
     "schwerer": "Ein drittes Ziel dazu: 30 Darts auf das Bull, mit derselben Notiz pro Aufnahme."
    }
   },
   {
    "id": "t76-d3",
    "titel": "Match-Nachlese: die teuersten Reste",
    "wie": "<p>Nimm aus deiner Statistik von gestern die fünf Reste, die dich die meisten Darts gekostet haben. Spiele jeden dreimal mit einer Aufnahme (3 Darts), in Ruhe und mit Plan A und Plan B.</p>\n<p>Zähle die Checks aus 15 Aufnahmen und notiere, welcher Rest dir jetzt leichter fällt.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Checks (von 15 Aufnahmen)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 3,
     "schwer": 5
    },
    "tipp": "Wenn unter deinen teuersten Resten viele ungerade Zahlen unter 40 sind, lag das Problem im Stellen davor, nicht am Doppel.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Versuch.",
     "schwerer": "Nimm die fünf Reste in zufälliger Reihenfolge und spiele jeden fünfmal."
    }
   },
   {
    "id": "t76-d4",
    "titel": "Board-Service und Abpraller-Probe",
    "wie": "<p>Erst die Pflege (etwa 3 Minuten): Board um ein Segment drehen, falls es fällig ist, lose Fasern entfernen, Spitzen, Flights und Schäfte prüfen. Danach 45 Darts auf die T19.</p>\n<p>Zähle die Darts im 19er-Segment und notiere die Abpraller.</p>",
    "minuten": 10,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Darts im 19er-Segment (von 45)"
    },
    "ziel": {
     "leicht": 27,
     "normal": 31,
     "schwer": 35
    },
    "tipp": "Wenn trotz Pflege viele Darts abprallen, prüfe den Steckwinkel deiner Darts – stark nach oben gekippte Darts deuten oft auf wenig Tempo hin.",
    "varianten": {
     "leichter": "Auf die große 19 statt auf die T19.",
     "schwerer": "Zähle nur Darts im Triple oder im großen äußeren Feld der 19."
    }
   },
   {
    "id": "t76-d5",
    "titel": "Kopfkino-Aufnahmen",
    "wie": "<p>15 Aufnahmen auf die T20. Vor jeder Aufnahme schließt du für einige Sekunden die Augen und stellst dir die Aufnahme genau vor: Stand, Griff, Ausatmen, Flugbahn, drei Darts im Triple. Dann öffnest du die Augen und wirfst mit voller Routine.</p>\n<p>Addiere die Punkte aller 15 Aufnahmen.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "max": 2700,
     "label": "Punkte aus 15 Aufnahmen"
    },
    "ziel": {
     "leicht": 720,
     "normal": 840,
     "schwer": 960
    },
    "tipp": "Wenn das Bild im Kopf verschwimmt, mach es kleiner: nur der eine Dart, der im Triple landet.",
    "varianten": {
     "leichter": "Kopfkino nur vor jeder zweiten Aufnahme.",
     "schwerer": "Kombiniere das Bild mit deinem Schlüsselwort und wechsle nach jeder Aufnahme zwischen T20 und T19."
    }
   },
   {
    "id": "t76-d6",
    "titel": "Ermüdungs-Check",
    "wie": "<p>Wirf 3 Aufnahmen auf die T20 und notiere die Punkte. Danach 30 Darts in ruhigem Tempo abwechselnd auf D20 und D10. Zum Schluss noch einmal 3 Aufnahmen auf die T20.</p>\n<p>Vergleiche die beiden Werte. Machst du diese Übung am Ende deiner Einheit, siehst du, wie viel Kraft du heute noch hast. Fällt der zweite Wert deutlich ab, plane die nächsten Einheiten mit kurzen Pausen.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "erledigt",
     "label": "Ermüdungs-Check erledigt"
    },
    "tipp": "Wenn die Gruppe am Ende sichtbar breiter wird, ist das kein Versagen, sondern ein Signal: Pause ist dann wertvoller als weiterwerfen.",
    "varianten": {
     "leichter": "Nur je 2 Aufnahmen am Anfang und am Ende.",
     "schwerer": "Mach den Check am Ende einer Einheit von mindestens 45 Minuten."
    }
   },
   {
    "id": "t76-d7",
    "titel": "Stell-Singles in Ruhe",
    "wie": "<p>Die Singles, die du beim Stellen am häufigsten brauchst: 16, 18, 10, 12, 8, 15, 7, 3, 19, 17. Je ein Dart auf das große äußere Feld jeder Zahl, drei Runden (30 Darts), ohne Hektik.</p>\n<p>Zähle die Darts im richtigen Segment.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 30,
     "label": "Darts im richtigen Segment (von 30)"
    },
    "ziel": {
     "leicht": 21,
     "normal": 24,
     "schwer": 26
    },
    "tipp": "Wenn die unteren Zahlen 3, 17 und 19 häufiger danebengehen, nimm dir dort einen neuen Blick – die Flugbahn nach unten fühlt sich anders an.",
    "varianten": {
     "leichter": "Nur die ersten fünf Zahlen der Liste, sechs Runden.",
     "schwerer": "Zufällige Reihenfolge per Würfel oder App."
    }
   }
  ],
  "challenge": {
   "id": "t76-c",
   "titel": "Mickey Mouse solo",
   "wie": "<p>Ein Schließ-Spiel aus einer Spielesammlung eines Händlers: Du „schließt“ die Zahlen 20, 19, 18 bis 12 und zum Schluss das Bull, jede dreimal, in dieser Reihenfolge. Single = 1 Treffer, Doppel = 2, Triple = 3. Beim Bull zählt das Single-Bull 1 und das Bullseye 2. Erst wenn eine Zahl geschlossen ist, geht es zur nächsten.</p>\n<p>Zähle alle Darts, bis das Bull geschlossen ist.</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts bis alles geschlossen ist"
   },
   "medaillen": {
    "bronze": 44,
    "silber": 38,
    "gold": 32
   },
   "minuten": 8
  },
  "reflexion": "Was hat dir die Diagnose über dein Trefferbild verraten – verschobene Gruppe oder breite Streuung, und wo?",
  "hausaufgabe": "Schreib in einem Satz auf, in welcher Phase du gestern Legs verloren hast, und setz ihn als Schwerpunkt neben deine Benchmark-Tabelle."
 },
 {
  "tag": 77,
  "stufe": 4,
  "titel": "Doppel unter Druck: Matchdarts",
  "fokus": "doppel",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Der Matchdart ist der Moment, über den Darts-Spieler am meisten reden. Ein einziger Dart entscheidet, ob du gewinnst oder ob dein Gegner noch eine Chance bekommt. Heute trainierst du genau diese Situation, so oft, bis sie dir vertraut vorkommt.</p>\n<p><b>Was macht den Matchdart so schwer?</b> Nicht das Doppel selbst, es ist genauso groß wie im Training. Schwer macht ihn die <b>Bewertung</b>: Du weißt, dass dieser Dart mehr zählt als die anderen. Daraus entstehen typische Fehlerbilder:</p>\n<ul><li><b>Zu vorsichtig:</b> Der Wurf wird „geführt“, der Dart landet tief, weil der Arm nicht durchschwingt.</li>\n<li><b>Zu schnell:</b> Du willst den Moment hinter dich bringen und überspringst Teile der Routine.</li>\n<li><b>Unklarer Blick:</b> Du denkst an das Doppel „ringsum“ statt an einen Punkt.</li></ul>\n<p>Was hilft, hast du in dieser Stufe schon gelernt: deine Routine, die Ausatmung, den Reset und das Prozessziel. Heute kommen zwei Gedanken dazu.</p>\n<p><b>Erstens: der Zielpunkt auf dem Doppel.</b> Viele Spieler zielen auf die Mitte des Doppelfeldes. Manche bevorzugen bewusst einen Punkt leicht innen, weil ein Fehlwurf nach innen bei Doppeln wie D20 oder D16 in der Single landet und einen halbierten Rest lässt (40 → 20, 32 → 16). Ein Fehlwurf nach außen bringt dagegen gar nichts. Probier heute aus, was dir mehr Sicherheit gibt.</p>\n<p><b>Zweitens: das vertraute Doppel.</b> Du hast gelernt, dass sich D16, D8 und D20 gut halbieren lassen. Unter Druck ist ein vertrautes Doppel Gold wert. Je öfter du dich in einem Leg auf dein Lieblingsdoppel stellst, desto öfter wirfst du den Matchdart auf ein Feld, das du kennst.</p>\n<p>Das Ziel heute ist nicht eine perfekte Quote, sondern <b>Gewöhnung</b>. Jeder simulierte Matchdart macht den echten ein kleines Stück normaler. Und denk an die Zahlen: Auch die besten Spieler der Welt verfehlen mehr als die Hälfte ihrer Doppel-Darts. Ein verfehlter Matchdart ist kein Versagen, sondern der Normalfall, der dich zum nächsten führt.</p>",
   "vertiefung": [
    {
     "titel": "Zielpunkt auf dem Doppel: Mitte oder innen?",
     "html": "<p>Das Doppelfeld ist nur 8 Millimeter tief, liegt aber am äußersten Rand des punktenden Bereichs. Ein Fehlwurf hat deshalb zwei sehr unterschiedliche Folgen:</p>\n<ul><li><b>Nach außen:</b> Der Dart landet außerhalb des Doppelrings und bringt null Punkte. Dein Rest bleibt gleich, die nächste Chance geht auf dasselbe Doppel.</li>\n<li><b>Nach innen:</b> Der Dart landet in der Single derselben Zahl. Bei einem geraden Doppelwert wie D16 bleibt ein halbierter Rest: 32 → Single 16 → 16 = D8.</li></ul>\n<p>Beide Folgen sind kein Drama, aber sie unterscheiden sich im Gefühl. Wer innen zielt, nimmt etwas mehr Fehlwürfe in die Single in Kauf, landet dafür seltener ganz außen. Wer mittig zielt, verteilt die Fehlwürfe gleichmäßiger. Eine allgemein gültige Antwort, welcher Punkt mehr Treffer bringt, gibt es in unseren Quellen nicht; das hängt von deiner Streuung ab.</p>\n<p>Wichtig ist eine Besonderheit: Bei ungeraden Halbierungen wird der innere Fehlwurf ungünstig. Rest 36 auf D18: Single 18 lässt 18 = D9, danach wäre der Rest ungerade. Rest 40 auf D20: Single 20 lässt 20 = D10, dann 10 = D5. Bei D16 hält die Kette am längsten.</p>\n<p>Vergleiche heute im Zielpunkt-Drill beide Varianten und entscheide anhand deiner eigenen Zahlen.</p>"
    },
    {
     "titel": "Profi-Zahlen zur Beruhigung",
     "html": "<p>Wenn ein Matchdart danebengeht, fühlt sich das oft wie persönliches Versagen an. Ein Blick auf die Zahlen relativiert das. Eine wissenschaftliche Auswertung von PDC-Daten aus dem Jahr 2019 kam für die damaligen Top 16 auf eine Doppelquote von rund 40 Prozent pro Dart. Selbst die Besten verfehlen also sechs von zehn Doppel-Darts.</p>\n<p>Weitere Beispiele aus Statistik-Auswertungen: Auf die D1 checkten PDC-Spieler seit 2017 nur in etwa 36 Prozent der Fälle. Für die D12 auf der Bühne lag der Schnitt laut einer Herstellerauswertung bei etwa 39 Prozent, der beste Spieler kam auf gut 47 Prozent.</p>\n<p>Für dein Niveau liegt die Doppelquote nach unserem Streumodell eher zwischen 15 und 25 Prozent pro Dart. Das heißt: Im Schnitt brauchst du vier bis sieben Darts für ein Doppel. Wer das weiß, wirft den dritten Matchdart mit derselben Ruhe wie den ersten, weil er kein Zeichen von Versagen ist, sondern Statistik.</p>\n<p>Eine Bielefelder Studie mit über 32.000 Checkout-Würfen von Profis fand übrigens im Mittel keinen Leistungsabfall unter Druck. Wer viel unter realistischen Bedingungen übt, bricht nicht ein. Genau das machst du heute.</p>"
    },
    {
     "titel": "Welches Doppel unter Druck?",
     "html": "<p>Für Matchdarts gilt mehr als sonst: Vertrautheit schlägt Theorie. In der wissenschaftlichen Auswertung von PDC-Daten zeigte sich, dass selbst Profis große persönliche Unterschiede haben. Die Trefferquote auf die D20 lag je nach Spieler etwa zwischen 27 und 47 Prozent. Jeder hat seine Lieblingsdoppel, und die meisten haben sie über viele Jahre gezielt gepflegt.</p>\n<p>Für deine Stellungen im Leg heißt das:</p>\n<ol><li>Stell dich, wenn möglich, auf dein bestes Doppel. Lieber eine Aufnahme mit einer Single ins Stellen investieren als auf ein ungeliebtes Doppel werfen.</li>\n<li>Kenne die Halbierungskette deines Doppels. D16 → D8 → D4 → D2 → D1 ist die längste. D20 → D10 → D5 ist kürzer, aber für viele Spieler vertrauter.</li>\n<li>Trainiere auch die halbierten Doppel. Ein Matchdart auf die D8 nach einer Single 16 ist häufiger, als man denkt.</li></ol>\n<p>Und wenn du doch auf einem ungeliebten Doppel stehst? Dann ist der Matchdart trotzdem ein Matchdart: volle Routine, ein Punkt, durchschwingen. Ein Wechsel auf ein anderes Doppel lohnt sich nur, wenn du dafür keinen zusätzlichen Dart opferst.</p>\n<p>Eine praktische Hilfe: Notiere in deinem Plan-B-Heft neben jedem Rest bis 100, auf welches Doppel er dich führt. Wenn auffällig viele Wege auf ein Doppel enden, das du nicht magst, such dir für diese Reste Alternativen über D16, D20 oder D8.</p>"
    },
    {
     "titel": "Die Matchdart-Routine",
     "html": "<p>Der Profi Stephen Bunting hat in einem Interview Grundsätze fürs Finishen unter Druck beschrieben, darunter, das eigene Tempo zu halten und ruhig zu atmen. Das deckt sich mit allem, was du in dieser Stufe geübt hast. Für den Matchdart heißt es konkret:</p>\n<ul><li><b>Gleiche Routine, gleiche Dauer.</b> Keine zusätzliche Pause, kein zusätzliches Zielen. Wenn du merkst, dass du über dem Doppel hängen bleibst, setz ab und beginne neu.</li>\n<li><b>Ein Punkt.</b> Nicht „die D16“, sondern ein konkreter Punkt im Feld, etwa die Mitte oder leicht innen.</li>\n<li><b>Durchschwingen.</b> Der Arm läuft nach dem Loslassen weiter Richtung Ziel, wie bei der T20.</li>\n<li><b>Nach dem Fehlwurf: Reset.</b> Ein Wort, Ausatmen, nächster Dart. Der zweite Matchdart ist ein neuer Dart, keine Wiederholung des ersten.</li></ul>\n<p>Übe heute im ersten Drill ein kleines Ritual: einen Schritt von der Linie weg, Doppel laut ansagen, zurück an die Linie, volle Routine. Dieses Ritual markiert den Matchdart als etwas Besonderes, ohne den Wurf selbst zu verändern.</p>"
    },
    {
     "titel": "Matchdarts mit Partner trainieren",
     "html": "<p>Wenn du die Möglichkeit hast, mit jemandem zu trainieren, gibt es zwei bekannte Partnerspiele, die genau den Matchdart-Druck erzeugen:</p>\n<ul><li><b>Hog</b> (von Paul Nicholson beschrieben und dem Ex-Profi Mark Webster zugeschrieben): Beide spielen die Doppel von 1 bis 20. Wer in einer Aufnahme zwei Treffer im selben Doppel schafft, darf weitergehen und sofort noch einmal werfen. Ein Spiel, das Doppel-Serien belohnt.</li>\n<li><b>One Dart Double Race:</b> Pro Aufnahme ein Dart auf jedes von drei Doppeln, getroffene Doppel werden gestrichen. Wer zuerst alle Doppel und das Bull geschafft hat, gewinnt.</li></ul>\n<p>Paul Nicholson beschreibt außerdem, dass Training mit Partner die Wettkampfhärte schärft, Training allein dagegen den Umgang mit Druck. Beides zu kombinieren, ist ideal. Wer keinen Partner hat, nutzt die Solo-Formen dieses Kurses und gelegentlich ein Handyvideo als Publikum.</p>\n<p>Ein einfaches Partner-Format für den Matchdart selbst: Ihr stellt euch abwechselnd einen Rest bis 40 und habt je einen Dart. Wer trifft, bekommt einen Punkt, wer zuerst fünf hat, gewinnt. Das klingt harmlos, erzeugt aber schon nach wenigen Runden echten Druck, weil der andere zuschaut und mitzählt.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Matchdarts landen knapp zu tief",
     "ursache": "Der Wurf wird aus Vorsicht geführt und nicht durchgeschwungen.",
     "korrektur": "Den Arm bewusst durchschwingen lassen, als würdest du auf die T20 werfen."
    },
    {
     "bild": "Vor dem Matchdart zielst du deutlich länger als sonst",
     "ursache": "Der Dart soll „unbedingt“ sitzen, Zweifel wachsen.",
     "korrektur": "Routine mit fester Dauer; bleibst du hängen, absetzen und komplett neu beginnen."
    },
    {
     "bild": "Nach einer Single innen wirfst du wieder auf das ursprüngliche Doppel",
     "ursache": "Der neue Rest wurde nicht erkannt.",
     "korrektur": "Nach jeder Single laut den halbierten Rest sagen (32 → 16 = D8) und erst dann werfen."
    },
    {
     "bild": "Du stellst dich auf ein Doppel, das du nicht magst",
     "ursache": "Im Leg wurde nur gescort, nicht gestellt.",
     "korrektur": "Ab etwa 60 Rest bewusst auf dein Lieblingsdoppel stellen, notfalls mit einem zusätzlichen Single-Dart."
    }
   ],
   "merke": [
    "Das Doppel ist im Match nicht kleiner – nur die Bewertung ist größer.",
    "Einen Punkt anvisieren, nicht das ganze Feld.",
    "Vertraute Doppel sind unter Druck Gold wert.",
    "Ein verfehlter Matchdart ist Statistik, kein Versagen."
   ]
  },
  "aufwaermen": {
   "text": "2 Minuten Mobilisation, dann je 10 Darts auf D20, D16 und D10 ohne Druck, mit voller Routine.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t77-d1",
    "titel": "Ein Dart – ein Match",
    "wie": "<p>Wirf 20 einzelne „Matchdarts“. Vor jedem Dart nennst du laut ein Doppel (im Wechsel D20, D16, D10, D8 und dein Lieblingsdoppel), gehst einen Schritt von der Linie weg, kommst zurück und spielst deine komplette Routine. Pro Doppel nur ein Dart. Zähle die Treffer.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Getroffene Matchdarts (von 20)"
    },
    "ziel": {
     "leicht": 2,
     "normal": 4,
     "schwer": 5
    },
    "tipp": "Wenn die Darts oft knapp zu tief landen, führst du den Wurf aus Vorsicht – lass den Arm bewusst durchschwingen.",
    "varianten": {
     "leichter": "Immer dein Lieblingsdoppel.",
     "schwerer": "Nach jedem Fehlwurf 5 Kniebeugen, und ein Treffer zählt nur, wenn der vorige Matchdart ebenfalls ohne Zögern geworfen wurde."
    }
   },
   {
    "id": "t77-d2",
    "titel": "Bob’s 27",
    "wie": "<p>Bob’s 27 nach den Kursregeln: Start 27 Punkte, D1 bis D20 und Bull mit je drei Darts, jeder Treffer addiert den Doppelwert, drei Fehlwürfe ziehen ihn ab, Ende bei 0 oder darunter. Bis zu zwei Durchgänge. Trage für den besseren Durchgang die Runde ein, in der das Spiel endete (D1 = 1 bis Bull = 21, alles überstanden = 22), und vergleiche mit deinem Wert aus dem Druck-Training.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 22,
     "label": "Runde, in der das Spiel endete (1–21, alles überstanden = 22)"
    },
    "ziel": {
     "leicht": 11,
     "normal": 16,
     "schwer": 21
    },
    "tipp": "Wenn du immer an denselben Doppeln scheiterst, nimm sie in deinen Aufwärm-Rundgang auf.",
    "varianten": {
     "leichter": "Light-Variante: ins Minus gehen erlaubt, eingetragen wird die Runde, in der du erstmals auf 0 oder darunter fällst.",
     "schwerer": "Rückwärts von D20 bis D1, dann Bull."
    }
   },
   {
    "id": "t77-d3",
    "titel": "Halbierungs-Ketten ab 32",
    "wie": "<p>Fünfmal von Rest 32 bis zum Check, mit Double-Out und Bust-Regel. Fällt ein Dart innen in die Single, spielst du die Halbierung weiter (32 → 16 → 8 → 4 → 2). Zähle alle Darts aus den fünf Ketten zusammen.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "darts",
     "label": "Darts für fünf Checks ab 32"
    },
    "ziel": {
     "leicht": 36,
     "normal": 29,
     "schwer": 23
    },
    "tipp": "Wenn du nach einer Single sofort wieder aufs alte Doppel wirfst, fehlt die Ansage – sag den neuen Rest laut.",
    "varianten": {
     "leichter": "Starte bei 16.",
     "schwerer": "Starte bei 40 – die Kette endet nach D10 bei 5, dann brauchst du einen Setup-Dart."
    }
   },
   {
    "id": "t77-d4",
    "titel": "Matchdart-Wechsel",
    "wie": "<p>Zehn Reste, je eine Aufnahme (3 Darts) mit vollem Matchdart-Ritual: 40, 32, 36, 24, 16, 38, 20, 8, 28, 12. Zähle die Checks.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Checks (von 10)"
    },
    "ziel": {
     "leicht": 3,
     "normal": 4,
     "schwer": 6
    },
    "tipp": "Wenn die ungewohnten Doppel (D19, D14, D6) schlechter laufen, nimm sie in die Liste deiner Zusatzziele auf.",
    "varianten": {
     "leichter": "Zwei Aufnahmen pro Rest.",
     "schwerer": "Nur zwei Darts pro Rest."
    }
   },
   {
    "id": "t77-d5",
    "titel": "Bullseye als Matchdart",
    "wie": "<p>Rest 50, ein Dart. Wirf 20 einzelne Darts aufs Bullseye, jeden mit vollem Matchdart-Ritual (Schritt weg, Ansage, Routine). Zähle die Bullseye-Treffer.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 20,
     "label": "Bullseye-Treffer (von 20 Darts)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn die Darts über dem Bull stecken, setz vor dem Wurf bewusst neu an – das Bull liegt tiefer als dein gewohntes Scoring-Ziel.",
    "varianten": {
     "leichter": "Single-Bull zählt als halber Treffer; trage die aufgerundete Summe ein.",
     "schwerer": "Wirf in Aufnahmen: Rest 50 mit drei Darts über 18 D16 oder direkt aufs Bull, gezählt werden Checks."
    }
   },
   {
    "id": "t77-d6",
    "titel": "Zielpunkt-Vergleich: Mitte oder innen",
    "wie": "<p>60 Darts auf die D16 in vier Blöcken: Block 1 und 3 zielst du auf die Mitte des Doppelfeldes, Block 2 und 4 auf einen Punkt leicht innen. Notiere je Block Treffer und Darts in der Single 16. Trage die Summe aller Treffer ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 60,
     "label": "D16-Treffer (von 60 Darts)"
    },
    "ziel": {
     "leicht": 8,
     "normal": 11,
     "schwer": 14
    },
    "tipp": "Wenn der innere Zielpunkt deutlich mehr Treffer bringt, landen deine Fehlwürfe offenbar eher außen – das ist ein wertvoller Hinweis für dein Match.",
    "varianten": {
     "leichter": "Zwei Blöcke à 15 Darts.",
     "schwerer": "Auf die D8, das häufigste halbierte Doppel."
    }
   }
  ],
  "challenge": {
   "id": "t77-c",
   "titel": "Doppel-Parcours",
   "wie": "<p>Triff diese fünf Doppel in genau dieser Reihenfolge: D20, D16, D10, D8, D12. Zum nächsten Doppel darfst du erst, wenn du das aktuelle getroffen hast. Nach jedem Fehlwurf, der nicht einmal im richtigen Segment landet, machst du 5 Kniebeugen. Zähle die Darts für alle fünf Doppel.</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts für alle fünf Doppel"
   },
   "medaillen": {
    "bronze": 32,
    "silber": 26,
    "gold": 21
   },
   "minuten": 12
  },
  "reflexion": "Hast du heute einen persönlichen Zielpunkt auf dem Doppel gefunden – Mitte oder eher innen?",
  "hausaufgabe": "Schreib dein Matchdart-Ritual in einem Satz auf und spiele es morgen vor dem Training zehnmal als Trockenlauf durch."
 },
 {
  "tag": 78,
  "stufe": 4,
  "titel": "Spieltag: 201, Double-In und die Revanche",
  "fokus": "match",
  "minuten": 60,
  "test": false,
  "lektion": {
   "html": "<p>Gestern hast du Matchdarts trainiert, mit Ritual und Zielpunkt. Heute ist <b>Spieltag</b>: Du spielst kurze Formate, in denen jeder Versuch ein kleines Match ist, und am Ende eine Revanche gegen den Geist. Alles, was du in dieser Stufe gelernt hast, kommt dabei zum Einsatz. Der Stufentest ist nur noch zwei Tage entfernt, und heute findest du heraus, wie gut die Teile schon zusammenpassen.</p>\n<p><b>Advanced 201:</b> Der Ex-Profi Paul Nicholson beschreibt ein Spiel, in dem du von 201 aus mit nur sechs Darts checken musst. Gelingt es, gewinnst du das Leg, sonst verlierst du es, gespielt als Best of 11 gegen dich selbst. Profis schaffen das laut Nicholson etwa in sechs von zehn Versuchen. Für dein Niveau nutzt du die leichtere Fassung, die er selbst nennt: <b>201 mit neun Darts</b>. Der ideale Start ist 177 (T20 T20 T19), dann bleiben 24 für die D12. Realistischer ist das Ziel, nach drei Darts unter 101 zu stehen, also auf einem Rest, den du mit zwei Aufnahmen gut kennst.</p>\n<p><b>Die 201-Leiter:</b> Eine Trainingsplattform beschreibt eine Leiterform: Start bei 201, zwölf Darts zum Checken. Gelingt es, geht es um zehn Punkte höher, sonst um einen herunter. Hier verbindest du Scoring, Stellen und Finish in jedem Versuch.</p>\n<p><b>Double-In:</b> Das Format ist aus dem World Grand Prix bekannt. Ein Leg beginnt erst mit einem Doppel-Treffer, die Punkte zählen ab diesem Dart. Das stellt alles auf den Kopf: Dein erster Wurf im Leg ist ein Doppel, unter Druck und ohne Einwerfen. Wer das Doppel schnell trifft, hat einen echten Vorsprung.</p>\n<p>Dazu kommen die <b>Druck-Leiter</b>, bei der jeder Fehlversuch die Serie auf null setzt, und <b>Cricket</b> als taktisches Spiel über die Zahlen 20 bis 15 und das Bull.</p>\n<p>Ein Spieltag ist anstrengend. Plane Pausen ein und spiele die Formate in der Reihenfolge, die dir dein Tagesziel erlaubt. Bewerte dich nicht nur nach Siegen und Medaillen, sondern nach deinen Prozesszielen: Routine bei jedem Dart, Plan A und Plan B vor jedem Finish, Reset nach jedem Fehler. Wenn du das heute durchhältst, bist du für den Stufentest bereit.</p>",
   "vertiefung": [
    {
     "titel": "Advanced 201: Nicholsons Hinweise",
     "html": "<p>Paul Nicholson hat Advanced 201 in einer Trainingskolumne beschrieben. Die Regeln sind einfach: Start bei 201, sechs Darts, Double-Out. Geschafft heißt Leg gewonnen. Du spielst Best of 11 gegen dich selbst, brauchst also sechs Siege, bevor du sechs Niederlagen sammelst. Als leichtere Fassungen nennt er neun Darts von 201 oder sechs Darts von 101.</p>\n<p>Zwei Hinweise aus der Kolumne helfen dir beim Spielen:</p>\n<ul><li><b>Der ideale Start:</b> 177 mit den ersten drei Darts, denn dann bleiben 24 übrig, also die D12. Gelingt das nicht, soll der Rest nach drei Darts wenigstens unter 101 liegen.</li>\n<li><b>Andere Wege suchen:</b> Wer immer wieder dieselben Reste hat, sollte über die 17 oder das Single-Bull (25) andere Wege ausprobieren.</li></ul>\n<p>Die Zahl zur Einordnung: Profis schaffen 201 in sechs Darts laut Nicholson etwa in sechs von zehn Versuchen. Mit neun Darts sind auf deinem Niveau zwei oder drei Erfolge aus zehn ein gutes Ergebnis.</p>\n<p>Was das Spiel so wertvoll macht: Jeder Versuch ist ein komplettes Mini-Leg mit Scoring, Stellen und Finish. Du kannst nicht „nur scoren“ oder „nur Doppel werfen“. Genau das verlangt auch das Match.</p>"
    },
    {
     "titel": "Double-In: das Leg beginnt mit einem Doppel",
     "html": "<p>Beim Double-In zählt erst der Dart, der ein Doppel trifft, und alles, was danach kommt. Der Doppeltreffer selbst zählt mit seinem Wert. Triffst du also mit dem zweiten Dart der ersten Aufnahme die D20, stehst du auf 301 minus 40 = 261, und der dritte Dart zählt schon voll mit.</p>\n<p>Das Format kennen viele aus dem World Grand Prix. Paul Nicholson hat dem Double-Start eine eigene Kolumne gewidmet. Als Trainingsdrill ist Double-In in den Quellen nicht eigens beschrieben, der Kurs nutzt es heute als Spielform.</p>\n<p>Was macht den Reiz aus? Der erste Dart eines Legs ist normalerweise der entspannteste: Scoring auf die T20, Zeit genug. Beim Double-In ist er ein Muss-Treffer. Wer drei, vier Aufnahmen für das Start-Doppel braucht, liegt sofort weit zurück. Das trainiert genau die Fähigkeit, die du am Spieltag brauchst: ein Doppel kalt und ohne Einwerfen treffen.</p>\n<p>Taktisch gilt: Wähle dein Start-Doppel bewusst. Die D20 liegt direkt neben der T20, auf die du danach weiter scorst. Wer die D16 sicherer trifft, startet dort. Wichtig ist, dass du dich vorher entscheidest und dabei bleibst. Ein Wechsel nach zwei Fehlversuchen kostet meist mehr, als er bringt.</p>"
    },
    {
     "titel": "Cricket: Taktik statt Rechnen",
     "html": "<p>Cricket ist ein bekanntes Spiel aus Kneipe und Verein. Die Ziele sind die Zahlen 20 bis 15 und das Bull. Jedes Ziel muss dreimal getroffen werden, um es zu „schließen“: Single zählt einmal, Doppel zweimal, Triple dreimal. Im Spiel gegeneinander punktet man auf eigenen offenen Zahlen, bis der Gegner sie ebenfalls schließt.</p>\n<p>Solo spielst du heute die einfachste Form, die in einer Spielesammlung beschrieben ist: Wie viele Darts brauchst du, bis alle sieben Ziele geschlossen sind? Du gehst die Zahlen der Reihe nach durch, von der 20 bis zur 15, dann das Bull. Beim Bull zählt das Single-Bull einmal, das Bullseye zweimal.</p>\n<p>Warum Cricket an einem Spieltag? Erstens ist es ein Wechsel: Kein Rechnen, keine Doppel, dafür Triples auf mehreren Zahlen hintereinander. Zweitens zeigt es dir die Triple-Sicherheit über die oberen Zahlen, die du für viele Finishes brauchst (T19, T18, T17, T16, T15). Drittens kannst du Cricket mit jedem Partner spielen, auch mit schwächeren, und trainierst dabei Präzision unter Wettkampfgefühl.</p>\n<p>Eine Strategiefrage für das Solo: Zielst du auf das Triple oder auf das große Single? Das Triple schließt schneller, wenn es sitzt, das Single trifft öfter. Probier heute das Triple und notiere, wie viele Darts dir jede Zahl kostet.</p>"
    },
    {
     "titel": "Die Druck-Leiter: wenn jede Serie zählt",
     "html": "<p>Die Druck-Leiter ist ein Kurs-Vorschlag, gebaut aus einem bewährten Prinzip vieler Trainingsspiele: Ein Fehler setzt dich zurück. Rock Around the Clock, Frustration, Thriller und Bullseye 500 arbeiten alle mit Rückfall oder Neustart, und genau daraus entsteht der Druck.</p>\n<p>So funktioniert die Leiter heute: Du ziehst zufällige Reste zwischen 41 und 80 und hast für jeden genau eine Aufnahme. Jeder Check verlängert deine Serie. Ein Fehlversuch setzt sie auf null. Gemessen wird die längste Serie in zwölf Minuten.</p>\n<p>Der Druck wächst mit der Serie. Beim ersten Rest ist nichts zu verlieren. Beim dritten Rest in Folge spürst du plötzlich, dass etwas auf dem Spiel steht, ganz ähnlich wie im Match, wenn du mit einem Check das Leg holst und mit einem Fehlwurf den Gegner zurückholst.</p>\n<p>Zwei Hinweise: Rechne mit kurzen Serien. Ein Rest zwischen 41 und 80 mit einer Aufnahme ist auf deinem Niveau eine echte Aufgabe, und eine Serie von zwei oder drei Checks ist schon ein starkes Ergebnis. Und: Behandle jeden Rest gleich. Der Moment, in dem du anfängst, die Serie zu verwalten statt den nächsten Dart zu werfen, ist genau der Moment, den du hier trainierst. Ein Wort, ausatmen, Routine. Wie beim echten Matchdart.</p>"
    },
    {
     "titel": "Die 201-Leiter: über vier Aufnahmen planen",
     "html": "<p>Bei der 201-Leiter hast du zwölf Darts, also vier Aufnahmen. Das klingt nach viel Zeit, verlangt aber einen Plan, denn mit jeder Stufe der Leiter wird der Start größer.</p>\n<p>Ein Beispiel von 201: Mit 100 in der ersten Aufnahme stehst du auf 101, und dafür kennst du das T20-Muster: 101 = T20 9 D16. Mit nur 60 stehst du auf 141 = T20 T19 D12, also einem großen Finish, das du eher als Zwei-Aufnahmen-Rest planst.</p>\n<p>Ab etwa 220 kommt die Bogey-Gefahr dazu. Von 221 aus bringt dich eine Aufnahme mit 59 auf 162, eine mit 56 auf 165, eine mit 53 auf 168. Alle drei sind Bogeys. Rechne deshalb vor dem dritten Dart der ersten Aufnahme kurz durch, wohin dich ein Triple oder eine Single bringen würde, so wie du es bei den großen Finishes gelernt hast.</p>\n<p>Ein bewährter Plan für die Leiter:</p>\n<ol><li><b>Aufnahme 1 und 2:</b> scoren, mit Blick auf einen Rest unter 100 ohne Bogey.</li><li><b>Aufnahme 3:</b> checken, wenn ein Weg da ist, sonst auf ein Lieblingsdoppel stellen.</li><li><b>Aufnahme 4:</b> das Doppel mit voller Routine.</li></ol>\n<p>Wer so plant, verschenkt keine Aufnahme auf einem toten Rest. Und die Leiter zeigt dir ganz nebenbei, wie gut deine Rechenwege inzwischen sitzen.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Bei Advanced 201 jagst du mit allen drei ersten Darts die T20, auch wenn der Rest schon schlecht steht",
     "ursache": "Fixierung auf den idealen Start 177.",
     "korrektur": "Ziel nach drei Darts: unter 101 und kein Bogey. Nach einem schwachen ersten Dart lieber sauber stellen."
    },
    {
     "bild": "Beim Double-In brauchst du viele Aufnahmen für das Start-Doppel",
     "ursache": "Kalter Start ohne Einwerfen, der erste Dart wird zu vorsichtig geworfen.",
     "korrektur": "Volle Routine schon vor dem ersten Dart des Legs und ein fest gewähltes Start-Doppel, das du nicht wechselst."
    },
    {
     "bild": "Bei einer laufenden Serie in der Druck-Leiter wirst du schneller oder langsamer",
     "ursache": "Du verwaltest die Serie statt den nächsten Dart zu werfen.",
     "korrektur": "Jeder Rest bekommt dieselbe Routine. Bei Serie zwei oder mehr bewusst einmal ausatmen, bevor du den Rest ansagst."
    },
    {
     "bild": "Nach den ersten Formaten bist du für die Revanche gegen den Geist schon müde",
     "ursache": "Der Spieltag hat viele lange Formate, die Konzentration lässt nach.",
     "korrektur": "Plane Pausen ein. Bei kurzem Tagesziel kommt die Revanche zuerst, die anderen Formate danach."
    }
   ],
   "merke": [
    "Jeder Versuch ein Mini-Match: Scoring, Stellen und Finish gehören zusammen.",
    "Advanced 201: nach drei Darts unter 101 und ohne Bogey stehen.",
    "Beim Double-In ist der erste Dart des Legs ein Muss-Treffer – Routine von Anfang an."
   ]
  },
  "aufwaermen": {
   "text": "Matchvorbereitung wie vor dem Match gegen den Geist: 2 Minuten Mobilisation, 6 Aufnahmen T20, 2 Aufnahmen T19, dann je 5 Darts auf D20, D16, D10 und D8 und zum Schluss zwei Runden Box-Atmung.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t78-d1",
    "titel": "Advanced 201 mit neun Darts",
    "wie": "<p>Zehn Versuche: Start bei 201, du hast 9 Darts (drei Aufnahmen), Double-Out. Gecheckt = Versuch gewonnen. Bust-Regel wie im Leg. Ziel für die erste Aufnahme: 177 als Ideal, mindestens aber unter 101 ohne Bogey.</p>\n<p>Zähle die gewonnenen Versuche.</p>",
    "minuten": 12,
    "prio": 1,
    "eingabe": {
     "typ": "treffer",
     "von": 10,
     "label": "Gecheckte Versuche (von 10)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn du oft mit dem letzten Dart auf einem ungeraden Rest stehst, war die zweite Aufnahme reines Scoring – stell dir dort bewusst ein Doppel.",
    "varianten": {
     "leichter": "Nicholsons zweite leichte Fassung: 101 mit sechs Darts.",
     "schwerer": "Das Original: 201 mit sechs Darts, Best of 11 gegen dich selbst."
    }
   },
   {
    "id": "t78-d2",
    "titel": "Die 201-Leiter",
    "wie": "<p>Start bei 201. Du hast 12 Darts (vier Aufnahmen), um mit Double-Out zu checken. Gelingt es, ist die nächste Zahl 10 höher (211, 221 …). Gelingt es nicht, eine Zahl tiefer, aber nie unter 201.</p>\n<p>Spiele 15 Minuten und trag die höchste Zahl ein, die du gecheckt hast (0, wenn kein Check gelang).</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "label": "Höchste gecheckte Zahl"
    },
    "ziel": {
     "leicht": 201,
     "normal": 221,
     "schwer": 231
    },
    "tipp": "Wenn du über 220 kommst, achte auf Bogeys nach der zweiten Aufnahme – ab etwa 230 Rest rechnest du vor dem dritten Dart, wohin ein Triple führt.",
    "varianten": {
     "leichter": "15 Darts pro Zahl.",
     "schwerer": "9 Darts pro Zahl."
    }
   },
   {
    "id": "t78-d3",
    "titel": "Revanche: Best of 3 gegen den Geist",
    "wie": "<p>Drei Legs 501 mit Double-Out gegen den Geist wie beim ersten Match: Du gewinnst ein Leg, wenn du spätestens in deiner neunten Aufnahme (27 Darts) checkst. Spiele alle drei Legs aus, auch wenn du schon zwei gewonnen hast.</p>\n<p>Notiere pro Leg die Darts und trag die gewonnenen Legs ein.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 3,
     "label": "Gewonnene Legs (von 3)"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn du Legs knapp verlierst, schau auf die Aufnahmen sieben und acht – dort entscheidet sich, ob du in Aufnahme neun noch eine echte Chance hast.",
    "varianten": {
     "leichter": "Der Geist checkt nach 30 Darts.",
     "schwerer": "Der Geist checkt nach 24 Darts."
    }
   },
   {
    "id": "t78-d4",
    "titel": "Druck-Leiter 41–80",
    "wie": "<p>Ziehe zufällige Reste zwischen 41 und 80. Für jeden Rest hast du genau eine Aufnahme (3 Darts). Jeder Check verlängert deine Serie um eins, jeder Fehlversuch setzt sie auf null.</p>\n<p>Spiele 12 Minuten. Trag deine längste Serie ein.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 30,
     "label": "Längste Serie in 12 Minuten"
    },
    "ziel": {
     "leicht": 1,
     "normal": 2,
     "schwer": 3
    },
    "tipp": "Wenn deine Serien immer nach dem ersten Check abreißen, sag dir vor dem nächsten Rest bewusst: neuer Rest, neue Aufnahme.",
    "varianten": {
     "leichter": "Reste zwischen 2 und 60.",
     "schwerer": "Reste zwischen 61 und 100; ein Fehlversuch kostet zusätzlich 5 Aufnahmen auf die T20 als Strafe."
    }
   },
   {
    "id": "t78-d5",
    "titel": "Cricket solo",
    "wie": "<p>Schließe die Zahlen 20, 19, 18, 17, 16, 15 und das Bull der Reihe nach, jede dreimal. Single = 1, Doppel = 2, Triple = 3 Treffer, beim Bull Single-Bull = 1, Bullseye = 2. Zielpunkt bei den Zahlen ist das Triple.</p>\n<p>Zähle alle Darts, bis das Bull geschlossen ist.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts bis alles geschlossen ist"
    },
    "ziel": {
     "leicht": 34,
     "normal": 28,
     "schwer": 23
    },
    "tipp": "Wenn einzelne Zahlen sehr viele Darts kosten, notiere sie – meist sind es dieselben, die dir auch im Shanghai schwerfielen.",
    "varianten": {
     "leichter": "Ziel ist das große Single-Feld, und das Bull entfällt.",
     "schwerer": "Jede Zahl muss mit einem Triple geschlossen werden, Singles und Doppel zählen nur zum Auffüllen davor."
    }
   },
   {
    "id": "t78-d6",
    "titel": "Double-In-Starts",
    "wie": "<p>Zehn Starts wie beim Double-In: Wähle dein Start-Doppel (zum Beispiel D20) und wirf darauf, bis du es triffst. Jeder Start beginnt mit voller Routine, als wäre es der erste Dart eines Legs. Nach 15 Darts ohne Treffer brichst du den Start ab und notierst 15.</p>\n<p>Zähle die Darts aller zehn Starts zusammen.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "darts",
     "label": "Darts für zehn Start-Doppel"
    },
    "ziel": {
     "leicht": 58,
     "normal": 48,
     "schwer": 38
    },
    "tipp": "Wenn der erste Dart eines Starts fast immer danebengeht, fehlt dir das Einwerfen – nimm dir vor jedem Start bewusst einen Atemzug und den vollen Blick.",
    "varianten": {
     "leichter": "Jedes Doppel zählt als Start, nicht nur das gewählte.",
     "schwerer": "Wechsle das Start-Doppel nach jedem Start: D20, D16, D10, D8, D12."
    }
   }
  ],
  "challenge": {
   "id": "t78-c",
   "titel": "Das Grand-Prix-Leg: Double-In 301",
   "wie": "<p>Spiele zwei Legs 301 mit Double-In und Double-Out. Das Leg beginnt erst mit einem Doppel-Treffer, dieser zählt schon mit seinem Wert, und alle Darts danach zählen ebenfalls. Alle geworfenen Darts zählen mit, auch die vor dem Start-Doppel.</p>\n<p>Trage die Darts des besseren Legs ein.</p>",
   "eingabe": {
    "typ": "darts",
    "label": "Darts im besseren Leg 301 (Double-In)"
   },
   "medaillen": {
    "bronze": 26,
    "silber": 22,
    "gold": 18
   },
   "minuten": 12
  },
  "reflexion": "Welches Format hat dich heute am meisten gefordert – und was davon nimmst du übermorgen in den Stufentest mit?",
  "hausaufgabe": "Schreib deinen Matchplan für den Stufentest auf einen Zettel: deine Lieblingswege, dein Lieblingsdoppel, dein Gegenmittel und dein Matchdart-Ritual. Morgen arbeitest du damit."
 },
 {
  "tag": 79,
  "stufe": 4,
  "titel": "Generalprobe: Matchplan, Kopfkino und Selbstvertrauen",
  "fokus": "mental",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Morgen ist Stufentest. Heute lernst du nichts Neues mehr. Heute rufst du ab, was du kannst, und legst fest, wie du es morgen einsetzt. Eine gute Generalprobe ist kein Härtetest, sondern ein ruhiger Durchlauf, nach dem du mit dem Gefühl ins Bett gehst: Ich weiß, was ich tue.</p>\n<p>Grundlage ist dein <b>Matchplan</b>, den du gestern aufgeschrieben hast. Er beantwortet alle Fragen, die du morgen nicht an der Linie klären willst:</p>\n<ul><li>Welche Wege spiele ich für meine häufigsten Reste, und was ist mein Plan B?</li>\n<li>Auf welches Doppel stelle ich mich, wenn ich die Wahl habe?</li>\n<li>Wie lautet meine Routine, mein Atem-Anker, mein Reset nach Fehlern, mein Matchdart-Ritual?</li>\n<li>Was ist mein Gegenmittel, wenn ich meine Druck-Signatur bemerke?</li></ul>\n<p>Heute testest du diesen Plan im Kleinen. Du spielst ein Leg nach Kopfkino, wirfst die bekannte Startroutine 15/15/15, zählst Doppel-Darts genau nach den Regeln des Stufentests und spielst Reste, wie sie im Leg vorkommen. Wer mehr Zeit hat, findet im Pool zusätzlich ein Halve-It mit Matchaufgaben, den kompletten Thriller und eine Übung zum Stellen mit zwei Darts.</p>\n<p>Wichtig ist die richtige Dosis. Wähle heute lieber ein mittleres Tagesziel als das längste. Müde Wiederholungen prägen eher Fehler ein als Können, und du willst morgen frisch an die Linie gehen. Wenn ein Durchgang heute schlecht läuft, ist das kein schlechtes Omen. Generalproben dürfen holpern. Entscheidend ist, dass du deinen Plan durchziehst und danach weißt, wo du morgen besonders aufmerksam sein willst. Schreib dir nach dem Training genau einen Punkt auf, den du morgen bewusst beachten willst, zum Beispiel „Ausatmen vor jedem Doppel“ oder „nach Fehlwurf: Reset“. Ein Punkt reicht, mehr würde dich nur ablenken.</p>\n<p>Und denk an die Prozessziele: Morgen bewertest du dich nicht nur nach Darts pro Leg und Doppelquote, sondern danach, ob du bei jedem Dart deine Routine hattest. Das kannst du vollständig steuern. Die Zahlen folgen, wenn der Prozess stimmt, und der Stufentest misst ohnehin nur einen Tag von vielen.</p>",
   "vertiefung": [
    {
     "titel": "Wettkampf-Vorbereitung: was Trainer empfehlen",
     "html": "<p>Die Technik- und Mental-Recherche zu diesem Kurs fasst bewährtes Trainerwissen zur Wettkampf-Vorbereitung zusammen. Das meiste davon kennst du inzwischen aus dieser Stufe:</p>\n<ul><li><b>Feste Einwurf-Sequenz:</b> vor jedem Liga- oder Turnierspiel immer gleich, damit Körper und Kopf wissen, dass es jetzt zählt. Deine Sequenz für den Test bekommst du morgen.</li>\n<li><b>Matchsimulation im Training:</b> 501 gegen einen Schatten mit fester Vorgabe, so wie dein Geist.</li>\n<li><b>Checkout-Wege vorher festlegen:</b> Entscheidungen, die du nicht am Board treffen musst, nehmen Druck heraus. Genau dafür ist dein Matchplan da.</li>\n<li><b>Nach dem Match:</b> drei Zeilen Tagebuch. Was lief gut? Was war das Hauptmuster bei Fehlwürfen? Was übe ich als Nächstes?</li></ul>\n<p>Dazu kommen allgemeine Hinweise ohne Gesundheitsversprechen: ausgeruht spielen, nüchtern spielen und bei Kaffee oder Tee bei der gewohnten Menge bleiben. Ein Test ist kein Moment für Experimente, weder beim Material noch bei der Tagesform.</p>\n<p>Diese Punkte sind Erfahrungswissen, keine Studienergebnisse. Sie passen aber gut zu dem, was über Routinen bekannt ist: Eine Meta-Analyse über Sportarten hinweg (Rupprecht, Tran und Gröpel, 2021) fand, dass feste Abläufe vor der Ausführung die Leistung verbessern, im Labor und im Wettkampf, mit und ohne Druck. Ein Matchplan ist im Grunde eine Routine für den ganzen Tag.</p>"
    },
    {
     "titel": "Kopfkino vor dem Leg",
     "html": "<p>Die Kernübung des Tages beginnt mit einer Minute Kopfkino: Du schließt die Augen und spielst ein Leg im Kopf durch. Erste Aufnahme auf die T20, die Darts stecken eng. Der Rest wird kleiner, du stellst dich auf dein Lieblingsdoppel, du sagst Plan A und Plan B an, der Matchdart sitzt. Dann öffnest du die Augen und spielst das Leg wirklich.</p>\n<p>Was weiß man über solche Vorstellungsübungen? Eine Meta-Analyse über 86 Studien (Liu und Kollegen, 2025) fand im Mittel einen mittleren Leistungsvorteil durch mentales Vorstellen, besonders in Kombination mit anderen mentalen Techniken wie Selbstgespräch. Die Autoren selbst bewerten die Qualität der Belege aber als niedrig, und Darts war nicht dabei. Es ist also ein sinnvolles Werkzeug mit ehrlichen Grenzen.</p>\n<p>Damit das Kopfkino wirkt, mach es konkret und ruhig. Nicht „ich spiele ein gutes Leg“, sondern Bilder: der Fuß in der Marke, das Ausatmen, der Punkt im Triple, die Flugbahn. Stell dir auch einen Fehlwurf vor und deinen Reset danach. Das ist kein Pessimismus, sondern Vorbereitung: Im echten Leg wird nicht jeder Dart sitzen, und du willst den Moment schon einmal erlebt haben.</p>\n<p>Morgen vor dem Test kannst du dieselbe Minute Kopfkino einbauen, zum Beispiel nach dem Einwerfen und vor dem ersten Leg.</p>"
    },
    {
     "titel": "Doppel-Darts richtig zählen",
     "html": "<p>Morgen misst du deine Doppelquote über fünf Legs. Damit das Ergebnis stimmt, musst du genau zählen, und das übst du heute mit der Doppelquote-Probe. Die Regeln sind dieselben wie im Stufentest:</p>\n<ul><li>Gezählt wird jeder Dart auf ein Doppel, mit dem du hättest checken können. Bei Rest 40 jeder Dart auf die D20, bei Rest 50 jeder Dart auf das Bullseye.</li>\n<li>Setup-Darts auf Singles zählen nicht, ebenso wenig Darts auf ein Doppel, das kein Finish wäre.</li>\n<li>Die Quote ist Treffer geteilt durch gezählte Darts, mal 100.</li></ul>\n<p>Ein Beispiel: Rest 34, der erste Dart landet in der Single 17 (ein Doppel-Dart, kein Treffer). Rest 17 ist ungerade, der zweite Dart geht als Setup auf die Single 1 (zählt nicht). Rest 16, der dritte Dart trifft die D8 (ein Doppel-Dart, ein Treffer). Ergebnis: zwei Doppel-Darts, ein Treffer.</p>\n<p>Die meisten Spieler zählen beim ersten Mal zu wenig Doppel-Darts, weil sie Fehlwürfe ins Single innen vergessen. Notiere deshalb direkt nach jedem Rest, nicht erst am Ende. Wer heute sauber zählt, muss morgen nicht nachdenken und hat den Kopf frei für den Wurf.</p>\n<p>Zur Einordnung: Selbst Weltklasse-Profis treffen ihre Doppel laut einer Auswertung von PDC-Daten mit rund 40 Prozent pro Dart. Für den Meilenstein dieser Stufe brauchst du 20 Prozent, also halb so viel wie die Besten der Welt.</p>"
    },
    {
     "titel": "Was du bis hierher aufgebaut hast",
     "html": "<p>Bevor du morgen an die Linie gehst, lohnt ein Blick zurück. Wer bis hierher regelmäßig trainiert hat, hat weit mehr als ein paar Übungen gesammelt: Er hat eine Gewohnheit aufgebaut.</p>\n<p>Eine Studie des University College London (Lally und Kollegen) fand, dass Menschen im Mittel 66 Tage brauchten, bis eine neue tägliche Handlung weitgehend automatisch ablief. Ein einzelner verpasster Tag beeinträchtigte das kaum, sehr unregelmäßiges Üben dagegen schon. Wer die Akademie von Anfang an durchlaufen hat, ist inzwischen deutlich über dieser Marke. Wer später eingestiegen ist, ist auf dem besten Weg dorthin. So oder so wird dein Training vom Vorsatz zur Gewohnheit.</p>\n<p>Das gilt auch für vieles am Board: Plan A und Plan B kommen schneller als am ersten Tag dieser Stufe, die Routine läuft, ohne dass du an sie denken musst, und nach einem Fehlwurf greifst du zum Reset, statt zu hadern. Solche Veränderungen tauchen in keiner Einzelzahl auf, aber sie tragen dich durch den Test.</p>\n<p>Deshalb ein Rat für morgen: Geh nicht mit der Frage an die Linie, ob du gut genug bist. Geh mit der Aufgabe an die Linie, deinen Plan umzusetzen. Wenn der Meilenstein fällt, wunderbar. Wenn nicht, zeigt dir der Test, wo die nächsten Schritte liegen, und die Akademie plant sie mit dir. Beides ist ein Erfolg, solange du ehrlich spielst und ehrlich zählst.</p>"
    },
    {
     "titel": "Wenn die Nerven kommen",
     "html": "<p>Am Tag eines Tests ist Nervosität normal. Herzklopfen, feuchte Hände, eine etwas schnellere Atmung: Das alles ist Aktivierung, die dein Körper vor wichtigen Momenten bereitstellt. Sie ist kein Zeichen, dass etwas schiefläuft.</p>\n<p>Zwei Befunde aus der Recherche helfen, das einzuordnen. Eine Auswertung von über 32.000 Checkout-Würfen aus der PDC (Ötting und Kollegen, 2020) fand im Mittel keinen Leistungsabfall unter Druck. Und in einer Studie mit Darts-Anfängern hielten diejenigen, die unter milder Anspannung trainiert hatten, ihre Leistung auch unter großer Anspannung (Oudejans und Pijpers, 2010). Genau das hast du in dieser Stufe getan: Muss-Treffer, Frustration, Puls-Training, Matchdarts und Matches gegen den Geist.</p>\n<p>Deine Werkzeuge für morgen kennst du: den Atem-Anker vor der Aufnahme, die Routine vor jedem Dart, den Reset nach jedem Fehler und dein Gegenmittel aus der Druck-Signatur. Du musst die Nervosität nicht wegdrücken. Es reicht, dass du trotz ihr bei deinem Ablauf bleibst.</p>\n<p>Ein letzter Gedanke: Der Stufentest ist eine Messung, keine Prüfung über deinen Wert als Spieler. Er sagt der Akademie, wie es für dich weitergeht. Mehr nicht, und weniger auch nicht.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du trainierst am Tag vor dem Test besonders lange und intensiv",
     "ursache": "Der Wunsch, noch schnell etwas zu verbessern.",
     "korrektur": "Mittleres Tagesziel wählen. Am Tag vor dem Test zählt Frische mehr als zusätzliche Wiederholungen."
    },
    {
     "bild": "Ein schwaches Probe-Leg verunsichert dich für morgen",
     "ursache": "Die Generalprobe wird als Vorhersage gelesen.",
     "korrektur": "Ein einzelnes Leg schwankt stark. Notiere, was du morgen anders machen willst, und hak die Probe ab."
    },
    {
     "bild": "Beim Zählen der Doppel-Darts vergisst du die Fehlwürfe ins Single innen",
     "ursache": "Nur Treffer und offensichtliche Fehlwürfe bleiben im Gedächtnis.",
     "korrektur": "Direkt nach jedem Rest notieren, jeden Dart auf ein mögliches Finish-Doppel mitzählen."
    },
    {
     "bild": "Du änderst kurz vor dem Test noch Wege oder Material",
     "ursache": "Unsicherheit sucht nach schnellen Lösungen.",
     "korrektur": "Keine Experimente vor dem Test. Du spielst mit dem, was du kennst – das ist dein stärkstes Werkzeug."
    }
   ],
   "merke": [
    "Generalprobe heißt abrufen, nicht neu erfinden.",
    "Dein Matchplan klärt vor dem Test, was du an der Linie nicht entscheiden willst.",
    "Morgen zählt der Prozess: Routine bei jedem Dart, ehrlich zählen."
   ]
  },
  "aufwaermen": {
   "text": "Lies deinen Matchplan einmal laut. Dann 2 Minuten Mobilisation, 6 Aufnahmen locker auf die T20 und je 5 Darts auf deine zwei wichtigsten Doppel.",
   "minuten": 8
  },
  "drills": [
   {
    "id": "t79-d1",
    "titel": "Kopfkino-Leg 501",
    "wie": "<p>Schließ eine Minute lang die Augen und spiel ein Leg im Kopf durch: Scoring, Stellen, Plan A und Plan B, ein Fehlwurf mit Reset, der Matchdart mit Ritual. Dann spielst du ein echtes Leg 501 mit Double-Out, mit voller Routine und nach deinem Matchplan.</p>\n<p>Trage die Darts ein (bei einem Bust zählen alle drei Darts der Aufnahme).</p>",
    "minuten": 10,
    "prio": 1,
    "eingabe": {
     "typ": "darts",
     "label": "Darts im Leg 501"
    },
    "ziel": {
     "leicht": 34,
     "normal": 30,
     "schwer": 26
    },
    "tipp": "Wenn das Leg ganz anders läuft als im Kopfkino, ist das normal – entscheidend ist, ob du nach dem ersten Fehlwurf deinen Reset gemacht hast.",
    "varianten": {
     "leichter": "Ein Leg 301; Ziel dann 22 / 19 / 16.",
     "schwerer": "Zwei Legs 501, gezählt wird der Schnitt (aufgerundet)."
    }
   },
   {
    "id": "t79-d2",
    "titel": "Startroutine 15/15/15",
    "wie": "<p>Die Startroutine, die der Profi Stephen Bunting beschreibt: 15 Darts auf die D16, 15 auf die D20, 15 auf das Bull (nur Bullseye zählt). Volle Kurzroutine vor jedem Dart.</p>\n<p>Zähle alle Treffer. Bunting nennt eine Doppelquote von 50 Prozent als guten Standard für Profis im Match und einen Treffer aus 15 als ordentlichen Start für Anfänger.</p>",
    "minuten": 8,
    "prio": 2,
    "eingabe": {
     "typ": "treffer",
     "von": 45,
     "label": "Treffer (von 45 Darts)"
    },
    "ziel": {
     "leicht": 6,
     "normal": 8,
     "schwer": 10
    },
    "tipp": "Wenn die D20 deutlich schlechter läuft als die D16, prüfe deinen Zielpunkt oben: Viele zielen bei der D20 unbewusst zu weit innen.",
    "varianten": {
     "leichter": "Beim Bull zählen auch Treffer im Single-Bull.",
     "schwerer": "Ersetze das Bull durch dein schwächstes Doppel aus dem Doppel-Profil."
    }
   },
   {
    "id": "t79-d3",
    "titel": "Doppelquote-Probe nach Testregeln",
    "wie": "<p>Spiele diese zehn Reste: 40, 36, 32, 34, 26, 24, 18, 16, 10, 50. Für jeden Rest hast du höchstens 6 Darts. Landet ein Dart innen in der Single, spielst du den neuen Rest weiter. Zähle nach den Testregeln aus der Vertiefung jeden Dart auf ein mögliches Finish-Doppel und die Treffer.</p>\n<p>Berechne deine Doppelquote: Treffer geteilt durch Doppel-Darts, mal 100.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "prozent",
     "label": "Doppelquote aus 10 Resten (%)"
    },
    "ziel": {
     "leicht": 12,
     "normal": 18,
     "schwer": 25
    },
    "tipp": "Wenn du am Ende unsicher bist, wie viele Doppel-Darts es waren, hast du zu spät notiert – ein Strich pro Doppel-Dart direkt nach dem Wurf.",
    "varianten": {
     "leichter": "Nur gerade Reste bis 40, die sich halbieren lassen: 40, 32, 24, 16, 8.",
     "schwerer": "Nur 3 Darts pro Rest, und der Rest 50 wird nur über das Bullseye gespielt."
    }
   },
   {
    "id": "t79-d4",
    "titel": "Scoring-Kalibrierung",
    "wie": "<p>12 Aufnahmen auf die T20 mit voller Routine, in deinem eigenen Takt. Addiere alle Punkte.</p>\n<p>Diese Übung ist keine Jagd auf Bestwerte, sondern eine Kalibrierung: Fühlt sich der Arm frisch an? Läuft der Takt? Notiere einen Satz dazu.</p>",
    "minuten": 8,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 2160,
     "label": "Punkte aus 12 Aufnahmen"
    },
    "ziel": {
     "leicht": 640,
     "normal": 740,
     "schwer": 840
    },
    "tipp": "Wenn die letzten Aufnahmen deutlich schwächer werden, ist das ein Hinweis auf Müdigkeit – dann ist für heute weniger mehr.",
    "varianten": {
     "leichter": "Auf die große 20 statt auf die T20.",
     "schwerer": "Wechsle nach jeder Aufnahme zwischen T20 und T19."
    }
   },
   {
    "id": "t79-d5",
    "titel": "Halve-It mit Matchaufgaben",
    "wie": "<p>Eine eigene Halve-It-Fassung mit Aufgaben aus der Fassung von Paul Nicholson: Start bei 40 Punkten, je eine Aufnahme pro Runde. Runde 1: Punkte in der 20. Runde 2: beliebiges Doppel (Wert jedes getroffenen Doppels). Runde 3: 65+ (die ganze Aufnahme zählt, wenn sie mindestens 65 Punkte bringt). Runde 4: Punkte in der 19. Runde 5: Triangle (alle drei Darts in der 20, dann zählt die ganze Aufnahme). Runde 6: Bull (25 oder 50 pro Dart).</p>\n<p>Erfüllst du eine Aufgabe nicht, wird dein Stand halbiert (aufrunden). Zwei Durchgänge, trag den besseren ein.</p>",
    "minuten": 12,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Bestes Halve-It-Ergebnis (Matchfassung)"
    },
    "ziel": {
     "leicht": 110,
     "normal": 170,
     "schwer": 260
    },
    "tipp": "Wenn die 65+-Runde fast immer halbiert, denk an die Taktik aus Halve-It: Erst sichern, dann angreifen – hier heißt das, alle drei Darts voll auf die T20.",
    "varianten": {
     "leichter": "Ersetze 65+ durch 41+ und Triangle durch „zwei Darts in der 20“.",
     "schwerer": "Hänge eine Runde „Exakt 41“ an: Die Aufnahme muss genau 41 Punkte ergeben."
    }
   },
   {
    "id": "t79-d6",
    "titel": "Thriller komplett",
    "wie": "<p>Das Druckspiel Thriller einer Trainingsplattform in voller Länge: 99 Darts (33 Aufnahmen) auf die 20. Du addierst die Punkte in der 20 (Single 20, Doppel 40, Triple 60). Eine Aufnahme ganz ohne Treffer in der 20 setzt deinen Stand auf 0.</p>\n<p>Trage deinen Stand nach 33 Aufnahmen ein.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Thriller-Stand nach 99 Darts"
    },
    "ziel": {
     "leicht": 700,
     "normal": 1300,
     "schwer": 1900
    },
    "tipp": "Wenn eine Nullrunde dich aus der Bahn wirft, mach den Reset wie im Match: ein Wort, ausatmen, Routine – der Stand ist weg, deine Technik nicht.",
    "varianten": {
     "leichter": "Die verkürzte Fassung mit 60 Darts aus dem Druck-Training.",
     "schwerer": "Eine Aufnahme mit nur einem Treffer in der 20 halbiert deinen Stand, eine ohne Treffer setzt ihn auf 0."
    }
   },
   {
    "id": "t79-d7",
    "titel": "Stellen mit zwei Darts: 131–170",
    "wie": "<p>Ziehe 15 zufällige Reste zwischen 131 und 170. Stell dir vor, der erste Dart der Aufnahme ist schon geworfen: Du hast nur noch zwei Darts. Ziel ist ein Rest bis 110, den du mit zwei Darts checken kannst (also nicht 99, 102, 103, 105, 106, 108 oder 109), oder sogar der Check.</p>\n<p>Zähle die gelungenen Versuche. Vor jedem Versuch sagst du an, welchen Rest du stellen willst.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "treffer",
     "von": 15,
     "label": "Gelungene Stell-Versuche (von 15)"
    },
    "ziel": {
     "leicht": 4,
     "normal": 5,
     "schwer": 7
    },
    "tipp": "Wenn du über 150 oft auf einem schlechten Rest landest, wirf den ersten der beiden Darts auf die T20 und entscheide erst danach, ob der zweite ein Triple oder eine große Single wird.",
    "varianten": {
     "leichter": "Reste zwischen 121 und 150.",
     "schwerer": "Erfolg zählt nur, wenn ein gerader Rest bis 40 oder die 50 stehen bleibt."
    }
   }
  ],
  "challenge": {
   "id": "t79-c",
   "titel": "Zwei Aufnahmen aus dem Stapel",
   "wie": "<p>Ziehe 10 zufällige Reste zwischen 61 und 120. Für jeden Rest hast du zwei Aufnahmen (6 Darts), Double-Out, Plan A und Plan B vor dem ersten Dart, nach einem Fehlwurf gezielt stellen. So sehen die Finish-Phasen im Test aus.</p>\n<p>Zähle die Checks.</p>",
   "eingabe": {
    "typ": "treffer",
    "von": 10,
    "label": "Gecheckte Reste (von 10)"
   },
   "medaillen": {
    "bronze": 3,
    "silber": 4,
    "gold": 6
   },
   "minuten": 12
  },
  "reflexion": "Worauf willst du morgen im Test besonders achten – und welcher Teil deines Matchplans gibt dir das meiste Vertrauen?",
  "hausaufgabe": "Leg deinen Matchplan für morgen bereit und spiel vor dem Einschlafen einmal eine Minute Kopfkino: ein ruhiges Leg mit deiner Routine, einem Fehlwurf, deinem Reset und einem sitzenden Matchdart."
 },
 {
  "tag": 80,
  "stufe": 4,
  "titel": "Stufentest: Matchpraxis",
  "fokus": "test",
  "minuten": 60,
  "test": true,
  "lektion": {
   "html": "<p>Stufe 4 war die Stufe, in der aus dem Werfer ein Matchspieler werden sollte. Schau kurz zurück, was du dir in zwanzig Trainingstagen erarbeitet hast:</p>\n<ul><li>Du gehst jedes Finish mit <b>Plan A und Plan B</b> an und weißt, was nach dem häufigsten Fehlwurf bleibt.</li>\n<li>Du kennst das <b>T20-Muster</b> für 101 bis 120, die Familien der großen Finishes bis 170 und die Bogey-Zahlen.</li>\n<li>Du hast eine <b>feste Routine</b> mit Atem-Anker und einen <b>Reset</b> für Fehler.</li>\n<li>Du hast erlebt, wie sich <b>Druck</b> anfühlt, und dass man ihn trainieren kann.</li>\n<li>Du hast gegen den <b>Geist</b> gespielt und deine Match-Statistik geführt.</li></ul>\n<p>Heute zeigst du, was davon im Ernstfall hält. Nach dem bekannten Einstufungstest der App (fünf Darts auf dein Doppel, fünf auf die T20) spielst du <b>drei Legs 501</b> mit Double-Out. Dabei misst du die zwei Werte, die zusammen den Meilenstein dieser Stufe bilden:</p>\n<ol><li><b>Darts pro Leg:</b> drei Legs im Schnitt in höchstens 27 Darts, also so schnell wie der Geist.</li>\n<li><b>Doppelquote:</b> mindestens 20 Prozent. Damit die Quote aussagekräftiger wird, spielst du im zweiten Drill noch zwei Zusatz-Legs und rechnest die Quote über alle fünf Legs.</li></ol>\n<p><b>Worauf es im Test ankommt:</b> Behandle ihn wie ein echtes Match. Aufwärmen mit deiner festen Einwurf-Sequenz, volle Routine bei jedem Dart, Reset nach Fehlern, Fokus auf den Prozess. Spiele die Legs am Stück und ohne Wiederholung, auch wenn eines schlecht läuft. Ein Test, bei dem man so lange spielt, bis die Zahlen passen, misst nichts.</p>\n<p>Zum Abschluss spielst du noch einmal Catch 20 mit den Resten 81 bis 100, die Challenge vom ersten Tag dieser Stufe. An keiner Zahl siehst du deinen Fortschritt im Finish so direkt.</p>\n<p>Erreichst du den Meilenstein noch nicht, ist das kein Grund zur Sorge. Die Akademie passt deinen Plan an und schiebt gezielte Wiederholungen ein. Erreichst du ihn, wartet Stufe 5: Training mit den Routinen ambitionierter Spieler.</p>\n<p><b>Was in den 20 Tagen dazukam:</b> Zufalls-Checkouts bis 120, Matchrhythmus, Frustration, ungeliebte Doppel, ein Halbzeit-Test und zwei Spieltage. Wenn dir heute ein Rest begegnet, den du sonst meidest, erinnere dich: Genau den hast du geübt.</p>",
   "vertiefung": [
    {
     "titel": "So misst du richtig",
     "html": "<p>Damit dein Testergebnis vergleichbar ist, gelten feste Zählregeln:</p>\n<ul><li><b>Darts pro Leg:</b> Jeder geworfene Dart zählt, auch Darts einer Bust-Aufnahme. Bei einem Bust zählen alle drei Darts der Aufnahme, auch wenn du dich schon mit dem ersten überworfen hast. Den Schnitt der drei Legs rundest du auf.</li>\n<li><b>Doppelquote:</b> Gezählt werden nur Darts auf ein Doppel, mit dem du das Leg hättest beenden können. Bei Rest 40 also jeder Dart auf die D20, bei Rest 50 jeder Dart aufs Bullseye. Setup-Darts auf Singles zählen nicht, ebenso wenig Darts auf ein Doppel, das kein Finish wäre.</li>\n<li><b>Quote berechnen:</b> Getroffene Finish-Doppel geteilt durch die gezählten Darts, mal 100. Vier Checks bei 20 Doppel-Darts ergeben 20 Prozent.</li></ul>\n<p>Ein Beispiel: In einem Leg wirfst du bei Rest 32 drei Darts, der erste landet in der Single 16, der zweite verfehlt die D8, der dritte trifft. Das sind drei Doppel-Darts (einer auf D16, zwei auf D8) und ein Treffer.</p>\n<p>Notiere die Werte direkt nach jedem Leg. Wer sie am Ende aus dem Gedächtnis rekonstruiert, zählt fast immer zu wenig Doppel-Darts.</p>"
    },
    {
     "titel": "Wie aussagekräftig sind drei Legs?",
     "html": "<p>Drei Legs sind eine kleine Stichprobe. Nach dem Streumodell aus unserer Recherche schwankt die Darts-Zahl eines einzelnen Legs bei einem Spieler deines Niveaus leicht zwischen etwa 22 und 35 Darts, ohne dass sich an seinem Können etwas geändert hat. Über drei Legs gleicht sich das teilweise aus, aber nicht vollständig.</p>\n<p>Noch stärker schwankt die Doppelquote. Bei wenigen Doppel-Darts macht ein einziger Treffer mehr oder weniger schnell zehn Prozentpunkte aus. Genau deshalb rechnest du sie über fünf Legs statt über drei.</p>\n<p>Was heißt das für dich? Ein knapp verfehlter Meilenstein ist kein Beweis, dass du noch nicht so weit bist, und ein knapp erreichter kein Beweis des Gegenteils. Die App betrachtet deshalb nicht nur diesen einen Test, sondern auch deine Ergebnisse der letzten Tage. Vergleiche selbst: Wie viele Legs hast du gegen den Geist gewonnen? Wie haben sich Catch 20 und Bob’s 27 entwickelt?</p>\n<p>Die Einstufung ist ein Werkzeug, um dein Training passend zu machen, keine Note.</p>\n<p>Ein praktischer Tipp für den Fall, dass ein Leg völlig misslingt: Spiel es trotzdem zu Ende und notiere ehrlich. Ein Ausreißer gehört zu deinem echten Leistungsbild, genauso wie ein ungewöhnlich gutes Leg. Wer Ausreißer nach unten streicht, betrügt nur sich selbst und bekommt einen Plan, der nicht zu ihm passt.</p>"
    },
    {
     "titel": "Die Test-Vorbereitung: deine Einwurf-Sequenz",
     "html": "<p>Vor einem Liga- oder Turnierspiel lohnt sich eine feste Einwurf-Sequenz, immer gleich, damit dein Körper weiß: Jetzt zählt es. Ein Vorschlag, den du heute zum ersten Mal als Test-Aufwärmen nutzt:</p>\n<ol><li>Zwei Minuten Mobilisation: Schultern kreisen, Handgelenke lockern, Finger öffnen und schließen.</li>\n<li>Drei Darts aufs Bull, um die Mitte zu finden.</li>\n<li>Sechs Aufnahmen auf die T20, ohne zu zählen.</li>\n<li>Ein Doppel-Rundgang: je drei Darts auf D20, D16, D10 und D8.</li>\n<li>Zwei Runden Box-Atmung.</li></ol>\n<p>Die Sequenz dauert etwa zehn Minuten. Wichtiger als ihr genauer Inhalt ist, dass sie gleich bleibt. Wenn du sie ab heute vor jedem Test und jedem echten Match nutzt, wird sie zu einem Signal, das dich in den Wettkampfmodus bringt.</p>\n<p>Achte beim Einwerfen nicht auf Trefferzahlen. Ein schwacher Doppel-Rundgang sagt nichts über das erste Leg. Die Sequenz soll Arm und Kopf auf Betriebstemperatur bringen, nicht schon die Leistung messen. Wer beim Einwerfen zählt, nimmt oft einen schlechten Eindruck mit in den Test.</p>\n<p>Gesundheitlich gilt wie immer: Aufwärmen ist kurz und locker, kein Krafttraining. Bei Schmerzen im Wurfarm wird nicht getestet, sondern pausiert.</p>"
    },
    {
     "titel": "Rückblick: deine Werkzeuge für Stufe 5",
     "html": "<p>Stufe 5 baut direkt auf dem auf, was du hier gelernt hast. Bevor du weitergehst, lohnt ein ehrlicher Blick auf deine Werkzeuge:</p>\n<ul><li><b>Plan-B-Heft:</b> Kennst du die Reste 61 bis 120 mit Plan A und Plan B, ohne nachzudenken? Wenn nicht, bleibt das Heft in Stufe 5 dein täglicher Begleiter.</li>\n<li><b>Routine:</b> Läuft sie in jeder Aufnahme gleich lang ab, auch beim Doppel? Ein kurzes Video beantwortet die Frage in fünf Minuten.</li>\n<li><b>Atem-Anker und Reset:</b> Setzt du sie automatisch ein, oder musst du daran denken?</li>\n<li><b>Statistik:</b> Weißt du, ob du Legs eher beim Scoring oder am Doppel verlierst?</li></ul>\n<p>Was du in einem dieser Punkte noch nicht sicher beherrschst, ist kein Hindernis für Stufe 5. Es ist dein persönlicher Schwerpunkt für die nächsten Wochen. Notiere ihn auf deinem Routine-Zettel.</p>\n<p>Ein guter Weg, die Punkte zu überprüfen, ist ein kurzer Selbsttest ohne Board: Lass dir fünf zufällige Reste zwischen 61 und 170 nennen und sag Plan A und Plan B. Spiel deine Routine einmal im Kopf durch und stopp die Zeit. Und schau in deine Statistik vom Match gegen den Geist. In zehn Minuten weißt du, wo du stehst.</p>"
    },
    {
     "titel": "Wie es weitergeht",
     "html": "<p>Erreichst du beide Meilenstein-Werte, geht es mit Stufe 5 weiter. Dort trainierst du in Blöcken mit Statistik, wie es ambitionierte Ligaspieler tun, spielst gegen einen schnelleren Geist und bereitest dich auf Turniertage, fremde Boards und Geräuschkulissen vor.</p>\n<p>Verfehlst du einen der Werte, schaut die App auf deine Ergebnisse und schlägt dir Wiederholungstage oder Schwächen-Module vor. Liegt es an den Darts pro Leg, kommen Scoring und Stellen dran; liegt es an der Doppelquote, die Doppel- und Druckübungen. Das ist kein Zurückfallen, sondern genau das Prinzip guten Trainings: testen, gezielt üben, erneut testen.</p>\n<p>Ein Wort zur Motivation: Fortschritt im Darts verläuft in Wellen. Es gibt Wochen, in denen sich scheinbar nichts tut, und dann einen Tag, an dem plötzlich alles zusammenpasst. Wer in diesen Wochen weiter regelmäßig und gezielt trainiert, erlebt diesen Tag.</p>\n<p>Und vergiss nicht, worum es eigentlich geht: Darts soll Spaß machen. Die Zahlen, Tests und Statistiken sind Werkzeuge, mit denen du besser wirst, aber der eigentliche Lohn ist der Moment, in dem im Match der Matchdart sitzt, weil du ihn hundertmal vorbereitet hast.</p>"
    }
   ],
   "fehler": [
    {
     "bild": "Du spielst so lange Legs, bis das Ergebnis passt",
     "ursache": "Der Test wird als Prüfung empfunden, die man bestehen muss.",
     "korrektur": "Drei Legs am Stück, ohne Wiederholung; das Ergebnis ist eine Messung, kein Urteil."
    },
    {
     "bild": "Die Doppelquote ist unrealistisch hoch oder niedrig",
     "ursache": "Setup-Darts mitgezählt oder Doppel-Darts vergessen.",
     "korrektur": "Nur Darts auf ein Finish-Doppel zählen und direkt nach jedem Leg notieren."
    },
    {
     "bild": "Das erste Leg ist das schwächste",
     "ursache": "Aufwärmen fehlt oder war zu kurz.",
     "korrektur": "Die Einwurf-Sequenz aus der Vertiefung komplett durchspielen, bevor das erste Leg beginnt."
    },
    {
     "bild": "Nach einem schlechten Leg willst du im nächsten alles aufholen",
     "ursache": "Ergebnis-Denken: Der Schnitt soll gerettet werden.",
     "korrektur": "Reset zwischen den Legs; jedes Leg beginnt bei 501 mit Prozessziel."
    }
   ],
   "merke": [
    "Doppelquote = Finish-Treffer geteilt durch Darts auf Finish-Doppel, mal 100.",
    "Behandle den Test wie ein echtes Match – ohne Wiederholung.",
    "Vergleiche Catch 20 mit deinem Wert vom ersten Tag dieser Stufe."
   ]
  },
  "aufwaermen": {
   "text": "Deine Einwurf-Sequenz: 2 Minuten Mobilisation, 3 Darts aufs Bull, 6 Aufnahmen T20, Doppel-Rundgang mit je 3 Darts auf D20, D16, D10 und D8, dann zwei Runden Box-Atmung.",
   "minuten": 10
  },
  "drills": [
   {
    "id": "t80-d1",
    "titel": "Meilenstein: Darts pro Leg",
    "wie": "<p>Spiele drei Legs 501 mit Double-Out am Stück, mit voller Routine und Reset. Notiere für jedes Leg die geworfenen Darts und die Darts auf Finish-Doppel samt Treffern. Bilde den Durchschnitt der Darts (aufgerundet). Meilenstein: höchstens 27 Darts im Schnitt.</p>",
    "minuten": 15,
    "prio": 1,
    "eingabe": {
     "typ": "darts",
     "label": "Darts pro Leg im Schnitt (3 Legs 501, aufgerundet)"
    },
    "ziel": {
     "leicht": 30,
     "normal": 27,
     "schwer": 24
    },
    "tipp": "Wenn ein Leg früh schiefgeht, nicht das nächste „aufholen“ wollen – jedes Leg ist ein neues Leg mit voller Routine.",
    "varianten": {
     "leichter": "Der Schnitt aus den besten zwei von drei Legs zählt.",
     "schwerer": "Fünf Legs, der Schnitt aller fünf zählt."
    }
   },
   {
    "id": "t80-d2",
    "titel": "Meilenstein: Doppelquote über fünf Legs",
    "wie": "<p>Spiele im Anschluss zwei weitere Legs 501 und zähle wieder alle Darts auf Finish-Doppel und die Treffer. Berechne die Doppelquote über alle fünf Legs (drei aus dem ersten Drill plus diese zwei): Treffer geteilt durch Doppel-Darts, mal 100. Meilenstein: mindestens 20 Prozent.</p>",
    "minuten": 12,
    "prio": 2,
    "eingabe": {
     "typ": "prozent",
     "label": "Doppelquote über 5 Legs (%)"
    },
    "ziel": {
     "leicht": 15,
     "normal": 20,
     "schwer": 27
    },
    "tipp": "Wenn die Quote niedrig ist, obwohl du die Doppel im Training triffst, prüfe, ob du im Leg die Routine verkürzt – das ist der häufigste Grund.",
    "varianten": {
     "leichter": "Quote nur über die drei Legs aus dem ersten Drill.",
     "schwerer": "Sieben Legs insgesamt."
    }
   },
   {
    "id": "t80-d3",
    "titel": "Catch 20: die Reste 61–80",
    "wie": "<p>Reste von 61 bis 80 der Reihe nach, je höchstens 6 Darts, Double-Out. Punkte: Check mit 2 Darts = 3, mit 3 Darts = 2, mit 4 bis 6 Darts = 1. Vergleiche mit deinem Wert vom ersten Tag dieser Stufe.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 60,
     "label": "Catch-Punkte 61–80"
    },
    "ziel": {
     "leicht": 10,
     "normal": 13,
     "schwer": 17
    },
    "tipp": "Wenn du nach einer schwachen ersten Aufnahme auf ungeraden Resten landest, fehlt der Plan B – sag ihn vor jedem Rest an.",
    "varianten": {
     "leichter": "9 Darts pro Rest, nur Checks zählen.",
     "schwerer": "Nur 3 Darts pro Rest."
    }
   },
   {
    "id": "t80-d4",
    "titel": "Bob’s 27 – der Vergleich",
    "wie": "<p>Bob’s 27 nach den Kursregeln (Start 27, D1 bis D20 und Bull, je drei Darts, Treffer addieren, drei Fehlwürfe ziehen ab, Ende bei 0 oder darunter). Bis zu zwei Durchgänge. Trage für den besseren Durchgang die Runde ein, in der das Spiel endete (D1 = 1 bis Bull = 21, alles überstanden = 22), und vergleiche mit deinen Werten aus dieser Stufe.</p>",
    "minuten": 15,
    "prio": 2,
    "eingabe": {
     "typ": "punkte",
     "max": 22,
     "label": "Runde, in der das Spiel endete (1–21, alles überstanden = 22)"
    },
    "ziel": {
     "leicht": 11,
     "normal": 16,
     "schwer": 21
    },
    "tipp": "Wenn du in der zweiten Hälfte scheiterst, liegt es oft an den ungeraden Doppeln – sie gehören in dein Training für Stufe 5.",
    "varianten": {
     "leichter": "Light-Variante: ins Minus gehen erlaubt, eingetragen wird die Runde, in der du erstmals auf 0 oder darunter fällst.",
     "schwerer": "Nur ein Durchgang."
    }
   },
   {
    "id": "t80-d5",
    "titel": "121 mit Banker",
    "wie": "<p>Start 121, 9 Darts pro Zahl, Double-Out. Check: eine Zahl höher. Fehlschlag: zurück auf den Banker (die letzte Zahl, die du mit den ersten 3 Darts gecheckt hast, sonst 121). 15 Minuten. Trage die höchste gecheckte Zahl ein.</p>",
    "minuten": 15,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "Höchste gecheckte Zahl"
    },
    "ziel": {
     "leicht": 122,
     "normal": 123,
     "schwer": 125
    },
    "tipp": "Wenn du in der dritten Aufnahme oft keinen Weg mehr hast, plane schon in der zweiten auf ein Doppel.",
    "varianten": {
     "leichter": "12 Darts pro Zahl.",
     "schwerer": "6 Darts pro Zahl."
    }
   },
   {
    "id": "t80-d6",
    "titel": "JDC Challenge – Vergleichswert",
    "wie": "<p>Spiele die JDC Challenge wie im Shanghai-Training: Shanghai 10–15, je ein Dart auf D1 bis D20 und Bull (Doppel = 50, Bullseye = 100), Shanghai 15–20, Shanghai = 100 Bonus. Trage die Punkte ein und vergleiche Farbgrad und Wert mit deinem ersten Durchgang.</p>",
    "minuten": 10,
    "prio": 3,
    "eingabe": {
     "typ": "punkte",
     "label": "JDC-Punkte"
    },
    "ziel": {
     "leicht": 500,
     "normal": 620,
     "schwer": 750
    },
    "tipp": "Wenn die Shanghai-Teile gut, die Doppel-Runde aber schwach ist, deckt sich das vermutlich mit deiner Doppelquote – ein klarer Hinweis für Stufe 5.",
    "varianten": {
     "leichter": "Nur die Doppel-Runde (21 Darts), jedes Doppel 50, Bullseye 100; Ziel dann 150 / 200 / 300.",
     "schwerer": "Zwei Durchgänge, der schwächere zählt."
    }
   }
  ],
  "challenge": {
   "id": "t80-c",
   "titel": "Catch 20: die Reste 81–100 – die Revanche",
   "wie": "<p>Die Challenge vom ersten Tag dieser Stufe: Reste von 81 bis 100 der Reihe nach, je höchstens 6 Darts, Double-Out. Punkte: Check mit 2 Darts = 3, mit 3 Darts = 2, mit 4 bis 6 Darts = 1; 99 mit 3 Darts = 3. Vor jedem Rest Plan A und Plan B. Vergleiche mit deinem Startwert.</p>",
   "eingabe": {
    "typ": "punkte",
    "max": 60,
    "label": "Catch-Punkte 81–100"
   },
   "medaillen": {
    "bronze": 7,
    "silber": 10,
    "gold": 14
   },
   "minuten": 15
  },
  "reflexion": "Was hat dich in dieser Stufe als Matchspieler am meisten weitergebracht – und in welcher Situation spürst du noch den meisten Druck?",
  "hausaufgabe": "Schreib deine drei wichtigsten Erkenntnisse aus Stufe 4 und deinen persönlichen Schwerpunkt für Stufe 5 auf deinen Routine-Zettel."
 }
];
