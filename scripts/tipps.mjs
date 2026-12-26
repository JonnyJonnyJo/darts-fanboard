import { kursHint } from './kurs-shop.mjs';
// Ratgeber-Seite „Darts-Tipps: besser werden“ (Einsteiger + Fortgeschrittene) in drei Sprachen
// /darts-tipps/, /en/darts-tips/, /nl/darts-tips/  – angelegt 21.12.2026 (Wunsch Jonas: Atmung, Stand, Technik usw.)
// Aufbau: s = Liste aus ['#', Gruppenname] (Zwischenüberschrift) oder [Überschrift, HTML-Text]
import { LANG_CODES, langExt } from './i18n.mjs';
export const C = {
  de: {
    url: '/darts-tipps/', crumb: 'Darts-Tipps', home: 'Startseite',
    title: 'Darts-Tipps für Anfänger & Fortgeschrittene: Stand, Griff, Atmung, Training | Darts aktuell',
    desc: 'Besser Darts spielen: Tipps zu Stand, Griff, Wurftechnik, Atmung und Zielen für Einsteiger – und Trainingsübungen wie Bob’s 27, Checkout-Wege und Trainingsplan für Fortgeschrittene.',
    h1: 'Darts-Tipps: <span>besser werden</span>', intro: 'Von den Grundlagen bis zum Trainingsplan – so triffst du die Triple 20 öfter und checkst sicherer aus.',
    s: [
      ['#', 'Für Einsteiger'],
      ['Der richtige Stand', 'Stell dich so an die Abwurflinie (Oche), dass dein Wurfarm-Fuß vorne steht – als Rechtshänder also der rechte Fuß. Die meisten Spieler stehen leicht seitlich, der vordere Fuß zeigt grob Richtung Scheibe. Rund <b>zwei Drittel des Gewichts</b> liegen auf dem vorderen Bein, das hintere hält nur das Gleichgewicht. Wichtig ist vor allem: <b>jedes Mal gleich</b> stehen. Merk dir eine Stelle an der Oche, an der deine Fußspitze steht.'],
      ['Der Griff', 'Halte den Pfeil <b>locker</b>, ungefähr wie einen Stift – mit drei oder vier Fingern, die Spitze zeigt leicht nach oben. Wer so fest drückt, dass die Fingerknöchel weiß werden, verreißt den Wurf. Es gibt keinen einzig richtigen Griff, aber der Pfeil muss bei jedem Wurf <b>an derselben Stelle</b> in der Hand liegen.'],
      ['Die Wurfbewegung', 'Beim Wurf bewegt sich fast nur der <b>Unterarm</b>. Der Ellbogen bleibt weitgehend an seinem Platz und hebt sich erst am Ende leicht an. Hol ruhig bis kurz vors Gesicht aus, beschleunige gleichmäßig und lass den Pfeil von selbst los. Nach dem Wurf zeigt die Hand noch kurz <b>aufs Ziel</b> (Follow-through) – nicht abrupt stoppen und den Pfeil nicht „schieben“.'],
      ['Richtig zielen', 'Auge, Pfeil und Ziel bilden eine Linie. Ziele mit deinem dominanten Auge und nicht „auf die 20“, sondern auf einen <b>möglichst kleinen Punkt</b> – etwa ein bestimmtes Loch in der Triple 20. Je kleiner das Ziel im Kopf, desto enger liegen die Pfeile.'],
      ['Atmung', 'Atme vor der Aufnahme einmal ruhig ein und aus. Geworfen wird in der <b>natürlichen Atempause</b>, wenn der Brustkorb still ist – meist nach dem halben Ausatmen. Nicht die Luft anhalten, bis es unangenehm wird. Bei Nervosität hilft eine kurze Box-Atmung: 4 Sekunden ein, 4 halten, 4 aus.'],
      ['Rhythmus und Routine', 'Gute Spieler machen vor jedem Pfeil dasselbe: hinstellen, Pfeil zurechtlegen, zielen, werfen. Diese <b>Routine</b> sorgt dafür, dass der Wurf auch unter Druck gleich bleibt. Wirf nicht hektisch hintereinander, aber auch nicht so langsam, dass du ins Grübeln kommst.'],
      ['Die passende Ausrüstung', 'Für den Anfang sind Steeldarts mit <b>21 bis 25 Gramm</b> ein guter Bereich. Hänge die Scheibe korrekt: Bullseye-Mitte <b>1,73 m</b> über dem Boden, Abstand zur Oche <b>2,37 m</b>. Gutes Licht ohne Schatten auf der Scheibe macht einen größeren Unterschied als ein teurer Pfeil.'],
      ['Die ersten Übungen', '<b>Around the Clock</b>: Triff nacheinander die Felder 1 bis 20 und am Ende das Bull – später nur Doppel. <b>Ziel 60</b>: Zähle zehn Aufnahmen auf die 20 und versuche, deinen Schnitt zu steigern. Und täglich ein paar Minuten auf <b>ein Lieblingsdoppel</b>, etwa D16 oder D20.'],
      ['#', 'Für Fortgeschrittene'],
      ['Konstant scoren', 'Miss deinen <b>3-Dart-Average</b> regelmäßig, etwa über 20 Aufnahmen auf die Triple 20, und schreib ihn auf. Blockiert ein Pfeil die Triple 20, weiche auf die <b>Triple 19</b> aus, statt die Gruppe zu zerstören. Ziel ist nicht der einzelne 180er, sondern dass die schlechten Aufnahmen weniger schlecht werden.'],
      ['Doppel-Training mit Bob’s 27', 'Der Klassiker fürs Doppeltraining: Du startest mit <b>27 Punkten</b> und wirfst je drei Pfeile auf Doppel 1, dann Doppel 2 bis Doppel 20 und zum Schluss aufs Bull. Jeder Treffer zählt den Wert des Doppels als Plus, triffst du mit allen drei Pfeilen nicht, wird der Doppelwert abgezogen. Fällst du unter 0, ist die Runde vorbei. Notiere dein Ergebnis – so siehst du, ob deine <b>Checkout-Quote</b> steigt.'],
      ['Checkout-Wege lernen', 'Profis rechnen nicht, sie <b>wissen</b> die Wege. Lern die gängigen Finishes von 170 abwärts, zum Beispiel mit unserer <a href="/checkout-rechner/">Checkout-Tabelle</a>. Merk dir auch die Reste, die mit drei Pfeilen nicht gehen: 169, 168, 166, 165, 163, 162 und 159.'],
      ['Clever stellen', 'Kannst du nicht auschecken, wirf so, dass ein <b>angenehmes Doppel</b> übrig bleibt – zum Beispiel 32 (D16) oder 40 (D20). Gerade Reste sind besser als ungerade, weil ein Fehlwurf ins Single-Feld noch ein Doppel übrig lässt. Rest 32 ist beliebt, weil er sich nach einem Fehlwurf ins Single 16 noch über D8 und D4 checken lässt.'],
      ['Die 121er-Übung', 'Starte bei <b>121</b> und versuche, mit höchstens neun Pfeilen auszuchecken. Schaffst du es, geht es mit 122 weiter, sonst bleibst du bei 121. Die Übung trainiert genau das, was Spiele entscheidet: Scoren, Stellen und Doppel unter Zeitdruck.'],
      ['Kopf und Druck', 'Im Spiel entscheidet oft der Kopf. Halte deine <b>Routine</b> auch nach einer schlechten Aufnahme ein und denk nur an den nächsten Pfeil. Übe Drucksituationen gezielt: zum Beispiel „Matchdart“-Training, bei dem du ein Doppel nur einmal treffen darfst, bevor du von vorn beginnst.'],
      ['Ein einfacher Trainingsplan', 'Lieber <b>drei- bis viermal pro Woche 45 bis 60 Minuten</b> als einmal drei Stunden. Ein Beispiel: 10 Minuten Einwerfen, 20 Minuten Scoring, 20 Minuten Doppel und Checkouts, 10 Minuten Spiel gegen dich selbst oder einen Gegner. Hör auf, wenn du müde wirst – müde Würfe schleifen Fehler ein. Film deinen Wurf ab und zu mit dem Handy von der Seite.'],
      ['Typische Fehler', 'Der Arm schwingt seitlich mit, der Oberkörper bewegt sich beim Wurf, der Ellbogen sackt ab, der Griff ist bei jedem Pfeil anders, oder man wirft zu schnell hintereinander. Arbeite immer nur <b>an einem Punkt</b> gleichzeitig – sonst verändert sich zu viel auf einmal.']],
    faq: [['Wie verbessere ich mich am schnellsten im Darts?', 'Regelmäßig und kurz trainieren, immer gleich stehen und greifen und den Average sowie die Checkout-Quote aufschreiben, damit du Fortschritte siehst.'],
      ['Welches Dartgewicht ist für Anfänger gut?', 'Für den Einstieg sind Steeldarts zwischen 20 und 24 Gramm ein guter Bereich. Am wichtigsten ist, dass du dich mit dem Pfeil wohlfühlst.'],
      ['Wie atmet man beim Darts richtig?', 'Vor der Aufnahme ruhig ein- und ausatmen und in der natürlichen Atempause werfen, wenn sich der Brustkorb nicht bewegt.'],
      ['Wie trainiert man Doppel im Darts?', 'Mit Übungen wie Bob’s 27 oder Around the Clock nur auf Doppel – und mit einem Lieblingsdoppel wie D16 oder D20, das du besonders oft übst.'],
      ['Wie lange sollte man Darts trainieren?', 'Drei- bis viermal pro Woche 45 bis 60 Minuten bringen mehr als seltene, sehr lange Einheiten.']],
    more: 'Mehr zum Weiterlesen', links: [['/darts-kurs/', 'Darts-Kurs: 100 Tage Training mit täglichen Aufgaben'], ['/darts-regeln/', 'Darts-Regeln einfach erklärt'], ['/checkout-rechner/', 'Checkout-Tabelle 170 bis 2'], ['/darts-punkte-rechner/', 'Punkte-Rechner fürs eigene Board'], ['/darts-tippspiel/', 'Kostenloses WM-Tippspiel']]
  },
  en: {
    url: '/en/darts-tips/', crumb: 'Darts tips', home: 'Home',
    title: 'Darts tips for beginners: stance, grip, throw & practice',
    desc: 'Play better darts: stance, grip, throwing technique and aim for beginners, plus practice routines like Bob’s 27 and a training plan for advanced players.',
    h1: 'Darts tips: <span>get better</span>', intro: 'From the basics to a practice plan – hit treble 20 more often and finish with confidence.',
    s: [
      ['#', 'For beginners'],
      ['The right stance', 'Stand at the oche with the foot on your throwing side in front – the right foot for right-handers. Most players stand slightly side-on, with the front foot pointing roughly towards the board. About <b>two thirds of your weight</b> goes on the front leg; the back leg is only for balance. Above all, stand <b>the same way every time</b> – pick a spot on the oche for your toe.'],
      ['The grip', 'Hold the dart <b>loosely</b>, a bit like a pen – with three or four fingers and the point tilted slightly up. Squeezing until your knuckles go white will pull the throw off line. There is no single correct grip, but the dart must sit <b>in the same place</b> in your hand on every throw.'],
      ['The throwing action', 'Almost only your <b>forearm</b> moves. The elbow stays roughly in place and only lifts a little at the end. Draw back calmly to just in front of your face, accelerate smoothly and let the dart go. After release your hand keeps <b>pointing at the target</b> (follow-through) – don’t stop dead or push the dart.'],
      ['Aiming', 'Eye, dart and target form one line. Aim with your dominant eye and not “at the 20” but at <b>the smallest possible spot</b> – a particular hole in treble 20. The smaller the target in your head, the tighter the grouping.'],
      ['Breathing', 'Take one calm breath before each visit. Throw in the <b>natural pause</b> when your chest is still – usually halfway through breathing out. Don’t hold your breath until it gets uncomfortable. If you’re nervous, try box breathing: 4 seconds in, 4 hold, 4 out.'],
      ['Rhythm and routine', 'Good players do the same thing before every dart: set the feet, settle the dart, aim, throw. That <b>routine</b> keeps your throw the same under pressure. Don’t rush your darts, but don’t take so long that you start overthinking.'],
      ['The right equipment', 'For beginners, steel-tip darts of <b>21 to 25 grams</b> are a good range. Hang the board correctly: bullseye centre <b>1.73 m</b> above the floor, oche <b>2.37 m</b> from the board. Good, shadow-free lighting matters more than an expensive set of darts.'],
      ['First practice games', '<b>Around the Clock</b>: hit 1 to 20 in order and finish on the bull – later doubles only. <b>Target 60</b>: count ten visits at the 20 and try to raise your average. And spend a few minutes a day on <b>one favourite double</b>, such as D16 or D20.'],
      ['#', 'For advanced players'],
      ['Consistent scoring', 'Measure your <b>three-dart average</b> regularly, for example over 20 visits at treble 20, and write it down. If a dart blocks treble 20, switch to <b>treble 19</b> instead of breaking up your group. The aim isn’t the odd 180 but making your bad visits less bad.'],
      ['Doubles practice with Bob’s 27', 'The classic doubles routine: start on <b>27 points</b> and throw three darts at double 1, then double 2 up to double 20 and finally the bull. Each hit adds the value of the double; if all three darts miss, the double’s value is deducted. Drop below zero and the round is over. Write down your score to see whether your <b>checkout percentage</b> improves.'],
      ['Learn your checkout routes', 'Pros don’t calculate – they <b>know</b> the routes. Learn the common finishes from 170 down, for example with our <a href="/checkout-rechner/">checkout chart</a>. Also remember the scores that can’t be finished in three darts: 169, 168, 166, 165, 163, 162 and 159.'],
      ['Set up smartly', 'If you can’t finish, leave a <b>comfortable double</b> – such as 32 (D16) or 40 (D20). Even numbers are better than odd ones, because a miss into the single still leaves a double. 32 is popular because a miss into single 16 still leaves D8 and then D4.'],
      ['The 121 routine', 'Start on <b>121</b> and try to finish in nine darts or fewer. If you do, move on to 122; if not, stay on 121. It trains exactly what wins matches: scoring, setting up and hitting doubles against the clock.'],
      ['Mind and pressure', 'Matches are often won in the head. Keep your <b>routine</b> even after a bad visit and think only about the next dart. Practise pressure on purpose – for example “match dart” practice, where you get one attempt at a double before starting again.'],
      ['A simple practice plan', 'Better <b>three or four times a week for 45 to 60 minutes</b> than once for three hours. Example: 10 minutes warm-up, 20 minutes scoring, 20 minutes doubles and checkouts, 10 minutes playing a match. Stop when you get tired – tired throws build bad habits. Film your throw from the side now and then.'],
      ['Common mistakes', 'The arm swings sideways, the upper body moves during the throw, the elbow drops, the grip changes from dart to dart, or you throw too quickly. Work on <b>one thing at a time</b> – otherwise too much changes at once.']],
    faq: [['How can I improve at darts quickly?', 'Practise regularly in short sessions, keep your stance and grip the same, and track your average and checkout percentage so you can see progress.'],
      ['What dart weight is good for beginners?', 'Steel-tip darts between 20 and 24 grams are a good starting range. Above all, the dart should feel comfortable.'],
      ['How should you breathe when throwing darts?', 'Breathe calmly before the visit and throw in the natural pause when your chest is still.'],
      ['How do you practise doubles?', 'With routines like Bob’s 27 or Around the Clock on doubles only – plus a favourite double such as D16 or D20 that you practise often.'],
      ['How long should you practise darts?', 'Three or four sessions a week of 45 to 60 minutes do more than rare, very long sessions.']],
    more: 'Read more', links: [['/darts-regeln/', 'Darts rules explained'], ['/checkout-rechner/', 'Checkout chart 170 to 2'], ['/darts-punkte-rechner/', 'Darts scorer'], ['/darts-tippspiel/', 'Free predictor game']]
  },
  nl: {
    url: '/nl/darts-tips/', crumb: 'Darts tips', home: 'Home',
    title: 'Darts tips: stand, grip, techniek & training | Darts aktuell',
    desc: 'Beter darten: tips over stand, grip, werptechniek en ademhaling voor beginners, plus oefeningen als Bob’s 27 en een trainingsschema voor gevorderden.',
    h1: 'Darts tips: <span>beter worden</span>', intro: 'Van de basis tot een trainingsschema – zo gooi je vaker triple 20 en gooi je zekerder uit.',
    s: [
      ['#', 'Voor beginners'],
      ['De juiste stand', 'Ga zo aan de oche staan dat de voet aan je werparmkant voor staat – als rechtshandige dus je rechtervoet. De meeste spelers staan iets zijwaarts, met de voorste voet ongeveer richting het bord. Zo’n <b>twee derde van je gewicht</b> rust op het voorste been; het achterste been zorgt alleen voor balans. Belangrijkst: sta <b>elke keer hetzelfde</b>. Onthoud een plek op de oche voor je teen.'],
      ['De grip', 'Houd de pijl <b>losjes</b> vast, ongeveer als een pen – met drie of vier vingers en de punt licht omhoog. Wie zo hard knijpt dat de knokkels wit worden, trekt de worp scheef. Er is niet één juiste grip, maar de pijl moet bij elke worp <b>op dezelfde plek</b> in je hand liggen.'],
      ['De werpbeweging', 'Bijna alleen je <b>onderarm</b> beweegt. De elleboog blijft grotendeels op zijn plek en komt pas aan het eind iets omhoog. Haal rustig uit tot vlak voor je gezicht, versnel gelijkmatig en laat de pijl los. Na de worp <b>wijst je hand nog naar het doel</b> (follow-through) – niet abrupt stoppen of de pijl duwen.'],
      ['Goed mikken', 'Oog, pijl en doel vormen één lijn. Mik met je dominante oog en niet “op de 20”, maar op <b>een zo klein mogelijk punt</b> – een bepaald gaatje in de triple 20. Hoe kleiner het doel in je hoofd, hoe dichter de pijlen bij elkaar zitten.'],
      ['Ademhaling', 'Adem voor je beurt één keer rustig in en uit. Gooi in de <b>natuurlijke ademhalingspauze</b>, als je borstkas stil is – meestal halverwege het uitademen. Houd je adem niet in tot het onprettig wordt. Bij zenuwen helpt box-ademhaling: 4 seconden in, 4 vasthouden, 4 uit.'],
      ['Ritme en routine', 'Goede spelers doen voor elke pijl hetzelfde: gaan staan, pijl goed leggen, mikken, gooien. Die <b>routine</b> zorgt dat je worp ook onder druk gelijk blijft. Gooi niet gehaast achter elkaar, maar ook niet zo traag dat je gaat twijfelen.'],
      ['De juiste uitrusting', 'Voor beginners zijn steeltip pijlen van <b>21 tot 25 gram</b> een goed bereik. Hang het bord correct: midden van de bullseye <b>1,73 m</b> boven de grond, oche op <b>2,37 m</b>. Goed licht zonder schaduw op het bord maakt meer verschil dan dure pijlen.'],
      ['Eerste oefeningen', '<b>Around the Clock</b>: gooi 1 tot en met 20 op volgorde en sluit af op de bull – later alleen dubbels. <b>Doel 60</b>: tel tien beurten op de 20 en probeer je gemiddelde te verhogen. En oefen dagelijks een paar minuten op <b>één favoriete dubbel</b>, zoals D16 of D20.'],
      ['#', 'Voor gevorderden'],
      ['Constant scoren', 'Meet regelmatig je <b>3-darts gemiddelde</b>, bijvoorbeeld over 20 beurten op triple 20, en noteer het. Blokkeert een pijl de triple 20, wijk dan uit naar <b>triple 19</b> in plaats van je groep te verstoren. Het doel is niet die ene 180, maar dat je slechte beurten minder slecht worden.'],
      ['Dubbels trainen met Bob’s 27', 'De klassieker voor dubbeltraining: je begint met <b>27 punten</b> en gooit telkens drie pijlen op dubbel 1, dan dubbel 2 tot en met dubbel 20 en tot slot de bull. Elke treffer telt de waarde van de dubbel erbij; mis je alle drie, dan gaat die waarde eraf. Zak je onder 0, dan is de ronde voorbij. Noteer je score om te zien of je <b>uitgooipercentage</b> stijgt.'],
      ['Uitgooiroutes leren', 'Profs rekenen niet, ze <b>weten</b> de routes. Leer de gangbare finishes vanaf 170, bijvoorbeeld met onze <a href="/checkout-rechner/">uitgooitabel</a>. Onthoud ook de scores die niet in drie pijlen uit te gooien zijn: 169, 168, 166, 165, 163, 162 en 159.'],
      ['Slim klaarzetten', 'Kun je niet uitgooien, laat dan een <b>prettige dubbel</b> staan – zoals 32 (D16) of 40 (D20). Even scores zijn beter dan oneven, omdat een misser in de enkele nog een dubbel overlaat. 32 is populair omdat je na een misser in enkel 16 nog D8 en daarna D4 hebt.'],
      ['De 121-oefening', 'Begin op <b>121</b> en probeer in maximaal negen pijlen uit te gooien. Lukt het, dan ga je naar 122; zo niet, dan blijf je op 121. Je traint precies wat wedstrijden beslist: scoren, klaarzetten en dubbels onder tijdsdruk.'],
      ['Hoofd en druk', 'Wedstrijden worden vaak in het hoofd beslist. Houd je <b>routine</b> vast, ook na een slechte beurt, en denk alleen aan de volgende pijl. Oefen druk bewust – bijvoorbeeld “matchdart”-training, waarbij je één poging op een dubbel krijgt voordat je opnieuw begint.'],
      ['Een eenvoudig trainingsschema', 'Liever <b>drie- tot viermaal per week 45 tot 60 minuten</b> dan één keer drie uur. Voorbeeld: 10 minuten inwerpen, 20 minuten scoren, 20 minuten dubbels en finishes, 10 minuten een wedstrijd spelen. Stop als je moe wordt – vermoeide worpen slijpen fouten in. Film je worp af en toe van opzij.'],
      ['Typische fouten', 'De arm zwaait zijwaarts mee, het bovenlichaam beweegt bij de worp, de elleboog zakt, de grip verschilt per pijl, of je gooit te snel achter elkaar. Werk steeds aan <b>één punt tegelijk</b> – anders verandert er te veel tegelijk.']],
    faq: [['Hoe word ik snel beter in darts?', 'Train regelmatig en kort, sta en grijp steeds hetzelfde en houd je gemiddelde en uitgooipercentage bij, zodat je vooruitgang ziet.'],
      ['Welk gewicht is goed voor beginners?', 'Steeltip pijlen tussen 20 en 24 gram zijn een goed beginbereik. Het belangrijkste is dat de pijl prettig aanvoelt.'],
      ['Hoe adem je goed bij darts?', 'Adem rustig voor je beurt en gooi in de natuurlijke pauze, als je borstkas stil is.'],
      ['Hoe train je dubbels?', 'Met oefeningen als Bob’s 27 of Around the Clock op alleen dubbels – en met een favoriete dubbel zoals D16 of D20 die je vaak oefent.'],
      ['Hoe lang moet je darts trainen?', 'Drie- tot viermaal per week 45 tot 60 minuten levert meer op dan zelden heel lang trainen.']],
    more: 'Meer lezen', links: [['/darts-regeln/', 'Darts regels uitgelegd'], ['/checkout-rechner/', 'Uitgooitabel 170 tot 2'], ['/darts-punkte-rechner/', 'Darts scorebord'], ['/darts-tippspiel/', 'Gratis WK-poule']]
  },
  ...langExt('tipps')
};
export function tippsPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc, SITE, tippPromo }) {
  for (const lang of LANG_CODES) {
    const c = C[lang], home = lang === 'de' ? '/' : `/${lang}/`;
    const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    const art = { '@context': 'https://schema.org', '@type': 'Article', headline: c.title.split(' | ')[0], inLanguage: lang, author: { '@type': 'Person', name: 'Jonas Rembrink' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + c.url, dateModified: '2026-12-21' };
    const items = [['Darts aktuell', home], [c.crumb, c.url]];
    let n = 0;
    const ids = c.s.map(([h]) => h === '#' ? null : 't' + (++n));
    const toc = `<div class="wm-days" role="navigation">${c.s.map(([h, t], i) => h === '#' ? `<b class="tt-grp">${esc(t)}</b>` : `<a href="#${ids[i]}">${esc(h)}</a>`).join('')}</div>`;
    const body = `<section class="band"><div class="wrap prose">${toc}${c.s.map(([h, t], i) => h === '#' ? `<h2 class="tt-grp-h">${esc(t)}</h2>` : `<h3 id="${ids[i]}">${esc(h)}</h3><p>${t}</p>`).join('')}
<h2>FAQ</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<h2>${c.more}</h2><ul>${c.links.map(([u, t]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></div></section>`;
    if (lang === 'de') {
      write('darts-tipps/index.html', page({ title: c.title, desc: c.desc, url: c.url, ld: [crumbs(items), faq, art] },
        intro(c.h1, c.intro, crumbNav([[c.home, '/'], [c.crumb, c.url]]), [c.url, 'Darts-Tipps: besser werden 🎯']) + body + `<section class="band"><div class="wrap">${kursHint('tipps')}${tippPromo}</div></section>`, ['app']));
    } else {
      const PG = PAGERS[lang]; if (!PG) continue;
      write(c.url.slice(1) + 'index.html', PG.page({ title: c.title, desc: c.desc, url: c.url, de: '/darts-tipps/', ld: [crumbs(items), faq, art] },
        PG.intro(c.h1, c.intro, PG.crumbs([[c.home, home], [c.crumb, c.url]]), [c.url, c.title.split(' | ')[0] + ' 🎯']) + body + `<section class="band"><div class="wrap">${PG.promo}</div></section>`, ['app']));
    }
    pages.push({ url: c.url, pri: '0.8', freq: 'monthly' });
  }
}
