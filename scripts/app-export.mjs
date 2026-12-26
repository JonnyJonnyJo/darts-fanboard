/* Inhalte für die dartsaktuell-App (25.12.2026)
   Schreibt _site/app/inhalte.json: die Text-Seiten der Website (WM, Turniere, Ratgeber, Über uns …) als bereinigtes HTML,
   dazu die Checkout-Tabelle. Die App (Repo MarvinRem/dartsaktuell-app) lädt die Datei und zeigt die Seiten nativ an –
   so ist die App immer auf dem Stand der Website, ohne neues App-Update. */
import fs from 'node:fs';
import path from 'node:path';
import { BIO } from './evergreen.mjs';

export const APP_PAGES = [
  ['WM 2027', [['darts-wm', 'WM 2027: Überblick'], ['darts-wm-auslosung', 'Auslosung'], ['darts-wm-deutsche-spieler', 'Deutsche bei der WM'], ['darts-wm-turnierbaum', 'Turnierbaum: die vier Viertel'], ['darts-wm-3-runde', '3. Runde'], ['darts-wm-achtelfinale', 'Achtelfinale'], ['darts-wm-viertelfinale', 'Viertelfinale'], ['darts-wm-halbfinale', 'Halbfinale'], ['darts-wm-finale', 'Finale'], ['darts-wm-preisgeld', 'WM-Preisgeld'], ['darts-wm-2027', 'WM 2027: Bilanz'], ['darts-heute-im-tv', 'Heute im TV']]],
  ['Heute', [['darts-heute', 'Darts heute'], ['darts-spielplan-heute', 'Spielplan heute & morgen'], ['darts-ergebnisse-heute', 'Ergebnisse heute'], ['darts-ergebnisse-gestern', 'Ergebnisse gestern']]],
  ['Turniere', [['darts-turniere', 'Turnierkalender'], ['premier-league-darts', 'Premier League 2027'], ['darts-in-deutschland', 'Darts in Deutschland'], ['darts-im-tv', 'Darts im TV'], ['darts-weltmeister', 'Weltmeister'], ['darts-preisgeld', 'Preisgeld'], ['darts-rekorde', 'Rekorde'], ['neun-darter', 'Neun-Darter'], ['darts-adventskalender', 'Darts-Adventskalender']]],
  ['Selbst spielen', [['darts-regeln', 'Darts-Regeln'], ['darts-tipps', 'Darts-Tipps: besser werden'], ['darts-spiele', 'Darts-Spiele'], ['darts-begriffe', 'Darts-Begriffe'], ['dartscheibe-aufhaengen', 'Dartscheibe aufhängen'], ['darts-fragen', 'Häufige Fragen']]],
  ['Kaufberatung', [['dart-ausruestung', 'Ausrüstung & Kaufberatung'], ['dartscheibe-kaufen', 'Dartscheibe kaufen'], ['elektronische-dartscheibe', 'Elektronische Dartscheibe'], ['dartpfeile-fuer-anfaenger', 'Dartpfeile für Anfänger'], ['dartmatte', 'Dartmatte'], ['dart-beleuchtung', 'Beleuchtung & Surround']]],
  ['Tippspiel', [['darts-tippspiel-kostenlos', 'Tippspiel: so funktioniert’s']]],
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

// Spiel-Listen der Tagesseiten (ol.lt-list) als Tabelle: Uhrzeit/Runde als Zwischenzeile, je Spiel „A  3:1  B“ (Sieger fett)
function matchTables(s) {
  return s.replace(/<ol class="lt-list[^"]*">([\s\S]*?)<\/ol>/g, (_, inner) => {
    const rows = [];
    const re = /<li class="lt-(sess|m)([^"]*)"[^>]*>([\s\S]*?)<\/li>/g; let m;
    while ((m = re.exec(inner))) {
      const txt = x => x.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<(?!\/?a\b)[^>]+>/g, '').trim();
      if (m[1] === 'sess') { rows.push(`<tr><th colspan="3">${txt(m[3].replace(/<\/time>/, '</time> · '))}</th></tr>`); continue; }
      const st = m[2].trim().split(/\s+/)[0];
      const pl = [...m[3].matchAll(/<div class="lt-pl( win)?">([\s\S]*?)<\/div>/g)].map(x => ({ w: !!x[1], n: txt((x[2].match(/<(?:span|button)[^>]*class="lt-n[^"]*"[^>]*>([\s\S]*?)<\/(?:span|button)>/) || [, ''])[1]), s: txt((x[2].match(/<b class="lt-s">([\s\S]*?)<\/b>/) || [, '–'])[1]) }));
      if (pl.length < 2) continue;
      const b = p => p.w ? `<b>${p.n}</b>` : p.n;
      const sc = pl[0].s === '–' && pl[1].s === '–' ? '–' : `${pl[0].s}:${pl[1].s}`;
      rows.push(`<tr><td>${b(pl[0])}</td><td>${st === 'live' ? 'live ' : ''}${sc}</td><td>${b(pl[1])}</td></tr>`);
    }
    return rows.length ? `<table>${rows.join('')}</table>` : '';
  });
}

export function cleanForApp(h) {
  h = matchTables(h)
    // Viertel-Karten im Turnierbaum: Überschrift + Text statt eines großen Links (die Unterseiten sind nicht in der App)
    .replace(/<a class="bp-q[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (_, x) => `<h3>${(x.match(/<span class="bp-qn">([\s\S]*?)<\/span>/) || [, ''])[1]}</h3><p>${x.replace(/<span class="bp-qn">[\s\S]*?<\/span>/, '').replace(/<span class="bp-go">[\s\S]*?<\/span>/, '').replace(/(Zum \d\. Viertel|Zu Halbfinale &(amp;)? Finale) →/, '').replace(/<\/span>\s*<span/g, '</span><br><span')}</p>`)
    .replace(/<span class="adv-n">(\d+)<\/span>/g, '$1. ')
    .replace(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>/gi, '<h3>$1</h3>').replace(/<\/details>/gi, '')
    .replace(/<dl\b[^>]*>/gi, '<table>').replace(/<\/dl>/gi, '</table>')
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, '<tr><th>$1</th><td>$2</td></tr>');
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
    .replace(/<a\b[^>]*href="#[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '') // Sprungmarken (Inhaltsverzeichnis) gehen in der App nicht
    .replace(/<a\b[^>]*href="[^"]*\.pdf"[^>]*>[\s\S]*?<\/a>/gi, '').replace(/<a\b[^>]*>\s*Druckansicht\s*<\/a>/gi, '')
    .replace(/<\/a>\s*<a\b/g, '</a> · <a') // Link-Reihen lesbar trennen
    .replace(/href="\//g, 'href="https://dartsaktuell.com/')
    .replace(/<(p|li|td|h2|h3)\b[^>]*>\s*<\/\1>/g, '')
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
  // Steckbriefe der Spielerseiten (/spieler/<slug>/) für das Spielerprofil der App
  const bios = {};
  for (const [slug, b] of Object.entries(BIO)) bios[slug] = { born: b.bornTxt, place: b.place || null, nick: b.nick || null, home: b.home || null, since: b.since || null, walk: b.walk || null, txt: b.txt, best: b.best, wiki: b.wiki };
  fs.writeFileSync(path.join(OUT, 'app', 'spieler.json'), JSON.stringify({ v: 1, built: j.built, bios }));
  return { pages: groups.reduce((a, g) => a + g.pages.length, 0), bytes: JSON.stringify(j).length };
}
