/* Darts aktuell – Autoscoring mit der Handykamera (Beta)
 * Alles läuft im Browser: Das Kamerabild verlässt das Gerät nie.
 * Ablauf: Kamera an → Scheibe kalibrieren (4 Punkte am Doppelring) → werfen.
 * Erkennung: Bild vor und nach dem Wurf vergleichen, neuen Dart als Fleck finden,
 * Spitze = schmales Ende des Flecks, über die Kalibrierung (Homographie) auf die Scheibe umrechnen.
 * Darts ziehen: Hand im Bild + danach wieder das Bild vom Aufnahme-Beginn → nächster Spieler.
 */
(function () {
'use strict';

/* ================= Kern (ohne Browser, testbar) ================= */
const SEG = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const R = { bi: 6.35, bo: 15.9, ti: 99, to: 107, di: 162, do: 170 };
// Kalibrierpunkte: äußerer Rand des Doppelrings mitten über 20, 6, 3, 11 (mm, y nach oben)
const CAL_MM = [[0, 170], [170, 0], [0, -170], [-170, 0]];
const CAL_LBL = ['20', '6', '3', '11'];

function scoreAt(x, y) {
  const r = Math.hypot(x, y);
  if (r <= R.bi) return { v: 50, l: 'Bull', k: 'd', x, y };
  if (r <= R.bo) return { v: 25, l: '25', k: 's', x, y };
  if (r > R.do) return { v: 0, l: 'Miss', k: '0', x, y };
  let a = 90 - Math.atan2(y, x) * 180 / Math.PI; // im Uhrzeigersinn ab oben
  a = ((a + 9) % 360 + 360) % 360;
  const n = SEG[Math.floor(a / 18) % 20];
  const m = r >= R.ti && r <= R.to ? 3 : r >= R.di ? 2 : 1;
  return { v: n * m, l: (m === 3 ? 'T' : m === 2 ? 'D' : '') + n, k: m === 3 ? 't' : m === 2 ? 'd' : 's', x, y };
}
// Feld ohne Position (Eingabe über Zahlenfeld) – Mittelpunkt des Feldes als Markierung
function fieldHit(n, m) {
  if (n === 0) return { v: 0, l: 'Miss', k: '0', x: null, y: null };
  if (n === 25) return m === 2 ? { v: 50, l: 'Bull', k: 'd', x: 0, y: 0 } : { v: 25, l: '25', k: 's', x: 0, y: 11 };
  const i = SEG.indexOf(n), th = (90 - i * 18) * Math.PI / 180, r = m === 3 ? 103 : m === 2 ? 166 : 135;
  return { v: n * m, l: (m === 3 ? 'T' : m === 2 ? 'D' : '') + n, k: m === 3 ? 't' : m === 2 ? 'd' : 's', x: r * Math.cos(th), y: r * Math.sin(th) };
}

function solve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) return null;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
function homography(src, dst) {
  const A = [], b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  const h = solve(A, b); return h ? [...h, 1] : null;
}
function hApply(H, x, y) { const w = H[6] * x + H[7] * y + H[8]; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; }

function toGray(d, out) { for (let i = 0, j = 0; i < out.length; i++, j += 4) out[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8; return out; }
function blur3(src, W, H, tmp, out) {
  for (let y = 0; y < H; y++) { const o = y * W; for (let x = 0; x < W; x++) { const a = x > 0 ? x - 1 : x, c = x < W - 1 ? x + 1 : x; tmp[o + x] = (src[o + a] + src[o + x] + src[o + c]) / 3; } }
  for (let y = 0; y < H; y++) { const a = (y > 0 ? y - 1 : y) * W, b = y * W, c = (y < H - 1 ? y + 1 : y) * W; for (let x = 0; x < W; x++) out[b + x] = (tmp[a + x] + tmp[b + x] + tmp[c + x]) / 3; }
  return out;
}
// Farbbild → drei Kanäle (Helligkeit + zwei Farbdifferenzen), jeweils leicht geglättet
function toYUV(d, W, H, tmp) {
  const N = W * H, y = new Uint8ClampedArray(N), u = new Uint8ClampedArray(N), v = new Uint8ClampedArray(N);
  for (let i = 0, j = 0; i < N; i++, j += 4) { const r = d[j], g = d[j + 1], b = d[j + 2]; y[i] = (r * 77 + g * 150 + b * 29) >> 8; u[i] = ((r - g) >> 1) + 128; v[i] = ((b - g) >> 1) + 128; }
  return [blur3(y, W, H, tmp, y), blur3(u, W, H, tmp, u), blur3(v, W, H, tmp, v)];
}
// Unterschied zweier Farbbilder: größte Abweichung über alle Kanäle (Farbe zählt etwas stärker)
function diffMaskC(a, b, roi, thr, out) {
  let c = 0; const [ay, au, av] = a, [by, bu, bv] = b;
  for (let i = 0; i < out.length; i++) {
    let on = 0;
    if (roi[i]) { const d = Math.max(Math.abs(ay[i] - by[i]), 1.6 * Math.abs(au[i] - bu[i]), 1.6 * Math.abs(av[i] - bv[i])); on = d > thr ? 1 : 0; }
    out[i] = on; c += on;
  }
  return c;
}
function diffMask(a, b, roi, thr, out) {
  let c = 0;
  for (let i = 0; i < out.length; i++) { const on = roi[i] && Math.abs(a[i] - b[i]) > thr ? 1 : 0; out[i] = on; c += on; }
  return c;
}
// Rauschen weg: 3x3 Öffnen (erst schrumpfen, dann wachsen) – dünne Darts bleiben über das Kreuz erhalten
function open3(m, W, H, tmp) {
  tmp.fill(0);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (m[i] && ((m[i - 1] && m[i + 1]) || (m[i - W] && m[i + W]))) tmp[i] = 1; }
  m.fill(0);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (tmp[i]) { m[i] = m[i - 1] = m[i + 1] = m[i - W] = m[i + W] = 1; } }
  return m;
}
// Der neue Dart: größter zusammenhängender Fleck (8er-Nachbarschaft, Lücken bis 2 px) plus alle weiteren
// Flecken, die auf seiner Verlängerung liegen (Teile des Darts, die sich kaum vom Untergrund abheben)
function blobs(m, W, H) {
  const seen = new Uint8Array(m.length), stack = new Int32Array(m.length), out = [];
  for (let s = 0; s < m.length; s++) {
    if (!m[s] || seen[s]) continue;
    let sp = 0; stack[sp++] = s; seen[s] = 1; const px = [];
    while (sp) {
      const i = stack[--sp]; px.push(i);
      const x = i % W, y = (i / W) | 0;
      for (let dy = -2; dy <= 2; dy++) { const yy = y + dy; if (yy < 0 || yy >= H) continue;
        for (let dx = -2; dx <= 2; dx++) { const xx = x + dx; if (xx < 0 || xx >= W) continue; const j = yy * W + xx; if (m[j] && !seen[j]) { seen[j] = 1; stack[sp++] = j; } } }
    }
    out.push(px);
  }
  return out.sort((a, b) => b.length - a.length);
}
function axis(px, W) {
  let mx = 0, my = 0; for (const i of px) { mx += i % W; my += (i / W) | 0; } mx /= px.length; my /= px.length;
  let sxx = 0, syy = 0, sxy = 0;
  for (const i of px) { const dx = i % W - mx, dy = ((i / W) | 0) - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  return { mx, my, ux: Math.cos(ang), uy: Math.sin(ang) };
}
function largestBlob(m, W, H) {
  const all = blobs(m, W, H); if (!all.length) return [];
  let main = all[0];
  if (main.length < 8) return main;
  const ax = axis(main, W);
  let tmin = Infinity, tmax = -Infinity, wsum = 0;
  for (const i of main) { const dx = i % W - ax.mx, dy = ((i / W) | 0) - ax.my, t = dx * ax.ux + dy * ax.uy; if (t < tmin) tmin = t; if (t > tmax) tmax = t; wsum += Math.abs(-dx * ax.uy + dy * ax.ux); }
  const halfW = Math.max(3, 2.5 * wsum / main.length), L = Math.max(10, tmax - tmin);
  const merged = main.slice();
  for (let k = 1; k < all.length; k++) {
    const b = all[k]; if (b.length < 3) continue;
    let ok = 0;
    for (const i of b) { const dx = i % W - ax.mx, dy = ((i / W) | 0) - ax.my, t = dx * ax.ux + dy * ax.uy, s = -dx * ax.uy + dy * ax.ux; if (Math.abs(s) <= halfW && t > tmin - L * 1.2 && t < tmax + L * 1.2) ok++; }
    if (ok >= b.length * 0.7) merged.push(...b);
  }
  return merged;
}
// Kamera-Lage aus der Kalibrierung (Lochkamera, Bildmitte als Hauptpunkt): liefert die Projektion
// von Punkten vor der Scheibe – damit ist klar, in welche Richtung ein steckender Dart im Bild zeigt.
// Hb: Scheibe (mm) → Bild (u = x·Seitenverhältnis, v = y, beide 0…1)
function camPose(Hb, a) {
  const cx = a / 2, cy = 0.5;
  const h = [Hb[0] - cx * Hb[6], Hb[1] - cx * Hb[7], Hb[2] - cx * Hb[8], Hb[3] - cy * Hb[6], Hb[4] - cy * Hb[7], Hb[5] - cy * Hb[8], Hb[6], Hb[7], Hb[8]];
  const [h11, h12, h13, h21, h22, h23, h31, h32, h33] = h;
  const f2s = [];
  const d1 = h31 * h32; if (Math.abs(d1) > 1e-14) { const f2 = -(h11 * h12 + h21 * h22) / d1; if (f2 > 0) f2s.push(f2); }
  const d2 = h31 * h31 - h32 * h32; if (Math.abs(d2) > 1e-14) { const f2 = (h12 * h12 + h22 * h22 - h11 * h11 - h21 * h21) / d2; if (f2 > 0) f2s.push(f2); }
  let f = f2s.length ? Math.sqrt(f2s.reduce((x, y) => x + y) / f2s.length) : 1.2;
  if (!(f > 0.3 && f < 8)) f = 1.2;
  const c1 = [h11 / f, h21 / f, h31], c2 = [h12 / f, h22 / f, h32], c3 = [h13 / f, h23 / f, h33];
  let lam = (Math.hypot(...c1) + Math.hypot(...c2)) / 2; if (c3[2] / lam < 0) lam = -lam;
  const r1 = c1.map(v => v / lam), r2 = c2.map(v => v / lam), t = c3.map(v => v / lam);
  const r3 = [r1[1] * r2[2] - r1[2] * r2[1], r1[2] * r2[0] - r1[0] * r2[2], r1[0] * r2[1] - r1[1] * r2[0]];
  // Kameraposition in Scheiben-Koordinaten: C = -Rᵀt; „vor der Scheibe“ ist die Seite der Kamera
  const Cz = -(r1[2] * t[0] + r2[2] * t[1] + r3[2] * t[2]) / Math.hypot(...r3);
  const sgn = Cz >= 0 ? 1 : -1;
  return { f, project(x, y, z) { z *= sgn; const X = r1[0] * x + r2[0] * y + r3[0] * z + t[0], Y = r1[1] * x + r2[1] * y + r3[1] * z + t[1], Z = r1[2] * x + r2[2] * y + r3[2] * z + t[2]; return [f * X / Z + cx, f * Y / Z + cy]; } };
}
// Spitze: Hauptachse des Flecks. Bevorzugt nach Kamera-Geometrie (der Dart ragt zur Kamera hin heraus:
// das Ende, von dem aus der Rest in Richtung „vor die Scheibe“ zeigt, ist die Spitze), sonst das schmalere Ende.
// dirAt(x, y) → erwartete Bildrichtung Spitze→Flight am Bildpunkt (oder null)
function tipOf(px, W, dirAt) {
  const n = px.length; if (!n) return null;
  let mx = 0, my = 0; for (const i of px) { mx += i % W; my += (i / W) | 0; } mx /= n; my /= n;
  let sxx = 0, syy = 0, sxy = 0;
  for (const i of px) { const dx = i % W - mx, dy = ((i / W) | 0) - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  let ux = Math.cos(ang), uy = Math.sin(ang);
  // Längliche Form schwach (z. B. nur der breite Flight sichtbar) → Achse aus der Kamera-Geometrie
  const tr = sxx + syy, det = sxx * syy - sxy * sxy, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const elong = (tr / 2 + disc) / Math.max(1e-6, tr / 2 - disc);
  const g = dirAt && dirAt(mx, my);
  if (g && elong < 4) { ux = g[0]; uy = g[1]; }
  let tmin = Infinity, tmax = -Infinity; const T = new Float32Array(n);
  px.forEach((i, k) => { const t = (i % W - mx) * ux + (((i / W) | 0) - my) * uy; T[k] = t; if (t < tmin) tmin = t; if (t > tmax) tmax = t; });
  const L = tmax - tmin;
  if (L < 4) return { x: mx, y: my, alt: null, len: L, ratio: 1, by: 'punkt' };
  const z = L * 0.25, e = Math.max(1.5, L * 0.04);
  let cLo = 0, cHi = 0; const aLo = [0, 0, 0], aHi = [0, 0, 0];
  px.forEach((i, k) => {
    const t = T[k], x = i % W, y = (i / W) | 0;
    if (t <= tmin + z) cLo++; if (t >= tmax - z) cHi++;
    if (t <= tmin + e) { aLo[0] += x; aLo[1] += y; aLo[2]++; }
    if (t >= tmax - e) { aHi[0] += x; aHi[1] += y; aHi[2]++; }
  });
  const lo = { x: aLo[0] / aLo[2], y: aLo[1] / aLo[2] }, hi = { x: aHi[0] / aHi[2], y: aHi[1] / aHi[2] };
  const ratio = Math.max(cLo, cHi) / Math.max(1, Math.min(cLo, cHi));
  let tipLo = cLo <= cHi, by = 'breite';
  const d = dirAt && dirAt(mx, my);
  if (d) {
    const c = d[0] * ux + d[1] * uy; // >0: Flight liegt Richtung tmax → Spitze ist lo
    if (Math.abs(c) > 0.35) { tipLo = c > 0; by = 'geometrie'; }
  }
  const tip = tipLo ? lo : hi, alt = tipLo ? hi : lo;
  return { x: tip.x, y: tip.y, alt, len: L, ratio, by };
}
const CORE = { SEG, R, CAL_MM, scoreAt, fieldHit, homography, hApply, toGray, blur3, toYUV, diffMaskC, diffMask, open3, blobs, largestBlob, tipOf, camPose };
if (typeof module !== 'undefined' && module.exports) module.exports = CORE;
if (typeof document === 'undefined') return;
window.AS_CORE = CORE;

/* ================= Checkout-Vorschläge (gleiche Logik wie Checkout-Rechner) ================= */
const TH = [];
for (let n = 1; n <= 20; n++) {
  TH.push({ v: n, l: String(n), k: 's', c: 1.5 });
  TH.push({ v: 2 * n, l: 'D' + n, k: 'd', c: 6, fin: true });
  const tc = { 20: 0, 19: 1, 18: 2, 17: 2.5, 16: 3, 15: 4 }[n];
  TH.push({ v: 3 * n, l: 'T' + n, k: 't', c: tc === undefined ? 7 : tc });
}
TH.push({ v: 25, l: '25', k: 's', c: 4 }); TH.push({ v: 50, l: 'Bull', k: 'd', c: 5, fin: true });
const RANK = { D20: 0, D16: .5, D18: 1, D8: 1.5, D12: 1.5, D10: 1.5, D19: 2, D4: 2.5, D14: 3, D17: 3, D15: 3.5, D6: 4, D13: 4.5, D9: 5, D11: 5.5, D7: 5.5, D5: 5.5, D2: 5.5, D3: 6, D1: 6, Bull: 3.5 };
const FIN = TH.filter(t => t.fin).map(t => ({ ...t, r: RANK[t.l] ?? 4.5 }));
const B1 = {}, B2 = {}, B3 = {}, pair = {};
for (const f of FIN) if (!B1[f.v] || f.r < B1[f.v].cost) B1[f.v] = { cost: f.r, d: [f] };
for (const a of TH) for (const f of FIN) { const n = a.v + f.v, c = a.c + f.r; if (!B2[n] || c < B2[n].cost) B2[n] = { cost: c, d: [a, f] }; }
for (const a of TH) for (const b of TH) { if (a.v < b.v) continue; const n = a.v + b.v, c = a.c + b.c; if (!pair[n] || c < pair[n].c) pair[n] = { c, d: [a, b] }; }
for (const f of FIN) for (const k in pair) { const n = +k + f.v, c = pair[k].c + f.r; if (!B3[n] || c < B3[n].cost) B3[n] = { cost: c, d: [...pair[k].d, f] }; }
const suggest = (rem, left) => rem < 2 || rem > 170 ? null : B1[rem] ? B1[rem].d : left >= 2 && B2[rem] ? B2[rem].d : left >= 3 && B3[rem] ? B3[rem].d : null;

/* ================= Oberfläche ================= */
const root = document.getElementById('autoscoring'); if (!root) return;
const $ = s => root.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = 'dartsAutoscoring1';
let cfg = { start: 501, dbl: true, names: ['Spieler 1', 'Spieler 2'], sens: 24, voice: true, debug: false, cal: null };
try { Object.assign(cfg, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) {} };

/* ---------- Spiel ---------- */
let G = null, turn = null, undoStack = [], editIdx = -1;
function newGame() {
  G = { players: cfg.names.map(n => ({ name: n, rem: cfg.start, legs: 0, pts: 0, darts: 0, last: null })), cur: 0, legStart: 0, leg: 1, over: null };
  undoStack = []; startTurn();
}
function startTurn() { turn = { darts: [], startRem: G.players[G.cur].rem, done: false, bust: false, win: false }; editIdx = -1; }
function evalTurn() {
  let rem = turn.startRem; turn.bust = turn.win = false; turn.end = -1;
  for (let i = 0; i < turn.darts.length; i++) {
    const d = turn.darts[i]; rem -= d.v;
    if (rem < 0 || (cfg.dbl && rem === 1) || (rem === 0 && cfg.dbl && d.k !== 'd')) { turn.bust = true; turn.end = i; break; }
    if (rem === 0) { turn.win = true; turn.end = i; break; }
  }
  turn.done = turn.bust || turn.win || turn.darts.length >= 3;
  return rem;
}
function turnScore() { return turn.bust ? 0 : turn.darts.reduce((s, d) => s + d.v, 0); }
function addDart(hit, src) {
  if (G.over) return;
  if (editIdx >= 0 && editIdx < turn.darts.length) { turn.darts[editIdx] = { ...hit, src }; editIdx = -1; }
  else { if (turn.done) commitTurn(); turn.darts.push({ ...hit, src }); }
  // nach Bust oder Check-out zählen weitere Darts nicht
  evalTurn();
  if (turn.end >= 0) turn.darts.length = turn.end + 1;
  if (src === 'cam' && cfg.voice && turn.done) speak(turn.win ? 'Game shot' : turn.bust ? 'No score' : String(turnScore()), turn.win || turn.bust ? 'en-GB' : 'de-DE');
  render();
}
function commitTurn() {
  if (!turn || !turn.darts.length && !turn.done) return;
  undoStack.push({ g: JSON.stringify(G), turn: JSON.stringify(turn) });
  if (undoStack.length > 60) undoStack.shift();
  const p = G.players[G.cur], sc = turnScore(), hadDarts = turn.darts.some(d => d.src === 'cam' || d.v > 0);
  evalTurn();
  const thrown = turn.win ? turn.darts.length : 3;
  p.pts += sc; p.darts += thrown; p.last = turn.bust ? 'Bust' : sc;
  if (turn.win) {
    p.legs++; p.rem = 0;
    G.over = { name: p.name, darts: turn.darts.map(d => d.l).join(' · ') };
  } else {
    if (!turn.bust) p.rem = turn.startRem - sc;
    G.cur = (G.cur + 1) % G.players.length;
  }
  // Darts dieser Aufnahme stecken noch – erst nach dem Ziehen wieder Würfe erkennen
  if (cam.on && hadDarts) cam.pendingPull = true;
  startTurn();
}
function nextLeg() {
  G.legStart = (G.legStart + 1) % G.players.length; G.cur = G.legStart; G.leg++; G.over = null;
  G.players.forEach(p => { p.rem = cfg.start; p.last = null; });
  startTurn(); render();
}
function undo() {
  if (G.over) { G.over = null; }
  if (turn.darts.length) { turn.darts.pop(); evalTurn(); editIdx = -1; render(); return; }
  const u = undoStack.pop(); if (!u) return;
  G = JSON.parse(u.g); turn = JSON.parse(u.turn); turn.darts.pop(); evalTurn(); editIdx = -1; render();
}
function speak(t, lang) { try { const u = new SpeechSynthesisUtterance(t); u.lang = lang || 'de-DE'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }

/* ---------- Board (SVG) zum Antippen und Anzeigen ---------- */
function boardSvg() {
  const pt = (r, deg) => { const t = deg * Math.PI / 180; return `${(r * Math.cos(t)).toFixed(2)} ${(-r * Math.sin(t)).toFixed(2)}`; };
  const sector = (r1, r2, a1, a2) => `M${pt(r1, a1)} L${pt(r2, a1)} A${r2} ${r2} 0 0 0 ${pt(r2, a2)} L${pt(r1, a2)} A${r1} ${r1} 0 0 1 ${pt(r1, a1)}Z`;
  let s = `<svg class="as-board" viewBox="-205 -205 410 410" role="img" aria-label="Dartscheibe zum Antippen"><circle r="203" fill="#111"/>`;
  SEG.forEach((n, i) => {
    const c = 90 - i * 18, a1 = c + 9, a2 = c - 9, dark = i % 2 === 0;
    const single = dark ? '#1b1b1b' : '#efe3c4', ring = dark ? '#d9262e' : '#0b8a4a';
    s += `<path d="${sector(R.bo, R.ti, a2, a1)}" fill="${single}"/><path d="${sector(R.ti, R.to, a2, a1)}" fill="${ring}"/><path d="${sector(R.to, R.di, a2, a1)}" fill="${single}"/><path d="${sector(R.di, R.do, a2, a1)}" fill="${ring}"/>`;
    s += `<text x="${(186 * Math.cos(c * Math.PI / 180)).toFixed(1)}" y="${(-186 * Math.sin(c * Math.PI / 180) + 6).toFixed(1)}" text-anchor="middle" font-size="17" font-family="Oswald,sans-serif" fill="#fff">${n}</text>`;
  });
  s += `<circle r="${R.bo}" fill="#0b8a4a"/><circle r="${R.bi}" fill="#d9262e"/><g class="as-marks"></g></svg>`;
  return s;
}

/* ---------- Grundgerüst ---------- */
root.innerHTML = `
<div class="as-setup card">
  <div class="as-row">
    <label>Spiel <select id="asStart"><option value="501">501</option><option value="301">301</option><option value="701">701</option></select></label>
    <label class="as-chk"><input type="checkbox" id="asDbl"> Double Out</label>
    <label class="as-grow">Spieler <input id="asNames" placeholder="Namen mit Komma trennen" autocomplete="off"></label>
    <button type="button" class="btn-y" id="asNew">Neues Spiel</button>
  </div>
</div>
<div class="as-main">
  <div class="as-camcol">
    <div class="as-cam" id="asCam">
      <div class="as-camoff" id="asCamOff">
        <p><b>Kamera aus.</b> Stell dein Handy seitlich vor die Scheibe (ca. 1 m, leicht von unten oder oben), sodass die ganze Scheibe im Bild ist.</p>
        <button type="button" class="btn-r" id="asCamOn">📷 Kamera starten</button>
        <p class="as-small">Das Kamerabild bleibt auf deinem Gerät – nichts wird hochgeladen oder gespeichert.</p>
      </div>
      <video id="asVid" playsinline muted autoplay></video>
      <canvas id="asOv"></canvas>
    </div>
    <div class="as-status" id="asStatus" aria-live="polite">Ohne Kamera kannst du die Würfe unten auf der Scheibe oder im Zahlenfeld eingeben.</div>
    <div class="as-camtools" id="asCamTools" hidden>
      <button type="button" id="asAuto">🔍 Scheibe automatisch suchen</button>
      <button type="button" id="asCal">🎯 Von Hand kalibrieren</button>
      <button type="button" id="asRef">↺ Bild neu übernehmen</button>
      <button type="button" id="asFlip">🔄 Kamera wechseln</button>
      <label class="as-sens">Empfindlichkeit <input type="range" id="asSens" min="10" max="50" step="1"></label>
      <label class="as-chk"><input type="checkbox" id="asDebug"> Erkennung zeigen</label>
      <label class="as-chk"><input type="checkbox" id="asVoice"> Ansage</label>
      <button type="button" id="asStop">Kamera aus</button>
    </div>
    <div class="as-calhelp" id="asCalHelp" hidden>
      <p id="asCalMsg"></p>
      <div class="as-calbtns"><button type="button" id="asCalReset">↺ Neu setzen</button><button type="button" id="asCalCancel">Abbrechen</button><button type="button" class="btn-r" id="asCalDone" disabled>✓ Passt</button></div>
    </div>
  </div>
  <div class="as-gamecol">
    <div class="as-players" id="asPlayers"></div>
    <div class="as-turn card">
      <div class="as-darts" id="asDarts"></div>
      <div class="as-tsum" id="asTsum"></div>
      <div class="as-co" id="asCo"></div>
      <div class="as-actions">
        <button type="button" id="asMiss">Miss</button>
        <button type="button" id="asUndo">↶ Zurück</button>
        <button type="button" class="btn-r" id="asNext">Weiter ➜</button>
      </div>
    </div>
    <div class="as-input card">
      <div class="as-tabs"><button type="button" class="on" data-t="board">Scheibe</button><button type="button" data-t="pad">Zahlenfeld</button></div>
      <div class="as-boardwrap" id="asBoardWrap">${boardSvg()}</div>
      <div class="as-pad" id="asPad" hidden>
        <div class="as-mult"><button type="button" data-m="1" class="on">Single</button><button type="button" data-m="2">Double</button><button type="button" data-m="3">Triple</button></div>
        <div class="as-nums">${Array.from({ length: 20 }, (_, i) => `<button type="button" data-n="${i + 1}">${i + 1}</button>`).join('')}<button type="button" data-n="25">25</button><button type="button" data-n="50">Bull</button></div>
      </div>
      <p class="as-small" id="asEditHint"></p>
    </div>
  </div>
</div>`;

const els = { start: $('#asStart'), dbl: $('#asDbl'), names: $('#asNames'), players: $('#asPlayers'), darts: $('#asDarts'), tsum: $('#asTsum'), co: $('#asCo'), status: $('#asStatus'), vid: $('#asVid'), ov: $('#asOv'), cam: $('#asCam'), camOff: $('#asCamOff'), camTools: $('#asCamTools'), calHelp: $('#asCalHelp'), sens: $('#asSens'), debug: $('#asDebug'), voice: $('#asVoice'), marks: root.querySelector('.as-marks'), svg: root.querySelector('.as-board'), editHint: $('#asEditHint') };
els.start.value = String(cfg.start); els.dbl.checked = cfg.dbl; els.names.value = cfg.names.join(', ');
els.sens.value = cfg.sens; els.debug.checked = cfg.debug; els.voice.checked = cfg.voice;

function render() {
  const p0 = G.players;
  els.players.innerHTML = p0.map((p, i) => {
    const avg = p.darts ? (p.pts / p.darts * 3).toFixed(1) : '–';
    const rem = i === G.cur && !G.over ? evalTurnRem() : p.rem;
    return `<div class="as-pl${i === G.cur && !G.over ? ' on' : ''}"><div class="as-pn">${esc(p.name)}${p.legs ? ` <span class="as-legs">${p.legs} Leg${p.legs > 1 ? 's' : ''}</span>` : ''}</div><div class="as-rem">${rem}</div><div class="as-ps">Ø ${avg}${p.last !== null ? ` · zuletzt ${p.last}` : ''}</div></div>`;
  }).join('');
  if (G.over) {
    els.darts.innerHTML = `<div class="as-win">🏆 ${esc(G.over.name)} gewinnt Leg ${G.leg}!<small>${esc(G.over.darts)}</small></div>`;
    els.tsum.textContent = ''; els.co.innerHTML = '';
    $('#asNext').textContent = 'Nächstes Leg ➜';
  } else {
    els.darts.innerHTML = [0, 1, 2].map(i => { const d = turn.darts[i]; return `<button type="button" class="as-dart${d ? ' ' + (d.k === 'd' ? 'dbl' : d.k === 't' ? 'tr' : d.k === '0' ? 'miss' : '') : ' empty'}${editIdx === i ? ' edit' : ''}" data-i="${i}">${d ? esc(d.l) + (d.src === 'cam' ? '<i>📷</i>' : '') : `Dart ${i + 1}`}</button>`; }).join('');
    const sc = turnScore();
    els.tsum.innerHTML = turn.bust ? '<b class="as-bust">Bust – no score</b>' : turn.win ? '<b class="as-ok">Check-out! 🎯</b>' : turn.darts.length ? `Aufnahme: <b>${sc}</b>` : `${esc(G.players[G.cur].name)} ist dran`;
    const rem = evalTurnRem(), left = 3 - turn.darts.length;
    const sg = !turn.done && cfg.dbl ? suggest(rem, left) : null;
    els.co.innerHTML = sg ? `Checkout: ${sg.map(d => `<span class="${d.k === 'd' ? 'dbl' : d.k === 't' ? 'tr' : ''}">${d.l}</span>`).join(' ')}` : '';
    $('#asNext').textContent = 'Weiter ➜';
  }
  els.editHint.textContent = editIdx >= 0 ? `Dart ${editIdx + 1} korrigieren: tippe das richtige Feld an.` : 'Tipp auf einen Dart oben, um ihn zu korrigieren.';
  els.marks.innerHTML = turn.darts.filter(d => d.x !== null && d.x !== undefined).map((d, i) => `<g transform="translate(${d.x.toFixed(1)} ${(-d.y).toFixed(1)})"><circle r="7" fill="#ffc83d" stroke="#000" stroke-width="2"/><text y="4" text-anchor="middle" font-size="10" font-weight="700">${i + 1}</text></g>`).join('');
  drawOverlay();
}
function evalTurnRem() { const r = evalTurn(); return turn.bust ? turn.startRem : Math.max(0, r); }

/* Eingaben */
els.darts.addEventListener('click', e => { const b = e.target.closest('.as-dart'); if (!b) return; const i = +b.dataset.i; if (i > turn.darts.length) return; editIdx = editIdx === i ? -1 : Math.min(i, turn.darts.length); if (editIdx === turn.darts.length) editIdx = -1; render(); });
els.svg.addEventListener('click', e => {
  const p = els.svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
  const q = p.matrixTransform(els.svg.getScreenCTM().inverse());
  addDart(scoreAt(q.x, -q.y), 'tap');
});
let padM = 1;
$('#asPad').addEventListener('click', e => {
  const m = e.target.closest('[data-m]'), n = e.target.closest('[data-n]');
  if (m) { padM = +m.dataset.m; root.querySelectorAll('.as-mult button').forEach(b => b.classList.toggle('on', b === m)); return; }
  if (n) { const v = +n.dataset.n; addDart(v === 50 ? fieldHit(25, 2) : v === 25 ? fieldHit(25, 1) : fieldHit(v, padM), 'tap'); padM = 1; root.querySelectorAll('.as-mult button').forEach(b => b.classList.toggle('on', b.dataset.m === '1')); }
});
root.querySelector('.as-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; root.querySelectorAll('.as-tabs button').forEach(x => x.classList.toggle('on', x === b)); $('#asBoardWrap').hidden = b.dataset.t !== 'board'; $('#asPad').hidden = b.dataset.t !== 'pad'; });
$('#asMiss').onclick = () => addDart(fieldHit(0, 0), 'tap');
$('#asUndo').onclick = undo;
$('#asNext').onclick = () => { if (cam.det && window.AutoscoreCore) window.AutoscoreCore.dartsRemoved(cam.det); cam.pendingPull = false; if (G.over) return nextLeg(); if (!turn.darts.length && !turn.done) { while (turn.darts.length < 3) turn.darts.push({ ...fieldHit(0, 0), src: 'tap' }); evalTurn(); } commitTurn(); render(); };
$('#asNew').onclick = () => { readSetup(); newGame(); if (cam.on) resetRefs(); render(); };
function readSetup() {
  cfg.start = +els.start.value; cfg.dbl = els.dbl.checked;
  const n = els.names.value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 4); cfg.names = n.length ? n : ['Spieler 1']; save();
}
els.sens.oninput = () => { cfg.sens = +els.sens.value; save(); };
els.debug.onchange = () => { cfg.debug = els.debug.checked; save(); drawOverlay(); };
els.voice.onchange = () => { cfg.voice = els.voice.checked; save(); };
document.addEventListener('keydown', e => { if (e.target.closest('input,select,textarea')) return; if (e.key === 'Backspace') { e.preventDefault(); undo(); } if (e.key === 'Enter') $('#asNext').click(); });

/* ================= Kamera & Erkennung ================= */
const cam = { on: false, stream: null, facing: 'environment', W: 0, H: 0, ctx: null, H2B: null, B2H: null, roi: null, roiN: 0,
  g: null, gb: null, tmp: null, prev: null, ref: null, cleanRef: null, pendingPull: false, handSeen: false, mask: null, mtmp: null,
  state: 'idle', stable: 0, maxMotion: 0, calib: false, auto: { on: false }, fctx: null, lowFit: 0, nextFit: 0, next: 0, pts: null, drag: -1, last: 0, lastMask: null, lastTip: null, msg: '' };

function setStatus(t, cls) { els.status.textContent = t; els.status.className = 'as-status' + (cls ? ' ' + cls : ''); }
async function startCam() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setStatus('Dein Browser erlaubt hier keinen Kamerazugriff. Öffne die Seite in Chrome oder Safari (https).', 'warn'); return; }
  try {
    stopCam();
    cam.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: cam.facing }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  } catch (e) { camHelp(e); return; }
  els.vid.srcObject = cam.stream; await els.vid.play().catch(() => {});
  await new Promise(r => els.vid.videoWidth ? r() : els.vid.addEventListener('loadedmetadata', r, { once: true }));
  const vw = els.vid.videoWidth, vh = els.vid.videoHeight;
  els.cam.style.aspectRatio = vw + ' / ' + vh; els.cam.style.setProperty('--ar', vw / vh);
  loadCore();
  cam.on = true; els.cam.classList.add('live'); els.camOff.hidden = true; els.camTools.hidden = false;
  try { cam.wake = await navigator.wakeLock.request('screen'); } catch (e) {}
  const key = vw > vh ? 'l' : 'p';
  const saved = cfg.cal && inView(cfg.cal[key]) ? cfg.cal[key] : null;
  cam.pts = saved ? saved.map(p => p.slice()) : defaultPts(vw, vh);
  if (saved) { applyCal(); setStatus('Kalibrierung geladen. Prüfe kurz, ob die Ringe auf der Scheibe liegen – dann werfen!'); } else startAuto(false);
  loop();
}
// Verständliche Hilfe, wenn die Kamera nicht startet – je nach Gerät und Browser
function camHelp(e) {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const inApp = /Instagram|FBAN|FBAV|TikTok|musical_ly|Line\/|WhatsApp|Snapchat/i.test(ua);
  const pwa = window.matchMedia && matchMedia('(display-mode: standalone)').matches;
  let h;
  if (inApp) h = '<b>Du bist im Browser einer App (z. B. Instagram oder TikTok).</b> Dort ist die Kamera gesperrt. Tippe oben rechts auf <b>⋯</b> und wähle <b>„Im Browser öffnen“</b> (Safari bzw. Chrome).';
  else if (e && e.name === 'NotReadableError') h = '<b>Die Kamera wird gerade von einer anderen App benutzt.</b> Schließ Kamera-, Video- oder Anruf-Apps und tippe noch mal auf „Kamera starten“.';
  else if (e && (e.name === 'NotFoundError' || e.name === 'OverconstrainedError')) h = '<b>Keine Kamera gefunden.</b> Probier „Kamera wechseln“ oder ein anderes Gerät.';
  else if (ios) h = '<b>Kamera auf dem iPhone freigeben:</b><ol><li>In Safari links in der Adresszeile auf <b>„aA“</b> (bzw. das Seiten-Symbol) tippen → <b>Website-Einstellungen</b> → <b>Kamera: Erlauben</b>.</li><li>Falls da „Ablehnen“ fest eingestellt ist: <b>Einstellungen → Apps → Safari → Kamera → Fragen oder Erlauben</b>.</li><li>Nutzt du Chrome auf dem iPhone: <b>Einstellungen → Apps → Chrome → Kamera</b> einschalten.</li>' + (pwa ? '<li>Du nutzt die Seite als Web-App vom Startbildschirm – öffne sie testweise direkt in Safari.</li>' : '') + '<li>Seite neu laden und wieder „Kamera starten“ tippen.</li></ol>';
  else h = '<b>Kamera freigeben:</b><ol><li>Links neben der Adresse auf das <b>Schloss- bzw. Einstellungs-Symbol</b> tippen → <b>Berechtigungen</b> → <b>Kamera: Zulassen</b>.</li><li>Falls die Kamera dort nicht auftaucht: Android-<b>Einstellungen → Apps → Chrome → Berechtigungen → Kamera → Zulassen</b>.</li><li>Seite neu laden und wieder „Kamera starten“ tippen.</li></ol>';
  setStatus('Die Kamera konnte nicht gestartet werden.', 'warn');
  els.status.insertAdjacentHTML('beforeend', '<div class="as-camhelp">' + h + '<p class="as-small">Du kannst auch ohne Kamera spielen: Würfe unten antippen.</p></div>');
}
function stopCam() {
  if (cam.stream) cam.stream.getTracks().forEach(t => t.stop());
  cam.stream = null; cam.on = false; cam.auto.on = false; els.cam.classList.remove('live'); els.camOff.hidden = false; els.camTools.hidden = true; if (cam.calib) endCalib();
  try { cam.wake && cam.wake.release(); } catch (e) {} cam.wake = null; drawOverlay();
}
// Startpunkte: Kreis, der sicher ins Bild passt (auch im Hochformat)
function defaultPts(vw, vh) { const a = vw / vh, ry = 0.3 * Math.min(1, a), rx = ry / a; return [[0.5, 0.5 - ry], [0.5 + rx, 0.5], [0.5, 0.5 + ry], [0.5 - rx, 0.5]]; }
const inView = pts => Array.isArray(pts) && pts.length === 4 && pts.every(p => p[0] > 0.01 && p[0] < 0.99 && p[1] > 0.01 && p[1] < 0.99);
const CAL_NAME = ['über der 20 (oben)', 'über der 6 (rechts)', 'unter der 3 (unten)', 'neben der 11 (links)'];
function calHint() {
  const m = $('#asCalMsg'), done = cam.placed >= 4; $('#asCalDone').disabled = !done;
  m.innerHTML = done ? '<b>Alle 4 Punkte gesetzt.</b> Liegen die grünen Linien auf den Drähten? Sonst einen gelben Punkt anfassen und langsam schieben (die Lupe zeigt dir die Stelle). Tippen daneben verstellt nichts.'
    : `<b>Punkt ${cam.next + 1} von 4:</b> Tippe auf den äußeren Rand des Doppelrings <b>${CAL_NAME[cam.next]}</b>.`;
}
// Kalibrieren im Vollbild. Vorhandene Punkte bleiben stehen und lassen sich nur durch Anfassen verschieben.
function startCalib(fresh) {
  cam.calib = true; cam.next = 0; cam.drag = -1;
  const have = !fresh && inView(cam.pts) && cfg.cal && cfg.cal[els.vid.videoWidth > els.vid.videoHeight ? 'l' : 'p'];
  cam.placed = have ? 4 : 0; if (!inView(cam.pts)) cam.pts = defaultPts(els.vid.videoWidth, els.vid.videoHeight);
  els.calHelp.hidden = false; els.cam.classList.add('calib'); root.classList.add('fs'); document.documentElement.classList.add('as-noscroll');
  calHint(); setTimeout(drawOverlay, 50);
}
function endCalib() { cam.calib = false; cam.drag = -1; els.calHelp.hidden = true; els.cam.classList.remove('calib'); root.classList.remove('fs'); document.documentElement.classList.remove('as-noscroll'); setTimeout(drawOverlay, 50); }
// Bildkoordinaten: U = (x/Bildhöhe, y/Bildhöhe), also u 0…Seitenverhältnis, v 0…1.
// Ausgewertet wird nur der Ausschnitt um die Scheibe – dafür in möglichst hoher Auflösung.
function applyCal() {
  const vw = els.vid.videoWidth, vh = els.vid.videoHeight, a = vw / vh;
  const src = cam.pts.map(([x, y]) => [x * a, y]);
  cam.H2B = homography(src, CAL_MM); cam.B2H = homography(CAL_MM, src);
  if (!cam.H2B || !cam.B2H) { setStatus('Kalibrierung ungültig – Punkte bitte neu setzen.', 'warn'); return false; }
  let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
  for (let k = 0; k < 72; k++) { const t = k / 72 * 2 * Math.PI, [u, v] = hApply(cam.B2H, 230 * Math.cos(t), 230 * Math.sin(t)); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  u0 = Math.max(0, u0); v0 = Math.max(0, v0); u1 = Math.min(a, u1); v1 = Math.min(1, v1);
  if (!(u1 - u0 > 0.02 && v1 - v0 > 0.02)) { setStatus('Kalibrierung ungültig – Punkte bitte neu setzen.', 'warn'); return false; }
  const sw = (u1 - u0) * vh, sh = (v1 - v0) * vh, sc = Math.min(1, 720 / Math.max(sw, sh));
  cam.box = { u0, v0, u1, v1, sx: u0 * vh, sy: v0 * vh, sw, sh };
  cam.W = Math.max(16, Math.round(sw * sc)); cam.H = Math.max(16, Math.round(sh * sc));
  const c = document.createElement('canvas'); c.width = cam.W; c.height = cam.H; cam.ctx = c.getContext('2d', { willReadFrequently: true });
  const N = cam.W * cam.H; cam.tmp = new Float32Array(N); cam.mask = new Uint8Array(N); cam.mtmp = new Uint8Array(N);
  cam.pose = camPose(cam.B2H, a);
  cam.roi = new Uint8Array(N); cam.roiN = 0;
  for (let y = 0; y < cam.H; y++) for (let x = 0; x < cam.W; x++) {
    const [bx, by] = pxToMm(x, y);
    if (Math.hypot(bx, by) <= 225) { cam.roi[y * cam.W + x] = 1; cam.roiN++; }
  }
  const key = vw > vh ? 'l' : 'p'; cfg.cal = cfg.cal || {}; cfg.cal[key] = cam.pts; save();
  resetRefs(); return true;
}
function resetRefs() { cam.ref = null; cam.cleanRef = null; cam.prev = null; cam.state = 'idle'; cam.stable = 0; cam.pendingPull = false; cam.handSeen = false; }
const pxToU = (x, y) => [cam.box.u0 + (x + 0.5) / cam.W * (cam.box.u1 - cam.box.u0), cam.box.v0 + (y + 0.5) / cam.H * (cam.box.v1 - cam.box.v0)];
const pxToMm = (x, y) => hApply(cam.H2B, ...pxToU(x, y));
// erwartete Bildrichtung Spitze → Flight eines steckenden Darts an Pixel (x, y)
const dirAt = (x, y) => {
  if (!cam.pose) return null;
  const [bx, by] = pxToMm(x, y), p0 = cam.pose.project(bx, by, 0), p1 = cam.pose.project(bx, by, 40);
  const dx = (p1[0] - p0[0]) / (cam.box.u1 - cam.box.u0) * cam.W, dy = (p1[1] - p0[1]) / (cam.box.v1 - cam.box.v0) * cam.H, l = Math.hypot(dx, dy);
  return l > 1e-6 && isFinite(l) ? [dx / l, dy / l] : null;
};

/* ================= Scheibe automatisch finden =================
 * Kern aus der dartsaktuell-App (autoscore-core.js, aus Dart übersetzt): findet die Scheibe an
 * Doppel-/Triple-Ring und Drähten, ganz ohne Antippen, und gibt Hinweise zum Aufstellen.
 * Wird erst geladen, wenn die Kamera läuft. Klappt das nicht, bleibt das Kalibrieren von Hand. */
let corePromise = null;
function loadCore() {
  if (window.AutoscoreCore) return Promise.resolve(window.AutoscoreCore);
  if (!corePromise) corePromise = new Promise(res => { const sc = document.createElement('script'); sc.src = '/autoscore-core.js?v=1.2.0'; sc.async = true; sc.onload = () => res(window.AutoscoreCore || null); sc.onerror = () => res(null); document.head.appendChild(sc); });
  return corePromise;
}
// ganzes Kamerabild, lange Seite höchstens 1280 px
function grabFull() {
  const vw = els.vid.videoWidth, vh = els.vid.videoHeight, sc = Math.min(1, 1280 / Math.max(vw, vh));
  const fw = Math.round(vw * sc), fh = Math.round(vh * sc);
  if (!cam.fctx || cam.fctx.canvas.width !== fw || cam.fctx.canvas.height !== fh) { const c = document.createElement('canvas'); c.width = fw; c.height = fh; cam.fctx = c.getContext('2d', { willReadFrequently: true }); }
  cam.fctx.drawImage(els.vid, 0, 0, fw, fh);
  const d = cam.fctx.getImageData(0, 0, fw, fh).data;
  return { px: new Uint8Array(d.buffer, d.byteOffset, d.length), fw, fh };
}
async function startAuto(moved) {
  const core = await loadCore();
  if (!cam.on) return;
  if (!core) { setStatus('Automatische Suche nicht verfügbar. Bitte die 4 Punkte antippen.', 'warn'); startCalib(true); return; }
  if (cam.calib) endCalib();
  cam.auto = { on: true, stable: 0, bull: null, t0: performance.now(), last: 0, H: null };
  setStatus(moved ? 'Die Kamera hat sich bewegt. Ich suche die Scheibe neu …' : 'Suche die Scheibe … Stell das Handy seitlich neben die Scheibe, etwa 1 m entfernt, und halte es still.');
}
function autoStep() {
  const core = window.AutoscoreCore; if (!core) return;
  const f = grabFull(), r = core.detectBoard(f.px, f.fw, f.fh), A = cam.auto;
  const a = els.vid.videoWidth / els.vid.videoHeight;
  if (r.ok && r.H) {
    const [bu, bv] = hApply(r.H, 0, 0), b = [bu / f.fh, bv / f.fh];
    const still = A.bull && Math.hypot(b[0] - A.bull[0], b[1] - A.bull[1]) < 0.01 * a;
    A.bull = b; A.stable = still ? A.stable + 1 : 1;
    // Ringe schon während der Suche zeigen (Bildkoordinaten U = Pixel / Bildhöhe)
    cam.B2H = r.H.map((v, i) => i < 6 ? v / f.fh : v);
    setStatus(A.stable >= 2 ? 'Scheibe gefunden. Kurz still halten …' : r.text, 'ok');
    if (A.stable >= 3 && (r.zone || A.stable >= 6)) {
      cam.pts = CAL_MM.map(([x, y]) => { const [u, v] = hApply(r.H, x, y); return [u / f.fw, v / f.fh]; });
      cam.placed = 4; A.on = false;
      if (applyCal()) { cam.lowFit = 0; cam.nextFit = performance.now() + 4000; setStatus('Scheibe automatisch erkannt – du kannst werfen! Stimmt die 20 nicht oben? Dann „Von Hand kalibrieren“.', 'ok'); render(); }
      else { setStatus(r.text, 'warn'); A.on = true; }
    }
  } else {
    A.stable = 0; cam.B2H = null;
    const slow = performance.now() - A.t0 > 20000;
    setStatus(r.text + (slow ? ' Klappt es nicht? „Von Hand kalibrieren“ geht immer.' : ''), 'warn');
  }
  drawOverlay();
}
// Alle ~2,5 s: Liegt die Scheibe noch da, wo die Kalibrierung sie erwartet? Sonst neu suchen.
function watchBoard() {
  const core = window.AutoscoreCore; if (!core || !cam.B2H || cam.facing !== 'environment') return;
  const f = grabFull(), Hp = cam.B2H.map((v, i) => i < 6 ? v * f.fh : v);
  const fit = core.fitScore(f.px, f.fw, f.fh, Hp);
  cam.lowFit = fit < 0.45 ? cam.lowFit + 1 : 0;
  if (cam.lowFit >= 3) { cam.lowFit = 0; startAuto(true); }
}

// Darts erkennen mit dem Kern aus der App: Spitze entlang der Dart-Richtung, Schatten und
// Wackeln der Kamera werden herausgerechnet, Flights neben der Scheibe zählen mit.
// Die bisherige Erkennung (step) bleibt als Ersatz, falls der Kern nicht lädt.
function coreStep() {
  const core = window.AutoscoreCore, f = grabFull(), Hp = cam.B2H.map((v, i) => i < 6 ? v * f.fh : v), key = Hp.join(',') + f.fw;
  if (!cam.det || cam.detKey !== key) { if (cam.det) core.dispose(cam.det); cam.det = core.createDetector(Hp, f.fw, f.fh); cam.detKey = key; }
  for (const e of core.push(cam.det, f.px, f.fw, f.fh)) {
    if (e.kind === 'dart') {
      if (G.over || (turn.done && cam.pendingPull)) { setStatus(G.over ? 'Leg vorbei – Darts ziehen, dann „Nächstes Leg“.' : 'Darts ziehen …'); continue; }
      const hit = scoreAt(e.x, e.y);
      addDart(hit, 'cam');
      if (turn.done) cam.pendingPull = true;
      setStatus(`Erkannt: ${hit.l}${turn.done ? ' – Darts ziehen' : ''}`, 'ok');
    } else if (e.kind === 'pulled') {
      if (turn.darts.length) { while (!turn.done) { turn.darts.push({ ...fieldHit(0, 0), src: 'cam' }); evalTurn(); } commitTurn(); }
      cam.pendingPull = false; render(); setStatus('Darts gezogen – ' + turnHint(), 'ok');
    } else if (e.kind === 'hand') setStatus(turn.done ? 'Darts ziehen …' : 'Hand im Bild – warte, bis alles ruhig ist.');
    else if (e.kind === 'bigChange') setStatus('Große Änderung im Bild (Licht?). Ich beobachte weiter.', 'warn');
    else if (e.kind === 'boardMoved') { cam.det = null; startAuto(true); return; }
  }
}

function grab() {
  const b = cam.box;
  cam.ctx.drawImage(els.vid, b.sx, b.sy, b.sw, b.sh, 0, 0, cam.W, cam.H);
  return toYUV(cam.ctx.getImageData(0, 0, cam.W, cam.H).data, cam.W, cam.H, cam.tmp);
}
function loop() {
  if (!cam.on) return;
  const now = performance.now();
  if (cam.auto.on && !cam.calib && now - (cam.auto.last || 0) > 300 && els.vid.readyState >= 2) { cam.auto.last = now; try { autoStep(); } catch (e) { console.warn(e); } }
  else if (now - cam.last > 110 && !cam.calib && cam.H2B && els.vid.readyState >= 2) { cam.last = now; try { if (window.AutoscoreCore && cfg.engine !== 'alt') coreStep(); else step(grab()); } catch (e) { console.warn(e); } if (now > cam.nextFit) { cam.nextFit = now + 2500; try { watchBoard(); } catch (e) { console.warn(e); } } }
  if (cam.calib || cfg.debug) drawOverlay();
  requestAnimationFrame(loop);
}
function step(cur) {
  const N = cam.roiN, thr = cfg.sens;
  if (!cam.ref) { cam.ref = cur; cam.cleanRef = cur; cam.prev = cur; setStatus(turnHint()); return; }
  const motion = diffMaskC(cur, cam.prev, cam.roi, thr, cam.mtmp); cam.prev = cur;
  const mStart = Math.max(10, N * 0.0005), mStable = Math.max(5, N * 0.00025);
  if (cam.state === 'idle') {
    if (motion > mStart) { cam.state = 'moving'; cam.stable = 0; cam.maxMotion = motion; setStatus('Bewegung …'); }
    return;
  }
  cam.maxMotion = Math.max(cam.maxMotion, motion);
  if (motion > mStable) { cam.stable = 0; return; }
  if (++cam.stable < 3) return;
  // Bild ist wieder ruhig → auswerten
  cam.state = 'idle';
  if (cam.maxMotion > N * 0.06) cam.handSeen = true;
  const minA = Math.max(12, N * 0.0003), maxA = N * 0.06;
  const cnt = diffMaskC(cur, cam.ref, cam.roi, thr, cam.mask); open3(cam.mask, cam.W, cam.H, cam.mtmp);
  if (cfg.debug) cam.lastMask = cam.mask.slice();
  const onBoard = turn.darts.some(d => d.src === 'cam') || cam.pendingPull;
  // Darts gezogen? Hand war im Bild und die Scheibe sieht wieder aus wie vor der Aufnahme
  if (cam.handSeen && onBoard) {
    const back = diffMaskC(cur, cam.cleanRef, cam.roi, thr, cam.mtmp);
    if (back < Math.max(20, N * 0.0008)) {
      cam.ref = cur; cam.cleanRef = cur; cam.handSeen = false; cam.pendingPull = false;
      if (turn.darts.length) { while (!turn.done) { turn.darts.push({ ...fieldHit(0, 0), src: 'cam' }); evalTurn(); } commitTurn(); cam.pendingPull = false; }
      render(); setStatus('Darts gezogen – ' + turnHint(), 'ok'); return;
    }
    // sonst weiter: vielleicht war nur der Arm im Bild und es steckt ein neuer Dart
  }
  if (cam.pendingPull) { setStatus(G.over ? 'Leg vorbei – Darts ziehen, dann „Nächstes Leg“.' : 'Darts ziehen …'); return; }
  if (cnt < minA) { cam.ref = cur; cam.handSeen = false; if (!turn.darts.length) cam.cleanRef = cur; setStatus(turnHint()); return; }
  if (cam.handSeen && cnt > maxA) { setStatus(turn.done ? 'Darts ziehen …' : 'Hand im Bild – warte, bis alles ruhig ist.'); return; }
  if (cnt > maxA) { setStatus('Große Änderung im Bild (Licht? Kamera bewegt?). „Bild neu übernehmen“ oder neu kalibrieren.', 'warn'); return; }
  if (turn.done || G.over) { setStatus('Aufnahme ist voll – Darts ziehen oder „Weiter“ tippen.'); return; }
  const blob = largestBlob(cam.mask, cam.W, cam.H);
  if (blob.length < minA) { cam.ref = cur; setStatus(turnHint()); return; }
  const tip = tipOf(blob, cam.W, dirAt);
  let [bx, by] = pxToMm(tip.x, tip.y);
  // Unklar, welches Ende die Spitze ist: das Ende nehmen, das auf der Scheibe liegt
  if (tip.alt && tip.ratio < 1.25) { const [ax, ay] = pxToMm(tip.alt.x, tip.alt.y); if (Math.hypot(bx, by) > R.do && Math.hypot(ax, ay) <= R.do) { bx = ax; by = ay; } }
  // an der Stelle eines Darts dieser Aufnahme → der wurde wohl gerade gezogen, kein neuer Wurf
  if (turn.darts.some(d => d.src === 'cam' && d.x !== null && Math.hypot(d.x - bx, d.y - by) < 10)) { setStatus('Darts ziehen …'); return; }
  cam.ref = cur; cam.handSeen = false;
  const hit = scoreAt(bx, by);
  addDart(hit, 'cam');
  setStatus(`Erkannt: ${hit.l}${turn.done ? ' – Darts ziehen' : ''}`, 'ok');
}
function turnHint() { return G.over ? 'Leg vorbei – „Nächstes Leg“ tippen.' : turn.done ? 'Darts ziehen …' : `${G.players[G.cur].name}: wirf Dart ${turn.darts.length + 1}!`; }

/* Overlay: Ringe, Kalibrierpunkte, erkannte Darts */
function drawOverlay() {
  const cv = els.ov, ctx = cv.getContext('2d'), w = els.cam.clientWidth, h = els.cam.clientHeight, dpr = window.devicePixelRatio || 1;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
  if (!cam.on || !cam.pts) return;
  const vw = els.vid.videoWidth || 16, vh = els.vid.videoHeight || 9, a = vw / vh;
  if (cam.calib) { cam.B2H = cam.placed >= 4 ? homography(CAL_MM, cam.pts.map(([x, y]) => [x * a, y])) : null; }
  const B = cam.B2H;
  if (!B) { if (cam.calib) { const n = Math.min(4, cam.placed); cam.pts.slice(0, n).forEach(([x, y], i) => { ctx.strokeStyle = '#ffc83d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x * w, y * h, 14, 0, 7); ctx.stroke(); ctx.fillStyle = '#ffc83d'; ctx.font = 'bold 13px Barlow,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(CAL_LBL[i], x * w, y * h - 19); }); if (cam.drag >= 0) drawLoupe(ctx, w, h, vw, vh); } return; }
  const P = (mx, my) => { const [u, v] = hApply(B, mx, my); return [u / a * w, v * h]; };
  if (cfg.debug && cam.lastMask && !cam.calib) {
    const m = cam.lastMask, c = document.createElement('canvas'); c.width = cam.W; c.height = cam.H;
    const cx = c.getContext('2d'), id = cx.createImageData(cam.W, cam.H);
    for (let i = 0; i < m.length; i++) if (m[i]) { id.data[i * 4] = 255; id.data[i * 4 + 3] = 170; } else if (cam.roi && !cam.roi[i]) id.data[i * 4 + 3] = 90;
    cx.putImageData(id, 0, 0); const bx = cam.box; ctx.drawImage(c, bx.u0 / a * w, bx.v0 * h, (bx.u1 - bx.u0) / a * w, (bx.v1 - bx.v0) * h);
  }
  ctx.lineWidth = 1.5; ctx.strokeStyle = cam.calib ? 'rgba(43,214,123,.95)' : 'rgba(43,214,123,.55)';
  for (const r of [R.do, R.di, R.to, R.ti, R.bo, R.bi]) {
    ctx.beginPath(); for (let k = 0; k <= 72; k++) { const t = k / 72 * 2 * Math.PI, [x, y] = P(r * Math.cos(t), r * Math.sin(t)); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  }
  for (let i = 0; i < 20; i++) { const t = (90 - i * 18 - 9) * Math.PI / 180, [x1, y1] = P(R.bo * Math.cos(t), R.bo * Math.sin(t)), [x2, y2] = P(R.do * Math.cos(t), R.do * Math.sin(t)); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  if (cam.calib) {
    const n = Math.min(4, cam.placed);
    cam.pts.slice(0, n).forEach(([x, y], i) => { const px = x * w, py = y * h; ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 14, 0, 7); ctx.stroke(); ctx.strokeStyle = '#ffc83d'; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(px - 5, py); ctx.lineTo(px + 5, py); ctx.moveTo(px, py - 5); ctx.lineTo(px, py + 5); ctx.stroke(); ctx.fillStyle = '#ffc83d'; ctx.font = 'bold 13px Barlow,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(CAL_LBL[i], px, py - 19); });
    if (cam.drag >= 0) drawLoupe(ctx, w, h, vw, vh);
    return;
  }
  turn && turn.darts.forEach((d, i) => { if (d.x === null || d.x === undefined) return; const [x, y] = P(d.x, d.y); ctx.fillStyle = '#ffc83d'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'bold 13px Barlow,sans-serif'; ctx.textAlign = 'left'; ctx.fillText(`${i + 1}: ${d.l}`, x + 9, y - 6); });
}
// Kalibrierpunkte ziehen
const ovPos = e => { const r = els.ov.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
// Lupe: vergrößerter Ausschnitt um den Punkt, über dem Finger
function drawLoupe(ctx, w, h, vw, vh) {
  const [x, y] = cam.pts[cam.drag], R0 = Math.max(30, Math.min(62, h / 2 - 6)), Z = 3, s = vw / w;
  let lx = x * w, cy;
  const py = y * h, px = lx;
  if (py - 2 * R0 - 30 >= 0) cy = py - R0 - 30; else if (py + 2 * R0 + 30 <= h) cy = py + R0 + 30;
  else { cy = Math.min(h - R0 - 4, Math.max(R0 + 4, py)); lx = px > w / 2 ? px - R0 - 40 : px + R0 + 40; }
  ctx.save(); ctx.translate(lx - px, 0); ctx.beginPath(); ctx.arc(px, cy, R0, 0, 7); ctx.clip();
  const sw = 2 * R0 * s / Z;
  try { ctx.drawImage(els.vid, x * vw - sw / 2, y * vh - sw / 2, sw, sw, px - R0, cy - R0, 2 * R0, 2 * R0); } catch (e) {}
  // Ringe in der Lupe
  if (cam.placed >= 4 && cam.B2H) {
    const a = vw / vh; ctx.strokeStyle = 'rgba(43,214,123,.95)'; ctx.lineWidth = 1.5;
    for (const r of [R.do, R.di]) { ctx.beginPath(); for (let k = 0; k <= 180; k++) { const t = k / 180 * 2 * Math.PI, [u, v] = hApply(cam.B2H, r * Math.cos(t), r * Math.sin(t)); const qx = px + (u / a * w - px) * Z, qy = cy + (v * h - py) * Z; k ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy); } ctx.stroke(); }
  }
  ctx.strokeStyle = '#ffc83d'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px - 14, cy); ctx.lineTo(px + 14, cy); ctx.moveTo(px, cy - 14); ctx.lineTo(px, cy + 14); ctx.stroke();
  ctx.restore(); ctx.strokeStyle = '#ffc83d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, cy, R0, 0, 7); ctx.stroke();
}
// Antippen setzt die Punkte der Reihe nach. Danach: nur Anfassen eines Punktes verschiebt ihn – langsamer als der Finger (genauer).
els.ov.addEventListener('pointerdown', e => {
  if (!cam.calib) return; const [x, y] = ovPos(e), w = els.ov.clientWidth, h = els.ov.clientHeight;
  let best = -1, bd = 1e9; cam.pts.slice(0, Math.min(4, cam.placed)).forEach(([px, py], i) => { const d = Math.hypot((px - x) * w, (py - y) * h); if (d < bd) { bd = d; best = i; } });
  if (best >= 0 && bd < 48) { cam.drag = best; cam.dragStart = { x, y, p: cam.pts[best].slice() }; }
  else if (cam.placed < 4) { const i = cam.next; cam.pts[i] = [x, y]; cam.next = i + 1; cam.placed++; cam.drag = i; cam.dragStart = { x, y, p: [x, y] }; if (navigator.vibrate) navigator.vibrate(15); }
  else return;
  els.ov.setPointerCapture(e.pointerId); e.preventDefault(); drawOverlay();
});
els.ov.addEventListener('pointermove', e => {
  if (cam.drag < 0 || !cam.dragStart) return; const [x, y] = ovPos(e), d = cam.dragStart, k = 0.4;
  cam.pts[cam.drag] = [Math.min(0.995, Math.max(0.005, d.p[0] + (x - d.x) * k)), Math.min(0.995, Math.max(0.005, d.p[1] + (y - d.y) * k))]; e.preventDefault();
});
const dragEnd = () => { if (cam.drag >= 0 && cam.calib) calHint(); cam.drag = -1; cam.dragStart = null; drawOverlay(); };
els.ov.addEventListener('pointerup', dragEnd);
els.ov.addEventListener('pointercancel', dragEnd);

$('#asCamOn').onclick = startCam;
$('#asStop').onclick = () => { stopCam(); setStatus('Kamera aus. Würfe unten antippen oder Kamera wieder starten.'); };
$('#asCal').onclick = () => { cam.auto.on = false; startCalib(false); };
$('#asAuto').onclick = () => startAuto(false);
$('#asCalReset').onclick = () => { cam.placed = 0; cam.next = 0; calHint(); drawOverlay(); };
$('#asCalCancel').onclick = () => { const k = els.vid.videoWidth > els.vid.videoHeight ? 'l' : 'p'; if (cfg.cal && inView(cfg.cal[k])) { cam.pts = cfg.cal[k].map(p => p.slice()); endCalib(); applyCal(); setStatus('Kalibrierung unverändert.'); } else { endCalib(); stopCam(); setStatus('Kamera aus.'); } };
$('#asCalDone').onclick = () => { if (cam.placed >= 4 && applyCal()) { endCalib(); setStatus('Kalibriert! Kurz still halten … dann werfen.', 'ok'); render(); } };
$('#asRef').onclick = () => { resetRefs(); if (cam.det && window.AutoscoreCore) window.AutoscoreCore.reset(cam.det); setStatus('Bild neu übernommen.'); };
$('#asFlip').onclick = () => { cam.facing = cam.facing === 'environment' ? 'user' : 'environment'; startCam(); };
window.addEventListener('resize', drawOverlay);
document.addEventListener('visibilitychange', async () => { if (document.visibilityState === 'visible' && cam.on && !cam.wake) { try { cam.wake = await navigator.wakeLock.request('screen'); } catch (e) {} } });

newGame(); render();
})();
