/* Inhalte für die dartsaktuell-App (25.12.2026)
   Schreibt _site/app/inhalte.json: die Text-Seiten der Website (WM, Turniere, Ratgeber, Über uns …) als bereinigtes HTML,
   dazu die Checkout-Tabelle. Die App (Repo MarvinRem/dartsaktuell-app) lädt die Datei und zeigt die Seiten nativ an –
   so ist die App immer auf dem Stand der Website, ohne neues App-Update. */
import fs from 'node:fs';
import path from 'node:path';
import { BIO } from './evergreen.mjs';
import { CNAME } from './v2.mjs';

export const APP_PAGES = [
  ['WM 2027', [['darts-wm', 'WM 2027: Überblick'], ['darts-wm-auslosung', 'Auslosung'], ['darts-wm-deutsche-spieler', 'Deutsche bei der WM'], ['darts-wm-turnierbaum', 'Turnierbaum: die vier Viertel'], ['darts-wm-3-runde', '3. Runde'], ['darts-wm-achtelfinale', 'Achtelfinale'], ['darts-wm-viertelfinale', 'Viertelfinale'], ['darts-wm-halbfinale', 'Halbfinale'], ['darts-wm-finale', 'Finale'], ['darts-wm-preisgeld', 'WM-Preisgeld'], ['darts-wm-2027', 'WM 2027: Bilanz'], ['darts-heute-im-tv', 'Heute im TV']]],
  ['Heute', [['darts-heute', 'Darts heute'], ['darts-spielplan-heute', 'Spielplan heute & morgen'], ['darts-ergebnisse-heute', 'Ergebnisse heute'], ['darts-ergebnisse-gestern', 'Ergebnisse gestern']]],
  ['Turniere', [['darts-turniere', 'Turnierkalender'], ['premier-league-darts', 'Premier League 2027'], ['darts-in-deutschland', 'Darts in Deutschland'], ['darts-im-tv', 'Darts im TV'], ['darts-weltmeister', 'Weltmeister'], ['darts-preisgeld', 'Preisgeld'], ['darts-rekorde', 'Rekorde'], ['neun-darter', 'Neun-Darter'], ['darts-adventskalender', 'Darts-Adventskalender']]],
  ['Selbst spielen', [['darts-kurs-info', 'Darts-Kurs: Ablauf, Stufen & FAQ'], ['darts-regeln', 'Darts-Regeln'], ['darts-tipps', 'Darts-Tipps: besser werden'], ['darts-spiele', 'Darts-Spiele'], ['darts-begriffe', 'Darts-Begriffe'], ['dartscheibe-aufhaengen', 'Dartscheibe aufhängen'], ['darts-fragen', 'Häufige Fragen']]],
  ['Kaufberatung', [['dart-ausruestung', 'Ausrüstung & Kaufberatung'], ['dartscheibe-kaufen', 'Dartscheibe kaufen'], ['elektronische-dartscheibe', 'Elektronische Dartscheibe'], ['dartpfeile-fuer-anfaenger', 'Dartpfeile für Anfänger'], ['dartmatte', 'Dartmatte'], ['dart-beleuchtung', 'Beleuchtung & Surround']]],
  ['Tippspiel', [['darts-tippspiel-kostenlos', 'Tippspiel: so funktioniert’s'], ['darts-tippspiel-regeln', 'Tippspiel: Regeln, Punkte & FAQ']]],
  ['Über uns', [['ueber-uns', 'Über uns'], ['redaktion', 'Redaktion'], ['teilnahmebedingungen', 'Teilnahmebedingungen Tippspiel']]]
];

// Seiten aus einem Teil einer Website-Seite: /darts-tippspiel/ ist in der App das native Tippspiel, die Erklärungen darunter
// (Tipprunden, Punkte, Termine, FAQ) gibt es als eigene Seite, ebenso beim Darts-Kurs (Ablauf, 5 Stufen, FAQ). Die FAQ „als App?“ (Antwort: nur im Browser) passt in der App nicht.
const PARTS = {
  'darts-kurs-info': { src: 'darts-kurs', from: '<h2>So funktioniert der Darts-Kurs', cut: h => h },
  'darts-tippspiel-regeln': { src: 'darts-tippspiel', from: '<h2>Eigene Tipprunde', cut: h => h.replace(/<div class="det"><h3>Gibt es das Tippspiel als App\?[\s\S]*?<\/div><\/div>/, '') }
};

// Website-Fassung des WM-Spielplans: die Runden-Übersicht füllt app.js erst im Browser (const PH), der Turnierkalender
// kommt per JS aus der Datenbank – in der App: Runden als Tabelle, Kalender als Link auf die Seite Turnierkalender.
function phasesTable() {
  try {
    const js = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
    const m = js.match(/const two='([^']*)';\s*const PH=(\[[\s\S]*?\]);/);
    if (!m) return '';
    const PH = new Function('two', `return ${m[2]}`)(m[1]);
    return `<table><thead><tr><th>Runde</th><th>Modus</th><th>Termine</th></tr></thead><tbody>${PH.map(p => `<tr><td><b>${p.n}</b><br><small>${p.sp}</small></td><td>${p.bo}</td><td>${p.d.map(x => `${x[0]}: ${x[1]}`).join('<br>')}</td></tr>`).join('')}</tbody></table>`;
  } catch { return ''; }
}
const PREP = {
  'darts-wm-spielplan': h => h.replace(/<div class="phases" id="phases"><\/div>/, phasesTable())
    .replace(/<section class="band" id="turniere">[\s\S]*?<\/section>/, '<section class="band"><h2>Turnierkalender</h2><p>Die nächsten großen PDC-Turniere und wer 2026 die Titel geholt hat: <a href="/darts-turniere/">zum Turnierkalender</a>.</p></section>')
};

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

// Flaggen (SVG mit <title>Land</title>) als Emoji wie in der App (lib/core/darts.dart flagEmoji); unbekannte Länder als Text
const NAME2C = Object.fromEntries(Object.entries(CNAME.de).map(([c, n]) => [n, c]));
const ISO = { arg: 'AR', aus: 'AU', aut: 'AT', bel: 'BE', can: 'CA', chn: 'CN', cze: 'CZ', esp: 'ES', fra: 'FR', ger: 'DE', hkg: 'HK', hun: 'HU', ind: 'IN', irl: 'IE', jpn: 'JP', ken: 'KE', lat: 'LV', ltu: 'LT', mac: 'MO', ned: 'NL', nzl: 'NZ', phi: 'PH', pol: 'PL', por: 'PT', rsa: 'ZA', slo: 'SI', sui: 'CH', swe: 'SE', tur: 'TR', usa: 'US', den: 'DK', nor: 'NO', fin: 'FI', ita: 'IT', gib: 'GI', bra: 'BR', kor: 'KR', tha: 'TH', sgp: 'SG', bhr: 'BH', uae: 'AE', ksa: 'SA', mas: 'MY', ukr: 'UA', rou: 'RO', cro: 'HR', srb: 'RS', gre: 'GR', nir: 'GB' };
const SUB = { eng: 'gbeng', sco: 'gbsct', wal: 'gbwls' };
function flagEmoji(name) {
  const c = NAME2C[name];
  if (SUB[c]) return '\u{1F3F4}' + [...SUB[c]].map(ch => String.fromCodePoint(0xE0000 + ch.charCodeAt(0))).join('') + '\u{E007F}';
  if (ISO[c]) return [...ISO[c]].map(ch => String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65)).join('');
  return name ? `(${name})` : '';
}
const flags = s => s.replace(/<svg\b[^>]*\bclass="fl[^"]*"[^>]*>[\s\S]*?<\/svg>/g, m => { const t = (m.match(/<title>([^<]*)<\/title>/) || [, ''])[1].trim(); const e = flagEmoji(t); return e ? e + '\u00a0' : ''; });

// Spiel-Listen (ol.lt-list) als Tabelle: Uhrzeit/Runde als Zwischenzeile, je Spiel „A  3:1  B“ (Sieger fett).
// Hat ein Spiel eine eigene Seite (Vorschau/Bericht), ist das Ergebnis bzw. „Vorschau“ in der Mitte der Link dorthin.
function matchTables(s) {
  return s.replace(/<ol class="lt-list[^"]*">([\s\S]*?)<\/ol>/g, (_, inner) => {
    const rows = []; let last = '';
    const re = /<li class="lt-(sess|m)([^"]*)"[^>]*>([\s\S]*?)<\/li>/g; let m;
    const txt = x => x.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<(?!\/?a\b)[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const head = t => { if (t && t !== last) rows.push(`<tr><th colspan="3">${t}</th></tr>`); last = t; };
    while ((m = re.exec(inner))) {
      if (m[1] === 'sess') { head(txt(m[3].replace(/<\/time>/, '</time> · '))); continue; }
      const st = m[2].trim().split(/\s+/)[0];
      const top = (m[3].match(/<div class="lt-top[^"]*">([\s\S]*?)<\/div>/) || [, ''])[1];
      const top2 = top.replace(/<a\b[\s\S]*?<\/a>/g, '');
      const link = (top.match(/<a\b[^>]*href="([^"]+)"/) || [, ''])[1];
      if (top) {
        const when = txt((top2.match(/<b>([\s\S]*?)<\/b>/) || [, ''])[1]);
        const rnd = txt(top2.replace(/<b>[\s\S]*?<\/b>/, '').replace(/<(?:span|i|em)\b[^>]*class="[^"]*(?:badge|lt-b)[^"]*"[\s\S]*?<\/(?:span|i|em)>/g, '')).replace(/^[\s·]+|[\s·]+$/g, '');
        head([when, rnd].filter(Boolean).join(' · '));
      }
      const pl = [...m[3].matchAll(/<div class="lt-pl([^"]*)">([\s\S]*?)<\/div>/g)].map(x => ({ w: /\bwin\b/.test(x[1]), n: txt((x[2].match(/<(?:span|button)[^>]*class="lt-n[^"]*"[^>]*>([\s\S]*?)<\/(?:span|button)>/) || [, ''])[1]), s: txt((x[2].match(/<b class="lt-s">([\s\S]*?)<\/b>/) || [, '–'])[1]) }));
      if (pl.length < 2) continue;
      const b = p => p.w ? `<b>${p.n}</b>` : p.n;
      const sc = pl[0].s === '–' && pl[1].s === '–' ? '–' : `${pl[0].s}:${pl[1].s}`;
      const mid = link ? `<a href="${link}">${sc === '–' ? 'Vorschau' : sc}</a>` : sc;
      rows.push(`<tr><td>${b(pl[0])}</td><td>${st === 'live' ? 'live ' : ''}${mid}</td><td>${b(pl[1])}</td></tr>`);
    }
    return rows.length ? `<table class="games">${rows.join('')}</table>` : '';
  });
}

export function cleanForApp(h) {
  h = matchTables(flags(h).replace(/<small class="bp-seed">(\d+)<\/small>/g, '($1)').replace(/&amp;#39;/g, '&#39;'))
    // Viertel-Karten im Turnierbaum: Überschrift + Text + Link zur Viertel-Seite (steht in /app/seiten.json)
    .replace(/<a class="bp-q[^"]*" href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, x) => `<h3><a href="${u}">${(x.match(/<span class="bp-qn">([\s\S]*?)<\/span>/) || [, ''])[1]}</a></h3><p>${x.replace(/<span class="bp-qn">[\s\S]*?<\/span>/, '').replace(/<span class="bp-go">[\s\S]*?<\/span>/, '').replace(/<\/span>\s*<span/g, '</span><br><span')}</p><p><a href="${u}">${(x.match(/<span class="bp-go">([\s\S]*?)<\/span>/) || [, 'Öffnen →'])[1]}</a></p>`)
    // Kacheln (WM-Überblick) als Liste: Titel als Link, Beschreibung darunter
    .replace(/<div class="tiles[^"]*">([\s\S]*?)<\/div>/g, (_, x) => `<ul class="tiles">${x.replace(/<a class="tile" href="([^"]*)"[^>]*>\s*<b>([\s\S]*?)<\/b>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<\/a>/g, '<li><a href="$1"><b>$2</b></a><br>$3</li>')}</ul>`)
    // Link-Reihen (Runden-Navigation, „Darts heute“): eigener Absatz, die aktuelle Seite (a.on bzw. span) fett statt Link
    .replace(/<div class="(?:wm-days|dh-links|bp-tabs)[^"]*"[^>]*>([\s\S]*?)<\/div>/g, (_, x) => `<p class="links">${x.replace(/<a\b[^>]*class="on"[^>]*>([\s\S]*?)<\/a>/g, '<b>$1</b>').replace(/<span>([\s\S]*?)<\/span>/g, '<b>$1</b>').replace(/(<\/(?:a|b)>)\s*(?=<(?:a|b)\b)/g, '$1 · ')}</p>`)
    .replace(/<div class="bp-facts">([\s\S]*?)<\/div>/g, (_, x) => x.replace(/<span>([\s\S]*?)<\/span>/g, '<p>$1</p>'))
    .replace(/<\/span>(?=<(?:span|b)\b)/g, '</span> ').replace(/<\/div>/g, '</div>\n')
    .replace(/<b class="tt-grp">[\s\S]*?<\/b>/g, '') // Gruppen-Titel des Inhaltsverzeichnisses (die Sprungmarken fallen weg)
    .replace(/<span class="dn">(\d+)<\/span>/g, '$1. ').replace(/<span class="seed">([^<]*)<\/span>\s*/g, '$1 ')
    .replace(/<span class="adv-n">(\d+)<\/span>/g, '$1. ')
    .replace(/<div class="mt-head">([\s\S]*?)<\/div>\s*<div class="mt-s">([\s\S]*?)<\/div>([\s\S]*?)<\/div>\s*<\/div>/g, (_, a, sc, b) => `<h3>${a.replace(/<div[^>]*>/g, '')} \u2009${sc}\u2009 ${b.replace(/<div[^>]*>/g, '').replace(/<\/div>/g, '')}</h3>`)
    .replace(/<b>([^<]*)<\/b>\s*<small>/g, '<b>$1</b><br><small>')
    // Aufklappbare Blöcke (FAQ, Auslosung, Adventskalender): bleiben aufklappbar (<div class="det">: Frage als h3, Antwort darunter).
    // Ältere App-Versionen zeigen dasselbe einfach offen an.
    .replace(/<details\b([^>]*)>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>/gi, (_, at, sm) => `<x-det${/(?:^|\s)open(?=[\s=]|$)/.test(at.replace(/\s[\w-]+="[^"]*"/g, '')) ? ' open' : ''}><h3>${sm.replace(/<\/b>\s*<span>/g, '</b> · <span>')}</h3><x-detb>`)
    .replace(/<\/details>/gi, '</x-detb></x-det>')
    .replace(/<dl\b[^>]*>/gi, '<table>').replace(/<\/dl>/gi, '</table>')
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, '<tr><th>$1</th><td>$2</td></tr>');
  let a = h.indexOf('<section class="hero'); if (a < 0) a = h.indexOf('<main'); if (a < 0) a = h.indexOf('</nav>') + 6;
  const b = h.indexOf('<footer');
  let s = a >= 0 ? h.slice(a, b > a ? b : undefined) : '';
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<noscript[\s\S]*?<\/noscript>/gi, '');
  s = dropEl(s, /<(div|section|p|span|ol|ul|li|a|table|aside)\b[^>]*\shidden(?=[\s>=])[^>]*>/i); // auf der Website versteckt (z. B. JS-Bereiche)
  for (const re of [/<(nav)\b[^>]*>/i, /<(form)\b[^>]*>/i, /<(button)\b[^>]*>/i, /<(iframe)\b[^>]*>/i, /<(select|textarea|label)\b[^>]*>/i,
    /<(div|aside|section|p|span)\b[^>]*class="[^"]*\b(?:ub-av|share|share-l|promo|aff|ad-slot|app-box|pwa-|nl-box|nlbox|tp-promo|crumb)[^"]*"[^>]*>/i])
    s = dropEl(s, re);
  s = s.replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<(?:img|input)\b[^>]*>/gi, '').replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '')
    .replace(/\s(?:style|onclick|data-[\w-]+|id|aria-[\w-]+|role|loading|decoding|target|rel)="[^"]*"/gi, '').replace(/(<a\b[^>]*?)\sdownload(?=[\s>])/gi, '$1')
    .replace(/<\/?(?:section|div|span)\b[^>]*>/gi, '')
    .replace(/<a\b[^>]*href="#[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '') // Sprungmarken (Inhaltsverzeichnis) gehen in der App nicht
    .replace(/<a\b[^>]*>\s*Druckansicht\s*<\/a>/gi, '')
    .replace(/<\/a>\s*<a\b/g, '</a> · <a') // Link-Reihen lesbar trennen
    .replace(/<b>([^<]*[^\s<])<\/b>(?=[A-ZÄÖÜ„])/g, '<b>$1</b> ') // „<b>Titel</b>Text“ (Schritte-Listen)
    .replace(/href="\//g, 'href="https://dartsaktuell.com/')
    .replace(/<x-det( open)?>/g, (_, o) => `<div class="det${o ? ' open' : ''}">`).replace(/<x-detb>/g, '<div class="det-b">').replace(/<\/x-detb>|<\/x-det>/g, '</div>');
  s = s.replace(/<table\b[^>]*>(?:(?!<\/table>)[\s\S])*<\/table>/g, t => /<td\b/.test(t) ? t : '');
  for (let i = 0; i < 3; i++) s = s.replace(/<(p|li|td|h2|h3|ul|ol)\b[^>]*>(?:\s|·|&nbsp;)*<\/\1>/g, '').replace(/<p class="links">\s*(?:<b>[^<]*<\/b>\s*)?<\/p>/g, '');
  return s.replace(/\n{2,}/g, '\n').trim();
}

export function appExport({ OUT, suggest }) {
  const groups = APP_PAGES.map(([name, list]) => ({
    name, pages: list.map(([id, title]) => {
      const part = PARTS[id];
      let f = path.join(OUT, part ? part.src : id, 'index.html');
      if (!fs.existsSync(f)) f = path.join(OUT, id + '.html');
      if (!fs.existsSync(f)) return null;
      let html = cleanForApp(fs.readFileSync(f, 'utf8'));
      if (part) { const i = html.indexOf(part.from); html = i < 0 ? '' : part.cut(html.slice(i)); }
      return html.length > 80 ? { id, title, url: `https://dartsaktuell.com/${part ? part.src : id}${f.endsWith('index.html') ? '/' : '.html'}`, html } : null;
    }).filter(Boolean)
  })).filter(g => g.pages.length);
  const checkouts = {};
  for (let v = 170; v >= 2; v--) { const r = suggest(v); if (r) checkouts[v] = r.map(d => d.l); }
  fs.mkdirSync(path.join(OUT, 'app'), { recursive: true });
  const j = { v: 1, built: new Date().toISOString(), groups, checkouts };
  fs.writeFileSync(path.join(OUT, 'app', 'inhalte.json'), JSON.stringify(j));
  // Weitere Seiten, die von den Menü-Seiten aus verlinkt sind (Viertel des Turnierbaums, Spiel-Vorschauen/-Berichte, Impressum,
  // Datenschutz): _site/app/seiten.json, lädt die App erst beim Tippen auf so einen Link.
  const extra = [];
  const addExtra = (id, f) => {
    if (!fs.existsSync(f)) return;
    const raw = (PREP[id] || (x => x))(fs.readFileSync(f, 'utf8'));
    const html = cleanForApp(raw);
    const h1 = (raw.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [, ''])[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const t = h1 || (raw.match(/<title>([^<|]*)/) || [, id])[1].trim();
    if (html.length > 80) extra.push({ id, title: t.replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, '\'').replace(/&quot;/g, '"'), url: `https://dartsaktuell.com/${id}${f.endsWith('index.html') ? '/' : '.html'}`, html });
  };
  for (const q of ['viertel-1', 'viertel-2', 'viertel-3', 'viertel-4', 'halbfinale-finale']) addExtra(`darts-wm-turnierbaum/${q}`, path.join(OUT, 'darts-wm-turnierbaum', q, 'index.html'));
  for (const id of ['impressum', 'datenschutz']) addExtra(id, path.join(OUT, id + '.html'));
  // Website-Fassung der Seiten, die die App nativ zeigt (für „auf der Website ansehen“ ohne Browser)
  for (const id of ['darts-wm-spielplan', 'darts-wm-ergebnisse', 'pdc-weltrangliste']) addExtra(id, path.join(OUT, id, 'index.html'));
  const mdir = path.join(OUT, 'darts-wm');
  if (fs.existsSync(mdir)) for (const d of fs.readdirSync(mdir).sort()) if (d.includes('-vs-')) addExtra(`darts-wm/${d}`, path.join(mdir, d, 'index.html'));
  fs.writeFileSync(path.join(OUT, 'app', 'seiten.json'), JSON.stringify({ v: 1, built: j.built, pages: extra }));
  // Steckbriefe der Spielerseiten (/spieler/<slug>/) für das Spielerprofil der App
  const bios = {};
  for (const [slug, b] of Object.entries(BIO)) bios[slug] = { born: b.bornTxt, place: b.place || null, nick: b.nick || null, home: b.home || null, since: b.since || null, walk: b.walk || null, txt: b.txt, best: b.best, wiki: b.wiki };
  fs.writeFileSync(path.join(OUT, 'app', 'spieler.json'), JSON.stringify({ v: 1, built: j.built, bios }));
  return { pages: groups.reduce((a, g) => a + g.pages.length, 0), bytes: JSON.stringify(j).length, extra: extra.length };
}
