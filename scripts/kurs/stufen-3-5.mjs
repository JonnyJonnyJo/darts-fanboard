// Darts-Akademie – Inhalt B: Stufen 3–5, Tage 25–60 (Schema: docs/KURS-SPEC.md)
// Notation in Checkout-Wegen: T = Triple, D = Doppel, Zahl allein = Single, 25 = Single-Bull, Bull = Bullseye (50).

export const stufen = [
  {
    n: 3,
    name: 'Scoring & Finish',
    ziel: 'Du punktest konstant über 50 pro Aufnahme, weichst bei Blockaden sicher auf T19/T18 aus, kennst die Bogey-Zahlen und checkst Zwei-Dart-Finishes von 41 bis 100 mit festen Standardwegen.',
    fuer: 'Für Spieler, die Stand, Griff und Wurf im Griff haben, ihre Pfeile gruppieren und Doppel bis 40 auschecken können (3-Dart-Average etwa 45–55).',
    meilenstein: '10 Aufnahmen auf die T20 mit mindestens 480 Punkten und mindestens 4 von 10 Finishes zwischen 41 und 80 mit je einer Aufnahme (3 Darts) gecheckt.'
  },
  {
    n: 4,
    name: 'Matchpraxis',
    ziel: 'Du spielst 501 mit Plan: Du kennst Checkout-Wege bis 170 inklusive Plan B nach einem Fehlwurf, bleibst unter Druck bei deiner Routine und triffst deine Doppel auch dann, wenn es zählt.',
    fuer: 'Für Spieler mit sicherem Scoring um 50–55 Punkte pro Aufnahme, die jetzt Legs und Matches gewinnen wollen.',
    meilenstein: 'Drei Legs 501 (Double-Out) im Schnitt in höchstens 27 Darts (entspricht einem 3-Dart-Average von gut 55) und eine Doppelquote von mindestens 25 % in der Matchsimulation.'
  },
  {
    n: 5,
    name: 'Pro-Routine',
    ziel: 'Du trainierst wie ein ambitionierter Ligaspieler: strukturiert in Blöcken, mit Statistik, eigener Turniervorbereitung und einem Trainingsplan, der dich auch nach dem Kurs weiterbringt.',
    fuer: 'Für Spieler mit einem 3-Dart-Average um 60 und mehr, die Liga- oder Turnierniveau erreichen und dauerhaft halten wollen.',
    meilenstein: 'Fünf Legs 501 im Schnitt in höchstens 24 Darts (entspricht einem 3-Dart-Average von gut 60) und eine Checkout-Quote von mindestens 30 %.'
  }
];

// ---------------------------------------------------------------------------
// Stufe 3 – Scoring & Finish (Tage 25–36)
// ---------------------------------------------------------------------------
const s3 = [
  {
    tag: 25, stufe: 3, titel: 'Die 100er-Marke: Scoring mit System', fokus: 'scoring', minuten: 40,
    lektion: {
      html: `<p>Willkommen in Stufe 3! Bis hierhin hast du dir ein stabiles Fundament gebaut: Stand, Griff, Wurf und Rhythmus sitzen, deine Pfeile landen gruppiert. Jetzt geht es darum, aus dieser Konstanz <b>Punkte</b> zu machen. Im 501 entscheidet das Scoring, wie schnell du überhaupt in Reichweite eines Finishs kommst. Wer pro Aufnahme 60 statt 45 Punkte macht, steht nach sechs Aufnahmen rund 90 Punkte tiefer – das ist oft der Unterschied zwischen „Ich darf auf ein Doppel werfen“ und „Mein Gegner hat schon gecheckt“.</p>
<p>Eine <b>100er-Aufnahme</b> (100 Punkte oder mehr mit drei Darts) ist auf diesem Niveau dein wichtigster Gradmesser. Dafür brauchst du nicht drei Triple: T20, 20, 20 ergibt genau 100. Ein einziges Triple plus zwei saubere Singles reicht also. Das ist die wichtigste Erkenntnis des Tages: <b>Scoring ist kein Triple-Glücksspiel, sondern ein Gruppierungs-Spiel.</b> Wer konstant in der 20 bleibt und ab und zu das Triple mitnimmt, punktet stark.</p>
<p>Daraus folgt deine Haltung beim Scoring:</p>
<ul>
<li><b>Ziel ist immer die T20</b>, aber ein Treffer im großen Single-Feld der 20 ist kein Fehler, sondern solides Scoring.</li>
<li>Die gefährlichen Nachbarn sind die 5 (links) und die 1 (rechts). Jeder Pfeil dort kostet dich gegenüber der Single 20 bereits 15 bis 19 Punkte.</li>
<li>Zähle bewusst mit. Wer seine Aufnahmen nur „gefühlt“ bewertet, merkt nicht, wann die Konstanz kippt.</li>
</ul>
<p>Heute misst du zum ersten Mal ehrlich, wie oft dir 100+ gelingt und wie viele Punkte du im Schnitt pro Aufnahme erzielst. Diese Zahl ist deine Ausgangsbasis für die ganze Stufe. Sie darf ruhig niedriger sein als erhofft – genau dafür trainierst du. Notiere sie dir, denn in zwölf Tagen wirst du sie vergleichen.</p>`,
      merke: [
        'T20, 20, 20 = 100: Ein Triple plus zwei Singles reicht für eine 100er-Aufnahme.',
        'Single 20 ist kein Fehlwurf – die 5 und die 1 sind es.',
        'Wer zählt, trainiert. Wer schätzt, rät.'
      ]
    },
    aufwaermen: `5 Minuten lockere Würfe auf die große 20, ohne zu zählen. Erst danach auf die T20 wechseln.`,
    drills: [
      {
        id: 't25-d1', titel: '20 Aufnahmen auf die T20 – 100er zählen',
        wie: `<p>Wirf 20 Aufnahmen (60 Darts) auf die T20. Notiere nach jeder Aufnahme die Punkte. Zähle am Ende, wie viele Aufnahmen 100 oder mehr ergeben haben.</p><p>Wichtig: Bleib heute bei der T20, auch wenn ein Pfeil das Triple blockiert – das Ausweichen aus Tag 17 vertiefst du übermorgen.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 100+ (von 20 Aufnahmen)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: `Wenn nach einer guten Aufnahme sofort eine schwache folgt, wirfst du wahrscheinlich zu schnell weiter – atme vor jeder Aufnahme einmal bewusst durch.`
      },
      {
        id: 't25-d2', titel: 'Segment-Treue: Bleib in der 20',
        wie: `<p>Wirf 30 Darts auf die T20 und zähle nur, wie viele Pfeile irgendwo im 20er-Segment landen (Single, Double oder Triple). Alles in der 5 oder der 1 zählt nicht.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Pfeile im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 16, normal: 20, schwer: 24 },
        tipp: `Landen viele Pfeile in der 5, ziehst du den Arm beim Abwurf meist quer über den Körper – führe die Hand nach dem Release gerade Richtung Ziel aus (Linkshänder: Fehlerbild meist in der 1).`
      }
    ],
    challenge: {
      id: 't25-c', titel: 'Der 10-Aufnahmen-Score',
      wie: `<p>10 Aufnahmen (30 Darts) auf die T20, alle Punkte zusammenzählen. Das ist dein Referenzwert für Stufe 3 – trag ihn ehrlich ein.</p>`,
      eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte nach 10 Aufnahmen' },
      medaillen: { bronze: 400, silber: 480, gold: 560 }
    },
    reflexion: 'Bei welchen Aufnahmen bist du vom Single-Feld der 20 abgerutscht – eher am Anfang, wenn du noch kalt warst, oder am Ende, wenn die Konzentration nachließ?',
    test: false
  },
  {
    tag: 26, stufe: 3, titel: 'Gruppierung auf der T20', fokus: 'gruppierung', minuten: 40,
    lektion: {
      html: `<p>Gute Scorer erkennt man nicht an einzelnen Triples, sondern an ihrer <b>Gruppe</b>: Drei Pfeile, die so eng beieinander stecken, dass sie sich fast berühren. Je enger deine Gruppe, desto häufiger landet einer der drei Pfeile im Triple – rein statistisch, ohne dass du „besser zielen“ musst.</p>
<p>Warum ist das so? Das Triple-Feld der 20 ist nur etwa 8 mm hoch. Liegt der Mittelpunkt deiner Gruppe auf dem Triple und streust du nur wenig, triffst du es regelmäßig. Liegt der Mittelpunkt dagegen einen Zentimeter zu tief, kannst du noch so eng gruppieren – du triffst die Single 20, aber selten das Triple. Gruppierung hat also <b>zwei Teile</b>:</p>
<ol>
<li><b>Streuung</b>: Wie weit liegen deine Pfeile auseinander? Das ist eine Frage der Wiederholbarkeit deines Wurfs.</li>
<li><b>Lage</b>: Wo liegt die Mitte der Gruppe im Verhältnis zum Ziel? Das ist eine Frage des Zielpunkts und der Flugbahn.</li>
</ol>
<p>Viele Spieler versuchen, einen Lagefehler durch hektische Korrekturen auszugleichen – nach einem tiefen Pfeil zielen sie beim nächsten bewusst höher, und plötzlich ist die Streuung riesig. Die bessere Strategie: <b>Erst die Streuung klein bekommen, dann die ganze Gruppe verschieben.</b> Wenn alle drei Pfeile in einem kleinen Kreis landen, aber knapp unter dem Triple, änderst du einen einzigen Parameter, zum Beispiel deinen Zielpunkt um wenige Millimeter oder die Höhe deines Release-Punkts, und wirfst dann wieder drei Pfeile.</p>
<p>Heute schaust du nach jeder Aufnahme bewusst auf das Board, bevor du die Pfeile ziehst. Frag dich: Wie groß ist meine Gruppe? Wo liegt ihre Mitte? Diese drei Sekunden Analyse sind das Wertvollste am ganzen Training. Profis machen das automatisch – du übst es jetzt gezielt.</p>`,
      merke: [
        'Erst eng gruppieren, dann die Gruppe als Ganzes verschieben.',
        'Nach jeder Aufnahme drei Sekunden aufs Board schauen.',
        'Nur einen Parameter auf einmal ändern.'
      ]
    },
    aufwaermen: `3 Minuten auf die Bull-Mitte werfen, nur auf einen ruhigen, gleichmäßigen Rhythmus achten, dann 3 Minuten auf die T20.`,
    drills: [
      {
        id: 't26-d1', titel: 'Bierdeckel-Gruppen',
        wie: `<p>Wirf 15 Aufnahmen auf die T20. Eine Aufnahme zählt als „gute Gruppe“, wenn alle drei Pfeile innerhalb eines Kreises von der Größe eines Bierdeckels (ca. 10 cm) liegen <b>und</b> mindestens zwei Pfeile im 20er-Segment stecken.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Gute Gruppen (von 15 Aufnahmen)' },
        ziel: { leicht: 5, normal: 8, schwer: 11 },
        tipp: `Liegt der dritte Pfeil oft weit weg, verlierst du am Ende der Aufnahme den Rhythmus – nimm dir für den letzten Dart genauso viel Zeit wie für den ersten.`
      },
      {
        id: 't26-d2', titel: 'Triple-Jagd mit Analyse',
        wie: `<p>Wirf 30 Darts auf die T20 und zähle die Triple-Treffer. Notiere nach jeder Aufnahme in einem Wort, wo die Mitte deiner Gruppe lag: „Triple“, „hoch“, „tief“, „links“ oder „rechts“.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer in der T20 (von 30 Darts)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: `Liegt die Gruppe dauerhaft knapp unter dem Triple, lass den Pfeil etwas später los oder heb deinen Zielpunkt minimal an – aber ändere nicht beides gleichzeitig.`
      }
    ],
    challenge: {
      id: 't26-c', titel: 'Die 60er-Serie',
      wie: `<p>Wirf 10 Aufnahmen auf die T20. Jede Aufnahme mit 60 oder mehr Punkten zählt als Erfolg. 60 klingt wenig – über zehn Aufnahmen konstant zu bleiben ist aber genau das, was einen Scorer ausmacht.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Aufnahmen mit 60+ (von 10)' },
      medaillen: { bronze: 4, silber: 6, gold: 8 }
    },
    reflexion: 'War dein größeres Problem heute die Streuung (Pfeile weit auseinander) oder die Lage (Gruppe eng, aber neben dem Triple)?',
    test: false
  },
  {
    tag: 27, stufe: 3, titel: 'Umschalten: T19 und T18 bei Blockaden', fokus: 'zielen', minuten: 40,
    lektion: {
      html: `<p>Je enger du gruppierst, desto häufiger passiert etwas, das zuerst wie ein Problem aussieht: Ein Pfeil steckt genau im oder direkt vor dem Triple der 20 und <b>verdeckt</b> es für die nächsten Darts. Wer stur weiter auf die T20 wirft, prallt ab, lenkt die Pfeile in die 5 oder 1 ab oder verliert das Selbstvertrauen. Gute Spieler <b>schalten um</b>. Die T19 als Ausweichziel kennst du schon aus Tag 17 – heute kommt die T18 als zweite Option dazu.</p>
<p>Die beiden Standard-Alternativen sind:</p>
<ul>
<li><b>T19</b> (unten links): Die Nachbarn sind 7 und 3. Ein Triple bringt 57 Punkte. Ein Fehlwurf in die 7 kostet gegenüber der Single 19 nur 12 Punkte, einer in die 3 immerhin 16.</li>
<li><b>T18</b> (oben rechts): Die Nachbarn sind 1 und 4. Ein Triple bringt 54 Punkte. Fehlwürfe kosten hier 14 bis 17 Punkte, also ähnlich viel wie bei der 20 – dafür verdeckt ein Pfeil, der die T20 blockiert, die T18 meist nicht.</li>
</ul>
<p>Wann schaltest du um? Eine einfache Faustregel: <b>Wenn du das Triple-Feld nicht mehr klar sehen kannst</b>, also mehr als etwa die Hälfte verdeckt ist, wechselst du für den Rest dieser Aufnahme. Ist nur die Single 20 blockiert, kannst du die T20 oft noch anvisieren.</p>
<p>Wichtig ist, dass du den Wechsel <b>trainiert</b> hast. Ein spontaner Wurf auf ein ungewohntes Ziel ist unter Druck unsicher. Deshalb übst du heute gezielt den Ablauf: Kurz neu ausrichten, Blick auf das neue Ziel, dann ganz normal deine Routine. Manche Spieler verschieben dabei ihren Stand an der Abwurflinie um ein paar Zentimeter – für die 19 etwas nach links, für die 18 etwas nach rechts –, um gerader vor dem neuen Ziel zu stehen. Probier aus, ob dir das hilft; Pflicht ist es nicht.</p>
<p>Hinweis für Linkshänder: Die Lage der Segmente ist für dich dieselbe, aber die Winkel fühlen sich gespiegelt an. Manche Linkshänder kommen mit der T18 besser zurecht, andere mit der T19 – teste beide und entscheide dich für eine Haupt-Alternative.</p>`,
      merke: [
        'Mehr als die Hälfte des Triples verdeckt? Umschalten.',
        'T19 = 57 (Nachbarn 7 und 3), T18 = 54 (Nachbarn 1 und 4).',
        'Ein Wechsel ist nur so gut wie dein Training dafür.'
      ]
    },
    aufwaermen: `Je 1 Minute lockere Würfe auf die 20, die 19 und die 18, um den Blick für die drei Ziele zu öffnen.`,
    drills: [
      {
        id: 't27-d1', titel: 'Triple-Wechsel 20-19-18',
        wie: `<p>Wirf 10 Runden. In jeder Runde gehört der erste Dart der T20, der zweite der T19, der dritte der T18. Zähle alle Pfeile, die im richtigen Segment landen (Single, Double oder Triple der jeweiligen Zahl).</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Pfeile im richtigen Segment (von 30 Darts)' },
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: `Wenn die 19 öfter in die 3 oder 7 rutscht, richtest du dich nicht vollständig neu aus – Schulter und Blick bewusst zur 19 drehen, statt nur den Arm zu verschieben.`
      },
      {
        id: 't27-d2', titel: 'Deine Alternative im Vergleich',
        wie: `<p>Wirf je 5 Aufnahmen nur auf die T19 und 5 Aufnahmen nur auf die T18. Zähle die Punkte getrennt. Trage die Punkte deiner <b>besseren</b> Alternative ein – das ist ab heute dein Ausweichziel.</p>`,
        eingabe: { typ: 'punkte', max: 855, label: 'Punkte in 5 Aufnahmen auf deine beste Alternative' },
        ziel: { leicht: 170, normal: 210, schwer: 250 },
        tipp: `Fühlen sich beide fremd an, verkrampfst du beim Zielwechsel – mach vor dem ersten Dart auf ein neues Ziel einen bewusst langsamen Probe-Ausholer ohne Abwurf.`
      }
    ],
    challenge: {
      id: 't27-c', titel: 'Blockade-Simulation',
      wie: `<p>Steck einen Pfeil mitten ins Triple der 20 und lass ihn dort stecken. Wirf jetzt 10 Aufnahmen auf das Scoring-Feld deiner Wahl: Du entscheidest vor jedem Dart, ob die T20 noch frei genug ist oder ob du auf deine Alternative wechselst. Der steckende Pfeil zählt nicht mit. Zähle alle Punkte.</p>`,
      eingabe: { typ: 'punkte', max: 1800, label: 'Gesamtpunkte in 10 Aufnahmen' },
      medaillen: { bronze: 380, silber: 450, gold: 530 }
    },
    reflexion: 'Hast du heute rechtzeitig umgeschaltet – oder hast du zu oft „noch einen“ auf die verdeckte T20 riskiert?',
    test: false
  },
  {
    tag: 28, stufe: 3, titel: 'Bull-Training: die Mitte beherrschen', fokus: 'bull', minuten: 35,
    lektion: {
      html: `<p>Das Bull ist mehr als ein Ziel für den Ausbull-Wurf vor dem Match. Im 501 brauchst du es für viele Finishes: <b>50</b> ist ein Doppel (Bull = Doppel-25) und damit ein gültiger letzter Dart. Die 170, das höchste Finish, endet auf Bull, ebenso 167, 164 und 161. Auch bei kleinen Resten wie 82 (Bull, D16) taucht es auf. Wer das Bull nicht trainiert, verschenkt Checkouts.</p>
<p>Das Bull besteht aus zwei Zonen:</p>
<ul>
<li><b>Bullseye</b> (innerer Kreis, 50 Punkte): Durchmesser nur rund 12,7 mm – deutlich kleiner als eine Münze.</li>
<li><b>Single-Bull</b> (äußerer Ring, 25 Punkte): Durchmesser rund 32 mm.</li>
</ul>
<p>Der große Vorteil des Bulls: Es liegt in der <b>Mitte</b>. Ein Pfeil, der leicht nach links, rechts, oben oder unten abweicht, landet trotzdem oft im Single-Bull oder nur knapp daneben. Deshalb ist das Bull auch ein ehrlicher Spiegel deiner Wurfkonstanz in <b>alle</b> Richtungen. Bei der T20 fallen seitliche Fehler stärker auf, Höhenfehler werden vom großen Single-Feld verziehen. Beim Bull siehst du jeden Fehler.</p>
<p>Ein häufiges Fehlerbild: Spieler werfen auf das Bull mit einer ganz anderen Bewegung als auf die T20, weil der Zielpunkt tiefer liegt. Die Folge sind Pfeile, die zu tief einschlagen. Lass deinen Wurf gleich und verändere nur den Zielpunkt – deine Flugbahn passt sich dann ganz natürlich an.</p>
<p>Realistisch betrachtet: Auch sehr gute Spieler treffen das Bullseye nur mit einem kleinen Teil ihrer Würfe. Auf deinem Niveau ist es ein gutes Ziel, mit etwa jedem dritten Pfeil irgendeinen Teil des Bulls zu treffen. Heute misst du deinen Ausgangswert.</p>`,
      merke: [
        'Bull = Doppel-25: ein gültiges Finish.',
        'Gleicher Wurf, anderer Zielpunkt.',
        'Das Bull zeigt deine Streuung in alle Richtungen.'
      ]
    },
    aufwaermen: `3 Minuten lockere Würfe auf die Bull-Mitte, dann 2 Minuten auf die T20, um den Unterschied im Zielpunkt zu spüren.`,
    drills: [
      {
        id: 't28-d1', titel: 'Bull-Quote',
        wie: `<p>Wirf 30 Darts auf das Bull. Zähle jeden Pfeil, der im Single-Bull (25) oder im Bullseye (50) landet.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im Bull, 25 oder 50 (von 30 Darts)' },
        ziel: { leicht: 6, normal: 9, schwer: 12 },
        tipp: `Gehen die Fehlwürfe überwiegend nach unten, „schiebst“ du den Pfeil statt ihn zu werfen – lass den Arm nach dem Abwurf locker in Richtung Ziel durchschwingen.`
      },
      {
        id: 't28-d2', titel: '25 – 50 – 25',
        wie: `<p>Wirf 10 Runden à 3 Darts in fester Reihenfolge: Dart 1 auf den Single-Bull-Ring, Dart 2 auf das Bullseye, Dart 3 wieder auf den Single-Bull-Ring. Zähle die Punkte: 25 bzw. 50 für jeden Treffer im Bull-Bereich, alles andere 0.</p>`,
        eingabe: { typ: 'punkte', max: 1500, label: 'Punkte in 10 Runden (nur Bull-Treffer zählen)' },
        ziel: { leicht: 175, normal: 250, schwer: 350 },
        tipp: `Wenn du auf den Ring öfter triffst als auf das Bullseye, ist das normal – zielen auf ein Feld, nicht auf einen Punkt, ist leichter. Wichtig ist, dass dein Wurf in allen drei Darts gleich bleibt.`
      }
    ],
    challenge: {
      id: 't28-c', titel: 'Bullseye-Jagd',
      wie: `<p>Wirf 10 Aufnahmen (30 Darts) auf das Bullseye – stell dir vor, du stehst auf 50 Rest und das Bull ist dein Doppel. Eine Aufnahme ist ein Erfolg, wenn mindestens ein Pfeil im Bullseye (50) steckt. Der Single-Bull-Ring zählt hier nicht.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Aufnahmen mit Bullseye (von 10)' },
      medaillen: { bronze: 1, silber: 2, gold: 4 }
    },
    reflexion: 'In welche Richtung sind deine Fehlwürfe aufs Bull überwiegend gegangen – und deckt sich das mit deinem Einstufungstest?',
    test: false
  },
  {
    tag: 29, stufe: 3, titel: 'Setup-Würfe: Stell dich auf dein Lieblingsdoppel', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Bisher hast du gelernt, auf ein Doppel zu werfen. Jetzt lernst du, dir das <b>richtige</b> Doppel zu verschaffen. Ein Setup-Wurf ist ein Pfeil, der nicht auf maximale Punkte zielt, sondern auf einen günstigen <b>Rest</b>. Beispiel: Du hast 47 Rest und nur noch einen Dart in der Aufnahme. Ein Wurf auf die Single 7 lässt dir 40 – die D20 für die nächste Aufnahme.</p>
<p>Warum ist das so wichtig? Weil nicht alle Doppel gleich gut sind:</p>
<ul>
<li><b>D20 (40 Rest)</b>: Oben auf dem Board, gut zu sehen, viele Spieler trainieren sie ohnehin. Ein Fehlwurf in die Single 20 lässt 20 Rest – das ist die D10.</li>
<li><b>D16 (32 Rest)</b>: Der Klassiker. Ein Fehlwurf in die Single 16 lässt 16 (D8), dann 8 (D4), dann 4 (D2), dann 2 (D1). Du kannst also mehrfach halbieren und bleibst immer auf einem Doppel.</li>
<li><b>Ungerade Reste</b> wie 41 oder 33 sind ärgerlich: Du brauchst erst einen Single-Dart, um auf ein Doppel zu kommen.</li>
</ul>
<p>Die Grundregel für das Ende eines Legs: <b>Bring dich mit deiner letzten Scoring-Aufnahme auf einen geraden Rest, am besten 40 oder 32.</b> Liegt dein Rest unter 100, rechnest du vor jedem Dart kurz: Was bleibt übrig, wenn ich treffe – und was, wenn ich die Single daneben treffe?</p>
<p>Dein <b>Lieblingsdoppel</b> wählst du nach zwei Kriterien: Wo triffst du am besten (schau in deine Ergebnisse aus Doubles Around the Clock), und welches Doppel bietet gute Fehlwurf-Reste? Für die meisten Spieler wird es D20 oder D16. Ab heute rechnest du jeden Rest „auf dein Doppel hin“.</p>
<p>Ein Wort zur Sicherheit: Setup heißt nicht ängstlich spielen. Wenn du 100 Rest mit drei Darts hast, wirfst du auf die T20 (dann D20) und nicht auf die Single 20. Setup brauchst du vor allem dann, wenn das direkte Finish in dieser Aufnahme nicht mehr möglich ist.</p>`,
      merke: [
        'Am Ende eines Legs zählt der Rest, nicht die Punkte.',
        'Bevorzugte Reste: 40 (D20) und 32 (D16).',
        'Vor jedem Dart: Was bleibt bei Treffer – und was bei Single daneben?'
      ]
    },
    aufwaermen: `Je 10 Darts auf deine beiden Lieblingsdoppel, danach 10 Darts auf die Single-Felder 7, 8 und 15 (typische Setup-Zahlen).`,
    drills: [
      {
        id: 't29-d1', titel: 'Setup mit einem Dart',
        wie: `<p>Nimm nacheinander die Reste 41, 43, 45, 47, 48, 52, 55, 56, 57 und 60. Du hast für jeden Rest <b>einen</b> Dart, mit dem du dir 40 oder 32 lassen sollst (Beispiele: 47 → Single 7 lässt 40, 48 → Single 16 lässt 32). Jeder Durchgang besteht aus allen 10 Resten; spiele 3 Durchgänge. Ein Treffer zählt, wenn danach genau 40 oder 32 übrig ist.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Gelungene Setups (von 30 Darts)' },
        ziel: { leicht: 14, normal: 18, schwer: 22 },
        tipp: `Wenn du bei kleinen Singles daneben liegst, nimmst du sie nicht ernst – wirf jede Setup-Zahl mit voller Routine, als wäre sie ein Doppel.`
      },
      {
        id: 't29-d2', titel: 'Rest-Rechnen am Board',
        wie: `<p>Wähle 10 beliebige Reste zwischen 61 und 99 (z. B. per Würfel oder App). Für jeden Rest hast du eine Aufnahme (3 Darts) und sollst <b>auschecken oder dir für die nächste Aufnahme 40 oder 32 stellen</b>. Erfolg = gecheckt oder 40/32 übrig.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Erfolgreiche Aufnahmen (von 10)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: `Wer erst am Board rechnet, wirft hektisch – sag dir den Plan für alle drei Darts laut, bevor du den ersten wirfst.`
      }
    ],
    challenge: {
      id: 't29-c', titel: 'Doppel-Halbierer',
      wie: `<p>Starte bei 32 Rest. Wirf auf die D16. Landest du in der Single 16, geht es mit 16 Rest auf die D8 weiter, dann 8 Rest auf die D4 usw. Ein Leg ist gewonnen, sobald du checkst; landest du außerhalb des richtigen Segments oder überwirfst dich (Bust), ist das Leg verloren. Spiele 10 Legs mit jeweils höchstens 6 Darts.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Legs (von 10)' },
      medaillen: { bronze: 4, silber: 6, gold: 8 }
    },
    reflexion: 'Welches Doppel ist ab heute dein Lieblingsdoppel – und warum genau dieses?',
    test: false
  },
  {
    tag: 30, stufe: 3, titel: 'Bogey-Zahlen und die 170-Grenze', fokus: 'checkout', minuten: 35,
    lektion: {
      html: `<p>Nicht jeder Rest unter 170 lässt sich mit drei Darts auschecken. Die Zahlen, bei denen das unmöglich ist, heißen <b>Bogey-Zahlen</b>. Zwischen 2 und 170 gibt es genau sieben davon: <b>159, 162, 163, 165, 166, 168 und 169</b>. Das höchste mögliche Finish ist 170 (T20 T20 Bull).</p>
<p>Warum sind gerade diese Zahlen unmöglich? Der letzte Dart muss ein Doppel oder das Bull sein, also höchstens 50 Punkte. Die beiden Darts davor bringen höchstens 120 (zweimal T20). Bei 169 müsstest du zum Beispiel mit zwei Darts 119 erzielen – das geht nicht, weil nach 120 (T20 T20) die nächsthöheren Kombinationen 117 (T20 T19) und 114 sind. Ähnlich ist es bei den anderen sechs Zahlen.</p>
<p>Was heißt das für dein Spiel?</p>
<ul>
<li><b>Ist dein Rest über 170</b>, solltest du nach Möglichkeit nicht auf einer Bogey-Zahl landen, sondern auf einem checkbaren Rest.</li>
<li><b>Die Entscheidung fällt oft beim letzten Dart einer Aufnahme.</b> Beispiel: Du hast 189 Rest und noch einen Dart. Mit T20 bleiben 129 (checkbar), mit Single 20 aber 169 – eine Bogey-Zahl. Auf die 19 geworfen bleiben bei T19 132 und bei Single 19 genau 170. Die 19 ist hier also klüger.</li>
<li><b>Stehst du schon auf einer Bogey-Zahl</b>, spielst du ganz normal auf Scoring und versuchst, dir für die nächste Aufnahme ein gutes Finish zu stellen.</li>
</ul>
<p>Merke dir außerdem die großen Bull-Finishes: 170 = T20 T20 Bull, 167 = T20 T19 Bull, 164 = T20 T18 Bull, 161 = T20 T17 Bull. Und die drei großen Doppel-Finishes direkt darunter: 160 = T20 T20 D20, 158 = T20 T20 D19, 157 = T20 T19 D20.</p>
<p>Auf diesem Niveau wirst du solche Finishes selten spielen – aber du wirst regelmäßig vermeiden, dir eine Bogey-Zahl zu stellen. Das spart dir im Laufe eines Abends einige Aufnahmen.</p>`,
      merke: [
        'Bogey-Zahlen: 159, 162, 163, 165, 166, 168, 169.',
        'Höchstes Finish: 170 = T20 T20 Bull.',
        'Über 170: Rechne vor dem letzten Dart, wo du landen würdest.'
      ]
    },
    aufwaermen: `5 Minuten im Wechsel auf T20 und T19, dabei nach jeder Aufnahme den Rest von 501 abwärts im Kopf mitrechnen.`,
    drills: [
      {
        id: 't30-d1', titel: 'Bogey-Ausweichen',
        wie: `<p>Simuliere 10 Situationen, in denen du mit dem <b>letzten Dart</b> einer Aufnahme bei einem Rest über 170 stehst: 189, 182, 186, 188, 183, 229, 228, 225, 226, 222. Bei jedem dieser Reste führt die T20 oder die Single 20 auf eine Bogey-Zahl. Entscheide vorher, auf welche Zahl du stattdessen wirfst (19, 18, 17 oder 16), sodass weder Single, Double noch Triple eine Bogey-Zahl ergibt – rechne es kurz durch. Wirf dann den Dart. Erfolg = der tatsächlich erzielte Rest ist keine Bogey-Zahl.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gelungene Bogey-Vermeidungen (von 10 Darts)' },
        ziel: { leicht: 4, normal: 6, schwer: 8 },
        tipp: `Wenn du die Rechnung erst nach dem Wurf machst, hast du keinen Plan – nimm dir vor jedem Dart fünf Sekunden für die Entscheidung.`
      },
      {
        id: 't30-d2', titel: 'Große Finishes kennenlernen',
        wie: `<p>Wirf 5 Durchgänge à 3 Darts auf den 170er-Weg: T20, T20, Bull. Zähle jeden Pfeil, der sein jeweiliges Ziel trifft (Triple bzw. Bullseye). Ziel ist nicht der Check, sondern das Gefühl für die Abfolge.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Treffer auf das jeweilige Ziel (von 15 Darts)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: `Wenn das Bull nach zwei T20-Versuchen regelmäßig zu hoch geht, behältst du die T20-Bewegung bei – setz für das Bull bewusst einen neuen Zielpunkt.`
      }
    ],
    challenge: {
      id: 't30-c', titel: 'Bogey-frei aus 301',
      wie: `<p>Spiele 3 Legs 301 (Double-Out). Erfolg ist ein Leg, in dem du nach keiner deiner Aufnahmen auf einer Bogey-Zahl stehst und du am Ende auscheckst. Zähle zusätzlich die benötigten Darts – eingetragen wird die Anzahl der Darts im besten bogeyfreien Leg. Gelingt kein bogeyfreies Leg, trägst du die Darts deines besten Legs ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besten bogeyfreien Leg 301' },
      medaillen: { bronze: 30, silber: 24, gold: 19 }
    },
    reflexion: 'Hättest du vor heute gewusst, dass 169 nicht auszumachen ist? Welche Situation aus deinen letzten Spielen fällt dir dazu ein?',
    test: false
  },
  {
    tag: 31, stufe: 3, titel: 'Zwei-Dart-Finishes 41–60', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Die Reste zwischen 41 und 60 sind die häufigsten „Zwei-Dart-Finishes“ im Amateurbereich. Das Prinzip ist immer gleich: <b>Erst eine Single-Zahl, dann dein Doppel.</b> Weil die Single-Felder groß sind, ist der erste Dart vergleichsweise sicher – die eigentliche Arbeit macht das Doppel.</p>
<p>Die Standardwege mit D16 und D20 (immer: Single zuerst, dann Doppel):</p>
<ul>
<li>41 = 9 D16 · 42 = 10 D16 · 43 = 3 D20 · 44 = 4 D20 · 45 = 13 D16</li>
<li>46 = 6 D20 · 47 = 15 D16 · 48 = 16 D16 · 49 = 17 D16 · 50 = 18 D16</li>
<li>51 = 19 D16 · 52 = 20 D16 · 53 = 13 D20 · 54 = 14 D20 · 55 = 15 D20</li>
<li>56 = 16 D20 · 57 = 17 D20 · 58 = 18 D20 · 59 = 19 D20 · 60 = 20 D20</li>
</ul>
<p>Du siehst: Fast jeder Rest lässt sich wahlweise auf D16 oder D20 spielen. Beispiele: 50 = 10 D20 oder 18 D16, 52 = 12 D20 oder 20 D16. Entscheide dich für <b>einen Hauptweg pro Zahl</b>, abgestimmt auf dein Lieblingsdoppel, und spiele ihn immer gleich. Ein fester Weg spart im Spiel Denkzeit und Nerven.</p>
<p>Zwei typische Fallen:</p>
<ol>
<li><b>Die falsche Single.</b> Bei 47 auf die 15 geworfen, aber in der Nachbarzahl 2 gelandet – dann bleiben 45, kein Doppel. Deshalb solltest du die Single-Zahl auf die große, äußere Single-Fläche werfen und nicht ins schmalere innere Feld zwischen Triple und Bull.</li>
<li><b>Versehentlich das Triple.</b> Bei 57 auf die Single 17 gezielt, aber T17 getroffen (51) – dann bleiben 6 (D3). Das ist kein Drama, aber du solltest es einplanen.</li>
</ol>
<p>Ab heute gilt: Steht ein Rest zwischen 41 und 60 da, weißt du den Weg, ohne nachzudenken. Das ist reine Fleißarbeit – und genau sie macht den Unterschied zwischen Spielern, die „irgendwie“ checken, und Spielern, die gezielt checken.</p>`,
      merke: [
        'Bis 60: erst Single, dann Doppel.',
        'Ein fester Hauptweg pro Zahl – immer gleich spielen.',
        'Die Single auf die große äußere Fläche werfen.'
      ]
    },
    aufwaermen: `Je 10 Darts auf D16 und D20, danach 10 Darts auf die äußeren Single-Felder 9, 13 und 15.`,
    drills: [
      {
        id: 't31-d1', titel: 'Finish-Leiter 41–60',
        wie: `<p>Spiele die Reste 41 bis 60 der Reihe nach. Für jeden Rest hast du eine Aufnahme (3 Darts). Gelingt der Check, geht es mit der nächsten Zahl weiter; gelingt er nicht, ebenfalls – du zählst nur die Erfolge. Achte auf Bust: Wer sich überwirft oder auf 1 stehen bleibt, hat die Zahl verloren.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20 Aufnahmen)' },
        ziel: { leicht: 5, normal: 8, schwer: 11 },
        tipp: `Wenn du die Single oft triffst, aber das Doppel nicht, wirfst du das Doppel zu schnell hinterher – setz nach der Single kurz ab und starte die Routine neu.`
      },
      {
        id: 't31-d2', titel: 'Weg-Quiz ohne Board',
        wie: `<p>Bevor du wirfst: Lass dir von einer zweiten Person (oder einer Zufalls-App) 10 Reste zwischen 41 und 60 nennen und sag jeweils innerhalb von drei Sekunden deinen Weg laut. Zähle die richtigen und schnellen Antworten.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Richtige Wege in max. 3 Sekunden (von 10)' },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: `Wenn du lange rechnen musst, merke dir zuerst die Logik „Rest minus 32“ bzw. „Rest minus 40“ – das ist die Single-Zahl für D16 bzw. D20.`
      }
    ],
    challenge: {
      id: 't31-c', titel: 'Sudden Death 41–60',
      wie: `<p>Starte bei 41. Pro Rest hast du eine Aufnahme (3 Darts). Checkst du, geht es mit der nächsten Zahl weiter. Verpasst du, ist die Challenge vorbei. Wie weit kommst du? Trage die Anzahl der gecheckten Zahlen in Folge ein. Du hast 3 Versuche – der beste zählt.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Gecheckte Zahlen in Folge (bester Versuch)' },
      medaillen: { bronze: 2, silber: 4, gold: 7 }
    },
    reflexion: 'Lag es heute häufiger an der Single (falscher Rest) oder am Doppel?',
    test: false
  },
  {
    tag: 32, stufe: 3, titel: 'Zwei-Dart-Finishes 61–80', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Ab 61 Rest reicht eine Single plus Doppel nicht mehr in jedem Fall – jetzt kommt das <b>Triple als erster Dart</b> ins Spiel. Klingt schwerer, ist aber nur ein Denkschritt mehr. Der Vorteil: Triffst du das Triple nicht, sondern nur die Single, hast du meistens noch zwei Darts und einen spielbaren Rest.</p>
<p>Die gängigen Standardwege (Triple, dann Doppel):</p>
<ul>
<li>61 = T15 D8 · 62 = T10 D16 · 63 = T13 D12 · 64 = T16 D8 · 65 = T19 D4</li>
<li>66 = T10 D18 · 67 = T17 D8 · 68 = T20 D4 · 69 = T19 D6 · 70 = T18 D8</li>
<li>71 = T13 D16 · 72 = T16 D12 · 73 = T19 D8 · 74 = T14 D16 · 75 = T17 D12</li>
<li>76 = T20 D8 · 77 = T19 D10 · 78 = T18 D12 · 79 = T19 D11 · 80 = T20 D10</li>
</ul>
<p>Es gibt fast immer Alternativen, zum Beispiel 70 = T10 D20, 68 = T16 D10 oder 80 = T16 D16. Auch Wege über Single-Bull sind möglich: 61 = 25 D18. Welchen du wählst, hängt von zwei Fragen ab:</p>
<ol>
<li><b>Welches Triple triffst du am besten?</b> T20, T19 und T18 trainierst du ohnehin beim Scoring. Ein Weg über diese Triples ist für dich oft sicherer als über die T13.</li>
<li><b>Was passiert, wenn nur die Single fällt?</b> Beispiel 76 = T20 D8: Fällt nur die Single 20, bleiben 56 = 16 D20 – mit zwei Darts noch drin. Beispiel 80 = T20 D10: Single 20 lässt 60 = 20 D20. Gute Wege lassen dir nach einer Single noch eine Chance.</li>
</ol>
<p>Lerne heute nicht alle 20 Wege auf einmal auswendig. Nimm dir die geraden Zahlen 62–80 als Kern vor und die ungeraden als zweiten Schritt. Mit jeder gecheckten Zahl verankert sich der Weg tiefer.</p>`,
      merke: [
        'Ab 61: Triple, dann Doppel.',
        'Gute Wege lassen nach einer Single noch eine Chance.',
        'Lieber Triples, die du beim Scoring ohnehin trainierst.'
      ]
    },
    aufwaermen: `Je 2 Minuten auf T20 und T18 und je 10 Darts auf D8, D10 und D12.`,
    drills: [
      {
        id: 't32-d1', titel: 'Finish-Leiter 61–80',
        wie: `<p>Spiele die Reste 61 bis 80 der Reihe nach. Pro Rest eine Aufnahme (3 Darts). Zähle die gecheckten Reste. Trifft der erste Dart nur die Single, spiele den verbleibenden Rest mit den übrigen Darts weiter.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20 Aufnahmen)' },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: `Wenn du nach der Single in Panik gerätst, hast du keinen Plan B – sag dir vor dem ersten Dart auch den Rest bei Single (z. B. 76: T20 D8, sonst 16 D20).`
      },
      {
        id: 't32-d2', titel: 'Kleine Doppel stärken',
        wie: `<p>Die Wege 61–80 enden oft auf D8, D10 oder D12. Wirf je 10 Darts auf D8, D10 und D12 und zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer (von 30 Darts)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: `Bei den seitlichen Doppeln (z. B. D8 und D11 links, D6 und D10 rechts) verläuft das Doppelfeld fast senkrecht – Pfeile gehen dort links oder rechts vorbei, ein Höhenfehler führt ins Nachbarsegment. Achte hier besonders auf die seitliche Genauigkeit.`
      }
    ],
    challenge: {
      id: 't32-c', titel: 'Zufalls-Checkout 61–80',
      wie: `<p>Lass dir 10 zufällige Reste zwischen 61 und 80 geben (App, Würfel oder Zettel aus einem Becher). Pro Rest eine Aufnahme (3 Darts). Zähle die Checks.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Reste (von 10)' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Welche zwei Wege aus 61–80 sitzen schon, welche zwei musst du noch nachschlagen?',
    test: false
  },
  {
    tag: 33, stufe: 3, titel: 'Zwei-Dart-Finishes 81–100', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Die Reste von 81 bis 100 gehören zu den wichtigsten im ganzen Spiel. Hier landest du oft nach einer guten Scoring-Aufnahme, und hier entscheidet sich, ob du in der nächsten Aufnahme checkst oder erst noch „zurechtstellen“ musst. Bis auf eine Ausnahme sind alle Zahlen in diesem Bereich mit zwei Darts zu checken.</p>
<p>Die Standardwege (Triple, dann Doppel):</p>
<ul>
<li>81 = T19 D12 · 82 = Bull D16 · 83 = T17 D16 · 84 = T20 D12 · 85 = T15 D20</li>
<li>86 = T18 D16 · 87 = T17 D18 · 88 = T16 D20 · 89 = T19 D16 · 90 = T18 D18</li>
<li>91 = T17 D20 · 92 = T20 D16 · 93 = T19 D18 · 94 = T18 D20 · 95 = T19 D19</li>
<li>96 = T20 D18 · 97 = T19 D20 · 98 = T20 D19 · 100 = T20 D20</li>
</ul>
<p>Die Ausnahme ist die <b>99</b>: Sie braucht drei Darts, der Standardweg lautet 99 = T19 10 D16. Darüber hinaus gilt: 101 bis 110 sind nur über das Bull mit zwei Darts möglich (z. B. 110 = T20 Bull), aber nicht alle – 102, 103, 105, 106, 108 und 109 brauchen drei Darts.</p>
<p>Für viele Reste gibt es Alternativen: 90 = T20 D15, 82 = T14 D20, 85 = T19 D14. Auch hier gilt: Wähle Wege, bei denen die Single noch eine Chance lässt. Ein Beispiel: 92 = T20 D16. Fällt nur die Single 20, bleiben 72 = T16 D12 – du hast noch zwei Darts. Bei 82 = Bull D16 lässt ein Single-Bull 57 = 17 D20.</p>
<p>Ein wichtiger Gedanke zum Schluss: Bei 81–100 mit drei Darts musst du nicht beim ersten Dart alles riskieren. Wenn dein Triple-Versuch in die Single geht, hast du zwei Darts für ein Finish bis 80 – das du seit gestern kennst. So greifen die Bausteine ineinander.</p>`,
      merke: [
        '81–100: Triple, dann Doppel – Ausnahme 99 (T19 10 D16).',
        '100 = T20 D20, 92 = T20 D16, 82 = Bull D16.',
        'Single statt Triple? Dann bleibt ein Finish bis 80.'
      ]
    },
    aufwaermen: `Je 2 Minuten auf T20, T19 und T18, danach je 10 Darts auf D16, D18 und D20.`,
    drills: [
      {
        id: 't33-d1', titel: 'Finish-Leiter 81–100',
        wie: `<p>Spiele die Reste 81 bis 100 der Reihe nach (99 mit drei Darts über T19 10 D16). Pro Rest eine Aufnahme (3 Darts). Zähle die gecheckten Reste.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20 Aufnahmen)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: `Wenn du nach einem verfehlten Triple auf dem Rest ratlos stehst, kennst du die Wege bis 80 noch nicht sicher – wiederhole die Tabelle von gestern vor dem Drill.`
      },
      {
        id: 't33-d2', titel: 'Triple-Doppel-Paare',
        wie: `<p>Übe die vier wichtigsten Paare: T20 → D20, T20 → D16, T19 → D12, T18 → D18. Wirf jedes Paar 5-mal (also 10 Darts pro Paar). Zähle alle Pfeile, die ihr jeweiliges Ziel treffen (Triple oder Doppel).</p>`,
        eingabe: { typ: 'treffer', von: 40, label: 'Treffer auf das jeweilige Ziel (von 40 Darts)' },
        ziel: { leicht: 4, normal: 7, schwer: 10 },
        tipp: `Wenn das Doppel nach dem Triple-Versuch regelmäßig daneben geht, nimmst du die Scoring-Bewegung mit – lass vor dem Doppel bewusst die Schultern sinken und atme aus.`
      }
    ],
    challenge: {
      id: 't33-c', titel: '100er-Finish-Jagd',
      wie: `<p>Wirf 10 Versuche auf die 100: T20, dann D20. Fällt der erste Dart nur in die Single 20, spiele die verbleibenden 80 mit T20 D10 oder T16 D16. Pro Versuch eine Aufnahme (3 Darts). Zähle die Checks.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte 100er (von 10)' },
      medaillen: { bronze: 1, silber: 2, gold: 4 }
    },
    reflexion: 'Welcher Rest zwischen 81 und 100 begegnet dir im Spiel am häufigsten – und kennst du ihn jetzt im Schlaf?',
    test: false
  },
  {
    tag: 34, stufe: 3, titel: 'Catch 40: das Checkout-Spiel', fokus: 'checkout', minuten: 45,
    lektion: {
      html: `<p>In den letzten Tagen hast du die Finish-Wege von 41 bis 100 kennengelernt. Heute bringst du sie in ein Spiel, das viele Ligaspieler regelmäßig trainieren: <b>Catch 40</b>. Der Name kommt daher, dass du 40 Zahlen spielst – die Reste von 61 bis 100.</p>
<p>Die Regeln in der Version dieses Kurses:</p>
<ul>
<li>Du startest bei 61 und spielst jede Zahl bis 100 einmal.</li>
<li>Pro Zahl hast du <b>6 Darts</b> (zwei Aufnahmen).</li>
<li>Checkst du mit 2 Darts, gibt es <b>3 Punkte</b>, mit 3 Darts <b>2 Punkte</b>, mit 4 bis 6 Darts <b>1 Punkt</b>. Gelingt der Check nicht, gibt es 0 Punkte.</li>
<li>Die 99 lässt sich nicht mit zwei Darts checken – dort sind höchstens 2 Punkte möglich. Das Maximum liegt also bei 119 Punkten.</li>
<li>Überwirfst du dich (Bust), ist die Zahl sofort verloren.</li>
</ul>
<p>Warum ist dieses Spiel so wertvoll? Weil es dich zwingt, <b>jeden Rest wie im Match zu spielen</b>. Du lernst, dass ein verpasster erster Dart nicht das Ende ist, sondern nur ein neuer Rest. Du lernst, Setups zu nutzen, wenn das direkte Finish nicht mehr möglich ist. Und du bekommst eine Punktzahl, die du über Wochen vergleichen kannst.</p>
<p>Plane etwa 30 bis 40 Minuten ein. Halte eine Liste mit den Standardwegen griffbereit, aber versuche, sie nur im Notfall anzuschauen. Notiere am Ende zusätzlich, bei welchen Zahlen du 0 Punkte geholt hast – das sind deine Lernzahlen für die nächsten Tage.</p>
<p>Realistische Einordnung: Auf deinem Niveau sind 20 bis 35 Punkte ein guter Wert. Starke Ligaspieler erreichen deutlich mehr. Lass dich nicht von einzelnen Nullerrunden aus dem Konzept bringen – Catch 40 ist ein Marathon, kein Sprint.</p>`,
      merke: [
        'Catch 40 = Reste 61–100, je 6 Darts.',
        'Ein verpasster Dart ist nur ein neuer Rest.',
        'Notiere die Nullerzahlen – das sind deine Lernzahlen.'
      ]
    },
    aufwaermen: `5 Minuten Doppel-Rotation: je 3 Darts auf D20, D16, D10, D8 und D18, zweimal durch.`,
    drills: [
      {
        id: 't34-d1', titel: 'Erster Dart sitzt',
        wie: `<p>Bevor du Catch 40 spielst: Wirf 10 Runden à 3 Darts auf drei verschiedene Triples, die in deinen Standardwegen 61–100 vorkommen (z. B. T20, T19, T18 in wechselnder Reihenfolge). Zähle alle Pfeile im richtigen Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Pfeile im richtigen Segment (von 30 Darts)' },
        ziel: { leicht: 15, normal: 19, schwer: 23 },
        tipp: `Wechselst du das Ziel und triffst plötzlich daneben, fehlt dir der Blick-Reset – schau vor jedem Dart zuerst bewusst auf das neue Ziel, erst dann hebst du den Arm.`
      }
    ],
    challenge: {
      id: 't34-c', titel: 'Catch 40',
      wie: `<p>Spiele eine komplette Runde Catch 40 nach den Regeln aus der Lektion (61 bis 100, je 6 Darts, 3/2/1 Punkte). Trage deine Gesamtpunkte ein.</p>`,
      eingabe: { typ: 'punkte', max: 119, label: 'Catch-40-Punkte' },
      medaillen: { bronze: 20, silber: 30, gold: 45 }
    },
    reflexion: 'Welche drei Zahlen waren heute deine Lernzahlen – und was haben sie gemeinsam?',
    test: false
  },
  {
    tag: 35, stufe: 3, titel: '121: Scoring und Finish verbinden', fokus: 'checkout', minuten: 45,
    lektion: {
      html: `<p>Heute verbindest du alles, was du in dieser Stufe gelernt hast: Scoring, Setup, Bogey-Bewusstsein und Finish-Wege. Das Werkzeug dafür ist eines der beliebtesten Trainingsspiele überhaupt: <b>121</b>.</p>
<p>Die Regeln in der Version dieses Kurses:</p>
<ul>
<li>Du startest mit 121 Rest und hast <b>9 Darts</b> (drei Aufnahmen), um mit einem Doppel auszuchecken.</li>
<li>Gelingt der Check, ist die nächste Zahl 122, dann 123 und so weiter.</li>
<li>Gelingt er nicht, spielst du dieselbe Zahl noch einmal.</li>
<li>Du spielst 10 Durchgänge und zählst, wie viele Checks du schaffst.</li>
</ul>
<p>Warum 121? Weil diese Zahl nicht mit zwei Darts zu checken ist, aber gut in einer oder zwei Aufnahmen. Mit drei Darts lautet ein Standardweg 121 = T20 T11 D14 oder 121 = T17 T10 D20. Auf deinem Niveau ist es klüger, 121 in <b>zwei Schritten</b> zu denken:</p>
<ol>
<li><b>Erste Aufnahme</b>: Punkte machen und auf einen guten Rest stellen. Wirf zum Beispiel auf die T20: Mit T20, 20, 1 hast du 81 erzielt und stehst auf 40. Das ist perfekt.</li>
<li><b>Zweite Aufnahme</b>: Den Rest checken, wenn möglich mit deinen Standardwegen bis 100.</li>
<li><b>Dritte Aufnahme</b>: Reserve für ein verpasstes Doppel.</li>
</ol>
<p>Achte darauf, dass du nach der ersten Aufnahme <b>nicht auf einer ungeraden Zahl unter 40</b> oder auf einer 1 landest. Auch ein Bust (mehr werfen, als übrig ist, oder 1 Rest stehen lassen) kann passieren, wenn du blind auf Punkte wirfst. Wer auf 121 mit T20 T20 startet, steht nach zwei Darts auf 1 – das ist ein Bust, die ganze Aufnahme zählt nicht. Darum wirfst du nach einer T20 nicht automatisch weiter auf die T20, sondern rechnest.</p>
<p>121 trainiert also genau die Fähigkeit, die im Match zählt: <b>Denken und Werfen gleichzeitig</b>.</p>`,
      merke: [
        '121 in zwei Schritten: erst stellen, dann checken.',
        'Nach jedem Dart neu rechnen – nie blind weiterwerfen.',
        'Rest 1 ist Bust – die Aufnahme zählt nicht.'
      ]
    },
    aufwaermen: `3 Minuten T20, dann je 5 Darts auf D20, D16 und D10.`,
    drills: [
      {
        id: 't35-d1', titel: 'Stellen aus dem Dreistelligen',
        wie: `<p>Wähle 10 Reste zwischen 101 und 130. Für jeden Rest hast du eine Aufnahme, um dich auf <b>40, 32 oder einen anderen geraden Rest bis 80</b> zu stellen, oder direkt zu checken. Erfolg = gecheckt oder danach ein gerader Rest zwischen 2 und 80.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gelungene Stell-Aufnahmen (von 10)' },
        ziel: { leicht: 5, normal: 7, schwer: 9 },
        tipp: `Wenn du nach dem ersten Triple „zu viel“ hast und plötzlich auf einem kleinen ungeraden Rest stehst, rechnest du zu spät – sag dir nach jedem Dart laut den neuen Rest.`
      }
    ],
    challenge: {
      id: 't35-c', titel: '121-Leiter',
      wie: `<p>Spiele 10 Durchgänge 121 nach den Regeln aus der Lektion (je 9 Darts, Check ⇒ nächste Zahl, kein Check ⇒ gleiche Zahl). Trage die Anzahl der Checks ein.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Checks in 10 Durchgängen (von 10)' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Hast du heute öfter durch das Scoring oder durch das Doppel einen Check verpasst?',
    test: false
  },
  {
    tag: 36, stufe: 3, titel: 'Stufentest: Scoring & Finish', fokus: 'test', minuten: 50,
    lektion: {
      html: `<p>Zwölf Tage Scoring und Finish liegen hinter dir. Zeit für eine ehrliche Standortbestimmung. Erinnere dich an Tag 25: Damals hast du zum ersten Mal deine Punkte über zehn Aufnahmen gezählt. Seitdem hast du gelernt,</p>
<ul>
<li>dass Scoring ein <b>Gruppierungs-Spiel</b> ist und eine Single 20 kein Fehler,</li>
<li>wie du bei Blockaden auf <b>T19 oder T18</b> umschaltest,</li>
<li>wie du dich mit <b>Setup-Würfen</b> auf dein Lieblingsdoppel stellst,</li>
<li>welche Zahlen <b>Bogey-Zahlen</b> sind (159, 162, 163, 165, 166, 168, 169),</li>
<li>und welche <b>Standardwege</b> für alle Reste von 41 bis 100 gelten.</li>
</ul>
<p>Der Test besteht aus drei Teilen. Zuerst der bekannte Einstufungstest mit fünf Darts auf dein Doppel und fünf Darts auf die T20 – vergleiche das Bild mit deinem Start. Dann zwei Drills, die den Meilenstein dieser Stufe abbilden: <b>Scoring über 10 Aufnahmen</b> und <b>Finishes zwischen 41 und 80</b>. Zum Abschluss eine Challenge, die beides verbindet.</p>
<p>Worauf es heute ankommt:</p>
<ol>
<li><b>Wärm dich gründlich auf.</b> Ein kalter Arm verfälscht das Ergebnis.</li>
<li><b>Behandle jeden Dart gleich.</b> Ein Test ist kein Moment für neue Experimente. Spiele deine Routine.</li>
<li><b>Sei ehrlich.</b> Die App passt deinen weiteren Weg an deine Ergebnisse an. Ein geschöntes Ergebnis führt dich in Übungen, die zu schwer sind – und das bremst dich mehr als ein ehrlicher Wert.</li>
</ol>
<p>Falls du den Meilenstein heute nicht erreichst, ist das kein Rückschlag. Die Akademie schlägt dir dann gezielte Wiederholungstage vor. Viele Spieler brauchen für Stufe 3 etwas länger, weil hier erstmals Kopf und Arm gleichzeitig gefordert sind. Und wenn du ihn erreichst: Glückwunsch – ab morgen spielst du richtige Matches.</p>`,
      merke: [
        'Aufwärmen, Routine, Ehrlichkeit.',
        'Der Test misst deinen Stand – er bewertet nicht dich.',
        'Vergleiche mit Tag 25: Was hat sich verändert?'
      ]
    },
    aufwaermen: `10 Minuten: 3 Minuten T20, 3 Minuten T19/T18 im Wechsel, 4 Minuten Doppel-Rotation über D20, D16, D10 und D8.`,
    drills: [
      {
        id: 't36-d1', titel: 'Meilenstein Scoring',
        wie: `<p>10 Aufnahmen (30 Darts) auf die T20. Bei Blockade darfst du auf T19 oder T18 umschalten. Zähle alle Punkte. Meilenstein der Stufe: mindestens 480 Punkte.</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte nach 10 Aufnahmen' },
        ziel: { leicht: 430, normal: 480, schwer: 540 },
        tipp: `Wenn die ersten Aufnahmen schwach sind, nicht schneller werden – Testnervosität zeigt sich fast immer als zu hohes Tempo.`
      },
      {
        id: 't36-d2', titel: 'Meilenstein Finish',
        wie: `<p>Lass dir 10 zufällige Reste zwischen 41 und 80 geben. Pro Rest eine Aufnahme (3 Darts) mit Double-Out. Meilenstein der Stufe: mindestens 4 Checks.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Reste (von 10)' },
        ziel: { leicht: 3, normal: 4, schwer: 6 },
        tipp: `Wenn dir bei einem Rest der Weg nicht sofort einfällt, nimm dir die Zeit – ein überlegter Weg ist besser als ein hektischer Dart auf irgendetwas.`
      }
    ],
    challenge: {
      id: 't36-c', titel: 'Stufe-3-Leg: 301 auf Zeit',
      wie: `<p>Spiele 3 Legs 301 mit Double-Out. Trage die Darts deines besten Legs ein. Hier fließt alles zusammen: Scoring, Setup, Finish.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besten Leg 301' },
      medaillen: { bronze: 27, silber: 21, gold: 17 }
    },
    reflexion: 'Was ist im Vergleich zu Tag 25 am deutlichsten besser geworden – und was nimmst du dir für Stufe 4 vor?',
    test: true
  }
];

// ---------------------------------------------------------------------------
// Stufe 4 – Matchpraxis (Tage 37–48)
// ---------------------------------------------------------------------------
const s4 = [
  {
    tag: 37, stufe: 4, titel: 'Checkouts mit Plan B', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Willkommen in Stufe 4! Du kennst jetzt die Standardwege bis 100. Doch im Match läuft selten alles nach Plan: Der erste Dart landet in der Single statt im Triple, in der Nachbarzahl oder knapp außen am Doppel vorbei. Der Unterschied zwischen einem guten und einem sehr guten Spieler liegt darin, was <b>nach</b> diesem Fehlwurf passiert. Wer stockt, rechnet und hadert, verliert Rhythmus. Wer einen <b>Plan B</b> parat hat, wirft einfach weiter.</p>
<p>Ein Plan B ist der fertige Weg für den Rest, der nach dem häufigsten Fehlwurf übrig bleibt. Die häufigsten Fehlwürfe sind:</p>
<ul>
<li><b>Single statt Triple.</b> 100 = T20 D20. Fällt nur die Single 20, bleiben 80 = T20 D10 (oder T16 D16). 92 = T20 D16, nach Single 20 bleiben 72 = T16 D12. 81 = T19 D12, nach Single 19 bleiben 62 = T10 D16. 94 = T18 D20, nach Single 18 bleiben 76 = T20 D8.</li>
<li><b>Nachbarzahl.</b> 100 mit T20 versucht, aber Single 5 getroffen: Es bleiben 95 = T19 D19 – immer noch zwei Darts, immer noch ein Finish.</li>
<li><b>Single neben dem Doppel.</b> Auf D20 geworfen, Single 20 getroffen: 20 = D10. Auf D16, Single 16 getroffen: 16 = D8. Auf D18, Single 18 getroffen: 18 = D9. Gute Doppel lassen sich halbieren.</li>
</ul>
<p>Daraus ergibt sich eine Denkweise, die du ab heute vor jedem Finish anwendest: <b>Plan A und Plan B, bevor der erste Dart fliegt.</b> Beispiel 87: Plan A ist T17 D18. Fällt nur die Single 17, bleiben 70 – Plan B ist T10 D20 oder T18 D8. Du gehst ans Board und kennst beide Wege. Nach dem ersten Dart musst du nicht mehr rechnen, nur noch werfen.</p>
<p>Manchmal ist der Plan B sogar der Grund, einen anderen Plan A zu wählen. Bei 97 ist T19 D20 klassisch: Nach Single 19 bleiben 78 = T18 D12. Ein Weg über die T17 geht bei 97 nicht: Es blieben 46, und eine D23 gibt es nicht. Genau solche Rechnungen erledigst du im Training, damit du sie im Match nicht machen musst.</p>
<p>Profis wirken am Board oft so ruhig, weil diese Rechenarbeit bei ihnen automatisiert ist. Genau das baust du jetzt auf.</p>`,
      merke: [
        'Vor jedem Finish: Plan A und Plan B.',
        'Häufigster Fehlwurf: Single statt Triple – kenne den Rest.',
        'Rechnen im Training, werfen im Match.'
      ]
    },
    aufwaermen: `5 Minuten Scoring auf die T20, danach je 5 Darts auf D20, D16, D12 und D10.`,
    drills: [
      {
        id: 't37-d1', titel: 'Plan-B-Karten',
        wie: `<p>Schreibe die Reste 80, 81, 84, 87, 92, 94, 96, 97, 98 und 100 auf Zettel. Zieh einen Zettel, sag Plan A und Plan B laut, und wirf dann <b>den ersten Dart bewusst in die Single</b> der Zahl deines Triples (also z. B. Single 20 bei 100). Mit den zwei restlichen Darts spielst du Plan B. Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Plan-B-Reste (von 10)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: `Wenn du nach dem absichtlichen Single-Wurf zögerst, sitzt Plan B noch nicht – sag ihn vor jedem Versuch laut, bis er ohne Nachdenken kommt.`
      },
      {
        id: 't37-d2', titel: 'Finish-Leiter 61–100 mit drei Darts',
        wie: `<p>Lass dir 15 zufällige Reste zwischen 61 und 100 geben. Pro Rest eine Aufnahme (3 Darts), Plan A und Plan B vorher festlegen. Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Gecheckte Reste (von 15)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: `Wenn du auf dem Plan-B-Rest das Doppel hektisch verfehlst, setz zwischen dem zweiten und dritten Dart bewusst kurz ab – ein Plan B braucht dieselbe Routine wie Plan A.`
      }
    ],
    challenge: {
      id: 't37-c', titel: 'Catch 40 – die Revanche',
      wie: `<p>Spiele Catch 40 wie an Tag 34 (61 bis 100, je 6 Darts, Check mit 2 Darts = 3 Punkte, mit 3 Darts = 2 Punkte, mit 4–6 Darts = 1 Punkt). Diesmal mit festem Plan A und Plan B für jede Zahl. Vergleiche mit deinem Ergebnis von Tag 34.</p>`,
      eingabe: { typ: 'punkte', max: 119, label: 'Catch-40-Punkte' },
      medaillen: { bronze: 28, silber: 40, gold: 55 }
    },
    reflexion: 'Bei welchem Rest hat dir heute ein vorbereiteter Plan B tatsächlich einen Check gerettet?',
    test: false
  },
  {
    tag: 38, stufe: 4, titel: 'Checkouts 101–120', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Mit drei Darts lassen sich alle Reste von 101 bis 120 checken. Gute Nachricht: Für fast alle gibt es ein einfaches Muster, das du einmal verstehen musst und dann nie wieder vergisst.</p>
<p><b>Das T20-Muster:</b> Erster Dart T20, zweiter Dart eine Single, dritter Dart D20 oder D16. Die Single ergibt sich einfach: Rest minus 60 minus Doppel. Beispiele:</p>
<ul>
<li>116 = T20 16 D20 · 117 = T20 17 D20 · 118 = T20 18 D20 · 120 = T20 20 D20</li>
<li>111 = T20 19 D16 · 112 = T20 20 D16 · 105 = T20 13 D16 · 108 = T20 16 D16</li>
<li>113 = T20 13 D20 · 114 = T20 14 D20 · 115 = T20 15 D20 · 110 = T20 10 D20</li>
</ul>
<p>Das Schöne daran: <b>Fällt der erste Dart nur in die Single 20, bleibt ein Rest zwischen 81 und 100</b> – und diese Reste kennst du alle als Zwei-Dart-Finish. 116 → Single 20 → 96 = T20 D18. 112 → Single 20 → 92 = T20 D16. Du hast also immer noch eine echte Chance.</p>
<p><b>Die Ausnahmen, die du kennen musst:</b></p>
<ol>
<li><b>119</b>: Nach Single 20 bliebe 99 – genau die Zahl, die nicht mit zwei Darts geht. Deshalb ist der klassische Weg 119 = T19 T12 D13. Fällt hier nur die Single 19, bleiben 100 = T20 D20.</li>
<li><b>101, 104, 107, 110</b> lassen sich auch über das Bull spielen: 101 = T17 Bull, 104 = T18 Bull, 107 = T19 Bull, 110 = T20 Bull. Das ist spannend, wenn du nur noch zwei Darts hast. Mit drei Darts ist der Weg über eine Single und ein Doppel für die meisten Spieler sicherer, zum Beispiel 107 = T19 10 D20 oder 101 = T20 9 D16.</li>
<li><b>Bei 102, 103, 106 und 109</b> hilft dir ebenfalls das T20-Muster: 102 = T20 10 D16, 103 = T20 11 D16, 106 = T20 14 D16, 109 = T20 9 D20.</li>
</ol>
<p>Hast du für einen Rest über 100 keine drei Darts mehr, spielst du auf einen guten Rest. Mit dem letzten Dart bei 113 stellst du dich zum Beispiel mit T20 auf 53 (13 D20) – oder bei Single 20 auf 93 (T19 D18) – und hast in der nächsten Aufnahme ein klares Finish.</p>`,
      merke: [
        '101–120: T20, Single, Doppel – Single = Rest − 60 − Doppel.',
        'Single 20 statt T20? Dann bleibt ein Zwei-Dart-Finish 81–100.',
        'Ausnahme 119: T19 T12 D13.'
      ]
    },
    aufwaermen: `3 Minuten T20, 2 Minuten T19, dann je 5 Darts auf D20, D16 und D13.`,
    drills: [
      {
        id: 't38-d1', titel: 'Muster-Quiz',
        wie: `<p>Lass dir 15 zufällige Reste zwischen 101 und 120 nennen und sag jeweils innerhalb von fünf Sekunden Plan A und den Rest nach Single 20 (bzw. Single 19 bei 119). Zähle die vollständig richtigen Antworten.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Richtige Antworten (von 15)' },
        ziel: { leicht: 9, normal: 12, schwer: 15 },
        tipp: `Wenn du bei der Single-Zahl hängst, rechne in zwei Schritten: erst minus 60, dann minus 40 – was übrig bleibt, ist die Single für den Weg über D20 (bei 101–120 immer zwischen 1 und 20). Für D16 ziehst du statt 40 eben 32 ab.`
      },
      {
        id: 't38-d2', titel: 'Drei-Dart-Finishes 101–120',
        wie: `<p>Spiele 10 zufällige Reste zwischen 101 und 120. Pro Rest eine Aufnahme (3 Darts). Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Reste (von 10)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: `Wenn der mittlere Single-Dart oft in der Nachbarzahl landet, wirfst du ihn zu nachlässig – er ist genauso wichtig wie das Triple.`
      }
    ],
    challenge: {
      id: 't38-c', titel: 'Zwei-Aufnahmen-Checkout 101–120',
      wie: `<p>Spiele 10 zufällige Reste zwischen 101 und 120. Diesmal hast du pro Rest <b>zwei Aufnahmen (6 Darts)</b>. Zähle die Checks.</p>`,
      eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Reste (von 10)' },
      medaillen: { bronze: 3, silber: 5, gold: 7 }
    },
    reflexion: 'Hast du heute nach einem Single-20-Fehlwurf sofort den neuen Rest gewusst – oder musstest du noch rechnen?',
    test: false
  },
  {
    tag: 39, stufe: 4, titel: 'Die großen Finishes bis 170', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Kaum etwas sorgt am Board für so viel Jubel wie ein großes Finish. Die <b>170</b> ist das höchstmögliche: T20, T20, Bull. Darunter gibt es eine ganze Reihe von Finishes, die du kennen solltest – nicht weil du sie jeden Abend spielst, sondern weil du im richtigen Moment wissen musst, ob ein Check möglich ist und welcher Weg der beste ist.</p>
<p><b>Die Bull-Finishes:</b> 170 = T20 T20 Bull · 167 = T20 T19 Bull · 164 = T20 T18 Bull (oder T19 T19 Bull) · 161 = T20 T17 Bull.</p>
<p><b>Die Doppel-Finishes ab 150:</b> 160 = T20 T20 D20 · 158 = T20 T20 D19 · 157 = T20 T19 D20 · 156 = T20 T20 D18 · 155 = T20 T19 D19 · 154 = T20 T18 D20 · 152 = T20 T20 D16 · 150 = T20 T18 D18.</p>
<p><b>Wichtige Finishes zwischen 121 und 149:</b></p>
<ul>
<li>121 = T20 T11 D14 oder T17 T10 D20 · 124 = T20 T16 D8 · 130 = T20 T20 D5 oder T20 20 Bull</li>
<li>132 = Bull Bull D16 oder T20 T16 D12 · 136 = T20 T20 D8 · 140 = T20 T20 D10 · 141 = T20 T19 D12 · 144 = T20 T20 D12</li>
</ul>
<p>Das Prinzip dahinter: Ab 131 brauchst du <b>zwei Triples</b> oder Bulls; bis 130 reicht ein Triple plus eine Single plus ein Doppel (130 = T20 20 Bull). Der erste Dart ist fast immer die T20, weil du sie am meisten trainierst. Danach gilt: Rest minus 60 – kennst du dafür einen Zwei-Dart-Weg? Dann wirf ihn.</p>
<p>Genauso wichtig ist die Frage, <b>wann</b> du auf ein großes Finish gehst. Steht dein Gegner selbst noch weit über 100, kannst du mit 140 Rest auch erst einmal punkten und dir für die nächste Aufnahme ein sicheres Finish stellen. Steht er dagegen auf einem Doppel, ist jede Aufnahme womöglich deine letzte – dann versuchst du den Check, auch wenn er schwer ist. Diese Abwägung macht aus einem Werfer einen Matchspieler.</p>
<p>Und nicht vergessen: 159, 162, 163, 165, 166, 168 und 169 kannst du nicht checken. Wer dort steht, spielt auf einen guten Rest.</p>`,
      merke: [
        '170 = T20 T20 Bull, 167 = T20 T19 Bull, 164 = T20 T18 Bull, 161 = T20 T17 Bull.',
        'Erster Dart T20, dann: Kenne ich einen Zwei-Dart-Weg für den Rest?',
        'Gegner auf Doppel? Dann ist jede Aufnahme ein Check-Versuch.'
      ]
    },
    aufwaermen: `5 Minuten T20, dann 2 Minuten Bull und je 5 Darts auf D20 und D16.`,
    drills: [
      {
        id: 't39-d1', titel: 'Rest nach dem ersten Triple',
        wie: `<p>Lass dir 15 zufällige checkbare Reste zwischen 121 und 170 nennen. Sag für jeden den vollständigen Weg und den Rest nach einem T20-Treffer. Zähle die richtigen Antworten (beide Teile richtig, innerhalb von fünf Sekunden).</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Richtige Antworten (von 15)' },
        ziel: { leicht: 7, normal: 10, schwer: 13 },
        tipp: `Wenn dich die großen Zahlen blockieren, lerne zuerst die Bull-Finishes und die „Doppel-T20“-Familie (136, 140, 144, 152, 156, 160) – das ist schon die halbe Liste.`
      },
      {
        id: 't39-d2', titel: 'Zwei-Aufnahmen-Finishes 121–150',
        wie: `<p>Spiele 10 zufällige Reste zwischen 121 und 150. Du hast pro Rest zwei Aufnahmen (6 Darts). Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 10, label: 'Gecheckte Reste (von 10)' },
        ziel: { leicht: 1, normal: 3, schwer: 5 },
        tipp: `Wenn du nach einer schwachen ersten Aufnahme auf einem toten Rest stehst, hast du nur gepunktet statt gestellt – denke in der ersten Aufnahme schon an den Rest für die zweite.`
      }
    ],
    challenge: {
      id: 't39-c', titel: 'Big-Fish-Versuche',
      wie: `<p>Wirf 10 Versuche auf die 170 (T20, T20, Bull) – im Darts-Jargon der „Big Fish“. Punkte: erstes T20 = 1 Punkt, zweites T20 = 1 Punkt, Single-Bull = 1 Punkt, Bullseye = 2 Punkte, kompletter 170er-Check = 5 Bonuspunkte. Spiele immer alle drei Darts, auch wenn der erste verfehlt.</p>`,
      eingabe: { typ: 'punkte', max: 90, label: 'Big-Fish-Punkte in 10 Versuchen' },
      medaillen: { bronze: 4, silber: 6, gold: 9 }
    },
    reflexion: 'Welches große Finish würdest du im Match am liebsten einmal spielen – und kennst du jetzt den Weg dahin?',
    test: false
  },
  {
    tag: 40, stufe: 4, titel: 'Deine Wurfroutine', fokus: 'mental', minuten: 35,
    lektion: {
      html: `<p>Bis hierhin hast du an Technik und Wissen gearbeitet. Ab jetzt kommt ein Faktor dazu, der im Match oft größer ist als beide: dein Kopf. Das stärkste Werkzeug dagegen kennst du schon: deine <b>feste Routine</b> aus Tag 14 – eine immer gleiche Abfolge von Handgriffen und Gedanken vor jedem Wurf. Heute machst du sie matchfest.</p>
<p>Warum hilft eine Routine? Unter Druck neigt der Kopf dazu, sich in Gedanken zu verlieren: „Wenn ich jetzt verfehle …“, „Der Gegner checkt bestimmt …“. Eine Routine lenkt die Aufmerksamkeit auf etwas, das du <b>kontrollieren</b> kannst. Gleichzeitig signalisiert sie deinem Körper: Dieser Wurf ist wie tausend Würfe im Training. Was du in der Routine tust, ist weniger wichtig als dass du es <b>immer gleich</b> tust.</p>
<p>Ein bewährtes Grundgerüst, das du an dich anpassen kannst:</p>
<ol>
<li><b>Ankommen:</b> Fuß an die gleiche Stelle an der Abwurflinie setzen.</li>
<li><b>Pfeil nehmen:</b> Griff kurz prüfen, immer auf dieselbe Weise.</li>
<li><b>Ziel festlegen:</b> Nicht „die 20“, sondern einen ganz konkreten Punkt, etwa die Mitte des Triple-Felds.</li>
<li><b>Ausatmen:</b> Einmal ruhig ausatmen, Schultern locker.</li>
<li><b>Werfen und nachhalten:</b> Den Arm nach dem Abwurf kurz in Richtung Ziel stehen lassen.</li>
</ol>
<p>Die ganze Routine dauert nur wenige Sekunden. Entscheidend ist, dass sie auch beim dritten Dart und beim Matchdart genauso abläuft. Viele Spieler werden unter Druck schneller („bloß schnell hinter mich bringen“) oder langsamer („diesmal muss es sitzen“). Beides zerstört den Rhythmus, den du in Stufe 1 und 2 aufgebaut hast.</p>
<p>Ein zweiter Baustein ist der <b>Fokus nach außen</b>: Konzentriere dich auf das Ziel, nicht auf deine Armbewegung. Technikgedanken gehören ins Training, nicht in den Wurf. Im Moment des Abwurfs zählt nur der Punkt auf dem Board.</p>
<p>Heute gleichst du deine Routine aus Tag 14 mit diesem Grundgerüst ab, schärfst sie nach und machst sie zur festen Gewohnheit. Wie gehabt gilt: Vor dem ersten Dart läuft die komplette Routine, vor Dart zwei und drei die Kurzform aus Griff, Punkt und Wurf.</p>`,
      merke: [
        'Immer gleich ist wichtiger als perfekt.',
        'Ziel ist ein Punkt, nicht ein Feld.',
        'Technik im Training, Fokus auf das Ziel im Wurf.'
      ]
    },
    aufwaermen: `5 Minuten lockere Würfe auf die 20, dabei die einzelnen Schritte deiner bisherigen (unbewussten) Routine beobachten.`,
    drills: [
      {
        id: 't40-d1', titel: 'Routine überarbeiten und einschleifen',
        wie: `<p>Schreib deine überarbeitete Routine in 3–5 Schritten auf einen Zettel und leg ihn neben das Board. Wirf dann 20 Aufnahmen auf die T20: vor <b>jeder Aufnahme</b> die komplette Routine, vor dem zweiten und dritten Dart die Kurzform. Lies die Schritte anfangs halblaut mit.</p>`,
        eingabe: { typ: 'erledigt', label: 'Routine überarbeitet und 20 Aufnahmen lang angewendet' },
        tipp: `Wenn du die Routine nach ein paar Aufnahmen „vergisst“, ist sie zu lang – streiche einen Schritt, bis sie dir natürlich vorkommt.`
      },
      {
        id: 't40-d2', titel: 'Routine unter Zeitdruck',
        wie: `<p>Wirf 10 Aufnahmen auf dein Lieblingsdoppel, während eine Stoppuhr läuft: Jede Aufnahme muss innerhalb von 30 Sekunden geworfen sein, die Routine bleibt vollständig. Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer auf dem Lieblingsdoppel (von 30 Darts)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: `Wenn du unter Zeitdruck Schritte überspringst, kürze die Pausen zwischen den Schritten – nicht die Schritte selbst.`
      }
    ],
    challenge: {
      id: 't40-c', titel: 'Gleich bleiben über 15 Aufnahmen',
      wie: `<p>Wirf 15 Aufnahmen auf die T20 mit voller Routine. Zähle die Aufnahmen mit 60 oder mehr Punkten. Gelingt es dir, auch in Aufnahme 13, 14 und 15 noch genauso sauber zu werfen wie am Anfang?</p>`,
      eingabe: { typ: 'treffer', von: 15, label: 'Aufnahmen mit 60+ (von 15)' },
      medaillen: { bronze: 6, silber: 8, gold: 10 }
    },
    reflexion: 'Welcher Schritt deiner Routine gibt dir am meisten Ruhe – und welcher fühlt sich noch fremd an?',
    test: false
  },
  {
    tag: 41, stufe: 4, titel: 'Druck-Training: Muss-Treffer', fokus: 'doppel', minuten: 40,
    lektion: {
      html: `<p>Im Training triffst du dein Doppel – im Match plötzlich nicht mehr. Das kennen fast alle Darts-Spieler. Der Grund ist selten die Technik, sondern die <b>Bedeutung</b> des Wurfs. Im Training hat ein verfehlter Dart keine Folgen. Im Match kostet er vielleicht das Leg. Dein Körper reagiert darauf: Die Muskulatur spannt sich an, der Atem wird flacher, der Wurf wird kürzer oder hektischer.</p>
<p>Die gute Nachricht: Man kann sich an Druck <b>gewöhnen</b>. Dafür musst du im Training Situationen schaffen, in denen ein Fehlwurf spürbare Konsequenzen hat. Das klingt banal, wirkt aber: Wer regelmäßig unter selbst gemachtem Druck wirft, bleibt im Ernstfall ruhiger.</p>
<p>Bewährte Druckmittel für das Solo-Training:</p>
<ul>
<li><b>Strafen:</b> Jeder verfehlte Muss-Treffer kostet eine kleine Strafe, z. B. 10 Kniebeugen oder du musst die Übung von vorn beginnen.</li>
<li><b>Konten:</b> Du startest mit einem Punktekonto, Treffer bringen Punkte, Fehlwürfe kosten Punkte. Ein leeres Konto beendet die Übung.</li>
<li><b>Serien:</b> Eine Übung gilt erst als bestanden, wenn du mehrere Treffer in Folge schaffst. Je länger die Serie, desto größer der Druck vor dem nächsten Wurf.</li>
<li><b>Zuschauer:</b> Lass jemanden zusehen oder nimm dich mit dem Handy auf. Schon das verändert dein Gefühl am Board.</li>
</ul>
<p>Wichtig: Druck-Training ersetzt kein normales Training, es ergänzt es. Wer nur unter Druck trainiert, verliert Spaß und Lockerheit. Ein Block von 15 bis 20 Minuten pro Einheit reicht.</p>
<p>Und noch etwas: Beobachte dich heute genau. Wirst du bei Muss-Treffern schneller oder langsamer? Hältst du die Luft an? Ziehst du die Schultern hoch? Was du heute bemerkst, ist das Material für die nächsten Tage – denn dort lernst du, mit Atmung und Reset-Routine gegenzusteuern. Deine Routine von gestern ist dabei dein Anker: Gerade beim Muss-Treffer spielst du sie vollständig durch.</p>`,
      merke: [
        'Druck lässt sich trainieren – mit spürbaren Konsequenzen.',
        'Beim Muss-Treffer: volle Routine, gleiches Tempo.',
        'Druck-Blöcke kurz halten, Spaß behalten.'
      ]
    },
    aufwaermen: `Je 10 Darts auf D20, D16 und D8 ohne Druck, nur zum Einwerfen.`,
    drills: [
      {
        id: 't41-d1', titel: 'Drei in Folge',
        wie: `<p>Wähle dein Lieblingsdoppel. Du musst es in drei <b>aufeinanderfolgenden</b> Aufnahmen jeweils mindestens einmal treffen. Verfehlst du in einer Aufnahme alle drei Darts, beginnt die Serie von vorn – und du machst 10 Kniebeugen (oder eine andere kleine Strafe deiner Wahl). Sobald du triffst, ist die Aufnahme beendet; gezählt werden nur geworfene Darts. Wie viele Darts brauchst du, bis die Serie steht? Brich nach 90 Darts ab und trage dann 90 ein.</p>`,
        eingabe: { typ: 'darts', label: 'Darts bis zur Dreierserie (max. 90)' },
        ziel: { leicht: 60, normal: 40, schwer: 25 },
        tipp: `Wenn du in der dritten Aufnahme plötzlich verkrampfst, hältst du wahrscheinlich die Luft an – atme vor jedem Dart hörbar aus.`
      },
      {
        id: 't41-d2', titel: 'Doppel-Konto',
        wie: `<p>Du startest mit 50 Punkten. Wirf 20 Aufnahmen auf wechselnde Doppel (D20, D16, D10, D8 im Kreis). Triffst du das Doppel in einer Aufnahme, bekommst du seinen Wert gutgeschrieben (z. B. D16 = +32) und die Aufnahme ist beendet. Verfehlst du alle drei Darts, wird der Wert abgezogen. Fällt das Konto auf 0 oder darunter, ist die Übung vorbei – trag dann 0 ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Kontostand nach 20 Aufnahmen (0, wenn das Konto leer war)' },
        ziel: { leicht: 60, normal: 110, schwer: 180 },
        tipp: `Wenn das Konto nach zwei Fehlaufnahmen bedrohlich schrumpft und du schneller wirst, mach eine bewusste Pause von zehn Sekunden vor der nächsten Aufnahme.`
      }
    ],
    challenge: {
      id: 't41-c', titel: 'Muss-Treffer-Leiter',
      wie: `<p>Spiele die Doppel D1 bis D20 der Reihe nach, pro Doppel nur <b>eine Aufnahme</b> (3 Darts). Triffst du, geht es zum nächsten Doppel. Verfehlst du, ist die Leiter zu Ende. Du hast 3 Versuche, der beste zählt. Trage die Anzahl der getroffenen Doppel in Folge ein.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Doppel in Folge (bester von 3 Versuchen)' },
      medaillen: { bronze: 2, silber: 4, gold: 6 }
    },
    reflexion: 'Was verändert sich bei dir körperlich, wenn ein Wurf plötzlich „zählt“ – Tempo, Atmung, Griff oder Blick?',
    test: false
  },
  {
    tag: 42, stufe: 4, titel: 'Halve-It: jede Runde zählt', fokus: 'scoring', minuten: 35,
    lektion: {
      html: `<p>Halve-It ist eines der bekanntesten Trainings- und Kneipenspiele überhaupt – und gleichzeitig ein hervorragendes Druck-Training. Das Prinzip: Du spielst mehrere Runden auf vorgegebene Ziele. Triffst du in einer Runde dein Ziel, bekommst du die Punkte. Triffst du es mit keinem der drei Darts, wird dein bisheriger Punktestand <b>halbiert</b>. Darum heißt es Halve-It.</p>
<p>Halve-It gibt es in vielen Varianten. In diesem Kurs spielst du diese Reihenfolge:</p>
<ol>
<li>20</li>
<li>19</li>
<li>Ein beliebiges Doppel</li>
<li>18</li>
<li>Ein beliebiges Triple</li>
<li>17</li>
<li>Bull (Single-Bull 25 oder Bullseye 50)</li>
</ol>
<p>Pro Runde hast du drei Darts. Bei den Zahlen-Runden zählen Single, Double und Triple der Zahl mit ihrem jeweiligen Wert. In der Doppel-Runde zählt jedes getroffene Doppel mit seinem Wert, in der Triple-Runde jedes getroffene Triple. Du startest mit 40 Punkten, damit eine frühe Halbierung nicht gleich alles auslöscht. Halbierte Werte werden abgerundet.</p>
<p>Warum ist das Spiel so wertvoll?</p>
<ul>
<li><b>Jede Runde hat Gewicht.</b> Ein hoher Stand nach vier Runden kann durch eine einzige Nullrunde halbiert werden. Genau dieses Gefühl – „Ich darf jetzt nicht verfehlen“ – erzeugt echten Druck.</li>
<li><b>Es zwingt zu Zielwechseln.</b> Wie im Match musst du dich ständig auf neue Ziele einstellen.</li>
<li><b>Es belohnt kluge Entscheidungen.</b> In der Doppel- und Triple-Runde darfst du dein Ziel frei wählen. Wirf auf das Doppel oder Triple, das du am sichersten triffst, nicht auf das wertvollste.</li>
</ul>
<p>Ein taktischer Hinweis: Hast du in einer Runde schon einen Treffer, kannst du mit den restlichen Darts freier werfen – die Halbierung ist abgewendet. Genau dieses Umschalten zwischen „sichern“ und „angreifen“ brauchst du später auch im Match.</p>`,
      merke: [
        'Eine Nullrunde halbiert alles – sichere erst, dann greif an.',
        'Freie Wahl? Nimm das Ziel, das du am sichersten triffst.',
        'Jeder Zielwechsel braucht einen neuen Blick.'
      ]
    },
    aufwaermen: `Je 1 Minute auf 20, 19, 18 und 17, dann 1 Minute Bull.`,
    drills: [
      {
        id: 't42-d1', titel: 'Sicher-Treffer auf wechselnde Zahlen',
        wie: `<p>Wirf 10 Runden auf die Zahlen 20, 19, 18 und 17 (je ein Dart pro Zahl, plus ein Dart auf das Bull – also 5 Darts pro Runde). Zähle jeden Pfeil, der im richtigen Segment bzw. im Bull landet.</p>`,
        eingabe: { typ: 'treffer', von: 50, label: 'Treffer im richtigen Segment (von 50 Darts)' },
        ziel: { leicht: 25, normal: 31, schwer: 37 },
        tipp: `Wenn die 17 und 19 oft in die Nachbarn rutschen, bist du seitlich ungenau – ziele auf die Mitte des großen äußeren Single-Felds, dort ist das Segment am breitesten.`
      }
    ],
    challenge: {
      id: 't42-c', titel: 'Halve-It',
      wie: `<p>Spiele zwei komplette Durchgänge Halve-It nach den Regeln der Lektion (Start mit 40 Punkten, Reihenfolge 20, 19, Doppel, 18, Triple, 17, Bull). Trage dein besseres Ergebnis ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Bestes Halve-It-Ergebnis' },
      medaillen: { bronze: 110, silber: 170, gold: 240 }
    },
    reflexion: 'In welcher Runde hattest du am meisten Druck – und wie bist du damit umgegangen?',
    test: false
  },
  {
    tag: 43, stufe: 4, titel: 'Atmung und Puls unter Kontrolle', fokus: 'atmung', minuten: 35,
    lektion: {
      html: `<p>Wenn es eng wird, beschleunigt sich der Puls, die Atmung wird flach und schnell, die Schultern gehen hoch. Das ist eine ganz normale Stressreaktion. Für eine Feinmotorik-Sportart wie Darts ist sie aber ungünstig: Muskelspannung und Zittern machen den Wurf unruhiger. Die Atmung ist der einfachste Hebel, um gegenzusteuern, weil du sie – anders als den Puls – direkt beeinflussen kannst.</p>
<p>Drei Techniken, die sich bewährt haben:</p>
<ul>
<li><b>Ausatmen vor dem Wurf.</b> Atme vor dem Abwurf ruhig ein und lass die Luft langsam ausströmen. Viele Spieler werfen am Ende der Ausatmung oder in der kurzen Pause danach. Wichtig ist, nicht die Luft anzuhalten, während du lange zielst.</li>
<li><b>Lange Ausatmung zwischen den Aufnahmen.</b> Auf dem Weg zum Board oder beim Pfeileziehen: vier Sekunden einatmen, sechs bis acht Sekunden ausatmen. Eine längere Ausatmung wirkt beruhigend.</li>
<li><b>Box-Atmung in Pausen.</b> Vier Sekunden ein, vier halten, vier aus, vier halten – zwei bis drei Durchgänge. Gut geeignet vor einem Match oder in einer Pause zwischen Legs.</li>
</ul>
<p>Heute trainierst du zusätzlich mit <b>erhöhtem Puls</b>. Das ist ein Trick, um die körperliche Seite von Matchdruck zu simulieren: Mit ein paar Kniebeugen oder Hampelmännern bringst du deinen Puls nach oben und wirfst dann sofort auf Doppel. Du wirst merken, wie viel schwerer es ist – und wie sehr dir eine bewusste Ausatmung hilft, wieder ruhig zu werden. Mach die Übungen nur in einem Umfang, der für dich körperlich unbedenklich ist.</p>
<p>Atmung ist kein Zaubertrick, der jeden Wurf rettet. Aber sie ist ein verlässlicher Anker, den du überallhin mitnimmst: in die Liga, ins Turnier, in den entscheidenden Matchdart. Bau sie als festen Schritt in deine Routine von Tag 40 ein.</p>`,
      merke: [
        'Nicht die Luft anhalten – nach dem Ausatmen werfen.',
        'Lange Ausatmung beruhigt.',
        'Atmung ist ein fester Schritt der Routine.'
      ]
    },
    aufwaermen: `2 Minuten Box-Atmung (4-4-4-4) im Stehen, dann 3 Minuten lockere Würfe auf die 20.`,
    drills: [
      {
        id: 't43-d1', titel: 'Doppel im Ruhepuls',
        wie: `<p>Wirf 10 Aufnahmen auf dein Lieblingsdoppel mit vollständiger Routine und bewusster Ausatmung vor jedem Dart. Zähle die Treffer. Das ist dein Vergleichswert.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer in Ruhe (von 30 Darts)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: `Wenn du beim Ausatmen den Arm mitbewegst, atme etwas früher aus – der Wurf beginnt erst, wenn die Ausatmung zur Ruhe kommt.`
      },
      {
        id: 't43-d2', titel: 'Doppel mit erhöhtem Puls',
        wie: `<p>Mach vor jeder Aufnahme 10 Kniebeugen oder 15 Hampelmänner, geh direkt an die Linie, nimm zwei lange Ausatmungen und wirf dann auf dein Lieblingsdoppel. 10 Aufnahmen. Zähle die Treffer und vergleiche mit dem Ruhewert.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer mit erhöhtem Puls (von 30 Darts)' },
        ziel: { leicht: 4, normal: 6, schwer: 9 },
        tipp: `Wenn du nach der Belastung sofort losfeuerst, gibst du der Atmung keine Chance – die zwei langen Ausatmungen sind Pflicht, auch wenn es sich zäh anfühlt.`
      }
    ],
    challenge: {
      id: 't43-c', titel: 'Puls-Leg',
      wie: `<p>Spiele ein Leg 301 mit Double-Out. Vor jeder Aufnahme, in der du auf ein Doppel werfen kannst, machst du 10 Kniebeugen und zwei lange Ausatmungen. Trage die Anzahl der benötigten Darts ein. Spiele 2 Legs, das bessere zählt.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besseren Leg 301' },
      medaillen: { bronze: 27, silber: 21, gold: 17 }
    },
    reflexion: 'Wie groß war der Unterschied zwischen Ruhe- und Pulswert – und hat die Ausatmung spürbar geholfen?',
    test: false
  },
  {
    tag: 44, stufe: 4, titel: 'Shanghai: Präzision über das ganze Board', fokus: 'zielen', minuten: 40,
    lektion: {
      html: `<p>Im 501 wirfst du die meiste Zeit auf T20, T19 und dein Lieblingsdoppel. Doch Finishes verlangen auch andere Ziele: die T17 bei 91, die T14 bei 74, die D7 nach einem Fehlwurf. Wer nur die 20 kennt, gerät bei ungewohnten Zielen ins Wanken. <b>Shanghai</b> ist das klassische Spiel, um das ganze Board zu trainieren.</p>
<p>Die Regeln:</p>
<ul>
<li>Du spielst die Zahlen 1 bis 20 der Reihe nach, pro Zahl eine Aufnahme mit drei Darts.</li>
<li>Gezählt wird nur die Zahl der jeweiligen Runde: Single = einfacher Wert, Double = doppelter, Triple = dreifacher Wert. In Runde 7 bringt eine T7 also 21 Punkte.</li>
<li>Triffst du in einer Runde Single, Double <b>und</b> Triple der Zahl, ist das ein <b>Shanghai</b>. In der Wettkampfversion gegen einen Gegner gewinnt ein Shanghai das Spiel sofort. Im Solo-Training dieses Kurses gibt es dafür 100 Bonuspunkte.</li>
</ul>
<p>Was du dabei lernst:</p>
<ol>
<li><b>Jedes Segment hat seinen eigenen Winkel.</b> Die 3 und die 17 unten verlangen eine andere Flugbahn als die 20 oben. Bei der 6 und der 11 an der Seite verlaufen Doppel- und Triplefeld fast senkrecht: Seitliche Fehler kosten dort das Feld, Höhenfehler führen ins Nachbarsegment.</li>
<li><b>Zielwechsel nach jeder Aufnahme.</b> Wie im Match musst du ständig umschalten, ohne Einwerfphase.</li>
<li><b>Risiko und Sicherheit.</b> Wer immer auf das Triple wirft, punktet höher, riskiert aber Fehlwürfe in die Nachbarn. Wer auf die Single geht, sammelt sicher. Probier heute beides und vergleiche.</li>
</ol>
<p>Viele Spieler empfinden eine Board-Seite als ungewohnter als die andere – welche, hängt von Wurfhand, Stand und Armführung ab (bei Linkshändern oft gespiegelt zu Rechtshändern). Notiere dir, welche Zahlen dir schwerfallen – das sind wertvolle Zusatzziele für dein späteres Training.</p>`,
      merke: [
        'Jedes Segment hat seinen eigenen Winkel.',
        'An den Seiten: seitlich genau fürs Feld, in der Höhe genau fürs Segment.',
        'Notiere deine schwächsten Zahlen.'
      ]
    },
    aufwaermen: `Einmal Around the Clock (1–20) auf die Singles, locker und ohne Zeitdruck.`,
    drills: [
      {
        id: 't44-d1', titel: 'Triple-Rundgang',
        wie: `<p>Wirf je einen Dart auf die Triples von 1 bis 20 (20 Darts) und dann noch einmal von 20 zurück bis 1 (20 Darts). Zähle alle Pfeile im richtigen Segment (Single, Double oder Triple zählen).</p>`,
        eingabe: { typ: 'treffer', von: 40, label: 'Pfeile im richtigen Segment (von 40 Darts)' },
        ziel: { leicht: 20, normal: 25, schwer: 30 },
        tipp: `Wenn Pfeile bei den seitlichen Zahlen (6, 11) ständig ins Nachbarsegment rutschen, stimmt die Höhe nicht – das Segment ist dort nur ein schmaler Keil, ziele bewusst auf seine Mitte.`
      }
    ],
    challenge: {
      id: 't44-c', titel: 'Shanghai 1–20',
      wie: `<p>Spiele eine komplette Runde Shanghai von 1 bis 20 nach den Regeln der Lektion. Ein Shanghai bringt 100 Bonuspunkte. Trage deine Gesamtpunkte ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Shanghai-Punkte (1–20)' },
      medaillen: { bronze: 380, silber: 480, gold: 580 }
    },
    reflexion: 'Welche drei Zahlen waren heute deine schwächsten – und kommen sie in deinen Finish-Wegen vor?',
    test: false
  },
  {
    tag: 45, stufe: 4, titel: 'Umgang mit Fehlern: die Reset-Routine', fokus: 'mental', minuten: 35,
    lektion: {
      html: `<p>Jeder Spieler wirft schlechte Aufnahmen. Auch auf höchstem Niveau gehen Doppel daneben, landen Pfeile in der 1 oder 5, verpasst man ein sicher geglaubtes Leg. Der Unterschied liegt nicht darin, ob Fehler passieren, sondern <b>wie schnell du sie hinter dir lässt</b>.</p>
<p>Typische Fehler-Spiralen im Darts:</p>
<ul>
<li><b>Hadern:</b> Du denkst beim nächsten Dart noch an den letzten. Die Aufmerksamkeit ist geteilt, der Wurf wird ungenau.</li>
<li><b>Korrigieren:</b> Nach einem tiefen Pfeil zielst du beim nächsten bewusst höher – und produzierst den nächsten Fehler in die andere Richtung.</li>
<li><b>Hektik:</b> Du willst den Fehler sofort „wiedergutmachen“ und wirfst schneller als sonst.</li>
<li><b>Ergebnis-Denken:</b> „Wenn ich das jetzt nicht treffe, ist das Leg weg.“ Der Kopf ist bei der Folge, nicht beim Wurf.</li>
</ul>
<p>Die Gegenstrategie ist eine kurze <b>Reset-Routine</b>, die du nach einem Fehler bewusst einsetzt. Ein bewährtes Muster in drei Schritten:</p>
<ol>
<li><b>Erkennen:</b> Kurz und sachlich benennen, was passiert ist („tief links“), ohne Bewertung wie „schon wieder“.</li>
<li><b>Abhaken:</b> Eine kleine körperliche Geste, die den Fehler beendet – etwa die Hand kurz ausschütteln oder einmal tief ausatmen.</li>
<li><b>Neu starten:</b> Deine normale Wurfroutine von Tag 40, ab dem ersten Schritt.</li>
</ol>
<p>Ein Gedanke, der vielen Spielern hilft: Konzentriere dich auf <b>Prozessziele</b> statt auf Ergebnisziele. „Ich werfe diesen Dart mit voller Routine“ kannst du immer erreichen. „Ich muss diesen Dart treffen“ liegt nicht vollständig in deiner Hand. Wer sich auf den Prozess konzentriert, wirft freier – und trifft dadurch häufiger.</p>
<p>Und schließlich: Ein schlechtes Leg sagt nichts über das nächste. Jedes Leg beginnt bei 501, für dich und für deinen Gegner.</p>`,
      merke: [
        'Erkennen – abhaken – neu starten.',
        'Prozessziel statt Ergebnisziel.',
        'Jedes Leg beginnt bei 501.'
      ]
    },
    aufwaermen: `5 Minuten T20 mit voller Routine. Nach jeder schwachen Aufnahme die Reset-Geste bewusst ausprobieren.`,
    drills: [
      {
        id: 't45-d1', titel: 'Reset-Geste einüben',
        wie: `<p>Wirf 20 Aufnahmen auf die T20. Nach jeder Aufnahme unter 41 Punkten führst du deine Reset-Routine komplett durch (erkennen, abhaken, neu starten). Notiere, ob die nächste Aufnahme 41 oder mehr bringt.</p>`,
        eingabe: { typ: 'erledigt', label: 'Reset-Routine 20 Aufnahmen lang angewendet' },
        tipp: `Wenn die Reset-Geste sich albern anfühlt, mach sie kleiner – aber lass sie nicht weg. Sie soll zur automatischen Reaktion werden.`
      },
      {
        id: 't45-d2', titel: 'Kein Korrektur-Chaos',
        wie: `<p>Wirf 30 Darts auf die T20 mit einer Regel: Du darfst deinen Zielpunkt nur nach einer kompletten Aufnahme ändern, nie nach einem einzelnen Dart. Zähle die Pfeile im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Pfeile im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 19, normal: 22, schwer: 25 },
        tipp: `Wenn du dich doch beim Korrigieren nach einem Dart ertappst, sag dir „gleicher Punkt“ als Schlüsselwort vor dem nächsten Wurf.`
      }
    ],
    challenge: {
      id: 't45-c', titel: 'Fehlstart-Leg',
      wie: `<p>Spiele ein Leg 501, bei dem deine <b>erste Aufnahme nicht zählt</b> – du startest also in Aufnahme 2 noch bei 501, als hättest du einen Totalausfall gehabt. Die drei Darts der ersten Aufnahme zählen trotzdem zur Darts-Zahl. Trage die gesamten Darts ein. Spiele 2 Legs, das bessere zählt.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besseren Fehlstart-Leg (inkl. der 3 Fehlstart-Darts)' },
      medaillen: { bronze: 36, silber: 32, gold: 28 }
    },
    reflexion: 'Welcher Gedanke kommt dir nach einem Fehler typischerweise als Erstes – und was setzt du ihm ab heute entgegen?',
    test: false
  },
  {
    tag: 46, stufe: 4, titel: '501-Matchsimulation gegen das Ziel-Average', fokus: 'match', minuten: 50,
    lektion: {
      html: `<p>Heute spielst du dein erstes richtiges Match – gegen einen Gegner, der nie müde wird und nie einen schlechten Tag hat: den <b>Geist</b>. Der Geist ist ein gedachter Spieler mit einem festen Tempo. In diesem Kurs checkt er jedes Leg nach genau <b>27 Darts</b>, also in seiner neunten Aufnahme. Das entspricht einem soliden Leg auf dem Niveau von Stufe 4.</p>
<p>So funktioniert das Match:</p>
<ul>
<li>Du spielst 501 mit Double-Out und beginnst jedes Leg.</li>
<li>Checkst du spätestens in deiner <b>neunten Aufnahme</b>, gewinnst du das Leg (du wirfst vor dem Geist).</li>
<li>Brauchst du länger, gewinnt der Geist.</li>
<li>Gespielt werden fünf Legs. Du zählst, wie viele du gewinnst. Spiel jedes Leg zu Ende, auch wenn der Geist es schon gewonnen hat – so bekommst du einen sauberen Average.</li>
</ul>
<p>Der Geist hilft dir, das zu trainieren, was im Training sonst fehlt: einen <b>Gegner mit Tempo</b>. Ab der siebten Aufnahme weißt du, dass er bald checkt. Steht er „auf dem Doppel“, zählt jede deiner Aufnahmen. Genau dieses Gefühl kennst du aus Liga- und Turnierspielen.</p>
<p>Zusätzlich berechnest du heute zum ersten Mal deinen <b>3-Dart-Average</b> über ein komplettes Match: alle erzielten Punkte geteilt durch alle geworfenen Darts, mal drei. Dabei zählen alle Legs, gewonnene wie verlorene. Ein Beispiel: Du hast in fünf Legs insgesamt 2.200 Punkte mit 120 Darts erzielt. Dann ist dein Average 2.200 : 120 × 3 = 55.</p>
<p>Taktische Hinweise für heute:</p>
<ol>
<li><b>Punkte bis 170 sauber, dann stellen.</b> Nutze alles aus Stufe 3: Bogey-Zahlen meiden, auf dein Lieblingsdoppel stellen.</li>
<li><b>Wenn der Geist nah ist, angreifen.</b> In Aufnahme 8 und 9 versuchst du jedes mögliche Finish.</li>
<li><b>Routine bei jedem Dart.</b> Das Match ist der Ernstfall für alles, was du an den Tagen 40, 43 und 45 geübt hast.</li>
</ol>
<p>Der Geist ist streng, aber fair. Wenn du mehr als die Hälfte der Legs gewinnst, spielst du auf dem Niveau dieser Stufe.</p>`,
      merke: [
        'Der Geist checkt in Aufnahme 9 – du musst schneller sein.',
        'Average = Punkte : Darts × 3.',
        'Gegner nah am Doppel? Dann ist jede Aufnahme ein Angriff.'
      ]
    },
    aufwaermen: `10 Minuten wie vor einem echten Match: 4 Minuten T20, 2 Minuten T19, 4 Minuten Doppel-Rotation.`,
    drills: [
      {
        id: 't46-d1', titel: 'Dein Match-Average',
        wie: `<p>Notiere während des Matches gegen den Geist (siehe Challenge) nach jeder Aufnahme deine Punkte und am Ende jedes Legs die geworfenen Darts. Berechne danach deinen 3-Dart-Average über alle fünf Legs und trage ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Dein 3-Dart-Average im Match (gerundet)' },
        ziel: { leicht: 48, normal: 55, schwer: 62 },
        tipp: `Wenn dein Average im Match deutlich unter deinem Trainingswert liegt, schau auf die ersten drei Aufnahmen jedes Legs – oft fehlt dort die Konzentration, weil „noch viel Zeit ist“.`
      }
    ],
    challenge: {
      id: 't46-c', titel: 'Fünf Legs gegen den Geist',
      wie: `<p>Spiele fünf Legs 501 (Double-Out) gegen den Geist nach den Regeln der Lektion. Du gewinnst ein Leg, wenn du in höchstens 9 Aufnahmen (27 Darts) checkst. Trage die Anzahl deiner gewonnenen Legs ein.</p>`,
      eingabe: { typ: 'treffer', von: 5, label: 'Gewonnene Legs (von 5)' },
      medaillen: { bronze: 2, silber: 3, gold: 4 }
    },
    reflexion: 'In welcher Phase der Legs hast du gegen den Geist verloren – beim Scoring am Anfang oder auf dem Doppel am Ende?',
    test: false
  },
  {
    tag: 47, stufe: 4, titel: 'Doppel unter Druck: Matchdarts', fokus: 'doppel', minuten: 40,
    lektion: {
      html: `<p>Der Matchdart ist der Moment, über den Darts-Spieler am meisten reden. Ein einziger Pfeil entscheidet, ob du gewinnst oder ob dein Gegner noch eine Chance bekommt. Heute trainierst du genau diese Situation – so oft, bis sie dir vertraut vorkommt.</p>
<p>Was macht den Matchdart so schwer? Nicht das Doppel selbst – es ist genauso groß wie im Training. Schwer macht ihn die <b>Bewertung</b>: Du weißt, dass dieser Pfeil mehr zählt als die anderen. Daraus entstehen typische Fehlerbilder:</p>
<ul>
<li><b>Zu vorsichtig:</b> Der Wurf wird „geführt“, der Pfeil landet zu tief, weil der Arm nicht durchschwingt.</li>
<li><b>Zu schnell:</b> Du willst den Moment hinter dich bringen und überspringst Teile der Routine.</li>
<li><b>Zielwechsel im Kopf:</b> Du denkst an das Doppel „rundherum“ statt an einen Punkt.</li>
</ul>
<p>Was hilft, hast du in dieser Stufe schon gelernt: Routine (Tag 40), Ausatmung (Tag 43), Prozessziel statt Ergebnisziel (Tag 45). Heute kommt noch ein Gedanke dazu: <b>Zielpunkt auf dem Doppel.</b> Viele Spieler zielen auf die Mitte des Doppelfeldes. Manche bevorzugen bewusst den inneren Rand, weil ein Fehlwurf nach innen bei guten Doppeln wie D20 oder D16 in der Single landet und ein halbiertes Doppel lässt (40 → 20, 32 → 16). Probier aus, was dir mehr Sicherheit gibt.</p>
<p>Außerdem lohnt sich ein Blick auf die Frage <b>„Welches Doppel?“</b>. Du hast schon gelernt, dass sich D16, D8 und D20 gut halbieren lassen. Unter Druck ist ein vertrautes Doppel Gold wert. Je öfter du dich in einem Leg auf dein Lieblingsdoppel stellst, desto öfter wirfst du den Matchdart auf ein Feld, das du kennst.</p>
<p>Das Ziel heute ist nicht eine perfekte Quote, sondern <b>Gewöhnung</b>. Jeder simulierte Matchdart macht den echten ein kleines Stück normaler.</p>`,
      merke: [
        'Das Doppel ist im Match nicht kleiner – nur die Bewertung ist größer.',
        'Einen Punkt anvisieren, nicht das ganze Feld.',
        'Vertraute Doppel sind unter Druck Gold wert.'
      ]
    },
    aufwaermen: `Je 10 Darts auf D20, D16 und D10 ohne Druck, mit voller Routine.`,
    drills: [
      {
        id: 't47-d1', titel: 'Ein Dart – ein Match',
        wie: `<p>Wirf 20 einzelne „Matchdarts“. Vor jedem Dart nennst du laut ein Doppel (wechselnd zwischen D20, D16, D10, D8 und deinem Lieblingsdoppel), gehst einen Schritt von der Linie weg, kommst zurück und spielst deine komplette Routine. Pro Doppel nur ein Dart. Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Getroffene Matchdarts (von 20)' },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: `Landen die Pfeile oft knapp zu tief, führst du den Wurf aus Vorsicht – lass den Arm bewusst durchschwingen, als würdest du auf die T20 werfen.`
      }
    ],
    challenge: {
      id: 't47-c', titel: 'Doppel-Parcours',
      wie: `<p>Triff diese fünf Doppel in genau dieser Reihenfolge: D20, D16, D10, D8, D12. Du darfst zum nächsten erst, wenn du das aktuelle getroffen hast. Nach jedem Fehlwurf, der nicht einmal im richtigen Segment landet, machst du 5 Kniebeugen. Zähle die Darts, die du für alle fünf Doppel brauchst.</p>`,
      eingabe: { typ: 'darts', label: 'Darts für alle fünf Doppel' },
      medaillen: { bronze: 30, silber: 22, gold: 16 }
    },
    reflexion: 'Hast du heute einen persönlichen Zielpunkt auf dem Doppel gefunden – Mitte oder eher innen?',
    test: false
  },
  {
    tag: 48, stufe: 4, titel: 'Stufentest: Matchpraxis', fokus: 'test', minuten: 55,
    lektion: {
      html: `<p>Stufe 4 war die Stufe, in der aus dem Werfer ein Matchspieler geworden ist. Du hast gelernt,</p>
<ul>
<li>wie du jedes Finish mit <b>Plan A und Plan B</b> angehst,</li>
<li>wie du die Reste von <b>101 bis 170</b> checkst und wann ein großes Finish sinnvoll ist,</li>
<li>wie dir eine feste <b>Routine</b>, bewusste <b>Atmung</b> und ein <b>Reset</b> nach Fehlern helfen,</li>
<li>wie sich <b>Druck</b> anfühlt – und dass man ihn trainieren kann,</li>
<li>und wie du dich in einem Match gegen einen Gegner mit Tempo behauptest.</li>
</ul>
<p>Heute zeigst du, was davon im Ernstfall hält. Nach dem bekannten Einstufungstest (fünf Darts auf dein Doppel, fünf auf die T20) spielst du drei Legs 501 mit Double-Out. Dabei misst du zwei Dinge, die zusammen den Meilenstein dieser Stufe bilden: die <b>Darts pro Leg</b> und deine <b>Doppelquote</b>.</p>
<p>So berechnest du die Doppelquote: Zähle jeden Dart, den du auf ein Doppel wirfst, mit dem du das Leg hättest gewinnen können (bei 40 Rest also jeder Dart auf die D20, bei Rest 20 jeder auf die D10 usw.). Die Quote ist die Zahl der gecheckten Legs geteilt durch die Zahl dieser Darts, mal 100. Drei Checks bei zwölf Darts auf ein Doppel ergeben 25 %.</p>
<p>Der Meilenstein: drei Legs im Schnitt in höchstens 27 Darts – so schnell wie der Geist aus Tag 46 – und eine Doppelquote von mindestens 25 %. Das entspricht dem Niveau eines soliden Vereinsspielers. Behandle den Test wie ein echtes Match: Aufwärmen, Routine, Fokus auf den Prozess.</p>
<p>Zum Abschluss spielst du Catch 40 ein drittes Mal. Vergleiche mit Tag 34 und Tag 37 – an keiner Zahl siehst du deinen Fortschritt im Finish so deutlich.</p>
<p>Erreichst du den Meilenstein noch nicht, ist das kein Grund zur Sorge. Die Akademie passt deinen Plan an und schiebt gezielte Wiederholungen ein. Erreichst du ihn, wartet ab morgen Stufe 5: Training wie die Profis.</p>`,
      merke: [
        'Doppelquote = Checks : Darts auf ein Doppel × 100.',
        'Behandle den Test wie ein echtes Match.',
        'Vergleiche Catch 40 mit Tag 34 und 37.'
      ]
    },
    aufwaermen: `12 Minuten Matchvorbereitung: 4 Minuten T20, 2 Minuten T19/T18, 4 Minuten Doppel-Rotation, 2 Minuten Box-Atmung.`,
    drills: [
      {
        id: 't48-d1', titel: 'Meilenstein: Darts pro Leg',
        wie: `<p>Spiele drei Legs 501 mit Double-Out. Notiere für jedes Leg die geworfenen Darts und bilde den Durchschnitt (aufgerundet). Meilenstein der Stufe: höchstens 27 Darts im Schnitt.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (3 Legs 501)' },
        ziel: { leicht: 30, normal: 27, schwer: 24 },
        tipp: `Wenn ein Leg früh schiefgeht, nicht das nächste „aufholen“ wollen – jedes Leg ist ein neues Leg mit voller Routine.`
      },
      {
        id: 't48-d2', titel: 'Meilenstein: Doppelquote',
        wie: `<p>Zähle in denselben drei Legs alle Darts, die du auf ein Doppel geworfen hast, mit dem du hättest checken können. Berechne die Quote (Checks : Darts auf Doppel × 100). Meilenstein der Stufe: mindestens 25 %.</p>`,
        eingabe: { typ: 'prozent', label: 'Doppelquote in den drei Legs (%)' },
        ziel: { leicht: 18, normal: 25, schwer: 33 },
        tipp: `Wenn die Quote niedrig ist, obwohl du die Doppel im Training triffst, prüfe, ob du im Leg deine Routine verkürzt – das ist der häufigste Grund.`
      }
    ],
    challenge: {
      id: 't48-c', titel: 'Catch 40 – Stufe 4',
      wie: `<p>Spiele eine komplette Runde Catch 40 (61 bis 100, je 6 Darts, 3/2/1 Punkte) und vergleiche mit Tag 34 und Tag 37.</p>`,
      eingabe: { typ: 'punkte', max: 119, label: 'Catch-40-Punkte' },
      medaillen: { bronze: 32, silber: 45, gold: 60 }
    },
    reflexion: 'Was hat dich in dieser Stufe als Matchspieler am meisten weitergebracht – und wo spürst du noch Druck?',
    test: true
  }
];

// ---------------------------------------------------------------------------
// Stufe 5 – Pro-Routine (Tage 49–60)
// ---------------------------------------------------------------------------
const s5 = [
  {
    tag: 49, stufe: 5, titel: 'Trainieren in Blöcken', fokus: 'scoring', minuten: 60,
    lektion: {
      html: `<p>Willkommen in der letzten Stufe! Du spielst inzwischen Matches mit Plan, kennst deine Finishes und hast Werkzeuge gegen Druck. Was ambitionierte Spieler von guten Hobbyspielern unterscheidet, ist ab jetzt vor allem eines: <b>wie</b> sie trainieren.</p>
<p>Viele Spieler werfen im Training einfach „ein paar Pfeile“ – mal auf die 20, mal ein Leg, mal auf ein Doppel. Das fühlt sich produktiv an, bringt aber wenig. Sportwissenschaftlich spricht man von <b>gezieltem Üben</b>, wenn drei Dinge erfüllt sind: ein klares Ziel für jede Übung, sofortige Rückmeldung (bei Darts: Zahlen) und eine Schwierigkeit knapp oberhalb deines aktuellen Könnens. Genau so ist diese Akademie aufgebaut – und genau so solltest du künftig selbst trainieren.</p>
<p>Das Grundgerüst einer guten Einheit sind <b>Blöcke</b>:</p>
<ol>
<li><b>Aufwärmen</b> (5–10 Minuten): Rhythmus finden, ohne Zählen.</li>
<li><b>Scoring-Block</b> (15–20 Minuten): T20, bei Bedarf T19, mit Statistik (Punkte pro Aufnahme, 100+, 140+).</li>
<li><b>Doppel-Block</b> (15–20 Minuten): feste Doppel-Rotation, Quote mitschreiben.</li>
<li><b>Checkout-Block</b> (10–15 Minuten): Zufallsreste, 121 oder Catch 40.</li>
<li><b>Match-Block</b> (10–20 Minuten): Legs gegen den Geist oder einen Trainingspartner.</li>
</ol>
<p>Warum die Trennung? Weil jeder Block eine eigene Fertigkeit trainiert und eine eigene Zahl liefert. Wenn du nach vier Wochen siehst, dass dein Scoring steigt, deine Doppelquote aber stagniert, weißt du genau, wo du ansetzen musst. Ohne Blöcke verschwimmt alles zu einem Gefühl.</p>
<p>Zwei weitere Grundsätze:</p>
<ul>
<li><b>Qualität vor Menge.</b> 60 konzentrierte Minuten bringen mehr als drei Stunden unkonzentriertes Werfen. Wenn die Konzentration weg ist, beende den Block lieber.</li>
<li><b>Schreib alles auf.</b> Ein Notizbuch oder eine Tabelle mit Datum, Block und Zahl genügt. Diese Zahlen sind die Grundlage für alles, was in den nächsten Tagen kommt.</li>
</ul>
<p>Heute absolvierst du deine erste vollständige Block-Einheit.</p>`,
      merke: [
        'Ziel, Rückmeldung, Schwierigkeit knapp über deinem Niveau.',
        'Jeder Block trainiert eine Fertigkeit und liefert eine Zahl.',
        'Qualität vor Menge – und alles aufschreiben.'
      ]
    },
    aufwaermen: `8 Minuten: 3 Minuten große 20, 3 Minuten T20, 2 Minuten Doppel-Rotation – ohne zu zählen.`,
    drills: [
      {
        id: 't49-d1', titel: 'Scoring-Block: 15 Aufnahmen',
        wie: `<p>Wirf 15 Aufnahmen auf die T20 (Ausweichen auf T19 bei Blockade erlaubt). Notiere jede Aufnahme. Trag am Ende den Durchschnitt pro Aufnahme ein (Summe : 15, gerundet).</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'Punkte pro Aufnahme im Schnitt (15 Aufnahmen)' },
        ziel: { leicht: 58, normal: 65, schwer: 74 },
        tipp: `Wenn die Werte innerhalb des Blocks stark schwanken, fehlt dir ein konstantes Tempo – lass zwischen den Aufnahmen immer gleich viel Zeit verstreichen.`
      },
      {
        id: 't49-d2', titel: 'Doppel-Block: Rotation',
        wie: `<p>Wirf 10 Runden auf die Doppel-Rotation D20, D16, D8 (je ein Dart pro Doppel und Runde = 30 Darts). Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer (von 30 Darts)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: `Wenn die Quote auf D8 deutlich schlechter ist als auf D20, liegt es oft an der Richtung: Die D20 liegt waagerecht (Höhe entscheidet), die D8 fast senkrecht (seitliche Genauigkeit entscheidet) – trainiere beide Fehlerrichtungen bewusst.`
      }
    ],
    challenge: {
      id: 't49-c', titel: 'Block-Zweikampf',
      wie: `<p>Kombiniere zwei Blöcke zu einer Wertung: Punkte aus 10 Aufnahmen auf die T20 plus 25 Punkte für jeden Doppel-Treffer in 30 Darts (Rotation D20, D16, D8). Trage die Gesamtsumme ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Scoring-Punkte + 25 × Doppel-Treffer' },
      medaillen: { bronze: 700, silber: 820, gold: 950 }
    },
    reflexion: 'Welcher Block hat sich heute am produktivsten angefühlt – und welcher am anstrengendsten?',
    test: false
  },
  {
    tag: 50, stufe: 5, titel: 'Scoring-Block mit Statistik', fokus: 'scoring', minuten: 50,
    lektion: {
      html: `<p>Auf Liganiveau reicht es nicht mehr, „gut“ zu scoren. Du willst wissen, <b>wie</b> gut, und vor allem: wie konstant. Deshalb führst du ab heute eine Scoring-Statistik, wie sie auch bei Turnieren erhoben wird.</p>
<p>Die wichtigsten Kennzahlen für deinen Scoring-Block:</p>
<ul>
<li><b>Punkte pro Aufnahme</b> (entspricht dem 3-Dart-Average in diesem Block).</li>
<li><b>100+ Aufnahmen</b>: Wie oft gelingt dir eine 100er-Aufnahme?</li>
<li><b>140+ Aufnahmen</b>: Hier brauchst du mindestens zwei Triples, z. B. T20, T20, 20 = 140.</li>
<li><b>180</b>: Drei Triple 20. Ein schöner Bonus, aber keine Kennzahl, auf die du dein Training ausrichten solltest.</li>
<li><b>Aufnahmen unter 41</b>: Die „Löcher“. Sie kosten dich mehr als eine fehlende 140 – denn jede schwache Aufnahme muss später wieder aufgeholt werden.</li>
</ul>
<p>Der letzte Punkt wird oft unterschätzt. Zwei Spieler mit gleichem Durchschnitt können sehr unterschiedlich spielen: Der eine wirft viele 140er und viele Löcher, der andere kaum Höhepunkte, aber auch fast nie unter 45. Im Match ist der zweite oft unangenehmer, weil er dem Gegner keine Pause gönnt. <b>Konstanz schlägt Spitzen.</b></p>
<p>Wie arbeitest du mit diesen Zahlen? Teile den Scoring-Block in drei gleich lange Abschnitte. Vergleiche die Abschnitte miteinander. Fällt dein dritter Abschnitt deutlich ab, ist deine Konzentration oder Fitness der begrenzende Faktor, nicht die Technik. Sind alle Abschnitte gleich, aber zu niedrig, arbeitest du weiter an Gruppierung und Lage (Tag 26).</p>
<p>Zur Einordnung: Gute Ligaspieler liegen im Training auf die T20 häufig bei 65 bis 80 Punkten pro Aufnahme. Weltklasse-Profis spielen im Turnier Averages um 95 bis über 100 – unter Druck und gegen starke Gegner. Das zeigt, wie viel Luft nach oben in diesem Sport steckt, und es ist ein ehrlicher Maßstab: Der Weg dorthin dauert Jahre intensiven Trainings.</p>`,
      merke: [
        'Konstanz schlägt Spitzen – zähle auch die Löcher unter 41.',
        'Drei Abschnitte vergleichen: Fällt der letzte ab, ist es Kopf oder Fitness.',
        '140 = T20, T20, 20.'
      ]
    },
    aufwaermen: `7 Minuten: 2 Minuten große 20, 5 Minuten T20 ohne Zählen.`,
    drills: [
      {
        id: 't50-d1', titel: '100er-Zähler',
        wie: `<p>Wirf 20 Aufnahmen auf die T20 und führe eine Strichliste: 100+, 140+, 180 und Aufnahmen unter 41. Trag die Zahl deiner 100+-Aufnahmen ein (140er und 180er zählen dabei mit).</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 100+ (von 20)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: `Wenn auf eine 140 oft eine schwache Aufnahme folgt, wirfst du nach dem Erfolgserlebnis zu schnell weiter – gleiche Routine nach jeder Aufnahme, egal wie gut sie war.`
      },
      {
        id: 't50-d2', titel: 'Löcher stopfen',
        wie: `<p>Wirf 20 Aufnahmen auf die T20. Zähle diesmal die Aufnahmen mit <b>45 oder mehr</b> Punkten. Ziel ist nicht die große Aufnahme, sondern keine Ausreißer nach unten.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Aufnahmen mit 45+ (von 20)' },
        ziel: { leicht: 14, normal: 16, schwer: 18 },
        tipp: `Wenn ein einzelner Pfeil die Aufnahme ruiniert (z. B. in der 1 oder 5), prüfe, ob es immer der dritte Dart ist – dann verlierst du am Ende der Aufnahme die Spannung.`
      }
    ],
    challenge: {
      id: 't50-c', titel: '30-Aufnahmen-Block',
      wie: `<p>Wirf 30 Aufnahmen auf die T20 (Ausweichen bei Blockade erlaubt), aufgeteilt in drei Abschnitte à 10 Aufnahmen. Notiere die Punkte je Abschnitt und trage die Gesamtsumme ein. Vergleiche danach die Abschnitte.</p>`,
      eingabe: { typ: 'punkte', max: 5400, label: 'Gesamtpunkte nach 30 Aufnahmen' },
      medaillen: { bronze: 1800, silber: 2000, gold: 2250 }
    },
    reflexion: 'Welcher deiner drei Abschnitte war der schwächste – und was sagt das über dich?',
    test: false
  },
  {
    tag: 51, stufe: 5, titel: 'Doppel-Block: Quote messen und steigern', fokus: 'doppel', minuten: 50,
    lektion: {
      html: `<p>Es gibt eine alte Darts-Weisheit: Scoring bringt dich in Reichweite, Doppel gewinnen Legs. Auf Liganiveau ist das Doppel oft der größte Unterschied zwischen Gewinnern und Verlierern. Ab heute misst du deine Doppelquote systematisch – und zwar so, dass sie aussagekräftig ist.</p>
<p><b>Zwei Arten, die Quote zu messen:</b></p>
<ol>
<li><b>Trainingsquote</b>: Treffer geteilt durch Darts auf Doppel in einer festen Übung, z. B. 60 Darts auf eine Rotation. Gut vergleichbar, weil die Bedingungen immer gleich sind.</li>
<li><b>Checkout-Quote im Spiel</b>: Gecheckte Legs geteilt durch alle Darts, die du auf ein Doppel geworfen hast, mit dem du hättest checken können. Diese Zahl ist realistischer, weil Druck und Wechsel dazukommen.</li>
</ol>
<p>Die Trainingsquote ist meist höher als die Spielquote. Wenn der Abstand sehr groß ist, liegt dein Problem eher im Kopf als im Arm. Wenn beide niedrig sind, brauchst du mehr Doppel-Volumen.</p>
<p><b>Zur Einordnung:</b> Ambitionierte Ligaspieler kommen im Spiel oft auf eine Checkout-Quote von 25 bis 35 %. Top-Profis liegen im Turnier häufig im Bereich um 40 %. Werte darüber sind auch auf höchstem Niveau außergewöhnlich.</p>
<p><b>So steigerst du die Quote:</b></p>
<ul>
<li><b>Konzentrier dich auf wenige Doppel.</b> D20, D16, D8 und D10 decken mit guten Setups einen großen Teil deiner Finishes ab. Lieber vier Doppel sehr gut als zwanzig mittelmäßig.</li>
<li><b>Trainiere Folgen, nicht nur Einzelwürfe.</b> Im Spiel triffst du oft erst die Single und musst dann auf das halbierte Doppel. Die Folge D16 → D8 → D4 sollte dir vertraut sein.</li>
<li><b>Bleib bei deinem Zielpunkt.</b> Nach einem knappen Fehlwurf nicht hektisch korrigieren – deine Gruppe entscheidet, nicht der einzelne Pfeil.</li>
</ul>
<p>Heute bestimmst du deine aktuelle Trainingsquote mit einem festen Test, den du ab sofort einmal pro Woche wiederholen kannst.</p>`,
      merke: [
        'Trainingsquote und Spielquote getrennt messen.',
        'Wenige Doppel sehr gut statt viele mittelmäßig.',
        'Folgen trainieren: D16 → D8 → D4.'
      ]
    },
    aufwaermen: `6 Minuten: je 10 Darts auf D20, D16 und D8, ohne Zählen, voller Fokus auf den Zielpunkt.`,
    drills: [
      {
        id: 't51-d1', titel: 'Quoten-Test 60',
        wie: `<p>Wirf 60 Darts auf die Rotation D20, D16, D8, D10 (immer ein Dart pro Doppel, dann das nächste). Zähle die Treffer und rechne die Quote aus (Treffer : 60 × 100). Trag die Quote ein. Diesen Test wiederholst du künftig wöchentlich.</p>`,
        eingabe: { typ: 'prozent', label: 'Trainingsquote im Quoten-Test (%)' },
        ziel: { leicht: 20, normal: 26, schwer: 33 },
        tipp: `Wenn die Quote im zweiten Teil des Tests deutlich sinkt, lässt deine Konzentration nach – zähle die Treffer halblaut mit, das hält die Aufmerksamkeit hoch.`
      },
      {
        id: 't51-d2', titel: 'Halbierer-Folge',
        wie: `<p>Starte bei 32 Rest. Ziel: auschecken. Triffst du die Single 16, geht es auf D8, nach Single 8 auf D4. Pro Versuch höchstens 3 Darts. 15 Versuche. Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks aus 32 mit max. 3 Darts (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 10 },
        tipp: `Wenn du nach der Single 16 auf der D8 oft daneben liegst, fehlt dir der Blick-Reset – schau bewusst auf die D8, bevor du den Arm hebst.`
      }
    ],
    challenge: {
      id: 't51-c', titel: 'Doppel-Rundgang mit einem Dart',
      wie: `<p>Wirf je einen Dart auf D1 bis D20 und das Bull (21 Darts), dann ein zweites Mal (insgesamt 42 Darts). Kein Nachwerfen – jedes Ziel bekommt genau einen Dart pro Durchgang. Zähle die Treffer (beim Bull zählt wie im Spiel nur das Bullseye).</p>`,
      eingabe: { typ: 'treffer', von: 42, label: 'Treffer (von 42 Darts)' },
      medaillen: { bronze: 7, silber: 10, gold: 14 }
    },
    reflexion: 'Wie groß ist der Abstand zwischen deiner Trainingsquote heute und deiner Spielquote aus dem Stufentest von Tag 48?',
    test: false
  },
  {
    tag: 52, stufe: 5, titel: 'Checkout-Block: Finishes unter Realbedingungen', fokus: 'checkout', minuten: 50,
    lektion: {
      html: `<p>Im Checkout-Block bringst du Wissen und Doppel zusammen. In Stufe 3 und 4 hast du die Wege gelernt. Jetzt geht es darum, sie unter möglichst realistischen Bedingungen abzurufen – mit Zufall, mit wenig Darts und mit Statistik.</p>
<p>Drei Prinzipien für einen guten Checkout-Block:</p>
<ul>
<li><b>Zufällige Reste.</b> Im Spiel suchst du dir deinen Rest nicht aus. Nutze eine App, Würfel oder einen Stapel Zettel mit Zahlen. Wer immer nur 40 und 32 übt, wird von 67 überrascht.</li>
<li><b>Echte Dart-Anzahl.</b> Im Match hast du oft nicht drei Darts für ein Finish, sondern nur noch zwei oder einen, weil du die ersten zum Stellen gebraucht hast. Übe deshalb auch Zwei-Dart- und Ein-Dart-Situationen.</li>
<li><b>Entscheidungen mittrainieren.</b> Bei 2 Darts auf 92 ist T20 D16 der Weg. Bei 1 Dart auf 92 gehst du nicht auf ein Finish, sondern stellst dich: Mit einem Wurf auf die 20 bleiben bei Single 72 (T16 D12), bei T20 32 (D16) – beides gute Reste.</li>
</ul>
<p><b>Ein-Dart-Logik zum Merken:</b> Hast du nur noch einen Dart und keinen Check, wirf so, dass <b>jeder realistische Treffer</b> einen guten Rest lässt. Bei 60 Rest und einem Dart ist die Single 20 ideal: Sie lässt 40. Bei 50 Rest kannst du sogar direkt auf das Bullseye gehen, wenn es dir liegt – oder du nimmst die Single 10 und stehst auf 40.</p>
<p>Für die Statistik zählst du heute in jedem Durchgang zwei Werte: die gecheckten Reste und die Zahl der Darts, die du dabei auf ein Doppel geworfen hast. So bekommst du deine Checkout-Quote im Block. Sie ist der beste Indikator dafür, wie viele Legs du im Match am Ende wirklich gewinnst.</p>
<p>Ein Gedanke zum Schluss: Der Checkout-Block ist der kopflastigste Block. Wenn du merkst, dass du beim Rechnen stockst, gehört das Wege-Quiz (Tage 31, 38, 39) wieder in deine Woche.</p>`,
      merke: [
        'Zufällige Reste, echte Dart-Anzahl.',
        'Ein Dart, kein Check? So werfen, dass jeder Treffer einen guten Rest lässt.',
        'Checkout-Quote = Checks : Darts auf Doppel.'
      ]
    },
    aufwaermen: `5 Minuten Doppel-Rotation, dann 3 Minuten T20/T19 im Wechsel.`,
    drills: [
      {
        id: 't52-d1', titel: 'Checkout-Roulette 41–120',
        wie: `<p>Lass dir 20 zufällige Reste zwischen 41 und 120 geben. Pro Rest eine Aufnahme (3 Darts). Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Gecheckte Reste (von 20)' },
        ziel: { leicht: 5, normal: 7, schwer: 10 },
        tipp: `Wenn du bei Resten über 100 regelmäßig schon am ersten Dart scheiterst, wirfst du die T20 im Finish anders als im Scoring – gleicher Wurf, nur ein anderer Moment.`
      },
      {
        id: 't52-d2', titel: 'Zwei-Dart-Situationen',
        wie: `<p>Lass dir 15 zufällige Reste zwischen 41 und 100 geben (außer 99). Diesmal hast du pro Rest nur <b>zwei Darts</b>. Zähle die Checks.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Checks mit 2 Darts (von 15)' },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: `Wenn du bei zwei Darts zu viel riskierst und ins Aus wirfst, prüfe: Ist bei diesem Rest mit zwei Darts überhaupt ein Doppel-Treffer realistisch, oder stellst du dich besser?`
      }
    ],
    challenge: {
      id: 't52-c', titel: '121 – Pro-Version',
      wie: `<p>Spiele 121 mit 9 Darts pro Zahl (Check ⇒ nächste Zahl, kein Check ⇒ zurück auf 121). Du hast 15 Durchgänge. Trage die höchste Zahl ein, die du erfolgreich gecheckt hast. Hast du 121 nie gecheckt, trag 0 ein.</p>`,
      eingabe: { typ: 'punkte', max: 135, label: 'Höchste gecheckte Zahl (15 Durchgänge)' },
      medaillen: { bronze: 121, silber: 122, gold: 124 }
    },
    reflexion: 'In welchen Situationen hast du dich heute richtig entschieden, nicht auf das Finish zu gehen, sondern zu stellen?',
    test: false
  },
  {
    tag: 53, stufe: 5, titel: 'Deine Statistik lesen', fokus: 'match', minuten: 50,
    lektion: {
      html: `<p>Seit Stufe 3 sammelst du Zahlen. Heute lernst du, sie zu lesen wie ein Trainer. Denn Zahlen sind nur dann wertvoll, wenn sie dir sagen, <b>was du als Nächstes trainieren solltest</b>.</p>
<p>Die vier wichtigsten Match-Kennzahlen:</p>
<ul>
<li><b>3-Dart-Average</b>: Punkte : Darts × 3 über ein ganzes Match. Er fasst Scoring und Finish zusammen.</li>
<li><b>First-9-Average</b>: Durchschnitt pro Aufnahme in den ersten drei Aufnahmen jedes Legs (Punkte der ersten 9 Darts : 3). Er zeigt dein reines Scoring, bevor das Finish beginnt.</li>
<li><b>Checkout-Quote</b>: Checks : Darts auf ein Doppel × 100.</li>
<li><b>Darts pro Leg</b>: Wie viele Darts brauchst du im Schnitt für 501? Auf Liganiveau sind 18 bis 24 Darts ein starker Bereich.</li>
</ul>
<p>Spannend werden die Zahlen erst im <b>Vergleich</b>:</p>
<ol>
<li><b>First-9 deutlich höher als der Gesamt-Average</b> (z. B. 75 zu 60): Dein Scoring ist gut, du verlierst Zeit im Finish oder beim Stellen. Mehr Checkout-Block, Wege-Quiz, Setup-Training.</li>
<li><b>First-9 und Average nahe beieinander, beide niedrig</b>: Das Scoring ist der Engpass. Mehr Scoring-Block, Gruppierung, Umschalten.</li>
<li><b>Gute Trainingsquote, schwache Spielquote</b>: Druck ist der Engpass. Mehr Druck-Training (Tage 41, 47), Routine, Atmung.</li>
<li><b>Starke Schwankungen von Leg zu Leg</b>: Konstanz und Kopf. Reset-Routine (Tag 45), gleichmäßiges Tempo.</li>
</ol>
<p>Ein häufiger Denkfehler: sich nur über den Average zu definieren. Der Average sagt dir, <b>wie gut</b> du warst – aber nicht, <b>warum</b>. Erst die Kombination der Zahlen zeigt dir deinen größten Hebel.</p>
<p>Heute spielst du fünf Legs und erfasst alle vier Kennzahlen. Danach ordnest du dich einem der vier Muster zu. Das Ergebnis brauchst du an Tag 58, wenn du deinen persönlichen Trainingsplan für die Zeit nach dem Kurs erstellst.</p>`,
      merke: [
        'Der Average sagt wie gut – die Kombination sagt warum.',
        'First-9 hoch, Average niedrig: Finish trainieren.',
        'Gute Trainingsquote, schwache Spielquote: Druck trainieren.'
      ]
    },
    aufwaermen: `10 Minuten Matchaufwärmen: 4 Minuten T20, 2 Minuten T19, 4 Minuten Doppel-Rotation.`,
    drills: [
      {
        id: 't53-d1', titel: 'Fünf Legs mit voller Statistik',
        wie: `<p>Spiele 5 Legs 501 mit Double-Out und notiere: Punkte der ersten drei Aufnahmen pro Leg, Darts pro Leg, alle Darts auf ein Doppel, gecheckte Legs. Berechne den First-9-Average (Summe der Punkte aus den ersten 9 Darts aller Legs : 15 Aufnahmen) und trag ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', max: 180, label: 'First-9-Average über 5 Legs' },
        ziel: { leicht: 60, normal: 67, schwer: 75 },
        tipp: `Wenn dein First-9 deutlich unter deinem Trainings-Scoring liegt, startest du die Legs zu nervös oder zu kalt – baue vor jedem Leg eine kurze Atemroutine ein.`
      },
      {
        id: 't53-d2', titel: 'Darts pro Leg',
        wie: `<p>Trag aus denselben 5 Legs die durchschnittliche Zahl der Darts pro Leg ein (aufgerundet).</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (5 Legs 501)' },
        ziel: { leicht: 28, normal: 25, schwer: 22 },
        tipp: `Wenn ein einzelnes Leg den Schnitt stark nach oben zieht, schau, woran es lag – meist ist es eine lange Serie verfehlter Doppel, kein schlechtes Scoring.`
      }
    ],
    challenge: {
      id: 't53-c', titel: 'Checkout-Quote im Match',
      wie: `<p>Berechne aus denselben 5 Legs deine Checkout-Quote: gecheckte Legs : Darts auf ein Doppel × 100. Trag sie ein und ordne dich danach einem der vier Muster aus der Lektion zu.</p>`,
      eingabe: { typ: 'prozent', label: 'Checkout-Quote in 5 Legs (%)' },
      medaillen: { bronze: 22, silber: 30, gold: 40 }
    },
    reflexion: 'Welchem der vier Muster entsprichst du – und was ist damit dein größter Hebel für die nächsten Monate?',
    test: false
  },
  {
    tag: 54, stufe: 5, titel: 'Ausrüstung feintunen', fokus: 'wurf', minuten: 45,
    lektion: {
      html: `<p>Ab einem gewissen Niveau lohnt sich ein genauer Blick auf das Material. Wichtig vorab: <b>Keine Ausrüstung ersetzt Training.</b> Ein neues Set Darts bringt dir keine zehn Punkte Average. Aber ein Setup, das zu deinem Wurf passt, kann dir helfen, konstanter zu werfen. Die vier Stellschrauben:</p>
<ul>
<li><b>Gewicht:</b> Steeldarts werden meist zwischen etwa 18 und 26 Gramm geworfen. Schwerere Darts fliegen tendenziell flacher und reagieren weniger empfindlich auf kleine Unsauberkeiten, verlangen aber mehr Kraft. Leichtere Darts brauchen eine stärker gebogene Flugbahn und einen präzisen, gleichmäßigen Wurf.</li>
<li><b>Barrel (Körper):</b> Ein höherer Wolfram-Anteil ermöglicht bei gleichem Gewicht ein schlankeres Barrel – die Pfeile stecken enger beieinander und blockieren sich weniger. Form (gerade, Torpedo mit Schwerpunkt vorn) und Griffigkeit (Rändelung) sollten zu deinem Griff aus Stufe 1 passen.</li>
<li><b>Schaft:</b> Kurze, mittlere und lange Schäfte verändern die Balance und das Flugverhalten. Längere Schäfte geben dem Pfeil mehr Hebel für den Flight, kürzere machen ihn kompakter.</li>
<li><b>Flight:</b> Größere Flights (z. B. Standard) stabilisieren stärker und bremsen mehr, schmalere Formen (z. B. Slim) fliegen schneller und gerader. Spieler mit eher langsamem, bogigem Wurf kommen häufig mit größeren Flights besser zurecht, schnelle Werfer oft mit kleineren.</li>
</ul>
<p>Ein Hinweis zum Einstichwinkel: Wie deine Darts im Board stecken, sagt etwas über das Zusammenspiel von Wurf und Material aus. Wichtiger als ein „perfekter“ Winkel ist, dass er <b>bei allen drei Darts gleich</b> ist. Unterschiedliche Winkel deuten eher auf einen unregelmäßigen Wurf als auf falsches Material hin.</p>
<p><b>So testest du richtig:</b></p>
<ol>
<li>Ändere <b>immer nur eine</b> Komponente auf einmal.</li>
<li>Teste mit festen Blöcken und Zahlen (Scoring-Block, Quoten-Test), nicht nach Gefühl.</li>
<li>Gib jeder Änderung mindestens ein bis zwei Wochen, denn neues Material fühlt sich anfangs immer fremd an.</li>
<li>Ändere nie kurz vor einem wichtigen Spiel oder Turnier etwas.</li>
</ol>
<p>Heute vergleichst du zwei Varianten, zum Beispiel zwei Schaftlängen oder zwei Flight-Formen, mit identischen Übungen.</p>`,
      merke: [
        'Material ersetzt kein Training.',
        'Immer nur eine Komponente ändern – und mit Zahlen testen.',
        'Kurz vor Turnieren nichts umbauen.'
      ]
    },
    aufwaermen: `5 Minuten mit deinem gewohnten Setup auf die T20, danach 2 Minuten Doppel.`,
    drills: [
      {
        id: 't54-d1', titel: 'Variante A: gewohntes Setup',
        wie: `<p>Wirf mit deinem gewohnten Setup 10 Aufnahmen auf die T20 und zähle die Punkte. Notiere zusätzlich, wie oft sich die Pfeile gegenseitig blockiert oder abgelenkt haben.</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte in 10 Aufnahmen (gewohntes Setup)' },
        ziel: { leicht: 560, normal: 640, schwer: 720 },
        tipp: `Wenn Pfeile häufig von steckenden Darts abprallen, kann ein schlankeres Barrel oder ein kürzerer Schaft helfen – teste aber erst, ob deine Gruppe wirklich so eng ist.`
      },
      {
        id: 't54-d2', titel: 'Variante B: eine Änderung',
        wie: `<p>Ändere genau eine Komponente (Schaftlänge oder Flight-Form), wirf 5 Minuten zum Eingewöhnen und dann 10 Aufnahmen auf die T20. Zähle die Punkte und vergleiche mit Variante A. Ein einzelner Vergleich ist nur ein erster Hinweis – bestätige ihn in den nächsten Wochen.</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte in 10 Aufnahmen (geänderte Variante)' },
        ziel: { leicht: 560, normal: 640, schwer: 720 },
        tipp: `Wenn die neue Variante sofort deutlich besser oder schlechter ist, sei skeptisch – kurzfristige Ausschläge sind oft Zufall oder Neugier-Effekt.`
      }
    ],
    challenge: {
      id: 't54-c', titel: 'Gruppierungs-Check',
      wie: `<p>Wirf mit dem Setup, das du behalten willst, 15 Aufnahmen auf die T20. Zähle die Aufnahmen, bei denen alle drei Pfeile im 20er-Segment stecken.</p>`,
      eingabe: { typ: 'treffer', von: 15, label: 'Aufnahmen mit allen 3 Darts im 20er-Segment (von 15)' },
      medaillen: { bronze: 6, silber: 8, gold: 11 }
    },
    reflexion: 'Bist du mit deinem Material zufrieden – oder gibt es genau eine Komponente, die du in den nächsten Wochen testen willst?',
    test: false
  },
  {
    tag: 55, stufe: 5, titel: 'Aufwärmen und Einspielen am Spieltag', fokus: 'rhythmus', minuten: 40,
    lektion: {
      html: `<p>Viele Spieler verlieren ein Match nicht im entscheidenden Leg, sondern in den ersten fünf Minuten – weil sie kalt ans Board gehen. Eine feste <b>Einspiel-Routine</b> sorgt dafür, dass du vom ersten Dart an auf deinem Niveau spielst.</p>
<p>Ein Spieltag beginnt nicht am Board, sondern vorher:</p>
<ul>
<li><b>Ausgeruht ankommen.</b> Ausreichend Schlaf und eine normale Mahlzeit einige Stunden vorher. Nichts ausprobieren, was du nicht kennst.</li>
<li><b>Früh da sein.</b> Wer gehetzt ankommt, startet mit erhöhtem Puls und ohne Einwerfen.</li>
<li><b>Hände und Schultern warm machen.</b> Ein paar lockere Armkreise und Fingerbewegungen helfen, gerade in kalten Hallen.</li>
</ul>
<p>Die eigentliche Einspiel-Routine sollte <b>kompakt</b> sein, denn bei Turnieren und Ligaspielen sind Übungsboards oft geteilt und die Zeit begrenzt. Ein bewährter Ablauf für etwa zehn Minuten:</p>
<ol>
<li><b>Rhythmus</b> (2 Minuten): lockere Würfe auf die große 20, ohne Ziel auf das Triple.</li>
<li><b>Scoring</b> (3 Minuten): T20, wie im Match.</li>
<li><b>Doppel</b> (3 Minuten): deine wichtigsten Doppel, je ein paar Darts.</li>
<li><b>Finish-Gefühl</b> (2 Minuten): ein bis zwei typische Finishes, z. B. 81 oder 100.</li>
</ol>
<p>Hast du nur zwei oder drei Minuten, reduzierst du auf Rhythmus und Doppel. Wichtig: Das Einspielen soll dich <b>bereit</b> machen, nicht erschöpfen. Wer sich vor dem Match müde wirft, verliert Konzentration, wenn es zählt.</p>
<p>Ein zweiter Punkt ist die <b>Zeit zwischen den Matches</b>. Bei Turnieren wartest du oft lange. Plane, wann du kurz vor deinem nächsten Spiel wieder einwirfst, und bleib in der Zwischenzeit locker – ohne dich in jedes Gespräch oder jedes andere Match hineinziehen zu lassen.</p>
<p>Heute testest du, wie viel deine Einspiel-Routine bringt: Du misst die ersten Aufnahmen einmal kalt und einmal nach dem Einspielen.</p>`,
      merke: [
        'Kompakt einspielen: Rhythmus, Scoring, Doppel, Finish.',
        'Bereit machen, nicht erschöpfen.',
        'Auch für zwei Minuten einen Plan haben.'
      ]
    },
    aufwaermen: `Heute bewusst kein Aufwärmen vor dem ersten Drill – das ist Teil der Übung.`,
    drills: [
      {
        id: 't55-d1', titel: 'Kaltstart',
        wie: `<p>Geh ohne jedes Einwerfen ans Board und wirf sofort 5 Aufnahmen auf die T20. Zähle die Punkte. Das ist dein Kaltwert.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (kalt)' },
        ziel: { leicht: 250, normal: 300, schwer: 350 },
        tipp: `Wenn die ersten Pfeile kalt deutlich zu tief gehen, ist das normal – genau dieses Fehlerbild soll die Einspiel-Routine beseitigen.`
      },
      {
        id: 't55-d2', titel: 'Nach dem Einspielen',
        wie: `<p>Leg 15 Minuten Pause ein (Board verlassen, etwas anderes tun). Danach spielst du die 10-Minuten-Einspiel-Routine aus der Lektion und wirfst sofort 5 Aufnahmen auf die T20. Zähle die Punkte und vergleiche mit dem Kaltwert.</p>`,
        eingabe: { typ: 'punkte', max: 900, label: 'Punkte in 5 Aufnahmen (eingespielt)' },
        ziel: { leicht: 290, normal: 335, schwer: 380 },
        tipp: `Wenn der eingespielte Wert nicht besser ist als der kalte, war deine Routine vielleicht zu lang oder zu intensiv – kürze den Scoring-Teil.`
      }
    ],
    challenge: {
      id: 't55-c', titel: 'Erstes Leg zählt',
      wie: `<p>Simuliere den Start eines Matches: Nach der 10-Minuten-Routine spielst du genau ein Leg 501 mit Double-Out – ohne Probewürfe dazwischen. Trage die Darts ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im ersten Leg nach dem Einspielen' },
      medaillen: { bronze: 27, silber: 23, gold: 19 }
    },
    reflexion: 'Wie groß war der Unterschied zwischen kalt und eingespielt – und wie sieht deine persönliche Einspiel-Routine ab heute aus?',
    test: false
  },
  {
    tag: 56, stufe: 5, titel: 'Fremdes Board, Licht und Lautstärke', fokus: 'zielen', minuten: 45,
    lektion: {
      html: `<p>Zu Hause kennst du jedes Detail: das Licht, die Geräusche, die Abnutzung deines Boards. In der Liga oder im Turnier ist alles anders. Spieler, die nur unter Wohlfühlbedingungen trainieren, verlieren außerhalb oft deutlich an Niveau. Heute bereitest du dich gezielt auf fremde Bedingungen vor.</p>
<p><b>1. Das Board.</b> Boards unterscheiden sich in Abnutzung, Härte und Drahtführung. Ein abgenutztes Board lässt Pfeile leichter abprallen oder herausfallen, und dünnere oder dickere Drähte verändern, wie oft ein Pfeil abprallt. Prüfe vor dem Einwerfen, ob Höhe und Abstand stimmen: Die Bullmitte hängt im Standard auf 173 cm, die Abwurflinie liegt 237 cm vor der Boardfläche. Wenn etwas nicht passt, sprich es höflich vor dem Spiel an.</p>
<p><b>2. Das Licht.</b> Schatten der eigenen Pfeile oder ungewohntes Licht können die Wahrnehmung des Ziels verändern. Trainiere zu Hause gelegentlich mit anderem Licht, etwa nur mit einer Seitenlampe, damit dich Schatten nicht aus dem Konzept bringen.</p>
<p><b>3. Die Lautstärke.</b> Musik, Gespräche am Nebentisch, ein jubelnder Gegner – all das gehört zum Spiel. Hier hilft dir deine Routine aus Stufe 4 am meisten: Wer auf seinen festen Ablauf fokussiert, nimmt den Lärm weniger wahr. Trainiere bewusst mit Geräuschkulisse, etwa mit Musik oder einer Sportübertragung.</p>
<p><b>4. Der Gegner.</b> Du kannst nicht beeinflussen, wie dein Gegner spielt, wie schnell er wirft oder wie er sich verhält. Du kannst nur beeinflussen, wie du darauf reagierst. Bleib in deinem Tempo und schau während seiner Aufnahmen nicht gebannt auf jede Zahl – zähle mit, aber konzentriere dich auf dein nächstes Ziel.</p>
<p>Der wichtigste Gedanke: <b>Du kannst Bedingungen nicht kontrollieren, aber du kannst sie trainieren.</b> Je öfter du unter ungewohnten Bedingungen wirfst, desto kleiner wird der Unterschied zwischen Heim- und Auswärtsleistung.</p>`,
      merke: [
        'Bullmitte 173 cm, Abwurf 237 cm – vor dem Spiel prüfen.',
        'Bedingungen nicht kontrollieren, sondern trainieren.',
        'Lärm? Deine Routine ist der Tunnel.'
      ]
    },
    aufwaermen: `5 Minuten T20 und Doppel unter normalen Bedingungen, danach Musik oder eine Sportübertragung laut einschalten.`,
    drills: [
      {
        id: 't56-d1', titel: 'Scoring mit Geräuschkulisse',
        wie: `<p>Wirf mit lauter Musik oder einer laufenden Übertragung 10 Aufnahmen auf die T20. Zähle die Punkte und vergleiche mit deinen Werten der letzten Tage.</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Punkte in 10 Aufnahmen mit Lärm' },
        ziel: { leicht: 560, normal: 630, schwer: 710 },
        tipp: `Wenn du bei Lärm schneller wirst, nimmt dein Körper die Unruhe auf – zähle innerlich deine Routine-Schritte mit, das gibt dir dein Tempo zurück.`
      },
      {
        id: 't56-d2', titel: 'Doppel bei anderem Licht',
        wie: `<p>Verändere das Licht (z. B. Deckenlicht aus, nur eine seitliche Lampe – aber so, dass du das Board noch gut erkennst und sicher werfen kannst). Wirf 30 Darts auf die Rotation D20, D16, D8. Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer bei anderem Licht (von 30 Darts)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: `Wenn dich die Schatten der steckenden Pfeile irritieren, ziehe nach jedem Treffer bewusst den Blick auf die Drahtkante des Doppels statt auf den Schatten.`
      }
    ],
    challenge: {
      id: 't56-c', titel: 'Auswärtsspiel',
      wie: `<p>Spiele 3 Legs 501 unter erschwerten Bedingungen: laute Geräuschkulisse und, falls möglich, an einem anderen Board (z. B. bei Freunden oder im Verein). Trage die Darts deines besten Legs ein.</p>`,
      eingabe: { typ: 'darts', label: 'Darts im besten Leg unter Auswärtsbedingungen' },
      medaillen: { bronze: 27, silber: 23, gold: 19 }
    },
    reflexion: 'Welche Bedingung hat dich heute am meisten gestört – und wie kannst du sie regelmäßig ins Training einbauen?',
    test: false
  },
  {
    tag: 57, stufe: 5, titel: 'Matchsimulation gegen den starken Geist', fokus: 'match', minuten: 60,
    lektion: {
      html: `<p>An Tag 46 hast du gegen einen Geist gespielt, der jedes Leg nach 27 Darts checkt. Heute wird er stärker: Der <b>starke Geist</b> checkt jedes Leg nach genau <b>24 Darts</b>, also in seiner achten Aufnahme. Das entspricht einem guten Ligaspieler.</p>
<p>Und es kommt eine wichtige Neuerung dazu: <b>Der Anwurf wechselt.</b> Wie im echten Match beginnt mal der eine, mal der andere.</p>
<ul>
<li><b>Legs 1, 3, 5 und 7</b> beginnst du. Du gewinnst, wenn du spätestens in deiner achten Aufnahme (24 Darts) checkst.</li>
<li><b>Legs 2, 4 und 6</b> beginnt der Geist. Er checkt in seiner achten Aufnahme – du musst also spätestens in deiner siebten Aufnahme (21 Darts) fertig sein.</li>
<li>Gespielt werden sieben Legs. Du zählst, wie viele du gewinnst. Spiel trotzdem jedes Leg bis zum Check zu Ende, damit dein Average stimmt.</li>
</ul>
<p>Das zeigt dir, warum der eigene Anwurf so wertvoll ist: Wer beginnt, hat eine Aufnahme mehr Zeit. Im Fachjargon spricht man vom <b>Break</b>, wenn man ein Leg gewinnt, in dem der Gegner Anwurf hatte. Breaks entscheiden Matches.</p>
<p>Was heute zählt:</p>
<ol>
<li><b>Druck vom ersten Dart an.</b> Gegen einen 24-Darter kannst du dir kein langsames Leg leisten. Deine Einspiel-Routine von Tag 55 ist Pflicht.</li>
<li><b>Mut zum Finish.</b> In Legs mit Anwurf des Geistes musst du oft auf ein Finish über 100 gehen, weil keine Aufnahme mehr übrig ist. Nutze die Wege aus den Tagen 38 und 39.</li>
<li><b>Reset nach verlorenen Legs.</b> Ein verlorenes Leg ist normal – auch gegen einen starken Gegner. Die Frage ist, ob du das nächste mit frischem Kopf beginnst.</li>
</ol>
<p>Halte nach dem Match fest: Hast du deine Legs mit Anwurf sicher geholt? Gelang dir ein Break? Diese zwei Fragen zeigen sehr ehrlich, wo du als Matchspieler stehst.</p>`,
      merke: [
        'Eigener Anwurf = eine Aufnahme mehr Zeit.',
        'Break = Leg gegen den Anwurf gewonnen.',
        'Gegen starke Gegner zählt jede Aufnahme ab dem ersten Dart.'
      ]
    },
    aufwaermen: `Deine 10-Minuten-Einspiel-Routine von Tag 55, danach 1 Minute Box-Atmung.`,
    drills: [
      {
        id: 't57-d1', titel: 'Match-Average gegen den starken Geist',
        wie: `<p>Notiere während der sieben Legs (siehe Challenge) alle Punkte und Darts und berechne am Ende deinen 3-Dart-Average (Punkte : Darts × 3). Trag ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Dein 3-Dart-Average in 7 Legs' },
        ziel: { leicht: 57, normal: 63, schwer: 70 },
        tipp: `Wenn dein Average in den Legs mit Anwurf des Geistes deutlich niedriger ist, gerätst du dort unter Druck – spiele jede Aufnahme mit derselben Routine, egal wer beginnt.`
      }
    ],
    challenge: {
      id: 't57-c', titel: 'Sieben Legs gegen den starken Geist',
      wie: `<p>Spiele sieben Legs 501 (Double-Out) gegen den starken Geist nach den Regeln der Lektion: eigener Anwurf in Legs 1, 3, 5, 7 (Sieg bis 24 Darts), Anwurf Geist in Legs 2, 4, 6 (Sieg bis 21 Darts). Trag die gewonnenen Legs ein.</p>`,
      eingabe: { typ: 'treffer', von: 7, label: 'Gewonnene Legs (von 7)' },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Hast du heute ein Break geschafft – und was war in diesem Leg anders als in den anderen?',
    test: false
  },
  {
    tag: 58, stufe: 5, titel: 'Dein Trainingsplan nach dem Kurs', fokus: 'mental', minuten: 45,
    lektion: {
      html: `<p>In zwei Tagen endet die Akademie – aber dein Weg geht weiter. Damit du nach dem Kurs nicht in planloses Werfen zurückfällst, erstellst du heute deinen <b>persönlichen Trainingsplan</b>. Grundlage sind deine Zahlen und dein Muster aus Tag 53.</p>
<p><b>Schritt 1: Trainingsumfang festlegen.</b> Sei ehrlich: Wie viele Einheiten pro Woche schaffst du realistisch? Drei Einheiten à 60 Minuten mit Struktur bringen mehr als sieben spontane Einheiten ohne Plan. Plane lieber etwas weniger und halte es durch.</p>
<p><b>Schritt 2: Blöcke gewichten.</b> Jede Einheit besteht aus den Blöcken von Tag 49. Die Gewichtung richtet sich nach deinem größten Hebel:</p>
<ul>
<li><b>Scoring ist der Engpass:</b> etwa die Hälfte der Zeit Scoring, ein Viertel Doppel, ein Viertel Checkouts und Match.</li>
<li><b>Finish ist der Engpass:</b> etwa ein Viertel Scoring, die Hälfte Doppel und Checkouts, ein Viertel Match.</li>
<li><b>Druck ist der Engpass:</b> normale Verteilung, aber in jeder Einheit ein Druck-Block (Muss-Treffer, Doppel-Konto, Geist-Match).</li>
</ul>
<p><b>Schritt 3: Wochen-Benchmarks.</b> Lege drei feste Tests fest, die du jede Woche einmal unter gleichen Bedingungen wiederholst, zum Beispiel: 10 Aufnahmen auf die T20, den Quoten-Test 60 aus Tag 51 und Catch 40. Trag die Werte in eine Tabelle ein. So siehst du über Monate, ob du dich entwickelst.</p>
<p><b>Schritt 4: Abwechslung einplanen.</b> Spiele wie Shanghai, Halve-It, 121 oder Bob's 27 halten das Training lebendig und trainieren nebenbei wichtige Fähigkeiten.</p>
<p><b>Schritt 5: Spielpraxis suchen.</b> Training ersetzt keine echten Matches. Wenn du es noch nicht tust: Such dir einen Verein, eine Liga oder regelmäßige Turniere in deiner Nähe. Erst dort zeigt sich, ob dein Training trägt.</p>
<p>Und zum Schluss: Plane auch <b>Pausen</b>. Ein bis zwei trainingsfreie Tage pro Woche schützen Schulter, Ellenbogen und Motivation.</p>`,
      merke: [
        'Weniger planen, dafür durchhalten.',
        'Blöcke nach deinem größten Hebel gewichten.',
        'Drei Wochen-Benchmarks – jede Woche gleich.'
      ]
    },
    aufwaermen: `5 Minuten lockeres Werfen auf Ziele deiner Wahl – heute steht die Planung im Mittelpunkt.`,
    drills: [
      {
        id: 't58-d1', titel: 'Plan schreiben',
        wie: `<p>Schreibe deinen Wochenplan auf: Anzahl der Einheiten, Dauer, Gewichtung der Blöcke, drei Wochen-Benchmarks und ein Ziel für die nächsten drei Monate (z. B. „Checkout-Quote im Spiel von 27 % auf 32 %“). Häng ihn neben dein Board.</p>`,
        eingabe: { typ: 'erledigt', label: 'Trainingsplan geschrieben und aufgehängt' },
        tipp: `Wenn dein Plan mehr als fünf Einheiten pro Woche vorsieht, ist er wahrscheinlich zu ambitioniert – ein Plan, den du nach zwei Wochen aufgibst, hilft dir nicht.`
      },
      {
        id: 't58-d2', titel: 'Benchmark 1: Scoring',
        wie: `<p>Führe deinen ersten Wochen-Benchmark durch: 10 Aufnahmen auf die T20. Trag die Punkte ein – das ist der Startwert deiner Tabelle.</p>`,
        eingabe: { typ: 'punkte', max: 1800, label: 'Benchmark: Punkte in 10 Aufnahmen' },
        ziel: { leicht: 580, normal: 650, schwer: 730 },
        tipp: `Wenn du beim Benchmark nervöser bist als sonst, ist das gut – ein Test mit leichtem Druck ist aussagekräftiger als lockeres Werfen.`
      }
    ],
    challenge: {
      id: 't58-c', titel: "Bob's 27 als Benchmark",
      wie: `<p>Spiele eine Runde Bob's 27 nach denselben Regeln wie in Stufe 2 (Start mit 27 Punkten, D1 bis D20 und zum Schluss das Bull, je 3 Darts; jeder Treffer bringt den Wert des Doppels, ohne Treffer wird der Wert des Doppels abgezogen; fällt dein Stand auf 0 oder darunter, ist das Spiel vorbei – trag dann 0 ein). Diesmal zählt die <b>Endpunktzahl</b>. Das Ergebnis wird dein Doppel-Benchmark.</p>`,
      eingabe: { typ: 'punkte', label: "Bob's-27-Ergebnis" },
      medaillen: { bronze: 150, silber: 300, gold: 500 }
    },
    reflexion: 'Was ist dein konkretes Ziel für die nächsten drei Monate – und woran merkst du, dass du es erreicht hast?',
    test: false
  },
  {
    tag: 59, stufe: 5, titel: 'Generalprobe: dein Turniertag', fokus: 'match', minuten: 75,
    lektion: {
      html: `<p>Morgen ist der Abschlusstest. Heute ist die Generalprobe: Du spielst einen kompletten simulierten Turniertag – mit Einspielen, Pausen und drei Matches gegen immer stärkere Gegner. Alles, was du in Stufe 4 und 5 gelernt hast, kommt zusammen.</p>
<p><b>Der Ablauf:</b></p>
<ol>
<li><b>Ankommen</b>: Bereite dich vor wie für ein echtes Turnier: Darts kontrollieren, Ersatz-Flights und -Schäfte bereitlegen, Wasser hinstellen.</li>
<li><b>Einspielen</b>: Deine 10-Minuten-Routine von Tag 55.</li>
<li><b>Runde 1</b>: Best of 5 Legs gegen den Geist, der nach 27 Darts checkt.</li>
<li><b>Pause</b>: 10 Minuten weg vom Board. Kurz vor Runde 2 drei Minuten einwerfen.</li>
<li><b>Runde 2</b>: Best of 5 Legs gegen den Geist, der nach 24 Darts checkt.</li>
<li><b>Pause</b>: wie oben.</li>
<li><b>Finale</b>: Best of 5 Legs gegen den Geist, der nach 21 Darts checkt.</li>
</ol>
<p>Ein Match „Best of 5“ ist gewonnen, sobald du drei Legs geholt hast. Den Anwurf hast du in Leg 1, 3 und 5, der Geist in Leg 2 und 4. Bei eigenem Anwurf musst du spätestens in der Aufnahme checken, in der auch der Geist checken würde; bei Anwurf des Geistes eine Aufnahme früher. Ein Beispiel für den 24-Darts-Geist: mit eigenem Anwurf bis 24 Darts, bei seinem Anwurf bis 21 Darts.</p>
<p>Ein Turnier ist kein Training: Zwischen den Matches gibt es keine Technik-Experimente. Wenn etwas nicht läuft, greifst du auf deine Routine, deine Atmung und deinen Reset zurück – das sind deine Werkzeuge im Wettkampf.</p>
<p>Das Finale gegen den 21-Darts-Geist ist absichtlich sehr schwer. Es entspricht einem starken Spieler, der deutlich über Ligadurchschnitt liegt. Ein gewonnenes Leg dort ist bereits ein Erfolg. Wichtiger als das Ergebnis ist heute die Frage: <b>Bleibst du über einen langen Tag hinweg bei dir?</b> Konzentration über mehr als eine Stunde ist eine eigene Fähigkeit – und genau sie entscheidet echte Turniere.</p>`,
      merke: [
        'Turniertag = Einspielen, Matches, Pausen – alles geplant.',
        'Keine Technik-Experimente im Wettkampf.',
        'Konzentration über Stunden ist eine eigene Fähigkeit.'
      ]
    },
    aufwaermen: `Deine 10-Minuten-Einspiel-Routine von Tag 55 – genau so, wie du sie im Turnier spielen würdest.`,
    drills: [
      {
        id: 't59-d1', titel: 'Turnier-Average',
        wie: `<p>Notiere über alle drei Matches alle Punkte und Darts und berechne am Ende deinen 3-Dart-Average für den gesamten Turniertag. Trag ihn gerundet ein.</p>`,
        eingabe: { typ: 'punkte', label: 'Dein 3-Dart-Average am Turniertag' },
        ziel: { leicht: 57, normal: 63, schwer: 70 },
        tipp: `Wenn dein Average im Finale deutlich einbricht, fehlt dir Ausdauer im Kopf – plane künftig längere Match-Blöcke ins Training ein.`
      }
    ],
    challenge: {
      id: 't59-c', titel: 'Drei Runden zum Titel',
      wie: `<p>Spiele den Turniertag nach dem Ablauf der Lektion: drei Matches Best of 5 gegen den 27-, 24- und 21-Darts-Geist. Trag die Zahl der gewonnenen Matches ein. Auch wenn du ein Match verlierst, spielst du die nächste Runde – es geht um die Generalprobe.</p>`,
      eingabe: { typ: 'treffer', von: 3, label: 'Gewonnene Matches (von 3)' },
      medaillen: { bronze: 1, silber: 2, gold: 3 }
    },
    reflexion: 'Wann am Turniertag war deine Konzentration am höchsten, wann am niedrigsten – und was hat dir geholfen, zurückzukommen?',
    test: false
  },
  {
    tag: 60, stufe: 5, titel: 'Abschlusstest: deine Akademie-Bilanz', fokus: 'test', minuten: 60,
    lektion: {
      html: `<p>Das ist er: Tag 60, der Abschlusstest der Darts-Akademie. Nimm dir vor dem ersten Dart einen Moment und erinnere dich an deinen Einstufungstest. Fünf Darts auf ein Doppel, fünf auf die T20 – damals war das ein Blick ins Ungewisse. Heute weißt du, wo deine Pfeile landen, warum sie dort landen und was du tun kannst, wenn sie es nicht tun.</p>
<p>Auf deinem Weg hast du gelernt:</p>
<ul>
<li>einen stabilen <b>Stand, Griff und Wurf</b> mit eigenem Rhythmus,</li>
<li>konstantes <b>Scoring</b> mit Gruppierung, Umschalten und Statistik,</li>
<li>alle <b>Checkout-Wege</b> bis 170 mit Plan B und Setup-Würfen,</li>
<li>eine <b>Routine</b> gegen Druck, mit Atmung und Reset,</li>
<li>und <b>Training wie ambitionierte Ligaspieler</b>: in Blöcken, mit Zahlen und mit Plan.</li>
</ul>
<p>Der Abschlusstest besteht aus dem bekannten Einstufungstest, fünf Legs 501 und einer letzten Runde Catch 40. Der Meilenstein der Stufe: fünf Legs im Schnitt in höchstens 24 Darts und eine Checkout-Quote von mindestens 30 %. Wer das schafft, spielt auf dem Niveau eines guten Ligaspielers.</p>
<p><b>Ein ehrlicher Ausblick:</b> Profis auf Weltklasseniveau spielen im Turnier Averages um 95 bis über 100. Dazwischen liegen für die allermeisten Spieler Jahre konsequenten Trainings, viel Wettkampfpraxis und auch Talent. Das soll dich nicht entmutigen, sondern einordnen: Mit dem, was du hier gelernt hast, hast du das Handwerkszeug, um weiter zu wachsen – in der Liga, bei Turnieren, mit deinem eigenen Trainingsplan aus Tag 58.</p>
<p>Spiel den Test wie ein Finale: einspielen, Routine, jeder Dart mit voller Aufmerksamkeit. Und egal wie das Ergebnis aussieht – vergleiche es mit deinem Start. Genau dieser Unterschied ist das, was du dir in 60 Tagen erarbeitet hast.</p>`,
      merke: [
        'Vergleiche nicht mit Profis, sondern mit deinem Start.',
        'Meilenstein: 5 Legs im Schnitt in max. 24 Darts, Checkout-Quote ab 30 %.',
        'Der Kurs endet, dein Trainingsplan beginnt.'
      ]
    },
    aufwaermen: `Deine 10-Minuten-Einspiel-Routine von Tag 55, danach 2 Minuten Box-Atmung.`,
    drills: [
      {
        id: 't60-d1', titel: 'Abschluss: Darts pro Leg',
        wie: `<p>Spiele 5 Legs 501 mit Double-Out und notiere die Darts pro Leg. Trag den Durchschnitt (aufgerundet) ein. Meilenstein: höchstens 24 Darts.</p>`,
        eingabe: { typ: 'darts', label: 'Darts pro Leg im Schnitt (5 Legs 501)' },
        ziel: { leicht: 27, normal: 24, schwer: 21 },
        tipp: `Wenn das erste Leg schwach ist, denk an Tag 45: erkennen, abhaken, neu starten – vier Legs reichen für einen guten Schnitt.`
      },
      {
        id: 't60-d2', titel: 'Abschluss: Checkout-Quote',
        wie: `<p>Berechne aus denselben 5 Legs deine Checkout-Quote: gecheckte Legs : Darts auf ein Doppel, mit dem du hättest checken können, × 100. Meilenstein: mindestens 30 %.</p>`,
        eingabe: { typ: 'prozent', label: 'Checkout-Quote in 5 Legs (%)' },
        ziel: { leicht: 24, normal: 30, schwer: 38 },
        tipp: `Wenn du auf dem Doppel nervös wirst, verlängere nicht das Zielen – atme aus und wirf im gewohnten Rhythmus.`
      }
    ],
    challenge: {
      id: 't60-c', titel: 'Catch 40 – das Finale',
      wie: `<p>Spiele eine letzte Runde Catch 40 (61 bis 100, je 6 Darts, 3/2/1 Punkte) und vergleiche mit deinen Ergebnissen von Tag 34, 37 und 48. Das ist dein Finish-Fortschritt in einer Zahl.</p>`,
      eingabe: { typ: 'punkte', max: 119, label: 'Catch-40-Punkte' },
      medaillen: { bronze: 40, silber: 55, gold: 70 }
    },
    reflexion: 'Was war der wichtigste Moment deiner 60 Tage – und welches Ziel nimmst du dir als Nächstes vor?',
    test: true
  }
];

export const tage = [...s3, ...s4, ...s5];
