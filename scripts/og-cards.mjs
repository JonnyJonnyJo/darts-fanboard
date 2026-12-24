// Eigene Vorschaubilder (1200×630) für Artikel- und Duell-Seiten – für Google Discover und geteilte Links.
// Läuft nach build.mjs: schreibt pro Seite eine kleine HTML-Karte nach _site/og/<name>.html,
// setzt og:image der Seite auf /og/<name>.png und legt die Liste og-list.txt an.
// Die PNGs rendert danach der Workflow mit Chrome (scripts/og-render.sh); fehlt ein Bild, wird das Standardbild kopiert.
// Aufruf: node scripts/og-cards.mjs
import fs from 'node:fs';
import path from 'node:path';
import { INTL } from './i18n.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, '_site');
const SITE = 'https://dartsaktuell.com';
const DEF = `${SITE}/img/og.png`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

// Bereiche: [Ordner unter _site, Kicker-Zeile]
const AREAS = [
  ['news', 'Darts aktuell · News'],
  ['darts-wm', 'Darts-WM 2027 · Duell'],
  ['en/news', 'Darts aktuell · News'],
  ['en/world-darts-championship', 'World Darts Championship 2027'],
  ['nl/nieuws', 'Darts aktuell · Nieuws'],
  ['nl/wk-darts', 'WK darts 2027'],
];

const card = (kicker, title, sub) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:"Inter","Helvetica Neue","Liberation Sans","DejaVu Sans",Arial,sans-serif;background:#0c1611;color:#fff;position:relative}
.arc{position:absolute;right:-220px;top:-220px;width:760px;height:760px;border-radius:50%;border:56px solid #1f9d55;opacity:.9}
.arc2{position:absolute;right:-90px;top:-90px;width:500px;height:500px;border-radius:50%;border:26px solid #f2c230;opacity:.85}
.wrap{position:absolute;left:70px;top:62px;right:500px;bottom:62px;display:flex;flex-direction:column}
.logo{font-weight:900;font-size:34px;letter-spacing:1px}.logo b{color:#2fc46c}
.k{margin-top:46px;font-size:26px;font-weight:700;color:#2fc46c;text-transform:uppercase;letter-spacing:2px}
h1{margin-top:16px;font-size:${title.length > 60 ? 46 : title.length > 36 ? 56 : 66}px;line-height:1.08;font-weight:900}
.s{margin-top:22px;font-size:28px;line-height:1.3;color:#c9d6cf}
.f{margin-top:auto;font-size:26px;font-weight:700;color:#f2c230;border-top:4px solid #f2c230;padding-top:14px;width:max-content}
</style></head><body><div class="arc"></div><div class="arc2"></div><div class="wrap">
<div class="logo">DARTS <b>AKTUELL</b></div><div class="k">${esc(kicker)}</div><h1>${esc(title)}</h1>${sub ? `<div class="s">${esc(sub)}</div>` : ''}<div class="f">dartsaktuell.com</div></div></body></html>`;

fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });
const list = [];
// Runde 4: auch die deutschen Hauptseiten (Ratgeber, WM-Seiten, Premier League, TV …) bekommen eine eigene Karte – nur indexierbare
const SKIP = new Set([...INTL, 'og', 'data', 'img', 'fonts', 'vendor', 'spieler', 'forum', 'klick', 'erinnerung-abmelden']);
const TOP = fs.readdirSync(OUT, { withFileTypes: true }).filter(d => d.isDirectory() && !SKIP.has(d.name)).map(d => d.name);
for (const [dir, kicker] of [...AREAS, ['', 'Darts aktuell', TOP]]) {
  const base = path.join(OUT, dir);
  if (!fs.existsSync(base)) continue;
  for (const name of (dir === '' ? TOP : fs.readdirSync(base))) {
    const f = path.join(base, name, 'index.html');
    if (!fs.existsSync(f)) continue;
    let html = fs.readFileSync(f, 'utf8');
    if (!html.includes(`content="${DEF}"`)) continue; // hat schon ein eigenes Bild
    if (dir === '' && /<meta name="robots" content="[^"]*noindex/.test(html)) continue;
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
    if (!h1) continue;
    const title = strip(h1).slice(0, 110);
    const subRaw = (html.match(/<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [])[1];
    const sub = subRaw ? strip(subRaw).slice(0, 120) : '';
    const key = (dir ? `${dir.replace(/\//g, '-')}-${name}` : `de-${name}`).slice(0, 120);
    fs.writeFileSync(path.join(OUT, 'og', `${key}.html`), card(kicker, title, sub));
    const img = `${SITE}/og/${key}.png`;
    html = html.split(`content="${DEF}"`).join(`content="${img}"`).split(`"image":"${DEF}"`).join(`"image":"${img}"`).split(`"image":["${DEF}"]`).join(`"image":["${img}"]`); // auch NewsArticle (Bild als Liste)
    fs.writeFileSync(f, html);
    list.push(key);
  }
}
fs.writeFileSync(path.join(ROOT, 'og-list.txt'), list.join('\n') + (list.length ? '\n' : ''));
console.log(`Vorschaubilder: ${list.length} Karten vorbereitet`);
