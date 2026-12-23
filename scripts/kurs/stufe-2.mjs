// Stufe 2 – Konstanz (Tage 13–24), Darts-Akademie v2 (siehe docs/KURS-SPEC.md „Version 2“)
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
<p><b>Realistische Erwartung:</b> Auf deinem Niveau landen typischerweise 30 bis 45 Prozent der Darts im Segment. Heute misst du deinen Ausgangswert. In zwölf Tagen vergleichst du ihn.</p>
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
        ziel: { leicht: 21, normal: 25, schwer: 30 },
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
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: 'Fallen die Darts oft in die 7 oder 3, richtest du nur den Arm statt die Schulter aus. Oberkörper minimal mitdrehen, Füße bleiben stehen.',
        varianten: { leichter: '10 Aufnahmen statt 15, dafür zählt das ganze Segment inklusive Triple und Double.', schwerer: 'Auf die T19 zielen und nur Darts im Segment oberhalb der Triple-Unterkante zählen.' } },
      { id: 't13-d4', titel: '60 Darts mit Gewichtung', minuten: 12, prio: 2,
        wie: `<p><b>60 Darts (20 Aufnahmen)</b> auf die T20. Wertung: Single 20 = 1 Punkt, Double 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere = 0.</p>
<p>Dieses Format belohnt Konstanz im Segment stärker als Glückstreffer. Es ist eine verkürzte Form des bekannten Drills „100 Darts auf eine Zahl“.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 60 Darts', max: 180 },
        ziel: { leicht: 22, normal: 27, schwer: 33 },
        tipp: 'Viele Darts über der Double 20? Dann lässt du zu früh los oder wirfst zu hart. Tempo gleich lassen, Release minimal später.',
        varianten: { leichter: '45 Darts, Ziele um ein Viertel senken.', schwerer: 'Volle 100 Darts; Richtwert für Stufe 2: etwa 50 bis 60 Punkte.' } },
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
        ziel: { leicht: 20, normal: 24, schwer: 29 },
        tipp: 'Leidet die 19 mehr als die 20, nimmst du dir nach dem Wechsel zu wenig Zeit. Ein Atemzug mehr vor dem ersten Dart auf die 19.',
        varianten: { leichter: 'Wechsel erst nach jeweils 2 Aufnahmen.', schwerer: 'Wechsel innerhalb der Aufnahme: Dart 1 auf die 20, Dart 2 auf die 19, Dart 3 auf die 20.' } },
      { id: 't13-d7', titel: 'Ansatzpunkt-Check mit Video', minuten: 10, prio: 3,
        wie: `<p>Stell dein Handy seitlich auf (etwa auf Schulterhöhe) und filme <b>5 Aufnahmen</b> auf die T20. Schau dir das Video an: Startet die Hand bei allen 15 Darts am selben Punkt?</p>
<p>Wirf danach <b>10 Aufnahmen</b> mit bewusst festem Ansatzpunkt und zähle die Darts im 20er-Segment dieser 10 Aufnahmen.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Video-Check (von 30)' },
        ziel: { leicht: 10, normal: 13, schwer: 16 },
        tipp: 'Siehst du im Video, dass die Hand mal am Auge, mal an der Wange startet, wähle einen Punkt und lege ihn mit einem Wort fest, etwa „Auge“.',
        varianten: { leichter: 'Ohne Video: Partner schaut von der Seite und gibt nach jeder Aufnahme ein kurzes Zeichen.', schwerer: 'Video auch für die 10 Messaufnahmen und danach vergleichen.' } }
    ],
    challenge: { id: 't13-c', titel: 'Konstanz-Bucket', minuten: 8,
      wie: `<p><b>10 Aufnahmen</b> auf die T20, Punkte zählen. Für jede volle Aufnahme (alle 3 Darts im 20er-Segment) gibt es <b>20 Bonuspunkte</b>.</p>
<p>So zählt nicht nur die Höhe, sondern auch die Verlässlichkeit deiner Gruppe.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 2000 },
      medaillen: { bronze: 270, silber: 330, gold: 400 } },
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
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: 'Vergisst du Schritte, ist die Routine zu lang. Streiche den unwichtigsten Schritt, bis sie in fünf bis acht Sekunden passt.',
        varianten: { leichter: '10 Aufnahmen, Zettel bleibt sichtbar.', schwerer: 'Nach Aufnahme 10 den Zettel umdrehen und auswendig weiterwerfen.' } },
      { id: 't14-d2', titel: 'Laut gesprochen', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Sprich jeden Schritt deiner Routine halblaut aus, etwa „Fuß, aus, T20, Punkt, wirf“. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>.</p>
<p>Lautes Sprechen macht sichtbar, ob die Reihenfolge wirklich jedes Mal gleich ist.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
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
        ziel: { leicht: 560, normal: 650, schwer: 760 },
        tipp: 'Wirst du mit Musik schneller, passt du dich dem Takt an. Bleib bei deinem eigenen Tempo, nicht beim Takt des Liedes.',
        varianten: { leichter: 'Leise Hintergrundmusik statt Fernseher.', schwerer: 'Jemand redet dich während der Aufnahmen an, ohne dich zu berühren.' } },
      { id: 't14-d6', titel: 'Reset-Drill', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Nach jeder Aufnahme unter 40 Punkten führst du bewusst den 3-R-Reset aus: Lage benennen, lang ausatmen, Routine von vorn. Zähle alle Aufnahmen mit <b>40 oder mehr</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Folgen schwache Aufnahmen meist direkt aufeinander, ist der Reset zu kurz. Tritt dabei einen halben Schritt von der Linie zurück.',
        varianten: { leichter: 'Reset nach jeder Aufnahme unter 26.', schwerer: 'Reset nach jeder Aufnahme unter 60, Zählung ab 60 Punkten.' } },
      { id: 't14-d7', titel: 'Kurzroutine beim Zielwechsel', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b>: Dart 1 auf die große 20, Dart 2 auf die große 19, Dart 3 auf die große 18. Vor jedem Dart die Kurzroutine „Ziel ansagen, Punkt, Wurf, halten“. Zähle alle Darts im richtigen Segment.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im jeweils richtigen Segment (von 60)' },
        ziel: { leicht: 20, normal: 25, schwer: 30 },
        tipp: 'Leidet vor allem die 18, drehst du nach der 19 nicht vollständig zurück. Ziel ansagen, Blick ganz neu setzen.',
        varianten: { leichter: 'Zwei Darts auf dieselbe Zahl, erst der dritte wechselt.', schwerer: 'Triples statt große Singles, gezählt wird weiterhin das Segment.' } }
    ],
    challenge: { id: 't14-c', titel: 'Routine-Dutzend', minuten: 8,
      wie: `<p><b>12 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Gesamtpunkte zählen.</p>
<p>Strenge Regel: Hast du die Routine vor einer Aufnahme ausgelassen oder abgekürzt, zählt diese Aufnahme <b>0 Punkte</b>. Sei ehrlich zu dir.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 330, silber: 390, gold: 460 } },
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
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Kommt die schwache Aufnahme fast immer direkt nach einer schwachen, ist dein Reset zu kurz. Einen halben Schritt zurücktreten und neu ansetzen.',
        varianten: { leichter: 'Schwelle 30 statt 40.', schwerer: 'Schwelle 45; eine Aufnahme unter 26 löscht eine bereits gezählte.' } },
      { id: 't15-d3', titel: 'Virtueller Gegner 41+', minuten: 12, prio: 2,
        wie: `<p>Du spielst gegen einen unsichtbaren Gegner bis 10 Punkte. Wirf Aufnahmen auf die T20: Jede Aufnahme mit <b>41 oder mehr</b> bringt dir einen Punkt, jede darunter bringt ihm einen Punkt. Das Spiel endet, sobald einer 10 Punkte hat (höchstens 19 Aufnahmen).</p>
<p>Trage deine Punkte am Ende ein. 10 bedeutet: gewonnen.</p>`,
        eingabe: { typ: 'punkte', label: 'Deine Punkte bei Spielende (10 = gewonnen)', max: 10 },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Verlierst du mehrere Punkte am Stück, wirfst du nach Fehlern hastiger. Nach jedem Gegnerpunkt einmal bewusst ausatmen.',
        varianten: { leichter: 'Schwelle 30 statt 41.', schwerer: 'Schwelle 60. Gewinnst du zweimal hintereinander, erhöhe die Schwelle beim nächsten Mal um 10.' } },
      { id: 't15-d4', titel: 'Die 26er-Grenze', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 26 Punkten</b>, also mindestens so viel wie die berüchtigte 26 aus 20, 5 und 1.</p>
<p>Klingt leicht? Genau diese Aufnahmen kosten in echten Legs die meisten Darts.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 26+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 13, normal: 15, schwer: 17 },
        tipp: 'Kommen die 26er meist mit Darts links und rechts der 20, streust du seitlich. Kontrolliere, ob der Dart vor dem Gesicht in der Ziellinie startet.',
        varianten: { leichter: '15 Aufnahmen statt 20, Ziele um ein Viertel senken.', schwerer: 'Grenze auf 40 Punkte anheben.' } },
      { id: 't15-d5', titel: 'Konstanz-Serie', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Notiere nach jeder Aufnahme, ob sie <b>40 oder mehr</b> hatte. Am Ende zählst du deine <b>längste Serie</b> von Aufnahmen hintereinander mit 40+.</p>
<p>Serien sind härter als Summen, weil jeder Ausrutscher die Zählung auf null setzt.</p>`,
        eingabe: { typ: 'punkte', label: 'Längste Serie mit 40+ hintereinander', max: 20 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Reißt die Serie immer nach drei oder vier Aufnahmen, denkst du an die Serie statt an den nächsten Dart. Nur die aktuelle Aufnahme zählt.',
        varianten: { leichter: 'Serie mit 30+ zählen.', schwerer: 'Serie mit 50+ zählen.' } },
      { id: 't15-d6', titel: 'Nur der dritte Dart', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird ausschließlich der <b>dritte Dart</b> jeder Aufnahme: Steckt er im 20er-Segment, gibt es einen Treffer.</p>
<p>Vor dem dritten Dart bewusst die freie Hand in die gleiche Position bringen wie vor dem ersten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Dritte Darts im 20er-Segment (von 20)' },
        ziel: { leicht: 7, normal: 9, schwer: 11 },
        tipp: 'Fällt der dritte Dart oft tief, ist der Arm vom Halten schwer oder du wirfst hastig. Gleicher Takt wie bei Dart eins.',
        varianten: { leichter: 'Ein vierter Dart in der freien Hand als Gewicht.', schwerer: 'Der dritte Dart zählt nur, wenn auch die ersten beiden im Segment stecken.' } },
      { id: 't15-d7', titel: '100 Darts auf die 20', minuten: 20, prio: 3,
        wie: `<p>Der Klassiker unter den Scoring-Drills: <b>100 Darts</b> (33 Aufnahmen plus ein einzelner Dart) auf die T20. Wertung: Single 20 = 1, Double 20 = 2, Triple 20 = 3 Punkte, alles andere 0.</p>
<p>Ratgeber nennen 70 bis 80 Punkte als Startziel für „Anfänger“, meinen damit aber Spieler mit etwas Spielpraxis. Für dich sind in Stufe 2 rund 50 bis 65 Punkte ein guter Wert. Nach 50 Darts eine kurze Pause von einer Minute.</p>`,
        eingabe: { typ: 'punkte', label: 'Gewichtete Punkte nach 100 Darts', max: 300 },
        ziel: { leicht: 48, normal: 58, schwer: 68 },
        tipp: 'Sinkt die Trefferzahl in der zweiten Hälfte deutlich, ermüdet dein Griff. Griffdruck lockern und die Pause wirklich nehmen.',
        varianten: { leichter: '60 Darts, Ziele um 40 Prozent senken.', schwerer: 'Auf die 19 statt die 20; danach beide Werte vergleichen.' } }
    ],
    challenge: { id: 't15-c', titel: '15er-Scoring', minuten: 10,
      wie: `<p><b>15 Aufnahmen</b> auf die T20, Gesamtpunkte zählen. Kein Wechsel auf die 19 erlaubt. Vor jeder Aufnahme die volle Routine.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
      medaillen: { bronze: 450, silber: 530, gold: 620 } },
    reflexion: 'Wie viele Aufnahmen unter 40 hattest du heute, und gab es ein Muster, wann sie aufgetreten sind? War der dritte Dart dein schwächster?',
    hausaufgabe: 'Rechne für deine 15 Aufnahmen aus der Challenge den Average aus (Punkte geteilt durch 15). Rechne dann, wie hoch er gewesen wäre, wenn deine drei schwächsten Aufnahmen je 45 Punkte gehabt hätten. Der Unterschied zeigt dir, was Ausreißer kosten.'
  },
  {
    tag: 16, stufe: 2, titel: 'Doubles Around the Clock', fokus: 'doppel', minuten: 45, test: false,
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
      { id: 't16-d1', titel: 'Oben und unten', minuten: 12, prio: 1,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> im Wechsel: eine Aufnahme auf die D20, eine auf die D3. Zähle alle Doppeltreffer.</p>
<p>Notiere nebenbei mit kleinen Strichen, ob deine Fehlwürfe eher zu hoch oder zu tief waren. Das ist bei diesen beiden Doppeln der entscheidende Fehler.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Treffer auf D20 und D3 (von 60)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Fallen die Darts bei der D3 zu tief aus dem Board, beschleunigst du nicht durch. Auch bei unteren Zielen voll ausstrecken.',
        varianten: { leichter: 'Zähle auch Darts im großen Single-Feld direkt unter bzw. über dem Doppel.', schwerer: 'Eine Aufnahme ohne Treffer kostet einen schon gezählten Treffer.' } },
      { id: 't16-d2', titel: 'Seitliche Doppel', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> im Wechsel auf die D6 (rechts) und die D11 (links). Zähle alle Doppeltreffer.</p>
<p>Vergleiche danach mit den Werten von D20 und D3. Welche Richtung liegt dir mehr?</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D6 und D11 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen bei der D11 viele Darts nach innen in die Single, dreht dein Handgelenk beim Release ein. Hand gerade durchziehen.',
        varianten: { leichter: 'Nur D6 oder nur D11, je nachdem, welches dir besser liegt.', schwerer: 'Dazu D14 und D13, also vier seitliche Doppel im Wechsel.' } },
      { id: 't16-d3', titel: 'Doppel-Rundgang mit 3 Darts', minuten: 14, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf D1, D2, D3 bis D20 und zum Schluss 3 Darts aufs Bullseye. Es geht immer weiter, auch ohne Treffer. Das sind genau 63 Darts.</p>
<p>Notiere für jedes Doppel die Treffer. Daraus ermittelst du deine Top 3 und Flop 3.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppeltreffer im Rundgang (von 63)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Leidet die zweite Hälfte des Rundgangs, lässt deine Konzentration nach. Nach D10 eine kurze Pause und dann mit voller Routine weiter.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld knapp außen verfehlen.', schwerer: 'Rückwärts von D20 nach D1 und nur der erste Dart jeder Aufnahme zählt doppelt.' } },
      { id: 't16-d4', titel: 'Rote Doppel', minuten: 8, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf die roten Doppel eines Standardboards: D20, D18, D13, D10, D2, D3, D7, D8, D14 und D12. Das sind 30 Darts. Zähle alle Treffer.</p>
<p>Prüfe an deinem Board kurz, ob die Farben übereinstimmen. Die Reihenfolge führt dich einmal rund um das Board.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf den roten Doppeln (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Stimmen die Treffer oben, aber nicht unten, ist dein Wurfwinkel bei tiefen Zielen anders. Unteren Ansatzpunkt prüfen, Bewegung gleich lassen.',
        varianten: { leichter: 'Nur die fünf oberen roten Doppel, je 6 Darts.', schwerer: 'Danach die grünen Doppel und beide Werte vergleichen.' } },
      { id: 't16-d5', titel: 'Lieblingsdoppel und Nachbarn', minuten: 10, prio: 3,
        wie: `<p><b>45 Darts</b>: 15 auf die D16, dann 15 auf die D8 und 15 auf die D7. D8 und D7 sind die beiden Nachbarn der 16. Zähle alle Doppeltreffer.</p>
<p>Wer ein anderes Lieblingsdoppel hat, nimmt dieses und seine beiden Nachbarn.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppeltreffer auf D16, D8 und D7 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Landen die Darts bei der D16 oft in der 8 oder 7, richtest du nur den Arm aus statt den Oberkörper. Schulter in die Ziellinie drehen.',
        varianten: { leichter: '30 Darts nur auf D16.', schwerer: 'Pro Aufnahme ein Dart auf jedes der drei Doppel.' } },
      { id: 't16-d6', titel: 'Startroutine 15/15/15', minuten: 10, prio: 3,
        wie: `<p>Ein Drill, wie ihn auch Profis zum Start einer Einheit nutzen: <b>15 Darts</b> auf die D16, <b>15 Darts</b> auf die D20 und <b>15 Darts</b> aufs Bullseye (50). Zähle alle Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16, D20 und Bullseye (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leidet das Bull am meisten, schaust du aufs ganze Zentrum statt auf einen Punkt. Den Blick auf die Mitte des Bullseye einrasten.',
        varianten: { leichter: 'Beim Bull zählt auch das Single-Bull (25).', schwerer: 'Nur der erste Dart jeder Aufnahme zählt doppelt.' } },
      { id: 't16-d7', titel: 'Flop-Doppel gezielt', minuten: 10, prio: 3,
        wie: `<p>Nimm dein schwächstes Doppel aus dem Rundgang (bei Gleichstand das höhere). Wirf <b>15 Aufnahmen (45 Darts)</b> darauf und zähle die Treffer.</p>
<p>Notiere nach jeder Aufnahme in einem Wort, wo die Fehlwürfe lagen: innen, außen, links oder rechts.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dem Flop-Doppel (von 45)' },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Liegen fast alle Fehlwürfe auf derselben Seite, ist es ein Ausrichtungsfehler. Stand wenige Zentimeter verschieben statt den Arm zu verdrehen.',
        varianten: { leichter: 'Zähle auch Darts, die das Doppelfeld berühren und im Draht stecken bleiben.', schwerer: 'Zwei Flop-Doppel im Wechsel, Aufnahme für Aufnahme.' } }
    ],
    challenge: { id: 't16-c', titel: 'Doubles Around the Clock – 60 Darts', minuten: 12,
      wie: `<p>Doubles Around the Clock ab D1: Erst wenn das aktuelle Doppel getroffen ist, geht es weiter zum nächsten. Du hast <b>genau 60 Darts</b> (20 Aufnahmen).</p>
<p>Eingetragen wird die höchste Zahl, deren Doppel du getroffen hast. Hast du zum Beispiel D1 bis D5 geschafft, trägst du 5 ein. Alle 20 geschafft: 20.</p>`,
      eingabe: { typ: 'punkte', label: 'Höchstes getroffenes Doppel nach 60 Darts (0–20)', max: 20 },
      medaillen: { bronze: 3, silber: 5, gold: 8 } },
    reflexion: 'Welche Doppel fallen dir leicht, welche schwer? Notiere deine Top 3 und Flop 3. Liegen deine Fehlwürfe eher innen oder eher außen?',
    hausaufgabe: 'Schau dir ein Board (oder ein Foto davon) an und präge dir die Reihenfolge der Zahlen am Rand ein: 20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5. Sag sie zweimal auswendig auf. Wer die Nachbarn kennt, versteht seine Fehlwürfe sofort.'
  },
  {
    tag: 17, stufe: 2, titel: 'Umschalten: T20 oder T19?', fokus: 'scoring', minuten: 45, test: false,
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
      { id: 't17-d1', titel: 'Wechsel-Drill', minuten: 10, prio: 1,
        wie: `<p><b>15 Aufnahmen</b>: Die ersten beiden Darts immer auf die T20, der dritte Dart immer auf die T19, egal ob blockiert oder nicht. So trainierst du den Winkelwechsel ganz gezielt.</p>
<p>Zähle, wie oft der dritte Dart im 19er-Segment steckt.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Dritter Dart im 19er-Segment (von 15)' },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Landet der dritte Dart oft in der 7, zeigt deine Schulter noch zur 20. Vor dem Wechsel Oberkörper bewusst neu ausrichten.',
        varianten: { leichter: 'Erst Dart drei auf die große 19 statt auf die Triple, das Segment zählt.', schwerer: 'Nur Darts in der Single 19 oberhalb der Triple oder in der T19 zählen.' } },
      { id: 't17-d2', titel: '19er-Scoring', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen</b> nur auf die T19, Gesamtpunkte zählen. Ziel ist, dass sich die 19 genauso vertraut anfühlt wie die 20.</p>
<p>Vergleiche das Ergebnis mit deinem 15er-Scoring auf die 20.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen auf die 19', max: 2565 },
        ziel: { leicht: 470, normal: 550, schwer: 640 },
        tipp: 'Landen die Darts oberhalb der T19 Richtung Bull, setzt du zu hoch an. Ansatzpunkt etwas absenken, Bewegung gleich lassen.',
        varianten: { leichter: '10 Aufnahmen, Ziele um ein Drittel senken.', schwerer: '20 Aufnahmen; Ziel: Average auf der 19 höchstens 3 Punkte unter dem auf der 20.' } },
      { id: 't17-d3', titel: 'Dreiecks-Wechsel 20, 19, 18', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b>: Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf die T18. Zähle jeden Dart, der im richtigen Segment steckt (Single, Double oder Triple der Zielzahl).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im jeweils richtigen Segment (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Leidet vor allem die 18, drehst du nach der 19 zu wenig zurück. Ziel ansagen und Blick komplett neu setzen.',
        varianten: { leichter: 'Nur 20 und 19 im Wechsel.', schwerer: 'Nur Darts in der Triple oder im inneren Single-Feld zählen.' } },
      { id: 't17-d4', titel: 'Münzwurf-Ansage', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen</b>. Vor jeder Aufnahme entscheidet eine Münze (oder eine Zufalls-App): Kopf = T20, Zahl = T19. Die ganze Aufnahme geht auf dieses Ziel. Gesamtpunkte zählen.</p>
<p>So übst du, das Ziel ohne Vorbereitung anzunehmen und die Routine trotzdem sauber auszuführen.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
        ziel: { leicht: 470, normal: 550, schwer: 640 },
        tipp: 'Wirst du nach einem Wechsel schlechter, startest du die Routine zu früh. Erst Ziel ansagen, dann Fuß, Atem, Punkt.',
        varianten: { leichter: 'Die Münze entscheidet nur alle zwei Aufnahmen.', schwerer: 'Die Münze entscheidet vor jedem einzelnen Dart.' } },
      { id: 't17-d5', titel: 'Blockade-Entscheidung', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Nach den ersten beiden Darts prüfst du aus der Wurfposition: Ist der Zielpunkt frei, geht Dart drei auf die T20, sonst auf die T19.</p>
<p>Zähle, wie oft der dritte Dart im gewählten Segment steckt. Notiere nebenbei, wie oft du gewechselt hast.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Dritter Dart im gewählten Segment (von 20)' },
        ziel: { leicht: 8, normal: 10, schwer: 12 },
        tipp: 'Zögerst du lange bei der Entscheidung, ist die Regel zu weich. Zielpunkt vollständig sichtbar? Ja oder nein, ohne Abwägen.',
        varianten: { leichter: 'Entscheidung schon nach dem ersten Dart treffen und dann zwei Darts auf das gewählte Ziel.', schwerer: 'Gezählt wird nur, wenn die gesamte Aufnahme 60+ Punkte hat.' } },
      { id: 't17-d6', titel: 'Volle Aufnahmen auf die 19', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T19. Gezählt wird jede Aufnahme, in der <b>alle drei Darts</b> im 19er-Segment stecken.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 19er-Segment (von 15)', max: 15 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fällt meist ein Dart in die 3 (rechts), drehst du beim Release das Handgelenk. Hand gerade auf der Linie zur 19 durchziehen.',
        varianten: { leichter: 'Aufnahmen mit mindestens 2 Darts im Segment zählen.', schwerer: 'Volle Aufnahme nur mit mindestens einer T19.' } },
      { id: 't17-d7', titel: 'Virtueller Gegner auf der 19', minuten: 12, prio: 3,
        wie: `<p>Wie das Spiel gegen den virtuellen Gegner, aber nur auf die T19: Jede Aufnahme mit <b>41 oder mehr</b> bringt dir einen Punkt, jede darunter dem Gegner. Wer zuerst 10 Punkte hat, gewinnt (höchstens 19 Aufnahmen).</p>`,
        eingabe: { typ: 'punkte', label: 'Deine Punkte bei Spielende (10 = gewonnen)', max: 10 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Kommen die Gegnerpunkte vor allem durch Darts in der 3 und 7, streust du seitlich. Prüfe, ob der Dart vor dem Gesicht in der Ziellinie startet.',
        varianten: { leichter: 'Schwelle 30.', schwerer: 'Schwelle 57, also mindestens eine Triple oder drei gute Singles.' } }
    ],
    challenge: { id: 't17-c', titel: 'Freie Entscheidung', minuten: 10,
      wie: `<p><b>12 Aufnahmen</b> Scoring. Jede Aufnahme beginnt auf der T20. Gewechselt wird auf die T19 nur bei echter Blockade, also wenn dein Zielpunkt nicht mehr frei sichtbar ist. Gesamtpunkte zählen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 400, silber: 460, gold: 530 } },
    reflexion: 'Wie oft hast du heute gewechselt? Hat sich der Wechsel nach einigen Aufnahmen natürlicher angefühlt? Liegt dir die 19 vielleicht sogar besser als die 20?',
    hausaufgabe: 'Notiere dir die drei Nachbarpaare: 20 zwischen 5 und 1, 19 zwischen 7 und 3, 18 zwischen 1 und 4. Überlege für jedes Paar, welcher Fehlwurf dich am meisten kostet. Das ist die Seite, auf die du bei diesem Ziel besonders achten musst.'
  },
  {
    tag: 18, stufe: 2, titel: 'Bob\'s 27', fokus: 'doppel', minuten: 45, test: false,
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
      { id: 't18-d1', titel: 'Bob\'s 27 light', minuten: 14, prio: 1,
        wie: `<p>Je <b>3 Darts</b> auf D1 bis D20 und dann 3 Darts aufs Bullseye, insgesamt 63 Darts. Das Spiel endet <b>nicht</b> bei null, du spielst immer alle 21 Runden.</p>
<p>Gezählt wird die Zahl der Runden, in denen du <b>mindestens einen Treffer</b> hattest. Notiere zusätzlich deinen Endstand nach den Regeln von Bob's 27, auch wenn er negativ ist.</p>`,
        eingabe: { typ: 'punkte', label: 'Runden mit mindestens einem Treffer (von 21)', max: 21 },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Bleiben die Treffer vor allem in der zweiten Hälfte aus, lässt deine Konzentration nach. Nach D10 eine kurze Pause einlegen.',
        varianten: { leichter: 'Nur D1 bis D10 plus Bull, also 11 Runden.', schwerer: 'Gezählt werden Runden mit mindestens zwei Treffern.' } },
      { id: 't18-d2', titel: 'Lieblingsdoppel sichern', minuten: 12, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16 oder dein Lieblingsdoppel aus dem Doppel-Rundgang. Zähle die Treffer. So sammelst du Selbstvertrauen für die Challenge.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dem Lieblingsdoppel (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen alle Fehlwürfe nach innen, zielst du zu vorsichtig. Die Mitte des Doppelfeldes anvisieren.',
        varianten: { leichter: '30 Darts.', schwerer: 'Ein Treffer zählt nur, wenn er mit dem ersten oder zweiten Dart der Aufnahme fällt.' } },
      { id: 't18-d3', titel: 'Die kleinen Doppel D1 bis D5', minuten: 8, prio: 2,
        wie: `<p>Je <b>6 Darts</b> (2 Aufnahmen) auf D1, D2, D3, D4 und D5, insgesamt 30 Darts. Zähle alle Treffer.</p>
<p>Genau diese Doppel entscheiden in Stufe 2, wie weit du bei Bob's 27 kommst.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf D1 bis D5 (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Gehen die Darts bei D1 und D5 in die 20, zieht dich die Gewohnheit zum Hauptziel. Ziel ansagen und Oberkörper bewusst ausrichten.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp am Doppel vorbeigehen.', schwerer: 'Rückwärts von D5 nach D1 und danach noch einmal vorwärts, 60 Darts.' } },
      { id: 't18-d4', titel: 'Bob\'s 27 mit Kursdoppeln', minuten: 10, prio: 2,
        wie: `<p>Eine kurze Variante: Je <b>3 Darts</b> auf D20, D16, D10 und D8, und das dreimal hintereinander, insgesamt 36 Darts. Zähle alle Treffer.</p>
<p>Diese vier Doppel sind die, auf denen du in den nächsten Wochen die meisten Legs beendest.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Treffer auf D20, D16, D10, D8 (von 36)' },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Leidet die D10 (rechts) am meisten, steht dein Arm bei seitlichen Zielen nicht auf der Linie. Schulter mitdrehen.',
        varianten: { leichter: 'Nur D20 und D16, je 18 Darts.', schwerer: 'Mit Punktestand nach Bob-Regeln ab 27; bei 0 oder darunter ist der Drill beendet und du trägst die bis dahin erzielten Treffer ein.' } },
      { id: 't18-d5', titel: 'Die zweite Hälfte: D6 bis D20', minuten: 10, prio: 3,
        wie: `<p>Je <b>3 Darts</b> auf D6, D7, D8 bis D20, insgesamt 45 Darts. Zähle alle Treffer.</p>
<p>Diese Runden erreichst du bei Bob's 27 bald regelmäßig. Hier wird es teurer: D10 kostet schon 20 Punkte, D20 sogar 40.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D6 bis D20 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leiden die Doppel unten links (D7, D16, D8), dreht sich dein Körper nicht weit genug. Füße bleiben, Oberkörper richtet sich aus.',
        varianten: { leichter: 'Nur die geraden Doppel D6 bis D20, je 6 Darts.', schwerer: 'Rückwärts von D20 nach D6, und eine Runde ohne Treffer löscht einen schon gezählten Treffer.' } },
      { id: 't18-d6', titel: 'Fünf Leben auf D8', minuten: 10, prio: 3,
        wie: `<p>Du hast <b>5 Leben</b>. Wirf Aufnahmen auf die D8. Jede Aufnahme ohne Treffer kostet ein Leben. Zähle alle Treffer, bis das letzte Leben weg ist (höchstens 20 Aufnahmen).</p>
<p>So entsteht Druck wie in Bob's 27, nur auf einem einzigen Doppel.</p>`,
        eingabe: { typ: 'punkte', label: 'Treffer auf D8, bis alle Leben weg sind', max: 60 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Wirst du nach jedem verlorenen Leben schneller, greift dein Reset nicht. Nach jedem Lebensverlust einen Schritt zurück und neu ansetzen.',
        varianten: { leichter: '7 Leben.', schwerer: '3 Leben.' } },
      { id: 't18-d7', titel: 'Die Bull-Runde', minuten: 10, prio: 3,
        wie: `<p>Die letzte Runde von Bob's 27 ist das Bull. Wirf <b>15 Aufnahmen (45 Darts)</b> auf das Bull und zähle jeden Dart im Single-Bull (25) oder Bullseye (50).</p>
<p>Zum Vergleich: Ein Ratgeber nennt für 30 Darts nur aufs Bullseye etwa 1 Treffer für Anfänger und 2 für Kneipenspieler. Hier zählt der ganze Bull-Bereich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im Bull, 25 oder 50 (von 45)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Fallen die Darts vor allem unter das Bull, sackt dein Ellenbogen ab. Hand nach dem Wurf zum Ziel zeigen lassen.',
        varianten: { leichter: '30 Darts, Ziele um ein Drittel senken.', schwerer: 'Nur das Bullseye (50) zählt.' } }
    ],
    challenge: { id: 't18-c', titel: 'Bob\'s 27', minuten: 10,
      wie: `<p>Eine komplette Partie <b>Bob's 27</b> nach den Regeln aus der Lektion: Start 27, D1 bis D20 und Bullseye, Ende bei 0 oder darunter.</p>
<p>Trage die Runde ein, in der das Spiel endete: D1 = 1 bis D20 = 20, Bull-Runde = 21. Hast du alles überstanden, trägst du 22 ein und notierst deine Endpunktzahl als neuen Vergleichswert.</p>`,
      eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
      medaillen: { bronze: 6, silber: 8, gold: 11 } },
    reflexion: 'In welcher Runde warst du am nervösesten? Hast du deine Routine bei niedrigem Punktestand durchgezogen oder verkürzt?',
    hausaufgabe: 'Rechne einmal auf Papier: Welche Treffer hättest du in deinem heutigen Spiel zusätzlich gebraucht, um die D10 zu erreichen? Diese kleine Rechnung zeigt dir, wie viel ein einzelner früher Treffer wert ist.'
  },
  {
    tag: 19, stufe: 2, titel: 'Die Doppel-Kette: D16, D8, D4', fokus: 'checkout', minuten: 45, test: false,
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
      { id: 't19-d1', titel: 'Die 32er-Kette', minuten: 12, prio: 1,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts. Jeder Durchgang startet bei <b>32 Rest</b>. Echte Regeln: Double Out, ein Bust beendet den Durchgang sofort. Fällt ein Dart in die Single 16, geht es auf der D8 weiter, und so fort.</p>
<p>Zähle die Durchgänge, in denen du auscheckst.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 32 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirfst du nach einer Single 16 noch einmal auf die D16, rechnest du nicht neu. Neuen Rest laut sagen, bevor du ansetzt.',
        varianten: { leichter: 'Jeder Durchgang hat 6 Darts statt 3.', schwerer: 'Ein Checkout zählt nur mit dem ersten oder zweiten Dart.' } },
      { id: 't19-d2', titel: 'Die 40er-Kette', minuten: 12, prio: 2,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts, Start jeweils bei <b>40 Rest</b>. Echte Regeln. Nach einer Single 20 geht es auf die D10, nach einer Single 10 auf die D5. Bleibt ein ungerader Rest, stellst du dir mit einer Single einen geraden.</p>
<p>Zähle die Checkouts und vergleiche mit der 32er-Kette.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 40 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen viele Darts in die 1 und lassen 39 Rest, ziehst du den Arm nach rechts (Rechtshänder). Ellenbogen auf der Linie halten.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Start bei 40, aber der erste Dart muss als Single 20 kommen, dann geht es auf die D10.' } },
      { id: 't19-d3', titel: 'Gerade Reste bis 40', minuten: 12, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>40, 36, 32, 24, 20, 16, 12, 8, 4, 2</b>. Danach die ganze Liste ein zweites Mal, also 20 Durchgänge. Echte Regeln: Fällt eine Single, spielst du mit dem neuen Rest weiter.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Bei 36 bleibt nach einer Single 18 die ungerade 9 übrig. Dann mit einer Single 1 auf 8 stellen und auf D4 gehen.',
        varianten: { leichter: 'Nur einmal durch die Liste, 10 Durchgänge.', schwerer: 'Reihenfolge zufällig, mit Zetteln aus einer Schüssel.' } },
      { id: 't19-d4', titel: 'Doubles Down', minuten: 12, prio: 2,
        wie: `<p>Je <b>3 Darts</b> auf die geraden Doppel von oben nach unten: D20, D18, D16 bis D2. Fällt ein Dart in die Single der Zielzahl, wechselst du für die restlichen Darts dieser Aufnahme auf die Hälfte (zum Beispiel von D20 auf D10). Danach geht es mit dem nächsten Doppel der Liste weiter. Spiele die Liste <b>zweimal</b> durch, also 20 Aufnahmen.</p>
<p>Zähle alle Doppeltreffer (höchstens einer pro Aufnahme).</p>`,
        eingabe: { typ: 'punkte', label: 'Doppeltreffer in 20 Aufnahmen', max: 20 },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Vergisst du nach einer Single den Wechsel, rechnest du nicht mit. Nach jedem Dart kurz den neuen Rest sagen.',
        varianten: { leichter: 'Nur D20, D16, D12 und D8, je drei Aufnahmen.', schwerer: 'Ein Treffer zählt nur mit dem ersten oder zweiten Dart der Aufnahme.' } },
      { id: 't19-d5', titel: 'Wechsel-Doppel 16, 8, 4', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b>: Dart 1 auf die D16, Dart 2 auf die D8, Dart 3 auf die D4. Das ist genau die Kette, die du im Spiel nach Fehlwürfen nach innen brauchst. Zähle alle Doppeltreffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppeltreffer auf D16, D8 und D4 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Leidet die D4 (oben rechts) am meisten, ist der Wechsel von unten links nach oben rechts zu hastig. Ziel ansagen, Oberkörper neu ausrichten.',
        varianten: { leichter: 'Jede Aufnahme nur auf ein Doppel, im Wechsel 16, 8, 4.', schwerer: 'Dazu die Kette 20, 10, 5 als zweite Runde mit 15 Aufnahmen.' } },
      { id: 't19-d6', titel: 'D8: das erste Ausweichdoppel', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D8. Zähle alle Treffer. Die D8 ist das Doppel, auf dem du nach einer Single 16 landest. Je vertrauter sie dir ist, desto weniger schreckt dich ein Fehlwurf auf der D16.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D8 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen die Darts oft in die 11 oder 16, richtest du dich zu ungenau aus. Den Blick auf die Mitte des Doppelfeldes einrasten.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp vorbeigehen.', schwerer: 'Jede Aufnahme beginnt mit einem Dart auf die D16, die beiden anderen gehen auf die D8.' } },
      { id: 't19-d7', titel: 'Die Notausgänge D4 und D2', minuten: 8, prio: 3,
        wie: `<p><b>30 Darts</b>: 15 auf die D4, dann 15 auf die D2. Zähle alle Treffer. Mit diesen kleinen Doppeln endet die 32er-Kette, und genau dort stehen viele Spieler am Ende eines zähen Legs.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf D4 und D2 (von 30)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Gehen bei der D2 (unten rechts) viele Darts zu tief, bremst du den Wurf ab. Auch kleine Doppel mit vollem Follow-through.',
        varianten: { leichter: 'Zähle auch Darts im Single-Feld direkt innen am Doppel.', schwerer: 'Dazu 15 Darts auf die D1.' } }
    ],
    challenge: { id: 't19-c', titel: 'Kettenreaktion', minuten: 10,
      wie: `<p><b>12 Durchgänge</b> à 3 Darts, abwechselnd mit Start bei <b>40</b> und bei <b>32</b>. Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
      eingabe: { typ: 'punkte', label: 'Checkouts aus 12 Durchgängen', max: 12 },
      medaillen: { bronze: 1, silber: 2, gold: 4 } },
    reflexion: 'Hast du heute nach jedem Dart neu gerechnet? Wie viele Durchgänge hast du durch Rechenfehler verloren? Liegt dir die 40er- oder die 32er-Kette mehr?',
    hausaufgabe: 'Schreib dir die beiden Ketten auf einen Zettel: 40, 20, 10, 5 und 32, 16, 8, 4, 2. Lass dir von jemandem gerade Zahlen bis 40 nennen und sag sofort das passende Doppel. Zehn Zahlen ohne Zögern sind das Ziel.'
  },
  {
    tag: 20, stufe: 2, titel: 'Tempo und Pausen', fokus: 'rhythmus', minuten: 45, test: false,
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
      { id: 't20-d1', titel: 'Tempo-Leiter', minuten: 12, prio: 1,
        wie: `<p>Drei Blöcke à <b>5 Aufnahmen</b> auf die T20: Block 1 bewusst langsam, Block 2 bewusst zügig, Block 3 in deinem natürlichen Tempo. Zähle in jedem Block die Darts im 20er-Segment und notiere sie getrennt.</p>
<p>Eingetragen wird die Summe aller 45 Darts. Die Blockwerte zeigen dir, welches Tempo dir liegt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment, alle drei Blöcke (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Ist der langsame Block der schlechteste, verkrampfst du beim Zielen. Dein Tempo liegt dann eher im zügigen Bereich.',
        varianten: { leichter: 'Nur zwei Blöcke: langsam und natürlich.', schwerer: 'Vier Blöcke, zusätzlich „sehr zügig“, und jeden Block mit Video prüfen.' } },
      { id: 't20-d2', titel: 'Metronom-Session', minuten: 10, prio: 2,
        wie: `<p>Stell ein Metronom (App) auf einen ruhigen Takt, etwa einen Schlag alle vier bis fünf Sekunden. Wirf <b>15 Aufnahmen</b> auf die T20, jeden Dart auf einen Schlag. Zähle die Darts im 20er-Segment.</p>
<p>Der Takt ist ein Kurs-Vorschlag. Passe ihn an, bis er sich natürlich anfühlt.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment im Takt (von 45)' },
        ziel: { leicht: 17, normal: 20, schwer: 24 },
        tipp: 'Fühlst du dich vom Takt gehetzt, ist er zu schnell eingestellt. Lieber einen Schlag langsamer und dafür jeden Dart sauber.',
        varianten: { leichter: 'Nur der erste Dart jeder Aufnahme im Takt, die anderen frei.', schwerer: 'Takt um eine Sekunde verkürzen, ohne dass die Gruppe breiter wird.' } },
      { id: 't20-d3', titel: 'Mikropause', minuten: 12, prio: 2,
        wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die T20. Nach jedem Dart, der nicht im 20er-Segment steckt: ein bewusstes Ausatmen, bevor du den nächsten Dart ansetzt. Zähle die Darts im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 24, normal: 28, schwer: 33 },
        tipp: 'Vergisst du die Mikropause gerade nach zwei Fehlwürfen hintereinander, ist der Frust schneller als die Gewohnheit. Das Ausatmen hörbar machen.',
        varianten: { leichter: 'Mikropause nur nach Darts in der 1 oder 5.', schwerer: 'Nach jeder Aufnahme unter 40 zusätzlich eine Reset-Pause mit Atem-Anker.' } },
      { id: 't20-d4', titel: 'Doppel im Takt', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D20. Halte bewusst dasselbe Tempo wie bei der T20: Zielzeit zwei bis drei Sekunden, nicht länger. Zähle die Doppeltreffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D20 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Zögerst du auf dem Doppel länger als auf der Triple, baut sich Spannung auf. Gleicher Takt, gleiche Kurzroutine.',
        varianten: { leichter: 'Zähle auch Darts im äußeren Single-Feld der 20 direkt unter dem Doppel.', schwerer: 'D16 statt D20, gleicher Takt.' } },
      { id: 't20-d5', titel: 'Die freie Hand', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Leg vorher fest, wo deine freie Hand ist, etwa locker vor dem Bauch. Vor dem dritten Dart prüfst du bewusst, ob sie noch dort ist. Gezählt werden nur die <b>dritten Darts</b> im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Dritte Darts im 20er-Segment (von 15)' },
        ziel: { leicht: 6, normal: 7, schwer: 9 },
        tipp: 'Wird der dritte Dart trotz ruhiger Hand schlechter, liegt es eher am Tempo. Vor Dart drei genauso lange zielen wie vor Dart eins.',
        varianten: { leichter: 'Einen vierten Dart als Gewicht in der freien Hand behalten.', schwerer: 'Der dritte Dart zählt nur in der Triple oder im Single-Feld oberhalb der Triple.' } },
      { id: 't20-d6', titel: 'Musik-Drill', minuten: 12, prio: 3,
        wie: `<p>Such dir Musik, deren Tempo zu deinem Wurftempo passt. Wirf <b>20 Aufnahmen</b> auf die T20 und zähle die Gesamtpunkte. Vergleiche danach mit einem ähnlichen Block ohne Musik aus den letzten Tagen.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen mit Musik', max: 3600 },
        ziel: { leicht: 640, normal: 740, schwer: 850 },
        tipp: 'Wirst du mit Musik hektisch, ist das Lied zu schnell. Ruhiger wählen oder den Takt nur im Kopf abspielen.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Musik mit wechselndem Tempo, du bleibst trotzdem in deinem Takt.' } },
      { id: 't20-d7', titel: 'Ermüdungs-Check', minuten: 8, prio: 3,
        wie: `<p>Am Ende deiner heutigen Einheit wirfst du noch einmal <b>5 Aufnahmen</b> auf die T20 und zählst die Punkte. Vergleiche sie mit den 5 Aufnahmen vom Aufwärmen. Wirf danach noch <b>10 lockere Aufnahmen</b> auf dein Lieblingsdoppel zum Ausklang.</p>
<p>Abhaken, wenn beide Werte notiert und verglichen sind.</p>`,
        eingabe: { typ: 'erledigt', label: 'Anfang und Ende verglichen und notiert' },
        tipp: 'Liegt der Endwert deutlich unter dem Anfang, plane die nächste Einheit kürzer oder mit einer zusätzlichen Pause.',
        varianten: { leichter: 'Nur 3 Aufnahmen am Anfang und am Ende.', schwerer: 'Zusätzlich einen Block in der Mitte, um den Verlauf zu sehen.' } }
    ],
    challenge: { id: 't20-c', titel: 'Konzentrations-Block', minuten: 12,
      wie: `<p><b>20 Aufnahmen</b> auf die T20 am Stück, Gesamtpunkte zählen. Erlaubt ist genau <b>eine Reset-Pause</b> nach freier Wahl. Setze sie bewusst ein, etwa nach einer Serie schwacher Aufnahmen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
      medaillen: { bronze: 680, silber: 780, gold: 880 } },
    reflexion: 'Welches Tempo hat dir heute die engste Gruppe gebracht? Wann hast du deine Reset-Pause eingesetzt, und hat sie geholfen?',
    hausaufgabe: 'Übe den Atem-Anker dreimal am Tag für eine Minute, etwa vor dem Essen: vier Sekunden ein, sechs Sekunden aus. Je vertrauter er dir ist, desto schneller wirkt er am Board.'
  },
  {
    tag: 21, stufe: 2, titel: 'Checkouts bis 40: ungerade Reste', fokus: 'checkout', minuten: 45, test: false,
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
      { id: 't21-d1', titel: 'Setup-Präzision', minuten: 12, prio: 1,
        wie: `<p><b>45 Darts</b> als Setup-Würfe: je <b>9 Darts</b> (3 Aufnahmen) auf das große Single-Feld der 7, 5, 3, 1 und 15. Gezählt wird jeder Dart im richtigen Segment (Single, Double oder Triple, Hauptsache die Zahl stimmt).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Setup-Darts im richtigen Segment (von 45)' },
        ziel: { leicht: 20, normal: 24, schwer: 28 },
        tipp: 'Leiden die unteren Zahlen 7 und 3 am meisten, setzt du bei tiefen Zielen falsch an. Ansatzpunkt etwas absenken, Bewegung und Tempo gleich lassen.',
        varianten: { leichter: 'Nur 7, 5 und 3, je 9 Darts.', schwerer: 'Nur Darts im großen Single-Feld zählen, nicht Triple oder Double.' } },
      { id: 't21-d2', titel: 'Ungerade Reste', minuten: 12, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>39, 35, 31, 27, 25, 21, 17, 15, 11, 7</b>. Danach die Liste ein zweites Mal, also 20 Durchgänge. Echte Regeln: Double Out, Bust beendet den Durchgang. Sag vor jedem Durchgang den Weg an.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du viele Durchgänge schon beim Setup, ist der Dart zu hastig. Volle Routine auch für die Single.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Liste rückwärts und mit der 40er-Schule als Weg.' } },
      { id: 't21-d3', titel: 'Kopfrechnen am Board', minuten: 12, prio: 2,
        wie: `<p>Schreib die ungeraden Zahlen von 3 bis 39 auf Zettel und mische sie. Zieh <b>10 Zettel</b>. Für jede Zahl sagst du den Weg laut an, bevor du die Darts in die Hand nimmst, und wirfst dann einen Durchgang mit 3 Darts.</p>
<p>Abhaken, wenn du bei allen 10 Resten ohne Zögern einen gültigen Weg genannt hast.</p>`,
        eingabe: { typ: 'erledigt', label: '10 ungerade Reste mit Weg angesagt und geworfen' },
        tipp: 'Brauchst du bei Zahlen zwischen 17 und 31 lange, merk dir: minus 16, und die Single bleibt übrig.',
        varianten: { leichter: 'Die Tabelle aus der Vertiefung liegt sichtbar neben dir.', schwerer: '15 Zettel, und jeder Weg muss in höchstens drei Sekunden angesagt sein.' } },
      { id: 't21-d4', titel: 'Große Singles', minuten: 10, prio: 2,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b>: je 5 Aufnahmen auf das große Single-Feld der 19, der 17 und der 15. Zähle jeden Dart im richtigen Segment.</p>
<p>Diese drei Zahlen brauchst du oft als Setup, etwa bei 51 (19 und D16) oder 31 (15 und D8).</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im richtigen Segment (von 45)' },
        ziel: { leicht: 19, normal: 23, schwer: 27 },
        tipp: 'Leidet die 17 (unten rechts) am meisten, kippt dein Handgelenk bei tiefen Zielen. Hand gerade auf der Linie durchziehen.',
        varianten: { leichter: 'Nur 19 und 15.', schwerer: 'Pro Aufnahme ein Dart auf jede der drei Zahlen.' } },
      { id: 't21-d5', titel: 'Kleine Reste, große Fallen', minuten: 12, prio: 3,
        wie: `<p>Je ein Durchgang mit 3 Darts auf die Reste <b>9, 7, 5 und 3</b>, das Ganze viermal hintereinander, also 16 Durchgänge. Echte Regeln: Bei 3 Rest macht eine T1 oder D1 einen Bust, bei 7 Rest eine T3.</p>
<p>Zähle die gecheckten Durchgänge.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge (von 16)', max: 16 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Überwirfst du dich oft beim Setup, zielst du zu nah an Triple oder Doppel. Mitte des großen Single-Feldes anvisieren.',
        varianten: { leichter: 'Nur 9 und 7, je achtmal.', schwerer: 'Ein Checkout zählt nur, wenn der Setup-Dart beim ersten Versuch sitzt.' } },
      { id: 't21-d6', titel: 'Zielfelder D8 und D4', minuten: 10, prio: 3,
        wie: `<p><b>45 Darts</b>: 24 auf die D8 und 21 auf die D4, jeweils in ganzen Aufnahmen. Das sind die Doppel, auf denen die meisten ungeraden Reste unter 32 enden. Zähle alle Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D8 und D4 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen bei der D4 viele Darts in die 18 oder 13, drehst du nach der D8 nicht weit genug zurück. Neu ausrichten, Füße bleiben.',
        varianten: { leichter: 'Nur D8.', schwerer: 'Vor jeder Aufnahme zuerst einen Setup-Dart auf eine kleine Single, erst dann aufs Doppel.' } },
      { id: 't21-d7', titel: 'Around the Clock 1 bis 20', minuten: 10, prio: 3,
        wie: `<p>Around the Clock von <b>1 bis 20</b>: Jedes Feld der Zahl zählt, erst nach einem Treffer geht es weiter. Zähle alle Darts bis zum Treffer auf die 20 und notiere für jede Zahl, wie viele Darts du gebraucht hast.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1 bis 20' },
        ziel: { leicht: 60, normal: 50, schwer: 42 },
        tipp: 'Hängst du an den unteren Zahlen 3, 17, 19 fest, ist der Winkel ungewohnt. Ansatzpunkt tiefer, Bewegung gleich.',
        varianten: { leichter: 'Nur 1 bis 10.', schwerer: 'Nur das große Single-Feld zählt, Triple und Double nicht.' } }
    ],
    challenge: { id: 't21-c', titel: 'Checkout-Liste ungerade', minuten: 10,
      wie: `<p>Je ein Durchgang mit 3 Darts auf diese Reste: <b>37, 33, 29, 23, 19, 13, 11, 9, 5, 3</b>. Echte Regeln: Double Out, Bust beendet den Durchgang. Den Weg sagst du vorher an. Zähle die gecheckten Reste.</p>`,
      eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 10)', max: 10 },
      medaillen: { bronze: 1, silber: 2, gold: 3 } },
    reflexion: 'Bei welchen ungeraden Resten musstest du am längsten überlegen? Hast du den Setup-Dart mit voller Routine geworfen oder nebenbei?',
    hausaufgabe: 'Lerne die vier Bereiche der 16er-Schule: 33 bis 39 auf D16, 17 bis 31 auf D8, 9 bis 15 auf D4, 5 und 7 auf D2. Lass dir zehn ungerade Zahlen nennen und sag die Single und das Doppel sofort an.'
  },
  {
    tag: 22, stufe: 2, titel: 'Selbstanalyse: Dein Trefferbild lesen', fokus: 'mental', minuten: 45, test: false,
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
      { id: 't22-d1', titel: '30-Dart-Protokoll', minuten: 12, prio: 1,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf die T20. Notiere nach jedem Dart seine Lage: T (Treffer Triple), O, U, L, R oder Kombinationen wie UL. Zähle am Ende die Darts im 20er-Segment und bestimme dein häufigstes Fehlerbild.</p>
<p>Schreib das Fehlerbild in einem Wort auf. Es ist die Grundlage für alle weiteren Drills heute.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment beim Protokoll (von 30)' },
        ziel: { leicht: 12, normal: 14, schwer: 17 },
        tipp: 'Verlierst du beim Notieren den Rhythmus, notiere erst nach der Aufnahme alle drei Darts auf einmal.',
        varianten: { leichter: 'Nur oben, unten oder Treffer notieren.', schwerer: '45 Darts und zusätzlich jeden Dart im Segment nach innerer oder äußerer Hälfte notieren.' } },
      { id: 't22-d2', titel: 'Eine Korrektur', minuten: 12, prio: 2,
        wie: `<p>Wähle eine Korrektur passend zu deinem häufigsten Fehlerbild und formuliere sie in einem Satz. Wirf damit <b>15 Aufnahmen (45 Darts)</b> auf die T20. Zähle die Darts im 20er-Segment und vergleiche das Trefferbild mit dem Protokoll.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Korrektur (von 45)' },
        ziel: { leicht: 17, normal: 21, schwer: 25 },
        tipp: 'Wird es in den ersten Aufnahmen schlechter, ist das die normale Umbau-Delle. Erst nach allen 45 Darts urteilen.',
        varianten: { leichter: '10 Aufnahmen.', schwerer: 'Gleich danach 15 Aufnahmen ohne bewusste Korrektur, um zu sehen, ob sie schon automatisch läuft.' } },
      { id: 't22-d3', titel: 'Bull-Diagnose', minuten: 10, prio: 2,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf das Bull. Notiere nach jedem Dart die Lage (O, U, L, R oder Treffer). Am Bull ist jeder Fehler in jede Richtung gleich gut zu sehen. Zähle die Darts im Single-Bull oder Bullseye.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im Bull, 25 oder 50 (von 30)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Zeigt die Bull-Diagnose ein anderes Muster als die T20, prüfe deinen Ansatzpunkt. Bei tieferen Zielen setzt du ihn vielleicht anders an.',
        varianten: { leichter: '45 Darts.', schwerer: 'Nur das Bullseye zählt.' } },
      { id: 't22-d4', titel: 'Release aus kurzer Distanz', minuten: 8, prio: 2,
        wie: `<p>Stell dich etwa <b>1,2 bis 1,5 Meter</b> vor das Board und wirf <b>30 Darts</b> auf die T20. Achte nur auf das Flugbild: Fliegt der Dart gerade, ohne zu drehen oder zu eiern? Steckt er gerade im Board?</p>
<p>Abhaken, wenn du das Flugbild geprüft und dir notiert hast, ob dein Release sauber ist.</p>`,
        eingabe: { typ: 'erledigt', label: '30 Darts aus kurzer Distanz, Flugbild geprüft' },
        tipp: 'Eiert der Dart auch aus kurzer Distanz, lösen deine Finger nicht gleichzeitig. Griff prüfen, Finger nicht zu weit vorn am Dart.',
        varianten: { leichter: '15 Darts, dann 15 aus der normalen Distanz zum Vergleich.', schwerer: 'Mit Handy-Zeitlupe von der Seite filmen und den Release-Punkt bei 10 Würfen vergleichen.' } },
      { id: 't22-d5', titel: 'Video von der Seite', minuten: 10, prio: 3,
        wie: `<p>Filme <b>5 Aufnahmen</b> auf die T20 von der Seite, ruhig in Zeitlupe. Schau dir an: Wo startet die Hand? Bleibt der Ellenbogen ruhig? Zeigt die Hand nach dem Wurf zum Ziel? Leite eine Erkenntnis ab.</p>
<p>Wirf danach <b>10 Aufnahmen</b> mit genau dieser Erkenntnis im Kopf und zähle die Darts im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Video (von 30)' },
        ziel: { leicht: 12, normal: 14, schwer: 17 },
        tipp: 'Siehst du im Video zu viel auf einmal, konzentriere dich nur auf den Ellenbogen. Er ist die häufigste Quelle für Fehler.',
        varianten: { leichter: 'Ohne Video, ein Partner beobachtet nur den Ellenbogen.', schwerer: 'Zusätzlich von vorne filmen, um Seitenbewegungen zu sehen.' } },
      { id: 't22-d6', titel: 'Doppel-Diagnose', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die D16. Notiere bei jedem Fehlwurf: innen, außen, links oder rechts. Zähle die Treffer.</p>
<p>Vergleiche das Muster mit deiner T20-Diagnose. Ist es dasselbe? Dann ist es ein Fehler in deiner Bewegung. Ist es anders? Dann liegt es eher an der Ausrichtung auf dieses Doppel.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16 (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Liegen die Fehlwürfe bei der D16 vor allem in der 7, ist deine Schulter nicht ausgerichtet. Oberkörper minimal mitdrehen.',
        varianten: { leichter: 'D20 statt D16.', schwerer: 'Dein Flop-Doppel aus dem Doppel-Rundgang.' } },
      { id: 't22-d7', titel: 'Hinweis-Vergleich', minuten: 12, prio: 3,
        wie: `<p><b>20 Aufnahmen</b> auf die T20 in zwei Blöcken. Block A (10 Aufnahmen) mit einem Körper-Hinweis, etwa „lockerer Arm“. Block B (10 Aufnahmen) mit einem Ziel-Hinweis, etwa „Dart fliegt in die Mitte“. Zähle die Darts im 20er-Segment über beide Blöcke und notiere die Blockwerte getrennt.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment, beide Blöcke (von 60)' },
        ziel: { leicht: 23, normal: 27, schwer: 32 },
        tipp: 'Fühlt sich ein Hinweis verkrampft an, ist er zu lang. Höchstens zwei Wörter.',
        varianten: { leichter: 'Je 5 Aufnahmen pro Block.', schwerer: 'Drei Blöcke mit einem dritten Hinweis deiner Wahl.' } }
    ],
    challenge: { id: 't22-c', titel: 'Analyse-Bucket', minuten: 10,
      wie: `<p><b>12 Aufnahmen</b> auf die T20 mit deiner Korrektur des Tages und deiner Routine. Gesamtpunkte zählen. Vergleiche mit deinem Routine-Dutzend vom Anfang der Stufe.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 430, silber: 490, gold: 560 } },
    reflexion: 'Was ist dein häufigstes Fehlerbild, und welche Korrektur hast du getestet? Hat sie geholfen, oder brauchst du mehr Darts für ein Urteil?',
    hausaufgabe: 'Leg ein einfaches Trainingstagebuch an, auf Papier oder im Handy. Spalten: Datum, ein Messwert, häufigstes Fehlerbild, getestete Korrektur. Trag die heutigen Werte als erste Zeile ein.'
  },
  {
    tag: 23, stufe: 2, titel: 'Matchsimulation: 301 Double Out', fokus: 'match', minuten: 45, test: false,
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
      { id: 't23-d1', titel: 'Scoring-Phase', minuten: 10, prio: 1,
        wie: `<p>Starte bei 301 und wirf auf die T20 (T19 bei Blockade), bis du <b>60 oder weniger</b> Rest hast. Zähle die Darts. Mach das <b>zweimal</b> und addiere beide Werte.</p>
<p>Bleib beim Übergang streng: Sobald 60 oder weniger übrig sind, ist der Durchgang beendet, auch mitten in der Aufnahme.</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 301 bis Rest 60 oder weniger, zwei Durchgänge zusammen' },
        ziel: { leicht: 40, normal: 35, schwer: 30 },
        tipp: 'Brauchst du im zweiten Durchgang deutlich mehr, lässt deine Konzentration nach. Zwischen den Durchgängen kurz absetzen und die Routine neu starten.',
        varianten: { leichter: 'Ein Durchgang, Ziele halbieren.', schwerer: 'Drei Durchgänge, Ziele um die Hälfte erhöhen.' } },
      { id: 't23-d2', titel: 'Finish 41 bis 60', minuten: 14, prio: 2,
        wie: `<p>Je ein Durchgang mit 3 Darts auf jeden Rest von <b>41 bis 60</b>, also 20 Durchgänge. Sag vorher den Weg an (Single und Doppel). Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste von 41 bis 60 (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Verlierst du viele Durchgänge beim ersten Dart, wirfst du den Stellungswurf zu nah an die Triple. Großes Single-Feld anvisieren.',
        varianten: { leichter: 'Nur die geraden Reste 42 bis 60, mit 6 Darts pro Durchgang.', schwerer: 'In zufälliger Reihenfolge mit Zetteln aus einer Schüssel.' } },
      { id: 't23-d3', titel: 'Stellungswurf aufs Single-Feld', minuten: 8, prio: 2,
        wie: `<p><b>10 Aufnahmen (30 Darts)</b> als reine Stellungswürfe für die Reste 60, 56, 52 und 48: Dart für Dart wechselnd auf das große Single-Feld der 20, 16, 20 und 16. Gezählt wird jeder Dart, der als <b>Single</b> in der richtigen Zahl steckt. Triple und Double zählen nicht, denn bei 60 wäre die Triple ein Bust.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Singles in der richtigen Zahl (von 30)' },
        ziel: { leicht: 11, normal: 14, schwer: 17 },
        tipp: 'Rutschen viele Darts in die Triple 20, zielst du aus Gewohnheit zu tief. Den Blickpunkt bewusst auf die Mitte zwischen Triple- und Doppelring setzen.',
        varianten: { leichter: 'Nur auf die 20.', schwerer: 'Nur Darts im großen äußeren Single-Feld zählen, nicht im inneren.' } },
      { id: 't23-d4', titel: 'Halve-It Sprint', minuten: 8, prio: 2,
        wie: `<p>Kurs-Fassung des bekannten Halve-It: Du startest mit <b>40 Punkten</b>. Pro Ziel wirfst du eine Aufnahme. Die Ziele in dieser Reihenfolge: 20, 19, 18, 17, beliebiges Doppel, beliebiges Triple, Bull. Treffer im Ziel zählen ihren Wert (Single, Double und Triple der Zahl; beim Bull 25 oder 50). Triffst du ein Ziel mit keinem Dart, wird dein Gesamtstand <b>halbiert</b> (aufrunden).</p>`,
        eingabe: { typ: 'punkte', label: 'Endstand nach 7 Zielen' },
        ziel: { leicht: 40, normal: 60, schwer: 90 },
        tipp: 'Halbierst du meist beim Doppel oder Bull, gehst du dort zu vorsichtig ran. Gleiche Routine, gleiches Tempo wie bei der 20.',
        varianten: { leichter: 'Doppel und Triple dürfen auch als „beliebiges Feld der Zahl 20“ gewertet werden.', schwerer: 'Zweite Runde direkt hinterher, beide Endstände addieren.' } },
      { id: 't23-d5', titel: '301 gegen den Schatten', minuten: 12, prio: 3,
        wie: `<p>Ein Leg 301 Double Out gegen einen virtuellen Gegner, der nach <b>36 Darts</b> (12 Aufnahmen) checkt. Zähle deine Darts bis zum Checkout, Bust-Darts eingeschlossen. Schaffst du es in 36 oder weniger, hast du gewonnen.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
        ziel: { leicht: 45, normal: 38, schwer: 32 },
        tipp: 'Wirst du hektisch, wenn der Schatten näher rückt, ist die Routine zu kurz geworden. Gerade am Doppel die volle Routine.',
        varianten: { leichter: 'Der Schatten checkt nach 45 Darts.', schwerer: 'Der Schatten checkt nach 30 Darts.' } },
      { id: 't23-d6', titel: '501 Double Out', minuten: 14, prio: 3,
        wie: `<p>Ein komplettes Leg <b>501 Double Out</b>. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen. Notiere zusätzlich, wie viele Darts du ab 60 Rest gebraucht hast.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 501 Double Out' },
        ziel: { leicht: 54, normal: 45, schwer: 39 },
        tipp: 'Brauchst du ab 60 Rest mehr als die Hälfte der Darts des ganzen Legs, liegt deine größte Reserve am Doppel, nicht beim Scoring.',
        varianten: { leichter: 'Leg 401 statt 501.', schwerer: 'Zwei Legs, Summe der Darts eintragen und Ziele verdoppeln.' } },
      { id: 't23-d7', titel: 'Einwurf-Sequenz festlegen', minuten: 8, prio: 3,
        wie: `<p>Stell deine eigene Einwurf-Sequenz für Spieltage zusammen, höchstens fünf Minuten lang, mit Bull, T20 und zwei bis vier Doppeln. Schreib sie auf und wirf sie <b>zweimal</b> komplett durch.</p>
<p>Abhaken, wenn die Sequenz notiert ist und du sie zweimal geworfen hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Einwurf-Sequenz notiert und zweimal geworfen' },
        tipp: 'Ist die Sequenz länger als fünf Minuten, kürze sie. Vor einem Match fehlt oft die Zeit, und eine halbe Sequenz verunsichert mehr als keine.',
        varianten: { leichter: 'Die Beispiel-Sequenz aus der Lektion übernehmen.', schwerer: 'Nach jedem Durchgang die Treffer notieren, damit du an Spieltagen vergleichen kannst.' } }
    ],
    challenge: { id: 't23-c', titel: '301 Double Out', minuten: 12,
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b> mit allen Regeln aus der Lektion. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 42, silber: 36, gold: 30 } },
    reflexion: 'Wo hast du heute mehr Darts verloren: beim Scoring bis 60 oder ab 60 Rest? Hast du am Übergang bewusst umgeschaltet?',
    hausaufgabe: 'Lerne die Merkhilfe für 41 bis 60: „41 bis 52 minus 32, 53 bis 60 minus 40“. Lass dir zehn Zahlen aus diesem Bereich nennen und sag sofort Single und Doppel an.'
  },
  {
    tag: 24, stufe: 2, titel: 'Stufentest: Konstanz', fokus: 'test', minuten: 50, test: true,
    lektion: {
      html: `<p>Zwölf Trainingstage Konstanz liegen hinter dir. Zeit für eine ehrliche Bilanz. In dieser Stufe hast du dir eine Menge erarbeitet:</p>
<ul>
<li>eine <b>engere Gruppe</b> mit festem Ansatzpunkt, gleichem Tempo und gleichem Zielpunkt,</li>
<li>eine <b>eigene Pre-Shot-Routine</b> mit Schlüsselwort und dem 3-R-Reset für Fehlwürfe,</li>
<li><b>verlässliches Scoring</b> mit weniger Ausreißern nach unten und der T19 als Ausweichziel,</li>
<li>Erfahrung mit <b>allen Doppeln</b>, Doubles Around the Clock und Bob's 27,</li>
<li>die <b>Doppel-Kette</b>, Stellungswürfe für ungerade Reste und Wege von 41 bis 60,</li>
<li>dein eigenes <b>Tempo</b>, Pausen als Werkzeug und die Fähigkeit, dein Trefferbild selbst zu lesen,</li>
<li>und dein erstes komplettes Leg <b>301 Double Out</b> mit Zählung.</li>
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
<p><b>Ein Blick auf die Gewohnheitsforschung macht Mut:</b> In einer Studie des University College London brauchten Menschen im Mittel 66 Tage, bis eine neue tägliche Handlung weitgehend automatisch lief. Ein einzelner verpasster Tag schadete der Gewohnheitsbildung dabei kaum. Du hast mit 24 Trainingstagen also schon ein gutes Stück dieses Weges hinter dir.</p>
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
<p>Du kannst den Stufentest später wiederholen. Viele Spieler brauchen für Stufe 2 mehr als zwölf Trainingstage, weil Konstanz Zeit braucht. Wer sich diese Zeit nimmt, hat in Stufe 3 ein stabileres Fundament.</p>` },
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
<p>Und ganz gleich, wie der Test heute ausgeht: Du wirfst jetzt anders als vor zwölf Tagen. Das sieht man nicht immer an einer einzelnen Zahl, aber an deiner Gruppe, deinem Rhythmus und deiner Ruhe am Doppel.</p>` }
      ],
      fehler: [
        { bild: 'Im Test wirfst du schneller als im Training', ursache: 'Nervosität beschleunigt den Takt.', korrektur: 'Volle Routine vor jeder Aufnahme und bewusst einmal lang ausatmen.' },
        { bild: 'Du probierst kurz vor dem Test noch eine Technikänderung aus', ursache: 'Der Wunsch, schnell noch besser zu werden.', korrektur: 'Am Testtag keine Experimente. Änderungen gehören in normale Trainingstage.' },
        { bild: 'Nach einem schwachen Start im Bob\'s 27 willst du neu beginnen', ursache: 'Frust über ein frühes Ausscheiden.', korrektur: 'Es zählt der erste Versuch. Ergebnis notieren, Muster analysieren, weitermachen.' },
        { bild: 'Beim 301 überwirfst du dich am Übergang', ursache: 'Kein Umschalten vom Scoring ins Rechnen.', korrektur: 'Ab 60 Rest vor jeder Aufnahme den Weg laut ansagen.' }
      ],
      merke: ['Heute keine Experimente, nur Routine.', 'Jede Aufnahme ist neu.', 'Ehrliche Werte machen deinen Plan besser.', 'Vergleiche dich nur mit dir selbst.']
    },
    aufwaermen: { text: 'Deine Einwurf-Sequenz vom letzten Training, höchstens fünf Minuten. Danach Material prüfen und zwei Runden Atem-Anker.', minuten: 6 },
    drills: [
      { id: 't24-d1', titel: 'Meilenstein: 10 Aufnahmen auf die 20', minuten: 8, prio: 1,
        wie: `<p><b>10 Aufnahmen</b> auf die T20 mit voller Routine. Gesamtpunkte zählen. Meilenstein der Stufe: mindestens <b>420 Punkte</b>, also ein Average von 42.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
        ziel: { leicht: 380, normal: 420, schwer: 480 },
        tipp: 'Gehen zwei Aufnahmen hintereinander schief, nimm eine Reset-Pause. Gerade jetzt nicht schneller werden.',
        varianten: { leichter: 'Zwei Aufwärm-Aufnahmen vorher, die nicht zählen.', schwerer: 'Gleich danach noch einmal 10 Aufnahmen, beide Werte müssen 420 erreichen.' } },
      { id: 't24-d2', titel: 'Meilenstein: Bob\'s 27', minuten: 10, prio: 2,
        wie: `<p>Eine Partie <b>Bob's 27</b> nach den Originalregeln: Start 27, D1 bis D20 und Bullseye, Ende bei 0 oder darunter. Trage die Runde ein, in der das Spiel endete (D1 = 1 bis Bull = 21, alles überstanden = 22).</p>
<p>Meilenstein: mindestens Runde 8. Das Spiel darf also frühestens an der D8 enden.</p>`,
        eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Die ersten fünf Runden entscheiden. Vor jedem kleinen Doppel Ziel ansagen und Oberkörper neu ausrichten.',
        varianten: { leichter: 'Zuerst eine Runde Bob\'s 27 light als Einstimmung, dann das Original.', schwerer: 'Überstehst du Runde 8, notiere zusätzlich deine Punkte in dieser Runde als Vergleichswert.' } },
      { id: 't24-d3', titel: 'Around the Clock 1 bis 20', minuten: 10, prio: 2,
        wie: `<p>Around the Clock von <b>1 bis 20</b>, jedes Feld der Zahl zählt. Zähle alle Darts bis zum Treffer auf die 20. Vergleiche mit deinem Wert aus Stufe 1.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1 bis 20' },
        ziel: { leicht: 56, normal: 47, schwer: 40 },
        tipp: 'Hängst du an einer Zahl fest und wirst schneller, setz ab, atme aus und starte die Routine neu.',
        varianten: { leichter: 'Nur 1 bis 10, Ziele halbieren.', schwerer: 'Mit Bull am Ende, das Bull zählt als Single-Bull oder Bullseye.' } },
      { id: 't24-d4', titel: 'Segment-Serie zum Vergleich', minuten: 12, prio: 2,
        wie: `<p>Derselbe Drill wie am ersten Tag dieser Stufe: <b>20 Aufnahmen (60 Darts)</b> auf die T20, gezählt wird jeder Dart im 20er-Segment. Vergleiche mit deinem Startwert.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
        ziel: { leicht: 25, normal: 29, schwer: 34 },
        tipp: 'Steckt der zweite Dart oft am ersten, zielst du auf ihn. Blick zurück zur Triple-Mitte.',
        varianten: { leichter: '15 Aufnahmen, Ziele um ein Viertel senken.', schwerer: 'Zusätzlich die vollen Aufnahmen zählen und mit dem Startwert vergleichen.' } },
      { id: 't24-d5', titel: 'Doppel nach Wahl', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf dein Lieblingsdoppel, gern dasselbe wie im Einstufungstest. Zähle die Treffer und rechne deine Doppelquote aus.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf dein Doppel (von 45)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen alle Fehlwürfe nach innen, zielst du zu vorsichtig. Mitte oder äußere Hälfte des Doppelfeldes anvisieren.',
        varianten: { leichter: 'Zähle auch Darts, die außen knapp vorbeigehen.', schwerer: 'Zweites Doppel deiner Wahl mit weiteren 45 Darts.' } },
      { id: 't24-d6', titel: 'Die 32er-Kette', minuten: 10, prio: 3,
        wie: `<p><b>15 Durchgänge</b> à 3 Darts, Start jeweils bei 32. Echte Regeln: Double Out, Bust beendet den Durchgang. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge von 32 (von 15)', max: 15 },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Nach einer Single 16 sofort neu rechnen: 16 Rest, D8.',
        varianten: { leichter: '6 Darts pro Durchgang.', schwerer: 'Abwechselnd Start bei 40 und 32.' } },
      { id: 't24-d7', titel: 'Finish 41 bis 60', minuten: 14, prio: 3,
        wie: `<p>Je ein Durchgang mit 3 Darts auf jeden Rest von <b>41 bis 60</b> in zufälliger Reihenfolge (Zettel), also 20 Durchgänge. Weg vorher ansagen, echte Regeln. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste von 41 bis 60 (von 20)', max: 20 },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Bei 60 Rest die große Single 20, nie die Triple.',
        varianten: { leichter: 'Der Reihe nach statt zufällig.', schwerer: 'Nach jedem Bust ein Strafpunkt, der einen Checkout aufhebt.' } },
      { id: 't24-d8', titel: 'Keine Ausreißer', minuten: 10, prio: 3,
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Vergleiche mit deinem Wert vom Konstant-60-Tag.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Nach jeder Aufnahme unter 40 der 3-R-Reset, ohne Ausnahme.',
        varianten: { leichter: 'Schwelle 30.', schwerer: 'Schwelle 50.' } }
    ],
    challenge: { id: 't24-c', titel: 'Meilenstein: 301 Double Out', minuten: 12,
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b>, alle Darts zählen, Bust-Darts eingeschlossen. Meilenstein der Stufe: höchstens <b>36 Darts</b>. Ab 60 Rest sagst du vor jeder Aufnahme den Weg an.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 42, silber: 36, gold: 30 } },
    reflexion: 'Vergleiche deine heutigen Werte mit dem ersten Tag dieser Stufe: Was hat sich am meisten verbessert? Welcher Teil des Meilensteins war am schwersten, und woran arbeitest du als Nächstes?',
    hausaufgabe: 'Schreib einen kurzen Rückblick auf Stufe 2 in dein Trainingstagebuch: deine drei wichtigsten Erkenntnisse, deine Routine in Stichworten und deine Top-3- und Flop-3-Doppel. Diese Seite nimmst du mit in Stufe 3.'
  }
];
