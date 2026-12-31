// Affiliate-Links – ein Schalter je Partner. Alles, was hier AUS ist, erscheint nirgends:
// kein Link, kein Werbehinweis, kein Absatz in der Datenschutzerklärung.
//
// 1) Amazon PartnerNet (Kaufratgeber /dartscheibe-kaufen/ usw.)
//    AUS, solange amazonTag leer ist. Einschalten: amazonTag: 'deine-tracking-id-21'.
//
// 2) Awin (Konto von Marvin, Publisher-ID 1825368, Werbefläche https://dartsaktuell.com)
//    Jeder Partner hat sein eigenes on. Erst auf true setzen, wenn Awin den Partner unter
//    „Advertisers → My Programmes → Joined“ als angenommen zeigt – vorher zählt Awin nichts.
//    Was dann erscheint, steht in scripts/aff-boxes.mjs:
//      dertour   → Box „Darts live erleben: Reisen“ auf /darts-wm/, /premier-league-darts/,
//                  /darts-in-deutschland/ und den WM-Tagesseiten (news/darts-wm-heute-TT-MM)
//      otto      → AN seit 31.12.2026 (angenommen 29.12.); Shop-Links im Auto-Scoring-Abschnitt (Scolia, Autodarts) auf /elektronische-dartscheibe/,
//      dartworld → /dartscheibe-kaufen/ und /dart-ausruestung/ (Scolia Home 2, Target Omni)
//                  + Kasten „Fest montierte Kamerasysteme“ auf /darts-autoscoring/ (nur wenn otto oder dartworld an)
//      otto/dartworld/dazn/sportthieme/decathlon → außerdem scripts/aff-promo.mjs (31.12.2026): Startseiten-Kachel,
//                  „Unser Tipp“ oben auf /elektronische-dartscheibe/, je EIN Kasten auf News, WM-Seiten, Darts heute,
//                  TV-Seiten (DAZN, sonst Auto-Scoring), Checkout-/Punkte-Rechner, Darts-Kurs, Darts-Tipps.
//                  Alles aus: otto und dartworld auf false (dann verschwinden Kachel, Kästen und Shop-Spalten).
//
// Zum Testen ohne Code-Änderung: AFFILIATE=on node scripts/build.mjs (alle Awin-Partner an),
// AFFILIATE=off (alles aus, auch Amazon), AFFILIATE=dertour,otto (nur diese Awin-Partner an).
//
// Links mit *, rel="sponsored nofollow", Hinweis „Werbung / Affiliate-Links“ nur, wenn auf der Seite ein Link steht.
// Keine Fremd-Skripte, keine Cookies auf unserer Seite. Keine Wettanbieter – das gilt auch hier.
export const AFFILIATE = {
  amazonTag: ''
};

export const AWIN = {
  publisherId: '1825368',
  ads: {
    // beantragt 23.12.2026 – 4 % auf Hotel/Pauschalreise/Rundreise, 30 Tage Cookie
    dertour: { on: false, mid: 9140, name: 'DERTOUR' },
    // beantragt 23.12.2026, von OTTO angenommen 29.12.2026 – Content-Publisher je Kategorie, Auto-Scoring-Systeme laut Awin 10 %, 30 Tage Cookie
    otto: { on: true, mid: 14336, name: 'OTTO' },
    // beantragt 23.12.2026 – 6 %, 30 Tage Cookie
    dartworld: { on: false, mid: 14248, name: 'dartworld' },
    // beantragt 31.12.2026 – Provision laut Awin-Dokument, 45 Tage Cookie; Kasten auf den TV-Seiten (scripts/aff-promo.mjs)
    dazn: { on: false, mid: 126241, name: 'DAZN' },
    // beantragt 31.12.2026 – Content 10 %, 30 Tage Cookie; Kasten „Ausrüstung“, nur wenn kein Auto-Scoring-Shop an ist
    sportthieme: { on: false, mid: 11417, name: 'Sport-Thieme' },
    // beantragt 31.12.2026 – bis 6 %, 30 Tage Cookie; Linkziel in scripts/aff-promo.mjs (GEAR) erst eintragen und prüfen
    decathlon: { on: false, mid: 14353, name: 'Decathlon' }
  }
};

const enc = encodeURIComponent;

// Schalter-Override für Tests (siehe oben)
const FORCE = String(process.env.AFFILIATE || '').trim().toLowerCase();
export const awinOn = key => {
  const a = AWIN.ads[key];
  if (!a) return false;
  if (FORCE === 'on') return true;
  if (FORCE === 'off') return false;
  if (FORCE) return FORCE.split(',').map(s => s.trim()).includes(key);
  return a.on === true;
};
export const anyAwinOn = keys => keys.some(awinOn);

// Deeplink im Format des Awin-Linkbuilders (awin1.com/cread.php); clickref = Platz auf unserer Seite (Auswertung in Awin)
export const awinLink = (key, url, ref = '') => {
  if (!awinOn(key)) return '';
  const a = AWIN.ads[key];
  return `https://www.awin1.com/cread.php?awinmid=${a.mid}&awinaffid=${AWIN.publisherId}${ref ? `&clickref=${enc(ref)}` : ''}&ued=${enc(url)}`;
};
// fertiger Link fürs HTML (& → &amp;), leer, wenn der Partner aus ist; data-social zählt den Klick in track.js (/klick/aff-…)
export const awinA = (key, url, ref, label, cls = 'aff') => {
  const h = awinLink(key, url, ref);
  return h ? `<a class="${cls}" href="${h.replace(/&/g, '&amp;')}" rel="sponsored nofollow noopener" target="_blank" data-social="aff-${key}-${ref}">${label}</a>` : '';
};

export const affOn = () => FORCE !== 'off' && /^[a-z0-9-]{3,40}$/i.test(AFFILIATE.amazonTag || '');

export const affLink = q => affOn() ? `https://www.amazon.de/s?k=${enc(q)}&tag=${enc(AFFILIATE.amazonTag)}` : '';

// Werbehinweis oben auf einer Ratgeber-Seite. keys = Awin-Partner, die auf dieser Seite verlinkt sind.
export const affNotice = (keys = []) => {
  const shops = [...(affOn() ? ['Amazon'] : []), ...keys.filter(awinOn).map(k => AWIN.ads[k].name)];
  if (!shops.length) return '';
  const list = shops.length > 1 ? shops.slice(0, -1).join(', ') + ' und ' + shops[shops.length - 1] : shops[0];
  return `<p class="aff-note"><b>Werbung / Affiliate-Links:</b> Links mit * führen zu ${list}. Kaufst du darüber etwas, bekommen wir eine kleine Provision – für dich ändert sich am Preis nichts.${affOn() ? ' Als Amazon-Partner verdienen wir an qualifizierten Verkäufen.' : ''} Unsere Empfehlungen hängen davon nicht ab.</p>`;
};

// Absatz für die Datenschutzerklärung – nur, wenn mindestens ein Partner an ist
export const affPrivacy = () => {
  const aw = Object.keys(AWIN.ads).filter(awinOn).map(k => AWIN.ads[k].name);
  if (!affOn() && !aw.length) return '';
  let h = '<h2 id="affiliate">Affiliate-Links</h2><p>Einige Links auf dartsaktuell.com sind Affiliate-Links und mit einem * gekennzeichnet. Kaufst oder buchst du nach einem Klick darauf etwas, bekommen wir vom Anbieter eine Provision; der Preis ändert sich für dich nicht. Auf dartsaktuell.com selbst laden wir dafür keine Skripte und setzen keine Cookies. Erst wenn du einen solchen Link anklickst, wirst du zum jeweiligen Partnernetzwerk und Anbieter weitergeleitet; dort können Cookies gesetzt und Daten verarbeitet werden, damit der Kauf unserem Link zugeordnet werden kann (Rechtsgrundlage auf unserer Seite: Art. 6 Abs. 1 lit. f DSGVO, unser Interesse an der Finanzierung der Seite).</p>';
  if (affOn()) h += '<p><b>Amazon PartnerNet:</b> Wir nehmen am Partnerprogramm von Amazon Europe S.à r.l. teil. Details: <a href="https://www.amazon.de/gp/help/customer/display.html?nodeId=201909010" rel="noopener" target="_blank">Datenschutzerklärung von Amazon</a>.</p>';
  if (aw.length) h += `<p><b>Awin:</b> Links zu ${aw.join(', ')} laufen über das Partnernetzwerk der Awin AG. Beim Klick wird zuerst ein Server von Awin (awin1.com) aufgerufen, der dich zum Anbieter weiterleitet und den Klick für die Abrechnung der Provision speichert. Details: <a href="https://www.awin.com/de/datenschutzerklarung" rel="noopener" target="_blank">Datenschutzerklärung von Awin</a>.</p>`;
  return h;
};
