// Shared canvas-painting primitives for the twelve postcards.
// Style: saturated storybook illustration — gradient skies, layered parallax,
// textured ground and water, drop shadows, dark outlines, rim light and glow.
// Everything is deterministic (seeded) so the two panels match pixel for pixel
// except where a difference variant deliberately changes something.

import { PW, PH, INK, rng, shade, vgrad, glow } from './palette.js';

export const TAU = Math.PI * 2;

export function circ(c, x, y, r, fill, stroke, lw = 3) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  c.fillStyle = fill; c.fill();
}
export function poly(c, pts, fill, stroke, lw = 3) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.stroke(); }
}
export function rr(c, x, y, w, h, r, fill, stroke, lw = 3) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}
export function line(c, x1, y1, x2, y2, col, lw = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.lineWidth = lw; c.strokeStyle = col; c.lineCap = cap; c.stroke();
}
export function curve(c, pts, col, lw = 3) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.stroke();
}
/** Soft contact shadow under an object. */
export function shadow(c, x, y, rx, ry = rx * 0.22, a = 0.28) {
  ell(c, x, y, rx, ry, `rgba(30,16,50,${a})`);
}

/** Full-panel sky gradient plus a warm vignette baked into the corners. */
export function sky(c, stops) {
  c.fillStyle = vgrad(c, 0, PH, stops);
  c.fillRect(0, 0, PW, PH);
}
export function vignette(c, a = 0.22) {
  const g = c.createRadialGradient(PW / 2, PH / 2, PH * 0.42, PW / 2, PH / 2, PW * 0.72);
  g.addColorStop(0, 'rgba(20,8,40,0)');
  g.addColorStop(1, `rgba(20,8,40,${a})`);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}
/** Paper grain / texture speckles inside a rectangle. */
export function grain(c, seed, n, x, y, w, h, col, a = 0.16, s = 2.2) {
  const r = rng(seed);
  c.fillStyle = col; c.globalAlpha = a;
  for (let i = 0; i < n; i++) c.fillRect(x + r() * w, y + r() * h, s, s * 0.7);
  c.globalAlpha = 1;
}

export function sun(c, x, y, r, core = '#ffd94d', edge = '#ff9d2e', rays = true) {
  c.fillStyle = glow(c, x, y, r * 3.1, 'rgba(255,196,64,0.55)');
  c.fillRect(x - r * 3.1, y - r * 3.1, r * 6.2, r * 6.2);
  if (rays) {
    c.save(); c.translate(x, y); c.fillStyle = 'rgba(255,190,60,0.35)';
    for (let i = 0; i < 12; i++) {
      c.rotate(TAU / 12);
      c.beginPath(); c.moveTo(r * 1.12, -r * 0.13); c.lineTo(r * 1.62, 0); c.lineTo(r * 1.12, r * 0.13);
      c.closePath(); c.fill();
    }
    c.restore();
  }
  const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#fff6c9'); g.addColorStop(0.55, core); g.addColorStop(1, edge);
  circ(c, x, y, r, g, shade(edge, -30), 3);
}
export function moon(c, x, y, r, full = false, col = '#fdf3c4') {
  c.fillStyle = glow(c, x, y, r * 3, 'rgba(253,243,196,0.4)');
  c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  if (full) {
    circ(c, x, y, r, col, '#d9c98a', 2.5);
    circ(c, x - r * 0.35, y - r * 0.2, r * 0.16, 'rgba(210,190,130,0.6)');
    circ(c, x + r * 0.25, y + r * 0.35, r * 0.12, 'rgba(210,190,130,0.6)');
    circ(c, x + r * 0.42, y - r * 0.42, r * 0.1, 'rgba(210,190,130,0.5)');
  } else {
    // True crescent path: outer arc, then an inner arc curving back.
    c.beginPath();
    c.arc(x, y, r, Math.PI * 0.32, Math.PI * 1.68);
    c.quadraticCurveTo(x + r * 0.72, y, x + Math.cos(Math.PI * 0.32) * r, y + Math.sin(Math.PI * 0.32) * r);
    c.closePath();
    c.fillStyle = col; c.fill();
    c.lineWidth = 2.5; c.strokeStyle = '#d9c98a'; c.stroke();
    circ(c, x - r * 0.45, y - r * 0.25, r * 0.13, 'rgba(210,190,130,0.6)');
    circ(c, x - r * 0.3, y + r * 0.4, r * 0.1, 'rgba(210,190,130,0.6)');
  }
}
export function stars(c, seed, n, ymax = 260, col = '#ffffff') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * PW, y = r() * ymax, s = 0.8 + r() * 2.1;
    c.globalAlpha = 0.45 + r() * 0.55;
    circ(c, x, y, s, col);
    if (s > 2.3) { line(c, x - 6, y, x + 6, y, col, 1.2); line(c, x, y - 6, x, y + 6, col, 1.2); }
  }
  c.globalAlpha = 1;
}
export function cloud(c, x, y, s, col = '#ffffff', a = 0.95) {
  c.save(); c.globalAlpha = a;
  ell(c, x, y, 46 * s, 17 * s, col);
  ell(c, x - 30 * s, y + 6 * s, 30 * s, 13 * s, col);
  ell(c, x + 32 * s, y + 6 * s, 32 * s, 14 * s, col);
  ell(c, x - 6 * s, y - 12 * s, 28 * s, 16 * s, col);
  ell(c, x, y + 10 * s, 44 * s, 10 * s, 'rgba(120,130,190,0.18)');
  c.restore();
}
/** Distant birds: simple double-arc silhouettes. pts = [[x,y,scale],...] */
export function birds(c, pts, col = INK) {
  c.lineWidth = 2.6; c.strokeStyle = col; c.lineCap = 'round';
  for (const [x, y, s = 1] of pts) {
    c.beginPath();
    c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
    c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
    c.stroke();
  }
}
/** Layered mountain ridge silhouette. */
export function ridge(c, seed, baseY, amp, col, snow = false) {
  const r = rng(seed), pts = [[-10, PH]];
  let x = -10;
  const peaks = [];
  while (x < PW + 10) {
    const px = x + 46 + r() * 70, py = baseY - amp * (0.45 + r() * 0.75);
    pts.push([px, py]); peaks.push([px, py]);
    x = px + 40 + r() * 60;
    pts.push([x, baseY - amp * r() * 0.25]);
  }
  pts.push([PW + 10, PH]);
  poly(c, pts, col);
  if (snow) for (const [px, py] of peaks) {
    poly(c, [[px - 17, py + 24], [px, py], [px + 17, py + 24], [px + 7, py + 15], [px, py + 22], [px - 8, py + 14]], '#f4f9ff');
  }
}
/** Rolling hill band. */
export function hills(c, y, amp, col, seed = 7) {
  const r = rng(seed);
  c.beginPath(); c.moveTo(-10, PH); c.lineTo(-10, y);
  let x = -10;
  while (x < PW + 60) {
    const nx = x + 110 + r() * 90;
    c.quadraticCurveTo(x + 55, y - amp * (0.4 + r()), nx, y + (r() - 0.5) * amp * 0.5);
    x = nx;
  }
  c.lineTo(PW + 10, PH); c.closePath();
  c.fillStyle = col; c.fill();
}
/** Textured water band with wave strokes and sparkle. */
export function water(c, y, h, top, bottom, seed = 11, sparkle = 'rgba(255,255,255,0.55)') {
  c.fillStyle = vgrad(c, y, h, [[0, top], [1, bottom]]);
  c.fillRect(0, y, PW, h);
  const r = rng(seed);
  for (let i = 0; i < 46; i++) {
    const wy = y + 6 + r() * (h - 12), wx = r() * PW, len = 14 + r() * 38;
    c.globalAlpha = 0.25 + r() * 0.5;
    curve(c, [[wx, wy], [wx + len / 2, wy - 3], [wx + len, wy]], sparkle, 2.2);
  }
  c.globalAlpha = 1;
  line(c, 0, y + 1, PW, y + 1, 'rgba(255,255,255,0.65)', 2.5);
}
/** Pine tree with layered branches and optional snow. */
export function pine(c, x, y, s, col = '#1e6b4a', snow = false) {
  shadow(c, x, y + 2, 20 * s);
  rr(c, x - 3.5 * s, y - 16 * s, 7 * s, 18 * s, 2, '#6b4630', INK, 2);
  for (let i = 0; i < 4; i++) {
    const w = (34 - i * 6.5) * s, ty = y - 12 * s - i * 21 * s;
    poly(c, [[x - w, ty], [x, ty - 30 * s], [x + w, ty], [x + w * 0.45, ty - 6 * s], [x, ty - 2 * s], [x - w * 0.45, ty - 6 * s]],
      shade(col, i * 9), INK, 2.4);
    if (snow) poly(c, [[x - w * 0.55, ty - 13 * s], [x, ty - 30 * s], [x + w * 0.55, ty - 13 * s], [x, ty - 19 * s]], 'rgba(244,249,255,0.92)');
  }
}
/** Round leafy tree with clustered canopy blobs and highlight. */
export function leafTree(c, x, y, s, col = '#3fae5a', fruit = null) {
  shadow(c, x, y + 3, 30 * s);
  curve(c, [[x, y], [x - 3 * s, y - 34 * s], [x - 14 * s, y - 52 * s]], '#6b4630', 8 * s);
  curve(c, [[x, y - 8 * s], [x + 8 * s, y - 36 * s], [x + 20 * s, y - 48 * s]], '#6b4630', 6 * s);
  const blobs = [[0, -78, 38], [-32, -58, 28], [32, -58, 28], [-14, -92, 26], [18, -90, 24]];
  for (const [dx, dy, r] of blobs) circ(c, x + dx * s, y + dy * s, r * s, shade(col, -14), INK, 2.6);
  for (const [dx, dy, r] of blobs) circ(c, x + (dx - 7) * s, y + (dy - 8) * s, r * 0.55 * s, shade(col, 26));
  if (fruit) {
    const r = rng(x * 3 + y);
    for (let i = 0; i < 12; i++) circ(c, x + (r() - 0.5) * 86 * s, y - (46 + r() * 58) * s, 4.2 * s, fruit, INK, 1.4);
  }
}
/** Palm tree with arcing fronds and coconuts. */
export function palm(c, x, y, s, lean = 1, col = '#2e9e57') {
  shadow(c, x + 14 * s * lean, y + 3, 26 * s);
  curve(c, [[x, y], [x + 8 * s * lean, y - 44 * s], [x + 24 * s * lean, y - 78 * s]], '#8a5a34', 9 * s);
  curve(c, [[x + 2 * s, y - 4 * s], [x + 10 * s * lean, y - 44 * s], [x + 25 * s * lean, y - 76 * s]], '#a9743f', 3.5 * s);
  const tx = x + 24 * s * lean, ty = y - 80 * s;
  for (let i = 0; i < 7; i++) {
    const a = -0.25 - i * 0.42, ex = tx + Math.cos(a) * 52 * s * (i < 4 ? 1 : -1) * (i === 3 ? 0.4 : 1);
    const ey = ty + Math.sin(a) * 26 * s + 20 * s;
    curve(c, [[tx, ty], [tx + (ex - tx) * 0.55, ty - 20 * s], [ex, ey]], shade(col, i * 6 - 12), 5.5 * s);
  }
  circ(c, tx - 6 * s, ty + 5 * s, 6 * s, '#7a4a22', INK, 2);
  circ(c, tx + 6 * s, ty + 6 * s, 5.5 * s, '#8a5a2a', INK, 2);
}
/** Glowing window with cross frame. */
export function litWindow(c, x, y, w, h, lit = true, frame = INK) {
  if (lit) { c.fillStyle = glow(c, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,90,0.5)'); c.fillRect(x - w, y - h, w * 3, h * 3); }
  rr(c, x, y, w, h, 3, lit ? '#ffd94d' : '#33415e', frame, 2.6);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 2);
}
/** Street lamp with warm halo. */
export function lamp(c, x, y, s, lit = true, col = '#2e2440') {
  shadow(c, x, y + 2, 13 * s);
  line(c, x, y, x, y - 74 * s, col, 5 * s);
  poly(c, [[x - 11 * s, y - 92 * s], [x + 11 * s, y - 92 * s], [x + 6 * s, y - 104 * s], [x - 6 * s, y - 104 * s]], col, INK, 2);
  if (lit) { c.fillStyle = glow(c, x, y - 84 * s, 44 * s, 'rgba(255,214,110,0.75)'); c.fillRect(x - 46 * s, y - 130 * s, 92 * s, 92 * s); }
  circ(c, x, y - 84 * s, 9.5 * s, lit ? '#ffe9a8' : '#5a6480', INK, 2.4);
  ell(c, x, y, 10 * s, 3.5 * s, col);
}
/** Simple storybook person: head, body, legs; pose via arm angle. */
export function person(c, x, y, s, shirt, pants = '#3a4a7a', skin = '#f2b98a', hat = null, armUp = false) {
  shadow(c, x, y + 2, 15 * s);
  line(c, x - 2 * s, y - 26 * s, x - 8 * s, y, pants, 7 * s);
  line(c, x + 2 * s, y - 26 * s, x + 9 * s, y, pants, 7 * s);
  rr(c, x - 10 * s, y - 56 * s, 20 * s, 34 * s, 7 * s, shirt, INK, 2.6);
  line(c, x - 9 * s, y - 50 * s, x - 19 * s, y - 32 * s, shirt, 6.5 * s);
  if (armUp) line(c, x + 9 * s, y - 50 * s, x + 20 * s, y - 68 * s, shirt, 6.5 * s);
  else line(c, x + 9 * s, y - 50 * s, x + 18 * s, y - 34 * s, shirt, 6.5 * s);
  circ(c, x, y - 66 * s, 10.5 * s, skin, INK, 2.4);
  if (hat) { ell(c, x, y - 73 * s, 16 * s, 4.5 * s, hat); rr(c, x - 9 * s, y - 84 * s, 18 * s, 11 * s, 4 * s, hat, INK, 2); }
  else { c.beginPath(); c.arc(x, y - 68 * s, 10.5 * s, Math.PI, TAU); c.fillStyle = '#4a2c1a'; c.fill(); }
  circ(c, x - 3.5 * s, y - 66 * s, 1.4 * s, INK); circ(c, x + 3.5 * s, y - 66 * s, 1.4 * s, INK);
  c.beginPath(); c.arc(x, y - 62 * s, 4 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.lineWidth = 1.8 * s; c.strokeStyle = INK; c.stroke();
}
/** Cat sitting, tail curled. */
export function cat(c, x, y, s, col = '#3a3a4a') {
  shadow(c, x, y + 2, 15 * s);
  ell(c, x, y - 12 * s, 13 * s, 15 * s, col);
  circ(c, x, y - 32 * s, 10 * s, col, INK, 2.2);
  poly(c, [[x - 9 * s, y - 38 * s], [x - 7 * s, y - 50 * s], [x - 1 * s, y - 41 * s]], col, INK, 2);
  poly(c, [[x + 9 * s, y - 38 * s], [x + 7 * s, y - 50 * s], [x + 1 * s, y - 41 * s]], col, INK, 2);
  curve(c, [[x + 11 * s, y - 4 * s], [x + 24 * s, y - 2 * s], [x + 22 * s, y - 18 * s]], col, 5 * s);
  circ(c, x - 3.5 * s, y - 33 * s, 1.6 * s, '#ffd94d'); circ(c, x + 3.5 * s, y - 33 * s, 1.6 * s, '#ffd94d');
}
/** Foreground framing: leafy branch sweeping in from a top corner. */
export function cornerBranch(c, side, col = '#2e7d46', blossom = null) {
  const x0 = side < 0 ? -8 : PW + 8, dir = side < 0 ? 1 : -1;
  curve(c, [[x0, -8], [x0 + dir * 64, 14], [x0 + dir * 122, 4]], '#5a3a22', 8);
  curve(c, [[x0 + dir * 42, 8], [x0 + dir * 78, 34], [x0 + dir * 108, 38]], '#5a3a22', 4.6);
  const r = rng(side < 0 ? 31 : 47);
  for (let i = 0; i < 20; i++) {
    const t = r(), bx = x0 + dir * (10 + t * 118), by = -2 + r() * 38 - t * 6;
    ell(c, bx, by, 11 + r() * 9, 7 + r() * 5, shade(col, (r() - 0.35) * 48), dir * (r() - 0.5));
    if (blossom && r() > 0.4) circ(c, bx + (r() - 0.5) * 14, by + 5 + r() * 8, 5 + r() * 3, blossom);
  }
}
/** Rocks cluster for foreground corners. */
export function rocks(c, x, y, s, col = '#8a8296') {
  poly(c, [[x - 44 * s, y], [x - 30 * s, y - 30 * s], [x - 6 * s, y - 40 * s], [x + 16 * s, y - 22 * s], [x + 30 * s, y]], shade(col, -16), INK, 2.6);
  poly(c, [[x + 8 * s, y], [x + 26 * s, y - 26 * s], [x + 48 * s, y - 16 * s], [x + 58 * s, y]], col, INK, 2.6);
  line(c, x - 26 * s, y - 26 * s, x - 8 * s, y - 36 * s, shade(col, 42), 3.5 * s);
  line(c, x + 28 * s, y - 22 * s, x + 44 * s, y - 14 * s, shade(col, 42), 3.5 * s);
}
/** Grass tufts and little flowers sprinkled on a ground band. */
export function meadow(c, seed, y, h, grass = '#2e8b4a', flowers = ['#ff7eb6', '#ffd94d', '#ffffff']) {
  const r = rng(seed);
  for (let i = 0; i < 70; i++) {
    const x = r() * PW, gy = y + r() * h, s = 0.6 + r() * 0.9;
    curve(c, [[x, gy], [x - 3 * s, gy - 9 * s], [x - 6 * s, gy - 13 * s]], grass, 2.2);
    curve(c, [[x, gy], [x + 1, gy - 11 * s], [x + 2, gy - 16 * s]], shade(grass, 22), 2.2);
    curve(c, [[x, gy], [x + 4 * s, gy - 8 * s], [x + 7 * s, gy - 12 * s]], grass, 2.2);
    if (r() > 0.62) circ(c, x + 2, gy - 16 * s, 3.4, flowers[(r() * flowers.length) | 0], INK, 1);
  }
}
/** Hanging sign board with big readable text. */
export function sign(c, x, y, w, h, text, board = '#7a4a22', fg = '#fff3d6') {
  shadow(c, x, y + h + 4, w * 0.42, 5, 0.2);
  rr(c, x - w / 2, y, w, h, 7, board, INK, 3);
  rr(c, x - w / 2 + 5, y + 5, w - 10, h - 10, 5, null, shade(board, 46), 2);
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `900 ${Math.round(h * 0.52)}px Georgia, 'Times New Roman', serif`;
  c.fillText(text, x, y + h / 2 + 1);
}
/** Striped awning with scalloped edge. */
export function awning(c, x, y, w, h, colA, colB = '#fff6e3') {
  const n = 7, sw = w / n;
  for (let i = 0; i < n; i++) {
    poly(c, [[x + i * sw, y], [x + (i + 1) * sw, y], [x + (i + 1) * sw + 5, y + h], [x + i * sw - 5, y + h]],
      i % 2 ? colB : colA, INK, 2);
    c.beginPath(); c.arc(x + i * sw + sw / 2, y + h, sw / 2 + 3, 0, Math.PI);
    c.fillStyle = i % 2 ? colB : colA; c.fill();
    c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  }
}
