// Stufe 4 – Matchpraxis (Tage 37–48), Darts-Akademie v2 (siehe docs/KURS-SPEC.md „Version 2“)
// Zielwerte: Kurs-Richtwerte, kalibriert mit dem Streumodell aus docs/kurs-research/03 (σ ≈ 13–17 mm).
export const stufen = [{
 "n": 4,
 "name": "Matchpraxis",
 "ziel": "Du spielst 501 mit Plan: Du kennst Checkout-Wege bis 170 samt Plan B nach einem Fehlwurf, hältst unter Druck an deiner Routine fest und wirfst deine Doppel auch dann sauber, wenn es zählt.",
 "fuer": "Für Spieler mit sicherem Scoring um 50–58 Punkte pro Aufnahme, die Checkouts bis 100 kennen und jetzt Legs und Matches gewinnen wollen.",
 "meilenstein": "Drei Legs 501 (Double-Out) im Schnitt in höchstens 27 Darts (entspricht einem 3-Dart-Average von gut 55) und eine Doppelquote von mindestens 20 % über die Test-Legs."
}];

export const tage = [
 {
  "tag": 37,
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
    "id": "t37-d1",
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
    "id": "t37-d2",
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
    "id": "t37-d3",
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
    "id": "t37-d4",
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
    "id": "t37-d5",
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
    "id": "t37-d6",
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
   "id": "t37-c",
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
  "tag": 38,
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
    "id": "t38-d1",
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
    "id": "t38-d2",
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
    "id": "t38-d3",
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
    "id": "t38-d4",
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
    "id": "t38-d5",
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
    "id": "t38-d6",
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
    "id": "t38-d7",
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
   "id": "t38-c",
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
  "tag": 39,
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
    "id": "t39-d1",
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
    "id": "t39-d2",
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
    "id": "t39-d3",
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
    "id": "t39-d4",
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
    "id": "t39-d5",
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
    "id": "t39-d6",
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
    "id": "t39-d7",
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
   "id": "t39-c",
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
  "tag": 40,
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
    "id": "t40-d1",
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
    "id": "t40-d2",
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
    "id": "t40-d3",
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
    "id": "t40-d4",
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
    "id": "t40-d5",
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
    "id": "t40-d6",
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
    "id": "t40-d7",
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
   "id": "t40-c",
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
  "tag": 41,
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
    "id": "t41-d1",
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
    "id": "t41-d2",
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
    "id": "t41-d3",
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
    "id": "t41-d4",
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
    "id": "t41-d5",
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
    "id": "t41-d6",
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
   "id": "t41-c",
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
  "tag": 42,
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
    "id": "t42-d1",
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
    "id": "t42-d2",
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
    "id": "t42-d3",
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
    "id": "t42-d4",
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
    "id": "t42-d5",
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
    "id": "t42-d6",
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
    "id": "t42-d7",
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
   "id": "t42-c",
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
  "tag": 43,
  "stufe": 4,
  "titel": "Atmung und Puls unter Kontrolle",
  "fokus": "atmung",
  "minuten": 45,
  "test": false,
  "lektion": {
   "html": "<p>Wenn es eng wird, beschleunigt sich der Puls, die Atmung wird flach und schnell, die Schultern gehen hoch. Das ist eine völlig normale Stressreaktion. Für eine Präzisionssportart wie Darts ist sie aber ungünstig: Muskelspannung und leichtes Zittern machen den Wurf unruhiger, und der Kopf wird hektischer. Vielleicht hast du genau das gestern im Druck-Training an dir beobachtet.</p>\n<p>Die Atmung ist der einfachste Hebel, um gegenzusteuern, denn anders als den Puls kannst du sie direkt beeinflussen. Drei Techniken haben sich in der Praxis bewährt:</p>\n<ul><li><b>Ausatmen vor dem Wurf:</b> Atme ruhig ein und lass die Luft langsam ausströmen. Viele Spieler werfen am Ende der Ausatmung oder in der kurzen natürlichen Pause danach. Wichtig ist, beim langen Zielen nicht die Luft anzuhalten.</li>\n<li><b>Lange Ausatmung zwischen den Aufnahmen:</b> Auf dem Weg zum Board oder beim Pfeileziehen etwa vier Sekunden ein und sechs Sekunden aus. Eine verlängerte Ausatmung wird allgemein als beruhigend empfunden.</li>\n<li><b>Box-Atmung in Pausen:</b> vier Sekunden ein, vier halten, vier aus, vier halten, zwei bis drei Durchgänge. Gut vor einem Match oder zwischen zwei Legs.</li></ul>\n<p>Heute trainierst du zusätzlich mit <b>erhöhtem Puls</b>. Das ist ein einfacher Trick, um die körperliche Seite von Matchdruck nachzustellen: Mit ein paar Kniebeugen oder Hampelmännern bringst du den Puls nach oben und wirfst dann sofort auf Doppel. Du wirst merken, wie viel schwerer das ist, und wie sehr dir zwei bewusste Ausatmungen helfen, wieder ruhig zu werden. Mach die Übungen nur in einem Umfang, der für dich körperlich unbedenklich ist.</p>\n<p>Ehrlich gesagt: Atmung ist kein Zaubertrick, der jeden Wurf rettet, und für Darts gibt es dazu kaum eigene Studien. Aber sie ist ein Anker, den du überallhin mitnimmst, in die Liga, ins Turnier, zum entscheidenden Matchdart. Am Ende des Tages baust du sie als festen Schritt in deine Routine ein, sodass du nicht mehr daran denken musst.</p>",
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
    "id": "t43-d1",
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
    "id": "t43-d2",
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
    "id": "t43-d3",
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
    "id": "t43-d4",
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
    "id": "t43-d5",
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
    "id": "t43-d6",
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
    "id": "t43-d7",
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
   "id": "t43-c",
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
  "tag": 44,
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
    "id": "t44-d1",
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
    "id": "t44-d2",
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
    "id": "t44-d3",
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
    "id": "t44-d4",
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
    "id": "t44-d5",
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
    "id": "t44-d6",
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
    "id": "t44-d7",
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
   "id": "t44-c",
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
  "tag": 45,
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
    "id": "t45-d1",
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
    "id": "t45-d2",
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
    "id": "t45-d3",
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
    "id": "t45-d4",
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
    "id": "t45-d5",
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
    "id": "t45-d6",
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
   "id": "t45-c",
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
  "tag": 46,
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
    "id": "t46-d1",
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
    "id": "t46-d2",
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
    "id": "t46-d3",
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
    "id": "t46-d4",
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
    "id": "t46-d5",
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
    "id": "t46-d6",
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
   "id": "t46-c",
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
  "tag": 47,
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
    "id": "t47-d1",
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
    "id": "t47-d2",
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
    "id": "t47-d3",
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
    "id": "t47-d4",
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
    "id": "t47-d5",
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
    "id": "t47-d6",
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
   "id": "t47-c",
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
  "tag": 48,
  "stufe": 4,
  "titel": "Stufentest: Matchpraxis",
  "fokus": "test",
  "minuten": 60,
  "test": true,
  "lektion": {
   "html": "<p>Stufe 4 war die Stufe, in der aus dem Werfer ein Matchspieler werden sollte. Schau kurz zurück, was du dir in zwölf Trainingstagen erarbeitet hast:</p>\n<ul><li>Du gehst jedes Finish mit <b>Plan A und Plan B</b> an und weißt, was nach dem häufigsten Fehlwurf bleibt.</li>\n<li>Du kennst das <b>T20-Muster</b> für 101 bis 120, die Familien der großen Finishes bis 170 und die Bogey-Zahlen.</li>\n<li>Du hast eine <b>feste Routine</b> mit Atem-Anker und einen <b>Reset</b> für Fehler.</li>\n<li>Du hast erlebt, wie sich <b>Druck</b> anfühlt, und dass man ihn trainieren kann.</li>\n<li>Du hast gegen den <b>Geist</b> gespielt und deine Match-Statistik geführt.</li></ul>\n<p>Heute zeigst du, was davon im Ernstfall hält. Nach dem bekannten Einstufungstest der App (fünf Darts auf dein Doppel, fünf auf die T20) spielst du <b>drei Legs 501</b> mit Double-Out. Dabei misst du die zwei Werte, die zusammen den Meilenstein dieser Stufe bilden:</p>\n<ol><li><b>Darts pro Leg:</b> drei Legs im Schnitt in höchstens 27 Darts, also so schnell wie der Geist.</li>\n<li><b>Doppelquote:</b> mindestens 20 Prozent. Damit die Quote aussagekräftiger wird, spielst du im zweiten Drill noch zwei Zusatz-Legs und rechnest die Quote über alle fünf Legs.</li></ol>\n<p><b>Worauf es im Test ankommt:</b> Behandle ihn wie ein echtes Match. Aufwärmen mit deiner festen Einwurf-Sequenz, volle Routine bei jedem Dart, Reset nach Fehlern, Fokus auf den Prozess. Spiele die Legs am Stück und ohne Wiederholung, auch wenn eines schlecht läuft. Ein Test, bei dem man so lange spielt, bis die Zahlen passen, misst nichts.</p>\n<p>Zum Abschluss spielst du noch einmal Catch 20 mit den Resten 81 bis 100, die Challenge vom ersten Tag dieser Stufe. An keiner Zahl siehst du deinen Fortschritt im Finish so direkt.</p>\n<p>Erreichst du den Meilenstein noch nicht, ist das kein Grund zur Sorge. Die Akademie passt deinen Plan an und schiebt gezielte Wiederholungen ein. Erreichst du ihn, wartet Stufe 5: Training mit den Routinen ambitionierter Spieler.</p>",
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
    "id": "t48-d1",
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
    "id": "t48-d2",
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
    "id": "t48-d3",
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
    "id": "t48-d4",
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
    "id": "t48-d5",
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
    "id": "t48-d6",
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
   "id": "t48-c",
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
