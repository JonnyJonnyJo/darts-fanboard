// Darts-Akademie Vollkurs: Preis, Angebotsboxen und die Seiten /darts-kurs/danke/, /darts-kurs/zugang/, /darts-kurs/kaufbedingungen/
// Verkäufer: Marvin Rembrink (wie im Shop von einstellungstest.app), Bezahlung über Stripe, Freischaltung über den Worker darts-kurs.
// Preis: Einführungspreis 29,99 € bis 31.12.2026 (23:59 Uhr Berlin), danach 99 € – die Seite wird alle 30 Minuten neu gebaut,
// kurs-zugang.js zieht den Preis zusätzlich im Browser nach, und der Worker wählt den Stripe-Link nach Datum.
// Kein durchgestrichener „statt“-Preis (kein Referenzpreis, UWG/PAngV).
export const LAUNCH_END = Date.UTC(2026, 11, 31, 23, 0, 0);
export const SELLER = { name: 'Marvin Rembrink', street: 'Torstraße 37', city: '10119 Berlin', mail: 'einstellungstest.app@gmail.com' };
export function kursPreis(now = Date.now()) {
  const launch = now < LAUNCH_END;
  return launch
    ? { launch, eur: '29,99', schema: '29.99', text: '29,99 € (Einführungspreis bis 31.12.2026, danach 99 €)', line: '<b>Einführungspreis 29,99 €</b> bis 31.12.2026, danach 99 €' }
    : { launch, eur: '99,00', schema: '99.00', text: '99 €', line: '<b>99,00 €</b>' };
}
const FEATURES = [
  'Alle 100 Trainingstage in 5 Stufen: Lektionen, Fehlerbilder, 6–8 Drills pro Tag, Challenges',
  'Stufentests mit Board-Vergleich und Urkunden, Abschlusstest an Tag 100 mit Zertifikat',
  'Checkout-Trainer: alle Finishes von 2 bis 170 üben, mit Standardweg',
  'Trainingsplan deiner Stufe zum Ausdrucken (PDF), mit Feldern für deine Ergebnisse',
  'Mentaltraining, Matchsimulationen, Druck- und Doppel-Training ab Stufe 2'
];
const LEGAL = `<p class="kz-legal">Einmalzahlung, Endpreis, kein Abo. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Verkäufer: Marvin Rembrink, Berlin. Bezahlt wird auf der sicheren Seite von Stripe (Shopname dort und auf dem Kontoauszug: „Einstellungstest App“). Zugang sofort und unbegrenzt, auf allen Geräten. 14 Tage Widerrufsrecht. <a href="/darts-kurs/kaufbedingungen/">Kaufbedingungen und Widerrufsbelehrung</a></p>`;
/** Statische Angebotsbox auf der Kursseite (Kauf-Knopf braucht kurs-zugang.js). */
export function offerBox(q, P = kursPreis()) {
  return `<div class="kz-offer kz-static">
<p class="kz-eyebrow">Darts-Akademie Vollkurs</p>
<ul class="kz-list">${FEATURES.map(f => `<li>${f}</li>`).join('')}</ul>
<p class="kz-price" data-kz-price>${P.line}</p>
<button type="button" class="k-btn k-big kz-buy" data-kz="buy" data-q="${q}">Vollkurs freischalten · ${P.eur} €</button>
${LEGAL}
<p class="kz-have"><a href="/darts-kurs/zugang/" data-social="kurs-zugang">Schon gekauft? Zugangscode eingeben</a></p>
</div>`;
}
/** Kleiner Hinweis für Ratgeber-Seiten und Startseite: nur ein Link zur Kursseite, feste Höhe (kein Layout-Sprung). */
export function kursHint(platz, P = kursPreis()) {
  return `<aside class="kz-hint"><div><b>Darts-Akademie: 100 Tage Training mit Plan</b><span>Einstufungstest am Board, Drills mit Zielwerten, Checkout-Trainer. Stufe 1 kostenlos, Vollkurs ${P.launch ? 'bis 31.12.2026 zum Einführungspreis 29,99 €' : 'einmalig 99 €'}.</span></div><a class="btn-y" href="/darts-kurs/" data-social="kurs-${platz}">Kurs ansehen</a></aside>`;
}

export function kursShopPages({ page, intro, crumbNav, crumbs, write, esc }) {
  const P = kursPreis();
  const noindex = h => h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
  const S = SELLER;
  // Danke-Seite (Rückkehr von Stripe mit ?session_id=…)
  write('darts-kurs/danke/index.html', noindex(page(
    { title: 'Danke für deinen Kauf | Darts-Akademie', desc: 'Freischaltung des Vollkurses der Darts-Akademie.', url: '/darts-kurs/danke/' },
    intro('Darts-<span>Akademie</span>', 'Danke für deinen Kauf des Vollkurses.', crumbNav([['Startseite', '/'], ['Darts-Kurs', '/darts-kurs/'], ['Danke', '/darts-kurs/danke/']]))
    + `<section class="band"><div class="wrap kz-page"><div id="kz-danke" class="kurs-app k-on"><noscript><div class="k-card"><p>Für die Freischaltung braucht die Seite JavaScript.</p></div></noscript></div></div></section>`,
    ['db', 'kurszugang'])));
  // Zugang: Code eingeben, Konto verknüpfen
  write('darts-kurs/zugang/index.html', noindex(page(
    { title: 'Zugangscode eingeben | Darts-Akademie', desc: 'Vollkurs der Darts-Akademie mit Zugangscode oder dartsaktuell-Konto öffnen.', url: '/darts-kurs/zugang/' },
    intro('Zugang zum <span>Vollkurs</span>', 'Mit deinem Zugangscode oder deinem dartsaktuell-Konto öffnest du den Vollkurs auf jedem Gerät.', crumbNav([['Startseite', '/'], ['Darts-Kurs', '/darts-kurs/'], ['Zugang', '/darts-kurs/zugang/']]))
    + `<section class="band"><div class="wrap kz-page"><div id="kz-zugang" class="kurs-app k-on"><div class="k-card k-loading" aria-busy="true"><span class="k-spin" aria-hidden="true"></span> Wird geladen …</div></div><p class="kz-small"><a href="/darts-kurs/">Zurück zum Kurs</a> · <a href="/darts-kurs/kaufbedingungen/">Kaufbedingungen</a></p></div></section>`,
    ['db', 'kurszugang'])));
  // Kaufbedingungen + Widerrufsbelehrung (Text wie im Shop von einstellungstest.app, angepasst auf den Kurs)
  const widerrufUrl = 'https://www.einstellungstest.app/vertrag-widerrufen?kauf=darts-kurs';
  const body = `<section class="band"><div class="wrap prose kz-legalpage">
<p>Stand: 30.12.2026. Diese Bedingungen gelten für den Kauf des Vollkurses der Darts-Akademie auf dartsaktuell.com durch Verbraucher.</p>
<h2>Verkäufer und Vertragspartner</h2>
<p>${S.name}, ${S.street}, ${S.city}, E-Mail: <a href="mailto:${S.mail}">${S.mail}</a>. Die Website dartsaktuell.com betreibt Jonas Rembrink (siehe <a href="/impressum.html">Impressum</a>); Verkäufer des Vollkurses ist Marvin Rembrink.</p>
<h2>Leistung</h2>
<p>Freischaltung des Vollkurses der Darts-Akademie im Browser: alle 100 Trainingstage in 5 Stufen mit Lektionen, Drills, Challenges, Stufentests, Urkunden und Abschlusszertifikat, dazu der Checkout-Trainer und druckbare Trainingspläne. Kostenlos und ohne Kauf nutzbar sind der Einstufungstest, die komplette Stufe 1 (20 Trainingstage) und der erste Trainingstag jeder weiteren Stufe. Der Vollkurs ist zeitlich nicht befristet (Einmalkauf, kein Abonnement) und an einen persönlichen Zugangscode gebunden (Format ET-XXXX-XXXX-XXXX). Mit dem Zugangscode – oder nach Verknüpfung mit einem dartsaktuell-Konto mit der Anmeldung – öffnet der Kunde den Vollkurs in weiteren Browsern. Der Zugangscode ist nur für die persönliche Nutzung bestimmt und darf nicht weitergegeben werden. Für die Nutzung ist ein aktueller Browser mit Internetverbindung nötig. Der Kurs ersetzt kein persönliches Training durch einen Trainer; ein bestimmter Trainingserfolg ist nicht geschuldet.</p>
<h2>Vertragsschluss</h2>
<p>Die Darstellung des Vollkurses auf der Website ist kein bindendes Angebot. Mit dem Klick auf den Bezahlen-Button auf der Bezahlseite von Stripe gibt der Kunde ein verbindliches Angebot ab. Der Vertrag kommt zustande, wenn die Zahlung bestätigt und der Vollkurs freigeschaltet wird. Vertragssprache ist Deutsch.</p>
<h2>Preis und Zahlung</h2>
<p>Der Preis beträgt ${P.launch ? '29,99 € (Einführungspreis für Käufe bis einschließlich 31.12.2026); für Käufe ab dem 01.01.2027 beträgt der Preis 99,00 €' : '99,00 €'}. Alle Preise sind Endpreise, als Einmalzahlung. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung); Versandkosten fallen nicht an. Maßgeblich ist der Preis, der dem Kunden vor dem Klick auf den Bezahlen-Button angezeigt wird. Die Zahlung wird über den Zahlungsdienstleister Stripe abgewickelt; die verfügbaren Zahlungsarten werden auf der Bezahlseite angezeigt. Auf der Bezahlseite, in der Zahlungsbestätigung und auf dem Kontoauszug erscheint der Shopname des Verkäufers „Einstellungstest App“.</p>
<h2>Bereitstellung</h2>
<p>Der Vollkurs wird direkt nach der Zahlung in dem Browser freigeschaltet, in dem der Kauf begonnen wurde. Der Zugangscode wird danach angezeigt und ist im Kurs unter „Mehr“ abrufbar. Die Zahlungsbestätigung kommt per E-Mail von Stripe an die beim Kauf angegebene Adresse. Geht der Zugangscode verloren, hilft der Verkäufer nach Nachweis des Kaufs (z. B. über die Kauf-E-Mail-Adresse) weiter.</p>
<h2>Haftung</h2>
<p>Der Verkäufer haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie für Schäden an Leben, Körper und Gesundheit. Bei leichter Fahrlässigkeit haftet er nur bei Verletzung einer wesentlichen Vertragspflicht und begrenzt auf den bei Vertragsschluss typischen, vorhersehbaren Schaden. Die gesetzlichen Rechte bei Mängeln digitaler Produkte bleiben unberührt. Für die Übungen gilt: Trainiere nur, wenn du gesund bist, und achte auf einen sicheren Abstand zu anderen Personen.</p>
<h2>Streitbeilegung</h2>
<p>Der Verkäufer ist nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Es gilt deutsches Recht; zwingende Verbraucherschutzvorschriften des Staates, in dem der Kunde seinen gewöhnlichen Aufenthalt hat, bleiben unberührt.</p>
<h2 id="widerruf">Widerrufsbelehrung</h2>
<h3>Widerrufsrecht</h3>
<p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
<p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
<p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (${S.name}, ${S.street}, ${S.city}, E-Mail: <a href="mailto:${S.mail}">${S.mail}</a>) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
<p>Sie können Ihr Widerrufsrecht auch online über die Schaltfläche „Vertrag widerrufen“ auf dieser Seite ausüben. Wenn Sie diese Online-Funktion nutzen, übermitteln wir Ihnen auf einem dauerhaften Datenträger (z. B. durch eine E-Mail) unverzüglich eine Eingangsbestätigung mit Informationen zum Inhalt der Widerrufserklärung sowie dem Datum und der Uhrzeit ihres Eingangs.</p>
<p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
<h3>Folgen des Widerrufs</h3>
<p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
<p>Mit der Rückzahlung endet die Freischaltung des Vollkurses.</p>
<p><a class="btn-y kz-widerruf" href="${widerrufUrl}" rel="noopener">Vertrag widerrufen</a></p>
<h3>Muster-Widerrufsformular</h3>
<p>(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>
<p>An ${S.name}, ${S.street}, ${S.city}, E-Mail: ${S.mail}:</p>
<p>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)/die Bereitstellung der folgenden digitalen Inhalte (*)</p>
<p>– Bestellt am (*)/erhalten am (*)<br>– Name des/der Verbraucher(s)<br>– Anschrift des/der Verbraucher(s)<br>– Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>– Datum</p>
<p>(*) Unzutreffendes streichen.</p>
<h2>Datenschutz</h2>
<p>Wie beim Kauf mit deinen Daten umgegangen wird, steht in der <a href="/datenschutz.html#kurs-kauf">Datenschutzerklärung</a>.</p>
</div></section>`;
  write('darts-kurs/kaufbedingungen/index.html', noindex(page(
    { title: 'Kaufbedingungen und Widerrufsbelehrung: Darts-Akademie Vollkurs', desc: 'Kaufbedingungen, Preis, Bereitstellung und Widerrufsbelehrung für den Vollkurs der Darts-Akademie (Verkäufer Marvin Rembrink).', url: '/darts-kurs/kaufbedingungen/', ld: [crumbs([['Darts aktuell', '/'], ['Darts-Kurs', '/darts-kurs/'], ['Kaufbedingungen', '/darts-kurs/kaufbedingungen/']])] },
    intro('Kauf&shy;bedingungen', 'Vollkurs der Darts-Akademie: Verkäufer, Preis, Bereitstellung und Widerrufsrecht.', crumbNav([['Startseite', '/'], ['Darts-Kurs', '/darts-kurs/'], ['Kaufbedingungen', '/darts-kurs/kaufbedingungen/']])) + body,
    [])));
  void esc;
}
