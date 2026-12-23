// Agent App – Platzhalter: Kursseite /darts-kurs/
export function kursPages({ page, intro, crumbNav, crumbs, write, pages, esc, SITE, KURS }) {
  write('darts-kurs/index.html', page({ title: 'Darts-Kurs: vom Anfänger zum Profi | Darts aktuell', desc: 'Platzhalter', url: '/darts-kurs/', noindex: true, ld: [crumbs([['Darts aktuell', '/'], ['Darts-Kurs', '/darts-kurs/']])] },
    intro('Darts-<span>Kurs</span>', 'Platzhalter', crumbNav([['Startseite', '/'], ['Darts-Kurs', '/darts-kurs/']])) + `<section class="band"><div class="wrap"><div id="kurs-app"></div></div></section>`, ['db', 'kurs']));
}
