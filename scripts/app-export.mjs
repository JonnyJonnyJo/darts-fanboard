/* Inhalte für die dartsaktuell-App (25.12.2026)
   Schreibt _site/app/inhalte.json: die Text-Seiten der Website (WM, Turniere, Ratgeber, Über uns …) als bereinigtes HTML,
   dazu die Checkout-Tabelle. Die App (Repo MarvinRem/dartsaktuell-app) lädt die Datei und zeigt die Seiten nativ an –
   so ist die App immer auf dem Stand der Website, ohne neues App-Update. */
import fs from 'node:fs';
import path from 'node:path';

export const APP_PAGES = [
  ['WM 2027', [['darts-wm', 'WM 2027: Überblick'], ['darts-wm-auslosung', 'Auslosung'], ['darts-wm-deutsche-spieler', 'Deutsche bei der WM'], ['darts-wm-preisgeld', 'WM-Preisgeld'], ['darts-wm-2027', 'WM 2027: Bilanz'], ['darts-heute-im-tv', 'Heute im TV']]],
  ['Turniere', [['darts-turniere', 'Turnierkalender'], ['premier-league-darts', 'Premier League 2027'], ['darts-in-deutschland', 'Darts in Deutschland'], ['darts-im-tv', 'Darts im TV'], ['darts-heute', 'Darts heute'], ['darts-weltmeister', 'Weltmeister'], ['darts-preisgeld', 'Preisgeld'], ['darts-rekorde', 'Rekorde'], ['neun-darter', 'Neun-Darter']]],
  ['Selbst spielen', [['darts-regeln', 'Darts-Regeln'], ['darts-tipps', 'Darts-Tipps: besser werden'], ['darts-spiele', 'Darts-Spiele'], ['darts-begriffe', 'Darts-Begriffe'], ['dartscheibe-aufhaengen', 'Dartscheibe aufhängen'], ['dart-ausruestung', 'Ausrüstung & Kaufberatung'], ['darts-fragen', 'Häufige Fragen']]],
  ['Über uns', [['ueber-uns', 'Über uns'], ['redaktion', 'Redaktion'], ['teilnahmebedingungen', 'Teilnahmebedingungen Tippspiel']]]
];

// Element mit passendem Start-Tag samt Inhalt entfernen (zählt verschachtelte gleiche Tags mit)
function dropEl(html, re) {
  let out = html, guard = 0;
  for (;;) {
    const m = re.exec(out); re.lastIndex = 0;
    if (!m || guard++ > 500) return out;
    const tag = m[1].toLowerCase(), start = m.index;
    const tr = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi'); tr.lastIndex = start;
    let depth = 0, end = out.length, t;
    while ((t = tr.exec(out))) { if (t[0].endsWith('/>')) continue; depth += t[1] ? -1 : 1; if (depth === 0) { end = t.index + t[0].length; break; } }
    out = out.slice(0, start) + out.slice(end);
  }
}

export function cleanForApp(h) {
  let a = h.indexOf('<section class="hero'); if (a < 0) a = h.indexOf('<main'); if (a < 0) a = h.indexOf('</nav>') + 6;
  const b = h.indexOf('<footer');
  let s = a >= 0 ? h.slice(a, b > a ? b : undefined) : '';
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<noscript[\s\S]*?<\/noscript>/gi, '');
  for (const re of [/<(nav)\b[^>]*>/i, /<(form)\b[^>]*>/i, /<(button)\b[^>]*>/i, /<(iframe)\b[^>]*>/i,
    /<(div|aside|section|p|span)\b[^>]*class="[^"]*\b(?:ub-av|share|share-l|promo|aff|ad-slot|app-box|pwa-|nl-box|tp-promo|crumb)[^"]*"[^>]*>/i])
    s = dropEl(s, re);
  s = s.replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '')
    .replace(/\s(?:style|onclick|data-[\w-]+|id|aria-[\w-]+|role|loading|decoding)="[^"]*"/gi, '')
    .replace(/<\/?(?:section|div|span)\b[^>]*>/gi, '')
    .replace(/href="\//g, 'href="https://dartsaktuell.com/')
    .replace(/\n{2,}/g, '\n').trim();
  return s;
}

export function appExport({ OUT, suggest }) {
  const groups = APP_PAGES.map(([name, list]) => ({
    name, pages: list.map(([id, title]) => {
      let f = path.join(OUT, id, 'index.html');
      if (!fs.existsSync(f)) f = path.join(OUT, id + '.html');
      if (!fs.existsSync(f)) return null;
      const html = cleanForApp(fs.readFileSync(f, 'utf8'));
      return html.length > 80 ? { id, title, url: `https://dartsaktuell.com/${id}/`, html } : null;
    }).filter(Boolean)
  })).filter(g => g.pages.length);
  const checkouts = {};
  for (let v = 170; v >= 2; v--) { const r = suggest(v); if (r) checkouts[v] = r.map(d => d.l); }
  fs.mkdirSync(path.join(OUT, 'app'), { recursive: true });
  const j = { v: 1, built: new Date().toISOString(), groups, checkouts };
  fs.writeFileSync(path.join(OUT, 'app', 'inhalte.json'), JSON.stringify(j));
  return { pages: groups.reduce((a, g) => a + g.pages.length, 0), bytes: JSON.stringify(j).length };
}
