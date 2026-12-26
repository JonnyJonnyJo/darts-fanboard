// Prüft den Lehrplan gegen docs/KURS-SPEC.md. Aufruf: node scripts/kurs/check.mjs [--partial]
import { KURS } from './index.mjs';
const partial = process.argv.includes('--partial') || process.argv.includes('--tage');
const ti = process.argv.indexOf('--tage'); const [TA, TB] = ti > 0 ? process.argv[ti + 1].split('-').map(Number) : [1, 100];
const inRange = n => n >= TA && n <= TB;
const FOKUS = ['stand','griff','zielen','wurf','rhythmus','atmung','gruppierung','scoring','doppel','checkout','bull','mental','match','test'];
const TYP = ['treffer','punkte','darts','prozent','erledigt'];
const TAGS = ['tief','hoch','links','rechts','streuung','doppel','t20','druck','kopf'];
const err = []; const e = (w, m) => err.push(`${w}: ${m}`);
const wc = h => String(h || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const okHtml = (w, h) => { if (typeof h !== 'string' || !h.trim()) return e(w, 'HTML fehlt'); const bad = [...h.matchAll(/<\/?([a-z0-9]+)/gi)].map(m => m[1].toLowerCase()).filter(t => !['p','ul','ol','li','b','i','br','strong','em'].includes(t)); if (bad.length) e(w, 'unerlaubte Tags: ' + [...new Set(bad)].join(',')); };
const ids = new Set();
const chkIn = (w, inp, zielOrMed, kind) => {
  if (!inp || !TYP.includes(inp.typ)) return e(w, 'eingabe.typ ungültig');
  if (!inp.label) e(w, 'eingabe.label fehlt');
  if (inp.typ === 'treffer' && !(inp.von > 0)) e(w, 'treffer braucht von');
  if (inp.typ === 'erledigt') return;
  if (!zielOrMed) return e(w, kind + ' fehlt');
  const v = kind === 'ziel' ? [zielOrMed.leicht, zielOrMed.normal, zielOrMed.schwer] : [zielOrMed.bronze, zielOrMed.silber, zielOrMed.gold];
  if (v.some(x => typeof x !== 'number')) return e(w, kind + ' unvollständig');
  const low = inp.typ === 'darts';
  if (low ? !(v[0] >= v[1] && v[1] >= v[2]) : !(v[0] <= v[1] && v[1] <= v[2])) e(w, kind + ' falsch sortiert' + (low ? ' (darts: niedriger = besser)' : ''));
  if (inp.typ === 'treffer' && v[2] > inp.von) e(w, kind + ' > von');
  if (inp.typ === 'prozent' && v[2] > 100) e(w, kind + ' > 100');
};
const seen = new Set(KURS.tage.map(t => t.tag));
for (let i = TA; i <= TB; i++) if (!partial || ti > 0) for (let _ of [0]) if (!seen.has(i)) e('Lehrplan', `Tag ${i} fehlt`);
for (const t of KURS.tage.filter(t => inRange(t.tag) && t.locked)) {
  const w = `Tag ${t.tag} (Vollkurs)`;
  if (t.stufe !== Math.ceil(t.tag / 20)) e(w, 'stufe passt nicht (20 Tage je Stufe)');
  if (!t.titel) e(w, 'titel fehlt');
  if (!FOKUS.includes(t.fokus)) e(w, 'fokus ungültig: ' + t.fokus);
  if (t.lektion || t.drills || t.challenge) e(w, 'Vollkurs-Inhalt im öffentlichen Repo');
}
for (const t of KURS.tage.filter(t => inRange(t.tag) && !t.locked)) {
  const w = `Tag ${t.tag}`;
  if (t.stufe !== Math.ceil(t.tag / 20)) e(w, 'stufe passt nicht (20 Tage je Stufe)');
  if (!t.titel) e(w, 'titel fehlt');
  if (!FOKUS.includes(t.fokus)) e(w, 'fokus ungültig: ' + t.fokus);
  if (!(t.minuten >= 15 && t.minuten <= 90)) e(w, 'minuten unplausibel');
  okHtml(w + ' lektion', t.lektion?.html);
  const words = (t.lektion?.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 300 || words > 520) e(w, `lektion ${words} Wörter (300–500)`);
  const vt = t.lektion?.vertiefung; if (!Array.isArray(vt) || vt.length < 3 || vt.length > 6) e(w, 'vertiefung 3–6'); else { let sum = 0; for (const v of vt) { if (!v.titel) e(w, 'vertiefung ohne titel'); okHtml(w + ' vertiefung', v.html); const n = wc(v.html); sum += n; if (n < 140 || n > 470) e(w, `vertiefung „${v.titel}“ ${n} Wörter (150–450)`); } if (sum < 900 || sum > 2100) e(w, `vertiefung gesamt ${sum} Wörter (900–2000)`); }
  const fe = t.lektion?.fehler; if (!Array.isArray(fe) || fe.length < 3 || fe.length > 6 || fe.some(f => !f.bild || !f.ursache || !f.korrektur)) e(w, 'fehler 3–6 mit bild/ursache/korrektur');
  if (!Array.isArray(t.lektion?.merke) || t.lektion.merke.length < 2 || t.lektion.merke.length > 4) e(w, 'merke 2–4');
  if (!t.aufwaermen?.text || !(t.aufwaermen.minuten >= 3 && t.aufwaermen.minuten <= 10)) e(w, 'aufwaermen {text, minuten 3–10}');
  let total = (t.aufwaermen?.minuten || 0) + (t.challenge?.minuten || 0), p1 = 0;
  if (!Array.isArray(t.drills) || t.drills.length < 6 || t.drills.length > 9) e(w, 'drills 6–9');
  for (const d of t.drills || []) { const wd = w + ' ' + d.id; if (ids.has(d.id)) e(wd, 'id doppelt'); ids.add(d.id); if (!/^t\d+-d\d$/.test(d.id || '') || !d.id.startsWith(`t${t.tag}-`)) e(wd, 'id-Format');
    if (!(d.minuten >= 5 && d.minuten <= 30)) e(wd, 'minuten 5–30'); total += d.minuten || 0;
    if (![1, 2, 3].includes(d.prio)) e(wd, 'prio 1–3'); if (d.prio === 1) p1 += d.minuten || 0;
    if (!d.varianten?.leichter || !d.varianten?.schwerer) e(wd, 'varianten leichter/schwerer'); okHtml(wd, d.wie); chkIn(wd, d.eingabe, d.ziel, 'ziel'); if (!d.tipp) e(wd, 'tipp fehlt'); }
  const c = t.challenge; if (!c) e(w, 'challenge fehlt'); else { if (c.id !== `t${t.tag}-c`) e(w, 'challenge-id'); okHtml(w + ' challenge', c.wie); chkIn(w + ' challenge', c.eingabe, c.medaillen, 'medaillen'); }
  if (c && !(c.minuten >= 5 && c.minuten <= 15)) e(w, 'challenge.minuten 5–15');
  if (p1 < 7 || p1 > 15) e(w, `prio-1-Drills ${p1} Min. (7–15)`);
  if (total < 90) e(w, `Gesamtpool ${total} Min. (< 90)`);
  if (!t.reflexion) e(w, 'reflexion fehlt');
  if (!!t.test !== (t.tag % 20 === 0)) e(w, 'test nur an Tag 20/40/60/80/100');
}
for (const s of KURS.stufen) for (const k of ['name','ziel','fuer','meilenstein']) if (!s[k]) e('Stufe ' + s.n, k + ' fehlt');
if (!partial || process.argv.includes('--schwaechen')) for (const tg of TAGS) { const r = KURS.schwaechen?.[tg]; if (!r) { e('Schwächen', tg + ' fehlt'); continue; } okHtml('Schwäche ' + tg, r.warum); const n = wc(r.warum); if (n < 240 || n > 520) e('Schwäche ' + tg, `warum ${n} Wörter (250–500)`); if (!(r.fixes?.length >= 4 && r.fixes.length <= 6)) e('Schwäche ' + tg, 'fixes 4–6'); if (!r.drill) e('Schwäche ' + tg, 'drill fehlt'); else { chkIn('Schwäche ' + tg, r.drill.eingabe, r.drill.ziel, 'ziel'); if (!(r.drill.minuten >= 8 && r.drill.minuten <= 15)) e('Schwäche ' + tg, 'drill.minuten 8–15'); if (!r.drill.varianten?.leichter || !r.drill.varianten?.schwerer) e('Schwäche ' + tg, 'drill.varianten'); } }
if (err.length) { console.error(err.join('\n')); console.error(`✗ ${err.length} Fehler`); process.exit(1); }
console.log(`✓ Lehrplan ok: ${KURS.tage.length} Tage (${KURS.tage.filter(t => !t.locked).length} kostenlos, ${KURS.tage.filter(t => t.locked).length} Vollkurs), ${KURS.stufen.length} Stufen, ${Object.keys(KURS.schwaechen || {}).length} Schwächen-Module`);
