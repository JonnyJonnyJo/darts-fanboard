import { kursHint } from './kurs-shop.mjs';
// Ratgeber-Seite „Darts Regeln“ in drei Sprachen (/darts-regeln/, /en/darts-rules/, /nl/darts-regels/)
import { LANG_CODES, langExt } from './i18n.mjs';
export const C = {
  de: {
    url: '/darts-regeln/', crumb: 'Darts Regeln', home: 'Startseite',
    title: 'Darts Regeln einfach erklärt: 501, Double Out, Cricket, Legs & Sätze | Darts aktuell',
    desc: 'Darts Regeln für Einsteiger: Wie 501 funktioniert, was Double Out heißt, Abstand und Höhe der Dartscheibe, Legs und Sätze, Überwerfen und Checkouts – kurz und verständlich.',
    h1: 'Darts <span>Regeln</span>', intro: 'Alles, was du für dein erstes Spiel und zum Mitreden bei der Darts-WM brauchst – kurz und verständlich.',
    s: [
      ['Darts in einem Satz', 'Jeder Spieler startet bei <b>501 Punkten</b> und wirft pro Aufnahme drei Pfeile. Die geworfenen Punkte werden abgezogen. Wer zuerst genau auf <b>0</b> kommt – und dabei mit einem <b>Doppel</b> abschließt –, gewinnt das Leg.'],
      ['Die Dartscheibe', 'Die Scheibe hat 20 Zahlenfelder, oben steht die 20. Jedes Feld besteht aus zwei Single-Bereichen, dem schmalen äußeren <b>Doppelring</b> (doppelte Punkte) und dem inneren <b>Triple-Ring</b> (dreifache Punkte). In der Mitte liegt das <b>Bull</b>: außen 25 Punkte, innen (Bullseye) 50 Punkte. Das Bullseye zählt als Doppel. Profi-Scheiben bestehen aus gepressten Sisalfasern.'],
      ['Höhe und Abstand', 'Die Mitte des Bullseyes hängt <b>1,73 m</b> über dem Boden. Die Abwurflinie (Oche) ist beim Steeldart <b>2,37 m</b> von der Scheibe entfernt, diagonal vom Bull bis zur Linie sind es 2,93 m. Beim E-Dart (Soft-Dart) beträgt der Abstand 2,44 m. Alle Maße und eine Anleitung zum Aufhängen findest du unter <a href="/dartscheibe-aufhaengen/">Dartscheibe aufhängen</a>.'],
      ['Eine Aufnahme', 'Pro Aufnahme wirft man drei Pfeile. Das Maximum sind <b>180 Punkte</b> (dreimal Triple 20). Pfeile, die abprallen oder neben der Scheibe landen, zählen 0 Punkte und dürfen nicht nachgeworfen werden.'],
      ['Double Out und Überwerfen', 'Das Leg muss mit einem Doppel (oder dem Bullseye) beendet werden – das nennt man <b>Double Out</b>. Wirft man mehr Punkte, als man noch hat, landet auf genau 1 oder auf 0 ohne Doppel, ist die Aufnahme <b>überworfen</b> („Bust“): Der Rest bleibt wie vor der Aufnahme.'],
      ['Legs und Sätze', 'Ein Spiel von 501 auf 0 heißt <b>Leg</b>. Bei vielen Turnieren gewinnt, wer zuerst eine bestimmte Zahl Legs holt. Bei der Darts-WM wird in <b>Sätzen</b> gespielt: Ein Satz geht an den, der zuerst 3 Legs gewinnt. Das WM-Finale geht über Best of 13 Sätze.'],
      ['Wer fängt an?', 'Vor dem Spiel wird <b>ausgebullt</b>: Beide werfen einen Pfeil aufs Bull, wer näher dran ist, beginnt das erste Leg. Danach wechselt der Anwurf von Leg zu Leg.'],
      ['Checkout', 'Das höchste mögliche Finish ist die <b>170</b> (T20, T20, Bull). Einige Reste unter 170 lassen sich mit drei Pfeilen nicht auschecken: 169, 168, 166, 165, 163, 162 und 159. Den besten Weg für jeden Rest zeigt unser <a href="/checkout-rechner/">Checkout-Rechner</a>.'],
      ['Cricket', 'Neben 501 ist <b>Cricket</b> das beliebteste Spiel. Gespielt wird nur auf die Zahlen <b>15 bis 20</b> und das Bull. Jede Zahl muss man dreimal treffen, um sie zu „schließen“ – ein Doppel zählt zwei, ein Triple drei Treffer. Wer eine Zahl geschlossen hat, die der Gegner noch offen hat, bekommt für weitere Treffer darauf Punkte. Gewonnen hat, wer alle Zahlen und das Bull geschlossen hat und mindestens so viele Punkte hat wie der Gegner.'],
      ['Wichtige Begriffe', '<b>Average</b>: Durchschnitt pro Aufnahme (drei Pfeile). <b>Neun-Darter</b>: ein Leg mit der Mindestzahl von 9 Pfeilen. <b>Madhouse</b>: Rest von 2, nur noch Doppel 1. <b>High Finish</b>: Checkout ab 100 Punkten. <b>Shanghai</b>: Single, Doppel und Triple derselben Zahl in einer Aufnahme.']],
    faq: [['Wie funktioniert Darts 501?', 'Beide Spieler starten bei 501 Punkten und ziehen ihre Würfe ab. Wer zuerst genau 0 erreicht und mit einem Doppel abschließt, gewinnt das Leg.'],
      ['Wie hoch hängt eine Dartscheibe?', 'Die Mitte des Bullseyes hängt 1,73 Meter über dem Boden. Der Abstand zur Abwurflinie beträgt beim Steeldart 2,37 Meter.'],
      ['Was bedeutet Double Out?', 'Das Leg muss mit einem Wurf ins Doppelfeld oder ins Bullseye beendet werden.'],
      ['Was passiert, wenn man sich überwirft?', 'Wer unter 0, auf genau 1 oder ohne Doppel auf 0 kommt, hat sich überworfen. Die Aufnahme zählt nicht, der Rest bleibt wie vorher.'],
      ['Wie viele Punkte kann man mit drei Darts maximal werfen?', '180 Punkte – dreimal die Triple 20.'],
      ['Warum werfen Dartspieler auf die 19?', 'Wenn ein Pfeil die Triple 20 verdeckt, weichen viele Profis auf die Triple 19 aus. Außerdem sind die Nachbarfelder der 19 die 7 und die 3 – ein Fehlwurf kostet dort weniger Punkte als neben der 20, wo die 1 und die 5 liegen.'],
      ['Warum beginnt man beim Darts mit 501 Punkten?', 'Das ist historisch gewachsen: In Kneipen wurde oft 301 gespielt, im Profisport hat sich 501 durchgesetzt. Ein Leg dauert so mindestens neun Pfeile – lang genug, damit Können statt Glück entscheidet.'],
      ['Wie funktioniert Cricket beim Darts?', 'Gespielt wird auf die Zahlen 15 bis 20 und das Bull. Jede Zahl muss dreimal getroffen werden, um sie zu schließen. Treffer auf eigene geschlossene Zahlen, die der Gegner noch offen hat, bringen Punkte. Wer zuerst alles geschlossen hat und nicht weniger Punkte hat, gewinnt.']],
    more: 'Mehr zum Weiterlesen', links: [['/dartscheibe-aufhaengen/', 'Dartscheibe aufhängen: Höhe, Abstand & Maße'], ['/darts-tipps/', 'Darts-Tipps: besser werden'], ['/darts-punkte-rechner/', 'Punkte-Rechner fürs eigene Board'], ['/checkout-rechner/', 'Checkout-Tabelle 170 bis 2'], ['/darts-wm-spielplan/', 'Darts-WM Spielplan'], ['/darts-tippspiel/', 'Kostenloses Tippspiel']]
  },
  en: {
    url: '/en/darts-rules/', crumb: 'Darts rules', home: 'Home',
    title: 'Darts rules explained: 501, double out, legs & sets',
    desc: 'Darts rules for beginners: how 501 and double out work, dartboard height and oche distance, legs and sets, busting and checkouts – short and simple.',
    h1: 'Darts <span>rules</span>', intro: 'Everything you need for your first game – and to follow the World Darts Championship – in plain English.',
    s: [
      ['Darts in one sentence', 'Each player starts on <b>501</b> and throws three darts per visit. The score is deducted, and the first player to reach exactly <b>zero</b> – finishing on a <b>double</b> – wins the leg.'],
      ['The dartboard', 'The board has 20 numbered segments with 20 at the top. Each segment has two single areas, the thin outer <b>double ring</b> and the inner <b>treble ring</b>. In the centre is the <b>bull</b>: the outer bull scores 25, the bullseye 50 – and the bullseye counts as a double. Professional boards are made of compressed sisal fibres.'],
      ['Height and distance', 'The centre of the bullseye is <b>1.73 m</b> (5 ft 8 in) above the floor. The throw line (oche) is <b>2.37 m</b> (7 ft 9¼ in) from the face of the board; the diagonal from bull to oche is 2.93 m. Soft-tip darts use 2.44 m.'],
      ['A visit', 'You throw three darts per visit. The maximum is <b>180</b> (three treble 20s). Darts that bounce out or miss the board score nothing and cannot be rethrown.'],
      ['Double out and busting', 'A leg must be finished on a double or the bullseye – that is <b>double out</b>. If you score more than you need, leave exactly 1, or reach zero without a double, you have <b>bust</b>: the visit does not count and your score goes back to what it was.'],
      ['Legs and sets', 'One game from 501 to zero is a <b>leg</b>. Many events are played over a number of legs. The World Championship uses <b>sets</b>: a set goes to the first player to win 3 legs, and the final is best of 13 sets.'],
      ['Who throws first?', 'Players <b>bull up</b>: each throws one dart at the bull and the closest starts the first leg. After that, the throw alternates leg by leg.'],
      ['Checkouts', 'The highest possible finish is <b>170</b> (T20, T20, bull). Some scores below 170 cannot be finished in three darts: 169, 168, 166, 165, 163, 162 and 159. Our <a href="/en/darts-checkout-chart/">checkout chart</a> shows the best route for every score.'],
      ['Key terms', '<b>Average</b>: points per visit of three darts. <b>Nine-darter</b>: a leg in the minimum nine darts. <b>Madhouse</b>: 2 left, needing double 1. <b>Ton-plus finish</b>: a checkout of 100 or more. <b>Shanghai</b>: single, double and treble of the same number in one visit.']],
    faq: [['How does 501 darts work?', 'Both players start on 501 and subtract what they score. The first to reach exactly zero, finishing on a double, wins the leg.'],
      ['How high is a dartboard?', 'The centre of the bullseye is 1.73 m (5 ft 8 in) from the floor; the oche is 2.37 m from the board.'],
      ['What does double out mean?', 'The leg must be finished with a dart in a double or the bullseye.'],
      ['What happens if you bust?', 'If you go below zero, leave 1 or reach zero without a double, the visit is void and your score stays as before.'],
      ['What is the maximum score with three darts?', '180 – three treble 20s.']],
    more: 'Read more', links: [['/darts-punkte-rechner/', 'Darts scorer'], ['/checkout-rechner/', 'Checkout chart 170 to 2'], ['/darts-wm-spielplan/', 'World Championship schedule'], ['/darts-tippspiel/', 'Free predictor game']]
  },
  nl: {
    url: '/nl/darts-regels/', crumb: 'Darts regels', home: 'Home',
    title: 'Darts regels uitgelegd: 501, dubbel, legs & sets | Darts aktuell',
    desc: 'Darts regels voor beginners: hoe 501 werkt, uitgooien op een dubbel, hoogte en afstand van het dartbord, legs en sets, bust en finishes – kort en duidelijk.',
    h1: 'Darts <span>regels</span>', intro: 'Alles wat je nodig hebt voor je eerste potje – en om het WK darts te volgen – kort en duidelijk.',
    s: [
      ['Darts in één zin', 'Elke speler begint op <b>501</b> en gooit per beurt drie pijlen. De score wordt afgetrokken; wie als eerste precies op <b>0</b> uitkomt – en uitgooit op een <b>dubbel</b> – wint de leg.'],
      ['Het dartbord', 'Het bord heeft 20 genummerde vakken, met de 20 bovenaan. Elk vak heeft twee enkele delen, de smalle buitenste <b>dubbelring</b> en de binnenste <b>triple-ring</b>. In het midden zit de <b>bull</b>: buiten 25 punten, de bullseye 50 – en de bullseye telt als dubbel. Profborden zijn gemaakt van geperste sisalvezels.'],
      ['Hoogte en afstand', 'Het midden van de bullseye hangt <b>1,73 m</b> boven de grond. De werplijn (oche) ligt bij steeldarts <b>2,37 m</b> van het bord; diagonaal van bull tot oche is 2,93 m. Bij softtip darts is de afstand 2,44 m.'],
      ['Een beurt', 'Per beurt gooi je drie pijlen. Het maximum is <b>180</b> (drie keer triple 20). Pijlen die terugkaatsen of naast het bord gaan tellen niet en mogen niet opnieuw gegooid worden.'],
      ['Uitgooien en bust', 'Een leg moet worden uitgegooid op een dubbel of de bullseye. Gooi je meer dan je nodig hebt, houd je precies 1 over of kom je op 0 zonder dubbel, dan is het <b>bust</b>: de beurt telt niet en je score blijft zoals hij was.'],
      ['Legs en sets', 'Eén spel van 501 naar 0 heet een <b>leg</b>. Veel toernooien worden over een aantal legs gespeeld. Het WK gebruikt <b>sets</b>: wie als eerste 3 legs wint, pakt de set. De finale gaat over best of 13 sets.'],
      ['Wie begint?', 'Er wordt eerst <b>gebulld</b>: beide spelers gooien één pijl op de bull, wie het dichtst zit begint de eerste leg. Daarna wisselt de beginner per leg.'],
      ['Finishes', 'De hoogst mogelijke finish is <b>170</b> (T20, T20, bull). Sommige scores onder 170 zijn niet uit te gooien met drie pijlen: 169, 168, 166, 165, 163, 162 en 159. Onze <a href="/nl/darts-uitgooi-tabel/">uitgooi-tabel</a> toont de beste route voor elke score.'],
      ['Belangrijke begrippen', '<b>Gemiddelde</b>: punten per beurt van drie pijlen. <b>Negendarter</b>: een leg in het minimum van negen pijlen. <b>Madhouse</b>: 2 over, alleen dubbel 1. <b>High finish</b>: een finish van 100 of meer. <b>Shanghai</b>: enkel, dubbel en triple van hetzelfde getal in één beurt.']],
    faq: [['Hoe werkt 501 darts?', 'Beide spelers beginnen op 501 en trekken hun score af. Wie als eerste precies 0 bereikt en uitgooit op een dubbel, wint de leg.'],
      ['Hoe hoog hangt een dartbord?', 'Het midden van de bullseye hangt 1,73 meter boven de grond; de oche ligt 2,37 meter van het bord.'],
      ['Wat betekent uitgooien op een dubbel?', 'De leg moet worden afgesloten met een pijl in een dubbel of de bullseye.'],
      ['Wat gebeurt er bij een bust?', 'Kom je onder 0, houd je 1 over of kom je op 0 zonder dubbel, dan telt de beurt niet en blijft je score zoals hij was.'],
      ['Wat is de hoogste score met drie pijlen?', '180 – drie keer triple 20.']],
    more: 'Meer lezen', links: [['/darts-punkte-rechner/', 'Darts scorebord'], ['/checkout-rechner/', 'Uitgooi-tabel 170 tot 2'], ['/darts-wm-spielplan/', 'WK darts speelschema'], ['/darts-tippspiel/', 'Gratis WK-poule']]
  },
  ...langExt('rules')
};
export function rulesPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc, SITE, tippPromo }) {
  for (const lang of LANG_CODES) {
    const c = C[lang], home = lang === 'de' ? '/' : `/${lang}/`;
    const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    const art = { '@context': 'https://schema.org', '@type': 'Article', headline: c.title.split(' | ')[0], inLanguage: lang, author: { '@type': 'Person', name: 'Jonas Rembrink' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png' } }, mainEntityOfPage: SITE + c.url, dateModified: '2026-12-22' };
    const items = [['Darts aktuell', home], [c.crumb, c.url]];
    const toc = `<div class="wm-days" role="navigation">${c.s.map(([h], i) => `<a href="#r${i + 1}">${esc(h)}</a>`).join('')}</div>`;
    const body = `<section class="band"><div class="wrap prose">${toc}${c.s.map(([h, t], i) => `<h2 id="r${i + 1}">${esc(h)}</h2><p>${t}</p>`).join('')}
<h2>FAQ</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<h2>${c.more}</h2><ul>${c.links.map(([u, t]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></div></section>`;
    if (lang === 'de') {
      write('darts-regeln/index.html', page({ title: c.title, desc: c.desc, url: c.url, ld: [crumbs(items), faq, art] },
        intro(c.h1, c.intro, crumbNav([[c.home, '/'], [c.crumb, c.url]]), [c.url, 'Darts Regeln einfach erklärt 🎯']) + body + `<section class="band"><div class="wrap">${kursHint('regeln')}${tippPromo}</div></section>`, ['app']));
    } else {
      const PG = PAGERS[lang]; if (!PG) continue;
      write(c.url.slice(1) + 'index.html', PG.page({ title: c.title, desc: c.desc, url: c.url, de: '/darts-regeln/', ld: [crumbs(items), faq, art] },
        PG.intro(c.h1, c.intro, PG.crumbs([[c.home, home], [c.crumb, c.url]]), [c.url, c.title.split(' | ')[0] + ' 🎯']) + body + `<section class="band"><div class="wrap">${PG.promo}</div></section>`, ['app']));
    }
    pages.push({ url: c.url, pri: '0.8', freq: 'monthly' });
  }
}
