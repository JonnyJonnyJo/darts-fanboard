// Affiliate-Inhalte (Awin), geschaltet über scripts/affiliate.mjs – Stand der Fakten: 23.12.2026.
//
//  1) Reise-Box „Darts live erleben: Reisen“ (DERTOUR Sports): wird NACH dem Bauen in fertige Seiten eingesetzt
//     (/darts-wm/, /premier-league-darts/, /darts-in-deutschland/, news/darts-wm-heute-TT-MM). Ist dertour aus,
//     bleibt jede Seite genau wie vorher. Die Box steht fertig im HTML (kein Nachladen, kein Layout-Sprung).
//     Leistungen, Preis und Status nur so, wie DERTOUR sie auf der Paketseite nennt – bei neuen Paketen TRIPS anpassen
//     (ab: '349' usw. eintragen, status neu schreiben, stand aktualisieren).
//  2) Auto-Scoring (Scolia, Autodarts, Target Omni): Abschnitt für die Ratgeber (scripts/ratgeber.mjs). Der Text steht
//     immer da; die Shop-Spalte (OTTO, dartworld) nur für Partner, die an sind.
//  2b) Kasten „Fest montierte Kamerasysteme“ auf /darts-autoscoring/ (autoscoringBox, nach dem Bauen eingesetzt):
//     erscheint NUR, wenn otto oder dartworld an ist – sonst bleibt die Seite genau wie vorher.
//  3) affSlot('kurs-ausruestung'): fertiger Kasten für den Darts-Kurs (Ausrüstungs-Tag), leer, solange kein Shop an ist.
//     Der Kurs selbst wird hier nicht angefasst – wer den Kurs baut, kann den Kasten einsetzen.
import fs from 'node:fs';
import path from 'node:path';
import { awinOn, awinA, anyAwinOn } from './affiliate.mjs';

const STAND = '23.12.2026';

/* ---------- 1) Reisen (DERTOUR Sports) ---------- */
export const TRIPS = {
  wm: {
    url: 'https://www.dertour.de/dertour-sports/darts-wm',
    title: 'Darts-WM im Ally Pally (London)',
    inc: ['Übernachtungen in zentral gelegenen Londoner Hotels mit Frühstück', 'Ticket(s) für die Darts-WM im Alexandra Palace, Platzkategorie je nach Paket'],
    ab: '', // „ab“-Preis pro Person, sobald DERTOUR ihn nennt
    status: 'Für die WM 2027 meldet DERTOUR alle Pakete als ausgebucht. Auf der Seite kannst du dich für neue Pakete vormerken lassen.'
  },
  pl: {
    url: 'https://www.dertour.de/dertour-sports/premier-league-darts',
    title: 'Premier League Darts (Berlin und London)',
    inc: ['2 Hotelnächte mit Frühstück', '1 Ticket für den Spieltag in der Kategorie „Tisch“'],
    ab: '',
    status: 'Die bisherigen Pakete sind laut DERTOUR ausgebucht; neue Termine kündigt DERTOUR auf der Seite an.'
  }
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tripItem = (k, place, h = 'h3') => {
  const t = TRIPS[k], a = awinA('dertour', t.url, `${place}-${k}`, 'Bei DERTOUR ansehen*', 'btn-y');
  return a ? `<${h}>${esc(t.title)}</${h}><ul>${t.inc.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${t.ab ? `<b>ab ${esc(t.ab)} € pro Person</b> laut DERTOUR. ` : ''}<small>Stand ${STAND}: ${esc(t.status)}</small></p><p>${a}</p>` : '';
};
export const tripBox = (keys, place) => {
  if (!awinOn('dertour')) return '';
  const items = keys.map(k => tripItem(k, place)).join('');
  return items ? `<aside class="mt-result trip aff-box" aria-label="Werbung: Darts-Reisen"><p class="trip-ad">Werbung</p><h2>Darts live erleben: Reisen</h2><p>Pakete aus Hotel und Ticket bietet der Reiseveranstalter DERTOUR Sports an:</p>${items}<p class="trip-fn">* Affiliate-Link: Buchst du darüber, bekommen wir eine Provision von DERTOUR. Für dich ändert sich am Preis nichts.</p></aside>` : '';
};

// Einsetzen in die fertigen Seiten (nach runV2/wmNachher, vor App-Banner aufrufen)
export function tripBoxes({ OUT }) {
  if (!awinOn('dertour')) return 0;
  const rd = f => { const p = path.join(OUT, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
  const wr = (f, h) => fs.writeFileSync(path.join(OUT, f), h);
  const before = (h, marker, box) => { const i = h.indexOf(marker); return i < 0 ? null : h.slice(0, i) + box + h.slice(i); };
  let n = 0;
  // spots = [[Marke, einzusetzendes HTML], …] – die erste Marke, die auf der Seite vorkommt, gewinnt
  const put = (f, spots) => {
    const h = rd(f); if (!h || h.includes('class="mt-result trip')) return;
    for (const [m, box] of spots) { if (!box) return; const h2 = before(h, m, box); if (h2) { wr(f, h2); n++; return; } }
    console.warn(`Reise-Box: Stelle in ${f} nicht gefunden`);
  };
  const band = box => box && `<section class="band"><div class="wrap">${box}</div></section>`;
  // WM-Übersicht: nach den Bereichs-Kacheln, vor der Spieleliste (sonst als eigener Block vor dem Fuß)
  const wm = tripBox(['wm', 'pl'], 'wm');
  put('darts-wm/index.html', [['<h2 style="margin-top:34px">', wm && `</div></section>${band(wm)}<section class="band"><div class="wrap">`], ['<footer', band(wm)]]);
  // Premier League: hinter dem Berlin-Abschnitt
  const pl = tripBox(['pl'], 'pl');
  put('premier-league-darts/index.html', [['<h2 id="format">', pl], ['<h2 id="faq">', pl]]);
  // Darts in Deutschland: hinter „Premier League in Berlin“
  put('darts-in-deutschland/index.html', [['<h2 id="faq">', tripBox(['pl'], 'de')]]);
  // WM-Tagesseiten (Vorschau des Tages), auch die alten (noindex)
  const nd = path.join(OUT, 'news'), tag = tripBox(['wm'], 'tag');
  if (fs.existsSync(nd)) for (const d of fs.readdirSync(nd)) {
    if (!/^darts-wm-heute-\d{1,2}-\d{1,2}$/.test(d)) continue;
    put(`news/${d}/index.html`, [['<div class="news-rel">', tag], ['<div class="row"><a class="btn-y" href="/darts-wm-spielplan/">', tag]]);
  }
  return n;
}

/* ---------- 2) Auto-Scoring ---------- */
// Shop-Ziele (Produktseiten bzw. Suche). OTTO ist ein Marktplatz mit wechselnden Angeboten → Suche/Kategorie statt Einzelartikel.
const SHOP = {
  scoliaDw: ['dartworld', 'https://www.dartworld.de/dart-boards/dartboard-zubehoer/scolia-home-2-mit-beleuchtung', 'Bei dartworld ansehen*'],
  omniDw: ['dartworld', 'https://www.dartworld.de/dart-zubehoer/board/target-omni-scoring-system', 'Bei dartworld ansehen*'],
  allDw: ['dartworld', 'https://www.dartworld.de/autoscoring', 'Auto-Scoring bei dartworld*'],
  scoliaOt: ['otto', 'https://www.otto.de/suche/scolia/', 'Bei OTTO ansehen*'],
  allOt: ['otto', 'https://www.otto.de/suche/autodarts/', 'Bei OTTO ansehen*'],
  scoliaOtShort: ['otto', 'https://www.otto.de/suche/scolia/', 'Scolia bei OTTO*'],
  autodartsOtShort: ['otto', 'https://www.otto.de/suche/autodarts/', 'Autodarts bei OTTO*']
};
export const AS_KEYS = ['otto', 'dartworld'];
const shopLinks = (ids, place) => ids.map(id => { const [k, u, l] = SHOP[id]; return awinA(k, u, `${place}-${id}`, l); }).filter(Boolean).join('<br>');

const AS_ROWS = [
  ['Scolia Home 2', '3 fest montierte Kameras um die Scheibe, WLAN, mit Lichtring erhältlich; Scheibe und Surround sind nicht dabei', 'kein Abo nötig', 'Hersteller: 819 € zzgl. MwSt.; mit Lichtring z. B. 925,95 € (dartworld, 31.12.2026)', ['scoliaDw', 'scoliaOt']],
  ['Scolia Home 2 Flex', 'gleiche Kameras wie Home 2, günstiger in der Anschaffung', '1.000 Würfe im Monat frei, unbegrenzt ab 8,95 € im Monat (Jahresabo, 107,40 €)', 'Hersteller: ab 499 € zzgl. MwSt.; z. B. 659,94 € (OTTO, 31.12.2026)', ['scoliaOt']],
  ['Target Omni', 'Lichtring mit 4 Kameras und eigener Recheneinheit, Befestigung mit Magnetfüßen; zählt über die DartCounter-App', '3 Monate DartCounter-Abo inklusive', 'z. B. 579,99 € (dartworld)', ['omniDw']],
  ['Autodarts Vantage / Autodarts X', 'Kamerasysteme des hessischen Herstellers Autodarts (seit 2025 Teil der Winmau-Gruppe): Vantage wird an den Winmau-Plasma-Lichtring montiert, Autodarts X hat 4 Kameras', 'Zählen laut Hersteller ohne Abo; Extras im Abo „Autodarts Plus“', 'Vantage 299 € (Autodarts-Shop), Autodarts X z. B. 659,44 € (OTTO, 31.12.2026)', ['allOt']]
];
const tbl = (head, rows) => `<table class="stack rg-t"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// Langer Abschnitt für /elektronische-dartscheibe/
export const autoScoringLong = place => {
  const on = anyAwinOn(AS_KEYS);
  const head = ['System', 'Was es ist', 'Laufende Kosten', `Preis (Stand ${STAND})`, ...(on ? ['Shop'] : [])];
  return `Wer Steeldart spielen, aber nicht selbst rechnen will, braucht keine E-Dartscheibe: <b>Auto-Scoring-Systeme</b> hängen mit Kameras um eine normale Sisalscheibe, erkennen jeden Pfeil und schicken die Punkte an Handy, Tablet oder Computer. Geworfen wird ganz normal mit Steeldarts und auf 2,37 m – und über die Apps kannst du online gegen andere spielen.
${tbl(head, AS_ROWS.map(([n, w, k, p, s]) => [`<b>${n}</b>`, w, k, p, ...(on ? [shopLinks(s, place) || '–'] : [])]))}
<p><b>Worauf es ankommt:</b> gleichmäßiges Licht (die meisten Systeme brauchen einen Lichtring oder haben ihn dabei), eine fest montierte Scheibe mit dünnen Drähten, WLAN in der Dartecke und ein Surround, der zum System passt. Rechne über mehrere Jahre: Scolia Home 2 Flex plus Jahresabo (499 € + 107,40 € im Jahr) kostet nach rund drei Jahren so viel wie Home 2 ohne Abo (819 €, Herstellerpreise ohne MwSt.). Ganz ohne Kamera-Hardware zählen Apps wie unser kostenloser <a href="/darts-punkte-rechner/">Punkte-Rechner</a> – dann tippst du die Punkte selbst ein.</p>`;
};

// Kurzer Abschnitt für /dartscheibe-kaufen/ und /dart-ausruestung/
export const autoScoringShort = place => {
  const links = [shopLinks(['allDw'], place), shopLinks(['scoliaOtShort'], place), shopLinks(['autodartsOtShort'], place)].filter(Boolean);
  return `<p>Kamerasysteme wie <b>Scolia Home 2</b>, <b>Autodarts</b> oder <b>Target Omni</b> hängen um eine normale Sisalscheibe, erkennen jeden Pfeil und zählen automatisch – Steeldart mit dem Komfort einer E-Dartscheibe. Sie kosten je nach System etwa 300 bis 1.000 € (Stand ${STAND}), Scheibe und Surround meist extra. Die Systeme im Vergleich: <a href="/elektronische-dartscheibe/#auto-scoring">Auto-Scoring für Steeldart</a>.</p>${links.length ? `<p class="co-near rg-shops">${links.join('')}</p>` : ''}`;
};

// Kasten für /darts-autoscoring/ (Handy-Autoscoring): Hinweis auf fest montierte Systeme + Shop-Links.
// Wird nach dem Bauen vor „Häufige Fragen“ eingesetzt; nur wenn otto oder dartworld an ist. Rückgabe: 1 = eingesetzt.
export function autoscoringBox({ OUT }) {
  if (!anyAwinOn(AS_KEYS)) return 0;
  const f = path.join(OUT, 'darts-autoscoring', 'index.html');
  if (!fs.existsSync(f)) return 0;
  const h = fs.readFileSync(f, 'utf8'), m = '<h2>Häufige Fragen</h2>';
  if (h.includes('aria-label="Werbung: Kamerasysteme"')) return 0;
  const i = h.indexOf(m);
  if (i < 0) { console.warn('Autoscoring-Box: Stelle in darts-autoscoring/index.html nicht gefunden'); return 0; }
  const links = [shopLinks(['allDw'], 'autoscoring'), shopLinks(['scoliaOtShort'], 'autoscoring'), shopLinks(['autodartsOtShort'], 'autoscoring')].filter(Boolean);
  const box = `<aside class="mt-result trip aff-box" aria-label="Werbung: Kamerasysteme"><p class="trip-ad">Werbung</p><h2>Für jeden Pfeil: fest montierte Kamerasysteme</h2><p>Das Handy-Autoscoring hier ist kostenlos und arbeitet mit einer Kamera. Wer jeden Tag oder im Verein spielt und möglichst jeden Pfeil sicher erkannt haben will, nimmt ein fest montiertes System mit drei oder vier Kameras rund um die Scheibe, etwa <b>Scolia Home 2</b>, <b>Autodarts</b> oder <b>Target Omni</b>. Je nach System kostet das etwa 300 bis 1.000 € (Stand ${STAND}), Scheibe und Surround meist extra. Was die Systeme können und kosten: <a href="/elektronische-dartscheibe/#auto-scoring">Auto-Scoring-Systeme im Vergleich</a>.</p><p class="co-near">${links.join('')}</p><p class="trip-fn">* Affiliate-Link: Kaufst du darüber, bekommen wir eine Provision. Für dich ändert sich am Preis nichts.</p></aside>\n`;
  fs.writeFileSync(f, h.slice(0, i) + box + h.slice(i));
  return 1;
}

/* ---------- 3) Kasten für den Darts-Kurs ---------- */
export const affSlot = name => {
  if (name !== 'kurs-ausruestung' || !anyAwinOn(AS_KEYS)) return '';
  const links = [shopLinks(['allDw'], 'kurs'), shopLinks(['scoliaOtShort'], 'kurs'), shopLinks(['autodartsOtShort'], 'kurs')].filter(Boolean);
  return `<aside class="mt-result trip aff-box" aria-label="Werbung: Auto-Scoring"><p class="trip-ad">Werbung</p><p><b>Automatisch zählen lassen?</b> Kamerasysteme wie Scolia oder Autodarts erkennen jeden Pfeil auf deiner Steeldartscheibe und führen die Statistik für dich. Vergleich: <a href="/elektronische-dartscheibe/#auto-scoring">Auto-Scoring für Steeldart</a>.</p><p class="co-near">${links.join('')}</p><p class="trip-fn">* Affiliate-Link: Kaufst du darüber, bekommen wir eine Provision. Für dich ändert sich am Preis nichts.</p></aside>`;
};
