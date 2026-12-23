// Stufe 2 – Konstanz (Tage 13–24), Darts-Akademie v2 (siehe docs/KURS-SPEC.md „Version 2“)
export const stufen = [
  {
    n: 2,
    name: 'Konstanz',
    ziel: 'Du wirfst mit fester Pre-Shot-Routine, gruppierst deine Darts eng im Segment, scorest verlässlich 40 bis 60 pro Aufnahme und checkst Reste bis 60 mit klarem Plan.',
    fuer: 'Für Spieler mit sauberer Grundtechnik (3-Dart-Average etwa 35–50), die jetzt Beständigkeit, eine eigene Routine und erste Doppel-Sicherheit aufbauen wollen.',
    meilenstein: 'Mindestens 420 Punkte in 10 Aufnahmen auf die 20, Bob\'s 27 frühestens in Runde 8 (D8) beenden und 301 Double Out in max. 36 Darts.'
  }
];

export const tage = [
  {
    tag: 13, stufe: 2, titel: 'Gruppierung 2.0: Drei Darts, ein Segment', fokus: 'gruppierung', minuten: 45, test: false,
    lektion: {
      html: `<p>Willkommen in Stufe 2! Dein Fundament aus Stufe 1 steht: Stand, Griff, Wurfbewegung und ein erster Rhythmus. Ab jetzt geht es weniger darum, <i>wie</i> man wirft, sondern darum, <b>immer gleich</b> zu werfen. Genau das meinen Spieler, wenn sie von Konstanz sprechen.</p>
<p>In Stufe 1 war der Fächer 5–20–1 dein Maßstab. Jetzt ziehen wir das Ziel enger: <b>Alle drei Darts gehören ins 20er-Segment.</b> Das klingt nach einem kleinen Schritt, ist aber ein großer. Auf Höhe der Triple ist das Segment nur gut drei Zentimeter breit.</p>
<p><b>Was eine enge Gruppe ausmacht:</b></p>
<ul>
<li><b>Gleicher Ansatzpunkt:</b> Der Dart startet bei jedem Wurf an derselben Stelle vor deinem Gesicht. Ein Zentimeter Unterschied beim Ansetzen verändert die Flugbahn.</li>
<li><b>Gleiches Tempo:</b> Wirfst du einen Dart weicher als den anderen, stecken sie übereinander statt nebeneinander.</li>
<li><b>Gleicher Zielpunkt:</b> Viele Spieler zielen unbewusst auf den Dart, der schon steckt. Bleib bei deinem Punkt in der Mitte der T20.</li>
</ul>
<p><b>Noch nicht korrigieren.</b> Landet der erste Dart in der Single 20 unter der Triple, ist die Versuchung groß, den zweiten höher anzusetzen. Lass das in dieser Phase. Wer nach jedem Dart nachjustiert, wirft nie zweimal dieselbe Bewegung und lernt deshalb nichts über sie. Erst wenn Dart zwei und drei dort landen, wo Dart eins gelandet ist, lohnt sich gezieltes Verschieben.</p>
<p><b>Warum dieser Fokus?</b> Eine Gruppe, die verlässlich im 20er-Segment steckt, bringt dir mindestens 60 Punkte pro Aufnahme. Das ist mehr, als die meisten Freizeitspieler im Schnitt werfen. Und eine Gruppe, die eng genug ist, schneidet irgendwann die Triple. Viele 100er-Aufnahmen sind nichts anderes als eine enge Gruppe an der richtigen Stelle.</p>
<p><b>Realistische Erwartung:</b> Auf deinem Niveau landen typischerweise 40 bis 55 Prozent der Darts im Segment. Heute misst du deinen Ausgangswert. In zwölf Tagen vergleichst du ihn.</p>
<p>Neu ist heute die „volle Aufnahme“: eine Aufnahme, in der alle drei Darts im Segment stecken. Sie ist das ehrlichste Maß für Konstanz, das es am Board gibt.</p>`,
      vertiefung: [
        { titel: 'Systematischer Fehler oder Streuung? Zwei verschiedene Probleme', html: `<p>Schau dir nach zehn Aufnahmen das Board an. Du siehst zwei Dinge gleichzeitig: <b>wo</b> deine Gruppe liegt und <b>wie breit</b> sie ist. Das sind zwei völlig verschiedene Baustellen.</p>
<p><b>Liegt die Gruppe verschoben,</b> zum Beispiel ständig tief links im Segment, hast du einen systematischen Fehler. Er ist meist leicht zu korrigieren: Stand minimal verschieben, Zielpunkt prüfen, Ausrichtung der Schulter kontrollieren. Ein Spieler mit einer engen, aber verschobenen Gruppe ist näher an guten Ergebnissen, als er glaubt.</p>
<p><b>Ist die Gruppe dagegen breit,</b> liegt das Problem fast immer in der Wiederholbarkeit: Griffdruck, Release, Tempo oder ein wandernder Ellenbogen. Das lässt sich nicht mit einem Handgriff beheben. Hier helfen nur viele saubere Wiederholungen.</p>
<p>In der Bewegungsforschung wird genau so gemessen: Man trennt den mittleren Fehler (wo landet es im Schnitt?) von der Variabilität (wie stark streut es?). In einer kleinen Darts-Studie mit Sportstudierenden wurde vor allem die Konstanz besser, wenn Genauigkeit betont wurde, weniger der mittlere Abstand zum Ziel.</p>
<p><b>Für dich heißt das:</b> Bevor du irgendetwas änderst, stell die Diagnose. Breit oder verschoben? Die Antwort entscheidet, ob du heute an der Ausrichtung arbeitest oder einfach geduldig Wiederholungen sammelst. In Stufe 2 ist die Antwort meistens: beides ein bisschen, aber die Breite zuerst.</p>` },
        { titel: 'Der Ansatzpunkt: der unterschätzte Startknopf', html: `<p>Die meisten Spieler achten auf das Ziel und auf den Release. Kaum jemand achtet darauf, wo der Dart <b>vor</b> der Bewegung steht. Dabei ist der Ansatzpunkt der Startknopf jeder Flugbahn.</p>
<p>Stell dir vor, du ziehst die Hand vor dem ersten Dart bis knapp vors Auge zurück, vor dem zweiten nur bis zur Wange. Die Bewegung ist dann nicht mehr dieselbe, auch wenn sie sich so anfühlt. Der Arm schwingt einen anderen Weg und der Release passiert an einer anderen Stelle.</p>
<p><b>So findest du deinen Ansatzpunkt:</b></p>
<ul>
<li>Wirf fünf Darts ganz locker und achte nur darauf, wo die Hand am hintersten Punkt stoppt.</li>
<li>Such dir eine Orientierung am eigenen Gesicht, etwa „Dartspitze neben dem rechten Auge“ oder „Daumen auf Höhe des Mundwinkels“.</li>
<li>Prüfe den Punkt vor jeder Aufnahme bewusst, bis er automatisch stimmt.</li>
</ul>
<p>Für Linkshänder gilt alles spiegelbildlich: Orientierung meist am linken Auge.</p>
<p>Ein guter Test ist ein Handy-Video von der Seite. Halte das Video an der hintersten Position an. Liegen die Hände bei allen drei Darts an derselben Stelle? Wenn nicht, hast du einen der häufigsten Gründe für eine breite Gruppe gefunden, ganz ohne komplizierte Technikanalyse.</p>` },
        { titel: 'Warum du nicht auf den eigenen Dart zielen solltest', html: `<p>Ein Dart steckt im Board, und sofort zieht er deinen Blick an. Er ist groß, er hat Farbe, er ist deutlich besser zu sehen als ein abstrakter Punkt in der Triple. Viele Spieler zielen deshalb mit dem zweiten Dart unbewusst auf den ersten.</p>
<p>Das hat zwei Folgen. Liegt der erste Dart daneben, wiederholst du seinen Fehler. Liegt er gut, kann er dein eigentliches Ziel verdecken, und du wirfst in den Schaft oder Flight hinein. Beides kostet Punkte.</p>
<p><b>Die Lösung heißt Blickdisziplin.</b> Vor jedem Dart holst du dir den Zielpunkt aktiv zurück: Blick kurz auf die Mitte der T20 setzen, bewusst dort festhalten, dann werfen. Manche Spieler suchen sich dafür einen winzigen Orientierungspunkt, zum Beispiel ein Loch im Sisal oder eine Stelle am Draht.</p>
<p>Aus dem Golf weiß man, dass ein ruhiger, fester Blick auf das Ziel kurz vor der Bewegung mit besserer Leistung einhergeht. Für Darts sind die Studien gemischt: Ein Vorteil ist dort nicht klar nachgewiesen. Ein fester Zielpunkt schadet aber nicht und gehört zu jeder guten Routine.</p>
<p><b>Merke:</b> Dein Ziel bewegt sich nie. Nur die Darts im Board bewegen sich. Wer das verinnerlicht, wirft Dart drei genauso wie Dart eins.</p>` },
        { titel: 'Wie viel Training bringt was? Geblockt üben in Stufe 2', html: `<p>Heute wirfst du viele Darts auf dasselbe Ziel. Das nennt man geblocktes Üben. Später im Kurs wechselst du häufiger zwischen Zielen. Warum diese Reihenfolge?</p>
<p>Die Lernforschung beschreibt einen Effekt, der auf den ersten Blick paradox wirkt: Geblocktes Üben bringt im Training schnelle Fortschritte. Wechselndes Üben fühlt sich zäher an, führt aber oft zu besserem Behalten und zu besserer Übertragung auf neue Situationen. Für Einsteiger ist zu viel Abwechslung allerdings oft überfordernd, und für Wurfaufgaben ist die Befundlage gemischt.</p>
<p>Deshalb folgt der Kurs einem einfachen Plan: In Stufe 1 und 2 baust du mit viel Wiederholung eine stabile Grundbewegung. Ab Stufe 3 kommen zunehmend Zielwechsel, Zufalls-Checkouts und Spielsituationen dazu.</p>
<p>Ein zweiter Punkt aus der Forschung: <b>Verteiltes Üben schlägt geballtes.</b> Täglich 20 bis 45 konzentrierte Minuten bringen dir mehr als einmal pro Woche drei Stunden. Wer müde weiterwirft, prägt eher die schlechte Bewegung ein.</p>
<p><b>Praktisch:</b> Zähle heute ehrlich, mach zwischen den Drills eine kurze Pause von ein bis zwei Minuten und hör auf, wenn deine Gruppe gegen Ende deutlich breiter wird. Das ist kein Abbruch, sondern kluges Training.</p>
<p>Und noch etwas: Zählen ist kein lästiges Beiwerk. Eine Untersuchung an Dartspielern fand, dass vor allem die Stunden gezielten Alleintrainings mit dem Average zusammenhingen, nicht die Stunden in Wettkämpfen. Gezielt heißt: klares Ziel, ehrliches Zählen, volle Aufmerksamkeit. Genau so ist jeder Drill in diesem Kurs gebaut.</p>` },
        { titel: 'Ausrüstung: Wenn sich die Darts gegenseitig im Weg stehen', html: `<p>Sobald deine Gruppe enger wird, passiert etwas Neues: Darts prallen an anderen Darts ab oder werden von einem Flight abgelenkt. Das ist ein gutes Zeichen, denn es bedeutet, dass du triffst. Trotzdem lohnt ein kurzer Blick auf dein Material.</p>
<p><b>Schlanke Barrels</b> aus Tungsten lassen sich enger nebeneinander platzieren als dicke Messing-Darts, weil Tungsten dichter ist. Bei gleichem Gewicht ist der Dart dadurch schmaler. Das ist ein physikalischer Vorteil, kein Marketing.</p>
<p><b>Flights und Schäfte</b> beeinflussen, wie der Dart im Board steckt. Steckt er stark nach oben gekippt, deutet das oft auf wenig Tempo oder einen hohen Bogen hin. Ein anderer Schaft kann das Bild beruhigen, ersetzt aber keine Technikkorrektur.</p>
<p><b>Die wichtigste Regel bleibt:</b> Wechsle jetzt nichts. Deine Bewegung passt sich gerade an Gewicht und Flugkurve deines Sets an. Wer in dieser Phase ständig neue Darts probiert, beginnt jedes Mal von vorn. Willst du unbedingt testen, ändere höchstens ein Teil und vergleiche über mindestens 300 Würfe.</p>
<p><b>Kurzer Pflege-Check:</b> Verbogene Flights und lockere Schäfte erzeugen Ausreißer, die wie Technikfehler aussehen. Prüfe sie vor jeder Einheit. Und drehe dein Board regelmäßig, damit die 20 nicht ausleiert.</p>` }
      ],
      fehler: [
        { bild: 'Dart 2 und 3 stecken direkt am ersten Dart, auch wenn der daneben lag', ursache: 'Du zielst auf den steckenden Dart statt auf deinen Punkt.', korrektur: 'Vor jedem Dart den Blick bewusst zurück zur Triple-Mitte holen und dort kurz festhalten.' },
        { bild: 'Die Darts stecken übereinander: einer hoch, einer tief, einer in der Mitte', ursache: 'Wechselndes Wurftempo oder unterschiedlicher Ansatzpunkt.', korrektur: 'Ansatzpunkt am Gesicht festlegen und alle drei Darts im selben Takt werfen.' },
        { bild: 'Der dritte Dart fällt fast immer aus dem Segment', ursache: 'Die freie Hand ist leer, die Haltung ändert sich, oder du wirst zum Ende hin hastig.', korrektur: 'Freie Hand immer gleich halten und vor Dart drei genauso lange zielen wie vor Dart eins.' },
        { bild: 'Die ganze Gruppe liegt konstant links im Segment oder in der 5 (Rechtshänder)', ursache: 'Systematischer Ausrichtungsfehler, oft Rumpfdrehung oder Stand zu weit rechts.', korrektur: 'Stand wenige Zentimeter verschieben und Schulter in die Ziellinie drehen. Linkshänder: spiegelbildlich.' },
        { bild: 'Nach einer guten ersten Aufnahme wird die Gruppe plötzlich breit', ursache: 'Du fängst an, nachzukorrigieren und den Wurf „besser“ machen zu wollen.', korrektur: 'In Stufe 2 noch nicht korrigieren: dieselbe Bewegung, derselbe Punkt, egal wo der Vorgänger steckt.' }
      ],
      merke: ['Gleicher Ansatzpunkt, gleiches Tempo, gleicher Zielpunkt.', 'Erst wiederholen, dann korrigieren.', 'Breit oder verschoben? Erst die Diagnose, dann die Änderung.', 'Eine volle Aufnahme im Segment ist das ehrlichste Maß für Konstanz.']
    },
    aufwaermen: { text: 'Schulterkreisen und Handgelenke lockern (1 Minute), dann 6 lockere Aufnahmen auf die große 20. Achte dabei nur darauf, dass die Hand vor jedem Wurf am selben Punkt vor dem Gesicht startet.', minuten: 5 },
    drills: [
      { id: 't13-d1', titel: 'Segment-Serie', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die T20. Zähle jeden Dart, der irgendwo im 20er-Segment steckt (Single, Double oder Triple).</p>
<p>Der Zielpunkt bleibt die ganze Zeit die Mitte der Triple, egal wo die vorherigen Darts stecken. Nach jeder fünften Aufnahme einmal tief ausatmen.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 24, normal: 28, schwer: 33 },
        tipp: 'Stecken Dart 2 und 3 oft direkt am ersten Dart, zielst du auf ihn statt auf deinen Punkt. Blick bewusst zurück zur Triple-Mitte.',
        varianten: { leichter: 'Zähle auch Darts, die die Drähte zur 1 oder 5 berühren und knapp daneben stecken.', schwerer: 'Nur Darts zwischen Triple- und Doppelring oder in der Triple zählen.' } },
      { id: 't13-d2', titel: 'Volle Aufnahmen', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im 20er-Segment stecken.</p>
<p>Schau dir nach jeder Aufnahme kurz an, welcher Dart „rausgefallen“ ist: der erste, der zweite oder der dritte. Notiere das mit einem Strich.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Fällt meist der dritte Dart heraus, wird dein Tempo zum Ende hin schneller. Alle drei Darts im gleichen Takt.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens 2 Darts im Segment.', schwerer: 'Volle Aufnahme zählt nur, wenn mindestens ein Dart in der Triple steckt.' } },
      { id: 't13-d3', titel: 'Gruppierung auf die große 19', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf das große Single-Feld der 19 (zwischen Triple- und Doppelring). Zähle alle Darts im 19er-Segment.</p>
<p>Ein neues Ziel zeigt dir, ob deine Gruppe wirklich aus der Bewegung kommt oder nur aus Gewohnheit an der 20 klebt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
        ziel: { leicht: 18, normal: 21, schwer: 25 },
        tipp: 'Fallen die Darts oft in die 7 oder 3, richtest du nur den Arm statt die Schulter aus. Oberkörper minimal mitdrehen, Füße bleiben stehen.',
        varianten: { leichter: '10 Aufnahmen statt 15, dafür zählt das ganze Segment inklusive Triple und Double.', schwerer: 'Auf die T19 zielen und nur Darts im Segment oberhalb der Triple-Unterkante zählen.' } },
      { id: 't13-d4', titel: '60 Darts mit Gewichtung', minuten: 12, prio: 2,
        wie: `<p><b>60 Darts (20 Aufnahmen)</b> auf die T20. Wertung: Single 20 = 1 Punkt, Double 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere = 0.</p>
<p>Dieses Format belohnt Konstanz im Segment stärker als Glückstreffer. Es ist eine verkürzte Form des bekannten Drills „100 Darts auf eine Zahl“.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 60 Darts', max: 180 },
        ziel: { leicht: 28, normal: 34, schwer: 41 },
        tipp: 'Viele Darts über der Double 20? Dann lässt du zu früh los oder wirfst zu hart. Tempo gleich lassen, Release minimal später.',
        varianten: { leichter: '45 Darts, Ziele um ein Viertel senken.', schwerer: 'Volle 100 Darts; Richtwert für Stufe 2: etwa 60 bis 70 Punkte.' } },
      { id: 't13-d5', titel: 'Bull-Gruppierung', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf das Bull. Gezählt wird jeder Dart im Single-Bull (25) oder Bullseye (50).</p>
<p>Das Bull liegt in der Mitte, Fehler in jede Richtung sind gleich gut zu sehen. Darum zeigt es deine Gesamtstreuung besonders ehrlich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im Bull, 25 oder 50 (von 45)' },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: 'Gehen die Fehlwürfe vor allem nach unten, sackt der Ellenbogen ab. Hand nach dem Release zum Ziel zeigen lassen.',
        varianten: { leichter: 'Zähle auch Darts, die den Bull-Draht berühren und in den Ring der umliegenden Segmente fallen.', schwerer: 'Nur das Bullseye (50) zählt.' } },
      { id: 't13-d6', titel: 'Wechsel-Gruppen 20 und 19', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> im Wechsel: Aufnahme 1 auf die T20, Aufnahme 2 auf die T19, und so weiter. Zähle alle Darts im jeweils richtigen Segment.</p>
<p>Vor jedem Zielwechsel die komplette Ausrichtung neu einnehmen: Schulter, Blick, Ansatzpunkt.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im richtigen Segment (von 60)' },
        ziel: { leicht: 23, normal: 27, schwer: 32 },
        tipp: 'Leidet die 19 mehr als die 20, nimmst du dir nach dem Wechsel zu wenig Zeit. Ein Atemzug mehr vor dem ersten Dart auf die 19.',
        varianten: { leichter: 'Wechsel erst nach jeweils 2 Aufnahmen.', schwerer: 'Wechsel innerhalb der Aufnahme: Dart 1 auf die 20, Dart 2 auf die 19, Dart 3 auf die 20.' } },
      { id: 't13-d7', titel: 'Ansatzpunkt-Check mit Video', minuten: 10, prio: 3,
        wie: `<p>Stell dein Handy seitlich auf (etwa auf Schulterhöhe) und filme <b>5 Aufnahmen</b> auf die T20. Schau dir das Video an: Startet die Hand bei allen 15 Darts am selben Punkt?</p>
<p>Wirf danach <b>10 Aufnahmen</b> mit bewusst festem Ansatzpunkt und zähle die Darts im 20er-Segment dieser 10 Aufnahmen.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Video-Check (von 30)' },
        ziel: { leicht: 12, normal: 14, schwer: 17 },
        tipp: 'Siehst du im Video, dass die Hand mal am Auge, mal an der Wange startet, wähle einen Punkt und lege ihn mit einem Wort fest, etwa „Auge“.',
        varianten: { leichter: 'Ohne Video: Partner schaut von der Seite und gibt nach jeder Aufnahme ein kurzes Zeichen.', schwerer: 'Video auch für die 10 Messaufnahmen und danach vergleichen.' } }
    ],
    challenge: { id: 't13-c', titel: 'Konstanz-Bucket', minuten: 8,
      wie: `<p><b>10 Aufnahmen</b> auf die T20, Punkte zählen. Für jede volle Aufnahme (alle 3 Darts im 20er-Segment) gibt es <b>20 Bonuspunkte</b>.</p>
<p>So zählt nicht nur die Höhe, sondern auch die Verlässlichkeit deiner Gruppe.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 2000 },
      medaillen: { bronze: 370, silber: 430, gold: 500 } },
    reflexion: 'War deine Gruppe heute eher breit oder eher verschoben? Und wann hast du gemerkt, dass du den Zielpunkt unbewusst verschoben hast?',
    hausaufgabe: 'Ohne Board: Stell dich vor einen Spiegel und führe 20 langsame Leerwürfe aus. Achte nur darauf, dass die Hand jedes Mal am selben Punkt vor dem Gesicht startet. Formuliere deinen Ansatzpunkt in drei Wörtern.'
  },
  {
    tag: 14, stufe: 2, titel: 'Deine Pre-Shot-Routine', fokus: 'mental', minuten: 45, test: false,
    lektion: {
      html: `<p>In Stufe 1 hast du einen Grundrhythmus gelernt. Heute baust du daraus deine persönliche <b>Pre-Shot-Routine</b>: eine feste, kurze Abfolge, die du vor <b>jeder Aufnahme</b> ausführst. Im Training genauso wie in der Liga.</p>
<p><b>Warum sie so wirksam ist:</b> Druck entsteht im Kopf, mit Gedanken wie „bloß nicht verwerfen“ oder „ich brauche die 40“. Eine Routine gibt dem Kopf eine vertraute Aufgabe und schiebt diese Gedanken beiseite. Zugleich startet dein Körper jedes Mal unter denselben Bedingungen.</p>
<p>Das ist nicht nur Trainerwissen. Eine große Auswertung vieler Studien aus 15 Sportarten fand, dass Sportler mit Routine besser abschneiden als ohne, im Labor wie im Wettkampf, mit und ohne Druck. Besonders gut passt sie zu Aufgaben mit ein paar Sekunden Vorbereitung, etwa Aufschlag oder Putt. Darts gehört genau in diese Gruppe.</p>
<p><b>Eine bewährte Vorlage in fünf Schritten:</b></p>
<ol>
<li><b>Fuß in die Marke:</b> Stand einnehmen, Gewicht nach vorn.</li>
<li><b>Ausatmen:</b> einmal ruhig und lang aus.</li>
<li><b>Ziel ansagen:</b> innerlich klar, etwa „T20“ oder „D16“. Nicht „irgendwo oben“.</li>
<li><b>Blick einrasten:</b> Dart in die Ziellinie, Blick auf einen kleinen Punkt.</li>
<li><b>Werfen und halten:</b> Follow-through, Blick bleibt am Ziel, bis der Dart steckt.</li>
</ol>
<p>Zwischen den drei Darts einer Aufnahme verkürzt sich das auf „Punkt, Wurf, halten“. Die volle Routine läuft vor dem ersten Dart und immer dann, wenn du aus dem Takt gekommen bist.</p>
<p><b>Halte sie kurz.</b> Fünf bis acht Sekunden vor dem ersten Dart sind ein guter Richtwert. Eine Routine von 20 Sekunden ist keine Hilfe, sondern eine Last. Wichtig ist nicht die Länge, sondern dass sie <b>jedes Mal gleich</b> abläuft.</p>
<p><b>Schreib sie auf.</b> Eine Routine, die nur „ungefähr“ existiert, ist unter Druck als Erstes weg. Formuliere sie in höchstens sechs Stichworten und übe sie heute bewusst, gern laut gesprochen. In ein paar Tagen läuft sie von allein.</p>
<p><b>Und wenn sie sich anfangs komisch anfühlt?</b> Das ist normal. Jede neue Gewohnheit wirkt zuerst gekünstelt und kostet Aufmerksamkeit. Nach einigen Hundert Wiederholungen denkst du nicht mehr darüber nach. Genau dann beginnt sie zu wirken: Sie läuft ab, ohne Kraft zu kosten, und dein Kopf bleibt frei für das Ziel.</p>`,
      vertiefung: [
        { titel: 'Was die Forschung wirklich sagt', html: `<p>Die Studienlage zu Routinen ist für Sportpsychologie ungewöhnlich gut. Eine Meta-Analyse aus dem Jahr 2021 fasste Untersuchungen mit rund 800 Sportlern aus 15 Sportarten zusammen. Ergebnis: Wer eine Routine nutzte, war im Schnitt besser, und zwar unabhängig von Alter, Geschlecht und Leistungsniveau.</p>
<p>Wichtig ist, was die Studie <b>nicht</b> sagt. Sie nennt keine magische Routine, die für alle passt. Und sie verspricht keinen festen Prozentwert an Verbesserung. Es geht um einen verlässlichen Ablauf, nicht um bestimmte Rituale. Ob du den Dart vorher drehst, kurz auf die Spitze schaust oder einmal die Schultern lockerst, ist deine Sache. Entscheidend ist, dass es jedes Mal gleich passiert.</p>
<p>Spannend für Darts sind auch Daten aus dem Profibereich. Eine Bielefelder Auswertung von über 32.000 Checkout-Würfen fand im Mittel keinen Leistungseinbruch unter Druck. Profis trainieren extrem viel, und ihre Abläufe sind so gefestigt, dass Druck im Schnitt kaum messbar durchschlägt. Einzelne Spieler reagierten allerdings unterschiedlich.</p>
<p><b>Für dich heißt das:</b> Druck fühlt sich groß an, aber gut geübte Abläufe halten ihm stand. Die Routine ist dein Werkzeug, um genau diesen Zustand zu erreichen. Sie wirkt am besten, wenn du sie im Training genauso ausführst wie im Spiel, also ab heute bei jeder Aufnahme.</p>` },
        { titel: 'Das Schlüsselwort: ein Wort, das den Wurf startet', html: `<p>Viele Spieler bauen in ihre Routine ein einziges Wort ein, das sie innerlich sagen, kurz bevor sie werfen. Das klingt simpel, ist aber gut untersucht.</p>
<p>Eine Meta-Analyse zum Selbstgespräch im Sport zeigt: Kurze <b>anleitende</b> Hinweise helfen vor allem bei feinmotorischen Aufgaben, also genau bei Bewegungen wie dem Dartwurf. Motivierende Sätze wirken eher bei Kraft und Ausdauer. Die Effekte waren stärker, wenn das Selbstgespräch vorher geübt wurde.</p>
<p><b>Gute Schlüsselwörter sind kurz:</b> „locker“, „durch“, „Punkt“, „gleich“ oder „ruhig raus“ für die Atmung. Ein oder zwei Wörter reichen. Wähle eins, das sich nach dir anfühlt, und bleib dabei. Wechselst du das Wort jede Woche, verliert es seine Wirkung als Anker. Das Wort soll mit der Zeit fast automatisch den Wurf auslösen, wie ein Startsignal.</p>
<p><b>Formuliere positiv.</b> „Nicht wieder tief“ lenkt die Aufmerksamkeit auf das, was du vermeiden willst. „Mitte T20“ lenkt sie auf das Ziel. Trainer empfehlen deshalb, Verbote durch Zielanweisungen zu ersetzen.</p>
<p>Probier heute zwei Wörter aus, jeweils über einige Aufnahmen, und entscheide dich dann für eins. Es wird Teil deiner Routine, so fest wie der Fuß an der Marke.</p>` },
        { titel: 'Kurz und gleich: das Timing der Routine', html: `<p>Eine Routine ist nur dann eine Routine, wenn sie gleich lang dauert. Genau das kannst du messen. Lass ein Handy filmen und stoppe die Zeit vom Fuß an der Marke bis zum ersten Dart.</p>
<p>Bei gefestigten Abläufen schwankt diese Zeit nur wenig. Wird sie unter Druck plötzlich doppelt so lang, ist das ein Warnsignal: Du denkst nach, statt auszuführen. Wird sie extrem kurz, wirfst du aus Hektik.</p>
<p><b>Zu lang ist gefährlich.</b> Wer lange über dem Ziel „hängt“, baut Spannung im Arm auf. Trainer warnen davor, besonders bei Doppeln. Ein langes Verharren kann außerdem das Loslassen stören, ein Problem, das unter dem Namen Dartitis bekannt ist.</p>
<p><b>Zu kurz ist auch nichts.</b> Wer die Routine überspringt, verliert den Startknopf, der alle Würfe gleich macht.</p>
<p>Als Faustregel gilt: fünf bis acht Sekunden für die volle Routine vor dem ersten Dart, zwei bis drei Sekunden zwischen den Darts. Diese Werte sind Erfahrungswerte, keine Studiennorm. Finde deinen Wert und halte ihn stabil. Heute misst du ihn zum ersten Mal.</p>
<p><b>Tipp für die Auswertung:</b> Notiere die Zeiten nicht nur, sondern vergleiche sie mit dem Ergebnis der Aufnahme. Viele Spieler entdecken dabei ein Muster: Die schwachen Aufnahmen sind auffällig oft die, bei denen die Routine deutlich länger oder kürzer war als sonst.</p>` },
        { titel: 'Der 3-R-Reset: wenn ein Dart danebengeht', html: `<p>Jede Routine braucht eine Ergänzung für den Moment, in dem etwas schiefgeht. Der Kurs nutzt dafür den <b>3-R-Reset</b>. Er ist eine Kurs-Eigenentwicklung aus bewährten Bausteinen, keine wissenschaftlich getestete Methode.</p>
<ol>
<li><b>Registrieren:</b> Wo lag der Dart? Ein Wort genügt: „tief“.</li>
<li><b>Rausatmen:</b> einmal lang aus.</li>
<li><b>Routine:</b> zurück zu Schritt 1, als wäre es die erste Aufnahme.</li>
</ol>
<p>Der Sinn: Ein einzelner Fehlwurf ist eine Information, kein Urteil. Du registrierst ihn kurz, lässt ihn los und startest frisch.</p>
<p><b>Was du nicht tust:</b> nach einem einzelnen Fehldart an der Technik schrauben. Ein Dart ist Zufall, ein Muster ist eine Information. Korrekturen sind erst sinnvoll, wenn sich ein Fehler über viele Würfe wiederholt. Damit beschäftigst du dich an einem späteren Tag dieser Stufe.</p>
<p>Übe den Reset heute bewusst, auch wenn er sich übertrieben anfühlt. Unter Druck greift nur, was vorher automatisch geworden ist.</p>
<p><b>Ein Beispiel:</b> Du wirfst eine 25 mit 20, 1 und 4. Früher hättest du die nächste Aufnahme schneller und verbissener geworfen. Jetzt sagst du dir „rechts“, atmest einmal lang aus, setzt den Fuß neu an die Marke und startest bei Schritt 1. Die nächste Aufnahme beginnt bei null, nicht bei minus 35. Genau das ist der Unterschied zwischen einem Ausrutscher und einer Serie von schwachen Aufnahmen.</p>` },
        { titel: 'Training wie Wettkampf, Wettkampf wie Training', html: `<p>Ein häufiger Fehler: Im Training wirft man locker drauflos, im Spiel macht man plötzlich alles „besonders gut“. Damit wirfst du im Spiel eine Bewegung, die du nie geübt hast.</p>
<p>Ratgeber aus der Darts-Praxis betonen deshalb: Dieselbe Routine gehört ins Training wie ins Match. Nur dann wird sie zu deinem Normalzustand. Im Spiel fühlt sich dann nicht alles neu an, sondern vertraut.</p>
<p><b>Drei Regeln für die nächsten Wochen:</b></p>
<ul>
<li>Jede gezählte Aufnahme im Kurs beginnt mit deiner Routine, ohne Ausnahme.</li>
<li>Lockeres Einwerfen ist erlaubt, aber klar getrennt vom gezählten Teil.</li>
<li>Ändere die Routine nur zwischen Trainingstagen, nie mitten in einer Einheit.</li>
</ul>
<p>Eine Untersuchung an Darts-Anfängern zeigte außerdem, dass Training unter leichtem Druck hilft, später auch unter großem Druck stabil zu bleiben. Die Routine ist die Brücke dafür. Heute übst du sie deshalb auch unter Störungen, etwa mit Musik oder laufendem Fernseher.</p>
<p><b>Warum gerade Störungen?</b> Im Ligaspiel ist es selten still. Gläser klirren, jemand lacht, am Nachbarboard fällt eine 180. Wer nur in völliger Ruhe trainiert, erlebt das im Spiel als Schock. Wer schon zu Hause gelernt hat, trotz Lärm bei seinem Ablauf zu bleiben, nimmt die Geräusche nur noch am Rand wahr.</p>` }
      ],
      fehler: [
        { bild: 'Mitten in der Aufnahme vergisst du Schritte und wirfst „einfach so“', ursache: 'Die Routine ist zu lang oder nicht klar festgelegt.', korrektur: 'Auf höchstens fünf Schritte kürzen und aufschreiben. Den unwichtigsten Schritt streichen.' },
        { bild: 'Nach einem Treffer in die Triple wird der nächste Dart hastig', ursache: 'Freude beschleunigt den Takt genauso wie Ärger.', korrektur: 'Auch nach Erfolgen stur die Kurzroutine: Punkt, Wurf, halten.' },
        { bild: 'Vor Doppeln stehst du ewig und der Arm wird schwer', ursache: 'Die Routine wird unter Druck zu einem langen Zögern.', korrektur: 'Gleiche Länge wie bei der T20. Ist der Punkt nicht klar, absetzen und die Routine neu starten.' },
        { bild: 'Die Routine fühlt sich im Training gut an, im Spiel ist sie weg', ursache: 'Sie wurde nur in lockeren Würfen geübt, nie unter Druck.', korrektur: 'Routine bei jeder gezählten Aufnahme und gezielt unter Störungen üben.' },
        { bild: 'Du sagst dir innerlich „nicht wieder daneben“', ursache: 'Negatives Selbstgespräch lenkt den Blick auf den Fehler.', korrektur: 'Ein positives Schlüsselwort wählen, etwa „Mitte T20“ oder „locker“.' }
      ],
      merke: ['Gleiche Routine vor jeder Aufnahme, im Training wie im Spiel.', 'Ziel klar ansagen, nicht „irgendwo oben“.', 'Fünf bis acht Sekunden, jedes Mal gleich lang.', 'Fehlwurf? Registrieren, rausatmen, Routine.']
    },
    aufwaermen: { text: 'Schultern und Handgelenke lockern, dann 4 lockere Aufnahmen auf die 20. Danach je 1 Aufnahme auf T20, T19 und D16, jeweils mit einem ersten Versuch deiner Routine.', minuten: 5 },
    drills: [
      { id: 't14-d1', titel: 'Routine einschleifen', minuten: 10, prio: 1,
        wie: `<p>Schreib deine Routine in höchstens sechs Stichworten auf einen Zettel und leg ihn neben das Board. Wirf dann <b>15 Aufnahmen (45 Darts)</b> auf die T20, jede mit der vollständigen Routine.</p>
<p>Zähle alle Darts im 20er-Segment. Das Ergebnis ist zweitrangig, der saubere Ablauf zählt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Routine (von 45)' },
        ziel: { leicht: 18, normal: 21, schwer: 25 },
        tipp: 'Vergisst du Schritte, ist die Routine zu lang. Streiche den unwichtigsten Schritt, bis sie in fünf bis acht Sekunden passt.',
        varianten: { leichter: '10 Aufnahmen, Zettel bleibt sichtbar.', schwerer: 'Nach Aufnahme 10 den Zettel umdrehen und auswendig weiterwerfen.' } },
      { id: 't14-d2', titel: 'Laut gesprochen', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Sprich jeden Schritt deiner Routine halblaut aus, etwa „Fuß, aus, T20, Punkt, wirf“. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>.</p>
<p>Lautes Sprechen macht sichtbar, ob die Reihenfolge wirklich jedes Mal gleich ist.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Stolperst du immer an derselben Stelle, ist der Schritt überflüssig oder an der falschen Position.',
        varianten: { leichter: 'Nur das Schlüsselwort laut sprechen.', schwerer: 'Gezählt wird nur, wenn die Aufnahme 40+ hat und du jeden Schritt korrekt gesprochen hast.' } },
      { id: 't14-d3', titel: 'Routine auf dem Doppel', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16. Vor jeder Aufnahme die volle Routine, zwischen den Darts die Kurzform „Punkt, Wurf, halten“. Zähle alle Treffer im Doppel.</p>
<p>Achte besonders darauf, dass du vor dem Doppel nicht länger zögerst als vor der T20.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Landen die Darts innen in der Single 16, zielst du zu vorsichtig. Die Mitte des Doppelfeldes anvisieren, nicht den inneren Draht.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp am Doppel vorbei aus dem Zahlenring fallen.', schwerer: 'D8 statt D16; dort ist der Winkel ungewohnter.' } },
      { id: 't14-d4', titel: 'Routine-Stoppuhr', minuten: 10, prio: 2,
        wie: `<p>Filme <b>15 Aufnahmen</b> auf die T20 von der Seite. Stoppe danach im Video für jede Aufnahme die Zeit vom Fuß an der Marke bis zum ersten Dart.</p>
<p>Lege dein Zeitfenster fest (zum Beispiel 5 bis 8 Sekunden) und zähle, wie viele Aufnahmen darin liegen.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen im eigenen Zeitfenster (von 15)', max: 15 },
        ziel: { leicht: 8, normal: 11, schwer: 13 },
        tipp: 'Schwanken die Zeiten stark, ist meist der Atem-Schritt unklar. Lege fest: genau ein Ausatmen, nicht „bis ich ruhig bin“.',
        varianten: { leichter: 'Ohne Video: ein Partner zählt laut die Sekunden mit.', schwerer: 'Zeitfenster auf 2 Sekunden Breite verkleinern, etwa 5 bis 7 Sekunden.' } },
      { id: 't14-d5', titel: 'Routine unter Störung', minuten: 12, prio: 3,
        wie: `<p>Schalte Musik oder den Fernseher ein, ruhig etwas lauter. Wirf <b>20 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Zähle die Gesamtpunkte.</p>
<p>Ziel ist nicht, die Störung auszublenden, sondern trotz ihr bei deinem Ablauf zu bleiben.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
        ziel: { leicht: 700, normal: 800, schwer: 920 },
        tipp: 'Wirst du mit Musik schneller, passt du dich dem Takt an. Bleib bei deinem eigenen Tempo, nicht beim Takt des Liedes.',
        varianten: { leichter: 'Leise Hintergrundmusik statt Fernseher.', schwerer: 'Jemand redet dich während der Aufnahmen an, ohne dich zu berühren.' } },
      { id: 't14-d6', titel: 'Reset-Drill', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Nach jeder Aufnahme unter 40 Punkten führst du bewusst den 3-R-Reset aus: Lage benennen, lang ausatmen, Routine von vorn. Zähle alle Aufnahmen mit <b>40 oder mehr</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 8, normal: 10, schwer: 13 },
        tipp: 'Folgen schwache Aufnahmen meist direkt aufeinander, ist der Reset zu kurz. Tritt dabei einen halben Schritt von der Linie zurück.',
        varianten: { leichter: 'Reset nach jeder Aufnahme unter 26.', schwerer: 'Reset nach jeder Aufnahme unter 60, Zählung ab 60 Punkten.' } },
      { id: 't14-d7', titel: 'Kurzroutine beim Zielwechsel', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b>: Dart 1 auf die große 20, Dart 2 auf die große 19, Dart 3 auf die große 18. Vor jedem Dart die Kurzroutine „Ziel ansagen, Punkt, Wurf, halten“. Zähle alle Darts im richtigen Segment.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im jeweils richtigen Segment (von 60)' },
        ziel: { leicht: 23, normal: 28, schwer: 33 },
        tipp: 'Leidet vor allem die 18, drehst du nach der 19 nicht vollständig zurück. Ziel ansagen, Blick ganz neu setzen.',
        varianten: { leichter: 'Zwei Darts auf dieselbe Zahl, erst der dritte wechselt.', schwerer: 'Triples statt große Singles, gezählt wird weiterhin das Segment.' } }
    ],
    challenge: { id: 't14-c', titel: 'Routine-Dutzend', minuten: 8,
      wie: `<p><b>12 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Gesamtpunkte zählen.</p>
<p>Strenge Regel: Hast du die Routine vor einer Aufnahme ausgelassen oder abgekürzt, zählt diese Aufnahme <b>0 Punkte</b>. Sei ehrlich zu dir.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 430, silber: 500, gold: 570 } },
    reflexion: 'Welcher Schritt deiner Routine beruhigt dich am meisten, und welcher fühlt sich noch fremd an? Welches Schlüsselwort hast du gewählt?',
    hausaufgabe: 'Schreib deine Routine sauber auf eine Karteikarte und kleb sie neben das Board. Spiel sie heute Abend dreimal im Kopf durch, mit geschlossenen Augen, vom Fuß an der Marke bis zum Dart im Board.'
  },
  {
    tag: 15, stufe: 2, titel: 'Konstant 60 und mehr', fokus: 'scoring', minuten: 45, test: false,
    lektion: {
      html: `<p>Eine 60er-Aufnahme, also mindestens drei Single 20 oder eine Triple mit etwas Rest, ist die Grundwährung im Darts. Wer verlässlich um die 60 wirft, spielt einen Average, mit dem man im Freizeitbereich viele Legs gewinnt. Heute trainierst du genau das: <b>keine Glanzlichter, sondern Verlässlichkeit.</b></p>
<p><b>Warum der Mindestscore wichtiger ist als der Höchstscore:</b> Eine Aufnahme mit 100 und eine mit 20 ergeben im Schnitt 60. Zwei Aufnahmen mit je 60 ergeben ebenfalls 60, aber ohne das Risiko des Absturzes. Gute Spieler unterscheiden sich weniger durch ihre besten Aufnahmen als durch <b>wenige Ausreißer nach unten</b>.</p>
<p><b>Die teuersten Fehler beim Scoring:</b></p>
<ul>
<li><b>Darts in der 1 oder 5:</b> Jeder kostet 15 bis 19 Punkte gegenüber einer Single 20. Meist steckt ein Richtungsfehler dahinter, oft aus Ellenbogen oder Handgelenk.</li>
<li><b>Darts über der Double 20:</b> Sie zählen null. Oft lässt du zu früh los oder wirfst zu hart.</li>
<li><b>Der Frustdart:</b> Nach zwei schwachen Darts wird der dritte hastig geworfen. Genau hier hilft deine Routine aus dem letzten Training.</li>
</ul>
<p><b>So denkst du beim Scoring:</b> Jede Aufnahme bekommt die gleiche Aufmerksamkeit, egal wie die letzte war. Eine 26 (die berüchtigte Kombination 20, 5 und 1) ist ärgerlich, aber sie ist vorbei. Der nächste Dart weiß nichts davon.</p>
<p><b>Ein Wort zum Average:</b> Gemeint ist im ganzen Kurs der 3-Dart-Average, also deine Punkte geteilt durch die geworfenen Darts, mal drei. 450 Punkte aus 10 Aufnahmen sind ein Average von 45. Rechne ihn nach jeder Einheit einmal selbst aus: So bekommst du ein Gefühl dafür, wie stark eine einzige schwache Aufnahme den Schnitt nach unten zieht.</p>
<p><b>Realistischer Maßstab für Stufe 2:</b> Etwa jede vierte Aufnahme mit 60 oder mehr ist ein gutes Ziel. Noch wichtiger ist die Zahl der Aufnahmen <b>unter 40</b>. Diese Zahl wollen wir Woche für Woche drücken. Heute misst du beides. Und du spielst zum ersten Mal gegen einen virtuellen Gegner, der jede schwache Aufnahme sofort bestraft.</p>`,
      vertiefung: [
        { titel: 'Rechnen mit Ausreißern: warum die schwachen Aufnahmen entscheiden', html: `<p>Nimm zwei Spieler mit je 10 Aufnahmen. Spieler A wirft dreimal 100, viermal 41 und dreimal 22. Das ergibt 300 + 164 + 66 = 530 Punkte, also einen Average von 53. Spieler B wirft nie mehr als 85, aber auch nie unter 41: etwa zweimal 81, fünfmal 60 und dreimal 45. Das sind 162 + 300 + 135 = 597 Punkte, ein Average von knapp 60.</p>
<p>Spieler A hat die spektakuläreren Aufnahmen, Spieler B gewinnt die meisten Legs. Der Grund ist einfach: Ein Absturz auf 22 kostet gegenüber einer soliden 60 gleich 38 Punkte. Um das auszugleichen, brauchst du eine 98 statt einer 60.</p>
<p><b>Was folgt daraus fürs Training?</b> Zähle nicht nur Punkte, sondern auch die schwachen Aufnahmen. Viele Spieler merken erst beim Zählen, dass sie pro Einheit drei oder vier Aufnahmen unter 30 werfen, fast immer nach demselben Muster.</p>
<p>Der Trainer und frühere Profi Paul Nicholson warnt außerdem davor, im Training dem Average hinterherzujagen. Er beschreibt, dass Spieler nahe an einem Meilenstein verkrampfen. Sinnvoller sind <b>Prozessziele</b>: Routine bei jeder Aufnahme, Reset nach jeder schwachen Aufnahme, ehrlich zählen. Der Average steigt dann von allein.</p>` },
        { titel: 'Die Nachbarn der 20: warum 1 und 5 so teuer sind', html: `<p>Die 20 sitzt ausgerechnet zwischen zwei der kleinsten Zahlen des Boards: links die 5, rechts die 1. Ein Dart, der seitlich nur zwei Zentimeter danebengeht, bringt statt 20 nur 5 oder 1 Punkt. In der Triple ist der Unterschied noch drastischer: T20 bringt 60, T5 nur 15 und T1 nur 3.</p>
<p>Die 19 hat ein freundlicheres Umfeld: links die 7, rechts die 3. Statistiker der Universitäten Stanford und Carnegie Mellon haben ausgerechnet, wohin man bei welcher Streuung zielen sollte. Ihr Ergebnis: Die T20-Mitte ist nur für recht präzise Spieler der beste Zielpunkt. Bei größerer Streuung liegt das rechnerische Optimum in der Gegend der T19.</p>
<p><b>Warum zielst du trotzdem auf die 20?</b> Weil der rechnerische Gewinn für Spieler auf deinem Niveau klein ist, nur wenige Punkte Average. Der Lerneffekt eines festen Hauptziels ist dagegen groß: Jede Wiederholung auf dieselbe Stelle macht deine Bewegung stabiler. Und deine Streuung wird in diesem Kurs Woche für Woche kleiner, sodass die T20 immer mehr zum richtigen Ziel wird.</p>
<p>Die 19 lernst du in zwei Tagen als bewusste Ausweichoption kennen. Für heute gilt: alles auf die 20, und jeder Dart in der 1 oder 5 ist eine Information über deine Seitenlinie.</p>` },
        { titel: 'Seitenfehler lesen: Ellenbogen, Handgelenk, Rumpf', html: `<p>Wenn deine Fehlwürfe vor allem in der 1 oder 5 landen, ist das ein Seitenfehler. Die Höhe stimmt, die Richtung nicht. Das ist eine gute Nachricht, denn Seitenfehler haben meist wenige, gut bekannte Ursachen. Die folgenden Zuordnungen gelten für Rechtshänder, für Linkshänder einfach spiegeln.</p>
<ul>
<li><b>Viele Darts in der 5 (links):</b> Häufige Ursache ist ein Rumpf, der sich beim Wurf mitdreht, oder ein Gewicht, das nicht stabil auf dem vorderen Fuß liegt. Korrektur: Rumpf ruhig halten, Gewicht bewusst nach vorn.</li>
<li><b>Viele Darts in der 1 (rechts):</b> Oft bricht der Ellenbogen nach außen aus, manchmal kombiniert mit Fehlern nach rechts unten. Korrektur: Füße und Hüfte so ausrichten, dass der Arm natürlich auf der Linie zur 20 läuft.</li>
<li><b>Mal links, mal rechts:</b> Hier ist es meist kein Richtungs-, sondern ein Release-Problem. Griffdruck und gleichmäßiges Loslassen prüfen.</li>
</ul>
<p>Diese Zuordnungen stammen aus Trainer- und Spielerwissen, nicht aus Studien. Sie nennen die häufigste Ursache, nicht die einzige. Deshalb gilt: Erst über mindestens 30 Darts ein Muster sammeln, dann genau eine Sache ändern. Mehr dazu an deinem Selbstanalyse-Tag in dieser Stufe.</p>` },
        { titel: 'Der dritte Dart und die freie Hand', html: `<p>Ein erstaunlich häufiges Muster: Die ersten beiden Darts sind ordentlich, der dritte fällt heraus. Dafür gibt es zwei typische Erklärungen aus der Trainerpraxis.</p>
<p><b>Erstens die freie Hand.</b> Solange du noch Darts in der anderen Hand hältst, ist deine Haltung stabil. Vor dem dritten Dart ist die Hand leer, und plötzlich hängt sie anders, der Oberkörper verändert sich minimal. Manche Spieler halten deshalb ihre freie Hand immer gleich, etwa locker vor dem Bauch. Andere nehmen einen vierten Dart mit an die Linie, der nur als Gewicht in der freien Hand dient.</p>
<p><b>Zweitens die Ungeduld.</b> Der dritte Dart entscheidet über die Aufnahme, und genau deshalb wird er schneller geworfen. Gerade nach zwei schwachen Darts willst du „retten“ und wirfst hastig. Das Ergebnis ist meist der Frustdart.</p>
<p><b>Die Lösung ist dieselbe Kurzroutine vor jedem Dart.</b> Ziel ansagen, Punkt, Wurf, halten. Der dritte Dart bekommt nicht weniger Zeit als der erste, aber auch nicht mehr.</p>
<p>Heute zählst du in einem eigenen Drill nur die dritten Darts. Das macht sichtbar, ob du dieses Muster hast. Viele Spieler sind überrascht, wie deutlich es ist.</p>` },
        { titel: 'Ein Blick auf die Zahlen: Wo stehst du?', html: `<p>Für Amateure gibt es wenige verlässliche Daten. Ein großer Darts-Händler nennt eine grobe Staffel: Anfänger etwa 35 bis 45 Average, Kneipenspieler 46 bis 55, starke Ligaspieler 56 bis 70. Diese Werte sind Richtwerte ohne veröffentlichte Methodik, passen aber gut zu unabhängigen Modellrechnungen.</p>
<p>Eine Modellrechnung, die diesem Kurs zugrunde liegt, verknüpft die T20-Quote mit dem Scoring-Average. Als grobe Faustformel gilt: Scoring-Average etwa 38 plus 1,75 mal deine T20-Quote in Prozent, gültig für Quoten zwischen etwa 10 und 40 Prozent. Bei 10 Prozent T20 landest du so bei etwa 55. Das ist ein Modell, kein Messwert echter Spieler.</p>
<p>Spannend ist der Blick nach oben: Selbst die besten Profis der Welt treffen die T20 laut einer wissenschaftlichen Auswertung von PDC-Daten nur mit etwa 40 Prozent pro Dart. Auch sie verfehlen also mehr als jeden zweiten Dart. Der Unterschied liegt darin, wo die Fehlwürfe landen: fast immer in der Single 20.</p>
<p><b>Für dich heißt das:</b> Dein Weg nach oben führt nicht über mehr Triples, sondern über weniger Darts in 1 und 5. Die Triples kommen dann mit.</p>` }
      ],
      fehler: [
        { bild: 'Viele Darts in der 5 (Rechtshänder)', ursache: 'Rumpf dreht beim Wurf mit oder das Gewicht liegt nicht stabil vorn.', korrektur: 'Rumpf ruhig, Gewicht bewusst auf den vorderen Fuß. Linkshänder: gleiche Ursache bei Fehlwürfen in die 1.' },
        { bild: 'Viele Darts in der 1 (Rechtshänder)', ursache: 'Ellenbogen bricht nach außen aus.', korrektur: 'Stand und Hüfte so drehen, dass der Arm ohne Ausweichen auf der Linie zur 20 läuft.' },
        { bild: 'Darts fliegen über die Double 20 hinaus', ursache: 'Zu früher Release oder zu viel Kraft.', korrektur: 'Tempo gleich lassen und den Follow-through bewusst zum Ziel zeigen lassen.' },
        { bild: 'Auf eine schwache Aufnahme folgt sofort die nächste', ursache: 'Frust überträgt sich, die Routine wird übersprungen.', korrektur: '3-R-Reset nach jeder Aufnahme unter 40: registrieren, rausatmen, Routine.' },
        { bild: 'Der dritte Dart fällt deutlich öfter heraus als die anderen', ursache: 'Freie Hand leer oder Ungeduld vor dem entscheidenden Dart.', korrektur: 'Freie Hand immer gleich halten und vor Dart drei dieselbe Kurzroutine wie vor Dart eins.' }
      ],
      merke: ['Verlässlichkeit schlägt Glanzlichter.', 'Wenige Ausreißer nach unten bedeuten einen hohen Average.', 'Der nächste Dart weiß nichts vom letzten.', 'Prozessziele vor Ergebniszielen.']
    },
    aufwaermen: { text: 'Arm und Handgelenk lockern, dann 5 Aufnahmen auf die T20 mit vollständiger Pre-Shot-Routine vor jeder Aufnahme. Noch nicht zählen.', minuten: 5 },
    drills: [
      { id: 't15-d1', titel: '60er-Jagd', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>60 oder mehr Punkten</b>. Mach zusätzlich einen kleinen Strich für jede Aufnahme unter 40.</p>
<p>Die Striche sind deine zweite Kennzahl für heute: Sie zeigen, wie viele Ausreißer nach unten du noch hast.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 60+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Gehen die 60er vor allem durch Darts in der 1 verloren (Rechtshänder), bricht der Ellenbogen nach außen aus. Oberarm ruhig halten.',
        varianten: { leichter: 'Schwelle 50 statt 60.', schwerer: 'Nur Aufnahmen mit mindestens einer Triple und 60+ zählen.' } },
      { id: 't15-d2', titel: 'Keine Ausreißer', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Nach jeder Aufnahme darunter: 3-R-Reset.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Kommt die schwache Aufnahme fast immer direkt nach einer schwachen, ist dein Reset zu kurz. Einen halben Schritt zurücktreten und neu ansetzen.',
        varianten: { leichter: 'Schwelle 30 statt 40.', schwerer: 'Schwelle 45; eine Aufnahme unter 26 löscht eine bereits gezählte.' } },
      { id: 't15-d3', titel: 'Virtueller Gegner 41+', minuten: 12, prio: 2,
        wie: `<p>Du spielst gegen einen unsichtbaren Gegner bis 10 Punkte. Wirf Aufnahmen auf die T20: Jede Aufnahme mit <b>41 oder mehr</b> bringt dir einen Punkt, jede darunter bringt ihm einen Punkt. Das Spiel endet, sobald einer 10 Punkte hat (höchstens 19 Aufnahmen).</p>
<p>Trage deine Punkte am Ende ein. 10 bedeutet: gewonnen.</p>`,
        eingabe: { typ: 'punkte', label: 'Deine Punkte bei Spielende (10 = gewonnen)', max: 10 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Verlierst du mehrere Punkte am Stück, wirfst du nach Fehlern hastiger. Nach jedem Gegnerpunkt einmal bewusst ausatmen.',
        varianten: { leichter: 'Schwelle 30 statt 41.', schwerer: 'Schwelle 60. Gewinnst du zweimal hintereinander, erhöhe die Schwelle beim nächsten Mal um 10.' } },
      { id: 't15-d4', titel: 'Die 26er-Grenze', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mehr als 25 Punkten</b>, also alles, was besser ist als die berüchtigte 26 aus 20, 5 und 1 oder schlechter.</p>
<p>Klingt leicht? Genau diese Aufnahmen kosten in echten Legs die meisten Darts.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 26+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 13, normal: 15, schwer: 17 },
        tipp: 'Kommen die 26er meist mit Darts links und rechts der 20, streust du seitlich. Kontrolliere, ob der Dart vor dem Gesicht in der Ziellinie startet.',
        varianten: { leichter: '15 Aufnahmen statt 20, Ziele um ein Viertel senken.', schwerer: 'Grenze auf 40 Punkte anheben.' } },
      { id: 't15-d5', titel: 'Konstanz-Serie', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Notiere nach jeder Aufnahme, ob sie <b>40 oder mehr</b> hatte. Am Ende zählst du deine <b>längste Serie</b> von Aufnahmen hintereinander mit 40+.</p>
<p>Serien sind härter als Summen, weil jeder Ausrutscher die Zählung auf null setzt.</p>`,
        eingabe: { typ: 'punkte', label: 'Längste Serie mit 40+ hintereinander', max: 20 },
        ziel: { leicht: 3, normal: 4, schwer: 6 },
        tipp: 'Reißt die Serie immer nach drei oder vier Aufnahmen, denkst du an die Serie statt an den nächsten Dart. Nur die aktuelle Aufnahme zählt.',
        varianten: { leichter: 'Serie mit 30+ zählen.', schwerer: 'Serie mit 50+ zählen.' } },
      { id: 't15-d6', titel: 'Nur der dritte Dart', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird ausschließlich der <b>dritte Dart</b> jeder Aufnahme: Steckt er im 20er-Segment, gibt es einen Treffer.</p>
<p>Vor dem dritten Dart bewusst die freie Hand in die gleiche Position bringen wie vor dem ersten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Dritte Darts im 20er-Segment (von 20)' },
        ziel: { leicht: 8, normal: 10, schwer: 12 },
        tipp: 'Fällt der dritte Dart oft tief, ist der Arm vom Halten schwer oder du wirfst hastig. Gleicher Takt wie bei Dart eins.',
        varianten: { leichter: 'Ein vierter Dart in der freien Hand als Gewicht.', schwerer: 'Der dritte Dart zählt nur, wenn auch die ersten beiden im Segment stecken.' } },
      { id: 't15-d7', titel: '100 Darts auf die 20', minuten: 20, prio: 3,
        wie: `<p>Der Klassiker unter den Scoring-Drills: <b>100 Darts</b> (33 Aufnahmen plus ein einzelner Dart) auf die T20. Wertung: Single 20 = 1, Double 20 = 2, Triple 20 = 3 Punkte, alles andere 0.</p>
<p>Ratgeber nennen 70 bis 80 Punkte als realistisches Startziel für Einsteiger. Nach 50 Darts eine kurze Pause von einer Minute.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 100 Darts', max: 300 },
        ziel: { leicht: 55, normal: 65, schwer: 75 },
        tipp: 'Sinkt die Trefferzahl in der zweiten Hälfte deutlich, ermüdet dein Griff. Griffdruck lockern und die Pause wirklich nehmen.',
        varianten: { leichter: '60 Darts, Ziele um 40 Prozent senken.', schwerer: 'Auf die 19 statt die 20; danach beide Werte vergleichen.' } }
    ],
    challenge: { id: 't15-c', titel: '15er-Scoring', minuten: 10,
      wie: `<p><b>15 Aufnahmen</b> auf die T20, Gesamtpunkte zählen. Kein Wechsel auf die 19 erlaubt. Vor jeder Aufnahme die volle Routine.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
      medaillen: { bronze: 560, silber: 650, gold: 740 } },
    reflexion: 'Wie viele Aufnahmen unter 40 hattest du heute, und gab es ein Muster, wann sie aufgetreten sind? War der dritte Dart dein schwächster?',
    hausaufgabe: 'Rechne für deine 15 Aufnahmen aus der Challenge den Average aus (Punkte geteilt durch 15). Rechne dann, wie hoch er gewesen wäre, wenn deine drei schwächsten Aufnahmen je 45 Punkte gehabt hätten. Der Unterschied zeigt dir, was Ausreißer kosten.'
  }
];
