// Newsletter-Seiten in drei Sprachen (/newsletter/, /en/newsletter/, /nl/nieuwsbrief/):
// Anmeldung mit Double-Opt-in, dazu Bestätigung (?c=) und Abmeldung (?u=) über /nl.js
import { LANG_CODES, langExt } from './i18n.mjs';
export const C = {
  de: {
    url: '/newsletter/', crumb: 'Newsletter', home: 'Startseite',
    title: 'Darts-Newsletter: die wichtigsten Darts-News jede Woche per Mail | Darts aktuell',
    desc: 'Kostenloser Darts-Newsletter: einmal pro Woche die wichtigsten News zur Darts-WM und zur PDC, die nächsten Turniere mit TV-Zeiten und der Stand im Tippspiel. Jederzeit abbestellbar.',
    h1: 'Darts-<span>Newsletter</span>', intro: 'Einmal pro Woche alles Wichtige aus der Darts-Welt in deinem Postfach – kostenlos und ohne Werbung von Wettanbietern.',
    get: 'Das bekommst du', items: ['Die wichtigsten Darts-News der Woche – WM, Premier League und alle großen PDC-Turniere', 'Die nächsten Turniere mit Terminen', 'Den Stand im Tippspiel und Tipps für deine eigene Tipprunde'],
    formH: 'Jetzt kostenlos anmelden', label: 'Deine E-Mail-Adresse', ph: 'name@beispiel.de', btn: 'Newsletter bestellen',
    legal: 'Du bekommst zuerst eine Mail zum Bestätigen (Double-Opt-in). Abmelden kannst du dich mit einem Klick in jeder Ausgabe. Mehr dazu in der <a href="/datenschutz.html#newsletter">Datenschutzerklärung</a>.',
    faq: [['Wie oft kommt der Newsletter?', 'Einmal pro Woche, in der Regel am Freitag. Während der Darts-WM gibt es für Mitspieler im Tippspiel zusätzlich die Tippspiel-Mails, die man separat einschaltet.'],
      ['Kostet der Newsletter etwas?', 'Nein, der Newsletter ist kostenlos.'],
      ['Wie melde ich mich ab?', 'Unten in jeder Ausgabe steht ein Abmelde-Link. Ein Klick genügt.']],
    share: 'Darts-News jede Woche kostenlos per Mail 📬'
  },
  en: {
    url: '/en/newsletter/', crumb: 'Newsletter', home: 'Home',
    title: 'Darts newsletter: the week in darts by email | Darts aktuell',
    desc: 'Free weekly darts newsletter: big stories from the World Darts Championship and the PDC, what is coming up and the predictor table. Unsubscribe any time.',
    h1: 'Darts <span>newsletter</span>', intro: 'The week in darts, once a week in your inbox – free and with no bookmaker adverts.',
    get: "What you'll get", items: ['The big darts stories of the week – World Championship, Premier League and every major PDC event', 'The next tournaments and dates', 'The latest predictor table and ideas for your own league'],
    formH: 'Sign up for free', label: 'Your email address', ph: 'name@example.com', btn: 'Sign me up',
    legal: "We'll send you an email to confirm first (double opt-in). Every issue has a one-click unsubscribe link. Details in our <a href=\"/datenschutz.html#newsletter\">privacy policy (German)</a>.",
    faq: [['How often is the newsletter sent?', 'Once a week, usually on a Friday. During the World Championship, predictor players can also switch on separate match day emails.'],
      ['Does the newsletter cost anything?', 'No, it is free.'],
      ['How do I unsubscribe?', 'Every issue has an unsubscribe link at the bottom. One click is all it takes.']],
    share: 'The week in darts, free by email 📬'
  },
  nl: {
    url: '/nl/nieuwsbrief/', crumb: 'Nieuwsbrief', home: 'Home',
    title: 'Darts nieuwsbrief: wekelijks het dartsnieuws | Darts aktuell',
    desc: 'Gratis darts nieuwsbrief: elke week het belangrijkste nieuws van het WK darts en de PDC, de volgende toernooien en de stand in de WK-poule.',
    h1: 'Darts <span>nieuwsbrief</span>', intro: 'Eén keer per week het belangrijkste dartsnieuws in je mailbox – gratis en zonder reclame van gokbedrijven.',
    get: 'Dit krijg je', items: ['Het belangrijkste dartsnieuws van de week – WK darts, Premier League en alle grote PDC-toernooien', 'De volgende toernooien en data', 'De stand in de WK-poule en tips voor je eigen poule'],
    formH: 'Gratis aanmelden', label: 'Je e-mailadres', ph: 'naam@voorbeeld.nl', btn: 'Aanmelden',
    legal: 'Je krijgt eerst een mail om te bevestigen (double opt-in). Afmelden kan met één klik in elke nieuwsbrief. Meer in onze <a href="/datenschutz.html#newsletter">privacyverklaring (Duits)</a>.',
    faq: [['Hoe vaak komt de nieuwsbrief?', 'Eén keer per week, meestal op vrijdag. Tijdens het WK kunnen deelnemers aan de poule daarnaast aparte speeldag-mails aanzetten.'],
      ['Kost de nieuwsbrief iets?', 'Nee, de nieuwsbrief is gratis.'],
      ['Hoe meld ik me af?', 'Onderaan elke nieuwsbrief staat een afmeldlink. Eén klik is genoeg.']],
    share: 'Elke week het dartsnieuws, gratis per mail 📬'
  },
  ...langExt('newsletter')
};

export function newsletterPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc }) {
  for (const lang of LANG_CODES) {
    const c = C[lang], home = lang === 'de' ? '/' : `/${lang}/`;
    const items = [['Darts aktuell', home], [c.crumb, c.url]];
    const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    const body = `<section class="band"><div class="wrap prose">
<p id="nlStatus" class="nl-status" role="status" hidden></p>
<h2>${esc(c.get)}</h2><ul>${c.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
<div class="nlbox nlbox-page"><div><b>${esc(c.formH)}</b></div>
<form class="nl-form" data-src="newsletter-page"><label for="nlP">${esc(c.label)}</label><input id="nlP" type="email" name="email" required maxlength="254" autocomplete="email" placeholder="${esc(c.ph)}"><input class="nl-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn-r" type="submit">${esc(c.btn)}</button><p class="nl-msg" role="status"></p><p class="note">${c.legal}</p></form></div>
<h2>FAQ</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>`;
    if (lang === 'de') {
      write('newsletter/index.html', page({ title: c.title, desc: c.desc, url: c.url, ld: [crumbs(items), faq] },
        intro(c.h1, c.intro, crumbNav([[c.home, '/'], [c.crumb, c.url]]), [c.url, c.share]) + body, ['app']));
    } else {
      const PG = PAGERS[lang]; if (!PG) continue;
      write(c.url.slice(1) + 'index.html', PG.page({ title: c.title, desc: c.desc, url: c.url, de: '/newsletter/', ld: [crumbs(items), faq] },
        PG.intro(c.h1, c.intro, PG.crumbs([[c.home, home], [c.crumb, c.url]]), [c.url, c.share]) + body, ['app']));
    }
    pages.push({ url: c.url, pri: '0.6', freq: 'monthly' });
  }
}
