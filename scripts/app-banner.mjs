// App „dartsaktuell: Live & Tippspiel“ (com.dartsaktuell.app) auf der Website bewerben.
//
// Schaltet sich SELBST ein: Beim Bauen (alle 30 Minuten) wird geprüft, ob die Google-Play-Seite
// der App mit 200 und dem echten App-Namen antwortet. Erst dann kommen dazu:
//   - ein kleines App-Banner über der Navigation – nur auf Android-Handys (nicht Tablet, nicht iPhone,
//     nicht Desktop, nicht in WebViews), nur auf deutschen Seiten, × blendet es 30 Tage aus (localStorage),
//   - eine Box „Hol dir die App“ im Kopf von /darts-tippspiel/ und den Live-/Heute-Seiten (nur Android-Handys),
//   - ein Link „App“ im Seitenfuß für alle (EN/NL: „App (German)“ / „App (Duits)“, die App ist nur deutsch).
// Antwortet Play nicht (App noch im Review, Netzfehler), bleibt die Seite genau wie vorher.
//
// Kein Layout-Sprung: Ein Skript im <head> setzt vor dem ersten Zeichnen eine Klasse an <html>;
// Banner und Box stehen schon im HTML und werden nur per CSS sichtbar.
// Zählung: Play-Link mit referrer=utm_source=dartsaktuell&utm_medium=<Platz> (Play Console → Installationen
// nach Quelle) und data-social="app-<Platz>" für den eigenen Klickzähler in track.js (/klick/app-…).
//
// Zum Testen: APP_BANNER=on node scripts/build.mjs (erzwingt an), APP_BANNER=off (erzwingt aus).
//
// iPhone: vorbereitet, aber AUS. Nach Apples Freigabe ios.enabled auf true setzen; dann wird beim Bauen
// die App-Store-Seite genauso geprüft und iPhones bekommen Banner, Box und App-Store-Link.
import fs from 'node:fs';
import path from 'node:path';
import { langExt } from './i18n.mjs';

export const APP = {
  name: 'dartsaktuell: Live & Tippspiel',
  value: 'Live-Ergebnisse, Tippspiel und Spieler-Alarm',
  icon: '/img/app-dartsaktuell.webp',
  android: { pkg: 'com.dartsaktuell.app' },
  ios: { enabled: false, id: '6850875075' },
  hideDays: 30
};

const NAME = APP.name.replace(/&/g, '&amp;');
const PLAY = `https://play.google.com/store/apps/details?id=${APP.android.pkg}`;
const IOS = `https://apps.apple.com/de/app/id${APP.ios.id}`;
const playUrl = medium => `${PLAY}&referrer=${encodeURIComponent(`utm_source=dartsaktuell&utm_medium=${medium}`)}`;

// Seiten, die die App selbst im In-App-Browser öffnet (Teilnahmebedingungen, Datenschutz) und Impressum: kein Banner
const NO_BANNER = new Set(['/datenschutz.html', '/impressum.html', '/teilnahmebedingungen.html', '/admin.html']);

// „Hol dir die App“-Box: Seite → [Platz für die Zählung, Text]
const BOX = {
  '/darts-tippspiel/': ['tippspiel', 'Tippen, Tabelle und Tipprunden auch in der App. Gleiches Konto, deine Tipps sind überall dieselben.'],
  '/liveticker/': ['liveticker', 'Alle Spielstände live auf dem Handy, dazu Tippspiel und Spieler-Alarm.'],
  '/darts-heute/': ['heute', 'Alle Spiele und Ergebnisse des Tages live auf dem Handy, dazu Tippspiel und Spieler-Alarm.'],
  '/darts-ergebnisse-heute/': ['heute', 'Alle Ergebnisse live auf dem Handy, dazu Tippspiel und Spieler-Alarm.'],
  '/darts-spielplan-heute/': ['heute', 'Spielplan und Ergebnisse live auf dem Handy, dazu Tippspiel und Spieler-Alarm.']
};

async function pageOk(url, mustContain) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept-Language': 'de-DE,de;q=0.9' } });
    if (r.status !== 200) return `HTTP ${r.status}`;
    const t = await r.text();
    return mustContain.every(s => t.includes(s)) ? true : 'Seite ohne App-Daten';
  } catch (e) { return 'Fehler: ' + (e.name || e.message); }
}

// Welche Plattformen sind an? { a: bool, i: bool, why }
export async function appStoreState(env = process.env) {
  const force = (env.APP_BANNER || '').toLowerCase();
  if (force === 'off') return { a: false, i: false, why: 'APP_BANNER=off' };
  if (force === 'on') return { a: true, i: !!APP.ios.enabled, why: 'APP_BANNER=on' };
  const [a, i] = await Promise.all([
    pageOk(`${PLAY}&hl=de&gl=DE`, [APP.android.pkg, 'itemprop="name"', 'dartsaktuell']),
    APP.ios.enabled ? pageOk(IOS, ['dartsaktuell']) : Promise.resolve('aus')
  ]);
  return { a: a === true, i: i === true, why: `Play: ${a === true ? 'online' : a}, App Store: ${i === true ? 'online' : i}` };
}

const goLabel = st => `<span class="appl-a"><small>Kostenlos bei</small> Google Play</span>${st.i ? '<span class="appl-i"><small>Kostenlos im</small> App Store</span>' : ''}`;

function headBits(st) {
  const css = '.appbn,.appbox{display:none}html.app-bn .appbn{display:flex}html.app-on .appbox{display:grid}'
    + '.appbn{align-items:center;gap:8px;min-height:72px;box-sizing:border-box;padding:8px max(4vw,12px) 8px 2px;background:var(--card);color:var(--ink);border-bottom:1px solid var(--line);line-height:1.25}'
    + '.appbn img,.appbox img{width:44px;height:44px;border-radius:11px;flex:none}'
    + '.appbn-t{flex:1;min-width:0}.appbn-t b{display:block;font-size:14px;font-weight:700}.appbn-t span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;color:var(--soft);font-size:12.5px;margin-top:1px}'
    + '.appbn-go,.appbox-go{flex:none;display:inline-flex;flex-direction:column;justify-content:center;align-items:center;min-height:44px;padding:4px 14px;border-radius:999px;background:var(--green);color:#fff!important;text-decoration:none!important;font-weight:700;font-size:14px;line-height:1.15;text-align:center;white-space:nowrap}'
    + '.appbn-go small{display:block;font-size:11.5px;font-weight:600}.appbox-go small{font:inherit}'
    + '.appbn-x{flex:none;align-self:stretch;width:30px;margin:-8px 0;padding:0;border:0;background:none;color:var(--soft);font-size:24px;line-height:1;cursor:pointer}'
    + '.appbox{grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:10px 12px;margin:16px 0 0;padding:12px 14px;border:1px solid rgba(255,255,255,.18);border-radius:14px;background:rgba(255,255,255,.06);color:var(--nink);max-width:640px}'
    + '.appbox-t b{display:block;font-size:16px}.appbox-t span{display:block;color:var(--nsoft);font-size:14px;margin-top:2px;line-height:1.35}.appbox-go{background:var(--cta);color:var(--cta-ink)!important}'
    + '@media (max-width:560px){.appbox{grid-template-columns:44px minmax(0,1fr)}.appbox-go{grid-column:2;justify-self:start}}'
    + (st.i ? '.appl-i,html.app-i .appl-a{display:none!important}html.app-i .appl-i{display:block!important}' : '');
  const ios = st.i ? `,I=${JSON.stringify(IOS)}` : '';
  const isIos = st.i ? `:/iPhone|iPod/.test(u)&&!/CriOS|FxiOS|GSA\\/|FBAN|FBAV|Instagram/.test(u)?'i'` : '';
  const js = `(function(){try{var u=navigator.userAgent||'',h=document.documentElement${ios},p=/Android/.test(u)&&/Mobile/.test(u)&&!/; wv\\)/.test(u)?'a'${isIos}:'';`
    + `if(!p||!${JSON.stringify(st.i ? 'ai' : 'a')}.includes(p))return;h.classList.add('app-on','app-'+p);`
    + (st.i ? `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-app]');if(a&&p==='i')a.href=I},true);` : '')
    + `if(/access_token=|[?&]code=/.test(location.href))return;var t=0;try{t=+localStorage.getItem('appBnHide')||0}catch(e){}if(Date.now()<t)return;h.classList.add('app-bn')}catch(e){}})();`;
  return `<style id="app-css">${css}</style><script>${js}</script>`;
}

const banner = st => `<div class="appbn" role="region" aria-label="App ${NAME}">`
  + `<button type="button" class="appbn-x" aria-label="App-Hinweis schließen" title="Schließen" onclick="try{localStorage.setItem('appBnHide',String(Date.now()+${APP.hideDays}*864e5))}catch(e){}document.documentElement.classList.remove('app-bn')">×</button>`
  + `<img src="${APP.icon}" width="44" height="44" alt="">`
  + `<div class="appbn-t"><b>${NAME}</b><span>${APP.value}</span></div>`
  + `<a class="appbn-go" href="${playUrl('banner').replace(/&/g, '&amp;')}" data-app="banner" data-social="app-banner" rel="noopener">${goLabel(st)}</a></div>`;

const box = (st, medium, text) => `<aside class="appbox" aria-label="App ${NAME}">`
  + `<img src="${APP.icon}" width="44" height="44" alt="" loading="lazy">`
  + `<div class="appbox-t"><b>Hol dir die App</b><span>${text}</span></div>`
  + `<a class="appbox-go" href="${playUrl(medium).replace(/&/g, '&amp;')}" data-app="${medium}" data-social="app-${medium}" rel="noopener">${goLabel(st)}</a></aside>`;

const FOOT = { de: 'App', en: 'App (German)', nl: 'App (Duits)', ...langExt('appFoot') };
const FOOT_HOOK = '<p style="margin:8px 0 0"><a href="/ueber-uns/">';

// Nach allen anderen Schritten: Banner, Boxen und Fußlink in die fertigen Seiten setzen
export function appBanner({ OUT, st }) {
  if (!st.a && !st.i) return { pages: 0, banner: 0, boxes: 0, foot: 0 };
  const n = { pages: 0, banner: 0, boxes: 0, foot: 0 }, miss = [];
  const head = headBits(st), bn = banner(st);
  const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) { if (!['og', 'druck', 'vendor', 'fonts', 'img', 'data'].includes(f.name)) walk(p); continue; }
    if (!f.name.endsWith('.html')) continue;
    let rel = '/' + path.relative(OUT, p).split(path.sep).join('/');
    const url = rel.endsWith('/index.html') ? rel.slice(0, -10) : rel;
    let h = fs.readFileSync(p, 'utf8');
    if (!h.includes('<footer') || /http-equiv="refresh"/i.test(h) || h.includes('id="app-css"')) continue;
    const lang = (h.match(/<html[^>]*lang="(\w+)/) || [])[1] || 'de';
    let ch = false;
    if (h.includes(FOOT_HOOK)) {
      h = h.replace(FOOT_HOOK, `<p style="margin:8px 0 0"><a href="${playUrl('footer').replace(/&/g, '&amp;')}" data-app="footer" data-social="app-footer" rel="noopener">${FOOT[lang] || FOOT.en}</a> · <a href="/ueber-uns/">`);
      n.foot++; ch = true;
    }
    if (lang === 'de' && !NO_BANNER.has(url) && h.includes('</head>') && /<body[^>]*>\s*<nav>/.test(h)) {
      h = h.replace('</head>', head + '\n</head>').replace(/(<body[^>]*>)(\s*)<nav>/, `$1$2${bn}\n<nav>`);
      n.banner++; ch = true;
      if (BOX[url]) {
        const hook = '</div><div class="share" aria-label="Seite teilen">';
        if (h.includes(hook)) { h = h.replace(hook, box(st, ...BOX[url]) + hook); n.boxes++; } else miss.push(url);
      }
    }
    if (ch) { fs.writeFileSync(p, h); n.pages++; }
  } };
  walk(OUT);
  for (const u of miss) console.warn('App-Box: Platz nicht gefunden in', u);
  return n;
}
