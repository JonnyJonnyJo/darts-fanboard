// Darts-Akademie: Kursseite /darts-kurs/ (Bauplan docs/KURS-SPEC.md)
// Die App (kurs.js) baut sich in #kurs-app auf. Darunter steht der komplette Lehrplan statisch im HTML –
// so ist alles auch ohne JavaScript lesbar und für Suchmaschinen sichtbar.
const FOKUS = { stand: 'Stand', griff: 'Griff', zielen: 'Zielen', wurf: 'Wurf', rhythmus: 'Rhythmus', atmung: 'Atmung', gruppierung: 'Gruppierung', scoring: 'Scoring', doppel: 'Doppel', checkout: 'Checkout', bull: 'Bull', mental: 'Mentales', match: 'Matchplay', test: 'Stufentest' };
import { kursPreis, offerBox } from './kurs-shop.mjs';
const P = kursPreis();
const FAQ = [
  ['Ist der Darts-Kurs kostenlos?', `Zum Teil. Kostenlos und ohne Anmeldung sind der Einstufungstest, die komplette Stufe 1 (20 Trainingstage mit Stufentest und Urkunde) und der erste Trainingstag jeder weiteren Stufe. Der Vollkurs schaltet alle 100 Tage frei, dazu den Checkout-Trainer, druckbare Trainingspläne und das Abschlusszertifikat. Er kostet einmalig ${P.text} als Endpreis – kein Abo, keine Verlängerung. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.`],
  ['Wie bekomme ich nach dem Kauf Zugang?', 'Bezahlt wird auf der sicheren Seite von Stripe. Danach bist du sofort freigeschaltet und bekommst einen Zugangscode. Mit dem Code öffnest du den Vollkurs auf jedem weiteren Gerät. Bist du mit deinem dartsaktuell-Konto angemeldet, wird der Kauf mit dem Konto verknüpft – dann reicht die Anmeldung.'],
  ['Kann ich den Kauf widerrufen?', 'Ja. Du hast 14 Tage Widerrufsrecht ab dem Kauf. Den Widerruf erklärst du mit dem Button „Vertrag widerrufen“ in den Kaufbedingungen oder per E-Mail, das Geld bekommst du über dieselbe Zahlungsart zurück.'],
  ['Für wen ist der Kurs gedacht?', 'Für alle, die zu Hause oder im Verein an einer Steeldarts-Scheibe trainieren – vom Einsteiger, der zum ersten Mal einen Trainingsplan nutzt, bis zum Ligaspieler, der seine Doppel und sein Scoring stabilisieren will. Der Einstufungstest sorgt dafür, dass du auf deinem Niveau einsteigst.'],
  ['Wie lange dauert der ganze Kurs?', 'Der Kurs hat 100 Trainingstage in 5 Stufen à 20 Tage. Jede Stufe endet mit einem Stufentest (Tag 20, 40, 60, 80 und 100). Bei drei bis fünf Einheiten pro Woche bist du etwa fünf bis acht Monate unterwegs. Wer über den Einstufungstest in einer höheren Stufe einsteigt, ist entsprechend schneller durch.'],
  ['Ich habe mit dem alten 60-Tage-Kurs angefangen – was passiert mit meinem Fortschritt?', 'Nichts geht verloren. Deine erledigten Tage, Ergebnisse, Medaillen, Notizen und Urkunden werden automatisch in den 100-Tage-Plan übernommen. Neue Tage, die vor deinem aktuellen Stand liegen, musst du nicht nachholen – sie stehen als freiwillige Zusatztage im Plan. Weiter geht es mit dem nächsten Tag nach deinem zuletzt erledigten.'],
  ['Wie funktioniert der Einstufungstest?', 'Du wirfst 5 Darts auf ein Doppel deiner Wahl und 5 Darts auf die Triple 20 und tippst auf einer Dartscheibe an, wo jeder Pfeil steckt. Die App misst den Abstand zum Ziel in Millimetern, die Streuung und ob deine Pfeile eher zu hoch, zu tief, links oder rechts landen. Daraus ergeben sich deine Startstufe und deine persönlichen Schwächen-Drills.'],
  ['Wie lange dauert ein Trainingstag?', 'Das bestimmst du: Wähle ein Tagesziel von 15, 30, 45, 60 oder 90 Minuten. Die App stellt daraus deinen Tagesplan zusammen – Aufwärmen, die Kern-Drills und die Challenge sind immer dabei, mit mehr Zeit kommen empfohlene Drills aus dem Drill-Pool des Tages dazu. Dein Tagesziel kannst du jederzeit ändern, auch nur für heute.'],
  ['Reichen 15 Minuten am Tag?', 'Ja. Der 15-Minuten-Plan enthält das Wichtigste des Tages: ein kurzes Aufwärmen, die Kern-Drills und die Challenge. Regelmäßig kurz zu trainieren bringt mehr als selten lange. Wer mehr Zeit hat, holt sich unter „Mehr Zeit? Zusatz-Drills“ weitere Übungen dazu.'],
  ['Was steht in einer Lektion?', 'Jede Lektion hat einen kompakten Kern, den du vor dem Training liest, typische Fehlerbilder mit Ursache und Korrektur, Merksätze und aufklappbare Vertiefungen für alle, die es genauer wissen wollen. An vielen Tagen gibt es zusätzlich eine kleine Hausaufgabe ohne Board.'],
  ['Muss ich jeden Tag trainieren?', 'Nein. Der Kurs zählt deine Serie, aber du entscheidest das Tempo. Wichtig ist Regelmäßigkeit: drei bis fünf Einheiten pro Woche bringen mehr als eine lange Einheit am Wochenende.'],
  ['Was passiert, wenn ich ein Ziel nicht schaffe?', 'Dann passt sich der Plan an: Die Ziele der nächsten Drills werden leichter, nach zwei schwachen Tagen kommt ein passendes Schwächen-Modul dazu, und beim Stufentest gibt es bei Bedarf eine Wiederholungswoche. Läuft es richtig gut, gibt es Bonus-Challenges und du kannst Tage überspringen.'],
  ['Welche Ausrüstung brauche ich?', 'Eine Steeldarts-Scheibe, die nach Norm hängt (Bullmitte 1,73 m über dem Boden, Abwurflinie 2,37 m vor der Scheibe), deine Pfeile und gutes Licht. Stift und Papier zum Mitzählen helfen bei manchen Drills.'],
  ['Wird mein Fortschritt gespeichert?', 'Ja, automatisch in deinem Browser. Bist du mit deinem Konto vom Darts-Tippspiel angemeldet, wird dein Kurs zusätzlich in deinem Konto gesichert und läuft auf Handy und Computer mit.']
];
export function kursPages({ page, intro, crumbNav, crumbs, write, pages, esc, SITE, tippPromo, KURS }) {
  const url = '/darts-kurs/';
  const stufen = [1, 2, 3, 4, 5].map(n => (KURS.stufen || []).find(s => s.n === n) || { n, name: 'Stufe ' + n });
  const tage = (KURS.tage || []).slice().sort((a, b) => a.tag - b.tag);
  const N = tage.length || 100, DPS = Math.round(N / 5); // 100 Tage, 20 je Stufe (Bauplan v3)
  const title = `Darts Kurs: Darts lernen mit Trainingsplan in ${N} Tagen | Darts aktuell`;
  const desc = `Darts-Kurs: ${N} Trainingstage mit Einstufungstest am Board, täglichem Plan für 15–90 Minuten, Drills und Challenges – in 5 Stufen vom Anfänger zum Pro-Training. Stufe 1 kostenlos. Doppel und Scoring verbessern.`;
  const course = {
    '@context': 'https://schema.org', '@type': 'Course', name: `Darts-Akademie: Darts lernen in ${N} Tagen`, description: desc, url: SITE + url,
    inLanguage: 'de', isAccessibleForFree: false, educationalLevel: 'Anfänger bis Fortgeschrittene',
    provider: { '@type': 'Organization', name: 'Darts aktuell', sameAs: SITE + '/' },
    offers: { '@type': 'Offer', price: P.schema, priceCurrency: 'EUR', category: 'Paid', availability: 'https://schema.org/InStock', url: SITE + url + '#vollkurs', ...(P.launch ? { priceValidUntil: '2026-12-31' } : {}) },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `P${N}D`, inLanguage: 'de' },
    syllabusSections: stufen.map(s => ({ '@type': 'Syllabus', name: `Stufe ${s.n}: ${s.name}`, ...(s.ziel ? { description: s.ziel } : {}) }))
  };
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const how = [
    ['Einstufungstest am Board', '5 Darts auf dein Lieblingsdoppel, 5 Darts auf die Triple 20. Du tippst auf einer Dartscheibe an, wo sie gelandet sind – die App misst Abstand, Streuung und Richtung in Millimetern.'],
    ['Dein persönlicher Plan', 'Aus deinen Pfeilen ergeben sich Startstufe und Schwächen. Passende Schwächen-Drills werden automatisch in deinen Plan eingestreut.'],
    ['Dein Tagesziel', 'Wähle 15–90 Minuten pro Tag – wie bei einer Sprach-App. Aus dem Drill-Pool jedes Tages entsteht dein persönlicher Tagesplan mit Zeitleiste und Timer.'],
    ['Täglich trainieren', 'Jeder Tag: Lektion mit Fehlerbildern und Vertiefungen, Aufwärmen, Drills mit Zielwerten und eine Challenge mit Bronze, Silber oder Gold.'],
    ['Der Plan passt sich an', 'Zu schwer? Die Ziele werden leichter, es gibt Wiederholungen. Zu leicht? Bonus-Challenges und Tage überspringen.'],
    ['Stufentest & Urkunde', `Alle ${DPS} Tage zeigt der Board-Test, wie viel enger deine Pfeile liegen. Bestanden heißt: Urkunde und nächste Stufe.`]
  ];
  const stufenHtml = stufen.map(s => {
    const ts = tage.filter(t => t.stufe === s.n);
    return `<section class="kp-stufe" id="stufe-${s.n}"><h3><span>Stufe ${s.n}</span> ${esc(s.name)}</h3>
${s.ziel ? `<p>${esc(s.ziel)}</p>` : ''}${s.fuer ? `<p class="kp-fuer"><b>Für wen:</b> ${esc(s.fuer)}</p>` : ''}${s.meilenstein ? `<p class="kp-ms"><b>Meilenstein:</b> ${esc(s.meilenstein)}</p>` : ''}
${ts.length ? `<ol class="kp-days" start="${ts[0].tag}">${ts.map(t => `<li value="${t.tag}"><b>Tag ${t.tag}</b> ${esc(t.titel)} <small>${esc(FOKUS[t.fokus] || t.fokus)} · Standard-Tag ca. ${t.minuten} Min.${Array.isArray(t.drills) && t.drills.length > 3 ? ` · ${t.drills.length} Drills im Pool` : ''}${t.test ? ' · Stufentest' : ''} · ${t.locked ? 'Vollkurs' : 'kostenlos'}</small></li>`).join('')}</ol>` : ''}</section>`;
  }).join('\n');
  const body = `<section class="band kp-appband"><div class="wrap"><div id="kurs-app" class="kurs-app" aria-live="off"><noscript><div class="k-card"><p><b>Die interaktive Darts-Akademie braucht JavaScript.</b> Den kompletten Lehrplan findest du unten.</p></div></noscript></div></div></section>
<section class="band kp-static"><div class="wrap prose kp-prose">
<h2>So funktioniert der Darts-Kurs</h2>
<ol class="kp-how">${how.map(([h, t]) => `<li><b>${esc(h)}</b> ${esc(t)}</li>`).join('')}</ol>
<p>Du wählst, wie viel Zeit du hast: 15, 30, 45, 60 oder 90 Minuten pro Tag. Kern-Drills und Challenge sind immer dabei, mit mehr Zeit kommen empfohlene und Zusatz-Drills dazu – dein Tagesziel siehst du im Kalender mit einer Flamme, wenn du es erreicht hast.</p>
<p>Einstufungstest, Stufe 1 und der erste Tag jeder weiteren Stufe sind kostenlos und funktionieren ohne Anmeldung direkt im Browser – am Handy neben der Scheibe genauso wie am Computer. Grundlagen zu Stand, Griff und Atmung findest du auch in unseren <a href="/darts-tipps/">Darts-Tipps</a>, die Wege zum Auschecken in der <a href="/checkout-rechner/">Checkout-Tabelle</a>.</p>
<h2 id="vollkurs">Der Vollkurs: alle ${N} Tage</h2>
${offerBox('kursseite', P)}
<h2 id="lehrplan">Der Trainingsplan: 5 Stufen à ${DPS} Tage, ${N} Tage</h2>
${stufenHtml}
<h2>Häufige Fragen</h2>
<div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
${tippPromo}
</div></section>`;
  write('darts-kurs/index.html', page(
    { title, desc, url, ld: [crumbs([['Darts aktuell', '/'], ['Darts-Kurs', url]]), course, faqLd] },
    intro('Darts-<span>Kurs</span>', `Darts lernen mit Plan: Einstufungstest am Board, ${N} Trainingstage in 5 Stufen à ${DPS} Tage, wähle 15–90 Minuten pro Tag – tägliche Drills und Challenges vom Anfänger zum Pro-Training. Stufe 1 kostenlos.`, crumbNav([['Startseite', '/'], ['Darts-Kurs', url]]), [url, `Darts-Kurs: in ${N} Tagen vom Anfänger zum Pro-Training 🎯`]) + body,
    ['db', 'kurszugang', 'kurs']));
  pages.push({ url, pri: '0.9', freq: 'weekly' });
}
