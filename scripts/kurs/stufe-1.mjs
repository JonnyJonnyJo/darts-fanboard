// Darts-Akademie – Stufe 1 „Fundament“ (Tage 1–20), Format v2 (siehe docs/KURS-SPEC.md „Version 2“)
// Formuliert für Rechtshänder; Linkshänder spiegeln links/rechts (Hinweise im Text).
// Zielwerte orientieren sich an docs/kurs-research/03-plaene-benchmarks.md (Neueinsteiger: 3-Dart-Average unter 35,
// Doppelquote 2–6 %, T20 2–5 %, Pfeil im 20er-Segment ca. 30–45 %). Sie sind Kurs-Richtwerte, keine Messwerte.

export const stufen = [
  {
    n: 1,
    name: 'Fundament',
    ziel: 'Du hast einen festen, markierten Stand, einen wiederholbaren Griff, eine ruhige Wurfbewegung mit Durchschwingen und eine kurze Routine vor jedem Dart – und triffst das 20er-Segment regelmäßig statt zufällig.',
    fuer: 'Für Einsteiger und Gelegenheitsspieler (3-Dart-Average etwa 15–35), die bisher „einfach drauflos“ geworfen haben oder im Einstufungstest kaum Treffer hatten. Auch für erfahrenere Spieler sinnvoll, die ihre Technik von Grund auf sauber aufbauen wollen.',
    meilenstein: 'Around the Clock (Singles 1–20) in max. 65 Darts und mindestens 230 Punkte in 10 Aufnahmen auf die 20 (entspricht einem Average von 23).'
  }
];

export const tage = [
{
  tag: 1, stufe: 1, titel: 'Der richtige Stand', fokus: 'stand', minuten: 40, test: false,
  lektion: {
    html: `<p>Willkommen in der Darts-Akademie. Bevor du einen einzigen Punkt zählst, bauen wir das, worauf alles andere steht: deinen <b>Stand</b>. Klingt unspektakulär, ist aber der Grund, warum viele Hobbyspieler jahrelang auf demselben Niveau bleiben. Wer jeden Abend ein bisschen anders steht, wirft jeden Abend ein bisschen anders – und kann seine Fehler nie sauber lesen.</p>
<p><b>Erst messen, dann werfen.</b> Die Mitte des Bulls hängt 173 cm über dem Boden, die Abwurflinie (Oche) liegt 237 cm von der Vorderseite des Boards entfernt. Die Diagonale von der Bullmitte zur Vorderkante der Oche am Boden beträgt 293,4 cm. Stimmen diese Maße nicht, trainierst du einen anderen Wurfwinkel, und deine Treffer übertragen sich später nicht auf jedes andere Board.</p>
<p><b>Drei Grundformen.</b> Beim <i>frontalen Stand</i> zeigt der Körper zum Board, der Wurffuß steht vorn. Beim <i>seitlichen Stand</i> steht der Körper fast quer, die Wurfschulter zeigt aufs Ziel. Dazwischen liegt der <i>halb offene Stand</i>: Wurffuß etwa 30 bis 60 Grad zur Linie gedreht. Viele Spieler empfinden ihn als natürlichsten Kompromiss. Es gibt keinen „einzig richtigen“ Stand – es gibt nur einen, der für dich stabil und wiederholbar ist.</p>
<p><b>Gewicht nach vorn, Körper still.</b> Als Rechtshänder steht dein rechter Fuß vorn und trägt den Großteil deines Gewichts (Linkshänder: linker Fuß). Der hintere Fuß stabilisiert nur. Lehn dich aber nicht so weit vor, dass du um dein Gleichgewicht kämpfen musst. Während des Wurfs bewegt sich nur der Arm. Jede Bewegung von Hüfte oder Oberkörper verschiebt den Punkt, an dem der Dart deine Hand verlässt.</p>
<p><b>Warum das so wichtig ist:</b> Ein fester Stand verwandelt Zufall in Information. Wenn Körper und Füße jeden Tag gleich sind, verrät dir das Trefferbild etwas über Arm, Griff und Release. Wenn sich alles bewegt, verrät es dir gar nichts.</p>
<p>Heute geht es also nicht um Punkte, sondern um ein <b>Lernziel</b>: Du findest deinen Stand, markierst ihn und wirfst eine ehrliche Basislinie. Alle Zahlen von heute sind dein Startpunkt – du vergleichst dich ab jetzt nur noch mit dir selbst.</p>`,
    vertiefung: [
      { titel: 'Setup: Board aufhängen, prüfen und pflegen', html: `<p>Nimm dir für den Aufbau einmal zehn Minuten Zeit, dann hast du für Monate Ruhe. Miss zuerst mit dem Zollstock vom Boden bis zur Bullmitte: 173 cm. Dann von der Boardvorderseite waagerecht bis zur Vorderkante der Oche: 237 cm. Häng das Board so, dass die 20 genau oben steht und der schwarze 20er-Keil senkrecht verläuft.</p>
<p>Zur Gegenprobe misst du die Diagonale von der Bullmitte bis zur Vorderkante der Oche am Boden. Sie ergibt sich rechnerisch aus Höhe und Abstand (Satz des Pythagoras) und beträgt 293,4 cm. Passt die Diagonale, passen auch Höhe und Abstand zusammen. Markiere die Oche mit Klebeband oder einer Leiste, damit sie sich nicht verschiebt.</p>
<p><b>Licht:</b> Gleichmäßig und schattenfrei ist das Ziel. Viele Spieler nutzen heute LED-Ringe am Board. Prüf es so: Wirf drei Darts in die 20 und schau, ob ihre Schatten auf ein Nachbarsegment fallen. Wenn ja, ist das Licht zu einseitig. Vermeide Gegenlicht von einem Fenster hinter dem Board. Konkrete Lux-Werte brauchst du nicht – entscheidend ist, dass du jeden Draht klar siehst.</p>
<p><b>Pflege:</b> Sisal mag kein Wasser und keine direkte Sonne. Zieh Darts mit einer leichten Drehung heraus, statt sie zu reißen. Weil du in diesem Kurs sehr oft auf die 20 und bald auf bestimmte Doppel wirfst, leiern diese Felder schneller aus. Händler empfehlen, das Board bei täglichem Training etwa wöchentlich um ein Segment zu drehen: Nummernring ab, Board drehen, Ring wieder drauf. Das sind zwei Minuten, die dir Abpraller und verfälschte Statistiken ersparen.</p>` },
      { titel: 'Biomechanik: Warum ein stiller Körper trifft', html: `<p>Stell dir deinen Körper als Abschussrampe vor. Der Arm ist das Gerät, das den Dart beschleunigt, aber die Rampe muss stillstehen. Bewegt sich die Rampe während des Abschusses, ändert sich der Startpunkt – und schon wenige Millimeter an der Hand werden auf 2,37 Meter Entfernung zu Zentimetern am Board.</p>
<p>Ein bekannter Fehlerkatalog aus der Trainerpraxis nennt die Mitbewegung des Rumpfs als typische Ursache für Darts, die bei Rechtshändern konstant <b>links</b> vom Ziel landen (bei Linkshändern rechts). Der Oberkörper dreht sich mit dem Wurf leicht auf, und die Hand wird mitgenommen. Gegenmittel sind ein stabiler vorderer Fuß, eine leicht angespannte Körpermitte und eine feste Fußmarke.</p>
<p><b>Gewicht:</b> Trainer empfehlen, den Großteil des Gewichts auf den vorderen Fuß zu legen. So ist die Position nah am Board stabil, und der hintere Fuß hält nur das Gleichgewicht. Wer sich zu weit vorbeugt, muss während des Wurfs mit Bauch- und Rückenmuskeln gegenhalten – das bringt wieder Bewegung ins System.</p>
<p><b>Der Wackeltest:</b> Stell dich in deinen Stand, mach die Wurfbewegung ohne Dart und schließe dabei kurz die Augen. Spürst du, dass du schwankst oder nach vorn kippst? Dann verbreitere den Stand etwas oder nimm ein wenig Gewicht vom vorderen Fuß. Ein guter Stand fühlt sich unspektakulär an: Du denkst gar nicht mehr an deine Beine.</p>
<p>Wichtig: Ein stiller Körper heißt nicht steifer Körper. Schultern und Nacken bleiben locker. Stabil ist der Unterbau, beweglich ist nur der Wurfarm.</p>` },
      { titel: 'Wo genau auf der Oche? Fußwinkel und Faden-Methode', html: `<p>Die wenigsten guten Spieler stehen genau mittig vor dem Board. Für Rechtshänder ist ein Stand leicht links der Mitte verbreitet, damit die Linie aus Auge, Arm und Dart direkt auf die 20 zeigt. Linkshänder stehen entsprechend oft leicht rechts. Die Idee: Nicht der Körper soll sich zur 20 drehen, sondern du stellst dich so hin, dass dein Arm ganz natürlich auf die 20 schwingt.</p>
<p><b>Die Faden-Methode</b> stammt aus einem deutschen Trainingsratgeber und ist so simpel wie wirksam. Spanne einen Faden von der Bullmitte senkrecht nach oben zur Kante der Doppel-20, sodass die Mittelachse des 20er-Segments sichtbar wird. Befestige ihn so, dass Darts nicht daran abprallen – zum Beispiel ganz außen an der Boardkante oder nur kurz für die Beobachtung. Wirf dann mehrere Aufnahmen auf die 20 und notiere jeden Dart: 5, linke Hälfte der 20, rechte Hälfte der 20 oder 1.</p>
<p>Landen deine Darts häufig links (in der 5), verschiebst du deinen Stand ein paar Zentimeter nach rechts – und umgekehrt. Teste jede Verschiebung mit mindestens zehn Aufnahmen, bevor du urteilst. Einzelne Darts sagen nichts; erst das Muster zählt.</p>
<p><b>Fußwinkel:</b> Probier, wie weit dein vorderer Fuß zur Oche gedreht sein will. Ein komplett paralleler Fuß zur Linie (sehr seitlich) verlangt mehr Rumpfstabilität; ein ganz frontaler Fuß lässt die Schulter oft quer laufen. Viele landen bei 30 bis 60 Grad. Wenn du deinen Winkel gefunden hast, umrande den Fuß mit Klebeband. Ab morgen beginnt jede Einheit mit: <b>Fuß in die Marke.</b></p>` },
      { titel: 'Ehrlich gesagt: Was belegt ist und was Erfahrung', html: `<p>Darts ist sportwissenschaftlich wenig erforscht. Die meisten Studien haben nur sieben bis vierzig Teilnehmende, oft Anfänger im Labor. Vieles, was über Stand, Griff und Release erzählt wird, ist Erfahrungswissen von Trainern und Spielern. In diesem Kurs sagen wir dir deshalb immer dazu, was durch Studien gestützt ist und was ein bewährter Trainer-Tipp ist.</p>
<p><b>Belegt</b> ist zum Beispiel, dass erfahrene Werfer auf unterschiedlichen Wegen zum Ziel kommen: Eine Hochgeschwindigkeitsstudie mit acht erfahrenen Spielern (Tran und Kollegen, 2019) fand zwei verschiedene Bewegungsstrategien, die beide präzise waren. Die Botschaft für dich: Kopiere nicht blind einen Profi. Finde <i>deine</i> wiederholbare Bewegung.</p>
<p>Ebenfalls gut gestützt: Gezieltes Alleintraining zahlt sich aus. In einer Untersuchung mit Profi- und Amateurspielern hing die Zahl der Stunden gezielten Solotrainings deutlich mit dem Average zusammen, die Stunden in Wettkämpfen dagegen nicht. Deshalb besteht dieser Kurs aus konkreten Aufgaben mit Zählen statt aus „einfach mal ein paar Legs spielen“.</p>
<p>Und aus der Zielforschung weiß man: Bei neuen, komplexen Aufgaben helfen <b>Lernziele</b> („finde heraus, welcher Stand am ruhigsten ist“) oft mehr als harte Leistungsziele („triff 15-mal“). Darum haben die ersten Tage viele Lern- und Prozessziele. Die Zahlen, die du heute einträgst, sind kein Urteil über dich, sondern die Messlatte, an der du in zwanzig Tagen deinen Fortschritt siehst.</p>` },
      { titel: 'Dein Trainingstagebuch und die ehrliche Basislinie', html: `<p>Alles, was du nicht notierst, vergisst du – und dann fühlt sich Fortschritt zufällig an. Die App speichert deine Drill-Ergebnisse, aber ein paar Dinge gehören zusätzlich in ein kleines Tagebuch (Notiz-App oder Heft): deine Darts (Gewicht, Schaft, Flight), dein gewählter Stand mit Fußwinkel, die Position deiner Fußmarke und ein Satz zum Gefühl des Tages.</p>
<p><b>Keine Ausrüstung wechseln.</b> In den ersten Wochen bleibst du bei einem Set. Deine Bewegung passt sich an Gewicht und Flugkurve an; wer ständig wechselt, fängt jedes Mal von vorn an. Wer unbedingt testen will: höchstens ein Bauteil, und mindestens 300 Würfe vergleichen.</p>
<p><b>Ehrlich zählen.</b> Ein Dart, der abprallt oder neben dem Board landet, ist ein Fehlwurf. Ein Dart auf dem Draht zählt dort, wo die Spitze steckt. Wer sich die Basislinie schönrechnet, sieht später weniger Fortschritt – und das ist das Gegenteil von Motivation.</p>
<p>Notiere dir heute nach dem Training drei Zahlen: Treffer im 20er-Segment beim Stand-Finder, die Punkte der Challenge und – ganz subjektiv – wie ruhig du dich auf einer Skala von 1 bis 10 gefühlt hast. Diese drei Werte vergleichen wir am Ende der Stufe.</p>` }
    ],
    fehler: [
      { bild: 'Der Oberkörper kippt beim Wurf nach vorn, die Ferse des hinteren Fußes hebt ab.', ursache: 'Zu weit vorgelehnt oder zu schmaler Stand – du musst während des Wurfs dein Gleichgewicht retten.', korrektur: 'Stand etwas verbreitern, Gewicht ein Stück zurücknehmen und den Wackeltest mit geschlossenen Augen wiederholen, bis nichts mehr schwankt.' },
      { bild: 'Die Darts landen bei Rechtshändern auffällig oft links (in der 5), bei Linkshändern rechts (in der 1).', ursache: 'Häufig dreht der Rumpf beim Wurf mit oder die Fußposition zielt am 20er-Keil vorbei.', korrektur: 'Körpermitte leicht anspannen, Gewicht stabil auf den vorderen Fuß und den Stand per Faden-Methode einige Zentimeter verschieben.' },
      { bild: 'Das Trefferbild wandert von Tag zu Tag, mal eher links, mal eher rechts.', ursache: 'Ohne Markierung stehst du jeden Tag an einer leicht anderen Stelle.', korrektur: 'Fuß mit Klebeband umranden und jede Einheit mit „Fuß in die Marke“ beginnen.' },
      { bild: 'Nach einigen Aufnahmen schmerzt der untere Rücken oder die Wade.', ursache: 'Extremer Stand mit viel Vorlage oder überdrehtem Fuß, der dauerhaft Haltearbeit verlangt.', korrektur: 'Zu einem gemäßigten, halb offenen Stand zurückkehren. Schmerz ist immer ein Stoppsignal – lieber pausieren.' },
      { bild: 'Die Fußspitze steht auf oder vor der Oche.', ursache: 'Der Wunsch, möglichst nah am Board zu sein.', korrektur: 'Im Wettkampf ist das ungültig. Gewöhn dir von Anfang an an, hinter der Vorderkante zu stehen – die Vorlage holst du dir aus dem Oberkörper, nicht aus den Füßen.' }
    ],
    merke: ['Bull 173 cm hoch, Oche 237 cm entfernt – erst messen, dann werfen.', 'Vorderer Fuß trägt das Gewicht, nur der Arm bewegt sich.', 'Fußposition markieren: Jeder Wurf beginnt am selben Punkt.', 'Heute zählt das Lernziel, nicht die Punktzahl.']
  },
  aufwaermen: { text: 'Je 10 Schulterkreise vorwärts und rückwärts, Handgelenke kreisen, Finger öffnen und schließen. Dann 3 lockere Aufnahmen auf die 20, ohne zu zählen – nur ankommen.', minuten: 5 },
  drills: [
    { id: 't1-d1', titel: 'Stand-Finder: drei Stände im Vergleich', minuten: 12, prio: 1,
      wie: `<p>Wirf je <b>5 Aufnahmen (15 Darts)</b> auf die 20 aus drei Ständen: frontal, halb offen, seitlich. Zielpunkt ist die Mitte der Triple 20. Notiere für jeden Stand, wie viele Darts im 20er-Segment stecken und wohin die übrigen gehen (5 oder 1).</p><p>Danach wählst du den Stand, der sich am ruhigsten anfühlt <b>und</b> die kleinste seitliche Streuung hat. Eintragen: alle Treffer im 20er-Segment aus den 45 Darts zusammen.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, alle drei Stände)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Wenn ein Stand viele Darts links in der 5 hat, dreht wahrscheinlich dein Oberkörper mit – das ist ein Hinweis, keine Niederlage.',
      varianten: { leichter: 'Nur zwei Stände vergleichen (frontal und halb offen) mit je 8 Aufnahmen.', schwerer: 'Zusätzlich jeden Stand mit 5 Aufnahmen auf die 19 testen.' } },
    { id: 't1-d2', titel: 'Faden-Drill: Wohin kippt dein Trefferbild?', minuten: 10, prio: 2,
      wie: `<p>Spanne einen Faden entlang der Mittelachse der 20 (siehe Vertiefung) oder stell dir diese Linie genau vor. Wirf <b>15 Aufnahmen (45 Darts)</b> aus deinem gewählten Stand auf die 20. Notiere jeden Dart als 5, 20-links, 20-rechts oder 1.</p><p>Eintragen: Darts im Fächer 5–20–1 (jedes Feld dieser drei Zahlen zählt). Überwiegt eine Seite deutlich, verschiebst du deinen Stand um 2–3 cm in die Gegenrichtung.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in 5, 20 oder 1 (von 45)' },
      ziel: { leicht: 22, normal: 28, schwer: 34 },
      tipp: 'Nicht nach jeder Aufnahme den Stand ändern – erst nach mindestens 10 Aufnahmen und nur, wenn das Muster eindeutig ist.',
      varianten: { leichter: 'Nur 10 Aufnahmen und die Darts ohne Faden grob in links/mitte/rechts einteilen.', schwerer: 'Nur Darts in der 20 selbst zählen und das Ergebnis mit dem Stand-Finder vergleichen.' } },
    { id: 't1-d3', titel: 'Freeze auf dem Stand', minuten: 10, prio: 2,
      wie: `<p>Erst 10 Leerwürfe ohne Dart mit geschlossenen Augen (Wackeltest). Dann <b>15 Aufnahmen</b> auf die 20: Nach jedem Dart bleibst du zwei Sekunden komplett stehen, als würde jemand ein Foto machen. Fühlst du dich danach noch genauso ausbalanciert wie vorher?</p><p>Eintragen: Aufnahmen, in denen du bei allen drei Darts ohne Wackeln und ohne Ferse-Heben standest.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen komplett ruhig gestanden (von 15)' },
      ziel: { leicht: 6, normal: 9, schwer: 12 },
      tipp: 'Kippst du immer beim dritten Dart, schau auf deine freie Hand: Ist sie plötzlich leer, verändert sich die Haltung – halte sie bei jedem Dart gleich.',
      varianten: { leichter: '10 Aufnahmen, nur eine Sekunde Freeze.', schwerer: 'Freeze drei Sekunden und zusätzlich mitzählen, wie viele Darts im 20er-Segment stecken.' } },
    { id: 't1-d4', titel: 'Ein Stand für alle Ziele', minuten: 10, prio: 3,
      wie: `<p>Dein Stand soll nicht nur für die 20 funktionieren. Wirf aus derselben Fußmarke je <b>5 Aufnahmen</b> auf die 19 und auf die 18 und dann <b>5 Aufnahmen</b> auf die 20 (zusammen 45 Darts). Die Füße bleiben, nur der Arm richtet sich neu aus.</p><p>Eintragen: Darts, die im jeweils anvisierten Segment stecken.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im jeweiligen Zielsegment (von 45)' },
      ziel: { leicht: 10, normal: 14, schwer: 19 },
      tipp: 'Wenn du für die 19 den ganzen Körper drehst, verlässt du deinen Stand. Nur Blick und Arm wandern mit.',
      varianten: { leichter: 'Nur 19 und 20, je 7 Aufnahmen.', schwerer: 'Zusätzlich je 3 Aufnahmen auf 6 und 11 – die Füße bleiben trotzdem in der Marke.' } },
    { id: 't1-d5', titel: 'Bull-Basis', minuten: 12, prio: 3,
      wie: `<p>Wirf <b>30 Darts (10 Aufnahmen)</b> auf das Bull, jede Aufnahme aus deiner Fußmarke. Das Bull liegt genau in der Mitte – hier siehst du besonders gut, ob dein Trefferbild nach oben, unten, links oder rechts verschoben ist. Notiere nach jeder Aufnahme grob die Lage der drei Darts.</p><p>Eintragen: Darts im Bull oder Single-Bull (25 und 50 zählen beide).</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in Bull oder Single-Bull (von 30)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Liegen fast alle Darts unter dem Bull, ist das kein Standproblem, sondern ein Thema für die Tage zu Wurf und Release – einfach notieren.',
      varianten: { leichter: 'Alle Darts innerhalb des Triple-Rings zählen als Treffer.', schwerer: 'Nur das Bullseye (50) zählt.' } },
    { id: 't1-d6', titel: 'Abstands-Leiter', minuten: 12, prio: 3,
      wie: `<p>Wirf je <b>5 Aufnahmen</b> auf die 20 aus etwa 1,5 m, aus 2 m und von der Oche (2,37 m) – immer mit demselben Stand und Fußwinkel, nur weiter vorn auf dem Boden. So spürst du, dass der Stand gleich bleibt, egal wie weit das Ziel ist.</p><p>Eintragen: alle Darts im 20er-Segment aus den 45 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, alle Abstände)' },
      ziel: { leicht: 14, normal: 19, schwer: 25 },
      tipp: 'Wirf an der Oche nicht kräftiger als aus 1,5 m. Der Dart kommt auch mit ruhigem Tempo an – mehr Kraft bringt nur mehr Streuung.',
      varianten: { leichter: 'Nur 1,5 m und Oche, je 7 Aufnahmen.', schwerer: 'An jeder Station zusätzlich 2 Aufnahmen auf das Bull.' } },
    { id: 't1-d7', titel: 'Stand unter Ablenkung', minuten: 10, prio: 3,
      wie: `<p>Mach Musik oder den Fernseher an. Wirf <b>15 Aufnahmen</b> auf die 20. Vor jeder Aufnahme sagst du dir leise „Fuß in die Marke“ und stellst dich bewusst neu hin – auch wenn du nur zwei Schritte zum Board und zurück gegangen bist.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Wenn du merkst, dass du „schnell zurückspringst“ und sofort wirfst, ist das der Moment, in dem der Stand verloren geht. Erst stehen, dann werfen.',
      varianten: { leichter: 'Ohne Ablenkung, nur mit dem bewussten Neuaufstellen.', schwerer: 'Jemand redet dich während der Aufnahme an – du bleibst trotzdem bei deinem Ablauf.' } }
  ],
  challenge: { id: 't1-c', titel: '20er-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf die 20, Zielpunkt Triple-Mitte, jede Aufnahme aus deiner Fußmarke. Du zählst die tatsächlichen Punkte jeder Aufnahme – auch 1er und 5er zählen, Fehlwürfe zählen 0. Notiere die Summe. Das ist deine erste ehrliche Messung.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 150, silber: 210, gold: 280 } },
  reflexion: 'Welcher Stand hat sich am ruhigsten angefühlt – und passt das zu dem, was die Zahlen sagen?',
  hausaufgabe: 'Stell dich ohne Darts dreimal am Tag für 30 Sekunden in deinen Stand (zum Beispiel beim Zähneputzen): Gewicht vorn, Körper still, Schultern locker. So wird die Position zur Gewohnheit.'
},
{
  tag: 2, stufe: 1, titel: 'Der Griff', fokus: 'griff', minuten: 40, test: false,
  lektion: {
    html: `<p>Gestern hast du deinen Unterbau gebaut. Heute geht es um die einzige Stelle, an der du den Dart wirklich berührst: deine Finger. Der Griff entscheidet, ob der Dart in jedem Wurf auf dieselbe Weise losgelassen wird. Und genau darum geht es im Darts: nicht um den einen perfekten Wurf, sondern um <b>Wiederholbarkeit</b>.</p>
<p><b>Schwerpunkt finden.</b> Leg den Dart quer auf deinen ausgestreckten Zeigefinger und verschieb ihn, bis er balanciert. Diese Stelle ist dein Orientierungspunkt. Eine verbreitete Trainerempfehlung: Der Daumen liegt knapp hinter dem Schwerpunkt. So zieht das Gewicht den Dart beim Loslassen nicht nach vorn oder hinten weg.</p>
<p><b>Wie viele Finger?</b> Üblich ist der Drei-Finger-Griff mit Daumen, Zeige- und Mittelfinger. Zwei- oder Vier-Finger-Griffe funktionieren ebenso – es gibt erfolgreiche Spieler mit allen Varianten. Wichtig ist nur: Mehr Finger geben mehr Kontrolle, aber jeder Finger muss sich im selben Moment lösen. Ein Finger, der hängen bleibt, gibt dem Dart einen seitlichen Impuls.</p>
<p><b>So fest wie nötig, so locker wie möglich.</b> Ein Würgegriff spannt die Muskeln im Unterarm an und macht das Loslassen ungleichmäßig. Ein gutes Bild: Du hältst ein rohes Ei. Deine Fingerkuppen werden nicht weiß. Der Dart soll im richtigen Moment wie von selbst aus der Hand gleiten.</p>
<p><b>Spitze leicht nach oben.</b> Im Moment des Wurfs zeigt die Spitze gerade zum Ziel oder leicht nach oben, nie nach unten. Zeigt sie nach unten, „schiebst“ du den Dart, und er steckt später stark nach unten gekippt im Board.</p>
<p><b>Warum das so wichtig ist:</b> Stand und Arm können noch so sauber sein – wenn die Finger jedes Mal etwas anders loslassen, streut der Dart. Ein gleichbleibender Griff ist die Voraussetzung dafür, dass du in den nächsten Tagen an Wurf und Release arbeiten kannst.</p>
<p>Heute testest du Varianten, entscheidest dich und bleibst dann <b>mindestens zwei Wochen</b> bei deinem Griff. Ein natürlicher Griff, mit dem du dich wohlfühlst, wird nicht künstlich umgebaut. Wir suchen nicht den schönsten Griff, sondern den, den du hundertmal gleich hinbekommst.</p>`,
    vertiefung: [
      { titel: 'Anatomie des Loslassens: Was im Daumen passiert', html: `<p>Beim Loslassen arbeiten viele kleine Muskeln in Hand und Unterarm zusammen. Eine kleine Pilotstudie mit Profispielern (Walsh und Kollegen, 2011) hat die Muskelaktivität beim Werfen gemessen. Auffällig war ausgerechnet ein kleiner Daumenmuskel, der am Lösen des Darts beteiligt ist: Er zeigte im Verlauf Ermüdungszeichen, und der Rückgang seiner Aktivität hing mit der erzielten Punktzahl zusammen.</p>
<p>Das ist nur eine kleine Studie, also keine endgültige Wahrheit. Aber sie passt gut zu dem, was Trainer seit Langem sagen: Ein zu fester Griff ermüdet genau die Muskeln, die du für ein sauberes Loslassen brauchst. Wer den Dart „würgt“, ist nach einer Stunde nicht nur müde, sondern lässt auch ungleichmäßiger los.</p>
<p>Daraus ergibt sich eine einfache Regel: Locker halten spart Kraft dort, wo sie am meisten zählt. Gerade in langen Einheiten oder späten Legs macht das einen Unterschied.</p>
<p><b>Selbsttest:</b> Halte den Dart einmal mit voller Kraft (10 von 10), dann mit mittlerer (5) und dann so locker, dass er gerade nicht herausfällt (1). Merke dir das Gefühl bei etwa 3 bis 4. Das ist für die meisten Spieler der Bereich, in dem Kontrolle und sauberes Loslassen zusammenpassen. Im heutigen Druckskala-Drill probierst du das am Board aus.</p>` },
      { titel: 'Ausrüstung sachlich: Gewicht, Barrel, Schaft und Flight', html: `<p>Ausrüstung ist zweitrangig gegenüber Technik – aber sie sollte zu dir passen und vor allem gleich bleiben. Steeldarts gibt es etwa von 12 bis 48 Gramm, die meisten Spieler werfen zwischen 20 und 26 Gramm. Händler-Ratgeber widersprechen sich bei der Empfehlung für Einsteiger. Eine vernünftige Startspanne liegt bei etwa <b>21 bis 25 Gramm</b>, eine „richtige“ Zahl gibt es nicht.</p>
<p><b>Barrel:</b> Wolfram (Tungsten) ist dichter als Messing, daher sind Wolfram-Darts bei gleichem Gewicht schlanker und stecken enger nebeneinander. Gerade Barrels gelten als universell und einsteigerfreundlich, Torpedoformen haben den Schwerpunkt weiter vorn und passen zu einem vorderen Griff. Die Oberfläche reicht von glatt (sauberes Loslassen, wenig Halt) über Ringe bis zu Rändelung (mehr Halt, gut bei feuchten Händen). Sehr aggressive Fräsungen geben viel Halt, können das Loslassen aber bremsen.</p>
<p><b>Schaft und Flight:</b> Kurze Schäfte passen eher zu kräftigen, flachen Würfen, lange zu weichen, bogigen. Standard-Flights sind die stabilste Einsteigerwahl. Diese Aussagen sind Händler- und Trainerwissen, keine Studienergebnisse.</p>
<p><b>Die wichtigste Regel:</b> ein Set wählen und dabeibleiben. Deine Bewegung lernt ein bestimmtes Gewicht und eine bestimmte Flugkurve. Wechselst du ständig, fängst du jedes Mal ein Stück von vorn an. Kontrolliere aber regelmäßig, ob Flights eingerissen oder Schäfte verbogen sind – beschädigtes Material erzeugt Ausreißer, die wie Technikfehler aussehen.</p>` },
      { titel: 'Typische Griffe und wofür sie stehen', html: `<p><b>Drei-Finger-Griff:</b> Daumen unten, Zeige- und Mittelfinger oben bzw. vorn am Barrel. Er ist der häufigste Griff und ein guter Startpunkt, weil er Kontrolle und Einfachheit verbindet.</p>
<p><b>Vier-Finger-Griff:</b> Der Ringfinger kommt dazu, oft an der Spitze oder am vorderen Barrel. Er kann bei längeren Barrels mehr Führung geben. Nachteil: ein Finger mehr, der im richtigen Moment loslassen muss.</p>
<p><b>Zwei-Finger-Griff:</b> Nur Daumen und Zeigefinger. Sehr einfach, aber anfälliger für seitliches Kippen, weil weniger Kontaktpunkte führen.</p>
<p><b>Vorderer oder hinterer Griff:</b> Manche greifen weit vorn am Barrel, nahe der Spitze, andere eher hinten. Ein vorderer Griff fühlt sich oft präziser an, ein hinterer gibt mehr Hebel. Beides kann funktionieren, solange der Daumen nicht weit vor dem Schwerpunkt liegt.</p>
<p>Ganz gleich, welcher Griff: Alle Finger berühren den Dart jedes Mal an denselben Stellen und mit demselben Druck. Mach heute nach deiner Entscheidung ein <b>Foto von deinem Griff</b> von der Seite und von oben. Vor jeder der nächsten Einheiten schaust du kurz darauf. Das klingt pedantisch, verhindert aber, dass dein Griff über Wochen unbemerkt wandert – einer der häufigsten Gründe, warum ein Spieler plötzlich „seine Form verliert“.</p>
<p>Ein Hinweis zu den Fingern ohne Kontakt: Kleiner Finger und Ringfinger (wenn nicht im Griff) sollten locker sein, nicht gekrallt. Verkrampfte freie Finger übertragen Spannung in die ganze Hand.</p>` },
      { titel: 'Selbstanalyse: Was dir das Flugbild über den Griff verrät', html: `<p>Der Dart erzählt dir auf seinem Weg zum Board viel über deinen Griff – du musst nur hinschauen. Dafür eignet sich der Nahwurf aus etwa 1,2 bis 1,5 Metern: Hier ist der Flug kurz genug, um ihn genau zu beobachten, und du musst nicht über Kraft nachdenken.</p>
<p><b>Dart dreht oder eiert im Flug:</b> Meist lösen sich die Finger nicht gleichzeitig, oder ein Finger sitzt zu weit oben auf dem Dart. Auch ein Handgelenk, das nicht in Wurfrichtung arbeitet, oder ein eingerissener Flight kann die Ursache sein. Prüf zuerst das Material, dann den Griff.</p>
<p><b>Dart steckt stark nach oben gekippt (Flight hoch):</b> Häufig zu wenig Tempo und ein hoher Bogen, oder die Spitze zeigt beim Loslassen nach oben. Ein etwas flüssigerer Wurf hilft meist mehr als jedes Umbauen.</p>
<p><b>Dart steckt stark nach unten (Flight tief):</b> Die Spitze zeigt beim Loslassen nach unten, du „schiebst“ den Dart. Richte die Spitze im Griff leicht nach oben aus.</p>
<p><b>Ein Ausreißer pro Aufnahme:</b> Oft ein einzelner unsauberer Release oder ein beschädigter Dart. Nummeriere deine drei Darts mit einem Stift am Flight. Ist es immer derselbe Dart, liegt es am Material.</p>
<p>Wichtig: Ändere nach einem einzelnen schlechten Dart nichts. Erst wenn sich ein Muster über mindestens zehn Aufnahmen zeigt, lohnt sich eine Korrektur – und dann immer nur eine auf einmal.</p>` },
      { titel: 'Mentales: Die Umbau-Delle aushalten', html: `<p>Wenn du heute deinen Griff veränderst, wird etwas passieren, das fast alle Spieler erleben: Für ein paar Tage triffst du womöglich <b>schlechter</b> als vorher. Das ist kein Zeichen, dass der neue Griff falsch ist. Dein alter Griff war eingeschliffen – Tausende Würfe lang. Der neue ist noch fremd. Dein Nervensystem muss die Bewegung erst neu abspeichern.</p>
<p>Fortschritt im Darts kommt in Wellen, nicht in einer geraden Linie. Nach jeder Technikänderung gibt es typischerweise eine kleine „Umbau-Delle“. Wer das nicht weiß, wechselt nach zwei schlechten Abenden frustriert zurück – und hat am Ende gar nichts gewonnen.</p>
<p>Darum gilt in diesem Kurs: Nach einer Änderung wirfst du mindestens 50 bis 100 Darts damit, bevor du urteilst. Beim Griff bleibst du sogar zwei Wochen dabei. Erst dann vergleichst du ehrlich mit deinen Notizen vom ersten Tag.</p>
<p>Hilfreich ist ein Lernziel statt eines Punkteziels: „Heute will ich bei jedem Dart den Druck bei 3 bis 4 halten“ ist für die nächsten Tage das bessere Ziel als „heute will ich 250 Punkte“. Die Punkte kommen, wenn die Bewegung sitzt. Und wenn du an einem Tag schlechter wirfst als gestern, schreib es auf und mach weiter – genau das unterscheidet Training von bloßem Werfen.</p>` }
    ],
    fehler: [
      { bild: 'Die Fingerkuppen werden beim Zielen weiß, der Unterarm fühlt sich hart an.', ursache: 'Würgegriff – du willst den Dart „kontrollieren“ und hältst ihn zu fest.', korrektur: 'Druckskala üben: bewusst auf Stufe 3–4 von 10 greifen. Der Dart darf sich in der Hand fast lose anfühlen.' },
      { bild: 'Der Dart eiert im Flug oder dreht sich seitlich.', ursache: 'Die Finger öffnen sich nicht gleichzeitig oder ein Finger liegt zu weit oben auf dem Dart. Seltener: beschädigter Flight.', korrektur: 'Material prüfen, dann Nahwurf-Drill aus 1,2 m. Auf gleichzeitiges Öffnen aller Finger achten, eventuell einen Finger weniger benutzen.' },
      { bild: 'Der Dart steckt stark nach unten gekippt im Board.', ursache: 'Die Spitze zeigt beim Loslassen nach unten, der Dart wird geschoben statt geworfen.', korrektur: 'Spitze im Griff leicht anheben und den Arm flüssig durchschwingen lassen.' },
      { bild: 'Jeder Dart fühlt sich in der Hand anders an.', ursache: 'Kein fester Griffpunkt – der Daumen sitzt mal vorn, mal hinten.', korrektur: 'Schwerpunkt markieren (zum Beispiel mit einem Edding-Punkt am Barrel), Griff-Foto anlegen und vor jedem Dart kurz kontrollieren.' },
      { bild: 'Nach 20 Minuten wird der Release unsauber, die Darts streuen breiter.', ursache: 'Ermüdung der kleinen Handmuskeln, oft verstärkt durch zu festen Griff.', korrektur: 'Lockerer greifen und alle 10–15 Minuten eine kurze Pause einlegen. Müde Wiederholungen trainieren den Fehler mit.' }
    ],
    merke: ['Schwerpunkt finden, Daumen knapp dahinter.', 'Rohes-Ei-Druck: keine weißen Fingerkuppen.', 'Nicht perfekt, sondern identisch greifen.', 'Zwei Wochen beim gewählten Griff bleiben.']
  },
  aufwaermen: { text: 'Schultern und Handgelenke kreisen, Unterarm je 15 Sekunden dehnen (Handfläche nach außen und nach innen). Dann Fuß in die Marke und 3 lockere Aufnahmen auf die 20 – nur fühlen, wie du den Dart hältst.', minuten: 5 },
  drills: [
    { id: 't2-d1', titel: 'Griff-Vergleich', minuten: 12, prio: 1,
      wie: `<p>Teste drei Griffe: <b>Drei-Finger</b>, <b>Vier-Finger</b> und deinen bisherigen Griff (ist er schon einer davon, nimm den Zwei-Finger-Griff dazu). Mit jedem Griff wirfst du <b>5 Aufnahmen (15 Darts)</b> auf die 20 und notierst die Treffer im Segment und wie sich das Loslassen anfühlt.</p><p>Danach entscheidest du dich für einen Griff. Eintragen: Darts im 20er-Segment aus allen 45 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, alle Griffe)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Entscheide nicht nur nach den Treffern – 15 Darts sind zu wenig für ein sicheres Urteil. Wähle den Griff, der sich am natürlichsten und gleichmäßigsten anfühlt.',
      varianten: { leichter: 'Nur zwei Griffe vergleichen, je 7 Aufnahmen.', schwerer: 'Jeden Griff zusätzlich mit 2 Aufnahmen auf das Bull testen.' } },
    { id: 't2-d2', titel: 'Druckskala', minuten: 10, prio: 2,
      wie: `<p>Mit deinem gewählten Griff: je <b>1 Aufnahme</b> mit Griffdruck 8, 5 und 2 (von 10), um den Unterschied zu spüren – diese 3 Aufnahmen zählen nicht. Danach <b>15 Aufnahmen</b> auf die 20 mit Druck 3–4. Vor jeder Aufnahme fragst du dich kurz: Sind die Fingerkuppen entspannt?</p><p>Eintragen: Darts im 20er-Segment aus den 15 gezählten Aufnahmen.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, Druck 3–4)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Rutscht dir der Dart beim Ausholen weg, bist du zu locker – geh eine Stufe fester, aber nicht mehr.',
      varianten: { leichter: '10 gezählte Aufnahmen, Druck frei zwischen 3 und 5.', schwerer: 'Nach jeder Aufnahme den Druck kurz auf 8 erhöhen und bewusst wieder auf 3 senken – Kontrolle über das Loslassen der Spannung.' } },
    { id: 't2-d3', titel: 'Nahwurf-Release', minuten: 10, prio: 2,
      wie: `<p>Stell dich etwa <b>1,2–1,5 m</b> vor das Board. Wirf <b>30 Darts</b> auf die 20 und achte nur auf den Flug: Fliegt der Dart gerade, ohne zu eiern oder sich zu drehen? Steckt er ungefähr gerade, nicht stark nach oben oder unten gekippt?</p><p>Eintragen: Darts mit sauberem Flug und geradem Steckwinkel – egal, wo sie getroffen haben.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts mit sauberem Flug (von 30, aus 1,2–1,5 m)' },
      ziel: { leicht: 12, normal: 18, schwer: 24 },
      tipp: 'Eiern viele Darts, prüf zuerst Flights und Schäfte. Ist das Material in Ordnung, achte darauf, dass alle Finger gleichzeitig aufgehen.',
      varianten: { leichter: 'Aus 1 m werfen und nur 21 Darts bewerten.', schwerer: 'Zusätzlich müssen die sauberen Darts im 20er-Segment stecken.' } },
    { id: 't2-d4', titel: 'Steckwinkel-Check auf die 20', minuten: 10, prio: 3,
      wie: `<p>Zurück an die Oche. Wirf <b>10 Aufnahmen (30 Darts)</b> auf die 20 und schau dir nach jeder Aufnahme an, wie die Darts im Board stecken: ungefähr waagerecht bis leicht nach oben gekippt ist gut; stark nach oben (Flight hoch) oder nach unten (Flight tief) deutet auf einen Griff- oder Tempofehler.</p><p>Eintragen: Darts mit unauffälligem Steckwinkel.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts mit unauffälligem Steckwinkel (von 30)' },
      ziel: { leicht: 12, normal: 18, schwer: 24 },
      tipp: 'Viele Darts mit Flight tief? Dann zeigt die Spitze beim Loslassen nach unten – richte sie im Griff einen Hauch nach oben aus.',
      varianten: { leichter: 'Nur 7 Aufnahmen und grob in „ok“ und „auffällig“ einteilen.', schwerer: 'Die Darts müssen zusätzlich im 20er-Segment stecken, um zu zählen.' } },
    { id: 't2-d5', titel: 'Doppelpack', minuten: 12, prio: 3,
      wie: `<p><b>18 Aufnahmen</b> auf die 20. Vor jeder Aufnahme schaust du einmal auf deinen Griff und vergleichst ihn mit deinem Griff-Foto oder deiner Vorstellung davon. Gezählt wird jede Aufnahme, in der <b>mindestens 2 der 3 Darts</b> im 20er-Segment stecken.</p>`,
      eingabe: { typ: 'punkte', max: 18, label: 'Aufnahmen mit mind. 2 Darts in der 20 (von 18)' },
      ziel: { leicht: 3, normal: 6, schwer: 9 },
      tipp: 'Wenn der dritte Dart oft ausreißt, hältst du ihn vielleicht anders, weil die freie Hand leer ist. Nimm ihn genauso aus der Hand wie die ersten beiden.',
      varianten: { leichter: '12 Aufnahmen.', schwerer: 'Nur Aufnahmen mit allen 3 Darts in der 20 zählen.' } },
    { id: 't2-d6', titel: 'Griff hält überall', minuten: 12, prio: 3,
      wie: `<p>Je <b>3 Aufnahmen</b> auf die 20, 19, 18, 17 und 16 – zusammen 45 Darts. Der Griff bleibt identisch, egal welches Ziel. Zielpunkt ist jeweils das große Single-Feld.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im jeweiligen Zielsegment (von 45)' },
      ziel: { leicht: 9, normal: 13, schwer: 18 },
      tipp: 'Bei Zielen weiter unten (17, 16) neigen viele dazu, den Griff zu verändern oder den Dart tiefer anzusetzen. Griff bleibt, nur der Arm richtet sich aus.',
      varianten: { leichter: 'Nur 20, 19 und 18 mit je 4 Aufnahmen.', schwerer: 'Zielpunkt jeweils das Triple statt des großen Single-Felds; gezählt wird trotzdem das Segment.' } },
    { id: 't2-d7', titel: 'Ermüdungs-Check', minuten: 10, prio: 3,
      wie: `<p>Diesen Drill machst du am Ende deiner Einheit. Wirf <b>15 Aufnahmen</b> auf die 20 und halte den Griffdruck bewusst bei 3–4, auch wenn die Hand müde wird. Vergleiche danach mit dem Druckskala-Drill vom Anfang: Ist die Trefferzahl stark gefallen, war die Einheit zu lang oder der Griff zu fest.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment am Ende der Einheit (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Wird die Gruppe gegen Ende deutlich breiter, ist eine Pause sinnvoller als weiterwerfen.',
      varianten: { leichter: '10 Aufnahmen mit einer kurzen Lockerungspause nach der fünften.', schwerer: '20 Aufnahmen ohne Pause.' } }
  ],
  challenge: { id: 't2-c', titel: 'Griff-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte) mit deinem neuen Griff. Vor jeder Aufnahme ein kurzer Griff-Check. Zähle die tatsächlichen Punkte jeder Aufnahme und trage die Summe ein. Vergleiche mit gestern – aber denk daran: Ein neuer Griff kann sich anfangs sogar schlechter anfühlen.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 160, silber: 220, gold: 290 } },
  reflexion: 'Hat sich dein gewählter Griff in der letzten Aufnahme noch genauso angefühlt wie in der ersten? Wenn nicht: Wo hat er sich verändert?',
  hausaufgabe: 'Halte einen Dart beim Fernsehen oder Lesen für ein paar Minuten locker in deinem Griff und spüre den Schwerpunkt. Mach ein Foto deines Griffs von der Seite und von oben und speichere es als Referenz.'
},
{
  tag: 3, stufe: 1, titel: 'Setup festigen: Stand und Griff als Einheit', fokus: 'stand', minuten: 40, test: false,
  lektion: {
    html: `<p>Zwei Tage, zwei Bausteine: Du hast einen Stand gefunden und einen Griff gewählt. Heute kommt bewusst nichts Neues dazu. Stattdessen machst du aus beiden Bausteinen eine Einheit, die du vor jeder Aufnahme ohne langes Nachdenken einnimmst: dein <b>Setup</b>. Damit ist alles gemeint, was steht, bevor sich der Arm bewegt.</p>
<p><b>Warum ein ganzer Tag dafür?</b> Ein neuer Stand und ein neuer Griff sind nach einem Tag noch zerbrechlich. Wer jetzt sofort das nächste Thema obendrauf stapelt, baut auf Sand. Die Lernforschung unterscheidet zwischen geblocktem Üben (immer dieselbe Aufgabe) und gemischtem Üben (wechselnde Aufgaben). Geblocktes Üben bringt schnelle Fortschritte im Training, und für Einsteiger ist zu viel Abwechslung oft überfordernd. Darum wirfst du heute fast nur auf die 20 und wiederholst dein Setup so oft, bis es sich fast langweilig anfühlt. Langweilig ist hier ein gutes Zeichen.</p>
<p><b>Der Fünf-Punkte-Check.</b> Vor jeder Aufnahme gehst du kurz fünf Punkte durch:</p>
<ol><li><b>Fuß in der Marke</b> – genau wie markiert, gleicher Fußwinkel.</li><li><b>Gewicht vorn</b> – der vordere Fuß trägt, der hintere stabilisiert, nichts wackelt.</li><li><b>Schultern locker</b> – nicht hochgezogen, Nacken frei.</li><li><b>Griff am Schwerpunkt</b> – Daumen knapp dahinter, jeder Finger an seiner Stelle.</li><li><b>Druck 3 bis 4</b> – keine weißen Fingerkuppen.</li></ol>
<p>Am Anfang dauert das ein paar Sekunden. Nach einigen Dutzend Wiederholungen wird daraus ein einziger Moment, in dem du spürst: Alles ist an seinem Platz.</p>
<p><b>Die Umbau-Delle einplanen.</b> Gestern hast du gelesen, dass ein neuer Griff anfangs sogar schlechter treffen kann. Oft spürt man das am zweiten oder dritten Tag am deutlichsten. Bleib trotzdem dabei. Erst nach mindestens 50 bis 100 Darts mit einer Änderung lohnt sich ein erstes Urteil – und beim Griff hast du dir ohnehin zwei Wochen vorgenommen.</p>
<p><b>Warum das so wichtig ist:</b> Morgen geht es ums Zielen, danach um die Wurfbewegung. Beides kannst du nur sauber lernen, wenn der Unterbau jedes Mal gleich ist. Ein wackliges Setup verfälscht jede spätere Rückmeldung: Du wüsstest nie, ob ein Fehlwurf am Arm lag oder daran, dass du heute zwei Zentimeter weiter links standst.</p>
<p>Heute zählt deshalb vor allem eines: dasselbe Setup, Aufnahme für Aufnahme.</p>`,
    vertiefung: [
      { titel: 'Lernforschung: Warum jetzt Wiederholung vor Abwechslung kommt', html: `<p>In der Bewegungswissenschaft gibt es einen gut untersuchten Effekt mit sperrigem Namen: Kontextinterferenz. Gemeint ist Folgendes: Wer eine Aufgabe immer wieder am Stück übt, macht im Training schnell sichtbare Fortschritte. Wer dagegen ständig zwischen verschiedenen Aufgaben wechselt, wirkt im Training oft schlechter, behält das Gelernte aber häufig besser und überträgt es leichter auf neue Situationen.</p>
<p>Das klingt, als sollte man sofort abwechseln. Für den Anfang gilt das aber nicht uneingeschränkt. Übersichtsarbeiten weisen darauf hin, dass zu viel Abwechslung Einsteiger überfordern kann, und empfehlen einen Übergang: erst geblockt, dann in festen Reihenfolgen, später zufällig – sobald die Grundbewegung stabil ist. Für Wurfaufgaben ist die Lage ohnehin weniger eindeutig. In einer Studie mit Ballwürfen auf ein Wandziel war mehr Abwechslung nicht besser; am stärksten verbesserte sich die Gruppe mit nur geringer Variation nahe am Hauptziel, wobei die Unterschiede statistisch nicht gesichert waren.</p>
<p>Ein zweiter Standardbefund der Lernforschung: <b>Verteiltes Üben</b> mit Pausen ist dem langen Werfen am Stück überlegen, besonders für das Behalten. Das ist der Grund, warum dieser Kurs auf tägliche Einheiten setzt statt auf einen langen Abend pro Woche.</p>
<p>Für dich heißt das in Stufe 1: viel Wiederholung auf einem Hauptziel, kurze Pausen zwischen den Blöcken und Abwechslung in kleinen Dosen. Nach und nach kommen weitere Ziele dazu, und an Tag 14 öffnet Around the Clock dann das ganze Board. Bis dahin ist die 20 dein Labor: Dort siehst du am klarsten, ob dein Setup wirklich jedes Mal gleich ist.</p>` },
      { titel: 'Die Umbau-Delle ehrlich messen', html: `<p>Dass es nach einer Technikänderung erst einmal schlechter werden kann, weißt du seit gestern. Damit aus diesem Wissen kein reines Bauchgefühl wird, lohnt sich ein einfaches Messprotokoll.</p>
<p><b>Gleiche Bedingungen:</b> Vergleiche nur Werte, die unter denselben Bedingungen entstanden sind – gleiche Übung, gleiche Darts-Zahl, gleiches Aufwärmen, ungefähr gleiche Tageszeit. Der 20er-Bucket von Tag 1, der Griff-Bucket von Tag 2 und der Setup-Bucket von heute bilden so eine Reihe.</p>
<p><b>Genug Darts:</b> 15 Darts sagen fast nichts. Ab etwa 45 Darts wird ein Wert brauchbar, über mehrere Tage hinweg aussagekräftig. Deshalb haben die meisten Drills in dieser Stufe 45 Darts oder mehr.</p>
<p><b>Gefühl mitnotieren:</b> Schreib zu jedem Wert eine Zahl von 1 bis 10, wie natürlich sich der Griff angefühlt hat. Oft wird das Gefühl besser, bevor die Treffer besser werden. Das ist ein gutes Zeichen: Die Bewegung wird vertrauter.</p>
<p><b>Nicht nach einem Abend entscheiden:</b> Wer nach zwei schwachen Einheiten zum alten Griff zurückwechselt, verliert beides – die neue Bewegung ist noch nicht gefestigt, und die alte wurde unterbrochen. Plane die Prüfung bewusst: Zwei Wochen nach der Griffwahl vergleichst du ehrlich, und erst dann entscheidest du.</p>
<p>Fortschritt kommt im Darts in Wellen. Mal geht es drei Tage nicht voran, dann springt ein Wert plötzlich nach oben. Das Protokoll hilft dir, diese Wellen als das zu sehen, was sie sind: normal. Und es schützt dich vor dem häufigsten Fehler in dieser Phase – nach einem schlechten Abend alles umzuwerfen, was du dir gerade erst aufgebaut hast.</p>` },
      { titel: 'Von außen betrachtet: Setup-Fotos aus drei Blickwinkeln', html: `<p>Was du im Spiegel nicht siehst, sieht die Handykamera. Für das Setup reichen drei Standbilder oder kurze Videos, die du etwa einmal pro Woche wiederholst.</p>
<p><b>Von hinten:</b> Stell das Handy in Hüfthöhe etwa zwei Meter hinter dich, genau auf die Linie zum Board. Auf dem Bild prüfst du: Laufen Wurfschulter, Ellenbogen und Dart ungefähr auf einer Linie zur 20? Oder zeigt der Arm schräg am Ziel vorbei? Eine schräge Linie ist oft die Erklärung für Darts, die konstant auf einer Seite landen.</p>
<p><b>Von der Seite:</b> Kamera auf Brusthöhe seitlich neben die Oche. Hier siehst du die Vorlage. Lehnst du dich so weit nach vorn, dass du Halt suchen musst? Steht die Fußspitze auf oder vor der Kante? Ist der Rücken entspannt oder durchgedrückt?</p>
<p><b>Nahaufnahme Griff:</b> Ein Foto vom Griff von der Seite und eines von oben, genau wie an Tag 2. Leg die Bilder nebeneinander. Sitzt der Daumen noch an derselben Stelle am Barrel? Liegen die Finger gleich?</p>
<p>Wichtig für die Auswertung: Du suchst keine Schönheitsfehler, sondern <b>Abweichungen vom eigenen Plan</b>. Ein seitlicher Stand ist nicht falsch, wenn du ihn so gewählt hast. Falsch wäre, wenn er heute anders aussieht als vorgestern. Notiere pro Blickwinkel höchstens einen Punkt, der dir auffällt, und arbeite in den nächsten Tagen nur an diesem einen. Zu viel Technik-Feedback auf einmal verwirrt eher, als dass es hilft.</p>
<p><b>Allein trainieren?</b> Nutze die Videofunktion und hol dir danach ein Standbild aus dem Clip. So musst du nicht nach jedem Wurf zur Kamera laufen, und du erwischst den Moment, in dem du wirklich wirfst – nicht eine gestellte Pose.</p>` },
      { titel: 'Material-Check: Spitzen, Schäfte und Flights', html: `<p>Bevor du ein Fehlerbild deiner Technik zuschreibst, lohnt sich ein kurzer Blick auf das Material. Beschädigte Darts erzeugen Ausreißer, die genau wie Technikfehler aussehen – und du würdest an der falschen Stelle schrauben.</p>
<p><b>Spitzen:</b> Händler und Trainer empfehlen Spitzen, die leicht angeraut und nicht nadelspitz sind. Zu spitze Spitzen bohren sich tief ins Sisal und schädigen die Fasern, glatt polierte rutschen leichter an den Drähten ab. Wenn sich Abpraller häufen, prüf zuerst die Spitzen und den Zustand des Boards und erst dann deinen Wurf. Das ist Herstellerpraxis, keine Studienlage – aber ein Blick kostet nur Sekunden.</p>
<p><b>Schäfte:</b> Locker gewordene Schäfte verändern das Flugverhalten. Dreh sie vor jeder Einheit kurz nach. Ein verbogener Schaft lässt den Dart eiern.</p>
<p><b>Flights:</b> Eingerissene oder ausgefranste Flights machen den Flug unruhig. Ein Ersatzsatz in der Tasche kostet wenig und erspart dir verfälschte Ergebnisse.</p>
<p><b>Die Nummern-Methode:</b> Markiere deine drei Darts mit 1, 2 und 3, zum Beispiel mit einem Stift am Flight. Kommt ein Ausreißer immer vom selben Dart, liegt es sehr wahrscheinlich am Material. Kommt er mal von diesem, mal von jenem, ist es eher ein Thema deines Wurfs.</p>
<p>Und denk an die Regel aus dem Tagebuch: kein Ausrüstungswechsel in den ersten Wochen. Kaputte Teile ersetzt du durch gleiche. Das ist kein Wechsel, sondern Pflege.</p>` }
    ],
    fehler: [
      { bild: 'Nach dem Holen der Darts stehst du jedes Mal ein bisschen anders.', ursache: 'Das Setup ist noch kein Automatismus; der Kopf ist schon beim nächsten Wurf.', korrektur: 'Vor jeder Aufnahme der Fünf-Punkte-Check, beginnend mit „Fuß in die Marke“. Lieber zwei Sekunden länger als ein Wurf aus einem halben Setup.' },
      { bild: 'Der Griff rutscht im Lauf der Aufnahme nach vorn oder hinten.', ursache: 'Der Daumen hat keinen festen Bezugspunkt am Barrel.', korrektur: 'Schwerpunkt mit einem kleinen Stiftpunkt markieren und den Dart aus der freien Hand immer auf dieselbe Weise in die Wurfhand nehmen.' },
      { bild: 'Nach einer schwachen Aufnahme greifst du spontan anders oder stellst dich um.', ursache: 'Ungeduld während der Umbau-Delle.', korrektur: 'Änderungen nur nach Plan: frühestens nach 50–100 Darts und immer nur eine. Einzelne Aufnahmen sind Zufall.' },
      { bild: 'Die Schultern wandern im Lauf der Einheit nach oben, der Nacken wird fest.', ursache: 'Unbewusste Anspannung, oft weil du dich auf Treffer statt auf den Ablauf konzentrierst.', korrektur: 'Vor jeder Aufnahme die Schultern einmal bewusst hochziehen und fallen lassen. „Schultern locker“ gehört fest in den Check.' },
      { bild: 'Plötzlich häufen sich Abpraller.', ursache: 'Häufig stumpfe oder zu glatte Spitzen, lockere Schäfte oder ein ausgeleiertes Segment.', korrektur: 'Material prüfen und das Board gegebenenfalls drehen – erst danach an der Technik zweifeln.' }
    ],
    merke: ['Setup = alles, was steht, bevor sich der Arm bewegt.', 'Fünf Punkte: Fuß, Gewicht, Schultern, Griff, Druck.', 'Jetzt kommt Wiederholung vor Abwechslung.', 'Umbau-Delle aushalten – urteilen erst nach 50–100 Darts.']
  },
  aufwaermen: { text: 'Schultern und Handgelenke kreisen, Unterarme je 15 Sekunden dehnen. Dann dreimal ohne Dart den Fünf-Punkte-Check durchgehen und 3 lockere Aufnahmen auf die 20 werfen.', minuten: 5 },
  drills: [
    { id: 't3-d1', titel: 'Setup-Check vor jeder Aufnahme', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Vor jeder Aufnahme gehst du die fünf Punkte durch: Fuß, Gewicht, Schultern, Griff, Druck. Erst wenn alle fünf stimmen, wirfst du. Merkst du mitten in der Aufnahme, dass ein Punkt verrutscht ist, setzt du ab und korrigierst.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Setup-Check (von 45)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Sprich die fünf Punkte anfangs leise mit. Nach ein paar Aufnahmen reicht ein kurzer innerer Blick von den Füßen bis zu den Fingerspitzen.',
      varianten: { leichter: '10 Aufnahmen und ein verkürzter Check mit drei Punkten (Fuß, Griff, Druck).', schwerer: '20 Aufnahmen und zusätzlich jede Aufnahme notieren, bei der du den Check abgekürzt hast.' } },
    { id: 't3-d2', titel: 'Blind ins Setup', minuten: 10, prio: 2,
      wie: `<p><b>15 Durchgänge:</b> Stell dich mit geschlossenen Augen an die Oche, nimm deinen Stand ein und greif den Dart. Erst dann öffnest du die Augen und prüfst: Steht der Fuß genau in der Marke? Sitzt der Daumen an seiner Stelle? Danach wirfst du mit offenen Augen <b>eine Aufnahme</b> auf die 20.</p><p>Eintragen: Durchgänge, in denen Fuß und Griff ohne Korrektur stimmten.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Durchgänge mit Fuß und Griff ohne Korrektur (von 15)' },
      ziel: { leicht: 6, normal: 9, schwer: 12 },
      tipp: 'Steht der Fuß oft zu weit vorn, tastet dein Körper nach der Oche als Orientierung. Ziel ist, dass sich die richtige Position von innen richtig anfühlt.',
      varianten: { leichter: 'Nur den Stand blind einnehmen, den Griff mit offenen Augen.', schwerer: 'Nach dem Öffnen der Augen nichts mehr korrigieren und die Aufnahme so werfen, wie du stehst – Darts im 20er-Segment zusätzlich notieren.' } },
    { id: 't3-d3', titel: 'Griff ohne Hinsehen', minuten: 12, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Vor jedem Dart nimmst du ihn aus der freien Hand und setzt den Griff, ohne auf die Wurfhand zu schauen – dein Blick bleibt am Board. Erst kurz vor dem Wurf kontrollierst du mit einem schnellen Blick, ob der Griff stimmt. Musstest du nachgreifen, machst du einen Strich.</p><p>Eintragen: Darts, bei denen der Griff ohne Nachgreifen saß.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts mit Griff ohne Nachgreifen (von 45)' },
      ziel: { leicht: 24, normal: 31, schwer: 38 },
      tipp: 'Ein kleiner Stiftpunkt am Schwerpunkt hilft den Fingern, ihre Stelle zu ertasten. Mit der Zeit findest du den Punkt auch ohne Markierung.',
      varianten: { leichter: '10 Aufnahmen; ein kurzer Blick auf die Hand beim Greifen ist erlaubt.', schwerer: 'Ein Dart zählt nur, wenn der Griff ohne Nachgreifen saß und der Dart im 20er-Segment steckt.' } },
    { id: 't3-d4', titel: 'Großer Block auf die 20', minuten: 12, prio: 3,
      wie: `<p><b>60 Darts (20 Aufnahmen)</b> auf die 20, aufgeteilt in vier Blöcke à 5 Aufnahmen. Nach jedem Block notierst du die Darts im 20er-Segment und atmest einmal durch. So siehst du, ob du dich innerhalb der Einheit steigerst oder gegen Ende nachlässt.</p><p>Eintragen: Darts im 20er-Segment aus allen 60 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60, vier Blöcke)' },
      ziel: { leicht: 15, normal: 21, schwer: 28 },
      tipp: 'Ist Block 4 deutlich schwächer als Block 2 oder 3, war die Konzentration aufgebraucht – ein Hinweis, lange Einheiten mit Pausen zu planen.',
      varianten: { leichter: 'Drei Blöcke à 5 Aufnahmen; den fehlenden Block nicht mitzählen und das Ergebnis mit 4/3 grob hochrechnen.', schwerer: 'Zielpunkt Triple-Mitte und die Triple-Treffer pro Block zusätzlich notieren.' } },
    { id: 't3-d5', titel: 'Video-Check von außen', minuten: 10, prio: 3,
      wie: `<p>Stell dein Handy so auf, dass es dich <b>von hinten</b> filmt (siehe Vertiefung). Wirf <b>15 Aufnahmen</b> auf die 19, Zielpunkt Triple-Mitte. Nach Aufnahme 5 und 10 schaust du kurz ins Video: Laufen Schulter, Ellenbogen und Dart auf einer Linie zum Ziel? Die letzten 5 Aufnahmen filmst du von der Seite.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Schau dir die Videos nicht nach jeder Aufnahme an – zwei kurze Kontrollen reichen. Notiere pro Blickwinkel nur einen Punkt.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Alle drei Blickwinkel (hinten, Seite, Griff) in einer Einheit und je eine Notiz pro Blickwinkel.' } },
    { id: 't3-d6', titel: '20 und Bull im Wechsel', minuten: 10, prio: 3,
      wie: `<p><b>16 Aufnahmen</b> im Wechsel: eine Aufnahme auf die 20 (Zielpunkt Triple-Mitte), eine auf das Bull. Die Füße bleiben in der Marke, das Setup ist bei beiden Zielen identisch – nur Blick und Arm richten sich neu aus.</p><p>Eintragen: Darts im 20er-Segment plus Darts in Bull oder Single-Bull.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts in der 20 bzw. in Bull/Single-Bull (von 48)' },
      ziel: { leicht: 7, normal: 11, schwer: 15 },
      tipp: 'Am Bull siehst du gut, ob dein Trefferbild nach oben, unten oder zur Seite verschoben ist. Notiere die Richtung – sie hilft dir in den nächsten Tagen.',
      varianten: { leichter: 'Beim Bull zählt jeder Dart innerhalb des Triple-Rings.', schwerer: 'Beim Bull zählt nur das Bullseye (50).' } },
    { id: 't3-d7', titel: 'Ruhige Serie auf die 18', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 18, Zielpunkt Triple-Mitte. Die 18 liegt oben rechts. Bei seitlichen Zielen verändert sich der Griff leicht unbemerkt, oder der Oberkörper dreht mit. Darum vor jeder Aufnahme der Fünf-Punkte-Check und nach jeder Aufnahme ein kurzer Blick auf den Griff. Linkshänder können stattdessen die 12 oben links nehmen, wenn sie sich ungewohnter anfühlt.</p><p>Eintragen: Darts im 18er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 18er-Segment (von 45)' },
      ziel: { leicht: 9, normal: 14, schwer: 19 },
      tipp: 'Landen die Fehlwürfe oft in der 4 oder der 1, prüf zuerst, ob deine Füße noch in der Marke stehen – nicht den Arm.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Abwechselnd eine Aufnahme auf die 18 und eine auf die 20, beide getrennt zählen und nur die 18er eintragen.' } }
  ],
  challenge: { id: 't3-c', titel: 'Setup-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte. Vor jeder Aufnahme der Fünf-Punkte-Check. Zähle die tatsächlichen Punkte jeder Aufnahme und trage die Summe ein. Vergleiche mit Tag 1 und Tag 2 – und denk an die Umbau-Delle.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 165, silber: 225, gold: 295 } },
  reflexion: 'Welcher der fünf Setup-Punkte rutscht dir am häufigsten weg – und in welchem Moment merkst du es?',
  hausaufgabe: 'Nimm dreimal am Tag ohne Board dein komplettes Setup ein: Stand, Gewicht, Schultern, Griff am Schwerpunkt, Druck 3 bis 4. Halte es zehn Sekunden und lös es wieder. Je öfter du das tust, desto schneller sitzt es am Board.'
},
{
  tag: 4, stufe: 1, titel: 'Zielen und Augendominanz', fokus: 'zielen', minuten: 40, test: false,
  lektion: {
    html: `<p>Stand und Griff stehen. Heute klären wir, wohin du eigentlich schaust – und womit. Zielen im Darts ist kein Kimme-und-Korn wie beim Gewehr. Du bringst den Dart in eine Linie zwischen Auge und Ziel, lässt den Blick auf einem Punkt ruhen und wirfst entlang dieser Linie.</p>
<p><b>Dein Führungsauge.</b> Fast jeder Mensch hat ein dominantes Auge, das beim Zielen die Führung übernimmt. Du findest es mit dem Dreieck-Test (auch Miles-Test genannt): Arme ausstrecken, mit Daumen und Zeigefingern ein kleines Dreieck formen und mit beiden Augen offen das Bull darin einrahmen. Dann ein Auge schließen. Bleibt das Bull im Dreieck, ist das offene Auge dein Führungsauge.</p>
<p><b>Der Dart läuft vor dem Führungsauge.</b> Die meisten Rechtshänder sind auch rechtsäugig – dann setzt du den Dart vor dem rechten Auge an, und die Linie Auge–Dart–Ziel ist ganz natürlich. Bist du Rechtshänder mit linkem Führungsauge („Kreuzdominanz“), kann es helfen, den Dart weiter zur Gesichtsmitte zu führen oder den Stand anzupassen. Ob das bei dir besser funktioniert, ist nicht wissenschaftlich geklärt: Probier es aus und vergleiche.</p>
<p><b>Klein zielen, klein verfehlen.</b> Wer auf „die 20“ zielt, zielt auf eine große Fläche – und streut über die ganze Fläche. Wer auf einen kleinen Punkt zielt, etwa die Mitte der Triple 20, verfehlt diesen Punkt zwar meistens, landet aber häufiger in der Nähe. Such dir vor jedem Dart einen konkreten Punkt, nicht ein Feld.</p>
<p><b>Blick bleibt am Ziel.</b> Schau nicht dem Dart hinterher und nicht auf deine Hand. Dein Blick rastet auf dem Punkt ein, bevor die Wurfbewegung beginnt, und bleibt dort, bis der Dart steckt. Wenn du einmal eingerastet bist, korrigierst du nicht mehr hin und her – du wirfst.</p>
<p><b>Warum das so wichtig ist:</b> Ein fester Blickpunkt macht deine Wurfrichtung reproduzierbar. Dein Gehirn steuert den Arm zu dem, was das Auge fixiert. Ist der Blick unruhig, wird auch die Bewegung unruhig.</p>
<p>Heute bestimmst du dein Führungsauge, testest zwei Ansatzpunkte des Darts und übst, auf Punkte statt auf Flächen zu zielen.</p>`,
    vertiefung: [
      { titel: 'Der Dreieck-Test Schritt für Schritt – und was Kreuzdominanz bedeutet', html: `<p>Der Dreieck-Test ist ein etablierter Test zur Augendominanz, der auch in anderen Sportarten genutzt wird. So geht er sauber: Stell dich an die Oche. Streck beide Arme aus und lege die Hände so übereinander, dass zwischen Daumen und Zeigefingern ein kleines Dreieck entsteht. Rahme mit beiden offenen Augen das Bull ein. Schließ jetzt das linke Auge: Bleibt das Bull im Dreieck, ist rechts dominant. Springt es heraus, mach die Gegenprobe mit dem rechten Auge.</p>
<p>Wiederhole den Test zwei- bis dreimal, auch mit wechselndem Ziel. Bei manchen Menschen ist die Dominanz nicht eindeutig. Das ist kein Problem – dann ist der Ansatzpunkt in der Gesichtsmitte oft ein guter Kompromiss.</p>
<p><b>Kreuzdominanz</b> heißt: Wurfhand und Führungsauge liegen auf verschiedenen Seiten. Trainer berichten, dass solche Spieler manchmal systematisch versetzt zielen, weil die Ziellinie nicht vom Wurfarm aus gesehen wird. Typisches Zeichen: Das Trefferbild liegt dauerhaft seitlich neben dem Ziel, obwohl Stand und Arm sauber wirken.</p>
<p>Lösungen aus der Praxis sind ein Ansatz weiter zur Gesichtsmitte, eine leichte Drehung im Stand oder ein bewusst angepasster Zielpunkt. Wichtig: Der Zusammenhang zwischen Kreuzdominanz und Trefferbild ist im Darts nicht wissenschaftlich belegt. Nimm es als Hypothese, die du mit deinen eigenen Zahlen prüfst. Genau dafür ist der heutige Vergleichs-Drill da.</p>` },
      { titel: 'Wissenschaft: Was man über den „ruhigen Blick“ weiß', html: `<p>In der Sportwissenschaft gibt es ein Konzept namens <b>Quiet Eye</b>: die letzte ruhige Fixation auf das Ziel, die kurz vor der entscheidenden Bewegung beginnt. Im Golf ist das gut untersucht. Eine Studie mit 40 Golfern (Moore und Kollegen, 2012) zeigte, dass Quiet-Eye-Training beim Putten zu besseren Leistungen führte, auch unter Druck.</p>
<p>Im Darts ist die Lage gemischter. In einer Studie verglich man 13 geübte mit 16 weniger geübten Spielern (Rienhoff und Kollegen, 2012): Die Geübten waren genauer und hatten tendenziell einen längeren ruhigen Blick, aber der Unterschied war statistisch nicht eindeutig. In einer Anfängerstudie (Querfurth und Kollegen, 2016) hing ein längerer ruhiger Blick nicht mit besseren Treffern zusammen. Und in einer Trainingsstudie mit 36 Anfängern (Neugebauer und Kollegen, 2020) verlängerte gezieltes Blicktraining den ruhigen Blick deutlich – die Genauigkeit verbesserte sich aber nicht stärker als in den Vergleichsgruppen.</p>
<p><b>Was heißt das für dich?</b> Einen festen Punkt fixieren und den Blick ruhig halten gehört zu einer guten Routine und schadet sicher nicht. Aber wir versprechen dir keine Wunder-Trefferquote durch eine Blicktechnik. Der Wert liegt darin, dass ein fester Blickpunkt jeden Wurf gleicher macht – und Gleichheit ist das, was wir in dieser Stufe aufbauen.</p>
<p>Diese ehrliche Einordnung wirst du im ganzen Kurs finden: Was belegt ist, sagen wir. Was Erfahrung ist, nennen wir Erfahrung.</p>` },
      { titel: 'Vom großen Feld zum kleinen Punkt: Ziele schrittweise verkleinern', html: `<p>Für echte Einsteiger kann selbst das 20er-Segment am Anfang zu klein sein, um sinnvolles Feedback zu bekommen. Ein bewährter Tipp eines früheren PDC-Profis lautet deshalb: Ziel schrittweise verkleinern. Erst auf die obere Hälfte der Scheibe zielen, dann auf ein Viertel, dann auf ein Segment und schließlich auf einen Punkt im Segment.</p>
<p>Der Gedanke dahinter: Du sollst Erfolgserlebnisse haben, die etwas bedeuten. Wenn du drei Darts in die obere Hälfte bringst, hast du die Höhe kontrolliert. Wenn du drei Darts in den Fächer um die 20 bringst, hast du die Richtung kontrolliert. Erst dann lohnt es sich, das Segment ernsthaft zu jagen.</p>
<p>Diese Stufen findest du im heutigen Drill „Ziel verkleinern“. Wer schon weiter ist, rast durch die ersten Stufen in wenigen Aufnahmen und verbringt die meiste Zeit auf der letzten. Wer noch ganz am Anfang steht, sammelt auf den ersten Stufen Sicherheit.</p>
<p><b>Der kleinste Punkt:</b> Ab heute zielst du bei jedem Wurf auf die 20 auf die Mitte der Triple 20, auch wenn du sie noch selten triffst. Sie liegt im oberen Teil des 20er-Segments: Ein Dart, der etwas zu tief kommt, landet im inneren Single-Feld (zwischen Bull und Triple); einer, der zu hoch kommt, im großen äußeren Single-Feld (zwischen Triple und Doppel) oder in der Doppel-20. Du verschenkst mit diesem Zielpunkt also wenig – und gewöhnst dich an das Ziel, das später dein Hauptziel beim Scoring wird.</p>` },
      { titel: 'Sehen, Licht und Brille: die Basis für sauberes Zielen', html: `<p>Was du nicht scharf siehst, kannst du nicht präzise anvisieren. Klingt banal, wird aber oft übersehen. In der oben genannten Studie mit geübten und weniger geübten Spielern verloren vor allem die weniger Geübten an Konstanz, wenn ihnen der zentrale Teil des Sichtfelds fehlte. Gute Sicht auf das Ziel ist also Grundhygiene.</p>
<p><b>Prüf deine Sicht:</b> Stell dich an die Oche und lies die Drähte rund um die Triple 20. Siehst du klar, wo das Triple-Feld beginnt und endet? Siehst du die Zahlen am Rand scharf? Wenn die Segmente verschwimmen, lohnt sich ein Sehtest beim Optiker – das ist keine Darts-Frage, sondern eine Gesundheitsfrage, und dieser Kurs ersetzt keine ärztliche Beratung.</p>
<p><b>Brillenträger</b> sollten darauf achten, durch die Mitte des Glases zu schauen, nicht über den Rand. Ein Ansatz des Darts weiter oben im Gesicht kann dabei helfen.</p>
<p><b>Licht:</b> Schatten auf dem Ziel verändern, wie du einen Punkt wahrnimmst. Wenn dein eigener Dart einen Schatten auf das Triple wirft, wird der nächste Zielpunkt unklar. Gleichmäßiges Licht von vorn oder ringförmig ist ideal. Notiere dir heute, ob du beim Zielen irgendwo Schatten oder Blendung bemerkst, und behebe es, bevor du an deiner Technik zweifelst.</p>` },
      { titel: 'Praxis: Die Ziellinie in drei Schritten', html: `<p>Hier ist ein einfacher Ablauf, mit dem du ab heute jeden Dart anvisierst. Er dauert nur zwei bis drei Sekunden und wird mit der Zeit automatisch.</p>
<p><b>1. Punkt wählen:</b> Noch bevor du den Arm hebst, legst du fest, wohin der Dart soll – nicht „die 20“, sondern „Mitte Triple 20“. Bei anderen Zahlen ist es die Mitte des großen Single-Felds oder des Triples.</p>
<p><b>2. Dart in die Linie bringen:</b> Heb den Dart vor dein Führungsauge (oder deinen gewählten Ansatzpunkt). Spitze, Auge und Zielpunkt liegen jetzt auf einer Linie. Der Dart ist nicht in der Bildmitte, sondern etwas seitlich – das ist normal.</p>
<p><b>3. Einrasten und werfen:</b> Der Blick bleibt auf dem Punkt. Kein Nachjustieren, kein Hin und Her. Wenn sich die Linie falsch anfühlt, setz lieber ab und beginne neu, statt mit einem unsicheren Gefühl zu werfen.</p>
<p>Ein häufiger Fehler ist das „Zielen mit dem Dart“: Man starrt auf die eigene Dartspitze statt auf das Board. Dann wird der Arm zum Zielfernrohr und die Bewegung steif. Dein Blick gehört dem Ziel; der Dart ist nur unscharf im Vordergrund. Probier im Drill „Ziellinie ohne Korrektur“ ganz bewusst, wie es sich anfühlt, nach dem Einrasten einfach loszulassen.</p>` }
    ],
    fehler: [
      { bild: 'Die Darts liegen dauerhaft seitlich neben dem Ziel, obwohl Stand und Arm ruhig wirken.', ursache: 'Möglicherweise Kreuzdominanz oder ein Ansatzpunkt, der nicht zum Führungsauge passt.', korrektur: 'Dreieck-Test machen, dann Ansatz vor dem Führungsauge und zur Gesichtsmitte je 5 Aufnahmen vergleichen.' },
      { bild: 'Du schaust dem Dart hinterher oder auf deine Hand.', ursache: 'Der Blick ist nicht auf einem festen Punkt eingerastet.', korrektur: 'Bewusst den Zielpunkt fixieren und den Blick dort halten, bis der Dart steckt. Leise „Punkt“ sagen hilft.' },
      { bild: 'Vor jedem Wurf wackelt der Dart lange hin und her, bevor du loslässt.', ursache: 'Übertriebenes Nachkorrigieren – du suchst die perfekte Linie und verkrampfst.', korrektur: 'Einmal einrasten, dann werfen. Wenn es sich falsch anfühlt: absetzen und komplett neu ansetzen.' },
      { bild: 'Die Darts streuen über das ganze Segment und darüber hinaus.', ursache: 'Du zielst auf eine Fläche („die 20“) statt auf einen Punkt.', korrektur: 'Immer einen konkreten Punkt wählen, zum Beispiel die Mitte der Triple 20.' },
      { bild: 'Auf die 20 klappt es ordentlich, auf andere Zahlen kaum.', ursache: 'Ziellinie nur für ein Ziel eingeübt, bei anderen Zielen verändert sich der Ansatz.', korrektur: 'Bei jedem Ziel denselben Drei-Schritte-Ablauf nutzen und den Drill mit wechselnden Zielen einbauen.' }
    ],
    merke: ['Führungsauge kennen: Der Dart läuft davor.', 'Auf einen Punkt zielen, nicht auf ein Feld.', 'Einmal einrasten, dann nicht mehr korrigieren.', 'Blick bleibt am Ziel, bis der Dart steckt.']
  },
  aufwaermen: { text: 'Schultern und Handgelenke lockern. Fuß in die Marke, dann 3 lockere Aufnahmen auf die 20 und 2 Aufnahmen auf das Bull. Bei jedem Dart bewusst einen kleinen Zielpunkt suchen.', minuten: 5 },
  drills: [
    { id: 't4-d1', titel: 'Punkt statt Fläche', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20. Zielpunkt ist immer die Mitte der Triple 20. Vor jedem Dart sagst du leise „Punkt“ und siehst nur noch diesen Punkt. Der Blick bleibt dort, bis der Dart steckt.</p><p>Eintragen: Darts im 20er-Segment (Single, Double und Triple zählen).</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wenn du merkst, dass du auf die Dartspitze statt aufs Board schaust, setz ab und beginne neu – der Blick gehört dem Ziel.',
      varianten: { leichter: '10 Aufnahmen, Zielpunkt Mitte des großen Single-Felds.', schwerer: 'Zusätzlich alle Treffer im Triple-Ring der 20 separat notieren.' } },
    { id: 't4-d2', titel: 'Augen-Test und Ansatzvergleich', minuten: 10, prio: 2,
      wie: `<p>Mach den Dreieck-Test aus der Lektion zweimal. Wirf danach <b>5 Aufnahmen</b> auf die 20 mit dem Dart vor deinem Führungsauge und <b>5 Aufnahmen</b> mit dem Dart weiter zur Gesichtsmitte. Notiere für beide Varianten die Treffer im Segment und welche Variante gerader fliegt.</p><p>Eintragen: Darts im 20er-Segment aus beiden Varianten zusammen.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment (von 30, beide Ansätze)' },
      ziel: { leicht: 7, normal: 11, schwer: 15 },
      tipp: 'Die Unterschiede nach 15 Darts sind klein und zufällig. Achte besonders auf die seitliche Lage: Liegt eine Variante deutlich mittiger, ist das ein Hinweis.',
      varianten: { leichter: 'Nur der Dreieck-Test und 5 Aufnahmen vor dem Führungsauge.', schwerer: 'Beide Varianten je 8 Aufnahmen und zusätzlich auf die 19.' } },
    { id: 't4-d3', titel: 'Ziel verkleinern', minuten: 12, prio: 2,
      wie: `<p>Drei Stufen, jede braucht <b>2 erfolgreiche Aufnahmen</b> (müssen nicht direkt hintereinander sein):</p><ol><li>Alle 3 Darts in der oberen Boardhälfte (über der waagerechten Linie zwischen 11 und 6).</li><li>Alle 3 Darts im Fächer 12–5–20–1–18.</li><li>Mindestens 2 Darts im 20er-Segment.</li></ol><p>Zielpunkt ist immer die Triple 20. Zähle alle Darts, bis Stufe 3 zweimal geschafft ist. Höchstens 25 Aufnahmen – schaffst du es nicht, trage 75 ein.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für alle drei Stufen (max. 75)' },
      ziel: { leicht: 66, normal: 48, schwer: 33 },
      tipp: 'Bleibst du auf Stufe 1 hängen, gehen die Darts eher nach unten weg – kein Grund zur Sorge, das ist das Thema der kommenden Tage.',
      varianten: { leichter: 'Jede Stufe braucht nur 1 erfolgreiche Aufnahme.', schwerer: 'Stufe 3: alle 3 Darts im 20er-Segment.' } },
    { id: 't4-d4', titel: 'Drei Ziele', minuten: 10, prio: 3,
      wie: `<p>Je <b>5 Aufnahmen</b> auf die 20, die 19 und die 18 (Zielpunkt jeweils die Triple-Mitte). Die Füße bleiben in der Marke, nur Blick und Arm richten sich neu aus. Vor jeder Aufnahme den neuen Punkt bewusst wählen.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im jeweiligen Zielsegment (von 45)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Die 19 liegt unten links (für Rechtshänder oft etwas angenehmer), die 18 oben rechts. Wenn eine Zahl deutlich schwächer ist, notiere sie für später.',
      varianten: { leichter: 'Nur 20 und 19, je 7 Aufnahmen.', schwerer: 'Innerhalb jeder Aufnahme wechseln: Dart 1 auf 20, Dart 2 auf 19, Dart 3 auf 18.' } },
    { id: 't4-d5', titel: 'Aufkleber-Ziel', minuten: 12, prio: 3,
      wie: `<p>Klebe einen kleinen Punkt (Aufkleber oder Klebeband-Stück, etwa 5 mm) in die Mitte des inneren Single-Felds der 20 – zwischen Bull und Triple-Ring. Wirf <b>15 Aufnahmen</b> genau auf diesen Punkt.</p><p>Eintragen: Darts, die im inneren Single-Feld der 20 stecken (zwischen Single-Bull und Triple-Ring).</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im inneren Single-Feld der 20 (von 45)' },
      ziel: { leicht: 8, normal: 13, schwer: 18 },
      tipp: 'Je kleiner der Punkt, desto ruhiger wird oft der Blick. Wenn der Aufkleber abfällt, nimm einen neuen – nicht weiterwerfen ohne klaren Punkt.',
      varianten: { leichter: 'Gezählt wird das ganze 20er-Segment.', schwerer: 'Nur Darts zählen, die höchstens eine Fingerbreite vom Aufkleber entfernt stecken.' } },
    { id: 't4-d6', titel: 'Vier Himmelsrichtungen', minuten: 12, prio: 3,
      wie: `<p>Vier Runden: In jeder Runde wirfst du je <b>1 Aufnahme</b> auf die 20 (oben), die 6 (rechts), die 3 (unten) und die 11 (links). Zielpunkt ist jeweils die Mitte des großen Single-Felds. Das sind 16 Aufnahmen, 48 Darts.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts im jeweiligen Zielsegment (von 48)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Viele Spieler treffen eine Seite deutlich schlechter. Das ist wertvolle Information über Stand und Ziellinie – notiere die schwächste Richtung.',
      varianten: { leichter: 'Nur drei Runden.', schwerer: 'Zusätzlich die schrägen Richtungen 18, 15, 7 und 12 in jeder Runde.' } },
    { id: 't4-d7', titel: 'Ziellinie ohne Korrektur', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte). Ablauf bei jedem Dart: Punkt wählen, Dart in die Linie bringen, einrasten – und dann ohne jedes Nachjustieren werfen. Fühlt sich die Linie falsch an, setzt du ab und beginnst neu.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Wenn du mehr als zweimal pro Aufnahme absetzt, verkrampfst du. Vertrau der Linie – der erste Eindruck ist oft der beste.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Feste Zeit: vom Einrasten bis zum Loslassen höchstens etwa eine Sekunde.' } }
  ],
  challenge: { id: 't4-c', titel: 'Zielwechsel-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> im Wechsel: Aufnahme 1 auf die Triple 20, Aufnahme 2 auf die Triple 19 und so weiter. Vor jeder Aufnahme den Punkt bewusst neu wählen. Zähle die tatsächlichen Punkte aller 10 Aufnahmen.</p>`,
    eingabe: { typ: 'punkte', max: 1755, label: 'Gesamtpunkte nach 10 Aufnahmen (20 und 19 im Wechsel)' },
    medaillen: { bronze: 160, silber: 220, gold: 290 } },
  reflexion: 'Wo war dein Blick in dem Moment, in dem der Dart deine Hand verlassen hat – auf dem Punkt, auf dem Dart oder irgendwo dazwischen?',
  hausaufgabe: 'Mach den Dreieck-Test an drei verschiedenen Orten (zum Beispiel mit einem Lichtschalter als Ziel) und notiere dein Führungsauge. Wenn du beim Lesen von Zahlen in 2,4 m Entfernung unsicher bist, plane einen Sehtest ein.'
},
{
  tag: 5, stufe: 1, titel: 'Die Wurfbewegung: Ellenbogen als Drehpunkt', fokus: 'wurf', minuten: 45, test: false,
  lektion: {
    html: `<p>Stand, Griff und Ziellinie sind gesetzt. Heute kommt der Motor: die Wurfbewegung selbst. Die gute Nachricht vorweg: Sie ist einfacher, als viele denken. Du brauchst weder Kraft noch Schwung aus dem ganzen Körper. Ein Dart wiegt gut 20 Gramm und muss nur 2,37 Meter weit fliegen.</p>
<p><b>Das Grundmodell.</b> Unter Trainern gibt es einen breiten Konsens: Oberarm und Schulter bleiben weitgehend ruhig. Der <b>Ellenbogen ist der Drehpunkt</b>, und der Unterarm schwingt wie ein Pendel – zurück Richtung Gesicht (Ausholen) und dann nach vorn zum Ziel. Der Rest des Körpers bleibt still, die Füße bleiben am Boden.</p>
<p><b>Wer macht was?</b> Eine hilfreiche Faustregel aus der Trainerpraxis: Der Ellenbogen bestimmt die waagerechte Linie (links/rechts), Hand und Finger bestimmen die senkrechte Linie (hoch/tief). Bricht dein Ellenbogen zur Seite aus, landet der Dart seitlich. Sackt er ab, landet der Dart tief.</p>
<p><b>Der Ellenbogen darf sich am Ende heben.</b> Viele gute Werfer fixieren den Ellenbogen nicht starr, sondern lassen ihn gegen Ende der Bewegung leicht nach oben gehen. Wichtig ist die Reihenfolge: erst das Pendel des Unterarms, dann – im Vorschwung – darf der Ellenbogen nachziehen. Was nie passieren sollte: Der Ellenbogen sackt beim Ausholen nach unten.</p>
<p><b>Gleichmäßig beschleunigen.</b> Wirf nicht hart, aber auch nicht zögerlich. Eine kleine Studie fand, dass bewusst vorsichtigeres Werfen den mittleren Abstand zum Ziel kaum verringert. Ein flüssiges, gleichmäßiges Tempo, das du jedes Mal ähnlich hinbekommst, ist der Schlüssel.</p>
<p><b>Warum das so wichtig ist:</b> Je weniger Gelenke sich bewegen, desto weniger kann schiefgehen. Wer aus Schulter, Rumpf und Handgelenk gleichzeitig wirft, muss drei Bewegungen perfekt timen. Wer aus dem Ellenbogen pendelt, hat im Wesentlichen eine Bewegung zu wiederholen.</p>
<p>Heute übst du die Bewegung zuerst aus kurzer Distanz, wo du dich ganz auf den Ablauf konzentrieren kannst, und überträgst sie dann an die Oche. Kraft spielt dabei keine Rolle: Wenn der Dart aus 1,5 Metern ankommt, kommt er mit fast derselben Bewegung auch aus 2,37 Metern an.</p>`,
    vertiefung: [
      { titel: 'Biomechanik: Pendel, Hebel und warum weniger mehr ist', html: `<p>Stell dir deinen Arm als zwei Hebel vor: Oberarm und Unterarm, verbunden durch das Ellenbogengelenk. Wenn der Oberarm ruhig in der Luft steht, bleibt als bewegliches Teil fast nur der Unterarm übrig, der um den Ellenbogen schwingt. Die Hand beschreibt dabei einen Bogen. Irgendwo auf diesem Bogen öffnen sich die Finger, und der Dart fliegt.</p>
<p>Der Vorteil dieser Bauweise: Die Bahn der Hand ist bei jedem Wurf fast gleich, weil sie durch die Länge des Unterarms vorgegeben ist. Wenn dagegen auch die Schulter mitarbeitet, verlängert und verschiebt sich die Bahn bei jedem Wurf ein wenig anders.</p>
<p><b>Ausholen:</b> Der Unterarm kommt zurück, die Hand mit dem Dart nähert sich dem Gesicht. Wie weit, ist individuell – manche holen kurz aus, andere fast bis zum Auge. Entscheidend ist, dass es jedes Mal gleich weit ist. <b>Vorschwung:</b> Der Unterarm beschleunigt nach vorn. <b>Loslassen:</b> Der Dart verlässt die Hand, bevor der Arm ganz gestreckt ist. <b>Durchschwingen:</b> Der Arm läuft weiter Richtung Ziel – dazu an Tag 7 mehr.</p>
<p>Eine kleine Videoanalyse mit nur sieben Teilnehmenden (ein noch nicht begutachteter Fachartikel von 2026) beschreibt bei einem Referenzprofi genau dieses Muster: Der Ellenbogen bleibt beim Ausholen fast fest und hebt sich erst kurz vor dem Loslassen leicht an. Bei Amateuren wurde zu viel Ellenbogenbewegung als typische Abweichung markiert. Die Stichprobe ist winzig – aber das Ergebnis passt zum Trainerwissen.</p>` },
      { titel: 'Wissenschaft: Timing oder Tempo – was entscheidet?', html: `<p>Lange galt im Darts der „perfekte Loslass-Moment“ als größtes Geheimnis. Die Forschung zeichnet ein etwas anderes Bild. Eine viel zitierte Laborstudie (Smeets, Frens und Brenner, 2002) trägt sogar den Titel, dass Timing nicht der begrenzende Faktor sei. Die Werfer gestalteten ihre Bewegung offenbar so, dass sich Fehler in der <b>Geschwindigkeit</b> weniger auswirken, und sie passten den Loslass-Zeitpunkt an kleine Fehler der Handbewegung an.</p>
<p>Eine Hochgeschwindigkeitsstudie mit acht erfahrenen Spielern (Tran, Yano und Kondo, 2019) fand zwei erfolgreiche Strategien: entweder eine Bewegung mit großem „Zeitfenster“, in dem der Loslass-Zeitpunkt weniger kritisch ist, oder sehr präzises Timing. Das große Zeitfenster hing mit einer zügigen Handgelenksbewegung und höherer Abwurfgeschwindigkeit zusammen – am Ellenbogen fand man solche Zusammenhänge nicht.</p>
<p>Und eine Studie zu Tempo und Genauigkeit (van den Tillaar und Aune, 2019) zeigte: Wenn Werfer bewusst auf Genauigkeit achteten, wurden sie langsamer – verbessert hat sich dabei vor allem die Konstanz, weniger der mittlere Abstand zum Ziel.</p>
<p><b>Praktische Deutung</b> (eine Interpretation, nicht direkt getestet): Ein flüssiger, nicht zu langsamer Wurf mit gleichmäßiger Handbahn ist tolerant gegenüber kleinen Timingfehlern. Du musst nicht den einen magischen Moment erwischen. Du brauchst eine Bewegung mit gleichem Tempo und gleicher Bahn. Genau deshalb trainieren wir heute zuerst den Ablauf und nicht die Treffer.</p>` },
      { titel: 'Die zwei typischen Ellenbogenfehler', html: `<p><b>Fehler 1: Der Ellenbogen sackt ab.</b> Beim Ausholen sinkt der Ellenbogen nach unten, der Unterarm wirft den Dart dann von unten nach vorn. Ergebnis: Die Darts landen zu tief, bei der T20 also im inneren Single-Feld oder sogar unter dem Bull. Häufig kommt das bei Müdigkeit oder wenn man „vorsichtig“ wirft. Gegenmittel: Ellenbogen vor dem Wurf bewusst auf Höhe bringen und im Spiegel kontrollieren, dass er beim Ausholen nicht nachgibt. Die Ellenbogen-Stütze im heutigen Drill macht das Absacken spürbar.</p>
<p><b>Fehler 2: Der Ellenbogen bricht seitlich aus.</b> Bei Rechtshändern wandert er nach außen (rechts), oft „Chicken Wing“ genannt. Die Darts landen dann rechts, häufig mit Tendenz tief rechts. Linkshänder: alles gespiegelt. Ursache ist oft eine Körperausrichtung, bei der der Arm nicht natürlich auf der Linie zum Ziel laufen kann. Gegenmittel: Füße und Hüfte etwas drehen, bis der Arm ohne Zwang geradeaus schwingt, und die Bewegung erst langsam vor dem Spiegel üben.</p>
<p>Ein diagonales Muster (tief rechts oder hoch links bei Rechtshändern) deutet ebenfalls auf einen bewegten Ellenbogen hin. Wichtig: Diese Zuordnungen sind Trainerwissen, keine Laborwahrheit. Es sind die <i>häufigsten</i> Ursachen, nicht die einzigen. Teste eine Korrektur immer mit 50 bis 100 Darts, bevor du sie bewertest.</p>` },
      { titel: 'Selbstanalyse: Spiegel und Handy-Video', html: `<p>Du kannst deine eigene Wurfbewegung nicht sehen, während du wirfst – aber du kannst sie dir ansehen. Zwei einfache Werkzeuge reichen.</p>
<p><b>Der Spiegel:</b> Stell dich seitlich zu einem großen Spiegel, sodass du deinen Wurfarm im Profil siehst. Mach 20 Leerwürfe ohne Dart in Zeitlupe. Achte auf drei Dinge: Bleibt der Oberarm in derselben Höhe? Sackt der Ellenbogen beim Ausholen ab? Geht die Schulter nach vorn oder hoch? Dann dasselbe frontal: Bleibt der Ellenbogen auf einer Linie, oder wandert er zur Seite?</p>
<p><b>Das Handy-Video:</b> Leg das Handy auf Schulterhöhe seitlich neben die Oche (oder lass dich filmen) und nimm 3 Aufnahmen in Zeitlupe auf, wenn dein Handy das kann. Schau dir an, ob Ausholweite und Ellenbogenhöhe bei allen neun Darts gleich sind. Danach eine zweite Aufnahme von vorn, leicht versetzt.</p>
<p>Ein Tipp zur Auswertung: Achte nicht auf alles gleichzeitig. Wähle einen Punkt (heute den Ellenbogen) und beobachte nur ihn. Zu viel Technik-Feedback auf einmal kann eher verwirren als helfen. Sammle lieber gebündelt Eindrücke über mehrere Aufnahmen und zieh dann <b>eine</b> Schlussfolgerung. Notiere sie im Tagebuch.</p>` },
      { titel: 'Übungs-Hintergrund: Warum kurze Distanz so wirksam ist', html: `<p>Aus 1,5 Metern triffst du deutlich häufiger als von der Oche. Das ist kein Mogeln, sondern Absicht. Wenn das Ergebnis leichter wird, hat dein Kopf mehr Kapazität für die Bewegung. Du kannst auf Ellenbogen, Tempo und Durchschwingen achten, statt dich über jeden Fehlwurf zu ärgern.</p>
<p>Gleichzeitig zeigt dir die kurze Distanz, wie wenig Kraft nötig ist. Viele Einsteiger werfen an der Oche viel zu kräftig, weil sie meinen, der Dart müsse „weit“ fliegen. Wer aus kurzer Distanz ein ruhiges Tempo gefunden hat, merkt beim Zurückgehen: Der Dart kommt mit nahezu derselben Bewegung an, er fliegt nur in einem minimal höheren Bogen.</p>
<p>Diese Übung hat noch einen zweiten Vorteil: Du erlebst, wie sich ein „richtiger“ Wurf anfühlt. Dieses Gefühl nimmst du mit an die Linie. Lernforscher nennen das Transfer – das Gelernte aus der leichten Situation in die schwere übertragen. Damit das gelingt, darf sich zwischen den Distanzen nur der Abstand ändern, sonst nichts: gleicher Stand, gleicher Griff, gleiche Routine.</p>
<p>In den Drills gehst du deshalb nicht nur von kurz nach lang, sondern auch einmal zurück. Wenn es an der Oche plötzlich hakt, ist ein kurzer Abstecher auf 1,5 Meter oft der schnellste Weg, das Bewegungsgefühl zurückzuholen.</p>` }
    ],
    fehler: [
      { bild: 'Die Darts landen regelmäßig zu tief, oft im inneren Single-Feld oder unter dem Bull.', ursache: 'Der Ellenbogen sackt beim Ausholen ab oder du wirfst zu vorsichtig mit zu wenig Tempo.', korrektur: 'Ellenbogen-Stütze und Spiegel-Drill; den Arm gleichmäßig bis durch den Wurf beschleunigen.' },
      { bild: 'Die Darts landen rechts, oft tief rechts (Linkshänder: links bzw. tief links).', ursache: 'Der Ellenbogen bricht beim Wurf nach außen aus.', korrektur: 'Körperausrichtung prüfen: Füße und Hüfte so drehen, dass der Arm ohne Zwang geradeaus auf die 20 schwingt. Erst langsam vor dem Spiegel, dann am Board.' },
      { bild: 'Die Schulter geht beim Wurf mit nach vorn, der Körper „schiebt“.', ursache: 'Du wirfst aus dem ganzen Arm statt aus dem Unterarm, meist weil du zu viel Kraft einsetzt.', korrektur: 'Aus 1,5 m werfen, bis die Bewegung nur noch aus dem Unterarm kommt. Dann mit genau diesem Tempo zurück an die Oche.' },
      { bild: 'Die Ausholbewegung ist mal kurz, mal lang.', ursache: 'Kein fester Umkehrpunkt – die Hand kommt jedes Mal unterschiedlich weit zum Gesicht.', korrektur: 'Einen festen Umkehrpunkt wählen (zum Beispiel Hand auf Höhe des Kinns) und mit Schattenwürfen einschleifen.' },
      { bild: 'Die Darts fliegen in einem sehr hohen Bogen und stecken mit dem Flight nach oben.', ursache: 'Zu wenig Tempo, oft aus Angst, das Ziel zu überwerfen.', korrektur: 'Etwas zügiger werfen und den Dart flacher fliegen lassen. Tempo-Leiter nutzen, um dein bestes Tempo zu finden.' }
    ],
    merke: ['Oberarm ruhig, der Unterarm pendelt um den Ellenbogen.', 'Ellenbogen hebt sich erst am Ende – nie vorher absacken.', 'Gleichmäßig beschleunigen statt hart werfen oder schieben.', 'Was aus 1,5 m klappt, klappt mit derselben Bewegung auch an der Oche.']
  },
  aufwaermen: { text: 'Schultern kreisen, Arm locker pendeln lassen, Handgelenke kreisen. Dann 20 Schattenwürfe ohne Dart: nur den Unterarm um den Ellenbogen pendeln lassen, Oberarm ruhig. Zum Schluss 2 lockere Aufnahmen auf die 20.', minuten: 6 },
  drills: [
    { id: 't5-d1', titel: 'Kurze Distanz', minuten: 12, prio: 1,
      wie: `<p>Stell dich etwa <b>1,5 m</b> vor das Board, gleicher Stand wie an der Oche. Wirf <b>15 Aufnahmen (45 Darts)</b> auf die 20 und achte ausschließlich auf die Bewegung: Oberarm ruhig, Unterarm pendelt, gleichmäßiges Tempo. Die Treffer sind heute Nebensache.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment aus 1,5 m (von 45)' },
      ziel: { leicht: 18, normal: 24, schwer: 30 },
      tipp: 'Spürst du, wie die Schulter mitgeht? Dann wirfst du noch zu kräftig. Aus 1,5 m reicht ein ganz lockerer Schwung.',
      varianten: { leichter: 'Aus 1,2 m werfen.', schwerer: 'Aus 1,5 m, aber nur Darts im Triple-Ring oder in der oberen Hälfte des inneren Single-Felds zählen.' } },
    { id: 't5-d2', titel: 'Zurück an die Linie', minuten: 12, prio: 2,
      wie: `<p>Zurück an die Oche (2,37 m). Wirf <b>15 Aufnahmen</b> auf die 20 mit exakt derselben Bewegung wie aus kurzer Distanz. Nicht kräftiger werfen. Vor jeder Aufnahme ein Schattenwurf als Erinnerung an das Pendel.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment von der Oche (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wenn die Darts plötzlich tief landen, hast du das Tempo zu stark reduziert. Wenn sie hoch landen, wirfst du jetzt zu hart. Such das Tempo aus 1,5 m.',
      varianten: { leichter: '10 Aufnahmen und nach jeder fünften Aufnahme eine Aufnahme aus 1,5 m dazwischen.', schwerer: '20 Aufnahmen, Zielpunkt Triple-Mitte, zusätzlich Triple-Treffer notieren.' } },
    { id: 't5-d3', titel: 'Ellenbogen-Stütze', minuten: 10, prio: 2,
      wie: `<p>Leg die freie Hand locker unter deinen Wurfellenbogen, ohne ihn festzuhalten – nur als Fühler. Wirf <b>10 Aufnahmen (30 Darts)</b> auf die 20. Spürst du, dass der Ellenbogen beim Ausholen in deine Hand sinkt? Dann sackt er ab.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment mit Ellenbogen-Stütze (von 30)' },
      ziel: { leicht: 8, normal: 11, schwer: 15 },
      tipp: 'Die Stütze darf den Ellenbogen nicht tragen. Wenn du dich darauf abstützt, ist die Übung wirkungslos.',
      varianten: { leichter: 'Aus 2 m werfen.', schwerer: 'Nach 5 Aufnahmen die Stütze weglassen und versuchen, das gleiche Gefühl zu halten.' } },
    { id: 't5-d4', titel: 'Spiegel und Schatten', minuten: 10, prio: 3,
      wie: `<p>Zuerst <b>20 Leerwürfe</b> in Zeitlupe seitlich vor einem Spiegel (oder Fenster mit Spiegelung): Bleibt der Oberarm ruhig, sackt der Ellenbogen ab? Dann <b>10 Aufnahmen</b> auf die 20. Nach jeder Aufnahme beurteilst du ehrlich: War der Ellenbogen bei allen drei Darts ruhig?</p><p>Eintragen: Aufnahmen mit ruhigem Ellenbogen bei allen drei Darts.</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Aufnahmen mit ruhigem Ellenbogen (von 10)' },
      ziel: { leicht: 4, normal: 6, schwer: 8 },
      tipp: 'Bist du unsicher, film eine Aufnahme mit dem Handy von der Seite. Das Video lügt nicht.',
      varianten: { leichter: '10 Leerwürfe und 6 Aufnahmen.', schwerer: 'Zusätzlich müssen mindestens 2 Darts pro gezählter Aufnahme im 20er-Segment stecken.' } },
    { id: 't5-d5', titel: 'Tempo-Leiter', minuten: 12, prio: 3,
      wie: `<p>Wirf je <b>5 Aufnahmen</b> auf die 20 mit drei Tempi: bewusst langsam, normal und bewusst zügig. Notiere für jedes Tempo die Treffer im Segment und wie eng die Gruppe war.</p><p>Eintragen: Darts im 20er-Segment aus allen 45 Darts. Wichtiger als die Summe ist deine Notiz, bei welchem Tempo die Gruppe am engsten war.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, drei Tempi)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Viele Einsteiger stellen überrascht fest, dass „normal“ oder sogar „zügig“ enger gruppiert als „langsam“. Vorsichtiges Schieben hilft selten.',
      varianten: { leichter: 'Nur langsam und normal vergleichen, je 7 Aufnahmen.', schwerer: 'Jedes Tempo mit 7 Aufnahmen und am Ende 5 Aufnahmen mit deinem besten Tempo.' } },
    { id: 't5-d6', titel: 'Senkrechte Achse: 20 und 3', minuten: 12, prio: 3,
      wie: `<p>Die 20 liegt genau oben, die 3 genau unten – beide auf der senkrechten Linie durch das Bull. Wirf im Wechsel <b>8 Aufnahmen auf die 20 und 8 auf die 3</b> (48 Darts), Zielpunkt jeweils das große Single-Feld. Dein Ellenbogen muss dabei nur die Höhe ändern, nicht die Seite.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts in 20 bzw. 3 (von 48)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Landen die Darts auf die 3 oft in der 17 oder 19, wandert dein Ellenbogen bei tiefen Zielen zur Seite.',
      varianten: { leichter: 'Statt der 3 die 6 und 11 (waagerechte Achse) und nur je 6 Aufnahmen.', schwerer: 'Zielpunkt jeweils das Triple.' } },
    { id: 't5-d7', titel: 'Schatten vor jeder Aufnahme', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte). Vor jeder Aufnahme machst du einen Schattenwurf ohne Dart mit genau der Bewegung, die du gleich werfen willst. Dann wirfst du drei Darts mit demselben Pendel.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Der Schattenwurf ist kein Ritual, sondern eine Erinnerung. Mach ihn langsam und bewusst, nicht hektisch.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Abwechselnd eine Aufnahme auf die 19 und eine auf die 20.' } }
  ],
  challenge: { id: 't5-c', titel: 'Pendel-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte). Vor jeder Aufnahme ein Schattenwurf als Erinnerung an die Pendelbewegung. Zähle die tatsächlichen Punkte aller Aufnahmen.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 170, silber: 230, gold: 300 } },
  reflexion: 'Bei welchem Tempo war deine Gruppe heute am engsten – und hat dich das überrascht?',
  hausaufgabe: 'Mach morgens und abends je 15 langsame Schattenwürfe vor einem Spiegel. Achte nur darauf, dass der Ellenbogen beim Ausholen nicht absackt.'
},
{
  tag: 6, stufe: 1, titel: 'Pendel festigen: Ausholweite und Tempo', fokus: 'wurf', minuten: 45, test: false,
  lektion: {
    html: `<p>Gestern hast du das Grundmodell der Wurfbewegung kennengelernt: Der Oberarm bleibt ruhig, der Unterarm pendelt um den Ellenbogen. Heute festigst du dieses Pendel, bevor morgen das Loslassen und das Durchschwingen dazukommen. Im Mittelpunkt stehen zwei Dinge, die über Wiederholbarkeit entscheiden: <b>wie weit</b> du ausholst und <b>wie schnell</b> du nach vorn schwingst.</p>
<p><b>Der feste Umkehrpunkt.</b> Beim Ausholen kommt die Hand zurück Richtung Gesicht und kehrt dann um. Wo genau dieser Umkehrpunkt liegt, ist individuell – manche holen kurz aus, andere fast bis zum Auge. Entscheidend ist, dass er bei jedem Dart an derselben Stelle liegt. Such dir einen Bezugspunkt am Körper, etwa Hand auf Kinnhöhe oder Dart neben dem Mundwinkel, und halte ihn ein.</p>
<p><b>Dein Tempo, jedes Mal.</b> Gestern hast du gelesen, dass bewusst vorsichtigeres Werfen den mittleren Abstand zum Ziel kaum verringert. Ein zögerlicher, geschobener Wurf bringt also wenig. Heute geht es darum, <i>dein</i> Tempo zu finden – flüssig, nicht hastig – und es Dart für Dart zu wiederholen.</p>
<p><b>Was Profis von Amateuren unterscheidet.</b> Eine kleine Videoanalyse (noch nicht begutachtet, nur sieben Teilnehmende) beschreibt bei Profis kompaktere, wiederholbarere Bewegungsbahnen, während Amateure stärker in der Schwungweite schwankten. Das passt zu dem, was Trainer seit Langem sagen: Nicht die schönste Bewegung gewinnt, sondern die gleichste.</p>
<p><b>Ein Wort für das Pendel.</b> Ein kurzes Schlüsselwort kann helfen, die Bewegung gleich zu halten. Eine Meta-Analyse über 32 Studien fand, dass Selbstgespräche die sportliche Leistung verbessern; kurze, anweisende Hinweise wirkten besonders bei feinmotorischen Aufgaben. Darts ist genau so eine Aufgabe. Wähle ein Wort wie „gleich“, „locker“ oder „Pendel“ und sag es leise, bevor du wirfst.</p>
<p><b>Warum das so wichtig ist:</b> Release und Durchschwingen, die morgen kommen, hängen direkt am Pendel. Wenn Ausholweite und Tempo jedes Mal anders sind, kommt der Loslass-Moment jedes Mal an einer anderen Stelle der Bewegung – und kein Release-Training der Welt kann das ausgleichen.</p>
<p>Heute probierst du Ausholweiten aus, wirfst mit festem Oberarm und suchst dir dein Schlüsselwort. Die Treffer zählst du wie immer mit, aber das eigentliche Ziel ist ein Gefühl: dieselbe Bewegung, egal ob der letzte Dart gut oder schlecht war.</p>`,
    vertiefung: [
      { titel: 'Ausholweite: kurz, mittel oder lang?', html: `<p>Über die richtige Ausholweite gibt es keine Studie, die eine bestimmte Länge empfiehlt. Es gibt Trainererfahrung und eine einfache Logik.</p>
<p><b>Kurzes Ausholen</b> bedeutet einen kurzen Weg für die Hand. Weniger Weg heißt weniger Gelegenheit, von der Bahn abzukommen. Dafür muss der Unterarm auf kurzer Strecke beschleunigen, und manche Spieler werden dabei ruckartig.</p>
<p><b>Langes Ausholen</b> gibt dem Arm mehr Strecke, um gleichmäßig Tempo aufzubauen. Die Bewegung kann dadurch flüssiger wirken. Dafür gibt es mehr Weg, auf dem Ellenbogen und Handgelenk wandern können.</p>
<p><b>Mittleres Ausholen</b> – etwa bis die Hand mit dem Dart auf Höhe von Kinn oder Mundwinkel ist – ist für viele ein guter Startpunkt.</p>
<p>Welche Länge zu dir passt, findest du nur durch Ausprobieren. Im heutigen Drill „Ausholweite-Leiter“ wirfst du je fünf Aufnahmen kurz, mittel und lang. Achte dabei weniger auf die Trefferzahl als auf zwei Fragen: Bei welcher Länge fühlt sich die Bewegung am flüssigsten an? Und bei welcher ist deine Gruppe am engsten? Fünf Aufnahmen pro Variante sind wenig – nimm das Ergebnis als Hinweis, nicht als Urteil.</p>
<p>Wenn du dich entschieden hast, verankerst du deinen Umkehrpunkt an einem festen Bezug am Körper. Das kann der Mundwinkel sein, das Kinn oder die Stelle unter dem Führungsauge. Dieser Bezugspunkt wird Teil deiner Bewegung, genauso wie die Fußmarke Teil deines Stands ist.</p>
<p>Wichtig: Wechsel die Ausholweite nicht täglich. Wie beim Griff gilt: festlegen, dabeibleiben, nach zwei Wochen ehrlich prüfen.</p>` },
      { titel: 'Wissenschaft: Selbstgespräch als Werkzeug', html: `<p>Die Meta-Analyse zum Selbstgespräch im Sport (Hatzigeorgiadis und Kollegen, 2011) hat 32 Studien zusammengefasst. Das Ergebnis: Wer sich mit kurzen Sätzen oder Wörtern selbst anleitet, verbessert seine Leistung. Spannend ist die Unterscheidung zweier Arten. <b>Anweisende</b> Hinweise wie „Ellenbogen hoch“ wirkten besser bei feinmotorischen Aufgaben und beim Techniklernen. <b>Motivierende</b> Hinweise wie „Komm jetzt!“ wirkten eher bei Kraft- und Ausdaueraufgaben und für das Selbstvertrauen. Die Effekte waren bei neuen Aufgaben stärker und dann, wenn das Selbstgespräch vorher geübt wurde.</p>
<p>Für Darts folgt daraus: Kurze, anweisende Wörter passen ideal. Gute Beispiele sind „gleich“, „locker“, „durch“ oder „Punkt“. Nimm höchstens ein bis zwei Wörter. Ein ganzer Satz lenkt eher ab, als dass er hilft.</p>
<p><b>Positiv formulieren:</b> Eine verbreitete Trainerannahme lautet, dass Verbote („nicht wieder tief“) die Aufmerksamkeit ausgerechnet auf das lenken, was du vermeiden willst. Es gibt Forschung zu negativen Anweisungen beim Zielen, die Lage ist aber nicht abschließend geklärt. Trotzdem: Ein Wort, das sagt, was du tun willst, ist nie schlechter als eines, das sagt, was du nicht willst.</p>
<p><b>Üben, nicht nur wissen:</b> Weil geübtes Selbstgespräch besser wirkt, sprichst du dein Wort ab heute bei jedem Dart – im Training, nicht erst, wenn es darauf ankommt. Später wird es kürzer und leiser, bis es nur noch ein Gedanke ist. An Tag 9 wird es ein fester Bestandteil deiner Routine.</p>` },
      { titel: 'Nur-Unterarm-Würfe: Aufbau und Sicherheit', html: `<p>Die Idee ist einfach: Wenn sich der Oberarm nicht bewegen kann, bleibt nur der Unterarm übrig. Trainer nutzen dafür eine Wand oder einen Türrahmen, an den der Oberarm leicht angelehnt wird. So spürst du sofort, wenn die Schulter mitarbeiten will.</p>
<p><b>Aufbau:</b> Such dir eine Stelle, an der du seitlich neben einer Wand oder einem Türrahmen stehen und trotzdem frei auf das Board werfen kannst. Oft geht das nur aus kürzerer Distanz, etwa 1,5 bis 2 Meter. Das ist in Ordnung – für diese Übung spielt die Distanz keine Rolle. Lehn die Rückseite des Oberarms leicht an, ohne zu pressen.</p>
<p><b>Ohne passende Wand:</b> Ersatzweise stützt die freie Hand den Oberarm von unten, knapp oberhalb des Ellenbogens. Sie hält nicht fest, sie fühlt nur. Hebt sich der Oberarm beim Ausholen oder schiebt die Schulter nach vorn, spürst du es in der Hand.</p>
<p><b>Sicherheit:</b> Prüf vorher, dass niemand im Wurfbereich steht und dass Fehlwürfe keine Wand, Tür oder Möbel treffen können. Wirf ruhig und ohne Kraft – die Übung ist Gefühlstraining, kein Scoring.</p>
<p><b>Der eigentliche Lerneffekt</b> kommt danach: Nach zehn Aufnahmen gehst du zurück an die Oche und versuchst, das Gefühl ohne Wand zu halten. Wenn der Oberarm an der Oche plötzlich wieder mitschwingt, wirf zwei, drei Aufnahmen erneut an der Wand und wechsle dann zurück. Dieses Hin und Her verbindet das Gefühl mit deinem normalen Wurf.</p>` },
      { titel: 'Tempo spüren: woran du Gleichmäßigkeit erkennst', html: `<p>Wie erkennst du, ob dein Tempo gleich bleibt? Von außen ist es kaum zu sehen, von innen lässt es sich spüren. Ein einfacher Test: Nach jeder Aufnahme beantwortest du eine einzige Frage – „Waren alle drei Darts gleich schnell?“ Ja oder nein.</p>
<p>Am Anfang wirst du vor allem beim dritten Dart Unterschiede bemerken, oft auch nach einem Fehlwurf. Viele werden nach einem schlechten Dart unbewusst langsamer und „vorsichtiger“ oder schneller und ärgerlicher. Beides verändert die Bewegung.</p>
<p><b>Der Steckwinkel als Hinweis:</b> Ein Dart, der deutlich steiler nach oben gekippt im Board steckt als die anderen, war häufig langsamer und ist in einem höheren Bogen geflogen. Wenn die drei Darts einer Aufnahme ähnlich im Board stehen, war das Tempo vermutlich ähnlich. Das ist Trainerwissen, kein Messinstrument – aber eine nützliche Rückmeldung, die du bei jeder Aufnahme gratis bekommst.</p>
<p><b>Ein innerer Takt:</b> Viele Spieler nutzen einen stillen Zweiertakt für das Pendel, etwa „zurück – vor“. Der Takt sorgt dafür, dass Ausholen und Vorschwung jedes Mal ungefähr gleich lange dauern. Er lässt sich gut mit deinem Schlüsselwort verbinden: erst das Wort, dann der Takt, dann der Wurf.</p>
<p>Gleichmäßigkeit ist übrigens keine Frage von langsam oder schnell. Ein zügiger Werfer kann sehr gleichmäßig sein, ein langsamer sehr ungleichmäßig. Es geht nur darum, dass du dein eigenes Tempo jedes Mal wiederfindest.</p>` },
      { titel: 'Übungs-Hintergrund: kleine Wechsel nahe am Hauptziel', html: `<p>Im heutigen Drill „Distanz-Wechsel“ wirfst du abwechselnd aus 2 Metern und von der Oche. Warum nicht einfach alles von der Oche? Die Idee dahinter: Eine kleine, kontrollierte Veränderung zwingt dich, die Bewegung jedes Mal bewusst gleich auszuführen, statt in einen Autopiloten zu verfallen.</p>
<p>Wichtig ist das Wort <b>klein</b>. Für Wurfaufgaben ist nicht belegt, dass viel Abwechslung besser wäre. In einer Studie mit Ballwürfen auf ein Wandziel verbesserte sich die Gruppe mit geringer Variation nahe am Hauptziel am stärksten, auch wenn die Unterschiede statistisch nicht gesichert waren. Darum wechselst du heute nur um etwa 40 Zentimeter und nicht zwischen völlig verschiedenen Aufgaben.</p>
<p>Dasselbe Prinzip steckt im Wechsel zwischen Wand und Oche beim Nur-Unterarm-Drill. Der Kontrast macht spürbar, was sich verändert, wenn die Wand fehlt. Genau dieses Spüren ist das Ziel – nicht möglichst viele Treffer.</p>
<p>Ein praktischer Hinweis: Markiere dir die 2-Meter-Position mit einem Stück Klebeband, damit du nicht jedes Mal schätzen musst. Und lass deinen Stand dort genauso aussehen wie an der Oche: gleicher Fußwinkel, gleiches Gewicht, gleiche Fußmarke relativ zum Board, nur eben etwas weiter vorn.</p>` }
    ],
    fehler: [
      { bild: 'Die Hand kommt beim Ausholen mal bis zum Auge, mal nur bis zum Kinn.', ursache: 'Kein fester Umkehrpunkt.', korrektur: 'Einen Bezugspunkt am Körper wählen (Kinn, Mundwinkel) und ihn mit der Ausholweite-Leiter und Schattenwürfen festigen.' },
      { bild: 'Nach einem Fehlwurf wird der nächste Dart deutlich langsamer.', ursache: 'Vorsicht – du willst den Fehler „behutsam“ ausgleichen.', korrektur: 'Schlüsselwort sprechen und bewusst mit dem gewohnten Tempo werfen. Geschobene Würfe treffen nicht genauer.' },
      { bild: 'Beim Nur-Unterarm-Wurf löst sich der Oberarm von der Wand.', ursache: 'Die Schulter will mitarbeiten, meist weil zu viel Kraft im Spiel ist.', korrektur: 'Kürzere Distanz und weniger Kraft – der Dart braucht nur einen lockeren Schwung des Unterarms.' },
      { bild: 'Die Darts einer Aufnahme stecken sehr unterschiedlich steil im Board.', ursache: 'Häufig wechselndes Tempo von Dart zu Dart.', korrektur: 'Nach jeder Aufnahme fragen, ob alle drei gleich schnell waren, und einen inneren Takt wie „zurück – vor“ nutzen.' },
      { bild: 'Das Schlüsselwort wird zum langen Satz oder zur Kritik („Nicht schon wieder!“).', ursache: 'Ärger übernimmt das Selbstgespräch.', korrektur: 'Ein bis zwei Wörter, positiv formuliert – sagen, was du tun willst, nicht, was du vermeiden willst.' }
    ],
    merke: ['Gleicher Umkehrpunkt, gleiches Tempo – Dart für Dart.', 'Nicht die schönste, sondern die gleichste Bewegung gewinnt.', 'Ein kurzes, positives Schlüsselwort hält das Pendel gleich.', 'Erst ein stabiles Pendel, dann der Release.']
  },
  aufwaermen: { text: 'Schultern kreisen, Arm locker pendeln lassen, Handgelenke kreisen. Dann 15 Schattenwürfe ohne Dart mit festem Umkehrpunkt und zum Schluss 2 lockere Aufnahmen auf die 20.', minuten: 5 },
  drills: [
    { id: 't6-d1', titel: 'Fester Umkehrpunkt', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Lege vorher deinen Umkehrpunkt fest (zum Beispiel Hand auf Kinnhöhe). Bei jedem Dart kehrt die Hand genau dort um. Fühlt sich ein Ausholen zu kurz oder zu lang an, setzt du ab und beginnst den Dart neu.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit festem Umkehrpunkt (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Ein Blick in den Spiegel oder ein kurzes Handyvideo von der Seite zeigt dir nach fünf Aufnahmen, ob der Umkehrpunkt wirklich gleich bleibt.',
      varianten: { leichter: 'Aus 2 m werfen.', schwerer: '20 Aufnahmen und jede Aufnahme notieren, in der der Umkehrpunkt bei einem Dart abgewichen ist.' } },
    { id: 't6-d2', titel: 'Nur-Unterarm an der Wand', minuten: 10, prio: 2,
      wie: `<p>Lehn deinen Oberarm leicht an eine Wand oder einen Türrahmen (Aufbau und Sicherheit siehe Vertiefung) und wirf aus <b>1,5 bis 2 m</b> <b>10 Aufnahmen (30 Darts)</b> auf die 20. Nur der Unterarm bewegt sich. Ohne passende Wand stützt die freie Hand den Oberarm locker von unten.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment, nur Unterarm (von 30)' },
      ziel: { leicht: 11, normal: 15, schwer: 19 },
      tipp: 'Wenn die Darts nicht ankommen, wirfst du nicht zu schwach, sondern zu verkrampft. Locker lassen, das Pendel macht die Arbeit.',
      varianten: { leichter: 'Aus 1,2 m werfen.', schwerer: 'Nach 5 Aufnahmen an der Wand 5 Aufnahmen von der Oche ohne Wand – nur diese 5 Aufnahmen zählen (dann von 15).' } },
    { id: 't6-d3', titel: 'Distanz-Wechsel: 2 m und Oche', minuten: 12, prio: 2,
      wie: `<p><b>16 Aufnahmen</b> auf die 20 im Wechsel: eine Aufnahme aus etwa 2 m, eine von der Oche (2,37 m). Gleicher Stand, gleicher Umkehrpunkt, gleiches Tempo – nur die Position auf dem Boden ändert sich. So prüfst du, ob dein Pendel auch ohne Kraftzugabe trägt.</p><p>Eintragen: Darts im 20er-Segment aus allen 48 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts im 20er-Segment (von 48, beide Distanzen)' },
      ziel: { leicht: 14, normal: 19, schwer: 24 },
      tipp: 'Liegen die Oche-Darts deutlich höher als die 2-m-Darts, gibst du an der Linie unbewusst Kraft dazu. Gleiches Pendel, nicht mehr Schwung.',
      varianten: { leichter: 'Statt im Wechsel je 8 Aufnahmen am Stück pro Distanz.', schwerer: 'Dritte Position dazunehmen (1,5 m) und reihum wechseln.' } },
    { id: 't6-d4', titel: 'Ausholweite-Leiter', minuten: 12, prio: 3,
      wie: `<p>Wirf je <b>5 Aufnahmen</b> auf die 20 mit drei Ausholweiten: kurz (Hand bleibt deutlich vor dem Gesicht), mittel (etwa Kinnhöhe) und lang (fast bis zum Auge). Notiere für jede Variante die Treffer im Segment und wie flüssig sie sich angefühlt hat.</p><p>Eintragen: Darts im 20er-Segment aus allen 45 Darts. Wichtiger als die Summe ist deine Notiz, welche Ausholweite am besten passt.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, drei Ausholweiten)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Entscheide nicht allein nach den Treffern. Fünf Aufnahmen sind wenig – das Gefühl von Flüssigkeit ist heute genauso wichtig.',
      varianten: { leichter: 'Nur zwei Ausholweiten (kurz und mittel), je 7 Aufnahmen.', schwerer: 'Je 7 Aufnahmen pro Ausholweite und zum Schluss 5 Aufnahmen mit deiner gewählten Variante.' } },
    { id: 't6-d5', titel: 'Gleichmäßigkeits-Serie', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Nach jeder Aufnahme beantwortest du ehrlich eine Frage: Waren alle drei Darts gleich schnell? Achte dabei auch auf den Steckwinkel im Board. Die Treffer sind Nebensache.</p><p>Eintragen: Aufnahmen, in denen alle drei Darts gleich schnell waren.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit gleichem Tempo bei allen drei Darts (von 15)' },
      ziel: { leicht: 6, normal: 9, schwer: 12 },
      tipp: 'Ist es fast immer der dritte Dart, der aus dem Takt fällt, nutze den Zweiertakt „zurück – vor“ bewusst vor jedem Dart.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Eine Aufnahme zählt nur, wenn das Tempo gleich war und mindestens 2 Darts im 20er-Segment stecken.' } },
    { id: 't6-d6', titel: 'Waagerechte Achse: 11 und 6', minuten: 12, prio: 3,
      wie: `<p>Die 11 liegt genau links, die 6 genau rechts. Wirf im Wechsel <b>8 Aufnahmen auf die 11 und 8 auf die 6</b> (48 Darts), Zielpunkt jeweils das große Single-Feld. Der Ellenbogen bleibt in seiner Höhe, der Arm richtet sich nur zur Seite neu aus.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts in 11 bzw. 6 (von 48)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Gehen die Darts auf die 6 oft in die 13 oder 10, liegt das an der Höhe – dann sackt der Ellenbogen bei seitlichen Zielen ab.',
      varianten: { leichter: 'Je 6 Aufnahmen und Zielpunkt das ganze Segment.', schwerer: 'Zielpunkt jeweils das Triple.' } },
    { id: 't6-d7', titel: 'Schlüsselwort auf die 19', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 19, Zielpunkt Triple-Mitte. Vor jedem Dart sprichst du leise dein Schlüsselwort (zum Beispiel „gleich“) und wirfst dann mit deinem Zweiertakt „zurück – vor“. Wechsle das Wort heute nicht – es soll sich einprägen.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment mit Schlüsselwort (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Wenn dir das Wort nach ein paar Aufnahmen albern vorkommt, ist das normal. Sprich es trotzdem – geübtes Selbstgespräch wirkt besser als spontanes.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Abwechselnd eine Aufnahme auf die 19 und eine auf die 20, das Wort bleibt gleich.' } }
  ],
  challenge: { id: 't6-c', titel: 'Pendel-Kette', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte. Jeder Dart mit festem Umkehrpunkt, deinem Schlüsselwort und gleichem Tempo. Zähle die tatsächlichen Punkte aller Aufnahmen, schreib sie einzeln auf und rechne erst am Ende zusammen.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 170, silber: 230, gold: 300 } },
  reflexion: 'Welche Ausholweite hat sich heute am flüssigsten angefühlt – und welches Schlüsselwort hast du gewählt?',
  hausaufgabe: 'Mach morgens und abends 15 Schattenwürfe vor dem Spiegel mit deinem festen Umkehrpunkt und sprich dabei dein Schlüsselwort. Achte darauf, dass die Hand jedes Mal an derselben Stelle umkehrt.'
},
{
  tag: 7, stufe: 1, titel: 'Release und Follow-through', fokus: 'wurf', minuten: 45, test: false,
  lektion: {
    html: `<p>In den letzten beiden Tagen hast du das Pendel gebaut und gefestigt. Heute geht es um die zwei Momente, die entscheiden, ob dieses Pendel auch wirklich dort ankommt, wo du hinschaust: das <b>Loslassen</b> (Release) und das <b>Durchschwingen</b> (Follow-through).</p>
<p><b>Das Loslassen.</b> Der Dart verlässt deine Hand im Vorschwung, also während der Unterarm nach vorn beschleunigt – bevor der Arm ganz gestreckt ist. Alle Finger öffnen sich gleichzeitig. Es gibt kein Schnippen und kein Festhalten bis zum letzten Moment. Der Dart gleitet aus der Hand, weil die Bewegung ihn mitnimmt.</p>
<p><b>Das Durchschwingen.</b> Nach dem Loslassen hört die Bewegung nicht auf. Der Arm läuft weiter Richtung Ziel und streckt sich. Am Ende zeigen deine Finger auf das Ziel oder knapp darunter. Viele Trainer empfehlen, diese Endposition kurz zu halten – wie für ein Foto.</p>
<p><b>Warum Durchschwingen, wenn der Dart doch schon weg ist?</b> Weil du den Arm vor dem Loslassen abbremst, wenn du nach dem Loslassen stoppen willst. Ein Wurf, der „abgebrochen“ wird, verändert die Geschwindigkeit genau im entscheidenden Moment. Und die Forschung deutet darauf hin, dass gerade Geschwindigkeitsfehler beim Darts besonders schaden. Das Durchschwingen sorgt dafür, dass der Release mitten in einer gleichmäßigen Bewegung passiert und nicht am Umkehrpunkt.</p>
<p><b>Hoch und tief verstehen.</b> Als Faustregel aus der Trainerpraxis gilt: Ein zu früher Release oder ein Handgelenks-Schnipper, der nicht in Wurfrichtung zeigt, schickt den Dart eher nach oben. Ein zu später Release – die Hand zieht schon nach unten – schickt ihn eher nach unten. Ein sauberes Durchschwingen in Richtung Ziel ist das beste Mittel gegen beides.</p>
<p><b>Warum das so wichtig ist:</b> Stand, Griff und Pendel können perfekt sein. Wenn das Loslassen jedes Mal etwas anders passiert, streuen die Darts trotzdem. Zufällige, breite Streuung ohne klares Muster ist sehr oft ein Release-Thema.</p>
<p>Heute übst du das Einfrieren nach jedem Dart. Es fühlt sich anfangs übertrieben an. Genau so soll es sein: Was du heute übertreibst, wird in ein paar Wochen zu einer natürlichen, ruhigen Bewegung.</p>`,
    vertiefung: [
      { titel: 'Was im Loslass-Moment wirklich passiert', html: `<p>Der eigentliche Release dauert nur Bruchteile einer Sekunde. In dieser Zeit lösen sich Daumen und Finger vom Barrel, und der Dart übernimmt die Geschwindigkeit und Richtung, die deine Hand gerade hat. Was danach passiert, kannst du nicht mehr beeinflussen.</p>
<p>Erfahrene Spieler haben sehr konstante Loslass-Zeitpunkte. In der Hochgeschwindigkeitsstudie mit acht erfahrenen Werfern (Tran und Kollegen, 2019) hing die verbleibende Schwankung aber nicht stark mit dem Timingfehler zusammen. Wichtiger war, wie „gutmütig“ die Bewegung insgesamt war: Wer mit zügiger, gleichmäßiger Handbewegung warf, hatte ein größeres Zeitfenster, in dem ein Loslassen noch zum Ziel führte.</p>
<p>Daraus folgt eine beruhigende Botschaft für dich: Du musst nicht versuchen, den Release bewusst auf die Millisekunde zu steuern. Das funktioniert ohnehin nicht. Was du steuern kannst, ist eine gleichmäßige Bewegung mit konstanter Muskelspannung und ruhigem Ellenbogen. Trainer beschreiben den guten Release deshalb oft als Folge, nicht als Aktion: Er passiert, wenn der Rest stimmt.</p>
<p>Ein praktisches Bild: Der Dart „fällt“ nach vorn aus deiner Hand, weil deine Hand ihn nach vorn trägt. Wenn du das Gefühl hast, ihn aktiv wegdrücken oder wegschnippen zu müssen, ist meist der Griff zu fest oder das Tempo zu niedrig.</p>` },
      { titel: 'Durchschwingen: das Ende der Bewegung als Kontrollinstrument', html: `<p>Das Durchschwingen ist nicht nur gut für den Release, es ist auch dein bestes Diagnose-Werkzeug. Am Ende jeder Bewegung bleibt dein Arm in einer Position stehen, die viel verrät.</p>
<p><b>Finger zeigen aufs Ziel:</b> Gut. Die Bewegung lief auf der Ziellinie.</p>
<p><b>Finger zeigen nach links oder rechts:</b> Der Arm ist seitlich ausgebrochen, meist über den Ellenbogen. Bei Rechtshändern zeigt eine Endposition nach rechts oft auf einen nach außen wandernden Ellenbogen.</p>
<p><b>Finger zeigen deutlich nach unten:</b> Häufig hast du die Hand nach dem Loslassen abgeknickt oder „gezogen“. Das hängt oft mit tiefen Darts zusammen.</p>
<p><b>Arm bleibt angewinkelt stehen:</b> Der Wurf wurde abgebremst. Häufig ein Zeichen von Vorsicht oder Unsicherheit.</p>
<p>Deshalb lautet die Übung „Einfrieren“: Nach jedem Dart hältst du die Endposition, bis der Dart steckt, und zählst innerlich „eins“. In diesem Moment schaust du kurz auf deine Hand. Zusätzlich kannst du mit dem Zeigefinger auf den Treffer zeigen: Liegt der Finger auf der Linie zwischen Auge und Ziel?</p>
<p>Später wird das Einfrieren kürzer und natürlicher. Aber in Stufe 1 übertreiben wir es bewusst, damit sich die Bewegung tief einprägt.</p>` },
      { titel: 'Das Handgelenk: aktiv, passiv oder irgendwo dazwischen?', html: `<p>Über das Handgelenk wird unter Spielern viel gestritten. Die einen schwören auf ein aktives Abklappen am Ende des Wurfs, die anderen halten es möglichst ruhig. Die Wahrheit: Es gibt erfolgreiche Spieler mit beiden Stilen.</p>
<p>Die Forschung liefert einen Hinweis: In der Studie mit acht erfahrenen Spielern hing ein größeres Loslass-Zeitfenster stark mit der Winkelbeschleunigung des Handgelenks zusammen. Ein aktives, zügiges Handgelenk kann den Wurf also toleranter machen. Das ist aber eine Interpretation aus einer kleinen Stichprobe, keine Anleitung, dein Handgelenk umzubauen.</p>
<p>Was Trainer übereinstimmend sagen: Wenn das Handgelenk arbeitet, dann <b>in Wurfrichtung</b>. Ein Schnipper, der zur Seite oder nach oben abweicht, ist eine häufige Ursache für Darts, die zu hoch landen. Das Handgelenk sollte also eine natürliche Verlängerung der Unterarmbewegung sein, keine eigene Bewegung.</p>
<p><b>Für dich in Stufe 1:</b> Lass das Handgelenk locker mitlaufen, ohne es bewusst zu steuern. Konzentrier dich auf das Pendel und das Durchschwingen. Wenn deine Darts dauerhaft zu hoch landen, prüf im Video, ob das Handgelenk vor dem Loslassen nach oben schnappt. Wenn nicht, lass es in Ruhe. Eine Änderung zur Zeit – das bleibt unsere Regel.</p>` },
      { titel: 'Selbstanalyse: das Release-Protokoll', html: `<p>Du kannst lernen, deinen Release zu spüren. Dafür gibt es eine einfache, aber erstaunlich wirksame Übung: Nach jedem Dart sagst oder notierst du ein einziges Wort. <b>„Sauber“</b>, wenn der Dart ohne Widerstand aus der Hand geglitten ist. <b>„Hängen“</b>, wenn ein Finger ihn festgehalten oder gebremst hat.</p>
<p>Nach einigen Aufnahmen wirst du Muster erkennen. Vielleicht hängt es immer beim dritten Dart, weil die freie Hand leer ist. Vielleicht hängt es, wenn du länger gezielt hast. Vielleicht hängt es vor allem, wenn du auf andere Zahlen als die 20 wirfst.</p>
<p>Spannend ist der Vergleich mit dem Ergebnis: Landen die „sauberen“ Darts tatsächlich enger beieinander? Bei den meisten Spielern ja. Das zeigt dir, dass dein Gefühl ein brauchbares Messinstrument ist – und dass du nicht jeden Dart am Board kontrollieren musst, um zu wissen, ob er gut war.</p>
<p><b>Zeitlupen-Video:</b> Wer ein Handy mit Zeitlupe hat, kann den Release-Punkt sichtbar machen. Seitlich filmen, zehn Darts, dann Bild für Bild: Wo ist die Hand, wenn der Dart sie verlässt? Ist dieser Punkt bei allen zehn Würfen ungefähr gleich? Ein wandernder Release-Punkt erklärt oft eine wandernde Höhe am Board.</p>` },
      { titel: 'Profi-Wissen ohne Mythen: der dritte Dart', html: `<p>Ein Phänomen kennen fast alle Spieler: Die ersten beiden Darts sitzen ordentlich, der dritte reißt aus. Ein verbreiteter Erklärungsansatz aus der Trainerpraxis: Die freie Hand verhält sich anders, sobald sie leer ist.</p>
<p>Solange du noch Darts in der freien Hand hältst, liegt sie an einer bestimmten Stelle, oft vor dem Körper. Beim dritten Dart ist sie leer – und plötzlich hängt sie anders, rutscht zur Seite oder wird in die Tasche gesteckt. Das verändert minimal die Körperhaltung, und dein Wurf verändert sich mit.</p>
<p>Zwei einfache Lösungen: Halte die freie Hand bei allen drei Darts in genau derselben Position, auch wenn sie leer ist. Oder behalte beim Training einen vierten Dart in der freien Hand, den du nicht wirfst. Diese zweite Variante empfehlen manche Trainer ausdrücklich.</p>
<p>Daneben spielt auch Ungeduld eine Rolle: Der dritte Dart wird oft schneller geworfen, weil man „fertig werden“ oder einen schlechten zweiten Dart ausgleichen will. Das Einfrieren nach jedem Dart wirkt hier doppelt: Es erzwingt eine kleine, gleich lange Pause, und es macht jeden Dart zu einem eigenen, vollständigen Wurf.</p>
<p>Beobachte heute bewusst: Ist dein dritter Dart schlechter als die ersten beiden? Notiere es, wenn ja.</p>` }
    ],
    fehler: [
      { bild: 'Die Darts landen oft zu hoch, über der Triple 20 oder sogar über dem Board.', ursache: 'Release zu früh oder ein Handgelenks-Schnipper, der nicht in Wurfrichtung zeigt.', korrektur: 'Durchschwingen bewusst Richtung Ziel, Endposition einfrieren; Handgelenk locker mitlaufen lassen statt aktiv schnippen.' },
      { bild: 'Die Darts landen oft zu tief.', ursache: 'Release zu spät – die Hand zieht schon nach unten – oder der Wurf wird vor dem Loslassen abgebremst.', korrektur: 'Arm bis zur Streckung durchschwingen lassen; Finger zeigen am Ende auf das Ziel, nicht auf den Boden.' },
      { bild: 'Breite Streuung ohne erkennbares Muster.', ursache: 'Meist ein ungleichmäßiger Release, oft verbunden mit wechselndem Griffdruck.', korrektur: 'Release-Protokoll („sauber“/„hängen“) und Nahdistanz-Würfe; Griffdruck bei 3–4 halten.' },
      { bild: 'Der Arm bleibt nach dem Wurf angewinkelt in der Luft stehen.', ursache: 'Abgebrochener Wurf aus Vorsicht oder Unsicherheit.', korrektur: 'Bewusst durchschwingen und einfrieren, auch wenn es übertrieben wirkt.' },
      { bild: 'Der dritte Dart ist deutlich schlechter als die ersten beiden.', ursache: 'Die freie Hand ist leer und verändert die Haltung, oder Ungeduld.', korrektur: 'Freie Hand immer gleich halten oder einen vierten Dart darin behalten; jeden Dart einfrieren.' }
    ],
    merke: ['Alle Finger öffnen gleichzeitig – kein Schnippen.', 'Durch den Release hindurch beschleunigen, nicht vorher bremsen.', 'Arm einfrieren, bis der Dart steckt – die Finger zeigen aufs Ziel.', 'Ein guter Release ist die Folge einer gleichmäßigen Bewegung.']
  },
  aufwaermen: { text: 'Schultern und Handgelenke lockern. 10 Schattenwürfe, bei denen du am Ende den Arm voll ausstreckst und zwei Sekunden hältst. Dann 2 lockere Aufnahmen auf die 20 mit Einfrieren.', minuten: 5 },
  drills: [
    { id: 't7-d1', titel: 'Einfrieren', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Nach jedem einzelnen Dart bleibt dein Arm ausgestreckt, bis der Dart steckt und du innerlich „eins“ gezählt hast. Erst dann holst du den nächsten Dart aus der freien Hand.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Einfrieren (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wenn du beim Einfrieren nach vorn kippst, liegt zu viel Gewicht vorn – das ist ein Stand-Thema, kein Release-Thema.',
      varianten: { leichter: '10 Aufnahmen aus 2 m.', schwerer: 'Einfrieren zwei Sekunden und zusätzlich die Triple-Treffer separat zählen.' } },
    { id: 't7-d2', titel: 'Fingerzeig', minuten: 10, prio: 2,
      wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf die 20. Nach jedem Dart frierst du ein und schaust kurz auf deine Hand: Zeigen Zeige- und Mittelfinger auf das Ziel oder knapp darunter? Zähle jeden Dart, bei dem das der Fall war – unabhängig davon, wo er getroffen hat.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts mit Fingern auf der Ziellinie (von 30)' },
      ziel: { leicht: 12, normal: 18, schwer: 24 },
      tipp: 'Zeigen die Finger oft zur Seite, bricht der Ellenbogen aus – schau in deine Notizen von Tag 5.',
      varianten: { leichter: 'Aus 1,5 m werfen.', schwerer: 'Nur Darts zählen, bei denen die Finger aufs Ziel zeigen UND der Dart im 20er-Segment steckt.' } },
    { id: 't7-d3', titel: 'Release-Protokoll', minuten: 12, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 20 von der Oche. Nach jedem Dart sagst du ein Wort: „sauber“ (glitt ohne Widerstand aus der Hand) oder „hängen“ (ein Finger hat gebremst). Notiere die Wörter je Aufnahme und am Ende, ob die sauberen Darts enger lagen.</p><p>Eintragen: Anzahl der „sauberen“ Darts.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts mit sauberem Release (von 45)' },
      ziel: { leicht: 18, normal: 26, schwer: 34 },
      tipp: 'Sei streng: Wenn du zögerst, ob ein Dart sauber war, war er es wahrscheinlich nicht.',
      varianten: { leichter: '10 Aufnahmen aus 1,5 m.', schwerer: 'Zusätzlich notieren, ob der „hängende“ Dart hoch, tief oder seitlich lag.' } },
    { id: 't7-d4', titel: 'Höhenband der 20', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die Triple 20. Gezählt wird jeder Dart im oberen Teil des 20er-Segments: Triple 20, äußeres Single-Feld der 20 oder Doppel 20. Dieses Band zeigt dir, ob du die Höhe triffst. Landen viele Darts darunter, ist der Release eher spät; landen sie über dem Board, eher früh.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in T20, äußerem Single 20 oder D20 (von 45)' },
      ziel: { leicht: 5, normal: 8, schwer: 12 },
      tipp: 'Nicht einfach höher zielen. Halte den Zielpunkt und korrigiere über das Durchschwingen Richtung Ziel.',
      varianten: { leichter: 'Gezählt wird das ganze 20er-Segment oberhalb des Bulls.', schwerer: 'Nur Triple 20 und Doppel 20 zählen.' } },
    { id: 't7-d5', titel: 'Freeze auf die 19', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte), jeder Dart mit Einfrieren und Fingerzeig. Bei tiefen Zielen ist die Versuchung groß, den Arm nach unten zu „ziehen“. Die Endposition zeigt trotzdem auf das Ziel.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Bei der 19 landen Fehlwürfe von Rechtshändern oft in der 7 oder 3. Achte darauf, welcher Nachbar häufiger ist.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Abwechselnd eine Aufnahme auf die 19 und eine auf die 3.' } },
    { id: 't7-d6', titel: 'Kontrast: abgebrochen gegen durchgeschwungen', minuten: 10, prio: 3,
      wie: `<p><b>12 Aufnahmen</b> auf die 20 im Wechsel: Eine Aufnahme wirfst du bewusst mit abgebremstem Arm (er stoppt direkt nach dem Loslassen), die nächste mit vollem Durchschwingen und Einfrieren. So spürst du den Unterschied am eigenen Körper.</p><p>Eintragen: Darts im 20er-Segment nur aus den 6 durchgeschwungenen Aufnahmen.</p>`,
      eingabe: { typ: 'treffer', von: 18, label: 'Darts im 20er-Segment aus den durchgeschwungenen Aufnahmen (von 18)' },
      ziel: { leicht: 4, normal: 7, schwer: 10 },
      tipp: 'Vergleiche auch die abgebrochenen Aufnahmen: Lagen sie tiefer oder breiter? Dieses Kontrasterlebnis prägt sich besser ein als jede Erklärung.',
      varianten: { leichter: 'Aus 2 m werfen.', schwerer: '18 Aufnahmen und beide Varianten getrennt zählen und vergleichen.' } },
    { id: 't7-d7', titel: 'Doppelpack mit Freeze', minuten: 12, prio: 3,
      wie: `<p><b>18 Aufnahmen</b> auf die 20, jeder Dart eingefroren. Gezählt wird jede Aufnahme, in der <b>mindestens 2 der 3 Darts</b> im 20er-Segment stecken. Achte besonders auf den dritten Dart: Halte die freie Hand wie bei den ersten beiden.</p>`,
      eingabe: { typ: 'punkte', max: 18, label: 'Aufnahmen mit mind. 2 Darts in der 20 (von 18)' },
      ziel: { leicht: 4, normal: 7, schwer: 10 },
      tipp: 'Wenn der dritte Dart öfter ausreißt, probiere einen vierten Dart in der freien Hand, den du nicht wirfst.',
      varianten: { leichter: '12 Aufnahmen.', schwerer: 'Nur Aufnahmen mit allen 3 Darts in der 20 zählen.' } }
  ],
  challenge: { id: 't7-c', titel: 'Freeze-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte), Punkte zählen. Jeder Dart wird eingefroren. Ein Dart ohne Einfrieren zählt 0 Punkte – sei ehrlich zu dir.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 170, silber: 230, gold: 300 } },
  reflexion: 'Wie hat sich das Einfrieren nach 30 Darts angefühlt – immer noch künstlich oder schon ein bisschen selbstverständlich?',
  hausaufgabe: 'Schau dir, wenn möglich, ein Zeitlupenvideo deines Wurfs an (seitlich gefilmt). Notiere nur eine Sache: Wo steht deine Hand am Ende der Bewegung?'
},
{
  tag: 8, stufe: 1, titel: 'Zwischenbilanz: dein erster Benchmark', fokus: 'wurf', minuten: 45, test: false,
  lektion: {
    html: `<p>Eine Woche Training liegt hinter dir – Zeit für eine erste ehrliche Zwischenbilanz. Du hast Stand, Griff und Setup aufgebaut, dein Führungsauge bestimmt, das Pendel gebaut und gefestigt und gestern das Loslassen und Durchschwingen geübt. Heute misst du, was sich seit Tag 1 verändert hat, und schaust dir deinen ganzen Wurf einmal von außen an. Morgen verbinden wir dann alle Bausteine zu einer festen Routine.</p>
<p><b>Test – Training – Test.</b> Ein deutscher Ex-Profi und Trainer hat seinen Trainingsplan genau so aufgebaut: Am Anfang steht ein Test, dann folgen Tage mit gezieltem Training der Schwachstellen, am Ende wird derselbe Test wiederholt. Diese Kursstufe folgt demselben Prinzip. Tag 1 war dein Startpunkt, Tag 20 wird dein Stufentest. Der heutige Benchmark liegt dazwischen und zeigt dir, ob die Richtung stimmt.</p>
<p><b>Gleiche Bedingungen.</b> Ein Vergleich ist nur fair, wenn sich nichts außer deinem Können verändert hat. Darum wirfst du heute Übungen, die du schon kennst, mit genau denselben Regeln: den Segment-Test mit 45 Darts, den Bull-Test, den Fächer-Test, den Flugbild-Test aus der Nähe und zum Abschluss den 20er-Bucket von Tag 1. Gleiches Aufwärmen, gleiche Fußmarke, gleiche Zählweise.</p>
<p><b>Ehrlich zählen.</b> Ein Abpraller ist ein Fehlwurf, ein Dart auf dem Draht zählt dort, wo die Spitze steckt. Wer sich heute die Zahlen schönrechnet, nimmt sich selbst die Möglichkeit, echten Fortschritt zu sehen.</p>
<p><b>Rechne mit Schwankungen.</b> Ein einzelner Wert schwankt stark – gerade bei Einsteigern und gerade bei kleinen Darts-Zahlen. Wenn du heute bei einer Übung schlechter bist als an Tag 1, ist das noch kein Rückschritt. Schau auf das Gesamtbild aus mehreren Messungen, und achte auch auf Dinge, die keine Zahl haben: Stehst du ruhiger? Fühlt sich der Griff vertrauter an? Kehrt die Hand am selben Punkt um?</p>
<p><b>Der Blick von außen.</b> Neben den Zahlen filmst du heute deinen kompletten Wurf. Du prüfst Baustein für Baustein, was schon von allein läuft und was noch Aufmerksamkeit braucht. Daraus wählst du genau <b>einen</b> Punkt, auf den du in den nächsten Tagen besonders achtest.</p>
<p><b>Warum das so wichtig ist:</b> Wer nur trainiert und nie misst, merkt nicht, wann etwas funktioniert – und hält an Dingen fest, die nichts bringen. Ein Benchmark macht Fortschritt sichtbar, verhindert, dass du dich von einem einzelnen guten oder schlechten Abend täuschen lässt, und gibt deinem Training für die nächsten zwölf Tage eine klare Richtung.</p>`,
    vertiefung: [
      { titel: 'Das Prinzip Test – Training – Test', html: `<p>Der Trainingsplan, auf den sich dieses Prinzip stützt, stammt von einem deutschen Ex-Profi und Trainer und ist ausdrücklich als Leistungsüberprüfung gedacht. Am ersten Tag steht ein Test. An den folgenden Tagen werden gezielt die Felder geübt, die im Test schwach waren – so lange, bis eine festgelegte Trefferzahl erreicht ist, die sich nach der eigenen Stärke richtet. Am Ende wird derselbe Test wiederholt.</p>
<p>Zwei Gedanken daraus sind für dich besonders wertvoll. Erstens: <b>Der Test bestimmt das Training.</b> Nicht das Lieblingsspiel entscheidet, was du übst, sondern deine schwächsten Werte. Zweitens: <b>Der Test bleibt gleich.</b> Nur wenn der Wiederholungstest genauso abläuft wie der erste, kannst du die Zahlen vergleichen.</p>
<p>Dieser Kurs ist im Großen genauso gebaut. Der Einstufungstest am Anfang, die Benchmarks unterwegs und der Stufentest an Tag 20 messen mit festen Protokollen. Die App nutzt deine Ergebnisse, um passende Schwächen-Übungen einzustreuen.</p>
<p>Für heute heißt das: Wirf jeden Benchmark-Drill exakt nach Anleitung, auch wenn du die Übung inzwischen gern anders machen würdest – etwa mit mehr Darts oder einem anderen Zielpunkt. Verbesserungen am Ablauf gehören in normale Trainingstage, nicht in Messungen.</p>
<p>Nach dem Benchmark schaust du dir an, welcher Wert sich am wenigsten bewegt hat. Das ist der Kandidat für deinen Schwerpunkt bis zum Stufentest.</p>` },
      { titel: 'Statistik: Wie viel Schwankung ist normal?', html: `<p>Stell dir einen Spieler vor, der im Durchschnitt genau jeden dritten Dart im 20er-Segment unterbringt. Bei 45 Darts sind das im Mittel 15 Treffer. Eine einfache Wahrscheinlichkeitsrechnung zeigt aber: In rund 85 Prozent aller Durchgänge landet dieser Spieler irgendwo zwischen 11 und 19 Treffern – ohne dass sich an seinem Können irgendetwas geändert hat.</p>
<p>Das bedeutet: Ein Unterschied von drei oder vier Treffern zwischen zwei Messungen kann reiner Zufall sein. Erst wenn sich ein Wert über mehrere Messungen in dieselbe Richtung bewegt, ist es ziemlich sicher echter Fortschritt.</p>
<p>Bei seltenen Ereignissen wie Bull-Treffern ist die Schwankung im Verhältnis noch größer. Ein Beispiel mit 30 Darts: Wer in Wahrheit jeden zehnten Dart trifft, landet meist irgendwo zwischen 1 und 5 Treffern. Ein Bull-Test mit 1 Treffer und einer mit 4 Treffern können also vom selben Spieler am selben Tag stammen.</p>
<p>Was hilft? Erstens mehrere Messungen zusammen betrachten – darum besteht der heutige Benchmark aus mehreren Übungen. Zweitens mehr Darts pro Messung: 45 Darts sind besser als 15. Drittens Werte im Tagebuch über die Wochen verfolgen statt einzelne Tage zu vergleichen. Und viertens: sich über einen guten Wert freuen, ohne ihn zu überschätzen, und sich über einen schwachen nicht zu ärgern, ohne ihn zu ignorieren.</p>` },
      { titel: 'Der Ganze-Wurf-Check: sechs Bausteine im Video', html: `<p>Für den Video-Drill brauchst du zwei Blickwinkel: von der Seite auf Schulterhöhe und von hinten auf Hüfthöhe. Mit einer Zeitlupenfunktion wird die Auswertung leichter, nötig ist sie nicht. Prüfe dann diese sechs Bausteine, jeweils mit einem einfachen Ja oder Nein:</p>
<ol><li><b>Stand:</b> Fuß in der Marke, Körper ruhig, keine Ferse hebt ab.</li><li><b>Griff:</b> sieht bei allen Darts gleich aus, keine verkrampften freien Finger.</li><li><b>Ziellinie:</b> Der Dart startet vor dem Führungsauge oder an deinem gewählten Ansatzpunkt, der Blick bleibt am Ziel.</li><li><b>Pendel:</b> Der Oberarm bleibt ruhig, die Hand kehrt am selben Punkt um.</li><li><b>Release und Durchschwingen:</b> Der Arm läuft Richtung Ziel weiter, die Finger zeigen am Ende aufs Ziel, die Endposition wird kurz gehalten.</li><li><b>Tempo:</b> Alle drei Darts einer Aufnahme kommen im gleichen Rhythmus.</li></ol>
<p>Werte jeden Baustein über alle gefilmten Aufnahmen hinweg, nicht Dart für Dart. Ein „Ja“ gibt es, wenn der Baustein in fast allen Würfen sauber aussah.</p>
<p>Dann kommt der wichtigste Schritt: Wähle aus den Nein-Antworten <b>genau einen</b> Baustein. Am besten den, der am deutlichsten vom Plan abweicht oder der am Anfang der Kette steht – ein wackliger Stand verdirbt alles, was danach kommt. Schreib ihn ins Tagebuch. In den nächsten Tagen achtest du in jeder Einheit kurz auf genau diesen Punkt.</p>` },
      { titel: 'Fortschritt lesen: Wellen, Plateaus und gute Tage', html: `<p>Fortschritt im Darts verläuft nicht wie eine Treppe, sondern eher wie eine Küstenlinie: Es geht auf und ab, und erst aus der Entfernung sieht man die Richtung. Das hat mehrere Gründe.</p>
<p><b>Umbau-Dellen:</b> Nach jeder Technikänderung kann es kurz schlechter werden, weil die neue Bewegung noch nicht sitzt. In dieser Woche hast du viel umgebaut – Stand, Griff, Pendel, Release. Dass nicht jeder Wert gestiegen ist, ist normal.</p>
<p><b>Tagesform:</b> Schlaf, Stress, Hunger oder ein langer Arbeitstag wirken sich auf Konzentration und Feinmotorik aus. Ein schwacher Benchmark nach einem anstrengenden Tag sagt weniger über dein Können als über deinen Tag.</p>
<p><b>Plateaus:</b> Manchmal tut sich ein, zwei Wochen lang scheinbar nichts, und dann geht es plötzlich sprunghaft voran. Wer in einem Plateau die Technik umwirft, verliert oft mehr, als er gewinnt.</p>
<p>Deshalb schaust du heute auf drei Ebenen: die <b>Zahlen</b> (haben sie sich im Mittel bewegt?), das <b>Gefühl</b> (ist der Ablauf vertrauter?) und die <b>Bilder</b> (sieht der Wurf im Video ruhiger aus?). Wenn zwei von drei Ebenen nach oben zeigen, bist du auf einem guten Weg – auch wenn eine einzelne Zahl heute enttäuscht.</p>` },
      { titel: 'Anfang gegen Ende: was Ermüdung verrät', html: `<p>Einer der heutigen Drills vergleicht fünf Aufnahmen am Anfang der Einheit mit fünf Aufnahmen am Ende. Dieser „Ermüdungs-Check“ ist ein einfacher Trainertipp mit erstaunlich viel Aussagekraft.</p>
<p>Warum ist das interessant? Eine kleine Pilotstudie mit Profispielern hat beim Werfen die Muskelaktivität gemessen. Ein kleiner Daumenmuskel, der am Loslassen beteiligt ist, zeigte Ermüdungszeichen, und der Rückgang seiner Aktivität hing mit der erzielten Punktzahl zusammen. Andere Wurfmuskeln arbeiteten offenbar stärker, um die Wurfkraft konstant zu halten. Das ist nur eine Pilotstudie mit wenigen Details zur Stichprobe – aber sie passt zur Erfahrung vieler Spieler, dass die Präzision gegen Ende langer Einheiten nachlässt.</p>
<p><b>So liest du dein Ergebnis:</b> Sind die letzten fünf Aufnahmen etwa gleich gut wie die ersten, ist deine Einheitslänge in Ordnung. Sind sie deutlich schwächer, war die Einheit zu lang, der Griff zu fest oder die Pausen zu kurz. Sind sie besser, brauchst du offenbar etwas Anlaufzeit – dann kann ein etwas längeres Aufwärmen an normalen Trainingstagen sinnvoll sein.</p>
<p>Die Konsequenz aus der Praxis lautet: Qualität vor Menge. Müde Wiederholungen trainieren den Fehler mit. Lieber kürzer und konzentriert als lange und fahrig.</p>` }
    ],
    fehler: [
      { bild: 'Du wärmst dich vor dem Benchmark länger auf als sonst.', ursache: 'Der Wunsch nach einem guten Ergebnis.', korrektur: 'Gleiches Aufwärmen wie an Tag 1 – sonst sind die Zahlen nicht vergleichbar.' },
      { bild: 'Ein Benchmark fällt schlechter aus als an Tag 1, und du zweifelst an allem.', ursache: 'Einzelwerte schwanken stark; dazu kommt womöglich eine Umbau-Delle nach den Änderungen dieser Woche.', korrektur: 'Gesamtbild aus allen Messungen betrachten, Gefühl und Video dazunehmen und nichts überstürzt ändern.' },
      { bild: 'Mitten im Benchmark änderst du die Regeln („nur noch eine Aufnahme mehr“).', ursache: 'Ehrgeiz.', korrektur: 'Ablauf exakt einhalten. Ein Dart zu viel macht den Vergleich wertlos.' },
      { bild: 'Im Video siehst du fünf Baustellen auf einmal und willst alle angehen.', ursache: 'Zu viel Technik-Feedback auf einmal.', korrektur: 'Genau einen Baustein auswählen – den, der am deutlichsten vom Plan abweicht oder am Anfang der Kette steht – und nur daran arbeiten.' },
      { bild: 'Gegen Ende der Einheit fallen die Werte deutlich ab.', ursache: 'Ermüdung von Hand und Konzentration.', korrektur: 'Anfang-Ende-Vergleich notieren und künftig Pausen einplanen oder die Einheit kürzen.' }
    ],
    merke: ['Messen heißt: gleiche Übung, gleiche Regeln, gleiche Bedingungen.', 'Ein Wert schwankt – das Gesamtbild zählt.', 'Aus dem Video genau einen Baustein mitnehmen.', 'Der schwächste Wert bestimmt das Training.']
  },
  aufwaermen: { text: 'Wie an Tag 1: je 10 Schulterkreise vorwärts und rückwärts, Handgelenke kreisen, Finger öffnen und schließen. Dann 3 lockere Aufnahmen auf die 20, ohne zu zählen. Nicht länger – heute zählt die Vergleichbarkeit.', minuten: 5 },
  drills: [
    { id: 't8-d1', titel: 'Benchmark: Segment-Test', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20 aus deiner Fußmarke, Zielpunkt Triple-Mitte. Volles Setup vor jeder Aufnahme, sonst nichts Besonderes – genau wie an einem normalen Tag. Zähle die Darts im 20er-Segment und vergleiche mit deinen 45-Darts-Werten von Tag 1 und Tag 3.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wirf diesen Test als ersten Drill nach dem Aufwärmen. So ist er an jedem Benchmark-Tag gleich frisch und vergleichbar.',
      varianten: { leichter: '10 Aufnahmen (dann gelten zwei Drittel der Zielwerte).', schwerer: 'Zusätzlich die Triple-Treffer separat notieren.' } },
    { id: 't8-d2', titel: 'Benchmark: Bull-Test', minuten: 10, prio: 2,
      wie: `<p><b>30 Darts (10 Aufnahmen)</b> auf das Bull, jede Aufnahme aus deiner Fußmarke. Gezählt werden Darts in Bull <b>oder</b> Single-Bull – genau wie an Tag 1. Notiere nach jeder Aufnahme grob die Lage der Darts: eher oben, unten, links, rechts oder mittig.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in Bull oder Single-Bull (von 30)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Vergleiche nicht nur die Treffer, sondern auch die Lage: Liegt der Schwerpunkt deiner Darts mittiger als an Tag 1, ist das Fortschritt – auch bei gleicher Trefferzahl.',
      varianten: { leichter: 'Alle Darts innerhalb des Triple-Rings zählen.', schwerer: 'Nur das Bullseye (50) zählt.' } },
    { id: 't8-d3', titel: 'Der Ganze-Wurf-Check im Video', minuten: 12, prio: 2,
      wie: `<p>Filme <b>5 Aufnahmen</b> auf die 20 von der Seite und <b>5 Aufnahmen</b> von hinten. Schau dir die Videos an und bewerte die sechs Bausteine aus der Vertiefung mit Ja oder Nein. Danach wirfst du noch <b>5 Aufnahmen</b> und achtest dabei nur auf den Baustein, den du ausgewählt hast.</p><p>Eintragen: Bausteine, die im Video sauber aussahen.</p>`,
      eingabe: { typ: 'punkte', max: 6, label: 'Bausteine mit „Ja“ im Video (von 6)' },
      ziel: { leicht: 3, normal: 4, schwer: 5 },
      tipp: 'Sei streng, aber fair: Ein Baustein bekommt ein Ja, wenn er in fast allen Würfen sauber war – nicht nur in deinem besten.',
      varianten: { leichter: 'Nur von der Seite filmen und vier Bausteine bewerten (Stand, Pendel, Durchschwingen, Tempo).', schwerer: 'Zusätzlich eine Nahaufnahme des Griffs und die Videos von Tag 3 zum Vergleich daneben legen.' } },
    { id: 't8-d4', titel: 'Benchmark: Fächer-Test', minuten: 12, prio: 3,
      wie: `<p>Wie der Faden-Drill an Tag 1: <b>15 Aufnahmen (45 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Notiere jeden Dart als 5, 20 oder 1 – oder als „außerhalb“. Den Faden brauchst du heute nicht.</p><p>Eintragen: Darts im Fächer 5–20–1 (jedes Feld dieser drei Zahlen zählt). Vergleiche mit Tag 1.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in 5, 20 oder 1 (von 45)' },
      ziel: { leicht: 24, normal: 30, schwer: 36 },
      tipp: 'Schau auch auf das Verhältnis von 5 und 1: Überwiegt eine Seite noch immer deutlich, ist der Stand ein Kandidat für deinen Schwerpunkt.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Nur Darts in der 20 selbst zählen und mit dem Segment-Test vergleichen.' } },
    { id: 't8-d5', titel: 'Benchmark: Flugbild aus der Nähe', minuten: 10, prio: 3,
      wie: `<p>Wie der Nahwurf-Drill an Tag 2: Stell dich <b>1,2 bis 1,5 m</b> vor das Board und wirf <b>30 Darts</b> auf die 20. Gezählt wird jeder Dart, der gerade fliegt, ohne zu eiern, und ungefähr gerade im Board steckt – egal, wo er getroffen hat.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts mit sauberem Flug (von 30, aus 1,2–1,5 m)' },
      ziel: { leicht: 14, normal: 20, schwer: 25 },
      tipp: 'Wenn der Wert seit Tag 2 deutlich gestiegen ist, haben Griff und Release sichtbar gewonnen. Eiern noch viele Darts, prüf zuerst das Material.',
      varianten: { leichter: 'Aus 1 m werfen und 21 Darts bewerten.', schwerer: 'Die sauberen Darts müssen zusätzlich im 20er-Segment stecken.' } },
    { id: 't8-d6', titel: 'Fehlwurf-Strichliste', minuten: 12, prio: 3,
      wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die 20. Für jeden Dart außerhalb des 20er-Segments machst du einen Strich in einer von vier Spalten: <b>links</b> (5, 12 …), <b>rechts</b> (1, 18 …), <b>zu tief</b> (unter dem Segment, etwa im Bull-Bereich oder darunter) oder <b>zu hoch</b> (über dem Board).</p><p>Eintragen: Darts im 20er-Segment. Die Spalte mit den meisten Strichen notierst du im Tagebuch.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60)' },
      ziel: { leicht: 16, normal: 22, schwer: 28 },
      tipp: 'Links bei Rechtshändern deutet oft auf Rumpf und Stand, rechts auf den Ellenbogen, tief auf Pendel oder Tempo, hoch auf Release oder Handgelenk. Häufigste Ursachen, nicht die einzigen.',
      varianten: { leichter: '15 Aufnahmen; Eintrag dann von 45 im Kopf umrechnen oder nur die Strichliste führen.', schwerer: 'Zusätzlich für jeden Treffer notieren, ob er im oberen oder unteren Teil des Segments steckt.' } },
    { id: 't8-d7', titel: 'Anfang gegen Ende', minuten: 8, prio: 3,
      wie: `<p>Zweigeteilter Drill: <b>5 Aufnahmen</b> auf die 20 gleich nach dem Segment-Test, also am Anfang der Einheit, und <b>5 Aufnahmen</b> ganz am Ende deiner Einheit. Notiere beide Teile getrennt.</p><p>Eintragen: Darts im 20er-Segment aus beiden Teilen zusammen.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment (von 30, Anfang plus Ende)' },
      ziel: { leicht: 8, normal: 11, schwer: 15 },
      tipp: 'Ist der zweite Teil deutlich schwächer, planst du künftig eine Pause nach etwa 20 Minuten ein oder kürzt die Einheit.',
      varianten: { leichter: 'Je 3 Aufnahmen am Anfang und am Ende.', schwerer: 'Am Ende vor den 5 Aufnahmen keine Pause einlegen.' } }
  ],
  challenge: { id: 't8-c', titel: 'Benchmark: 20er-Bucket', minuten: 10,
    wie: `<p>Exakt wie an Tag 1: <b>10 Aufnahmen (30 Darts)</b> auf die 20, Zielpunkt Triple-Mitte, jede Aufnahme aus deiner Fußmarke. Du zählst die tatsächlichen Punkte jeder Aufnahme – 1er und 5er zählen mit, Fehlwürfe zählen 0. Notiere die Summe neben deinem Wert von Tag 1.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 170, silber: 230, gold: 300 } },
  reflexion: 'Welcher Wert hat sich seit Tag 1 am meisten verbessert, welcher am wenigsten – und welchen einen Baustein aus dem Video nimmst du mit?',
  hausaufgabe: 'Trag deine heutigen Benchmark-Werte neben die Werte von Tag 1 und Tag 2 ins Tagebuch ein. Schreib darunter einen Satz: Woran arbeite ich bis zum Stufentest an Tag 20 besonders?'
},
{
  tag: 9, stufe: 1, titel: 'Rhythmus und Routine', fokus: 'rhythmus', minuten: 45, test: false,
  lektion: {
    html: `<p>Du hast jetzt alle Bausteine eines Wurfs: Stand, Griff, Ziellinie, Pendel, Release und Durchschwingen. Heute verbinden wir sie zu einem festen Ablauf. Denn das größte Problem vieler Hobbyspieler ist nicht ein einzelner Technikfehler, sondern dass jeder Wurf ein bisschen anders vorbereitet wird.</p>
<p><b>Die Pre-Shot-Routine.</b> Eine Routine ist eine feste Abfolge kleiner Schritte vor jedem Dart. Sie ist eines der am besten belegten Werkzeuge der Sportpsychologie: Eine Meta-Analyse über 15 Sportarten mit rund 800 Athletinnen und Athleten (Rupprecht, Tran und Gröpel, 2021) fand, dass Routinen die Leistung verbessern – im Training und im Wettkampf, mit und ohne Druck, auf jedem Leistungsniveau. Besonders geeignet sind Aufgaben mit einigen Sekunden Vorbereitung. Darts passt genau in dieses Muster.</p>
<p><b>Deine Routine in fünf Schritten</b> (eine Vorlage, die du anpassen darfst):</p>
<ol><li><b>Fuß in die Marke</b> – Stand einnehmen.</li><li><b>Atmen</b> – einmal ruhig aus.</li><li><b>Ziel wählen</b> – ein konkreter Punkt.</li><li><b>Blick einrasten</b> – Dart in die Linie, kurz ruhig.</li><li><b>Werfen und halten</b> – Durchschwingen, Blick bleibt am Ziel.</li></ol>
<p>Das dauert etwa fünf bis acht Sekunden für den ersten Dart, danach wiederholst du die Schritte drei bis fünf für Dart zwei und drei.</p>
<p><b>Rhythmus innerhalb der Aufnahme.</b> Die drei Darts einer Aufnahme sollten im gleichen Tempo kommen: kein Hetzen nach einem schlechten Dart, kein endloses Zögern vor dem dritten. Ein inneres „eins – zwei – drei“ hilft vielen Spielern, gleichmäßig zu bleiben.</p>
<p><b>Rhythmus zwischen den Aufnahmen.</b> Auch das Holen der Darts gehört dazu: ruhig zum Board, Darts ziehen, zurück, Fuß in die Marke, ausatmen. Wer zurückhetzt und sofort wirft, beginnt jede Aufnahme mit erhöhtem Puls und ohne Routine.</p>
<p><b>Warum das so wichtig ist:</b> Eine Routine macht jeden Wurf gleicher, ohne dass du über Technik nachdenken musst. Und sie ist dein Anker, wenn es später ernst wird: Unter Druck greifst du nicht auf Gedanken zurück, sondern auf Gewohnheiten. Heute legst du deine Routine fest und wendest sie bei jedem Dart an.</p>`,
    vertiefung: [
      { titel: 'Wissenschaft: Warum Routinen wirken', html: `<p>Die bereits erwähnte Meta-Analyse ist bemerkenswert, weil ihr Ergebnis so breit ist: Routinen halfen unabhängig von Alter, Geschlecht, Leistungsniveau und Art der Routine. Sie halfen im Labor und im Wettkampf. Das heißt nicht, dass jede Routine gleich gut ist, aber es heißt: Eine feste Vorbereitung ist besser als keine.</p>
<p>Warum? Die Forschung bietet mehrere Erklärungen, die sich ergänzen. Erstens lenkt eine Routine die Aufmerksamkeit auf aufgabenrelevante Dinge – Ziel, Atem, Stand – statt auf Sorgen oder den Spielstand. Zweitens schafft sie eine immer gleiche Ausgangslage, aus der die eingeübte Bewegung starten kann. Drittens gibt sie ein Gefühl von Kontrolle, gerade wenn die Situation sich unkontrollierbar anfühlt.</p>
<p>Passend dazu fand eine Darts-Studie (Lohse, Sherwood und Healy, 2010), dass Werfer mit einer Aufmerksamkeit auf das Ziel statt auf den eigenen Körper weniger Vorbereitungszeit brauchten und genauer warfen. Zur Einordnung: Ob dieser Effekt allgemein gilt, wird in der Wissenschaft inzwischen kritisch diskutiert. Für deine Routine heißt das trotzdem: Der letzte Gedanke vor dem Wurf gehört dem Ziel, nicht dem Ellenbogen.</p>
<p>Wichtig ist, dass die Routine <b>kurz</b> bleibt und im Training genauso abläuft wie im Spiel. Eine Routine, die du nur „wenn es drauf ankommt“ benutzt, ist keine Routine, sondern ein Fremdkörper.</p>` },
      { titel: 'Die Routine in drei Wochen automatisieren', html: `<p>Eine neue Routine fühlt sich anfangs mechanisch an. Das ist normal und gewollt. Trainer empfehlen einen Aufbau in drei Phasen.</p>
<p><b>Phase 1 (diese Woche):</b> Du sprichst die Schritte bei jedem Dart mit, leise oder im Kopf: „Fuß – atmen – Punkt – einrasten – werfen.“ Das verlangsamt dich, aber es prägt die Reihenfolge ein.</p>
<p><b>Phase 2 (nächste Woche):</b> Du verkürzt die Routine, bis sie ohne Worte abläuft. Vielleicht bleibt nur ein einziges Schlüsselwort übrig, zum Beispiel „Punkt“. Der Ablauf ist trotzdem vollständig.</p>
<p><b>Phase 3 (danach):</b> Routine-Check. Du filmst ab und zu neun Darts und prüfst, ob jede Aufnahme ungefähr gleich lange dauert. Große Schwankungen deuten darauf hin, dass du in bestimmten Situationen aus der Routine fällst – etwa nach einem Fehlwurf.</p>
<p>Ein Gedanke zur Gewohnheitsbildung: In einer bekannten Studie des University College London brauchten Teilnehmende im Mittel 66 Tage, bis eine neue tägliche Handlung weitgehend automatisch ablief. Ein einzelner verpasster Tag schadete dabei kaum. Dieser Kurs hat 100 Trainingstage – mehr als die Spanne, die eine echte Gewohnheit im Mittel braucht. Wenn du die Routine ab heute bei jedem Dart nutzt, gehört sie am Ende dir.</p>` },
      { titel: 'Rhythmus, Takt und Musik', html: `<p>Ein gleichmäßiger Rhythmus von Dart zu Dart und von Aufnahme zu Aufnahme ist Trainerwissen, das fast alle teilen. Zu langes Zögern wird häufig mit Überdenken und Anspannung in Verbindung gebracht, Hetzen mit unsauberen Würfen. Dein Ziel ist dein eigenes, gleichbleibendes Tempo – nicht das eines anderen.</p>
<p><b>Metronom:</b> Eine kostenlose Metronom-App kann helfen, ein Gefühl für Gleichmäßigkeit zu entwickeln. Stell sie auf einen ruhigen Takt ein, etwa einen Schlag alle vier bis fünf Sekunden, und wirf auf jeden Schlag einen Dart. Dieser Wert ist ein Vorschlag, kein Studienwert. Wenn er sich zu schnell oder zu langsam anfühlt, passe ihn an – es geht darum, dass du in einem Takt bleibst, nicht in einem bestimmten.</p>
<p><b>Musik:</b> Ein Ratgeber für Darts-Coaching empfiehlt, mit Musik zu trainieren, deren Tempo zum eigenen Wurf passt – ruhige Werfer mit ruhigen Titeln. Im Spiel kann man den Takt dann im Kopf abspielen, um Rhythmus und Ruhe zu halten. Probier es heute im Musik-Drill aus und finde einen Song, der „deinen“ Takt hat.</p>
<p><b>Der Gegenpol:</b> Eine Routine darf nicht zum Korsett werden. Wenn du an einem Tag merkst, dass sich dein natürlicher Rhythmus etwas verändert, ist das in Ordnung. Wichtig ist nur, dass du innerhalb einer Einheit gleichmäßig bleibst.</p>` },
      { titel: 'Selbstanalyse: Wo fällst du aus der Routine?', html: `<p>Jeder Spieler hat Situationen, in denen die Routine bröckelt. Sie zu kennen ist die halbe Lösung. Achte heute auf diese typischen Momente:</p>
<p><b>Nach einem guten Dart:</b> Viele werden euphorisch schneller und werfen den nächsten „im Flow“ – ohne einzurasten. Oft folgt ein Ausreißer.</p>
<p><b>Nach einem schlechten Dart:</b> Der Ärger beschleunigt den nächsten Wurf, oder man beginnt zu grübeln und zielt ewig. Beides verlässt den gewohnten Takt.</p>
<p><b>Beim dritten Dart:</b> Die freie Hand ist leer, man will fertig werden. Prüf, ob der dritte Dart schneller kommt als die anderen.</p>
<p><b>Nach dem Holen der Darts:</b> Man kommt zurück, steht noch nicht richtig und wirft schon. Der erste Dart der neuen Aufnahme ist dann oft der schlechteste.</p>
<p>Markiere dir heute bei jeder Aufnahme mit einem Strich, wenn du die Routine abgekürzt hast. Am Ende zählst du: In welcher der vier Situationen passiert es am häufigsten? Das ist deine persönliche Baustelle für die nächsten Tage. Für viele ist es der Moment nach einem schlechten Dart – dafür bekommst du morgen ein eigenes Werkzeug, den Reset mit Atmung.</p>` },
      { titel: 'Übungs-Hintergrund: Konstanz statt Glückstreffer', html: `<p>Im heutigen Zusatzdrill „Konstanz-Kette“ zählst du, wie viele Aufnahmen mindestens 26 Punkte bringen. Die Idee stammt aus einem Trainingsspiel, das ein erfahrener Profi beschrieben hat: Dort geht es um möglichst viele Aufnahmen mit 60 oder mehr Punkten auf die 20. Die Schwellen in der Originalfassung liegen deutlich über dem Niveau dieser Stufe. Deshalb nutzen wir eine abgeschwächte Version mit 26 Punkten.</p>
<p>Warum 26? Das ist die Summe von einmal 20, einmal 5 und einmal 1 – also eine Aufnahme, bei der alle drei Darts im Fächer um die 20 landen. Damit belohnt die Übung Gleichmäßigkeit, nicht den einzelnen Glückstreffer im Triple.</p>
<p>Diese Denkweise ist wichtig: Ein Average entsteht nicht aus seltenen Triples, sondern aus vielen ordentlichen Aufnahmen. Ein Spieler, der konstant 40 wirft, ist auf Dauer besser als einer, der zwischen 100 und 7 schwankt. Und Konstanz entsteht aus genau dem, was du heute übst: Rhythmus und Routine.</p>
<p>Später im Kurs steigt die Schwelle schrittweise. Notiere dir deinen heutigen Wert – er ist ein guter Gradmesser dafür, wie gleichmäßig du wirfst.</p>` }
    ],
    fehler: [
      { bild: 'Nach einem schlechten Dart kommt der nächste hektisch hinterher.', ursache: 'Ärger beschleunigt den Ablauf, die Routine wird übersprungen.', korrektur: 'Bewusst einmal ausatmen und mit Schritt 1 der Routine neu starten – auch mitten in der Aufnahme.' },
      { bild: 'Vor manchen Darts zielst du sehr lange, vor anderen kaum.', ursache: 'Kein fester Ablauf; Unsicherheit verlängert das Zielen.', korrektur: 'Fünf-Schritte-Routine laut mitsprechen; wenn das Einrasten nicht klappt, absetzen und neu beginnen statt ewig zu zielen.' },
      { bild: 'Der erste Dart nach dem Holen ist oft der schlechteste.', ursache: 'Du wirfst, bevor du richtig stehst und ruhig atmest.', korrektur: 'Abholroutine: ruhig zurück, Fuß in die Marke, einmal ausatmen – erst dann werfen.' },
      { bild: 'Die Routine dauert immer länger und fühlt sich zäh an.', ursache: 'Zu viele Schritte oder zu viel Technik-Denken in der Routine.', korrektur: 'Kürzen auf das Wesentliche; ein Schlüsselwort wie „Punkt“ ersetzt die Aufzählung.' },
      { bild: 'Im Training klappt die Routine, beim Spiel mit Freunden vergisst du sie.', ursache: 'Die Routine ist noch nicht automatisch und an die Trainingssituation gebunden.', korrektur: 'Routine bewusst unter Ablenkung üben (Musik, Gespräche) und auch bei lockeren Spielen benutzen.' }
    ],
    merke: ['Fuß – atmen – Punkt – einrasten – werfen.', 'Gleiches Tempo für alle drei Darts.', 'Die Routine gilt im Training genauso wie im Spiel.', 'Routine beruhigt – auch später unter Druck.']
  },
  aufwaermen: { text: 'Lockern wie gewohnt. Dann 3 Minuten lockere Darts auf die 20 und dabei leise „eins – zwei – drei“ mitzählen, um einen Takt zu finden.', minuten: 5 },
  drills: [
    { id: 't9-d1', titel: 'Routine-Aufbau', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte). Bei jedem Dart sprichst du die Routine leise mit: „Fuß – atmen – Punkt – einrasten – werfen.“ Beim zweiten und dritten Dart reicht „Punkt – einrasten – werfen“. Ja, das ist langsam. Genau das ist heute das Ziel.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit voller Routine (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wenn du merkst, dass du einen Schritt auslässt, setz ab und beginne den Dart neu. Eine halbe Routine trainiert die Lücke mit.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: '20 Aufnahmen und zusätzlich jede ausgelassene Routine mit einem Strich notieren.' } },
    { id: 't9-d2', titel: 'Abholroutine', minuten: 10, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Nach jeder Aufnahme: ruhig zum Board gehen, Darts mit leichter Drehung ziehen, ruhig zurück, Fuß in die Marke, einmal ausatmen. Erst dann geht es weiter.</p><p>Eintragen: Aufnahmen, bei denen du die komplette Abholroutine eingehalten hast.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit vollständiger Abholroutine (von 15)' },
      ziel: { leicht: 8, normal: 11, schwer: 14 },
      tipp: 'Das Ziehen der Darts ist eine gute Gelegenheit, den letzten Wurf abzuhaken. Auf dem Rückweg ist er vorbei.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Zusätzlich zählen nur Aufnahmen, in denen mindestens 1 Dart im 20er-Segment steckt.' } },
    { id: 't9-d3', titel: 'Metronom-Takt', minuten: 12, prio: 2,
      wie: `<p>Stell eine Metronom-App auf einen ruhigen Takt (Vorschlag: ein Schlag alle 4–5 Sekunden; anpassen, wenn es sich falsch anfühlt). Wirf <b>5 Blöcke à 9 Darts</b> (3 Aufnahmen) auf die 20, jeder Dart auf einen Schlag. Zwischen den Blöcken kurz lockern.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment im Takt (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Der Takt soll dich tragen, nicht hetzen. Wenn du ständig hinterherläufst, verlangsame das Metronom.',
      varianten: { leichter: '3 Blöcke à 9 Darts.', schwerer: 'Zwei Blöcke mit etwas schnellerem und zwei mit etwas langsamerem Takt – wo gruppierst du am besten?' } },
    { id: 't9-d4', titel: 'Musik-Takt auf die 19', minuten: 10, prio: 3,
      wie: `<p>Wähle einen ruhigen Song, dessen Tempo sich nach deinem Wurf anfühlt. Wirf <b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte) und lass dich vom Takt der Musik tragen – Routine bleibt vollständig.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment mit Musik (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Passt der Song nicht, wechsle ihn nach der fünften Aufnahme. Notiere dir den Song, der passt – er ist ein Werkzeug für später.',
      varianten: { leichter: 'Auf die 20 statt auf die 19.', schwerer: 'Einen Song mit deutlich anderem Tempo wählen und trotzdem bei deinem eigenen Rhythmus bleiben.' } },
    { id: 't9-d5', titel: 'Der dritte Dart', minuten: 12, prio: 3,
      wie: `<p><b>18 Aufnahmen</b> auf die 20. Du wirfst alle Darts mit Routine, achtest aber besonders auf den dritten: freie Hand in derselben Position wie vorher, gleicher Takt, gleiche Routine.</p><p>Eintragen: Nur die dritten Darts, die im 20er-Segment stecken.</p>`,
      eingabe: { typ: 'treffer', von: 18, label: 'Dritte Darts im 20er-Segment (von 18)' },
      ziel: { leicht: 5, normal: 7, schwer: 10 },
      tipp: 'Vergleiche für dich mit den ersten Darts. Ist der dritte deutlich schwächer, probier einen vierten Dart in der freien Hand.',
      varianten: { leichter: '12 Aufnahmen.', schwerer: 'Die dritten Darts gehen auf die 19 statt auf die 20 – Zielwechsel innerhalb der Aufnahme.' } },
    { id: 't9-d6', titel: 'Routine am Bull', minuten: 10, prio: 3,
      wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf das Bull, jeder Dart mit vollständiger Routine. Das Bull ist ein kleines, klares Ziel – ideal, um das Einrasten zu üben.</p><p>Eintragen: Darts in Bull oder Single-Bull.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in Bull oder Single-Bull (von 30)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Vergleiche mit Tag 1. Auch ein oder zwei Treffer mehr sind ein Zeichen, dass die Bausteine zusammenwachsen.',
      varianten: { leichter: 'Alle Darts innerhalb des Triple-Rings zählen.', schwerer: 'Nur das Bullseye (50) zählt.' } },
    { id: 't9-d7', titel: 'Konstanz-Kette 26+', minuten: 12, prio: 3,
      wie: `<p><b>20 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte), jeweils mit Routine. Gezählt wird jede Aufnahme mit <b>mindestens 26 Punkten</b>. Das ist eine abgeschwächte Fassung eines bekannten Konstanz-Spiels, angepasst an Stufe 1.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Aufnahmen mit mind. 26 Punkten (von 20)' },
      ziel: { leicht: 7, normal: 10, schwer: 13 },
      tipp: 'Jage nicht das Triple, um eine schlechte Aufnahme zu retten. Bleib bei deinem Punkt und deinem Takt.',
      varianten: { leichter: 'Schwelle 20 Punkte.', schwerer: 'Zähle die längste Serie von Aufnahmen mit 26+ in Folge.' } }
  ],
  challenge: { id: 't9-c', titel: 'Rhythmus-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte), Punkte zählen. Jeder Dart mit Routine, jede Aufnahme im gleichen Takt. Kommst du aus dem Takt, setzt du den Dart ab und beginnst ihn neu.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 175, silber: 235, gold: 305 } },
  reflexion: 'In welcher Situation bist du heute am häufigsten aus deiner Routine gefallen – und woran hast du es gemerkt?',
  hausaufgabe: 'Schreib deine persönliche Routine in maximal fünf Wörtern auf einen Zettel und häng ihn neben das Board. Spiel sie abends einmal im Kopf durch, Dart für Dart.'
},
{
  tag: 10, stufe: 1, titel: 'Atmung und Ruhe', fokus: 'atmung', minuten: 45, test: false,
  lektion: {
    html: `<p>Neun Trainingstage Fundament liegen hinter dir. Heute geht es um etwas, das du immer dabeihast und das trotzdem kaum jemand bewusst nutzt: deinen Atem. Er ist das direkteste Werkzeug, um Körper und Kopf zur Ruhe zu bringen – vor jedem Dart, nach jedem Fehlwurf und später in jedem wichtigen Leg.</p>
<p><b>Werfen nach dem Ausatmen.</b> Viele Spieler werfen in einer kurzen, natürlichen Pause nach einem ruhigen Ausatmen. Aus dem Präzisionsschießen ist bekannt, dass der Schuss häufig genau in dieser Pause fällt. Für Darts ist das nicht eigens untersucht, aber es ist eine bewährte Empfehlung: einmal ruhig ausatmen, kurz ruhig sein, werfen.</p>
<p><b>Keine Luft anhalten.</b> Wer die Luft lange anhält, baut Spannung auf – in Brust, Schultern und Unterarm. Genau die Spannung, die wir beim Griff mühsam herausgenommen haben. Die Pause nach dem Ausatmen ist kurz und entspannt, kein Tauchgang.</p>
<p><b>Der Atem-Anker.</b> Vor jeder Aufnahme einmal etwa vier Sekunden ein- und sechs Sekunden ausatmen. Die längere Ausatmung wirkt beruhigend. Diese Zeitwerte sind ein Kurs-Vorschlag, kein Studienergebnis – wichtig ist nur, dass das Ausatmen länger dauert als das Einatmen.</p>
<p><b>Der 3-R-Reset nach Fehlern:</b> <b>Registrieren</b> – wo lag der Dart? Ein Wort genügt: „tief“. <b>Rausatmen</b> – einmal lang aus. <b>Routine</b> – zurück zu Schritt 1. Diese Vorlage ist eine Eigenentwicklung dieses Kurses, aufgebaut auf Routine- und Atemwissen. Sie verhindert, dass ein schlechter Dart den nächsten mitreißt.</p>
<p><b>Aufregung ist normal.</b> Herzklopfen, feuchte Hände, schnellere Atmung – das ist keine Schwäche, sondern ganz normale Aktivierung. Du musst sie nicht wegmachen. Du brauchst nur ein Werkzeug, das dich zurück in deinen Ablauf bringt. Das ist der Atem.</p>
<p><b>Warum das so wichtig ist:</b> Deine Technik ist in einem ruhigen Körper zuhause. Wenn der Puls steigt und die Schultern hochgehen, verändern sich Griffdruck, Tempo und Release, ohne dass du es merkst. Ein ruhiger Atemzug ist der schnellste Weg zurück.</p>
<p>Heute übst du, den Atem in deine Routine einzubauen, und testest ihn mit erhöhtem Puls.</p>`,
    vertiefung: [
      { titel: 'Was über Atmung und Präzision bekannt ist', html: `<p>Für Darts selbst gibt es kaum Atemforschung. Wir müssen deshalb ehrlich auf Nachbardisziplinen schauen und sagen, wie gut die Übertragung ist.</p>
<p><b>Schießsport:</b> Aus dem Präzisionsschießen wird berichtet, dass Schützen bevorzugt in der natürlichen Pause am Ende des Ausatmens abdrücken und Spitzenschützen offenbar sogar zwischen zwei Herzschlägen. Ein Forscher beschreibt das als etwas, das sich eher unbewusst durch viel Wiederholung entwickelt. Das stammt aus einer populärwissenschaftlichen Quelle und ist nicht auf Darts geprüft – aber das Prinzip „Ruhe im Moment der Ausführung“ ist plausibel übertragbar.</p>
<p><b>Golf:</b> In der Quiet-Eye-Studie mit Golfern (Moore und Kollegen, 2012) ging bessere Leistung mit einer stärkeren Verlangsamung der Herzfrequenz kurz vor dem Putt einher. Für Golf ist das gut belegt, für Darts nicht untersucht.</p>
<p><b>Was wir daraus machen:</b> Wir versprechen dir nicht, dass du durch Atmung mehr triffst. Wir empfehlen dir ein einfaches, kostenloses Werkzeug, das in verwandten Sportarten mit Ruhe und guter Ausführung zusammenhängt und das dir keine Nachteile bringt: einmal ruhig ausatmen, dann werfen.</p>
<p>Eine Warnung aus der Trainerpraxis gehört dazu: Langes Luftanhalten erhöht die Anspannung. Wenn du merkst, dass du beim Zielen den Atem anhältst und das Zielen immer länger wird, ist das ein Signal, abzusetzen und neu zu beginnen.</p>` },
      { titel: 'Atemtechniken für drei Situationen', html: `<p><b>1. Vor jeder Aufnahme – der Atem-Anker:</b> Fuß in die Marke, etwa vier Sekunden durch die Nase ein, etwa sechs Sekunden durch den Mund aus. Dann folgt der Rest deiner Routine. Das dauert keine zehn Sekunden und wird schnell selbstverständlich.</p>
<p><b>2. Vor jedem Dart – das kurze Aus:</b> Innerhalb der Aufnahme reicht ein kurzes, ruhiges Ausatmen beim Einrasten. Kein großes Ritual, sondern ein natürliches Loslassen von Spannung, bevor der Arm schwingt.</p>
<p><b>3. Nach Ärger oder Aufregung – die Box-Atmung:</b> Vier Sekunden ein, vier halten, vier aus, vier halten, zwei Runden. Das Halten ist hier kurz und bewusst, nicht verkrampft. Diese Technik ist eher für Pausen zwischen Aufnahmen gedacht, wenn dich etwas aus dem Konzept gebracht hat – nicht für jeden Dart.</p>
<p>Probier aus, welche Varianten sich für dich natürlich anfühlen. Manche Spieler bevorzugen ein einziges hörbares Ausatmen, andere zählen still. Entscheidend ist, dass du deine Atemtechnik im Training genauso einsetzt wie später im Spiel.</p>
<p>Ein Hinweis: Wenn dir bei Atemübungen schwindelig wird, atmest du zu tief oder zu schnell. Dann normal weiteratmen und die Übung ruhiger angehen. Wer Atemwegs- oder Herzprobleme hat, macht nur das, was sich gut anfühlt.</p>` },
      { titel: 'Wissenschaft: Training mit ein bisschen Druck', html: `<p>Ein interessanter Befund kommt aus einer Studie mit Darts-Anfängern (Oudejans und Pijpers, 2010). Eine Gruppe trainierte auf niedriger Höhe an einer Kletterwand, also mit leichter Nervosität. Diese Gruppe hielt ihre Leistung später auch dann, als die Nervosität hoch war. Die Kontrollgruppe, die ganz entspannt trainiert hatte, fiel unter hohem Stress ab.</p>
<p>Daraus folgt ein wichtiger Grundsatz für den ganzen Kurs: <b>Ein bisschen Druck gehört ins Training.</b> Nicht so viel, dass es frustriert, aber genug, dass du übst, mit Aktivierung umzugehen.</p>
<p>Passend dazu zeigen große Auswertungen von Profi-Checkouts (Ötting und Kollegen, 2020, über 32.000 Würfe), dass Profis im Schnitt unter Druck nicht schlechter werfen. Sie haben über Jahre gelernt, mit Druck zu leben. Das ist eine ermutigende Nachricht: Druckfestigkeit ist trainierbar.</p>
<p>Im heutigen Drill „Puls hoch, Hand ruhig“ simulierst du eine körperliche Form von Druck: Du bringst deinen Puls mit ein paar Hampelmännern nach oben und musst dann mit Atem und Routine trotzdem sauber werfen. Das ist kein Fitnesstraining, sondern eine Übung im Umschalten von Aufregung auf Ruhe. Wenn das gelingt, hast du ein Werkzeug, das dir in jedem engen Spiel hilft.</p>` },
      { titel: 'Der 3-R-Reset im Detail', html: `<p>Ein Fehlwurf ist nicht das Problem. Das Problem ist der nächste Dart, der aus Ärger, Hektik oder Grübeln geworfen wird. Der 3-R-Reset ist dafür da, diese Kette zu unterbrechen.</p>
<p><b>Registrieren:</b> Schau kurz hin, wo der Dart steckt, und benenne es mit einem Wort: „tief“, „links“, „gut“. Mehr nicht. Keine Analyse, keine Technik-Korrektur nach einem einzelnen Dart. Das Wort sorgt dafür, dass die Information ankommt, ohne dass du dich darin verlierst.</p>
<p><b>Rausatmen:</b> Einmal lang aus. Damit gehen Schultern und Unterarm wieder runter. Viele Spieler merken erst bei diesem Atemzug, wie angespannt sie waren.</p>
<p><b>Routine:</b> Zurück zu Schritt 1 deiner Routine. Fuß, Atem, Punkt, einrasten, werfen. Der nächste Dart beginnt bei null.</p>
<p>Am Anfang wirkt das übertrieben, besonders mitten in einer Aufnahme. Mach es trotzdem bei jedem Fehlwurf, bis es automatisch läuft. Später wird der Reset so kurz, dass ihn von außen niemand bemerkt.</p>
<p>Wichtig: Technikkorrekturen gehören nicht in den Reset. Erst wenn sich über mindestens zehn Aufnahmen ein Muster zeigt, denkst du über Technik nach – und dann zwischen den Aufnahmen, nicht während.</p>` },
      { titel: 'Selbstanalyse: Wie aktiviert bist du?', html: `<p>Jeder Mensch hat einen Bereich der Aktivierung, in dem er am besten wirft. Zu entspannt – und du wirst nachlässig, die Konzentration wandert. Zu aufgeregt – und Griff, Tempo und Atem geraten durcheinander. Die eigene Mitte zu kennen hilft enorm.</p>
<p>Probier heute eine einfache Skala: Vor jedem Drill schätzt du deine Aktivierung von 1 (schläfrig) bis 10 (Herz rast). Notiere den Wert neben dem Ergebnis. Nach ein paar Tagen siehst du vielleicht ein Muster: Bei welchem Wert waren deine besten Ergebnisse?</p>
<p>Typische Zeichen zu hoher Aktivierung: Du wirfst schneller als sonst, die Schultern sind oben, der Griff wird fest, die Darts landen eher hoch. Typische Zeichen zu niedriger Aktivierung: Du wirfst ohne Routine, schaust umher, die Darts streuen ziellos.</p>
<p>Zu hoch? Atem-Anker und langsameres Holen der Darts. Zu niedrig? Ein kleines Ziel setzen („diese drei Darts alle in die 20“), kurz aufrecht hinstellen, Tempo der Routine etwas anziehen.</p>
<p>Diese Selbstbeobachtung ist kein Selbstzweck. Sie bereitet die späteren Stufen vor, in denen es um Matchdruck und Finishes geht. Wer seine Aktivierung lesen kann, kann sie auch steuern.</p>` }
    ],
    fehler: [
      { bild: 'Beim Zielen hältst du unbemerkt lange die Luft an.', ursache: 'Konzentration wird mit Anspannung verwechselt.', korrektur: 'Bewusst ausatmen beim Einrasten; wenn das Zielen länger als ein paar Sekunden dauert, absetzen und neu beginnen.' },
      { bild: 'Nach einem Fehlwurf ist der nächste Dart noch schlechter.', ursache: 'Ärger überträgt sich in Tempo und Griff.', korrektur: '3-R-Reset: Registrieren, Rausatmen, Routine – bei jedem Fehlwurf, auch mitten in der Aufnahme.' },
      { bild: 'Mit erhöhtem Puls fliegen die Darts eher hoch.', ursache: 'Mehr Spannung und schnelleres Tempo verändern den Release.', korrektur: 'Vor der Aufnahme zwei ruhige Atem-Anker und das Holen der Darts bewusst verlangsamen.' },
      { bild: 'Die Atemübung macht dich schwindelig oder unruhig.', ursache: 'Zu tiefes oder zu schnelles Atmen.', korrektur: 'Normal weiteratmen, nur das Ausatmen etwas verlängern. Die Atmung soll beruhigen, nicht anstrengen.' },
      { bild: 'Du atmest vor der Aufnahme ruhig, wirfst dann aber alle drei Darts hastig.', ursache: 'Der Atem ist nur am Anfang eingebaut, nicht zwischen den Darts.', korrektur: 'Vor Dart zwei und drei ein kurzes Ausatmen beim Einrasten ergänzen.' }
    ],
    merke: ['Ausatmen, dann in der kurzen Pause werfen.', 'Nie krampfhaft die Luft anhalten.', 'Registrieren – Rausatmen – Routine.', 'Aufregung ist normal; der Atem bringt dich zurück.']
  },
  aufwaermen: { text: 'Lockern wie gewohnt, dann zwei Runden Box-Atmung (4 ein, 4 halten, 4 aus, 4 halten). Danach 2 Minuten lockere Darts auf die 20, vor jedem Dart einmal ruhig ausatmen.', minuten: 5 },
  drills: [
    { id: 't10-d1', titel: 'Ein Atemzug pro Dart', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte). Vor jedem Dart einmal ruhig ausatmen und in der kurzen Pause danach werfen. Vor jeder Aufnahme zusätzlich der Atem-Anker (etwa 4 Sekunden ein, 6 aus).</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Atmung (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Wenn du merkst, dass du die Luft anhältst, ist das Ausatmen zu kurz geworden. Lieber hörbar aus als gar nicht.',
      varianten: { leichter: '10 Aufnahmen, Atem-Anker nur vor jeder Aufnahme.', schwerer: '20 Aufnahmen, zusätzlich vor jeder Aufnahme die Aktivierung (1–10) notieren.' } },
    { id: 't10-d2', titel: 'Atem-Anker auf die 19', minuten: 10, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte). Vor jeder Aufnahme der vollständige Atem-Anker, dann die Routine. Zwischen den Aufnahmen gehst du langsam zum Board und zurück.</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Bei Zielwechsel auf die 19 neigen viele dazu, schneller zu werden. Gleiches Tempo wie auf die 20.',
      varianten: { leichter: 'Auf die 20.', schwerer: 'Abwechselnd eine Aufnahme auf 19 und auf 20, Atem-Anker bei jedem Wechsel.' } },
    { id: 't10-d3', titel: 'Puls hoch, Hand ruhig', minuten: 12, prio: 2,
      wie: `<p><b>8 Runden:</b> Mach <b>15 Hampelmänner</b> (oder 10 Kniebeugen), geh an die Linie, nimm dir zwei ruhige Atem-Anker und wirf dann <b>eine Aufnahme</b> auf die 20 (Zielpunkt Triple-Mitte). Zähle die Punkte aller 8 Aufnahmen.</p><p>Wer Beschwerden an Knien oder Herz hat, nimmt eine sanftere Variante (zum Beispiel zügiges Gehen auf der Stelle).</p>`,
      eingabe: { typ: 'punkte', max: 1440, label: 'Gesamtpunkte aus 8 Aufnahmen mit erhöhtem Puls' },
      ziel: { leicht: 150, normal: 200, schwer: 260 },
      tipp: 'Wirf nicht, solange du noch schnaufst. Lieber einen dritten Atem-Anker nehmen – genau das ist die Übung.',
      varianten: { leichter: '10 Hampelmänner und 6 Runden.', schwerer: '20 Hampelmänner und nur ein Atem-Anker vor jeder Aufnahme.' } },
    { id: 't10-d4', titel: '3-R-Reset im Fächer', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Nach jedem Dart, der nicht im 20er-Segment landet, machst du den vollständigen 3-R-Reset: ein Wort sagen (zum Beispiel „links“), lang ausatmen, Routine neu starten.</p><p>Eintragen: Darts im Fächer 5–20–1 (alle Felder dieser drei Zahlen).</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in 5, 20 oder 1 (von 45)' },
      ziel: { leicht: 22, normal: 28, schwer: 34 },
      tipp: 'Das Wort beim Registrieren beschreibt nur, wo der Dart liegt – nicht, was du falsch gemacht hast.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Gezählt wird nur das 20er-Segment.' } },
    { id: 't10-d5', titel: 'Ruhig auf den Doppelring', minuten: 12, prio: 3,
      wie: `<p>Ein Vorgeschmack auf die Doppel: <b>10 Aufnahmen (30 Darts)</b> auf die Doppel 20 – mit Atem-Anker vor jeder Aufnahme und kurzem Ausatmen vor jedem Dart. Gezählt wird jeder Dart in der Doppel 20 <b>oder</b> im äußeren Single-Feld der 20 (zwischen Triple- und Doppel-Ring). So trainierst du die richtige Höhe.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in D20 oder äußerem Single 20 (von 30)' },
      ziel: { leicht: 6, normal: 10, schwer: 14 },
      tipp: 'Ein Dart über dem Board kostet beim Doppel nichts außer dem Versuch. Lieber etwas zu hoch als in die Triple.',
      varianten: { leichter: 'Gezählt wird jeder Dart im 20er-Segment oberhalb der Triple.', schwerer: 'Nur Treffer in der Doppel 20 zählen.' } },
    { id: 't10-d6', titel: 'Konstanz-Kette mit Atem', minuten: 12, prio: 3,
      wie: `<p><b>20 Aufnahmen</b> auf die 20, jede mit Atem-Anker. Gezählt wird jede Aufnahme mit <b>mindestens 26 Punkten</b>. Vergleiche mit gestern.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Aufnahmen mit mind. 26 Punkten (von 20)' },
      ziel: { leicht: 8, normal: 11, schwer: 14 },
      tipp: 'Nach zwei schwachen Aufnahmen in Folge: Box-Atmung, kurz die Schultern lockern, dann weiter.',
      varianten: { leichter: 'Schwelle 20 Punkte.', schwerer: 'Schwelle 30 Punkte.' } },
    { id: 't10-d7', titel: 'Erster Dart zählt', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Nur der <b>erste</b> Dart jeder Aufnahme wird gewertet – Dart zwei und drei wirfst du trotzdem mit voller Routine. Vor dem ersten Dart: Atem-Anker, Ausatmen, einrasten. Dieser Dart muss ohne „Einwerfen“ sitzen.</p><p>Eintragen: erste Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 15, label: 'Erste Darts im 20er-Segment (von 15)' },
      ziel: { leicht: 4, normal: 6, schwer: 9 },
      tipp: 'Der Wunsch, den ersten Dart unbedingt zu treffen, macht ihn fest. Gerade hier: ausatmen und locker lassen.',
      varianten: { leichter: 'Gezählt werden erste Darts im Fächer 5–20–1.', schwerer: 'Nur der erste Dart wird überhaupt geworfen – danach Darts holen und neu beginnen (20 Durchgänge).' } }
  ],
  challenge: { id: 't10-c', titel: 'Atem-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte), Punkte zählen. Vor jeder Aufnahme ein Atem-Anker, vor jedem Dart ein kurzes Ausatmen. Nach jedem Dart außerhalb der 20: 3-R-Reset.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 180, silber: 240, gold: 310 } },
  reflexion: 'Hat dich der erhöhte Puls stärker aus dem Konzept gebracht als erwartet – oder hat dich der Atem schneller zurückgeholt, als du dachtest?',
  hausaufgabe: 'Nutze den Atem-Anker heute dreimal im Alltag (zum Beispiel vor einem Telefonat oder an einer roten Ampel). Je öfter du ihn außerhalb des Boards benutzt, desto schneller wirkt er am Board.'
},
{
  tag: 11, stufe: 1, titel: 'Konzentration: Fokus über lange Serien', fokus: 'mental', minuten: 45, test: false,
  lektion: {
    html: `<p>Routine und Atmung bringen dich in einen ruhigen Zustand. Heute geht es darum, diesen Zustand zu <b>halten</b> – nicht nur für eine Aufnahme, sondern über eine ganze Einheit. Viele Spieler kennen das: Die ersten zehn Aufnahmen laufen sauber, dann schleichen sich Fehlwürfe ein, obwohl sich an der Technik nichts geändert hat. Der Kopf war kurz woanders.</p>
<p><b>Konzentration ist begrenzt.</b> Ein Fachartikel zum gezielten Üben nennt als Erfahrungswert, dass Einsteiger volle Konzentration nur etwa 15 bis 20 Minuten am Stück halten. Das ist kein Makel, sondern eine Planungsgrundlage: Lange Einheiten brauchen Pausen, und es lohnt sich, die Aufmerksamkeit bewusst ein- und auszuschalten, statt sie dauernd auf halber Flamme laufen zu lassen.</p>
<p><b>Das Fokus-Fenster.</b> Trainer empfehlen, die Konzentration an die Oche zu binden. Wenn du in deine Fußmarke trittst, schaltest du „ein“: Routine, Atem, Punkt. Wenn du die Darts holst, schaltest du „aus“: Blick weg vom Board, Schultern lockern, kurz an etwas anderes denken. So verbrauchst du deine Konzentration nur dort, wo sie gebraucht wird.</p>
<p><b>Worauf du beim Wurf achtest.</b> Man unterscheidet einen inneren Fokus (auf den Körper, etwa „Ellenbogen ruhig“) und einen äußeren Fokus (auf die Wirkung, etwa „Dart fliegt in den Punkt“). Eine Darts-Studie fand mit äußerem Fokus kleinere Fehler und kürzere Vorbereitungszeiten. Neuere Auswertungen sehen diesen Vorteil allerdings kritischer, und in einer Studie mit Darts-Anfängern zeigte sich keiner. Die vernünftige Konsequenz, die auch viele Trainer empfehlen: Technik in kurzen Blöcken bewusst üben, beim Zielwurf aber den Kopf beim Ziel lassen.</p>
<p><b>Ein Dart nach dem anderen.</b> Wer während einer Serie mitrechnet, an den letzten Fehlwurf denkt oder schon das Ergebnis vor Augen hat, wirft mit halbem Kopf. Deine Aufmerksamkeit gehört dem Dart, den du gerade in der Hand hast – nicht dem davor und nicht dem Gesamtergebnis.</p>
<p><b>Warum das so wichtig ist:</b> Ab morgen liest du die Form deiner Gruppen, später spielst du ganze Legs. Beides verlangt, dass du über viele Aufnahmen aufmerksam bleibst. Wer seine Konzentration einteilen kann, trainiert länger mit Qualität – und wirft im entscheidenden Moment nicht mit leerem Tank.</p>
<p>Heute übst du das Ein- und Ausschalten, vergleichst inneren und äußeren Fokus und testest dich in einer langen Serie.</p>`,
    vertiefung: [
      { titel: 'Wissenschaft: Innen oder außen – was die Studien sagen', html: `<p>Die bekannteste Darts-Studie zu diesem Thema (Lohse, Sherwood und Healy, 2010) verglich Würfe mit innerem und äußerem Fokus. Mit äußerem Fokus – also mit der Aufmerksamkeit auf dem Ziel und der Flugbahn statt auf dem eigenen Arm – waren die Fehler kleiner, die Vorbereitung zwischen den Würfen kürzer, und ein Armmuskel arbeitete weniger. Die Bewegung wurde also sparsamer.</p>
<p>Lange galt das als klarer Befund. Inzwischen ist das Bild differenzierter. Eine kritische Neubewertung vieler Studien (McKay und Kollegen, 2024) fand nach der Korrektur für Veröffentlichungsverzerrungen praktisch keinen durchschnittlichen Effekt mehr, dafür große Unterschiede zwischen einzelnen Studien. Der Vorteil hängt also vermutlich von Bedingungen ab, die man noch nicht genau kennt. Und in einer Darts-Studie mit 20 Anfängern (Querfurth und Kollegen, 2016) brachte der äußere Fokus keinen Genauigkeitsvorteil.</p>
<p>Was bleibt für dich? Eine pragmatische Arbeitsteilung, die gängiger Trainerpraxis entspricht. In kurzen Technikblöcken darfst du bewusst auf Körperteile achten – zum Beispiel heute im Drill „Innen gegen außen“. Beim eigentlichen Zielwurf, im Spiel und unter Druck gehört der Kopf zum Ziel: Punkt, Flugbahn, Treffer.</p>
<p>Wir versprechen dir dabei keinen bestimmten Prozentwert. Der heutige Vergleichsdrill ist dein eigenes kleines Experiment: Notiere, mit welchem Hinweis deine Gruppe enger war, und nimm das als persönliche Erfahrung – nicht als Naturgesetz.</p>` },
      { titel: 'Wie lange hält Konzentration? Blöcke und Pausen', html: `<p>Ein Fachartikel zum gezielten Üben („deliberate practice“) beschreibt, was gutes Training ausmacht: ein klares Ziel pro Einheit, sofortige Rückmeldung, volle Konzentration, wettkampfnahe Aufgaben, Wiederholung mit steigender Schwierigkeit und genug Erholung. Als Erfahrungswert nennt er, dass Einsteiger volle Konzentration etwa 15 bis 20 Minuten am Stück halten.</p>
<p>Praktiker kommen zu ähnlichen Empfehlungen. Ein Trainer einer bekannten Online-Trainingsplattform rät in einem Herstellerartikel zu Einheiten von etwa 45 bis 55 Minuten mit kurzer Pause oder zu zwei Blöcken à 20 bis 25 Minuten, mit drei bis fünf Minuten Pause zwischen den Konzentrationsphasen. Seine Begründungen stammen überwiegend aus anderen Bereichen, die Evidenz für Darts ist also schwach – die Richtung passt aber zur Lernforschung, nach der Üben mit Pausen dem langen Üben am Stück überlegen ist.</p>
<p><b>Für deinen Trainingstag heißt das:</b></p>
<ul><li>Bis 20 Minuten: ein Block, voll konzentriert.</li><li>30 bis 45 Minuten: nach etwa 20 Minuten eine kurze Pause von drei bis fünf Minuten.</li><li>60 bis 90 Minuten: mehrere Blöcke à 20 bis 25 Minuten mit Pausen; die wichtigsten Drills an den Anfang.</li></ul>
<p>Eine Pause heißt: hinsetzen, trinken, Hände lockern, nicht nebenbei Nachrichten lesen. Wer die Pause mit Grübeln über die letzten Aufnahmen füllt, erholt sich nicht. Und wenn die Gruppe gegen Ende trotz Pausen deutlich auseinanderfällt, ist Aufhören klüger als Weiterwerfen.</p>` },
      { titel: 'Das Fokus-Fenster im Detail', html: `<p>Das Fokus-Fenster ist Trainerwissen, kein Studienergebnis – aber es ist einfach und passt gut zu allem, was du bisher aufgebaut hast. Es besteht aus zwei klaren Signalen.</p>
<p><b>Das „Ein“-Signal:</b> Der Moment, in dem dein Fuß in die Marke tritt. Ab hier gibt es nur noch deine Routine: Atem-Anker, Punkt wählen, einrasten, werfen. Kein Gedanke an den Spielstand, an die letzte Aufnahme oder an das Abendessen.</p>
<p><b>Das „Aus“-Signal:</b> Der Moment, in dem der dritte Dart steckt und du zum Board gehst. Jetzt darfst du loslassen: Blick zum Boden oder zur Seite, Hände ausschütteln, die Schultern sinken lassen. Beim Ziehen der Darts registrierst du kurz das Ergebnis – ein Wort genügt – und hakst die Aufnahme ab.</p>
<p>Warum nicht einfach dauerhaft konzentriert bleiben? Weil das nicht funktioniert. Wer versucht, 30 Minuten lang ununterbrochen angespannt zu sein, ist nach zehn Minuten müde und wirft dann mit verkrampftem Kopf. Die kurzen Aus-Phasen sind wie Atemzüge für die Aufmerksamkeit.</p>
<p><b>Mit Ablenkung üben:</b> Das Fenster wird stärker, wenn du es auch unter erschwerten Bedingungen nutzt – Musik im Hintergrund, Gespräche im Raum. Genau so ist es später im Verein oder in der Kneipe. Wenn du merkst, dass du an der Oche über etwas anderes nachdenkst, tritt einen Schritt zurück, atme aus und steig neu ein.</p>` },
      { titel: 'Kopfkino: Vorstellung ohne Wundermittel', html: `<p>Mentales Vorstellen – im Sport oft „Imagery“ genannt – bedeutet, eine Bewegung im Kopf so lebendig wie möglich durchzuspielen, ohne sie auszuführen. Eine große Auswertung von 86 Studien mit fast 3.600 Athletinnen und Athleten (Liu und Kollegen, 2025) fand einen mittleren positiven Effekt auf die Leistung. In Kombination mit anderen mentalen Techniken wie Selbstgespräch wirkte die Vorstellung besser als allein, und die günstigste Dosis lag in der Auswertung bei etwa zehn Minuten pro Einheit, dreimal pro Woche.</p>
<p>Zur Ehrlichkeit gehört: Die Autoren selbst bewerten die Qualität der Beweislage als niedrig, und Darts war nicht unter den untersuchten Sportarten. Wir verkaufen dir das Kopfkino deshalb nicht als Trefferbringer, sondern als kostenloses Werkzeug, das Konzentration und Routine unterstützen kann.</p>
<p><b>So geht das 3-Minuten-Kino:</b> Augen schließen. Stell dir deine Fußmarke vor, spüre den Griff, hör dein Schlüsselwort, spüre den Atem-Anker. Dann sieh, wie der Dart dein Pendel verlässt, in einem ruhigen Bogen fliegt und in der Triple 20 steckt. Drei Darts, eine Aufnahme. Dann noch zwei Aufnahmen. Je genauer die Details, desto besser.</p>
<p>Im heutigen Drill „Kopfkino und Wurf“ kombinierst du das mit echten Würfen: erst drei Minuten Vorstellung, dann vor jeder Aufnahme ein kurzer innerer Film von zwei Sekunden. Für Tage ohne Board eignet sich das Kino auch als eigenständige Einheit.</p>` },
      { titel: 'Übungs-Hintergrund: Serie und Pyramide', html: `<p>Zwei der heutigen Drills sehen auf den ersten Blick wie Spielerei aus, trainieren aber gezielt deine Aufmerksamkeit.</p>
<p><b>Die Serie auf die 20</b> ist an ein Trainingsspiel angelehnt, bei dem Treffer eine laufende Serie verlängern und ein Fehlwurf sie auf null setzt. Das Besondere: Sobald eine Serie läuft, wird jeder Dart plötzlich wichtig. Du spürst einen kleinen, selbst gemachten Druck – und genau den sollst du aushalten, ohne vorsichtiger oder hastiger zu werden. An Tag 10 hast du gelesen, dass Training mit leichtem Druck später besser hält als Training in völliger Entspannung.</p>
<p><b>Die Konzentrations-Pyramide</b> verlangt etwas anderes: Du musst eine Zielfolge im Kopf behalten und trotzdem bei jedem Dart ganz an der Oche sein. Das ähnelt dem, was dich später im Spiel erwartet, wenn du nebenbei deinen Rest im Kopf trägst. Die Lösung ist dieselbe wie beim Fokus-Fenster: Das Merken passiert in der Aus-Phase beim Holen der Darts, das Werfen in der Ein-Phase an der Oche.</p>
<p>Beide Drills haben übrigens einen netten Nebeneffekt: Sie machen Spaß. Und Freude am Training ist kein Luxus, sondern ein Grund, morgen wiederzukommen.</p>` }
    ],
    fehler: [
      { bild: 'Mitten in einer langen Serie merkst du, dass du mehrere Aufnahmen ohne Routine geworfen hast.', ursache: 'Autopilot – die Konzentration ist unbemerkt abgesackt.', korrektur: 'Fokus-Fenster nutzen: an der Oche bewusst einschalten, beim Holen ausschalten; nach 15–20 Minuten eine kurze Pause.' },
      { bild: 'Du rechnest während der Serie ständig mit, wie viele Treffer dir noch fehlen.', ursache: 'Ergebnisfokus statt Dart-Fokus.', korrektur: 'Nur Striche machen und erst am Ende zählen. Gedanke: ein Dart nach dem anderen.' },
      { bild: 'Beim Wurf denkst du an drei Technikpunkte gleichzeitig.', ursache: 'Innerer Fokus im falschen Moment.', korrektur: 'Technik vorher im Block üben; beim Zielwurf selbst nur der Zielpunkt oder dein Schlüsselwort.' },
      { bild: 'Zwischen den Aufnahmen hängst du gedanklich am letzten Fehlwurf.', ursache: 'Kein klares „Aus“ nach der Aufnahme.', korrektur: 'Beim Ziehen der Darts mit einem Wort registrieren, ausatmen, Blick weg vom Board – und die Aufnahme abhaken.' },
      { bild: 'Am Ende einer langen Einheit werden die Würfe fahrig, trotzdem wirfst du weiter.', ursache: 'Konzentration und Hand sind müde.', korrektur: 'Pausieren oder aufhören: Müde Wiederholungen trainieren den Fehler mit.' }
    ],
    merke: ['An der Oche ein, beim Holen aus.', 'Technik im Block – beim Wurf zählt das Ziel.', 'Ein Dart nach dem anderen: Striche statt Mitrechnen.', 'Nach 15–20 Minuten voller Konzentration eine kurze Pause.']
  },
  aufwaermen: { text: 'Lockern wie gewohnt, ein Atem-Anker. Dann 3 lockere Aufnahmen auf die 20; nach jeder Aufnahme einen Schritt zurück, Blick zum Boden, Hände ausschütteln – das ist dein „Aus“.', minuten: 5 },
  drills: [
    { id: 't11-d1', titel: 'Fokus-Fenster', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Mit dem Fuß in der Marke schaltest du „ein“: Atem-Anker, Punkt, einrasten, werfen. Sobald der dritte Dart steckt, schaltest du „aus“: Blick weg vom Board, Hände ausschütteln, ein Wort zum Ergebnis beim Ziehen der Darts.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment mit Fokus-Fenster (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Das „Aus“ fühlt sich anfangs wie Zeitverschwendung an. Gerade dadurch bleibt das „Ein“ an der Oche frisch.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: '20 Aufnahmen mit Musik im Hintergrund – das Fenster bleibt trotzdem klar.' } },
    { id: 't11-d2', titel: 'Innen gegen außen', minuten: 12, prio: 2,
      wie: `<p><b>4 Blöcke à 5 Aufnahmen</b> auf die 20 (60 Darts). In Block 1 und 3 denkst du vor jedem Dart an einen Körperhinweis, zum Beispiel „lockerer Arm“. In Block 2 und 4 denkst du an die Wirkung: „Der Dart fliegt in den Punkt.“ Notiere die Segment-Treffer für beide Hinweise getrennt.</p><p>Eintragen: Darts im 20er-Segment aus allen 60 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment (von 60, beide Hinweise)' },
      ziel: { leicht: 16, normal: 22, schwer: 28 },
      tipp: 'Das Ergebnis ist dein persönliches Experiment. Ein Unterschied von zwei, drei Treffern kann Zufall sein – achte auch darauf, welcher Hinweis sich ruhiger angefühlt hat.',
      varianten: { leichter: 'Zwei Blöcke à 5 Aufnahmen pro Hinweis, aber nur aus 2 m.', schwerer: 'Zusätzlich die Form der Gruppen je Block notieren: eng oder verteilt.' } },
    { id: 't11-d3', titel: 'Lange Serie: 24 Aufnahmen', minuten: 15, prio: 2,
      wie: `<p><b>24 Aufnahmen (72 Darts)</b> auf die 20 in drei Blöcken à 8 Aufnahmen, ohne Pause zwischen den Blöcken. Du machst nur Striche für Segment-Treffer und zählst erst am Ende jedes Blocks. Ziel ist, dass Block 3 nicht deutlich schwächer ist als Block 1.</p><p>Eintragen: Darts im 20er-Segment aus allen 72 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 72, label: 'Darts im 20er-Segment (von 72, drei Blöcke)' },
      ziel: { leicht: 18, normal: 25, schwer: 32 },
      tipp: 'Wenn du merkst, dass die Gedanken abschweifen, ist das kein Versagen, sondern die eigentliche Übung: bemerken, ausatmen, neu einschalten.',
      varianten: { leichter: 'Zwei Blöcke à 8 Aufnahmen; den fehlenden Block grob hochrechnen.', schwerer: 'Drei Blöcke à 10 Aufnahmen (90 Darts) und nur die ersten 72 Darts eintragen.' } },
    { id: 't11-d4', titel: 'Pixel-Zielen', minuten: 10, prio: 3,
      wie: `<p>Vier Durchgänge à <b>3 Aufnahmen</b> auf die 20 (36 Darts). In jedem Durchgang wählst du einen anderen winzigen Zielpunkt: linker Rand der Triple 20 am Draht zur 5, Mitte der Triple 20, rechter Rand der Triple 20 am Draht zur 1, Mitte des inneren Single-Felds. Vor jedem Dart: den Punkt so klein wie möglich sehen.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 36, label: 'Darts im 20er-Segment (von 36, vier Mini-Zielpunkte)' },
      ziel: { leicht: 9, normal: 13, schwer: 17 },
      tipp: 'Je kleiner der Punkt, desto ruhiger wird oft der Blick. Ob der Dart genau dort landet, ist zweitrangig – der Fokus ist das Training.',
      varianten: { leichter: 'Nur zwei Zielpunkte (Mitte Triple, Mitte inneres Single) mit je 6 Aufnahmen.', schwerer: 'Gezählt werden nur Darts, die im Triple-Ring der 20 oder höchstens eine Fingerbreite daneben stecken.' } },
    { id: 't11-d5', titel: 'Serie auf die 20', minuten: 10, prio: 3,
      wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die 20, Zielpunkt Triple-Mitte. Du zählst, wie viele Darts in Folge im 20er-Segment landen. Ein Dart außerhalb setzt die Serie auf null – die nächste beginnt sofort, auch mitten in einer Aufnahme.</p><p>Eintragen: deine längste Serie.</p>`,
      eingabe: { typ: 'punkte', max: 60, label: 'Längste Serie von Darts in Folge im 20er-Segment' },
      ziel: { leicht: 2, normal: 3, schwer: 5 },
      tipp: 'Sobald eine Serie läuft, wird jeder Dart „wichtig“. Genau dann: gleiche Routine, gleiches Tempo, nicht vorsichtig werden.',
      varianten: { leichter: 'Der Fächer 5–20–1 zählt als Treffer.', schwerer: '30 Aufnahmen; eingetragen wird die längste Serie.' } },
    { id: 't11-d6', titel: 'Kopfkino und Wurf', minuten: 12, prio: 3,
      wie: `<p>Zuerst <b>3 Minuten Kopfkino</b> (siehe Vertiefung): drei Aufnahmen im Kopf, so lebendig wie möglich. Danach <b>15 Aufnahmen</b> auf die 20. Vor jeder Aufnahme schließt du kurz die Augen und lässt den perfekten Wurf zwei Sekunden lang im Kopf ablaufen, dann öffnest du sie und wirfst mit voller Routine.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment nach Kopfkino (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Bild zu unscharf? Fang mit dem an, was du gut spürst – etwa dem Griff – und füge dann Flug und Treffer hinzu.',
      varianten: { leichter: '10 Aufnahmen und nur eine Minute Kopfkino vorweg.', schwerer: 'Das Kopfkino mit deinem Schlüsselwort verbinden und vor jedem einzelnen Dart kurz ablaufen lassen.' } },
    { id: 't11-d7', titel: 'Konzentrations-Pyramide', minuten: 10, prio: 3,
      wie: `<p>Eine feste Zielfolge, die du ohne Zettel im Kopf behalten musst: <b>20 – 19 – 19 – 18 – 18 – 18 – 19 – 19 – 20</b>, je eine Aufnahme pro Ziel (9 Aufnahmen). Dann die ganze Pyramide noch einmal – zusammen 18 Aufnahmen. Zielpunkt jeweils die Triple-Mitte. Wer sich in der Reihenfolge vertut, wirft die Aufnahme trotzdem, sie zählt aber nicht.</p><p>Eintragen: Darts im jeweils richtigen Zielsegment.</p>`,
      eingabe: { typ: 'treffer', von: 54, label: 'Darts im jeweiligen Zielsegment (von 54)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Sag dir beim Holen der Darts leise das nächste Ziel vor. So bleibt die Folge im Kopf, ohne dass sie dich an der Oche beschäftigt.',
      varianten: { leichter: 'Nur eine Pyramide (27 Darts); das Ergebnis mal zwei grob vergleichen.', schwerer: 'Die zweite Pyramide rückwärts und mit 17 statt 18 in der Mitte.' } }
  ],
  challenge: { id: 't11-c', titel: 'Fokus-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte, jede mit Fokus-Fenster: an der Oche ein, beim Holen aus. Schreib die Punkte jeder Aufnahme einzeln auf und rechne erst ganz am Ende zusammen.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 185, silber: 245, gold: 310 } },
  reflexion: 'Wann war dein Kopf heute am ehesten woanders – mitten in der langen Serie, nach Fehlwürfen oder beim Holen der Darts?',
  hausaufgabe: 'Mach an zwei Tagen dieser Woche das 3-Minuten-Kino ohne Board: Augen zu, Stand, Griff, Atem, Pendel, Flug und Treffer so genau wie möglich vorstellen – drei Aufnahmen auf die 20.'
},
{
  tag: 12, stufe: 1, titel: 'Erste Gruppierung auf die 20', fokus: 'gruppierung', minuten: 45, test: false,
  lektion: {
    html: `<p>Bis jetzt hast du vor allem gezählt, ob ein Dart im Segment steckt. Ab heute schaust du genauer hin: <b>Wie liegen deine drei Darts zueinander?</b> Die Form deiner Gruppe ist das ehrlichste Feedback, das das Board dir geben kann.</p>
<p><b>Zwei Arten von Fehlern.</b> Stell dir vor, deine Darts landen dicht beieinander, aber alle links von der 20. Das ist ein <i>systematischer</i> Fehler: Die Bewegung ist wiederholbar, nur die Richtung stimmt nicht. Er ist meist leicht zu korrigieren – über Stand, Ausrichtung oder Zielpunkt. Jetzt stell dir vor, deine Darts liegen verstreut rund um die 20, mal oben, mal links, mal unten. Das ist <i>Streuung</i>: Die Richtung stimmt im Mittel, aber die Bewegung ist nicht gleich. Sie braucht Wiederholung an Release, Griff und Tempo.</p>
<p>Diese Unterscheidung zwischen dem Mittelpunkt einer Gruppe und ihrer Breite ist auch in der Forschung das übliche Messkonzept. Für dich ist sie Gold wert, weil sie dir sagt, woran du arbeiten musst.</p>
<p><b>Die Form verrät die Ursache.</b> Als Faustregel aus der Trainerpraxis: Eine <b>senkrecht</b> gestreckte Gruppe (oben und unten verteilt) deutet auf wechselndes Tempo oder einen wandernden Release-Punkt. Eine <b>waagerecht</b> gestreckte Gruppe (links und rechts verteilt) deutet auf Stand, Rumpf oder einen seitlich ausbrechenden Ellenbogen. Eine kreisrunde, breite Gruppe ist meist ein Release- oder Griffthema.</p>
<p><b>Eng daneben ist besser als zufällig drin.</b> Drei Darts eng beieinander in der 5 sind ein besseres Zeichen als ein Dart in der Triple 20 und zwei irgendwo auf dem Board. Die enge Gruppe zeigt eine wiederholbare Bewegung – und die kannst du verschieben.</p>
<p><b>Warum das so wichtig ist:</b> Ab jetzt sammelst du Informationen statt nur Punkte. Die Statistik unterstützt das: Ob ein Dart im richtigen Segment landet, ist ein viel stabileres Signal für dein Niveau als ein einzelner Triple-Treffer. Wer seine Gruppe lesen kann, trainiert gezielt statt zufällig.</p>
<p>Heute führst du ein Gruppen-Tagebuch und machst deine erste vollständige Diagnose.</p>`,
    vertiefung: [
      { titel: 'Die Diagnose-Session Schritt für Schritt', html: `<p>Diese Methode wirst du im Kurs immer wieder nutzen. Sie dauert rund 15 Minuten und sagt dir, worauf du die nächsten Tage achten solltest.</p>
<p><b>Schritt 1:</b> Wirf 30 Darts auf ein Ziel – heute die 20, an anderen Tagen das Bull. Nach jeder Aufnahme notierst du die Lage der Gruppe in einem einfachen Raster: oben, unten, links, rechts oder mittig, dazu die Form: eng, senkrecht, waagerecht oder verteilt.</p>
<p><b>Schritt 2:</b> Muster bestimmen. Liegt der Schwerpunkt deiner Gruppen meist auf einer Seite? Dann hast du eine systematische Verschiebung. Liegen die Gruppen im Mittel richtig, sind aber breit? Dann hast du ein Streuungsthema.</p>
<p><b>Schritt 3:</b> Zuordnen. Systematische Verschiebungen sind eher eine Frage von Ausrichtung, Stand oder Zielpunkt – oft schnell zu beheben. Große Streuung ist eher eine Frage von Release, Griff und Tempo – sie braucht Geduld und Wiederholung.</p>
<p><b>Schritt 4:</b> Eine Maßnahme wählen. Nur eine. Etwa „Stand zwei Zentimeter nach rechts“ oder „bewusster durchschwingen“. Danach mindestens 50 bis 100 Darts damit werfen, bevor du bewertest.</p>
<p>Die App speichert deine Diagnose-Ergebnisse als Schwächen-Hinweise. Wenn du zum Beispiel immer wieder tief landest, wird sie dir passende Übungen einstreuen. Je ehrlicher du notierst, desto besser passt der Plan zu dir.</p>` },
      { titel: 'Statistik: Warum das Segment mehr zählt als das Triple', html: `<p>Für dieses Kursprojekt wurde ein einfaches Streumodell auf einer Standardscheibe gerechnet. Es nimmt an, dass sich deine Darts rund um den Zielpunkt verteilen, und beschreibt die Breite dieser Verteilung mit einer einzigen Zahl. Die Ergebnisse sind Modellwerte, keine Messungen echter Spieler – aber sie zeigen die Größenordnungen sehr anschaulich.</p>
<p>Ein Spieler mit großer Streuung, wie sie für Einsteiger typisch ist, landet laut Modell nur mit etwa 40 Prozent seiner Darts im 20er-Segment und mit etwa 4 Prozent in der Triple 20. Ein Kneipenspieler kommt auf rund 60 Prozent im Segment und etwa 11 Prozent Triple. Ein Profi landet mit über 95 Prozent im Segment und trifft das Triple bei etwa 4 von 10 Darts.</p>
<p>Daraus folgen zwei Dinge. Erstens: Selbst Weltklasse-Spieler verfehlen die Triple 20 meistens – reale Auswertungen kommen auf rund 41 Prozent bei den besten 16 der Welt. Zweitens: Für dich ist der Anteil im Segment das aussagekräftigere Signal. Ein einzelner Triple-Treffer kann Glück sein, aber 20 von 45 Darts im Segment sind kein Zufall.</p>
<p>Deshalb zählen fast alle Drills dieser Stufe Segment-Treffer statt Triples. Wenn deine Segmentquote steigt, steigt dein Scoring automatisch mit – auch wenn du die Triple noch selten triffst.</p>` },
      { titel: 'Formen lesen: senkrecht, waagerecht, diagonal, rund', html: `<p><b>Senkrechte Gruppe:</b> Die Darts liegen übereinander, etwa einer in der Doppel 20, einer in der Triple, einer im inneren Single-Feld. Häufige Ursachen sind wechselndes Wurftempo oder ein Release-Punkt, der mal früher, mal später kommt. Hilfreich: Tempo-Leiter, Einfrieren, Release-Protokoll.</p>
<p><b>Waagerechte Gruppe:</b> Die Darts liegen nebeneinander, in 5, 20 und 1. Häufige Ursachen sind ein Rumpf, der sich mitdreht, ein instabiler Stand oder ein Ellenbogen, der zur Seite ausbricht. Hilfreich: Fußmarke, Wackeltest, Spiegel-Drill.</p>
<p><b>Diagonale Gruppe:</b> Bei Rechtshändern etwa von oben links nach unten rechts. Trainer verbinden das häufig mit einem bewegten Ellenbogen, der gleichzeitig zur Seite und nach unten wandert. Linkshänder: gespiegelt.</p>
<p><b>Runde, breite Gruppe:</b> Keine Richtung erkennbar. Meist ein Release- oder Griffthema, oft auch Ermüdung. Hilfreich: Nahwurf-Release, Druckskala, kürzere Einheiten mit Pausen.</p>
<p><b>Ein Ausreißer pro Aufnahme:</b> Zwei Darts eng, einer weit weg. Prüf zuerst das Material – ist es immer derselbe Dart, liegt es oft an einem verbogenen Flight oder Schaft. Ist es immer der dritte Dart, denk an die freie Hand.</p>
<p>All diese Zuordnungen sind Trainerwissen, keine sicheren Diagnosen. Sie sind die häufigsten Ursachen, nicht die einzigen. Betrachte sie als Hypothesen, die du mit deinen Drills überprüfst.</p>` },
      { titel: 'Wenn Darts sich im Weg stehen', html: `<p>Sobald deine Gruppen enger werden, tritt ein neues Phänomen auf: Darts verdecken einander. Ein Dart steckt in der Triple 20, und der nächste prallt an seinem Barrel ab oder wird abgelenkt. Das ist eigentlich ein gutes Zeichen – es heißt, dass du gruppierst.</p>
<p><b>Material:</b> Schlanke Barrels aus Wolfram lassen Darts enger nebeneinander stecken als dicke Messingdarts. Das ist einer der Gründe, warum viele Spieler mit der Zeit auf Wolfram umsteigen. In Stufe 1 bleibst du aber bei deinem Set.</p>
<p><b>Spielweise:</b> Erfahrene Spieler werfen bei einem verdeckten Ziel manchmal etwas anders oder wechseln auf ein Nachbarfeld. Für dich ist das noch kein Thema. Wichtig ist nur: Ein Abpraller an einem eigenen Dart zählt als Fehlwurf, auch wenn er ärgerlich ist. Ehrlich zählen bleibt die Regel.</p>
<p><b>Ehrlich mit Schatten:</b> Wenn deine Darts eng zusammenstehen, werfen sie auch Schatten auf das Ziel. Gutes, gleichmäßiges Licht hilft dir, den Zielpunkt trotzdem klar zu sehen.</p>
<p><b>Board-Pflege:</b> Enge Gruppen auf die 20 belasten das Segment stark. Wenn du dein Board seit Beginn des Kurses noch nicht gedreht hast, ist heute ein guter Tag dafür. Ausgeleierte Felder führen zu Abprallern und verfälschen genau die Statistik, die du gerade aufbaust.</p>` },
      { titel: 'Übungs-Hintergrund: 100 Darts auf eine Zahl', html: `<p>Einer der heutigen Zusatzdrills ist eine verkürzte Form einer klassischen Übung: viele Darts auf eine einzige Zahl, gewertet mit 1 Punkt für ein Single, 2 für ein Doppel und 3 für ein Triple. Die Vollversion mit 100 Darts empfehlen mehrere deutsche und englische Trainingsratgeber, und sie ist ideal für einen Block von rund 15 Minuten.</p>
<p>Ratgeber nennen für die Vollversion Werte, an denen du dich grob orientieren kannst: Etwa 70 bis 80 Punkte gelten als realistisches Startziel für Anfänger, 100 als anspruchsvoll und 120 als hohe Hürde selbst für langjährige Freizeitspieler. Das sind Ratgeberzahlen, keine Messungen – aber sie geben dir einen Rahmen.</p>
<p>Heute wirfst du 60 Darts, also gut die Hälfte. Rechne für dich hoch: Dein Ergebnis mal 100 geteilt durch 60 ergibt einen ungefähren Wert für 100 Darts. Kommst du hochgerechnet auf 30 bis 45 Punkte, bist du für Stufe 1 voll im Plan. Die Ratgeber meinen mit „Anfängern“ Spieler, die schon regelmäßig werfen – das entspricht in diesem Kurs eher dem Ende von Stufe 2.</p>
<p>Warum diese Wertung so gut zu Gruppierung passt: Sie belohnt jeden Dart im Segment, nicht nur Triples. Ein Spieler, der enger gruppiert, sammelt hier zuverlässig Punkte, während Glückstreffer kaum ins Gewicht fallen. Gleichzeitig spürst du, wie wertvoll die Triple ist – ein Triple bringt so viel wie drei Singles.</p>` }
    ],
    fehler: [
      { bild: 'Deine Gruppen sind senkrecht gestreckt – oben, Mitte, unten.', ursache: 'Häufig wechselndes Wurftempo oder ein wandernder Release-Punkt.', korrektur: 'Tempo-Leiter wiederholen und bewusst mit gleichem Tempo werfen; Einfrieren nach jedem Dart.' },
      { bild: 'Deine Gruppen sind waagerecht gestreckt – 5, 20, 1.', ursache: 'Oft Rumpfbewegung, instabiler Stand oder seitlich ausbrechender Ellenbogen.', korrektur: 'Fußmarke prüfen, Wackeltest, Spiegel-Drill für den Ellenbogen.' },
      { bild: 'Die Gruppe ist eng, liegt aber konstant neben dem Ziel.', ursache: 'Systematische Verschiebung durch Ausrichtung, Stand oder Zielpunkt.', korrektur: 'Gute Nachricht: Die Bewegung ist wiederholbar. Stand um wenige Zentimeter verschieben und 50 Darts testen.' },
      { bild: 'Pro Aufnahme ein Dart weit weg von den anderen beiden.', ursache: 'Einzelner unsauberer Release, beschädigtes Material oder die leere freie Hand beim dritten Dart.', korrektur: 'Darts markieren und prüfen, ob es immer derselbe ist; freie Hand konstant halten.' },
      { bild: 'Du änderst nach jeder schlechten Gruppe etwas an der Technik.', ursache: 'Ungeduld – einzelne Gruppen sind zu zufällig für Schlüsse.', korrektur: 'Erst nach mindestens 10 Aufnahmen ein Muster bestimmen, dann genau eine Änderung testen.' }
    ],
    merke: ['Eng daneben ist besser als zufällig drin.', 'Die Form der Gruppe verrät die häufigste Ursache.', 'Systematischer Fehler: Ausrichtung. Streuung: Wiederholung.', 'Eine Änderung zur Zeit, dann 50–100 Darts beobachten.']
  },
  aufwaermen: { text: 'Lockern, Atem-Anker. Dann 3 Minuten auf die 20 und nach jeder Aufnahme kurz die Form der Gruppe ansehen: senkrecht, waagerecht, eng oder verteilt?', minuten: 5 },
  drills: [
    { id: 't12-d1', titel: 'Gruppen-Tagebuch', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte). Notiere nach jeder Aufnahme die Form der Gruppe mit einem Buchstaben: <b>E</b> (eng), <b>S</b> (senkrecht verteilt), <b>W</b> (waagerecht verteilt) oder <b>V</b> (verteilt). Am Ende siehst du, welcher Buchstabe am häufigsten vorkommt.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 13, normal: 18, schwer: 23 },
      tipp: 'Viele S? Dann ist Tempo dein Thema. Viele W? Dann Stand und Ellenbogen. Nur notieren, heute nichts umbauen.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Zusätzlich die Lage des Gruppenschwerpunkts notieren (oben, unten, links, rechts, mittig).' } },
    { id: 't12-d2', titel: 'Drei in einem Bett', minuten: 10, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Gezählt wird jede Aufnahme, in der <b>alle drei Darts</b> im 20er-Segment stecken (egal ob Single, Double oder Triple). Diese Übung ist eine Solo-Form eines bekannten Partnerspiels und ein direkter Maßstab für Gruppierung.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit allen 3 Darts in der 20 (von 15)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Nach zwei guten Darts wird der dritte oft „vorsichtig“. Gleiche Routine, gleicher Takt – auch wenn das Bett fast voll ist.',
      varianten: { leichter: 'Alle drei Darts müssen im Fächer 5–20–1 stecken.', schwerer: '20 Aufnahmen und zusätzlich die längste Serie notieren.' } },
    { id: 't12-d3', titel: 'Fächer-Aufnahmen', minuten: 12, prio: 2,
      wie: `<p><b>18 Aufnahmen</b> auf die 20. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im Bereich 5–20–1 stecken (jeweils Single, Double oder Triple). Das ist die erste Stufe echter Gruppierung: Die Richtung stimmt bei allen drei Darts.</p>`,
      eingabe: { typ: 'punkte', max: 18, label: 'Aufnahmen mit allen 3 Darts in 5, 20 oder 1 (von 18)' },
      ziel: { leicht: 4, normal: 6, schwer: 9 },
      tipp: 'Fällt der verlorene Dart meist in die 12 oder 18, ist die Streuung seitlich zu groß – denk an Stand und Rumpf.',
      varianten: { leichter: '12 Aufnahmen, Fächer erweitert auf 12–5–20–1–18.', schwerer: 'Nur Aufnahmen zählen, in denen mindestens 2 Darts in der 20 selbst stecken und der dritte im Fächer.' } },
    { id: 't12-d4', titel: 'Diagnose am Bull', minuten: 10, prio: 3,
      wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf das Bull. Nach jeder Aufnahme notierst du, wo der Schwerpunkt der drei Darts lag: oben, unten, links, rechts oder mittig. Am Bull siehst du Verschiebungen in alle Richtungen gleich gut.</p><p>Eintragen: Darts in Bull oder Single-Bull.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in Bull oder Single-Bull (von 30)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Zähl am Ende, welche Richtung am häufigsten vorkam. Eine klare Mehrheit ist ein systematischer Fehler – und der ist die gute Sorte.',
      varianten: { leichter: 'Alle Darts innerhalb des Triple-Rings zählen.', schwerer: '15 Aufnahmen und nur das Bullseye (50) zählt.' } },
    { id: 't12-d5', titel: 'Gruppe auf die 19', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 19 (Zielpunkt Triple-Mitte). Wieder mit Gruppen-Tagebuch (E, S, W, V). Vergleiche am Ende: Ist das Muster auf die 19 dasselbe wie auf die 20?</p><p>Eintragen: Darts im 19er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 19er-Segment (von 45)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Wenn deine Gruppen auf die 19 deutlich anders aussehen, verändert sich bei tiefen Zielen etwas an deiner Bewegung – oft der Ellenbogen.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Abwechselnd eine Aufnahme auf 19 und auf 20, beide getrennt notieren.' } },
    { id: 't12-d6', titel: '60 Darts auf die 20 (1-2-3-Wertung)', minuten: 12, prio: 3,
      wie: `<p>Wirf <b>60 Darts (20 Aufnahmen)</b> auf die 20, Zielpunkt Triple-Mitte. Wertung: Single 20 = 1 Punkt, Double 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere 0. Zähle die Punkte zusammen.</p>`,
      eingabe: { typ: 'punkte', max: 180, label: 'Punkte aus 60 Darts (S=1, D=2, T=3)' },
      ziel: { leicht: 15, normal: 21, schwer: 27 },
      tipp: 'Strichliste mit drei Spalten (S, D, T) macht das Zählen leicht und zeigt dir gleichzeitig deine Höhenverteilung.',
      varianten: { leichter: '45 Darts.', schwerer: 'Jeden Dart einfrieren und keine Pause zwischen den Aufnahmen – Konzentration über alle 60 Darts halten.' } },
    { id: 't12-d7', titel: 'Handflächen-Gruppen', minuten: 10, prio: 3,
      wie: `<p><b>10 Aufnahmen</b> auf die 20. Nach jeder Aufnahme legst du deine flache Hand über die Darts (ohne sie zu berühren): Passen alle drei Spitzen unter deine Handfläche? Dann ist es eine enge Gruppe – egal, wo sie liegt.</p><p>Eintragen: Aufnahmen mit enger Gruppe.</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Aufnahmen mit allen 3 Darts unter einer Handfläche (von 10)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Eine enge Gruppe neben dem Ziel ist heute ein Erfolg. Sie zeigt, dass deine Bewegung wiederholbar ist.',
      varianten: { leichter: 'Zwei Handflächen nebeneinander zählen.', schwerer: '15 Aufnahmen; eng zählt nur, wenn die Gruppe zusätzlich im 20er-Segment liegt.' } }
  ],
  challenge: { id: 't12-c', titel: 'Fächer-Bucket mit Bonus', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20 (Zielpunkt Triple-Mitte), Punkte zählen. Bonusregel: Für jede Aufnahme mit allen drei Darts im 20er-Segment gibt es <b>20 Extrapunkte</b>. Trage die Summe inklusive Bonus ein.</p>`,
    eingabe: { typ: 'punkte', max: 2000, label: 'Punkte inkl. Bonus nach 10 Aufnahmen' },
    medaillen: { bronze: 185, silber: 245, gold: 320 } },
  reflexion: 'Welcher Buchstabe stand am häufigsten in deinem Gruppen-Tagebuch – und welche Übung aus den letzten Tagen passt dazu?',
  hausaufgabe: 'Wenn du es noch nicht getan hast: Dreh heute dein Board um ein Segment (Nummernring ab, Board drehen, Ring wieder drauf). Notiere das Datum im Tagebuch.'
},
{
  tag: 13, stufe: 1, titel: 'Muster korrigieren: vom Befund zur Maßnahme', fokus: 'gruppierung', minuten: 45, test: false,
  lektion: {
    html: `<p>Gestern hast du deine Gruppen gelesen und vermutlich ein Muster entdeckt: vielleicht viele senkrecht gestreckte Gruppen, vielleicht eine enge Gruppe, die konstant links neben der 20 liegt. Heute machst du den nächsten Schritt. Du wählst <b>eine</b> Maßnahme, testest sie fair und entscheidest anhand deiner Zahlen, ob du sie behältst.</p>
<p><b>Erst sortieren, dann handeln.</b> Systematische Verschiebungen – die Gruppe ist eng, liegt aber daneben – sind meist eine Frage von Stand, Ausrichtung oder Zielpunkt. Sie lassen sich oft schnell beheben. Große Streuung – die Gruppe liegt im Mittel richtig, ist aber breit – ist eher eine Frage von Release, Griff und Tempo und braucht Geduld und Wiederholung. Diese Trennung von Gruppenmitte und Gruppenbreite entspricht dem, was auch Studien zur Wurfgenauigkeit messen.</p>
<p><b>Die Reihenfolge der Verdächtigen.</b> Bevor du an der Technik schraubst, prüfst du das Einfachste: Material und Board. Dann den Stand, dann den Griff und zuletzt die Bewegung. So vermeidest du, eine Wurfbewegung umzubauen, obwohl ein verbogener Flight oder eine verrutschte Fußmarke schuld war.</p>
<p><b>Ein fairer Test.</b> Wirf zuerst ein paar Aufnahmen ohne Änderung als Vergleich. Dann führst du deine eine Maßnahme ein und bleibst dabei – insgesamt mindestens 50 bis 100 Darts. Erst danach vergleichst du. Wer nach drei Aufnahmen urteilt, misst vor allem Zufall.</p>
<p><b>Kleine Schritte.</b> Ist deine Gruppe seitlich verschoben, setzt du die Fußmarke um zwei bis drei Zentimeter um, nicht um zehn. Kleine Änderungen haben auf 2,37 Meter Entfernung eine erstaunlich große Wirkung, und sie bringen den Rest deines Setups nicht durcheinander.</p>
<p><b>Der Zielpunkt bleibt.</b> Den Zielpunkt bewusst zu verschieben wäre zwar auch eine mögliche Korrektur. In dieser Stufe bleibt die Triple-Mitte aber dein Zielpunkt, und du korrigierst über Stand, Ausrichtung und Bewegung. So findet dein Wurf mit der Zeit von selbst zur Mitte – und du baust keinen Ausgleich ein, den du später mühsam wieder loswerden musst.</p>
<p><b>Warum das so wichtig ist:</b> Diagnose ohne Maßnahme bleibt Theorie, eine Maßnahme ohne Test bleibt Bauchgefühl. Wer beides verbindet, verbessert sich gezielt statt zufällig. Morgen öffnest du mit Around the Clock das ganze Board und siehst dabei, ob deine Korrektur auch bei anderen Zielen hält.</p>`,
    vertiefung: [
      { titel: 'Der kleine Versuch: so testest du eine Korrektur fair', html: `<p>Ein guter Korrektur-Test funktioniert wie ein kleines Experiment. Er hat zwei Teile, die sich nur in einem einzigen Punkt unterscheiden.</p>
<p><b>Teil A – der Vergleich:</b> Du wirfst einige Aufnahmen genau so wie bisher. Gleiches Setup, gleicher Zielpunkt, gleiche Routine. Notiere die Segment-Treffer und die typische Lage deiner Gruppen.</p>
<p><b>Teil B – die Maßnahme:</b> Jetzt änderst du genau eine Sache, zum Beispiel die Fußmarke um zwei Zentimeter nach rechts. Alles andere bleibt gleich. Wirf mindestens doppelt so viele Darts wie in Teil A, besser deutlich mehr.</p>
<p><b>Vergleichen, aber richtig:</b> Wenn Teil A 15 Darts hatte und Teil B 30, vergleichst du Anteile, nicht absolute Zahlen. 5 von 15 sind ein Drittel, 12 von 30 sind zwei Fünftel – also etwas besser. Achte zusätzlich auf die Lage: Ist die Gruppe in Teil B mittiger, ist das ein Erfolg, selbst wenn die Trefferzahl kaum gestiegen ist.</p>
<p><b>Bestätigen:</b> Ein einzelner Test kann Glück sein. Behältst du die Maßnahme, prüfst du sie in den nächsten Tagen weiter – heute mit dem Festigungs-Block, morgen beim Around the Clock. Erst wenn sie über mehrere Einheiten trägt, wird sie fester Teil deines Setups.</p>
<p><b>Notieren:</b> Schreib Maßnahme, Datum und die Zahlen von A und B ins Tagebuch. In zwei Wochen weißt du sonst nicht mehr, warum du heute zwei Zentimeter weiter rechts stehst.</p>` },
      { titel: 'Welche Maßnahme passt zu welchem Muster?', html: `<p>Die folgenden Zuordnungen stammen überwiegend aus einem bekannten Fehlerkatalog eines erfahrenen Spielers und aus Trainerseiten. Sie beschreiben die <b>häufigsten</b> Ursachen, nicht die einzigen. Formuliert für Rechtshänder – Linkshänder spiegeln links und rechts.</p>
<ul><li><b>Konstant zu tief:</b> Ellenbogen sackt ab, zu wenig Tempo oder ein später Release. Maßnahme: Ellenbogen-Stütze, Tempo-Leiter, Durchschwingen bewusst Richtung Ziel.</li><li><b>Konstant zu hoch:</b> Handgelenk schnappt nicht in Wurfrichtung oder der Release kommt zu früh. Maßnahme: Einfrieren, Nahwurf, Handgelenk locker mitlaufen lassen.</li><li><b>Konstant links:</b> Der Rumpf dreht mit oder das Gewicht steht nicht stabil vorn. Maßnahme: Körpermitte leicht anspannen, Fußmarke prüfen, gegebenenfalls Stand wenige Zentimeter nach rechts.</li><li><b>Konstant rechts:</b> Der Ellenbogen bricht nach außen aus, oft mit Tendenz tief rechts. Maßnahme: Füße und Hüfte so ausrichten, dass der Arm ohne Zwang geradeaus schwingt.</li><li><b>Zufällige, breite Streuung:</b> meist der Release, oft mit wechselndem Griffdruck. Maßnahme: Druckskala, Release-Protokoll, Nahwurf.</li><li><b>Dritter Dart schlecht:</b> Die freie Hand ist leer und verändert die Haltung. Maßnahme: freie Hand immer gleich halten oder einen vierten Dart darin behalten.</li></ul>
<p>Wähle die Maßnahme, die zu deinem <b>häufigsten</b> Muster passt – nicht zu dem auffälligsten einzelnen Ausreißer.</p>` },
      { titel: 'Feedback dosieren: warum du nicht nach jedem Dart schraubst', html: `<p>Beim Darts bekommst du nach jedem einzelnen Wurf eine Rückmeldung: Du siehst, wo der Dart steckt. Das ist wertvoll – und verführerisch. Denn es lädt dazu ein, nach jedem Dart etwas zu verändern.</p>
<p>In der Lernforschung gibt es dazu die sogenannte Guidance-Hypothese. Sie besagt, dass zu häufiges Feedback abhängig machen kann und reduziertes Feedback das Lernen fördert. Ganz so einfach ist es allerdings nicht: Eine Übersichtsarbeit (Wulf und Kollegen, 2010) beschreibt die Befundlage als uneinheitlich und den Effekt als „zerbrechlich“. Häufiges Feedback war dort sogar vorteilhaft, wenn es sich auf die Wirkung bezog – also auf Ziel und Flugbahn statt auf den Körper.</p>
<p>Für dich ergibt sich daraus eine praktische Regel, die auch viele Trainer nutzen: Das natürliche Feedback – wo steckt der Dart? – nimmst du bei jedem Wurf mit, ohne daraus sofort eine Technikänderung abzuleiten. <b>Technik-Feedback</b> dagegen bündelst du: nach zehn oder fünfzehn Aufnahmen auf das Muster schauen, dann eine Entscheidung treffen.</p>
<p>Diese Bündelung schützt dich vor dem „Herumdoktern“, bei dem man nach jeder Aufnahme etwas anderes probiert und am Ende nicht mehr weiß, was eigentlich geholfen hat. Sie ist auch der Grund, warum die heutigen Drills feste Blöcke haben und das Auswerten erst am Ende kommt.</p>` },
      { titel: 'Der Ausreißer-Detektiv', html: `<p>Manche Gruppen sehen so aus: zwei Darts eng beieinander, einer weit weg. Bevor du daraus ein Technikproblem machst, lohnt sich ein bisschen Detektivarbeit.</p>
<p><b>Schritt 1 – nummerieren:</b> Markiere deine Darts mit 1, 2 und 3. Notiere bei jeder Aufnahme, welcher Dart der Ausreißer war.</p>
<p><b>Schritt 2 – auswerten:</b> Ist es immer derselbe Dart, liegt es sehr wahrscheinlich am Material: ein verbogener Schaft, ein eingerissener Flight, eine stumpfe oder lockere Spitze. Tausche das Teil gegen ein gleiches und prüfe erneut. Ist es immer der <b>dritte</b> geworfene Dart, egal welche Nummer, denk an die freie Hand und an Ungeduld. Ist es mal dieser, mal jener, ist es eher ein gelegentlich unsauberer Release.</p>
<p><b>Schritt 3 – das Board prüfen:</b> Häufen sich Abpraller oder rutschen Darts aus dem Segment heraus, ist das Sisal an deiner Lieblingsstelle womöglich ausgeleiert. Wenn du dein Board seit einer Woche nicht gedreht hast, ist heute ein guter Tag dafür.</p>
<p>Diese Reihenfolge – erst Material, dann Gewohnheiten, dann Technik – spart dir viel Frust. Nichts ist ärgerlicher, als eine funktionierende Wurfbewegung umzubauen, weil ein Flight einen Riss hatte.</p>` },
      { titel: 'Übungs-Hintergrund: Gruppen-Halve-It', html: `<p>Der letzte Zusatzdrill heute ist eine Abwandlung des bekannten Trainingsspiels Halve-It. In der Grundform werden die Ziele vorher festgelegt, pro Ziel gibt es eine Aufnahme, Treffer werden addiert – und wer ein Ziel komplett verfehlt, halbiert seinen Gesamtstand. Ein früherer PDC-Profi beschreibt eine Fassung mit 40 Punkten Startguthaben und Aufgaben wie „Triangle“, bei der alle drei Darts im selben Segment stecken müssen.</p>
<p>Unsere Fassung für heute ist auf das Thema Gruppierung zugeschnitten und deutlich entschärft. Statt aller drei Darts im selben Segment verlangt die Fächer-Aufgabe nur zwei Darts im Bereich 5–20–1. Die Aufgabe „26+“ greift die Schwelle der Konstanz-Kette von Tag 9 auf.</p>
<p>Warum eignet sich Halve-It so gut? Weil die Halbierung weh tut. Jede Aufnahme zählt, ein schlampiger Wurf kostet sofort. Das erzeugt genau den leichten Druck, mit dem du in dieser Stufe immer wieder trainierst. Und es zeigt dir, ob deine heutige Korrektur auch dann trägt, wenn es um etwas geht.</p>
<p>Spiel zwei Durchgänge und trag den besseren ein. Notiere dir außerdem, an welcher Aufgabe du am häufigsten halbieren musstest – das ist ein weiterer Hinweis auf dein Muster.</p>` }
    ],
    fehler: [
      { bild: 'Du probierst innerhalb von zehn Minuten drei verschiedene Korrekturen.', ursache: 'Ungeduld – jede Änderung soll sofort wirken.', korrektur: 'Eine Maßnahme, 50–100 Darts, dann Bilanz. Weitere Ideen notierst du für später.' },
      { bild: 'Nach der Korrektur liegt die Gruppe plötzlich auf der anderen Seite.', ursache: 'Zu große Änderung – etwa die Fußmarke um zehn statt um zwei Zentimeter versetzt.', korrektur: 'In kleinen Schritten korrigieren und jeden Schritt einzeln testen.' },
      { bild: 'Du baust die Technik um, obwohl die Ausreißer immer vom selben Dart kommen.', ursache: 'Material nicht geprüft.', korrektur: 'Darts nummerieren und zuerst Spitze, Schaft und Flight des auffälligen Darts prüfen.' },
      { bild: 'Die Korrektur funktioniert auf die 20, aber auf die 19 nicht.', ursache: 'Die Änderung passt nur zu einer Ziellinie, nicht zum ganzen Setup.', korrektur: 'Korrektur auf ein zweites Ziel übertragen und dort testen; die Füße bleiben in der Marke.' },
      { bild: 'Du verschiebst unbewusst den Zielpunkt, um die Gruppe in die Mitte zu bringen.', ursache: 'Kurzfristiger Erfolg statt nachhaltiger Korrektur.', korrektur: 'Zielpunkt Triple-Mitte beibehalten und über Stand und Ausrichtung korrigieren.' }
    ],
    merke: ['Eng daneben: Stand und Ausrichtung. Breit verteilt: Release, Griff, Tempo.', 'Erst Material, dann Stand, dann Griff, dann Bewegung.', 'Eine Maßnahme, 50–100 Darts, dann entscheiden.', 'Kleine Schritte – zwei Zentimeter wirken viel.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Kurzer Material-Check: Spitzen, Schäfte und Flights prüfen, Darts mit 1, 2 und 3 markieren. Dann 3 lockere Aufnahmen auf die 20.', minuten: 5 },
  drills: [
    { id: 't13-d1', titel: 'Korrektur-Test A/B', minuten: 12, prio: 1,
      wie: `<p>Wähle anhand deines Gruppen-Tagebuchs von gestern <b>eine</b> Maßnahme (siehe Vertiefung). Teil A: <b>5 Aufnahmen</b> auf die 20 wie bisher, Segment-Treffer notieren. Teil B: <b>10 Aufnahmen</b> mit der Maßnahme. Hast du gestern kein klares Muster gefunden, nimmst du als Maßnahme „jeden Dart bewusst einfrieren“.</p><p>Eintragen: Darts im 20er-Segment nur aus Teil B. Teil A notierst du im Tagebuch.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment in Teil B mit Maßnahme (von 30)' },
      ziel: { leicht: 9, normal: 13, schwer: 17 },
      tipp: 'Vergleiche Anteile, nicht absolute Zahlen: 5 von 15 in Teil A entsprechen 10 von 30 in Teil B.',
      varianten: { leichter: 'Teil A 3 Aufnahmen, Teil B 7 Aufnahmen aus 2 m (dann von 21).', schwerer: 'Teil B mit 15 Aufnahmen; eingetragen werden nur die ersten 10.' } },
    { id: 't13-d2', titel: 'Festigungs-Block mit Maßnahme', minuten: 12, prio: 2,
      wie: `<p><b>20 Aufnahmen (60 Darts)</b> auf die 20 mit deiner Maßnahme aus Teil B. Nach jeweils 5 Aufnahmen notierst du die Segment-Treffer und die typische Lage der Gruppen. So kommst du zusammen mit dem A/B-Test auf die 90 Darts, die eine Maßnahme mindestens verdient.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Darts im 20er-Segment mit Maßnahme (von 60)' },
      ziel: { leicht: 16, normal: 22, schwer: 28 },
      tipp: 'Fühlt sich die Maßnahme nach 30 Darts noch fremd an, ist das normal. Erst die Zahlen am Ende entscheiden, nicht das Gefühl nach den ersten Aufnahmen.',
      varianten: { leichter: '15 Aufnahmen; den Rest grob hochrechnen.', schwerer: 'Zusätzlich jede Aufnahme mit allen drei Darts im 20er-Segment separat zählen.' } },
    { id: 't13-d3', titel: 'Zwei-Zentimeter-Test', minuten: 10, prio: 2,
      wie: `<p>Drei Fußpositionen, je <b>5 Aufnahmen</b> auf die 20: deine Marke, dann 2 cm links davon, dann 2 cm rechts davon (Klebeband-Striche helfen). Fußwinkel und Gewicht bleiben gleich, nur der Ort verschiebt sich. Notiere für jede Position die Lage der Gruppen.</p><p>Eintragen: Darts im 20er-Segment aus allen 45 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45, drei Fußpositionen)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Wandert die Gruppe sichtbar mit der Fußposition mit, hast du einen wirksamen Hebel gefunden. Ändert sich nichts, liegt dein Muster eher in der Bewegung.',
      varianten: { leichter: 'Nur Marke und eine Verschiebung in die Richtung, die dein Muster nahelegt, je 7 Aufnahmen.', schwerer: 'Zusätzlich 4 cm links und rechts testen (25 Aufnahmen; eingetragen werden die ersten 15).' } },
    { id: 't13-d4', titel: 'Gruppenmitte im Segment', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte. Nach jeder Aufnahme schätzt du die <b>Mitte der Gruppe</b> – den Punkt genau zwischen deinen drei Darts. Liegt diese Mitte im 20er-Segment, zählt die Aufnahme. Ein einzelner Ausreißer kann die Mitte verschieben, eine enge Gruppe am Rand des Segments kann trotzdem zählen.</p><p>Eintragen: Aufnahmen mit Gruppenmitte im 20er-Segment.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit Gruppenmitte im 20er-Segment (von 15)' },
      ziel: { leicht: 5, normal: 8, schwer: 11 },
      tipp: 'Dieser Drill misst nicht, ob jeder Dart trifft, sondern ob deine Gruppe richtig ausgerichtet ist – also genau das, was eine Stand-Korrektur verbessern soll.',
      varianten: { leichter: 'Die Mitte darf auch im Fächer 5–20–1 liegen.', schwerer: 'Die Mitte muss im oberen Teil des Segments liegen (Triple, äußeres Single oder Doppel).' } },
    { id: 't13-d5', titel: 'Ausreißer-Detektiv', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20 mit nummerierten Darts. Nach jeder Aufnahme notierst du die Nummer des Darts, der am weitesten von den anderen entfernt steckt, und ob er als erster, zweiter oder dritter geworfen wurde.</p><p>Eintragen: Darts im 20er-Segment. Die Auswertung der Nummern kommt ins Tagebuch.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 12, normal: 17, schwer: 22 },
      tipp: 'Immer dieselbe Nummer? Material prüfen. Immer der dritte Wurf? Freie Hand und Tempo prüfen. Ganz gemischt? Release.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Nach Aufnahme 10 die Reihenfolge der Darts in der Hand bewusst ändern und prüfen, ob der Ausreißer mitwandert.' } },
    { id: 't13-d6', titel: 'Korrektur auf 19 und 18 übertragen', minuten: 12, prio: 3,
      wie: `<p><b>16 Aufnahmen</b> im Wechsel: eine auf die 19, eine auf die 18, Zielpunkt jeweils Triple-Mitte. Deine Maßnahme bleibt aktiv. Hält die Korrektur auch bei diesen beiden Zielen, gehört sie wirklich zu deinem Setup – nicht nur zu deiner Ziellinie auf die 20.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 48, label: 'Darts in 19 bzw. 18 (von 48)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Notiere getrennt, wohin die Fehlwürfe auf 19 und 18 gehen. Liegen sie auf derselben Seite wie früher auf die 20, braucht die Maßnahme noch Zeit.',
      varianten: { leichter: 'Nur die 19, 12 Aufnahmen (dann von 36).', schwerer: 'Zusätzlich je 4 Aufnahmen auf die 6 und die 11.' } },
    { id: 't13-d7', titel: 'Gruppen-Halve-It', minuten: 10, prio: 3,
      wie: `<p>Start mit <b>40 Punkten</b>. Fünf Aufgaben, je <b>eine Aufnahme</b>:</p><ol><li><b>20:</b> Punkte aller Darts in der 20 addieren.</li><li><b>19:</b> Punkte aller Darts in der 19 addieren.</li><li><b>26+:</b> Aufnahme auf die 20; erreicht sie mindestens 26 Punkte, wird die ganze Aufnahme addiert.</li><li><b>18:</b> Punkte aller Darts in der 18 addieren.</li><li><b>Fächer:</b> Aufnahme auf die 20; stecken mindestens 2 Darts in 5, 20 oder 1, wird die ganze Aufnahme addiert.</li></ol><p>Wird eine Aufgabe nicht erfüllt, halbierst du deinen Stand (aufrunden). Zwei Durchgänge, der bessere zählt.</p>`,
      eingabe: { typ: 'punkte', label: 'Bester Endstand aus 2 Durchgängen Gruppen-Halve-It' },
      ziel: { leicht: 45, normal: 70, schwer: 110 },
      tipp: 'Nach einer Halbierung nicht hektisch werden: Die nächste Aufgabe ist eine neue Chance, und dein Stand kann schnell wieder wachsen.',
      varianten: { leichter: 'Start mit 60 Punkten und bei „26+“ reichen 20 Punkte.', schwerer: 'Die Fächer-Aufgabe verlangt alle 3 Darts in 5, 20 oder 1.' } }
  ],
  challenge: { id: 't13-c', titel: 'Korrektur-Bucket', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte, mit deiner heutigen Maßnahme. Zähle die tatsächlichen Punkte jeder Aufnahme, schreib sie einzeln auf und rechne erst am Ende zusammen. Vergleiche mit deinem Fächer-Bucket von gestern, nachdem du dort die Bonuspunkte abgezogen hast.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 190, silber: 250, gold: 320 } },
  reflexion: 'Welche Maßnahme hast du heute getestet – und zeigen die Zahlen aus Teil B wirklich eine Verbesserung gegenüber Teil A?',
  hausaufgabe: 'Schreib dein Muster und deine Maßnahme in einem Satz ins Tagebuch (zum Beispiel: „Gruppe links – Fußmarke 2 cm nach rechts“). Lies diesen Satz vor deinen nächsten drei Einheiten.'
},
{
  tag: 14, stufe: 1, titel: 'Around the Clock', fokus: 'zielen', minuten: 45, test: false,
  lektion: {
    html: `<p>Dreizehn Tage lang hast du fast nur auf die 20 geworfen – mit gutem Grund: Am Anfang lernt man eine Bewegung am schnellsten, wenn das Ziel gleich bleibt. Heute öffnen wir das Board. <b>Around the Clock</b> ist das wohl bekannteste Trainingsspiel überhaupt, und es ist auch ein Meilenstein dieser Stufe.</p>
<p><b>Die Regeln.</b> Du wirfst die Zahlen 1 bis 20 der Reihe nach. Jedes Feld der Zahl zählt – Single, Double oder Triple. Du gehst erst zur nächsten Zahl weiter, wenn die aktuelle getroffen ist. Gezählt wird, wie viele Darts du insgesamt brauchst. Weniger ist besser. Am Ende von Stufe 1 ist dein Ziel: höchstens 65 Darts.</p>
<p><b>Füße bleiben, Arm richtet sich aus.</b> Die größte Versuchung bei wechselnden Zielen ist, den ganzen Körper zur Zahl zu drehen. Dein Stand bleibt in der Marke. Nur Blick und Arm richten sich neu aus, ähnlich wie ein Geschütz, das auf einem festen Sockel schwenkt.</p>
<p><b>Routine bei jedem Ziel.</b> Bei jeder neuen Zahl wählst du bewusst einen neuen Punkt – meist die Mitte des großen Single-Felds, weil es die größte Fläche bietet. Erst einrasten, dann werfen. Der häufigste Fehler beim Around the Clock ist, nach einem Treffer sofort und ohne Routine auf die nächste Zahl zu werfen.</p>
<p><b>Hängen bleiben ist Geduldstraining.</b> Fast jeder hat eine oder zwei Zahlen, an denen er gefühlt ewig hängt. Das ist kein Pech, sondern wertvolle Information. Notiere, wie viele Darts du pro Zahl brauchst. Die teuersten Zahlen zeigen dir Lücken in deiner Bewegung, etwa bei Zielen unten links oder ganz rechts.</p>
<p><b>Warum das so wichtig ist:</b> Im echten Spiel wirfst du nicht nur auf die 20. Spätestens beim Finish musst du jede Zahl und jedes Doppel anvisieren können. Around the Clock zeigt dir, ob deine Technik überall funktioniert oder nur auf deiner Lieblingszahl.</p>
<p>Lernforscher unterscheiden zwischen geblocktem Üben (immer dasselbe Ziel) und variablem Üben (wechselnde Ziele). Geblocktes Üben bringt schnelle Fortschritte, variables Üben fördert eher das Behalten und Übertragen auf neue Situationen. Nach dreizehn Tagen Fundament auf der 20 ist jetzt der richtige Zeitpunkt für mehr Abwechslung.</p>`,
    vertiefung: [
      { titel: 'Varianten von Around the Clock und wofür sie gut sind', html: `<p>Around the Clock ist eher eine Familie von Spielen als ein einzelnes Spiel. Die gängigen Trainings-Apps bieten verschiedene Reihenfolgen an: aufsteigend, absteigend und zufällig. Daneben gibt es Varianten, in denen nur Doppel oder nur Triples zählen.</p>
<p><b>Aufsteigend 1–20:</b> Die Grundform. Sie misst deine Rundum-Treffsicherheit und eignet sich als Test, den du regelmäßig wiederholst.</p>
<p><b>Absteigend oder zufällig:</b> Verhindert den „Autopiloten“. Wer die Reihenfolge auswendig kennt, plant den nächsten Wurf schon, bevor der aktuelle sitzt. Bei zufälliger Reihenfolge musst du dich jedes Mal neu orientieren – das ist näher am Spiel.</p>
<p><b>Mit Darts-Protokoll:</b> Du notierst für jede Zahl, wie viele Darts du gebraucht hast. Ein deutscher Trainingsratgeber empfiehlt genau dieses Vorgehen: Die drei bis vier teuersten Zahlen werden in den folgenden Tagen extra geübt.</p>
<p><b>Rock Around the Clock:</b> Eine Fassung, die ein früherer PDC-Profi beschrieben hat. Du hast pro Zahl genau drei Darts. Triffst du, geht es weiter. Verfehlst du alle drei, musst du eine Zahl zurück. Das erzeugt kleinen Strafdruck und macht jede Aufnahme wichtig.</p>
<p><b>Nine Lives:</b> Around the Clock mit neun Leben. Jede Aufnahme ohne Treffer kostet ein Leben. Wie weit kommst du? Eine schöne Variante für Tage, an denen du spielerisch trainieren willst.</p>
<p>Für den Meilenstein dieser Stufe zählt die Grundform aufsteigend von 1 bis 20. Die Varianten helfen dir, dorthin zu kommen.</p>` },
      { titel: 'Board-Geografie: Wo die Zahlen liegen und warum das zählt', html: `<p>Die Zahlenfolge auf dem Board ist nicht zufällig. Im Uhrzeigersinn von oben lautet sie: 20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5. Hohe und niedrige Zahlen wechseln sich ab, sodass ein Fehlwurf meist bestraft wird. Neben der 20 liegen die 1 und die 5 – deshalb ist ein knapper Fehlwurf auf die 20 so teuer.</p>
<p>Beim Around the Clock springst du dagegen kreuz und quer über das Board: Die 1 liegt oben rechts, die 2 unten rechts, die 3 genau unten, die 4 rechts oben. Dein Arm muss ständig andere Richtungen ansteuern. Das ist anstrengender, als es aussieht, und erklärt, warum die Darts-Zahl am Anfang oft hoch ist.</p>
<p>Für viele Rechtshänder sind Ziele unten links (etwa 19, 7, 16) bequemer, weil der Arm dort natürlich hinschwingt. Ziele rechts (6, 13, 10) verlangen oft mehr Kontrolle. Bei Linkshändern ist es häufig umgekehrt. Das ist Erfahrungswissen, kein Gesetz – dein Protokoll zeigt dir, wie es bei dir ist.</p>
<p>Ein Tipp zum Lernen der Folge: Präg dir zuerst die vier Achsen ein – 20 oben, 6 rechts, 3 unten, 11 links. Von dort aus findest du jede Zahl schneller. Wer die Zahlen nicht suchen muss, kann seine Routine ruhiger durchziehen.</p>` },
      { titel: 'Was deine Darts-Zahl bedeutet', html: `<p>Für Around the Clock gibt es in den Quellen keine offiziellen Leistungsklassen. Was es gibt, sind Modellrechnungen für dieses Kursprojekt auf einer Standardscheibe. Sie gehen davon aus, dass du auf das große Single-Feld zielst und jedes Feld der Zahl zählt, inklusive eines abschließenden Wurfs auf das Bull.</p>
<p>Laut diesem Modell braucht ein Spieler mit Einsteiger-Streuung grob 50 bis 55 Darts, ein Anfänger mit etwas engerer Streuung etwa 40 bis 45. Ab Kneipenniveau sinkt der Wert Richtung 30, und selbst sehr gute Spieler landen nicht unter etwa 21 Darts – denn 21 Ziele brauchen mindestens 21 Darts.</p>
<p>Echte Einsteiger liegen oft deutlich höher als das Modell, weil Abpraller, Darts neben dem Board und Konzentrationslöcher dazukommen. Darum ist der Meilenstein dieser Stufe bewusst erreichbar formuliert: 1 bis 20 in höchstens 65 Darts. Wer am Ende der Stufe unter 55 kommt, hat ein sehr solides Fundament.</p>
<p>Diese Zahlen sind Richtwerte, keine Grenzen. Der beste Vergleich bleibt dein eigener Wert: Notiere heute deine Darts-Zahl und schreib dazu, an welchen Zahlen du hängen geblieben bist. In sechs Tagen beim Stufentest siehst du, wie viel sich bewegt hat.</p>
<p>Für später: Ab Stufe 2 wird Around the Clock schwerer, etwa wenn nur ein bestimmtes Single-Feld zählt oder nur Doppel. Dann wird aus dem Aufwärmspiel wieder ein echter Test.</p>` },
      { titel: 'Mentales: Geduld, wenn du hängen bleibst', html: `<p>Irgendwann im Around the Clock passiert es: Du stehst auf der 13 und triffst einfach nicht. Sechs Darts, neun Darts, zwölf Darts. Der Ärger steigt, die Routine wird kürzer, und plötzlich wirfst du hastig.</p>
<p>Genau in diesem Moment trainierst du etwas, das später Legs entscheidet: das Doppel, das nicht fallen will. Die Situation ist dieselbe – ein Ziel, das sich verweigert, und eine wachsende Ungeduld.</p>
<p><b>Was hilft:</b> Nach jeder verfehlten Aufnahme einen 3-R-Reset. Registrieren: wohin gingen die Darts? Vielleicht immer in dieselbe Nachbarzahl – dann hast du einen Hinweis. Rausatmen. Routine neu starten. Und dann bewusst einen kleineren Zielpunkt wählen, etwa die Mitte des großen Single-Felds statt „die 13“.</p>
<p><b>Was nicht hilft:</b> Technik ändern, schneller werfen, den Stand verlassen, um „näher“ an der Zahl zu sein. All das trainiert genau die Fehler, die du die letzte Woche abgebaut hast.</p>
<p>Ein Gedanke, der vielen hilft: Jeder Dart auf eine schwierige Zahl ist ein Trainingsdart für genau diese Zahl. Du verlierst nichts – du sammelst Wiederholungen dort, wo du sie am meisten brauchst. Die Zahl im Protokoll zeigt dir dann, wo du in den nächsten Tagen gezielt üben kannst.</p>` },
      { titel: 'Spielerisch trainieren: Partner- und Solo-Formen', html: `<p>Around the Clock funktioniert hervorragend mit Partner. Jeder wirft abwechselnd eine Aufnahme; wer zuerst durch ist, gewinnt. In der Kneipenvariante darf, wer alle drei Darts einer Aufnahme trifft, noch einmal werfen, und ein Doppel überspringt eine, ein Triple zwei Zahlen. Für das Training zählst du aber ohne Sprünge, damit die Zahlen vergleichbar bleiben.</p>
<p><b>Grand National</b> ist eine weitere Variante: Von der 20 aus geht es gegen den Uhrzeigersinn Segment für Segment um das Board, jede Zahl ist eine „Hürde“. Wer in einer Aufnahme die aktuelle Zahl nicht trifft, ist ausgeschieden. Solo fragst du dich: Wie weit komme ich ohne Fehl-Aufnahme? Die Reihenfolge lautet 20, 5, 12, 9, 14, 11, 8, 16, 7, 19, 3, 17, 2, 15, 10, 6, 13, 4, 18, 1.</p>
<p>Für Kinder und Einsteiger gibt es außerdem „Hase und Hund“: Der Hase startet auf der 20, der Hund auf der 5, beide laufen im Uhrzeigersinn. Der Hase will die Runde schaffen, der Hund will ihn einholen.</p>
<p>Spielformen sind kein Ersatz für gezielte Drills, aber sie halten die Motivation hoch. Auswertungen zum Üben zeigen, dass gezieltes Alleintraining stärker mit dem Leistungsniveau zusammenhängt als bloßes Spielen. Nutze Spiele deshalb als Belohnung oder Abwechslung, und zähle auch dort deine Darts.</p>` }
    ],
    fehler: [
      { bild: 'Du drehst dich bei jeder Zahl mit dem ganzen Körper zum Ziel.', ursache: 'Der Stand wird verlassen, weil das Ziel „weit weg“ wirkt.', korrektur: 'Füße bleiben in der Marke; nur Blick und Arm richten sich neu aus.' },
      { bild: 'Nach einem Treffer wirfst du sofort und ohne Routine auf die nächste Zahl.', ursache: 'Euphorie und Tempo – du willst „im Flow“ bleiben.', korrektur: 'Bei jeder neuen Zahl bewusst einen neuen Punkt wählen und einrasten.' },
      { bild: 'Du bleibst immer wieder an derselben Zahl hängen.', ursache: 'Eine Richtung, die deine Bewegung noch nicht sauber ansteuert.', korrektur: 'Im Protokoll festhalten und diese Zahl gezielt mit 15–30 Darts üben.' },
      { bild: 'Du suchst vor jedem Wurf die nächste Zahl auf dem Board.', ursache: 'Die Zahlenfolge ist noch nicht vertraut.', korrektur: 'Die vier Achsen (20, 6, 3, 11) einprägen und die Folge im Uhrzeigersinn einmal laut vorlesen.' },
      { bild: 'Hängst du lange, werden die Darts immer schneller und schlechter.', ursache: 'Ungeduld und Ärger übernehmen die Steuerung.', korrektur: 'Nach jeder Fehl-Aufnahme 3-R-Reset und bewusst langsamer holen.' }
    ],
    merke: ['1 bis 20 der Reihe nach, Darts zählen.', 'Füße bleiben – nur Blick und Arm richten sich neu aus.', 'Bei jeder Zahl einen neuen Punkt wählen.', 'Hängen bleiben ist Geduldstraining.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Dann je 3 Darts auf die 20, 6, 3 und 11 – einmal um die vier Achsen des Boards, um alle Richtungen zu spüren.', minuten: 5 },
  drills: [
    { id: 't14-d1', titel: 'Around the Clock mit Protokoll', minuten: 14, prio: 1,
      wie: `<p>Around the Clock von <b>1 bis 20</b>: Jedes Feld der Zahl zählt, weiter erst nach Treffer. Zielpunkt ist die Mitte des großen Single-Felds. Notiere für jede Zahl, wie viele Darts du gebraucht hast. Am Ende markierst du die drei teuersten Zahlen.</p><p>Eintragen: benötigte Darts insgesamt.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–20' },
      ziel: { leicht: 80, normal: 65, schwer: 52 },
      tipp: 'Brauchst du an einer Zahl mehr als sechs Darts, mach vor dem nächsten Dart einen 3-R-Reset und prüfe, in welche Nachbarzahl du triffst.',
      varianten: { leichter: 'Nur 1 bis 10 (dann gelten etwa die halben Zielwerte als Orientierung).', schwerer: 'Am Ende zusätzlich Single-Bull und Bull, jeweils bis zum Treffer.' } },
    { id: 't14-d2', titel: 'Grand National', minuten: 10, prio: 2,
      wie: `<p>Von der 20 gegen den Uhrzeigersinn: 20, 5, 12, 9, 14, 11, 8, 16, 7, 19, 3, 17, 2, 15, 10, 6, 13, 4, 18, 1. Pro Zahl hast du <b>eine Aufnahme</b>. Triffst du die Zahl, geht es zur nächsten. Triffst du nicht, ist der Lauf vorbei. Du hast <b>drei Läufe</b>.</p><p>Eintragen: die meisten geschafften Hürden in einem Lauf.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Meiste geschaffte Hürden in einem Lauf (von 20)' },
      ziel: { leicht: 3, normal: 6, schwer: 10 },
      tipp: 'Bei jeder neuen Hürde: kurz innehalten, Punkt wählen. Die Läufe enden fast immer, wenn man hastig wird.',
      varianten: { leichter: 'Pro Lauf darfst du einmal eine Fehl-Aufnahme wiederholen.', schwerer: 'Nur das große Single-Feld der jeweiligen Zahl zählt.' } },
    { id: 't14-d3', titel: 'Problemzahlen gezielt', minuten: 12, prio: 2,
      wie: `<p>Nimm die drei teuersten Zahlen aus deinem Protokoll (falls du d1 heute nicht gemacht hast: 13, 6 und 16). Wirf auf jede <b>5 Aufnahmen (15 Darts)</b>, Zielpunkt Mitte des großen Single-Felds. Notiere, in welche Nachbarzahl die Fehlwürfe gehen.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in deinen drei Problemzahlen (von 45)' },
      ziel: { leicht: 11, normal: 16, schwer: 21 },
      tipp: 'Gehen die Fehlwürfe bei einer Zahl immer auf dieselbe Seite, stimmt die Ziellinie für diese Richtung nicht – Füße bleiben trotzdem in der Marke.',
      varianten: { leichter: 'Nur zwei Problemzahlen, je 7 Aufnahmen.', schwerer: 'Nach jeder Aufnahme auf eine Problemzahl eine Aufnahme auf die 20 – ständiger Zielwechsel.' } },
    { id: 't14-d4', titel: 'Rock Around the Clock (1–10)', minuten: 12, prio: 3,
      wie: `<p>Zahlen 1 bis 10, pro Zahl genau <b>eine Aufnahme (3 Darts)</b>. Mindestens ein Treffer: weiter zur nächsten Zahl. Alle drei daneben: eine Zahl zurück (nie unter 1). Zähle die Aufnahmen, bis du die 10 getroffen hast. Höchstens 30 Aufnahmen – schaffst du es nicht, trage 30 ein.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Aufnahmen bis zur 10 (max. 30)' },
      ziel: { leicht: 26, normal: 20, schwer: 15 },
      tipp: 'Der Rückschritt fühlt sich wie eine Strafe an – genau das ist der kleine Druck, den diese Übung trainieren will. Atem-Anker vor jeder Aufnahme.',
      varianten: { leichter: 'Kein Rückschritt, bei Fehl-Aufnahme bleibst du einfach auf der Zahl.', schwerer: 'Zahlen 1 bis 20 mit max. 45 Aufnahmen.' } },
    { id: 't14-d5', titel: 'Nine Lives', minuten: 12, prio: 3,
      wie: `<p>Around the Clock 1–20 mit <b>9 Leben</b>. Jede Aufnahme, in der du die aktuelle Zahl nicht triffst, kostet ein Leben. Triffst du, gehst du weiter (auch mehrere Zahlen in einer Aufnahme sind möglich, wenn du mit Dart 1 oder 2 triffst). Bei 0 Leben ist Schluss.</p><p>Eintragen: die letzte Zahl, die du getroffen hast (20 = komplett geschafft).</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Höchste getroffene Zahl (20 = geschafft)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Leben sparen heißt nicht vorsichtig werfen. Ein lockerer, gleichmäßiger Wurf trifft öfter als ein verkrampfter.',
      varianten: { leichter: '12 Leben.', schwerer: '6 Leben.' } },
    { id: 't14-d6', titel: 'Zufalls-Uhr', minuten: 10, prio: 3,
      wie: `<p>Wirf je <b>eine Aufnahme</b> auf diese zehn Zahlen in genau dieser Reihenfolge: 7, 14, 2, 19, 10, 5, 17, 12, 3, 16. Es geht immer weiter, egal ob du triffst. Zielpunkt Mitte des großen Single-Felds.</p><p>Eintragen: Darts im jeweils anvisierten Segment.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im jeweiligen Zielsegment (von 30)' },
      ziel: { leicht: 7, normal: 10, schwer: 14 },
      tipp: 'Die ungewohnte Reihenfolge zwingt dich, jedes Ziel neu zu suchen. Gönn dir dafür die volle Routine.',
      varianten: { leichter: 'Zahlen der Reihe nach von 11 bis 20.', schwerer: 'Die Liste zweimal hintereinander (60 Darts) und nur die zweite Runde eintragen.' } },
    { id: 't14-d7', titel: 'Singles Training (63 Darts)', minuten: 12, prio: 3,
      wie: `<p>21 Runden: Zahlen 1 bis 20, dann Bull – auf jede Zahl genau <b>3 Darts</b>, es geht immer weiter. Wertung: Single = 1, Double = 2, Triple = 3, Single-Bull = 1, Bull = 2. Jede Zahl ist gleich viel wert, deshalb ist dieser Test ein fairer Rundum-Messwert, den du immer wieder wiederholen kannst.</p>`,
      eingabe: { typ: 'punkte', max: 186, label: 'Punkte aus 63 Darts (S=1, D=2, T=3)' },
      ziel: { leicht: 18, normal: 25, schwer: 33 },
      tipp: 'Zielpunkt ist das große Single-Feld. Das Triple anzuvisieren kostet hier mehr Singles, als es Triples bringt.',
      varianten: { leichter: 'Nur 1 bis 10 und Bull (33 Darts) – Ergebnis mal zwei grob vergleichen.', schwerer: 'Reihenfolge rückwärts von 20 bis 1, dann Bull.' } }
  ],
  challenge: { id: 't14-c', titel: 'Rückwärts-Uhr', minuten: 15,
    wie: `<p>Around the Clock rückwärts: von <b>20 bis 1</b>, jedes Feld der Zahl zählt, weiter erst nach Treffer. Zähle alle Darts bis zum Treffer auf die 1. Die ungewohnte Reihenfolge verhindert den Autopiloten.</p>`,
    eingabe: { typ: 'darts', label: 'Benötigte Darts für 20 bis 1' },
    medaillen: { bronze: 90, silber: 70, gold: 55 } },
  reflexion: 'An welchen Zahlen bist du heute hängen geblieben – und liegen sie in einer bestimmten Richtung auf dem Board?',
  hausaufgabe: 'Zeichne das Board aus dem Gedächtnis mit allen 20 Zahlen in der richtigen Reihenfolge. Vergleiche danach mit deinem Board und präg dir die Stellen ein, an denen du falsch lagst.'
},
{
  tag: 15, stufe: 1, titel: 'Scoring-Grundlagen: Warum die Triple 20?', fokus: 'scoring', minuten: 45, test: false,
  lektion: {
    html: `<p>Bisher ging es vor allem um Bewegung. Heute geht es um Punkte. Im Spiel 501 musst du von 501 auf null kommen, und der größte Teil dieses Weges besteht aus <b>Scoring</b>: möglichst viele Punkte pro Aufnahme. Das wichtigste Ziel dafür ist die Triple 20 – aber warum eigentlich, und ist sie für dich schon das richtige Ziel?</p>
<p><b>Die Rechnung.</b> Die Triple 20 bringt 60 Punkte, das ist das höchste Einzelfeld auf dem Board (das Bull bringt 50). Drei Triple 20 ergeben 180, das Maximum einer Aufnahme. Darunter liegt das innere Single-Feld der 20, das dir auch bei einem leicht zu tiefen Wurf noch 20 Punkte bringt.</p>
<p><b>Die Nachbarn.</b> Links neben der 20 liegt die 5, rechts die 1. Ein seitlicher Fehlwurf ist also teuer. Bei der 19 sind es die 7 und die 3 – ein seitlicher Fehler kostet dort weniger. Deshalb ist die 19 die klassische Ausweichzahl: Wenn die 20 verdeckt ist oder dir an einem Tag gar nicht liegt, ist die Triple 19 mit 57 Punkten eine sehr gute Alternative.</p>
<p><b>Was die Mathematik sagt.</b> Statistiker haben berechnet, dass die Mitte der Triple 20 nur bis zu einer bestimmten Streuung der beste Zielpunkt ist. Wer sehr breit streut, würde rein rechnerisch mit einem Zielpunkt in der Gegend der Triple 19 etwas mehr Punkte machen. Der Gewinn ist für Einsteiger aber klein, ein paar Punkte im Average. Der Lerneffekt eines festen Hauptziels ist dagegen groß. Darum bleibt in diesem Kurs die Triple 20 dein Hauptziel, die 19 lernst du heute als bewusste Ausweichoption kennen.</p>
<p><b>Konstanz schlägt einzelne Triples.</b> Dein Scoring hängt weniger davon ab, wie oft du die Triple triffst, als davon, wie zuverlässig du im 20er-Segment bleibst. Eine Aufnahme mit drei Single 20 bringt 60 Punkte. Eine Triple 20 mit zwei Fehlwürfen in 5 und 1 bringt 66 – kaum mehr, obwohl sie sich nach viel mehr anfühlt. Ohne die Triple bringen 5, 1 und eine Single 20 nur noch 26.</p>
<p><b>Warum das so wichtig ist:</b> Wer versteht, wo die Punkte herkommen, trainiert das Richtige. Für dich in Stufe 1 heißt das: auf die Triple 20 zielen, von der Single 20 leben und Fehlwürfe nach außen begrenzen.</p>
<p>Heute misst du dein Scoring auf die 20 und die 19 und lernst den 3-Dart-Average kennen.</p>`,
    vertiefung: [
      { titel: 'Der 3-Dart-Average: deine wichtigste Scoring-Zahl', html: `<p>Der <b>3-Dart-Average</b> ist die Kennzahl, mit der Darts-Leistung am häufigsten beschrieben wird. Die Definition: erzielte Punkte geteilt durch geworfene Darts, mal drei. Er sagt also, wie viele Punkte du im Schnitt pro Aufnahme erzielst.</p>
<p>Ein Beispiel: Du wirfst 10 Aufnahmen auf die 20 und erzielst zusammen 260 Punkte. Das sind 30 Darts. 260 geteilt durch 30, mal 3, ergibt einen Average von 26. Bei genau 10 Aufnahmen geht es noch einfacher: Summe durch 10.</p>
<p>Früher wurde in einem der großen Verbände der Schnitt pro Dart angegeben. Ein Wert von 30 pro Dart entspricht einem 3-Dart-Average von 90. In diesem Kurs nutzen wir immer den 3-Dart-Average und schreiben das auch so dazu.</p>
<p>Eine nützliche Faustformel: Für ein gewonnenes 501-Leg gilt ungefähr „Darts pro Leg = 1503 geteilt durch den Average“. Mit einem Average von 33 brauchst du also etwa 45 Darts für ein Leg, mit 50 etwa 30 und mit 100 etwa 15.</p>
<p>Für Stufe 1 liegt der typische Bereich ungefähr zwischen 20 und 35. Der Meilenstein dieser Stufe – 230 Punkte in 10 Aufnahmen – entspricht einem Average von 23. Wichtig: Der Average beim reinen Scoring auf die 20 liegt immer etwas höher als in einem echten Leg, weil im Leg am Ende Darts auf Doppel und kleine Zahlen gehen.</p>` },
      { titel: 'Statistik: Wohin zielen, wenn man noch streut?', html: `<p>Eine bekannte Arbeit von Statistikern aus Stanford und Carnegie Mellon hat Würfe als Zielpunkt plus zufällige Streuung beschrieben und berechnet, wo man je nach Streuung zielen sollte. Ergebnis: Bis zu einer Streuung von etwa 16 Millimetern ist die Mitte der Triple 20 der beste Zielpunkt. Darüber verschiebt sich das rechnerische Optimum in die Gegend der Triple 19. Bei sehr großer Streuung liegt es leicht links unterhalb der Boardmitte.</p>
<p>Eine populärwissenschaftliche Zusammenfassung nennt dazu eine verblüffende Zahl: Ein sehr ungenauer Spieler macht mit Ziel Triple 20 etwa 10,2 Punkte pro Dart – mit völlig zufälligen Würfen wären es rechnerisch 12,8. Das liegt an den niedrigen Nachbarn 1 und 5.</p>
<p>Heißt das, du solltest auf die 19 oder auf die Mitte zielen? Für Stufe 1 lautet unsere Empfehlung: nein. Die Unterschiede sind klein, und mit jedem Trainingstag wird deine Streuung kleiner. Gleichzeitig hilft dir ein festes Hauptziel, eine stabile Bewegung aufzubauen. Wer ständig das Ziel wechselt, um ein paar Punkte zu gewinnen, verliert an Wiederholbarkeit.</p>
<p>Was du aus der Rechnung mitnehmen kannst: Die 19 ist kein Notbehelf, sondern eine vollwertige Scoring-Zahl. Im heutigen Vergleichsdrill siehst du, ob deine Gruppe auf die 19 enger ist. Wenn ja, ist das eine gute Option für Tage, an denen die 20 nicht will.</p>` },
      { titel: 'Profi-Zahlen zur Einordnung – und warum sie dich entlasten', html: `<p>Damit du ein Gefühl für die Spannweite bekommst: Eine wissenschaftliche Auswertung von Profi-Daten kam für die besten 16 Spieler der Welt im Jahr 2019 auf eine Trefferquote von rund 41 Prozent auf die Triple 20 – bei über 100.000 Versuchen. Auf die Triple 19 waren es ähnlich viele, auf die Triple 18 und 17 etwas weniger.</p>
<p>Das heißt: Selbst die Besten der Welt verfehlen die Triple 20 bei der Mehrheit ihrer Darts. Ihr Average entsteht daraus, dass auch die Fehlwürfe fast immer in der Single 20 landen.</p>
<p>Ein Händler-Ratgeber teilt Spieler grob nach ihrem Average ein: Anfänger etwa 35 bis 45, Kneipenspieler 46 bis 55, höhere Amateurligen 56 bis 70, Profis auf der großen Tour 86 bis 99, Weltklasse ab 100. Diese Staffel hat keine wissenschaftliche Datengrundlage, passt aber gut zu Modellrechnungen.</p>
<p>Für dich in Stufe 1 bedeutet das: Ein Average von 20 bis 35 ist ein völlig normaler Startpunkt. Die Triple 20 wirst du noch selten treffen, vielleicht bei 2 bis 5 von 100 Darts. Das ist kein Grund zur Sorge, sondern der Ausgangspunkt, von dem aus jeder angefangen hat. Jeder zusätzliche Dart im 20er-Segment hebt deinen Average spürbar.</p>` },
      { titel: 'Übungs-Hintergrund: Scoring-Spiele mit Biss', html: `<p><b>Halve-It:</b> Ein Klassiker mit vielen Fassungen. Vor dem Spiel legst du eine Reihe von Zielen fest, pro Ziel hast du eine Aufnahme. Treffer im Ziel werden addiert. Triffst du das Ziel in einer Aufnahme gar nicht, wird dein Gesamtstand halbiert. Ein früherer PDC-Profi beschreibt eine Fassung mit 40 Punkten Startguthaben. Wir nutzen heute eine Mini-Version mit fünf Zielen. Der Reiz: Jeder Fehlschlag tut weh, also zählt jede Aufnahme.</p>
<p><b>Score More:</b> Jede Aufnahme muss die vorherige übertreffen. Das klingt einfach, erzeugt aber einen spannenden Druck: Nach einer guten Aufnahme wird die nächste schwer.</p>
<p><b>Virtueller Gegner:</b> Ein Ratgeber beschreibt ein Spiel gegen einen unsichtbaren Gegner: Du legst eine Punkteschwelle fest. Jede Aufnahme darüber ist ein Punkt für dich, jede darunter ein Punkt für den Gegner. Wer zuerst 10 hat, gewinnt. Die Quelle empfiehlt eine Schwelle, bei der man etwa 60 Prozent der Spiele gewinnt, und das Erhöhen, sobald man deutlich häufiger gewinnt. Die üblichen Schwellen beginnen bei 60 Punkten – für Stufe 1 setzen wir 40 Punkte an.</p>
<p>Alle drei Spiele haben eine Gemeinsamkeit: Sie machen aus stumpfem Werfen auf die 20 eine Aufgabe mit Spannung. Genau diese leichte Spannung ist gewollt, denn Training mit ein bisschen Druck hält später besser.</p>` },
      { titel: 'Mentales: Prozessziele statt Average-Jagd', html: `<p>Der Average ist eine nützliche Zahl – und eine gefährliche. Ein früherer PDC-Profi argumentiert sinngemäß, dass er für Fans und Analysen taugt, fürs eigene Training aber oft schadet. Er beschreibt, dass Spieler in der Nähe eines Meilensteins, etwa wenn sie zum ersten Mal einen bestimmten Wert knacken könnten, verkrampfen.</p>
<p>Das kennst du vielleicht schon aus den letzten Tagen: Die Challenge läuft gut, du rechnest mit, und plötzlich werden die letzten beiden Aufnahmen schlecht. Der Kopf ist beim Ergebnis statt beim nächsten Dart.</p>
<p>Die Lösung ist eine Unterscheidung zwischen <b>Ergebniszielen</b> („heute 300 Punkte“) und <b>Prozesszielen</b> („bei jedem Dart Routine und Einfrieren“). Ergebnisziele sind gut für die Planung und die Auswertung danach. Während des Werfens gehört deine Aufmerksamkeit dem Prozess.</p>
<p>Ein praktischer Trick: Schreib die Punkte jeder Aufnahme auf, aber rechne die Summe erst am Ende zusammen. So weißt du während der Challenge nicht, wie nah du an Silber oder Gold bist, und wirfst jeden Dart gleich.</p>
<p>Der Average steigt, wenn die Grundlagen besser werden – nicht dadurch, dass du ihn anschaust.</p>` }
    ],
    fehler: [
      { bild: 'Viele Darts landen in der 5 und der 1, kaum einer in der Single 20.', ursache: 'Seitliche Streuung – oft Stand, Rumpf oder Ellenbogen.', korrektur: 'Stand per Faden-Methode prüfen und Fächer-Drills wiederholen. Für einen Tag den Vergleich mit der 19 machen.' },
      { bild: 'Nach einer Triple jagst du in derselben Aufnahme eine zweite und wirst hektisch.', ursache: 'Das Ergebnis lenkt vom Ablauf ab.', korrektur: 'Gleiche Routine für jeden Dart, egal was vorher war. Punkte erst am Ende zusammenrechnen.' },
      { bild: 'Auf die Triple zielend landest du oft zu hoch über dem Board.', ursache: 'Du versuchst, die Triple „hochzuwerfen“, und veränderst Tempo oder Release.', korrektur: 'Zielpunkt Triple-Mitte beibehalten, Bewegung unverändert lassen; ein Dart in der Single 20 ist kein Fehler.' },
      { bild: 'Die 19 fühlt sich völlig fremd an, die Darts gehen in die 7 oder 3.', ursache: 'Die Bewegung ist bisher nur auf die 20 eingeschliffen.', korrektur: 'Regelmäßig ein paar Aufnahmen auf die 19 einbauen, Füße bleiben in der Marke.' },
      { bild: 'Gegen Ende der Challenge werden die Aufnahmen schlechter.', ursache: 'Mitrechnen und Ergebnisdruck oder schlicht Ermüdung.', korrektur: 'Punkte nur notieren, nicht zusammenrechnen; vor der Challenge kurz pausieren.' }
    ],
    merke: ['Auf die Triple 20 zielen, von der Single 20 leben.', 'Nachbarn: 20 liegt zwischen 5 und 1, 19 zwischen 7 und 3.', 'Average = Punkte geteilt durch Darts mal 3.', 'Konstanz schlägt einzelne Triples.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. 2 Minuten lockere Aufnahmen auf die Triple 20, dann 1 Minute auf die Triple 19 – jeweils ohne zu zählen.', minuten: 5 },
  drills: [
    { id: 't15-d1', titel: '20er-Scoring', minuten: 12, prio: 1,
      wie: `<p><b>15 Aufnahmen</b> auf die Triple 20. Zähle die tatsächlichen Punkte jeder Aufnahme und notiere sie einzeln. Erst am Ende zusammenrechnen. Teile die Summe durch 15 – das ist dein Scoring-Average auf die 20.</p>`,
      eingabe: { typ: 'punkte', max: 2700, label: 'Gesamtpunkte nach 15 Aufnahmen auf die 20' },
      ziel: { leicht: 270, normal: 350, schwer: 440 },
      tipp: 'Wenn du merkst, dass du mitrechnest, schreib die Zahl einfach auf und geh zurück in die Routine.',
      varianten: { leichter: '10 Aufnahmen (dann gelten zwei Drittel der Zielwerte).', schwerer: '20 Aufnahmen ohne Pause, Ergebnis auf 15 Aufnahmen umrechnen.' } },
    { id: 't15-d2', titel: '19er-Scoring', minuten: 12, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die Triple 19. Punkte zählen und mit dem 20er-Wert vergleichen. Wo ist dein Trefferbild enger? Wo landen die Fehlwürfe – und was kosten sie?</p>`,
      eingabe: { typ: 'punkte', max: 2565, label: 'Gesamtpunkte nach 15 Aufnahmen auf die 19' },
      ziel: { leicht: 260, normal: 340, schwer: 420 },
      tipp: 'Fehlwürfe in die 7 und 3 sind billiger als in die 5 und 1. Achte darauf, ob du das in deinen Zahlen siehst.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Nach jeder Aufnahme auf die 19 eine Aufnahme auf die 20 – nur die 19er-Aufnahmen zählen (15 Stück).' } },
    { id: 't15-d3', titel: 'Score More – überbieten', minuten: 10, prio: 2,
      wie: `<p><b>15 Aufnahmen</b> auf die 20. Jede Aufnahme versucht, die vorherige zu übertreffen (bei Gleichstand zählt es nicht). Nach einer sehr guten Aufnahme ist das schwer – genau das ist der Reiz.</p><p>Eintragen: Wie viele der Aufnahmen 2 bis 15 haben ihre Vorgängerin übertroffen?</p>`,
      eingabe: { typ: 'punkte', max: 14, label: 'Aufnahmen, die die vorherige übertroffen haben (von 14)' },
      ziel: { leicht: 5, normal: 7, schwer: 9 },
      tipp: 'Nach einer starken Aufnahme nicht „noch härter“ werfen. Die gleiche Bewegung ist die beste Chance.',
      varianten: { leichter: 'Gleichstand zählt als übertroffen.', schwerer: 'Die Kette zählt: Eintragen, wie lang die längste Serie von Überbietungen ist.' } },
    { id: 't15-d4', titel: 'Mini-Halve-It', minuten: 12, prio: 3,
      wie: `<p>Start mit <b>40 Punkten</b>. Fünf Ziele, je <b>eine Aufnahme</b>: 20, 19, 18, ein beliebiges Doppel, Bull. Treffer im Ziel werden addiert (Single = Zahl, Double = doppelt, Triple = dreifach; beim Doppel zählt jedes getroffene Doppel mit seinem Wert; Single-Bull 25, Bull 50). Triffst du ein Ziel gar nicht, wird dein Stand halbiert (aufrunden).</p><p>Spiel <b>zwei Durchgänge</b> und trage den besseren ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Bester Endstand aus 2 Durchgängen Mini-Halve-It' },
      ziel: { leicht: 25, normal: 45, schwer: 75 },
      tipp: 'Beim beliebigen Doppel ist die Doppel 20 oben eine gute Wahl – du bist ohnehin in der Nähe. Ein Treffer rettet deinen Stand.',
      varianten: { leichter: 'Beim Doppel und beim Bull zählt das ganze Segment bzw. das Single-Bull.', schwerer: 'Sieben Ziele: zusätzlich 17 und ein beliebiges Triple.' } },
    { id: 't15-d5', titel: '60 Darts auf die 19 (1-2-3-Wertung)', minuten: 12, prio: 3,
      wie: `<p><b>60 Darts (20 Aufnahmen)</b> auf die 19, Zielpunkt Triple-Mitte. Wertung: Single 19 = 1, Double 19 = 2, Triple 19 = 3, alles andere 0. Vergleiche mit deinem 20er-Wert von Tag 12.</p>`,
      eingabe: { typ: 'punkte', max: 180, label: 'Punkte aus 60 Darts auf die 19 (S=1, D=2, T=3)' },
      ziel: { leicht: 14, normal: 20, schwer: 26 },
      tipp: 'Wenn du auf die 19 deutlich mehr Punkte machst als auf die 20, notiere es – die 19 könnte deine Ausweichzahl werden.',
      varianten: { leichter: '45 Darts.', schwerer: 'Abwechselnd je eine Aufnahme auf 19 und 18, beide mit 1-2-3-Wertung.' } },
    { id: 't15-d6', titel: 'Virtueller Gegner 40+', minuten: 10, prio: 3,
      wie: `<p>Du spielst auf die 20 gegen einen unsichtbaren Gegner. Jede Aufnahme mit <b>mindestens 40 Punkten</b> ist ein Punkt für dich, jede darunter ein Punkt für den Gegner. Wer zuerst <b>10 Punkte</b> hat, gewinnt.</p><p>Eintragen: deine Punkte am Spielende (10 = gewonnen).</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Deine Punkte gegen den virtuellen Gegner (10 = Sieg)' },
      ziel: { leicht: 5, normal: 7, schwer: 10 },
      tipp: 'Gewinnst du locker, erhöhe beim nächsten Mal die Schwelle auf 45. Ziel ist eine Schwelle, bei der du etwa 6 von 10 Spielen gewinnst.',
      varianten: { leichter: 'Schwelle 30 Punkte.', schwerer: 'Schwelle 50 Punkte.' } },
    { id: 't15-d7', titel: 'Konstanz-Kette 30+', minuten: 12, prio: 3,
      wie: `<p><b>20 Aufnahmen</b> auf die Triple 20. Gezählt wird jede Aufnahme mit <b>mindestens 30 Punkten</b>. Die Schwelle liegt etwas höher als an den Vortagen – ein kleiner Schritt in Richtung Konstanz.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Aufnahmen mit mind. 30 Punkten (von 20)' },
      ziel: { leicht: 6, normal: 9, schwer: 12 },
      tipp: 'Eine Aufnahme mit drei Single 20 bringt schon 60. Sicher im Segment bleiben schlägt jede Triple-Jagd.',
      varianten: { leichter: 'Schwelle 26 Punkte.', schwerer: 'Gezählt wird die längste Serie mit 30+ in Folge.' } }
  ],
  challenge: { id: 't15-c', titel: 'Scoring-Marathon', minuten: 12,
    wie: `<p><b>15 Aufnahmen</b> Scoring. Vor jeder Aufnahme entscheidest du frei: Triple 20 oder Triple 19 – aber innerhalb einer Aufnahme wird nicht gewechselt. Gesamtpunkte zählen, erst am Ende zusammenrechnen.</p>`,
    eingabe: { typ: 'punkte', max: 2700, label: 'Gesamtpunkte nach 15 Aufnahmen' },
    medaillen: { bronze: 280, silber: 360, gold: 450 } },
  reflexion: 'War dein Trefferbild auf die 19 enger oder breiter als auf die 20 – und nach welchem Gefühl hast du in der Challenge gewählt?',
  hausaufgabe: 'Rechne für deine letzten drei Challenges den 3-Dart-Average aus (Summe geteilt durch Anzahl Aufnahmen). Trag die drei Werte ins Tagebuch ein.'
},
{
  tag: 16, stufe: 1, titel: 'Spieltag: dein erstes Leg', fokus: 'match', minuten: 45, test: false,
  lektion: {
    html: `<p>Fünfzehn Tage lang hast du Bausteine gesammelt: Technik, Routine, Atmung, Konzentration, Gruppen lesen, Around the Clock und gestern das Scoring. Heute setzt du sie zum ersten Mal in einem echten Spielablauf zusammen. Willkommen zu deinem ersten <b>Spieltag</b>.</p>
<p><b>Was ist ein Leg?</b> Im Darts zählt man rückwärts. Du startest bei einer festen Zahl – im Wettkampf meist 501, im Training oft 301 oder 201 – und ziehst die Punkte jeder Aufnahme davon ab. Wer zuerst genau auf null kommt, gewinnt das Leg. Mehrere Legs ergeben ein Set oder ein Match.</p>
<p><b>Heute mit vereinfachter Regel.</b> Im echten Spiel muss das letzte Feld ein Doppel sein. Genau das lernst du morgen. Heute spielst du eine vereinfachte Trainingsform, die wir in diesem Kurs „Single-Out“ nennen: Du darfst das Leg mit jedem Feld beenden, solange du genau auf null kommst. So erlebst du den ganzen Ablauf eines Legs, bevor die Doppel dazukommen.</p>
<p><b>Überworfen ist überworfen.</b> Wirfst du mehr Punkte, als du noch übrig hast, zählt die ganze Aufnahme nicht. Du stehst wieder auf deinem Rest von vorher, und die übrigen Darts dieser Aufnahme wirfst du nicht mehr. Das nennt man „Bust“. Beim Zählen deiner Darts rechnest du eine solche Aufnahme trotzdem mit drei Darts.</p>
<p><b>Die einfache Spielstrategie für heute:</b></p>
<ul><li><b>Rest über 60:</b> Triple 20 – dein gewohntes Scoring.</li><li><b>Rest 21 bis 60:</b> großes Single-Feld der 20. So kommst du dem Ende näher; eine zufällige Triple oder Doppel kann dich hier allerdings überwerfen, das gehört dazu.</li><li><b>Rest 20 oder weniger:</b> großes Single-Feld der Zahl, die genau deinem Rest entspricht – bei 13 Rest also die 13.</li></ul>
<p><b>Rechnen gehört dazu.</b> Nach jeder Aufnahme rechnest du deinen neuen Rest aus, bevor du die Darts holst. Das klingt banal, ist aber eine eigene Fähigkeit und im Spiel eine häufige Fehlerquelle.</p>
<p><b>Warum das so wichtig ist:</b> Drills sind der Kern dieses Kurses, denn gezieltes Alleintraining hängt deutlich stärker mit dem Leistungsniveau zusammen als bloßes Spielen. Aber erst im Leg merkst du, wie alles zusammenwirkt: Scoring, Rechnen, die Ruhe am Ende. Und du wirst spüren, wie viele Darts das Ende eines Legs kosten kann, wenn es genau werden muss. Genau dort setzen morgen die Doppel an.</p>`,
    vertiefung: [
      { titel: 'Die Regeln: 501, 301 und das Doppel-Ende', html: `<p>Im Steeldarts-Wettkampf wird meist 501 gespielt, mit <b>Double-Out</b>: Das letzte Feld eines Legs muss ein Doppel sein oder das Bull (50), das ebenfalls als Doppel zählt. Das Single-Bull (25) kann ein Leg nicht beenden. Im Training sind kürzere Startwerte wie 301 oder 201 beliebt, weil ein Leg dann schneller vorbei ist und man mehr Legs in derselben Zeit spielen kann.</p>
<p>Beim Double-Out gilt eine strengere Bust-Regel als heute: Eine Aufnahme ist überworfen, wenn der Rest unter null fällt, wenn genau 1 übrig bleibt (weil es kein Doppel für 1 gibt) oder wenn du null mit einem Feld erreichst, das kein Doppel ist. Das schauen wir uns morgen genau an.</p>
<p>Daneben gibt es Formate mit <b>Double-In</b>, bei denen ein Leg erst mit einem Doppel-Treffer beginnt. Dieses Format kennt man von einem großen Turnier im Profibereich. Für dich spielt es vorerst keine Rolle.</p>
<p><b>Warum heute Single-Out?</b> Einsteiger treffen Doppel nur mit wenigen Prozent ihrer Darts. Ein Leg mit Double-Out kann für sie am Ende sehr lang werden, und der erste Spieltag würde vor allem aus Frust bestehen. Mit der vereinfachten Regel erlebst du heute den Spielfluss: Scoring, Rechnen, Herankommen, Beenden. Morgen kommt das echte Ende dazu, an Tag 18 spielst du dein erstes kurzes Leg mit Doppel-Ausgang.</p>
<p>Wichtig: Die heutige Regel ist ein Trainingswerkzeug, keine Wettkampfregel. Wer mit Freunden „richtig“ spielt, spielt Double-Out.</p>` },
      { titel: 'Kennzahlen eines Legs: Darts, Average und First 9', html: `<p><b>Darts pro Leg</b> ist die anschaulichste Kennzahl: Wie viele Darts hast du gebraucht, um von deinem Startwert auf null zu kommen? Weniger ist besser. Bei einer Aufnahme mit Bust zählst du alle drei Darts. Beim letzten Wurf zählst du nur die Darts, die du wirklich geworfen hast – wer mit dem zweiten Dart beendet, hat in dieser Aufnahme zwei Darts gebraucht.</p>
<p><b>Den Average aus einem Leg</b> berechnest du wie gewohnt: Startwert geteilt durch die Darts, mal drei. Ein Leg 301 in 45 Darts ergibt also gut 20, eines in 36 Darts etwa 25. An Tag 15 hast du die Faustformel für 501 kennengelernt: Darts pro Leg ergeben sich ungefähr aus 1503 geteilt durch den Average. Für 301 lautet die entsprechende Rechnung 903 geteilt durch den Average.</p>
<p><b>First 9</b> nennt man den Durchschnitt der ersten drei Aufnahmen eines Legs. Er misst reines Scoring, bevor es ans Beenden geht. Statistik-Apps weisen darauf hin, dass er fast immer über dem Average des ganzen Legs liegt, weil am Ende mit kleinen Zahlen gespielt wird und Darts auf Doppel danebengehen. Ein guter First 9 bei vielen Darts pro Leg zeigt also: Dein Scoring ist in Ordnung, aber das Ende kostet dich viel.</p>
<p>Genau diese Lücke wird für Einsteiger besonders groß, sobald das Doppel-Ende dazukommt. Modellrechnungen zeigen, dass sie einen großen Teil ihrer Darts in der Schlussphase verbringen. Das ist kein Grund zur Sorge, sondern der Grund, warum Doppeltraining früh beginnt.</p>` },
      { titel: 'Rechnen am Board: Tricks für den Rest', html: `<p>Kopfrechnen unter leichtem Druck ist eine eigene Fähigkeit. Mit ein paar Tricks wird es deutlich leichter.</p>
<p><b>Große Zahlen zuerst:</b> Addiere die Aufnahme, indem du mit dem höchsten Wert beginnst. Eine Triple 20 und zwei Single 5 rechnest du als 60 plus 10, also 70.</p>
<p><b>Typische Summen kennen:</b> Viele Aufnahmen auf die 20 kommen immer wieder vor. Drei Single 20 sind 60. Zweimal 20 und eine 1 sind 41. Zweimal 20 und eine 5 sind 45. 20, 5 und 1 sind 26. Triple 20, 20 und 5 sind 85. Diese Summen wirst du nach ein paar Spieltagen einfach wissen.</p>
<p><b>In zwei Schritten abziehen:</b> Von 301 ziehst du 45 ab, indem du erst 40 abziehst (261) und dann 5 (256). Oder du ergänzt: Was fehlt von 45 bis 301? Beides ist richtig – nimm den Weg, der dir leichter fällt.</p>
<p><b>Aufschreiben:</b> Notiere nach jeder Aufnahme deinen neuen Rest auf einem Zettel neben dem Board. So musst du ihn nicht im Kopf tragen, und du kannst am Ende nachprüfen, ob alles stimmt.</p>
<p><b>Erst rechnen, dann holen:</b> Die Reihenfolge ist wichtig. Wer rechnet, während er zum Board läuft und die Darts zieht, macht mehr Fehler – und nimmt die Rechnung mit an die Oche, wo eigentlich der Fokus-Moment beginnen sollte.</p>` },
      { titel: 'Spieltag-Kopf: Ergebnis notieren, Prozess spielen', html: `<p>An Spieltagen ist die Versuchung groß, nur noch auf das Ergebnis zu schauen: Wie viele Darts? Gewonnen oder verloren? Ein früherer PDC-Profi argumentiert sinngemäß, dass der Average für Fans und Analysen nützlich ist, fürs eigene Training aber oft schadet, und dass Spieler in der Nähe eines Meilensteins verkrampfen. Dasselbe gilt für ein Leg: Wer kurz vor dem Ende ausrechnet, ob er sein bestes Leg schaffen kann, wirft die letzten Darts mit fremdem Kopf.</p>
<p><b>Die Lösung kennst du schon:</b> Prozessziele während des Werfens, Ergebnisse danach. Bei jeder Aufnahme gilt deine Routine, dein Fokus-Fenster, dein Schlüsselwort. Die Zahl schreibst du auf, bewertest sie aber erst nach dem Leg.</p>
<p><b>Der Schatten als Gegner:</b> Im Drill „Gegen den Schatten“ spielst du gegen einen unsichtbaren Gegner, der immer nach einer festen Zahl von Darts fertig ist. Solche Spiele gegen einen virtuellen Gegner beschreiben mehrere Trainingsratgeber. Ein Ratgeber empfiehlt bei einem verwandten Spiel, die Schwierigkeit so einzustellen, dass man etwa 60 Prozent der Spiele gewinnt, und sie zu erhöhen, sobald man deutlich häufiger gewinnt. So bleibt das Spiel spannend, ohne zu frustrieren.</p>
<p><b>Nach jedem Leg eine Zeile:</b> Wo habe ich die meisten Darts gebraucht – beim Scoring oder am Ende? Diese eine Frage macht aus einem Spiel ein Training.</p>` },
      { titel: 'Übungs-Hintergrund: Scoring-Phase und kleine Reste', html: `<p>Zwei der heutigen Zusatzdrills zerlegen ein Leg in seine Hälften. Die Idee stammt aus einem Vorschlag, zwei getrennte Kennzahlen zu führen: wie schnell man durch das Scoring kommt und wie viele Darts man ab dem Ende braucht. So sieht man, wo man Legs tatsächlich verliert.</p>
<p><b>Die Scoring-Phase</b> misst, wie viele Aufnahmen du von 301 bis zu einem Rest von 60 oder weniger brauchst. Das ist reine Konstanz auf die 20 – genau das, was du in den letzten zwei Wochen aufgebaut hast. Wer hier stabil ist, kommt schnell in die Nähe des Endes.</p>
<p><b>Die kleinen Reste</b> zeigen die andere Seite: Jetzt kommt es auf eine einzelne Zahl an, die Nachbarn sind gefährlich, und ein Fehlwurf nach oben überwirft dich. Das fühlt sich ganz anders an als das Scoring. Viele Spieler merken hier zum ersten Mal, dass Treffsicherheit auf wechselnde Zahlen eine eigene Fähigkeit ist – deshalb hast du an Tag 14 mit Around the Clock das ganze Board kennengelernt.</p>
<p>Vergleiche am Ende beide Werte mit deinem Leg-Ergebnis. Liegt dein Problem eher im Scoring oder eher am Ende? Ab morgen bekommt das Ende mit den Doppeln noch mehr Gewicht.</p>` }
    ],
    fehler: [
      { bild: 'Bei kleinen Resten überwirfst du dich immer wieder.', ursache: 'Du zielst auf dem Weg nach unten weiter auf die Triple 20.', korrektur: 'Strategie einhalten: ab 60 Rest auf das große Single-Feld der 20, ab 20 Rest auf die Zahl, die genau passt.' },
      { bild: 'Du verrechnest dich beim Rest.', ursache: 'Du rechnest nebenbei, während du die Darts holst.', korrektur: 'Erst rechnen, dann holen: Aufnahme in Schritten addieren und den Rest notieren.' },
      { bild: 'Am Ende des Legs wirst du hektisch und wirfst ohne Routine.', ursache: 'Das Ende fühlt sich wichtig an.', korrektur: 'Gerade dann: Atem-Anker, Fokus-Fenster und dieselbe Routine wie beim Scoring.' },
      { bild: 'Nach einem Bust ärgerst du dich, und die nächste Aufnahme wird schwach.', ursache: 'Frust über die verlorene Aufnahme.', korrektur: '3-R-Reset: Registrieren, Rausatmen, Routine. Dein Rest ist derselbe wie vorher – verloren hast du nur drei Darts.' },
      { bild: 'Nach dem Leg schaust du nur auf die Zahl der Darts.', ursache: 'Reiner Ergebnisfokus.', korrektur: 'Nach jedem Leg eine Zeile: Wo hast du die meisten Darts gebraucht – beim Scoring oder am Ende?' }
    ],
    merke: ['Ein Leg ist ein Countdown: genau auf null.', 'Überworfen heißt: Die Aufnahme zählt nicht, der Rest bleibt.', 'Erst rechnen, dann Darts holen.', 'Heute Single-Out – morgen lernst du das Doppel-Ende.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Dann 2 Aufnahmen auf die Triple 20, 2 Aufnahmen auf die Triple 19 und je 3 Darts auf die großen Single-Felder von 13, 7 und 3 – kleine Zahlen, wie sie am Ende eines Legs gebraucht werden.', minuten: 5 },
  drills: [
    { id: 't16-d1', titel: 'Dein erstes Leg: 201 Single-Out', minuten: 12, prio: 1,
      wie: `<p>Spiel <b>zwei Legs 201</b> mit der vereinfachten Regel aus der Lektion (jedes Feld beendet, wenn du genau null erreichst). Halte dich an die Spielstrategie: über 60 Triple 20, von 21 bis 60 großes Single 20, ab 20 die passende Zahl. Zähle die Darts pro Leg; eine Aufnahme mit Bust zählt drei Darts. Höchstens 60 Darts pro Leg – brauchst du mehr, notiere 60.</p><p>Eintragen: Darts im besseren der beiden Legs.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besseren von zwei Legs 201 (Single-Out)' },
      ziel: { leicht: 42, normal: 34, schwer: 27 },
      tipp: 'Schreib nach jeder Aufnahme den neuen Rest auf, bevor du die Darts holst. So bleibt der Kopf an der Oche frei.',
      varianten: { leichter: 'Zwei Legs 151 (dann gelten etwa drei Viertel der Zielwerte als Orientierung).', schwerer: 'Drei Legs 201; eingetragen wird der Schnitt der Darts, aufgerundet.' } },
    { id: 't16-d2', titel: 'Gegen den Schatten: 3 Legs 201', minuten: 15, prio: 2,
      wie: `<p>Du spielst <b>drei Legs 201 Single-Out</b> gegen einen unsichtbaren Gegner, den „Schatten“. Er beendet jedes Leg nach genau <b>36 Darts</b>. Schaffst du ein Leg in 35 Darts oder weniger, gehört es dir. Brauchst du 36 oder mehr, gewinnt der Schatten – er hat angefangen.</p><p>Eintragen: deine gewonnenen Legs.</p>`,
      eingabe: { typ: 'punkte', max: 3, label: 'Gewonnene Legs gegen den Schatten (von 3)' },
      ziel: { leicht: 1, normal: 2, schwer: 3 },
      tipp: 'Gewinnst du alle drei Legs, stell den Schatten beim nächsten Mal auf 33 Darts. Verlierst du alle drei, gib ihm 39. Am spannendsten ist es, wenn du etwa 6 von 10 Legs gewinnst.',
      varianten: { leichter: 'Der Schatten braucht 42 Darts.', schwerer: 'Der Schatten braucht 30 Darts.' } },
    { id: 't16-d3', titel: 'Rechnen am Board', minuten: 10, prio: 2,
      wie: `<p>Ein Leg <b>301 Single-Out</b>, höchstens <b>12 Aufnahmen</b>. Nach jeder Aufnahme sagst du deinen neuen Rest laut und schreibst ihn auf, <b>bevor</b> du die Darts holst – ohne Taschenrechner. Daneben notierst du die Punkte jeder Aufnahme. Am Ende prüfst du alle Rechnungen in Ruhe nach.</p><p>Eintragen: Anteil der richtig gerechneten Reste in Prozent.</p>`,
      eingabe: { typ: 'prozent', label: 'Richtig gerechnete Reste (Prozent)' },
      ziel: { leicht: 70, normal: 85, schwer: 100 },
      tipp: 'Rechne in zwei Schritten: erst die Zehner abziehen, dann die Einer. 256 minus 45 ist 216 minus 5, also 211.',
      varianten: { leichter: 'Die Punkte jeder Aufnahme darfst du vor dem Abziehen aufschreiben und schriftlich addieren.', schwerer: 'Nichts aufschreiben außer am Ende – alle Reste im Kopf behalten und erst danach nachprüfen.' } },
    { id: 't16-d4', titel: 'Scoring-Phase: von 301 auf 60 oder weniger', minuten: 12, prio: 3,
      wie: `<p>Start bei <b>301</b>, Ziel ist ein Rest von <b>60 oder weniger</b>. Du wirfst nur auf die Triple 20 und zählst die Aufnahmen, bis du dort angekommen bist. Diese Phase entscheidet, wie schnell du überhaupt in die Nähe des Endes kommst. Spiel zwei Durchgänge.</p><p>Eintragen: Aufnahmen im besseren Durchgang.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Aufnahmen von 301 bis 60 oder weniger (besserer Durchgang)' },
      ziel: { leicht: 12, normal: 10, schwer: 8 },
      tipp: 'Bleib bei der Triple 20, auch wenn eine Aufnahme schwach war. Die Phase lebt von Konstanz, nicht von einzelnen Glückstreffern.',
      varianten: { leichter: 'Ziel ist ein Rest von 100 oder weniger.', schwerer: 'Start bei 401, Ziel ein Rest von 60 oder weniger.' } },
    { id: 't16-d5', titel: 'Genau beenden: kleine Reste', minuten: 10, prio: 3,
      wie: `<p>Zehn kleine Reste, je <b>eine Aufnahme</b> mit Single-Out-Regel: <b>17, 9, 14, 6, 19, 12, 3, 11, 8, 15</b>. Du zielst auf das große Single-Feld der passenden Zahl. Triffst du eine kleinere Zahl, rechnest du neu und wirfst auf den neuen Rest. Triffst du zu viel, ist die Aufnahme überworfen.</p><p>Eintragen: Reste, die du innerhalb der Aufnahme genau beendet hast.</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Genau beendete Reste (von 10)' },
      ziel: { leicht: 2, normal: 3, schwer: 5 },
      tipp: 'Die Nachbarn sind die Falle: Bei 3 Rest liegen links die 19 und rechts die 17. Ein ruhiger Zielpunkt in der Mitte des großen Single-Felds ist hier alles.',
      varianten: { leichter: 'Pro Rest zwei Aufnahmen.', schwerer: 'Keine Neuberechnung: Nur ein Treffer genau der Restzahl mit einem Dart zählt.' } },
    { id: 't16-d6', titel: 'First 9: der Start dreier Legs', minuten: 12, prio: 3,
      wie: `<p>Du spielst von drei Legs 501 jeweils nur die <b>ersten drei Aufnahmen</b> (zusammen 9 Aufnahmen, 27 Darts). Vor jedem Leg: kurze Pause, Atem-Anker, dann wie zu Beginn eines echten Spiels. Zielpunkt immer die Triple 20. Zähle die Punkte aller 9 Aufnahmen zusammen; geteilt durch 9 ergibt das deinen First-9-Average.</p>`,
      eingabe: { typ: 'punkte', max: 1620, label: 'Punkte aus 9 Startaufnahmen (3 Legs à 3 Aufnahmen)' },
      ziel: { leicht: 180, normal: 225, schwer: 280 },
      tipp: 'Viele Spieler starten jedes Leg nervös. Der Atem-Anker vor der ersten Aufnahme ist dein Startsignal.',
      varianten: { leichter: 'Zwei Legs (6 Aufnahmen); zwei Drittel der Zielwerte gelten.', schwerer: 'Vier Legs; eingetragen werden die ersten drei.' } },
    { id: 't16-d7', titel: 'Ausweichen wie im Spiel', minuten: 10, prio: 3,
      wie: `<p><b>10 Aufnahmen</b>, Zielpunkt Triple 20. Verdeckt ein steckender Dart die Triple 20 so, dass du den Zielpunkt nicht mehr frei siehst, wirfst du die restlichen Darts dieser Aufnahme auf die Triple 19. An Tag 15 hast du die 19 als Ausweichzahl kennengelernt – heute nutzt du sie wie im Spiel.</p><p>Eintragen: Gesamtpunkte aller 10 Aufnahmen.</p>`,
      eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen mit Ausweichregel' },
      ziel: { leicht: 200, normal: 250, schwer: 310 },
      tipp: 'Der Wechsel gelingt nur mit neuem Zielpunkt: Fuß bleibt, Blick und Arm richten sich auf die Triple 19 aus, Routine wie immer.',
      varianten: { leichter: 'Ausweichen ist freiwillig, Zielpunkt darf auch das große Single-Feld sein.', schwerer: 'Notiere zusätzlich, wie oft du gewechselt hast und ob der Wechsel-Dart im 19er-Segment steckte.' } }
  ],
  challenge: { id: 't16-c', titel: 'Spieltag-Leg: 301 Single-Out', minuten: 12,
    wie: `<p>Ein Leg <b>301</b> mit der vereinfachten Single-Out-Regel und der Spielstrategie aus der Lektion. Zähle alle Darts bis zum genauen Ende; Aufnahmen mit Bust zählen drei Darts. Höchstens 75 Darts – brauchst du mehr, trage 75 ein. Volle Routine bei jedem Dart, auch beim letzten.</p>`,
    eingabe: { typ: 'darts', label: 'Darts für 301 (Single-Out)' },
    medaillen: { bronze: 60, silber: 48, gold: 38 } },
  reflexion: 'Wo hast du in deinen Legs die meisten Darts gebraucht – beim Scoring oder am Ende, als es genau werden musste?',
  hausaufgabe: 'Rechne im Kopf ein kurzes Fantasie-Leg: Starte bei 301 und ziehe nacheinander 26, 81, 45 und 60 ab. Prüfe danach mit dem Taschenrechner, ob dein Rest stimmt.'
},
{
  tag: 17, stufe: 1, titel: 'Doppel kennenlernen', fokus: 'doppel', minuten: 45, test: false,
  lektion: {
    html: `<p>Heute lernst du den Teil des Boards kennen, der im echten Spiel über Sieg und Niederlage entscheidet: den äußeren Ring, die <b>Doppel</b>. Im Spiel 501 musst du ein Leg mit einem Doppel beenden. Du kannst noch so gut scoren – ohne Doppel gewinnst du kein Leg.</p>
<p><b>Die Regeln in Kürze.</b> Jedes Doppel zählt das Doppelte seiner Zahl: D20 = 40, D16 = 32, D1 = 2. Das Bull (50) zählt ebenfalls als Doppel und kann ein Leg beenden, das Single-Bull (25) nicht. Ein Wurf ist „überworfen“ (Bust), wenn dein Rest unter 0 fällt, genau auf 1 landet oder auf 0 ohne Doppel. Dann zählt die ganze Aufnahme nicht, und du stehst wieder auf deinem alten Rest.</p>
<p><b>Gerade Reste bis 40</b> checkst du direkt: Rest geteilt durch zwei ergibt das Doppel. 40 ist D20, 32 ist D16, 16 ist D8. <b>Ungerade Reste</b> gehen nie direkt. Dort wirfst du zuerst ein Single, das einen geraden Rest übrig lässt, etwa bei 39 eine 7, damit 32 bleibt.</p>
<p><b>Die Halbierungskette.</b> Landet dein Dart auf D16 knapp innen im Single 16, bleiben 16 übrig – das ist D8. Wieder innen? Dann 8, also D4, dann 4 (D2), dann 2 (D1). Deshalb ist 32 bei vielen Spielern der Lieblingsrest: Er verzeiht vier Fehlwürfe nach innen, ohne dass du rechnen musst. Bei 40 geht die Kette nur bis 10 (D5), danach wird der Rest ungerade.</p>
<p><b>Außen vorbei kostet nichts.</b> Ein Dart, der über dem Doppel neben dem Board landet, verändert deinen Rest nicht. Ein Dart nach innen verändert ihn – manchmal in einen guten, manchmal in einen ungeraden Rest. Darum zielen viele Spieler auf die Mitte des Doppelfelds und akzeptieren Fehlwürfe nach außen.</p>
<p><b>Ehrliche Erwartung.</b> Selbst Weltklasse-Profis treffen ihre Doppel nur bei rund 40 Prozent der Darts. Für Einsteiger sind 2 bis 6 Prozent normal, also einer von 20 bis 50 Darts. Jeder Doppeltreffer ist heute ein Erfolg.</p>
<p><b>Warum das so wichtig ist:</b> Modellrechnungen zeigen, dass Einsteiger einen großen Teil ihrer Darts pro Leg am Doppel verbringen. Jede Verbesserung dort spart viele Darts. Darum beginnt das Doppeltraining schon jetzt.</p>`,
    vertiefung: [
      { titel: 'Rechnen leicht gemacht: Reste bis 40', html: `<p>Für Stufe 1 musst du nur Reste bis 40 beherrschen. Die Regel ist einfach: Gerade Zahl – halbieren, das ist dein Doppel. Ungerade Zahl – erst ein Single, das einen guten geraden Rest übrig lässt.</p>
<p><b>Die 32er-Schule</b> (Ziel D16): 39 = 7, dann D16. 37 = 5, dann D16. 35 = 3, dann D16. 33 = 1, dann D16. Darunter geht es auf D8: 31 = 15, dann D8. 29 = 13, dann D8. 27 = 11, dann D8. 25 = 9, dann D8. 23 = 7, dann D8. 21 = 5, dann D8. 19 = 3, dann D8. 17 = 1, dann D8.</p>
<p><b>Kleine Reste:</b> 15 = 7, dann D4. 13 = 5, dann D4. 11 = 3, dann D4. 9 = 1, dann D4. 7 = 3, dann D2. 5 = 1, dann D2. 3 = 1, dann D1.</p>
<p><b>Die 40er-Schule</b> ist ebenso gültig: 39 = 19, dann D10. 37 = 17, dann D10. 35 = 15, dann D10. Welche Schule du nimmst, hängt später von deinem Lieblingsdoppel ab.</p>
<p>Ein Grundsatz für später: Mit dem letzten Dart einer Aufnahme lieber ein großes, sicheres Single-Feld wählen, das einen guten Rest hinterlässt, als ein riskantes Ziel. Und: Bleib nie auf einem ungeraden Rest unter 40 stehen, wenn du es vermeiden kannst – dann brauchst du mindestens einen Dart mehr.</p>
<p>Alle Wege auf dieser Seite sind nachgerechnet: Jeder Weg ergibt genau die Restzahl und endet auf einem Doppel. Du musst die Liste nicht auswendig lernen. Merk dir das Prinzip, den Rest rechnest du am Board.</p>` },
      { titel: 'D20, D16 oder D8? Die Lieblingsdoppel', html: `<p>Es gibt kein objektiv richtiges Lieblingsdoppel. Auswertungen von Profi-Daten zeigen große Unterschiede zwischen Spielern: Auf die D20 lagen die Quoten der besten Profis je nach Spieler zwischen etwa 27 und 47 Prozent. Der eine trifft dieses Doppel besser, der andere jenes.</p>
<p><b>D20 (Rest 40):</b> Liegt oben, wo du beim Scoring ohnehin hinzielst. Fehlwürfe nach außen gehen ins Aus und kosten nichts, nach innen landest du in der Single 20 und hast 20 Rest (D10). Nachteil: Seitliche Fehlwürfe in die 1 oder 5 hinterlassen ungerade Reste (39 oder 35), und die Halbierungskette ist kurz.</p>
<p><b>D16 (Rest 32):</b> Die längste Halbierungskette – deshalb bei vielen Spielern Standard. Die Nachbarn sind die 8 (Rest 24, gerade, also D12) und die 7 (Rest 25, ungerade).</p>
<p><b>D8 (Rest 16) und D4 (Rest 8):</b> Kurze Reste mit derselben Halbierungslogik, gut als Notausgang.</p>
<p><b>Empfehlung für den Kurs:</b> D20 und D16 als Hauptdoppel trainieren, D8 und D10 als Ausweichdoppel. Und dann über die Wochen dein persönliches Stärke-Doppel finden. Hast du im Einstufungstest ein Doppel gewählt, auf dem du dich wohlfühlst? Dann behalte es im Blick.</p>
<p>Für Linkshänder kann die Lage anders wirken: Doppel auf der linken Boardseite fühlen sich oft natürlicher an. Teste das im heutigen Lieblingsdoppel-Drill.</p>` },
      { titel: 'Statistik: Wie gut ist gut auf Doppel?', html: `<p>Damit du deine Zahlen richtig einordnest, eine wichtige Unterscheidung: In diesem Kurs verwenden wir immer die <b>Doppelquote</b> = Treffer geteilt durch Darts, die auf ein Doppel geworfen wurden. Manche Apps zählen anders, etwa pro Gelegenheit oder pro Aufnahme. Unsere Zahl ist eindeutig und am Board leicht zu zählen.</p>
<p>Zur Einordnung: Eine wissenschaftliche Auswertung kam für die besten 16 Profis auf eine mittlere Doppelquote von rund 40 Prozent. Auf die gefürchtete D1 lag die Quote in einer Statistikanalyse bei rund 36 Prozent. Ein bekannter Profi bezeichnet 50 Prozent als guten Standard für Matchdoppel.</p>
<p>Für Einsteiger ergeben Modellrechnungen etwa 2 bis 6 Prozent, für Anfänger 6 bis 12 Prozent, für Kneipenspieler 12 bis 17 Prozent. Das heißt ganz konkret: Bei 45 Doppeldarts sind für dich heute ein bis drei Treffer ein völlig normales Ergebnis. Derselbe Profi bezeichnet einen Treffer aus 15 Darts für Anfänger ausdrücklich als ordentlichen Start.</p>
<p>Weil echte Doppeltreffer am Anfang so selten sind, zählen einige Drills heute „Doppel-Zonen“ – also Darts in der richtigen Höhe oder im Doppelring generell. Das gibt dir mehr Rückmeldung pro Dart und zeigt dir Fortschritt, lange bevor die Doppelquote messbar steigt.</p>` },
      { titel: 'Übungs-Hintergrund: Startroutine und Bob\'s 27', html: `<p><b>Die 15/15/15-Routine:</b> Ein bekannter Profi beschreibt, wie er jede Trainingseinheit beginnt: 15 Darts auf die D16, 15 auf die D20, 15 auf das Bull, Treffer notieren. Diese kurze Routine dauert fünf bis sechs Minuten und eignet sich ideal als fester Bestandteil deines Trainings. Für Stufe 1 sind ein bis zwei Treffer aus 45 Darts ein realistisches Ziel.</p>
<p><b>Bob's 27:</b> Dieses Spiel wurde von einem früheren Weltmeister erfunden und ist eines der bekanntesten Doppeltrainings. Die Originalregeln, die im ganzen Kurs gelten: Du startest mit 27 Punkten. Auf D1, D2 bis D20 und zum Schluss das Bull wirfst du je drei Darts. Jeder Treffer addiert den Doppelwert (D6 = 12). Triffst du mit allen drei Darts nicht, ziehst du den Doppelwert einmal ab. Sinkt dein Stand auf 0 oder darunter, ist das Spiel vorbei. Das Maximum mit Bull liegt bei 1437.</p>
<p>Modellrechnungen zeigen: Unterhalb von etwa 15 Prozent Doppelquote scheidet man fast immer vor D20 aus. Für Stufe 1 ist das Original deshalb zu frustrierend. Wir spielen heute die klar benannte Einsteigerfassung <b>„Bob's 27 light“</b>: gleiche Reihenfolge, aber du spielst immer bis zum Bull durch, auch mit Minuspunkten, und zählst vor allem, an wie vielen Doppeln du mindestens einmal triffst. Das Original kommt in späteren Stufen.</p>` },
      { titel: 'Mentales: Kleine Erfolge sichtbar machen', html: `<p>Doppeltraining ist für Einsteiger eine Geduldsprobe. Du wirfst 15 Darts und triffst nichts. Dann noch 15. Wer nur auf Treffer schaut, verliert hier schnell die Lust.</p>
<p>Die Lösung liegt darin, die richtigen Fortschritte zu sehen. Fragen, die dir heute mehr verraten als die reine Trefferzahl: Landen deine Darts auf der richtigen Höhe? Wie viele Darts stecken im Segment der Zielzahl? Wie oft war der Fehlwurf außen (harmlos) und wie oft innen?</p>
<p>Feier außerdem die kleinen ersten Male. Das erste Doppel des Tages, das erste Doppel auf deinem Lieblingsdoppel, das erste Mal zwei Doppel in einer Aufnahme. In der Lernforschung ist gut belegt, dass konkrete Ziele mit Rückmeldung motivieren. Bei neuen, schwierigen Aufgaben wirken dabei Lernziele oft besser als harte Leistungsziele.</p>
<p>Ein Lernziel für heute könnte sein: „Ich will herausfinden, ob mir D20 oder D16 besser liegt.“ Oder: „Ich will bei jedem Doppeldart meine volle Routine machen.“ Beides kannst du erreichen, auch wenn die Treffer noch ausbleiben.</p>
<p>Und denk an die Profis: Selbst die Besten verfehlen mehr als jeden zweiten Doppeldart. Verfehlen gehört zum Doppel wie der Dart zum Board. Was zählt, ist, dass du ruhig bleibst und den nächsten Dart genauso wirfst wie den ersten.</p>` }
    ],
    fehler: [
      { bild: 'Die Darts auf die D20 landen in der Triple oder im großen Single-Feld.', ursache: 'Du triffst die Höhe nicht, oft weil die Bewegung auf die Triple eingeschliffen ist.', korrektur: 'Zielpunkt bewusst auf die Mitte des Doppelfelds setzen und die Doppel-Zone (D20 plus äußeres Single 20) zählen, bis die Höhe stimmt.' },
      { bild: 'Du vermeidest Fehlwürfe nach außen und triffst deshalb ständig innen.', ursache: 'Angst, „neben das Board“ zu werfen.', korrektur: 'Außen vorbei kostet nichts. Ziel auf die Mitte des Doppels – ein Dart darüber ist kein Fehler.' },
      { bild: 'Bei ungeraden Resten wirfst du direkt aufs Doppel.', ursache: 'Die Regel „ungerade: erst ein Single“ ist noch nicht verinnerlicht.', korrektur: 'Vor jedem Wurf laut sagen: gerade oder ungerade? Bei ungerade erst ein Single, das 32 oder 16 übrig lässt.' },
      { bild: 'Nach vielen Fehlwürfen wirst du hektisch und wirfst ohne Routine.', ursache: 'Frust über die niedrige Trefferquote.', korrektur: 'Erwartung anpassen: Einer von 20 bis 50 Darts ist normal. 3-R-Reset nach jeder Aufnahme ohne Treffer.' },
      { bild: 'Du triffst auf D16 öfter die 8 oder 7 als das Doppel.', ursache: 'Seitliche Streuung bei Zielen links unten.', korrektur: 'Ziellinie für diese Richtung üben; Füße bleiben, nur der Arm richtet sich aus.' }
    ],
    merke: ['Ein Leg endet immer mit einem Doppel – das Bull zählt auch.', 'Gerade Reste bis 40 direkt, ungerade erst mit einem Single.', '32 → 16 → 8 → 4 → 2: die längste Halbierungskette.', 'Außen vorbei kostet nichts, innen vorbei verändert den Rest.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Dann je 6 lockere Darts auf D20, D16 und D8 – einfach den äußeren Ring ansehen und das Gefühl für die Höhe suchen.', minuten: 5 },
  drills: [
    { id: 't17-d1', titel: 'Doppel-Zone 20', minuten: 12, prio: 1,
      wie: `<p><b>10 Aufnahmen (30 Darts)</b> auf die Doppel 20, Zielpunkt Mitte des Doppelfelds. Gezählt wird jeder Dart, der in der D20 <b>oder</b> im äußeren Single-Feld der 20 (zwischen Triple- und Doppel-Ring) landet. So trainierst du die richtige Höhe für das oberste Doppel.</p><p>Notiere zusätzlich echte D20-Treffer im Tagebuch.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in D20 oder äußerem Single 20 (von 30)' },
      ziel: { leicht: 7, normal: 11, schwer: 15 },
      tipp: 'Landen viele Darts in der Triple, wirfst du mit deiner Scoring-Bewegung. Zielpunkt bewusst höher setzen, Bewegung gleich lassen.',
      varianten: { leichter: 'Gezählt wird das ganze 20er-Segment oberhalb der Triple inklusive Triple.', schwerer: 'Gezählt werden nur Darts in der D20 selbst.' } },
    { id: 't17-d2', titel: 'Startroutine 15/15/15', minuten: 12, prio: 2,
      wie: `<p>Die Startroutine eines bekannten Profis: <b>15 Darts auf die D16</b>, <b>15 Darts auf die D20</b>, <b>15 Darts auf das Bull</b>. Volle Routine bei jedem Dart. Zähle alle Treffer (beim Bull nur das Bullseye 50).</p><p>Diese Routine taucht im Kurs immer wieder auf – heute ist dein erster Wert.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16, D20 und Bull (von 45)' },
      ziel: { leicht: 1, normal: 2, schwer: 4 },
      tipp: 'Ein Treffer aus 15 Darts gilt für Anfänger als ordentlicher Start. Alles darüber ist heute ein sehr guter Tag.',
      varianten: { leichter: 'Beim Bull zählt auch das Single-Bull.', schwerer: 'Gemischte Reihenfolge: In jeder Aufnahme je ein Dart auf D16, D20 und Bull (15 Aufnahmen).' } },
    { id: 't17-d3', titel: 'Doppelring-Jagd', minuten: 10, prio: 2,
      wie: `<p><b>10 Aufnahmen</b>: Aufnahme 1 auf D20, Aufnahme 2 auf D16, Aufnahme 3 auf D8, dann wieder von vorn. Gezählt wird jeder Dart, der irgendwo im <b>Doppelring</b> steckt – egal bei welcher Zahl. Das zeigt dir, ob du die Höhe des äußeren Rings triffst.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts irgendwo im Doppelring (von 30)' },
      ziel: { leicht: 2, normal: 4, schwer: 7 },
      tipp: 'Notiere, ob die Fehlwürfe eher außen oder innen liegen. Außen ist der harmlose Fehler.',
      varianten: { leichter: 'Darts im Doppelring oder knapp darüber neben dem Board zählen beide.', schwerer: 'Nur Treffer im Doppel der Zielzahl zählen.' } },
    { id: 't17-d4', titel: 'Bob\'s 27 light (Einsteiger-Variante)', minuten: 12, prio: 3,
      wie: `<p>Die Einsteigerfassung des bekannten Doppelspiels – <b>nicht</b> das Original: Start mit 27 Punkten. Je <b>3 Darts</b> auf D1, D2 … D20 und zum Schluss auf das Bull (63 Darts). Jeder Treffer addiert den Doppelwert, eine Runde ohne Treffer zieht ihn einmal ab. Anders als im Original spielst du immer bis zum Bull durch, auch im Minus.</p><p>Eintragen: Runden (Doppel), in denen du mindestens einmal getroffen hast. Den Endstand notierst du im Tagebuch.</p>`,
      eingabe: { typ: 'punkte', max: 21, label: 'Doppel mit mind. einem Treffer (von 21)' },
      ziel: { leicht: 2, normal: 4, schwer: 6 },
      tipp: 'Die kleinen Doppel unten rechts (D2, D3, D17) sind für viele besonders schwer. Notiere, welche Doppel du getroffen hast.',
      varianten: { leichter: 'Nur die Kursdoppel D20, D16, D10 und D8, dreimal hintereinander durchspielen (36 Darts).', schwerer: 'Das Original: Bei 0 oder weniger ist Schluss – wie weit kommst du?' } },
    { id: 't17-d5', titel: 'Halbierungskette ab 32', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b>, jede beginnt bei Rest <b>32</b> (D16). Landet ein Dart im Single der Zielzahl, halbiert sich der Rest, und du gehst aufs nächste Doppel (16 → D8, 8 → D4 usw.). Trifft ein Dart eine andere Zahl, rechnest du: Bleibt ein gerader Rest bis 40, geht es auf dieses Doppel weiter; ist er ungerade, wirfst du erst ein passendes Single. Bleibt genau 1 übrig, fällt der Rest unter 0 oder erreichst du 0 ohne Doppel, ist es ein Bust. Darts außerhalb des Boards ändern nichts.</p><p>Eintragen: Aufnahmen, die mit einem Doppeltreffer enden.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Gecheckte Aufnahmen ab Rest 32 (von 15)' },
      ziel: { leicht: 1, normal: 2, schwer: 4 },
      tipp: 'Diese Übung trainiert Rechnen und Zielen zugleich. Sag den neuen Rest nach jedem Dart laut, bevor du weiterwirfst.',
      varianten: { leichter: 'Jede Aufnahme beginnt bei Rest 16 (D8).', schwerer: 'Jede Aufnahme beginnt bei Rest 40 (D20) – die kürzere Kette.' } },
    { id: 't17-d6', titel: 'Erst Single, dann Doppel', minuten: 10, prio: 3,
      wie: `<p>Ungerade Reste in dieser Reihenfolge, zweimal durch: <b>39, 37, 35, 33, 31</b> (10 Aufnahmen). Dart 1 geht auf das Single, das 32 oder 16 übrig lässt (39: 7 · 37: 5 · 35: 3 · 33: 1 · 31: 15). Mit Dart 2 und 3 wirfst du auf das passende Doppel – oder, wenn das Single nicht saß, rechnest du neu.</p><p>Eintragen: Aufnahmen, in denen das Setup-Single mit Dart 1 getroffen wurde.</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Setup-Single mit dem ersten Dart getroffen (von 10)' },
      ziel: { leicht: 3, normal: 5, schwer: 7 },
      tipp: 'Zielpunkt für das Setup ist das große Single-Feld. Ein Triple wäre hier ein Fehler – bei 39 würde T7 (21) dir 18 lassen, das geht zwar, aber du solltest auf Sicherheit zielen.',
      varianten: { leichter: 'Nur 39 und 33 im Wechsel.', schwerer: 'Zusätzlich zählen, wie oft das anschließende Doppel fiel.' } },
    { id: 't17-d7', titel: 'Lieblingsdoppel und Nachbarn', minuten: 12, prio: 3,
      wie: `<p>Wähle dein Lieblingsdoppel – gern dasselbe wie im Einstufungstest. Wirf <b>30 Darts</b> darauf. Danach je <b>15 Darts</b> auf die beiden Nachbardoppel (bei D16 sind das D8 und D7, bei D20 die D1 und D5). Zähle alle Doppeltreffer.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Doppeltreffer auf Lieblingsdoppel und Nachbarn (von 60)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Vergleiche die Lage der Fehlwürfe: Gehen sie bei allen drei Doppeln in dieselbe Richtung, hast du eine systematische Verschiebung.',
      varianten: { leichter: 'Ohne Nachbarn: alle 60 Darts auf das Lieblingsdoppel.', schwerer: 'Lieblingsdoppel und die beiden Nachbarn je 20 Darts.' } }
  ],
  challenge: { id: 't17-c', titel: 'Doppel-Runde', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> im Wechsel: Aufnahme 1 auf D20, Aufnahme 2 auf D16, Aufnahme 3 auf D8, dann wieder von vorn (die 10. Aufnahme geht auf D20). Zähle alle Doppeltreffer. Volle Routine bei jedem Dart, nach jeder Aufnahme ohne Treffer ein 3-R-Reset.</p>`,
    eingabe: { typ: 'treffer', von: 30, label: 'Doppeltreffer (von 30 Darts)' },
    medaillen: { bronze: 1, silber: 2, gold: 4 } },
  reflexion: 'Welches Doppel hat sich heute am besten angefühlt – und deckt sich das mit deinen Zahlen?',
  hausaufgabe: 'Rechne im Kopf für alle ungeraden Reste von 39 bis 21 einen Weg aus (Single plus Doppel). Prüfe dich danach mit der Liste in der Vertiefung.'
},
{
  tag: 18, stufe: 1, titel: 'Doppel festigen: Reste bis 40', fokus: 'checkout', minuten: 45, test: false,
  lektion: {
    html: `<p>Gestern hast du die Doppel kennengelernt: die Regeln, die Halbierungskette und die Rechnung bei geraden und ungeraden Resten. Heute festigst du dieses Wissen in spielnahen Situationen. Der Schwerpunkt liegt auf zwei Fähigkeiten, die zusammengehören: <b>den richtigen Plan wählen</b> und <b>den ersten Dart dieses Plans sauber werfen</b>.</p>
<p><b>Erst denken, dann werfen.</b> Bevor du den ersten Dart auf einen Rest wirfst, sagst du deinen Plan laut: „32 – Doppel 16“ oder „37 – erst 5, dann Doppel 16“. Das kostet zwei Sekunden und verhindert die häufigsten Fehler: einen ungeraden Rest direkt aufs Doppel zu werfen oder ein Setup-Single zu wählen, das einen schlechten Rest lässt.</p>
<p><b>Nach jedem Dart neu rechnen.</b> Selten läuft ein Plan genau so wie gedacht. Landet der Dart im Single statt im Doppel, nutzt du die Halbierungskette. Landet er in einer Nachbarzahl, rechnest du ebenfalls neu: Ist der Rest gerade und höchstens 40, geht es auf dieses Doppel; ist er ungerade, kommt erst ein Single. Bleibt genau 1 übrig, fällt der Rest unter null oder erreichst du null ohne Doppel, ist die Aufnahme überworfen.</p>
<p><b>Außen ist harmlos.</b> Wiederhol dir den wichtigsten Satz von gestern: Ein Dart, der außen am Doppel vorbeigeht, ändert deinen Rest nicht. Ein Dart innen verändert ihn. Darum zielst du auf die Mitte des Doppelfelds und akzeptierst Fehlwürfe nach außen.</p>
<p><b>Die Seiten-Doppel.</b> Oben und unten am Board brauchst du für ein Doppel vor allem die richtige Höhe. Bei Doppeln an den Seiten, etwa D6 rechts und D11 links, ist es umgekehrt: Dort entscheidet die seitliche Genauigkeit, ob du den Ring triffst, und die Höhe, ob du die richtige Zahl erwischst. Wer bisher fast nur oben gezielt hat, erlebt hier oft eine Überraschung.</p>
<p><b>Realistisch bleiben.</b> Für Einsteiger ist eine Doppelquote von 2 bis 6 Prozent normal. In den heutigen Übungen zählen deshalb auch richtige Pläne, erste Darts in der richtigen Zahl und Treffer in den Doppel-Zonen. Ein echter Checkout ist ein Bonus – und ein Grund zur Freude.</p>
<p><b>Warum das so wichtig ist:</b> Modellrechnungen zeigen, dass Einsteiger einen großen Teil ihrer Darts pro Leg am Ende verbringen. Jeder richtige Plan und jeder sauber geworfene Setup-Dart spart dir dort Darts. Heute spielst du außerdem dein erstes kurzes Leg mit echtem Doppel-Ende.</p>`,
    vertiefung: [
      { titel: 'Die Planliste: Reste bis 40 auf einen Blick', html: `<p>Für alle Drills heute gilt die „32er-Schule“, die du gestern kennengelernt hast. Gerade Reste halbierst du, ungerade bereitest du mit einem Single vor, das 32, 16, 8, 4 oder 2 übrig lässt.</p>
<p><b>Gerade Reste:</b> 40 = D20 · 36 = D18 · 32 = D16 · 24 = D12 · 20 = D10 · 18 = D9 · 16 = D8 · 12 = D6 · 8 = D4.</p>
<p><b>Ungerade Reste:</b> 39 = 7, dann D16 · 37 = 5, dann D16 · 35 = 3, dann D16 · 33 = 1, dann D16 · 31 = 15, dann D8 · 29 = 13, dann D8 · 27 = 11, dann D8 · 25 = 9, dann D8 · 21 = 5, dann D8 · 15 = 7, dann D4 · 13 = 5, dann D4 · 9 = 1, dann D4.</p>
<p>Alle Wege sind nachgerechnet: Jeder ergibt genau die Restzahl und endet auf einem Doppel. Die „40er-Schule“ mit Wegen wie 39 = 19, dann D10 ist genauso gültig. Für heute bleibst du aber bei einer Schule, damit dein Kopf nicht zwischen zwei Systemen wechseln muss.</p>
<p><b>Der erste Dart:</b> Bei geraden Resten geht der erste Dart auf das Doppel, Zielpunkt Mitte des Doppelfelds. Bei ungeraden Resten geht er auf das große Single-Feld der Setup-Zahl – nicht auf das Triple, denn ein Triple würde den Plan zerstören. Im Drill „Plan laut, dann werfen“ zählt jede Aufnahme, in der dein Plan stimmte und der erste Dart irgendwo in der richtigen Zahl steckte.</p>
<p>Du musst die Liste nicht auswendig lernen. Mit der Regel „gerade halbieren, ungerade auf 32 oder 16 stellen“ kannst du jeden Weg selbst herleiten.</p>` },
      { titel: 'Wenn der Plan schiefgeht: neu rechnen in Beispielen', html: `<p>Die wahre Kunst am Doppel ist nicht der perfekte Plan, sondern der Plan B nach jedem Dart. Ein paar typische Situationen, alle nachgerechnet:</p>
<ul><li><b>32, Dart landet in der Single 16:</b> Rest 16, weiter auf D8. Das ist die Halbierungskette.</li><li><b>32, Dart landet in der Single 8</b> (Nachbarzahl): Rest 24, gerade – weiter auf D12.</li><li><b>32, Dart landet in der Single 7</b> (andere Nachbarzahl): Rest 25, ungerade – erst 9, dann D8.</li><li><b>40, Dart landet in der Single 1:</b> Rest 39 – erst 7, dann D16.</li><li><b>40, Dart landet in der Single 5:</b> Rest 35 – erst 3, dann D16.</li><li><b>37, Setup-Dart landet in der Single 12 statt der 5:</b> Rest 25 – erst 9, dann D8.</li><li><b>3, Setup-Dart auf die 1 landet in der 3:</b> null ohne Doppel – überworfen, die Aufnahme zählt nicht.</li></ul>
<p>Du siehst ein Muster: Fast jeder Fehlwurf lässt sich in einen neuen Plan verwandeln, solange der Rest nicht zu klein wird. Darum ist das Neurechnen nach jedem Dart so wichtig. Wer nach einem Fehlwurf einfach auf das alte Doppel weiterwirft, verschenkt Chancen oder überwirft sich.</p>
<p>Ein Tipp für den Kopf: Sag den neuen Rest laut, bevor du den nächsten Dart aus der Hand nimmst. Das Aussprechen zwingt dich, wirklich zu rechnen, statt zu raten.</p>` },
      { titel: 'Seiten, unten, oben: andere Doppel, andere Fehler', html: `<p>Jedes Doppel liegt in einem schmalen Ring am Rand des Boards. Wie du es verfehlst, hängt davon ab, wo es liegt.</p>
<p><b>Oben (D20) und unten (D3):</b> Der Ring verläuft hier waagerecht. Ob du ihn triffst, entscheidet vor allem die Höhe deines Darts. Seitliche Fehler bringen dich in die Nachbarzahlen.</p>
<p><b>Rechts (D6) und links (D11):</b> Der Ring verläuft hier senkrecht. Jetzt entscheidet die seitliche Genauigkeit, ob du im Ring, im Single-Feld oder neben dem Board landest. Höhenfehler bringen dich in die Nachbarn – bei D6 sind das 13 und 10, bei D11 die 14 und 8.</p>
<p><b>Schräg liegende Doppel</b> wie D16 oder D18 verlangen beides ein wenig.</p>
<p>Wer seine Gruppe kennt, kann daraus etwas ableiten: Streust du stärker in der Höhe als zur Seite, liegen dir die Seiten-Doppel womöglich besser als D20. Streust du eher seitlich, ist es umgekehrt. Genau deshalb gibt es kein objektiv richtiges Lieblingsdoppel.</p>
<p>Zur Beruhigung ein Blick auf die Profis: Eine Statistikauswertung kommt für die D1 auf eine Quote von rund 36 Prozent, und laut derselben Quelle sind Bull, D3, D5 und D19 noch schwieriger. Unbeliebte Doppel trainiert niemand gern – und genau deshalb lohnen sie sich. Die Doppel-Uhr heute führt dich um das ganze Board.</p>` },
      { titel: 'Dein erstes Leg mit Doppel-Ende: 101', html: `<p>Im letzten Zusatzdrill spielst du ein kurzes Leg von <b>101</b> mit echtem Double-Out. So erlebst du zum ersten Mal den ganzen Weg: Scoring, Herankommen, Setup und Doppel.</p>
<p><b>Die Strategie:</b></p>
<ul><li><b>Rest über 60:</b> Triple 20.</li><li><b>Rest 41 bis 60:</b> ein Single, das 40 oder 32 übrig lässt – zum Beispiel bei 52 die 20 (Rest 32) oder bei 47 die 7 (Rest 40). Zielpunkt ist das große Single-Feld.</li><li><b>Rest 40 oder weniger:</b> die Planliste – gerade halbieren, ungerade erst ein Single.</li></ul>
<p><b>Die Bust-Regeln:</b> Fällt der Rest unter null, bleibt genau 1 übrig oder erreichst du null ohne Doppel, zählt die Aufnahme nicht. Du stehst wieder auf dem Rest von vorher, und die Aufnahme zählt beim Darts-Zählen mit drei Darts.</p>
<p><b>Was dich erwartet:</b> Das Scoring von 101 auf unter 41 geht meist in wenigen Aufnahmen. Dann beginnt der Teil, der für Einsteiger lange dauern kann. Das ist völlig normal – und es ist genau der Grund, warum Doppeltraining so früh im Kurs beginnt. Zähle mit, wie viele Darts du am Doppel verbringst. In einigen Wochen wirst du diese Zahl mit Freude vergleichen.</p>
<p>Begrenze das Leg auf 60 Darts. Wer bis dahin nicht fertig ist, trägt 60 ein und hat trotzdem etwas Wertvolles gelernt: wie sich das Ende eines echten Legs anfühlt.</p>` },
      { titel: 'Übungs-Hintergrund: Doppel-Uhr, Farben und Bingo', html: `<p>Die Zusatzdrills heute stammen aus bekannten Doppeltrainings, sind aber auf Stufe 1 zugeschnitten.</p>
<p><b>Die Doppel-Uhr</b> ist die Grundform eines Klassikers: D1 bis D20 und das Bull, weiter erst nach Treffer. Ein bekannter Profi beschreibt, dass Profis dabei so wenige Darts wie möglich brauchen wollen, während Anfänger einfach werfen, bis das Doppel fällt. Für Einsteiger kann der komplette Rundgang sehr lange dauern. Darum spielst du heute mit Zeitlimit und zählst, wie weit du kommst. Schon zwei oder drei Doppel sind ein ordentliches Ergebnis.</p>
<p><b>Rote und grüne Doppel</b> ist ein Händler-Drill, bei dem du alle Doppel einer Farbe der Reihe nach wirfst. Er liefert dir nebenbei deine erste ehrliche Doppelquote: Treffer geteilt durch Darts. Drei Treffer aus 60 Darts sind 5 Prozent – genau der Bereich, in dem Einsteiger normalerweise liegen.</p>
<p><b>Das Bingo</b> ist eine Kursidee mit spielerischem Kern. Es belohnt Abwechslung und zeigt dir, welche Doppel dir zufällig liegen. Genau diese Information brauchst du, um in den nächsten Wochen dein persönliches Stärke-Doppel zu finden.</p>` }
    ],
    fehler: [
      { bild: 'Bei 35 wirfst du direkt auf ein Doppel.', ursache: 'Ungerade Reste sind noch nicht automatisch erkannt.', korrektur: 'Plan laut sagen: „ungerade – erst 3, dann D16“.' },
      { bild: 'Nach einem Dart in die Nachbarzahl wirfst du einfach weiter aufs alte Doppel.', ursache: 'Kein Neurechnen nach jedem Dart.', korrektur: 'Nach jedem Dart den neuen Rest laut sagen und den Plan anpassen.' },
      { bild: 'Auf D6 landen die Darts im Single-Feld der 6 oder rechts neben dem Board.', ursache: 'Seitliche Streuung – an den Seiten entscheidet die Richtung, ob du den Ring triffst.', korrektur: 'Ziellinie bewusst auf die Mitte des Rings legen, Füße in der Marke lassen und die Seiten-Doppel gezielt üben.' },
      { bild: 'Bei Rest 2 oder 3 überwirfst du dich ständig.', ursache: 'Kleine Reste lassen wenig Spielraum; ein Rest von 1 ist immer überworfen.', korrektur: 'Bei 3 erst die 1, dann D1; bei 2 direkt D1 – und Fehlwürfe nach außen akzeptieren.' },
      { bild: 'Nach drei Aufnahmen ohne Doppeltreffer wirst du hektisch.', ursache: 'Die Erwartung ist zu hoch.', korrektur: '2–6 Prozent sind normal. Nach jeder Aufnahme ohne Treffer ein 3-R-Reset.' }
    ],
    merke: ['Plan laut sagen, dann werfen.', 'Nach jedem Dart neu rechnen.', 'Außen vorbei ist harmlos, innen ändert den Rest.', 'An den Seiten entscheidet die Richtung über den Ring.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Dann je 6 Darts auf D20, D16, D8 und D6 – oben die Höhe spüren, rechts an der D6 die Richtung.', minuten: 5 },
  drills: [
    { id: 't18-d1', titel: 'Plan laut, dann werfen', minuten: 12, prio: 1,
      wie: `<p>15 Reste in dieser Reihenfolge: <b>40, 37, 32, 25, 16, 39, 20, 31, 8, 35, 24, 13, 36, 9, 18</b>. Für jeden Rest sagst du zuerst deinen Plan laut (siehe Planliste), dann wirfst du <b>eine Aufnahme</b> und rechnest nach jedem Dart neu.</p><p>Eintragen: Aufnahmen, in denen der Plan stimmte und der erste Dart in der richtigen Zahl steckte (jedes Feld dieser Zahl zählt). Echte Checkouts notierst du zusätzlich im Tagebuch.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Richtiger Plan und erster Dart in der richtigen Zahl (von 15)' },
      ziel: { leicht: 3, normal: 4, schwer: 6 },
      tipp: 'Bei ungeraden Resten ist der erste Dart ein Single – Zielpunkt großes Single-Feld, nicht das Triple. Ein Triple würde den Plan zerstören.',
      varianten: { leichter: 'Nur die ersten 10 Reste, und du darfst die Planliste neben das Board legen.', schwerer: 'Die Reste in umgekehrter Reihenfolge und ohne Planliste; zusätzlich zählen nur Aufnahmen ohne Rechenfehler.' } },
    { id: 't18-d2', titel: 'Doppel-Uhr mit Zeitlimit', minuten: 12, prio: 2,
      wie: `<p>Stell einen Timer auf <b>10 Minuten</b>. Du wirfst der Reihe nach auf D1, D2, D3 … D20 und zum Schluss das Bull. Weiter geht es erst nach einem Treffer im richtigen Doppel. Wie weit kommst du in 10 Minuten?</p><p>Eintragen: Anzahl der getroffenen Doppel.</p>`,
      eingabe: { typ: 'punkte', max: 21, label: 'Getroffene Doppel in 10 Minuten' },
      ziel: { leicht: 1, normal: 2, schwer: 4 },
      tipp: 'Bleibst du lange an einem Doppel hängen, ist das kein Pech, sondern genau das Training, das dir fehlt. 3-R-Reset nach jeder Aufnahme ohne Treffer.',
      varianten: { leichter: 'Beginne bei D20 und arbeite dich rückwärts – die großen Doppel oben liegen vielen besser.', schwerer: 'Nach drei Aufnahmen ohne Treffer musst du ein Doppel zurück.' } },
    { id: 't18-d3', titel: 'Seiten-Doppel: Zone 6 und 11', minuten: 10, prio: 2,
      wie: `<p><b>10 Aufnahmen</b> im Wechsel: eine auf D6 (rechts), eine auf D11 (links), Zielpunkt Mitte des Doppelfelds. Gezählt wird jeder Dart in der Doppel-Zone der Zielzahl: im Doppel <b>oder</b> im großen Single-Feld derselben Zahl.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in der Doppel-Zone von 6 bzw. 11 (von 30)' },
      ziel: { leicht: 5, normal: 8, schwer: 12 },
      tipp: 'Gehen viele Darts in 13, 10, 14 oder 8, stimmt die Höhe nicht. Landen sie neben dem Board oder tief im Single-Feld, stimmt die Richtung nicht.',
      varianten: { leichter: 'Gezählt wird das ganze Segment der Zielzahl.', schwerer: 'Nur echte Treffer in D6 bzw. D11 zählen.' } },
    { id: 't18-d4', titel: 'Rote und grüne Doppel', minuten: 12, prio: 3,
      wie: `<p>Je <b>3 Darts</b> auf jedes rote Doppel und danach auf jedes grüne – zusammen 60 Darts. Bei den meisten Standard-Boards ist die D20 rot; dann sind die roten Doppel 2, 3, 7, 8, 10, 12, 13, 14, 18 und 20, die grünen 1, 4, 5, 6, 9, 11, 15, 16, 17 und 19. Prüf das kurz an deinem eigenen Board. Zähle alle Doppeltreffer.</p>`,
      eingabe: { typ: 'treffer', von: 60, label: 'Doppeltreffer auf allen Doppeln (von 60)' },
      ziel: { leicht: 1, normal: 3, schwer: 5 },
      tipp: 'Notiere, welche Doppel du getroffen hast. Nach einigen Wochen zeigt dir diese Liste, wo deine Stärke-Doppel liegen.',
      varianten: { leichter: 'Nur die roten Doppel (30 Darts); dann gilt etwa die Hälfte der Zielwerte.', schwerer: 'Nach jedem Treffer wird der nächste Dart auf dasselbe Doppel geworfen, bevor du weitergehst.' } },
    { id: 't18-d5', titel: 'Reset-Doppel D8', minuten: 10, prio: 3,
      wie: `<p><b>10 Aufnahmen</b> auf D8, eines der Ausweichdoppel des Kurses. Nach jeder Aufnahme ohne Treffer in der D8 machst du den vollständigen 3-R-Reset: ein Wort für die Lage, lang ausatmen, Routine neu starten. Gezählt wird jeder Dart in der D8 oder im großen Single-Feld der 8.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in der Doppel-Zone 8 (von 30)' },
      ziel: { leicht: 5, normal: 9, schwer: 13 },
      tipp: 'Die D8 liegt unten links. Bei Rechtshändern ist das oft ein angenehmes Ziel – nutze es, um Vertrauen aufzubauen.',
      varianten: { leichter: 'Gezählt wird das ganze Segment der 8.', schwerer: 'Nur echte Treffer in der D8 zählen.' } },
    { id: 't18-d6', titel: 'Erstes Leg mit Doppel-Ende: 101', minuten: 12, prio: 3,
      wie: `<p>Ein Leg <b>101 mit Double-Out</b> nach der Strategie aus der Vertiefung: über 60 Triple 20, von 41 bis 60 ein Single, das 40 oder 32 übrig lässt, ab 40 die Planliste. Bust-Aufnahmen zählen drei Darts. Höchstens 60 Darts – brauchst du mehr, trage 60 ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts für 101 mit Double-Out (max. 60)' },
      ziel: { leicht: 57, normal: 45, schwer: 33 },
      tipp: 'Notiere getrennt, wie viele Darts du bis zum ersten Doppelversuch gebraucht hast und wie viele danach. So siehst du, wo das Leg wirklich lang wird.',
      varianten: { leichter: 'Ein Leg 61 mit Double-Out.', schwerer: 'Zwei Legs 101; eingetragen wird das schlechtere.' } },
    { id: 't18-d7', titel: 'Doppelring-Bingo', minuten: 10, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf Doppel deiner Wahl, am besten reihum um das ganze Board. Ziel ist, möglichst viele <b>verschiedene</b> Doppel zu treffen. Ein Doppel, das du schon hast, zählt nicht noch einmal – such dir nach einem Treffer also ein neues Ziel.</p><p>Eintragen: Anzahl verschiedener getroffener Doppel.</p>`,
      eingabe: { typ: 'punkte', max: 21, label: 'Verschiedene getroffene Doppel (aus 45 Darts)' },
      ziel: { leicht: 2, normal: 3, schwer: 5 },
      tipp: 'Auch zufällige Treffer in einem Nachbar-Doppel zählen. Freu dich darüber – und notiere sie für deine Liste der Stärke-Doppel.',
      varianten: { leichter: 'Das Bull zählt als zusätzliches Doppel, auch das Single-Bull.', schwerer: 'Nur Treffer im jeweils angesagten Doppel zählen.' } }
  ],
  challenge: { id: 't18-c', titel: 'Checkout-Runde bis 40', minuten: 12,
    wie: `<p>12 Reste, je <b>eine Aufnahme</b>: <b>36, 21, 40, 33, 12, 27, 32, 15, 20, 29, 16, 39</b>. Vor jedem Rest der Plan laut, nach jedem Dart neu rechnen, Bust-Regeln wie im echten Spiel. Gezählt wird jeder Rest, den du innerhalb seiner Aufnahme mit einem Doppel beendest.</p>`,
    eingabe: { typ: 'punkte', max: 12, label: 'Gecheckte Reste (von 12)' },
    medaillen: { bronze: 1, silber: 2, gold: 3 } },
  reflexion: 'Bei welchen Resten warst du dir mit dem Plan unsicher – und wie hat sich dein erstes Leg mit Doppel-Ende angefühlt?',
  hausaufgabe: 'Schreib die ungeraden Reste von 39 bis 9 mit ihrem Setup-Single auf eine Karte. Deck die Lösungen ab und prüfe dich zweimal am Tag.'
},
{
  tag: 19, stufe: 1, titel: 'Generalprobe: lockerer Tag vor dem Test', fokus: 'mental', minuten: 40, test: false,
  lektion: {
    html: `<p>Morgen ist Stufentest. Heute ist bewusst ein leichter Tag: weniger Druck, mehr Spiel und ein ruhiger Probelauf. Das klingt nach Pause, ist aber Teil des Plans. Wer am Tag vor einer Prüfung bis zur Erschöpfung trainiert, geht müde und verkrampft in den Test.</p>
<p><b>Leicht heißt nicht nichts.</b> Ein leichter Tag besteht aus kurzen, lockeren Aufgaben, einem Lieblingsspiel und einem Rückblick. Er hält die Bewegung frisch, ohne Hand und Kopf zu ermüden. Die Kernaufgabe ist heute ein Spaßspiel, und die Zielwerte sind entspannt gewählt. Wenn du mehr Zeit hast, nimmst du dir die Generalprobe dazu – aber nicht mehr als an einem normalen Tag.</p>
<p><b>Die Generalprobe.</b> Du gehst den Ablauf von morgen einmal in Ruhe durch – nicht als Test, sondern als Probe. Du wärmst dich genau so auf, wie du es morgen tun wirst, wirfst Around the Clock einmal ohne Wertungsdruck und spielst den Testtag im Kopf durch. So gibt es morgen keine Überraschungen.</p>
<p><b>Eine feste Einwurf-Sequenz.</b> Trainer empfehlen, vor wichtigen Spielen immer gleich einzuwerfen. Eine feste Abfolge wirkt wie eine große Pre-Shot-Routine: Sie signalisiert deinem Körper, dass es losgeht und alles ist wie immer. Für deinen Stufentest steht diese Abfolge schon fest: Lockern, Atem-Anker, je zwei Aufnahmen auf Triple 20, Triple 19 und dein Test-Doppel, zum Schluss zwei Runden Box-Atmung. Heute probst du sie.</p>
<p><b>Ausgeruht in den Test.</b> Die allgemeine Empfehlung aus der Trainerpraxis lautet: ausgeruht, nüchtern und mit deiner gewohnten Koffeinmenge spielen. Mehr steckt nicht dahinter – keine Wundermittel und keine Experimente am Tag vor dem Test.</p>
<p><b>Vertrauen aus Fakten.</b> Lies heute deine Notizen von Tag 1, deinen Benchmark von Tag 8 und deine besten Werte der letzten Tage. Du hast neunzehn Trainingstage hinter dir. Das Vertrauen für morgen holst du dir nicht aus einem guten Gefühl, sondern aus dem, was du nachweislich getan hast.</p>
<p><b>Warum das so wichtig ist:</b> Ein Test misst, was du kannst – aber nur, wenn du es im entscheidenden Moment auch abrufen kannst. Frische, ein bekannter Ablauf und ein ruhiger Kopf sorgen dafür, dass dein Ergebnis zeigt, was wirklich in dir steckt.</p>`,
    vertiefung: [
      { titel: 'Warum ein leichter Tag vor dem Test hilft', html: `<p>In der Trainingsplanung gibt es das Prinzip der Periodisierung: Belastung und Erholung wechseln sich planvoll ab. Für einen Kurs wie diesen bedeutet das im Kleinen, dass vor einem Test ein leichterer Tag sinnvoll ist – eine kurze Einheit, ein Lieblingsspiel, ein Rückblick. Das ist ein Planungsvorschlag aus der Kursrecherche, keine Studie speziell für Darts, aber er folgt einer einfachen Logik.</p>
<p><b>Frische Hände:</b> Eine kleine Pilotstudie mit Profispielern fand Ermüdungszeichen in einem Daumenmuskel, der am Loslassen beteiligt ist. Wer am Vortag eine überlange Einheit wirft, riskiert, am Testtag nicht ganz frisch zu sein.</p>
<p><b>Frischer Kopf:</b> Konzentration ist begrenzt, das hast du an Tag 11 erlebt. Ein leichter Tag lässt sie wieder auftanken.</p>
<p><b>Kein Last-Minute-Lernen:</b> Was du in neunzehn Tagen aufgebaut hast, wird in einer zusätzlichen Stunde am Vortag nicht wesentlich besser. Die Lernforschung spricht ohnehin dafür, dass verteiltes Üben über viele Tage dem geballten Üben überlegen ist. Deine Arbeit ist getan – heute geht es darum, sie morgen abrufen zu können.</p>
<p>Wenn du den Kurs ohne Pause durchziehst, ist dieser Tag dein eingebauter Erholungstag. Wenn du zwischendurch freie Tage hattest, umso besser: Ein ausgelassener Tag schadet der Trainingsgewohnheit nach allem, was man weiß, kaum.</p>` },
      { titel: 'Der Testtag im Kopf: Kino für morgen', html: `<p>An Tag 11 hast du das Kopfkino kennengelernt: eine Bewegung so lebendig wie möglich im Kopf durchspielen. Eine große Auswertung im Sport fand dafür einen mittleren Effekt, bei allerdings niedriger Qualität der Beweislage. Heute nutzt du das Kino für etwas Konkretes – den Ablauf von morgen.</p>
<p><b>So geht es:</b> Augen schließen und den Testtag von Anfang an durchgehen. Du kommst an dein Board, prüfst kurz die Darts, lockerst die Schultern. Du wirfst deine Einwurf-Sequenz. Dann der Einstufungstest in der App: fünf Darts auf dein Doppel, fünf auf die Triple 20. Dann Around the Clock – Zahl für Zahl, ruhige Routine, Füße in der Marke. Dann die zehn Aufnahmen auf die 20.</p>
<p><b>Mit schwierigen Momenten:</b> Stell dir auch vor, dass du an einer Zahl hängen bleibst. Und dann, wie du reagierst: ein Wort, ausatmen, Routine neu starten. Viele Spieler formulieren dafür kleine Wenn-dann-Sätze, etwa: „Wenn ich an einer Zahl drei Aufnahmen brauche, dann mache ich einen 3-R-Reset und wähle einen kleineren Zielpunkt.“ Das ist ein Trainertipp, keine Studienaussage – aber er sorgt dafür, dass du morgen nicht überlegen musst, was zu tun ist.</p>
<p><b>Positiv enden:</b> Lass das Kino mit einem ruhigen, sauberen Wurf enden. Nicht mit einem perfekten Ergebnis, sondern mit dem Gefühl: Ich habe meinen Ablauf durchgezogen.</p>` },
      { titel: 'Spaßspiele mit Sinn: Baseball und Mickey Mouse', html: `<p>Beide Spiele stammen aus bekannten Spielesammlungen und werden oft mit Partnern gespielt. Solo eignen sie sich wunderbar für lockere Tage.</p>
<p><b>Baseball:</b> Neun „Innings“ auf die Zahlen 1 bis 9, je drei Darts pro Zahl. Ein Single zählt einen Punkt, ein Doppel zwei, ein Triple drei. Das Maximum liegt bei 81 Punkten. Du triffst dabei viele Zahlen, die du sonst selten anvisierst, und die Wertung belohnt jeden Treffer. Perfekt, um locker zu werfen und trotzdem etwas zu zählen.</p>
<p><b>Mickey Mouse:</b> Eigentlich eine Variante von Cricket, bei der die Zahlen von 20 abwärts bis 12 und das Bull je dreimal getroffen werden müssen, in fester Reihenfolge. Ein Single zählt als eine Markierung, ein Doppel als zwei, ein Triple als drei. Für heute spielst du eine kurze Solo-Fassung von 20 bis 15 ohne Bull und zählst die Darts, bis alles geschlossen ist.</p>
<p>Warum Spaßspiele am Tag vor dem Test? Weil sie die Bewegung in Gang halten, ohne Druck aufzubauen. Wer locker spielt, wirft oft erstaunlich frei. Und die gute Laune nimmst du mit in den nächsten Tag.</p>
<p>Ein Hinweis: Notiere deine Werte trotzdem. Baseball und Mickey Mouse eignen sich auch später als lockere Abwechslung, und dann ist es schön zu sehen, wie sich die Zahlen entwickeln.</p>` },
      { titel: 'Rückblick: Was in neunzehn Tagen passiert ist', html: `<p>Bevor du morgen in den Test gehst, lohnt sich ein Blick zurück. In neunzehn Trainingstagen hast du Folgendes aufgebaut:</p>
<ul><li>einen vermessenen, markierten Stand und einen festen Griff, verbunden zu einem Setup,</li><li>eine Ziellinie mit Führungsauge und kleinem Zielpunkt,</li><li>ein Pendel mit festem Umkehrpunkt, einen sauberen Release und das Einfrieren,</li><li>eine Routine mit Atem-Anker, Schlüsselwort und 3-R-Reset,</li><li>ein Fokus-Fenster für lange Serien,</li><li>die Fähigkeit, deine Gruppen zu lesen und gezielt zu korrigieren,</li><li>Around the Clock, Scoring-Grundlagen, dein erstes Leg und die ersten Doppel.</li></ul>
<p>Das ist eine Menge. Nicht alles davon sitzt schon perfekt – das muss es auch nicht. Ein Fundament ist kein fertiges Haus.</p>
<p><b>Drei Stärken:</b> Schreib heute drei Dinge auf, die du jetzt sicher kannst und an Tag 1 noch nicht konntest. Sie sind deine Anker für morgen.</p>
<p><b>Eine Baustelle:</b> Schreib außerdem einen Punkt auf, der noch wackelt. Nicht, um dich morgen damit zu belasten, sondern damit du nach dem Test weißt, wo es weitergeht.</p>
<p>Und dann: Darts weglegen, früh genug schlafen, morgen mit Lust ans Board.</p>` },
      { titel: 'Lockere Tage auch später bewusst einplanen', html: `<p>Der heutige Tag ist nicht nur Testvorbereitung, sondern auch ein Muster für deinen weiteren Trainingsalltag. Auch in den nächsten Stufen wird es Tage geben, an denen ein lockeres Programm klüger ist als ein volles.</p>
<p><b>Woran du merkst, dass ein leichter Tag dran ist:</b> Deine Gruppen werden schon früh in der Einheit breiter. Du hast keine Lust und wirfst ohne Routine. Hand oder Unterarm fühlen sich müde an. Oder du merkst, dass du dich über jeden Fehlwurf übermäßig ärgerst.</p>
<p><b>Was ein leichter Tag enthält:</b> ein kurzes Aufwärmen, ein Lieblingsspiel, vielleicht einen Lieblingsdrill und einen ehrlichen Eintrag ins Tagebuch. Keine Bestwertjagd, keine langen Blöcke.</p>
<p><b>Eine Regel ohne Ausnahme:</b> Schmerz ist ein Stoppsignal. Keine Challenge und kein Test rechtfertigt Training mit Schmerzen. Für Darts gibt es kaum belastbare Verletzungsstudien; Ratgeber empfehlen Aufwärmen, Pausen, sofortiges Aufhören bei Schmerz und bei anhaltenden Beschwerden den Weg zum Arzt. Dieser Kurs ersetzt keine ärztliche Beratung.</p>
<p>Ein leichter Tag ist kein verlorener Tag. Er ist eine Investition in die nächsten zehn.</p>` }
    ],
    fehler: [
      { bild: 'Du nutzt den leichten Tag für eine extralange Einheit, „um sicher zu sein“.', ursache: 'Nervosität vor dem Test.', korrektur: 'Beim leichten Programm bleiben; Frische ist morgen mehr wert als zusätzliche Wiederholungen.' },
      { bild: 'Der Probelauf Around the Clock läuft schlecht, und du zweifelst am Test.', ursache: 'Ein einzelner Durchgang schwankt stark.', korrektur: 'Probe ist Probe: Ergebnis notieren, aber nicht bewerten. Morgen zählt.' },
      { bild: 'Du willst am Tag vor dem Test noch schnell etwas an Griff oder Stand ändern.', ursache: 'Unsicherheit.', korrektur: 'Keine Änderungen vor einem Test. Alles wie immer – Anpassungen erst danach und nach Plan.' },
      { bild: 'Du gehst den Test im Kopf nur mit Fehlern durch.', ursache: 'Sorgen statt Vorstellung.', korrektur: 'Kopfkino mit sauberen Würfen und klaren Wenn-dann-Sätzen für schwierige Momente.' }
    ],
    merke: ['Leichter Tag: kurz, locker, mit Spaß.', 'Einwurf und Ablauf für morgen einmal proben.', 'Keine Experimente vor dem Test.', 'Vertrauen aus dem, was du nachweislich trainiert hast.']
  },
  aufwaermen: { text: 'Generalprobe für morgen: Lockern und Atem-Anker, dann je 2 Aufnahmen auf Triple 20, Triple 19 und dein Test-Doppel, zum Schluss zwei Runden Box-Atmung – genau so wärmst du dich morgen auf.', minuten: 6 },
  drills: [
    { id: 't19-d1', titel: 'Lieblingsspiel: Baseball', minuten: 8, prio: 1,
      wie: `<p>Neun Innings auf die Zahlen <b>1 bis 9</b>, je <b>3 Darts</b> pro Zahl (27 Darts). Zielpunkt ist das große Single-Feld. Wertung: Single = 1, Double = 2, Triple = 3 Punkte, alles andere 0. Locker werfen, Routine ja, Druck nein.</p>`,
      eingabe: { typ: 'punkte', max: 81, label: 'Baseball-Punkte aus 9 Innings (S=1, D=2, T=3)' },
      ziel: { leicht: 6, normal: 9, schwer: 13 },
      tipp: 'Kleine Zahlen liegen über das ganze Board verteilt. Füße bleiben in der Marke, nur Blick und Arm wandern – wie bei Around the Clock.',
      varianten: { leichter: 'Jeder Dart im Segment der Zahl zählt einen Punkt, egal welches Feld.', schwerer: 'Zwei Spiele hintereinander; eingetragen wird das zweite.' } },
    { id: 't19-d2', titel: 'Probelauf Around the Clock', minuten: 12, prio: 2,
      wie: `<p>Around the Clock von <b>1 bis 20</b>, jedes Feld der Zahl zählt, weiter erst nach Treffer – genau wie morgen. Der Unterschied: Heute ist es eine Probe. Du zählst die Darts, aber du bewertest das Ergebnis nicht. Achte nur darauf, dass du bei jeder Zahl einen neuen Punkt wählst und nach jeder Fehl-Aufnahme den Reset machst.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–20 (Probelauf)' },
      ziel: { leicht: 80, normal: 65, schwer: 52 },
      tipp: 'Läuft es schlecht, ist das kein schlechtes Omen. Läuft es gut, ist es kein Versprechen. Es ist eine Probe.',
      varianten: { leichter: 'Nur 1 bis 10.', schwerer: 'Rückwärts von 20 bis 1.' } },
    { id: 't19-d3', titel: 'Einwurf-Sequenz zweimal', minuten: 10, prio: 2,
      wie: `<p>Du wirfst deine Test-Einwurf-Sequenz noch zweimal: je <b>2 Aufnahmen</b> auf Triple 20, Triple 19 und dein Test-Doppel, dazwischen kurz lockern. Zusammen 36 Darts. So prägt sich die Abfolge ein, und morgen fühlt sie sich vertraut an.</p><p>Eintragen: Darts im jeweils anvisierten Segment (beim Doppel zählt jedes Feld dieser Zahl).</p>`,
      eingabe: { typ: 'treffer', von: 36, label: 'Darts in 20, 19 bzw. der Zahl deines Test-Doppels (von 36)' },
      ziel: { leicht: 8, normal: 12, schwer: 16 },
      tipp: 'Nimm dasselbe Doppel wie im allerersten Einstufungstest. Dann ist der Vergleich morgen fair.',
      varianten: { leichter: 'Die Sequenz nur einmal (18 Darts); die Hälfte der Zielwerte gilt.', schwerer: 'Beim Doppel zählen nur echte Doppeltreffer und das äußere Single-Feld.' } },
    { id: 't19-d4', titel: 'Mickey Mouse kurz (20 bis 15)', minuten: 12, prio: 3,
      wie: `<p>Die Zahlen <b>20, 19, 18, 17, 16 und 15</b> der Reihe nach je dreimal „schließen“: Ein Single zählt eine Markierung, ein Doppel zwei, ein Triple drei. Hast du drei Markierungen, geht es zur nächsten Zahl. Zielpunkt ist das große Single-Feld oder, wenn du magst, das Triple. Zähle die Darts, bis die 15 geschlossen ist. Höchstens 90 Darts – brauchst du mehr, trage 90 ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts, bis 20 bis 15 geschlossen sind (max. 90)' },
      ziel: { leicht: 85, normal: 65, schwer: 50 },
      tipp: 'Ein Triple schließt eine Zahl mit einem Dart. Jag es trotzdem nicht verkrampft – heute ist ein lockerer Tag.',
      varianten: { leichter: 'Nur 20, 19 und 18.', schwerer: 'Zum Schluss zusätzlich das Bull schließen (Single-Bull eine Markierung, Bull zwei).' } },
    { id: 't19-d5', titel: 'Kopfkino Testtag und Wurf', minuten: 10, prio: 3,
      wie: `<p>Zuerst <b>3 Minuten Kopfkino</b> mit dem Ablauf von morgen (siehe Vertiefung), einschließlich eines schwierigen Moments und deiner Reaktion darauf. Danach <b>10 Aufnahmen</b> auf die 20 mit genau der Routine, die du morgen nutzt.</p><p>Eintragen: Darts im 20er-Segment.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment nach dem Kopfkino (von 30)' },
      ziel: { leicht: 8, normal: 11, schwer: 15 },
      tipp: 'Formuliere deinen Wenn-dann-Satz vor dem Kino und schreib ihn auf. Im Kino probst du ihn, morgen nutzt du ihn.',
      varianten: { leichter: 'Nur eine Minute Kopfkino und 6 Aufnahmen.', schwerer: 'Das Kino ohne Augenschließen direkt an der Oche, Blick auf das Board.' } },
    { id: 't19-d6', titel: 'Flow-Block ohne Zahlen', minuten: 12, prio: 3,
      wie: `<p><b>15 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte. Du zählst keine Punkte und keine Treffer – du machst nur einen Strich für jede Aufnahme, in der <b>mindestens ein Dart</b> im 20er-Segment steckt. Konzentrier dich ganz auf einen lockeren, gleichmäßigen Rhythmus.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit mindestens einem Dart in der 20 (von 15)' },
      ziel: { leicht: 8, normal: 10, schwer: 12 },
      tipp: 'Wenn du merkst, dass du doch mitzählst, lächle kurz darüber und konzentrier dich wieder auf deinen Takt.',
      varianten: { leichter: 'Jeder Dart im Fächer 5–20–1 zählt.', schwerer: 'Strich nur für Aufnahmen mit mindestens zwei Darts in der 20.' } },
    { id: 't19-d7', titel: 'Dein Lieblingsdrill', minuten: 10, prio: 3,
      wie: `<p>Wähle aus den letzten 18 Tagen den Drill, der dir am meisten Spaß gemacht oder am meisten gebracht hat, und wirf ihn einmal nach der Originalanleitung – etwa 10 Minuten lang. Kein Vergleich, kein Druck: einfach ein Drill, den du gern wirfst.</p>`,
      eingabe: { typ: 'erledigt', label: 'Lieblingsdrill geworfen' },
      tipp: 'Schreib dir auf, welchen Drill du gewählt hast. Lieblingsdrills sind gute Begleiter für Tage, an denen die Motivation fehlt.',
      varianten: { leichter: 'Nur die Hälfte der Darts des Originals.', schwerer: 'Den Drill mit der Variante „schwerer“ aus der Originalanleitung werfen.' } }
  ],
  challenge: { id: 't19-c', titel: 'Lockerer Bucket mit Test-Routine', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte, mit genau der Routine, die du morgen im Test nutzt. Punkte einzeln aufschreiben und erst am Ende zusammenrechnen. Heute ohne Druck – morgen mit Routine.</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 195, silber: 250, gold: 320 } },
  reflexion: 'Was gibt dir für morgen am meisten Vertrauen – und welchen Wenn-dann-Satz nimmst du mit in den Test?',
  hausaufgabe: 'Leg dir heute Abend alles für morgen bereit: Darts geprüft, Flights in Ordnung, Tagebuch mit den Werten von Tag 1 und Tag 8. Geh den Testablauf einmal im Kopf durch und dann früh genug schlafen.'
},
{
  tag: 20, stufe: 1, titel: 'Stufentest: Fundament', fokus: 'test', minuten: 50, test: true,
  lektion: {
    html: `<p>Neunzehn Trainingstage liegen hinter dir. Heute ist Prüfungstag – aber keine Prüfung, vor der du Angst haben musst. Der Test zeigt dir schwarz auf weiß, was sich verändert hat, und er entscheidet, ob du direkt in Stufe 2 weitergehst oder einzelne Bausteine noch festigst.</p>
<p><b>Was du erreicht hast.</b> Du hast dein Board richtig vermessen und deinen Stand markiert. Du hast einen Griff gewählt und bist dabeigeblieben. Du kennst dein Führungsauge und zielst auf Punkte statt auf Flächen. Du pendelst aus dem Ellenbogen, lässt sauber los und frierst nach dem Wurf ein. Du hast eine Routine mit Atem-Anker und einen Reset für Fehlwürfe. Du kannst deine Gruppen lesen, kennst Around the Clock, den 3-Dart-Average und die ersten Doppelregeln. Das ist ein komplettes Fundament.</p>
<p><b>Der Meilenstein dieser Stufe:</b></p>
<ul><li><b>Around the Clock (Singles 1–20) in höchstens 65 Darts</b></li><li><b>Mindestens 230 Punkte in 10 Aufnahmen auf die 20</b> (das entspricht einem Average von 23)</li></ul>
<p>Dazu kommt der Einstufungstest, den die App heute automatisch noch einmal anbietet: 5 Darts auf dein Doppel, 5 Darts auf die Triple 20, Landepunkte antippen. So kannst du direkt mit deinem allerersten Test vergleichen.</p>
<p><b>Worauf es im Test ankommt.</b> Erstens: <b>gleiche Bedingungen.</b> Wärm dich so auf wie an jedem anderen Tag, nicht länger und nicht kürzer. Zweitens: <b>jeder Dart zählt.</b> Kein „der war nur zum Einwerfen“, keine Wiederholung, weil es schlecht lief. Drittens: <b>ehrlich zählen.</b> Abpraller und Darts neben dem Board sind Fehlwürfe. Ein geschöntes Ergebnis hilft dir nicht – es schickt dich nur in eine Stufe, die dich überfordert.</p>
<p><b>Routine schlägt Nervosität.</b> Vielleicht spürst du heute etwas mehr Anspannung als sonst. Das ist normal und sogar gut: Es ist genau der leichte Druck, mit dem du in den letzten Tagen trainiert hast. Nutze deinen Atem-Anker, deine Routine und den 3-R-Reset. Du musst heute nichts Neues können. Du musst nur das zeigen, was du geübt hast.</p>
<p><b>Vergleiche dich nur mit deinem Tag 1.</b> Nicht mit Profis, nicht mit Freunden, nicht mit einer Zahl im Internet. Der Test ist dein persönlicher Vorher-nachher-Vergleich.</p>\n<p><b>Was in den 20 Tagen dazukam:</b> Neben Stand, Griff, Wurf und Rhythmus hast du deinen ersten Benchmark gemacht, an deiner Konzentration über lange Serien gearbeitet, Muster in deinem Trefferbild korrigiert und deine ersten Legs gespielt. All das fließt heute ein.</p>`,
    vertiefung: [
      { titel: 'So läuft der Test ab – Schritt für Schritt', html: `<p><b>1. Aufwärmen (6 Minuten):</b> Lockern, Atem-Anker, je 2 Aufnahmen auf Triple 20, Triple 19 und dein Test-Doppel. Dann zwei Runden Box-Atmung. Nicht länger – sonst bist du nicht mehr vergleichbar mit deinen Trainingstagen.</p>
<p><b>2. Einstufungstest in der App:</b> 5 Darts auf dein Doppel, 5 auf die Triple 20, jeden Landepunkt antippen. Nimm das Doppel, das du auch beim allerersten Test gewählt hast, damit der Vergleich fair ist.</p>
<p><b>3. Meilenstein Around the Clock:</b> 1 bis 20, jedes Feld der Zahl zählt, Darts zählen. Einmal, ohne Wiederholung.</p>
<p><b>4. Meilenstein 10 Aufnahmen auf die 20:</b> Die Challenge des Tages. Punkte notieren, erst am Ende zusammenrechnen.</p>
<p><b>5. Weitere Messwerte:</b> Je nach Zeitbudget wirfst du die Vergleichsdrills – denselben Basis-Drill wie an Tag 1, die 15/15/15-Routine, den Bull-Test oder das Singles Training. Jeder dieser Werte ist ein eigener Vergleichspunkt für später.</p>
<p>Wenn du nur 15 Minuten hast, machst du Aufwärmen, Around the Clock und die Challenge. Das reicht für den Meilenstein. Die übrigen Drills kannst du an einem der nächsten Tage nachholen, solange du das Protokoll nicht veränderst.</p>
<p>Nach dem Test trägst du alle Werte ein. Die App vergleicht sie mit deinem Start und schlägt dir vor, wie es weitergeht.</p>` },
      { titel: 'Statistik: Warum ein Test schwankt – und wie du ihn richtig liest', html: `<p>Ein wichtiger Befund aus der Kursrecherche: Zehn Darts reichen statistisch nicht, um jemanden sicher einzustufen. Wer in Wahrheit nur jedes sechzehnte Doppel trifft, landet in gut jedem vierten Fünf-Dart-Test trotzdem einen Treffer. Und wer jedes fünfte trifft, bleibt in einem Drittel der Tests ganz ohne Treffer. Ein einzelner Treffer sagt also fast nichts.</p>
<p>Deshalb besteht der Stufentest nicht nur aus dem Einstufungstest, sondern aus mehreren Messungen mit deutlich mehr Darts. Around the Clock mit 50 bis 70 Darts, 10 Aufnahmen Scoring mit 30 Darts, der Basis-Drill mit 45 Darts – zusammen ergeben sie ein viel stabileres Bild als 10 Darts allein.</p>
<p>Zwei Folgerungen für dich: Erstens, sei nicht enttäuscht, wenn der Einstufungstest heute nicht besser ausfällt als am Anfang. Er schwankt stark. Schau lieber auf die Segment-Treffer und die Nähe deiner Darts zum Ziel – die App wertet auch diese aus. Zweitens, freu dich über einen guten Wert, aber leite daraus nicht zu viel ab. Ein einzelner starker Tag ist schön, eine stabile Verbesserung über mehrere Messungen ist echter Fortschritt.</p>
<p>Wenn du bei einem Meilenstein knapp scheiterst, ist das kein Urteil. Mit einem anderen Tagesverlauf hättest du ihn vielleicht geschafft. Darum bietet die App dir in solchen Fällen an, gezielt zu wiederholen statt alles neu zu beginnen.</p>` },
      { titel: 'Dein Ergebnis deuten: Wie es weitergeht', html: `<p><b>Beide Meilensteine geschafft:</b> Glückwunsch, du bist bereit für Stufe 2 „Konstanz“. Dort geht es darum, deine Darts enger zu gruppieren, konstanter zu scoren, Reste bis 60 zu checken und die Routine unter Druck zu festigen. Das Fundament bleibt dabei dein täglicher Begleiter: Stand, Griff, Pendel, Routine.</p>
<p><b>Einen Meilenstein geschafft:</b> Du kannst trotzdem weitergehen. Die App streut in den nächsten Tagen passende Schwächen-Übungen ein. Hat es beim Around the Clock gehakt, sind es Übungen zur Zielführung. Beim Scoring sind es Übungen zur Gruppierung auf die 20.</p>
<p><b>Keinen Meilenstein geschafft:</b> Das passiert, und es ist kein Grund aufzugeben. Wiederhole zwei bis drei Tage dieser Stufe, die zu deinen schwächsten Werten passen, und mach den Test dann erneut. Viele Spieler brauchen für das Fundament länger als zwanzig Tage – besonders, wenn sie eine alte Gewohnheit umbauen mussten.</p>
<p><b>Eine Warnung vor dem Plateau:</b> Fortschritt im Darts ist nicht linear. Manchmal tut sich zwei Wochen lang scheinbar nichts, dann geht es plötzlich sprunghaft voran. Ein Teil davon ist die Umbau-Delle nach Technikänderungen, ein Teil ist schlicht Zufall in den Messungen. Wer nach einem schwachen Test frustriert die Technik umwirft, verliert mehr, als er gewinnt.</p>
<p>Egal wie dein Test ausfällt: Notiere drei Dinge, die heute besser waren als an Tag 1. Es gibt sie fast immer.</p>` },
      { titel: 'Mentales: Testtag wie Trainingstag', html: `<p>Die Forschung zur Pre-Shot-Routine ist hier besonders wertvoll: Routinen helfen gerade dann, wenn Druck da ist, und sie wirken am besten, wenn sie im Training genauso ablaufen wie im Wettkampf. Heute ist also der Tag, an dem sich deine Routine auszahlt.</p>
<p><b>Vor dem Test:</b> Kein neues Ritual, kein neuer Griff, keine neuen Darts. Alles wie immer. Wenn du nervös bist, verlängere den Atem-Anker auf zwei Atemzüge.</p>
<p><b>Während des Tests:</b> Ein Dart nach dem anderen. Bei Around the Clock nicht mitrechnen, wie viele Darts du schon hast. Bei der Challenge die Punkte nur notieren. Nach jedem Fehlwurf der 3-R-Reset. Wenn du merkst, dass du schneller wirst, setz bewusst ab und beginne die Routine neu.</p>
<p><b>Nach einem schlechten Start:</b> Around the Clock ist lang. Wer an der 3 sechs Darts braucht, kann bis zur 20 noch viel aufholen. Es gibt keinen Grund, nach einem schwachen Beginn aufzugeben oder hektisch zu werden.</p>
<p><b>Nach dem Test:</b> Egal wie es lief, schreib zuerst auf, was gut war. Dann, was du ändern willst. Diese Reihenfolge ist kein Schönreden, sondern sorgt dafür, dass du die Dinge behältst, die funktionieren.</p>
<p>Profi-Daten aus Tausenden Checkouts zeigen übrigens, dass erfahrene Spieler unter Druck im Schnitt nicht schlechter werfen. Druckfestigkeit ist erlernbar – und du hast heute die erste Gelegenheit, das zu üben.</p>` },
      { titel: 'Rückblick: Dein Fundament in fünf Fragen', html: `<p>Bevor du in Stufe 2 startest, lohnt sich ein ehrlicher Blick auf die Grundlagen. Beantworte diese fünf Fragen nach dem Test für dich – am besten schriftlich im Tagebuch.</p>
<p><b>1. Stand:</b> Stehst du bei jeder Aufnahme in deiner Marke, ohne darüber nachzudenken? Kippst du noch beim Wurf?</p>
<p><b>2. Griff:</b> Fühlt sich dein Griff bei jedem Dart gleich an? Hast du den Druck im Bereich 3 bis 4 halten können, auch gegen Ende?</p>
<p><b>3. Bewegung:</b> Bleibt dein Oberarm ruhig? Frierst du nach dem Wurf ein, und zeigen die Finger aufs Ziel?</p>
<p><b>4. Routine:</b> Läuft deine Routine bei jedem Dart ab, auch nach Fehlwürfen und beim dritten Dart?</p>
<p><b>5. Trefferbild:</b> Wie sieht deine typische Gruppe aus – eng, senkrecht, waagerecht oder verteilt? Und liegt ihr Schwerpunkt auf dem Ziel?</p>
<p>Bei jeder Frage mit einem klaren „Nein“ hast du eine Baustelle für die nächsten Wochen. Das ist nichts Schlimmes, sondern genau die Information, die du brauchst. Die Schwächen-Module in der App sind dafür gebaut: Wenn deine Werte auf ein bestimmtes Muster hinweisen, schlägt dir der Plan passende Übungen vor.</p>
<p>Und bei jeder Frage mit einem klaren „Ja“: Das hast du dir in zwanzig Tagen erarbeitet. Das bleibt.</p>` }
    ],
    fehler: [
      { bild: 'Du wärmst dich vor dem Test besonders lange auf und bist dann schon müde.', ursache: 'Der Wunsch, perfekt vorbereitet zu sein.', korrektur: 'Gleiches Aufwärmen wie an jedem Trainingstag – Vergleichbarkeit ist wichtiger als Perfektion.' },
      { bild: 'Nach einem schwachen Start beim Around the Clock wirst du hektisch.', ursache: 'Mitrechnen und Angst, den Meilenstein zu verfehlen.', korrektur: 'Nicht mitzählen, Dart für Dart; nach jeder Fehl-Aufnahme 3-R-Reset.' },
      { bild: 'Du willst einen schlechten Durchgang wiederholen.', ursache: 'Ehrgeiz – das Ergebnis soll die eigene Leistung „richtig“ zeigen.', korrektur: 'Ein Durchgang zählt. Ein ehrlicher Wert schickt dich in die passende Stufe.' },
      { bild: 'Der Einstufungstest in der App fällt schlechter aus als beim ersten Mal.', ursache: '10 Darts schwanken statistisch sehr stark.', korrektur: 'Auf die Meilensteine und Segment-Treffer schauen – sie sind viel aussagekräftiger.' },
      { bild: 'Unter Testdruck greifst du fester und wirfst schneller.', ursache: 'Normale Aktivierung, die ohne Gegenmittel in die Technik durchschlägt.', korrektur: 'Zwei Atem-Anker vor jeder Aufnahme, Griff kurz bewusst lockern, Routine vollständig.' }
    ],
    merke: ['Test = Training: gleiches Aufwärmen, gleiche Routine.', 'Jeder Dart zählt, ehrlich zählen.', 'Routine schlägt Nervosität.', 'Vergleiche dich nur mit deinem Tag 1.']
  },
  aufwaermen: { text: 'Lockern und Atem-Anker. Dann je 2 Aufnahmen auf Triple 20, Triple 19 und dein Test-Doppel, zum Schluss zwei Runden Box-Atmung. Nicht länger als an anderen Tagen.', minuten: 6 },
  drills: [
    { id: 't20-d1', titel: 'Meilenstein: Around the Clock', minuten: 14, prio: 1,
      wie: `<p>Around the Clock von <b>1 bis 20</b>, jedes Feld der Zahl zählt, weiter erst nach Treffer. Zähle alle Darts bis zum Treffer auf die 20. Ein Durchgang, keine Wiederholung.</p><p><b>Meilenstein der Stufe: höchstens 65 Darts.</b></p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–20' },
      ziel: { leicht: 80, normal: 65, schwer: 52 },
      tipp: 'Nicht mitzählen, sondern nur Striche machen. Wer mitzählt, wirft auf die Zahl im Kopf statt auf die Zahl am Board.',
      varianten: { leichter: 'Vor dem gezählten Durchgang einmal die Zahlen 1–10 locker als Probe werfen.', schwerer: 'Am Ende zusätzlich Single-Bull und Bull bis zum Treffer.' } },
    { id: 't20-d2', titel: 'Vergleich mit Tag 1', minuten: 12, prio: 2,
      wie: `<p>Derselbe Basis-Drill wie am ersten Tag: <b>15 Aufnahmen (45 Darts)</b> auf die 20 aus deiner Fußmarke, Zielpunkt Triple-Mitte. Zähle die Darts im 20er-Segment und vergleiche mit deinem Stand-Finder-Wert von Tag 1.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 13, normal: 18, schwer: 23 },
      tipp: 'Schau neben der Zahl auch auf die Form deiner Gruppen. Enger als an Tag 1? Das ist Fortschritt, auch wenn die Zahl nur wenig steigt.',
      varianten: { leichter: '10 Aufnahmen.', schwerer: 'Zusätzlich Triple-Treffer separat notieren.' } },
    { id: 't20-d3', titel: 'Doppel nach Wahl', minuten: 10, prio: 2,
      wie: `<p><b>21 Darts (7 Aufnahmen)</b> auf dein Lieblingsdoppel – am besten dasselbe wie im Einstufungstest. Volle Routine, 3-R-Reset nach jeder Aufnahme ohne Treffer. Zähle die Treffer.</p>`,
      eingabe: { typ: 'treffer', von: 21, label: 'Treffer auf dein Doppel (von 21 Darts)' },
      ziel: { leicht: 1, normal: 2, schwer: 3 },
      tipp: 'Ein Treffer ist für Stufe 1 ein gutes Ergebnis. Achte auf die Höhe: Landen die Fehlwürfe außen, stimmt die Richtung.',
      varianten: { leichter: 'Darts im Doppel oder knapp innen im äußeren Single-Feld zählen.', schwerer: '30 Darts statt 21, aber nur die ersten 21 werden eingetragen.' } },
    { id: 't20-d4', titel: 'Singles Training (63 Darts)', minuten: 12, prio: 3,
      wie: `<p>Wie an Tag 14: Zahlen 1 bis 20, dann Bull, auf jede Zahl genau <b>3 Darts</b>, es geht immer weiter. Wertung: Single = 1, Double = 2, Triple = 3, Single-Bull = 1, Bull = 2. Vergleiche mit deinem Wert von Tag 14.</p>`,
      eingabe: { typ: 'punkte', max: 186, label: 'Punkte aus 63 Darts (S=1, D=2, T=3)' },
      ziel: { leicht: 20, normal: 27, schwer: 35 },
      tipp: 'Zielpunkt ist das große Single-Feld. Ruhig bleiben bei Zahlen, die dir nicht liegen – jeder Treffer zählt gleich.',
      varianten: { leichter: 'Die Wertung bleibt, aber vor jeder Zahl ein Probedart, der nicht zählt.', schwerer: 'Rückwärts von 20 bis 1, dann Bull.' } },
    { id: 't20-d5', titel: 'Startroutine 15/15/15', minuten: 12, prio: 3,
      wie: `<p><b>15 Darts auf die D16</b>, <b>15 auf die D20</b>, <b>15 auf das Bull</b> (nur Bullseye zählt). Zähle alle Treffer und vergleiche mit Tag 17.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Treffer auf D16, D20 und Bull (von 45)' },
      ziel: { leicht: 1, normal: 2, schwer: 4 },
      tipp: 'Bleib bei jedem Ziel bei deiner Routine. Das Bull am Schluss ist oft das ruhigste Ziel – nutze es zum Durchatmen.',
      varianten: { leichter: 'Beim Bull zählt auch das Single-Bull.', schwerer: 'Gemischte Reihenfolge: In jeder Aufnahme je ein Dart auf D16, D20 und Bull.' } },
    { id: 't20-d6', titel: 'Bull-Test', minuten: 10, prio: 3,
      wie: `<p><b>30 Darts (10 Aufnahmen)</b> auf das Bull. Gezählt werden Darts in Bull <b>oder</b> Single-Bull. Der Bull-Test misst deine Gesamtstreuung sehr gut – vergleiche mit Tag 1.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in Bull oder Single-Bull (von 30)' },
      ziel: { leicht: 2, normal: 4, schwer: 6 },
      tipp: 'Notiere auch die Lage der Fehlwürfe. Liegt der Schwerpunkt jetzt mittiger als an Tag 1?',
      varianten: { leichter: 'Alle Darts innerhalb des Triple-Rings zählen.', schwerer: 'Nur das Bullseye (50) zählt.' } },
    { id: 't20-d7', titel: '60 Darts auf die 20 (1-2-3-Wertung)', minuten: 12, prio: 3,
      wie: `<p><b>60 Darts</b> auf die 20, Zielpunkt Triple-Mitte. Wertung: Single 20 = 1, Double 20 = 2, Triple 20 = 3, alles andere 0. Vergleiche mit deinem Wert von Tag 12.</p>`,
      eingabe: { typ: 'punkte', max: 180, label: 'Punkte aus 60 Darts (S=1, D=2, T=3)' },
      ziel: { leicht: 17, normal: 23, schwer: 29 },
      tipp: 'Strichliste mit drei Spalten – so siehst du auch, wie sich deine Höhenverteilung verändert hat.',
      varianten: { leichter: '45 Darts.', schwerer: 'Jeden Dart einfrieren und ohne Pause durchwerfen.' } }
  ],
  challenge: { id: 't20-c', titel: 'Meilenstein: 10 Aufnahmen auf die 20', minuten: 10,
    wie: `<p><b>10 Aufnahmen</b> auf die Triple 20, alle Punkte zählen, erst am Ende zusammenrechnen. Volle Routine bei jedem Dart.</p><p><b>Meilenstein der Stufe: mindestens 230 Punkte</b> (das entspricht einem Average von 23).</p>`,
    eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
    medaillen: { bronze: 230, silber: 280, gold: 340 } },
  reflexion: 'Welche drei Dinge waren heute besser als an Tag 1 – und welche eine Baustelle nimmst du mit in Stufe 2?',
  hausaufgabe: 'Schreib einen kurzen Rückblick auf die Stufe: deine Werte von Tag 1 und heute nebeneinander, dazu die fünf Fundament-Fragen aus der Vertiefung mit Ja oder Nein.'
}
];
