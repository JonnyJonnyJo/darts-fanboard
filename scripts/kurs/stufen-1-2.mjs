// Darts-Akademie – Inhalt A: Stufe 1 „Fundament“ (Tage 1–12) und Stufe 2 „Konstanz“ (Tage 13–24)
// Schema: docs/KURS-SPEC.md. Treffer „in der 20“ heißt immer: Single, Double oder Triple des 20er-Segments.

export const stufen = [
  {
    n: 1,
    name: 'Fundament',
    ziel: 'Du hast einen festen Stand, einen wiederholbaren Griff und eine saubere Wurfbewegung – und triffst das 20er-Segment regelmäßig statt zufällig.',
    fuer: 'Für absolute Einsteiger und Gelegenheitsspieler (3-Dart-Average etwa 15–35), die bisher „einfach drauflos“ geworfen haben.',
    meilenstein: 'Around the Clock (Singles 1–20) in max. 65 Darts und mindestens 230 Punkte in 10 Aufnahmen auf die 20.'
  },
  {
    n: 2,
    name: 'Konstanz',
    ziel: 'Du wirfst mit fester Pre-Shot-Routine, gruppierst deine Darts eng, scorest konstant 40–60 pro Aufnahme und checkst einfache Restpunkte bis 40.',
    fuer: 'Für Spieler mit sauberer Grundtechnik (Average etwa 35–50), die jetzt Beständigkeit und erste Doppel-Sicherheit aufbauen wollen.',
    meilenstein: '10 Aufnahmen auf die 20 mit mindestens 420 Punkten, in Bob\'s 27 mindestens Runde 10 (D10) erreichen und 301 Double Out in max. 36 Darts.'
  }
];

export const tage = [
  // ───────────────────────────── STUFE 1 – FUNDAMENT ─────────────────────────────
  {
    tag: 1, stufe: 1, titel: 'Der richtige Stand', fokus: 'stand', minuten: 30,
    lektion: {
      html: `<p>Willkommen in der Darts-Akademie! Bevor wir über Griff oder Wurf reden, bauen wir das Fundament: deinen <b>Stand</b>. Jeder Wurf beginnt in den Füßen. Wackelt der Körper auch nur ein paar Millimeter, landet der Dart am Board um Zentimeter daneben – und du suchst den Fehler später an der falschen Stelle.</p>
<p><b>Erst das Board prüfen:</b> Die Mitte des Bulls hängt <b>173 cm</b> über dem Boden, die Abwurflinie liegt waagerecht gemessen <b>237 cm</b> vor der Boardvorderseite. Kontrolle: Die Diagonale von Bullmitte zur Vorderkante der Abwurflinie beträgt 293,4 cm. Nur mit diesen Maßen sind deine Trainingswerte später mit echten Spielen vergleichbar.</p>
<p><b>So stehst du (Rechtshänder):</b></p>
<ul>
<li>Der <b>rechte Fuß</b> ist vorne und berührt mit der Innenseite oder Spitze fast die Abwurflinie. Linkshänder spiegeln alles: linker Fuß vorne.</li>
<li>Der Fuß zeigt leicht schräg zum Board – etwa 30 bis 60 Grad. Komplett seitlich und komplett frontal sind möglich, aber die Schrägstellung ist für die meisten am stabilsten.</li>
<li>Das Gewicht liegt zu etwa 70–80 % auf dem vorderen Fuß. Der hintere Fuß dient nur als Balance, gern nur mit dem Ballen.</li>
<li>Der Oberkörper neigt sich leicht nach vorn, aber du kippst nie. Das Knie ist nicht durchgedrückt.</li>
</ul>
<p><b>Warum so?</b> Je näher deine Wurfschulter, dein Ellenbogen und das Ziel auf einer Linie liegen, desto weniger muss dein Arm „um die Ecke“ werfen. Und ein Körper, der still steht, ist die Voraussetzung dafür, dass nur der Arm arbeitet.</p>
<p>Markiere deine Fußposition mit Klebeband. Ab heute stehst du bei jedem Wurf exakt gleich – das ist die erste Gewohnheit eines Profis.</p>`,
      merke: ['Bull 173 cm hoch, Abwurf 237 cm – erst messen, dann werfen.', 'Vorderer Fuß trägt das Gewicht, der Körper bleibt beim Wurf still.', 'Fußposition markieren: jeder Wurf vom selben Punkt.']
    },
    aufwaermen: 'Zwei Minuten Schultern und Handgelenk locker kreisen, dann 9 lockere Darts auf die 20 ohne Zählen.',
    drills: [
      {
        id: 't1-d1', titel: 'Stand-Check mit Markierung',
        wie: `<p>Miss Höhe und Abstand nach und klebe deine Fußposition ab. Wirf dann <b>5 Aufnahmen (15 Darts)</b> auf die 20 und achte nur auf eines: Bewegt sich dein Körper beim Wurf? Lass dich, wenn möglich, von der Seite filmen oder stell dich seitlich zu einem Spiegel.</p><p>Abhaken, wenn du 5 Aufnahmen hintereinander ohne Vor- oder Zurückkippen geworfen hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Stand markiert und 5 ruhige Aufnahmen geworfen' },
        tipp: 'Kippst du nach dem Wurf nach vorn, steht zu viel Gewicht auf den Zehen – verlagere es etwas zur Fußmitte.'
      },
      {
        id: 't1-d2', titel: 'Deine Basislinie',
        wie: `<p>Wirf <b>30 Darts</b> (10 Aufnahmen) auf die 20. Zähle jeden Dart, der im 20er-Segment landet – Single, Double und Triple zählen. Das ist dein Startwert; wir vergleichen später damit.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 6, normal: 9, schwer: 13 },
        tipp: 'Landen viele Darts in der 1 oder 5, ist der Stand oft zu frontal – dreh den vorderen Fuß etwas weiter seitlich.'
      }
    ],
    challenge: {
      id: 't1-c', titel: '20er-Bucket',
      wie: `<p>10 Aufnahmen à 3 Darts auf die 20. Du zählst die tatsächlichen Punkte (auch 1er und 5er zählen). Ziel: einfach einen ersten, ehrlichen Wert festhalten.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 600 },
      medaillen: { bronze: 150, silber: 210, gold: 280 }
    },
    reflexion: 'Hat sich der markierte Stand natürlich angefühlt – oder musstest du dich verbiegen? Was würdest du morgen um einen Zentimeter anpassen?',
    test: false
  },
  {
    tag: 2, stufe: 1, titel: 'Der Griff', fokus: 'griff', minuten: 35,
    lektion: {
      html: `<p>Der Griff ist deine Verbindung zum Dart. Es gibt <b>nicht den einen richtigen Griff</b> – aber es gibt Regeln, die für alle gelten. Heute findest du deinen.</p>
<p><b>Wie viele Finger?</b> Die meisten Spieler nutzen drei oder vier Finger. Der Daumen liegt unter dem Barrel, Zeige- und Mittelfinger oben bzw. vorn, der Ringfinger stützt eventuell an der Spitze. Mehr Finger geben mehr Kontrolle, aber auch mehr Stellen, an denen beim Loslassen etwas „hängen bleiben“ kann. Weniger Finger lösen sauberer, verzeihen aber kleine Fehler schlechter.</p>
<p><b>Wie fest?</b> So locker wie möglich, so fest wie nötig. Stell dir vor, du hältst ein rohes Ei. Wenn deine Fingerkuppen weiß werden oder der Unterarm verkrampft, ist der Griff zu fest. Ein zu fester Griff verzögert den Release, der Dart wird nach unten gezogen.</p>
<p><b>Die Barrel-Form entscheidet mit:</b></p>
<ul>
<li><b>Torpedo</b> (vorn dick): Schwerpunkt vorne, gut für Griffe weit vorne am Barrel.</li>
<li><b>Gerades Barrel</b>: viele Griffpositionen möglich, ideal zum Ausprobieren.</li>
<li><b>Bauchig/Bomb</b>: der Griff findet sich fast von selbst in der Mitte.</li>
</ul>
<p>Für den Anfang brauchst du keine teuren Darts. Wichtig ist, dass du den <b>Schwerpunkt</b> findest: Leg den Dart auf einen ausgestreckten Finger, bis er balanciert. Dein Daumen greift etwa dort oder knapp dahinter.</p>
<p><b>Warum ist das so wichtig?</b> Ein Griff, der jedes Mal ein bisschen anders ist, erzeugt jedes Mal einen etwas anderen Flug. Konstanz entsteht nicht durch einen „perfekten“ Griff, sondern durch einen <b>identischen</b> Griff. Die Spitze zeigt dabei leicht nach oben oder gerade zum Ziel, nie nach unten.</p>`,
      merke: ['Schwerpunkt finden, Daumen knapp dahinter.', 'Rohes-Ei-Druck: keine weißen Fingerkuppen.', 'Nicht perfekt, sondern identisch greifen.']
    },
    aufwaermen: 'Stand einnehmen wie gestern, 2 Minuten lockere Darts auf die 20 – nur Gefühl, nicht zählen.',
    drills: [
      {
        id: 't2-d1', titel: 'Griff-Vergleich',
        wie: `<p>Teste drei Griffe: <b>3 Finger</b>, <b>4 Finger</b> und deinen bisherigen Griff. Wirf mit jedem <b>12 Darts</b> auf die 20 und notiere, wie viele im Segment landen und wie sich der Release anfühlt. Entscheide dich danach für einen Griff – du bleibst mindestens zwei Wochen dabei.</p>`,
        eingabe: { typ: 'erledigt', label: 'Drei Griffe getestet und einen gewählt' },
        tipp: 'Rutscht der Dart beim Loslassen über einen Finger, liegt dieser zu weit vorn – zieh ihn einen halben Zentimeter zurück.'
      },
      {
        id: 't2-d2', titel: 'Griff festigen',
        wie: `<p><b>30 Darts</b> auf die 20 mit deinem gewählten Griff. Vor jedem Dart: Griff kurz ansehen, Schwerpunkt fühlen, erst dann werfen. Zähle die Treffer im 20er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 7, normal: 10, schwer: 14 },
        tipp: 'Bohren sich die Darts mit dem Flight nach oben ins Board, ist die Spitze beim Wurf nach unten gekippt – halte sie leicht angehoben.'
      }
    ],
    challenge: {
      id: 't2-c', titel: 'Doppelpack',
      wie: `<p>15 Aufnahmen auf die 20. Gezählt wird jede Aufnahme, in der <b>mindestens 2 der 3 Darts</b> im 20er-Segment stecken.</p>`,
      eingabe: { typ: 'punkte', label: 'Aufnahmen mit mind. 2 Darts in der 20 (von 15)', max: 15 },
      medaillen: { bronze: 3, silber: 5, gold: 7 }
    },
    reflexion: 'Bei welchem Griff war der Release am saubersten – und warum hast du dich (nicht) für ihn entschieden?',
    test: false
  },
  {
    tag: 3, stufe: 1, titel: 'Zielen und Augendominanz', fokus: 'zielen', minuten: 30,
    lektion: {
      html: `<p>Viele Anfänger schauen „irgendwie“ aufs Board. Profis zielen auf einen <b>Punkt</b>, nicht auf eine Fläche. Heute lernst du, womit und worauf du zielst.</p>
<p><b>Das dominante Auge:</b> Fast jeder Mensch hat ein Führungsauge. So findest du es heraus: Strecke beide Arme aus, forme mit den Händen ein kleines Dreieck und schau mit beiden Augen offen hindurch auf das Bull. Schließe nun abwechselnd ein Auge. Bleibt das Bull im Dreieck, während nur ein bestimmtes Auge offen ist, ist dieses Auge dein dominantes.</p>
<ul>
<li><b>Rechtshänder mit rechtem Führungsauge</b> (häufigster Fall): Der Dart wird vor dem rechten Auge geführt.</li>
<li><b>Überkreuz-Dominanz</b> (z. B. Rechtshänder, linkes Führungsauge): Du kannst den Dart etwas mehr zur Gesichtsmitte führen oder den Kopf leicht drehen, sodass das linke Auge über den Dart schaut. Probier beides aus.</li>
</ul>
<p><b>Die Ziellinie:</b> Auge, Dart und Ziel bilden eine Linie. Beim Ausholen bleibt der Dart in dieser Linie, er bewegt sich nur zurück und wieder nach vorn – nicht seitlich.</p>
<p><b>Klein zielen, klein streuen:</b> Wer „auf die 20“ zielt, streut über das ganze Segment und darüber hinaus. Wer auf <b>die Triple 20</b> zielt, verfehlt das Triple zwar oft, landet dann aber meist trotzdem in der Single 20. Deshalb zielen wir ab heute immer auf das kleinste sinnvolle Ziel: einen Punkt in der Mitte des Triple-Feldes. Noch genauer: Such dir einen bestimmten Draht oder eine Stelle, an der du hängenbleibst.</p>
<p>Halte den Blick auf deinem Punkt, bis der Dart im Board steckt. Wer dem Dart hinterherschaut, verliert die Linie schon vor dem Release.</p>`,
      merke: ['Führungsauge kennen: Der Dart läuft davor.', 'Auf einen Punkt zielen, nicht auf ein Segment.', 'Blick bleibt am Ziel, bis der Dart steckt.']
    },
    aufwaermen: '3 Minuten lockere Darts auf die 20, dabei bewusst einen festen Zielpunkt in der Triple 20 suchen.',
    drills: [
      {
        id: 't3-d1', titel: 'Augen-Test und Ziellinie',
        wie: `<p>Mach den Dreieck-Test aus der Lektion zweimal. Wirf danach <b>4 Aufnahmen</b> mit dem Dart vor dem Führungsauge und <b>4 Aufnahmen</b> mit dem Dart weiter zur Gesichtsmitte. Notiere, welche Variante gerader fliegt.</p>`,
        eingabe: { typ: 'erledigt', label: 'Führungsauge bestimmt und beide Varianten getestet' },
        tipp: 'Fliegen die Darts bei Überkreuz-Dominanz konstant seitlich weg, dreh den Kopf leicht, statt den Arm zu verschieben.'
      },
      {
        id: 't3-d2', titel: 'Punkt statt Fläche',
        wie: `<p><b>30 Darts</b>, Zielpunkt ist die Mitte der Triple 20. Gezählt wird jeder Dart im 20er-Segment. Vor jedem Wurf sagst du dir leise: „Punkt“ – und siehst nur noch diesen Punkt.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 8, normal: 11, schwer: 15 },
        tipp: 'Wenn du mitten im Wurf auf den vorherigen Dart schaust, „springt“ das Ziel – fixiere den Punkt schon beim Ansetzen.'
      }
    ],
    challenge: {
      id: 't3-c', titel: 'Drei Ziele',
      wie: `<p>Je <b>10 Darts</b> auf die 20, die 19 und die 18 (Zielpunkt jeweils Triple-Mitte). Gezählt wird jeder Dart im jeweils anvisierten Segment. Das zeigt dir, ob du nur „deine 20“ triffst oder wirklich zielen kannst.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Treffer im jeweiligen Zielsegment (von 30 Darts)' },
      medaillen: { bronze: 8, silber: 11, gold: 14 }
    },
    reflexion: 'Hast du heute bemerkt, wann dein Blick vom Zielpunkt abgewandert ist? In welchem Moment des Wurfs passiert das?',
    test: false
  },
  {
    tag: 4, stufe: 1, titel: 'Die Wurfbewegung: Ellenbogen als Drehpunkt', fokus: 'wurf', minuten: 35,
    lektion: {
      html: `<p>Ein guter Darts-Wurf ist überraschend einfach: Er ist im Kern eine <b>Pendelbewegung des Unterarms</b> um den Ellenbogen. Je weniger Gelenke beteiligt sind, desto weniger kann schiefgehen.</p>
<p><b>Die drei Phasen:</b></p>
<ol>
<li><b>Ansetzen:</b> Der Oberarm zeigt grob Richtung Board und bleibt ab jetzt möglichst ruhig. Der Dart ist auf Augenhöhe vor dem Führungsauge.</li>
<li><b>Ausholen:</b> Nur der Unterarm klappt zurück, der Dart kommt Richtung Gesicht bzw. Kinn. Der Ellenbogen ist dein Scharnier.</li>
<li><b>Beschleunigen:</b> Der Unterarm klappt gleichmäßig nach vorn, der Dart verlässt die Hand, der Arm streckt sich weiter aus.</li>
</ol>
<p><b>Darf sich der Ellenbogen bewegen?</b> Ja – am Ende des Wurfs hebt er sich ganz natürlich etwas an, wenn der Arm sich streckt. Das ist korrekt. Falsch ist, wenn er <b>vor</b> dem Release seitlich ausweicht oder nach unten sackt. Dann wandert der Dart nach links, rechts oder unten.</p>
<p><b>Die Schulter</b> ist nur Halt, kein Motor. Wer aus der Schulter wirft, „schiebt“ den Dart – das bringt Kraft, aber keine Präzision. Auch das Handgelenk darf mitarbeiten, aber nur in Wurfrichtung (wie ein kleiner Schnapp nach vorn), nie seitlich drehend.</p>
<p><b>Warum kurze Distanz hilft:</b> Aus 1,5 Metern Entfernung kannst du dich ganz auf die Bewegung konzentrieren, weil du ohnehin triffst. Dein Gehirn speichert so den sauberen Bewegungsablauf, ohne dass der Erfolgsdruck dazwischenfunkt. Danach übertragen wir ihn auf die volle Distanz.</p>
<p>Wenig Kraft ist nötig: Ein Steeldart braucht keinen harten Wurf. Lass den Unterarm schwingen wie ein Pendel – gleichmäßig, nicht ruckartig.</p>`,
      merke: ['Oberarm ruhig, Unterarm pendelt.', 'Ellenbogen hebt sich erst am Ende – nie vorher wegrutschen.', 'Gleichmäßig beschleunigen statt hart werfen.']
    },
    aufwaermen: '20 Schattenwürfe ohne Dart: nur den Unterarm pendeln lassen, Oberarm ruhig halten.',
    drills: [
      {
        id: 't4-d1', titel: 'Kurze Distanz',
        wie: `<p>Stell dich etwa <b>1,5 Meter</b> vor das Board. Wirf <b>30 Darts</b> auf die 20 und achte ausschließlich auf die Bewegung: Oberarm ruhig, Unterarm pendelt, gleichmäßiges Tempo. Zähle die Treffer im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment aus 1,5 m (von 30)' },
        ziel: { leicht: 12, normal: 16, schwer: 21 },
        tipp: 'Zuckt die Schulter beim Abwurf nach vorn, wirfst du zu kräftig – halbiere gedanklich das Tempo.'
      },
      {
        id: 't4-d2', titel: 'Zurück an die Linie',
        wie: `<p>Zurück an die 237 cm. <b>30 Darts</b> auf die 20 mit exakt derselben Bewegung wie aus kurzer Distanz. Nicht kräftiger werfen – der Dart erreicht das Board auch so.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 8, normal: 11, schwer: 15 },
        tipp: 'Landen die Darts nun tiefer als aus kurzer Distanz, beschleunigst du nicht bis zum Schluss – den Arm ganz ausstrecken.'
      }
    ],
    challenge: {
      id: 't4-c', titel: 'Pendel-Bucket',
      wie: `<p>10 Aufnahmen auf die 20, Punkte zählen. Vor jeder Aufnahme ein Schattenwurf ohne Dart als Erinnerung an die Pendelbewegung.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 600 },
      medaillen: { bronze: 160, silber: 220, gold: 290 }
    },
    reflexion: 'Wo spürst du beim Wurf Spannung, die nicht dorthin gehört – Schulter, Nacken, Finger?',
    test: false
  },
  {
    tag: 5, stufe: 1, titel: 'Release und Follow-through', fokus: 'wurf', minuten: 35,
    lektion: {
      html: `<p>Der Moment, in dem der Dart die Finger verlässt, heißt <b>Release</b>. Was danach mit deinem Arm passiert, heißt <b>Follow-through</b>. Beides entscheidet über die Höhe deiner Darts mehr als alles andere.</p>
<p><b>Der richtige Release-Zeitpunkt:</b> Der Dart wird losgelassen, während der Unterarm noch beschleunigt – etwa wenn die Hand auf Höhe deines Zielpunkts vor dem Gesicht angekommen ist. Lässt du zu früh los, fliegt der Dart zu hoch. Hältst du zu lange fest, zieht ihn die Hand nach unten. Du musst diesen Zeitpunkt nicht bewusst steuern – er wird durch Wiederholung automatisch. Wichtig ist, dass die Finger sich einfach öffnen, statt den Dart zu „schnippen“.</p>
<p><b>Follow-through – warum er so wichtig ist:</b> Der Dart ist längst weg, warum soll der Arm also noch etwas tun? Weil dein Körper die Bewegung <b>vorplant</b>. Wer innerlich weiß, dass der Arm nach dem Release stoppt, bremst bereits vorher ab – und genau dieses Abbremsen verreißt den Dart. Ein bewusster Follow-through sorgt dafür, dass du durch den Release hindurch gleichmäßig beschleunigst.</p>
<ul>
<li>Der Arm streckt sich vollständig in Richtung Ziel aus.</li>
<li>Die Finger zeigen am Ende auf das Ziel oder leicht darunter.</li>
<li>Du hältst diese Position, bis der Dart im Board steckt („Einfrieren“).</li>
</ul>
<p><b>Typische Fehlerbilder:</b> Ziehst du die Hand nach dem Wurf sofort zurück, landen die Darts oft tief. Fällt die Hand nach dem Release nach unten weg oder dreht seitlich ab, verlierst du Höhe bzw. Richtung. Das Einfrieren macht diese Fehler sichtbar – und deshalb übst du es heute bei jedem einzelnen Dart.</p>`,
      merke: ['Finger öffnen sich – kein Schnippen.', 'Durch den Release hindurch beschleunigen.', 'Arm einfrieren, bis der Dart steckt.']
    },
    aufwaermen: '10 Schattenwürfe mit voll ausgestrecktem Arm am Ende, dann 6 lockere Darts auf die 20.',
    drills: [
      {
        id: 't5-d1', titel: 'Einfrieren',
        wie: `<p><b>30 Darts</b> auf die 20. Nach jedem einzelnen Dart bleibt dein Arm ausgestreckt, bis der Dart steckt und du innerlich „eins“ gezählt hast. Erst dann holst du den nächsten Dart. Zähle die Treffer im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 8, normal: 11, schwer: 15 },
        tipp: 'Zeigt deine Hand nach dem Wurf nach links (Rechtshänder), dreht das Handgelenk ab – lass die Handfläche eher Richtung Boden zeigen und die Finger zum Ziel.'
      },
      {
        id: 't5-d2', titel: 'Finger-Spiegel',
        wie: `<p><b>8 Aufnahmen</b>: Schau nach jedem Dart kurz auf deine eingefrorene Hand. Zeigen die Finger auf dein Ziel? Zähle für dich mit, wie oft ja. Abhaken, wenn bei mindestens der Hälfte der Darts die Finger zum Ziel zeigten.</p>`,
        eingabe: { typ: 'erledigt', label: 'Finger-Spiegel: mind. die Hälfte der Darts sauber durchgezogen' },
        tipp: 'Zeigen die Finger am Ende nach oben, lässt du vermutlich zu spät los und reißt den Arm hoch – lieber weich durch das Ziel strecken.'
      }
    ],
    challenge: {
      id: 't5-c', titel: 'Freeze-Bucket',
      wie: `<p>10 Aufnahmen auf die 20, Punkte zählen. Jeder Dart wird eingefroren. Ein Dart ohne Einfrieren zählt 0 Punkte – sei ehrlich zu dir.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 600 },
      medaillen: { bronze: 170, silber: 230, gold: 300 }
    },
    reflexion: 'Haben sich deine Darts beim Einfrieren in der Höhe verändert? Was sagt dir das über deinen bisherigen Wurf?',
    test: false
  },
  {
    tag: 6, stufe: 1, titel: 'Rhythmus und Routine', fokus: 'rhythmus', minuten: 30,
    lektion: {
      html: `<p>Bisher hast du einzelne Bausteine gelernt: Stand, Griff, Zielen, Wurf, Release. Heute verbinden wir sie zu einem <b>Rhythmus</b>. Denn im Spiel hast du keine Zeit, jedes Detail bewusst zu kontrollieren – die Bausteine müssen automatisch ablaufen.</p>
<p><b>Was ist ein guter Rhythmus?</b> Jeder Dart einer Aufnahme wird im gleichen Tempo vorbereitet und geworfen. Nicht schnell, nicht langsam, sondern <b>gleich</b>. Viele Spieler werfen den ersten Dart bedächtig und die nächsten beiden hektisch hinterher – oder grübeln vor dem dritten Dart ewig. Beides zerstört die Konstanz.</p>
<p><b>Eine einfache Grundroutine für jeden Dart:</b></p>
<ol>
<li>Füße stehen auf der Markierung (nur beim ersten Dart prüfen).</li>
<li>Dart in die Wurfhand, Griff fühlen.</li>
<li>Dart hoch auf die Ziellinie, Blick auf den Zielpunkt.</li>
<li>Kurzes Ausholen, Wurf, Einfrieren.</li>
</ol>
<p>Zähl dabei innerlich mit, zum Beispiel „eins – zwei – drei“: Bei „eins“ hebst du den Dart an, bei „zwei“ holst du aus, bei „drei“ wirfst du. Das klingt mechanisch, aber genau darum geht es: Dein Kopf bekommt eine einfache Aufgabe und funkt der Bewegung nicht dazwischen.</p>
<p><b>Warum Routine?</b> Unser Bewegungsgedächtnis lernt durch Wiederholung unter gleichen Bedingungen. Je ähnlicher die Vorbereitung, desto ähnlicher der Wurf. Außerdem gibt dir die Routine später Halt, wenn du nervös bist: Du konzentrierst dich auf die bekannten Schritte statt auf den Spielstand.</p>
<p>Auch das Darts-Holen gehört dazu: Geh ruhig zum Board, zieh die Darts, geh zurück, stell dich hin. Wer hektisch holt, wirft hektisch weiter.</p>`,
      merke: ['Gleiches Tempo für alle drei Darts.', 'Innerlich zählen: eins – zwei – drei.', 'Routine beruhigt – auch später unter Druck.']
    },
    aufwaermen: '3 Minuten lockere Darts, dabei laut „eins – zwei – drei“ mitzählen.',
    drills: [
      {
        id: 't6-d1', titel: 'Takt-Aufnahmen',
        wie: `<p><b>30 Darts</b> auf die 20, jeder Dart im festen „eins – zwei – drei“-Takt. Zwischen den Darts einer Aufnahme keine Pausen und kein Hetzen. Zähle die Treffer im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 9, normal: 12, schwer: 16 },
        tipp: 'Wird der dritte Dart regelmäßig schlechter, hetzt du – mach vor dem dritten Dart bewusst dieselbe kurze Pause wie vor dem ersten.'
      },
      {
        id: 't6-d2', titel: 'Abholroutine',
        wie: `<p><b>10 Aufnahmen</b>. Nach jeder Aufnahme: ruhig zum Board, Darts ziehen, zurück, auf die Markierung stellen, einmal ausatmen. Erst dann geht es weiter. Abhaken, wenn du die Routine bei allen 10 Aufnahmen eingehalten hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Abholroutine bei 10 Aufnahmen eingehalten' },
        tipp: 'Wenn du nach einer schlechten Aufnahme schneller wirst, ist das Frust – genau dann die Routine besonders langsam ausführen.'
      }
    ],
    challenge: {
      id: 't6-c', titel: 'Rhythmus-Bucket',
      wie: `<p>10 Aufnahmen auf die 20, Punkte zählen, alles im festen Takt. Wenn du aus dem Takt kommst: Dart absetzen, neu ansetzen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 600 },
      medaillen: { bronze: 175, silber: 235, gold: 305 }
    },
    reflexion: 'Welcher der drei Darts ist bei dir am unruhigsten – und woran liegt das?',
    test: false
  },
  {
    tag: 7, stufe: 1, titel: 'Atmung und Ruhe', fokus: 'atmung', minuten: 30,
    lektion: {
      html: `<p>Atmung klingt nach einem Thema für Fortgeschrittene. Ist es aber nicht: Schon ein leicht erhöhter Puls oder angehaltener Atem bringt Spannung in Schultern und Arm – und die siehst du sofort am Board.</p>
<p><b>Was beim Werfen passiert:</b> Jeder Atemzug bewegt deinen Brustkorb und damit minimal auch Schulter und Arm. Werfen während des Einatmens ist deshalb ungünstig. Die meisten Spieler kommen am besten zurecht, wenn sie <b>vor dem Wurf ruhig ausatmen</b> und in der kurzen, natürlichen Atempause danach werfen. Sportschützen nutzen dasselbe Prinzip.</p>
<p><b>So geht es konkret:</b></p>
<ol>
<li>Auf die Markierung stellen, Dart in der Hand.</li>
<li>Ruhig durch die Nase einatmen, während du den Dart anhebst.</li>
<li>Langsam ausatmen, Blick auf den Zielpunkt.</li>
<li>In der natürlichen Pause nach dem Ausatmen: ausholen und werfen.</li>
</ol>
<p>Wichtig: <b>Nicht krampfhaft die Luft anhalten.</b> Die Pause soll sich ergeben, nicht erzwungen werden. Halte sie maximal zwei bis drei Sekunden. Wer länger braucht, setzt den Dart ab und beginnt neu.</p>
<p><b>Atmung als Reset:</b> Nach einer schlechten Aufnahme, bei Ärger oder Nervosität hilft ein bewusster tiefer Atemzug, bevor du wieder an die Linie gehst. Eine bewährte Technik ist die „Box-Atmung“: vier Sekunden ein, vier halten, vier aus, vier halten. Zwei Runden genügen, um den Puls spürbar zu senken.</p>
<p>Heute testest du außerdem, wie du mit erhöhtem Puls wirfst. Das simuliert die Aufregung eines echten Spiels – und zeigt dir, wie gut deine Atmung dich zurückholt.</p>`,
      merke: ['Ausatmen, dann in der Atempause werfen.', 'Nie krampfhaft die Luft anhalten.', 'Ein tiefer Atemzug ist dein Reset-Knopf.']
    },
    aufwaermen: 'Zwei Runden Box-Atmung (4-4-4-4), dann 2 Minuten lockere Darts auf die 20.',
    drills: [
      {
        id: 't7-d1', titel: 'Ein Atemzug pro Dart',
        wie: `<p><b>30 Darts</b> auf die 20. Vor jedem Dart einmal ruhig ein- und ausatmen, dann in der Pause werfen. Zähle die Treffer im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 9, normal: 12, schwer: 16 },
        tipp: 'Wirst du dabei schwindelig oder verkrampfst, atmest du zu tief – ein ganz normaler Atemzug genügt.'
      },
      {
        id: 't7-d2', titel: 'Box-Atmung als Reset',
        wie: `<p>Wirf <b>6 Aufnahmen</b>. Nach jeder Aufnahme, die dich ärgert (oder spätestens nach der dritten), machst du zwei Runden Box-Atmung, bevor du weiterwirfst. Abhaken, wenn du die Technik mindestens zweimal bewusst eingesetzt hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Box-Atmung mind. zweimal als Reset genutzt' },
        tipp: 'Fühlt sich die Box-Atmung hektisch an, verkürze auf 3 Sekunden pro Phase – Hauptsache gleichmäßig.'
      }
    ],
    challenge: {
      id: 't7-c', titel: 'Puls hoch, Hand ruhig',
      wie: `<p>5 Runden: Mach <b>15 Hampelmänner</b> (oder 10 Kniebeugen), geh an die Linie, nimm dir einen ruhigen Atemzug und wirf eine Aufnahme auf die 20. Zähle die Punkte aller 5 Aufnahmen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte aus 5 Aufnahmen mit erhöhtem Puls', max: 300 },
      medaillen: { bronze: 90, silber: 120, gold: 160 }
    },
    reflexion: 'Wie stark hat der erhöhte Puls deinen Wurf verändert – und hat der Atemzug davor geholfen?',
    test: false
  },
  {
    tag: 8, stufe: 1, titel: 'Erste Gruppierung auf die 20', fokus: 'gruppierung', minuten: 35,
    lektion: {
      html: `<p>Heute kommt der wichtigste Perspektivwechsel deines Trainings: <b>Gruppierung ist wichtiger als Treffer.</b></p>
<p>Stell dir zwei Spieler vor. Spieler A wirft drei Darts: einer in die Triple 20, einer in die 12, einer in die 18. Spieler B wirft drei Darts dicht nebeneinander in die Single 1. Wer ist besser? Kurzfristig hat A mehr Punkte. Aber B hat einen <b>wiederholbaren Wurf</b> – er muss nur seinen Zielpunkt etwas verschieben oder einen kleinen Fehler korrigieren. A hat dagegen Glück gehabt.</p>
<p><b>Was dir deine Gruppe verrät:</b></p>
<ul>
<li><b>Eng, aber neben dem Ziel:</b> Deine Technik ist konstant, nur ein systematischer Fehler (Stand, Ausrichtung, Release) verschiebt alles. Gut lösbar!</li>
<li><b>Senkrecht verteilt</b> (oben – unten): Release-Zeitpunkt oder Tempo schwanken.</li>
<li><b>Waagerecht verteilt</b> (links – rechts): Ellenbogen, Schulter oder Handgelenk arbeiten seitlich mit.</li>
<li><b>Überall verteilt:</b> Grundlagen wie Stand und Griff sind noch nicht fest – zurück zu den Tagen 1 und 2.</li>
</ul>
<p><b>Die „Fächer“-Zone:</b> Bei der 20 sind die Nachbarn die 1 (rechts) und die 5 (links). Wer auf die 20 zielt und leicht streut, landet dort. Für den Anfang ist es ein Erfolg, wenn alle drei Darts im Fächer 5–20–1 stecken. Dieser Bereich wird nach und nach kleiner, bis deine Darts fast nur noch im 20er-Segment landen.</p>
<p><b>Warum der Fokus jetzt?</b> Wenn du Gruppierung trainierst, trainierst du Wiederholbarkeit – und aus Wiederholbarkeit entsteht später automatisch Treffsicherheit. Schau dir ab heute nach jeder Aufnahme an, <b>wie</b> die Darts beieinanderstecken, nicht nur wie viele Punkte es sind. Stecken sie eng, aber falsch? Dann hast du heute schon etwas richtig gemacht.</p>`,
      merke: ['Eng daneben ist besser als zufällig drin.', 'Die Form der Gruppe verrät deinen Fehler.', 'Erst der Fächer 5–20–1, dann das Segment.']
    },
    aufwaermen: '3 Minuten auf die 20, nach jeder Aufnahme die Form der Gruppe kurz ansehen (senkrecht, waagerecht, verteilt?).',
    drills: [
      {
        id: 't8-d1', titel: 'Fächer-Aufnahmen',
        wie: `<p><b>15 Aufnahmen</b> auf die 20. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im Bereich 5–20–1 stecken (jeweils Single, Double oder Triple).</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit allen 3 Darts in 5, 20 oder 1 (von 15)', max: 15 },
        ziel: { leicht: 3, normal: 5, schwer: 8 },
        tipp: 'Fliegt immer wieder ein Dart in die 12 oder 18, dreht dein Handgelenk beim Release – halte die Hand gerade wie beim Einfrieren.'
      },
      {
        id: 't8-d2', titel: 'Gruppen-Tagebuch',
        wie: `<p><b>30 Darts</b> auf die 20. Notiere nach jeder Aufnahme kurz die Form der Gruppe: E (eng), S (senkrecht verteilt), W (waagerecht verteilt) oder V (verteilt). Zähle außerdem die Treffer im 20er-Segment – die trägst du ein.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 9, normal: 12, schwer: 16 },
        tipp: 'Überwiegt S, prüfe deinen Follow-through (Tag 5); überwiegt W, prüfe den Ellenbogen (Tag 4).'
      }
    ],
    challenge: {
      id: 't8-c', titel: 'Fächer-Bucket',
      wie: `<p>10 Aufnahmen auf die 20, Punkte zählen. Bonusregel: Für jede Aufnahme mit allen drei Darts im 20er-Segment gibt es <b>20 Extrapunkte</b>.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 800 },
      medaillen: { bronze: 180, silber: 240, gold: 320 }
    },
    reflexion: 'Welche Gruppenform kam heute am häufigsten vor – und welcher Technik-Tag passt zu diesem Fehlerbild?',
    test: false
  },
  {
    tag: 9, stufe: 1, titel: 'Around the Clock', fokus: 'zielen', minuten: 35,
    lektion: {
      html: `<p><b>Around the Clock</b> ist eines der ältesten und besten Trainingsspiele überhaupt. Die Regeln sind einfach: Du triffst die Zahlen der Reihe nach von <b>1 bis 20</b>. Erst wenn die aktuelle Zahl getroffen ist, geht es zur nächsten. Du zählst, wie viele Darts du insgesamt brauchst. In der Grundform zählt jeder Treffer im Segment – Single, Double oder Triple.</p>
<p><b>Warum dieses Spiel so wertvoll ist:</b></p>
<ul>
<li>Du triffst <b>jedes Segment</b> des Boards, nicht nur die 20. Im Spiel musst du später überall hin – zum Beispiel für Checkouts.</li>
<li>Du lernst, deinen Zielpunkt zu verschieben, <b>ohne den Stand zu verändern</b>. Die Füße bleiben auf der Markierung, nur Oberkörper und Arm richten sich neu aus.</li>
<li>Du bekommst eine klare Zahl, die du über Wochen vergleichen kannst.</li>
</ul>
<p><b>Die Tücken:</b> Die Zahlen auf der linken Seite (z. B. 16, 8, 11) und rechts (6, 10) fühlen sich für viele Rechtshänder ungewohnt an. Bei den unteren Zahlen (3, 17, 19) ist der Unterarm-Winkel anders: Du setzt den Dart etwas tiefer an, behältst aber dieselbe Bewegung. Linkshänder empfinden oft die rechte Boardseite als schwieriger.</p>
<p><b>Zielpunkt-Tipp:</b> Ziele bei Around the Clock auf die Mitte eines <b>großen Single-Feldes</b> statt aufs Triple. Am breitesten ist das Segment im äußeren Single-Feld zwischen Triple- und Doppelring.</p>
<p><b>Mentaler Aspekt:</b> Bleibst du an einer Zahl hängen, wird es zäh. Das ist Absicht: Genau hier trainierst du Geduld. Bleib in deiner Routine, atme durch, und behandle jeden Dart wie den ersten. Wer nach fünf Fehlwürfen hektisch wird, braucht meist noch fünf weitere.</p>
<p>Richtwert: Freizeitspieler brauchen oft 70 bis 100 Darts. Unter 60 Darts bist du für Stufe 1 richtig gut unterwegs.</p>`,
      merke: ['1 bis 20 der Reihe nach, Darts zählen.', 'Füße bleiben – nur der Oberkörper richtet sich neu aus.', 'Hängen bleiben ist Geduldstraining.']
    },
    aufwaermen: 'Je 3 Darts auf 20, 6, 3 und 11 – einmal um das Board, um alle Richtungen zu spüren.',
    drills: [
      {
        id: 't9-d1', titel: 'Halbe Uhr (1–10)',
        wie: `<p>Around the Clock nur von <b>1 bis 10</b>. Jeder Treffer im Segment zählt. Zähle die Darts, die du brauchst.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–10' },
        ziel: { leicht: 40, normal: 30, schwer: 22 },
        tipp: 'Verfehlst du die 6 und 10 regelmäßig nach unten, kippt dein Oberkörper zur Seite – dreh dich nur leicht aus der Hüfte.'
      },
      {
        id: 't9-d2', titel: 'Schwache Zahlen finden',
        wie: `<p>Spiel zusätzlich zur Halben Uhr einmal locker die Zahlen <b>11 bis 20</b> durch und notiere bei beiden Durchgängen, an welchen Zahlen du mehr als 4 Darts gebraucht hast. Wirf danach auf deine zwei schwächsten Zahlen je <b>9 Darts</b>. Abhaken, wenn du deine Problemzahlen kennst und geübt hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Zwei schwächste Zahlen ermittelt und je 9 Darts geübt' },
        tipp: 'Bei Zahlen links oben (14, 9, 12) zieht der Ellenbogen oft nach außen – Oberarm ruhig halten.'
      }
    ],
    challenge: {
      id: 't9-c', titel: 'Around the Clock 1–20',
      wie: `<p>Das komplette Spiel von <b>1 bis 20</b>, jeder Treffer im Segment zählt. Zähle alle Darts bis zum Treffer auf die 20.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–20' },
      medaillen: { bronze: 90, silber: 70, gold: 55 }
    },
    reflexion: 'An welcher Zahl bist du am längsten hängen geblieben – und was ist in deinem Kopf passiert, während du dort festhingst?',
    test: false
  },
  {
    tag: 10, stufe: 1, titel: 'Scoring-Grundlagen: Warum die Triple 20?', fokus: 'scoring', minuten: 35,
    lektion: {
      html: `<p>Im Spiel 501 musst du zuerst Punkte machen, bevor du ans Checken denkst. Diese Phase heißt <b>Scoring</b>. Heute verstehst du, worauf man zielt – und warum.</p>
<p><b>Die Triple 20</b> ist mit 60 Punkten das höchste Einzelfeld. Drei Darts in die T20 ergeben die Höchstaufnahme von 180. Deshalb zielen fast alle Spieler beim Scoring auf die T20. Aber Achtung: Die Nachbarn der 20 sind die <b>1</b> und die <b>5</b>. Ein knapper Fehlwurf kostet viele Punkte.</p>
<p><b>Die Alternative T19</b> (57 Punkte): Ihre Nachbarn sind die <b>7</b> und die <b>3</b>. Ein Fehlwurf zur Seite ist bei der 19 also etwas weniger teuer. Deshalb nutzen viele Spieler die 19 als zweites Scoring-Feld – vor allem, wenn die T20 durch eigene Darts blockiert ist. Dazu später mehr in Stufe 2.</p>
<p><b>Warum du trotzdem auf die T20 zielst, wenn du sie selten triffst:</b></p>
<ul>
<li>Ein Dart, der die T20 knapp verfehlt, landet meist in der Single 20 – immer noch 20 Punkte.</li>
<li>Wer auf die Single 20 zielt, streut genauso, landet aber seltener im Triple.</li>
<li>Dein Training wird spezifischer: Die T20 ist das Feld, auf das du im Spiel am häufigsten wirfst.</li>
</ul>
<p><b>Realistische Erwartungen:</b> Die meisten Freizeitspieler treffen die T20 bei weniger als jedem zehnten Dart. Das ist normal! Dein Average (Durchschnitt pro Aufnahme mit drei Darts) wird vor allem durch <b>konstante Single 20</b> und <b>wenige Ausreißer in die 1 und 5</b> bestimmt. Ein Spieler, der nur Single 20 trifft, hat einen Average von 60 – das ist mehr, als viele Kneipenspieler schaffen.</p>
<p>Heute vergleichst du 20 und 19 direkt. Vielleicht entdeckst du, dass dir eines der beiden Felder besser liegt. Beides zu beherrschen, macht dich flexibel.</p>`,
      merke: ['Auf die T20 zielen, von der Single 20 leben.', 'Nachbarn: 20 → 1 und 5, 19 → 7 und 3.', 'Konstanz schlägt einzelne Triples.']
    },
    aufwaermen: '2 Minuten auf die T20, dann 1 Minute auf die T19 – jeweils lockere Aufnahmen ohne Zählen.',
    drills: [
      {
        id: 't10-d1', titel: '20er-Scoring',
        wie: `<p><b>10 Aufnahmen</b> auf die T20. Zähle die tatsächlichen Punkte jeder Aufnahme und notiere sie einzeln.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen auf die 20', max: 1800 },
        ziel: { leicht: 180, normal: 240, schwer: 310 },
        tipp: 'Landen viele Darts in der 5, ziehst du den Arm leicht nach links (Rechtshänder) – Ellenbogen nicht nach innen klappen lassen.'
      },
      {
        id: 't10-d2', titel: '19er-Scoring',
        wie: `<p><b>10 Aufnahmen</b> auf die T19. Punkte zählen und mit dem 20er-Wert vergleichen. Wo ist dein Trefferbild enger?</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen auf die 19', max: 1710 },
        ziel: { leicht: 170, normal: 230, schwer: 290 },
        tipp: 'Landen die Darts oberhalb der T19 Richtung Bull, setzt du den Dart zu hoch an – Ansatzpunkt etwas absenken, Bewegung gleich lassen.'
      }
    ],
    challenge: {
      id: 't10-c', titel: 'Scoring-Marathon',
      wie: `<p><b>15 Aufnahmen</b> Scoring. Du entscheidest vor jeder Aufnahme frei: T20 oder T19 – aber nicht innerhalb einer Aufnahme wechseln. Gesamtpunkte zählen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
      medaillen: { bronze: 270, silber: 350, gold: 440 }
    },
    reflexion: 'Liegt dir die 20 oder die 19 besser? Woran machst du das fest – Punkte, Gefühl oder Gruppierung?',
    test: false
  },
  {
    tag: 11, stufe: 1, titel: 'Doppel kennenlernen', fokus: 'doppel', minuten: 35,
    lektion: {
      html: `<p>Im Standardspiel 501 musst du das Leg mit einem <b>Doppel</b> beenden (Double Out). Das heißt: Dein letzter Dart muss im äußeren schmalen Ring landen und den Rest exakt auf null bringen. Heute lernst du die wichtigsten Doppel kennen.</p>
<p><b>Die Klassiker:</b></p>
<ul>
<li><b>D20 (40 Punkte)</b>: ganz oben, direkt über deinem Scoring-Feld. Viele Legs laufen auf 40 Rest hinaus, weil man ohnehin auf die 20 wirft.</li>
<li><b>D16 (32 Punkte)</b>: links unten. Sehr beliebt – warum, siehst du gleich.</li>
<li><b>D8 (16 Punkte)</b>: links, knapp unter der Waagerechten.</li>
</ul>
<p><b>Das Geheimnis der 32:</b> Wirfst du auf D16 und triffst nur die Single 16, bleiben 16 Punkte – das ist D8. Triffst du dort die Single 8, bleiben 8 – D4. Danach D2, dann D1. Die 32 lässt sich also <b>fünfmal halbieren</b>, und nach jedem Single-Treffer hast du wieder ein Doppel übrig. Deshalb sagen viele Spieler, die 32 sei der ideale Rest. Bei der 40 klappt das ähnlich (40 → 20 → 10 → 5), aber nach D5 wird es ungerade.</p>
<p><b>Wo zielst du hin?</b> Bei den Doppeln wird oft die Mitte des Doppelfeldes anvisiert. Ein Dart, der zu weit außen landet, verlässt die Punktefläche und zählt 0 – das ist kein Drama, denn er verändert deinen Rest nicht. Ein Dart, der nach innen in die Single fällt, verringert den Rest dagegen um die Single-Zahl.</p>
<p><b>Ehrliche Erwartung:</b> Doppelfelder sind schmal. In Stufe 1 ist es ganz normal, wenn du nur jeden 15. bis 20. Dart ins Doppel bringst. Heute geht es nicht um Quote, sondern darum, das Gefühl für den äußeren Ring zu entwickeln. Die Doppelquote wächst mit jeder Stufe dieses Kurses.</p>
<p>Ganz wichtig: Auch auf Doppel bleibt alles gleich – Stand, Griff, Rhythmus, Follow-through. Nur der Zielpunkt ändert sich.</p>`,
      merke: ['Leg-Ende im 501: immer mit einem Doppel.', '32 → 16 → 8 → 4 → 2: die perfekte Halbierungs-Kette.', 'Außen vorbei kostet nichts, innen vorbei verändert den Rest.']
    },
    aufwaermen: 'Je 6 lockere Darts auf D20, D16 und D8 – einfach den äußeren Ring ansehen und anvisieren.',
    drills: [
      {
        id: 't11-d1', titel: 'Doppel-Zone 20',
        wie: `<p><b>21 Darts</b> auf die D20. Gezählt wird jeder Dart, der in der D20 <b>oder</b> im äußeren Single-20-Feld (zwischen Triple- und Double-Ring) landet. So trainierst du die Höhe für das oberste Doppel.</p>`,
        eingabe: { typ: 'treffer', von: 21, label: 'Darts in D20 oder äußerer Single 20 (von 21)' },
        ziel: { leicht: 6, normal: 9, schwer: 12 },
        tipp: 'Fliegen die Darts über das Board hinaus, lässt du zu früh los – zielen und werfen wie auf die T20, nur der Blickpunkt wandert höher.'
      },
      {
        id: 't11-d2', titel: 'D20 und D16',
        wie: `<p><b>30 Darts</b>: 15 auf die D20, dann 15 auf die D16. Zähle alle Doppel-Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer (von 30 Darts)' },
        ziel: { leicht: 1, normal: 2, schwer: 4 },
        tipp: 'Landen Darts bei der D16 oft in der 8 oder 7, richtest du nur den Arm statt den Oberkörper aus – Schulter in die Ziellinie drehen.'
      }
    ],
    challenge: {
      id: 't11-c', titel: 'Doppel-Runde',
      wie: `<p>10 Aufnahmen im Wechsel: Aufnahme 1 auf D20, Aufnahme 2 auf D16, Aufnahme 3 auf D8, dann wieder von vorn (die 10. Aufnahme geht auf D20). Zähle alle Doppel-Treffer.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer (von 30 Darts)' },
      medaillen: { bronze: 1, silber: 2, gold: 4 }
    },
    reflexion: 'Welches Doppel hat sich am „natürlichsten“ angefühlt? Das könnte dein Lieblingsdoppel werden.',
    test: false
  },
  {
    tag: 12, stufe: 1, titel: 'Stufentest: Fundament', fokus: 'test', minuten: 45,
    lektion: {
      html: `<p>Zwölf Tage Training liegen hinter dir – Zeit für eine ehrliche Bilanz. Du hast dir in Stufe 1 das komplette Fundament erarbeitet:</p>
<ul>
<li>einen <b>markierten, stabilen Stand</b> mit dem Gewicht vorn,</li>
<li>einen <b>identischen Griff</b> mit lockerem Druck,</li>
<li>eine klare <b>Ziellinie</b> vor deinem Führungsauge,</li>
<li>die <b>Pendelbewegung</b> aus dem Ellenbogen mit Release und Follow-through,</li>
<li>einen festen <b>Rhythmus</b> und die Atmung als Reset,</li>
<li>den Blick für <b>Gruppierung</b>, Around the Clock, Scoring und die ersten <b>Doppel</b>.</li>
</ul>
<p><b>So läuft der Test:</b> Zuerst wiederholst du den Einstufungstest aus deinem ersten Tag: 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die Triple 20. Tippe auf der Scheibe genau an, wo jeder Dart gelandet ist. Danach folgen die Meilenstein-Drills und eine Abschluss-Challenge.</p>
<p><b>Worauf es ankommt:</b></p>
<ol>
<li><b>Behandle den Test wie ein Spiel.</b> Kein Einwerfen „bis es passt“ – kurz aufwärmen, dann zählt jeder Dart.</li>
<li><b>Vertraue deiner Routine.</b> Stand prüfen, Griff fühlen, Atemzug, Punkt fixieren, werfen, einfrieren. Mehr nicht.</li>
<li><b>Schau auf die Gruppierung.</b> Auch wenn nur 10 Darts im Einstufungstest gezählt werden: Liegen sie enger beieinander als am ersten Tag? Das ist der eigentliche Fortschritt.</li>
</ol>
<p><b>Meilenstein der Stufe:</b> Around the Clock in maximal 65 Darts und mindestens 230 Punkte in 10 Aufnahmen auf die 20. Schaffst du das nicht ganz, ist das kein Rückschritt: Die Akademie passt deinen Plan an und streut gezielte Übungen für deine Schwächen ein. Schaffst du es locker, bist du bereit für Stufe 2 – dort geht es um <b>Konstanz</b>.</p>
<p>Ganz gleich, wie es heute läuft: Vergleiche dich nur mit deinem Tag 1. Genau dafür hast du dir damals die Basislinie notiert.</p>`,
      merke: ['Test = Spiel: kurz aufwärmen, dann zählt jeder Dart.', 'Routine schlägt Nervosität.', 'Vergleiche dich nur mit deinem Tag 1.']
    },
    aufwaermen: '5 Minuten: je 2 Aufnahmen auf T20, T19 und dein Test-Doppel, dann zwei Runden Box-Atmung.',
    drills: [
      {
        id: 't12-d1', titel: 'Meilenstein: Around the Clock',
        wie: `<p>Around the Clock von <b>1 bis 20</b>, jeder Treffer im Segment zählt. Zähle alle Darts. Meilenstein: maximal 65 Darts.</p>`,
        eingabe: { typ: 'darts', label: 'Benötigte Darts für 1–20' },
        ziel: { leicht: 80, normal: 65, schwer: 52 },
        tipp: 'Wenn du an einer Zahl hängst und schneller wirst, setz ab, atme einmal durch und starte deine Routine neu.'
      },
      {
        id: 't12-d2', titel: 'Doppel nach Wahl',
        wie: `<p><b>21 Darts</b> (7 Aufnahmen) auf dein Lieblingsdoppel – gern dasselbe wie im Einstufungstest. Zähle die Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 21, label: 'Treffer auf dein Doppel (von 21 Darts)' },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Fallen alle Fehlwürfe nach innen, zielst du zu vorsichtig – peile die Mitte oder sogar die Außenkante des Doppels an.'
      }
    ],
    challenge: {
      id: 't12-c', titel: 'Meilenstein: 10 Aufnahmen auf die 20',
      wie: `<p>10 Aufnahmen auf die T20, alle Punkte zählen. Meilenstein der Stufe: mindestens <b>230 Punkte</b> (das entspricht einem Average von 23).</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
      medaillen: { bronze: 230, silber: 280, gold: 340 }
    },
    reflexion: 'Vergleiche deine Werte heute mit Tag 1: Was hat sich am meisten verbessert – und welcher Baustein braucht noch Arbeit?',
    test: true
  },
  // ───────────────────────────── STUFE 2 – KONSTANZ ─────────────────────────────
  {
    tag: 13, stufe: 2, titel: 'Gruppierung 2.0: Drei Darts, ein Segment', fokus: 'gruppierung', minuten: 35,
    lektion: {
      html: `<p>Willkommen in Stufe 2! Dein Fundament steht. Ab jetzt geht es nicht mehr darum, <i>wie</i> man wirft, sondern darum, <b>immer gleich</b> zu werfen. Konstanz ist das, was einen Kneipenspieler von einem Ligaspieler unterscheidet.</p>
<p>In Stufe 1 war der Fächer 5–20–1 dein Maßstab. Jetzt schrumpfen wir den Bereich: <b>Alle drei Darts gehören in das 20er-Segment.</b> Das klingt nach einem kleinen Schritt, ist aber ein großer. Das Segment ist auf Höhe der Triple nur gut drei Zentimeter breit.</p>
<p><b>Was eine enge Gruppe ausmacht:</b></p>
<ul>
<li><b>Gleicher Ansatzpunkt:</b> Der Dart startet bei jedem Wurf an derselben Stelle vor dem Gesicht. Schon ein Zentimeter Unterschied beim Ansetzen verändert die Flugbahn.</li>
<li><b>Gleiches Tempo:</b> Wirfst du einen Dart weicher als den anderen, liegen sie übereinander statt nebeneinander.</li>
<li><b>Gleicher Zielpunkt</b> – auch wenn schon Darts im Board stecken. Viele Spieler zielen unbewusst auf den letzten Dart. Bleib bei deinem Punkt in der Mitte der T20.</li>
</ul>
<p><b>Der Umgang mit dem ersten Dart:</b> Landet der erste Dart in der Single 20 unter der Triple, ist die Versuchung groß, für den zweiten Dart höher zu zielen. Mach das in Stufe 2 noch nicht! Korrigieren ist eine Technik für später. Jetzt trainierst du, dass Dart zwei und drei genau dorthin fliegen, wo Dart eins hingeflogen ist. Erst wenn das klappt, kannst du gezielt verschieben.</p>
<p><b>Warum dieser Fokus?</b> Eine enge Gruppe auf der Single 20 bedeutet einen sicheren Average von 50 bis 60. Und jede Gruppe, die eng genug ist, schneidet irgendwann die Triple. Viele 100er-Aufnahmen sind nichts anderes als eine enge Gruppe, die an der richtigen Stelle liegt.</p>
<p>Heute zählen wir deshalb erstmals „volle Aufnahmen“: Aufnahmen, in denen alle drei Darts im Segment stecken.</p>`,
      merke: ['Gleicher Ansatzpunkt, gleiches Tempo, gleicher Zielpunkt.', 'Noch nicht korrigieren – erst wiederholen.', 'Enge Gruppe auf der Single 20 = Average 50+.']
    },
    aufwaermen: '3 Minuten auf die T20, dabei bewusst auf den identischen Ansatzpunkt vor dem Gesicht achten.',
    drills: [
      {
        id: 't13-d1', titel: 'Segment-Serie',
        wie: `<p><b>30 Darts</b> auf die T20. Zähle jeden Dart im 20er-Segment. Der Zielpunkt bleibt die ganze Zeit die Mitte der Triple – egal, wo die vorherigen Darts stecken.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 13, normal: 16, schwer: 20 },
        tipp: 'Stecken Dart 2 und 3 oft direkt neben Dart 1, zielst du auf den Dart statt auf deinen Punkt – Blick bewusst zurück zur Triple-Mitte.'
      },
      {
        id: 't13-d2', titel: 'Volle Aufnahmen',
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im 20er-Segment stecken.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 3 Darts im 20er-Segment (von 20)', max: 20 },
        ziel: { leicht: 2, normal: 4, schwer: 6 },
        tipp: 'Fällt meist der dritte Dart heraus, wird dein Tempo zum Ende hin schneller – alle drei Darts im gleichen Takt.'
      }
    ],
    challenge: {
      id: 't13-c', titel: 'Konstanz-Bucket',
      wie: `<p>10 Aufnahmen auf die T20, Punkte zählen. Für jede volle Aufnahme (3 Darts im Segment) gibt es <b>20 Bonuspunkte</b>.</p>`,
      eingabe: { typ: 'punkte', label: 'Punkte inkl. Bonus nach 10 Aufnahmen', max: 2000 },
      medaillen: { bronze: 340, silber: 410, gold: 490 }
    },
    reflexion: 'Hast du heute gemerkt, wann du den Zielpunkt unbewusst verschoben hast? Was hat dich dazu verleitet?',
    test: false
  },
  {
    tag: 14, stufe: 2, titel: 'Deine Pre-Shot-Routine', fokus: 'mental', minuten: 35,
    lektion: {
      html: `<p>In Stufe 1 hast du einen Grundrhythmus gelernt. Jetzt baust du daraus deine persönliche <b>Pre-Shot-Routine</b>: eine feste Abfolge, die du vor <b>jeder Aufnahme</b> ausführst – im Training genauso wie im Turnier.</p>
<p><b>Warum sie so mächtig ist:</b> Druck entsteht im Kopf, wenn Gedanken auftauchen wie „Jetzt bloß nicht verwerfen“ oder „Ich brauche die 40“. Eine Routine gibt deinem Kopf eine Aufgabe, die du schon hundertfach erledigt hast. Das schafft Vertrautheit und schiebt die störenden Gedanken beiseite. Zugleich sorgt sie dafür, dass dein Körper jedes Mal unter denselben Bedingungen startet.</p>
<p><b>Bausteine einer guten Routine:</b></p>
<ol>
<li><b>Stand setzen:</b> vorderer Fuß auf die Markierung, Gewicht nach vorn.</li>
<li><b>Ziel festlegen:</b> Sag dir innerlich klar das Feld an, z. B. „T20“ oder „D16“. Nicht „irgendwo oben“.</li>
<li><b>Atemzug:</b> ein, langsam aus.</li>
<li><b>Griff prüfen:</b> kurzer Blick oder ein bewusstes Fühlen des Schwerpunkts.</li>
<li><b>Punkt fixieren:</b> der Blick saugt sich am Zielpunkt fest.</li>
<li><b>Wurf und Einfrieren.</b></li>
</ol>
<p>Zwischen den drei Darts einer Aufnahme verkürzt sich das auf Griff, Punkt, Wurf. Die komplette Routine läuft vor dem ersten Dart und immer dann, wenn du aus dem Rhythmus gekommen bist.</p>
<p><b>Halte sie kurz.</b> Eine Routine von 20 Sekunden ist keine Hilfe, sondern eine Belastung. Fünf bis zehn Sekunden vor dem ersten Dart sind ein guter Richtwert. Wichtig ist nicht die Länge, sondern dass sie <b>immer gleich</b> abläuft.</p>
<p><b>Schreib sie auf.</b> Ernsthaft: Eine Routine, die nur „ungefähr“ existiert, wird unter Druck als Erstes vergessen. Formuliere sie in wenigen Stichworten und übe sie heute bewusst – bis sie sich nach dir anfühlt.</p>`,
      merke: ['Gleiche Routine vor jeder Aufnahme – Training wie Turnier.', 'Ziel klar ansagen, nicht „irgendwo oben“.', 'Kurz halten: 5–10 Sekunden.']
    },
    aufwaermen: '2 Minuten lockere Darts auf die 20, dann je 1 Aufnahme auf T20, T19 und D16.',
    drills: [
      {
        id: 't14-d1', titel: 'Routine aufschreiben und einschleifen',
        wie: `<p>Schreib deine Pre-Shot-Routine in maximal sechs Stichworten auf. Wirf dann <b>10 Aufnahmen</b> auf die T20 und führe sie vor jeder Aufnahme vollständig aus – wenn möglich laut gesprochen. Abhaken, wenn die Routine steht und du sie 10-mal sauber durchgezogen hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Routine notiert und 10-mal ausgeführt' },
        tipp: 'Wenn du Schritte vergisst, ist die Routine zu lang – streiche den unwichtigsten Schritt.'
      },
      {
        id: 't14-d2', titel: 'Routine auf die Triple',
        wie: `<p><b>30 Darts</b> auf die T20, jede Aufnahme mit vollständiger Routine. Diesmal zählen nur <b>Triple-20-Treffer</b>.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer in der Triple 20 (von 30 Darts)' },
        ziel: { leicht: 1, normal: 3, schwer: 5 },
        tipp: 'Wirst du bei einem Triple-Treffer aufgeregt und wirfst den nächsten Dart schneller, bleib stur in deiner Routine – auch Erfolg darf den Takt nicht ändern.'
      }
    ],
    challenge: {
      id: 't14-c', titel: 'Routine-Dutzend',
      wie: `<p><b>12 Aufnahmen</b> auf die T20, jede mit vollständiger Routine. Gesamtpunkte zählen. Hast du die Routine einmal ausgelassen, wird die Aufnahme mit 0 gewertet.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 400, silber: 480, gold: 560 }
    },
    reflexion: 'Welcher Schritt deiner Routine beruhigt dich am meisten – und welcher fühlt sich noch fremd an?',
    test: false
  },
  {
    tag: 15, stufe: 2, titel: 'Konstant 60 und mehr', fokus: 'scoring', minuten: 40,
    lektion: {
      html: `<p>Eine 60er-Aufnahme – also mindestens drei Single-20 oder eine Triple mit etwas Rest – ist die Grundwährung im Darts. Wer konstant 60 wirft, spielt einen Average von 60 und gewinnt die meisten Spiele im Freizeitbereich. Heute trainierst du genau das: <b>keine Glanzlichter, sondern Verlässlichkeit.</b></p>
<p><b>Warum „Mindestscore“ wichtiger ist als „Höchstscore“:</b> Dein Average wird stärker durch schwache Aufnahmen nach unten gezogen als durch eine einzelne 100 nach oben. Beispiel: Eine Aufnahme mit 100 und eine mit 20 ergeben im Schnitt 60. Zwei Aufnahmen mit je 60 ergeben ebenfalls 60 – aber ohne das Risiko. Gute Spieler zeichnen sich durch <b>wenige Ausreißer nach unten</b> aus.</p>
<p><b>Die teuersten Fehler beim Scoring:</b></p>
<ul>
<li><b>Darts in der 1 oder 5:</b> Sie kosten jeweils 15 bis 19 Punkte gegenüber einer Single 20. Meist liegt hier ein Richtungsfehler vor (Ellenbogen, Handgelenk).</li>
<li><b>Darts über der Double 20:</b> Sie zählen null. Oft lässt du zu früh los oder wirfst zu hart.</li>
<li><b>Der „Frustdart“:</b> Nach zwei schwachen Darts wird der dritte hastig geworfen. Genau hier hilft deine Routine.</li>
</ul>
<p><b>So denkst du beim Scoring:</b> Jede Aufnahme bekommt die gleiche Aufmerksamkeit, egal wie die letzte war. Eine 26 (die berühmte Kombination 20, 5, 1) ist ärgerlich, aber sie ist Vergangenheit. Der nächste Dart weiß nichts davon.</p>
<p><b>Realistischer Maßstab für Stufe 2:</b> Etwa jede dritte bis vierte Aufnahme mit 60 oder mehr ist ein gutes Ziel. Noch wichtiger ist die Zahl der Aufnahmen <b>unter 40</b> – diese wollen wir Woche für Woche reduzieren. Heute misst du beides.</p>`,
      merke: ['Verlässlichkeit schlägt Glanzlichter.', 'Wenige Ausreißer nach unten = hoher Average.', 'Der nächste Dart weiß nichts vom letzten.']
    },
    aufwaermen: '3 Minuten auf die T20 mit vollständiger Pre-Shot-Routine vor jeder Aufnahme.',
    drills: [
      {
        id: 't15-d1', titel: '60er-Jagd',
        wie: `<p><b>20 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>60 oder mehr Punkten</b>. Notiere zusätzlich jede Aufnahme unter 40.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 60+ Punkten (von 20)', max: 20 },
        ziel: { leicht: 3, normal: 5, schwer: 7 },
        tipp: 'Gehen die 60er vor allem durch Darts in der 1 verloren (Rechtshänder), schiebt der Ellenbogen nach außen – Oberarm ruhig halten.'
      },
      {
        id: 't15-d2', titel: 'Keine Ausreißer',
        wie: `<p><b>15 Aufnahmen</b> auf die T20. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Aufnahmen mit 40+ Punkten (von 15)', max: 15 },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Kommt die schwache Aufnahme fast immer direkt nach einer schwachen, nimm nach jeder Aufnahme unter 40 einen bewussten Reset-Atemzug.'
      }
    ],
    challenge: {
      id: 't15-c', titel: '15er-Scoring',
      wie: `<p><b>15 Aufnahmen</b> auf die T20, Gesamtpunkte zählen. Kein Wechsel auf die 19 erlaubt.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 15 Aufnahmen', max: 2700 },
      medaillen: { bronze: 560, silber: 660, gold: 760 }
    },
    reflexion: 'Wie viele Aufnahmen unter 40 hattest du heute – und gab es ein Muster, wann sie aufgetreten sind?',
    test: false
  },
  {
    tag: 16, stufe: 2, titel: 'Doubles Around the Clock', fokus: 'doppel', minuten: 40,
    lektion: {
      html: `<p>Ohne Doppel kein Leg. Und die Wahrheit ist: Viele Spieler mit ordentlichem Scoring verlieren ihre Spiele am Doppel. Ab heute bekommt das Doppeltraining in deinem Plan einen festen Platz.</p>
<p><b>Doubles Around the Clock</b> funktioniert wie das normale Around the Clock, nur dass jede Zahl als <b>Doppel</b> getroffen werden muss: D1, D2, D3 … bis D20, wer mag zum Schluss noch das Bull. Weil das Doppelfeld schmal ist, dauert das spürbar länger – deshalb spielst du heute mit einem festen Dart-Budget und schaust, wie weit du kommst.</p>
<p><b>Was du dabei lernst:</b></p>
<ul>
<li>Jedes Doppel liegt in einem <b>anderen Winkel</b>. Oben (D20) wirfst du wie beim Scoring, nur höher. Seitlich (D6, D11) liegt das Doppelfeld senkrecht – dort ist die Breite wichtiger als die Höhe. Unten (D3) ist der Unterarm-Winkel ein anderer.</li>
<li>Du lernst, wie viel <b>Platz</b> du jeweils hast. Bei seitlichen Doppeln ist ein Höhenfehler harmlos, ein Seitenfehler fatal. Bei D20 und D3 ist es umgekehrt.</li>
<li>Du entdeckst Lieblingsdoppel und Problemdoppel – wertvolles Wissen für spätere Checkout-Entscheidungen.</li>
</ul>
<p><b>Zielpunkt:</b> Visiere die Mitte des Doppelfeldes an. Bei Fehlwürfen gilt wie immer: Ein Dart, der außen vorbeigeht, kostet im Spiel keinen Restpunkt. Wer sich aber dauerhaft zu weit nach außen orientiert, trifft das Board nicht mehr – such die Balance.</p>
<p><b>Mentale Seite:</b> Doppeltraining ist zäh. Eine Quote von 10 bis 15 Prozent ist in Stufe 2 völlig normal. Das bedeutet: Auf einen Treffer kommen sechs bis neun Fehlwürfe. Wer das weiß, bleibt gelassen. Feiere jeden Treffer kurz innerlich – und behandle jeden Fehlwurf als neutrale Information.</p>`,
      merke: ['Jedes Doppel hat seinen eigenen Winkel.', 'Seitlich zählt die Breite, oben und unten die Höhe.', '10–15 % Doppelquote ist in Stufe 2 normal.']
    },
    aufwaermen: 'Je 3 Darts auf D20, D6, D3 und D11 – einmal um das Board, um die vier Richtungen zu spüren.',
    drills: [
      {
        id: 't16-d1', titel: 'Oben und unten',
        wie: `<p><b>30 Darts</b> im Wechsel: eine Aufnahme auf die D20, eine auf die D3, insgesamt 10 Aufnahmen. Zähle alle Doppel-Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Doppel-Treffer auf D20/D3 (von 30 Darts)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Fallen die Darts bei der D3 zu tief aus dem Board, beschleunigst du nicht durch – auch bei unteren Zielen voll ausstrecken.'
      },
      {
        id: 't16-d2', titel: 'Seitliche Doppel',
        wie: `<p><b>24 Darts</b>: je 12 auf die D6 (rechts) und die D11 (links). Zähle alle Doppel-Treffer.</p>`,
        eingabe: { typ: 'treffer', von: 24, label: 'Doppel-Treffer auf D6/D11 (von 24 Darts)' },
        ziel: { leicht: 1, normal: 3, schwer: 5 },
        tipp: 'Gehen bei der D11 viele Darts nach innen in die Single, dreht dein Handgelenk beim Release ein – Hand gerade durchziehen.'
      }
    ],
    challenge: {
      id: 't16-c', titel: 'Doubles Around the Clock – 90 Darts',
      wie: `<p>Doubles Around the Clock ab D1: Erst wenn das aktuelle Doppel getroffen ist, geht es weiter. Du hast <b>genau 90 Darts</b> (30 Aufnahmen). Eingetragen wird die höchste Zahl, deren Doppel du getroffen hast (alle 20 geschafft = 20).</p>`,
      eingabe: { typ: 'punkte', label: 'Höchstes getroffenes Doppel nach 90 Darts (0–20)', max: 20 },
      medaillen: { bronze: 6, silber: 10, gold: 14 }
    },
    reflexion: 'Welche Doppel fallen dir leicht, welche schwer? Notiere dir deine Top 3 und Flop 3.',
    test: false
  },
  {
    tag: 17, stufe: 2, titel: 'Umschalten: T20 oder T19?', fokus: 'scoring', minuten: 40,
    lektion: {
      html: `<p>Du wirfst den ersten Dart in die T20, den zweiten direkt davor – und plötzlich ist das Triple <b>blockiert</b>. Der dritte Dart würde an den beiden anderen abprallen oder abgelenkt werden. Was tun? Gute Spieler haben dafür eine klare Regel.</p>
<p><b>Die Blockade erkennen:</b> Eine Blockade liegt vor, wenn ein oder zwei Darts so in oder vor der T20 stecken, dass Schaft oder Flight den Weg zu deinem Zielpunkt verdecken. Das siehst du am besten, wenn du kurz von deiner Abwurfposition aus prüfst, ob das Triple-Feld noch frei sichtbar ist.</p>
<p><b>Die drei Optionen:</b></p>
<ol>
<li><b>Auf die T19 wechseln:</b> Der häufigste Weg. Die 19 liegt unten links neben der 3, weit weg von der Blockade. Ihre Nachbarn sind 7 und 3 – Fehlwürfe sind dort nicht viel teurer als bei der 20.</li>
<li><b>Den Zielpunkt verschieben:</b> Du zielst auf den noch freien Teil der T20, z. B. die linke oder rechte Hälfte. Das erfordert schon gute Kontrolle.</li>
<li><b>Trotzdem draufhalten:</b> Manchmal rutscht ein Dart durch oder lenkt sogar ins Triple ab. Als Strategie ist das aber ein Glücksspiel.</li>
</ol>
<p><b>Unsere Regel für Stufe 2:</b> Wenn dir die T20 verdeckt erscheint, wechselst du für den Rest der Aufnahme auf die T19. Wichtig: Die Entscheidung fällt <b>vor</b> der Routine, nicht während des Ausholens. Wer beim Ausholen noch überlegt, wirft unsicher.</p>
<p><b>Warum das Umschalten trainiert werden muss:</b> Der Wechsel des Zielfeldes bedeutet einen anderen Winkel. Ungeübt kostet er Punkte. Geübt bringt er dir Aufnahmen wie 60 + 20 + 57 = 137 statt 60 + 20 + 1 = 81. Außerdem lernst du, Entscheidungen schnell und sauber zu treffen – eine Fähigkeit, die du später für Checkouts brauchst.</p>
<p>Für Linkshänder gilt dasselbe Prinzip; manche bevorzugen hier als Ausweichfeld auch die T18 rechts oben. Probier aus, was dir liegt.</p>`,
      merke: ['T20 verdeckt? Rest der Aufnahme auf die T19.', 'Entscheidung vor der Routine, nie beim Ausholen.', 'Umschalten ist eine trainierbare Fertigkeit.']
    },
    aufwaermen: '2 Minuten im Wechsel je eine Aufnahme T20 und T19 – um den Winkelwechsel zu spüren.',
    drills: [
      {
        id: 't17-d1', titel: '19er-Scoring',
        wie: `<p><b>10 Aufnahmen</b> auf die T19, Gesamtpunkte zählen. Ziel ist, dass sich die 19 so vertraut anfühlt wie die 20.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen auf die 19', max: 1710 },
        ziel: { leicht: 300, normal: 370, schwer: 440 },
        tipp: 'Landen die Darts oft in der 7 (links), richtest du dich nicht neu aus – Oberkörper minimal zur 19 drehen, Füße bleiben.'
      },
      {
        id: 't17-d2', titel: 'Wechsel-Drill',
        wie: `<p><b>15 Aufnahmen</b>: Die ersten beiden Darts immer auf die T20, der dritte Dart <b>immer</b> auf die T19 – unabhängig von einer Blockade. So trainierst du den schnellen Winkelwechsel. Zähle die Treffer des dritten Darts im 19er-Segment.</p>`,
        eingabe: { typ: 'treffer', von: 15, label: 'Dritter Dart im 19er-Segment (von 15)' },
        ziel: { leicht: 6, normal: 8, schwer: 11 },
        tipp: 'Verfehlt der dritte Dart die 19 oft, wirfst du ihn ohne kurze Neuausrichtung – nimm dir für den Wechsel einen extra Atemzug.'
      }
    ],
    challenge: {
      id: 't17-c', titel: 'Freie Entscheidung',
      wie: `<p><b>12 Aufnahmen</b> Scoring. Start immer auf der T20, Wechsel auf die T19 nur bei echter Blockade. Gesamtpunkte zählen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 420, silber: 500, gold: 580 }
    },
    reflexion: 'Wie oft hast du heute umgeschaltet – und hat sich der Wechsel gelohnt?',
    test: false
  },
  {
    tag: 18, stufe: 2, titel: 'Bob\'s 27', fokus: 'doppel', minuten: 40,
    lektion: {
      html: `<p><b>Bob's 27</b> ist eines der bekanntesten Doppel-Trainingsspiele überhaupt. Es ist hart, ehrlich und genau deshalb so beliebt: Es zeigt dir unbarmherzig, wie sicher deine Doppel wirklich sind.</p>
<p><b>Die Regeln:</b></p>
<ul>
<li>Du startest mit <b>27 Punkten</b>.</li>
<li>Du wirfst der Reihe nach auf <b>D1, D2, D3 … bis D20</b> und zum Schluss auf das <b>Bull</b> – jeweils mit <b>3 Darts</b> pro Runde.</li>
<li>Jeder Treffer bringt dir den <b>Wert des Doppels</b> als Pluspunkte: D1 = 2, D2 = 4, … D20 = 40, Bull = 50.</li>
<li>Triffst du in einer Runde <b>kein einziges Mal</b>, wird dir der Wert des Doppels <b>abgezogen</b>.</li>
<li>Fällst du auf <b>0 oder weniger</b>, ist das Spiel vorbei.</li>
</ul>
<p><b>Beispiel:</b> Du verfehlst D1 (27 − 2 = 25), triffst D2 einmal (25 + 4 = 29), verfehlst D3 (29 − 6 = 23), verfehlst D4 (23 − 8 = 15), verfehlst D5 (15 − 10 = 5) … und jetzt brauchst du die D6 unbedingt.</p>
<p><b>Warum dieses Spiel so wertvoll ist:</b> Bob's 27 trainiert nicht nur alle Doppel, sondern auch <b>Druck</b>. Ab einem niedrigen Punktestand fühlt sich jeder Dart an wie ein Matchdart. Genau das passiert im echten Spiel: Du musst unter Druck treffen. Wer seine Routine hier durchzieht, hat sie auch im Ligaspiel.</p>
<p><b>Ehrliche Einordnung:</b> In Stufe 2 scheiden die meisten Spieler irgendwo zwischen D5 und D12 aus. Das ist kein Versagen, sondern dein Ausgangswert. Einmal komplett durchzuspielen ist für viele ein echtes Ziel für die nächsten Monate. Deshalb tragen wir heute ein, in welcher Runde dein Spiel endete. Überstehst du alles, notiere zusätzlich deine Endpunktzahl – sie ist dann dein neuer Vergleichswert.</p>
<p><b>Taktik:</b> Bei frühen Runden kostet ein Fehlversuch wenig. Nutze sie, um dein Doppel-Gefühl zu finden. Und vergiss nie: Jede Runde ist neu. Ein verpasstes Doppel ist kein Grund, das nächste hektisch zu werfen.</p>`,
      merke: ['Start 27, D1 bis D20 plus Bull, je 3 Darts.', 'Treffer: plus Doppelwert. Kein Treffer: minus Doppelwert.', 'Bei 0 oder weniger ist Schluss.']
    },
    aufwaermen: 'Je 3 Darts auf D1, D2, D3 und D16 – das Gefühl für die ersten Runden und dein Lieblingsdoppel finden.',
    drills: [
      {
        id: 't18-d1', titel: 'Lieblingsdoppel sichern',
        wie: `<p><b>21 Darts</b> auf die D16 (oder dein Lieblingsdoppel aus Tag 16). Zähle die Treffer. So startest du mit Selbstvertrauen in das Spiel.</p>`,
        eingabe: { typ: 'treffer', von: 21, label: 'Doppel-Treffer (von 21 Darts)' },
        ziel: { leicht: 2, normal: 3, schwer: 5 },
        tipp: 'Wenn du nach einem Treffer sofort den nächsten Dart hinterherwirfst und daneben gehst, bleib im Takt – Erfolg ist kein Grund zur Eile.'
      }
    ],
    challenge: {
      id: 't18-c', titel: 'Bob\'s 27',
      wie: `<p>Spiel eine komplette Partie Bob's 27 nach den Regeln aus der Lektion. Trage die Runde ein, in der das Spiel endete: D1 = 1 … D20 = 20, Bull-Runde = 21. Hast du auch das Bull überstanden, trägst du <b>22</b> ein.</p>`,
      eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
      medaillen: { bronze: 7, silber: 10, gold: 14 }
    },
    reflexion: 'Bei welchem Punktestand hast du zum ersten Mal echten Druck gespürt – und was hat sich an deinem Wurf verändert?',
    test: false
  },
  {
    tag: 19, stufe: 2, titel: 'Die Doppel-Kette: D16, D8, D4', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>In Stufe 1 hast du gelernt, warum die 32 so beliebt ist: Sie lässt sich mehrfach halbieren. Heute machst du daraus eine echte Checkout-Fertigkeit – die <b>Doppel-Kette</b>.</p>
<p><b>Das Prinzip:</b> Du hast 32 Rest und drei Darts. Du wirfst auf die D16.</p>
<ul>
<li>Treffer D16: Leg gewonnen.</li>
<li>Single 16: Rest 16. Der nächste Dart geht auf die <b>D8</b>.</li>
<li>Single 8: Rest 8. Der nächste Dart geht auf die <b>D4</b>.</li>
<li>Dart außen vorbei (keine Punkte): Rest bleibt gleich, du wirfst wieder auf dasselbe Doppel.</li>
</ul>
<p>Mit drei Darts hast du so bis zu drei Chancen auf ein Doppel, obwohl du zwischendurch nur die Single erwischst. Das ist der Grund, warum erfahrene Spieler beim Scoring gezielt auf Reste wie 32 oder 40 hinarbeiten.</p>
<p><b>Die 40er-Kette:</b> 40 → D20, bei Single 20 bleibt 20 → D10, bei Single 10 bleibt 10 → D5. Auch hier hast du immer ein Doppel übrig. Nach der Single 5 bleiben allerdings 5 Punkte, und die sind ungerade – dann musst du erst eine Single 1 werfen, um auf D2 zu kommen. Die 32er-Kette ist deshalb noch einen Tick komfortabler.</p>
<p><b>Die gefährliche Seite:</b> Fällt ein Dart in die <b>Nachbarzahl</b>, wird es kompliziert. Zielst du auf D16 und triffst die Single 8, bleiben 24 – noch ein Doppel (D12). Triffst du die Single 7, bleiben 25 – ungerade, du brauchst einen Setup-Dart. Deshalb rechnest du nach jedem Dart neu, bevor du die Routine startest.</p>
<p><b>Merke für alle geraden Reste bis 40:</b> Die Hälfte des Restes ist dein Doppel. 36 = D18, 24 = D12, 38 = D19. Klingt banal, muss unter Druck aber ohne Nachdenken sitzen. Heute trainierst du beide Ketten, bis die Wege automatisch abrufbar sind.</p>`,
      merke: ['Gerader Rest bis 40: Hälfte = Doppel.', '32 → 16 → 8 → 4: nach jeder Single wieder ein Doppel.', 'Nach jedem Dart neu rechnen, dann Routine.']
    },
    aufwaermen: 'Je 3 Darts auf D16, D8 und D4 sowie D20 und D10 – die Stationen der heutigen Ketten.',
    drills: [
      {
        id: 't19-d1', titel: 'Die 40er-Kette',
        wie: `<p><b>10 Durchgänge</b> à 3 Darts. Jeder Durchgang startet bei <b>40 Rest</b>. Spiele nach echten Regeln (Double Out, überwerfen = Bust, Durchgang vorbei). Zähle die Durchgänge, in denen du auscheckst.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Durchgänge (von 10)', max: 10 },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Landest du bei D20 oft in der 5 oder 1, passe nicht den Zielpunkt an, sondern prüfe deinen Ellenbogen – der Fehler ist derselbe wie beim Scoring.'
      },
      {
        id: 't19-d2', titel: 'Gerade Reste bis 40',
        wie: `<p>Wirf je <b>eine Aufnahme</b> (3 Darts) auf folgende Reste: 40, 36, 32, 24, 20, 16, 12, 8, 4, 2. Spiele nach echten Regeln weiter, falls du eine Single triffst. Zähle die gecheckten Reste.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 10)', max: 10 },
        ziel: { leicht: 1, normal: 3, schwer: 4 },
        tipp: 'Wenn du bei der 36 zögerst, welches Doppel dran ist, sprich vor jeder Aufnahme laut das Ziel – „Doppel 18“.'
      }
    ],
    challenge: {
      id: 't19-c', titel: 'Die 32er-Kette',
      wie: `<p><b>10 Durchgänge</b> à 3 Darts, jeder Durchgang startet bei <b>32 Rest</b>. Echte Regeln (Double Out, Bust beendet den Durchgang). Zähle die Checkouts.</p>`,
      eingabe: { typ: 'punkte', label: 'Checkouts von 32 (von 10)', max: 10 },
      medaillen: { bronze: 2, silber: 3, gold: 5 }
    },
    reflexion: 'Wie oft hast du heute nach einer Single noch ausgecheckt? Hat dir die Kette Sicherheit gegeben?',
    test: false
  },
  {
    tag: 20, stufe: 2, titel: 'Tempo und Pausen', fokus: 'rhythmus', minuten: 40,
    lektion: {
      html: `<p>Wie schnell solltest du werfen? Darauf gibt es keine allgemeine Antwort. Manche Spieler werfen ihre drei Darts in wenigen Sekunden, andere nehmen sich deutlich mehr Zeit – beides kann funktionieren. Entscheidend ist, dass du <b>dein</b> Tempo findest und es konstant hältst.</p>
<p><b>Zu schnell erkennst du daran:</b> Die Gruppierung wird schlechter, je länger die Aufnahme dauert. Du merkst Fehler erst, wenn der Dart schon im Board steckt. Nach schwachen Aufnahmen wirst du noch schneller.</p>
<p><b>Zu langsam erkennst du daran:</b> Du zielst und zielst, der Arm wird schwer, Zweifel kommen auf. Du setzt häufig ab. Dein Wurf wirkt verkrampft, besonders auf Doppel.</p>
<p><b>Dein optimales Tempo</b> liegt meist dort, wo du nicht mehr bewusst über den Wurf nachdenkst, aber noch klar dein Ziel siehst. Viele Spieler werfen im Training schneller und im Spiel langsamer – ideal ist, wenn beides gleich ist.</p>
<p><b>Pausen sind ein Werkzeug:</b> Unterscheide zwischen zwei Arten:</p>
<ul>
<li><b>Mikropause</b> (zwei bis drei Sekunden): ein Atemzug, nachdem ein Dart danebengegangen ist, bevor du den nächsten ansetzt. Sie verhindert die Kettenreaktion aus Frust und Hast.</li>
<li><b>Reset-Pause</b> (zehn bis zwanzig Sekunden): Du trittst bewusst von der Linie zurück, atmest durch, schüttelst den Arm aus und startest deine komplette Pre-Shot-Routine neu. Sinnvoll nach mehreren schwachen Aufnahmen oder wenn du merkst, dass deine Gedanken abschweifen.</li>
</ul>
<p><b>Konzentration hat Grenzen:</b> Niemand bleibt eine Stunde lang voll fokussiert. Plane im Training alle 15 bis 20 Minuten eine kurze Pause ein – trinken, Arm lockern, Kopf frei machen. Qualität schlägt Menge. Lieber 30 Minuten konzentriert als 90 Minuten Darts „abarbeiten“.</p>
<p>Heute testest du drei Tempi gegeneinander. Das Ergebnis kann dich überraschen.</p>`,
      merke: ['Nicht schnell oder langsam – gleich.', 'Mikropause nach dem Fehlwurf, Reset-Pause nach der Serie.', 'Qualität schlägt Menge: Pausen einplanen.']
    },
    aufwaermen: '2 Minuten lockere Darts in deinem gewohnten Tempo, dann 1 Minute Arm ausschütteln.',
    drills: [
      {
        id: 't20-d1', titel: 'Tempo-Vergleich',
        wie: `<p>Wirf drei Blöcke à <b>5 Aufnahmen</b> auf die T20: Block 1 bewusst langsam, Block 2 bewusst schnell, Block 3 in deinem „natürlichen“ Tempo. Notiere die Punkte jedes Blocks. Abhaken, wenn du weißt, welches Tempo dir am besten liegt.</p>`,
        eingabe: { typ: 'erledigt', label: 'Drei Tempi verglichen und Ergebnis notiert' },
        tipp: 'Ist das schnelle Tempo überraschend gut, denkst du im Normaltempo vermutlich zu viel nach – lass den Wurf mehr laufen.'
      },
      {
        id: 't20-d2', titel: 'Mikropause',
        wie: `<p><b>30 Darts</b> auf die T20. Nach jedem Dart, der <b>nicht</b> im 20er-Segment landet: ein bewusster Atemzug, bevor du den nächsten ansetzt. Zähle die Treffer im Segment.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment (von 30 Darts)' },
        ziel: { leicht: 14, normal: 17, schwer: 20 },
        tipp: 'Folgt auf einen Fehlwurf oft ein zweiter in dieselbe Richtung, war die Pause zu kurz – erst durchatmen, dann Griff und Punkt neu.'
      }
    ],
    challenge: {
      id: 't20-c', titel: 'Konzentrations-Block',
      wie: `<p><b>20 Aufnahmen</b> auf die T20 am Stück, Gesamtpunkte zählen. Erlaubt ist genau eine Reset-Pause nach freier Wahl.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 20 Aufnahmen', max: 3600 },
      medaillen: { bronze: 740, silber: 870, gold: 1000 }
    },
    reflexion: 'Wann hast du deine Reset-Pause genommen – und hat sie danach einen Unterschied gemacht?',
    test: false
  },
  {
    tag: 21, stufe: 2, titel: 'Checkouts bis 40: ungerade Reste', fokus: 'checkout', minuten: 40,
    lektion: {
      html: `<p>Gerade Reste sind angenehm: Die Hälfte ist das Doppel. Aber oft bleibt ein <b>ungerader Rest</b> stehen, z. B. 37 oder 21. Dann brauchst du zuerst einen <b>Setup-Dart</b>: eine Single, die dir ein gutes Doppel stellt.</p>
<p><b>Die Grundidee:</b> Wähle die Single so, dass dein Lieblingsdoppel übrig bleibt – am besten D16 (32) oder D8 (16), weil diese Reste sich noch halbieren lassen.</p>
<ul>
<li><b>33 bis 39</b> → auf 32 stellen: 39 = 7 + D16, 37 = 5 + D16, 35 = 3 + D16, 33 = 1 + D16.</li>
<li><b>17 bis 31</b> → auf 16 stellen: 31 = 15 + D8, 29 = 13 + D8, 27 = 11 + D8, 25 = 9 + D8, 23 = 7 + D8, 21 = 5 + D8, 19 = 3 + D8, 17 = 1 + D8.</li>
<li><b>9 bis 15</b> → auf 8 stellen: 15 = 7 + D4, 13 = 5 + D4, 11 = 3 + D4, 9 = 1 + D4.</li>
<li><b>3, 5, 7</b> → 3 = 1 + D1, 5 = 1 + D2, 7 = 3 + D2.</li>
</ul>
<p><b>Warum diese Wege?</b> Erstens landest du auf Resten, die du mit der Doppel-Kette weiterspielen kannst. Zweitens ist die Single als Setup ein großes Ziel – du zielst auf das dicke Single-Feld, nicht auf ein Triple. Natürlich gibt es auch andere Wege (z. B. 31 = 7 + D12) – wenn dir ein anderes Doppel besser liegt, darfst du anders stellen. Wichtig ist, dass du <b>vorher</b> weißt, was du tust.</p>
<p><b>Die Nachbar-Falle:</b> Zielst du für die 37 auf die 5 und triffst die 20, bleiben 17 – ungerade, nächster Setup. Triffst du die 12, bleiben 25 – ebenfalls ungerade. Rechne nach jedem Dart neu. Je öfter du das übst, desto schneller sitzt es.</p>
<p><b>Ganz wichtig:</b> Wirf den Setup-Dart mit genauso viel Konzentration wie das Doppel. Viele Checkouts scheitern nicht am Doppel, sondern an einer achtlos geworfenen Single davor.</p>`,
      merke: ['Ungerade? Erst Single stellen, dann Doppel.', 'Wunsch-Reste: 32, 16, 8.', 'Der Setup-Dart verdient volle Konzentration.']
    },
    aufwaermen: 'Je 3 Darts auf die Single 7, 5, 3 und 1 (dickes Single-Feld), dann 3 Darts auf die D16.',
    drills: [
      {
        id: 't21-d1', titel: 'Setup-Präzision',
        wie: `<p><b>20 Darts</b> als Setup-Würfe: Je 5 Darts auf die Single <b>7, 5, 3 und 1</b>. Gezählt wird jeder Dart im richtigen Segment (Single, Double oder Triple – Hauptsache die Zahl stimmt).</p>`,
        eingabe: { typ: 'treffer', von: 20, label: 'Setup-Treffer im Zielsegment (von 20 Darts)' },
        ziel: { leicht: 9, normal: 12, schwer: 15 },
        tipp: 'Die 3 und die 1 liegen an ganz verschiedenen Stellen des Boards – richte dich für jede Zahl neu aus, statt nur den Arm zu verschieben.'
      },
      {
        id: 't21-d2', titel: 'Kopfrechnen am Board',
        wie: `<p>Lass dir 10 zufällige ungerade Reste zwischen 3 und 39 geben (oder schreib sie auf Zettel und zieh blind). Sag vor jeder Aufnahme deinen Weg laut an und wirf ihn. Abhaken, wenn du bei allen 10 Resten einen sinnvollen Weg ohne Zögern genannt hast.</p>`,
        eingabe: { typ: 'erledigt', label: '10 ungerade Reste mit Weg angesagt und geworfen' },
        tipp: 'Stockst du beim Rechnen, merk dir die Grundregel: Rest minus 32 (oder 16, 8) ist deine Single.'
      }
    ],
    challenge: {
      id: 't21-c', titel: 'Checkout-Liste',
      wie: `<p>Je <b>eine Aufnahme</b> (3 Darts) auf diese Reste: 39, 35, 31, 27, 25, 21, 17, 15, 11, 7. Echte Regeln: Double Out, Bust beendet den Versuch. Zähle die gecheckten Reste.</p>`,
      eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 10)', max: 10 },
      medaillen: { bronze: 1, silber: 3, gold: 5 }
    },
    reflexion: 'Woran ist es heute öfter gescheitert – am Setup-Dart oder am Doppel?',
    test: false
  },
  {
    tag: 22, stufe: 2, titel: 'Selbstanalyse: Dein Trefferbild lesen', fokus: 'mental', minuten: 40,
    lektion: {
      html: `<p>Ab einem gewissen Niveau ist kein Trainer mehr bei jedem Wurf dabei. Du musst dein eigener Trainer werden. Dafür brauchst du die Fähigkeit zur <b>Selbstanalyse</b>: Du liest an deinem Trefferbild ab, was in deinem Wurf passiert – und korrigierst gezielt.</p>
<p><b>Die Fehler-Landkarte (Rechtshänder):</b></p>
<ul>
<li><b>Zu tief:</b> Release zu spät, Follow-through bricht ab, Ellenbogen sackt vor dem Wurf ab oder zu wenig Tempo.</li>
<li><b>Zu hoch:</b> Release zu früh, Ellenbogen geht zu früh nach oben, zu viel Kraft.</li>
<li><b>Links (Richtung 5/12):</b> Ellenbogen klappt nach innen, Handgelenk dreht ein oder du stehst zu frontal.</li>
<li><b>Rechts (Richtung 1/18):</b> Ellenbogen wandert nach außen, Schulter ist nicht in der Ziellinie, der Körper dreht mit.</li>
</ul>
<p>Für Linkshänder sind links und rechts vertauscht.</p>
<p><b>Daten statt Gefühl:</b> Das Gefühl täuscht. Viele Spieler glauben, „immer links“ zu werfen, obwohl die Darts eigentlich zu tief sind. Deshalb protokollierst du heute 30 Darts genau. Erst wenn ein Fehlerbild mehrfach auftritt, ist es ein Muster. Ein einzelner Ausreißer sagt nichts.</p>
<p><b>Die Ein-Korrektur-Regel:</b> Ändere immer nur <b>eine Sache</b> auf einmal. Wer gleichzeitig Stand, Griff und Release verändert, weiß hinterher nicht, was geholfen hat. Such dir das häufigste Muster, wähle die wahrscheinlichste Ursache und teste eine Korrektur über mindestens 30 Darts.</p>
<p><b>Dein Trainingstagebuch:</b> Notiere nach jedem Training drei Dinge: einen Messwert (z. B. Punkte aus 10 Aufnahmen), dein häufigstes Fehlerbild und was du dagegen getan hast. Nach zwei Wochen erkennst du Entwicklungen, die dir sonst entgehen würden. Die Akademie speichert deine Messwerte automatisch – das Fehlerbild kennst nur du.</p>`,
      merke: ['Das Trefferbild ist dein Trainer.', 'Erst Muster, dann Korrektur – ein Ausreißer zählt nicht.', 'Immer nur eine Sache ändern.']
    },
    aufwaermen: '3 Minuten auf die T20 mit Pre-Shot-Routine, ohne zu zählen – nur beobachten, wo die Darts landen.',
    drills: [
      {
        id: 't22-d1', titel: '30-Dart-Protokoll',
        wie: `<p><b>30 Darts</b> auf die T20. Notiere nach jedem Dart seine Lage relativ zur Triple: T (getroffen), O (oben), U (unten), L (links), R (rechts) oder Kombinationen wie UL. Werte danach aus: Welches Fehlerbild ist am häufigsten? Abhaken, wenn du dein Hauptmuster benannt hast.</p>`,
        eingabe: { typ: 'erledigt', label: 'Protokoll erstellt und Hauptfehler benannt' },
        tipp: 'Wenn sich kein klares Muster zeigt, ist Streuung dein Thema – dann zurück zu Stand und Griff statt zur Richtung.'
      },
      {
        id: 't22-d2', titel: 'Eine Korrektur',
        wie: `<p>Wähle <b>eine</b> Korrektur passend zu deinem Hauptmuster (siehe Lektion) und wirf damit <b>30 Darts</b> auf die T20. Zähle die Treffer im 20er-Segment und vergleiche das Trefferbild mit dem Protokoll.</p>`,
        eingabe: { typ: 'treffer', von: 30, label: 'Treffer im 20er-Segment mit Korrektur (von 30)' },
        ziel: { leicht: 14, normal: 17, schwer: 20 },
        tipp: 'Wird es mit der Korrektur zuerst schlechter, ist das normal – eine neue Bewegung braucht einige Hundert Wiederholungen.'
      }
    ],
    challenge: {
      id: 't22-c', titel: 'Analyse-Bucket',
      wie: `<p><b>12 Aufnahmen</b> auf die T20 mit deiner Korrektur, Gesamtpunkte zählen.</p>`,
      eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 12 Aufnahmen', max: 2160 },
      medaillen: { bronze: 420, silber: 500, gold: 580 }
    },
    reflexion: 'Hat dein Gefühl zu deinem Trefferbild gepasst – oder hat das Protokoll dich überrascht?',
    test: false
  },
  {
    tag: 23, stufe: 2, titel: 'Matchsimulation: 301 Double Out', fokus: 'match', minuten: 45,
    lektion: {
      html: `<p>Heute bringst du alles zusammen: Scoring, Umschalten, Setup-Darts und die Doppel-Kette. Du spielst <b>301 Double Out</b> gegen dich selbst – das perfekte Format, um Spielsituationen zu üben, ohne gleich ein ganzes 501-Leg zu spielen.</p>
<p><b>Die Regeln:</b> Du startest bei 301 und ziehst die Punkte jeder Aufnahme ab. Beenden musst du exakt auf null, und zwar mit einem Doppel (oder dem Bull, das als Doppel 25 zählt). Wirfst du mehr, als du Rest hast, bleibt 1 Punkt übrig oder erreichst du die Null ohne Doppel, ist es ein <b>Bust</b>: Die ganze Aufnahme zählt nicht, du stehst wieder auf dem Rest vor dieser Aufnahme. Die geworfenen Darts zählen trotzdem.</p>
<p><b>Die zwei Phasen:</b></p>
<ol>
<li><b>Scoring-Phase:</b> Von 301 runter, so schnell wie möglich. T20 als Hauptziel, T19 bei Blockade.</li>
<li><b>Finish-Phase:</b> Ab etwa 60 Rest wird gerechnet. Jetzt geht es darum, sauber auf ein gutes Doppel zu kommen.</li>
</ol>
<p><b>Der Übergang ist der kritischste Moment.</b> Viele Spieler werfen bei 70 Rest weiter stur auf die T20 und landen bei 10 oder bei −50 (Bust). Ein paar einfache Wege für Stufe 2:</p>
<ul>
<li><b>Bis 40 Rest:</b> wie trainiert – gerade Reste direkt aufs Doppel, ungerade erst stellen.</li>
<li><b>41 bis 60:</b> Eine Single stellt dir 40 oder 32: z. B. 52 = 20 + D16, 56 = 16 + D20, 60 = 20 + D20, 48 = 16 + D16, 50 = 18 + D16. Oder anders: Bleibt nach der Single dein Lieblingsdoppel übrig?</li>
<li><b>Über 60:</b> Scoren, aber mitdenken: Hast du z. B. 72 Rest, ist T20 nicht ideal – eine 20 lässt 52, eine T20 lässt 12. Beides ist spielbar.</li>
</ul>
<p><b>Warum 301 so gut trainiert:</b> Du lernst, mitten in der Aufnahme vom Scoring ins Rechnen zu wechseln. Und du merkst, wie sich ein Leg anfühlt, das „läuft“ – oder eines, das am Doppel hängen bleibt. Beides wirst du in echten Spielen erleben.</p>
<p>Ein Richtwert: Bei einem Average von 45 brauchst du rund 16 bis 18 Darts, um von 301 auf einen checkbaren Rest zu kommen. Dazu kommen die Darts aufs Doppel.</p>`,
      merke: ['Bust = Aufnahme zählt nicht, Darts schon.', 'Ab 60 Rest wird gerechnet, nicht mehr nur gescort.', '41–60: Single stellt 40 oder 32.']
    },
    aufwaermen: '3 Minuten Scoring auf die T20, dann je 3 Darts auf D20 und D16.',
    drills: [
      {
        id: 't23-d1', titel: 'Scoring-Phase',
        wie: `<p>Starte bei <b>301</b> und wirf so lange auf die T20 (T19 bei Blockade), bis du <b>60 oder weniger</b> Rest hast. Zähle die benötigten Darts.</p>`,
        eingabe: { typ: 'darts', label: 'Darts von 301 bis Rest ≤ 60' },
        ziel: { leicht: 24, normal: 18, schwer: 15 },
        tipp: 'Gehen viele Aufnahmen durch einen frühen Fehlwurf kaputt, nutze die Mikropause aus Tag 20 auch beim Scoring.'
      },
      {
        id: 't23-d2', titel: 'Finish-Phase 41–60',
        wie: `<p>Je eine Aufnahme (3 Darts) auf diese Reste: 60, 56, 52, 50, 48, 44, 41, 45. Plane vorher den Weg (Single + Doppel), echte Regeln. Zähle die Checkouts.</p>`,
        eingabe: { typ: 'punkte', label: 'Gecheckte Reste (von 8)', max: 8 },
        ziel: { leicht: 1, normal: 2, schwer: 3 },
        tipp: 'Bei 41 und 45 ist der Weg 9 + D16 bzw. 13 + D16 – wer hier blind auf die 20 wirft, steht danach auf einem ungeraden Rest.'
      }
    ],
    challenge: {
      id: 't23-c', titel: '301 Double Out',
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b>. Zähle alle Darts bis zum Checkout, Bust-Darts eingeschlossen.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 45, silber: 36, gold: 30 }
    },
    reflexion: 'Wo hast du im Leg die meisten Darts verloren – beim Scoring, beim Übergang oder am Doppel?',
    test: false
  },
  {
    tag: 24, stufe: 2, titel: 'Stufentest: Konstanz', fokus: 'test', minuten: 50,
    lektion: {
      html: `<p>Stufe 2 ist geschafft! Vergleiche dich einmal mit dem Spieler, der vor zwölf Tagen hier angefangen hat. Du hast in dieser Stufe gelernt:</p>
<ul>
<li>drei Darts in <b>ein Segment</b> zu bringen statt in einen Fächer,</li>
<li>eine <b>Pre-Shot-Routine</b>, die dich bei jeder Aufnahme trägt,</li>
<li>konstant zu scoren und <b>Ausreißer zu vermeiden</b>,</li>
<li>bei Blockaden sauber auf die <b>T19 umzuschalten</b>,</li>
<li>Doppel systematisch zu trainieren – mit <b>Doubles Around the Clock</b> und <b>Bob's 27</b>,</li>
<li>Checkouts bis 40 über die <b>Doppel-Kette</b> und <b>Setup-Darts</b>,</li>
<li>dein Tempo zu steuern, Pausen zu nutzen und dein <b>Trefferbild selbst zu lesen</b>.</li>
</ul>
<p><b>So läuft der Test:</b> Zuerst der Einstufungstest – 5 Darts auf dein Doppel, 5 Darts auf die T20, jeder Dart wird auf der Scheibe eingetragen. Danach folgen die Meilenstein-Drills und ein komplettes 301-Leg als Abschluss.</p>
<p><b>Meilenstein der Stufe:</b> 10 Aufnahmen mit mindestens 420 Punkten, in Bob's 27 mindestens Runde 10 (D10) erreichen und 301 Double Out in maximal 36 Darts.</p>
<p><b>Worauf es heute ankommt:</b></p>
<ol>
<li><b>Routine, Routine, Routine.</b> Heute ist kein Tag für Experimente. Du ziehst das durch, was du trainiert hast.</li>
<li><b>Jede Aufnahme ist neu.</b> Eine schwache Aufnahme im Bucket ist kein Grund, den Rest abzuschreiben.</li>
<li><b>Ehrlich zählen.</b> Ein geschönter Wert hilft dir nicht – die Akademie passt deinen Plan an deine echten Werte an.</li>
</ol>
<p>Erreichst du die Meilensteine, wartet Stufe 3: Dort geht es um höhere Scores, echte Checkout-Wege über 40 und erste Drucksituationen. Fehlt noch etwas, streut dein Plan gezielt Übungen für deine Schwächen ein. Beides ist ein Fortschritt – denn du weißt jetzt genau, woran du arbeitest.</p>`,
      merke: ['Heute keine Experimente: nur Routine.', 'Jede Aufnahme ist neu.', 'Ehrliche Werte machen deinen Plan besser.']
    },
    aufwaermen: '5 Minuten: je 2 Aufnahmen T20 und T19, dann je 3 Darts auf D1, D2, D3 und dein Lieblingsdoppel.',
    drills: [
      {
        id: 't24-d1', titel: 'Meilenstein: 10 Aufnahmen',
        wie: `<p><b>10 Aufnahmen</b> auf die T20 mit voller Routine. Gesamtpunkte zählen. Meilenstein: mindestens <b>420 Punkte</b>.</p>`,
        eingabe: { typ: 'punkte', label: 'Gesamtpunkte nach 10 Aufnahmen', max: 1800 },
        ziel: { leicht: 360, normal: 420, schwer: 500 },
        tipp: 'Wenn eine Aufnahme misslingt, nimm vor der nächsten eine Reset-Pause – nicht schneller werden.'
      },
      {
        id: 't24-d2', titel: 'Meilenstein: Bob\'s 27',
        wie: `<p>Eine Partie <b>Bob's 27</b>. Trage die Runde ein, in der das Spiel endete (D1 = 1 … Bull = 21, alles überstanden = 22). Meilenstein: mindestens <b>Runde 10</b> – das Spiel endet also frühestens an der D10.</p>`,
        eingabe: { typ: 'punkte', label: 'Runde, in der das Spiel endete (1–21, alles überstanden = 22)', max: 22 },
        ziel: { leicht: 8, normal: 10, schwer: 14 },
        tipp: 'Wird es bei niedrigem Punktestand eng, verlängere nicht die Zielzeit, sondern zieh deine normale Routine durch.'
      }
    ],
    challenge: {
      id: 't24-c', titel: 'Meilenstein: 301 Double Out',
      wie: `<p>Ein komplettes Leg <b>301 Double Out</b>, alle Darts zählen (inklusive Bust). Meilenstein: maximal <b>36 Darts</b>.</p>`,
      eingabe: { typ: 'darts', label: 'Benötigte Darts für 301 Double Out' },
      medaillen: { bronze: 42, silber: 36, gold: 30 }
    },
    reflexion: 'Welcher Meilenstein ist dir am leichtesten gefallen, welcher am schwersten – und was nimmst du dir für Stufe 3 vor?',
    test: true
  }
];
