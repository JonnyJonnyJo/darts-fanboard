// Darts-Akademie – Schwächen-Module (v2, siehe docs/KURS-SPEC.md „Version 2“)
// Werden adaptiv in den Plan eingestreut (Tags aus Einstufungs-/Stufentests und verfehlten Zielen).
// Formuliert für Rechtshänder. Die Tags links/rechts beschreiben die Lage auf dem Board; für Linkshänder sind nur die Körperursachen gespiegelt (Hinweis im Text).
// Ursachen-Zuordnungen nach der Fehlerbild-Tabelle in docs/kurs-research/02-technik-mental.md (Teil D, Trainerwissen).
// Zielwerte sind Kurs-Richtwerte für Stufe 1–3 (docs/kurs-research/03-plaene-benchmarks.md), keine Messwerte.

export const schwaechen = {
  tief: {
    titel: 'Pfeile landen zu tief',
    warum: `<p>Deine Darts landen regelmäßig unter dem Ziel – bei der Triple 20 also im inneren Single-Feld Richtung Bull oder sogar darunter. Das ist eines der häufigsten Fehlerbilder überhaupt, und es ist fast immer gut korrigierbar. Wichtig vorweg: Die folgenden Ursachen stammen aus der Trainerpraxis. Sie sind die <i>häufigsten</i> Gründe, nicht die einzig möglichen.</p>
<p><b>Ellenbogen sackt ab.</b> Beim Ausholen sinkt der Ellenbogen nach unten, und der Unterarm wirft den Dart von unten nach vorn. Das passiert oft, wenn die Einheit lang wird und die Schulter ermüdet, oder wenn du vorsichtig wirfst.</p>
<p><b>Zu wenig Tempo.</b> Wer den Dart „hinlegt“, statt ihn zu werfen, gibt ihm einen hohen Bogen und zu wenig Geschwindigkeit. Studien zu Tempo und Genauigkeit zeigen, dass bewusstes Langsamwerden vor allem die Konstanz verändert, kaum aber den mittleren Abstand zum Ziel. Ein zögerlicher Wurf ist also selten die Lösung.</p>
<p><b>Release zu spät.</b> Du hältst den Dart einen Hauch zu lange fest, die Hand ist schon auf dem Weg nach unten, wenn er losgeht. Häufig hängt das mit einem zu festen Griff zusammen.</p>
<p><b>Kein Durchschwingen.</b> Wird der Arm direkt nach dem Loslassen abgebremst, verändert sich die Geschwindigkeit genau im entscheidenden Moment. Die Forschung deutet darauf hin, dass gerade Geschwindigkeitsfehler beim Darts besonders schaden.</p>
<p><b>Was du nicht tun solltest:</b> einfach höher zielen. Damit überdeckst du den Fehler nur. Sobald Druck oder Müdigkeit dazukommen, wird er wieder sichtbar – und dann stimmt dein Zielpunkt nicht mehr. Korrigiere die Bewegung, nicht den Zielpunkt.</p>
<p>Prüfe außerdem dein Material: Darts, die stark nach oben gekippt im Board stecken (Flight hoch), deuten auf wenig Tempo und einen hohen Bogen hin. Ein beschädigter Flight kann ebenfalls einzelne Darts nach unten ziehen.</p>`,
    fixes: [
      'Durchschwingen übertreiben: Arm Richtung Ziel ausstrecken und einfrieren, bis der Dart steckt – die Finger zeigen am Ende auf das Ziel, nicht auf den Boden.',
      'Ellenbogen-Stütze: Die freie Hand locker unter den Wurfellenbogen legen und spüren, ob er beim Ausholen absackt.',
      'Tempo-Leiter: je 9 Darts langsam, normal und zügig werfen und das Tempo mit der engsten Gruppe beibehalten.',
      'Griff lockern (Druck 3–4 von 10), damit der Dart früher und sauberer aus der Hand gleitet.',
      'Kürzere Blöcke mit Pausen: Wenn die Darts gegen Ende einer Einheit tiefer werden, ist oft Ermüdung im Spiel.'
    ],
    drill: {
      id: 'r-tief', titel: 'Hoch-Linie', minuten: 10,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die Triple 20 mit bewusst betontem Durchschwingen: Arm ausstrecken, eine Sekunde einfrieren. Gezählt wird jeder Dart, der im 20er-Segment <b>auf Höhe der Triple oder darüber</b> steckt (Triple 20, äußeres Single-Feld der 20, Doppel 20).</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts auf Triple-Höhe oder höher im 20er-Segment (von 45)' },
      ziel: { leicht: 6, normal: 10, schwer: 15 },
      tipp: 'Fliegen die Darts plötzlich über das Board, ist der Release jetzt zu früh – halbiere die Übertreibung.',
      varianten: { leichter: 'Gezählt wird jeder Dart im 20er-Segment oberhalb des Bulls.', schwerer: 'Nur Triple 20 und Doppel 20 zählen.' }
    }
  },

  hoch: {
    titel: 'Pfeile landen zu hoch',
    warum: `<p>Deine Darts landen über dem Ziel – bei der Triple 20 im äußeren Single-Feld, in der Doppel 20 oder sogar über dem Board. Das ist besonders teuer, weil Darts außerhalb des Doppelrings null Punkte bringen. Die folgenden Ursachen sind die häufigsten aus der Trainerpraxis, keine sicheren Diagnosen.</p>
<p><b>Handgelenks-Schnipper nicht in Wurfrichtung.</b> Wenn das Handgelenk am Ende der Bewegung nach oben schnappt statt in Richtung Ziel zu laufen, bekommt der Dart einen Impuls nach oben. Trainer nennen das als eine der häufigsten Ursachen für hohe Darts.</p>
<p><b>Release zu früh.</b> Die Finger öffnen sich, bevor der Unterarm seine Bewegung nach vorn richtig vollendet hat. Der Dart verlässt die Hand noch im Aufwärtsteil des Bogens.</p>
<p><b>Zu viel Tempo.</b> Ein sehr kräftiger Wurf fliegt flacher und landet höher. Das passiert oft unter Aufregung: Der Puls steigt, der Arm wird schneller, ohne dass du es merkst.</p>
<p><b>Ellenbogen geht zu früh hoch.</b> Ein leichtes Anheben des Ellenbogens am Ende der Bewegung ist bei vielen guten Werfern normal. Kommt es aber zu früh, schiebt der Arm den Dart nach oben, statt ihn aus dem Unterarm pendeln zu lassen.</p>
<p><b>Ansatzpunkt und Kopf.</b> Wird der Dart höher angesetzt als sonst oder geht der Kopf beim Wurf nach hinten, verschiebt sich die ganze Ziellinie nach oben.</p>
<p>Auch hier gilt: Nicht einfach tiefer zielen. Wer den Zielpunkt verschiebt, statt die Bewegung zu korrigieren, verliert die Referenz. Arbeite an einem gleichmäßigen Tempo und einem Durchschwingen, das auf das Ziel zeigt. Und prüfe, ob das Problem vor allem bei erhöhtem Puls auftritt – dann ist der Atem-Anker vor jeder Aufnahme dein wichtigstes Werkzeug.</p>`,
    fixes: [
      'Durchschwingen auf das Ziel ausrichten: Endposition einfrieren und prüfen, ob die Finger auf das Ziel zeigen statt nach oben.',
      'Nahdistanz-Release aus 1,2–1,5 m: 30 Darts nur auf einen geraden Flug achten, Handgelenk locker mitlaufen lassen statt schnippen.',
      'Tempo etwas herausnehmen und den Dart in einem leichten Bogen fliegen lassen – Tempo-Leiter nutzen, um dein bestes Tempo zu finden.',
      'Ellenbogen ruhig halten, bis der Dart die Hand verlassen hat; erst danach darf er sich leicht heben.',
      'Ansatzpunkt prüfen: Der Dart startet immer auf derselben Höhe vor dem Führungsauge, der Kopf bleibt still.',
      'Bei Aufregung: zwei Atem-Anker vor der Aufnahme – hoher Puls macht den Arm unbemerkt schneller.'
    ],
    drill: {
      id: 'r-hoch', titel: 'Kein Dart drüber', minuten: 10,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> auf die Triple 20 mit ruhigem, eher weichem Tempo und Einfrieren nach jedem Dart. Gezählt wird jeder Dart in der <b>Triple 20 oder im inneren Single-Feld der 20</b> – also alles im Segment, was nicht über die Triple hinausgeht.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts in T20 oder innerem Single 20 (von 45)' },
      ziel: { leicht: 10, normal: 15, schwer: 20 },
      tipp: 'Landen jetzt viele Darts tief, hast du zu viel Tempo herausgenommen – such die Mitte.',
      varianten: { leichter: 'Gezählt wird jeder Dart im 20er-Segment außer der Doppel 20.', schwerer: 'Nur Darts in der Triple 20 und der oberen Hälfte des inneren Single-Felds zählen.' }
    }
  },

  links: {
    titel: 'Pfeile landen links vom Ziel',
    warum: `<p>Deine Darts landen bei der 20 auffällig oft in der 5 oder sogar der 12 – also links vom Ziel. <b>Linkshänder:</b> Die Lage auf dem Board bleibt, wie sie ist, nur die Körperursachen sind gespiegelt. Bei dir passt eher die typische Rechts-Ursache von Rechtshändern: Der Ellenbogen bricht nach außen aus, bei dir also nach links. Die Standkorrektur gilt unverändert: Liegen die Darts links, verschiebst du den Stand ein Stück nach rechts.</p>
<p>Ein seitlicher Fehler hat eine gute Seite: Er ist oft <b>systematisch</b>. Wenn deine Gruppe eng ist, aber konstant links liegt, ist deine Bewegung wiederholbar – nur die Richtung stimmt nicht. Das lässt sich meist schneller korrigieren als eine breite Streuung. Die folgenden Ursachen sind die häufigsten aus der Trainerpraxis.</p>
<p><b>Der Rumpf dreht mit.</b> Ein bekannter Fehlerkatalog nennt die Mitbewegung des Oberkörpers als typische Ursache für Darts, die bei Rechtshändern konstant links landen. Der Oberkörper öffnet sich beim Wurf leicht, und die Hand wird mitgenommen.</p>
<p><b>Gewicht nicht stabil vorn.</b> Wenn das Gewicht während des Wurfs vom vorderen Fuß nach hinten oder zur Seite wandert, verschiebt sich der Abwurfpunkt.</p>
<p><b>Stand und Ausrichtung.</b> Steht dein Körper so, dass der Arm nicht natürlich auf die 20 schwingt, korrigierst du unbewusst – und landest daneben. Auch ein Wurf „quer über den Körper“ ist ein bekanntes Muster.</p>
<p><b>Führungsauge.</b> Bei Kreuzdominanz (Rechtshänder mit linkem Führungsauge) kann die Ziellinie seitlich verschoben sein. Ob das bei dir eine Rolle spielt, ist nicht sicher – der Dreieck-Test und ein Vergleich zweier Ansatzpunkte geben Hinweise.</p>
<p>Gehe in dieser Reihenfolge vor: zuerst Stand und Fußmarke, dann Rumpfstabilität, dann Augendominanz. Teste jede Änderung mit mindestens 10 Aufnahmen. Einzelne Darts sagen nichts, erst das Muster zählt. Und rechne mit einer kurzen Umbau-Delle: Ein verschobener Stand fühlt sich anfangs fremd an.</p>`,
    fixes: [
      'Faden-Methode: Mittelachse der 20 sichtbar machen, Darts als 5 / 20-links / 20-rechts / 1 notieren und den Stand bei klarer Links-Tendenz 2–3 cm nach rechts verschieben.',
      'Körpermitte leicht anspannen und den Wackeltest machen: Nur der Arm bewegt sich, Hüfte und Schultern bleiben ruhig.',
      'Mehr Gewicht stabil auf den vorderen Fuß, der hintere Fuß hält nur das Gleichgewicht.',
      'Fußmarke mit Klebeband: Jede Aufnahme beginnt mit „Fuß in die Marke“.',
      'Dreieck-Test für das Führungsauge und je 5 Aufnahmen mit Ansatz vor dem Führungsauge und zur Gesichtsmitte vergleichen.'
    ],
    drill: {
      id: 'r-links', titel: 'Senkrechte Linie', minuten: 10,
      wie: `<p>Stell dir eine senkrechte Linie durch die Mitte der 20 vor (oder spanne einen Faden). Wirf <b>15 Aufnahmen (45 Darts)</b> auf die 20, die Körpermitte leicht angespannt, nach jedem Dart einfrieren. Gezählt wird jeder Dart im <b>20er-Segment</b>. Notiere zusätzlich, wie viele Darts in der 5 landen.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 13, normal: 18, schwer: 24 },
      tipp: 'Landen jetzt plötzlich viele Darts in der 1, hast du überkorrigiert – den Stand nur um die Hälfte zurücknehmen.',
      varianten: { leichter: 'Gezählt werden Darts in 20 und 1 (also alles, was nicht links danebengeht).', schwerer: 'Abwechselnd eine Aufnahme auf die 20 und eine auf die 3 – die senkrechte Achse komplett.' }
    }
  },

  rechts: {
    titel: 'Pfeile landen rechts vom Ziel',
    warum: `<p>Deine Darts landen bei der 20 auffällig oft in der 1 oder der 18 – also rechts vom Ziel, häufig mit einer Tendenz nach unten rechts. <b>Linkshänder:</b> Die Lage auf dem Board bleibt, wie sie ist, nur die Körperursachen sind gespiegelt. Bei dir passt eher die typische Links-Ursache von Rechtshändern: Der Rumpf dreht beim Wurf mit, oder das Gewicht liegt nicht stabil vorn. Die Standkorrektur gilt unverändert: Liegen die Darts rechts, verschiebst du den Stand ein Stück nach links.</p>
<p>Die häufigste Ursache aus der Trainerpraxis hat einen eigenen Namen: <b>„Chicken Wing“</b>. Der Wurfellenbogen bricht während des Wurfs nach außen aus, also bei Rechtshändern nach rechts. Der Unterarm läuft dann nicht mehr auf der Linie zum Ziel, sondern schräg, und der Dart folgt dieser Schräge.</p>
<p>Warum passiert das? Oft steht der Körper so, dass der Arm gar nicht natürlich geradeaus schwingen kann. Er muss sich seinen Weg suchen und weicht zur Seite aus. Manchmal ist auch die Schulter zu weit vorn oder der Oberarm nicht ruhig.</p>
<p>Ein diagonales Muster – tief rechts – deutet nach derselben Fehlerliste ebenfalls auf einen bewegten Ellenbogen hin, der gleichzeitig nach außen und unten wandert.</p>
<p>Weitere mögliche Ursachen: Der Release erfolgt mit einem seitlichen Impuls, weil ein Finger zu lange am Dart bleibt. Oder die Ziellinie stimmt nicht, weil der Dart nicht vor dem Führungsauge angesetzt wird.</p>
<p>Der Weg zur Korrektur führt fast immer über die Ausrichtung: Dreh Füße und Hüfte so, dass dein Arm ohne Zwang geradeaus auf die 20 schwingt. Übe die Bewegung erst langsam vor dem Spiegel, frontal betrachtet: Bleibt der Ellenbogen auf einer Linie unter der Hand? Erst wenn das ohne Dart klappt, gehst du ans Board. Und wie immer: eine Änderung, dann 50 bis 100 Darts beobachten.</p>`,
    fixes: [
      'Körperausrichtung prüfen: Füße und Hüfte etwas drehen, bis der Arm ohne Zwang geradeaus auf die 20 schwingt.',
      'Spiegel frontal: 20 langsame Leerwürfe, der Ellenbogen bleibt auf einer Linie unter der Hand und wandert nicht nach außen.',
      'Ellenbogen-Stütze mit der freien Hand: macht seitliches Ausbrechen spürbar.',
      'Durchschwingen kontrollieren: Zeigen die Finger am Ende nach rechts, ist der Arm ausgebrochen.',
      'Release-Check aus 1,2 m: Dreht oder eiert der Dart, hängt ein Finger zu lange am Barrel.'
    ],
    drill: {
      id: 'r-rechts', titel: 'Ellenbogen-Schiene', minuten: 10,
      wie: `<p>Vor jeder Aufnahme ein langsamer Leerwurf mit Blick auf den Ellenbogen. Dann <b>15 Aufnahmen (45 Darts)</b> auf die 20, nach jedem Dart einfrieren und prüfen, ob die Finger aufs Ziel zeigen. Gezählt wird jeder Dart im <b>20er-Segment</b>. Notiere zusätzlich die Darts in der 1.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Darts im 20er-Segment (von 45)' },
      ziel: { leicht: 13, normal: 18, schwer: 24 },
      tipp: 'Wenn du den Stand gedreht hast und es sich fremd anfühlt: Das ist die Umbau-Delle. Mindestens 50 Darts dabeibleiben.',
      varianten: { leichter: 'Gezählt werden Darts in 20 und 5 (also alles, was nicht rechts danebengeht).', schwerer: 'Abwechselnd eine Aufnahme auf die 20 und eine auf die 3 – bei tiefen Zielen bricht der Ellenbogen besonders leicht aus.' }
    }
  },

  streuung: {
    titel: 'Große Streuung, keine Gruppierung',
    warum: `<p>Deine Darts landen verteilt: mal oben, mal links, mal unten, ohne erkennbares Muster. Das ist das typische Bild am Anfang – und gleichzeitig die wichtigste Baustelle, denn eine wiederholbare Bewegung ist die Grundlage für alles andere.</p>
<p>Es hilft, zwei Arten von Fehlern zu unterscheiden. Bei einem <b>systematischen</b> Fehler liegt die Gruppe eng, aber neben dem Ziel. Bei <b>Streuung</b> stimmt die Richtung im Mittel, aber die Gruppe ist breit. Diese Unterscheidung zwischen Gruppenmittelpunkt und Gruppenbreite ist auch in der Forschung das übliche Messkonzept. Für dich bedeutet sie: Streuung lässt sich nicht durch einen anderen Zielpunkt beheben, sondern nur durch eine gleichmäßigere Bewegung.</p>
<p>Die häufigsten Ursachen aus der Trainerpraxis:</p>
<p><b>Ungleichmäßiger Release.</b> Die Finger öffnen sich jedes Mal ein bisschen anders. Zufällige Streuung ohne Richtung gilt als klassisches Release-Zeichen.</p>
<p><b>Wechselnder Griff.</b> Der Daumen sitzt mal vorn, mal hinten, der Druck schwankt. Jeder Dart startet dann aus einer anderen Ausgangslage.</p>
<p><b>Wechselndes Tempo.</b> Ein Dart wird geschoben, der nächste geworfen. Gerade Geschwindigkeitsschwankungen schaden laut Forschung besonders.</p>
<p><b>Fehlende Routine.</b> Ohne festen Ablauf ist jeder Wurf anders vorbereitet.</p>
<p><b>Ermüdung.</b> Eine kleine Pilotstudie mit Profis fand Ermüdung genau in einem Daumenmuskel, der am Loslassen beteiligt ist. Wenn deine Gruppen gegen Ende der Einheit breiter werden, ist das ein Hinweis.</p>
<p>Streuung verringert sich nicht über Nacht. Sie braucht Wiederholung unter gleichen Bedingungen: gleicher Stand, gleicher Griff, gleiche Routine, gleiches Tempo. Eine gute Nachricht dazu: Modellrechnungen zeigen, dass schon eine moderat engere Streuung deinen Average spürbar hebt, auch wenn du die Triple noch selten triffst. Ändere dabei immer nur eine Sache und gib ihr 50 bis 100 Darts Zeit.</p>`,
    fixes: [
      'Nahdistanz-Release aus 1,2–1,5 m: 30 Darts nur auf einen sauberen, geraden Flug achten.',
      'Griff fixieren: Schwerpunkt markieren, Griff-Foto anlegen und vor jeder Einheit vergleichen; Druck 3–4 von 10.',
      'Feste Routine bei jedem Dart: Fuß – atmen – Punkt – einrasten – werfen.',
      'Gleichmäßiges Tempo finden (Tempo-Leiter) und dann bewusst beibehalten.',
      'Kürzere Blöcke mit kurzen Pausen alle 10–15 Minuten – müde Wiederholungen trainieren die Streuung mit.',
      'Gruppen-Tagebuch: nach jeder Aufnahme die Form notieren (eng, senkrecht, waagerecht, verteilt), um Muster zu erkennen.'
    ],
    drill: {
      id: 'r-streuung', titel: 'Kleine Kreise', minuten: 12,
      wie: `<p><b>18 Aufnahmen</b> auf die 20, Zielpunkt Triple-Mitte, jeder Dart mit voller Routine und Einfrieren. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im Fächer 5–20–1 stecken. Nach jeder Aufnahme kurz die Form der Gruppe notieren.</p>`,
      eingabe: { typ: 'punkte', max: 18, label: 'Aufnahmen mit allen 3 Darts in 5, 20 oder 1 (von 18)' },
      ziel: { leicht: 4, normal: 7, schwer: 10 },
      tipp: 'Nach zwei breiten Gruppen in Folge: Griff kurz lockern, ausatmen und eine Aufnahme aus 1,5 m dazwischenschieben (zählt nicht).',
      varianten: { leichter: 'Fächer erweitert auf 12–5–20–1–18.', schwerer: 'Alle 3 Darts müssen im 20er-Segment stecken.' }
    }
  },

  doppel: {
    titel: 'Schwach auf den Doppeln',
    warum: `<p>Deine Darts finden die Doppel selten – und das kostet im echten Spiel mehr als jeder andere Fehler. Modellrechnungen für dieses Kursprojekt zeigen, dass Einsteiger einen großen Teil ihrer Darts pro Leg am Doppel verbringen. Jede Verbesserung dort spart besonders viele Darts. Ein bekannter Profi bringt es auf den Punkt: Ohne Doppel ist das beste Scoring wertlos.</p>
<p>Zuerst die ehrliche Einordnung: Selbst die besten Profis treffen ihre Doppel nur bei rund 40 Prozent der Darts. Für Einsteiger sind 2 bis 6 Prozent normal, für Anfänger 6 bis 12, für Kneipenspieler 12 bis 17. Wenn du also bei 30 Doppeldarts nur einen oder zwei Treffer hast, ist das kein Versagen, sondern ein Ausgangspunkt.</p>
<p>Typische Ursachen für schwache Doppel:</p>
<p><b>Falsche Höhe.</b> Die Bewegung ist auf die Triple eingeschliffen, und die Darts landen auf Doppel-Zielen zu tief.</p>
<p><b>Angst vor dem Aus.</b> Wer Fehlwürfe nach außen vermeiden will, zielt zu weit innen und trifft ständig das Single. Dabei kostet ein Dart außen am Board vorbei nichts, ein Dart nach innen verändert dagegen den Rest.</p>
<p><b>Zu wenig Training.</b> Doppel werden oft nur im Spiel geworfen, also selten und unter Druck. Ein früherer Weltklassespieler soll einen Großteil seiner Trainingszeit auf Doppel verwendet haben – ein Hinweis darauf, wie viel Übung sie brauchen.</p>
<p><b>Routine bricht weg.</b> Am Doppel wird gezögert, länger gezielt und fester gegriffen. Genau dort, wo die Routine am wichtigsten wäre, fällt sie aus.</p>
<p>Der Weg zu besseren Doppeln: regelmäßig und in kleinen Portionen üben, mit voller Routine, und zuerst die Höhe sichern. Wer zunächst Darts in der „Doppel-Zone“ zählt – Doppel plus das äußere Single-Feld direkt innen davor –, bekommt mehr Rückmeldung und sieht Fortschritt, bevor die Trefferquote messbar steigt.</p>`,
    fixes: [
      'Startroutine 15/15/15 zu Beginn jeder Einheit: 15 Darts auf D16, 15 auf D20, 15 auf das Bull, Treffer notieren.',
      'Zielpunkt auf die Mitte des Doppelfelds setzen und Fehlwürfe nach außen akzeptieren – sie kosten nichts.',
      'Doppel-Zone zählen (Doppel plus äußeres Single-Feld direkt innen davor), bis die Höhe stimmt.',
      'Volle Routine und 3-R-Reset bei jedem Doppeldart, auch im lockeren Spiel.',
      'Ein Hauptdoppel (D16 oder D20) und ein Ausweichdoppel (D8 oder D10) festlegen und gezielt trainieren.'
    ],
    drill: {
      id: 'r-doppel', titel: 'Doppel-Trio', minuten: 12,
      wie: `<p><b>15 Aufnahmen (45 Darts)</b> im Wechsel: Aufnahme 1 auf D20, Aufnahme 2 auf D16, Aufnahme 3 auf D8, dann wieder von vorn. Volle Routine bei jedem Dart, nach jeder Aufnahme ohne Treffer ein 3-R-Reset. Zähle alle Doppeltreffer.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Doppeltreffer (von 45 Darts)' },
      ziel: { leicht: 2, normal: 4, schwer: 7 },
      tipp: 'Liegen die Fehlwürfe überwiegend innen im Single-Feld, zielst du zu vorsichtig – Zielpunkt auf die Mitte des Doppels.',
      varianten: { leichter: 'Gezählt werden Darts im Doppel oder im äußeren Single-Feld direkt innen davor.', schwerer: 'Statt D8 die D7 und statt D20 die D19 – ungerade Doppel, die man ungern trainiert.' }
    }
  },

  t20: {
    titel: 'Schwach auf der Triple 20 und im Scoring',
    warum: `<p>Dein Scoring bleibt hinter deinen anderen Werten zurück: Die Aufnahmen auf die 20 bringen zu wenig Punkte, oft wegen vieler Darts in der 5 und der 1 oder ganz außerhalb des Segments. Das bremst jedes Leg, weil du länger brauchst, um überhaupt in Finish-Reichweite zu kommen.</p>
<p>Zur Einordnung: Auch Weltklasse-Spieler treffen die Triple 20 nur bei rund 41 Prozent ihrer Darts – das zeigt eine wissenschaftliche Auswertung von über 100.000 Profi-Würfen. Ihr Average entsteht daraus, dass fast alle Fehlwürfe in der Single 20 landen. Für dich heißt das: Scoring ist zuerst eine Frage der <b>Segment-Treue</b>, erst danach eine Frage der Triple-Treffer.</p>
<p>Typische Ursachen:</p>
<p><b>Seitliche Streuung.</b> Die 20 liegt zwischen 5 und 1 – den niedrigsten Nachbarn auf dem ganzen Board. Jeder seitliche Fehlwurf ist teuer. Seitliche Streuung hat oft mit Stand, Rumpf oder Ellenbogen zu tun.</p>
<p><b>Triple-Jagd.</b> Wer nach einem guten Dart unbedingt die nächste Triple will, wird schneller, greift fester und verliert die Gruppe.</p>
<p><b>Ziel unklar.</b> „Auf die 20“ ist eine große Fläche. Ein konkreter Punkt – die Mitte der Triple 20 – macht die Streuung kleiner.</p>
<p><b>Falsches Ziel für den Tag.</b> Statistiker haben berechnet, dass bei großer Streuung ein Zielpunkt in der Gegend der Triple 19 rechnerisch etwas mehr bringt, weil die Nachbarn 7 und 3 Fehlwürfe weniger bestrafen. Der Gewinn ist klein, aber an Tagen, an denen die 20 gar nicht will, ist die 19 eine vollwertige Alternative.</p>
<p>Eine hilfreiche Faustformel aus der Modellrechnung: Jeder Prozentpunkt mehr Triple-Treffer bringt grob 1,75 Punkte Scoring-Average. Noch mehr bringt in deinem Stadium aber jeder Dart, der statt in der 5 oder 1 in der Single 20 landet.</p>`,
    fixes: [
      'Zielpunkt immer die Mitte der Triple 20 – „auf einen Punkt zielen, nicht auf ein Feld“.',
      'Segment-Treue vor Triple-Jagd: Aufnahmen mit allen drei Darts im 20er-Segment zählen statt Triples.',
      'Stand per Faden-Methode prüfen, wenn viele Darts in 5 oder 1 landen.',
      'Gleiche Routine nach jedem Dart, auch nach einer Triple – keine Beschleunigung.',
      'Die 19 als Ausweichziel üben und an schwachen Tagen bewusst wählen.'
    ],
    drill: {
      id: 'r-t20', titel: 'Scoring-Fokus', minuten: 12,
      wie: `<p><b>20 Aufnahmen</b> auf die Triple 20, jeder Dart mit Routine. Gezählt wird jede Aufnahme mit <b>mindestens 40 Punkten</b>. Die Punkte jeder Aufnahme notieren, aber erst am Ende auswerten.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Aufnahmen mit mind. 40 Punkten (von 20)' },
      ziel: { leicht: 5, normal: 8, schwer: 12 },
      tipp: 'Drei Single 20 sind schon 60 Punkte. Bleib im Segment, die Triples kommen mit der Zeit dazu.',
      varianten: { leichter: 'Schwelle 30 Punkte.', schwerer: 'Schwelle 60 Punkte.' }
    }
  },

  druck: {
    titel: 'Nachlassen unter Druck',
    warum: `<p>Im lockeren Training läuft es, aber sobald es zählt – in der Challenge, im Test, gegen einen Freund oder am Doppel zum Leg – werden deine Würfe schlechter. Das kennt fast jeder Spieler, und es ist trainierbar.</p>
<p>Zuerst eine ermutigende Nachricht aus der Wissenschaft: Eine große Auswertung von über 32.000 Checkout-Würfen von 122 Profis (Ötting und Kollegen, 2020) fand im Schnitt <b>keinen</b> Leistungsabfall unter Druck. Einzelne Spieler reagierten unterschiedlich, aber insgesamt hatten die Profis gelernt, mit Druck zu leben. Druckfestigkeit ist also keine angeborene Eigenschaft.</p>
<p>Wie man sie trainiert, zeigt eine Studie mit Darts-Anfängern (Oudejans und Pijpers, 2010): Eine Gruppe trainierte mit leichter Nervosität, nämlich auf niedriger Höhe an einer Kletterwand. Diese Gruppe hielt später ihre Leistung auch bei hoher Nervosität. Die Gruppe, die ganz entspannt trainiert hatte, fiel ab. Die Botschaft: <b>Ein bisschen Druck gehört ins Training.</b></p>
<p>Was unter Druck typischerweise passiert: Der Griff wird fester, das Tempo schneller, die Routine kürzer, der Atem flacher. Gleichzeitig wandert die Aufmerksamkeit vom Ziel zum Ergebnis („nicht schon wieder daneben“). Die Trainerpraxis geht davon aus, dass Verbotsformulierungen die Aufmerksamkeit eher auf das lenken, was man vermeiden will.</p>
<p>Das stärkste Gegenmittel ist eine feste <b>Pre-Shot-Routine</b>. Eine Meta-Analyse über 15 Sportarten zeigte, dass Routinen die Leistung verbessern – auch und gerade unter Druck. Dazu kommen der Atem-Anker vor der Aufnahme, ein kurzes instruktives Schlüsselwort (etwa „Punkt“ oder „durch“) und der 3-R-Reset nach Fehlwürfen. Selbstgespräche mit kurzen, technischen Hinweisen wirken laut einer Meta-Analyse besonders bei feinmotorischen Aufgaben wie Darts.</p>
<p>Dieses Modul bringt dir deshalb eine Übung mit echter Konsequenz: Jeder Fehlversuch kostet etwas.</p>`,
    fixes: [
      'Routine bei jedem Dart, im Training genauso wie im Spiel – unter Druck greifst du auf Gewohnheiten zurück, nicht auf Gedanken.',
      'Atem-Anker vor jeder wichtigen Aufnahme: etwa 4 Sekunden ein, 6 Sekunden aus.',
      'Positives, instruktives Schlüsselwort statt Verbot: „Mitte T20“ statt „nicht wieder daneben“.',
      'Regelmäßig Übungen mit Konsequenz einbauen: Strafpunkte, Leben, Neustart bei Fehlwurf.',
      '3-R-Reset nach jedem Fehlwurf: Registrieren, Rausatmen, Routine.'
    ],
    drill: {
      id: 'r-druck', titel: 'Drei Leben am Doppel', minuten: 10,
      wie: `<p>Du hast <b>3 Leben</b>. Wirf Aufnahmen auf dein Lieblingsdoppel. Jede Aufnahme mit mindestens einem Treffer bringt einen Punkt. Jede Aufnahme ohne Treffer kostet ein Leben. Vor jeder Aufnahme: Atem-Anker und volle Routine. Bei 0 Leben ist Schluss, höchstens 15 Aufnahmen.</p><p>Eintragen: deine Punkte (Aufnahmen mit Treffer), bevor die Leben aufgebraucht waren.</p>`,
      eingabe: { typ: 'punkte', max: 15, label: 'Aufnahmen mit Doppeltreffer vor dem Verlust aller Leben' },
      ziel: { leicht: 1, normal: 2, schwer: 4 },
      tipp: 'Beim letzten Leben wird der Griff fast immer fester. Bewusst lockern und zwei Atem-Anker nehmen.',
      varianten: { leichter: '5 Leben und es zählt auch das äußere Single-Feld direkt innen am Doppel.', schwerer: 'Nur der erste Dart jeder Aufnahme darf aufs Doppel, die anderen beiden gehen auf die Triple 20.' }
    }
  },

  kopf: {
    titel: 'Konzentration und Rhythmus verloren',
    warum: `<p>Du startest gut in die Einheit, aber nach einer Weile wird es zäh: Die Gedanken schweifen ab, die Routine wird kürzer, die Darts kommen mal hektisch, mal zögerlich. Oder einzelne Ausreißer reißen dich aus dem Takt, und es dauert lange, bis du wieder drin bist.</p>
<p>Das ist kein Charakterfehler, sondern ein bekanntes Muster. Eine Quelle zum gezielten Üben im Sport beschreibt, dass Einsteiger volle Konzentration erfahrungsgemäß nur etwa 15 bis 20 Minuten am Stück halten. Danach sinkt die Qualität – und müde Wiederholungen prägen eher Fehler ein als gute Bewegungen.</p>
<p>Typische Auslöser:</p>
<p><b>Zu lange Blöcke ohne Pause.</b> Ratgeber aus der Trainingspraxis empfehlen kurze Pausen alle 20 bis 25 Minuten, bei längeren Einheiten auch öfter.</p>
<p><b>Kein fester Rhythmus.</b> Zögern vor manchen Darts, Hetzen bei anderen. Zu langes Zielen wird in der Trainerpraxis häufig mit Überdenken und Anspannung in Verbindung gebracht.</p>
<p><b>Monotonie.</b> 100 Darts auf die 20 ohne Ziel und ohne Zählen sind eine Einladung zum Abschalten. Gezieltes Üben mit klarer Aufgabe und Rückmeldung hängt laut einer Untersuchung mit Profi- und Amateurspielern deutlich stärker mit dem Leistungsniveau zusammen als bloßes Werfen.</p>
<p><b>Fehler, die nachhallen.</b> Ein schlechter Dart wird im Kopf weiter analysiert, während der nächste schon geworfen wird.</p>
<p>Die Gegenmittel sind einfach: ein fester Takt (innerlich „eins – zwei – drei“ oder ein ruhiger Song im Kopf), eine Routine, die jeden Dart gleich vorbereitet, ein bewusstes „Abschalten“ zwischen den Aufnahmen (Blick weg vom Board, Schultern lockern) und ein „Einschalten“ an der Oche. Dazu kurze Blöcke mit klarer Aufgabe und Zählen. Und wenn gar nichts mehr geht: Pause. Zehn Minuten Abstand bringen mehr als zehn Minuten Weiterwerfen ohne Kopf.</p>`,
    fixes: [
      'Blöcke von 10–15 Minuten mit kurzer Pause dazwischen, statt einer langen Einheit am Stück.',
      'Fester Takt innerhalb der Aufnahme: innerlich „eins – zwei – drei“ oder eine Metronom-App mit ruhigem Takt.',
      'Abschalten zwischen den Aufnahmen (Blick weg, Schultern lockern), Einschalten an der Oche mit „Fuß in die Marke“.',
      'Jede Übung mit klarer Aufgabe und Zählen – kein Werfen ohne Ziel.',
      'Nach einem Ausreißer 3-R-Reset statt Grübeln: ein Wort, ein Atemzug, Routine.'
    ],
    drill: {
      id: 'r-kopf', titel: 'Serien-Fokus', minuten: 12,
      wie: `<p><b>20 Aufnahmen</b> auf die 20 im festen Takt („eins – zwei – drei“), jede Aufnahme mit Abholroutine: ruhig hin, Darts ziehen, ruhig zurück, Fuß in die Marke, ausatmen. Gezählt wird jede Aufnahme mit <b>mindestens 2 Darts</b> im 20er-Segment.</p>`,
      eingabe: { typ: 'punkte', max: 20, label: 'Aufnahmen mit mind. 2 Darts in der 20 (von 20)' },
      ziel: { leicht: 4, normal: 7, schwer: 11 },
      tipp: 'Wenn du merkst, dass du eine Aufnahme ohne Takt geworfen hast: nicht ärgern, eine Strichmarke machen und die nächste bewusst ruhig beginnen.',
      varianten: { leichter: '12 Aufnahmen mit einer kurzen Pause nach der sechsten.', schwerer: 'Musik oder Fernseher an – trotzdem Takt und Routine durchziehen.' }
    }
  }
};
