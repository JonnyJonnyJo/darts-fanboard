// Werbekästen an den Stellen, wo die Leser sind (31.12.2026) – geschaltet über scripts/affiliate.mjs.
//
//  - Startseite: Kachel „Auto-Scoring zu Hause“ vor den News (clickref home-tile-…)
//  - Ratgeber /elektronische-dartscheibe/: Kasten „Unser Tipp“ oben über dem Inhaltsverzeichnis (topPick, clickref top-pick-…)
//  - Viel besuchte Seiten (News, WM-Seiten, Darts heute, TV, Rechner, Kurs): höchstens EIN kompakter Kasten pro Seite,
//    passend zum Thema (TV-Seiten: DAZN, sonst Auto-Scoring; ist kein Auto-Scoring-Shop an: Ausrüstung bei Sport-Thieme/Decathlon)
//  Ist ein Partner aus, fällt sein Kasten weg; ist keiner an, bleibt jede Seite genau wie vorher (kein leerer Kasten).
//  Nur deutsche Seiten. Links mit *, rel="sponsored nofollow", neuer Tab, Kennzeichnung „Werbung“ wie bei den anderen Kästen.
//  Klasse aff-box: scripts/app-export.mjs lässt solche Kästen in der App weg.
//
//  Preise: nur so, wie der Shop sie am Tag STAND zeigt (keine „statt“-Preise, keine Bewertungen). Bei neuen Preisen PICKS + STAND ändern.
import fs from 'node:fs';
import path from 'node:path';
import { AWIN, awinOn, awinA, anyAwinOn } from './affiliate.mjs';

export const STAND = '31.12.2026';
const AS_SHOPS = ['otto', 'dartworld'];

// Kamerasysteme (Reihenfolge = Vorrang). Je Produkt das erste Angebot eines Shops, der an ist.
export const PICKS = [
  { id: 'autodartsx', name: 'Autodarts X', facts: '4 Kameras um die Scheibe, zählt laut Hersteller ohne Abo',
    why: 'Vier Kameras um deine normale Steeldartscheibe, und gezählt wird laut Hersteller ohne Abo.',
    offers: [{ shop: 'otto', url: 'https://www.otto.de/suche/autodarts/', price: '659,44' }] },
  { id: 'scoliaflex', name: 'Scolia Home 2 Flex', facts: '3 Kameras, 1.000 Würfe im Monat frei, mehr im Abo',
    why: 'Drei fest montierte Kameras; 1.000 Würfe im Monat sind frei, wer mehr wirft, braucht das Abo ab 8,95 € im Monat.',
    offers: [{ shop: 'otto', url: 'https://www.otto.de/suche/scolia/', price: '659,94' }] },
  { id: 'omni', name: 'Target Omni', facts: 'Lichtring mit 4 Kameras, zählt über die DartCounter-App',
    why: 'Lichtring mit vier Kameras und eigener Recheneinheit, hält mit Magnetfüßen am Surround.',
    offers: [{ shop: 'dartworld', url: 'https://www.dartworld.de/dart-zubehoer/board/target-omni-scoring-system', price: '579,99' }] },
  { id: 'scolia2', name: 'Scolia Home 2 mit Lichtring', facts: '3 Kameras und Lichtring, kein Abo nötig',
    why: 'Drei Kameras und Lichtring in einem Paket, ganz ohne Abo.',
    offers: [{ shop: 'dartworld', url: 'https://www.dartworld.de/dart-boards/dartboard-zubehoer/scolia-home-2-mit-beleuchtung', price: '925,95' }] }
];
// Ausrüstung allgemein (nur Linkziel, keine Preise). url leer = noch nicht geprüft → kein Link.
const GEAR = [
  { shop: 'sportthieme', url: 'https://www.sport-thieme.de/Freizeitspiele/Dart' }, // geprüft 31.12.2026 (200)
  { shop: 'decathlon', url: '' } // Darts-Kategorie bei Decathlon beim Einschalten eintragen und prüfen
];
// DAZN: Ziel beim Einschalten auf die Darts-Seite von DAZN setzen, falls Awin eine eigene nennt
const DAZN_URL = 'https://www.dazn.com/de-DE/welcome';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const shopName = k => AWIN.ads[k] ? AWIN.ads[k].name : k;

export const livePicks = () => PICKS.map(p => { const o = p.offers.find(x => awinOn(x.shop)); return o ? { ...p, o } : null; }).filter(Boolean);
export const promoOn = () => anyAwinOn(AS_SHOPS) || awinOn('dazn') || GEAR.some(g => g.url && awinOn(g.shop));

const row = (p, ref, tag = '') => {
  const a = awinA(p.o.shop, p.o.url, `${ref}-${p.id}`, `Bei ${esc(shopName(p.o.shop))} ansehen*`, 'pk-a');
  return a ? `<li class="pk"><div class="pk-t">${tag ? `<em class="pk-tag">${tag}</em>` : ''}<b>${esc(p.name)}</b><span>${esc(p.facts)}</span></div><div class="pk-b"><span class="pk-p">${p.o.price} €</span>${a}</div></li>` : '';
};
const FN = `* Affiliate-Link: Kaufst du darüber, bekommen wir eine Provision. Für dich ändert sich am Preis nichts. Preise laut Shop am ${STAND}, sie können sich ändern.`;
const VGL = '/elektronische-dartscheibe/#auto-scoring';

// Kompakter Auto-Scoring-Kasten (2 Produkte). copy = [Überschrift, Satz]
const asBox = (ref, [h, lead]) => {
  const rows = livePicks().slice(0, 2).map(p => row(p, ref)).filter(Boolean);
  if (!rows.length) return '';
  return `<aside class="mt-result trip pbox aff-box" aria-label="Werbung: Auto-Scoring"><p class="trip-ad">Werbung</p><p class="pbox-h">${h}</p><p>${lead} <a href="${VGL}">Alle Systeme im Vergleich</a></p><ul class="pk-l">${rows.join('')}</ul><p class="trip-fn">${FN}</p></aside>`;
};
const daznBox = ref => {
  const a = awinA('dazn', DAZN_URL, `${ref}-dazn`, 'Zu DAZN*', 'pk-a');
  return a ? `<aside class="mt-result trip pbox aff-box" aria-label="Werbung: DAZN"><p class="trip-ad">Werbung</p><p class="pbox-h">Alle PDC-Turniere live</p><p>DAZN zeigt in Deutschland alle PDC-Turniere, von der Premier League bis zu den Players Championships. Abos und Preise stehen bei DAZN. Wer was überträgt: <a href="/darts-im-tv/">Darts im TV</a>.</p><p>${a}</p><p class="trip-fn">* Affiliate-Link: Schließt du darüber ein Abo ab, bekommen wir eine Provision. Für dich ändert sich am Preis nichts.</p></aside>` : '';
};
const gearBox = ref => {
  const links = GEAR.filter(g => g.url).map(g => awinA(g.shop, g.url, `${ref}-${g.shop}`, `Dart-Zubehör bei ${esc(shopName(g.shop))}*`)).filter(Boolean);
  return links.length ? `<aside class="mt-result trip pbox aff-box" aria-label="Werbung: Dart-Ausrüstung"><p class="trip-ad">Werbung</p><p class="pbox-h">Ausrüstung für deine Dartecke</p><p>Steeldartscheibe, Pfeile, Surround und Matte: Worauf es ankommt, steht in der <a href="/dart-ausruestung/">Kaufberatung</a>.</p><p class="co-near">${links.join('')}</p><p class="trip-fn">* Affiliate-Link: Kaufst du darüber, bekommen wir eine Provision. Für dich ändert sich am Preis nichts.</p></aside>` : '';
};

// Texte je Thema
const COPY = {
  news: ['Dein eigener Average, automatisch gezählt', 'Kamerasysteme hängen um deine normale Steeldartscheibe, erkennen jeden Pfeil und führen die Statistik für dich.'],
  wm: ['Selbst werfen wie im Ally Pally', 'Kamerasysteme hängen um deine normale Steeldartscheibe, erkennen jeden Pfeil und zählen wie die Anzeige im Fernsehen.'],
  tv: ['Nach dem TV-Abend selbst werfen', 'Kamerasysteme hängen um deine normale Steeldartscheibe, erkennen jeden Pfeil und zählen automatisch.'],
  rechner: ['Nie mehr Punkte eintippen', 'Ein Kamerasystem um die Steeldartscheibe erkennt jeden Pfeil und rechnet Rest und Checkout selbst.'],
  kurs: ['Trainingsstatistik ohne Tippen', 'Ein Kamerasystem um die Steeldartscheibe zählt jeden Pfeil mit und zeigt dir Average und Doppelquote.']
};
// Ein Kasten je Seite: passender Partner zuerst, dann Auto-Scoring, dann Ausrüstung
const pick = (topic, ref) => (topic === 'tv' && daznBox(ref)) || asBox(ref, COPY[topic] || COPY.news) || gearBox(ref);

// „Unser Tipp“ oben auf /elektronische-dartscheibe/ (wird in scripts/ratgeber.mjs eingesetzt)
export const topPick = ref => {
  const ps = livePicks();
  if (!ps.length) return '';
  const [t, alt] = ps;
  return `<aside class="mt-result trip pbox pbox-top aff-box" aria-label="Werbung: Unser Tipp"><p class="trip-ad">Werbung</p><p class="pbox-h">Unser Tipp fürs automatische Zählen: ${esc(t.name)}</p><p>${esc(t.why)} Alle Systeme mit laufenden Kosten: <a href="#auto-scoring">Auto-Scoring im Vergleich</a>.</p><ul class="pk-l">${row(t, ref, 'Unser Tipp')}${alt ? row(alt, ref, 'Alternative') : ''}</ul><p class="trip-fn">${FN} Die Auswahl beruht auf Herstellerangaben und Preisen, nicht auf einem eigenen Labortest.</p></aside>`;
};

// Startseite: Kachel mit Text links, Produkten rechts
const homeTile = () => {
  const rows = livePicks().slice(0, 2).map(p => row(p, 'home-tile')).filter(Boolean);
  if (!rows.length) return '';
  return `<section class="band hmx" id="kaufberatung"><div class="wrap"><aside class="hm-shop aff-box" aria-label="Werbung: Auto-Scoring"><div class="hm-shop-t"><p class="trip-ad">Werbung</p><h2>Auto-Scoring <span>zu Hause</span></h2><p>Scolia und Autodarts im Vergleich: Kameras um deine normale Steeldartscheibe erkennen jeden Pfeil und zählen für dich.</p><p><a class="btn-y" href="${VGL}">Zum Vergleich</a></p></div><div><ul class="pk-l">${rows.join('')}</ul><p class="trip-fn">${FN}</p></div></aside></div></section>\n`;
};

// Seiten und Stellen: [Datei, Thema, clickref, [Marken …]] – der Kasten kommt VOR die erste Marke, die vorkommt;
// sonst als eigener Block vor dem Fuß. 'END' = gleich als eigener Block vor dem Fuß.
const PROMO = '<aside class="promo">';
const PAGES = [
  ['darts-wm', 'wm', 'wm-box', ['<h2 style="margin-top:34px">']], // WM-Übersicht: vor der Spieleliste (ist DERTOUR an, steht dort schon die Reise-Box)
  ['darts-wm-spielplan', 'wm', 'wm-box', ['<section class="band" id="turniere">']],
  ['darts-wm-ergebnisse', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-turnierbaum', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-auslosung', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-deutsche-spieler', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-preisgeld', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-2027', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-3-runde', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-achtelfinale', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-viertelfinale', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-halbfinale', 'wm', 'wm-box', [PROMO]],
  ['darts-wm-finale', 'wm', 'wm-box', [PROMO]],
  ['darts-heute', 'wm', 'heute-box', ['<h2>Mehr Darts für heute']],
  ['darts-ergebnisse-heute', 'wm', 'heute-box', ['<h2>Mehr Darts für heute']],
  ['darts-ergebnisse-gestern', 'wm', 'heute-box', ['<h2>Mehr Darts für heute', PROMO]],
  ['darts-spielplan-heute', 'wm', 'heute-box', ['<h2>Mehr Darts für heute', PROMO]],
  ['darts-im-tv', 'tv', 'tv-box', ['<h2 id="sport1">', '<h2 id="faq">']],
  ['darts-heute-im-tv', 'tv', 'tv-box', ['<h2>Mehr Darts für heute']],
  ['checkout-rechner', 'rechner', 'rechner-box', ['<h2>Checkout-Tabelle 170 bis 2']],
  ['darts-punkte-rechner', 'rechner', 'rechner-box', ['END']],
  ['darts-kurs', 'kurs', 'kurs-box', [PROMO]],
  ['darts-tipps', 'kurs', 'tipps-box', ['<h2 id="faq">', PROMO]]
];
const TV_NEWS = /(^|-)(tv|stream|uebertragung|im-tv)(-|$)/;

export function promoBoxes({ OUT }) {
  const stat = { home: 0, pages: 0, news: 0, skipped: [] };
  if (!promoOn()) return stat;
  const rd = f => { const p = path.join(OUT, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
  const wr = (f, h) => fs.writeFileSync(path.join(OUT, f), h);
  const band = box => `<section class="band"><div class="wrap">${box}</div></section>\n`;
  // schon ein Werbekasten auf der Seite (Reise-Box, Kamerasysteme-Kasten, Ratgeber mit Shop-Links)? Dann keiner mehr.
  const hasAd = h => /class="mt-result trip|aria-label="Werbung|class="aff-note"/.test(h);
  const put = (f, topic, ref, marks) => {
    const h = rd(f);
    if (!h || !/<html lang="de"/.test(h) || /http-equiv="refresh"/i.test(h) || hasAd(h)) return false;
    const box = pick(topic, ref);
    if (!box) return false;
    for (const m of marks) {
      if (m === 'END') break;
      const i = h.indexOf(m);
      if (i >= 0) { wr(f, h.slice(0, i) + (m.startsWith('<section') ? band(box) : box) + h.slice(i)); return true; }
    }
    const j = h.lastIndexOf('<footer');
    if (j < 0) { stat.skipped.push(f); return false; }
    wr(f, h.slice(0, j) + band(box) + h.slice(j));
    return true;
  };
  // Startseite
  { const f = 'index.html', h = rd(f), tile = homeTile(), m = '<section class="hero band" id="news">'; // vor den News, damit die Kachel auf dem Handy nicht erst nach 3 Bildschirmen kommt
    if (h && tile && !h.includes('id="kaufberatung"')) { const i = h.indexOf(m); if (i >= 0) { wr(f, h.slice(0, i) + tile + h.slice(i)); stat.home = 1; } else console.warn('Werbekasten: Stelle auf der Startseite nicht gefunden'); } }
  for (const [d, topic, ref, marks] of PAGES) if (put(`${d}/index.html`, topic, ref, marks)) stat.pages++;
  // WM-Spielseiten (/darts-wm/<a>-vs-<b>/)
  const wd = path.join(OUT, 'darts-wm');
  if (fs.existsSync(wd)) for (const d of fs.readdirSync(wd)) if (/-vs-/.test(d) && put(`darts-wm/${d}/index.html`, 'wm', 'match-box', [PROMO])) stat.pages++;
  // News-Artikel: nach dem Text, vor „Spieler in diesem Artikel“
  const nd = path.join(OUT, 'news');
  if (fs.existsSync(nd)) for (const d of fs.readdirSync(nd)) {
    if (!fs.existsSync(path.join(nd, d, 'index.html'))) continue;
    if (put(`news/${d}/index.html`, TV_NEWS.test(d) ? 'tv' : 'news', 'news-box', ['<div class="news-rel">', '<div class="share"', PROMO])) stat.news++;
  }
  if (stat.skipped.length) console.warn(`Werbekasten: kein Platz in ${stat.skipped.join(', ')}`);
  return stat;
}
