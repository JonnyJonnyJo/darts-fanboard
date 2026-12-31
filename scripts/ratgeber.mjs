// Ratgeber & Kaufberatung (nur Deutsch, 22.12.2026): Dartscheibe aufhängen/Maße, Dartscheibe kaufen,
// Dartpfeile für Anfänger, elektronische Dartscheibe, Beleuchtung & Surround, Dartmatte + Übersicht /dart-ausruestung/.
// Shop-Links nur, wenn in scripts/affiliate.mjs eine Tracking-ID steht bzw. der Awin-Partner an ist (sonst AUS, kein Werbehinweis).
// Auto-Scoring-Abschnitte (Scolia, Autodarts, Target Omni) kommen aus scripts/aff-boxes.mjs; s-Einträge dürfen eine eigene id haben: [Überschrift, HTML, id].
// Aufbau je Seite: s = Abschnitte [Überschrift, HTML]; prod = Tabelle mit Produktarten; faq = echte Fragen (auch als FAQPage).
import { affOn, affLink, affNotice } from './affiliate.mjs';
import { AS_KEYS, autoScoringLong, autoScoringShort } from './aff-boxes.mjs';
import { topPick } from './aff-promo.mjs';

const STAND = 'Dezember 2026';
const HONEST = 'So sind wir vorgegangen: Wir haben die Produkte nicht im Labor getestet. Die Auswahl beruht auf Bauart, Herstellerangaben, den Regeln von PDC und WDF und dem, was sich in Vereinen und Ligen bewährt hat. Preise sind Richtwerte (Stand ' + STAND + ') und schwanken je nach Händler.';

const tbl = (head, rows) => `<table class="stack rg-t"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${head[i].replace(/<[^>]+>/g, '')}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const RG = [
  {
    url: '/dartscheibe-aufhaengen/', crumb: 'Dartscheibe aufhängen',
    title: 'Dartscheibe aufhängen: Höhe 1,73 m, Abstand 2,37 m & alle Maße | Darts aktuell',
    desc: 'Dartscheibe richtig aufhängen: Bullseye-Mitte 1,73 m hoch, Abwurflinie 2,37 m (E-Dart 2,44 m), Diagonale 2,93 m. Alle offiziellen Maße der Dartscheibe, Anleitung in 6 Schritten, Wandschutz und Licht.',
    h1: 'Dartscheibe <span>aufhängen</span>', intro: 'Höhe, Abstand und alle Maße der Dartscheibe nach den Regeln von PDC und WDF – für Steeldart und E-Dart. Mit Anleitung in sechs Schritten und den typischen Fehlern.',
    s: [
      ['Höhe und Abstand auf einen Blick', `Gemessen wird immer bis zur <b>Mitte des Bullseyes</b> und waagerecht ab der <b>Vorderseite der Scheibe</b> – nicht ab der Wand.
${tbl(['Maß', 'Steeldart', 'E-Dart (Soft)'], [
        ['Höhe: Boden bis Mitte Bullseye', '<b>1,73 m</b>', '<b>1,73 m</b> (einige Hersteller nennen 1,72 m)'],
        ['Abstand: Scheibenvorderseite bis Abwurflinie, waagerecht', '<b>2,37 m</b>', '<b>2,44 m</b> (E-Dart-Standard, z. B. beim DEDSV)'],
        ['Diagonale: Mitte Bullseye bis Abwurflinie am Boden', '<b>2,93 m</b>', 'ca. 2,99 m'],
        ['Abwurflinie (Oche)', 'Leiste oder Markierung; nach WDF-Regeln eine erhöhte Leiste, 38 mm hoch und 61 cm lang', 'Markierung oder Leiste']])}
<p>Die Diagonale ist der beste Kontrollwert: Stimmen Höhe und Diagonale, stimmt automatisch auch der waagerechte Abstand. Im englischen Maß sind es 5 Fuß 8 Zoll Höhe und 7 Fuß 9¼ Zoll Abstand.</p>`],
      ['So groß ist die Dartscheibe', `Eine regelgerechte Steeldartscheibe aus Sisal ist größer, als viele denken – der Zahlenring und der Rand gehören dazu.
${tbl(['Teil', 'Maß'], [
        ['Durchmesser der ganzen Scheibe', '451 mm, also rund <b>45 cm</b> (WDF-Toleranz ±3 mm)'],
        ['Punktebereich bis Außenkante Doppelring', '340 mm Durchmesser (170 mm von der Mitte)'],
        ['Mitte bis Außenkante Triple-Ring', '107 mm'],
        ['Innenbreite Doppel- und Triple-Ring', '8 mm'],
        ['Bullseye (50 Punkte), Innendurchmesser', '12,7 mm'],
        ['Bull (25 Punkte), Innendurchmesser', '31,8 mm'],
        ['Dicke einer Sisalscheibe', 'rund 38 mm'],
        ['Zahlen im Uhrzeigersinn ab oben', '20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5']])}
<p>Wenn irgendwo von einer „34-cm-Dartscheibe“ die Rede ist, ist meist nur der Punktebereich gemeint. Scheiben, die insgesamt nur 34 oder 40 cm groß sind, sind kleiner als das Turniermaß. Bei E-Dartscheiben zählt dagegen der Zielbereich: Turnierscheiben haben 15,5 Zoll (rund 39 cm), viele Heimgeräte nur 13 bis 13,5 Zoll.</p>`],
      ['Anleitung: Dartscheibe aufhängen in 6 Schritten', `<ol class="steps3">
<li><b>Platz wählen.</b> Du brauchst rund 3 m Länge (2,37 m Wurfabstand plus Platz zum Stehen und Ausholen) und mindestens 1 m Breite, besser 1,5 m. Keine Tür im Wurfbereich, kein Durchgang zwischen Spieler und Scheibe, nichts Zerbrechliches daneben.</li>
<li><b>Höhe anzeichnen.</b> Miss vom Boden, auf dem du stehst, <b>1,73 m</b> nach oben und markiere die Stelle: Hier soll die Mitte des Bullseyes sitzen. Liegt eine dicke Dartmatte, miss ab deren Oberfläche.</li>
<li><b>Halterung montieren.</b> Die meisten Scheiben haben hinten in der Mitte eine Halterung, die in ein Gegenstück an der Wand greift. Miss an der Scheibe, wie weit der Haken unter oder über der Bullseye-Mitte liegt, und setze das Wandteil entsprechend versetzt. Dübel passend zur Wand wählen (Beton, Ziegel, bei Rigips Hohlraumdübel) – eine Sisalscheibe wiegt um die 5 kg und bekommt bei jedem Treffer einen Stoß.</li>
<li><b>Ausrichten.</b> Die <b>20 gehört nach oben</b> (bei Standardscheiben das schwarze Feld). Viele Scheiben haben unten kleine Abstandshalter, die das Verdrehen verhindern. Hat deine Scheibe einen abnehmbaren Zahlenring, kannst du sie später drehen, um Verschleiß zu verteilen – der Ring kommt dann wieder mit der 20 nach oben.</li>
<li><b>Abwurflinie markieren.</b> Miss <b>2,37 m</b> (E-Dart: 2,44 m) waagerecht ab der <b>Vorderseite der Scheibe</b>, nicht ab der Wand – Scheibe und Halterung stehen 4 bis 5 cm vor. Kontrolliere mit der Diagonale: von der Bullseye-Mitte bis zur Linie am Boden 2,93 m. Markiere die Linie mit einer Oche-Leiste, Klebeband oder einer Dartmatte.</li>
<li><b>Schützen und beleuchten.</b> Ein <a href="/dart-beleuchtung/#surround">Surround</a> fängt Fehlwürfe ab, eine <a href="/dartmatte/">Dartmatte</a> schützt den Boden und eine <a href="/dart-beleuchtung/">Beleuchtung</a> sorgt dafür, dass du keine Schatten auf der Scheibe hast.</li></ol>`],
      ['Was kommt hinter und um die Dartscheibe?', 'Pfeile, die danebengehen, landen in der Wand. Dagegen helfen: ein <b>Surround</b> (Schaumstoffring um die Scheibe, meist 15 bis 30 €), ein <b>Dartschrank</b> mit Türen, der die Wand großflächig schützt und die Scheibe verdeckt, wenn nicht gespielt wird, oder eine <b>Wandschutzplatte</b> (Kork, Schaumstoff) hinter der Scheibe. Bei dünnen Wänden zu Nachbarn dämpft eine weiche Platte zwischen Scheibe und Wand die dumpfen Schläge.'],
      ['Licht: keine Schatten auf der Scheibe', 'Eine Deckenlampe hinter dem Spieler wirft den Schatten des eigenen Arms und der steckenden Pfeile auf die Scheibe. Besser ist Licht, das von vorne und von mehreren Seiten kommt – am einfachsten mit einem LED-Ringlicht um die Scheibe. Mehr dazu im Ratgeber <a href="/dart-beleuchtung/">Dart-Beleuchtung</a>.'],
      ['E-Dartscheibe aufhängen', 'Auch elektronische Scheiben hängen mit der Bullseye-Mitte auf <b>1,73 m</b>. Die Abwurflinie liegt beim E-Dart in den meisten Ligen bei <b>2,44 m</b>. E-Dartscheiben werden meist mit zwei Schrauben in Schlüssellöchern auf der Rückseite aufgehängt; denk an eine Steckdose in der Nähe und daran, dass Kabel nicht im Wurfbereich hängen. Welche Scheibe sich lohnt, steht im Ratgeber <a href="/elektronische-dartscheibe/">elektronische Dartscheibe</a>.'],
      ['Die häufigsten Fehler', '<ul><li>Höhe bis zur <b>Oberkante</b> der Scheibe gemessen statt bis zur Bullseye-Mitte.</li><li>Abstand ab der <b>Wand</b> gemessen – dann ist die Linie 4 bis 5 cm zu nah.</li><li>Die 20 steht schief oder nicht oben.</li><li>Licht nur von hinten, dadurch Schatten auf der Scheibe.</li><li>Die Scheibe hängt neben einer Tür – wer hereinkommt, läuft in die Wurflinie.</li></ul>']],
    faq: [
      ['Wie hoch hängt eine Dartscheibe?', 'Die Mitte des Bullseyes hängt 1,73 Meter über dem Boden – bei Steeldart und bei E-Dart. Gemessen wird ab dem Boden, auf dem der Spieler steht.'],
      ['Wie groß ist der Abstand zur Dartscheibe?', 'Beim Steeldart 2,37 Meter, beim E-Dart in den meisten Ligen 2,44 Meter – jeweils waagerecht von der Vorderseite der Scheibe bis zur Abwurflinie. Diagonal von der Bullseye-Mitte bis zur Linie am Boden sind es beim Steeldart 2,93 Meter.'],
      ['Warum ist der Abstand beim Dart 2,37 Meter?', 'Das Maß kommt aus dem englischen System: 7 Fuß 9¼ Zoll. Früher wurde in englischen Pubs je nach Region aus unterschiedlichen Entfernungen geworfen; die Verbände haben sich auf diesen Wert als einheitlichen Standard geeinigt.'],
      ['Wie groß ist eine Dartscheibe?', 'Eine Turnier-Steeldartscheibe hat 451 Millimeter Durchmesser, also rund 45 Zentimeter. Der Bereich mit Punkten bis zum Doppelring misst 34 Zentimeter.'],
      ['Was macht man hinter die Dartscheibe?', 'Zum Schutz der Wand einen Surround um die Scheibe, einen Dartschrank oder eine Wandschutzplatte aus Kork oder Schaumstoff. Eine weiche Platte dämpft zusätzlich den Schall.'],
      ['Wie viel Platz braucht man für eine Dartscheibe?', 'Rund 3 Meter Länge und mindestens 1 Meter Breite. Im Wurfbereich sollten keine Türen und Durchgänge liegen.']],
    links: [['/darts-regeln/', 'Darts-Regeln einfach erklärt'], ['/dartscheibe-kaufen/', 'Dartscheibe kaufen: Kaufberatung'], ['/dartmatte/', 'Dartmatte mit Abwurflinie'], ['/dart-beleuchtung/', 'Dart-Beleuchtung & Surround'], ['/darts-tipps/', 'Darts-Tipps: besser werden']]
  },
  {
    url: '/dartscheibe-kaufen/', crumb: 'Dartscheibe kaufen', buy: true, aff: AS_KEYS, mod: '2026-12-23',
    title: 'Dartscheibe kaufen: Sisal, Draht & Preis – worauf es wirklich ankommt | Darts aktuell',
    desc: 'Welche Dartscheibe kaufen? Kaufberatung für Steeldartscheiben: Sisal, dünne Drähte, klammerlose Spinne, Turniermaß 45 cm, Preisklassen von 30 bis 120 € und Pflege – ehrlich erklärt.',
    h1: 'Dartscheibe <span>kaufen</span>', intro: 'Worauf es bei einer Steeldartscheibe ankommt, was du für dein Geld bekommst und welche Bauart zu dir passt – ohne Testsieger-Theater.',
    s: [
      ['Kurz gesagt', 'Für zuhause und für den Verein ist eine <b>Sisal-Steeldartscheibe im Turniermaß (45 cm)</b> mit <b>klammerloser Spinne und dünnen Drähten</b> die beste Wahl. Solche Scheiben kosten etwa 45 bis 75 € und halten bei normalem Training mehrere Jahre. Scheiben aus Papier oder Kork und sehr billige Komplettsets lohnen sich nicht: Die Pfeile halten schlecht, die Felder fransen schnell aus.'],
      ['Steeldart oder E-Dart?', tbl(['Merkmal', 'Steeldartscheibe (Sisal)', 'E-Dartscheibe'], [
        ['Spielgefühl', 'wie im Fernsehen und bei der PDC', 'eigenes Spiel, eher Kneipe und Liga'],
        ['Punkte zählen', 'selbst oder mit App/Tafel', 'zählt automatisch'],
        ['Lautstärke', 'dumpfer Schlag', 'deutlich lauter (Klacken der Segmente)'],
        ['Pfeile', 'Steeldarts mit Metallspitze', 'Softdarts mit Kunststoffspitze'],
        ['Abstand', '2,37 m', 'meist 2,44 m'],
        ['Strom', 'nein', 'ja (Netzteil oder Batterien)'],
        ['Preis', 'gute Scheibe ab ca. 45 €', 'Einstieg ab ca. 40 €, Turniergröße ab ca. 100 €']]) + '<p>Wer so spielen will wie Littler, Humphries und Co., nimmt Steel. Für Familien mit kleinen Kindern oder Partys mit vielen Mitspielern kann eine <a href="/elektronische-dartscheibe/">elektronische Dartscheibe</a> besser passen.</p>'],
      ['Material: Sisal', 'Gute Steeldartscheiben bestehen aus gepressten <b>Sisalfasern</b>. Der Pfeil schiebt die Fasern beim Eindringen auseinander, nach dem Herausziehen schließt sich das Loch wieder weitgehend. Deshalb halten Sisalscheiben lange. Hersteller werben mit „Dual Core“ oder „Triple Core“: Dabei werden Fasern unterschiedlicher Dichte kombiniert, damit die Pfeile besser halten und die viel getroffenen Felder länger durchhalten.'],
      ['Die Drähte (Spinne)', 'Die Drähte trennen die Felder. Je dünner und flacher sie sind, desto seltener prallt ein Pfeil ab (<b>Bounce-out</b>) und desto weniger Pfeile werden in ein falsches Feld abgelenkt. Es gibt drei Bauarten:<ul><li><b>Runde Drähte</b>: günstig, aber mehr Abpraller.</li><li><b>Dreieckige Drähte</b>: lenken Pfeile ins Feld hinein ab.</li><li><b>Klingen-Drähte (Blade)</b>: sehr dünn, die wenigsten Abpraller – Standard bei guten Scheiben.</li></ul>Wichtig ist auch die Befestigung: <b>Klammerlose (staple-free)</b> Spinnen sind von hinten befestigt, vorne stören keine Klammern, an denen Pfeile abprallen.'],
      ['Turniermaß und Zahlenring', 'Achte auf 45 cm Durchmesser (451 mm) und die Standard-Zahlenfolge mit der 20 oben. Ein <b>abnehmbarer Zahlenring</b> ist praktisch: Du drehst die Scheibe alle paar Wochen ein Stück weiter, damit nicht immer dieselben Fasern rund um die Triple 20 getroffen werden, und setzt den Ring wieder mit der 20 nach oben auf.'],
      ['Preisklassen: was du für dein Geld bekommst', tbl(['Preisklasse', 'Was du bekommst', 'Für wen'], [
        ['ca. 25–45 €', 'Sisal, oft runde Drähte oder einfache Spinne, teils mit Klammern', 'Gelegenheitsspieler, Partykeller'],
        ['ca. 45–75 €', 'klammerlose Spinne mit dünnen Klingen-Drähten, drehbarer Zahlenring', 'die meisten Hobby- und Vereinsspieler'],
        ['ca. 75–130 €', 'dichtere Fasern (Dual/Triple Core), besonders dünne Drähte, längere Haltbarkeit', 'viel Training, Liga, Vereinsheim']])],
      ['Pflege: so hält die Scheibe länger', '<ul><li>Scheibe regelmäßig <b>drehen</b> (siehe oben).</li><li>Pfeile mit einer leichten Drehbewegung herausziehen, nicht reißen.</li><li>Spitzen glatt halten: Grate an den Metallspitzen mit einem Spitzenschärfer entfernen – zu spitz geschliffene Spitzen schneiden aber die Fasern.</li><li><b>Niemals nass machen</b>: Sisal quillt auf. Auch nicht direkt neben die Heizung hängen.</li><li>Softdarts haben auf einer Sisalscheibe nichts zu suchen – und Steeldarts nichts auf einer E-Dartscheibe.</li></ul>'],
      ['Automatisch zählen: Auto-Scoring', autoScoringShort('kaufen'), 'auto-scoring'],
      ['Komplettsets und Dartschränke', 'Sets aus Scheibe, Schrank und Pfeilen sind bequem. Die beiliegenden Pfeile sind aber meist einfache Messingdarts. Wenn du ernsthaft spielen willst, lohnt sich eine gute Scheibe plus eigene Pfeile – siehe <a href="/dartpfeile-fuer-anfaenger/">Dartpfeile für Anfänger</a>.']],
    prodH: 'Bauarten und Beispiele',
    prod: [
      ['Einsteiger-Sisalscheibe', 'Sisal, einfache Spinne', 'Gelegenheitsspieler', 'ca. 25–45 €', 'Steeldartscheibe Sisal'],
      ['Winmau Diamond Plus', 'Sisal, klammerloses Bull, Drahtsystem gegen Abpraller', 'günstiger Einstieg mit Turniermaß', 'ca. 35–45 €', 'Winmau Diamond Plus Dartscheibe'],
      ['Winmau Blade 6', 'Sisal, klammerlos, Klingen-Drähte', 'Hobby und Verein', 'ca. 50–70 €', 'Winmau Blade 6 Dartscheibe'],
      ['Unicorn Eclipse Pro 2', 'Sisal, klammerlos, dünne Drähte', 'Hobby und Verein', 'ca. 55–75 €', 'Unicorn Eclipse Pro 2'],
      ['Winmau Blade 6 Triple Core', 'drei Faserdichten, Klingen-Drähte; laut Hersteller die offizielle PDC-Scheibe', 'viel Training, Liga', 'ca. 75–100 €', 'Winmau Blade 6 Triple Core']],
    faq: [
      ['Welche Dartscheibe ist für Anfänger gut?', 'Eine Sisal-Steeldartscheibe im Turniermaß mit klammerloser Spinne. Solche Scheiben gibt es ab etwa 35 bis 45 Euro; zwischen 45 und 75 Euro bekommst du dünne Klingen-Drähte und deutlich weniger Abpraller.'],
      ['Wie lange hält eine Dartscheibe?', 'Eine gute Sisalscheibe hält bei normalem Hobbytraining mehrere Jahre, wenn du sie regelmäßig drehst und nicht nass machst. Bei täglichem Training im Verein ist sie früher durch.'],
      ['Sisal oder Papier – welche Dartscheibe ist besser?', 'Sisal. Papier- und Korkscheiben sind billiger, aber die Pfeile halten schlechter und die Felder fransen schnell aus.'],
      ['Kann man eine Dartscheibe drehen?', 'Ja, bei Scheiben mit abnehmbarem Zahlenring. Du drehst die Scheibe ein Segment weiter und setzt den Zahlenring wieder mit der 20 nach oben auf. So verteilt sich der Verschleiß.'],
      ['Wie viel kostet eine gute Dartscheibe?', 'Eine gute Steeldartscheibe für Hobby und Verein kostet etwa 45 bis 75 Euro. Darüber zahlst du vor allem für dichtere Fasern und längere Haltbarkeit.']],
    links: [['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen: Höhe & Abstand'], ['/dartpfeile-fuer-anfaenger/', 'Dartpfeile für Anfänger'], ['/dart-beleuchtung/', 'Beleuchtung & Surround'], ['/dart-ausruestung/', 'Alle Ratgeber zur Ausrüstung']]
  },
  {
    url: '/dartpfeile-fuer-anfaenger/', crumb: 'Dartpfeile für Anfänger', buy: true,
    title: 'Dartpfeile für Anfänger: Gewicht, Wolfram & Griff – Steeldarts richtig kaufen | Darts aktuell',
    desc: 'Welche Dartpfeile für Anfänger? Gewicht (21–25 g), Wolfram-Anteil, Barrel-Form, Grip, Schäfte und Flights einfach erklärt – mit Preisrahmen und den häufigsten Fehlkäufen.',
    h1: 'Dartpfeile für <span>Anfänger</span>', intro: 'Gewicht, Material, Form und Zubehör: Was bei den ersten eigenen Steeldarts wirklich zählt – und wofür du kein Geld ausgeben musst.',
    s: [
      ['Kurz gesagt', 'Für den Anfang sind <b>Steeldarts mit 21 bis 25 Gramm</b>, einem <b>Wolframanteil von 80 bis 90 %</b> und einem geraden Barrel mit leichtem Grip eine gute Wahl. Dazu mittellange Schäfte und Standard-Flights. Solche Sets kosten etwa <b>30 bis 60 €</b>. Am besten wirfst du vorher ein paar Pfeile zur Probe – im Verein, bei Freunden oder im Fachgeschäft.'],
      ['So ist ein Dartpfeil aufgebaut', tbl(['Teil', 'Wofür', 'Darauf achten'], [
        ['Spitze', 'steckt in der Scheibe', 'Steeldarts: Metallspitze; bei Grat nachschleifen'],
        ['Barrel', 'Griffstück, bestimmt Gewicht und Gefühl', 'Gewicht, Material, Form, Grip'],
        ['Schaft', 'verbindet Barrel und Flight', 'Länge und Material (Kunststoff, Alu, Carbon)'],
        ['Flight', 'stabilisiert den Flug', 'Form und Größe']])],
      ['Das richtige Gewicht', 'Steeldarts wiegen meist zwischen 18 und 30 Gramm, erlaubt sind nach den Regeln bis 50 Gramm und 30,5 cm Länge. Schwerere Pfeile fliegen gerader und stabiler, leichtere brauchen mehr Bogen. Für Einsteiger hat sich der Bereich <b>21 bis 25 Gramm</b> bewährt. Viele Profis werfen Pfeile zwischen gut 20 und 26 Gramm – es gibt kein „richtiges“ Gewicht, nur eines, mit dem du gleichmäßig wirfst.'],
      ['Material: Messing, Nickel-Silber, Wolfram', tbl(['Material', 'Eigenschaften', 'Preis (Set)'], [
        ['Messing', 'günstig, aber dick bei gleichem Gewicht – die Pfeile blockieren sich in der Triple 20', 'ca. 10–20 €'],
        ['Nickel-Silber', 'etwas schlanker als Messing, robust', 'ca. 15–30 €'],
        ['Wolfram 80 %', 'schlank, guter Einstieg', 'ca. 25–45 €'],
        ['Wolfram 90 %', 'noch schlanker, Standard bei vielen Vereinsspielern', 'ca. 40–80 €'],
        ['Wolfram 95–97 %', 'sehr schlank, Profi-Modelle', 'ab ca. 70 €']]) + '<p>Je höher der Wolframanteil, desto dünner ist der Barrel bei gleichem Gewicht. Das hilft vor allem dann, wenn schon zwei Pfeile in der Triple 20 stecken. Für den Anfang reichen 80 bis 90 %.</p>'],
      ['Barrel-Form und Schwerpunkt', '<ul><li><b>Gerade (straight)</b>: gleich dick über die ganze Länge, man kann an verschiedenen Stellen greifen – gut für Einsteiger, die ihren Griff noch suchen.</li><li><b>Torpedo</b>: vorne dicker, Schwerpunkt vorne; fliegt „nach vorne gezogen“.</li><li><b>Bomben- oder Tropfenform</b>: dick in der Mitte, Schwerpunkt mittig, gut für einen kurzen Griff.</li></ul>'],
      ['Grip: wie rau soll der Barrel sein?', 'Der Grip sind Rillen, Ringe oder eine Rändelung auf dem Barrel. Ein mittlerer Grip passt den meisten. Wer schnell schwitzige Finger bekommt, braucht mehr Grip; ist er zu scharf, bleibt der Pfeil beim Loslassen hängen.'],
      ['Schäfte und Flights', 'Schäfte gibt es in Längen von kurz bis lang. <b>Mittellange („medium“ oder „in-between“) Schäfte</b> sind ein guter Start. Kunststoffschäfte sind billig, brechen aber; Aluschäfte lösen sich gerne – ein kleiner Gummiring (O-Ring) hilft. Bei den Flights sind <b>Standard-Flights</b> am stabilsten; kleinere Formen (Kite, Slim, Pear) fliegen schneller, verzeihen aber weniger. Schäfte und Flights sind Verschleißteile, kauf gleich ein paar Ersatzsätze.'],
      ['Steeldarts und Softdarts nicht verwechseln', 'Softdarts haben Kunststoffspitzen und sind für E-Dartscheiben gedacht, sie wiegen meist 16 bis 18 Gramm. <b>Steeldarts nie auf eine E-Dartscheibe werfen</b> – das zerstört die Segmente. Für Sisalscheiben gibt es nur Steeldarts.'],
      ['Typische Fehlkäufe', '<ul><li>Sehr schwere Pfeile, „weil Profis die auch haben“ – gewicht nach Gefühl wählen, nicht nach Namen.</li><li>Das teuerste 97-%-Set als erster Pfeil: kein Fehler, aber für den Anfang unnötig.</li><li>Billige Messingdarts für regelmäßiges Training: Sie stehen sich in der Triple 20 im Weg.</li><li>Keine Ersatz-Flights und -Schäfte: Die gehen schneller kaputt als gedacht.</li></ul>']],
    prodH: 'Worauf du beim Kauf achten kannst',
    prod: [
      ['Steeldarts 22–24 g, 80 % Wolfram', 'gerader Barrel, mittlerer Grip', 'Einsteiger', 'ca. 25–45 €', 'Steeldarts 22g 80% Wolfram'],
      ['Steeldarts 22–24 g, 90 % Wolfram', 'schlanker Barrel', 'Einsteiger mit Ehrgeiz, Verein', 'ca. 40–80 €', 'Steeldarts 23g 90% Wolfram'],
      ['Messing-Steeldarts', 'dicker Barrel, robust', 'Gästepfeile, Partykeller', 'ca. 10–20 €', 'Messing Steeldarts Set'],
      ['Schäfte und Flights (Sortiment)', 'mehrere Längen und Formen', 'zum Ausprobieren und als Ersatz', 'ca. 8–20 €', 'Dart Flights Schäfte Set'],
      ['Spitzenschärfer und O-Ringe', 'Zubehör', 'alle', 'ca. 5–10 €', 'Dart Spitzenschärfer']],
    faq: [
      ['Welches Gewicht sollten Dartpfeile für Anfänger haben?', 'Ein guter Startbereich sind Steeldarts mit 21 bis 25 Gramm. Entscheidend ist, dass du mit dem Pfeil gleichmäßig werfen kannst.'],
      ['Wie viel Prozent Wolfram brauchen Dartpfeile?', 'Für Einsteiger reichen 80 bis 90 Prozent. Mehr Wolfram macht den Pfeil bei gleichem Gewicht schlanker, aber auch teurer.'],
      ['Was kosten gute Dartpfeile?', 'Gute Einsteiger-Steeldarts aus Wolfram kosten etwa 30 bis 60 Euro. Profi-Modelle mit 95 bis 97 Prozent Wolfram gibt es ab etwa 70 Euro.'],
      ['Wie schwer dürfen Dartpfeile maximal sein?', 'Nach den Regeln bis 50 Gramm bei höchstens 30,5 Zentimeter Länge. Üblich sind 18 bis 30 Gramm.'],
      ['Kann man Steeldarts auf einer E-Dartscheibe benutzen?', 'Nein. Auf E-Dartscheiben gehören Softdarts mit Kunststoffspitze, Steeldarts beschädigen die Segmente.']],
    links: [['/darts-tipps/', 'Darts-Tipps: Stand, Griff, Wurf'], ['/dartscheibe-kaufen/', 'Dartscheibe kaufen'], ['/checkout-rechner/', 'Checkout-Tabelle 170 bis 2'], ['/dart-ausruestung/', 'Alle Ratgeber zur Ausrüstung']]
  },
  {
    url: '/elektronische-dartscheibe/', crumb: 'Elektronische Dartscheibe', buy: true, aff: AS_KEYS, mod: '2026-12-23',
    title: 'Elektronische Dartscheibe kaufen: Turniergröße, Lautstärke & App | Darts aktuell',
    desc: 'Elektronische Dartscheibe kaufen: 13 oder 15,5 Zoll, Lochabstand, Lautstärke, Spiele, Netzteil und Smartboards mit App für Online-Darts. Preisrahmen, Vor- und Nachteile gegenüber Steeldart.',
    h1: 'Elektronische <span>Dartscheibe</span>', intro: 'E-Dartscheiben zählen selbst und machen Partys einfach. Worauf du achten musst, damit es nicht beim lauten Spielzeug bleibt.',
    s: [
      ['Kurz gesagt', 'Für Familie und Partys reicht eine einfache E-Dartscheibe für <b>40 bis 70 €</b>. Wer regelmäßig trainieren oder in einer E-Dart-Liga spielen will, nimmt eine Scheibe in <b>Turniergröße (15,5 Zoll Zielbereich)</b> mit feinem Lochraster – ab etwa 100 €. <b>Smartboards</b> verbinden sich per Bluetooth mit einer App und ermöglichen Online-Spiele gegen andere. Bedenke: E-Dart ist deutlich lauter als Steeldart.'],
      ['E-Dart oder Steeldart?', '<ul><li><b>Für E-Dart spricht</b>: Punkte werden automatisch gezählt, viele Spiele und Spieler, Kunststoffspitzen sind sicherer für Kinder und Wände.</li><li><b>Für Steeldart spricht</b>: das Spiel aus dem Fernsehen, leiser, keine Technik, die kaputtgehen kann. Mehr dazu in der <a href="/dartscheibe-kaufen/">Kaufberatung Steeldartscheibe</a>.</li></ul>'],
      ['Größe: 13 oder 15,5 Zoll', 'Bei E-Dartscheiben zählt der <b>Zielbereich</b> (bis zum äußeren Doppelring). Turnierscheiben haben <b>15,5 Zoll</b>, also rund 39 cm – die Felder sind größer als bei einer Steeldartscheibe. Viele günstige Heimgeräte haben nur <b>13 bis 13,5 Zoll</b>. Wer später in einer Liga oder an Automaten spielen will, gewöhnt sich besser gleich an die Turniergröße.'],
      ['Lochraster und Abpraller', 'Die Segmente bestehen aus Kunststoff mit vielen kleinen Löchern. Je <b>feiner das Raster</b> und je schmaler die Stege zwischen den Löchern, desto seltener prallen Pfeile ab. Achte auch darauf, dass Segmente einzeln ausgetauscht werden können – sie sind Verschleißteile.'],
      ['Lautstärke', 'Jeder Treffer klackt, dazu kommen Töne und Ansagen. Ton abschalten können die meisten Scheiben, das Klacken bleibt. In Mietwohnungen hilft eine weiche Platte zwischen Scheibe und Wand. Einige Hersteller werben mit besonders leisen Segmenten – verlass dich aber nicht auf „flüsterleise“.'],
      ['Spiele, Spieler und Strom', 'Wichtig sind 501 und 301 mit wählbarem Double-In und Double-Out, Cricket und ein paar Partyspiele. Für Familien zählt, wie viele Spieler gleichzeitig angezeigt werden (oft bis 8 oder 16). Ein <b>Netzteil</b> ist auf Dauer bequemer als Batterien; denk an die Steckdose in der Nähe der Scheibe.'],
      ['Smartboards mit App', 'Smartboards wie die verbreitete Granboard-Reihe (Granboard 3s: 15,5 Zoll, Granboard 132: 13,2 Zoll) haben kein eigenes Display, sondern verbinden sich per Bluetooth mit Handy oder Tablet. Die App zählt, speichert Statistiken und vermittelt Online-Spiele gegen Gegner aus aller Welt. Prüfe vor dem Kauf, ob die App kostenlos ist oder ein Abo braucht und ob sie für dein Handy verfügbar ist.'],
      ['Auto-Scoring für Steeldart: Scolia, Autodarts & Co.', autoScoringLong('edart'), 'auto-scoring'],
      ['Softdarts und Ersatzspitzen', 'Softdarts wiegen meist 16 bis 18 Gramm. Die Kunststoffspitzen brechen ab und zu ab; Ersatzspitzen (meist mit 2BA-Gewinde) kosten wenig – kauf gleich eine Packung mit. Und noch einmal: keine Steeldarts auf eine E-Dartscheibe.'],
      ['Aufhängen', 'Bullseye-Mitte auf <b>1,73 m</b>, Abwurflinie in den meisten E-Dart-Ligen <b>2,44 m</b>. Alle Maße stehen in der Anleitung <a href="/dartscheibe-aufhaengen/">Dartscheibe aufhängen</a>.']],
    prodH: 'Bauarten im Überblick',
    prod: [
      ['Einfache E-Dartscheibe (13 Zoll)', 'Display, viele Spiele, Batterie oder Netzteil', 'Familie, Kinder, Party', 'ca. 40–70 €', 'elektronische Dartscheibe'],
      ['E-Dartscheibe in Turniergröße (15,5 Zoll)', 'größere Felder, feines Lochraster', 'Training, E-Dart-Liga', 'ca. 100–200 €', 'elektronische Dartscheibe 15,5 Zoll Turnier'],
      ['Smartboard mit App (z. B. Granboard)', 'Bluetooth, Online-Spiele, Statistik', 'Online-Darts, Technikfans', 'ca. 100–200 €', 'Granboard Dartscheibe'],
      ['Softdarts 16–18 g', 'Kunststoffspitzen', 'alle E-Dart-Spieler', 'ca. 15–50 €', 'Softdarts 18g Wolfram'],
      ['Ersatzspitzen (2BA)', 'Verschleißteil', 'alle E-Dart-Spieler', 'ca. 5–10 €', 'Softdart Spitzen 2BA']],
    faq: [
      ['Welche elektronische Dartscheibe ist gut?', 'Für regelmäßiges Training eine Scheibe in Turniergröße mit 15,5 Zoll Zielbereich und feinem Lochraster. Für Familie und Partys reicht eine einfache 13-Zoll-Scheibe.'],
      ['Wie laut ist eine elektronische Dartscheibe?', 'Deutlich lauter als eine Steeldartscheibe, weil jeder Treffer im Kunststoffsegment klackt. Den Ton kann man meist abschalten, das Klacken nicht.'],
      ['Welcher Abstand gilt beim E-Dart?', 'In den meisten E-Dart-Ligen 2,44 Meter waagerecht bis zur Abwurflinie, die Bullseye-Mitte hängt auf 1,73 Meter.'],
      ['Kann man Steeldart automatisch zählen lassen?', 'Ja, mit Auto-Scoring-Systemen wie Scolia Home 2, Autodarts oder Target Omni. Kameras um eine normale Sisalscheibe erkennen jeden Pfeil und schicken die Punkte an eine App. Je nach System kosten sie etwa 300 bis 1.000 Euro, Scheibe und Surround meist extra.'],
      ['Kann man auf einer E-Dartscheibe online spielen?', 'Ja, mit Smartboards, die sich per Bluetooth mit einer App verbinden. Die App vermittelt Spiele gegen andere Spieler und speichert Statistiken.'],
      ['Wie schwer sind Softdarts?', 'Meist 16 bis 18 Gramm. Sie haben Kunststoffspitzen, die man bei Bruch einfach austauscht.']],
    links: [['/dartscheibe-kaufen/', 'Steeldartscheibe kaufen'], ['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen'], ['/darts-punkte-rechner/', 'Punkte-Rechner für Steeldart'], ['/dart-ausruestung/', 'Alle Ratgeber zur Ausrüstung']]
  },
  {
    url: '/dart-beleuchtung/', crumb: 'Dart-Beleuchtung', buy: true,
    title: 'Dart-Beleuchtung & Surround: Ringlicht, Montage & Wandschutz | Darts aktuell',
    desc: 'Dart-Beleuchtung ohne Schatten: LED-Ringlicht, Strahler oder Dartschrank-Licht im Vergleich, Lichtfarbe, Stromversorgung und Kompatibilität – plus was ein Surround bringt.',
    h1: 'Dart-Beleuchtung <span>& Surround</span>', intro: 'Gutes Licht verbessert dein Spiel mehr als ein teurer Pfeil – und ein Surround rettet Wand und Spitzen. So findest du die passende Lösung.',
    s: [
      ['Kurz gesagt', 'Ziel ist eine <b>helle, gleichmäßig ausgeleuchtete Scheibe ohne Schatten</b>. Am einfachsten geht das mit einem <b>LED-Ringlicht</b>, das um die Scheibe montiert wird (etwa 30 bis 120 €). Ein <b>Surround</b> (15 bis 30 €) schützt die Wand vor Fehlwürfen. Vor dem Kauf prüfen: passt das Licht zu deiner Scheibe, zum Surround und gegebenenfalls in deinen Dartschrank?'],
      ['Warum Schatten stören', 'Hängt die Lampe an der Decke hinter dir, wirft dein Arm beim Zielen einen Schatten, und jeder steckende Pfeil wirft einen Schatten auf die Felder daneben. Das Auge muss ständig nachjustieren. Licht von vorne und von mehreren Seiten zugleich löst das Problem.'],
      ['Die Bauarten', tbl(['Bauart', 'So funktioniert es', 'Vorteile', 'Nachteile'], [
        ['LED-Ringlicht', 'Ring um die Scheibe, LEDs leuchten von allen Seiten nach innen (z. B. Winmau Plasma; Target Corona Vision gibt es als Ring mit Surround)', 'nahezu schattenfrei, kompakt', 'muss zur Scheibe und zum Surround passen'],
        ['Strahler mit Armen', 'Leuchte über oder vor der Scheibe, oft mit mehreren Armen', 'sehr hell, unabhängig von der Scheibe', 'braucht Platz, Arme können getroffen werden'],
        ['Licht im Dartschrank', 'LED-Leiste oder Spots in der Schranktür', 'aufgeräumt, einfach', 'je nach Winkel Schatten'],
        ['Deckenstrahler', 'gerichteter Spot von schräg vorne', 'unsichtbar, kein Kabel an der Scheibe', 'Montage aufwendiger']])],
      ['Worauf achten', '<ul><li><b>Schattenfreiheit</b>: Licht von mehreren Seiten ist wichtiger als maximale Helligkeit.</li><li><b>Helligkeit</b>: Eine feste Norm für zuhause gibt es nicht. Die Scheibe sollte deutlich heller sein als der Raum, ohne dass Drähte glänzen.</li><li><b>Lichtfarbe</b>: neutralweiß (etwa 4.000 bis 5.000 Kelvin) zeigt die Farben der Felder am natürlichsten.</li><li><b>Blendung</b>: Die LEDs sollen auf die Scheibe zeigen, nicht in deine Augen.</li><li><b>Strom</b>: USB oder Netzteil, Kabel sauber aus dem Wurfbereich führen. Dimmbare Modelle sind praktisch.</li><li><b>Kompatibilität</b>: Ringlichter sind für Scheiben im Turniermaß (45 cm) gemacht. Einige werden auf einen Surround gesetzt, andere ersetzen ihn, manche passen nicht in jeden Dartschrank.</li></ul>'],
      ['Surround: Schutz für Wand und Spitzen', 'Ein <b id="surround">Surround</b> ist ein Ring aus robustem Schaumstoff (meist EVA), der um die Scheibe gelegt wird. Fehlwürfe landen darin statt in der Wand, und die Spitzen werden nicht stumpf. Achte auf eine Variante für Scheiben mit 45 cm Durchmesser und darauf, ob dein Ringlicht dazu passt. Für noch mehr Schutz gibt es <b>Dartschränke</b> mit Türen oder Wandschutzplatten aus Kork.'],
      ['Selbst bauen?', 'Mit einer LED-Leiste in einem Holz- oder Alurahmen um die Scheibe lässt sich ein Ringlicht nachbauen. Achte auf einen sicheren Netzanschluss und darauf, dass keine Kabel und Kanten im Trefferbereich liegen – ein Fehlwurf ins Kabel ist ärgerlich.']],
    prodH: 'Bauarten und Beispiele',
    prod: [
      ['LED-Ringlicht (z. B. Winmau Plasma)', '360°-Ring um die Scheibe, Wandmontage', 'die meisten Spieler', 'ca. 65–120 €', 'Winmau Plasma Dart Beleuchtung'],
      ['LED-Ring mit Surround (z. B. Target Corona Vision)', 'Licht und Fehlwurf-Schutz in einem', 'die meisten Spieler', 'je nach Version ca. 70–130 €', 'Target Corona Vision'],
      ['Einfaches LED-Ringlicht', 'Ring, oft USB', 'kleines Budget', 'ca. 25–45 €', 'Dartscheibe LED Ringlicht'],
      ['Strahler mit Armen', 'Leuchte vor der Scheibe', 'Vereinsheim, Partykeller', 'ca. 40–120 €', 'Dartscheibe Beleuchtung Strahler'],
      ['Surround für 45-cm-Scheiben', 'EVA-Schaum', 'alle Steeldart-Spieler', 'ca. 15–30 €', 'Dart Surround'],
      ['Dartschrank', 'Schrank mit Türen, teils mit Licht', 'Wohnzimmer, Mietwohnung', 'ca. 40–150 €', 'Dartschrank']],
    faq: [
      ['Welche Beleuchtung ist die beste für Darts?', 'Licht, das die Scheibe gleichmäßig von mehreren Seiten ausleuchtet, zum Beispiel ein LED-Ringlicht um die Scheibe. Eine Lampe hinter dem Spieler wirft Schatten.'],
      ['Welche Lichtfarbe ist gut für eine Dartscheibe?', 'Neutralweiß mit etwa 4.000 bis 5.000 Kelvin. So wirken die Farben der Felder natürlich und die Augen ermüden weniger.'],
      ['Was ist ein Surround beim Darts?', 'Ein Schaumstoffring um die Dartscheibe, der Fehlwürfe auffängt. Er schützt die Wand und verhindert, dass die Spitzen stumpf werden.'],
      ['Passt ein Ringlicht in jeden Dartschrank?', 'Nicht immer. Ringlichter sind für Scheiben mit 45 Zentimeter Durchmesser gemacht und tragen auf; vor dem Kauf die Maße des Schranks und die Herstellerangaben prüfen.']],
    links: [['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen'], ['/dartmatte/', 'Dartmatte'], ['/dartscheibe-kaufen/', 'Dartscheibe kaufen'], ['/dart-ausruestung/', 'Alle Ratgeber zur Ausrüstung']]
  },
  {
    url: '/dartmatte/', crumb: 'Dartmatte', buy: true,
    title: 'Dartmatte: Größe, Material & Abwurflinie – welche Matte passt? | Darts aktuell',
    desc: 'Dartmatte kaufen: Größen (300 × 60 cm bis 300 × 95 cm), Gummi, Teppich oder PVC, Markierungen für 2,37 m und 2,44 m – und wie du die Matte richtig hinlegst, damit der Abstand stimmt.',
    h1: '<span>Dartmatte</span>', intro: 'Eine Dartmatte schützt den Boden, schont die Spitzen und zeigt die Abwurflinie. Welche Größe und welches Material passt – und der häufigste Fehler beim Hinlegen.',
    s: [
      ['Kurz gesagt', 'Eine Dartmatte ist meist <b>300 cm lang</b> und 60 bis 95 cm breit, hat aufgedruckte Abwurflinien für <b>2,37 m (Steeldart)</b> und oft auch <b>2,44 m (E-Dart)</b> und kostet etwa <b>30 bis 80 €</b>. Gummimatten liegen am ruhigsten, Teppichmatten sind leichter und günstiger. Wichtig: Die Linie stimmt nur, wenn die Matte an der richtigen Stelle liegt.'],
      ['Wozu eine Dartmatte?', '<ul><li><b>Bodenschutz</b>: Herunterfallende Steeldarts hinterlassen Dellen in Parkett und Laminat.</li><li><b>Spitzen schonen</b>: Auf Fliesen und Beton werden die Spitzen stumpf oder verbiegen.</li><li><b>Abwurflinie</b>: Die aufgedruckte Linie spart das Messen und Abkleben.</li><li><b>Rutschfest stehen</b>: Ein fester Stand ist Teil einer sauberen Wurftechnik.</li></ul>'],
      ['Größen', tbl(['Größe', 'Für wen'], [
        ['300 × 60 cm', 'Standard für zuhause, passt auch in schmale Räume'],
        ['300 × 80 bis 95 cm', 'mehr Platz zum Stehen, für Vereinsheim und Partykeller, bei zwei Spielern nebeneinander an der Linie angenehmer']]) + '<p>Die 3 m Länge reichen von der Wand unter der Scheibe bis gut hinter die Abwurflinie bei 2,37 m.</p>'],
      ['Material', tbl(['Material', 'Vorteile', 'Nachteile'], [
        ['Gummi', 'schwer, liegt flach und rutscht nicht, sehr robust', 'teurer, riecht anfangs oft'],
        ['Teppich / Nadelfilz', 'leicht, günstig, leise', 'kann Wellen werfen und verrutschen, rutschfeste Unterseite wichtig'],
        ['PVC / Vinyl', 'leicht abwischbar', 'oft rutschiger, Spitzen können abprallen']])],
      ['So legst du die Matte richtig hin', 'Der Abstand von 2,37 m wird ab der <b>Vorderseite der Scheibe</b> gemessen. Weil Scheibe und Halterung 4 bis 5 cm vor der Wand stehen, liegt die Linie zu nah, wenn du die Matte einfach an die Wand schiebst – es sei denn, der Hersteller hat das schon eingerechnet. Deshalb: <b>einmal mit dem Zollstock nachmessen</b> (oder mit der Diagonale: 2,93 m von der Bullseye-Mitte bis zur Linie am Boden) und die Matte dann so verschieben, dass es passt. Damit sie nicht wandert, hilft doppelseitiges Teppichband an den Enden.'],
      ['Höhe nicht vergessen', 'Eine dicke Gummimatte macht dich ein paar Millimeter größer. Wer es genau nimmt, misst die 1,73 m bis zur Bullseye-Mitte ab der Oberfläche der Matte. Alle Maße stehen in der Anleitung <a href="/dartscheibe-aufhaengen/">Dartscheibe aufhängen</a>.'],
      ['Alternativen', 'Wer keinen Bodenschutz braucht, kann die Abwurflinie mit einer <b>Oche-Leiste</b> oder einem Abwurflinien-Aufkleber markieren. Bei Teppichboden reicht das oft – nur die Spitzen herunterfallender Pfeile solltest du ab und zu prüfen.']],
    prodH: 'Bauarten im Überblick',
    prod: [
      ['Gummi-Dartmatte 300 × 60 cm', 'Gummi, Linien 2,37/2,44 m', 'zuhause, Dauereinsatz', 'ca. 40–80 €', 'Dartmatte Gummi 300 x 60'],
      ['Teppich-Dartmatte 300 × 60 cm', 'Nadelfilz/Teppich', 'kleines Budget', 'ca. 30–50 €', 'Dartmatte Teppich'],
      ['Breite Dartmatte 300 × 95 cm', 'Gummi oder Teppich', 'Vereinsheim, Partykeller', 'ca. 50–90 €', 'Dartmatte 300 x 95'],
      ['Oche-Leiste / Abwurflinie', 'Leiste oder Aufkleber', 'ohne Matte', 'ca. 10–25 €', 'Dart Oche Abwurflinie']],
    faq: [
      ['Wie groß ist eine Dartmatte?', 'Meist 300 Zentimeter lang und 60 bis 95 Zentimeter breit. Die Länge reicht von der Wand unter der Scheibe bis hinter die Abwurflinie.'],
      ['Wo muss die Dartmatte liegen?', 'So, dass die aufgedruckte Linie 2,37 Meter waagerecht von der Vorderseite der Scheibe entfernt ist – nicht von der Wand. Einmal mit dem Zollstock nachmessen.'],
      ['Welches Material ist für eine Dartmatte am besten?', 'Gummi liegt am ruhigsten und hält am längsten. Teppichmatten sind leichter und günstiger, brauchen aber eine rutschfeste Unterseite.'],
      ['Braucht man eine Dartmatte?', 'Auf Parkett, Laminat und Fliesen ja – herunterfallende Steeldarts beschädigen den Boden oder werden stumpf. Auf Teppichboden reicht oft eine markierte Abwurflinie.']],
    links: [['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen: alle Maße'], ['/dart-beleuchtung/', 'Beleuchtung & Surround'], ['/dartscheibe-kaufen/', 'Dartscheibe kaufen'], ['/dart-ausruestung/', 'Alle Ratgeber zur Ausrüstung']]
  },
  {
    url: '/dart-ausruestung/', crumb: 'Dart-Ausrüstung', buy: true, aff: AS_KEYS, mod: '2026-12-23',
    title: 'Dart-Ausrüstung für zuhause: was du brauchst und was es kostet | Darts aktuell',
    desc: 'Darts zuhause spielen: Diese Ausrüstung brauchst du wirklich – Dartscheibe, Pfeile, Surround, Licht und Matte – mit drei Budgets von rund 100 bis 350 € und allen Ratgebern.',
    h1: 'Dart-Ausrüstung <span>für zuhause</span>', intro: 'Was du für die eigene Dartecke wirklich brauchst, was es ungefähr kostet und in welcher Reihenfolge sich Anschaffungen lohnen.',
    s: [
      ['Die Grundausstattung', '<ol class="steps3"><li><b>Steeldartscheibe aus Sisal</b> Im Turniermaß – <a href="/dartscheibe-kaufen/">Kaufberatung</a>.</li><li><b>Eigene Steeldarts</b> 21 bis 25 Gramm – <a href="/dartpfeile-fuer-anfaenger/">Dartpfeile für Anfänger</a>.</li><li><b>Richtig aufhängen</b> 1,73 m Höhe, 2,37 m Abstand – <a href="/dartscheibe-aufhaengen/">Anleitung mit allen Maßen</a>.</li><li><b>Surround oder Dartschrank</b> Schützt die Wand – <a href="/dart-beleuchtung/#surround">Surround</a>.</li><li><b>Licht ohne Schatten</b> Ratgeber: <a href="/dart-beleuchtung/">Dart-Beleuchtung</a>.</li><li><b>Dartmatte</b> Für Boden und Abwurflinie – <a href="/dartmatte/">Dartmatte</a>.</li></ol><p>Zum Zählen brauchst du nichts zu kaufen: Unser <a href="/darts-punkte-rechner/">Punkte-Rechner</a> läuft kostenlos im Browser, der <a href="/checkout-rechner/">Checkout-Rechner</a> zeigt jeden Finish-Weg.</p>'],
      ['Drei Budgets', tbl(['Posten', 'Einstieg', 'Ambitioniert', 'Vereinsniveau'], [
        ['Dartscheibe', 'ca. 35–45 €', 'ca. 50–75 €', 'ca. 75–100 €'],
        ['Steeldarts', 'ca. 25–40 €', 'ca. 40–70 €', 'ca. 70–120 €'],
        ['Surround', 'ca. 15 €', 'ca. 20–30 €', 'ca. 20–30 €'],
        ['Beleuchtung', 'vorhandene Lampe umstellen', 'ca. 30–50 €', 'ca. 60–100 €'],
        ['Dartmatte', 'Abwurflinie abkleben', 'ca. 30–50 €', 'ca. 50–80 €'],
        ['<b>Zusammen</b>', '<b>ca. 75–100 €</b>', '<b>ca. 170–275 €</b>', '<b>ca. 275–430 €</b>']]) + '<p class="note">Richtwerte, Stand ' + STAND + '.</p>'],
      ['Steeldart oder E-Dart?', 'Für das Spiel aus dem Fernsehen: Steeldart. Für Familien, Partys und automatisches Zählen: E-Dart. Beides im Vergleich in der <a href="/dartscheibe-kaufen/">Kaufberatung</a> und im Ratgeber <a href="/elektronische-dartscheibe/">elektronische Dartscheibe</a>.'],
      ['Extra: automatisch zählen', autoScoringShort('ausruestung'), 'auto-scoring'],
      ['Wenn die Ausrüstung steht', 'Lies die <a href="/darts-regeln/">Darts-Regeln</a>, übe mit unseren <a href="/darts-tipps/">Darts-Tipps</a> und miss dich mit anderen im kostenlosen <a href="/darts-tippspiel/">Darts-Tippspiel</a>.']],
    faq: [
      ['Was braucht man, um zuhause Darts zu spielen?', 'Eine Steeldartscheibe aus Sisal, eigene Steeldarts, eine passende Wandhalterung, einen Surround oder Dartschrank zum Schutz der Wand, Licht ohne Schatten und eine markierte Abwurflinie oder Dartmatte.'],
      ['Was kostet eine Dart-Ausrüstung für zuhause?', 'Ein solider Einstieg kostet etwa 75 bis 100 Euro. Mit eigener Beleuchtung und Dartmatte sind es etwa 170 bis 275 Euro.']],
    links: [['/dartscheibe-kaufen/', 'Dartscheibe kaufen'], ['/dartpfeile-fuer-anfaenger/', 'Dartpfeile für Anfänger'], ['/elektronische-dartscheibe/', 'Elektronische Dartscheibe'], ['/dart-beleuchtung/', 'Beleuchtung & Surround'], ['/dartmatte/', 'Dartmatte'], ['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen']]
  }
];

export function ratgeberPages({ page, intro, crumbNav, crumbs, write, pages, esc, SITE, tippPromo }) {
  const on = affOn();
  for (const c of RG) {
    const items = [['Darts aktuell', '/'], ['Dart-Ausrüstung', '/dart-ausruestung/'], [c.crumb, c.url]].filter((x, i, a) => i < 2 || x[1] !== a[1][1]);
    const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    const art = { '@context': 'https://schema.org', '@type': 'Article', headline: c.title.split(' | ')[0], inLanguage: 'de', author: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + '/redaktion/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + c.url, datePublished: '2026-12-22', dateModified: c.mod || '2026-12-22' };
    const ids = c.s.map((x, i) => x[2] || 'a' + (i + 1));
    const toc = `<div class="wm-days" role="navigation" aria-label="Inhalt">${c.s.map(([h], i) => `<a href="#${ids[i]}">${esc(h)}</a>`).join('')}${c.prod ? `<a href="#produkte">${esc(c.prodH)}</a>` : ''}<a href="#faq">FAQ</a></div>`;
    const sec = ([h, t], i) => { t = t.trim(); const k = t.search(/<(table|ul|ol|p)\b/); const html = k === 0 ? t : k > 0 ? `<p>${t.slice(0, k).trim()}</p>${t.slice(k)}` : `<p>${t}</p>`; return `<h2 id="${ids[i]}">${esc(h)}</h2>${html}`; };
    const prod = c.prod ? `<h2 id="produkte">${esc(c.prodH)}</h2>${tbl(['Produkt / Bauart', 'Merkmale', 'Für wen', 'Preis (ca.)', ...(on ? ['Shop'] : [])], c.prod.map(([n, k, f, p, q]) => [`<b>${esc(n)}</b>`, esc(k), esc(f), esc(p), ...(on ? [`<a class="aff" href="${affLink(q)}" rel="sponsored nofollow noopener" target="_blank">Bei Amazon ansehen*</a>`] : [])]))}<p class="note">${HONEST}</p>` : '';
    const more = c.url === '/dart-ausruestung/' ? '' : `<p class="co-near rg-more"><a href="/dart-ausruestung/">Alle Ratgeber</a>${c.links.filter(([u]) => u !== '/dart-ausruestung/').map(([u, t]) => `<a href="${u}">${esc(t)}</a>`).join('')}</p>`;
    const body = `<section class="band"><div class="wrap prose rg">${c.url === '/elektronische-dartscheibe/' ? topPick('top-pick') : ''}${c.buy ? affNotice(c.aff || []) : ''}<p class="note rg-by">Von der Redaktion <a href="/redaktion/">Darts aktuell</a> · Stand: ${STAND} · Quellen: ${c.buy ? 'Herstellerangaben, WDF-Regeln, Händlerpreise' : 'WDF-Spielregeln, PDC, DEDSV (E-Dart)'}</p>${toc}${c.s.map(sec).join('')}${prod}
<h2 id="faq">Häufige Fragen</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<h2>Mehr zum Weiterlesen</h2>${more || `<ul>${c.links.map(([u, t]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>`}</div></section>`;
    write(c.url.slice(1) + 'index.html', page({ title: c.title, desc: c.desc, url: c.url, type: 'article', ld: [crumbs(items), faq, art] },
      intro(c.h1, c.intro, crumbNav(items.map(([n, u], i) => [i ? n : 'Startseite', u])), [c.url, c.title.split(' | ')[0] + ' 🎯']) + body + `<section class="band"><div class="wrap">${tippPromo}</div></section>`, []));
    pages.push({ url: c.url, pri: '0.8', freq: 'monthly', mod: c.mod || '2026-12-22' });
  }
}
