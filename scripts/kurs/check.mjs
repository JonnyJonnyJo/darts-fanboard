// Prüft den Lehrplan gegen docs/KURS-SPEC.md. Aufruf: node scripts/kurs/check.mjs [--partial]
import { KURS } from './index.mjs';
const partial = process.argv.includes('--partial');
const FOKUS = ['stand','griff','zielen','wurf','rhythmus','atmung','gruppierung','scoring','doppel','checkout','bull','mental','match','test'];
const TYP = ['treffer','punkte','darts','prozent','erledigt'];
const TAGS = ['tief','hoch','links','rechts','streuung','doppel','t20','druck','kopf'];
const err = []; const e = (w, m) => err.push(`${w}: ${m}`);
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
if (!partial) for (let i = 1; i <= 60; i++) if (!seen.has(i)) e('Lehrplan', `Tag ${i} fehlt`);
for (const t of KURS.tage) {
  const w = `Tag ${t.tag}`;
  if (t.stufe !== Math.ceil(t.tag / 12)) e(w, 'stufe passt nicht');
  if (!t.titel) e(w, 'titel fehlt');
  if (!FOKUS.includes(t.fokus)) e(w, 'fokus ungültig: ' + t.fokus);
  if (!(t.minuten >= 15 && t.minuten <= 75)) e(w, 'minuten unplausibel');
  okHtml(w + ' lektion', t.lektion?.html);
  const words = (t.lektion?.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 120 || words > 480) e(w, `lektion ${words} Wörter (120–480)`);
  if (!Array.isArray(t.lektion?.merke) || t.lektion.merke.length < 2 || t.lektion.merke.length > 4) e(w, 'merke 2–4');
  if (!t.aufwaermen) e(w, 'aufwaermen fehlt');
  if (!Array.isArray(t.drills) || t.drills.length < 1 || t.drills.length > 3) e(w, 'drills 1–3');
  for (const d of t.drills || []) { const wd = w + ' ' + d.id; if (ids.has(d.id)) e(wd, 'id doppelt'); ids.add(d.id); if (!/^t\d+-d\d$/.test(d.id || '')) e(wd, 'id-Format'); okHtml(wd, d.wie); chkIn(wd, d.eingabe, d.ziel, 'ziel'); if (!d.tipp) e(wd, 'tipp fehlt'); }
  const c = t.challenge; if (!c) e(w, 'challenge fehlt'); else { if (c.id !== `t${t.tag}-c`) e(w, 'challenge-id'); okHtml(w + ' challenge', c.wie); chkIn(w + ' challenge', c.eingabe, c.medaillen, 'medaillen'); }
  if (!t.reflexion) e(w, 'reflexion fehlt');
  if (!!t.test !== (t.tag % 12 === 0)) e(w, 'test nur an Tag 12/24/36/48/60');
}
for (const s of KURS.stufen) for (const k of ['name','ziel','fuer','meilenstein']) if (!s[k]) e('Stufe ' + s.n, k + ' fehlt');
if (!partial) for (const tg of TAGS) { const r = KURS.schwaechen?.[tg]; if (!r) { e('Schwächen', tg + ' fehlt'); continue; } okHtml('Schwäche ' + tg, r.warum); if (!(r.fixes?.length >= 3)) e('Schwäche ' + tg, 'fixes ≥3'); if (!r.drill) e('Schwäche ' + tg, 'drill fehlt'); else chkIn('Schwäche ' + tg, r.drill.eingabe, r.drill.ziel, 'ziel'); }
if (err.length) { console.error(err.join('\n')); console.error(`✗ ${err.length} Fehler`); process.exit(1); }
console.log(`✓ Lehrplan ok: ${KURS.tage.length} Tage, ${KURS.stufen.length} Stufen, ${Object.keys(KURS.schwaechen || {}).length} Schwächen-Module`);
