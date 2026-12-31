// Baut die fertige Webseite in den Ordner _site/:
//  - kopiert die statischen Dateien
//  - holt News, Termine und WM-Paarungen aus Supabase (öffentlicher Lesezugriff, anon-Key aus config.js)
//    und schreibt sie fest ins HTML, damit Google sie ohne JavaScript lesen kann
//  - erzeugt Unterseiten (News-Artikel, Spielplan, Tippspiel, Punkte-Rechner, Checkout-Rechner), sitemap.xml und robots.txt
// Aufruf: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, '_site');
const SITE = 'https://dartsaktuell.com';
const TZ = 'Europe/Berlin';
const { LANGS, PATHS, applyPairs, LANG_CODES, INTL, BASES, EXTRA, injectLangs } = await import('./i18n.mjs');
// Texte aus scripts/lang/<code>.mjs → build (nur ES/FR; EN/NL stehen weiter direkt hier im Code)
const BX = c => (EXTRA[c] && EXTRA[c].build) || {};
// Sprachversionen derselben Seite (deutsche Adresse → alle Sprachen), für hreflang und den Sprachumschalter
const ALT = {};
const altOf = f => Object.fromEntries(LANG_CODES.map(l => [l, f(l)]).filter(([, u]) => u));
for (const de of Object.keys(PATHS.en)) ALT[de] = altOf(l => l === 'de' ? de : PATHS[l] && PATHS[l][de]);
const altLinks = de => ALT[de] ? LANG_CODES.filter(l => ALT[de][l]).map(l => `<link rel="alternate" hreflang="${l}" href="https://dartsaktuell.com${ALT[de][l]}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="https://dartsaktuell.com${de}">` : '';
// Sprachumschalter: Desktop = Leiste mit allen Kürzeln, Handy = Knopf mit aktuellem Kürzel und Ausklapp-Liste (CSS .lsw, Skript LSW_JS)
const LNAME = { de: 'Deutsch', en: 'English', nl: 'Nederlands', ...Object.fromEntries(Object.entries(EXTRA).filter(([, L]) => L).map(([c, L]) => [c, L.name])) };
const LSW_LABEL = { de: 'Sprache', en: 'Language', nl: 'Taal', ...Object.fromEntries(Object.entries(EXTRA).filter(([, L]) => L).map(([c, L]) => [c, (L.t && L.t.lang) || 'Language'])) };
const langSwitch = (de, cur) => { const A = ALT[de] || ALT['/'];
  const items = LANG_CODES.filter(l => A[l]).map(l => l === cur ? `<li><b aria-current="true" lang="${l}"><abbr>${l.toUpperCase()}</abbr><span>${LNAME[l]}</span></b></li>` : `<li><a href="${A[l]}" hreflang="${l}" lang="${l}"><abbr>${l.toUpperCase()}</abbr><span>${LNAME[l]}</span></a></li>`).join('');
  return `<button type="button" class="lsw-b" aria-expanded="false" aria-controls="lswL" aria-label="${LSW_LABEL[cur]}: ${LNAME[cur]}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9M12 3c-2.5 2.6-3.7 5.6-3.7 9s1.2 6.4 3.7 9"/></svg>${cur.toUpperCase()}</button><ul class="lsw-l" id="lswL" aria-label="${LSW_LABEL[cur]}">${items}</ul>${LSW_JS}`; };
const LSW_JS = `<script>(function(){var b=document.querySelector('.lsw-b');if(!b)return;var w=b.parentNode,l=w.querySelector('.lsw-l');function s(o){w.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}b.addEventListener('click',function(e){e.stopPropagation();var o=!w.classList.contains('open');s(o);if(o){var f=l.querySelector('a');if(f&&e.detail===0)f.focus()}});document.addEventListener('click',function(e){if(!w.contains(e.target))s(false)});w.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('open')){s(false);b.focus()}else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&w.classList.contains('open')){var a=[].slice.call(l.querySelectorAll('a')),i=a.indexOf(document.activeElement);e.preventDefault();i=e.key==='ArrowDown'?(i+1)%a.length:(i<=0?a.length-1:i-1);a[i].focus()}});w.addEventListener('focusout',function(e){if(!w.contains(e.relatedTarget))s(false)})})()</script>`;
const CO_BASE = BASES.co;
const PL_BASE = BASES.pl;
for (let v = 2; v <= 170; v++) ALT[`${CO_BASE.de}${v}/`] = altOf(l => CO_BASE[l] && `${CO_BASE[l]}${v}/`);
const PAGERS = {};
// Browser-Skripte bekommen beim Lesen die ES/FR-Texte eingesetzt (Marker /*+LANG:…*/, Texte aus scripts/lang/<code>.mjs → client)
const rd = f => { const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); return f.endsWith('.js') ? injectLangs(t) : t; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
const write = (rel, content) => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, rel.endsWith('.html') ? localize(content) : content); };

/* ---------- Daten laden ---------- */
const cfg = rd('config.js');
const URL_ = (cfg.match(/supabaseUrl:\s*'([^']+)'/) || [])[1];
const KEY = (cfg.match(/supabaseAnonKey:\s*'([^']+)'/) || [])[1];
async function rest(q) {
  const r = await fetch(`${URL_}/rest/v1/${q}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
  if (!r.ok) throw new Error(`${q}: HTTP ${r.status}`);
  return r.json();
}
const whenOf = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: TZ });
let data;
try {
  const [n, e, w, m] = await Promise.all([
    rest('news?select=*&order=published_at.desc,id.desc&limit=200'),
    rest('events?select=*&order=starts_on'),
    rest('winners?select=*&order=id'),
    rest('matches?select=*&order=starts_at')
  ]);
  if (!n.length) throw new Error('keine News');
  data = {
    news: n.map(r => ({ id: r.id, slug0: r.slug, body: r.body, top: r.is_top, tag: r.tag, title: r.title, teaser: r.teaser, url: r.url, source: r.source, date: r.published_at, when: r.when_label || whenOf(r.published_at) })),
    events: e.map(r => ({ start: r.starts_on, end: r.ends_on, name: r.name, location: r.location, flag: r.flag })),
    winners: w, matches: m
  };
  console.log(`Supabase: ${data.news.length} News, ${data.events.length} Termine, ${data.matches.length} Spiele`);
} catch (err) {
  console.warn('Supabase nicht erreichbar, nehme data/*.json:', err.message);
  const n = JSON.parse(rd('data/news.json')), e = JSON.parse(rd('data/events.json')), m = JSON.parse(rd('data/matches.json'));
  data = { news: n.items || [], events: e.upcoming || [], winners: e.winners || [], matches: (m.matches || []).map(x => ({ ...x, round: x.round, best_of: x.best_of })) };
}
// Spiele einer Session haben dieselbe Startzeit: Reihenfolge wie im Liveticker nach play_order, sonst Spielnummer (ext_key), sonst zeigen Spielplan & Co. eine zufällige Reihenfolge (23.12.2026)
data.matches.sort((a, b) => String(a.starts_at || '').localeCompare(String(b.starts_at || '')) || (a.play_order ?? 99) - (b.play_order ?? 99) || String(a.ext_key || a.id || '').localeCompare(String(b.ext_key || b.id || ''), 'en', { numeric: true }));
data.tagesplan = [];
try { data.tagesplan = await rest(`tagesplan?select=*&day=gte.${new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10)}&order=day,starts_at.nullslast,id`); console.log(`Supabase: ${data.tagesplan.length} Tagesplan-Spiele`); } catch (err) { console.warn('Tagesplan nicht geladen:', err.message); if (process.env.TP_FILE) data.tagesplan = JSON.parse(fs.readFileSync(process.env.TP_FILE, 'utf8')); }
// Sichtbares Themen-Etikett vereinheitlichen: alte Zeilen tragen noch „WM 2026/27“, die Seite nennt das Turnier überall „WM 2027“
for (const n of data.news) if (n.tag === 'WM 2026/27') n.tag = 'WM 2027';
data.news.sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.id > a.id ? 1 : -1));

/* ---------- PDC-Weltrangliste (Order of Merit) ---------- */
let oom = [], oomMeta = null;
try {
  const [o, m] = await Promise.all([rest('order_of_merit?select=*&order=rank,player'), rest('oom_meta?select=*')]);
  oom = o; oomMeta = m[0] || null;
  if (!oom.length) throw new Error('leer');
} catch (err) {
  console.warn('Weltrangliste aus data/oom.csv:', err.message);
  const DE = ['Martin Schindler','Niko Springer','Ricardo Pietreczko','Gabriel Clemens','Max Hopp','Lukas Wenig','Kai Gotthardt','Dominik Gruellich','Arno Merk','Maximilian Czerwinski'];
  oom = rd('data/oom.csv').trim().split('\n').map(l => { const [r, n, p] = l.split(','); return { rank: +r, player: n, prize_k: +p, prev_rank: null, country: DE.includes(n) ? 'de' : null }; });
  oomMeta = { as_of: '2026-11-22', note: 'nach dem Grand Slam of Darts', source: 'dartsrankings.com', source_url: 'https://www.dartsrankings.com/' };
}
const money = k => '£' + Math.round(Number(k) * 1000).toLocaleString('de-DE');
const { flagSvg: OSVG } = await import('./v2.mjs');
const OOM_CTRY = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
const oomRow = (r, i, _a, lang = 'de') => { const mv = r.prev_rank ? r.prev_rank - r.rank : 0, cc = OOM_CTRY[r.player] || (r.country === 'de' ? 'ger' : null);
  return `<tr${r.country === 'de' || cc === 'ger' ? ' class="de"' : ''}><td class="oom-rk"><b${r.rank <= 3 ? ` class="rk${r.rank}"` : ''}>${r.rank}</b></td><td class="mv">${mv > 0 ? `<span class="up">▲${mv}</span>` : mv < 0 ? `<span class="down">▼${-mv}</span>` : ''}</td><td class="oom-pl"><span class="oom-pn">${cc ? OSVG(cc, lang, 'lt-f oom-f') : '<span class="lt-f lt-f0 oom-f" aria-hidden="true"></span>'}<a class="pl-link" href="/spieler/${slugify(r.player)}/">${esc(r.player)}</a></span></td><td class="r oom-pz">${money(r.prize_k)}</td></tr>`; };
const oomStand = oomMeta ? `Stand: ${fmtDateLong(oomMeta.as_of)}${oomMeta.note ? ' (' + esc(oomMeta.note) + ')' : ''}` : '';
function fmtDateLong(d) { return new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' }); }

/* ---------- Slugs für News ---------- */
const slugify = s => String(s).toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
const used = new Set();
for (const n of data.news) {
  const base = n.slug0 || slugify(n.title) || 'news';
  let s = base, i = 2;
  while (used.has(s)) s = `${base}-${i++}`;
  used.add(s); n.slug = s; n.path = `/news/${s}/`;
}

/* ---------- Bausteine aus index.html ---------- */
let index = rd('index.html');
const headEnd = index.indexOf('</head>');
const head = index.slice(0, headEnd);
const navStart = index.indexOf('<nav>'), navEnd = index.indexOf('</nav>') + 6;
const nav = index.slice(navStart, navEnd).replace('</a></div>\n</div></nav>', '</a></div><div class="langsw"><!--LANGSW--></div>\n</div></nav>');
if (!nav.includes('<!--LANGSW-->')) console.warn('Sprachumschalter: Platz im Menü nicht gefunden');
const footStart = index.indexOf('<footer'), footEnd = index.indexOf('</footer>') + 9;
const footer = index.slice(footStart, footEnd);
// Spielplan-Seite: Paarungen & Ergebnisse ganz nach oben, "Der Weg zur Sid Waddell Trophy" darunter
const wmFirst = html => { const m = html.match(/\n?\s*<div id="wmGames"[\s\S]*?<\/ol>\s*<\/div>/); if (!m) { console.warn('wmFirst: Paarungen-Block nicht gefunden'); return html; }
  const games = m[0].trim().replace('style="margin-top:32px"', 'style="margin:0 0 40px"');
  return html.replace(m[0], '').replace('<div class="wrap">', '<div class="wrap">\n  ' + games); };
const section = id => {
  const re = new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</div></section>`);
  const m = index.match(re); if (!m) throw new Error('Abschnitt fehlt: ' + id); return m[0];
};
// Kopf-Teil ohne die seitenspezifischen Meta-Tags der Startseite
const baseHead = head
  .replace(/<title>[\s\S]*?<\/title>\n?/, '')
  .replace(/<meta name="description"[^>]*>\n?/, '')
  .replace(/<link rel="canonical"[^>]*>\n?/, '')
  .replace(/<meta property="og:(title|description|url|type)"[^>]*>\n?/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '');
const headFor = ({ title, desc, url, type = 'website', ld, canon }) => baseHead.replace('<meta charset="utf-8">', `<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${canon || url}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">${ALT[url] ? '\n' + altLinks(url) : ''}${ld ? `\n<script type="application/ld+json">${JSON.stringify(enrichLd(ld)).replace(/</g, '\\u003c')}</script>` : ''}`) + '</head>\n<body>\n';
const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: SITE + it[1] })) });
const enc = encodeURIComponent;
// Teilen-Leiste: reine Links (keine Fremd-Skripte), dazu „Link teilen“ über das Handy-Menü bzw. Kopieren
const shareBar = (url, text) => { const u = SITE + url; return `<div class="share" aria-label="Seite teilen"><span class="share-l">Teilen:</span>
<a class="sh sh-wa" href="https://wa.me/?text=${enc(text + ' ' + u)}" target="_blank" rel="noopener">WhatsApp</a><a class="sh sh-x" href="https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(u)}" target="_blank" rel="noopener">X</a><a class="sh sh-fb" href="https://www.facebook.com/sharer/sharer.php?u=${enc(u)}" target="_blank" rel="noopener">Facebook</a><a class="sh sh-tg" href="https://t.me/share/url?url=${enc(u)}&text=${enc(text)}" target="_blank" rel="noopener">Telegram</a><button type="button" class="sh sh-more" data-u="${esc(u)}" data-t="${esc(text)}" onclick="var b=this;(navigator.share?navigator.share({title:document.title,text:b.dataset.t,url:b.dataset.u}):navigator.clipboard.writeText(b.dataset.u).then(function(){b.textContent='Link kopiert ✓'})).catch(function(){})">Link teilen</button></div>`; };

// Google „Ereignisse“-Bericht (24.12.2026): fehlende empfohlene Felder bei SportsEvent ergänzen –
// nur aus vorhandenen Angaben abgeleitet (keine erfundenen Ticketpreise, daher kein „offers“).
const LD_ORG = { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' };
function enrichLd(x) {
  if (Array.isArray(x)) return x.map(enrichLd);
  if (!x || typeof x !== 'object') return x;
  const o = {}; for (const k of Object.keys(x)) o[k] = enrichLd(x[k]);
  if (o['@type'] === 'SportsEvent' && o.startDate) {
    o.eventStatus = o.eventStatus || 'https://schema.org/EventScheduled';
    o.eventAttendanceMode = o.eventAttendanceMode || 'https://schema.org/OfflineEventAttendanceMode';
    if (!o.endDate) { const sd = String(o.startDate); o.endDate = /T|\d:\d/.test(sd) && !isNaN(new Date(sd)) ? new Date(new Date(sd).getTime() + 4 * 3600e3).toISOString() : sd.slice(0, 10); }
    o.organizer = o.organizer || (/premier league|world|wm|pdc|grand slam|masters|matchplay|grand prix|uk open|players/i.test(o.name || '') ? LD_ORG : undefined);
    if (!o.organizer) delete o.organizer;
    if (!o.performer) o.performer = Array.isArray(o.competitor) && o.competitor.length ? o.competitor : (o.organizer || LD_ORG);
    o.image = o.image || SITE + '/img/og.png';
    if (!o.description) { const d = String(o.startDate).slice(0, 10).split('-').reverse().join('.'); o.description = `${o.name} – Darts (${d})${o.location && o.location.name ? ', ' + o.location.name : ''}.`; }
    if (o.location && o.location['@type'] === 'Place' && !o.location.address) {
      const n = String(o.location.name || '');
      o.location = { ...o.location, address: /alexandra palace|ally pally/i.test(n) ? { '@type': 'PostalAddress', streetAddress: 'Alexandra Palace Way', addressLocality: 'London', postalCode: 'N22 7AY', addressCountry: 'GB' } : { '@type': 'PostalAddress', addressLocality: n.replace(/^.*,\s*/, '') || n } };
    }
  }
  return o;
}
// Einzelspiele als Unter-Ereignisse für Google (SportsEvent je Partie)
const wmSubEvents = (rt = x => x) => (data.matches || []).filter(m => m.starts_at && m.player1 && m.player2).slice(0, 140).map(m => ({ '@type': 'SportsEvent', name: `${m.player1} vs ${m.player2} – PDC World Darts Championship 2027, ${rt(m.round)}`, sport: 'Darts', startDate: m.starts_at,
  eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', image: SITE + '/img/og.png',
  location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } },
  competitor: [m.player1, m.player2].map(n => ({ '@type': 'Person', name: n })) }));
const tippPromo = `<aside class="promo"><div><b>Darts Tippspiel: Tipprunde für deinen Dartclub, die Kumpels oder die Familie</b><span>Kostenlos, in einer Minute erstellt – eigene Tabelle, Tipps der anderen nach dem Anwurf, wie bei Kicktipp.</span></div><a class="btn-r" href="/darts-tippspiel/#gruenden">Tipprunde erstellen</a></aside>`;
const intro = (h1, text, crumbHtml = '', share = null) => `<section class="hero band"><div class="wrap">${crumbHtml}<div class="newshead"><h1>${h1}</h1><p>${text}</p></div>${share ? shareBar(share[0], share[1]) : ''}</div></section>`;
// WhatsApp-Einladung zum Tippspiel (gut sichtbar, auch am Handy – dort sind die Teilen-Knöpfe im Kopf ausgeblendet)
const WA_INV = {
  de: ['Freunde per WhatsApp einladen', 'Tipp mit mir bei der Darts-WM – kostenloses Tippspiel mit eigener Tipprunde 🎯', '/darts-tippspiel/'],
  en: ['Invite friends on WhatsApp', 'Play the free World Darts Championship predictor with me 🎯', '/en/darts-predictor/'],
  nl: ['Vrienden uitnodigen via WhatsApp', 'Speel mee in de gratis WK-darts poule 🎯', '/nl/wk-darts-poule/']
};
const waInvite = c => { const [l, t, u] = WA_INV[c] || BX(c).waInv; return `<a class="btn-wa" href="https://wa.me/?text=${encodeURIComponent(t + ' https://dartsaktuell.com' + u)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z"/></svg>${l}</a>`; };
const crumbNav = items => `<nav aria-label="Brotkrumen" class="crumbs">${items.map((it, i) => i < items.length - 1 ? `<a href="${it[1]}">${esc(it[0])}</a>` : `<span>${esc(it[0])}</span>`).join(' › ')}</nav>`;
const SCRIPTS = {
  app: '<script src="/app.js"></script>',
  db: '<script src="/config.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>',
  tipp: '<script src="/tippspiel.js"></script>',
  news: '<script src="/news.js"></script>',
  live: '<script src="/flags.js"></script>\n<script src="/live.js"></script>',
  tabelle: '<script src="/tabelle.js"></script>',
  forum: '<script src="/forum.js"></script>',
  kurszugang: '<script src="/kurs-zugang.js"></script>',
  kurs: '<script>window.KURS_URL="/kurs-data.json"</script>\n<script src="/kurs.js"></script>',
  autoscoring: '<script src="/autoscoring.js"></script>'
};
const pageFn = (meta, body, scripts = []) => `${headFor(meta)}${nav.replace('<!--LANGSW-->', langSwitch(meta.url, 'de'))}\n${body}\n${footer}\n${scripts.map(s => SCRIPTS[s]).join('\n')}\n</body>\n</html>\n`;

const page = pageFn;
/* ---------- News-HTML ---------- */
const fmtDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });
// Artikeltext: Absätze durch Leerzeilen, "## " = Zwischenüberschrift, "- " = Aufzählung, [Text](https://…) = Link, **fett**
const inline = t => esc(t).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, a, u) => `<a href="${u}" rel="noopener" target="_blank">${a}</a>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const bodyHtml = s => String(s || '').trim().split(/\n\s*\n/).map(bl => {
  bl = bl.trim();
  if (bl.startsWith('## ')) return `<h2>${inline(bl.slice(3))}</h2>`;
  if (bl.startsWith('### ')) return `<h3>${inline(bl.slice(4))}</h3>`;
  const lines = bl.split('\n');
  if (lines.every(l => /^\s*- /.test(l))) return `<ul>${lines.map(l => `<li>${inline(l.replace(/^\s*- /, ''))}</li>`).join('')}</ul>`;
  return `<p>${lines.map(inline).join('<br>')}</p>`;
}).join('\n');
const meta = n => `<div class="meta"><span class="tag">${esc(n.tag)}</span><span class="when">${esc(n.when)}</span></div>`;
const src = n => { const u = safeUrl(n.url); return u ? `<span class="src">Quelle: <a href="${esc(u)}" rel="noopener" target="_blank">${esc(n.source || 'Link')}</a></span>` : ''; };
const leadHtml = n => `${meta(n)}<h2><a href="${n.path}">${esc(n.title)}</a></h2><p>${esc(n.teaser)}</p>${src(n)}`;
const cardHtml = (n, h = 'h3') => `<article class="ncard">${meta(n)}<${h}><a href="${n.path}">${esc(n.title)}</a></${h}><p>${esc(n.teaser)}</p>${src(n)}</article>`;

/* ---------- Ausgabe ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of ['admin.html', 'impressum.html', 'datenschutz.html', 'teilnahmebedingungen.html', 'config.js', 'tippspiel.js', 'news.js', 'app.js', 'live.js', 'tabelle.js', 'forum.js', 'kurs.js', 'kurs-zugang.js', 'nl.js', 'autoscoring.js', 'style.css', 'CNAME', 'manifest.webmanifest', 'favicon.ico', 'favicon.svg'])
  if (fs.existsSync(path.join(ROOT, f))) { if (f.endsWith('.js')) fs.writeFileSync(path.join(OUT, f), rd(f)); else fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f)); }
fs.cpSync(path.join(ROOT, 'data'), path.join(OUT, 'data'), { recursive: true });
if (fs.existsSync(path.join(ROOT, 'img'))) fs.cpSync(path.join(ROOT, 'img'), path.join(OUT, 'img'), { recursive: true });

/* ---------- Schriften & Bibliothek selbst ausliefern (keine Verbindung zu Google/jsDelivr beim Besuch) ---------- */
const CDN_SB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
let fontCss = '/* Systemschriften als Ersatz */\n';
try {
  const css = await (await fetch('https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Barlow:wght@400;500;700&display=swap', { headers: { 'User-Agent': UA } })).text();
  const blocks = css.split('/* ').filter(x => x.startsWith('latin */'));
  if (!blocks.length) throw new Error('keine latin-Schriften');
  const out = [];
  for (const bl of blocks) {
    const fam = bl.match(/font-family: '([^']+)'/)[1], w = bl.match(/font-weight: (\d+)/)[1], u = bl.match(/url\((https:[^)]+)\)/)[1], ur = bl.match(/unicode-range: ([^;]+)/)[1];
    const file = `${fam.toLowerCase()}-${w}.woff2`;
    const r = await fetch(u); if (!r.ok) throw new Error('Schrift ' + r.status);
    fs.writeFileSync(path.join(OUT, 'fonts', file), Buffer.from(await r.arrayBuffer()));
    out.push(`@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(/fonts/${file}) format('woff2');unicode-range:${ur}}`);
  }
  fontCss = out.join('\n') + '\n';
  console.log(`Schriften lokal: ${out.length}`);
} catch (err) { console.warn('Schriften nicht geladen, nutze Systemschriften:', err.message); }
fs.writeFileSync(path.join(OUT, 'fonts', 'fonts.css'), fontCss);
const FONT_INLINE = /@font-face/.test(fontCss) ? ['oswald-700', 'barlow-400'].filter(f => fs.existsSync(path.join(OUT, 'fonts', f + '.woff2'))).map(f => `<link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n') + `\n<style>${fontCss.trim()}</style>` : '';
let SB_SRC = CDN_SB;
try {
  const r = await fetch(CDN_SB); if (!r.ok) throw new Error(r.status);
  const js = await r.text(); if (js.length < 50000) throw new Error('zu klein');
  fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'vendor', 'supabase.js'), js);
  SB_SRC = '/vendor/supabase.js';
  console.log('supabase-js lokal');
} catch (err) {
  if (process.env.CI) { console.error('supabase-js konnte nicht geladen werden – Abbruch, die alte Version bleibt online:', err.message); process.exit(1); }
  console.warn('supabase-js bleibt auf jsDelivr:', err.message);
}
// Cache-Busting: geänderte Dateien bekommen eine neue Versionsnummer, damit Browser sofort die neue Fassung laden
const crypto = await import('node:crypto');
const VER = {};
for (const f of ['style.css', 'app.js', 'news.js', 'tippspiel.js', 'live.js', 'tabelle.js', 'forum.js', 'kurs.js', 'kurs-zugang.js', 'nl.js', 'autoscoring.js', 'config.js']) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p)) VER[f] = crypto.createHash('sha1').update(f.endsWith('.js') ? rd(f) : fs.readFileSync(p)).digest('hex').slice(0, 8);
}
// Eigene, datensparsame Besucherzählung (keine Cookies, keine IP-Speicherung) – zählt nur echte Besuche auf dartsaktuell.com
fs.writeFileSync(path.join(OUT, 'track.js'), `(function(){try{if(location.hostname!=='dartsaktuell.com'||navigator.webdriver)return;var r='';try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\\./,''):''}catch(e){}try{var u=new URLSearchParams(location.search).get('utm_source');if(u)r='utm-'+u.toLowerCase().replace(/[^a-z0-9.-]/g,'').slice(0,30)}catch(e){}fetch(${JSON.stringify(URL_ + '/rest/v1/rpc/track_view')},{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:${JSON.stringify(KEY)},Authorization:'Bearer '+${JSON.stringify(KEY)}},body:JSON.stringify({p_path:location.pathname,p_ref:r})}).catch(function(){});document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[data-social]');if(!a)return;fetch(${JSON.stringify(URL_ + '/rest/v1/rpc/track_view')},{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:${JSON.stringify(KEY)},Authorization:'Bearer '+${JSON.stringify(KEY)}},body:JSON.stringify({p_path:'/klick/'+a.getAttribute('data-social'),p_ref:location.pathname.slice(0,60)})}).catch(function(){})})}catch(e){}})();\n`);
{ // Flaggen für den Liveticker: Spielername -> Land -> SVG
  const V2 = await import('./v2.mjs');
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
  fs.writeFileSync(path.join(OUT, 'flags.js'), 'window.DARTS_FLAGS=' + JSON.stringify({ P, F: V2.FLAGS, N: V2.CNAME }) + ';\n');
  VER['flags.js'] = crypto.createHash('sha1').update(fs.readFileSync(path.join(OUT, 'flags.js'))).digest('hex').slice(0, 8);
}
VER['track.js'] = crypto.createHash('sha1').update(fs.readFileSync(path.join(OUT, 'track.js'))).digest('hex').slice(0, 8);
const localize = html => {
  if (!html.includes('/track.js') && !/<title>Admin/i.test(html) && !html.includes('id="admin')) html = html.replace('</head>', '<script defer src="/track.js"></script>\n</head>');
  html = html.split(CDN_SB).join(SB_SRC);
  // Schriften: @font-face direkt in den Kopf statt eigener CSS-Datei (eine blockierende Anfrage weniger) + Preload der Überschrift- und Textschrift (22.12.2026, Core Web Vitals)
  if (FONT_INLINE && html.includes('<link rel="stylesheet" href="/fonts/fonts.css">')) html = html.replace('<link rel="stylesheet" href="/fonts/fonts.css">', FONT_INLINE);
  for (const [f, v] of Object.entries(VER)) html = html.split(`"/${f}"`).join(`"/${f}?v=${v}"`);
  for (const [f, v] of Object.entries(VER)) html = html.split(`'/${f}'`).join(`'/${f}?v=${v}'`);
  // Eigene Skripte am Seitenende mit defer (22.12.2026, Lighthouse: blockierten das erste Rendern um bis zu 2 s). Reihenfolge bleibt erhalten,
  // sie laufen vor DOMContentLoaded. Ausnahme admin.html: dort folgt ein Inline-Skript, das supabase-js sofort braucht.
  if (!/<title>Admin/i.test(html) && !html.includes('id="admin')) html = html.replace(/<script src="((?:\/(?:[a-z]{2}\/)?(?:app|config|tippspiel|news|tabelle|forum|live|flags)\.js|\/vendor\/supabase\.js|https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/[^"]+)[^"]*)"><\/script>/g, '<script defer src="$1"></script>');
  return html;
};
if (fs.existsSync(path.join(OUT, 'admin.html'))) fs.writeFileSync(path.join(OUT, 'admin.html'), localize(fs.readFileSync(path.join(OUT, 'admin.html'), 'utf8')));

// Doppelte Tagesmeldungen (23.12.): kurze „Darts-WM heute: …“/„Darts-WM 2027 Ergebnisse: …“/„… Spielplan …“-Teaser ohne Text
// erscheinen nicht in den Listen, wenn es für denselben Tag den ausführlichen Tagesartikel darts-wm-heute-TT-MM gibt (Seiten bleiben erreichbar).
const dailyDates = new Set(data.news.filter(n => /^darts-wm-heute-\d{1,2}-\d{1,2}$/.test(n.slug)).map(n => String(n.date).slice(0, 10)));
const isDupDaily = n => !n.top && !(n.body && n.body.trim()) && dailyDates.has(String(n.date).slice(0, 10)) && /^Darts-WM (heute\b|2027 Ergebnisse\b|[^:]*Spielplan\b)/.test(n.title || '');
const listNews = data.news.filter(n => !isDupDaily(n));
// Startseite: News fest einbauen
const homeNews = [...listNews].sort((a, b) => (a.tag === 'Hintergrund') - (b.tag === 'Hintergrund'));
const li = Math.max(0, homeNews.findIndex(n => n.top && n.tag !== 'Hintergrund'));
const lead = homeNews[li];
index = index.replace('<!--PRERENDER:oom-->', oom.slice(0, 10).map(oomRow).join('')).replace('<!--PRERENDER:oomstand-->', oomStand);
index = index.replace('<!--PRERENDER:lead-->', lead ? leadHtml(lead) : '')
  .replace('<!--PRERENDER:list-->', homeNews.filter((_, i) => i !== li).slice(0, 6).map(n => cardHtml(n)).join(''));
index = index.replace(navStart >= 0 ? index.slice(navStart, navEnd) : '', nav.replace('<!--LANGSW-->', langSwitch('/', 'de'))).replace('<link rel="canonical" href="https://dartsaktuell.com/">', '<link rel="canonical" href="https://dartsaktuell.com/">\n' + altLinks('/'));
// Die Startseite zeigt das Tippspiel nur als Bühne; gespielt wird auf /darts-tippspiel/
// Darts-Akademie: dezenter Hinweis vor der Checkout-Tabelle (statisch im HTML, kein Layout-Sprung; nur Deutsch)
const { kursHint } = await import('./kurs-shop.mjs');
write('index.html', index.replace(section('tippspiel'), '').replace('<section class="band" id="checkout"', `<section class="band kz-hintband" id="darts-kurs-hinweis"><div class="wrap">${kursHint('home')}</div></section>\n<section class="band" id="checkout"`));

const pages = [{ url: '/', pri: '1.0', freq: 'hourly' }];

// News-Übersicht
write('news/index.html', page(
  { title: 'Darts-News aktuell – WM 2027, Premier League & PDC-Turniere | Darts aktuell', desc: 'Aktuelle Darts-News auf Deutsch: Darts-WM 2027, Auslosung, Ergebnisse, Premier League und alle großen PDC-Turniere – täglich aktualisiert.', url: '/news/',
    ld: crumbs([['Darts aktuell', '/'], ['News', '/news/']]) },
  intro('Darts-News <span>aktuell</span>', 'Alle Meldungen rund um die Darts-WM 2027 und die großen PDC-Turniere, neueste zuerst.', crumbNav([['Startseite', '/'], ['News', '/news/']]))
  + `<section class="band"><div class="wrap"><div class="newslist">${listNews.map(n => cardHtml(n, 'h2')).join('')}</div></div></section>`
));
pages.push({ url: '/news/', pri: '0.9', freq: 'hourly' });

// News-Artikel
// Ältere Erklär-Artikel zu „Darts heute“ & Co. und der WM-Ergebnis-Sammelartikel konkurrieren bei Google mit den Seiten,
// die der 30-Minuten-Build immer aktuell hält → canonical auf diese Seite, nicht in die Sitemap, Hinweis oben im Artikel (22.12.2026)
// Runde 3 (22.12.2026): dazu veraltete Vorab-Artikel, deren Thema eine eigene, laufend aktualisierte Seite hat (Auslosung, Deutsche bei der WM, Weltrangliste, Weltmeister-Liste)
const NEWS_CANON = { 'darts-ergebnisse-heute': ['/darts-ergebnisse-heute/', 'Darts Ergebnisse heute'], 'darts-ergebnisse-gestern': ['/darts-ergebnisse-gestern/', 'Darts Ergebnisse von gestern'], 'darts-spielplan-heute': ['/darts-spielplan-heute/', 'Darts Spielplan heute'], 'darts-heute-live-tv-uebertragung': ['/darts-heute-im-tv/', 'Darts heute im TV'], 'darts-live-ticker-heute': ['/liveticker/', 'Darts Live-Ticker'], 'darts-wm-2027-ergebnisse': ['/darts-wm-ergebnisse/', 'Darts-WM 2027: alle Ergebnisse'],
  'darts-wm-2027-auslosung': ['/darts-wm-auslosung/', 'Darts-WM 2027 Auslosung: alle Paarungen'], 'darts-wm-2027-teilnehmer-deutsche-spieler': ['/darts-wm-deutsche-spieler/', 'Die Deutschen bei der Darts-WM 2027'], 'pdc-weltrangliste-aktuell-erklaert': ['/pdc-weltrangliste/', 'PDC-Weltrangliste aktuell'], 'darts-weltmeister-liste-alle-sieger': ['/darts-weltmeister/', 'Darts-Weltmeister: alle Sieger seit 1994'] };
/* News-Qualität (SEO Runde 3, 22.12.2026) – gemessen am 22.12.: 75 Meldungen, 40 davon nur Titel + Teaser (Ø 48 Wörter, Zusammenfassung
   eines fremden Artikels), 12 fast gleich betitelte Tagesvorschauen „Darts-WM heute (…)“. Was keinen eigenen Mehrwert hat, bleibt für
   Leser sichtbar, aber noindex,follow und raus aus der Sitemap (Google straft viele dünne, gleichförmige Seiten ab, siehe ahoiradar):
   - Kurzmeldungen ohne Artikeltext (body < 150 Wörter)
   - Tagesvorschauen „darts-wm-heute-TT-MM“ außer der neuesten (die alten sind abgelaufene Spielpläne und konkurrieren untereinander) */
const NEWS_MIN_WORDS = 150;
const DAILY_RE = /^darts-wm-heute-\d{1,2}-\d{1,2}$/;
const todayBerlin = new Date().toLocaleDateString('sv-SE', { timeZone: TZ });
const latestDaily = (data.news.find(n => DAILY_RE.test(n.slug) && String(n.date).slice(0, 10) <= todayBerlin) || {}).slug;
const wordsOf = t => String(t || '').split(/\s+/).filter(Boolean).length;
const NEWS_NOINDEX = new Set();
for (const n of data.news) {
  if (NEWS_CANON[n.slug]) continue;
  if (wordsOf(n.body) < NEWS_MIN_WORDS) n.thin = 'kurz';
  else if (DAILY_RE.test(n.slug) && n.slug !== latestDaily) n.thin = 'tag';
  if (n.thin) NEWS_NOINDEX.add(n.path);
}
console.log(`News: ${data.news.length}, davon noindex ${NEWS_NOINDEX.size} (${data.news.filter(n => n.thin === 'kurz').length} Kurzmeldungen, ${data.news.filter(n => n.thin === 'tag').length} alte Tagesvorschauen), canonical ${data.news.filter(n => NEWS_CANON[n.slug]).length}`);
// Interne Links im Artikeltext: relativ, im selben Tab, und direkt auf die kanonische Seite statt auf einen umgeleiteten Artikel
const canonOfPath = u => { const m = u.match(/^\/news\/([^/]+)\/$/); return m && NEWS_CANON[m[1]] ? NEWS_CANON[m[1]][0] : u; };
const inlineNews = t => esc(t).replace(/\[([^\]]+)\]\(((?:https?:\/\/(?:www\.)?dartsaktuell\.com)?\/[^\s)]*|https?:\/\/[^\s)]+)\)/g, (m, a, u) => {
  const intern = u.startsWith('/') || /^https?:\/\/(?:www\.)?dartsaktuell\.com\//.test(u);
  if (!intern) return `<a href="${u}" rel="noopener" target="_blank">${a}</a>`;
  return `<a href="${canonOfPath(u.replace(/^https?:\/\/(?:www\.)?dartsaktuell\.com/, ''))}">${a}</a>`;
}).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const newsBodyHtml = s => String(s || '').trim().split(/\n\s*\n/).map(bl => {
  bl = bl.trim();
  if (bl.startsWith('## ')) return `<h2>${inlineNews(bl.slice(3))}</h2>`;
  if (bl.startsWith('### ')) return `<h3>${inlineNews(bl.slice(4))}</h3>`;
  const lines = bl.split('\n');
  if (lines.every(l => /^\s*- /.test(l))) return `<ul>${lines.map(l => `<li>${inlineNews(l.replace(/^\s*- /, ''))}</li>`).join('')}</ul>`;
  return `<p>${lines.map(inlineNews).join('<br>')}</p>`;
}).join('\n');
// Spieler & Spiele im Artikel: Links auf Spielerseiten (WM-Teilnehmer) und WM-Duellseiten, nur für Namen, die wirklich im Text stehen
const NEWS_PL = [...new Set(data.matches.flatMap(m => [m.player1, m.player2]).filter(x => x && !/^(tbd|tba|offen)$/i.test(x)))].sort((a, b) => b.length - a.length);
let NEWS_DRAW = []; try { NEWS_DRAW = JSON.parse(rd('data/draw.json')).ties || []; } catch (e) {}
const linkPlayers = body => { // erste Nennung je Spieler im Fließtext verlinken (nicht in Überschriften, nicht in vorhandenen Links)
  const done = new Set();
  return String(body || '').split(/\n\s*\n/).map(bl => {
    if (/^\s*#/.test(bl)) return bl;
    return bl.split(/(\[[^\]]*\]\([^)]*\))/).map((seg, i) => {
      if (i % 2) return seg;
      for (const nm of NEWS_PL) {
        if (done.has(nm)) continue;
        const re = new RegExp(`(^|[^\\wÀ-ž\\[])(${nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\wÀ-ž])`);
        if (re.test(seg)) { seg = seg.replace(re, (m, pre, n) => `${pre}[${n}](/spieler/${slugify(n)}/)`); done.add(nm); }
      }
      return seg;
    }).join('');
  }).join('\n\n');
};
const newsLinks = n => {
  const txt = `${n.title} ${n.teaser} ${n.body || ''}`;
  const pl = NEWS_PL.filter(nm => txt.includes(nm));
  const ties = NEWS_DRAW.filter(t => pl.includes(t.p1) && pl.includes(t.p2)).slice(0, 6);
  const wm = /WM|Weltmeisterschaft|Ally Pally/.test(`${n.tag} ${n.title}`);
  const parts = [];
  if (pl.length) parts.push(`<h2>Spieler in diesem Artikel</h2><p class="co-near">${pl.slice(0, 12).sort((a, b) => a.localeCompare(b, 'de')).map(nm => `<a href="/spieler/${slugify(nm)}/">${esc(nm)}</a>`).join('')}</p>`);
  if (ties.length) parts.push(`<h2>Die Duelle im Detail</h2><p class="co-near">${ties.map(t => `<a href="/darts-wm/${slugify(t.p1)}-vs-${slugify(t.p2)}/">${esc(t.p1)} – ${esc(t.p2)}</a>`).join('')}</p>`);
  if (wm) parts.push(`<h2>Darts-WM 2027</h2><p class="co-near"><a href="/darts-wm-ergebnisse/">Alle Ergebnisse</a><a href="/darts-wm-spielplan/">Spielplan</a><a href="/darts-wm-turnierbaum/">Turnierbaum</a><a href="/darts-wm-deutsche-spieler/">Die Deutschen</a><a href="/liveticker/">Live-Ticker</a></p>`);
  return parts.length ? `<div class="news-rel">${parts.join('')}</div>` : '';
};
// Zuletzt geändert: „**Update 21.12.:**“ im Artikeltext ist die jüngste echte Änderung (eine Spalte dafür gibt es in Supabase nicht)
const modOf = n => { let best = String(n.date).slice(0, 10); const y = +best.slice(0, 4);
  for (const m of String(n.body || '').matchAll(/Update\s+(\d{1,2})\.(\d{1,2})\.(\d{4})?/g)) { const d = `${m[3] || y}-${String(m[2]).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`; if (d > best && d <= todayBerlin) best = d; }
  return best; };
const NEWS_IMG = `${SITE}/img/og.png`;
for (const [i, n] of data.news.entries()) {
  const cn = n.slug === 'darts-wm-2027-ergebnisse' && !(data.matches || []).some(m => m.sets1 != null && m.sets2 != null) ? null : NEWS_CANON[n.slug];
  const u = safeUrl(n.url), intern = /^https?:\/\/(?:www\.)?dartsaktuell\.com\//.test(u);
  const more = data.news.filter(x => x !== n && !x.thin).slice(0, 3);
  const mod = modOf(n);
  const ld = [{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title.slice(0, 110), description: n.teaser, ...(n.body ? { wordCount: wordsOf(n.body) } : {}), datePublished: n.date, dateModified: mod, inLanguage: 'de-DE', mainEntityOfPage: SITE + n.path,
    articleSection: n.tag || 'Darts', author: { '@type': 'Person', name: 'Jonas Rembrink', url: SITE + '/ueber-uns/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png', width: 512, height: 512 } }, image: [NEWS_IMG],
    ...(u && !intern ? { isBasedOn: u } : {}) },
    crumbs([['Darts aktuell', '/'], ['News', '/news/'], [n.title, n.path]])];
  const old = n.thin === 'tag' ? `<p class="aff-note"><b>Tagesvorschau vom ${fmtDate(n.date)}.</b> Aktuell: <a href="/darts-heute/">Darts heute</a> und <a href="/darts-wm-ergebnisse/">alle WM-Ergebnisse</a></p>` : '';
  let html = page(
    { title: `${n.title} | Darts aktuell`, desc: String(n.teaser || n.title).slice(0, 158), url: n.path, type: 'article', ld, canon: cn ? cn[0] : null },
    `<section class="hero band"><div class="wrap">${crumbNav([['Startseite', '/'], ['News', '/news/'], [n.title, n.path]])}
<article class="lead article">${meta(n)}<h1>${esc(n.title)}</h1><p class="date">Veröffentlicht am <time datetime="${esc(n.date)}">${fmtDate(n.date)}</time>${mod !== String(n.date).slice(0, 10) ? ` (aktualisiert am <time datetime="${mod}">${fmtDate(mod)}</time>)` : ''}, <a href="/redaktion/">Redaktion Darts aktuell</a></p>${cn ? `<p class="aff-note"><b>Immer aktuell:</b> <a href="${cn[0]}">${esc(cn[1])}</a> – die Seite wird laufend aktualisiert.</p>` : old}<p>${esc(n.teaser)}</p>${n.body ? `<div class="body">${newsBodyHtml(linkPlayers(n.body))}</div>` : ''}${u ? (intern ? '' : `<p>Mehr dazu bei der Quelle: <a href="${esc(u)}" rel="noopener" target="_blank">${esc(n.source || u)}</a></p>`) : ''}
${newsLinks(n)}
${shareBar(n.path, n.title + ' – Darts aktuell')}<div class="row"><a class="btn-y" href="/darts-wm-spielplan/">WM-Spielplan</a><a class="btn-y" href="/darts-tippspiel/">Zum Tippspiel</a></div></article>
${tippPromo}
</div></section>
<section class="band"><div class="wrap"><h2>Weitere Darts-News</h2><div class="newslist">${more.map(x => cardHtml(x)).join('')}</div><p style="margin:18px 0 0"><a class="btn-y" href="/news/">Alle News</a></p></div></section>`
  );
  if (n.thin) html = /<meta name="robots" content="[^"]*">/.test(html) ? html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">') : html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
  write(`news/${n.slug}/index.html`, html);
  if (!cn && !n.thin) pages.push({ url: n.path, pri: '0.7', freq: 'weekly', mod });
}
// Google-News-Sitemap: indexierbare Artikel der letzten 48 Stunden (Google liest nur diese)
{
  const cutoff = new Date(Date.now() - 48 * 3600e3).toISOString().slice(0, 10);
  const fresh = data.news.filter(n => !n.thin && !NEWS_CANON[n.slug] && String(n.date).slice(0, 10) >= cutoff);
  write('news-sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${fresh.map(n => `  <url><loc>${SITE}${n.path}</loc><news:news><news:publication><news:name>Darts aktuell</news:name><news:language>de</news:language></news:publication><news:publication_date>${String(n.date).slice(0, 10)}</news:publication_date><news:title>${esc(n.title)}</news:title></news:news></url>`).join('\n')}
</urlset>
`);
  console.log(`News-Sitemap: ${fresh.length} Artikel der letzten 48 h`);
}

// WM-Spielplan (inkl. Turnierkalender) – Paarungen fest eingebaut, news.js aktualisiert live
const dayOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
const timeOf = iso => new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
// Spiel-Karten wie auf der Startseite (Flaggen, Spieler untereinander) – für Spielplan DE/EN/NL (12.12.2026)
const { flagSvg: FSVG } = await import('./v2.mjs');
const CTRY_ALL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
const MC_L = { de: { done: 'Beendet', live: 'Live', uhr: ' Uhr', day: { weekday: 'short', day: 'numeric', month: 'numeric' } }, en: { done: 'Finished', live: 'Live', uhr: '', day: { weekday: 'short', day: 'numeric', month: 'short' } }, nl: { done: 'Afgelopen', live: 'Live', uhr: ' uur', day: { weekday: 'short', day: 'numeric', month: 'short' } } };
const { matchPath: MATCH_PATH } = await import('./runde5.mjs');
const mCards = (rows, o = {}) => {
  const lang = o.lang || 'de', X = MC_L[lang] || BX(lang).mc, tz = o.tz || TZ, loc = o.locale || 'de-DE', rt = o.rt || {};
  const tm = iso => new Date(iso).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', timeZone: tz });
  const fl = n => CTRY_ALL[n] ? FSVG(CTRY_ALL[n], lang, 'lt-f') : '<span class="lt-f lt-f0" aria-hidden="true"></span>';
  const nm = n => n && !/^(tbd|tba)$/i.test(n) ? `<a href="${PL_BASE[lang]}${slugify(n)}/">${esc(n)}</a>` : esc(n || '–');
  return `<ol class="lt-list mc-list">${rows.map(m => {
    const done = m.sets1 != null && m.sets2 != null, live = !done && m.live_s1 != null && m.live_s2 != null;
    const st = done ? 'done' : live ? 'live' : 'next';
    const s1 = done ? m.sets1 : live ? m.live_s1 : '–', s2 = done ? m.sets2 : live ? m.live_s2 : '–';
    const w1 = done && m.sets1 > m.sets2, w2 = done && m.sets2 > m.sets1;
    const de = lang === 'de' && (GER.has(m.player1) || GER.has(m.player2));
    const when = (o.showDay ? new Date(m.starts_at).toLocaleDateString(loc, { ...X.day, timeZone: tz }) + ' · ' : '') + tm(m.starts_at) + X.uhr;
    const badge = done ? `<span class="lt-badge done">${X.done}</span>` : live ? `<span class="lt-badge live"><span class="lt-dot"></span>${X.live}</span>` : '';
    const row = (n, sc, w) => `<div class="lt-pl${w ? ' win' : ''}">${fl(n)}<span class="lt-n">${nm(n)}</span><b class="lt-s">${sc}</b></div>`;
    const mpU = lang === 'de' && !o.noLink ? MATCH_PATH(m, NEWS_DRAW, slugify) : null; // Spielseite (Vorschau/Bericht), Runde 5
    return `<li class="lt-m ${st}${de ? ' de' : ''}"><div class="lt-top mc-top"><span><b>${when}</b> · ${esc(rt[m.round] || m.round || '')}${mpU ? ` · <a class="mc-pg" href="${mpU}">${done ? 'Bericht' : 'Vorschau'}</a>` : ''}</span>${badge}</div>${row(m.player1, s1, w1)}${row(m.player2, s2, w2)}</li>`;
  }).join('')}</ol>`;
};
// Deutsche Spieler (für Hervorhebung in Spielplan/Startseite)
const GER = new Set([...oom.filter(r => r.country === 'de').map(r => r.player), 'Martin Schindler', 'Niko Springer', 'Ricardo Pietreczko', 'Gabriel Clemens', 'Max Hopp', 'Lukas Wenig', 'Kai Gotthardt', 'Dominik Gruellich', 'Arno Merk', 'Maximilian Czerwinski', 'Florian Hempel', 'Dragutin Horvat', 'Pascal Rupprecht', 'Leon Weber', 'Daniel Klose', 'Paul Krohne']);
let staticMatches = '', gerStatic = '';
const TV_DE = 'Sport1 (Free-TV) & DAZN';
const SESS_L = { Nachmittag: 'Nachmittags-Session', Abend: 'Abend-Session' };
const lk = m => m.lock_at || m.starts_at; // Session-/Tippschluss-Zeit (Anwurfzeiten je Spiel sind nur ungefähr)
const sessOf = iso => (+new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', hour12: false, timeZone: TZ }).slice(0, 2)) < 17 ? 'Nachmittag' : 'Abend';
const plLink = n => { const de = GER.has(n) ? ' <span class="flag" title="Deutschland">DE</span>' : ''; return (n && !/^(tbd|tba)$/i.test(n) ? `<a class="pl-link" href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n || 'offen')) + de; };
const dayLabel = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const matchRow = m => { const done = m.sets1 != null && m.sets2 != null, de = GER.has(m.player1) || GER.has(m.player2);
  return `<tr${de ? ' class="de"' : ''}><td>${timeOf(m.starts_at)}</td><td>${esc(m.round)}</td><td>${plLink(m.player1)}</td><td>${done ? `${m.sets1}:${m.sets2}` : '–:–'}</td><td>${plLink(m.player2)}</td></tr>`; };
const sessTable = rows => mCards(rows);
if (data.matches.length) {
  const days = [...new Set(data.matches.map(m => dayOf(m.starts_at)))].sort();
  const gerM = data.matches.filter(m => GER.has(m.player1) || GER.has(m.player2));
  const gerBox = gerM.length ? `<div class="wm-ger"><h2>Die Deutschen bei der WM</h2>${mCards(gerM, { showDay: true })}<p class="wm-tv">TV: ${TV_DE}</p></div>` : '';
  const today0 = dayOf(new Date().toISOString()); // heutigen Spieltag hervorheben, damit man nicht durch alle Tage scrollen muss (23.12.2026)
  const nav = `<div class="wm-days" role="navigation" aria-label="Spieltage">${days.map(d => d === today0 ? `<a class="on" aria-current="date" href="#tag-${d}">Heute</a>` : `<a href="#tag-${d}">${new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })}</a>`).join('')}</div>`;
  gerStatic = gerBox ? `<div class="wrap">${gerBox}</div>` : '';
  staticMatches = `<div class="wrap"><h2>Alle Paarungen nach Sessions</h2><p>Alle Zeiten in deutscher Zeit. Die Anwurfzeiten der einzelnen Spiele sind ungefähre Angaben der PDC – je nach Spieldauer geht es etwas früher oder später los. Tippschluss ist für alle Spiele einer Session der Session-Beginn. Live im TV: <b>${TV_DE}</b>. Deutsche Spieler sind markiert.</p>${nav}${days.map(d => {
    const rows = data.matches.filter(m => dayOf(m.starts_at) === d).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    const sess = ['Nachmittag', 'Abend'].map(S => [S, rows.filter(m => sessOf(m.starts_at) === S)]).filter(([, r]) => r.length);
    return `<h3 id="tag-${d}">${dayLabel(d)}</h3>${sess.map(([S, r]) => `<h4 class="wm-sess">${SESS_L[S]} ab ${timeOf(lk(r[0]))} Uhr · ${TV_DE}</h4>${sessTable(r)}`).join('')}`;
  }).join('')}</div>`;
}
// WM-Auslosung (data/draw.json) – solange noch kein Spielplan nach Sessions in `matches` steht
let DRAW = null; try { DRAW = JSON.parse(rd('data/draw.json')); } catch (e) {}
if (DRAW) for (const g of DRAW.german || []) GER.add(g);
// Spielseiten gibt es in drei Sprachen: Sprach-Verweise (hreflang) vorab eintragen
const { wmIntl, WM_MATCH_BASE } = await import('./wm-intl.mjs');
if (DRAW) for (const t of DRAW.ties) { const s = `${slugify(t.p1)}-vs-${slugify(t.p2)}/`; ALT[WM_MATCH_BASE.de + s] = altOf(l => WM_MATCH_BASE[l] + s); }
const drawOpp = n => { if (!DRAW) return null; const t = DRAW.ties.find(t => t.p1 === n || t.p2 === n); return t ? (t.p1 === n ? t.p2 : t.p1) : null; };
let drawHtml = '';
if (DRAW) {
  const tie = t => { const de = GER.has(t.p1) || GER.has(t.p2); return `<li${de ? ' class="de"' : ''}><span class="dn">${t.n}</span>${t.seed ? `<span class="seed">(${t.seed})</span> ` : ''}${plLink(t.p1)} <i>vs</i> ${plLink(t.p2)} <a class="dv" href="/darts-wm/${slugify(t.p1)}-vs-${slugify(t.p2)}/">Vorschau</a></li>`; };
  const gerT = DRAW.ties.filter(t => GER.has(t.p1) || GER.has(t.p2));
  const secs = Array.from({ length: 16 }, (_, i) => DRAW.ties.slice(i * 4, i * 4 + 4));
  drawHtml = `<div class="wrap draw"><h2>WM-Auslosung: alle 64 Duelle der 1. Runde</h2>
<p>Ausgelost am Montag, 30. November 2026. Gesetzte Spieler mit Setzplatz in Klammern. Wann welches Spiel läuft, steht im <a href="/darts-wm-spielplan/">WM-Spielplan</a> mit deutscher Uhrzeit. TV: ${TV_DE}.</p>
<div class="draw-ger"><h3>Die ${gerT.length > 8 ? 'neun' : gerT.length} Duelle mit deutscher Beteiligung</h3><ul class="draw-list">${gerT.map(tie).join('')}</ul></div>
${[0, 1, 2, 3].map(q => `<details class="draw-q"><summary><b>${q + 1}. Viertel</b><span>16 Duelle · Blöcke ${q * 4 + 1}–${q * 4 + 4}</span></summary><div class="draw-grid">${secs.slice(q * 4, q * 4 + 4).map((s, j) => `<div class="draw-sec"><h3>Viertel ${q + 1} · Block ${q * 4 + j + 1}</h3><ul class="draw-list">${s.map(tie).join('')}</ul></div>`).join('')}</div></details>`).join('')}
<script>/* Viertel am Desktop aufgeklappt, am Handy zu (23.12.2026) */ if (matchMedia('(min-width: 900px)').matches) document.querySelectorAll('.draw-q').forEach(d => d.open = true);</script>
<p class="note">Im Turnierbaum treffen die Sieger der Duelle 1 und 2, 3 und 4 usw. in der 2. Runde aufeinander.</p></div>`;
  if (!staticMatches) staticMatches = drawHtml;
  write('darts-wm-auslosung/index.html', page(
    { title: 'Darts-WM 2027 Auslosung: alle Paarungen der 1. Runde | Darts aktuell', desc: 'Die komplette Auslosung der Darts-WM 2027: alle 64 Erstrunden-Duelle, Gegner der deutschen Spieler Schindler, Springer, Clemens, Pietreczko, Hopp und Co. sowie die möglichen Wege ins Finale.', url: '/darts-wm-auslosung/',
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-WM Auslosung', '/darts-wm-auslosung/']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
        { '@type': 'Question', name: 'Gegen wen spielt Luke Littler in der 1. Runde der Darts-WM 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Titelverteidiger Luke Littler trifft in der 1. Runde auf Christian Kist.' } },
        { '@type': 'Question', name: 'Gegen wen spielen die deutschen Spieler bei der Darts-WM 2027?', acceptedAnswer: { '@type': 'Answer', text: gerT.map(t => `${t.p1} gegen ${t.p2}`).join(', ') + '.' } },
        { '@type': 'Question', name: 'Wann wurde die Darts-WM 2027 ausgelost?', acceptedAnswer: { '@type': 'Answer', text: 'Die Auslosung fand am Montag, 30. November 2026 statt. Die WM läuft vom 11. Dezember 2026 bis 3. Januar 2027 im Alexandra Palace.' } }] }] },
    intro('Darts-WM 2027 <span>Auslosung</span>', 'Alle 64 Erstrunden-Duelle der Weltmeisterschaft im Ally Pally – mit den Gegnern der neun deutschen Spieler.', crumbNav([['Startseite', '/'], ['Darts-WM Auslosung', '/darts-wm-auslosung/']]), ['/darts-wm-auslosung/', 'Darts-WM 2027: die komplette Auslosung'])
    + `<section class="band">${drawHtml}</section><section class="band"><div class="wrap">${tippPromo}<p><a class="btn-y" href="/darts-wm-spielplan/">Zum WM-Spielplan</a></p></div></section>`,
    ['app']
  ));
  pages.push({ url: '/darts-wm-auslosung/', pri: '0.9', freq: 'daily' });
}
const { wmExtra } = await import('./wm-extra.mjs');
const { flagSvg } = await import('./v2.mjs');
const WMX = wmExtra({ DRAW, data, oom, GER, esc, slugify, write, page, intro, crumbNav, crumbs, pages, tippPromo, TV_DE, TZ, SITE, money, flagSvg, countries: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8')) });

// Darts-Adventskalender (data/advent.json): Türchen öffnen sich nach deutschem Datum
try {
  const ADV = JSON.parse(rd('data/advent.json'));
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: TZ }); // JJJJ-MM-TT
  const [yy, mm, dd] = today.split('-').map(Number);
  const openUpTo = mm === 12 ? dd : (mm === 1 || (mm === 11 && dd < 1) ? 24 : 0);
  const open = ADV.filter(f => f.d <= Math.min(openUpTo, 24));
  const doors = ADV.map(f => f.d <= openUpTo ? `<details class="adv-d open" id="tuer-${f.d}"${f.d === Math.min(openUpTo, 24) ? ' open' : ''}><summary><span class="adv-n">${f.d}</span>${esc(f.q)}</summary><p class="adv-big">${esc(f.big)}</p><p>${esc(f.a)}</p><p class="note">${esc(f.note)}</p></details>` : `<div class="adv-d shut"><span class="adv-n">${f.d}</span><span>öffnet am ${f.d}. Dezember</span></div>`).join('');
  write('darts-adventskalender/index.html', page(
    { title: 'Darts-Adventskalender 2026: jeden Tag ein Darts-Fakt | Darts aktuell', desc: 'Der Darts-Adventskalender bis zur WM: 24 Türchen mit kuriosen Fakten – wie viel Bier im Ally Pally fließt, warum die 169 nicht geht und wer den ersten Neun-Darter warf.', url: '/darts-adventskalender/',
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-Adventskalender', '/darts-adventskalender/']]), ...(open.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: open.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : [])] },
    intro('Darts-<span>Adventskalender</span>', 'Jeden Tag im Dezember ein neues Türchen mit einem kuriosen oder überraschenden Darts-Fakt – bis Heiligabend.', crumbNav([['Startseite', '/'], ['Darts-Adventskalender', '/darts-adventskalender/']]), ['/darts-adventskalender/', 'Darts-Adventskalender: jeden Tag ein Darts-Fakt'])
    + `<section class="band"><div class="wrap"><div class="adv">${doors}</div><p class="note">Auch auf <a data-social="instagram" href="https://www.instagram.com/darts_aktuell_com/" target="_blank" rel="noopener">Instagram</a> und <a data-social="tiktok" href="https://www.tiktok.com/@darts_aktuell_com" target="_blank" rel="noopener">TikTok</a>: @darts_aktuell_com – jeden Tag ein neues Türchen.</p>${tippPromo}</div></section>`, ['app']));
  pages.push({ url: '/darts-adventskalender/', pri: '0.7', freq: 'daily' });
} catch (e) { console.log('Adventskalender übersprungen:', e.message); }
const tippCta = (href, b, sub, btn) => `<section class="band promo-band"><div class="wrap"><aside class="promo tipp-cta"><div><b>${b}</b><span>${sub}</span></div><a class="btn-r" href="${href}">${btn}</a></aside></div></section>`;
write('darts-wm-spielplan/index.html', page(
  { title: 'Darts-WM 2027 Spielplan: alle Termine, Uhrzeiten & Ergebnisse | Darts aktuell', desc: 'Der komplette Spielplan der PDC Darts-WM 2027 im Ally Pally (11.12.2026 – 3.1.2027): alle Runden, Sessions mit deutschen Uhrzeiten, Paarungen und Ergebnisse.', url: '/darts-wm-spielplan/',
    ld: [crumbs([['Darts aktuell', '/'], ['Darts-WM Spielplan', '/darts-wm-spielplan/']]),
      { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', sport: 'Darts',
        location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, image: SITE + '/img/og.png', subEvent: wmSubEvents() }] },
  intro('Darts-WM 2027 <span>Spielplan</span>', 'Alle Runden, Sessions und Uhrzeiten (deutsche Zeit) der Weltmeisterschaft im Alexandra Palace – mit Paarungen und Ergebnissen, sobald sie feststehen.', crumbNav([['Startseite', '/'], ['Darts-WM Spielplan', '/darts-wm-spielplan/']]), ['/darts-wm-spielplan/', 'Darts-WM 2027: kompletter Spielplan mit deutschen Uhrzeiten und Ergebnissen 🎯'])
  + tippCta('/darts-tippspiel/', '🎯 Jetzt mittippen – die WM läuft!', 'Kostenlos und ohne Abo: Tipp die Spiele aus dem Spielplan und kletter ins Live-Ranking. Jeden Tag neue Spiele bis zum Finale am 3. Januar.', 'Jetzt mittippen')
  + (staticMatches ? `<section class="band" id="sessions">${staticMatches}</section>` : '') + wmFirst(section('spielplan')) + (gerStatic ? `<section class="band">${gerStatic}</section>` : '') + `<section class="band"><div class="wrap">${tippPromo}</div></section>` + section('turniere'),
  ['app', 'db', 'news']
));
pages.push({ url: '/darts-wm-spielplan/', pri: '0.9', freq: 'hourly' });
// Tippspiel-Tabelle: alle Mitspieler aus allen Tipprunden (12.12.2026, Wunsch Jonas)
write('darts-tippspiel/tabelle/index.html', page(
  { title: 'Darts Tippspiel Tabelle: alle Mitspieler der Oche-Liga | Darts aktuell', desc: 'Die komplette Tabelle des Darts-Tippspiels: alle Mitspieler aus allen Tipprunden mit Punkten, exakten Tipps und Bonuspunkten – live zur Darts-WM 2027.', url: '/darts-tippspiel/tabelle/',
    ld: [crumbs([['Darts aktuell', '/'], ['Darts Tippspiel', '/darts-tippspiel/'], ['Tabelle', '/darts-tippspiel/tabelle/']])] },
  intro('Tippspiel <span>Tabelle</span>', 'Alle Mitspieler der Oche-Liga aus allen Tipprunden in einer Rangliste – mit Punkten, exakten Ergebnissen und Bonuspunkten. Die Tabelle aktualisiert sich nach jedem Ergebnis von selbst.', crumbNav([['Startseite', '/'], ['Tippspiel', '/darts-tippspiel/'], ['Tabelle', '/darts-tippspiel/tabelle/']]), ['/darts-tippspiel/tabelle/', 'Darts Tippspiel: die komplette Tabelle aller Mitspieler 🎯'])
  + `<section class="band"><div class="wrap"><div id="lbAll" class="lb-all"><p class="note">Tabelle wird geladen …</p></div>
<p class="note lb-help">Punkte: exakt richtiges Ergebnis, richtiger Sieger und Bonusfragen – die Regeln stehen im <a href="/darts-tippspiel/#konto">Tippspiel unter „Profil“</a>. Eigene Tipprunden mit Freunden siehst du im Tippspiel unter „Tabelle“.</p>
<p class="lb-cta"><a class="btn-r" href="/darts-tippspiel/">Jetzt mittippen</a> <a class="btn-y" href="/darts-wm-spielplan/">WM-Spielplan</a></p>${tippPromo}</div></section>`,
  ['app', 'db', 'tabelle']
));
pages.push({ url: '/darts-tippspiel/tabelle/', pri: '0.7', freq: 'hourly' });


// Tippspiel: fester Inhalt unter dem Spiel – zum Nachlesen und damit Suchmaschinen die Seite verstehen
let tpTours = [], tpBonus = [];
try { [tpTours, tpBonus] = await Promise.all([rest('tournaments?select=*&order=starts_on'), rest('bonus_questions?select=*&order=sort')]); } catch (err) { console.warn('Tippspiel-Infos nicht geladen:', err.message); }
const tpNow = new Date().toISOString();
// Live-Zahlen fürs Tippspiel (Mitspieler, Tipps, Top 10) – nur lesend; der 30-Minuten-Build hält sie aktuell
const { loadTippLive, tippLiveBlocks } = await import('./tipp-live.mjs');
let TP_LIVE = null;
try { TP_LIVE = await loadTippLive({ URL_, KEY }); console.log(`Tippspiel live: ${TP_LIVE.players} Mitspieler, ${TP_LIVE.tips} Tipps, Top ${TP_LIVE.top.length}`); } catch (err) { console.warn('Tippspiel-Live-Zahlen nicht geladen:', err.message); }
const tpLiveFor = (lang, rt, tableUrl, schedUrl) => tippLiveBlocks({ live: TP_LIVE, matches: data.matches, mCards, esc, lang, rt, wmId: tpWm ? tpWm.id : null, waInvite: waInvite(lang), tableUrl, schedUrl });
const tpWm = tpTours.find(t => /wm/i.test(t.slug || '') || /WM/.test(t.name || '')) || tpTours[0];
const tpWmBonus = tpWm ? tpBonus.filter(q => q.tournament_id === tpWm.id) : [];
const tpLater = tpTours.filter(t => t !== tpWm && t.ends_on >= tpNow.slice(0, 10));
const tpSpan = t => t.starts_on === t.ends_on ? fmtDate(t.starts_on) : `${fmtDate(t.starts_on)} bis ${fmtDate(t.ends_on)}`;
const TPL_DE = tpLiveFor('de', {}, '/darts-tippspiel/tabelle/', '/darts-wm-spielplan/');
const tpFaq = [...TPL_DE.faq,
  ['Ist das Darts Tippspiel kostenlos?', 'Ja. Die Teilnahme kostet nichts, es gibt keinen Einsatz und keine Geldgewinne. Es geht um die Ehre und um den Platz in der Tabelle.'],
  ['Wie melde ich mich an?', 'Mit deinem Google-Konto oder mit einem Login-Link, den du per E-Mail bekommst. Ein Passwort gibt es nicht. Danach wählst du einen Spielernamen für die Tabelle. Du kannst auch zuerst tippen und dich danach anmelden, deine Tipps bleiben so lange vorgemerkt.'],
  ['Bis wann kann ich tippen?', 'Bis zum Beginn der Session, in der das Spiel stattfindet. Bis dahin kannst du deinen Tipp beliebig oft ändern.'],
  ['Wie werden die Punkte berechnet?', 'Das exakte Ergebnis bringt 4 Punkte. Stimmt der Sieger und liegt die Differenz nur um 1 daneben, gibt es 3 Punkte. Der richtige Sieger allein bringt 2 Punkte, ein falscher Sieger 0 Punkte. Dazu kommen die Punkte aus den Bonusfragen.'],
  ['Kann ich mit Freunden eine eigene Tipprunde spielen?', 'Ja. Du gründest eine Tipprunde, teilst den Einladungslink zum Beispiel per WhatsApp, und ihr bekommt eine eigene Tabelle. Deine Tipps gibst du nur einmal ab, sie zählen in allen deinen Tipprunden.'],
  ['Kann ich die Tipps der anderen sehen?', 'Ja, sobald das jeweilige Spiel begonnen hat. Vorher bleiben alle Tipps verdeckt.'],
  ['Welche Turniere kann ich tippen?', `Zuerst die Darts-WM 2027 im Alexandra Palace.${tpLater.length ? ' Danach folgen ' + tpLater.map(t => t.name).join(', ') + '.' : ' Danach folgen weitere große PDC-Turniere.'} Jedes Turnier hat eine eigene Tabelle, die Gesamtwertung zählt alle zusammen.`],
  ['Gibt es das Tippspiel als App?', 'Das Tippspiel läuft im Browser auf Handy, Tablet und Laptop. Auf dem Handy kannst du die Seite zum Startbildschirm hinzufügen, dann öffnet sie sich wie eine App.'],
  ['Ist das wie Kicktipp, nur für Darts?', 'Vom Prinzip her ja: Spieltag für Spieltag tippen, Tipprunden mit eigener Tabelle, Tipps der anderen nach dem Anwurf. Hier ist alles auf Darts zugeschnitten, mit Satzergebnissen, dem WM-Spielplan und Bonusfragen.']
];
const tpGuide = `<section class="band tp-guide"><div class="wrap prose">
<h2>So funktioniert das Darts Tippspiel</h2>
<ol class="steps3">
<li><b>Ergebnis tippen:</b> Für jedes Spiel wählst du das Ergebnis in Sätzen, zum Beispiel 3:1. Wähle die Ergebnisse des Spieltags und speichere alle mit einem Knopf.</li>
<li><b>Anmelden:</b> Mit Google oder per Login-Link an deine E-Mail-Adresse, ganz ohne Passwort. Du kannst auch erst tippen und dich danach anmelden.</li>
<li><b>Punkte sammeln:</b> Nach jedem Spiel rechnet die Tabelle automatisch neu. Wer an einem Turniertag die meisten Punkte holt, ist Spieltagssieger.</li>
<li><b>Freunde einladen:</b> Gründe eine Tipprunde und teile den Link per WhatsApp. Ihr bekommt eure eigene Tabelle.</li>
</ol>
<p><a class="btn-r" href="#tipp">Jetzt tippen</a></p>
<h2>Punkte im Dart Tippspiel</h2>
<p>Getippt wird das genaue Ergebnis in Sätzen, bei Turnieren im Leg-Modus in Legs.</p>
<div class="oom-wrap"><table class="oom"><thead><tr><th>Dein Tipp</th><th>Ergebnis</th><th>Punkte</th><th>Warum</th></tr></thead><tbody>
<tr><td>3:1</td><td>3:1</td><td><b>4</b></td><td>exaktes Ergebnis</td></tr>
<tr><td>3:1</td><td>3:2 oder 3:0</td><td><b>3</b></td><td>richtiger Sieger, Differenz um 1 daneben</td></tr>
<tr><td>3:0</td><td>3:2</td><td><b>2</b></td><td>richtiger Sieger</td></tr>
<tr><td>3:1</td><td>1:3</td><td><b>0</b></td><td>falscher Sieger</td></tr>
</tbody></table></div>
<p>Bei Punktgleichheit liegt vorn, wer mehr exakte Ergebnisse getroffen hat. Tippschluss ist für jedes Spiel der Beginn seiner Session. Bis dahin kannst du deinen Tipp ändern, danach sehen alle die Tipps der anderen.</p>
${tpWmBonus.length ? `<h2>Bonusfragen zur Darts-WM</h2>
<p>Zusätzlich zu den Spielen gibt es Bonusfragen. Die Punkte dafür werden am Ende des Turniers vergeben.</p>
<ul>${tpWmBonus.map(q => `<li>${esc(q.question)} <b>${q.points} Punkte</b></li>`).join('')}</ul>
<p><a href="#bonus">Bonusfragen beantworten</a></p>` : ''}
<h2>So funktionieren Tipprunden</h2>
<p>Eine Tipprunde ist deine private Liga. Du gibst ihr einen Namen und bekommst einen Einladungslink und einen Code mit acht Zeichen. Wer dem Link folgt und sich anmeldet, ist automatisch dabei. Tabelle und Spieltagsübersicht zeigen dann nur eure Runde.</p>
<p>Getippt wird trotzdem nur einmal: Deine Tipps zählen in allen deinen Tipprunden und in der Wertung aller Mitspieler. Eine Tipprunde gilt für alle Turniere der Saison.</p>
${tpTours.length ? `<h2>Diese Turniere kannst du tippen</h2>
<div class="oom-wrap"><table class="oom"><thead><tr><th>Turnier</th><th>Zeitraum</th><th>Getippt wird in</th></tr></thead><tbody>${tpTours.filter(t => t.ends_on >= tpNow.slice(0, 10)).map(t => `<tr><td><b>${esc(t.name)}</b></td><td>${tpSpan(t)}</td><td>${t.unit === 'legs' ? 'Legs' : 'Sätzen'}</td></tr>`).join('')}</tbody></table></div>
<p>Jedes Turnier hat eine eigene Tabelle. Die Gesamtwertung zählt alle Turniere zusammen.</p>` : ''}
<h2>Termine der Darts-WM 2027</h2>
<ul>
<li><b>Start:</b> Freitag, 11. Dezember 2026, 20:00 Uhr im Alexandra Palace in London</li>
<li><b>Feld:</b> 128 Spieler, alle starten in der 1. Runde</li>
<li><b>Spielfrei:</b> 24. bis 26. Dezember und Silvester</li>
<li><b>Finale:</b> Sonntag, 3. Januar 2027</li>
</ul>
<p>Mehr zur WM: <a href="/darts-wm-spielplan/">Spielplan mit deutschen Uhrzeiten</a>, <a href="/darts-wm-auslosung/">Auslosung</a>, <a href="/darts-wm-turnierbaum/">Turnierbaum</a>, <a href="/darts-wm-deutsche-spieler/">deutsche Spieler</a> und <a href="/darts-wm-preisgeld/">Preisgeld</a>.</p>
<h2>Häufige Fragen zum Darts Tippspiel</h2>
<div class="faq">${tpFaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>`;
const tpLd = [crumbs([['Darts aktuell', '/'], ['Darts Tippspiel', '/darts-tippspiel/']]),
  { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Oche-Liga – das Darts Tippspiel', url: SITE + '/darts-tippspiel/', applicationCategory: 'GameApplication', operatingSystem: 'Browser', inLanguage: 'de-DE', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: TPL_DE.dateModified, mainEntity: tpFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Darts Tippspiel WM 2027', url: SITE + '/darts-tippspiel/', inLanguage: 'de-DE', dateModified: TPL_DE.dateModified }];

write('darts-tippspiel/index.html', page(
  { title: 'Darts Tippspiel WM 2027: kostenlos tippen mit Live-Tabelle | Darts aktuell', desc: `Kostenloses Darts Tippspiel zur WM 2027${TP_LIVE && TP_LIVE.players ? ` mit ${TP_LIVE.players} Mitspielern` : ''}: Ergebnisse tippen, Live-Tabelle verfolgen und eine eigene Tipprunde für Dartclub, Büro oder Freunde gründen. Ohne Einsatz.`, url: '/darts-tippspiel/', ld: tpLd },
  intro('Darts Tippspiel zur WM 2027: die <span>Oche-Liga</span>', `${TPL_DE.introAdd ? esc(TPL_DE.introAdd) + ' ' : ''}Kostenloses Darts Tippspiel zur WM im Ally Pally: Ergebnis mit einem Fingertipp tippen, Punkte sammeln und in der eigenen Tipprunde gegen Freunde, Dartclub oder Kollegen antreten. Ohne Einsatz, ohne Passwort.`, crumbNav([['Startseite', '/'], ['Darts Tippspiel', '/darts-tippspiel/']]), ['/darts-tippspiel/', 'Tipp mit mir in der Oche-Liga – Darts-WM 2027 und mehr, kostenloses Tippspiel mit eigener Tipprunde 🎯']).replace('</p></div>', `</p><div class="cta-join">${waInvite('de')}<a class="btn-forum" href="/darts-tippspiel/forum/">💬 Tipprunden-Forum</a></div>${TPL_DE.stats}</div>`)
  + section('tippspiel') + TPL_DE.body + tpGuide,
  ['db', 'tipp']
));
pages.push({ url: '/darts-tippspiel/', pri: '0.9', freq: 'daily' });
// Foren (22.12.2026): Tipprunden-Forum (Button bei der Oche-Liga) und Verbesserungsvorschläge (Über uns)
const forumPage = (url, title, desc, h1, text, crumbsL, board) => {
  write(url.slice(1) + 'index.html', page({ title, desc, url, ld: [crumbs(crumbsL.map(([n, u], i) => [i ? n : 'Darts aktuell', u]))] }, // Brotkrumen auch als Markup (23.12.2026)
    intro(h1, text, crumbNav(crumbsL)) + `<section class="band"><div class="wrap"><div id="forum" class="forum" data-board="${board}"><noscript>Für das Forum wird JavaScript benötigt.</noscript></div></div></section>`,
    ['db', 'forum']).replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">'));
  // Runde 5 (24.12.2026): Die Beiträge lädt erst forum.js im Browser (Themen nur als #t123), für Suchmaschinen ist die Seite leer –
  // und Gäste sehen derzeit einen Supabase-Fehler. Daher noindex,follow und nicht in der Sitemap, bis Beiträge im HTML stehen.
};
forumPage('/darts-tippspiel/forum/', 'Tipprunden-Forum: Darts-WM Tippspiel diskutieren | Darts aktuell', 'Das Forum zur Oche-Liga: über Tipps, Ergebnisse und die Tabelle diskutieren, Tipprunden-Mitglieder finden und Fragen zum Darts Tippspiel stellen.',
  'Tipprunden-<span>Forum</span>', 'Diskutier mit den anderen Tippern über Spiele, Tipps und die Tabelle – oder stell eine Frage zum Tippspiel. Schreiben mit deinem Tippspiel-Konto.',
  [['Startseite', '/'], ['Darts Tippspiel', '/darts-tippspiel/'], ['Forum', '/darts-tippspiel/forum/']], 'tippspiel');
forumPage('/forum/', 'Verbesserungsvorschläge für Darts aktuell – Forum | Darts aktuell', 'Was fehlt, was nervt, was wünschst du dir? Schlag Verbesserungen für dartsaktuell.com vor und stimm für die Ideen der anderen ab.',
  'Deine <span>Vorschläge</span>', 'Was fehlt dir auf Darts aktuell, was können wir besser machen? Schreib deinen Vorschlag oder gib bestehenden Ideen einen Daumen hoch – wir lesen alles und markieren, was geplant und umgesetzt ist.',
  [['Startseite', '/'], ['Über uns', '/ueber-uns/'], ['Verbesserungsvorschläge', '/forum/']], 'feedback');
// Tippabgabe: nur Anmeldung + Tippen, ohne Erklärungen drumherum (20.12.2026, Wunsch Jonas)
write('darts-tippspiel/tippabgabe/index.html', page(
  { title: 'Tippabgabe – Darts Tippspiel WM 2027 | Darts aktuell', desc: 'Schnell zur Tippabgabe: anmelden, Ergebnisse der Darts-WM tippen und mit einem Knopf speichern.', url: '/darts-tippspiel/tippabgabe/' },
  section('tippspiel').replace('<section class="band tp" id="tippspiel"><div class="wrap">', '<section class="band tp tp-only" id="tippspiel"><div class="wrap"><h1 class="tpo-h">Tipp<span>abgabe</span></h1>').replace(/<div class="tp-head">[\s\S]*?<\/div>\n/, ''),
  ['db', 'tipp']
).replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">'));

// Scorer
write('darts-punkte-rechner/index.html', page(
  { title: 'Darts Punkte-Rechner online: 501 & 301 zählen mit Checkout-Hilfe | Darts aktuell', desc: 'Kostenloser Darts Punkte-Rechner (Scorer) im Browser: 501 oder 301 für zwei Spieler zählen, Würfe direkt auf der Scheibe antippen, mit Average und Checkout-Vorschlägen. Ohne Anmeldung.', url: '/darts-punkte-rechner/',
    ld: [crumbs([['Darts aktuell', '/'], ['Punkte-Rechner', '/darts-punkte-rechner/']]),
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Darts Punkte-Rechner', url: SITE + '/darts-punkte-rechner/', applicationCategory: 'SportsApplication', operatingSystem: 'Browser', inLanguage: 'de-DE', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } }] },
  intro('Darts Punkte-Rechner <span>online</span>', 'Zähl deine Legs direkt im Browser: Spielmodus wählen, Würfe auf der Scheibe antippen – Rest, Average und der passende Checkout werden automatisch angezeigt.', crumbNav([['Startseite', '/'], ['Punkte-Rechner', '/darts-punkte-rechner/']]), ['/darts-punkte-rechner/', 'Kostenloser Darts Punkte-Rechner fürs Handy: 501/301 zählen mit Checkout-Hilfe 🎯'])
  + section('spiel'),
  ['app']
));
// alte Adresse leitet weiter
write('darts-scorer/index.html', '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Weitergeleitet – Punkte-Rechner | Darts aktuell</title><meta name="robots" content="noindex"><link rel="canonical" href="https://dartsaktuell.com/darts-punkte-rechner/"><meta http-equiv="refresh" content="0; url=/darts-punkte-rechner/"><script>location.replace(\'/darts-punkte-rechner/\'+location.search+location.hash)</script></head><body><p><a href="/darts-punkte-rechner/">Zum Punkte-Rechner</a></p></body></html>');
pages.push({ url: '/darts-punkte-rechner/', pri: '0.8', freq: 'monthly' });

// Autoscoring mit der Handykamera (Beta, seit 28.12.2026)
{
  const AS_FAQ = [
    ['Wie funktioniert das Darts-Autoscoring mit dem Handy?', 'Die Handykamera filmt die Scheibe. Nach jedem Wurf vergleicht die Seite das Bild mit dem Bild davor, findet den neuen Dart und rechnet über die Kalibrierung aus, in welchem Feld die Spitze steckt. Ziehst du die Darts, erkennt sie das und der nächste Spieler ist dran.'],
    ['Brauche ich eine App oder ein Konto?', 'Nein. Das Autoscoring läuft direkt im Browser, kostenlos und ohne Anmeldung. Du kannst die Seite aber als Web-App auf den Startbildschirm legen.'],
    ['Wird mein Kamerabild hochgeladen?', 'Nein. Die Auswertung passiert komplett auf deinem Gerät. Es wird kein Bild gespeichert oder übertragen – nur die Kalibrierung und deine Einstellungen bleiben im Browser.'],
    ['Wie genau ist die Erkennung?', 'Mit einer einzigen Kamera ist die Erkennung nicht perfekt – vor allem bei Darts direkt an Draht-Kanten oder wenn ein Dart einen anderen verdeckt. Deshalb kannst du jeden Wurf mit einem Fingertipp korrigieren. Am besten klappt es mit gutem, gleichmäßigem Licht und einem Handy, das fest steht.'],
    ['Wo stelle ich das Handy hin?', 'Auf ein Stativ oder einen festen Halter, seitlich oder leicht von unten – nicht in die Wurflinie. Der Abstand ist egal, solange die ganze Scheibe gut zu sehen ist; aus größerer Entfernung hilft der Kamera-Zoom. Nach dem Einrichten darf sich das Handy nicht mehr bewegen.']
  ];
  write('darts-autoscoring/index.html', page(
    { title: 'Darts Autoscoring mit dem Handy – kostenlos im Browser (Beta) | Darts aktuell', desc: 'Darts automatisch zählen nur mit der Handykamera: Scheibe einmal kalibrieren, werfen – Punkte, Rest und Checkout kommen von selbst. Kostenlos, ohne App, ohne Anmeldung.', url: '/darts-autoscoring/',
      ld: [crumbs([['Darts aktuell', '/'], ['Autoscoring', '/darts-autoscoring/']]),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Darts Autoscoring (Handykamera)', url: SITE + '/darts-autoscoring/', applicationCategory: 'SportsApplication', operatingSystem: 'Browser', inLanguage: 'de-DE', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: AS_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
    intro('Darts <span>Autoscoring</span> mit dem Handy', 'Nur dein Handy, keine Extra-Kamera: Kamera an, Scheibe wird automatisch erkannt, werfen – Punkte, Rest und Checkout zählt die Seite automatisch und sagt alles über den Lautsprecher an. Kostenlos und ohne App. <b>Beta</b>: Jeder Wurf lässt sich mit einem Tipp korrigieren.', crumbNav([['Startseite', '/'], ['Autoscoring', '/darts-autoscoring/']]), ['/darts-autoscoring/', 'Darts automatisch zählen nur mit der Handykamera – kostenlos im Browser 🎯📷'])
    + `<section class="band as-band"><div class="wrap"><div id="autoscoring" class="as"><noscript>Für das Autoscoring wird JavaScript benötigt.</noscript></div></div></section>
<section class="band" style="border-top:1px solid var(--line)"><div class="wrap as-guide">
<h2>So richtest du es ein</h2>
<ol class="as-steps">
<li><b>Handy fest aufstellen:</b> egal ob nah oder ein paar Meter weg – auf Stativ oder Halter, seitlich oder leicht von unten, nicht in der Wurflinie. Die ganze Scheibe muss im Bild sein. Steht das Handy weiter weg, holst du die Scheibe mit dem Kamera-Zoom groß ins Bild.</li>
<li><b>Licht:</b> Gleichmäßiges Licht ohne starke Schatten hilft am meisten (z. B. ein <a href="/dart-beleuchtung/">LED-Ring</a>). Flackerndes Licht oder Sonne, die über die Scheibe wandert, stört.</li>
<li><b>Einrichten:</b> Kamera starten – die Seite erkennt die Scheibe automatisch und blendet Ringe und Zahlen ein. Passen die Zahlen zu deiner Scheibe, tippst du auf „Passt“. Sonst drehst du sie mit ◀ ▶ oder setzt die vier Punkte selbst (mit zwei Fingern ins Bild zoomen).</li>
<li><b>Werfen:</b> Nach jedem Dart kurz warten, bis er ruhig steckt – die Seite zeigt das Feld an. Nach drei Darts ziehst du sie raus, dann ist automatisch der nächste Spieler dran.</li>
<li><b>Korrigieren:</b> Falsch erkannt? Tipp auf den Dart und dann auf das richtige Feld. Nicht erkannt? Auf „Eintippen“ und selbst antippen.</li>
<li><b>Ansage:</b> Die Seite sagt an, wer dran ist, jeden Treffer, die Punkte der Aufnahme und was noch fehlt. Ausschalten mit dem 🔊-Knopf. Lautsprecher-Box per Bluetooth verbinden, dann hört man es am Oche.</li>
</ol>
<h2>Häufige Fragen</h2>
${AS_FAQ.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<p>Lieber ganz klassisch zählen? Der <a href="/darts-punkte-rechner/">Punkte-Rechner</a> speichert deine Statistik, der <a href="/checkout-rechner/">Checkout-Rechner</a> zeigt jeden Weg zum Doppel.</p>
<p>Ideen oder Probleme mit dem Autoscoring? Schreib uns im <a href="/forum/">Forum für Verbesserungsvorschläge</a>.</p>
</div></section>`,
    ['autoscoring']
  ));
  pages.push({ url: '/darts-autoscoring/', pri: '0.8', freq: 'monthly' });
}

// Checkout-Rechner + feste Tabelle 2–170 (gleicher Algorithmus wie app.js)
const appSrc = rd('app.js');
const coSrc = appSrc.slice(appSrc.indexOf('const TH=[];'), appSrc.indexOf('const chip='));
const suggest = new Function(coSrc + '; return suggest;')();
const kind = l => l.startsWith('D') || l === 'Bull' ? 'dbl' : l.startsWith('T') ? 'tr' : '';
const rows = [];
for (let v = 170; v >= 2; v--) {
  const r = suggest(v);
  rows.push(`<tr id="finish-${v}"><td><b><a href="/checkout-rechner/${v}/">${v}</a></b></td><td>${r ? r.map(d => `<span class="${kind(d.l)}">${d.l}</span>`).join(' ') : 'kein Finish'}</td><td>${r ? r.length : '–'}</td></tr>`);
}
const bogeys = [169, 168, 166, 165, 163, 162, 159].filter(v => !suggest(v));
write('checkout-rechner/index.html', page(
  { title: 'Darts Checkout-Rechner & Checkout-Tabelle 170 bis 2 | Darts aktuell', desc: 'Darts Checkout-Rechner: für jede Restzahl von 170 bis 2 der beste Weg zum Doppel. Mit kompletter Checkout-Tabelle, Bogey-Numbers und Profi-Finishes wie 170, 167 und 121.', url: '/checkout-rechner/',
    ld: [crumbs([['Darts aktuell', '/'], ['Checkout-Rechner', '/checkout-rechner/']]),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
        { '@type': 'Question', name: 'Was ist das höchste Finish im Darts?', acceptedAnswer: { '@type': 'Answer', text: 'Das höchste Finish ist 170: Triple 20, Triple 20 und Bull (T20 T20 Bull).' } },
        { '@type': 'Question', name: 'Welche Zahlen kann man nicht mit drei Darts checken?', acceptedAnswer: { '@type': 'Answer', text: `Unter 170 lassen sich diese Restzahlen nicht mit drei Darts beenden (Bogey-Numbers): ${bogeys.join(', ')}.` } },
        { '@type': 'Question', name: 'Wie checkt man 121?', acceptedAnswer: { '@type': 'Answer', text: `Ein bewährter Weg für 121 ist ${(suggest(121) || []).map(d => d.l).join(' ')}.` } }] }] },
  intro('Darts <span>Checkout-Rechner</span>', 'Gib deinen Rest ein und sieh sofort den besten Weg zum Doppel. Darunter steht die komplette Checkout-Tabelle von 170 bis 2.', crumbNav([['Startseite', '/'], ['Checkout-Rechner', '/checkout-rechner/']]), ['/checkout-rechner/', 'Darts-Checkout-Rechner: für jeden Rest von 170 bis 2 der beste Weg 🎯'])
  + section('checkout')
  + `<section class="band"><div class="wrap"><h2>Checkout-Tabelle 170 bis 2</h2><p>Empfohlene Wege mit drei Darts. Bevorzugt werden Doppel, die Profis am liebsten spielen (D20, D16, D18) und Wege, bei denen ein Fehlwurf noch ein Finish übrig lässt. Bogey-Numbers ohne Finish: ${bogeys.join(', ')}.</p>
<table class="stack cotable"><thead><tr><th>Rest</th><th>Weg</th><th>Darts</th></tr></thead><tbody>${rows.join('')}</tbody></table></div></section>`,
  ['app']
));
pages.push({ url: '/checkout-rechner/', pri: '0.8', freq: 'monthly' });

// PDC-Weltrangliste
const deTop = oom.filter(r => r.country === 'de');
write('pdc-weltrangliste/index.html', page(
  { title: 'Darts-Weltrangliste aktuell: PDC Order of Merit nach Preisgeld | Darts aktuell', desc: `Die aktuelle PDC-Weltrangliste (Order of Merit): alle Top-128-Spieler mit Preisgeld der letzten zwei Jahre, Auf- und Absteiger und die besten Deutschen. ${oomStand}.`, url: '/pdc-weltrangliste/',
    ld: [crumbs([['Darts aktuell', '/'], ['PDC-Weltrangliste', '/pdc-weltrangliste/']]),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
        { '@type': 'Question', name: 'Wer ist die Nummer 1 der Darts-Weltrangliste?', acceptedAnswer: { '@type': 'Answer', text: oom[0] ? `${oom[0].player} führt die PDC Order of Merit mit ${money(oom[0].prize_k)} Preisgeld an (${oomStand}).` : '' } },
        { '@type': 'Question', name: 'Wie wird die Darts-Weltrangliste berechnet?', acceptedAnswer: { '@type': 'Answer', text: 'Die PDC Order of Merit zählt das Preisgeld aller Ranglistenturniere der letzten zwei Jahre. Jedes gewonnene Pfund zählt, nach zwei Jahren fällt das Preisgeld wieder heraus. Die Top 32 sind bei der WM gesetzt.' } },
        { '@type': 'Question', name: 'Wer ist der beste deutsche Darts-Spieler in der Weltrangliste?', acceptedAnswer: { '@type': 'Answer', text: deTop[0] ? `${deTop[0].player} ist als Nummer ${deTop[0].rank} der bestplatzierte Deutsche (${money(deTop[0].prize_k)}).` : '' } }] }] },
  intro('PDC-Weltrangliste <span>aktuell</span>', `Die Order of Merit nach Preisgeld der letzten zwei Jahre – die offizielle Darts-Weltrangliste. ${oomStand}.`, crumbNav([['Startseite', '/'], ['PDC-Weltrangliste', '/pdc-weltrangliste/']]), ['/pdc-weltrangliste/', 'Die aktuelle Darts-Weltrangliste (PDC Order of Merit) mit allen Preisgeldern 🎯'])
  + `<section class="band"><div class="wrap">
${deTop.length ? `<p class="oom-de"><b>Beste Deutsche:</b> ${deTop.slice(0, 6).map(r => `${esc(r.player)} (${r.rank}.)`).join(' · ')}</p>` : ''}
<div class="oom-wrap"><table class="oom" id="oomTable"><thead><tr><th class="r">Platz</th><th></th><th>Spieler</th><th class="r">Preisgeld</th></tr></thead><tbody id="oomBody">${oom.map(oomRow).join('')}</tbody></table></div>
<p class="note" id="oomStand">${oomStand}. Quelle: <a href="${esc((oomMeta && oomMeta.source_url) || 'https://www.pdc.tv/order-merit')}" rel="noopener" target="_blank">${esc((oomMeta && oomMeta.source) || 'PDC')}</a>. Die Liste wird nach jedem Turnier automatisch aktualisiert.</p>
<h2>So funktioniert die Weltrangliste</h2>
<p>Die PDC rechnet nicht mit Punkten, sondern mit Preisgeld: Alles, was ein Spieler in den letzten zwei Jahren bei Ranglistenturnieren gewonnen hat, zählt – jedes Pfund ist ein Punkt. Nach zwei Jahren fällt das Geld wieder heraus, deshalb muss jeder Spieler seine Ergebnisse vom Vorjahr verteidigen. Die Weltmeisterschaft zahlt mit Abstand am meisten und kann die Rangliste kräftig durcheinanderwirbeln.</p>
<p>Für die <a href="/darts-wm-spielplan/">Darts-WM</a> sind die Top 32 der Order of Merit gesetzt; dazu kommen die besten Spieler der Pro-Tour-Rangliste und internationale Qualifikanten. Wer am Jahresende außerhalb der Top 64 steht, verliert seine Tour Card.</p>
${tippPromo}
</div></section>`,
  ['db', 'news']
));
pages.push({ url: '/pdc-weltrangliste/', pri: '0.9', freq: 'daily' });

/* ---------- Internationale Version: /en/, /nl/ (Texte in scripts/i18n.mjs) und /es/, /fr/ (scripts/lang/*.mjs) ---------- */
let intlNews = [];
try { intlNews = await rest('news_intl?select=*&order=published_at.desc,id.desc&limit=300'); console.log(`Supabase: ${intlNews.length} internationale News`); }
catch (err) { console.warn('Internationale News nicht geladen:', err.message); }
for (const L of Object.values(LANGS)) {
  const C = L.code, T = L.t, P = T.pages, MAP = PATHS[C];
  const loc = (d, o) => new Date(d + 'T12:00:00Z').toLocaleDateString(L.locale, { timeZone: L.tz, ...o });
  const dLong = d => loc(d, { day: 'numeric', month: 'long', year: 'numeric' });
  const mapLinks = html => html.replace(/href="(\/[^"#?]*)([#?][^"]*)?"( hreflang="de")?/g, (m, p, rest_ = '', de) => de ? m : MAP[p] ? `href="${MAP[p]}${rest_ || ''}"` : m); // DE-Link der Sprachauswahl nicht umschreiben (20.12.2026)
  // Vorlage übersetzen
  let tpl = applyPairs(rd('index.html'), L.tpl, `${C}/index.html`);
  const tHead = tpl.slice(0, tpl.indexOf('</head>'));
  const ns = tpl.indexOf('<nav>'), ne = tpl.indexOf('</nav>') + 6;
  const tNav = tpl.slice(ns, ne).replace('</a></div>\n</div></nav>', '</a></div><div class="langsw"><!--LANGSW--></div>\n</div></nav>').replace('href="/"', `href="/${C}/"`);
  const tFooter = tpl.slice(tpl.indexOf('<footer'), tpl.indexOf('</footer>') + 9);
  const tSection = id => { const m = tpl.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</div></section>`)); if (!m) throw new Error(`${C}: Abschnitt fehlt: ${id}`); return m[0]; };
  const tBase = tHead.replace(/<title>[\s\S]*?<\/title>\n?/, '').replace(/<meta name="description"[^>]*>\n?/, '').replace(/<link rel="canonical"[^>]*>\n?/, '')
    .replace(/<meta property="og:(title|description|url|type)"[^>]*>\n?/g, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '');
  const RTS = `<script>window.DARTS_RT=${JSON.stringify(L.rt)};window.DARTS_LANG='${C}';</script>`;
  const tScripts = { tabelle: SCRIPTS.tabelle, app: `<script src="/${C}/app.js"></script>`, db: SCRIPTS.db, tipp: `<script src="/${C}/tippspiel.js"></script>`, news: `<script src="/${C}/news.js"></script>`, live: SCRIPTS.live };
  const tHeadFor = ({ title, desc, url, de, type = 'website', ld }) => tBase.replace('<meta charset="utf-8">', `<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">${de && ALT[de] ? '\n' + altLinks(de) : ''}${ld ? `\n<script type="application/ld+json">${JSON.stringify(enrichLd(ld)).replace(/</g, '\\u003c')}</script>` : ''}`) + '</head>\n<body>\n';
  const tPage = (meta, body, scripts = []) => mapLinks(`${tHeadFor(meta)}${tNav.replace('<!--LANGSW-->', langSwitch(meta.de || '/', C))}\n${body}\n${tFooter}\n${RTS}\n${scripts.map(s => tScripts[s]).join('\n')}\n</body>\n</html>\n`);
  const tCrumbNav = items => `<nav aria-label="${T.crumbs}" class="crumbs">${items.map((it, i) => i < items.length - 1 ? `<a href="${it[1]}">${esc(it[0])}</a>` : `<span>${esc(it[0])}</span>`).join(' › ')}</nav>`;
  const tShare = (url, text) => shareBar(url, text).replace('aria-label="Seite teilen"', `aria-label="${T.shareAria}"`).replace('>Teilen:<', `>${T.share}<`).replace(">Link teilen</button>", `>${T.shareLink}</button>`).replace("'Link kopiert ✓'", `'${T.copied}'`);
  const tIntro = (h1, text, crumbHtml, share) => `<section class="hero band"><div class="wrap">${crumbHtml}<div class="newshead"><h1>${h1}</h1><p>${text}</p></div>${share ? tShare(share[0], share[1]) : ''}</div></section>`;
  const tPromo = `<aside class="promo"><div><b>${T.promoB}</b><span>${T.promoS}</span></div><a class="btn-r" href="${MAP['/darts-tippspiel/']}#gruenden">${T.promoBtn}</a></aside>`;
  const home = MAP['/'];
  // News dieser Sprache
  const news = intlNews.filter(n => n.lang === C).map(r => ({ ...r, when: r.when_label || loc(r.published_at, { weekday: 'short', day: 'numeric', month: 'short' }), path: `${MAP['/news/']}${r.slug || slugify(r.title)}/`, date: r.published_at, top: r.is_top }));
  const tMeta = n => `<div class="meta"><span class="tag">${esc(n.tag)}</span><span class="when">${esc(n.when)}</span></div>`;
  const tSrc = n => { const u = safeUrl(n.url); return u ? `<span class="src">${T.source} <a href="${esc(u)}" rel="noopener" target="_blank">${esc(n.source || 'Link')}</a></span>` : ''; };
  const tLead = n => `${tMeta(n)}<h2><a href="${n.path}">${esc(n.title)}</a></h2><p>${esc(n.teaser)}</p>${tSrc(n)}`;
  const tCard = (n, h = 'h3') => `<article class="ncard">${tMeta(n)}<${h}><a href="${n.path}">${esc(n.title)}</a></${h}><p>${esc(n.teaser)}</p>${tSrc(n)}</article>`;
  const tOomRow = r => oomRow(r, 0, null, C).replace('title="Deutschland">DE<', `title="${T.germany}">${BX(C).gerShort || (C === 'en' ? 'GER' : 'DU')}<`).replace('href="/spieler/', `href="${PL_BASE[C]}`);
  PAGERS[C] = { page: tPage, intro: tIntro, crumbs: tCrumbNav, promo: tPromo, home, T, L, news, dLong };
  const tMoney = k => '£' + Math.round(Number(k) * 1000).toLocaleString(L.locale);
  const tStand = oomMeta ? `${T.asOf}: ${dLong(oomMeta.as_of)}` : '';
  const out = (rel, html) => { write(`${C}/${rel}`, html); };
  // JavaScript in der Sprache
  for (const f of ['app.js', 'tippspiel.js', 'news.js']) {
    const js = applyPairs(rd(f), L.js[f] || [], `${C}/${f}`);
    fs.mkdirSync(path.join(OUT, C), { recursive: true });
    fs.writeFileSync(path.join(OUT, C, f), js);
    VER[`${C}/${f}`] = crypto.createHash('sha1').update(js).digest('hex').slice(0, 8);
  }

  // Startseite
  const bg = n => ['Hintergrund', 'Background', 'Achtergrond', ...(BX(C).bgTag ? [BX(C).bgTag] : [])].includes(n.tag);
  const newsH = [...news].sort((a, b) => bg(a) - bg(b));
  const li2 = Math.max(0, newsH.findIndex(n => n.top && !bg(n)));
  let h = tpl.replace(tSection('tippspiel'), '').replace('<!--PRERENDER:oom-->', oom.slice(0, 10).map(tOomRow).join('')).replace('<!--PRERENDER:oomstand-->', tStand)
    .replace('<!--PRERENDER:lead-->', newsH[li2] ? tLead(newsH[li2]) : '').replace('<!--PRERENDER:list-->', newsH.filter((_, i) => i !== li2).slice(0, 6).map(n => tCard(n)).join(''));
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(P.home.title)}</title>`).replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(P.home.desc)}">`)
    .replace('<link rel="canonical" href="https://dartsaktuell.com/">', `<link rel="canonical" href="${SITE}${home}">\n${altLinks('/')}`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(P.home.title)}">`).replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(P.home.desc)}">`)
    .replace('<meta property="og:url" content="https://dartsaktuell.com/">', `<meta property="og:url" content="${SITE}${home}">`)
    .replace(tpl.slice(ns, ne), tNav.replace('<!--LANGSW-->', langSwitch('/', C)))
    .replace('<script src="/app.js"></script>', `${RTS}\n<script src="/${C}/app.js"></script>`).replace('<script src="/tippspiel.js"></script>', `<script src="/${C}/tippspiel.js"></script>`).replace('<script src="/news.js"></script>', `<script src="/${C}/news.js"></script>`);
  out('index.html', mapLinks(h));
  pages.push({ url: home, pri: '0.9', freq: 'hourly' });

  // NL: interne Links zwischen den WK-Seiten im Inhalt (24.12.2026, SEO NL/BE)
  const nlWkLinks = cur => C !== 'nl' ? '' : `<section class="band"><div class="wrap"><h2>Meer over het WK darts 2027</h2><div class="row">${[['Speelschema', '/nl/wk-darts-speelschema/'], ...(data.matches.some(m => m.sets1 != null && m.sets2 != null) ? [['Uitslagen', '/nl/wk-darts-uitslagen/']] : []), ['Toernooischema', '/nl/wk-darts-toernooischema/'], ['WK-poule', '/nl/wk-darts-poule/'], ['Dartsnieuws', '/nl/nieuws/'], ['Prijzengeld', '/nl/wk-darts-prijzengeld/']].filter(([, u]) => u !== cur).map(([l, u]) => `<a class="btn-y" href="${u}">${l}</a>`).join('')}</div></div></section>`;
  // ES/FR: dieselben internen WM-Links, Texte aus scripts/lang/<code>.mjs → build.wkLinks
  const wkL = BX(C).wkLinks;
  const wkLinks = cur => C === 'nl' ? nlWkLinks(cur) : !wkL ? '' : `<section class="band"><div class="wrap"><h2>${wkL.h}</h2><div class="row">${wkL.items.filter(([, , o]) => o !== 'res' || data.matches.some(m => m.sets1 != null && m.sets2 != null)).map(([l, u]) => [l, MAP[u] || u]).filter(([, u]) => u !== cur).map(([l, u]) => `<a class="btn-y" href="${u}">${l}</a>`).join('')}</div></div></section>`;
  // News
  const NEWSL = { en: 'News', nl: 'Nieuws', es: 'Noticias', fr: 'Actualités' }[C] || 'News';
  out(`${MAP['/news/'].slice(4)}index.html`, tPage({ title: P.news.title, desc: P.news.desc, url: MAP['/news/'], de: '/news/', ld: crumbs([['Darts aktuell', home], [NEWSL, MAP['/news/']]]) },
    tIntro(P.news.h1, P.news.intro, tCrumbNav([[T.home, home], [NEWSL, MAP['/news/']]])) + `<section class="band"><div class="wrap"><div class="newslist">${news.map(n => tCard(n, 'h2')).join('')}</div></div></section>` + wkLinks(MAP['/news/'])));
  pages.push({ url: MAP['/news/'], pri: '0.7', freq: 'hourly' });
  for (const n of news) {
    const u = safeUrl(n.url), more = news.filter(x => x !== n).slice(0, 3);
    const ld = [{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, description: n.teaser, datePublished: n.date, dateModified: n.date, inLanguage: L.locale, mainEntityOfPage: SITE + n.path,
      author: { '@type': 'Person', name: 'Jonas Rembrink', url: SITE + '/ueber-uns/' }, publisher: { '@type': 'Organization', name: 'Darts aktuell', url: SITE + home, logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png', width: 512, height: 512 } }, image: [SITE + '/img/og.png'] }, crumbs([['Darts aktuell', home], [NEWSL, MAP['/news/']], [n.title, n.path]])];
    out(`${n.path.slice(4)}index.html`, tPage({ title: `${n.title} | Darts aktuell`, desc: String(n.teaser || n.title).slice(0, 158), url: n.path, type: 'article', ld },
      `<section class="hero band"><div class="wrap">${tCrumbNav([[T.home, home], [NEWSL, MAP['/news/']], [n.title, n.path]])}
<article class="lead article">${tMeta(n)}<h1>${esc(n.title)}</h1><p class="date">${T.published} <time datetime="${esc(n.date)}">${dLong(n.date)}</time></p><p>${esc(n.teaser)}</p>${n.body ? `<div class="body">${newsBodyHtml(n.body)}</div>` : ''}${u ? `<p>${T.moreAt} <a href="${esc(u)}" rel="noopener" target="_blank">${esc(n.source || u)}</a></p>` : ''}
${tShare(n.path, n.title + ' – Darts aktuell')}<div class="row"><a class="btn-y" href="${MAP['/darts-wm-spielplan/']}">${T.toSchedule}</a><a class="btn-y" href="${MAP['/darts-tippspiel/']}">${T.toPredictor}</a></div></article>
${tPromo}
</div></section>
<section class="band"><div class="wrap"><h2>${T.moreNews}</h2><div class="newslist">${more.map(x => tCard(x)).join('')}</div><p style="margin:18px 0 0"><a class="btn-y" href="${MAP['/news/']}">${T.allNews}</a></p></div></section>`));
    pages.push({ url: n.path, pri: '0.6', freq: 'weekly', mod: n.date });
  }

  // Spielplan
  const tDay = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: L.tz });
  const tTime = iso => new Date(iso).toLocaleTimeString(L.locale, { hour: '2-digit', minute: '2-digit', timeZone: L.tz });
  let tMatches = '';
  if (data.matches.length) {
    const days = [...new Set(data.matches.map(m => tDay(m.starts_at)))].sort();
    const tToday = tDay(new Date().toISOString()), TODAY = { en: 'Today', nl: 'Vandaag' }[C] || BX(C).today || 'Today';
    // Tagesleiste wie auf der deutschen Seite (vorher fehlte sie: über 60 000 px scrollen bis heute, 23.12.2026)
    const tNavD = `<div class="wm-days" role="navigation" aria-label="${C === 'nl' ? 'Speeldagen' : BX(C).matchDays || 'Match days'}">${days.map(d => d === tToday ? `<a class="on" aria-current="date" href="#day-${d}">${TODAY}</a>` : `<a href="#day-${d}">${loc(d, { day: 'numeric', month: BX(C).dayNavMonth || (C === 'en' ? 'short' : 'numeric') })}</a>`).join('')}</div>`;
    tMatches = `<div class="wrap"><h2>${T.matchesH}</h2>${tNavD}${days.map(d => `<h3 id="day-${d}">${loc(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>${mCards(data.matches.filter(m => tDay(m.starts_at) === d).sort((a, b) => a.starts_at.localeCompare(b.starts_at)), { lang: C, tz: L.tz, locale: L.locale, rt: L.rt })}`).join('')}</div>`;
  }
  const S = P.schedule, sUrl = MAP['/darts-wm-spielplan/'];
  out(`${sUrl.slice(4)}index.html`, tPage({ title: S.title, desc: S.desc, url: sUrl, de: '/darts-wm-spielplan/', ld: [crumbs([['Darts aktuell', home], [S.crumb, sUrl]]),
    { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', sport: 'Darts',
      location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, image: SITE + '/img/og.png', subEvent: wmSubEvents(r => L.rt[r] || r) }] },
    tIntro(S.h1, S.intro, tCrumbNav([[T.home, home], [S.crumb, sUrl]]), [sUrl, S.share]) + (C === 'nl'
      ? tippCta(MAP['/darts-tippspiel/'], '🎯 Doe nu mee met de WK-poule!', 'Gratis en zonder abonnement: voorspel de wedstrijden uit het speelschema en klim in de live ranglijst. Elke dag nieuwe wedstrijden tot de finale op 3 januari.', 'Nu meedoen')
      : BX(C).schedCta ? tippCta(MAP['/darts-tippspiel/'], ...BX(C).schedCta)
      : tippCta(MAP['/darts-tippspiel/'], '🎯 Join the predictor – the World Championship is on!', 'Free, no subscription: predict the matches on the schedule and climb the live leaderboard. New matches every day until the final on 3 January.', 'Join now')) + wmFirst(tSection('spielplan')) + `<section class="band"><div class="wrap">${tPromo}</div></section>` + (tMatches ? `<section class="band">${tMatches}</section>` : '') + wkLinks(sUrl) + tSection('turniere'),
    ['app', 'db', 'news']));
  pages.push({ url: sUrl, pri: '0.9', freq: 'hourly' });

  // Tippspiel-Tabelle (alle Mitspieler)
  {
    const TB = {
      en: { t: 'Darts Predictor Leaderboard: Oche League table | Darts aktuell', d: 'The full darts predictor leaderboard: every player from every league with points, exact scores and bonus points – live during the Darts World Championship 2027.', h: 'Predictor <span>Leaderboard</span>', i: 'Every player of the Oche League from all leagues in one ranking – with points, exact scores and bonus points. The table updates itself after every result.', n: 'Leaderboard', p: 'Predictor', load: 'Loading leaderboard …', help: 'Points: exact score, correct winner and bonus questions – the rules are in the <a href="/en/darts-predictor/#konto">predictor under “Profile”</a>. Your private leagues with friends are in the predictor under “Table”.', go: 'Play now', sp: 'WC schedule', share: 'Darts predictor: the full leaderboard 🎯' },
      nl: { t: 'WK darts poule stand: alle deelnemers | Darts aktuell', d: 'De volledige stand van de WK darts poule: alle deelnemers uit alle poules met punten, exacte uitslagen en bonuspunten – live tijdens het WK Darts 2027.', h: 'Poule <span>Stand</span>', i: 'Alle deelnemers van de Oche League uit alle poules in één ranglijst – met punten, exacte uitslagen en bonuspunten. De stand werkt zichzelf bij na elke uitslag.', n: 'Stand', p: 'WK-poule', load: 'Stand wordt geladen …', help: 'Punten: exacte uitslag, juiste winnaar en bonusvragen – de regels staan in de <a href="/nl/wk-darts-poule/#konto">poule onder „Profiel”</a>. Je eigen poules met vrienden zie je in de poule onder „Stand”.', go: 'Nu meedoen', sp: 'WK-speelschema', share: 'WK darts poule: de volledige stand 🎯' }
    }[C] || BX(C).tb;
    const tbUrl = MAP['/darts-tippspiel/tabelle/'], tpUrl = MAP['/darts-tippspiel/'];
    write(tbUrl.slice(1) + 'index.html', tPage(
      { title: TB.t, desc: TB.d, url: tbUrl, de: '/darts-tippspiel/tabelle/', ld: [crumbs([['Darts aktuell', home], [TB.p, tpUrl], [TB.n, tbUrl]])] },
      tIntro(TB.h, TB.i, tCrumbNav([[T.home, home], [TB.p, tpUrl], [TB.n, tbUrl]]), [tbUrl, TB.share])
      + `<section class="band"><div class="wrap"><div id="lbAll" class="lb-all"><p class="note">${TB.load}</p></div>
<p class="note lb-help">${TB.help}</p>
<p class="lb-cta"><a class="btn-r" href="${tpUrl}">${TB.go}</a> <a class="btn-y" href="${MAP['/darts-wm-spielplan/']}">${TB.sp}</a></p>${tPromo}</div></section>`,
      ['app', 'db', 'tabelle']));
    pages.push({ url: tbUrl, pri: '0.6', freq: 'hourly' });
  }

  // Tippspiel
  // EN: 'Join now'-Zeile ganz oben (Jonas 11.12.) – Text passt sich dem Datum an, nach der WM (ab 4.1.) ausgeblendet
  const joinNowFor = (tz, t1, t2) => `<p class="join-now" id="joinNow" hidden><a href="#tAccount"></a></p><script>(function(){var n=new Date(),d=new Date(n.toLocaleString('en-US',{timeZone:${JSON.stringify(tz)}})),k=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(),t='';if(k===20261211)t=${JSON.stringify(t1)};else if(k>=20261212&&k<=20270103)t=${JSON.stringify(t2)};if(t){var e=document.getElementById('joinNow');e.firstChild.textContent=t+' →';e.hidden=false}})()</script>`;
  const JOIN_NOW_EN = `<p class="join-now" id="joinNow" hidden><a href="#tAccount"></a></p><script>(function(){var n=new Date(),d=new Date(n.toLocaleString('en-US',{timeZone:'Europe/London'})),k=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(),t='';if(k===20261211)t='Join now – first match tonight';else if(k>=20261212&&k<=20270103)t='Join now – World Championship matches every day until 3 January';if(t){var e=document.getElementById('joinNow');e.firstChild.textContent=t+' →';e.hidden=false}})()</script>`;
  const Pr = P.predictor, pUrl = MAP['/darts-tippspiel/'];
  const TPL = tpLiveFor(C, L.rt, MAP['/darts-tippspiel/tabelle/'], MAP['/darts-wm-spielplan/']);
  const prFaq = [...TPL.faq.map(([q, a]) => [esc(q), esc(a)]), ...(Pr.faq || [])];
  const prIntro = (TPL.introAdd ? esc(TPL.introAdd) + ' ' : '') + Pr.intro;
  const prLd = [crumbs([['Darts aktuell', home], [Pr.crumb, pUrl]]),
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: Pr.title.split(/ [–:] /)[0], url: SITE + pUrl, applicationCategory: 'GameApplication', operatingSystem: 'Browser', inLanguage: L.locale, offers: { '@type': 'Offer', price: '0', priceCurrency: L.currency || (C === 'nl' ? 'EUR' : 'GBP') } },
    { '@context': 'https://schema.org', '@type': 'WebPage', name: Pr.title.split(' | ')[0], url: SITE + pUrl, inLanguage: L.locale, dateModified: TPL.dateModified }];
  if (prFaq.length) prLd.push({ '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: TPL.dateModified, mainEntity: prFaq.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
  const prGuide = Pr.guide ? `<section class="band"><div class="wrap">${Pr.guide}<h2>${Pr.faqH || 'FAQ'}</h2><div class="faq">${prFaq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>` : '';
  const prDesc = TP_LIVE && TP_LIVE.players && Pr.descLive ? Pr.descLive(TP_LIVE.players) : Pr.desc;
  out(`${pUrl.slice(4)}index.html`, tPage({ title: Pr.title, desc: prDesc, url: pUrl, de: '/darts-tippspiel/', ld: prLd },
    (Pr.cta ? tIntro(Pr.h1, prIntro, tCrumbNav([[T.home, home], [Pr.crumb, pUrl]]), [pUrl, Pr.share]).replace(`<p>${prIntro}</p></div>`, `<p>${prIntro}</p>${C === 'en' ? JOIN_NOW_EN : BX(C).joinNow ? joinNowFor(L.tz, ...BX(C).joinNow) : ''}<div class="cta-join"><a class="btn-r" href="#tAccount">${Pr.cta[0]} →</a><span>${Pr.cta[1]}</span></div><div class="cta-join">${waInvite(C)}</div>${TPL.stats}</div>`) : tIntro(Pr.h1, prIntro, tCrumbNav([[T.home, home], [Pr.crumb, pUrl]]), [pUrl, Pr.share]).replace(`<p>${prIntro}</p></div>`, `<p>${prIntro}</p><div class="cta-join">${waInvite(C)}</div>${TPL.stats}</div>`)) + tSection('tippspiel') + TPL.body + prGuide, ['db', 'tipp']));
  pages.push({ url: pUrl, pri: '0.8', freq: 'daily' });
  { // Tippabgabe in der Sprache: nur Anmeldung + Tippen (20.12.2026)
    const TA = { en: ['submit-picks/', 'Submit <span>picks</span>', 'Submit picks – Darts Predictor World Championship 2027 | Darts aktuell', 'Straight to your picks: sign in, predict the World Darts Championship and save them with one button.'],
      nl: ['voorspellen/', 'Voorspellingen <span>invullen</span>', 'Voorspellingen invullen – WK darts poule 2027 | Darts aktuell', 'Direct naar je voorspellingen: inloggen, het WK darts voorspellen en alles met één knop opslaan.'] }[C] || BX(C).ta;
    if (TA) out(`${pUrl.slice(4)}${TA[0]}index.html`, tPage({ title: TA[2], desc: TA[3], url: pUrl + TA[0], de: '/darts-tippspiel/tippabgabe/' },
      tSection('tippspiel').replace('<section class="band tp" id="tippspiel"><div class="wrap">', `<section class="band tp tp-only" id="tippspiel"><div class="wrap"><h1 class="tpo-h">${TA[1]}</h1>`).replace(/<div class="tp-head">[\s\S]*?<\/div>\n/, ''),
      ['db', 'tipp']).replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">'));
  }

  // Punkte-Rechner
  const Sc = P.scorer, scUrl = MAP['/darts-punkte-rechner/'];
  out(`${scUrl.slice(4)}index.html`, tPage({ title: Sc.title, desc: Sc.desc, url: scUrl, de: '/darts-punkte-rechner/', ld: [crumbs([['Darts aktuell', home], [Sc.crumb, scUrl]]),
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: Sc.app, url: SITE + scUrl, applicationCategory: 'SportsApplication', operatingSystem: 'Browser', inLanguage: L.locale, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } }] },
    tIntro(Sc.h1, Sc.intro, tCrumbNav([[T.home, home], [Sc.crumb, scUrl]]), [scUrl, Sc.share]) + tSection('spiel'), ['app']));
  pages.push({ url: scUrl, pri: '0.8', freq: 'monthly' });

  // Checkout
  const Co = P.checkout, coUrl = MAP['/checkout-rechner/'];
  const coRows = [];
  for (let v = 170; v >= 2; v--) { const r = suggest(v); coRows.push(`<tr id="finish-${v}"><td><b><a href="${CO_BASE[C]}${v}/">${v}</a></b></td><td>${r ? r.map(d => `<span class="${kind(d.l)}">${d.l}</span>`).join(' ') : T.noCheckout}</td><td>${r ? r.length : '–'}</td></tr>`); }
  out(`${coUrl.slice(4)}index.html`, tPage({ title: Co.title, desc: Co.desc, url: coUrl, de: '/checkout-rechner/', ld: [crumbs([['Darts aktuell', home], [Co.crumb, coUrl]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: Co.faq[0][0], acceptedAnswer: { '@type': 'Answer', text: Co.faq[0][1] } },
      { '@type': 'Question', name: Co.faq[1][0], acceptedAnswer: { '@type': 'Answer', text: Co.faq[1][1] + bogeys.join(', ') + '.' } },
      { '@type': 'Question', name: Co.faq[2][0], acceptedAnswer: { '@type': 'Answer', text: Co.faq[2][1] + (suggest(121) || []).map(d => d.l).join(' ') + '.' } }] }] },
    tIntro(Co.h1, Co.intro, tCrumbNav([[T.home, home], [Co.crumb, coUrl]]), [coUrl, Co.share]) + tSection('checkout')
    + `<section class="band"><div class="wrap"><h2>${Co.tableH}</h2><p>${Co.tableP} ${bogeys.join(', ')}.</p>
<table class="stack cotable"><thead><tr><th>${Co.thRest}</th><th>${Co.thWay}</th><th>${Co.thDarts}</th></tr></thead><tbody>${coRows.join('')}</tbody></table></div></section>`, ['app']));
  pages.push({ url: coUrl, pri: '0.8', freq: 'monthly' });

  // Weltrangliste
  const O = P.oom, oUrl = MAP['/pdc-weltrangliste/'];
  out(`${oUrl.slice(4)}index.html`, tPage({ title: O.title, desc: `${O.desc} ${tStand}.`, url: oUrl, de: '/pdc-weltrangliste/', ld: [crumbs([['Darts aktuell', home], [O.crumb, oUrl]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: O.faq[0][0], acceptedAnswer: { '@type': 'Answer', text: oom[0] ? `${oom[0].player}${O.faq[0][1]}${tMoney(oom[0].prize_k)} (${tStand}).` : '' } },
      { '@type': 'Question', name: O.faq[1][0], acceptedAnswer: { '@type': 'Answer', text: O.faq[1][1] } }] }] },
    tIntro(O.h1, `${O.intro} ${tStand}.`, tCrumbNav([[T.home, home], [O.crumb, oUrl]]), [oUrl, O.share])
    + `<section class="band"><div class="wrap">
<div class="oom-wrap"><table class="oom" id="oomTable"><thead><tr><th class="r">${T.rank}</th><th></th><th>${T.player}</th><th class="r">${T.prize}</th></tr></thead><tbody id="oomBody">${oom.map(tOomRow).join('')}</tbody></table></div>
<p class="note" id="oomStand">${tStand}. ${T.source} <a href="${esc((oomMeta && oomMeta.source_url) || 'https://www.pdc.tv/order-merit')}" rel="noopener" target="_blank">${esc((oomMeta && oomMeta.source) || 'PDC')}</a>. ${T.oomNoteTail}</p>
<h2>${O.howH}</h2><p>${O.how[0]}</p><p>${O.how[1]}</p>
${tPromo}
</div></section>`, ['db', 'news']));
  pages.push({ url: oUrl, pri: '0.8', freq: 'daily' });
  console.log(`${C}: ${news.length} News, ${pages.filter(p => p.url.startsWith('/' + C + '/')).length} Seiten`);
}
/* ---------- Zusatzseiten: Finish-Seiten 170–2, Spielerseiten, Liveticker (DE/EN/NL) ---------- */
PAGERS.de = { page: pageFn, intro, crumbs: crumbNav, promo: tippPromo, home: '/', T: { home: 'Startseite' }, L: { code: 'de', locale: 'de-DE', tz: TZ, rt: {} }, news: data.news.map(n => ({ ...n, slug: n.slug })), dLong: fmtDateLong };
const co = new Function(coSrc + '; return { TH, FIN, suggest };')();
const routeCost = d => d.reduce((a, x, i) => a + (i === d.length - 1 ? (x.r ?? x.c) : x.c), 0);
const lbl = d => d.map(x => x.l).join(' ');
function alternatives(v) {
  const best = co.suggest(v), out = [], seen = new Set(best ? [lbl(best)] : []);
  const add = d => { const k = lbl(d); if (!seen.has(k)) { seen.add(k); out.push({ d, c: routeCost(d) }); } };
  for (const f of co.FIN) if (f.v === v) add([f]);
  for (const a of co.TH) for (const f of co.FIN) if (a.v + f.v === v) add([a, f]);
  if (out.length < 6) for (const a of co.TH) for (const b of co.TH) { if (a.v < b.v) continue; const rest = v - a.v - b.v; if (rest < 2) continue; for (const f of co.FIN) if (f.v === rest) add([a, b, f]); }
  return out.sort((x, y) => x.d.length - y.d.length || x.c - y.c).slice(0, 3).map(x => x.d);
}
function setupFor(v) { // Bogey/kein Finish: womit stellt man sich ein gutes Doppel?
  const PREF = [40, 32, 36, 24, 16, 20, 8, 50];
  let best = null;
  for (const d of co.TH) { const left = v - d.v; const p = PREF.indexOf(left); if (p < 0) continue; const score = p * 3 + d.c; if (!best || score < best.s) best = { d: [d], left, s: score }; }
  if (!best) for (const a of co.TH) for (const b of co.TH) { if (a.v < b.v) continue; const left = v - a.v - b.v; const p = PREF.indexOf(left); if (p < 0) continue; const score = p * 3 + a.c + b.c; if (!best || score < best.s) best = { d: [a, b], left, s: score }; }
  if (!best) for (const a of co.TH) for (const b of co.TH) for (const c of co.TH) { if (a.v < b.v || b.v < c.v) continue; const left = v - a.v - b.v - c.v; const p = PREF.indexOf(left); if (p < 0) continue; const score = p * 3 + a.c + b.c + c.c; if (!best || score < best.s) best = { d: [a, b, c], left, s: score }; }
  return best;
}
const chips = d => d.map(x => `<span class="${kind(x.l)}">${x.l}</span>`).join(' ');
const XT = {
  de: { coTitle: (v, r) => r ? `${v} checken: ${lbl(r)} – bester Checkout-Weg | Darts aktuell` : `${v} Rest im Darts: kein Checkout möglich | Darts aktuell`,
        coDesc: (v, r) => r ? `So checkst du ${v} Rest im Darts: ${lbl(r)} (${r.length} ${r.length === 1 ? 'Dart' : 'Darts'}). Mit Alternativen und Plan B, wenn der erste Dart danebengeht.` : `${v} lässt sich mit drei Darts nicht auf einem Doppel beenden. So stellst du dir stattdessen ein gutes Finish.`,
        coH1: v => `${v} <span>checken</span>`, coLead: (v, r) => r ? `Der beste Weg für <b>${v} Rest</b>: ${chips(r)} – ${r.length} ${r.length === 1 ? 'Dart' : 'Darts'} bis zum Leg.` : `<b>${v}</b> ist eine Bogey-Number: Mit drei Darts lässt sich diese Zahl nicht auf einem Doppel beenden.`,
        crumb: 'Checkout-Rechner', best: 'Der empfohlene Weg', why: 'Der Weg nutzt möglichst wenige Darts, die Doppel, die Profis am liebsten spielen, und lässt nach einem Fehlwurf möglichst noch ein Finish übrig.',
        alts: 'Alternativen', planB: 'Wenn der erste Dart danebengeht', planBtxt: (f, n, left, r2) => `Landet ${f} nur in der einfachen ${n}, bleiben <b>${left}</b> Rest. ${r2 ? `Dann geht es mit ${chips(r2)} weiter.` : 'Mit zwei Darts ist das kein Finish mehr – stell dir mit dem zweiten Dart ein gutes Doppel.'}`,
        setup: 'So stellst du dir ein Finish', setupTxt: (s) => `Wirf ${chips(s.d)} und lass dir <b>${s.left}</b> stehen – das checkst du in der nächsten Aufnahme mit ${chips(co.suggest(s.left, 3))}.`,
        near: 'Weitere Restzahlen', calc: 'Zum Checkout-Rechner', faqQ: v => `Wie checkt man ${v} im Darts?`, faqA: (v, r) => r ? `Der beste Weg für ${v} ist ${lbl(r)}.` : `${v} kann man mit drei Darts nicht checken (Bogey-Number).`,
        plTitle: n => `${n}: Weltrangliste, Preisgeld & Darts-WM 2027 | Darts aktuell`, plDesc: (n, r) => r ? `${n} ist die Nummer ${r.rank} der PDC Order of Merit (${money(r.prize_k)}). Alle WM-Spiele, Gegner, Uhrzeiten und Ergebnisse bei der Darts-WM 2027.` : `${n} bei der Darts-WM 2027: alle Spiele mit Gegner, Datum, Uhrzeit und Ergebnis, dazu der Weg im Turnierbaum und das kostenlose WM-Tippspiel.`,
        plLead: (n, r) => r ? `${n} steht auf <b>Platz ${r.rank}</b> der PDC-Weltrangliste mit ${money(r.prize_k)} Preisgeld aus den letzten zwei Jahren.` : `${n} ist bei der Darts-WM 2027 dabei.`, plCrumb: 'Spieler', mv: (m) => m > 0 ? ` Seit dem letzten Stand ${m} ${m === 1 ? 'Platz' : 'Plätze'} nach oben.` : m < 0 ? ` Seit dem letzten Stand ${-m} ${-m === 1 ? 'Platz' : 'Plätze'} nach unten.` : '',
        wm: 'Bei der Darts-WM 2027', wmNone: 'Bei der Darts-WM 2027 nicht im Teilnehmerfeld.', next: 'Nächstes Spiel', out: r => `Ausgeschieden in der ${r}.`, th: ['Datum', 'Zeit', 'Runde', 'Gegner', 'Ergebnis'], vs: 'gegen', story: 'Mehr zu', neigh: 'In der Weltrangliste daneben', toOom: 'Komplette Weltrangliste', toTipp: 'Tipp seine Spiele im Tippspiel', pro: 'Darts-Profi',
        ltTitle: 'Darts Live-Ticker heute: Darts-WM 2027 live – Ergebnisse & Spielstände | Darts aktuell', ltDesc: 'Darts-WM 2027 im Liveticker: alle Spiele des Tages mit Zwischenständen nach Sätzen und Legs, Ergebnissen und Uhrzeiten – aktualisiert sich von selbst.', ltH1: 'Darts-WM <span>Liveticker</span>', ltIntro: 'Alle Spiele des Tages mit Zwischenstand nach Sätzen und Legs. Die Seite lädt alle 30 Sekunden neu – einfach offen lassen.', ltCrumb: 'Liveticker', ltShare: 'Darts-WM Liveticker: alle Spielstände live 🎯' },
  en: { coTitle: (v, r) => r ? `${v} checkout in darts: ${lbl(r)} – best way out | Darts aktuell` : `${v} in darts: no checkout possible | Darts aktuell`,
        coDesc: (v, r) => r ? `How to check out ${v} in darts: ${lbl(r)} (${r.length} ${r.length === 1 ? 'dart' : 'darts'}). With alternatives and a plan B if the first dart misses.` : `${v} cannot be finished on a double with three darts. Here is how to set up a finish instead.`,
        coH1: v => `${v} <span>checkout</span>`, coLead: (v, r) => r ? `The best way to check out <b>${v}</b>: ${chips(r)} – ${r.length} ${r.length === 1 ? 'dart' : 'darts'} to win the leg.` : `<b>${v}</b> is a bogey number: it cannot be finished on a double with three darts.`,
        crumb: 'Checkout chart', best: 'Recommended route', why: 'The route uses as few darts as possible, the doubles the pros prefer, and where possible still leaves a finish after a miss.',
        alts: 'Alternatives', planB: 'If the first dart misses', planBtxt: (f, n, left, r2) => `If ${f} only finds the single ${n}, you are left on <b>${left}</b>. ${r2 ? `Then go ${chips(r2)}.` : 'That is no longer a two-dart finish – use your second dart to leave a good double.'}`,
        setup: 'How to set up a finish', setupTxt: (s) => `Throw ${chips(s.d)} and leave yourself <b>${s.left}</b> – next visit you check it out with ${chips(co.suggest(s.left, 3))}.`,
        near: 'Other scores', calc: 'Checkout calculator', faqQ: v => `How do you check out ${v} in darts?`, faqA: (v, r) => r ? `The best way to check out ${v} is ${lbl(r)}.` : `${v} cannot be checked out with three darts (bogey number).`,
        plTitle: n => (n.length <= 15 ? `${n}: ranking, results & World Darts Championship 2027` : `${n}: ranking & World Darts Championship 2027`), plDesc: (n, r) => r ? `${n} is number ${r.rank} on the PDC Order of Merit (${tm('en', r.prize_k)}). World Darts Championship 2027 matches, UK start times and results.` : `${n} at the 2027 World Darts Championship: opponents, start times and results.`,
        plLead: (n, r) => r ? `${n} is <b>number ${r.rank}</b> on the PDC Order of Merit with ${tm('en', r.prize_k)} in prize money from the last two years.` : `${n} is in the field for the 2027 World Darts Championship.`, plCrumb: 'Players', mv: m => m > 0 ? ` Up ${m} ${m === 1 ? 'place' : 'places'} since the last update.` : m < 0 ? ` Down ${-m} ${-m === 1 ? 'place' : 'places'} since the last update.` : '',
        wm: 'At the 2027 World Darts Championship', wmNone: 'Not in the field for the 2027 World Darts Championship.', next: 'Next match', out: r => `Knocked out in ${r.toLowerCase()}.`, th: ['Date', 'Time (UK)', 'Round', 'Opponent', 'Result'], vs: 'vs', story: 'More on', neigh: 'Next to him in the rankings', toOom: 'Full Order of Merit', toTipp: 'Predict his matches', pro: 'Professional darts player',
        ltTitle: 'World Darts Championship live scores 2027 | Darts aktuell', ltDesc: 'World Darts Championship 2027 live: every match of the day with live set and leg scores, results and UK start times – updates automatically.', ltH1: 'World Championship <span>live scores</span>', ltIntro: 'Every match of the day with the live score in sets and legs. The page reloads every 30 seconds – just leave it open.', ltCrumb: 'Live scores', ltShare: 'World Darts Championship live scores 🎯' },
  nl: { coTitle: (v, r) => r ? `${v} uitgooien: ${lbl(r)} – beste route | Darts aktuell` : `${v} in darts: geen finish mogelijk | Darts aktuell`,
        coDesc: (v, r) => r ? `Zo gooi je ${v} uit in darts: ${lbl(r)} (${r.length} ${r.length === 1 ? 'pijl' : 'pijlen'}). Met alternatieven en een plan B als de eerste pijl mist.` : `${v} kun je met drie pijlen niet op een dubbel uitgooien. Zo zet je in plaats daarvan een goede finish klaar.`,
        coH1: v => `${v} <span>uitgooien</span>`, coLead: (v, r) => r ? `De beste route voor <b>${v}</b>: ${chips(r)} – ${r.length} ${r.length === 1 ? 'pijl' : 'pijlen'} tot de leg-winst.` : `<b>${v}</b> is een bogey number: deze score kun je met drie pijlen niet op een dubbel uitgooien.`,
        crumb: 'Uitgooi-tabel', best: 'Aanbevolen route', why: 'De route gebruikt zo weinig mogelijk pijlen, de dubbels die profs het liefst gooien en laat na een misser zo mogelijk nog een finish over.',
        alts: 'Alternatieven', planB: 'Als de eerste pijl mist', planBtxt: (f, n, left, r2) => `Komt ${f} alleen in de enkele ${n}, dan blijft er <b>${left}</b> over. ${r2 ? `Ga dan verder met ${chips(r2)}.` : 'Met twee pijlen is dat geen finish meer – zet met je tweede pijl een goede dubbel klaar.'}`,
        setup: 'Zo zet je een finish klaar', setupTxt: (s) => `Gooi ${chips(s.d)} en laat <b>${s.left}</b> staan – die gooi je de volgende beurt uit met ${chips(co.suggest(s.left, 3))}.`,
        near: 'Andere scores', calc: 'Uitgooi-calculator', faqQ: v => `Hoe gooi je ${v} uit in darts?`, faqA: (v, r) => r ? `De beste route voor ${v} is ${lbl(r)}.` : `${v} kun je met drie pijlen niet uitgooien (bogey number).`,
        plTitle: n => `${n}: WK darts 2027, ranking & prijzengeld`, plDesc: (n, r) => r ? `${n} is de nummer ${r.rank} van de PDC Order of Merit (${tm('nl', r.prize_k)}). Alle WK-partijen, tegenstanders, aanvangstijden en uitslagen op het WK darts 2027.` : `${n} op het WK darts 2027: tegenstanders, aanvangstijden en uitslagen.`,
        plLead: (n, r) => r ? `${n} staat op <b>plaats ${r.rank}</b> van de PDC-wereldranglijst met ${tm('nl', r.prize_k)} prijzengeld uit de laatste twee jaar.` : `${n} doet mee aan het WK darts 2027.`, plCrumb: 'Spelers', mv: m => m > 0 ? ` Sinds de vorige stand ${m} ${m === 1 ? 'plaats' : 'plaatsen'} gestegen.` : m < 0 ? ` Sinds de vorige stand ${-m} ${-m === 1 ? 'plaats' : 'plaatsen'} gezakt.` : '',
        wm: 'Op het WK darts 2027', wmNone: 'Niet in het deelnemersveld van het WK darts 2027.', next: 'Volgende partij', out: r => `Uitgeschakeld in de ${r.toLowerCase()}.`, th: ['Datum', 'Tijd', 'Ronde', 'Tegenstander', 'Uitslag'], vs: 'tegen', story: 'Meer over', neigh: 'Ernaast in de ranglijst', toOom: 'Complete wereldranglijst', toTipp: 'Voorspel zijn partijen', pro: 'Profdarter',
        ltTitle: 'WK darts live: uitslagen & stand vandaag | Darts aktuell', ltDesc: 'WK darts 2027 live: alle partijen van de dag met tussenstanden in sets en legs, uitslagen en aanvangstijden – ververst vanzelf.', ltH1: 'WK darts <span>live</span>', ltIntro: 'Alle partijen van de dag met de tussenstand in sets en legs. De pagina ververst elke 30 seconden – laat hem gewoon openstaan.', ltCrumb: 'Live-uitslagen', ltShare: 'WK darts live-uitslagen 🎯' }
};
function tm(c, k) { return '£' + Math.round(Number(k) * 1000).toLocaleString(c === 'en' ? 'en-GB' : 'nl-NL'); }
// ES/FR: Texte der Finish-/Spieler-/Liveticker-Seiten aus scripts/lang/<code>.mjs → xt (Funktion, bekommt die Hilfsfunktionen)
for (const [c, L] of Object.entries(EXTRA)) if (L && L.xt) XT[c] = L.xt({ lbl, chips, co, tm: k => '£' + Math.round(Number(k) * 1000).toLocaleString(L.locale) });
const POPULAR = [170, 167, 164, 161, 160, 141, 121, 100, 81, 60, 40, 32];
// Spieler: Weltrangliste + alle WM-Teilnehmer aus den Paarungen
const plMap = new Map();
for (const r of oom) plMap.set(r.player, { name: r.player, r });
for (const m of data.matches) for (const n of [m.player1, m.player2]) if (n && !/^(tbd|tba|n\.?\s?n\.?)$/i.test(n) && !plMap.has(n)) plMap.set(n, { name: n, r: null });
if (DRAW) for (const t of DRAW.ties) for (const n of [t.p1, t.p2]) if (!plMap.has(n)) plMap.set(n, { name: n, r: null });
const players = [...plMap.values()].map(p => ({ ...p, slug: slugify(p.name) })).filter(p => p.slug);
const { bioBlock, bioLd } = await import('./evergreen.mjs'); // Steckbriefe (nur DE)
for (const p of players) ALT[`${PL_BASE.de}${p.slug}/`] = altOf(l => `${PL_BASE[l]}${p.slug}/`);
ALT['/erinnerung-abmelden/'] = altOf(l => BASES.unsub[l]);
ALT['/liveticker/'] = ALT['/liveticker/'] || altOf(l => l === 'de' ? '/liveticker/' : PATHS[l]['/liveticker/']);

for (const C of LANG_CODES) {
  const PG = PAGERS[C]; if (!PG) continue;
  const X = XT[C], home = PG.home, coBase = CO_BASE[C], plBase = PL_BASE[C];
  const loc = PG.L.locale, tz = PG.L.tz, rt = PG.L.rt || {};
  const out = (url, html) => write(url.replace(/^\//, '') + 'index.html', html);
  const P = (meta, body, scripts) => C === 'de' ? PG.page(meta, body, scripts) : PG.page({ ...meta, de: meta.de }, body, scripts);
  // Finish-Seiten
  for (let v = 170; v >= 2; v--) {
    const r = co.suggest(v), url = `${coBase}${v}/`, de = `${CO_BASE.de}${v}/`;
    let body = `<section class="band"><div class="wrap co-page">`;
    if (r) {
      body += `<h2>${X.best}</h2><p class="route big">${chips(r)}</p><p>${X.why}</p>`;
      const al = alternatives(v);
      if (al.length) body += `<h2>${X.alts}</h2><ul class="co-alts">${al.map(d => `<li>${chips(d)}</li>`).join('')}</ul>`;
      const f = r[0];
      if (r.length >= 2 && f.k === 't') { const n = f.v / 3, left = v - n, r2 = co.suggest(left, 2); body += `<h2>${X.planB}</h2><p>${X.planBtxt(`<b>${f.l}</b>`, n, left, r2)}</p>`; }
    } else {
      const s = setupFor(v);
      if (s && co.suggest(s.left, 3)) body += `<h2>${X.setup}</h2><p>${X.setupTxt(s)}</p>`;
    }
    const near = [...new Set([v + 1, v - 1, ...POPULAR])].filter(x => x >= 2 && x <= 170 && x !== v).slice(0, 14);
    body += `<h2>${X.near}</h2><p class="co-near">${near.map(x => `<a href="${coBase}${x}/">${x}</a>`).join(' ')}</p><p><a class="btn-y" href="${PATHS[C] ? PATHS[C]['/checkout-rechner/'] : '/checkout-rechner/'}">${X.calc}</a></p>${PG.promo}</div></section>`;
    const ld = [crumbs([['Darts aktuell', home], [X.crumb, C === 'de' ? '/checkout-rechner/' : PATHS[C]['/checkout-rechner/']], [String(v), url]]),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: X.faqQ(v), acceptedAnswer: { '@type': 'Answer', text: X.faqA(v, r) } }] }];
    out(url, P({ title: X.coTitle(v, r), desc: X.coDesc(v, r), url, de, ld },
      PG.intro(X.coH1(v), X.coLead(v, r), PG.crumbs([[PG.T.home, home], [X.crumb, C === 'de' ? '/checkout-rechner/' : PATHS[C]['/checkout-rechner/']], [String(v), url]]), null) + body, []));
    pages.push({ url, pri: '0.6', freq: 'yearly' });
  }
  // Spielerseiten
  const dOf = iso => new Date(iso).toLocaleDateString(loc, { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' });
  const tOf = iso => new Date(iso).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', timeZone: tz });
  const sorted = [...players].sort((a, b) => (a.r ? a.r.rank : 999) - (b.r ? b.r.rank : 999) || a.name.localeCompare(b.name));
  for (const [i, p] of sorted.entries()) {
    const url = `${plBase}${p.slug}/`, de = `${PL_BASE.de}${p.slug}/`, r = p.r;
    const ms = data.matches.filter(m => m.player1 === p.name || m.player2 === p.name).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    const rows = ms.map(m => { const me1 = m.player1 === p.name, opp = me1 ? m.player2 : m.player1, done = m.sets1 != null && m.sets2 != null;
      const my = me1 ? m.sets1 : m.sets2, th = me1 ? m.sets2 : m.sets1, oppP = plMap.get(opp) ? `<a href="${plBase}${slugify(opp)}/">${esc(opp)}</a>` : esc(opp);
      const L = i => ` data-l="${esc(String(X.th[i] || '').replace(/<[^>]+>/g, ''))}"`; // Beschriftung für die gestapelte Handy-Ansicht (vorher leer, 23.12.2026)
      return `<tr${done ? (my > th ? ' class="win"' : ' class="loss"') : ''}><td${L(0)}>${dOf(m.starts_at)}</td><td${L(1)}>${tOf(m.starts_at)}</td><td${L(2)}>${(() => { const u = C === 'de' ? MATCH_PATH(m, NEWS_DRAW, slugify) : null; return u ? `<a href="${u}">${esc(rt[m.round] || m.round)}</a>` : esc(rt[m.round] || m.round); })()}</td><td${L(3)}>${oppP}</td><td${L(4)}>${done ? `${my}:${th}` : '–'}</td></tr>`; }).join('');
    const lost = ms.find(m => m.sets1 != null && m.sets2 != null && ((m.player1 === p.name) ? m.sets1 < m.sets2 : m.sets2 < m.sets1));
    const nextM = ms.find(m => m.sets1 == null && new Date(m.starts_at) > new Date());
    const mvN = r && r.prev_rank ? r.prev_rank - r.rank : 0;
    const story = (PG.news || []).find(n => (n.slug0 || n.slug) === `${p.slug}-darts-wm-2027`);
    const storyUrl = story ? (C === 'de' ? `/news/${story.slug}/` : story.path) : '';
    const neigh = r ? sorted.filter(x => x.r && Math.abs(x.r.rank - r.rank) <= 2 && x !== p) : [];
    const body = `<section class="band"><div class="wrap pl-page">
<h2>${X.wm}</h2>${ms.length ? `${nextM ? `<p class="pl-next"><b>${X.next}:</b> ${dOf(nextM.starts_at)}, ${tOf(nextM.starts_at)} – ${X.vs} ${esc(nextM.player1 === p.name ? nextM.player2 : nextM.player1)} (${esc(rt[nextM.round] || nextM.round)})${C === 'de' ? ` · ${SESS_L[sessOf(nextM.starts_at)]} · TV: ${TV_DE}` : ''}</p>` : ''}${lost ? `<p class="pl-out">${X.out(rt[lost.round] || lost.round)}</p>` : ''}
<table class="stack"><thead><tr>${X.th.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>` : (drawOpp(p.name) ? `<p class="pl-next"><b>${{ de: '1. Runde', en: 'First round', nl: 'Eerste ronde' }[C] || BX(C).firstRound.r1}:</b> ${X.vs} <a href="${plBase}${slugify(drawOpp(p.name))}/">${esc(drawOpp(p.name))}</a> – ${{ de: 'Termin folgt', en: 'date to be confirmed', nl: 'datum volgt' }[C] || BX(C).firstRound.tbc}${(() => { const t = DRAW.ties.find(t => t.p1 === p.name || t.p2 === p.name); return ` · <a href="${WM_MATCH_BASE[C]}${slugify(t.p1)}-vs-${slugify(t.p2)}/">${{ de: 'Vorschau zum Spiel', en: 'Match preview', nl: 'Voorbeschouwing' }[C] || BX(C).firstRound.preview}</a> · <a href="${C === 'de' ? '/darts-wm-turnierbaum/' : PATHS[C]['/darts-wm-turnierbaum/']}">${{ de: 'Turnierbaum', en: 'Bracket', nl: 'Toernooischema' }[C] || BX(C).firstRound.bracket}</a>`; })()}</p>` : `<p>${X.wmNone}</p>`)}
${C === 'de' ? bioBlock(p.slug, esc) : ''}
${storyUrl ? `<p><a class="btn-y" href="${storyUrl}">${X.story} ${esc(p.name)}</a></p>` : ''}
${neigh.length ? `<h2>${X.neigh}</h2><p class="co-near">${neigh.map(x => `<a href="${plBase}${x.slug}/">${x.r.rank}. ${esc(x.name)}</a>`).join(' ')}</p>` : ''}
<p><a class="btn-y" href="${C === 'de' ? '/pdc-weltrangliste/' : PATHS[C]['/pdc-weltrangliste/']}">${X.toOom}</a> <a class="btn-r" href="${C === 'de' ? '/darts-tippspiel/' : PATHS[C]['/darts-tippspiel/']}">${X.toTipp}</a></p>
${PG.promo}</div></section>`;
    const bLd = C === 'de' ? bioLd(p.slug, p.name, url, SITE) : null;
    const ld = [crumbs([['Darts aktuell', home], [X.plCrumb, C === 'de' ? '/pdc-weltrangliste/' : PATHS[C]['/pdc-weltrangliste/']], [p.name, url]]), bLd || { '@context': 'https://schema.org', '@type': 'Person', name: p.name, jobTitle: X.pro, url: SITE + url }];
    out(url, P({ title: bLd ? `${p.name}: Steckbrief, Erfolge & Darts-WM 2027 | Darts aktuell` : X.plTitle(p.name), desc: X.plDesc(p.name, r), url, de, ld },
      PG.intro(esc(p.name), X.plLead(esc(p.name), r) + X.mv(mvN), PG.crumbs([[PG.T.home, home], [X.plCrumb, C === 'de' ? '/pdc-weltrangliste/' : PATHS[C]['/pdc-weltrangliste/']], [p.name, url]]), null) + body, []));
    pages.push({ url, pri: '0.6', freq: 'daily' });
  }
  // Liveticker
  const lUrl = C === 'de' ? '/liveticker/' : PATHS[C]['/liveticker/'];
  out(lUrl, P({ title: X.ltTitle, desc: X.ltDesc, url: lUrl, de: '/liveticker/', ld: crumbs([['Darts aktuell', home], [X.ltCrumb, lUrl]]) },
    PG.intro(X.ltH1, X.ltIntro, PG.crumbs([[PG.T.home, home], [X.ltCrumb, lUrl]]), C === 'de' ? [lUrl, X.ltShare] : null) + `<section class="band"><div class="wrap"><div id="live" class="live" aria-live="polite"></div></div></section>`, ['db', 'live']));
  pages.push({ url: lUrl, pri: '0.9', freq: 'always' });
  // Abmeldung von der Tipp-Erinnerung (Link aus der Mail)
  const UN = { de: ['/erinnerung-abmelden/', 'Tipp-Erinnerung abbestellen', 'Erinnerung <span>abbestellen</span>', 'Einen Moment …', 'Erledigt: Du bekommst keine Tipp-Erinnerungen mehr. Einschalten kannst du sie jederzeit wieder im Tippspiel.', 'Der Link ist ungültig oder schon benutzt. Du kannst die Erinnerung im Tippspiel unter deinem Spielernamen ausschalten.', 'Zum Tippspiel', '/darts-tippspiel/'],
    en: ['/en/unsubscribe/', 'Unsubscribe from reminders', 'Stop <span>reminders</span>', 'One moment …', 'Done: you will not get any more reminders. You can switch them back on in the predictor at any time.', 'This link is invalid or was already used. You can switch reminders off in the predictor below your player name.', 'Go to the predictor', '/en/darts-predictor/'],
    nl: ['/nl/afmelden/', 'Afmelden voor herinneringen', 'Herinneringen <span>uitzetten</span>', 'Een moment …', 'Gelukt: je krijgt geen herinneringen meer. Je kunt ze in de poule altijd weer aanzetten.', 'Deze link is ongeldig of al gebruikt. Je kunt herinneringen in de poule onder je spelersnaam uitzetten.', 'Naar de poule', '/nl/wk-darts-poule/'] }[C] || BX(C).un;
  out(UN[0], P({ title: UN[1] + ' | Darts aktuell', desc: UN[1], url: UN[0], de: '/erinnerung-abmelden/', noindex: true },
    PG.intro(UN[2], '', '', null) + `<section class="band"><div class="wrap"><p id="unsub" class="lt-empty">${UN[3]}</p><p><a class="btn-r" href="${UN[7]}" style="display:inline-block;padding:10px 18px;text-decoration:none;font-weight:700">${UN[6]}</a></p></div></section>
<script>addEventListener('load',async()=>{const o=document.getElementById('unsub'),t=new URLSearchParams(location.search).get('t'),C=window.DARTS_CONFIG||{};let ok=false;try{if(t&&/^[0-9a-f-]{36}$/i.test(t)&&window.supabase){const sb=window.DARTS_SB||window.supabase.createClient(C.supabaseUrl,C.supabaseAnonKey);const r=await sb.rpc('reminder_unsubscribe',{p_token:t});ok=!r.error&&r.data===true}}catch(e){}o.textContent=ok?${JSON.stringify(UN[4])}:${JSON.stringify(UN[5])}})</script>`, ['db']).replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">'));
  console.log(`${C}: ${170 - 1} Finish-Seiten, ${players.length} Spielerseiten, Liveticker`);
}

// Versionsnummern auch für die Sprach-Skripte (die Seiten oben sind schon geschrieben → nachträglich ersetzen)
for (const C of Object.keys(LANGS)) {
  const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.html')) { let h = fs.readFileSync(p, 'utf8'); for (const n of ['app.js', 'tippspiel.js', 'news.js']) h = h.split(`"/${C}/${n}"`).join(`"/${C}/${n}?v=${VER[C + '/' + n]}"`); fs.writeFileSync(p, h); } } };
  walk(path.join(OUT, C));
}

const { rulesPages } = await import('./rules.mjs');
rulesPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc, SITE, tippPromo });
const { tippsPages } = await import('./tipps.mjs');
tippsPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc, SITE, tippPromo });
// Darts-Akademie (Kurs, nur Deutsch): Lehrplan in scripts/kurs/, App in kurs.js – Bauplan docs/KURS-SPEC.md
{
  const { KURS } = await import('./kurs/index.mjs');
  // Standardwege der Checkout-Tabelle für den Checkout-Trainer (Vollkurs), gleiche Logik wie /checkout-rechner/
  const checkouts = {}; for (let v = 2; v <= 170; v++) { const r = suggest(v); if (r) checkouts[v] = r.map(d => d.l); }
  const kj = JSON.stringify({ ...KURS, checkouts });
  fs.writeFileSync(path.join(OUT, 'kurs-data.json'), kj);
  const kv = crypto.createHash('sha1').update(kj).digest('hex').slice(0, 8);
  const { kursPages } = await import('./kurs-page.mjs');
  kursPages({ page: (m, b, sc) => page(m, b, sc).replace('"/kurs-data.json"', `"/kurs-data.json?v=${kv}"`), intro, crumbNav, crumbs, write, pages, esc, SITE, tippPromo, KURS });
  const { kursShopPages } = await import('./kurs-shop.mjs');
  kursShopPages({ page, intro, crumbNav, crumbs, write, esc });
}
// Ratgeber & Kaufberatung (nur Deutsch): Aufhängen/Maße, Dartscheibe, Pfeile, E-Dart, Licht, Matte – Affiliate-Schalter in scripts/affiliate.mjs (aus)
const { ratgeberPages } = await import('./ratgeber.mjs');
ratgeberPages({ page, intro, crumbNav, crumbs, write, pages, esc, SITE, tippPromo });
// Evergreen (nur DE): Weltmeister-Liste, Turnierkalender, Darts-Begriffe, Darts-Spiele (ersetzen die aus der Startseite abgeleiteten Seiten in v2.mjs)
const { evergreenPages } = await import('./evergreen.mjs');
evergreenPages({ data, page, intro, crumbNav, crumbs, write, pages, esc, slugify, SITE, tippPromo, plSlugs: new Set(players.map(p => p.slug)) });
// SEO-Runde 4 (nur DE): WM-2027-Archiv, Premier League 2027, Darts im TV, Darts in Deutschland, Preisgeld, Rekorde, Weiterleitungen alter News
const { runde4Pages, wmNachher } = await import('./runde4.mjs');
const R4 = runde4Pages({ data, DRAW, GER, oom, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, OUT, plSlugs: new Set(players.map(p => p.slug)), wmId: tpWm ? tpWm.id : null, plTour: tpTours.find(t => /^premier-league/.test(t.slug || '')) || null });
// SEO-Runde 5 (nur DE): Spielseiten ab der 2. Runde + Rundenseiten 3. Runde bis Finale (scripts/runde5.mjs)
const { runde5Pages, linkRounds } = await import('./runde5.mjs');
{ const { FINALS } = await import('./evergreen.mjs'); runde5Pages({ data, DRAW, GER, oom, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, TZ, FINALS, plSlugs: new Set(players.map(p => p.slug)) }); }
// SEO-Runde 6 (nur DE, 31.12.2026): Turnierseiten World Masters, UK Open, World Matchplay (scripts/runde6.mjs)
{ const { runde6Pages } = await import('./runde6.mjs'); console.log('Runde 6: Turnierseiten', runde6Pages({ data, oom, oomMeta, esc, slugify, write, page, intro, crumbNav, crumbs, pages, SITE, tippPromo, plSlugs: new Set(players.map(p => p.slug)) }).join(', ')); }
{ const { affPrivacy } = await import('./affiliate.mjs'); const dp = path.join(OUT, 'datenschutz.html'), add = affPrivacy();
  if (add && fs.existsSync(dp)) { const h = fs.readFileSync(dp, 'utf8'); if (h.includes('<h2>6. Deine Rechte</h2>')) fs.writeFileSync(dp, h.replace('<h2>6. Deine Rechte</h2>', add + '\n<h2>6. Deine Rechte</h2>')); else console.warn('Datenschutz: Stelle für den Affiliate-Absatz nicht gefunden'); } }
wmIntl({ DRAW, data, oom, esc, slugify, write, crumbs, pages, PAGERS, PATHS, PL_BASE, SITE });
{ const { wmResultsIntl } = await import('./wm-results-intl.mjs'); console.log('WM-Ergebnisse EN/NL/ES/FR:', wmResultsIntl({ data, esc, slugify, write, crumbs, pages, PAGERS, PL_BASE })); }
const { newsletterPages } = await import('./newsletter.mjs');
newsletterPages({ page, intro, crumbNav, crumbs, write, pages, PAGERS, esc });
/* ---------- Dünne Vorlagen-Seiten: noindex,follow und raus aus der Sitemap (17.12.2026) ----------
   Gemessen an den eindeutigen Wörtern je Seite (_site): Finish-Seiten 170–2 haben im Mittel nur ~7 eigene Wörter,
   Spielerseiten von Spielern ohne WM-Teilnahme nur Platz + Nachbarn. Die Seiten bleiben erreichbar und verlinkt,
   Google soll sie nur nicht mehr indexieren. WM-Spielseiten, Spielerseiten der WM-Teilnehmer und alles andere bleiben drin. */
const WM_SLUGS = new Set([...data.matches.flatMap(m => [m.player1, m.player2]), ...(DRAW ? DRAW.ties.flatMap(t => [t.p1, t.p2]) : [])].filter(n => n && !/^(tbd|tba)$/i.test(n)).map(slugify));
const STORY_SLUGS = new Set(data.news.map(n => n.slug0 || n.slug).filter(x => /-darts-wm-2027$/.test(x || '')).map(x => x.replace(/-darts-wm-2027$/, '')));
const reAlt = b => Object.values(b).map(x => x.slice(1, -1).replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|');
const RE_THIN_CO = new RegExp(`^\\/(?:${reAlt(CO_BASE)})\\/\\d+\\/$`), RE_THIN_PL = new RegExp(`^\\/(?:${reAlt(PL_BASE)})\\/([^/]+)\\/$`);
const isThin = u => {
  if (NEWS_NOINDEX.has(u)) return true;
  if (RE_THIN_CO.test(u)) return true;
  const m = u.match(RE_THIN_PL);
  return m ? !WM_SLUGS.has(m[1]) && !STORY_SLUGS.has(m[1]) : false;
};
{ const before = pages.length; for (let i = pages.length; i--;) if (isThin(pages[i].url)) pages.splice(i, 1); console.log(`noindex: ${before - pages.length} dünne Seiten aus der Sitemap genommen`); }
/* ---------- sitemap.xml & robots.txt ---------- */
const now = new Date().toISOString().slice(0, 10);
// sitemap.xml wird weiter unten geschrieben (nach den Tagesseiten, sonst fehlen /darts-heute/ & Co.)
write('robots.txt', `User-agent: *\nDisallow: /admin.html\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/news-sitemap.xml\n`);
write('404.html', page({ title: 'Seite nicht gefunden | Darts aktuell', desc: 'Diese Seite gibt es nicht (mehr).', url: '/404.html' },
  intro('Daneben <span>geworfen</span>', 'Diese Seite gibt es nicht (mehr). Vielleicht suchst du eines davon:') + `<section class="band"><div class="wrap"><p class="nf-links" id="nfLinks" style="display:flex;flex-wrap:wrap;gap:10px">${[['/', 'Startseite'], ['/liveticker/', 'Liveticker'], ['/darts-wm-spielplan/', 'WM-Spielplan'], ['/darts-wm-ergebnisse/', 'WM-Ergebnisse'], ['/darts-tippspiel/', 'Tippspiel'], ['/pdc-weltrangliste/', 'Weltrangliste'], ['/darts-kurs/', 'Darts-Kurs'], ['/news/', 'News']].map(([u, t]) => `<a class="btn-y" href="${u}">${t}</a>`).join('')}</p></div></section>
<script>(function(){var l=location.pathname.slice(0,4);var L={'/en/':{h:'Missed <span>the board</span>',p:'This page does not exist (any more). Maybe you are looking for one of these:',a:[['/en/','Home'],['/en/live-scores/','Live scores'],['/en/darts-world-championship-schedule/','World Championship schedule'],['/en/darts-predictor/','Predictor'],['/en/world-darts-championship-results/','Results'],['/en/pdc-order-of-merit/','Order of Merit'],['/en/news/','News']]},'/nl/':{h:'Mis <span>gegooid</span>',p:'Deze pagina bestaat niet (meer). Misschien zoek je een van deze:',a:[['/nl/','Home'],['/nl/live-uitslagen/','Live-uitslagen'],['/nl/wk-darts-speelschema/','WK-speelschema'],['/nl/wk-darts-poule/','Poule'],['/nl/wk-darts-uitslagen/','Uitslagen'],['/nl/pdc-wereldranglijst/','Wereldranglijst'],['/nl/nieuws/','Nieuws']]}${Object.entries(EXTRA).filter(([, X]) => X && X.build && X.build.nf404).map(([c, X]) => `,'/${c}/':${JSON.stringify({ ...X.build.nf404, t: X.build.nf404Title })}`).join('')}}[l];if(!L)return;document.documentElement.lang=l.slice(1,3);var h=document.querySelector('h1');if(h)h.innerHTML=L.h;var p=h&&h.parentNode.querySelector('p');if(p)p.textContent=L.p;document.title=(L.t||(l==='/en/'?'Page not found':'Pagina niet gevonden'))+' | Darts aktuell';document.getElementById('nfLinks').innerHTML=L.a.map(function(x){return '<a class="btn-y" href="'+x[0]+'">'+x[1]+'</a>'}).join('')})()</script>`).replace(/<meta name="robots" content="[^"]*">\n?/, '').replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">')); // nur ein robots-Tag (vorher zusätzlich max-image-preview)
/* ---------- „Darts heute“: Seiten für die häufigsten Tages-Suchanfragen ---------- */
{
  const dayStr = off => new Date(Date.now() + off * 864e5).toLocaleDateString('sv-SE', { timeZone: TZ });
  const D0 = dayStr(0), D1 = dayStr(-1), DP = dayStr(1);
  const dLbl = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ });
  const dShort = d => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: TZ });
  const tOf = iso => new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  const bOf = iso => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
  const WMTV = 'SPORT1 (Free-TV und kostenloser Stream) und DAZN';
  const rowsFor = d => {
    const wm = data.matches.filter(m => m.starts_at && bOf(m.starts_at) === d).map(m => ({ event: 'Darts-WM 2027', starts_at: m.starts_at, round: m.round, player1: m.player1, player2: m.player2, s1: m.sets1, s2: m.sets2, ls1: m.live_s1, ls2: m.live_s2, fmt: m.best_of ? `Best of ${m.best_of} Sätze` : '', tv: WMTV, note: m.live_note, wm: 1 }));
    return [...wm, ...data.tagesplan.filter(r => r.day === d)];
  };
  const evOn = d => data.events.filter(e => e.start <= d && (e.end || e.start) >= d);
  const nextEv = d => data.events.filter(e => e.start > d).sort((a, b) => a.start.localeCompare(b.start))[0];
  const pl = n => { const p = plMap.get(n); return p ? `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>` : esc(n || 'N.N.'); };
  const done = r => r.s1 != null && r.s2 != null;
  const CTRY = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
  const fl = n => CTRY[n] ? flagSvg(CTRY[n], 'de', 'lt-f') : '<span class="lt-f lt-f0" aria-hidden="true"></span>';
  const table = (rows, withRes) => {
    if (!rows.length) return '';
    const by = {}; rows.forEach(r => (by[r.event] = by[r.event] || []).push(r));
    return Object.entries(by).map(([ev, rs]) => { let last = ''; return `<h3>${esc(ev)}</h3><ol class="lt-list dh-cards">${rs.map(r => {
      const st = done(r) ? 'done' : r.ls1 != null ? 'live' : 'next';
      const w1 = st === 'done' && r.s1 > r.s2, w2 = st === 'done' && r.s2 > r.s1;
      const t = r.starts_at ? tOf(r.starts_at) + ' Uhr' : (r.note && /Abend/.test(r.note) ? 'Abend' : r.note && /Nachmittag/.test(r.note) ? 'Nachmittag' : '');
      const key = t + '|' + (r.round || '');
      const head = key !== last ? `<li class="lt-sess">${t ? `<time>${t}</time>` : ''}<span>${esc(r.round || '')}${r.fmt ? ' · ' + esc(r.fmt) : ''}</span></li>` : ''; last = key;
      const sc = (a, b) => st === 'done' ? a : st === 'live' ? b : '–';
      const row = (n, s, w) => `<div class="lt-pl${w ? ' win' : ''}">${fl(n)}<span class="lt-n">${pl(n)}</span><b class="lt-s">${s}</b></div>`;
      const top = st === 'live' ? '<div class="lt-top"><span class="lt-badge live"><span class="lt-dot"></span>Live</span></div>' : st === 'done' ? '<div class="lt-top"><span class="lt-badge done">Beendet</span></div>' : '';
      return `${head}<li class="lt-m ${st}">${top}${row(r.player1, sc(r.s1, r.ls1), w1)}${row(r.player2, sc(r.s2, r.ls2), w2)}</li>`; }).join('')}</ol>`; }).join('');
  };
  // Spielfreie Tage mitten in der WM (Weihnachtspause 24.–26.12.): nicht „WM läuft, SPORT1 überträgt“ melden, sondern Pause + nächster Spieltag (23.12.2026)
  const wmPause = d => { const ms = data.matches.filter(m => m.starts_at); if (ms.some(m => bOf(m.starts_at) === d) || !ms.some(m => bOf(m.starts_at) < d)) return null;
    const nx = ms.filter(m => bOf(m.starts_at) > d).sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0]; if (!nx) return null;
    const ev = evOn(d).find(e => /WM/.test(e.name)); if (!ev) return null;
    return { ev, txt: `<b>${esc(ev.name)}</b>: ${d === D0 ? 'heute' : 'an diesem Tag'} spielfrei${/-12-2[4-6]$/.test(d) ? ' (Weihnachtspause)' : ''}. Weiter geht es am <b>${dLbl(bOf(nx.starts_at))}</b> um ${tOf(nx.starts_at)} Uhr – <a href="/darts-wm-spielplan/">zum Spielplan</a>.` }; };
  const evInfo = d => { const pz = wmPause(d); const ev = evOn(d).filter(e => !pz || e !== pz.ev); if (pz && !ev.length) return `<p>${pz.txt}</p>`; if (!ev.length) { const n = nextEv(d); return `<p>${d === D0 ? 'Heute' : 'An diesem Tag'} steht kein großes PDC-Turnier an.${n ? ` Weiter geht es mit <b>${esc(n.name)}</b> (${esc(n.location || '')}) ab ${dLbl(n.start)}.` : ''}</p>`; }
    return `<ul class="dh-ev">${ev.map(e => `<li><b>${esc(e.name)}</b>${e.location ? ` – ${esc(e.location)}` : ''} <span class="note">(${dShort(e.start)}${e.end && e.end !== e.start ? ' bis ' + dShort(e.end) : ''})</span></li>`).join('')}</ul>`; };
  const tvInfo = d => { const pz = wmPause(d), ev = evOn(d).filter(e => !pz || e !== pz.ev), rows = rowsFor(d); if (pz && !ev.length && !rows.length) return `<p>Heute keine Live-Übertragung – ${pz.txt.replace(/^<b>[^<]*<\/b>: heute /, 'die Darts-WM ist heute ')}</p>`; if (!ev.length && !rows.length) return '<p>Heute gibt es kein großes PDC-Turnier im Fernsehen.</p>';
    const tv = {}; rows.forEach(r => { if (r.tv) tv[r.event] = r.tv; });
    return `<ul class="dh-ev">${[...new Set([...ev.map(e => e.name), ...rows.map(r => r.event)])].filter(n => n !== 'WM-Auslosung' || true).map(n => `<li><b>${esc(n)}</b>: ${tv[n] ? esc(tv[n]) : /WM/.test(n) ? WMTV : 'Übertragung bei DAZN; ob und wann zusätzlich das Free-TV (SPORT1) zeigt, steht im aktuellen Programm des Senders'}</li>`).join('')}</ul>`; };
  const newsOn = d => data.news.filter(n => String(n.date).slice(0, 10) === d).slice(0, 8);
  const newsList = ns => ns.length ? `<ul class="dh-news">${ns.map(n => `<li><a href="/news/${n.slug}/">${esc(n.title)}</a></li>`).join('')}</ul>` : '';
  const stand = `<p class="note dh-stand">Stand: ${new Date().toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ })} Uhr – die Seite wird alle 30 Minuten aktualisiert.</p>`;
  const links = cur => `<div class="dh-links" role="navigation" aria-label="Darts heute">${[['/darts-heute/', 'Darts heute'], ['/darts-ergebnisse-heute/', 'Ergebnisse heute'], ['/darts-ergebnisse-gestern/', 'Ergebnisse gestern'], ['/darts-wm-ergebnisse/', 'WM-Ergebnisse'], ['/darts-heute-im-tv/', 'Darts heute im TV'], ['/darts-spielplan-heute/', 'Spielplan heute'], ['/liveticker/', 'Live-Ticker'], ['/darts-fragen/', 'Darts-Fragen']].map(([u, l]) => u === cur ? `<span>${l}</span>` : `<a href="${u}">${l}</a>`).join('')}</div>`;
  const evLD = rows => rows.slice(0, 40).map(r => ({ '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${r.player1} vs ${r.player2} – ${r.event}${r.round ? ' (' + r.round + ')' : ''}`, startDate: r.starts_at || r.day, sport: 'Darts', eventStatus: 'https://schema.org/EventScheduled', location: { '@type': 'Place', name: r.wm ? 'Alexandra Palace, London' : (evOn(r.day || D0)[0] || {}).location || r.event }, competitor: [{ '@type': 'Person', name: r.player1 }, { '@type': 'Person', name: r.player2 }] }));
  const faq = qs => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const r0 = rowsFor(D0), r1 = rowsFor(D1), rp = rowsFor(DP);
  // Spielpause (Weihnachten, Silvester): die Spiele des nächsten WM-Spieltags gleich zeigen, statt nur „weiter geht es am …“ (Runde 5, 24.12.2026)
  const ND = (() => { if (r0.length || !wmPause(D0)) return null; const nx = data.matches.filter(m => m.starts_at && bOf(m.starts_at) > D0).sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0]; const d = nx && bOf(nx.starts_at); return d && d !== DP ? d : null; })();
  const nextDay = ND ? `<h2>Nächster WM-Spieltag: ${dLbl(ND)}</h2>${table(rowsFor(ND), false)}<p class="note">Alle Zeiten deutsche Zeit; live bei ${WMTV}.</p>` : '';
  const evNames = d => evOn(d).map(e => e.name).join(', ');
  const sum0 = r0.length ? `${r0.length} Spiele (${[...new Set(r0.map(r => r.event))].join(', ')}), davon ${r0.filter(done).length} beendet` : wmPause(D0) ? `heute spielfrei bei der Darts-WM${/-12-2[4-6]$/.test(D0) ? ' (Weihnachtspause)' : ''}` : (evNames(D0) ? `heute läuft: ${evNames(D0)}` : 'heute kein großes PDC-Turnier');
  const DH = [
    { url: '/darts-heute/', title: `Darts heute (${dShort(D0)}): Spiele, Ergebnisse, TV & Live-Ticker | Darts aktuell`, desc: `Darts heute, ${dLbl(D0)}: ${sum0}. Alle Spiele mit Uhrzeit, Ergebnisse, wer überträgt (TV & Stream) und der Live-Ticker.`, h1: 'Darts <span>heute</span>',
      lead: `${dLbl(D0)}: alle Darts-Spiele des Tages mit Uhrzeit und Ergebnis, die TV-Übertragung und der Live-Ticker – auf einen Blick.`,
      body: `<h2>Was läuft heute?</h2>${evInfo(D0)}${nextDay}<h2>Spiele und Ergebnisse heute</h2>${table(r0, false) || '<p>Für heute sind keine Spiele eingetragen.</p>'}<p><a class="btn-r" href="/liveticker/">Zum Live-Ticker</a></p><h2>Darts heute im TV</h2>${tvInfo(D0)}${rp.length ? `<h2>Morgen, ${dLbl(DP)}</h2>${table(rp, false)}` : wmPause(DP) ? `<h2>Morgen, ${dLbl(DP)}</h2><p>${wmPause(DP).txt}</p>` : ''}${r1.length ? `<h2>Gestern</h2><p><a href="/darts-ergebnisse-gestern/">Alle Ergebnisse von gestern</a></p>` : ''}${newsOn(D0).length ? `<h2>Darts-News von heute</h2>${newsList(newsOn(D0))}` : ''}`,
      ld: [faq([['Wo läuft Darts heute im TV?', tvInfo(D0).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()], ['Welche Darts-Spiele sind heute?', sum0 + '.']]), ...evLD(r0)] },
    { url: '/darts-ergebnisse-heute/', title: `Darts Ergebnisse heute (${dShort(D0)}): alle Spiele & Resultate | Darts aktuell`, desc: `Darts-Ergebnisse von heute, ${dLbl(D0)}: ${r0.filter(done).length} von ${r0.length || 0} Spielen beendet. Alle Resultate, Sieger und laufende Spiele – aktualisiert alle 30 Minuten.`, h1: 'Darts Ergebnisse <span>heute</span>',
      lead: `Alle Darts-Ergebnisse von ${dLbl(D0)}. Sieger sind fett markiert, laufende Spiele siehst du im Live-Ticker.`,
      body: `${table(r0, true) || `<p>Heute gibt es noch keine Ergebnisse.</p>${evInfo(D0)}`}<p><a class="btn-r" href="/liveticker/">Live-Ticker</a> <a class="btn-y" href="/darts-ergebnisse-gestern/">Ergebnisse von gestern</a></p>`,
      ld: [faq([['Wie sind die Darts-Ergebnisse heute?', r0.filter(done).length ? r0.filter(done).map(r => `${r.player1} ${r.s1}:${r.s2} ${r.player2}`).slice(0, 12).join(', ') + '.' : 'Heute sind noch keine Spiele beendet.']]), ...evLD(r0)] },
    { url: '/darts-ergebnisse-gestern/', title: `Darts Ergebnisse von gestern (${dShort(D1)}) & gestern Abend | Darts aktuell`, desc: `Darts gestern Abend: alle Ergebnisse von ${dLbl(D1)}${r1.length ? ` – ${r1.filter(done).length} Spiele` : ''}. Sieger, Resultate und was heute folgt.`, h1: 'Darts Ergebnisse <span>gestern</span>',
      lead: `Alle Ergebnisse von ${dLbl(D1)} – auch vom Abend. Sieger sind fett markiert.`,
      body: `${table(r1, true) || `<p>Gestern wurden keine großen PDC-Spiele gespielt.</p>`}${newsOn(D1).length ? `<h2>Berichte von gestern</h2>${newsList(newsOn(D1))}` : ''}<p><a class="btn-r" href="/darts-heute/">Was läuft heute?</a></p>`,
      ld: [faq([['Wie hat Darts gestern Abend geendet?', r1.filter(done).length ? r1.filter(done).map(r => `${r.player1} ${r.s1}:${r.s2} ${r.player2}`).slice(0, 12).join(', ') + '.' : 'Gestern fanden keine großen PDC-Spiele statt.']])] },
    { url: '/darts-heute-im-tv/', title: `Darts heute live im TV & Stream (${dShort(D0)}): Wer überträgt? | Darts aktuell`, desc: `Darts-Live-Übertragung heute, ${dLbl(D0)}: welche Turniere laufen, wann die Sessions beginnen und wo du sie im Free-TV oder Stream siehst.`, h1: 'Darts heute <span>im TV</span>',
      lead: `Wo läuft Darts heute live? Turniere, Sessions und Sender für ${dLbl(D0)}.`,
      body: `<h2>Übertragung heute</h2>${tvInfo(D0)}<h2>Was läuft heute?</h2>${evInfo(D0)}${table(r0, false)}<p class="note">Angaben zu Sendern ohne Gewähr – maßgeblich ist das aktuelle Programm von SPORT1 und DAZN.</p>`,
      ld: [faq([['Wo kann man Darts heute live sehen?', tvInfo(D0).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()]])] },
    { url: '/darts-spielplan-heute/', title: `Darts Spielplan heute & morgen (${dShort(D0)}) | Darts aktuell`, desc: `Darts-Spielplan für heute, ${dLbl(D0)}, und morgen: alle Partien mit Uhrzeit, Runde und Turnier.`, h1: 'Darts Spielplan <span>heute</span>',
      lead: `Alle Partien von heute und morgen mit Uhrzeit (deutsche Zeit), Runde und Turnier.`,
      body: `<h2>Heute, ${dLbl(D0)}</h2>${table(r0, false) || evInfo(D0)}<h2>Morgen, ${dLbl(DP)}</h2>${table(rp, false) || evInfo(DP)}${nextDay}<p><a class="btn-y" href="/darts-wm-spielplan/">Kompletter WM-Spielplan</a></p>`,
      ld: [...evLD([...r0, ...rp, ...(ND ? rowsFor(ND) : [])])] },
  ];
  for (const P of DH) {
    write(P.url.slice(1) + 'index.html', pageFn({ title: P.title, desc: P.desc, url: P.url, ld: [crumbs([['Darts aktuell', '/'], [P.h1.replace(/<[^>]+>/g, ''), P.url]]), ...P.ld] },
      intro(P.h1, P.lead, crumbNav([['Startseite', '/'], [P.h1.replace(/<[^>]+>/g, ''), P.url]]), [P.url, P.title.replace(' | Darts aktuell', '') + ' 🎯']) + `<section class="band"><div class="wrap dh">${stand}${P.body}${tippPromo}<div class="dh-more"><h2>Mehr Darts für heute</h2>${links(P.url)}</div></div></section>`, []));
    pages.push({ url: P.url, pri: '0.9', freq: 'hourly' });
  }
  // Startseite: Block „Heute bei der WM“
  function wmToday() {
    const today = dayOf(new Date().toISOString());
    const li = m => { const done = m.sets1 != null && m.sets2 != null, de = GER.has(m.player1) || GER.has(m.player2);
      return `<li${de ? ' class="de"' : ''}><span class="t">${timeOf(m.starts_at)}</span> ${plLink(m.player1)} <b>${done ? `${m.sets1}:${m.sets2}` : '–'}</b> ${plLink(m.player2)}</li>`; };
    const sessList = rows => ['Nachmittag', 'Abend'].map(S => [S, rows.filter(m => sessOf(m.starts_at) === S)]).filter(([, r]) => r.length)
      .map(([S, r]) => `<h3>${S} · ab ${timeOf(lk(r[0]))} Uhr</h3><ul>${r.map(li).join('')}</ul>`).join('');
    const all = [...data.matches].sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    const todays = all.filter(m => dayOf(m.starts_at) === today);
    let head, body;
    if (todays.length) { head = 'Heute bei der <span>WM</span>'; body = sessList(todays); }
    else { const next = all.find(m => dayOf(m.starts_at) > today);
      if (next) { const d = dayOf(next.starts_at); head = 'Nächste <span>WM-Spiele</span>'; body = `<p class="wt-day">${dayLabel(d)}</p>` + sessList(all.filter(m => dayOf(m.starts_at) === d)); }
      else if (DRAW) { head = 'Die WM-<span>Auslosung</span> ist raus'; body = `<p>Littler gegen Kist, Wade gegen Beau Greaves – und so starten die Deutschen:</p><ul>${DRAW.ties.filter(t => GER.has(t.p1) || GER.has(t.p2)).map(t => `<li class="de">${plLink(t.p1)} <b>vs</b> ${plLink(t.p2)}</li>`).join('')}</ul><p><a class="btn-y" href="/darts-wm-auslosung/">Alle 64 Duelle</a></p>`; }
      else if (today <= '2026-11-30') { head = 'WM-<span>Auslosung</span>'; body = `<p>Am <b>Montag, 30. November</b> wird das 128er-Feld der Darts-WM ausgelost. Danach stehen hier und im Spielplan alle Paarungen mit Session, deutscher Uhrzeit und TV-Sender.</p>`; }
      else if (today <= '2027-01-03') { head = 'Darts-<span>WM</span>'; body = `<p>Die Paarungen werden gerade eingetragen – schau gleich noch mal rein.</p>`; }
      else return ''; }
    return `<div class="wm-today"><h2>${head}</h2>${body}<p class="wt-foot">TV: ${TV_DE}</p><p class="wt-links"><a class="go" href="/darts-tippspiel/" data-opentipp>Jetzt tippen</a><a href="/darts-wm-spielplan/">Kompletter Spielplan</a></p></div>`;
  }
  // Startseite: Schnellzugriff auf die Tagesseiten
  const ip = path.join(OUT, 'index.html');
  if (fs.existsSync(ip)) { const h = fs.readFileSync(ip, 'utf8'); const hook = '<!--WMTODAY-->';
    if (h.includes(hook)) { let x = h.replace(hook, wmToday()); const fi = x.lastIndexOf('<footer'); if (fi > 0) x = x.slice(0, fi) + `<section class="band dh-foot"><div class="wrap"><h2>Darts heute &amp; mehr</h2>${links('')}</div></section>\n` + x.slice(fi); fs.writeFileSync(ip, x); }
  }
}

/* ---------- WM-Ergebnisse: alle Resultate nach Runden, Ausgeschiedene, Statistik (22.12.2026, SEO „darts wm ergebnisse“) ----------
   Wird bei jedem 30-Minuten-Build aus `matches` neu berechnet. Eigene Suchabsicht neben dem Spielplan (dort nach Tagen/Sessions). */
{
  const url = '/darts-wm-ergebnisse/';
  const ROUNDS = ['Finale', 'Halbfinale', 'Viertelfinale', 'Achtelfinale', '3. Runde', '2. Runde', '1. Runde'];
  const isDone = m => m.sets1 != null && m.sets2 != null;
  const all = (data.matches || []).filter(m => m.player1 && m.player2 && m.starts_at);
  const done = all.filter(isDone);
  if (done.length) {
    const loser = m => m.sets1 > m.sets2 ? m.player2 : m.player1, winner = m => m.sets1 > m.sets2 ? m.player1 : m.player2;
    const out = new Map(); for (const m of done) out.set(loser(m), m);
    const field = new Set(all.flatMap(m => [m.player1, m.player2]).filter(n => !/^(tbd|tba)$/i.test(n)));
    const alive = [...field].filter(n => !out.has(n)).sort((a, b) => a.localeCompare(b));
    const curRound = [...ROUNDS].reverse().find(r => all.some(m => m.round === r && !isDone(m))) || ROUNDS.find(r => all.some(m => m.round === r)) || '1. Runde'; // früheste Runde mit offenen Spielen (vorher: späteste eingetragene → „läuft die 3. Runde“, obwohl die 2. noch lief)
    const finM = done.find(m => m.round === 'Finale' && m.sets1 !== m.sets2); // nach dem Finale: Weltmeister statt „aktuell läuft“ (Runde 4)
    const finTxt = finM ? `${winner(finM)} ist Weltmeister 2027 (${Math.max(finM.sets1, finM.sets2)}:${Math.min(finM.sets1, finM.sets2)} im Finale gegen ${loser(finM)})` : '';
    const stand = new Date().toLocaleString('de-DE', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ });
    const gerDone = done.filter(m => GER.has(m.player1) || GER.has(m.player2)).sort((a, b) => b.starts_at.localeCompare(a.starts_at));
    const gerAlive = alive.filter(n => GER.has(n)), gerOut = [...out.keys()].filter(n => GER.has(n));
    const pLink = n => `<a href="/spieler/${slugify(n)}/">${esc(n)}</a>`;
    const resTxt = m => `${m.player1} ${m.sets1}:${m.sets2} ${m.player2}`;
    // Statistik nur aus Spielen, für die Werte vorliegen – offen kennzeichnen, wie viele das sind
    const st = done.filter(m => m.stats && m.stats.p1 && m.stats.p2);
    const perf = st.flatMap(m => [[m.player1, m.player2, m.stats.p1, m], [m.player2, m.player1, m.stats.p2, m]]);
    const top = (k, n = 5) => perf.filter(p => p[2][k] != null).sort((a, b) => b[2][k] - a[2][k]).slice(0, n);
    const statBox = st.length >= 8 ? `<h2 id="statistik">Statistik: höchste Averages, meiste 180er, höchste Finishes</h2><p class="note">Ausgewertet sind ${st.length} von ${done.length} beendeten Spielen, für die schon Statistiken vorliegen. Die Liste wird mit jedem Update vollständiger.</p>
<table class="stack"><thead><tr><th>Wertung</th><th>Spieler</th><th>Wert</th><th>Spiel</th></tr></thead><tbody>${[['Average', 'average', v => v.toFixed(2).replace('.', ',')], ['180er', '180s', v => v], ['Höchstes Finish', 'highest_checkout', v => v]].flatMap(([lab, k, f]) => top(k, 3).map((p, i) => `<tr><td data-l="Wertung">${i ? '' : lab}</td><td data-l="Spieler">${pLink(p[0])}</td><td data-l="Wert"><b>${f(p[2][k])}</b></td><td data-l="Spiel">gegen ${esc(p[1])} (${esc(p[3].round)}, ${p[3].sets1}:${p[3].sets2})</td></tr>`)).join('')}</tbody></table>` : '';
    const roundsHtml = ROUNDS.filter(r => done.some(m => m.round === r)).map(r => {
      const rs = done.filter(m => m.round === r).sort((a, b) => b.starts_at.localeCompare(a.starts_at));
      const open = all.filter(m => m.round === r && !isDone(m)).length;
      return `<h2 id="${slugify(r)}">${esc(r)}: ${rs.length} Ergebnis${rs.length === 1 ? '' : 'se'}${open ? ` (${open} Spiel${open === 1 ? '' : 'e'} offen)` : ''}</h2>${mCards(rs, { showDay: true })}`;
    }).join('');
    const toc = `<div class="wm-days" role="navigation" aria-label="Runden">${gerDone.length ? '<a href="#deutsche">Deutsche</a>' : ''}${ROUNDS.filter(r => done.some(m => m.round === r)).map(r => `<a href="#${slugify(r)}">${esc(r)}</a>`).join('')}<a href="#ausgeschieden">Ausgeschieden</a>${statBox ? '<a href="#statistik">Statistik</a>' : ''}</div>`;
    const inR = r => /Runde/.test(r) ? `in der ${r}` : `im ${r}`, artR = r => /Runde/.test(r) ? `die ${r}` : `das ${r}`;
    const outList = ROUNDS.slice().reverse().map(r => [r, [...out.entries()].filter(([, m]) => m.round === r).map(([n]) => n).sort((a, b) => a.localeCompare(b))]).filter(([, l]) => l.length);
    const body = `<section class="band"><div class="wrap dh"><p class="note dh-stand">Stand: ${stand} Uhr – ${done.length} von ${all.length} eingetragenen Spielen beendet. Die Seite wird alle 30 Minuten aktualisiert.</p>${toc}
${gerDone.length ? `<div class="wm-ger" id="deutsche"><h2>Ergebnisse der Deutschen</h2>${mCards(gerDone, { showDay: true })}<p>${gerAlive.length ? `Noch im Rennen: ${gerAlive.map(pLink).join(', ')}.` : 'Kein deutscher Spieler ist mehr im Turnier.'}${gerOut.length ? ` Ausgeschieden: ${gerOut.map(pLink).join(', ')}.` : ''} Mehr auf der Seite <a href="/darts-wm-deutsche-spieler/">Deutsche bei der WM</a>.</p></div>` : ''}
${roundsHtml}
<h2 id="ausgeschieden">Wer ist bei der Darts-WM 2027 ausgeschieden?</h2><p>${finM ? `Die WM ist beendet: ${esc(finTxt)}. Alle anderen ${out.size} Spieler sind ausgeschieden.` : `${out.size} Spieler sind raus, ${alive.length} sind noch im Rennen (aktuell läuft ${esc(artR(curRound))}).`}</p>${outList.map(([r, l]) => `<h3>Aus ${esc(inR(r))}</h3><p>${l.map(pLink).join(', ')}</p>`).join('')}
<h3>Noch im Rennen</h3><p>${alive.map(pLink).join(', ')}</p>
${statBox}
<p class="co-near"><a href="/darts-wm-spielplan/">Spielplan mit Uhrzeiten</a><a href="/darts-wm-turnierbaum/">Turnierbaum</a><a href="/darts-heute/">Darts heute</a><a href="/liveticker/">Live-Ticker</a><a href="/darts-wm-preisgeld/">Preisgeld</a></p>
${tippPromo}</div></section>`;
    const lastDone = [...done].sort((a, b) => b.starts_at.localeCompare(a.starts_at)).slice(0, 6);
    const faqQ = [
      ['Wie sind die letzten Ergebnisse der Darts-WM 2027?', lastDone.map(resTxt).join(', ') + '.'],
      ['Wer ist bei der Darts-WM 2027 ausgeschieden?', `Bisher sind ${out.size} Spieler ausgeschieden, zuletzt ${lastDone.map(loser).slice(0, 5).join(', ')}. Noch im Rennen sind ${alive.length} Spieler.`],
      ['Wie haben die Deutschen bei der Darts-WM 2027 gespielt?', gerDone.length ? gerDone.map(resTxt).join(', ') + '.' + (gerAlive.length ? ` Noch dabei: ${gerAlive.join(', ')}.` : ' Kein Deutscher ist mehr dabei.') : 'Die deutschen Spieler haben noch keine Partie beendet.'],
      finM ? ['Wer ist Darts-Weltmeister 2027?', `${finTxt}. Er bekommt 1 Million Pfund Preisgeld.`] : ['Wann ist das Finale der Darts-WM 2027?', 'Das Finale steigt am Sonntag, 3. Januar 2027, im Alexandra Palace in London. Der Weltmeister bekommt 1 Million Pfund.']];
    const evLd = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'PDC World Darts Championship 2027', alternateName: 'Darts-WM 2027', sport: 'Darts', startDate: '2026-12-11', endDate: '2027-01-03', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Alexandra Palace', address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' } }, organizer: { '@type': 'Organization', name: 'Professional Darts Corporation', url: 'https://www.pdc.tv' }, url: SITE + url };
    write(url.slice(1) + 'index.html', pageFn({ title: 'Darts-WM 2027 Ergebnisse: alle Resultate & wer ausgeschieden ist | Darts aktuell', desc: `Alle Ergebnisse der Darts-WM 2027 (Stand ${stand.split(',')[0]}): ${done.length} Spiele beendet, Resultate der Deutschen, wer ausgeschieden ist und wer noch im Rennen ist – nach Runden, aktualisiert alle 30 Minuten.`, url,
      ld: [crumbs([['Darts aktuell', '/'], ['Darts-WM 2027', '/darts-wm/'], ['Ergebnisse', url]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, evLd] },
      intro('Darts-WM 2027 <span>Ergebnisse</span>', finM ? `Alle Resultate der PDC-WM im Ally Pally nach Runden – die neuesten zuerst. ${esc(finTxt)}.` : `Alle Resultate der PDC-WM im Ally Pally nach Runden – die neuesten zuerst. Aktuell läuft ${esc(artR(curRound))}; ${alive.length} von ${field.size} Spielern sind noch dabei.`, crumbNav([['Startseite', '/'], ['Darts-WM 2027', '/darts-wm/'], ['Ergebnisse', url]]), [url, 'Darts-WM 2027: alle Ergebnisse 🎯']) + body, []));
    pages.push({ url, pri: '0.9', freq: 'hourly' });
  }
}

/* ---------- Darts-Fragen (häufige Google-Fragen) ---------- */
{
  const QA = [
    ['Wer ist der reichste Dartspieler?', 'Gemessen am Preisgeld ist Michael van Gerwen der erfolgreichste Dartspieler aller Zeiten: Im Januar 2026 hat er als Erster die Marke von 12 Millionen Pfund Karriere-Preisgeld geknackt. Zu den Top-Verdienern gehören außerdem Legenden wie Phil Taylor (16 WM-Titel), Gary Anderson und Peter Wright. Luke Littler ist nach nur wenigen Profijahren schon in den Top 10. Wie viel die Profis zusätzlich mit Sponsoren, Dart-Equipment und Showauftritten verdienen, ist nicht öffentlich – deshalb ist das Preisgeld der beste vergleichbare Maßstab.', [['Aktuelle PDC-Weltrangliste', '/pdc-weltrangliste/'], ['Michael van Gerwen', '/spieler/michael-van-gerwen/'], ['Luke Littler', '/spieler/luke-littler/']]],
    ['Was kostet ein Tisch im Ally Pally?', 'Bei der Darts-WM 2027 kostet ein Tischplatz im Alexandra Palace ab 75 Pfund in den ersten Runden, zum Finale 110 Pfund. Tribünenplätze gibt es ab 55 Pfund, die Hospitality im „501 Club“ ab 399 Pfund. Die Preise gelten pro Person und Session. Die Tickets wurden 2026 erstmals per Verlosung vergeben; die WM zieht dafür in die größere Great Hall mit über 5.000 Plätzen pro Session. Auf Zweitmarkt-Seiten werden Karten oft für ein Vielfaches angeboten – dort ist Vorsicht geboten.', [['WM-Spielplan mit allen Sessions', '/darts-wm-spielplan/']]],
    ['Warum sind so viele Dartspieler übergewichtig?', 'Darts ist traditionell ein Kneipensport und körperlich wenig anstrengend: Gewonnen wird mit Präzision und Nerven, nicht mit Ausdauer oder Kraft. Dazu kommen lange Reisen, späte Sessions und viel Zeit am Trainingsboard. Inzwischen achten aber immer mehr Profis auf Fitness und Ernährung, weil lange Turniertage und Reisen Kondition verlangen – das Bild vom übergewichtigen Kneipenspieler passt längst nicht mehr auf alle.', []],
    ['Wann ist die Darts-WM 2027?', 'Die PDC Darts-WM 2027 läuft vom 11. Dezember 2026 bis zum 3. Januar 2027 im Alexandra Palace in London. Ausgelost wurde am 30. November 2026, los geht es mit Joe Cullen gegen Tommy Morris.', [['WM-Spielplan', '/darts-wm-spielplan/'], ['Tippspiel', '/darts-tippspiel/']]],
    ['Wo läuft Darts heute im TV?', 'Die großen PDC-Turniere zeigt in Deutschland DAZN; die Darts-WM 2027 läuft außerdem ein letztes Mal im Free-TV und kostenlosen Stream bei SPORT1. Was heute konkret läuft, steht tagesaktuell auf unserer Seite „Darts heute im TV“.', [['Darts heute im TV', '/darts-heute-im-tv/'], ['Darts im TV 2027: alle Sender', '/darts-im-tv/']]],
    ['Was ist Darts aktuell?', 'Darts aktuell (dartsaktuell.com) ist eine inoffizielle Fanseite zur Darts-WM und den großen PDC-Turnieren: News, WM-Spielplan mit deutschen Uhrzeiten, Ergebnisse von heute und gestern, Live-Ticker, ein kostenloses Tippspiel mit eigenen Tipprunden, Checkout-Rechner und Punkte-Rechner mit Statistik.', [['Startseite', '/']]],
  ];
  const url = '/darts-fragen/';
  const body = `<section class="band"><div class="wrap dh faq">${QA.map(([q, a, l]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>${l.length ? `<p class="co-near">${l.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join(' ')}</p>` : ''}`).join('')}<p class="note">Quellen: Sporting Life (Preisgeld-Rangliste, Januar 2026), dartsnews.com und dartsworld.com (Ticketpreise WM 2027), SPORT1 (TV-Rechte). Stand: November 2026.</p>${tippPromo}</div></section>`;
  write('darts-fragen/index.html', pageFn({ title: 'Darts-Fragen: Reichster Dartspieler, Ally-Pally-Tisch, WM-Termin & mehr | Darts aktuell', desc: 'Antworten auf die häufigsten Darts-Fragen: Wer ist der reichste Dartspieler? Was kostet ein Tisch im Ally Pally? Wann ist die Darts-WM 2027 und wo läuft Darts heute im TV?', url,
    ld: [crumbs([['Darts aktuell', '/'], ['Darts-Fragen', url]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
    intro('Darts-<span>Fragen</span>', 'Kurze, belegte Antworten auf die Fragen, die Darts-Fans am häufigsten googeln.', crumbNav([['Startseite', '/'], ['Darts-Fragen', url]])) + body, []));
  pages.push({ url, pri: '0.7', freq: 'weekly' });
}

/* ---------- lastmod nach Inhalt (23.12.2026, SEO): Bisher bekam jede Seite bei jedem Build das heutige Datum – Google ignoriert lastmod,
   wenn es nicht stimmt, und IndexNow meldete täglich alle ~650 Seiten als „geändert“. Jetzt: Prüfsumme des Seiteninhalts (ohne ?v=-Versionsnummern)
   wird in /sitemap-lastmod.json mit veröffentlicht; der nächste Build (nur auf GitHub) übernimmt das alte Datum, solange sich die Seite nicht geändert hat. ---------- */
{
  let prev = {};
  if (process.env.CI) {
    try { const r = await fetch(SITE + '/sitemap-lastmod.json', { headers: { 'Cache-Control': 'no-cache' } }); if (r.ok) prev = await r.json(); }
    catch (err) { console.warn('sitemap-lastmod.json nicht geladen, alle Seiten mit heutigem Datum:', err.message); }
  }
  const cur = {}; let kept = 0;
  for (const p of pages) {
    if (p.mod || cur[p.url]) continue;
    const f = path.join(OUT, p.url.endsWith('/') ? p.url.slice(1) + 'index.html' : p.url.slice(1));
    if (!fs.existsSync(f)) continue;
    const h = crypto.createHash('sha1').update(fs.readFileSync(f, 'utf8').replace(/\?v=[0-9a-f]{8}/g, '')).digest('hex').slice(0, 12);
    const old = prev[p.url];
    p.mod = Array.isArray(old) && old[0] === h && /^\d{4}-\d{2}-\d{2}$/.test(old[1]) ? old[1] : now;
    if (p.mod !== now) kept++;
    cur[p.url] = [h, p.mod];
  }
  write('sitemap-lastmod.json', JSON.stringify(cur));
  console.log(`lastmod: ${kept} von ${Object.keys(cur).length} Seiten unverändert seit dem letzten Build`);
}

/* ---------- sitemap.xml (erst hier, damit auch Tagesseiten, WM-Ergebnisse, Darts-Fragen und Ratgeber drinstehen) ---------- */
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p, i, a) => a.findIndex(x => x.url === p.url) === i).map(p => `  <url><loc>${SITE}${p.url}</loc><lastmod>${p.mod || now}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.pri}</priority></url>`).join('\n')}
</urlset>
`);

/* ---------- IndexNow: neue/geänderte Seiten sofort an Bing, Yandex, Seznam … melden (nur auf GitHub) ---------- */
const INDEXNOW_KEY = 'c688bc4ac501d6b8a3510cda87c3f894';
if (fs.existsSync(path.join(ROOT, INDEXNOW_KEY + '.txt'))) fs.copyFileSync(path.join(ROOT, INDEXNOW_KEY + '.txt'), path.join(OUT, INDEXNOW_KEY + '.txt'));
// Die Meldung selbst passiert erst NACH dem Veröffentlichen (scripts/indexnow.mjs), damit Bing die neuen Seiten nicht als 404 sieht.
if (process.env.CI) {
  try {
    let changed;
    if (process.env.INDEXNOW_ALL === 'true') changed = pages.map(p => SITE + p.url);
    else {
      const live = await (await fetch(SITE + '/sitemap.xml', { headers: { 'Cache-Control': 'no-cache' } })).text();
      const seen = new Set([...live.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1] + '|' + m[2]));
      changed = pages.filter(p => !seen.has(SITE + p.url + '|' + (p.mod || now)) && !(p.freq === 'hourly' && seen.has(SITE + p.url + '|' + now))).map(p => SITE + p.url);
    }
    fs.writeFileSync(path.join(ROOT, 'indexnow-urls.json'), JSON.stringify(changed.slice(0, 10000)));
    console.log(`IndexNow: ${changed.length} neue/geänderte URLs vorgemerkt (Meldung nach dem Veröffentlichen)`);
  } catch (err) { console.warn('IndexNow-Liste übersprungen:', err.message); }
}
console.log(`Fertig: ${pages.length} Seiten in der Sitemap.`);

// Spielerliste fürs Tippspiel-Dropdown (Weltrangliste + WM-Feld), alle Sprachen
{ const names = [...new Set([...oom.slice(0, 160).map(r => r.player), ...data.matches.flatMap(m => [m.player1, m.player2])].filter(n => n && !/^(tbd|tba|offen)$/i.test(n)))];
  for (const f of ['index.html', ...INTL.map(c => `${c}/index.html`)]) { const ip0 = path.join(OUT, f); if (!fs.existsSync(ip0)) continue;
    const h0 = fs.readFileSync(ip0, 'utf8'); fs.writeFileSync(ip0, h0.replace(/<datalist id="tPlayers">[\s\S]*?<\/datalist>/, `<datalist id="tPlayers">${names.map(n => `<option>${esc(n)}</option>`).join('')}</datalist>`)); } }

/* ---------- Startseite im „App“-Stil (angelehnt an kompakte Tippspiel-Startseiten):
   dunkel, Werkzeuge als Kacheln statt eingebettet, Wochenleiste und Tipprunden in drei Schritten ---------- */
{
  const HL = {
    de: { file: 'index.html', loc: 'de-DE', tz: TZ, tipp: '/darts-tippspiel/', sched: '/darts-wm-spielplan/', wm: 'WM', rounds: true,
      openT: 'Nächster Tippschluss: {0}', openN: '{0} Partien warten auf deinen Tipp.', openOne: '1 Partie wartet auf deinen Tipp.', openGo: 'Jetzt tippen', tour: 'Darts-WM 2027',
      weekH: 'Diese <span>Woche</span>', weekS: 'Was in der Darts-Welt gerade läuft – alle Zeiten deutsche Zeit.', weekA: 'Zum Spielplan', today: 'Heute', free: 'Kein PDC-Turnier', rest: 'spielfrei', xmas: 'Weihnachtspause',
      stepsH: 'Tipp<span>runden</span>', stepsS: 'Gründe eine Runde für Verein, Stammtisch oder Büro – eure eigene Tabelle, kostenlos und ohne Einsatz.',
      steps: [['Runde gründen', 'Namen eingeben, fertig. Dauert keine Minute.'], ['Link teilen', 'Per WhatsApp an Verein, Kumpels oder Kollegen schicken.'], ['Gegeneinander tippen', 'Nach jedem Spiel siehst du, wer vorne liegt.']],
      stepsC: 'Tipprunde gründen', toolsH: 'Selbst <span>werfen</span>', toolsS: 'Die Werkzeuge für dein eigenes Board.',
      tools: [['/darts-punkte-rechner/', 'Punkte-Rechner', 'Board antippen, Rest und Average laufen mit – für 1 bis 4 Spieler.'], ['/checkout-rechner/', 'Checkout-Rechner', 'Der beste Weg zum Finish, von 170 bis 2.'], ['/darts-scorer/', 'Darts-Scorer', 'Zähl dein Spiel am Handy mit, mit Statistik.'], ['/darts-regeln/', 'Darts-Regeln', '501, Double-Out, Sätze und Legs einfach erklärt.']] },
    en: { file: 'en/index.html', loc: 'en-GB', tz: 'Europe/London', tipp: '/en/darts-predictor/', sched: '/en/darts-world-championship-schedule/', wm: 'Worlds', rounds: false,
      openT: 'Next deadline: {0}', openN: '{0} matches waiting for your prediction.', openOne: '1 match waiting for your prediction.', openGo: 'Predict now', tour: 'World Darts Championship 2027',
      weekH: 'This <span>week</span>', weekS: 'What’s on in the darts world – all times UK time.', weekA: 'Full schedule', today: 'Today', free: 'No PDC event', rest: 'no play', xmas: 'Christmas break',
      stepsH: 'Private <span>leagues</span>', stepsS: 'Start a league for your club, pub team or office – your own table, free and with no stakes.',
      steps: [['Start a league', 'Pick a name, done. Takes less than a minute.'], ['Share the link', 'Send it to your club, mates or colleagues on WhatsApp.'], ['Predict head to head', 'After every match you see who’s on top.']],
      stepsC: 'Start a league', toolsH: 'Throw <span>yourself</span>', toolsS: 'Tools for your own board.',
      tools: [['/en/darts-scorer/', 'Darts scorer', 'Tap the board, remaining score and average update live.'], ['/en/darts-checkout-chart/', 'Checkout chart', 'The best route to the finish, from 170 down to 2.'], ['/en/darts-rules/', 'Darts rules', '501, double-out, sets and legs explained simply.']] },
    nl: { file: 'nl/index.html', loc: 'nl-NL', tz: TZ, tipp: '/nl/wk-darts-poule/', sched: '/nl/wk-darts-speelschema/', wm: 'WK', rounds: false,
      openT: 'Volgende deadline: {0}', openN: '{0} wedstrijden wachten op je voorspelling.', openOne: '1 wedstrijd wacht op je voorspelling.', openGo: 'Nu voorspellen', tour: 'WK darts 2027',
      weekH: 'Deze <span>week</span>', weekS: 'Wat er nu speelt in de dartswereld – alle tijden Nederlandse tijd.', weekA: 'Naar het speelschema', today: 'Vandaag', free: 'Geen PDC-toernooi', rest: 'speelvrij', xmas: 'Kerstpauze',
      stepsH: 'Eigen <span>poules</span>', stepsS: 'Start een poule voor je club, café of kantoor – jullie eigen stand, gratis en zonder inzet.',
      steps: [['Poule starten', 'Naam invullen, klaar. Kost nog geen minuut.'], ['Link delen', 'Stuur hem via WhatsApp naar je club, vrienden of collega’s.'], ['Tegen elkaar voorspellen', 'Na elke wedstrijd zie je wie bovenaan staat.']],
      stepsC: 'Poule starten', toolsH: 'Zelf <span>gooien</span>', toolsS: 'Handige tools voor je eigen bord.',
      tools: [['/nl/darts-scorebord/', 'Darts-scorebord', 'Tik op het bord, rest en gemiddelde lopen mee.'], ['/nl/darts-uitgooi-tabel/', 'Uitgooitabel', 'De beste route naar de finish, van 170 tot 2.'], ['/nl/darts-regels/', 'Dartsregels', '501, double-out, sets en legs simpel uitgelegd.']] },
    // ES/FR: scripts/lang/<code>.mjs → hl
    ...Object.fromEntries(Object.entries(EXTRA).filter(([, X]) => X && X.hl).map(([c, X]) => [c, { file: `${c}/index.html`, ...X.hl }]))
  };
  const isoIn = (d, tz) => d.toLocaleDateString('sv-SE', { timeZone: tz });
  const cut = (h, id) => h.replace(new RegExp(`<section[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?<\\/div><\\/section>\\n?`), '');
  for (const [lang, L] of Object.entries(HL)) {
    const fp = path.join(OUT, L.file); if (!fs.existsSync(fp)) continue;
    let h = fs.readFileSync(fp, 'utf8');
    // Woche Mo–So (heute im Blick)
    const now = new Date(), todayIso = isoIn(now, L.tz), dow = (new Date(todayIso + 'T12:00:00Z').getUTCDay() + 6) % 7;
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(todayIso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - dow + i); return d; });
    const cells = days.map(d => {
      const iso = d.toISOString().slice(0, 10);
      const ms = data.matches.filter(m => m.starts_at && isoIn(new Date(m.starts_at), L.tz) === iso);
      const times = [...new Set(ms.map(m => new Date(lk(m)).toLocaleTimeString(L.loc, { timeZone: L.tz, hour: '2-digit', minute: '2-digit' })))].sort();
      const rounds = [...new Set(ms.map(m => m.round))];
      const ev = data.events.filter(e => e.start <= iso && (e.end || e.start) >= iso && !(ms.length && e.flag === 'wm'));
      const items = (ms.length ? [`<li class="wk-wm"><b>${L.wm}</b>${L.rounds && rounds.length === 1 ? ` · ${esc(rounds[0])}` : ''}<span>${times.join(' · ')}</span></li>`] : [])
        // WM-Tag ohne Spiele (z. B. 24.–26.12.): „Weihnachtspause“/„spielfrei“ statt des Spielorts, damit es nicht nach Spielbetrieb aussieht
        .concat(ev.slice(0, 2).map(e => { const pause = e.flag === 'wm' && !ms.length && e.start < iso && (e.end || e.start) > iso && data.matches.length; return `<li><b>${esc(e.flag === 'wm' && /^Darts-WM \d{4}$/.test(e.name) ? L.tour : e.name)}</b>${pause ? `<span>${/-12-2[456]$/.test(iso) ? L.xmas : L.rest}</span>` : e.location && !/Uhr/.test(e.location) ? `<span>${esc(e.location)}</span>` : ''}</li>`; }));
      const isT = iso === todayIso;
      return `<div class="wk-d${isT ? ' on' : ''}${items.length ? '' : ' off'}"><p class="wk-h"><span>${d.toLocaleDateString(L.loc, { weekday: 'short', timeZone: 'UTC' })}</span><b>${d.getUTCDate()}</b>${isT ? `<em>${L.today}</em>` : ''}</p>${items.length ? `<ul>${items.join('')}</ul>` : `<p class="wk-free">${L.free}</p>`}</div>`;
    }).join('');
    const week = `<section class="band hmx" id="woche"><div class="wrap"><div class="hm-head"><div><h2>${L.weekH}</h2><p>${L.weekS}</p></div><a class="hm-more" href="${L.sched}">${L.weekA} →</a></div><div class="wk" id="wk">${cells}</div><script>(function(){var w=document.getElementById('wk'),o=w&&w.querySelector('.on');if(o&&w.scrollWidth>w.clientWidth)w.scrollLeft=o.offsetLeft-w.offsetLeft-8})()</script></div></section>\n`;
    const steps = `<section class="band hmx" id="tipprunden"><div class="wrap"><div class="hm-head"><div><h2>${L.stepsH}</h2><p>${L.stepsS}</p></div></div><ol class="steps3">${L.steps.map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`).join('')}</ol><p style="margin:22px 0 0"><a class="btn-r big" href="${L.tipp}#gruenden">${L.stepsC} →</a></p></div></section>\n`;
    const tools = `<section class="band hmx" id="tools"><div class="wrap"><div class="hm-head"><div><h2>${L.toolsH}</h2><p>${L.toolsS}</p></div></div><div class="tiles">${L.tools.filter(([u]) => fs.existsSync(path.join(OUT, u.slice(1), 'index.html'))).map(([u, t, x]) => `<a class="tile" href="${u}"><b>${t}</b><span>${x}</span><i aria-hidden="true">→</i></a>`).join('')}</div></div></section>\n`;
    // Tippspiel-Karte: nächster Tippschluss und offene Partien
    const open = data.matches.filter(m => m.starts_at && new Date(lk(m)) > now && m.player1 && m.player2 && m.sets1 == null).sort((a, b) => lk(a).localeCompare(lk(b)));
    if (open.length) {
      const first = new Date(lk(open[0])), rnd = open[0].round;
      const when = first.toLocaleDateString(L.loc, { weekday: 'short', day: 'numeric', month: lang === 'de' ? 'numeric' : 'short', timeZone: L.tz }) + ', ' + first.toLocaleTimeString(L.loc, { hour: '2-digit', minute: '2-digit', timeZone: L.tz }) + (lang === 'de' ? ' Uhr' : '');
      const n = open.filter(m => m.round === rnd).length;
      const card = `<div class="tcard"><p class="tc-k">${L.tour}${L.rounds ? ` · ${esc(rnd)}` : ''}</p><p class="tc-t"><i aria-hidden="true"></i>${L.openT.replace('{0}', when)}</p><p class="tc-n">${n === 1 ? L.openOne : L.openN.replace('{0}', n)}</p><a class="btn-r" href="${L.tipp}">${L.openGo} →</a></div>`;
      h = h.replace('<div class="tph-r">', '<div class="tph-r">' + card);
    }
    // Werkzeuge raus (haben eigene Seiten), neue Blöcke rein; News weniger präsent: hinter Woche und Weltrangliste
    h = cut(cut(h, 'spiel'), 'checkout');
    const newsSec = h.match(/<section[^>]*\bid="news"[^>]*>[\s\S]*?<\/div><\/section>\n?/);
    const rankSec = h.match(/<section[^>]*\bid="rangliste"[^>]*>[\s\S]*?<\/div><\/section>\n?/);
    if (newsSec && rankSec) { h = h.replace(newsSec[0], week).replace(rankSec[0], rankSec[0] + newsSec[0] + steps); }
    else if (newsSec) h = h.replace(newsSec[0], newsSec[0] + week + steps);
    const wmSec = h.match(/<section[^>]*\bid="wm"[^>]*>/);
    if (wmSec) h = h.replace(wmSec[0], tools + wmSec[0]);
    h = h.replace(/<html([^>]*)>/, (m, a) => a.includes('data-theme') ? m : `<html${a} data-theme="dark">`).replace('<body>', '<body class="home">');
    fs.writeFileSync(fp, h);
  }
}

/* ---------- Liveticker-Stand schon im HTML (Startseite + /liveticker/, nur DE): kein Nachrutschen beim Laden (CLS), siehe scripts/live-snapshot.mjs ---------- */
{
  const { liveSnapshot } = await import('./live-snapshot.mjs');
  const V2 = await import('./v2.mjs');
  const snap = liveSnapshot({ matches: data.matches, FL: { P: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8')), F: V2.FLAGS, N: V2.CNAME }, top: TP_LIVE ? TP_LIVE.top : [] });
  if (snap) {
    for (const [f, from, to] of [['index.html', '<div id="live"></div>', `<div id="live">${snap.live}</div>`], ['index.html', '<aside id="liveRank" class="lrank"></aside>', `<aside id="liveRank" class="lrank">${snap.rank}</aside>`], ['liveticker/index.html', '<div id="live" class="live" aria-live="polite"></div>', `<div id="live" class="live" aria-live="polite">${snap.live}</div>`]]) {
      const fp = path.join(OUT, f); if (!fs.existsSync(fp)) continue;
      const h = fs.readFileSync(fp, 'utf8');
      if (!h.includes(from)) { console.warn('Live-Schnappschuss: Platz nicht gefunden in', f); continue; }
      fs.writeFileSync(fp, h.replace(from, to));
    }
  }
}

/* ---------- Struktur 2.0: Navigation, Spielerlinks & Flaggen, schlanke Startseite (scripts/v2.mjs) ---------- */
{
  const { runV2 } = await import('./v2.mjs');
  const countries = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
  runV2({ OUT, oom, matches: data.matches, countries, playerNames: players.map(p => p.name), drawNames: DRAW ? DRAW.ties.flatMap(t => [t.p1, t.p2]) : [], slugify });
}

/* ---------- Nach dem WM-Finale: WM-Seiten auf „Ergebnis & Weltmeister“ umstellen, vorher Ausblick-Box (scripts/runde4.mjs) ---------- */
wmNachher({ OUT, S: R4.S, esc, slugify });
console.log('Runde 5: Runden-Leiste auf', linkRounds({ OUT, fs, path }), 'WM-Seiten');

/* ---------- Affiliate (Awin): Reise-Box „Darts live erleben“ (DERTOUR) + Kamerasysteme-Kasten auf /darts-autoscoring/ (OTTO/dartworld) – nur wenn der Partner in scripts/affiliate.mjs an ist (scripts/aff-boxes.mjs) ---------- */
{ const { tripBoxes, autoscoringBox } = await import('./aff-boxes.mjs'); const { awinOn } = await import('./affiliate.mjs'); const n = tripBoxes({ OUT }), a = autoscoringBox({ OUT }); console.log(`Affiliate: DERTOUR ${awinOn('dertour') ? 'AN' : 'aus'} (Reise-Box ${n} Seiten), OTTO ${awinOn('otto') ? 'AN' : 'aus'}, dartworld ${awinOn('dartworld') ? 'AN' : 'aus'} (Autoscoring-Box ${a ? 'an' : 'aus'})`); }

/* ---------- Hell/Dunkel-Schalter in allen Seiten ---------- */
{
  const TL = { de: ['Hell/Dunkel umschalten'], en: ['Switch light/dark mode'], nl: ['Licht/donker wisselen'], ...Object.fromEntries(Object.entries(EXTRA).filter(([, X]) => X && X.build).map(([c, X]) => [c, [X.build.theme]])) };
  const headJs = `<script>try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>`;
  const btn = lab => `<button type="button" class="themebtn" aria-label="${lab}" title="${lab}" onclick="var h=document.documentElement,c=h.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),n=c==='dark'?'light':'dark';h.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}"><svg class="th-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg><svg class="th-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></button>`;
  let n = 0;
  const walkT = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
    if (f.isDirectory()) { walkT(p); continue; } if (!f.name.endsWith('.html')) continue;
    let h = fs.readFileSync(p, 'utf8'); if (h.includes('class="themebtn"')) continue;
    const lang = (h.match(/<html[^>]*lang="(\w+)/) || [])[1] || 'de'; const lab = (TL[lang] || TL.de)[0];
    const i = h.indexOf('<button type="button" class="burger"'); if (i < 0) continue;
    h = h.slice(0, i) + btn(lab) + h.slice(i);
    h = h.replace('</li></ul><div class="langsw">', `</li><li class="nv nv-theme">${btn(lab).replace('class="themebtn"', 'class="themebtn themebtn-m"').replace('</button>', `<span>${lab}</span></button>`)}</li></ul><div class="langsw">`);
    h = h.replace(/<head>/, '<head>' + headJs);
    fs.writeFileSync(p, h); n++; } };
  walkT(OUT); console.log('Theme-Schalter:', n, 'Seiten');
}

/* ---------- Dünne Seiten (isThin, siehe oben): robots-Meta auf noindex,follow setzen ---------- */
{
  let n = 0;
  const walkN = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
    if (f.isDirectory()) { walkN(p); continue; } if (f.name !== 'index.html') continue;
    const u = '/' + path.relative(OUT, path.dirname(p)).split(path.sep).join('/') + '/';
    if (!isThin(u)) continue;
    let h = fs.readFileSync(p, 'utf8');
    if (/<meta name="robots" content="[^"]*noindex/.test(h)) continue;
    h = /<meta name="robots" content="[^"]*">/.test(h) ? h.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">') : h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
    fs.writeFileSync(p, h); n++; } };
  walkN(OUT); console.log('noindex,follow:', n, 'dünne Seiten');
}

/* ---------- Weiterleitungen für gelöschte EN/NL-News (Search Console 404, 24.12.2026) ---------- */
{
  const GONE_INTL = { 'en/news/dubai-darts-masters-2027-world-series-returns': '/en/news/' };
  for (const [p, to] of Object.entries(GONE_INTL)) {
    const f = path.join(OUT, p, 'index.html'); if (fs.existsSync(f)) continue;
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, `<!DOCTYPE html>\n<html lang="${p.slice(0, 2)}"><head><meta charset="utf-8"><title>Redirect | Darts aktuell</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><meta name="robots" content="noindex"></head><body><p><a href="${to}">${to}</a></p></body></html>\n`);
  }
}

/* ---------- Markenname mit Zusatz in der Landessprache (24.12.2026): „aktuell“ ist für Nicht-Deutsche ein fremdes Wort ----------
   og:site_name und der WebSite-Alternativname bekommen auf EN/NL/ES/FR einen Zusatz, den man dort versteht. */
{
  const TAG = { en: 'Darts aktuell – darts news & live scores', nl: 'Darts aktuell – dartsnieuws & live-uitslagen', es: 'Darts aktuell – noticias de dardos', fr: 'Darts aktuell – l’actu des fléchettes' };
  let n = 0;
  for (const [lg, tag] of Object.entries(TAG)) {
    const dir = path.join(OUT, lg); if (!fs.existsSync(dir)) continue;
    const walkT = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
      if (f.isDirectory()) { walkT(p); continue; } if (!f.name.endsWith('.html')) continue;
      let h = fs.readFileSync(p, 'utf8'); const h0 = h;
      h = h.replace('<meta property="og:site_name" content="Darts aktuell">', `<meta property="og:site_name" content="${tag}">`).replace('"Darts Aktuell – Darts-WM News"', JSON.stringify(tag));
      if (h !== h0) { fs.writeFileSync(p, h); n++; } } };
    walkT(dir);
  }
  console.log('Markenzusatz EN/NL/ES/FR:', n, 'Seiten');
}

/* ---------- Spieler-Kurzprofil (Popup beim Antippen eines Spielernamens, pcard.js) – 25.12.2026 ----------
   Keine Pressefotos (Urheber-/Persönlichkeitsrechte): das Popup zeigt ein eigenes Avatar-Bild mit Initialen und Flagge. */
{
  const { BIO } = await import('./evergreen.mjs');
  const ROUNDS = ['1. Runde', '2. Runde', '3. Runde', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'];
  const wm = (data.matches || []).filter(m => /^WM27-/.test(m.ext_key || '') && m.player1 && m.player2);
  const CT = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'countries.json'), 'utf8'));
  const age = b => { if (!b) return null; const d = new Date(b), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  const out = {};
  for (const p of players) {
    const n = p.name, mine = wm.filter(m => m.player1 === n || m.player2 === n).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    const res = mine.filter(m => m.sets1 != null && m.sets2 != null).map(m => { const me1 = m.player1 === n, st = m.stats && (me1 ? m.stats.p1 : m.stats.p2);
      return { o: me1 ? m.player2 : m.player1, a: me1 ? m.sets1 : m.sets2, b: me1 ? m.sets2 : m.sets1, r: ROUNDS.indexOf(m.round), av: st && st.average != null ? +(+st.average).toFixed(2) : null }; });
    const next = mine.find(m => m.sets1 == null || m.sets2 == null);
    const lost = res.find(x => x.a < x.b);
    const bio = BIO[p.slug] || {};
    const e = { c: CT[n] || (GER.has(n) ? 'ger' : null), rk: p.r ? +p.r.rank : null, pk: p.r && p.r.prize_k != null ? +p.r.prize_k : null };
    if (mine.length) e.wm = { st: lost ? 'out' : (next ? 'in' : (res.length ? 'in' : null)), out: lost ? lost.r : null, res, nx: next ? { o: next.player1 === n ? next.player2 : next.player1, t: next.starts_at, r: ROUNDS.indexOf(next.round) } : null };
    if (bio.nick) e.nick = bio.nick.replace(/[„“"]/g, '').split(',')[0].trim();
    if (age(bio.born)) e.age = age(bio.born);
    if (bio.home) e.home = bio.home;
    if (bio.txt) e.bio = { b: bio.bornTxt, pl: bio.place || null, si: bio.since || null, wk: bio.walk || null, nk: bio.nick || null, t: bio.txt, best: bio.best || [], w: bio.wiki || null };
    out[n] = e;
  }
  const pj = JSON.stringify(out);
  fs.writeFileSync(path.join(OUT, 'spieler-daten.json'), pj);
  const pv = crypto.createHash('sha1').update(pj + fs.readFileSync(path.join(ROOT, 'pcard.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'scripts', 'badge.mjs'), 'utf8')).digest('hex').slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'pcard.js'), fs.readFileSync(path.join(ROOT, 'pcard.js'), 'utf8').replace('/*__BADGE__*/', 'const badge = ' + (await import('./badge.mjs')).badge.toString() + ';').replace('__PDATA__', '/spieler-daten.json?v=' + pv));
  let k = 0;
  const walkC = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, f.name);
    if (f.isDirectory()) { if (f.name !== 'darts-kurs') walkC(q); continue; } if (!f.name.endsWith('.html')) continue;
    let h = fs.readFileSync(q, 'utf8'); if (h.includes('/pcard.js') || !h.includes('</body>')) continue;
    if (!/\/(spieler|en\/players|nl\/spelers|es\/jugadores|fr\/joueurs)\/|id="live"/.test(h)) continue;
    fs.writeFileSync(q, h.replace('</body>', `<script src="/pcard.js?v=${pv}" defer></script>\n</body>`)); k++; } };
  walkC(OUT); console.log('Spieler-Popup:', Object.keys(out).length, 'Spieler,', k, 'Seiten');
}

/* ---------- Inhalte für die App (MarvinRem/dartsaktuell-app): _site/app/inhalte.json ---------- */
{
  const { appExport } = await import('./app-export.mjs');
  const r = appExport({ OUT, suggest });
  console.log('App-Inhalte:', r.pages, 'Seiten,', Math.round(r.bytes / 1024), 'KB, dazu', r.extra, 'verlinkte Seiten (app/seiten.json)');
}

/* ---------- Web-App (PWA): Service Worker + „App aufs Handy“-Knopf in allen Seiten (pwa.js, sw.js) – am 28.11. versehentlich verloren, 23.12. zurück ---------- */
{
  const KEY_ = (cfg.match(/supabaseAnonKey:\s*'([^']+)'/) || [])[1] || '';
  const pj = rd('pwa.js').split('__SB_URL__').join(URL_ || '').split('__SB_KEY__').join(KEY_);
  fs.writeFileSync(path.join(OUT, 'pwa.js'), pj);
  fs.copyFileSync(path.join(ROOT, 'sw.js'), path.join(OUT, 'sw.js'));
  const pv = crypto.createHash('sha1').update(pj).digest('hex').slice(0, 8);
  let n = 0;
  const walkP = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
    if (f.isDirectory()) { walkP(p); continue; } if (!f.name.endsWith('.html')) continue;
    let h = fs.readFileSync(p, 'utf8'); if (h.includes('/pwa.js') || !h.includes('</body>') || /<meta name="robots" content="noindex"/.test(h) && !h.includes('<footer')) continue;
    h = h.replace('</body>', `<script src="/pwa.js?v=${pv}" defer></script>\n</body>`); fs.writeFileSync(p, h); n++; } };
  walkP(OUT); console.log('Web-App-Knopf:', n, 'Seiten');
}

/* ---------- App „dartsaktuell: Live & Tippspiel“: Banner (Android-Handys), Boxen, Fußlink – schaltet sich ein, sobald die Play-Seite online ist (scripts/app-banner.mjs) ---------- */
{
  const { appStoreState, appBanner } = await import('./app-banner.mjs');
  const st = await appStoreState();
  const n = appBanner({ OUT, st });
  console.log(`App-Banner: ${st.a || st.i ? 'AN' : 'aus'} (${st.why})${n.pages ? `, Banner ${n.banner}, Boxen ${n.boxes}, Fußlink ${n.foot} Seiten` : ''}`);
}

/* ---------- SEO (24.12.2026): Sprachverweise für Übersichtsseiten, kürzere EN-Titel, Sprachversionen in der Sitemap ---------- */
{
  const fileOf = u => path.join(OUT, u.replace(/^\//, ''), 'index.html');
  const indexable = h => !/<meta name="robots" content="[^"]*noindex/.test(h) && !/<meta http-equiv="refresh"/.test(h);
  // 1) Übersichtsseiten ohne hreflang (aus der Startseite abgeleitet bzw. eigene Seiten): gegenseitig verknüpfen
  const CL = [BASES.tour, BASES.champ, BASES.pl, BASES.wm].map(b => LANG_CODES.map(l => b[l]));
  let nh = 0;
  for (const grp of CL) {
    const ok = grp.map((u, i) => [LANG_CODES[i], u]).filter(([, u]) => u && fs.existsSync(fileOf(u)) && indexable(fs.readFileSync(fileOf(u), 'utf8')));
    if (ok.length < 2) continue;
    const xd = ok.find(([l]) => l === 'de') || ok[0];
    const tags = ok.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${u}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${xd[1]}">`;
    for (const [, u] of ok) { const p = fileOf(u); const h = fs.readFileSync(p, 'utf8');
      if (/<link rel="alternate" hreflang=/.test(h) || !/<link rel="canonical"[^>]*>/.test(h)) continue;
      fs.writeFileSync(p, h.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${tags}`)); nh++; }
  }
  // 2) EN: Google kürzt Titel ab ~60–65 Zeichen – Markenzusatz weglassen, wenn der Titel sonst zu lang ist
  let nt = 0;
  const walkT = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
    if (f.isDirectory()) { walkT(p); continue; } if (!f.name.endsWith('.html')) continue;
    const h = fs.readFileSync(p, 'utf8'); const m = h.match(/<title>([^<]*) \| Darts aktuell<\/title>/);
    if (!m || m[1].replace(/&amp;/g, '&').length + 16 <= 65) continue;
    fs.writeFileSync(p, h.replace(m[0], `<title>${m[1]}</title>`)); nt++; } };
  for (const c of INTL.filter(c => c !== 'nl')) if (fs.existsSync(path.join(OUT, c))) walkT(path.join(OUT, c)); // EN, ES, FR (NL behält den Markenzusatz)
  // 3) Sitemap: Sprachversionen (xhtml:link) aus den hreflang-Angaben der Seiten
  const smP = path.join(OUT, 'sitemap.xml');
  if (fs.existsSync(smP)) {
    let sm = fs.readFileSync(smP, 'utf8'), na = 0;
    if (!sm.includes('xmlns:xhtml')) sm = sm.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    sm = sm.replace(/<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g, (all, loc, rest) => {
      if (rest.includes('xhtml:link') || !loc.startsWith(SITE)) return all;
      const p = fileOf(loc.slice(SITE.length)); if (!fs.existsSync(p)) return all;
      const alts = [...fs.readFileSync(p, 'utf8').slice(0, 20000).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];
      if (alts.length < 2) return all; na++;
      return `<url><loc>${loc}</loc>${rest}${alts.map(a => `<xhtml:link rel="alternate" hreflang="${a[1]}" href="${a[2]}"/>`).join('')}</url>`;
    });
    fs.writeFileSync(smP, sm);
    console.log(`SEO: hreflang für ${nh} Übersichtsseiten, ${nt} EN-Titel gekürzt, Sitemap-Sprachversionen für ${na} Adressen`);
  }
}
