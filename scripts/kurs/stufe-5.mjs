// Darts-Akademie – Stufe 5 „Pro-Routine“, Tage 81–100 (Schema: docs/KURS-SPEC.md, Version 2/3)
// Notation in Checkout-Wegen: T = Triple, D = Doppel, Zahl allein = Single, 25 = Single-Bull, Bull = Bullseye (50).
// Kennzahlen im ganzen Kurs: 3-Dart-Average = Punkte : Darts × 3; Doppelquote = Doppel-Treffer : Darts auf ein Doppel × 100.

export const stufen = [
  {
    n: 5,
    name: 'Pro-Routine',
    ziel: 'Du trainierst wie ein ambitionierter Ligaspieler: in Blöcken, mit eigener Statistik, mit fester Einspiel- und Turnierroutine und mit einem Trainingsplan, der dich auch nach dem Kurs weiterbringt.',
    fuer: 'Für Spieler mit einem 3-Dart-Average von etwa 55–65, die Matchpraxis haben und Liga- oder Turnierniveau erreichen und dauerhaft halten wollen.',
    meilenstein: 'Drei Legs 501 (Double-Out) im Schnitt in höchstens 24 Darts – das entspricht einem 3-Dart-Average von gut 62 – und im Meilenstein-Doppeltest (40 Darts auf D20, D16, D10, D8 im Wechsel) eine Doppelquote von mindestens 25 % (10 Treffer).'
  }
];

export const tage = [
{
    tag: 81, stufe: 5, titel: 'Trainieren in Blöcken', fokus: 'scoring', minuten: 60, test: false,
    lektion: {
      html: `<p>Willkommen in der letzten Stufe der Akademie! Du spielst inzwischen Matches mit Plan, kennst deine Checkout-Wege und hast Werkzeuge gegen Druck. Was ambitionierte Ligaspieler von guten Hobbyspielern unterscheidet, ist ab jetzt vor allem eines: <b>wie</b> sie trainieren.</p>
<p>Viele Spieler werfen „ein paar Pfeile“ – mal auf die 20, mal ein Leg, mal auf ein Doppel. Das fühlt sich fleißig an, bringt aber wenig. Gutes Training hat drei Merkmale: ein <b>klares Ziel</b> für jede Übung, eine <b>sofortige Rückmeldung</b> (bei Darts: Zahlen) und eine <b>Schwierigkeit knapp über deinem Können</b>. Genau so ist diese Akademie gebaut – und genau so trainierst du ab jetzt auch selbst.</p>
<p>Das Grundgerüst einer starken Einheit sind <b>Blöcke</b>:</p>
<ol>
<li><b>Aufwärmen</b> (5–10 Minuten): Körper lockern, Rhythmus finden, noch nicht zählen.</li>
<li><b>Scoring-Block</b> (10–20 Minuten): T20, bei Blockade T19, mit Statistik.</li>
<li><b>Doppel-Block</b> (10–20 Minuten): feste Doppel-Rotation, Treffer zählen.</li>
<li><b>Checkout-Block</b> (10–15 Minuten): wechselnde Reste, echte Dart-Anzahl.</li>
<li><b>Match-Block</b> (10–20 Minuten): Legs mit allem, was dazugehört.</li>
</ol>
<p>Warum diese Trennung? Weil jeder Block eine eigene Fertigkeit trainiert und eine eigene Zahl liefert. Wenn du nach drei Wochen siehst, dass dein Scoring steigt, deine Doppelquote aber stagniert, weißt du genau, wo du ansetzen musst. Ohne Blöcke verschwimmt alles zu einem Gefühl – und Gefühle sind beim Darts notorisch unzuverlässig.</p>
<p>Die Tageszeit-Wahl der Akademie folgt derselben Logik: Der <b>Kern</b> eines Tages (Prio 1) ist immer der wichtigste Block. Wer mehr Zeit hat, ergänzt weitere Blöcke, aber das Thema bleibt gleich. So bist du auch an einem 15-Minuten-Tag auf dem richtigen Weg.</p>
<p>Zwei Grundsätze begleiten dich durch Stufe 5:</p>
<ul>
<li><b>Qualität vor Menge.</b> 45 konzentrierte Minuten bringen mehr als zwei Stunden nebenbei. Merkst du, dass deine Gruppe auseinanderfällt und du nur noch „durchwirfst“, ist eine Pause das bessere Training.</li>
<li><b>Schreib alles auf.</b> Datum, Block, Zahl – ein Heft oder eine Tabelle reicht. Diese Zahlen sind ab Tag 87 die Grundlage deiner persönlichen Analyse und an Tag 95 die Basis deines Trainingsplans.</li>
</ul>
<p>Heute spielst du deine erste vollständige Block-Einheit. Achte weniger auf die einzelnen Ergebnisse als darauf, wie sich die Blöcke anfühlen: Wo bist du wach, wo wirst du müde, wo lässt die Konzentration nach?</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Was gezieltes Üben ausmacht', html: `<p>Die Sportwissenschaft unterscheidet zwischen „Spielen“ und <b>gezieltem Üben</b> (im Englischen „deliberate practice“). Gemeint ist Training mit klarem Ziel, voller Konzentration, sofortiger Rückmeldung und wachsender Schwierigkeit. Spaß ist dabei nicht verboten – aber er ist nicht der Maßstab.</p>
<p>Für Darts gibt es dazu eine interessante Untersuchung: Duffy, Baluch und Ericsson befragten 2004 Profi- und Amateurspieler zu ihren Trainingsgewohnheiten. Die Stunden <b>gezielten Alleintrainings</b> hingen deutlich mit dem Average zusammen, die Stunden in Wettkämpfen dagegen kaum. Ehrlicherweise: Der Befund stammt aus einer Zusammenfassung, die Originalarbeit lag der Akademie nicht im Volltext vor. Die Richtung ist aber eindeutig und deckt sich mit der allgemeinen Lernforschung.</p>
<p>Was heißt das für dich? Ein Ligaabend mit sechs Legs ist wertvoll für Matchhärte, ersetzt aber kein strukturiertes Training. Umgekehrt gilt: Wer nur trainiert und nie unter echten Bedingungen spielt, lernt den Druck nicht kennen. Ideal ist beides – mit klarem Schwerpunkt auf gezieltem Üben.</p>
<p>Die vier Prüffragen für jeden Block lauten deshalb:</p>
<ul>
<li>Weiß ich vorher genau, was ich messe?</li>
<li>Bekomme ich nach jeder Aufnahme eine klare Rückmeldung?</li>
<li>Ist die Aufgabe so schwer, dass ich etwa jedes zweite Mal scheitere?</li>
<li>Bin ich mit dem Kopf voll dabei – oder werfe ich nur noch?</li>
</ul>
<p>Wenn du eine Frage mit Nein beantwortest, ändere den Block: Ziel schärfen, Zahl mitschreiben, Schwierigkeit anpassen oder Pause machen.</p>` },
        { titel: 'Verteilt statt geballt: warum Pausen zum Training gehören', html: `<p>Eine der stabilsten Erkenntnisse der Bewegungsforschung lautet: <b>Verteiltes Üben schlägt geballtes Üben.</b> Eine Meta-Analyse von Lee und Genovese (1988) fand, dass Üben ohne nennenswerte Pausen sowohl die Leistung im Training als auch das Behalten verschlechtert. Für Darts heißt das: Fünfmal pro Woche 45 Minuten sind wertvoller als einmal fünf Stunden am Sonntag.</p>
<p>Auch innerhalb einer Einheit helfen Pausen. Praktiker wie der Trainer Mikko Laiho empfehlen Einheiten von etwa 45 bis 55 Minuten oder zwei Blöcke à 20 bis 25 Minuten mit einigen Minuten Pause dazwischen. Das ist ein Erfahrungswert, kein Studienergebnis, aber er passt gut zur Lernforschung.</p>
<p>Ein weiterer Hinweis kommt aus einer kleinen Pilotstudie mit Profispielern (Walsh und Kollegen, 2011): Ausgerechnet ein Daumenmuskel, der am Loslassen beteiligt ist, zeigte im Verlauf Ermüdungszeichen, und das hing mit dem Score zusammen. Die Stichprobe war klein, die Botschaft trotzdem nützlich: Müdigkeit zeigt sich zuerst im Release, nicht in den großen Muskeln.</p>
<p>Praktisch bedeutet das für deine Block-Einheiten:</p>
<ul>
<li>Nach jedem Block eine bis drei Minuten weg vom Board: trinken, Schultern lockern, Ergebnis notieren.</li>
<li>Ab etwa 45 Minuten bewusst eine längere Pause einplanen.</li>
<li>Wenn die Gruppe gegen Ende deutlich breiter wird, ist das kein Signal zum Durchbeißen, sondern zum Aufhören. Müde Wiederholungen prägen genau die Fehler ein, die du loswerden willst.</li>
</ul>` },
        { titel: 'Geblockt, seriell, zufällig: die richtige Mischung für Stufe 5', html: `<p>In Stufe 1 und 2 hast du viel <b>geblockt</b> trainiert: 30 Darts auf dasselbe Ziel, immer wieder. Das ist am Anfang richtig, weil die Grundbewegung stabil werden muss. Die Lernforschung kennt aber den sogenannten <b>Kontextinterferenz-Effekt</b>: Geblocktes Üben bringt schnelle Fortschritte im Training, gemischtes oder zufälliges Üben führt dagegen oft zu besserem Behalten und zu besserer Übertragung auf neue Situationen.</p>
<p>Ganz eindeutig ist die Lage im Sport nicht. Eine Studie mit Ballwürfen auf ein Wandziel (Caballero und Kollegen, 2024) fand zum Beispiel, dass <b>wenig</b> Variabilität – Ziele nahe am Hauptziel – am besten funktionierte, sehr viel Wechsel dagegen nicht. Die Unterschiede waren allerdings nicht signifikant. Die vernünftige Schlussfolgerung: Abwechslung ja, aber mit Bezug zum Spiel.</p>
<p>Für deine Blöcke heißt das:</p>
<ul>
<li><b>Scoring-Block:</b> überwiegend T20, mit gelegentlichem Wechsel auf T19 oder T18 – so, wie es im Match passiert.</li>
<li><b>Doppel-Block:</b> nicht 60 Darts auf ein Doppel, sondern Rotationen und Halbierungsfolgen.</li>
<li><b>Checkout-Block:</b> zufällige Reste statt immer derselben Lieblingszahlen.</li>
<li><b>Match-Block:</b> komplett spielnah, mit Anwurf, Rechnen und Entscheidungen.</li>
</ul>
<p>Ein wichtiger Nebeneffekt: Gemischtes Training <b>fühlt sich schlechter an</b>, weil du öfter danebenwirfst. Lass dich davon nicht täuschen. Gerade das ist oft das Zeichen, dass du etwas lernst, das im Match trägt.</p>` },
        { titel: 'Dein Trainingsprotokoll: so schreibst du richtig mit', html: `<p>Ab heute führst du ein festes Protokoll. Das muss nicht kompliziert sein. Eine Tabelle auf Papier oder im Handy mit diesen Spalten genügt:</p>
<ul>
<li><b>Datum und Uhrzeit</b> – manche Spieler sind morgens deutlich schwächer als abends.</li>
<li><b>Block und Übung</b> – zum Beispiel „Scoring, 15 Aufnahmen T20“.</li>
<li><b>Ergebnis</b> – die eine Zahl, die die Übung liefert.</li>
<li><b>Bedingungen</b> – müde, nach der Arbeit, neues Material, laute Umgebung.</li>
<li><b>Ein Satz Beobachtung</b> – „tief links, sobald ich schneller werde“.</li>
</ul>
<p>Die letzte Spalte ist die wertvollste. Zahlen zeigen dir, <b>dass</b> etwas passiert, die Beobachtung zeigt dir, <b>warum</b>. Nach einigen Wochen erkennst du Muster, die dir kein Trainer von außen so genau sagen könnte.</p>
<p>Zwei Regeln machen dein Protokoll aussagekräftig. Erstens: <b>Gleiche Übungen unter gleichen Bedingungen.</b> Ein Scoring-Block nach 40 Minuten Training ist nicht mit einem nach fünf Minuten vergleichbar. Zweitens: <b>Nichts schönen.</b> Ein schlechter Tag gehört genauso ins Protokoll wie ein Rekord. Wer nur gute Tage notiert, belügt seine eigene Statistik.</p>
<p>Einmal pro Woche schaust du zurück: Welche Zahl ist gestiegen, welche gefallen, welche bleibt hartnäckig gleich? Daraus leitest du die Gewichtung der nächsten Woche ab. Genau diesen Kreislauf – testen, gezielt trainieren, wieder testen – nutzt zum Beispiel auch der Trainingsplan des früheren Profis Anton Pein.</p>` },
        { titel: 'Profi-Wissen: Es gibt nicht die eine Profi-Routine', html: `<p>Wer nach „So trainieren Profis“ sucht, findet viele Geschichten und wenig Belastbares. Der ehemalige PDC-Profi Paul Nicholson hat in einer Kolumne beschrieben, wie unterschiedlich Spitzenspieler üben: Manche trainieren kaum allein, andere verbringen mehrere Stunden täglich am Board. Eine Norm, die du kopieren müsstest, gibt es nicht.</p>
<p>Was sich in seriösen Quellen dagegen wiederholt, sind ein paar Grundsätze:</p>
<ul>
<li><b>Fokussiert statt lange.</b> Nicholson rät zu 45 bis 60 Minuten mit voller Konzentration statt planlosem Dauerwerfen.</li>
<li><b>Mit Absicht auf konkrete Ziele.</b> Nicht „ein bisschen werfen“, sondern T8, D10, T20 oder Bull – jedes Ziel mit einem Grund.</li>
<li><b>Doppel haben Vorrang.</b> Stephen Bunting betont, dass Scoring ohne Doppel wertlos ist. Von Simon Whitlock wird berichtet, dass er den Großteil seiner Trainingszeit auf Doppel verwendet haben soll.</li>
<li><b>Der Average ist ein Nebenprodukt.</b> Wer im Training nur auf den Schnitt schaut, verkrampft eher, als dass er besser wird.</li>
</ul>
<p>Die wichtigste Lehre daraus: Deine Routine muss zu <b>deinem</b> Leben passen. Ein Plan mit vier Einheiten à 45 Minuten, den du drei Monate durchhältst, schlägt jeden Profi-Plan, den du nach zwei Wochen aufgibst. Genau deshalb kannst du in der Akademie dein Tagesziel frei wählen – und genau deshalb bauen wir an Tag 95 einen Plan, der zu deinem Alltag passt.</p>` }
      ],
      fehler: [
        { bild: 'Die Einheit zerfasert: nach zehn Minuten wirfst du „mal hier, mal da“', ursache: 'Kein fester Ablauf, kein Ziel pro Block.', korrektur: 'Schreib die Blöcke vor dem Training auf einen Zettel und hake sie ab. Erst wenn ein Block fertig ist, kommt der nächste.' },
        { bild: 'Der letzte Block ist immer deutlich schlechter als der erste', ursache: 'Ermüdung oder nachlassende Konzentration, oft ohne Pausen.', korrektur: 'Nach jedem Block 1–3 Minuten Pause. Teste in den nächsten Tagen, die Reihenfolge der Blöcke zu tauschen.' },
        { bild: 'Du hörst einen Block auf, sobald er schlecht läuft', ursache: 'Ergebnisdruck im Training – du willst nur gute Zahlen sehen.', korrektur: 'Ein Block hat eine feste Länge. Schlechte Werte sind Informationen, keine Niederlage.' },
        { bild: 'Du trainierst nur, was du ohnehin gut kannst', ursache: 'Erfolgserlebnisse fühlen sich gut an, Schwächen nicht.', korrektur: 'Gib deiner schwächsten Zahl mindestens einen eigenen Block pro Einheit.' }
      ],
      merke: [
        'Ziel, Rückmeldung, Schwierigkeit knapp über deinem Niveau.',
        'Jeder Block trainiert eine Fertigkeit und liefert eine Zahl.',
        'Pausen sind Training – müde Wiederholungen nicht.',
        'Alles aufschreiben, auch die schlechten Tage.'
      ]
    },
    aufwaermen: { text: '2 Minuten Schulterkreisen, Handgelenke lockern, Finger öffnen und schließen. Dann 3 Aufnahmen locker auf die große 20 ohne Zählen und 3 Aufnahmen auf die T20 mit voller Routine.', minuten: 6 },
    drills: [
      {
        id: 't81-d1', titel: 'Scoring-Block: 15 Aufnahmen', minuten: 10, prio: 1,
        wie: `<p>Wirf 15 Aufnahmen (45 Darts) auf die T20. Steckt ein Pfeil so, dass er das Triple verdeckt, darfst du mit den restlichen Darts dieser Aufnahme auf die T19 wechseln.</p>
<p>Notiere jede Aufnahme einzeln. Teile am Ende die Summe durch 15 und runde auf eine ganze Zahl. Das ist dein Scoring-Wert pro Aufnahme – trag ihn ein.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'Punkte pro Aufnahme im Schnitt (15 Aufnahmen)' },
        ziel: { leicht: 58, normal: 66, schwer: 74 },
        tipp: 'Schwanken die Aufnahmen stark (z. B. 26, 100, 41, 85), fehlt meist ein gleichmäßiges Tempo: Lass zwischen den Aufnahmen immer gleich viel Zeit vergehen.',
        varianten: { leichter: 'Nur 10 Aufnahmen und Ausweichen auf die T19 jederzeit erlaubt.', schwerer: 'Kein Ausweichen erlaubt – auch blockierte Darts gehen auf die T20.' }
      },
      {
        id: 't81-d2', titel: 'Doppel-Block: Rotation D20 – D16 – D8', minuten: 10, prio: 2,
        wie: `<p>Wirf 15 Runden auf die Rotation D20, D16, D8: pro Runde ein Dart auf jedes der drei Doppel, also 45 Darts. Zähle alle Doppel-Treffer.</p>
<p>Vor jedem Dart: Blick auf den Draht des Doppels, ausatmen, werfen. Kein Nachkorrigieren nach einem knappen Fehlwurf.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer (von 45 Darts)' },
        ziel: { leicht: 7, normal: 9, schwer: 12 },
        tipp: 'Ist die D8 deutlich schwächer als die D20, liegt es oft an der Richtung: Die D20 liegt waagerecht (Höhe entscheidet), die D8 fast senkrecht (seitliche Genauigkeit entscheidet).',
        varianten: { leichter: 'Nur D20 und D16 im Wechsel.', schwerer: 'Rotation D20, D16, D8, D10 – und D12 als fünftes Doppel.' }
      },
      {
        id: 't81-d3', titel: 'Checkout-Block: 80 plus', minuten: 12, prio: 2,
        wie: `<p>Start bei 80 Rest. Du hast 3 Darts zum Auschecken (Double-Out). Gecheckt? Dann geht es 10 höher (90, 100 …). Nicht gecheckt? Dann eins tiefer (79, 78 …). Über 170 geht es nicht hinaus.</p>
<p>Spiele 20 Versuche. Trag die <b>höchste Zahl</b> ein, die du in diesen 20 Versuchen gecheckt hast. Hast du gar nichts gecheckt, trag 0 ein.</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchster gecheckter Rest (20 Versuche)' },
        ziel: { leicht: 80, normal: 100, schwer: 120 },
        tipp: 'Wenn du bei 79 oder 77 hängen bleibst, prüfe deine Wege: 79 = T19 D11 oder T13 D20, 77 = T19 D10 – feste Wege sparen Kopf.',
        varianten: { leichter: 'Start bei 60 statt 80.', schwerer: 'Fehlversuch bedeutet zurück auf 80.' }
      },
      {
        id: 't81-d4', titel: 'Match-Block: 3 Legs 501', minuten: 15, prio: 2,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out und voller Routine vor jeder Aufnahme. Zähle pro Leg die Darts bis zum Check (Bust-Aufnahmen zählen mit 3 Darts).</p>
<p>Trag den Durchschnitt der Darts pro Leg ein, aufgerundet auf eine ganze Zahl.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (3 Legs)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Wenn du im Leg gut scorest, aber nach 100 Rest viele Aufnahmen brauchst, ist das Finish dein Engpass – genau das misst du an Tag 87 genauer.',
        varianten: { leichter: 'Spiele 301 statt 501.', schwerer: 'Jedes Leg, das länger als 27 Darts dauert, wird wiederholt (höchstens zwei Wiederholungen).' }
      },
      {
        id: 't81-d5', titel: 'Wechselblock T20 – T19 – T18', minuten: 12, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen. In jeder Aufnahme geht Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf die T18. Zähle alle Triple-Treffer (60 Darts).</p>
<p>Der Wechsel zwingt dich, für jeden Dart neu zu zielen – wie im Match, wenn die T20 blockiert ist.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Triple-Treffer (von 60 Darts)' },
        ziel: { leicht: 6, normal: 9, schwer: 12 },
        tipp: 'Landet der Dart auf der T19 oft links in der 7 oder rechts in der 3, verschiebst du beim Wechsel den Stand mit – die Füße bleiben, nur der Oberkörper dreht minimal.',
        varianten: { leichter: 'Nur T20 und T19 im Wechsel.', schwerer: 'Reihenfolge T20, T18, T19 – die Sprünge werden größer.' }
      },
      {
        id: 't81-d6', titel: 'Zeit-Doppel D16', minuten: 10, prio: 3,
        wie: `<p>Wirf 18 Aufnahmen (54 Darts) nur auf die D16. Zähle die Treffer.</p>
<p>Notiere zusätzlich in deiner Liste, ob die Fehlwürfe eher innen (Single 16), außen (Aus) oder seitlich (D8 oder D7) lagen.</p>`,
        eingabe: { typ: 'treffer', von: 54, label: 'Treffer auf D16 (von 54 Darts)' },
        ziel: { leicht: 8, normal: 11, schwer: 14 },
        tipp: 'Liegen die meisten Fehlwürfe innen im Single, zielst du zu vorsichtig – wähle als Zielpunkt die Mitte des Doppelfelds, nicht den inneren Draht.',
        varianten: { leichter: 'Nur 36 Darts.', schwerer: 'Nach zwei Fehlwürfen in Folge wird der nächste Treffer nicht gezählt.' }
      },
      {
        id: 't81-d7', titel: 'Bull-Block: 45 Darts', minuten: 8, prio: 3,
        wie: `<p>Wirf 15 Aufnahmen (45 Darts) auf das Bull. Gezählt wird nur das Bullseye (50), nicht die 25.</p>
<p>Das Bull ist ein reiner Präzisionstest: Es verzeiht keinen Fehler in Höhe oder Seite und zeigt deine Gesamtstreuung sehr ehrlich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Bullseye-Treffer (von 45 Darts)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Liegen die Darts in einer senkrechten Linie über und unter dem Bull, stimmt die Richtung, aber das Tempo schwankt – achte auf einen gleich langen Rückschwung.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer (zwei 25er = ein Treffer).', schwerer: 'Eine Aufnahme ohne 25 oder 50 setzt deinen Zähler auf 0.' }
      }
    ],
    challenge: {
      id: 't81-c', titel: 'Block-Zweikampf', minuten: 12,
      wie: `<p>Zwei Blöcke, eine Wertung: Wirf zuerst 10 Aufnahmen auf die T20 und notiere die Punkte. Danach 30 Darts auf die Rotation D20, D16, D8 (10 Runden). Jeder Doppel-Treffer bringt 25 Bonuspunkte.</p>
<p>Trag die Summe ein: Scoring-Punkte plus 25 × Doppel-Treffer.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 25 × Doppel-Treffer' },
      medaillen: { bronze: 750, silber: 870, gold: 1000 }
    },
    reflexion: 'Welcher Block hat sich heute am produktivsten angefühlt – und in welchem hast du gemerkt, dass deine Konzentration nachlässt?',
    hausaufgabe: 'Lege dein Trainingsprotokoll an (Heft oder Tabelle) mit den Spalten Datum, Block, Übung, Ergebnis, Bedingungen, Beobachtung – und trag die Zahlen von heute nach.'
  },
{
    tag: 82, stufe: 5, titel: 'Scoring-Block mit Statistik', fokus: 'scoring', minuten: 50, test: false,
    lektion: {
      html: `<p>Auf Liganiveau reicht es nicht mehr, „gut“ zu scoren. Du willst wissen, <b>wie</b> gut – und vor allem: wie <b>konstant</b>. Deshalb bekommt dein Scoring-Block ab heute eine feste Statistik, ähnlich wie sie bei Turnieren erhoben wird.</p>
<p>Die wichtigsten Kennzahlen:</p>
<ul>
<li><b>Punkte pro Aufnahme</b>: Summe geteilt durch Zahl der Aufnahmen. Im reinen Scoring-Block entspricht das grob deinem First-9-Average.</li>
<li><b>100+</b>: Aufnahmen mit mindestens 100 Punkten. Dafür reicht ein Triple: T20, 20, 20 ergibt genau 100.</li>
<li><b>140+</b>: Hier brauchst du zwei Triple, zum Beispiel T20, T20, 20.</li>
<li><b>180</b>: drei Triple 20. Schön, aber keine Kennzahl, auf die du dein Training ausrichten solltest.</li>
<li><b>Löcher unter 41</b>: die schwachen Aufnahmen. Sie kosten dich oft mehr als eine fehlende 140.</li>
</ul>
<p>Der letzte Punkt wird fast immer unterschätzt. Zwei Spieler mit gleichem Durchschnitt können völlig verschieden spielen: Der eine wirft viele 140er und viele Löcher, der andere kaum Höhepunkte, aber fast nie unter 45. Im Match ist der zweite oft unangenehmer, weil er dem Gegner nie eine Pause gönnt. <b>Konstanz schlägt Spitzen.</b></p>
<p>So arbeitest du mit den Zahlen: Teile deinen Scoring-Block in <b>drei gleich lange Abschnitte</b> und vergleiche sie. Fällt der dritte deutlich ab, ist Konzentration oder Kraft der begrenzende Faktor, nicht die Technik. Sind alle drei gleich, aber zu niedrig, liegt die Reserve in Gruppierung und Zielpunkt. Steigt der Wert von Abschnitt zu Abschnitt, brauchst du ein längeres Aufwärmen.</p>
<p>Zur Einordnung: Selbst die besten Spieler der Welt treffen die T20 nur mit rund 40 % ihrer Darts – das zeigt eine Auswertung von über 100.000 Würfen der Top 16 aus dem Jahr 2019. Ein Average von 100 gilt als Weltklasse. Für dich als Ligaspieler sind 65 bis 80 Punkte pro Aufnahme im Scoring-Block ein starker Bereich. Wichtiger als jede Vergleichszahl ist aber deine eigene Kurve: Steigt sie über Wochen, machst du alles richtig.</p>
<p>Heute sammelst du die ersten Werte für diese Kurve. Schreib nach jeder Aufnahme nur die Zahl auf und rechne erst am Ende des Blocks. So bleibst du im Wurfrhythmus und denkst über das nächste Ziel nach, nicht über die Summe.</p>`,
      vertiefung: [
        { titel: 'Statistik: Was deine T20-Quote über deinen Average verrät', html: `<p>Zwischen der Trefferquote auf die T20 und dem Scoring-Average gibt es einen ziemlich stabilen Zusammenhang. Ein Rechenmodell, das für diese Akademie mit einer Standardscheibe und normal verteilter Streuung erstellt wurde, ergibt eine einfache Faustformel:</p>
<p><b>Scoring-Average ≈ 38 + 1,75 × T20-Quote in Prozent.</b></p>
<p>Wer 10 % seiner Darts in die T20 bringt, landet damit bei etwa 55 Punkten pro Aufnahme, bei 20 % sind es rund 73, bei 30 % rund 90. Jeder Prozentpunkt mehr auf dem Triple bringt also knapp zwei Punkte Average. Wichtig: Das ist ein <b>Modell</b>, kein Messwert. Echte Spieler streuen in der Höhe oft stärker als zur Seite, und dann weicht die Rechnung ab.</p>
<p>Belegte Profiwerte gibt es auch: In der erwähnten Auswertung der Top 16 von 2019 lag die T20-Quote bei 41,2 %, die T19 bei 41,7 %, die T18 bei 36,9 % und die T17 bei 33,5 %. Spannend: Die T19 war im Schnitt nicht schlechter als die T20.</p>
<p>Was heißt das für dich? Wenn du deine T20-Treffer pro Block zählst, kannst du dein Potenzial grob abschätzen. Liegt dein tatsächlicher Scoring-Wert deutlich <b>unter</b> dem, was die Formel erwartet, verlierst du Punkte in den Nachbarfeldern 1 und 5. Dann lohnt sich Gruppierungsarbeit mehr als Triple-Jagd. Liegt er darüber, ist deine Gruppe eng und du triffst die Single 20 sehr sicher – dann bringt dir jedes zusätzliche Triple viel.</p>` },
        { titel: 'Wohin zielen? T20, T19 und deine Streuung', html: `<p>Mathematiker haben untersucht, welcher Zielpunkt bei welcher Streuung die meisten Punkte bringt. Das Ergebnis einer bekannten Arbeit von Tibshirani, Price und Taylor: Die Mitte der T20 ist nur dann der beste Zielpunkt, wenn deine Streuung klein genug ist – im Modell bis etwa 16 Millimeter. Wird sie größer, rückt der optimale Punkt in Richtung T19.</p>
<p>Der Grund liegt in den Nachbarn. Die 20 liegt zwischen der 1 und der 5 – ein seitlicher Fehlwurf kostet dich 15 bis 19 Punkte gegenüber der Single 20. Die 19 liegt zwischen der 7 und der 3. Ein Fehlwurf dort ist weniger teuer, und auch die übernächsten Felder 16 und 17 sind noch ordentliche Zahlen.</p>
<p>Für dich als Spieler in Stufe 5 gilt trotzdem: <b>Die T20 bleibt dein Hauptziel.</b> Deine Streuung liegt auf diesem Niveau in einem Bereich, in dem der Unterschied klein ist, und ein festes Hauptziel hat einen großen Lernvorteil. Die T19 ist dein bewusster Plan B.</p>
<p>Wann wechselst du?</p>
<ul>
<li><b>Bei Blockade:</b> Stecken ein oder zwei Pfeile so, dass sie das Triple verdecken.</li>
<li><b>Bei einem schlechten Tag auf der 20:</b> Wenn drei, vier Aufnahmen in Folge seitlich wegdriften, kann ein Wechsel den Kopf befreien.</li>
<li><b>Beim Stellen:</b> Wenn eine T19 einen besseren Rest lässt als eine T20.</li>
</ul>
<p>Der Profi Stephen Bunting rät bei verdecktem Feld übrigens, etwas kräftiger zu werfen oder bewusst um den Blocker herum zu spielen. Probier beides im Blocker-Drill aus.</p>` },
        { titel: 'Konstanz schlägt Spitzen: die Löcher-Rechnung', html: `<p>Stell dir zwei Spieler vor, die beide im Schnitt 66 Punkte pro Aufnahme werfen. Spieler A wirft zwei Aufnahmen mit 140 und zwei mit 26 – das ergibt 332 in vier Aufnahmen, im Schnitt 83. Die restlichen Aufnahmen liegen um 60. Spieler B wirft fast nur Aufnahmen zwischen 55 und 85.</p>
<p>Auf dem Papier sind beide gleich gut. Im Leg sieht es anders aus. Nach einer 26 steht Spieler A plötzlich unter Druck, weil der Gegner davonzieht. Er versucht, mit der nächsten Aufnahme alles zurückzuholen – und wird hektisch. Spieler B dagegen gibt dem Gegner nie das Gefühl, durchatmen zu können.</p>
<p>Es gibt eine bekannte Übung des Profis Raymond Smith, die genau das misst: Wie viele Aufnahmen <b>in Folge</b> schaffst du mit mindestens 60 Punkten? Smith ordnet grob ein: Fünf in Folge entsprechen etwa Kneipenniveau, zehn einem soliden Ligaspieler, fünfzehn einem Auswahlspieler. Das sind Erfahrungswerte eines Profis, keine gemessenen Normen – aber sie geben dir ein gutes Gefühl für die Größenordnung.</p>
<p>Warum ist die 60 so wichtig? Weil drei Singles auf der 20 genau 60 ergeben. Wer die 60 nicht schafft, hat mindestens einen Pfeil außerhalb des 20er-Segments untergebracht – und das ist fast immer ein Gruppierungsproblem, kein Triple-Problem. Die Löcher-Rechnung zeigt dir also, ob deine Basis trägt.</p>` },
        { titel: 'Selbstanalyse: drei Abschnitte, drei Diagnosen', html: `<p>Teile jeden längeren Scoring-Block in drei gleich große Abschnitte. Das kostet keine Zeit, liefert aber erstaunlich viel Information. Diese vier Muster kommen am häufigsten vor:</p>
<ul>
<li><b>Langsam besser (z. B. 58 – 66 – 70):</b> Du brauchst Anlaufzeit. Verlängere dein Aufwärmen oder baue einen kurzen Scoring-Teil ins Aufwärmen ein. Im Match ist das gefährlich, weil das erste Leg oft schon entscheidet.</li>
<li><b>Gleichmäßig (z. B. 66 – 65 – 67):</b> Ideal. Deine Reserve liegt in der Technik – also Gruppierung, Zielpunkt, Release.</li>
<li><b>Abfallend (z. B. 70 – 64 – 55):</b> Konzentration oder Kraft lassen nach. Lockerer greifen, kurze Pausen, Routine bewusst durchziehen.</li>
<li><b>Ausreißer in der Mitte:</b> Oft ein äußerer Grund – Ablenkung, Ärger über eine schlechte Aufnahme. Hier hilft dein Reset aus Stufe 4.</li>
</ul>
<p>Notiere dir das Muster jeden Tag im Protokoll. Ein einzelner Tag sagt wenig, aber nach zwei Wochen erkennst du deinen Typ. Genau diese Information nutzt du an Tag 95, wenn du entscheidest, wie lang dein Aufwärmen sein muss und wie viele Pausen deine Einheiten brauchen.</p>
<p>Ein Tipp für das Mitschreiben: Notiere nach jeder Aufnahme nur die Zahl, rechne erst am Ende. Wer während des Blocks Summen bildet, verlässt den Wurfrhythmus und denkt über Ergebnisse statt über das nächste Ziel nach.</p>` },
        { titel: 'Übungs-Hintergrund: 100 Darts auf die 20 als Wochen-Benchmark', html: `<p>Die Übung „100 Darts auf die 20“ mit der Wertung Single = 1, Doppel = 2, Triple = 3 ist in vielen Trainingsratgebern zu finden. Sie hat drei Vorteile, die sie zum idealen Wochen-Benchmark machen: Sie ist schnell erklärt, braucht keine Rechnerei während des Werfens und liefert eine einzige, gut vergleichbare Zahl.</p>
<p>Zur Einordnung nennen Ratgeber für Einsteiger etwa 70 bis 80 Punkte als realistisches Startziel und rund 120 als hohe Hürde für langjährige Freizeitspieler. Für Stufe 5 setzt die Akademie 130 als Normalziel und 145 als „schwer“. Diese oberen Werte sind Kurs-Richtwerte, abgeleitet aus dem Streumodell – keine gemessene Norm.</p>
<p>Interessant ist die Aufteilung der Punkte. Notiere bei Gelegenheit getrennt, wie viele Singles, Doppel und Triple du hattest. Viele Singles, wenig Triple: Deine Gruppe ist gut, du brauchst mehr Präzision in der Höhe. Viele Triple, aber auch viele Nullen: Du triffst das Ziel oft, streust aber zur Seite in die 1 und die 5. Das sind zwei völlig unterschiedliche Baustellen, die dieselbe Gesamtzahl ergeben können.</p>
<p>Wiederhole den Test immer unter gleichen Bedingungen – zum Beispiel jeden Sonntag direkt nach dem Aufwärmen. Nur dann ist die Kurve in deinem Protokoll ehrlich.</p>` }
      ],
      fehler: [
        { bild: 'Nach einer 140 folgt fast immer eine schwache Aufnahme', ursache: 'Euphorie: Du wirfst nach dem Erfolg schneller und mit weniger Routine.', korrektur: 'Gleiche Routine nach jeder Aufnahme – egal ob 26 oder 140. Ein bewusster Ausatmer vor dem ersten Dart.' },
        { bild: 'Viele Pfeile in der 1, kaum in der 5', ursache: 'Häufig ein Ellenbogen, der nach außen ausbricht (Rechtshänder; bei Linkshändern spiegelt sich das Bild).', korrektur: 'Ausrichtung prüfen: Steht dein Fuß so, dass der Arm natürlich auf der Linie zur 20 schwingt? Ellenbogen im Spiegel kontrollieren.' },
        { bild: 'Viele Pfeile in der 5, kaum in der 1', ursache: 'Oft dreht der Oberkörper beim Wurf mit (Rechtshänder).', korrektur: 'Mehr Gewicht auf den vorderen Fuß, Rumpf ruhig halten, Fuß in die Markierung.' },
        { bild: 'Der dritte Dart ist der schwächste der Aufnahme', ursache: 'Die freie Hand ist leer und der Körper verändert sich minimal – oder Ungeduld.', korrektur: 'Halte die freie Hand immer gleich, zum Beispiel locker vor dem Körper. Der dritte Dart bekommt dieselbe Routine wie der erste.' }
      ],
      merke: [
        'Konstanz schlägt Spitzen – zähle auch die Löcher.',
        'Drei Abschnitte vergleichen: Wo fällt dein Block ab?',
        '100 = T20, 20, 20. 140 = T20, T20, 20.',
        'T20 bleibt Hauptziel, T19 ist der bewusste Plan B.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation (Schultern, Handgelenke, Finger), dann 4 Aufnahmen locker auf die große 20 und 2 Aufnahmen auf die T20 ohne Zählen.', minuten: 6 },
    drills: [
      {
        id: 't82-d1', titel: '100er-Zähler', minuten: 12, prio: 1,
        wie: `<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Führe eine Strichliste mit vier Spalten: 100+, 140+, 180, unter 41.</p>
<p>Trag die Zahl deiner Aufnahmen mit <b>100 oder mehr</b> ein – 140er und 180er zählen dabei mit.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 100+ (von 20)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: 'Kommen deine 100er fast nur mit dem ersten Dart als Triple zustande, verlierst du bei Dart 2 und 3 die Spannung – gib jedem Dart denselben Zielpunkt und dieselbe Ruhe.',
        varianten: { leichter: 'Zähle Aufnahmen mit 81 oder mehr.', schwerer: 'Zähle nur Aufnahmen mit 100+, bei denen kein Pfeil außerhalb des 20er-Segments liegt.' }
      },
      {
        id: 't82-d2', titel: 'Löcher stopfen', minuten: 12, prio: 2,
        wie: `<p>Wirf 20 Aufnahmen auf die T20. Diesmal zählt nicht die große Aufnahme: Zähle alle Aufnahmen mit <b>45 oder mehr</b> Punkten.</p>
<p>Dein Ziel ist, keine Ausreißer nach unten zuzulassen. Wenn zwei Pfeile gut liegen, wirf den dritten bewusst ruhig – kein „Jetzt noch die 140“-Wurf.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 45+ (von 20)' },
        ziel: { leicht: 14, normal: 16, schwer: 18 },
        tipp: 'Ruiniert fast immer derselbe Dart die Aufnahme (z. B. der dritte in der 1), notiere die Position im Protokoll – das ist ein Muster, kein Zufall.',
        varianten: { leichter: 'Zähle Aufnahmen mit 41 oder mehr.', schwerer: 'Zähle Aufnahmen mit 55 oder mehr.' }
      },
      {
        id: 't82-d3', titel: 'Konstanz-60er in Folge', minuten: 15, prio: 2,
        wie: `<p>Wirf 25 Aufnahmen auf die T20. Jede Aufnahme mit mindestens 60 Punkten verlängert deine Serie. Eine Aufnahme unter 60 beendet sie – du startest bei 0.</p>
<p>Trag die <b>längste Serie</b> ein, die dir in den 25 Aufnahmen gelungen ist.</p>`,
        eingabe: { typ: 'punkte', max: 25, label: 'Längste Serie mit 60+ (Aufnahmen in Folge)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: 'Bricht die Serie oft kurz vor deinem Rekord, beginnst du zu zählen statt zu werfen – richte den Blick auf den Zielpunkt, nicht auf die Strichliste.',
        varianten: { leichter: 'Die Serie läuft mit 50+ weiter.', schwerer: 'Die Serie läuft nur mit 70+ weiter.' }
      },
      {
        id: 't82-d4', titel: '100 Darts auf die 20 – gewichtet', minuten: 18, prio: 3,
        wie: `<p>Wirf 100 Darts (33 Aufnahmen plus 1 Dart) auf die T20. Wertung: Single 20 = 1 Punkt, Doppel 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere 0.</p>
<p>Trag die Gesamtpunkte ein. Diese Übung eignet sich hervorragend als Wochen-Benchmark.</p>`,
        eingabe: { typ: 'punkte', max: 300, label: 'Punkte (100 Darts, S/D/T = 1/2/3)' },
        ziel: { leicht: 115, normal: 130, schwer: 145 },
        tipp: 'Sinkt die Zahl der Treffer im 20er-Segment in den letzten 30 Darts, ist das ein Ermüdungszeichen – lockerer greifen hilft mehr als fester.',
        varianten: { leichter: 'Nur 60 Darts, Ziel anteilig (leicht 70, normal 78, schwer 87).', schwerer: 'Die Single 20 zählt nur, wenn der Dart im inneren Single-Feld (zwischen Bull und Triple) steckt.' }
      },
      {
        id: 't82-d5', titel: 'High-Score-Duell 80+', minuten: 10, prio: 3,
        wie: `<p>Du spielst gegen einen unsichtbaren Gegner. Jede Aufnahme auf die T20 mit <b>80 oder mehr</b> Punkten bringt dir einen Punkt, jede Aufnahme darunter bringt dem Gegner einen Punkt. Wer zuerst 10 Punkte hat, gewinnt.</p>
<p>Trag deine Punkte bei Spielende ein (10 = gewonnen).</p>`,
        eingabe: { typ: 'punkte', max: 10, label: 'Deine Punkte bei Spielende (max. 10)' },
        ziel: { leicht: 7, normal: 9, schwer: 10 },
        tipp: 'Gewinnst du locker, erhöhe beim nächsten Mal auf 100+. Die Schwelle ist richtig, wenn du ungefähr 6 von 10 Duellen gewinnst.',
        varianten: { leichter: 'Schwelle 60+.', schwerer: 'Schwelle 100+.' }
      },
      {
        id: 't82-d6', titel: 'Die großen Triple', minuten: 8, prio: 3,
        wie: `<p>Wirf je 9 Darts (3 Aufnahmen) auf T20, T19, T18 und T17 – insgesamt 36 Darts. Zähle die Triple-Treffer.</p>
<p>Notiere dir, welches Triple dir am leichtesten fällt. Das ist dein natürlicher Ausweichpunkt.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Triple-Treffer (von 36 Darts)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Bricht die T17 deutlich ein, liegt das oft am Blickwinkel unten rechts – stell dich für die T17 nicht anders hin, sondern ziel bewusst auf die Mitte des Felds.',
        varianten: { leichter: 'Nur T20 und T19, je 18 Darts.', schwerer: 'Zusätzlich je 9 Darts auf T16 und T15 (54 Darts).' }
      },
      {
        id: 't82-d7', titel: 'Blocker-Drill', minuten: 10, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen. Jede Aufnahme beginnt auf der T20. Verdeckt ein steckender Pfeil das Triple, entscheidest du für den nächsten Dart: kräftiger daneben vorbei auf die T20 oder Wechsel auf die T19.</p>
<p>Zähle die Aufnahmen mit mindestens 60 Punkten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 60+ (von 20)' },
        ziel: { leicht: 12, normal: 14, schwer: 16 },
        tipp: 'Prallen Pfeile oft vom Blocker ab, zielst du direkt auf ihn – such dir einen Zielpunkt neben dem steckenden Pfeil, nicht dahinter.',
        varianten: { leichter: 'Wechsel auf die T19 ist bei jedem Blocker Pflicht.', schwerer: 'Zähle nur Aufnahmen mit 80+.' }
      }
    ],
    challenge: {
      id: 't82-c', titel: 'Drei Abschnitte', minuten: 13,
      wie: `<p>Wirf 21 Aufnahmen auf die T20 (Ausweichen bei Blockade erlaubt), aufgeteilt in drei Abschnitte à 7 Aufnahmen. Notiere die Punkte je Abschnitt.</p>
<p>Trag die Gesamtsumme ein und ordne dich danach einem der vier Muster aus der Vertiefung zu.</p>`,
      eingabe: { typ: 'punkte', max: 3780, label: 'Gesamtpunkte (21 Aufnahmen)' },
      medaillen: { bronze: 1250, silber: 1420, gold: 1600 }
    },
    reflexion: 'Welcher deiner drei Abschnitte war der schwächste – und welche Erklärung passt am besten dazu?',
    hausaufgabe: 'Schau dir 10 Minuten ein Profi-Match an und zähle nur bei einem Spieler mit: Wie viele seiner Aufnahmen liegen unter 41? Du wirst überrascht sein, wie selten das passiert.'
  },
{
    tag: 83, stufe: 5, titel: 'Die zweite Reihe: Triple für Finish und Ausweichen', fokus: 'scoring', minuten: 50, test: false,
    lektion: {
      html: `<p>Gestern hast du deinen Scoring-Block mit Statistik vermessen. Fast alles drehte sich um die T20 – zu Recht, denn sie bleibt dein Hauptziel. Im Match brauchst du aber noch eine zweite Reihe von Triple: die <b>T19 und T18</b> als Ausweichziele und die <b>T10 bis T17</b> für deine Finishes. Genau diese Triple wirfst du im Training oft viel seltener, als du sie im Leg brauchst.</p>
<p>Ein Blick auf die Standardwege zeigt, wie wichtig sie sind. Zwischen 61 und 100 laufen viele Zwei-Dart-Finishes über ein Triple, das nicht die 20 ist:</p>
<ul>
<li><b>62 = T10 D16</b>, <b>64 = T16 D8</b>, <b>66 = T10 D18</b>, <b>67 = T17 D8</b></li>
<li><b>72 = T16 D12</b>, <b>74 = T14 D16</b>, <b>78 = T18 D12</b>, <b>81 = T19 D12</b></li>
<li><b>83 = T17 D16</b>, <b>86 = T18 D16</b>, <b>87 = T17 D18</b>, <b>89 = T19 D16</b></li>
</ul>
<p>Wer diese Triple nur im Finish wirft, steht dort vor einem Ziel, das sich fremd anfühlt – und das ausgerechnet in dem Moment, in dem ein Leg entschieden wird. Ein Ratgeber des Händlers Darts Corner empfiehlt deshalb eine eigene Übung für die Triple von 10 bis 16 und begründet sie genau mit den Finishes im Bereich von etwa 62 bis 88.</p>
<p>Drei Dinge machen die zweite Reihe schwerer als die T20:</p>
<ol>
<li><b>Ungewohnter Winkel.</b> Die T20 liegt senkrecht über dem Bull, die T16 links unten, die T18 rechts oben. Dein Arm muss eine andere Linie finden, obwohl dein Stand gleich bleibt.</li>
<li><b>Andere Fehlerbilder.</b> Bei der T20 geht ein seitlicher Fehlwurf in die 1 oder die 5. Bei der T16 landet er in der 7 oder der 8 – und bei einem Finish ändert das den Rest völlig.</li>
<li><b>Weniger Wiederholungen.</b> Was du seltener wirfst, ist weniger automatisiert. Hier hilft nur Volumen.</li>
</ol>
<p>Dazu kommt das <b>Umschalten</b>: Im Match wechselst du oft von einem Dart zum nächsten das Ziel – T20, dann T19 wegen eines Blockers, dann ein Doppel. Jeder Wechsel verlangt einen neuen Zielpunkt bei gleicher Routine. Das trainierst du heute mit Wechselübungen wie dem 167er-Durchgang.</p>
<p>Halte dir beim Training eine einfache Frage vor Augen: Würde ich diesen Dart im Match genauso werfen? Wenn ja, ist er wertvoll. Morgen geht es mit dem Doppel-Block weiter – die Triple von heute sind die erste Hälfte vieler Finishes, die Doppel von morgen die zweite.</p>`,
      vertiefung: [
        { titel: 'Mathematik: Welche Finishes über die zweite Reihe laufen', html: `<p>Nimm die Standardwege von 61 bis 100 und sortiere sie nach dem ersten Dart. Dann zeigt sich: Die T20 ist zwar das häufigste Einstiegstriple, aber längst nicht das einzige. Die T19 steht unter anderem bei 73, 77, 81, 89, 93, 95 und 97 am Anfang, die T18 bei 78, 86, 90 und 94, die T17 bei 67, 75, 83, 87 und 91, die T16 bei 64, 72 und 88, die T15 bei 85.</p>
<p>Wichtig ist auch die zweite Hälfte der Rechnung: der Rest nach einer <b>Single</b>. Ein paar Beispiele, alle nachgerechnet:</p>
<ul>
<li><b>64 = T16 D8.</b> Single 16 lässt 48 – mit zwei Darts geht 16 D16.</li>
<li><b>72 = T16 D12.</b> Single 16 lässt 56 – mit zwei Darts geht 16 D20.</li>
<li><b>78 = T18 D12.</b> Single 18 lässt 60 – mit zwei Darts geht 20 D20.</li>
<li><b>74 = T14 D16.</b> Single 14 lässt 60 – ebenfalls 20 D20.</li>
<li><b>66 = T10 D18.</b> Single 10 lässt 56 – 16 D20.</li>
</ul>
<p>Du siehst: Ein Single-Treffer mit dem ersten Dart ist bei diesen Wegen kein Drama, solange du den Plan B kennst. Ein Fehlwurf ins <b>Nachbarsegment</b> dagegen verändert den Rest oft stark. Wer bei 64 die 7 statt der 16 trifft, steht auf 57 und braucht zwei Darts für 17 D20. Deshalb lohnt es sich, gerade die Triple der zweiten Reihe so zu trainieren, dass die Darts wenigstens im richtigen Segment bleiben.</p>
<p>Zur Einordnung: Alle Zahlen zwischen 61 und 100 außer der 99 lassen sich mit zwei Darts checken, meist über ein Triple oder das Bull. Je mehr verschiedene Triple du sicher triffst, desto mehr dieser Wege stehen dir im Match wirklich zur Verfügung.</p>` },
        { titel: 'Geometrie: Warum sich T19, T18 und T17 anders anfühlen', html: `<p>Die Scheibe ist kreisrund, aber dein Wurf ist es nicht. Du wirfst aus einer festen Position, meist mit leicht seitlich gedrehtem Körper. Für die T20 senkrecht über dem Bull hat sich dein Arm über Monate eine Linie eingeprägt. Für jedes andere Triple ist die Linie etwas anders – und genau das spürst du.</p>
<p>Die Nachbarn bestimmen, was ein Fehlwurf kostet:</p>
<ul>
<li><b>19:</b> liegt zwischen 7 und 3, unten links.</li>
<li><b>18:</b> liegt zwischen 4 und 1, oben rechts.</li>
<li><b>17:</b> liegt zwischen 3 und 2, unten rechts.</li>
<li><b>16:</b> liegt zwischen 7 und 8, links unten.</li>
</ul>
<p>Interessant sind echte Profi-Daten. In einer wissenschaftlichen Auswertung von Würfen der Top 16 aus dem Jahr 2019 lag die Trefferquote auf der T19 mit 41,7 % sogar leicht über der T20 (41,2 %), die T18 bei 36,9 % und die T17 bei 33,5 %. Selbst in der Weltspitze sind die Triple also nicht gleich schwer – und die Unterschiede passen zu dem, was viele Spieler fühlen.</p>
<p>Für dein Training heißt das: Behandle jedes Triple als eigenes Ziel mit eigenem Zielpunkt. Stell dich für die T17 nicht anders hin, sondern lass Stand und Routine gleich und richte nur Blick und Arm neu aus. Wer für jedes Triple die Füße verschiebt, baut sich zwanzig verschiedene Würfe – und keiner davon wird richtig stabil.</p>
<p>Ein praktischer Tipp: Wenn ein Triple dauerhaft auffällig schwächer ist als seine Nachbarn, prüfe, ob du es überhaupt klar siehst. Steckende Darts in der 20 oder ungünstiges Licht verdecken manche Felder stärker als andere.</p>` },
        { titel: 'Übungs-Hintergrund: Clutch Trebles, 167 und Thriller', html: `<p>Die heutigen Übungen stammen aus bekannten Trainingsquellen. Jede hat eine eigene Aufgabe:</p>
<ul>
<li><b>Clutch Trebles:</b> Je 9 Darts auf T16, T15, T14, T13, T12, T11 und T10, insgesamt 63 Darts. Darts Corner beschreibt die Übung und verbindet sie ausdrücklich mit den Finishes zwischen etwa 62 und 88.</li>
<li><b>167:</b> Pro Aufnahme ein Dart auf die T20, einer auf die T19 und einer aufs Bull – die Idealsumme ergibt genau 167, eines der Bull-Finishes. Die Übung wird auf der Trainingsplattform GoDartsPro beschrieben und trainiert den Zielwechsel von Dart zu Dart.</li>
<li><b>Thriller:</b> 99 Darts auf eine Zahl, die Punkte werden addiert – aber eine Aufnahme ganz ohne Treffer auf die Zahl setzt den Stand auf null. Auch diese Übung führt GoDartsPro. Sie verbindet Volumen mit einem stetig wachsenden Druck, weil mit jeder Aufnahme mehr auf dem Spiel steht.</li>
<li><b>Chase the Dragon:</b> eine Triple-Leiter von T10 bis T20, dann 25 und Bull, weiter erst nach einem Treffer. Ein Ratgeber warnt, dass einzelne Triple mehrere Minuten dauern können – deshalb spielst du sie heute mit fester Darts-Zahl.</li>
<li><b>Priestley-Triple:</b> Die Idee, möglichst viele Triple von 10 bis 20 zu treffen, wird Dennis Priestley zugeschrieben. Die genaue Originalwertung ist nicht veröffentlicht. Die Akademie nutzt eine eigene, einfache Fassung mit drei Darts pro Triple.</li>
</ul>
<p>Die Paar-Übung mit T10 und T14 folgt einem Prinzip aus dem Trainingsplan des früheren Profis Anton Pein: an einem Tag zwei diagonal gegenüberliegende Ziele trainieren. Die 10 und die 14 liegen sich auf der Scheibe genau gegenüber. Pein arbeitet mit 25 oder 50 Treffern pro Ziel; für eine Tageseinheit nutzt die Akademie eine verkürzte Fassung.</p>` },
        { titel: 'Umschalten im Kopf: neuer Zielpunkt, gleiche Routine', html: `<p>Der Wechsel von einem Ziel zum nächsten ist eine eigene Fertigkeit. Im Training wirfst du oft 30 Darts auf dasselbe Feld. Im Match wechselst du das Ziel ständig – und genau dort passieren viele Fehler, die mit der Technik gar nichts zu tun haben.</p>
<p>Was beim Umschalten schiefgeht, ist meist eines von drei Dingen:</p>
<ul>
<li><b>Der Blick springt zu spät.</b> Du hebst den Arm, während die Augen noch beim letzten Ziel sind. Der Dart fliegt dann oft in Richtung des alten Felds.</li>
<li><b>Die Routine wird verkürzt.</b> Nach einem Wechsel willst du „schnell weitermachen“ und lässt den Ausatmer aus.</li>
<li><b>Der Körper korrigiert mit.</b> Statt nur den Arm neu auszurichten, drehst du Schultern oder Hüfte – und verlierst deine stabile Basis.</li>
</ul>
<p>Eine einfache Gegenmaßnahme ist ein fester <b>Zielpunkt</b> für jedes Triple: nicht „die T16“, sondern die Mitte des T16-Felds. Viele Trainer empfehlen, den Blick auf diesen kleinen Punkt „einrasten“ zu lassen, bevor der Arm sich bewegt. Die Forschung zum ruhigen Blick vor dem Wurf ist im Darts allerdings gemischt; einen Treffergewinn verspricht dir die Akademie deshalb nicht. Als fester Bestandteil der Routine schadet der klare Zielpunkt aber nicht und gibt dir beim Wechsel Halt.</p>
<p>Übe den Wechsel heute bewusst langsam: Ziel ansagen (im Kopf), Blick auf den Punkt, ausatmen, werfen. Wenn sich das nach einigen Aufnahmen mechanisch anfühlt, ist es gut. Im Match soll genau dieser Ablauf ohne Nachdenken passieren.</p>` }
      ],
      fehler: [
        { bild: 'Auf der T16 landen viele Darts in der 8 oder der 7', ursache: 'Der Arm schwingt noch auf der gewohnten Linie zur 20 und wird erst spät umgelenkt.', korrektur: 'Vor dem Wurf Blick auf die Mitte des T16-Felds, Arm in Ruhe auf diese Linie bringen, erst dann starten. Stand nicht verändern.' },
        { bild: 'Nach dem Wechsel von T20 auf T19 ist der Dart deutlich zu tief oder zu hoch', ursache: 'Der Blick springt zu spät, die Routine wird beim Wechsel verkürzt.', korrektur: 'Bei jedem Zielwechsel bewusst eine volle Routine mit Ausatmer – auch wenn es langsamer wird.' },
        { bild: 'Für jedes Triple verschiebst du die Füße', ursache: 'Unsicherheit bei ungewohnten Zielen.', korrektur: 'Fester Stand für alle Ziele. Nur Oberkörper minimal und Arm richten sich neu aus.' },
        { bild: 'Die niedrigen Triple (T10 bis T13) brechen gegen Ende deutlich ein', ursache: 'Konzentration lässt nach, weil die Ziele „unwichtig“ wirken.', korrektur: 'Jedes Triple bekommt einen Grund: Sag dir vor dem Dart das Finish, zu dem es gehört (T10 = 62, T13 = 71).' }
      ],
      merke: [
        'Die T20 ist Hauptziel – die zweite Reihe gewinnt Finishes.',
        'Jedes Triple hat einen eigenen Zielpunkt, aber denselben Stand.',
        'Beim Zielwechsel: Blick zuerst, dann volle Routine.',
        'Kenne den Rest nach der Single: 64 → 48, 72 → 56, 78 → 60.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 2 Aufnahmen locker auf die große 20, 2 Aufnahmen auf die T20 und je 3 Darts auf T19, T18 und T16 – ohne Zählen, nur Zielpunkt finden.', minuten: 6 },
    drills: [
      {
        id: 't83-d1', titel: 'Clutch Trebles: T16 bis T10', minuten: 12, prio: 1,
        wie: `<p>Wirf je 9 Darts (3 Aufnahmen) auf T16, T15, T14, T13, T12, T11 und T10 – insgesamt 63 Darts. Zähle die Triple-Treffer.</p>
<p>Sag dir vor jeder Aufnahme leise das Finish, zu dem das Triple gehört (zum Beispiel T16 = 64, T10 = 62). So bekommt jeder Dart einen echten Grund.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Triple-Treffer (von 63 Darts)' },
        ziel: { leicht: 7, normal: 10, schwer: 13 },
        tipp: 'Landen auf einem Triple fast alle Fehlwürfe im selben Nachbarfeld, korrigierst du mit dem Körper statt mit dem Arm – Stand bleibt, nur die Wurflinie ändert sich.',
        varianten: { leichter: 'Ziel ist das ganze Segment, gezählt werden Darts in der richtigen Zahl (Ziel: leicht 35, normal 42, schwer 48 von 63).', schwerer: 'Zusätzlich je 9 Darts auf T17 und T18 (81 Darts, Ziel: leicht 9, normal 13, schwer 17).' }
      },
      {
        id: 't83-d2', titel: '167er-Durchgänge', minuten: 10, prio: 2,
        wie: `<p>Wirf 10 Aufnahmen. In jeder Aufnahme geht Dart 1 auf die T20, Dart 2 auf die T19 und Dart 3 aufs Bull. Gezählt werden Treffer auf T20, T19 und das Bullseye (die 25 zählt nicht).</p>
<p>Die Idealaufnahme ergibt genau 167 – eines der großen Bull-Finishes. Achte auf den Blickwechsel vor jedem Dart.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf T20, T19 und Bull (von 30 Darts)' },
        ziel: { leicht: 3, normal: 4, schwer: 6 },
        tipp: 'Ist der zweite Dart auf die T19 deutlich schwächer als der erste, springt dein Blick zu spät – erst auf die T19 schauen, dann den Arm heben.',
        varianten: { leichter: 'Beim Bull zählt auch die 25.', schwerer: '15 Aufnahmen (45 Darts, Ziel: leicht 5, normal 6, schwer 9).' }
      },
      {
        id: 't83-d3', titel: 'Erst Triple, dann Doppel', minuten: 12, prio: 2,
        wie: `<p>Acht feste Reste, jeder zweimal, je eine Aufnahme mit 3 Darts: 62 (T10 D16), 64 (T16 D8), 70 (T18 D8), 72 (T16 D12), 74 (T14 D16), 78 (T18 D12), 81 (T19 D12), 86 (T18 D16). Das sind 16 Versuche.</p>
<p>Triffst du mit dem ersten Dart nur die Single, spielst du deinen Plan B (zum Beispiel 64 → Single 16 → 16 D16). Zähle die gecheckten Versuche.</p>`,
        eingabe: { typ: 'treffer', von: 16, label: 'Gecheckte Reste (von 16)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Scheiterst du oft nach einer Single beim Plan B, sag vor dem ersten Dart Weg und Plan B laut an – dann ist die Entscheidung schon getroffen, bevor der Druck kommt.',
        varianten: { leichter: 'Bis zu 6 Darts pro Rest.', schwerer: 'Nur 2 Darts pro Rest.' }
      },
      {
        id: 't83-d4', titel: 'Thriller auf der 19', minuten: 15, prio: 2,
        wie: `<p>Wirf 99 Darts (33 Aufnahmen) auf die T19. Addiere nach jeder Aufnahme die Punkte, die du in der 19 erzielt hast (Single 19 = 19, Doppel = 38, Triple = 57).</p>
<p>Die Thriller-Regel: Eine Aufnahme ganz ohne Treffer in der 19 setzt deinen Stand auf <b>0</b>. Trag deinen Endstand ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Thriller-Endstand (99 Darts auf die 19)' },
        ziel: { leicht: 900, normal: 1400, schwer: 1900 },
        tipp: 'Gehen die Nuller fast immer seitlich in die 7 oder die 3, wirfst du gegen Ende hektischer – je höher der Stand, desto bewusster die Routine.',
        varianten: { leichter: 'Eine Aufnahme ohne Treffer halbiert den Stand, statt ihn auf 0 zu setzen.', schwerer: 'Auch eine Aufnahme mit nur einem Treffer in der 19 halbiert den Stand.' }
      },
      {
        id: 't83-d5', titel: 'Chase the Dragon in 60 Darts', minuten: 10, prio: 3,
        wie: `<p>Arbeite dich die Triple-Leiter hinauf: T10, T11, T12 … bis T20, danach die 25 und zum Schluss das Bullseye – 13 Stationen. Du gehst erst weiter, wenn du die aktuelle Station getroffen hast.</p>
<p>Du hast genau 60 Darts (20 Aufnahmen). Trag ein, wie viele Stationen du geschafft hast.</p>`,
        eingabe: { typ: 'punkte', max: 13, label: 'Geschaffte Stationen in 60 Darts (max. 13)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Hängst du an einem Triple lange fest, wirf nicht schneller, sondern mach nach jeder Aufnahme einen bewussten Ausatmer – Ungeduld vergrößert die Streuung.',
        varianten: { leichter: '75 Darts.', schwerer: 'Zwei Treffer pro Triple nötig (Ziel: leicht 3, normal 4, schwer 6).' }
      },
      {
        id: 't83-d6', titel: 'Pein-Paar: T10 und T14', minuten: 12, prio: 3,
        wie: `<p>Die 10 und die 14 liegen sich auf der Scheibe genau gegenüber. Wirf abwechselnd eine Aufnahme auf die T10 und eine auf die T14, bis du insgesamt <b>10 Triple-Treffer</b> hast.</p>
<p>Zähle die Darts, die du dafür brauchst, und trag sie ein. Hörst du nach 90 Darts ohne 10 Treffer auf, trag 90 ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts bis 10 Triple-Treffer auf T10/T14' },
        ziel: { leicht: 75, normal: 60, schwer: 48 },
        tipp: 'Läuft eine der beiden Seiten deutlich schlechter, liegt es oft am Blickwinkel – such dir für diese Seite einen besonders kleinen, klaren Zielpunkt in der Feldmitte.',
        varianten: { leichter: '8 Triple-Treffer.', schwerer: '15 Triple-Treffer (Abbruch nach 120 Darts).' }
      },
      {
        id: 't83-d7', titel: 'Priestley-Triple (Kurs-Fassung)', minuten: 7, prio: 3,
        wie: `<p>Wirf je 3 Darts auf alle Triple von T10 bis T20 – insgesamt 33 Darts. Du gehst immer weiter, egal ob du getroffen hast. Zähle die Triple-Treffer.</p>
<p>Markiere die beiden Triple ohne Treffer. Sie kommen in den nächsten Tagen in dein Aufwärmen.</p>`,
        eingabe: { typ: 'treffer', von: 33, label: 'Triple-Treffer (von 33 Darts)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Sind die Triple auf einer Boardhälfte deutlich schwächer, prüfe zuerst Licht und Schatten – erst dann deinen Wurf.',
        varianten: { leichter: 'Gezählt werden Darts in der richtigen Zahl (Ziel: leicht 18, normal 22, schwer 26).', schwerer: 'Rückwärts von T20 nach T10, danach dreimal Bull (36 Darts, Bullseye zählt mit).' }
      }
    ],
    challenge: {
      id: 't83-c', titel: 'Die Triple-Treppe', minuten: 8,
      wie: `<p>Eine Aufnahme pro Zahl, von oben nach unten: T20, T19, T18 … bis T10 – insgesamt 11 Aufnahmen (33 Darts). Gezählt werden die Punkte, die in der jeweils aktuellen Zahl landen (Single = einfacher, Doppel = doppelter, Triple = dreifacher Wert).</p>
<p>Trag die Gesamtpunkte ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte auf der Triple-Treppe (T20 bis T10)' },
      medaillen: { bronze: 420, silber: 500, gold: 580 }
    },
    reflexion: 'Welches Triple der zweiten Reihe fühlt sich für dich am fremdesten an – und in welchem Finish brauchst du genau dieses Triple?',
    hausaufgabe: 'Schreib die Finishes von 61 bis 90 heraus, die nicht mit der T20 beginnen, und notiere zu jedem den Rest nach einer Single. Präg dir fünf davon fest ein.'
  },
{
    tag: 84, stufe: 5, titel: 'Doppel-Block: Quote messen und steigern', fokus: 'doppel', minuten: 50, test: false,
    lektion: {
      html: `<p>Eine alte Darts-Weisheit lautet: Scoring bringt dich in Reichweite, Doppel gewinnen Legs. Auf Liganiveau ist das Doppel oft der größte Unterschied zwischen Siegern und Verlierern. Ab heute misst du deine Doppelleistung so, dass die Zahl wirklich etwas aussagt.</p>
<p>In der Akademie gibt es dafür <b>eine</b> Kennzahl: die <b>Doppelquote</b> = Doppel-Treffer geteilt durch alle Darts, die du auf ein Doppel geworfen hast, mal 100. Wer mit 20 Darts aufs Doppel 5 Treffer erzielt, hat 25 %. Diese Zahl ist eindeutig, leicht zu zählen und mit Profi-Statistiken vergleichbar.</p>
<p>Du misst sie in zwei Situationen:</p>
<ol>
<li><b>Trainingsquote</b>: in einer festen Übung, zum Beispiel 60 Darts auf eine Rotation. Gut vergleichbar, weil die Bedingungen immer gleich sind.</li>
<li><b>Spielquote</b>: in echten Legs, nur die Darts, mit denen du hättest checken können. Realistischer, weil Druck, Rechnen und Wechsel dazukommen.</li>
</ol>
<p>Die Trainingsquote ist meist höher. Ist der Abstand sehr groß, liegt dein Problem eher im Kopf als im Arm. Sind beide niedrig, brauchst du mehr Doppel-Volumen.</p>
<p><b>Zur Einordnung:</b> Selbst die Top 16 der Welt kamen in einer großen Auswertung im Schnitt auf rund 40 % pro Dart aufs Doppel. Für einen Ligaspieler mit gut 60er-Average sind etwa 20 bis 25 % ein realistischer Bereich. Wer 25 % erreicht, verfehlt immer noch drei von vier Darts – und gewinnt trotzdem viele Legs.</p>
<p><b>So steigerst du die Quote:</b></p>
<ul>
<li><b>Wenige Doppel sehr gut.</b> D20, D16, D10 und D8 decken mit guten Wegen einen großen Teil deiner Finishes ab.</li>
<li><b>Folgen trainieren, nicht nur Einzelwürfe.</b> Im Match triffst du oft erst die Single und musst dann aufs halbierte Doppel: 32 → 16 → 8.</li>
<li><b>Beim Zielpunkt bleiben.</b> Nach einem knappen Fehlwurf nicht hektisch korrigieren. Deine Gruppe entscheidet, nicht der einzelne Pfeil.</li>
</ul>
<p>Heute bestimmst du deine aktuelle Trainingsquote mit einem festen Test, den du ab jetzt jede Woche wiederholst. Schreib das Ergebnis mit Datum in dein Protokoll: Es ist der Startpunkt deiner Doppel-Kurve, und an ihr siehst du in einigen Wochen schwarz auf weiß, ob dein Doppeltraining wirkt.</p>`,
      vertiefung: [
        { titel: 'Statistik: Doppelquote ist nicht gleich Checkout-Quote', html: `<p>In Apps, Fernsehgrafiken und Vereinsstatistiken tauchen zwei verschiedene Größen unter ähnlichem Namen auf. Wer sie verwechselt, zieht falsche Schlüsse.</p>
<p><b>Doppelquote pro Dart:</b> Treffer geteilt durch Darts aufs Doppel. Das ist die Zahl, die Profi-Statistiken meistens meinen, wenn von „Checkout-Prozent“ die Rede ist. Ein Spieler mit 40 % braucht im Mittel 2,5 Darts pro gechecktem Leg auf dem Doppel, ein Spieler mit 25 % braucht 4.</p>
<p><b>Checkout-Quote pro Gelegenheit:</b> Wie oft wird ein Leg beendet, wenn du auf einem Finish stehst? Manche Apps zählen so – pro Aufnahme oder pro Gelegenheit statt pro Dart. Diese Zahl ist automatisch höher, weil eine Aufnahme bis zu drei Darts enthält.</p>
<p>Ein Beispiel: Du stehst auf 32 Rest und hast drei Darts. Der erste landet in der Single 16, der zweite verfehlt die D8 nach außen, der dritte trifft die D8. Pro Dart warst du einmal von drei Versuchen erfolgreich – 33 %. Pro Gelegenheit warst du in einer Aufnahme erfolgreich – 100 %. Beide Zahlen sind „richtig“, aber sie messen etwas anderes.</p>
<p>Die Akademie nutzt durchgehend die Doppelquote pro Dart. Wenn du eine App verwendest, schau einmal in der Hilfe nach, wie sie zählt, bevor du deine Werte vergleichst. Und noch ein Detail: Gezählt werden nur Darts, mit denen du tatsächlich hättest checken können. Ein Setup-Dart auf die Single 16 bei 48 Rest ist kein Doppel-Dart.</p>` },
        { titel: 'Profi-Wissen: Auch die Besten verfehlen mehr als jeden zweiten Dart', html: `<p>Es hilft, die eigenen Zahlen an echten Profi-Daten zu messen statt an Fernsehmomenten. Eine wissenschaftliche Auswertung von PDC-Daten der Top 16 aus dem Jahr 2019 ergab eine mittlere Doppelquote von etwa 40 %. Auf die D20 lagen die einzelnen Spieler zwischen rund 27 und 47 % – riesige Unterschiede selbst in der Weltspitze.</p>
<p>Andere Auswertungen zeigen dasselbe Muster: Auf die D1 checkten PDC-Spieler seit 2017 nur in etwa 35,7 % der Fälle, und laut derselben Analyse sind das Bull, die D3, die D5 und die D19 noch schwieriger. Auf die D12 lag der Bühnenschnitt in einer anderen Auswertung bei rund 39 %, der beste Spieler bei 47,3 %.</p>
<p>Was lernst du daraus?</p>
<ul>
<li><b>Jeder Spieler hat Lieblings- und Problem-Doppel.</b> Auch Profis treffen nicht alle Doppel gleich gut. Dein Ziel ist nicht, alle 21 Doppel perfekt zu beherrschen, sondern deine vier, fünf Hauptdoppel sicher zu machen.</li>
<li><b>Verfehlen ist normal.</b> Wenn selbst die Weltspitze mehr als jeden zweiten Dart verfehlt, ist ein verfehltes Doppel kein Drama. Wer nach jedem Fehlwurf an sich zweifelt, verliert die Ruhe für den nächsten Dart.</li>
<li><b>Ungeliebte Doppel lohnen sich.</b> Gerade weil kaum jemand die D7 oder D9 gern trainiert, bringt dort schon wenig Training einen spürbaren Vorteil.</li>
</ul>` },
        { titel: 'Halbierungsketten: warum die D16 so beliebt ist', html: `<p>Ein Fehlwurf aufs Doppel landet häufig innen in der Single. Wie schlimm das ist, hängt davon ab, welcher Rest dann übrig bleibt. Hier kommt die <b>Halbierungslogik</b> ins Spiel.</p>
<p><b>32 (D16):</b> Single 16 lässt 16 (D8). Single 8 lässt 8 (D4). Single 4 lässt 4 (D2). Single 2 lässt 2 (D1). Du kannst viermal in die Single werfen und stehst immer noch auf einem Doppel – ohne einen einzigen Setup-Dart.</p>
<p><b>40 (D20):</b> Single 20 lässt 20 (D10), Single 10 lässt 10 (D5). Danach bleibt bei Single 5 ein ungerader Rest von 5. Die Kette ist kürzer, dafür liegt die D20 dort, wo du beim Scoring ohnehin zielst.</p>
<p><b>36 (D18):</b> Single 18 lässt 18 (D9), Single 9 lässt 9 – ungerade. Nur eine Halbierung.</p>
<p>Auch seitliche Fehlwürfe spielen eine Rolle. Neben der D16 liegen die 8 und die 7. Ein Pfeil in die Single 8 bei 32 Rest lässt 24 (D12) – gerade, also gut. Ein Pfeil in die 7 lässt 25 – ungerade, du brauchst einen Setup-Dart. Bei 40 Rest führen beide seitlichen Fehlwürfe in die 1 (Rest 39) oder die 5 (Rest 35) zu ungeraden Resten.</p>
<p>Es gibt deshalb kein objektiv „richtiges“ Lieblingsdoppel. Sinnvoll ist: D20 und D16 als Hauptdoppel, D8, D10 und D4 als Notausgänge – und dein persönliches Stärke-Doppel aus der eigenen Statistik.</p>` },
        { titel: 'Biomechanik: Höhe gegen Seite', html: `<p>Die Doppel liegen ringförmig am Rand. Das bedeutet: Je nachdem, wo ein Doppel auf dem Board liegt, verlangt es eine andere Art von Genauigkeit.</p>
<ul>
<li><b>Oben und unten (D20, D3, D19, D17):</b> Das Feld liegt waagerecht. Seitliche Abweichungen verzeiht es ein wenig, aber Höhe ist alles. Hier zeigt sich, ob dein Tempo und dein Release gleichmäßig sind.</li>
<li><b>Links und rechts (D11, D8, D14, D6, D13, D10):</b> Das Feld steht (fast) senkrecht. Die Höhe ist großzügiger, die Seite muss stimmen. Hier zeigt sich, ob dein Ellenbogen auf der Linie bleibt und dein Körper ruhig ist.</li>
<li><b>Schräg (D16, D12, D18, D2 und andere):</b> Eine Mischung aus beidem.</li>
</ul>
<p>Viele Werfer streuen in der Höhe stärker als zur Seite. Das ist vor allem Trainererfahrung; in einer bekannten statistischen Darts-Arbeit zeigte sich dieses Muster zum Beispiel bei einem der Autoren. Wenn es auf dich zutrifft, fallen dir die D20 und die D3 schwerer als die D6 oder die D11 – unabhängig davon, ob du mit rechts oder links wirfst.</p>
<p>Wenn du in deiner Statistik feststellst, dass waagerechte Doppel deutlich schlechter laufen als senkrechte, arbeite an Tempo und Release (Tempo-Leiter, Nahdistanz-Release aus früheren Stufen). Ist es umgekehrt, kontrolliere Ausrichtung, Fußposition und Ellenbogen.</p>` },
        { titel: 'Übungs-Hintergrund: die Doppel-Werkzeuge dieser Einheit', html: `<p>Die Drills des Tages stammen aus bekannten Trainingsquellen und haben jeweils eine eigene Aufgabe:</p>
<ul>
<li><b>Bunting-Startroutine:</b> Der Profi Stephen Bunting beschreibt, jede Einheit mit 15 Darts auf die D16, 15 auf die D20 und 15 aufs Bull zu beginnen und die Treffer zu notieren. Ein schneller, ehrlicher Tagesform-Check.</li>
<li><b>Doppel-Rundgang mit drei Darts:</b> Je drei Darts auf D1 bis D20 und das Bull, egal ob getroffen oder nicht. Das ergibt eine Quote über alle Doppel, also auch die ungeliebten.</li>
<li><b>Doppelpaar-Drill:</b> Raymond Smith empfiehlt, auf dasselbe Doppel zwei Treffer in einer Aufnahme anzustreben. Das zwingt dich, nach einem Treffer genau denselben Wurf noch einmal zu machen.</li>
<li><b>Bogey-Doppel mit Split:</b> Paul Nicholson nennt eine Übung für ungeliebte ungerade Doppel, bei der du nach einem Single-Treffer die passende Folge spielst.</li>
</ul>
<p>Der Quoten-Test mit 60 Darts ist dagegen eine Kurs-Festlegung: Er ist lang genug, um zufällige Schwankungen zu glätten, und kurz genug, um jede Woche hineinzupassen. Bei 60 Darts und einer echten Quote von 25 % schwankt dein Ergebnis allein durch Zufall leicht zwischen etwa 10 und 20 Treffern. Ein einzelner Test ist also eine Momentaufnahme. Aussagekräftig wird erst die Kurve über mehrere Wochen.</p>` }
      ],
      fehler: [
        { bild: 'Viele Darts landen innen in der Single', ursache: 'Vorsichtiges Zielen auf den inneren Draht – aus Angst, ins Aus zu werfen.', korrektur: 'Ziel auf die Mitte des Doppelfelds. Ein Dart im Aus kostet bei Double-Out nichts außer dem Dart, ein Dart in der Single ändert oft den Rest.' },
        { bild: 'Nach einem knappen Fehlwurf liegt der nächste weit daneben', ursache: 'Überkorrektur: Du verschiebst den Zielpunkt nach jedem Pfeil.', korrektur: 'Bleib bei deinem Zielpunkt. Erst wenn drei, vier Darts in dieselbe Richtung gehen, ist es ein Muster.' },
        { bild: 'Im Training gut, im Leg schwach', ursache: 'Druck verändert Tempo und Griff – oft wird der Wurf langsamer und „geschoben“.', korrektur: 'Gleiche Routine wie im Training, bewusst ausatmen, normales Tempo halten.' },
        { bild: 'Waagerechte Doppel (D20, D3) deutlich schlechter als senkrechte', ursache: 'Streuung in der Höhe, meist durch wechselndes Tempo oder Release.', korrektur: 'Tempo-Leiter und Follow-through-Freeze in den Doppel-Block einbauen.' }
      ],
      merke: [
        'Doppelquote = Treffer : Darts aufs Doppel × 100.',
        'Trainingsquote und Spielquote getrennt messen.',
        'Wenige Doppel sehr gut statt viele mittelmäßig.',
        '32 → 16 → 8 → 4: Halbierungsketten verzeihen Fehlwürfe.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann je 6 Darts locker auf D20, D16 und D8 ohne Zählen – nur auf den Zielpunkt achten.', minuten: 8 },
    drills: [
      {
        id: 't84-d1', titel: 'Quoten-Test 60', minuten: 12, prio: 1,
        wie: `<p>Wirf 60 Darts auf die Rotation D20, D16, D10, D8: immer ein Dart pro Doppel, dann das nächste (15 Durchgänge). Zähle die Treffer.</p>
<p>Rechne die Quote aus (Treffer : 60 × 100, gerundet) und trag sie ein. Diesen Test wiederholst du ab jetzt einmal pro Woche unter gleichen Bedingungen.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Quoten-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Sinkt die Quote in der zweiten Hälfte deutlich, lässt die Konzentration nach – zähle die Treffer halblaut mit, das hält die Aufmerksamkeit hoch.',
        varianten: { leichter: 'Nur D20 und D16 im Wechsel.', schwerer: 'Rotation D20, D16, D10, D8, D12, D18 (60 Darts, 10 Durchgänge).' }
      },
      {
        id: 't84-d2', titel: 'Halbierer-Folge aus 32', minuten: 10, prio: 2,
        wie: `<p>Starte bei 32 Rest und checke mit höchstens 3 Darts. Triffst du die Single 16, geht es auf die D8, nach Single 8 auf die D4. Landest du seitlich in der 8, bleibt 24 (D12).</p>
<p>15 Versuche. Zähle die gecheckten Versuche.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks aus 32 mit max. 3 Darts (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Gehst du nach der Single 16 auf der D8 oft daneben, fehlt der Blick-Reset – schau bewusst auf die D8, bevor du den Arm hebst.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch.' }
      },
      {
        id: 't84-d3', titel: 'Bunting-Startroutine 15/15/15', minuten: 8, prio: 2,
        wie: `<p>Wirf 15 Darts auf die D16, dann 15 auf die D20, dann 15 aufs Bull (nur das Bullseye zählt). Zähle alle Treffer zusammen.</p>
<p>Notiere die drei Einzelwerte im Protokoll – sie zeigen dir deine Tagesform auf den drei wichtigsten Finish-Zielen.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer (von 45 Darts)' },
        ziel: { leicht: 7, normal: 10, schwer: 13 },
        tipp: 'Läuft das Bull deutlich schlechter als die Doppel, prüfe die Höhe: Beim Bull zielen viele Spieler unbewusst zu tief, weil das Ziel näher an der Augenhöhe liegt.',
        varianten: { leichter: 'Beim Bull zählt auch die 25.', schwerer: 'Gleiche Übung auf die Notausgänge: D8 statt D16 und D10 statt D20.' }
      },
      {
        id: 't84-d4', titel: 'Doppel-Rundgang mit drei Darts', minuten: 12, prio: 2,
        wie: `<p>Wirf je 3 Darts auf D1, D2 … D20 und zum Schluss 3 Darts aufs Bull – insgesamt 63 Darts. Du gehst immer zum nächsten Ziel weiter, egal ob du getroffen hast. Zähle alle Treffer (beim Bull nur das Bullseye).</p>
<p>Markiere in deiner Liste die drei Doppel mit den wenigsten Treffern. Das sind deine Kandidaten für Zusatztraining.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppel-Treffer (von 63 Darts)' },
        ziel: { leicht: 9, normal: 13, schwer: 17 },
        tipp: 'Fallen dir die Doppel einer Seite (z. B. links: D11, D14, D8) deutlich schwerer, liegt es selten am Stand – meist dreht der Oberkörper beim Zielen mit. Halte den Rumpf ruhig und bewege nur den Arm.',
        varianten: { leichter: 'Nur gerade Doppel D2 bis D20 (30 Darts).', schwerer: 'Rückwärts von D20 nach D1, dann Bull – und jedes Doppel mit 0 Treffern wird am Ende wiederholt.' }
      },
      {
        id: 't84-d5', titel: 'Doppelpaar-Drill', minuten: 12, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen, abwechselnd auf D20 und D16 (Aufnahme 1 auf D20, Aufnahme 2 auf D16 und so weiter). Alle drei Darts einer Aufnahme gehen auf dasselbe Doppel.</p>
<p>Zähle die Aufnahmen, in denen du dieses Doppel <b>mindestens zweimal</b> getroffen hast.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 2+ Treffern (von 20)' },
        ziel: { leicht: 1, normal: 3, schwer: 5 },
        tipp: 'Nach einem Treffer verändern viele Spieler unbewusst den nächsten Wurf – sie wollen „nicht den Pfeil treffen“. Ziel auf denselben Punkt und lass den ersten Pfeil einfach stehen.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens einem Treffer.', schwerer: 'Nur D8 und D10 im Wechsel.' }
      },
      {
        id: 't84-d6', titel: 'Ungeliebte Doppel mit Split', minuten: 10, prio: 3,
        wie: `<p>Drei Startreste, je 5 Versuche mit höchstens 3 Darts: 18 (D9), 14 (D7), 34 (D17). Landet ein Dart innen in der Single, spielst du die passende Folge: bei 18 Rest nach Single 9 zum Beispiel 1 und D4, bei 14 nach Single 7 zum Beispiel 3 und D2, bei 34 nach Single 17 zum Beispiel 1 und D8.</p>
<p>Zähle die gecheckten Versuche (von 15).</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Gecheckte Versuche (von 15)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Wenn du auf ungeraden Doppeln auffällig oft ins Aus wirfst, zielst du aus Unsicherheit zu weit außen – such dir auch hier die Feldmitte als Zielpunkt.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Zusätzlich 5 Versuche auf 38 (D19).' }
      },
      {
        id: 't84-d7', titel: 'Doppel-Leiter mit drei Leben', minuten: 10, prio: 3,
        wie: `<p>Starte auf der D20 und arbeite dich abwärts bis D1, dann zum Bull. Pro Doppel hast du eine Aufnahme (3 Darts). Ein Treffer bringt dich zum nächsten Doppel. Eine Aufnahme ohne Treffer kostet ein Leben – du bleibst dann auf demselben Doppel. Nach dem dritten verlorenen Leben ist Schluss.</p>
<p>Trag ein, wie viele Doppel du geschafft hast (max. 21).</p>`,
        eingabe: { typ: 'punkte', max: 21, label: 'Geschaffte Doppel bis zum dritten Lebensverlust' },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: 'Wird dein Wurf nach dem zweiten verlorenen Leben langsamer und vorsichtiger, ist das Druck – genau dafür ist die Übung da. Gleiches Tempo, bewusst ausatmen.',
        varianten: { leichter: 'Fünf Leben.', schwerer: 'Zwei Leben – und das Bull zählt nur als Bullseye.' }
      }
    ],
    challenge: {
      id: 't84-c', titel: 'Doppel-Rundgang mit einem Dart', minuten: 10,
      wie: `<p>Wirf je einen Dart auf D1 bis D20 und das Bull (21 Darts), dann den ganzen Rundgang ein zweites Mal – insgesamt 42 Darts. Kein Nachwerfen: Jedes Ziel bekommt pro Durchgang genau einen Dart. Beim Bull zählt nur das Bullseye.</p>
<p>Zähle die Treffer.</p>`,
      eingabe: { typ: 'treffer', von: 42, label: 'Treffer (von 42 Darts)' },
      medaillen: { bronze: 7, silber: 10, gold: 13 }
    },
    reflexion: 'Welches Doppel war heute dein stärkstes, welches dein schwächstes – und passt das zu deinem Gefühl?',
    hausaufgabe: 'Schreib deine fünf Hauptdoppel auf und zu jedem die Halbierungskette nach einem Single-Treffer (z. B. 32 → 16 → 8). Lern die Ketten auswendig.'
  },
{
    tag: 85, stufe: 5, titel: 'Checkout-Block: Finishes unter Realbedingungen', fokus: 'checkout', minuten: 50, test: false,
    lektion: {
      html: `<p>Im Checkout-Block bringst du Wissen und Doppel zusammen. In Stufe 3 und 4 hast du die Wege gelernt. Jetzt geht es darum, sie unter möglichst echten Bedingungen abzurufen – mit Zufall, mit wenigen Darts und mit der Frage: <b>Was mache ich, wenn der erste Pfeil nicht sitzt?</b></p>
<p>Drei Prinzipien machen deinen Checkout-Block wertvoll:</p>
<ul>
<li><b>Zufällige Reste.</b> Im Match suchst du dir deinen Rest nicht aus. Nutze eine Zufallszahl-App oder Zettel mit Zahlen zum Ziehen. Wer immer nur 40 und 32 übt, wird von 67 überrascht.</li>
<li><b>Echte Dart-Anzahl.</b> Oft hast du für das Finish nicht drei Darts, sondern nur zwei oder einen, weil du die ersten zum Scoren oder Stellen gebraucht hast. Übe deshalb auch Zwei-Dart- und Ein-Dart-Situationen.</li>
<li><b>Entscheidungen mittrainieren.</b> Bei zwei Darts auf 92 ist T20 D16 der Weg. Bei einem Dart auf 92 gehst du nicht auf ein Finish, sondern stellst dich: Single 20 lässt 72 (T16 D12), die T20 lässt 32 (D16) – beides gute Reste.</li>
</ul>
<p><b>Die Ein-Dart-Logik:</b> Hast du nur noch einen Dart und keinen direkten Check, wirf so, dass <b>jeder realistische Treffer</b> einen guten Rest lässt. Bei 60 Rest ist die Single 20 ideal – aber Vorsicht: Triffst du dort die T20, stehst du auf 0 ohne Doppel und hast dich überworfen. Bei 60 deshalb auf das große Single-Feld zielen, nicht auf das Triple. Bei 50 Rest kannst du direkt aufs Bull gehen oder mit der Single 10 auf 40 stellen.</p>
<p>Neu in Stufe 5 ist die <b>Fehlwurf-Planung</b>. Für jeden Standardweg solltest du wissen, was nach einem Single-Treffer passiert. Bei 100 (T20 D20) lässt die Single 20 noch 80 – mit zwei Darts weiter checkbar (T20 D10 oder T16 D16). Genau deshalb sind Standardwege so, wie sie sind: Sie lassen dir auch nach einem Fehler noch eine Chance.</p>
<p>Für die Statistik zählst du heute in jedem Drill auch die Darts, die du auf ein Doppel geworfen hast. So bekommst du deine Doppelquote unter Finish-Bedingungen – der beste Hinweis darauf, wie viele Legs du im Match am Ende wirklich gewinnst.</p>`,
      vertiefung: [
        { titel: 'Mathematik: Was mit zwei Darts geht – und was nicht', html: `<p>Ein paar Zahlen solltest du als Ligaspieler auswendig wissen. Sie sind vollständig nachgerechnet und gelten für Double-Out mit dem Bullseye als Doppel.</p>
<ul>
<li><b>Ein Dart:</b> Checkbar sind alle geraden Zahlen von 2 bis 40 (D1 bis D20) und die 50 (Bullseye).</li>
<li><b>Zwei Darts:</b> Das höchste Finish ist 110 (T20, Bull). Zwischen 41 und 110 gehen mit zwei Darts nur sieben Zahlen <b>nicht</b>: 99, 102, 103, 105, 106, 108 und 109.</li>
<li><b>Drei Darts:</b> Das höchste Finish ist 170 (T20, T20, Bull). Nicht checkbar sind die sogenannten Bogey-Zahlen 159, 162, 163, 165, 166, 168 und 169.</li>
</ul>
<p>Was bringt dir das im Match? Zwei Dinge. Erstens: Stehst du mit zwei Darts in der Hand auf 99 oder 102, weißt du sofort, dass ein Finish unmöglich ist. Dann stellst du dir mit dem ersten Dart einen Zwei-Dart-Rest oder ein Doppel – statt hektisch auf ein Triple zu gehen, das gar nicht zum Ziel führt.</p>
<p>Zweitens: Beim Scoren aus großer Entfernung kannst du Bogeys vermeiden. Hast du zum Beispiel 300 Rest und wirfst genau 141, stehst du auf 159 – kein Drei-Dart-Finish. Mit 140 (Rest 160 = T20 T20 D20) wärst du besser dran. Solche Feinheiten entscheiden auf hohem Niveau Legs, weil sie dir eine zusätzliche Chance auf einen frühen Check geben.</p>` },
        { titel: 'Fehlwurf-Planung: warum Standardwege so sind, wie sie sind', html: `<p>Ein guter Checkout-Weg ist nicht nur der kürzeste, sondern der, der nach einem Fehlwurf noch funktioniert. Ein paar Beispiele aus den Standardwegen:</p>
<ul>
<li><b>100 = T20 D20.</b> Single 20 lässt 80. Mit zwei Darts geht weiter T20 D10 oder T16 D16.</li>
<li><b>81 = T19 D12.</b> Single 19 lässt 62. Mit zwei Darts geht T10 D16. Eine verbreitete Alternative ist T15 D18 – Single 15 lässt 66, also T10 D18.</li>
<li><b>64 = T16 D8.</b> Single 16 lässt 48. Mit zwei Darts geht 16 D16 – du bleibst also im selben Segment.</li>
<li><b>79 = T19 D11 oder T13 D20.</b> Beide sind gültig. Wer die D20 liebt, nimmt die T13, wer die Single 19 als Rettung möchte (lässt 60 = 20 D20), nimmt die T19.</li>
</ul>
<p>Erkennst du das Muster? Gute Wege lassen nach der <b>Single</b> einen Rest, der mit den verbleibenden Darts noch erreichbar ist – und zwar möglichst auf einem deiner Hauptdoppel.</p>
<p>Es gibt nicht <b>den</b> richtigen Weg. Verschiedene Schulen und Spieler wählen unterschiedliche Wege, je nach Lieblingsdoppel. Wichtig ist, dass du deine Wege vorher festlegst und nicht am Board neu erfindest. Eine einfache Übung: Nimm dir die Reste von 61 bis 100 vor und schreib zu jedem deinen Weg plus den Rest nach einem Single-Treffer auf. Wo dir der Rest nach der Single nicht gefällt, suchst du einen anderen Weg.</p>` },
        { titel: 'Der Ein-Dart-Plan: so stellst du richtig', html: `<p>Der letzte Dart einer Aufnahme ist oft der unterschätzteste. Hast du keinen Check mehr, ist seine Aufgabe nicht „irgendwas treffen“, sondern: <b>einen guten Rest für die nächste Aufnahme bauen.</b></p>
<p>Die Grundregel lautet: Mit dem letzten Dart lieber ein sicheres <b>großes Single-Feld</b> anvisieren, das einen Standardrest wie 40, 32, 36, 24 oder 16 hinterlässt, als ein riskantes Triple.</p>
<p>Ein Beispiel: 47 Rest, ein Dart in der Hand. Single 15 lässt 32 (D16), Single 7 lässt 40 (D20). Beide Felder sind groß. Ein zweites Beispiel: 51 Rest – Single 19 lässt 32, Single 11 lässt 40.</p>
<p>Und wenn der Rest über 60 liegt? Dann geht es nicht mehr um ein direktes Doppel, sondern um einen guten Zwei-Dart-Rest für die nächste Aufnahme. Bei 92 und einem Dart zum Beispiel ist die 20 richtig: Die Single lässt 72, die T20 lässt 32. Beides ist für die nächste Aufnahme ein Finish.</p>
<p>Ein häufiger Fehler ist das „Zocken“ mit dem letzten Dart: Bei 57 Rest auf die T19 zu werfen, um auf 0 zu kommen – das geht gar nicht, weil 0 ohne Doppel ein Bust ist. Richtig ist: Single 17 (Rest 40) oder Single 25 (Rest 32). Der Kopf muss bei jedem Dart wissen, was das Ziel ist. Das ist keine Begabung, sondern eingeübtes Wissen.</p>` },
        { titel: 'Bull-Finishes und Wege über die 25', html: `<p>Das Bullseye zählt als Doppel (50). Das öffnet ein paar Finishes, die du kennen solltest:</p>
<ul>
<li><b>Drei Darts:</b> 170 = T20 T20 Bull, 167 = T20 T19 Bull, 164 = T20 T18 Bull, 161 = T20 T17 Bull.</li>
<li><b>Zwei Darts:</b> 110 = T20 Bull, 107 = T19 Bull, 104 = T18 Bull, 101 = T17 Bull.</li>
<li><b>Über die Single-Bull (25):</b> 125 = 25 T20 D20, 65 = 25 D20, 61 = 25 D18.</li>
</ul>
<p>Eine Besonderheit ist die 50. Mit drei Darts in der Hand nehmen viele Spieler lieber einen Weg über ein Single, zum Beispiel 18 und D16 oder 10 und D20, weil die Single ein großes Feld ist. Mit einem einzigen Dart geht nur das Bull. Das ist eine Frage des persönlichen Geschmacks und deiner Bull-Quote – schau in deiner Statistik nach.</p>
<p>Bei den Zwei-Dart-Bull-Finishes gilt: Sie sind Notlösungen. 104 mit zwei Darts geht nur über T18 Bull. Hast du drei Darts, ist T19 15 D16 oder ein ähnlicher Weg meist die bessere Wahl, weil die Single ein viel größeres Ziel ist als das Bull.</p>
<p>Wichtig ist auch hier die Fehlwurf-Planung: Bei 170 bleibt nach einer Single 20 mit dem ersten Dart ein Rest von 150 – mit zwei Darts kein Finish mehr. Dann nutzt du die beiden übrigen Darts, um einen guten Rest für die nächste Aufnahme zu bauen, statt blind weiter aufs Bull zu zielen.</p>` },
        { titel: 'Mentales: Entscheidungen vorher treffen', html: `<p>Druck entsteht im Checkout oft nicht beim Wurf, sondern beim <b>Rechnen</b>. Wer am Board erst überlegen muss, welcher Weg sinnvoll ist, verbraucht Konzentration, die für den Wurf fehlt. Viele Trainer empfehlen deshalb: Wege vorher festlegen, damit die Entscheidung am Board keine Entscheidung mehr ist.</p>
<p>Ein guter Ablauf am Board sieht so aus:</p>
<ol>
<li><b>Rest lesen</b> und den festgelegten Weg im Kopf abrufen.</li>
<li><b>Plan B kennen:</b> Was spiele ich, wenn der erste Dart Single wird?</li>
<li><b>Abschalten:</b> Ab jetzt nur noch Routine, Zielpunkt, Wurf.</li>
</ol>
<p>Rechnen und Werfen werden also getrennt. Wer das sauber hinbekommt, wirkt am Board ruhig – nicht weil er keine Nerven hat, sondern weil er nichts mehr entscheiden muss.</p>
<p>Ein Hinweis zum Tempo: Im Checkout neigen viele Spieler dazu, entweder hektisch zu werden oder ewig zu zielen. Der Profi Stephen Bunting betont, beim eigenen Tempo zu bleiben. Wenn du merkst, dass du länger als sonst über dem Doppel „hängst“, brich den Wurf lieber ab, atme aus und starte die Routine neu. Ein bewusster Abbruch ist besser als ein Wurf, an den du nicht glaubst.</p>` }
      ],
      fehler: [
        { bild: 'Bei Resten über 100 scheitert schon der erste Dart regelmäßig', ursache: 'Du wirfst die T20 im Finish anders als im Scoring – vorsichtiger und langsamer.', korrektur: 'Gleicher Wurf wie im Scoring-Block. Das Finish beginnt erst beim Doppel.' },
        { bild: 'Mit dem letzten Dart wirfst du ein „Wunder-Triple“ statt zu stellen', ursache: 'Ungeduld: Du willst das Leg jetzt beenden.', korrektur: 'Frage vor jedem letzten Dart: Welcher Rest ist für die nächste Aufnahme am besten? Dann das große Single-Feld nehmen.' },
        { bild: 'Du überwirfst dich bei kleinen Resten (Bust)', ursache: 'Ziel nicht zu Ende gedacht – etwa T20 bei 60 Rest.', korrektur: 'Bei Resten bis 60 immer prüfen: Was passiert, wenn ich das Triple statt der Single treffe?' },
        { bild: 'Du stockst beim Rechnen und verlierst den Rhythmus', ursache: 'Wege sind nicht automatisiert.', korrektur: 'Wege-Liste 61–100 mit Plan B schreiben und täglich 5 Minuten im Kopf abfragen.' }
      ],
      merke: [
        'Zufällige Reste, echte Dart-Anzahl.',
        'Ein Dart, kein Check? So werfen, dass jeder Treffer einen guten Rest lässt.',
        'Zwei Darts: nicht checkbar sind 99, 102, 103, 105, 106, 108, 109.',
        'Erst rechnen, dann nur noch werfen.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 2 Aufnahmen T20, 2 Aufnahmen T19 und je 3 Darts auf D20, D16 und D10 – ohne Zählen.', minuten: 6 },
    drills: [
      {
        id: 't85-d1', titel: 'Checkout-Roulette 41–120', minuten: 12, prio: 1,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 120 (Zufallszahl-App oder Zettel zum Ziehen). Für jeden Rest hast du eine Aufnahme mit 3 Darts.</p>
<p>Sag vor dem ersten Dart deinen Weg laut an. Zähle die gecheckten Reste.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Wenn du nach einem Single-Treffer mit dem ersten Dart oft keinen Plan hast, fehlt dir der Plan B – sag künftig Weg und Plan B laut an.',
        varianten: { leichter: 'Reste nur zwischen 41 und 80.', schwerer: 'Reste zwischen 61 und 130.' }
      },
      {
        id: 't85-d2', titel: 'Zwei-Dart-Situationen', minuten: 10, prio: 2,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 100 (99 wird durch eine neue Zahl ersetzt). Diesmal hast du pro Rest nur <b>zwei Darts</b>.</p>
<p>Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Checks mit 2 Darts (von 20)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wenn du bei Resten über 60 oft schon den ersten Dart in die Nachbarzahl setzt, zielst du auf das Triple zu sehr am Rand – ruhiger Blick auf die Mitte des Triple-Felds.',
        varianten: { leichter: 'Reste nur zwischen 41 und 60.', schwerer: 'Reste zwischen 61 und 100.' }
      },
      {
        id: 't85-d3', titel: 'Ein-Dart-Stellen', minuten: 12, prio: 2,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 60 (die 50 wird durch eine neue Zahl ersetzt). Stell dir vor, du hast nur noch einen Dart in der Aufnahme: Wirf ihn so, dass ein gerader Rest zwischen 2 und 40 übrig bleibt.</p>
<p>Ist das gelungen, wirfst du mit zwei weiteren Darts auf das Doppel. Gezählt wird aber nur, ob das <b>Stellen</b> gelungen ist.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gelungene Setups (von 20)' },
        ziel: { leicht: 12, normal: 15, schwer: 17 },
        tipp: 'Wenn du beim Stellen oft in Nachbarzahlen landest, die einen ungeraden Rest lassen, wähle Felder, deren Nachbarn ebenfalls gute Reste lassen – etwa die 19 bei 43: Single 19 lässt 24, die Nachbarn 3 und 7 lassen 40 und 36.',
        varianten: { leichter: 'Auch ein Rest von 41 bis 50, der mit zwei Darts checkbar ist, zählt als Erfolg.', schwerer: 'Erfolg nur, wenn genau einer deiner Lieblingsreste (40, 32 oder 16) bleibt.' }
      },
      {
        id: 't85-d4', titel: '121 mit Banker (9 Darts)', minuten: 15, prio: 2,
        wie: `<p>Start bei 121. Du hast 9 Darts (3 Aufnahmen) zum Auschecken. Gecheckt: nächste Zahl (122, 123 …). Nicht gecheckt: zurück auf 121 – oder auf deinen <b>Banker</b>. Ein Banker ist eine Zahl, die du mit den ersten 3 Darts gecheckt hast; auf sie fällst du ab dann zurück.</p>
<p>Spiele 15 Minuten. Trag die höchste Zahl ein, die du gecheckt hast (0, wenn du 121 nicht geschafft hast).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (15 Minuten)' },
        ziel: { leicht: 121, normal: 123, schwer: 126 },
        tipp: 'Wenn du auf 121 immer wieder bei 61 Rest scheiterst, prüfe den Weg: 61 = 25 D18 oder T15 D8 – ein fester Weg spart den Kopf.',
        varianten: { leichter: '12 Darts pro Zahl.', schwerer: '6 Darts pro Zahl.' }
      },
      {
        id: 't85-d5', titel: 'Grindout ab 81', minuten: 12, prio: 3,
        wie: `<p>Start bei 81 Rest. Du hast 6 Darts zum Auschecken. Gecheckt: eins höher (82). Nicht gecheckt: eins tiefer (80). Checkst du mit 3 Darts oder weniger, ist diese Zahl gesichert – tiefer als sie fällst du nicht mehr.</p>
<p>Spiele 12 Minuten. Trag die höchste gecheckte Zahl ein (0, wenn nichts gecheckt).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (12 Minuten)' },
        ziel: { leicht: 82, normal: 84, schwer: 87 },
        tipp: 'Wenn du nach dem dritten Dart oft auf einem ungeraden Rest stehst, stellst du mit Dart 3 nicht bewusst – denk an den Ein-Dart-Plan.',
        varianten: { leichter: 'Start bei 61.', schwerer: 'Nur Checks mit 3 Darts zählen als Erfolg.' }
      },
      {
        id: 't85-d6', titel: 'Klammer-Leiter', minuten: 8, prio: 3,
        wie: `<p>Es gibt sieben Klammern mit Punktwert: 2–40 (1 Punkt), 41–60 (2), 61–80 (3), 81–90 (4), 91–100 (5), 101–130 (8), 131–170 (10). Start in der Klammer 41–60. Ziehe einen zufälligen Rest aus der aktuellen Klammer und checke mit 3 Darts.</p>
<p>Erfolg: Punkte der Klammer gutschreiben, eine Klammer höher. Fehlversuch: eine Klammer tiefer. Spiele 10 Checkouts und trag die Punktsumme ein. Bogey-Zahlen ziehst du neu.</p>`,
        eingabe: { typ: 'punkte', label: 'Punkte nach 10 Checkouts' },
        ziel: { leicht: 8, normal: 12, schwer: 18 },
        tipp: 'Landest du immer wieder in der untersten Klammer, ist dein Doppel der Engpass – nicht das Rechnen. Dann gehört mehr Doppel-Block in deine Woche.',
        varianten: { leichter: '6 Darts pro Checkout.', schwerer: '20 Checkouts – Ziel mal zwei.' }
      },
      {
        id: 't85-d7', titel: 'Shooting Gallery 121–130', minuten: 18, prio: 3,
        wie: `<p>Checke der Reihe nach 121, 122 … bis 130 mit jeweils höchstens 9 Darts. Wertung pro Zahl: Check mit 3 Darts = 12 Punkte, mit 4–6 Darts = 6 Punkte, mit 7–9 Darts = 1 Punkt, nicht gecheckt = 0.</p>
<p>Trag die Gesamtpunkte ein (max. 120).</p>`,
        eingabe: { typ: 'punkte', max: 120, label: 'Punkte (121 bis 130)' },
        ziel: { leicht: 8, normal: 15, schwer: 25 },
        tipp: 'Wenn du nach dem ersten Treffer zu Resten wie 61 oder 67 kommst und dann scheiterst, fehlen dir sichere Zwei-Dart-Wege – 67 = T17 D8, 61 = 25 D18 oder T15 D8.',
        varianten: { leichter: '101 bis 110 statt 121 bis 130.', schwerer: '131 bis 140 (Bogeys gibt es dort keine).' }
      }
    ],
    challenge: {
      id: 't85-c', titel: 'Catch 40 kompakt: 61–70', minuten: 12,
      wie: `<p>Checke die Reste 61, 62 … bis 70 der Reihe nach, mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt, nicht gecheckt = 0.</p>
<p>Trag die Gesamtpunkte ein (max. 30).</p>`,
      eingabe: { typ: 'punkte', max: 30, label: 'Catch-40-Punkte (61–70)' },
      medaillen: { bronze: 6, silber: 9, gold: 13 }
    },
    reflexion: 'In welcher Situation hast du dich heute richtig entschieden, nicht auf das Finish zu gehen, sondern zu stellen?',
    hausaufgabe: 'Schreib für die Reste 61 bis 100 deinen Weg und deinen Plan B nach einem Single-Treffer auf. Markiere alle Zahlen, bei denen du unsicher warst.'
  },
{
    tag: 86, stufe: 5, titel: 'Druckkammer: Doppel und Finish mit Konsequenz', fokus: 'doppel', minuten: 55, test: false,
    lektion: {
      html: `<p>An Tag 84 hast du deine Doppelquote gemessen, gestern deine Finishes unter Realbedingungen. Beides geschah in Ruhe: Ein verfehlter Dart kostete dich nichts außer einem Strich in der Liste. Im Match ist das anders. Dort hängt an jedem Doppel-Dart ein Leg – und genau dieses Gefühl holst du dir heute ins Training.</p>
<p>Die Idee dahinter ist gut belegt. In einer bekannten Darts-Studie von Oudejans und Pijpers (2010) trainierte eine Gruppe von Anfängern unter leichter Angst, eine andere normal. Im Test unter hoher Angst hielt die erste Gruppe ihre Leistung, die zweite fiel ab. Leichter Druck im Training macht dich robuster für echten Druck im Wettkampf.</p>
<p>Wie baust du Druck, wenn du allein am Board stehst? Mit <b>Konsequenzen</b>. Viele bekannte Trainingsspiele arbeiten genau so:</p>
<ul>
<li><b>Zurückfallen:</b> Ein Fehlversuch wirft dich in einer Leiter zurück – bei „Doubles Lock“ bis zum letzten gesicherten Doppel.</li>
<li><b>Leben:</b> Du hast nur eine begrenzte Zahl an Fehlversuchen, wie bei „Five Checkouts“.</li>
<li><b>Neustart:</b> Ein einziger Fehler und die Serie beginnt von vorn.</li>
<li><b>Strafe:</b> Ein Fehlversuch kostet Zusatzaufgaben, etwa ein paar Aufnahmen auf die T20.</li>
</ul>
<p>Eine besonders lehrreiche Konsequenz stammt von Paul Nicholson: Bei seiner Übung „Advanced Doubles – No Splits“ kostet ein Dart, der <b>innen</b> in der Single landet, Fortschritt, ein Dart <b>außen</b> im Aus dagegen nichts. Das spiegelt das echte Spiel: Ein Dart im Aus lässt deinen Rest unverändert, ein Dart in der Single verändert ihn – bei 40 Rest stehst du nach der Single 20 plötzlich auf 20. Die Übung zwingt dich, auf die Mitte des Doppelfelds zu zielen statt ängstlich auf den inneren Draht.</p>
<p>Wichtig ist das richtige Maß. Druck soll dich fordern, nicht zerbrechen. Wenn deine Werte unter einer Konsequenz völlig einbrechen, nimm die leichtere Variante. Die Regel aus dem Krafttraining gilt auch hier: Die Belastung wächst mit dir.</p>
<p>Und noch ein beruhigender Gedanke für alle, die unter Druck nervös werden: Große Auswertungen von Profi-Daten zeigen, dass geübte Spieler im Schnitt unter Druck nicht schlechter werfen. Druck fühlt sich groß an, messbar ist er bei Geübten oft klein. Das ist kein Talent, sondern Gewöhnung – und an die gewöhnst du dich heute.</p>
<p>Notiere dir bei jeder Übung, ob du in der Druckphase anders wirfst: langsamer, schneller, verkrampfter. Morgen liest du deine Statistik und vergleichst Trainings- und Spielquote. Was du heute über dich lernst, hilft dir, die Zahlen von morgen richtig zu deuten.</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Was die Druck-Forschung im Darts zeigt', html: `<p>Darts ist eine der wenigen Sportarten, in denen Druck sehr genau gemessen werden kann: Jeder Wurf hat ein Ziel, und es ist klar, wann es um ein Leg geht. Entsprechend gibt es einige interessante Arbeiten.</p>
<p><b>Training unter Angst:</b> Oudejans und Pijpers ließen Darts-Anfänger auf geringer Höhe an einer Kletterwand trainieren – also unter leichter Angst. Eine Kontrollgruppe übte normal am Boden. Im Test unter hoher Angst hielt die Klettergruppe ihre Leistung, die Kontrollgruppe fiel ab.</p>
<p><b>Profis unter Druck:</b> Eine Bielefelder Forschungsgruppe um Ötting wertete über 32.000 Checkout-Würfe von 122 PDC-Spielern aus. Im Schnitt fand sie keinen Leistungsabfall unter Druck, aber auch kein „Über-sich-Hinauswachsen“. Einzelne Spieler wichen ab. Eine weitere, noch nicht begutachtete Auswertung derselben Forschergruppe fand sogar, dass fast alle untersuchten Spieler unter Druck leicht besser warfen.</p>
<p>Was folgt daraus? Die Profis in diesen Daten üben seit Jahren täglich unter Druck. Wer das tut, bricht im Schnitt nicht ein. Die Akademie kann dir nicht versprechen, dass du nie wieder nervös wirst. Sie kann dir aber zeigen, wie du Druck regelmäßig trainierst, damit er sich vertraut anfühlt.</p>
<p>Zwei Hinweise zur Einordnung: Die Kletterwand-Studie arbeitete mit Anfängern und einer kleinen Stichprobe. Und Profi-Daten sagen etwas über Profis, nicht automatisch über Ligaspieler. Die Richtung ist aber stimmig – und sie passt zu dem, was viele Trainer seit Langem empfehlen.</p>` },
        { titel: 'Übungs-Hintergrund: die Werkzeuge der Druckkammer', html: `<p>Die heutigen Drills kommen aus verschiedenen Quellen und setzen Druck jeweils anders:</p>
<ul>
<li><b>Doubles Lock</b> (beschrieben auf GoDartsPro): von der D20 abwärts. Mindestens ein Treffer bringt dich weiter, eine Aufnahme ohne Treffer wirft dich zurück. Zwei Treffer in einer Aufnahme „sperren“ dein Doppel – hinter diese Stelle fällst du nicht mehr zurück. Die Quellen beschreiben das Sperren nicht ganz einheitlich; die Akademie legt sich auf diese Lesart fest.</li>
<li><b>Advanced Doubles – No Splits</b> (Paul Nicholson): D1 bis D20 und Bull. Ein Dart innen in der Single kostet Fortschritt, ein Dart außen nicht. Nicholson schreibt, dass er selbst Tage bis Wochen für diese Übung brauchte und dass auch Spitzenspieler Mühe hätten. Du spielst deshalb die leichtere Fassung, in der es nur ein Doppel zurückgeht.</li>
<li><b>Five Checkouts:</b> fünf zufällige Finishes, je drei Darts, mit Leben. Eine Fan-Seite beschreibt dazu Stufen vom Einsteiger bis zum Profi; die Stufe „Expert“ mit Resten von 41 bis 99 und drei Leben passt gut zu Stufe 5.</li>
<li><b>Hubbe</b> (GoDartsPro): Finishes ab 101 mit je drei Darts. Punkte gibt es nicht nur für den Check, sondern auch dafür, dass du überhaupt einen Dart aufs Doppel bekommst oder ein Doppel stehen lässt.</li>
<li><b>NDR:</b> eine Übung mit „leichten“ und „schweren“ Doppel-Sets. Heute spielst du die schweren.</li>
</ul>
<p>Die Druckleiter mit Strafe und der Drill „Der erste Dart muss sitzen“ sind dagegen Kurs-Eigenbauten. Sie kombinieren belegte Bausteine – Neustart, Strafe, „letzter Dart zählt“ – zu Übungen, die gut in eine Tageseinheit passen. Verkaufe sie also nicht als Profi-Übungen, wenn du sie im Verein weitergibst.</p>` },
        { titel: 'Taktik: Innen oder außen – wohin darf ein Fehlwurf gehen?', html: `<p>Kein Spieler trifft jedes Doppel. Die Frage ist deshalb nicht nur „Wie oft treffe ich?“, sondern auch „Wo landen meine Fehlwürfe – und was kosten sie?“</p>
<p>Ein Dart, der das Doppel <b>außen</b> verfehlt, landet im Aus. Er bringt keine Punkte, aber dein Rest bleibt gleich. Bei 32 Rest stehst du danach immer noch auf 32 und hast denselben Wurf noch einmal.</p>
<p>Ein Dart, der das Doppel <b>innen</b> verfehlt, landet in der Single. Dann ändert sich dein Rest:</p>
<ul>
<li>Bei 32 bleibt 16 – kein Problem, D8.</li>
<li>Bei 40 bleibt 20 – D10, ebenfalls gut.</li>
<li>Bei 36 bleibt 18 – D9, ein ungeliebtes Doppel.</li>
<li>Bei 38 bleibt 19 – ungerade, du brauchst einen Setup-Dart.</li>
</ul>
<p>Daraus ergibt sich eine einfache Faustregel: <b>Ziele auf die Mitte des Doppelfelds.</b> Wer aus Angst vor dem Aus auf den inneren Draht zielt, produziert viele Single-Treffer und damit viele unbequeme Reste. Ein Dart im Aus kostet bei Double-Out nur den Dart selbst.</p>
<p>Bei seitlichen Fehlwürfen sieht es wieder anders aus: Bei 32 Rest landet ein Dart links in der 8 (Rest 24, gerade) oder rechts in der 7 (Rest 25, ungerade). Deshalb lohnt es sich, die eigenen Fehlwurf-Richtungen zu kennen. Genau dafür ist die No-Splits-Übung heute da: Sie macht dir jeden inneren Fehlwurf schmerzhaft bewusst. Notiere nach der Übung, ob deine Fehlwürfe eher innen, außen oder seitlich lagen – dieses Muster nimmst du morgen mit in deine Statistik-Analyse.</p>` },
        { titel: 'Mentales: Was im Körper passiert, wenn es zählt', html: `<p>Sobald an einem Dart etwas hängt, reagiert dein Körper: Das Herz schlägt schneller, die Hände werden feucht, die Atmung wird flacher. Das ist keine Schwäche, sondern normale Aktivierung. Dein Körper bereitet sich auf eine wichtige Aufgabe vor.</p>
<p>Problematisch wird es erst, wenn die Aktivierung deinen Wurf verändert. Typische Zeichen:</p>
<ul>
<li>Du <b>greifst fester</b>, ohne es zu merken.</li>
<li>Du <b>wirfst langsamer</b> und „schiebst“ den Dart, statt ihn fliegen zu lassen.</li>
<li>Du <b>zielst länger</b> als sonst und hängst über dem Doppel.</li>
<li>Du <b>wirfst schneller</b>, um die unangenehme Situation hinter dich zu bringen.</li>
</ul>
<p>Deine Werkzeuge kennst du: die Vorwurf-Routine, den bewussten Ausatmer und den 3-R-Reset nach Fehlern. Eine Meta-Analyse von Rupprecht und Kollegen (2021) über 15 Sportarten zeigte, dass Sportler mit fester Routine besser abschneiden – auch unter Druck. Die Routine ist also dein Anker, wenn der Körper unruhig wird.</p>
<p>Heute kannst du etwas Wertvolles beobachten: Wie verändert sich dein Wurf, wenn eine Konsequenz droht? Achte besonders auf den Griff. Viele Spieler merken erst in solchen Übungen, dass sie unter Druck deutlich fester zupacken. Ein einziges Wort als Cue – zum Beispiel „locker“ – kann hier schon helfen.</p>
<p>Und wenn du merkst, dass du über dem Doppel „hängst“: Brich den Wurf ab, atme aus, starte die Routine neu. Ein bewusster Abbruch ist besser als ein Dart, an den du nicht glaubst.</p>` }
      ],
      fehler: [
        { bild: 'Viele Doppel-Fehlwürfe landen innen in der Single', ursache: 'Ängstliches Zielen auf den inneren Draht, um das Aus zu vermeiden.', korrektur: 'Zielpunkt Mitte des Doppelfelds. Ein Dart im Aus lässt den Rest unverändert, ein Dart innen verändert ihn.' },
        { bild: 'Sobald eine Konsequenz droht, wird der Wurf langsamer und „geschoben“', ursache: 'Fester Griff und Vorsicht unter Druck.', korrektur: 'Cue-Wort „locker“, bewusster Ausatmer, normales Tempo halten.' },
        { bild: 'Nach einem Rückfall in der Leiter folgen sofort weitere Fehlversuche', ursache: 'Ärger über den Rückschritt wird in die nächste Aufnahme mitgenommen.', korrektur: '3-R-Reset vor der nächsten Aufnahme: Registrieren, Rausatmen, Routine.' },
        { bild: 'Unter Druck brichst du völlig ein und verlierst die Lust', ursache: 'Die Konsequenz ist für dein aktuelles Niveau zu hart.', korrektur: 'Leichtere Variante wählen und die Härte über Wochen steigern.' }
      ],
      merke: [
        'Leichter Druck im Training macht dich robuster für echten Druck.',
        'Außen verfehlen kostet nur den Dart – innen verändert den Rest.',
        'Unter Druck lockerer greifen, nicht fester.',
        'Die Härte der Konsequenz wächst mit dir.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann je 6 Darts locker auf D20, D16 und D8 und zum Schluss 2 Aufnahmen auf die T20 – ohne Zählen und ohne Druck.', minuten: 7 },
    drills: [
      {
        id: 't86-d1', titel: 'Doubles Lock: von der D20 abwärts', minuten: 12, prio: 1,
        wie: `<p>Start auf der D20, dann D19, D18 … bis D1. Pro Doppel wirfst du eine Aufnahme (3 Darts). Mindestens ein Treffer: weiter zum nächsten Doppel. Kein Treffer: zurück auf die D20 – oder auf das Doppel direkt nach deiner letzten Sperre. Zwei oder drei Treffer in einer Aufnahme <b>sperren</b> das Doppel: Hinter diese Stelle fällst du nicht mehr zurück.</p>
<p>Spiele 20 Aufnahmen. Trag ein, wie viele Doppel du am Ende geschafft hast (max. 20).</p>`,
        eingabe: { typ: 'punkte', max: 20, label: 'Geschaffte Doppel nach 20 Aufnahmen' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Fällst du immer wieder am selben Doppel zurück, notiere es – das ist dein Kandidat für einen eigenen Block, nicht für mehr Wut.',
        varianten: { leichter: 'Kein Treffer kostet nur ein Doppel (zurück auf das vorige).', schwerer: 'Ohne Sperren – jeder Fehlversuch führt zurück auf die D20.' }
      },
      {
        id: 't86-d2', titel: 'No Splits (leichte Fassung nach Nicholson)', minuten: 15, prio: 2,
        wie: `<p>Arbeite dich von der D1 bis zur D20 und zum Schluss zum Bull vor, mit beliebig vielen Darts pro Doppel. Treffer: nächstes Doppel. Dart <b>außen</b> im Aus oder seitlich im Nachbarfeld: keine Strafe. Dart <b>innen</b> in der Single der Zahl: ein Doppel zurück (auf der D1 bleibst du stehen).</p>
<p>Spiele genau 90 Darts (30 Aufnahmen). Trag ein, wie viele Doppel du geschafft hast.</p>`,
        eingabe: { typ: 'punkte', max: 21, label: 'Geschaffte Doppel in 90 Darts (No Splits)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Sind fast alle Rückschritte innere Fehlwürfe, zielst du zu vorsichtig – leg den Zielpunkt bewusst in die Mitte des Doppelfelds, auch wenn dann mehr Darts ins Aus gehen.',
        varianten: { leichter: 'Ein innerer Fehlwurf kostet nur, wenn er der dritte Dart einer Aufnahme ist.', schwerer: 'Originalregel: Ein innerer Fehlwurf wirft dich zurück auf die D1.' }
      },
      {
        id: 't86-d3', titel: 'Five Checkouts (Stufe Expert)', minuten: 12, prio: 2,
        wie: `<p>Ziehe einen zufälligen Rest zwischen 41 und 99 (Zufallszahl-App oder Zettel). Du hast eine Aufnahme mit 3 Darts. Gecheckt: nächster Zufallsrest. Nicht gecheckt: ein Leben weg und neuer Rest. Ein Durchgang endet nach 5 Checks oder nach dem dritten verlorenen Leben.</p>
<p>Spiele zwei Durchgänge und trag die Summe der Checks ein (max. 10).</p>`,
        eingabe: { typ: 'punkte', max: 10, label: 'Checks aus zwei Durchgängen (max. 10)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wenn du nach dem zweiten verlorenen Leben deutlich länger zielst, ist das genau der Druck, den du trainieren willst – brich ab, atme aus, starte die Routine neu.',
        varianten: { leichter: 'Reste zwischen 2 und 60, fünf Leben.', schwerer: 'Profi-Stufe: ohne Leben – ein Fehlversuch beendet den Durchgang.' }
      },
      {
        id: 't86-d4', titel: 'Hubbe 101–120', minuten: 12, prio: 2,
        wie: `<p>Spiele die Reste 101 bis 120 der Reihe nach, je eine Aufnahme mit 3 Darts. Wertung pro Rest: gecheckt = 5 Punkte. Nicht gecheckt, aber mindestens einen Dart auf ein Finish-Doppel geworfen = 3 Punkte. Kein Dart aufs Doppel, aber nach den drei Darts ein Doppel-Rest (gerade bis 40 oder 50) stehen gelassen = 1 Punkt. Sonst 0.</p>
<p>Trag die Gesamtpunkte ein (max. 100).</p>`,
        eingabe: { typ: 'punkte', max: 100, label: 'Hubbe-Punkte (101–120)' },
        ziel: { leicht: 20, normal: 30, schwer: 40 },
        tipp: 'Bekommst du selten einen Dart aufs Doppel, verlierst du die Punkte schon beim ersten Triple – wirf es genauso ruhig wie im Scoring-Block.',
        varianten: { leichter: 'Reste 101 bis 110.', schwerer: 'Reste 111 bis 130.' }
      },
      {
        id: 't86-d5', titel: 'Druckleiter mit Strafe', minuten: 10, prio: 3,
        wie: `<p>Ziehe zufällige Reste zwischen 41 und 80, je eine Aufnahme mit 3 Darts. Jeder Check verlängert deine Serie. Ein Fehlversuch kostet eine Strafe – 3 Aufnahmen auf die T20 mit voller Routine – und die Serie beginnt wieder bei 0.</p>
<p>Spiele 10 Minuten. Trag deine <b>längste Serie</b> ein.</p>`,
        eingabe: { typ: 'punkte', max: 30, label: 'Längste Serie gecheckter Reste' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Nutze die Strafaufnahmen als Reset: Nach drei ruhigen Aufnahmen auf die T20 bist du wieder im Rhythmus, nicht im Ärger.',
        varianten: { leichter: 'Reste zwischen 2 und 60.', schwerer: 'Reste zwischen 61 und 100.' }
      },
      {
        id: 't86-d6', titel: 'Der erste Dart muss sitzen', minuten: 8, prio: 3,
        wie: `<p>Wirf Aufnahmen auf die D16. Die Übung endet, sobald du die D16 mit dem <b>ersten</b> Dart einer Aufnahme triffst. Treffer mit dem zweiten oder dritten Dart zählen nicht. Höchstens 15 Aufnahmen.</p>
<p>Trag ein, in welcher Aufnahme dir das gelungen ist. Hat es in 15 Aufnahmen nicht geklappt, trag 16 ein.</p>`,
        eingabe: { typ: 'darts', label: 'Aufnahmen bis zum Treffer mit dem ersten Dart' },
        ziel: { leicht: 8, normal: 5, schwer: 3 },
        tipp: 'Wird der erste Dart mit jeder Aufnahme verkrampfter, zählst du mit – schau nur auf den Zielpunkt, die Zahl der Aufnahmen kümmert dich erst am Ende.',
        varianten: { leichter: 'Auch ein Treffer mit dem zweiten Dart beendet die Übung.', schwerer: 'Zweimal hintereinander: Trag die Summe beider Durchgänge ein.' }
      },
      {
        id: 't86-d7', titel: 'NDR: die schweren Doppel', minuten: 12, prio: 3,
        wie: `<p>Die schweren Doppel der Reihe nach: D1, D3, D6, D7, D9, D11, D13, D14, D15, D17, D19 und zum Schluss das Bull. Du gehst erst weiter, wenn du das aktuelle Doppel getroffen hast (beim Bull nur das Bullseye).</p>
<p>Zähle alle Darts bis zum Ende und trag sie ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für die schweren Doppel (D1 bis Bull)' },
        ziel: { leicht: 80, normal: 65, schwer: 52 },
        tipp: 'Kosten dich die senkrechten Doppel links und rechts (D11, D14, D6) besonders viele Darts, prüfe, ob dein Oberkörper beim Zielen mitdreht.',
        varianten: { leichter: 'Ohne Bull.', schwerer: 'Nach jeder Aufnahme ohne Treffer ein Doppel zurück.' }
      }
    ],
    challenge: {
      id: 't86-c', titel: 'Die Treffer-Kette', minuten: 8,
      wie: `<p>Wirf 15 Aufnahmen, abwechselnd auf D20, D16, D10 und D8 – alle drei Darts einer Aufnahme auf dasselbe Doppel. Jede Aufnahme mit mindestens einem Treffer verlängert deine Kette. Eine Aufnahme ohne Treffer setzt sie auf 0.</p>
<p>Trag die längste Kette ein.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Längste Kette von Aufnahmen mit Treffer' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Wie verändert sich dein Wurf, wenn eine Konsequenz droht – und welches Werkzeug hat dir heute am meisten geholfen?',
    hausaufgabe: 'Schreib auf, woran du in deinem Körper merkst, dass du unter Druck stehst (Griff, Tempo, Atmung), und notiere zu jedem Zeichen dein Gegenmittel.'
  },
{
    tag: 87, stufe: 5, titel: 'Deine Statistik lesen', fokus: 'match', minuten: 55, test: false,
    lektion: {
      html: `<p>Seit Stufe 3 sammelst du Zahlen. Heute lernst du, sie zu lesen wie ein Trainer. Denn Zahlen sind nur dann wertvoll, wenn sie dir sagen, <b>was du als Nächstes trainieren solltest</b>.</p>
<p>Die vier wichtigsten Match-Kennzahlen:</p>
<ul>
<li><b>3-Dart-Average</b>: Punkte geteilt durch Darts, mal drei – über ein Leg, ein Match oder eine Woche. Er fasst Scoring und Finish in einer Zahl zusammen.</li>
<li><b>First-9-Average</b>: der Schnitt der ersten drei Aufnahmen eines Legs. Er zeigt dein reines Scoring, bevor das Finish beginnt.</li>
<li><b>Doppelquote</b>: Doppel-Treffer geteilt durch Darts aufs Doppel, mal 100.</li>
<li><b>Darts pro Leg</b>: wie viele Darts du für 501 brauchst. Die anschaulichste Zahl von allen.</li>
</ul>
<p>Spannend werden die Zahlen erst im <b>Vergleich</b>. Vier Muster kommen besonders oft vor:</p>
<ol>
<li><b>First-9 deutlich höher als der Average</b> (z. B. 75 zu 58): Dein Scoring ist gut, du verlierst Darts im Finish oder beim Stellen. Mehr Checkout-Block, Wege mit Plan B, Doppel-Volumen.</li>
<li><b>First-9 und Average nah beieinander, beide niedrig</b>: Das Scoring ist der Engpass. Mehr Scoring-Block, Gruppierung, Umschalten.</li>
<li><b>Gute Trainingsquote, schwache Spielquote</b>: Druck ist der Engpass. Routine, Atmung, Drucktraining.</li>
<li><b>Starke Schwankungen von Leg zu Leg</b>: Konstanz und Kopf. Reset-Routine, gleichmäßiges Tempo.</li>
</ol>
<p>Ein häufiger Denkfehler: sich nur über den Average zu definieren. Der Average sagt dir, <b>wie gut</b> du warst – aber nicht, <b>warum</b>. Erst die Kombination zeigt dir deinen größten Hebel.</p>
<p>Heute spielst du Legs mit voller Statistik und misst zusätzlich zwei Teilbereiche getrennt: wie schnell du von 501 auf ein Finish kommst und wie viele Darts du ab dem Finish brauchst. Danach ordnest du dich einem der vier Muster zu. Das Ergebnis brauchst du an Tag 95, wenn du deinen persönlichen Trainingsplan für die Zeit nach dem Kurs erstellst.</p>
<p>Wichtig für ehrliche Zahlen: Eine Bust-Aufnahme zählt immer mit drei Darts, auch wenn du dich schon mit dem ersten Dart überworfen hast. Und nur Darts, mit denen du hättest checken können, sind Doppel-Darts.</p>`,
      vertiefung: [
        { titel: 'Mathematik: vom Leg zum Average', html: `<p>Für ein gewonnenes 501-Leg gibt es eine einfache Umrechnung: <b>3-Dart-Average = 1503 : Darts</b> (denn 501 Punkte mal 3). Umgekehrt gilt: Darts pro Leg = 1503 : Average.</p>
<ul>
<li>30 Darts entsprechen einem Average von gut 50.</li>
<li>27 Darts entsprechen etwa 55,7.</li>
<li>24 Darts entsprechen etwa 62,6.</li>
<li>21 Darts entsprechen etwa 71,6.</li>
<li>18 Darts entsprechen 83,5, 15 Darts gut 100.</li>
</ul>
<p>Daran siehst du, wie viel ein einzelner Dart weniger wert ist: Von 27 auf 24 Darts steigt der Average um fast 7 Punkte. Und es zeigt dir, warum Legs in 24 Darts – der Meilenstein dieser Stufe – nach Erfahrungsberichten aus Kneipen- und Hobbyligen dort als konkurrenzfähig gelten.</p>
<p>Zwei Feinheiten zur Berechnung: Erstens zählt eine Bust-Aufnahme mit drei Darts, auch wenn du dich mit dem ersten Dart überworfen hast – so rechnen die gängigen Statistik-Programme. Zweitens rechnest du über mehrere Legs immer mit den Summen, nicht mit dem Mittelwert der einzelnen Leg-Averages. Beispiel: Ein Leg in 18 Darts und eines in 30 Darts ergeben zusammen 1002 Punkte in 48 Darts, also einen Average von 62,6 – nicht den Mittelwert aus 83,5 und 50,1 (66,8).</p>
<p>Auch Turnierstatistiken im Netz sind übrigens teilweise einfache Mittelwerte von Match-Averages und weichen deshalb leicht vom echten Wert ab. Wenn du dich vergleichst, rechne selbst sauber.</p>` },
        { titel: 'First-9 und Scoring bis 100: Scoring und Finish getrennt messen', html: `<p>Der Gesamt-Average vermischt zwei sehr verschiedene Fertigkeiten. Deshalb gibt es Kennzahlen, die sie trennen.</p>
<p>Der <b>First-9-Average</b> ist der Schnitt der ersten drei Aufnahmen jedes Legs. Er liegt fast immer über dem Match-Average, weil am Ende eines Legs kleine Zahlen und Doppel geworfen werden. Statistik-Apps weisen darauf hin: Ein starker First-9 bei schwacher Doppelquote zeigt ein Finish-Problem an.</p>
<p>Der frühere Profi Paul Nicholson hat eine weitere Idee vorgeschlagen: zu messen, wie schnell man überhaupt ein Doppel-Finish <b>erreicht</b>. Er zählt die Punkte bis zum ersten Doppel-Finish und rechnet daraus einen Schnitt. In seinem Beispiel erreicht ein Spieler das Finish nach 461 Punkten in 12 Darts, nach 469 in 13 und nach 465 in 18 Darts. Zusammen sind das 1395 Punkte in 43 Darts, also ein Schnitt von gut 97 pro Aufnahme. Sein Argument: Der normale Average bestraft einen Spieler, der viele Darts aufs Doppel braucht, doppelt.</p>
<p>In der Akademie nutzen wir eine vereinfachte Fassung mit zwei Zahlen:</p>
<ul>
<li><b>Scoring bis 100 Rest:</b> Wie viele Darts brauchst du von 501 bis zu einem Rest von 100 oder weniger?</li>
<li><b>Darts ab Finish:</b> Wie viele Darts brauchst du ab diesem Rest bis zum Check?</li>
</ul>
<p>Addiert ergeben beide grob deine Darts pro Leg. Getrennt zeigen sie dir, wo du Legs verlierst – und das ist die Information, die du für deinen Trainingsplan brauchst.</p>` },
        { titel: 'Wie viel Zufall steckt in deinen Zahlen?', html: `<p>Ein unbequemer, aber wichtiger Gedanke: Kleine Stichproben sind sehr zufällig. Fünf Legs sind eine Momentaufnahme, keine Wahrheit.</p>
<p>Nimm die Doppelquote. Wirfst du in fünf Legs 20 Darts aufs Doppel und triffst 5, hast du 25 %. Hättest du zufällig 3 oder 7 getroffen, was bei gleicher echter Stärke ohne Weiteres passieren kann, stünden dort 15 % oder 35 %. Der Unterschied sieht riesig aus, sagt aber nichts über deine Entwicklung.</p>
<p>Das Gleiche gilt für den Average: Ein einziges Leg mit langer Doppel-Serie kann den Schnitt von fünf Legs um mehrere Punkte drücken. Deshalb gelten für deine Statistik drei Regeln:</p>
<ul>
<li><b>Sammeln statt urteilen.</b> Aussagekräftig wird eine Zahl erst über mehrere Einheiten. Rechne zum Beispiel jede Woche den Schnitt aller Legs der Woche aus.</li>
<li><b>Trends statt Einzelwerte.</b> Schau, ob sich die Kurve über drei, vier Wochen bewegt. Ein Ausreißer nach oben oder unten ist normal.</li>
<li><b>Gleiche Bedingungen.</b> Vergleiche Legs nur mit Legs, die unter ähnlichen Umständen gespielt wurden – also nicht das erste Leg des Tages mit dem zwanzigsten.</li>
</ul>
<p>Diese Gelassenheit schützt dich vor zwei typischen Fehlern: an einem schlechten Tag alles umzustellen und an einem guten Tag zu glauben, das Problem sei gelöst. Beides passiert gerade ehrgeizigen Spielern ständig.</p>` },
        { titel: 'Profi-Wissen: Warum der Average ein schlechter Trainer ist', html: `<p>Paul Nicholson hat in einer Kolumne eine provokante These vertreten: Der Average sei für Fans und Analysen nützlich, fürs eigene Training aber oft schädlich. Spieler sollten auf gewonnene Legs und Matches schauen – der Average steige mit Training und Siegen von allein.</p>
<p>Er beschreibt außerdem ein bekanntes Phänomen: Spieler, die kurz vor einem persönlichen Meilenstein stehen – etwa zum ersten Mal einem 90er-Average –, verkrampfen und werfen schlechter. Wer während eines Matches auf seinen Schnitt schaut, denkt über das Ergebnis nach statt über den nächsten Dart.</p>
<p>Was folgt daraus für dich?</p>
<ul>
<li><b>Im Match keine Statistik im Kopf.</b> Notieren ja, bewerten nein. Die Auswertung kommt nach dem Match.</li>
<li><b>Prozessziele vor Ergebniszielen.</b> „Vor jeder Aufnahme volle Routine“ ist ein besseres Tagesziel als „heute 65 Average“. Das Ergebnis folgt dem Prozess.</li>
<li><b>Statistik als Kompass, nicht als Zeugnis.</b> Die Zahlen sagen dir, wohin du dein Training lenkst – sie sagen nichts über deinen Wert als Spieler.</li>
</ul>
<p>Das passt zur Forschung über Ziele: Konkrete Zahlenziele wirken gut, wenn du eine Aufgabe beherrschst und Rückmeldung bekommst. Unter Druck und bei komplexen Aufgaben helfen dagegen Prozess- und Lernziele oft mehr. Deshalb trennt die Akademie Training mit Zahlen und Match mit Routine.</p>` },
        { titel: 'Selbstanalyse: dein Muster und dein Hebel', html: `<p>Nimm nach dem heutigen Training deine Zahlen und gehe sie mit diesen Fragen durch:</p>
<ol>
<li><b>Wie groß ist der Abstand zwischen First-9 und Gesamtschnitt?</b> Bei vielen Ligaspielern sind 10 bis 15 Punkte normal. Deutlich mehr deutet auf Finish-Probleme.</li>
<li><b>Wie viele Darts brauchst du ab dem Finish?</b> Brauchst du ab einem Rest von 100 oder weniger regelmäßig mehr als 9 Darts, verlierst du dort die meisten Legs.</li>
<li><b>Wie liegt deine Spielquote im Vergleich zur Trainingsquote?</b> Liegt sie mehr als ein Drittel darunter, spielt der Kopf mit.</li>
<li><b>Wie stark schwanken deine Legs?</b> Liegen zwischen bestem und schlechtestem Leg mehr als 12 Darts, ist Konstanz dein Thema.</li>
</ol>
<p>Ordne dich danach einem Muster zu und schreib einen Satz in dein Protokoll: „Mein größter Hebel ist …“. Diese Grenzwerte sind Erfahrungswerte der Akademie, keine wissenschaftlichen Normen. Sie helfen dir, eine Richtung zu finden – mehr nicht.</p>
<p>Ein Tipp: Oft hat man zwei Muster gleichzeitig. Entscheide dich trotzdem für <b>eines</b>. Ein Trainingsplan, der alles auf einmal verbessern will, verbessert meist nichts richtig. Nach vier bis sechs Wochen misst du neu – vielleicht hat sich dann dein Hebel verschoben, und genau das ist ein Zeichen von Fortschritt.</p>` }
      ],
      fehler: [
        { bild: 'Nach einem guten Tag glaubst du, das Problem sei gelöst', ursache: 'Einzelwerte überbewertet – kleine Stichproben sind sehr zufällig.', korrektur: 'Nur Wochenschnitte und Trends bewerten, nie einen einzelnen Tag.' },
        { bild: 'Im Match rechnest du ständig deinen Average mit', ursache: 'Ergebnisdenken statt Prozessdenken.', korrektur: 'Im Match nur notieren, nicht bewerten. Fokus auf Routine und nächsten Dart.' },
        { bild: 'Deine Doppelquote im Spiel sieht viel zu gut oder zu schlecht aus', ursache: 'Setup-Darts mitgezählt oder Doppel-Darts vergessen.', korrektur: 'Nur Darts zählen, mit denen ein Check möglich war. Bei 48 Rest ist der Dart auf die Single 16 kein Doppel-Dart.' },
        { bild: 'Der Average fällt, obwohl du dich besser fühlst', ursache: 'Häufig eine einzelne lange Doppel-Serie, die den Schnitt drückt.', korrektur: 'Scoring bis 100 und Darts ab Finish getrennt anschauen – dann siehst du, wo es wirklich hakt.' }
      ],
      merke: [
        'Der Average sagt wie gut – die Kombination sagt warum.',
        '3-Dart-Average = 1503 : Darts pro Leg.',
        'First-9 hoch, Average niedrig: Finish trainieren.',
        'Trends über Wochen zählen, nicht einzelne Tage.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 3 Aufnahmen T20, 2 Aufnahmen T19 und je 4 Darts auf D20, D16 und D10 – wie vor einem Ligaspiel.', minuten: 8 },
    drills: [
      {
        id: 't87-d1', titel: 'Drei Legs mit voller Statistik', minuten: 15, prio: 1,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out. Notiere pro Leg: Punkte der ersten drei Aufnahmen, Darts bis zum Check, alle Darts auf ein Doppel und die Doppel-Treffer.</p>
<p>Berechne den First-9-Average: Summe der Punkte aus den ersten drei Aufnahmen aller Legs geteilt durch 9 (Aufnahmen). Trag ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'First-9-Average (3 Legs)' },
        ziel: { leicht: 58, normal: 65, schwer: 72 },
        tipp: 'Liegt dein First-9 deutlich unter deinem Scoring-Block, startest du die Legs zu nervös oder zu kalt – baue vor jedem Leg einen bewussten Ausatmer ein.',
        varianten: { leichter: 'Nur 2 Legs.', schwerer: 'Jedes Leg mit First-9 unter 60 kostet dich zur Strafe 3 Aufnahmen auf die D16 am Ende.' }
      },
      {
        id: 't87-d2', titel: 'Zwei weitere Legs: Darts pro Leg', minuten: 15, prio: 2,
        wie: `<p>Spiele 2 weitere Legs 501 mit derselben Statistik wie im ersten Drill. Rechne danach über alle 5 Legs die durchschnittliche Zahl der Darts pro Leg aus (aufrunden).</p>
<p>Die 5 Legs sind also die 3 Legs aus Drill 1 plus die 2 Legs von hier. Bust-Aufnahmen zählen mit 3 Darts.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (5 Legs)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Zieht ein einzelnes Leg den Schnitt stark nach oben, schau, woran es lag – meist ist es eine lange Serie verfehlter Doppel, kein schlechtes Scoring.',
        varianten: { leichter: '301 statt 501 – Ziel dann leicht 18, normal 16, schwer 14.', schwerer: 'Zusätzlich muss jedes Leg in höchstens 30 Darts beendet sein, sonst zählt es mit 36.' }
      },
      {
        id: 't87-d3', titel: 'Scoring bis 100 Rest', minuten: 14, prio: 2,
        wie: `<p>Starte viermal bei 501 und wirf nur, bis dein Rest 100 oder weniger beträgt. Zähle die Darts bis dahin (immer volle Aufnahmen). Das Finish spielst du hier nicht.</p>
<p>Trag den Durchschnitt der Darts über die vier Durchgänge ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 501 bis Rest ≤ 100 (Schnitt aus 4)' },
        ziel: { leicht: 21, normal: 18, schwer: 15 },
        tipp: 'Brauchst du oft eine Aufnahme mehr, weil du bei 110 oder 115 hängen bleibst, plane deine letzte Scoring-Aufnahme: Ab etwa 160 Rest lohnt der Blick auf einen guten Finish-Rest.',
        varianten: { leichter: 'Ziel: Rest von 140 oder weniger.', schwerer: 'Ziel: Rest von 80 oder weniger.' }
      },
      {
        id: 't87-d4', titel: 'Darts ab Finish', minuten: 14, prio: 2,
        wie: `<p>Erzeuge 8 zufällige Reste zwischen 61 und 100. Spiele jeden Rest bis zum Check durch (Bust zählt mit 3 Darts) und notiere die Darts.</p>
<p>Trag den Durchschnitt der Darts pro Rest ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts bis zum Check (Schnitt aus 8 Resten)' },
        ziel: { leicht: 9, normal: 7, schwer: 5 },
        tipp: 'Brauchst du nach einem Fehlwurf aufs Triple viele Darts, weil ein ungerader Rest bleibt, ändere deinen Weg: Wähle Wege, deren Single-Rest gerade ist.',
        varianten: { leichter: 'Reste zwischen 41 und 80.', schwerer: 'Reste zwischen 81 und 120.' }
      },
      {
        id: 't87-d5', titel: 'Doppel-Konto im Spielmodus', minuten: 10, prio: 3,
        wie: `<p>Erzeuge 15 zufällige gerade Reste zwischen 2 und 40. Pro Rest hast du eine Aufnahme. Bei einem Treffer ist der Rest erledigt; landet ein Dart in der Single, spielst du mit dem neuen Rest weiter (ungerade Reste erst stellen – dieser Dart zählt nicht als Doppel-Dart).</p>
<p>Zähle alle Darts aufs Doppel und alle Treffer. Trag die Doppelquote ein (Treffer : Doppel-Darts × 100).</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Spielmodus (%)' },
        ziel: { leicht: 18, normal: 24, schwer: 30 },
        tipp: 'Liegt diese Quote klar unter deinem Quoten-Test, spielt der Wechsel der Ziele eine Rolle – trainiere mehr zufällige Doppel statt fester Rotationen.',
        varianten: { leichter: 'Nur deine fünf Hauptdoppel als Reste.', schwerer: 'Reste zwischen 2 und 40 einschließlich ungerader Zahlen.' }
      },
      {
        id: 't87-d6', titel: 'Kurz-Quotentest zum Vergleich', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts auf die Rotation D20, D16, D10 (10 Durchgänge). Rechne die Quote aus und trag sie ein.</p>
<p>Vergleiche sie danach mit deiner Doppelquote aus den Legs. Der Abstand zeigt dir, wie viel dir Druck und Zielwechsel kosten.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Kurz-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Ist die Trainingsquote viel höher als die Spielquote, wirf im Training jeden Doppel-Dart mit voller Routine – als wäre es der Matchdart.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Rotation über D20, D16, D10, D8, D12 und D18 (30 Darts, 5 Durchgänge).' }
      }
    ],
    challenge: {
      id: 't87-c', titel: 'Leg-Sprint 301', minuten: 12,
      wie: `<p>Spiele 3 Legs 301 mit Double-Out direkt hintereinander. Zähle die Darts aller drei Legs zusammen (Bust zählt mit 3 Darts).</p>
<p>Trag die Gesamtzahl der Darts ein – weniger ist besser.</p>`,
      eingabe: { typ: 'darts', label: 'Darts für 3 Legs 301 (gesamt)' },
      medaillen: { bronze: 54, silber: 48, gold: 42 }
    },
    reflexion: 'Welchem der vier Muster entsprichst du – und was ist damit dein größter Hebel für die nächsten Wochen?',
    hausaufgabe: 'Schreib in dein Protokoll: „Mein größter Hebel ist …“ und begründe ihn mit zwei Zahlen von heute.'
  },
{
    tag: 88, stufe: 5, titel: 'Wochen-Benchmark: deine erste Stufe-5-Woche in Zahlen', fokus: 'mental', minuten: 60, test: false,
    lektion: {
      html: `<p>Eine Trainingswoche in Stufe 5 liegt hinter dir: Block-Training, Scoring mit Statistik, die zweite Reihe der Triple, Doppel- und Checkout-Block, die Druckkammer und gestern die Analyse deiner Statistik. Heute machst du das, was gutes Training von fleißigem Werfen unterscheidet: Du <b>misst nach</b>. Der Tag ist bewusst ruhig aufgebaut: keine neuen Techniken, keine neuen Wege, nur ehrliche Zahlen unter bekannten Bedingungen.</p>
<p>Das Prinzip kennst du schon aus dem Trainingsplan des früheren Profis Anton Pein: erst ein Test, dann gezieltes Training, dann derselbe Test noch einmal. Nur so siehst du, ob deine Arbeit wirkt. Deshalb wiederholst du heute bewusst einige Übungen aus den ersten Tagen dieser Stufe – unter möglichst gleichen Bedingungen:</p>
<ul>
<li>den <b>Scoring-Block</b> mit 15 Aufnahmen von Tag 81,</li>
<li>den <b>Quoten-Test 60</b> von Tag 84,</li>
<li>das <b>Checkout-Roulette</b> von Tag 85,</li>
<li>die <b>60er-Serie</b> von Tag 82 und zum Schluss die Revanche im <b>Block-Zweikampf</b>.</li>
</ul>
<p>Neu dazu kommt die <b>JDC Challenge</b>, ein bekannter Leistungstest aus der Nachwuchsarbeit der Junior Darts Corporation. Sie prüft in 57 Darts Scoring, Doppel und Treffsicherheit zugleich und ordnet dein Ergebnis in Farbstufen ein – eine Art Gürtelsystem für Darts.</p>
<p>Gleiche Bedingungen sind der Schlüssel. Spiele die Benchmarks nach demselben Aufwärmen, möglichst zur gleichen Tageszeit und in der Reihenfolge des Tages. Wer heute nach einem langen Arbeitstag wirft und an Tag 81 ausgeruht war, vergleicht Äpfel mit Birnen. Notiere die Bedingungen also mit.</p>
<p>Und denk an gestern: <b>Kleine Stichproben sind zufällig.</b> Liegt ein Wert heute leicht über oder unter dem ersten Versuch, ist das noch kein Trend. Aussagekräftig wird es erst, wenn sich mehrere Zahlen in dieselbe Richtung bewegen – oder wenn ein Wert sich über mehrere Wochen verändert. Ein Benchmark ist eine Messung, kein Urteil.</p>
<p>Am Ende des Tages beantwortest du drei Fragen in deinem Protokoll: Welche Zahl ist gestiegen? Welche ist gleich geblieben oder gefallen? Und welchen Block gewichtest du deshalb in der nächsten Woche stärker? Damit hast du auch eine gute Ausgangslage für morgen: Wenn du dein Material testest, brauchst du verlässliche Vergleichswerte – und genau die sammelst du heute.</p>`,
      vertiefung: [
        { titel: 'Übungs-Hintergrund: die JDC Challenge', html: `<p>Die JDC Challenge wurde im Umfeld der Junior Darts Corporation entwickelt, um die Leistung junger Spieler vergleichbar zu machen. Die Trainingsplattform GoDartsPro nennt Steve Brown als Erfinder. Der Test hat drei Teile mit zusammen 57 Darts:</p>
<ol>
<li><b>Shanghai 10 bis 15:</b> je 3 Darts auf 10, 11, 12, 13, 14 und 15. Gezählt wird der Wert des Treffers (Single, Doppel oder Triple der Zahl). Ein Shanghai – Single, Doppel und Triple derselben Zahl in einer Aufnahme – bringt 100 Bonuspunkte.</li>
<li><b>Doppel-Rundgang:</b> je 1 Dart auf D1 bis D20, dann 1 Dart aufs Bull. Jeder Doppel-Treffer zählt 50 Punkte, das Bullseye 100. Die 25 zählt nicht.</li>
<li><b>Shanghai 15 bis 20:</b> wie Teil 1, je 3 Darts auf 15, 16, 17, 18, 19 und 20. Die 15 kommt also zweimal vor.</li>
</ol>
<p>Die Quellen sind sich in einem Detail nicht ganz einig: wie das Bull im Doppelteil zählt. Die Akademie folgt GoDartsPro (Bullseye = 100), weil nur damit das dort genannte Maximum von 3380 Punkten aufgeht.</p>
<p>GoDartsPro empfiehlt, den Test oft zu spielen – mindestens zehnmal im Monat – und den <b>Monatsschnitt</b> zu bewerten, nicht einen einzelnen Durchgang. Das passt zu allem, was du über Zufall in kleinen Stichproben gelernt hast. Ein einziger Shanghai-Bonus kann ein Ergebnis um 100 Punkte verschieben.</p>
<p>Für dich ist die JDC Challenge vor allem ein schöner, wiederkehrender Wochentest: Er dauert keine zehn Minuten, verlangt jeden Bereich deines Spiels und zeigt Fortschritt in einer einzigen Zahl.</p>` },
        { titel: 'Einordnung: die Farbstufen der JDC Challenge', html: `<p>Für die JDC Challenge gibt es eine Einstufung in Farben, die GoDartsPro nach Steve Brown wiedergibt. Sie bezieht sich auf den Monatsdurchschnitt:</p>
<ul>
<li><b>Weiß</b> 0–149 (Einsteiger), <b>Lila</b> 150–299 (Anfänger),</li>
<li><b>Gelb</b> 300–449 (lokale Liga), <b>Grün</b> 450–599 (Superliga),</li>
<li><b>Blau</b> 600–699 (County), <b>Rot</b> 700–849 (Challenge Tour),</li>
<li><b>Schwarz</b> 850–1249 (Kandidat für die Q-School), <b>Gold</b> ab 1250 (Profi).</li>
</ul>
<p>Für einen Spieler in Stufe 5 mit einem Average um 60 ist der Bereich Gelb bis Grün eine realistische Größenordnung, Blau ein ehrgeiziges Ziel. Die Bezeichnungen wie „Superliga“ oder „County“ stammen aus dem englischen System; eine offizielle Entsprechung für deutsche Ligen gibt es nicht. Nimm sie als grobe Orientierung.</p>
<p>Interessant ist, wo deine Punkte herkommen. Notiere die drei Teile getrennt:</p>
<ul>
<li><b>Viele Punkte in den Shanghai-Teilen, wenige im Doppelteil:</b> Dein Scoring trägt, die Doppel bremsen. Das passt oft zu einem großen Abstand zwischen First-9 und Average.</li>
<li><b>Starker Doppelteil, schwache Shanghai-Teile:</b> Deine Gruppierung auf ungewohnten Zahlen ist der Engpass – die zweite Reihe von Tag 83 verdient mehr Zeit.</li>
<li><b>Teil 3 deutlich schwächer als Teil 1:</b> Konzentration lässt am Ende nach, obwohl die Zahlen höher sind.</li>
</ul>
<p>So wird aus einer Farbe eine Information. Und genau darum geht es heute.</p>
<p>Ein letzter Hinweis: Rechne nicht mit einem schnellen Farbwechsel. Weil die Farben auf dem Monatsschnitt beruhen, braucht es mehrere Wochen konsequenten Trainings, bis sich ein Aufstieg zuverlässig zeigt. Ein einzelner starker Durchgang ist ein schöner Moment – mehr nicht.</p>` },
        { titel: 'Methode: Benchmarks richtig vergleichen', html: `<p>Ein Benchmark ist nur so gut wie seine Bedingungen. Wer seine Werte ehrlich vergleichen will, braucht ein paar feste Regeln:</p>
<ol>
<li><b>Gleiches Aufwärmen.</b> Immer derselbe Ablauf, dieselbe Länge. Wer einmal fünf und einmal fünfzehn Minuten einwirft, misst das Aufwärmen mit.</li>
<li><b>Gleiche Reihenfolge.</b> Ein Scoring-Block nach 40 Minuten Training ist nicht mit einem nach fünf Minuten vergleichbar.</li>
<li><b>Gleiche Regeln.</b> Kein „heute zähle ich die 25 mal mit“. Die Regel von Tag 81 gilt auch heute.</li>
<li><b>Bedingungen notieren.</b> Uhrzeit, Müdigkeit, Material, Lärm. So erkennst du später, ob ein Ausreißer einen Grund hatte.</li>
</ol>
<p>Dann die Auswertung: Trage für jeden Benchmark den ersten Wert und den heutigen nebeneinander ein. Wie groß muss ein Unterschied sein, damit er etwas bedeutet? Eine einfache Faustregel: Bei Treffer-Übungen mit 40 bis 60 Darts sind Schwankungen von drei, vier Treffern allein durch Zufall völlig normal. Beim Scoring über 15 Aufnahmen schwankt der Schnitt leicht um fünf Punkte pro Aufnahme.</p>
<p>Das klingt ernüchternd, ist aber befreiend. Du musst nicht nach jedem Tag umsteuern. Ein einzelner Benchmark sagt dir, wo du ungefähr stehst. Erst die Reihe über Wochen sagt dir, wohin du dich bewegst. Wenn sich nach drei oder vier Messungen ein Wert hartnäckig nicht bewegt, ist das dagegen ein klares Signal: Dieser Block braucht mehr Zeit oder eine andere Übung.</p>` },
        { titel: 'Selbstanalyse: die Average-Lücke mit ATA messen', html: `<p>Du kennst aus Tag 87 die Idee des früheren Profis Paul Nicholson: Statt nur den Average zu messen, zählt er, wie schnell ein Spieler überhaupt ein Doppel-Finish <b>erreicht</b>. Diese Kennzahl heißt ATA – „Average To Arrive at a double“.</p>
<p>So rechnest du sie aus: Du notierst in jedem Leg die Punkte und Darts bis zu dem Moment, in dem du zum ersten Mal auf einem Rest stehst, der mit einem Dart checkbar ist (gerade Zahl bis 40 oder 50). Dann addierst du die Punkte und die Darts aller Legs und rechnest: Punkte geteilt durch Darts mal drei.</p>
<p>Nicholsons eigenes Beispiel: In drei Legs erreichte ein Spieler das Doppel nach 461 Punkten in 12 Darts, nach 469 in 13 und nach 465 in 18 Darts. Zusammen sind das 1395 Punkte in 43 Darts – ein ATA von gut 97.</p>
<p>Warum ist das nützlich? Der normale Average mischt Scoring und Doppel. Wer viele Darts aufs Doppel braucht, wird dafür im Average bestraft – obwohl sein Scoring vielleicht stark war. Die ATA trennt beides:</p>
<ul>
<li><b>ATA deutlich über dem Average:</b> Du kommst schnell aufs Doppel, verlierst aber dort viele Darts. Doppel-Block verstärken.</li>
<li><b>ATA nur knapp über dem Average:</b> Du checkst zügig, brauchst aber lange, um überhaupt hinzukommen. Scoring-Block verstärken.</li>
</ul>
<p>Für einen Spieler mit einem Average um 60 liegt die ATA typischerweise einige Punkte darüber. Die Kurs-Richtwerte im Drill sind vorsichtig geschätzt – entscheidend ist der Abstand zu deinem eigenen Average.</p>` }
      ],
      fehler: [
        { bild: 'Ein Benchmark ist schlechter als beim ersten Mal und du bist enttäuscht', ursache: 'Einzelwerte überbewertet – kleine Stichproben schwanken stark.', korrektur: 'Bedingungen prüfen, Wert notieren, nicht bewerten. Erst mehrere Messungen zeigen einen Trend.' },
        { bild: 'Du spielst die Benchmarks in anderer Reihenfolge als sonst', ursache: 'Lieblingsübungen zuerst, ungeliebte zum Schluss.', korrektur: 'Feste Reihenfolge wie im Tagesplan – nur so sind die Werte vergleichbar.' },
        { bild: 'Im Benchmark wirfst du vorsichtiger als im Training', ursache: 'Ergebnisdruck: Du willst Fortschritt sehen.', korrektur: 'Gleiche Routine, gleiches Tempo. Der Benchmark misst dein normales Spiel, nicht dein vorsichtiges.' },
        { bild: 'Du notierst nur die Gesamtzahl der JDC Challenge', ursache: 'Die Teilwerte wirken unwichtig.', korrektur: 'Teil 1, Teil 2 und Teil 3 getrennt notieren – erst die Aufteilung zeigt, wo du Punkte verlierst.' }
      ],
      merke: [
        'Test, Training, Test – nur so siehst du, ob deine Arbeit wirkt.',
        'Gleiche Bedingungen, gleiche Reihenfolge, gleiche Regeln.',
        'Ein Benchmark ist eine Messung, kein Urteil.',
        'Teilwerte zeigen mehr als die Gesamtzahl.'
      ]
    },
    aufwaermen: { text: 'Genau dasselbe Aufwärmen wie an Tag 81: 2 Minuten Schulterkreisen, Handgelenke und Finger lockern, dann 3 Aufnahmen locker auf die große 20 ohne Zählen und 3 Aufnahmen auf die T20 mit voller Routine.', minuten: 6 },
    drills: [
      {
        id: 't88-d1', titel: 'Benchmark Scoring: 15 Aufnahmen', minuten: 10, prio: 1,
        wie: `<p>Wie an Tag 81: Wirf 15 Aufnahmen (45 Darts) auf die T20. Verdeckt ein steckender Pfeil das Triple, darfst du mit den restlichen Darts dieser Aufnahme auf die T19 wechseln.</p>
<p>Notiere jede Aufnahme einzeln, teile die Summe durch 15 und runde. Trag den Wert ein und schreib den Wert von Tag 81 daneben.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'Punkte pro Aufnahme im Schnitt (15 Aufnahmen)' },
        ziel: { leicht: 58, normal: 66, schwer: 74 },
        tipp: 'Liegst du deutlich unter Tag 81, vergleiche zuerst die Bedingungen – Uhrzeit, Müdigkeit, Aufwärmen –, bevor du an deinem Wurf zweifelst.',
        varianten: { leichter: '10 Aufnahmen, Ausweichen auf die T19 jederzeit erlaubt.', schwerer: 'Kein Ausweichen – auch blockierte Darts gehen auf die T20.' }
      },
      {
        id: 't88-d2', titel: 'Benchmark Doppel: Quoten-Test 60', minuten: 12, prio: 2,
        wie: `<p>Wie an Tag 84: 60 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 15 Durchgänge. Zähle die Treffer.</p>
<p>Rechne die Quote aus (Treffer : 60 × 100, gerundet) und trag sie ein.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Quoten-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Notiere zusätzlich die Treffer je Doppel. Hat sich nur ein Doppel verändert, liegt der Grund meist dort – nicht in deiner Form insgesamt.',
        varianten: { leichter: 'Nur D20 und D16 im Wechsel.', schwerer: 'Rotation D20, D16, D10, D8, D12, D18 (60 Darts, 10 Durchgänge).' }
      },
      {
        id: 't88-d3', titel: 'JDC Challenge', minuten: 10, prio: 2,
        wie: `<p>Teil 1: je 3 Darts auf 10, 11, 12, 13, 14, 15 – Punkte nach Feldwert, Shanghai (Single, Doppel und Triple derselben Zahl in einer Aufnahme) = 100 Bonus. Teil 2: je 1 Dart auf D1 bis D20 und aufs Bull – Doppel-Treffer = 50 Punkte, Bullseye = 100. Teil 3: wie Teil 1 mit 15, 16, 17, 18, 19, 20.</p>
<p>Notiere die drei Teile getrennt und trag die Gesamtsumme ein (57 Darts).</p>`,
        eingabe: { typ: 'punkte', max: 3380, label: 'JDC-Challenge-Punkte (57 Darts)' },
        ziel: { leicht: 450, normal: 550, schwer: 700 },
        tipp: 'Bringt Teil 2 deutlich weniger als die Shanghai-Teile, gehört dein nächster Wochenschwerpunkt dem Doppel-Block.',
        varianten: { leichter: 'Im Doppelteil zählt auch die 25 (25 Punkte).', schwerer: 'Zweimal spielen – trag den schwächeren Durchgang ein.' }
      },
      {
        id: 't88-d4', titel: 'Benchmark Checkout: Roulette 41–120', minuten: 12, prio: 2,
        wie: `<p>Wie an Tag 85: Erzeuge 20 zufällige Reste zwischen 41 und 120. Für jeden Rest hast du eine Aufnahme mit 3 Darts. Sag vor dem ersten Dart Weg und Plan B laut an.</p>
<p>Zähle die gecheckten Reste und trag sie ein.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Notiere die Reste, bei denen du am Weg gezögert hast – Zögern am Board ist ein Zeichen, dass der Weg noch nicht automatisiert ist.',
        varianten: { leichter: 'Reste nur zwischen 41 und 80.', schwerer: 'Reste zwischen 61 und 130.' }
      },
      {
        id: 't88-d5', titel: 'Drei Legs mit ATA', minuten: 15, prio: 3,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out. Notiere in jedem Leg die Punkte und Darts bis zu dem Moment, in dem du zum ersten Mal auf einem Ein-Dart-Rest stehst (gerade Zahl bis 40 oder 50).</p>
<p>Addiere Punkte und Darts aller drei Legs und rechne: Punkte : Darts × 3. Trag diese ATA gerundet ein und vergleiche sie mit deinem Average.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'ATA aus 3 Legs (Punkte bis zum Doppel : Darts × 3)' },
        ziel: { leicht: 58, normal: 64, schwer: 70 },
        tipp: 'Liegt deine ATA mehr als 15 Punkte über deinem Average, verlierst du die Legs am Doppel – nicht beim Scoring.',
        varianten: { leichter: 'Zwei Legs.', schwerer: 'Fünf Legs – Bust-Aufnahmen zählen voll mit (3 Darts, 0 Punkte).' }
      },
      {
        id: 't88-d6', titel: 'Benchmark Konstanz: 60er-Serie', minuten: 15, prio: 3,
        wie: `<p>Wie an Tag 82: Wirf 25 Aufnahmen auf die T20. Jede Aufnahme mit mindestens 60 Punkten verlängert deine Serie, eine Aufnahme darunter setzt sie auf 0.</p>
<p>Trag die längste Serie ein, die dir in den 25 Aufnahmen gelungen ist.</p>`,
        eingabe: { typ: 'punkte', max: 25, label: 'Längste Serie mit 60+ (Aufnahmen in Folge)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: 'Endet die Serie fast immer an einem seitlichen Fehlwurf in die 1 oder die 5, ist Gruppierung dein Thema – nicht das Triple.',
        varianten: { leichter: 'Die Serie läuft mit 50+ weiter.', schwerer: 'Die Serie läuft nur mit 70+ weiter.' }
      },
      {
        id: 't88-d7', titel: 'Routine-Check per Video', minuten: 10, prio: 3,
        wie: `<p>Stell dein Handy so auf, dass es dich von der Seite filmt. Wirf 12 Aufnahmen auf die T20 mit voller Routine. Schau dir danach das Video an und zähle die Aufnahmen, bei denen deine Routine vollständig war und etwa gleich lang dauerte wie sonst.</p>
<p>Trag den Anteil in Prozent ein (Aufnahmen mit sauberer Routine : 12 × 100).</p>`,
        eingabe: { typ: 'prozent', label: 'Aufnahmen mit vollständiger, gleichmäßiger Routine (%)' },
        ziel: { leicht: 67, normal: 83, schwer: 92 },
        tipp: 'Wird die Routine nach einer schwachen Aufnahme kürzer, ist das ein Muster – genau dort setzt der 3-R-Reset an.',
        varianten: { leichter: 'Nur 6 Aufnahmen filmen.', schwerer: 'Zusätzlich die Zeit vom Fuß an der Linie bis zum ersten Dart messen – sie soll höchstens eine Sekunde schwanken.' }
      }
    ],
    challenge: {
      id: 't88-c', titel: 'Revanche: Block-Zweikampf', minuten: 12,
      wie: `<p>Dieselbe Challenge wie an Tag 81: Wirf zuerst 10 Aufnahmen auf die T20 und notiere die Punkte. Danach 30 Darts auf die Rotation D20, D16, D8 (10 Runden). Jeder Doppel-Treffer bringt 25 Bonuspunkte.</p>
<p>Trag die Summe ein (Scoring-Punkte plus 25 × Doppel-Treffer) und vergleiche Medaille und Punkte mit deinem ersten Versuch.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 25 × Doppel-Treffer' },
      medaillen: { bronze: 750, silber: 870, gold: 1000 }
    },
    reflexion: 'Welche Zahl hat sich seit Tag 81 am deutlichsten bewegt – und welchen Block gewichtest du deshalb in der nächsten Woche stärker?',
    hausaufgabe: 'Lege in deinem Protokoll eine Benchmark-Tabelle an: Übung, erster Wert, Wert von heute, Bedingungen. Trag morgen vor dem Materialtest kurz ein, welche Werte du als Vergleich nutzt.'
  },
{
    tag: 89, stufe: 5, titel: 'Ausrüstung feintunen', fokus: 'wurf', minuten: 50, test: false,
    lektion: {
      html: `<p>Ab einem gewissen Niveau lohnt sich ein genauer Blick auf das Material. Vorab das Wichtigste: <b>Keine Ausrüstung ersetzt Training.</b> Ein neues Set bringt dir keine zehn Punkte Average. Aber ein Setup, das zu deinem Wurf passt, kann dir helfen, konstanter zu werfen – und ein unpassendes kann dich ausbremsen.</p>
<p>Die vier Stellschrauben:</p>
<ul>
<li><b>Gewicht:</b> Die meisten Spieler werfen Steeldarts zwischen etwa 20 und 26 Gramm. Schwerere Darts fliegen tendenziell flacher und verzeihen kleine Unruhe eher, leichtere brauchen mehr Tempo und fliegen in einem höheren Bogen.</li>
<li><b>Barrel:</b> Ein hoher Wolfram-Anteil macht den Dart bei gleichem Gewicht schlanker. Schlanke Barrels stecken enger nebeneinander und blockieren seltener das Triple. Form und Griffigkeit sollten zu deinem Griff passen.</li>
<li><b>Schaft:</b> Kurz, mittel oder lang verändert Balance und Flugbild. Kurze Schäfte passen eher zu kräftigen, flachen Würfen, lange zu weichen, bogigen.</li>
<li><b>Flight:</b> Große Standard-Flights stabilisieren stark, schmale fliegen schneller und gerader. Langsame Werfer kommen oft mit größeren Flights besser zurecht.</li>
</ul>
<p>Ein Blick auf den <b>Einstichwinkel</b> hilft: Wichtiger als ein „perfekter“ Winkel ist, dass er bei allen drei Darts gleich ist. Unterschiedliche Winkel deuten eher auf einen unregelmäßigen Wurf als auf falsches Material.</p>
<p><b>So testest du richtig:</b></p>
<ol>
<li>Ändere <b>immer nur eine</b> Komponente.</li>
<li>Teste mit festen Übungen und Zahlen, nicht nach Gefühl.</li>
<li>Vergleiche über eine ordentliche Menge – als Faustregel mindestens 300 Darts je Variante, verteilt auf mehrere Tage.</li>
<li>Ändere nie kurz vor einem wichtigen Spiel oder Turnier etwas.</li>
</ol>
<p>Heute vergleichst du zwei Varianten – zum Beispiel zwei Schaftlängen oder zwei Flight-Formen – mit identischen Übungen. Der heutige Vergleich ist ein erster Hinweis. Die endgültige Entscheidung triffst du erst, wenn sich das Ergebnis über ein bis zwei Wochen bestätigt.</p>
<p>Und wenn du mit deinem Material zufrieden bist? Dann ist das ein gutes Ergebnis. Viele starke Spieler werfen jahrelang dasselbe Set. Nutze den Tag dann, um deine bisherige Wahl mit Zahlen zu bestätigen – zum Beispiel, indem du nur die Flight-Form zum Vergleich wechselst.</p>`,
      vertiefung: [
        { titel: 'Physik: Gewicht und Flugbahn', html: `<p>Steeldarts gibt es grob von 12 bis 48 Gramm, die allermeisten Spieler nutzen aber etwas zwischen 20 und 26 Gramm. Händler-Ratgeber widersprechen sich bei der Frage, womit man anfangen soll – manche empfehlen eher 22 bis 24 Gramm, andere deutlich schwerer. Eine „richtige“ Zahl gibt es nicht.</p>
<p>Was die Physik sagt: Ein schwererer Dart hat bei gleichem Tempo mehr Impuls. Kleine Störungen beim Loslassen – ein Finger, der minimal später öffnet – verändern seine Flugbahn etwas weniger. Er fliegt außerdem bei typischem Wurftempo flacher. Ein leichterer Dart reagiert empfindlicher, braucht mehr Tempo und fliegt in einem höheren Bogen. Das sind plausible Zusammenhänge, die Händler und Trainer beschreiben, keine darts-spezifischen Studien.</p>
<p>Für dich heißt das:</p>
<ul>
<li>Wirfst du eher langsam und mit Bogen, kann ein etwas leichterer Dart natürlich wirken – aber auch ein etwas schwererer kann deine Unruhe dämpfen. Testen ist der einzige Weg.</li>
<li>Gewichtssprünge von 4 oder mehr Gramm verändern deinen Wurf spürbar. Wenn du wechselst, dann in kleinen Schritten von etwa 1 bis 2 Gramm.</li>
<li>Ein neues Gewicht braucht Eingewöhnung. Die ersten Tage sagen wenig – erst nach einigen hundert Darts zeigt sich, ob es passt.</li>
</ul>
<p>Eine Studie zur Wurfbewegung nennt übrigens für einen Referenzwurf eine Abwurfgeschwindigkeit von etwa 5 Metern pro Sekunde. Das ist eine Orientierung aus einer sehr kleinen Untersuchung, kein Ziel für dich. Dein Tempo ist richtig, wenn deine Gruppe eng ist.</p>` },
        { titel: 'Barrel: Material, Form und Griff', html: `<p>Das Barrel ist der Teil, den du in der Hand hältst – und damit die wichtigste Stellschraube für dein Gefühl.</p>
<p><b>Material:</b> Hochwertige Barrels bestehen aus einer Wolfram-Legierung, meist zwischen 80 und 97 % Wolfram. Die Angabe „90 %“ bedeutet: 90 % Wolfram, der Rest ist meist Nickel. Weil Wolfram sehr dicht ist, wird der Dart bei gleichem Gewicht schlanker als ein Messing-Dart. Schlanke Darts stecken enger nebeneinander – ein echter Vorteil, wenn deine Gruppe auf der T20 eng ist.</p>
<p><b>Formen:</b></p>
<ul>
<li><b>Gerade:</b> universell, gleichmäßige Gewichtsverteilung.</li>
<li><b>Torpedo:</b> Schwerpunkt vorn, passt oft zu einem Griff weiter vorn am Barrel.</li>
<li><b>Mit Mulden:</b> geben den Fingern eine feste Position – hilfreich, wenn du jedes Mal gleich greifen willst.</li>
</ul>
<p><b>Griffigkeit:</b> Glatte Barrels lösen sauber, bieten aber wenig Halt. Ringe sind der Standard. Rändelungen geben mehr Halt, etwa bei feuchten Händen. Sehr aggressive Fräsungen halten stark, können aber den Release bremsen.</p>
<p>Eine einfache Übung zum <b>Schwerpunkt</b>: Leg den Dart quer auf deinen ausgestreckten Zeigefinger und verschiebe ihn, bis er balanciert. Dieser Punkt ist eine gute Orientierung für deinen Griff – viele Trainer empfehlen, den Daumen leicht hinter dem Schwerpunkt anzulegen. Prüfe, ob dein gewohnter Griff dazu passt.</p>` },
        { titel: 'Schaft und Flight: das Flugbild lesen', html: `<p>Schaft und Flight bestimmen, wie stabil der Dart in der Luft liegt und wie er im Board steckt. Sie sind die günstigsten Teile – und deshalb ideal zum Testen.</p>
<ul>
<li><b>Kurze Schäfte:</b> schnellerer, flacherer Flug, passen eher zu kräftigen Würfen.</li>
<li><b>Mittlere Schäfte:</b> am häufigsten, ein guter Ausgangspunkt.</li>
<li><b>Lange Schäfte:</b> mehr Stabilität, passen eher zu weichen, bogigen Würfen.</li>
<li><b>Standard-Flights:</b> größte Fläche, meiste Stabilität.</li>
<li><b>Schmale Flights:</b> weniger Luftwiderstand, schneller.</li>
<li><b>Zwischenformen</b> wie Kite oder Pear liegen dazwischen.</li>
</ul>
<p>Das <b>Flugbild</b> verrät dir viel. Steckt der Dart stark nach oben gekippt im Board, der Flight also hoch, deutet das oft auf wenig Tempo, einen hohen Bogen oder einen Release mit nach oben zeigender Spitze. Ein längerer Schaft oder ein größerer Flight kann das beruhigen – ersetzt aber keine Technikkorrektur. Steckt er stark nach unten, wird der Dart häufig eher geschoben als geworfen.</p>
<p>Ein Dart, der im Flug eiert oder sich dreht, hat meist eine von zwei Ursachen: Die Finger lösen nicht gleichzeitig, oder das Material ist beschädigt. Prüfe deshalb zuerst Flights und Schäfte auf Knicke und Lockerheit. Ein verbogener Flight erzeugt Ausreißer, die du sonst deiner Technik zuschreibst.</p>` },
        { titel: 'Spitzen, Board-Pflege und Licht', html: `<p>Ausrüstung ist mehr als der Dart. Auch Spitzen, Board und Licht beeinflussen deine Zahlen.</p>
<p><b>Spitzen:</b> Sie sollten leicht angeraut, aber nicht nadelspitz sein. Zu spitze Spitzen bohren sich tief ins Sisal und schädigen die Fasern, glatt polierte rutschen eher an Drähten ab. Hast du vermehrt Abpraller, prüfe zuerst Spitzen und Board-Zustand, bevor du an deinem Wurf zweifelst.</p>
<p><b>Board-Pflege:</b> Wer täglich trainiert, belastet die 20 und die beliebten Doppel stark. Händler empfehlen, das Board regelmäßig zu drehen: Nummernring abnehmen, Board um ein Segment versetzen, Ring wieder aufsetzen. Bei ein bis zwei Stunden Training täglich etwa wöchentlich. Außerdem: kein Wasser, keine feuchten Räume, keine direkte Sonne, Darts mit leichter Drehung herausziehen und lose Fasern mit einer Fusselrolle entfernen.</p>
<p><b>Licht:</b> Gleichmäßiges, schattenfreies Licht – heute meist ein LED-Ring um das Board – sorgt dafür, dass steckende Darts keine Schatten auf Nachbarsegmente werfen. Das hilft beim Zielen und beim ehrlichen Zählen deiner Treffer. Vermeide Gegenlicht vom Fenster.</p>
<p>Diese drei Punkte sind keine Kleinigkeiten. Ein ausgeleiertes Segment erzeugt Abpraller und verfälscht deine Statistik. Wer 100 Tage lang Zahlen sammelt, sollte sicher sein, dass sie vom Wurf kommen und nicht vom Board.</p>` },
        { titel: 'Methode: Wie du Material fair testest', html: `<p>Materialtests sind anfällig für Selbsttäuschung. Drei Effekte solltest du kennen:</p>
<ul>
<li><b>Neugier-Effekt:</b> Neues Material macht neugierig. Du wirfst konzentrierter und triffst die ersten Minuten oft besser. Das verfliegt.</li>
<li><b>Umbau-Delle:</b> Umgekehrt fühlt sich jede Änderung anfangs fremd an, und du wirfst erst einmal schlechter. Auch das ist normal und vorübergehend.</li>
<li><b>Zufall:</b> Zwei Blöcke à 20 Aufnahmen schwanken auch mit identischem Material oft um 100 bis 200 Punkte. Ein einzelner Vergleich ist kein Beweis.</li>
</ul>
<p>Ein fairer Test sieht deshalb so aus:</p>
<ol>
<li>Feste Übungen festlegen, zum Beispiel 20 Aufnahmen T20 und 45 Darts Doppel-Rotation.</li>
<li>Abwechselnd mit beiden Varianten testen – an einem Tag A zuerst, am nächsten B zuerst. So verteilt sich die Ermüdung fair.</li>
<li>Über mindestens eine Woche sammeln, bis jede Variante einige hundert Darts hat.</li>
<li>Erst dann vergleichen – und nur wechseln, wenn der Unterschied klar und dauerhaft ist.</li>
</ol>
<p>Halte zusätzlich in deinem Protokoll fest, mit welchem Setup du welche Werte geworfen hast: Gewicht, Schaft, Flight. So kannst du auch Monate später nachvollziehen, warum du dich wofür entschieden hast. Und eine Regel gilt immer: In den letzten zwei Wochen vor einem wichtigen Turnier wird nichts mehr geändert.</p>` }
      ],
      fehler: [
        { bild: 'Pfeile prallen häufig von steckenden Darts ab', ursache: 'Enge Gruppe plus breites Barrel oder ungünstige Flight-Größe – oder ein Zielpunkt direkt auf den Blocker.', korrektur: 'Erst den Zielpunkt neben dem Blocker wählen. Wenn es bleibt: schlankeres Barrel oder kürzerer Schaft testen.' },
        { bild: 'Die Darts stecken mit sehr unterschiedlichen Winkeln', ursache: 'Meist unregelmäßiges Tempo oder Release, seltener das Material.', korrektur: 'Tempo-Leiter und Nahdistanz-Release, bevor du Material änderst.' },
        { bild: 'Ein Dart pro Aufnahme fliegt auffällig anders', ursache: 'Beschädigter Flight, lockerer Schaft oder verbogene Teile.', korrektur: 'Alle drei Darts prüfen, Flights tauschen, Schäfte festziehen.' },
        { bild: 'Nach jedem Materialwechsel bist du erst begeistert, dann enttäuscht', ursache: 'Neugier-Effekt und Umbau-Delle – kurze Tests täuschen.', korrektur: 'Erst nach einigen hundert Darts je Variante entscheiden.' }
      ],
      merke: [
        'Material ersetzt kein Training.',
        'Immer nur eine Komponente ändern – und mit Zahlen testen.',
        'Gleicher Einstichwinkel ist wichtiger als der perfekte Winkel.',
        'Vor Turnieren nichts umbauen.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 4 Aufnahmen mit deinem gewohnten Setup auf die T20 und je 3 Darts auf D20 und D16. Vorher alle Flights und Schäfte auf Schäden prüfen.', minuten: 6 },
    drills: [
      {
        id: 't89-d1', titel: 'Variante A: gewohntes Setup', minuten: 12, prio: 1,
        wie: `<p>Wirf mit deinem gewohnten Setup 20 Aufnahmen auf die T20 und zähle die Punkte. Notiere zusätzlich, wie oft ein Dart von einem steckenden Pfeil abgelenkt wurde oder abgeprallt ist.</p>
<p>Trag die Gesamtpunkte ein. Das ist dein Vergleichswert.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (gewohntes Setup)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Prallen Pfeile häufig ab, prüfe erst, ob du direkt auf den Blocker zielst – ein Zielpunkt daneben löst das oft ohne neues Material.',
        varianten: { leichter: 'Nur 12 Aufnahmen.', schwerer: 'Kein Ausweichen auf die T19, auch nicht bei Blockade.' }
      },
      {
        id: 't89-d2', titel: 'Variante B: eine Änderung', minuten: 18, prio: 2,
        wie: `<p>Ändere genau eine Komponente: zum Beispiel Schaftlänge oder Flight-Form. Wirf 5 Minuten locker zum Eingewöhnen, dann 20 Aufnahmen auf die T20 und zähle die Punkte.</p>
<p>Trag die Punkte ein und vergleiche mit Variante A. Ein Unterschied unter etwa 200 Punkten ist noch kein klares Signal.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (geänderte Variante)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Ist die neue Variante sofort deutlich besser oder schlechter, sei skeptisch – kurzfristige Ausschläge sind oft Zufall oder Neugier-Effekt.',
        varianten: { leichter: 'Nur 12 Aufnahmen nach der Eingewöhnung.', schwerer: 'Morgen dieselben Blöcke in umgekehrter Reihenfolge wiederholen und die Summen vergleichen.' }
      },
      {
        id: 't89-d3', titel: 'Gruppierungs-Check', minuten: 9, prio: 2,
        wie: `<p>Wirf mit der Variante, die du gerade testest, 15 Aufnahmen auf die Mitte der großen 20 (inneres Single-Feld). Zähle die Aufnahmen, bei denen alle drei Darts im 20er-Segment stecken.</p>
<p>Achte dabei auf den Einstichwinkel: Stecken die drei Darts ähnlich?</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Aufnahmen mit allen 3 Darts in der 20 (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Fällt jeweils ein Dart seitlich heraus und steckt dabei schräg, ist meist der Release unruhig – nicht das Material.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens 2 Darts in der 20.', schwerer: 'Zähle nur Aufnahmen, bei denen alle drei Darts im inneren Single-Feld oder in der T20 stecken.' }
      },
      {
        id: 't89-d4', titel: 'Doppel mit der neuen Variante', minuten: 10, prio: 2,
        wie: `<p>Wirf mit der geänderten Variante 15 Runden auf die Rotation D20, D16, D8 (45 Darts). Zähle die Treffer und vergleiche mit deinem Doppel-Block von Tag 81.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer mit neuer Variante (von 45)' },
        ziel: { leicht: 7, normal: 9, schwer: 12 },
        tipp: 'Verändert sich vor allem die Höhe deiner Doppel-Fehlwürfe, wirkt die Änderung auf die Flugkurve – das kann gut oder schlecht sein. Notiere die Richtung.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Rotation D20, D16, D8, D10 und D3.' }
      },
      {
        id: 't89-d5', titel: 'Nahdistanz-Flugbild', minuten: 8, prio: 3,
        wie: `<p>Stell dich etwa 1,2 bis 1,5 Meter vor das Board. Wirf 30 Darts auf die T20 und achte nur auf das Flugbild: Fliegt der Dart gerade, ohne zu eiern, und sticht er sauber ein?</p>
<p>Zähle die Darts, die ohne erkennbares Wackeln gerade eingestochen sind. Danach zurück an die Abwurflinie.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Saubere Flüge aus kurzer Distanz (von 30)' },
        ziel: { leicht: 20, normal: 24, schwer: 27 },
        tipp: 'Eiert ein bestimmter Dart immer wieder, tausch Flight und Schaft dieses Darts – liegt es an allen, ist der Release der Grund.',
        varianten: { leichter: 'Distanz etwa 1 Meter.', schwerer: 'Zusätzlich muss jeder Dart im 20er-Segment landen, um zu zählen.' }
      },
      {
        id: 't89-d6', titel: 'Bull-Test mit neuem Setup', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts (10 Aufnahmen) aufs Bull mit der Variante, die du testest. Zähle nur das Bullseye.</p>
<p>Das Bull zeigt deine Streuung ehrlich in allen Richtungen und ist deshalb ein guter Zusatz-Vergleich.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30 Darts)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen die Darts mit dem neuen Setup auffällig tiefer, braucht die Variante mehr Tempo – oder sie passt nicht zu deinem Wurf.',
        varianten: { leichter: 'Die 25 zählt mit.', schwerer: '45 Darts, Ziel: leicht 3, normal 5, schwer 7.' }
      },
      {
        id: 't89-d7', titel: 'Tempo-Leiter mit Material', minuten: 10, prio: 3,
        wie: `<p>Wirf zweimal die Leiter: 9 Darts bewusst langsam, 9 Darts in deinem normalen Tempo, 9 Darts zügig – alle auf die T20 (54 Darts). Zähle die Triple-Treffer getrennt nach Tempo.</p>
<p>Trag die Triple-Treffer der Tempo-Stufe ein, bei der du am besten warst (von 18).</p>`,
        eingabe: { typ: 'treffer', von: 18, label: 'Triple-Treffer beim besten Tempo (von 18)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Ist „zügig“ deutlich besser als „normal“, wirfst du im Alltag zu vorsichtig – ein flüssiger Wurf verzeiht kleine Fehler eher.',
        varianten: { leichter: 'Ziel ist das 20er-Segment statt die T20.', schwerer: 'Drei Durchgänge (81 Darts), gezählt wird die beste Stufe (von 27).' }
      }
    ],
    challenge: {
      id: 't89-c', titel: 'Setup-Bestätigung', minuten: 11,
      wie: `<p>Wähle das Setup, das du in der nächsten Woche weiter testen willst. Wirf damit 10 Aufnahmen auf die T20 und notiere die Punkte. Danach 15 Darts auf die D16 – jeder Treffer bringt 20 Bonuspunkte.</p>
<p>Trag die Summe ein: Scoring-Punkte plus 20 × Doppel-Treffer.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 20 × D16-Treffer' },
      medaillen: { bronze: 680, silber: 780, gold: 900 }
    },
    reflexion: 'Bist du mit deinem Material zufrieden – oder gibt es genau eine Komponente, die du in den nächsten zwei Wochen fair testen willst?',
    hausaufgabe: 'Finde den Schwerpunkt deines Darts (quer auf den Zeigefinger legen) und prüfe, wo dein Daumen beim Griff liegt. Notiere Gewicht, Schaft und Flight deines Setups im Protokoll.'
  },
{
    tag: 90, stufe: 5, titel: 'Aufwärmen und Einspielen am Spieltag', fokus: 'rhythmus', minuten: 45, test: false,
    lektion: {
      html: `<p>Viele Spieler verlieren ein Match nicht im entscheidenden Leg, sondern in den ersten fünf Minuten – weil sie kalt ans Board gehen. Eine feste <b>Einspiel-Routine</b> sorgt dafür, dass du vom ersten Dart an auf deinem Niveau spielst.</p>
<p>Ein Spieltag beginnt nicht am Board, sondern vorher:</p>
<ul>
<li><b>Ausgeruht ankommen.</b> Normal schlafen, normal essen, nichts ausprobieren, was du nicht kennst.</li>
<li><b>Früh da sein.</b> Wer gehetzt ankommt, startet mit erhöhtem Puls und ohne Einwerfen.</li>
<li><b>Körper lockern.</b> Schulterkreisen, Arm pendeln, Handgelenke kreisen, Finger öffnen und schließen – gerade in kalten Hallen.</li>
</ul>
<p>Die eigentliche Einspiel-Routine sollte <b>kompakt</b> sein, denn Übungsboards sind bei Ligaspielen und Turnieren oft geteilt. Ein bewährter Ablauf für etwa zehn Minuten:</p>
<ol>
<li><b>Rhythmus</b> (2 Minuten): lockere Würfe auf die große 20, ohne Triple-Druck.</li>
<li><b>Scoring</b> (3 Minuten): T20 mit voller Routine, wie im Match.</li>
<li><b>Doppel</b> (3 Minuten): deine Hauptdoppel, je ein paar Darts.</li>
<li><b>Finish-Gefühl</b> (2 Minuten): ein, zwei typische Finishes, zum Beispiel 81 und 40.</li>
</ol>
<p>Hast du nur zwei oder drei Minuten, reduzierst du auf Rhythmus und Doppel. Wichtig: Das Einspielen soll dich <b>bereit</b> machen, nicht erschöpfen. Wer sich vor dem Match müde wirft, verliert Konzentration, wenn es zählt.</p>
<p>Genauso wichtig ist die <b>Zeit zwischen den Matches</b>. Bei Turnieren wartest du oft lange. Plane, wann du kurz vor deinem nächsten Spiel wieder einwirfst, und bleib in der Zwischenzeit locker, ohne dich in jedes Gespräch oder jedes fremde Match hineinziehen zu lassen.</p>
<p>Heute misst du, wie viel dir deine Routine bringt: einmal ganz kalt, einmal nach dem Einspielen. Erst diese Zahl macht aus einem guten Vorsatz eine echte Gewohnheit – denn wenn du siehst, dass du eingespielt deutlich mehr punktest, wirst du das Einwerfen nie wieder auslassen.</p>
<p>Zusätzlich testest du heute die Notfall-Variante mit nur drei Minuten und das Gefühl, nach einer langen Pause wieder einzusteigen. Beides gehört zu jedem echten Spieltag. Wer diese Situationen im Training schon erlebt hat, bleibt ruhig, wenn das Übungsboard besetzt ist oder sich der Spielplan verschiebt.</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Was Aufwärmen bewirkt – und was nicht', html: `<p>Ehrlich vorweg: Darts-spezifische Studien zum Aufwärmen oder zu Verletzungen gibt es praktisch nicht. Was es gibt, ist übertragbares Wissen aus anderen Wurfsportarten.</p>
<p>Im Elite-Handball wurde zum Beispiel ein kurzes, strukturiertes Schulter-Aufwärmprogramm untersucht, das dreimal pro Woche Teil des Warm-ups war. In der Gruppe mit dem Programm traten Schulterprobleme deutlich seltener auf – die Wahrscheinlichkeit sank um etwa 28 %. Darts belastet die Schulter allerdings viel geringer als Handball. Die Studie ist also nur eine Analogie, kein Beweis für Darts.</p>
<p>Was du daraus mitnehmen kannst: Ein paar Minuten Mobilisation kosten nichts und schaden nicht. Für Darts reichen zwei bis fünf Minuten: Schulterkreisen vorwärts und rückwärts, lockeres Arm-Pendeln, Handgelenke kreisen, Unterarm sanft dehnen.</p>
<p>Der zweite, wichtigere Effekt des Einspielens ist <b>motorisch und mental</b>: Du findest deinen Rhythmus, dein Auge stellt sich auf Licht und Board ein, und deine Routine läuft wieder automatisch. Viele Spieler kennen das Gefühl, dass die ersten Aufnahmen „hölzern“ sind. Genau das soll die Routine erledigen, bevor das Match beginnt.</p>
<p>Und eine Grenze, die immer gilt: <b>Schmerz ist ein Stoppsignal.</b> Kein Match und keine Challenge rechtfertigt es, mit Schmerzen in Ellenbogen oder Schulter weiterzuwerfen. Halten Beschwerden an, gehört das in ärztliche Hände.</p>` },
        { titel: 'Deine Einwurf-Sequenz bauen', html: `<p>Die Zehn-Minuten-Routine aus der Lektion ist ein Vorschlag. Deine persönliche Sequenz sollte zu dir passen – und dann immer gleich ablaufen. Ein Beispiel kennst du schon aus dem Test von Stufe 4: drei Darts aufs Bull, sechs Aufnahmen T20, dann ein Doppel-Rundgang über D20, D16, D10 und D8.</p>
<p>So baust du deine eigene:</p>
<ul>
<li><b>Beginne locker.</b> Die ersten Darts gehen auf große Ziele. Du willst Rhythmus, nicht Präzision.</li>
<li><b>Dann dein wichtigstes Scoring-Ziel.</b> Meist die T20, mit voller Routine – genau wie im Match.</li>
<li><b>Dann deine Hauptdoppel.</b> Nicht alle 21, sondern die vier, fünf, auf denen du am häufigsten checkst.</li>
<li><b>Zum Schluss ein Erfolgserlebnis.</b> Ein Finish, das du gut kannst. Der letzte Eindruck vor dem Match sollte positiv sein.</li>
</ul>
<p>Lege außerdem fest, was du <b>nicht</b> tust: keine Technik-Experimente, keine Jagd auf eine 180, kein Zählen von Treffern. Das Einspielen ist kein Test. Wer beim Einwerfen schlecht trifft und das bewertet, geht mit einem schlechten Gefühl ins Match – obwohl die Einspielwerte kaum etwas über das Match aussagen.</p>
<p>Schreib deine Sequenz auf eine kleine Karte und steck sie in dein Darts-Etui. Nach einigen Wochen brauchst du sie nicht mehr – dann läuft sie automatisch, und genau das ist das Ziel.</p>` },
        { titel: 'Rhythmus: dein Tempo als Anker', html: `<p>Ein gleichbleibender Ablauf von Dart zu Dart und von Aufnahme zu Aufnahme ist eines der stabilsten Merkmale guter Spieler. Er gibt dir unter Druck Halt, weil sich der Wurf vertraut anfühlt.</p>
<p>Aus der Forschung gibt es einen interessanten Hinweis: In einer Darts-Studie von Lohse und Kollegen (2010) verkürzte ein Fokus auf das Ziel statt auf den eigenen Körper die Vorbereitungszeit zwischen den Würfen, und die Genauigkeit wurde besser. Wie stark solche Fokus-Effekte allgemein sind, ist in der Forschung allerdings umstritten. Unumstritten ist die Praxis: Zu langes Zögern über dem Ziel hängt oft mit Überdenken und Anspannung zusammen.</p>
<p>Zwei Werkzeuge helfen, deinen Rhythmus zu finden:</p>
<ul>
<li><b>Metronom:</b> Stell eine Metronom-App auf einen ruhigen Takt, zum Beispiel einen Schlag alle vier bis fünf Sekunden, und wirf im Takt. Die genaue Zahl ist eine Kurs-Empfehlung – such dir das Tempo, das sich natürlich anfühlt.</li>
<li><b>Musik:</b> Manche Trainer empfehlen, mit Musik zu trainieren, deren Tempo zu deinem Wurf passt, und den Takt im Match im Kopf abzuspielen.</li>
</ul>
<p>Wichtig ist die Unterscheidung: Rhythmus heißt nicht schneller werfen. Der Profi Stephen Bunting betont, das <b>eigene</b> Tempo zu halten – egal, wie schnell oder langsam der Gegner spielt. Dein Rhythmus ist dein Anker, den dir niemand wegnehmen kann.</p>` },
        { titel: 'Spieltag-Logistik: Essen, Getränke, Ersatzteile', html: `<p>Viele Matches gehen wegen Kleinigkeiten verloren, die nichts mit Darts zu tun haben. Eine kurze Checkliste spart Nerven:</p>
<ul>
<li><b>Darts kontrollieren:</b> Spitzen, Schäfte festziehen, Flights auf Knicke prüfen.</li>
<li><b>Ersatz einpacken:</b> mindestens ein Satz Flights und Schäfte, ein Flight-Schutz oder Ringe, falls du sie nutzt.</li>
<li><b>Wasser:</b> Trinken hilft gegen trockene Hände und Konzentrationslöcher bei langen Abenden.</li>
<li><b>Essen:</b> eine normale, gewohnte Mahlzeit einige Stunden vorher. Kein Experiment am Spieltag.</li>
<li><b>Koffein und Alkohol:</b> so, wie du es gewohnt bist – und nüchtern spielen. Ein Koffein-Experiment am Spieltag kann deine Hand unruhig machen.</li>
<li><b>Kleidung:</b> Ärmel, die beim Wurf nicht stören. In kalten Hallen eine Jacke für die Pausen.</li>
</ul>
<p>Diese Punkte sind Erfahrungswissen, keine Gesundheitsratschläge. Sie verfolgen ein einziges Ziel: Am Board sollst du nur noch an deinen Wurf denken, nicht an einen kaputten Flight oder einen knurrenden Magen.</p>
<p>Ein letzter Tipp: Pack deine Tasche am Vorabend. Wer am Spieltag hektisch Teile sucht, nimmt diese Hektik mit ans Board. Ruhe beginnt lange vor dem ersten Dart.</p>` },
        { titel: 'Mentales: Ein- und Ausschalten zwischen den Matches', html: `<p>Ein Turnier- oder Ligaabend ist lang. Niemand kann drei Stunden am Stück voll konzentriert sein. Gute Spieler können deshalb bewusst <b>ein- und ausschalten</b>.</p>
<p>Trainer beschreiben das als Fokus-Fenster: An der Abwurflinie bist du „eingeschaltet“ – Routine, Zielpunkt, Wurf. Zwischen den Aufnahmen und zwischen den Matches schaltest du bewusst ab: Blick weg vom Board, Schultern lockern, kurz an etwas anderes denken.</p>
<p>So kann ein Plan für die Wartezeit aussehen:</p>
<ol>
<li><b>Direkt nach dem Match:</b> kurz notieren, was gut lief und was nicht. Dann abhaken.</li>
<li><b>Mittlere Phase:</b> Trinken, etwas essen, sitzen. Nicht jedes andere Match mitfiebern.</li>
<li><b>Etwa 10 bis 15 Minuten vor deinem nächsten Spiel:</b> Kurzroutine – zwei Minuten Rhythmus, zwei Minuten Doppel.</li>
<li><b>Direkt davor:</b> einmal ruhig ausatmen, Cue-Wort, Fokus auf den ersten Dart.</li>
</ol>
<p>Wer zwischen den Matches ständig „an“ bleibt, ist im dritten Match leer. Wer komplett abschaltet und kalt ans Board geht, verschenkt das erste Leg. Der Plan oben liegt dazwischen.</p>
<p>Übrigens: Diese Fähigkeit trainierst du heute schon im Kleinen. Zwischen den Drills legst du eine echte Pause ein und startest danach mit deiner Kurzroutine. Genau so fühlt sich ein Turnier an.</p>` }
      ],
      fehler: [
        { bild: 'Die ersten Aufnahmen gehen kalt deutlich zu tief', ursache: 'Muskeln und Rhythmus sind noch nicht da, der Wurf ist zu kurz.', korrektur: 'Genau dafür ist die Rhythmus-Phase: zwei Minuten lockere Würfe, bevor es zählt.' },
        { bild: 'Nach dem Einspielen bist du schlechter als kalt', ursache: 'Routine zu lang oder zu intensiv – du bist schon müde.', korrektur: 'Scoring-Teil kürzen, Pausen weglassen, nach 8–10 Minuten aufhören.' },
        { bild: 'Schlechtes Einwerfen nimmt dir die Zuversicht', ursache: 'Du bewertest die Einspielwürfe wie einen Test.', korrektur: 'Beim Einspielen nichts zählen. Das Ziel ist Bereitschaft, nicht Leistung.' },
        { bild: 'Im dritten Match des Abends fehlt die Konzentration', ursache: 'Zwischen den Matches nie abgeschaltet.', korrektur: 'Fokus-Fenster nutzen: zwischen den Matches bewusst abschalten, kurz vor dem Spiel Kurzroutine.' }
      ],
      merke: [
        'Kompakt einspielen: Rhythmus, Scoring, Doppel, Finish.',
        'Bereit machen, nicht erschöpfen.',
        'Auch für zwei Minuten einen Plan haben.',
        'Zwischen den Matches abschalten, vor dem Match einschalten.'
      ]
    },
    aufwaermen: { text: 'Heute nur Mobilisation ohne Board: Schulterkreisen, Arm-Pendeln, Handgelenke kreisen, Unterarm dehnen. Noch keinen Dart werfen – der Kaltstart gehört zur Übung.', minuten: 5 },
    drills: [
      {
        id: 't90-d1', titel: 'Kaltstart', minuten: 5, prio: 1,
        wie: `<p>Geh ohne einen einzigen Probewurf ans Board und wirf sofort 5 Aufnahmen auf die T20. Zähle die Punkte.</p>
<p>Das ist dein Kaltwert. Notiere auch, wo die Darts lagen – zu tief, zu hoch, seitlich?</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (kalt)' },
        ziel: { leicht: 250, normal: 300, schwer: 350 },
        tipp: 'Gehen die ersten Pfeile kalt deutlich zu tief, ist das normal – genau dieses Fehlerbild soll deine Einspiel-Routine beseitigen.',
        varianten: { leichter: 'Ziel ist die große 20 statt der T20 – zähle trotzdem die Punkte.', schwerer: 'Direkt danach ohne Einwerfen 3 Darts auf die D16 – ein Treffer bringt 50 Bonuspunkte.' }
      },
      {
        id: 't90-d2', titel: 'Einspielen und messen', minuten: 10, prio: 1,
        wie: `<p>Spiele deine Einspiel-Routine in Kurzform (etwa 6 Minuten): 1 Minute Rhythmus auf die große 20, 2 Minuten T20, 2 Minuten Hauptdoppel, 1 Minute ein Finish wie 81.</p>
<p>Wirf danach sofort 5 Aufnahmen auf die T20 und zähle die Punkte. Vergleiche mit dem Kaltwert.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (eingespielt)' },
        ziel: { leicht: 290, normal: 335, schwer: 380 },
        tipp: 'Ist der eingespielte Wert nicht besser als der kalte, war die Routine vielleicht zu hektisch – nimm dir für die Rhythmus-Phase bewusst Zeit.',
        varianten: { leichter: 'Routine 8 Minuten statt 6.', schwerer: 'Routine nur 3 Minuten.' }
      },
      {
        id: 't90-d3', titel: 'Notfall-Routine: drei Minuten', minuten: 10, prio: 2,
        wie: `<p>Leg 5 Minuten Pause ein, weg vom Board. Dann simulierst du einen Spieltag mit wenig Zeit: genau 3 Minuten Einwerfen (1 Minute Rhythmus, 2 Minuten Doppel).</p>
<p>Wirf danach 5 Aufnahmen auf die T20 und zähle die Punkte.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen nach Kurzroutine' },
        ziel: { leicht: 280, normal: 320, schwer: 365 },
        tipp: 'Fällt dir die Kurzroutine schwer, weil du hektisch wirst, bau einen festen Ausatmer vor der ersten Aufnahme ein – Ruhe ist wichtiger als Menge.',
        varianten: { leichter: '5 Minuten Einwerfen.', schwerer: 'Nur 2 Minuten Einwerfen, nur Doppel.' }
      },
      {
        id: 't90-d4', titel: 'Erstes Leg zählt – zweimal', minuten: 20, prio: 2,
        wie: `<p>Zweimal hintereinander: 3 Minuten Pause weg vom Board, 2 Minuten Kurzroutine, dann genau ein Leg 501 mit Double-Out – ohne Probewürfe dazwischen.</p>
<p>Trag den Durchschnitt der Darts aus beiden Legs ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts im ersten Leg (Schnitt aus 2 Starts)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Ist die erste Aufnahme oft deine schwächste, setze in der Kurzroutine die letzten Darts bewusst auf die T20 mit voller Routine – damit der Matchstart sich wie eine Fortsetzung anfühlt.',
        varianten: { leichter: '301 statt 501 (Ziel leicht 18, normal 16, schwer 14).', schwerer: 'Ein Leg gilt nur als gewonnen, wenn es in höchstens 27 Darts beendet ist – trag sonst 36 ein.' }
      },
      {
        id: 't90-d5', titel: 'Einwurf-Sequenz fürs Ligaspiel', minuten: 8, prio: 2,
        wie: `<p>Spiele eine feste Sequenz: 3 Darts aufs Bull, 6 Aufnahmen auf die T20, dann dreimal den Rundgang D20, D16, D10, D8 (12 Darts).</p>
<p>Zähle nur die Doppel-Treffer im Rundgang und trag sie ein. Die übrigen Teile werden nicht bewertet.</p>`,
        eingabe: { typ: 'treffer', von: 12, label: 'Doppel-Treffer im Rundgang (von 12)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wird dein Doppel-Rundgang nach dem Scoring-Teil schlechter, wechsle die Reihenfolge – manche Spieler brauchen das Doppel früh in der Routine.',
        varianten: { leichter: 'Rundgang nur über D20 und D16 (12 Darts).', schwerer: 'Vier Rundgänge (16 Darts), Ziel: leicht 3, normal 4, schwer 6.' }
      },
      {
        id: 't90-d6', titel: 'Ermüdungs-Check am Ende', minuten: 5, prio: 3,
        wie: `<p>Diesen Drill machst du ganz am Ende deiner Einheit: 5 Aufnahmen auf die T20, Punkte zählen.</p>
<p>Vergleiche mit deinem eingespielten Wert. Liegt er deutlich darunter, war die Einheit zu lang oder hatte zu wenige Pausen.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (Ende der Einheit)' },
        ziel: { leicht: 280, normal: 325, schwer: 370 },
        tipp: 'Fallen am Ende vor allem die dritten Darts ab, ermüdet der Griff – lockerer halten statt fester.',
        varianten: { leichter: 'Ziel ist die große 20.', schwerer: 'Zusätzlich 9 Darts auf die D16 – jeder Treffer zählt 40 Punkte extra.' }
      },
      {
        id: 't90-d7', titel: 'Rhythmus im Takt', minuten: 14, prio: 3,
        wie: `<p>Stell ein Metronom (App) auf einen ruhigen Takt, etwa einen Schlag alle 4–5 Sekunden. Wirf jeden Dart auf einen Schlag. 20 Aufnahmen auf die T20.</p>
<p>Zähle die Aufnahmen mit mindestens 60 Punkten. Passe das Tempo nach 5 Aufnahmen einmal an, falls es sich falsch anfühlt.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 60+ im Takt (von 20)' },
        ziel: { leicht: 12, normal: 14, schwer: 16 },
        tipp: 'Fühlst du dich im Takt gehetzt, ist er zu schnell – dein natürliches Tempo erkennst du daran, dass du nicht mehr an den Takt denkst.',
        varianten: { leichter: 'Ohne Metronom, aber mit innerem Zählen „eins – zwei – Wurf“.', schwerer: 'Takt einen Tick schneller als bequem, Ziel trotzdem 60+.' }
      },
      {
        id: 't90-d8', titel: 'Wiedereinstieg nach der Pause', minuten: 15, prio: 3,
        wie: `<p>Simuliere die Wartezeit im Turnier: 10 Minuten weg vom Board (sitzen, trinken). Dann 2 Minuten Kurzroutine und sofort ein Leg 301 mit Double-Out.</p>
<p>Trag die Darts ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für 301 nach der Pause' },
        ziel: { leicht: 18, normal: 15, schwer: 13 },
        tipp: 'Wenn du nach der Pause zu schnell wirst, um „wieder reinzukommen“, bremst dich ein bewusster Ausatmer vor jeder Aufnahme.',
        varianten: { leichter: '4 Minuten Kurzroutine.', schwerer: 'Ohne Kurzroutine direkt ins Leg.' }
      }
    ],
    challenge: {
      id: 't90-c', titel: 'First-9 nach dem Einspielen', minuten: 10,
      wie: `<p>Spiele 3 Leg-Starts: Pro Leg wirfst du nur die ersten 3 Aufnahmen ab 501 (9 Darts) und notierst die Punkte. Zwischen den Starts 1 Minute Pause.</p>
<p>Trag die Summe der 9 Aufnahmen ein.</p>`,
      eingabe: { typ: 'punkte', max: 1620, label: 'Punkte aus 3 × First-9' },
      medaillen: { bronze: 540, silber: 620, gold: 700 }
    },
    reflexion: 'Wie groß war der Unterschied zwischen kalt und eingespielt – und wie sieht deine persönliche Einspiel-Routine ab heute aus?',
    hausaufgabe: 'Schreib deine Einwurf-Sequenz (lange und Kurzversion) auf eine kleine Karte und steck sie in dein Darts-Etui.'
  },
{
    tag: 91, stufe: 5, titel: 'Leichter Tag: Regeneration mit Spielformen', fokus: 'rhythmus', minuten: 40, test: false,
    lektion: {
      html: `<p>Gestern hast du deine Einspiel-Routine gebaut und gemessen, wie viel sie dir bringt. Morgen wartet einer der anspruchsvollsten Tage dieser Stufe: Training unter fremden Bedingungen, mit Lärm, anderem Licht und Kamera. Dazwischen liegt heute bewusst ein <b>leichter Tag</b>.</p>
<p>Leicht heißt nicht faul. Leicht heißt: <b>weniger Druck, gleiche Qualität</b>. Du wirfst mit voller Routine, aber ohne Konsequenzen, ohne Benchmark und ohne Zahl, die du unbedingt schlagen musst. Dein Kern-Drill heute ist ein entspanntes Spiel, kein Test.</p>
<p>Warum braucht ein Trainingsplan solche Tage?</p>
<ul>
<li><b>Ermüdung zeigt sich zuerst im Release.</b> Du kennst die kleine Pilotstudie von Tag 81: Bei Profispielern zeigte ausgerechnet ein Daumenmuskel, der am Loslassen beteiligt ist, Ermüdungszeichen – und das hing mit dem Score zusammen. Feine Bewegungen leiden zuerst.</li>
<li><b>Müde Wiederholungen prägen Fehler ein.</b> Wer erschöpft weiterwirft, trainiert genau die unsaubere Bewegung, die er eigentlich loswerden will.</li>
<li><b>Der Kopf braucht Abwechslung.</b> Zehn Tage Blöcke, Statistik und Druck sind anstrengend. Spielformen halten die Freude am Werfen lebendig – und Freude ist auf Dauer der stärkste Grund, dranzubleiben.</li>
</ul>
<p>Heute spielst du deshalb klassische Trainingsspiele: Shanghai, Golf nach Paul Nicholson und eine Sprint-Fassung von Halve-It. Sie sind locker, trainieren aber nebenbei genau das, was du brauchst: Zielwechsel, Gruppierung und Treffsicherheit auf der ganzen Scheibe.</p>
<p>Dazu kommen zwei ruhige Technik-Übungen. Beim <b>Freeze</b> hältst du nach jedem Wurf die Endposition zwei Sekunden lang. Beim <b>Punkt-Fixieren</b> suchst du dir vor jedem Dart einen winzigen Zielpunkt. Beide Übungen verlangsamen dich ein wenig – genau richtig für einen Tag ohne Druck.</p>
<p>Zwei Regeln für den leichten Tag:</p>
<ol>
<li><b>Hör auf deinen Körper.</b> Ziehen Schulter oder Ellenbogen, machst du nur den Kern-Drill und die Challenge. Schmerz ist immer ein Stoppsignal.</li>
<li><b>Bewerte nichts.</b> Schreib die Zahlen auf, aber denk nicht darüber nach. Morgen wird es ernst genug.</li>
</ol>
<p>Wer heute bewusst leichter trainiert, geht morgen frischer in die schwierigen Bedingungen – und genau dort zahlt sich die Erholung aus.</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Warum Erholung zum Training gehört', html: `<p>Die Bewegungsforschung ist sich in einem Punkt ziemlich einig: <b>Verteiltes Üben schlägt geballtes Üben.</b> Eine Meta-Analyse von Lee und Genovese (1988) fand, dass Üben ohne nennenswerte Pausen sowohl die Leistung im Training als auch das Behalten verschlechtert. Das gilt nicht nur innerhalb einer Einheit, sondern auch über die Woche.</p>
<p>Praktiker sagen Ähnliches. Der Trainer Mikko Laiho empfiehlt Einheiten von etwa 45 bis 55 Minuten oder zwei Blöcke à 20 bis 25 Minuten mit kurzen Pausen, nach 45 bis 60 Minuten eine längere Pause und an einem Trainingstag höchstens etwa dreieinhalb Stunden. Das sind Erfahrungswerte, deren Begründungen zum Teil aus anderen Bereichen stammen – aber sie passen gut zur Lernforschung.</p>
<p>Für Darts selbst gibt es kaum Studien zu Belastung und Erholung. Die kleine Pilotstudie mit Profispielern (Walsh und Kollegen, 2011) liefert immerhin einen Hinweis: Ermüdung zeigte sich in einem kleinen Muskel, der am Loslassen beteiligt ist. Die Stichprobe war klein, die Botschaft trotzdem nützlich: Das Feine ermüdet vor dem Groben.</p>
<p>Was heißt das für deine Woche? Plane neben ein bis zwei trainingsfreien Tagen auch bewusst <b>leichte Tage</b> ein: kürzer, spielerischer, ohne Leistungsdruck. Ein guter Moment dafür ist direkt vor einer besonders fordernden Einheit – so wie heute vor dem Tag mit Lärm und fremdem Licht.</p>
<p>Und ein Gedanke, der viele ehrgeizige Spieler entlastet: Ein leichter Tag ist kein verlorener Tag. Dein Körper verarbeitet in den Pausen, was du in den harten Tagen geübt hast. Wer nie lockerlässt, wird nicht schneller besser, sondern schneller müde.</p>` },
        { titel: 'Übungs-Hintergrund: Shanghai, Golf und Halve-It', html: `<p>Die Spiele des Tages gehören zu den bekanntesten Trainingsformen überhaupt. Die Regeln legt die Akademie so fest, wie sie in den Quellen stehen:</p>
<ul>
<li><b>Shanghai:</b> Runde 1 ist die Zahl 1, Runde 2 die Zahl 2 und so weiter, je 3 Darts. Nur die aktive Zahl zählt, mit einfachem, doppeltem oder dreifachem Wert. Ein <b>Shanghai</b> – Single, Doppel und Triple derselben Zahl in einer Aufnahme – beendet im Partnerspiel sofort die Partie. Allein spielst du ihn als 100-Punkte-Bonus.</li>
<li><b>Golf nach Paul Nicholson:</b> 18 „Löcher“ sind die Zahlen 1 bis 18, pro Loch eine Aufnahme. Es zählt das beste Ergebnis der Aufnahme: Triple = Birdie, Doppel = Par, nur Single = Bogey, kein Treffer = Doppel-Bogey. Laut Nicholson spielen Profis etwa neun unter Par. Die Quelle sagt nicht ganz eindeutig, ob alle drei Darts zählen; die Akademie nimmt das beste Ergebnis.</li>
<li><b>Halve-It als Sprint:</b> Das Fachmagazin DartsWorld beschreibt eine schnelle Fassung mit sieben Aufgaben: 20, 19, 18, 17, ein beliebiges Doppel, ein beliebiges Triple und das Bull. Wer eine Aufgabe komplett verfehlt, halbiert seinen Stand. Den Startwert von 40 übernimmt die Akademie aus der Fassung von Paul Nicholson.</li>
</ul>
<p>Allen drei Spielen ist gemeinsam: Du wechselst ständig das Ziel. Das passt zur Lernforschung, nach der gemischtes Üben auf Dauer oft besser im Gedächtnis bleibt als immer dasselbe Ziel. Gleichzeitig nehmen sie den Druck heraus, weil ein schwacher Wurf nur eine Runde betrifft.</p>
<p>Ein kleiner Bonus: Golf und Shanghai eignen sich hervorragend für Abende mit Freunden oder im Verein. Wer Spielformen kennt, findet leichter Trainingspartner – und Training mit anderen schärft laut Nicholson die Wettkampfhärte.</p>` },
        { titel: 'Technik in Ruhe: Freeze und fester Zielpunkt', html: `<p>Ein leichter Tag ist die beste Gelegenheit, an der Feinheit zu arbeiten, ohne dass Ergebnisdruck dazwischenfunkt. Zwei Übungen eignen sich besonders.</p>
<p><b>Der Freeze:</b> Nach dem Loslassen hältst du die Endposition deines Arms zwei Sekunden lang, bis der Dart steckt und darüber hinaus. Wer das ehrlich macht, merkt schnell, ob der Arm sauber in Richtung Ziel ausschwingt oder ob er seitlich wegkippt oder früh absinkt. Der Follow-through ist der sichtbare Abdruck deines Wurfs: Was dort schief ist, war vorher schon schief.</p>
<p><b>Der feste Zielpunkt:</b> Statt „die 20“ suchst du dir vor jedem Dart einen winzigen Punkt, zum Beispiel ein Loch im Sisal mitten im Triple-Feld. Den Blick lässt du dort „einrasten“, bevor der Arm startet, und nach dem Wurf bleibt er am Ziel, bis der Dart steckt. Ehrlich gesagt: Die Forschung zum ruhigen Blick vor dem Wurf ist im Darts gemischt. Ein klarer Zielpunkt als Teil der Routine ist trotzdem gängige Trainerpraxis und gibt dir einen Anker.</p>
<p>Beide Übungen machen dich ein wenig langsamer. Das ist heute gewollt. Achte aber darauf, dass das Tempo des Wurfs selbst gleich bleibt – nur die Ruhe davor und danach wird länger.</p>
<p>Ein Tipp: Zähle bei diesen Übungen nicht Triple, sondern Darts im richtigen Segment. Du willst sehen, ob deine Gruppe enger wird, nicht ob du zufällig das kleine Triple-Feld triffst. Eine enge Gruppe im Segment ist die Grundlage für alles andere.</p>` },
        { titel: 'Mentales: Freude als Trainingsfaktor', html: `<p>Über Freude wird in Trainingsplänen selten geschrieben. Dabei ist sie einer der wichtigsten Gründe, warum Menschen über Monate und Jahre dranbleiben – oder eben nicht.</p>
<p>Die Forschung zur Gewohnheitsbildung zeigt: Eine neue Routine braucht im Mittel gut zwei Monate, bis sie weitgehend automatisch läuft, und sehr unregelmäßiges Üben verhindert die Gewohnheit. Regelmäßigkeit ist also entscheidend. Und Regelmäßigkeit fällt leichter, wenn das Training nicht nur aus Pflicht besteht.</p>
<p>Gutes Training braucht deshalb beides: Phasen mit Zahlen, Druck und Ehrgeiz – und Phasen, in denen du einfach gern wirfst. Viele erfahrene Spieler kennen das Gefühl, dass ein lockerer Abend mit Spielen plötzlich die besten Würfe der Woche bringt. Das ist kein Zufall: Ohne Druck ist der Wurf oft freier.</p>
<p>So nutzt du den heutigen Tag mental:</p>
<ul>
<li><b>Spiel, statt zu testen.</b> Die Zahlen schreibst du auf, aber du bewertest sie nicht.</li>
<li><b>Bemerke, was sich gut anfühlt.</b> Ein besonders flüssiger Wurf, ein Rhythmus, der von selbst läuft. Schreib einen Satz dazu ins Protokoll.</li>
<li><b>Nimm das Gefühl mit.</b> Erinnere dich morgen unter Lärm und fremdem Licht an diesen lockeren Wurf. Er ist derselbe – nur die Umgebung ist anders.</li>
</ul>
<p>Persönliche Bestwerte in Spielen motivieren übrigens auf Dauer stärker als Vergleiche mit anderen. Führe für Shanghai und Golf eine kleine Bestenliste. Jeder neue Eintrag ist ein Erfolg, der dir gehört.</p>` }
      ],
      fehler: [
        { bild: 'Am leichten Tag wirfst du nachlässig und ohne Routine', ursache: '„Leicht“ wird als „egal“ verstanden.', korrektur: 'Weniger Druck, gleiche Qualität: Jeder Dart bekommt deine volle Vorwurf-Routine.' },
        { bild: 'Du machst aus den Spielen wieder einen Wettkampf gegen dich selbst', ursache: 'Ehrgeiz – du willst auch heute Bestwerte sehen.', korrektur: 'Zahlen notieren, nicht bewerten. Heute zählt das Gefühl, nicht die Zahl.' },
        { bild: 'Beim Freeze sinkt der Arm sofort nach dem Loslassen ab', ursache: 'Der Wurf endet zu früh, der Arm schwingt nicht zum Ziel aus.', korrektur: 'Bewusst bis zum Ziel durchschwingen und die Endposition zwei Sekunden halten.' },
        { bild: 'Nach 20 Minuten werden Schulter oder Ellenbogen schwer', ursache: 'Ermüdung aus den letzten Tagen.', korrektur: 'Nur Kern-Drill und Challenge, dann aufhören. Schmerz ist ein Stoppsignal.' }
      ],
      merke: [
        'Leicht heißt weniger Druck, nicht weniger Qualität.',
        'Erholung ist Training – müde Wiederholungen nicht.',
        'Spielformen trainieren nebenbei Zielwechsel und Gruppierung.',
        'Freude ist der stärkste Grund, dranzubleiben.'
      ]
    },
    aufwaermen: { text: 'Heute etwas länger und ganz in Ruhe: 4 Minuten Mobilisation (Schulterkreisen vorwärts und rückwärts, Arm-Pendeln, Handgelenke kreisen, Unterarm dehnen), dann 4 Aufnahmen locker auf die große 20 ohne Zählen.', minuten: 8 },
    drills: [
      {
        id: 't91-d1', titel: 'Shanghai 1 bis 20', minuten: 10, prio: 1,
        wie: `<p>Wirf je 3 Darts auf die Zahlen 1 bis 20 – Runde 1 auf die 1, Runde 2 auf die 2 und so weiter (60 Darts). Gezählt werden nur Treffer in der aktiven Zahl, mit einfachem, doppeltem oder dreifachem Wert. Ein Shanghai (Single, Doppel und Triple derselben Zahl in einer Aufnahme) bringt 100 Bonuspunkte.</p>
<p>Ganz entspannt, aber jeder Dart mit Routine. Trag die Gesamtpunkte ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Shanghai-Punkte (1 bis 20)' },
        ziel: { leicht: 520, normal: 620, schwer: 720 },
        tipp: 'Verlierst du bei den kleinen Zahlen viele Punkte, weil die Darts in Nachbarfelder gehen, nimm dir für jede neue Zahl einen bewussten Blick auf die Feldmitte.',
        varianten: { leichter: 'Nur die Zahlen 1 bis 10 (30 Darts, Ziel: leicht 150, normal 190, schwer 230).', schwerer: '„Zahl Pflicht“: Eine Runde ohne Treffer halbiert den Gesamtstand.' }
      },
      {
        id: 't91-d2', titel: 'Golf nach Nicholson: 18 Löcher', minuten: 12, prio: 2,
        wie: `<p>Die Zahlen 1 bis 18 sind deine Löcher, pro Loch eine Aufnahme mit Ziel Triple. Es zählt der beste Dart der Aufnahme: Triple = Birdie (2 Schläge), Doppel = Par (3), nur Single = Bogey (4), kein Treffer = Doppel-Bogey (5).</p>
<p>Addiere die Schläge aller 18 Löcher und trag sie ein. Par ist 54, weniger ist besser.</p>`,
        eingabe: { typ: 'darts', label: 'Schläge für 18 Löcher (Par 54)' },
        ziel: { leicht: 60, normal: 56, schwer: 52 },
        tipp: 'Sammelst du viele Doppel-Bogeys, verlierst du Darts ins Nachbarsegment – für Golf ist eine sichere Single oft wertvoller als ein riskantes Triple.',
        varianten: { leichter: 'Anfänger-Wertung: Triple = 1, Doppel = 2, Single = 3, kein Treffer = 4 (Ziel: leicht 44, normal 40, schwer 36).', schwerer: 'Es zählt nicht der beste, sondern der letzte Dart der Aufnahme.' }
      },
      {
        id: 't91-d3', titel: 'Freeze und Fixieren', minuten: 12, prio: 2,
        wie: `<p>Wirf 4 Durchgänge à 9 Darts (36 Darts) auf die T20. Vor jedem Dart suchst du dir einen winzigen Zielpunkt in der Mitte des Triple-Felds. Nach jedem Wurf hältst du die Endposition des Arms zwei Sekunden, bis der Dart steckt.</p>
<p>Zähle alle Darts, die im 20er-Segment stecken (Single, Doppel oder Triple).</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Darts im 20er-Segment (von 36)' },
        ziel: { leicht: 23, normal: 26, schwer: 29 },
        tipp: 'Kippt der Arm beim Freeze immer zur selben Seite weg, zeigt dir das die Richtung deiner seitlichen Fehlwürfe – genau dort liegt die Korrektur.',
        varianten: { leichter: 'Nur Freeze, ohne festen Zielpunkt, auf die große 20.', schwerer: 'Gezählt werden nur Darts im inneren Single-Feld oder in der T20.' }
      },
      {
        id: 't91-d4', titel: 'Halve-It Sprint', minuten: 10, prio: 2,
        wie: `<p>Start mit 40 Punkten. Sieben Aufgaben, je eine Aufnahme: 20, 19, 18, 17, ein beliebiges Doppel, ein beliebiges Triple, Bull. Gezählt werden die Punkte der Treffer, die zur Aufgabe passen (bei „Doppel“ nur Doppel, bei „Triple“ nur Triple, beim Bull 25 oder 50). Eine Aufgabe ganz ohne passenden Treffer halbiert deinen Stand (aufrunden).</p>
<p>Spiele drei Durchgänge und trag den besten ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Bester Halve-It-Stand (aus 3 Durchgängen)' },
        ziel: { leicht: 250, normal: 350, schwer: 450 },
        tipp: 'Halbierst du fast immer beim beliebigen Doppel, wähle ein festes Lieblingsdoppel für diese Aufgabe – Entscheidungen kosten Konzentration.',
        varianten: { leichter: 'Statt halbieren nur 10 Punkte Abzug.', schwerer: 'Nur ein Durchgang zählt – der erste.' }
      },
      {
        id: 't91-d5', titel: 'Rundgang-Serie', minuten: 10, prio: 3,
        wie: `<p>Wirf je einen Dart auf die Zahlen 1, 2, 3 … 20 und dann wieder von vorn – insgesamt 60 Darts. Ziel ist jeweils das große Single-Feld der Zahl; jedes Feld der Zahl zählt als Treffer.</p>
<p>Trag die längste Serie von Treffern in Folge ein.</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Längste Serie von Treffern in Folge (60 Darts)' },
        ziel: { leicht: 10, normal: 14, schwer: 19 },
        tipp: 'Bricht die Serie oft an denselben Zahlen, hast du dort einen ungewohnten Blickwinkel – das ist ein Kandidat für dein Aufwärmen.',
        varianten: { leichter: 'Zwei Darts pro Zahl, einer davon muss treffen.', schwerer: 'Nur das innere Single-Feld (zwischen Bull und Triple) zählt.' }
      },
      {
        id: 't91-d6', titel: 'Zwei Legs ohne Druck', minuten: 14, prio: 3,
        wie: `<p>Spiele 2 Legs 501 mit Double-Out, ganz ohne Gegner und ohne Ziel. Volle Routine, aber kein Rechnen von Averages während des Legs.</p>
<p>Trag danach den Durchschnitt der Darts pro Leg ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (2 lockere Legs)' },
        ziel: { leicht: 32, normal: 28, schwer: 25 },
        tipp: 'Fühlen sich die lockeren Legs besser an als sonst, notiere, was anders ist – Tempo, Griff, Gedanken. Genau dieses Gefühl nimmst du morgen mit.',
        varianten: { leichter: '301 statt 501 (Ziel: leicht 19, normal 17, schwer 15).', schwerer: 'Jedes Leg mit einem anderen Lieblingsdoppel beenden.' }
      },
      {
        id: 't91-d7', titel: 'Lockeres Bull-Sammeln', minuten: 8, prio: 3,
        wie: `<p>Wirf 30 Darts aufs Bull. Wertung: 25 = 1 Punkt, Bullseye = 2 Punkte.</p>
<p>Trag die Punkte ein (max. 60). Ruhig, gleichmäßig, ohne Druck.</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Bull-Punkte (30 Darts, 25 = 1, 50 = 2)' },
        ziel: { leicht: 13, normal: 16, schwer: 20 },
        tipp: 'Liegen die Fehlwürfe fast alle über oder unter dem Bull, schwankt dein Tempo – ein gleich langer Rückschwung beruhigt die Höhe.',
        varianten: { leichter: '45 Darts (Ziel: leicht 20, normal 24, schwer 30).', schwerer: 'Nur das Bullseye zählt (Ziel: leicht 2, normal 3, schwer 5).' }
      }
    ],
    challenge: {
      id: 't91-c', titel: 'Sprint-Shanghai 15 bis 20', minuten: 6,
      wie: `<p>Je 3 Darts auf 15, 16, 17, 18, 19 und 20 (18 Darts). Gezählt wird der Wert der Treffer in der aktiven Zahl, ein Shanghai bringt 100 Bonuspunkte.</p>
<p>Trag die Gesamtpunkte ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Shanghai-Punkte (15 bis 20)' },
      medaillen: { bronze: 260, silber: 320, gold: 390 }
    },
    reflexion: 'Welcher Wurf hat sich heute besonders frei angefühlt – und was war in diesem Moment anders als an den Drucktagen?',
    hausaufgabe: 'Schreib einen Satz zu deinem lockersten Wurf von heute in dein Protokoll. Lies ihn morgen vor dem ersten Drill unter Lärm einmal durch.'
  },
{
    tag: 92, stufe: 5, titel: 'Fremdes Board, Licht und Lautstärke', fokus: 'zielen', minuten: 50, test: false,
    lektion: {
      html: `<p>Zu Hause kennst du jedes Detail: das Licht, die Geräusche, die Abnutzung deines Boards. In der Liga oder im Turnier ist alles anders. Spieler, die nur unter Wohlfühlbedingungen trainieren, verlieren außerhalb oft deutlich an Niveau. Heute bereitest du dich gezielt auf fremde Bedingungen vor.</p>
<p><b>1. Das Board.</b> Boards unterscheiden sich in Abnutzung, Härte und Drahtführung. Ein abgenutztes Board lässt Pfeile leichter abprallen, die Drähte verändern, wie oft ein Dart abgelenkt wird. Prüfe vor dem Einwerfen, ob Höhe und Abstand stimmen: Bullmitte 173 cm über dem Boden, Abwurflinie 237 cm vor der Boardfläche. Passt etwas nicht, sprich es höflich vor dem Spiel an.</p>
<p><b>2. Das Licht.</b> Schatten der eigenen Pfeile oder ungewohntes Licht verändern die Wahrnehmung des Ziels. Trainiere zu Hause gelegentlich mit anderem Licht, etwa nur mit einer seitlichen Lampe – aber immer so, dass du das Board gut erkennst und sicher werfen kannst.</p>
<p><b>3. Die Lautstärke.</b> Musik, Gespräche am Nebentisch, ein jubelnder Gegner – das gehört dazu. Hier hilft dir deine Routine am meisten: Wer auf seinen festen Ablauf fokussiert ist, nimmt den Lärm weniger wahr. Trainiere bewusst mit Geräuschkulisse.</p>
<p><b>4. Der Gegner.</b> Du kannst nicht beeinflussen, wie dein Gegner spielt, wie schnell er wirft oder wie er sich verhält. Du kannst nur beeinflussen, wie du reagierst. Bleib in deinem Tempo und schau während seiner Aufnahmen nicht gebannt auf jede Zahl – rechne mit, aber konzentriere dich auf dein nächstes Ziel.</p>
<p>Der wichtigste Gedanke: <b>Du kannst Bedingungen nicht kontrollieren, aber du kannst sie trainieren.</b> Eine Darts-Studie stützt das: Wer unter leichtem Druck übt, hält seine Leistung später auch unter stärkerem Druck besser. Je öfter du unter ungewohnten Bedingungen wirfst, desto kleiner wird der Unterschied zwischen Heim- und Auswärtsleistung.</p>
<p>Heute wirfst du deshalb fast alle Drills unter erschwerten Bedingungen: mit Lärm, mit anderem Licht, mit Kamera und mit Pausen, wie sie ein Gegner erzeugt. Vergleiche die Werte mit deinen Zahlen der letzten Tage – der Unterschied ist deine „Auswärts-Lücke“.</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Training unter mildem Druck wirkt', html: `<p>Eine der interessantesten Darts-Studien zum Thema Druck: Oudejans und Pijpers ließen 2010 Darts-Anfänger auf geringer Höhe an einer Kletterwand trainieren – eine Situation mit leichter Angst. Eine Kontrollgruppe trainierte normal am Boden. Im Test unter hoher Angst hielt die Gruppe mit dem „Angsttraining“ ihre Leistung, die Kontrollgruppe fiel ab.</p>
<p>Daraus folgt ein Grundsatz, den du heute anwendest: <b>Leichte Störung im Training macht dich robuster für starke Störung im Wettkampf.</b> Lärm, ungewohntes Licht oder eine Kamera sind zu Hause die einfachste Form davon.</p>
<p>Zwei große Auswertungen von Profi-Daten passen dazu. Eine Bielefelder Forschungsgruppe analysierte über 32.000 Checkout-Würfe von 122 PDC-Spielern: Im Schnitt gab es keinen messbaren Leistungsabfall unter Druck – aber auch kein „Über-sich-Hinauswachsen“. Eine weitere, noch nicht begutachtete Auswertung derselben Forschergruppe (Preprint) fand, dass fast alle untersuchten Spieler unter Druck sogar leicht besser warfen.</p>
<p>Die Botschaft für dich: Wer sehr viel und regelmäßig unter Druck übt – wie Profis –, bricht im Schnitt nicht ein. Druck fühlt sich groß an, messbar ist er bei Geübten oft klein. Das ist kein Talent, sondern Gewöhnung. Und Gewöhnung kannst du trainieren.</p>
<p>Wie viel Störung ist richtig? Genug, dass du sie spürst, aber nicht so viel, dass deine Technik zerfällt. Wenn deine Werte unter Lärm um mehr als ein Viertel einbrechen, reduziere die Störung zunächst und steigere sie über die nächsten Wochen. Das Prinzip ist dasselbe wie beim Krafttraining: Die Belastung wächst mit dir.</p>` },
        { titel: 'Der Board-Check in 60 Sekunden', html: `<p>Bevor du an einem fremden Board einwirfst, lohnt sich ein kurzer Check. Er dauert eine Minute und verhindert, dass du dich über Dinge wunderst, die nichts mit deinem Wurf zu tun haben.</p>
<ul>
<li><b>Höhe und Abstand:</b> Bullmitte 173 cm, Abwurflinie 237 cm vor der Boardfläche, Diagonale vom Bull zur Vorderkante der Abwurflinie am Boden etwa 293,4 cm. Auf Turnieren stimmt das fast immer, in Kneipen und Vereinsheimen nicht zwingend.</li>
<li><b>Abwurflinie:</b> Ist sie klar markiert? Wo stehst du genau? Such dir einen Fixpunkt, an dem du deinen Fuß ausrichtest, wie zu Hause an deiner Markierung.</li>
<li><b>Abnutzung:</b> Sind die 20 und die beliebten Doppel ausgefranst? Dann rechne mit mehr Abprallern und nimm sie nicht persönlich.</li>
<li><b>Drähte:</b> Dicke oder lockere Drähte lenken Darts häufiger ab. Ein Blick genügt.</li>
<li><b>Licht:</b> Wirft ein steckender Dart einen Schatten auf ein Nachbarfeld? Dann weißt du, dass du nach dem ersten Dart bewusst auf die Drahtkante schauen musst, nicht auf den Schatten.</li>
</ul>
<p>Wichtig ist die Haltung dahinter: Du stellst fest, du bewertest nicht. Ein schlechtes Board ist für beide Spieler schlecht. Wer sich darüber ärgert, hat schon verloren, bevor der erste Dart fliegt.</p>` },
        { titel: 'Sehen und Licht: was dein Auge braucht', html: `<p>Präzision beginnt beim Sehen. Eine Studie von Rienhoff und Kollegen (2012) verglich geübte und weniger geübte Spieler: Wenn man Teile des Sichtfelds ausblendete, veränderte sich die Genauigkeit zwar nicht signifikant, aber weniger geübte Spieler verloren an Konstanz, wenn sie nur noch am Rand sehen konnten. Gute Sicht auf das Ziel ist also Grundvoraussetzung.</p>
<p>Daraus ergeben sich drei praktische Punkte:</p>
<ul>
<li><b>Sehstärke:</b> Siehst du die Segmente oder die Drähte unscharf, lass deine Augen prüfen. Das ist kein medizinischer Rat, sondern Basishygiene – wer die Drähte nicht scharf sieht, zielt auf eine Fläche statt auf einen Punkt.</li>
<li><b>Schatten:</b> Bei Licht von nur einer Seite oder von oben werfen steckende Darts Schatten. Konzentriere dich dann bewusst auf die Drahtkante deines Zielfelds.</li>
<li><b>Fester Zielpunkt:</b> Unter fremdem Licht hilft ein kleiner, konkreter Zielpunkt – zum Beispiel die Mitte des T20-Felds – mehr als „das Triple“.</li>
</ul>
<p>Für dein Training zu Hause gilt: Gleichmäßiges Licht ist die Regel, ein wechselndes Licht die bewusste Ausnahme. Einmal pro Woche mit veränderter Beleuchtung zu trainieren genügt, damit dich fremdes Licht nicht mehr überrascht. Sicherheit geht vor: Das Board muss immer klar erkennbar sein.</p>` },
        { titel: 'Lärm und Ablenkung: dein Selbstgespräch als Tunnel', html: `<p>Gegen Lärm hilft kein Ohrstöpsel, sondern ein klarer Kopf. Ein wirksames Werkzeug dafür ist das <b>Selbstgespräch</b>. Eine Meta-Analyse von Hatzigeorgiadis und Kollegen (2011) über 32 Studien zeigte: Selbstgespräch verbessert sportliche Leistung. Kurze, <b>instruktive</b> Hinweise wirken besonders bei feinmotorischen Aufgaben – und Darts ist eine solche Aufgabe.</p>
<p>Was heißt instruktiv? Ein oder zwei Wörter, die dir sagen, was zu tun ist:</p>
<ul>
<li>„locker“ – für den Griff,</li>
<li>„Punkt“ – für den Zielpunkt,</li>
<li>„durch“ – für den Follow-through,</li>
<li>„ruhig raus“ – für den Ausatmer,</li>
<li>„nächster Dart“ – für den Reset.</li>
</ul>
<p>Unter Lärm wird dieses Wort zu deinem Tunnel: Der Lärm ist da, aber in deinem Kopf ist nur noch das Wort und der Zielpunkt. Wichtig ist, das Wort im Training zu üben – die Meta-Analyse fand stärkere Effekte, wenn Selbstgespräch vorher trainiert wurde.</p>
<p>Ein Hinweis zu negativen Formulierungen: „Nicht wieder in die 1“ lenkt die Aufmerksamkeit genau auf das, was du vermeiden willst. Das ist verbreitete Trainererfahrung. Formuliere deshalb immer, was du willst: „Mitte T20“ statt „nicht links“.</p>` },
        { titel: 'Der Gegner: Tempo, Blick und Haltung', html: `<p>Im Match teilst du dir das Board mit einem Gegner. Er beeinflusst deinen Rhythmus, ob er will oder nicht: Er wirft schneller oder langsamer als du, jubelt laut oder schweigt, steht vielleicht ungünstig in deinem Blickfeld.</p>
<p>Drei Grundsätze helfen dir:</p>
<ul>
<li><b>Dein Tempo bleibt dein Tempo.</b> Ein schneller Gegner verführt dazu, selbst schneller zu werfen; ein langsamer Gegner macht ungeduldig. Deine Routine ist die Konstante – sie dauert immer gleich lang.</li>
<li><b>Blick weg während seiner Aufnahme.</b> Rechne seinen Rest mit, aber verfolge nicht jeden Dart gebannt. Wer jede 140 des Gegners „mitfühlt“, spielt dessen Spiel. Schultern lockern, kurz durchatmen, deinen nächsten Rest im Kopf durchgehen.</li>
<li><b>Fair bleiben, auch wenn es eng wird.</b> Die meisten Gegner sind nicht unfair, sondern selbst nervös. Steht jemand im Weg oder ist es zu laut, sprich es ruhig und höflich an. Ärger verbraucht genau die Konzentration, die du für deine Doppel brauchst.</li>
</ul>
<p>Im Training kannst du den Gegner simulieren: Nach jeder eigenen Aufnahme wartest du eine feste Zeit, als würde er werfen. Das klingt banal, verändert aber dein Gefühl spürbar. Plötzlich ist der Rhythmus unterbrochen – und genau das musst du im Match aushalten.</p>` }
      ],
      fehler: [
        { bild: 'Bei Lärm wirst du schneller', ursache: 'Dein Körper nimmt die Unruhe auf.', korrektur: 'Zähle innerlich deine Routine-Schritte mit oder sag dein Cue-Wort – das gibt dir dein Tempo zurück.' },
        { bild: 'Am fremden Board triffst du die ersten Darts zu hoch oder zu tief', ursache: 'Ungewohnte Perspektive, eventuell abweichende Höhe.', korrektur: 'Maße prüfen, beim Einwerfen bewusst den Zielpunkt fixieren und erst nach einigen Aufnahmen bewerten.' },
        { bild: 'Schatten der steckenden Darts irritieren dich', ursache: 'Licht von nur einer Seite oder von oben.', korrektur: 'Blick bewusst auf die Drahtkante des Zielfelds, nicht auf den Schatten.' },
        { bild: 'Nach einer starken Aufnahme des Gegners verkrampfst du', ursache: 'Du spielst sein Spiel mit statt deines.', korrektur: 'Blick weg während seiner Aufnahme, Ausatmen, dein nächstes Ziel im Kopf.' }
      ],
      merke: [
        'Bullmitte 173 cm, Abwurf 237 cm – vor dem Spiel prüfen.',
        'Bedingungen nicht kontrollieren, sondern trainieren.',
        'Lärm? Dein Cue-Wort ist der Tunnel.',
        'Dein Tempo bleibt dein Tempo.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 4 Aufnahmen T20 und je 4 Darts auf D20 und D16 unter normalen Bedingungen. Danach Musik oder eine Sportübertragung laut einschalten.', minuten: 6 },
    drills: [
      {
        id: 't92-d1', titel: 'Scoring mit Geräuschkulisse', minuten: 12, prio: 1,
        wie: `<p>Lass laute Musik oder eine Sportübertragung laufen. Wirf 20 Aufnahmen auf die T20 und zähle die Punkte.</p>
<p>Benutze vor jeder Aufnahme dein Cue-Wort. Vergleiche das Ergebnis danach mit deinem Scoring-Block der letzten Tage.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen mit Lärm' },
        ziel: { leicht: 1150, normal: 1300, schwer: 1440 },
        tipp: 'Wenn du bei Lärm schneller wirst, nimmt dein Körper die Unruhe auf – zähle innerlich deine Routine-Schritte mit.',
        varianten: { leichter: 'Leise Hintergrundmusik statt lauter Kulisse.', schwerer: 'Lass jemanden während deiner Aufnahmen reden oder Zahlen rufen.' }
      },
      {
        id: 't92-d2', titel: 'Doppel bei anderem Licht', minuten: 10, prio: 2,
        wie: `<p>Verändere das Licht: zum Beispiel Deckenlicht aus und nur eine seitliche Lampe an – aber so, dass du das Board gut erkennst und sicher werfen kannst. Wirf 15 Runden auf die Rotation D20, D16, D8 (45 Darts).</p>
<p>Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer bei anderem Licht (von 45)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Irritieren dich die Schatten der steckenden Pfeile, zieh den Blick nach jedem Dart bewusst auf die Drahtkante des Doppels.',
        varianten: { leichter: 'Normales Licht, aber mit Musik.', schwerer: 'Licht von der Seite deines Wurfarms, sodass die Schatten ins Zielfeld fallen.' }
      },
      {
        id: 't92-d3', titel: 'Cue-Vergleich unter Lärm', minuten: 12, prio: 2,
        wie: `<p>Bei laufender Geräuschkulisse wirfst du zwei Blöcke à 30 Darts auf die Mitte der großen 20. Block A mit dem Cue „locker“ (Körper), Block B mit dem Cue „Punkt“ (Ziel). Zähle in beiden Blöcken die Darts im 20er-Segment.</p>
<p>Trag das Ergebnis des besseren Blocks ein und notiere, welcher Cue gewonnen hat.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment mit dem besseren Cue (von 30)' },
        ziel: { leicht: 20, normal: 23, schwer: 26 },
        tipp: 'Sind beide Blöcke gleich, ist das auch ein Ergebnis – dann wähle das Wort, das sich ruhiger anfühlt, und bleib dabei.',
        varianten: { leichter: 'Ohne Lärm.', schwerer: 'Ziel ist die T20, gezählt werden Triple-Treffer (Ziel: leicht 3, normal 5, schwer 7).' }
      },
      {
        id: 't92-d4', titel: 'Die Kamera läuft', minuten: 12, prio: 2,
        wie: `<p>Stell dein Handy so auf, dass es dich und das Board filmt. Das Gefühl, beobachtet zu werden, ist ein einfacher Druck-Ersatz. Spiele 20 Checkout-Versuche mit je einer Aufnahme, abwechselnd auf 40, 32 und 36 Rest.</p>
<p>Zähle die Checks. Das Video kannst du danach löschen oder für die Analyse nutzen – es muss niemand sehen.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Checks vor der Kamera (von 20)' },
        ziel: { leicht: 8, normal: 10, schwer: 13 },
        tipp: 'Wirst du vor der Kamera langsamer und zögerlicher, schau dir im Video an, wie lange du zielst – und vergleiche mit deinem normalen Rhythmus.',
        varianten: { leichter: 'Nur 40 und 32 als Reste.', schwerer: 'Reste 40, 32, 36 und 38 – und jeder Fehlversuch kostet einen Check.' }
      },
      {
        id: 't92-d5', titel: 'Anderer Blickwinkel', minuten: 12, prio: 3,
        wie: `<p>An fremden Boards ist deine gewohnte Fußposition manchmal blockiert oder abgenutzt. Verschiebe deinen Stand an der Abwurflinie um etwa eine Fußbreite nach links oder rechts (nie über die Linie) und wirf 10 Aufnahmen auf die T20.</p>
<p>Zähle die Punkte. Danach 10 Aufnahmen aus deiner normalen Position zum Vergleich (nicht eintragen).</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte in 10 Aufnahmen aus verschobener Position' },
        ziel: { leicht: 560, normal: 640, schwer: 720 },
        tipp: 'Driften die Darts aus der neuen Position seitlich weg, richte Schulter und Arm neu auf die 20 aus, statt mit der Hand zu korrigieren.',
        varianten: { leichter: 'Nur eine halbe Fußbreite verschieben.', schwerer: 'Je 5 Aufnahmen links und rechts verschoben.' }
      },
      {
        id: 't92-d6', titel: 'Legs mit Gegner-Pausen', minuten: 14, prio: 3,
        wie: `<p>Spiele 2 Legs 501 mit Double-Out. Nach jeder eigenen Aufnahme wartest du 20 Sekunden mit Blick weg vom Board – so lange, wie ein Gegner für seine Aufnahme braucht.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg mit Gegner-Pausen (Schnitt aus 2)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Fühlt sich die erste Aufnahme nach der Pause oft fremd an, nutze die Wartezeit für deine Rest-Planung und einen Ausatmer – nicht für Grübeln.',
        varianten: { leichter: 'Nur 10 Sekunden Pause.', schwerer: '30 Sekunden Pause und Musik an.' }
      },
      {
        id: 't92-d7', titel: 'Schatten-Bull', minuten: 6, prio: 3,
        wie: `<p>Mit seitlichem Licht (Board weiter gut erkennbar) wirfst du 30 Darts aufs Bull. Zähle nur das Bullseye.</p>
<p>Gerade beim Bull werfen steckende Darts Schatten auf das Ziel – eine gute Übung für die Blickdisziplin.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer bei Seitenlicht (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirfst du nach einem Treffer den nächsten Dart auffällig daneben, weichst du dem steckenden Dart aus – such dir einen Zielpunkt daneben, nicht dahinter.',
        varianten: { leichter: 'Die 25 zählt mit.', schwerer: '45 Darts, Ziel: leicht 3, normal 5, schwer 7.' }
      }
    ],
    challenge: {
      id: 't92-c', titel: 'Auswärtsspiel', minuten: 12,
      wie: `<p>Spiele 2 Legs 501 unter erschwerten Bedingungen: laute Kulisse und, wenn möglich, an einem anderen Board (bei Freunden, im Verein). Alternativ zu Hause mit verändertem Licht.</p>
<p>Trag die Darts deines besseren Legs ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besseren Leg unter Auswärtsbedingungen' },
      medaillen: { bronze: 27, silber: 24, gold: 21 }
    },
    reflexion: 'Welche Bedingung hat dich heute am meisten gestört – und wie baust du sie regelmäßig in dein Training ein?',
    hausaufgabe: 'Wähle dein persönliches Cue-Wort für Druck und Lärm und schreib es auf deine Einwurf-Karte. Sag es dir morgen vor jeder Aufnahme.'
  },
{
    tag: 93, stufe: 5, titel: 'Spieltag: dein Ligaabend', fokus: 'match', minuten: 65, test: false,
    lektion: {
      html: `<p>Gestern hast du unter fremden Bedingungen trainiert: Lärm, anderes Licht, Kamera, Gegner-Pausen. Heute fügst du alles zu einem <b>Spieltag</b> zusammen – so, wie ihn viele Ligaspieler jede Woche erleben. Nimm dein Cue-Wort von gestern mit: Es begleitet dich durch den ganzen Abend.</p>
<p>Ein Ligaabend unterscheidet sich deutlich vom Training zu Hause:</p>
<ul>
<li><b>Mehrere kurze Matches.</b> Statt einer langen Einheit spielst du einzelne Partien über wenige Legs – oft ist ein Einzel schon nach zwei verlorenen Legs entschieden.</li>
<li><b>Lange Wartezeiten.</b> Zwischen deinen Einsätzen spielen andere. Du musst kalt wieder einsteigen können.</li>
<li><b>Teamspiele.</b> In vielen Ligen gehören Doppel oder Mannschaftsspiele dazu. Dann wirfst du nur jede zweite Aufnahme deines Teams und übernimmst Reste, die dein Partner dir hinterlässt.</li>
<li><b>Fremde Boards und Stimmung.</b> Das hast du gestern geübt.</li>
</ul>
<p>Die genauen Formate unterscheiden sich von Liga zu Liga. Das Prinzip ist aber fast überall gleich: <b>Du musst auf Abruf da sein</b> – mehrfach am Abend, jedes Mal nach einer Pause und oft mit wenig Einwerfen.</p>
<p>Heute spielst du deshalb zwei Einzel im Format „Best of 3“ gegen den Geist, der nach 27 Darts checkt. Du wirfst in jedem Leg an. Dazwischen liegt eine echte Wartezeit. Danach kommen Übungen, die du mit einem Partner noch besser spielen kannst: ein Doppel-Rennen, Cricket und das Übernehmen von Partner-Resten. Hast du keinen Partner, gibt es zu jeder Übung eine Solo-Fassung.</p>
<p>Warum lohnt sich Partnertraining? Paul Nicholson beschreibt es so: Training mit Partner schärft die Wettkampfhärte, Training allein den Umgang mit Druck – beides sollte man kombinieren. Wer immer nur allein wirft, erlebt nie, wie es ist, wenn auf der anderen Seite jemand eine 140 wirft und jubelt.</p>
<p>Achte heute besonders auf den <b>Wiedereinstieg</b>: Wie fühlt sich die erste Aufnahme nach der Wartezeit an? Wie schnell bist du wieder bei deinem Niveau? Und wie gehst du damit um, wenn du den Rest deines Partners übernimmst, statt deinen eigenen Weg zu spielen?</p>
<p>Morgen wird der Geist stärker, und eine wichtige Neuerung kommt dazu: der wechselnde Anwurf. Was du heute über Wartezeiten, Wiedereinstieg und kurze Formate lernst, ist die Grundlage für diese Matchsimulation.</p>`,
      vertiefung: [
        { titel: 'Kurze Formate: Warum jedes Leg mehr zählt', html: `<p>In einem langen Match kannst du einen schwachen Start noch ausgleichen. In einem kurzen Format wie „Best of 3“ nicht. Wer das erste Leg verliert, muss die beiden nächsten gewinnen – der Druck steigt also sofort.</p>
<p>Das hat drei praktische Folgen:</p>
<ul>
<li><b>Der Start ist entscheidend.</b> Ein kalter erster Durchgang kann in einem kurzen Format das ganze Match kosten. Deine Einspiel-Routine von Tag 90 ist deshalb an einem Ligaabend keine Kür, sondern Pflicht – und das vor jedem Einsatz, nicht nur vor dem ersten.</li>
<li><b>Zufall spielt eine größere Rolle.</b> Über drei Legs entscheiden manchmal ein, zwei Doppel. Ein verlorenes Einzel gegen einen gleich starken Gegner ist kein Beweis, dass du schlechter warst.</li>
<li><b>Ein Leg nach dem anderen.</b> Wer nach dem ersten verlorenen Leg anfängt zu rechnen („jetzt muss ich zweimal …“), denkt über das Ergebnis nach statt über den nächsten Dart.</li>
</ul>
<p>Die Mathematik hinter dem heutigen Geist kennst du: 501 in 27 Darts entspricht einem Leg-Average von etwa 55,7 (1503 : 27). Für einen Spieler in Stufe 5 ist das ein Gegner, gegen den du die Mehrheit der Legs gewinnen solltest – wenn du von Anfang an da bist. Genau darin liegt die Aufgabe des Tages: nicht ein besonders starkes Leg zu werfen, sondern nach jeder Wartezeit sofort dein normales Niveau abzurufen.</p>
<p>Spiele deshalb jedes Leg aus, auch wenn das Einzel schon entschieden ist. So bleibt deine Statistik vollständig, und du trainierst genau die Situation, in der viele Spieler nachlassen: das Leg, um das es „eigentlich nicht mehr geht“.</p>` },
        { titel: 'Teamspiel: Reste übernehmen und übergeben', html: `<p>Im Doppel oder Mannschaftsspiel wirfst du abwechselnd mit deinem Partner. Das verändert zwei Dinge grundlegend: deinen Rhythmus und deine Reste.</p>
<p><b>Der Rhythmus:</b> Zwischen zwei deiner Aufnahmen werfen dein Gegner, dein Partner und der zweite Gegner. Du stehst also deutlich länger als im Einzel. Viele Spieler empfinden das als zäh und verlieren das Gefühl für ihren Wurf. Hilfreich ist, die Wartezeit aktiv zu nutzen: Rest des Teams mitrechnen, Plan für die eigene Aufnahme festlegen, einmal ausatmen, dann erst an die Linie.</p>
<p><b>Die Reste:</b> Du übernimmst, was dein Partner dir hinterlässt – und das ist nicht immer dein Lieblingsrest. Umgekehrt hinterlässt du ihm einen Rest, mit dem er arbeiten muss. Daraus ergeben sich einfache Grundsätze:</p>
<ul>
<li><b>Kannst du checken, checke.</b> Kein Rest ist so gut wie ein gewonnenes Leg.</li>
<li><b>Kannst du nicht checken, hinterlass ein Finish.</b> Ein gerader Rest bis 40 oder ein klarer Zwei-Dart-Weg ist für deinen Partner Gold wert.</li>
<li><b>Sprecht Lieblingsdoppel vorher ab.</b> Wenn dein Partner die D16 liebt und du die D20, wisst ihr beide, welche Reste ihr dem anderen gern lasst.</li>
</ul>
<p>Die Übung „Partner-Reste“ simuliert genau das: Du bekommst einen zufälligen Rest, als hätte ihn dein Partner hinterlassen, und hast eine Aufnahme, um zu checken oder einen guten Rest zu übergeben. Mit echtem Partner spielt ihr abwechselnd und zählt gemeinsam.</p>` },
        { titel: 'Übungs-Hintergrund: Doppel-Rennen und Cricket', html: `<p>Zwei der heutigen Übungen stammen aus der Welt der Partnerspiele:</p>
<ul>
<li><b>One Dart Double Race:</b> Paul Nicholson stellt dieses Spiel in einer seiner Kolumnen über Trainingsspiele vor. Pro Aufnahme wirfst du je einen Dart auf drei verschiedene Doppel. Getroffene Doppel werden gestrichen. Triffst du alle drei, bekommst du eine Zusatzaufnahme. Wer zuerst alle Doppel und das Bull gestrichen hat, gewinnt. Das Spiel zwingt dich, nach jedem Dart das Ziel zu wechseln – wie im Match, wenn ein Rest sich verändert.</li>
<li><b>Cricket:</b> Die Zahlen 20 bis 15 und das Bull müssen je dreimal getroffen werden, um sie zu „schließen“. Eine Single zählt einmal, ein Doppel zweimal, ein Triple dreimal; beim Bull zählt die 25 einmal, das Bullseye zweimal. Im Partnerspiel punktet man auf offenen Zahlen, bis der Gegner sie schließt. Allein zählst du die Darts, bis alles geschlossen ist.</li>
</ul>
<p>Beide Spiele haben einen Vorteil, den Solo-Drills nicht bieten: Mit einem Partner entsteht ganz von allein Wettkampfdruck. Du siehst, wie der andere trifft, du willst gewinnen, und jeder deiner Darts hat eine sichtbare Folge.</p>
<p>Für die Solo-Fassungen hat die Akademie das Doppel-Rennen auf die obere Hälfte der Doppel verkürzt (D11 bis D20 und Bull), damit es in eine Tageseinheit passt. Die Kurs-Richtwerte dazu sind vorsichtig geschätzt und keine belegten Normen.</p>
<p>Ein Tipp für den Vereinsabend: Beide Spiele eignen sich hervorragend, um mit unterschiedlich starken Partnern zu trainieren. Der Stärkere kann zum Beispiel beim Cricket nur Triple zählen lassen. So bleibt es für beide spannend.</p>` },
        { titel: 'Mentales: auf Abruf da sein', html: `<p>Die vielleicht schwierigste Fähigkeit an einem Ligaabend ist es, nach einer langen Pause sofort wieder da zu sein. Du hast eine halbe Stunde gesessen, getrunken, geredet, anderen zugeschaut – und plötzlich wird dein Name aufgerufen.</p>
<p>Gute Spieler lösen das mit einem klaren Ablauf, den du in Teilen schon kennst:</p>
<ol>
<li><b>Zwischen den Einsätzen bewusst abschalten.</b> Nicht jedes fremde Match mitfiebern. Wer drei Stunden „an“ bleibt, ist beim dritten Einsatz leer.</li>
<li><b>Etwa zehn Minuten vorher einschalten.</b> Darts prüfen, kurz die Schultern lockern, an den eigenen Plan für das erste Leg denken.</li>
<li><b>Wenige Minuten vorher kurz einwerfen</b>, wenn ein Board frei ist – deine Notfall-Routine von Tag 90 reicht.</li>
<li><b>An der Linie:</b> Cue-Wort, ein ruhiger Ausatmer, Fokus auf den ersten Dart.</li>
</ol>
<p>Ein weiterer Punkt ist die <b>Mannschaft</b>. Im Teamwettbewerb spielst du nicht nur für dich. Das kann beflügeln, aber auch lähmen – etwa wenn der Mannschaftsstand eng ist und alles an deinem Einzel zu hängen scheint. Hier hilft die gleiche Haltung wie immer: Ein Leg nach dem anderen, ein Dart nach dem anderen. Den Mannschaftsstand schaust du dir zwischen den Legs an, nicht während.</p>
<p>Und nach einem verlorenen Einzel? Kurz notieren, was passiert ist – dann abhaken. Der nächste Einsatz verdient einen frischen Kopf. Das Drei-Zeilen-Tagebuch, das du in einigen Tagen kennenlernst, ist genau für diese Momente gedacht.</p>` }
      ],
      fehler: [
        { bild: 'Das erste Leg nach jeder Wartezeit geht verloren', ursache: 'Kalter Wiedereinstieg ohne Kurzroutine.', korrektur: 'Vor jedem Einsatz 2–3 Minuten Kurzroutine – nicht nur vor dem ersten Einzel des Abends.' },
        { bild: 'Nach einem verlorenen ersten Leg wird dein Spiel hektisch', ursache: 'Ergebnisdenken: Du rechnest, was du jetzt noch brauchst.', korrektur: 'Ein Leg nach dem anderen. 3-R-Reset vor dem nächsten Leg, dann nur noch der erste Dart.' },
        { bild: 'Den Rest deines Partners spielst du schlechter als eigene Reste', ursache: 'Ungewohnter Rest, kein vorbereiteter Weg.', korrektur: 'Rest mitrechnen, während dein Partner wirft, und den Weg festlegen, bevor du an die Linie gehst.' },
        { bild: 'Im Teamspiel fühlt sich jede Aufnahme fremd an', ursache: 'Lange Pausen zwischen den eigenen Aufnahmen stören den Rhythmus.', korrektur: 'Wartezeit aktiv nutzen: mitrechnen, planen, ausatmen. Vor dem Wurf immer dieselbe Routine.' }
      ],
      merke: [
        'Am Ligaabend musst du mehrfach auf Abruf da sein.',
        'Kurzroutine vor jedem Einsatz, nicht nur vor dem ersten.',
        'Im Teamspiel: checken – oder ein Finish übergeben.',
        'Partner schärfen die Wettkampfhärte, allein lernst du Druck.'
      ]
    },
    aufwaermen: { text: 'Deine Einspiel-Routine in der Ligafassung (etwa 8 Minuten): 1 Minute Rhythmus auf die große 20, 3 Minuten T20, 3 Minuten Hauptdoppel, 1 Minute ein Finish wie 81. Sag vor jeder Aufnahme dein Cue-Wort.', minuten: 8 },
    drills: [
      {
        id: 't93-d1', titel: 'Einzel 1: Best of 3 gegen den 27-Darter', minuten: 13, prio: 1,
        wie: `<p>Drei Legs 501 mit Double-Out gegen den Geist, der jedes Leg nach 27 Darts checkt. Du wirfst in jedem Leg an: Ein Leg gewinnst du, wenn du spätestens mit dem 27. Dart checkst.</p>
<p>Spiele alle drei Legs aus, auch wenn das Einzel nach zwei Legs entschieden ist. Trag die gewonnenen Legs ein – mit zwei Siegen gehört das Einzel dir.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs in Einzel 1 (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Verlierst du das erste Leg auffällig oft, ist dein Matchstart zu kalt – lege die letzten Darts deiner Einspiel-Routine bewusst auf die T20 mit voller Routine.',
        varianten: { leichter: 'Gegen den 30-Darter.', schwerer: 'Gegen den 24-Darter.' }
      },
      {
        id: 't93-d2', titel: 'Wartezeit, dann Einzel 2', minuten: 15, prio: 2,
        wie: `<p>Setz dich 8 Minuten weg vom Board – trinken, durchatmen, nicht werfen. Dann höchstens 2 Minuten Kurzroutine und sofort Einzel 2: wieder Best of 3 gegen den 27-Darter, du wirfst in jedem Leg an.</p>
<p>Spiele alle drei Legs aus und trag die gewonnenen Legs ein. Vergleiche danach die erste Aufnahme von Einzel 2 mit der von Einzel 1.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs in Einzel 2 nach der Wartezeit (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Ist die erste Aufnahme nach der Pause regelmäßig deine schwächste, nutze die letzte Minute der Wartezeit zum „Einschalten“: Schultern lockern, Cue-Wort, Plan fürs erste Leg.',
        varianten: { leichter: 'Kurzroutine 4 Minuten.', schwerer: 'Ohne Kurzroutine direkt ins Einzel.' }
      },
      {
        id: 't93-d3', titel: 'Doppel-Rennen mit einem Dart', minuten: 10, prio: 2,
        wie: `<p>Deine Ziele: D11 bis D20 und das Bull. Pro Aufnahme wirfst du je einen Dart auf die drei kleinsten Doppel, die noch offen sind. Getroffene Doppel streichst du. Triffst du alle drei, darfst du sofort eine Zusatzaufnahme werfen (sie zählt nicht als eigene Aufnahme). Beim Bull zählt nur das Bullseye.</p>
<p>Zähle die Aufnahmen, bis alles gestrichen ist. Mit Partner: Wer zuerst fertig ist, gewinnt.</p>`,
        eingabe: { typ: 'darts', label: 'Aufnahmen bis D11–D20 und Bull gestrichen' },
        ziel: { leicht: 28, normal: 23, schwer: 19 },
        tipp: 'Verlierst du viele Darts am Ende, wenn nur noch das Bull offen ist, nimm dir für jeden Bull-Dart eine volle Routine – nicht drei schnelle Würfe.',
        varianten: { leichter: 'Ohne Bull.', schwerer: 'Alle Doppel D1 bis D20 und Bull (dann eher 15 Minuten einplanen).' }
      },
      {
        id: 't93-d4', titel: 'Partner-Reste', minuten: 10, prio: 2,
        wie: `<p>Erzeuge 15 zufällige Reste zwischen 61 und 130 – als hätte dein Partner sie dir hinterlassen. Für jeden Rest hast du eine Aufnahme mit 3 Darts. Erfolg ist, wenn du checkst <b>oder</b> deinem Partner einen Ein-Dart-Rest übergibst (gerade Zahl von 2 bis 40 oder 50). Bogey-Zahlen gibt es in diesem Bereich nicht.</p>
<p>Zähle die Erfolge. Mit echtem Partner werft ihr abwechselnd und zählt gemeinsam.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks oder übergebene Ein-Dart-Reste (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Bleibst du nach dem dritten Dart oft auf einem ungeraden Rest stehen, stellst du mit dem letzten Dart nicht bewusst – denk an den Ein-Dart-Plan: großes Single-Feld, guter Rest.',
        varianten: { leichter: 'Auch ein Zwei-Dart-Finish bis 100 zählt als gute Übergabe.', schwerer: 'Nur Checks zählen.' }
      },
      {
        id: 't93-d5', titel: 'Kurzes Format: Best of 5 über 301', minuten: 14, prio: 3,
        wie: `<p>Fünf Legs 301 mit Double-Out gegen den Geist, der nach 16 Darts checkt. Du wirfst in jedem Leg an und gewinnst, wenn du spätestens mit dem 16. Dart checkst.</p>
<p>Spiele alle fünf Legs aus und trag die gewonnenen Legs ein.</p>`,
        eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs über 301 (von 5)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'In kurzen Legs zählt jede Aufnahme: Verlierst du viele Legs knapp mit Darts aufs Doppel, liegt dein Hebel im Finish – nicht im Scoring.',
        varianten: { leichter: 'Gegen den 18-Darter.', schwerer: 'Gegen den 14-Darter.' }
      },
      {
        id: 't93-d6', titel: 'Cricket allein', minuten: 8, prio: 3,
        wie: `<p>Schließe die Zahlen 20, 19, 18, 17, 16, 15 und das Bull der Reihe nach – jede braucht drei Marken. Single = 1 Marke, Doppel = 2, Triple = 3; beim Bull zählt die 25 als 1 Marke, das Bullseye als 2. Überzählige Marken verfallen.</p>
<p>Zähle die Darts, bis alles geschlossen ist. Mit Partner: klassisches Cricket mit Punkten.</p>`,
        eingabe: { typ: 'darts', label: 'Darts, bis 20 bis 15 und Bull geschlossen sind' },
        ziel: { leicht: 32, normal: 27, schwer: 23 },
        tipp: 'Brauchst du für das Bull mehr Darts als für alle Zahlen zusammen, zielst du zu hektisch – das Bull verlangt dieselbe Ruhe wie ein Doppel.',
        varianten: { leichter: 'Beliebige Reihenfolge der Zahlen.', schwerer: 'Nur Doppel und Triple zählen als Marken.' }
      },
      {
        id: 't93-d7', titel: 'Teamrhythmus: ein Leg mit langen Pausen', minuten: 14, prio: 3,
        wie: `<p>Spiele ein Leg 501 mit Double-Out im Rhythmus eines Teamspiels: Nach jeder eigenen Aufnahme gehst du 60 Sekunden weg vom Board – so lange, wie Gegner, Partner und zweiter Gegner ungefähr brauchen. Nutze die Zeit, um deinen nächsten Rest zu planen.</p>
<p>Trag die Darts des Legs ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts im Leg mit Teamrhythmus' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Fühlt sich jede Aufnahme nach der Pause hölzern an, setz vor den ersten Dart einen bewussten Leerschwung mit voller Routine.',
        varianten: { leichter: '30 Sekunden Pause.', schwerer: '90 Sekunden Pause und laute Musik.' }
      }
    ],
    challenge: {
      id: 't93-c', titel: 'Das letzte Einzel des Abends', minuten: 8,
      wie: `<p>Simuliere das Ende eines langen Ligaabends: 5 Minuten sitzen, dann nur eine einzige Aufnahme auf die T20 zum Einwerfen. Danach ein Leg 501 mit Double-Out – als hinge der Mannschaftssieg daran.</p>
<p>Trag die Darts ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im letzten Einzel' },
      medaillen: { bronze: 27, silber: 24, gold: 21 }
    },
    reflexion: 'Wie schnell warst du nach der Wartezeit wieder auf deinem Niveau – und was hat dir beim Einschalten am meisten geholfen?',
    hausaufgabe: 'Wenn du in einer Liga spielst: Schreib deinen Ablauf für die Wartezeit zwischen zwei Einsätzen auf eine Karte (abschalten, einschalten, kurz einwerfen, Cue-Wort). Wenn nicht: Such dir einen Verein oder Trainingsabend in deiner Nähe und notiere den nächsten Termin.'
  },
{
    tag: 94, stufe: 5, titel: 'Matchsimulation gegen den starken Geist', fokus: 'match', minuten: 60, test: false,
    lektion: {
      html: `<p>In Stufe 4 und gestern am Ligaabend hast du gegen einen Geist gespielt, der jedes Leg nach 27 Darts checkt. Heute wird er stärker: Der <b>starke Geist</b> checkt jedes Leg nach genau <b>24 Darts</b>, also in seiner achten Aufnahme. Das entspricht einem soliden Ligaspieler mit einem Average von gut 62.</p>
<p>Und es kommt eine wichtige Neuerung dazu: <b>Der Anwurf wechselt.</b> Wie im echten Match beginnt mal der eine, mal der andere.</p>
<ul>
<li><b>Legs 1, 3, 5 und 7</b> beginnst du. Du gewinnst, wenn du spätestens in deiner achten Aufnahme (24 Darts) checkst – dann bist du vor ihm fertig.</li>
<li><b>Legs 2, 4 und 6</b> beginnt der Geist. Er checkt in seiner achten Aufnahme, du musst also spätestens in deiner siebten Aufnahme (21 Darts) fertig sein.</li>
<li>Gespielt werden sieben Legs, verteilt auf zwei Drills. Spiele jedes Leg bis zum Check zu Ende, damit deine Statistik stimmt.</li>
</ul>
<p>Das zeigt dir, warum der eigene Anwurf so wertvoll ist: Wer beginnt, hat eine Aufnahme mehr Zeit. Ein Leg mit eigenem Anwurf zu gewinnen, nennt man <b>Hold</b>. Ein Leg zu gewinnen, in dem der Gegner Anwurf hatte, nennt man <b>Break</b>. Holds halten dich im Match, Breaks gewinnen es.</p>
<p>Was heute zählt:</p>
<ol>
<li><b>Druck vom ersten Dart an.</b> Gegen einen 24-Darter kannst du dir kein langsames Leg leisten. Deine Einspiel-Routine ist Pflicht.</li>
<li><b>Mut zum Finish.</b> In Legs mit Anwurf des Geistes musst du oft auf ein Finish über 100 gehen, weil keine Aufnahme mehr übrig ist. Dann gibt es nichts zu verlieren – wirf mit voller Überzeugung.</li>
<li><b>Reset nach verlorenen Legs.</b> Ein verlorenes Leg ist normal, auch gegen einen starken Gegner. Entscheidend ist, ob du das nächste mit frischem Kopf beginnst.</li>
</ol>
<p>Halte nach dem Match zwei Zahlen fest: Wie viele deiner Anwurf-Legs hast du geholt? Und gelang dir ein Break? Diese beiden Fragen zeigen sehr ehrlich, wo du als Matchspieler stehst. Ein Spieler, der seine Holds sicher holt, ist auf Liganiveau schon ein unangenehmer Gegner – auch ohne Breaks.</p>`,
      vertiefung: [
        { titel: 'Mathematik: Wie viel der Anwurf wert ist', html: `<p>Beim Geist lässt sich der Wert des Anwurfs exakt ausrechnen. Mit eigenem Anwurf hast du 24 Darts Zeit. Ohne Anwurf nur 21. Das klingt nach wenig, ist aber eine ganze Aufnahme.</p>
<p>Übersetzt in den Average: Wer 501 in 24 Darts spielt, braucht einen Leg-Average von etwa 62,6. Wer es in 21 Darts schaffen muss, braucht etwa 71,6 – also rund 9 Punkte mehr. Ein Break gegen einen gleich starken Gegner verlangt also ein deutlich besseres Leg als ein Hold.</p>
<p>Gegen einen echten Gegner ist es weniger berechenbar, weil auch er schwankt. Das Prinzip bleibt aber gleich: Wer anwirft, hat einen Vorteil. Deshalb gilt in Matches mit wechselndem Anwurf die einfache Faustregel: <b>Holds sind Pflicht, Breaks sind Kür.</b> Wer alle eigenen Anwurf-Legs gewinnt, verliert ein Match höchstens knapp im Entscheidungsleg.</p>
<p>Für die Statistik in deinem Protokoll bedeutet das: Führe Holds und Breaks getrennt. Eine typische Ligaspieler-Entwicklung sieht so aus, dass zuerst die Hold-Quote steigt – weil Scoring und Routine stabiler werden – und erst später die Breaks dazukommen, weil sie zusätzlich ein starkes Finish unter Zeitdruck verlangen.</p>
<p>Übrigens: Auch die Darts-Mathematik dieser Stufe passt zusammen. Der Meilenstein von Tag 100 – drei Legs im Schnitt in höchstens 24 Darts – bedeutet genau, dass du gegen den starken Geist deine Anwurf-Legs im Schnitt holst.</p>` },
        { titel: 'Strategie: Angreifen oder stellen?', html: `<p>Die wichtigste taktische Frage im Match lautet: Gehe ich jetzt auf das Finish, oder stelle ich mir einen sicheren Rest? Die Antwort hängt fast immer vom <b>Gegner</b> ab.</p>
<ul>
<li><b>Der Gegner ist weit weg</b> (zum Beispiel noch über 200 Rest): Du hast Zeit. Wenn dein Rest kein sicheres Finish ist, stellst du dir einen Lieblingsrest für die nächste Aufnahme.</li>
<li><b>Der Gegner steht auf einem Finish</b>: Jetzt zählt nur noch diese Aufnahme. Hast du ein Finish – greif an, auch wenn es 130 ist. Hast du keins, versuche so viele Punkte wie möglich und einen Rest, den du in der nächsten Aufnahme checken kannst, falls er verfehlt.</li>
<li><b>Der Gegner steht auf einem schweren Rest</b>, zum Beispiel einem ungeraden oder einer Bogey-Zahl: Er braucht vielleicht zwei Aufnahmen. Du kannst dir einen Setup-Dart leisten.</li>
</ul>
<p>Beim Geist ist es einfach, weil du genau weißt, wann er checkt. In seinen Anwurf-Legs ist deine siebte Aufnahme immer die letzte Chance – egal, welcher Rest dort steht. In deinen Anwurf-Legs ist es die achte.</p>
<p>Ein Fehler, der viele Legs kostet: in der letzten Chance auf „sicher“ spielen. Wenn der Gegner in der nächsten Aufnahme checkt, ist ein gut gestellter Rest wertlos. Umgekehrt ist es ebenso falsch, bei großem Vorsprung ein riskantes Bull-Finish zu versuchen, statt dir einen Lieblingsrest zu stellen. Die Situation entscheidet – nicht dein Mut und nicht deine Angst.</p>` },
        { titel: 'Mentales: Reset nach verlorenen Legs', html: `<p>Gegen einen starken Gegner wirst du Legs verlieren – auch knapp, auch nach eigenen Fehlern. Die Frage ist nicht, ob das passiert, sondern was danach passiert. Viele Matches kippen nicht durch ein verlorenes Leg, sondern durch das nächste, das man mit dem Ärger des letzten beginnt.</p>
<p>Dein Werkzeug dafür kennst du aus Stufe 4: den <b>3-R-Reset</b>, eine Eigenentwicklung dieser Akademie, die auf verbreitetem Trainerwissen aufbaut. Zur Erinnerung:</p>
<ol>
<li><b>Registrieren:</b> Wo lag der entscheidende Fehler? Ein Wort genügt: „tief“, „hektisch“, „falscher Weg“.</li>
<li><b>Rausatmen:</b> einmal lang und ruhig aus.</li>
<li><b>Routine:</b> zurück zum ersten Schritt deiner Vorwurf-Routine – Fuß in die Markierung.</li>
</ol>
<p>Wichtig ist, was der Reset <b>nicht</b> ist: keine Technikkorrektur nach einem einzelnen Fehlwurf. Eine Korrektur kommt erst, wenn du ein Muster erkennst, und dann im Training, nicht im Match.</p>
<p>Gut zu wissen: Eine Meta-Analyse von Rupprecht und Kollegen (2021) über 15 Sportarten zeigte, dass Sportler mit fester Vorbereitungsroutine besser abschneiden – im Labor wie im Wettkampf, mit und ohne Druck. Die Routine ist also kein Ritual für Abergläubische, sondern ein belegtes Werkzeug. Der Reset bringt dich nach einem Fehler zuverlässig dorthin zurück.</p>` },
        { titel: 'Übungs-Hintergrund: der unsichtbare Gegner', html: `<p>Das Spiel gegen einen Gegner, der immer nach einer festen Zahl Darts checkt, ist in Trainingsratgebern unter Namen wie „Invisible Man“ bekannt. Es hat einen großen Vorteil: Du trainierst Matchsituationen allein, mit klarem Gegnerniveau und ohne Glück auf der anderen Seite.</p>
<p>Ein Ratgeber ordnet die Grenzwerte ungefähr ein: Etwa 24 Darts pro Leg entsprechen einem Average um 60, etwa 16 Darts einem Spieler, der regelmäßig über 100 spielt. Die Empfehlung dazu: Gewinnst du die Mehrheit der Legs, senkst du das Limit um einen Dart. Verlierst du die meisten, erhöhst du es.</p>
<p>Daraus ergibt sich eine natürliche Leiter für dein Training nach dem Kurs:</p>
<ul>
<li>27-Darter: ordentlicher Ligaspieler.</li>
<li>24-Darter: solider Ligaspieler.</li>
<li>21-Darter: starker Spieler deutlich über Ligadurchschnitt.</li>
<li>18-Darter und darunter: Bereich sehr starker Amateure.</li>
</ul>
<p>Diese Einordnung ist ein Richtwert aus Ratgebern und Rechnung, keine offizielle Tabelle. Sie hilft dir aber, deinen Geist so zu wählen, dass du etwa die Hälfte der Legs gewinnst. Genau dort lernst du am meisten: nicht zu leicht, nicht aussichtslos.</p>
<p>Ein Nachteil des Geistes sei nicht verschwiegen: Er wird nie nervös und macht nie Fehler. Echte Gegner schon. Deshalb ersetzt er keine Ligaspiele – er bereitet dich nur so gut wie möglich darauf vor.</p>` },
        { titel: 'Selbstanalyse: Hold, Break und das Leg danach', html: `<p>Nach den sieben Legs gegen den starken Geist kannst du drei aufschlussreiche Fragen beantworten:</p>
<ol>
<li><b>Wie viele deiner vier Anwurf-Legs hast du geholt?</b> Drei oder vier: Dein Scoring und Finish tragen auf diesem Niveau. Eins oder keins: Du bist noch nicht stabil bei 24 Darts – mehr Scoring- und Doppel-Block.</li>
<li><b>Hast du ein Break geschafft?</b> Wenn ja: Was war in diesem Leg anders? Oft ist es ein früher Triple-Lauf oder ein Finish über 100. Wenn nein: Wie nah warst du dran?</li>
<li><b>Wie lief das Leg direkt nach einer Niederlage?</b> Ist es deutlich schlechter als dein Schnitt, nimmst du den Ärger mit. Dann gehört der Reset-Drill in deine Woche.</li>
</ol>
<p>Notiere außerdem, in welcher Phase du die Legs verloren hast: beim Scoring (du warst nach sechs Aufnahmen noch über 100 Rest) oder beim Finish (du warst früh auf einem Finish, hast aber die Doppel nicht getroffen). Das verbindet die Matchsimulation mit deiner Statistik-Analyse von Tag 87.</p>
<p>Ein letzter Gedanke: Ergebnisse gegen den 24-Darter schwanken stark. Bei sieben Legs können zwei glückliche oder unglückliche Doppel das Ergebnis komplett drehen. Bewerte deshalb nicht das einzelne Match, sondern wiederhole die Simulation in den nächsten Wochen und schau auf die Tendenz.</p>` }
      ],
      fehler: [
        { bild: 'In Legs mit Anwurf des Geistes spielst du deutlich schlechter', ursache: 'Du fühlst dich von Beginn an unter Druck und wirfst hektisch.', korrektur: 'Gleiche Routine in jedem Leg, egal wer beginnt. Der Druck kommt erst in der letzten Aufnahme – nicht vorher.' },
        { bild: 'In der letzten Chance stellst du dir einen „sicheren“ Rest', ursache: 'Gewohnheit aus dem Training, ohne auf den Gegner zu schauen.', korrektur: 'Vor jeder Aufnahme fragen: Kann der Gegner nach dieser Aufnahme checken? Wenn ja: angreifen.' },
        { bild: 'Nach einem knapp verlorenen Leg folgt ein schwaches', ursache: 'Ärger wird ins nächste Leg mitgenommen.', korrektur: '3-R-Reset: Registrieren, Rausatmen, Routine.' },
        { bild: 'Du rechnest ständig, wie viele Legs du noch brauchst', ursache: 'Ergebnisdenken statt Fokus auf die nächste Aufnahme.', korrektur: 'Ein Leg nach dem anderen. Den Stand nur zwischen den Legs anschauen.' }
      ],
      merke: [
        'Eigener Anwurf = eine Aufnahme mehr Zeit.',
        'Holds sind Pflicht, Breaks sind Kür.',
        'Kann der Gegner nach dieser Aufnahme checken? Dann angreifen.',
        'Nach jedem verlorenen Leg: Registrieren, Rausatmen, Routine.'
      ]
    },
    aufwaermen: { text: 'Deine Einspiel-Routine in der Zehn-Minuten-Fassung, verkürzt auf 7 Minuten: Rhythmus, T20, Hauptdoppel, ein Finish. Danach 1 Minute ruhig atmen.', minuten: 8 },
    drills: [
      {
        id: 't94-d1', titel: 'Match Teil 1: Legs 1 bis 3', minuten: 15, prio: 1,
        wie: `<p>Spiele die ersten drei Legs gegen den starken Geist (501, Double-Out): Leg 1 und 3 mit eigenem Anwurf (Sieg mit höchstens 24 Darts), Leg 2 mit Anwurf des Geistes (Sieg mit höchstens 21 Darts).</p>
<p>Notiere pro Leg die Darts und ob es ein Hold, Break oder Verlust war. Trag die gewonnenen Legs ein.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Brauchst du im ersten Leg auffällig mehr Darts als in den anderen, ist dein Matchstart zu kalt – verlängere die Scoring-Phase deiner Einspiel-Routine.',
        varianten: { leichter: 'Gegen den 27-Darter (Anwurf-Legs bis 27, sonst bis 24 Darts).', schwerer: 'Gegen den 21-Darter (Anwurf-Legs bis 21, sonst bis 18 Darts).' }
      },
      {
        id: 't94-d2', titel: 'Match Teil 2: Legs 4 bis 7', minuten: 22, prio: 2,
        wie: `<p>Spiele die Legs 4 bis 7: Leg 4 und 6 mit Anwurf des Geistes (Sieg mit höchstens 21 Darts), Leg 5 und 7 mit eigenem Anwurf (Sieg mit höchstens 24 Darts). Zwischen den Legs 30 Sekunden Pause.</p>
<p>Trag die gewonnenen Legs aus diesem Teil ein. Zusammen mit Teil 1 kennst du dein Ergebnis über sieben Legs.</p>`,
        eingabe: { typ: 'treffer', von: 4, label: 'Gewonnene Legs 4 bis 7 (von 4)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Wenn dir nach einem verlorenen Leg das nächste ebenfalls entgleitet, mach in der Pause bewusst den 3-R-Reset, bevor du wieder an die Linie gehst.',
        varianten: { leichter: 'Gegen den 27-Darter.', schwerer: 'Gegen den 21-Darter.' }
      },
      {
        id: 't94-d3', titel: 'Letzte Chance: eine Aufnahme', minuten: 10, prio: 2,
        wie: `<p>Simuliere die Situation „Der Geist checkt in seiner nächsten Aufnahme“: Erzeuge 15 zufällige Reste zwischen 61 und 120. Für jeden Rest hast du genau eine Aufnahme (3 Darts).</p>
<p>Zähle die Checks. Jeder dieser Reste ist mit drei Darts checkbar – wirf also jeden Versuch mit voller Überzeugung, eine zweite Chance gibt es nicht.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks in der letzten Chance (von 15)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Zögerst du in dieser Situation lange über dem ersten Dart, sag den Weg einmal laut an und wirf dann ohne weiteres Nachdenken.',
        varianten: { leichter: 'Reste zwischen 41 und 100.', schwerer: 'Reste zwischen 81 und 130.' }
      },
      {
        id: 't94-d4', titel: '201 so schnell wie möglich', minuten: 10, prio: 2,
        wie: `<p>Spiele dreimal 201 mit Double-Out und zähle jeweils die Darts bis zum Check (Bust zählt mit 3 Darts).</p>
<p>Trag den Durchschnitt der drei Versuche ein (aufrunden). Zur Orientierung aus einem Ratgeber: 10–12 Darts gelten als gut, 7–9 als exzellent.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für 201 (Schnitt aus 3)' },
        ziel: { leicht: 13, normal: 11, schwer: 9 },
        tipp: 'Bleibst du nach zwei Aufnahmen oft bei 60 bis 80 Rest stehen, plane die zweite Aufnahme: Ab etwa 140 Rest lohnt es sich, auf einen sicheren Zwei-Dart-Rest zu zielen.',
        varianten: { leichter: '5 Versuche, die beiden schlechtesten fallen raus.', schwerer: '301 statt 201 (Ziel: leicht 18, normal 15, schwer 13).' }
      },
      {
        id: 't94-d5', titel: '201 in 9 Darts', minuten: 16, prio: 3,
        wie: `<p>Neun Durchgänge: Starte jeweils bei 201 und versuche, mit höchstens 9 Darts (3 Aufnahmen) auszuchecken. Geschafft = Durchgang gewonnen.</p>
<p>Trag die Zahl der gewonnenen Durchgänge ein.</p>`,
        eingabe: { typ: 'treffer', von: 9, label: 'Gewonnene Durchgänge (von 9)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Verlierst du viele Durchgänge mit einem Rest unter 40 am Ende, ist das Doppel dein Engpass – nicht das Scoring. Notiere die verfehlten Reste.',
        varianten: { leichter: '12 Darts pro Durchgang.', schwerer: '6 Darts pro Durchgang – laut Paul Nicholson schaffen Profis das etwa 6 von 10 Mal.' }
      },
      {
        id: 't94-d6', titel: 'Reset-Doppel', minuten: 8, prio: 3,
        wie: `<p>Wirf 36 Darts auf die Rotation D20, D16, D10. Nach jedem verfehlten Doppel machst du bewusst den 3-R-Reset: ein Wort für den Fehler, einmal lang ausatmen, Routine neu starten – auch wenn es übertrieben wirkt.</p>
<p>Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Doppel-Treffer mit Reset (von 36)' },
        ziel: { leicht: 5, normal: 8, schwer: 10 },
        tipp: 'Wenn sich der Reset nach einigen Minuten mechanisch anfühlt, ist das gut – er soll automatisch werden, damit er im Match ohne Nachdenken abläuft.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Nach zwei Fehlwürfen in Folge wechselst du auf das nächste Doppel der Rotation.' }
      }
    ],
    challenge: {
      id: 't94-c', titel: 'Entscheidungsleg gegen den Anwurf', minuten: 8,
      wie: `<p>Es steht unentschieden, der Geist hat Anwurf im letzten Leg. Spiele ein Leg 501 mit Double-Out und zähle deine Darts.</p>
<p>Gold (höchstens 18 Darts) bedeutet: Du hättest sogar gegen den 21-Darter gebreakt. Silber (höchstens 21): das Break gegen den starken Geist. Bronze (höchstens 24): Hold-Niveau – mit eigenem Anwurf hättest du dieses Leg gewonnen.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im Entscheidungsleg' },
      medaillen: { bronze: 24, silber: 21, gold: 18 }
    },
    reflexion: 'Hast du heute ein Break geschafft – und was war in diesem Leg anders als in den anderen?',
    hausaufgabe: 'Lege in deinem Protokoll zwei neue Spalten an: Holds und Breaks. Trag die Ergebnisse von heute ein.'
  },
{
    tag: 95, stufe: 5, titel: 'Dein Trainingsplan nach dem Kurs', fokus: 'mental', minuten: 55, test: false,
    lektion: {
      html: `<p>In fünf Tagen endet die Akademie – aber dein Weg geht weiter. Damit du nach dem Kurs nicht in planloses Werfen zurückfällst, baust du heute deinen <b>persönlichen Trainingsplan</b>. Grundlage sind deine Zahlen und dein Muster aus Tag 87.</p>
<p><b>Schritt 1: Umfang festlegen.</b> Sei ehrlich: Wie viele Einheiten pro Woche schaffst du realistisch? Drei Einheiten à 45 bis 60 Minuten mit Struktur bringen mehr als sieben spontane Einheiten ohne Plan. Plane lieber etwas weniger und halte es durch.</p>
<p><b>Schritt 2: Blöcke gewichten.</b> Jede Einheit besteht aus den Blöcken von Tag 81. Die Gewichtung richtet sich nach deinem größten Hebel:</p>
<ul>
<li><b>Scoring ist der Engpass:</b> etwa die Hälfte Scoring, ein Viertel Doppel, ein Viertel Checkout und Match.</li>
<li><b>Finish ist der Engpass:</b> etwa ein Viertel Scoring, die Hälfte Doppel und Checkout, ein Viertel Match.</li>
<li><b>Druck ist der Engpass:</b> normale Verteilung, aber in jeder Einheit ein Druck-Block – Leben, Konsequenzen, Geist-Legs.</li>
</ul>
<p><b>Schritt 3: Wochen-Benchmarks.</b> Lege drei feste Tests fest, die du jede Woche einmal unter gleichen Bedingungen wiederholst – zum Beispiel 20 Aufnahmen auf die T20, den Quoten-Test 60 und Bob's 27. Heute spielst du sie zum ersten Mal als Startwerte.</p>
<p><b>Schritt 4: Abwechslung einplanen.</b> Spiele wie Shanghai, Halve-It, 121 oder Catch 40 halten das Training lebendig und trainieren nebenbei wichtige Fähigkeiten.</p>
<p><b>Schritt 5: Spielpraxis suchen.</b> Training ersetzt keine echten Matches. Wenn du es noch nicht tust: Such dir einen Verein, eine Liga oder regelmäßige Turniere in deiner Nähe. Erst dort zeigt sich, ob dein Training trägt.</p>
<p>Und zum Schluss: Plane <b>Pausen</b>. Ein bis zwei trainingsfreie Tage pro Woche schützen Schulter, Ellenbogen und Motivation. Ein ausgelassener Tag ist kein Rückschritt – ein Plan, der dich auslaugt, schon.</p>
<p>Alle Drills heute sind Benchmarks. Spiele sie so, wie du sie künftig jede Woche spielen wirst: nach demselben Aufwärmen, in derselben Reihenfolge, mit voller Konzentration. Die Werte von heute sind der erste Eintrag in der Tabelle, die dich durch die nächsten Monate begleitet.</p>`,
      vertiefung: [
        { titel: 'Wissenschaft: Gewohnheiten brauchen Wochen', html: `<p>Wie lange dauert es, bis Training zur Gewohnheit wird? Eine bekannte Studie des University College London (Lally und Kollegen) hat das untersucht. Die Teilnehmenden brauchten im Mittel <b>66 Tage</b>, bis eine neue tägliche Handlung weitgehend automatisch ablief – mit großen Unterschieden zwischen den Personen.</p>
<p>Zwei Befunde sind für dich besonders wichtig:</p>
<ul>
<li><b>Ein einzelner verpasster Tag schadete der Gewohnheitsbildung nicht nennenswert.</b> Wer einmal aussetzt, verliert nicht alles. Wichtig ist, am nächsten Tag weiterzumachen.</li>
<li><b>Sehr unregelmäßige Teilnehmer bildeten keine Gewohnheit.</b> Wer nur ab und zu übt, muss sich jedes Mal neu überwinden.</li>
</ul>
<p>Die 100 Trainingstage dieser Akademie reichen sogar deutlich über diese Größenordnung hinaus. Wenn du bis hierhin regelmäßig trainiert hast, hast du gute Chancen, dass dein Training inzwischen kein Kraftakt mehr ist, sondern zum Alltag gehört. Diese Gewohnheit ist vielleicht das wertvollste Ergebnis des ganzen Kurses.</p>
<p>Für deinen Plan heißt das: Lege feste Tage und Uhrzeiten fest. „Montag, Mittwoch, Freitag nach dem Abendessen“ funktioniert besser als „dreimal die Woche, wenn es passt“. Und wenn ein Termin ausfällt, verschiebst du ihn – du streichst ihn nicht.</p>` },
        { titel: 'Drei Beispielpläne für verschiedene Alltage', html: `<p>Ein guter Plan passt zu deinem Leben. Drei Beispiele, die du anpassen kannst:</p>
<p><b>Plan A – wenig Zeit (5 × 25 Minuten):</b> Jeden Tag 3 Minuten Aufwärmen, 10 Minuten Hauptblock (wechselnd Scoring, Doppel, Checkout), 10 Minuten Zweitblock, 2 Minuten notieren. Einmal pro Woche ersetzt der Benchmark-Tag die Blöcke.</p>
<p><b>Plan B – klassisch (3 × 60 Minuten):</b> 8 Minuten Aufwärmen, 15 Minuten Scoring, 15 Minuten Doppel, 10 Minuten Checkout, 10 Minuten Match gegen den Geist. Pause nach etwa 30 Minuten. Am dritten Tag Benchmarks statt Scoring und Doppel.</p>
<p><b>Plan C – Ligaspieler (2 × 60 Minuten plus Ligaabend):</b> Ein Tag Scoring und Doppel, ein Tag Checkout und Match. Der Ligaabend zählt als Druck-Training. Benchmarks am Wochenende.</p>
<p>Die Gewichtung innerhalb der Blöcke richtest du nach deinem Hebel aus. Ein Beispiel: Ist das Finish dein Engpass, wird in Plan B aus „15 Minuten Scoring, 15 Doppel, 10 Checkout“ eher „10 Scoring, 18 Doppel, 12 Checkout“.</p>
<p>Halte dich an eine Faustregel aus der Praxis: Pro Einheit etwa 45 bis 60 Minuten mit Pausen, an einem Tag nicht mehr als ein paar Stunden. Und alle vier bis sechs Wochen schaust du deine Benchmarks an und passt die Gewichtung an. Ein Plan ist kein Vertrag, sondern ein Werkzeug.</p>` },
        { titel: 'Ziele setzen: Prozess, Leistung, Ergebnis', html: `<p>Die Zielsetzungsforschung, vor allem verbunden mit Locke und Latham, zeigt: Konkrete, herausfordernde Ziele bringen mehr als „gib dein Bestes“ – vorausgesetzt, du fühlst dich dem Ziel verpflichtet und bekommst Rückmeldung. Bei neuen, komplexen Aufgaben wirken dagegen <b>Lernziele</b> oft besser als harte Leistungsziele.</p>
<p>Für deinen Plan nach dem Kurs empfehlen sich drei Ebenen:</p>
<ul>
<li><b>Prozessziel (jede Einheit):</b> zum Beispiel „Vor jeder Aufnahme volle Routine“ oder „Nach jedem Block notieren“. Das hast du vollständig selbst in der Hand.</li>
<li><b>Leistungsziel (drei Monate):</b> eine Zahl aus deinen Benchmarks, zum Beispiel „Quoten-Test von 22 auf 26 %“ oder „Darts pro Leg von 25 auf 23“. Ehrgeizig, aber realistisch.</li>
<li><b>Ergebnisziel (Saison):</b> etwa „In der Liga mehr Legs gewinnen als verlieren“. Motivierend, aber von vielem abhängig, was du nicht steuerst.</li>
</ul>
<p>Wie ehrgeizig sollte ein Leistungsziel sein? Eine gute Faustregel aus Trainingsspielen: so, dass du es bei ungefähr sechs von zehn Versuchen schaffst. Wer immer trifft, ist unterfordert; wer fast nie trifft, verliert die Lust.</p>
<p>Schreib dein Ziel so auf, dass du am Ende eindeutig sagen kannst, ob du es erreicht hast. „Besser doppeln“ ist kein Ziel, „Quoten-Test vier Wochen in Folge über 25 %“ schon.</p>` },
        { titel: 'Test, Training, Test: das Prinzip hinter deinem Plan', html: `<p>Ein Trainingsplan des früheren Profis Anton Pein ist als Leistungsüberprüfung aufgebaut: Am ersten Tag ein Test, danach mehrere Tage gezieltes Training genau der Felder und Finishes, die im Test schwach waren, und am Ende derselbe Test noch einmal. Schwache Felder werden so lange geübt, bis eine bestimmte Trefferzahl erreicht ist.</p>
<p>Diese Logik kennst du: Die Akademie folgt ihr seit dem Einstufungstest. Für die Zeit nach dem Kurs übernimmst du sie in einen einfachen Zyklus:</p>
<ol>
<li><b>Woche 0:</b> Benchmarks spielen (heute).</li>
<li><b>Wochen 1–4:</b> Training mit Schwerpunkt auf dem schwächsten Benchmark. Jede Woche einmal alle Benchmarks.</li>
<li><b>Ende Woche 4:</b> Vergleich. Was hat sich bewegt? Was nicht?</li>
<li><b>Neuer Zyklus:</b> Schwerpunkt neu setzen.</li>
</ol>
<p>Warum vier Wochen? Weil einzelne Werte stark schwanken und du erst über mehrere Messungen siehst, ob sich etwas verändert hat. Kürzere Zyklen verleiten dazu, ständig umzustellen.</p>
<p>Ein Tipp für die Benchmarks: Wähle sie so, dass jeder Block vertreten ist – einer fürs Scoring, einer für Doppel, einer fürs Finish oder Match. Bob's 27 ist dabei ein strenger Test: Er bestraft schwache Doppel sofort, weil das Spiel bei 0 oder darunter endet. Gerade deshalb zeigt er Fortschritte so ehrlich.</p>` },
        { titel: 'Gesund dranbleiben: Belastung und Pausen', html: `<p>Darts ist kein Kontaktsport, aber Tausende Würfe pro Woche belasten Schulter, Ellenbogen und Finger. Belastbare Verletzungsstudien speziell für Darts gibt es kaum. Was es gibt, sind sinnvolle Regeln aus Praxis und verwandten Sportarten:</p>
<ul>
<li><b>Schmerz ist ein Stoppsignal.</b> Keine Challenge und kein Benchmark rechtfertigen Training mit Schmerzen. Halten Beschwerden an, gehört das in ärztliche Hände.</li>
<li><b>Aufwärmen gehört dazu.</b> Zwei bis fünf Minuten Mobilisation vor jeder Einheit.</li>
<li><b>Pausen einplanen.</b> In längeren Einheiten alle 20 bis 25 Minuten ein paar Minuten weg vom Board.</li>
<li><b>Ruhetage.</b> Ein bis zwei trainingsfreie Tage pro Woche.</li>
<li><b>Ermüdung ernst nehmen.</b> Wenn die Gruppe auseinanderfällt, ist Schluss. Müdes Üben prägt schlechte Bewegungen ein.</li>
</ul>
<p>Auch der Kopf braucht Pausen. Wer jahrelang trainiert, erlebt Phasen, in denen die Zahlen stagnieren oder sogar fallen. Das ist normal: Fortschritt im Darts verläuft in Wellen, nicht als gerade Linie. Nach Technikänderungen wird man oft erst einmal schlechter.</p>
<p>In solchen Phasen hilft es, das Training zu variieren, ein Spiel zu wählen, das Spaß macht, oder bewusst eine Woche leichter zu trainieren. Dein Plan muss das aushalten – und du auch. Die besten Spieler sind nicht die, die nie ein Tief haben, sondern die, die danach wieder ans Board gehen.</p>` }
      ],
      fehler: [
        { bild: 'Dein Plan sieht sechs Einheiten pro Woche vor – und nach zwei Wochen keine mehr', ursache: 'Zu ehrgeizig geplant, kein Puffer.', korrektur: 'Lieber drei Einheiten fest einplanen und eine vierte als Bonus.' },
        { bild: 'Benchmarks fallen mal so, mal so aus, und du stellst ständig um', ursache: 'Einzelwerte überbewertet.', korrektur: 'Vier-Wochen-Zyklen: erst nach mehreren Messungen die Gewichtung ändern.' },
        { bild: 'Du trainierst nur noch das, was Spaß macht', ursache: 'Ohne Plan rutscht das Training zu den Lieblingsübungen.', korrektur: 'Schwächster Benchmark bekommt immer den ersten Block der Einheit.' },
        { bild: 'Nach einem Tief hörst du ganz auf', ursache: 'Fortschritt als gerade Linie erwartet.', korrektur: 'Plateaus einplanen, in Tiefs leichter trainieren statt aufhören.' }
      ],
      merke: [
        'Weniger planen, dafür durchhalten.',
        'Blöcke nach deinem größten Hebel gewichten.',
        'Drei Wochen-Benchmarks – jede Woche unter gleichen Bedingungen.',
        'Ein verpasster Tag ist kein Drama – unregelmäßiges Training schon.'
      ]
    },
    aufwaermen: { text: 'Dein künftiges Standard-Aufwärmen für Benchmark-Tage: 2 Minuten Mobilisation, 3 Aufnahmen große 20, 3 Aufnahmen T20, je 3 Darts auf D20 und D16. Genau so wirst du es jede Woche machen.', minuten: 6 },
    drills: [
      {
        id: 't95-d1', titel: 'Benchmark Scoring: 20 Aufnahmen', minuten: 12, prio: 1,
        wie: `<p>Wirf 20 Aufnahmen auf die T20 (Ausweichen auf T19 bei Blockade erlaubt) und zähle die Punkte.</p>
<p>Trag die Summe ein. Das ist der Startwert deiner Scoring-Kurve für die Zeit nach dem Kurs.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Benchmark: Punkte in 20 Aufnahmen' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Bist du beim Benchmark nervöser als sonst, ist das gut – ein Test mit leichtem Druck ist aussagekräftiger als lockeres Werfen.',
        varianten: { leichter: '12 Aufnahmen – künftig aber immer gleich viele.', schwerer: 'Kein Ausweichen auf die T19.' }
      },
      {
        id: 't95-d2', titel: 'Benchmark Doppel: Quoten-Test 60', minuten: 12, prio: 2,
        wie: `<p>Wirf 60 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 15 Durchgänge. Zähle die Treffer und rechne die Quote aus.</p>
<p>Vergleiche mit deinem ersten Quoten-Test von Tag 84.</p>`,
        eingabe: { typ: 'prozent', label: 'Benchmark: Doppelquote im Quoten-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Liegt der Wert deutlich unter Tag 84, prüfe die Bedingungen: Uhrzeit, Müdigkeit, Reihenfolge. Benchmarks sind nur unter gleichen Bedingungen vergleichbar.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Zusätzlich D12 und D18 in der Rotation (60 Darts, 10 Durchgänge).' }
      },
      {
        id: 't95-d3', titel: "Benchmark Doppel-Druck: Bob's 27", minuten: 12, prio: 2,
        wie: `<p>Start mit 27 Punkten. Du wirfst je 3 Darts auf D1, D2 … D20 und zum Schluss 3 Darts aufs Bull. Jeder Treffer bringt den Wert des Doppels (D1 = 2, D10 = 20, Bull = 50). Triffst du mit allen drei Darts nicht, wird der Wert des Doppels einmal abgezogen.</p>
<p>Fällt dein Stand auf 0 oder darunter, ist das Spiel vorbei – trag dann 0 ein. Sonst trag deine Endpunktzahl ein.</p>`,
        eingabe: { typ: 'punkte', max: 1437, label: "Bob's-27-Endstand (0 bei Aus)" },
        ziel: { leicht: 50, normal: 150, schwer: 300 },
        tipp: 'Scheiterst du fast immer früh, zwischen D5 und D10, fehlt dir dort der Punktepuffer – notiere, an welchem Doppel genau du rausfällst, und gib ihm einen eigenen Block in deinem Plan.',
        varianten: { leichter: 'Gleiche Regeln, aber das Spiel endet nach der D20 – das Bull entfällt.', schwerer: 'Rückwärts von D20 nach D1, dann Bull – schon eine Aufnahme ohne Treffer auf die D20 beendet das Spiel (27 − 40).' }
      },
      {
        id: 't95-d4', titel: 'Benchmark Finish: Catch 40, zweite Hälfte', minuten: 22, prio: 3,
        wie: `<p>Checke die Reste 81 bis 100 der Reihe nach mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt. Ausnahme: 99 ist mit 2 Darts nicht möglich, ein Check mit 3 Darts bringt dort 3 Punkte.</p>
<p>Trag die Gesamtpunkte ein (max. 60).</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Catch-40-Punkte (81–100)' },
        ziel: { leicht: 8, normal: 13, schwer: 19 },
        tipp: 'Verschenkst du viele Punkte, weil nach dem ersten Dart ein ungerader Rest bleibt, prüfe deine Wege: 81 = T19 D12 (Single 19 lässt 62), 85 = T15 D20 (Single 15 lässt 70).',
        varianten: { leichter: 'Reste 61 bis 80.', schwerer: 'Alle 40 Reste von 61 bis 100 an zwei Tagen.' }
      },
      {
        id: 't95-d5', titel: 'Benchmark Bull: 30 Darts', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts aufs Bull. Zähle nur das Bullseye.</p>
<p>Ein Ratgeber ordnet grob ein: 1 Treffer entspricht Anfängern, 2 Kneipenspielern, 3 Superliga, 5 County-Niveau, 8 Profis. Das ist ein Erfahrungswert, aber eine schöne Messlatte.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Schwankt der Wert von Woche zu Woche stark, ist das bei so wenigen Treffern normal – schau auf den Schnitt über einen Monat.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer.', schwerer: '60 Darts, Ziel: leicht 4, normal 6, schwer 10.' }
      },
      {
        id: 't95-d6', titel: 'Benchmark Präzision: Singles-Test 63', minuten: 9, prio: 3,
        wie: `<p>Wirf je 3 Darts auf die Zahlen 1 bis 20 und dann 3 Darts aufs Bull – du gehst immer weiter, auch ohne Treffer. Ziel ist jeweils das Triple. Wertung: Single = 1, Doppel = 2, Triple = 3; beim Bull: 25 = 1, Bullseye = 2.</p>
<p>Trag die Gesamtpunkte ein (max. 186).</p>`,
        eingabe: { typ: 'punkte', max: 186, label: 'Punkte im Singles-Test (63 Darts)' },
        ziel: { leicht: 55, normal: 70, schwer: 85 },
        tipp: 'Verlierst du viele Punkte bei bestimmten Zahlen, notiere sie – meist sind es drei, vier Zahlen in derselben Boardregion.',
        varianten: { leichter: 'Ziel ist jeweils das große Single-Feld.', schwerer: 'Nur Triple-Treffer zählen (je 1 Punkt, max. 60).' }
      },
      {
        id: 't95-d7', titel: 'Frustration light', minuten: 12, prio: 3,
        wie: `<p>Du arbeitest dich von der D20 abwärts. In jeder Aufnahme wirfst du Dart 1 und 2 auf die T20. Nur wenn diese beiden zusammen mindestens 60 Punkte ergeben, darfst du mit Dart 3 auf das aktuelle Doppel werfen. Treffer: nächstes Doppel.</p>
<p>Spiele 20 Aufnahmen und trag ein, wie viele Doppel du geschafft hast.</p>`,
        eingabe: { typ: 'punkte', max: 20, label: 'Geschaffte Doppel in 20 Aufnahmen' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Kommst du selten zum dritten Dart, ist dein Scoring der Engpass. Kommst du oft hin, triffst aber nicht, sind es die Doppel – genau diese Trennung macht die Übung wertvoll.',
        varianten: { leichter: 'Schwelle 41 statt 60.', schwerer: 'Schwelle 80.' }
      }
    ],
    challenge: {
      id: 't95-c', titel: 'Doppel-Rennen aus der JDC Challenge', minuten: 8,
      wie: `<p>Dieser Teil stammt aus der JDC Challenge: Wirf je einen Dart auf D1 bis D20 und einen aufs Bull (21 Darts). Jeder Doppel-Treffer zählt 50 Punkte, das Bullseye 100. Spiele den Rundgang zweimal.</p>
<p>Trag die Summe aus beiden Rundgängen ein (max. 2200).</p>`,
      eingabe: { typ: 'punkte', max: 2200, label: 'Punkte aus 2 Doppel-Rundgängen' },
      medaillen: { bronze: 350, silber: 500, gold: 700 }
    },
    reflexion: 'Was ist dein konkretes Leistungsziel für die nächsten drei Monate – und woran merkst du eindeutig, dass du es erreicht hast?',
    hausaufgabe: 'Schreib deinen Wochenplan auf: Tage und Uhrzeiten, Dauer, Gewichtung der Blöcke, drei Benchmarks mit den heutigen Startwerten und dein Drei-Monats-Ziel. Häng ihn neben dein Board.'
  },
{
    tag: 96, stufe: 5, titel: 'Das Bull: Ziel, Finish und Ausbullen', fokus: 'bull', minuten: 50, test: false,
    lektion: {
      html: `<p>Gestern hast du deine Benchmarks für die Zeit nach dem Kurs festgelegt – darunter 30 Darts aufs Bull. Heute bekommt das Bull einen eigenen Tag. Kein anderes Ziel auf der Scheibe hat so viele Rollen: Es ist ein <b>Präzisionstest</b>, ein <b>Doppel</b> für Finishes und im Turnier oft der Wurf, der über den <b>Anwurf</b> entscheidet.</p>
<p><b>Das Ziel:</b> Das Bullseye hat einen Radius von 6,35 Millimetern, das umgebende Single-Bull (25) reicht bis 15,9 Millimeter. Anders als bei einem Doppel- oder Triple-Feld verzeiht das Bull weder in der Höhe noch zur Seite einen Fehler. Es zeigt deine Gesamtstreuung deshalb sehr ehrlich. Ein Ratgeber ordnet 30 Darts aufs Bull grob ein: ein Bullseye-Treffer entspricht Anfängern, zwei Kneipenspielern, drei der Superliga, fünf dem County-Niveau, acht Profis.</p>
<p><b>Das Finish:</b> Das Bullseye zählt als Doppel (50), die 25 nicht. Die großen Bull-Finishes wie 170, 167 oder 110 und die Wege über die 25 kennst du von Tag 85. Heute geht es um die Praxis: Wie oft triffst du das Bull, wenn ein Finish daran hängt? Und was spielst du, wenn der Dart in der 25 landet? Bei 50 Rest bleibt dann 25 – ein ungerader Rest, der einen Setup-Dart braucht (zum Beispiel 9 und D8).</p>
<p><b>Das Ausbullen:</b> Im Turnier wird der Anwurf oft per Wurf aufs Bull entschieden – ein einziger Dart, häufig ohne Einwerfen. Morgen in der Generalprobe brauchst du genau diesen Wurf. Wer den Anwurf gewinnt, hat in einem Leg eine Aufnahme mehr Zeit – was das wert ist, hast du an Tag 94 gegen den starken Geist erlebt.</p>
<p>Zum Bull gehört eine Portion Gelassenheit. Selbst auf der großen Bühne gilt das Bull als eines der schwierigsten Doppel: Eine Statistik-Analyse von PDC-Daten nennt das Bull gemeinsam mit D3, D5 und D19 als noch schwerer als die D1, auf die Profis nur in gut einem Drittel der Fälle checken. Ein verfehltes Bull ist also kein Drama, sondern Alltag.</p>
<p>Drei Grundsätze für den heutigen Tag:</p>
<ol>
<li><b>Normales Tempo.</b> Viele Spieler werden beim Bull langsamer und schieben den Dart. Das Bull verlangt denselben Wurf wie die T20 – nur mit einem anderen Zielpunkt.</li>
<li><b>Zielpunkt neben dem Blocker.</b> Steckt schon ein Dart im Bull, zielst du knapp daneben, nicht auf seinen Flight.</li>
<li><b>Plan B kennen.</b> Bei jedem Bull-Finish weißt du vorher, was du nach einer 25 oder einer Single spielst.</li>
</ol>
<p>Am Ende des Tages wirfst du noch einmal 30 Darts aufs Bull – dieselbe Übung wie gestern. Mal sehen, ob ein ganzer Tag am Bull schon einen Unterschied macht.</p>`,
      vertiefung: [
        { titel: 'Geometrie: Warum das Bull so ehrlich ist', html: `<p>Die meisten Ziele auf der Scheibe sind schmale Ringstücke. Ein Triple- oder Doppel-Feld ist nur 8 Millimeter breit, aber deutlich länger. Wer bei der D20 die Höhe trifft, darf zur Seite ein wenig danebenliegen und ist trotzdem drin. Bei senkrechten Doppeln wie der D11 ist es umgekehrt.</p>
<p>Das Bull ist dagegen ein Kreis. Mit einem Radius von 6,35 Millimetern ist das Bullseye zwar breiter als ein Doppelring, aber es begrenzt dich in <b>alle</b> Richtungen gleichzeitig. Ein Fehler in der Höhe kostet genauso wie ein Fehler zur Seite. Deshalb zeigt das Bull deine Gesamtstreuung so unbestechlich.</p>
<p>Das Bull kann dir außerdem verraten, welche Art von Streuung du hast. Lege nach 30 Darts einen Blick auf das Bild:</p>
<ul>
<li><b>Senkrechte Linie über und unter dem Bull:</b> Die Richtung stimmt, aber Tempo oder Release schwanken. Ein gleich langer Rückschwung hilft.</li>
<li><b>Waagerechte Linie links und rechts:</b> Die Höhe stimmt, aber der Arm verlässt die Wurflinie, oft weil der Ellenbogen ausweicht oder der Oberkörper mitdreht.</li>
<li><b>Runde, gleichmäßige Wolke:</b> Deine Streuung ist ausgeglichen. Jetzt geht es um die Größe der Wolke, nicht um eine Richtung.</li>
</ul>
<p>Viele Werfer streuen in der Höhe stärker als zur Seite – das ist vor allem Trainererfahrung, passt aber zu einer bekannten statistischen Darts-Arbeit, in der sich dieses Muster bei einem der Autoren zeigte. Wenn es auf dich zutrifft, lohnt es sich, beim Bull besonders auf ein gleichmäßiges Tempo zu achten.</p>
<p>Noch ein praktischer Punkt: Beim Bull zielen viele Spieler unbewusst etwas zu tief, weil das Ziel näher an der Augenhöhe liegt als die T20. Wenn deine Bull-Darts oft unten in der 25 landen, prüfe genau das.</p>` },
        { titel: 'Übungs-Hintergrund: Dead Centre, Bullseye 500 und Bull-Finishes', html: `<p>Die Bull-Übungen des Tages stammen aus verschiedenen Quellen:</p>
<ul>
<li><b>Dead Centre</b> (auch „Kill Bull“), beschrieben vom Trainer Mikko Laiho auf GoDartsPro: Du wirfst aufs Bull und musst in jeder Aufnahme mindestens 25 Punkte erzielen, sonst beginnst du von vorn. Die Punkte werden addiert. Laiho nennt 300 Punkte als Ziel für die Stufe „Intermediate“, 500 für „Advanced“ und 1000 für „Expert“. Aus der Quelle geht nicht ganz klar hervor, ob die 25 pro Wurf oder pro Aufnahme gemeint sind; die Akademie zählt pro Aufnahme.</li>
<li><b>Bullseye 500</b>, beschrieben in einem Blog des Herstellers Shot Darts: 500 Punkte am Bull sammeln, ohne einen einzigen Fehlwurf – sonst Neustart. Das ist extrem streng. Die Akademie nutzt deshalb eine Serienfassung: Du misst, wie weit du in einer festen Zahl von Darts kommst.</li>
<li><b>Bull-Finishes 81 bis 90</b>, aus einem Routinen-Ratgeber von Darts Corner: Finishes mit drei Darts über Single, Single und Bull, etwa 81 über 19, 12 und Bull. Diese Wege sind keine Standardwege – 81 spielst du im Match normalerweise über T19 und D12. Die Übung trainiert das Bull als Ziel unter Finish-Bedingungen.</li>
<li><b>Die 50er-Kette</b>, beschrieben in einem Blog von Shot Darts: Rest 50, erster Dart aufs Bull. Landet er in einer Single, spielst du den passenden Weg weiter – zum Beispiel nach einer Single 18 auf 32, also D16.</li>
</ul>
<p>Das Bull-Out-Leg, in dem du ein Leg nur mit dem Bullseye beenden darfst, ist ein Kurs-Eigenbau. Es macht aus dem Bull ein echtes Matchziel mit allem, was dazugehört: Scoren, Stellen, Plan B.</p>
<p>Zum Vergleich am Ende des Tages nutzt du wieder den Bull-Test mit 30 Darts aus dem Ratgeber von Darts Corner. Ein Tag reicht natürlich nicht, um deine Bull-Quote dauerhaft zu verändern. Aber er zeigt dir, ob Konzentration auf ein einziges Ziel deine Tagesform verbessert.</p>` },
        { titel: 'Taktik: Bull oder Single – die Entscheidung bei 50 und darunter', html: `<p>Bei 50 Rest hast du mehrere Möglichkeiten. Mit <b>einem</b> Dart in der Hand geht nur das Bull. Mit <b>zwei oder drei</b> Darts kannst du auch über eine Single gehen: 18 und D16 oder 10 und D20. Viele Spieler wählen mit drei Darts den Weg über die Single, weil das große Single-Feld viel leichter zu treffen ist als das Bull.</p>
<p>Was spricht trotzdem für das Bull mit dem ersten Dart?</p>
<ul>
<li><b>Ein Treffer beendet das Leg sofort.</b> Das kann entscheidend sein, wenn dein Gegner auf einem Finish steht.</li>
<li><b>Eine Single ist meist kein Unglück.</b> Landet der Dart außerhalb des Bulls in einer Single, bleibt oft ein brauchbarer Rest – bei 18 sind es 32, bei 10 sind es 40.</li>
</ul>
<p>Was spricht dagegen?</p>
<ul>
<li><b>Die 25 ist eine Falle.</b> Sie lässt 25 Rest – ungerade, mit zwei Darts noch machbar (9 und D8), aber nicht mehr mit einem.</li>
<li><b>Die Trefferquote.</b> Die meisten Ligaspieler treffen das große Single-Feld um ein Vielfaches öfter als das Bullseye.</li>
</ul>
<p>Eine sinnvolle Faustregel: Mit drei Darts und ohne Zeitdruck den Weg über die Single. Mit zwei Darts, wenn dein Gegner auf einem Finish steht, darf es das Bull sein – vorausgesetzt, du kennst deine Bull-Quote. Mit einem Dart gibt es keine Wahl.</p>
<p>Ähnlich ist es bei Resten wie 61 oder 65: Der Weg über die 25 (25 und D18 beziehungsweise 25 und D20) nutzt die größere Fläche der 25. Trifft der Dart stattdessen das Bullseye, bleiben 11 oder 15 – ungerade, aber mit zwei Darts machbar (3 und D4 beziehungsweise 7 und D4). Wer diese Plan-B-Wege kennt, kann die Bull-Area ruhig anvisieren.</p>` },
        { titel: 'Mentales: der eine Dart beim Ausbullen', html: `<p>Das Ausbullen ist eine besondere Situation. Du hast genau einen Dart, oft ohne richtiges Einwerfen, und alle schauen zu. Gleichzeitig hängt nicht viel daran: Der Anwurf ist ein Vorteil, aber kein Sieg.</p>
<p>Diese Mischung aus „ein Versuch“ und „nicht so wichtig“ verführt zu zwei typischen Fehlern. Manche werfen den Dart achtlos, als zähle er nicht. Andere verkrampfen, weil es der erste Wurf des Matches ist und sich wie ein Omen anfühlt.</p>
<p>Beides lässt sich mit derselben Haltung lösen: <b>Der Ausbull-Dart ist ein normaler Dart mit voller Routine.</b> Fuß in die Markierung, ausatmen, Zielpunkt, Wurf, Follow-through. Mehr nicht. Wenn du willst, machst du vorher einen Leerschwung, um den Rhythmus zu spüren – das ist an vielen Boards üblich und kostet keine Zeit.</p>
<p>Ein paar praktische Hinweise:</p>
<ul>
<li><b>Bull ins Einwerfen aufnehmen.</b> Ein paar Darts aufs Bull gehören in jede Turnier-Einspielroutine. Das kennst du von Tag 90.</li>
<li><b>Nicht auf den Dart des Gegners zielen.</b> Wirft dein Gegner zuerst und trifft gut, suchst du dir einen Zielpunkt daneben – ein Abpraller von seinem Dart hilft niemandem.</li>
<li><b>Ergebnis sofort abhaken.</b> Verlierst du das Ausbullen, hat der Gegner eine Aufnahme Vorsprung im ersten Leg – nicht mehr. Breaks sind möglich, das hast du gegen den starken Geist erlebt.</li>
</ul>
<p>Übrigens hilft dir hier dasselbe Prinzip wie beim Training unter Druck: Wer den Einzeldart oft übt, für den fühlt er sich vertraut an. Genau deshalb steckt der Ausbull-Dart auch in der Generalprobe morgen.</p>` }
      ],
      fehler: [
        { bild: 'Die Bull-Darts landen meist unten in der 25', ursache: 'Unbewusst zu tiefer Zielpunkt, weil das Bull näher an der Augenhöhe liegt.', korrektur: 'Zielpunkt bewusst in die Mitte des Bulls legen und das Tempo nicht verringern.' },
        { bild: 'Beim Bull wirst du langsamer und schiebst den Dart', ursache: 'Das kleine Ziel macht vorsichtig.', korrektur: 'Gleiches Tempo wie bei der T20. Cue-Wort „durch“ für einen vollen Follow-through.' },
        { bild: 'Nach einem Bullseye-Treffer prallt der nächste Dart ab', ursache: 'Du zielst direkt auf den steckenden Dart.', korrektur: 'Zielpunkt knapp neben den steckenden Dart legen, nicht dahinter.' },
        { bild: 'Bei 50 Rest triffst du die 25 und weißt nicht weiter', ursache: 'Kein Plan B für die 25.', korrektur: 'Vor dem Wurf festlegen: Nach der 25 bleibt 25 – dann 9 und D8 (oder 17 und D4).' }
      ],
      merke: [
        'Das Bull zeigt deine Streuung in alle Richtungen.',
        'Bullseye = Doppel (50), die 25 ist kein Finish.',
        'Bull mit normalem Tempo – nicht schieben.',
        'Ausbullen ist ein normaler Dart mit voller Routine.'
      ]
    },
    aufwaermen: { text: '2 Minuten Mobilisation, dann 3 Aufnahmen auf die T20 und 3 Aufnahmen aufs Bull – ohne Zählen, nur auf ein gleichmäßiges Tempo achten.', minuten: 6 },
    drills: [
      {
        id: 't96-d1', titel: 'Dead Centre', minuten: 10, prio: 1,
        wie: `<p>Wirf 20 Aufnahmen aufs Bull. Jede Aufnahme muss mindestens 25 Punkte bringen (25 = 25 Punkte, Bullseye = 50). Gelingt das, addierst du die Punkte der Aufnahme zu deinem Stand. Gelingt es nicht, fällt dein Stand auf 0 und du beginnst von vorn.</p>
<p>Trag den höchsten Stand ein, den du in den 20 Aufnahmen erreicht hast.</p>`,
        eingabe: { typ: 'punkte', label: 'Höchster Dead-Centre-Stand (20 Aufnahmen)' },
        ziel: { leicht: 300, normal: 450, schwer: 600 },
        tipp: 'Fällt dein Stand fast immer nach einer langen Serie, wirst du mit wachsendem Stand vorsichtiger – gleiches Tempo, gleiche Routine, egal ob du bei 50 oder bei 400 stehst.',
        varianten: { leichter: 'Eine Aufnahme ohne 25 oder Bull halbiert den Stand, statt ihn auf 0 zu setzen.', schwerer: 'Jede Aufnahme muss mindestens 50 Punkte bringen.' }
      },
      {
        id: 't96-d2', titel: 'Bull-Finishes 81 bis 90', minuten: 14, prio: 2,
        wie: `<p>Spiele die Reste 81 bis 90 der Reihe nach, zweimal hintereinander (20 Versuche), je eine Aufnahme mit 3 Darts. Der Weg ist immer Single, Single, Bull: zum Beispiel 81 = 19, 12, Bull oder 85 = 20, 15, Bull. Landet ein Dart woanders, rechnest du neu – das Leg endet nur mit dem Bullseye oder einem anderen Doppel.</p>
<p>Zähle die gecheckten Versuche.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste über das Bull (von 20)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Kommst du oft bis zum dritten Dart und verfehlst dann das Bull, ist das normal – zähle zusätzlich, wie oft du mit dem dritten Dart überhaupt aufs Bull werfen konntest.',
        varianten: { leichter: 'Zwei Aufnahmen (6 Darts) pro Rest.', schwerer: 'Der letzte Dart muss das Bullseye sein – ein Check über ein anderes Doppel zählt nicht.' }
      },
      {
        id: 't96-d3', titel: 'Die 50er-Kette', minuten: 12, prio: 2,
        wie: `<p>15 Versuche, jeder startet bei 50 Rest mit 3 Darts. Der erste Dart geht immer aufs Bull. Triffst du das Bullseye, ist der Versuch gecheckt. Landet der Dart in der 25, bleibt 25 (zum Beispiel 9 und D8). Landet er in einer Single, spielst du den passenden Weg (nach Single 18 zum Beispiel D16, nach Single 10 die D20).</p>
<p>Zähle die gecheckten Versuche.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks aus 50 mit Bull zuerst (von 15)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Wenn du nach einer 25 oft den Setup-Dart vergisst und direkt auf ein Doppel wirfst, sag dir vor jedem Versuch laut: „25 – dann 9, D8.“',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch.' }
      },
      {
        id: 't96-d4', titel: 'Bullseye 500 als Serie', minuten: 10, prio: 3,
        wie: `<p>Wirf 60 Darts aufs Bull. Jeder Dart in der 25 bringt 25 Punkte, jedes Bullseye 50. Ein einziger Dart außerhalb von 25 und Bull – auch ein Abpraller – setzt deinen Stand auf 0.</p>
<p>Trag den höchsten Stand ein, den du in den 60 Darts erreicht hast (500 wäre das Original-Ziel).</p>`,
        eingabe: { typ: 'punkte', max: 3000, label: 'Höchster Stand ohne Fehlwurf (60 Darts)' },
        ziel: { leicht: 100, normal: 150, schwer: 200 },
        tipp: 'Bricht die Serie oft beim dritten Dart einer Aufnahme, blockieren dich die steckenden Darts – such dir einen Zielpunkt neben ihnen.',
        varianten: { leichter: 'Ein Fehlwurf halbiert den Stand.', schwerer: 'Nur Bullseyes zählen, die 25 bringt 0 Punkte, setzt aber nicht zurück.' }
      },
      {
        id: 't96-d5', titel: 'Wege über die 25: 57, 61, 65', minuten: 12, prio: 3,
        wie: `<p>Drei Reste, je 5 Versuche mit 3 Darts: 57 (25 und D16), 61 (25 und D18), 65 (25 und D20). Der erste Dart geht auf die 25. Triffst du stattdessen das Bullseye, bleiben 7, 11 oder 15 – dann spielst du 3 und D2, 3 und D4 beziehungsweise 7 und D4.</p>
<p>Zähle die gecheckten Versuche (von 15).</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks über die 25 (von 15)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Landet der erste Dart oft ganz außerhalb der Bull-Area, zielst du auf die 25 wie auf ein Ringstück – nimm die Mitte des Bulls als Zielpunkt, die 25 ist die große Fläche drumherum.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch.' }
      },
      {
        id: 't96-d6', titel: 'Ein Dart auf 50', minuten: 6, prio: 3,
        wie: `<p>20 Versuche: Du stehst auf 50 Rest und hast nur noch einen Dart. Geh vor jedem Versuch einen Schritt von der Linie weg, dann zurück, volle Routine, ein Dart aufs Bull.</p>
<p>Zähle die Bullseye-Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Bullseye-Treffer mit je einem Dart (von 20)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Wird jeder Versuch langsamer, weil du auf den Treffer wartest, mach nach jedem Fehlwurf bewusst den 3-R-Reset.',
        varianten: { leichter: 'Auch die 25 zählt als halber Treffer.', schwerer: 'Nach jedem Fehlwurf 3 Aufnahmen auf die T20, bevor der nächste Versuch kommt.' }
      },
      {
        id: 't96-d7', titel: 'Bull-Out-Leg', minuten: 15, prio: 3,
        wie: `<p>Ein Leg 501, das nur mit dem <b>Bullseye</b> beendet werden darf. Ein Rest unter 50 (außer genau 0) ist ein Bust: Die Aufnahme zählt nicht, du gehst auf den Stand davor zurück. Du musst dich also auf 50, 75 (25 und Bull) oder einen anderen Bull-Rest stellen.</p>
<p>Zähle alle Darts bis zum Check (Bust-Aufnahmen mit 3 Darts) und trag sie ein. Hörst du nach 60 Darts auf, trag 60 ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts im Bull-Out-Leg' },
        ziel: { leicht: 45, normal: 38, schwer: 32 },
        tipp: 'Bust-Aufnahmen kosten hier am meisten. Plane ab etwa 110 Rest genau, welche Felder dich auf 50 oder 75 bringen – zum Beispiel 60 Rest = 10 und Bull.',
        varianten: { leichter: 'Auch Doppel zählen zum Checken, sobald du mindestens fünf Darts aufs Bull geworfen hast.', schwerer: 'Gegen den 27-Darter: Gewonnen nur, wenn du spätestens mit dem 27. Dart checkst.' }
      }
    ],
    challenge: {
      id: 't96-c', titel: '30 Bull-Darts – der Vergleich', minuten: 6,
      wie: `<p>Dieselbe Übung wie im Bull-Benchmark von gestern: 30 Darts aufs Bull, nur das Bullseye zählt.</p>
<p>Trag die Treffer ein und vergleiche mit gestern. Zur Einordnung aus einem Ratgeber: 3 Treffer entsprechen etwa der Superliga, 5 dem County-Niveau.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30)' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Welches Bild zeigen deine Bull-Darts – eher eine senkrechte Linie, eine waagerechte oder eine runde Wolke – und was sagt dir das über deinen Wurf?',
    hausaufgabe: 'Nimm deine Turnier-Einspielroutine und prüfe, ob sie Darts aufs Bull enthält. Wenn nicht, ergänze 3 Darts aufs Bull für das Ausbullen.'
  },
{
    tag: 97, stufe: 5, titel: 'Generalprobe: dein Turniertag', fokus: 'match', minuten: 75, test: false,
    lektion: {
      html: `<p>In drei Tagen ist der Abschlusstest. Heute ist die Generalprobe: Du spielst einen simulierten Turniertag – mit Einspielen, Pausen und drei Runden gegen immer stärkere Gegner. Alles, was du in Stufe 4 und 5 gelernt hast, kommt zusammen.</p>
<p><b>Der Ablauf:</b></p>
<ol>
<li><b>Ankommen:</b> Bereite dich vor wie für ein echtes Turnier. Darts kontrollieren, Ersatz-Flights und -Schäfte bereitlegen, Wasser hinstellen.</li>
<li><b>Einspielen:</b> deine persönliche Einspiel-Routine.</li>
<li><b>Runde 1:</b> drei Legs gegen den Geist, der nach 27 Darts checkt.</li>
<li><b>Pause:</b> 5 bis 10 Minuten weg vom Board, dann kurz einwerfen.</li>
<li><b>Runde 2:</b> fünf Legs gegen den starken Geist (24 Darts).</li>
<li><b>Pause:</b> wie oben.</li>
<li><b>Finale:</b> fünf Legs gegen den Geist, der nach 21 Darts checkt.</li>
</ol>
<p>Den Anwurf hast du in den Legs 1, 3 und 5, der Geist in den Legs 2 und 4. Mit eigenem Anwurf musst du spätestens in der Aufnahme checken, in der auch der Geist checken würde; bei seinem Anwurf eine Aufnahme früher. Für den 24-Darter heißt das: mit eigenem Anwurf bis 24 Darts, bei seinem bis 21 Darts. Ein Match gewinnst du mit der Mehrheit der Legs. Spiele trotzdem alle Legs aus, damit deine Statistik vollständig ist.</p>
<p>Ein Turnier ist kein Training: Zwischen den Runden gibt es <b>keine Technik-Experimente</b>. Wenn etwas nicht läuft, greifst du auf Routine, Atmung und Reset zurück – das sind deine Werkzeuge im Wettkampf.</p>
<p>Das Finale gegen den 21-Darter ist absichtlich sehr schwer. Es entspricht einem Spieler, der klar über dem Ligadurchschnitt liegt. Ein gewonnenes Leg dort ist bereits ein Erfolg. Wichtiger als das Ergebnis ist heute die Frage: <b>Bleibst du über einen langen Tag hinweg bei dir?</b> Konzentration über mehr als eine Stunde ist eine eigene Fähigkeit – und genau sie entscheidet echte Turniere.</p>
<p>Wenn du heute weniger Zeit hast, spielst du nur Runde 1 und die Challenge. Die volle Generalprobe ist aber eine der wertvollsten Einheiten des ganzen Kurses. Plane sie, wenn irgend möglich, an einem Tag mit genug Zeit ein – genau wie ein echtes Turnier.</p>`,
      vertiefung: [
        { titel: 'Turnier-Praxis: was dich am Spieltag erwartet', html: `<p>Wer zum ersten Mal ein offenes Turnier oder einen Ligaspieltag erlebt, ist oft überrascht, wie viel drumherum passiert. Ein paar Dinge, auf die du dich einstellen kannst:</p>
<ul>
<li><b>Wartezeiten:</b> Zwischen deinen Matches liegen manchmal Minuten, manchmal eine Stunde. Plane deine Kurzroutine so, dass du sie flexibel starten kannst.</li>
<li><b>Geteilte Übungsboards:</b> Beim Einwerfen bist du selten allein. Deine Notfall-Routine mit drei Minuten ist hier Gold wert.</li>
<li><b>Schreiben und Zählen:</b> Oft schreiben Spieler bei fremden Matches an. Das kostet Konzentration – nimm es als Teil des Tages, nicht als Störung.</li>
<li><b>Ausspielen des Anwurfs:</b> Wer beginnt, wird oft per Wurf aufs Bull entschieden. Ein paar Darts aufs Bull gehören deshalb in deine Einspiel-Routine.</li>
<li><b>Fremde Boards und Licht:</b> Hier zahlt sich Tag 92 aus.</li>
</ul>
<p>Was du nicht kontrollieren kannst, nimmst du hin. Was du kontrollieren kannst – Ausrüstung, Routine, Verpflegung, Einspielen –, bereitest du vor. Diese Trennung ist der Kern guter Wettkampfvorbereitung.</p>
<p>Die heutige Simulation bildet das so gut wie möglich nach: Pausen, Kurzroutinen, steigende Gegnerstärke und ein langer Spannungsbogen. Je ernster du sie nimmst, desto vertrauter wird sich dein erstes echtes Turnier anfühlen. Viele Spieler berichten, dass genau dieses „Ich habe das schon erlebt“ die Nervosität am meisten senkt.</p>` },
        { titel: 'Mentales: Warum im Wettkampf keine Technik-Experimente', html: `<p>In der Forschung zur Aufmerksamkeit unterscheidet man zwischen einem <b>inneren Fokus</b> (auf den eigenen Körper: „Ellenbogen hoch“) und einem <b>äußeren Fokus</b> (auf das Ziel und die Wirkung: „Dart in die Mitte der T20“). Eine Darts-Studie von Lohse und Kollegen (2010) fand mit äußerem Fokus kleinere Fehler und eine ökonomischere Bewegung.</p>
<p>Ganz so eindeutig ist die Lage allerdings nicht. Eine große Meta-Analyse, die Vorteile des äußeren Fokus zeigte, wird inzwischen als zurückgezogen geführt, und eine kritische Neubewertung von 2024 fand nach Korrektur für Veröffentlichungsverzerrungen kaum noch einen Effekt. In einer Darts-Studie mit Anfängern brachte der äußere Fokus keinen Vorteil.</p>
<p>Was bleibt, ist eine vernünftige Praxisregel, die Trainer seit Langem nutzen:</p>
<ul>
<li><b>Im Techniktraining</b> darfst du bewusst auf Körperteile achten – in kurzen Blöcken, mit Ruhe.</li>
<li><b>Im Match</b> bleibt der Kopf beim Ziel. Wer zwischen zwei Legs an seinem Ellenbogen herumdoktert, denkt über den Körper nach statt über den Dart.</li>
</ul>
<p>Deshalb gilt am Turniertag: Läuft es schlecht, ändere nicht die Technik, sondern hol dir deine Routine zurück. Notiere das Problem und arbeite morgen im Training daran. Ein Spieler, der mitten im Turnier umbaut, hat am Ende weder die alte noch die neue Technik.</p>` },
        { titel: 'Visualisierung: das Turnier im Kopf vorspielen', html: `<p>Mentales Vorstellen ist eines der am meisten untersuchten Werkzeuge der Sportpsychologie. Eine Meta-Analyse von Liu und Kollegen (2025) über 86 Studien mit fast 3.600 Sportlern fand einen mittleren positiven Effekt auf die Leistung. Am besten wirkte Vorstellen in Kombination mit anderen mentalen Techniken wie Selbstgespräch; als günstige Dosis ergab die Analyse etwa zehn Minuten, dreimal pro Woche.</p>
<p>Ehrlich gesagt: Die Autoren bewerten die Qualität der Belege als niedrig, und Darts war nicht dabei. Als Werkzeug ist Visualisierung trotzdem sinnvoll – sie kostet nichts, braucht kein Board und schadet nicht.</p>
<p>So kannst du sie vor einem Turnier einsetzen:</p>
<ol>
<li>Setz dich ruhig hin und schließ die Augen.</li>
<li>Stell dir den Raum vor: Licht, Geräusche, das Board.</li>
<li>Geh deine Routine Schritt für Schritt durch: Fuß in die Markierung, ausatmen, Zielpunkt, Wurf, Follow-through.</li>
<li>Sieh drei Aufnahmen auf die T20 und dann ein Finish, zum Beispiel 81 über T19 und D12.</li>
<li>Stell dir auch einen Fehlwurf vor – und deinen Reset danach.</li>
</ol>
<p>Der letzte Punkt ist wichtig. Wer sich nur perfekte Würfe vorstellt, ist überrascht, wenn es anders läuft. Wer den Umgang mit Fehlern mitdenkt, bleibt ruhiger. Verbinde das Bild mit deinem Cue-Wort, dann trainierst du beides zusammen.</p>` },
        { titel: 'Dartitis: sachlich informiert', html: `<p>Auf hohem Niveau begegnet man früher oder später dem Begriff <b>Dartitis</b>. Gemeint ist eine Störung, bei der Spieler den Dart nicht mehr flüssig loslassen können: Zucken, Verkrampfen, mehrfaches Ansetzen, Abbrechen des Wurfs, im Extremfall die Unfähigkeit loszulassen. Sie wird mit den „Yips“ im Golf verglichen.</p>
<p>In einer Online-Befragung von Klämpl und Kollegen (2020) gab etwa ein Drittel der befragten Dartspieler an, aktuell von Yips-ähnlichen Störungen betroffen zu sein – auffällig häufig erfahrene Spieler. Das ist keine repräsentative Zahl, sondern Selbstauskunft, zeigt aber: Das Phänomen ist nicht selten. Als Ursachen werden eine Form fokaler Dystonie und ein gelerntes, an bestimmte Situationen gebundenes Reaktionsmuster diskutiert. Eine gesicherte Ursache gibt es nicht.</p>
<p>Was heißt das für dich?</p>
<ul>
<li><b>Gelegentliches Zögern ist normal</b> und kein Anzeichen von Dartitis.</li>
<li><b>Sinnvolle Vorbeugung:</b> lockerer Griff, eine feste, kurze Routine, nicht ewig über dem Ziel „hängen“. Ein bewusster Abbruch mit neuem Ansatz ist besser als ein erzwungener Wurf.</li>
<li><b>Wenn ein Loslass-Problem über Wochen anhält</b> oder schlimmer wird: Pause, Variation im Rhythmus und gegebenenfalls Hilfe bei einem Sportpsychologen oder Neurologen.</li>
</ul>
<p>Die Akademie stellt keine Diagnosen und gibt keine Heilversprechen. Wichtig ist nur: Wer davon weiß, erkennt Warnzeichen früher und geht entspannter damit um.</p>` },
        { titel: 'Nach dem Match: das Drei-Zeilen-Tagebuch', html: `<p>Der wertvollste Moment eines Turniertags kommt oft nach dem letzten Dart. Jetzt sind deine Eindrücke frisch – in zwei Tagen sind sie verblasst. Trainer empfehlen deshalb ein kurzes Tagebuch nach jedem Match, das nur drei Zeilen hat:</p>
<ol>
<li><b>Was lief gut?</b> Konkret: „Holds sicher, Doppel D16 stark.“</li>
<li><b>Was war das Hauptmuster bei Fehlwürfen?</b> Ebenfalls konkret: „Im Finale die T20 oft links in der 5.“</li>
<li><b>Was übe ich morgen?</b> Eine Sache, nicht fünf.</li>
</ol>
<p>Dieses Tagebuch verbindet Wettkampf und Training. Ohne es verpufft viel Erfahrung: Man erinnert sich an das verlorene Entscheidungsleg, aber nicht daran, dass das eigentliche Problem schon in der dritten Aufnahme lag.</p>
<p>Bleib dabei sachlich. Das Tagebuch ist kein Ort für Selbstvorwürfe. „Ich bin ein schlechter Doppelspieler“ hilft dir nicht weiter, „D20 im Finale 1 von 9, alle tief“ schon. Die zweite Formulierung ist ehrlicher und zeigt dir sofort den nächsten Trainingsschritt.</p>
<p>Heute füllst du das Tagebuch zum ersten Mal nach der Generalprobe aus. Nimm es in deine Routine für jede Liga und jedes Turnier auf. Über eine Saison entsteht so eine Sammlung, die dir mehr über dein Spiel verrät als jede App.</p>` }
      ],
      fehler: [
        { bild: 'Im Finale bricht dein Scoring deutlich ein', ursache: 'Ausdauer im Kopf fehlt – lange Konzentration ist ungewohnt.', korrektur: 'Pausen konsequent nutzen, im Training künftig längere Match-Blöcke einplanen.' },
        { bild: 'Nach einer verlorenen Runde änderst du deine Technik', ursache: 'Frust – du suchst eine schnelle Lösung.', korrektur: 'Keine Experimente am Turniertag. Notieren, morgen im Training angehen.' },
        { bild: 'Gegen den stärksten Geist wirfst du zu riskant', ursache: 'Du glaubst, nur mit Glück eine Chance zu haben.', korrektur: 'Dein normales Spiel spielen. Gewinnen kannst du nur mit deiner Routine, nicht gegen sie.' },
        { bild: 'Die erste Aufnahme nach jeder Pause ist schwach', ursache: 'Kalter Wiedereinstieg.', korrektur: 'Kurzroutine (2–3 Minuten) vor jeder Runde, nicht nur vor der ersten.' }
      ],
      merke: [
        'Turniertag = Einspielen, Matches, Pausen – alles geplant.',
        'Keine Technik-Experimente im Wettkampf.',
        'Konzentration über Stunden ist eine eigene Fähigkeit.',
        'Nach jedem Match drei Zeilen: gut, Muster, morgen.'
      ]
    },
    aufwaermen: { text: 'Deine persönliche Einspiel-Routine in voller Länge, genau so, wie du sie vor einem echten Turnier spielen würdest – inklusive ein paar Darts aufs Bull für das Ausspielen des Anwurfs.', minuten: 10 },
    drills: [
      {
        id: 't97-d1', titel: 'Runde 1: gegen den 27-Darter', minuten: 15, prio: 1,
        wie: `<p>Spiele drei Legs 501 (Double-Out) gegen den Geist, der nach 27 Darts checkt. Leg 1 und 3: eigener Anwurf, Sieg mit höchstens 27 Darts. Leg 2: Anwurf des Geistes, Sieg mit höchstens 24 Darts.</p>
<p>Spiele alle drei Legs aus. Trag die gewonnenen Legs ein – mit zwei Siegen ist die Runde gewonnen.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs in Runde 1 (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Gehst du in Runde 1 zu locker an die Sache, weil der Gegner „leicht“ ist, verlierst du oft das erste Leg – volle Routine ab dem ersten Dart.',
        varianten: { leichter: 'Gegen den 30-Darter (eigener Anwurf bis 30, sonst bis 27 Darts).', schwerer: 'Gegen den 24-Darter.' }
      },
      {
        id: 't97-d2', titel: 'Runde 2: gegen den 24-Darter', minuten: 30, prio: 2,
        wie: `<p>Nach 5–10 Minuten Pause und 2 Minuten Kurzroutine: fünf Legs gegen den starken Geist. Legs 1, 3, 5: eigener Anwurf, Sieg mit höchstens 24 Darts. Legs 2 und 4: Anwurf des Geistes, Sieg mit höchstens 21 Darts.</p>
<p>Spiele alle fünf Legs aus und trag die gewonnenen ein – drei Siege gewinnen die Runde.</p>`,
        eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs in Runde 2 (von 5)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fällt dein Spiel in der Mitte der Runde ab, mach zwischen den Legs bewusst den Fokus-Wechsel: Blick weg vom Board, Schultern lockern, dann wieder einschalten.',
        varianten: { leichter: 'Gegen den 27-Darter.', schwerer: 'Gegen den 22-Darter (eigener Anwurf bis 22, sonst bis 19 Darts).' }
      },
      {
        id: 't97-d3', titel: 'Finale: gegen den 21-Darter', minuten: 30, prio: 2,
        wie: `<p>Nach Pause und Kurzroutine: fünf Legs gegen den Geist, der nach 21 Darts checkt. Legs 1, 3, 5: eigener Anwurf, Sieg mit höchstens 21 Darts. Legs 2 und 4: Anwurf des Geistes, Sieg mit höchstens 18 Darts.</p>
<p>Spiele alle fünf Legs aus und trag die gewonnenen ein. Ein Leg ist hier schon ein Erfolg.</p>`,
        eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs im Finale (von 5)' },
        ziel: { leicht: 0, normal: 1, schwer: 2 },
        tipp: 'Wirfst du gegen den starken Gegner riskanter als sonst, verlierst du deine Stärke – spiel dein normales Spiel und nutze die Chancen, die kommen.',
        varianten: { leichter: 'Gegen den 24-Darter.', schwerer: 'Gegen den 18-Darter (eigener Anwurf bis 18, sonst bis 15 Darts).' }
      },
      {
        id: 't97-d4', titel: 'Einwerfen zwischen den Runden', minuten: 8, prio: 3,
        wie: `<p>Diesen Drill spielst du in einer der Pausen: 3 Minuten Kurzroutine, danach 15 Darts auf deine zwei Hauptdoppel im Wechsel. Zähle die Treffer der 15 Darts.</p>
<p>Ziel ist nicht der Rekord, sondern das Gefühl: Bist du nach der Pause schnell wieder da?</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Doppel-Treffer nach der Pause (von 15)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Sind die ersten Darts nach der Pause deutlich schlechter, verlängere den Rhythmus-Teil der Kurzroutine um eine Minute.',
        varianten: { leichter: 'Nur auf dein Lieblingsdoppel.', schwerer: 'Ohne Kurzroutine direkt auf die Doppel.' }
      },
      {
        id: 't97-d5', titel: 'Nachbereitung: deine Problemreste', minuten: 10, prio: 3,
        wie: `<p>Nimm die fünf Reste, an denen du heute gescheitert bist (stehen sie nicht mehr fest: 32, 40, 64, 81, 100). Spiele jeden Rest dreimal mit je 3 Darts.</p>
<p>Zähle die Checks (von 15). So endet der Turniertag mit gezieltem Training statt mit Frust.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks auf deine Problemreste (von 15)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Scheiterst du am selben Rest immer wieder am ersten Dart, prüfe den Weg – vielleicht passt ein anderer besser zu deinen Doppeln.',
        varianten: { leichter: 'Je 6 Darts pro Versuch.', schwerer: 'Je 2 Darts pro Versuch (nur Reste bis 110, die mit 2 Darts möglich sind).' }
      },
      {
        id: 't97-d6', titel: 'Anwurf ausspielen', minuten: 5, prio: 3,
        wie: `<p>Im Turnier wird der Anwurf oft per Wurf aufs Bull entschieden – ein einziger Dart, ohne Einwerfen. Simuliere das 15-mal: Geh jeweils kurz weg vom Board, komm zurück, wirf genau einen Dart aufs Bull.</p>
<p>Zähle die Darts, die in der 25 oder im Bullseye stecken.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Darts in 25 oder Bull (von 15)' },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Gehen die Einzeldarts oft zu tief, fehlt ohne Einwerfen der Rhythmus – mach vor dem Dart eine Leerbewegung mit voller Routine.',
        varianten: { leichter: 'Vorher eine Aufnahme aufs Bull zum Einwerfen.', schwerer: 'Nur das Bullseye zählt (Ziel: leicht 1, normal 2, schwer 3).' }
      }
    ],
    challenge: {
      id: 't97-c', titel: 'Das Siegerleg', minuten: 8,
      wie: `<p>Zum Abschluss des langen Tages, mit müdem Kopf: ein letztes Leg 501 mit Double-Out, als ginge es um den Titel. Volle Routine, keine Eile.</p>
<p>Trag die Darts ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im Siegerleg' },
      medaillen: { bronze: 27, silber: 24, gold: 21 }
    },
    reflexion: 'Wann am Turniertag war deine Konzentration am höchsten, wann am niedrigsten – und was hat dir geholfen, zurückzukommen?',
    hausaufgabe: 'Füll dein erstes Drei-Zeilen-Tagebuch aus: Was lief gut? Was war das Hauptmuster bei Fehlwürfen? Was übst du morgen?'
  },
{
    tag: 98, stufe: 5, titel: 'Nacharbeiten nach der Generalprobe', fokus: 'checkout', minuten: 55, test: false,
    lektion: {
      html: `<p>Gestern hast du deinen Turniertag gespielt und zum ersten Mal das Drei-Zeilen-Tagebuch ausgefüllt. Die letzte Zeile lautete: <b>Was übe ich morgen?</b> Heute ist dieses Morgen. Bevor du den ersten Dart wirfst, nimm dir zwei Minuten und lies deine drei Zeilen noch einmal durch.</p>
<p>Der heutige Tag folgt einem Prinzip, das dich durch die ganze Akademie begleitet hat und das auch im Trainingsplan des früheren Profis Anton Pein steckt: <b>Test – gezieltes Training – Test.</b> Die Generalprobe war der Test. Heute trainierst du genau das, was dort nicht funktioniert hat. Und am Ende des Tages prüfst du in einem kleinen Retest, ob sich schon etwas bewegt.</p>
<p>So gehst du vor:</p>
<ol>
<li><b>Wähle höchstens zwei Schwerpunkte.</b> Wer nach einem langen Turniertag zehn Baustellen sieht, verbessert keine davon. Frag dich: Wo habe ich gestern die meisten Legs verloren – beim Scoring, beim Stellen oder am Doppel?</li>
<li><b>Schreib deine fünf Problem-Finishes auf.</b> Das sind die Reste, an denen du gestern gescheitert bist oder bei denen du am Board gezögert hast. Sie sind heute dein Kern-Drill.</li>
<li><b>Trainiere ohne Umbau.</b> Zwei Tage vor dem Abschlusstest wird an der Technik nichts mehr verändert. Du wiederholst, was du kannst, bis es sich sicher anfühlt – du baust nichts Neues.</li>
</ol>
<p>Pein arbeitet in seinem Plan mit klaren Wiederholungszahlen: Schwache Finishzahlen werden so lange trainiert, bis jede zehnmal gecheckt ist, und schwache Felder, bis eine feste Trefferzahl erreicht ist. Heute nutzt du eine verkürzte Form davon, die in eine Tageseinheit passt.</p>
<p>Zwei weitere Werkzeuge kommen dazu. Die <b>Halbierungs-Wechsel</b> trainieren genau die Doppelfolgen, die du nach einem Single-Treffer brauchst – D16, D8, D4 oder D20, D10, D5. Und die <b>Finishing-Pyramide</b> führt dich Stufe für Stufe von 60 bis 170 – mit dem kritischen Sprung von 110 auf 120, ab dem nur noch Drei-Dart-Finishes möglich sind.</p>
<p>Ein Wort zur Erwartung: Ein einziger Tag gezieltes Training verändert deine Doppelquote nicht dauerhaft. Was er verändert, ist dein <b>Gefühl</b> für die Problemstellen. Ein Rest, an dem du gestern noch gezögert hast, wird heute zu einem Rest, den du zwanzigmal gespielt hast. Genau dieses Gefühl nimmst du in den Abschlusstest mit.</p>
<p>Halte das Pensum vernünftig. Morgen ist ein leichter Tag, übermorgen der Test. Wer heute bis zur Erschöpfung wirft, steht übermorgen müde an der Linie.</p>`,
      vertiefung: [
        { titel: 'Das Pein-Prinzip im Detail', html: `<p>Der Trainingsplan von Anton Pein, veröffentlicht auf darts1.de, ist eher eine Leistungsüberprüfung als ein klassischer Trainingsplan. Sein Aufbau ist einfach und konsequent:</p>
<ul>
<li><b>Tag 1:</b> ein Test mit zehn Runden.</li>
<li><b>Tage 2 bis 10:</b> gezieltes Training genau der Felder und Finishes, die im Test schwach waren.</li>
<li><b>Tag 11:</b> derselbe Test noch einmal.</li>
</ul>
<p>Ein paar Details aus dem Plan zeigen, wie konkret das gemeint ist. An den Trainingstagen werden zwei Ziele geübt, die sich auf der Scheibe diagonal gegenüberliegen, und zwar so lange, bis eine feste Zahl an Treffern erreicht ist – je nach Niveau 25 oder 50. Schwache Finishzahlen aus dem Test kommen ins Training, bis jede zehnmal gecheckt ist. Und wer in der Scoring-Runde unter einer bestimmten Punktzahl bleibt, nimmt die T20 ins Training auf.</p>
<p>Die genauen Inhalte der zehn Testrunden sind im veröffentlichten Plan nicht vollständig beschrieben. Deshalb übernimmt die Akademie das <b>Prinzip</b>, nicht den Test selbst.</p>
<p>Warum funktioniert dieses Prinzip so gut? Weil es zwei typische Trainingsfehler verhindert. Erstens das Üben nach Lust und Laune, bei dem man immer das wirft, was ohnehin gut läuft. Zweitens das Gefühl, irgendwie besser zu werden, ohne es je zu überprüfen. Pein zwingt dich, ehrlich hinzuschauen – vorher und nachher.</p>
<p>Du kennst diese Logik aus der Akademie selbst: Einstufungstest, Training in Stufen, Stufentest. Dein Trainingsplan für die Zeit nach dem Kurs folgt ihr in Vier-Wochen-Zyklen. Heute erlebst du sie im Kleinen: Generalprobe, Nacharbeiten, Retest – und übermorgen der große Test.</p>` },
        { titel: 'Auswahl: Welche Schwäche kommt heute dran?', html: `<p>Nach einem langen Turniertag hat fast jeder das Gefühl, alles sei schiefgelaufen. Das täuscht. Meist gibt es ein oder zwei Muster, die den größten Teil der verlorenen Legs erklären. Diese Muster findest du mit drei Fragen:</p>
<ol>
<li><b>Wo stand ich, als ich die Legs verloren habe?</b> Warst du nach sechs Aufnahmen noch über 100 Rest, lag es am Scoring. Warst du früh auf einem Finish, hast aber die Doppel nicht getroffen, lag es am Finish. Diese Unterscheidung kennst du von Tag 87 und aus der ATA-Messung von Tag 88.</li>
<li><b>Welche Reste haben mich gestoppt?</b> Schreib jeden Rest auf, an dem du gescheitert bist. Tauchen bestimmte Zahlen mehrfach auf, sind sie deine Problem-Finishes.</li>
<li><b>Wann im Turnier ist es passiert?</b> Lagen die Fehler vor allem im Finale, ist eher Ermüdung oder Konzentration dein Thema als Technik.</li>
</ol>
<p>Aus den Antworten wählst du höchstens zwei Schwerpunkte. Ein Beispiel: Du warst in vielen Legs früh auf einem Finish und hast mehrfach an 74 und 87 gestoppt. Dann sind deine Schwerpunkte die Problem-Finishes und die Doppel D16 und D18.</p>
<p>Ein zweites Beispiel: Deine Legs sind fast alle im Scoring verloren gegangen, die Doppel liefen ordentlich. Dann gehört die Schwellen-Leiter auf die T20 heute nach vorn, und die Doppel-Übungen werden kürzer.</p>
<p>Und wenn du die Generalprobe nicht vollständig gespielt hast? Dann nutze die Ersatz-Reste aus dem Kern-Drill und deine Benchmarks von Tag 95. Auch sie zeigen dir, wo deine größte Baustelle liegt.</p>` },
        { titel: 'Kurz vor dem Test: was jetzt noch wirkt – und was nicht', html: `<p>Zwei Tage vor einem wichtigen Termin stellen sich viele Spieler die Frage: Was kann ich jetzt noch verbessern? Die ehrliche Antwort lautet: an deinem Können nicht mehr viel, an deiner Bereitschaft dagegen eine Menge.</p>
<p><b>Was jetzt nicht mehr wirkt:</b></p>
<ul>
<li><b>Technikumbau.</b> Nach jeder Veränderung wird man erfahrungsgemäß erst einmal schlechter, bevor es besser wird. Das ist der falsche Moment für diese Delle.</li>
<li><b>Materialwechsel.</b> Die Regel von Tag 89 gilt: In den letzten zwei Wochen vor einem wichtigen Turnier wird nichts mehr geändert.</li>
<li><b>Gewaltige Umfänge.</b> Müde Wiederholungen prägen Fehler ein, und Erschöpfung nimmst du mit in den Test.</li>
</ul>
<p><b>Was jetzt noch wirkt:</b></p>
<ul>
<li><b>Vertrautheit.</b> Reste, die du heute oft gespielt hast, fühlen sich übermorgen weniger fremd an. Fremdheit kostet am Board Konzentration.</li>
<li><b>Entscheidungen vorher treffen.</b> Lege deine Wege für die Problem-Finishes heute endgültig fest – samt Plan B. Am Board sollst du nicht mehr rechnen müssen.</li>
<li><b>Erholung.</b> Ein ausgeruhter Körper wirft gleichmäßiger. Deshalb ist morgen ein leichter Tag eingeplant.</li>
</ul>
<p>Ein Hinweis aus der Lernforschung passt hier gut: Gemischtes Üben mit wechselnden Zielen fühlt sich oft schlechter an als immer dasselbe Ziel, wirkt aber häufig nachhaltiger. Wenn sich die Rotation deiner Problem-Finishes heute zäh anfühlt, ist das kein schlechtes Zeichen. Bleib dabei.</p>` },
        { titel: 'Übungs-Hintergrund: Halbierungs-Wechsel und Finishing-Pyramide', html: `<p>Zwei der heutigen Übungen stammen aus verbreiteten Trainingssammlungen:</p>
<ul>
<li><b>Halbierungs-Wechsel</b> (auf GoDartsPro als „Switching Doubles“ beschrieben): Pro Aufnahme wirfst du je einen Dart auf drei Doppel, die eine Halbierungskette bilden – zum Beispiel D16, D8, D4. Triffst du alle drei, gibt es eine Zusatzaufnahme. Die Übung trainiert genau die Folgen, die du nach einem Single-Treffer brauchst: Bei 32 Rest lässt die Single 16 einen Rest von 16, also D8; bei 40 Rest lässt die Single 20 einen Rest von 20, also D10.</li>
<li><b>Finishing-Pyramide</b> (beschrieben auf einer Fan-Referenzseite mit sehr detaillierten Regeln, deren Herkunft aber unklar ist): Stufen von 60 bis 170 in Zehnerschritten, je drei Darts pro Versuch. Ein Check bringt dich eine Stufe höher, ein Fehlversuch lässt dich auf derselben Stufe. Ein Check mit zwei Darts zählt 2 Punkte, mit drei Darts 1 Punkt.</li>
</ul>
<p>Die Pyramide hat einen eingebauten Wendepunkt: Bis 110 sind alle Stufen mit zwei Darts checkbar (110 zum Beispiel über T20 und Bull). Ab 120 geht es nur noch mit drei Darts – 120 etwa über T20, 20 und D20. Wer an diesem Sprung hängen bleibt, merkt sofort, wie viel schwerer Drei-Dart-Finishes sind. Die Höchstpunktzahl liegt bei 18: sechs Stufen mit je 2 Punkten und sechs Stufen mit je 1 Punkt.</p>
<p>Die Paar-Übung mit D16 und D4 folgt wieder dem Pein-Prinzip der gegenüberliegenden Ziele: Die 16 und die 4 liegen sich auf der Scheibe genau gegenüber – und beide gehören zur selben Halbierungskette 32, 16, 8, 4.</p>` }
      ],
      fehler: [
        { bild: 'Du trainierst heute alles ein bisschen', ursache: 'Nach dem Turniertag wirken alle Bereiche schwach.', korrektur: 'Höchstens zwei Schwerpunkte aus dem Tagebuch wählen – der Rest bekommt heute nur das Aufwärmen.' },
        { bild: 'Du baust kurz vor dem Test an deinem Griff oder Stand herum', ursache: 'Frust über die Generalprobe und der Wunsch nach einer schnellen Lösung.', korrektur: 'Kein Technikumbau vor dem Test. Notiere die Idee und probiere sie nach dem Kurs in Ruhe aus.' },
        { bild: 'Bei deinen Problem-Finishes zögerst du immer noch am Board', ursache: 'Der Weg ist nicht endgültig festgelegt.', korrektur: 'Weg und Plan B für jeden Problemrest aufschreiben und vor jedem Versuch laut ansagen.' },
        { bild: 'Nach einer Stunde bist du müde, wirfst aber weiter', ursache: 'Der Wunsch, vor dem Test noch möglichst viel zu schaffen.', korrektur: 'Pensum begrenzen. Erholung ist zwei Tage vor dem Test wertvoller als jede Zusatzaufnahme.' }
      ],
      merke: [
        'Test – gezieltes Training – Test.',
        'Höchstens zwei Schwerpunkte, keine zehn.',
        'Vor dem Test: wiederholen, nicht umbauen.',
        'Wege für Problemreste heute endgültig festlegen.'
      ]
    },
    aufwaermen: { text: 'Lies zuerst dein Drei-Zeilen-Tagebuch von gestern. Dann 2 Minuten Mobilisation, 3 Aufnahmen T20 und je 4 Darts auf D20, D16 und D8 – ohne Zählen.', minuten: 7 },
    drills: [
      {
        id: 't98-d1', titel: 'Fünf Problem-Finishes in Rotation', minuten: 12, prio: 1,
        wie: `<p>Nimm die fünf Reste, an denen du in der Generalprobe gescheitert bist oder gezögert hast. Fehlen dir Notizen, nimm 36 (D18), 52 (20 D16), 74 (T14 D16), 87 (T17 D18) und 96 (T20 D18). Spiele sie im Wechsel, je eine Aufnahme mit 3 Darts pro Versuch, und sag vor jedem Versuch Weg und Plan B an.</p>
<p>Spiele 12 Minuten und trag die Zahl der Checks ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Checks auf deine Problem-Finishes in 12 Minuten' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Scheiterst du an einem Rest immer am ersten Dart, prüfe, ob ein anderer Weg besser zu deinen Doppeln passt – zum Beispiel 74 über T18 und D10 statt T14 und D16.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch (bei Resten bis 110).' }
      },
      {
        id: 't98-d2', titel: 'Pein-Paar: D16 und D4', minuten: 15, prio: 2,
        wie: `<p>Die 16 und die 4 liegen sich auf der Scheibe genau gegenüber. Wirf abwechselnd eine Aufnahme auf die D16 und eine auf die D4, bis du insgesamt <b>15 Doppel-Treffer</b> hast.</p>
<p>Zähle die Darts, die du dafür brauchst. Hast du nach 105 Darts noch keine 15 Treffer, hör auf und trag 105 ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts bis 15 Treffer auf D16/D4' },
        ziel: { leicht: 90, normal: 72, schwer: 60 },
        tipp: 'Ist eine Seite deutlich teurer, schau, wohin die Fehlwürfe gehen: bei der D16 innen in die 16, bei der D4 seitlich in die 18 oder die 13? Das Muster zeigt dir die Korrektur.',
        varianten: { leichter: '10 Treffer (Abbruch nach 75 Darts).', schwerer: '20 Treffer (Abbruch nach 130 Darts).' }
      },
      {
        id: 't98-d3', titel: 'Halbierungs-Wechsel', minuten: 12, prio: 2,
        wie: `<p>Vier Halbierungsgruppen: D16–D8–D4, D20–D10–D5, D12–D6–D3 und D8–D4–D2. Pro Aufnahme wirfst du je einen Dart auf die drei Doppel einer Gruppe, dann kommt die nächste Gruppe. Triffst du alle drei, darfst du die Gruppe sofort noch einmal werfen – diese Zusatzaufnahme zählst du nicht mit.</p>
<p>Spiele 20 Aufnahmen (fünf Runden durch alle Gruppen, 60 Darts) und zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Doppel-Treffer in den Halbierungsgruppen (von 60)' },
        ziel: { leicht: 9, normal: 12, schwer: 15 },
        tipp: 'Fallen die kleinen Doppel (D4, D3, D2) deutlich ab, zielst du dort ungenauer, weil sie „ungewohnt“ sind – nimm dir für jeden Wechsel einen klaren Zielpunkt in der Feldmitte.',
        varianten: { leichter: 'Nur die Gruppen D16–D8–D4 und D20–D10–D5.', schwerer: 'Ohne Zusatzaufnahmen und in zufälliger Reihenfolge der Gruppen (vor jeder Aufnahme ziehen).' }
      },
      {
        id: 't98-d4', titel: 'Schwellen-Leiter auf die T20', minuten: 10, prio: 2,
        wie: `<p>Wirf 20 Aufnahmen auf die T20. Die Schwelle startet bei 60 Punkten. Erreichst du sie, steigt sie für die nächste Aufnahme um 20 (80, 100, 120 …). Verfehlst du sie, sinkt sie um 20 – aber nie unter 60.</p>
<p>Trag die höchste Schwelle ein, die du in einer Aufnahme tatsächlich erreicht hast.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'Höchste erreichte Schwelle (20 Aufnahmen)' },
        ziel: { leicht: 80, normal: 100, schwer: 120 },
        tipp: 'Fällst du nach einer erreichten Schwelle sofort wieder zurück, willst du die nächste Stufe erzwingen – wirf jede Aufnahme mit derselben Ruhe, die Schwelle ist nur eine Zahl.',
        varianten: { leichter: 'Schritte von 10 Punkten statt 20.', schwerer: 'Start bei 80, Untergrenze 80.' }
      },
      {
        id: 't98-d5', titel: 'Finishing-Pyramide 60 bis 170', minuten: 12, prio: 3,
        wie: `<p>Stufen von 60 bis 170 in Zehnerschritten. Pro Versuch hast du eine Aufnahme mit 3 Darts. Gecheckt: nächste Stufe. Nicht gecheckt: dieselbe Stufe noch einmal. Ein Check mit 2 Darts bringt 2 Punkte, mit 3 Darts 1 Punkt.</p>
<p>Spiele 12 Minuten und trag deine Punkte ein (max. 18).</p>`,
        eingabe: { typ: 'punkte', max: 18, label: 'Pyramiden-Punkte (60–170, 12 Minuten)' },
        ziel: { leicht: 5, normal: 8, schwer: 11 },
        tipp: 'Bleibst du bei 110 oder 120 hängen, prüfe deine Wege: 110 = T20 Bull, 120 = T20 20 D20, 130 = T20 T18 D8.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch: 2 Punkte für einen Check mit höchstens 3 Darts, 1 Punkt für 4–6 Darts.', schwerer: 'Ein Fehlversuch führt eine Stufe zurück (nie unter 60).' }
      },
      {
        id: 't98-d6', titel: 'Retest: zwei Legs 501', minuten: 15, prio: 3,
        wie: `<p>Spiele 2 Legs 501 mit Double-Out und voller Routine. Achte besonders auf die Situationen, die du heute nachgearbeitet hast.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden) und vergleiche mit der Generalprobe.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (2 Legs)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Kommt einer deiner Problemreste im Leg vor, nimm dir bewusst Zeit für die Ansage des Wegs – genau dafür hast du heute geübt.',
        varianten: { leichter: '301 statt 501 (Ziel: leicht 18, normal 16, schwer 14).', schwerer: 'Gegen den 24-Darter: Jedes Leg zählt nur, wenn du spätestens mit dem 24. Dart checkst – sonst trag 30 ein.' }
      }
    ],
    challenge: {
      id: 't98-c', titel: 'Retest der Problem-Finishes', minuten: 8,
      wie: `<p>Deine fünf Problem-Finishes aus dem Kern-Drill, jeder zweimal, je eine Aufnahme mit 3 Darts – also 10 Versuche. Keine Wiederholung, kein Nachwerfen.</p>
<p>Zähle die Checks.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Checks auf deine Problem-Finishes (von 10)' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Welcher Problemrest fühlt sich nach heute vertrauter an – und welchen Weg hast du endgültig für ihn festgelegt?',
    hausaufgabe: 'Schreib deine fünf Problem-Finishes mit Weg und Plan B auf eine Karte und steck sie in dein Darts-Etui. Lies sie morgen einmal in Ruhe durch.'
  },
{
    tag: 99, stufe: 5, titel: 'Der Tag vor dem Abschlusstest', fokus: 'mental', minuten: 40, test: false,
    lektion: {
      html: `<p>Morgen ist Tag 100 – der Abschlusstest der Akademie. Heute geht es nicht mehr darum, besser zu werden. Heute geht es darum, morgen <b>bereit</b> zu sein: ausgeruht, mit einem klaren Ablauf im Kopf und mit dem Gefühl, dass deine Würfe dir gehören.</p>
<p>Deshalb ist heute ein leichter Tag mit einem besonderen Zweck. Du wirfst wenig, aber gezielt. Du spielst den Test im Kleinen einmal durch, damit morgen nichts Unbekanntes passiert. Und du bereitest dich mental vor – mit Werkzeugen, die du in dieser Stufe kennengelernt hast.</p>
<p><b>Was dich morgen erwartet:</b> Zuerst zeigt dir die App noch einmal den Einstufungstest – fünf Darts auf ein Doppel deiner Wahl, fünf Darts auf die T20. Danach folgt der Meilenstein der Stufe in zwei Teilen: drei Legs 501, die du im Schnitt in höchstens 24 Darts beenden solltest, und der Meilenstein-Doppeltest mit 40 Darts auf D20, D16, D10 und D8, in dem du mindestens 10 Treffer anpeilst.</p>
<p><b>Was du heute tust:</b></p>
<ul>
<li>Du wirfst einen <b>halben Doppeltest</b> und <b>ein Meilenstein-Leg</b> – nicht als Prüfung, sondern als Probelauf.</li>
<li>Du spielst den Test einmal <b>im Kopf</b> durch, Schritt für Schritt.</li>
<li>Du wirfst deine <b>Lieblingsfinishes</b> – Reste, bei denen du dich sicher fühlst.</li>
<li>Du legst drei <b>Prozessziele</b> für morgen fest.</li>
</ul>
<p><b>Was du heute nicht tust:</b> keine neuen Übungen, keine Technik-Experimente, kein Materialwechsel, kein Training bis zur Erschöpfung. Wenn sich heute ein Wurf schlecht anfühlt, ist das keine Information über morgen. Abhaken, ausatmen, weiter.</p>
<p>Ein Gedanke zur Nervosität: Wenn du morgen Herzklopfen oder feuchte Hände spürst, ist das normale Aktivierung. Dein Körper nimmt den Test ernst. Du hast in dieser Stufe unter Lärm, vor der Kamera, mit Konsequenzen und gegen starke Geister trainiert. Der Druck von morgen ist dir nicht fremd.</p>
<p>Und noch etwas: Der Test ist eine Messung an einem bestimmten Tag, kein Urteil über deine Akademie-Zeit. Wer den Meilenstein morgen knapp verfehlt, hat trotzdem hundert Tage lang strukturiert trainiert – und einen Plan, mit dem er ihn in den nächsten Wochen schafft.</p>
<p>Halte die Einheit heute kurz. Mach nach dem Training etwas ganz anderes, geh zu deiner gewohnten Zeit schlafen und pack deine Tasche am Abend. Morgen beginnt der Test nicht am Board, sondern mit einem ruhigen Morgen.</p>`,
      vertiefung: [
        { titel: 'Der Ablauf von morgen – Schritt für Schritt', html: `<p>Unsicherheit entsteht oft dort, wo man nicht genau weiß, was kommt. Deshalb hier der Ablauf des Abschlusstests, damit du ihn heute schon kennst:</p>
<ol>
<li><b>Einspielen:</b> deine volle Einspiel-Routine wie vor einem Turnier, danach eine Minute ruhig atmen und einmal den perfekten Wurf im Kopf durchspielen.</li>
<li><b>Einstufungstest:</b> Die App zeigt dir die bekannte Dartscheibe. Du wählst ein Doppel, wirfst fünf Darts darauf und tippst an, wo sie gelandet sind. Dann fünf Darts auf die T20. Wähle das Doppel heute schon aus – am besten dein stärkstes aus dem Quoten-Test.</li>
<li><b>Meilenstein-Legs:</b> drei Legs 501 mit Double-Out. Du zählst die Darts pro Leg; Bust-Aufnahmen zählen mit drei Darts. Der Schnitt soll bei höchstens 24 liegen.</li>
<li><b>Weitere Abschluss-Drills:</b> je nach deinem Tagesziel Scoring, Bob's 27, Catch 40, Bull und 121 – alles Übungen, die du kennst.</li>
<li><b>Meilenstein-Doppeltest:</b> 40 Darts auf D20, D16, D10 und D8 im Wechsel, Ziel mindestens 10 Treffer.</li>
</ol>
<p>Zwei Hinweise zum Einstufungstest: Er ist mit fünf plus fünf Darts statistisch ein sehr grobes Werkzeug. Ein Treffer mehr oder weniger sagt wenig. Schau deshalb vor allem darauf, <b>wo</b> deine Darts landen und wie eng sie beieinanderliegen – im Vergleich zu deinem allerersten Test.</p>
<p>Und zur Reihenfolge: Die Meilenstein-Legs kommen früh, wenn du frisch bist. Plane deine Kräfte so, dass für den Doppeltest am Ende noch genug Konzentration übrig ist – kurze Pausen zwischen den Teilen sind ausdrücklich erlaubt.</p>` },
        { titel: 'Den Test im Kopf spielen', html: `<p>Die Visualisierung kennst du aus der Generalprobe. Eine große Meta-Analyse von Liu und Kollegen (2025) fand einen mittleren positiven Effekt von mentalem Vorstellen auf die Leistung, besonders in Kombination mit anderen mentalen Techniken wie Selbstgespräch. Die Autoren bewerten die Qualität der Belege allerdings als niedrig, und Darts war nicht dabei. Als Werkzeug ist das Vorstellen trotzdem sinnvoll: Es kostet nichts und braucht kein Board.</p>
<p>Heute nutzt du es gezielt für den Test. So geht dein „Kino“:</p>
<ol>
<li>Setz dich ruhig hin, schließ die Augen, atme dreimal langsam aus.</li>
<li>Stell dir den Raum vor, in dem du morgen wirfst: Licht, Geräusche, dein Board.</li>
<li>Sieh dich beim Einspielen – locker, ohne Zählen.</li>
<li>Spiel das erste Meilenstein-Leg durch: Fuß in die Markierung, ausatmen, Zielpunkt, Wurf. Drei Aufnahmen auf die T20, dann ein Finish, zum Beispiel 81 über T19 und D12.</li>
<li>Stell dir auch einen Fehler vor – ein verfehltes Doppel – und deinen Reset: Registrieren, Rausatmen, Routine.</li>
<li>Sieh dich beim Doppeltest: jeder Dart ein neuer Versuch, ohne mitzuzählen.</li>
</ol>
<p>Verbinde jedes Bild mit deinem Cue-Wort. So trainierst du Vorstellung und Selbstgespräch zusammen – genau die Kombination, die in der Meta-Analyse am besten abschnitt.</p>
<p>Wichtig ist der fünfte Schritt. Wer sich nur perfekte Würfe vorstellt, ist überrascht, wenn es anders läuft. Wer den Fehler und die Reaktion darauf schon einmal im Kopf erlebt hat, bleibt ruhiger. Mach das Kino heute einmal vor dem Training und, wenn du magst, morgen früh noch einmal kurz.</p>` },
        { titel: 'Der Abend vorher: Schlaf, Essen, Material', html: `<p>Viele Tests gehen wegen Kleinigkeiten schief, die nichts mit Darts zu tun haben. Die Checkliste für heute Abend ist deshalb bewusst schlicht – sie verfolgt nur ein Ziel: Morgen sollst du nur noch an deinen Wurf denken.</p>
<ul>
<li><b>Material prüfen:</b> Spitzen, Schäfte festziehen, Flights auf Knicke kontrollieren. Ersatz-Flights und -Schäfte bereitlegen.</li>
<li><b>Nichts ändern:</b> Kein neues Gewicht, kein neuer Flight, kein neuer Griff. Die Regel von Tag 89 gilt besonders heute.</li>
<li><b>Board und Licht:</b> Ist das Board in gutem Zustand? Brennt das Licht gleichmäßig? Ein ausgefranstes Segment kannst du heute noch drehen – morgen nicht mehr.</li>
<li><b>Schlaf:</b> zur gewohnten Zeit ins Bett. Kein Versuch, besonders viel oder wenig zu schlafen.</li>
<li><b>Essen und Trinken:</b> eine normale, gewohnte Mahlzeit. Koffein so, wie du es gewohnt bist – und nüchtern spielen.</li>
<li><b>Zeit einplanen:</b> Lege fest, wann du morgen trainierst, und blocke genug Zeit. Ein gehetzter Test misst deine Hektik, nicht deine Form.</li>
</ul>
<p>Diese Punkte sind Erfahrungswissen, keine Gesundheitsratschläge. Sie kommen dir bekannt vor, weil sie zur Spieltag-Logistik von Tag 90 gehören. Der Abschlusstest ist dein persönlicher Spieltag. Behandle ihn auch so: mit Vorbereitung am Vorabend, mit einem ruhigen Start und ohne Experimente. Alles, was du heute erledigst, musst du morgen nicht mehr bedenken.</p>
<p>Ein letzter Tipp: Schreib dir heute Abend deine drei Prozessziele für morgen auf und leg den Zettel neben dein Board. Dann ist die wichtigste Entscheidung des Testtags schon getroffen, bevor er beginnt.</p>` },
        { titel: 'Mentales: Prozessziele statt Ergebnisdruck', html: `<p>Vor einem Test denken die meisten an das Ergebnis: „Ich muss unter 24 Darts bleiben.“ Das ist verständlich, aber nicht hilfreich. Paul Nicholson beschreibt, dass Spieler kurz vor einem persönlichen Meilenstein oft verkrampfen – sie denken über das Ergebnis nach statt über den nächsten Dart.</p>
<p>Die Zielsetzungsforschung, vor allem verbunden mit Locke und Latham, unterscheidet verschiedene Arten von Zielen. Konkrete Zahlenziele wirken gut, wenn du eine Aufgabe beherrschst und Rückmeldung bekommst. Unter Druck helfen dir aber <b>Prozessziele</b> oft mehr: Ziele, die du vollständig selbst in der Hand hast.</p>
<p>Für morgen bedeutet das: Der Meilenstein steht fest, du kennst ihn. Aber dein Fokus liegt auf drei Prozesszielen. Ein Vorschlag:</p>
<ol>
<li><b>Vor jeder Aufnahme volle Routine</b> – inklusive Ausatmer.</li>
<li><b>Vor jedem Doppel-Dart ein klarer Zielpunkt</b> in der Mitte des Doppelfelds.</li>
<li><b>Nach jedem Fehler der 3-R-Reset</b> – Registrieren, Rausatmen, Routine.</li>
</ol>
<p>Diese drei Ziele kannst du bei jedem einzelnen Dart erfüllen, ganz unabhängig davon, ob er trifft. Und wer sie erfüllt, gibt sich die beste Chance auf das Ergebnis.</p>
<p>Noch ein Gedanke für den Fall, dass das erste Leg schwach wird: Ein Leg in 30 Darts und zwei Legs in 21 Darts ergeben ebenfalls einen Schnitt von 24. Ein schlechter Start ist also kein verlorener Test. Den Zwischenstand schaust du dir nur zwischen den Legs an – während des Legs zählt nur der nächste Dart.</p>` }
      ],
      fehler: [
        { bild: 'Am Tag vor dem Test trainierst du besonders lange', ursache: 'Unsicherheit – du willst noch möglichst viel „mitnehmen“.', korrektur: 'Kurze Einheit, dann aufhören. Erholung bringt morgen mehr als zusätzliche Darts heute.' },
        { bild: 'Ein schwacher Probelauf heute verunsichert dich', ursache: 'Du bewertest den Probelauf wie einen Test.', korrektur: 'Der Probelauf ist eine Generalprobe für den Ablauf, nicht für das Ergebnis. Notieren, abhaken.' },
        { bild: 'Du probierst kurz vor dem Test noch einen neuen Flight oder Griff aus', ursache: 'Die Hoffnung auf eine schnelle Verbesserung.', korrektur: 'Nichts ändern. Die Idee notieren und nach dem Kurs in Ruhe testen.' },
        { bild: 'Beim Gedanken an den Test denkst du nur an die 24-Darts-Grenze', ursache: 'Ergebnisdenken statt Prozessdenken.', korrektur: 'Drei Prozessziele aufschreiben und neben das Board legen. Der Meilenstein folgt dem Prozess.' }
      ],
      merke: [
        'Heute bereit werden, nicht besser.',
        'Den Testablauf kennen – im Kopf und am Board.',
        'Nichts Neues: kein Umbau, kein Materialwechsel.',
        'Drei Prozessziele, die du bei jedem Dart erfüllen kannst.'
      ]
    },
    aufwaermen: { text: 'Dein Standard-Aufwärmen für Benchmark-Tage in ruhigem Tempo: 2 Minuten Mobilisation, 3 Aufnahmen große 20, 3 Aufnahmen T20, je 3 Darts auf D20 und D16.', minuten: 6 },
    drills: [
      {
        id: 't99-d1', titel: 'Halber Meilenstein-Doppeltest', minuten: 10, prio: 1,
        wie: `<p>Wirf 20 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 5 Durchgänge. Ganz ruhig, mit voller Routine, aber ohne Druck: Das ist ein Probelauf, kein Test.</p>
<p>Zähle die Treffer und trag sie ein.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Doppel-Treffer im halben Doppeltest (von 20)' },
        ziel: { leicht: 3, normal: 4, schwer: 6 },
        tipp: 'Läuft der Probelauf schlecht, ändere nichts – genau diesen Ablauf spielst du morgen, und dann zählt nur der nächste Dart.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Nach jedem verfehlten Doppel bewusst den 3-R-Reset, bevor der nächste Dart fliegt.' }
      },
      {
        id: 't99-d2', titel: 'Ein Meilenstein-Leg', minuten: 13, prio: 2,
        wie: `<p>Spiele ein einziges Leg 501 mit Double-Out – genau so, wie du morgen die Meilenstein-Legs spielen willst: volle Routine, Weg ansagen, Bust-Aufnahmen zählen mit 3 Darts.</p>
<p>Trag die Darts ein. Danach ist für heute Schluss mit Legs.</p>`,
        eingabe: { typ: 'darts', label: 'Darts im Probe-Leg' },
        ziel: { leicht: 27, normal: 24, schwer: 21 },
        tipp: 'Ertappst du dich dabei, schon während des Legs zu rechnen, ob du unter 24 bleibst, lenk den Blick zurück auf den Zielpunkt – das Ergebnis zählt erst am Ende.',
        varianten: { leichter: '301 statt 501 (Ziel: leicht 18, normal 16, schwer 14).', schwerer: 'Gegen den 21-Darter mit eigenem Anwurf – gewonnen nur bei höchstens 21 Darts.' }
      },
      {
        id: 't99-d3', titel: 'Kino und Routine-Würfe', minuten: 10, prio: 2,
        wie: `<p>Setz dich 3 Minuten hin und spiel den morgigen Test im Kopf durch: Einspielen, erstes Leg mit einem Fehler und deinem Reset, Doppeltest. Dann sofort 10 Aufnahmen auf die T20 mit voller Routine und deinem Cue-Wort.</p>
<p>Zähle die Aufnahmen mit mindestens 60 Punkten.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Aufnahmen mit 60+ nach der Visualisierung (von 10)' },
        ziel: { leicht: 5, normal: 6, schwer: 8 },
        tipp: 'Fällt es dir schwer, die Bilder im Kopf ruhig zu halten, sprich die Schritte leise mit – „Fuß, ausatmen, Punkt, Wurf“.',
        varianten: { leichter: 'Zähle Aufnahmen mit 41 oder mehr.', schwerer: 'Zähle Aufnahmen mit 81 oder mehr (Ziel: leicht 2, normal 3, schwer 5).' }
      },
      {
        id: 't99-d4', titel: 'Lieblingsfinishes', minuten: 10, prio: 2,
        wie: `<p>Wähle fünf Reste, bei denen du dich sicher fühlst (zum Beispiel 40, 32, 36, 64 und 81). Spiele jeden zweimal, je eine Aufnahme mit 3 Darts – 10 Versuche.</p>
<p>Zähle die Checks. Ziel ist nicht der Rekord, sondern das gute Gefühl am Ende des Trainings.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Checks auf deine Lieblingsfinishes (von 10)' },
        ziel: { leicht: 3, normal: 5, schwer: 6 },
        tipp: 'Wenn ein Lieblingsrest heute nicht fällt, ersetze ihn nicht – spiel ihn einmal mehr und hör mit einem Check auf.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch.' }
      },
      {
        id: 't99-d5', titel: 'Testprobe: fünf und fünf', minuten: 10, prio: 3,
        wie: `<p>Spiele den Einstufungstest dreimal am Board: 5 Darts auf dein gewähltes Doppel, dann 5 Darts auf die T20 – insgesamt 30 Darts. Zwischen den Durchgängen eine Minute Pause.</p>
<p>Zähle alle Treffer (Doppel und T20). Achte vor allem darauf, wie eng deine Darts beieinanderliegen.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer in 3 × Einstufungstest (von 30)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Schwanken die drei Durchgänge stark, ist das bei so wenigen Darts normal – genau deshalb zählt morgen vor allem das Bild deiner Darts, nicht die nackte Trefferzahl.',
        varianten: { leichter: 'Nur zwei Durchgänge (20 Darts, Ziel: leicht 3, normal 4, schwer 6).', schwerer: 'Jeder Durchgang mit einem anderen Doppel.' }
      },
      {
        id: 't99-d6', titel: 'Rundgang auf das innere Single-Feld', minuten: 10, prio: 3,
        wie: `<p>Zahlen 1 bis 20 der Reihe nach, zum Schluss das Bull. Gezählt wird nur ein Treffer im <b>inneren</b> Single-Feld (zwischen Bull und Triple), beim Bull die 25 oder das Bullseye. Du gehst erst weiter, wenn du getroffen hast.</p>
<p>Zähle die Darts bis zum Ende.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für den Rundgang auf das innere Single-Feld' },
        ziel: { leicht: 55, normal: 46, schwer: 40 },
        tipp: 'Brauchst du bei den Zahlen unten (17, 3, 19) deutlich mehr Darts, liegt es oft am Blickwinkel – ruhiger Blick auf die Feldmitte, kein Nachkorrigieren mit dem Körper.',
        varianten: { leichter: 'Jedes Single-Feld der Zahl zählt.', schwerer: 'Nur das äußere Single-Feld (zwischen Triple und Doppel) zählt.' }
      },
      {
        id: 't99-d7', titel: 'Zwei ruhige Legs 301', minuten: 12, prio: 3,
        wie: `<p>Spiele 2 Legs 301 mit Double-Out in deinem normalen Tempo. Keine Gegner, keine Vorgabe – nur Routine und Rhythmus.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (2 Legs 301)' },
        ziel: { leicht: 18, normal: 16, schwer: 14 },
        tipp: 'Fühlt sich der Wurf heute schwer an, spiel nur ein Leg und hör auf – Frische für morgen ist wichtiger als die zweite Zahl.',
        varianten: { leichter: 'Ein Leg reicht.', schwerer: 'Jedes Leg auf einem anderen Hauptdoppel beenden (D20, dann D16).' }
      }
    ],
    challenge: {
      id: 't99-c', titel: 'Fünf Klassiker', minuten: 9,
      wie: `<p>Fünf bekannte Reste der Reihe nach, jeder mit höchstens 6 Darts: 40 (D20), 64 (T16 D8), 81 (T19 D12), 100 (T20 D20) und 121 (T17 T10 D20). Wertung pro Rest: Check mit höchstens 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt, nicht gecheckt = 0.</p>
<p>Trag die Gesamtpunkte ein (max. 10).</p>`,
      eingabe: { typ: 'punkte', max: 10, label: 'Punkte aus den fünf Klassikern (max. 10)' },
      medaillen: { bronze: 3, silber: 5, gold: 7 }
    },
    reflexion: 'Welche drei Prozessziele nimmst du dir für den Abschlusstest vor – und woran merkst du morgen bei jedem Dart, dass du sie erfüllst?',
    hausaufgabe: 'Schreib deine drei Prozessziele auf einen Zettel und leg ihn neben dein Board. Pack heute Abend deine Darts-Tasche und geh zur gewohnten Zeit schlafen.'
  },
{
    tag: 100, stufe: 5, titel: 'Abschlusstest: deine Akademie-Bilanz', fokus: 'test', minuten: 60, test: true,
    lektion: {
      html: `<p>Das ist er: Tag 100, der Abschlusstest der Darts-Akademie. Nimm dir vor dem ersten Dart einen Moment und erinnere dich an deinen Einstufungstest. Fünf Darts auf ein Doppel, fünf auf die T20 – damals war das ein Blick ins Ungewisse. Heute weißt du, wo deine Pfeile landen, warum sie dort landen und was du tun kannst, wenn sie es nicht tun.</p>
<p><b>Was du dir erarbeitet hast:</b></p>
<ul>
<li>einen stabilen <b>Stand, Griff und Wurf</b> mit eigenem Rhythmus,</li>
<li>konstantes <b>Scoring</b> mit Gruppierung, Umschalten und Statistik,</li>
<li><b>Checkout-Wege</b> bis 170 mit Plan B und sauberem Stellen,</li>
<li>eine <b>Routine</b> gegen Druck, mit Atmung, Cue-Wort und Reset,</li>
<li>und <b>Training wie ambitionierte Ligaspieler</b>: in Blöcken, mit Zahlen, mit Einspiel-Routine und eigenem Plan.</li>
</ul>
<p><b>So läuft der Abschlusstest:</b> Die App zeigt dir zuerst noch einmal den bekannten Einstufungstest. Danach folgt der Meilenstein dieser Stufe in zwei Teilen: drei Legs 501 mit Double-Out, die du im Schnitt in höchstens 24 Darts beenden solltest – das entspricht einem 3-Dart-Average von gut 62 –, und der Meilenstein-Doppeltest mit 40 Darts, in dem du mindestens 10 Treffer (25 %) anpeilst. Wer beides schafft, trainiert und spielt auf dem Niveau eines soliden Ligaspielers.</p>
<p><b>Worauf es ankommt:</b></p>
<ol>
<li><b>Einspielen wie vor einem Turnier.</b> Deine volle Routine, keine Abkürzung.</li>
<li><b>Jeder Dart mit Routine.</b> Gerade im Test ist die Versuchung groß, schneller oder vorsichtiger zu werfen. Bleib bei dir.</li>
<li><b>Ein schlechtes Leg ist kein schlechter Test.</b> Drei Legs reichen für einen guten Schnitt. Nach einem Fehlstart: Reset und weiter.</li>
<li><b>Ehrlich zählen.</b> Bust-Aufnahmen zählen mit drei Darts. Dein Ergebnis ist nur dann etwas wert, wenn es stimmt.</li>
</ol>
<p>Und egal wie das Ergebnis aussieht: Vergleiche es mit deinem Start, nicht mit Profis im Fernsehen. Genau dieser Unterschied ist das, was du dir in deiner Zeit in der Akademie erarbeitet hast – ob du bei Tag 1 eingestiegen bist oder später. Hast du den Meilenstein heute noch nicht ganz erreicht, ist das kein Scheitern, sondern eine klare Ansage für deine nächsten vier Trainingswochen.</p>`,
      vertiefung: [
        { titel: 'Was der Einstufungstest misst – und was nicht', html: `<p>Der Einstufungstest mit fünf Darts aufs Doppel und fünf auf die T20 ist ein schöner Moment des Vergleichs. Er ist aber statistisch ein sehr grobes Werkzeug – und das solltest du wissen, bevor du sein Ergebnis bewertest.</p>
<p>Eine einfache Wahrscheinlichkeitsrechnung zeigt das: Ein Spieler, der echt 20 % seiner Darts aufs Doppel trifft, landet bei fünf Darts in etwa einem Drittel der Fälle bei null Treffern und in rund 40 % bei genau einem. Selbst ein Profi mit 40 % geht in etwa jedem zwölften Test leer aus. Ein einzelner Treffer mehr oder weniger sagt also wenig.</p>
<p>Viel aussagekräftiger ist, <b>wo</b> deine Darts landen: Wie viele stecken im richtigen Segment? Wie eng liegen sie beieinander? Ein Rechenmodell für diese Akademie zeigt: Ein Neueinsteiger bringt nur etwa 40 % seiner Darts ins 20er-Segment, ein Liga- oder Kneipenspieler etwa 60 bis 80 %, ein Profi weit über 90 %. Das Segment ist ein deutlich stabileres Signal als der Triple-Treffer.</p>
<p>Deshalb ist der eigentliche Abschluss dieser Stufe der Meilenstein mit drei Legs und 40 Doppel-Darts. Dort stecken genug Darts drin, damit der Zufall eine kleinere Rolle spielt. Schau beim Einstufungstest also vor allem auf das Bild deiner Pfeile im Vergleich zum ersten Mal – nicht auf die nackte Trefferzahl.</p>` },
        { titel: 'Dein Weg in Zahlen: Start gegen jetzt', html: `<p>Nach deinen Akademie-Wochen hast du ein Protokoll, um das dich viele Ligaspieler beneiden würden. Nutze es heute für eine ehrliche Bilanz. Lege dafür drei Zahlenpaare nebeneinander:</p>
<ul>
<li><b>Scoring:</b> Dein erster Scoring-Block aus deiner Startstufe und dein Benchmark von Tag 95 oder heute.</li>
<li><b>Doppel:</b> Deine erste gemessene Doppelquote und dein letzter Quoten-Test.</li>
<li><b>Legs:</b> Deine ersten gemessenen Darts pro Leg und die drei Meilenstein-Legs von heute.</li>
</ul>
<p>Schau dabei nicht nur auf die Differenz, sondern auf den Verlauf. Gab es Plateaus? Wann kamen die Sprünge? Viele Spieler stellen fest, dass ihre Zahlen wochenlang stagnierten und dann innerhalb weniger Tage deutlich stiegen. Das ist typisch für motorisches Lernen und genau der Grund, warum Geduld im Training so wichtig ist.</p>
<p>Schreib anschließend drei Sätze in dein Protokoll:</p>
<ol>
<li>„Am meisten verbessert habe ich mich bei …“</li>
<li>„Am wenigsten bewegt hat sich …“</li>
<li>„Mein Schwerpunkt für die nächsten vier Wochen ist deshalb …“</li>
</ol>
<p>Der dritte Satz ist die Brücke zu deinem Trainingsplan. Er sorgt dafür, dass der Kurs nicht mit einem Ergebnis endet, sondern mit einem nächsten Schritt.</p>` },
        { titel: 'Ehrlicher Ausblick: wie weit der Weg nach oben ist', html: `<p>Ein Kurs, der Ehrlichkeit verspricht, muss auch hier ehrlich sein. Ein 3-Dart-Average von 100 gilt als Weltklasse. Die besten 50 Spieler der PDC liegen nach einer Statistikseite etwa zwischen 92 und 101. Gute Spieler auf der Pro Tour werfen laut einem Händler-Ratgeber im Bereich von etwa 89 bis 93.</p>
<p>Derselbe Ratgeber ordnet grob ein: Superliga- und County-Niveau etwa 56 bis 70, die Challenge Tour etwa 71 bis 85, Tour-Profis etwa 86 bis 99. Das sind Richtwerte ohne veröffentlichte Methodik, aber sie passen gut zu anderen Benchmarks wie dem Bull-Test. Eine offizielle Average-Staffel für deutsche Ligen gibt es nicht.</p>
<p>Was heißt das? Mit gut 60 Average spielst du in einem Bereich, in dem du nach Erfahrungsberichten in vielen Kneipen- und unteren Ligen konkurrenzfähig bist. Zwischen dir und der Weltspitze liegen für die allermeisten Spieler Jahre konsequenten Trainings, viel Wettkampfpraxis und auch Talent. Und auch die Besten verfehlen die T20 und ihre Doppel mit rund 60 % ihrer Darts.</p>
<p>Das soll dich nicht entmutigen, sondern einordnen. Der Weg von 60 auf 70 ist mit dem, was du jetzt weißt, für viele Spieler erreichbar – mit Plan, Geduld und Spielpraxis. Jeder Schritt danach wird kleiner und härter. Genau deshalb ist dein persönlicher Vergleich wichtiger als jeder Blick nach oben.</p>` },
        { titel: 'Nach der Akademie: deine ersten vier Wochen', html: `<p>Damit der Schwung nicht verpufft, hier ein konkreter Fahrplan für die Zeit direkt nach dem Kurs:</p>
<ol>
<li><b>Woche 1:</b> Starte deinen Trainingsplan von Tag 95. Halte die festen Tage ein, auch wenn es sich nach dem Kurs-Ende ungewohnt anfühlt. Benchmarks am Ende der Woche.</li>
<li><b>Woche 2:</b> Such dir Spielpraxis. In Deutschland ist der Steeldart-Sport über den Deutschen Dart-Verband mit seinen Landesverbänden organisiert, mit Ligen von der Bundesliga bis zu Bezirks- und Kreisligen. Viele Vereine freuen sich über neue Spieler und bieten Trainingsabende an.</li>
<li><b>Woche 3:</b> Wiederhole die Matchsimulation gegen den starken Geist. Ist sie zu leicht geworden, senke das Limit um einen Dart.</li>
<li><b>Woche 4:</b> Erster Vier-Wochen-Vergleich deiner Benchmarks. Passe die Gewichtung deiner Blöcke an.</li>
</ol>
<p>Ein Tipp zur Motivation: Persönliche Bestwerte motivieren auf Dauer stärker als Vergleiche mit anderen. Führe in deinem Protokoll eine kleine Bestenliste – höchster Bob's-27-Wert, bester Quoten-Test, kürzestes Leg. Jeder neue Eintrag ist ein kleiner Erfolg, den dir niemand nehmen kann.</p>
<p>Und wenn du einmal ein paar Tage aussetzt: Kein Problem. Die Gewohnheitsforschung zeigt, dass ein einzelner verpasster Tag kaum schadet – erst sehr unregelmäßiges Training verhindert die Gewohnheit. Wichtig ist nur, wieder anzufangen – mit dem nächsten geplanten Training, nicht erst „wenn es wieder passt“.</p>` },
        { titel: 'Mentales: den Test spielen wie ein Finale', html: `<p>Ein Test erzeugt eigenen Druck: Du willst zeigen, dass sich das Training gelohnt hat. Dieser Druck ist nichts Schlechtes – er ist genau die Art von mildem Druck, mit dem du in den letzten Wochen trainiert hast. Nutze die Werkzeuge, die du kennst:</p>
<ul>
<li><b>Vorher:</b> Volle Einspiel-Routine. Einmal den perfekten Ablauf im Kopf durchspielen: Fuß in die Markierung, ausatmen, Zielpunkt, Wurf.</li>
<li><b>Während:</b> Ein Dart nach dem anderen. Den Zwischenstand der Legs schaust du nur zwischen den Legs an, nicht während.</li>
<li><b>Nach Fehlern:</b> Registrieren, Rausatmen, Routine. Keine Technikkorrektur.</li>
<li><b>Im Doppeltest:</b> Jeder Dart ist ein neuer Versuch. Wer nach drei Fehlwürfen zu zählen beginnt, wie viele er noch braucht, wirft den vierten mit verkrampftem Arm.</li>
</ul>
<p>Denk an die Profi-Daten: Bei Spielern, die regelmäßig unter Druck üben, zeigt sich im Schnitt kein Einbruch. Du hast in dieser Stufe genau das getan – mit Geist-Matches, Kamera, Lärm und Leben. Vertraue darauf.</p>
<p>Und wenn es heute nicht klappt, spielst du den Meilenstein in den nächsten Wochen einfach noch einmal. Der Test ist kein Urteil über dich, sondern eine Messung an einem bestimmten Tag. Dein Trainingsplan sorgt dafür, dass die nächste Messung besser wird.</p>` }
      ],
      fehler: [
        { bild: 'Im Test wirfst du schneller oder vorsichtiger als sonst', ursache: 'Testdruck verändert den Rhythmus.', korrektur: 'Bewusst die gewohnte Routine – inklusive Ausatmer vor jeder Aufnahme.' },
        { bild: 'Nach einem schwachen ersten Leg gibst du innerlich auf', ursache: 'Ergebnisdenken: Du rechnest, was du noch brauchst.', korrektur: 'Reset und nur noch das nächste Leg sehen. Ein Leg in 30 und zwei in 21 Darts ergeben auch einen Schnitt von 24.' },
        { bild: 'Im Doppeltest häufen sich nach einigen Fehlwürfen weitere', ursache: 'Zählen und Rechnen statt Werfen.', korrektur: 'Jeder Dart ist ein neuer Versuch – nicht mitrechnen, erst am Ende zählen.' }
      ],
      merke: [
        'Vergleiche nicht mit Profis, sondern mit deinem Start.',
        'Meilenstein: 3 Legs im Schnitt in max. 24 Darts und mindestens 10 von 40 im Doppeltest.',
        'Ein schlechtes Leg ist kein schlechter Test.',
        'Der Kurs endet, dein Trainingsplan beginnt.'
      ]
    },
    aufwaermen: { text: 'Deine volle Einspiel-Routine wie vor einem Turnier, danach 1 Minute ruhig atmen und einmal den perfekten Wurf im Kopf durchspielen.', minuten: 10 },
    drills: [
      {
        id: 't100-d1', titel: 'Meilenstein: drei Legs 501', minuten: 15, prio: 1,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out und zähle pro Leg die Darts bis zum Check (Bust-Aufnahmen zählen mit 3 Darts). Notiere zusätzlich alle Darts aufs Doppel und die Treffer.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden). Meilenstein: höchstens 24.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (3 Meilenstein-Legs)' },
        ziel: { leicht: 27, normal: 24, schwer: 21 },
        tipp: 'Ist das erste Leg schwach, denk an den Reset – zwei starke Legs danach reichen noch für einen guten Schnitt.',
        varianten: { leichter: 'Fünf Legs spielen, die zwei schwächsten zählen nicht.', schwerer: 'Jedes der drei Legs muss für sich in höchstens 24 Darts beendet sein – trag sonst das schlechteste Leg ein.' }
      },
      {
        id: 't100-d2', titel: 'Abschluss-Scoring: 20 Aufnahmen', minuten: 12, prio: 2,
        wie: `<p>Wirf 20 Aufnahmen auf die T20 (Ausweichen auf T19 bei Blockade erlaubt) und zähle die Punkte – genau wie im Benchmark von Tag 95.</p>
<p>Trag die Summe ein und vergleiche mit deinem Startwert.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (Abschluss)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Liegst du unter deinem Benchmark, prüfe zuerst die Bedingungen – nach drei Legs bist du müder als bei einem Benchmark direkt nach dem Aufwärmen.',
        varianten: { leichter: '12 Aufnahmen (Ziel anteilig: leicht 710, normal 790, schwer 875).', schwerer: 'Kein Ausweichen auf die T19.' }
      },
      {
        id: 't100-d3', titel: "Abschluss: Bob's 27", minuten: 12, prio: 2,
        wie: `<p>Start mit 27 Punkten, je 3 Darts auf D1 bis D20 und zum Schluss aufs Bull. Jeder Treffer bringt den Wert des Doppels, ohne Treffer in den drei Darts wird der Wert des Doppels abgezogen. Fällt dein Stand auf 0 oder darunter, ist das Spiel vorbei – trag dann 0 ein.</p>
<p>Vergleiche mit deinem Ergebnis von Tag 95.</p>`,
        eingabe: { typ: 'punkte', max: 1437, label: "Bob's-27-Endstand (0 bei Aus)" },
        ziel: { leicht: 50, normal: 150, schwer: 300 },
        tipp: 'Fällst du immer an denselben Doppeln heraus, gehören genau diese in den ersten Block deines Trainingsplans.',
        varianten: { leichter: 'Ohne Bull – das Spiel endet nach der D20.', schwerer: 'Rückwärts von D20 nach D1, dann Bull.' }
      },
      {
        id: 't100-d4', titel: 'Abschluss-Finish: Catch 40, erste Hälfte', minuten: 20, prio: 3,
        wie: `<p>Checke die Reste 61 bis 80 der Reihe nach mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt.</p>
<p>Trag die Gesamtpunkte ein (max. 60). Zusammen mit Tag 95 kennst du jetzt dein Ergebnis über alle 40 Reste von Catch 40.</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Catch-40-Punkte (61–80)' },
        ziel: { leicht: 10, normal: 15, schwer: 21 },
        tipp: 'Verlierst du bei 61 bis 70 viele Punkte, prüfe die Bull- und 25er-Wege: 61 = 25 D18, 65 = 25 D20 – oder T15 D8 und T19 D4.',
        varianten: { leichter: 'Nur 61 bis 70.', schwerer: 'Höchstens 3 Darts pro Rest (Wertung dann 3 oder 2 Punkte).' }
      },
      {
        id: 't100-d5', titel: 'Abschluss-Bull: 30 Darts', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts aufs Bull und zähle nur das Bullseye. Vergleiche mit deinem Bull-Benchmark.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Bleib beim Bull bei deinem normalen Tempo – viele Spieler werden hier langsamer und schieben den Dart.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer.', schwerer: '60 Darts, Ziel: leicht 4, normal 6, schwer 10.' }
      },
      {
        id: 't100-d6', titel: 'Abschluss: 121 mit Banker', minuten: 15, prio: 3,
        wie: `<p>Start bei 121, je 9 Darts zum Auschecken. Gecheckt: nächste Zahl. Nicht gecheckt: zurück auf 121 oder auf deinen Banker (eine Zahl, die du mit den ersten 3 Darts gecheckt hast).</p>
<p>Spiele 15 Minuten und trag die höchste gecheckte Zahl ein (0, wenn du 121 nicht geschafft hast).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (15 Minuten)' },
        ziel: { leicht: 121, normal: 123, schwer: 126 },
        tipp: 'Scheiterst du oft knapp am Doppel nach zwei guten Aufnahmen, nimm dir für den letzten Dart bewusst Zeit für den Ausatmer.',
        varianten: { leichter: '12 Darts pro Zahl.', schwerer: '6 Darts pro Zahl.' }
      }
    ],
    challenge: {
      id: 't100-c', titel: 'Meilenstein-Doppeltest', minuten: 7,
      wie: `<p>Wirf 40 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 10 Durchgänge. Zähle die Treffer.</p>
<p>Meilenstein der Stufe: mindestens 10 Treffer (25 %).</p>`,
      eingabe: { typ: 'treffer', von: 40, label: 'Doppel-Treffer im Meilenstein-Test (von 40)' },
      medaillen: { bronze: 8, silber: 10, gold: 13 }
    },
    reflexion: 'Was war der wichtigste Moment deiner Akademie-Zeit – und welches Ziel nimmst du dir als Nächstes vor?',
    hausaufgabe: 'Schreib deine Akademie-Bilanz: drei Zahlenpaare (Start gegen jetzt) und die drei Sätze aus der Vertiefung „Dein Weg in Zahlen“.'
  }
];
