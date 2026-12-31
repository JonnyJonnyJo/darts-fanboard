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
  // zweimal glätten: unterdrückt Kamerarauschen, Darts bleiben deutlich
  for (const c of [y, u, v]) { blur3(c, W, H, tmp, c); blur3(c, W, H, tmp, c); }
  return [y, u, v];
}
// Helligkeitsausgleich: Handykameras regeln Belichtung und Weißabgleich ständig nach.
// Schätzt b → a als Helligkeit·Faktor + Versatz (robust über Quantile), Farbe nur Versatz.
function photoComp(a, b, roi) {
  const hy = [new Int32Array(256), new Int32Array(256)], du = new Int32Array(511), dv = new Int32Array(511); let n = 0;
  for (let i = 0; i < roi.length; i += 3) if (roi[i]) { hy[0][a[0][i]]++; hy[1][b[0][i]]++; du[a[1][i] - b[1][i] + 255]++; dv[a[2][i] - b[2][i] + 255]++; n++; }
  if (n < 50) return [1, 0, 0, 0];
  const q = (h, f) => { let c = 0, t = f * n; for (let k = 0; k < h.length; k++) { c += h[k]; if (c >= t) return k; } return h.length - 1; };
  const a1 = q(hy[0], .2), a2 = q(hy[0], .8), b1 = q(hy[1], .2), b2 = q(hy[1], .8);
  let g = b2 - b1 > 8 ? (a2 - a1) / (b2 - b1) : 1; g = Math.min(1.6, Math.max(0.6, g));
  const o = q(hy[0], .5) - g * q(hy[1], .5);
  return [g, o, q(du, .5) - 255, q(dv, .5) - 255];
}
// Unterschied zweier Farbbilder nach Helligkeitsausgleich: größte Abweichung über alle Kanäle (Farbe zählt etwas stärker)
function diffMaskC(a, b, roi, thr, out, comp) {
  const [g, o, ou, ov] = comp || photoComp(a, b, roi);
  let c = 0; const [ay, au, av] = a, [by, bu, bv] = b;
  for (let i = 0; i < out.length; i++) {
    let on = 0;
    if (roi[i]) { const d = Math.max(Math.abs(ay[i] - (g * by[i] + o)), 1.6 * Math.abs(au[i] - bu[i] - ou), 1.6 * Math.abs(av[i] - bv[i] - ov)); on = d > thr ? 1 : 0; }
    out[i] = on; c += on;
  }
  return c;
}
// Rauschpegel: 99 % aller Pixel ändern sich zwischen zwei ruhigen Bildern um höchstens diesen Wert
function noiseLevel(a, b, roi) {
  const [g, o, ou, ov] = photoComp(a, b, roi), h = new Int32Array(256); let n = 0;
  for (let i = 0; i < roi.length; i += 4) if (roi[i]) { const d = Math.min(255, Math.round(Math.max(Math.abs(a[0][i] - (g * b[0][i] + o)), 1.6 * Math.abs(a[1][i] - b[1][i] - ou), 1.6 * Math.abs(a[2][i] - b[2][i] - ov)))); h[d]++; n++; }
  let c = 0; for (let k = 0; k < 256; k++) { c += h[k]; if (c >= n * 0.99) return k; } return 255;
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
/* ---------- Automatische Scheiben-Erkennung ----------
 * 1) Rote und grüne Pixel finden (Doppel-, Triple-Ring, Bull)
 * 2) Strahlen vom Mittelpunkt: äußerster farbiger Punkt = Außenrand Doppelring → Ellipse (RANSAC)
 * 3) Bull = Mitte der Farbpixel im Zentrum. Polare des Bulls zur Ellipse = Fluchtlinie → Perspektive raus
 * 4) Drehung aus der Rot/Grün-Folge am Doppel- und Triple-Ring; die 20 ist das rote Feld, das im Bild oben liegt
 * Ergebnis: Homographie Bildpixel → Scheibe (mm)
 */
function m3mul(A, B) { const C = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return C; }
function m3inv(m) {
  const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = -(d * i - f * g), Cc = d * h - e * g, det = a * A + b * B + c * Cc;
  if (Math.abs(det) < 1e-15) return null;
  return [A / det, -(b * i - c * h) / det, (b * f - c * e) / det, B / det, (a * i - c * g) / det, -(a * f - c * d) / det, Cc / det, -(a * h - b * g) / det, (a * e - b * d) / det];
}
const m3T = m => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
function classifyRG(d, W, H) {
  const cls = new Uint8Array(W * H);
  for (let i = 0, j = 0; i < W * H; i++, j += 4) {
    const r = d[j], g = d[j + 1], b = d[j + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn;
    if (mx < 40 || c / mx < 0.32) continue;
    let h; if (mx === r) h = ((g - b) / c + 6) % 6; else if (mx === g) h = (b - r) / c + 2; else h = (r - g) / c + 4; h *= 60;
    if ((h < 14 || h > 338) && c / mx > 0.42 && mx > 60) cls[i] = 1; else if (h > 80 && h < 178) cls[i] = 2;
  }
  return cls;
}
function conicFit(pts, idx) { // a x² + b xy + c y² + d x + e y = 1 (kleinste Quadrate)
  const M = Array.from({ length: 5 }, () => new Array(5).fill(0)), v = new Array(5).fill(0);
  for (const k of idx) { const [x, y] = pts[k], r = [x * x, x * y, y * y, x, y]; for (let i = 0; i < 5; i++) { v[i] += r[i]; for (let j = 0; j < 5; j++) M[i][j] += r[i] * r[j]; } }
  const s = solve(M, v); if (!s) return null;
  const [a, b, c] = s; if (b * b - 4 * a * c >= 0 || a <= 0) return null; // muss Ellipse sein, Ursprung innen
  return s;
}
function conicDist(q, x, y) { const [a, b, c, d, e] = q, v = a * x * x + b * x * y + c * y * y + d * x + e * y - 1, gx = 2 * a * x + b * y + d, gy = b * x + 2 * c * y + e; return Math.abs(v) / (Math.hypot(gx, gy) + 1e-9); }
// Homographie aus vielen Punktpaaren (kleinste Quadrate, normiert)
function homographyLS(src, dst) {
  const norm = P => { let mx = 0, my = 0; for (const [x, y] of P) { mx += x; my += y; } mx /= P.length; my /= P.length; let d = 0; for (const [x, y] of P) d += Math.hypot(x - mx, y - my); d = d / P.length || 1; const s = Math.SQRT2 / d; return [s, 0, -s * mx, 0, s, -s * my, 0, 0, 1]; };
  const Ts = norm(src), Td = norm(dst), M = Array.from({ length: 8 }, () => new Array(8).fill(0)), v = new Array(8).fill(0);
  for (let k = 0; k < src.length; k++) {
    const [x, y] = hApply(Ts, ...src[k]), [u, w] = hApply(Td, ...dst[k]);
    for (const [r, b] of [[[x, y, 1, 0, 0, 0, -u * x, -u * y], u], [[0, 0, 0, x, y, 1, -w * x, -w * y], w]]) { for (let i = 0; i < 8; i++) { v[i] += r[i] * b; for (let j = 0; j < 8; j++) M[i][j] += r[i] * r[j]; } }
  }
  const h = solve(M, v); if (!h) return null;
  return m3mul(m3mul(m3inv(Td), [...h, 1]), Ts);
}
// Feinjustierung: Ring-Kanten (170/162/107/99 mm) und Feldgrenzen im Bild nachmessen, Homographie neu rechnen
function refineBoard(cls, W, H, P2B) {
  for (let it = 0; it < 10; it++) {
    const B2P = m3inv(P2B); if (!B2P) break;
    const at = (bx, by) => { const [x, y] = hApply(B2P, bx, by), xi = Math.floor(x), yi = Math.floor(y); return xi < 0 || yi < 0 || xi >= W || yi >= H ? -1 : cls[yi * W + xi]; };
    const src = [], dst = [];
    for (let k = 0; k < 120; k++) {
      const ph = (k * 3 + 1.5) * Math.PI / 180, ux = Math.cos(ph), uy = Math.sin(ph);
      for (const [r0, outer] of [[170, 1], [162, 0], [107, 1], [99, 0]]) {
        let bestR = null, bd = 9;
        let prev = at((r0 - 8) * ux, (r0 - 8) * uy) > 0 ? 1 : 0;
        for (let r = r0 - 7.75; r <= r0 + 8; r += 0.25) {
          const c = at(r * ux, r * uy); if (c < 0) { bestR = null; break; }
          const cur = c > 0 ? 1 : 0;
          if (outer ? (prev === 1 && cur === 0) : (prev === 0 && cur === 1)) { const rr = r - 0.125; if (Math.abs(rr - r0) < bd) { bd = Math.abs(rr - r0); bestR = rr; } }
          prev = cur;
        }
        if (bestR !== null) { src.push(hApply(B2P, bestR * ux, bestR * uy)); dst.push([r0 * ux, r0 * uy]); }
      }
    }
    for (let i = 0; i < 20; i++) for (const r0 of [166, 103]) {
      const pb = 90 - i * 18 - 9; // Grenze zwischen Feld i und i+1 (mathematischer Winkel)
      const want1 = i % 2 === 0 ? 1 : 2; // Feld i: rot wenn gerade
      let bestA = null, bd = 9, prev = at(r0 * Math.cos((pb + 7) * Math.PI / 180), r0 * Math.sin((pb + 7) * Math.PI / 180));
      for (let a = pb + 6.9; a >= pb - 7; a -= 0.1) {
        const t = a * Math.PI / 180, c = at(r0 * Math.cos(t), r0 * Math.sin(t)); if (c < 0) { bestA = null; break; }
        if (prev === want1 && c === 3 - want1) { const aa = a + 0.05; if (Math.abs(aa - pb) < bd) { bd = Math.abs(aa - pb); bestA = aa; } }
        if (c) prev = c;
      }
      if (bestA !== null) { const t = bestA * Math.PI / 180, tb = pb * Math.PI / 180; for (let w = 0; w < 3; w++) { src.push(hApply(B2P, r0 * Math.cos(t), r0 * Math.sin(t))); dst.push([r0 * Math.cos(tb), r0 * Math.sin(tb)]); } }
    }
    if (src.length < 40) break;
    // grobe Ausreißer raus: Abstand nach aktueller Schätzung
    const Hn = homographyLS(src, dst); if (!Hn) break;
    const keep = []; for (let k = 0; k < src.length; k++) { const [bx, by] = hApply(Hn, ...src[k]); if (Math.hypot(bx - dst[k][0], by - dst[k][1]) < 4) keep.push(k); }
    const H2 = keep.length > 30 ? homographyLS(keep.map(k => src[k]), keep.map(k => dst[k])) : Hn;
    if (!H2) break; P2B = H2;
  }
  return P2B;
}
// dünne farbige Linien (Kabel, Aufkleber-Kanten) entfernen: 3×3 öffnen, Farbe bleibt erhalten
function openCls(cls, W, H) {
  const er = new Uint8Array(cls.length), out = new Uint8Array(cls.length);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, c = cls[i]; if (!c) continue; let ok = true; for (let dy = -1; dy <= 1 && ok; dy++) for (let dx = -1; dx <= 1; dx++) if (!cls[i + dy * W + dx]) { ok = false; break; } if (ok) er[i] = c; }
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!er[i]) continue; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) out[i + dy * W + dx] = cls[i + dy * W + dx] || er[i]; }
  return out;
}
function detectBoard(d, W, H, rnd) {
  const raw = classifyRG(d, W, H);
  const a = detectFromCls(raw, W, H, rnd);
  if (a.ok && a.conf > 0.8 && a.inliers > 0.7) return a;
  const b = detectFromCls(openCls(raw, W, H), W, H, rnd, raw);
  if (b.ok && (!a.ok || b.conf * b.inliers > a.conf * a.inliers)) return b;
  return a;
}
function detectFromCls(cls, W, H, rnd, clsFine) {
  rnd = rnd || Math.random;
  const xs = [], ys = [];
  for (let i = 0; i < cls.length; i++) if (cls[i]) { xs.push(i % W + 0.5); ys.push(((i / W) | 0) + 0.5); }
  if (xs.length < 80) return { ok: false, why: 'farbe' };
  const med = a => { const b = Float32Array.from(a).sort(); return b[b.length >> 1]; };
  const cx = med(xs), cy = med(ys), maxR = Math.hypot(W, H);
  // Strahlen: äußerster farbiger Punkt (mind. 2 Pixel am Stück)
  const pts = [];
  for (let k = 0; k < 360; k++) {
    const t = k * Math.PI / 180, dx = Math.cos(t), dy = Math.sin(t); let far = -1, run = 0;
    for (let r = 2; r < maxR; r += 1) {
      const x = Math.floor(cx + dx * r), y = Math.floor(cy + dy * r); if (x < 0 || y < 0 || x >= W || y >= H) break;
      if (cls[y * W + x]) { run++; if (run >= 2) far = r; } else run = 0;
    }
    if (far > 0) pts.push([cx + dx * far, cy + dy * far]);
  }
  if (pts.length < 60) return { ok: false, why: 'rand' };
  let sc = 0; for (const [x, y] of pts) sc += Math.hypot(x - cx, y - cy); sc /= pts.length;
  const np = pts.map(([x, y]) => [(x - cx) / sc, (y - cy) / sc]);
  let best = null, bestIn = [];
  for (let it = 0; it < 400; it++) {
    const pick = new Set(); while (pick.size < 5) pick.add(Math.floor(rnd() * np.length));
    const q = conicFit(np, [...pick]); if (!q) continue;
    const inl = []; for (let k = 0; k < np.length; k++) if (conicDist(q, np[k][0], np[k][1]) < 0.02) inl.push(k);
    if (inl.length > bestIn.length) { bestIn = inl; best = q; }
  }
  if (!best || bestIn.length < np.length * 0.45) return { ok: false, why: 'ellipse' };
  for (let r = 0; r < 2; r++) { const q = conicFit(np, bestIn); if (!q) break; best = q; bestIn = []; for (let k = 0; k < np.length; k++) if (conicDist(q, np[k][0], np[k][1]) < 0.012) bestIn.push(k); }
  const [a, b, c, dd, e] = best, C = [a, b / 2, dd / 2, b / 2, c, e / 2, dd / 2, e / 2, -1];
  // Ellipsen-Mitte und „Radius“ eines Punktes (1 = Doppel-Außenrand)
  const A2inv = m3inv([a, b / 2, 0, b / 2, c, 0, 0, 0, 1]);
  const ecx = -(A2inv[0] * dd / 2 + A2inv[1] * e / 2), ecy = -(A2inv[3] * dd / 2 + A2inv[4] * e / 2);
  const k0 = a * ecx * ecx + b * ecx * ecy + c * ecy * ecy + 1;
  const rad = (x, y) => Math.sqrt(Math.max(0, (a * (x - ecx) ** 2 + b * (x - ecx) * (y - ecy) + c * (y - ecy) ** 2) / k0));
  // Bull: Farbpixel ganz innen
  let bx = 0, by = 0, bn = 0;
  for (let i = 0; i < xs.length; i++) { const x = (xs[i] - cx) / sc, y = (ys[i] - cy) / sc; if (rad(x, y) < 0.13) { bx += x; by += y; bn++; } }
  if (bn >= 6) { bx /= bn; by /= bn; } else { bx = ecx; by = ecy; }
  // Fluchtlinie = Polare des Bulls → ins Unendliche
  let l = [C[0] * bx + C[1] * by + C[2], C[3] * bx + C[4] * by + C[5], C[6] * bx + C[7] * by + C[8]];
  if (l[0] * bx + l[1] * by + l[2] < 0) l = l.map(v => -v);
  if (Math.abs(l[2]) < 1e-9) return { ok: false, why: 'perspektive' };
  const H1 = [1, 0, 0, 0, 1, 0, l[0] / l[2], l[1] / l[2], 1], H1i = m3inv(H1);
  const C1 = m3mul(m3mul(m3T(H1i), C), H1i);
  const Ai = m3inv([C1[0], C1[1], 0, C1[3], C1[4], 0, 0, 0, 1]);
  const pcx = -(Ai[0] * C1[2] + Ai[1] * C1[5]), pcy = -(Ai[3] * C1[2] + Ai[4] * C1[5]);
  const kk = C1[0] * pcx * pcx + 2 * C1[1] * pcx * pcy + C1[4] * pcy * pcy - C1[8];
  const M00 = C1[0] / kk, M01 = C1[1] / kk, M11 = C1[4] / kk;
  if (!(M00 > 0) || M00 * M11 - M01 * M01 <= 0) return { ok: false, why: 'perspektive' };
  const l11 = Math.sqrt(M00), l21 = M01 / l11, l22 = Math.sqrt(M11 - l21 * l21);
  // q = Lᵀ (p − c): Einheitskreis = Doppel-Außenrand
  const Aq = [l11, l21, -(l11 * pcx + l21 * pcy), 0, l22, -l22 * pcy, 0, 0, 1];
  const N = [1 / sc, 0, -cx / sc, 0, 1 / sc, -cy / sc, 0, 0, 1];
  const Q = m3mul(m3mul(Aq, H1), N), Qi = m3inv(Q); // Bildpixel → q
  const qToPix = (qx, qy) => hApply(Qi, qx, qy);
  // Drehung: Farbfolge am Doppel (0.976) und Triple (0.606)
  const NS = 720, col = new Float32Array(NS);
  for (let s = 0; s < NS; s++) {
    const ps = s / NS * 2 * Math.PI; let v = 0;
    for (const rr of [0.976, 0.606]) { const [x, y] = qToPix(rr * Math.cos(ps), rr * Math.sin(ps)), xi = Math.floor(x), yi = Math.floor(y); if (xi >= 0 && yi >= 0 && xi < W && yi < H) { const cc = cls[yi * W + xi]; v += cc === 1 ? 1 : cc === 2 ? -1 : 0; } }
    col[s] = v;
  }
  const expect = phi => { const aa = (((90 - phi + 9) % 360) + 360) % 360; return Math.floor(aa / 18) % 2 === 0 ? 1 : -1; };
  let bt = 0, bs = -Infinity, tot = 0; for (let s = 0; s < NS; s++) tot += Math.abs(col[s]);
  for (let t = 0; t < 36; t += 0.25) { let sum = 0; for (let s = 0; s < NS; s++) if (col[s]) sum += col[s] * expect(t - s * 360 / NS); if (sum > bs) { bs = sum; bt = t; } }
  const conf = tot ? bs / tot : 0;
  if (conf < 0.45) return { ok: false, why: 'drehung', conf };
  // Welche der 10 roten Positionen ist die 20? Die, die im Bild oben liegt.
  const [bpx, bpy] = qToPix(0, 0);
  let theta = bt, upBest = -Infinity;
  for (let k = 0; k < 10; k++) { const t = bt + 36 * k, ps = (t - 90) * Math.PI / 180, [x, y] = qToPix(0.7 * Math.cos(ps), 0.7 * Math.sin(ps)), up = -(y - bpy) / (Math.hypot(x - bpx, y - bpy) + 1e-9); if (up > upBest) { upBest = up; theta = t; } }
  const th = theta * Math.PI / 180, S = [170 * Math.cos(th), 170 * Math.sin(th), 0, 170 * Math.sin(th), -170 * Math.cos(th), 0, 0, 0, 1]; // 170·R(θ)·diag(1,−1)
  const P0 = m3mul(S, Q); let P2B = refineBoard(clsFine || cls, W, H, P0);
  // Feinjustierung nur übernehmen, wenn sie nah an der Grobschätzung bleibt
  { const B0 = m3inv(P0); let dmax = 0; for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6, [x, y] = hApply(B0, 150 * Math.cos(t), 150 * Math.sin(t)), [u, v] = hApply(P2B, x, y); dmax = Math.max(dmax, Math.hypot(u - 150 * Math.cos(t), v - 150 * Math.sin(t))); } if (!(dmax < 15)) P2B = P0; }
  const B2P = m3inv(P2B);
  return { ok: true, P2B, B2P, conf, inliers: bestIn.length / np.length, bull: [bpx, bpy] };
}

const CORE = { SEG, R, CAL_MM, scoreAt, fieldHit, homography, hApply, toGray, blur3, toYUV, diffMaskC, diffMask, open3, blobs, largestBlob, tipOf, camPose, detectBoard, classifyRG, photoComp, noiseLevel };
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

/* ---------- Ansage über den Lautsprecher ---------- */
let deVoice = null;
function pickVoice() { try { const v = speechSynthesis.getVoices(); deVoice = v.find(x => /^de(-|_)DE/i.test(x.lang) && /google|anna|helena|petra|markus|yannick/i.test(x.name)) || v.find(x => /^de/i.test(x.lang)) || null; } catch (e) {} }
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
function say(t) {
  if (!cfg.voice || !t) return;
  try { const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; if (deVoice) u.voice = deVoice; u.rate = 1.02; speechSynthesis.speak(u); } catch (e) {}
}
function hush() { try { speechSynthesis.cancel(); } catch (e) {} }
function hitWord(d) {
  if (!d || d.k === '0') return 'Daneben';
  if (d.l === 'Bull') return 'Bull';
  if (d.l === '25') return 'Fünfundzwanzig';
  const n = d.l.replace(/\D/g, '');
  return d.k === 't' ? 'Triple ' + n : d.k === 'd' ? 'Doppel ' + n : n;
}
function announceTurn() {
  if (!G || G.over) return;
  const p = G.players[G.cur], co = cfg.dbl && suggest(p.rem, 3);
  say(G.players.length > 1 ? `${p.name}, du bist dran. ${co ? 'Du brauchst' : 'Noch'} ${p.rem}.` : `${co ? 'Du brauchst' : 'Noch'} ${p.rem}.`);
}
function announceTurnEnd() {
  const p = G.players[G.cur];
  if (turn.win) return say(`Game shot! ${p.name} gewinnt${G.players.length > 1 ? ' das Leg' : ''}.`);
  if (turn.bust) return say(`Überworfen! ${G.players.length > 1 ? p.name + ' bleibt bei' : 'Bleibt bei'} ${turn.startRem}.`);
  const sc = turnScore(), rem = turn.startRem - sc;
  say(`${sc === 180 ? 'Hundertachtzig!' : sc === 0 ? 'Keine Punkte.' : sc + ' Punkte.'} Noch ${rem}.`);
}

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
  const wasDone = turn.done;
  if (editIdx >= 0 && editIdx < turn.darts.length) { turn.darts[editIdx] = { ...hit, src }; editIdx = -1; }
  else { if (turn.done) commitTurn(); turn.darts.push({ ...hit, src }); }
  evalTurn();
  if (turn.end >= 0) turn.darts.length = turn.end + 1; // nach Bust oder Check-out zählen weitere Darts nicht
  say(hitWord(hit));
  if (turn.done && (!wasDone || src !== 'cam')) announceTurnEnd();
  if (cam.on && editIdx < 0) padShow(false);
  if (turn.win) commitTurn(true); // Gewinner sofort zeigen
  render();
}
function commitTurn(silent) {
  if (!turn || !turn.darts.length && !turn.done) return;
  undoStack.push({ g: JSON.stringify(G), turn: JSON.stringify(turn) });
  if (undoStack.length > 60) undoStack.shift();
  const p = G.players[G.cur], sc = turnScore(), hadDarts = turn.darts.some(d => d.src === 'cam' || d.v > 0);
  evalTurn();
  const thrown = turn.win ? turn.darts.length : 3;
  p.pts += sc; p.darts += thrown; p.last = turn.bust ? 'Bust' : sc;
  if (turn.win) { p.legs++; p.rem = 0; G.over = { name: p.name, darts: turn.darts.map(d => d.l).join(' · ') }; }
  else { if (!turn.bust) p.rem = turn.startRem - sc; G.cur = (G.cur + 1) % G.players.length; }
  if (cam.on && hadDarts) cam.pendingPull = true; // Darts stecken noch – erst nach dem Ziehen wieder erkennen
  startTurn();
  if (!silent) announceTurn();
}
function nextLeg() {
  G.legStart = (G.legStart + 1) % G.players.length; G.cur = G.legStart; G.leg++; G.over = null;
  G.players.forEach(p => { p.rem = cfg.start; p.last = null; });
  startTurn(); render(); announceTurn();
}
function undo() {
  hush();
  if (G.over) G.over = null;
  if (turn.darts.length) { turn.darts.pop(); evalTurn(); editIdx = -1; render(); say('Zurück'); return; }
  const u = undoStack.pop(); if (!u) return;
  G = JSON.parse(u.g); turn = JSON.parse(u.turn); turn.darts.pop(); evalTurn(); editIdx = -1; render(); say('Zurück');
}

/* ---------- Grundgerüst: Start → Spiel ---------- */
root.innerHTML = `
<div class="as-start" id="asStartScr">
  <h2 class="as-h">Wer spielt?</h2>
  <div class="as-plist" id="asPlist"></div>
  <button type="button" class="as-addp" id="asAddP">＋ Spieler</button>
  <div class="as-modes" id="asModes"><button type="button" data-s="501">501</button><button type="button" data-s="301">301</button></div>
  <button type="button" class="as-snd" id="asSndStart"></button>
  <button type="button" class="as-go" id="asGo">▶&nbsp; Los geht’s</button>
  <button type="button" class="as-link" id="asGoNoCam">Ohne Kamera spielen (Punkte antippen)</button>
  <details class="as-opt"><summary>Einstellungen</summary><div class="as-optbox">
    <label class="as-chk"><input type="checkbox" id="asDbl"> Double Out (mit einem Doppel beenden)</label>
  </div></details>
  <p class="as-small">📷 Das Kamerabild bleibt auf deinem Gerät – nichts wird hochgeladen.</p>
</div>
<div class="as-game" id="asGameScr" hidden>
  <div class="as-top">
    <div class="as-cam" id="asCam" title="Kamerabild – antippen zum Vergrößern">
      <div class="as-view" id="asView"><video id="asVid" playsinline muted autoplay></video><canvas id="asOv"></canvas></div>
      <div class="as-zoombtns" id="asZoomBtns" hidden><button type="button" data-z="in" aria-label="Bild vergrößern">+</button><button type="button" data-z="out" aria-label="Bild verkleinern">−</button><button type="button" data-z="fit" aria-label="Ganzes Bild zeigen">⤢</button></div>
    </div>
    <div class="as-topbtns"><button type="button" class="as-realign" id="asRealign">🎯 Kamera neu ausrichten</button><button type="button" class="as-snd" id="asSnd" aria-label="Ton an oder aus"></button><button type="button" class="as-ico" id="asGear" aria-label="Einstellungen">⚙</button></div>
  </div>
  <div class="as-now" id="asNow"></div>
  <div class="as-darts" id="asDarts"></div>
  <div class="as-tsum" id="asTsum"></div>
  <div class="as-status" id="asStatus" aria-live="polite"></div>
  <div class="as-actions">
    <button type="button" id="asUndo" aria-label="Letzten Wurf zurücknehmen">↶</button>
    <button type="button" id="asPadBtn">Eintippen</button>
    <button type="button" class="as-next" id="asNext">Weiter ➜</button>
  </div>
  <div class="as-pad" id="asPad" hidden>
    <p class="as-padhint" id="asPadHint"></p>
    <div class="as-mult"><button type="button" data-m="2">Doppel</button><button type="button" data-m="3">Triple</button></div>
    <div class="as-nums">${Array.from({ length: 20 }, (_, i) => `<button type="button" data-n="${i + 1}">${i + 1}</button>`).join('')}<button type="button" data-n="25">25</button><button type="button" data-n="50" class="bull">Bull</button><button type="button" data-n="0" class="miss">Daneben</button></div>
  </div>
  <div class="as-others" id="asPlayers"></div>
  <div class="as-sheet" id="asSheet" hidden>
    <button type="button" id="asCal">🎯 Kamera neu ausrichten</button>
    <button type="button" id="asCamToggle">📷 Kamera an</button>
    <button type="button" id="asHome">🏠 Neues Spiel</button>
    <details class="as-opt"><summary>Profi-Einstellungen</summary><div class="as-optbox">
      <label class="as-sens">Empfindlichkeit <input type="range" id="asSens" min="10" max="50" step="1"></label>
      <label class="as-chk"><input type="checkbox" id="asDebug"> Erkennung im Bild zeigen</label>
      <button type="button" id="asRef">↺ Bild neu übernehmen</button>
      <button type="button" id="asFlip">🔄 Kamera wechseln</button>
      <button type="button" id="asDiag">📸 Bilder für Support speichern</button>
    </div></details>
  </div>
  <div class="as-calhelp" id="asCalHelp" hidden>
    <p id="asCalMsg"></p>
    <label class="as-czoom" id="asCZoomRow" hidden><span>🔭 Zoom</span><input type="range" id="asCZoom"></label>
    <div class="as-calbtns"><button type="button" id="asCalCancel">Abbrechen</button><button type="button" class="btn-r" id="asCalDone" disabled>✓ Passt</button></div>
    <button type="button" class="as-link" id="asFixBtn">Stimmt was nicht?</button>
    <div class="as-calrow" id="asFix" hidden><button type="button" id="asRotL" aria-label="Zahlen nach links drehen">◀ Zahlen</button><button type="button" id="asRotR" aria-label="Zahlen nach rechts drehen">Zahlen ▶</button><button type="button" id="asMode">✋ Selbst setzen</button></div>
  </div>
</div>`;

const els = { status: $('#asStatus'), vid: $('#asVid'), ov: $('#asOv'), cam: $('#asCam'), calHelp: $('#asCalHelp'), darts: $('#asDarts'), tsum: $('#asTsum'), now: $('#asNow'), players: $('#asPlayers'), pad: $('#asPad'), sheet: $('#asSheet') };
$('#asDbl').checked = cfg.dbl; $('#asSens').value = cfg.sens; $('#asDebug').checked = cfg.debug;

/* Startbildschirm */
function renderStart() {
  $('#asPlist').innerHTML = cfg.names.map((n, i) => `<div class="as-prow"><span class="as-pnum">${i + 1}</span><input value="${esc(n)}" data-i="${i}" aria-label="Name Spieler ${i + 1}" autocomplete="off" enterkeyhint="done">${cfg.names.length > 1 ? `<button type="button" data-del="${i}" aria-label="Spieler entfernen">✕</button>` : ''}</div>`).join('');
  $('#asAddP').hidden = cfg.names.length >= 4;
  root.querySelectorAll('#asModes button').forEach(b => b.classList.toggle('on', +b.dataset.s === cfg.start));
}
$('#asPlist').addEventListener('input', e => { const i = e.target.dataset.i; if (i !== undefined) { cfg.names[+i] = e.target.value; save(); } });
$('#asPlist').addEventListener('click', e => { const d = e.target.closest('[data-del]'); if (d) { cfg.names.splice(+d.dataset.del, 1); save(); renderStart(); } });
$('#asAddP').onclick = () => { cfg.names.push('Spieler ' + (cfg.names.length + 1)); save(); renderStart(); const ins = root.querySelectorAll('#asPlist input'); const last = ins[ins.length - 1]; last.focus(); last.select(); };
$('#asModes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cfg.start = +b.dataset.s; save(); renderStart(); } });
$('#asDbl').onchange = e => { cfg.dbl = e.target.checked; save(); };
function beginGame(withCam) {
  cfg.names = cfg.names.map((n, i) => n.trim() || 'Spieler ' + (i + 1)); save();
  newGame(); $('#asStartScr').hidden = true; $('#asGameScr').hidden = false; root.classList.add('playing');
  padShow(!withCam); render();
  hush(); say('Los geht’s!'); // erster Ton direkt nach dem Tippen – schaltet die Ansage auf dem Handy frei
  root.scrollIntoView({ block: 'start' });
  if (withCam) startCam(); else announceTurn();
}
$('#asGo').onclick = () => beginGame(true);
$('#asGoNoCam').onclick = () => beginGame(false);

/* Spielbildschirm */
function padShow(on) { els.pad.hidden = !on; $('#asPadBtn').classList.toggle('on', on); if (!on) editIdx = -1; }
function render() {
  if (!G) return;
  const p = G.players[G.cur], rem = evalTurnRem();
  // ohne Kamera ist das Zahlenfeld immer offen, beim Sieg nie
  if (G.over) els.pad.hidden = true; else if (!cam.on && !cam.calib) { els.pad.hidden = false; $('#asPadBtn').classList.add('on'); }
  if (G.over) {
    els.now.innerHTML = `<div class="as-win">🏆<b>${esc(G.over.name)}</b><span>hat gewonnen!</span><small>${esc(G.over.darts)}</small><button type="button" class="as-go" id="asLeg">Nochmal ➜</button></div>`;
    $('#asLeg').onclick = nextLeg;
    els.darts.innerHTML = ''; els.tsum.textContent = '';
  } else {
    const sg = !turn.done && cfg.dbl ? suggest(rem, 3 - turn.darts.length) : null;
    els.now.innerHTML = `${G.players.length > 1 ? `<div class="as-nowname">${esc(p.name)}</div>` : ''}<div class="as-nowrem">${rem}</div>${sg ? `<div class="as-co">${sg.map(d => `<span class="${d.k === 'd' ? 'dbl' : d.k === 't' ? 'tr' : ''}">${d.l}</span>`).join('')}</div>` : '<div class="as-co"></div>'}`;
    els.darts.innerHTML = [0, 1, 2].map(i => { const d = turn.darts[i]; return `<button type="button" class="as-dart${d ? ' ' + (d.k === 'd' ? 'dbl' : d.k === 't' ? 'tr' : d.k === '0' ? 'miss' : '') : ' empty'}${editIdx === i ? ' edit' : ''}" data-i="${i}">${d ? esc(d.l === 'Miss' ? '✗' : d.l) : ''}</button>`; }).join('');
    els.tsum.innerHTML = turn.bust ? '<b class="as-bust">Überworfen!</b>' : turn.win ? '<b class="as-ok">Check-out! 🎯</b>' : turn.darts.length ? `<b>${turnScore()}</b> Punkte` : '';
  }
  els.players.innerHTML = G.players.length > 1 ? G.players.map((q, i) => `<div class="as-pl${i === G.cur && !G.over ? ' on' : ''}"><span>${esc(q.name)}</span><b>${i === G.cur && !G.over ? rem : q.rem}</b><small>${q.darts ? 'Ø ' + (q.pts / q.darts * 3).toFixed(1) : ''}${q.legs ? ' · 🏆' + q.legs : ''}</small></div>`).join('') : '';
  $('#asPadHint').textContent = editIdx >= 0 ? `Dart ${editIdx + 1} ändern – was hast du getroffen?` : 'Was hast du getroffen?';
  $('#asCamToggle').textContent = cam.on ? '📷 Kamera aus' : '📷 Kamera an';
  $('#asRealign').textContent = cam.on ? '🎯 Kamera neu ausrichten' : '📷 Kamera einschalten';
  drawOverlay();
}
function evalTurnRem() { const r = evalTurn(); return turn.bust ? turn.startRem : Math.max(0, r); }

els.darts.addEventListener('click', e => { const b = e.target.closest('.as-dart'); if (!b) return; const i = +b.dataset.i; if (i < turn.darts.length) { editIdx = editIdx === i ? -1 : i; padShow(editIdx >= 0 || !cam.on); } else { editIdx = -1; padShow(true); } render(); });
let padM = 1;
els.pad.addEventListener('click', e => {
  const m = e.target.closest('[data-m]'), n = e.target.closest('[data-n]');
  if (m) { padM = padM === +m.dataset.m ? 1 : +m.dataset.m; root.querySelectorAll('.as-mult button').forEach(b => b.classList.toggle('on', +b.dataset.m === padM)); return; }
  if (!n) return; const v = +n.dataset.n;
  const hit = v === 0 ? fieldHit(0, 0) : v === 50 ? fieldHit(25, 2) : v === 25 ? fieldHit(25, padM === 2 ? 2 : 1) : fieldHit(v, padM);
  padM = 1; root.querySelectorAll('.as-mult button').forEach(b => b.classList.remove('on'));
  addDart(hit, 'tap');
  if (!cam.on && !G.over) padShow(true);
});
$('#asPadBtn').onclick = () => { editIdx = -1; padShow(els.pad.hidden); render(); };
$('#asUndo').onclick = undo;
$('#asNext').onclick = () => { if (G.over) return nextLeg(); if (!turn.done) { while (!turn.done) { turn.darts.push({ ...fieldHit(0, 0), src: 'tap' }); evalTurn(); } announceTurnEnd(); } commitTurn(); render(); };
function sndLabel() { for (const b of [$('#asSnd'), $('#asSndStart')]) { b.innerHTML = cfg.voice ? '🔊 Ton an' : '🔇 Ton aus'; b.classList.toggle('off', !cfg.voice); } }
function sndToggle() { cfg.voice = !cfg.voice; save(); hush(); if (cfg.voice) say('Ton an'); sndLabel(); }
$('#asSnd').onclick = sndToggle; $('#asSndStart').onclick = sndToggle; sndLabel();
$('#asGear').onclick = () => { els.sheet.hidden = !els.sheet.hidden; };
$('#asHome').onclick = () => { hush(); stopCam(); els.sheet.hidden = true; $('#asGameScr').hidden = true; $('#asStartScr').hidden = false; root.classList.remove('playing'); G = null; renderStart(); };
$('#asCamToggle').onclick = () => { els.sheet.hidden = true; if (cam.on) { stopCam(); padShow(true); setStatus('Kamera aus – Punkte eintippen.'); render(); } else startCam(); };
$('#asSens').oninput = e => { cfg.sens = +e.target.value; save(); };
$('#asDebug').onchange = e => { cfg.debug = e.target.checked; save(); drawOverlay(); };
$('#asFixBtn').onclick = () => { const f = $('#asFix'); f.hidden = !f.hidden; calHint(); };
// Kamerabild antippen → groß/klein (außer beim Einrichten)
els.cam.addEventListener('click', e => { if (cam.calib || !cam.on || e.target.closest('button')) return; els.cam.classList.toggle('big'); setTimeout(drawOverlay, 60); });
document.addEventListener('keydown', e => { if (!G || e.target.closest('input,select,textarea')) return; if (e.key === 'Backspace') { e.preventDefault(); undo(); } if (e.key === 'Enter') $('#asNext').click(); });

/* ================= Kamera & Erkennung ================= */
const cam = { on: false, stream: null, track: null, facing: 'environment', W: 0, H: 0, ctx: null, H2B: null, B2H: null, roi: null, roiN: 0,
  tmp: null, prev: null, ref: null, cleanRef: null, pendingPull: false, handSeen: false, mask: null, mtmp: null,
  state: 'idle', stable: 0, maxMotion: 0, last: 0, lastMask: null, lastTip: null,
  // Einrichten
  calib: false, mode: 'auto', pts: null, placed: 0, next: 0, rotK: 0, det: null, detLast: 0, detFail: 0, detOk: 0, drag: -1,
  view: { s: 1, tx: 0, ty: 0 }, ptrs: new Map(), gest: null, loopId: 0 };

function setStatus(t, cls) { els.status.textContent = t; els.status.className = 'as-status' + (cls ? ' ' + cls : ''); }
const vidA = () => (els.vid.videoWidth || 16) / (els.vid.videoHeight || 9);
const calKey = () => els.vid.videoWidth > els.vid.videoHeight ? 'l' : 'p';
const inView = pts => Array.isArray(pts) && pts.length === 4 && pts.every(p => p[0] > 0.01 && p[0] < 0.99 && p[1] > 0.01 && p[1] < 0.99);

async function startCam(fresh) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setStatus('Dein Browser erlaubt hier keinen Kamerazugriff. Öffne die Seite in Chrome oder Safari (https).', 'warn'); return; }
  try {
    stopCam(true);
    cam.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: cam.facing }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  } catch (e) { camHelp(e); padShow(true); render(); announceTurn(); return; }
  els.vid.srcObject = cam.stream; await els.vid.play().catch(() => {});
  await new Promise(r => els.vid.videoWidth ? r() : els.vid.addEventListener('loadedmetadata', r, { once: true }));
  const vw = els.vid.videoWidth, vh = els.vid.videoHeight;
  els.cam.style.aspectRatio = vw + ' / ' + vh; els.cam.style.setProperty('--ar', vw / vh);
  cam.on = true; els.cam.classList.add('live'); padShow(false);
  try { cam.wake = await navigator.wakeLock.request('screen'); } catch (e) {}
  // Kamera-Zoom (wenn das Handy ihn anbietet) – damit die Scheibe auch aus der Entfernung groß im Bild ist
  cam.track = cam.stream.getVideoTracks()[0];
  const caps = cam.track && cam.track.getCapabilities ? cam.track.getCapabilities() : {};
  const zr = $('#asCZoomRow'), zi = $('#asCZoom');
  if (caps.zoom && caps.zoom.max > caps.zoom.min) {
    zi.min = caps.zoom.min; zi.max = caps.zoom.max; zi.step = caps.zoom.step || 0.1;
    const z = Math.min(caps.zoom.max, Math.max(caps.zoom.min, cfg.zoom || (cam.track.getSettings().zoom || caps.zoom.min)));
    zi.value = z; setZoom(z); zr.hidden = false;
  } else zr.hidden = true;
  const saved = cfg.cal && inView(cfg.cal[calKey()]) ? cfg.cal[calKey()] : null;
  cam.pts = saved ? saved.map(p => p.slice()) : null;
  startCalib(fresh);
  const id = ++cam.loopId; loop(id);
}
function setZoom(z) { try { cam.track.applyConstraints({ advanced: [{ zoom: +z }] }); cfg.zoom = +z; save(); } catch (e) {} cam.det = null; cam.detFail = 0; }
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
function stopCam(quiet) {
  if (cam.stream) cam.stream.getTracks().forEach(t => t.stop());
  cam.stream = null; cam.track = null; cam.on = false; cam.loopId++; els.cam.classList.remove('live', 'big');
  if (cam.calib) endCalib();
  try { cam.wake && cam.wake.release(); } catch (e) {} cam.wake = null; drawOverlay();
}

/* ---------- Einrichten: automatisch erkennen, notfalls selbst setzen ---------- */
const CAL_NAME = ['oben über der 20', 'rechts bei der 6', 'unten bei der 3', 'links bei der 11'];
function startCalib(fresh) {
  if (fresh) { cam.pts = null; resetRefs(); }
  cam.calib = true; cam.mode = 'auto'; cam.drag = -1; cam.det = null; cam.detFail = 0; cam.detOk = 0; cam.rotK = 0; cam.next = 0;
  cam.placed = cam.pts ? 4 : 0;
  els.calHelp.hidden = false; $('#asFix').hidden = true; els.sheet.hidden = true; $('#asZoomBtns').hidden = false;
  els.cam.classList.remove('big'); els.cam.classList.add('calib'); root.classList.add('fs'); document.documentElement.classList.add('as-noscroll');
  setView(1, 0, 0); calHint(); setTimeout(drawOverlay, 50);
}
function endCalib() {
  cam.calib = false; cam.drag = -1; cam.gest = null; cam.ptrs.clear();
  els.calHelp.hidden = true; $('#asZoomBtns').hidden = true;
  els.cam.classList.remove('calib'); root.classList.remove('fs'); document.documentElement.classList.remove('as-noscroll');
  setView(1, 0, 0); setTimeout(drawOverlay, 50);
}
function calHint() {
  requestAnimationFrame(() => { const hh = els.calHelp.offsetHeight; if (hh && hh !== cam.calh) { cam.calh = hh; root.style.setProperty('--calh', hh + 'px'); setTimeout(() => setView(cam.view.s, cam.view.tx, cam.view.ty), 30); } });
  const m = $('#asCalMsg'), ready = cam.placed >= 4; $('#asCalDone').disabled = !ready;
  $('#asMode').textContent = cam.mode === 'auto' ? '✋ Selbst setzen' : '🔍 Automatisch';
  $('#asRotL').disabled = $('#asRotR').disabled = !ready;
  if (cam.mode === 'auto') {
    if (cam.detOk && ready) m.innerHTML = '<span class="as-big">✓ Scheibe gefunden!</span>Tippe auf <b>Passt</b>.';
    else if (ready) m.innerHTML = '<span class="as-big">Passt das noch?</span>Liegen die grünen Ringe auf der Scheibe? Dann <b>Passt</b>.';
    else if (cam.detFail > 8) m.innerHTML = '<span class="as-big">Scheibe nicht gefunden</span>' + ($('#asCZoomRow').hidden ? 'Geh mit dem Handy näher ran' : 'Zoom näher ran') + ' – die ganze Scheibe muss zu sehen sein.';
    else m.innerHTML = '<span class="as-big">Suche die Scheibe …</span>Halte das Handy so, dass die ganze Scheibe zu sehen ist.';
  } else {
    m.innerHTML = ready ? '<span class="as-big">Fertig gesetzt</span>Mit zwei Fingern zoomen und gelbe Punkte schieben, bis die Ringe passen.'
      : `<span class="as-big">Punkt ${cam.next + 1} von 4</span>Tippe auf den äußeren Rand ${CAL_NAME[cam.next]}.`;
  }
  if (!ready && cam.detFail > 8) $('#asFix').hidden = false;
}
// Punkte um k Felder (18°) drehen – für den Fall, dass die 20 falsch zugeordnet ist
function rotatePts(pts, k) {
  if (!k) return pts;
  const Hm = homography(CAL_MM, pts); if (!Hm) return pts;
  const t = -k * 18 * Math.PI / 180;
  return CAL_MM.map(([x, y]) => hApply(Hm, x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)));
}
let detCanvas = null;
function runDetect() {
  const vw = els.vid.videoWidth, vh = els.vid.videoHeight; if (!vw) return;
  const sc = Math.min(1, 640 / Math.max(vw, vh)), W = Math.round(vw * sc), H = Math.round(vh * sc);
  if (!detCanvas) detCanvas = document.createElement('canvas');
  if (detCanvas.width !== W || detCanvas.height !== H) { detCanvas.width = W; detCanvas.height = H; }
  const c = detCanvas.getContext('2d', { willReadFrequently: true }); c.drawImage(els.vid, 0, 0, W, H);
  let r; try { r = detectBoard(c.getImageData(0, 0, W, H).data, W, H); } catch (e) { r = { ok: false }; }
  if (!r.ok) { cam.detFail++; calHint(); return; }
  let pts = CAL_MM.map(([x, y]) => { const [px, py] = hApply(r.B2P, x, y); return [px / W, py / H]; });
  if (!inView(pts)) { cam.detFail++; calHint(); return; }
  pts = rotatePts(pts, cam.rotK);
  // ruhig halten: kleine Sprünge glätten
  if (cam.det && cam.pts && pts.every((p, i) => Math.hypot(p[0] - cam.pts[i][0], p[1] - cam.pts[i][1]) < 0.02)) pts = pts.map((p, i) => [(p[0] + cam.pts[i][0]) / 2, (p[1] + cam.pts[i][1]) / 2]);
  cam.det = r; cam.pts = pts; cam.placed = 4; cam.detOk++; cam.detFail = 0; calHint();
}

/* ---------- Bild-Zoom (zwei Finger / + −) ---------- */
function setView(s, tx, ty) {
  const w = els.cam.clientWidth, h = els.cam.clientHeight;
  s = Math.min(8, Math.max(1, s));
  tx = Math.min(0, Math.max(w - s * w, tx)); ty = Math.min(0, Math.max(h - s * h, ty));
  cam.view = { s, tx, ty };
  $('#asView').style.transform = s === 1 ? '' : `translate(${tx}px,${ty}px) scale(${s})`;
  drawOverlay();
}
function zoomAt(f, cx, cy) { const v = cam.view, s = Math.min(8, Math.max(1, v.s * f)); setView(s, cx - (cx - v.tx) * s / v.s, cy - (cy - v.ty) * s / v.s); }
$('#asZoomBtns').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const w = els.cam.clientWidth, h = els.cam.clientHeight;
  if (b.dataset.z === 'fit') setView(1, 0, 0); else zoomAt(b.dataset.z === 'in' ? 1.7 : 1 / 1.7, w / 2, h / 2);
});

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
function resetRefs() { cam.bigN = 0; cam.ref = null; cam.cleanRef = null; cam.prev = null; cam.state = 'idle'; cam.stable = 0; cam.pendingPull = false; cam.handSeen = false; }
const pxToU = (x, y) => [cam.box.u0 + (x + 0.5) / cam.W * (cam.box.u1 - cam.box.u0), cam.box.v0 + (y + 0.5) / cam.H * (cam.box.v1 - cam.box.v0)];
const pxToMm = (x, y) => hApply(cam.H2B, ...pxToU(x, y));
// erwartete Bildrichtung Spitze → Flight eines steckenden Darts an Pixel (x, y)
const dirAt = (x, y) => {
  if (!cam.pose) return null;
  const [bx, by] = pxToMm(x, y), p0 = cam.pose.project(bx, by, 0), p1 = cam.pose.project(bx, by, 40);
  const dx = (p1[0] - p0[0]) / (cam.box.u1 - cam.box.u0) * cam.W, dy = (p1[1] - p0[1]) / (cam.box.v1 - cam.box.v0) * cam.H, l = Math.hypot(dx, dy);
  return l > 1e-6 && isFinite(l) ? [dx / l, dy / l] : null;
};

function grab() {
  const b = cam.box;
  cam.ctx.drawImage(els.vid, b.sx, b.sy, b.sw, b.sh, 0, 0, cam.W, cam.H);
  return toYUV(cam.ctx.getImageData(0, 0, cam.W, cam.H).data, cam.W, cam.H, cam.tmp);
}
function loop(id) {
  if (!cam.on || id !== cam.loopId) return; // nur eine Auswertung gleichzeitig
  const now = performance.now();
  if (!cam.calib && now - cam.last > 110 && cam.H2B && els.vid.readyState >= 2) { cam.last = now; try { step(grab()); } catch (e) { console.warn(e); } }
  if (cam.calib && cam.mode === 'auto' && cam.drag < 0 && !cam.gest && now - cam.detLast > 450 && els.vid.readyState >= 2) { cam.detLast = now; runDetect(); }
  if (cam.calib || cfg.debug) drawOverlay();
  requestAnimationFrame(() => loop(id));
}
// Schwelle: Einstellung oder – bei rauschender Kamera – höher
const camThr = () => Math.min(60, Math.max(cfg.sens, Math.round((cam.noise || 0) * 1.6 + 5)));
function step(cur) {
  const N = cam.roiN, now = performance.now();
  cam.lastCur = cur;
  if (!cam.ref) { cam.ref = cur; cam.cleanRef = cur; cam.prev = cur; cam.noise = 0; cam.bigN = 0; setStatus(turnHint()); return; }
  const thr = camThr();
  const motion = diffMaskC(cur, cam.prev, cam.roi, thr, cam.mtmp);
  const mStart = Math.max(10, N * 0.0005), mStable = Math.max(5, N * 0.00025);
  if (cam.state === 'idle') {
    if (motion > mStart) { cam.state = 'moving'; cam.stable = 0; cam.maxMotion = motion; setStatus('Bewegung …'); }
    else {
      // in Ruhe: Rauschpegel nachführen
      const nl = noiseLevel(cur, cam.prev, cam.roi); cam.noise = cam.noise ? cam.noise * 0.85 + nl * 0.15 : nl;
      // nach einer großen Änderung ohne Bewegung noch einmal prüfen (verhindert Festhängen)
      if (cam.bigN && now - cam.bigT > 1500) { cam.prev = cur; evaluate(cur, thr); return; }
    }
    cam.prev = cur; return;
  }
  cam.prev = cur;
  cam.maxMotion = Math.max(cam.maxMotion, motion);
  if (motion > mStable) { cam.stable = 0; return; }
  if (++cam.stable < 3) return;
  cam.state = 'idle';
  if (cam.maxMotion > N * 0.06) cam.handSeen = true;
  evaluate(cur, thr);
}
// Bild ist ruhig → mit dem Bild vor dem Wurf vergleichen
function evaluate(cur, thr) {
  const N = cam.roiN;
  const minA = Math.max(12, N * 0.0003), maxA = N * 0.06;
  const cnt = diffMaskC(cur, cam.ref, cam.roi, thr, cam.mask); open3(cam.mask, cam.W, cam.H, cam.mtmp);
  cam.lastMask = cam.mask.slice();
  const onBoard = turn.darts.some(d => d.src === 'cam') || cam.pendingPull;
  // Darts gezogen? Hand war im Bild und die Scheibe sieht wieder aus wie vor der Aufnahme
  if (cam.handSeen && onBoard) {
    const back = diffMaskC(cur, cam.cleanRef, cam.roi, thr, cam.mtmp);
    if (back < Math.max(20, N * 0.0012)) {
      cam.ref = cur; cam.cleanRef = cur; cam.handSeen = false; cam.pendingPull = false; cam.bigN = 0;
      if (turn.darts.length) { if (!turn.done) { while (!turn.done) { turn.darts.push({ ...fieldHit(0, 0), src: 'cam' }); evalTurn(); } announceTurnEnd(); } commitTurn(); cam.pendingPull = false; }
      render(); setStatus('Darts gezogen – ' + turnHint(), 'ok'); return;
    }
  }
  if (cnt > maxA) {
    // große Änderung: Licht, Person im Bild, Kamera bewegt. Ohne steckende Darts sofort neues Bild übernehmen,
    // sonst nach dem zweiten Mal – damit nichts festhängt.
    cam.bigN = (cam.bigN || 0) + 1; cam.bigT = performance.now();
    if (!onBoard || cam.bigN >= 3) {
      cam.ref = cur; cam.handSeen = false; cam.bigN = 0;
      if (!turn.darts.length && !cam.pendingPull) cam.cleanRef = cur;
      setStatus(onBoard ? 'Bild hat sich stark verändert – wenn die Darts gezogen sind, tippe „Weiter“.' : turnHint(), onBoard ? 'warn' : '');
      return;
    }
    setStatus(turn.done || cam.pendingPull ? 'Darts ziehen …' : 'Jemand im Bild? Kurz warten …'); return;
  }
  cam.bigN = 0;
  if (cam.pendingPull) { setStatus(G.over ? 'Leg vorbei – Darts ziehen, dann „Nochmal“.' : 'Darts ziehen …'); return; }
  if (cnt < minA) { cam.ref = cur; cam.handSeen = false; if (!turn.darts.length) cam.cleanRef = cur; setStatus(turnHint()); return; }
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
/* Overlay: Ringe, Zahlen, Punkte, erkannte Darts */
function drawOverlay() {
  const cv = els.ov, ctx = cv.getContext('2d'), w = els.cam.clientWidth, h = els.cam.clientHeight, dpr = window.devicePixelRatio || 1;
  const vs = cam.view.s, q = dpr * Math.min(vs, 3), bw = Math.round(w * q), bh = Math.round(h * q);
  if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
  ctx.setTransform(q, 0, 0, q, 0, 0); ctx.clearRect(0, 0, w, h);
  if (!cam.on) return;
  const vw = els.vid.videoWidth || 16, vh = els.vid.videoHeight || 9, a = vw / vh, lw = 1 / vs;
  if (cam.calib) cam.B2H = cam.placed >= 4 && cam.pts ? homography(CAL_MM, cam.pts.map(([x, y]) => [x * a, y])) : null;
  const B = cam.B2H;
  if (B) {
    const P = (mx, my) => { const [u, v] = hApply(B, mx, my); return [u / a * w, v * h]; };
    if (cfg.debug && cam.lastMask && !cam.calib && cam.box) {
      const m = cam.lastMask, c = document.createElement('canvas'); c.width = cam.W; c.height = cam.H;
      const cx = c.getContext('2d'), id = cx.createImageData(cam.W, cam.H);
      for (let i = 0; i < m.length; i++) if (m[i]) { id.data[i * 4] = 255; id.data[i * 4 + 3] = 170; } else if (cam.roi && !cam.roi[i]) id.data[i * 4 + 3] = 90;
      cx.putImageData(id, 0, 0); const bx = cam.box; ctx.drawImage(c, bx.u0 / a * w, bx.v0 * h, (bx.u1 - bx.u0) / a * w, (bx.v1 - bx.v0) * h);
    }
    ctx.lineWidth = 1.5 * lw; ctx.strokeStyle = cam.calib ? 'rgba(43,214,123,.95)' : 'rgba(43,214,123,.5)';
    for (const r of [R.do, R.di, R.to, R.ti, R.bo, R.bi]) { ctx.beginPath(); for (let k = 0; k <= 120; k++) { const t = k / 120 * 2 * Math.PI, [x, y] = P(r * Math.cos(t), r * Math.sin(t)); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    for (let i = 0; i < 20; i++) { const t = (90 - i * 18 - 9) * Math.PI / 180, [x1, y1] = P(R.bo * Math.cos(t), R.bo * Math.sin(t)), [x2, y2] = P(R.do * Math.cos(t), R.do * Math.sin(t)); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    if (cam.calib) {
      // Zahlen zum Vergleichen mit der echten Scheibe
      ctx.font = `bold ${15 * lw}px Oswald,Barlow,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      SEG.forEach((n, i) => { const t = (90 - i * 18) * Math.PI / 180, [x, y] = P(192 * Math.cos(t), 192 * Math.sin(t)); ctx.lineWidth = 4 * lw; ctx.strokeStyle = '#000'; ctx.strokeText(n, x, y); ctx.fillStyle = n === 20 ? '#ffc83d' : '#fff'; ctx.fillText(n, x, y); });
      ctx.textBaseline = 'alphabetic';
    } else if (turn) {
      turn.darts.forEach((d, i) => { if (d.x === null || d.x === undefined) return; const [x, y] = P(d.x, d.y); ctx.fillStyle = '#ffc83d'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'bold 13px Barlow,sans-serif'; ctx.textAlign = 'left'; ctx.fillText(`${i + 1}: ${d.l}`, x + 9, y - 6); });
    }
  }
  // Anfasser (4 Punkte) beim Einrichten
  if (cam.calib && cam.pts) {
    const n = Math.min(4, cam.placed);
    for (let i = 0; i < n; i++) {
      const px = cam.pts[i][0] * w, py = cam.pts[i][1] * h, r0 = 13 * lw;
      ctx.lineWidth = 3 * lw; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.arc(px, py, r0, 0, 7); ctx.stroke();
      ctx.lineWidth = 2 * lw; ctx.strokeStyle = i === cam.drag ? '#fff' : '#ffc83d'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px - 4 * lw, py); ctx.lineTo(px + 4 * lw, py); ctx.moveTo(px, py - 4 * lw); ctx.lineTo(px, py + 4 * lw); ctx.stroke();
    }
  }
}

/* ---------- Gesten beim Einrichten: Tippen, Punkt ziehen, zwei Finger zoomen, ein Finger verschieben ---------- */
const ovPos = (cx, cy) => { const r = els.ov.getBoundingClientRect(); return [(cx - r.left) / r.width, (cy - r.top) / r.height]; };
const camXY = e => { const r = els.cam.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
els.cam.addEventListener('pointerdown', e => {
  if (!cam.calib || e.target.closest('.as-zoombtns')) return;
  cam.ptrs.set(e.pointerId, camXY(e)); try { els.cam.setPointerCapture(e.pointerId); } catch (err) {} e.preventDefault();
  if (cam.ptrs.size === 2) { // Pinch
    const [p1, p2] = [...cam.ptrs.values()];
    cam.drag = -1; cam.gest = { type: 'pinch', d0: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), m0: [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], v0: { ...cam.view } };
    return;
  }
  if (cam.ptrs.size > 2) return;
  const [nx, ny] = ovPos(e.clientX, e.clientY), r = els.ov.getBoundingClientRect();
  let best = -1, bd = 1e9;
  if (cam.pts) for (let i = 0; i < Math.min(4, cam.placed); i++) { const d = Math.hypot((cam.pts[i][0] - nx) * r.width, (cam.pts[i][1] - ny) * r.height); if (d < bd) { bd = d; best = i; } }
  if (best >= 0 && bd < 36) { cam.drag = best; cam.gest = { type: 'drag', n0: [nx, ny], p0: cam.pts[best].slice() }; }
  else cam.gest = { type: 'pan', c0: camXY(e), v0: { ...cam.view }, moved: false, n: [nx, ny] };
});
els.cam.addEventListener('pointermove', e => {
  if (!cam.calib || !cam.ptrs.has(e.pointerId)) return;
  cam.ptrs.set(e.pointerId, camXY(e)); const g = cam.gest; if (!g) return; e.preventDefault();
  if (g.type === 'pinch' && cam.ptrs.size >= 2) {
    const [p1, p2] = [...cam.ptrs.values()], d = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), m = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
    const s = Math.min(8, Math.max(1, g.v0.s * d / g.d0)), c0 = [(g.m0[0] - g.v0.tx) / g.v0.s, (g.m0[1] - g.v0.ty) / g.v0.s];
    setView(s, m[0] - s * c0[0], m[1] - s * c0[1]);
  } else if (g.type === 'drag') {
    const [nx, ny] = ovPos(e.clientX, e.clientY);
    cam.pts[cam.drag] = [Math.min(0.995, Math.max(0.005, g.p0[0] + nx - g.n0[0])), Math.min(0.995, Math.max(0.005, g.p0[1] + ny - g.n0[1]))];
    if (cam.mode === 'auto') { cam.mode = 'manual'; calHint(); }
  } else if (g.type === 'pan') {
    const [x, y] = camXY(e); if (Math.hypot(x - g.c0[0], y - g.c0[1]) > 8) g.moved = true;
    if (g.moved && cam.view.s > 1) setView(cam.view.s, g.v0.tx + x - g.c0[0], g.v0.ty + y - g.c0[1]);
  }
});
const ptrEnd = e => {
  if (!cam.ptrs.has(e.pointerId)) return; cam.ptrs.delete(e.pointerId);
  const g = cam.gest;
  if (g && g.type === 'pan' && !g.moved && cam.ptrs.size === 0 && cam.mode === 'manual' && cam.placed < 4) { // Tippen setzt den nächsten Punkt
    if (!cam.pts) cam.pts = [[0, 0], [0, 0], [0, 0], [0, 0]];
    cam.pts[cam.next] = g.n; cam.next++; cam.placed++; if (navigator.vibrate) navigator.vibrate(15);
  }
  if (cam.ptrs.size === 0) { cam.gest = null; cam.drag = -1; calHint(); }
  else if (g && g.type === 'pinch') cam.gest = null; // nach Pinch erst wieder mit neuem Finger
  drawOverlay();
};
els.cam.addEventListener('pointerup', ptrEnd);
els.cam.addEventListener('pointercancel', ptrEnd);

$('#asCal').onclick = () => realign();
function realign() { els.sheet.hidden = true; hush(); if (!cam.on) { startCam(true); return; } startCalib(true); }
$('#asRealign').onclick = realign;
$('#asCZoom').oninput = e => setZoom(e.target.value);
$('#asRotL').onclick = () => { cam.rotK = (cam.rotK + 1) % 20; cam.pts = rotatePts(cam.pts, 1); calHint(); drawOverlay(); };
$('#asRotR').onclick = () => { cam.rotK = (cam.rotK + 19) % 20; cam.pts = rotatePts(cam.pts, -1); calHint(); drawOverlay(); };
$('#asMode').onclick = () => {
  if (cam.mode === 'auto') { cam.mode = 'manual'; cam.placed = 0; cam.next = 0; }
  else { cam.mode = 'auto'; cam.det = null; cam.detFail = 0; cam.detOk = 0; }
  calHint(); drawOverlay();
};
$('#asCalCancel').onclick = () => {
  const sv = cfg.cal && inView(cfg.cal[calKey()]) ? cfg.cal[calKey()] : null;
  if (sv) { cam.pts = sv.map(p => p.slice()); endCalib(); applyCal(); setStatus(''); }
  else { endCalib(); stopCam(); padShow(true); setStatus('Ohne Kamera – tippe ein, was du getroffen hast.'); }
  render(); announceTurn();
};
$('#asCalDone').onclick = () => { if (cam.placed >= 4 && applyCal()) { endCalib(); setStatus('Wirf! 🎯', 'ok'); render(); announceTurn(); } };
$('#asRef').onclick = () => { resetRefs(); setStatus('Bild neu übernommen.'); };
// Support-Bild: Vorher-Bild, aktuelles Bild, erkannte Änderung + Messwerte – zum Weiterschicken
$('#asDiag').onclick = () => {
  if (!cam.on || !cam.lastCur || !cam.ref) { alert('Erst die Kamera einrichten und einen Dart werfen, dann noch einmal tippen.'); return; }
  const W = cam.W, H = cam.H, c = document.createElement('canvas'); c.width = W * 3; c.height = H + 120;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  const panel = (img, ox, mask) => { const id = x.createImageData(W, H); for (let i = 0; i < W * H; i++) { const v = img[0][i]; const m = mask && mask[i]; id.data[i * 4] = m ? 255 : v; id.data[i * 4 + 1] = m ? 40 : v; id.data[i * 4 + 2] = m ? 40 : v; id.data[i * 4 + 3] = cam.roi[i] ? 255 : 110; } x.putImageData(id, ox, 0); };
  panel(cam.ref, 0); panel(cam.lastCur, W); panel(cam.lastCur, 2 * W, cam.lastMask);
  x.fillStyle = '#000'; x.font = '15px sans-serif';
  const vid = els.vid.videoWidth + '×' + els.vid.videoHeight, info = [
    `Vorher | Jetzt | Erkannte Änderung (rot)   –   ${new Date().toLocaleString('de-DE')}`,
    `Video ${vid}, Ausschnitt ${W}×${H}, Scheibenfläche ${cam.roiN} px, Schwelle ${camThr()} (Einstellung ${cfg.sens}, Rauschen ${(cam.noise || 0).toFixed(1)})`,
    `Status: ${els.status.textContent}`,
    `Darts: ${turn.darts.map(d => d.l).join(', ') || '–'}   Zoom: ${cfg.zoom || '–'}   ${navigator.userAgent.slice(0, 90)}`];
  info.forEach((t, i) => x.fillText(t, 8, H + 24 + i * 24));
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'autoscoring-support.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }, 'image/png');
};
$('#asFlip').onclick = () => { cam.facing = cam.facing === 'environment' ? 'user' : 'environment'; startCam(); };
window.addEventListener('resize', () => { if (cam.calib) setView(1, 0, 0); drawOverlay(); });
document.addEventListener('visibilitychange', async () => { if (document.visibilityState === 'visible' && cam.on && !cam.wake) { try { cam.wake = await navigator.wakeLock.request('screen'); } catch (e) {} } });

renderStart();
})();
