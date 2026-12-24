// Darts-Akademie – Stufe 3 „Scoring & Finish" (Tage 41–60), Format v2, Version 3 mit 20 Tagen (siehe docs/KURS-SPEC.md)
// Zielwerte: Kurs-Richtwerte aus docs/kurs-research/03 (Streumodell, eher optimistisch) und belegten Ratgeber-Staffeln, bewusst konservativ.
// Alle Checkout-Wege und Bogey-Rechnungen wurden per Skript geprüft.
export const stufen = [
  {
    "n": 3,
    "name": "Scoring & Finish",
    "ziel": "Du punktest konstant um 50 pro Aufnahme, weichst bei Blockaden sicher auf T19 oder T18 aus, meidest die Bogey-Zahlen und spielst jeden Rest von 2 bis 100 mit einem festen Standardweg, auch nach einem halben Treffer.",
    "fuer": "Für Spieler, die Stand, Griff und Wurf im Griff haben, ihre Pfeile gruppieren und Doppel bis 40 auschecken können (3-Dart-Average etwa 40–50).",
    "meilenstein": "10 Aufnahmen auf die T20 mit mindestens 480 Punkten und mindestens 4 von 10 zufälligen Finishes zwischen 41 und 80 gecheckt, mit je zwei Aufnahmen (6 Darts)."
  }
];

export const tage = [
  {
    "tag": 41,
    "stufe": 3,
    "titel": "Die 100er-Marke: Scoring mit System",
    "fokus": "scoring",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Willkommen in Stufe 3. Bis hierher hast du gelernt, wie man steht, greift und wirft, und deine Pfeile landen inzwischen in einem erkennbaren Muster. Ab heute geht es um die zwei Dinge, die ein Leg wirklich entscheiden: <b>Punkte machen</b> und <b>auschecken</b>. Die ersten Tage dieser Stufe gehören dem Scoring, danach wandert der Fokus Schritt für Schritt zum Finish.</p>\n<p>Die wichtigste Zahl für den Anfang ist die <b>100</b>. Eine 100er-Aufnahme klingt nach Profi, ist aber erstaunlich erreichbar: <b>T20 + S20 + S20 = 100</b>. Du brauchst also nur ein einziges Triple und zwei Pfeile, die im 20er-Segment bleiben. Daraus folgt der Kern des heutigen Tages: Ein Single 20 ist kein Fehlwurf. Fehlwürfe sind die Pfeile, die in die 5 oder die 1 rutschen.</p>\n<p>Warum ist das so wichtig? Weil die meisten Spieler auf deinem Niveau nicht an zu wenigen Triples scheitern, sondern an den Ausreißern links und rechts. Eine Aufnahme mit T20, S20 und S5 bringt 85, eine mit T20, S1 und S5 nur 66. Wer seine Pfeile im Segment hält, hebt seinen Schnitt, ohne ein einziges Triple mehr zu treffen.</p>\n<p>Der zweite Baustein heißt <b>Zählen</b>. Ab heute notierst du in jedem Scoring-Drill die Punkte jeder Aufnahme. Das fühlt sich anfangs lästig an, ist aber der Unterschied zwischen Training und Herumwerfen. Wer zählt, sieht Muster: Wird die dritte Aufnahme in Folge schwächer? Bricht die Leistung nach 15 Minuten ein? Ohne Zahlen bleibt das ein Bauchgefühl.</p>\n<p>Heute legst du deinen <b>Referenzwert</b> für die ganze Stufe fest: 10 Aufnahmen auf die T20, alle Punkte zusammengezählt. Am Ende der Stufe wirfst du genau diesen Test noch einmal. Der Meilenstein liegt bei 480 Punkten, also durchschnittlich 48 pro Aufnahme. Wenn du heute darunter liegst, ist das völlig in Ordnung: Genau dafür gibt es die nächsten neunzehn Tage.</p>\n<p>Eine Bitte für heute: Bleib bei der T20, auch wenn ein Pfeil das Triple verdeckt. Das Ausweichen auf die T19 kennst du aus Stufe 2; in drei Tagen baust du es aus. Heute geht es nur darum, deine Grundleistung auf dem wichtigsten Feld des Boards ehrlich zu messen.</p>",
      "vertiefung": [
        {
          "titel": "Die Mathematik der 100er-Aufnahme",
          "html": "<p>Lass uns ausrechnen, was eine 100 wirklich verlangt. Mit drei Pfeilen gibt es viele Wege dorthin, aber auf deinem Niveau führt fast jeder über genau ein Triple: T20 plus zwei Singles 20 ergibt 100, T20 plus S20 plus S1 nur 81, T20 plus S20 plus S5 genau 85. Zwei Triples in einer Aufnahme sind ein Bonus, kein Plan.</p>\n<p>Wie oft triffst du die T20? Eine Modellrechnung im Recherche-Dossier des Kurses (gleichmäßige Streuung um den Zielpunkt) ordnet Spielern mit einem 3-Dart-Average um 45 bis 55 eine T20-Quote von grob 9 bis 13 Prozent pro Pfeil zu. Das heißt: Pro Aufnahme hast du also eine Chance von grob einem Viertel bis einem Drittel, überhaupt ein Triple zu treffen. Eine 100 schaffst du also nicht jede Aufnahme, sondern vielleicht in jeder siebten bis zehnten.</p>\n<p>Zum Vergleich: Selbst die Top 16 der PDC trafen in einer wissenschaftlichen Auswertung der Saison 2019 die T20 nur bei etwa 41 Prozent ihrer Versuche. Auch Weltklassespieler verfehlen also mehr als jeden zweiten Pfeil auf das Triple. Der Unterschied liegt darin, wo die Fehlwürfe landen: fast immer im Segment.</p>\n<p>Eine grobe Faustformel aus demselben Modell lautet: Scoring-Schnitt ungefähr 38 plus 1,75 mal deine T20-Quote in Prozent. Bei 10 Prozent landest du bei etwa 55 Punkten pro Aufnahme, bei 15 Prozent bei etwa 64. Das ist eine Modellrechnung, keine Messung echter Spieler, aber sie zeigt eine Richtung: Jeder Prozentpunkt auf der T20 bringt dir fast zwei Punkte pro Aufnahme.</p>"
        },
        {
          "titel": "Warum Zählen dich besser macht",
          "html": "<p>Es gibt eine Studie, die für deinen Trainingsalltag besonders wichtig ist. Forscher um Duffy, Baluch und Ericsson befragten 2004 Profi- und Amateur-Dartspieler zu ihrem Training. Ergebnis: Die Stunden <b>gezielten Alleintrainings</b> hingen deutlich mit dem Average zusammen, die Stunden im Wettkampf dagegen kaum. Das Original ist eine Befragung, kein Experiment, aber der Befund passt zu dem, was man über Lernen generell weiß.</p>\n<p>Gezieltes Training hat ein paar typische Merkmale: ein klares Ziel pro Einheit, sofortiges Feedback, volle Konzentration und Aufgaben, die leicht über dem aktuellen Können liegen. Das Notieren deiner Punkte erfüllt gleich zwei davon. Du bekommst Feedback, das genauer ist als dein Gefühl, und du siehst, ob ein Drill zu leicht oder zu schwer war.</p>\n<p>Praktisch heißt das: Leg dir einen Block oder eine Notiz-App neben das Board. Schreib nach jeder Aufnahme nur eine Zahl auf. Am Ende eines Drills rechnest du Summe und Schnitt aus. Mehr Bürokratie braucht es nicht. Nach ein paar Tagen erkennst du, ob du morgens oder abends besser wirfst, ob du nach 20 Minuten nachlässt und welche Drills dich wirklich weiterbringen.</p>\n<p>Ein letzter Punkt: Notiere ehrlich. Ein Pfeil, der auf dem Draht zwischen T20 und S20 steckt, zählt dort, wo seine Spitze im Board sitzt. Wer sich die Zahlen schönrechnet, bekommt im Kurs zu schwere Ziele, und die Stufe wird unnötig frustrierend.</p>"
        },
        {
          "titel": "Segment-Treue: die 5 und die 1 sind deine Gegner",
          "html": "<p>Schau dir die Nachbarn der 20 an: links die 5, rechts die 1. Das sind zwei der kleinsten Zahlen des ganzen Boards. Wer seitlich aus der 20 rutscht, verliert pro Pfeil 15 bis 19 Punkte. Wer dagegen hoch oder tief im Segment bleibt, verliert im Vergleich zum Triple 40 Punkte, behält aber 20.</p>\n<p>Genau hier liegt ein Denkfehler, den viele Spieler auf Kneipenniveau machen: Sie bewerten jede Aufnahme danach, ob ein Triple dabei war. Sinnvoller ist eine zweite Frage: Wie viele meiner Pfeile sind im Segment geblieben? Das Recherche-Dossier zeigt, dass diese Zahl ein viel stabileres Signal für dein Niveau ist als die Triple-Quote. In einem einfachen Streumodell landen Spieler mit einem Match-Average um 40 knapp 60 Prozent ihrer Pfeile im 20er-Segment, Spieler um 53 gut 70 Prozent, Profis über 95 Prozent.</p>\n<p>Seitliche Fehler haben oft andere Ursachen als Höhenfehler. Laut verbreitetem Trainerwissen kommen seitliche Abweichungen häufig aus dem Körper: einem Rumpf, der sich im Wurf mitdreht, oder einem Ellenbogen, der nach außen ausbricht. Höhenfehler hängen eher mit Tempo und Loslassen zusammen. Wenn du heute zählst, achte deshalb darauf, auf welcher Seite deine Ausreißer liegen.</p>\n<p>Als Rechtshänder landen Rumpf-Fehler typischerweise links, also in der 5. Bist du Linkshänder, ist es spiegelverkehrt: Deine Ausreißer wandern eher in die 1.</p>"
        },
        {
          "titel": "Der Average: Werkzeug, nicht Ziel",
          "html": "<p>Der 3-Dart-Average ist die bekannteste Zahl im Darts: erzielte Punkte geteilt durch geworfene Pfeile, mal drei. Im Kurs verwenden wir immer diesen 3-Dart-Wert. Wichtig ist der Unterschied zwischen zwei Varianten: Der <b>Scoring-Average</b> misst nur Aufnahmen auf die T20, ohne Finish. Der <b>Match-Average</b> umfasst das ganze Leg, also auch die Pfeile, die am Ende auf kleine Zahlen und Doppel gehen.</p>\n<p>Der Match-Average liegt deshalb immer niedriger. Laut Modellrechnung im Recherche-Dossier beträgt der Abstand im Mittelfeld etwa 10 bis 15 Punkte, bei schwächeren Spielern eher mehr. Wenn du heute einen Scoring-Schnitt von 55 wirfst, entspricht das ungefähr einem Match-Average um 40 bis 45. Lass dich davon nicht entmutigen, sondern nutze es: Je besser dein Finish wird, desto kleiner wird diese Lücke.</p>\n<p>Der frühere Profi Paul Nicholson hat in einer Kolumne sinngemäß davor gewarnt, im Training auf den Average zu starren. Spieler würden verkrampfen, wenn sie einen bestimmten Wert erreichen wollen. Sein Rat: Auf gewonnene Legs und gute Prozesse schauen, der Average steigt dann von allein.</p>\n<p>Im Kurs heißt das: Du misst den Average, aber dein Tagesziel ist immer ein Prozess. Heute zum Beispiel: Jede Aufnahme mit voller Routine, und alle Punkte ehrlich notiert.</p>"
        },
        {
          "titel": "Setup: Dein Board hält das Scoring-Training aus",
          "html": "<p>In dieser Stufe wirfst du an vielen Tagen Hunderte Pfeile auf dieselben Felder. Das spürt dein Board. Sisal-Boards bestehen aus gepressten Fasern, die sich nach dem Herausziehen eines Pfeils wieder schließen. Werden aber immer dieselben Stellen getroffen, leiern sie aus. Die Folge sind Abpraller und Pfeile, die schräg hängen oder herausfallen. Das verfälscht deine Zählung und kostet Nerven.</p>\n<p>Händler empfehlen deshalb, das Board regelmäßig zu drehen: Nummernring abnehmen, das Board um ein oder mehrere Segmente versetzen, Ring wieder in der richtigen Position aufsetzen. Als Faustwert gilt bei ein bis zwei Stunden Training pro Woche etwa einmal im Monat, bei täglichem Training eher wöchentlich. Für dich heißt das: Ab dieser Stufe ist einmal pro Woche Drehen eine gute Gewohnheit.</p>\n<p>Drei weitere Kleinigkeiten helfen: Zieh die Pfeile mit einer leichten Drehung heraus statt zu reißen. Halte das Board trocken, also kein Wasser und keine feuchten Räume. Und prüf deine Spitzen: Zu glatt polierte Spitzen rutschen an Drähten ab, zu spitze bohren sich tief in die Fasern. Leicht angeraut ist ideal.</p>\n<p>Wenn du plötzlich ungewöhnlich viele Abpraller hast, schau zuerst auf Board und Spitzen, bevor du an deiner Technik zweifelst.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Viele Pfeile rutschen links in die 5",
          "ursache": "Häufig dreht sich der Oberkörper im Wurf mit, oder das Gewicht verlagert sich zurück auf den hinteren Fuß (Rechtshänder).",
          "korrektur": "Gewicht bewusst auf den vorderen Fuß, Rumpf ruhig halten, Fußposition mit Klebeband markieren. Linkshänder: gleiches Muster, aber in die 1."
        },
        {
          "bild": "Viele Pfeile rutschen rechts in die 1",
          "ursache": "Oft bricht der Ellenbogen im Wurf nach außen aus, häufig zusammen mit Pfeilen, die tief rechts landen (Rechtshänder).",
          "korrektur": "Füße und Hüfte so ausrichten, dass der Arm natürlich auf der Linie zur 20 schwingt; Ellenbogen-Spiegeldrill aus Stufe 1 wiederholen."
        },
        {
          "bild": "Nach einem T20-Treffer gehen die nächsten Pfeile daneben",
          "ursache": "Freude oder Hektik: Der Rhythmus wird schneller, die Routine wird abgekürzt.",
          "korrektur": "Nach jedem Treffer bewusst gleich weitermachen: gleiche Atmung, gleicher Blick, gleiches Tempo. Jeder Pfeil ist ein neuer Wurf."
        },
        {
          "bild": "Der dritte Pfeil ist regelmäßig der schlechteste",
          "ursache": "Die freie Hand ist leer und verändert die Körperhaltung, oder die Konzentration lässt am Ende der Aufnahme nach.",
          "korrektur": "Freie Hand immer gleich halten, zum Beispiel locker vor dem Bauch; beim dritten Pfeil bewusst die volle Routine durchziehen."
        },
        {
          "bild": "Punktzahlen schwanken extrem zwischen 20 und 120",
          "ursache": "Meist kein Technik-, sondern ein Tempoproblem: mal zögerlich, mal hastig.",
          "korrektur": "Einen ruhigen, gleichbleibenden Rhythmus wählen und ihn über alle Aufnahmen halten, auch wenn es gerade gut läuft."
        }
      ],
      "merke": [
        "T20 + S20 + S20 = 100: Ein Triple plus zwei Pfeile im Segment reicht.",
        "Single 20 ist kein Fehlwurf, die 5 und die 1 sind es.",
        "Wer zählt, trainiert. Wer schätzt, rät."
      ]
    },
    "aufwaermen": {
      "text": "Schulterkreisen vor und zurück (je 10-mal), Handgelenke lockern. Dann 6 Aufnahmen locker auf die große Single 20 ohne Zählen und 3 Aufnahmen auf die T20 mit voller Routine.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t41-d1",
        "titel": "20 Aufnahmen auf die T20: 100er zählen",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Notiere nach jeder Aufnahme die Punkte. Am Ende zählst du, wie viele Aufnahmen 100 oder mehr ergeben haben.</p>\n<p>Bleib bei jedem Pfeil auf der T20, auch wenn das Triple verdeckt ist. Ein Single 20 ist in diesem Drill ein guter Pfeil. Rechne zusätzlich die Gesamtsumme aus und teile sie durch 20: Das ist dein Scoring-Schnitt pro Aufnahme für heute.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Aufnahmen mit 100 oder mehr (von 20 Aufnahmen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 4
        },
        "tipp": "Fallen viele Aufnahmen knapp unter 100 (81, 85), liegt es an Pfeilen in der 5 oder der 1, nicht am Triple. Achte dann auf einen ruhigen Rumpf.",
        "varianten": {
          "leichter": "Zähle Aufnahmen mit 80 oder mehr statt 100.",
          "schwerer": "Zähle nur Aufnahmen mit 100 oder mehr, in denen kein Pfeil außerhalb des 20er-Segments landet."
        }
      },
      {
        "id": "t41-d2",
        "titel": "100 Darts auf die 20 mit Wertung",
        "minuten": 18,
        "prio": 2,
        "wie": "<p>Ein Klassiker, den viele Ratgeber empfehlen: Wirf 100 Darts (etwa 34 Aufnahmen, die letzte mit einem Pfeil) auf die T20 und vergib Punkte: Single 20 = 1, Doppel 20 = 2, Triple 20 = 3, alles andere 0. Das Maximum wären 300.</p>\n<p>Führe eine Strichliste mit drei Spalten (S, D, T). So siehst du am Ende nicht nur die Summe, sondern auch, ob deine Pfeile eher hoch (Doppel) oder tief streuen.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 300,
          "label": "Punkte nach 100 Darts (S = 1, D = 2, T = 3)"
        },
        "ziel": {
          "leicht": 80,
          "normal": 95,
          "schwer": 110
        },
        "tipp": "Viele Doppel, wenig Triples? Dann landen deine Pfeile oft zu hoch. Prüfe, ob du am Ende des Wurfs mit dem Handgelenk nach oben schnippst, statt zum Ziel durchzuschwingen.",
        "varianten": {
          "leichter": "Nur 60 Darts werfen und das Ziel auf drei Fünftel verkleinern (leicht 48, normal 57).",
          "schwerer": "Gleicher Drill, aber auf die 19: Die T19 ist für viele Spieler ungewohnter."
        }
      },
      {
        "id": "t41-d3",
        "titel": "Segment-Treue: bleib in der 20",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf 15 Aufnahmen (45 Darts) auf die T20. Gezählt wird jeder Pfeil, der irgendwo im 20er-Segment steckt: Single, Doppel oder Triple. Pfeile in der 5, der 1 oder außerhalb des Boards zählen nicht.</p>\n<p>Notiere zusätzlich in einer zweiten Spalte, ob ein Ausreißer links (5) oder rechts (1) lag. Nach dem Drill weißt du, auf welcher Seite dein typischer Fehler sitzt.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Pfeile im 20er-Segment (von 45 Darts)"
        },
        "ziel": {
          "leicht": 25,
          "normal": 28,
          "schwer": 32
        },
        "tipp": "Liegen fast alle Ausreißer auf einer Seite, ist das ein Ausrichtungsfehler, kein Zufall. Verschiebe deinen Stand testweise um eine Fußbreite und vergleiche.",
        "varianten": {
          "leichter": "Zähle auch Pfeile mit, die genau auf dem Draht zur 5 oder 1 stecken.",
          "schwerer": "Zähle nur Pfeile im inneren Single-Feld (zwischen Triple und Bull) oder im Triple."
        }
      },
      {
        "id": "t41-d4",
        "titel": "Scoring-Duell gegen den unsichtbaren Gegner",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Du spielst bis 10 gegen einen gedachten Gegner. Jede Aufnahme auf die T20 mit <b>60 oder mehr</b> Punkten bringt dir einen Punkt. Jede Aufnahme darunter bringt dem Gegner einen Punkt. Das Spiel endet, sobald einer von euch 10 Punkte hat (höchstens 19 Aufnahmen).</p>\n<p>Trage ein, wie viele Punkte du am Ende hattest. 10 heißt: gewonnen. Diese Spielform stammt aus einem englischsprachigen Trainingsratgeber und lässt sich später einfach verschärfen, indem du die Schwelle anhebst.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 10,
          "label": "Deine Punkte im Duell bis 10 (10 = gewonnen)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 10
        },
        "tipp": "Wer nach zwei verlorenen Aufnahmen schneller wirft, verliert meist die dritte auch. Nimm dir nach jedem Punkt für den Gegner bewusst einen Atemzug Zeit.",
        "varianten": {
          "leichter": "Schwelle auf 45 Punkte senken.",
          "schwerer": "Schwelle auf 80 Punkte anheben."
        }
      },
      {
        "id": "t41-d5",
        "titel": "Halve-It Sprint",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Halve-It ist ein bekanntes Trainingsspiel. Du spielst sieben Ziele mit je einer Aufnahme: 20, 19, 18, 17, beliebiges Doppel, beliebiges Triple, Bull. Du startest mit 40 Punkten, wie in der Kursfassung, die dir in Stufe 4 wieder begegnet. Punkte gibt es nur für Pfeile im aktuellen Ziel (bei der 20 zum Beispiel S20 = 20, T20 = 60). Triffst du in einer Aufnahme das Ziel gar nicht, wird dein Gesamtstand halbiert (ungerade Werte aufrunden).</p>\n<p>Spiele zwei Runden (14 Aufnahmen) und trage die bessere ein. Beim Bull zählen 25 und 50.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 1000,
          "label": "Halve-It-Punkte (beste von 2 Runden)"
        },
        "ziel": {
          "leicht": 110,
          "normal": 150,
          "schwer": 190
        },
        "tipp": "Die Halbierung schmerzt am meisten am Ende. Wirf beim Doppel und beim Triple nicht auf ein exotisches Feld, sondern auf eines, das du sicher kennst, etwa D16 oder T20.",
        "varianten": {
          "leichter": "Halbiere nur einmal pro Runde, danach zählt eine Nullrunde einfach 0.",
          "schwerer": "Beim Doppel und beim Triple ist das Feld vorgegeben: D16 und T19."
        }
      },
      {
        "id": "t41-d6",
        "titel": "Big Trebles: T20, T19, T18, T17",
        "minuten": 7,
        "prio": 3,
        "wie": "<p>Wirf je 9 Darts (3 Aufnahmen) auf T20, T19, T18 und T17, insgesamt 36 Darts. Gezählt werden nur Triple-Treffer.</p>\n<p>Dieser Drill aus einem Händler-Ratgeber zeigt dir, ob dein Wurf auch auf den Nachbar-Triples funktioniert. Das wird in drei Tagen wichtig, wenn du das Ausweichen auf T19 und T18 lernst. Notiere die Treffer pro Triple getrennt.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 36,
          "label": "Triple-Treffer (von 36 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Triffst du die T19 und T18 deutlich schlechter als die T20, liegt das oft am Zielpunkt: Fixiere bei jedem Triple bewusst die Mitte des Feldes, nicht die Zahl am Rand.",
        "varianten": {
          "leichter": "Zähle auch Pfeile im richtigen Segment, aber nur Triples doppelt.",
          "schwerer": "12 Darts pro Triple und zusätzlich T16 (60 Darts)."
        }
      },
      {
        "id": "t41-d7",
        "titel": "Scoring-Messung: 34 Aufnahmen",
        "minuten": 18,
        "prio": 3,
        "wie": "<p>Wirf 34 Aufnahmen (102 Darts) auf die T20 und notiere jede Punktzahl. Teile die Summe durch 34: Das ist dein Scoring-Average für heute, ein guter Vergleichswert für die nächsten Wochen.</p>\n<p>Mach nach 17 Aufnahmen eine Minute Pause. Vergleiche am Ende die erste mit der zweiten Hälfte. Fällt die zweite deutlich ab, ist das ein Hinweis auf Ermüdung oder Konzentrationsverlust.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 180,
          "label": "Scoring-Average über 34 Aufnahmen (gerundet)"
        },
        "ziel": {
          "leicht": 42,
          "normal": 48,
          "schwer": 55
        },
        "tipp": "Wird die Gruppe zum Ende hin breiter, wirfst du müde Wiederholungen. Lieber eine Pause mehr als 20 Aufnahmen mit schlechter Bewegung.",
        "varianten": {
          "leichter": "20 Aufnahmen statt 34.",
          "schwerer": "Nach jeder Aufnahme unter 40 Punkten musst du eine Zusatzaufnahme werfen, die nicht in den Schnitt eingeht."
        }
      }
    ],
    "challenge": {
      "id": "t41-c",
      "titel": "Der 10-Aufnahmen-Score",
      "minuten": 8,
      "wie": "<p>Dein Referenzwert für Stufe 3: Wirf 10 Aufnahmen (30 Darts) auf die T20 und zähle alle Punkte zusammen. Bleib bei jedem Pfeil auf der T20.</p>\n<p>Trag das Ergebnis ehrlich ein. Am Ende der Stufe wirfst du denselben Test noch einmal, der Meilenstein liegt bei 480 Punkten.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 1800,
        "label": "Gesamtpunkte nach 10 Aufnahmen"
      },
      "medaillen": {
        "bronze": 400,
        "silber": 480,
        "gold": 560
      }
    },
    "reflexion": "Wo lagen heute deine Ausreißer: in der 5, in der 1, oder hoch und tief im Segment? Was sagt dir das über deinen Wurf?",
    "hausaufgabe": "Schreib dir die Nachbarn der 20, 19 und 18 auf (5 und 1, 7 und 3, 1 und 4) und präge sie dir ein. In drei Tagen brauchst du sie, wenn du das Ausweichen lernst."
  },
  {
    "tag": 42,
    "stufe": 3,
    "titel": "Gruppierung auf der T20",
    "fokus": "gruppierung",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du gezählt, wie viele Punkte du machst. Heute schauen wir genauer hin: <b>Wie liegen deine drei Pfeile zueinander?</b> Eine enge Gruppe ist das Fundament jedes guten Scorers. Sie zeigt, dass deine Bewegung wiederholbar ist. Und eine wiederholbare Bewegung kann man korrigieren, eine zufällige nicht.</p>\n<p>Stell dir zwei Spieler vor. Spieler A trifft mit allen drei Pfeilen dicht beieinander, aber knapp unter dem Triple in der Single 20. Spieler B verteilt seine Pfeile über das halbe Board, einer davon steckt in der T20. B hat in dieser Aufnahme mehr Punkte. Trotzdem ist A der bessere Werfer: Er muss nur seinen Zielpunkt oder sein Tempo ein wenig anpassen, und die ganze Gruppe wandert ins Triple. B dagegen hat ein Grundproblem, das sich nicht mit einer kleinen Korrektur lösen lässt.</p>\n<p>Daraus folgt die wichtigste Regel des Tages: <b>Erst eng gruppieren, dann die Gruppe als Ganzes verschieben.</b> Solange deine Pfeile weit streuen, bringt es wenig, den Zielpunkt zu verändern. Erst wenn die Gruppe kompakt ist, lohnt sich die Frage, ob sie zu hoch, zu tief oder seitlich versetzt liegt.</p>\n<p>Um das zu erkennen, brauchst du einen neuen Blick. Nach jeder Aufnahme bleibst du kurz stehen und schaust drei Sekunden aufs Board, bevor du die Pfeile holst. Frag dich: Wo liegt die Mitte meiner Gruppe? Wie groß ist sie? Gibt es einen Ausreißer? Dieser Blick kostet fast keine Zeit, liefert aber mehr Information als jede Punktzahl.</p>\n<p>Wichtig ist auch, was du nicht tust: Korrigiere nicht nach jedem einzelnen Pfeil. Ein einzelner Ausreißer ist Zufall. Erst wenn du über mehrere Aufnahmen ein Muster erkennst, änderst du etwas, und zwar immer nur eine Sache. Danach gibst du der Änderung mindestens 50 bis 100 Pfeile Zeit, bevor du urteilst.</p>\n<p>Noch ein praktischer Hinweis: Enge Gruppen haben eine Nebenwirkung, die du heute schon bemerken wirst. Pfeile blockieren sich gegenseitig. Ein Pfeil im Triple verdeckt das Feld für den nächsten. Wie du damit umgehst, lernst du übermorgen.</p>",
      "vertiefung": [
        {
          "titel": "Mittelpunkt und Streuung: zwei verschiedene Fehler",
          "html": "<p>Jede Gruppe von Pfeilen lässt sich mit zwei Größen beschreiben. Der <b>Mittelpunkt</b> ist der gedachte Schwerpunkt aller Pfeile. Die <b>Streuung</b> beschreibt, wie weit die Pfeile um diesen Mittelpunkt verteilt sind. Diese Trennung ist kein Kursgag, sondern in Studien die übliche Messweise: Forscher unterscheiden zwischen dem mittleren Fehler zum Ziel und der Konstanz der Würfe.</p>\n<p>Für dein Training bedeutet das: Ein <b>verschobener Mittelpunkt</b> ist ein systematischer Fehler. Er hat meist eine einfache Ursache, etwa eine leicht falsche Ausrichtung des Stands, einen falsch gewählten Zielpunkt oder ein Tempo, das die Pfeile immer etwas zu tief fallen lässt. Solche Fehler sind vergleichsweise leicht zu korrigieren.</p>\n<p>Eine <b>große Streuung</b> ist dagegen ein Konstanzproblem. Typische Ursachen laut Trainerwissen: wechselnder Griffdruck, ein unruhiger Release oder ein Tempo, das von Wurf zu Wurf schwankt. Daran arbeitet man nicht mit einer schnellen Korrektur, sondern mit Wiederholung und ruhigem Rhythmus.</p>\n<p>So wendest du das an: Wirf 30 Pfeile und notiere nach jeder Aufnahme in einem Wort, wo die Mitte der Gruppe lag: „Triple“, „hoch“, „tief“, „links“, „rechts“. Steht dort zehnmal dasselbe Wort, hast du einen systematischen Fehler gefunden. Stehen dort alle Wörter bunt gemischt, ist deine Baustelle die Streuung.</p>"
        },
        {
          "titel": "Wissenschaft: Was Tempo mit Konstanz zu tun hat",
          "html": "<p>Viele Spieler versuchen, enger zu gruppieren, indem sie vorsichtiger werfen. Sie werden langsamer, schieben den Pfeil mehr, als dass sie ihn werfen. Die Forschung gibt dazu interessante Hinweise.</p>\n<p>In einer Studie von van den Tillaar und Aune (2019) mit zwölf Sportstudierenden sank die Geschwindigkeit der Pfeile, je stärker Genauigkeit betont wurde. Verbessert hat sich dabei vor allem die Konstanz, weniger der mittlere Abstand zum Ziel. Die Stichprobe ist klein, und die Teilnehmer waren keine Dartspieler. Die Botschaft ist trotzdem nützlich: Ein bisschen Ruhe hilft der Gruppe, aber ein übertrieben vorsichtiger Wurf bringt dich nicht näher ans Ziel.</p>\n<p>Zwei weitere Arbeiten passen dazu. Smeets und Kollegen (2002) kamen zu dem Schluss, dass beim Dartwurf nicht das exakte Timing des Loslassens der begrenzende Faktor ist, sondern eher Schwankungen in der Geschwindigkeit. Tran und Kollegen (2019) filmten erfahrene Spieler mit Hochgeschwindigkeitskameras und fanden unterschiedliche Strategien: Manche hatten eine Bewegung, bei der der genaue Abwurfzeitpunkt weniger kritisch war, andere ein sehr präzises Timing. Beide Studien sind klein, die zweite umfasste acht Spieler.</p>\n<p>Was heißt das praktisch? Such dir ein flüssiges, gleichmäßiges Tempo, das sich natürlich anfühlt, und halte es. Ein gleichmäßiger Wurf mit leicht aktivem Handgelenk ist vermutlich toleranter als ein zögerlicher. Der Tempo-Drill heute hilft dir, dein eigenes Tempo zu finden.</p>"
        },
        {
          "titel": "Ausrüstung: Wenn Pfeile sich gegenseitig im Weg stehen",
          "html": "<p>Je enger du gruppierst, desto häufiger triffst du deine eigenen Pfeile. Ein Pfeil prallt am Schaft eines anderen ab, lenkt nach außen ab oder bleibt im Flight hängen. Das ist ein gutes Zeichen für deine Gruppe, kostet aber Punkte.</p>\n<p>Hier spielt die Ausrüstung eine Rolle. Barrels aus Tungsten, einer Wolfram-Legierung, sind dichter als Messing. Bei gleichem Gewicht sind sie daher schlanker, und schlanke Pfeile lassen sich dichter nebeneinander im Triple unterbringen. Auch die Form der Flights macht einen Unterschied: Große Standard-Flights stabilisieren den Flug, decken aber mehr Fläche ab. Schmalere Formen verdecken weniger, fliegen aber etwas anders.</p>\n<p>Bevor du jetzt neues Material kaufst: Die Kursregel aus den ersten Stufen gilt weiter. Wechsle nichts überstürzt. Wenn du testen willst, ändere nur ein einziges Bauteil und vergleiche über mindestens 300 Würfe. Sonst weißt du am Ende nicht, ob eine Veränderung am Material oder an deiner Tagesform liegt.</p>\n<p>Ein Punkt verdient sofortige Aufmerksamkeit: Wenn ein einzelner Pfeil immer wieder aus der Gruppe fällt, prüf das Material. Ein leicht verbogener Schaft, ein eingerissener Flight oder eine lockere Spitze reichen, um einen Ausreißer pro Aufnahme zu erzeugen. Leg deine drei Pfeile nebeneinander und rolle sie auf dem Tisch. Ein Pfeil, der eiert, ist verdächtig.</p>"
        },
        {
          "titel": "Selbstanalyse mit dem Handy",
          "html": "<p>Du brauchst keinen Trainer, um deine Gruppe zu analysieren. Dein Handy reicht. Zwei einfache Methoden liefern dir mehr Erkenntnisse als stundenlanges Grübeln.</p>\n<p><b>Methode 1: Das Gruppenfoto.</b> Fotografiere nach jeder fünften Aufnahme das Board, bevor du die Pfeile ziehst. Nach 30 Aufnahmen hast du sechs Bilder. Leg sie nebeneinander. Liegt die Gruppe immer an derselben Stelle? Wird sie im Laufe der Session größer? Wandert sie? Das Foto ist ehrlicher als dein Gedächtnis, das sich vor allem an die guten Aufnahmen erinnert.</p>\n<p><b>Methode 2: Das Seitenvideo.</b> Stell das Handy auf Schulterhöhe seitlich neben dich und filme zehn Würfe in Zeitlupe, falls dein Handy das kann. Achte beim Anschauen auf drei Dinge: Bleibt der Oberarm ruhig? Wo ist die Hand beim Loslassen, und ist dieser Punkt bei allen Würfen ähnlich? Schwingt der Arm nach dem Loslassen zum Ziel durch oder bricht er ab?</p>\n<p>Ein Hinweis zur Dosierung: Technik-Feedback wirkt nach verbreiteter Ansicht am besten gebündelt. Schau dir das Video nach einem Block an, nicht nach jedem Wurf. Und nimm dir pro Woche höchstens eine Sache vor, die du verändern willst.</p>"
        },
        {
          "titel": "Wie groß ist eine gute Gruppe? Ein Blick in die Zahlen",
          "html": "<p>Statistiker beschreiben einen Wurf gern als Zielpunkt plus zufällige Streuung. Die Größe dieser Streuung wird in Millimetern angegeben und mit dem griechischen Buchstaben Sigma bezeichnet. Je kleiner Sigma, desto enger die Gruppe. Forscher haben solche Modelle mit echten Daten von PDC-Profis abgeglichen, und das Recherche-Dossier des Kurses rechnet damit eigene Beispiele durch.</p>\n<p>Profis landen in diesem Modell bei einem Sigma von etwa 7 bis 8 Millimetern. Bei einer solchen Streuung liegen grob 85 Prozent aller Pfeile in einem Kreis von gut 3 Zentimetern Durchmesser um den Zielpunkt. Das ist kaum größer als das Triple-Feld breit ist.</p>\n<p>Ein Spieler mit einem Match-Average um 45 liegt im Modell eher bei einem Sigma von 18 Millimetern. Seine 85-Prozent-Zone hat dann einen Durchmesser von etwa 7 Zentimetern. Deshalb ist der Bierdeckel mit 10 Zentimetern im heutigen Drill ein realistisches Maß: erreichbar, aber nicht geschenkt.</p>\n<p>Wichtig: Das Modell geht von einer runden, gleichmäßigen Streuung aus. Echte Spieler streuen in der Höhe meist stärker als zur Seite. Nimm die Zahlen deshalb als Orientierung, nicht als Messlatte.</p>"
        },
        {
          "titel": "Mentales: Geduld mit der eigenen Gruppe",
          "html": "<p>Die größte Gefahr beim Gruppierungstraining ist Ungeduld. Du siehst einen Ausreißer und willst sofort etwas ändern: Griff, Stand, Zielpunkt. Nach drei Aufnahmen änderst du wieder etwas. Am Ende der Session hast du fünf Dinge ausprobiert und weißt nicht, was gewirkt hat.</p>\n<p>Lernforscher haben lange diskutiert, wie viel Rückmeldung beim Üben sinnvoll ist. Die klassische Annahme lautet, dass zu häufiges Feedback abhängig macht. Die Befundlage dazu ist allerdings uneinheitlich. Für Darts ist die Lage besonders: Du bekommst bei jedem Pfeil automatisch Rückmeldung, weil du siehst, wo er steckt. Zusätzliche Technik-Korrekturen solltest du deshalb sparsam und gebündelt einsetzen.</p>\n<p>Ein praktisches Werkzeug ist der <b>3-R-Reset</b>, den wir im Kurs verwenden: Registrieren (in einem Wort benennen, wo der Pfeil lag), Rausatmen (einmal lang aus), Routine (zurück zum ersten Schritt deiner Wurfroutine). Damit hakst du einen Ausreißer ab, ohne ihn zu ignorieren und ohne in Panik zu verfallen.</p>\n<p>Merke dir: Ein Ausreißer ist eine Information, kein Urteil. Erst wenn sich dieselbe Information mehrfach wiederholt, wird daraus eine Aufgabe.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Die Gruppe ist eng, liegt aber konstant unter dem Triple",
          "ursache": "Systematischer Fehler, oft ein etwas zu geringes Tempo oder ein Ellenbogen, der im Wurf leicht absackt.",
          "korrektur": "Nicht den Zielpunkt hochschieben, sondern zuerst auf ein flüssiges Durchschwingen zum Ziel achten. Hilft das nicht, den Zielpunkt minimal anheben."
        },
        {
          "bild": "Zwei Pfeile liegen eng, einer fällt jedes Mal heraus",
          "ursache": "Häufig ein Release-Fehler bei einem bestimmten Pfeil oder beschädigtes Material.",
          "korrektur": "Notiere, welcher Pfeil (der erste, zweite oder dritte) herausfällt. Ist es immer derselbe physische Pfeil, prüfe Schaft und Flight; ist es immer dieselbe Position, prüfe deine Routine."
        },
        {
          "bild": "Die Gruppe streut vor allem in der Höhe",
          "ursache": "Typisch für wechselnden Griffdruck oder schwankendes Tempo.",
          "korrektur": "Griffdruck bewusst locker und gleich halten (auf einer Skala von 10 etwa bei 3 bis 4) und den Tempo-Drill machen."
        },
        {
          "bild": "Am Anfang eng, nach 20 Minuten deutlich breiter",
          "ursache": "Ermüdung oder nachlassende Konzentration.",
          "korrektur": "Alle 10 bis 15 Minuten eine kurze Pause einplanen; bei breiter werdender Gruppe lieber aufhören als müde weiterwerfen."
        },
        {
          "bild": "Der dritte Pfeil prallt häufig an den ersten beiden ab",
          "ursache": "Eigentlich ein gutes Zeichen: Die Gruppe ist eng. Der Zielpunkt bleibt aber stur dort, wo schon Pfeile stecken.",
          "korrektur": "Ab übermorgen lernst du, den Zielpunkt innerhalb des Triples leicht zu verlagern oder auf T19 auszuweichen."
        }
      ],
      "merke": [
        "Erst eng gruppieren, dann die Gruppe als Ganzes verschieben.",
        "Nach jeder Aufnahme drei Sekunden aufs Board schauen.",
        "Nur eine Sache auf einmal ändern und ihr 50 bis 100 Pfeile Zeit geben."
      ]
    },
    "aufwaermen": {
      "text": "Arme und Handgelenke lockern. Dann 3 Minuten ruhige Würfe auf die Bull-Mitte, nur auf gleichmäßigen Rhythmus achten, danach 2 Minuten auf die T20.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t42-d1",
        "titel": "Bierdeckel-Gruppen",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Eine Aufnahme zählt als <b>gute Gruppe</b>, wenn alle drei Pfeile in einen Kreis von der Größe eines Bierdeckels passen (etwa 10 cm Durchmesser) <b>und</b> mindestens zwei davon im 20er-Segment stecken.</p>\n<p>Schau nach jeder Aufnahme drei Sekunden aufs Board und entscheide dann. Wenn du unsicher bist, halte einen echten Bierdeckel davor.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Gute Gruppen (von 20 Aufnahmen)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 9,
          "schwer": 12
        },
        "tipp": "Fliegt fast immer ein Pfeil aus der Gruppe, notiere, ob es der erste, zweite oder dritte ist. Das Muster verrät, ob Routine oder Material schuld ist.",
        "varianten": {
          "leichter": "Die Gruppe darf so groß wie eine Handfläche sein.",
          "schwerer": "Alle drei Pfeile müssen zusätzlich im 20er-Segment stecken."
        }
      },
      {
        "id": "t42-d2",
        "titel": "Triple-Jagd mit Gruppen-Protokoll",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf 15 Aufnahmen (45 Darts) auf die T20 und zähle die Triple-Treffer. Notiere nach jeder Aufnahme in einem Wort, wo die Mitte deiner Gruppe lag: „Triple“, „hoch“, „tief“, „links“ oder „rechts“.</p>\n<p>Werte am Ende aus: Welches Wort kommt am häufigsten vor? Das ist dein systematischer Fehler und dein Thema für die nächsten Tage.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Triple-20-Treffer (von 45 Darts)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Steht im Protokoll fast immer „tief“, ändere nicht sofort den Zielpunkt. Prüfe erst im Spiegel, ob dein Ellenbogen im Wurf nach unten sackt.",
        "varianten": {
          "leichter": "Zähle Pfeile im Triple oder im direkt angrenzenden Single-Feld der 20.",
          "schwerer": "Zähle nur Aufnahmen, in denen die Gruppenmitte im Triple lag und mindestens ein Pfeil die T20 traf."
        }
      },
      {
        "id": "t42-d3",
        "titel": "Drei im Bett auf der 19",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die große Single 19, also das breite Feld zwischen Triple- und Doppelring. Eine Aufnahme ist ein Erfolg, wenn <b>alle drei Pfeile</b> im 19er-Segment stecken, egal ob Single, Doppel oder Triple.</p>\n<p>Die 19 ist bewusst gewählt: Du übst Gruppierung auf einem Feld, auf dem du keine Gewohnheiten hast. Das zeigt, wie stabil deine Bewegung wirklich ist.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Aufnahmen mit allen drei Pfeilen in der 19 (von 20)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 9
        },
        "tipp": "Landen viele Pfeile in der 7 oder der 3, prüfe deine Ausrichtung: Die 19 liegt unten links, dein Stand für die 20 passt nicht automatisch.",
        "varianten": {
          "leichter": "Zwei von drei Pfeilen im Segment reichen.",
          "schwerer": "Alle drei Pfeile müssen im großen äußeren Single-Feld der 19 stecken."
        }
      },
      {
        "id": "t42-d4",
        "titel": "Tempo-Leiter",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf auf die T20 in drei Tempostufen: 3 Aufnahmen bewusst langsam, 3 Aufnahmen in deinem normalen Tempo, 3 Aufnahmen bewusst zügig. Dann das Ganze noch einmal, insgesamt 18 Aufnahmen (54 Darts).</p>\n<p>Zähle alle Pfeile im 20er-Segment und notiere zusätzlich, bei welchem Tempo die Gruppen am engsten waren. Das ist ein Hinweis auf dein natürliches Wurftempo.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 54,
          "label": "Pfeile im 20er-Segment (von 54 Darts)"
        },
        "ziel": {
          "leicht": 30,
          "normal": 34,
          "schwer": 38
        },
        "tipp": "Fällt die langsame Stufe deutlich ab, schiebst du den Pfeil vermutlich, statt ihn zu werfen. Ein flüssiger Wurf ist meist genauer als ein vorsichtiger.",
        "varianten": {
          "leichter": "Nur eine Runde (27 Darts) und Ziel halbieren.",
          "schwerer": "Zähle nur Pfeile im Triple oder im inneren Single-Feld der 20."
        }
      },
      {
        "id": "t42-d5",
        "titel": "Punkt-Ziel in der großen 20",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Wähle einen kleinen, sichtbaren Punkt im großen äußeren Single-Feld der 20, zum Beispiel einen Fleck im Sisal oder die Mitte zwischen Triple- und Doppelring. Wirf 15 Aufnahmen (45 Darts) genau auf diesen Punkt.</p>\n<p>Gezählt wird jeder Pfeil im großen äußeren Single-Feld der 20 (nicht im Triple, nicht im Doppel). Du trainierst damit, die Gruppe bewusst an eine Stelle zu legen, die du selbst bestimmst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Pfeile im äußeren Single-Feld der 20 (von 45 Darts)"
        },
        "ziel": {
          "leicht": 16,
          "normal": 20,
          "schwer": 24
        },
        "tipp": "Je kleiner der Zielpunkt, desto ruhiger wird der Blick. Fixiere den Punkt, bis der Pfeil steckt, und schau nicht dem Flug hinterher.",
        "varianten": {
          "leichter": "Zähle jeden Pfeil im 20er-Segment oberhalb des Triples, Doppel eingeschlossen.",
          "schwerer": "Lege einen kleinen Aufkleber als Ziel auf und zähle nur Pfeile, die höchstens eine Pfeilbreite davon entfernt stecken."
        }
      },
      {
        "id": "t42-d6",
        "titel": "Release aus kurzer Distanz",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Stell dich etwa 1,5 Meter vor das Board. Wirf 10 Aufnahmen (30 Darts) auf das Bull und achte bei jedem Pfeil nur auf das Loslassen: Fliegt der Pfeil gerade, ohne zu eiern? Steckt er in einer Linie mit der Flugbahn?</p>\n<p>Gezählt werden Pfeile im Bull, also im Single-Bull (25) oder im Bullseye (50). Zum Schluss stellst du dich zurück an die Abwurflinie und wirfst 3 Aufnahmen auf die T20, um das Gefühl mitzunehmen.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Pfeile im Bull, 25 oder 50 (von 30 Darts, aus 1,5 m)"
        },
        "ziel": {
          "leicht": 14,
          "normal": 18,
          "schwer": 22
        },
        "tipp": "Eiert der Pfeil auch aus der Nähe, lösen sich deine Finger vermutlich nicht gleichzeitig. Lockerer greifen und alle Finger zugleich öffnen.",
        "varianten": {
          "leichter": "Aus etwa 1,2 Metern werfen.",
          "schwerer": "Aus 1,8 Metern werfen und nur das Bullseye (50) zählen; Ziel dann auf ein Drittel senken."
        }
      },
      {
        "id": "t42-d7",
        "titel": "Konstanz-60er",
        "minuten": 13,
        "prio": 3,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Gezählt wird jede Aufnahme mit <b>60 oder mehr</b> Punkten. Die Idee stammt vom Profi Raymond Smith, der sie als tägliche Konstanzübung empfiehlt.</p>\n<p>Notiere zusätzlich deine längste Serie von 60ern in Folge. Die Zahl im Eingabefeld ist aber die Gesamtzahl aus 20 Aufnahmen.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Aufnahmen mit 60 oder mehr (von 20)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 11
        },
        "tipp": "Eine Aufnahme mit drei Singles 20 ist genau 60. Wer seine Gruppe im Segment hält, schafft diesen Drill auch ohne Triple.",
        "varianten": {
          "leichter": "Schwelle 45 Punkte.",
          "schwerer": "Zähle nur die längste Serie von 60ern in Folge; Ziel normal 4, schwer 6."
        }
      }
    ],
    "challenge": {
      "id": "t42-c",
      "titel": "Drei im Bett auf der 20",
      "minuten": 8,
      "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf die T20. Für jede Aufnahme, in der alle drei Pfeile im 20er-Segment stecken, gibt es <b>1 Punkt</b>. Ist in so einer Aufnahme zusätzlich mindestens eine T20 dabei, gibt es <b>einen weiteren Punkt</b>.</p>\n<p>Maximal sind also 20 Punkte möglich. Die Challenge belohnt genau das, worum es heute geht: Gruppe zuerst, Triple als Bonus.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 20,
        "label": "Punkte aus 10 Aufnahmen (max. 20)"
      },
      "medaillen": {
        "bronze": 3,
        "silber": 5,
        "gold": 7
      }
    },
    "reflexion": "War deine Baustelle heute eher der Mittelpunkt deiner Gruppe oder ihre Größe? Woran hast du das erkannt?",
    "hausaufgabe": "Nimm deine drei Pfeile und rolle sie nacheinander über eine glatte Tischplatte. Eiert einer? Prüfe Schäfte, Flights und Spitzen und tausche, was beschädigt ist."
  },
  {
    "tag": 43,
    "stufe": 3,
    "titel": "Die Gruppe verschieben: Höhe steuern",
    "fokus": "zielen",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du gelernt, auf die Form deiner Gruppe zu schauen. Die wichtigste Regel lautete: erst eng gruppieren, dann die Gruppe als Ganzes verschieben. Heute geht es um den zweiten Teil dieses Satzes. Du übst, deine Gruppe bewusst nach oben und unten zu verschieben, ohne dass sie dabei auseinanderfällt.</p>\n<p>Warum gerade die Höhe? Weil ein Segment wie ein Lineal funktioniert. In der 20 liegen von der Mitte nach außen das innere Single-Feld, das Triple, das große äußere Single-Feld und das Doppel übereinander. Wer diese Ringe gezielt ansteuern kann, beherrscht zwei Dinge, die du in dieser Stufe ständig brauchst: das Triple beim Scoring und das große Single-Feld oder das Doppel beim Finish. Ab dem Setup-Tag zielst du zum Beispiel bewusst auf das äußere Single, damit dir kein Triple den Rest zerstört.</p>\n<p>Dazu kommt eine Beobachtung aus dem Recherche-Dossier des Kurses: Echte Wurfbilder sind oft senkrecht länger als breit. Viele Spieler streuen also in der Höhe stärker als zur Seite. Auf der 20 ist das doppelt wichtig, denn seitlich hält das Segment einiges aus, in der Höhe entscheiden dagegen wenige Millimeter, ob ein Pfeil 60 oder 20 Punkte bringt.</p>\n<p>Wie verschiebst du die Gruppe? Die kurze Antwort: <b>mit dem Zielpunkt, nicht mit dem Tempo</b>. Dein Wurf bleibt derselbe, nur dein Blick wandert ein Stück nach oben oder unten. Wer für das Doppel härter und für das innere Single weicher wirft, baut jedes Mal eine neue Bewegung. Das kostet genau die Konstanz, die du dir gestern erarbeitet hast.</p>\n<p>Hilfreich ist ein kleiner, konkreter Punkt. Statt „irgendwo ins Triple“ wählst du zum Beispiel die Mitte des roten Feldes direkt unter der Zahl. Trainer fassen das in drei Worten zusammen: <b>klein zielen, klein verfehlen</b>.</p>\n<p>Heute wechselst du deshalb oft den Ring: vom äußeren Single ins Triple, vom Triple ins innere Single, manchmal hinauf zum Doppel. Notiere bei jedem Drill, welcher Ring dir am schwersten fällt. Morgen kommt die andere Richtung dazu: Wenn dein eigener Pfeil das Triple verdeckt, verschiebst du nicht nach oben oder unten, sondern seitlich, auf den freien Teil des Triples oder auf eine andere Zahl.</p>",
      "vertiefung": [
        {
          "titel": "Das Segment als Lineal: vier Ringe, vier Aufgaben",
          "html": "<p>Schau dir ein Segment einmal genau an. Die Maße der Standardscheibe sind festgelegt: Der Triple-Ring liegt zwischen 99 und 107 Millimetern vom Mittelpunkt entfernt, der Doppel-Ring zwischen 162 und 170 Millimetern. Beide Ringe sind also nur etwa acht Millimeter hoch. Dazwischen und darunter liegen die beiden Single-Felder.</p>\n<p>Das innere Single-Feld reicht vom grünen Ring des Single-Bulls bis zum Triple und ist rund acht Zentimeter lang, aber zur Mitte hin schmal. Das äußere Single-Feld zwischen Triple und Doppel ist nur gut fünf Zentimeter hoch, dafür deutlich breiter: Auf halber Höhe misst die 20 dort etwa vier Zentimeter von Draht zu Draht, im inneren Feld auf halber Höhe nur etwa zwei. Von der Fläche her ist das äußere Single deshalb das größte Feld des Segments. Das ist der Grund, warum der Kurs beim Stellen immer auf das große äußere Single zielt.</p>\n<p>Jeder Ring hat in dieser Stufe eine eigene Aufgabe. Das Triple bringt die Punkte beim Scoring. Das äußere Single ist dein sicheres Feld für Setup-Pfeile. Das Doppel beendet das Leg. Und das innere Single ist das Feld, in dem viele zu tiefe Triple-Versuche landen. Wer weiß, welcher Ring gerade gefragt ist, wirft bewusster.</p>\n<p>Eine praktische Folge: Wenn du auf das Doppel zielst, ist ein Pfeil, der knapp darunter im äußeren Single steckt, kein Zufall, sondern ein Höhenfehler von vielleicht einem Zentimeter. Genau solche kleinen Verschiebungen übst du heute.</p>"
        },
        {
          "titel": "Warum viele Wurfbilder senkrecht länger sind",
          "html": "<p>Statistiker, die das Werfen mit Modellen beschreiben, gehen oft von einer runden Streuung aus: gleich viele Fehler nach oben, unten, links und rechts. Das ist praktisch zum Rechnen. Das Recherche-Dossier des Kurses weist aber darauf hin, dass echte Spieler in der Höhe häufig stärker streuen als zur Seite. In einer bekannten Arbeit zur Darts-Statistik zeigte sich das zum Beispiel beim Wurfbild eines der Autoren.</p>\n<p>Woher kommt das? Verbreitetes Trainerwissen nennt einige typische Ursachen. Pfeile, die <b>zu tief</b> landen, hängen oft mit einem absackenden Ellenbogen, zu wenig Tempo oder einem zu späten Loslassen zusammen. Pfeile, die <b>zu hoch</b> landen, werden häufig mit einem Handgelenk-Schnipser in Verbindung gebracht, der nicht in Wurfrichtung zeigt, oder mit einem zu frühen Loslassen. Seitliche Fehler kommen dagegen eher aus dem Körper, etwa einem mitdrehenden Rumpf. Das sind Erfahrungswerte, keine Laborbefunde, aber sie helfen bei der Suche.</p>\n<p>Für dein Training bedeutet das zweierlei. Erstens lohnt sich Höhenkontrolle besonders, weil sie auf der 20 den größten Unterschied macht. Zweitens solltest du dich nicht wundern, wenn deine Gruppe auch nach guten Tagen eher wie ein senkrechtes Oval aussieht als wie ein Kreis. Das ist normal. Ziel ist nicht der perfekte Kreis, sondern ein Oval, das klein ist und dort liegt, wo du es haben willst.</p>\n<p>Als Linkshänder gelten dieselben Höhenursachen. Nur bei den seitlichen Fehlern vertauschen sich links und rechts.</p>"
        },
        {
          "titel": "Zielpunkt oder Tempo? Was die Forschung andeutet",
          "html": "<p>Man kann die Höhe eines Pfeils auf zwei Arten verändern: durch einen anderen Zielpunkt oder durch ein anderes Tempo. Der Kurs empfiehlt klar den Zielpunkt. Dafür gibt es Hinweise aus der Bewegungsforschung, auch wenn sie für Darts nur mit kleinen Gruppen untersucht ist.</p>\n<p>Eine Studie von Smeets, Frens und Brenner aus dem Jahr 2002 trägt den Titel „Timing is not the limiting factor“. Die Werfer gestalteten ihre Bewegung offenbar so, dass sich Fehler in der Geschwindigkeit möglichst wenig auswirken. Eine Untersuchung von Tran, Yano und Kondo (2019) mit acht erfahrenen Spielern fand außerdem, dass schnellere Pfeile flacher abgeworfen wurden und dass Experten unterschiedliche Strategien nutzen, um zum selben Ergebnis zu kommen.</p>\n<p>Was heißt das praktisch? Die Studien testen nicht direkt, ob man die Höhe besser über den Zielpunkt oder das Tempo steuert. Sie zeigen aber, wie eng Tempo, Abwurfwinkel und Flugbahn zusammenhängen. Wer das Tempo bewusst verändert, verändert damit auch den Winkel und die ganze Bewegung. Ein gleichmäßiges, eigenes Tempo ist deshalb die stabilere Grundlage, und der Zielpunkt ist die feine Stellschraube.</p>\n<p>Für heute heißt das: Wirf auf jeden Ring mit demselben Rhythmus. Wenn ein Ring nicht klappt, verschiebe deinen Blickpunkt um ein kleines Stück, statt kräftiger oder vorsichtiger zu werfen.</p>"
        },
        {
          "titel": "Die Ringe als Protokoll: was S, D und T verraten",
          "html": "<p>Eine Trainingsplattform beschreibt ein einfaches Spiel, das sie Points Around the World nennt: Man wirft auf jede Zahl und notiert getrennt, wie viele Singles, Doppel und Triples man getroffen hat. Die Auswertung zeigt, ob jemand eher zu hoch oder zu tief trifft. Im heutigen Höhenprotokoll nutzt du genau diese Idee.</p>\n<p>Wichtig ist, „hoch“ und „tief“ richtig zu lesen. Auf der 20 liegt das Doppel oben am Board-Rand. Auf der 3 liegt es unten am Rand. Für die Auswertung zählt deshalb nicht oben oder unten im Raum, sondern innen oder außen vom Bull aus gesehen. Wer auf das Triple zielt und viele äußere Singles und Doppel trifft, wirft insgesamt zu weit nach außen. Wer viele innere Singles trifft, bleibt zu weit innen.</p>\n<p>Ein Muster erkennst du erst nach vielen Pfeilen. Die Regel aus der Gruppierungs-Lektion gilt auch hier: Ein einzelner Ausreißer ist Zufall. Erst wenn über mehrere Aufnahmen eine Richtung überwiegt, änderst du etwas, und zwar nur eine Sache. Gib der Änderung danach 50 bis 100 Pfeile Zeit.</p>\n<p>Noch ein Tipp: Schreib das Protokoll nicht nach jedem Pfeil ausführlich, sondern mit Strichen in vier Spalten. Innen, Triple, außen, Doppel. Das dauert kaum Zeit und verrät dir mehr als jede Punktzahl.</p>"
        },
        {
          "titel": "Licht und Schatten: Siehst du die Ringe sauber?",
          "html": "<p>Wer gezielt zwischen Ringen wechseln will, muss sie gut sehen. Das klingt selbstverständlich, wird aber oft unterschätzt. Schatten von steckenden Pfeilen können Segmente und Drähte verdecken, besonders wenn das Licht nur von einer Seite oder von oben kommt. Dann verschwindet ausgerechnet der schmale Triple- oder Doppelring, auf den du gerade zielst.</p>\n<p>Händler-Ratgeber empfehlen deshalb gleichmäßiges, möglichst schattenfreies Licht. Verbreitet sind heute LED-Ringe, die rund um das Board befestigt werden. Konkrete Lux- oder Kelvin-Werte nennen die Ratgeber nicht, deshalb nennt auch der Kurs keine. Eine einfache Prüfung reicht: Steck drei Pfeile in die T20 und schau, ob einer davon einen deutlichen Schatten auf das Nachbarfeld wirft. Wenn ja, lohnt es sich, das Licht zu verändern.</p>\n<p>Ein zweiter Punkt ist Gegenlicht. Ein Fenster hinter oder neben dem Board blendet und macht feine Zielpunkte schwer erkennbar. Wenn möglich, trainierst du so, dass das Tageslicht von der Seite oder von hinten kommt.</p>\n<p>Gutes Licht hilft auch beim ehrlichen Zählen. Heute sollst du unterscheiden, ob ein Pfeil im Triple, knapp darüber oder knapp darunter steckt. Bei schlechtem Licht ist das reine Schätzung. Und wer Segmente generell unscharf sieht, sollte seine Sehstärke prüfen lassen. Das ist keine Darts-Frage, aber eine, die deine Ergebnisse spürbar beeinflussen kann.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Für das Doppel wirfst du plötzlich härter, für das innere Single weicher",
          "ursache": "Die Höhe wird über das Tempo gesteuert statt über den Zielpunkt. Jede Zielhöhe bekommt so eine eigene Bewegung.",
          "korrektur": "Gleiches Tempo für alle Ringe. Nur den Blickpunkt verschieben und den Arm wie immer zum Ziel durchschwingen lassen."
        },
        {
          "bild": "Beim Wechsel vom Triple ins innere Single landen die Pfeile im Triple oder knapp darüber",
          "ursache": "Der Blick bleibt aus Gewohnheit am Triple hängen; der neue Zielpunkt wird nicht wirklich fixiert.",
          "korrektur": "Vor jedem Pfeil einen sichtbaren Punkt im neuen Feld wählen, etwa die Mitte zwischen Triple und Bull, und ihn kurz ruhig anschauen."
        },
        {
          "bild": "Auf das Doppel geht fast jeder Pfeil zu tief ins äußere Single",
          "ursache": "Häufig ein vorsichtiger, gebremster Wurf, weil das Doppel klein wirkt; der Ellenbogen sackt ab.",
          "korrektur": "Den Zielpunkt bewusst in die Mitte des Doppelrings legen, nicht an den Innendraht, und den Wurf durchschwingen."
        },
        {
          "bild": "Die Gruppe ist auf einem Ring eng, auf dem anderen breit",
          "ursache": "Ungewohnte Zielhöhen werden zögerlicher geworfen, und das Zögern verändert das Loslassen.",
          "korrektur": "Den schwächeren Ring zuerst in Blöcken üben, bis sich das Tempo dort genauso anfühlt wie auf dem Triple."
        },
        {
          "bild": "Du korrigierst nach jedem Pfeil die Höhe",
          "ursache": "Einzelne Ausreißer werden als Muster gedeutet.",
          "korrektur": "Erst nach mehreren Aufnahmen urteilen und dann nur den Zielpunkt um ein kleines Stück verschieben."
        }
      ],
      "merke": [
        "Die Höhe steuerst du mit dem Zielpunkt, nicht mit dem Tempo.",
        "Klein zielen, klein verfehlen: ein Punkt statt eines Feldes.",
        "Höhenfehler kosten auf der 20 am meisten. Wer sie beherrscht, gewinnt dort am meisten."
      ]
    },
    "aufwaermen": {
      "text": "Schultern kreisen, Handgelenke lockern. Dann je 2 Aufnahmen locker auf das äußere Single 20, die T20 und das innere Single 20, ohne zu zählen.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t43-d1",
        "titel": "Ring-Wechsel auf der 20",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die 20, und zwar in fester Reihenfolge: Pfeil 1 auf das große äußere Single-Feld, Pfeil 2 auf das Triple, Pfeil 3 auf das innere Single-Feld zwischen Triple und Bull. Gezählt wird jeder Pfeil, der genau in seinem Ring und im 20er-Segment steckt.</p>\n<p>Wähle vor jedem Pfeil einen kleinen Punkt im neuen Feld und wirf mit deinem normalen Tempo. Notiere getrennt, wie viele Treffer du pro Ring hattest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile im richtigen Ring (von 60 Darts)"
        },
        "ziel": {
          "leicht": 15,
          "normal": 18,
          "schwer": 22
        },
        "tipp": "Triffst du das äußere Single deutlich besser als das innere, liegt dein Wurf insgesamt etwas hoch. Verschiebe dann den Zielpunkt fürs innere Feld ein Stück nach unten, nicht das Tempo.",
        "varianten": {
          "leichter": "Nur zwei Ringe: Pfeil 1 und 3 auf das äußere Single, Pfeil 2 auf das Triple.",
          "schwerer": "Pfeil 3 geht statt aufs innere Single auf das Doppel 20."
        }
      },
      {
        "id": "t43-d2",
        "titel": "180 Around the Clock (Kursfassung)",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Ein Rundgang über alle Zahlen von 1 bis 20, pro Zahl eine Aufnahme: Pfeil 1 auf ein Single-Feld, Pfeil 2 auf das Doppel, Pfeil 3 auf das Triple der jeweiligen Zahl. Wertung: Single-Treffer 1 Punkt, Doppel 2, Triple 3. Pro Zahl sind 6 Punkte möglich, insgesamt 120. Es geht immer weiter, auch ohne Treffer (60 Darts).</p>\n<p>Das Spiel steht unter dem Namen „180 Around the Clock“ in einer Spielesammlung, deren Wertung allerdings nicht aufgeht. Der Kurs legt deshalb die einfache 1-2-3-Zählung fest.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 120,
          "label": "Punkte nach 60 Darts (S = 1, D = 2, T = 3)"
        },
        "ziel": {
          "leicht": 16,
          "normal": 20,
          "schwer": 24
        },
        "tipp": "Verfehlst du die Doppel vor allem nach innen, wirfst du sie zu vorsichtig. Ziel auf die Mitte des Doppelrings und schwing durch.",
        "varianten": {
          "leichter": "Nur die Zahlen 11 bis 20 spielen (30 Darts) und das Ziel halbieren.",
          "schwerer": "Reihenfolge umdrehen: erst Triple, dann Doppel, dann Single."
        }
      },
      {
        "id": "t43-d3",
        "titel": "Höhen-Blöcke: vier Ringe nacheinander",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf 5 Aufnahmen (15 Darts) auf das äußere Single 20, dann 5 Aufnahmen auf die T20, 5 auf das innere Single 20 und 5 auf das Doppel 20, insgesamt 60 Darts. Gezählt wird jeder Pfeil im jeweiligen Zielring der 20.</p>\n<p>Anders als beim Ring-Wechsel bleibst du hier eine Weile auf derselben Höhe. Vergleiche danach beide Drills. Geblocktes Üben bringt im Training oft schneller Erfolge, gemischtes Üben bereitet erfahrungsgemäß besser auf das Spiel vor. Beides hat seinen Platz.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile im jeweiligen Zielring (von 60 Darts)"
        },
        "ziel": {
          "leicht": 12,
          "normal": 15,
          "schwer": 18
        },
        "tipp": "Mach beim Wechsel zum nächsten Block eine bewusste Pause: Pfeile holen, neuen Punkt wählen, erst dann werfen.",
        "varianten": {
          "leichter": "Den Doppel-Block durch einen zweiten Block aufs äußere Single ersetzen.",
          "schwerer": "Gleicher Ablauf auf der 19."
        }
      },
      {
        "id": "t43-d4",
        "titel": "Höhenprotokoll 1 bis 20",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf je 3 Darts auf das Triple jeder Zahl von 1 bis 20 (60 Darts). Gezählt wird jeder Pfeil im richtigen Segment. Zusätzlich führst du vier Strichspalten: innen (inneres Single), Triple, außen (äußeres Single) und Doppel.</p>\n<p>Die Idee stammt von einer Trainingsplattform, die so sichtbar macht, ob jemand eher zu weit innen oder zu weit außen trifft. Werte am Ende aus, welche Spalte neben dem Triple am vollsten ist.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile im richtigen Segment (von 60 Darts)"
        },
        "ziel": {
          "leicht": 28,
          "normal": 32,
          "schwer": 36
        },
        "tipp": "Lies „innen“ und „außen“ immer vom Bull aus: Auf der 3 liegt das Doppel unten am Rand, auf der 20 oben. Ein Pfeil im Doppel der 3 ist also ein Fehler nach außen, nicht nach unten.",
        "varianten": {
          "leichter": "Nur die Zahlen 10 bis 20 (33 Darts) und das Ziel etwa halbieren.",
          "schwerer": "Gezählt werden nur Triple-Treffer."
        }
      },
      {
        "id": "t43-d5",
        "titel": "Punktziel im Triple: links, Mitte, rechts",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Wirf 15 Aufnahmen (45 Darts) auf die T20. Pfeil 1 zielt auf die linke Hälfte des Triples (Richtung 5), Pfeil 2 auf die Mitte, Pfeil 3 auf die rechte Hälfte (Richtung 1). Gezählt werden alle T20-Treffer.</p>\n<p>Der Drill schärft dein Gefühl für sehr kleine Zielpunkte. Morgen brauchst du genau das, wenn ein Pfeil im Triple steckt und du auf den freien Teil daneben zielst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "T20-Treffer (von 45 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Wandert der Pfeil beim linken Ziel regelmäßig in die 5, bewegt sich dein Rumpf mit. Halte den Oberkörper ruhig und verschiebe nur den Blick.",
        "varianten": {
          "leichter": "Statt Triple-Treffern zählst du alle Pfeile im 20er-Segment.",
          "schwerer": "Ein Triple zählt nur, wenn der Pfeil auf der angesagten Hälfte steckt."
        }
      },
      {
        "id": "t43-d6",
        "titel": "Die senkrechte Linie: T20, Bull, T3",
        "minuten": 14,
        "prio": 3,
        "wie": "<p>Die 20, das Bull und die 3 liegen auf einer senkrechten Linie. Wirf 20 Aufnahmen (60 Darts): Pfeil 1 auf die T20, Pfeil 2 aufs Bull, Pfeil 3 auf die T3. Gezählt wird jeder Pfeil im richtigen Bereich: beim ersten im 20er-Segment, beim zweiten im Bull (25 oder 50), beim dritten im 3er-Segment.</p>\n<p>Weil alle drei Ziele übereinanderliegen, zeigt dir der Drill sehr klar, ob du die Höhe beherrschst. Notiere seitliche Ausreißer getrennt, sie gehören zu einer anderen Baustelle.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile im richtigen Bereich (von 60 Darts)"
        },
        "ziel": {
          "leicht": 22,
          "normal": 26,
          "schwer": 30
        },
        "tipp": "Landen die Pfeile auf die T3 oft in der 19 oder 17, ist das kein Höhenfehler, sondern ein seitlicher. Prüfe dann deinen Stand, nicht deinen Zielpunkt.",
        "varianten": {
          "leichter": "Pfeil 2 zielt statt aufs Bull ebenfalls auf die 20, die Linie hat nur zwei Ziele.",
          "schwerer": "Gezählt werden nur T20, Bullseye (50) und T3."
        }
      },
      {
        "id": "t43-d7",
        "titel": "Chase the Dragon mit Zeitlimit",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Ein bekanntes Triple-Spiel: Du arbeitest dich von der T10 bis zur T20 hoch, danach folgen das Single-Bull (25) und das Bullseye (50). Weiter geht es erst, wenn das aktuelle Ziel getroffen ist.</p>\n<p>Weil einzelne Triples lange dauern können, raten Ratgeber zu einem Zeitlimit. Du spielst 12 Minuten (etwa 60 Darts) und trägst ein, wie viele der 13 Stationen du geschafft hast.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 13,
          "label": "Geschaffte Stationen in 12 Minuten (0–13)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Hängst du lange an einem Triple, nimm dir nach jeder erfolglosen Aufnahme bewusst einen Atemzug Zeit, statt schneller zu werfen.",
        "varianten": {
          "leichter": "Nur T15 bis T20, danach 25 und Bullseye.",
          "schwerer": "Jedes Triple muss zweimal getroffen werden."
        }
      }
    ],
    "challenge": {
      "id": "t43-c",
      "titel": "Höhen-Duell: Triple gegen Doppel",
      "minuten": 8,
      "wie": "<p>Wirf 10 Aufnahmen auf die 20. Pfeil 1 und 2 zielen auf die T20, Pfeil 3 auf das Doppel 20. Ein Pfeil im Zielring (T20 bei Pfeil 1 und 2, D20 bei Pfeil 3) bringt 3 Punkte, jeder andere Pfeil im 20er-Segment 1 Punkt. Höchstens 90 Punkte sind möglich.</p>\n<p>Die Challenge belohnt beides: das Triple fürs Scoring und das Doppel fürs Finish, mit demselben Tempo.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 90,
        "label": "Punkte nach 10 Aufnahmen (Zielring 3, Segment 1)"
      },
      "medaillen": {
        "bronze": 17,
        "silber": 20,
        "gold": 24
      }
    },
    "reflexion": "Welcher Ring fiel dir heute am schwersten, und hast du die Höhe wirklich über den Zielpunkt gesteuert oder doch über das Tempo?",
    "hausaufgabe": "Schau dir dein Board ohne Pfeile an und präge dir für die 20, die 19 und die 18 je einen kleinen Zielpunkt im Triple und im äußeren Single ein, zum Beispiel einen Fleck im Sisal oder die Mitte zwischen zwei Drähten."
  },
  {
    "tag": 44,
    "stufe": 3,
    "titel": "Umschalten: T19 und T18 bei Blockaden",
    "fokus": "zielen",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Vorgestern hast du gemerkt: Je enger deine Gruppe wird, desto öfter steht dir dein eigener Pfeil im Weg. Steckt der erste Pfeil mitten im Triple der 20, ist für den zweiten nur noch wenig Platz. Wirfst du trotzdem stur auf dieselbe Stelle, prallst du ab, lenkst in die 5 oder 1 ab oder landest unter dem Triple. Die Lösung kennst du aus Stufe 2: <b>das Umschalten</b>. Heute baust du es aus, mit einer klaren Entscheidungsregel, dem Zielen auf den freien Teil des Triples und der T18 als zweiter Option.</p>\n<p>Die Grundregel ist einfach: <b>Ist mehr als die Hälfte des Triples verdeckt, wechselst du.</b> Ist nur ein Teil verdeckt, zielst du auf den freien Teil des Triples, also etwas links oder rechts vom steckenden Pfeil. Ist das Feld frei, bleibst du auf der T20. Diese Entscheidung triffst du <b>bevor</b> du den Arm hebst, niemals während der Bewegung.</p>\n<p>Wohin wechselst du? Die zwei Klassiker sind die <b>T19</b> (57 Punkte) und die <b>T18</b> (54 Punkte). Die T19 liegt unten links, ihre Nachbarn sind die 7 und die 3. Die T18 liegt oben rechts neben der 1, ihre Nachbarn sind die 1 und die 4. Beide haben einen Vorteil, den die 20 nicht hat: Ihre Fehlwurfzonen sind gnädiger oder zumindest anders verteilt. Rutschst du aus der 19, triffst du immerhin 7 oder 3, bei der 20 drohen 5 und 1.</p>\n<p>Welches Ausweichziel das richtige ist, hängt von dir ab. Viele Spieler bevorzugen die T19, weil sie eine größere Distanz zum blockierten Triple hat und die Fehlwürfe mehr Punkte bringen. Andere kommen mit der T18 besser klar, weil sie näher an der gewohnten Wurflinie liegt. Heute testest du beide und entscheidest danach.</p>\n<p>Ein wichtiger Punkt: Ein Wechsel ist nur so gut wie dein Training dafür. Wer im Match zum ersten Mal auf die T19 wirft, trifft sie selten. Deshalb übst du heute den Wechsel so lange, bis er sich nicht mehr fremd anfühlt. Achte besonders auf den Blick: Beim Umschalten hängt das Auge gern noch an der 20. Schau bewusst auf das neue Ziel, fixiere einen Punkt mitten im Triple und starte erst dann die Wurfbewegung.</p>\n<p>Zum Schluss eine Warnung vor dem Gegenteil: Wechsle nicht ständig ohne Grund. Wer nach jedem schlechten Pfeil ein neues Ziel sucht, verliert seinen Rhythmus. Umschalten ist eine Antwort auf eine Blockade, kein Fluchtweg nach einem Fehlwurf.</p>",
      "vertiefung": [
        {
          "titel": "Die Mathematik hinter T19 und T20",
          "html": "<p>Zwei Statistiker der Universitäten Stanford und Carnegie Mellon, Tibshirani und Kollegen, haben berechnet, wohin ein Spieler zielen sollte, um möglichst viele Punkte zu erzielen. Ihr Ergebnis: Die Mitte der T20 ist nur dann der beste Zielpunkt, wenn die Streuung eines Spielers klein genug ist, in ihrem Modell bis etwa 16 Millimeter. Darüber verschiebt sich der beste Zielpunkt in die Gegend der T19.</p>\n<p>Der Grund ist die Nachbarschaft. Neben der 20 liegen 5 und 1, zusammen nur 6 Punkte. Neben der 19 liegen 7 und 3, zusammen 10 Punkte, und darunter liegen auf der linken unteren Seite des Boards insgesamt eher größere Zahlen. Wer viel streut, verliert auf der T19 bei Fehlwürfen weniger.</p>\n<p>Für den Kurs heißt das aber nicht, dass du ab heute auf die T19 umsteigen sollst. Das Recherche-Dossier rät ausdrücklich, die T20 als Hauptziel beizubehalten. Der Punktegewinn durch einen anderen Zielpunkt ist auf deinem Niveau klein, und ein festes Hauptziel bringt beim Lernen viel. Die T19 ist dein bewusst trainierter <b>Plan B</b>, nicht dein neuer Plan A.</p>\n<p>Ein kurioses Detail aus einem populärwissenschaftlichen Artikel über dieses Modell: Ein sehr ungenauer Spieler erzielt mit Ziel T20 im Schnitt etwa 10,2 Punkte pro Pfeil, mit völlig zufälligen Würfen auf das Board dagegen etwa 12,8. Für dich zeigt das vor allem: Das Board ist so gebaut, dass Ungenauigkeit rund um die 20 besonders teuer ist.</p>"
        },
        {
          "titel": "Die Blocker-Entscheidung in drei Fragen",
          "html": "<p>Damit das Umschalten im Spiel automatisch funktioniert, brauchst du ein festes Entscheidungsschema. Stell dir nach jedem Pfeil, der im 20er-Bereich steckt, drei Fragen. Mit etwas Übung dauert das weniger als eine Sekunde.</p>\n<p><b>Frage 1: Ist das Triple frei?</b> Wenn ja, bleibst du auf der T20 und änderst nichts. Ein Pfeil in der Single 20 über oder unter dem Triple blockiert in der Regel nicht.</p>\n<p><b>Frage 2: Ist nur ein Teil verdeckt?</b> Steckt der Pfeil am Rand des Triples, ist die andere Hälfte oft noch gut erreichbar. Dann zielst du bewusst auf den freien Teil, also leicht links oder rechts vom Pfeil. Der Profi Stephen Bunting wird in einem Artikel mit dem Rat zitiert, bei verdecktem Feld etwas kräftiger zu werfen oder um den Pfeil herumzuspielen. Kräftiger heißt dabei: nicht hektisch, sondern mit klarer Linie.</p>\n<p><b>Frage 3: Ist mehr als die Hälfte verdeckt?</b> Dann wechselst du auf dein Ausweichziel. Wichtig: Diese Entscheidung ist endgültig für diesen Pfeil. Wer den Arm hebt und dann umentscheidet, wirft fast immer schlecht.</p>\n<p>Für den dritten Pfeil einer Aufnahme gilt dasselbe Schema. Stecken schon zwei Pfeile im Triple, ist der Wechsel meist die bessere Wahl, auch wenn rechnerisch noch Platz wäre.</p>"
        },
        {
          "titel": "Profi-Wissen: Wie gut treffen die Besten die Nachbar-Triples?",
          "html": "<p>Eine wissenschaftliche Auswertung von PDC-Daten der Saison 2019 hat die Trefferquoten der damaligen Top 16 für die einzelnen Triples ermittelt. Die Zahlen sind aufschlussreich: Auf die T20 kamen die Spieler auf etwa 41,2 Prozent, auf die T19 sogar auf etwa 41,7 Prozent. Die T18 lag bei etwa 36,9 Prozent, die T17 bei 33,5 Prozent.</p>\n<p>Was heißt das? Erstens: Für die besten Spieler der Welt ist die T19 kein Notnagel, sondern ein vollwertiges Ziel. Zweitens: T18 und T17 liegen deutlich darunter. Naheliegend ist, dass diese Felder im Spiel seltener vorkommen und weniger trainiert werden. Die Auswertung selbst belegt diesen Grund allerdings nicht.</p>\n<p>Wichtig für die Einordnung: Diese Quoten beruhen auf Situationen, in denen die Spieler auf das jeweilige Triple gezielt haben. Wie oft dabei eine Blockade im Spiel war, verraten die Zahlen nicht. Sie zeigen aber, dass gute Spieler auf der T19 genauso sicher sind wie auf der T20.</p>\n<p>Für dich ist die Botschaft einfach: Wenn du auf der T19 heute deutlich schlechter triffst als auf der T20, liegt das sehr wahrscheinlich nicht an der T19 selbst, sondern daran, dass du sie seltener geübt hast. Genau das änderst du in dieser Stufe.</p>"
        },
        {
          "titel": "Wissenschaft: Warum Zielwechsel sich schlechter anfühlen, aber mehr bringen",
          "html": "<p>In den ersten beiden Stufen hast du viel <b>geblockt</b> trainiert: 30, 60 oder 100 Pfeile hintereinander auf dasselbe Ziel. Das war richtig so. Ab heute kommen immer mehr Drills mit wechselnden Zielen. Das hat einen Grund in der Lernforschung.</p>\n<p>Der sogenannte Kontextinterferenz-Effekt beschreibt Folgendes: Geblocktes Üben bringt im Training schnellere Fortschritte. Wechselnde oder zufällige Ziele führen dagegen oft zu besserem Behalten und zu besserer Übertragung auf neue Situationen, also zum Beispiel ins Match. Die Befundlage im Sport ist gemischt, und für Wurfaufgaben fand eine Studie sogar, dass zu viel Abwechslung nicht hilft. Die übliche Empfehlung lautet deshalb: erst geblockt, dann schrittweise gemischt.</p>\n<p>Für dich heißt das: Wenn du heute beim Wechseldrill 20 – 19 – 18 schlechter triffst als bei 60 Pfeilen auf die T20, ist das normal und kein Rückschritt. Dein Kopf muss bei jedem Pfeil neu zielen. Genau das macht den Drill wertvoll.</p>\n<p>Ein guter Trick: Vergleiche nicht die Trefferzahlen von geblockten und gemischten Drills miteinander. Vergleiche gemischte Drills nur mit gemischten Drills vom Vortag oder aus der letzten Woche.</p>"
        },
        {
          "titel": "Stand und Blick beim Wechsel",
          "html": "<p>Viele Spieler fragen sich, ob sie für die T19 den Stand verändern müssen. Darauf gibt es keine einheitliche Antwort. Verbreitet sind zwei Wege, beide sind Erfahrungswerte, keine Regeln.</p>\n<p><b>Weg 1: Füße bleiben, Ausrichtung verändert sich minimal.</b> Du bleibst exakt auf deiner Fußmarkierung und drehst nur Schulter und Arm ein kleines Stück. Vorteil: Dein Stand bleibt gleich. Nachteil: Der Wurf läuft nicht mehr ganz auf deiner gewohnten Linie.</p>\n<p><b>Weg 2: Kleiner Schritt auf der Abwurflinie.</b> Manche Spieler verschieben den vorderen Fuß für die T19 ein Stück zur Seite, damit Auge, Arm und Ziel wieder auf einer Linie liegen. Vorteil: Der Wurf bleibt natürlich. Nachteil: Ein zusätzlicher Bewegungsschritt, der Zeit kostet und geübt werden muss.</p>\n<p>Probiere heute beide Varianten im Vergleichsdrill aus und bleib danach bei einer. Als Rechtshänder liegt die T19 für dich etwas quer vor dem Körper, als Linkshänder eher auf der offenen Seite. Das kann bedeuten, dass sich die Ziele für dich unterschiedlich gut anfühlen.</p>\n<p>Unabhängig vom Stand gilt beim Blick: Erst wenn dein Auge ruhig auf einem Punkt mitten im neuen Triple liegt, beginnt die Wurfbewegung. Ein häufiger Fehler ist, den Kopf zu drehen und gleichzeitig zu werfen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Der Pfeil prallt am steckenden Pfeil im Triple ab",
          "ursache": "Du bleibst auf der T20, obwohl das Feld weitgehend verdeckt ist.",
          "korrektur": "Die Drei-Fragen-Regel anwenden: Mehr als die Hälfte verdeckt bedeutet Wechsel, vor dem Anheben des Arms entscheiden."
        },
        {
          "bild": "Nach dem Wechsel landet der Pfeil irgendwo zwischen 20 und 19",
          "ursache": "Der Blick ist noch nicht auf dem neuen Ziel angekommen, wenn der Wurf startet.",
          "korrektur": "Bewusster Blick-Reset: Kopf ruhig, neuen Zielpunkt fixieren, kurz einrasten lassen, dann erst werfen."
        },
        {
          "bild": "Auf der T19 rutschen die Pfeile oft in die 7 oder 3",
          "ursache": "Ungewohntes Ziel, die Wurflinie stimmt noch nicht.",
          "korrektur": "Im Vergleichsdrill beide Standvarianten testen und die mit weniger seitlichen Fehlern beibehalten."
        },
        {
          "bild": "Du wechselst nach jedem schlechten Pfeil das Ziel",
          "ursache": "Unruhe: Der Wechsel wird als Flucht nach einem Fehlwurf benutzt statt als Antwort auf eine Blockade.",
          "korrektur": "Nur bei echter Blockade wechseln. Nach einem Fehlwurf mit dem 3-R-Reset aufs selbe Ziel zurück."
        },
        {
          "bild": "Der Wechsel kostet dich deinen Rhythmus",
          "ursache": "Die Entscheidung dauert zu lange oder wird während des Ausholens getroffen.",
          "korrektur": "Das Entscheidungsschema so lange trainieren, bis es weniger als eine Sekunde dauert. Die Routine bleibt dieselbe, nur das Ziel ändert sich."
        }
      ],
      "merke": [
        "Mehr als die Hälfte des Triples verdeckt: umschalten. Vorher entscheiden, nie mitten im Wurf.",
        "T19 = 57 (Nachbarn 7 und 3), T18 = 54 (Nachbarn 1 und 4).",
        "Ein Wechsel ist nur so gut wie dein Training dafür."
      ]
    },
    "aufwaermen": {
      "text": "Schultern und Handgelenke lockern. Dann je 2 Aufnahmen locker auf die große 20, die große 19 und die große 18, um den Blick für die drei Ziele zu öffnen.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t44-d1",
        "titel": "Triple-Wechsel 20 – 19 – 18",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts). In jeder Aufnahme gehört der erste Pfeil der T20, der zweite der T19, der dritte der T18. Gezählt wird jeder Pfeil, der im richtigen Segment landet: Single, Doppel oder Triple der jeweiligen Zahl.</p>\n<p>Vor jedem Pfeil: Blick aufs neue Ziel, Punkt fixieren, erst dann werfen. Notiere die Triple-Treffer zusätzlich auf einem Zettel.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile im richtigen Segment (von 60 Darts)"
        },
        "ziel": {
          "leicht": 30,
          "normal": 36,
          "schwer": 42
        },
        "tipp": "Fällt vor allem der zweite Pfeil (T19) heraus, startest du den Wurf, bevor dein Blick angekommen ist. Zähle innerlich „Ziel, Punkt, Wurf“.",
        "varianten": {
          "leichter": "Zwei Pfeile auf die T20, nur der dritte auf die T19.",
          "schwerer": "Zähle nur Triples, Ziel dann leicht 4, normal 6, schwer 9."
        }
      },
      {
        "id": "t44-d2",
        "titel": "Dein Ausweichziel im Vergleich",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf 10 Aufnahmen nur auf die T19 und 10 Aufnahmen nur auf die T18. Probiere bei jeweils 5 Aufnahmen die Variante „Füße bleiben“ und bei 5 Aufnahmen „kleiner Schritt auf der Abwurflinie“ aus der Vertiefung.</p>\n<p>Zähle die Punkte getrennt. Trag die Punkte deiner <b>besseren</b> Alternative ein. Das ist ab heute dein Ausweichziel, und die bessere Standvariante wird deine feste Variante.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 1710,
          "label": "Punkte in 10 Aufnahmen auf dein besseres Ausweichziel"
        },
        "ziel": {
          "leicht": 380,
          "normal": 470,
          "schwer": 550
        },
        "tipp": "Liegen beide Ziele fast gleichauf, nimm die T19: Ihre Nachbarn bringen bei Fehlwürfen mehr Punkte.",
        "varianten": {
          "leichter": "Nur auf die große Single 19 bzw. 18 zielen und Punkte zählen.",
          "schwerer": "Zusätzlich 6 Aufnahmen auf die T17 als drittes Ziel testen."
        }
      },
      {
        "id": "t44-d3",
        "titel": "Fehlwurf-Landkarte der 19",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf 15 Aufnahmen (45 Darts) auf die T19. Gezählt wird jeder Pfeil im 19er-Segment. Notiere die Ausreißer getrennt: in der 7, in der 3 oder anderswo.</p>\n<p>So lernst du, wie deine Fehlwürfe auf dem neuen Ziel verteilt sind. Liegt das Muster spiegelbildlich zu dem auf der 20, ist es ein Ausrichtungsthema. Liegt es anders, ist es ein Blickthema.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Pfeile im 19er-Segment (von 45 Darts)"
        },
        "ziel": {
          "leicht": 23,
          "normal": 27,
          "schwer": 31
        },
        "tipp": "Landen viele Pfeile in der 7 (links), hast du dich vermutlich noch nicht genug zum Ziel ausgerichtet. Viele in der 3 (rechts): Der Ellenbogen bricht aus.",
        "varianten": {
          "leichter": "Auf die große Single 19 zielen statt auf das Triple.",
          "schwerer": "Nur Pfeile im Triple oder im inneren Single-Feld der 19 zählen."
        }
      },
      {
        "id": "t44-d4",
        "titel": "167: T20 – T19 – Bull",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Ein bekannter Trainingsablauf: Pro Aufnahme geht der erste Pfeil auf die T20, der zweite auf die T19, der dritte auf das Bull. Die Idealsumme wäre 167. Wirf 15 Aufnahmen (45 Darts).</p>\n<p>Gezählt werden Treffer: T20 beim ersten Pfeil, T19 beim zweiten, Bull (25 oder 50) beim dritten. Du übst dabei drei sehr unterschiedliche Zielpunkte in einer Aufnahme.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Treffer auf das jeweilige Ziel (von 45 Darts)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 8,
          "schwer": 11
        },
        "tipp": "Wirkt das Bull nach zwei Triples plötzlich weit weg? Dann bleibt dein Blick zu lange an der T19. Erst Blick zur Mitte, dann Arm hoch.",
        "varianten": {
          "leichter": "Beim dritten Pfeil zählt alles im Bull-Bereich und das innere Single-Feld der 20.",
          "schwerer": "Beim dritten Pfeil zählt nur das Bullseye (50)."
        }
      },
      {
        "id": "t44-d5",
        "titel": "Triple-Rundgang T10 bis T20",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Wirf je 3 Pfeile (eine Aufnahme) auf jedes Triple von T10 bis T20, insgesamt 33 Darts. Jeder Triple-Treffer zählt einen Punkt.</p>\n<p>Der Rundgang zwingt dich, nach jeder Aufnahme ein neues Ziel anzuvisieren. Er bereitet dich außerdem auf die nächsten Tage vor, denn viele Finish-Wege laufen über Triples wie T16, T17 oder T13.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 33,
          "label": "Triple-Treffer T10 bis T20 (von 33 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Notiere, auf welchen Triples du gar nicht ins Segment gekommen bist. Das sind die Felder, die du auf deiner Board-Seite schlechter siehst.",
        "varianten": {
          "leichter": "Zähle Pfeile im richtigen Segment, Ziel dann leicht 16, normal 20, schwer 24.",
          "schwerer": "Zwei Runden: einmal T10 bis T20, einmal T20 bis T10 (66 Darts), Ziel verdoppeln."
        }
      },
      {
        "id": "t44-d6",
        "titel": "501 bis unter 100",
        "minuten": 14,
        "prio": 3,
        "wie": "<p>Starte bei 501 und score so schnell wie möglich herunter, bis dein Rest bei <b>100 oder weniger</b> liegt. Dabei gilt die Blocker-Regel: Bei verdecktem Triple wechselst du auf dein Ausweichziel. Zähle die Pfeile, bis der Rest erstmals 100 oder kleiner ist.</p>\n<p>Spiele das dreimal und trag den besten Durchgang ein. Diese Zahl ist eine gute Kennzahl für dein reines Scoring im Spiel, getrennt vom Finish.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts von 501 bis Rest 100 oder weniger (bester von 3)"
        },
        "ziel": {
          "leicht": 30,
          "normal": 26,
          "schwer": 22
        },
        "tipp": "Rechne nach jeder Aufnahme den Rest im Kopf, bevor du die Pfeile holst. Im Spiel musst du das ohnehin, und hier kostet es noch keine Nerven.",
        "varianten": {
          "leichter": "Start bei 401 statt 501; Ziel dann um 6 Darts senken.",
          "schwerer": "Alle drei Durchgänge zählen: Trag die Summe geteilt durch 3 ein (gerundet)."
        }
      },
      {
        "id": "t44-d7",
        "titel": "Golf über die Triples",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Ein Trainingsspiel, das der Ex-Profi Paul Nicholson beschrieben hat: 18 Löcher sind die Zahlen 1 bis 18, pro Loch eine Aufnahme. Gewertet wird das beste Ergebnis der Aufnahme: Triple = Birdie (−1), Doppel = Par (0), nur Singles = Bogey (+1), gar nicht getroffen = Doppel-Bogey (+2).</p>\n<p>Addiere alle Werte. Trag ein, wie viele Schläge du <b>über Par</b> liegst. Bist du bei Par oder darunter, trag 0 ein und notiere den genauen Wert für dich. Nicholson nennt 9 unter Par als guten Wert für Profis.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Golf: Schläge über Par (0, wenn Par oder besser)"
        },
        "ziel": {
          "leicht": 12,
          "normal": 8,
          "schwer": 4
        },
        "tipp": "Ziele in jedem Loch auf das Triple, nicht auf das Doppel. Ein Doppel ist zwar besser als ein Single, aber der Zielpunkt Triple trainiert genau das, was du heute brauchst.",
        "varianten": {
          "leichter": "Nur die Löcher 10 bis 18 spielen und das Ziel halbieren.",
          "schwerer": "Zwei Runden spielen, die zweite rückwärts von 18 bis 1, und den Schnitt eintragen."
        }
      }
    ],
    "challenge": {
      "id": "t44-c",
      "titel": "Blockade-Simulation",
      "minuten": 10,
      "wie": "<p>Steck einen Pfeil mitten ins Triple der 20 und lass ihn dort stecken. Wirf jetzt 10 Aufnahmen auf das Scoring-Feld deiner Wahl. Vor jedem Pfeil entscheidest du nach den drei Fragen: T20 frei genug, auf den freien Teil zielen oder auf dein Ausweichziel wechseln.</p>\n<p>Der steckende Pfeil zählt nicht mit. Zähle alle Punkte deiner 30 Pfeile zusammen.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 1800,
        "label": "Gesamtpunkte in 10 Aufnahmen mit Blocker"
      },
      "medaillen": {
        "bronze": 380,
        "silber": 450,
        "gold": 530
      }
    },
    "reflexion": "Welches Ausweichziel hast du heute gewählt, und warum? Hat sich der Wechsel am Ende natürlicher angefühlt als am Anfang?",
    "hausaufgabe": "Stell dir fünfmal ein Board mit einem Pfeil in der T20 vor und spiel die drei Fragen im Kopf durch, bis die Entscheidung in unter einer Sekunde fällt."
  },
  {
    "tag": 45,
    "stufe": 3,
    "titel": "Bull-Training: die Mitte beherrschen",
    "fokus": "bull",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Heute geht es um das kleinste Ziel auf dem Board und gleichzeitig um eines der wichtigsten: das <b>Bull</b>. Genauer gesagt um zwei Felder. Der grüne Ring um die Mitte ist das <b>Single-Bull</b> und zählt 25 Punkte. Der rote Punkt in der Mitte ist das <b>Bullseye</b> und zählt 50 Punkte. Im Kurs sagen wir „Bull“, wenn beide gemeint sind, und „Bullseye“ oder „50“, wenn nur die Mitte zählt.</p>\n<p>Warum ein ganzer Tag dafür? Erstens, weil das Bullseye als <b>Doppel 25</b> gilt. Es ist also ein vollwertiges Finish-Feld: Steht dein Rest auf 50, kannst du mit einem einzigen Pfeil auschecken. Und die ganz großen Finishes laufen alle über die Mitte: <b>170 = T20 T20 Bull</b>, 167 = T20 T19 Bull, 164 = T20 T18 Bull, 161 = T20 T17 Bull. Wichtig: Das Single-Bull (25) ist kein Doppel. Mit 25 Rest kannst du nicht auf das Single-Bull auschecken.</p>\n<p>Zweitens ist das Bull der ehrlichste Spiegel deiner Streuung. Auf der T20 verzeiht das Board Fehler in der Höhe, weil du im Segment bleibst. Am Bull fällt jeder Fehler auf, egal in welche Richtung. Wer am Bull eine enge Gruppe wirft, hat einen sauberen Wurf.</p>\n<p>Drittens begegnet dir das Bull in jedem Match schon vor dem ersten Leg: Beim <b>Ausbullen</b> wirft jeder Spieler einen Pfeil auf die Mitte, und wer näher dran ist, darf meist beginnen. Ein ruhiger erster Pfeil auf das Bull ist also auch ein mentaler Vorteil.</p>\n<p>Technisch ändert sich am Bull wenig. Du wirfst denselben Wurf wie auf die T20, nur mit einem anderen Zielpunkt etwa zehn Zentimeter tiefer. Viele Spieler machen den Fehler, für das Bull plötzlich vorsichtiger oder langsamer zu werfen. Dann fällt der Pfeil zu tief. Bleib bei deinem Tempo, verlagere nur den Blick auf die Mitte.</p>\n<p>Realistische Erwartungen: Ein englischer Händler-Ratgeber nennt als Richtwert für 30 Pfeile auf das Bullseye (50) etwa 1 Treffer für Anfänger, 2 für Kneipenspieler, 3 für die Superliga, 5 für County-Spieler und 8 für Profis. Das Recherche-Modell des Kurses kommt auf sehr ähnliche Werte. Für dich sind heute 2 bis 3 Bullseyes in 30 Pfeilen ein gutes Ergebnis. Das Single-Bull triffst du deutlich öfter, und auch das zählt in den meisten Drills.</p>",
      "vertiefung": [
        {
          "titel": "Warum das Bull dein ehrlichster Spiegel ist",
          "html": "<p>Auf der T20 siehst du vor allem seitliche Fehler, denn hohe oder tiefe Pfeile bleiben im Segment und bringen trotzdem Punkte. Am Bull gibt es diese Gnade nicht. Ein Pfeil zwei Zentimeter zu hoch landet in der 20 oder der 1, zwei Zentimeter zu tief in der 3 oder der 17. Das Bull zeigt dir deshalb, wie groß deine Streuung in alle Richtungen wirklich ist.</p>\n<p>Das macht es zu einem idealen Diagnose-Ziel. Ein Vorschlag aus dem Kurs-Dossier: Wirf 30 Pfeile auf das Bull und notiere nach jeder Aufnahme grob, wo die Gruppe lag: oben, unten, links, rechts oder mittig. Liegt der Schwerpunkt deiner Pfeile deutlich neben der Mitte, hast du einen systematischen Fehler, etwa durch Stand oder Zielpunkt. Ist die Gruppe nur groß, aber um die Mitte verteilt, ist es ein Konstanzthema.</p>\n<p>Die Zahlen bestätigen den Nutzen. Der oben genannte Händler-Richtwert für Bullseye-Treffer und die Average-Einteilung desselben Händlers passen im Streumodell des Recherche-Dossiers erstaunlich gut zusammen. Wer 30 Pfeile auf das Bull wirft, bekommt also einen brauchbaren Schätzwert für sein Gesamtniveau, und zwar in wenigen Minuten.</p>\n<p>Ein Tipp für die Auswertung: Zähle getrennt Single-Bull und Bullseye. Die Summe aus beiden ist das stabilere Signal, weil sie mehr Treffer liefert. Die Bullseyes allein schwanken bei 30 Pfeilen stark, ein Treffer mehr oder weniger ist oft Zufall.</p>"
        },
        {
          "titel": "Das Bull im Checkout: alle Wege über die Mitte",
          "html": "<p>Für das Finish ist das Bull in zwei Rollen wichtig: als Doppel und als Setup-Feld.</p>\n<p><b>Als Doppel (50):</b> Mit einem Pfeil checkst du direkt die 50. Mit zwei Pfeilen gehen über das Bull die Finishes <b>110 = T20 Bull</b>, <b>107 = T19 Bull</b>, <b>104 = T18 Bull</b> und <b>101 = T17 Bull</b>. Mit drei Pfeilen sind es die vier höchsten: 170, 167, 164 und 161. Die 170 ist das höchste mögliche Finish überhaupt.</p>\n<p><b>Die 50 mit drei Pfeilen:</b> Hast du noch alle drei Pfeile in der Hand und 50 Rest, wählen viele Spieler lieber einen Weg über ein Single und ein Doppel, zum Beispiel S18 D16 oder S10 D20. Der Grund: Das Single-Feld ist groß, und danach steht ein gewohntes Doppel. Mit nur einem Pfeil in der Hand ist das Bull dagegen die einzige Möglichkeit.</p>\n<p><b>Als Setup-Feld (25):</b> Das Single-Bull ist für einige Wege nützlich: <b>65 = 25 D20</b>, <b>61 = 25 D18</b> und <b>125 = 25 T20 D20</b>. Diese Wege lernst du in den nächsten Tagen genauer.</p>\n<p>Eine Falle solltest du kennen: Bleibt dir 25 Rest, kannst du nicht auf das Single-Bull werfen, weil es kein Doppel ist. Du brauchst dann ein Single, das einen geraden Rest lässt, etwa S9 und danach D8.</p>"
        },
        {
          "titel": "Profi-Statistik: Auch die Besten fürchten die Mitte",
          "html": "<p>Eine Statistikanalyse von PDC-Spielen seit 2017 hat gezeigt, wie oft Profis auf einzelnen Doppeln auschecken. Auf der D1 lag die Erfolgsquote bei etwa 35,7 Prozent. Laut derselben Auswertung waren das Bull sowie D3, D5 und D19 als Finish-Felder sogar noch schlechter.</p>\n<p>Das ist bemerkenswert, denn das Bullseye ist zwar klein, aber rund, während Doppel lange schmale Bögen sind. Ein möglicher Grund liegt darin, dass Fehlwürfe am Bull in jede Richtung gehen können, und dass das Feld von allen Seiten von anderen Zahlen umgeben ist. Ein zweiter Grund ist vermutlich, dass Profis das Bull im Spiel seltener als Finish wählen und es deshalb seltener unter Druck üben. Das ist eine plausible Erklärung, aber keine gemessene Tatsache.</p>\n<p>Für dein Training heißt das zweierlei. Erstens: Mach dir keine Sorgen, wenn dein Bull deutlich schlechter ist als deine Lieblingsdoppel. Das geht selbst den Besten so. Zweitens: Das Bull ist eines der Felder, mit denen du dich mit wenig Aufwand von anderen Spielern auf deinem Niveau absetzen kannst, weil es viele Spieler kaum gezielt trainieren.</p>\n<p>Der Profi Stephen Bunting beginnt laut einem Artikel jede Trainingseinheit mit 15 Pfeilen auf die D16, 15 auf die D20 und 15 auf das Bull. Diese Routine übst du heute als Zusatzdrill.</p>"
        },
        {
          "titel": "Technik: gleicher Wurf, anderer Zielpunkt",
          "html": "<p>Die T20 liegt etwa 10 Zentimeter über der Bull-Mitte. Um das Bull zu treffen, musst du also tiefer zielen. Das klingt banal, führt aber zu einem typischen Fehler: Viele Spieler verändern unbewusst den ganzen Wurf. Sie senken den Ellenbogen, werfen langsamer oder schieben den Pfeil mehr. Das Ergebnis sind Pfeile, die unter dem Bull in der 3 oder der 17 landen.</p>\n<p>Besser ist es, nur den Zielpunkt zu verändern und den Rest des Wurfs gleich zu lassen. Viele Spieler beschreiben, dass sie für das Bull den Pfeil beim Ausholen etwas tiefer vor das Auge bringen, aber dasselbe Tempo und dasselbe Durchschwingen beibehalten. Ob das für dich passt, findest du nur durch Ausprobieren heraus.</p>\n<p>Ein zweiter Punkt ist die seitliche Linie. Auf die 20 und auf das Bull zielst du auf derselben senkrechten Linie. Wenn deine Pfeile am Bull seitlich danebengehen, hast du dasselbe Ausrichtungsthema wie auf der 20. Das Bull macht es nur sichtbarer.</p>\n<p>Eine Übung für zu Hause ohne Pfeil: Stell dich an die Abwurflinie und führe den Wurf fünfmal langsam aus, einmal mit Blick auf die T20 und einmal auf das Bull. Achte darauf, ob sich dein Oberarm bewegt oder nur dein Unterarm und dein Blick. Idealerweise bleibt der Oberarm in beiden Fällen ähnlich ruhig.</p>"
        },
        {
          "titel": "Wissenschaft: Der ruhige Blick und was wir darüber wissen",
          "html": "<p>Am Bull ist der Blick besonders wichtig, weil das Ziel so klein ist. In der Sportwissenschaft gibt es dazu das Konzept „Quiet Eye“: die letzte ruhige Fixation auf das Ziel, bevor die entscheidende Bewegung beginnt. Im Golf ist es gut untersucht. Eine Studie mit Golfern fand, dass Training dieses ruhigen Blicks beim Putten zu besseren Leistungen auch unter Druck führte.</p>\n<p>Für Darts ist die Lage gemischter, und das sagen wir dir ehrlich. In einer Studie waren erfahrene Spieler genauer und hatten einen etwas längeren ruhigen Blick, der Unterschied war aber statistisch nicht eindeutig. In einer anderen Studie mit Anfängern verbesserte weder ein längerer Blick noch eine andere Aufmerksamkeitslenkung die Genauigkeit. Eine dritte Studie konnte den Blick durch Training deutlich verlängern, die Treffgenauigkeit wurde dadurch aber nicht stärker besser als in den Vergleichsgruppen.</p>\n<p>Was folgt daraus? Einen festen, kleinen Zielpunkt zu fixieren und den Blick ruhig zu halten, gehört zu einer guten Routine und schadet sicher nicht. Wir versprechen dir aber keine Treffersteigerung durch eine bestimmte Blickdauer.</p>\n<p>Praktisch: Schau auf einen winzigen Punkt in der Mitte des Bullseyes, nicht auf „das Bull“. Halte den Blick dort, bis der Pfeil steckt, und schau dem Pfeil nicht hinterher.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Die Pfeile landen oft unter dem Bull in der 3 oder 17",
          "ursache": "Der Wurf wird für das Bull vorsichtiger und langsamer, der Pfeil fällt ab.",
          "korrektur": "Gleiches Tempo wie auf der T20, nur den Zielpunkt verändern. Bewusst zum Ziel durchschwingen."
        },
        {
          "bild": "Die Pfeile landen oft über dem Bull in der 20 oder 1",
          "ursache": "Häufig ein Handgelenks-Schnippen nach oben oder ein zu früher Release.",
          "korrektur": "Endposition nach dem Wurf zwei Sekunden halten: Zeigt die Hand aufs Bull oder darüber?"
        },
        {
          "bild": "Die Gruppe sitzt neben der Mitte, aber eng",
          "ursache": "Systematischer Ausrichtungsfehler, oft derselbe wie auf der 20, nur hier sichtbarer.",
          "korrektur": "Stand prüfen und mit Fußmarke fixieren; erst danach den Zielpunkt anpassen."
        },
        {
          "bild": "Beim dritten Pfeil ist das Bullseye verdeckt",
          "ursache": "Zwei Pfeile im kleinen Bull-Bereich lassen kaum Platz.",
          "korrektur": "Auf den freien Teil des Single-Bulls zielen, wenn 25 genügt; bei einem Finish auf 50 bewusst den sichtbaren Rest des roten Punkts fixieren."
        },
        {
          "bild": "Du denkst beim Bull an jeden Körperteil gleichzeitig",
          "ursache": "Das kleine Ziel erzeugt Anspannung und einen inneren Technik-Monolog.",
          "korrektur": "Ein einziges Stichwort wählen, etwa „Punkt“ oder „durch“, und den Rest dem Wurf überlassen."
        }
      ],
      "merke": [
        "Bullseye = Doppel 25: ein gültiges Finish. Das Single-Bull (25) ist es nicht.",
        "Gleicher Wurf, anderer Zielpunkt: nicht vorsichtiger werfen.",
        "Das Bull zeigt deine Streuung in alle Richtungen."
      ]
    },
    "aufwaermen": {
      "text": "Schultern und Handgelenke lockern. 3 Aufnahmen locker auf die T20, dann 4 Aufnahmen auf das Bull, um den Unterschied im Zielpunkt zu spüren.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t45-d1",
        "titel": "Bull-Quote",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wirf 18 Aufnahmen (54 Darts) auf das Bull. Gezählt wird jeder Pfeil im Single-Bull (25) oder im Bullseye (50).</p>\n<p>Notiere zusätzlich die Bullseyes getrennt und schreib nach jeder Aufnahme in einem Wort auf, wo die Gruppe lag. Nach dem Drill weißt du, ob dein Bull ein Ausrichtungs- oder ein Streuungsthema ist.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 54,
          "label": "Pfeile im Bull, 25 oder 50 (von 54 Darts)"
        },
        "ziel": {
          "leicht": 11,
          "normal": 15,
          "schwer": 19
        },
        "tipp": "Liegen viele Pfeile direkt unter dem Bull, wirfst du für die Mitte langsamer als für die T20. Gleiches Tempo beibehalten.",
        "varianten": {
          "leichter": "Zähle auch Pfeile, die den grünen Ring berühren oder direkt am Draht stecken.",
          "schwerer": "Zähle nur Bullseyes (50); Ziel dann leicht 2, normal 3, schwer 5."
        }
      },
      {
        "id": "t45-d2",
        "titel": "30 Darts aufs Bullseye",
        "minuten": 6,
        "prio": 2,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf das Bullseye. Gezählt wird nur die rote Mitte (50), das Single-Bull zählt hier nicht.</p>\n<p>Vergleiche dein Ergebnis mit dem Händler-Richtwert aus der Lektion: etwa 2 Treffer entsprechen Kneipenniveau, 3 der Superliga, 5 dem County-Niveau.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Bullseyes, nur 50 (von 30 Darts)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Bei so wenigen Treffern ist ein Pfeil mehr oder weniger oft Zufall. Bewerte lieber den Durchschnitt über mehrere Tage.",
        "varianten": {
          "leichter": "Zähle 25 und 50 zusammen; Ziel dann leicht 6, normal 9, schwer 12.",
          "schwerer": "45 Darts werfen; Ziel dann leicht 2, normal 3, schwer 5."
        }
      },
      {
        "id": "t45-d3",
        "titel": "25 – 50 – 25",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf 15 Aufnahmen in fester Reihenfolge: Pfeil 1 auf den grünen Single-Bull-Ring, Pfeil 2 auf das Bullseye, Pfeil 3 wieder auf den grünen Ring. Zähle die Punkte: 25 bzw. 50 für jeden Pfeil im Bull-Bereich, je nachdem wo er steckt. Alles andere zählt 0.</p>\n<p>Der Drill schult das Zielen auf sehr kleine, nahe beieinanderliegende Punkte. Für Pfeil 1 und 3 wählst du bewusst eine Stelle im Ring, an der noch kein Pfeil steckt.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 2250,
          "label": "Bull-Punkte in 15 Aufnahmen"
        },
        "ziel": {
          "leicht": 250,
          "normal": 350,
          "schwer": 450
        },
        "tipp": "Verdeckt Pfeil 2 den Ring, zielst du mit Pfeil 3 auf die freie Seite des grünen Rings. Das ist dieselbe Entscheidung wie beim Blocker auf der T20.",
        "varianten": {
          "leichter": "10 Aufnahmen statt 15; Ziel um ein Drittel senken.",
          "schwerer": "Pfeile, die nicht im vorgegebenen Feld stecken (zum Beispiel 25 statt 50 bei Pfeil 2), zählen 0."
        }
      },
      {
        "id": "t45-d4",
        "titel": "Dead Centre",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Ein Trainingsspiel, das der Profi Mikko Laiho beschrieben hat: Du wirfst auf das Bull und sammelst Punkte (25 oder 50 pro Pfeil im Bull-Bereich). Jede Aufnahme muss <b>mindestens 25 Punkte</b> bringen, also mindestens einen Pfeil im Bull. Schaffst du das nicht, ist dein Durchgang vorbei und du startest wieder bei 0.</p>\n<p>Spiele 12 Minuten lang und trag deinen besten Durchgang ein. Die Quelle nennt 300 Punkte als mittleres, 500 als fortgeschrittenes und 1000 als Experten-Niveau.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 5000,
          "label": "Bester Dead-Centre-Durchgang (Punkte)"
        },
        "ziel": {
          "leicht": 150,
          "normal": 250,
          "schwer": 350
        },
        "tipp": "Spürst du nach zwei Pfeilen ohne Treffer den Druck? Genau dafür ist das Spiel da. Atme vor dem dritten Pfeil einmal ruhig aus.",
        "varianten": {
          "leichter": "Auch Pfeile im inneren Single-Feld direkt am grünen Ring retten die Aufnahme (zählen aber 0 Punkte).",
          "schwerer": "Jede Aufnahme braucht mindestens 50 Punkte."
        }
      },
      {
        "id": "t45-d5",
        "titel": "Bull-Finishes 81 bis 90",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele die Reste 81 bis 90 über den Weg Single, Single, Bull, zum Beispiel <b>81: S19 S12 Bull</b>, 82: S20 S12 Bull, 83: S17 S16 Bull, 84: S20 S14 Bull, 85: S20 S15 Bull, 86: S18 S18 Bull, 87: S17 S20 Bull, 88: S20 S18 Bull, 89: S19 S20 Bull, 90: S20 S20 Bull. Pro Rest eine Aufnahme, alles zweimal durch (20 Aufnahmen).</p>\n<p>Gezählt wird jeder Pfeil, der sein Ziel trifft: das richtige Single-Segment bei Pfeil 1 und 2, das Bullseye bei Pfeil 3. Im Match würdest du diese Reste meist über ein Triple spielen; hier geht es um das Bull als Finish am Ende einer Aufnahme.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile auf dem jeweiligen Ziel (von 60 Darts)"
        },
        "ziel": {
          "leicht": 20,
          "normal": 26,
          "schwer": 32
        },
        "tipp": "Der dritte Pfeil aufs Bull fühlt sich nach zwei Singles plötzlich nach Druck an. Gleiche Routine wie bei Pfeil 1, nur der Zielpunkt ändert sich.",
        "varianten": {
          "leichter": "Für das Bull zählen auch 25er.",
          "schwerer": "Gezählt werden nur komplett gecheckte Reste; Ziel dann leicht 1, normal 2, schwer 3."
        }
      },
      {
        "id": "t45-d6",
        "titel": "Die 50 auschecken",
        "minuten": 9,
        "prio": 3,
        "wie": "<p>Starte 15-mal bei 50 Rest und hab jeweils eine Aufnahme (3 Darts) Zeit. Der erste Pfeil geht aufs Bull. Landet er stattdessen in einem Single, rechnest du weiter: S18 lässt 32 (D16), S10 lässt 40 (D20), S2 lässt 48 (S16 D16). Ein Pfeil im Single-Bull lässt 25, dann brauchst du ein Single für einen geraden Rest, etwa S9 und danach D8.</p>\n<p>Zähle, wie viele der 15 Versuche du auscheckst. Bust (Rest 1, unter 0 oder 0 ohne Doppel) bedeutet: Versuch verloren.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte 50er (von 15 Versuchen)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Rechne nach jedem Pfeil neu, bevor du den nächsten wirfst. Wer blind weiter aufs Bull zielt, verschenkt die Chancen, die ein Single-Treffer bietet.",
        "varianten": {
          "leichter": "6 Darts pro Versuch (zwei Aufnahmen).",
          "schwerer": "Nur ein Pfeil pro Versuch, direkt aufs Bullseye; Ziel dann leicht 1, normal 2, schwer 3."
        }
      },
      {
        "id": "t45-d7",
        "titel": "Startroutine 15 – 15 – 15",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Die Startroutine des Profis Stephen Bunting: 15 Darts auf die D16, 15 auf die D20, 15 auf das Bull. Beim Bull zählt nur das Bullseye (50). Zähle alle Treffer zusammen.</p>\n<p>Diese 45 Pfeile sind ein schöner Kurzcheck deiner Finish-Felder. Notiere die drei Werte getrennt, damit du später vergleichen kannst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Treffer auf D16, D20 und Bullseye (von 45 Darts)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 9
        },
        "tipp": "Sind die Doppel deutlich besser als das Bull, ist das normal. Sind sie deutlich schlechter, kontrolliere, ob du auf Doppel ängstlicher wirfst.",
        "varianten": {
          "leichter": "Beim Bull zählt auch das Single-Bull (25).",
          "schwerer": "Nach 3 Fehlwürfen in Folge auf einem Ziel beginnt dieses Ziel von vorn."
        }
      },
      {
        "id": "t45-d8",
        "titel": "Diagnose-Session am Bull",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf das Bull und notiere nach jeder Aufnahme, wo die Mitte deiner Gruppe lag: oben, unten, links, rechts oder mittig. Zähle am Ende die Wörter.</p>\n<p>Kommt ein Wort mindestens fünfmal vor, hast du einen systematischen Fehler gefunden. Schreib in einem Satz auf, welche eine Sache du in den nächsten Tagen dagegen tust. Hak den Drill ab, wenn deine Auswertung steht.</p>",
        "eingabe": {
          "typ": "erledigt",
          "label": "Diagnose gemacht und eine Korrektur notiert"
        },
        "tipp": "Gleich verteilte Wörter sind kein Fehlschlag, sondern eine wichtige Erkenntnis: Dein Thema ist die Konstanz, nicht die Ausrichtung.",
        "varianten": {
          "leichter": "Nur oben/unten notieren.",
          "schwerer": "Zusätzlich die Lage jedes einzelnen Pfeils in ein gezeichnetes Bull eintragen."
        }
      }
    ],
    "challenge": {
      "id": "t45-c",
      "titel": "Bullseye-Jagd",
      "minuten": 8,
      "wie": "<p>Stell dir vor, du stehst auf 50 Rest, und das Bull ist dein Doppel. Wirf 10 Aufnahmen (30 Darts) auf das Bullseye. Eine Aufnahme ist ein Erfolg, wenn mindestens ein Pfeil in der roten Mitte steckt. Das Single-Bull zählt nicht.</p>\n<p>Nach einem Erfolg geht es mit der nächsten Aufnahme weiter, als wäre es ein neues Leg.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Aufnahmen mit Bullseye (von 10 Aufnahmen)"
      },
      "medaillen": {
        "bronze": 1,
        "silber": 2,
        "gold": 4
      }
    },
    "reflexion": "Was hat dir das Bull heute über deine Streuung verraten, was du auf der T20 nicht gesehen hast?",
    "hausaufgabe": "Lerne die Bull-Finishes auswendig: 170, 167, 164, 161 mit drei Pfeilen, 110, 107, 104, 101 mit zwei. Sag sie dir morgen früh einmal laut auf."
  },
  {
    "tag": 46,
    "stufe": 3,
    "titel": "Wochen-Benchmark: Wo steht dein Scoring?",
    "fokus": "scoring",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>Fünf Trainingstage dieser Stufe liegen hinter dir. Du hast deinen Referenzwert gesetzt, an deiner Gruppe gearbeitet, die Höhe gesteuert, das Umschalten auf T19 und T18 geübt und das Bull als Spiegel deiner Streuung kennengelernt. Morgen wechselt der Schwerpunkt zum Finish. Vorher hältst du heute fest, wo dein Scoring steht. Das ist der <b>Wochen-Benchmark</b>.</p>\n<p>Ein Benchmark funktioniert nur, wenn er unter denselben Bedingungen läuft wie die erste Messung. Deshalb wirfst du heute die Tests vom ersten Tag der Stufe noch einmal: 10 Aufnahmen auf die T20 und 100 Darts auf die 20 mit Wertung. Gleiches Aufwärmen, gleiche Zählweise, gleiche Ehrlichkeit. Dazu kommt ein Bull-Vergleich. Wer die Bedingungen ändert und zum Beispiel erst nach einer Stunde Training testet, misst seine Müdigkeit mit.</p>\n<p>Das Prinzip ist bewährt. Der Trainingsplan des früheren Profis Anton Pein, den das Recherche-Dossier des Kurses ausgewertet hat, ist genau so gebaut: zuerst ein Test, dann gezieltes Training der Schwächen, dann derselbe Test noch einmal. Der erste Test sagt dir, was du üben sollst. Der zweite zeigt, ob es gewirkt hat.</p>\n<p>Wichtig ist, wie du das Ergebnis liest. Fünf Tage sind kurz, und 30 Pfeile sind wenig. Eine Modellrechnung nach der Methode des Dossiers zeigt: Selbst bei völlig gleichem Können landet die Hälfte aller Ergebnisse im 10-Aufnahmen-Test in einem Fenster von gut 100 Punkten. Ein Wert unter deinem Referenzwert heißt also nicht, dass du schlechter geworden bist. Aussagekräftiger ist der Blick auf mehrere Zahlen zusammen.</p>\n<p>Deshalb führst du heute ein <b>Scoring-Profil</b> mit vier Werten: die Punkte im 10-Aufnahmen-Test, die Wertung der 100 Darts, den Anteil deiner Pfeile im 20er-Segment und deine Bull-Treffer. Notiere außerdem, auf welcher Seite deine Ausreißer liegen und ob deine Gruppe enger geworden ist. Solche Beobachtungen sind oft der erste sichtbare Fortschritt, lange bevor die Punktzahl steigt.</p>\n<p>Entscheide nach dem Benchmark, welche Scoring-Baustelle du in die Finish-Tage mitnimmst. Ab morgen wirfst du weniger reine Scoring-Drills, aber dein Aufwärmen gehört weiter der T20. Eine Baustelle reicht, zum Beispiel „Ausreißer in die 5“ oder „Triple zu tief“.</p>",
      "vertiefung": [
        {
          "titel": "Test, Training, Test: das Prinzip nach Anton Pein",
          "html": "<p>Der deutsche Ex-Profi und Trainer Anton Pein hat einen Trainingsplan veröffentlicht, der eher eine Leistungsüberprüfung ist als ein starres Programm. Am ersten Tag steht ein Test mit zehn Runden. An den Tagen danach trainiert man gezielt die Felder und Finishes, die im Test schwach waren. Am elften Tag folgt derselbe Test noch einmal.</p>\n<p>Einige Details sind im Plan genau beschrieben. Schwache Felder übt man so lange, bis eine bestimmte Trefferzahl erreicht ist, je nach Niveau 25 oder 50 Treffer. Pro Tag kommen zwei Ziele dran, und zwar solche, die auf dem Board gegenüberliegen. Schwache Finishzahlen trainiert man, bis jede zehnmal gecheckt ist.</p>\n<p>Der Kurs übernimmt nicht den kompletten Plan, aber sein Prinzip. Dein Einstufungstest, deine Referenzwerte am ersten Tag jeder Stufe, der heutige Benchmark und der Stufentest bilden genau diese Kette: messen, gezielt trainieren, wieder messen.</p>\n<p>Der Vorteil liegt auf der Hand. Ohne Test trainiert man gern das, was ohnehin gut klappt, weil es sich gut anfühlt. Mit Test trainiert man das, was wirklich fehlt. Das fühlt sich weniger angenehm an, bringt aber mehr. Am Tag nach Catch 40 wirst du dieses Prinzip auch auf deine Finish-Zahlen anwenden.</p>"
        },
        {
          "titel": "Mehr Pfeile, weniger Zufall: welcher Test was misst",
          "html": "<p>Jeder Test ist ein Ausschnitt. Je weniger Pfeile er umfasst, desto größer ist der Anteil von Glück und Pech. Das ist keine Schwäche des Tests, sondern Statistik.</p>\n<p>Der <b>10-Aufnahmen-Test</b> ist kurz und nah am Match: 30 Pfeile, Punkte wie im Leg. Er schwankt aber stark. In der Modellrechnung des Kurses liegt bei gleichbleibendem Können ein Viertel der Ergebnisse mehr als etwa 55 Punkte unter dem typischen Wert und ein Viertel ebenso weit darüber. Ein einzelnes Triple mehr oder weniger verschiebt die Summe um 40 Punkte.</p>\n<p>Die <b>100 Darts mit Wertung</b> sind über dreimal so lang und deshalb stabiler. Sie messen außerdem etwas anderes: Jeder Pfeil im Segment zählt, also auch die Singles. Wer seine Ausreißer in die 5 und die 1 reduziert, sieht das hier deutlicher als im kurzen Test.</p>\n<p>Das <b>Singles Training</b> mit 63 Darts prüft das ganze Board. Es zeigt, ob deine Treffsicherheit auch auf ungewohnten Zahlen trägt, die du beim Stellen brauchst. Und der <b>Bull-Vergleich</b> misst deine Streuung in alle Richtungen.</p>\n<p>Lies deine Werte deshalb wie ein Profil, nicht wie ein Zeugnis. Steigen zwei von vier Zahlen und die anderen bleiben gleich, bist du auf einem guten Weg, auch wenn der kurze Test heute einen schlechten Tag erwischt.</p>"
        },
        {
          "titel": "Dein Scoring-Profil: vier Zahlen statt einer",
          "html": "<p>Die vier Zahlen deines Profils ergänzen sich. Die <b>Summe aus 10 Aufnahmen</b> ist der Meilenstein-Wert der Stufe. Die <b>Wertung der 100 Darts</b> zeigt, wie viele Pfeile im Segment bleiben und wie viele davon Triples sind. Der <b>Segment-Anteil</b> aus dem Profil-Drill ist laut Recherche-Dossier ein besonders stabiles Signal für dein Niveau: In einem einfachen Streumodell landen Spieler mit einem Match-Average um 40 knapp 60 Prozent ihrer Pfeile im 20er-Segment, Spieler um 53 gut 70 Prozent.</p>\n<p>Die vierte Zahl, die <b>Bull-Treffer</b>, verbindet Scoring und Finish. Wer am Bull enger wird, wird es meist auch auf der T20 und auf den Doppeln, denn das Bull verzeiht keinen Fehler in irgendeine Richtung.</p>\n<p>Zu den Zahlen gehören zwei Beobachtungen. Erstens: Auf welcher Seite liegen deine Ausreißer? Am ersten Tag der Stufe hast du das in der Segment-Treue notiert. Wenn die Seite gleich geblieben ist, aber die Zahl der Ausreißer gesunken, wirkt deine Korrektur. Zweitens: Wie sieht deine Gruppe aus? Enger, gleich oder breiter?</p>\n<p>Schreib alles in eine Tabelle mit einer Zeile pro Messung. Am Stufentest kommt die dritte Zeile dazu, und dann siehst du deinen Weg durch die Stufe auf einen Blick.</p>"
        },
        {
          "titel": "Plateaus und Umbau-Dellen",
          "html": "<p>Fortschritt im Darts verläuft nicht wie eine gerade Linie. Er kommt in Wellen: Ein paar Tage geht es spürbar voran, dann scheint sich wochenlang nichts zu bewegen. Das Recherche-Dossier des Kurses empfiehlt ausdrücklich, das ehrlich zu sagen, damit niemand nach einem flachen Abschnitt aufgibt.</p>\n<p>Ein zweites bekanntes Muster ist die sogenannte Umbau-Delle. Wer etwas an seiner Technik ändert, etwa den Stand oder den Zielpunkt, wird oft zunächst schlechter, bevor die Änderung wirkt. Die alte Bewegung ist eingeschliffen, die neue noch nicht. Wer in diesem Moment zurückwechselt, bleibt beim alten Fehler.</p>\n<p>Für den heutigen Benchmark heißt das: Wenn du in den letzten Tagen bewusst etwas umgestellt hast, zum Beispiel deinen Stand nach der Segment-Treue verschoben, kann dein Wert heute vorübergehend niedriger sein. Das ist kein Grund zur Panik. Gib der Änderung die 50 bis 100 Pfeile, die der Kurs immer empfiehlt, und besser noch ein paar Tage.</p>\n<p>Und wenn dein Wert deutlich gestiegen ist: Freu dich, aber werte auch das nicht über. Ein guter Tag ist ein Datenpunkt, kein neues Niveau. Erst wenn sich der Wert über mehrere Messungen hält, hast du ihn wirklich.</p>"
        },
        {
          "titel": "Fairer Vergleich: Uhrzeit, Board und Zählregeln",
          "html": "<p>Ein Benchmark vergleicht dich mit dir selbst. Damit der Vergleich fair ist, sollten möglichst viele Bedingungen gleich sein wie bei der ersten Messung. Am ersten Tag der Stufe hast du gelesen, dass Zählen dir zeigt, ob du morgens oder abends besser wirfst. Genau das spielt jetzt eine Rolle: Wenn du den Referenzwert abends gesetzt hast, wirf den Benchmark möglichst auch abends.</p>\n<p>Dazu kommt das Material. Gleiche Pfeile, gleiche Schäfte, gleiche Flights. Ein neuer Flight oder eine frisch geschliffene Spitze kann den Flug leicht verändern. Auch das Board spielt mit. Am ersten Tag der Stufe stand der Tipp, das Board regelmäßig zu drehen, damit die 20 nicht ausleiert. Ein ausgeleiertes Segment produziert Abpraller, und die drücken deine Zahlen.</p>\n<p>Bei den Zählregeln gilt dasselbe wie in allen Drills: Ein Pfeil zählt dort, wo seine Spitze im Board steckt. Ein Pfeil, der abprallt oder herausfällt, zählt im Kurs wie ein Fehlwurf, also 0 Punkte. Wichtig ist nur, dass du es beim Referenzwert und beim Benchmark gleich handhabst.</p>\n<p>Und schließlich das Licht und die Tagesform. Wenn du heute krank, übermüdet oder in Eile bist, verschieb den Benchmark lieber um einen Tag. Ein Messwert unter schlechten Bedingungen ist kein Fortschrittsmaß, sondern nur eine Momentaufnahme eines schlechten Tages.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Du testest am Ende einer langen Einheit",
          "ursache": "Müdigkeit verfälscht das Ergebnis; du misst deine Erschöpfung statt deines Könnens.",
          "korrektur": "Benchmark-Drills direkt nach dem Aufwärmen werfen, die übrigen Drills danach."
        },
        {
          "bild": "Nach drei schwachen Aufnahmen wirfst du den Test innerlich weg",
          "ursache": "Ein Zwischenstand wird als Endergebnis gelesen; die Konzentration lässt nach.",
          "korrektur": "Jede Aufnahme einzeln werfen und erst am Ende zusammenzählen. Ein schwacher Start lässt sich im Benchmark noch drehen."
        },
        {
          "bild": "Du vergleichst nur die Summe",
          "ursache": "Die Summe schwankt stark und verdeckt Fortschritte bei Segment-Treue und Gruppe.",
          "korrektur": "Alle vier Profil-Zahlen notieren und auf die Richtung achten, nicht auf einen einzelnen Wert."
        },
        {
          "bild": "Nach einem schwachen Benchmark änderst du sofort etwas an der Technik",
          "ursache": "Ein einzelner Messpunkt wird als Muster gedeutet.",
          "korrektur": "Erst nach mehreren Messungen über Änderungen entscheiden und dann nur eine Sache ändern."
        }
      ],
      "merke": [
        "Gleiche Bedingungen, gleiche Zählweise: sonst ist es kein Benchmark.",
        "Eine Zahl schwankt, mehrere Zahlen zeigen den Trend.",
        "Nimm genau eine Scoring-Baustelle mit in die Finish-Tage."
      ]
    },
    "aufwaermen": {
      "text": "Wie am ersten Tag der Stufe: Schulterkreisen vor und zurück (je 10-mal), Handgelenke lockern, 6 Aufnahmen locker auf die große Single 20 und 3 Aufnahmen auf die T20 mit voller Routine.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t46-d1",
        "titel": "Benchmark: 10 Aufnahmen auf die T20",
        "minuten": 8,
        "prio": 1,
        "wie": "<p>Derselbe Test wie die Challenge am ersten Tag der Stufe: 10 Aufnahmen (30 Darts) auf die T20, alle Punkte zusammenzählen. Bleib wie damals bei jedem Pfeil auf der T20, damit die Werte vergleichbar sind.</p>\n<p>Wirf diesen Test als Erstes nach dem Aufwärmen. Vergleiche danach mit deinem Referenzwert und trag beide Zahlen in deine Profil-Tabelle ein.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 1800,
          "label": "Gesamtpunkte nach 10 Aufnahmen"
        },
        "ziel": {
          "leicht": 420,
          "normal": 480,
          "schwer": 540
        },
        "tipp": "Liegst du deutlich unter deinem Referenzwert, schau zuerst auf die Bedingungen: Uhrzeit, Aufwärmen, Müdigkeit. Erst dann auf die Technik.",
        "varianten": {
          "leichter": "8 Aufnahmen statt 10 und das Ziel auf acht Zehntel verkleinern.",
          "schwerer": "Zwei Durchgänge mit einer Minute Pause; eingetragen wird der schwächere."
        }
      },
      {
        "id": "t46-d2",
        "titel": "Benchmark: 100 Darts auf die 20 mit Wertung",
        "minuten": 18,
        "prio": 2,
        "wie": "<p>Derselbe Drill wie am ersten Tag der Stufe: 100 Darts (etwa 34 Aufnahmen, die letzte mit einem Pfeil) auf die T20. Single 20 = 1 Punkt, Doppel 20 = 2, Triple 20 = 3, alles andere 0.</p>\n<p>Führe wieder eine Strichliste mit drei Spalten (S, D, T). Vergleiche Summe und Verteilung mit deinem ersten Wert.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 300,
          "label": "Punkte nach 100 Darts (S = 1, D = 2, T = 3)"
        },
        "ziel": {
          "leicht": 82,
          "normal": 97,
          "schwer": 112
        },
        "tipp": "Mehr Singles, aber nicht mehr Triples? Das ist trotzdem Fortschritt: Deine Pfeile bleiben öfter im Segment.",
        "varianten": {
          "leichter": "Nur 60 Darts und das Ziel auf drei Fünftel verkleinern.",
          "schwerer": "Danach 50 Darts auf die 19 mit derselben Wertung und beide Werte vergleichen."
        }
      },
      {
        "id": "t46-d3",
        "titel": "Singles Training: der 63-Dart-Rundumtest",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>21 Runden: die Zahlen 1 bis 20 und zum Schluss das Bull, je 3 Darts. Es geht immer weiter, auch ohne Treffer. Wertung: Single = 1, Doppel = 2, Triple = 3, beim Bull Single-Bull = 1 und Bullseye = 2. Das Maximum liegt bei 186.</p>\n<p>Ziel auf das große äußere Single-Feld jeder Zahl. Der Test stammt aus einer Darts-App und zeigt deine Treffsicherheit auf allen Zahlen, die du beim Stellen brauchst. Wenn du ihn aus Stufe 1 kennst, vergleiche mit deinem damaligen Wert.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 186,
          "label": "Punkte im Singles Training (max. 186)"
        },
        "ziel": {
          "leicht": 40,
          "normal": 45,
          "schwer": 50
        },
        "tipp": "Notiere die drei Zahlen, auf denen du am häufigsten das Segment verfehlt hast. Genau die brauchst du in den nächsten Tagen als Setup-Felder.",
        "varianten": {
          "leichter": "Nur die Zahlen 1 bis 10 und das Bull (33 Darts), Ziel etwa halbieren.",
          "schwerer": "Reihenfolge rückwärts von 20 bis 1, Bull zum Schluss."
        }
      },
      {
        "id": "t46-d4",
        "titel": "Bull-Vergleich: 30 Darts",
        "minuten": 6,
        "prio": 2,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) aufs Bull und zähle jeden Pfeil im Single-Bull oder Bullseye. Notiere die Bullseyes getrennt.</p>\n<p>Vergleiche mit dem Bull-Tag. Dort waren es 54 Darts: Rechne deinen damaligen Wert auf 30 Darts um, indem du ihn mit 30 malnimmst und durch 54 teilst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Pfeile im Bull, 25 oder 50 (von 30 Darts)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 11
        },
        "tipp": "Wenn die Gruppe am Bull enger ist als am Bull-Tag, aber neben der Mitte sitzt, ist das ein Zielpunkt-Thema und schnell korrigiert.",
        "varianten": {
          "leichter": "Zähle auch Pfeile, die den grünen Ring nur berühren.",
          "schwerer": "Gezählt werden nur Bullseyes (50)."
        }
      },
      {
        "id": "t46-d5",
        "titel": "Shanghai 1 bis 20",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Shanghai als Langspiel: Runde 1 gilt der 1, Runde 2 der 2 und so weiter bis 20, je eine Aufnahme (60 Darts). Nur Pfeile in der aktiven Zahl zählen, mit ihrem Feldwert: Single einfach, Doppel doppelt, Triple dreifach.</p>\n<p>Triffst du in einer Aufnahme Single, Doppel und Triple derselben Zahl, ist das ein Shanghai. Solo gibt es dafür im Kurs 100 Bonuspunkte, so wie bei der JDC Challenge, die dir später in der Stufe begegnet. Ziel auf das Triple jeder Zahl.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 3260,
          "label": "Shanghai-Punkte 1 bis 20"
        },
        "ziel": {
          "leicht": 380,
          "normal": 430,
          "schwer": 500
        },
        "tipp": "Die hohen Zahlen bringen die meisten Punkte. Bleib trotzdem auf den kleinen Zahlen bei voller Routine: Ein verschenktes Segment ist ein verschenkter Treffer.",
        "varianten": {
          "leichter": "Nur die Zahlen 10 bis 20 (33 Darts), Ziel etwa halbieren.",
          "schwerer": "Eine Runde ganz ohne Treffer in der aktiven Zahl halbiert deinen Stand."
        }
      },
      {
        "id": "t46-d6",
        "titel": "Duell mit persönlicher Schwelle",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Du spielst bis 10 gegen einen gedachten Gegner, wie am ersten Tag der Stufe, aber mit deiner eigenen Schwelle: Teile dein Ergebnis aus dem ersten Benchmark-Drill durch 10 und runde auf die nächste durch 5 teilbare Zahl ab. Bei 470 Punkten ist deine Schwelle also 45.</p>\n<p>Jede Aufnahme auf die T20, die die Schwelle erreicht, bringt dir einen Punkt, jede darunter dem Gegner (höchstens 19 Aufnahmen). Ein englischsprachiger Ratgeber empfiehlt, die Schwelle so zu wählen, dass man etwa 60 Prozent der Spiele gewinnt, und sie anzuheben, sobald man 70 bis 75 Prozent gewinnt.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 10,
          "label": "Deine Punkte im Duell bis 10 (10 = gewonnen)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 10
        },
        "tipp": "Gewinnst du klar, war deine Schwelle zu niedrig. Notiere für das nächste Mal eine um 5 höhere.",
        "varianten": {
          "leichter": "Schwelle um 5 senken.",
          "schwerer": "Schwelle um 10 anheben."
        }
      },
      {
        "id": "t46-d7",
        "titel": "Scoring-Profil: 20 Aufnahmen mit Fehlerkarte",
        "minuten": 14,
        "prio": 3,
        "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die T20 und notiere jeden Pfeil in einer von fünf Spalten: Triple, Single 20, Doppel 20, links daneben (5 oder weiter), rechts daneben (1 oder weiter).</p>\n<p>Rechne am Ende aus, wie viel Prozent deiner Pfeile im 20er-Segment gelandet sind: Treffer im Segment geteilt durch 60, mal 100. Dieser Wert ist dein Segment-Anteil für die Profil-Tabelle.</p>",
        "eingabe": {
          "typ": "prozent",
          "label": "Anteil Pfeile im 20er-Segment (in Prozent)"
        },
        "ziel": {
          "leicht": 50,
          "normal": 55,
          "schwer": 62
        },
        "tipp": "Vergleiche die linke und die rechte Spalte. Ist eine mehr als doppelt so voll wie die andere, hast du deine wichtigste seitliche Baustelle gefunden.",
        "varianten": {
          "leichter": "Nur 10 Aufnahmen protokollieren.",
          "schwerer": "Zusätzlich eine sechste Spalte für Pfeile, die innen oder außen im Single knapp am Triple vorbeigehen."
        }
      }
    ],
    "challenge": {
      "id": "t46-c",
      "titel": "Der Wochen-Vergleich: 20 Aufnahmen",
      "minuten": 12,
      "wie": "<p>Wirf 20 Aufnahmen (60 Darts) auf die T20 und zähle alle Punkte zusammen. Diesmal gilt die Blocker-Regel vom Umschalt-Tag: Ist das Triple zu mehr als der Hälfte verdeckt, wechselst du auf dein Ausweichziel.</p>\n<p>20 Aufnahmen sind doppelt so lang wie der Benchmark. Hier zählt deshalb auch, ob du über die ganze Strecke konstant bleibst.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 3600,
        "label": "Gesamtpunkte nach 20 Aufnahmen"
      },
      "medaillen": {
        "bronze": 880,
        "silber": 960,
        "gold": 1060
      }
    },
    "reflexion": "Welche der vier Profil-Zahlen hat sich seit dem ersten Tag der Stufe am meisten bewegt, und welche Scoring-Baustelle nimmst du mit in die Finish-Tage?",
    "hausaufgabe": "Leg dir eine kleine Tabelle an: Datum, 10-Aufnahmen-Test, 100-Darts-Wertung, Segment-Anteil, Bull-Treffer. Trag die Werte vom ersten Tag der Stufe (soweit vorhanden) und von heute ein. Am Stufentest kommt die dritte Zeile dazu."
  },
  {
    "tag": 47,
    "stufe": 3,
    "titel": "Setup-Würfe: Stell dich auf dein Lieblingsdoppel",
    "fokus": "checkout",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Ab heute wechselt der Schwerpunkt der Stufe vom Scoring zum Finish. Der erste Schritt ist der wichtigste und wird von vielen Spielern unterschätzt: das <b>Stellen</b>, auch Setup genannt. Für ungerade Reste bis 40 kennst du es aus Stufe 2, heute weitest du es auf größere Reste aus. Am Ende eines Legs zählen nicht mehr die Punkte, die du wirfst, sondern der <b>Rest, der übrig bleibt</b>.</p>\n<p>Ein Beispiel: Du hast 47 Rest und nur noch einen Pfeil in der Hand. Auschecken kannst du mit einem Pfeil nicht. Jetzt entscheidet dieser letzte Pfeil darüber, wie gut deine nächste Aufnahme startet. Triffst du die S15, bleiben 32, also D16. Triffst du die S7, bleiben 40, also D20. Wirfst du dagegen gedankenlos auf die 20, bleiben 27, und du brauchst in der nächsten Aufnahme erst wieder einen Pfeil, um dich auf ein Doppel zu stellen.</p>\n<p>Die bevorzugten Reste heißen im Darts oft einfach „die guten Doppel“: <b>40 (D20)</b> und <b>32 (D16)</b>, dazu 36 (D18), 24 (D12) und 16 (D8). Sie haben eines gemeinsam: Sie sind gerade und lassen sich teilen. Trifft dein Pfeil auf die D16 nur die Single 16 innen, bleibt 16 Rest, also D8. Du hast sofort wieder ein Doppel vor dir.</p>\n<p>Daraus ergibt sich die Grundregel für alle Reste unter 40: <b>Ein gerader Rest wird direkt aufs Doppel gespielt, ein ungerader Rest braucht erst ein Single.</b> Bei 39 wirfst du also nicht auf ein Doppel, sondern zum Beispiel auf die S7 und lässt dir 32. Bei 33 auf die S1 für 32. Wer bei ungeradem Rest aufs Doppel wirft, kann mit diesem Pfeil gar nicht auschecken.</p>\n<p>Gewöhn dir außerdem eine Frage an, die du dir vor jedem Pfeil im Finish-Bereich stellst: <b>Was bleibt bei Treffer, und was bleibt, wenn ich nur das Single daneben treffe?</b> Gute Wege sind so gebaut, dass auch ein Fehlwurf noch einen brauchbaren Rest lässt. Mit dieser Frage lernst du in den nächsten Tagen fast alle Standardwege von selbst zu verstehen, statt sie nur auswendig zu lernen.</p>\n<p>Heute übst du genau das: einzelne Pfeile, die einen Rest stellen. Das sieht unspektakulär aus. Aber gerade auf deinem Niveau werden viele Legs nicht beim Scoring verloren, sondern in der Phase zwischen 60 und 0. Wer dort sauber stellt, spart pro Leg oft eine ganze Aufnahme.</p>",
      "vertiefung": [
        {
          "titel": "Die Halbierungslogik: warum 32 so beliebt ist",
          "html": "<p>Schau dir an, was passiert, wenn du auf ein Doppel wirfst und innen im Single landest. Bei <b>32 Rest (D16)</b>: Single 16 lässt 16 (D8). Single 8 lässt 8 (D4). Single 4 lässt 4 (D2). Single 2 lässt 2 (D1). Du kannst also viermal hintereinander knapp innen am Doppel vorbeiwerfen und hast trotzdem jedes Mal wieder ein Doppel vor dir: fünf Versuche, ohne je einen Setup-Pfeil zu brauchen.</p>\n<p>Bei <b>40 Rest (D20)</b> ist die Kette kürzer: Single 20 lässt 20 (D10), Single 10 lässt 10 (D5), Single 5 lässt 5, und das ist ungerade. Nach zwei Halbierungen ist Schluss. Bei <b>36 Rest (D18)</b> endet es noch früher: Single 18 lässt 18 (D9), Single 9 lässt 9, ungerade.</p>\n<p>Diese Überlegung ist nicht neu. Ein populärwissenschaftlicher Artikel über Darts-Mathematik verweist auf eine Arbeit von David Kohler aus dem Jahr 1982, die Reste wie 2, 4, 8, 16 und 32 als besonders günstig beschreibt. Genau das sind die Zahlen der Halbierungskette.</p>\n<p>Die Halbierung hilft aber nur bei Fehlwürfen nach innen. Landet dein Pfeil außen neben dem Doppel, außerhalb des Boards, bekommst du 0 Punkte und dein Rest bleibt unverändert. Landet er seitlich im Nachbarsegment, verändert sich der Rest. Wie gnädig ein Doppel bei seitlichen Fehlern ist, hängt von seinen Nachbarn ab. Das ist das Thema der nächsten Vertiefung.</p>"
        },
        {
          "titel": "Die zwei Schulen: D20 oder D16?",
          "html": "<p>Unter Spielern gibt es eine alte Diskussion, welches Lieblingsdoppel das bessere ist. Beide Lager haben gute Argumente, und das Recherche-Dossier des Kurses kommt zu einem klaren Ergebnis: Es gibt kein objektiv richtiges Lieblingsdoppel.</p>\n<p><b>Für die D20 spricht:</b> Sie liegt ganz oben, genau dort, wo du beim Scoring sowieso hinschaust. Ein Fehlwurf nach außen kostet nichts, denn der Pfeil landet außerhalb des Boards und der Rest bleibt. Ein Fehlwurf nach innen lässt 20, also D10. <b>Dagegen spricht:</b> Seitliche Fehlwürfe gehen in die 1 (Rest 39) oder in die 5 (Rest 35). Beide Reste sind ungerade, du brauchst also wieder einen Setup-Pfeil.</p>\n<p><b>Für die D16 spricht:</b> Die längste Halbierungskette von allen. Und ein seitlicher Fehlwurf in die 8 lässt 24 Rest, also D12, wieder ein gerades Doppel. <b>Dagegen spricht:</b> Der andere Nachbar ist die 7, das lässt 25 Rest, ungerade. Außerdem liegt die D16 links unten, für viele Rechtshänder etwas quer vor dem Körper.</p>\n<p>Wie individuell das ist, zeigen Profi-Statistiken: Selbst innerhalb der Weltspitze lag die Trefferquote auf der D20 in einer Auswertung je nach Spieler zwischen etwa 27 und 47 Prozent. Der Kurs empfiehlt deshalb: D20 und D16 als Hauptdoppel trainieren, D8, D10 und D4 als Ausweichdoppel, und dein persönliches Stärke-Doppel über die Daten deiner Drills herausfinden.</p>"
        },
        {
          "titel": "Deine Setup-Tabelle für 41 bis 60",
          "html": "<p>Für Reste zwischen 41 und 60 gibt es eine einfache Rechnung: Rest minus 40 oder Rest minus 32. Kommt dabei eine Zahl von 1 bis 20 heraus, ist das dein Setup-Single. Die wichtigsten Fälle zum Einprägen:</p>\n<ul>\n<li><b>41 bis 52:</b> Rest minus 32 ergibt 9 bis 20. Beispiele: 41: S9 (oder S1 für 40), 45: S13, 47: S15 (oder S7 für 40), 48: S16, 50: S18, 52: S20 (oder S12 für 40).</li>\n<li><b>53 bis 60:</b> Rest minus 40 ergibt 13 bis 20. Beispiele: 53: S13, 55: S15, 56: S16, 57: S17, 60: S20.</li>\n</ul>\n<p>Warum zielst du dabei auf das große Single-Feld und nicht auf das Triple? Weil das Single-Feld viel größer ist und ein Triple-Treffer hier oft einen schlechten Rest oder sogar einen Bust bringt. Ein Beispiel, das du in ein paar Tagen genauer kennenlernst: Bei 60 Rest lässt T20 genau 0 ohne Doppel, das ist ein Bust.</p>\n<p>Unter 40 gilt die Regel aus der Lektion: Gerade Reste direkt aufs Doppel, ungerade erst mit einem Single auf einen geraden Rest. Eine bewährte Liste aus dem Dossier für die 32er-Schule: 39: S7, 37: S5, 35: S3, 33: S1, 31: S15 (lässt 16), 29: S13, 27: S11, 25: S9. Wer die 40er-Schule bevorzugt, spielt 39 über S19 auf D10. Beides ist richtig, wichtig ist nur, dass du dich festlegst.</p>"
        },
        {
          "titel": "Wissenschaft: Warum Entscheidungen vorher fallen sollten",
          "html": "<p>Im Match hast du am Board nur wenige Sekunden pro Aufnahme. Wenn du in dieser Zeit noch rechnen und abwägen musst, konkurriert das Rechnen mit dem Werfen um deine Aufmerksamkeit. Viele Trainer empfehlen deshalb, Checkout-Wege vor dem Match festzulegen, damit am Board keine Entscheidungen mehr nötig sind. Das ist Trainerwissen, aber gut begründbar.</p>\n<p>Eine passende Grundlage liefert die Forschung zu festen Abläufen vor einer Bewegung. Eine Meta-Analyse über 15 Sportarten mit rund 800 Athletinnen und Athleten fand, dass Routinen vor der Ausführung die Leistung verbessern, im Training wie im Wettkampf und mit oder ohne Druck. Besonders gut passen solche Routinen zu Aufgaben mit einigen Sekunden Vorbereitungszeit. Darts gehört genau in diese Kategorie.</p>\n<p>Ein vorher festgelegter Weg ist so etwas wie eine Routine für den Kopf. Du siehst den Rest, und die Antwort ist schon da. Dein Arbeitsgedächtnis bleibt frei für Blick, Atmung und Wurf.</p>\n<p>Noch ein Punkt aus der Zielsetzungsforschung: Bei neuen, komplexen Aufgaben wirken Lernziele oft besser als harte Leistungsziele. Deshalb ist das wichtigste Ziel heute nicht eine bestimmte Trefferzahl, sondern dass du bei jedem Pfeil vorher weißt, welcher Rest bleiben soll. Die Zahlen kommen mit der Zeit.</p>"
        },
        {
          "titel": "Kopfrechnen am Board: so wird es schnell",
          "html": "<p>Viele Spieler auf Kneipenniveau verlieren im Finish Zeit und Sicherheit, weil sie unter Druck schlecht rechnen. Das ist kein Talentproblem, sondern reine Übungssache. Drei Techniken helfen.</p>\n<p><b>Rechne in Zehnern und Einern getrennt.</b> 87 minus 19: erst minus 20 ergibt 67, dann plus 1 ergibt 68. Mit Zehnerschritten bist du schneller und machst weniger Fehler als mit dem schriftlichen Rechnen im Kopf.</p>\n<p><b>Rechne beim Pfeileholen.</b> Der Weg zum Board und zurück dauert einige Sekunden. Nutze sie, um den neuen Rest zu berechnen und den nächsten Weg festzulegen. Wenn du wieder an der Abwurflinie stehst, sollte die Entscheidung stehen.</p>\n<p><b>Lerne Paare statt Rechnungen.</b> Nach einigen Tagen weißt du einfach, dass 47 „S15 D16“ ist, ohne zu rechnen. Genau wie beim kleinen Einmaleins wird Wissen schneller abgerufen als ausgerechnet. Die Hausaufgabe heute hilft dir dabei.</p>\n<p>Ein letzter Hinweis zur Notation in diesem Kurs: Wir schreiben S für Single, D für Doppel, T für Triple und Bull für das Bullseye. „47: S15 D16“ bedeutet also: Bei 47 Rest wirfst du die Single 15 und danach die Doppel 16.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Du wirfst bei ungeradem Rest direkt auf ein Doppel",
          "ursache": "Gewohnheit oder Zeitdruck: Das Doppel ist im Kopf schon gesetzt, bevor du gerechnet hast.",
          "korrektur": "Vor jedem Pfeil laut oder leise die Frage stellen: gerade oder ungerade? Ungerade heißt immer erst ein Single."
        },
        {
          "bild": "Der Setup-Pfeil landet im Triple und der Rest wird unbrauchbar",
          "ursache": "Zielpunkt zu nah am Triple-Ring, oft aus Scoring-Gewohnheit.",
          "korrektur": "Für Setups bewusst das große äußere Single-Feld anvisieren, zwischen Triple- und Doppelring."
        },
        {
          "bild": "Nach einem Single-Treffer auf dem Doppel wirfst du auf dasselbe Doppel weiter",
          "ursache": "Du rechnest nach dem Pfeil nicht neu.",
          "korrektur": "Nach jedem Pfeil kurz neu rechnen: Single 16 bei 32 Rest bedeutet jetzt D8."
        },
        {
          "bild": "Du stellst dich auf ein Doppel, das du selten triffst",
          "ursache": "Spontane Rechnung ohne festen Plan.",
          "korrektur": "Lieblingsdoppel festlegen und die Setup-Tabelle so lernen, dass sie immer dort endet."
        },
        {
          "bild": "Du bleibst auf 1 Rest stehen oder überwirfst dich",
          "ursache": "Bei kleinen Resten wird zu großzügig gezielt.",
          "korrektur": "Bei Resten unter 10 immer erst nachrechnen, welche Nachbarfelder einen Bust erzeugen würden."
        }
      ],
      "merke": [
        "Am Ende eines Legs zählt der Rest, nicht die Punkte.",
        "Bevorzugte Reste: 40 (D20) und 32 (D16). Ungerade unter 40: erst ein Single.",
        "Vor jedem Pfeil: Was bleibt bei Treffer, und was bei Single daneben?"
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. Je 2 Aufnahmen auf D16 und D20, danach je 3 Pfeile auf die großen Single-Felder 7, 15 und 9 (typische Setup-Zahlen).",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t47-d1",
        "titel": "Setup mit einem Pfeil",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Nimm nacheinander die Reste 41, 43, 45, 47, 48, 52, 55, 56, 57 und 60. Für jeden Rest hast du <b>einen</b> Pfeil, mit dem du dir 40 oder 32 stellen sollst (zum Beispiel 47: S15 lässt 32, 48: S16 lässt 32, 57: S17 lässt 40). Sag vor jedem Pfeil laut das Ziel und den Rest, den es lässt.</p>\n<p>Spiele alle zehn Reste viermal durch (40 Pfeile). Ein Treffer zählt, wenn danach genau 40 oder 32 übrig ist.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 40,
          "label": "Gelungene Setups auf 40 oder 32 (von 40 Pfeilen)"
        },
        "ziel": {
          "leicht": 22,
          "normal": 26,
          "schwer": 30
        },
        "tipp": "Landen viele Setup-Pfeile im Triple, zielst du aus Gewohnheit zu tief. Für Setups gehört der Blick auf das große äußere Single-Feld.",
        "varianten": {
          "leichter": "Nur zwei Durchgänge (20 Pfeile), Ziel halbieren.",
          "schwerer": "Die Reihenfolge der Reste zufällig wählen (Zettel aus einem Becher ziehen)."
        }
      },
      {
        "id": "t47-d2",
        "titel": "Rest-Rechnen am Board: 61 bis 99",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wähle 15 beliebige Reste zwischen 61 und 99 (Würfel, App oder Zettel). Für jeden Rest hast du eine Aufnahme (3 Darts). Ziel: entweder auschecken oder am Ende der Aufnahme einen <b>geraden Rest von 2 bis 40</b> stehen haben.</p>\n<p>Plane vor dem ersten Pfeil, welcher Weg zum Ziel führt, und rechne nach jedem Pfeil neu. Notiere die Reste, bei denen du unsicher warst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckt oder gerader Rest bis 40 (von 15 Aufnahmen)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 10
        },
        "tipp": "Wenn der letzte Pfeil einer Aufnahme nicht mehr checken kann, geh auf ein großes Single, das einen geraden Rest lässt, statt auf ein riskantes Triple.",
        "varianten": {
          "leichter": "Reste zwischen 61 und 80.",
          "schwerer": "Erfolg zählt nur bei Check oder genau 40 oder 32 als Rest."
        }
      },
      {
        "id": "t47-d3",
        "titel": "Halbierungs-Duell: 40 gegen 32",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele 10 Versuche mit 40 Rest und 10 Versuche mit 32 Rest, jeweils eine Aufnahme (3 Darts). Landest du innen im Single, rechnest du weiter: 40 mit S20 lässt 20 (D10), 32 mit S16 lässt 16 (D8) und so weiter. Ist der Rest ungerade, brauchst du erst ein Single.</p>\n<p>Zähle alle Checks. Notiere die Ergebnisse für 40 und 32 getrennt. Welche Schule liegt dir besser?</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Gecheckte Versuche (von 20)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 8
        },
        "tipp": "Bust bei kleinen Resten? Prüfe vor jedem Pfeil, welche Felder rund um dein Ziel dich auf 1 oder unter 0 bringen würden.",
        "varianten": {
          "leichter": "Zwei Aufnahmen (6 Darts) pro Versuch.",
          "schwerer": "Zusätzlich 10 Versuche mit 36 Rest (D18), Ziel um die Hälfte erhöhen."
        }
      },
      {
        "id": "t47-d4",
        "titel": "Single, dann Doppel: ungerade Reste",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele die ungeraden Reste 39, 37, 35, 33, 31, 29, 27 und 25 jeweils zweimal, also 16 Aufnahmen. Die Wege: 39: S7 D16, 37: S5 D16, 35: S3 D16, 33: S1 D16, 31: S15 D8, 29: S13 D8, 27: S11 D8, 25: S9 D8.</p>\n<p>Pro Rest eine Aufnahme (3 Darts). Zähle die Checks. Verfehlst du das Single, rechnest du neu und spielst mit den restlichen Pfeilen weiter.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 16,
          "label": "Gecheckte ungerade Reste (von 16 Aufnahmen)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Kleine Zahlen wie 1, 3 und 5 liegen neben großen. Wirf das Setup-Single mit derselben Sorgfalt wie das Doppel, denn ein Pfeil in der 17 statt der 3 kostet dich das Leg.",
        "varianten": {
          "leichter": "Nur die vier Reste 39, 37, 35 und 33, dafür jeden viermal (alle enden auf D16).",
          "schwerer": "Ein Versuch gilt nur, wenn der Check mit höchstens zwei Pfeilen gelingt."
        }
      },
      {
        "id": "t47-d5",
        "titel": "Ungerade Doppel und ihr Split",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Ein Gedanke aus einem Trainingsartikel des Ex-Profis Paul Nicholson: Übe die ungeliebten Doppel bewusst, und übe auch, was passiert, wenn du innen ins Single triffst. Spiele je 5 Versuche mit 18 Rest (D9), 14 Rest (D7) und 34 Rest (D17), jeweils eine Aufnahme.</p>\n<p>Triffst du innen das Single, entsteht ein ungerader Rest: 18 mit S9 lässt 9 (S1, dann D4), 14 mit S7 lässt 7 (S3, dann D2), 34 mit S17 lässt 17 (S1, dann D8). Spiele diesen Rest mit den übrigen Pfeilen weiter. Zähle die Checks.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Versuche (von 15)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Die D7 und die D9 liegen im unteren Teil des Boards. Viele Spieler werfen dort zu tief. Fixiere bewusst die Mitte des Doppelfelds.",
        "varianten": {
          "leichter": "Zwei Aufnahmen (6 Darts) pro Versuch.",
          "schwerer": "Dazu je 5 Versuche mit 38 Rest (D19) und 6 Rest (D3)."
        }
      },
      {
        "id": "t47-d6",
        "titel": "Checkout-Leiter ab 21",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Ein Trainingsspiel von einer englischsprachigen Trainingsplattform: Du startest bei 21 Rest und hast eine Aufnahme (3 Darts) zum Auschecken. Gelingt es, geht es mit 10 mehr weiter (31, 41, 51 …). Gelingt es nicht, geht es um 1 herunter, aber nie unter 21.</p>\n<p>Spiele 10 Minuten und trag die höchste Zahl ein, die du erreicht hast. Die vielen ungeraden Reste zwingen dich ständig zum Stellen.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 170,
          "label": "Höchster erreichter Rest auf der Leiter"
        },
        "ziel": {
          "leicht": 31,
          "normal": 41,
          "schwer": 51
        },
        "tipp": "Bei 21 ist der Standardweg S5 D8. Bei ungeraden Resten über 40, etwa 41, gehst du über S9 auf D16.",
        "varianten": {
          "leichter": "Bei Misserfolg bleibt die Zahl gleich, statt herunterzugehen.",
          "schwerer": "Bei Misserfolg geht es zurück auf 21."
        }
      },
      {
        "id": "t47-d7",
        "titel": "Zufalls-Checkout 2 bis 40",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Lass dir 15 zufällige Reste zwischen 2 und 40 geben, zum Beispiel per App oder mit zwei Würfeln und einer Liste. Pro Rest eine Aufnahme (3 Darts). Bei geraden Resten geht es direkt aufs Doppel, bei ungeraden erst aufs Setup-Single.</p>\n<p>Zähle die Checks. Notiere die Reste, bei denen du überlegen musstest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Reste (von 15 Aufnahmen)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 8
        },
        "tipp": "Kleine Reste wie 2, 4 oder 6 liegen auf ungewohnten Doppeln. Wer dort nie übt, verliert Legs, die eigentlich schon gewonnen waren.",
        "varianten": {
          "leichter": "Nur gerade Reste.",
          "schwerer": "Jeder Rest muss mit dem ersten Pfeil aufs Doppel (ungerade Reste: erster Pfeil Setup, zweiter muss sitzen), sonst zählt der Versuch nicht."
        }
      }
    ],
    "challenge": {
      "id": "t47-c",
      "titel": "Stellen unter Druck",
      "minuten": 8,
      "wie": "<p>10 Versuche. Bei jedem Versuch ziehst du einen zufälligen Rest zwischen 41 und 60. Mit dem <b>ersten Pfeil</b> stellst du dich auf 40 oder 32. Gelingt das, gibt es <b>1 Punkt</b>, und der zweite Pfeil geht auf das passende Doppel. Trifft er, gibt es <b>2 weitere Punkte</b>.</p>\n<p>Pro Versuch also höchstens 3 Punkte, insgesamt höchstens 30. Misslingt das Setup, ist der Versuch vorbei.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 30,
        "label": "Punkte aus 10 Versuchen (max. 30)"
      },
      "medaillen": {
        "bronze": 6,
        "silber": 9,
        "gold": 12
      }
    },
    "reflexion": "Bei welchen Resten musstest du heute noch rechnen, und welche wusstest du schon auswendig?",
    "hausaufgabe": "Schreib die Reste 41 bis 60 untereinander und daneben dein Setup-Single. Lies die Liste zweimal laut vor dem Schlafengehen."
  },
  {
    "tag": 48,
    "stufe": 3,
    "titel": "Doppel-Tag: Miss deine Doppelquote",
    "fokus": "doppel",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du gelernt, dich mit einem Pfeil auf dein Lieblingsdoppel zu stellen. Das nützt nur etwas, wenn du das Doppel danach auch triffst. Heute gehört der ganze Tag den Doppeln, und du lernst eine Kennzahl, die dich durch den Rest des Kurses begleitet: die <b>Doppelquote</b>.</p>\n<p>Die Doppelquote ist einfach: Treffer geteilt durch Pfeile, die du auf ein Doppel geworfen hast. Zehn Pfeile, zwei Treffer, das sind 20 Prozent. Im Kurs zählt immer genau so, pro Pfeil, nicht pro Aufnahme und nicht pro Chance. Manche Apps rechnen anders. Wenn du eine nutzt, lohnt sich ein Blick in die Erklärung ihrer Statistik.</p>\n<p>Wie gut ist gut? Eine wissenschaftliche Auswertung von PDC-Daten kam für die Top 16 der Saison 2019 auf eine Doppelquote von im Mittel rund 40 Prozent. Selbst die Besten verfehlen also mehr als jeden zweiten Pfeil aufs Doppel. Für Spieler mit einem Average um 46 bis 55 ordnet die Modellrechnung im Recherche-Dossier eine Quote von grob 12 bis 17 Prozent zu. Wenn du heute etwa jeden siebten Pfeil triffst, liegst du genau im Plan.</p>\n<p>Warum ein ganzer Tag? Weil die Doppelphase auf deinem Niveau viele Pfeile frisst. Die Simulation im Dossier zeigt, dass der Abstand zwischen Scoring- und Match-Average bei schwächeren Spielern groß ist, vor allem wegen der Pfeile am Doppel. Der Profi Stephen Bunting hat es sinngemäß so zugespitzt: Wer seine Doppel nicht trifft, dem nützt das beste Scoring nichts.</p>\n<p>Heute sammelst du Daten. Du misst deine Quote auf D20 und D16, also den beiden Schulen aus der Setup-Lektion, spielst die leichten und die schweren Doppel durch und findest heraus, wo deine Fehlwürfe landen: innen im Single, außen neben dem Ring oder seitlich im Nachbarsegment. Jede Richtung hat eine andere Folge. Außen kostet nur den Pfeil, innen halbiert den Rest, seitlich macht ihn oft ungerade.</p>\n<p>Am Ende des Tages solltest du eine begründete Antwort haben: Welches Doppel ist dein <b>Stärke-Doppel</b>? Wenn du beim Stellen die Wahl hast, gehst du künftig bevorzugt darauf. Und es gilt dieselbe Regel wie beim Scoring: Notiere ehrlich. Ein Pfeil auf dem Draht zählt dort, wo seine Spitze steckt.</p>",
      "vertiefung": [
        {
          "titel": "Die Doppelquote richtig zählen",
          "html": "<p>Im Darts kursieren zwei Größen mit ähnlichem Namen, und das sorgt oft für Verwirrung. Die eine ist die <b>Doppelquote pro Pfeil</b>: Treffer geteilt durch alle Pfeile, die auf ein finishendes Doppel geworfen wurden. Die andere ist eine <b>Checkout-Quote pro Chance</b>: Wie oft beendet jemand das Leg, wenn er auf einem Finish steht? Manche Apps zählen so, andere pro Pfeil.</p>\n<p>Das Recherche-Dossier des Kurses empfiehlt die erste Variante, und der Kurs bleibt dabei. Sie ist eindeutig, am Board leicht zu zählen und mit den Profi-Werten vergleichbar. Eine große Studie zu Profi-Checkouts nennt zum Beispiel rund 42 Prozent erfolgreiche Checkout-Versuche, eine andere Auswertung etwa 40 Prozent Doppelquote. Die beiden Zahlen sind nicht zwingend dieselbe Größe, weil sie unterschiedlich zählen.</p>\n<p>Für dich heißt das praktisch: Zähle bei jedem Doppel-Drill die Pfeile, die wirklich auf ein Doppel gingen, und die Treffer. Setup-Pfeile auf ein Single gehören nicht dazu. Wer bei 40 Rest den ersten Pfeil in die Single 20 wirft und dann die D10 trifft, hat zwei Pfeile aufs Doppel geworfen und einen Treffer erzielt.</p>\n<p>Mit dieser Zählweise kannst du deine Quote über Wochen vergleichen. Schon kleine Unterschiede werden sichtbar: Von 12 auf 15 Prozent klingt wenig, bedeutet aber, dass du im Schnitt fast zwei Pfeile weniger pro Check brauchst.</p>"
        },
        {
          "titel": "Innen, außen, seitlich: wohin dein Fehlwurf fällt",
          "html": "<p>Ein verfehltes Doppel ist nicht gleich ein verfehltes Doppel. Wohin der Pfeil fällt, entscheidet über deinen nächsten Rest. Das Dossier beschreibt die Folgen für die beiden wichtigsten Doppel genau.</p>\n<p><b>D20 (40 Rest):</b> Fliegt der Pfeil außen vorbei, zählt er nichts, aber dein Rest bleibt 40. Landet er innen in der Single 20, bleiben 20, also die D10. Seitlich wird es unangenehm: Die 1 lässt 39, die 5 lässt 35, beides ungerade, und du brauchst erst ein Setup-Single.</p>\n<p><b>D16 (32 Rest):</b> Innen in der Single 16 bleiben 16, also die D8, und danach geht die Halbierung weiter. Seitlich sind die Nachbarn die 8 und die 7. Die 8 lässt 24, die D12, also wieder ein Doppel. Die 7 lässt 25, ungerade: Dann spielst du S9 und D8.</p>\n<p>Daraus folgt eine einfache Zielregel: Ziel auf die <b>Mitte des Doppelrings</b>, nicht an den Innendraht. Ein Fehlwurf nach außen kostet dich nur diesen einen Pfeil. Ein Fehlwurf nach innen ist kein Drama, aber er verändert deinen Weg.</p>\n<p>Profi-Statistiken zeigen übrigens große Unterschiede zwischen einzelnen Spielern: Auf der D20 lagen die Quoten in der erwähnten Auswertung je nach Spieler etwa zwischen 27 und 47 Prozent. Es gibt also kein objektiv bestes Doppel. Es gibt nur dein bestes Doppel, und das findest du heute mit dem Protokoll heraus.</p>"
        },
        {
          "titel": "Leichte und schwere Doppel",
          "html": "<p>Eine Trainingsplattform teilt die Doppel in zwei Gruppen ein. Als leicht gelten D2, D4, D5, D8, D10, D12, D16, D18 und D20, als schwer D1, D3, D6, D7, D9, D11, D13, D14, D15, D17, D19 und das Bull. Die Einteilung ist eine Praxis-Faustregel. Die leichten Doppel liegen überwiegend dort, wo man viel trainiert, oder sie tauchen häufig in Standardwegen auf.</p>\n<p>Wie schwer die anderen tatsächlich sind, zeigt eine Statistik-Analyse zur D1: Seit 2017 checkten PDC-Spieler auf der D1 nur in rund 36 Prozent der Fälle (1.463 von 4.094). Laut derselben Quelle sind das Bull, die D3, die D5 und die D19 sogar noch schlechter. Ungerade und seltene Doppel trainiert kaum jemand gern, und genau deshalb treffen sie viele schlechter.</p>\n<p>Für dich ergeben sich daraus zwei Strategien, die sich ergänzen. Erstens: Stell dich nach Möglichkeit auf die Doppel, die du oft übst. Dafür hast du gestern die Setup-Wege gelernt. Zweitens: Lass die schweren Doppel trotzdem nicht ganz weg. Im Leg landest du nach einem Fehlwurf unweigerlich einmal auf 14 oder 6 Rest, und dann musst du D7 oder D3 treffen.</p>\n<p>Heute spielst du beide Gruppen durch. Notiere die drei Doppel, die dich die meisten Pfeile kosten. Sie gehören in dein Aufwärmen der nächsten Wochen.</p>"
        },
        {
          "titel": "Warum Doppel kleiner wirken, als sie sind",
          "html": "<p>Viele Spieler haben das Gefühl, Doppel seien winzig. Ein Blick auf die Maße der Standardscheibe zeigt etwas anderes. Triple- und Doppelring sind gleich hoch, jeweils etwa acht Millimeter. Weil das Doppel aber viel weiter außen liegt, ist jedes Doppelfeld deutlich breiter als das Triple derselben Zahl: auf seiner Mitte gut fünf Zentimeter statt gut drei. Rechnet man die Flächen aus, ist ein Doppelfeld etwa 60 Prozent größer als ein Triplefeld.</p>\n<p>Auch die Modellrechnung im Dossier spiegelt das: Bei gleicher Streuung liegt die Trefferquote auf einem Doppel etwas über der auf der T20. Dass sich Doppel trotzdem schwerer anfühlen, hat andere Gründe. Außen wartet der Board-Rand, und am Doppel hängt das Leg. Viele werfen deshalb vorsichtiger.</p>\n<p>Genau dieser vorsichtige Wurf ist das eigentliche Problem. Am Gruppierungs-Tag hast du gelesen, dass Pfeile langsamer werden, wenn Genauigkeit betont wird. Wer aufs Doppel schiebt statt wirft, verändert seine Bewegung im wichtigsten Moment. Die Pfeile landen dann oft zu tief im äußeren Single.</p>\n<p>Deshalb gilt am Doppel dieselbe Routine wie überall: gleiches Tempo, kleiner Zielpunkt in der Mitte des Rings, durchschwingen. Das Doppel ist nicht kleiner als das Triple. Es fühlt sich nur so an.</p>"
        },
        {
          "titel": "Wie viel Doppeltraining ist genug?",
          "html": "<p>Über die richtige Aufteilung des Trainings gibt es viele Meinungen. Ein paar Hinweise aus den Quellen des Kurses zeigen aber eine klare Richtung. Stephen Bunting betont, dass Scoring ohne Doppel nichts wert ist. Über Simon Whitlock wird berichtet, er habe rund 75 bis 80 Prozent seiner Trainingszeit auf Doppel verwendet. Das ist eine Einzelangabe aus zweiter Hand und keine Empfehlung für jeden, aber sie zeigt, welchen Stellenwert Doppel auf hohem Niveau haben.</p>\n<p>Die Modellrechnung im Recherche-Dossier liefert einen sachlicheren Grund: Einsteiger verbringen oft 15 bis 25 Pfeile pro Leg nur am Doppel, und auch auf deinem Niveau frisst die Doppelphase einen großen Teil der Pfeile. Laut derselben Rechnung lohnt sich Doppeltraining deshalb gerade für schwächere Spieler überproportional.</p>\n<p>Das Dossier schlägt deshalb für Stufe 3 eine grobe Verteilung vor: etwa 30 Prozent Scoring, 30 Prozent Doppel, 25 Prozent Checkout und Stellen und 15 Prozent Technik und Mentales. Die Finish-Tage dieser Stufe enthalten viele Doppel-Drills, auch wenn sie anders heißen. Wer eine Finish-Leiter spielt, wirft am Ende jedes Wegs auf ein Doppel.</p>\n<p>Eine einfache Regel für die nächsten Wochen: Wirf an jedem Trainingstag mindestens 30 Pfeile auf dein Stärke-Doppel und seine Nachbarn, zum Beispiel im Aufwärmen. Das dauert fünf Minuten und hält das Gefühl für dein wichtigstes Feld frisch.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Fast alle Fehlwürfe aufs Doppel landen innen im Single",
          "ursache": "Zielpunkt am Innendraht oder ein gebremster Wurf aus Angst, außen vorbeizuwerfen.",
          "korrektur": "Auf die Mitte des Doppelrings zielen. Ein Pfeil außen kostet nur diesen Pfeil, innen ändert er deinen Rest."
        },
        {
          "bild": "Seitliche Fehlwürfe auf der D16 lassen dir ungerade Reste",
          "ursache": "Ein Pfeil in der 7 lässt aus 32 genau 25 Rest; das passiert bei seitlicher Streuung regelmäßig.",
          "korrektur": "Den Rest nach Standardweg weiterspielen: 25 = S9, dann D8. Nach einem Pfeil in der 8 bleiben 24, also D12."
        },
        {
          "bild": "Nach zwei Fehlpfeilen wechselst du auf ein anderes Doppel",
          "ursache": "Ungeduld; der Wechsel fühlt sich nach einer Lösung an.",
          "korrektur": "Das Doppel wechselt nur, wenn der Rest es verlangt. Sonst bleibt der Zielpunkt, und du gibst dem Wurf Zeit."
        },
        {
          "bild": "Auf schwere Doppel wie D1 oder D3 wirfst du zögerlich und lange",
          "ursache": "Ungewohnte Ziele; das Zögern verändert das Loslassen.",
          "korrektur": "Gleiche Routine und gleiches Tempo wie auf der D16. Ungeliebte Doppel bewusst ins Aufwärmen einbauen."
        }
      ],
      "merke": [
        "Doppelquote = Treffer geteilt durch Pfeile aufs Doppel.",
        "Außen kostet einen Pfeil, innen halbiert den Rest, seitlich macht ihn oft ungerade.",
        "Dein Stärke-Doppel wählst du nach Daten, nicht nach Gefühl."
      ]
    },
    "aufwaermen": {
      "text": "Schultern und Handgelenke lockern. 2 Aufnahmen locker auf die T20, dann je 3 Pfeile auf D20, D16, D10 und D8.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t48-d1",
        "titel": "Doppelquote messen: D20 gegen D16",
        "minuten": 14,
        "prio": 1,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf die D20 und 10 Aufnahmen (30 Darts) auf die D16, abwechselnd in Blöcken von je 5 Aufnahmen. Gezählt werden alle Doppel-Treffer.</p>\n<p>Notiere jeden Fehlwurf in einer von drei Spalten: innen (im Single), außen (neben dem Doppelring) oder seitlich (Nachbarzahl). Rechne danach für beide Doppel deine Quote aus: Treffer geteilt durch 30.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Doppel-Treffer auf D20 und D16 (von 60 Darts)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 7,
          "schwer": 9
        },
        "tipp": "Liegen die meisten Fehlwürfe innen, verschiebe deinen Zielpunkt ein kleines Stück nach außen, in die Mitte des Rings.",
        "varianten": {
          "leichter": "Je 20 Darts pro Doppel und das Ziel um ein Drittel senken.",
          "schwerer": "Zusätzlich 30 Darts auf die D8; die beste der drei Quoten ist dein Stärke-Doppel."
        }
      },
      {
        "id": "t48-d2",
        "titel": "420: der Doppel-Countdown",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Du startest bei 420, das ist die Summe aller Doppel von D1 bis D20. Wirf je 3 Darts auf jedes Doppel von D1 bis D20 (60 Darts). Jeder Treffer wird mit seinem Wert abgezogen: D7 zählt 14, D20 zählt 40.</p>\n<p>Das Spiel stammt von einer Trainingsplattform; eigentlich ist das Ziel, auf 0 oder darunter zu kommen. Für dich zählt heute: Wie viele Punkte hast du insgesamt abgezogen?</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 420,
          "label": "Abgezogene Punkte (420 minus dein Rest)"
        },
        "ziel": {
          "leicht": 120,
          "normal": 140,
          "schwer": 170
        },
        "tipp": "Die großen Doppel am Ende bringen die meisten Punkte. Werde dort nicht hektisch, nur weil es „um viel geht“.",
        "varianten": {
          "leichter": "Nur die Doppel D10 bis D20 spielen (Ziel: abgezogene Punkte auf zwei Drittel senken).",
          "schwerer": "Bei einer Aufnahme ganz ohne Treffer wird der Wert des Doppels wieder dazugezählt."
        }
      },
      {
        "id": "t48-d3",
        "titel": "Easy-Doppel-Runde",
        "minuten": 15,
        "prio": 2,
        "wie": "<p>Die leichten Doppel nach der Einteilung einer Trainingsplattform: D2, D4, D5, D8, D10, D12, D16, D18 und D20. Spiele sie in dieser Reihenfolge. Du bleibst auf einem Doppel, bis du es getroffen hast, dann geht es zum nächsten.</p>\n<p>Zähle die benötigten Darts. Notiere dabei, an welchem Doppel du am längsten hängen geblieben bist.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts für alle neun leichten Doppel"
        },
        "ziel": {
          "leicht": 85,
          "normal": 75,
          "schwer": 63
        },
        "tipp": "Hängst du an einem Doppel fest, wirf nach jeder dritten Aufnahme ohne Treffer bewusst eine Aufnahme mit besonders ruhiger Routine, statt schneller zu werden.",
        "varianten": {
          "leichter": "Nur D8, D10, D16 und D20 (Ziel etwa halbieren).",
          "schwerer": "Jedes Doppel muss zweimal getroffen werden."
        }
      },
      {
        "id": "t48-d4",
        "titel": "Hard-Doppel-Runde mit Limit",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Die schweren Doppel derselben Einteilung: D1, D3, D6, D7, D9, D11, D13, D14, D15, D17, D19 und zum Schluss das Bull (nur das Bullseye zählt). Gleiche Regel wie bei den leichten: weiter erst nach einem Treffer.</p>\n<p>Weil das lange dauern kann, hast du 60 Darts. Trag ein, wie viele der 12 Stationen du geschafft hast.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 12,
          "label": "Geschaffte schwere Doppel mit 60 Darts (0–12)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 7,
          "schwer": 9
        },
        "tipp": "Auf den unteren Doppeln (D3, D17, D19) liegt der Ring unten am Rand. Ziel dort bewusst auf die Mitte des Rings, die Pfeile fallen gern nach innen.",
        "varianten": {
          "leichter": "80 Darts statt 60.",
          "schwerer": "Nur 45 Darts."
        }
      },
      {
        "id": "t48-d5",
        "titel": "Zeit-Doppel: zehn Minuten auf dein Stärke-Doppel",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Wähle das Doppel mit der besseren Quote aus dem ersten Drill. Stell einen Timer auf 10 Minuten und wirf in deinem normalen Tempo nur auf dieses Doppel. Zähle die Treffer und notiere auch die Zahl der Darts, dann kennst du deine Quote.</p>\n<p>Ein Ratgeber nennt als Richtwert für gutes Niveau, ein Doppel im Schnitt mit zwei Darts zu treffen. Davon bist du noch ein gutes Stück entfernt, und das ist in dieser Stufe völlig normal.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 100,
          "label": "Treffer in 10 Minuten"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 8
        },
        "tipp": "Werde gegen Ende nicht schneller, um noch Treffer mitzunehmen. Die Quote zählt mehr als die Menge.",
        "varianten": {
          "leichter": "7 Minuten und das Ziel um ein Drittel senken.",
          "schwerer": "Nach jedem Treffer wechselst du zwischen D20 und D16."
        }
      },
      {
        "id": "t48-d6",
        "titel": "Ein Dart pro Doppel: der Rundlauf",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Wirf je einen Dart auf D1, D2, D3 und so weiter bis D20 und zum Schluss einen aufs Bull (21 Darts). Danach dasselbe noch einmal, insgesamt 42 Darts. Gezählt werden alle Treffer, beim Bull nur das Bullseye.</p>\n<p>Diese Form entspricht dem Doppel-Teil der JDC Challenge, die du später in der Stufe kennenlernst. Sie ist ein guter Kurztest für den ständigen Zielwechsel.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 42,
          "label": "Doppel-Treffer im Rundlauf (von 42 Darts)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Schau vor jedem Pfeil bewusst auf das neue Doppel und wähle einen Punkt in der Mitte des Rings, bevor du den Arm hebst.",
        "varianten": {
          "leichter": "Nur ein Durchgang (21 Darts), Ziel etwa halbieren.",
          "schwerer": "Der zweite Durchgang läuft rückwärts von D20 bis D1."
        }
      },
      {
        "id": "t48-d7",
        "titel": "Die grünen Doppel",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Auf einem Standard-Board, auf dem die 20 rot ist, sind die Doppel der 1, 4, 5, 6, 9, 11, 15, 16, 17 und 19 grün. Prüfe das an deinem Board, die Farben hängen von der Bauart ab. Wirf je 3 Darts auf jedes grüne Doppel (30 Darts) und zähle die Treffer.</p>\n<p>Ein Händler-Ratgeber schlägt vor, mal alle roten und mal alle grünen Doppel zu spielen. Treffer geteilt durch 30 ist deine Quote über eine bunte Mischung von Feldern.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Treffer auf den grünen Doppeln (von 30 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 5
        },
        "tipp": "Viele grüne Doppel liegen seitlich am Board. Achte dort besonders auf einen ruhigen Rumpf.",
        "varianten": {
          "leichter": "Nur 5 grüne Doppel deiner Wahl, Ziel halbieren.",
          "schwerer": "Direkt danach dieselbe Runde auf die roten Doppel."
        }
      }
    ],
    "challenge": {
      "id": "t48-c",
      "titel": "Kursdoppel-Wechsel: D20, D16, D10",
      "minuten": 8,
      "wie": "<p>Wirf 10 Aufnahmen. In jeder Aufnahme geht Pfeil 1 auf die D20, Pfeil 2 auf die D16 und Pfeil 3 auf die D10. Jeder Doppel-Treffer zählt einen Punkt, höchstens 30.</p>\n<p>Weil jeder Pfeil ein neues Ziel hat, misst die Challenge deine Quote unter Wechselbedingungen, wie sie im Leg nach einem Fehlwurf vorkommen.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 30,
        "label": "Doppel-Treffer (von 30 Darts)"
      },
      "medaillen": {
        "bronze": 2,
        "silber": 3,
        "gold": 5
      }
    },
    "reflexion": "Wo landen deine Doppel-Fehlwürfe meistens: innen, außen oder seitlich? Und welches Doppel ist nach den heutigen Zahlen dein Stärke-Doppel?",
    "hausaufgabe": "Schreib deine Quoten auf D20 und D16 auf einen Zettel und häng ihn neben das Board. In den Finish-Tagen notierst du bei jedem Doppel-Drill die Quote dazu und siehst, ob dein Stärke-Doppel stabil bleibt."
  },
  {
    "tag": 49,
    "stufe": 3,
    "titel": "Bogey-Zahlen und die 170-Grenze",
    "fokus": "checkout",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Vorgestern hast du gelernt, dich mit einzelnen Pfeilen auf dein Lieblingsdoppel zu stellen. Heute schauen wir auf das andere Ende der Finish-Skala: die großen Zahlen. Dabei lernst du eine Gruppe von Resten kennen, die jeder Ligaspieler auswendig weiß: die <b>Bogey-Zahlen</b>.</p>\n<p>Das höchste Finish im Darts ist die <b>170</b>: <b>T20 T20 Bull</b>. Mehr als 170 kann man mit drei Pfeilen nicht auschecken, weil der letzte Pfeil auf ein Doppel muss und das höchste Doppel das Bullseye mit 50 ist. Aber auch unterhalb von 170 lässt sich nicht jede Zahl mit drei Pfeilen checken. Genau sieben Zahlen gehen nicht: <b>159, 162, 163, 165, 166, 168 und 169</b>. Das sind die Bogeys. Wer nach einer Aufnahme auf einer davon steht, kann in der nächsten Aufnahme sicher nicht auschecken.</p>\n<p>Daraus folgt eine einfache, aber wichtige Regel: <b>Bleib nie freiwillig auf einer Bogey-Zahl stehen.</b> Das klingt nach Profi-Feinheit, betrifft dich aber in jedem Leg. Ein Beispiel: Du stehst auf 229 und hast noch einen Pfeil. Triffst du die T20, bleiben 169, ein Bogey. Triffst du dagegen die T19, bleiben 172, und mit S19 bleiben 210. Beides ist unproblematisch. Der Wechsel kostet dich auf diesem einen Pfeil 3 Punkte, rettet dir aber eine mögliche Finish-Chance.</p>\n<p>Die meisten Bogey-Fallen entstehen beim <b>letzten Pfeil einer Aufnahme</b> über 170. Bei den ersten beiden Pfeilen kannst du mit dem nächsten Pfeil noch korrigieren, beim dritten nicht. Gewöhn dir deshalb an: Steht dein Rest vor dem dritten Pfeil zwischen etwa 180 und 230, rechnest du kurz nach, was T20 und S20 lassen würden. Liegt einer davon auf einem Bogey, wechselst du auf die 19 oder die 18.</p>\n<p>Es gibt noch eine zweite, kleinere Grenze: Mit <b>zwei Pfeilen</b> ist das höchste Finish die <b>110</b> (T20 Bull). Und zwischen 41 und 110 gibt es sieben Zahlen, die sich nicht mit zwei Pfeilen checken lassen: <b>99, 102, 103, 105, 106, 108 und 109</b>. Sie brauchen drei Pfeile. Das ist wichtig, wenn du nur noch zwei Pfeile in der Hand hast.</p>\n<p>Sei bei alledem realistisch: Eine 170 in drei Pfeilen wirst du auf deinem Niveau sehr selten checken. Das ist auch nicht das Ziel. Das Ziel ist, dass du dir durch kluges Rechnen keine Chancen verbaust, die du sonst gehabt hättest.</p>",
      "vertiefung": [
        {
          "titel": "Warum es Bogey-Zahlen überhaupt gibt",
          "html": "<p>Ein Pfeil kann nur bestimmte Werte erzielen. Bis 40 geht fast alles, aber darüber gibt es nur wenige Möglichkeiten: 42 (T14), 45 (T15), 48 (T16), 50 (Bullseye), 51 (T17), 54 (T18), 57 (T19) und 60 (T20). Zahlen wie 59, 58, 56 oder 55 kann ein einzelner Pfeil gar nicht treffen.</p>\n<p>Ein Drei-Pfeil-Finish besteht aus zwei beliebigen Pfeilen und einem Doppel. Das größte Doppel ist das Bullseye mit 50, das nächstgrößte die D20 mit 40. Für die 169 bräuchtest du zum Beispiel mit dem Bull als letztem Pfeil noch 119 aus zwei Pfeilen. 119 lässt sich aber nicht aus zwei der möglichen Werte zusammensetzen, denn 60 plus 59 geht nicht, und 57 plus 62 auch nicht. Mit der D20 als letztem Pfeil bräuchtest du 129 aus zwei Pfeilen, was über dem Maximum von 120 liegt. So bleibt die 169 unerreichbar.</p>\n<p>Ähnlich ist es bei den anderen sechs Bogeys. Das Recherche-Dossier des Kurses hat das per Programm überprüft: Es hat alle Kombinationen aus drei Pfeilen durchgezählt. Ergebnis: Von 2 bis 170 sind genau 159, 162, 163, 165, 166, 168 und 169 nicht in drei Pfeilen checkbar.</p>\n<p>Wenn du das Prinzip einmal verstanden hast, musst du die Liste nicht nur auswendig lernen. Du verstehst dann auch, warum die großen Finishes 170, 167, 164 und 161 alle über das Bull laufen: Nur mit 50 als letztem Pfeil kommen zwei Triples auf so hohe Summen.</p>"
        },
        {
          "titel": "Die Zwei-Pfeil-Grenze 110 und ihre Lücken",
          "html": "<p>Mit zwei Pfeilen gilt dieselbe Logik in kleiner. Das höchste Zwei-Pfeil-Finish ist <b>110 = T20 Bull</b>. Darunter folgen 107 (T19 Bull), 104 (T18 Bull) und 101 (T17 Bull). Ab 100 abwärts gehen die meisten Zahlen über ein Triple und ein Doppel, zum Beispiel <b>100: T20 D20</b> oder <b>98: T20 D19</b>.</p>\n<p>Sieben Zahlen zwischen 41 und 110 lassen sich nicht mit zwei Pfeilen checken: 99, 102, 103, 105, 106, 108 und 109. Für sie brauchst du drei Pfeile, typischerweise Triple, Single, Doppel. Bewährte Wege aus dem Dossier:</p>\n<ul>\n<li><b>99: T19 S10 D16</b></li>\n<li><b>102: T20 S10 D16</b> und <b>103: T19 S6 D20</b></li>\n<li><b>105: T20 S13 D16</b> und <b>106: T20 S14 D16</b></li>\n<li><b>108: T20 S16 D16</b> und <b>109: T20 S9 D20</b></li>\n</ul>\n<p>Warum ist das für dich wichtig? Stell dir vor, du hast 159 Rest, ein Bogey. Du weißt, dass du nicht checken kannst, und willst dich für die nächste Aufnahme gut stellen. Wirfst du drei Pfeile auf die T20 und triffst T20, S20, S20, bleiben 59, das geht in zwei Pfeilen. Triffst du dagegen T20, S20, S1, bleiben 78, auch gut. Bleiben aber 99 oder 102, fehlt dir in der nächsten Aufnahme womöglich ein Pfeil.</p>\n<p>Diese Feinheiten musst du nicht am ersten Tag beherrschen. Merk dir aber die sieben Zahlen und dass sie drei Pfeile brauchen.</p>"
        },
        {
          "titel": "So rechnest du über 170: die Ausweich-Tabelle",
          "html": "<p>Die Bogey-Gefahr lauert vor allem bei Resten zwischen etwa 180 und 230 vor dem letzten Pfeil einer Aufnahme. Dort gibt es zwei Arten von Fallen.</p>\n<p><b>Falle 1: Die Single 20 führt auf ein Bogey.</b> Das betrifft Reste von 179 bis 189. Bei 189 lässt S20 genau 169, bei 188 lässt S20 168, bei 186 lässt S20 166 und so weiter. Hier hilft ein Wechsel auf die 19 oder 18.</p>\n<p>Beispiele, per Skript nachgerechnet: <b>189:</b> auf die 19 (T19 lässt 132, S19 lässt 170). <b>188:</b> auf die 18 (T18 lässt 134, S18 lässt 170). <b>186:</b> auf die 19 (lässt 129 oder 167). <b>183:</b> auf die 19 (lässt 126 oder 164). <b>182:</b> auf die 18 (lässt 128 oder 164).</p>\n<p><b>Falle 2: Die T20 führt auf ein Bogey.</b> Das betrifft Reste von 219 bis 229. Bei 229 lässt T20 genau 169, bei 228 lässt T20 168.</p>\n<p>Beispiele: <b>229:</b> auf die 19 (lässt 172 oder 210). <b>228:</b> auf die 19 (lässt 171 oder 209). <b>226:</b> auf die 18 (lässt 172 oder 208). <b>225:</b> auf die 18 (lässt 171 oder 207). <b>222:</b> auf die 17 (lässt 171 oder 205).</p>\n<p>Bei diesen Beispielen haben wir auch geprüft, dass ein seitlicher Fehlwurf in das Single eines Nachbarfelds kein Bogey erzeugt. Nur ein seltener Treffer im Triple der 7 würde bei 183, 186 und 189 auf ein Bogey führen. Du musst diese Tabelle nicht auswendig lernen. Wichtig ist die Gewohnheit, vor dem dritten Pfeil kurz zu rechnen. Mit der Zeit erkennst du die gefährlichen Reste von allein.</p>"
        },
        {
          "titel": "Profi-Wissen: Scoren mit dem Finish im Kopf",
          "html": "<p>Paul Nicholson beschreibt in einer Trainingskolumne eine Übung namens Advanced 201: Man startet bei 201 und hat sechs Pfeile zum Auschecken. Interessant für dich ist sein Hinweis zur Planung. Ideal sei es, mit der ersten Aufnahme 177 zu werfen und dann 24 Rest zu haben, oder nach drei Pfeilen zumindest unter 101 zu kommen. Wer dagegen immer dieselben unpraktischen Reste habe, solle über die 17 oder das Single-Bull andere Wege suchen.</p>\n<p>Daraus lässt sich ein Prinzip ableiten, das auch auf deinem Niveau hilft: <b>Ab etwa 250 Rest denkst du nicht mehr nur an Punkte, sondern an den Rest, der übrig bleibt.</b> Ein Rest um 100 ist für dich wertvoller als einer um 105, weil 100 mit zwei Pfeilen geht und 105 nicht. Ein Rest von 170 ist kaum besser als einer von 171, weil du beide realistisch nicht in einer Aufnahme checkst.</p>\n<p>Laut Nicholson schaffen Profis die 201 in sechs Pfeilen etwa in sechs von zehn Versuchen. Das zeigt, wie wichtig gutes Scoring in der Endphase ist. Für dich ist eine andere Zahl relevanter: Wie viele Pfeile brauchst du von 501 bis unter 100, und wie viele danach? Diese Trennung hilft dir zu sehen, wo du Legs verlierst.</p>\n<p>Du musst heute nicht alles optimieren. Fang mit der wichtigsten Gewohnheit an: kein Bogey nach dem dritten Pfeil.</p>"
        },
        {
          "titel": "Mentales: Große Finishes ohne große Erwartungen",
          "html": "<p>Große Finishes haben eine besondere Anziehungskraft. Wer auf 170 steht, will die 170. Dabei ist die Wahrscheinlichkeit auf deinem Niveau winzig: Du bräuchtest zwei Triples und ein Bullseye in Folge. Selbst wenn du jedes Feld mit einer realistischen Quote triffst, gelingt das im Schnitt nur in einem sehr kleinen Bruchteil der Versuche.</p>\n<p>Das Gefährliche daran ist nicht der Fehlwurf, sondern die Enttäuschung. Wer jede große Zahl als Chance betrachtet, die er „vergeben“ hat, setzt sich unnötig unter Druck. Besser ist eine andere Denkweise: Auf großen Resten spielst du eine <b>Stell-Aufnahme</b>. Du zielst zwar auf den Finish-Weg, aber dein eigentliches Ziel ist ein guter Rest für die nächste Aufnahme.</p>\n<p>Ein Beispiel: Auf 170 triffst du T20, S20, S20. Bleiben 70 Rest, ein Zwei-Pfeil-Finish mit T10 D20 oder T18 D8. Das ist kein Scheitern, sondern ein sehr gutes Ergebnis. Triffst du T20, T20 und verfehlst das Bull, bleiben 50, auch das ist eine sehr gute Ausgangslage.</p>\n<p>Aus der Druckforschung im Profi-Darts weiß man übrigens, dass die Spieler beim Checkout im Mittel nicht schlechter werfen, wenn es um viel geht. Einzelne Spieler reagieren unterschiedlich, aber einen generellen Einbruch unter Druck fand eine große Auswertung nicht. Wer regelmäßig unter Druck übt, kann ruhiger bleiben, als er denkt.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Nach dem dritten Pfeil stehst du auf 169 oder 168",
          "ursache": "Der letzte Pfeil wurde ohne Rechnen auf die T20 oder S20 geworfen.",
          "korrektur": "Vor dem dritten Pfeil zwischen 180 und 230 immer kurz rechnen; bei Gefahr auf die 19 oder 18 wechseln."
        },
        {
          "bild": "Du rechnest so lange, dass der Rhythmus verloren geht",
          "ursache": "Die Rechnung findet erst an der Abwurflinie statt.",
          "korrektur": "Den Rest schon beim Pfeileholen berechnen; an der Linie nur noch die fertige Entscheidung abrufen."
        },
        {
          "bild": "Mit zwei Pfeilen in der Hand wirfst du auf 99 oder 105 aufs Triple, als wäre es ein Zwei-Pfeil-Finish",
          "ursache": "Die Zwei-Pfeil-Lücken sind nicht bekannt.",
          "korrektur": "Die sieben Zahlen 99, 102, 103, 105, 106, 108 und 109 lernen; mit zwei Pfeilen dort auf einen guten Rest stellen statt auf ein unmögliches Finish zu spielen."
        },
        {
          "bild": "Auf großen Finishes wirst du hektisch",
          "ursache": "Die Erwartung, die große Zahl checken zu müssen.",
          "korrektur": "Große Reste als Stell-Aufnahme sehen: Ziel ist ein guter Rest, der Check ist ein Bonus."
        },
        {
          "bild": "Du wechselst wegen eines Bogeys auf ein Feld, das du kaum triffst",
          "ursache": "Der Wechsel geht auf ein ungeübtes Ausweichziel.",
          "korrektur": "Wenn möglich dein trainiertes Ausweichziel aus Tag 44 nutzen und nur bei echtem Bedarf andere Zahlen wählen."
        }
      ],
      "merke": [
        "Bogey-Zahlen: 159, 162, 163, 165, 166, 168, 169.",
        "Höchstes Finish: 170 = T20 T20 Bull. Mit zwei Pfeilen: 110 = T20 Bull.",
        "Vor dem dritten Pfeil über 170: rechnen, wo du landen würdest."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. 5 Aufnahmen im Wechsel auf T20 und T19 und dabei den Rest von 501 abwärts im Kopf mitrechnen.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t49-d1",
        "titel": "Bogey-Ausweichen mit dem letzten Pfeil",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Stell dir 10 Situationen vor, in denen du mit dem <b>letzten Pfeil</b> einer Aufnahme auf diesem Rest stehst: 189, 182, 186, 188, 183, 229, 228, 225, 226, 222. Bei jedem führt die T20 oder die S20 auf ein Bogey. Entscheide vor dem Wurf laut, wohin du wirfst (die Ausweich-Tabelle der Vertiefung hilft beim ersten Durchgang).</p>\n<p>Wirf dann einen Pfeil und prüfe: Ist der neue Rest ein Bogey? Wenn nicht, ist der Versuch gelungen. Spiele alle zehn Reste dreimal (30 Pfeile), ab dem zweiten Durchgang ohne Tabelle.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Pfeile ohne Bogey-Rest (von 30)"
        },
        "ziel": {
          "leicht": 20,
          "normal": 24,
          "schwer": 27
        },
        "tipp": "Rechne immer zwei Varianten: Was bleibt bei Triple, was bei Single? Wer nur die Triple-Variante prüft, übersieht die Hälfte der Fallen.",
        "varianten": {
          "leichter": "Die Tabelle darf in allen drei Durchgängen neben dem Board liegen.",
          "schwerer": "Ein Versuch zählt nur, wenn dein angesagtes Ausweichziel auch getroffen wurde (richtiges Segment)."
        }
      },
      {
        "id": "t49-d2",
        "titel": "Die großen Bull-Finishes",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf je 4 Aufnahmen auf die Wege 170 (T20 T20 Bull), 167 (T20 T19 Bull), 164 (T20 T18 Bull) und 161 (T20 T17 Bull), insgesamt 16 Aufnahmen. Jeder Pfeil zielt auf sein Feld, egal wo die vorherigen gelandet sind.</p>\n<p>Gezählt wird jeder Pfeil, der sein jeweiliges Ziel trifft: das Triple bei Pfeil 1 und 2, das Bullseye (50) bei Pfeil 3. Es geht nicht um den Check, sondern um das Gefühl für die Abfolge.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 48,
          "label": "Pfeile auf dem jeweiligen Ziel (von 48 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Der Sprung vom zweiten Triple zum Bull ist groß. Senke den Blick bewusst, bevor du den Arm hebst.",
        "varianten": {
          "leichter": "Beim Bull zählen auch 25er.",
          "schwerer": "Pfeil 3 geht nur aufs Bull, wenn Pfeil 1 und 2 im richtigen Segment waren; sonst stellst du dich wie im Match auf einen guten Rest."
        }
      },
      {
        "id": "t49-d3",
        "titel": "Bogeyfrei bis 170",
        "minuten": 14,
        "prio": 2,
        "wie": "<p>Spiele 4-mal von 501 abwärts, bis dein Rest bei 170 oder weniger liegt. Die Regel: Du darfst nach keiner Aufnahme auf einer Bogey-Zahl stehen, auch nicht als erster Rest unter 170. Wechsle dafür vor dem dritten Pfeil bei Bedarf das Ziel.</p>\n<p>Ein Durchgang ist gelungen, wenn du unter 171 angekommen bist, ohne je auf 159, 162, 163, 165, 166, 168 oder 169 gestanden zu haben.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 4,
          "label": "Bogeyfreie Durchgänge (von 4)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 4
        },
        "tipp": "Bogeys entstehen fast nie aus Pech, sondern aus fehlendem Rechnen. Sag nach jeder Aufnahme den neuen Rest laut.",
        "varianten": {
          "leichter": "Zwei Durchgänge, Ziel halbieren.",
          "schwerer": "Zusätzlich darf der erste Rest unter 171 keine der Zwei-Pfeil-Lücken 99 bis 109 sein (99, 102, 103, 105, 106, 108, 109)."
        }
      },
      {
        "id": "t49-d4",
        "titel": "Finishing-Pyramide",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Ein Trainingsspiel aus der Darts-Community: Die Stufen sind 60, 70, 80 und so weiter bis 170. Auf jeder Stufe hast du eine Aufnahme (3 Darts) zum Auschecken. Gelingt der Check, geht es 10 höher. Gelingt er nicht, wiederholst du dieselbe Stufe.</p>\n<p>Punkte: Check mit 2 Pfeilen = 2 Punkte, mit 3 Pfeilen = 1 Punkt. Spiele 12 Minuten und trag deine Punkte ein. Ab 120 sind nur noch Drei-Pfeil-Checks möglich, der Sprung von 110 auf 120 ist der schwerste.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 18,
          "label": "Pyramiden-Punkte nach 12 Minuten"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Auf 60 Rest nicht auf die T20 werfen: T20 lässt 0 ohne Doppel, das ist Bust. Die Lösung heißt S20 D20.",
        "varianten": {
          "leichter": "Zwei Aufnahmen (6 Darts) pro Stufe, Punkte wie bei 3 Pfeilen.",
          "schwerer": "Gelingt der Check dreimal nicht, geht es eine Stufe zurück."
        }
      },
      {
        "id": "t49-d5",
        "titel": "Das 170-Spiel",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Starte bei 170 und checke so schnell wie möglich aus (Double-Out). Zähle die benötigten Pfeile. Nach jeder Aufnahme rechnest du neu und spielst den Rest wie im Match: Bogeys meiden, auf gute Reste stellen.</p>\n<p>Spiele drei Durchgänge und trag den besten ein. Bust bedeutet, die Aufnahme zählt nicht und der Rest springt zurück, die Pfeile zählen aber mit.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts für 170 (bester von 3 Durchgängen)"
        },
        "ziel": {
          "leicht": 18,
          "normal": 14,
          "schwer": 11
        },
        "tipp": "Wer nach T20, S20 auf 90 steht und den dritten Pfeil auf die T20 wirft, riskiert 30 Rest. Besser: T18 für 36 Rest (D18) oder S18 für 72 Rest (T16 D12).",
        "varianten": {
          "leichter": "Start bei 121.",
          "schwerer": "Alle drei Durchgänge zählen, trag den Schnitt ein (gerundet)."
        }
      },
      {
        "id": "t49-d6",
        "titel": "Die Zwei-Pfeil-Lücken",
        "minuten": 9,
        "prio": 3,
        "wie": "<p>Spiele die sieben Reste, die drei Pfeile brauchen, jeweils zweimal (14 Aufnahmen): <b>99: T19 S10 D16</b>, <b>102: T20 S10 D16</b>, <b>103: T19 S6 D20</b>, <b>105: T20 S13 D16</b>, <b>106: T20 S14 D16</b>, <b>108: T20 S16 D16</b>, <b>109: T20 S9 D20</b>.</p>\n<p>Jeder Pfeil zielt auf sein vorgesehenes Feld. Gezählt wird jeder Pfeil, der sein Ziel trifft (Triple, Single-Segment oder Doppel).</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 42,
          "label": "Pfeile auf dem jeweiligen Ziel (von 42 Darts)"
        },
        "ziel": {
          "leicht": 8,
          "normal": 12,
          "schwer": 16
        },
        "tipp": "Das mittlere Single ist der unterschätzte Pfeil. Ein Pfeil in der 15 statt der 10 bei 99 lässt 27 statt 32, und dann fehlt dir ein Setup-Pfeil.",
        "varianten": {
          "leichter": "Nur 99, 102 und 108, jeweils viermal.",
          "schwerer": "Gezählt werden nur gecheckte Reste; Ziel dann leicht 1, normal 2, schwer 3."
        }
      },
      {
        "id": "t49-d7",
        "titel": "Stellen von 171 bis 200",
        "minuten": 9,
        "prio": 3,
        "wie": "<p>Ziehe 12 zufällige Reste zwischen 171 und 200. Pro Rest hast du eine Aufnahme. Ziel: Nach der Aufnahme stehst du auf einem Rest von 170 oder weniger, <b>der kein Bogey ist</b>.</p>\n<p>Plane vor dem ersten Pfeil, und rechne vor dem dritten Pfeil neu. Beispiel 186: T20 und S20 lassen 106, dann musst du mit dem dritten Pfeil überlegen: S20 lässt 86, T20 lässt 46, beides gut.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 12,
          "label": "Aufnahmen mit gutem Rest unter 171 (von 12)"
        },
        "ziel": {
          "leicht": 7,
          "normal": 9,
          "schwer": 11
        },
        "tipp": "Ein Rest von 100 ist für dich wertvoller als einer von 105. Wer am Ende einer Aufnahme die Wahl hat, wählt den Rest, der mit zwei Pfeilen geht.",
        "varianten": {
          "leichter": "Reste zwischen 171 und 185.",
          "schwerer": "Erfolg zählt nur, wenn der Rest zusätzlich 110 oder weniger ist und nicht zu den Zwei-Pfeil-Lücken gehört."
        }
      }
    ],
    "challenge": {
      "id": "t49-c",
      "titel": "Bogeyfrei aus 301",
      "minuten": 14,
      "wie": "<p>Spiele 3 Legs 301 mit Double-Out. Ein Leg zählt nur, wenn du nach keiner Aufnahme auf einer Bogey-Zahl stehst und am Ende auscheckst. Zähle die Pfeile jedes Legs.</p>\n<p>Trag die Pfeile deines besten bogeyfreien Legs ein. Gelingt kein bogeyfreies Leg, trägst du die Pfeile deines besten Legs plus 10 ein.</p>",
      "eingabe": {
        "typ": "darts",
        "label": "Darts im besten bogeyfreien Leg 301"
      },
      "medaillen": {
        "bronze": 27,
        "silber": 22,
        "gold": 18
      }
    },
    "reflexion": "Wie oft hättest du heute ohne Nachrechnen auf einem Bogey gestanden? Was hat das Rechnen mit deinem Rhythmus gemacht?",
    "hausaufgabe": "Schreib die sieben Bogey-Zahlen und die sieben Zwei-Pfeil-Lücken je auf einen Zettel und kleb sie neben dein Board."
  },
  {
    "tag": 50,
    "stufe": 3,
    "titel": "Zwei-Dart-Finishes 41–60",
    "fokus": "checkout",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Heute beginnt der Teil dieser Stufe, in dem du die Finish-Wege systematisch festigst. Wir starten mit dem Bereich, den du aus Stufe 2 kennst und der in deinen Legs am häufigsten vorkommt: <b>Reste von 41 bis 60</b>. Hier gilt eine einfache Formel: <b>erst ein Single, dann ein Doppel</b>. Zwei Pfeile reichen also, und du hast sogar noch einen dritten in Reserve.</p>\n<p>Die Standardwege lassen sich mit zwei Rechnungen ableiten, die du vom Setup-Tag kennst. Für <b>41 bis 52</b> rechnest du Rest minus 32 und landest auf D16, zum Beispiel <b>41: S9 D16</b>, <b>47: S15 D16</b>, <b>50: S18 D16</b>. Für <b>53 bis 60</b> rechnest du Rest minus 40 und landest auf D20, zum Beispiel <b>55: S15 D20</b>, <b>57: S17 D20</b>, <b>60: S20 D20</b>.</p>\n<p>Das Wichtigste ist: <b>ein fester Hauptweg pro Zahl</b>. Wer bei 47 einmal S15 D16 und einmal S7 D20 spielt, muss jedes Mal neu überlegen. Wer immer denselben Weg spielt, sieht die Zahl und weiß die Antwort. Diese Sicherheit ist unter Druck Gold wert.</p>\n<p>Beim Single-Pfeil zielst du auf das <b>große äußere Single-Feld</b>, zwischen Triple- und Doppelring. Es ist das größte Feld des Segments und weit genug vom Triple entfernt. Das ist wichtiger, als es klingt: Bei manchen Resten ist ein Triple-Treffer nicht nur nutzlos, sondern ein Bust. Das berühmteste Beispiel ist die <b>60</b>: T20 lässt genau 0 ohne Doppel, die Aufnahme ist ungültig. Bei 60 wirfst du deshalb bewusst auf die große Single 20.</p>\n<p>Ein weiterer Grundsatz: <b>Nach jedem Pfeil neu rechnen.</b> Bei 56 (S16 D20) landet dein erster Pfeil vielleicht in der 8 statt der 16. Dann bleiben 48, und der neue Weg heißt S16 D16. Mit zwei Pfeilen ist das immer noch ein Finish. Wer nach einem Fehlwurf stur auf die D20 wirft, verschenkt diese Chance.</p>\n<p>Realistische Einordnung: Ein Rest zwischen 41 und 60 mit nur einer Aufnahme auszuchecken, gelingt auf deinem Niveau vielleicht in jedem fünften Versuch. Das klingt wenig, ist aber normal: Du brauchst zwei Treffer hintereinander, und einer davon ist ein Doppel. Mit zwei Aufnahmen steigt die Quote deutlich. Entscheidend ist heute nicht die Trefferzahl, sondern dass jeder Weg sitzt.</p>",
      "vertiefung": [
        {
          "titel": "Alle Standardwege von 41 bis 60 auf einen Blick",
          "html": "<p>Hier ist die Tabelle aus dem Recherche-Dossier des Kurses. Sie ist nach der 32er-Schule bis 52 und der 40er-Schule ab 53 aufgebaut. Alle Wege sind nachgerechnet.</p>\n<ul>\n<li><b>41 bis 46:</b> 41: S9 D16 · 42: S10 D16 · 43: S11 D16 · 44: S12 D16 · 45: S13 D16 · 46: S14 D16 (oder S6 D20)</li>\n<li><b>47 bis 52:</b> 47: S15 D16 · 48: S16 D16 · 49: S17 D16 · 50: S18 D16 (oder S10 D20, oder direkt Bull) · 51: S19 D16 · 52: S20 D16 (oder S12 D20)</li>\n<li><b>53 bis 60:</b> 53: S13 D20 · 54: S14 D20 · 55: S15 D20 · 56: S16 D20 · 57: S17 D20 · 58: S18 D20 · 59: S19 D20 · 60: S20 D20</li>\n</ul>\n<p>Für die 40er-Schule gilt durchgehend Rest minus 40, also zum Beispiel 41: S1 D20 oder 49: S9 D20. Das ist genauso korrekt. Ein Vorteil der 40er-Schule zeigt sich in der nächsten Vertiefung.</p>\n<p>Lern die Tabelle nicht stur von oben nach unten. Lern sie in Gruppen: Erst die Zahlen, die auf S16 bis S20 gehen, denn diese Singles liegen dir vom Scoring am nächsten. Dann die kleinen Singles. Und als Letztes die Ausnahmen in Klammern.</p>"
        },
        {
          "titel": "Die 60-Falle und ihre Verwandten",
          "html": "<p>Bei der 60 kennt fast jeder die Falle: T20 lässt 0, aber nicht auf einem Doppel. Das ist ein Bust. Weniger bekannt ist, dass es dieselbe Gefahr bei weiteren Resten gibt. Wir haben für alle Reste von 41 bis 60 nachgerechnet, was passiert, wenn dein Setup-Pfeil statt im Single im Triple derselben Zahl landet.</p>\n<p>Ergebnis für die Standardwege: Bei <b>48 bis 52</b> und bei <b>60</b> führt ein Triple-Treffer zum Bust. 48 mit S16 D16: T16 lässt 0. 52 mit S20 D16: T20 ist schon mehr als der Rest. Bei allen anderen Resten bleibt nach einem Triple-Treffer ein kleines Doppel übrig, zum Beispiel 57 mit T17 statt S17: Rest 6, also D3. Unangenehm, aber spielbar.</p>\n<p>Interessant: Für 48 bis 52 hat die 40er-Schule einen Vorteil. Die Wege <b>48: S8 D20</b>, <b>49: S9 D20</b>, <b>50: S10 D20</b>, <b>51: S11 D20</b>, <b>52: S12 D20</b> lassen auch nach einem Triple-Treffer noch ein Doppel stehen: T8 lässt 24, T9 lässt 22, T10 lässt 20, T11 lässt 18, T12 lässt 16. Dafür liegen die Singles 8, 9, 11 und 12 weiter weg von deiner gewohnten Wurflinie.</p>\n<p>Was ist besser? Das hängt von dir ab. Für den Anfang reicht es, die Gefahr zu kennen und beim Setup bewusst auf das große äußere Single-Feld zu zielen, weit weg vom Triple. Im Zusatzdrill heute probierst du beide Varianten aus.</p>"
        },
        {
          "titel": "Biomechanik: Warum das äußere Single-Feld dein Freund ist",
          "html": "<p>Jedes Segment des Boards hat zwei Single-Felder: das innere zwischen Bull und Triple und das äußere zwischen Triple und Doppel. Das äußere ist deutlich größer. Es ist rund 55 Millimeter hoch und an seiner Mitte etwa vier Zentimeter breit. Das innere ist zwar höher, aber dort wird das Segment zur Mitte hin immer schmaler, bis es am Bull nur noch wenige Millimeter breit ist.</p>\n<p>Für einen Setup-Pfeil zählt vor allem die Breite, denn seitliche Fehler bringen dich in eine falsche Zahl, und das verändert deinen Rest unberechenbar. Das äußere Single-Feld bietet dir also die größte seitliche Sicherheit. Gleichzeitig ist es vom Triple-Ring durch die halbe Feldhöhe getrennt, was die Bust-Gefahr aus der letzten Vertiefung verringert.</p>\n<p>Ein zweiter Vorteil: Du wirfst auf das äußere Single-Feld mit fast derselben Armbewegung wie auf ein Triple, nur ein kleines Stück höher gezielt. Der Wurf ändert sich kaum. Viele Spieler empfinden das als natürlicher als einen Wurf in das innere Feld, für den der Zielpunkt näher am Bull liegt.</p>\n<p>Ausnahme: Wenn du für eine bestimmte Zahl ganz bewusst innen bleibst, weil dein Doppel genau darunter liegt und ein innerer Fehlwurf dort einen besseren Rest ergibt, ist das eine fortgeschrittene Entscheidung. Für diese Stufe gilt: außen zielen, ruhig werfen, neu rechnen.</p>"
        },
        {
          "titel": "Wissenschaft: Ein Wort im Kopf statt zehn",
          "html": "<p>Bei Finish-Würfen fangen viele Spieler an, mit sich selbst zu reden. Oft ist das hilfreich, manchmal schadet es. Die Forschung zum sogenannten Selbstgespräch gibt hier eine klare Richtung vor.</p>\n<p>Eine Meta-Analyse von Hatzigeorgiadis und Kollegen aus dem Jahr 2011 hat 32 Studien ausgewertet. Ergebnis: Selbstgespräch verbessert sportliche Leistung. Dabei wirken kurze <b>instruktive</b> Hinweise, also kleine Anweisungen wie „locker“ oder „durch“, besonders gut bei feinmotorischen Aufgaben und bei Technik. Motivierende Sätze wie „Komm schon!“ helfen eher bei Kraft- und Ausdaueraufgaben. Die Effekte waren stärker, wenn das Selbstgespräch im Training geübt wurde.</p>\n<p>Darts ist eine feinmotorische Aufgabe. Das spricht für ein kurzes, persönliches Stichwort, das du bei jedem Finish-Pfeil gleich verwendest. Beispiele aus der Kurs-Bibliothek: „Punkt“, „gleich“, „durch“ oder „ruhig raus“ für die Atmung.</p>\n<p>Ein zweiter Punkt betrifft negative Formulierungen. Trainer raten seit Langem davon ab, sich zu sagen, was man nicht tun soll, etwa „nicht wieder in die 1“. Die Idee dahinter: Die Aufmerksamkeit landet sonst genau beim Fehler. Ganz sicher belegt ist das für Darts nicht, aber es kostet nichts, es positiv zu formulieren: „Mitte Single 15“ statt „nicht in die 10“.</p>"
        },
        {
          "titel": "Druck im Training: warum Konsequenzen helfen",
          "html": "<p>Im Finish fühlt sich jeder Pfeil schwerer an als beim Scoring. Das ist normal, und es lässt sich trainieren. Eine bekannte Studie von Oudejans und Pijpers (2010) ließ Darts-Anfänger auf niedriger Höhe an einer Kletterwand trainieren, also unter leichter Angst. Diese Gruppe hielt ihre Leistung später auch unter hoher Angst. Die Vergleichsgruppe ohne diesen Trainingsdruck fiel unter hoher Angst ab.</p>\n<p>Du musst dafür nicht an eine Kletterwand. Druck lässt sich im Training mit einfachen Mitteln erzeugen: eine Serie, die bei einem Fehler endet, ein Leben, das man verliert, oder eine kleine Strafe wie zehn Kniebeugen. Der Zusatzdrill „Sudden Death“ heute ist genau so gebaut.</p>\n<p>Wichtig ist die Dosis. Der Druck soll spürbar, aber nicht lähmend sein. Wenn du merkst, dass du vor Ärger nicht mehr sauber wirfst, ist der Druck zu hoch. Dann nimm die Variante „leichter“ oder spiel einen Block ohne Konsequenz dazwischen.</p>\n<p>Ein Gedanke zum Mitnehmen: Wer unter Druck übt, lernt nicht nur, besser zu werfen. Er lernt vor allem, dass sich Druck aushalten lässt. Genau diese Erfahrung fehlt vielen Spielern, die nur entspannt trainieren und im Match dann von ihren eigenen Nerven überrascht werden.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Bei 60 Rest wirfst du auf die T20 und überwirfst dich",
          "ursache": "Scoring-Gewohnheit: Der Zielpunkt T20 ist automatisiert.",
          "korrektur": "Bei 60 bewusst das große äußere Single-Feld der 20 anvisieren. Merksatz: „60 ist Single.“"
        },
        {
          "bild": "Nach einem Fehlwurf ins Nachbarsegment wirfst du weiter auf das geplante Doppel",
          "ursache": "Kein Neurechnen nach dem ersten Pfeil.",
          "korrektur": "Nach jedem Pfeil den neuen Rest laut sagen und den Weg neu festlegen."
        },
        {
          "bild": "Du spielst dieselbe Zahl mal so, mal so",
          "ursache": "Kein fester Hauptweg.",
          "korrektur": "Für jede Zahl von 41 bis 60 genau einen Weg aufschreiben und nur noch diesen spielen."
        },
        {
          "bild": "Der Single-Pfeil landet oft im Triple",
          "ursache": "Zielpunkt zu tief im Segment.",
          "korrektur": "Zielpunkt bewusst in die Mitte des äußeren Single-Felds legen; bei den Resten 48 bis 52 und 60 besonders aufmerksam sein."
        },
        {
          "bild": "Der zweite Pfeil aufs Doppel ist hektisch",
          "ursache": "Nach dem gelungenen Setup ist die Erwartung plötzlich groß.",
          "korrektur": "Ein festes Stichwort und ein ruhiger Ausatemzug vor jedem Doppelpfeil, auch im Training."
        }
      ],
      "merke": [
        "Von 41 bis 60: erst Single, dann Doppel.",
        "Ein fester Hauptweg pro Zahl, immer gleich spielen.",
        "Single aufs große äußere Feld. Bei 60 niemals die T20."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. 2 Aufnahmen auf D16, 2 Aufnahmen auf D20, danach je 3 Pfeile auf die äußeren Single-Felder 9, 13 und 15.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t50-d1",
        "titel": "Finish-Leiter 41 bis 60",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Spiele die Reste 41 bis 60 der Reihe nach, für jeden Rest eine Aufnahme (3 Darts). Ob der Check gelingt oder nicht, danach geht es mit der nächsten Zahl weiter. Du zählst nur die Erfolge.</p>\n<p>Sag vor dem ersten Pfeil jeder Aufnahme den Weg laut. Verfehlst du das Single, rechnest du neu und spielst mit den übrigen Pfeilen weiter. Bust (überworfen oder 1 Rest) heißt: Diese Zahl ist verloren.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Gecheckte Reste 41–60 (von 20 Aufnahmen)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Fehlen dir die Checks, weil das Single sitzt, aber das Doppel nicht? Dann ist der Weg in Ordnung, und deine Baustelle ist das Doppel. Notiere, welcher Pfeil scheitert.",
        "varianten": {
          "leichter": "Nur die Reste 41 bis 52, die alle auf D16 enden.",
          "schwerer": "Die Reste 60 bis 41 rückwärts spielen und für jeden Check höchstens zwei Pfeile verwenden."
        }
      },
      {
        "id": "t50-d2",
        "titel": "Ansage und erster Pfeil",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Ziehe 30-mal einen zufälligen Rest zwischen 41 und 60 (Zettel, Würfel oder App). Sag innerhalb von drei Sekunden deinen Weg laut, dann wirf <b>nur den ersten Pfeil</b>, also das Setup-Single.</p>\n<p>Gezählt wird jeder Pfeil, nach dem genau der Rest übrig ist, den du angesagt hast (zum Beispiel 32 nach S15 bei 47). Zu langsame oder falsche Ansagen zählen nicht, auch wenn der Pfeil trifft.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Angesagte Setups getroffen (von 30 Pfeilen)"
        },
        "ziel": {
          "leicht": 17,
          "normal": 20,
          "schwer": 23
        },
        "tipp": "Brauchst du bei bestimmten Zahlen länger als drei Sekunden? Schreib sie auf. Das sind deine Lernzahlen für die Hausaufgabe.",
        "varianten": {
          "leichter": "Fünf Sekunden Bedenkzeit.",
          "schwerer": "Zusätzlich den Ausweichweg für den Fall eines Fehlwurfs ins Nachbarsegment ansagen."
        }
      },
      {
        "id": "t50-d3",
        "titel": "Zwei Aufnahmen pro Rest",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele die geraden Reste 42, 44, 46 … bis 60 (zehn Reste), und zwar mit je <b>zwei Aufnahmen</b> (6 Darts). So sieht die Situation in einem echten Leg aus, wenn du nicht unter Zeitdruck stehst.</p>\n<p>Zähle die gecheckten Reste. Notiere zusätzlich, in welcher Aufnahme der Check kam.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 10,
          "label": "Gecheckte Reste mit 6 Darts (von 10)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Nach einem verpassten Doppel innen im Single bleibt ein kleineres Doppel. Bleib ruhig und rechne. Die zweite Aufnahme ist oft leichter als die erste.",
        "varianten": {
          "leichter": "Drei Aufnahmen (9 Darts) pro Rest.",
          "schwerer": "Die ungeraden Reste 41 bis 59 spielen."
        }
      },
      {
        "id": "t50-d4",
        "titel": "Doppel-Rotation D16, D20, D8, D10",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Die meisten Wege von 41 bis 60 enden auf D16 oder D20, nach Fehlwürfen innen auf D8 oder D10. Wirf je 15 Darts (5 Aufnahmen) auf D16, D20, D8 und D10, insgesamt 60 Darts.</p>\n<p>Zähle alle Doppel-Treffer. Notiere die vier Werte getrennt, damit du siehst, welches Doppel dir heute am besten liegt.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Doppel-Treffer (von 60 Darts)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 11
        },
        "tipp": "Landen deine Doppelpfeile meist außerhalb des Boards, zielst du zu weit außen. Fixiere die Mitte des Doppelfelds, nicht den Draht.",
        "varianten": {
          "leichter": "Nur D16 und D20, je 15 Darts (30 Darts), Ziel halbieren.",
          "schwerer": "Nach jedem Treffer wechselst du sofort zum nächsten Doppel, sonst bleibst du; gezählt werden die Treffer in 60 Darts."
        }
      },
      {
        "id": "t50-d5",
        "titel": "Die Bust-Zone 48 bis 52 über D20",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele die Reste 48, 49, 50, 51 und 52 je dreimal, aber über die 40er-Schule: <b>48: S8 D20</b>, <b>49: S9 D20</b>, <b>50: S10 D20</b>, <b>51: S11 D20</b>, <b>52: S12 D20</b>. Pro Rest eine Aufnahme, insgesamt 15.</p>\n<p>Zähle die Checks. Vergleiche danach mit deinen Ergebnissen aus der Finish-Leiter: Welche Schule fühlt sich in diesem Bereich sicherer an?</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Reste 48–52 (von 15 Aufnahmen)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Die Singles 8, 9, 11 und 12 liegen weit weg von der 20. Gönn dir vor dem ersten Pfeil einen bewussten Blick-Reset.",
        "varianten": {
          "leichter": "Zwei Aufnahmen (6 Darts) pro Rest.",
          "schwerer": "Abwechselnd einmal über D16 und einmal über D20 spielen und die Schule mit mehr Checks notieren."
        }
      },
      {
        "id": "t50-d6",
        "titel": "Stans Doppel-Spiel",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Ein Trainingsspiel aus einem Coaching-Artikel: Du arbeitest dich mit je einer Aufnahme pro Versuch von D1 bis D20 vor. Triffst du das Doppel mit Pfeil 1 oder 2, gehen die übrigen Pfeile auf die T20, und du notierst ihre Punkte. Ein Treffer mit Pfeil 3 beendet die Aufnahme einfach. Weiter zum nächsten Doppel geht es nur nach einem Treffer.</p>\n<p>Spiele genau 20 Aufnahmen. Trag ein, bei welchem Doppel du am Ende stehst (21 = alle 20 geschafft).</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 21,
          "label": "Erreichtes Doppel nach 20 Aufnahmen (1–21)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 7,
          "schwer": 10
        },
        "tipp": "Der Wechsel vom Doppel zur T20 nach einem frühen Treffer trainiert genau das Umschalten, das du im Match beim Double-In oder nach einem Check brauchst.",
        "varianten": {
          "leichter": "25 Aufnahmen statt 20.",
          "schwerer": "Nach einer Aufnahme ohne Treffer geht es ein Doppel zurück."
        }
      },
      {
        "id": "t50-d7",
        "titel": "Sudden Death ab 41",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Starte bei 41. Pro Rest hast du eine Aufnahme (3 Darts). Checkst du, geht es mit der nächsten Zahl weiter. Verpasst du, ist der Durchgang vorbei, und du startest wieder bei 41.</p>\n<p>Spiele 10 Minuten lang so viele Durchgänge wie möglich. Trag die längste Serie gecheckter Zahlen ein.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 20,
          "label": "Längste Serie gecheckter Zahlen in Folge"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Spürst du nach einem Check, wie der Druck steigt? Gut. Mach genau jetzt deinen 3-R-Reset: registrieren, rausatmen, Routine.",
        "varianten": {
          "leichter": "Jeder Rest hat zwei Aufnahmen.",
          "schwerer": "Start bei 60 und abwärts zählen."
        }
      }
    ],
    "challenge": {
      "id": "t50-c",
      "titel": "Zufalls-Finish 41–60",
      "minuten": 10,
      "wie": "<p>Ziehe 10 zufällige Reste zwischen 41 und 60. Für jeden Rest hast du zwei Aufnahmen (6 Darts). Spiele jeden Rest wie im Match: Weg ansagen, nach jedem Pfeil neu rechnen, Bust vermeiden.</p>\n<p>Zähle die gecheckten Reste.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Gecheckte Reste (von 10)"
      },
      "medaillen": {
        "bronze": 3,
        "silber": 5,
        "gold": 7
      }
    },
    "reflexion": "Welche Zahlen zwischen 41 und 60 sitzen schon, und bei welchen musst du noch überlegen? Woran liegt es?",
    "hausaufgabe": "Schreib die Reste 41 bis 60 auf Karteikarten (Weg auf die Rückseite) und geh sie morgen zweimal durch, bis jede Antwort unter drei Sekunden kommt."
  },
  {
    "tag": 51,
    "stufe": 3,
    "titel": "Spieltag: 301 mit Plan",
    "fokus": "match",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du die Wege von 41 bis 60 gefestigt. Heute setzt du sie dort ein, wo sie hingehören: im Leg. Der heutige Tag ist ein <b>Spieltag</b>. Du spielst 301 mit Double-Out, gegen einen gedachten Gegner und gegen dich selbst, und jeder Pfeil zählt wie im Match.</p>\n<p>Warum 301? Weil die Legs kurz sind. Nach vier bis sechs Aufnahmen stehst du schon im Finish-Bereich, und zwar sehr oft genau in der Zone, die du gestern trainiert hast. So erlebst du in kurzer Zeit viele echte Finish-Situationen, jede mit dem Druck, der entsteht, wenn ein ganzes Leg daran hängt.</p>\n<p>Ein Leg hat zwei Phasen. In der ersten scorst du dich in die Zone, also auf einen Rest von 60 oder weniger. In der zweiten checkst du aus. Das Recherche-Dossier des Kurses schlägt vor, beide Phasen getrennt zu messen, denn sie verraten verschiedene Schwächen. Wer lange bis zur Zone braucht, hat ein Scoring-Thema. Wer dort ankommt und dann viele Aufnahmen braucht, hat ein Finish-Thema.</p>\n<p>Dein Gegner heute ist der <b>Schatten</b>, auch unsichtbarer Gegner genannt. Er checkt jedes Leg immer mit einer festen Zahl an Darts. Schaffst du es mit weniger oder gleich vielen, gewinnst du das Leg. Gewinnst du die Mehrheit, wird der Schatten beim nächsten Mal einen Dart schneller. Diese einfache Regel stammt aus englischsprachigen Trainingsratgebern und sorgt dafür, dass das Spiel mit dir mitwächst. Für 301 startest du mit 27 Darts.</p>\n<p>Spieltag heißt außerdem: <b>keine Wiederholungen</b>. Kein „der zählt nicht“, kein zweiter Versuch, weil der erste schlecht anfing. Ein Bust kostet die ganze Aufnahme, wie im Match. Und den Rest rechnest du, während du die Pfeile holst, nicht erst an der Linie. So bleibt dein Rhythmus erhalten.</p>\n<p>Zum Schluss ein Gedanke zur Einordnung: Ein Spieltag ersetzt keine Drills. Er prüft, ob das, was du in den Drills gelernt hast, im Spiel ankommt. Was heute nicht klappt, wird morgen wieder Thema. Morgen geht es mit den Wegen von 61 bis 80 weiter, also mit genau den Resten, die über deiner Zone liegen.</p>",
      "vertiefung": [
        {
          "titel": "Der unsichtbare Gegner: Regeln und Herkunft",
          "html": "<p>Das Spiel gegen einen unsichtbaren Gegner taucht in mehreren Trainingsratgebern auf, unter anderem bei einem englischen Händler und auf einer Seite eines erfahrenen Spielers. Die Grundregel ist immer gleich: Du spielst ein Leg, dein Gegner checkt immer nach einer festen Zahl an Darts. Wer schneller ist, gewinnt.</p>\n<p>Die zweite Regel macht das Spiel stark: Gewinnst du die Mehrheit der Legs, senkst du das Limit um einen Dart. So spielst du immer gegen einen Gegner, der knapp über oder unter deinem Niveau liegt. Der Ratgeber nennt als grobe Orientierung für 501: Etwa 24 Darts pro Leg entsprechen einem Average um 60, etwa 16 Darts einem Spieler, der regelmäßig über 100 wirft.</p>\n<p>Für 301 gilt eine verwandte Rechnung. Teilt man 903 durch die Darts eines gewonnenen Legs, erhält man den 3-Dart-Average dieses Legs. Bei 27 Darts sind das etwa 33,4. Das klingt niedrig, aber im Leg stecken auch alle Pfeile am Doppel und beim Stellen, und die drücken den Average auf jedem Niveau.</p>\n<p>Wichtig für dich: Das Limit ist ein Werkzeug, keine Note. Wenn du heute alle drei Legs gegen den Schatten verlierst, spielst du beim nächsten Spieltag mit 28 Darts. Gewinnst du alle drei, mit 26. Beides ist in Ordnung. Entscheidend ist, dass das Spiel dich fordert, aber nicht erdrückt.</p>"
        },
        {
          "titel": "Zwei Phasen, zwei Zahlen",
          "html": "<p>Der 3-Dart-Average fasst ein Leg in einer Zahl zusammen. Das ist praktisch, verrät aber nicht, wo die Pfeile verloren gegangen sind. Das Recherche-Dossier des Kurses empfiehlt deshalb, Scoring und Finish getrennt zu betrachten.</p>\n<p>Für 301 eignet sich die Grenze von 60 Rest. Alles darüber ist Scoring-Phase, alles darunter Finish-Phase, weil du ab 60 jeden Rest mit zwei Pfeilen checken kannst. Miss also zwei Zahlen: die Darts bis zu einem Rest von 60 oder weniger und die Darts danach bis zum Check.</p>\n<p>Eine Modellrechnung des Kurses gibt eine grobe Vorstellung: Wer im Schnitt etwa 50 Punkte pro Aufnahme scort, braucht von 301 bis in die Zone rund fünf Aufnahmen, also etwa 15 Darts. Wenn deine ganzen Legs trotzdem 30 Darts und mehr dauern, steckt die Hälfte der Pfeile in der Finish-Phase. Das ist auf deinem Niveau normal und ein klarer Hinweis, wo die schnellsten Fortschritte liegen.</p>\n<p>Am 121-Tag lernst du eine verwandte Messung für 501 kennen, die mit einer Grenze von 100 Rest arbeitet. Das Prinzip ist dasselbe: Wer weiß, in welcher Phase er Pfeile verliert, kann gezielt trainieren, statt einfach mehr zu werfen.</p>"
        },
        {
          "titel": "Spielen wie im Match: was ein Spieltag bringt",
          "html": "<p>Eine bekannte Befragung von Duffy, Baluch und Ericsson aus dem Jahr 2004 fand bei Darts-Spielern einen deutlichen Zusammenhang zwischen den Stunden gezielten Alleintrainings und dem Average. Die Stunden in Wettkämpfen hingen dagegen kaum damit zusammen. Heißt das, Spieltage sind überflüssig? Nein, aber sie haben eine andere Aufgabe.</p>\n<p>Drills verbessern einzelne Fähigkeiten: Triple, Doppel, Wege. Ein Spieltag prüft, ob diese Fähigkeiten zusammenpassen, wenn sie im richtigen Moment abgerufen werden müssen. Im Leg kommt jeder Rest nur einmal, du kannst ihn nicht fünfmal hintereinander üben, und es gibt einen Spielstand, der Druck macht.</p>\n<p>Der Ex-Profi Paul Nicholson hat das Verhältnis so beschrieben: Training mit Partner schärft die Wettkampfhärte, Training allein den Umgang mit Druck, und beides sollte man kombinieren. Auch die Lernforschung spricht dafür, in fortgeschrittenen Phasen spielnah und mit wechselnden Situationen zu üben.</p>\n<p>Für dich heißt das: Nimm den Spieltag ernst, aber werte ihn als Test. Wenn du merkst, dass ein bestimmter Rest dich im Leg immer wieder aus dem Konzept bringt, hast du etwas gelernt, das kein Drill dir so deutlich gezeigt hätte. Genau dafür ist dieser Tag da.</p>"
        },
        {
          "titel": "101 in sechs Darts: die kleine Schwester von Advanced 201",
          "html": "<p>Paul Nicholson beschreibt ein Trainingsspiel namens Advanced 201: Du startest bei 201 und hast sechs Darts zum Auschecken. Geschafft ist ein gewonnenes Leg, nicht geschafft ein verlorenes. Gespielt wird Best of 11 gegen dich selbst. Profis schaffen das laut Nicholson etwa in sechs von zehn Versuchen. Als leichtere Fassungen nennt er 9 Darts von 201 oder 6 Darts von 101.</p>\n<p>Die Fassung mit 101 passt genau zu dieser Stufe. Mit sechs Darts musst du nicht in drei Pfeilen checken. Ein guter Plan ist, die erste Aufnahme so zu werfen, dass ein Rest von 41 bis 60 oder ein gerades Doppel bleibt. Triffst du mit dem ersten Pfeil die T20, bleiben 41, und der Weg lautet S9, dann D16: insgesamt T20, S9, D16. Triffst du nur die Single 20, bleiben 81, und du spielst T19 und D12 oder stellst dich mit den restlichen Pfeilen auf einen guten Rest.</p>\n<p>Wer den direkten Weg probieren will, kennt ihn vom Bull-Tag: 101 geht mit zwei Pfeilen über T17 und Bull. Für dich ist der sichere Plan über ein Doppel meist der bessere, weil das Bull schwer zu treffen ist und ein verfehltes Bull oft einen ungünstigen Rest lässt.</p>\n<p>Zähle heute einfach deine gewonnenen Versuche von elf. Ein bis drei Siege sind auf deinem Niveau ein ordentliches Ergebnis. Später im Kurs wird daraus die volle Fassung mit 201.</p>"
        },
        {
          "titel": "Die Bust-Regel und die kleinen Reste",
          "html": "<p>Im Leg gibt es eine Regel, die in Drills selten auffällt, im Spiel aber viele Pfeile kostet: den Bust. Du überwirfst dich, wenn dein Rest unter 0 fällt, wenn genau 1 übrig bleibt oder wenn du auf 0 kommst, ohne dass der letzte Pfeil ein Doppel war. Dann zählt die ganze Aufnahme nicht, und dein Rest springt auf den Stand vor der Aufnahme zurück.</p>\n<p>Für die Statistik ist der Bust doppelt bitter. Beim Average werden in der Regel alle drei Pfeile der Aufnahme mitgezählt, auch wenn du dich schon mit dem ersten überworfen hast. Die Pfeile sind verbraucht, die Punkte nicht.</p>\n<p>Die meisten Busts passieren bei kleinen Resten. Bei 8 Rest landet der Pfeil im Triple der 4 statt im Doppel: 12 Punkte, Bust. Bei 3 Rest trifft der Pfeil die Single 2 statt der Single 1: Rest 1, Bust. Deshalb gilt bei kleinen ungeraden Resten der Weg über das Single, das ein Doppel lässt, und bei ganz kleinen Resten die besondere Sorgfalt beim Zielpunkt.</p>\n<p>Eine Faustregel hilft: Je kleiner der Rest, desto wichtiger ist, was neben dem Ziel liegt. Bevor du auf ein kleines Doppel wirfst, frag dich kurz, welche Nachbarfelder dich überwerfen lassen würden. Die Antwort ändert nicht deinen Zielpunkt, aber sie macht dich aufmerksam, und genau das verhindert die meisten unnötigen Busts.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Im Leg wirfst du schneller als im Training",
          "ursache": "Der Spielstand erzeugt Druck, die Routine wird verkürzt.",
          "korrektur": "Vor jeder Aufnahme bewusst einmal ausatmen und die Routine komplett durchziehen, egal wie das Leg steht."
        },
        {
          "bild": "Nach einem verlorenen Leg willst du das nächste erzwingen",
          "ursache": "Ärger und Ehrgeiz; die Aufmerksamkeit liegt beim Ergebnis statt beim nächsten Pfeil.",
          "korrektur": "Zwischen zwei Legs kurz vom Board wegdrehen, Arme ausschütteln, Einwurf-Pfeil aufs Bull und neu anfangen."
        },
        {
          "bild": "Du rechnest den Rest erst, wenn du wieder an der Linie stehst",
          "ursache": "Gewohnheit aus den Drills, in denen der Rest vorgegeben ist.",
          "korrektur": "Beim Pfeileholen rechnen und auf dem Rückweg den Plan für die nächste Aufnahme festlegen."
        },
        {
          "bild": "Du bleibst nach der Scoring-Phase auf einem ungeraden Rest unter 40 stehen",
          "ursache": "Mit dem letzten Pfeil der Aufnahme wurde blind gescort statt gestellt.",
          "korrektur": "Ab etwa 100 Rest vor dem dritten Pfeil rechnen: Lässt T20 oder S20 einen guten Rest? Sonst gezielt auf ein Single stellen."
        }
      ],
      "merke": [
        "Spieltag heißt: Jeder Pfeil zählt, keine Wiederholungen.",
        "Ein Leg hat zwei Phasen: Scoring bis in die Zone, dann Finish. Miss beide.",
        "Rest rechnen beim Pfeileholen, nicht an der Linie."
      ]
    },
    "aufwaermen": {
      "text": "Die Einwurf-Sequenz für Spieltage: 3 Pfeile aufs Bull, 6 Aufnahmen auf die T20, dann je 3 Pfeile auf D20, D16, D10 und D8.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t51-d1",
        "titel": "Scoring-Phase 301: bis in die Zone",
        "minuten": 10,
        "prio": 1,
        "wie": "<p>Spiele dreimal von 301 abwärts, bis dein Rest bei 60 oder weniger liegt, dann brichst du ab. Zähle bei jedem Durchgang die Darts.</p>\n<p>Liegt dein Rest vor dem letzten Pfeil einer Aufnahme knapp über 60, darfst du gezielt in die Zone stellen, zum Beispiel bei 77 Rest auf die S17 für 60. Trag deinen besten Durchgang ein.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts von 301 bis Rest 60 oder weniger (bester von 3)"
        },
        "ziel": {
          "leicht": 18,
          "normal": 15,
          "schwer": 12
        },
        "tipp": "Bleibst du oft auf 62 bis 70 hängen, ist das kein Problem: Genau diese Reste lernst du morgen als Triple-Doppel-Wege.",
        "varianten": {
          "leichter": "Die Zone reicht heute bis 80 Rest.",
          "schwerer": "Ein Durchgang zählt nur, wenn der Rest am Ende gerade ist oder ein Standardweg von 41 bis 60."
        }
      },
      {
        "id": "t51-d2",
        "titel": "Drei Legs gegen den Schatten (27 Darts)",
        "minuten": 18,
        "prio": 2,
        "wie": "<p>Spiele 3 Legs 301 Double-Out. Dein Schatten checkt jedes Leg mit dem 27. Dart. Checkst du in 27 Darts oder weniger, gewinnst du das Leg, sonst gewinnt der Schatten. Ein Bust kostet die ganze Aufnahme, wie im Match.</p>\n<p>Gewinnst du zwei oder drei Legs, senkst du das Limit beim nächsten Spieltag um einen Dart, so sieht es die Regel des Spiels vor. Notiere für jedes Leg die Darts bis zur Zone und die Darts danach.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 3,
          "label": "Gewonnene Legs gegen den Schatten (von 3)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Schau während des Legs nicht auf die Darts-Zahl des Schattens. Du spielst deinen Pfeil, nicht seine Zahl.",
        "varianten": {
          "leichter": "Der Schatten checkt mit dem 30. Dart.",
          "schwerer": "Der Schatten checkt mit dem 24. Dart."
        }
      },
      {
        "id": "t51-d3",
        "titel": "101 in sechs Darts: Best of 11",
        "minuten": 14,
        "prio": 2,
        "wie": "<p>Elf Versuche, jeweils bei 101 Rest und mit höchstens 6 Darts (zwei Aufnahmen), Double-Out und Bust-Regel. Jeder Check ist ein gewonnenes Leg gegen dich selbst. Diese Form ist die leichtere Fassung des Spiels Advanced 201, das der Ex-Profi Paul Nicholson beschrieben hat.</p>\n<p>Plan für die erste Aufnahme: T20 lässt 41 (S9, dann D16), S20 lässt 81 (T19, dann D12). Rechne nach jedem Pfeil neu.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 11,
          "label": "Gecheckte 101er mit 6 Darts (von 11 Versuchen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Nach einer schwachen ersten Aufnahme gilt: lieber mit dem dritten Pfeil auf ein gutes Doppel stellen als blind scoren.",
        "varianten": {
          "leichter": "8 Darts statt 6.",
          "schwerer": "Spiele echtes Best of 11: Schluss, sobald du 6 Siege oder 6 Niederlagen hast, und nur 6 Siege zählen als gewonnen."
        }
      },
      {
        "id": "t51-d4",
        "titel": "Matchdart-Serie: 2 bis 60",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Ziehe 15 zufällige Reste zwischen 2 und 60 (App, Würfel oder Zettel). Für jeden hast du genau eine Aufnahme, als stünde dein Gegner schon auf seinem Doppel.</p>\n<p>Gerade Reste bis 40 gehen direkt aufs Doppel, ungerade erst aufs Setup-Single, 41 bis 60 nach deinem festen Weg. Zähle die Checks.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Reste mit einer Aufnahme (von 15)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Bei ungeradem Rest ist der erste Pfeil kein Doppel-Pfeil. Wer ihn trotzdem aufs Doppel wirft, kann damit gar nicht checken.",
        "varianten": {
          "leichter": "Zwei Aufnahmen pro Rest.",
          "schwerer": "Nur Reste zwischen 41 und 60."
        }
      },
      {
        "id": "t51-d5",
        "titel": "Kleine Reste ohne Bust",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Ziehe 15 zufällige Reste zwischen 2 und 16. Pro Rest hast du eine Aufnahme. Bei kleinen Resten droht der Bust: Rest 1 ist nicht spielbar, und ein Pfeil zu viel kostet die Aufnahme.</p>\n<p>Spiele ungerade Reste über das Single, das ein Doppel lässt: 15 = S7, dann D4. 13 = S5, dann D4. 11 = S3, dann D4. 9 = S1, dann D4. 7 = S3, dann D2. 5 = S1, dann D2. 3 = S1, dann D1. Zähle die Checks und notiere die Busts.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte kleine Reste (von 15)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Landet ein Pfeil auf ein kleines Doppel innen im Single, halbiert sich der Rest. Bei 8 Rest bleiben nach der Single 4 noch 4, also D2.",
        "varianten": {
          "leichter": "Nur gerade Reste von 2 bis 16.",
          "schwerer": "Jeder Bust kostet zusätzlich eine Strafaufnahme auf die D1."
        }
      },
      {
        "id": "t51-d6",
        "titel": "Leg-Protokoll: 301 mit Ansage",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele 2 Legs 301 und sag vor jeder Aufnahme laut deinen Rest und deinen Plan, zum Beispiel „141, T20, T19, D12“ oder „95, auf die T20, dann neu rechnen“.</p>\n<p>Schreib nach jedem Leg drei Zahlen auf: Darts bis zur Zone (60 oder weniger), Darts in der Zone und Pfeile aufs Doppel. Entscheide danach, welche Phase dich am meisten gekostet hat.</p>",
        "eingabe": {
          "typ": "erledigt",
          "label": "Zwei Legs mit Ansage und Protokoll gespielt"
        },
        "tipp": "Wenn du für die Ansage lange überlegen musst, ist das ein Hinweis auf einen Weg, der noch nicht sitzt. Schreib ihn auf eine Karteikarte.",
        "varianten": {
          "leichter": "Nur ein Leg.",
          "schwerer": "Zusätzlich vor jedem Pfeil im Finish-Bereich laut ansagen, was nach einem Single bleibt."
        }
      }
    ],
    "challenge": {
      "id": "t51-c",
      "titel": "Das Spieltag-Leg",
      "minuten": 12,
      "wie": "<p>Spiele 2 Legs 301 Double-Out wie im Match: Routine bei jedem Pfeil, Bust-Regel, Rest nach jeder Aufnahme laut ansagen, keine Wiederholungen. Trag die Darts deines besseren Legs ein.</p>",
      "eingabe": {
        "typ": "darts",
        "label": "Darts im besseren von 2 Legs 301"
      },
      "medaillen": {
        "bronze": 26,
        "silber": 22,
        "gold": 19
      }
    },
    "reflexion": "In welcher Phase haben deine Legs heute die meisten Pfeile gekostet: im Scoring bis zur Zone oder im Finish? Was folgt daraus für die nächsten Trainingstage?",
    "hausaufgabe": "Spiel im Kopf drei Legs 301: Starte bei 301, zieh nach jeder Aufnahme eine ausgedachte Punktzahl ab (zum Beispiel 45, 60, 26, 81) und sag laut, was du mit dem Rest planst, bis du ausgecheckt hast."
  },
  {
    "tag": 52,
    "stufe": 3,
    "titel": "Zwei-Dart-Finishes 61–80",
    "fokus": "checkout",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Vorgestern hast du die Reste bis 60 gelernt: Single, dann Doppel. Ab 61 reicht ein Single nicht mehr, um mit dem zweiten Pfeil auf ein Doppel zu kommen. Die Formel lautet jetzt: <b>erst ein Triple, dann ein Doppel</b>. Das klingt nach einem großen Sprung, ist aber machbar, wenn du verstehst, wie gute Wege gebaut sind.</p>\n<p>Die Standardwege im Bereich 61 bis 80 aus dem Recherche-Dossier des Kurses sind zum Beispiel <b>80: T20 D10</b>, <b>76: T20 D8</b>, <b>72: T16 D12</b>, <b>70: T10 D20</b>, <b>64: T16 D8</b> und <b>62: T10 D16</b>. Für die beiden Reste 61 und 65 gibt es eine Besonderheit: Sie laufen über das Single-Bull, <b>61: 25 D18</b> und <b>65: 25 D20</b>. Die vollständige Tabelle findest du in der Vertiefung.</p>\n<p>Das Entscheidende ist nicht das Auswendiglernen, sondern das Prinzip dahinter: <b>Gute Wege lassen nach einem Single noch eine Chance.</b> Nimm die 80. Du wirfst auf die T20 und triffst nur die Single 20. Dann bleiben 60, und mit zwei Pfeilen spielst du S20 D20. Oder die 64: Die T16 geht daneben in die Single 16, es bleiben 48, also S16 D16. In beiden Fällen ist das Finish nicht verloren, sondern nur einen Schritt länger.</p>\n<p>Das ist der Grund, warum viele Spieler in diesem Bereich Triples bevorzugen, deren Single danach einen Rest von höchstens 60 lässt. Und es ist ein Grund, warum du <b>Triples nimmst, die du ohnehin trainierst</b>. T20, T19, T18 und T16 kennst du aus den Scoring-Tagen. Die T13 oder T10 wirfst du seltener, deshalb übst du sie heute gezielt.</p>\n<p>Realistisch betrachtet: Einen Rest zwischen 61 und 80 mit einer einzigen Aufnahme zu checken, gelingt auf deinem Niveau nur gelegentlich, vielleicht in jedem zehnten Versuch. Mit zwei Aufnahmen sieht es deutlich besser aus. Deshalb ist die wichtigste Fähigkeit heute nicht der perfekte Zwei-Pfeil-Check, sondern das saubere Weiterspielen nach einem halben Treffer.</p>\n<p>Ein Wort zur Ruhe: Ein Triple als erster Finish-Pfeil fühlt sich anders an als ein Triple beim Scoring, obwohl es dieselbe Bewegung ist. Behandle es auch so. Gleiche Routine, gleiches Tempo, und erst nach dem Pfeil wird gerechnet.</p>",
      "vertiefung": [
        {
          "titel": "Die Standardwege 61 bis 80",
          "html": "<p>Alle Wege stammen aus der geprüften Tabelle des Recherche-Dossiers. In Klammern stehen verbreitete Alternativen.</p>\n<ul>\n<li><b>61 bis 65:</b> 61: 25 D18 (T15 D8) · 62: T10 D16 · 63: T13 D12 · 64: T16 D8 · 65: 25 D20 (T19 D4)</li>\n<li><b>66 bis 70:</b> 66: T10 D18 · 67: T17 D8 · 68: T20 D4 (T16 D10) · 69: T19 D6 (T15 D12) · 70: T10 D20 (T18 D8)</li>\n<li><b>71 bis 75:</b> 71: T13 D16 · 72: T16 D12 · 73: T19 D8 · 74: T14 D16 · 75: T17 D12</li>\n<li><b>76 bis 80:</b> 76: T20 D8 · 77: T19 D10 (T15 D16) · 78: T18 D12 · 79: T13 D20 (T19 D11) · 80: T20 D10 (T16 D16)</li>\n</ul>\n<p>Lernhilfe: Viele Wege lassen sich aus deinen Lieblingsdoppeln ableiten. Rest minus 32 ergibt ein Triple für D16 (71 − 32 = 39 = T13), Rest minus 40 eins für D20 (70 − 40 = 30 = T10). Wenn die Rechnung kein Triple ergibt, nimmst du ein anderes Doppel, zum Beispiel D12 oder D8.</p>\n<p>Ob du am Ende die Hauptwege oder die Alternativen nimmst, ist zweitrangig. Wichtig ist auch hier: ein fester Weg pro Zahl. Wenn du ein Triple in der Liste gar nicht magst, wähle die Alternative und streiche den Hauptweg auf deinem Zettel durch.</p>"
        },
        {
          "titel": "Das Single-Prinzip: Was bleibt, wenn das Triple danebengeht?",
          "html": "<p>Der erste Pfeil eines Weges ab 61 trifft auf deinem Niveau öfter das Single als das Triple. Ein guter Weg ist deshalb einer, bei dem auch das Single noch zu einem brauchbaren Rest führt. Ein paar Beispiele, nachgerechnet:</p>\n<ul>\n<li><b>80: T20 D10.</b> Single 20 lässt 60, also S20 D20 mit zwei Pfeilen.</li>\n<li><b>72: T16 D12.</b> Single 16 lässt 56, also S16 D20.</li>\n<li><b>70: T10 D20.</b> Single 10 lässt 60, also S20 D20.</li>\n<li><b>64: T16 D8.</b> Single 16 lässt 48, also S16 D16.</li>\n<li><b>62: T10 D16.</b> Single 10 lässt 52, also S20 D16.</li>\n</ul>\n<p>Bei manchen Hauptwegen klappt das nicht so schön. 79 über T13 D20: Single 13 lässt 66, das ist wieder ein Triple-Finish. Die Alternative 79 über T19 D11 hätte nach einer Single 19 genau 60 Rest, was mit zwei Pfeilen über das Single geht. Dafür endet sie auf der D11, die kaum jemand trainiert. Du siehst: Jeder Weg ist ein Kompromiss.</p>\n<p>Die Faustregel für dich: Wenn nach dem Single ein Rest zwischen 41 und 60 übrig bleibt, hast du mit zwei Pfeilen weiterhin eine Single-Doppel-Chance. Das ist der Grund, warum die Wege über T20 und T16 in diesem Bereich so beliebt sind.</p>"
        },
        {
          "titel": "Profi-Wissen: Kleinere Triples sind trainierbar",
          "html": "<p>In einer wissenschaftlichen Auswertung von PDC-Daten der Saison 2019 lagen die Top 16 auf der T20 bei etwa 41 Prozent und auf der T19 bei knapp 42 Prozent, auf der T18 nur noch bei etwa 37 Prozent und auf der T17 bei etwa 34 Prozent. Die Quoten fallen also von T20 und T19 zu den kleineren Triples ab. Naheliegend ist, dass seltener gespielte Felder weniger geübt sind; bewiesen ist dieser Grund durch die Auswertung aber nicht.</p>\n<p>Für dich hat das zwei Folgen. Erstens: Wenn dir T13, T14 oder T10 schwerfallen, liegt das sehr wahrscheinlich vor allem an fehlender Übung, nicht an deiner Begabung. Zweitens: Ein paar Minuten gezieltes Training auf diesen Feldern bringen dir im Finish mehr, als du denkst, weil viele Wege zwischen 61 und 88 über genau diese Triples laufen.</p>\n<p>Ein englischer Händler-Ratgeber empfiehlt dafür einen Drill namens Clutch Trebles: je neun Pfeile auf T16, T15, T14, T13, T12, T11 und T10. Das sind die Triples, die für Finishes von etwa 62 bis 88 wichtig sind. Du findest ihn heute bei den Drills.</p>\n<p>Ein kleiner Trick beim Zielen auf diese Felder: Die 10, 15 und 16 liegen in der unteren Hälfte des Boards, die 12, 13 und 14 in der oberen, die 11 ganz links. Auf die unteren Felder werfen viele Spieler zu tief, weil der Blick nach unten wandert und der Arm unbewusst mitsinkt. Fixiere den Punkt bewusst und halte dein normales Tempo.</p>"
        },
        {
          "titel": "Das Single-Bull als Weg: 61 und 65",
          "html": "<p>Zwei Reste in diesem Bereich laufen klassisch über das Single-Bull, also den grünen Ring mit 25 Punkten. 61 = 25 D18 und 65 = 25 D20. Warum nicht über ein Triple?</p>\n<p>Ein Grund ist die Größe. Der grüne Ring ist zwar schmal, aber er umschließt das ganze Bullseye. Rechnet man die Flächen aus den Standardmaßen des Boards aus, ist der grüne Ring etwa zweieinhalbmal so groß wie ein einzelnes Triple-Feld. Ein zweiter Grund: Er liegt in der Mitte. Ein Fehlwurf landet in irgendeinem Segment, der Rest bleibt aber meist im Bereich 41 bis 60 und damit spielbar.</p>\n<p>Und manchmal landest du sogar im Bullseye. Dann bleiben bei 61 noch 11 (S3 D4) und bei 65 noch 15 (S7 D4). Nicht ideal, aber immer noch ein Finish.</p>\n<p>Die Alternativen über Triples sind ebenfalls gut: 61 über T15 D8, 65 über T19 D4. Hier landest du nach einer Single 15 bei 46 und nach einer Single 19 bei 46. Beides geht mit S6 D20 oder S14 D16.</p>\n<p>Probiere heute im Zusatzdrill beide Varianten. Wer das Bull aus dem Bull-Training noch frisch im Arm hat, ist mit dem 25er-Weg oft überrascht, wie gut er funktioniert.</p>"
        },
        {
          "titel": "Mentales: Ein Pfeil nach dem anderen",
          "html": "<p>Bei einem Triple-Doppel-Weg passiert im Kopf oft Folgendes: Noch bevor der erste Pfeil fliegt, denkst du schon an das Doppel. Das ist verständlich, denn dort entscheidet sich das Leg. Aber es kostet Konzentration beim Pfeil, der gerade dran ist.</p>\n<p>Trainer empfehlen deshalb ein einfaches Prinzip: <b>Ein Pfeil nach dem anderen.</b> Der Weg wird vor der Aufnahme festgelegt. Danach gehört deine ganze Aufmerksamkeit dem aktuellen Pfeil. Erst wenn er steckt, kommt der nächste dran, mit neuem Rest und gegebenenfalls neuem Weg.</p>\n<p>Eine passende Erkenntnis aus der Forschung: In einer großen Auswertung von über 32.000 Checkout-Würfen von PDC-Profis fanden Forscher im Mittel keinen Leistungseinbruch unter Druck, aber auch keinen Zugewinn. Einzelne Spieler wichen ab. Die Profis sind also nicht immun gegen Druck, aber ihre Routine hält im Schnitt. Genau diese Routine baust du gerade auf.</p>\n<p>Ein praktischer Vorschlag: Leg dir für Finish-Aufnahmen einen kleinen Zusatz zu deiner normalen Routine zu, etwa einen bewussten Ausatemzug vor jedem Doppelpfeil. Wichtig ist nur, dass er immer gleich ist und kurz bleibt. Zu lange Pausen über dem Ziel erhöhen die Anspannung eher, als dass sie helfen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Nach einem Single auf dem Triple weißt du nicht weiter",
          "ursache": "Der Weg wurde auswendig gelernt, aber nicht verstanden.",
          "korrektur": "Für jeden Hauptweg auch den Rest nach dem Single lernen (80 → 60, 64 → 48, 72 → 56)."
        },
        {
          "bild": "Die unteren Triples T10, T15 und T16 gehen oft zu tief",
          "ursache": "Der Blick wandert nach unten, der Arm sinkt mit.",
          "korrektur": "Zielpunkt bewusst fixieren und das gewohnte Tempo halten; Clutch-Trebles-Drill regelmäßig einbauen."
        },
        {
          "bild": "Du triffst das Triple, aber dann zittert der Doppelpfeil",
          "ursache": "Die Erwartung springt nach dem ersten Treffer hoch.",
          "korrektur": "Nach dem Triple einen ruhigen Ausatemzug, dann dieselbe Routine wie beim ersten Pfeil."
        },
        {
          "bild": "Bei 61 und 65 wirfst du aufs Bullseye statt auf den grünen Ring",
          "ursache": "Der Zielpunkt Bull ist mit 50 verknüpft.",
          "korrektur": "Für 25er-Wege bewusst eine Stelle im grünen Ring anvisieren, zum Beispiel den oberen Teil."
        },
        {
          "bild": "Du wechselst den Weg mitten in der Aufnahme ohne Grund",
          "ursache": "Unsicherheit oder Bauchgefühl ändern den Plan.",
          "korrektur": "Den Weg nur ändern, wenn ein Pfeil anders gelandet ist als geplant. Sonst bleibt der Plan."
        }
      ],
      "merke": [
        "Ab 61: erst ein Triple, dann ein Doppel.",
        "Gute Wege lassen nach einem Single noch eine Chance: 80 → 60, 64 → 48.",
        "Lieber Triples, die du beim Scoring ohnehin trainierst."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. 2 Aufnahmen auf die T20, 2 auf die T16 und je 3 Pfeile auf D8, D10 und D12.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t52-d1",
        "titel": "Finish-Leiter 61 bis 80",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Spiele die Reste 61 bis 80 der Reihe nach, für jeden Rest eine Aufnahme (3 Darts). Weg vorher ansagen. Trifft der erste Pfeil nur das Single, spielst du den neuen Rest mit den zwei übrigen Pfeilen weiter.</p>\n<p>Zähle die gecheckten Reste. Notiere außerdem, bei wie vielen Aufnahmen du nach dem ersten Pfeil noch eine Finish-Chance hattest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Gecheckte Reste 61–80 (von 20 Aufnahmen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 4
        },
        "tipp": "Zwei Checks klingen wenig, aber genau das ist auf deinem Niveau ein gutes Ergebnis. Wichtiger ist, dass du nach jedem Pfeil richtig weiterspielst.",
        "varianten": {
          "leichter": "Zwei Aufnahmen (6 Darts) pro Rest, dann aber nur die Reste 61 bis 70.",
          "schwerer": "Die Reste in zufälliger Reihenfolge spielen."
        }
      },
      {
        "id": "t52-d2",
        "titel": "Kleine Doppel stärken",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Die Wege zwischen 61 und 80 enden oft auf D8, D10, D12 oder D18. Wirf je 15 Darts (5 Aufnahmen) auf D8, D10, D12 und D18, insgesamt 60 Darts, und zähle die Treffer.</p>\n<p>Notiere die vier Werte getrennt. Merkst du einen deutlichen Unterschied, ist das wertvolle Information für deine Wegewahl.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Doppel-Treffer auf D8, D10, D12, D18 (von 60 Darts)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 8,
          "schwer": 11
        },
        "tipp": "D8 und D12 liegen links unten bzw. links oben. Wer dort viele Pfeile innen im Single hat, wirft vermutlich aus Angst vor dem Aus zu vorsichtig.",
        "varianten": {
          "leichter": "Nur D8 und D10, je 15 Darts, Ziel halbieren.",
          "schwerer": "Nach jedem Treffer zum nächsten Doppel wechseln; Ziel bleibt gleich."
        }
      },
      {
        "id": "t52-d3",
        "titel": "Clutch Trebles T16 bis T10",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Wirf je 9 Darts (3 Aufnahmen) auf T16, T15, T14, T13, T12, T11 und T10, insgesamt 63 Darts. Gezählt werden nur Triple-Treffer.</p>\n<p>Notiere zusätzlich, auf welchen Triples du nicht einmal das Segment getroffen hast. Das sind die Felder, die du in der Hausaufgabe im Kopf durchgehst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 63,
          "label": "Triple-Treffer T10 bis T16 (von 63 Darts)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Bei den unteren Feldern hilft es, den Pfeil beim Ausholen einen Hauch tiefer vor das Auge zu nehmen, statt den ganzen Arm abzusenken.",
        "varianten": {
          "leichter": "Zähle Pfeile im richtigen Segment; Ziel dann leicht 30, normal 36, schwer 42.",
          "schwerer": "12 Darts pro Triple (84 Darts), Ziel um ein Drittel erhöhen."
        }
      },
      {
        "id": "t52-d4",
        "titel": "Zwei Aufnahmen pro Rest",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele die geraden Reste 62, 64, 66 … bis 80 (zehn Reste) mit je zwei Aufnahmen (6 Darts). Das ist die realistische Situation im Leg, wenn du auf einem dieser Reste stehst.</p>\n<p>Zähle die gecheckten Reste und notiere, in welcher Aufnahme der Check kam.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 10,
          "label": "Gecheckte Reste mit 6 Darts (von 10)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Nach einem Single auf dem Triple stehst du meist zwischen 41 und 60. Jetzt greift der Weg von vorgestern: Single, dann Doppel.",
        "varianten": {
          "leichter": "Drei Aufnahmen (9 Darts) pro Rest.",
          "schwerer": "Die ungeraden Reste 61 bis 79."
        }
      },
      {
        "id": "t52-d5",
        "titel": "Der halbe Treffer",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Simuliere, dass dein erster Pfeil nur das Single getroffen hat. Starte deshalb direkt bei diesen Resten und spiele sie mit <b>zwei Pfeilen</b>: 60 (nach 80), 56 (nach 76 und nach 72), 52 (nach 62), 48 (nach 64), 46 (nach 61 über T15). Jeden Rest dreimal, also 15 Versuche.</p>\n<p>Zähle die Checks. Der Drill trainiert genau den Moment, in dem viele Spieler aufgeben, obwohl das Finish noch lebt.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Reste mit 2 Darts (von 15)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Sag vor jedem Versuch: „Ich habe zwei Pfeile, der Weg ist …“. Das holt dich aus dem Gefühl, gerade etwas verloren zu haben.",
        "varianten": {
          "leichter": "Drei Pfeile pro Versuch.",
          "schwerer": "Ein Versuch zählt nur, wenn der Single-Pfeil im äußeren Single-Feld landet."
        }
      },
      {
        "id": "t52-d6",
        "titel": "61 und 65 über das Single-Bull",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele 10-mal 61 über <b>25 D18</b> und 10-mal 65 über <b>25 D20</b>, jeweils eine Aufnahme. Landet der erste Pfeil nicht im grünen Ring, rechnest du neu (zum Beispiel 61 mit S18: 43 Rest, also S11 D16).</p>\n<p>Zähle die Checks. Probiere zum Vergleich in den letzten vier Versuchen den Triple-Weg (61: T15 D8, 65: T19 D4).</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 20,
          "label": "Gecheckte Reste 61 und 65 (von 20 Aufnahmen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Landet dein erster Pfeil im Bullseye statt im Ring, ist das kein Fehler: 61 minus 50 lässt 11 (S3 D4), 65 minus 50 lässt 15 (S7 D4).",
        "varianten": {
          "leichter": "Zwei Aufnahmen pro Versuch.",
          "schwerer": "Gezählt werden nur Checks mit höchstens zwei Pfeilen."
        }
      },
      {
        "id": "t52-d7",
        "titel": "Klammer-Leiter bis 80",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Ein Spiel nach dem Vorbild einer bekannten Darts-App: Es gibt drei Klammern mit Punkten: 2–40 = 1 Punkt, 41–60 = 2 Punkte, 61–80 = 3 Punkte. Du startest in der mittleren Klammer. Ziehe einen zufälligen Rest aus deiner aktuellen Klammer und spiele ihn mit einer Aufnahme.</p>\n<p>Gecheckt: Punkte der Klammer bekommen und eine Klammer höher. Nicht gecheckt: eine Klammer tiefer (nie unter 2–40). Spiele 20 Reste und trag deine Punkte ein.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 60,
          "label": "Punkte nach 20 Resten"
        },
        "ziel": {
          "leicht": 4,
          "normal": 7,
          "schwer": 10
        },
        "tipp": "Die Klammer 2–40 ist kein Strafbereich, sondern dein Fundament. Wer dort ruhig checkt, kommt schnell wieder hoch.",
        "varianten": {
          "leichter": "Zwei Aufnahmen pro Rest in der Klammer 61–80.",
          "schwerer": "Zusätzliche Klammer 81–100 mit 4 Punkten."
        }
      }
    ],
    "challenge": {
      "id": "t52-c",
      "titel": "Zufalls-Checkout 61–80",
      "minuten": 10,
      "wie": "<p>Ziehe 10 zufällige Reste zwischen 61 und 80. Für jeden Rest hast du zwei Aufnahmen (6 Darts). Weg ansagen, nach jedem Pfeil neu rechnen, Bust vermeiden.</p>\n<p>Zähle die gecheckten Reste.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Gecheckte Reste (von 10)"
      },
      "medaillen": {
        "bronze": 2,
        "silber": 3,
        "gold": 5
      }
    },
    "reflexion": "Bei welchem Weg zwischen 61 und 80 hast du heute zum ersten Mal verstanden, warum er so gebaut ist?",
    "hausaufgabe": "Geh die Reste 61 bis 80 im Kopf durch und sag zu jedem den Weg und den Rest nach einem Single. Wo du stockst, schreib den Weg auf eine Karteikarte."
  },
  {
    "tag": 53,
    "stufe": 3,
    "titel": "Leichter Tag: spielen, durchatmen, dranbleiben",
    "fokus": "mental",
    "minuten": 40,
    "test": false,
    "lektion": {
      "html": "<p>Hinter dir liegen anstrengende Tage: Bogey-Zahlen, die Wege von 41 bis 80 und ein Spieltag. Morgen schließt du mit den Wegen von 81 bis 100 die Lücke, danach folgen Catch 40 und 121, zwei der längsten Einheiten dieser Stufe. Heute ist deshalb ein <b>leichter Tag</b>. Das ist kein Ausruhen auf Kosten des Fortschritts, sondern Teil des Plans.</p>\n<p>Warum leichte Tage? Fortschritt im Darts verläuft in Wellen, nicht als gerade Linie. Das Recherche-Dossier des Kurses schlägt für jede Stufe ausdrücklich einen leichteren Tag mit aktiver Erholung vor. Die allgemeine Lernforschung stützt die Idee: Üben, das auf mehrere Einheiten mit Pausen verteilt ist, schneidet beim Behalten besser ab als langes Üben am Stück. Erholung ist also kein verlorener Tag, sondern die Zeit, in der sich das Gelernte setzt.</p>\n<p>Leicht heißt aber nicht beliebig. Du spielst heute bekannte Trainingsspiele, die Spaß machen und trotzdem genau das trainieren, was du brauchst: Shanghai für die Präzision auf kleinen Zahlen, Cricket und Mickey Mouse für das Treffen auf wechselnden Feldern, das Bull für deine Streuung. Rechnen und Finish-Wege treten heute in den Hintergrund. Dein Kopf darf durchatmen.</p>\n<p>Der Kern-Drill ist bewusst kurz. Wer nur 15 Minuten hat, spielt zwei Runden Shanghai und die Challenge und ist fertig. Wer mehr Zeit hat, sucht sich aus dem Pool aus, worauf er Lust hat. Eine Regel bleibt: Auch beim Spaßspiel wirfst du jeden Pfeil mit deiner Routine. Lockerheit kommt aus dem Kopf, nicht aus einem schlampigen Wurf.</p>\n<p>Nutze den Tag auch für einen Blick auf deinen Körper. Wie fühlen sich Schulter, Ellenbogen und Finger nach den letzten Tagen an? Ein leichtes Ziehen nach langen Einheiten kennen viele Spieler. Schmerz ist dagegen immer ein Stoppsignal, und keine Challenge rechtfertigt Training mit Schmerzen.</p>\n<p>Und zum Schluss ein Gedanke zur Gewohnheit: Du trainierst inzwischen seit Wochen regelmäßig. Eine bekannte Studie zur Gewohnheitsbildung zeigt, dass genau diese Phase entscheidet, ob Training zur Selbstverständlichkeit wird. Ein leichter Tag, an dem du trotzdem ans Board gehst, stärkt diese Gewohnheit mehr als ein ausgefallener.</p>",
      "vertiefung": [
        {
          "titel": "Warum Fortschritt in Wellen kommt",
          "html": "<p>Wer seine Werte über Wochen notiert, sieht selten eine schöne, gleichmäßig steigende Kurve. Typischer ist ein Muster aus Sprüngen und Plateaus: ein paar Tage mit spürbarem Fortschritt, dann eine Phase, in der sich scheinbar nichts tut, manchmal sogar ein kleiner Rückschritt.</p>\n<p>Das Recherche-Dossier des Kurses beschreibt zwei Ursachen. Die erste ist die sogenannte Umbau-Delle: Nach einer Änderung an der Technik wird man oft kurz schlechter, weil die alte Bewegung noch eingeschliffen ist und die neue noch nicht sitzt. Die zweite hat mit der Art des Übens zu tun. Am Umschalt-Tag hast du gelesen, dass gemischtes Üben mit wechselnden Zielen sich schlechter anfühlt als geblocktes, aber oft besser im Gedächtnis bleibt. In den Finish-Tagen übst du fast nur noch gemischt, mit zufälligen Resten und wechselnden Doppeln. Dass sich das zäh anfühlt, ist kein Zeichen von Stillstand.</p>\n<p>Was hilft? Erstens: Schau auf Zeiträume, nicht auf einzelne Tage. Vergleiche Wochen, nicht Einheiten. Zweitens: Ändere nichts, nur weil ein Tag schlecht war. Drittens: Plane leichte Tage wie heute bewusst ein. Wer jeden Tag am Limit trainiert, verwechselt Ermüdung leicht mit fehlendem Fortschritt.</p>\n<p>Ein Plateau ist oft die Phase, in der sich eine neue Fähigkeit festigt. Der Sprung danach kommt meist dann, wenn man am wenigsten damit rechnet.</p>"
        },
        {
          "titel": "Gewohnheit: was die 66 Tage bedeuten",
          "html": "<p>Eine Studie des University College London (Lally und Kollegen) hat untersucht, wie lange es dauert, bis eine neue tägliche Handlung zur Gewohnheit wird. Im Mittel brauchten die Teilnehmenden 66 Tage, bis die Handlung weitgehend automatisch lief. Die Spannbreite war groß, und manche brauchten deutlich länger.</p>\n<p>Zwei weitere Befunde sind für dein Training besonders wichtig. Ein einzelner verpasster Tag beeinträchtigte die Gewohnheitsbildung nicht nennenswert. Wer dagegen sehr unregelmäßig übte, bildete gar keine Gewohnheit aus. Es kommt also nicht auf Perfektion an, sondern auf Regelmäßigkeit.</p>\n<p>Deshalb zählt der Kurs Trainingstage, nicht Kalendertage. Wer einen Tag auslässt, macht beim nächsten Mal einfach mit dem nächsten Kurstag weiter. Kein Grund für ein schlechtes Gewissen und kein Grund, zwei Einheiten an einem Tag nachzuholen.</p>\n<p>Was du aber vermeiden solltest, sind lange Lücken. Wenn du merkst, dass dein Training unregelmäßig wird, hilft ein fester Rahmen: dieselbe Uhrzeit, ein kurzer Mindestumfang von 15 Minuten und ein Ritual zum Start, etwa die ersten drei Pfeile immer aufs Bull. Genau dafür gibt es leichte Tage wie heute. Sie halten die Gewohnheit am Leben, auch wenn die Energie mal fehlt.</p>"
        },
        {
          "titel": "Belastung im Blick: Arm, Ellenbogen, Pausen",
          "html": "<p>Darts sieht harmlos aus, aber wer täglich mehrere hundert Pfeile wirft, belastet immer dieselben Muskeln und Sehnen. Das Recherche-Dossier des Kurses hat nach Studien zu Verletzungen im Darts gesucht und keine belastbaren gefunden. Ratgeber beschreiben vor allem Ellenbogenbeschwerden durch wiederholte Belastung und raten zu Aufwärmen, Pausen und sofortigem Aufhören bei Schmerz.</p>\n<p>Aus anderen Wurfsportarten gibt es bessere Daten. Im Handball senkte ein strukturiertes Schulter-Aufwärmprogramm in einer großen Studie das Risiko für Schulterprobleme spürbar. Darts belastet die Schulter viel weniger als Handball, deshalb taugt das nur als Analogie. Sie spricht aber dafür, die zwei bis fünf Minuten Aufwärmen nie wegzulassen.</p>\n<p>Für lange Einheiten nennt der Kurs einfache Regeln: Ab etwa 45 Minuten alle 20 bis 25 Minuten eine Pause von drei bis fünf Minuten. Kein Kurstag verlangt mehr als 90 Minuten, und wer müde wird, hört lieber früher auf. Müde Wiederholungen prägen eine schlechte Bewegung ein.</p>\n<p>Und die wichtigste Regel: Schmerz ist ein Stoppsignal. Wer anhaltende Beschwerden im Ellenbogen, im Handgelenk oder in der Schulter hat, sollte pausieren und ärztlichen Rat einholen. Der Kurs ersetzt keine medizinische Beratung.</p>"
        },
        {
          "titel": "Die Spiele des Tages: Regeln auf einen Blick",
          "html": "<p><b>Shanghai:</b> Jede Runde hat eine Zahl, Runde 1 die 1, Runde 2 die 2 und so weiter. Pro Runde wirfst du eine Aufnahme, und nur die aktive Zahl zählt, mit ihrem Feldwert. Triffst du in einer Aufnahme Single, Doppel und Triple derselben Zahl, ist das ein Shanghai. Im Duell gewinnt man damit sofort, solo gibt es im Kurs 100 Bonuspunkte. Heute spielst du das Kurzspiel von 1 bis 7.</p>\n<p><b>Cricket allein:</b> Die Zahlen 15 bis 20 und das Bull müssen je dreimal getroffen werden. Ein Triple zählt drei Treffer, ein Doppel zwei, ein Single einen. Beim Bull zählt das Single-Bull einen Treffer, das Bullseye zwei. Im Duell punktet man auf offenen Zahlen, solo zählst du einfach die Darts, bis alles geschlossen ist.</p>\n<p><b>Mickey Mouse:</b> Funktioniert wie Cricket, nur mit den Zahlen 20 bis 12 und dem Bull, und zwar in fester Reihenfolge. Es ist länger als Cricket und fordert dich auf Zahlen, die du sonst selten anwirfst.</p>\n<p>Alle drei Spiele stammen aus der klassischen Kneipen- und Vereinspraxis und stehen in gängigen Spielesammlungen. Sie haben einen gemeinsamen Vorteil: Du zielst ständig auf Triples, ohne dass ein Fehlwurf wirklich wehtut. Genau das macht sie zu idealen Spielen für einen leichten Tag.</p>"
        },
        {
          "titel": "Spielen mit Partner: wenn jemand mitmacht",
          "html": "<p>Ein leichter Tag ist eine gute Gelegenheit, Freunde oder Familie ans Board zu holen. Alle Spiele von heute funktionieren auch zu zweit oder in der Gruppe, und viele machen gemeinsam sogar mehr Spaß.</p>\n<p>Beim <b>Cricket-Duell</b> schließt jeder die Zahlen 15 bis 20 und das Bull. Wer eine Zahl geschlossen hat, punktet darauf, solange der Gegner sie noch offen hat. Am Ende gewinnt die höhere Punktzahl. Beim <b>Shanghai-Duell</b> spielen beide dieselben Runden, und ein Shanghai beendet das Spiel sofort. <b>Killer</b> ist ein Gruppenspiel: Jeder bekommt eine Zahl, muss ihr Doppel dreimal treffen und darf danach die Leben der anderen abziehen.</p>\n<p>Der Ex-Profi Paul Nicholson hat zum Partnertraining eine interessante Unterscheidung beschrieben: Training mit Partner schärft die Wettkampfhärte, Training allein den Umgang mit Druck. Beides sollte man kombinieren. Ein Spiel gegen einen echten Menschen erzeugt eine andere Art von Anspannung als jeder Drill, auch wenn es nur ein lockeres Cricket am Abend ist.</p>\n<p>Wenn du heute allein trainierst, ist das genauso gut. Merk dir die Spiele trotzdem für Gelegenheiten, bei denen jemand mitwerfen will. Für den Kurs zählen dann einfach deine Darts oder deine Treffer wie in der Einzelversion.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Du machst aus dem leichten Tag einen Rekordversuch",
          "ursache": "Ehrgeiz; der Tag wird zum zusätzlichen Leistungstest.",
          "korrektur": "Kein Drill heute hat ein Pflichtziel. Spiel mit Freude und hör auf, solange der Arm noch frisch ist."
        },
        {
          "bild": "Du lässt den leichten Tag ganz ausfallen",
          "ursache": "Der Tag wirkt unwichtig, weil nichts Neues kommt.",
          "korrektur": "Mindestens den Kern-Drill und die Challenge werfen. Regelmäßigkeit ist die Grundlage deiner Trainingsgewohnheit."
        },
        {
          "bild": "Beim Spaßspiel verschwindet deine Routine",
          "ursache": "Lockerheit wird mit schlampigem Werfen verwechselt.",
          "korrektur": "Jeden Pfeil mit Routine werfen, auch bei Shanghai und Cricket. Locker ist der Kopf, nicht die Bewegung."
        },
        {
          "bild": "Der Arm zieht oder schmerzt, und du wirfst trotzdem weiter",
          "ursache": "Die Belastung der letzten Tage summiert sich.",
          "korrektur": "Sofort aufhören. Bei anhaltenden Beschwerden pausieren und ärztlichen Rat einholen."
        }
      ],
      "merke": [
        "Leichte Tage gehören zum Plan, nicht zur Ausnahme.",
        "Locker heißt nicht ohne Routine.",
        "Schmerz ist immer ein Stoppsignal."
      ]
    },
    "aufwaermen": {
      "text": "Ruhig starten: Schulterkreisen, Arme ausschütteln, Unterarme sanft dehnen (je 15 Sekunden). Dann 4 Aufnahmen locker auf eine Lieblingszahl, ohne zu zählen.",
      "minuten": 6
    },
    "drills": [
      {
        "id": "t53-d1",
        "titel": "Shanghai 1 bis 7: zwei Runden",
        "minuten": 8,
        "prio": 1,
        "wie": "<p>Das Kurzspiel: Runde 1 gilt der 1, Runde 2 der 2 und so weiter bis 7, je eine Aufnahme. Nur die aktive Zahl zählt, mit ihrem Feldwert. Single, Doppel und Triple derselben Zahl in einer Aufnahme sind ein Shanghai und bringen 100 Bonuspunkte.</p>\n<p>Spiele zwei Runden (42 Darts) und trag die bessere ein. Ganz entspannt: Hier geht es um Freude an kleinen Zahlen, nicht um Rekorde.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 868,
          "label": "Shanghai-Punkte 1 bis 7 (bessere von 2 Runden)"
        },
        "ziel": {
          "leicht": 55,
          "normal": 65,
          "schwer": 78
        },
        "tipp": "Ziel auf das Triple jeder Zahl. Ein Single zählt auch, ein Shanghai ist ein Geschenk, kein Plan.",
        "varianten": {
          "leichter": "Nur eine Runde.",
          "schwerer": "Eine Runde ganz ohne Treffer in der aktiven Zahl setzt deinen Stand auf 0."
        }
      },
      {
        "id": "t53-d2",
        "titel": "Cricket allein: alles schließen",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Die Zahlen 20, 19, 18, 17, 16, 15 und das Bull müssen je dreimal getroffen werden, in dieser Reihenfolge. Ein Triple zählt drei Treffer, ein Doppel zwei, ein Single einen, beim Bull das Single-Bull einen und das Bullseye zwei. Überzählige Treffer verfallen.</p>\n<p>Solo zählst du die Darts, bis alles geschlossen ist. So steht es auch in einer Spielesammlung als Einzelvariante.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts, bis 15 bis 20 und Bull geschlossen sind"
        },
        "ziel": {
          "leicht": 46,
          "normal": 40,
          "schwer": 34
        },
        "tipp": "Ein Triple schließt eine Zahl auf einen Schlag. Ziel deshalb immer aufs Triple, auch wenn nur noch ein Treffer fehlt.",
        "varianten": {
          "leichter": "Jede Zahl muss nur zweimal getroffen werden.",
          "schwerer": "Die Reihenfolge wird vor jeder Zahl ausgewürfelt."
        }
      },
      {
        "id": "t53-d3",
        "titel": "50 Darts aufs Bull mit Punkten",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Wirf 50 Darts aufs Bull. Single-Bull zählt einen Punkt, Bullseye zwei. Ein deutschsprachiger Ratgeber nennt für Anfänger etwa zehn Treffer als gute Runde. Du solltest inzwischen darüber liegen.</p>\n<p>Notiere nach jeder Aufnahme in einem Wort, wo die Gruppe lag. Am Ende vergleichst du mit dem Bull-Tag: Ist die Gruppe enger geworden?</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 100,
          "label": "Bull-Punkte nach 50 Darts (25 = 1, 50 = 2)"
        },
        "ziel": {
          "leicht": 11,
          "normal": 13,
          "schwer": 17
        },
        "tipp": "Wirf aufs Bull mit demselben Tempo wie auf die T20. Wer für die Mitte vorsichtiger wird, wirft oft zu tief.",
        "varianten": {
          "leichter": "Nur 30 Darts, Ziel um zwei Fünftel senken.",
          "schwerer": "Eine Aufnahme ganz ohne Bull-Treffer zieht 2 Punkte ab."
        }
      },
      {
        "id": "t53-d4",
        "titel": "Musik-Runde auf die T20",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Such dir Musik, deren Tempo zu deinem Wurfrhythmus passt, ruhige Werfer eher ruhige Titel. Wirf 15 Aufnahmen locker auf die T20 und zähle die Aufnahmen mit 60 oder mehr Punkten.</p>\n<p>Ein Coaching-Artikel empfiehlt, im Training mit passender Musik zu werfen und den Takt im Match im Kopf weiterlaufen zu lassen. Achte heute darauf, ob dir der Takt hilft, deinen Rhythmus über alle Aufnahmen gleich zu halten.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Aufnahmen mit 60 oder mehr (von 15)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Wenn du merkst, dass die Musik dich schneller macht, wähl einen ruhigeren Titel. Dein Tempo bestimmt die Musik, nicht umgekehrt.",
        "varianten": {
          "leichter": "Gezählt werden Aufnahmen mit 45 oder mehr.",
          "schwerer": "Gezählt werden Aufnahmen mit 80 oder mehr."
        }
      },
      {
        "id": "t53-d5",
        "titel": "Around the Clock aufs äußere Singlefeld",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Die Zahlen 1 bis 20 der Reihe nach, zum Schluss das Bull (25 oder 50). Gezählt wird nur das große äußere Single-Feld zwischen Triple- und Doppelring; weiter geht es erst nach einem Treffer. Zähle die Darts.</p>\n<p>Das Recherche-Dossier empfiehlt diese Variante für Fortgeschrittene, weil die normale Fassung, bei der jedes Feld zählt, für geübte Spieler zu leicht wird. Nebenbei übst du genau die Felder, auf die du dich beim Stellen wirfst.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts für 1 bis 20 und Bull (nur äußeres Single)"
        },
        "ziel": {
          "leicht": 47,
          "normal": 42,
          "schwer": 36
        },
        "tipp": "Bleib im äußeren Feld auf halber Höhe zwischen Triple und Doppel. Dort ist das Feld am breitesten.",
        "varianten": {
          "leichter": "Jedes Single-Feld der Zahl zählt.",
          "schwerer": "Reihenfolge rückwärts von 20 bis 1."
        }
      },
      {
        "id": "t53-d6",
        "titel": "Mickey Mouse allein",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Wie Cricket, aber mit den Zahlen 20 bis 12 und dem Bull, je dreimal treffen, in der Reihenfolge 20, 19, 18 und so weiter bis 12, dann das Bull. Gleiche Zählweise: Triple drei Treffer, Doppel zwei, Single einen, Single-Bull einen, Bullseye zwei.</p>\n<p>Zähle die Darts, bis alles geschlossen ist. Die Zahlen 14, 13 und 12 sind ungewohnt. Genau deshalb sind sie heute dabei.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts, bis 20 bis 12 und Bull geschlossen sind"
        },
        "ziel": {
          "leicht": 58,
          "normal": 52,
          "schwer": 45
        },
        "tipp": "Auf den ungewohnten Zahlen hilft ein bewusster Blick auf das neue Triple, bevor du den Arm hebst.",
        "varianten": {
          "leichter": "Nur 20 bis 15 und Bull.",
          "schwerer": "Jede Zahl muss viermal getroffen werden."
        }
      },
      {
        "id": "t53-d7",
        "titel": "Freies Finish-Spiel",
        "minuten": 15,
        "prio": 3,
        "wie": "<p>Spiel 15 Minuten lang Reste, die dir Spaß machen: deine Lieblingsfinishes, ein paar große Bull-Finishes oder eine Runde der Finishing-Pyramide vom Bogey-Tag. Ohne Wertung, aber mit voller Routine.</p>\n<p>Notiere nur, welcher Check sich heute am besten angefühlt hat. Diesen Weg nimmst du als Mutmacher mit in die nächsten Tage.</p>",
        "eingabe": {
          "typ": "erledigt",
          "label": "Freies Finish-Spiel mit Routine gespielt"
        },
        "tipp": "Auch ohne Wertung gilt: Nach jedem Pfeil neu rechnen. Gerade an lockeren Tagen schleichen sich Rechenfehler ein.",
        "varianten": {
          "leichter": "Nur 10 Minuten und nur Reste bis 60.",
          "schwerer": "Jeder Rest wird vorher ausgewürfelt statt frei gewählt."
        }
      }
    ],
    "challenge": {
      "id": "t53-c",
      "titel": "Highscore-Jagd",
      "minuten": 8,
      "wie": "<p>Wirf 10 Aufnahmen auf die T20 und trag nur deine höchste Aufnahme ein. Kein Druck auf den Schnitt, keine Strichliste: Heute zählt allein der beste Moment.</p>\n<p>Wenn du in dieser Stufe schon eine 100 oder mehr geworfen hast, versuch sie zu übertreffen.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 180,
        "label": "Höchste Aufnahme von 10"
      },
      "medaillen": {
        "bronze": 80,
        "silber": 100,
        "gold": 120
      }
    },
    "reflexion": "Welches Spiel hat dir heute am meisten Spaß gemacht, und woran merkst du, ob dein Arm nach den letzten Tagen frisch oder müde ist?",
    "hausaufgabe": "Zähle nach, an wie vielen Tagen du in den letzten zwei Wochen trainiert hast, und trag die nächsten fünf Trainingstage fest in deinen Kalender ein, auch wenn es mal nur 15 Minuten sind."
  },
  {
    "tag": 54,
    "stufe": 3,
    "titel": "Zwei-Dart-Finishes 81–100",
    "fokus": "checkout",
    "minuten": 45,
    "test": false,
    "lektion": {
      "html": "<p>Heute schließt du die Lücke bis 100. Damit kennst du nach diesem Tag Wege für jeden Rest, der dir in einem normalen Leg begegnet, wenn du dich gut gestellt hast. Die Formel bleibt dieselbe wie vorgestern: <b>Triple, dann Doppel</b>. Nur die Triples werden größer, und die Wege enden häufiger auf deinen Lieblingsdoppeln.</p>\n<p>Die drei wichtigsten Wege dieses Bereichs solltest du heute fest verankern: <b>100: T20 D20</b>, <b>92: T20 D16</b> und <b>82: Bull D16</b>. Dazu kommen viele Wege, die mit der T19 beginnen, etwa <b>97: T19 D20</b>, <b>89: T19 D16</b> und <b>81: T19 D12</b>. Die T19 kennst du vom Umschalten, sie zahlt sich jetzt aus.</p>\n<p>Eine Zahl tanzt aus der Reihe: Die <b>99</b> lässt sich nicht mit zwei Pfeilen checken. Der Standardweg lautet <b>T19 S10 D16</b>. Du brauchst also alle drei Pfeile. Wer auf 99 mit zwei Pfeilen in der Hand steht, kann nur stellen, nicht checken.</p>\n<p>Wichtiger als jeder einzelne Weg ist eine neue Denkweise: <b>In diesem Bereich planst du über zwei Aufnahmen.</b> Ein Rest zwischen 81 und 100 mit drei Pfeilen auszuchecken, gelingt auf deinem Niveau selten. Das ist kein Grund zur Sorge, sondern eine realistische Einordnung. Mit sechs Pfeilen dagegen hast du eine echte Chance. Deshalb fragst du bei jedem Pfeil: Was bleibt, und wie gut ist dieser Rest für die nächste Aufnahme?</p>\n<p>Ein Beispiel: 100 Rest. Dein erster Pfeil trifft die Single 20 statt der T20. Bleiben 80, ein Triple-Doppel-Weg mit T20 D10. Trifft auch der zweite Pfeil nur die Single 20, bleiben 60, und dein dritter Pfeil kann sich auf die S20 stellen, damit du mit 40 Rest in die nächste Aufnahme gehst. Kein Pfeil war ein Triple, und trotzdem stehst du auf deinem Lieblingsdoppel.</p>\n<p>Genau dieses Denken unterscheidet Spieler, die Legs „irgendwie“ beenden, von Spielern, die sie planvoll beenden. Heute übst du die Wege, die Triple-Doppel-Paare und vor allem das Weiterspielen über zwei Aufnahmen.</p>",
      "vertiefung": [
        {
          "titel": "Die Standardwege 81 bis 100",
          "html": "<p>Alle Wege stammen aus der geprüften Tabelle des Recherche-Dossiers. Alternativen in Klammern.</p>\n<ul>\n<li><b>81 bis 85:</b> 81: T19 D12 (T15 D18) · 82: Bull D16 (T14 D20) · 83: T17 D16 · 84: T20 D12 · 85: T15 D20</li>\n<li><b>86 bis 90:</b> 86: T18 D16 · 87: T17 D18 · 88: T16 D20 (T20 D14) · 89: T19 D16 · 90: T18 D18 (T20 D15)</li>\n<li><b>91 bis 95:</b> 91: T17 D20 · 92: T20 D16 · 93: T19 D18 · 94: T18 D20 · 95: T19 D19</li>\n<li><b>96 bis 100:</b> 96: T20 D18 · 97: T19 D20 · 98: T20 D19 · 99: T19 S10 D16 (drei Pfeile) · 100: T20 D20</li>\n</ul>\n<p>Eine Lernhilfe: Fast alle Wege ergeben sich aus deinen Lieblingsdoppeln. Rest minus 40 ergibt das Triple für die D20 (97 − 40 = 57 = T19), Rest minus 32 das Triple für die D16 (89 − 32 = 57 = T19). Nur wenn diese Rechnung kein Triple ergibt, weichst du auf D18, D12 oder D19 aus.</p>\n<p>Ob du 90 über T18 D18 oder T20 D15 spielst, ist Geschmackssache. Die T20 kennst du besser, die D15 dafür kaum. Bei der T18 ist es umgekehrt. Entscheide nach deinen Drill-Daten, welches Feld dir mehr liegt, und bleib dann bei dieser Wahl.</p>"
        },
        {
          "titel": "Planen über zwei Aufnahmen",
          "html": "<p>Wenn ein Check in einer Aufnahme unwahrscheinlich ist, verändert sich die Aufgabe. Es geht dann darum, dass die erste Aufnahme einen Rest hinterlässt, mit dem die zweite Aufnahme gute Chancen hat. Ein paar Fälle, die oft vorkommen:</p>\n<ul>\n<li><b>Triple verfehlt, Single getroffen:</b> Bei 100 bleibt 80, bei 92 bleibt 72, bei 84 bleibt 64, bei 96 bleibt 76, bei 81 bleibt 62. Alles Triple-Doppel-Wege aus dem gestrigen Bereich.</li>\n<li><b>Zweimal Single:</b> Bei 100 mit S20 und S20 stehst du auf 60. Mit dem dritten Pfeil stellst du dich auf S20 und hast 40 Rest.</li>\n<li><b>Triple getroffen, Doppel verfehlt:</b> Dein Doppel steht noch. Ein Pfeil innen im Single halbiert den Rest, ein Pfeil außen lässt ihn gleich.</li>\n</ul>\n<p>Mit dem letzten Pfeil einer Aufnahme ist die Regel einfach: Wenn ein Check nicht mehr geht, stell dich auf einen Rest, der in der nächsten Aufnahme mit zwei Pfeilen geht, am liebsten auf 40 oder 32. Ist das unmöglich, dann auf einen geraden Rest bis 40 oder auf einen Rest zwischen 41 und 60.</p>\n<p>Das ist auch der Grund, warum du bei großen Resten in diesem Bereich lieber mit der T20 oder T19 beginnst: Ein Single-Treffer bringt dich dort zuverlässig in einen Bereich, den du kennst.</p>"
        },
        {
          "titel": "Die Sonderfälle 99, 82 und 90",
          "html": "<p><b>Die 99</b> ist die einzige Zahl zwischen 61 und 100, die drei Pfeile braucht. T19 S10 D16 ist der Standard. Warum die S10? Nach T19 bleiben 42, und 42 ist ein Single-Doppel-Weg: S10 D16. Triffst du statt der T19 nur die Single 19, bleiben 80, also T20 D10 mit zwei Pfeilen. Das ist ein schönes Beispiel für das Single-Prinzip von vorgestern.</p>\n<p><b>Die 82</b> hat einen ungewöhnlichen Standardweg: Bull D16. Das Bullseye zählt 50, es bleiben 32. Die Alternative T14 D20 ist genauso gültig. Für den Bull-Weg spricht, dass ein Pfeil im grünen Ring 57 Rest lässt, was mit S17 D20 geht. Für den T14-Weg spricht, dass eine Single 14 noch 68 lässt, was ein Triple-Doppel-Weg ist. Wer das Bull aus dem Bull-Training sicher im Arm hat, wird den Bull-Weg mögen.</p>\n<p><b>Die 90</b> wird von manchen über T18 D18, von anderen über T20 D15 gespielt. Ein dritter Weg, den du kennen solltest, ist die Bull-Variante: Mit dem Bullseye bleiben 40. Das ist kein offizieller Standard, aber eine praktische Notlösung, wenn die T20 verdeckt ist.</p>\n<p>Solche Sonderfälle zeigen: Es gibt im Darts selten nur einen richtigen Weg. Die Tabelle gibt dir einen sinnvollen Standard, und mit wachsender Erfahrung entwickelst du deine eigene Liste.</p>"
        },
        {
          "titel": "Wissenschaft: Wie du Wege wirklich behältst",
          "html": "<p>Finish-Wege sind Wissen, das du unter Druck in Sekundenbruchteilen abrufen musst. Wie lernt man so etwas am besten? Die Lernforschung gibt einige allgemeine Hinweise, die zum Kurs passen.</p>\n<p>Erstens: <b>Verteilen statt ballen.</b> Eine bekannte Meta-Analyse von Lee und Genovese aus dem Jahr 1988 kam zu dem Ergebnis, dass Üben mit Pausen dem Üben am Stück überlegen ist, vor allem für das Behalten. Das ist ein Befund aus der Motorik, passt aber zu einem Grundprinzip des Lernens: Täglich zehn Minuten Wege üben bringt mehr als eine Stunde am Wochenende.</p>\n<p>Zweitens: <b>Konzentration ist begrenzt.</b> In einem Fachartikel über gezieltes Üben wird beschrieben, dass Einsteiger volle Konzentration erfahrungsgemäß nur etwa 15 bis 20 Minuten am Stück halten. Das ist eine Erfahrungsangabe, keine harte Messgröße. Sie passt aber zu dem, was viele Spieler bemerken: Nach einer Weile werden die Rechnungen langsamer und die Fehler häufiger.</p>\n<p>Drittens: <b>Am Board lernen, nicht nur auf Papier.</b> Ein Weg, den du hundertmal gelesen, aber nie geworfen hast, fühlt sich im Match fremd an. Deshalb kombiniert jeder Drill heute Wissen und Wurf: ansagen, werfen, neu rechnen.</p>\n<p>Die Karteikarten-Hausaufgabe der letzten Tage ist also kein Selbstzweck. Sie verteilt das Lernen auf viele kurze Momente.</p>"
        },
        {
          "titel": "Deine Wege nach deiner Stärke wählen",
          "html": "<p>Die Tabelle aus dem Dossier ist ein guter Standard. Sie ist aber für einen „typischen“ Spieler gebaut. Du bist kein typischer Spieler, und nach rund neun Wochen Kurs hast du Daten, die das zeigen.</p>\n<p>Schau in deine bisherigen Drills: Welches Doppel triffst du am besten? Welches Triple fühlt sich am sichersten an? Wenn du zum Beispiel die D18 deutlich besser triffst als die D16, kann es sinnvoll sein, 86 über T18 D16 durch eine Alternative mit D18 zu ersetzen, falls es eine gibt. Und wenn dir die T17 schwerfällt, ist 91 über T17 D20 vielleicht nicht dein Weg. Planst du ohnehin über zwei Aufnahmen, kannst du dich zum Beispiel mit S19 auf 72 stellen und danach T16 D12 spielen.</p>\n<p>Profi-Statistiken zeigen übrigens, wie unterschiedlich Spieler sind: In einer Analyse der Imperial-College-Gruppe trafen manche Profis die D8 besser, andere die D9, und die Quote auf der D20 schwankte zwischen einzelnen Spielern erheblich. Es gibt also keinen Grund, dich an eine fremde Liste zu klammern.</p>\n<p>Eine Warnung: Ändere deine Wege nicht nach einem einzigen Abend. Entscheide nach mehreren Tagen Daten, und ändere dann bewusst einen Weg nach dem anderen. Für Linkshänder gilt außerdem: Felder auf der rechten Board-Seite können sich für dich anders anfühlen als für Rechtshänder. Auch das sollte in deine Wahl einfließen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Bei 99 wirfst du nach der T19 direkt aufs Doppel",
          "ursache": "Die Ausnahme ist nicht verankert: Nach T19 bleiben 42, das ist kein Doppel.",
          "korrektur": "Merksatz: „99 braucht drei“. Nach T19 geht der zweite Pfeil auf die S10, erst der dritte aufs Doppel."
        },
        {
          "bild": "Nach einem Single auf der T20 bei 100 wirfst du den dritten Pfeil irgendwohin",
          "ursache": "Kein Plan über zwei Aufnahmen.",
          "korrektur": "Mit dem letzten Pfeil immer stellen: Bei 60 Rest die S20 für 40, bei 80 Rest die S20 für 60 oder die T20 für 20."
        },
        {
          "bild": "Die T19 als erster Finish-Pfeil geht oft in die 7 oder 3",
          "ursache": "Ungewohntes Finish-Triple, die Ausrichtung stimmt noch nicht.",
          "korrektur": "Dein Ausweichziel-Training aus dem Umschalt-Tag fortsetzen und dieselbe Standvariante nutzen."
        },
        {
          "bild": "Du stehst nach der ersten Aufnahme auf einem ungeraden Rest unter 40",
          "ursache": "Der letzte Pfeil hat nicht gestellt, sondern einfach weitergescort.",
          "korrektur": "Vor dem dritten Pfeil kurz rechnen: Lässt das Ziel einen geraden Rest bis 40 oder einen Rest zwischen 41 und 60?"
        },
        {
          "bild": "Du triffst die Triples, aber nicht die großen Doppel D19, D18, D17",
          "ursache": "Diese Doppel kommen im Training selten vor.",
          "korrektur": "Im Bob's-27-Drill auf diese Doppel besonders achten und sie in den nächsten Tagen in die Doppel-Rotation aufnehmen."
        }
      ],
      "merke": [
        "81 bis 100: Triple, dann Doppel. Ausnahme: 99 = T19 S10 D16.",
        "100 = T20 D20, 92 = T20 D16, 82 = Bull D16.",
        "Hier planst du über zwei Aufnahmen: Single statt Triple lässt meist noch ein Finish bis 80."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. Je 2 Aufnahmen auf T20, T19 und T18, danach je 3 Pfeile auf D16, D18 und D20.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t54-d1",
        "titel": "Finish-Leiter 81 bis 100",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Spiele die geraden Reste 82, 84, 86 … bis 100 (zehn Reste), für jeden Rest <b>zwei Aufnahmen</b> (6 Darts). Weg ansagen, nach jedem Pfeil neu rechnen, und mit dem letzten Pfeil der ersten Aufnahme bewusst stellen, falls kein Check mehr möglich ist.</p>\n<p>Zähle die gecheckten Reste. Notiere, wie oft du nach der ersten Aufnahme auf einem Rest von 60 oder weniger standest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 10,
          "label": "Gecheckte Reste 82–100 mit 6 Darts (von 10)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 4
        },
        "tipp": "Wer die erste Aufnahme als Stell-Aufnahme begreift, steht danach fast immer auf einem bekannten Weg. Der Check kommt dann oft in der zweiten.",
        "varianten": {
          "leichter": "Drei Aufnahmen (9 Darts) pro Rest.",
          "schwerer": "Die ungeraden Reste 81 bis 99 spielen."
        }
      },
      {
        "id": "t54-d2",
        "titel": "Triple-Doppel-Paare",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Übe die sechs wichtigsten Paare dieses Bereichs: T20 → D20 (100), T20 → D16 (92), T19 → D12 (81), T18 → D18 (90), T17 → D20 (91), T19 → D16 (89). Jedes Paar fünfmal, also 60 Pfeile.</p>\n<p>Wirf immer erst auf das Triple, dann auf das Doppel, egal wo der erste Pfeil gelandet ist. Gezählt wird jeder Pfeil, der sein Ziel trifft.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Pfeile auf dem jeweiligen Ziel (von 60 Darts)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 7,
          "schwer": 10
        },
        "tipp": "Der Sprung vom Triple oben zum Doppel unten (zum Beispiel T20 → D16) ist groß. Nimm dir zwischen den Pfeilen einen bewussten Blick-Reset.",
        "varianten": {
          "leichter": "Nur die Paare für 100 und 92.",
          "schwerer": "Nach einem Fehlwurf auf dem Triple spielst du wie im Match weiter und zählst nur gecheckte Reste."
        }
      },
      {
        "id": "t54-d3",
        "titel": "Der halbe Treffer über 80",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Simuliere, dass dein erster Pfeil nur das Single getroffen hat, und spiele den Rest mit <b>zwei Pfeilen</b>: 80 (nach 100), 72 (nach 92), 64 (nach 84), 76 (nach 96), 62 (nach 81). Jeden Rest dreimal, also 15 Versuche mit je 2 Pfeilen.</p>\n<p>Gezählt wird jeder Pfeil, der sein Ziel trifft: das Triple beim ersten, das Doppel beim zweiten. Wege: 80: T20 D10, 72: T16 D12, 64: T16 D8, 76: T20 D8, 62: T10 D16.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Pfeile auf dem jeweiligen Ziel (von 30 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Wenn dir nach einem halben Treffer die Wege von vorgestern nicht sofort einfallen, wiederhole heute Abend die Karteikarten 61 bis 80.",
        "varianten": {
          "leichter": "Drei Pfeile pro Versuch, gezählt werden Checks; Ziel dann leicht 1, normal 2, schwer 3.",
          "schwerer": "Gezählt werden nur gecheckte Reste mit zwei Pfeilen; Ziel dann leicht 1, normal 1, schwer 2."
        }
      },
      {
        "id": "t54-d4",
        "titel": "Bob's 27",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Der Doppel-Klassiker, erfunden vom Spieler Bob Anderson. Du startest mit 27 Punkten und wirfst je 3 Darts auf D1, D2, D3 und so weiter bis D20, zum Schluss 3 Darts aufs Bull. Jeder Treffer addiert den Doppelwert (D6 = 12, Bull = 50). Triffst du mit allen drei Pfeilen nicht, ziehst du den Doppelwert einmal ab. Fällt dein Stand auf <b>0 oder darunter</b>, ist das Spiel vorbei.</p>\n<p>Trag ein, bis zu welchem Ziel du gekommen bist: zum Beispiel 9, wenn du bei der D9 ausgeschieden bist, 21 für das Bull, 22, wenn du alles überstanden hast. Notiere bei 22 zusätzlich deinen Endstand.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 22,
          "label": "Bob's 27: erreichtes Ziel (1–20 = Doppel, 21 = Bull, 22 = überstanden)"
        },
        "ziel": {
          "leicht": 8,
          "normal": 10,
          "schwer": 14
        },
        "tipp": "Bob's 27 ist auf deinem Niveau ein harter Test: Laut Modellrechnung überstehen ihn Spieler mit einem Average um 50 nur selten komplett. Freu dich über jedes Doppel, das du weiterkommst.",
        "varianten": {
          "leichter": "Starte rückwärts mit D20 und zähle, wie weit du nach unten kommst; die großen Doppel liegen dir vielleicht besser.",
          "schwerer": "Notiere bei jedem Durchgang deinen Höchststand unterwegs und versuche ihn beim nächsten Mal zu übertreffen."
        }
      },
      {
        "id": "t54-d5",
        "titel": "201 in möglichst wenigen Pfeilen",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Starte bei 201 und checke so schnell wie möglich aus (Double-Out). Du kombinierst Scoring, Stellen und das Finish aus dem Bereich, den du heute lernst. Zähle die Pfeile.</p>\n<p>Spiele drei Durchgänge und trag den besten ein. Ein englischer Händler-Ratgeber nennt 10 bis 12 Pfeile als gut, 7 bis 9 als exzellent. Für deine Stufe ist schon ein Durchgang unter 15 Pfeilen ein schönes Ergebnis.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts für 201 (bester von 3 Durchgängen)"
        },
        "ziel": {
          "leicht": 18,
          "normal": 15,
          "schwer": 12
        },
        "tipp": "Nach einer starken ersten Aufnahme (zum Beispiel 100) stehst du auf 101. Das ist mit zwei Pfeilen (T17 Bull) möglich, für dich aber meist eine Stell-Aufnahme. Ziel: unter 60 kommen.",
        "varianten": {
          "leichter": "Start bei 161.",
          "schwerer": "Nur Durchgänge mit höchstens 12 Pfeilen zählen als Erfolg; trag die Anzahl der Erfolge aus fünf Durchgängen ein."
        }
      },
      {
        "id": "t54-d6",
        "titel": "Leiter ab 80 mit zwei Aufnahmen",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Eine abgewandelte Fassung des Trainingsspiels „80 plus“: Du startest bei 80 und hast zwei Aufnahmen (6 Darts) zum Auschecken. Gelingt es, geht es 10 höher (90, 100, 110). Gelingt es nicht, geht es um 1 herunter, aber nie unter 61.</p>\n<p>Spiele 10 Minuten und trag den höchsten Rest ein, den du erreicht hast.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 170,
          "label": "Höchster erreichter Rest"
        },
        "ziel": {
          "leicht": 85,
          "normal": 95,
          "schwer": 105
        },
        "tipp": "Über 100 kommen Reste wie 101 oder 104, die nur über das Bull in zwei Pfeilen gehen. Dort ist die erste Aufnahme fast immer eine Stell-Aufnahme.",
        "varianten": {
          "leichter": "Drei Aufnahmen pro Rest.",
          "schwerer": "Eine Aufnahme pro Rest (Original-Fassung)."
        }
      },
      {
        "id": "t54-d7",
        "titel": "Triple-Mix für die Finishes",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Die Wege zwischen 81 und 100 beginnen fast alle mit T20, T19, T18 oder T17. Wirf 15 Aufnahmen: Pfeil 1 auf die T19, Pfeil 2 auf die T18, Pfeil 3 auf die T17. Gezählt werden nur Triple-Treffer.</p>\n<p>Die T20 lässt du heute bewusst weg, weil du sie am besten kennst. Notiere, welches der drei Triples dir am schwersten fällt.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Triple-Treffer auf T19, T18, T17 (von 45 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Die T17 liegt unten neben der 2 und der 3. Viele Spieler unterschätzen, wie weit unten sie ist, und werfen über das Feld in die 17 oder die 2.",
        "varianten": {
          "leichter": "Gezählt werden Pfeile im richtigen Segment; Ziel dann leicht 22, normal 26, schwer 30.",
          "schwerer": "Reihenfolge jede Aufnahme wechseln (T17, T19, T18 und so weiter)."
        }
      }
    ],
    "challenge": {
      "id": "t54-c",
      "titel": "100er-Finish-Jagd",
      "minuten": 10,
      "wie": "<p>10 Versuche auf die 100, jeweils mit zwei Aufnahmen (6 Darts). Der Weg: T20, dann D20. Fällt der erste Pfeil nur in die Single 20, spielst du die 80 mit T20 D10 oder T16 D16. Mit dem letzten Pfeil der ersten Aufnahme stellst du, wenn nötig.</p>\n<p>Zähle die gecheckten 100er.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Gecheckte 100er mit 6 Darts (von 10)"
      },
      "medaillen": {
        "bronze": 1,
        "silber": 2,
        "gold": 4
      }
    },
    "reflexion": "Hast du heute die erste Aufnahme schon als Stell-Aufnahme gesehen? Wie hat das deine Ruhe beim Doppel verändert?",
    "hausaufgabe": "Schreib die Reste 81 bis 100 auf Karteikarten. Auf die Rückseite kommt der Weg und der Rest nach einem Single auf dem ersten Pfeil."
  },
  {
    "tag": 55,
    "stufe": 3,
    "titel": "Catch 40: das Checkout-Spiel",
    "fokus": "checkout",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>In den letzten Tagen hast du die Finish-Wege von 41 bis 100 kennengelernt. Heute bringst du sie in ein Spiel, das viele ambitionierte Spieler regelmäßig trainieren: <b>Catch 40</b>. Eine Trainingsplattform schreibt das Spiel dem Profi John Part zu. Der Name kommt daher, dass du 40 Zahlen spielst: alle Reste von 61 bis 100.</p>\n<p>Die Regeln:</p>\n<ul>\n<li>Du startest bei 61 und spielst jede Zahl bis 100 genau einmal.</li>\n<li>Pro Zahl hast du höchstens <b>6 Darts</b>, also zwei Aufnahmen.</li>\n<li>Check mit 2 Darts: <b>3 Punkte</b>. Check mit 3 Darts: <b>2 Punkte</b>. Check mit 4 bis 6 Darts: <b>1 Punkt</b>. Kein Check: 0 Punkte.</li>\n<li>Ausnahme: Die <b>99</b> lässt sich nicht mit zwei Darts checken. Dort gibt es für einen Check mit 3 Darts ebenfalls 3 Punkte.</li>\n<li>Das Maximum liegt damit bei 40 mal 3, also <b>120 Punkten</b>.</li>\n</ul>\n<p>Warum ist dieses Spiel so wertvoll? Weil es dich zwingt, <b>jeden Rest wie im Match zu spielen</b>. Du hast nicht unbegrenzt Pfeile, aber auch nicht nur einen Versuch. Du lernst, dass ein verpasster erster Pfeil nicht das Ende ist, sondern nur ein neuer Rest. Du lernst, mit dem dritten Pfeil zu stellen, wenn der Check nicht mehr geht. Und du bekommst am Ende eine Punktzahl, die du über Wochen vergleichen kannst.</p>\n<p>Ein komplettes Spiel dauert auf deinem Niveau etwa 40 bis 50 Minuten, weil du die meisten Zahlen mit zwei Aufnahmen spielst. Halte deine Wege-Liste griffbereit, schau aber nur im Notfall darauf. Jedes Nachschauen ist ein Hinweis, dass dieser Weg noch nicht sitzt. Notiere am Ende, bei welchen Zahlen du 0 Punkte geholt hast. Das sind deine <b>Lernzahlen</b> für die nächsten Tage.</p>\n<p>Realistische Einordnung: Für Catch 40 gibt es keine belegten Richtwerte für Amateure. Eine Modellrechnung des Kurses legt nahe, dass Spieler auf deinem Niveau grob zwischen 10 und 25 Punkten landen. Das klingt wenig, wenn das Maximum 120 ist. Aber selbst starke Ligaspieler holen nicht annähernd das Maximum. Catch 40 ist ein Marathon, kein Sprint. Lass dich von einzelnen Nullerrunden nicht aus dem Konzept bringen.</p>\n<p>Wenn du heute wenig Zeit hast, spielst du den ersten Block (61 bis 72) und die kurze Challenge. Mit mehr Zeit spielst du das komplette Spiel.</p>",
      "vertiefung": [
        {
          "titel": "Die Zählweise in Beispielen",
          "html": "<p>Damit du beim Spielen nicht ins Grübeln kommst, hier vier typische Verläufe.</p>\n<p><b>Beispiel 1, die 80:</b> Pfeil 1 trifft die T20, Pfeil 2 die D10. Check mit 2 Darts, also 3 Punkte. Weiter mit 81.</p>\n<p><b>Beispiel 2, die 81:</b> Pfeil 1 trifft nur die S19, es bleiben 62. Pfeil 2 trifft die T10, es bleiben 32. Pfeil 3 trifft die D16. Check mit 3 Darts, also 2 Punkte.</p>\n<p><b>Beispiel 3, die 82:</b> Pfeil 1 ins Single-Bull (25), es bleiben 57. Pfeil 2 in die S17, es bleiben 40. Pfeil 3 geht daneben. In der zweiten Aufnahme trifft Pfeil 4 die D20. Check mit 4 Darts, also 1 Punkt.</p>\n<p><b>Beispiel 4, die 99:</b> T19, S10, D16 ist ein Check mit 3 Darts. Wegen der Sonderregel gibt es dafür 3 Punkte.</p>\n<p>Und was passiert bei einem <b>Bust</b>? Überwirfst du dich, oder bleibt 1 oder 0 ohne Doppel übrig, gilt wie im Match: Die Aufnahme zählt nicht, der Rest springt auf den Stand vor dieser Aufnahme zurück. Die Pfeile sind trotzdem verbraucht. Ein Bust in der ersten Aufnahme heißt also: Du hast nur noch drei Pfeile für den ursprünglichen Rest.</p>\n<p>Ein Tipp für die Notizen: Schreib pro Zahl nur die Punkte auf (0, 1, 2 oder 3). Nach dem Spiel siehst du auf einen Blick, wo die Nullen liegen.</p>"
        },
        {
          "titel": "Strategie: sechs Pfeile klug einteilen",
          "html": "<p>In Catch 40 hast du zwei Aufnahmen pro Zahl. Das verändert die Strategie im Vergleich zu einem einzelnen Versuch.</p>\n<p><b>Die erste Aufnahme</b> spielst du auf den Standardweg und hoffst auf 3 Punkte. Geht der erste Pfeil daneben, rechnest du neu und spielst mit den restlichen beiden Pfeilen weiter, solange ein Check möglich ist.</p>\n<p><b>Der dritte Pfeil</b> ist der entscheidende Moment. Wenn mit ihm kein Check mehr möglich ist, wirfst du ihn als Setup-Pfeil für die zweite Aufnahme. Ziel ist ein Rest, der mit zwei oder drei Pfeilen gut geht, am liebsten 40 oder 32. Ein Beispiel: Bei 87 triffst du mit dem ersten Pfeil die S17 und mit dem zweiten die S10. Es bleiben 60. Mit dem dritten Pfeil wirfst du nicht auf die T20, sondern auf die S20 für 40 Rest.</p>\n<p><b>Die zweite Aufnahme</b> spielst du dann wie einen normalen Finish-Versuch. Hier gibt es nur noch 1 Punkt, aber jeder Punkt zählt, und eine Null tut im Gesamtergebnis mehr weh als ein verpasster Bonus.</p>\n<p>Eine häufige Falle: Spieler gehen bei der ersten Aufnahme zu viel Risiko, weil sie die 3 Punkte wollen. Zum Beispiel werfen sie bei 66 nach einer verfehlten T10 mit zwei Pfeilen weiter auf Triples, statt sich sicher zu stellen. Besser: Den Standardweg spielen und nach einem Fehlwurf das Ziel „sicherer Rest“ vor „schneller Check“ stellen.</p>"
        },
        {
          "titel": "Auswertung: Was dir deine Nullen verraten",
          "html": "<p>Nach einem Spiel Catch 40 hast du 40 Zahlen mit Punkten. Daraus lässt sich mehr ablesen als die Gesamtsumme. Drei Fragen helfen bei der Auswertung.</p>\n<p><b>Wo liegen die Nullen?</b> Häufen sie sich in einem Bereich, etwa zwischen 61 und 70, ist das ein Hinweis auf bestimmte Triples (T10, T13) oder auf das Single-Bull bei 61 und 65. Häufen sie sich bei Zahlen, die auf ein bestimmtes Doppel enden, zum Beispiel D18 oder D19, ist das Doppel die Baustelle.</p>\n<p><b>Woran sind die Versuche gescheitert?</b> Notiere bei jeder Null in einem Wort, was schiefging: „Triple“, „Doppel“, „Rechnung“ oder „Bust“. Ein „Rechnung“ ist besonders wertvoll, denn diesen Fehler kannst du ohne Board beheben.</p>\n<p><b>Wie verteilen sich die 1-Punkt-Checks?</b> Viele Einser zeigen, dass deine zweite Aufnahme gut funktioniert, du also sauber stellst und dann checkst. Das ist eine Stärke, auf die du aufbauen kannst.</p>\n<p>Für die Einordnung: Eine Modellrechnung des Kurses, die eine gleichmäßige Streuung um den Zielpunkt annimmt, kommt für Spieler mit einem Match-Average um 44 auf etwa 18 Punkte und für Spieler um 53 auf etwa 25 Punkte. Echte Spieler streuen meist ungleichmäßiger, deshalb liegen die realen Werte vermutlich etwas darunter. Nimm diese Zahlen als grobe Orientierung, nicht als Messlatte.</p>"
        },
        {
          "titel": "Wissenschaft: Warum zufällige Reste besser auf das Match vorbereiten",
          "html": "<p>Bis gestern hast du Finish-Wege vor allem in Leitern gespielt: 41, 42, 43 und so weiter. Das ist sinnvoll, um Wege kennenzulernen. Im Match kommen Reste aber nie in schöner Reihenfolge. Catch 40 spielst du zwar auch der Reihe nach, aber die heutige Challenge und mehrere Zusatzdrills arbeiten mit zufälligen Zahlen.</p>\n<p>Dahinter steckt der Kontextinterferenz-Effekt aus der Lernforschung, den du vom Umschalt-Tag kennst. Geblocktes Üben bringt schnelle Fortschritte im Training, gemischtes und zufälliges Üben führt oft zu besserem Behalten und zu besserer Übertragung in neue Situationen. Die übliche Empfehlung lautet, vom Geblockten über eine feste Reihenfolge zu zufälligen Aufgaben zu wechseln, sobald die Grundlage sitzt.</p>\n<p>Für Finish-Wege heißt das konkret: Ein Weg, den du nur in der Leiter kennst, ist an den vorherigen und den nächsten Weg gekoppelt. Im Match fehlt dieser Zusammenhang. Erst wenn du einen Rest auch zufällig und ohne Vorlauf sofort spielen kannst, sitzt er wirklich.</p>\n<p>Die Befundlage im Sport ist gemischt, und es gibt Hinweise, dass zu viel Zufall Einsteiger überfordert. In Stufe 3 hast du die Grundlagen aber gelegt. Für dich ist jetzt der richtige Zeitpunkt, den Anteil zufälliger Aufgaben zu erhöhen.</p>"
        },
        {
          "titel": "Ermüdung: Qualität vor Menge",
          "html": "<p>Ein komplettes Catch 40 ist mit bis zu 240 Pfeilen eine der längsten Einheiten dieser Stufe. Dabei spielt Ermüdung eine Rolle, die viele Spieler unterschätzen.</p>\n<p>In einer kleinen Pilotstudie mit Profispielern (Walsh und Kollegen, 2011) wurde die Muskelaktivität beim Werfen gemessen. Ausgerechnet der kurze Daumenbeuger, der am Loslassen des Pfeils beteiligt ist, zeigte Ermüdungszeichen, und der Rückgang seiner Aktivität hing mit dem Ergebnis zusammen. Die Studie ist klein und ihre Details sind begrenzt dokumentiert. Sie passt aber zu dem, was viele Spieler spüren: Nach langer Zeit fühlt sich das Loslassen weniger sauber an.</p>\n<p>Daraus ergeben sich drei praktische Regeln, die auf verbreitetem Trainerwissen beruhen:</p>\n<ul>\n<li>Mach nach je 10 Zahlen eine Pause von ein bis zwei Minuten. Arme ausschütteln, Finger öffnen und schließen.</li>\n<li>Halte den Griff locker. Ein fester Griff ermüdet genau die Muskeln, die du für den Release brauchst.</li>\n<li>Wenn deine Gruppen gegen Ende deutlich breiter werden, ist eine längere Pause sinnvoller als stures Weiterwerfen. Müde Wiederholungen trainieren den Fehler mit.</li>\n</ul>\n<p>Schmerz ist immer ein Stoppsignal. Keine Challenge rechtfertigt Training mit Schmerzen, besonders im Ellenbogen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Nach einem verfehlten ersten Pfeil wirfst du weiter auf den alten Weg",
          "ursache": "Der Plan wurde nicht neu berechnet.",
          "korrektur": "Nach jedem Pfeil den neuen Rest sagen. Wer das laut tut, macht diesen Fehler kaum noch."
        },
        {
          "bild": "Der dritte Pfeil geht ohne Plan ins Scoring",
          "ursache": "Die Idee des Setup-Pfeils ist im Spielstress vergessen.",
          "korrektur": "Vor dem dritten Pfeil immer die Frage: Kann ich noch checken? Wenn nein, stellen auf 40 oder 32."
        },
        {
          "bild": "Viele Busts bei kleinen Resten in der zweiten Aufnahme",
          "ursache": "Zu großzügiges Zielen auf kleinen Resten.",
          "korrektur": "Bei Resten unter 10 vor jedem Pfeil prüfen, welche Fehlwürfe einen Bust erzeugen, und das Feld so wählen, dass Fehlwürfe ungefährlich sind."
        },
        {
          "bild": "Ab Zahl 85 wird alles schlechter",
          "ursache": "Ermüdung oder nachlassende Konzentration.",
          "korrektur": "Pausen nach je 10 Zahlen einbauen; bei deutlicher Ermüdung das Spiel an einem anderen Tag fortsetzen."
        },
        {
          "bild": "Du schaust ständig auf die Wege-Liste",
          "ursache": "Die Wege sitzen noch nicht.",
          "korrektur": "Jede nachgeschlagene Zahl markieren und als Karteikarte in die Hausaufgabe aufnehmen."
        }
      ],
      "merke": [
        "Catch 40 = Reste 61 bis 100, je 6 Darts. 2 Darts = 3 Punkte, 3 Darts = 2, 4 bis 6 Darts = 1.",
        "Ein verpasster Pfeil ist nur ein neuer Rest.",
        "Notiere die Nullerzahlen: Das sind deine Lernzahlen."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. Doppel-Rotation: je 3 Pfeile auf D20, D16, D10, D8 und D18, zweimal durch.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t55-d1",
        "titel": "Catch 40, Block 1: 61 bis 72",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Spiele die ersten zwölf Zahlen von Catch 40, also 61 bis 72, nach den Regeln der Lektion: je höchstens 6 Darts, 3/2/1 Punkte. Zähle die Punkte zusammen.</p>\n<p>Dieser Block ist dein fester Kern für kurze Trainingstage. Wenn du später das komplette Spiel spielst, kannst du die Punkte dieses Blocks vergleichen.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 36,
          "label": "Catch-40-Punkte für 61 bis 72 (max. 36)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 8
        },
        "tipp": "Die Bull-Wege 61 (25 D18) und 65 (25 D20) stehen gleich am Anfang. Wenn dir das Single-Bull liegt, sammelst du hier früh Punkte.",
        "varianten": {
          "leichter": "9 Darts pro Zahl, Punkte für 7 bis 9 Darts ebenfalls 1.",
          "schwerer": "Nur 3 Darts pro Zahl, also eine Aufnahme."
        }
      },
      {
        "id": "t55-d2",
        "titel": "Catch 40 komplett",
        "minuten": 30,
        "prio": 2,
        "wie": "<p>Spiele eine komplette Runde Catch 40: alle Zahlen von 61 bis 100, je höchstens 6 Darts, Punkte nach den Regeln der Lektion. Block 1 (61 bis 72) hast du im ersten Drill gespielt: Übernimm dessen Punkte und mach bei 73 weiter. Hast du ihn ausgelassen, spielst du ihn zuerst; die Runde dauert dann entsprechend länger.</p>\n<p>Mach nach jeweils 10 Zahlen eine kurze Pause. Notiere pro Zahl die Punkte und bei jeder Null in einem Wort, woran es lag.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 120,
          "label": "Catch-40-Punkte gesamt (max. 120)"
        },
        "ziel": {
          "leicht": 10,
          "normal": 18,
          "schwer": 28
        },
        "tipp": "Nicht jede Null ist ein Fehler. Eine Null nach zwei sauber geplanten Aufnahmen ist Pech. Eine Null nach einem Rechenfehler ist eine Lernchance.",
        "varianten": {
          "leichter": "Nur 61 bis 80 spielen (max. 60 Punkte), Ziel halbieren.",
          "schwerer": "Nur die ungeraden Zahlen, dafür mit 3 Darts pro Zahl."
        }
      },
      {
        "id": "t55-d3",
        "titel": "Erster Pfeil sitzt",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Bevor du Catch 40 spielst oder als Ergänzung danach: Wirf 15 Aufnahmen auf drei Triples, die in den Wegen von 61 bis 100 oft vorkommen. Pfeil 1 auf die T20, Pfeil 2 auf die T19, Pfeil 3 auf die T16. Gezählt werden alle Pfeile im richtigen Segment.</p>\n<p>Das Segment ist heute wichtiger als das Triple, denn ein Single im richtigen Segment lässt fast immer einen spielbaren Rest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Pfeile im richtigen Segment (von 45 Darts)"
        },
        "ziel": {
          "leicht": 23,
          "normal": 27,
          "schwer": 31
        },
        "tipp": "Wechselst du das Ziel und triffst plötzlich daneben, fehlt der Blick-Reset. Erst den Blick aufs neue Feld, dann den Arm heben.",
        "varianten": {
          "leichter": "Alle drei Pfeile einer Aufnahme auf dasselbe Triple, nach jeder Aufnahme wechseln.",
          "schwerer": "Nur Triple-Treffer zählen; Ziel dann leicht 3, normal 5, schwer 7."
        }
      },
      {
        "id": "t55-d4",
        "titel": "Doppel rund um die Uhr",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Wirf je 3 Darts auf jedes Doppel von D1 bis D20 und zum Schluss 3 Darts aufs Bull, insgesamt 63 Darts. Es geht immer weiter, auch ohne Treffer. Jeder Treffer zählt einen Punkt (beim Bull nur das Bullseye).</p>\n<p>Deine Trefferzahl geteilt durch 63 ist eine gute Schätzung deiner Doppelquote über das ganze Board. Notiere die Doppel, auf denen du keinen Treffer hattest.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 63,
          "label": "Doppel-Treffer D1 bis D20 und Bull (von 63 Darts)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 7,
          "schwer": 10
        },
        "tipp": "Die Doppel in der unteren Hälfte des Boards (D3, D17, D19, D7) fallen vielen schwerer. Das ist normal, solange du sie gezielt übst.",
        "varianten": {
          "leichter": "Nur D10 bis D20 (33 Darts), Ziel halbieren.",
          "schwerer": "Nach einer Aufnahme ohne Treffer gehst du ein Doppel zurück; gezählt werden die Treffer in 63 Darts."
        }
      },
      {
        "id": "t55-d5",
        "titel": "Fünf Finishes, drei Leben",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Ziehe einen zufälligen Rest zwischen 61 und 99. Du hast zwei Aufnahmen (6 Darts). Gelingt der Check, ziehst du den nächsten Rest. Gelingt er nicht, verlierst du ein Leben und ziehst ebenfalls einen neuen Rest. Mit drei verlorenen Leben ist das Spiel vorbei, mit fünf Checks hast du gewonnen.</p>\n<p>Spiele 12 Minuten und trag die meisten Checks ein, die du in einem Spiel geschafft hast (0 bis 5).</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 5,
          "label": "Checks im besten Spiel (0–5)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Mit nur noch einem Leben steigt der Druck. Genau dann hilft der ruhige Ausatemzug vor jedem Doppelpfeil am meisten.",
        "varianten": {
          "leichter": "Fünf Leben statt drei.",
          "schwerer": "Nur eine Aufnahme pro Rest."
        }
      },
      {
        "id": "t55-d6",
        "titel": "Stellen aus dem Dreistelligen",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Ziehe 15 zufällige Reste zwischen 101 und 140. Du hast eine Aufnahme. Ziel: Danach stehst du auf einem Rest, der sich mit <b>zwei Darts</b> checken lässt. Das sind alle Reste von 2 bis 110, außer 99, 102, 103, 105, 106, 108 und 109.</p>\n<p>Gelingt dir sogar ein Check, zählt das natürlich auch. Diese Übung bereitet dich auf das Spiel 121 von übermorgen vor.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Aufnahmen mit Zwei-Dart-Rest oder Check (von 15)"
        },
        "ziel": {
          "leicht": 8,
          "normal": 10,
          "schwer": 12
        },
        "tipp": "Bei 101 bis 110 bist du oft schon mit einem einzigen Single im Zwei-Dart-Bereich. Wirf dann mit dem zweiten Pfeil nicht auf ein riskantes Triple, sondern stell dich auf einen guten Rest.",
        "varianten": {
          "leichter": "Erfolg ist jeder Rest unter 101.",
          "schwerer": "Erfolg nur bei einem Rest von 2 bis 60 oder einem Check."
        }
      }
    ],
    "challenge": {
      "id": "t55-c",
      "titel": "Catch 10: Zufallszahlen",
      "minuten": 10,
      "wie": "<p>Ziehe 10 zufällige Zahlen zwischen 61 und 100. Spiele jede nach den Regeln von Catch 40: je höchstens 6 Darts, 3 Punkte für einen Check mit 2 Darts (bei der 99 mit 3 Darts), 2 Punkte mit 3 Darts, 1 Punkt mit 4 bis 6 Darts.</p>\n<p>Zähle die Punkte zusammen. Höchstens 30 Punkte sind möglich.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 30,
        "label": "Catch-Punkte aus 10 Zufallszahlen (max. 30)"
      },
      "medaillen": {
        "bronze": 3,
        "silber": 5,
        "gold": 8
      }
    },
    "reflexion": "Welche Zahlen waren heute deine Nullen, und woran lag es meistens: am Triple, am Doppel, an der Rechnung oder am Bust?",
    "hausaufgabe": "Nimm deine fünf schlechtesten Catch-40-Zahlen und schreib für jede den Weg, den Rest nach einem Single und deinen Setup-Pfeil für den Notfall auf."
  },
  {
    "tag": 56,
    "stufe": 3,
    "titel": "Lernzahlen: deine Catch-40-Nullen gezielt trainieren",
    "fokus": "checkout",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du Catch 40 gespielt und am Ende deine Nullen notiert: die Zahlen, bei denen du trotz sechs Darts keinen Punkt geholt hast. Heute arbeitest du gezielt an genau diesen Zahlen. Das Prinzip kennst du vom Wochen-Benchmark: erst messen, dann die Schwächen trainieren, dann noch einmal messen.</p>\n<p>Der Trainingsplan des früheren Profis Anton Pein, den das Recherche-Dossier des Kurses ausgewertet hat, enthält dafür eine klare Regel: Schwache Finishzahlen trainiert man, bis jede <b>zehnmal gecheckt</b> ist. Das schaffst du nicht an einem Tag, und das musst du auch nicht. Deine Lernzahlen kommen auf eine Liste und bleiben dort, bis sie die zehn Checks erreicht haben, verteilt über die kommenden Wochen.</p>\n<p>Bevor du wirfst, lohnt sich eine kurze Diagnose. Jede Null hat eine Ursache, und meistens ist es eine von vier: Das Triple am Anfang des Weges ging daneben. Das Doppel am Ende ging daneben. Du hast falsch oder zu langsam gerechnet. Oder du hast dich überworfen. Schau auf deine Notizen von gestern und ordne jede Null einer Ursache zu. Davon hängt ab, welche Drills heute für dich am wichtigsten sind.</p>\n<p>Wähle dann <b>drei Lernzahlen</b>. Wenn du gestern kein Catch 40 gespielt hast, nimm drei Reste zwischen 61 und 100, bei denen du am Board zögerst. Schreib zu jeder Zahl drei Dinge auf: den Standardweg, den Rest nach einem Single auf dem ersten Pfeil und deinen Plan B. Ein Beispiel: 77 läuft über T19 und D10. Trifft der erste Pfeil nur die Single 19, bleiben 58, also S18 und D20. Ein fester Plan B ist genauso wichtig wie der Hauptweg.</p>\n<p>Heute ist kein neues Thema dran, sondern Festigung. Das fühlt sich manchmal weniger spannend an als ein neuer Drill. Aber genau hier entscheidet sich, ob Wege im Match sitzen. Morgen beim Spiel 121 brauchst du sie, denn nach einer guten Stell-Aufnahme landest du fast immer in genau dem Bereich, den du heute übst.</p>\n<p>Ein letzter Hinweis: Lernzahlen sind keine Schwäche, die man verstecken muss. Jeder Spieler hat Reste, die ihm nicht liegen. Wer sie kennt und gezielt trainiert, ist den meisten anderen einen Schritt voraus.</p>",
      "vertiefung": [
        {
          "titel": "Test, Training, Test im Finish: das Zehnmal-Prinzip",
          "html": "<p>Anton Pein beschreibt in seinem Trainingsplan einen klaren Ablauf. Ein Test zeigt, welche Felder und Finishzahlen schwach sind. Danach werden genau diese trainiert, Felder bis zu einer festen Trefferzahl und Finishzahlen, bis jede zehnmal gecheckt ist. Am Ende steht derselbe Test noch einmal. In einem Beispiel aus dem Plan werden an zwei Tagen fünf Finishzahlen je zehnmal ausgecheckt.</p>\n<p>Warum gerade zehnmal? Der Plan begründet die Zahl nicht wissenschaftlich, aber die Idee ist einleuchtend. Ein einzelner Check kann Glück sein. Zehn Checks bedeuten, dass du den Weg viele Male komplett gespielt hast, inklusive der Fehlwürfe dazwischen und der Situationen nach einem halben Treffer. Danach kennst du die Zahl wirklich.</p>\n<p>Der Kurs übernimmt das Prinzip mit einer Anpassung. Auf deinem Niveau würde es mehrere Stunden dauern, fünf Zahlen je zehnmal zu checken. Deshalb verteilst du die Arbeit: heute ein konzentrierter Block, danach ein paar Minuten an den nächsten Trainingstagen, zum Beispiel im Anschluss ans Aufwärmen.</p>\n<p>Führe dafür eine Lernzahlen-Liste mit einer Strichspalte. Jeder Check bekommt einen Strich. Bei zehn Strichen wird die Zahl abgehakt, und eine neue rückt nach. So wird aus einer Schwäche Schritt für Schritt eine Stärke.</p>"
        },
        {
          "titel": "Wie du eine Lernzahl zerlegst",
          "html": "<p>Eine Lernzahl ist mehr als ein Weg. Sie besteht aus einem Hauptweg und mindestens einem Plan B für den häufigsten Fehlwurf. Gute Standardwege sind so gebaut, dass ein Single auf dem ersten Pfeil noch einen Zwei-Dart-Rest lässt. Das kennst du aus den Lektionen zu den Wegen von 61 bis 100.</p>\n<p>Drei Beispiele aus der Standardtabelle des Kurses. <b>77</b> läuft über T19 und D10. Die Single 19 lässt 58, und das ist S18 und D20. <b>63</b> läuft über T13 und D12. Die Single 13 lässt 50, also S18 und D16 oder direkt das Bull. <b>87</b> läuft über T17 und D18. Die Single 17 lässt 70, also T10 und D20.</p>\n<p>Zerlege jede deiner Lernzahlen auf diese Weise. Frag dich bei jedem Weg: Was bleibt nach einem Treffer im Triple, was nach einem Single, und was mache ich, wenn der erste Pfeil im Nachbarsegment landet? Bei 77 zum Beispiel lässt die Single 7 genau 70, die Single 3 genau 74, beides sind Zwei-Dart-Wege (T10 D20 und T14 D16).</p>\n<p>Wenn dir bei einer Zahl der Plan B nicht einfällt, ist genau das der Grund für deine Null. Schreib ihn auf eine Karteikarte, so wie du es in den Finish-Tagen gelernt hast. Zehn Sekunden Nachdenken am Schreibtisch sparen im Leg eine ganze Aufnahme.</p>"
        },
        {
          "titel": "Lernzahlen im Alltag",
          "html": "<p>Am Tag der Wege von 81 bis 100 hast du gelesen, warum kurze, verteilte Wiederholungen mehr bringen als lange Sitzungen am Stück. Für Lernzahlen gilt das ganz besonders. Fünf Minuten an fünf Tagen schlagen 25 Minuten an einem Tag.</p>\n<p>Ein praktischer Ablauf, den du ab morgen einbauen kannst: Nach dem Aufwärmen spielst du jede deiner drei Lernzahlen einmal mit sechs Darts. Das dauert drei bis vier Minuten. Jeder Check bekommt einen Strich auf deiner Liste. Wer mehr Zeit hat, spielt die Zahl, die am weitesten von zehn Strichen entfernt ist, noch zwei weitere Male.</p>\n<p>Dazu kommt das Training ohne Board. Lies abends deine Karteikarten mit Hauptweg und Plan B. Wenn du eine Zahl siehst und den Weg innerhalb von drei Sekunden weißt, sitzt sie im Kopf. Dann fehlt nur noch die Treffsicherheit, und die kommt über das Werfen.</p>\n<p>Und wenn eine Lernzahl sich über Wochen nicht bessert, schau noch einmal auf ihre Ursache. Liegt es am Triple, hilft ein anderer Weg mit einem Triple, das du besser triffst. Liegt es am Doppel, hilft ein Weg über dein Stärke-Doppel. Die Standardtabelle ist ein Vorschlag, kein Gesetz.</p>"
        },
        {
          "titel": "201 Challenge: die Leiter für lange Finishes",
          "html": "<p>Eine Trainingsplattform beschreibt ein Leiterspiel mit 201: Du startest bei 201 und hast 12 Darts, also vier Aufnahmen, zum Auschecken. Gelingt es, geht es 10 höher weiter, also bei 211. Gelingt es nicht, geht es eins herunter. Als Standard-Einheit nennt die Plattform 20 Minuten. Im Kurs gehst du nie unter 201 und spielst 15 Minuten.</p>\n<p>Die 201 ist ein schöner Prüfstein, weil sie alles verbindet, was du in dieser Stufe gelernt hast. In den ersten Aufnahmen scorst du, achtest auf Bogeys und stellst dich in einen Finish-Bereich. Danach brauchst du deine Wege. Wer nach zwei Aufnahmen bei 100 oder weniger steht, hat noch zwei Aufnahmen für den Check, und dort helfen dir genau die Lernzahlen von heute.</p>\n<p>Ein guter Plan für 201 lautet: zwei gute Scoring-Aufnahmen, dann mit der dritten Aufnahme auf einen Rest stellen, den du sicher kennst. Ein englischer Händler-Ratgeber nennt für das verwandte Spiel „201 in möglichst wenigen Darts“ 10 bis 12 Darts als gut. Wer das schafft, kommt auf der Leiter schnell nach oben.</p>\n<p>Erwarte heute keine großen Sprünge. Wenn du die 201 einmal checkst und bei 211 landest, ist das auf deinem Niveau ein gutes Ergebnis.</p>"
        },
        {
          "titel": "Catch 40 in Blöcken: Fortschritt über Wochen messen",
          "html": "<p>Ein komplettes Catch 40 dauert lange, auf deinem Niveau oft 40 Minuten und mehr. Deshalb ist es sinnvoll, das Spiel in Blöcke zu zerlegen. Im Kurs gibt es vier: Block 1 mit 61 bis 72, Block 2 mit 73 bis 84, Block 3 mit 85 bis 96 und den kurzen Block 4 mit 97 bis 100.</p>\n<p>Jeder Block hat seinen eigenen Charakter. Block 1 enthält viele Wege über kleinere Triples und die beiden Single-Bull-Wege 61 und 65. Block 2 läuft oft über die großen Triples und endet häufig auf D12 und D16. In Block 3 stecken Klassiker wie 90, 92 und 96 sowie einige Wege über T17 und T19. Block 4 enthält die 100 und die 99, die als einzige Zahl des Spiels drei Pfeile braucht.</p>\n<p>Der Vorteil der Blöcke: Du kannst sie in kürzere Trainingstage einbauen und trotzdem über Wochen vergleichen. Notiere für jeden Block das Datum und die Punkte. So siehst du nicht nur, ob dein Finish insgesamt besser wird, sondern auch, in welchem Bereich.</p>\n<p>Für einzelne Blöcke gibt es keine belegten Richtwerte, und auch für das komplette Spiel nennt die Quelle keine. Deine Vergleichswerte sind deshalb deine eigenen früheren Ergebnisse. Ein Block, in dem du vor zwei Wochen 3 Punkte geholt hast und heute 6, ist ein echter Fortschritt, egal was andere dort holen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Du trainierst eine Lernzahl nur, bis sie einmal klappt",
          "ursache": "Ein einzelner Check fühlt sich wie ein Erfolg an, sagt aber wenig.",
          "korrektur": "Die Zahl bleibt auf der Liste, bis sie zehnmal gecheckt ist, verteilt über mehrere Tage."
        },
        {
          "bild": "Als Lernzahlen wählst du Reste, die dir ohnehin liegen",
          "ursache": "Schwächen zu üben ist unangenehm; man weicht unbewusst aus.",
          "korrektur": "Nimm wirklich deine Nullen aus Catch 40 oder die Reste, bei denen du am Board am längsten zögerst."
        },
        {
          "bild": "Du erklärst eine Null mit Pech",
          "ursache": "Die Ursache wird nicht benannt, deshalb ändert sich nichts.",
          "korrektur": "Jede Null einer der vier Ursachen zuordnen: Triple, Doppel, Rechnung oder Bust, und gezielt daran arbeiten."
        },
        {
          "bild": "Du wechselst den Weg für eine Lernzahl jeden Tag",
          "ursache": "Unsicherheit, welcher Weg der beste ist.",
          "korrektur": "Einen festen Hauptweg und einen festen Plan B wählen und mindestens zwei Wochen dabei bleiben."
        }
      ],
      "merke": [
        "Jede Null hat eine Ursache: Triple, Doppel, Rechnung oder Bust.",
        "Eine Lernzahl bleibt auf der Liste, bis sie zehnmal gecheckt ist.",
        "Fester Hauptweg, fester Plan B."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. Je 2 Aufnahmen auf die Triples deiner Lernzahlen (zum Beispiel T13, T17 oder T19), dann je 3 Pfeile auf ihre Doppel.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t56-d1",
        "titel": "Lernzahlen-Block: drei Zahlen, je drei Versuche",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Wähle drei Lernzahlen aus deinen Catch-40-Nullen. Ohne Catch 40 nimmst du drei Reste zwischen 61 und 100, bei denen du am Board zögerst. Spiele jede Zahl dreimal, jeweils mit höchstens 6 Darts (zwei Aufnahmen), Double-Out und Bust-Regel.</p>\n<p>Sag vor jedem Versuch Hauptweg und Plan B laut. Zähle die Checks und mach für jeden Check einen Strich auf deiner Lernzahlen-Liste.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 9,
          "label": "Gecheckte Lernzahlen mit 6 Darts (von 9 Versuchen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 4
        },
        "tipp": "Geht der erste Pfeil ins Single, ist das der Moment für deinen Plan B. Ihn laut anzusagen, bevor du weiterwirfst, verhindert Rechenfehler.",
        "varianten": {
          "leichter": "9 Darts pro Versuch.",
          "schwerer": "Nur 3 Darts pro Versuch."
        }
      },
      {
        "id": "t56-d2",
        "titel": "Das Zehnmal-Prinzip",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Nimm deine schwierigste Lernzahl und spiele sie immer wieder mit je 6 Darts, bis du sie zehnmal gecheckt hast oder 12 Minuten vorbei sind. Trag die Zahl der Checks ein.</p>\n<p>Zehn schaffst du heute kaum. Die Lernzahl bleibt einfach auf deiner Liste, und beim nächsten Mal machst du dort weiter, wo du aufgehört hast. So sieht es das Prinzip aus dem Trainingsplan von Anton Pein vor.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 10,
          "label": "Checks deiner schwierigsten Lernzahl in 12 Minuten"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Wenn nach fünf Versuchen noch kein Check dabei war, prüf die Ursache: Liegt es am Triple, am Doppel oder an der Rechnung?",
        "varianten": {
          "leichter": "9 Darts pro Versuch.",
          "schwerer": "Nach jedem verfehlten Versuch folgt eine Aufnahme nur auf das Doppel dieser Zahl."
        }
      },
      {
        "id": "t56-d3",
        "titel": "Five Checkouts (Stufe Intermediate)",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Ein Spiel von einer Trainingsplattform, die Stufe stammt aus einer ausführlichen Spielesammlung: Ziehe einen zufälligen Rest zwischen 2 und 99 und spiele ihn mit einer Aufnahme. Gelingt der Check, ziehst du den nächsten Rest. Gelingt er nicht, verlierst du ein Leben und ziehst ebenfalls einen neuen Rest. Ziel sind fünf Checks, mit drei verlorenen Leben ist das Spiel vorbei.</p>\n<p>Spiele 12 Minuten lang so viele Spiele wie möglich und trag die meisten Checks eines Spiels ein.</p>",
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
        "tipp": "Bei Resten über 60 mit nur einer Aufnahme hilft oft der Weg über ein Triple und dein Doppel. Kennst du ihn nicht sofort, ist das eine neue Lernzahl.",
        "varianten": {
          "leichter": "Fünf Leben statt drei.",
          "schwerer": "Ohne Leben: Der erste Fehlversuch beendet das Spiel."
        }
      },
      {
        "id": "t56-d4",
        "titel": "Die Doppel deiner Lernzahlen",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Schreib auf, auf welchen Doppeln deine drei Lernzahlen enden, zum Beispiel 79 auf D20, 87 auf D18 und 63 auf D12. Wirf je 20 Darts auf jedes dieser Doppel, insgesamt 60 Darts, und zähle die Treffer.</p>\n<p>Enden zwei Lernzahlen auf demselben Doppel, nimm als drittes das Doppel aus dem Plan B einer der Zahlen. Rechne für jedes Doppel deine Quote aus.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 60,
          "label": "Treffer auf den Doppeln deiner Lernzahlen (von 60 Darts)"
        },
        "ziel": {
          "leicht": 5,
          "normal": 7,
          "schwer": 9
        },
        "tipp": "Ist eines der Doppel deutlich schwächer als die anderen, prüfe, ob es für diese Lernzahl einen Weg über dein Stärke-Doppel gibt.",
        "varianten": {
          "leichter": "Je 15 Darts pro Doppel, Ziel um ein Viertel senken.",
          "schwerer": "Nach jedem Treffer wechselst du zum nächsten Doppel."
        }
      },
      {
        "id": "t56-d5",
        "titel": "Die Triples deiner Lernzahlen",
        "minuten": 10,
        "prio": 3,
        "wie": "<p>Genauso mit den Triples: Wirf je 15 Darts auf die Triples, mit denen deine Lernzahlen beginnen, zum Beispiel T13, T17 und T19. Insgesamt 45 Darts, gezählt werden Triple-Treffer.</p>\n<p>Notiere zusätzlich, wie oft du das Segment ganz verfehlt hast. Ein Single ist auf diesen Wegen kein Drama, ein Pfeil im Nachbarsegment schon eher.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Triple-Treffer auf den Triples deiner Lernzahlen (von 45 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Fixiere bei den ungewohnten Triples die Mitte des Feldes, nicht die Zahl am Rand. Die Zahl liegt außen, das Triple deutlich weiter innen.",
        "varianten": {
          "leichter": "Zähle jeden Pfeil im richtigen Segment.",
          "schwerer": "Nur ein Pfeil pro Triple im Wechsel, 15 Durchgänge."
        }
      },
      {
        "id": "t56-d6",
        "titel": "201 Challenge",
        "minuten": 15,
        "prio": 3,
        "wie": "<p>Ein Leiterspiel von einer Trainingsplattform: Du startest bei 201 und hast 12 Darts (vier Aufnahmen) zum Auschecken, Double-Out und Bust-Regel. Gelingt es, geht es 10 höher weiter (211, 221 und so weiter). Gelingt es nicht, geht es eins herunter, im Kurs nie unter 201.</p>\n<p>Die Plattform nennt 20 Minuten als Standard, du spielst 15. Trag die höchste Zahl ein, die du erreicht hast.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 400,
          "label": "Höchste erreichte Zahl in 15 Minuten"
        },
        "ziel": {
          "leicht": 211,
          "normal": 215,
          "schwer": 221
        },
        "tipp": "Plane die dritte Aufnahme als Stell-Aufnahme: Lieber einen bekannten Rest für die vierte Aufnahme stellen als blind weiterscoren.",
        "varianten": {
          "leichter": "15 Darts pro Zahl.",
          "schwerer": "9 Darts pro Zahl."
        }
      },
      {
        "id": "t56-d7",
        "titel": "Catch 40, Block 2: 73 bis 84",
        "minuten": 14,
        "prio": 3,
        "wie": "<p>Spiele die Zahlen 73 bis 84 nach den Catch-40-Regeln: je höchstens 6 Darts, 3 Punkte für einen Check mit 2 Darts, 2 Punkte mit 3 Darts, 1 Punkt mit 4 bis 6 Darts. Höchstens 36 Punkte.</p>\n<p>Block 1 kennst du schon aus dem Catch-40-Tag. Dieser Block enthält viele Wege über die großen Triples und endet besonders oft auf D12 und D16.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 36,
          "label": "Catch-40-Punkte für 73 bis 84 (max. 36)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 7
        },
        "tipp": "Notiere neue Nullen sofort auf deiner Lernzahlen-Liste. Der Block ist zugleich Training und Test.",
        "varianten": {
          "leichter": "Nur 73 bis 78 spielen (max. 18) und das Ziel halbieren.",
          "schwerer": "Direkt danach 85 bis 90 anhängen."
        }
      }
    ],
    "challenge": {
      "id": "t56-c",
      "titel": "Catch 5: deine Lernzahlen",
      "minuten": 8,
      "wie": "<p>Spiele deine fünf schlechtesten Catch-40-Zahlen aus der gestrigen Hausaufgabe noch einmal nach den Catch-40-Regeln: je höchstens 6 Darts, 3 Punkte für einen Check mit 2 Darts (bei der 99 mit 3 Darts), 2 Punkte mit 3 Darts, 1 Punkt mit 4 bis 6 Darts. Höchstens 15 Punkte.</p>\n<p>Gestern standen diese Zahlen bei 0. Jeder Punkt heute ist ein messbarer Fortschritt.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 15,
        "label": "Catch-Punkte deiner fünf Lernzahlen (max. 15)"
      },
      "medaillen": {
        "bronze": 1,
        "silber": 2,
        "gold": 4
      }
    },
    "reflexion": "Welche Ursache steckte am häufigsten hinter deinen Nullen, und hat das gezielte Training heute daran schon etwas verändert?",
    "hausaufgabe": "Leg deine Lernzahlen-Liste an: Zahl, Hauptweg, Plan B nach einem Single, Strichspalte für die Checks. Hak jede Zahl erst ab, wenn sie zehn Striche hat."
  },
  {
    "tag": 57,
    "stufe": 3,
    "titel": "121: Scoring und Finish verbinden",
    "fokus": "checkout",
    "minuten": 50,
    "test": false,
    "lektion": {
      "html": "<p>Heute fügst du alles zusammen, was du in dieser Stufe gelernt hast: Scoring, Umschalten, Stellen, Bogeys meiden und Finish-Wege. Das Werkzeug dafür ist eines der bekanntesten Trainingsspiele überhaupt: <b>121</b>. Der Ex-Profi Paul Nicholson hat es in seinen Kolumnen beschrieben, und viele Spieler auf allen Niveaus nutzen es in irgendeiner Form.</p>\n<p>Die Grundidee: Du startest bei <b>121 Rest</b> und musst ihn mit einer festen Anzahl Pfeile auschecken, Double-Out wie im Match. Gelingt das, ist die nächste Zahl dran, also 122. Gelingt es nicht, geht es zurück. In der Fassung für diese Stufe gilt:</p>\n<ul>\n<li>Du hast <b>12 Darts</b> (vier Aufnahmen) pro Zahl.</li>\n<li>Check geschafft: Die nächste Zahl ist eins höher.</li>\n<li>Check nicht geschafft: Die nächste Zahl ist eins niedriger, aber nie unter 121.</li>\n</ul>\n<p>Warum gerade 121? Weil diese Zahl zu groß für einen sicheren Zwei-Pfeil-Check und zu klein für ein reines Scoring-Spiel ist. Du musst also beides können: mit den ersten Pfeilen sinnvoll Punkte machen und dich dabei auf einen guten Rest stellen, und dann das Finish spielen. Genau so laufen die letzten Aufnahmen eines echten Legs ab.</p>\n<p>Denk 121 in zwei Schritten. <b>Schritt 1: stellen.</b> Mit der ersten Aufnahme willst du auf einen Rest kommen, den du kennst, am besten zwischen 41 und 80 oder direkt auf ein gutes Doppel. Ein Beispiel: T20 lässt 61 (25 D18), S20 lässt 101. Nach T20 und S20 bleiben 41, und der dritte Pfeil geht auf die S9 für 32 Rest. <b>Schritt 2: checken</b>, mit den Wegen der letzten Tage.</p>\n<p>Zwei Regeln helfen dir dabei. Erstens: <b>Nach jedem Pfeil neu rechnen.</b> Wer blind weiter auf die T20 wirft, landet schnell auf einem Rest, den er nicht mehr sinnvoll spielen kann. Zweitens: <b>Rest 1 ist Bust.</b> Bei kleinen Resten gilt besondere Vorsicht, denn eine Aufnahme mit Bust kostet dich Pfeile, ohne den Rest zu verändern.</p>\n<p>Realistisch erwartet: Mit 12 Darts gelingt dir die 121 auf deinem Niveau vielleicht in jedem zweiten Versuch. In 15 Minuten kommst du damit typischerweise ein paar Zahlen über 121 hinaus. Jede Zahl darüber ist ein echter Fortschritt.</p>",
      "vertiefung": [
        {
          "titel": "Regeln und Varianten von 121",
          "html": "<p>Es gibt mehrere Fassungen von 121, und das Recherche-Dossier des Kurses hat mindestens vier verschiedene Strafregeln gefunden. Für dich ist wichtig zu wissen, welche es gibt, damit du später steigern kannst.</p>\n<p><b>Die Fassung von Paul Nicholson:</b> Ab 121 aufwärts muss jede Zahl in höchstens <b>9 Darts</b> gecheckt werden. Gelingt das, geht es eins höher. Gelingt es nicht, geht es zurück auf 121 oder auf den letzten <b>Banker</b>. Ein Banker ist eine Zahl, die du mit den ersten drei Pfeilen gecheckt hast. Sie ist ab dann deine neue Untergrenze. Ursprünglich war das Spiel als Staffel für zwei oder drei Spieler gedacht.</p>\n<p><b>Leichtere und schwerere Varianten:</b> Für Einsteiger werden 12 Darts empfohlen, als schwerere Variante 6. Eine Händlerseite beschreibt außerdem die Variante, nach einem Fehlversuch nur eine Zahl herunterzugehen. Eine bekannte Darts-App bietet Dart-Limits von 3 bis 15 und verschiedene Banker-Regeln an.</p>\n<p><b>Die Kurs-Fassung:</b> Für Stufe 3 nimmst du 12 Darts und gehst nach einem Fehlversuch eine Zahl herunter, nie unter 121. In Stufe 4 wechselst du zu 9 Darts mit Banker. Fallen dir später auch 9 Darts leicht, ist die Fassung mit 6 Darts der nächste Schritt. So wächst das Spiel mit dir.</p>\n<p>Gemessen wird die <b>höchste erreichte Zahl</b> in einer festen Zeit, heute 15 Minuten. Das macht deine Ergebnisse vergleichbar, auch wenn ein Versuch mal länger dauert.</p>"
        },
        {
          "titel": "121 zerlegt: die wichtigsten Wege",
          "html": "<p>Der Standardweg für 121 in drei Pfeilen lautet laut Dossier <b>T17 T10 D20</b>. Für dich ist er aber nur ein Weg unter mehreren, denn mit 12 Darts musst du nicht in einer Aufnahme checken. Wichtiger ist, was nach dem ersten Pfeil passiert.</p>\n<ul>\n<li><b>Erster Pfeil T20:</b> Es bleiben 61, ein Zwei-Pfeil-Weg über 25 D18 oder T15 D8.</li>\n<li><b>Erster Pfeil S20:</b> Es bleiben 101. Mit zwei Pfeilen geht T17 Bull, realistischer ist aber Stellen: S20 lässt 81, T20 lässt 41.</li>\n<li><b>Erster Pfeil T19:</b> Es bleiben 64, also T16 D8.</li>\n<li><b>Erster Pfeil S19:</b> Es bleiben 102, eine der Zwei-Pfeil-Lücken. Jetzt nicht auf einen Check spielen, sondern stellen.</li>\n</ul>\n<p>Siehst du das Muster? Die meisten Spieler gehen bei 121 zuerst auf ein großes Triple und spielen dann, was übrig bleibt. Das ist für deine Stufe eine gute Strategie, weil sie dich auf bekannte Wege führt.</p>\n<p>Ab 122 verschieben sich die Reste um je eins. Bei 122 lässt T20 62 (T10 D16), bei 124 lässt T20 64 (T16 D8), bei 125 lässt T20 65 (25 D20). Je höher du kommst, desto wichtiger wird es, die Wege von 61 bis 100 sicher abzurufen. Spätestens hier zahlt sich die Karteikarten-Arbeit der letzten Tage aus.</p>"
        },
        {
          "titel": "Profi-Wissen: Was man über 121 bei Profis weiß",
          "html": "<p>Paul Nicholson schreibt, dass er 121 oft mit anderen Profis gespielt hat, und nennt dabei unter anderem Michael van Gerwen. Er beschreibt auch, dass er es zum ersten Mal bei einem großen Turnier mit van Gerwen gespielt habe. Mehr als diese Anekdoten über das Trainingsverhalten anderer Spieler ist nicht belegt, deshalb erfinden wir hier auch keine Routinen.</p>\n<p>Eine interessante Zahl nennt Nicholson zu einer verwandten Übung: Bei Advanced 201, also 201 in sechs Pfeilen, schaffen Profis das laut ihm etwa in sechs von zehn Versuchen. Daran siehst du, welches Niveau hinter den kurzen Fassungen dieser Spiele steckt. Für dich ist das kein Maßstab, sondern eine Orientierung, wohin die Reise gehen kann.</p>\n<p>Aus derselben Quelle stammt eine Anekdote, nach der ein Zweierteam in rund 40 Minuten von 121 bis 170 gekommen sei. Auch das ist nur eine Einzelangabe. Sie zeigt aber, wie lange solche Leitern selbst auf hohem Niveau dauern.</p>\n<p>Für dein Training heißt das: Miss deine Fortschritte bei 121 an dir selbst. Wenn du heute 123 erreichst und in vier Wochen 126, hast du in dem Bereich, auf den es im Match ankommt, einen deutlichen Schritt gemacht.</p>"
        },
        {
          "titel": "Wissenschaft: Die richtige Schwierigkeit finden",
          "html": "<p>Warum 12 Darts und nicht 9? Weil eine Übung dann am meisten bringt, wenn sie fordert, aber erreichbar ist. In der Sportwissenschaft gibt es dafür das sogenannte Challenge-Point-Prinzip: Eine Aufgabe soll so schwer sein, dass man sie oft, aber nicht immer schafft.</p>\n<p>Ein englischsprachiger Trainingsratgeber übersetzt das für ein Scoring-Spiel in eine einfache Regel: Wähle die Schwelle, bei der du etwa 60 Prozent der Spiele gewinnst, und erhöhe sie, sobald du regelmäßig 70 bis 75 Prozent gewinnst. Diese Regel ist ein Erfahrungswert, aber sie passt gut zu dem, was die Zielsetzungsforschung allgemein sagt: Konkrete, herausfordernde Ziele mit Rückmeldung bringen mehr als „gib dein Bestes“.</p>\n<p>Für 121 bedeutet das: Wenn du mehr als zwei Drittel deiner Versuche mit 12 Darts schaffst, ist die Kurs-Fassung zu leicht für dich. Dann wechsle auf 9 Darts. Wenn du weniger als jeden dritten Versuch schaffst, nimm vorübergehend 15 Darts.</p>\n<p>Die App des Kurses arbeitet nach einem ähnlichen Prinzip: Wer seine Ziele regelmäßig übertrifft, bekommt schwerere Zielwerte, wer sie mehrfach verfehlt, bekommt Unterstützung. Dein Job ist nur, ehrlich zu zählen.</p>"
        },
        {
          "titel": "Statistik: Wo verlierst du deine Legs?",
          "html": "<p>121 ist eine gute Gelegenheit, über Kennzahlen nachzudenken, denn es zeigt dir, ob dir eher das Stellen oder das Finish Probleme macht. Im Match hilft dir eine ähnliche Trennung.</p>\n<p>Die bekannteste Kennzahl ist der 3-Dart-Average. Daraus lässt sich die Pfeilzahl pro gewonnenem 501-Leg ableiten: 1503 geteilt durch den Average. Ein Average von 50 entspricht also etwa 30 Pfeilen pro Leg, ein Average von 60 etwa 25.</p>\n<p>Paul Nicholson schlägt eine andere Messung vor: Wie schnell kommst du an ein Doppel-Finish heran? Er argumentiert, dass der normale Average Spieler doppelt bestraft, die viele Pfeile aufs Doppel brauchen. Das Kurs-Dossier leitet daraus eine einfache Idee für dein eigenes Training ab: Miss getrennt, wie viele Pfeile du von 501 bis zu einem Rest von 100 oder weniger brauchst, und wie viele danach bis zum Check.</p>\n<p>Eine Modellrechnung im Dossier zeigt, warum das wichtig ist: Gerade auf deinem Niveau ist der Abstand zwischen reinem Scoring-Average und Match-Average groß, weil viele Pfeile im Finish-Bereich verloren gehen. Wer seine Finish-Pfeile senkt, verbessert seinen Match-Average oft stärker als durch bessere Triples.</p>\n<p>Genau diese Trennung wirst du im Stufentest in drei Tagen nutzen.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Nach der ersten Aufnahme stehst du auf einem unbrauchbaren Rest",
          "ursache": "Alle drei Pfeile gingen blind auf die T20.",
          "korrektur": "Vor dem dritten Pfeil immer stellen: Welcher Rest bleibt, und kenne ich den Weg?"
        },
        {
          "bild": "Du rechnest zu langsam und verlierst den Rhythmus",
          "ursache": "Die Wege zwischen 61 und 100 sitzen noch nicht.",
          "korrektur": "Beim Pfeileholen rechnen und die Karteikarten-Hausaufgabe weiterführen."
        },
        {
          "bild": "Busts bei kleinen Resten in der dritten oder vierten Aufnahme",
          "ursache": "Ungeduld: Nach vielen Pfeilen soll es schnell gehen.",
          "korrektur": "Bei kleinen Resten bewusst langsam rechnen; jeder Bust kostet eine ganze Aufnahme."
        },
        {
          "bild": "Du triffst die 121, aber bei 122 oder 123 fällt alles auseinander",
          "ursache": "Die Wege für die neuen Reste nach dem ersten Pfeil sind unbekannt.",
          "korrektur": "Für jede neue Zahl vor dem ersten Pfeil sagen, was T20 und S20 lassen würden."
        },
        {
          "bild": "Nach drei Fehlversuchen in Folge wirst du hektisch",
          "ursache": "Die Leiter fühlt sich wie ein Absturz an.",
          "korrektur": "Die Strafe ist klein (eine Zahl herunter). Ein ruhiger 3-R-Reset vor dem nächsten Versuch hilft mehr als jeder Technikgedanke."
        }
      ],
      "merke": [
        "121 in zwei Schritten: erst stellen, dann checken.",
        "Nach jedem Pfeil neu rechnen, nie blind weiterwerfen.",
        "Rest 1 ist Bust: Die Aufnahme zählt nicht."
      ]
    },
    "aufwaermen": {
      "text": "Arme lockern. 2 Aufnahmen auf die T20, dann je 5 Pfeile auf D20, D16 und D10, zum Schluss 3 Pfeile aufs Single-Bull.",
      "minuten": 5
    },
    "drills": [
      {
        "id": "t57-d1",
        "titel": "Stellen aus dem Dreistelligen",
        "minuten": 12,
        "prio": 1,
        "wie": "<p>Ziehe 15 zufällige Reste zwischen 101 und 130. Für jeden Rest hast du eine Aufnahme. Ziel: auschecken oder danach auf einem Rest stehen, den du kennst. Erfolg ist ein Rest zwischen 41 und 80, ein gerader Rest bis 40 oder ein Check.</p>\n<p>Sag vor dem ersten Pfeil laut, was T20 und S20 lassen würden. Vor dem dritten Pfeil rechnest du neu und stellst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Aufnahmen mit gutem Rest oder Check (von 15)"
        },
        "ziel": {
          "leicht": 8,
          "normal": 10,
          "schwer": 12
        },
        "tipp": "Bei 101 bis 110 ist oft schon nach zwei Pfeilen ein Rest unter 80 erreicht. Wirf den dritten Pfeil dann auf ein großes Single, das einen geraden Rest oder einen Rest zwischen 41 und 60 lässt.",
        "varianten": {
          "leichter": "Erfolg ist jeder Rest unter 81, auch ungerade unter 41.",
          "schwerer": "Erfolg nur bei einem Rest von 2 bis 60 oder einem Check."
        }
      },
      {
        "id": "t57-d2",
        "titel": "121 in 12 Darts",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele fünf Versuche, jeweils bei 121 Rest und mit höchstens 12 Darts (vier Aufnahmen). Double-Out, Bust-Regel wie im Match. Die Leiter spielst du heute in der Challenge, hier zählt nur der feste Startwert.</p>\n<p>Zähle die gecheckten Versuche. Notiere bei jedem Versuch, nach wie vielen Pfeilen du unter 81 warst.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 5,
          "label": "Gecheckte 121er mit 12 Darts (von 5 Versuchen)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Wenn du regelmäßig nach drei Pfeilen unter 81 bist, aber trotzdem nicht checkst, liegt die Baustelle beim Doppel, nicht beim Scoring.",
        "varianten": {
          "leichter": "15 Darts pro Versuch.",
          "schwerer": "9 Darts pro Versuch (Nicholson-Fassung)."
        }
      },
      {
        "id": "t57-d3",
        "titel": "Grindout ab 81",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Ein Spiel einer englischsprachigen Trainingsplattform: Du startest bei 81 und hast 6 Darts zum Auschecken. Gelingt es, ist die nächste Zahl eins höher. Gelingt es nicht, eins niedriger, aber nie unter 81. Checkst du in höchstens 3 Darts, wird diese Zahl gesichert: Du fällst danach nie mehr unter sie.</p>\n<p>Spiele 12 Minuten und trag die höchste erreichte Zahl ein. Die Quelle nennt 90 als Einsteiger-Niveau, 120 als fortgeschrittenen Einsteiger und 140 als Ligaspieler. In 12 Minuten sind schon wenige Zahlen über 81 ein gutes Ergebnis.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 170,
          "label": "Höchste erreichte Zahl nach 12 Minuten"
        },
        "ziel": {
          "leicht": 82,
          "normal": 83,
          "schwer": 85
        },
        "tipp": "Die gesicherte Zahl ist dein Banker. Eine schnelle Drei-Pfeil-Chance zu nutzen, lohnt sich hier doppelt.",
        "varianten": {
          "leichter": "9 Darts pro Zahl.",
          "schwerer": "Nach einem Fehlversuch zurück auf 81 bzw. deinen Banker."
        }
      },
      {
        "id": "t57-d4",
        "titel": "Triple und Bull: die Zwei-Pfeil-Finishes über 100",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Die vier Zwei-Pfeil-Finishes über 100 enden alle auf dem Bull: 110 (T20 Bull), 107 (T19 Bull), 104 (T18 Bull) und 101 (T17 Bull). Spiele jeden Weg sechsmal mit genau zwei Pfeilen, insgesamt 24 Versuche und 48 Pfeile.</p>\n<p>Gezählt wird jeder Pfeil, der sein Ziel trifft: das Triple beim ersten, das Bullseye (50) beim zweiten.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 48,
          "label": "Pfeile auf dem jeweiligen Ziel (von 48 Darts)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Der Sprung vom Triple zum Bull ist kurz, aber der Zielpunkt ändert sich stark. Lass den Blick bewusst zur Mitte wandern, bevor du ausholst.",
        "varianten": {
          "leichter": "Beim Bull zählt auch das Single-Bull.",
          "schwerer": "Gezählt werden nur Versuche, bei denen beide Pfeile treffen; Ziel dann leicht 0, normal 1, schwer 2."
        }
      },
      {
        "id": "t57-d5",
        "titel": "JDC Challenge",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Ein Leistungstest, der im Umfeld der Junior Darts Corporation entwickelt wurde. Er hat drei Teile, insgesamt 57 Darts:</p>\n<ol>\n<li><b>Shanghai 10 bis 15:</b> je 3 Darts auf 10, 11, 12, 13, 14 und 15. Punkte = getroffener Feldwert (Single, Doppel oder Triple der Zahl). Single, Doppel und Triple derselben Zahl in einer Aufnahme geben 100 Bonuspunkte.</li>\n<li><b>Doppel:</b> je 1 Dart auf D1 bis D20, dann 1 Dart aufs Bull. Jeder Doppeltreffer gibt 50 Punkte, das Bullseye 100.</li>\n<li><b>Shanghai 15 bis 20:</b> wie Teil 1.</li>\n</ol>\n<p>Trag deine Gesamtpunkte ein. Die Farbgrade: Weiß bis 149, Lila ab 150, Gelb ab 300, Grün ab 450, Blau ab 600, Rot ab 700, Schwarz ab 850, Gold ab 1250.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 3380,
          "label": "JDC-Challenge-Punkte"
        },
        "ziel": {
          "leicht": 300,
          "normal": 400,
          "schwer": 500
        },
        "tipp": "Der Doppelteil bringt mit jedem Treffer 50 Punkte, mehr als die meisten Shanghai-Aufnahmen. Nimm dir für jeden dieser 21 Pfeile die volle Routine.",
        "varianten": {
          "leichter": "Im Doppelteil 2 Darts pro Doppel; jeder Treffer zählt 50.",
          "schwerer": "Im Shanghai-Teil zählen nur Doppel und Triples."
        }
      },
      {
        "id": "t57-d6",
        "titel": "Die Klassiker-Liste",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele sieben Reste, die im Darts als Klassiker gelten: 170, 141, 121, 100, 81, 61 und 40. Für jeden Rest hast du 9 Darts (drei Aufnahmen). Double-Out, Bust-Regel, Bogeys meiden.</p>\n<p>Zähle die gecheckten Reste. Notiere bei jedem Fehlschlag, in welcher Phase es scheiterte: beim Scoring, beim Stellen oder beim Doppel.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 7,
          "label": "Gecheckte Klassiker mit 9 Darts (von 7)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 4
        },
        "tipp": "Bei 141 ist der Weg T20 T19 D12. Für dich ist die erste Aufnahme aber fast immer eine Stell-Aufnahme: Nach T20 S19 bleiben 62 (T10 D16).",
        "varianten": {
          "leichter": "12 Darts pro Rest.",
          "schwerer": "Die Wege beim ersten Wurf nicht ansagen dürfen, sondern ohne Bedenkzeit spielen."
        }
      }
    ],
    "challenge": {
      "id": "t57-c",
      "titel": "121-Leiter",
      "minuten": 15,
      "wie": "<p>Spiele 121 nach der Kurs-Fassung: 12 Darts pro Zahl, Check geschafft bedeutet die nächste Zahl eins höher, nicht geschafft eins niedriger, nie unter 121.</p>\n<p>Stell einen Timer auf 15 Minuten. Trag die höchste Zahl ein, die du in dieser Zeit erreicht hast. Wer 121 nie checkt, trägt 121 ein.</p>",
      "eingabe": {
        "typ": "punkte",
        "max": 170,
        "label": "Höchste erreichte Zahl in 15 Minuten"
      },
      "medaillen": {
        "bronze": 122,
        "silber": 123,
        "gold": 125
      }
    },
    "reflexion": "Woran ist 121 heute häufiger gescheitert: am Stellen in der ersten Aufnahme oder am Doppel am Ende? Was folgt daraus für deine nächsten Trainingstage?",
    "hausaufgabe": "Schreib dir für 121 bis 125 auf, was T20, S20 und T19 als erster Pfeil jeweils lassen und wie du danach weiterspielst."
  },
  {
    "tag": 58,
    "stufe": 3,
    "titel": "Spieltag: 501 gegen den unsichtbaren Gegner",
    "fokus": "match",
    "minuten": 55,
    "test": false,
    "lektion": {
      "html": "<p>Gestern hast du beim Spiel 121 Scoring und Finish zusammengebracht. Heute geht es aufs große Feld: 501, das klassische Leg. Der Tag ist ein Spieltag wie der mit 301, nur länger. Übermorgen ist Stufentest, und heute ist die letzte große Einheit davor. Morgen folgt eine Generalprobe in kleinerer Dosis.</p>\n<p>Ein 501-Leg dauert auf deinem Niveau grob 30 bis 40 Darts. Darin steckt alles, was du in dieser Stufe gelernt hast: Scoring mit Segment-Treue, Umschalten bei Blockaden, Bogeys meiden, Stellen, die Wege bis 100 und am Ende dein Stärke-Doppel. Ein Leg ist der ehrlichste Test dafür, ob die einzelnen Bausteine zusammenpassen.</p>\n<p>Dein Gegner ist wieder der <b>unsichtbare Gegner</b>, diesmal mit 39 Darts. Checkst du in 39 Darts oder weniger, gewinnst du das Leg. Rechnerisch entsprechen 39 Darts einem Average von etwa 38,5, denn 1503 geteilt durch 39 ergibt 38,5. Gewinnst du die Mehrheit, wird der Gegner beim nächsten Mal einen Dart schneller.</p>\n<p>Heute lernst du außerdem zwei Messungen, die dir zeigen, wo ein Leg gewonnen oder verloren wird. Der <b>First-9-Average</b> ist der Schnitt deiner ersten drei Aufnahmen, also reines Scoring. Die zweite Zahl ist die Zahl der Darts bis zu deinem ersten Pfeil auf ein Finish-Doppel. Sie geht auf eine Idee des Ex-Profis Paul Nicholson zurück, die du am 121-Tag kennengelernt hast. Beide Zahlen zusammen verraten, ob du eher beim Scoring oder im Finish Pfeile verlierst.</p>\n<p>Eine Situation verdient heute besondere Aufmerksamkeit: das erste Doppel des Legs. Im Training wirfst du Doppel oft in Serie, im Leg kommt das erste nach acht, zehn oder zwölf Aufnahmen Scoring. Der Wechsel vom großen Ziel T20 auf das schmale Doppel fällt vielen schwer. Deshalb übst du ihn heute gezielt.</p>\n<p>Für den ganzen Tag gilt: Spiel wie im Match. Einwurf-Sequenz, Routine bei jedem Pfeil, Rest beim Pfeileholen rechnen, keine Wiederholungen. Und lass dich nicht vom Limit des Gegners treiben. Du spielst deinen nächsten Pfeil, nicht seine Zahl.</p>",
      "vertiefung": [
        {
          "titel": "First 9: dein Scoring im echten Leg",
          "html": "<p>Der First-9-Average ist der Durchschnitt der ersten drei Aufnahmen eines Legs, also der ersten neun Pfeile. In dieser Phase gibt es noch kein Finish und kaum Setup-Würfe, deshalb misst die Zahl fast reines Scoring. Die Statistik-Erklärung einer bekannten Darts-App beschreibt das so.</p>\n<p>Der First-9-Wert liegt fast immer über dem Average des ganzen Legs, weil am Ende auf kleine Zahlen und Doppel geworfen wird. Dieselbe App weist auf ein typisches Muster hin: Ein starker First-9-Wert bei schwacher Checkout-Quote zeigt ein Finish-Problem an. Wer vorne gut scort, aber hinten viele Pfeile braucht, sollte mehr Zeit ins Finish stecken.</p>\n<p>Der Ex-Profi Paul Nicholson ist auch beim First-9-Wert skeptisch. Er hält ihn für nicht viel aussagekräftiger als den normalen Average, weil manche Spieler langsam ins Leg finden und später stark scoren. Für dein Training ist er trotzdem nützlich, wenn du ihn mit deinen Trainingswerten vergleichst.</p>\n<p>Dein Vergleichswert ist der Scoring-Schnitt aus den Drills dieser Stufe, etwa aus dem Wochen-Benchmark. Liegt dein First-9-Wert im Leg deutlich darunter, verlierst du am Leg-Anfang Punkte, oft durch Hektik oder ein zu kurzes Aufwärmen. Liegt er auf demselben Niveau, trägt dein Scoring auch unter Spielbedingungen.</p>"
        },
        {
          "titel": "Wie schnell kommst du ans Doppel?",
          "html": "<p>Paul Nicholson hat eine Kennzahl vorgeschlagen, die er „Average To Arrive at a double“ nennt. Er zählt die Punkte bis zum ersten Doppel-Finish und rechnet daraus einen Schnitt. Sein Argument: Der normale Average bestraft Spieler doppelt, die viele Pfeile aufs Doppel brauchen, und lässt Legs mit gleichem Scoring unterschiedlich aussehen.</p>\n<p>Ein Rechenbeispiel aus seiner Kolumne: Wer in drei Legs 461 Punkte in 12 Darts, 469 Punkte in 13 Darts und 465 Punkte in 18 Darts erzielt, bevor er am Doppel steht, kommt auf 1.395 Punkte in 43 Darts. Mal drei gerechnet ergibt das einen Wert von etwa 97,3.</p>\n<p>Für dich reicht eine vereinfachte Fassung: Zähle in jedem Leg die Darts bis zu deinem ersten Pfeil auf ein Finish-Doppel. Das ist der Moment, in dem das Scoring und Stellen vorbei ist und das Auschecken beginnt. Die Darts danach bis zum Check sind deine Finish-Darts.</p>\n<p>Am Ende des Tages hast du so für jedes Leg zwei Zahlen. Liegen deine Darts bis zum Doppel stabil, aber die Finish-Darts schwanken stark, weißt du, wo du nach dem Stufentest ansetzen solltest. Die Modellrechnung im Recherche-Dossier deutet an, dass auf deinem Niveau das Finish häufig mehr Pfeile kostet als das Scoring.</p>"
        },
        {
          "titel": "Warum das erste Doppel des Legs schwerer ist",
          "html": "<p>Im Training wirfst du Doppel meist in Serie: 30 Pfeile auf die D16, eine Doppel-Runde, eine Finish-Leiter. Nach ein paar Pfeilen bist du „drin“. Im Leg ist das anders. Das erste Doppel kommt nach vielen Aufnahmen auf die T20, und es kommt mit dem ersten Versuch, nicht mit dem zehnten.</p>\n<p>Verbreitetes Trainerwissen beschreibt mehrere Gründe, warum dieser Wechsel schwerfällt. Der Blick ist auf ein großes Ziel eingestellt und muss sich auf ein schmales umstellen. Der Rhythmus des Scorings ist schnell und gleichmäßig, das Finish verlangt eine kurze Rechenpause. Und mit dem ersten Doppel beginnt die Phase, in der das Leg entschieden wird.</p>\n<p>Ein bekanntes Trainingsspiel des Profis Raymond Smith nutzt genau diesen Wechsel: Man darf nur dann aufs Doppel werfen, wenn man mit den ersten beiden Pfeilen der Aufnahme genug Punkte gescort hat. Der heutige Drill „Doppel aus der Kälte“ greift die Idee in einfacher Form auf: erst mehrere Aufnahmen Scoring, dann ein einziger Versuch auf ein Finish.</p>\n<p>Was hilft im Leg? Nimm dir vor dem ersten Doppel einen bewussten Moment: einmal ausatmen, den Zielpunkt in der Mitte des Rings wählen, dann mit deiner normalen Routine werfen. Das erste Doppel bekommt dieselbe Routine wie jeder andere Pfeil. Nicht mehr und nicht weniger.</p>"
        },
        {
          "titel": "Gegen wen spielst du eigentlich?",
          "html": "<p>Der unsichtbare Gegner ist ein nützliches Werkzeug, weil er Druck erzeugt, ohne dass jemand im Raum sein muss. Er hat aber eine Falle: Wer während des Legs ständig rechnet, wie viele Darts er noch hat, spielt gegen eine Zahl statt gegen das Board.</p>\n<p>Paul Nicholson hat in einer Kolumne beschrieben, dass Spieler in der Nähe eines Meilensteins oft verkrampfen, zum Beispiel wenn sie zum ersten Mal einen bestimmten Average erreichen wollen. Sein Rat lautet sinngemäß, auf gewonnene Legs und gute Abläufe zu schauen, dann komme der Rest von allein. Das passt auch auf das Limit: Es ist der Rahmen, nicht der Inhalt deines Spiels.</p>\n<p>Praktisch heißt das: Schau vor dem Leg auf das Limit, danach auf das Ergebnis, aber nicht während des Legs. Dazwischen gibt es nur den nächsten Pfeil, deinen Rest und deinen Plan.</p>\n<p>Ein Spieltag hat zudem einen Wert, den keine Zahl ganz abbildet. Du merkst, welche Situationen dich aus dem Rhythmus bringen: ein Bust, ein knapp verfehltes Doppel, ein unerwarteter Rest. Schreib nach dem Tag zwei solche Momente auf. Genau dort liegen die Aufgaben für Stufe 4, in der Matchpraxis im Mittelpunkt steht.</p>"
        },
        {
          "titel": "Darts pro Leg: die anschaulichste Kennzahl",
          "html": "<p>Der 3-Dart-Average ist die bekannteste Zahl im Darts, aber nicht die anschaulichste. Das Recherche-Dossier des Kurses empfiehlt für Einsteiger eine andere: die <b>Darts pro Leg</b>. Sie verbindet Scoring und Finish in einer Zahl, und jeder versteht sofort, was gemeint ist. „Ich brauche 38 Pfeile für 501, diese Woche will ich 36 schaffen“ ist greifbarer als ein Average mit Nachkommastelle.</p>\n<p>Beide Zahlen lassen sich ineinander umrechnen. Für ein gewonnenes Leg 501 gilt: Average gleich 1503 geteilt durch die Darts. Ein paar Beispiele aus dem Dossier: 15 Darts entsprechen etwa 100, 18 Darts etwa 83,5, 21 Darts etwa 71,6, 24 Darts etwa 62,6, 30 Darts etwa 50 und 45 Darts etwa 33,4.</p>\n<p>Ein Forenbeitrag, den das Dossier als Erfahrungswert aufführt, beschreibt die Lage in einer Kneipenliga so: Ein Average um 60, also etwa 24 Darts pro Leg, gilt dort als konkurrenzfähig, und viele Spieler verlieren ihre Legs eher am Doppel als beim Scoring. Das ist keine Statistik, passt aber zu den Modellrechnungen.</p>\n<p>Für dich ist die Zahl ein ehrlicher Spiegel. Wenn deine Legs heute zwischen 33 und 42 Darts liegen, entspricht das einem Average von etwa 36 bis 45. Das ist für diese Stufe ein realistischer Bereich. In Stufe 4 wird es darum gehen, diese Zahl Leg für Leg zu senken.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Die ersten drei Aufnahmen jedes Legs sind schwächer als dein Trainingsschnitt",
          "ursache": "Zu kurzes Aufwärmen oder Hektik am Leg-Anfang.",
          "korrektur": "Einwurf-Sequenz vor jedem Leg-Block und bei der ersten Aufnahme bewusst die volle Routine durchziehen."
        },
        {
          "bild": "Am ersten Doppel des Legs wirst du ungeduldig",
          "ursache": "Der Wechsel vom Scoring-Rhythmus zum Finish wird nicht bewusst vollzogen.",
          "korrektur": "Vor dem ersten Doppel einmal ausatmen, Zielpunkt wählen und mit normalem Tempo werfen."
        },
        {
          "bild": "Du rechnest während des Legs ständig gegen das Limit",
          "ursache": "Die Aufmerksamkeit liegt beim Ergebnis statt beim nächsten Pfeil.",
          "korrektur": "Das Limit nur vor und nach dem Leg anschauen. Im Leg zählen nur Rest und Plan."
        },
        {
          "bild": "Nach einem Bust spielst du hektisch weiter",
          "ursache": "Ärger über die verlorene Aufnahme.",
          "korrektur": "Nach einem Bust kurz vom Board wegdrehen, ausatmen, den Rest neu ansagen und erst dann weiterwerfen."
        }
      ],
      "merke": [
        "First 9 misst dein Scoring im Leg, die Darts bis zum ersten Doppel deinen Weg dorthin.",
        "Das erste Doppel des Legs bekommt dieselbe Routine wie jeder andere Pfeil.",
        "Spiel gegen das Limit, aber denk nur an den nächsten Pfeil."
      ]
    },
    "aufwaermen": {
      "text": "Die Einwurf-Sequenz für Spieltage: 3 Pfeile aufs Bull, 6 Aufnahmen auf die T20, dann je 3 Pfeile auf D20, D16, D10 und D8.",
      "minuten": 6
    },
    "drills": [
      {
        "id": "t58-d1",
        "titel": "First 9: fünf Leg-Starts",
        "minuten": 10,
        "prio": 1,
        "wie": "<p>Starte fünfmal ein Leg 501 und wirf jeweils nur die ersten drei Aufnahmen (neun Darts) mit voller Matchroutine: Rest nach jeder Aufnahme laut ansagen, Blocker-Regel wie gelernt. Danach brichst du ab und beginnst das nächste Leg.</p>\n<p>Rechne am Ende deinen First-9-Schnitt aus: alle Punkte zusammen geteilt durch 15 Aufnahmen. Vergleiche ihn mit deinem Scoring-Schnitt aus dem Wochen-Benchmark.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 180,
          "label": "First-9-Schnitt pro Aufnahme (gerundet)"
        },
        "ziel": {
          "leicht": 44,
          "normal": 48,
          "schwer": 53
        },
        "tipp": "Ist die erste Aufnahme jedes Starts die schwächste, verlängere dein Einwerfen um zwei Aufnahmen.",
        "varianten": {
          "leichter": "Drei Leg-Starts statt fünf.",
          "schwerer": "Zwischen den Starts je ein Pfeil aufs Bull als Ausbull-Pfeil."
        }
      },
      {
        "id": "t58-d2",
        "titel": "Drei Legs gegen den Unsichtbaren (39 Darts)",
        "minuten": 25,
        "prio": 2,
        "wie": "<p>Spiele 3 Legs 501 Double-Out gegen einen Gegner, der jedes Leg mit dem 39. Dart checkt. Checkst du in 39 Darts oder weniger, gewinnst du das Leg. Ein Bust kostet die ganze Aufnahme.</p>\n<p>Gewinnst du die Mehrheit, senkst du das Limit beim nächsten Mal um einen Dart, so sieht es die Regel des Spiels vor. Ein Ratgeber gibt als Orientierung an, dass etwa 24 Darts pro Leg einem Average um 60 entsprechen. Mach nach jedem Leg eine Minute Pause.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 3,
          "label": "Gewonnene Legs gegen den Unsichtbaren (von 3)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Ab etwa 230 Rest rechnest du vor dem dritten Pfeil kurz nach, ob T20 oder S20 auf einer Bogey-Zahl landen würden.",
        "varianten": {
          "leichter": "Der Gegner checkt mit dem 42. Dart.",
          "schwerer": "Der Gegner checkt mit dem 36. Dart."
        }
      },
      {
        "id": "t58-d3",
        "titel": "Matchdarts 41 bis 100",
        "minuten": 10,
        "prio": 2,
        "wie": "<p>Ziehe 15 zufällige Reste zwischen 41 und 100. Für jeden hast du genau eine Aufnahme, denn dein Gegner steht auf 32 und checkt, wenn du verpasst.</p>\n<p>Spiele jeden Rest nach deinem festen Weg und rechne nach jedem Pfeil neu. Bei der 99 brauchst du alle drei Pfeile (T19, S10, D16). Zähle die Checks.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Gecheckte Matchdarts mit einer Aufnahme (von 15)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Geht der erste Pfeil daneben, ist der Check oft noch möglich. Wer nach einem Single sofort aufgibt, verschenkt die zweite Chance in derselben Aufnahme.",
        "varianten": {
          "leichter": "Nur Reste zwischen 41 und 70.",
          "schwerer": "Nur Reste zwischen 71 und 100."
        }
      },
      {
        "id": "t58-d4",
        "titel": "Darts bis zum ersten Doppel: zwei Legs",
        "minuten": 14,
        "prio": 2,
        "wie": "<p>Spiele 2 Legs 501 und zähle in jedem Leg die Darts bis zu deinem ersten Pfeil auf ein Finish-Doppel, das Bullseye als Finish eingeschlossen. Das ist die vereinfachte Fassung der Kennzahl, die der Ex-Profi Paul Nicholson vorgeschlagen hat.</p>\n<p>Spiele die Legs danach zu Ende und notiere auch die Darts vom ersten Doppelpfeil bis zum Check. Trag die kleinere der beiden Zahlen bis zum ersten Doppel ein.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts bis zum ersten Finish-Doppel (besseres von 2 Legs)"
        },
        "ziel": {
          "leicht": 29,
          "normal": 26,
          "schwer": 23
        },
        "tipp": "Kommst du schnell ans Doppel, brauchst danach aber viele Pfeile, liegt deine Baustelle im Finish, nicht im Scoring.",
        "varianten": {
          "leichter": "Nur ein Leg.",
          "schwerer": "Drei Legs, eingetragen wird der Schnitt."
        }
      },
      {
        "id": "t58-d5",
        "titel": "Ausbullen und Anwurf",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Zehn Durchgänge: Ein Pfeil aufs Bull, wie beim Ausbullen vor einem Match, danach eine Aufnahme auf die T20. Gezählt wird, wie oft der Bull-Pfeil im Single-Bull oder Bullseye steckt.</p>\n<p>Der Drill übt den ruhigen ersten Pfeil eines Matches und den Wechsel vom Bull zurück auf die 20. Notiere zusätzlich die Punkte der Aufnahmen danach.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 10,
          "label": "Ausbull-Pfeile im Bull, 25 oder 50 (von 10)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 4
        },
        "tipp": "Der Ausbull-Pfeil ist kein besonderer Wurf. Gleiches Tempo wie auf die T20, nur der Zielpunkt liegt tiefer.",
        "varianten": {
          "leichter": "Zwei Pfeile pro Durchgang aufs Bull, der bessere zählt.",
          "schwerer": "Nur das Bullseye zählt."
        }
      },
      {
        "id": "t58-d6",
        "titel": "Doppel aus der Kälte",
        "minuten": 15,
        "prio": 3,
        "wie": "<p>Sechs Runden: Wirf zuerst 4 Aufnahmen auf die T20, ohne zu zählen, dann eine Aufnahme auf einen Finish-Rest, abwechselnd 40 und 32. Rechne innen getroffene Singles weiter: 40 mit S20 lässt 20, also D10, und 32 mit S16 lässt 16, also D8.</p>\n<p>Zähle die Checks. So übst du das Doppel genau in der Situation, in der es im Leg kommt: nach mehreren Aufnahmen Scoring und mit nur einem Versuch.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 6,
          "label": "Gecheckte Finish-Aufnahmen nach dem Scoring (von 6)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Nimm dir vor der Finish-Aufnahme einen Atemzug Zeit und wähle den Zielpunkt bewusst neu. Der Blick hängt nach dem Scoring gern noch an der T20.",
        "varianten": {
          "leichter": "Zwei Aufnahmen für jeden Finish-Rest.",
          "schwerer": "Der Finish-Rest wird ausgewürfelt (gerade Zahlen von 20 bis 40)."
        }
      }
    ],
    "challenge": {
      "id": "t58-c",
      "titel": "Das Match-Leg: 501",
      "minuten": 15,
      "wie": "<p>Spiele ein Leg 501 Double-Out mit allem, was zum Match gehört: Einwurf, ein Ausbull-Pfeil, Routine bei jedem Pfeil, Rest laut ansagen, Bogeys meiden, Bust-Regel. Trag die benötigten Darts ein.</p>\n<p>Es gibt keinen zweiten Versuch. Genau wie im Match zählt das Leg, das du gespielt hast.</p>",
      "eingabe": {
        "typ": "darts",
        "label": "Darts für das Leg 501"
      },
      "medaillen": {
        "bronze": 42,
        "silber": 38,
        "gold": 33
      }
    },
    "reflexion": "Wie groß war heute der Abstand zwischen deinem First-9-Schnitt und dem Average deiner ganzen Legs? Was sagt dir das über dein Scoring und dein Finish?",
    "hausaufgabe": "Rechne für deine heutigen Legs den Average aus: Punkte geteilt durch Darts, mal drei. Notiere ihn neben deinem First-9-Schnitt und schreib zwei Situationen auf, die dich heute aus dem Rhythmus gebracht haben."
  },
  {
    "tag": 59,
    "stufe": 3,
    "titel": "Generalprobe: Bilanz ziehen vor dem Stufentest",
    "fokus": "mental",
    "minuten": 40,
    "test": false,
    "lektion": {
      "html": "<p>Morgen ist Stufentest. Heute ist der Tag dazwischen, und er hat zwei Aufgaben: Du probst den Ablauf des Tests in kleiner Dosis, und du ziehst Bilanz über die ganze Stufe. Was du heute nicht tust: neue Technik ausprobieren oder bis zur Erschöpfung trainieren.</p>\n<p>Warum nicht noch einmal Vollgas? Weil du morgen frisch sein willst. Am Catch-40-Tag hast du gelesen, wie sich Ermüdung auf das Loslassen auswirken kann. Wer heute zwei Stunden wirft, nimmt einen Teil dieser Müdigkeit mit in den Test. Die allgemeine Lernforschung spricht ohnehin dafür, dass Üben mit Pausen besser wirkt als Üben am Stück. Das Recherche-Dossier des Kurses plant deshalb vor jedem Stufentest einen leichteren Tag ein.</p>\n<p>Die <b>Generalprobe</b> besteht aus zwei halben Meilensteinen: fünf Aufnahmen auf die T20 und fünf zufällige Reste zwischen 41 und 80 mit je zwei Aufnahmen. Der Zweck ist nicht, das Testergebnis vorherzusagen. Fünf Reste sind dafür viel zu wenig. Der Zweck ist, den Ablauf zu kennen: wie sich die Pause zwischen den Teilen anfühlt, wie du die Reste ziehst und wie du nach einem Fehlwurf ruhig bleibst.</p>\n<p>Die <b>Bilanz</b> ist der zweite Teil. In dieser Stufe hast du viele Zahlen gesammelt: deinen Referenzwert, den Wochen-Benchmark, deine Doppelquote, Catch 40, 121, die Spieltage. Leg sie heute nebeneinander. Such drei Stärken, die du aufgebaut hast, und eine Baustelle, die du bewusst in die nächste Stufe mitnimmst. Ehrlich, aber nicht streng.</p>\n<p>Viele Spieler machen am Tag vor einer Prüfung einen typischen Fehler: Sie entdecken noch schnell eine Schwäche und versuchen, sie zu reparieren. Ein neuer Griff, ein anderer Stand, ein neuer Zielpunkt. Das führt fast immer zu einer Umbau-Delle, genau zur falschen Zeit. Neue Ideen schreibst du heute auf, umgesetzt werden sie nach dem Test.</p>\n<p>Und zum Schluss das Wichtigste: Du gehst morgen nicht in den Test, um etwas zu beweisen, sondern um zu messen, wo du stehst. Was auch immer herauskommt, die Arbeit der letzten Wochen ist getan. Morgen holst du sie nur noch aufs Board.</p>",
      "vertiefung": [
        {
          "titel": "Warum der Tag vor dem Test leicht sein sollte",
          "html": "<p>Ermüdung zeigt sich im Darts zuerst in der Feinmotorik. Am Catch-40-Tag hast du von einer kleinen Studie gelesen, in der ausgerechnet ein Daumenmuskel, der am Loslassen beteiligt ist, Ermüdungszeichen zeigte. Wer am Vortag eines Tests sehr lange wirft, riskiert genau dort einen kleinen Verlust.</p>\n<p>Die allgemeine Lernforschung liefert ein zweites Argument. Eine Meta-Analyse von Lee und Genovese aus dem Jahr 1988 fand, dass gemassedes Üben mit kaum Pausen sowohl die Leistung im Training als auch das spätere Behalten verschlechtert. Für den Tag vor dem Test heißt das: Eine zusätzliche Marathon-Einheit bringt kaum etwas, kann aber schaden.</p>\n<p>Das Recherche-Dossier des Kurses schlägt für jede Stufe eine einfache Struktur vor: Lernphase, Aufbau, Anwenden, ein leichter Tag und dann der Test. Diese Stufe folgt dem Muster in längerer Form, und heute ist der leichte Tag vor dem Test.</p>\n<p>Leicht heißt nicht nichts. Ein kurzer Durchgang hält die Bewegung frisch und gibt dir das Gefühl, vorbereitet zu sein. Wer am Vortag gar nicht wirft, fühlt sich am Testtag oft eingerostet. Die richtige Dosis liegt dazwischen: 30 bis 45 Minuten, konzentriert und ohne Druck.</p>"
        },
        {
          "titel": "Deine Stufen-Bilanz in fünf Zahlen",
          "html": "<p>Eine gute Bilanz passt auf einen Zettel. Diese fünf Zahlen fassen deine Stufe zusammen:</p>\n<p><b>1. Scoring:</b> dein 10-Aufnahmen-Test vom ersten Tag der Stufe und vom Wochen-Benchmark. <b>2. Segment-Treue:</b> dein Segment-Anteil aus dem Scoring-Profil. <b>3. Doppel:</b> deine Doppelquote auf D20 und D16 vom Doppel-Tag. <b>4. Finish:</b> deine Punkte in Catch 40 oder in einem Catch-40-Block und die höchste Zahl bei 121. <b>5. Leg:</b> deine Darts im besten 301- und im besten 501-Leg der Spieltage.</p>\n<p>Schau bei jeder Zahl auf die Richtung, nicht auf die absolute Höhe. Viele Werte hast du nur einmal gemessen, und ein einzelner Wert schwankt. Wo du zwei Messungen hast, vergleiche sie. Wo du nur eine hast, ist sie dein Startwert für Stufe 4.</p>\n<p>Dann such drei Stärken. Das können Zahlen sein, aber auch Fähigkeiten: „Ich weiß jeden Weg bis 60 sofort“, „Ich stehe nicht mehr auf Bogey-Zahlen“, „Mein Bull ist enger geworden“. Und eine Baustelle, die du konkret benennen kannst: „Erstes Doppel im Leg“ ist besser als „Doppel allgemein“.</p>\n<p>Diese Bilanz hilft dir morgen doppelt. Sie erinnert dich daran, was du aufgebaut hast, und sie nimmt dem Test die Rolle des einzigen Urteils. Der Test ist eine Messung von vielen.</p>"
        },
        {
          "titel": "Prozessziele für morgen",
          "html": "<p>Der Ex-Profi Paul Nicholson hat beschrieben, dass Spieler in der Nähe eines Meilensteins oft verkrampfen, zum Beispiel wenn sie zum ersten Mal einen bestimmten Average erreichen wollen. Morgen steht ein Meilenstein an, und genau deshalb lohnt es sich, den Blick auf den Ablauf zu richten statt auf die Zahl.</p>\n<p>Die Zielsetzungsforschung unterscheidet Ergebnisziele und Prozessziele. Ein Ergebnisziel ist „480 Punkte“. Ein Prozessziel ist „jeder Pfeil mit voller Routine“. Beides hat seinen Platz, aber im Moment des Wurfs hilft nur das Prozessziel, denn nur den Ablauf kannst du direkt steuern.</p>\n<p>Leg dir für morgen drei Prozessziele fest und schreib sie auf. Ein Beispiel: Erstens, vor jeder Aufnahme einmal ausatmen. Zweitens, nach jedem Pfeil im Finish-Teil den Rest laut ansagen. Drittens, nach einem Fehlwurf kurz registrieren, ausatmen und mit der Routine neu beginnen.</p>\n<p>Nach dem Test bewertest du dich zuerst an diesen drei Zielen und erst danach an den Zahlen. Wenn du alle drei eingehalten hast, war es ein guter Test, egal was auf dem Zettel steht. Die Zahlen folgen dem Ablauf, nicht umgekehrt.</p>"
        },
        {
          "titel": "Den Test im Kopf durchspielen",
          "html": "<p>Mentales Vorstellen, oft Visualisierung genannt, ist im Sport gut erforscht. Eine große Meta-Analyse von Liu und Kollegen aus dem Jahr 2025 mit 86 Studien fand einen mittleren positiven Effekt auf die Leistung. Am besten wirkte es in Kombination mit anderen Techniken wie Selbstgespräch, und in der Auswertung schnitten Einheiten von etwa zehn Minuten am günstigsten ab.</p>\n<p>Ehrlich muss man dazusagen: Die Autoren bewerten die Qualität der Belege als niedrig, und Darts war nicht unter den untersuchten Sportarten. Es ist also kein Wundermittel. Aber es kostet nichts, und es passt gut zu einem Tag, an dem du dich schonen willst.</p>\n<p>So kann es aussehen: Setz dich ruhig hin und schließ die Augen. Stell dir dein Aufwärmen vor, dann den Einstufungstest der App, die zehn Aufnahmen und die zehn Reste. Sieh deinen Stand, spür den Griff, hör den Pfeil im Board. Stell dir auch einen Fehlwurf vor und wie du darauf reagierst: kurz registrieren, ausatmen, Routine.</p>\n<p>Kombiniere das Bild mit deinem Stichwort, etwa „ruhig raus“ oder „Punkt“. Drei bis zehn Minuten reichen. Viele Spieler berichten, dass sich der echte Test danach vertrauter anfühlt.</p>"
        },
        {
          "titel": "Checkliste für den Testmorgen",
          "html": "<p>Ein Test hängt nicht nur von deinem Wurf ab, sondern auch von Kleinigkeiten, die man am Vorabend erledigen kann. Eine kurze Checkliste nimmt dir am Testtag Entscheidungen ab.</p>\n<p><b>Material:</b> Roll deine Pfeile über eine glatte Tischplatte, so wie in der Hausaufgabe am Gruppierungs-Tag. Prüfe Schäfte, Flights und Spitzen und tausche nur aus, was wirklich beschädigt ist. Kein neues Material am Testtag. <b>Board:</b> Dreh es heute, falls es fällig ist, damit morgen keine ausgeleierten Felder Abpraller produzieren. <b>Licht:</b> Prüfe, ob die Pfeile in der T20 Schatten werfen.</p>\n<p><b>Ablauf:</b> Leg dir Zettel, Stift und die zehn Reste für den Finish-Teil bereit, zum Beispiel als Zettel in einem Becher. Plane genug Zeit ein, damit du nicht in Eile testest. <b>Körper:</b> Das Recherche-Dossier formuliert hier bewusst allgemein: ausgeruht, nüchtern und mit deiner gewohnten Koffeinmenge spielen. Der Kurs gibt keine Gesundheitsversprechen, aber ein Test nach einer kurzen Nacht misst vor allem die kurze Nacht.</p>\n<p><b>Kopf:</b> Schreib deine drei Prozessziele auf den Zettel, auf dem du morgen zählst. So siehst du sie bei jedem Eintrag. Wenn alles bereitliegt, kannst du dich morgen ganz auf das konzentrieren, was du in den letzten Wochen aufgebaut hast.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Du trainierst heute doppelt so lange, um sicherzugehen",
          "ursache": "Nervosität vor dem Test wird mit Extra-Training beruhigt.",
          "korrektur": "Heute höchstens 45 Minuten werfen. Die Energie gehört morgen dem Test."
        },
        {
          "bild": "Die Generalprobe geht schief, und du verlierst das Vertrauen",
          "ursache": "Fünf Reste und fünf Aufnahmen werden als Vorhersage gelesen.",
          "korrektur": "Die Generalprobe prüft den Ablauf, nicht das Ergebnis. Notiere, was du morgen anders machen willst, und hak sie ab."
        },
        {
          "bild": "Du baust kurz vor dem Test noch etwas an Griff oder Stand um",
          "ursache": "Eine Schwäche wird entdeckt und soll schnell repariert werden.",
          "korrektur": "Keine Experimente vor dem Test. Neue Ideen aufschreiben und nach dem Test ausprobieren."
        },
        {
          "bild": "In deiner Bilanz siehst du nur Schwächen",
          "ursache": "Fortschritte werden als selbstverständlich abgehakt.",
          "korrektur": "Erst drei Stärken aufschreiben, dann eine Baustelle."
        }
      ],
      "merke": [
        "Am Tag vor dem Test: proben, nicht pauken.",
        "Bilanz mit drei Stärken und einer Baustelle.",
        "Keine Experimente vor dem Test."
      ]
    },
    "aufwaermen": {
      "text": "Das Testtag-Aufwärmen in Kurzform: Schulter, Arm und Handgelenk lockern, dann je 2 Minuten T20, T19 und T18 im Wechsel und eine Doppel-Rotation über D20, D16, D10 und D8.",
      "minuten": 6
    },
    "drills": [
      {
        "id": "t59-d1",
        "titel": "Generalprobe Finish: fünf Reste 41 bis 80",
        "minuten": 10,
        "prio": 1,
        "wie": "<p>Ziehe 5 zufällige Reste zwischen 41 und 80 (App, Würfel oder Zettel aus einem Becher). Für jeden hast du zwei Aufnahmen (6 Darts), Double-Out und Bust-Regel. Das ist genau die Hälfte des Finish-Meilensteins von morgen.</p>\n<p>Spiele mit Testroutine: Weg ansagen, nach jedem Pfeil neu rechnen, nach einem Fehlwurf kurz durchatmen. Zähle die Checks.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 5,
          "label": "Gecheckte Reste mit 6 Darts (von 5)"
        },
        "ziel": {
          "leicht": 1,
          "normal": 2,
          "schwer": 3
        },
        "tipp": "Achte heute vor allem auf den Ablauf zwischen den Resten: neuen Rest ziehen, Weg ansagen, dann erst an die Linie.",
        "varianten": {
          "leichter": "Nur Reste zwischen 41 und 60.",
          "schwerer": "Nur eine Aufnahme pro Rest."
        }
      },
      {
        "id": "t59-d2",
        "titel": "Generalprobe Scoring: fünf Aufnahmen",
        "minuten": 6,
        "prio": 2,
        "wie": "<p>5 Aufnahmen (15 Darts) auf die T20, alle Punkte zusammen, wie im Scoring-Meilenstein, nur halb so lang. Bei einer Blockade darfst du nach deinem Schema auf die T19 oder T18 umschalten.</p>\n<p>Wirf diesen Teil direkt nach dem ersten Drill, so wie morgen die Teile aufeinanderfolgen, mit einer Minute Pause dazwischen.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 900,
          "label": "Gesamtpunkte nach 5 Aufnahmen"
        },
        "ziel": {
          "leicht": 215,
          "normal": 240,
          "schwer": 270
        },
        "tipp": "Die erste Aufnahme nach einer Pause ist oft die schwächste. Nimm dir vor ihr bewusst die volle Routine Zeit.",
        "varianten": {
          "leichter": "4 Aufnahmen, Ziel um ein Fünftel senken.",
          "schwerer": "Zwei Durchgänge, eingetragen wird der schwächere."
        }
      },
      {
        "id": "t59-d3",
        "titel": "Catch 40, Block 3: 85 bis 96",
        "minuten": 14,
        "prio": 2,
        "wie": "<p>Spiele die Zahlen 85 bis 96 nach den Catch-40-Regeln: je höchstens 6 Darts, 3 Punkte für einen Check mit 2 Darts, 2 Punkte mit 3 Darts, 1 Punkt mit 4 bis 6 Darts. Höchstens 36 Punkte.</p>\n<p>In diesem Block stecken einige der wichtigsten Wege: 90 (T18 D18), 92 (T20 D16) und 96 (T20 D18). Notiere neue Nullen auf deiner Lernzahlen-Liste.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 36,
          "label": "Catch-40-Punkte für 85 bis 96 (max. 36)"
        },
        "ziel": {
          "leicht": 2,
          "normal": 3,
          "schwer": 5
        },
        "tipp": "Bei Resten über 80 planst du über zwei Aufnahmen. Ein Single auf dem ersten Pfeil lässt fast immer noch einen Weg bis 80.",
        "varianten": {
          "leichter": "Nur 85 bis 90 (max. 18), Ziel halbieren.",
          "schwerer": "Direkt danach 97 bis 100 anhängen."
        }
      },
      {
        "id": "t59-d4",
        "titel": "Schwächen-Nachschlag",
        "minuten": 14,
        "prio": 2,
        "wie": "<p>Wähle aus deiner Bilanz das eine Feld, das in dieser Stufe am deutlichsten zurückliegt, zum Beispiel T19, D16, D20 oder das Bull. Wirf darauf 60 Darts in vier Blöcken zu je 5 Aufnahmen, mit einer kurzen Pause dazwischen.</p>\n<p>Kein Umbau, keine Experimente: nur saubere Wiederholungen mit deiner Routine. Notiere die Treffer pro Block.</p>",
        "eingabe": {
          "typ": "erledigt",
          "label": "Schwächen-Nachschlag mit 60 Darts erledigt"
        },
        "tipp": "Wenn ein Block deutlich schlechter läuft, mach die Pause länger, statt etwas an der Technik zu ändern.",
        "varianten": {
          "leichter": "40 Darts in zwei Blöcken.",
          "schwerer": "Nach jedem Block eine Aufnahme auf die T20 als Wechsel, damit du den Zielwechsel mitübst."
        }
      },
      {
        "id": "t59-d5",
        "titel": "Testablauf proben",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiel den Ablauf des Stufentests einmal in Kleinformat durch, ohne zu werten: 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die T20 wie beim Einstufungstest der App, dann 3 Aufnahmen auf die T20, dann zwei Reste zwischen 41 und 80 mit je zwei Aufnahmen.</p>\n<p>Achte auf die Pausen zwischen den Teilen und darauf, dass deine Routine bei jedem Teil gleich bleibt. Merk dir, welcher Übergang sich ungewohnt anfühlt.</p>",
        "eingabe": {
          "typ": "erledigt",
          "label": "Testablauf einmal im Kleinformat geprobt"
        },
        "tipp": "Wähle für den Einstufungs-Teil schon heute das Doppel, das du morgen nehmen willst, am besten dein Stärke-Doppel.",
        "varianten": {
          "leichter": "Nur den Einstufungs-Teil und einen Rest proben.",
          "schwerer": "Den ganzen Ablauf mit Stoppuhr und genau einer Minute Pause zwischen den Teilen."
        }
      },
      {
        "id": "t59-d6",
        "titel": "Bull-Kurzcheck: 15 Darts",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>Wirf 5 Aufnahmen (15 Darts) aufs Bull und zähle jeden Pfeil im Single-Bull oder Bullseye. Notiere, wo deine Gruppe lag.</p>\n<p>Das Bull ist dein ehrlichster Spiegel für die Streuung. Ein ruhiger Kurzcheck am Vortag zeigt dir, ob dein Wurf frisch ist.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 15,
          "label": "Pfeile im Bull, 25 oder 50 (von 15 Darts)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 4,
          "schwer": 6
        },
        "tipp": "Liegt die Gruppe heute neben der Mitte, aber eng, ist alles in Ordnung. Morgen beginnst du mit demselben Zielpunkt wie immer.",
        "varianten": {
          "leichter": "Zähle auch Pfeile, die den grünen Ring berühren.",
          "schwerer": "Nur das Bullseye zählt."
        }
      },
      {
        "id": "t59-d7",
        "titel": "Lockeres 301 zum Abschluss",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele zwei Legs 301 Double-Out ohne Druck, aber mit voller Routine. Trag die Darts deines besseren Legs ein.</p>\n<p>Wenn sich der Arm müde anfühlt, hör nach einem Leg auf. Morgen ist wichtiger als heute.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts im besseren von 2 Legs 301"
        },
        "ziel": {
          "leicht": 28,
          "normal": 24,
          "schwer": 20
        },
        "tipp": "Genieße das Leg. Ein guter Abschluss am Vortag gibt dir ein gutes Gefühl für morgen.",
        "varianten": {
          "leichter": "Nur ein Leg.",
          "schwerer": "Jedes Leg muss bogeyfrei bleiben, sonst zählt es nicht."
        }
      }
    ],
    "challenge": {
      "id": "t59-c",
      "titel": "Wege-Blitz 41 bis 80",
      "minuten": 8,
      "wie": "<p>Ziehe 10 zufällige Reste zwischen 41 und 80. Sag innerhalb von drei Sekunden den Weg laut und wirf dann genau eine Aufnahme. Gezählt werden die Checks.</p>\n<p>Die Challenge prüft, ob deine Wege so sicher sitzen, dass sie auch unter Zeitdruck kommen. Genau diese Sicherheit brauchst du morgen.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Gecheckte Reste mit einer Aufnahme (von 10)"
      },
      "medaillen": {
        "bronze": 1,
        "silber": 2,
        "gold": 3
      }
    },
    "reflexion": "Welche drei Stärken hast du in dieser Stufe aufgebaut, und welche eine Baustelle nimmst du bewusst mit in den Test?",
    "hausaufgabe": "Spiel den Stufentest heute Abend drei bis zehn Minuten im Kopf durch: Aufwärmen, Einstufungstest, zehn Aufnahmen, zehn Reste. Stell dir bei jedem Teil deine Routine vor und einen ruhigen nächsten Pfeil nach einem Fehlwurf."
  },
  {
    "tag": 60,
    "stufe": 3,
    "titel": "Stufentest: Scoring & Finish",
    "fokus": "test",
    "minuten": 50,
    "test": true,
    "lektion": {
      "html": "<p>Neunzehn Trainingstage liegen hinter dir, und heute ist Prüfungstag. Bevor du wirfst, lohnt sich ein kurzer Blick zurück. Am ersten Tag dieser Stufe hast du deinen Referenzwert gesetzt: 10 Aufnahmen auf die T20. Seitdem hast du gelernt, Pfeile im Segment zu halten, eng zu gruppieren, bei Blockaden auf T19 oder T18 umzuschalten und das Bull als Finish-Feld zu nutzen. Und du kennst jetzt Wege für jeden Rest von 2 bis 100, die Bogey-Zahlen und die großen Bull-Finishes.</p>\n<p>Das ist eine Menge. Viele Freizeitspieler spielen jahrelang, ohne je systematisch zu stellen oder Bogeys zu meiden. Du hast das in rund drei Wochen aufgebaut.</p>\n<p>Der heutige Test hat drei Teile:</p>\n<ul>\n<li><b>Der Einstufungstest der App:</b> 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die T20, wie ganz am Anfang. Er zeigt dir, wie sich deine Pfeile im Vergleich zum Kursstart verteilen.</li>\n<li><b>Meilenstein Scoring:</b> 10 Aufnahmen auf die T20 mit mindestens <b>480 Punkten</b>. Bei Blockaden darfst du umschalten.</li>\n<li><b>Meilenstein Finish (Challenge):</b> 10 zufällige Reste zwischen 41 und 80, je zwei Aufnahmen, mindestens <b>4 Checks</b>.</li>\n</ul>\n<p>Worauf kommt es an? Erstens: <b>Aufwärmen.</b> Wirf nicht kalt in den Test. Das Aufwärmen heute ist etwas länger als sonst. Zweitens: <b>Routine.</b> Du hast an jedem Tag dieser Stufe mit derselben Routine geworfen. Heute ist nicht der Tag für Experimente. Drittens: <b>Ehrlichkeit.</b> Zähle genau so, wie du in den letzten Tagen gezählt hast. Ein geschöntes Ergebnis bringt dich in eine Stufe, die dich überfordert.</p>\n<p>Und noch etwas: Der Test misst deinen Stand heute, er bewertet nicht dich als Spieler. Ein schlechter Tag kann jedem passieren. Wenn du den Meilenstein knapp verfehlst, wiederholst du einzelne Tage oder die ganze Stufe. Das ist kein Scheitern, sondern genau das, was ein guter Trainingsplan vorsieht: testen, gezielt üben, erneut testen.</p>\n<p>Vergleiche am Ende deine Zahlen mit denen vom ersten Tag dieser Stufe. Das Wichtigste ist nicht, ob du heute Gold holst, sondern dass du siehst, was sich verändert hat.</p>",
      "vertiefung": [
        {
          "titel": "Rückblick: Was du in Stufe 3 aufgebaut hast",
          "html": "<p>Lass uns die zwanzig Tage einmal zusammenfassen, denn manches gerät im Trainingsalltag schnell in Vergessenheit.</p>\n<ul>\n<li><b>Scoring mit System:</b> Du weißt, dass eine 100 aus einem Triple und zwei Singles entsteht, und dass die Pfeile in der 5 und der 1 dein eigentlicher Gegner sind.</li>\n<li><b>Gruppierung:</b> Du unterscheidest zwischen einem verschobenen Mittelpunkt und einer großen Streuung und weißt, dass man nur eine Sache auf einmal ändert.</li>\n<li><b>Umschalten:</b> Du hast ein trainiertes Ausweichziel und ein festes Schema, wann du wechselst.</li>\n<li><b>Bull:</b> Du kennst das Bull als Doppel und als Diagnose-Ziel.</li>\n<li><b>Stellen:</b> Du denkst bei jedem Pfeil an den Rest, der übrig bleibt.</li>\n<li><b>Bogeys:</b> Du weißt, welche sieben Zahlen du meiden musst und warum.</li>\n<li><b>Wege von 41 bis 100:</b> Du hast für jeden Rest einen festen Weg und weißt, was nach einem Single passiert.</li>\n<li><b>Catch 40 und 121:</b> Du hast zwei Spiele, mit denen du dein Finish über Wochen messen kannst.</li>\n</ul>\n<p>Das Recherche-Dossier des Kurses empfiehlt für diese Stufe ungefähr ein Drittel Scoring, ein Drittel Doppel und ein Viertel Checkout-Training, dazu Technik und Mentales. Daran orientiert sich diese Stufe, mit etwas mehr Gewicht auf dem Finish. Der Test heute prüft beide großen Bereiche: Scoring und Finish.</p>\n<p>Wenn du die Liste liest und bei einem Punkt denkst „das sitzt noch nicht“, ist das eine wertvolle Erkenntnis für die nächsten Wochen.</p>"
        },
        {
          "titel": "Der Meilenstein erklärt",
          "html": "<p>Warum gerade 480 Punkte in 10 Aufnahmen und 4 Checks von 10 Resten? Beide Zahlen sind bewusst so gewählt, dass sie eine solide Grundlage für die nächste Stufe beschreiben, ohne unrealistisch zu sein.</p>\n<p><b>480 Punkte</b> sind im Schnitt 48 pro Aufnahme. Das ist bewusst als solide Untergrenze gewählt, nicht als Spitzenwert. Spieler auf dem Niveau dieser Stufe werfen im reinen Scoring an guten Tagen oft mehr. Der Meilenstein verlangt also kein Glanzergebnis, sondern Konstanz unter Testbedingungen. Für die Matchpraxis in Stufe 4 brauchst du ein Scoring, das dich zuverlässig in den Finish-Bereich bringt, und 48 im Schnitt ist dafür eine gute Basis.</p>\n<p><b>4 von 10 Finishes zwischen 41 und 80 mit je sechs Darts</b> heißt, dass du Reste aus dem Bereich, den du in dieser Stufe gelernt hast, in einem realistischen Rahmen beendest. Sechs Darts entsprechen der Situation im Leg, wenn du zwei Aufnahmen Zeit hast. Mit nur drei Darts wäre die Anforderung auf deinem Niveau zu stark vom Zufall abhängig.</p>\n<p>Wichtig: Beide Teile messen etwas anderes. Es kann sein, dass du einen schaffst und den anderen nicht. Dann weißt du genau, wo du in den nächsten Tagen ansetzen musst. Auch das ist ein Ergebnis.</p>"
        },
        {
          "titel": "Statistik: Warum ein einzelner Test schwankt",
          "html": "<p>Ein Test mit wenigen Pfeilen ist immer auch ein Stück Glück. Das Recherche-Dossier des Kurses hat das für den Einstufungstest der App durchgerechnet, also für 5 Darts auf ein Doppel. Wer eine echte Trefferquote von 15 Prozent hat, trifft bei 5 Darts in etwa 44 Prozent der Fälle gar nicht, in 39 Prozent einmal und in 14 Prozent zweimal. Ein einzelner Treffer sagt also wenig über dein wahres Niveau.</p>\n<p>Deshalb betrachtet die App beim Test nicht nur Treffer, sondern auch, wie nah deine Pfeile am Ziel waren. Und deshalb ist der Meilenstein heute auf 10 Aufnahmen und 10 Reste mit je sechs Darts ausgelegt. Mehr Pfeile bedeuten weniger Zufall.</p>\n<p>Für dich heißt das zweierlei. Erstens: Lies dein Ergebnis nicht wie ein Urteil. Ein Punkt mehr oder weniger beim Finish-Meilenstein kann reiner Zufall sein. Zweitens: Wenn du knapp danebenliegst, ist es sinnvoll, den Test an einem anderen Tag noch einmal zu machen, statt sofort die ganze Stufe zu wiederholen. Schaffst du ihn dann deutlich, bist du bereit. Verfehlst du ihn wieder, ist das ein klares Signal.</p>\n<p>Diese Ehrlichkeit gilt auch in die andere Richtung: Ein glücklicher Tag mit Gold-Ergebnis heißt nicht automatisch, dass Stufe 4 leicht wird. Die Daten aus allen zwanzig Tagen zusammen sind aussagekräftiger als ein einzelner Testtag.</p>"
        },
        {
          "titel": "Deine Testtag-Routine",
          "html": "<p>Ein Test fühlt sich anders an als ein normaler Trainingstag, selbst wenn niemand zuschaut. Das ist normal. Mit ein paar Regeln holst du trotzdem dein echtes Niveau aufs Board.</p>\n<p><b>Länger aufwärmen.</b> Zehn Minuten sind heute angemessen: Schulter, Arm und Handgelenk lockern, dann lockere Würfe, dann gezielte Würfe auf alle Felder, die im Test vorkommen.</p>\n<p><b>Dieselbe Routine wie immer.</b> Eine Meta-Analyse über viele Sportarten kam zu dem Ergebnis, dass Routinen vor der Ausführung die Leistung verbessern, auch unter Druck. Deine Routine aus den ersten Stufen ist genau dafür da: Fuß in die Marke, ausatmen, Ziel wählen, Blick einrasten, werfen und halten.</p>\n<p><b>Nervosität ist Aktivierung.</b> Herzklopfen oder feuchte Hände bedeuten nicht, dass du schlechter wirfst. Eine große Auswertung von Profi-Checkouts fand im Mittel keinen Leistungseinbruch unter Druck. Dein Körper bereitet sich auf eine Aufgabe vor, mehr nicht.</p>\n<p><b>Pausen zwischen den Teilen.</b> Mach nach dem Einstufungstest und nach dem Scoring-Meilenstein jeweils eine Minute Pause. Arme ausschütteln, kurz durchatmen, dann zum nächsten Teil.</p>\n<p><b>Danach notieren.</b> Schreib direkt nach dem Test drei Zeilen auf: Was lief gut? Was war das Hauptmuster bei Fehlwürfen? Was übe ich als Nächstes?</p>"
        },
        {
          "titel": "Ausblick: Was in Stufe 4 auf dich wartet",
          "html": "<p>Wenn du den Meilenstein schaffst, geht es in Stufe 4 um <b>Matchpraxis</b>. Bisher hast du vor allem einzelne Fähigkeiten trainiert. Ab jetzt werden sie in echten Spielsituationen zusammengeführt: ganze Legs 501, Spiele gegen einen gedachten Gegner mit festem Pfeil-Limit, Finishes über 100 und Doppel unter Druck.</p>\n<p>Dafür brauchst du genau das, was du in dieser Stufe gelernt hast. Ein Leg wird nur dann schnell, wenn das Scoring dich zuverlässig unter 100 bringt und das Finish dort nicht viele Aufnahmen kostet. Die Wege, die du jetzt auswendig weißt, werden in Stufe 4 um die Reste von 101 bis 170 ergänzt. Und das Spiel 121 lernst du in einer schwereren Fassung mit 9 Darts und Banker kennen.</p>\n<p>Wenn du den Meilenstein nicht schaffst, ist das kein Rückschritt. Wiederhole die Tage, die zu deiner Schwachstelle passen: bei Scoring-Problemen die ersten drei Tage der Stufe, bei Finish-Problemen die Tage zu 41 bis 80 und Catch 40. Die App schlägt dir passende Wiederholungen vor.</p>\n<p>Egal wie dein Test heute ausgeht: Behalte zwei Gewohnheiten aus dieser Stufe für immer. Zähle deine Ergebnisse, und frag dich vor jedem Finish-Pfeil, was übrig bleibt.</p>"
        }
      ],
      "fehler": [
        {
          "bild": "Die ersten Aufnahmen im Test sind deutlich schwächer als sonst",
          "ursache": "Zu kurzes Aufwärmen oder Nervosität.",
          "korrektur": "Die vollen zehn Minuten aufwärmen und vor der ersten Aufnahme bewusst die Routine einmal ohne Pfeil durchspielen."
        },
        {
          "bild": "Du probierst im Test etwas Neues aus",
          "ursache": "Der Wunsch, heute besonders gut zu sein.",
          "korrektur": "Am Testtag gibt es keine Experimente. Neue Ideen notierst du für die nächste Trainingswoche."
        },
        {
          "bild": "Nach einem schlechten Teil gibst du den nächsten innerlich auf",
          "ursache": "Der erste Teil wird als Urteil über den ganzen Test empfunden.",
          "korrektur": "Jeder Teil misst etwas anderes. Pause, 3-R-Reset und mit frischem Kopf in den nächsten Teil."
        },
        {
          "bild": "Im Finish-Teil wirst du hektisch, weil du die Checks zählst",
          "ursache": "Der Blick ist auf dem Ergebnis statt auf dem nächsten Pfeil.",
          "korrektur": "Zähle erst nach jedem Rest. Während des Rests gibt es nur den aktuellen Pfeil und den aktuellen Weg."
        }
      ],
      "merke": [
        "Aufwärmen, Routine, Ehrlichkeit.",
        "Der Test misst deinen Stand heute, er bewertet nicht dich.",
        "Vergleiche mit dem ersten Tag der Stufe: Was hat sich verändert?"
      ]
    },
    "aufwaermen": {
      "text": "10 Minuten: Schulter, Arm und Handgelenk lockern. Dann 3 Minuten T20, 3 Minuten T19 und T18 im Wechsel, 3 Minuten Doppel-Rotation über D20, D16, D10 und D8, zum Schluss 3 Pfeile aufs Bull.",
      "minuten": 10
    },
    "drills": [
      {
        "id": "t60-d1",
        "titel": "Meilenstein Scoring",
        "minuten": 8,
        "prio": 1,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf die T20. Bei einer Blockade darfst du nach deinem gelernten Schema auf die T19 oder T18 umschalten. Zähle alle Punkte zusammen.</p>\n<p>Meilenstein der Stufe: mindestens <b>480 Punkte</b>. Vergleiche das Ergebnis mit deinem Referenzwert vom ersten Tag der Stufe.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 1800,
          "label": "Punkte nach 10 Aufnahmen"
        },
        "ziel": {
          "leicht": 430,
          "normal": 480,
          "schwer": 540
        },
        "tipp": "Eine schwache erste Aufnahme ist kein Drama. Im Schnitt zählen alle zehn, und die Routine trägt dich durch.",
        "varianten": {
          "leichter": "Eine Probeaufnahme vorab, die nicht zählt.",
          "schwerer": "Kein Umschalten erlaubt, alle Pfeile auf die T20."
        }
      },
      {
        "id": "t60-d2",
        "titel": "100 Darts auf die 20 mit Wertung",
        "minuten": 18,
        "prio": 2,
        "wie": "<p>Derselbe Drill wie am ersten Tag der Stufe: 100 Darts auf die T20, Single 20 = 1, Doppel 20 = 2, Triple 20 = 3, alles andere 0. Führe wieder eine Strichliste mit drei Spalten.</p>\n<p>Vergleiche Summe und Verteilung mit deinem Wert vom ersten Tag. Mehr Triples oder weniger Ausreißer in die 5 und die 1? Beides ist Fortschritt.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 300,
          "label": "Punkte nach 100 Darts (S = 1, D = 2, T = 3)"
        },
        "ziel": {
          "leicht": 85,
          "normal": 100,
          "schwer": 115
        },
        "tipp": "Wenn die Summe kaum gestiegen ist, aber weniger Pfeile außerhalb des Segments landen, ist das trotzdem eine echte Verbesserung.",
        "varianten": {
          "leichter": "60 Darts, Ziel auf drei Fünftel senken.",
          "schwerer": "Nach 50 Darts auf die 19 wechseln und beide Hälften getrennt werten."
        }
      },
      {
        "id": "t60-d3",
        "titel": "Catch 40, Block 1",
        "minuten": 12,
        "prio": 2,
        "wie": "<p>Spiele die Zahlen 61 bis 72 nach den Catch-40-Regeln: je höchstens 6 Darts, 3 Punkte für einen Check mit 2 Darts, 2 Punkte mit 3 Darts, 1 Punkt mit 4 bis 6 Darts.</p>\n<p>Vergleiche mit deinem Ergebnis aus dem Catch-40-Tag.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 36,
          "label": "Catch-40-Punkte für 61 bis 72 (max. 36)"
        },
        "ziel": {
          "leicht": 3,
          "normal": 5,
          "schwer": 8
        },
        "tipp": "Spiele die Wege, die du gelernt hast, auch wenn es spontan eine Alternative gäbe. Heute zählt Verlässlichkeit.",
        "varianten": {
          "leichter": "9 Darts pro Zahl.",
          "schwerer": "Nur 3 Darts pro Zahl."
        }
      },
      {
        "id": "t60-d4",
        "titel": "JDC Challenge",
        "minuten": 12,
        "prio": 3,
        "wie": "<p>Spiele die JDC Challenge wie am 121-Tag: Shanghai 10 bis 15, dann je ein Dart auf D1 bis D20 und das Bull, dann Shanghai 15 bis 20. Zähle die Punkte nach denselben Regeln.</p>\n<p>Notiere deinen Farbgrad: Weiß bis 149, Lila ab 150, Gelb ab 300, Grün ab 450, Blau ab 600.</p>",
        "eingabe": {
          "typ": "punkte",
          "max": 3380,
          "label": "JDC-Challenge-Punkte"
        },
        "ziel": {
          "leicht": 300,
          "normal": 400,
          "schwer": 500
        },
        "tipp": "Im Doppelteil zählt jeder Pfeil 50 Punkte. Hier entscheidet sich der Farbgrad, also volle Routine für jeden einzelnen Pfeil.",
        "varianten": {
          "leichter": "Im Doppelteil 2 Darts pro Doppel.",
          "schwerer": "Im Shanghai-Teil zählen nur Doppel und Triples."
        }
      },
      {
        "id": "t60-d5",
        "titel": "Bull-Check",
        "minuten": 6,
        "prio": 3,
        "wie": "<p>Wirf 10 Aufnahmen (30 Darts) auf das Bull. Zähle getrennt Single-Bull und Bullseye. Eingetragen wird die Summe beider.</p>\n<p>Vergleiche mit deinem Ergebnis vom Bull-Tag. Das Bull ist dein ehrlichster Spiegel für die Streuung in alle Richtungen.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 30,
          "label": "Pfeile im Bull, 25 oder 50 (von 30 Darts)"
        },
        "ziel": {
          "leicht": 6,
          "normal": 9,
          "schwer": 12
        },
        "tipp": "Pfeile, die unter dem Bull landen, verraten meist einen vorsichtigeren Wurf als auf die T20. Gleiches Tempo.",
        "varianten": {
          "leichter": "45 Darts, Ziel um die Hälfte erhöhen.",
          "schwerer": "Nur Bullseyes zählen; Ziel dann leicht 1, normal 2, schwer 3."
        }
      },
      {
        "id": "t60-d6",
        "titel": "301 mit allem, was du kannst",
        "minuten": 14,
        "prio": 3,
        "wie": "<p>Spiele 3 Legs 301 mit Double-Out. Hier fließt alles zusammen: Scoring, Umschalten, Bogeys meiden, Stellen und Finish. Zähle die Pfeile jedes Legs.</p>\n<p>Trag die Pfeile deines besten Legs ein. Notiere zusätzlich bei jedem Leg, wie viele Pfeile du bis zu einem Rest von 100 oder weniger gebraucht hast und wie viele danach.</p>",
        "eingabe": {
          "typ": "darts",
          "label": "Darts im besten Leg 301"
        },
        "ziel": {
          "leicht": 27,
          "normal": 22,
          "schwer": 18
        },
        "tipp": "Die Trennung „Pfeile bis 100“ und „Pfeile ab 100“ zeigt dir, ob deine Legs eher beim Scoring oder beim Finish lang werden.",
        "varianten": {
          "leichter": "Start bei 201.",
          "schwerer": "Alle drei Legs zählen, trag den Schnitt ein (gerundet)."
        }
      },
      {
        "id": "t60-d7",
        "titel": "Startroutine 15 – 15 – 15",
        "minuten": 8,
        "prio": 3,
        "wie": "<p>15 Darts auf die D16, 15 auf die D20, 15 auf das Bullseye. Zähle alle Treffer.</p>\n<p>Vergleiche mit deinem Ergebnis vom Bull-Tag. Diese 45 Pfeile sind ab jetzt dein Kurzcheck für die Finish-Felder.</p>",
        "eingabe": {
          "typ": "treffer",
          "von": 45,
          "label": "Treffer auf D16, D20 und Bullseye (von 45 Darts)"
        },
        "ziel": {
          "leicht": 4,
          "normal": 6,
          "schwer": 9
        },
        "tipp": "Liegt eines der drei Felder deutlich zurück, nimm es in Stufe 4 als festen Bestandteil in dein Aufwärmen.",
        "varianten": {
          "leichter": "Beim Bull zählt auch das Single-Bull.",
          "schwerer": "Nach drei Fehlwürfen in Folge auf einem Feld beginnt dieses Feld von vorn."
        }
      }
    ],
    "challenge": {
      "id": "t60-c",
      "titel": "Meilenstein Finish: 41 bis 80",
      "minuten": 12,
      "wie": "<p>Ziehe 10 zufällige Reste zwischen 41 und 80 (App, Würfel oder Zettel aus einem Becher). Für jeden Rest hast du zwei Aufnahmen (6 Darts), Double-Out, Bust-Regel wie im Match.</p>\n<p>Meilenstein der Stufe: mindestens <b>4 Checks</b>. Spiele jeden Rest mit deinem festen Weg und rechne nach jedem Pfeil neu.</p>",
      "eingabe": {
        "typ": "treffer",
        "von": 10,
        "label": "Gecheckte Reste mit 6 Darts (von 10)"
      },
      "medaillen": {
        "bronze": 3,
        "silber": 4,
        "gold": 6
      }
    },
    "reflexion": "Vergleiche deine Ergebnisse von heute mit dem ersten Tag dieser Stufe. Was hat sich am deutlichsten verändert, und was willst du in Stufe 4 als Erstes angehen?",
    "hausaufgabe": "Schreib drei Zeilen in dein Trainingstagebuch: Was lief im Test gut? Was war das Hauptmuster bei Fehlwürfen? Welche zwei Gewohnheiten aus Stufe 3 nimmst du mit?"
  }
];
