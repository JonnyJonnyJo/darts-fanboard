// Darts-Akademie – Inhalt A: Schwächen-Module (werden adaptiv in den Plan eingestreut)
// Formuliert für Rechtshänder; für Linkshänder sind links und rechts jeweils vertauscht (Hinweis im Text).

export const schwaechen = {
  tief: {
    titel: 'Pfeile landen zu tief',
    warum: `<p>Deine Darts landen regelmäßig unter dem Ziel – bei der T20 also in der Single 20 Richtung Bull oder sogar darunter. Das ist das häufigste Fehlerbild überhaupt und fast immer gut korrigierbar.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Release zu spät:</b> Du hältst den Dart zu lange fest, die Hand zieht ihn nach unten.</li>
<li><b>Ellenbogen sackt ab:</b> Der Ellenbogen sinkt beim Ausholen oder vor dem Release – der Unterarm wirft dann von unten nach vorn.</li>
<li><b>Kein Follow-through:</b> Du bremst den Arm direkt nach dem Wurf ab, der Dart verliert Tempo und fällt.</li>
<li><b>Zu fester Griff</b> oder zu wenig Tempo aus Vorsicht.</li>
</ul>
<p>Wichtig: Korrigiere nicht, indem du einfach höher zielst. Damit kaschierst du den Fehler nur – unter Druck kommt er zurück.</p>`,
    fixes: [
      'Follow-through übertreiben: Arm voll ausstrecken und einfrieren, bis der Dart steckt – die Finger zeigen am Ende auf das Ziel.',
      'Ellenbogen-Höhe kontrollieren: Vor dem Spiegel prüfen, dass der Oberarm beim Ausholen nicht absinkt; der Ellenbogen darf sich am Ende heben, nie vorher senken.',
      'Griff lockern („rohes Ei“), damit der Dart die Finger früher und sauberer verlässt.',
      'Gleichmäßig bis durch den Release beschleunigen statt den Dart „hinzulegen“.'
    ],
    drill: {
      id: 'r-tief', titel: 'Hoch-Linie',
      wie: `<p><b>30 Darts</b> auf die T20 mit bewusst übertriebenem Follow-through: Arm ausstrecken, eine Sekunde einfrieren. Gezählt wird jeder Dart, der auf Höhe der Triple <b>oder höher</b> landet und dabei im 20er-Segment steckt (T20, äußere Single 20, D20).</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts auf Triple-Höhe oder höher im 20er-Segment (von 30)' },
      ziel: { leicht: 8, normal: 12, schwer: 16 },
      tipp: 'Fliegen die Darts plötzlich über das Board, ist der Release jetzt zu früh – halbiere die Übertreibung.'
    }
  },
  hoch: {
    titel: 'Pfeile landen zu hoch',
    warum: `<p>Deine Darts landen über dem Ziel – bei der T20 in der äußeren Single 20, in der D20 oder sogar außerhalb des Boards. Das kostet besonders viel, weil Darts über der Double 20 null Punkte bringen.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Release zu früh:</b> Die Finger öffnen sich, bevor der Unterarm seine Bewegung nach vorn vollendet hat.</li>
<li><b>Ellenbogen geht zu früh hoch:</b> Der Arm „schiebt“ den Dart nach oben, statt ihn aus dem Unterarm pendeln zu lassen.</li>
<li><b>Zu viel Kraft:</b> Ein harter Wurf hat eine flachere Flugbahn und landet höher.</li>
<li><b>Ansetzen zu hoch</b> oder der Kopf geht beim Wurf nach hinten.</li>
</ul>`,
    fixes: [
      'Tempo herausnehmen: bewusst „weicher“ werfen und den Dart in einem leichten Bogen fliegen lassen.',
      'Ellenbogen ruhig halten, bis der Dart die Hand verlassen hat – erst danach darf er sich anheben.',
      'Ansatzpunkt prüfen: Der Dart startet immer auf derselben Höhe vor dem Führungsauge, nicht darüber.',
      'Kopf still halten: Der Blick bleibt auf dem Zielpunkt, der Kopf geht nicht zurück.'
    ],
    drill: {
      id: 'r-hoch', titel: 'Kein Dart drüber',
      wie: `<p><b>30 Darts</b> auf die T20 mit bewusst ruhigem, weichem Tempo. Gezählt wird jeder Dart, der im 20er-Segment <b>unterhalb des Double-Rings</b> landet (T20 oder Single 20). D20 und Darts über dem Board zählen nicht.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts in T20 oder Single 20 (von 30)' },
      ziel: { leicht: 10, normal: 14, schwer: 18 },
      tipp: 'Fallen die Darts nun deutlich zu tief, hast du das Tempo zu stark reduziert – such die Mitte, nicht das andere Extrem.'
    }
  },
  links: {
    titel: 'Pfeile landen links vom Ziel',
    warum: `<p>Deine Darts landen links vom Ziel – bei der T20 also in der 5 oder 12. (Linkshänder: Bei euch stecken hinter Darts links vom Ziel meist die gespiegelten Ursachen aus dem Modul „rechts“ – Ellenbogen wandert nach außen, Schulter nicht in der Linie, Körper dreht mit. Die Korrekturen unten gelten sinngemäß.)</p>
<p><b>Typische Ursachen beim Rechtshänder:</b></p>
<ul>
<li><b>Ellenbogen klappt nach innen:</b> Der Ellenbogen wandert beim Wurf Richtung Körpermitte, der Unterarm wirft „um die Ecke“.</li>
<li><b>Handgelenk dreht ein:</b> Beim Release rotiert die Hand nach links, der Dart wird seitlich abgelenkt.</li>
<li><b>Stand zu frontal:</b> Schulter und Ziel liegen nicht auf einer Linie, der Arm muss quer über den Körper werfen.</li>
<li><b>Führungsauge:</b> Bei Überkreuz-Dominanz (linkes Auge) wird der Dart oft unbewusst links vom Ziel ausgerichtet.</li>
</ul>`,
    fixes: [
      'Ellenbogen in der Ziellinie halten: Stell dir vor, dein Ellenbogen läuft auf einer Schiene direkt Richtung Board.',
      'Handgelenk gerade durchziehen: Nach dem Release zeigen die Finger auf das Ziel, die Hand dreht nicht nach links.',
      'Vorderen Fuß etwas weiter seitlich drehen, sodass die Wurfschulter in der Linie Auge–Dart–Ziel liegt.',
      'Bei linkem Führungsauge den Dart näher zur Gesichtsmitte führen oder den Kopf leicht drehen.'
    ],
    drill: {
      id: 'r-links', titel: 'Senkrechte Linie',
      wie: `<p><b>30 Darts</b> auf die T20. Gezählt wird jeder Dart im 20er-Segment – egal auf welcher Höhe. Höhenfehler sind heute egal, es zählt nur die Richtung. Achte bei jedem Wurf darauf, dass der Ellenbogen auf der „Schiene“ bleibt.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment (von 30)' },
      ziel: { leicht: 10, normal: 14, schwer: 18 },
      tipp: 'Landen die Darts jetzt in der 1, hast du überkorrigiert – die Schiene führt gerade nach vorn, nicht nach außen.'
    }
  },
  rechts: {
    titel: 'Pfeile landen rechts vom Ziel',
    warum: `<p>Deine Darts landen rechts vom Ziel – bei der T20 also in der 1 oder 18. (Linkshänder: Bei euch stecken hinter Darts rechts vom Ziel meist die gespiegelten Ursachen aus dem Modul „links“ – Ellenbogen klappt nach innen, Handgelenk dreht ein, Stand zu frontal. Die Korrekturen unten gelten sinngemäß.)</p>
<p><b>Typische Ursachen beim Rechtshänder:</b></p>
<ul>
<li><b>Ellenbogen wandert nach außen:</b> Der Ellenbogen weicht beim Ausholen oder Wurf zur Seite aus („Hühnerflügel“).</li>
<li><b>Schulter nicht in der Linie:</b> Die Wurfschulter liegt zu weit rechts von der Linie zum Ziel, oft durch einen zu seitlichen Stand.</li>
<li><b>Körper dreht mit:</b> Oberkörper oder Hüfte drehen sich beim Wurf, der Arm folgt der Drehung.</li>
<li><b>Handgelenk dreht aus:</b> Die Hand öffnet sich beim Release nach rechts.</li>
</ul>`,
    fixes: [
      'Ellenbogen nach vorn und unter den Dart bringen: Er zeigt Richtung Board, nicht zur Seite.',
      'Stand prüfen: Wenn du sehr seitlich stehst, dreh den vorderen Fuß etwas mehr zum Board, bis Schulter und Ziel in einer Linie liegen.',
      'Körper beim Wurf einfrieren: Nur der Unterarm bewegt sich – teste es, indem du die freie Hand auf die Hüfte legst und spürst, ob sie sich dreht.',
      'Beim Follow-through zeigen die Finger auf das Ziel, die Hand dreht nicht nach außen ab.'
    ],
    drill: {
      id: 'r-rechts', titel: 'Ellenbogen-Schiene',
      wie: `<p><b>30 Darts</b> auf die T20. Gezählt wird jeder Dart im 20er-Segment, Höhe egal. Vor jeder Aufnahme ein Schattenwurf ohne Dart, bei dem du bewusst spürst, dass der Ellenbogen gerade nach vorn läuft.</p>`,
      eingabe: { typ: 'treffer', von: 30, label: 'Darts im 20er-Segment (von 30)' },
      ziel: { leicht: 10, normal: 14, schwer: 18 },
      tipp: 'Wenn du den Ellenbogen festhalten willst und dabei verkrampfst, lass ihn locker – er soll ruhig sein, nicht steif.'
    }
  },
  streuung: {
    titel: 'Große Streuung, keine Gruppierung',
    warum: `<p>Deine Darts landen mal links, mal rechts, mal oben, mal unten – es gibt kein klares Muster. Das ist kein Richtungsfehler, sondern ein <b>Konstanzproblem</b>: Dein Wurf ist noch nicht wiederholbar. Die gute Nachricht: Hier bringen Grundlagen den schnellsten Fortschritt.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Kein fester Stand:</b> Die Fußposition ändert sich von Aufnahme zu Aufnahme oder der Körper wackelt beim Wurf.</li>
<li><b>Wechselnder Griff:</b> Der Dart liegt jedes Mal etwas anders in der Hand.</li>
<li><b>Wechselndes Tempo:</b> Mal hektisch, mal zögerlich – jeder Dart hat eine andere Flugbahn.</li>
<li><b>Wechselnder Ansatzpunkt</b> oder Blick, der zwischen Zielpunkt und vorherigen Darts springt.</li>
</ul>`,
    fixes: [
      'Fußposition mit Klebeband markieren und bei jedem Dart exakt dort stehen.',
      'Griff vor jedem Dart kurz kontrollieren: Schwerpunkt fühlen, Daumen immer an derselben Stelle.',
      'Festen Takt nutzen („eins – zwei – drei“), damit jeder Dart im gleichen Tempo fliegt.',
      'Einen festen Zielpunkt wählen und ihn nicht wechseln, auch wenn schon Darts im Board stecken.'
    ],
    drill: {
      id: 'r-streuung', titel: 'Kleine Kreise',
      wie: `<p><b>15 Aufnahmen</b> auf die T20 mit markiertem Stand, Griff-Kontrolle und festem Takt. Gezählt wird jede Aufnahme, in der <b>alle 3 Darts</b> im Bereich 5–20–1 stecken. Punkte sind heute egal – nur die Gruppe zählt.</p>`,
      eingabe: { typ: 'punkte', label: 'Aufnahmen mit allen 3 Darts in 5, 20 oder 1 (von 15)', max: 15 },
      ziel: { leicht: 4, normal: 6, schwer: 9 },
      tipp: 'Fällt ein Dart pro Aufnahme fast immer heraus, ist es meist der dritte – dann ist dein Tempo am Ende zu hoch.'
    }
  },
  doppel: {
    titel: 'Schwach auf den Doppeln',
    warum: `<p>Dein Scoring ist in Ordnung, aber auf den Doppeln fehlt die Trefferquote. Das ist sehr verbreitet, denn Doppel werden im Training oft vernachlässigt – und im Spiel kommen sie unter Druck.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Zu wenig Doppel-Training:</b> Wer 90 % der Zeit auf die T20 wirft, hat für die anderen Bereiche des Boards kein Gefühl.</li>
<li><b>Wurf verändert sich:</b> Auf das Doppel wird vorsichtiger, langsamer oder „gezielter“ geworfen – der Wurf verliert seinen Rhythmus.</li>
<li><b>Falscher Zielpunkt:</b> Aus Angst, außen vorbeizuwerfen, wird zu weit innen gezielt.</li>
<li><b>Kopf:</b> „Jetzt muss es sitzen“ – Anspannung macht den Arm fest.</li>
</ul>`,
    fixes: [
      'Gleiche Routine wie beim Scoring: Tempo und Ablauf dürfen sich auf dem Doppel nicht ändern.',
      'Die Mitte des Doppelfeldes anvisieren – ein Dart außen vorbei verändert deinen Rest nicht.',
      'Ein bis zwei Lieblingsdoppel festlegen (z. B. D16 und D20) und diese besonders oft trainieren.',
      'Doppel-Training fest einplanen: mindestens ein Drittel jeder Trainingseinheit auf Doppel werfen.'
    ],
    drill: {
      id: 'r-doppel', titel: 'Doppel-Trio',
      wie: `<p><b>45 Darts</b>: je 15 auf D20, D16 und D8, jeweils in Aufnahmen à 3 Darts mit voller Routine. Zähle alle Doppel-Treffer.</p>`,
      eingabe: { typ: 'treffer', von: 45, label: 'Doppel-Treffer (von 45 Darts)' },
      ziel: { leicht: 3, normal: 5, schwer: 8 },
      tipp: 'Landen fast alle Fehlwürfe innen in der Single, zielst du zu ängstlich – schieb den Zielpunkt bewusst in die Mitte des Doppels.'
    }
  },
  t20: {
    titel: 'Schwach auf der Triple 20 / im Scoring',
    warum: `<p>Deine Treffer auf die T20 sind selten und dein Scoring schwankt stark. Wichtig zu wissen: Ein guter Average entsteht nicht durch viele Triples, sondern durch eine <b>enge Gruppe auf der 20</b> mit wenigen Ausreißern in die 1 und 5. Die Triple-Treffer kommen dann von allein.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Zu großes Ziel:</b> Du zielst „auf die 20“ statt auf einen Punkt in der Triple.</li>
<li><b>Richtungsfehler:</b> Darts wandern in die 1 oder 5 (siehe Module „links“ und „rechts“).</li>
<li><b>Höhenfehler:</b> Die Gruppe liegt konstant über oder unter der Triple (siehe Module „hoch“ und „tief“).</li>
<li><b>Zielpunkt wandert:</b> Du zielst auf die bereits steckenden Darts statt auf deinen Punkt.</li>
</ul>`,
    fixes: [
      'Auf einen kleinen Punkt in der Mitte der T20 zielen, nicht auf das ganze Segment.',
      'Erst die Gruppe enger machen, dann die Lage verschieben: Gruppierung kommt vor Treffsicherheit.',
      'Zielpunkt beibehalten, egal wo die ersten Darts stecken – nicht auf den eigenen Dart zielen.',
      'Den eigenen Richtungs- oder Höhenfehler über ein 30-Dart-Protokoll bestimmen und das passende Modul trainieren.'
    ],
    drill: {
      id: 'r-t20', titel: 'Scoring-Fokus',
      wie: `<p><b>10 Aufnahmen</b> auf die T20, Zielpunkt immer die Triple-Mitte. Gezählt wird jede Aufnahme mit <b>mindestens 45 Punkten</b> (z. B. drei Darts in der 20 oder eine Triple mit etwas Rest).</p>`,
      eingabe: { typ: 'punkte', label: 'Aufnahmen mit 45+ Punkten (von 10)', max: 10 },
      ziel: { leicht: 2, normal: 4, schwer: 6 },
      tipp: 'Gehen die meisten Aufnahmen durch einen einzigen Ausreißer in die 1 oder 5 kaputt, ist die Richtung dein Thema – nicht die Höhe.'
    }
  },
  druck: {
    titel: 'Nachlassen unter Druck',
    warum: `<p>Im lockeren Training läuft es, doch sobald etwas auf dem Spiel steht – eine Challenge, ein Matchdart, ein Gegner – werden deine Werte deutlich schlechter. Das ist völlig menschlich: Unter Druck schüttet der Körper Stresshormone aus, der Puls steigt, die Muskeln spannen sich an und die Gedanken springen zum Ergebnis.</p>
<p><b>Typische Anzeichen:</b></p>
<ul>
<li>Der Griff wird fester, der Wurf kürzer und verkrampfter – die Darts landen oft tief.</li>
<li>Das Tempo ändert sich: Du wirst hektisch oder zielst viel zu lange.</li>
<li>Die Routine fällt weg, weil du „nur noch treffen willst“.</li>
<li>Gedanken an das Ergebnis („Wenn ich den nicht treffe …“) statt an den nächsten Wurf.</li>
</ul>`,
    fixes: [
      'Pre-Shot-Routine gerade in wichtigen Momenten vollständig durchziehen – sie ist dein Anker.',
      'Vor dem entscheidenden Dart einen ruhigen Atemzug nehmen und bewusst den Griff lockern.',
      'Auf den Prozess statt auf das Ergebnis konzentrieren: „Punkt fixieren, durchziehen“ statt „muss rein“.',
      'Druck im Training simulieren: Konsequenzen festlegen (z. B. bei Fehlwurf von vorn beginnen) oder gegen einen Partner spielen.'
    ],
    drill: {
      id: 'r-druck', titel: 'Alles-oder-nichts-Doppel',
      wie: `<p>Wähle dein Lieblingsdoppel. Du hast <b>10 Versuche à 3 Darts</b>. Regel: Jeder Versuch beginnt mit deiner kompletten Pre-Shot-Routine, und ein Versuch zählt nur, wenn du das Doppel <b>mit dem ersten Dart</b> triffst – als wäre es ein Matchdart. Die anderen zwei Darts wirfst du trotzdem, mit derselben Routine. Zähle die Versuche mit Treffer im ersten Dart.</p>`,
      eingabe: { typ: 'punkte', label: 'Versuche mit Treffer im ersten Dart (von 10)', max: 10 },
      ziel: { leicht: 1, normal: 2, schwer: 3 },
      tipp: 'Wenn du vor dem ersten Dart länger zielst als sonst, ist das der Druck – halte dein normales Tempo bewusst ein.'
    }
  },
  kopf: {
    titel: 'Konzentration und Rhythmus verloren',
    warum: `<p>Deine Werte brechen im Laufe einer Einheit ein, du wirst gedanklich abgelenkt oder verlierst nach einer schwachen Aufnahme komplett den Faden. Konzentration ist eine begrenzte Ressource – und Rhythmus ist das, was sie schont.</p>
<p><b>Typische Ursachen:</b></p>
<ul>
<li><b>Zu lange Einheiten</b> ohne Pausen: Nach 20 bis 30 Minuten lässt die Konzentration bei vielen deutlich nach.</li>
<li><b>Frust-Kettenreaktion:</b> Ein schlechter Dart führt zu Hast, Hast zum nächsten schlechten Dart.</li>
<li><b>Gedanken schweifen ab:</b> an den Spielstand, an den Alltag, an das Handy.</li>
<li><b>Kein fester Rhythmus:</b> Jeder Dart wird anders vorbereitet, der Kopf muss ständig neu entscheiden.</li>
</ul>`,
    fixes: [
      'Mikropause nach jedem Fehlwurf: ein Atemzug, bevor du den nächsten Dart ansetzt.',
      'Reset-Pause nach zwei schwachen Aufnahmen in Folge: einen Schritt zurück, Arm ausschütteln, Routine neu starten.',
      'Training in Blöcke von 15 bis 20 Minuten mit kurzen Pausen aufteilen, Handy außer Reichweite.',
      'Mit festem Takt werfen („eins – zwei – drei“), damit der Kopf eine einfache Aufgabe hat.'
    ],
    drill: {
      id: 'r-kopf', titel: 'Serien-Fokus',
      wie: `<p><b>20 Aufnahmen</b> auf die T20 am Stück. Gezählt wird jede Aufnahme mit <b>mindestens 2 Darts im 20er-Segment</b>. Nach jeder Aufnahme, die das verfehlt, nimmst du eine bewusste Reset-Pause. Ziel ist, auch in der zweiten Hälfte so stark zu bleiben wie in der ersten.</p>`,
      eingabe: { typ: 'punkte', label: 'Aufnahmen mit mind. 2 Darts in der 20 (von 20)', max: 20 },
      ziel: { leicht: 6, normal: 9, schwer: 12 },
      tipp: 'Sind die letzten fünf Aufnahmen klar schwächer als die ersten fünf, ist es die Ausdauer im Kopf – plane eine Pause nach Aufnahme 10 ein.'
    }
  }
};
