// Prüfung nach dem Build (node scripts/check-intl.mjs [_site]): kaputte interne Links, Links von ES/FR-Seiten in eine andere
// Sprachversion, hreflang wechselseitig, <html lang>/og:locale, Seitenzahl je Sprache und offene „TODO-ÜBERSETZEN“-Blöcke.
// Bekannte Altlasten (nicht von ES/FR): /darts-wm-turnierbaum/darts-wm-2027-turnierbaum.pdf entsteht erst im Workflow.
import fs from 'node:fs';
import path from 'node:path';
import { LANG_CODES, INTL, EXTRA } from './i18n.mjs';

const S = path.resolve(process.argv[2] || '_site');
const pages = new Map();
const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.html')) { const rel = '/' + path.relative(S, p).split(path.sep).join('/'); pages.set(rel.endsWith('/index.html') ? rel.slice(0, -10) : rel, fs.readFileSync(p, 'utf8')); } } };
walk(S);
const langOf = u => INTL.find(l => u.startsWith(`/${l}/`)) || 'de';
const exists = p => p.endsWith('/') ? fs.existsSync(path.join(S, p, 'index.html')) : fs.existsSync(path.join(S, p)) || fs.existsSync(path.join(S, p, 'index.html'));
const KNOWN = new Set(['/darts-wm-turnierbaum/darts-wm-2027-turnierbaum.pdf']);
const bad = new Map(), mix = new Map(), hl = [], lang = [];
const altsOf = h => Object.fromEntries([...h.split('</head>')[0].matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/dartsaktuell\.com([^"]+)">/g)].map(m => [m[1], m[2]]));
const OG = { es: 'es_ES', fr: 'fr_FR', en: 'en_GB', nl: 'nl_NL', de: 'de_DE', ...Object.fromEntries(Object.entries(EXTRA).filter(([, L]) => L).map(([c, L]) => [c, L.og])) };
for (const [u, h] of pages) {
  const L = langOf(u), body = h.split('<body').slice(1).join('<body');
  for (const m of body.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    let href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('https://dartsaktuell.com/')) href = href.slice(24);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const p = decodeURIComponent(href.split(/[?#]/)[0]);
    if (!exists(p) && !KNOWN.has(p)) { if (!bad.has(p)) bad.set(p, []); bad.get(p).push(u); }
  }
  if (L !== 'de' && L !== 'en' && L !== 'nl') {
    const noSw = body.replace(/<div class="langsw">[\s\S]*?<\/script><\/div>/, '');
    for (const m of noSw.matchAll(/<a\b[^>]*href="\/([a-z]{2})\/[^"]*"/g)) if (INTL.includes(m[1]) && m[1] !== L) { if (!mix.has(u)) mix.set(u, 0); mix.set(u, mix.get(u) + 1); }
    if (!/http-equiv="refresh"/.test(h)) {
      const hlang = (h.match(/<html lang="([a-z]+)/) || [])[1];
      if (hlang !== L) lang.push(`${u}: <html lang="${hlang}">`);
      if (h.includes('property="og:locale"') && !h.includes(`property="og:locale" content="${OG[L]}"`)) lang.push(`${u}: og:locale`);
    }
  }
  const a = altsOf(h); if (!Object.keys(a).length) continue;
  if (a[L] !== u) hl.push(`${u}: eigene Sprache ${L} fehlt/falsch`);
  for (const [l, t] of Object.entries(a)) { if (l === 'x-default') continue;
    if (!pages.has(t)) { hl.push(`${u}: Ziel fehlt ${l} ${t}`); continue; }
    if (JSON.stringify(altsOf(pages.get(t))) !== JSON.stringify(a)) hl.push(`${u}: nicht wechselseitig mit ${t}`); }
}
const cnt = Object.fromEntries(LANG_CODES.map(l => [l, [...pages.keys()].filter(u => langOf(u) === l).length]));
console.log('Seiten je Sprache:', cnt);
console.log(`Kaputte interne Links: ${bad.size}`); for (const [p, us] of [...bad].slice(0, 30)) console.log(`  ${p}  ← ${us.slice(0, 3).join(', ')}${us.length > 3 ? ` (+${us.length - 3})` : ''}`);
console.log(`Zusatzsprachen-Seiten mit Links in eine andere Sprachversion: ${mix.size}`); for (const [u, n] of [...mix].slice(0, 15)) console.log(`  ${u} (${n})`);
console.log(`hreflang-Probleme: ${hl.length}`); hl.slice(0, 20).forEach(x => console.log('  ' + x));
console.log(`lang/og:locale-Probleme: ${lang.length}`); lang.slice(0, 20).forEach(x => console.log('  ' + x));
for (const c of Object.keys(EXTRA)) { const f = path.join(path.dirname(new URL(import.meta.url).pathname), 'lang', c + '.mjs'); if (fs.existsSync(f)) console.log(`scripts/lang/${c}.mjs: ${(fs.readFileSync(f, 'utf8').match(/TODO-ÜBERSETZEN/g) || []).length} Blöcke noch mit TODO-ÜBERSETZEN`); }
process.exitCode = bad.size || mix.size || hl.length || lang.length ? 1 : 0;
