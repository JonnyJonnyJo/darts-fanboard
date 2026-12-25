// Stufe 2 – Konstanz (Tage 21–40), Darts-Akademie v2/v3 (siehe docs/KURS-SPEC.md „Version 2“ und „Version 3“)
export const stufen = [
  {
    n: 2,
    name: 'Konstanz',
    ziel: 'Du wirfst mit fester Pre-Shot-Routine, gruppierst deine Darts eng im Segment, scorest im Schnitt über 40 Punkte pro Aufnahme und checkst Reste bis 60 mit klarem Plan.',
    fuer: 'Für Spieler mit sauberer Grundtechnik (3-Dart-Average etwa 25–40), die jetzt Beständigkeit, eine eigene Routine und erste Doppel-Sicherheit aufbauen wollen.',
    meilenstein: 'Mindestens 420 Punkte in 10 Aufnahmen auf die 20, Bob\'s 27 mindestens bis Runde 8 (D8) durchhalten und 301 (Double-Out) in max. 36 Darts.'
  }
];

export const tage = [
  {
    tag: 21, stufe: 2, titel: 'Gruppierung 2.0: Drei Darts, ein Segment', fokus: 'gruppierung', minuten: 45, test: false,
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
<p><b>Realistische Erwartung:</b> Auf deinem Niveau landen typischerweise 30 bis 45 Prozent der Darts im Segment. Heute misst du deinen Ausgangswert. Am Ende der Stufe vergleichst du ihn.</p>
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
      { id: 't21-d1', titel: 'Segment-Serie', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die T20. Zähle jeden Dart, der irgendwo im 20er-Segment steckt (Single, Double oder Triple).</p>
<p>Der Zielpunkt bleibt die ganze Zeit die Mitte der Triple, egal wo die vorherigen Darts stecken. Nach jeder fünften Aufnahme einmal tief ausatmen.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 21, normal: 25, schwer: 30 },
        tipp: 'Stecken Dart 2 und 3 oft direkt am ersten Dart, zielst du auf ihn statt auf deinen Punkt. Blick bewusst zurück zur Triple-Mitte.',
        varianten: { leichter: 'Zähle auch Darts, die die Drähte zur 1 oder 5 berühren und knapp daneben stecken.', schwerer: 'Nur Darts zwischen Triple- und Doppelring oder in der Triple zählen.' } },
      { id: 't21-d2', titel: 'Volle Aufnahmen', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im 20er-Segment stecken.</p>
<p>Schau dir nach jeder Aufnahme kurz an, welcher Dart „rausgefallen“ ist: der erste, der zweite oder der dritte. Notiere das mit einem Strich.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Fällt meist der dritte Dart heraus, wird dein Tempo zum Ende hin schneller. Alle drei Darts im gleichen Takt.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens 2 Darts im Segment.', schwerer: 'Volle Aufnahme zählt nur, wenn mindestens ein Dart in der Triple steckt.' } },
      { id: 't21-d3', titel: 'Gruppierung auf die große 19', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf das große Single-Feld der 19 (zwischen Triple- und Doppelring). Zähle alle Darts im 19er-Segment.</p>
<p>Ein neues Ziel zeigt dir, ob deine Gruppe wirklich aus der Bewegung kommt oder nur aus Gewohnheit an der 20 klebt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: 'Fallen die Darts oft in die 7 oder 3, richtest du nur den Arm statt die Schulter aus. Oberkörper minimal mitdrehen, Füße bleiben stehen.',
        varianten: { leichter: '10 Aufnahmen statt 15, dafür zählt das ganze Segment inklusive Triple und Double.', schwerer: 'Auf die T19 zielen und nur Darts im Segment oberhalb der Triple-Unterkante zählen.' } },
      { id: 't21-d4', titel: '60 Darts mit Gewichtung', minuten: 12, prio: 2,
        wie: `<p><b>60 Darts (20 Aufnahmen)</b> auf die T20. Wertung: Single 20 = 1 Punkt, Double 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere = 0.</p>
<p>Dieses Format belohnt Konstanz im Segment stärker als Glückstreffer. Es ist eine verkürzte Form des bekannten Drills „100 Darts auf eine Zahl“.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 60 Darts', max: 180 },
        ziel: { leicht: 22, normal: 27, schwer: 33 },
        tipp: 'Viele Darts über der Double 20? Dann lässt du zu früh los oder wirfst zu hart. Tempo gleich lassen, Release minimal später.',
        varianten: { leichter: '45 Darts, Ziele um ein Viertel senken.', schwerer: 'Volle 100 Darts; Richtwert für Stufe 2: etwa 50 bis 60 Punkte.' } },
      { id: 't21-d5', titel: 'Bull-Gruppierung', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf das Bull. Gezählt wird jeder Dart im Single-Bull (25) oder Bullseye (50).</p>
<p>Das Bull liegt in der Mitte, Fehler in jede Richtung sind gleich gut zu sehen. Darum zeigt es deine Gesamtstreuung besonders ehrlich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im Bull, 25 oder 50 (von 45)' },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: 'Gehen die Fehlwürfe vor allem nach unten, sackt der Ellenbogen ab. Hand nach dem Release zum Ziel zeigen lassen.',
        varianten: { leichter: 'Zähle auch Darts, die den Bull-Draht berühren und in den Ring der umliegenden Segmente fallen.', schwerer: 'Nur das Bullseye (50) zählt.' } },
      { id: 't21-d6', titel: 'Wechsel-Gruppen 20 und 19', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> im Wechsel: Aufnahme 1 auf die T20, Aufnahme 2 auf die T19, und so weiter. Zähle alle Darts im jeweils richtigen Segment.</p>
<p>Vor jedem Zielwechsel die komplette Ausrichtung neu einnehmen: Schulter, Blick, Ansatzpunkt.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im richtigen Segment (von 60)' },
        ziel: { leicht: 20, normal: 24, schwer: 29 },
        tipp: 'Leidet die 19 mehr als die 20, nimmst du dir nach dem Wechsel zu wenig Zeit. Ein Atemzug mehr vor dem ersten Dart auf die 19.',
        varianten: { leichter: 'Wechsel erst nach jeweils 2 Aufnahmen.', schwerer: 'Wechsel innerhalb der Aufnahme: Dart 1 auf die 20, Dart 2 auf die 19, Dart 3 auf die 20.' } },
      { id: 't21-d7', titel: 'Ansatzpunkt-Check mit Video', minuten: 10, prio: 3,
        wie: `<p>Stell dein Handy seitlich auf (etwa auf Schulterhöhe) und filme <b>5 Aufnahmen</b> auf die T20. Schau dir das Video an: Startet die Hand bei allen 15 Darts am selben Punkt?</p>
<p>Wirf danach <b>10 Aufnahmen</b> mit bewusst festem Ansatzpunkt und zähle die Darts im 20er-Segment dieser 10 Aufnahmen.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Video-Check (von 30)' },
        ziel: { leicht: 10, normal: 13, schwer: 16 },
        tipp: 'Siehst du im Video, dass die Hand mal am Auge, mal an der Wange startet, wähle einen Punkt und lege ihn mit einem Wort fest, etwa „Auge“.',
        varianten: { leichter: 'Ohne Video: Partner schaut von der Seite und gibt nach jeder Aufnahme ein kurzes Zeichen.', schwerer: 'Video auch für die 10 Messaufnahmen und danach vergleichen.' } }
    ],
    challenge: { id: 't21-c', titel: 'Konstanz-Bucket', minuten: 8,
      wie: `<p><b>10 Aufnahmen</b> auf die T20, Punkte zählen. Für jede volle Aufnahme (alle 3 Darts im 20er-Segment) gibt es <b>20 Bonuspunkte</b>.</p>
<p>So zählt nicht nur die Höhe, sondern auch die Verlässlichkeit deiner Gruppe.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 2000 },
      medaillen: { bronze: 270, silber: 330, gold: 400 } },
    reflexion: 'War deine Gruppe heute eher breit oder eher verschoben? Und wann hast du gemerkt, dass du den Zielpunkt unbewusst verschoben hast?',
    hausaufgabe: 'Ohne Board: Stell dich vor einen Spiegel und führe 20 langsame Leerwürfe aus. Achte nur darauf, dass die Hand jedes Mal am selben Punkt vor dem Gesicht startet. Formuliere deinen Ansatzpunkt in drei Wörtern.'
  },
  {
    tag: 22, stufe: 2, titel: 'Deine Pre-Shot-Routine', fokus: 'mental', minuten: 45, test: false,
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
      { id: 't22-d1', titel: 'Routine einschleifen', minuten: 10, prio: 1,
        wie: `<p>Schreib deine Routine in höchstens sechs Stichworten auf einen Zettel und leg ihn neben das Board. Wirf dann <b>15 Aufnahmen (45 Darts)</b> auf die T20, jede mit der vollständigen Routine.</p>
<p>Zähle alle Darts im 20er-Segment. Das Ergebnis ist zweitrangig, der saubere Ablauf zählt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Routine (von 45)' },
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: 'Vergisst du Schritte, ist die Routine zu lang. Streiche den unwichtigsten Schritt, bis sie in fünf bis acht Sekunden passt.',
        varianten: { leichter: '10 Aufnahmen, Zettel bleibt sichtbar.', schwerer: 'Nach Aufnahme 10 den Zettel umdrehen und auswendig weiterwerfen.' } },
      { id: 't22-d2', titel: 'Laut gesprochen', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Sprich jeden Schritt deiner Routine halblaut aus, etwa „Fuß, aus, T20, Punkt, wirf“. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>.</p>
<p>Lautes Sprechen macht sichtbar, ob die Reihenfolge wirklich jedes Mal gleich ist.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Stolperst du immer an derselben Stelle, ist der Schritt überflüssig oder an der falschen Position.',
        varianten: { leichter: 'Nur das Schlüsselwort laut sprechen.', schwerer: 'Gezählt wird nur, wenn die Aufnahme 40+ hat und du jeden Schritt korrekt gesprochen hast.' } },
      { id: 't22-d3', titel: 'Routine auf dem Doppel', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16. Vor jeder Aufnahme die volle Routine, zwischen den Darts die Kurzform „Punkt, Wurf, halten“. Zähle alle Treffer im Doppel.</p>
<p>Achte besonders darauf, dass du vor dem Doppel nicht länger zögerst als vor der T20.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Landen die Darts innen in der Single 16, zielst du zu vorsichtig. Die Mitte des Doppelfeldes anvisieren, nicht den inneren Draht.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp am Doppel vorbei aus dem Zahlenring fallen.', schwerer: 'D8 statt D16; dort ist der Winkel ungewohnter.' } },
      { id: 't22-d4', titel: 'Routine-Stoppuhr', minuten: 10, prio: 2,
        wie: `<p>Filme <b>15 Aufnahmen</b> auf die T20 von der Seite. Stoppe danach im Video für jede Aufnahme die Zeit vom Fuß an der Marke bis zum ersten Dart.</p>
<p>Lege dein Zeitfenster fest (zum Beispiel 5 bis 8 Sekunden) und zähle, wie viele Aufnahmen darin liegen.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen im eigenen Zeitfenster (von 15)', max: 15 },
        ziel: { leicht: 8, normal: 11, schwer: 13 },
        tipp: 'Schwanken die Zeiten stark, ist meist der Atem-Schritt unklar. Lege fest: genau ein Ausatmen, nicht „bis ich ruhig bin“.',
        varianten: { leichter: 'Ohne Video: ein Partner zählt laut die Sekunden mit.', schwerer: 'Zeitfenster auf 2 Sekunden Breite verkleinern, etwa 5 bis 7 Sekunden.' } },
      { id: 't22-d5', titel: 'Routine unter Störung', minuten: 12, prio: 3,
        wie: `<p>Schalte Musik oder den Fernseher ein, ruhig etwas lauter. Wirf <b>20 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Zähle die Gesamtpunkte.</p>
<p>Ziel ist nicht, die Störung auszublenden, sondern trotz ihr bei deinem Ablauf zu bleiben.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
        ziel: { leicht: 560, normal: 650, schwer: 760 },
        tipp: 'Wirst du mit Musik schneller, passt du dich dem Takt an. Bleib bei deinem eigenen Tempo, nicht beim Takt des Liedes.',
        varianten: { leichter: 'Leise Hintergrundmusik statt Fernseher.', schwerer: 'Jemand redet dich während der Aufnahmen an, ohne dich zu berühren.' } },
      { id: 't22-d6', titel: 'Reset-Drill', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Nach jeder Aufnahme unter 40 Punkten führst du bewusst den 3-R-Reset aus: Lage benennen, lang ausatmen, Routine von vorn. Zähle alle Aufnahmen mit <b>40 oder mehr</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Folgen schwache Aufnahmen meist direkt aufeinander, ist der Reset zu kurz. Tritt dabei einen halben Schritt von der Linie zurück.',
        varianten: { leichter: 'Reset nach jeder Aufnahme unter 26.', schwerer: 'Reset nach jeder Aufnahme unter 60, Zählung ab 60 Punkten.' } },
      { id: 't22-d7', titel: 'Kurzroutine beim Zielwechsel', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b>: Dart 1 auf die große 20, Dart 2 auf die große 19, Dart 3 auf die große 18. Vor jedem Dart die Kurzroutine „Ziel ansagen, Punkt, Wurf, halten“. Zähle alle Darts im richtigen Segment.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im jeweils richtigen Segment (von 60)' },
        ziel: { leicht: 20, normal: 25, schwer: 30 },
        tipp: 'Leidet vor allem die 18, drehst du nach der 19 nicht vollständig zurück. Ziel ansagen, Blick ganz neu setzen.',
        varianten: { leichter: 'Zwei Darts auf dieselbe Zahl, erst der dritte wechselt.', schwerer: 'Triples statt große Singles, gezählt wird weiterhin das Segment.' } }
    ],
    challenge: { id: 't22-c', titel: 'Routine-Dutzend', minuten: 8,
      wie: `<p><b>12 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Gesamtpunkte zählen.</p>
<p>Strenge Regel: Hast du die Routine vor einer Aufnahme ausgelassen oder abgekürzt, zählt diese Aufnahme <b>0 Punkte</b>. Sei ehrlich zu dir.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 330, silber: 390, gold: 460 } },
    reflexion: 'Welcher Schritt deiner Routine beruhigt dich am meisten, und welcher fühlt sich noch fremd an? Welches Schlüsselwort hast du gewählt?',
    hausaufgabe: 'Schreib deine Routine sauber auf eine Karteikarte und kleb sie neben das Board. Spiel sie heute Abend dreimal im Kopf durch, mit geschlossenen Augen, vom Fuß an der Marke bis zum Dart im Board.'
  },
  {
    tag: 23, stufe: 2, titel: 'Zwei von drei: Wiederholbarkeit messen', fokus: 'gruppierung', minuten: 45, test: false,
    lektion: {
      html: `<p>Gestern hast du deine Pre-Shot-Routine gebaut. Heute verbindest du sie mit dem Thema vom ersten Tag dieser Stufe, der engen Gruppe. Denn eine Routine ist kein Selbstzweck: Sie soll dafür sorgen, dass du <b>dieselbe Bewegung immer wieder</b> abrufen kannst. Ob das klappt, zeigt dir eine neue Kennzahl: <b>zwei von drei</b>.</p>
<p><b>Was „zwei von drei“ bedeutet:</b> Eine Aufnahme zählt, wenn mindestens zwei ihrer drei Darts im Zielsegment stecken. Das liegt genau zwischen den beiden Maßstäben, die du schon kennst. Der einzelne Segment-Treffer ist großzügig, die volle Aufnahme mit allen drei Darts ist auf deinem Niveau noch selten. Zwei von drei ist streng genug, um Wiederholbarkeit zu zeigen, und oft genug erreichbar, um dich zu motivieren.</p>
<p><b>Warum Wiederholbarkeit das eigentliche Ziel ist:</b> Es gibt keine einzig richtige Wurftechnik. In einer Studie mit acht erfahrenen Spielern erreichten die Werfer ihre Genauigkeit auf unterschiedlichen Wegen. Was gute Werfer verbindet, ist nicht eine bestimmte Form, sondern dass sie ihre eigene Form Wurf für Wurf gleich ausführen. Genau daran arbeitest du in dieser Stufe.</p>
<p><b>Heute neu: Konstanz über mehrere Ziele.</b> Bisher hast du vor allem auf die 20 geworfen. Heute kommen zwei Übungen dazu, die dich über mehrere Zahlen führen: eine Kurs-Fassung der A1-Routine mit den Zahlen 20 bis 15 und dem Bull und eine Serie einmal rund ums Board. Wer nur auf der 20 gleich wirft, hat eine Gewohnheit. Wer auf mehreren Zielen gleich wirft, hat eine Bewegung.</p>
<p><b>Die Routine als Messinstrument:</b> In einem Drill bewertest du nach jeder Aufnahme selbst, wie sauber deine Routine war, auf einer Skala von 1 bis 10. Das klingt ungewohnt, macht aber einen Zusammenhang sichtbar: Viele Spieler stellen fest, dass ihre schwächsten Aufnahmen genau die sind, bei denen die Routine schlampig oder hastig war.</p>
<p><b>Realistische Erwartung:</b> Auf deinem Niveau schafft etwa jede vierte bis jede dritte Aufnahme zwei von drei Darts im 20er-Segment. Das ist ein guter Ausgangswert. Morgen geht es um verlässliches Scoring und um Ausreißer nach unten. Je öfter du heute zwei von drei schaffst, desto seltener fallen dir morgen ganze Aufnahmen weg.</p>`,
      vertiefung: [
        { titel: 'Rechnen mit zwei von drei: kleine Schritte, große Wirkung', html: `<p>Die Kennzahl „zwei von drei“ hat eine schöne Eigenschaft: Sie reagiert stark auf kleine Verbesserungen. Das lässt sich mit einfacher Wahrscheinlichkeitsrechnung zeigen.</p>
<p>Angenommen, jeder deiner Darts landet mit einer bestimmten Quote im 20er-Segment, unabhängig von den anderen. Dann gilt grob:</p>
<ul>
<li>Bei <b>30 Prozent</b> pro Dart schaffen etwa 22 Prozent der Aufnahmen zwei von drei.</li>
<li>Bei <b>40 Prozent</b> pro Dart sind es schon etwa 35 Prozent.</li>
<li>Bei <b>50 Prozent</b> pro Dart ist es genau jede zweite Aufnahme.</li>
</ul>
<p>Zehn Prozentpunkte mehr im Segment bringen dir also deutlich mehr gute Aufnahmen, nicht nur ein paar mehr Treffer. Genau deshalb fühlt sich Fortschritt beim Darts manchmal sprunghaft an: Eine leicht engere Gruppe verwandelt viele mittelmäßige Aufnahmen auf einen Schlag in ordentliche.</p>
<p>Die Rechnung ist natürlich vereinfacht. In Wirklichkeit hängen die Darts einer Aufnahme zusammen. Wer beim ersten Dart verkrampft, verkrampft oft auch beim zweiten. Das spricht aber eher für die Routine: Sie sorgt dafür, dass jeder Dart unter denselben Bedingungen startet.</p>
<p><b>Für dein Training heißt das:</b> Schau nicht nur auf die Zahl der Segment-Treffer, sondern zähle bewusst die Aufnahmen mit zwei von drei. Diese Zahl steigt schneller, und sie zeigt dir, ob deine Bewegung wirklich stabiler wird.</p>` },
        { titel: 'Was Profis und Amateure in der Bewegung unterscheidet', html: `<p>Darts ist sportwissenschaftlich wenig erforscht, aber zur Frage, was Könner auszeichnet, gibt es einige interessante Hinweise.</p>
<p>In einer Studie mit geübten und weniger geübten Spielern waren die Geübten nicht nur genauer, sondern auch deutlich konstanter. Das klingt selbstverständlich, ist aber sauber gemessen worden. Eine sehr kleine Bewegungsanalyse mit sieben Teilnehmenden, bisher nur als Vorabveröffentlichung erschienen, beschreibt außerdem, dass der Profi kompaktere und besser wiederholbare Bewegungsbahnen zeigte, während die Amateure stärker in Schwungweite und Koordination schwankten. Das ist ein Hinweis, kein gesicherter Befund.</p>
<p>Wichtig ist, was die Forschung <b>nicht</b> zeigt: dass es eine richtige Technik gibt, die alle kopieren sollten. Die erwähnte Studie mit acht erfahrenen Spielern fand im Gegenteil verschiedene Lösungen für dasselbe Ziel.</p>
<p><b>Was folgt daraus für dich?</b></p>
<ul>
<li>Kopiere nicht blind den Wurf eines Profis aus dem Fernsehen. Was bei ihm funktioniert, passt vielleicht nicht zu deinem Körper.</li>
<li>Miss deine Wiederholbarkeit, etwa mit „zwei von drei“. Steigt sie, bist du auf dem richtigen Weg, auch wenn dein Wurf anders aussieht als bei anderen.</li>
<li>Ändere deine Technik nur, wenn ein Muster es verlangt, und dann immer nur eine Sache.</li>
</ul>
<p>Das ist auch eine entspannende Botschaft: Du musst nicht perfekt werfen. Du musst deinen eigenen Wurf nur immer gleich werfen.</p>` },
        { titel: 'Die A1-Routine: Herkunft und Kurs-Fassung', html: `<p>Die A1-Routine wird dem Amerikaner George Silberzahn zugeschrieben und stammt aus seinem Buch „Darts – Beginning to End“. Die Trainingsplattform GoDartsPro beschreibt sie so: Geworfen wird auf die Zahlen 20, 19, 18, 17, 16, 15 und das Bull. Eine Aufnahme bringt eine „Marke“, wenn mindestens zwei der drei Darts die Zahl treffen. Ziel sind fünf Marken pro Zahl. Gelingt eine Aufnahme nicht, geht es zur nächsten Zahl, und man zählt, wie viele Durchgänge man insgesamt braucht.</p>
<p>Es gibt mindestens eine zweite Fassung mit den Zahlen 20 bis 13 und Zeitmessung. Die Details unterscheiden sich also je nach Quelle.</p>
<p><b>Die Kurs-Fassung für Stufe 2</b> ist bewusst einfacher: Du wirfst drei feste Runden über 20, 19, 18, 17, 16, 15 und Bull, also 21 Aufnahmen. Jede Aufnahme mit mindestens zwei Darts im Segment (beim Bull: 25 oder 50) ist eine Marke. Gezählt wird die Summe der Marken. So bleibt die Übung in einer festen Zeit, und du kannst deinen Wert später vergleichen.</p>
<p><b>Warum gerade diese Zahlen?</b> 20, 19 und 18 sind die Scoring-Ziele, die du in dieser Stufe noch genauer kennenlernst. 17, 16 und 15 liegen unten und fordern eine andere Ausrichtung. Das Bull ist der ehrlichste Streuungstest. Zusammen bilden sie einen kleinen Rundgang über die wichtigsten Bereiche des Boards.</p>
<p>Notiere bei jeder Zahl, wie viele Marken du geholt hast. Liegt eine Zahl deutlich unter den anderen, hast du einen Kandidaten für zusätzliche Darts am Ende deiner Einheit.</p>` },
        { titel: 'Seriell üben: der Schritt zwischen Wiederholen und Wechseln', html: `<p>In den ersten Tagen dieser Stufe hast du viel geblockt geübt: viele Darts auf dasselbe Ziel. Später im Kurs kommen zufällige Zielwechsel und Spielsituationen. Dazwischen liegt ein Schritt, den die Lernforschung als <b>serielles Üben</b> beschreibt: Die Ziele wechseln, aber in einer festen, bekannten Reihenfolge.</p>
<p>Der Gedanke dahinter: Geblocktes Üben bringt schnelle Fortschritte im Training. Wechselndes Üben fühlt sich zäher an, führt aber oft zu besserem Behalten und besserer Übertragung auf neue Situationen. Für Einsteiger ist zu viel Abwechslung allerdings oft überfordernd, und im Sport ist die Befundlage gemischt. Empfohlen wird deshalb ein schrittweiser Übergang, sobald die Grundbewegung steht.</p>
<p>Die A1-Routine und die Count-Up-Serie sind genau solche seriellen Übungen. Du weißt immer, welches Ziel als Nächstes kommt, musst dich aber bei jedem Wechsel neu ausrichten.</p>
<p><b>Die Count-Up-Serie in der Kurs-Fassung:</b> Du gehst die Zahlen 1 bis 20 der Reihe nach durch, eine Aufnahme pro Zahl. Steckt mindestens ein Dart im richtigen Segment, wächst deine Serie um eins. Ist kein Dart drin, fällt die Serie auf null, und du machst mit der nächsten Zahl weiter. Gezählt wird die längste Serie. Die Idee eines solchen Serien-Spiels findet sich bei GoDartsPro, die genaue Zählweise legt der Kurs selbst fest.</p>
<p>Serien haben einen eigenen Reiz: Je länger sie laufen, desto mehr Druck entsteht. Das ist ein guter Vorgeschmack auf Spielsituationen.</p>` },
        { titel: 'Die Routine-Note: ehrlich mit dir selbst', html: `<p>Die Routine-Note ist eine Kurs-Idee, kein wissenschaftlich getestetes Verfahren. Sie baut auf etwas Belegtem auf: Eine große Auswertung vieler Studien zeigt, dass Sportler mit einer festen Routine im Schnitt besser abschneiden. Die Routine wirkt aber nur, wenn sie wirklich jedes Mal gleich abläuft. Genau das prüfst du mit der Note.</p>
<p><b>So vergibst du die Note:</b></p>
<ul>
<li><b>9 bis 10:</b> alle Schritte in der richtigen Reihenfolge, gleiche Länge wie sonst, kein Zögern, Blick bleibt bis zum Ende am Ziel.</li>
<li><b>6 bis 8:</b> Ablauf vollständig, aber ein Schritt war unruhig, etwa ein zu kurzes Ausatmen oder ein flüchtiger Blick.</li>
<li><b>unter 6:</b> Schritte ausgelassen, deutlich länger oder kürzer als sonst, abgesetzt oder einfach losgeworfen.</li>
</ul>
<p>Wichtig: Die Note bewertet den Ablauf, nicht das Ergebnis. Eine Aufnahme mit 26 Punkten kann eine 10 bekommen, eine mit 100 Punkten eine 4. Wer das trennt, lernt, auf das zu achten, was er selbst steuern kann.</p>
<p>Nach 15 Aufnahmen vergleichst du: Wie viele Punkte hattest du im Schnitt bei Noten von 8 und mehr, wie viele bei den niedrigeren Noten? Viele Spieler sehen dabei zum ersten Mal schwarz auf weiß, was ihnen eine saubere Routine bringt. Und wer merkt, dass die Noten gegen Ende einer Einheit fallen, hat einen klaren Hinweis auf nachlassende Konzentration.</p>` }
      ],
      fehler: [
        { bild: 'Zwei Darts sitzen im Segment, der dritte springt fast immer heraus', ursache: 'Vor dem dritten Dart fehlt die Kurzroutine, oder du wirfst ihn hastig, um die Aufnahme „fertig“ zu machen.', korrektur: 'Vor jedem Dart dieselbe Kurzroutine: Punkt, Wurf, halten. Der dritte Dart bekommt genauso viel Zeit wie der erste.' },
        { bild: 'Auf der 20 klappt es, auf der 17 und 16 bricht die Quote ein', ursache: 'Bei tiefen Zielen wird nur der Arm umgelenkt, Schulter und Ansatzpunkt bleiben bei der 20.', korrektur: 'Füße bleiben stehen, der Oberkörper richtet sich minimal neu aus, der Ansatzpunkt wandert etwas tiefer.' },
        { bild: 'Die Routine-Note ist fast immer 10, die Ergebnisse schwanken aber stark', ursache: 'Die Bewertung ist zu großzügig und ohne feste Kriterien.', korrektur: 'Nach den Kriterien aus der Vertiefung bewerten. Eine 10 gibt es nur ohne jedes Zögern und bei gleicher Länge.' },
        { bild: 'In der A1-Routine bringt das Bull nie eine Marke', ursache: 'Der Blick ruht auf dem ganzen Zentrum statt auf einem Punkt.', korrektur: 'Blick auf die Mitte des Bullseye einrasten. Eine Marke am Bull ist auf diesem Niveau ein Bonus, kein Muss.' },
        { bild: 'Die Count-Up-Serie reißt immer an derselben Zahl', ursache: 'Eine Problemzahl, deren Winkel dir noch fremd ist.', korrektur: 'Zahl notieren und am Ende der Einheit 9 Extra-Darts darauf werfen.' }
      ],
      merke: ['Zwei von drei zeigt, ob deine Bewegung wiederholbar ist.', 'Füße bleiben, Oberkörper und Blick richten sich auf jedes Ziel neu aus.', 'Die Routine-Note bewertet den Ablauf, nicht das Ergebnis.', 'Ein paar Prozent mehr im Segment bringen viele zusätzliche gute Aufnahmen.']
    },
    aufwaermen: { text: 'Schultern und Handgelenke lockern, dann 5 Aufnahmen auf die große 20 mit vollständiger Pre-Shot-Routine. Danach je eine Aufnahme auf die 19, 18 und 17, damit du die Ausrichtung auf tiefere Ziele schon gespürt hast.', minuten: 5 },
    drills: [
      { id: 't23-d1', titel: 'Zwei-von-drei-Serie', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die T20, jede mit deiner vollständigen Routine. Gezählt wird jede Aufnahme, in der <b>mindestens zwei Darts</b> im 20er-Segment stecken (Single, Double oder Triple).</p>
<p>Mach nach jeder Aufnahme einen Strich in eine von zwei Spalten: „zwei von drei“ oder „nicht“. So siehst du am Ende auch, ob die guten Aufnahmen gehäuft kamen.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit mindestens 2 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Kommen die guten Aufnahmen vor allem am Anfang, lässt deine Konzentration nach. Nach Aufnahme 10 kurz absetzen und die Routine bewusst neu starten.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Gezählt wird nur, wenn zusätzlich mindestens ein Dart oberhalb der Triple-Unterkante steckt.' } },
      { id: 't23-d2', titel: 'A1-Routine (Kurs-Fassung)', minuten: 12, prio: 2,
        wie: `<p>Drei Runden über die Zahlen <b>20, 19, 18, 17, 16, 15 und Bull</b>, eine Aufnahme pro Ziel, insgesamt <b>21 Aufnahmen</b>. Eine Aufnahme bringt eine <b>Marke</b>, wenn mindestens zwei Darts im Segment der Zahl stecken. Beim Bull zählen Single-Bull (25) und Bullseye (50).</p>
<p>Notiere die Marken pro Zahl. Gezählt wird die Summe aller Marken.</p>`,
        eingabe: { typ: 'punkte', label: 'Marken in 21 Aufnahmen', max: 21 },
        ziel: { leicht: 5, normal: 6, schwer: 8 },
        tipp: 'Holst du auf 17 und 16 kaum Marken, drehst du den Oberkörper zu wenig mit. Füße bleiben, Schulter zeigt auf das neue Ziel.',
        varianten: { leichter: 'Nur 20, 19, 18 und Bull, dafür vier Runden (16 Aufnahmen).', schwerer: 'Auf die Triples zielen und eine Marke nur zählen, wenn einer der beiden Darts in der Triple oder im Single-Feld oberhalb steckt.' } },
      { id: 't23-d3', titel: 'Count-Up-Serie rund ums Board', minuten: 10, prio: 2,
        wie: `<p>Eine Aufnahme pro Zahl, der Reihe nach von <b>1 bis 20</b>, Ziel ist jeweils das große Single-Feld. Steckt mindestens ein Dart im richtigen Segment, wächst deine Serie um eins. Ohne Treffer fällt sie auf null, und es geht mit der nächsten Zahl weiter.</p>
<p>Eingetragen wird deine <b>längste Serie</b> in diesen 20 Aufnahmen.</p>`,
        eingabe: { typ: 'punkte', label: 'Längste Serie in 20 Aufnahmen', max: 20 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Reißt die Serie meist bei Zahlen unten am Board (3, 17, 19), setzt du dort zu hoch an. Ansatzpunkt etwas tiefer, Tempo gleich.',
        varianten: { leichter: 'Zwei Aufnahmen pro Zahl erlaubt, erst die zweite ohne Treffer beendet die Serie.', schwerer: 'Die Serie wächst nur, wenn mindestens zwei Darts im Segment stecken.' } },
      { id: 't23-d4', titel: 'Routine-Note', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gib dir nach jeder Aufnahme eine Note von 1 bis 10 dafür, wie sauber deine Routine war, und notiere daneben die Punkte. Bewertet wird der Ablauf, nicht das Ergebnis.</p>
<p>Eingetragen wird die Zahl der Aufnahmen mit einer Routine-Note von <b>8 oder mehr</b>. Vergleiche danach den Punkteschnitt der Aufnahmen mit hoher und mit niedriger Note.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit Routine-Note 8+ (von 15)', max: 15 },
        ziel: { leicht: 8, normal: 10, schwer: 12 },
        tipp: 'Sinken die Noten gegen Ende, ermüdet deine Konzentration. Eine kurze Reset-Pause einlegen, bevor die Routine schlampig wird.',
        varianten: { leichter: 'Nur ja oder nein notieren: Routine vollständig oder nicht.', schwerer: 'Note nach jedem einzelnen Dart, gezählt werden Aufnahmen mit drei Noten von 8 oder mehr.' } },
      { id: 't23-d5', titel: 'PAW: Punkte rund ums Board', minuten: 12, prio: 3,
        wie: `<p>Je <b>3 Darts</b> auf die Triple jeder Zahl von 1 bis 20, insgesamt 60 Darts. Wertung: Single = 1, Double = 2, Triple = 3 Punkte, nur die Zielzahl zählt. Notiere Singles, Doubles und Triples getrennt.</p>
<p>Die getrennte Liste zeigt dir, ob deine Darts eher zu tief (viele Singles im inneren Feld) oder zu hoch (viele Doubles) landen.</p>`,
        eingabe: { typ: 'punkte', label: 'Punkte nach 60 Darts (Single 1, Double 2, Triple 3)', max: 180 },
        ziel: { leicht: 24, normal: 28, schwer: 34 },
        tipp: 'Sammelst du auf vielen Zahlen auffällig viele Doubles, wirfst du zu hoch. Tempo gleich lassen und den Follow-through zum Ziel zeigen lassen.',
        varianten: { leichter: 'Nur die Zahlen 11 bis 20, 30 Darts, Ziele halbieren.', schwerer: 'Rückwärts von 20 nach 1 und nur Triple und Double werten.' } },
      { id: 't23-d6', titel: 'Zwei von drei auf die 19', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T19. Gezählt wird jede Aufnahme mit mindestens zwei Darts im 19er-Segment.</p>
<p>Die 19 wird in dieser Stufe dein zweites Scoring-Ziel. Heute schaust du, ob deine Wiederholbarkeit auch dort hält.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit mindestens 2 Darts im 19er-Segment (von 15)', max: 15 },
        ziel: { leicht: 3, normal: 4, schwer: 6 },
        tipp: 'Fallen die Darts oft in die 7 oder 3, zeigt deine Schulter noch zur 20. Oberkörper minimal mitdrehen, Füße bleiben stehen.',
        varianten: { leichter: 'Auf das große Single-Feld der 19 zielen statt auf die Triple.', schwerer: '20 Aufnahmen, abwechselnd T20 und T19, gezählt in beiden Segmenten.' } },
      { id: 't23-d7', titel: 'Score-Training mit Routine', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Notiere jede Aufnahme und zähle am Ende die Gesamtpunkte. Rechne deinen Average aus: Gesamtpunkte geteilt durch 20.</p>
<p>Markiere zusätzlich die Aufnahmen mit zwei von drei Darts im Segment und schau, wie viele Punkte sie im Schnitt gebracht haben.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
        ziel: { leicht: 590, normal: 680, schwer: 780 },
        tipp: 'Bleiben die Punkte trotz vieler Segment-Treffer niedrig, stecken die Darts oft in der Single unter der Triple. Gleiches Tempo, Blickpunkt in die Mitte der Triple.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: '30 Aufnahmen; Ziel ist ein Average von mindestens 40.' } }
    ],
    challenge: { id: 't23-c', titel: 'Zwei-von-drei-Bucket', minuten: 10,
      wie: `<p><b>10 Aufnahmen</b> auf die T20 mit vollständiger Routine, Punkte zählen. Für jede Aufnahme mit mindestens zwei Darts im 20er-Segment gibt es <b>10 Bonuspunkte</b>.</p>
<p>So zählt die Höhe deiner Aufnahmen und ihre Wiederholbarkeit.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 1900 },
      medaillen: { bronze: 320, silber: 380, gold: 450 } },
    reflexion: 'Bei welchen Zielen war deine Wiederholbarkeit am höchsten, bei welchen am niedrigsten? Gab es einen Zusammenhang zwischen deiner Routine-Note und deinen Punkten?',
    hausaufgabe: 'Schreib die Kriterien für eine Routine-Note von 10 in einem Satz auf deine Routine-Karte. Lies sie vor der nächsten Einheit einmal laut, bevor du den ersten Dart wirfst.'
  },
  {
    tag: 24, stufe: 2, titel: 'Konstant 60 und mehr', fokus: 'scoring', minuten: 45, test: false,
    lektion: {
      html: `<p>Eine 60er-Aufnahme, also mindestens drei Single 20 oder eine Triple mit etwas Rest, ist die Grundwährung im Darts. Wer verlässlich um die 60 wirft, spielt einen Average, mit dem man im Freizeitbereich viele Legs gewinnt. Heute trainierst du genau das: <b>keine Glanzlichter, sondern Verlässlichkeit.</b></p>
<p><b>Warum der Mindestscore wichtiger ist als der Höchstscore:</b> Eine Aufnahme mit 100 und eine mit 20 ergeben im Schnitt 60. Zwei Aufnahmen mit je 60 ergeben ebenfalls 60, aber ohne das Risiko des Absturzes. Gute Spieler unterscheiden sich weniger durch ihre besten Aufnahmen als durch <b>wenige Ausreißer nach unten</b>.</p>
<p><b>Die teuersten Fehler beim Scoring:</b></p>
<ul>
<li><b>Darts in der 1 oder 5:</b> Jeder kostet 15 bis 19 Punkte gegenüber einer Single 20. Meist steckt ein Richtungsfehler dahinter, oft aus Ellenbogen oder Handgelenk.</li>
<li><b>Darts über der Double 20:</b> Sie zählen null. Oft lässt du zu früh los oder wirfst zu hart.</li>
<li><b>Der Frustdart:</b> Nach zwei schwachen Darts wird der dritte hastig geworfen. Genau hier hilft deine Pre-Shot-Routine aus Tag 22.</li>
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
<p>Die 19 lernst du in drei Tagen als bewusste Ausweichoption kennen. Für heute gilt: alles auf die 20, und jeder Dart in der 1 oder 5 ist eine Information über deine Seitenlinie.</p>` },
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
      { id: 't24-d1', titel: '60er-Jagd', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>60 oder mehr Punkten</b>. Mach zusätzlich einen kleinen Strich für jede Aufnahme unter 40.</p>
<p>Die Striche sind deine zweite Kennzahl für heute: Sie zeigen, wie viele Ausreißer nach unten du noch hast.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 60+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Gehen die 60er vor allem durch Darts in der 1 verloren (Rechtshänder), bricht der Ellenbogen nach außen aus. Oberarm ruhig halten.',
        varianten: { leichter: 'Schwelle 50 statt 60.', schwerer: 'Nur Aufnahmen mit mindestens einer Triple und 60+ zählen.' } },
      { id: 't24-d2', titel: 'Keine Ausreißer', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Nach jeder Aufnahme darunter: 3-R-Reset.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Kommt die schwache Aufnahme fast immer direkt nach einer schwachen, ist dein Reset zu kurz. Einen halben Schritt zurücktreten und neu ansetzen.',
        varianten: { leichter: 'Schwelle 30 statt 40.', schwerer: 'Schwelle 45; eine Aufnahme unter 26 löscht eine bereits gezählte.' } },
      { id: 't24-d3', titel: 'Virtueller Gegner 41+', minuten: 12, prio: 2,
        wie: `<p>Du spielst gegen einen unsichtbaren Gegner bis 10 Punkte. Wirf Aufnahmen auf die T20: Jede Aufnahme mit <b>41 oder mehr</b> bringt dir einen Punkt, jede darunter bringt ihm einen Punkt. Das Spiel endet, sobald einer 10 Punkte hat (höchstens 19 Aufnahmen).</p>
<p>Trage deine Punkte am Ende ein. 10 bedeutet: gewonnen.</p>`,
        eingabe: { typ: 'punkte', label: 'Deine Punkte bei Spielende (10 = gewonnen)', max: 10 },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Verlierst du mehrere Punkte am Stück, wirfst du nach Fehlern hastiger. Nach jedem Gegnerpunkt einmal bewusst ausatmen.',
        varianten: { leichter: 'Schwelle 30 statt 41.', schwerer: 'Schwelle 60. Gewinnst du zweimal hintereinander, erhöhe die Schwelle beim nächsten Mal um 10.' } },
      { id: 't24-d4', titel: 'Die 26er-Grenze', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 26 Punkten</b>, also mindestens so viel wie die berüchtigte 26 aus 20, 5 und 1.</p>
<p>Klingt leicht? Genau diese Aufnahmen kosten in echten Legs die meisten Darts.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 26+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 13, normal: 15, schwer: 17 },
        tipp: 'Kommen die 26er meist mit Darts links und rechts der 20, streust du seitlich. Kontrolliere, ob der Dart vor dem Gesicht in der Ziellinie startet.',
        varianten: { leichter: '15 Aufnahmen statt 20, Ziele um ein Viertel senken.', schwerer: 'Grenze auf 40 Punkte anheben.' } },
      { id: 't24-d5', titel: 'Konstanz-Serie', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Notiere nach jeder Aufnahme, ob sie <b>40 oder mehr</b> hatte. Am Ende zählst du deine <b>längste Serie</b> von Aufnahmen hintereinander mit 40+.</p>
<p>Serien sind härter als Summen, weil jeder Ausrutscher die Zählung auf null setzt.</p>`,
        eingabe: { typ: 'punkte', label: 'Längste Serie mit 40+ hintereinander', max: 20 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Reißt die Serie immer nach drei oder vier Aufnahmen, denkst du an die Serie statt an den nächsten Dart. Nur die aktuelle Aufnahme zählt.',
        varianten: { leichter: 'Serie mit 30+ zählen.', schwerer: 'Serie mit 50+ zählen.' } },
      { id: 't24-d6', titel: 'Nur der dritte Dart', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird ausschließlich der <b>dritte Dart</b> jeder Aufnahme: Steckt er im 20er-Segment, gibt es einen Treffer.</p>
<p>Vor dem dritten Dart bewusst die freie Hand in die gleiche Position bringen wie vor dem ersten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Dritte Darts im 20er-Segment (von 20)' },
        ziel: { leicht: 7, normal: 9, schwer: 11 },
        tipp: 'Fällt der dritte Dart oft tief, ist der Arm vom Halten schwer oder du wirfst hastig. Gleicher Takt wie bei Dart eins.',
        varianten: { leichter: 'Ein vierter Dart in der freien Hand als Gewicht.', schwerer: 'Der dritte Dart zählt nur, wenn auch die ersten beiden im Segment stecken.' } },
      { id: 't24-d7', titel: '100 Darts auf die 20', minuten: 20, prio: 3,
        wie: `<p>Der Klassiker unter den Scoring-Drills: <b>100 Darts</b> (33 Aufnahmen plus ein einzelner Dart) auf die T20. Wertung: Single 20 = 1, Double 20 = 2, Triple 20 = 3 Punkte, alles andere 0.</p>
<p>Ratgeber nennen 70 bis 80 Punkte als Startziel für „Anfänger“, meinen damit aber Spieler mit etwas Spielpraxis. Für dich sind in Stufe 2 rund 50 bis 65 Punkte ein guter Wert. Nach 50 Darts eine kurze Pause von einer Minute.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 100 Darts', max: 300 },
        ziel: { leicht: 48, normal: 58, schwer: 68 },
        tipp: 'Sinkt die Trefferzahl in der zweiten Hälfte deutlich, ermüdet dein Griff. Griffdruck lockern und die Pause wirklich nehmen.',
        varianten: { leichter: '60 Darts, Ziele um 40 Prozent senken.', schwerer: 'Auf die 19 statt die 20; danach beide Werte vergleichen.' } }
    ],
    challenge: { id: 't24-c', titel: '15er-Scoring', minuten: 10,
      wie: `<p><b>15 Aufnahmen</b> auf die T20, Gesamtpunkte zählen. Kein Wechsel auf die 19 erlaubt. Vor jeder Aufnahme die volle Routine.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
      medaillen: { bronze: 450, silber: 530, gold: 620 } },
    reflexion: 'Wie viele Aufnahmen unter 40 hattest du heute, und gab es ein Muster, wann sie aufgetreten sind? War der dritte Dart dein schwächster?',
    hausaufgabe: 'Rechne für deine 15 Aufnahmen aus der Challenge den Average aus (Punkte geteilt durch 15). Rechne dann, wie hoch er gewesen wäre, wenn deine drei schwächsten Aufnahmen je 45 Punkte gehabt hätten. Der Unterschied zeigt dir, was Ausreißer kosten.'
  },
  {
    tag: 25, stufe: 2, titel: 'Doubles Around the Clock', fokus: 'doppel', minuten: 45, test: false,
    lektion: {
      html: `<p>Ohne Doppel kein Leg. Und die ehrliche Wahrheit lautet: Viele Spieler mit ordentlichem Scoring verlieren ihre Spiele am Doppel. Modellrechnungen zeigen außerdem, dass Spieler auf deinem Niveau einen großen Teil ihrer Darts pro Leg nur auf das Doppel werfen. Doppeltraining lohnt sich für dich also überproportional. Ab heute bekommt es deshalb einen festen Platz in deinem Plan.</p>
<p><b>Doubles Around the Clock</b> funktioniert wie das normale Around the Clock, nur dass jede Zahl als <b>Doppel</b> getroffen werden muss: D1, D2, D3 bis D20. Weil das Doppelfeld schmal ist, dauert das spürbar länger. Darum spielst du die Challenge heute mit einem festen Dart-Budget und schaust, wie weit du kommst.</p>
<p><b>Was du dabei lernst:</b></p>
<ul>
<li>Jedes Doppel liegt in einem <b>anderen Winkel</b>. Oben (D20) wirfst du fast wie beim Scoring, nur höher. Seitlich (D6, D11) steht das Doppelfeld senkrecht. Unten (D3) ist der Winkel des Unterarms ein anderer.</li>
<li>Du lernst, wie viel <b>Platz</b> du jeweils hast. Bei seitlichen Doppeln ist ein Höhenfehler harmlos und ein Seitenfehler tödlich. Bei D20 und D3 ist es genau umgekehrt.</li>
<li>Du entdeckst Lieblings- und Problemdoppel. Das ist wertvolles Wissen für spätere Checkout-Entscheidungen.</li>
</ul>
<p><b>Zielpunkt:</b> Visiere die Mitte des Doppelfeldes an. Ein Dart, der außen vorbeigeht, kostet dich im Spiel keinen Restpunkt. Ein Dart, der nach innen in die Single fällt, verändert dagegen deinen Rest.</p>
<p><b>Ehrliche Erwartung:</b> Eine Doppelquote von 5 bis 10 Prozent pro Dart ist in Stufe 2 völlig normal. Auf einen Treffer kommen also etwa neun bis neunzehn Fehlwürfe. Wer das weiß, bleibt gelassen. Zum Vergleich: Selbst Weltklasseprofis treffen ihre Doppel laut einer Auswertung von PDC-Daten nur mit rund 40 Prozent. Auch sie verfehlen also mehr als jeden zweiten Dart.</p>
<p>Feiere jeden Treffer kurz innerlich, und behandle jeden Fehlwurf als neutrale Information. Am Ende des Tages kennst du deine drei besten und drei schwächsten Doppel. Dieses Wissen nimmst du mit in die nächsten Tage, wenn es um Bob's 27 und die ersten echten Checkouts geht.</p>`,
      vertiefung: [
        { titel: 'Die Geometrie der Doppel: breit oder hoch?', html: `<p>Der Doppelring ist an jeder Stelle des Boards nur 8 Millimeter tief. Seine Länge entlang des Rings beträgt pro Segment dagegen gut 5 Zentimeter. Das Doppelfeld ist also ein langes, sehr schmales Band.</p>
<p>Daraus folgt etwas Wichtiges: <b>Ganz oben und ganz unten</b> (D20, D3) liegt dieses Band waagerecht. Seitlich hast du dort viel Platz, aber in der Höhe nur 8 Millimeter. Jeder Höhenfehler wirft dich sofort aus dem Feld, ein Seitenfehler von zwei Zentimetern ist dagegen oft noch ein Treffer.</p>
<p><b>Ganz links und ganz rechts</b> (D11, D6) steht das Band senkrecht. Jetzt ist es genau andersherum: In der Höhe hast du reichlich Spielraum, zur Seite nur 8 Millimeter.</p>
<p>Dazwischen, etwa bei D16, D18, D2 oder D12, liegt das Band schräg. Dort zählen Höhen- und Seitenfehler gemischt.</p>
<p><b>Warum das für dich wichtig ist:</b> Viele Spieler streuen in der Höhe stärker als zur Seite, weil Tempo und Release-Zeitpunkt nie ganz gleich sind. In einer statistischen Arbeit zu Darts war das bei einem der Autoren deutlich messbar. Wer so wirft, trifft seitliche Doppel womöglich leichter als D20. Ob das bei dir so ist, zeigt dir heute der Vergleich von D20 und D3 mit D6 und D11. Notiere das Ergebnis, es hilft dir später bei der Wahl deines Lieblingsdoppels.</p>` },
        { titel: 'Außen vorbei ist besser als innen vorbei', html: `<p>Im Spiel 501 oder 301 musst du mit einem Doppel genau auf null kommen. Was passiert, wenn du es verfehlst? Das hängt davon ab, wo der Dart landet.</p>
<p><b>Außen vorbei</b> heißt: Der Dart steckt außerhalb des Doppelrings im Nummernring oder trifft das Board gar nicht. Er zählt null Punkte. Dein Rest bleibt unverändert, und du hast mit dem nächsten Dart dieselbe Chance noch einmal.</p>
<p><b>Innen vorbei</b> heißt: Der Dart fällt in das große Single-Feld der Zahl. Bei 32 Rest (D16) bringt eine Single 16 dich auf 16 Rest, also D8. Das ist noch harmlos. Bei 40 Rest bringt die Single 20 dich auf 20, also D10. Bei 38 Rest dagegen bleibt nach einer Single 19 ein Rest von 19, und der ist ungerade. Dann brauchst du erst wieder einen Stellungswurf.</p>
<p><b>Seitlich vorbei</b> heißt: Der Dart landet im Nachbarsegment, und je nachdem ändert sich dein Rest unangenehm.</p>
<p>Viele Trainer empfehlen deshalb, eher die Mitte oder sogar die äußere Hälfte des Doppelfeldes anzuvisieren als die innere Kante. Übertreib es aber nicht: Wer sich zu weit nach außen orientiert, trifft das Board irgendwann gar nicht mehr. Heute findest du die Balance, indem du nach jeder Aufnahme kurz notierst, ob deine Fehlwürfe eher innen oder außen lagen.</p>` },
        { titel: 'Was Profi-Statistiken über Doppel verraten', html: `<p>Doppel sind auch für die Besten schwer. Eine wissenschaftliche Auswertung von PDC-Daten aus dem Jahr 2019 kam für die Top 16 auf eine mittlere Doppelquote von etwa 40 Prozent pro Dart. Auf der D20 lag die Quote je nach Spieler zwischen etwa 27 und 47 Prozent.</p>
<p>Noch spannender sind die Unterschiede zwischen den Doppeln. Laut einer Statistikanalyse von Dartsnews trafen PDC-Spieler die D1 seit 2017 nur mit 35,7 Prozent. Das Bull, die D3, die D5 und die D19 schnitten in dieser Auswertung noch schlechter ab. Ungerade und selten geübte Doppel sind also auch bei Profis Schwachstellen.</p>
<p><b>Was lernst du daraus?</b></p>
<ul>
<li>Es gibt kein Doppel, das „einfach“ ist. Jeder Spieler hat Stärken und Schwächen.</li>
<li>Die großen Unterschiede zwischen einzelnen Profis zeigen: Das Lieblingsdoppel ist eine persönliche Sache.</li>
<li>Gerade die unbeliebten Doppel lohnen das Training, weil sie im Spiel trotzdem auftauchen.</li>
</ul>
<p>Für dein Selbstbild ist eine Zahl besonders hilfreich: Wer 20 Prozent seiner Doppel trifft, trifft halb so gut wie ein Weltklasseprofi. Davon bist du in Stufe 2 noch ein Stück entfernt. Aber der Abstand ist kleiner, als viele glauben, und er schrumpft mit jedem gezielten Training.</p>` },
        { titel: 'Doppeltraining ist zäh: so bleibst du dran', html: `<p>Kein Training fühlt sich so mühsam an wie Doppeltraining. Beim Scoring bekommst du bei fast jedem Dart Punkte. Beim Doppel bekommst du oft zehn Darts lang gar nichts. Das zermürbt, wenn man nicht darauf vorbereitet ist.</p>
<p><b>Drei Strategien helfen:</b></p>
<ul>
<li><b>Zähle mehr als nur Treffer.</b> Notiere auch Darts, die den Doppelring nur knapp verfehlt haben oder außen vorbeigingen. So siehst du Fortschritt, bevor er in der Trefferquote ankommt.</li>
<li><b>Arbeite mit festen Budgets.</b> „60 Darts, dann ist Schluss“ ist leichter auszuhalten als „bis ich D20 getroffen habe“. Darum hat die heutige Challenge ein festes Budget.</li>
<li><b>Feiere den Treffer, nicht die Quote.</b> Ein Doppeltreffer ist in Stufe 2 ein echtes Erfolgserlebnis. Nimm ihn bewusst wahr.</li>
</ul>
<p>Hilfreich ist auch die Erkenntnis aus der Gewohnheitsforschung: Neue tägliche Abläufe brauchen im Mittel mehrere Wochen, bis sie automatisch laufen. Ein ausgelassener Tag schadet dabei kaum. Wichtig ist, dass du regelmäßig wiederkommst.</p>
<p>Und noch etwas: Doppeltraining ist Routinetraining. Jeder Doppel-Dart ist eine Gelegenheit, deine Pre-Shot-Routine unter leichtem Druck zu üben. Genau das brauchst du später, wenn ein Leg auf dem Spiel steht.</p>` },
        { titel: 'Dein Doppel-Protokoll: Top 3 und Flop 3', html: `<p>Am Ende des heutigen Tages sollst du wissen, welche Doppel dir liegen und welche nicht. Dafür brauchst du ein einfaches Protokoll.</p>
<p><b>So geht es:</b> Nimm den Drill mit drei Darts pro Doppel (D1 bis D20 plus Bull) und notiere für jedes Doppel die Treffer. Mit nur drei Darts pro Doppel ist das Ergebnis natürlich zufällig. Darum ist es nur ein erster Hinweis, kein Urteil.</p>
<p><b>Was du suchst, sind Gruppen:</b> Triffst du oben (D20, D1, D5) besser als unten (D3, D17, D19)? Liegen dir die linken Doppel (D11, D14, D8) mehr als die rechten (D6, D13, D10)? Solche Muster sind aussagekräftiger als ein einzelnes Doppel.</p>
<p>Wiederhole das Protokoll in den nächsten Wochen. Ein Ratgeber empfiehlt, solche Rundgänge regelmäßig, etwa monatlich, zu wiederholen und die Gesamtzahl der Darts zu vergleichen. Meist sind ein bis zwei Doppel deutlich teurer als der Rest. Genau die übst du dann gezielt.</p>
<p><b>Praktisch:</b> Schreib dir deine Top 3 und Flop 3 auf. Die Top 3 sind Kandidaten für dein Lieblingsdoppel, das du in den nächsten Tagen für Checkouts brauchst. Die Flop 3 bekommen ab jetzt regelmäßig ein paar Extra-Darts am Ende deiner Einheit.</p>` }
      ],
      fehler: [
        { bild: 'Bei der D3 fallen die Darts unten aus dem Board', ursache: 'Du bremst bei unteren Zielen ab und schwingst nicht durch.', korrektur: 'Auch bei tiefen Zielen voll ausstrecken. Der Arm zeigt nach dem Wurf auf das Doppel.' },
        { bild: 'Bei der D20 gehen viele Darts über das Board hinaus', ursache: 'Zu viel Kraft oder zu früher Release, weil du „höher“ werfen willst.', korrektur: 'Gleiches Tempo wie bei der T20. Nur der Blickpunkt wandert nach oben, nicht die Kraft.' },
        { bild: 'Bei D11 (links) fallen die Darts nach innen in die Single', ursache: 'Das Handgelenk dreht beim Release ein (Rechtshänder).', korrektur: 'Hand gerade auf der Ziellinie durchziehen. Linkshänder: dasselbe Bild eher bei D6.' },
        { bild: 'Nach dem ersten Fehlwurf auf ein neues Doppel folgen hektische Würfe', ursache: 'Ungeduld, weil es beim Doppel scheinbar nicht vorangeht.', korrektur: 'Festes Budget akzeptieren und vor jedem Dart dieselbe Kurzroutine.' },
        { bild: 'Seitliche Doppel gelingen besser als D20, obwohl die 20 dein Hauptziel ist', ursache: 'Deine Streuung in der Höhe ist größer als zur Seite.', korrektur: 'Kein Fehler, sondern eine Information: Tempo und Release-Zeitpunkt gleichmäßiger machen und das Ergebnis bei der Wahl des Lieblingsdoppels nutzen.' }
      ],
      merke: ['Jedes Doppel hat seinen eigenen Winkel.', 'Oben und unten zählt die Höhe, seitlich die Breite.', 'Außen vorbei kostet nichts, innen vorbei verändert den Rest.', '5 bis 10 Prozent Doppelquote sind in Stufe 2 normal.']
    },
    aufwaermen: { text: 'Schultern lockern, dann je 3 Darts auf D20, D6, D3 und D11, also einmal in alle vier Richtungen. Danach 2 lockere Aufnahmen auf die T20.', minuten: 5 },
    drills: [
      { id: 't25-d1', titel: 'Oben und unten', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> im Wechsel: eine Aufnahme auf die D20, eine auf die D3. Zähle alle Doppeltreffer.</p>
<p>Notiere nebenbei mit kleinen Strichen, ob deine Fehlwürfe eher zu hoch oder zu tief waren. Das ist bei diesen beiden Doppeln der entscheidende Fehler.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Treffer auf D20 und D3 (von 60)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Fallen die Darts bei der D3 zu tief aus dem Board, beschleunigst du nicht durch. Auch bei unteren Zielen voll ausstrecken.',
        varianten: { leichter: 'Zähle auch Darts im großen Single-Feld direkt unter bzw. über dem Doppel.', schwerer: 'Eine Aufnahme ohne Treffer kostet einen schon gezählten Treffer.' } },
      { id: 't25-d2', titel: 'Seitliche Doppel', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> im Wechsel auf die D6 (rechts) und die D11 (links). Zähle alle Doppeltreffer.</p>
<p>Vergleiche danach mit den Werten von D20 und D3. Welche Richtung liegt dir mehr?</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D6 und D11 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen bei der D11 viele Darts nach innen in die Single, dreht dein Handgelenk beim Release ein. Hand gerade durchziehen.',
        varianten: { leichter: 'Nur D6 oder nur D11, je nachdem, welches dir besser liegt.', schwerer: 'Dazu D14 und D13, also vier seitliche Doppel im Wechsel.' } },
      { id: 't25-d3', titel: 'Doppel-Rundgang mit 3 Darts', minuten: 14, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf D1, D2, D3 bis D20 und zum Schluss 3 Darts aufs Bullseye. Es geht immer weiter, auch ohne Treffer. Das sind genau 63 Darts.</p>
<p>Notiere für jedes Doppel die Treffer. Daraus ermittelst du deine Top 3 und Flop 3.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppeltreffer im Rundgang (von 63)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Leidet die zweite Hälfte des Rundgangs, lässt deine Konzentration nach. Nach D10 eine kurze Pause und dann mit voller Routine weiter.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld knapp außen verfehlen.', schwerer: 'Rückwärts von D20 nach D1 und nur der erste Dart jeder Aufnahme zählt doppelt.' } },
      { id: 't25-d4', titel: 'Rote Doppel', minuten: 8, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf die roten Doppel eines Standardboards: D20, D18, D13, D10, D2, D3, D7, D8, D14 und D12. Das sind 30 Darts. Zähle alle Treffer.</p>
<p>Prüfe an deinem Board kurz, ob die Farben übereinstimmen. Die Reihenfolge führt dich einmal rund um das Board.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf den roten Doppeln (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Stimmen die Treffer oben, aber nicht unten, ist dein Wurfwinkel bei tiefen Zielen anders. Unteren Ansatzpunkt prüfen, Bewegung gleich lassen.',
        varianten: { leichter: 'Nur die fünf oberen roten Doppel, je 6 Darts.', schwerer: 'Danach die grünen Doppel und beide Werte vergleichen.' } },
      { id: 't25-d5', titel: 'Lieblingsdoppel und Nachbarn', minuten: 10, prio: 3,
        wie: `<p><b>45 Darts</b>: 15 auf die D16, dann 15 auf die D8 und 15 auf die D7. D8 und D7 sind die beiden Nachbarn der 16. Zähle alle Doppeltreffer.</p>
<p>Wer ein anderes Lieblingsdoppel hat, nimmt dieses und seine beiden Nachbarn.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppeltreffer auf D16, D8 und D7 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Landen die Darts bei der D16 oft in der 8 oder 7, richtest du nur den Arm aus statt den Oberkörper. Schulter in die Ziellinie drehen.',
        varianten: { leichter: '30 Darts nur auf D16.', schwerer: 'Pro Aufnahme ein Dart auf jedes der drei Doppel.' } },
      { id: 't25-d6', titel: 'Startroutine 15/15/15', minuten: 10, prio: 3,
        wie: `<p>Ein Drill, wie ihn auch Profis zum Start einer Einheit nutzen: <b>15 Darts</b> auf die D16, <b>15 Darts</b> auf die D20 und <b>15 Darts</b> aufs Bullseye (50). Zähle alle Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16, D20 und Bullseye (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leidet das Bull am meisten, schaust du aufs ganze Zentrum statt auf einen Punkt. Den Blick auf die Mitte des Bullseye einrasten.',
        varianten: { leichter: 'Beim Bull zählt auch das Single-Bull (25).', schwerer: 'Nur der erste Dart jeder Aufnahme zählt doppelt.' } },
      { id: 't25-d7', titel: 'Flop-Doppel gezielt', minuten: 10, prio: 3,
        wie: `<p>Nimm dein schwächstes Doppel aus dem Rundgang (bei Gleichstand das höhere). Wirf <b>15 Aufnahmen (45 Darts)</b> darauf und zähle die Treffer.</p>
<p>Notiere nach jeder Aufnahme in einem Wort, wo die Fehlwürfe lagen: innen, außen, links oder rechts.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dem Flop-Doppel (von 45)' },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Liegen fast alle Fehlwürfe auf derselben Seite, ist es ein Ausrichtungsfehler. Stand wenige Zentimeter verschieben statt den Arm zu verdrehen.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld berühren und im Draht stecken bleiben.', schwerer: 'Zwei Flop-Doppel im Wechsel, Aufnahme für Aufnahme.' } }
    ],
    challenge: { id: 't25-c', titel: 'Doubles Around the Clock – 60 Darts', minuten: 12,
      wie: `<p>Doubles Around the Clock ab D1: Erst wenn das aktuelle Doppel getroffen ist, geht es weiter zum nächsten. Du hast <b>genau 60 Darts</b> (20 Aufnahmen).</p>
<p>Eingetragen wird die höchste Zahl, deren Doppel du getroffen hast. Hast du zum Beispiel D1 bis D5 geschafft, trägst du 5 ein. Alle 20 geschafft: 20.</p>`,
      eingabe: { typ: 'punkte', label: 'Höchstes getroffenes Doppel nach 60 Darts (0–20)', max: 20 },
      medaillen: { bronze: 3, silber: 5, gold: 8 } },
    reflexion: 'Welche Doppel fallen dir leicht, welche schwer? Notiere deine Top 3 und Flop 3. Liegen deine Fehlwürfe eher innen oder eher außen?',
    hausaufgabe: 'Schau dir ein Board (oder ein Foto davon) an und präge dir die Reihenfolge der Zahlen am Rand ein: 20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5. Sag sie zweimal auswendig auf. Wer die Nachbarn kennt, versteht seine Fehlwürfe sofort.'
  },
  {
    tag: 26, stufe: 2, titel: 'Trainingsspiele: Golf, Shanghai und Co.', fokus: 'zielen', minuten: 45, test: false,
    lektion: {
      html: `<p>Gestern bist du mit den Doppeln einmal rund um das Board gewandert. Heute machst du das mit allen Zahlen, und zwar in Form von <b>Trainingsspielen</b>. Golf, Shanghai, Mickey Mouse und Baseball klingen nach Kneipe und Spaß. Das sind sie auch. Aber hinter jedem dieser Spiele steckt eine ernsthafte Aufgabe: verschiedene Zahlen und verschiedene Ringe gezielt treffen.</p>
<p><b>Warum das für dich jetzt wichtig ist:</b> Im echten Spiel wirfst du nicht nur auf die 20. Du stellst ungerade Reste mit kleinen Singles, du wechselst bei einer Blockade auf die 19, und du musst Doppel in jeder Ecke des Boards treffen. Wer nur die 20 kennt, ist bei allen anderen Zahlen ein Anfänger. Trainingsspiele führen dich in kurzer Zeit über das ganze Board.</p>
<p><b>Neu ist heute das bewusste Anspielen der Ringe.</b> Bisher hast du meist „irgendwo ins Segment“ gezählt. In einigen Spielen von heute zählt, ob du die Single, das Double oder die Triple triffst. Das schärft dein Gefühl dafür, wie viel Platz du in welchem Ring hast. Triple- und Doppelring sind jeweils nur 8 Millimeter tief. Das große Single-Feld zwischen den beiden Ringen ist dagegen das breiteste Stück des Segments.</p>
<p><b>Die Spiele des Tages:</b></p>
<ul>
<li><b>Golf</b> in der Fassung des früheren Profis Paul Nicholson: 18 Löcher, eine Aufnahme pro Loch.</li>
<li><b>180 Around the Clock</b>: pro Zahl ein Dart auf Single, Double und Triple.</li>
<li><b>Mickey Mouse</b>: eine Cricket-Variante mit den Zahlen 20 bis 12 und dem Bull.</li>
<li><b>Chase the Dragon</b>, <b>Baseball</b> und <b>Shanghai</b> als Zusatz und Challenge.</li>
</ul>
<p><b>Warum Spiele so gut funktionieren:</b> Jedes Spiel hat ein klares Ziel, sofortige Rückmeldung und eine Zahl am Ende. Genau diese Merkmale nennt die Forschung zum gezielten Üben. Dazu kommt etwas, das stures Werfen nicht bietet: Spannung. Ein Shanghai im Langspiel oder ein Birdie beim Golf fühlt sich an wie ein kleiner Sieg.</p>
<p><b>Halte deine Routine auch im Spiel.</b> Gerade weil die Ziele ständig wechseln, ist die Versuchung groß, einfach loszuwerfen. Vor jeder Aufnahme gilt: Ziel ansagen, Oberkörper ausrichten, Routine. Morgen brauchst du genau das, wenn du lernst, zwischen der T20 und der T19 umzuschalten.</p>`,
      vertiefung: [
        { titel: 'Golf nach Paul Nicholson: zwei Wertungen', html: `<p>Der frühere PDC-Profi Paul Nicholson hat Golf in einer Kolumne über Trainingsspiele beschrieben. Die 18 Löcher sind die Zahlen 1 bis 18. Pro Loch hast du eine Aufnahme mit drei Darts, und gewertet wird das beste Ergebnis dieser Aufnahme.</p>
<p><b>Die Profi-Wertung:</b> Triple ist ein Birdie (eins unter Par), Double ist Par, nur Singles sind ein Bogey (eins über Par), kein Treffer ist ein Double Bogey (zwei über Par). Laut Nicholson spielen Profis typischerweise etwa 9 unter Par. Bei Gleichstand wird auf 19, 20 und Bull weitergespielt.</p>
<p><b>Die Anfänger-Wertung</b>, die Nicholson ebenfalls nennt: Triple ist ein Eagle (zwei unter Par), Double ein Birdie, Single ein Par und kein Treffer ein Bogey. Diese Wertung nutzt du heute. Sie ist für Stufe 2 passend, weil ein einziger Dart im Segment schon ein Par bringt.</p>
<p>Die Quelle legt nicht ganz eindeutig fest, ob nur das beste Ergebnis oder alle drei Darts zählen. Der Kurs nimmt die plausibelste Lesart: das beste Ergebnis der Aufnahme.</p>
<p><b>Was Golf trainiert:</b> 18 verschiedene Ziele in fester Reihenfolge, mit nur einer Aufnahme pro Ziel. Es gibt keinen zweiten Anlauf und kein Einwerfen auf eine Zahl. Das ist dem echten Spiel näher als 60 Darts auf dasselbe Feld.</p>
<p><b>Ein Tipp für die Zielwahl:</b> In der Anfänger-Wertung lohnt es sich auf deinem Niveau meist, auf das große Single-Feld zu zielen und Par zu sichern. Wer sich sicher fühlt, zielt mit dem dritten Dart auf die Triple, wenn die ersten beiden schon im Segment stecken.</p>` },
        { titel: 'Shanghai: Regeln, Varianten und der seltene Bonus', html: `<p>Shanghai ist eines der bekanntesten Trainingsspiele. In Runde 1 zählt nur die 1, in Runde 2 nur die 2 und so weiter. Pro Runde hast du drei Darts, und Treffer zählen ihren Wert: Single einfach, Double doppelt, Triple dreifach. Das Kurzspiel geht von 1 bis 7, das Langspiel von 1 bis 20.</p>
<p>Ein <b>Shanghai</b> ist eine Aufnahme mit Single, Double und Triple derselben Zahl, in beliebiger Reihenfolge. Im Spiel gegeneinander bedeutet es den sofortigen Sieg. Im Solospiel vergibt der Kurs dafür einen Bonus von 100 Punkten, so wie es auch die JDC Challenge handhabt, ein Leistungstest der Junior Darts Corporation.</p>
<p>Ein Shanghai ist auf deinem Niveau sehr selten, denn du musst in einer einzigen Aufnahme zwei schmale Ringe und das Single-Feld treffen. Gelingt dir eins, darfst du dich zu Recht freuen.</p>
<p><b>Zwei bekannte Varianten</b> machen das Spiel strenger:</p>
<ul>
<li><b>Zahl Pflicht:</b> Triffst du die Zahl einer Runde gar nicht, wird dein Gesamtstand halbiert.</li>
<li><b>Triple Pflicht:</b> Ohne Triple in einer Runde fällt der Stand auf null. Diese Variante ist für Stufe 2 zu hart.</li>
</ul>
<p>Heute spielst du das Kurzspiel mit der Regel „Zahl Pflicht“ und das Langspiel als Challenge. Rechnerisch sind im Langspiel ohne Bonus bis zu 1.890 Punkte möglich. Davon bist du weit entfernt, und das ist völlig normal. Viel wichtiger ist dein eigener Vergleich, wenn du das Spiel in ein paar Wochen wiederholst.</p>` },
        { titel: 'Ringe bewusst wählen: Single, Double, Triple', html: `<p>Ein Segment besteht aus vier Teilen: dem inneren Single-Feld zwischen Bull und Triple-Ring, dem Triple-Ring, dem äußeren Single-Feld zwischen Triple- und Doppelring und dem Doppelring.</p>
<p><b>Die Maße auf einem Standardboard:</b> Triple- und Doppelring sind jeweils 8 Millimeter tief. Das innere Single-Feld ist in der Tiefe am längsten, wird zur Mitte hin aber immer schmaler. Das äußere Single-Feld liegt weiter außen und ist deshalb deutlich breiter. Darum nennt der Kurs es das <b>große Single-Feld</b>. Es ist das sicherste Ziel, wenn du eine bestimmte Zahl als Single brauchst.</p>
<p><b>180 Around the Clock</b> zwingt dich, zwischen den Ringen umzuschalten: Bei jeder Zahl geht der erste Dart auf die Single, der zweite auf das Double, der dritte auf die Triple. Gewertet wird 1, 2 oder 3 Punkte, wenn der Dart im angesagten Ring steckt. Achtung: Eine Quelle nennt für dieses Spiel ein Maximum von 180, das mit dieser Wertung aber nicht aufgeht. Rechnerisch sind 20 mal 6, also 120 Punkte möglich. Der Kurs legt sich auf diese Fassung fest.</p>
<p><b>Was du dabei lernst:</b> Der Zielpunkt verschiebt sich nur um wenige Zentimeter, die Bewegung bleibt dieselbe. Wer zum Double hin plötzlich härter wirft oder zur Triple hin vorsichtiger, verändert die Flugbahn. Richtig ist: gleiche Bewegung, gleiches Tempo, nur der Blick wandert.</p>
<p>Diese Fähigkeit brauchst du später ständig, etwa bei 60 Rest, wo du bewusst die Single statt der Triple anspielst.</p>` },
        { titel: 'Spielen statt abarbeiten: warum Spiele gutes Training sind', html: `<p>Manche Spieler halten Trainingsspiele für Zeitvertreib. Die Lernforschung sieht das anders, solange das Spiel ein paar Bedingungen erfüllt.</p>
<p>Eine Untersuchung an Dartspielern fand, dass vor allem die Stunden <b>gezielten Alleintrainings</b> mit dem Average zusammenhingen. Als Merkmale guten Übens gelten ein klares Ziel pro Einheit, sofortiges Feedback, volle Konzentration, wettkampfnahe Aufgaben und eine steigende Schwierigkeit. Ein gutes Trainingsspiel bringt fast alles davon schon mit: Es gibt dir ein Ziel, du siehst nach jedem Dart das Ergebnis, und am Ende steht eine Zahl, die du schlagen kannst.</p>
<p>Auch der frühere Profi Paul Nicholson betont in seinen Kolumnen, dass man im Training mit Absicht auf konkrete Ziele werfen soll, statt einfach nur Darts zu werfen. Trainingsspiele sind eine einfache Art, genau das sicherzustellen.</p>
<p><b>Damit ein Spiel Training bleibt:</b></p>
<ul>
<li>Spiele es mit deiner Routine, nicht nebenbei.</li>
<li>Notiere das Ergebnis mit Datum. Ein Spiel ohne Zahl ist Zeitvertreib.</li>
<li>Wiederhole dieselben Spiele in festen Abständen, damit du vergleichen kannst.</li>
</ul>
<p>Und noch ein Vorteil: Abwechslung hält dich bei der Stange. Wer jeden Tag nur 60 Darts auf die 20 wirft, verliert irgendwann die Lust. Wer zwischendurch Golf oder Shanghai spielt, kommt lieber wieder. Regelmäßigkeit ist im Darts mehr wert als jede einzelne lange Einheit.</p>` },
        { titel: 'Chase the Dragon: Geduld mit den Triples', html: `<p>Chase the Dragon ist eine Triple-Leiter: T10, T11 und so weiter bis T20, danach Single-Bull und Bullseye. Weiter geht es erst nach einem Treffer. Ein Ratgeber warnt, dass einzelne Triples dabei mehrere Minuten dauern können, und empfiehlt deshalb ein Zeitlimit.</p>
<p>Für Stufe 2 nutzt du eine leichtere Fassung, die in den Quellen ebenfalls genannt wird: nur T15 bis T20. Dazu kommt ein festes Budget von 60 Darts. Gezählt wird, wie viele Triples du in dieser Reihenfolge schaffst.</p>
<p><b>Ehrliche Einordnung:</b> Selbst die besten Profis der Welt treffen die T20 laut einer wissenschaftlichen Auswertung von PDC-Daten nur mit etwa 41 Prozent pro Dart. Modellrechnungen, die diesem Kurs zugrunde liegen, sehen Spieler mit einem Average um 40 eher bei 5 bis 9 Prozent. Auf 60 Darts sind ein bis vier Triples also ein ganz normales Ergebnis.</p>
<p><b>Warum du es trotzdem übst:</b> Ein Triple ist kein Zufall, sondern eine enge Gruppe an der richtigen Stelle. Jede Runde Chase the Dragon trainiert dein Gefühl für die Höhe des Triple-Rings auf verschiedenen Zahlen. Gerade T19 und T18 sind morgen wichtig, wenn es um das Umschalten geht.</p>
<p><b>Die Einstellung:</b> Hängst du an einem Triple fest, wirst du ungeduldig und schneller. Genau das ist der Moment für einen kurzen Reset. Die Triple kommt nicht durch mehr Kraft, sondern durch denselben Wurf, der irgendwann eng genug ist.</p>` }
      ],
      fehler: [
        { bild: 'Bei Zahlenwechseln landen die Darts oft im Nachbarsegment', ursache: 'Der Arm wird umgelenkt, aber Schulter und Blick bleiben beim alten Ziel.', korrektur: 'Vor jeder Aufnahme Ziel ansagen, Oberkörper minimal neu ausrichten und den Blick auf einen Punkt im neuen Segment setzen.' },
        { bild: 'Beim Dart auf das Double fliegt er über das Board hinaus', ursache: 'Du wirfst härter, weil das Ziel „weiter oben“ liegt.', korrektur: 'Gleiches Tempo wie bei der Single. Nur der Blickpunkt wandert, nicht die Kraft.' },
        { bild: 'Im Spiel vergisst du die Routine und wirfst einfach los', ursache: 'Spiele fühlen sich locker an, die Aufmerksamkeit sinkt.', korrektur: 'Auch im Spiel jede Aufnahme mit Routine. Ein Spiel ohne Routine ist Zeitvertreib.' },
        { bild: 'Beim Chase the Dragon wirst du an einem Triple immer hektischer', ursache: 'Ungeduld nach vielen Fehlversuchen.', korrektur: 'Nach jeder Aufnahme ohne Treffer bewusst ausatmen und die Routine neu starten. Das Budget von 60 Darts nimmt den Druck raus.' },
        { bild: 'Die unteren Zahlen (3, 17, 19) kosten dich die meisten Darts', ursache: 'Der Ansatzpunkt bleibt auf Höhe der 20.', korrektur: 'Bei tiefen Zielen den Ansatzpunkt etwas absenken. Bewegung und Tempo bleiben gleich.' }
      ],
      merke: ['Jede Zahl kann im Spiel dein Ziel werden.', 'Ringe wechseln heißt: gleiche Bewegung, neuer Blickpunkt.', 'Ein Spiel wird erst mit Routine und notierter Zahl zum Training.', 'Triples sind auf deinem Niveau Bonus, kein Muss.']
    },
    aufwaermen: { text: 'Schultern lockern, dann eine Runde quer übers Board: je 3 Darts auf die große 20, 6, 3 und 11. Danach 2 Aufnahmen auf die 20 mit vollständiger Routine.', minuten: 5 },
    drills: [
      { id: 't26-d1', titel: 'Golf (Anfänger-Wertung)', minuten: 9, prio: 1,
        wie: `<p>18 Löcher, also die Zahlen <b>1 bis 18</b>, eine Aufnahme pro Loch (54 Darts). Gewertet wird das beste Ergebnis der Aufnahme: Triple = Eagle, Double = Birdie, Single = Par, kein Treffer = Bogey.</p>
<p>Eingetragen wird die Zahl der Löcher mit <b>Par oder besser</b>. Notiere zusätzlich deinen Gesamtstand (Eagle −2, Birdie −1, Par 0, Bogey +1) als Vergleichswert.</p>`,
        eingabe: { typ: 'punkte', label: 'Löcher mit Par oder besser (von 18)', max: 18 },
        ziel: { leicht: 12, normal: 14, schwer: 16 },
        tipp: 'Verlierst du die meisten Löcher unten am Board, ist dein Ansatzpunkt für tiefe Ziele zu hoch. Etwas tiefer ansetzen, Tempo gleich lassen.',
        varianten: { leichter: 'Nur die Löcher 1 bis 9, zweimal gespielt.', schwerer: 'Profi-Wertung: Triple = Birdie, Double = Par, Single = Bogey; gezählt werden Löcher mit Par oder besser.' } },
      { id: 't26-d2', titel: '180 Around the Clock (Kurs-Fassung)', minuten: 12, prio: 2,
        wie: `<p>Für jede Zahl von <b>1 bis 20</b> eine Aufnahme: Dart 1 auf die Single (großes Single-Feld), Dart 2 auf das Double, Dart 3 auf die Triple. Steckt der Dart im angesagten Ring der Zahl, gibt es 1, 2 oder 3 Punkte. Insgesamt 60 Darts, höchstens 120 Punkte.</p>`,
        eingabe: { typ: 'punkte', label: 'Punkte nach 20 Zahlen (Single 1, Double 2, Triple 3)', max: 120 },
        ziel: { leicht: 10, normal: 13, schwer: 17 },
        tipp: 'Fliegen die Double-Darts oft über das Board, wirfst du sie härter. Gleiche Bewegung, nur der Blickpunkt wandert nach außen.',
        varianten: { leichter: 'Nur die Zahlen 11 bis 20.', schwerer: 'Rückwärts von 20 nach 1 und vor jedem Dart den Ring laut ansagen.' } },
      { id: 't26-d3', titel: 'Mickey Mouse solo', minuten: 14, prio: 2,
        wie: `<p>Schließe der Reihe nach die Zahlen <b>20, 19, 18, 17, 16, 15, 14, 13, 12 und das Bull</b>. Jede Zahl braucht 3 Markierungen: Single = 1, Double = 2, Triple = 3. Beim Bull zählt das Single-Bull 1 und das Bullseye 2. Erst wenn eine Zahl geschlossen ist, geht es zur nächsten.</p>
<p>Zähle alle Darts, bis das Bull geschlossen ist.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 20 bis 12 und Bull' },
        ziel: { leicht: 100, normal: 85, schwer: 68 },
        tipp: 'Hängst du am Bull lange fest, schaust du auf das ganze Zentrum. Blick auf die Mitte des Bullseye einrasten und trotz Wartezeit ruhig bleiben.',
        varianten: { leichter: 'Nur 20 bis 15 und Bull.', schwerer: 'Nur Double und Triple zählen als Markierung (Double 2, Triple 3).' } },
      { id: 't26-d4', titel: 'Chase the Dragon light', minuten: 12, prio: 2,
        wie: `<p>Triple-Leiter von <b>T15 bis T20</b> in dieser Reihenfolge. Erst nach einem Treffer in der Triple geht es zur nächsten Zahl. Du hast genau <b>60 Darts</b> (20 Aufnahmen).</p>
<p>Eingetragen wird die Zahl der geschafften Triples (0 bis 6).</p>`,
        eingabe: { typ: 'punkte', label: 'Geschaffte Triples in Reihenfolge (von 6)', max: 6 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Landen die Darts meist im inneren Single-Feld knapp unter der Triple, sackt dein Ellenbogen ab. Hand nach dem Wurf zum Ziel zeigen lassen.',
        varianten: { leichter: 'Jedes Feld der Zahl oberhalb der Triple-Unterkante zählt als Treffer.', schwerer: 'Leiter von T10 bis T20, weiterhin 60 Darts.' } },
      { id: 't26-d5', titel: 'Baseball solo', minuten: 8, prio: 3,
        wie: `<p>Neun Innings, also die Zahlen <b>1 bis 9</b>, je eine Aufnahme. Wertung: Single = 1, Double = 2, Triple = 3 Runs, nur die Zahl des Innings zählt. Spiele <b>zwei Partien</b> hintereinander (54 Darts) und addiere beide Ergebnisse.</p>`,
        eingabe: { typ: 'punkte', label: 'Runs aus zwei Partien', max: 162 },
        ziel: { leicht: 20, normal: 25, schwer: 31 },
        tipp: 'Gehen viele Darts in die Nachbarzahlen der kleinen Felder, prüfe die Ziellinie: Dart, Auge und Ziel vor dem Wurf auf eine Linie bringen.',
        varianten: { leichter: 'Eine Partie, Ziele halbieren.', schwerer: 'Auf die Triples zielen und nur Double und Triple werten.' } },
      { id: 't26-d6', titel: 'Shanghai 1 bis 7 mit Pflicht-Regel', minuten: 10, prio: 3,
        wie: `<p>Shanghai-Kurzspiel über die Zahlen <b>1 bis 7</b>, je eine Aufnahme. Treffer zählen ihren Wert (Single einfach, Double doppelt, Triple dreifach). Regel „Zahl Pflicht“: Triffst du die Zahl einer Runde gar nicht, wird dein Gesamtstand halbiert (aufrunden).</p>
<p>Spiele <b>drei Partien</b> (63 Darts) und trage dein bestes Ergebnis ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Bester Endstand aus drei Partien', max: 252 },
        ziel: { leicht: 35, normal: 45, schwer: 55 },
        tipp: 'Halbierst du meist bei der 3 oder der 7, ist der Winkel nach unten ungewohnt. Ziel ansagen, Ansatzpunkt tiefer, Bewegung gleich.',
        varianten: { leichter: 'Ohne Pflicht-Regel spielen.', schwerer: 'Zusätzlich die Regel „Triple Pflicht“ ab Runde 5: ohne Triple fällt der Stand auf null.' } },
      { id: 't26-d7', titel: 'Around the Clock rückwärts', minuten: 10, prio: 3,
        wie: `<p>Around the Clock von <b>20 bis 1</b> rückwärts. Jedes Feld der Zahl zählt, erst nach einem Treffer geht es weiter. Zähle alle Darts bis zum Treffer auf die 1.</p>
<p>Die ungewohnte Reihenfolge verhindert, dass du auf Autopilot wirfst.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts von 20 bis 1' },
        ziel: { leicht: 58, normal: 48, schwer: 40 },
        tipp: 'Brauchst du nach einem langen Hänger plötzlich mehrere Darts für leichte Zahlen, nimmst du den Frust mit. Nach jedem Treffer kurz ausatmen und frisch beginnen.',
        varianten: { leichter: 'Nur 20 bis 11.', schwerer: 'Nur das große Single-Feld zählt.' } }
    ],
    challenge: { id: 't26-c', titel: 'Shanghai 1 bis 20', minuten: 10,
      wie: `<p>Shanghai-Langspiel über die Zahlen <b>1 bis 20</b>, je eine Aufnahme (60 Darts). Treffer zählen ihren Wert: Single einfach, Double doppelt, Triple dreifach. Für jeden Shanghai (Single, Double und Triple der Rundenzahl in einer Aufnahme) gibt es <b>100 Bonuspunkte</b>.</p>`,
      eingabe: { typ: 'punkte', label: 'Endstand nach 20 Runden', max: 3890 },
      medaillen: { bronze: 220, silber: 270, gold: 330 } },
    reflexion: 'Welches Spiel hat dir am meisten Spaß gemacht, und welches hat dir eine Schwachstelle gezeigt? Bei welchen Zahlen hast du dich am unsichersten gefühlt?',
    hausaufgabe: 'Schreib dir die drei Zahlen auf, die dich heute die meisten Darts gekostet haben. Schau sie dir auf einem Board oder Foto an und überlege, in welche Richtung du dich für sie ausrichten musst. Wirf in den nächsten Einheiten beim Aufwärmen zusätzlich drei Darts auf genau diese Zahlen.'
  },
  {
    tag: 27, stufe: 2, titel: 'Umschalten: T20 oder T19?', fokus: 'scoring', minuten: 45, test: false,
    lektion: {
      html: `<p>Du wirfst den ersten Dart in die T20, den zweiten knapp darüber, und plötzlich ist das Triple <b>verdeckt</b>. Der dritte Dart würde an Schaft oder Flight abprallen oder abgelenkt werden. Was tun? Gute Spieler haben dafür eine klare Regel, und heute bekommst du deine.</p>
<p><b>Die Blockade erkennen:</b> Eine Blockade liegt vor, wenn ein oder zwei Darts so in oder vor der T20 stecken, dass du deinen Zielpunkt von der Abwurflinie aus nicht mehr frei siehst. Prüfe das mit einem kurzen Blick aus deiner normalen Wurfposition, nicht von der Seite.</p>
<p><b>Die drei Optionen:</b></p>
<ul>
<li><b>Auf die T19 wechseln:</b> der häufigste Weg. Die 19 liegt unten links, weit weg von der Blockade. Ihre Nachbarn sind 7 und 3, ein Fehlwurf zur Seite ist dort sogar etwas billiger als bei der 20.</li>
<li><b>Den Zielpunkt verschieben:</b> Du zielst auf den noch freien Teil der T20. Das erfordert schon gute Kontrolle und ist eher etwas für später.</li>
<li><b>Trotzdem draufhalten:</b> Manchmal rutscht ein Dart durch. Als Strategie ist das aber ein Glücksspiel.</li>
</ul>
<p><b>Deine Regel für Stufe 2:</b> Wenn die T20 verdeckt ist, wechselst du für den Rest der Aufnahme auf die T19. Die Entscheidung fällt <b>vor</b> der Routine, nie während des Ausholens. Wer beim Ausholen noch überlegt, wirft unsicher.</p>
<p><b>Warum das Umschalten trainiert werden muss:</b> Ein anderes Zielfeld bedeutet einen anderen Winkel. Ungeübt kostet der Wechsel Punkte, geübt bringt er dir Aufnahmen wie 60 + 20 + 57 = 137 statt 60 + 20 + 1 = 81. Außerdem lernst du, Entscheidungen schnell und sauber zu treffen. Diese Fähigkeit brauchst du später bei jedem Checkout.</p>
<p>Für Linkshänder gilt dasselbe Prinzip. Manche bevorzugen als Ausweichfeld auch die T18 rechts oben. Probier heute beide Varianten aus und entscheide dann, was dir liegt. Wichtig ist nur, dass du ein festes Ausweichfeld hast und es nicht jedes Mal neu überlegst. Ein festes Ausweichfeld spart Kopfarbeit genau in dem Moment, in dem du sie am wenigsten gebrauchen kannst.</p>`,
      vertiefung: [
        { titel: 'Die 19 in Zahlen: kein schlechtes Ausweichziel', html: `<p>Viele Spieler empfinden die 19 als „zweite Wahl“. Die Zahlen sagen etwas anderes. Eine wissenschaftliche Auswertung von PDC-Daten kam für die Top 16 des Jahres 2019 auf eine Trefferquote von 41,2 Prozent auf die T20 und 41,7 Prozent auf die T19. Die T18 lag bei 36,9 Prozent, die T17 bei 33,5 Prozent. Die 19 ist also, zumindest bei den Besten, praktisch gleichwertig.</p>
<p>Dazu kommt die Umgebung. Die T20 liegt zwischen T5 und T1, also zwischen 15 und 3 Punkten. Die T19 liegt zwischen T7 und T3, also zwischen 21 und 9 Punkten. Ein Seitenfehler ist bei der 19 deshalb etwas weniger teuer.</p>
<p>Statistiker haben in einer bekannten Arbeit zum optimalen Zielpunkt gezeigt, dass für Spieler mit größerer Streuung das rechnerische Optimum sogar in der Gegend der T19 liegt. Erst ab einer gewissen Präzision wird die T20-Mitte der beste Zielpunkt.</p>
<p><b>Warum bleibt die 20 trotzdem dein Hauptziel?</b> Weil der Gewinn durch einen anderen Zielpunkt auf deinem Niveau klein ist und ein festes Hauptziel das Lernen erleichtert. Die 19 ist dein zweites Standbein: Wer sie fast so sicher spielt wie die 20, verliert bei einer Blockade kaum Punkte.</p>` },
        { titel: 'Wie du den Winkel wechselst, ohne den Stand zu ändern', html: `<p>Beim Wechsel von der 20 auf die 19 bleiben deine Füße, wo sie sind. Das ist die wichtigste Regel. Wer für jedes Ziel den Stand verschiebt, hat bald keinen festen Stand mehr.</p>
<p><b>Was sich ändert, ist die Ausrichtung:</b></p>
<ul>
<li>Der Oberkörper dreht minimal mit, sodass Schulter, Ellenbogen und Hand wieder auf einer Linie zum neuen Ziel liegen.</li>
<li>Der Ansatzpunkt vor dem Gesicht wandert etwas tiefer, weil das Ziel tiefer liegt.</li>
<li>Der Blick wird komplett neu gesetzt, auf einen kleinen Punkt in der T19.</li>
</ul>
<p>Was sich nicht ändert: Griff, Tempo, Release und Follow-through. Die Bewegung bleibt dieselbe, nur ihre Richtung ist eine andere.</p>
<p>Ein typischer Fehler ist, nur den Unterarm nach links unten zu „biegen“, während die Schulter noch auf die 20 zeigt. Dann schwingt der Arm nicht mehr gerade, und die Darts landen oft in der 7 oder 3. Trainer beschreiben Rumpf und Ellenbogen als häufigste Quellen für Seitenfehler, und genau die geraten bei einem halbherzigen Wechsel durcheinander.</p>
<p><b>Ein guter Selbsttest:</b> Nach dem Wurf auf die T19 bleibt die Hand im Follow-through stehen. Zeigt sie auf die 19 oder noch in Richtung 20? Wenn Letzteres, hast du nur den Arm gedreht.</p>` },
        { titel: 'Die Entscheidung vor der Routine', html: `<p>Ein Wurf besteht aus zwei Phasen: Entscheiden und Ausführen. Probleme entstehen, wenn sie sich vermischen. Wer beim Ausholen noch überlegt, ob er nicht doch lieber auf die 19 wirft, bringt Zweifel in die Bewegung.</p>
<p><b>Die Lösung ist eine klare Reihenfolge:</b></p>
<ol>
<li>Darts im Board ansehen und entscheiden: frei oder verdeckt?</li>
<li>Ziel innerlich ansagen: „T20“ oder „T19“.</li>
<li>Erst dann die Routine starten. Ab jetzt wird nicht mehr entschieden.</li>
</ol>
<p>Ändert sich während der Routine dein Gefühl, setz ab und beginne von vorn. Das kostet zwei Sekunden, ein halbherziger Wurf kostet Punkte.</p>
<p>Aus der Lernforschung kennt man einen passenden Gedanken: Wer zwischen verschiedenen Aufgaben wechselt, übt immer auch das Umschalten selbst mit. Wechselndes Üben fühlt sich im Training zäher an als stures Wiederholen, gilt aber als gut für Behalten und Übertragung. Für Wurfaufgaben ist die Befundlage gemischt, für Einsteiger ist zu viel Abwechslung oft zu viel.</p>
<p>Deshalb dosiert der Kurs das: Heute gibt es klare, feste Wechsel. Erst in späteren Stufen kommen zufällige Zielwechsel und Spielsituationen dazu.</p>` },
        { titel: 'Blockaden: härter werfen oder drumherum?', html: `<p>Nicht jede Blockade ist gleich. Steckt ein Dart unterhalb der Triple im Single-Feld, ist die T20 oft noch frei erreichbar. Steckt er direkt in der Triple, ist sie meist nur noch teilweise sichtbar. Und stecken zwei Darts darin, ist sie praktisch zu.</p>
<p>In einem Artikel über seine Regeln fürs Finishen unter Druck wird der Profi Stephen Bunting damit wiedergegeben, dass man bei einem verdeckten Ziel entweder etwas härter wirft oder um die Blockade herumspielt. Beides sind Lösungen für Spieler, die ihren Wurf sehr gut kontrollieren.</p>
<p><b>Für dich heißt das in Stufe 2:</b> Härter werfen ist keine Option, denn es verändert genau die Bewegung, die du gerade stabil machst. „Drumherum“ heißt bei dir: auf die T19 wechseln. Das ist die einfachste und verlässlichste Lösung.</p>
<p><b>Eine Faustregel für die Praxis:</b> Wenn du deinen Zielpunkt aus der normalen Wurfposition nicht mehr vollständig siehst, ist die T20 zu. Kein langes Abwägen.</p>
<p>Übrigens: Abpraller kommen auch bei freier Bahn vor, etwa an Drähten oder bei stumpfen Spitzen. Wer viele Abpraller hat, sollte zuerst die Spitzen und den Zustand des Boards prüfen. Glatt polierte Spitzen rutschen leichter an Drähten ab.</p>` },
        { titel: 'Rechnen lernen: was ein guter Wechsel wert ist', html: `<p>Lass uns das Umschalten einmal durchrechnen. Angenommen, nach zwei Darts steckt eine Blockade in der T20.</p>
<p><b>Szenario A, du hältst drauf:</b> Der Dart prallt ab (0), rutscht in die Single 20 (20) oder wird in die 1 oder 5 abgelenkt. Gelegentlich geht er doch in die Triple. Im Schnitt ist das ein unsicherer Dart.</p>
<p><b>Szenario B, du wechselst auf die T19:</b> Freie Bahn. Selbst wenn du die Triple nicht triffst, landest du mit einer ordentlichen Chance in der Single 19 (19 Punkte), sonst in 7 oder 3.</p>
<p>Der Wert liegt nicht in einer einzelnen Aufnahme, sondern in der Summe. Wer pro Einheit fünf- bis zehnmal blockiert ist, verschenkt ohne Wechsel schnell 50 bis 100 Punkte.</p>
<p><b>Noch ein Rechenbeispiel für das Spiel:</b> Die 19 hilft dir auch beim Stellen von Resten. Steht dein Gegner auf 80 und du auf 141, kann eine Aufnahme mit 60, 20 und 19 dir 42 Rest lassen. Das sind 99 Punkte, und 42 ist mit 10 und D16 gut zu checken. Mit diesem Denken beschäftigst du dich in dieser Stufe noch ausführlich.</p>
<p>Heute gilt: Jede Aufnahme bewusst entscheiden, Ziel ansagen, Routine, werfen. Mehr braucht es nicht.</p>` }
      ],
      fehler: [
        { bild: 'Nach dem Wechsel auf die 19 landen viele Darts in der 7 oder 3', ursache: 'Nur der Unterarm wurde gedreht, die Schulter zeigt noch zur 20.', korrektur: 'Oberkörper minimal mitdrehen, bis Schulter, Ellenbogen und Hand auf die 19 zeigen. Füße bleiben stehen.' },
        { bild: 'Die 19 liegt dir ständig zu hoch, Richtung Bull', ursache: 'Ansatzpunkt wie bei der 20, obwohl das Ziel tiefer liegt.', korrektur: 'Ansatzpunkt minimal absenken, Bewegung und Tempo gleich lassen.' },
        { bild: 'Du wechselst erst beim Ausholen um und der Dart geht irgendwohin', ursache: 'Entscheidung und Ausführung vermischen sich.', korrektur: 'Erst entscheiden und ansagen, dann Routine. Bei Zweifel absetzen und neu beginnen.' },
        { bild: 'Du wechselst auch bei freier T20 aus Unsicherheit', ursache: 'Die Blockade-Regel ist nicht klar definiert.', korrektur: 'Faustregel: Nur wenn der Zielpunkt aus der Wurfposition nicht vollständig sichtbar ist.' },
        { bild: 'Linkshänder: Die 19 fühlt sich weit weg an', ursache: 'Für Linkshänder liegt die 19 auf der schwierigeren Seite.', korrektur: 'Die T18 rechts oben als Ausweichfeld testen und das bessere Feld festlegen.' }
      ],
      merke: ['T20 verdeckt? Rest der Aufnahme auf die T19.', 'Entscheidung vor der Routine, nie beim Ausholen.', 'Füße bleiben, Oberkörper und Blick richten sich neu aus.', 'Die 19 ist ein vollwertiges Ziel, kein Notnagel.']
    },
    aufwaermen: { text: 'Schultern und Handgelenke lockern, dann 3 Aufnahmen auf die T20 und 3 Aufnahmen auf die T19, jeweils mit Routine. Achte beim Wechsel auf die Ausrichtung des Oberkörpers.', minuten: 5 },
    drills: [
      { id: 't27-d1', titel: 'Wechsel-Drill', minuten: 10, prio: 1,
        wie: `<p><b>15 Aufnahmen</b>: Die ersten beiden Darts immer auf die T20, der dritte Dart immer auf die T19, egal ob blockiert oder nicht. So trainierst du den Winkelwechsel ganz gezielt.</p>
<p>Zähle, wie oft der dritte Dart im 19er-Segment steckt.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Dritter Dart im 19er-Segment (von 15)' },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Landet der dritte Dart oft in der 7, zeigt deine Schulter noch zur 20. Vor dem Wechsel Oberkörper bewusst neu ausrichten.',
        varianten: { leichter: 'Erst Dart drei auf die große 19 statt auf die Triple, das Segment zählt.', schwerer: 'Nur Darts in der Single 19 oberhalb der Triple oder in der T19 zählen.' } },
      { id: 't27-d2', titel: '19er-Scoring', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> nur auf die T19, Gesamtpunkte zählen. Ziel ist, dass sich die 19 genauso vertraut anfühlt wie die 20.</p>
<p>Vergleiche das Ergebnis mit deinem 15er-Scoring auf die 20.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen auf die 19', max: 2565 },
        ziel: { leicht: 470, normal: 550, schwer: 640 },
        tipp: 'Landen die Darts oberhalb der T19 Richtung Bull, setzt du zu hoch an. Ansatzpunkt etwas absenken, Bewegung gleich lassen.',
        varianten: { leichter: '10 Aufnahmen, Ziele um ein Drittel senken.', schwerer: '20 Aufnahmen; Ziel: Average auf der 19 höchstens 3 Punkte unter dem auf der 20.' } },
      { id: 't27-d3', titel: 'Dreiecks-Wechsel 20, 19, 18', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b>: Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf die T18. Zähle jeden Dart, der im richtigen Segment steckt (Single, Double oder Triple der Zielzahl).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im jeweils richtigen Segment (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Leidet vor allem die 18, drehst du nach der 19 zu wenig zurück. Ziel ansagen und Blick komplett neu setzen.',
        varianten: { leichter: 'Nur 20 und 19 im Wechsel.', schwerer: 'Nur Darts in der Triple oder im inneren Single-Feld zählen.' } },
      { id: 't27-d4', titel: 'Münzwurf-Ansage', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b>. Vor jeder Aufnahme entscheidet eine Münze (oder eine Zufalls-App): Kopf = T20, Zahl = T19. Die ganze Aufnahme geht auf dieses Ziel. Gesamtpunkte zählen.</p>
<p>So übst du, das Ziel ohne Vorbereitung anzunehmen und die Routine trotzdem sauber auszuführen.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
        ziel: { leicht: 470, normal: 550, schwer: 640 },
        tipp: 'Wirst du nach einem Wechsel schlechter, startest du die Routine zu früh. Erst Ziel ansagen, dann Fuß, Atem, Punkt.',
        varianten: { leichter: 'Die Münze entscheidet nur alle zwei Aufnahmen.', schwerer: 'Die Münze entscheidet vor jedem einzelnen Dart.' } },
      { id: 't27-d5', titel: 'Blockade-Entscheidung', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Nach den ersten beiden Darts prüfst du aus der Wurfposition: Ist der Zielpunkt frei, geht Dart drei auf die T20, sonst auf die T19.</p>
<p>Zähle, wie oft der dritte Dart im gewählten Segment steckt. Notiere nebenbei, wie oft du gewechselt hast.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Dritter Dart im gewählten Segment (von 20)' },
        ziel: { leicht: 8, normal: 10, schwer: 12 },
        tipp: 'Zögerst du lange bei der Entscheidung, ist die Regel zu weich. Zielpunkt vollständig sichtbar? Ja oder nein, ohne Abwägen.',
        varianten: { leichter: 'Entscheidung schon nach dem ersten Dart treffen und dann zwei Darts auf das gewählte Ziel.', schwerer: 'Gezählt wird nur, wenn die gesamte Aufnahme 60+ Punkte hat.' } },
      { id: 't27-d6', titel: 'Volle Aufnahmen auf die 19', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T19. Gezählt wird jede Aufnahme, in der <b>alle drei Darts</b> im 19er-Segment stecken.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 19er-Segment (von 15)', max: 15 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fällt meist ein Dart in die 3 (rechts), drehst du beim Release das Handgelenk. Hand gerade auf der Linie zur 19 durchziehen.',
        varianten: { leichter: 'Aufnahmen mit mindestens 2 Darts im Segment zählen.', schwerer: 'Volle Aufnahme nur mit mindestens einer T19.' } },
      { id: 't27-d7', titel: 'Virtueller Gegner auf der 19', minuten: 12, prio: 3,
        wie: `<p>Wie das Spiel gegen den virtuellen Gegner, aber nur auf die T19: Jede Aufnahme mit <b>41 oder mehr</b> bringt dir einen Punkt, jede darunter dem Gegner. Wer zuerst 10 Punkte hat, gewinnt (höchstens 19 Aufnahmen).</p>`,
        eingabe: { typ: 'punkte', label: 'Deine Punkte bei Spielende (10 = gewonnen)', max: 10 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Kommen die Gegnerpunkte vor allem durch Darts in der 3 und 7, streust du seitlich. Prüfe, ob der Dart vor dem Gesicht in der Ziellinie startet.',
        varianten: { leichter: 'Schwelle 30.', schwerer: 'Schwelle 57, also mindestens eine Triple oder drei gute Singles.' } }
    ],
    challenge: { id: 't27-c', titel: 'Freie Entscheidung', minuten: 10,
      wie: `<p><b>12 Aufnahmen</b> Scoring. Jede Aufnahme beginnt auf der T20. Gewechselt wird auf die T19 nur bei echter Blockade, also wenn dein Zielpunkt nicht mehr frei sichtbar ist. Gesamtpunkte zählen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 400, silber: 460, gold: 530 } },
    reflexion: 'Wie oft hast du heute gewechselt? Hat sich der Wechsel nach einigen Aufnahmen natürlicher angefühlt? Liegt dir die 19 vielleicht sogar besser als die 20?',
    hausaufgabe: 'Notiere dir die drei Nachbarpaare: 20 zwischen 5 und 1, 19 zwischen 7 und 3, 18 zwischen 1 und 4. Überlege für jedes Paar, welcher Fehlwurf dich am meisten kostet. Das ist die Seite, auf die du bei diesem Ziel besonders achten musst.'
  },
  {
    tag: 28, stufe: 2, titel: 'Doppel unter leichtem Druck', fokus: 'doppel', minuten: 45, test: false,
    lektion: {
      html: `<p>Vor drei Tagen hast du alle Doppel kennengelernt, in Ruhe und mit festem Budget. Im Spiel ist das anders: Am Doppel hängt das Leg, der Gegner wartet, und jeder Fehlwurf fühlt sich teuer an. Heute bringst du deshalb eine Prise <b>Druck</b> in dein Doppeltraining, bewusst dosiert und mit klaren Regeln.</p>
<p><b>Warum Druck ins Training gehört:</b> In einer Studie lernten Darts-Anfänger unter leichter Anspannung zu werfen. Diese Gruppe hielt ihre Leistung später auch unter starker Anspannung, die Vergleichsgruppe nicht. Wer nur entspannt übt, erlebt Druck im Spiel als Schock. Wer ihn regelmäßig in kleinen Dosen erlebt, gewöhnt sich daran.</p>
<p><b>Wie du Druck allein am Board erzeugst:</b></p>
<ul>
<li><b>Konsequenz:</b> Eine verpasste Chance kostet etwas, etwa einen Strafstrich oder drei Kniebeugen.</li>
<li><b>Ein Dart, eine Chance:</b> Pro Doppel gibt es nur einen einzigen Versuch.</li>
<li><b>Ein sichtbarer Gegner:</b> Jede Aufnahme ohne Treffer bekommt ein unsichtbarer Gegner als Punkt.</li>
<li><b>Die Uhr:</b> Ein Zeitlimit oder ein festes Dart-Budget.</li>
<li><b>Der eigene Rekord:</b> Du greifst deinen besten Wert aus einem früheren Drill an.</li>
</ul>
<p>Das sind Ideen aus der Trainerpraxis, abgeleitet aus der Forschung zum Üben unter Druck. Keine davon ist ein Allheilmittel, aber zusammen machen sie dein Doppeltraining spielnäher.</p>
<p><b>Dein Werkzeugkasten bleibt derselbe:</b> volle Routine vor jeder Aufnahme, Kurzroutine zwischen den Darts und nach jedem Fehlwurf der 3-R-Reset. Neu ist nur, dass du diese Werkzeuge heute unter Anspannung benutzt. Achte besonders darauf, vor einem Doppel nicht länger über dem Ziel zu verharren als vor der T20.</p>
<p><b>Ein Satz zur Motivation:</b> In einem Artikel über seine Regeln fürs Finishen wird der Profi Stephen Bunting damit wiedergegeben, dass das beste Scoring nichts nützt, wenn man das Doppel nicht trifft. Für dich heißt das: Jede Minute Doppeltraining unter leichtem Druck ist gut angelegt.</p>
<p><b>Ehrliche Erwartung:</b> Unter Druck wird deine Quote heute vielleicht etwas niedriger sein als an Tag 25. Das ist kein Rückschritt. Du übst gerade, deine Quote auch dann zu halten, wenn es zählt. Morgen spielst du Bob's 27, ein Spiel, in dem der Druck von ganz allein entsteht.</p>`,
      vertiefung: [
        { titel: 'Die Studie hinter dem Drucktraining', html: `<p>Die bekannteste Untersuchung zum Thema stammt von zwei niederländischen Forschern und erschien 2010. Darts-Anfänger wurden in zwei Gruppen aufgeteilt. Die eine Gruppe trainierte normal am Boden. Die andere trainierte in geringer Höhe an einer Kletterwand, also unter leichter Angst. Danach wurden beide Gruppen unter starker Angst getestet.</p>
<p>Das Ergebnis: Die Gruppe mit dem leichten Drucktraining hielt ihre Leistung. Die Gruppe ohne Drucktraining fiel unter starker Angst ab.</p>
<p>Daten aus dem Profibereich passen dazu. Eine Auswertung von über 32.000 Checkout-Würfen aus der PDC fand im Mittel keinen Leistungseinbruch unter Druck. Wer sehr viel und regelmäßig in Drucksituationen wirft, bricht im Schnitt also nicht ein. Einzelne Spieler reagierten allerdings unterschiedlich.</p>
<p><b>Was die Forschung nicht sagt:</b> Sie sagt nicht, dass jede Form von Druck hilft oder dass mehr Druck immer besser ist. In der Studie war die Anspannung im Training bewusst <b>leicht</b>. Wer sich im Training ständig überfordert, lernt eher Frust als Gelassenheit.</p>
<p><b>Für dein Training heißt das:</b> Dosierte Konsequenzen, kleine Budgets, ein unsichtbarer Gegner. Genug, dass dein Herz etwas schneller schlägt, aber nicht so viel, dass du keine Lust mehr hast. Die Drills von heute sind genau so gebaut. Wenn dich ein Drill zu sehr stresst, nimm die leichtere Variante. Das ist kein Kneifen, sondern richtige Dosierung.</p>` },
        { titel: 'Ein Dart pro Doppel: das Doppel-Rennen', html: `<p>Normalerweise hast du drei Darts pro Doppel. Im Spiel hast du oft nur einen, etwa wenn der erste Dart der Aufnahme ein Setup war oder das Doppel erst mit dem dritten Dart kommt. Genau das trainiert das Doppel-Rennen: <b>je ein Dart auf D1, D2 bis D20 und zum Schluss ein Dart aufs Bullseye</b>, insgesamt 21 Darts.</p>
<p>Diese Abfolge ist kein Kurs-Eigenbau, sondern der Mittelteil der JDC Challenge. Die Junior Darts Corporation wurde 2014 von Steve Brown gegründet und nutzt diesen Test, um die Leistung junger Spieler zu messen. Dort zählt jeder Doppeltreffer 50 Punkte, das Bullseye 100. In Stufe 3 lernst du den kompletten Test kennen. Heute zählst du einfach die Treffer.</p>
<p><b>Warum ein Dart so anders ist:</b> Mit drei Darts darfst du dich herantasten. Der erste Dart zeigt dir, wo du liegst, der zweite korrigiert. Mit einem Dart gibt es kein Herantasten. Jeder Wurf muss mit voller Routine sitzen. Das erzeugt Druck ganz ohne Konsequenzen.</p>
<p><b>Was du realistisch erwarten kannst:</b> Auf deinem Niveau trifft man Doppel mit etwa 5 bis 10 Prozent pro Dart. Auf 42 Darts sind ein bis vier Treffer daher ein normales Ergebnis. Viel wichtiger ist, wie sauber du vor jedem einzelnen Dart deine Routine durchziehst.</p>
<p>Notiere dir, welche Doppel du getroffen hast. Nach einigen Wochen siehst du, ob sich deine Treffer bei bestimmten Doppeln häufen.</p>` },
        { titel: 'Wenn das Herz schneller schlägt', html: `<p>Druck spürt man im Körper: Das Herz klopft, die Hände werden feucht, der Atem wird flacher, manchmal zittert die Wurfhand leicht. Viele Spieler deuten das als Zeichen, dass sie „nicht nervenstark“ sind. Das ist ein Missverständnis.</p>
<p>Diese Reaktionen sind <b>normale Aktivierung</b>. Der Körper stellt sich auf eine wichtige Aufgabe ein. Sie verschwinden nicht durch Training, aber sie verlieren ihren Schrecken, wenn du sie kennst und weißt, was du dann tust.</p>
<p><b>Deine drei Werkzeuge:</b></p>
<ul>
<li><b>Atem-Anker:</b> einmal ruhig ein, länger aus. Nicht die Luft anhalten, das erhöht die Spannung im Oberkörper.</li>
<li><b>Routine:</b> Sie gibt dem Kopf eine vertraute Aufgabe, während der Körper aufgeregt ist.</li>
<li><b>Eigenes Tempo:</b> Auch Stephen Bunting rät laut dem erwähnten Artikel, ruhig zu atmen und beim eigenen Tempo zu bleiben.</li>
</ul>
<p><b>Ein häufiger Fehler unter Druck</b> ist das lange Zielen. Wer über dem Doppel „hängt“, baut Spannung im Arm auf, und der Release wird unsauber. Trainer warnen davor besonders bei Doppeln. Hast du das Gefühl, der Wurf passt nicht, setz ab und starte die Routine neu. Das ist besser als ein verkrampfter Wurf.</p>
<p>Bemerke heute bewusst, wann dein Körper reagiert, etwa wenn der unsichtbare Gegner aufholt. Notiere es nach dem Drill. Mit der Zeit erkennst du deine typischen Druckmomente und kannst sie gezielt üben.</p>` },
        { titel: 'Reset nach dem Fehldoppel', html: `<p>Ein verpasstes Doppel ärgert mehr als ein schwacher Scoring-Dart. Genau deshalb ist der Moment danach so wichtig. Wer den Ärger mitnimmt, wirft den nächsten Dart hastiger, und aus einem Fehlwurf werden drei.</p>
<p><b>Der 3-R-Reset am Doppel:</b></p>
<ol>
<li><b>Registrieren:</b> Wo lag der Dart? Ein Wort: „innen“, „außen“, „links“, „rechts“.</li>
<li><b>Rausatmen:</b> einmal lang aus.</li>
<li><b>Routine:</b> Ziel ansagen, Punkt, Wurf, halten.</li>
</ol>
<p>Der Reset ist eine Kurs-Eigenentwicklung aus bewährten Bausteinen, keine wissenschaftlich getestete Methode. Übe ihn heute nach jedem einzelnen Fehldoppel, auch wenn das übertrieben wirkt. Unter Druck greift nur, was vorher automatisch geworden ist.</p>
<p><b>Das Wort nach dem Fehlwurf ist Information.</b> „Außen“ ist beim Doppel harmlos: Dein Rest bleibt gleich. „Innen“ verändert im Spiel den Rest, und du musst neu rechnen. Häufen sich Fehlwürfe auf einer Seite, ist das ein Muster und kein Pech. Dann lohnt nach dem Drill ein Blick auf Stand und Ausrichtung.</p>
<p><b>Was du nicht tust:</b> nach einem einzelnen Fehldoppel an der Technik schrauben. Ein Dart ist Zufall, ein Muster ist eine Information. Diese Unterscheidung vertiefst du in dieser Stufe noch an deinem Selbstanalyse-Tag.</p>
<p>Und noch etwas: Ein Treffer verdient ebenfalls einen kurzen Moment. Nimm ihn bewusst wahr, bevor du weitermachst. Auch Freude kann den nächsten Dart beschleunigen.</p>` },
        { titel: 'Konsequenzen mit Maß', html: `<p>Strafen und Neustarts sind im Darts-Training nichts Neues. Viele bekannte Trainingsspiele arbeiten damit: Bei Rock Around the Clock geht es nach drei Fehlwürfen eine Zahl zurück, bei Frustration darf man mit dem dritten Dart nur aufs Doppel, wenn die ersten beiden genug Punkte gebracht haben, bei Bullseye 500 beginnt man nach jedem Fehlwurf von vorn, und bei Thriller setzt eine Aufnahme ohne Treffer den ganzen Stand auf null. Viele dieser Spiele sind für spätere Stufen gedacht, aber das Prinzip ist dasselbe: Ein Fehler kostet etwas, und deshalb fühlt sich der nächste Dart wichtiger an.</p>
<p><b>Für Stufe 2 gilt: kleine Konsequenzen.</b> Ein Strafstrich, drei Kniebeugen, ein verlorener Punkt an den unsichtbaren Gegner. Das reicht, um Anspannung zu erzeugen, ohne dich zu entmutigen.</p>
<p><b>Drei Regeln für körperliche Konsequenzen:</b></p>
<ul>
<li>Nur, wenn sie dir guttun. Wer Knie- oder Rückenprobleme hat, nimmt Strafstriche.</li>
<li>Kurz und ruhig ausführen und danach einmal durchatmen, bevor du wieder an die Linie gehst.</li>
<li>Schmerz ist ein Stoppsignal. Keine Übung rechtfertigt Training mit Schmerzen.</li>
</ul>
<p>Wichtig ist auch, dass du die Konsequenz <b>vorher</b> festlegst und dann durchziehst. Eine Strafe, die man sich nachträglich schenkt, erzeugt beim nächsten Mal keinen Druck mehr.</p>` }
      ],
      fehler: [
        { bild: 'Vor dem Doppel zielst du deutlich länger als vor der T20', ursache: 'Druck verwandelt die Routine in ein Zögern.', korrektur: 'Gleiche Zielzeit wie bei der T20. Passt es nicht, absetzen und die Routine neu starten.' },
        { bild: 'Nach einem knapp verpassten Doppel wirfst du die nächsten Darts hastig', ursache: 'Ärger beschleunigt den Takt.', korrektur: 'Nach jedem Fehldoppel der 3-R-Reset: Lage benennen, lang ausatmen, Routine.' },
        { bild: 'Beim Doppel-Rennen mit einem Dart fallen viele Darts nach innen', ursache: 'Vorsicht: Du zielst auf die innere Kante, um nicht „ins Aus“ zu werfen.', korrektur: 'Mitte oder äußere Hälfte des Doppelfeldes anvisieren. Außen vorbei kostet im Spiel nichts.' },
        { bild: 'Unter Konsequenz wird der Wurf steif und kurz', ursache: 'Du hältst die Luft an und bremst die Bewegung ab.', korrektur: 'Vor dem Wurf bewusst ausatmen und den Follow-through bis zum Ziel durchziehen.' },
        { bild: 'Mit Druck bist du sofort deutlich schlechter und verlierst die Lust', ursache: 'Die Dosis ist zu hoch.', korrektur: 'Die leichtere Variante wählen. Drucktraining wirkt in kleinen Dosen, nicht als Überforderung.' }
      ],
      merke: ['Leichter Druck im Training macht dich im Spiel stabiler.', 'Gleiche Zielzeit am Doppel wie an der T20.', 'Nach jedem Fehldoppel: registrieren, rausatmen, Routine.', 'Herzklopfen ist Aktivierung, kein Versagen.']
    },
    aufwaermen: { text: 'Schultern lockern, dann je 3 Darts auf D20, D16, D10 und D8. Danach eine Aufnahme auf die T20 und eine auf dein Lieblingsdoppel, beide mit vollständiger Routine.', minuten: 5 },
    drills: [
      { id: 't28-d1', titel: 'Doppel-Duell gegen den Strich', minuten: 12, prio: 1,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf dein Lieblingsdoppel. Jede Aufnahme mit mindestens einem Treffer ist ein Punkt für dich. Jede Aufnahme ohne Treffer ist ein Strich für deinen unsichtbaren Gegner. Schreib beide Spalten gut sichtbar auf.</p>
<p>Eingetragen werden deine Doppeltreffer. Die Strichliste des Gegners ist dein Druck.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dem Lieblingsdoppel (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirst du schneller, je länger die Strichliste wird, greift dein Reset nicht. Nach jedem Strich einen halben Schritt zurück und neu ansetzen.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld außen nur knapp verfehlen.', schwerer: 'Der Gegner bekommt auch einen Strich, wenn dein Treffer erst mit dem dritten Dart kommt.' } },
      { id: 't28-d2', titel: 'Doppel-Rennen mit einem Dart', minuten: 10, prio: 2,
        wie: `<p>Je <b>ein Dart</b> auf D1, D2, D3 bis D20 und zum Schluss ein Dart aufs Bullseye, insgesamt 21 Darts. Danach das Ganze ein zweites Mal, also <b>42 Darts</b>. Vor jedem einzelnen Dart die volle Routine.</p>
<p>Zähle alle Treffer. Notiere zusätzlich, welche Doppel du getroffen hast.</p>`,
        eingabe: { typ: 'treffer', von: 42, label: 'Treffer im Doppel-Rennen (von 42)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du im zweiten Durchgang die Konzentration, ist die Routine kürzer geworden. Vor jedem Dart Ziel laut ansagen.',
        varianten: { leichter: 'Nur ein Durchgang, dafür bei jedem Doppel zwei Darts.', schwerer: 'Rückwärts von D20 nach D1, dann Bull.' } },
      { id: 't28-d3', titel: 'Doppel mit Konsequenz', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> im Wechsel auf die D20 und die D16. Lege vorher eine kleine Konsequenz fest: Jede Aufnahme ohne Treffer kostet drei Kniebeugen oder, wenn dir das körperlich nicht guttut, einen Strafstrich auf deinem Zettel.</p>
<p>Zähle alle Doppeltreffer.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Treffer auf D20 und D16 (von 60)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Wird der Wurf nach einer Konsequenz kurz und steif, hältst du die Luft an. Vor dem nächsten Dart bewusst ausatmen.',
        varianten: { leichter: 'Konsequenz erst nach zwei Aufnahmen ohne Treffer hintereinander.', schwerer: 'Jede Aufnahme ohne Treffer kostet zusätzlich einen schon gezählten Treffer.' } },
      { id: 't28-d4', titel: 'Doppel nach Würfel', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b>. Vor jeder Aufnahme entscheidet ein Würfel (oder eine Zufalls-App) über das Doppel: 1 = D20, 2 = D16, 3 = D10, 4 = D8, 5 = D12, 6 = D18. Die ganze Aufnahme geht auf dieses Doppel.</p>
<p>Zähle alle Treffer. So übst du, ein Ziel ohne Vorbereitung anzunehmen, wie gleich morgen bei Bob's 27.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf den Würfel-Doppeln (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 4 },
        tipp: 'Leidet vor allem die D10 rechts, ist dein Oberkörper nicht mitgedreht. Füße bleiben, Schulter zeigt auf das neue Doppel.',
        varianten: { leichter: 'Der Würfel entscheidet nur zwischen D20 und D16 (gerade Zahl = D20).', schwerer: 'Der Würfel entscheidet vor jedem einzelnen Dart.' } },
      { id: 't28-d5', titel: 'Zeit-Doppel', minuten: 10, prio: 3,
        wie: `<p>Stell einen Timer auf <b>8 Minuten</b>. Wirf so lange auf die D20 (oder dein Lieblingsdoppel) und zähle alle Treffer. Die Routine bleibt vollständig, auch wenn die Uhr läuft.</p>
<p>Die Uhr erzeugt Druck, aber dein Tempo bestimmst du selbst.</p>`,
        eingabe: { typ: 'punkte', label: 'Doppeltreffer in 8 Minuten', max: 100 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirst du mit der Uhr im Nacken schneller, verlierst du mehr, als du gewinnst. Eigenes Tempo halten, die Zahl der Darts ist zweitrangig.',
        varianten: { leichter: '10 Minuten auf die D20, zusätzlich zählen Darts im Single direkt innen am Doppel.', schwerer: '8 Minuten im Wechsel D20 und D3, jeweils eine Aufnahme.' } },
      { id: 't28-d6', titel: 'Reset nach jedem Fehldoppel', minuten: 12, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> im Wechsel auf die D18 und die D12. Nach <b>jedem</b> Dart, der das Doppel verfehlt, machst du den 3-R-Reset: Lage in einem Wort benennen, lang ausatmen, Kurzroutine.</p>
<p>Zähle alle Treffer und notiere, welches Wort du am häufigsten gesagt hast.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D18 und D12 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Sagst du fast immer „innen“, zielst du zu vorsichtig auf die innere Kante. Mitte des Doppelfeldes anvisieren.',
        varianten: { leichter: 'Reset nur nach der ganzen Aufnahme ohne Treffer.', schwerer: 'Zusätzlich darf jeder Reset höchstens fünf Sekunden dauern, du stoppst mit.' } },
      { id: 't28-d7', titel: 'Rekord-Jagd im Doppel-Rundgang', minuten: 10, prio: 3,
        wie: `<p>Wiederhole den Doppel-Rundgang von Tag 25: je <b>3 Darts</b> auf D1 bis D20 und zum Schluss 3 Darts aufs Bullseye, insgesamt 63 Darts. Dein Gegner ist heute dein eigener Wert von damals.</p>
<p>Zähle alle Treffer und vergleiche.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppeltreffer im Rundgang (von 63)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Denkst du während des Rundgangs ständig an deinen alten Wert, verlierst du die Konzentration. Nur das aktuelle Doppel zählt.',
        varianten: { leichter: 'Nur D1 bis D10 plus Bull und mit der ersten Hälfte von damals vergleichen.', schwerer: 'Jede Runde ohne Treffer löscht einen schon gezählten Treffer.' } }
    ],
    challenge: { id: 't28-c', titel: 'Kursdoppel-Sprint', minuten: 10,
      wie: `<p>Triff der Reihe nach <b>D20, D16, D10, D8 und D4</b>. Erst nach einem Treffer geht es zum nächsten Doppel. Du hast genau <b>45 Darts</b> (15 Aufnahmen).</p>
<p>Eingetragen wird die Zahl der geschafften Doppel (0 bis 5).</p>`,
      eingabe: { typ: 'punkte', label: 'Geschaffte Doppel in 45 Darts (von 5)', max: 5 },
      medaillen: { bronze: 2, silber: 3, gold: 4 } },
    reflexion: 'In welchem Drill hast du den Druck am stärksten gespürt, und woran hast du ihn im Körper gemerkt? Hat der Reset nach dem Fehldoppel geholfen, ruhig zu bleiben?',
    hausaufgabe: 'Spiel abends einmal im Kopf durch: Du stehst auf 32 Rest, dein Gegner auf 40. Stell dir deine Routine, das Ausatmen und den Dart in der D16 so genau wie möglich vor. Drei Durchgänge, jeweils mit geschlossenen Augen.'
  },
  {
    tag: 29, stufe: 2, titel: 'Bob\'s 27', fokus: 'doppel', minuten: 45, test: false,
    lektion: {
      html: `<p><b>Bob's 27</b> ist eines der bekanntesten Doppel-Trainingsspiele überhaupt. Erfunden hat es der frühere Profi Bob Anderson. Es ist hart, ehrlich und gerade deshalb so beliebt: Es zeigt dir unbarmherzig, wie sicher deine Doppel wirklich sind.</p>
<p><b>Die Regeln (so gelten sie im ganzen Kurs):</b></p>
<ul>
<li>Du startest mit <b>27 Punkten</b>.</li>
<li>Du wirfst der Reihe nach auf <b>D1, D2, D3 bis D20</b> und zum Schluss auf das <b>Bullseye</b>, jeweils mit <b>3 Darts</b>.</li>
<li>Jeder Treffer bringt den <b>Wert des Doppels</b> als Pluspunkte: D1 = 2, D2 = 4 bis D20 = 40, Bullseye = 50. Drei Treffer zählen dreifach.</li>
<li>Triffst du in einer Runde <b>kein einziges Mal</b>, wird der Wert des Doppels einmal <b>abgezogen</b>.</li>
<li>Fällst du auf <b>0 oder weniger</b>, ist das Spiel vorbei.</li>
</ul>
<p><b>Beispiel:</b> Du verfehlst D1 (27 − 2 = 25), triffst D2 einmal (25 + 4 = 29), verfehlst D3 (29 − 6 = 23), verfehlst D4 (23 − 8 = 15) und verfehlst D5 (15 − 10 = 5). Jetzt brauchst du die D6 unbedingt, sonst endet das Spiel in Runde 6.</p>
<p><b>Warum dieses Spiel so wertvoll ist:</b> Bob's 27 trainiert nicht nur alle Doppel, sondern auch <b>Druck</b>. Ab einem niedrigen Punktestand fühlt sich jeder Dart an wie ein Matchdart. Genau das erlebst du im echten Spiel. Wer hier seine Routine durchzieht, hat sie auch in der Liga.</p>
<p><b>Ehrliche Einordnung:</b> Modellrechnungen zeigen, dass Spieler mit weniger als etwa 15 Prozent Doppelquote fast immer vor D20 ausscheiden. In Stufe 2 endet das Spiel deshalb meist irgendwo zwischen D5 und D10. Das ist kein Versagen, sondern dein Ausgangswert. Darum trägst du heute ein, <b>in welcher Runde</b> dein Spiel endete.</p>
<p>Zusätzlich spielst du heute <b>Bob's 27 light</b>: gleiche Ziele, aber das Spiel endet nie. So übst du alle 21 Runden, auch die, die du im echten Spiel noch selten erreichst.</p>`,
      vertiefung: [
        { titel: 'Die Mathematik von Bob\'s 27', html: `<p>Bob's 27 ist streng, weil die Abzüge schnell wachsen. Wer die ersten vier Doppel verfehlt, hat nach D4 nur noch 7 Punkte (27 − 2 − 4 − 6 − 8). Die D5 kostet 10, also ist ohne Treffer in Runde 5 Schluss.</p>
<p><b>Wie viele Treffer brauchst du für Runde 8?</b> Ein Beispiel: Du triffst nur die D3 und die D5 je einmal und verfehlst den Rest bis D7. Dann rechnest du 27 − 2 − 4 + 6 − 8 + 10 − 12 − 14 = 3. Du bist noch im Spiel und erreichst die D8. Zwei Treffer in den ersten sieben Runden reichen also, wenn sie an der richtigen Stelle fallen.</p>
<p>Das zeigt die Logik des Spiels: Frühe Treffer sind wenig wert, verlängern aber dein Leben. Späte Treffer sind viel wert, aber du musst sie erst einmal erreichen.</p>
<p><b>Das Maximum:</b> Wer jeden Dart trifft, holt 27 + 3 × 420 für D1 bis D20 plus 3 × 50 für das Bull, also <b>1.437 Punkte</b>. Das schafft niemand.</p>
<p><b>Eine grobe Einordnung</b> aus Modellrechnungen, keine gemessenen Werte: Ausscheiden vor D20 ist typisch für Einsteiger. Überleben mit bis zu 100 Punkten ist Kneipenniveau, 100 bis 250 Ligaspieler, 250 bis 400 Top-Amateur, darüber Profi-Bereich. Ein Ratgeber nennt 400 als gut und 600 als sehr gut. Für Stufe 2 ist „frühestens in Runde 8 ausscheiden“ ein starkes Ziel.</p>` },
        { titel: 'Bob\'s 27 light: warum es zwei Versionen gibt', html: `<p>Das Problem der Originalversion für Einsteiger ist offensichtlich: Wer nach fünf oder sechs Runden ausscheidet, wirft nie auf die D12, D17 oder das Bull. Genau diese Doppel bleiben dann ungeübt.</p>
<p>Deshalb nutzt der Kurs in Stufe 1 und 2 zusätzlich <b>Bob's 27 light</b>. Die Regeln sind dieselben, mit einem Unterschied: <b>Das Spiel endet nie.</b> Fällst du unter null, spielst du einfach weiter, bis das Bull geworfen ist. Gezählt wird die Zahl der Runden, in denen du mindestens einen Treffer hattest, von 0 bis 21. Den Endstand kannst du zusätzlich notieren, auch wenn er negativ ist.</p>
<p>Die Recherche für diesen Kurs empfiehlt genau so eine entschärfte Version für Einsteiger. Andere Varianten, die du vielleicht kennst, lassen ebenfalls Minuspunkte zu oder spielen nur einige ausgewählte Doppel mehrmals.</p>
<p><b>Wichtig ist die klare Trennung:</b> „Bob's 27“ heißt im Kurs immer die Originalversion mit Ende bei 0 oder darunter. Die Light-Version ist immer als solche benannt. Ab Stufe 3 ist das Original der Maßstab, die Light-Version gibt es dann nur noch als leichtere Variante.</p>
<p>Light ist übrigens kein Spiel ohne Druck. Jede Runde ohne Treffer fühlt sich schlecht an, und du willst die Zahl der getroffenen Runden steigern. Es ist nur ein Spiel, das dich nicht nach fünf Minuten nach Hause schickt.</p>` },
        { titel: 'Die kleinen Doppel: wo dein Spiel entschieden wird', html: `<p>In Stufe 2 entscheidet sich Bob's 27 in den ersten fünf bis acht Runden. Die kleinen Doppel D1 bis D8 sind deshalb heute besonders wichtig, und sie liegen über das ganze Board verteilt.</p>
<ul>
<li><b>D1</b> liegt oben, direkt rechts neben der 20.</li>
<li><b>D2</b> liegt unten rechts, zwischen 15 und 17.</li>
<li><b>D3</b> liegt ganz unten, zwischen 17 und 19.</li>
<li><b>D4</b> liegt oben rechts, zwischen 18 und 13.</li>
<li><b>D5</b> liegt oben links, direkt neben der 20.</li>
<li><b>D6</b> liegt ganz rechts, <b>D7</b> unten links, <b>D8</b> links.</li>
</ul>
<p>Du springst also in den ersten Runden kreuz und quer über das Board. Jedes Doppel verlangt einen anderen Winkel und eine neue Ausrichtung. Wer das nicht gewohnt ist, verliert hier die meisten Punkte.</p>
<p>Wie schwer gerade die kleinen Zahlen sind, zeigt eine Statistik aus dem Profibereich: Die D1 wurde von PDC-Spielern seit 2017 nur mit 35,7 Prozent getroffen, die D3 und die D5 lagen laut derselben Analyse noch darunter. Profis treffen diese Doppel also schlechter als ihre Lieblingsdoppel. Für dich gilt das erst recht.</p>
<p>Darum gibt es heute einen eigenen Drill für D1 bis D5. Wer dort zwei Treffer mehr landet, kommt in Bob's 27 oft mehrere Runden weiter.</p>` },
        { titel: 'Druck ist trainierbar', html: `<p>Bob's 27 erzeugt Druck auf natürliche Weise: Je tiefer dein Punktestand, desto mehr hängt am nächsten Dart. Das ist gewollt, und es hat einen guten Grund.</p>
<p>In einer Studie lernten Darts-Anfänger das Werfen unter zwei Bedingungen. Die eine Gruppe trainierte normal, die andere unter leichter Angst: Sie warf von einer niedrigen Position an einer Kletterwand. Anschließend wurden beide Gruppen unter starker Angst getestet. Die Gruppe mit leichtem Drucktraining hielt ihre Leistung, die andere fiel ab.</p>
<p>Die Lehre daraus: <b>Wer nur entspannt trainiert, ist auf Druck nicht vorbereitet.</b> Wer regelmäßig unter leichtem Druck übt, gewöhnt sich daran. Auch die Profi-Daten passen dazu: Bei sehr geübten Spielern war im Mittel kein Einbruch unter Druck messbar.</p>
<p><b>So nutzt du Bob's 27 als Drucktraining:</b></p>
<ul>
<li>Nimm das Spiel ernst. Kein Neustart, wenn es schlecht beginnt.</li>
<li>Achte gerade bei niedrigem Punktestand auf deine Routine. Genau dann wird sie gern übersprungen.</li>
<li>Bemerke die Anspannung, ohne sie zu bekämpfen. Herzklopfen und feuchte Hände sind normale Aktivierung, kein Zeichen von Schwäche.</li>
</ul>
<p>Nach dem Spiel notierst du, in welcher Runde du am nervösesten warst. Diese Information ist so wertvoll wie die Punktzahl.</p>` },
        { titel: 'Taktik und Einstellung für dein Spiel', html: `<p>Bob's 27 hat keine echte Taktik, denn das Ziel ist immer vorgegeben. Trotzdem gibt es eine richtige Einstellung.</p>
<p><b>Jede Runde ist neu.</b> Ein verpasstes Doppel ist kein Grund, das nächste hektisch zu werfen. Nach einer Runde ohne Treffer machst du den 3-R-Reset: registrieren, rausatmen, Routine.</p>
<p><b>Ziel neu einrichten.</b> Weil jedes Doppel woanders liegt, nimmst du dir vor jeder Runde zwei Sekunden: Ziel ansagen, Oberkörper ausrichten, Blick auf die Mitte des Doppelfeldes. Die Füße bleiben dabei stehen.</p>
<p><b>Nicht rechnen beim Werfen.</b> Den Punktestand schreibst du nach der Runde auf. Während der Runde denkst du nur an den nächsten Dart. Wer beim Ausholen „ich habe nur noch 5 Punkte“ denkt, wirft selten gut.</p>
<p><b>Ehrlich bleiben.</b> Ein Dart, der auf dem Draht liegt und nicht eindeutig im Doppel steckt, zählt nicht. Ehrliche Werte sind die Grundlage dafür, dass die Akademie deinen Plan richtig anpasst.</p>
<p>Und zum Schluss: Notiere dein Ergebnis mit Datum. Bob's 27 ist ein Spiel, das du über Monate immer wieder spielen wirst. Die Entwicklung deiner Endrunde ist einer der schönsten Fortschrittsbeweise, die es im Darts gibt.</p>` }
      ],
      fehler: [
        { bild: 'Bei niedrigem Punktestand werden die Würfe hastig', ursache: 'Druck verkürzt die Routine oder lässt sie ganz ausfallen.', korrektur: 'Gerade jetzt die volle Routine vor dem ersten Dart der Runde, dann die Kurzroutine.' },
        { bild: 'Die Darts landen bei D2 und D3 zu tief und fallen aus dem Board', ursache: 'Bei unteren Zielen wird der Wurf abgebremst.', korrektur: 'Voll ausstrecken, die Hand zeigt nach dem Wurf auf das Doppel.' },
        { bild: 'D1 und D5 gehen in die 20', ursache: 'Die Gewohnheit zieht den Arm zum Hauptziel.', korrektur: 'Ziel laut ansagen und den Oberkörper bewusst nach rechts bzw. links ausrichten.' },
        { bild: 'Viele Darts fallen innen ins Single-Feld', ursache: 'Du zielst vorsichtig auf die innere Kante des Doppels.', korrektur: 'Die Mitte oder sogar die äußere Hälfte des Doppelfeldes anvisieren.' },
        { bild: 'Nach dem Ausscheiden willst du sofort neu starten', ursache: 'Frust und der Wunsch, das Ergebnis zu korrigieren.', korrektur: 'Ergebnis notieren und erst den nächsten Drill machen. Ein Ergebnis pro Tag zählt.' }
      ],
      merke: ['Start 27, D1 bis D20 plus Bull, je 3 Darts.', 'Treffer: plus Doppelwert je Treffer. Kein Treffer: einmal minus Doppelwert.', 'Bei 0 oder weniger ist Schluss.', 'Light-Version: gleiche Ziele, aber das Spiel endet nie.']
    },
    aufwaermen: { text: 'Schultern lockern, dann einmal um das Board: je 2 Darts auf D1, D2, D3, D4 und D5. Danach 2 Aufnahmen auf dein Lieblingsdoppel.', minuten: 6 },
    drills: [
      { id: 't29-d1', titel: 'Bob\'s 27 light', minuten: 14, prio: 1,
        wie: `<p>Je <b>3 Darts</b> auf D1 bis D20 und dann 3 Darts aufs Bullseye, insgesamt 63 Darts. Das Spiel endet <b>nicht</b> bei null, du spielst immer alle 21 Runden.</p>
<p>Gezählt wird die Zahl der Runden, in denen du <b>mindestens einen Treffer</b> hattest. Notiere zusätzlich deinen Endstand nach den Regeln von Bob's 27, auch wenn er negativ ist.</p>`,
        eingabe: { typ: 'punkte', label: 'Runden mit mindestens einem Treffer (von 21)', max: 21 },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Bleiben die Treffer vor allem in der zweiten Hälfte aus, lässt deine Konzentration nach. Nach D10 eine kurze Pause einlegen.',
        varianten: { leichter: 'Nur D1 bis D10 plus Bull, also 11 Runden.', schwerer: 'Gezählt werden Runden mit mindestens zwei Treffern.' } },
      { id: 't29-d2', titel: 'Lieblingsdoppel sichern', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16 oder dein Lieblingsdoppel aus dem Doppel-Rundgang. Zähle die Treffer. So sammelst du Selbstvertrauen für die Challenge.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dem Lieblingsdoppel (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen alle Fehlwürfe nach innen, zielst du zu vorsichtig. Die Mitte des Doppelfeldes anvisieren.',
        varianten: { leichter: '30 Darts.', schwerer: 'Ein Treffer zählt nur, wenn er mit dem ersten oder zweiten Dart der Aufnahme fällt.' } },
      { id: 't29-d3', titel: 'Die kleinen Doppel D1 bis D5', minuten: 8, prio: 2,
        wie: `<p>Je <b>6 Darts</b> (2 Aufnahmen) auf D1, D2, D3, D4 und D5, insgesamt 30 Darts. Zähle alle Treffer.</p>
<p>Genau diese Doppel entscheiden in Stufe 2, wie weit du bei Bob's 27 kommst.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf D1 bis D5 (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Gehen die Darts bei D1 und D5 in die 20, zieht dich die Gewohnheit zum Hauptziel. Ziel ansagen und Oberkörper bewusst ausrichten.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp am Doppel vorbeigehen.', schwerer: 'Rückwärts von D5 nach D1 und danach noch einmal vorwärts, 60 Darts.' } },
      { id: 't29-d4', titel: 'Bob\'s 27 mit Kursdoppeln', minuten: 10, prio: 2,
        wie: `<p>Eine kurze Variante: Je <b>3 Darts</b> auf D20, D16, D10 und D8, und das dreimal hintereinander, insgesamt 36 Darts. Zähle alle Treffer.</p>
<p>Diese vier Doppel sind die, auf denen du in den nächsten Wochen die meisten Legs beendest.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Treffer auf D20, D16, D10, D8 (von 36)' },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Leidet die D10 (rechts) am meisten, steht dein Arm bei seitlichen Zielen nicht auf der Linie. Schulter mitdrehen.',
        varianten: { leichter: 'Nur D20 und D16, je 18 Darts.', schwerer: 'Mit Punktestand nach Bob-Regeln ab 27; bei 0 oder darunter ist der Drill beendet und du trägst die bis dahin erzielten Treffer ein.' } },
      { id: 't29-d5', titel: 'Die zweite Hälfte: D6 bis D20', minuten: 10, prio: 3,
        wie: `<p>Je <b>3 Darts</b> auf D6, D7, D8 bis D20, insgesamt 45 Darts. Zähle alle Treffer.</p>
<p>Diese Runden erreichst du bei Bob's 27 bald regelmäßig. Hier wird es teurer: D10 kostet schon 20 Punkte, D20 sogar 40.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D6 bis D20 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leiden die Doppel unten links (D7, D16, D8), dreht sich dein Körper nicht weit genug. Füße bleiben, Oberkörper richtet sich aus.',
        varianten: { leichter: 'Nur die geraden Doppel D6 bis D20, je 6 Darts.', schwerer: 'Rückwärts von D20 nach D6, und eine Runde ohne Treffer löscht einen schon gezählten Treffer.' } },
      { id: 't29-d6', titel: 'Fünf Leben auf D8', minuten: 10, prio: 3,
        wie: `<p>Du hast <b>5 Leben</b>. Wirf Aufnahmen auf die D8. Jede Aufnahme ohne Treffer kostet ein Leben. Zähle alle Treffer, bis das letzte Leben weg ist (höchstens 20 Aufnahmen).</p>
<p>So entsteht Druck wie in Bob's 27, nur auf einem einzigen Doppel.</p>`,
        eingabe: { typ: 'punkte', label: 'Treffer auf D8, bis alle Leben weg sind', max: 60 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Wirst du nach jedem verlorenen Leben schneller, greift dein Reset nicht. Nach jedem Lebensverlust einen Schritt zurück und neu ansetzen.',
        varianten: { leichter: '7 Leben.', schwerer: '3 Leben.' } },
      { id: 't29-d7', titel: 'Die Bull-Runde', minuten: 10, prio: 3,
        wie: `<p>Die letzte Runde von Bob's 27 ist das Bull. Wirf <b>15 Aufnahmen (45 Darts)</b> auf das Bull und zähle jeden Dart im Single-Bull (25) oder Bullseye (50).</p>
<p>Zum Vergleich: Ein Ratgeber nennt für 30 Darts nur aufs Bullseye etwa 1 Treffer für Anfänger und 2 für Kneipenspieler. Hier zählt der ganze Bull-Bereich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im Bull, 25 oder 50 (von 45)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Fallen die Darts vor allem unter das Bull, sackt dein Ellenbogen ab. Hand nach dem Wurf zum Ziel zeigen lassen.',
        varianten: { leichter: '30 Darts, Ziele um ein Drittel senken.', schwerer: 'Nur das Bullseye (50) zählt.' } }
    ],
    challenge: { id: 't29-c', titel: 'Bob\'s 27', minuten: 10,
      wie: `<p>Eine komplette Partie <b>Bob's 27</b> nach den Regeln aus der Lektion: Start 27, D1 bis D20 und Bullseye, Ende bei 0 oder darunter.</p>
<p>Trage die Runde ein, in der das Spiel endete: D1 = 1 bis D20 = 20, Bull-Runde = 21. Hast du alles überstanden, trägst du 22 ein und notierst deine Endpunktzahl als neuen Vergleichswert.</p>`,
      eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
      medaillen: { bronze: 6, silber: 8, gold: 11 } },
    reflexion: 'In welcher Runde warst du am nervösesten? Hast du deine Routine bei niedrigem Punktestand durchgezogen oder verkürzt?',
    hausaufgabe: 'Rechne einmal auf Papier: Welche Treffer hättest du in deinem heutigen Spiel zusätzlich gebraucht, um die D10 zu erreichen? Diese kleine Rechnung zeigt dir, wie viel ein einzelner früher Treffer wert ist.'
  },
  {
    tag: 30, stufe: 2, titel: 'Die Doppel-Kette: D16, D8, D4', fokus: 'checkout', minuten: 45, test: false,
    lektion: {
      html: `<p>Bisher hast du Doppel als einzelne Ziele trainiert. Heute lernst du, wie sie im Spiel zusammenhängen. Denn ein Fehlwurf auf das Doppel ist nicht das Ende einer Aufnahme. Oft bleibt ein neues Doppel übrig, wenn du weißt, wohin du schauen musst.</p>
<p><b>Die wichtigste Regel für Reste bis 40:</b> Ist dein Rest gerade, ist das Doppel genau die Hälfte. 40 Rest heißt D20, 32 heißt D16, 24 heißt D12, 16 heißt D8. Ist dein Rest ungerade, brauchst du zuerst eine Single. Das ist das Thema eines späteren Tages.</p>
<p><b>Die 32er-Kette:</b> Du stehst auf 32 und wirfst auf die D16. Der Dart fällt nach innen in die Single 16. Jetzt bleiben 16 Rest, also D8. Fällt der nächste Dart in die Single 8, bleiben 8 Rest, also D4. Dann D2, dann D1. Die 32 lässt sich so oft halbieren, dass nach jedem Fehlwurf nach innen wieder ein Doppel übrig bleibt. Deshalb gilt die 32 bei vielen Spielern als idealer Rest.</p>
<p><b>Die 40er-Kette ist kürzer:</b> 40 (D20) wird nach einer Single 20 zu 20 (D10), nach einer Single 10 zu 10 (D5). Fällt dann die Single 5, bleibt 5 Rest, und der ist ungerade.</p>
<p><b>Bust, also überworfen:</b> Kommst du unter null, bleibt genau 1 Punkt übrig oder erreichst du die Null ohne Doppel, zählt die ganze Aufnahme nicht. Du stehst wieder auf dem Rest vor dieser Aufnahme. Bei 32 Rest ist zum Beispiel ein Dart in die T16 (48 Punkte) ein Bust.</p>
<p><b>Der Ablauf am Board:</b> Nach jedem Dart neu rechnen, Ziel ansagen, dann Routine. Nie mit der alten Rechnung weiterwerfen. Wer nach einer Single 16 aus Gewohnheit noch einmal auf die D16 wirft, hat 32 Punkte auf 16 Rest geworfen und sich überworfen.</p>
<p>Heute spielst du Durchgänge mit echten Regeln: drei Darts, Double Out, Bust beendet den Durchgang. So entsteht zum ersten Mal das Gefühl eines echten Checkouts.</p>`,
      vertiefung: [
        { titel: 'Warum Halbieren so wertvoll ist', html: `<p>Die Idee, Reste zu bevorzugen, die sich oft halbieren lassen, ist alt. Schon in einer Arbeit aus dem Jahr 1982 wird darauf hingewiesen, dass Reste wie 2, 4, 8, 16 und 32 besonders günstig sind. Der Grund ist einfach und rein mathematisch.</p>
<p>Ein Dart, der auf ein Doppel geworfen wird, landet meist an einer von drei Stellen: im Doppel, außen daneben oder innen in der Single. Außen daneben ändert nichts am Rest. Innen in der Single halbiert den Rest. Ist der halbierte Rest wieder gerade, hast du sofort ein neues Doppel und brauchst keinen Stellungswurf.</p>
<p><b>Ein Vergleich:</b></p>
<ul>
<li>Von <b>32</b> aus kannst du viermal nach innen fallen und hast trotzdem immer ein Doppel: 16, 8, 4, 2.</li>
<li>Von <b>40</b> aus geht das nur zweimal: 20, 10, dann bleibt die ungerade 5.</li>
<li>Von <b>36</b> (D18) aus nur einmal: 18, dann die ungerade 9.</li>
<li>Von <b>24</b> (D12) aus zweimal: 12, 6, dann die ungerade 3.</li>
</ul>
<p>Das heißt nicht, dass die D16 automatisch dein bestes Doppel ist. Es heißt nur: Wenn du zwischen zwei gleich guten Wegen wählen kannst, ist der mit der längeren Kette der sicherere. Mit drei Darts in der Hand kann diese Sicherheit den Unterschied zwischen Checkout und Aufnahme ohne Ergebnis ausmachen.</p>` },
        { titel: 'Die Schulen: D20 oder D16?', html: `<p>Unter Dartspielern gibt es zwei verbreitete Lager: Die einen lieben die 40, die anderen die 32. Beide haben gute Argumente.</p>
<p><b>Für die D20 spricht:</b> Sie liegt oben, genau dort, wo du beim Scoring ohnehin hinwirfst. Du kennst den Winkel und das Gefühl. Ein Fehlwurf nach außen geht ins Aus und kostet nichts, ein Fehlwurf nach innen lässt dir 20 Rest, also D10.</p>
<p><b>Gegen die D20 spricht:</b> Ihre Nachbarn. Ein Dart in die Single 1 lässt 39 Rest, ein Dart in die Single 5 lässt 35 Rest. Beides ist ungerade, und du brauchst einen Stellungswurf.</p>
<p><b>Für die D16 spricht:</b> die längste Halbierungskette. Und ihre Nachbarn sind freundlicher: Eine Single 8 lässt 24 Rest, also D12. Nur die Single 7 lässt mit 25 einen ungeraden Rest.</p>
<p><b>Gegen die D16 spricht:</b> Sie liegt unten links, für viele Rechtshänder ein ungewohnter Winkel.</p>
<p>Die Profi-Statistik zeigt, dass es kein objektiv richtiges Lieblingsdoppel gibt. Die Quoten unterscheiden sich von Spieler zu Spieler stark. Der Kurs empfiehlt deshalb: <b>D20 und D16 als Hauptdoppel</b> trainieren, D8, D10 und D4 als Ausweichdoppel. Dein persönliches Stärke-Doppel findest du über die Doppel-Rundgänge heraus.</p>` },
        { titel: 'Bust-Regeln genau erklärt', html: `<p>Kaum etwas führt bei Einsteigern zu so viel Verwirrung wie der Bust. Dabei sind die Regeln eindeutig. Eine Aufnahme ist überworfen, wenn eines davon passiert:</p>
<ul>
<li>Dein Rest wird <b>kleiner als null</b>, etwa bei 16 Rest ein Dart in die Single 20.</li>
<li>Dein Rest wird <b>genau 1</b>. Mit 1 Punkt kannst du nie mehr auf einem Doppel enden, denn das kleinste Doppel ist D1 mit 2 Punkten.</li>
<li>Dein Rest wird <b>null, aber nicht mit einem Doppel</b>, etwa bei 20 Rest eine Single 20 oder bei 60 Rest eine T20.</li>
</ul>
<p>In allen drei Fällen zählt die <b>gesamte Aufnahme nicht</b>. Du stehst wieder auf dem Rest von vor der Aufnahme, auch wenn der erste Dart vorher eine gute Single war. Die geworfenen Darts werden in Statistiken trotzdem gezählt, meist als volle drei Darts.</p>
<p>Wichtig für Checkouts: Das <b>Bullseye</b> (50) zählt als Doppel, nämlich als D25. Mit 50 Rest kannst du also auf das Bullseye checken. Das Single-Bull (25) zählt dagegen nicht als Doppel.</p>
<p><b>Ein typischer Fall am Board:</b> 2 Rest, also D1. Fällt dein Dart in die Single 1, bleibt genau 1 Punkt. Das ist ein Bust, und du stehst wieder auf 2. Deshalb ist die D1 so gefürchtet: Ein Fehlwurf nach innen hilft dir dort nicht mehr.</p>` },
        { titel: 'Nach jedem Dart neu rechnen', html: `<p>Der häufigste Fehler beim Checken ist kein Wurffehler, sondern ein Denkfehler. Der Spieler steht auf 32, trifft die Single 16 und wirft mit dem nächsten Dart wieder auf die D16, weil der Kopf noch beim alten Rest ist. Ergebnis: Bust.</p>
<p><b>Ein fester Ablauf hilft:</b></p>
<ol>
<li>Dart steckt. Kurz hinschauen, wo genau.</li>
<li>Neuen Rest ausrechnen und innerlich sagen: „16 Rest“.</li>
<li>Ziel ansagen: „D8“.</li>
<li>Erst dann die Kurzroutine: Punkt, Wurf, halten.</li>
</ol>
<p>Das klingt umständlich, dauert aber nur zwei Sekunden. Nach einigen Wochen läuft es automatisch. Bei Resten bis 40 musst du dafür nur eine einzige Rechnung können: die Hälfte einer geraden Zahl.</p>
<p>Profis haben solche Wege für fast alle Reste im Kopf gespeichert und müssen am Board nicht mehr überlegen. Trainer empfehlen, Checkout-Wege vorher festzulegen, weil Entscheidungen am Board unter Druck zusätzlich belasten. Dein erster Schritt dorthin ist heute die Halbierungskette. Später kommen die ungeraden Reste und die Reste bis 60 dazu.</p>
<p>Übrigens: Lass dich beim Rechnen nicht hetzen, auch nicht von dir selbst. Lieber zwei Sekunden länger rechnen als eine sichere Chance verschenken.</p>` },
        { titel: 'Doppelquote: die Kennzahl, die du ab heute führst', html: `<p>Damit du deinen Fortschritt am Doppel messen kannst, brauchst du eine klare Kennzahl. Im Kurs heißt sie <b>Doppelquote</b>: Treffer geteilt durch die Darts, die du auf ein Doppel geworfen hast.</p>
<p>Wirfst du in einem Drill 45 Darts auf Doppel und triffst 4, ist deine Doppelquote 4 ÷ 45, also knapp 9 Prozent. Das ist eindeutig, am Board leicht zu zählen und mit Profi-Werten vergleichbar.</p>
<p>Vorsicht bei Apps und Statistiken: Manche zählen „Checkout-Prozent“ pro Gelegenheit oder pro Aufnahme statt pro Dart. Dann sind die Zahlen nicht vergleichbar. Wenn du eine App nutzt, schau einmal nach, wie sie zählt.</p>
<p><b>Was die Zahl bedeutet:</b> Mit 40 Prozent, dem Wert der Weltspitze, brauchst du im Mittel 2,5 Darts pro Checkout. Mit 10 Prozent brauchst du im Mittel 10 Darts, also mehr als drei Aufnahmen. Genau hier verlieren Spieler auf deinem Niveau ihre Legs.</p>
<p>Das ist auch die gute Nachricht: Jeder Prozentpunkt am Doppel spart dir spürbar Darts. Wer seine Doppelquote von 8 auf 12 Prozent steigert, braucht im Schnitt gut vier Darts weniger pro Checkout. Das ist mehr, als die meisten Spieler durch besseres Scoring in einem Leg herausholen.</p>` }
      ],
      fehler: [
        { bild: 'Nach einer Single 16 wirfst du wieder auf die D16 und überwirfst dich', ursache: 'Du rechnest nach dem Dart nicht neu.', korrektur: 'Nach jedem Dart: neuen Rest laut sagen, Ziel ansagen, dann erst Routine.' },
        { bild: 'Bei D8 und D4 fehlt dir das Gefühl für den Winkel', ursache: 'Diese Doppel werden selten geübt.', korrektur: 'Ausweichdoppel regelmäßig in jede Einheit einbauen, auch nur 10 Darts.' },
        { bild: 'Bei 2 Rest landet der Dart in der Single 1 und du stehst wieder auf 2', ursache: 'Bust durch Rest 1; bei der D1 hilft ein Fehlwurf nach innen nicht.', korrektur: 'Bei D1 bewusst die Mitte oder äußere Hälfte des Doppels anvisieren.' },
        { bild: 'Viele Fehlwürfe bei D16 landen in der 7', ursache: 'Der Arm zieht nach links, der Oberkörper ist nicht ausgerichtet (Rechtshänder).', korrektur: 'Schulter auf die 16 ausrichten. Linkshänder achten eher auf Fehlwürfe in die 8.' },
        { bild: 'Unter Druck zielst du auf die innere Kante des Doppels', ursache: 'Angst vor dem Fehlwurf ins Aus.', korrektur: 'Außen vorbei kostet nichts. Mitte des Doppelfeldes anvisieren.' }
      ],
      merke: ['Gerader Rest bis 40: die Hälfte ist das Doppel.', '32, 16, 8, 4, 2: nach jeder Single bleibt ein Doppel.', 'Bust: unter null, genau 1 oder null ohne Doppel.', 'Nach jedem Dart neu rechnen, dann Routine.']
    },
    aufwaermen: { text: 'Arm lockern, dann je 3 Darts auf D16, D8 und D4, danach je 3 Darts auf D20 und D10. So kennst du heute schon alle Glieder beider Ketten.', minuten: 5 },
    drills: [
      { id: 't30-d1', titel: 'Die 32er-Kette', minuten: 12, prio: 1,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts. Jeder Durchgang startet bei <b>32 Rest</b>. Echte Regeln: Double Out, ein Bust beendet den Durchgang sofort. Fällt ein Dart in die Single 16, geht es auf der D8 weiter, und so fort.</p>
<p>Zähle die Durchgänge, in denen du auscheckst.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 32 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirfst du nach einer Single 16 noch einmal auf die D16, rechnest du nicht neu. Neuen Rest laut sagen, bevor du ansetzt.',
        varianten: { leichter: 'Jeder Durchgang hat 6 Darts statt 3.', schwerer: 'Ein Checkout zählt nur mit dem ersten oder zweiten Dart.' } },
      { id: 't30-d2', titel: 'Die 40er-Kette', minuten: 12, prio: 2,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts, Start jeweils bei <b>40 Rest</b>. Echte Regeln. Nach einer Single 20 geht es auf die D10, nach einer Single 10 auf die D5. Bleibt ein ungerader Rest, stellst du dir mit einer Single einen geraden.</p>
<p>Zähle die Checkouts und vergleiche mit der 32er-Kette.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 40 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen viele Darts in die 1 und lassen 39 Rest, ziehst du den Arm nach rechts (Rechtshänder). Ellenbogen auf der Linie halten.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Start bei 40, aber der erste Dart muss als Single 20 kommen, dann geht es auf die D10.' } },
      { id: 't30-d3', titel: 'Gerade Reste bis 40', minuten: 12, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>40, 36, 32, 24, 20, 16, 12, 8, 4, 2</b>. Danach die ganze Liste ein zweites Mal, also 20 Durchgänge. Echte Regeln: Fällt eine Single, spielst du mit dem neuen Rest weiter.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Bei 36 bleibt nach einer Single 18 die ungerade 9 übrig. Dann mit einer Single 1 auf 8 stellen und auf D4 gehen.',
        varianten: { leichter: 'Nur einmal durch die Liste, 10 Durchgänge.', schwerer: 'Reihenfolge zufällig, mit Zetteln aus einer Schüssel.' } },
      { id: 't30-d4', titel: 'Doubles Down', minuten: 12, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf die geraden Doppel von oben nach unten: D20, D18, D16 bis D2. Fällt ein Dart in die Single der Zielzahl, wechselst du für die restlichen Darts dieser Aufnahme auf die Hälfte (zum Beispiel von D20 auf D10). Danach geht es mit dem nächsten Doppel der Liste weiter. Spiele die Liste <b>zweimal</b> durch, also 20 Aufnahmen.</p>
<p>Zähle alle Doppeltreffer (höchstens einer pro Aufnahme).</p>`,
        eingabe: { typ: 'punkte', label: 'Doppeltreffer in 20 Aufnahmen', max: 20 },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Vergisst du nach einer Single den Wechsel, rechnest du nicht mit. Nach jedem Dart kurz den neuen Rest sagen.',
        varianten: { leichter: 'Nur D20, D16, D12 und D8, je drei Aufnahmen.', schwerer: 'Ein Treffer zählt nur mit dem ersten oder zweiten Dart der Aufnahme.' } },
      { id: 't30-d5', titel: 'Wechsel-Doppel 16, 8, 4', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b>: Dart 1 auf die D16, Dart 2 auf die D8, Dart 3 auf die D4. Das ist genau die Kette, die du im Spiel nach Fehlwürfen nach innen brauchst. Zähle alle Doppeltreffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppeltreffer auf D16, D8 und D4 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leidet die D4 (oben rechts) am meisten, ist der Wechsel von unten links nach oben rechts zu hastig. Ziel ansagen, Oberkörper neu ausrichten.',
        varianten: { leichter: 'Jede Aufnahme nur auf ein Doppel, im Wechsel 16, 8, 4.', schwerer: 'Dazu die Kette 20, 10, 5 als zweite Runde mit 15 Aufnahmen.' } },
      { id: 't30-d6', titel: 'D8: das erste Ausweichdoppel', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D8. Zähle alle Treffer. Die D8 ist das Doppel, auf dem du nach einer Single 16 landest. Je vertrauter sie dir ist, desto weniger schreckt dich ein Fehlwurf auf der D16.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D8 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen die Darts oft in die 11 oder 16, richtest du dich zu ungenau aus. Den Blick auf die Mitte des Doppelfeldes einrasten.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp vorbeigehen.', schwerer: 'Jede Aufnahme beginnt mit einem Dart auf die D16, die beiden anderen gehen auf die D8.' } },
      { id: 't30-d7', titel: 'Die Notausgänge D4 und D2', minuten: 8, prio: 3,
        wie: `<p><b>30 Darts</b>: 15 auf die D4, dann 15 auf die D2. Zähle alle Treffer. Mit diesen kleinen Doppeln endet die 32er-Kette, und genau dort stehen viele Spieler am Ende eines zähen Legs.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf D4 und D2 (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Gehen bei der D2 (unten rechts) viele Darts zu tief, bremst du den Wurf ab. Auch kleine Doppel mit vollem Follow-through.',
        varianten: { leichter: 'Zähle auch Darts im Single-Feld direkt innen am Doppel.', schwerer: 'Dazu 15 Darts auf die D1.' } }
    ],
    challenge: { id: 't30-c', titel: 'Kettenreaktion', minuten: 10,
      wie: `<p><b>12 Durchgänge</b> à 3 Darts, abwechselnd mit Start bei <b>40</b> und bei <b>32</b>. Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
      eingabe: { typ: 'punkte', label: 'Checkouts aus 12 Durchgängen', max: 12 },
      medaillen: { bronze: 1, silber: 2, gold: 4 } },
    reflexion: 'Hast du heute nach jedem Dart neu gerechnet? Wie viele Durchgänge hast du durch Rechenfehler verloren? Liegt dir die 40er- oder die 32er-Kette mehr?',
    hausaufgabe: 'Schreib dir die beiden Ketten auf einen Zettel: 40, 20, 10, 5 und 32, 16, 8, 4, 2. Lass dir von jemandem gerade Zahlen bis 40 nennen und sag sofort das passende Doppel. Zehn Zahlen ohne Zögern sind das Ziel.'
  },
  {
    tag: 31, stufe: 2, titel: 'Halbzeit-Benchmark: Wo stehst du?', fokus: 'scoring', minuten: 45, test: false,
    lektion: {
      html: `<p>Zehn Trainingstage dieser Stufe liegen hinter dir: Gruppierung, Routine, Wiederholbarkeit, Scoring, alle Doppel, Trainingsspiele, das Umschalten auf die 19, Doppel unter Druck, Bob's 27 und die Doppel-Kette. Heute kommt kein neues Thema dazu. Heute <b>misst</b> du.</p>
<p><b>Der Halbzeit-Benchmark</b> besteht aus Drills, die du schon kennst, und zwar mit genau denselben Regeln wie beim ersten Mal:</p>
<ul>
<li>die <b>Segment-Serie</b> und der <b>Konstanz-Bucket</b> von Tag 21,</li>
<li>die <b>Zwei-von-drei-Serie</b> von Tag 23,</li>
<li>die <b>60er-Jagd</b> und <b>Keine Ausreißer</b> von Tag 24,</li>
<li>der <b>Doppel-Rundgang</b> von Tag 25,</li>
<li>dazu Bull und volle Aufnahmen als Zusatz.</li>
</ul>
<p><b>Warum gleiche Drills?</b> Nur ein gleicher Test zeigt echten Fortschritt. Ein neuer Drill mit neuen Regeln sagt dir nichts darüber, ob du besser geworden bist. Der deutsche Trainer Anton Pein baut seinen Trainingsplan genau nach diesem Prinzip auf: erst testen, dann gezielt die Schwachstellen üben, dann erneut testen.</p>
<p><b>So misst du fair:</b> gleiches Aufwärmen wie an Tag 21, volle Routine vor jeder Aufnahme, ehrlich zählen und keine zweiten Versuche. Ein Dart auf dem Draht, der nicht eindeutig im Feld steckt, zählt nicht. Wenn du die Werte von damals nicht mehr im Kopf hast, schau erst nach dem Werfen in deinen Verlauf, nicht vorher.</p>
<p><b>Was du heute nicht tust:</b> dich verrückt machen. Ein Benchmark ist kein Stufentest und keine Prüfung. Er ist eine Momentaufnahme. Darts-Ergebnisse schwanken von Tag zu Tag, und ein einzelner Wert ist nie die ganze Wahrheit. Entscheidend ist, ob die Richtung stimmt, und welche Bereiche in der zweiten Hälfte der Stufe mehr Aufmerksamkeit brauchen.</p>
<p><b>Nach dem Werfen</b> vergleichst du jeden Wert mit dem vom ersten Mal und schreibst eine einfache Bilanz auf: Was ist besser geworden, was gleich geblieben, was schwächer? Daraus leitest du eine einzige Konsequenz ab, etwa: „Am Ende jeder Einheit 15 Extra-Darts auf das Doppel.“ Ab morgen geht es dann mit Tempo und Pausen weiter, einem Thema, das bei langen Einheiten wie dieser besonders wichtig ist.</p>`,
      vertiefung: [
        { titel: 'Test, Training, Test: das Prinzip nach Anton Pein', html: `<p>Der frühere Profi und Trainer Anton Pein hat auf der Website darts1.de einen Trainingsplan veröffentlicht, der weniger ein fester Plan als eine Leistungsüberprüfung ist. Am ersten Tag steht ein Test. Die folgenden Tage dienen dem gezielten Training der Felder, die im Test schwach waren. Am Ende wird der Test wiederholt.</p>
<p>Einige Details aus dem Plan sind bemerkenswert: Schwach getroffene Zahlen werden so lange geübt, bis eine feste Trefferzahl erreicht ist, je nach Niveau 25 oder 50. Pro Trainingstag kommen zwei Zahlen dran, die sich auf dem Board gegenüberliegen. Schwache Checkout-Zahlen werden geübt, bis jede zehnmal gecheckt ist.</p>
<p><b>Warum dieses Prinzip so gut funktioniert:</b> Es verhindert, dass du immer nur das trainierst, was dir ohnehin Spaß macht und gut gelingt. Der Test zeigt dir ehrlich, wo die Lücken sind, und das Training schließt sie gezielt.</p>
<p>Die Darts-Akademie ist im Großen genauso gebaut: Einstufungstest am Anfang, Stufentest am Ende jeder Stufe, dazwischen gezielte Übungen. Der Halbzeit-Benchmark ergänzt das um einen Zwischenstand, damit du in der zweiten Hälfte dieser Stufe nachsteuern kannst.</p>
<p><b>Praktisch für dich:</b> Wenn ein Benchmark-Wert deutlich hinterherhinkt, nimm dir den passenden Drill aus der ersten Hälfte der Stufe und wirf ihn in den nächsten Tagen zusätzlich, etwa am Ende deiner Einheit. Ein Bereich zur Zeit reicht.</p>` },
        { titel: 'Wie viel Schwankung ist normal?', html: `<p>Darts-Ergebnisse schwanken, auch wenn du dich nicht veränderst. Das liegt nicht an dir, sondern an der Statistik. Ein Rechenbeispiel zeigt, wie groß diese Schwankung ist.</p>
<p><b>Segment-Serie:</b> Angenommen, du triffst das 20er-Segment im Schnitt mit 40 Prozent. Dann erwartest du bei 60 Darts 24 Treffer. Tatsächlich liegst du aber nur in etwa drei von vier Einheiten zwischen 20 und 28. Eine Differenz von zwei oder drei Treffern zu Tag 21 kann also reiner Zufall sein.</p>
<p><b>Doppel-Rundgang:</b> Bei einer Doppelquote von 8 Prozent erwartest du bei 63 Darts etwa 5 Treffer. Auch hier liegst du nur in etwa drei von vier Fällen zwischen 3 und 7. Ein Treffer mehr oder weniger als beim ersten Mal sagt deshalb fast nichts.</p>
<p><b>Was folgt daraus?</b></p>
<ul>
<li>Bewerte nicht einen einzelnen Wert, sondern das Gesamtbild aller Benchmark-Drills.</li>
<li>Zeigen mehrere Werte in dieselbe Richtung, ist das ein echtes Signal.</li>
<li>Deine Verlaufskurven in der Akademie sind aussagekräftiger als jeder einzelne Tag.</li>
</ul>
<p>Das ist auch der Grund, warum der Kurs in den Drills mit 45 oder 60 Darts arbeitet und nicht mit 5 oder 10. Je mehr Darts, desto kleiner wird der Einfluss des Zufalls. Und wer weiß, wie groß die normale Schwankung ist, ärgert sich weniger über einen schwachen Tag und überschätzt einen starken nicht.</p>` },
        { titel: 'Gleiche Bedingungen: so misst du fair', html: `<p>Ein Benchmark ist nur so gut wie seine Bedingungen. Wer einmal frisch am Morgen und einmal müde nach der Arbeit misst, vergleicht zwei verschiedene Dinge.</p>
<p><b>Eine Checkliste für faire Messungen:</b></p>
<ul>
<li><b>Gleiches Aufwärmen</b> wie beim ersten Mal, nicht länger und nicht kürzer.</li>
<li><b>Gleiche Reihenfolge</b> der Drills, so wie heute vorgegeben.</li>
<li><b>Gleiches Licht</b> ohne Schatten auf den Segmenten. Ein steckender Dart sollte keinen Schatten auf das Nachbarfeld werfen.</li>
<li><b>Gleiches Material:</b> Flights und Schäfte vorher prüfen, nichts tauschen.</li>
<li><b>Ehrlich zählen:</b> Draht-Darts, die nicht eindeutig im Feld stecken, zählen nicht.</li>
<li><b>Keine Wiederholung</b>, wenn ein Drill schlecht beginnt. Der erste Versuch zählt.</li>
</ul>
<p>Wenn du die Tageszeit nicht gleich halten kannst, notiere sie wenigstens. Auch Schlaf, Stress und eine lange Arbeitswoche wirken sich aus. Solche Notizen helfen dir später, einen Ausreißer einzuordnen.</p>
<p><b>Ein Hinweis zur Länge:</b> Wer heute alle Benchmark-Drills wirft, ist lange am Board. Plane nach etwa 20 bis 25 Minuten eine Pause von zwei bis drei Minuten ein. Sonst misst du am Ende nicht deine Leistung, sondern deine Müdigkeit.</p>` },
        { titel: 'Was du mit dem Ergebnis machst', html: `<p>Ein Benchmark ist nur dann wertvoll, wenn du eine Konsequenz daraus ziehst. Die häufigsten Ergebnisse lassen sich drei Fällen zuordnen.</p>
<p><b>Fall 1: Fast alles ist besser oder gleich.</b> Glückwunsch, dein Training wirkt. Ändere nichts am Plan. Nimm dir lediglich den schwächsten Wert vor und gib ihm in den nächsten Tagen ein paar Extra-Darts.</p>
<p><b>Fall 2: Scoring besser, Doppel kaum verändert.</b> Das ist auf deinem Niveau sehr typisch. Modellrechnungen zeigen, dass Spieler in dieser Phase einen großen Teil ihrer Darts pro Leg am Doppel verbringen. Doppel brauchen einfach mehr Wiederholungen, bis sich die Quote sichtbar bewegt. Plane für die nächsten Einheiten am Ende 15 bis 30 zusätzliche Darts auf dein Lieblingsdoppel und dein schwächstes Doppel ein.</p>
<p><b>Fall 3: Einzelne Werte sind schwächer.</b> Zuerst die einfachen Ursachen prüfen: Warst du müde? War das Licht anders? Ist ein Flight verbogen? Hast du kürzlich etwas an deiner Technik verändert? Nach einer Änderung wird man oft zuerst schlechter, bevor die neue Bewegung sitzt. Das nennt der Kurs die Umbau-Delle.</p>
<p>Wichtig in allen Fällen: <b>nur eine Konsequenz auf einmal.</b> Wer nach dem Benchmark fünf Dinge gleichzeitig ändern will, weiß hinterher nicht, was geholfen hat. Wie du Fehlerbilder sauber analysierst und gezielt korrigierst, lernst du an deinem Selbstanalyse-Tag in dieser Stufe.</p>` },
        { titel: 'Prozessziele: worauf du heute wirklich achtest', html: `<p>Ein Benchmark verführt dazu, nur auf Zahlen zu schauen. Der frühere Profi Paul Nicholson warnt davor, im Training einem Average nachzujagen. Er beschreibt, dass Spieler in der Nähe eines Meilensteins verkrampfen, und sieht den Average eher als Spiegel der Vergangenheit.</p>
<p>Die Zielsetzungsforschung ergänzt: Konkrete, herausfordernde Ziele mit Rückmeldung bringen mehr als ein vages „gib dein Bestes“. Bei neuen, komplexen Aufgaben wirken aber Lern- und Prozessziele oft besser als harte Leistungsziele.</p>
<p><b>Deine Prozessziele für den Benchmark:</b></p>
<ul>
<li>Vor jeder Aufnahme die vollständige Routine.</li>
<li>Nach jeder schwachen Aufnahme der 3-R-Reset.</li>
<li>Bei jedem Drill ehrlich zählen und das Ergebnis sofort notieren.</li>
</ul>
<p>Wenn du diese drei Punkte erfüllst, war der Benchmark ein Erfolg, ganz egal, wie die Zahlen aussehen. Die Zahlen sind dann nämlich echt, und mit echten Zahlen kann die Akademie deinen Plan richtig anpassen.</p>
<p><b>Ein kleiner Trick für den Kopf:</b> Sag dir vor jedem Benchmark-Drill nicht „Ich muss 26 Treffer schaffen“, sondern „Ich ziehe bei jeder Aufnahme meine Routine durch“. Das erste ist ein Ergebnis, das du nur teilweise steuern kannst. Das zweite liegt vollständig in deiner Hand. Spieler, die so denken, werfen unter Messdruck meist ruhiger, und ruhige Würfe sind die Grundlage für gute Zahlen.</p>` }
      ],
      fehler: [
        { bild: 'Du schaust vor jedem Drill auf deinen alten Wert und wirst nervös', ursache: 'Der Vergleich lenkt die Aufmerksamkeit vom nächsten Dart weg.', korrektur: 'Erst werfen, dann vergleichen. Während des Drills zählt nur die aktuelle Aufnahme.' },
        { bild: 'Nach einem schwachen Beginn willst du einen Drill neu starten', ursache: 'Der Wunsch nach einem besseren Wert.', korrektur: 'Der erste Versuch zählt. Nur so ist der Benchmark mit dem ersten Mal vergleichbar.' },
        { bild: 'Gegen Ende des Benchmarks werden alle Werte deutlich schwächer', ursache: 'Ermüdung durch die lange Einheit.', korrektur: 'Nach 20 bis 25 Minuten eine kurze Pause einplanen. Bei deutlichem Leistungsabfall die letzten Drills auf einen anderen Tag verschieben.' },
        { bild: 'Ein Wert ist schwächer und du willst sofort deine Technik umbauen', ursache: 'Ein einzelner Wert wird als Urteil verstanden.', korrektur: 'Erst Müdigkeit, Licht und Material prüfen. Technik nur bei einem klaren Muster und dann nur eine Sache ändern.' }
      ],
      merke: ['Nur ein gleicher Test zeigt echten Fortschritt.', 'Erst werfen, dann vergleichen.', 'Ein einzelner Wert schwankt, das Gesamtbild zählt.', 'Aus dem Benchmark folgt genau eine Konsequenz.']
    },
    aufwaermen: { text: 'Dasselbe Aufwärmen wie an Tag 21: Schulterkreisen und Handgelenke lockern (1 Minute), dann 6 lockere Aufnahmen auf die große 20. Achte dabei auf einen gleichen Ansatzpunkt vor dem Gesicht.', minuten: 5 },
    drills: [
      { id: 't31-d1', titel: 'Benchmark: Segment-Serie', minuten: 12, prio: 1,
        wie: `<p>Wie an Tag 21: <b>20 Aufnahmen (60 Darts)</b> auf die T20. Gezählt wird jeder Dart, der irgendwo im 20er-Segment steckt (Single, Double oder Triple). Der Zielpunkt bleibt die ganze Zeit die Mitte der Triple.</p>
<p>Vergleiche erst nach dem Drill mit deinem Wert von damals.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 22, normal: 26, schwer: 31 },
        tipp: 'Stecken Dart 2 und 3 wieder oft direkt am ersten, zielst du unter Messdruck auf ihn. Blick bewusst zurück zur Triple-Mitte.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken und mit den ersten 15 Aufnahmen von Tag 21 vergleichen.', schwerer: 'Zusätzlich die vollen Aufnahmen notieren und ebenfalls vergleichen.' } },
      { id: 't31-d2', titel: 'Benchmark: 60er-Jagd', minuten: 12, prio: 2,
        wie: `<p>Wie an Tag 24: <b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>60 oder mehr Punkten</b>. Mach zusätzlich einen Strich für jede Aufnahme unter 40.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 60+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 4, normal: 5, schwer: 7 },
        tipp: 'Hast du mehr 60er, aber genauso viele Striche unter 40 wie damals, sind deine Ausreißer nach unten die nächste Baustelle.',
        varianten: { leichter: 'Schwelle 50 statt 60, dann aber auch für den Vergleich.', schwerer: 'Nur Aufnahmen mit mindestens einer Triple und 60+ zählen.' } },
      { id: 't31-d3', titel: 'Benchmark: Doppel-Rundgang', minuten: 14, prio: 2,
        wie: `<p>Wie an Tag 25: je <b>3 Darts</b> auf D1 bis D20 und zum Schluss 3 Darts aufs Bullseye, insgesamt 63 Darts. Es geht immer weiter, auch ohne Treffer.</p>
<p>Notiere die Treffer pro Doppel und vergleiche deine Top 3 und Flop 3 mit denen von damals.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppeltreffer im Rundgang (von 63)' },
        ziel: { leicht: 4, normal: 5, schwer: 7 },
        tipp: 'Leidet die zweite Hälfte, ist die Konzentration der Engpass, nicht die Technik. Nach D10 eine kurze Pause und mit voller Routine weiter.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld außen knapp verfehlen, und zähle sie auch beim Vergleich mit.', schwerer: 'Zusätzlich notieren, ob die Fehlwürfe innen oder außen lagen, und das Verhältnis mit Tag 25 vergleichen.' } },
      { id: 't31-d4', titel: 'Benchmark: Zwei von drei', minuten: 10, prio: 2,
        wie: `<p>Wie an Tag 23: <b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit mindestens zwei Darts im 20er-Segment.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit mindestens 2 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 6, normal: 7, schwer: 10 },
        tipp: 'Ist dein Segment-Wert gestiegen, „zwei von drei“ aber nicht, streut meist ein einzelner Dart pro Aufnahme weit weg. Prüfe, ob es immer derselbe Dart ist.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Nur Aufnahmen mit zwei Darts im Segment und mindestens 40 Punkten zählen.' } },
      { id: 't31-d5', titel: 'Benchmark: Bull', minuten: 10, prio: 3,
        wie: `<p>Wie die Bull-Gruppierung an Tag 21: <b>15 Aufnahmen (45 Darts)</b> auf das Bull. Gezählt wird jeder Dart im Single-Bull (25) oder Bullseye (50).</p>
<p>Das Bull zeigt deine Gesamtstreuung besonders ehrlich, weil jeder Fehler in jede Richtung gleich gut sichtbar ist.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im Bull, 25 oder 50 (von 45)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Gehen die Fehlwürfe vor allem nach unten, sackt der Ellenbogen ab. Hand nach dem Release zum Ziel zeigen lassen.',
        varianten: { leichter: 'Zähle auch Darts, die den Bull-Draht berühren.', schwerer: 'Nur das Bullseye (50) zählt.' } },
      { id: 't31-d6', titel: 'Benchmark: Keine Ausreißer', minuten: 10, prio: 3,
        wie: `<p>Wie an Tag 24: <b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Nach jeder Aufnahme darunter der 3-R-Reset.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 7, schwer: 9 },
        tipp: 'Kommen die schwachen Aufnahmen weiter paarweise, ist dein Reset noch zu kurz. Einen halben Schritt zurücktreten und neu ansetzen.',
        varianten: { leichter: 'Schwelle 30 statt 40.', schwerer: 'Schwelle 45; eine Aufnahme unter 26 löscht eine bereits gezählte.' } },
      { id: 't31-d7', titel: 'Benchmark: Volle Aufnahmen', minuten: 10, prio: 3,
        wie: `<p>Wie an Tag 21: <b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme, in der <b>alle drei Darts</b> im 20er-Segment stecken. Notiere wieder, welcher Dart meistens herausfällt.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Fällt inzwischen ein anderer Dart heraus als an Tag 21, hat sich dein Muster verändert. Notiere es für den Selbstanalyse-Tag.',
        varianten: { leichter: 'Aufnahmen mit mindestens 2 Darts im Segment zählen.', schwerer: 'Volle Aufnahme zählt nur mit mindestens einem Dart in der Triple.' } }
    ],
    challenge: { id: 't31-c', titel: 'Benchmark: Konstanz-Bucket', minuten: 8,
      wie: `<p>Wie an Tag 21: <b>10 Aufnahmen</b> auf die T20, Punkte zählen. Für jede volle Aufnahme (alle 3 Darts im 20er-Segment) gibt es <b>20 Bonuspunkte</b>.</p>
<p>Vergleiche mit deinem Wert vom ersten Tag dieser Stufe.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 2000 },
      medaillen: { bronze: 290, silber: 350, gold: 420 } },
    reflexion: 'Welche Werte haben sich seit dem Anfang der Stufe verbessert, welche nicht? Welche eine Konsequenz ziehst du für die zweite Hälfte der Stufe?',
    hausaufgabe: 'Schreib deine Halbzeit-Bilanz in dein Trainingstagebuch oder auf einen Zettel: je Benchmark-Drill den alten und den neuen Wert und dahinter einen Pfeil nach oben, unten oder zur Seite. Darunter in einem Satz deine Konsequenz für die nächsten Tage.'
  },
  {
    tag: 32, stufe: 2, titel: 'Tempo und Pausen', fokus: 'rhythmus', minuten: 45, test: false,
    lektion: {
      html: `<p>Wie schnell solltest du werfen? Darauf gibt es keine allgemeine Antwort. Manche Spieler werfen ihre drei Darts in wenigen Sekunden, andere nehmen sich deutlich mehr Zeit. Beides kann funktionieren. Entscheidend ist, dass du <b>dein</b> Tempo findest und es konstant hältst.</p>
<p><b>Zu schnell erkennst du daran:</b> Die Gruppierung wird schlechter, je länger die Aufnahme dauert. Du merkst Fehler erst, wenn der Dart schon steckt. Nach schwachen Aufnahmen wirst du noch schneller.</p>
<p><b>Zu langsam erkennst du daran:</b> Du zielst und zielst, der Arm wird schwer, Zweifel kommen auf. Du setzt häufig ab. Dein Wurf wirkt verkrampft, besonders auf Doppel.</p>
<p><b>Warum Tempo so wichtig ist:</b> Ein gleichmäßiges Tempo ist die Voraussetzung für eine gleichmäßige Flugbahn. Wirfst du einen Dart weicher als den anderen, fliegt er in einem höheren Bogen und landet tiefer. Viele Höhenfehler sind in Wahrheit Tempofehler.</p>
<p><b>Dein bestes Tempo</b> liegt meist dort, wo du nicht mehr bewusst über den Wurf nachdenkst, aber dein Ziel noch klar siehst. Viele Spieler werfen im Training schneller und im Spiel langsamer. Ideal ist, wenn beides gleich ist.</p>
<p><b>Pausen sind ein Werkzeug.</b> Unterscheide zwei Arten:</p>
<ul>
<li><b>Mikropause</b> (zwei bis drei Sekunden): ein Atemzug nach einem Fehlwurf, bevor du den nächsten Dart ansetzt. Sie stoppt die Kettenreaktion aus Frust und Hast.</li>
<li><b>Reset-Pause</b> (zehn bis zwanzig Sekunden): Du trittst von der Linie zurück, atmest durch, schüttelst den Arm aus und startest deine komplette Routine neu. Sinnvoll nach mehreren schwachen Aufnahmen oder wenn die Gedanken abschweifen.</li>
</ul>
<p><b>Konzentration hat Grenzen.</b> Niemand bleibt eine Stunde lang voll fokussiert. Plane im Training alle 15 bis 25 Minuten eine kurze Pause ein: trinken, Arm lockern, Kopf frei machen. Qualität schlägt Menge. Lieber 30 Minuten konzentriert als 90 Minuten Darts abarbeiten. Das gilt besonders, wenn du heute ein großes Tagesziel gewählt hast.</p>
<p>Heute testest du drei Tempi gegeneinander, wirfst mit Metronom und spielst einen langen Konzentrationsblock. Am Ende weißt du, welches Tempo zu dir passt und wie lange du es halten kannst.</p>`,
      vertiefung: [
        { titel: 'Was die Forschung über Wurftempo weiß', html: `<p>Zum Tempo beim Dartwurf gibt es einige kleine, aber interessante Studien. Sie arbeiten meist mit 8 bis 12 Teilnehmern, darum sind ihre Ergebnisse Hinweise, keine Gesetze.</p>
<p><b>Erstens: Vorsicht macht nicht automatisch genauer.</b> In einer Studie mit Sportstudierenden wurden die Darts langsamer, je mehr Genauigkeit gefordert war. Verbessert hat sich dabei vor allem die Konstanz, weniger der mittlere Abstand zum Ziel. Ein bewusst zögerliches „Schieben“ ist also kein Rezept für mehr Treffer.</p>
<p><b>Zweitens: Timing ist nicht der Engpass.</b> Eine viel zitierte Arbeit aus den Niederlanden trägt genau diesen Satz im Titel. Die Werfer gestalteten ihre Bewegung offenbar so, dass sich Fehler in der Geschwindigkeit weniger auswirken. Gleichmäßiges Tempo ist also wichtiger als der perfekte Moment des Loslassens.</p>
<p><b>Drittens: Es gibt mehrere Lösungswege.</b> In einer Studie mit acht erfahrenen Spielern nutzten manche eine Bewegung, bei der der genaue Zeitpunkt des Loslassens weniger kritisch war, andere setzten auf sehr präzises Timing. Ein größeres Zeitfenster hing mit einem aktiveren Handgelenk und höherer Abwurfgeschwindigkeit zusammen.</p>
<p><b>Für dich heißt das:</b> Ein flüssiger, nicht zu langsamer Wurf mit gleichmäßigem Tempo ist eine gute Basis. Welches Tempo genau, findest du nur selbst heraus. Genau dafür ist der heutige Tempo-Vergleich da.</p>` },
        { titel: 'Rhythmus zwischen den Darts', html: `<p>Rhythmus bedeutet nicht nur Wurftempo, sondern den gesamten Ablauf von Dart eins bis Dart drei und von Aufnahme zu Aufnahme. Ein guter Rhythmus fühlt sich an wie ein Takt, in dem du nicht mehr nachdenkst.</p>
<p><b>Ein paar bewährte Gewohnheiten aus der Trainerpraxis:</b></p>
<ul>
<li>Nimm die Darts immer in derselben Reihenfolge aus der freien Hand.</li>
<li>Halte die freie Hand immer in derselben Position.</li>
<li>Gönn jedem Dart dieselbe kurze Zielphase, auch dem dritten.</li>
</ul>
<p>Eine Darts-Studie fand, dass Werfer mit Aufmerksamkeit auf dem Ziel statt auf dem eigenen Körper weniger Vorbereitungszeit brauchten und genauer warfen. Spätere Übersichtsarbeiten zweifeln allerdings daran, wie groß dieser Effekt allgemein ist. Als Praxisregel bleibt: Technik übst du in eigenen Blöcken bewusst, beim gezählten Wurf ist dein Kopf beim Ziel.</p>
<p>Ein hilfreiches Werkzeug ist Musik. Ein Darts-Coaching-Ratgeber empfiehlt, mit Musik zu trainieren, deren Tempo zum eigenen Wurftempo passt: Langsame Werfer nehmen ruhige Titel. Im Spiel kann man den Takt dann im Kopf abspielen, um Rhythmus und Ruhe zu halten. Probier heute aus, ob dir das hilft. Manche Spieler lieben es, andere werden davon abgelenkt.</p>` },
        { titel: 'Wie lange du dich wirklich konzentrieren kannst', html: `<p>Konzentration ist eine begrenzte Ressource. Ein Fachartikel über gezieltes Üben nennt für Einsteiger eine Spanne von etwa 15 bis 20 Minuten voller Konzentration am Stück. Danach lässt die Qualität nach, auch wenn man sich noch frisch fühlt.</p>
<p>Ein Trainer der Trainingsplattform GoDartsPro empfiehlt in einem Ratgeber Einheiten von etwa 45 bis 55 Minuten mit kurzer Pause oder zwei Blöcke à 20 bis 25 Minuten, dazwischen drei bis fünf Minuten Pause. Seine Begründungen stammen überwiegend aus anderen Bereichen, etwa der Pomodoro-Technik. Es sind also Erfahrungswerte.</p>
<p>Gut belegt ist dagegen ein allgemeiner Befund der Lernforschung: <b>Verteiltes Üben schlägt geballtes.</b> Kurze, regelmäßige Einheiten mit Pausen bringen mehr als lange Sitzungen am Stück. Genau darum ist dieser Kurs in tägliche Einheiten aufgeteilt.</p>
<p><b>Praktische Regeln für deine Einheiten:</b></p>
<ul>
<li>Wählst du mehr als 30 Minuten, plane nach etwa 20 bis 25 Minuten eine Pause von zwei bis drei Minuten ein.</li>
<li>Setz dich in der Pause hin, trink etwas und schau nicht aufs Board.</li>
<li>Startest du danach wieder, beginnt die erste Aufnahme mit der vollen Routine.</li>
</ul>
<p>Wer ein Tagesziel von 60 oder 90 Minuten wählt, sollte die Pausen besonders ernst nehmen. Die Drills sind so gebaut, dass zwischen ihnen ein natürlicher Einschnitt liegt. Nutze ihn.</p>` },
        { titel: 'Ermüdung: wann weiterwerfen schadet', html: `<p>Darts wirkt nicht anstrengend, aber die feinen Muskeln in Hand und Unterarm ermüden. Eine kleine Pilotstudie mit Profispielern maß die Muskelaktivität beim Werfen. Ausgerechnet der kurze Daumenbeuger, der beim Loslassen mitarbeitet, zeigte Ermüdungszeichen, und sein Aktivitätsrückgang hing mit dem Ergebnis zusammen. Die Stichprobe war klein, der Hinweis aber plausibel.</p>
<p><b>Was folgt daraus?</b> Ein lockerer Griff spart genau die Muskeln, die beim Release arbeiten. Wer den Dart „würgt“, ermüdet schneller.</p>
<p>Trainer sind sich außerdem einig: <b>Müde Wiederholungen trainieren den Fehler mit.</b> Wenn deine Gruppe gegen Ende einer Einheit deutlich breiter wird, ist eine Pause klüger als weiterzuwerfen.</p>
<p><b>Ein einfacher Ermüdungs-Check:</b> Wirf zu Beginn und am Ende deiner Einheit je fünf Aufnahmen auf die T20 und vergleiche die Punkte. Liegt der Wert am Ende klar darunter, plane die nächste Einheit kürzer oder mit mehr Pausen.</p>
<p>Und eine wichtige Regel des Kurses: <b>Schmerz ist ein Stoppsignal.</b> Keine Challenge rechtfertigt Training mit Schmerzen im Ellenbogen, in der Schulter oder im Handgelenk. Bei anhaltenden Beschwerden gehört die Frage zu einem Arzt, nicht ans Board.</p>` },
        { titel: 'Atmung als Taktgeber', html: `<p>Die Atmung ist der natürlichste Taktgeber, den du hast. Viele Spieler werfen in einer kurzen, ruhigen Pause nach dem Ausatmen. Aus dem Präzisionsschießen ist bekannt, dass Schützen häufig in dieser natürlichen Atempause abdrücken. Für Darts ist das nicht eigens untersucht, aber die Idee lässt sich gut übertragen.</p>
<p><b>Wichtig ist, was du nicht tust:</b> Luft lange anhalten. Das erhöht die Anspannung im Oberkörper und macht den Wurf steif. Trainer raten deshalb: ruhig ausatmen, nicht erzwingen.</p>
<p><b>Ein Atem-Anker für die Reset-Pause:</b> etwa vier Sekunden ein, sechs Sekunden langsam aus. Die längere Ausatmung beruhigt. Diese Zeiten sind ein Kurs-Vorschlag, kein Studienwert. Finde einen Rhythmus, der sich für dich ruhig anfühlt.</p>
<p>Aus dem Golf gibt es einen passenden Befund: Bessere Leistungen beim Putten gingen in einer Studie mit einer stärkeren Verlangsamung des Herzschlags kurz vor der Bewegung einher. Ruhe vor der Ausführung scheint also zu helfen, auch wenn das für Darts nicht direkt gemessen wurde. Versprechen lässt sich daraus nichts, aber ausprobieren kostet nichts.</p>
<p>Heute verbindest du Atmung und Tempo: In der Mikropause atmest du einmal aus, in der Reset-Pause machst du den längeren Atem-Anker. So bekommt dein Rhythmus einen festen Rahmen.</p>` }
      ],
      fehler: [
        { bild: 'Die Aufnahmen werden immer schneller, je schlechter es läuft', ursache: 'Frust beschleunigt den Takt, die Routine schrumpft.', korrektur: 'Nach jedem Fehlwurf eine Mikropause mit einem bewussten Ausatmen.' },
        { bild: 'Du zielst lange, setzt ab und der Arm wird schwer', ursache: 'Zu langes Verharren, oft aus Angst vor dem Fehlwurf.', korrektur: 'Feste Zielzeit von zwei bis drei Sekunden. Passt es nicht, absetzen und die Routine neu starten.' },
        { bild: 'Gegen Ende der Einheit wird die Gruppe deutlich breiter', ursache: 'Ermüdung in Hand und Unterarm oder nachlassende Konzentration.', korrektur: 'Pause einlegen oder die Einheit beenden. Griffdruck locker halten.' },
        { bild: 'Mit Musik wirst du schneller als sonst', ursache: 'Du passt dich dem Takt des Liedes an statt dem eigenen.', korrektur: 'Ruhigere Musik wählen oder ein Metronom auf dein eigenes Tempo stellen.' },
        { bild: 'Du hältst vor dem Wurf die Luft an', ursache: 'Anspannung, oft bei Doppeln.', korrektur: 'Einmal ruhig ausatmen und in der natürlichen Pause werfen, ohne die Luft festzuhalten.' }
      ],
      merke: ['Nicht schnell oder langsam, sondern gleich.', 'Mikropause nach dem Fehlwurf, Reset-Pause nach der Serie.', 'Müde Wiederholungen trainieren den Fehler mit.', 'Schmerz ist ein Stoppsignal.']
    },
    aufwaermen: { text: 'Schultern kreisen, Unterarme sanft dehnen (je 15 Sekunden), dann 5 Aufnahmen auf die T20. Wirf zu Beginn zusätzlich 5 Aufnahmen auf die T20 mit Punktzählung für den Ermüdungs-Check.', minuten: 6 },
    drills: [
      { id: 't32-d1', titel: 'Tempo-Leiter', minuten: 12, prio: 1,
        wie: `<p>Drei Blöcke à <b>5 Aufnahmen</b> auf die T20: Block 1 bewusst langsam, Block 2 bewusst zügig, Block 3 in deinem natürlichen Tempo. Zähle in jedem Block die Darts im 20er-Segment und notiere sie getrennt.</p>
<p>Eingetragen wird die Summe aller 45 Darts. Die Blockwerte zeigen dir, welches Tempo dir liegt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment, alle drei Blöcke (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Ist der langsame Block der schlechteste, verkrampfst du beim Zielen. Dein Tempo liegt dann eher im zügigen Bereich.',
        varianten: { leichter: 'Nur zwei Blöcke: langsam und natürlich.', schwerer: 'Vier Blöcke, zusätzlich „sehr zügig“, und jeden Block mit Video prüfen.' } },
      { id: 't32-d2', titel: 'Metronom-Session', minuten: 10, prio: 2,
        wie: `<p>Stell ein Metronom (App) auf einen ruhigen Takt, etwa einen Schlag alle vier bis fünf Sekunden. Wirf <b>15 Aufnahmen</b> auf die T20, jeden Dart auf einen Schlag. Zähle die Darts im 20er-Segment.</p>
<p>Der Takt ist ein Kurs-Vorschlag. Passe ihn an, bis er sich natürlich anfühlt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment im Takt (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Fühlst du dich vom Takt gehetzt, ist er zu schnell eingestellt. Lieber einen Schlag langsamer und dafür jeden Dart sauber.',
        varianten: { leichter: 'Nur der erste Dart jeder Aufnahme im Takt, die anderen frei.', schwerer: 'Takt um eine Sekunde verkürzen, ohne dass die Gruppe breiter wird.' } },
      { id: 't32-d3', titel: 'Mikropause', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die T20. Nach jedem Dart, der nicht im 20er-Segment steckt: ein bewusstes Ausatmen, bevor du den nächsten Dart ansetzt. Zähle die Darts im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 24, normal: 28, schwer: 33 },
        tipp: 'Vergisst du die Mikropause gerade nach zwei Fehlwürfen hintereinander, ist der Frust schneller als die Gewohnheit. Das Ausatmen hörbar machen.',
        varianten: { leichter: 'Mikropause nur nach Darts in der 1 oder 5.', schwerer: 'Nach jeder Aufnahme unter 40 zusätzlich eine Reset-Pause mit Atem-Anker.' } },
      { id: 't32-d4', titel: 'Doppel im Takt', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D20. Halte bewusst dasselbe Tempo wie bei der T20: Zielzeit zwei bis drei Sekunden, nicht länger. Zähle die Doppeltreffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D20 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Zögerst du auf dem Doppel länger als auf der Triple, baut sich Spannung auf. Gleicher Takt, gleiche Kurzroutine.',
        varianten: { leichter: 'Zähle auch Darts im äußeren Single-Feld der 20 direkt unter dem Doppel.', schwerer: 'D16 statt D20, gleicher Takt.' } },
      { id: 't32-d5', titel: 'Die freie Hand', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Leg vorher fest, wo deine freie Hand ist, etwa locker vor dem Bauch. Vor dem dritten Dart prüfst du bewusst, ob sie noch dort ist. Gezählt werden nur die <b>dritten Darts</b> im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Dritte Darts im 20er-Segment (von 15)' },
        ziel: { leicht: 6, normal: 7, schwer: 9 },
        tipp: 'Wird der dritte Dart trotz ruhiger Hand schlechter, liegt es eher am Tempo. Vor Dart drei genauso lange zielen wie vor Dart eins.',
        varianten: { leichter: 'Einen vierten Dart als Gewicht in der freien Hand behalten.', schwerer: 'Der dritte Dart zählt nur in der Triple oder im Single-Feld oberhalb der Triple.' } },
      { id: 't32-d6', titel: 'Musik-Drill', minuten: 12, prio: 3,
        wie: `<p>Such dir Musik, deren Tempo zu deinem Wurftempo passt. Wirf <b>20 Aufnahmen</b> auf die T20 und zähle die Gesamtpunkte. Vergleiche danach mit einem ähnlichen Block ohne Musik aus den letzten Tagen.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen mit Musik', max: 3600 },
        ziel: { leicht: 640, normal: 740, schwer: 850 },
        tipp: 'Wirst du mit Musik hektisch, ist das Lied zu schnell. Ruhiger wählen oder den Takt nur im Kopf abspielen.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Musik mit wechselndem Tempo, du bleibst trotzdem in deinem Takt.' } },
      { id: 't32-d7', titel: 'Ermüdungs-Check', minuten: 8, prio: 3,
        wie: `<p>Am Ende deiner heutigen Einheit wirfst du noch einmal <b>5 Aufnahmen</b> auf die T20 und zählst die Punkte. Vergleiche sie mit den 5 Aufnahmen vom Aufwärmen. Wirf danach noch <b>10 lockere Aufnahmen</b> auf dein Lieblingsdoppel zum Ausklang.</p>
<p>Abhaken, wenn beide Werte notiert und verglichen sind.</p>`,
        eingabe: { typ: 'erledigt', label: 'Anfang und Ende verglichen und notiert' },
        tipp: 'Liegt der Endwert deutlich unter dem Anfang, plane die nächste Einheit kürzer oder mit einer zusätzlichen Pause.',
        varianten: { leichter: 'Nur 3 Aufnahmen am Anfang und am Ende.', schwerer: 'Zusätzlich einen Block in der Mitte, um den Verlauf zu sehen.' } }
    ],
    challenge: { id: 't32-c', titel: 'Konzentrations-Block', minuten: 12,
      wie: `<p><b>20 Aufnahmen</b> auf die T20 am Stück, Gesamtpunkte zählen. Erlaubt ist genau <b>eine Reset-Pause</b> nach freier Wahl. Setze sie bewusst ein, etwa nach einer Serie schwacher Aufnahmen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
      medaillen: { bronze: 680, silber: 780, gold: 880 } },
    reflexion: 'Welches Tempo hat dir heute die engste Gruppe gebracht? Wann hast du deine Reset-Pause eingesetzt, und hat sie geholfen?',
    hausaufgabe: 'Übe den Atem-Anker dreimal am Tag für eine Minute, etwa vor dem Essen: vier Sekunden ein, sechs Sekunden aus. Je vertrauter er dir ist, desto schneller wirkt er am Board.'
  },
  {
    tag: 33, stufe: 2, titel: 'Kopfkino und Atem-Anker', fokus: 'mental', minuten: 45, test: false,
    lektion: {
      html: `<p>Gestern ging es um Tempo, Pausen und den Atem-Anker. Heute rückst du den Kopf in den Mittelpunkt. Du lernst ein Werkzeug, das in dieser Stufe noch fehlt: das <b>Vorstellungstraining</b>, im Kurs kurz „Kopfkino“ genannt. Dazu verbindest du es mit zwei Dingen, die du schon kennst: deinem Schlüsselwort aus der Routine und dem Atem-Anker.</p>
<p><b>Was Kopfkino ist:</b> Du spielst einen Wurf oder eine ganze Aufnahme vor deinem inneren Auge ab, so genau wie möglich. Du siehst das Ziel, spürst den Griff, hörst das Geräusch, wenn der Dart einschlägt, und siehst ihn im Feld stecken. Das dauert nur wenige Sekunden und geht auch ohne Board.</p>
<p><b>Was die Forschung sagt:</b> Eine große Auswertung von 86 Studien mit über 3.500 Sportlern fand, dass Vorstellungstraining die Leistung im Mittel verbessert. Am besten wirkte es zusammen mit anderen mentalen Techniken, etwa mit Selbstgespräch. Die Autoren bewerten die Qualität der Belege allerdings als niedrig, und Darts war nicht unter den untersuchten Sportarten. Kopfkino ist also ein vielversprechendes Werkzeug, aber kein Wundermittel.</p>
<p><b>Das zweite Thema: Abschalten und Einschalten.</b> Niemand kann eine ganze Einheit lang voll konzentriert bleiben. Trainer empfehlen deshalb ein klares <b>Fokus-Fenster</b>: Zwischen den Aufnahmen schaust du bewusst weg vom Board und lockerst die Schultern. An der Linie schaltest du mit deiner Routine wieder ein. So sparst du Konzentration für den Moment, in dem sie zählt.</p>
<p><b>Das dritte Thema: der Atem-Anker vor dem Checkout.</b> Vor jedem Dart auf ein Doppel atmest du heute einmal ruhig aus, bevor du ansetzt. Nicht die Luft anhalten, sondern in der natürlichen Pause nach dem Ausatmen werfen.</p>
<p><b>Warum das alles an einem Tag?</b> Weil die drei Werkzeuge zusammen eine Kette bilden: Einschalten an der Linie, Kopfkino der Aufnahme, Atem-Anker vor dem Dart, Schlüsselwort, Wurf. Wer diese Kette beherrscht, steht auch dann ruhig an der Linie, wenn es um ein Leg geht.</p>
<p>Zum Schluss wirfst du die 36 als Vorgeschmack auf morgen. Dann geht es um ungerade Reste, und dort musst du vor dem ersten Dart den ganzen Weg im Kopf haben. Das ist Kopfkino in Reinform.</p>`,
      vertiefung: [
        { titel: 'Was die Forschung über Vorstellungstraining sagt', html: `<p>Vorstellungstraining gehört zu den am häufigsten untersuchten Methoden der Sportpsychologie. Eine Auswertung aus dem Jahr 2025 fasste 86 Studien mit zusammen 3.593 Sportlern zusammen. Die wichtigsten Ergebnisse in eigenen Worten:</p>
<ul>
<li>Vorstellungstraining verbesserte die Leistung im Mittel spürbar, die Forscher sprechen von einem mittleren Effekt.</li>
<li>In Kombination mit anderen mentalen Techniken, zum Beispiel Selbstgespräch, wirkte es besser als allein.</li>
<li>Am günstigsten war in der Analyse eine Dosis von etwa 10 Minuten pro Einheit, dreimal pro Woche.</li>
</ul>
<p><b>Die ehrlichen Einschränkungen:</b> Die Autoren selbst bewerten die Qualität der Belege als niedrig. Viele Studien sind klein, und es gibt Hinweise darauf, dass eher erfolgreiche Studien veröffentlicht werden. Darts wurde in dieser Auswertung nicht untersucht. Deshalb verspricht dir der Kurs keine bestimmte Verbesserung.</p>
<p><b>Warum es trotzdem einen Versuch wert ist:</b> Kopfkino kostet nichts, braucht kein Board und lässt sich überall üben. Es passt perfekt zu Tagen, an denen du wenig Zeit hast, oder zu den Minuten vor dem Einschlafen. Und es verbindet sich gut mit deinem Schlüsselwort, was laut der Auswertung sogar die wirksamere Form ist.</p>
<p>Behandle es wie jedes andere Werkzeug im Kurs: ausprobieren, ehrlich beobachten, behalten, was dir hilft.</p>` },
        { titel: 'So funktioniert gutes Kopfkino', html: `<p>Nicht jede Vorstellung ist gleich hilfreich. Ein vages „ich treffe schon“ bringt wenig. Wirksames Kopfkino ist konkret und läuft wie ein Film ab.</p>
<p><b>Fünf Regeln für deine Vorstellung:</b></p>
<ol>
<li><b>Aus deinen eigenen Augen:</b> Du siehst das Board so, wie du es an der Linie siehst, nicht wie eine Kamera von außen.</li>
<li><b>Mit allen Sinnen:</b> den Fuß an der Marke, den Griff, das Ausatmen, das Geräusch des Einschlags.</li>
<li><b>In echtem Tempo:</b> Die Vorstellung dauert ungefähr so lange wie der echte Wurf, keine Zeitlupe.</li>
<li><b>Mit gutem Ausgang:</b> Der Dart steckt dort, wo er hinsoll. Stell dir nicht den Fehlwurf vor, den du vermeiden willst.</li>
<li><b>Kurz:</b> Vor einer Aufnahme reichen fünf bis zehn Sekunden.</li>
</ol>
<p><b>Das Drei-Minuten-Kino</b> ist eine Übung für Tage ohne Board: Augen schließen, deinen Stand, deinen Griff und deinen Atem vorstellen, dann drei Aufnahmen auf die T20 in allen Einzelheiten. Zum Schluss ein Checkout: 40 Rest, ein Dart in die D20. Danach Augen auf, fertig.</p>
<p><b>Wenn die Vorstellung „verrutscht“</b> und du dir plötzlich einen Fehlwurf vorstellst, ist das normal. Spul einfach zurück und spiel die Szene noch einmal mit gutem Ende ab. Mit etwas Übung wird das Bild stabiler.</p>
<p>Viele Spieler merken, dass ihnen die Vorstellung am Anfang schwerfällt. Auch das ist normal. Kopfkino ist eine Fähigkeit, die man trainiert wie jede andere.</p>` },
        { titel: 'Abschalten und Einschalten: das Fokus-Fenster', html: `<p>Konzentration ist begrenzt. Für Einsteiger wird eine Spanne von etwa 15 bis 20 Minuten voller Konzentration am Stück genannt. Wer versucht, eine ganze Einheit lang ununterbrochen angespannt zu sein, ist nach kurzer Zeit erschöpft.</p>
<p>Die Lösung aus der Trainerpraxis heißt <b>Fokus-Fenster</b>: Du konzentrierst dich nur dann voll, wenn es darauf ankommt, also von der Routine bis zum Ende des Follow-through. Dazwischen lässt du bewusst los.</p>
<p><b>So sieht das aus:</b></p>
<ul>
<li><b>Abschalten:</b> Nach der Aufnahme Darts ziehen, kurz vom Board wegschauen, Schultern lockern, an etwas anderes denken.</li>
<li><b>Einschalten:</b> Fuß in die Marke, Routine starten. Ab jetzt gibt es nur noch das Ziel.</li>
</ul>
<p>Das klingt nach einer Kleinigkeit, hat aber eine große Wirkung. Wer zwischen den Aufnahmen über die letzte schwache Aufnahme grübelt, kommt schon müde an die Linie. Wer abschaltet, startet jede Aufnahme frisch.</p>
<p>Dazu passt ein Grundsatz, den viele Trainer betonen: <b>ein Dart nach dem anderen.</b> Die Aufmerksamkeit gehört dem aktuellen Wurf, nicht dem Spielstand, nicht der letzten Aufnahme und nicht dem Ergebnis des Drills. Das Fokus-Fenster macht diesen Grundsatz zu einer konkreten Gewohnheit.</p>
<p>Heute übst du das Fokus-Fenster bewusst auf der 19. Achte darauf, dass das Einschalten immer gleich beginnt, mit dem Fuß an der Marke.</p>` },
        { titel: 'Der Atem-Anker vor dem Checkout', html: `<p>Den Atem-Anker hast du gestern als Werkzeug für Pausen kennengelernt. Heute setzt du ihn gezielt dort ein, wo die Anspannung am größten ist: vor dem Dart auf ein Doppel.</p>
<p><b>Die Kurzform vor jedem Doppel-Dart:</b> einmal ruhig ausatmen, in der natürlichen Pause danach den Punkt fixieren und werfen. Mehr nicht. Der lange Atem-Anker mit etwa vier Sekunden ein und sechs Sekunden aus bleibt für Reset-Pausen reserviert. Diese Zeiten sind ein Kurs-Vorschlag, kein Studienwert.</p>
<p><b>Warum gerade die Ausatmung?</b> Aus dem Präzisionsschießen ist bekannt, dass Schützen häufig in der Pause am Ende des Ausatmens abdrücken. Für Darts ist das nicht eigens untersucht, aber die Idee lässt sich gut übertragen. Wichtig ist, was du nicht tust: die Luft lange anhalten. Das erhöht die Spannung im Oberkörper und macht den Wurf steif.</p>
<p><b>Zusammen mit dem Kopfkino</b> ergibt sich vor einem Checkout eine klare Abfolge: Rest ansagen, Weg im Kopf sehen, Fuß an die Marke, ausatmen, Punkt, Wurf. Heute übst du diese Abfolge an geraden Resten, die du seit der Doppel-Kette kennst. So kannst du dich ganz auf den Ablauf konzentrieren, ohne viel rechnen zu müssen.</p>
<p>Notiere nach den Drills, ob du den Atem-Anker vor jedem Doppel-Dart geschafft hast. Gerade wenn es läuft, wird er gern vergessen.</p>` },
        { titel: 'Die 36: ein Vorgeschmack auf ungerade Reste', html: `<p>Die 36 ist ein schöner Übergang zwischen der Doppel-Kette und den ungeraden Resten. Auf den ersten Blick ist sie einfach: 36 Rest, also D18.</p>
<p><b>Was passiert bei Fehlwürfen nach innen?</b></p>
<ul>
<li>Single 18: 18 Rest, also D9. Noch ein Doppel.</li>
<li>Single 9: 9 Rest. Jetzt ist der Rest ungerade, und du brauchst einen Stellungswurf: Single 1, dann D4.</li>
</ul>
<p>Die Halbierungskette der 36 ist also kurz. Nach nur einem Fehlwurf nach innen landest du auf der ungewohnten D9, nach dem zweiten auf einem ungeraden Rest. Genau deshalb gilt die 32 bei vielen Spielern als angenehmer.</p>
<p><b>Warum du sie heute trotzdem wirfst:</b> Im Spiel kannst du dir deinen Rest nicht immer aussuchen. Wer die 36 kennt, weiß vor dem ersten Dart, wohin die Reise nach einem Fehlwurf geht. Das ist der Kern des Kopfkinos am Board: nicht nur den Treffer sehen, sondern auch den Plan B.</p>
<p>Morgen lernst du, wie du jeden ungeraden Rest bis 39 mit einer Single auf ein gutes Doppel stellst. Die 9 aus der 36er-Kette ist dann einer dieser Reste: Single 1 und D4.</p>` }
      ],
      fehler: [
        { bild: 'Beim Kopfkino stellst du dir unbewusst den Fehlwurf vor', ursache: 'Die Angst vor dem Fehler drängt sich ins Bild.', korrektur: 'Szene anhalten, zurückspulen und mit gutem Ende neu abspielen. Erst dann werfen.' },
        { bild: 'Die Vorstellung dauert so lange, dass der Rhythmus verloren geht', ursache: 'Zu viele Einzelheiten oder Zeitlupe.', korrektur: 'Fünf bis zehn Sekunden in echtem Tempo. Lieber eine klare Szene als ein langer Film.' },
        { bild: 'Zwischen den Aufnahmen grübelst du über die letzte schwache Aufnahme', ursache: 'Kein bewusstes Abschalten.', korrektur: 'Darts ziehen, kurz vom Board wegschauen, Schultern lockern. Eingeschaltet wird erst wieder mit dem Fuß an der Marke.' },
        { bild: 'Vor dem Doppel hältst du die Luft an', ursache: 'Anspannung, besonders bei einem wichtigen Rest.', korrektur: 'Einmal ruhig ausatmen und in der natürlichen Pause werfen, ohne die Luft festzuhalten.' },
        { bild: 'Bei der 36 wirfst du nach einer Single 18 wieder auf die D18', ursache: 'Der Plan B war nicht im Kopf.', korrektur: 'Vor dem ersten Dart die Kette ansagen: „36, D18, sonst D9.“ Nach jedem Dart neu rechnen.' }
      ],
      merke: ['Kopfkino: aus eigenen Augen, mit allen Sinnen, in echtem Tempo, mit gutem Ende.', 'Zwischen den Aufnahmen abschalten, an der Linie einschalten.', 'Vor jedem Doppel-Dart einmal ruhig ausatmen.', 'Vor dem Checkout den Weg und den Plan B sehen.']
    },
    aufwaermen: { text: 'Schultern lockern, dann 4 lockere Aufnahmen auf die große 20. Danach je eine Aufnahme auf T20 und D20, vor der du die Aufnahme zuerst mit geschlossenen Augen im Kopf abspielst.', minuten: 6 },
    drills: [
      { id: 't33-d1', titel: 'Erst sehen, dann werfen', minuten: 10, prio: 1,
        wie: `<p><b>12 Aufnahmen</b> auf die T20. Vor jeder Aufnahme schließt du für fünf bis zehn Sekunden die Augen und spielst die Aufnahme im Kopf ab: Stand, Ausatmen, Flug, drei Darts im Segment. Dann Augen auf, Routine, werfen.</p>
<p>Zähle die Gesamtpunkte.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
        ziel: { leicht: 370, normal: 430, schwer: 500 },
        tipp: 'Fällt dir die erste Aufnahme nach dem Augenöffnen schwer, ist das Bild zu lang. Nur eine Szene, in echtem Tempo.',
        varianten: { leichter: 'Kopfkino nur vor jeder zweiten Aufnahme.', schwerer: 'Vor jeder Aufnahme zusätzlich das Schlüsselwort und danach eine Routine-Note von 1 bis 10 notieren.' } },
      { id: 't33-d2', titel: 'Atem-Anker auf gerade Reste', minuten: 12, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf alle geraden Reste von <b>40 abwärts bis 2</b>: 40, 38, 36 und so weiter, also 20 Durchgänge. Echte Regeln: Double Out, fällt eine Single, spielst du mit dem neuen Rest weiter, ein Bust beendet den Durchgang.</p>
<p>Vor <b>jedem</b> Dart auf ein Doppel einmal ruhig ausatmen. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Vergisst du das Ausatmen gerade nach einem knappen Fehlwurf, ist der Ärger schneller als die Gewohnheit. Das Ausatmen hörbar machen.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Reihenfolge zufällig mit Zetteln aus einer Schüssel.' } },
      { id: 't33-d3', titel: 'Fokus-Fenster auf die 19', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T19. Nach jeder Aufnahme: Darts ziehen, kurz vom Board wegdrehen, Schultern lockern, an etwas anderes denken. Eingeschaltet wird erst wieder mit dem Fuß an der Marke und der Routine.</p>
<p>Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten auf die 19 (von 15)', max: 15 },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Kommst du nach dem Abschalten schwer wieder hinein, beginnt dein Einschalten nicht immer gleich. Immer zuerst der Fuß an die Marke, dann der Rest der Routine.',
        varianten: { leichter: 'Schwelle 30 statt 40.', schwerer: 'Schwelle 50, also mindestens zwei Darts im Segment plus ein gutes drittes Feld.' } },
      { id: 't33-d4', titel: 'Kopfkino am Doppel', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16. Vor jeder Aufnahme ein kurzes Kopfkino: Du siehst den Dart in der Mitte des Doppelfeldes stecken. Dann dein Schlüsselwort, Ausatmen, Wurf.</p>
<p>Zähle alle Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Siehst du im Kopf immer nur die Zahl 16 statt des Doppelfeldes, ist das Bild zu ungenau. Stell dir den Dart genau zwischen den beiden Drähten des Doppels vor.',
        varianten: { leichter: 'D20 statt D16.', schwerer: 'Vor jedem einzelnen Dart ein Kopfkino von zwei bis drei Sekunden.' } },
      { id: 't33-d5', titel: 'Drei-Minuten-Kino plus Board', minuten: 10, prio: 3,
        wie: `<p><b>5 Runden.</b> Jede Runde beginnt mit dem Drei-Minuten-Kino in Kurzform: Augen zu, drei Aufnahmen auf die T20 und ein Checkout von 40 über die D20 im Kopf abspielen. Danach wirfst du genau das: <b>3 Aufnahmen auf die T20</b> und einen Durchgang mit 3 Darts von 40 Rest.</p>
<p>Abhaken, wenn alle fünf Runden geschafft sind. Notiere, ob sich die echten Würfe vertrauter angefühlt haben.</p>`,
        eingabe: { typ: 'erledigt', label: '5 Runden Kopfkino und Board geschafft' },
        tipp: 'Wenn dir die Bilder nach zwei Runden verschwimmen, mach die Vorstellung kürzer statt länger. Eine klare Szene reicht.',
        varianten: { leichter: '3 Runden.', schwerer: 'Der Checkout wechselt jede Runde: 40, 32, 36, 24, 16.' } },
      { id: 't33-d6', titel: 'Werfen vor Publikum', minuten: 10, prio: 3,
        wie: `<p>Bitte jemanden zuzuschauen oder stell dein Handy so auf, dass es dich filmt, als würde dein Video später gezeigt. Wirf <b>10 Aufnahmen</b> auf die T20 mit vollständiger Routine und Fokus-Fenster. Zähle die Gesamtpunkte.</p>
<p>Ein Publikum erzeugt leichten Druck, so wie später in der Liga.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
        ziel: { leicht: 300, normal: 350, schwer: 400 },
        tipp: 'Wirst du vor Zuschauern schneller, willst du die Situation hinter dich bringen. Bewusst bei deinem eigenen Tempo bleiben.',
        varianten: { leichter: 'Nur filmen, niemand schaut live zu.', schwerer: 'Der Zuschauer darf dich zwischen den Aufnahmen ansprechen.' } },
      { id: 't33-d7', titel: 'Kopfkino für die 36', minuten: 12, prio: 3,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts, jeder startet bei <b>36 Rest</b>. Vor jedem Durchgang sagst du die Kette an: „36, D18, sonst D9, sonst 1 und D4.“ Echte Regeln: Double Out, ein Bust beendet den Durchgang.</p>
<p>Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 36 (von 15)', max: 15 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Wirfst du nach einer Single 18 noch einmal auf die D18, war der Plan B nicht im Kopf. Neuen Rest laut sagen, bevor du ansetzt.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Ein Checkout zählt nur mit dem ersten oder zweiten Dart.' } }
    ],
    challenge: { id: 't33-c', titel: 'Atem-Checkouts', minuten: 10,
      wie: `<p><b>10 Durchgänge</b> à 3 Darts auf die Reste <b>40, 36, 32, 24 und 16</b>, die Liste zweimal hintereinander. Vor jedem Durchgang ein kurzes Kopfkino, vor jedem Doppel-Dart einmal ausatmen. Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
      eingabe: { typ: 'punkte', label: 'Checkouts aus 10 Durchgängen', max: 10 },
      medaillen: { bronze: 1, silber: 2, gold: 3 } },
    reflexion: 'Fiel es dir leicht, dir die Würfe vorzustellen? Hat das Abschalten zwischen den Aufnahmen geholfen, frischer an die Linie zu kommen?',
    hausaufgabe: 'Mach heute Abend das Drei-Minuten-Kino ohne Board. Spiel danach zusätzlich einen ungeraden Rest im Kopf durch: 37 Rest, Single 5, dann D16. Morgen ist genau das dein Thema.'
  },
  {
    tag: 34, stufe: 2, titel: 'Checkouts bis 40: ungerade Reste', fokus: 'checkout', minuten: 45, test: false,
    lektion: {
      html: `<p>Gerade Reste bis 40 kennst du jetzt: Die Hälfte ist das Doppel. Aber was, wenn 37 übrig ist? Oder 23? Ein ungerader Rest lässt sich nie mit einem Doppel beenden, denn jedes Doppel ist eine gerade Zahl. Du brauchst also zuerst einen <b>Stellungswurf</b>, auch Setup genannt.</p>
<p><b>Die Grundidee:</b> Mit einer Single machst du aus dem ungeraden Rest einen geraden, am besten deinen Wunschrest. Bei 37 wirfst du auf die Single 5 und hast dann 32 Rest, also D16. Bei 23 wirfst du auf die Single 7 und hast 16 Rest, also D8.</p>
<p><b>Die Wunschreste</b> sind die aus der Doppel-Kette: <b>32, 16, 8, 4 und 2</b>. Sie lassen sich oft halbieren und verzeihen Fehlwürfe nach innen. Wer die 40er-Schule bevorzugt, stellt stattdessen auf 40 oder 20.</p>
<p><b>Eine einfache Regel für den Kopf:</b> Zieh von deinem Rest den größten Wunschrest ab, der passt, und schau, ob eine Single übrig bleibt, die es auf dem Board gibt.</p>
<ul>
<li>33 bis 39: Single 1 bis 7, dann D16 (zum Beispiel 35 = 3 und D16).</li>
<li>17 bis 31: Single 1 bis 15, dann D8 (zum Beispiel 27 = 11 und D8).</li>
<li>9 bis 15: Single 1 bis 7, dann D4 (zum Beispiel 13 = 5 und D4).</li>
<li>5 und 7: Single 1 oder 3, dann D2. Und 3 = Single 1, dann D1.</li>
</ul>
<p><b>Ziel für den Setup-Dart ist das große Single-Feld</b> zwischen Triple- und Doppelring. Es ist das breiteste Stück des Segments. Eine Triple brauchst du hier nicht, und bei kleinen Resten kann sie sogar schaden: Bei 7 Rest wäre eine T3 ein Bust.</p>
<p><b>Der wichtigste Satz des Tages:</b> Der Setup-Dart verdient volle Konzentration. Er fühlt sich unwichtig an, weil er kein Doppel ist. Doch wer ihn nachlässig wirft, steht danach wieder auf einem ungeraden Rest und hat einen Dart verschenkt.</p>
<p>Heute übst du das Rechnen, das Stellen und das Checken als Einheit. Am Ende sollst du jeden ungeraden Rest bis 39 ohne Zögern ansagen können.</p>`,
      vertiefung: [
        { titel: 'Die Tabelle im Kopf: 16er-Schule', html: `<p>Hier sind alle ungeraden Reste von 3 bis 39 mit einem Standardweg, der auf D16, D8, D4, D2 oder D1 führt. Alle Wege sind nachgerechnet.</p>
<ul>
<li><b>39</b> = 7, D16 · <b>37</b> = 5, D16 · <b>35</b> = 3, D16 · <b>33</b> = 1, D16</li>
<li><b>31</b> = 15, D8 · <b>29</b> = 13, D8 · <b>27</b> = 11, D8 · <b>25</b> = 9, D8</li>
<li><b>23</b> = 7, D8 · <b>21</b> = 5, D8 · <b>19</b> = 3, D8 · <b>17</b> = 1, D8</li>
<li><b>15</b> = 7, D4 · <b>13</b> = 5, D4 · <b>11</b> = 3, D4 · <b>9</b> = 1, D4</li>
<li><b>7</b> = 3, D2 · <b>5</b> = 1, D2 · <b>3</b> = 1, D1</li>
</ul>
<p>Erkennst du das Muster? Die Singles wiederholen sich: 7, 5, 3, 1 für die Bereiche über 32, über 8 und über 2. Nur der Bereich 17 bis 31 braucht mehr Zahlen, nämlich die ungeraden Singles von 1 bis 15.</p>
<p>Du musst die Tabelle nicht heute auswendig lernen. Es reicht, das Prinzip zu verstehen: <b>Wunschrest abziehen, Single werfen, Doppel spielen.</b> Mit jedem Training sitzt ein Weg mehr im Kopf.</p>
<p>Profis haben solche Wege fest gespeichert und entscheiden am Board nicht mehr. Trainer empfehlen genau das, weil eine Entscheidung unter Druck zusätzlich belastet. Je öfter du die Wege heute laut ansagst, desto schneller sind sie automatisch.</p>` },
        { titel: 'Die 40er-Schule als Alternative', html: `<p>Nicht jeder mag die D16. Wer sich auf der D20 wohler fühlt, stellt ungerade Reste auf 40 oder 20 statt auf 32 oder 16.</p>
<p><b>Beispiele aus der 40er-Schule:</b> 39 = 19 und D10, 37 = 17 und D10, 35 = 15 und D10, 33 = 13 und D10. Moment, warum D10 und nicht D20? Weil 39 minus 19 genau 20 ergibt, und 20 Rest heißt D10. Auf 40 stellen kannst du von einem Rest unter 40 natürlich nicht, also bleibt die nächste Station der 40er-Kette.</p>
<p>Das zeigt die Schwäche dieser Schule bei Resten unter 40: Du landest oft auf der D10, einem seitlichen Doppel. Die 16er-Schule bringt dich dagegen öfter auf ein Doppel mit langer Halbierungskette.</p>
<p>Über 40 sieht es anders aus. Bei 41 bis 60 ist die D20 ein starkes Ziel, weil du mit einer Single 20 oder einer anderen großen Zahl leicht auf 40 kommst. Darum geht es an einem späteren Tag dieser Stufe.</p>
<p><b>Empfehlung:</b> Lerne für Reste bis 40 zuerst die 16er-Schule. Sie ist einheitlich und verzeiht mehr. Nutze die 40er-Wege als zweite Option, wenn dir eine Zahl im 16er-Weg nicht liegt. Beide Varianten sind gültig. Entscheidend ist, dass du dich <b>vorher</b> festlegst und nicht am Board grübelst.</p>` },
        { titel: 'Wenn der Setup-Dart danebengeht', html: `<p>Kein Setup-Dart ist sicher. Es lohnt sich deshalb, die häufigsten Fehlwürfe einmal durchzurechnen, damit sie dich am Board nicht überraschen.</p>
<p><b>Beispiel 39, Ziel Single 7:</b></p>
<ul>
<li>Single 7 getroffen: 32 Rest, D16. Plan erfüllt.</li>
<li>Single 19 (rechter Nachbar): 20 Rest, D10. Auch gut.</li>
<li>Single 16 (linker Nachbar): 23 Rest. Ungerade, also neu stellen: 7, dann D8.</li>
<li>Triple 7: 39 − 21 = 18 Rest, D9. Gerade, also spielbar.</li>
</ul>
<p><b>Beispiel 3, Ziel Single 1:</b> Hier wird es tückisch. Triffst du die Single 1, bleibt 2 Rest und du gehst auf die D1. Triffst du aber die Triple 1, ist der Rest null ohne Doppel, also Bust. Triffst du die Double 1, bleibt genau 1 Punkt übrig, ebenfalls Bust. Bei sehr kleinen Resten zielst du deshalb bewusst auf das große Single-Feld, weit weg von Triple und Doppel.</p>
<p><b>Beispiel 7, Ziel Single 3:</b> Eine Triple 3 wäre 9 Punkte, mehr als dein Rest. Bust.</p>
<p>Die Lehre: Je kleiner der Rest, desto mehr kommt es auf das große Single-Feld an. Und nach jedem Dart rechnest du neu, wie in der Doppel-Kette gelernt.</p>` },
        { titel: 'Warum der Setup-Dart unterschätzt wird', html: `<p>Viele Spieler werfen Setup-Darts mit halber Aufmerksamkeit. Der Kopf ist schon beim Doppel. Das Ergebnis: eine Single in der falschen Zahl, ein ungerader Rest und ein verlorener Dart.</p>
<p><b>Drei Gründe, warum der Setup-Dart volle Konzentration verdient:</b></p>
<ul>
<li>Er ist ein Zieldart wie jeder andere, nur auf ein ungewohntes Feld. Die 13 oder die 11 wirfst du viel seltener als die 20.</li>
<li>Er entscheidet, ob du danach eine echte Chance hast. Ohne gerade Zahl kein Doppel.</li>
<li>Er wird unter Druck gern hastig geworfen, weil er sich „leicht“ anfühlt.</li>
</ul>
<p><b>So machst du es richtig:</b> Ansage „Single 7, dann D16“, volle Routine, Blick auf die Mitte des großen Single-Feldes. Erst wenn der Dart steckt, denkst du an das Doppel.</p>
<p>Ein Grundsatz aus der Checkout-Lehre passt hierzu: Mit dem letzten Dart einer Aufnahme ist ein sicheres großes Single-Feld, das einen Standardrest hinterlässt, meist besser als ein riskanter Wurf. Wer bei 37 Rest nur noch einen Dart hat, stellt mit der Single 5 auf 32. Dann beginnt die nächste Aufnahme direkt auf dem Doppel.</p>
<p>Heute bekommst du dafür einen eigenen Präzisions-Drill auf die typischen Setup-Zahlen.</p>` },
        { titel: 'Around the Clock als Setup-Training', html: `<p>Für den Setup-Dart brauchst du Zahlen, die du sonst kaum wirfst: 1, 3, 5, 7, 9, 11, 13, 15. Ein einfacher Weg, sie alle zu trainieren, ist das gute alte <b>Around the Clock</b>: 1 bis 20 der Reihe nach, jedes Feld der Zahl zählt, erst nach einem Treffer geht es weiter.</p>
<p>In Stufe 1 hast du dieses Spiel als Rundum-Test kennengelernt. Jetzt bekommt es einen neuen Sinn: Jede Zahl ist ein möglicher Setup-Dart. Wer Around the Clock in wenigen Darts schafft, hat für jede ungerade Restzahl ein gutes Gefühl.</p>
<p><b>Eine Einordnung aus Modellrechnungen:</b> Für 1 bis 20 plus Bull entsprechen etwa 26 Darts Liga-Niveau, 30 bis 35 Kneipenniveau, 40 bis 45 Anfängern und 50 bis 55 Einsteigern. Ohne Bull liegen die Werte etwas darunter. Das sind Modellwerte, keine gemessenen Normen. Viel wichtiger ist dein eigener Vergleich mit Stufe 1.</p>
<p><b>Ein Tipp für das Protokoll:</b> Notiere bei jeder Zahl, wie viele Darts du gebraucht hast. Die drei oder vier teuersten Zahlen sind deine Problemzahlen. Liegen ungerade Setup-Zahlen darunter, wirfst du in den nächsten Tagen am Ende jeder Einheit ein paar Darts auf genau diese Felder.</p>
<p>So wird ein Einsteiger-Spiel zu einem gezielten Checkout-Training.</p>` }
      ],
      fehler: [
        { bild: 'Du wirfst bei einem ungeraden Rest direkt aufs Doppel', ursache: 'Gewohnheit aus dem Doppeltraining, Rest nicht geprüft.', korrektur: 'Vor jeder Aufnahme fragen: gerade oder ungerade? Bei ungerade erst die Single.' },
        { bild: 'Der Setup-Dart landet in der Triple und du überwirfst dich', ursache: 'Ziel war die Triple-Gegend statt des großen Single-Feldes.', korrektur: 'Bei Setups immer die Mitte des großen Single-Feldes zwischen Triple- und Doppelring anvisieren.' },
        { bild: 'Nach dem Setup stehst du am Board und rechnest lange', ursache: 'Der Weg wurde vorher nicht vollständig festgelegt.', korrektur: 'Vor dem ersten Dart den ganzen Weg ansagen: „5, dann D16“.' },
        { bild: 'Der Setup-Dart geht hastig in die Nachbarzahl', ursache: 'Er wird als unwichtig empfunden und ohne Routine geworfen.', korrektur: 'Volle Routine auch für den Setup-Dart, Blick auf das große Single-Feld.' },
        { bild: 'Bei 3 Rest überwirfst du dich mit einer D1 oder T1', ursache: 'Bei sehr kleinen Resten machen Doppel und Triple der Zahl einen Bust.', korrektur: 'Bewusst auf die Mitte des großen Single-Feldes der 1 zielen.' }
      ],
      merke: ['Ungerade? Erst eine Single, dann das Doppel.', 'Wunschreste: 32, 16, 8, 4, 2.', 'Setup auf das große Single-Feld, nicht auf die Triple.', 'Der Setup-Dart verdient volle Konzentration.']
    },
    aufwaermen: { text: 'Arm lockern, dann je 3 Darts auf die große 7, 5, 3 und 1, danach je 3 Darts auf D16 und D8. So kennst du heute schon alle Ziele der Lektion.', minuten: 6 },
    drills: [
      { id: 't34-d1', titel: 'Setup-Präzision', minuten: 12, prio: 1,
        wie: `<p><b>45 Darts</b> als Setup-Würfe: je <b>9 Darts</b> (3 Aufnahmen) auf das große Single-Feld der 7, 5, 3, 1 und 15. Gezählt wird jeder Dart im richtigen Segment (Single, Double oder Triple, Hauptsache die Zahl stimmt).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Setup-Darts im richtigen Segment (von 45)' },
        ziel: { leicht: 20, normal: 24, schwer: 28 },
        tipp: 'Leiden die unteren Zahlen 7 und 3 am meisten, setzt du bei tiefen Zielen falsch an. Ansatzpunkt etwas absenken, Bewegung und Tempo gleich lassen.',
        varianten: { leichter: 'Nur 7, 5 und 3, je 9 Darts.', schwerer: 'Nur Darts im großen Single-Feld zählen, nicht Triple oder Double.' } },
      { id: 't34-d2', titel: 'Ungerade Reste', minuten: 12, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>39, 35, 31, 27, 25, 21, 17, 15, 11, 7</b>. Danach die Liste ein zweites Mal, also 20 Durchgänge. Echte Regeln: Double Out, Bust beendet den Durchgang. Sag vor jedem Durchgang den Weg an.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du viele Durchgänge schon beim Setup, ist der Dart zu hastig. Volle Routine auch für die Single.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Liste rückwärts und mit der 40er-Schule als Weg.' } },
      { id: 't34-d3', titel: 'Kopfrechnen am Board', minuten: 12, prio: 2,
        wie: `<p>Schreib die ungeraden Zahlen von 3 bis 39 auf Zettel und mische sie. Zieh <b>10 Zettel</b>. Für jede Zahl sagst du den Weg laut an, bevor du die Darts in die Hand nimmst, und wirfst dann einen Durchgang mit 3 Darts.</p>
<p>Abhaken, wenn du bei allen 10 Resten ohne Zögern einen gültigen Weg genannt hast.</p>`,
        eingabe: { typ: 'erledigt', label: '10 ungerade Reste mit Weg angesagt und geworfen' },
        tipp: 'Brauchst du bei Zahlen zwischen 17 und 31 lange, merk dir: minus 16, und die Single bleibt übrig.',
        varianten: { leichter: 'Die Tabelle aus der Vertiefung liegt sichtbar neben dir.', schwerer: '15 Zettel, und jeder Weg muss in höchstens drei Sekunden angesagt sein.' } },
      { id: 't34-d4', titel: 'Große Singles', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b>: je 5 Aufnahmen auf das große Single-Feld der 19, der 17 und der 15. Zähle jeden Dart im richtigen Segment.</p>
<p>Diese drei Zahlen brauchst du oft als Setup, etwa bei 51 (19 und D16) oder 31 (15 und D8).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im richtigen Segment (von 45)' },
        ziel: { leicht: 19, normal: 23, schwer: 27 },
        tipp: 'Leidet die 17 (unten rechts) am meisten, kippt dein Handgelenk bei tiefen Zielen. Hand gerade auf der Linie durchziehen.',
        varianten: { leichter: 'Nur 19 und 15.', schwerer: 'Pro Aufnahme ein Dart auf jede der drei Zahlen.' } },
      { id: 't34-d5', titel: 'Kleine Reste, große Fallen', minuten: 12, prio: 3,
        wie: `<p>Je ein Durchgang mit 3 Darts auf die Reste <b>9, 7, 5 und 3</b>, das Ganze viermal hintereinander, also 16 Durchgänge. Echte Regeln: Bei 3 Rest macht eine T1 oder D1 einen Bust, bei 7 Rest eine T3.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge (von 16)', max: 16 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Überwirfst du dich oft beim Setup, zielst du zu nah an Triple oder Doppel. Mitte des großen Single-Feldes anvisieren.',
        varianten: { leichter: 'Nur 9 und 7, je achtmal.', schwerer: 'Ein Checkout zählt nur, wenn der Setup-Dart beim ersten Versuch sitzt.' } },
      { id: 't34-d6', titel: 'Zielfelder D8 und D4', minuten: 10, prio: 3,
        wie: `<p><b>45 Darts</b>: 24 auf die D8 und 21 auf die D4, jeweils in ganzen Aufnahmen. Das sind die Doppel, auf denen die meisten ungeraden Reste unter 32 enden. Zähle alle Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D8 und D4 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen bei der D4 viele Darts in die 18 oder 13, drehst du nach der D8 nicht weit genug zurück. Neu ausrichten, Füße bleiben.',
        varianten: { leichter: 'Nur D8.', schwerer: 'Vor jeder Aufnahme zuerst einen Setup-Dart auf eine kleine Single, erst dann aufs Doppel.' } },
      { id: 't34-d7', titel: 'Around the Clock 1 bis 20', minuten: 10, prio: 3,
        wie: `<p>Around the Clock von <b>1 bis 20</b>: Jedes Feld der Zahl zählt, erst nach einem Treffer geht es weiter. Zähle alle Darts bis zum Treffer auf die 20 und notiere für jede Zahl, wie viele Darts du gebraucht hast.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1 bis 20' },
        ziel: { leicht: 60, normal: 50, schwer: 42 },
        tipp: 'Hängst du an den unteren Zahlen 3, 17, 19 fest, ist der Winkel ungewohnt. Ansatzpunkt tiefer, Bewegung gleich.',
        varianten: { leichter: 'Nur 1 bis 10.', schwerer: 'Nur das große Single-Feld zählt, Triple und Double nicht.' } }
    ],
    challenge: { id: 't34-c', titel: 'Checkout-Liste ungerade', minuten: 10,
      wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>37, 33, 29, 23, 19, 13, 11, 9, 5, 3</b>. Echte Regeln: Double Out, Bust beendet den Durchgang. Den Weg sagst du vorher an. Zähle die gecheckten Reste.</p>`,
      eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 10)', max: 10 },
      medaillen: { bronze: 1, silber: 2, gold: 3 } },
    reflexion: 'Bei welchen ungeraden Resten musstest du am längsten überlegen? Hast du den Setup-Dart mit voller Routine geworfen oder nebenbei?',
    hausaufgabe: 'Lerne die vier Bereiche der 16er-Schule: 33 bis 39 auf D16, 17 bis 31 auf D8, 9 bis 15 auf D4, 5 und 7 auf D2. Lass dir zehn ungerade Zahlen nennen und sag die Single und das Doppel sofort an.'
  },
  {
    tag: 35, stufe: 2, titel: 'Selbstanalyse: Dein Trefferbild lesen', fokus: 'mental', minuten: 45, test: false,
    lektion: {
      html: `<p>Ab einem gewissen Niveau steht kein Trainer mehr bei jedem Wurf neben dir. Du musst dein eigener Trainer werden. Dafür brauchst du die Fähigkeit zur <b>Selbstanalyse</b>: Du liest an deinem Trefferbild ab, was in deinem Wurf passiert, und korrigierst gezielt.</p>
<p><b>Die Fehler-Landkarte für Rechtshänder</b> (Linkshänder spiegeln links und rechts):</p>
<ul>
<li><b>Zu tief:</b> Ellenbogen sackt im Wurf ab, zu wenig Tempo oder ein später Release, bei dem die Hand schon nach unten zeigt.</li>
<li><b>Zu hoch:</b> Handgelenk schnippt nicht in Wurfrichtung, zu früher Release oder zu viel Tempo.</li>
<li><b>Links daneben:</b> Der Rumpf dreht sich mit, oder das Gewicht liegt nicht stabil auf dem vorderen Fuß.</li>
<li><b>Rechts daneben:</b> Der Ellenbogen bricht nach außen aus, oft mit einer Tendenz nach rechts unten.</li>
<li><b>Zufällig in alle Richtungen:</b> meist ein Release-Problem oder ein wechselnder Griffdruck.</li>
</ul>
<p>Diese Zuordnungen stammen aus erfahrenem Trainer- und Spielerwissen, nicht aus Studien. Sie nennen die <b>häufigste</b> Ursache, nicht die einzige. Nimm sie als erste Spur, nicht als fertiges Urteil. Manchmal steckt hinter einem Fehlerbild auch ganz banal ein verbogener Flight oder eine lockere Spitze.</p>
<p><b>Warum sich Selbstanalyse lohnt:</b> Wer seine Fehler selbst lesen kann, trainiert gezielter. Statt einfach mehr Darts zu werfen, arbeitest du genau an der Stelle, die dich Punkte kostet. Das ist der Kern dessen, was in der Forschung gezieltes Üben heißt: klares Ziel, ehrliches Feedback, volle Aufmerksamkeit.</p>
<p><b>Daten statt Gefühl:</b> Das Gefühl täuscht. Viele Spieler glauben, „immer links“ zu werfen, obwohl ihre Darts eigentlich zu tief sind. Deshalb protokollierst du heute 30 Darts genau. Erst wenn ein Fehlerbild mehrfach auftritt, ist es ein Muster. Ein einzelner Ausreißer sagt nichts.</p>
<p><b>Die Ein-Korrektur-Regel:</b> Ändere immer nur <b>eine Sache</b> auf einmal. Wer gleichzeitig Stand, Griff und Release verändert, weiß hinterher nicht, was geholfen hat. Such das häufigste Muster, wähle die wahrscheinlichste Ursache und teste eine Korrektur über mindestens 50 Darts, bevor du urteilst.</p>
<p><b>Dein Trainingstagebuch:</b> Notiere nach jedem Training drei Dinge: einen Messwert, dein häufigstes Fehlerbild und was du dagegen getan hast. Die Akademie speichert deine Messwerte automatisch. Das Fehlerbild kennst nur du. Nach zwei Wochen erkennst du darin Entwicklungen, die dir sonst entgangen wären.</p>`,
      vertiefung: [
        { titel: 'Die Diagnose-Session Schritt für Schritt', html: `<p>Eine gute Diagnose folgt immer demselben Ablauf. Du kannst ihn ab heute jederzeit wiederholen, etwa einmal pro Woche oder wenn sich dein Wurf plötzlich fremd anfühlt.</p>
<ol>
<li><b>Werfen:</b> 30 Darts auf ein festes Ziel, am besten die T20 oder das Bull.</li>
<li><b>Protokollieren:</b> Nach jedem Dart notierst du seine Lage relativ zum Ziel: T für Treffer, O für oben, U für unten, L für links, R für rechts, auch kombiniert wie UL.</li>
<li><b>Auswerten:</b> Zähle die Buchstaben. Gibt es eine Richtung, die klar häufiger vorkommt als die anderen?</li>
<li><b>Unterscheiden:</b> Liegt der Schwerpunkt deiner Gruppe verschoben? Dann ist es ein systematischer Fehler, oft Ausrichtung, Stand oder Zielpunkt. Ist die Gruppe nur breit, aber mittig? Dann ist es Streuung, oft Release, Griff oder Tempo.</li>
</ol>
<p>Diese Trennung zwischen mittlerem Fehler und Streuung ist übrigens genau die, die auch in Studien zum Werfen gemessen wird. Sie ist also kein Trainertrick, sondern ein sauberes Messkonzept.</p>
<p><b>Warum gerade 30 Darts?</b> Mit weniger Darts siehst du Zufall statt Muster. Mit deutlich mehr wirst du müde und misst deine Ermüdung mit. 30 Darts sind ein guter Kompromiss für eine schnelle, aber ehrliche Diagnose.</p>
<p><b>Ein Tipp zur Auswertung:</b> Mal dir ein kleines Fadenkreuz auf Papier und setz für jeden Dart einen Punkt in das passende Feld. Nach 30 Darts siehst du auf einen Blick, ob die Punkte eine Wolke um die Mitte bilden oder ob sie sich in einer Ecke sammeln.</p>` },
        { titel: 'Die Ursachen genauer: Ellenbogen, Handgelenk, Rumpf', html: `<p>Die meisten Fehlerbilder lassen sich auf drei Körperstellen zurückführen. Wer sie kennt, findet schneller die passende Korrektur.</p>
<p><b>Der Ellenbogen</b> ist der Drehpunkt deiner Wurfbewegung. Sackt er ab, gehen die Darts tief. Bricht er nach außen aus, gehen sie nach rechts oder rechts unten. Nach innen geklappt, wandern sie nach links. Viele gute Werfer heben den Ellenbogen gegen Ende der Bewegung leicht an. Eine kleine Bewegungsanalyse beschrieb bei einem Profi einen fast ruhigen Ellenbogen im Rückschwung, der erst kurz vor dem Abwurf leicht nach oben ging.</p>
<p><b>Das Handgelenk</b> steuert vor allem die Höhe. Ein Schnippen, das nicht in Wurfrichtung zeigt, ist eine häufige Ursache für zu hohe Darts. Ein Handgelenk, das beim Loslassen eindreht, lenkt den Dart zur Seite.</p>
<p><b>Der Rumpf</b> sollte ruhig bleiben. Dreht er sich mit oder lehnst du dich während des Wurfs nach vorn, verschiebt sich die Abwurfposition. Das zeigt sich oft als konstanter Seitenfehler.</p>
<p><b>Ein guter Test für den Ellenbogen:</b> Fass mit der freien Hand locker unter deinen Wurfellenbogen und wirf ein paar Darts. Spürst du, dass er nach unten drückt oder zur Seite wandert? Dann hast du einen Kandidaten für dein Fehlerbild gefunden.</p>` },
        { titel: 'Eine Korrektur und die Umbau-Delle', html: `<p>Die Ein-Korrektur-Regel klingt streng, hat aber einen einfachen Grund: Nur so kannst du eine Wirkung einer Ursache zuordnen. Trainer empfehlen außerdem, nach jeder Änderung mindestens 50 bis 100 Darts zu werfen, bevor man urteilt.</p>
<p><b>Rechne mit einer Delle.</b> Nach einer Technikänderung wird man oft kurz schlechter. Die neue Bewegung ist ungewohnt, die alte saß tief. Die Lernforschung beschreibt, dass Fortschritt in Wellen kommt. Wer das nicht weiß, wechselt nach zwei schwachen Aufnahmen frustriert zurück und lernt nie, ob die Korrektur geholfen hätte.</p>
<p><b>So gehst du mit einer Korrektur um:</b></p>
<ul>
<li>Formuliere sie in einem kurzen Satz, etwa „Ellenbogen bleibt oben“ oder „Stand drei Zentimeter nach links“.</li>
<li>Teste sie mindestens über die Drills eines Trainingstages.</li>
<li>Vergleiche erst dann mit deinem Protokoll von vorher.</li>
<li>Hilft sie, bleibt sie. Hilft sie nicht, nimmst du sie zurück und testest die nächstwahrscheinliche Ursache.</li>
</ul>
<p>Systematische Fehler wie eine verschobene Gruppe lassen sich oft schnell beheben, manchmal schon durch eine kleine Änderung am Stand. Streuung braucht dagegen Geduld und viele saubere Wiederholungen. Erwarte bei Streuung keine Wunder an einem Tag.</p>` },
        { titel: 'Feedback richtig dosieren', html: `<p>Darts hat einen großen Vorteil gegenüber vielen anderen Sportarten: Du siehst nach jedem Dart sofort, wo er gelandet ist. Dieses Ergebnis-Feedback ist kostenlos und ehrlich.</p>
<p>Die Bewegungsforschung warnt aber vor zu viel zusätzlichem Technik-Feedback. Nach einer klassischen Idee macht ständiges Feedback abhängig, weil man sich darauf verlässt, statt selbst zu spüren. Die Studienlage dazu ist allerdings uneinheitlich. In einer Untersuchung war häufiges Feedback sogar hilfreich, solange es sich auf die Wirkung bezog und nicht auf den Körper.</p>
<p><b>Was heißt das praktisch?</b></p>
<ul>
<li>Schraub nicht nach jedem Dart an deiner Technik. Sammle 30 Darts und schau dann auf das Muster.</li>
<li>Nutze Videos gebündelt: einmal filmen, gründlich anschauen, eine Erkenntnis ableiten.</li>
<li>Formuliere Rückmeldungen an dich selbst möglichst über das Ergebnis: „Die Gruppe liegt links“ statt „mein Ellenbogen ist falsch“.</li>
<li>Bitte Mitspieler, dir nicht nach jeder Aufnahme Tipps zu geben. Eine Rückmeldung am Ende einer Serie ist wertvoller als zehn zwischendurch.</li>
</ul>
<p>Der Kurs folgt genau diesem Prinzip: Jeder Drill liefert dir am Ende eine Zahl, und die Reflexion fragt nach Mustern. So bekommst du zusammenfassendes Feedback, ohne im Detail zu ertrinken.</p>` },
        { titel: 'Worauf du beim Werfen achtest', html: `<p>Wenn du eine Korrektur testest, stellt sich eine Frage: Woran denkst du beim Wurf? An den Ellenbogen oder an das Ziel?</p>
<p>Eine Darts-Studie fand, dass Werfer genauer waren, wenn sie auf die Flugbahn und das Ziel achteten statt auf ihren Arm. Sie brauchten sogar weniger Vorbereitungszeit und ihre Muskeln arbeiteten sparsamer. Spätere Übersichtsarbeiten zeigen aber: Nach Korrektur für Verzerrungen in veröffentlichten Studien bleibt vom allgemeinen Effekt wenig übrig. In einer Studie mit Darts-Anfängern brachte der Fokus auf das Ziel keinen Vorteil.</p>
<p><b>Die ehrliche Schlussfolgerung:</b> Es gibt keinen belegten Zauberfokus. Als Praxisregel hat sich aber bewährt:</p>
<ul>
<li>In kurzen Technikblöcken darfst du bewusst auf den Körper achten, etwa „Ellenbogen oben“.</li>
<li>Bei gezählten Würfen, in Challenges und im Spiel ist dein Kopf beim Ziel, etwa „Mitte T20“.</li>
</ul>
<p>Probier heute selbst aus, welcher Hinweis dir die engere Gruppe bringt. Ein Drill vergleicht genau das. Vielleicht entdeckst du, dass dir ein Ziel-Hinweis hilft, vielleicht ein Körper-Hinweis. Beides ist in Ordnung, solange du es ehrlich misst. Wichtig ist nur, dass du im Spiel nicht über drei Dinge gleichzeitig nachdenkst. Ein Hinweis, ein Ziel, ein Wurf.</p>` }
      ],
      fehler: [
        { bild: 'Du glaubst, immer links zu werfen, das Protokoll zeigt aber vor allem tiefe Darts', ursache: 'Das Gefühl erinnert sich an auffällige Fehlwürfe, nicht an Muster.', korrektur: 'Jede Diagnose mit Protokoll machen, nicht aus dem Gedächtnis.' },
        { bild: 'Nach einer Korrektur wird es zwei Aufnahmen schlechter und du wechselst zurück', ursache: 'Die normale Umbau-Delle wird als Misserfolg gedeutet.', korrektur: 'Jede Korrektur mindestens 50 Darts testen, bevor du urteilst.' },
        { bild: 'Du änderst gleichzeitig Stand und Griff', ursache: 'Ungeduld, möglichst schnell alles zu verbessern.', korrektur: 'Ein-Korrektur-Regel: nur die wahrscheinlichste Ursache des häufigsten Musters.' },
        { bild: 'Darts eiern im Flug oder drehen sich', ursache: 'Finger lösen nicht gleichzeitig, oder Flight und Schaft sind beschädigt.', korrektur: 'Zuerst Material prüfen, dann den Release aus kurzer Distanz üben.' },
        { bild: 'Pro Aufnahme ein einzelner, weit entfernter Ausreißer', ursache: 'Release-Fehler, absackender Ellenbogen oder ein beschädigter Dart.', korrektur: 'Prüfen, ob es immer derselbe Dart ist. Wenn ja: Material tauschen. Wenn nein: Video.' }
      ],
      merke: ['Das Trefferbild ist dein Trainer.', 'Erst Muster, dann Korrektur. Ein Ausreißer zählt nicht.', 'Immer nur eine Sache ändern und mindestens 50 Darts testen.', 'Verschoben heißt Ausrichtung, breit heißt Wiederholbarkeit.']
    },
    aufwaermen: { text: 'Schultern und Handgelenke lockern, Flights und Schäfte deiner Darts kurz auf Schäden prüfen, dann 5 lockere Aufnahmen auf die T20.', minuten: 6 },
    drills: [
      { id: 't35-d1', titel: '30-Dart-Protokoll', minuten: 12, prio: 1,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf die T20. Notiere nach jedem Dart seine Lage: T (Treffer Triple), O, U, L, R oder Kombinationen wie UL. Zähle am Ende die Darts im 20er-Segment und bestimme dein häufigstes Fehlerbild.</p>
<p>Schreib das Fehlerbild in einem Wort auf. Es ist die Grundlage für alle weiteren Drills heute.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment beim Protokoll (von 30)' },
        ziel: { leicht: 12, normal: 14, schwer: 17 },
        tipp: 'Verlierst du beim Notieren den Rhythmus, notiere erst nach der Aufnahme alle drei Darts auf einmal.',
        varianten: { leichter: 'Nur oben, unten oder Treffer notieren.', schwerer: '45 Darts und zusätzlich jeden Dart im Segment nach innerer oder äußerer Hälfte notieren.' } },
      { id: 't35-d2', titel: 'Eine Korrektur', minuten: 12, prio: 2,
        wie: `<p>Wähle eine Korrektur passend zu deinem häufigsten Fehlerbild und formuliere sie in einem Satz. Wirf damit <b>15 Aufnahmen (45 Darts)</b> auf die T20. Zähle die Darts im 20er-Segment und vergleiche das Trefferbild mit dem Protokoll.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Korrektur (von 45)' },
        ziel: { leicht: 17, normal: 21, schwer: 25 },
        tipp: 'Wird es in den ersten Aufnahmen schlechter, ist das die normale Umbau-Delle. Erst nach allen 45 Darts urteilen.',
        varianten: { leichter: '10 Aufnahmen.', schwerer: 'Gleich danach 15 Aufnahmen ohne bewusste Korrektur, um zu sehen, ob sie schon automatisch läuft.' } },
      { id: 't35-d3', titel: 'Bull-Diagnose', minuten: 10, prio: 2,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf das Bull. Notiere nach jedem Dart die Lage (O, U, L, R oder Treffer). Am Bull ist jeder Fehler in jede Richtung gleich gut zu sehen. Zähle die Darts im Single-Bull oder Bullseye.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im Bull, 25 oder 50 (von 30)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Zeigt die Bull-Diagnose ein anderes Muster als die T20, prüfe deinen Ansatzpunkt. Bei tieferen Zielen setzt du ihn vielleicht anders an.',
        varianten: { leichter: '45 Darts.', schwerer: 'Nur das Bullseye zählt.' } },
      { id: 't35-d4', titel: 'Release aus kurzer Distanz', minuten: 8, prio: 2,
        wie: `<p>Stell dich etwa <b>1,2 bis 1,5 Meter</b> vor das Board und wirf <b>30 Darts</b> auf die T20. Achte nur auf das Flugbild: Fliegt der Dart gerade, ohne zu drehen oder zu eiern? Steckt er gerade im Board?</p>
<p>Abhaken, wenn du das Flugbild geprüft und dir notiert hast, ob dein Release sauber ist.</p>`,
        eingabe: { typ: 'erledigt', label: '30 Darts aus kurzer Distanz, Flugbild geprüft' },
        tipp: 'Eiert der Dart auch aus kurzer Distanz, lösen deine Finger nicht gleichzeitig. Griff prüfen, Finger nicht zu weit vorn am Dart.',
        varianten: { leichter: '15 Darts, dann 15 aus der normalen Distanz zum Vergleich.', schwerer: 'Mit Handy-Zeitlupe von der Seite filmen und den Release-Punkt bei 10 Würfen vergleichen.' } },
      { id: 't35-d5', titel: 'Video von der Seite', minuten: 10, prio: 3,
        wie: `<p>Filme <b>5 Aufnahmen</b> auf die T20 von der Seite, ruhig in Zeitlupe. Schau dir an: Wo startet die Hand? Bleibt der Ellenbogen ruhig? Zeigt die Hand nach dem Wurf zum Ziel? Leite eine Erkenntnis ab.</p>
<p>Wirf danach <b>10 Aufnahmen</b> mit genau dieser Erkenntnis im Kopf und zähle die Darts im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Video (von 30)' },
        ziel: { leicht: 12, normal: 14, schwer: 17 },
        tipp: 'Siehst du im Video zu viel auf einmal, konzentriere dich nur auf den Ellenbogen. Er ist die häufigste Quelle für Fehler.',
        varianten: { leichter: 'Ohne Video, ein Partner beobachtet nur den Ellenbogen.', schwerer: 'Zusätzlich von vorne filmen, um Seitenbewegungen zu sehen.' } },
      { id: 't35-d6', titel: 'Doppel-Diagnose', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16. Notiere bei jedem Fehlwurf: innen, außen, links oder rechts. Zähle die Treffer.</p>
<p>Vergleiche das Muster mit deiner T20-Diagnose. Ist es dasselbe? Dann ist es ein Fehler in deiner Bewegung. Ist es anders? Dann liegt es eher an der Ausrichtung auf dieses Doppel.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Liegen die Fehlwürfe bei der D16 vor allem in der 7, ist deine Schulter nicht ausgerichtet. Oberkörper minimal mitdrehen.',
        varianten: { leichter: 'D20 statt D16.', schwerer: 'Dein Flop-Doppel aus dem Doppel-Rundgang.' } },
      { id: 't35-d7', titel: 'Hinweis-Vergleich', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20 in zwei Blöcken. Block A (10 Aufnahmen) mit einem Körper-Hinweis, etwa „lockerer Arm“. Block B (10 Aufnahmen) mit einem Ziel-Hinweis, etwa „Dart fliegt in die Mitte“. Zähle die Darts im 20er-Segment über beide Blöcke und notiere die Blockwerte getrennt.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment, beide Blöcke (von 60)' },
        ziel: { leicht: 23, normal: 27, schwer: 32 },
        tipp: 'Fühlt sich ein Hinweis verkrampft an, ist er zu lang. Höchstens zwei Wörter.',
        varianten: { leichter: 'Je 5 Aufnahmen pro Block.', schwerer: 'Drei Blöcke mit einem dritten Hinweis deiner Wahl.' } }
    ],
    challenge: { id: 't35-c', titel: 'Analyse-Bucket', minuten: 10,
      wie: `<p><b>12 Aufnahmen</b> auf die T20 mit deiner Korrektur des Tages und deiner Routine. Gesamtpunkte zählen. Vergleiche mit deinem Routine-Dutzend vom Anfang der Stufe.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 430, silber: 490, gold: 560 } },
    reflexion: 'Was ist dein häufigstes Fehlerbild, und welche Korrektur hast du getestet? Hat sie geholfen, oder brauchst du mehr Darts für ein Urteil?',
    hausaufgabe: 'Leg ein einfaches Trainingstagebuch an oder ergänze dein bisheriges, auf Papier oder im Handy. Spalten: Datum, ein Messwert, häufigstes Fehlerbild, getestete Korrektur. Trag die heutigen Werte als erste Zeile ein.'
  },
  {
    tag: 36, stufe: 2, titel: 'Zufalls-Checkouts bis 40', fokus: 'checkout', minuten: 45, test: false,
    lektion: {
      html: `<p>Gerade Reste kennst du seit der Doppel-Kette, ungerade Reste seit Tag 34. Bisher kamen sie aber meist in festen Listen, oft sogar sortiert. Im Spiel ist das anders: Nach einer Aufnahme steht irgendein Rest an der Tafel, und du musst sofort wissen, was zu tun ist. Heute übst du deshalb <b>Zufalls-Checkouts</b>: Reste von 2 bis 40 in bunter Reihenfolge.</p>
<p><b>Die Entscheidungskette für jeden Rest:</b></p>
<ol>
<li><b>Gerade oder ungerade?</b> Gerade heißt: direkt aufs Doppel. Ungerade heißt: erst eine Single.</li>
<li><b>Weg ansagen,</b> und zwar komplett, etwa „27: 11, dann D8“.</li>
<li><b>Routine,</b> dann werfen.</li>
<li><b>Nach jedem Dart neu rechnen,</b> nie mit dem alten Weg weiterwerfen.</li>
</ol>
<p><b>Warum gemischt üben jetzt dran ist:</b> Die Lernforschung beschreibt, dass wechselndes Üben sich zäher anfühlt als geordnetes Wiederholen, aber oft zu besserem Behalten und besserer Übertragung auf neue Situationen führt. Für Einsteiger ist zu viel Abwechslung schnell zu viel. Darum hat der Kurs dich bisher mit Listen und festen Reihenfolgen geführt. Jetzt, da du die Wege kennst, ist der Zeitpunkt für den nächsten Schritt.</p>
<p><b>Neu ist heute die Checkout Challenge,</b> eine Leiter, die mitwächst: Du beginnst bei 21. Checkst du, geht es 10 Punkte nach oben, verfehlst du, geht es einen Punkt nach unten. Wer gut wirft, landet schnell bei 31 und 41. Für Reste über 40 brauchst du eine einfache Regel, die morgen ausführlich drankommt: Rest minus 32 ergibt die Single, danach geht es auf die D16. Also 41 = 9 und D16, 51 = 19 und D16.</p>
<p><b>Außerdem misst du heute deine Doppelquote</b> über 60 Darts als Prozentwert. Diese Kennzahl kennst du seit der Doppel-Kette. Mit 60 Darts ist sie deutlich verlässlicher als mit einer Handvoll Versuchen.</p>
<p><b>Ehrliche Erwartung:</b> Zufällige Reste sind schwerer als sortierte. Rechne heute mit etwas weniger Checkouts als bei den Listen der letzten Tage. Das ist der Preis für ein Training, das näher am echten Spiel ist. Morgen setzt du alles in einem kompletten Leg 301 zusammen.</p>`,
      vertiefung: [
        { titel: 'Warum sich gemischtes Üben schlechter anfühlt und trotzdem wirkt', html: `<p>Wer eine Liste wie 40, 36, 32, 24 abarbeitet, kommt schnell in einen Fluss. Das Doppel bleibt ähnlich, der Kopf muss wenig tun, und die Treffer kommen etwas leichter. Wer dagegen bei jedem Durchgang einen neuen, zufälligen Rest bekommt, muss jedes Mal neu entscheiden und sich neu ausrichten. Das fühlt sich mühsamer an.</p>
<p>Die Lernforschung kennt diesen Unterschied unter dem Begriff <b>Kontextinterferenz</b>. Geblocktes Üben bringt schnelle Fortschritte im Training selbst. Gemischtes oder zufälliges Üben führt dagegen oft zu besserem Behalten und zu einer besseren Übertragung auf neue Situationen. Im Sport ist die Befundlage gemischt, und für Einsteiger wird ein schrittweiser Übergang empfohlen: erst geblockt, dann in fester Reihenfolge, dann zufällig.</p>
<p>Genau diesen Weg bist du in dieser Stufe gegangen: viele Darts auf ein Ziel zu Beginn, dann feste Listen und Runden, heute zum ersten Mal echter Zufall bei den Checkouts.</p>
<p><b>Was das für deine Bewertung heißt:</b> Ein etwas schwächeres Ergebnis heute ist kein Rückschritt. Du trainierst gerade eine schwierigere Fähigkeit, nämlich das Abrufen unter wechselnden Bedingungen. Genau die brauchst du im Spiel. Vergleiche deine Zufalls-Werte deshalb mit späteren Zufalls-Werten, nicht mit den Listen der letzten Tage.</p>` },
        { titel: 'Die Checkout Challenge: eine Leiter, die mitwächst', html: `<p>Die Checkout Challenge wird von der Trainingsplattform GoDartsPro beschrieben. Die Regeln sind einfach: Du startest bei 21 und hast 3 Darts zum Auschecken. Gelingt es, geht es um 10 nach oben, also auf 31. Misslingt es, geht es um 1 nach unten, aber nie unter den Startwert. Dein Ergebnis ist die zuletzt erreichte Zahl. GoDartsPro nennt als Standard 20 Minuten. Die Kurs-Fassung für Stufe 2 ist kürzer: 20 Durchgänge.</p>
<p><b>Warum das Spiel so gut passt:</b> Die Leiter passt sich deinem Niveau automatisch an. Läuft es, wird die Aufgabe schwerer. Läuft es nicht, wird sie leichter. Und jeder Misserfolg kostet nur einen Punkt, ein Erfolg bringt zehn. Das motiviert, dranzubleiben.</p>
<p><b>Die Reste über 40</b> sind für dich ein kleiner Vorgriff. Morgen lernst du die Wege von 41 bis 60 ausführlich. Für heute reicht eine Regel: Rest minus 32 ergibt die Single, danach kommt die D16. Beispiele:</p>
<ul>
<li>41 = 9, dann D16</li>
<li>45 = 13, dann D16</li>
<li>51 = 19, dann D16</li>
</ul>
<p>Sehr selten erreichst du sogar die 61. Dort ist die T20 gefährlich, weil sie nur 1 übrig lässt. Wirf stattdessen auf die große 19. Dann bleiben 42, also 10 und D16.</p>
<p>Notiere am Ende nicht nur die erreichte Zahl, sondern auch, an welchem Rest du am häufigsten gescheitert bist. Dieser Rest ist ein guter Kandidat für Extra-Darts.</p>` },
        { titel: 'Kleine Reste, große Fallen: die Entscheidung im Detail', html: `<p>Bei Zufallsresten stolpern viele Spieler nicht über den Wurf, sondern über die Entscheidung. Drei Fallen sind besonders häufig.</p>
<p><b>Falle 1: Ungerade übersehen.</b> Nach einer schnellen Folge gerader Reste wirfst du bei 27 direkt aufs Doppel. Das geht nie auf, denn jedes Doppel ist eine gerade Zahl. Gegenmittel: Vor jedem Durchgang laut „gerade“ oder „ungerade“ sagen.</p>
<p><b>Falle 2: Bust bei sehr kleinen Resten.</b> Bei 3 Rest ist die Single 1 richtig, aber eine D1 lässt genau 1 übrig und eine T1 bringt dich ohne Doppel auf null. Beides ist ein Bust. Ähnlich bei 7 Rest: Die T3 wäre mit 9 Punkten zu viel. Bei kleinen Resten zielst du deshalb bewusst auf die Mitte des großen Single-Feldes.</p>
<p><b>Falle 3: Mit dem alten Weg weiterwerfen.</b> Du stehst auf 32, die Single 16 fällt, und der nächste Dart geht aus Gewohnheit noch einmal auf die D16. Das sind 32 Punkte auf 16 Rest, also ein Bust. Nach jedem Dart wird neu gerechnet.</p>
<p><b>Eine kleine Hilfe für den Kopf</b> sind die vier Bereiche der 16er-Schule, die du an Tag 34 gelernt hast: 33 bis 39 auf die D16, 17 bis 31 auf die D8, 9 bis 15 auf die D4, 5 und 7 auf die D2. Wer diese Bereiche kennt, muss bei einem ungeraden Rest nur noch eine Subtraktion rechnen.</p>
<p>Lass dir beim Rechnen Zeit. Zwei Sekunden mehr Überlegung sind billiger als ein verschenkter Durchgang.</p>` },
        { titel: 'Die Doppelquote über 60 Darts', html: `<p>Die Doppelquote ist im Kurs eindeutig definiert: Treffer geteilt durch die Darts, die du auf ein Doppel geworfen hast. Heute rechnest du sie zum ersten Mal als Prozentwert aus einem eigenen Messdrill.</p>
<p><b>So rechnest du:</b> Treffer geteilt durch 60, mal 100. Bei 4 Treffern sind das knapp 7 Prozent, bei 6 Treffern 10 Prozent. Runde auf ganze Zahlen.</p>
<p><b>Wie du den Wert einordnest:</b> Auf deinem Niveau sind etwa 5 bis 10 Prozent normal. Selbst die besten Profis der Welt liegen laut einer wissenschaftlichen Auswertung von PDC-Daten nur bei rund 40 Prozent. Jeder Prozentpunkt mehr spart dir im Spiel spürbar Darts.</p>
<p><b>Warum 60 Darts?</b> Je mehr Darts, desto weniger Zufall. Bei 10 Darts kann ein einziger Glückstreffer die Quote von 0 auf 10 Prozent springen lassen. Bei 60 Darts sind die Schwankungen deutlich kleiner, aber auch hier kann sich der Wert von Einheit zu Einheit um ein paar Prozentpunkte bewegen. Schau deshalb langfristig auf die Entwicklung.</p>
<p>Wichtig: Die Quote von heute bezieht sich auf drei feste Doppel im Wechsel. Wenn du sie in ein paar Wochen wiederholst, nimm dieselben Doppel in derselben Reihenfolge. Sonst vergleichst du Äpfel mit Birnen.</p>` },
        { titel: 'Setup-Darts auf Ansage', html: `<p>Der Setup-Dart ist der unterschätzte Teil jedes ungeraden Checkouts. Heute trainierst du ihn isoliert: ein Zufallsrest, ein einziger Dart, und die Frage, ob danach ein gerader Rest übrig ist.</p>
<p><b>Als Erfolg zählt</b> jeder Dart, nach dem ein gerader Rest von mindestens 2 übrig bleibt, ohne Bust. Das ist großzügiger, als es klingt: Auch ein Fehlwurf ins Nachbarsegment kann einen geraden Rest lassen.</p>
<p><b>Ein Beispiel mit 39 Rest, Ziel Single 7:</b></p>
<ul>
<li>Single 7: 32 Rest. Erfolg, sogar dein Wunschrest.</li>
<li>Single 19 (Nachbar): 20 Rest. Ebenfalls ein Erfolg, D10.</li>
<li>Single 16 (Nachbar): 23 Rest. Ungerade, also kein Erfolg.</li>
<li>Triple 7: 18 Rest. Gerade, also ein Erfolg.</li>
</ul>
<p><b>Ein Beispiel mit 5 Rest, Ziel Single 1:</b> Die Single 1 lässt 4, also D2. Die D1 bringt dich genau auf 3, das ist ungerade und kein Erfolg. Die T1 lässt 2 übrig, also D1. Die Nachbarn 20 und 18 sind ein Bust.</p>
<p>Diese Rechnungen zeigen: Der Setup-Dart verdient dieselbe Routine wie jeder andere Dart. Sein Ziel ist die Mitte des großen Single-Feldes, nicht die Triple.</p>` }
      ],
      fehler: [
        { bild: 'Bei einem ungeraden Zufallsrest wirfst du direkt aufs Doppel', ursache: 'Nach mehreren geraden Resten läuft die Gewohnheit weiter.', korrektur: 'Vor jedem Durchgang laut „gerade“ oder „ungerade“ sagen, dann den ganzen Weg ansagen.' },
        { bild: 'Bei kleinen Resten wie 3 oder 7 überwirfst du dich mit dem Setup-Dart', ursache: 'Der Dart geht in Triple oder Doppel der Zahl.', korrektur: 'Bei kleinen Resten bewusst die Mitte des großen Single-Feldes anvisieren.' },
        { bild: 'Nach einer Single wirfst du mit dem alten Doppel weiter', ursache: 'Nach dem Dart nicht neu gerechnet.', korrektur: 'Nach jedem Dart den neuen Rest laut sagen, dann das neue Ziel.' },
        { bild: 'In der Checkout Challenge wirst du über 40 unsicher und überlegst lange', ursache: 'Die Wege über 40 sind noch nicht vertraut.', korrektur: 'Für heute nur eine Regel: Rest minus 32 ist die Single, danach D16. Morgen kommen die Wege ausführlich.' },
        { bild: 'Die Zufalls-Werte sind schwächer als bei den Listen, und du bist frustriert', ursache: 'Gemischtes Üben fühlt sich schwerer an.', korrektur: 'Zufalls-Werte nur mit späteren Zufalls-Werten vergleichen. Du trainierst gerade die schwierigere Fähigkeit.' }
      ],
      merke: ['Gerade oder ungerade? Dann den ganzen Weg ansagen.', 'Nach jedem Dart neu rechnen.', 'Kleine Reste: Mitte des großen Single-Feldes, nie Triple oder Doppel.', 'Über 40 für heute: Rest minus 32, dann D16.']
    },
    aufwaermen: { text: 'Arm lockern, dann je 3 Darts auf D16, D8, D4 und D20. Danach je 3 Darts auf die große 7, 11 und 15 als typische Setup-Zahlen.', minuten: 6 },
    drills: [
      { id: 't36-d1', titel: 'Zufallsrest bis 40', minuten: 12, prio: 1,
        wie: `<p>Schreib die Zahlen von <b>2 bis 40</b> auf Zettel (oder nutze eine Zufalls-App). Zieh vor jedem Durchgang einen Zettel und leg ihn danach zurück. <b>20 Durchgänge</b> à 3 Darts, echte Regeln: Double Out, bei einer Single geht es mit dem neuen Rest weiter, ein Bust beendet den Durchgang.</p>
<p>Vor jedem Durchgang sagst du den ganzen Weg laut an. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Zufallsreste (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du viele Durchgänge schon beim Setup, ist die Entscheidung zu hastig. Erst „gerade oder ungerade“ sagen, dann den Weg, dann die Routine.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Ein Checkout zählt nur, wenn du den Weg innerhalb von drei Sekunden angesagt hast.' } },
      { id: 't36-d2', titel: 'Checkout Challenge (21er-Leiter)', minuten: 12, prio: 2,
        wie: `<p>Start bei <b>21 Rest</b>, du hast 3 Darts zum Auschecken. Gelingt es, geht es um <b>10 nach oben</b> (31, 41, 51 …). Gelingt es nicht, geht es um <b>1 nach unten</b>, aber nie unter 21. Spiele <b>20 Durchgänge</b>.</p>
<p>Über 40 gilt für heute: Rest minus 32 ist die Single, danach die D16. Eingetragen wird die zuletzt erreichte Zahl.</p>`,
        eingabe: { typ: 'punkte', label: 'Zuletzt erreichte Zahl nach 20 Durchgängen', max: 221 },
        ziel: { leicht: 22, normal: 26, schwer: 32 },
        tipp: 'Rutschst du nach einem Erfolg sofort wieder ab, wirfst du den neuen Rest mit zu viel Euphorie. Nach jedem Checkout kurz durchatmen und den neuen Weg ruhig ansagen.',
        varianten: { leichter: 'Misserfolg kostet nur jeden zweiten Fehlversuch einen Punkt.', schwerer: '6 Durchgänge mehr, also 26, und ein Misserfolg kostet 2 Punkte.' } },
      { id: 't36-d3', titel: 'Paare: gerade und ungerade', minuten: 10, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste, immer ein gerader und sein ungerader Nachbar: <b>40, 39, 32, 31, 24, 23, 16, 15, 8, 7</b>. Die Liste zweimal, also 20 Durchgänge. Echte Regeln.</p>
<p>Zähle die Checkouts. Der Wechsel trainiert genau die Entscheidung zwischen direktem Doppel und Setup.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Klappt der gerade Rest, aber der ungerade danach selten, wirfst du den Setup-Dart nebenbei. Volle Routine auch für die Single.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Die Liste zufällig durchmischen, ohne dass die Paare zusammenbleiben.' } },
      { id: 't36-d4', titel: 'Zufallsrest mit sechs Darts', minuten: 10, prio: 2,
        wie: `<p><b>10 Zufallsreste</b> von 2 bis 40 (Zettel), für jeden Rest bis zu <b>6 Darts</b>, also zwei Aufnahmen. Echte Regeln: Ein Bust beendet die erste Aufnahme, danach geht es vom alten Rest mit der zweiten weiter.</p>
<p>Zähle die gecheckten Reste. So übst du, nach einer missglückten Aufnahme ruhig neu anzusetzen.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste mit je 6 Darts (von 10)', max: 10 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Klappt die zweite Aufnahme schlechter als die erste, nimmst du den Ärger mit. Zwischen den Aufnahmen bewusst abschalten und mit der Routine neu einschalten.',
        varianten: { leichter: '9 Darts pro Rest.', schwerer: 'Nur 3 Darts, aber dafür 15 Reste.' } },
      { id: 't36-d5', titel: 'Setup auf Ansage', minuten: 10, prio: 3,
        wie: `<p>Schreib die ungeraden Zahlen von 3 bis 39 auf Zettel. Zieh für jeden Dart einen Zettel, sag den Weg an und wirf <b>nur den Setup-Dart</b>. Insgesamt <b>30 Darts</b>.</p>
<p>Als Erfolg zählt jeder Dart, nach dem ein gerader Rest von mindestens 2 übrig bleibt, ohne Bust.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Erfolgreiche Setup-Darts (von 30)' },
        ziel: { leicht: 11, normal: 13, schwer: 16 },
        tipp: 'Scheitern viele Setups bei kleinen Resten, zielst du zu nah an Triple oder Doppel. Mitte des großen Single-Feldes anvisieren.',
        varianten: { leichter: 'Nur die Reste 21 bis 39.', schwerer: 'Als Erfolg zählt nur der genau angesagte Wunschrest.' } },
      { id: 't36-d6', titel: 'Würfel-Doppel D1 bis D20', minuten: 12, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b>. Vor jeder Aufnahme bestimmt eine Zufalls-App (oder ein Zettel aus einer Schüssel mit den Zahlen 1 bis 20) dein Doppel. Die ganze Aufnahme geht auf dieses Doppel.</p>
<p>Zähle alle Treffer. Zufallsreste führen im Spiel auf jedes Doppel, auch auf die ungeliebten.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf den Zufallsdoppeln (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 4 },
        tipp: 'Leiden vor allem die Doppel unten (D3, D17, D19), bremst du bei tiefen Zielen ab. Voll ausstrecken, die Hand zeigt nach dem Wurf auf das Doppel.',
        varianten: { leichter: 'Nur die geraden Doppel D2 bis D20.', schwerer: 'Vor jedem einzelnen Dart ein neues Zufallsdoppel.' } },
      { id: 't36-d7', titel: 'Doppelquote messen', minuten: 10, prio: 3,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b>, immer im Wechsel eine Aufnahme auf die D16, eine auf die D20 und eine auf die D8. Zähle alle Treffer und rechne deine Doppelquote aus: Treffer geteilt durch 60, mal 100.</p>
<p>Eingetragen wird die Quote in Prozent, gerundet auf ganze Zahlen.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote in Prozent (60 Darts)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Ist die Quote auf einem der drei Doppel deutlich schlechter, notiere es. Dieses Doppel bekommt in den nächsten Tagen ein paar Extra-Darts.',
        varianten: { leichter: '30 Darts nur auf dein Lieblingsdoppel, Quote mit 30 statt 60 rechnen.', schwerer: '90 Darts, zusätzlich die D10 in den Wechsel aufnehmen.' } }
    ],
    challenge: { id: 't36-c', titel: 'Zufalls-Zehner', minuten: 10,
      wie: `<p><b>10 Zufallsreste</b> von 2 bis 40 (Zettel), je ein Durchgang mit 3 Darts. Echte Regeln: Double Out, Bust beendet den Durchgang. Den Weg sagst du vorher an. Zähle die Checkouts.</p>`,
      eingabe: { typ: 'punkte', label: 'Checkouts aus 10 Zufallsresten', max: 10 },
      medaillen: { bronze: 1, silber: 2, gold: 3 } },
    reflexion: 'Bei welchen Zufallsresten hast du am längsten überlegt? Hast du dich bei kleinen Resten überworfen, und wenn ja, mit welchem Dart?',
    hausaufgabe: 'Lass dir zehn Zufallszahlen zwischen 2 und 40 nennen und sag zu jeder sofort den ganzen Weg an. Danach fünf Zahlen zwischen 41 und 52 mit der Regel „minus 32, dann D16“ als Vorbereitung auf morgen.'
  },
  {
    tag: 37, stufe: 2, titel: 'Matchsimulation: 301 Double Out', fokus: 'match', minuten: 45, test: false,
    lektion: {
      html: `<p>Heute bringst du alles zusammen: Scoring, Umschalten, Stellungswürfe und die Doppel-Kette. Du spielst <b>301 Double Out</b> gegen dich selbst. Das ist das perfekte Format, um Spielsituationen zu üben, ohne gleich ein ganzes 501-Leg zu spielen.</p>
<p><b>Die Regeln:</b> Du startest bei 301 und ziehst die Punkte jeder Aufnahme ab. Beenden musst du exakt auf null, und zwar mit einem Doppel oder dem Bullseye, das als Doppel 25 zählt. Kommst du unter null, bleibt genau 1 übrig oder erreichst du die Null ohne Doppel, ist es ein <b>Bust</b>: Die ganze Aufnahme zählt nicht, du stehst wieder auf dem Rest davor. Die geworfenen Darts zählen trotzdem mit.</p>
<p><b>Die zwei Phasen eines Legs:</b></p>
<ul>
<li><b>Scoring-Phase:</b> Von 301 herunter, so schnell wie möglich. T20 als Hauptziel, T19 bei Blockade.</li>
<li><b>Finish-Phase:</b> Ab etwa 60 Rest wird gerechnet. Jetzt geht es darum, sauber auf ein gutes Doppel zu kommen.</li>
</ul>
<p><b>Der Übergang ist der kritischste Moment.</b> Viele Spieler werfen bei 70 Rest stur weiter auf die T20 und landen bei 10 oder überwerfen sich. Ein paar einfache Wege für Stufe 2:</p>
<ul>
<li><b>Bis 40 Rest:</b> wie trainiert. Gerade Reste direkt aufs Doppel, ungerade erst stellen.</li>
<li><b>41 bis 60:</b> Eine Single stellt dir 40 oder 32. Beispiele: 60 = 20 und D20, 56 = 16 und D20, 52 = 20 und D16, 48 = 16 und D16, 50 = 18 und D16, 45 = 13 und D16.</li>
<li><b>Über 60:</b> Scoren, aber mitdenken. Bei 72 Rest lässt eine Single 20 dir 52, eine T20 lässt 12. Beides ist spielbar.</li>
</ul>
<p><b>Die 60-Falle:</b> Bei 60 Rest zielst du auf die große Single 20, nicht auf die Triple. Eine T20 würde dich auf null bringen, aber nicht mit einem Doppel. Das ist ein Bust.</p>
<p><b>Warum 301 so gut trainiert:</b> Du lernst, mitten in der Aufnahme vom Scoring ins Rechnen umzuschalten. Und du merkst, wie sich ein Leg anfühlt, das läuft, und eines, das am Doppel hängen bleibt. Beides erlebst du in echten Spielen. Heute misst du zum ersten Mal, wie viele Darts du für ein komplettes Leg brauchst.</p>`,
      vertiefung: [
        { titel: 'Die Tabelle für 41 bis 60', html: `<p>Für jeden Rest zwischen 41 und 60 gibt es einen Standardweg aus einer Single und einem Doppel. Alle Wege hier sind nachgerechnet. In Klammern steht jeweils eine verbreitete Alternative.</p>
<ul>
<li><b>60 bis 53:</b> Single 20 bis 13, dann D20. Also 60 = 20, D20 · 57 = 17, D20 · 53 = 13, D20.</li>
<li><b>52</b> = 20, D16 (12, D20) · <b>51</b> = 19, D16 (11, D20) · <b>50</b> = 18, D16 (10, D20 oder Bullseye)</li>
<li><b>49</b> = 17, D16 (9, D20) · <b>48</b> = 16, D16 (8, D20) · <b>47</b> = 15, D16 (7, D20)</li>
<li><b>46</b> = 14, D16 (6, D20) · <b>45</b> = 13, D16 (5, D20) · <b>44</b> = 12, D16 (4, D20)</li>
<li><b>43</b> = 11, D16 (3, D20) · <b>42</b> = 10, D16 (2, D20) · <b>41</b> = 9, D16 (1, D20)</li>
</ul>
<p><b>Das Muster:</b> Von 53 bis 60 stellst du mit der Single direkt auf 40. Darunter stellst du meist auf 32. Wer die 40er-Schule bevorzugt, nimmt die Wege in Klammern und landet fast immer auf der D20.</p>
<p><b>Merkhilfe:</b> Bei 41 bis 52 rechnest du „Rest minus 32“ und wirfst diese Single. Bei 53 bis 60 rechnest du „Rest minus 40“. Mehr Kopfrechnen ist in diesem Bereich nicht nötig.</p>
<p>Die 50 ist ein Sonderfall: Sie lässt sich auch direkt mit dem Bullseye checken. Mit drei Darts in der Hand nimmt man aber meist den Weg über eine Single, weil das große Single-Feld leichter zu treffen ist als das Bullseye.</p>` },
        { titel: 'Wohin bei Fehlwürfen im Stellungswurf?', html: `<p>Auch Stellungswürfe gehen daneben. Es hilft, die typischen Folgen einmal durchgespielt zu haben, damit dich am Board nichts überrascht.</p>
<p><b>Beispiel 56, Ziel Single 16:</b></p>
<ul>
<li>Single 16: 40 Rest, D20. Plan erfüllt.</li>
<li>Triple 16 (48 Punkte): 8 Rest, D4. Auch gut.</li>
<li>Single 8 (Nachbar): 48 Rest, also 16 und D16.</li>
<li>Single 7 (Nachbar): 49 Rest, also 17 und D16.</li>
</ul>
<p><b>Beispiel 60, Ziel Single 20:</b></p>
<ul>
<li>Single 20: 40 Rest, D20.</li>
<li>Triple 20: null ohne Doppel, also Bust.</li>
<li>Single 1: 59 Rest, also 19 und D20.</li>
<li>Single 5: 55 Rest, also 15 und D20.</li>
</ul>
<p>Siehst du den Unterschied? Bei 56 ist selbst ein Treffer in die Triple harmlos. Bei 60 ist er die teuerste Möglichkeit. Deshalb zielst du bei Stellungswürfen auf das große Single-Feld, und bei 60 ganz besonders.</p>
<p>Eine allgemeine Regel aus der Checkout-Lehre: Lieber ein sicheres großes Single-Feld, das einen Standardrest hinterlässt, als ein riskanter Wurf mit großem Gewinn und großem Risiko. Je öfter du diese Folgen im Kopf durchspielst, desto ruhiger wirfst du, wenn sie wirklich eintreten.</p>` },
        { titel: 'Kennzahlen für das ganze Leg', html: `<p>Ab heute kannst du ein Leg mit Zahlen beschreiben. Die anschaulichste Kennzahl ist die <b>Anzahl der Darts pro Leg</b>. Sie verbindet Scoring und Finish in einer einzigen Zahl, und weniger ist besser.</p>
<p>Für 501 gibt es eine einfache Faustformel: Darts pro Leg gleich 1.503 geteilt durch den Average. Wer 501 in 30 Darts checkt, spielt also einen Average von gut 50. Für 301 lautet die Rechnung entsprechend 903 geteilt durch die Darts. 301 in 36 Darts entspricht also einem Average von gut 25 über dieses Leg. Das wirkt niedrig, weil ein kurzes Leg einen großen Anteil an Darts auf das Doppel enthält.</p>
<p><b>Noch aufschlussreicher sind zwei getrennte Zahlen:</b></p>
<ul>
<li><b>Darts bis zum Finishbereich:</b> Wie viele Darts brauchst du von 301 bis 60 oder weniger? Das misst dein Scoring.</li>
<li><b>Darts ab dem Finishbereich:</b> Wie viele Darts brauchst du von dort bis zum Checkout? Das misst dein Finish.</li>
</ul>
<p>Der frühere Profi Paul Nicholson schlägt vor, genau so zu trennen, weil der normale Average Spieler mit vielen Darts aufs Doppel doppelt bestraft. Für dich hat die Trennung einen praktischen Nutzen: Du siehst sofort, ob du deine Legs beim Scoring oder am Doppel verlierst. Bei Spielern auf deinem Niveau ist es laut Modellrechnungen meist das Doppel.</p>` },
        { titel: 'Über 60: mitdenken statt nur scoren', html: `<p>Zwischen 61 und etwa 100 Rest beginnt eine Zone, in der man nicht mehr nur blind auf die T20 wirft. Profis checken hier mit Triples und Bull. Für dich in Stufe 2 geht es um etwas Einfacheres: <b>einen guten Rest für die nächste Aufnahme stellen.</b></p>
<p><b>Drei Beispiele:</b></p>
<ul>
<li><b>72 Rest:</b> Eine Single 20 lässt 52 (20 und D16), eine T20 lässt 12 (D6). Die T20 ist also ein gutes Ziel.</li>
<li><b>80 Rest, ein Dart übrig:</b> Eine Single 20 lässt 60, eine T20 lässt 20 (D10). Beides ist spielbar.</li>
<li><b>61 Rest:</b> Eine Single 20 lässt 41 (9 und D16), eine T20 lässt 1. Das wäre ein Bust! Bei 61 wirfst du deshalb besser auf eine Single, die direkt einen Wunschrest lässt, zum Beispiel die 19 (42 Rest) oder die 13 (48 Rest).</li>
</ul>
<p>Die Lehre aus dem letzten Beispiel: Bei kleinen Resten über 60 lohnt ein kurzer Blick, ob eine T20 dich zu weit bringt. Unter 62 ist die T20 gefährlich, weil sie 1 oder weniger übrig lassen kann.</p>
<p>Das systematische Checken von 61 bis 100 mit Triples lernst du in Stufe 3. Heute reicht der Grundsatz: Bevor du über 60 wirfst, prüfst du kurz, was nach einer T20 und nach einer Single 20 übrig bleibt.</p>` },
        { titel: 'Spieltag-Routine: Einwerfen und Nachbereiten', html: `<p>Ein Match beginnt nicht mit dem ersten Dart, sondern mit dem Einwerfen. Trainer empfehlen eine <b>feste Einwurf-Sequenz</b>, die vor jedem Liga- oder Turnierspiel gleich abläuft. Sie gibt dir Sicherheit, weil du in vertrauter Umgebung startest, auch wenn das Board und die Halle fremd sind.</p>
<p><b>Ein Beispiel für so eine Sequenz:</b> 3 Darts aufs Bull, 6 Aufnahmen auf die T20, dann ein Doppel-Rundgang über D20, D16, D10 und D8. Das dauert wenige Minuten und deckt Scoring, Doppel und Zentrum ab.</p>
<p><b>Matchsimulation im Training:</b> Neben dem Spiel gegen dich selbst kannst du gegen einen „Schatten“ spielen. Du legst vorher fest, nach wie vielen Darts dein virtueller Gegner checkt. Schaffst du dein Leg schneller, hast du gewonnen. So entsteht Druck, ohne dass ein Partner da sein muss.</p>
<p><b>Nach dem Match:</b> Drei Zeilen ins Tagebuch. Was lief gut? Was war das Hauptmuster bei den Fehlwürfen? Was übe ich morgen?</p>
<p>Und ganz allgemein: Spiel ausgeruht, nüchtern und mit deiner gewohnten Menge Kaffee. Das ist keine medizinische Empfehlung, sondern gesunder Menschenverstand. Ein Körper, der sich anders anfühlt als im Training, wirft auch anders.</p>` }
      ],
      fehler: [
        { bild: 'Bei 60 Rest triffst du die T20 und überwirfst dich', ursache: 'Gewohnheit: Ziel T20 statt großes Single-Feld.', korrektur: 'Ziel laut ansagen: „Single 20“. Blick auf die Mitte des großen Single-Feldes.' },
        { bild: 'Bei 70 oder 80 Rest wirfst du blind auf die T20', ursache: 'Kein Umschalten von Scoring auf Rechnen.', korrektur: 'Ab 100 Rest vor jeder Aufnahme kurz prüfen, was Single 20 und T20 übrig lassen.' },
        { bild: 'Nach einem Bust wirfst du die nächste Aufnahme hastig', ursache: 'Ärger über die verlorene Aufnahme.', korrektur: '3-R-Reset und den Weg neu ansagen, bevor du die Darts in die Hand nimmst.' },
        { bild: 'Das Scoring läuft, aber du brauchst ewig am Doppel', ursache: 'Typisches Bild auf diesem Niveau: Das Doppel kostet die meisten Darts.', korrektur: 'Darts ab Finishbereich getrennt zählen und Doppeltraining in jeder Einheit beibehalten.' },
        { bild: 'Bei 61 bleibt nach einer T20 genau 1 übrig', ursache: 'Unter 62 kann die T20 zu viel sein.', korrektur: 'Bei 61 auf eine Single werfen, die einen Wunschrest lässt, etwa 19 (42) oder 13 (48).' }
      ],
      merke: ['Bust: Aufnahme zählt nicht, die Darts schon.', 'Ab 60 Rest wird gerechnet, nicht mehr nur gescort.', '41 bis 52: minus 32. 53 bis 60: minus 40.', 'Bei 60 die große Single 20, nie die Triple.']
    },
    aufwaermen: { text: 'Die Einwurf-Sequenz aus der Lektion: 3 Darts aufs Bull, 6 Aufnahmen auf die T20, dann je 3 Darts auf D20, D16, D10 und D8.', minuten: 6 },
    drills: [
      { id: 't37-d1', titel: 'Scoring-Phase', minuten: 10, prio: 1,
        wie: `<p>Starte bei 301 und wirf auf die T20 (T19 bei Blockade), bis du <b>60 oder weniger</b> Rest hast. Zähle die Darts. Mach das <b>zweimal</b> und addiere beide Werte.</p>
<p>Bleib beim Übergang streng: Sobald 60 oder weniger übrig sind, ist der Durchgang beendet, auch mitten in der Aufnahme.</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 301 bis Rest 60 oder weniger, zwei Durchgänge zusammen' },
        ziel: { leicht: 40, normal: 35, schwer: 30 },
        tipp: 'Brauchst du im zweiten Durchgang deutlich mehr, lässt deine Konzentration nach. Zwischen den Durchgängen kurz absetzen und die Routine neu starten.',
        varianten: { leichter: 'Ein Durchgang, Ziele halbieren.', schwerer: 'Drei Durchgänge, Ziele um die Hälfte erhöhen.' } },
      { id: 't37-d2', titel: 'Finish 41 bis 60', minuten: 14, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf jeden Rest von <b>41 bis 60</b>, also 20 Durchgänge. Sag vorher den Weg an (Single und Doppel). Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste von 41 bis 60 (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du viele Durchgänge beim ersten Dart, wirfst du den Stellungswurf zu nah an die Triple. Großes Single-Feld anvisieren.',
        varianten: { leichter: 'Nur die geraden Reste 42 bis 60, mit 6 Darts pro Durchgang.', schwerer: 'In zufälliger Reihenfolge mit Zetteln aus einer Schüssel.' } },
      { id: 't37-d3', titel: 'Stellungswurf aufs Single-Feld', minuten: 8, prio: 2,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> als reine Stellungswürfe für die Reste 60, 56, 52 und 48: Dart für Dart wechselnd auf das große Single-Feld der 20, 16, 20 und 16. Gezählt wird jeder Dart, der als <b>Single</b> in der richtigen Zahl steckt. Triple und Double zählen nicht, denn bei 60 wäre die Triple ein Bust.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Singles in der richtigen Zahl (von 30)' },
        ziel: { leicht: 11, normal: 14, schwer: 17 },
        tipp: 'Rutschen viele Darts in die Triple 20, zielst du aus Gewohnheit zu tief. Den Blickpunkt bewusst auf die Mitte zwischen Triple- und Doppelring setzen.',
        varianten: { leichter: 'Nur auf die 20.', schwerer: 'Nur Darts im großen äußeren Single-Feld zählen, nicht im inneren.' } },
      { id: 't37-d4', titel: 'Halve-It Sprint', minuten: 8, prio: 2,
        wie: `<p>Kurs-Fassung des bekannten Halve-It: Du startest mit <b>40 Punkten</b>. Pro Ziel wirfst du eine Aufnahme. Die Ziele in dieser Reihenfolge: 20, 19, 18, 17, beliebiges Doppel, beliebiges Triple, Bull. Treffer im Ziel zählen ihren Wert (Single, Double und Triple der Zahl; beim Bull 25 oder 50). Triffst du ein Ziel mit keinem Dart, wird dein Gesamtstand <b>halbiert</b> (aufrunden).</p>`,
        eingabe: { typ: 'punkte', label: 'Endstand nach 7 Zielen' },
        ziel: { leicht: 40, normal: 60, schwer: 90 },
        tipp: 'Halbierst du meist beim Doppel oder Bull, gehst du dort zu vorsichtig ran. Gleiche Routine, gleiches Tempo wie bei der 20.',
        varianten: { leichter: 'Doppel und Triple dürfen auch als „beliebiges Feld der Zahl 20“ gewertet werden.', schwerer: 'Zweite Runde direkt hinterher, beide Endstände addieren.' } },
      { id: 't37-d5', titel: '301 gegen den Schatten', minuten: 12, prio: 3,
        wie: `<p>Ein Leg 301 Double Out gegen einen virtuellen Gegner, der nach <b>36 Darts</b> (12 Aufnahmen) checkt. Zähle deine Darts bis zum Checkout, Bust-Darts eingeschlossen. Schaffst du es in 36 oder weniger, hast du gewonnen.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
        ziel: { leicht: 45, normal: 38, schwer: 32 },
        tipp: 'Wirst du hektisch, wenn der Schatten näher rückt, ist die Routine zu kurz geworden. Gerade am Doppel die volle Routine.',
        varianten: { leichter: 'Der Schatten checkt nach 45 Darts.', schwerer: 'Der Schatten checkt nach 30 Darts.' } },
      { id: 't37-d6', titel: '501 Double Out', minuten: 14, prio: 3,
        wie: `<p>Ein komplettes Leg <b>501 Double Out</b>. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen. Notiere zusätzlich, wie viele Darts du ab 60 Rest gebraucht hast.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 501 Double Out' },
        ziel: { leicht: 54, normal: 45, schwer: 39 },
        tipp: 'Brauchst du ab 60 Rest mehr als die Hälfte der Darts des ganzen Legs, liegt deine größte Reserve am Doppel, nicht beim Scoring.',
        varianten: { leichter: 'Leg 401 statt 501.', schwerer: 'Zwei Legs, Summe der Darts eintragen und Ziele verdoppeln.' } },
      { id: 't37-d7', titel: 'Einwurf-Sequenz festlegen', minuten: 8, prio: 3,
        wie: `<p>Stell deine eigene Einwurf-Sequenz für Spieltage zusammen, höchstens fünf Minuten lang, mit Bull, T20 und zwei bis vier Doppeln. Schreib sie auf und wirf sie <b>zweimal</b> komplett durch.</p>
<p>Abhaken, wenn die Sequenz notiert ist und du sie zweimal geworfen hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Einwurf-Sequenz notiert und zweimal geworfen' },
        tipp: 'Ist die Sequenz länger als fünf Minuten, kürze sie. Vor einem Match fehlt oft die Zeit, und eine halbe Sequenz verunsichert mehr als keine.',
        varianten: { leichter: 'Die Beispiel-Sequenz aus der Lektion übernehmen.', schwerer: 'Nach jedem Durchgang die Treffer notieren, damit du an Spieltagen vergleichen kannst.' } }
    ],
    challenge: { id: 't37-c', titel: '301 Double Out', minuten: 12,
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b> mit allen Regeln aus der Lektion. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 42, silber: 36, gold: 30 } },
    reflexion: 'Wo hast du heute mehr Darts verloren: beim Scoring bis 60 oder ab 60 Rest? Hast du am Übergang bewusst umgeschaltet?',
    hausaufgabe: 'Lerne die Merkhilfe für 41 bis 60: „41 bis 52 minus 32, 53 bis 60 minus 40“. Lass dir zehn Zahlen aus diesem Bereich nennen und sag sofort Single und Doppel an.'
  },
  {
    tag: 38, stufe: 2, titel: 'Spieltag: 501 gegen den Schatten', fokus: 'match', minuten: 50, test: false,
    lektion: {
      html: `<p>Gestern hast du dein erstes komplettes Leg 301 gespielt. Heute ist <b>Spieltag</b>: Du spielst Legs wie in einem Match, mit Gegner, Spielstand und allem, was dazugehört. Der Gegner ist ein <b>Schatten</b>, ein unsichtbarer Spieler, der seine Legs immer nach einer festen Zahl von Darts beendet. Schaffst du dein Leg in weniger oder gleich vielen Darts, gewinnst du.</p>
<p><b>Warum ein Spieltag so wertvoll ist:</b> In einem Leg kommt alles zusammen, was du in dieser Stufe gelernt hast: Routine, Scoring, das Umschalten bei einer Blockade, Stellungswürfe, die Doppel-Kette und die Wege bis 60. Einzelne Drills trainieren Bausteine. Ein Leg zeigt dir, ob die Bausteine zusammenpassen.</p>
<p><b>Die drei Phasen eines 501-Legs:</b></p>
<ul>
<li><b>Der Start:</b> die ersten neun Darts, reines Scoring. Ihr Durchschnitt heißt First-9-Average.</li>
<li><b>Der Anlauf:</b> Scoring mit Mitdenken, bis ein Rest von 60 oder weniger übrig ist.</li>
<li><b>Das Finish:</b> rechnen, stellen, Doppel.</li>
</ul>
<p>Heute bekommt jede Phase einen eigenen Drill, und am Ende spielst du ein Leg 501 gegen den Schatten als Challenge.</p>
<p><b>Wie stark ist dein Schatten?</b> Für Stufe 2 checkt er ein Leg 501 nach <b>45 Darts</b>. Das entspricht einem Average von gut 33, also der Mitte deines Bereichs. Gewinnst du die meisten Legs gegen ihn, machst du ihn beim nächsten Mal einen Dart schneller. So wächst dein Gegner mit dir.</p>
<p><b>Der Kopf im Match:</b> Ein Spieltag fühlt sich anders an als ein Drill. Es gibt einen Spielstand, und du kannst verlieren. Genau das ist der Sinn. Halte dich an zwei Regeln: Erstens zählt immer nur der nächste Dart, nicht der Spielstand. Zweitens beginnt jedes Leg bei null, egal wie das letzte ausgegangen ist. Zwischen den Legs trittst du kurz zurück, atmest durch und startest deine Routine neu.</p>
<p><b>Einwerfen wie vor einem echten Spiel:</b> Nutze heute deine Einwurf-Sequenz von gestern. Sie gehört ab jetzt vor jeden Spieltag.</p>
<p>Morgen folgt ein bewusst leichter Tag zum Durchatmen, übermorgen dein Stufentest. Der heutige Spieltag ist damit deine wichtigste Generalprobe für den 301-Teil des Meilensteins.</p>`,
      vertiefung: [
        { titel: 'Der Schatten: ein Gegner, der mitwächst', html: `<p>Das Spiel gegen einen unsichtbaren Gegner ist eine bekannte Trainingsform. Der Händler-Ratgeber von Darts Corner nennt es „The Invisible Man“: 501 Double Out gegen einen Gegner, der immer nach einer festen Zahl von Darts checkt. Die Zahl wählst du selbst. Eine andere Ratgeberseite beschreibt dieselbe Idee und empfiehlt, das Limit um einen Dart zu senken, sobald man die Mehrheit der Legs gewinnt.</p>
<p>Als Orientierung nennt diese Seite: Ein Schatten, der nach etwa 24 Darts checkt, entspricht ungefähr einem 60er-Average. Davon bist du in Stufe 2 noch ein gutes Stück entfernt, und das ist völlig in Ordnung.</p>
<p><b>Die richtige Stärke finden:</b> Für ein ähnliches Spiel gegen einen virtuellen Gegner empfiehlt ein Ratgeber eine einfache Regel: Wähle die Schwierigkeit so, dass du etwa 60 Prozent der Spiele gewinnst. Erst wenn du etwa 70 bis 75 Prozent gewinnst, wird der Gegner stärker. Diese Regel lässt sich gut auf den Schatten übertragen.</p>
<p><b>Für dich heißt das:</b> Starte gegen 45 Darts. Gewinnst du heute zwei von drei Legs oder mehr, nimm beim nächsten Spieltag 44 Darts. Verlierst du fast alle, nimm 48 oder 50. Ein Gegner, gegen den du nie gewinnst, macht keinen Spaß und trainiert vor allem Frust.</p>
<p>Der Schatten hat einen großen Vorteil gegenüber einem echten Gegner: Er hat keine guten und schlechten Tage. Jeder Sieg und jede Niederlage gegen ihn sagt also etwas über dein Spiel aus, nicht über seines.</p>` },
        { titel: 'Darts pro Leg und Average: die Umrechnung', html: `<p>Darts pro Leg ist die anschaulichste Kennzahl für ein ganzes Leg. Sie verbindet Scoring und Finish in einer Zahl, und weniger ist besser. Mit einer einfachen Formel kannst du sie in einen Average umrechnen.</p>
<p><b>Für 501:</b> Average gleich 1.503 geteilt durch die Darts. Die 1.503 sind 501 mal 3, weil der Average für drei Darts gerechnet wird.</p>
<ul>
<li>45 Darts entsprechen einem Average von gut 33.</li>
<li>39 Darts entsprechen etwa 38,5.</li>
<li>36 Darts entsprechen knapp 42.</li>
<li>30 Darts entsprechen gut 50.</li>
</ul>
<p><b>Für 301</b> lautet die Rechnung 903 geteilt durch die Darts. 39 Darts entsprechen dort einem Average von gut 23. Das wirkt niedrig, weil ein kurzes Leg einen großen Anteil an Darts auf das Doppel enthält.</p>
<p><b>Ein wichtiger Hinweis:</b> Die Formel gilt für gewonnene Legs, in denen du selbst auscheckst. Bust-Darts zählen dabei mit, meist als volle Aufnahme. Wer sich überwirft, verschlechtert also seinen Average, obwohl er keine Punkte verliert.</p>
<p>Für den Spieltag reicht die Zahl der Darts völlig aus. Den Average kannst du hinterher ausrechnen, wenn du neugierig bist. Während des Legs denkst du an keine der beiden Zahlen, sondern nur an den nächsten Dart.</p>` },
        { titel: 'First 9: was der Start ins Leg verrät', html: `<p>Der <b>First-9-Average</b> ist der Durchschnitt der ersten drei Aufnahmen eines Legs, also der ersten neun Darts. In dieser Phase gibt es noch kein Rechnen und kein Doppel, nur Scoring. Statistik-Apps wie DartCounter führen ihn als eigene Kennzahl.</p>
<p><b>Warum er fast immer höher ist als dein Match-Average:</b> Am Ende eines Legs wirfst du auf kleinere Zahlen, stellst Reste und verfehlst Doppel. Diese Darts bringen wenig oder keine Punkte. Der First-9-Average lässt sie weg.</p>
<p><b>Was der Vergleich verrät:</b> DartCounter weist darauf hin, dass ein starker First-9-Average bei schwacher Checkout-Quote ein Finish-Problem anzeigt. Ist umgekehrt schon dein Start schwach, liegt die größte Reserve beim Scoring.</p>
<p><b>Eine Einschränkung:</b> Der frühere Profi Paul Nicholson hält auch den First-9-Average nicht für viel aussagekräftiger als den normalen Average, weil manche Spieler langsam starten und später stark scoren. Nimm ihn deshalb als Hinweis, nicht als Urteil.</p>
<p>Im heutigen Drill wirfst du fünfmal hintereinander einen Leg-Start mit drei Aufnahmen. Zwischen den Starts trittst du zurück und beginnst neu, als wäre es ein neues Leg. So übst du gleichzeitig, jeden Start frisch anzugehen.</p>` },
        { titel: 'Leg für Leg: der Kopf im Match', html: `<p>In einem Drill ist eine schwache Aufnahme ärgerlich. In einem Match kann sie sich anfühlen wie eine Katastrophe, weil der Gegner davonzieht. Genau deshalb braucht der Kopf im Match ein paar feste Regeln.</p>
<p><b>Regel 1: Ein Dart nach dem anderen.</b> Der Spielstand ist eine Information für die Pause zwischen den Legs, nicht für den Moment an der Linie. An der Linie gibt es nur deine Routine und dein Ziel.</p>
<p><b>Regel 2: Jedes Leg beginnt bei null.</b> Ein verlorenes Leg ist vorbei. Ein gewonnenes auch. Trainer empfehlen ein kurzes, immer gleiches Ritual zwischen den Legs: zurücktreten, trinken, einmal den Atem-Anker, Fuß in die Marke, Routine.</p>
<p><b>Regel 3: Erst entscheiden, dann werfen.</b> Ab 60 Rest sagst du den Weg vor der Aufnahme an. Wer beim Ausholen noch rechnet, wirft unsicher.</p>
<p><b>Regel 4: Nach dem Match auswerten, nicht während.</b> Drei kurze Fragen nach dem Spieltag reichen: Was lief gut? Wo habe ich die meisten Darts verloren, beim Scoring oder am Doppel? Was übe ich als Nächstes?</p>
<p>Daten aus dem Profibereich zeigen übrigens, dass sehr geübte Spieler im Mittel keinen Leistungseinbruch unter Druck haben. Der Weg dahin führt über viele Situationen wie die von heute. Jeder Spieltag gegen den Schatten macht dir echte Spiele ein Stück vertrauter.</p>` },
        { titel: 'Cricket solo und Big Trebles', html: `<p>Zwei Zusatzdrills bringen heute Abwechslung ins Scoring.</p>
<p><b>Cricket</b> ist ein klassisches Spiel, bei dem die Zahlen 20 bis 15 und das Bull jeweils dreimal getroffen werden müssen, um sie zu „schließen“. Eine Single zählt als eine Markierung, ein Double als zwei, eine Triple als drei. Im Spiel gegeneinander punktet man auf offenen Zahlen. Im Solospiel, wie es ein deutschsprachiger Ratgeber vorschlägt, zählst du einfach die Darts, bis alles geschlossen ist.</p>
<p>Der Kurs spielt die Zahlen in fester Reihenfolge von 20 abwärts bis 15 und zum Schluss das Bull. Beim Bull zählt das Single-Bull eine Markierung, das Bullseye zwei. Das Prinzip kennst du von Mickey Mouse an Tag 26, nur mit weniger Zahlen.</p>
<p><b>Big Trebles</b> stammt aus einem Ratgeber des Händlers Darts Corner: je 9 Darts auf T20, T19, T18 und T17, gezählt werden nur Triple-Treffer. Ein Wert ist dort nicht belegt. Auf deinem Niveau sind ein bis drei Triples bei 36 Darts ein normales Ergebnis.</p>
<p><b>Warum beides an einem Spieltag?</b> Im Match wechselst du ständig zwischen Zielen: Blockade auf der 20, Wechsel zur 19, Stellungswurf auf eine kleine Zahl. Beide Spiele trainieren genau dieses Umschalten, ohne dass du rechnen musst.</p>` }
      ],
      fehler: [
        { bild: 'Liegt der Schatten vorn, wirfst du hastiger', ursache: 'Der Spielstand drängt sich an der Linie in den Kopf.', korrektur: 'Spielstand nur zwischen den Legs ansehen. An der Linie zählt nur die Routine.' },
        { bild: 'Nach einem verlorenen Leg beginnt das nächste mit schwachen Aufnahmen', ursache: 'Der Ärger aus dem letzten Leg wird mitgenommen.', korrektur: 'Festes Ritual zwischen den Legs: zurücktreten, trinken, Atem-Anker, dann Routine.' },
        { bild: 'Im Anlauf triffst du bei 60 Rest die T20 und überwirfst dich', ursache: 'Scoring-Gewohnheit statt Finish-Denken.', korrektur: 'Ab 100 Rest vor jeder Aufnahme kurz prüfen, was Single 20 und T20 übrig lassen. Bei 60 die große Single 20.' },
        { bild: 'Der Start ist gut, aber du brauchst ewig am Doppel', ursache: 'Typisches Bild auf diesem Niveau: Das Finish kostet die meisten Darts.', korrektur: 'Darts ab 60 Rest getrennt zählen und Doppeltraining in jeder Einheit beibehalten.' },
        { bild: 'Gegen Ende des Spieltags lässt die Konzentration deutlich nach', ursache: 'Lange Einheit ohne Pause.', korrektur: 'Nach etwa 20 bis 25 Minuten eine Pause von zwei bis drei Minuten. Lieber ein Leg weniger als ein Leg im Halbschlaf.' }
      ],
      merke: ['An der Linie zählt der nächste Dart, nicht der Spielstand.', 'Jedes Leg beginnt bei null.', '501-Average = 1.503 geteilt durch die Darts.', 'Gewinnst du meist, wird der Schatten einen Dart schneller.']
    },
    aufwaermen: { text: 'Deine Einwurf-Sequenz von Tag 37, höchstens fünf Minuten. Danach einmal Material prüfen und eine Runde Atem-Anker.', minuten: 6 },
    drills: [
      { id: 't38-d1', titel: 'First 9: der Start ins Leg', minuten: 12, prio: 1,
        wie: `<p><b>Fünf Leg-Starts</b> mit je 3 Aufnahmen auf die T20 (T19 bei Blockade), insgesamt 15 Aufnahmen. Zwischen den Starts trittst du zurück, atmest einmal durch und beginnst neu, als wäre es ein neues Leg.</p>
<p>Zähle die Gesamtpunkte aller 15 Aufnahmen. Geteilt durch 15 ergibt das deinen First-9-Average.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte aus 5 Leg-Starts (15 Aufnahmen)', max: 2700 },
        ziel: { leicht: 480, normal: 560, schwer: 650 },
        tipp: 'Ist die erste Aufnahme jedes Starts deine schwächste, kommst du kalt an die Linie. Vor jedem Start die volle Routine, nicht nur die Kurzform.',
        varianten: { leichter: 'Drei Leg-Starts, Ziele um 40 Prozent senken.', schwerer: 'Sechs Leg-Starts; Ziel ist ein First-9-Average von mindestens 45.' } },
      { id: 't38-d2', titel: 'Match: Best of 3 gegen den Schatten', minuten: 25, prio: 2,
        wie: `<p>Ein kleines Match über <b>Best of 3 Legs 301 Double Out</b> gegen den Schatten. Der Schatten checkt jedes Leg nach <b>39 Darts</b>. Schaffst du dein Leg in 39 Darts oder weniger (Bust-Darts eingeschlossen), gewinnst du das Leg. Wer zuerst zwei Legs hat, gewinnt das Match.</p>
<p>Zwischen den Legs dein festes Ritual. Eingetragen werden deine gewonnenen Legs (0 bis 2).</p>`,
        eingabe: { typ: 'punkte', label: 'Gewonnene Legs (2 = Match gewonnen)', max: 2 },
        ziel: { leicht: 1, normal: 1, schwer: 2 },
        tipp: 'Verlierst du Legs vor allem am Doppel, ist dein Weg ab 60 Rest unklar. Vor jeder Aufnahme ab 60 den Weg laut ansagen.',
        varianten: { leichter: 'Der Schatten checkt nach 45 Darts.', schwerer: 'Der Schatten checkt nach 33 Darts.' } },
      { id: 't38-d3', titel: 'Finish-Phase: Zufallsreste 41 bis 60', minuten: 10, prio: 2,
        wie: `<p>Schreib die Zahlen von <b>41 bis 60</b> auf Zettel und zieh sechs davon. Für jeden Rest hast du bis zu <b>9 Darts</b> (drei Aufnahmen). Echte Regeln: Double Out, nach einem Bust geht es vom alten Rest mit der nächsten Aufnahme weiter.</p>
<p>Vor jeder Aufnahme den Weg ansagen. Zähle die gecheckten Reste.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste mit je 9 Darts (von 6)', max: 6 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Rutscht der Stellungswurf oft in die Triple, zielst du aus Gewohnheit zu tief. Mitte des großen Single-Feldes anvisieren.',
        varianten: { leichter: 'Nur gerade Reste von 42 bis 60.', schwerer: 'Nur 6 Darts pro Rest.' } },
      { id: 't38-d4', titel: 'Cricket solo', minuten: 14, prio: 3,
        wie: `<p>Schließe der Reihe nach die Zahlen <b>20, 19, 18, 17, 16, 15 und das Bull</b>. Jede Zahl braucht 3 Markierungen: Single = 1, Double = 2, Triple = 3. Beim Bull zählt das Single-Bull 1 und das Bullseye 2. Erst wenn eine Zahl geschlossen ist, geht es zur nächsten.</p>
<p>Zähle alle Darts, bis das Bull geschlossen ist.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 20 bis 15 und Bull' },
        ziel: { leicht: 80, normal: 65, schwer: 52 },
        tipp: 'Kosten dich 17, 16 und 15 viel mehr Darts als die oberen Zahlen, setzt du für tiefe Ziele zu hoch an. Ansatzpunkt etwas tiefer, Bewegung gleich.',
        varianten: { leichter: 'Nur 20, 19, 18 und Bull.', schwerer: 'Nur Double und Triple zählen als Markierung.' } },
      { id: 't38-d5', titel: 'Big Trebles light', minuten: 8, prio: 3,
        wie: `<p>Je <b>9 Darts</b> auf T20, T19, T18 und T17, insgesamt 36 Darts. Gezählt werden nur Triple-Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Triple-Treffer (von 36)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Landen viele Darts knapp unter der Triple, ist der Blickpunkt zu tief. Den Punkt genau in die Mitte des Triple-Rings setzen.',
        varianten: { leichter: 'Jeder Dart im Segment oberhalb der Triple-Unterkante zählt.', schwerer: 'Je 12 Darts, dazu die T16.' } },
      { id: 't38-d6', titel: 'Anlauf: 501 bis 100 Rest', minuten: 10, prio: 3,
        wie: `<p>Starte bei 501 und wirf auf die T20 (T19 bei Blockade), bis dein Rest <b>100 oder weniger</b> beträgt. Gezählt werden die Darts aller Aufnahmen bis dahin, in ganzen Aufnahmen.</p>
<p>Ab 160 Rest prüfst du vor jeder Aufnahme kurz, welcher Rest nach einer T20 und nach einer Single 20 übrig bliebe.</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 501 bis Rest 100 oder weniger' },
        ziel: { leicht: 42, normal: 36, schwer: 30 },
        tipp: 'Brauchst du viele Aufnahmen, weil immer wieder Darts in 1 und 5 fallen, prüfe deine Seitenlinie. Der Dart startet vor dem Gesicht in der Ziellinie.',
        varianten: { leichter: 'Start bei 401 statt 501.', schwerer: 'Zweimal hintereinander, Summe der Darts eintragen und Ziele verdoppeln.' } }
    ],
    challenge: { id: 't38-c', titel: '501 gegen den Schatten', minuten: 12,
      wie: `<p>Ein komplettes Leg <b>501 Double Out</b> gegen den Schatten, der nach <b>45 Darts</b> checkt. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen. Ab 60 Rest sagst du vor jeder Aufnahme den Weg an.</p>
<p>Notiere zusätzlich, wie viele Darts du ab 60 Rest gebraucht hast.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 501 Double Out' },
      medaillen: { bronze: 51, silber: 45, gold: 39 } },
    reflexion: 'Wie hast du dich gefühlt, wenn der Schatten vorn lag? In welcher Phase des Legs hast du die meisten Darts verloren: beim Start, im Anlauf oder im Finish?',
    hausaufgabe: 'Schreib nach dem Spieltag drei Zeilen in dein Trainingstagebuch: Was lief gut? Wo hast du die meisten Darts verloren? Gegen welche Schattenstärke spielst du beim nächsten Mal?'
  },
  {
    tag: 39, stufe: 2, titel: 'Leichter Tag: Durchatmen vor dem Test', fokus: 'rhythmus', minuten: 35, test: false,
    lektion: {
      html: `<p>Morgen ist dein Stufentest. Heute ist deshalb ein bewusst <b>leichter Tag</b>. Kein neues Thema, keine harten Drills, keine Rekordjagd. Stattdessen lockeres Werfen im eigenen Takt, eine kurze Generalprobe, dein Lieblingsspiel aus dieser Stufe und ein Rückblick auf das, was du dir erarbeitet hast.</p>
<p><b>Warum ein leichter Tag vor dem Test?</b> Darts wirkt nicht anstrengend, aber die feinen Muskeln in Hand und Unterarm ermüden. Eine kleine Studie mit Profispielern fand Ermüdungszeichen ausgerechnet in einem Daumenmuskel, der beim Loslassen mitarbeitet. Dazu kommt die Konzentration, die nach langen Einheiten nachlässt. Trainer sind sich einig: Müde Wiederholungen trainieren den Fehler mit. Wer am Tag vor dem Test noch einmal alles gibt, geht mit schwerem Arm und vollem Kopf in die Prüfung.</p>
<p><b>Leicht heißt nicht nichts.</b> Ein Tag ganz ohne Board ist auch eine Möglichkeit. Aber kurzes, lockeres Werfen hält das Gefühl für den Wurf frisch, ohne zu ermüden. Darum ist der Kern des heutigen Tages entspannt: 15 Aufnahmen auf die 20, ohne zu zählen, nur im eigenen Rhythmus.</p>
<p><b>Wähle heute ruhig ein kleineres Tagesziel.</b> 15 oder 30 Minuten reichen völlig. Die weiteren Drills sind für alle, die gern etwas länger am Board stehen, aber auch sie sind ruhig gehalten. Wenn du merkst, dass dein Arm schwer wird oder die Gruppe breiter, hörst du auf. Das ist heute keine Schwäche, sondern genau richtig.</p>
<p><b>Die Generalprobe:</b> Einmal wirfst du den Einstufungstest in Kurzform, also 5 Darts auf dein Doppel und 5 Darts auf die T20. Nicht um ein Ergebnis zu jagen, sondern damit dich der Ablauf morgen nicht überrascht. Wähle dafür schon heute das Doppel, das du morgen nehmen willst.</p>
<p><b>Der Rückblick:</b> Nimm dir ein paar Minuten für deine Werte aus dieser Stufe. Wo hast du am Anfang gestanden, wo beim Halbzeit-Benchmark, wo am Spieltag? Viele Spieler unterschätzen ihren Fortschritt, weil sie ihn jeden Tag nur in kleinen Schritten sehen. Ein Blick auf die ganze Strecke zeigt, wie viel sich bewegt hat.</p>
<p>Und zum Schluss ein Kopfkino vom Testtag: Du gehst den Ablauf einmal in Gedanken durch, mit deiner Routine, deinem Atem und einem guten Ende.</p>`,
      vertiefung: [
        { titel: 'Erholung gehört zum Training', html: `<p>Training ist ein Reiz, Fortschritt entsteht in der Zeit danach. Für Darts gibt es dazu wenig eigene Forschung, aber einige Befunde passen gut zusammen.</p>
<p>Die Lernforschung zeigt allgemein, dass verteiltes Üben mit Pausen dem langen Üben am Stück überlegen ist, besonders für das Behalten. Eine kleine Pilotstudie mit Profispielern fand Ermüdung im Daumenmuskel, der beim Loslassen arbeitet, und der Rückgang seiner Aktivität hing mit dem Ergebnis zusammen. Die Stichprobe war klein, aber der Hinweis ist plausibel: Wer müde wirft, wirft anders.</p>
<p>Ratgeber aus der Darts-Praxis empfehlen deshalb Pausen innerhalb der Einheit und lieber regelmäßig kurz als selten lang. Ein Vorschlag aus der Recherche für diesen Kurs sieht gegen Ende jeder Stufe einen leichten Tag mit kurzer Einheit, Lieblingsspiel und Rückblick vor. Genau das ist heute.</p>
<p><b>Was ein leichter Tag nicht ist:</b> eine Pflicht zum Nichtstun. Wer sich mit lockeren Würfen wohler fühlt, wirft locker. Wer lieber ganz pausiert, pausiert. Wichtig ist nur, dass du morgen ausgeruht an die Linie gehst.</p>
<p>Und eine Regel gilt immer: Schmerz ist ein Stoppsignal. Spürst du Ellenbogen, Schulter oder Handgelenk, gehört der Arm heute geschont. Bei anhaltenden Beschwerden ist ein Arzt der richtige Ansprechpartner, nicht das Board.</p>` },
        { titel: 'Die Generalprobe: der Test in Kurzform', html: `<p>Der Einstufungstest besteht aus 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die T20. Du tippst auf der Scheibe an, wo jeder Dart gelandet ist. Heute wirfst du genau diese zehn Darts als Probe, morgen zählen sie.</p>
<p><b>Warum du heute nicht die Treffer zählst:</b> Zehn Darts sind statistisch sehr wenig. Die Recherche für diesen Kurs hat das durchgerechnet: Ein Spieler, der im Schnitt jeden zehnten Dart ins Doppel bringt, trifft bei 5 Darts in mehr als der Hälfte der Fälle gar nicht. Ein einzelner Treffer sagt also fast nichts.</p>
<p>Viel stabiler ist die Frage, wie viele Darts im richtigen Segment landen. Laut Modellrechnung ist das Segment ein deutlich verlässlicheres Signal als der Treffer in der Triple. Darum zählst du in der Generalprobe die Darts im richtigen Segment, beim Doppel also alle Darts in der Zahl deines Doppels.</p>
<p><b>Was du aus der Probe mitnimmst:</b></p>
<ul>
<li>Welches Doppel du morgen nimmst. Entscheide dich heute und bleib dabei.</li>
<li>Wie sich die Situation anfühlt, wenn nur zehn Darts zählen.</li>
<li>Dass deine Routine auch dann gleich bleibt.</li>
</ul>
<p>Mehr als eine Probe brauchst du nicht. Wer den Test fünfmal probt, verwandelt den leichten Tag in einen harten.</p>` },
        { titel: 'Rückblick: deine Stufe in Zahlen', html: `<p>Ein Rückblick ist mehr als Nostalgie. Er zeigt dir, was dein Training gebracht hat, und er gibt dir Selbstvertrauen für morgen.</p>
<p><b>So gehst du vor:</b> Nimm dein Trainingstagebuch oder deinen Verlauf in der Akademie und schreib für drei Zeitpunkte je drei Werte auf: den ersten Tag dieser Stufe, den Halbzeit-Benchmark und, wo vorhanden, den Spieltag.</p>
<ul>
<li><b>Segment-Serie:</b> Darts im 20er-Segment von 60.</li>
<li><b>Doppel:</b> Treffer im Doppel-Rundgang oder deine Doppelquote.</li>
<li><b>Ein Leg:</b> Darts für 301 oder 501.</li>
</ul>
<p>Schreib dahinter jeweils einen Pfeil. Erwarte keine gerade Linie: Fortschritt im Darts kommt in Wellen, und einzelne Tage schwanken. Wichtig ist die Richtung über die ganze Stufe.</p>
<p><b>Dazu drei Fragen an dich selbst:</b> Welche Gewohnheit hat sich in dieser Stufe am stärksten verändert? Welcher Drill hat dir am meisten gebracht? Welche Schwäche nimmst du mit in die nächste Stufe?</p>
<p>Die Antworten brauchst du morgen nicht für den Test. Aber sie helfen dir, das Ergebnis richtig einzuordnen, ganz gleich wie es ausfällt. Wer weiß, wie weit er gekommen ist, lässt sich von einem einzelnen Testtag nicht aus der Ruhe bringen.</p>` },
        { titel: 'Kopfkino für den Testtag', html: `<p>Mit dem Kopfkino von Tag 33 kannst du dich auf den Test vorbereiten, ohne einen einzigen Dart zu werfen. Spiel den Ablauf einmal vollständig im Kopf durch, in echtem Tempo und mit gutem Ende.</p>
<p><b>Der Film in fünf Szenen:</b></p>
<ol>
<li><b>Einwerfen:</b> deine Einwurf-Sequenz, ruhig und vertraut.</li>
<li><b>Einstufungstest:</b> 5 Darts auf dein Doppel, 5 Darts auf die T20, jeder mit Routine.</li>
<li><b>10 Aufnahmen auf die 20:</b> Fuß in die Marke, ausatmen, Punkt, Wurf. Aufnahme für Aufnahme.</li>
<li><b>Bob's 27:</b> die ersten kleinen Doppel, jedes neu ausgerichtet, ruhig auch bei niedrigem Punktestand.</li>
<li><b>301:</b> ab 60 Rest der Weg laut angesagt, der letzte Dart im Doppel.</li>
</ol>
<p><b>Und dein Plan B:</b> Stell dir auch einen Moment vor, in dem es nicht läuft, etwa eine schwache Aufnahme oder ein verpasstes Doppel. Sieh dich dann den 3-R-Reset machen: Lage benennen, ausatmen, Routine. Die nächste Aufnahme gelingt. So weiß dein Kopf morgen schon, was in diesem Moment zu tun ist.</p>
<p>Das ganze Kopfkino dauert nur ein paar Minuten. Am besten machst du es heute Abend in Ruhe und morgen vor dem Einwerfen noch einmal in Kurzform.</p>` },
        { titel: 'Board und Material vor dem Test', html: `<p>Ein Testtag ist kein guter Tag für Überraschungen am Material. Darum prüfst du heute, was morgen funktionieren muss.</p>
<p><b>Die Checkliste:</b></p>
<ul>
<li><b>Flights:</b> verbogen oder eingerissen? Austauschen gegen dasselbe Modell.</li>
<li><b>Schäfte:</b> fest angezogen? Lockere Schäfte erzeugen Ausreißer, die wie Technikfehler aussehen.</li>
<li><b>Spitzen:</b> leicht angeraut, nicht glatt poliert. Glatte Spitzen rutschen eher an Drähten ab.</li>
<li><b>Board:</b> Ist die 20 stark ausgefranst? Dann das Board heute drehen, nicht erst morgen. So hast du noch einen lockeren Tag, um dich an die frischen Segmente zu gewöhnen.</li>
<li><b>Licht:</b> Wirft ein steckender Dart einen Schatten auf ein Nachbarfeld? Dann die Lampe nachjustieren.</li>
</ul>
<p>Ein Händler-Ratgeber empfiehlt, das Board je nach Nutzung regelmäßig zu drehen, bei ein bis zwei Stunden täglich etwa wöchentlich. Lose Fasern nimmst du mit einer Fusselrolle auf, die Darts ziehst du mit einer leichten Drehung heraus.</p>
<p><b>Was du heute nicht tust:</b> neues Material ausprobieren. Ein neues Set, andere Flights oder ein anderer Schaft verändern die Flugkurve. Für einen Testtag ist das das Gegenteil von dem, was du brauchst.</p>
<p>Hast du in dieser Stufe ohnehin mit dem Gedanken gespielt, etwas am Material zu ändern, schreib es dir auf. Nach dem Test ist ein guter Zeitpunkt dafür: immer nur ein Teil auf einmal und mit genug Würfen zum Vergleich.</p>` }
      ],
      fehler: [
        { bild: 'Du nutzt den leichten Tag für eine harte Extra-Einheit', ursache: 'Der Wunsch, vor dem Test noch schnell besser zu werden.', korrektur: 'Heute ein kleines Tagesziel wählen. Was du in dieser Stufe gelernt hast, sitzt nicht durch einen weiteren harten Tag fester.' },
        { bild: 'Die Generalprobe läuft schlecht und du wirst nervös für morgen', ursache: 'Zehn Darts werden als Vorhersage verstanden.', korrektur: 'Zehn Darts sind fast Zufall. Die Probe dient dem Ablauf, nicht dem Ergebnis.' },
        { bild: 'Du probst den Einstufungstest immer wieder', ursache: 'Unsicherheit, die durch Wiederholung beruhigt werden soll.', korrektur: 'Eine einzige Probe reicht. Danach etwas anderes werfen oder aufhören.' },
        { bild: 'Am Abend tauschst du noch Flights oder Schäfte gegen ein anderes Modell', ursache: 'Die Hoffnung auf einen schnellen Vorteil.', korrektur: 'Kein neues Material vor dem Test. Beschädigte Teile nur gegen dasselbe Modell tauschen.' }
      ],
      merke: ['Leicht heißt: kurz, locker, ohne Rekordjagd.', 'Müde Wiederholungen trainieren den Fehler mit.', 'Eine Generalprobe, nicht fünf.', 'Kein neues Material vor dem Test.']
    },
    aufwaermen: { text: 'Schulterkreisen vorwärts und rückwärts, Handgelenke kreisen, Unterarme sanft dehnen. Danach 3 ganz lockere Aufnahmen auf die Mitte des Boards, ohne zu zählen.', minuten: 5 },
    drills: [
      { id: 't39-d1', titel: 'Locker im eigenen Takt', minuten: 10, prio: 1,
        wie: `<p><b>15 Aufnahmen</b> auf die große 20, ohne zu zählen. Achte nur auf deinen Rhythmus: gleicher Ansatzpunkt, gleiches Tempo, Kurzroutine vor jedem Dart. Wirf so, wie es sich heute angenehm anfühlt.</p>
<p>Abhaken, wenn die 15 Aufnahmen geschafft sind. Wird der Arm vorher schwer, hörst du früher auf und hakst trotzdem ab.</p>`,
        eingabe: { typ: 'erledigt', label: '15 lockere Aufnahmen im eigenen Takt' },
        tipp: 'Ertappst du dich beim Mitzählen, lenk die Aufmerksamkeit bewusst auf das Gefühl des Loslassens. Heute zählt nur der Rhythmus.',
        varianten: { leichter: '10 Aufnahmen.', schwerer: '15 Aufnahmen im Wechsel auf die große 20 und die große 19, weiterhin ohne Zählen.' } },
      { id: 't39-d2', titel: 'Generalprobe: 5 plus 5', minuten: 8, prio: 2,
        wie: `<p>Wirf den Einstufungstest einmal in Kurzform: <b>5 Darts</b> auf das Doppel, das du morgen nehmen willst, dann <b>5 Darts</b> auf die T20. Jeder Dart mit voller Routine.</p>
<p>Gezählt werden die Darts im richtigen Segment: beim Doppel jeder Dart in der Zahl deines Doppels, bei der T20 jeder Dart im 20er-Segment. Nur ein Versuch.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Darts im richtigen Segment (von 10)' },
        ziel: { leicht: 3, normal: 4, schwer: 5 },
        tipp: 'Wirst du bei der Probe merklich schneller als sonst, ist das die Nervosität vor dem Test. Genau dafür ist die Probe da: bewusst ausatmen und dein Tempo halten.',
        varianten: { leichter: 'Beim Doppel zählt jeder Dart, der höchstens eine Dartbreite neben dem Doppelfeld steckt.', schwerer: 'Zusätzlich die echten Treffer notieren, aber nicht bewerten.' } },
      { id: 't39-d3', titel: 'Lieblingsspiel der Stufe', minuten: 12, prio: 2,
        wie: `<p>Such dir dein Lieblingsspiel aus dieser Stufe aus, zum Beispiel <b>Golf</b>, <b>Shanghai</b>, <b>Mickey Mouse</b>, <b>Bob's 27 light</b> oder den <b>Halve-It Sprint</b>. Spiele es einmal komplett mit Routine und notiere dein Ergebnis.</p>
<p>Abhaken, wenn das Spiel gespielt und das Ergebnis notiert ist.</p>`,
        eingabe: { typ: 'erledigt', label: 'Lieblingsspiel gespielt und Ergebnis notiert' },
        tipp: 'Merkst du, dass du dich ärgerst, wenn es nicht läuft, wähle beim nächsten Mal ein Spiel mit weniger Druck. Heute soll es Freude machen.',
        varianten: { leichter: 'Nur die erste Hälfte des Spiels.', schwerer: 'Das Spiel zweimal spielen und beide Ergebnisse vergleichen.' } },
      { id: 't39-d4', titel: 'Ring-Runde', minuten: 10, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf das Doppel jeder Zahl von 1 bis 20, insgesamt 60 Darts. Heute zählt aber nicht nur das richtige Doppel: Jeder Dart, der <b>irgendwo im Doppelring</b> steckt, ist ein Treffer, egal in welcher Zahl.</p>
<p>So bleibt das Gefühl für den Doppelring frisch, ohne dass ein einzelner Fehlwurf wehtut.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im Doppelring (von 60)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Landen deine Darts meist knapp innerhalb des Doppelrings, zielst du zu vorsichtig. Blickpunkt in die Mitte des Doppelfeldes.',
        varianten: { leichter: 'Nur die Zahlen 11 bis 20, 30 Darts, Ziele halbieren.', schwerer: 'Nur Darts im Doppel der Zielzahl oder einer Nachbarzahl zählen.' } },
      { id: 't39-d5', titel: 'Top-3-Doppel', minuten: 10, prio: 3,
        wie: `<p>Je <b>10 Darts</b> auf deine drei besten Doppel aus dem Doppel-Rundgang, insgesamt 30 Darts. Zähle alle Treffer.</p>
<p>Diese Doppel sind dein Wohlfühlbereich. Heute geht es um ein gutes Gefühl, nicht um Rekorde.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf deinen Top-3-Doppeln (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fühlt sich eines deiner Top-Doppel heute fremd an, lass es gut sein. Ein Tag sagt nichts über ein Doppel.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld außen knapp verfehlen.', schwerer: 'Je 15 Darts, also 45.' } },
      { id: 't39-d6', titel: 'Bob\'s 27 light bis D10', minuten: 10, prio: 3,
        wie: `<p>Je <b>3 Darts</b> auf D1 bis D10, insgesamt 30 Darts. Wie bei Bob's 27 light endet das Spiel nie. Gezählt wird die Zahl der Runden mit mindestens einem Treffer.</p>
<p>Die kleinen Doppel entscheiden morgen, wie weit du bei Bob's 27 kommst. Heute wirfst du sie in Ruhe, ohne Punktestand.</p>`,
        eingabe: { typ: 'punkte', label: 'Runden mit mindestens einem Treffer (von 10)', max: 10 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Gehen bei D1 und D5 viele Darts in die 20, zieht dich die Gewohnheit zum Hauptziel. Ziel ansagen und den Oberkörper bewusst ausrichten.',
        varianten: { leichter: 'Nur D1 bis D5, dafür je 6 Darts.', schwerer: 'Mit Punktestand nach Bob-Regeln ab 27, ohne Spielende bei null.' } },
      { id: 't39-d7', titel: 'Kopfkino Testtag plus Board', minuten: 10, prio: 3,
        wie: `<p>Spiel den Testtag einmal vollständig im Kopf durch (siehe Vertiefung). Danach wirfst du eine Mini-Version: <b>1 Aufnahme</b> auf die T20, je <b>3 Darts</b> auf D1, D2 und D3 und einen Durchgang mit 3 Darts von <b>40 Rest</b>.</p>
<p>Abhaken, wenn Kopfkino und Mini-Version geschafft sind.</p>`,
        eingabe: { typ: 'erledigt', label: 'Kopfkino und Mini-Version geworfen' },
        tipp: 'Schleicht sich im Kopfkino ein Fehlwurf ein, spiel die Szene mit dem 3-R-Reset und einem guten Ende zu Ende. Genau so reagierst du morgen.',
        varianten: { leichter: 'Nur das Kopfkino, ohne Board.', schwerer: 'Die Mini-Version zweimal, beim zweiten Mal mit 32 statt 40 Rest.' } },
      { id: 't39-d8', titel: 'Pflege und Ausklang', minuten: 8, prio: 3,
        wie: `<p>Prüfe Flights, Schäfte und Spitzen und dreh bei Bedarf das Board. Danach wirfst du <b>5 lockere Aufnahmen</b> auf die große 20, um dich an den Zustand für morgen zu gewöhnen.</p>
<p>Abhaken, wenn das Material geprüft ist und die 5 Aufnahmen geworfen sind.</p>`,
        eingabe: { typ: 'erledigt', label: 'Material geprüft und 5 Aufnahmen geworfen' },
        tipp: 'Findest du ein beschädigtes Teil, tausch es gegen dasselbe Modell. Kein neues Material am Tag vor dem Test.',
        varianten: { leichter: 'Nur Material prüfen, ohne Aufnahmen.', schwerer: 'Zusätzlich das Licht prüfen: Wirft ein steckender Dart einen Schatten auf ein Nachbarfeld?' } }
    ],
    challenge: { id: 't39-c', titel: 'Ruhige Zehn', minuten: 8,
      wie: `<p><b>10 Aufnahmen</b> auf die T20 mit voller Routine, aber ohne jeden Druck: Du wirfst in deinem ruhigsten Tempo. Zähle die Gesamtpunkte.</p>
<p>Morgen ist derselbe Drill Teil deines Meilensteins. Heute geht es nur um das Gefühl.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
      medaillen: { bronze: 340, silber: 390, gold: 440 } },
    reflexion: 'Wie fühlt sich dein Wurf heute an, so kurz vor dem Test? Was ist dein wichtigster Fortschritt in dieser Stufe, wenn du auf deine Zahlen schaust?',
    hausaufgabe: 'Mach heute Abend das Kopfkino vom Testtag in Ruhe, einmal komplett mit Plan B. Leg dir für morgen dein Trainingstagebuch, deine Routine-Karte und dein Material bereit.'
  },
  {
    tag: 40, stufe: 2, titel: 'Stufentest: Konstanz', fokus: 'test', minuten: 50, test: true,
    lektion: {
      html: `<p>Neunzehn Trainingstage Konstanz liegen hinter dir. Zeit für eine ehrliche Bilanz. In dieser Stufe hast du dir eine Menge erarbeitet:</p>
<ul>
<li>eine <b>engere Gruppe</b> mit festem Ansatzpunkt, gleichem Tempo und gleichem Zielpunkt,</li>
<li>eine <b>eigene Pre-Shot-Routine</b> mit Schlüsselwort und dem 3-R-Reset für Fehlwürfe,</li>
<li><b>verlässliches Scoring</b> mit weniger Ausreißern nach unten und der T19 als Ausweichziel,</li>
<li>Erfahrung mit <b>allen Doppeln</b>, Doubles Around the Clock und Bob's 27,</li>
<li>die <b>Doppel-Kette</b>, Stellungswürfe für ungerade Reste und Wege von 41 bis 60,</li>
<li>dein eigenes <b>Tempo</b>, Pausen als Werkzeug und die Fähigkeit, dein Trefferbild selbst zu lesen,</li>
<li><b>Trainingsspiele</b> wie Golf und Shanghai, Kopfkino und den Atem-Anker vor dem Checkout,</li>
<li>und dein erstes komplettes Leg <b>301 Double Out</b> mit Zählung sowie einen Spieltag gegen den Schatten.</li>
</ul>
<p><b>So läuft der Test:</b> Zuerst wiederholst du den Einstufungstest: 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die Triple 20. Tippe auf der Scheibe genau an, wo jeder Dart gelandet ist. Danach folgen die Meilenstein-Drills und als Abschluss ein Leg 301.</p>
<p><b>Der Meilenstein der Stufe:</b> mindestens <b>420 Punkte in 10 Aufnahmen</b> auf die 20, <b>Bob's 27 mindestens bis Runde 8</b> (D8) durchhalten und <b>301 Double Out in höchstens 36 Darts</b>.</p>
<p><b>Worauf es heute ankommt:</b></p>
<ol>
<li><b>Behandle den Test wie ein Spiel.</b> Kurz einwerfen mit deiner Sequenz, dann zählt jeder Dart. Kein Neustart, wenn es schlecht beginnt.</li>
<li><b>Keine Experimente.</b> Heute änderst du nichts an Stand, Griff oder Wurf. Du wirfst, was du trainiert hast.</li>
<li><b>Routine vor jeder Aufnahme.</b> Gerade im Test ist die Versuchung groß, schneller oder vorsichtiger zu werfen. Deine Routine ist dein Anker.</li>
<li><b>Rechne in Ruhe.</b> Beim 301 sagst du vor jeder Aufnahme ab 60 Rest den Weg an.</li>
</ol>
<p>Schaffst du den Meilenstein nicht ganz, ist das kein Rückschritt. Die Akademie passt deinen Plan an und streut gezielte Übungen für deine Schwächen ein. Schaffst du ihn locker, bist du bereit für Stufe 3. Vergleiche dich heute nur mit dir selbst: mit deinen Werten vom ersten Tag dieser Stufe.</p>`,
      vertiefung: [
        { titel: 'Was die Testzahlen aussagen und was nicht', html: `<p>Der Einstufungstest mit je 5 Darts ist schnell und anschaulich. Aber 10 Darts sind statistisch sehr wenig. Die Recherche für diesen Kurs hat das genau durchgerechnet.</p>
<p>Ein Beispiel: Ein Spieler, der im Schnitt jeden zehnten Dart ins Doppel bringt, trifft bei 5 Darts in etwa 59 Prozent der Fälle gar nicht, in 33 Prozent einmal und nur selten öfter. Ein Spieler mit 20 Prozent Quote trifft in einem Drittel der Tests ebenfalls null. <b>Ein einzelner Treffer sagt also fast nichts</b>, und null Treffer auch nicht.</p>
<p>Deshalb wertet die Akademie nicht nur Treffer, sondern auch, wie nah deine Darts am Ziel liegen, und sie nimmt die Ergebnisse der Meilenstein-Drills dazu. Die Drills mit 30, 45 oder 60 Darts sind viel verlässlicher als 5 Darts.</p>
<p><b>Für dich heißt das:</b> Ärger dich nicht über einen schwachen Einstufungstest, und freu dich nicht zu sehr über einen glücklichen. Schau dir lieber die Lage deiner Darts auf der Grafik an. Liegen sie enger beieinander und näher am Ziel als zu Beginn? Das ist der eigentliche Fortschritt.</p>
<p>Die aussagekräftigsten Zahlen dieser Stufe findest du in deinem Verlauf: Punkte aus 10 Aufnahmen, Darts im Segment, Doppeltreffer pro 45 Darts. Wenn diese Kurven nach oben zeigen, bist du auf dem richtigen Weg, egal was heute im Test passiert.</p>` },
        { titel: 'Fortschritt kommt in Wellen', html: `<p>Vielleicht hattest du in dieser Stufe Tage, an denen gar nichts lief, obwohl du fleißig trainiert hast. Das ist völlig normal. Fortschritt im Darts ist nicht linear.</p>
<p>Die Lernforschung kennt dafür mehrere Gründe. Nach einer Technikänderung wird man oft zuerst schlechter, bevor die neue Bewegung sitzt. Wechselndes Training fühlt sich zäher an als stures Wiederholen, wirkt aber nachhaltiger. Und die Tagesform schwankt sowieso.</p>
<p>Der frühere Profi Paul Nicholson beschreibt den Average als eine Zahl, die die Vergangenheit spiegelt. Er warnt davor, ihm im Training nachzujagen, und rät, auf gewonnene Legs und gute Abläufe zu schauen. Dann steigt der Average von allein.</p>
<p><b>Ein Blick auf die Gewohnheitsforschung macht Mut:</b> In einer Studie des University College London brauchten Menschen im Mittel 66 Tage, bis eine neue tägliche Handlung weitgehend automatisch lief. Ein einzelner verpasster Tag schadete der Gewohnheitsbildung dabei kaum. Du hast mit 40 Trainingstagen also schon ein gutes Stück dieses Weges hinter dir.</p>
<p>Wenn der heutige Test nicht so läuft wie erhofft, ist das ein Datenpunkt, kein Urteil. Die Frage ist nicht, ob du heute deinen besten Tag hast, sondern ob deine Routine auch an einem mittelmäßigen Tag hält.</p>` },
        { titel: 'Vorbereitung auf den Testtag', html: `<p>Ein Test belohnt nicht den, der am meisten trainiert hat, sondern den, der sein Training abrufen kann. Ein paar einfache Regeln helfen dabei.</p>
<p><b>Vor dem Test:</b></p>
<ul>
<li>Nimm dir Zeit. Starte den Test nicht zwischen zwei Terminen.</li>
<li>Prüfe dein Material: Flights, Schäfte, Spitzen. Ein verbogener Flight kostet dich heute Punkte, die du nicht verloren hättest.</li>
<li>Wirf dich mit deiner Einwurf-Sequenz ein, nicht länger als fünf bis zehn Minuten.</li>
</ul>
<p><b>Während des Tests:</b></p>
<ul>
<li>Volle Routine vor jeder Aufnahme, Kurzroutine zwischen den Darts.</li>
<li>Nach jedem Fehlwurf der 3-R-Reset, nach einer schwachen Serie eine Reset-Pause.</li>
<li>Zwischen den Meilenstein-Drills eine kurze Pause, etwas trinken, Arm lockern.</li>
</ul>
<p><b>Beim Eintragen:</b> Sei ehrlich. Ein Dart auf dem Draht, der nicht eindeutig im Feld steckt, zählt nicht. Ehrliche Werte sorgen dafür, dass die Akademie deinen nächsten Abschnitt richtig plant. Ein geschönter Wert schickt dich in eine Stufe, die dich überfordert, und das kostet mehr Motivation als ein ehrlich verfehlter Meilenstein.</p>` },
        { titel: 'Wenn der Meilenstein noch nicht klappt', html: `<p>Nicht jeder schafft den Meilenstein im ersten Anlauf, und das ist eingeplant. Die drei Teile des Meilensteins prüfen drei verschiedene Fähigkeiten. Schau dir an, welcher Teil fehlt.</p>
<ul>
<li><b>420 Punkte verfehlt:</b> Dein Scoring braucht noch Zeit. Wiederhole die Drills zur Gruppierung und zum Konstant-60-Tag. Achte besonders auf die Zahl deiner Aufnahmen unter 40.</li>
<li><b>Bob's 27 vor Runde 8 beendet:</b> Die kleinen Doppel sind deine Baustelle. Mehr Darts auf D1 bis D8, und bei jedem Doppel die volle Routine.</li>
<li><b>301 über 36 Darts:</b> Schau, wo die Darts verloren gingen. Waren es viele Darts ab 60 Rest, liegt es am Finish. Waren es viele bis 60, am Scoring.</li>
</ul>
<p>Die Akademie passt deinen Plan automatisch an. Hast du Ziele mehrfach verfehlt, schiebt sie gezielte Schwächen-Module oder einen Wiederholungstag ein. Das ist kein Zurückfallen, sondern genau das Prinzip guter Trainingspläne: erst testen, dann gezielt die Schwachstellen üben, dann erneut testen.</p>
<p>Du kannst den Stufentest später wiederholen. Viele Spieler brauchen für Stufe 2 mehr als zwanzig Trainingstage, weil Konstanz Zeit braucht. Wer sich diese Zeit nimmt, hat in Stufe 3 ein stabileres Fundament.</p>` },
        { titel: 'Ausblick auf Stufe 3', html: `<p>Wenn du den Meilenstein erreichst, beginnt mit Stufe 3 ein neuer Abschnitt. Bisher hast du vor allem gelernt, gleich zu werfen. Jetzt lernst du, im Spiel klug zu werfen.</p>
<p><b>Was dich erwartet:</b></p>
<ul>
<li><b>Checkouts von 61 bis 100</b> mit Triples und dem Bull, also die ersten Zwei-Dart-Finishes.</li>
<li><b>Bob's 27</b> mit dem Original als Maßstab und dem Ziel, irgendwann alle Runden zu überstehen.</li>
<li>Mehr <b>Zielwechsel</b> und Zufallsaufgaben, weil deine Grundbewegung jetzt stabil genug dafür ist.</li>
<li>Bekannte Trainingsspiele wie die JDC Challenge und 121, mit festen Wertungsstufen.</li>
</ul>
<p>Das Training wird damit spielnäher. Statt 60 Darts auf dasselbe Ziel wechseln Ziele häufiger, und Entscheidungen werden wichtiger. Die Lernforschung spricht dafür, diesen Übergang genau dann zu machen, wenn die Grundbewegung sitzt.</p>
<p>Nimm aus Stufe 2 vor allem drei Dinge mit: deine Routine, deine Fähigkeit zur Selbstanalyse und deine Kenntnis der Wege bis 60. Alles andere baut darauf auf.</p>
<p>Und ganz gleich, wie der Test heute ausgeht: Du wirfst jetzt anders als vor zwanzig Tagen. Das sieht man nicht immer an einer einzelnen Zahl, aber an deiner Gruppe, deinem Rhythmus und deiner Ruhe am Doppel.</p>` }
      ],
      fehler: [
        { bild: 'Im Test wirfst du schneller als im Training', ursache: 'Nervosität beschleunigt den Takt.', korrektur: 'Volle Routine vor jeder Aufnahme und bewusst einmal lang ausatmen.' },
        { bild: 'Du probierst kurz vor dem Test noch eine Technikänderung aus', ursache: 'Der Wunsch, schnell noch besser zu werden.', korrektur: 'Am Testtag keine Experimente. Änderungen gehören in normale Trainingstage.' },
        { bild: 'Nach einem schwachen Start im Bob\'s 27 willst du neu beginnen', ursache: 'Frust über ein frühes Ausscheiden.', korrektur: 'Es zählt der erste Versuch. Ergebnis notieren, Muster analysieren, weitermachen.' },
        { bild: 'Beim 301 überwirfst du dich am Übergang', ursache: 'Kein Umschalten vom Scoring ins Rechnen.', korrektur: 'Ab 60 Rest vor jeder Aufnahme den Weg laut ansagen.' }
      ],
      merke: ['Heute keine Experimente, nur Routine.', 'Jede Aufnahme ist neu.', 'Ehrliche Werte machen deinen Plan besser.', 'Vergleiche dich nur mit dir selbst.']
    },
    aufwaermen: { text: 'Deine Einwurf-Sequenz von Tag 37, höchstens fünf Minuten. Danach Material prüfen und zwei Runden Atem-Anker.', minuten: 6 },
    drills: [
      { id: 't40-d1', titel: 'Meilenstein: 10 Aufnahmen auf die 20', minuten: 8, prio: 1,
        wie: `<p><b>10 Aufnahmen</b> auf die T20 mit voller Routine. Gesamtpunkte zählen. Meilenstein der Stufe: mindestens <b>420 Punkte</b>, also ein Average von 42.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
        ziel: { leicht: 380, normal: 420, schwer: 480 },
        tipp: 'Gehen zwei Aufnahmen hintereinander schief, nimm eine Reset-Pause. Gerade jetzt nicht schneller werden.',
        varianten: { leichter: 'Zwei Aufwärm-Aufnahmen vorher, die nicht zählen.', schwerer: 'Gleich danach noch einmal 10 Aufnahmen, beide Werte müssen 420 erreichen.' } },
      { id: 't40-d2', titel: 'Meilenstein: Bob\'s 27', minuten: 10, prio: 2,
        wie: `<p>Eine Partie <b>Bob's 27</b> nach den Originalregeln: Start 27, D1 bis D20 und Bullseye, Ende bei 0 oder darunter. Trage die Runde ein, in der das Spiel endete (D1 = 1 bis Bull = 21, alles überstanden = 22).</p>
<p>Meilenstein: mindestens Runde 8. Das Spiel darf also frühestens an der D8 enden.</p>`,
        eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Die ersten fünf Runden entscheiden. Vor jedem kleinen Doppel Ziel ansagen und Oberkörper neu ausrichten.',
        varianten: { leichter: 'Zuerst eine Runde Bob\'s 27 light als Einstimmung, dann das Original.', schwerer: 'Überstehst du Runde 8, notiere zusätzlich deine Punkte in dieser Runde als Vergleichswert.' } },
      { id: 't40-d3', titel: 'Around the Clock 1 bis 20', minuten: 10, prio: 2,
        wie: `<p>Around the Clock von <b>1 bis 20</b>, jedes Feld der Zahl zählt. Zähle alle Darts bis zum Treffer auf die 20. Vergleiche mit deinem Wert aus Stufe 1.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1 bis 20' },
        ziel: { leicht: 56, normal: 47, schwer: 40 },
        tipp: 'Hängst du an einer Zahl fest und wirst schneller, setz ab, atme aus und starte die Routine neu.',
        varianten: { leichter: 'Nur 1 bis 10, Ziele halbieren.', schwerer: 'Mit Bull am Ende, das Bull zählt als Single-Bull oder Bullseye.' } },
      { id: 't40-d4', titel: 'Segment-Serie zum Vergleich', minuten: 12, prio: 2,
        wie: `<p>Derselbe Drill wie am ersten Tag dieser Stufe: <b>20 Aufnahmen (60 Darts)</b> auf die T20, gezählt wird jeder Dart im 20er-Segment. Vergleiche mit deinem Startwert.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 25, normal: 29, schwer: 34 },
        tipp: 'Steckt der zweite Dart oft am ersten, zielst du auf ihn. Blick zurück zur Triple-Mitte.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Zusätzlich die vollen Aufnahmen zählen und mit dem Startwert vergleichen.' } },
      { id: 't40-d5', titel: 'Doppel nach Wahl', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf dein Lieblingsdoppel, gern dasselbe wie im Einstufungstest. Zähle die Treffer und rechne deine Doppelquote aus.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dein Doppel (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen alle Fehlwürfe nach innen, zielst du zu vorsichtig. Mitte oder äußere Hälfte des Doppelfeldes anvisieren.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp vorbeigehen.', schwerer: 'Zweites Doppel deiner Wahl mit weiteren 45 Darts.' } },
      { id: 't40-d6', titel: 'Die 32er-Kette', minuten: 10, prio: 3,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts, Start jeweils bei 32. Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 32 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Nach einer Single 16 sofort neu rechnen: 16 Rest, D8.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Abwechselnd Start bei 40 und 32.' } },
      { id: 't40-d7', titel: 'Finish 41 bis 60', minuten: 14, prio: 3,
        wie: `<p>Je ein Durchgang mit 3 Darts auf jeden Rest von <b>41 bis 60</b> in zufälliger Reihenfolge (Zettel), also 20 Durchgänge. Weg vorher ansagen, echte Regeln. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste von 41 bis 60 (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Bei 60 Rest die große Single 20, nie die Triple.',
        varianten: { leichter: 'Der Reihe nach statt zufällig.', schwerer: 'Nach jedem Bust ein Strafpunkt, der einen Checkout aufhebt.' } },
      { id: 't40-d8', titel: 'Keine Ausreißer', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Vergleiche mit deinem Wert vom Konstant-60-Tag.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Nach jeder Aufnahme unter 40 der 3-R-Reset, ohne Ausnahme.',
        varianten: { leichter: 'Schwelle 30.', schwerer: 'Schwelle 50.' } }
    ],
    challenge: { id: 't40-c', titel: 'Meilenstein: 301 Double Out', minuten: 12,
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b>, alle Darts zählen, Bust-Darts eingeschlossen. Meilenstein der Stufe: höchstens <b>36 Darts</b>. Ab 60 Rest sagst du vor jeder Aufnahme den Weg an.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 42, silber: 36, gold: 30 } },
    reflexion: 'Vergleiche deine heutigen Werte mit dem ersten Tag dieser Stufe: Was hat sich am meisten verbessert? Welcher Teil des Meilensteins war am schwersten, und woran arbeitest du als Nächstes?',
    hausaufgabe: 'Schreib einen kurzen Rückblick auf Stufe 2 in dein Trainingstagebuch: deine drei wichtigsten Erkenntnisse, deine Routine in Stichworten und deine Top-3- und Flop-3-Doppel. Diese Seite nimmst du mit in Stufe 3.'
  }
];
