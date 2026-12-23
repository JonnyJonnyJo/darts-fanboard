// Darts-Akademie – Stufe 5 „Pro-Routine“, Tage 49–60 (Schema: docs/KURS-SPEC.md, Version 2)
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
    tag: 49, stufe: 5, titel: 'Trainieren in Blöcken', fokus: 'scoring', minuten: 60, test: false,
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
<li><b>Schreib alles auf.</b> Datum, Block, Zahl – ein Heft oder eine Tabelle reicht. Diese Zahlen sind ab Tag 53 die Grundlage deiner persönlichen Analyse und an Tag 58 die Basis deines Trainingsplans.</li>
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
<p>Die wichtigste Lehre daraus: Deine Routine muss zu <b>deinem</b> Leben passen. Ein Plan mit vier Einheiten à 45 Minuten, den du drei Monate durchhältst, schlägt jeden Profi-Plan, den du nach zwei Wochen aufgibst. Genau deshalb kannst du in der Akademie dein Tagesziel frei wählen – und genau deshalb bauen wir an Tag 58 einen Plan, der zu deinem Alltag passt.</p>` }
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
        id: 't49-d1', titel: 'Scoring-Block: 15 Aufnahmen', minuten: 10, prio: 1,
        wie: `<p>Wirf 15 Aufnahmen (45 Darts) auf die T20. Steckt ein Pfeil so, dass er das Triple verdeckt, darfst du mit den restlichen Darts dieser Aufnahme auf die T19 wechseln.</p>
<p>Notiere jede Aufnahme einzeln. Teile am Ende die Summe durch 15 und runde auf eine ganze Zahl. Das ist dein Scoring-Wert pro Aufnahme – trag ihn ein.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'Punkte pro Aufnahme im Schnitt (15 Aufnahmen)' },
        ziel: { leicht: 58, normal: 66, schwer: 74 },
        tipp: 'Schwanken die Aufnahmen stark (z. B. 26, 100, 41, 85), fehlt meist ein gleichmäßiges Tempo: Lass zwischen den Aufnahmen immer gleich viel Zeit vergehen.',
        varianten: { leichter: 'Nur 10 Aufnahmen und Ausweichen auf die T19 jederzeit erlaubt.', schwerer: 'Kein Ausweichen erlaubt – auch blockierte Darts gehen auf die T20.' }
      },
      {
        id: 't49-d2', titel: 'Doppel-Block: Rotation D20 – D16 – D8', minuten: 10, prio: 2,
        wie: `<p>Wirf 15 Runden auf die Rotation D20, D16, D8: pro Runde ein Dart auf jedes der drei Doppel, also 45 Darts. Zähle alle Doppel-Treffer.</p>
<p>Vor jedem Dart: Blick auf den Draht des Doppels, ausatmen, werfen. Kein Nachkorrigieren nach einem knappen Fehlwurf.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer (von 45 Darts)' },
        ziel: { leicht: 7, normal: 9, schwer: 12 },
        tipp: 'Ist die D8 deutlich schwächer als die D20, liegt es oft an der Richtung: Die D20 liegt waagerecht (Höhe entscheidet), die D8 fast senkrecht (seitliche Genauigkeit entscheidet).',
        varianten: { leichter: 'Nur D20 und D16 im Wechsel.', schwerer: 'Rotation D20, D16, D8, D10 – und D12 als fünftes Doppel.' }
      },
      {
        id: 't49-d3', titel: 'Checkout-Block: 80 plus', minuten: 12, prio: 2,
        wie: `<p>Start bei 80 Rest. Du hast 3 Darts zum Auschecken (Double-Out). Gecheckt? Dann geht es 10 höher (90, 100 …). Nicht gecheckt? Dann eins tiefer (79, 78 …). Über 170 geht es nicht hinaus.</p>
<p>Spiele 20 Versuche. Trag die <b>höchste Zahl</b> ein, die du in diesen 20 Versuchen gecheckt hast. Hast du gar nichts gecheckt, trag 0 ein.</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchster gecheckter Rest (20 Versuche)' },
        ziel: { leicht: 80, normal: 100, schwer: 120 },
        tipp: 'Wenn du bei 79 oder 77 hängen bleibst, prüfe deine Wege: 79 = T19 D11 oder T13 D20, 77 = T19 D10 – feste Wege sparen Kopf.',
        varianten: { leichter: 'Start bei 60 statt 80.', schwerer: 'Fehlversuch bedeutet zurück auf 80.' }
      },
      {
        id: 't49-d4', titel: 'Match-Block: 3 Legs 501', minuten: 15, prio: 2,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out und voller Routine vor jeder Aufnahme. Zähle pro Leg die Darts bis zum Check (Bust-Aufnahmen zählen mit 3 Darts).</p>
<p>Trag den Durchschnitt der Darts pro Leg ein, aufgerundet auf eine ganze Zahl.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (3 Legs)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Wenn du im Leg gut scorest, aber nach 100 Rest viele Aufnahmen brauchst, ist das Finish dein Engpass – genau das misst du an Tag 53 genauer.',
        varianten: { leichter: 'Spiele 301 statt 501.', schwerer: 'Jedes Leg, das länger als 27 Darts dauert, wird wiederholt (höchstens zwei Wiederholungen).' }
      },
      {
        id: 't49-d5', titel: 'Wechselblock T20 – T19 – T18', minuten: 12, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen. In jeder Aufnahme geht Dart 1 auf die T20, Dart 2 auf die T19, Dart 3 auf die T18. Zähle alle Triple-Treffer (60 Darts).</p>
<p>Der Wechsel zwingt dich, für jeden Dart neu zu zielen – wie im Match, wenn die T20 blockiert ist.</p>`,
        eingabe: { typ: 'treffer', von: 60, label: 'Triple-Treffer (von 60 Darts)' },
        ziel: { leicht: 6, normal: 9, schwer: 12 },
        tipp: 'Landet der Dart auf der T19 oft links in der 7 oder rechts in der 3, verschiebst du beim Wechsel den Stand mit – die Füße bleiben, nur der Oberkörper dreht minimal.',
        varianten: { leichter: 'Nur T20 und T19 im Wechsel.', schwerer: 'Reihenfolge T20, T18, T19 – die Sprünge werden größer.' }
      },
      {
        id: 't49-d6', titel: 'Zeit-Doppel D16', minuten: 10, prio: 3,
        wie: `<p>Wirf 18 Aufnahmen (54 Darts) nur auf die D16. Zähle die Treffer.</p>
<p>Notiere zusätzlich in deiner Liste, ob die Fehlwürfe eher innen (Single 16), außen (Aus) oder seitlich (D8 oder D7) lagen.</p>`,
        eingabe: { typ: 'treffer', von: 54, label: 'Treffer auf D16 (von 54 Darts)' },
        ziel: { leicht: 8, normal: 11, schwer: 14 },
        tipp: 'Liegen die meisten Fehlwürfe innen im Single, zielst du zu vorsichtig – wähle als Zielpunkt die Mitte des Doppelfelds, nicht den inneren Draht.',
        varianten: { leichter: 'Nur 36 Darts.', schwerer: 'Nach zwei Fehlwürfen in Folge wird der nächste Treffer nicht gezählt.' }
      },
      {
        id: 't49-d7', titel: 'Bull-Block: 45 Darts', minuten: 8, prio: 3,
        wie: `<p>Wirf 15 Aufnahmen (45 Darts) auf das Bull. Gezählt wird nur das Bullseye (50), nicht die 25.</p>
<p>Das Bull ist ein reiner Präzisionstest: Es verzeiht keinen Fehler in Höhe oder Seite und zeigt deine Gesamtstreuung sehr ehrlich.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Bullseye-Treffer (von 45 Darts)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Liegen die Darts in einer senkrechten Linie über und unter dem Bull, stimmt die Richtung, aber das Tempo schwankt – achte auf einen gleich langen Rückschwung.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer (zwei 25er = ein Treffer).', schwerer: 'Eine Aufnahme ohne 25 oder 50 setzt deinen Zähler auf 0.' }
      }
    ],
    challenge: {
      id: 't49-c', titel: 'Block-Zweikampf', minuten: 12,
      wie: `<p>Zwei Blöcke, eine Wertung: Wirf zuerst 10 Aufnahmen auf die T20 und notiere die Punkte. Danach 30 Darts auf die Rotation D20, D16, D8 (10 Runden). Jeder Doppel-Treffer bringt 25 Bonuspunkte.</p>
<p>Trag die Summe ein: Scoring-Punkte plus 25 × Doppel-Treffer.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 25 × Doppel-Treffer' },
      medaillen: { bronze: 750, silber: 870, gold: 1000 }
    },
    reflexion: 'Welcher Block hat sich heute am produktivsten angefühlt – und in welchem hast du gemerkt, dass deine Konzentration nachlässt?',
    hausaufgabe: 'Lege dein Trainingsprotokoll an (Heft oder Tabelle) mit den Spalten Datum, Block, Übung, Ergebnis, Bedingungen, Beobachtung – und trag die Zahlen von heute nach.'
  },
{
    tag: 50, stufe: 5, titel: 'Scoring-Block mit Statistik', fokus: 'scoring', minuten: 50, test: false,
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
<p>Notiere dir das Muster jeden Tag im Protokoll. Ein einzelner Tag sagt wenig, aber nach zwei Wochen erkennst du deinen Typ. Genau diese Information nutzt du an Tag 58, wenn du entscheidest, wie lang dein Aufwärmen sein muss und wie viele Pausen deine Einheiten brauchen.</p>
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
        id: 't50-d1', titel: '100er-Zähler', minuten: 12, prio: 1,
        wie: `<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Führe eine Strichliste mit vier Spalten: 100+, 140+, 180, unter 41.</p>
<p>Trag die Zahl deiner Aufnahmen mit <b>100 oder mehr</b> ein – 140er und 180er zählen dabei mit.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 100+ (von 20)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: 'Kommen deine 100er fast nur mit dem ersten Dart als Triple zustande, verlierst du bei Dart 2 und 3 die Spannung – gib jedem Dart denselben Zielpunkt und dieselbe Ruhe.',
        varianten: { leichter: 'Zähle Aufnahmen mit 81 oder mehr.', schwerer: 'Zähle nur Aufnahmen mit 100+, bei denen kein Pfeil außerhalb des 20er-Segments liegt.' }
      },
      {
        id: 't50-d2', titel: 'Löcher stopfen', minuten: 12, prio: 2,
        wie: `<p>Wirf 20 Aufnahmen auf die T20. Diesmal zählt nicht die große Aufnahme: Zähle alle Aufnahmen mit <b>45 oder mehr</b> Punkten.</p>
<p>Dein Ziel ist, keine Ausreißer nach unten zuzulassen. Wenn zwei Pfeile gut liegen, wirf den dritten bewusst ruhig – kein „Jetzt noch die 140“-Wurf.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 45+ (von 20)' },
        ziel: { leicht: 14, normal: 16, schwer: 18 },
        tipp: 'Ruiniert fast immer derselbe Dart die Aufnahme (z. B. der dritte in der 1), notiere die Position im Protokoll – das ist ein Muster, kein Zufall.',
        varianten: { leichter: 'Zähle Aufnahmen mit 41 oder mehr.', schwerer: 'Zähle Aufnahmen mit 55 oder mehr.' }
      },
      {
        id: 't50-d3', titel: 'Konstanz-60er in Folge', minuten: 15, prio: 2,
        wie: `<p>Wirf 25 Aufnahmen auf die T20. Jede Aufnahme mit mindestens 60 Punkten verlängert deine Serie. Eine Aufnahme unter 60 beendet sie – du startest bei 0.</p>
<p>Trag die <b>längste Serie</b> ein, die dir in den 25 Aufnahmen gelungen ist.</p>`,
        eingabe: { typ: 'punkte', max: 25, label: 'Längste Serie mit 60+ (Aufnahmen in Folge)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: 'Bricht die Serie oft kurz vor deinem Rekord, beginnst du zu zählen statt zu werfen – richte den Blick auf den Zielpunkt, nicht auf die Strichliste.',
        varianten: { leichter: 'Die Serie läuft mit 50+ weiter.', schwerer: 'Die Serie läuft nur mit 70+ weiter.' }
      },
      {
        id: 't50-d4', titel: '100 Darts auf die 20 – gewichtet', minuten: 18, prio: 3,
        wie: `<p>Wirf 100 Darts (33 Aufnahmen plus 1 Dart) auf die T20. Wertung: Single 20 = 1 Punkt, Doppel 20 = 2 Punkte, Triple 20 = 3 Punkte, alles andere 0.</p>
<p>Trag die Gesamtpunkte ein. Diese Übung eignet sich hervorragend als Wochen-Benchmark.</p>`,
        eingabe: { typ: 'punkte', max: 300, label: 'Punkte (100 Darts, S/D/T = 1/2/3)' },
        ziel: { leicht: 115, normal: 130, schwer: 145 },
        tipp: 'Sinkt die Zahl der Treffer im 20er-Segment in den letzten 30 Darts, ist das ein Ermüdungszeichen – lockerer greifen hilft mehr als fester.',
        varianten: { leichter: 'Nur 60 Darts, Ziel anteilig (leicht 70, normal 78, schwer 87).', schwerer: 'Die Single 20 zählt nur, wenn der Dart im inneren Single-Feld (zwischen Bull und Triple) steckt.' }
      },
      {
        id: 't50-d5', titel: 'High-Score-Duell 80+', minuten: 10, prio: 3,
        wie: `<p>Du spielst gegen einen unsichtbaren Gegner. Jede Aufnahme auf die T20 mit <b>80 oder mehr</b> Punkten bringt dir einen Punkt, jede Aufnahme darunter bringt dem Gegner einen Punkt. Wer zuerst 10 Punkte hat, gewinnt.</p>
<p>Trag deine Punkte bei Spielende ein (10 = gewonnen).</p>`,
        eingabe: { typ: 'punkte', max: 10, label: 'Deine Punkte bei Spielende (max. 10)' },
        ziel: { leicht: 7, normal: 9, schwer: 10 },
        tipp: 'Gewinnst du locker, erhöhe beim nächsten Mal auf 100+. Die Schwelle ist richtig, wenn du ungefähr 6 von 10 Duellen gewinnst.',
        varianten: { leichter: 'Schwelle 60+.', schwerer: 'Schwelle 100+.' }
      },
      {
        id: 't50-d6', titel: 'Die großen Triple', minuten: 8, prio: 3,
        wie: `<p>Wirf je 9 Darts (3 Aufnahmen) auf T20, T19, T18 und T17 – insgesamt 36 Darts. Zähle die Triple-Treffer.</p>
<p>Notiere dir, welches Triple dir am leichtesten fällt. Das ist dein natürlicher Ausweichpunkt.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Triple-Treffer (von 36 Darts)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: 'Bricht die T17 deutlich ein, liegt das oft am Blickwinkel unten rechts – stell dich für die T17 nicht anders hin, sondern ziel bewusst auf die Mitte des Felds.',
        varianten: { leichter: 'Nur T20 und T19, je 18 Darts.', schwerer: 'Zusätzlich je 9 Darts auf T16 und T15 (54 Darts).' }
      },
      {
        id: 't50-d7', titel: 'Blocker-Drill', minuten: 10, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen. Jede Aufnahme beginnt auf der T20. Verdeckt ein steckender Pfeil das Triple, entscheidest du für den nächsten Dart: kräftiger daneben vorbei auf die T20 oder Wechsel auf die T19.</p>
<p>Zähle die Aufnahmen mit mindestens 60 Punkten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 60+ (von 20)' },
        ziel: { leicht: 12, normal: 14, schwer: 16 },
        tipp: 'Prallen Pfeile oft vom Blocker ab, zielst du direkt auf ihn – such dir einen Zielpunkt neben dem steckenden Pfeil, nicht dahinter.',
        varianten: { leichter: 'Wechsel auf die T19 ist bei jedem Blocker Pflicht.', schwerer: 'Zähle nur Aufnahmen mit 80+.' }
      }
    ],
    challenge: {
      id: 't50-c', titel: 'Drei Abschnitte', minuten: 13,
      wie: `<p>Wirf 21 Aufnahmen auf die T20 (Ausweichen bei Blockade erlaubt), aufgeteilt in drei Abschnitte à 7 Aufnahmen. Notiere die Punkte je Abschnitt.</p>
<p>Trag die Gesamtsumme ein und ordne dich danach einem der vier Muster aus der Vertiefung zu.</p>`,
      eingabe: { typ: 'punkte', max: 3780, label: 'Gesamtpunkte (21 Aufnahmen)' },
      medaillen: { bronze: 1250, silber: 1420, gold: 1600 }
    },
    reflexion: 'Welcher deiner drei Abschnitte war der schwächste – und welche Erklärung passt am besten dazu?',
    hausaufgabe: 'Schau dir 10 Minuten ein Profi-Match an und zähle nur bei einem Spieler mit: Wie viele seiner Aufnahmen liegen unter 41? Du wirst überrascht sein, wie selten das passiert.'
  },
{
    tag: 51, stufe: 5, titel: 'Doppel-Block: Quote messen und steigern', fokus: 'doppel', minuten: 50, test: false,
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
        id: 't51-d1', titel: 'Quoten-Test 60', minuten: 12, prio: 1,
        wie: `<p>Wirf 60 Darts auf die Rotation D20, D16, D10, D8: immer ein Dart pro Doppel, dann das nächste (15 Durchgänge). Zähle die Treffer.</p>
<p>Rechne die Quote aus (Treffer : 60 × 100, gerundet) und trag sie ein. Diesen Test wiederholst du ab jetzt einmal pro Woche unter gleichen Bedingungen.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Quoten-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Sinkt die Quote in der zweiten Hälfte deutlich, lässt die Konzentration nach – zähle die Treffer halblaut mit, das hält die Aufmerksamkeit hoch.',
        varianten: { leichter: 'Nur D20 und D16 im Wechsel.', schwerer: 'Rotation D20, D16, D10, D8, D12, D18 (60 Darts, 10 Durchgänge).' }
      },
      {
        id: 't51-d2', titel: 'Halbierer-Folge aus 32', minuten: 10, prio: 2,
        wie: `<p>Starte bei 32 Rest und checke mit höchstens 3 Darts. Triffst du die Single 16, geht es auf die D8, nach Single 8 auf die D4. Landest du seitlich in der 8, bleibt 24 (D12).</p>
<p>15 Versuche. Zähle die gecheckten Versuche.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks aus 32 mit max. 3 Darts (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: 'Gehst du nach der Single 16 auf der D8 oft daneben, fehlt der Blick-Reset – schau bewusst auf die D8, bevor du den Arm hebst.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Nur 2 Darts pro Versuch.' }
      },
      {
        id: 't51-d3', titel: 'Bunting-Startroutine 15/15/15', minuten: 8, prio: 2,
        wie: `<p>Wirf 15 Darts auf die D16, dann 15 auf die D20, dann 15 aufs Bull (nur das Bullseye zählt). Zähle alle Treffer zusammen.</p>
<p>Notiere die drei Einzelwerte im Protokoll – sie zeigen dir deine Tagesform auf den drei wichtigsten Finish-Zielen.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Treffer (von 45 Darts)' },
        ziel: { leicht: 7, normal: 10, schwer: 13 },
        tipp: 'Läuft das Bull deutlich schlechter als die Doppel, prüfe die Höhe: Beim Bull zielen viele Spieler unbewusst zu tief, weil das Ziel näher an der Augenhöhe liegt.',
        varianten: { leichter: 'Beim Bull zählt auch die 25.', schwerer: 'Gleiche Übung auf die Notausgänge: D8 statt D16 und D10 statt D20.' }
      },
      {
        id: 't51-d4', titel: 'Doppel-Rundgang mit drei Darts', minuten: 12, prio: 2,
        wie: `<p>Wirf je 3 Darts auf D1, D2 … D20 und zum Schluss 3 Darts aufs Bull – insgesamt 63 Darts. Du gehst immer zum nächsten Ziel weiter, egal ob du getroffen hast. Zähle alle Treffer (beim Bull nur das Bullseye).</p>
<p>Markiere in deiner Liste die drei Doppel mit den wenigsten Treffern. Das sind deine Kandidaten für Zusatztraining.</p>`,
        eingabe: { typ: 'treffer', von: 63, label: 'Doppel-Treffer (von 63 Darts)' },
        ziel: { leicht: 9, normal: 13, schwer: 17 },
        tipp: 'Fallen dir die Doppel einer Seite (z. B. links: D11, D14, D8) deutlich schwerer, liegt es selten am Stand – meist dreht der Oberkörper beim Zielen mit. Halte den Rumpf ruhig und bewege nur den Arm.',
        varianten: { leichter: 'Nur gerade Doppel D2 bis D20 (30 Darts).', schwerer: 'Rückwärts von D20 nach D1, dann Bull – und jedes Doppel mit 0 Treffern wird am Ende wiederholt.' }
      },
      {
        id: 't51-d5', titel: 'Doppelpaar-Drill', minuten: 12, prio: 3,
        wie: `<p>Wirf 20 Aufnahmen, abwechselnd auf D20 und D16 (Aufnahme 1 auf D20, Aufnahme 2 auf D16 und so weiter). Alle drei Darts einer Aufnahme gehen auf dasselbe Doppel.</p>
<p>Zähle die Aufnahmen, in denen du dieses Doppel <b>mindestens zweimal</b> getroffen hast.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 2+ Treffern (von 20)' },
        ziel: { leicht: 1, normal: 3, schwer: 5 },
        tipp: 'Nach einem Treffer verändern viele Spieler unbewusst den nächsten Wurf – sie wollen „nicht den Pfeil treffen“. Ziel auf denselben Punkt und lass den ersten Pfeil einfach stehen.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens einem Treffer.', schwerer: 'Nur D8 und D10 im Wechsel.' }
      },
      {
        id: 't51-d6', titel: 'Ungeliebte Doppel mit Split', minuten: 10, prio: 3,
        wie: `<p>Drei Startreste, je 5 Versuche mit höchstens 3 Darts: 18 (D9), 14 (D7), 34 (D17). Landet ein Dart innen in der Single, spielst du die passende Folge: bei 18 Rest nach Single 9 zum Beispiel 1 und D4, bei 14 nach Single 7 zum Beispiel 3 und D2, bei 34 nach Single 17 zum Beispiel 1 und D8.</p>
<p>Zähle die gecheckten Versuche (von 15).</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Gecheckte Versuche (von 15)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Wenn du auf ungeraden Doppeln auffällig oft ins Aus wirfst, zielst du aus Unsicherheit zu weit außen – such dir auch hier die Feldmitte als Zielpunkt.',
        varianten: { leichter: 'Bis zu 6 Darts pro Versuch.', schwerer: 'Zusätzlich 5 Versuche auf 38 (D19).' }
      },
      {
        id: 't51-d7', titel: 'Doppel-Leiter mit drei Leben', minuten: 10, prio: 3,
        wie: `<p>Starte auf der D20 und arbeite dich abwärts bis D1, dann zum Bull. Pro Doppel hast du eine Aufnahme (3 Darts). Ein Treffer bringt dich zum nächsten Doppel. Eine Aufnahme ohne Treffer kostet ein Leben – du bleibst dann auf demselben Doppel. Nach dem dritten verlorenen Leben ist Schluss.</p>
<p>Trag ein, wie viele Doppel du geschafft hast (max. 21).</p>`,
        eingabe: { typ: 'punkte', max: 21, label: 'Geschaffte Doppel bis zum dritten Lebensverlust' },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: 'Wird dein Wurf nach dem zweiten verlorenen Leben langsamer und vorsichtiger, ist das Druck – genau dafür ist die Übung da. Gleiches Tempo, bewusst ausatmen.',
        varianten: { leichter: 'Fünf Leben.', schwerer: 'Zwei Leben – und das Bull zählt nur als Bullseye.' }
      }
    ],
    challenge: {
      id: 't51-c', titel: 'Doppel-Rundgang mit einem Dart', minuten: 10,
      wie: `<p>Wirf je einen Dart auf D1 bis D20 und das Bull (21 Darts), dann den ganzen Rundgang ein zweites Mal – insgesamt 42 Darts. Kein Nachwerfen: Jedes Ziel bekommt pro Durchgang genau einen Dart. Beim Bull zählt nur das Bullseye.</p>
<p>Zähle die Treffer.</p>`,
      eingabe: { typ: 'treffer', von: 42, label: 'Treffer (von 42 Darts)' },
      medaillen: { bronze: 7, silber: 10, gold: 13 }
    },
    reflexion: 'Welches Doppel war heute dein stärkstes, welches dein schwächstes – und passt das zu deinem Gefühl?',
    hausaufgabe: 'Schreib deine fünf Hauptdoppel auf und zu jedem die Halbierungskette nach einem Single-Treffer (z. B. 32 → 16 → 8). Lern die Ketten auswendig.'
  },
{
    tag: 52, stufe: 5, titel: 'Checkout-Block: Finishes unter Realbedingungen', fokus: 'checkout', minuten: 50, test: false,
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
        id: 't52-d1', titel: 'Checkout-Roulette 41–120', minuten: 12, prio: 1,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 120 (Zufallszahl-App oder Zettel zum Ziehen). Für jeden Rest hast du eine Aufnahme mit 3 Darts.</p>
<p>Sag vor dem ersten Dart deinen Weg laut an. Zähle die gecheckten Reste.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Wenn du nach einem Single-Treffer mit dem ersten Dart oft keinen Plan hast, fehlt dir der Plan B – sag künftig Weg und Plan B laut an.',
        varianten: { leichter: 'Reste nur zwischen 41 und 80.', schwerer: 'Reste zwischen 61 und 130.' }
      },
      {
        id: 't52-d2', titel: 'Zwei-Dart-Situationen', minuten: 10, prio: 2,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 100 (99 wird durch eine neue Zahl ersetzt). Diesmal hast du pro Rest nur <b>zwei Darts</b>.</p>
<p>Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Checks mit 2 Darts (von 20)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wenn du bei Resten über 60 oft schon den ersten Dart in die Nachbarzahl setzt, zielst du auf das Triple zu sehr am Rand – ruhiger Blick auf die Mitte des Triple-Felds.',
        varianten: { leichter: 'Reste nur zwischen 41 und 60.', schwerer: 'Reste zwischen 61 und 100.' }
      },
      {
        id: 't52-d3', titel: 'Ein-Dart-Stellen', minuten: 12, prio: 2,
        wie: `<p>Erzeuge 20 zufällige Reste zwischen 41 und 60 (die 50 wird durch eine neue Zahl ersetzt). Stell dir vor, du hast nur noch einen Dart in der Aufnahme: Wirf ihn so, dass ein gerader Rest zwischen 2 und 40 übrig bleibt.</p>
<p>Ist das gelungen, wirfst du mit zwei weiteren Darts auf das Doppel. Gezählt wird aber nur, ob das <b>Stellen</b> gelungen ist.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gelungene Setups (von 20)' },
        ziel: { leicht: 12, normal: 15, schwer: 17 },
        tipp: 'Wenn du beim Stellen oft in Nachbarzahlen landest, die einen ungeraden Rest lassen, wähle Felder, deren Nachbarn ebenfalls gute Reste lassen – etwa die 19 bei 43: Single 19 lässt 24, die Nachbarn 3 und 7 lassen 40 und 36.',
        varianten: { leichter: 'Auch ein Rest von 41 bis 50, der mit zwei Darts checkbar ist, zählt als Erfolg.', schwerer: 'Erfolg nur, wenn genau einer deiner Lieblingsreste (40, 32 oder 16) bleibt.' }
      },
      {
        id: 't52-d4', titel: '121 mit Banker (9 Darts)', minuten: 15, prio: 2,
        wie: `<p>Start bei 121. Du hast 9 Darts (3 Aufnahmen) zum Auschecken. Gecheckt: nächste Zahl (122, 123 …). Nicht gecheckt: zurück auf 121 – oder auf deinen <b>Banker</b>. Ein Banker ist eine Zahl, die du mit den ersten 3 Darts gecheckt hast; auf sie fällst du ab dann zurück.</p>
<p>Spiele 15 Minuten. Trag die höchste Zahl ein, die du gecheckt hast (0, wenn du 121 nicht geschafft hast).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (15 Minuten)' },
        ziel: { leicht: 121, normal: 123, schwer: 126 },
        tipp: 'Wenn du auf 121 immer wieder bei 61 Rest scheiterst, prüfe den Weg: 61 = 25 D18 oder T15 D8 – ein fester Weg spart den Kopf.',
        varianten: { leichter: '12 Darts pro Zahl.', schwerer: '6 Darts pro Zahl.' }
      },
      {
        id: 't52-d5', titel: 'Grindout ab 81', minuten: 12, prio: 3,
        wie: `<p>Start bei 81 Rest. Du hast 6 Darts zum Auschecken. Gecheckt: eins höher (82). Nicht gecheckt: eins tiefer (80). Checkst du mit 3 Darts oder weniger, ist diese Zahl gesichert – tiefer als sie fällst du nicht mehr.</p>
<p>Spiele 12 Minuten. Trag die höchste gecheckte Zahl ein (0, wenn nichts gecheckt).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (12 Minuten)' },
        ziel: { leicht: 82, normal: 84, schwer: 87 },
        tipp: 'Wenn du nach dem dritten Dart oft auf einem ungeraden Rest stehst, stellst du mit Dart 3 nicht bewusst – denk an den Ein-Dart-Plan.',
        varianten: { leichter: 'Start bei 61.', schwerer: 'Nur Checks mit 3 Darts zählen als Erfolg.' }
      },
      {
        id: 't52-d6', titel: 'Klammer-Leiter', minuten: 8, prio: 3,
        wie: `<p>Es gibt sieben Klammern mit Punktwert: 2–40 (1 Punkt), 41–60 (2), 61–80 (3), 81–90 (4), 91–100 (5), 101–130 (8), 131–170 (10). Start in der Klammer 41–60. Ziehe einen zufälligen Rest aus der aktuellen Klammer und checke mit 3 Darts.</p>
<p>Erfolg: Punkte der Klammer gutschreiben, eine Klammer höher. Fehlversuch: eine Klammer tiefer. Spiele 10 Checkouts und trag die Punktsumme ein. Bogey-Zahlen ziehst du neu.</p>`,
        eingabe: { typ: 'punkte', label: 'Punkte nach 10 Checkouts' },
        ziel: { leicht: 8, normal: 12, schwer: 18 },
        tipp: 'Landest du immer wieder in der untersten Klammer, ist dein Doppel der Engpass – nicht das Rechnen. Dann gehört mehr Doppel-Block in deine Woche.',
        varianten: { leichter: '6 Darts pro Checkout.', schwerer: '20 Checkouts – Ziel mal zwei.' }
      },
      {
        id: 't52-d7', titel: 'Shooting Gallery 121–130', minuten: 18, prio: 3,
        wie: `<p>Checke der Reihe nach 121, 122 … bis 130 mit jeweils höchstens 9 Darts. Wertung pro Zahl: Check mit 3 Darts = 12 Punkte, mit 4–6 Darts = 6 Punkte, mit 7–9 Darts = 1 Punkt, nicht gecheckt = 0.</p>
<p>Trag die Gesamtpunkte ein (max. 120).</p>`,
        eingabe: { typ: 'punkte', max: 120, label: 'Punkte (121 bis 130)' },
        ziel: { leicht: 8, normal: 15, schwer: 25 },
        tipp: 'Wenn du nach dem ersten Treffer zu Resten wie 61 oder 67 kommst und dann scheiterst, fehlen dir sichere Zwei-Dart-Wege – 67 = T17 D8, 61 = 25 D18 oder T15 D8.',
        varianten: { leichter: '101 bis 110 statt 121 bis 130.', schwerer: '131 bis 140 (Bogeys gibt es dort keine).' }
      }
    ],
    challenge: {
      id: 't52-c', titel: 'Catch 40 kompakt: 61–70', minuten: 12,
      wie: `<p>Checke die Reste 61, 62 … bis 70 der Reihe nach, mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt, nicht gecheckt = 0.</p>
<p>Trag die Gesamtpunkte ein (max. 30).</p>`,
      eingabe: { typ: 'punkte', max: 30, label: 'Catch-40-Punkte (61–70)' },
      medaillen: { bronze: 6, silber: 9, gold: 13 }
    },
    reflexion: 'In welcher Situation hast du dich heute richtig entschieden, nicht auf das Finish zu gehen, sondern zu stellen?',
    hausaufgabe: 'Schreib für die Reste 61 bis 100 deinen Weg und deinen Plan B nach einem Single-Treffer auf. Markiere alle Zahlen, bei denen du unsicher warst.'
  },
{
    tag: 53, stufe: 5, titel: 'Deine Statistik lesen', fokus: 'match', minuten: 55, test: false,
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
<p>Heute spielst du Legs mit voller Statistik und misst zusätzlich zwei Teilbereiche getrennt: wie schnell du von 501 auf ein Finish kommst und wie viele Darts du ab dem Finish brauchst. Danach ordnest du dich einem der vier Muster zu. Das Ergebnis brauchst du an Tag 58, wenn du deinen persönlichen Trainingsplan für die Zeit nach dem Kurs erstellst.</p>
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
        id: 't53-d1', titel: 'Drei Legs mit voller Statistik', minuten: 15, prio: 1,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out. Notiere pro Leg: Punkte der ersten drei Aufnahmen, Darts bis zum Check, alle Darts auf ein Doppel und die Doppel-Treffer.</p>
<p>Berechne den First-9-Average: Summe der Punkte aus den ersten drei Aufnahmen aller Legs geteilt durch 9 (Aufnahmen). Trag ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'First-9-Average (3 Legs)' },
        ziel: { leicht: 58, normal: 65, schwer: 72 },
        tipp: 'Liegt dein First-9 deutlich unter deinem Scoring-Block, startest du die Legs zu nervös oder zu kalt – baue vor jedem Leg einen bewussten Ausatmer ein.',
        varianten: { leichter: 'Nur 2 Legs.', schwerer: 'Jedes Leg mit First-9 unter 60 kostet dich zur Strafe 3 Aufnahmen auf die D16 am Ende.' }
      },
      {
        id: 't53-d2', titel: 'Zwei weitere Legs: Darts pro Leg', minuten: 15, prio: 2,
        wie: `<p>Spiele 2 weitere Legs 501 mit derselben Statistik wie im ersten Drill. Rechne danach über alle 5 Legs die durchschnittliche Zahl der Darts pro Leg aus (aufrunden).</p>
<p>Die 5 Legs sind also die 3 Legs aus Drill 1 plus die 2 Legs von hier. Bust-Aufnahmen zählen mit 3 Darts.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (5 Legs)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Zieht ein einzelnes Leg den Schnitt stark nach oben, schau, woran es lag – meist ist es eine lange Serie verfehlter Doppel, kein schlechtes Scoring.',
        varianten: { leichter: '301 statt 501 – Ziel dann leicht 18, normal 16, schwer 14.', schwerer: 'Zusätzlich muss jedes Leg in höchstens 30 Darts beendet sein, sonst zählt es mit 36.' }
      },
      {
        id: 't53-d3', titel: 'Scoring bis 100 Rest', minuten: 14, prio: 2,
        wie: `<p>Starte viermal bei 501 und wirf nur, bis dein Rest 100 oder weniger beträgt. Zähle die Darts bis dahin (immer volle Aufnahmen). Das Finish spielst du hier nicht.</p>
<p>Trag den Durchschnitt der Darts über die vier Durchgänge ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 501 bis Rest ≤ 100 (Schnitt aus 4)' },
        ziel: { leicht: 21, normal: 18, schwer: 15 },
        tipp: 'Brauchst du oft eine Aufnahme mehr, weil du bei 110 oder 115 hängen bleibst, plane deine letzte Scoring-Aufnahme: Ab etwa 160 Rest lohnt der Blick auf einen guten Finish-Rest.',
        varianten: { leichter: 'Ziel: Rest von 140 oder weniger.', schwerer: 'Ziel: Rest von 80 oder weniger.' }
      },
      {
        id: 't53-d4', titel: 'Darts ab Finish', minuten: 14, prio: 2,
        wie: `<p>Erzeuge 8 zufällige Reste zwischen 61 und 100. Spiele jeden Rest bis zum Check durch (Bust zählt mit 3 Darts) und notiere die Darts.</p>
<p>Trag den Durchschnitt der Darts pro Rest ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts bis zum Check (Schnitt aus 8 Resten)' },
        ziel: { leicht: 9, normal: 7, schwer: 5 },
        tipp: 'Brauchst du nach einem Fehlwurf aufs Triple viele Darts, weil ein ungerader Rest bleibt, ändere deinen Weg: Wähle Wege, deren Single-Rest gerade ist.',
        varianten: { leichter: 'Reste zwischen 41 und 80.', schwerer: 'Reste zwischen 81 und 120.' }
      },
      {
        id: 't53-d5', titel: 'Doppel-Konto im Spielmodus', minuten: 10, prio: 3,
        wie: `<p>Erzeuge 15 zufällige gerade Reste zwischen 2 und 40. Pro Rest hast du eine Aufnahme. Bei einem Treffer ist der Rest erledigt; landet ein Dart in der Single, spielst du mit dem neuen Rest weiter (ungerade Reste erst stellen – dieser Dart zählt nicht als Doppel-Dart).</p>
<p>Zähle alle Darts aufs Doppel und alle Treffer. Trag die Doppelquote ein (Treffer : Doppel-Darts × 100).</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Spielmodus (%)' },
        ziel: { leicht: 18, normal: 24, schwer: 30 },
        tipp: 'Liegt diese Quote klar unter deinem Quoten-Test, spielt der Wechsel der Ziele eine Rolle – trainiere mehr zufällige Doppel statt fester Rotationen.',
        varianten: { leichter: 'Nur deine fünf Hauptdoppel als Reste.', schwerer: 'Reste zwischen 2 und 40 einschließlich ungerader Zahlen.' }
      },
      {
        id: 't53-d6', titel: 'Kurz-Quotentest zum Vergleich', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts auf die Rotation D20, D16, D10 (10 Durchgänge). Rechne die Quote aus und trag sie ein.</p>
<p>Vergleiche sie danach mit deiner Doppelquote aus den Legs. Der Abstand zeigt dir, wie viel dir Druck und Zielwechsel kosten.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote im Kurz-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Ist die Trainingsquote viel höher als die Spielquote, wirf im Training jeden Doppel-Dart mit voller Routine – als wäre es der Matchdart.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Rotation über D20, D16, D10, D8, D12 und D18 (30 Darts, 5 Durchgänge).' }
      }
    ],
    challenge: {
      id: 't53-c', titel: 'Leg-Sprint 301', minuten: 12,
      wie: `<p>Spiele 3 Legs 301 mit Double-Out direkt hintereinander. Zähle die Darts aller drei Legs zusammen (Bust zählt mit 3 Darts).</p>
<p>Trag die Gesamtzahl der Darts ein – weniger ist besser.</p>`,
      eingabe: { typ: 'darts', label: 'Darts für 3 Legs 301 (gesamt)' },
      medaillen: { bronze: 54, silber: 48, gold: 42 }
    },
    reflexion: 'Welchem der vier Muster entsprichst du – und was ist damit dein größter Hebel für die nächsten Wochen?',
    hausaufgabe: 'Schreib in dein Protokoll: „Mein größter Hebel ist …“ und begründe ihn mit zwei Zahlen von heute.'
  },
{
    tag: 54, stufe: 5, titel: 'Ausrüstung feintunen', fokus: 'wurf', minuten: 50, test: false,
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
<p>Diese drei Punkte sind keine Kleinigkeiten. Ein ausgeleiertes Segment erzeugt Abpraller und verfälscht deine Statistik. Wer 60 Tage lang Zahlen sammelt, sollte sicher sein, dass sie vom Wurf kommen und nicht vom Board.</p>` },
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
        id: 't54-d1', titel: 'Variante A: gewohntes Setup', minuten: 12, prio: 1,
        wie: `<p>Wirf mit deinem gewohnten Setup 20 Aufnahmen auf die T20 und zähle die Punkte. Notiere zusätzlich, wie oft ein Dart von einem steckenden Pfeil abgelenkt wurde oder abgeprallt ist.</p>
<p>Trag die Gesamtpunkte ein. Das ist dein Vergleichswert.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (gewohntes Setup)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Prallen Pfeile häufig ab, prüfe erst, ob du direkt auf den Blocker zielst – ein Zielpunkt daneben löst das oft ohne neues Material.',
        varianten: { leichter: 'Nur 12 Aufnahmen.', schwerer: 'Kein Ausweichen auf die T19, auch nicht bei Blockade.' }
      },
      {
        id: 't54-d2', titel: 'Variante B: eine Änderung', minuten: 18, prio: 2,
        wie: `<p>Ändere genau eine Komponente: zum Beispiel Schaftlänge oder Flight-Form. Wirf 5 Minuten locker zum Eingewöhnen, dann 20 Aufnahmen auf die T20 und zähle die Punkte.</p>
<p>Trag die Punkte ein und vergleiche mit Variante A. Ein Unterschied unter etwa 200 Punkten ist noch kein klares Signal.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (geänderte Variante)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Ist die neue Variante sofort deutlich besser oder schlechter, sei skeptisch – kurzfristige Ausschläge sind oft Zufall oder Neugier-Effekt.',
        varianten: { leichter: 'Nur 12 Aufnahmen nach der Eingewöhnung.', schwerer: 'Morgen dieselben Blöcke in umgekehrter Reihenfolge wiederholen und die Summen vergleichen.' }
      },
      {
        id: 't54-d3', titel: 'Gruppierungs-Check', minuten: 9, prio: 2,
        wie: `<p>Wirf mit der Variante, die du gerade testest, 15 Aufnahmen auf die Mitte der großen 20 (inneres Single-Feld). Zähle die Aufnahmen, bei denen alle drei Darts im 20er-Segment stecken.</p>
<p>Achte dabei auf den Einstichwinkel: Stecken die drei Darts ähnlich?</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Aufnahmen mit allen 3 Darts in der 20 (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Fällt jeweils ein Dart seitlich heraus und steckt dabei schräg, ist meist der Release unruhig – nicht das Material.',
        varianten: { leichter: 'Zähle Aufnahmen mit mindestens 2 Darts in der 20.', schwerer: 'Zähle nur Aufnahmen, bei denen alle drei Darts im inneren Single-Feld oder in der T20 stecken.' }
      },
      {
        id: 't54-d4', titel: 'Doppel mit der neuen Variante', minuten: 10, prio: 2,
        wie: `<p>Wirf mit der geänderten Variante 15 Runden auf die Rotation D20, D16, D8 (45 Darts). Zähle die Treffer und vergleiche mit deinem Doppel-Block von Tag 49.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer mit neuer Variante (von 45)' },
        ziel: { leicht: 7, normal: 9, schwer: 12 },
        tipp: 'Verändert sich vor allem die Höhe deiner Doppel-Fehlwürfe, wirkt die Änderung auf die Flugkurve – das kann gut oder schlecht sein. Notiere die Richtung.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Rotation D20, D16, D8, D10 und D3.' }
      },
      {
        id: 't54-d5', titel: 'Nahdistanz-Flugbild', minuten: 8, prio: 3,
        wie: `<p>Stell dich etwa 1,2 bis 1,5 Meter vor das Board. Wirf 30 Darts auf die T20 und achte nur auf das Flugbild: Fliegt der Dart gerade, ohne zu eiern, und sticht er sauber ein?</p>
<p>Zähle die Darts, die ohne erkennbares Wackeln gerade eingestochen sind. Danach zurück an die Abwurflinie.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Saubere Flüge aus kurzer Distanz (von 30)' },
        ziel: { leicht: 20, normal: 24, schwer: 27 },
        tipp: 'Eiert ein bestimmter Dart immer wieder, tausch Flight und Schaft dieses Darts – liegt es an allen, ist der Release der Grund.',
        varianten: { leichter: 'Distanz etwa 1 Meter.', schwerer: 'Zusätzlich muss jeder Dart im 20er-Segment landen, um zu zählen.' }
      },
      {
        id: 't54-d6', titel: 'Bull-Test mit neuem Setup', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts (10 Aufnahmen) aufs Bull mit der Variante, die du testest. Zähle nur das Bullseye.</p>
<p>Das Bull zeigt deine Streuung ehrlich in allen Richtungen und ist deshalb ein guter Zusatz-Vergleich.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30 Darts)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Gehen die Darts mit dem neuen Setup auffällig tiefer, braucht die Variante mehr Tempo – oder sie passt nicht zu deinem Wurf.',
        varianten: { leichter: 'Die 25 zählt mit.', schwerer: '45 Darts, Ziel: leicht 3, normal 5, schwer 7.' }
      },
      {
        id: 't54-d7', titel: 'Tempo-Leiter mit Material', minuten: 10, prio: 3,
        wie: `<p>Wirf zweimal die Leiter: 9 Darts bewusst langsam, 9 Darts in deinem normalen Tempo, 9 Darts zügig – alle auf die T20 (54 Darts). Zähle die Triple-Treffer getrennt nach Tempo.</p>
<p>Trag die Triple-Treffer der Tempo-Stufe ein, bei der du am besten warst (von 18).</p>`,
        eingabe: { typ: 'treffer', von: 18, label: 'Triple-Treffer beim besten Tempo (von 18)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Ist „zügig“ deutlich besser als „normal“, wirfst du im Alltag zu vorsichtig – ein flüssiger Wurf verzeiht kleine Fehler eher.',
        varianten: { leichter: 'Ziel ist das 20er-Segment statt die T20.', schwerer: 'Drei Durchgänge (81 Darts), gezählt wird die beste Stufe (von 27).' }
      }
    ],
    challenge: {
      id: 't54-c', titel: 'Setup-Bestätigung', minuten: 11,
      wie: `<p>Wähle das Setup, das du in der nächsten Woche weiter testen willst. Wirf damit 10 Aufnahmen auf die T20 und notiere die Punkte. Danach 15 Darts auf die D16 – jeder Treffer bringt 20 Bonuspunkte.</p>
<p>Trag die Summe ein: Scoring-Punkte plus 20 × Doppel-Treffer.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 20 × D16-Treffer' },
      medaillen: { bronze: 680, silber: 780, gold: 900 }
    },
    reflexion: 'Bist du mit deinem Material zufrieden – oder gibt es genau eine Komponente, die du in den nächsten zwei Wochen fair testen willst?',
    hausaufgabe: 'Finde den Schwerpunkt deines Darts (quer auf den Zeigefinger legen) und prüfe, wo dein Daumen beim Griff liegt. Notiere Gewicht, Schaft und Flight deines Setups im Protokoll.'
  },
{
    tag: 55, stufe: 5, titel: 'Aufwärmen und Einspielen am Spieltag', fokus: 'rhythmus', minuten: 45, test: false,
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
        id: 't55-d1', titel: 'Kaltstart', minuten: 5, prio: 1,
        wie: `<p>Geh ohne einen einzigen Probewurf ans Board und wirf sofort 5 Aufnahmen auf die T20. Zähle die Punkte.</p>
<p>Das ist dein Kaltwert. Notiere auch, wo die Darts lagen – zu tief, zu hoch, seitlich?</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (kalt)' },
        ziel: { leicht: 250, normal: 300, schwer: 350 },
        tipp: 'Gehen die ersten Pfeile kalt deutlich zu tief, ist das normal – genau dieses Fehlerbild soll deine Einspiel-Routine beseitigen.',
        varianten: { leichter: 'Ziel ist die große 20 statt der T20 – zähle trotzdem die Punkte.', schwerer: 'Direkt danach ohne Einwerfen 3 Darts auf die D16 – ein Treffer bringt 50 Bonuspunkte.' }
      },
      {
        id: 't55-d2', titel: 'Einspielen und messen', minuten: 10, prio: 1,
        wie: `<p>Spiele deine Einspiel-Routine in Kurzform (etwa 6 Minuten): 1 Minute Rhythmus auf die große 20, 2 Minuten T20, 2 Minuten Hauptdoppel, 1 Minute ein Finish wie 81.</p>
<p>Wirf danach sofort 5 Aufnahmen auf die T20 und zähle die Punkte. Vergleiche mit dem Kaltwert.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (eingespielt)' },
        ziel: { leicht: 290, normal: 335, schwer: 380 },
        tipp: 'Ist der eingespielte Wert nicht besser als der kalte, war die Routine vielleicht zu hektisch – nimm dir für die Rhythmus-Phase bewusst Zeit.',
        varianten: { leichter: 'Routine 8 Minuten statt 6.', schwerer: 'Routine nur 3 Minuten.' }
      },
      {
        id: 't55-d3', titel: 'Notfall-Routine: drei Minuten', minuten: 10, prio: 2,
        wie: `<p>Leg 5 Minuten Pause ein, weg vom Board. Dann simulierst du einen Spieltag mit wenig Zeit: genau 3 Minuten Einwerfen (1 Minute Rhythmus, 2 Minuten Doppel).</p>
<p>Wirf danach 5 Aufnahmen auf die T20 und zähle die Punkte.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen nach Kurzroutine' },
        ziel: { leicht: 280, normal: 320, schwer: 365 },
        tipp: 'Fällt dir die Kurzroutine schwer, weil du hektisch wirst, bau einen festen Ausatmer vor der ersten Aufnahme ein – Ruhe ist wichtiger als Menge.',
        varianten: { leichter: '5 Minuten Einwerfen.', schwerer: 'Nur 2 Minuten Einwerfen, nur Doppel.' }
      },
      {
        id: 't55-d4', titel: 'Erstes Leg zählt – zweimal', minuten: 20, prio: 2,
        wie: `<p>Zweimal hintereinander: 3 Minuten Pause weg vom Board, 2 Minuten Kurzroutine, dann genau ein Leg 501 mit Double-Out – ohne Probewürfe dazwischen.</p>
<p>Trag den Durchschnitt der Darts aus beiden Legs ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts im ersten Leg (Schnitt aus 2 Starts)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Ist die erste Aufnahme oft deine schwächste, setze in der Kurzroutine die letzten Darts bewusst auf die T20 mit voller Routine – damit der Matchstart sich wie eine Fortsetzung anfühlt.',
        varianten: { leichter: '301 statt 501 (Ziel leicht 18, normal 16, schwer 14).', schwerer: 'Ein Leg gilt nur als gewonnen, wenn es in höchstens 27 Darts beendet ist – trag sonst 36 ein.' }
      },
      {
        id: 't55-d5', titel: 'Einwurf-Sequenz fürs Ligaspiel', minuten: 8, prio: 2,
        wie: `<p>Spiele eine feste Sequenz: 3 Darts aufs Bull, 6 Aufnahmen auf die T20, dann dreimal den Rundgang D20, D16, D10, D8 (12 Darts).</p>
<p>Zähle nur die Doppel-Treffer im Rundgang und trag sie ein. Die übrigen Teile werden nicht bewertet.</p>`,
        eingabe: { typ: 'treffer', von: 12, label: 'Doppel-Treffer im Rundgang (von 12)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wird dein Doppel-Rundgang nach dem Scoring-Teil schlechter, wechsle die Reihenfolge – manche Spieler brauchen das Doppel früh in der Routine.',
        varianten: { leichter: 'Rundgang nur über D20 und D16 (12 Darts).', schwerer: 'Vier Rundgänge (16 Darts), Ziel: leicht 3, normal 4, schwer 6.' }
      },
      {
        id: 't55-d6', titel: 'Ermüdungs-Check am Ende', minuten: 5, prio: 3,
        wie: `<p>Diesen Drill machst du ganz am Ende deiner Einheit: 5 Aufnahmen auf die T20, Punkte zählen.</p>
<p>Vergleiche mit deinem eingespielten Wert. Liegt er deutlich darunter, war die Einheit zu lang oder hatte zu wenige Pausen.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (Ende der Einheit)' },
        ziel: { leicht: 280, normal: 325, schwer: 370 },
        tipp: 'Fallen am Ende vor allem die dritten Darts ab, ermüdet der Griff – lockerer halten statt fester.',
        varianten: { leichter: 'Ziel ist die große 20.', schwerer: 'Zusätzlich 9 Darts auf die D16 – jeder Treffer zählt 40 Punkte extra.' }
      },
      {
        id: 't55-d7', titel: 'Rhythmus im Takt', minuten: 14, prio: 3,
        wie: `<p>Stell ein Metronom (App) auf einen ruhigen Takt, etwa einen Schlag alle 4–5 Sekunden. Wirf jeden Dart auf einen Schlag. 20 Aufnahmen auf die T20.</p>
<p>Zähle die Aufnahmen mit mindestens 60 Punkten. Passe das Tempo nach 5 Aufnahmen einmal an, falls es sich falsch anfühlt.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 60+ im Takt (von 20)' },
        ziel: { leicht: 12, normal: 14, schwer: 16 },
        tipp: 'Fühlst du dich im Takt gehetzt, ist er zu schnell – dein natürliches Tempo erkennst du daran, dass du nicht mehr an den Takt denkst.',
        varianten: { leichter: 'Ohne Metronom, aber mit innerem Zählen „eins – zwei – Wurf“.', schwerer: 'Takt einen Tick schneller als bequem, Ziel trotzdem 60+.' }
      },
      {
        id: 't55-d8', titel: 'Wiedereinstieg nach der Pause', minuten: 15, prio: 3,
        wie: `<p>Simuliere die Wartezeit im Turnier: 10 Minuten weg vom Board (sitzen, trinken). Dann 2 Minuten Kurzroutine und sofort ein Leg 301 mit Double-Out.</p>
<p>Trag die Darts ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für 301 nach der Pause' },
        ziel: { leicht: 18, normal: 15, schwer: 13 },
        tipp: 'Wenn du nach der Pause zu schnell wirst, um „wieder reinzukommen“, bremst dich ein bewusster Ausatmer vor jeder Aufnahme.',
        varianten: { leichter: '4 Minuten Kurzroutine.', schwerer: 'Ohne Kurzroutine direkt ins Leg.' }
      }
    ],
    challenge: {
      id: 't55-c', titel: 'First-9 nach dem Einspielen', minuten: 10,
      wie: `<p>Spiele 3 Leg-Starts: Pro Leg wirfst du nur die ersten 3 Aufnahmen ab 501 (9 Darts) und notierst die Punkte. Zwischen den Starts 1 Minute Pause.</p>
<p>Trag die Summe der 9 Aufnahmen ein.</p>`,
      eingabe: { typ: 'punkte', max: 1620, label: 'Punkte aus 3 × First-9' },
      medaillen: { bronze: 540, silber: 620, gold: 700 }
    },
    reflexion: 'Wie groß war der Unterschied zwischen kalt und eingespielt – und wie sieht deine persönliche Einspiel-Routine ab heute aus?',
    hausaufgabe: 'Schreib deine Einwurf-Sequenz (lange und Kurzversion) auf eine kleine Karte und steck sie in dein Darts-Etui.'
  },
{
    tag: 56, stufe: 5, titel: 'Fremdes Board, Licht und Lautstärke', fokus: 'zielen', minuten: 50, test: false,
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
        id: 't56-d1', titel: 'Scoring mit Geräuschkulisse', minuten: 12, prio: 1,
        wie: `<p>Lass laute Musik oder eine Sportübertragung laufen. Wirf 20 Aufnahmen auf die T20 und zähle die Punkte.</p>
<p>Benutze vor jeder Aufnahme dein Cue-Wort. Vergleiche das Ergebnis danach mit deinem Scoring-Block der letzten Tage.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen mit Lärm' },
        ziel: { leicht: 1150, normal: 1300, schwer: 1440 },
        tipp: 'Wenn du bei Lärm schneller wirst, nimmt dein Körper die Unruhe auf – zähle innerlich deine Routine-Schritte mit.',
        varianten: { leichter: 'Leise Hintergrundmusik statt lauter Kulisse.', schwerer: 'Lass jemanden während deiner Aufnahmen reden oder Zahlen rufen.' }
      },
      {
        id: 't56-d2', titel: 'Doppel bei anderem Licht', minuten: 10, prio: 2,
        wie: `<p>Verändere das Licht: zum Beispiel Deckenlicht aus und nur eine seitliche Lampe an – aber so, dass du das Board gut erkennst und sicher werfen kannst. Wirf 15 Runden auf die Rotation D20, D16, D8 (45 Darts).</p>
<p>Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer bei anderem Licht (von 45)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Irritieren dich die Schatten der steckenden Pfeile, zieh den Blick nach jedem Dart bewusst auf die Drahtkante des Doppels.',
        varianten: { leichter: 'Normales Licht, aber mit Musik.', schwerer: 'Licht von der Seite deines Wurfarms, sodass die Schatten ins Zielfeld fallen.' }
      },
      {
        id: 't56-d3', titel: 'Cue-Vergleich unter Lärm', minuten: 12, prio: 2,
        wie: `<p>Bei laufender Geräuschkulisse wirfst du zwei Blöcke à 30 Darts auf die Mitte der großen 20. Block A mit dem Cue „locker“ (Körper), Block B mit dem Cue „Punkt“ (Ziel). Zähle in beiden Blöcken die Darts im 20er-Segment.</p>
<p>Trag das Ergebnis des besseren Blocks ein und notiere, welcher Cue gewonnen hat.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment mit dem besseren Cue (von 30)' },
        ziel: { leicht: 20, normal: 23, schwer: 26 },
        tipp: 'Sind beide Blöcke gleich, ist das auch ein Ergebnis – dann wähle das Wort, das sich ruhiger anfühlt, und bleib dabei.',
        varianten: { leichter: 'Ohne Lärm.', schwerer: 'Ziel ist die T20, gezählt werden Triple-Treffer (Ziel: leicht 3, normal 5, schwer 7).' }
      },
      {
        id: 't56-d4', titel: 'Die Kamera läuft', minuten: 12, prio: 2,
        wie: `<p>Stell dein Handy so auf, dass es dich und das Board filmt. Das Gefühl, beobachtet zu werden, ist ein einfacher Druck-Ersatz. Spiele 20 Checkout-Versuche mit je einer Aufnahme, abwechselnd auf 40, 32 und 36 Rest.</p>
<p>Zähle die Checks. Das Video kannst du danach löschen oder für die Analyse nutzen – es muss niemand sehen.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Checks vor der Kamera (von 20)' },
        ziel: { leicht: 8, normal: 10, schwer: 13 },
        tipp: 'Wirst du vor der Kamera langsamer und zögerlicher, schau dir im Video an, wie lange du zielst – und vergleiche mit deinem normalen Rhythmus.',
        varianten: { leichter: 'Nur 40 und 32 als Reste.', schwerer: 'Reste 40, 32, 36 und 38 – und jeder Fehlversuch kostet einen Check.' }
      },
      {
        id: 't56-d5', titel: 'Anderer Blickwinkel', minuten: 12, prio: 3,
        wie: `<p>An fremden Boards ist deine gewohnte Fußposition manchmal blockiert oder abgenutzt. Verschiebe deinen Stand an der Abwurflinie um etwa eine Fußbreite nach links oder rechts (nie über die Linie) und wirf 10 Aufnahmen auf die T20.</p>
<p>Zähle die Punkte. Danach 10 Aufnahmen aus deiner normalen Position zum Vergleich (nicht eintragen).</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte in 10 Aufnahmen aus verschobener Position' },
        ziel: { leicht: 560, normal: 640, schwer: 720 },
        tipp: 'Driften die Darts aus der neuen Position seitlich weg, richte Schulter und Arm neu auf die 20 aus, statt mit der Hand zu korrigieren.',
        varianten: { leichter: 'Nur eine halbe Fußbreite verschieben.', schwerer: 'Je 5 Aufnahmen links und rechts verschoben.' }
      },
      {
        id: 't56-d6', titel: 'Legs mit Gegner-Pausen', minuten: 14, prio: 3,
        wie: `<p>Spiele 2 Legs 501 mit Double-Out. Nach jeder eigenen Aufnahme wartest du 20 Sekunden mit Blick weg vom Board – so lange, wie ein Gegner für seine Aufnahme braucht.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden).</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg mit Gegner-Pausen (Schnitt aus 2)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: 'Fühlt sich die erste Aufnahme nach der Pause oft fremd an, nutze die Wartezeit für deine Rest-Planung und einen Ausatmer – nicht für Grübeln.',
        varianten: { leichter: 'Nur 10 Sekunden Pause.', schwerer: '30 Sekunden Pause und Musik an.' }
      },
      {
        id: 't56-d7', titel: 'Schatten-Bull', minuten: 6, prio: 3,
        wie: `<p>Mit seitlichem Licht (Board weiter gut erkennbar) wirfst du 30 Darts aufs Bull. Zähle nur das Bullseye.</p>
<p>Gerade beim Bull werfen steckende Darts Schatten auf das Ziel – eine gute Übung für die Blickdisziplin.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer bei Seitenlicht (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wirfst du nach einem Treffer den nächsten Dart auffällig daneben, weichst du dem steckenden Dart aus – such dir einen Zielpunkt daneben, nicht dahinter.',
        varianten: { leichter: 'Die 25 zählt mit.', schwerer: '45 Darts, Ziel: leicht 3, normal 5, schwer 7.' }
      }
    ],
    challenge: {
      id: 't56-c', titel: 'Auswärtsspiel', minuten: 12,
      wie: `<p>Spiele 2 Legs 501 unter erschwerten Bedingungen: laute Kulisse und, wenn möglich, an einem anderen Board (bei Freunden, im Verein). Alternativ zu Hause mit verändertem Licht.</p>
<p>Trag die Darts deines besseren Legs ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besseren Leg unter Auswärtsbedingungen' },
      medaillen: { bronze: 27, silber: 24, gold: 21 }
    },
    reflexion: 'Welche Bedingung hat dich heute am meisten gestört – und wie baust du sie regelmäßig in dein Training ein?',
    hausaufgabe: 'Wähle dein persönliches Cue-Wort für Druck und Lärm und schreib es auf deine Einwurf-Karte. Sag es dir morgen vor jeder Aufnahme.'
  },
{
    tag: 57, stufe: 5, titel: 'Matchsimulation gegen den starken Geist', fokus: 'match', minuten: 60, test: false,
    lektion: {
      html: `<p>In Stufe 4 hast du gegen einen Geist gespielt, der jedes Leg nach 27 Darts checkt. Heute wird er stärker: Der <b>starke Geist</b> checkt jedes Leg nach genau <b>24 Darts</b>, also in seiner achten Aufnahme. Das entspricht einem soliden Ligaspieler mit einem Average von gut 62.</p>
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
<p>Übrigens: Auch die Darts-Mathematik dieser Stufe passt zusammen. Der Meilenstein von Tag 60 – drei Legs im Schnitt in höchstens 24 Darts – bedeutet genau, dass du gegen den starken Geist deine Anwurf-Legs im Schnitt holst.</p>` },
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
<p>Notiere außerdem, in welcher Phase du die Legs verloren hast: beim Scoring (du warst nach sechs Aufnahmen noch über 100 Rest) oder beim Finish (du warst früh auf einem Finish, hast aber die Doppel nicht getroffen). Das verbindet die Matchsimulation mit deiner Statistik-Analyse von Tag 53.</p>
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
        id: 't57-d1', titel: 'Match Teil 1: Legs 1 bis 3', minuten: 15, prio: 1,
        wie: `<p>Spiele die ersten drei Legs gegen den starken Geist (501, Double-Out): Leg 1 und 3 mit eigenem Anwurf (Sieg mit höchstens 24 Darts), Leg 2 mit Anwurf des Geistes (Sieg mit höchstens 21 Darts).</p>
<p>Notiere pro Leg die Darts und ob es ein Hold, Break oder Verlust war. Trag die gewonnenen Legs ein.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Brauchst du im ersten Leg auffällig mehr Darts als in den anderen, ist dein Matchstart zu kalt – verlängere die Scoring-Phase deiner Einspiel-Routine.',
        varianten: { leichter: 'Gegen den 27-Darter (Anwurf-Legs bis 27, sonst bis 24 Darts).', schwerer: 'Gegen den 21-Darter (Anwurf-Legs bis 21, sonst bis 18 Darts).' }
      },
      {
        id: 't57-d2', titel: 'Match Teil 2: Legs 4 bis 7', minuten: 22, prio: 2,
        wie: `<p>Spiele die Legs 4 bis 7: Leg 4 und 6 mit Anwurf des Geistes (Sieg mit höchstens 21 Darts), Leg 5 und 7 mit eigenem Anwurf (Sieg mit höchstens 24 Darts). Zwischen den Legs 30 Sekunden Pause.</p>
<p>Trag die gewonnenen Legs aus diesem Teil ein. Zusammen mit Teil 1 kennst du dein Ergebnis über sieben Legs.</p>`,
        eingabe: { typ: 'treffer', von: 4, label: 'Gewonnene Legs 4 bis 7 (von 4)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Wenn dir nach einem verlorenen Leg das nächste ebenfalls entgleitet, mach in der Pause bewusst den 3-R-Reset, bevor du wieder an die Linie gehst.',
        varianten: { leichter: 'Gegen den 27-Darter.', schwerer: 'Gegen den 21-Darter.' }
      },
      {
        id: 't57-d3', titel: 'Letzte Chance: eine Aufnahme', minuten: 10, prio: 2,
        wie: `<p>Simuliere die Situation „Der Geist checkt in seiner nächsten Aufnahme“: Erzeuge 15 zufällige Reste zwischen 61 und 120. Für jeden Rest hast du genau eine Aufnahme (3 Darts).</p>
<p>Zähle die Checks. Jeder dieser Reste ist mit drei Darts checkbar – wirf also jeden Versuch mit voller Überzeugung, eine zweite Chance gibt es nicht.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks in der letzten Chance (von 15)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Zögerst du in dieser Situation lange über dem ersten Dart, sag den Weg einmal laut an und wirf dann ohne weiteres Nachdenken.',
        varianten: { leichter: 'Reste zwischen 41 und 100.', schwerer: 'Reste zwischen 81 und 130.' }
      },
      {
        id: 't57-d4', titel: '201 so schnell wie möglich', minuten: 10, prio: 2,
        wie: `<p>Spiele dreimal 201 mit Double-Out und zähle jeweils die Darts bis zum Check (Bust zählt mit 3 Darts).</p>
<p>Trag den Durchschnitt der drei Versuche ein (aufrunden). Zur Orientierung aus einem Ratgeber: 10–12 Darts gelten als gut, 7–9 als exzellent.</p>`,
        eingabe: { typ: 'darts', label: 'Darts für 201 (Schnitt aus 3)' },
        ziel: { leicht: 13, normal: 11, schwer: 9 },
        tipp: 'Bleibst du nach zwei Aufnahmen oft bei 60 bis 80 Rest stehen, plane die zweite Aufnahme: Ab etwa 140 Rest lohnt es sich, auf einen sicheren Zwei-Dart-Rest zu zielen.',
        varianten: { leichter: '5 Versuche, die beiden schlechtesten fallen raus.', schwerer: '301 statt 201 (Ziel: leicht 18, normal 15, schwer 13).' }
      },
      {
        id: 't57-d5', titel: '201 in 9 Darts', minuten: 16, prio: 3,
        wie: `<p>Neun Durchgänge: Starte jeweils bei 201 und versuche, mit höchstens 9 Darts (3 Aufnahmen) auszuchecken. Geschafft = Durchgang gewonnen.</p>
<p>Trag die Zahl der gewonnenen Durchgänge ein.</p>`,
        eingabe: { typ: 'treffer', von: 9, label: 'Gewonnene Durchgänge (von 9)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Verlierst du viele Durchgänge mit einem Rest unter 40 am Ende, ist das Doppel dein Engpass – nicht das Scoring. Notiere die verfehlten Reste.',
        varianten: { leichter: '12 Darts pro Durchgang.', schwerer: '6 Darts pro Durchgang – laut Paul Nicholson schaffen Profis das etwa 6 von 10 Mal.' }
      },
      {
        id: 't57-d6', titel: 'Reset-Doppel', minuten: 8, prio: 3,
        wie: `<p>Wirf 36 Darts auf die Rotation D20, D16, D10. Nach jedem verfehlten Doppel machst du bewusst den 3-R-Reset: ein Wort für den Fehler, einmal lang ausatmen, Routine neu starten – auch wenn es übertrieben wirkt.</p>
<p>Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 36, label: 'Doppel-Treffer mit Reset (von 36)' },
        ziel: { leicht: 5, normal: 8, schwer: 10 },
        tipp: 'Wenn sich der Reset nach einigen Minuten mechanisch anfühlt, ist das gut – er soll automatisch werden, damit er im Match ohne Nachdenken abläuft.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Nach zwei Fehlwürfen in Folge wechselst du auf das nächste Doppel der Rotation.' }
      }
    ],
    challenge: {
      id: 't57-c', titel: 'Entscheidungsleg gegen den Anwurf', minuten: 8,
      wie: `<p>Es steht unentschieden, der Geist hat Anwurf im letzten Leg. Spiele ein Leg 501 mit Double-Out und zähle deine Darts.</p>
<p>Gold (höchstens 18 Darts) bedeutet: Du hättest sogar gegen den 21-Darter gebreakt. Silber (höchstens 21): das Break gegen den starken Geist. Bronze (höchstens 24): Hold-Niveau – mit eigenem Anwurf hättest du dieses Leg gewonnen.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im Entscheidungsleg' },
      medaillen: { bronze: 24, silber: 21, gold: 18 }
    },
    reflexion: 'Hast du heute ein Break geschafft – und was war in diesem Leg anders als in den anderen?',
    hausaufgabe: 'Lege in deinem Protokoll zwei neue Spalten an: Holds und Breaks. Trag die Ergebnisse von heute ein.'
  },
{
    tag: 58, stufe: 5, titel: 'Dein Trainingsplan nach dem Kurs', fokus: 'mental', minuten: 55, test: false,
    lektion: {
      html: `<p>In zwei Tagen endet die Akademie – aber dein Weg geht weiter. Damit du nach dem Kurs nicht in planloses Werfen zurückfällst, baust du heute deinen <b>persönlichen Trainingsplan</b>. Grundlage sind deine Zahlen und dein Muster aus Tag 53.</p>
<p><b>Schritt 1: Umfang festlegen.</b> Sei ehrlich: Wie viele Einheiten pro Woche schaffst du realistisch? Drei Einheiten à 45 bis 60 Minuten mit Struktur bringen mehr als sieben spontane Einheiten ohne Plan. Plane lieber etwas weniger und halte es durch.</p>
<p><b>Schritt 2: Blöcke gewichten.</b> Jede Einheit besteht aus den Blöcken von Tag 49. Die Gewichtung richtet sich nach deinem größten Hebel:</p>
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
<p>Die 60 Trainingstage dieser Akademie liegen ziemlich genau in dieser Größenordnung. Wenn du bis hierhin regelmäßig trainiert hast, hast du gute Chancen, dass dein Training inzwischen kein Kraftakt mehr ist, sondern zum Alltag gehört. Diese Gewohnheit ist vielleicht das wertvollste Ergebnis des ganzen Kurses.</p>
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
        id: 't58-d1', titel: 'Benchmark Scoring: 20 Aufnahmen', minuten: 12, prio: 1,
        wie: `<p>Wirf 20 Aufnahmen auf die T20 (Ausweichen auf T19 bei Blockade erlaubt) und zähle die Punkte.</p>
<p>Trag die Summe ein. Das ist der Startwert deiner Scoring-Kurve für die Zeit nach dem Kurs.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Benchmark: Punkte in 20 Aufnahmen' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Bist du beim Benchmark nervöser als sonst, ist das gut – ein Test mit leichtem Druck ist aussagekräftiger als lockeres Werfen.',
        varianten: { leichter: '12 Aufnahmen – künftig aber immer gleich viele.', schwerer: 'Kein Ausweichen auf die T19.' }
      },
      {
        id: 't58-d2', titel: 'Benchmark Doppel: Quoten-Test 60', minuten: 12, prio: 2,
        wie: `<p>Wirf 60 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 15 Durchgänge. Zähle die Treffer und rechne die Quote aus.</p>
<p>Vergleiche mit deinem ersten Quoten-Test von Tag 51.</p>`,
        eingabe: { typ: 'prozent', label: 'Benchmark: Doppelquote im Quoten-Test (%)' },
        ziel: { leicht: 17, normal: 22, schwer: 28 },
        tipp: 'Liegt der Wert deutlich unter Tag 51, prüfe die Bedingungen: Uhrzeit, Müdigkeit, Reihenfolge. Benchmarks sind nur unter gleichen Bedingungen vergleichbar.',
        varianten: { leichter: 'Nur D20 und D16.', schwerer: 'Zusätzlich D12 und D18 in der Rotation (60 Darts, 10 Durchgänge).' }
      },
      {
        id: 't58-d3', titel: "Benchmark Doppel-Druck: Bob's 27", minuten: 12, prio: 2,
        wie: `<p>Start mit 27 Punkten. Du wirfst je 3 Darts auf D1, D2 … D20 und zum Schluss 3 Darts aufs Bull. Jeder Treffer bringt den Wert des Doppels (D1 = 2, D10 = 20, Bull = 50). Triffst du mit allen drei Darts nicht, wird der Wert des Doppels einmal abgezogen.</p>
<p>Fällt dein Stand auf 0 oder darunter, ist das Spiel vorbei – trag dann 0 ein. Sonst trag deine Endpunktzahl ein.</p>`,
        eingabe: { typ: 'punkte', max: 1437, label: "Bob's-27-Endstand (0 bei Aus)" },
        ziel: { leicht: 50, normal: 150, schwer: 300 },
        tipp: 'Scheiterst du fast immer früh, zwischen D5 und D10, fehlt dir dort der Punktepuffer – notiere, an welchem Doppel genau du rausfällst, und gib ihm einen eigenen Block in deinem Plan.',
        varianten: { leichter: 'Gleiche Regeln, aber das Spiel endet nach der D20 – das Bull entfällt.', schwerer: 'Rückwärts von D20 nach D1, dann Bull – schon eine Aufnahme ohne Treffer auf die D20 beendet das Spiel (27 − 40).' }
      },
      {
        id: 't58-d4', titel: 'Benchmark Finish: Catch 40, zweite Hälfte', minuten: 22, prio: 3,
        wie: `<p>Checke die Reste 81 bis 100 der Reihe nach mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt. Ausnahme: 99 ist mit 2 Darts nicht möglich, ein Check mit 3 Darts bringt dort 3 Punkte.</p>
<p>Trag die Gesamtpunkte ein (max. 60).</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Catch-40-Punkte (81–100)' },
        ziel: { leicht: 8, normal: 13, schwer: 19 },
        tipp: 'Verschenkst du viele Punkte, weil nach dem ersten Dart ein ungerader Rest bleibt, prüfe deine Wege: 81 = T19 D12 (Single 19 lässt 62), 85 = T15 D20 (Single 15 lässt 70).',
        varianten: { leichter: 'Reste 61 bis 80.', schwerer: 'Alle 40 Reste von 61 bis 100 an zwei Tagen.' }
      },
      {
        id: 't58-d5', titel: 'Benchmark Bull: 30 Darts', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts aufs Bull. Zähle nur das Bullseye.</p>
<p>Ein Ratgeber ordnet grob ein: 1 Treffer entspricht Anfängern, 2 Kneipenspielern, 3 Superliga, 5 County-Niveau, 8 Profis. Das ist ein Erfahrungswert, aber eine schöne Messlatte.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Schwankt der Wert von Woche zu Woche stark, ist das bei so wenigen Treffern normal – schau auf den Schnitt über einen Monat.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer.', schwerer: '60 Darts, Ziel: leicht 4, normal 6, schwer 10.' }
      },
      {
        id: 't58-d6', titel: 'Benchmark Präzision: Singles-Test 63', minuten: 9, prio: 3,
        wie: `<p>Wirf je 3 Darts auf die Zahlen 1 bis 20 und dann 3 Darts aufs Bull – du gehst immer weiter, auch ohne Treffer. Ziel ist jeweils das Triple. Wertung: Single = 1, Doppel = 2, Triple = 3; beim Bull: 25 = 1, Bullseye = 2.</p>
<p>Trag die Gesamtpunkte ein (max. 186).</p>`,
        eingabe: { typ: 'punkte', max: 186, label: 'Punkte im Singles-Test (63 Darts)' },
        ziel: { leicht: 55, normal: 70, schwer: 85 },
        tipp: 'Verlierst du viele Punkte bei bestimmten Zahlen, notiere sie – meist sind es drei, vier Zahlen in derselben Boardregion.',
        varianten: { leichter: 'Ziel ist jeweils das große Single-Feld.', schwerer: 'Nur Triple-Treffer zählen (je 1 Punkt, max. 60).' }
      },
      {
        id: 't58-d7', titel: 'Frustration light', minuten: 12, prio: 3,
        wie: `<p>Du arbeitest dich von der D20 abwärts. In jeder Aufnahme wirfst du Dart 1 und 2 auf die T20. Nur wenn diese beiden zusammen mindestens 60 Punkte ergeben, darfst du mit Dart 3 auf das aktuelle Doppel werfen. Treffer: nächstes Doppel.</p>
<p>Spiele 20 Aufnahmen und trag ein, wie viele Doppel du geschafft hast.</p>`,
        eingabe: { typ: 'punkte', max: 20, label: 'Geschaffte Doppel in 20 Aufnahmen' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Kommst du selten zum dritten Dart, ist dein Scoring der Engpass. Kommst du oft hin, triffst aber nicht, sind es die Doppel – genau diese Trennung macht die Übung wertvoll.',
        varianten: { leichter: 'Schwelle 41 statt 60.', schwerer: 'Schwelle 80.' }
      }
    ],
    challenge: {
      id: 't58-c', titel: 'Doppel-Rennen aus der JDC Challenge', minuten: 8,
      wie: `<p>Dieser Teil stammt aus der JDC Challenge: Wirf je einen Dart auf D1 bis D20 und einen aufs Bull (21 Darts). Jeder Doppel-Treffer zählt 50 Punkte, das Bullseye 100. Spiele den Rundgang zweimal.</p>
<p>Trag die Summe aus beiden Rundgängen ein (max. 2200).</p>`,
      eingabe: { typ: 'punkte', max: 2200, label: 'Punkte aus 2 Doppel-Rundgängen' },
      medaillen: { bronze: 350, silber: 500, gold: 700 }
    },
    reflexion: 'Was ist dein konkretes Leistungsziel für die nächsten drei Monate – und woran merkst du eindeutig, dass du es erreicht hast?',
    hausaufgabe: 'Schreib deinen Wochenplan auf: Tage und Uhrzeiten, Dauer, Gewichtung der Blöcke, drei Benchmarks mit den heutigen Startwerten und dein Drei-Monats-Ziel. Häng ihn neben dein Board.'
  },
{
    tag: 59, stufe: 5, titel: 'Generalprobe: dein Turniertag', fokus: 'match', minuten: 75, test: false,
    lektion: {
      html: `<p>Morgen ist der Abschlusstest. Heute ist die Generalprobe: Du spielst einen simulierten Turniertag – mit Einspielen, Pausen und drei Runden gegen immer stärkere Gegner. Alles, was du in Stufe 4 und 5 gelernt hast, kommt zusammen.</p>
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
<li><b>Fremde Boards und Licht:</b> Hier zahlt sich Tag 56 aus.</li>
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
        id: 't59-d1', titel: 'Runde 1: gegen den 27-Darter', minuten: 15, prio: 1,
        wie: `<p>Spiele drei Legs 501 (Double-Out) gegen den Geist, der nach 27 Darts checkt. Leg 1 und 3: eigener Anwurf, Sieg mit höchstens 27 Darts. Leg 2: Anwurf des Geistes, Sieg mit höchstens 24 Darts.</p>
<p>Spiele alle drei Legs aus. Trag die gewonnenen Legs ein – mit zwei Siegen ist die Runde gewonnen.</p>`,
        eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Legs in Runde 1 (von 3)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Gehst du in Runde 1 zu locker an die Sache, weil der Gegner „leicht“ ist, verlierst du oft das erste Leg – volle Routine ab dem ersten Dart.',
        varianten: { leichter: 'Gegen den 30-Darter (eigener Anwurf bis 30, sonst bis 27 Darts).', schwerer: 'Gegen den 24-Darter.' }
      },
      {
        id: 't59-d2', titel: 'Runde 2: gegen den 24-Darter', minuten: 30, prio: 2,
        wie: `<p>Nach 5–10 Minuten Pause und 2 Minuten Kurzroutine: fünf Legs gegen den starken Geist. Legs 1, 3, 5: eigener Anwurf, Sieg mit höchstens 24 Darts. Legs 2 und 4: Anwurf des Geistes, Sieg mit höchstens 21 Darts.</p>
<p>Spiele alle fünf Legs aus und trag die gewonnenen ein – drei Siege gewinnen die Runde.</p>`,
        eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs in Runde 2 (von 5)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fällt dein Spiel in der Mitte der Runde ab, mach zwischen den Legs bewusst den Fokus-Wechsel: Blick weg vom Board, Schultern lockern, dann wieder einschalten.',
        varianten: { leichter: 'Gegen den 27-Darter.', schwerer: 'Gegen den 22-Darter (eigener Anwurf bis 22, sonst bis 19 Darts).' }
      },
      {
        id: 't59-d3', titel: 'Finale: gegen den 21-Darter', minuten: 30, prio: 2,
        wie: `<p>Nach Pause und Kurzroutine: fünf Legs gegen den Geist, der nach 21 Darts checkt. Legs 1, 3, 5: eigener Anwurf, Sieg mit höchstens 21 Darts. Legs 2 und 4: Anwurf des Geistes, Sieg mit höchstens 18 Darts.</p>
<p>Spiele alle fünf Legs aus und trag die gewonnenen ein. Ein Leg ist hier schon ein Erfolg.</p>`,
        eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs im Finale (von 5)' },
        ziel: { leicht: 0, normal: 1, schwer: 2 },
        tipp: 'Wirfst du gegen den starken Gegner riskanter als sonst, verlierst du deine Stärke – spiel dein normales Spiel und nutze die Chancen, die kommen.',
        varianten: { leichter: 'Gegen den 24-Darter.', schwerer: 'Gegen den 18-Darter (eigener Anwurf bis 18, sonst bis 15 Darts).' }
      },
      {
        id: 't59-d4', titel: 'Einwerfen zwischen den Runden', minuten: 8, prio: 3,
        wie: `<p>Diesen Drill spielst du in einer der Pausen: 3 Minuten Kurzroutine, danach 15 Darts auf deine zwei Hauptdoppel im Wechsel. Zähle die Treffer der 15 Darts.</p>
<p>Ziel ist nicht der Rekord, sondern das Gefühl: Bist du nach der Pause schnell wieder da?</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Doppel-Treffer nach der Pause (von 15)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Sind die ersten Darts nach der Pause deutlich schlechter, verlängere den Rhythmus-Teil der Kurzroutine um eine Minute.',
        varianten: { leichter: 'Nur auf dein Lieblingsdoppel.', schwerer: 'Ohne Kurzroutine direkt auf die Doppel.' }
      },
      {
        id: 't59-d5', titel: 'Nachbereitung: deine Problemreste', minuten: 10, prio: 3,
        wie: `<p>Nimm die fünf Reste, an denen du heute gescheitert bist (stehen sie nicht mehr fest: 32, 40, 64, 81, 100). Spiele jeden Rest dreimal mit je 3 Darts.</p>
<p>Zähle die Checks (von 15). So endet der Turniertag mit gezieltem Training statt mit Frust.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks auf deine Problemreste (von 15)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: 'Scheiterst du am selben Rest immer wieder am ersten Dart, prüfe den Weg – vielleicht passt ein anderer besser zu deinen Doppeln.',
        varianten: { leichter: 'Je 6 Darts pro Versuch.', schwerer: 'Je 2 Darts pro Versuch (nur Reste bis 110, die mit 2 Darts möglich sind).' }
      },
      {
        id: 't59-d6', titel: 'Anwurf ausspielen', minuten: 5, prio: 3,
        wie: `<p>Im Turnier wird der Anwurf oft per Wurf aufs Bull entschieden – ein einziger Dart, ohne Einwerfen. Simuliere das 15-mal: Geh jeweils kurz weg vom Board, komm zurück, wirf genau einen Dart aufs Bull.</p>
<p>Zähle die Darts, die in der 25 oder im Bullseye stecken.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Darts in 25 oder Bull (von 15)' },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: 'Gehen die Einzeldarts oft zu tief, fehlt ohne Einwerfen der Rhythmus – mach vor dem Dart eine Leerbewegung mit voller Routine.',
        varianten: { leichter: 'Vorher eine Aufnahme aufs Bull zum Einwerfen.', schwerer: 'Nur das Bullseye zählt (Ziel: leicht 1, normal 2, schwer 3).' }
      }
    ],
    challenge: {
      id: 't59-c', titel: 'Das Siegerleg', minuten: 8,
      wie: `<p>Zum Abschluss des langen Tages, mit müdem Kopf: ein letztes Leg 501 mit Double-Out, als ginge es um den Titel. Volle Routine, keine Eile.</p>
<p>Trag die Darts ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im Siegerleg' },
      medaillen: { bronze: 27, silber: 24, gold: 21 }
    },
    reflexion: 'Wann am Turniertag war deine Konzentration am höchsten, wann am niedrigsten – und was hat dir geholfen, zurückzukommen?',
    hausaufgabe: 'Füll dein erstes Drei-Zeilen-Tagebuch aus: Was lief gut? Was war das Hauptmuster bei Fehlwürfen? Was übst du morgen?'
  },
{
    tag: 60, stufe: 5, titel: 'Abschlusstest: deine Akademie-Bilanz', fokus: 'test', minuten: 60, test: true,
    lektion: {
      html: `<p>Das ist er: Tag 60, der Abschlusstest der Darts-Akademie. Nimm dir vor dem ersten Dart einen Moment und erinnere dich an deinen Einstufungstest. Fünf Darts auf ein Doppel, fünf auf die T20 – damals war das ein Blick ins Ungewisse. Heute weißt du, wo deine Pfeile landen, warum sie dort landen und was du tun kannst, wenn sie es nicht tun.</p>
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
<li><b>Scoring:</b> Dein erster Scoring-Block aus deiner Startstufe und dein Benchmark von Tag 58 oder heute.</li>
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
<li><b>Woche 1:</b> Starte deinen Trainingsplan von Tag 58. Halte die festen Tage ein, auch wenn es sich nach dem Kurs-Ende ungewohnt anfühlt. Benchmarks am Ende der Woche.</li>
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
        id: 't60-d1', titel: 'Meilenstein: drei Legs 501', minuten: 15, prio: 1,
        wie: `<p>Spiele 3 Legs 501 mit Double-Out und zähle pro Leg die Darts bis zum Check (Bust-Aufnahmen zählen mit 3 Darts). Notiere zusätzlich alle Darts aufs Doppel und die Treffer.</p>
<p>Trag den Durchschnitt der Darts pro Leg ein (aufrunden). Meilenstein: höchstens 24.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (3 Meilenstein-Legs)' },
        ziel: { leicht: 27, normal: 24, schwer: 21 },
        tipp: 'Ist das erste Leg schwach, denk an den Reset – zwei starke Legs danach reichen noch für einen guten Schnitt.',
        varianten: { leichter: 'Fünf Legs spielen, die zwei schwächsten zählen nicht.', schwerer: 'Jedes der drei Legs muss für sich in höchstens 24 Darts beendet sein – trag sonst das schlechteste Leg ein.' }
      },
      {
        id: 't60-d2', titel: 'Abschluss-Scoring: 20 Aufnahmen', minuten: 12, prio: 2,
        wie: `<p>Wirf 20 Aufnahmen auf die T20 (Ausweichen auf T19 bei Blockade erlaubt) und zähle die Punkte – genau wie im Benchmark von Tag 58.</p>
<p>Trag die Summe ein und vergleiche mit deinem Startwert.</p>`,
        eingabe: { typ: 'punkte', max: 3600, label: 'Punkte in 20 Aufnahmen (Abschluss)' },
        ziel: { leicht: 1180, normal: 1320, schwer: 1460 },
        tipp: 'Liegst du unter deinem Benchmark, prüfe zuerst die Bedingungen – nach drei Legs bist du müder als bei einem Benchmark direkt nach dem Aufwärmen.',
        varianten: { leichter: '12 Aufnahmen (Ziel anteilig: leicht 710, normal 790, schwer 875).', schwerer: 'Kein Ausweichen auf die T19.' }
      },
      {
        id: 't60-d3', titel: "Abschluss: Bob's 27", minuten: 12, prio: 2,
        wie: `<p>Start mit 27 Punkten, je 3 Darts auf D1 bis D20 und zum Schluss aufs Bull. Jeder Treffer bringt den Wert des Doppels, ohne Treffer in den drei Darts wird der Wert des Doppels abgezogen. Fällt dein Stand auf 0 oder darunter, ist das Spiel vorbei – trag dann 0 ein.</p>
<p>Vergleiche mit deinem Ergebnis von Tag 58.</p>`,
        eingabe: { typ: 'punkte', max: 1437, label: "Bob's-27-Endstand (0 bei Aus)" },
        ziel: { leicht: 50, normal: 150, schwer: 300 },
        tipp: 'Fällst du immer an denselben Doppeln heraus, gehören genau diese in den ersten Block deines Trainingsplans.',
        varianten: { leichter: 'Ohne Bull – das Spiel endet nach der D20.', schwerer: 'Rückwärts von D20 nach D1, dann Bull.' }
      },
      {
        id: 't60-d4', titel: 'Abschluss-Finish: Catch 40, erste Hälfte', minuten: 20, prio: 3,
        wie: `<p>Checke die Reste 61 bis 80 der Reihe nach mit je höchstens 6 Darts. Wertung: Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt.</p>
<p>Trag die Gesamtpunkte ein (max. 60). Zusammen mit Tag 58 kennst du jetzt dein Ergebnis über alle 40 Reste von Catch 40.</p>`,
        eingabe: { typ: 'punkte', max: 60, label: 'Catch-40-Punkte (61–80)' },
        ziel: { leicht: 10, normal: 15, schwer: 21 },
        tipp: 'Verlierst du bei 61 bis 70 viele Punkte, prüfe die Bull- und 25er-Wege: 61 = 25 D18, 65 = 25 D20 – oder T15 D8 und T19 D4.',
        varianten: { leichter: 'Nur 61 bis 70.', schwerer: 'Höchstens 3 Darts pro Rest (Wertung dann 3 oder 2 Punkte).' }
      },
      {
        id: 't60-d5', titel: 'Abschluss-Bull: 30 Darts', minuten: 6, prio: 3,
        wie: `<p>Wirf 30 Darts aufs Bull und zähle nur das Bullseye. Vergleiche mit deinem Bull-Benchmark.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Bullseye-Treffer (von 30)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Bleib beim Bull bei deinem normalen Tempo – viele Spieler werden hier langsamer und schieben den Dart.',
        varianten: { leichter: 'Die 25 zählt als halber Treffer.', schwerer: '60 Darts, Ziel: leicht 4, normal 6, schwer 10.' }
      },
      {
        id: 't60-d6', titel: 'Abschluss: 121 mit Banker', minuten: 15, prio: 3,
        wie: `<p>Start bei 121, je 9 Darts zum Auschecken. Gecheckt: nächste Zahl. Nicht gecheckt: zurück auf 121 oder auf deinen Banker (eine Zahl, die du mit den ersten 3 Darts gecheckt hast).</p>
<p>Spiele 15 Minuten und trag die höchste gecheckte Zahl ein (0, wenn du 121 nicht geschafft hast).</p>`,
        eingabe: { typ: 'punkte', max: 170, label: 'Höchste gecheckte Zahl (15 Minuten)' },
        ziel: { leicht: 121, normal: 123, schwer: 126 },
        tipp: 'Scheiterst du oft knapp am Doppel nach zwei guten Aufnahmen, nimm dir für den letzten Dart bewusst Zeit für den Ausatmer.',
        varianten: { leichter: '12 Darts pro Zahl.', schwerer: '6 Darts pro Zahl.' }
      }
    ],
    challenge: {
      id: 't60-c', titel: 'Meilenstein-Doppeltest', minuten: 7,
      wie: `<p>Wirf 40 Darts auf die Rotation D20, D16, D10, D8 – immer ein Dart pro Doppel, 10 Durchgänge. Zähle die Treffer.</p>
<p>Meilenstein der Stufe: mindestens 10 Treffer (25 %).</p>`,
      eingabe: { typ: 'treffer', von: 40, label: 'Doppel-Treffer im Meilenstein-Test (von 40)' },
      medaillen: { bronze: 8, silber: 10, gold: 13 }
    },
    reflexion: 'Was war der wichtigste Moment deiner Akademie-Zeit – und welches Ziel nimmst du dir als Nächstes vor?',
    hausaufgabe: 'Schreib deine Akademie-Bilanz: drei Zahlenpaare (Start gegen jetzt) und die drei Sätze aus der Vertiefung „Dein Weg in Zahlen“.'
  }
];
