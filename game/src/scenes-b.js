// Scene painters, postcards 7-12. Same contract as scenes-a.js: (c, V) with V
// the set of active difference ids, painted in 640x440 postcard space, changed
// objects exactly on their diffs.js anchors.

import { PW, PH, INK, rng, shade, vgrad, glow } from './palette.js';
import {
  circ, ell, poly, rr, line, curve, shadow, sky, vignette, grain, sun, moon,
  stars, cloud, birds, ridge, hills, water, pine, palm, litWindow, lamp,
  person, cat, cornerBranch, rocks, meadow, sign, awning,
} from './paint.js';

/* ---------------- 7. Paris Cafe Evening ---------------- */
export function paris(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#2e2a6e'], [0.45, '#7a4a9e'], [0.75, '#e86a7a'], [1, '#ffb36b']]);
  stars(c, 149, 40, 150);
  moon(c, 96, 72, 27, d('moon'));
  cloud(c, 300, 56, 0.7, '#f2b8d0', 0.8); cloud(c, 580, 120, 0.55, '#e8a8c8', 0.75);
  // Eiffel Tower silhouette (right background)
  const tx = 472;
  c.fillStyle = glow(c, tx, 210, 150, 'rgba(255,190,90,0.35)'); c.fillRect(tx - 150, 60, 300, 300);
  const iron = '#3a2a52';
  poly(c, [[tx - 86, 372], [tx - 16, 128], [tx - 6, 128], [tx - 38, 372]], iron);
  poly(c, [[tx + 86, 372], [tx + 16, 128], [tx + 6, 128], [tx + 38, 372]], iron);
  poly(c, [[tx - 16, 132], [tx, 66], [tx + 16, 132]], iron);
  rr(c, tx - 52, 238, 104, 13, 4, iron); rr(c, tx - 30, 158, 60, 11, 4, iron);
  c.beginPath(); c.arc(tx, 372, 58, Math.PI, 0); c.lineWidth = 13; c.strokeStyle = iron; c.stroke();
  for (let i = 0; i < 5; i++) {
    const y1 = 350 - i * 42, w1 = 74 - i * 13;
    line(c, tx - w1, y1, tx + w1 - 12, y1 - 40, 'rgba(255,205,110,0.5)', 2.6);
    line(c, tx + w1, y1, tx - w1 + 12, y1 - 40, 'rgba(255,205,110,0.5)', 2.6);
  }
  const lr = rng(151);
  for (let i = 0; i < 42; i++) circ(c, tx + (lr() - 0.5) * 130, 90 + lr() * 270, 2.2, '#ffe9a8');
  line(c, tx, 66, tx, 44, iron, 4);
  if (!d('flag')) poly(c, [[tx, 44], [tx + 34, 52], [tx, 62]], '#2a6ad6', INK, 2.2);
  circ(c, tx, 42, 4.5, '#ffc53d', INK, 1.8);
  // Haussmann rooftops behind the cafe
  poly(c, [[210, 300], [210, 196], [300, 168], [392, 196], [392, 300]], '#8a7ab0', INK, 2.6);
  poly(c, [[202, 200], [300, 162], [400, 200], [380, 208], [222, 208]], '#4a3a6e', INK, 2.6);
  for (let i = 0; i < 4; i++) litWindow(c, 232 + i * 42, 224, 20, 30, i % 2 === 0);
  // cafe building (left)
  rr(c, 24, 150, 292, 222, 6, '#f2dcc0', INK, 3.2);
  poly(c, [[14, 156], [170, 104], [326, 156], [306, 166], [34, 166]], '#5a4a7a', INK, 3);
  for (let i = 0; i < 4; i++) {
    litWindow(c, 48 + i * 68, 172, 34, 44, true);
    rr(c, 44 + i * 68, 220, 42, 8, 3, '#3a2a52');
    for (let f = 0; f < 4; f++) circ(c, 52 + i * 68 + f * 10, 218, 5, ['#e83e8c', '#ff8a3d', '#ffd94d', '#e83e8c'][f]);
  }
  sign(c, 170, 188, 150, 34, d('sign') ? 'THE' : 'CAFE', '#2e7d6b', '#fff3d6');
  awning(c, 40, 232, 260, 34, d('awning') ? '#12a5a5' : '#c73e4e');
  rr(c, 58, 282, 84, 90, 6, '#ffe9b8', INK, 3);
  line(c, 100, 282, 100, 372, INK, 3); line(c, 58, 326, 142, 326, INK, 3);
  rr(c, 196, 282, 56, 90, 6, '#7a3a2e', INK, 3);
  circ(c, 242, 330, 4.5, '#ffc53d', INK, 1.8);
  litWindow(c, 262, 286, 40, 52, true);
  // street
  c.fillStyle = vgrad(c, 368, 72, [[0, '#6a5a8a'], [1, '#453a63']]); c.fillRect(0, 368, PW, 72);
  const sr = rng(157);
  for (let i = 0; i < 40; i++) ell(c, sr() * PW, 376 + sr() * 58, 16 + sr() * 14, 5, 'rgba(255,255,255,0.09)');
  ell(c, 330, 402, 130, 12, 'rgba(255,190,90,0.22)');
  // cafe tables + umbrella
  const table = (x, y) => {
    shadow(c, x, y + 34, 34, 8);
    ell(c, x, y, 34, 9, '#ffffff'); ell(c, x, y - 3, 34, 9, '#f7ecd2');
    line(c, x, y, x, y + 32, INK, 4.4);
    circ(c, x - 12, y - 8, 5.5, '#ffffff', INK, 1.8); circ(c, x + 13, y - 8, 5.5, '#e83e8c', INK, 1.8);
    rr(c, x - 52, y + 2, 20, 26, 5, '#2e7d6b', INK, 2.2);
    rr(c, x + 34, y + 2, 20, 26, 5, '#2e7d6b', INK, 2.2);
  };
  table(330, 368);
  line(c, 330, 368, 330, 268, '#6b4630', 5);
  const umb = d('umbrella') ? '#ffd94d' : '#e83e8c';
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + i * Math.PI / 6, a2 = Math.PI + (i + 1) * Math.PI / 6;
    poly(c, [[330, 272], [330 + Math.cos(a1) * 76, 272 + Math.sin(a1) * 40],
             [330 + Math.cos(a2) * 76, 272 + Math.sin(a2) * 40]], i % 2 ? '#fff6e3' : umb, INK, 2.2);
  }
  table(452, 392);
  if (!d('cat')) cat(c, 264, 372, 0.9, '#2a2a3e');
  // chestnut tree (right)
  shadow(c, 582, 404, 52);
  curve(c, [[582, 402], [578, 330], [566, 292]], '#5a3a2a', 13);
  const tc = d('tree') ? '#ff8a2e' : '#2e8b57';
  const blobs = [[582, 238, 54], [540, 272, 38], [620, 270, 38], [560, 204, 36], [606, 206, 34]];
  for (const [x, y, r] of blobs) circ(c, x, y, r, shade(tc, -18), INK, 3);
  for (const [x, y, r] of blobs) circ(c, x - 10, y - 11, r * 0.58, shade(tc, 30));
  // bicycle
  const bc = d('bicycle') ? '#e03a2e' : '#12a5a5';
  shadow(c, 522, 412, 62, 9);
  circ(c, 482, 388, 24, null, INK, 4.4); circ(c, 564, 388, 24, null, INK, 4.4);
  circ(c, 482, 388, 4, '#c9d4e2'); circ(c, 564, 388, 4, '#c9d4e2');
  line(c, 482, 388, 518, 350, bc, 5.4); line(c, 518, 350, 556, 354, bc, 5.4);
  line(c, 556, 354, 564, 388, bc, 5.4); line(c, 518, 350, 524, 388, bc, 5.4);
  line(c, 482, 388, 524, 388, bc, 4.6); line(c, 524, 388, 556, 354, bc, 4.6);
  line(c, 512, 350, 510, 340, INK, 4.4); ell(c, 508, 338, 13, 5, '#5a3a22');
  line(c, 556, 354, 562, 338, INK, 4.4); curve(c, [[550, 336], [562, 330], [574, 336]], INK, 4);
  rr(c, 540, 340, 34, 22, 5, '#b07a42', INK, 2.4);
  circ(c, 548, 338, 6, '#e83e8c'); circ(c, 560, 334, 6.5, '#ffd94d'); circ(c, 570, 339, 5.5, '#ff8a3d');
  lamp(c, 76, 398, 1, !d('lamp'));
  lamp(c, 622, 416, 0.85, true);
  // pigeons
  const pigeon = (x, y, s) => {
    shadow(c, x, y + 11 * s, 17 * s, 4 * s, 0.3);
    ell(c, x, y, 16 * s, 11 * s, '#aab6d8', -0.2);
    ell(c, x - 2 * s, y - 3 * s, 11 * s, 7 * s, '#8a94b8', -0.3);
    circ(c, x + 15 * s, y - 10 * s, 7.5 * s, '#5a6a9e', INK, 1.8);
    ell(c, x + 12 * s, y - 5 * s, 6 * s, 5 * s, '#37b8a5');
    poly(c, [[x + 21 * s, y - 10 * s], [x + 30 * s, y - 7 * s], [x + 21 * s, y - 5 * s]], '#ffb347');
    poly(c, [[x - 14 * s, y - 3 * s], [x - 32 * s, y - 10 * s], [x - 29 * s, y + 4 * s]], '#6a7aa8', INK, 1.8);
    circ(c, x + 16 * s, y - 11 * s, 2 * s, '#ffffff');
    line(c, x - 3 * s, y + 10 * s, x - 3 * s, y + 15 * s, '#e8762e', 2.4 * s);
    line(c, x + 5 * s, y + 10 * s, x + 5 * s, y + 15 * s, '#e8762e', 2.4 * s);
  };
  pigeon(366, 414, 1.05); pigeon(404, 426, 0.9);
  if (d('pigeons')) { pigeon(422, 402, 1.15); pigeon(458, 418, 1); }
  vignette(c, 0.24);
}

/* ---------------- 8. Safari Savanna Gold ---------------- */
export function safari(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#ffb36b'], [0.45, '#ffd94d'], [0.75, '#ffe9a8'], [1, '#fff3c9']]);
  sun(c, 522, 96, d('sun') ? 34 : 58, '#ffd94d', '#ff9d2e');
  if (d('cloud')) cloud(c, 118, 68, 1.25);
  cloud(c, 330, 52, 0.6, '#ffffff', 0.85);
  birds(c, [[238, 84, 1.05], [272, 66, 0.9]], '#7a4a2a');
  if (d('birds')) birds(c, [[180, 78, 1.2], [146, 58, 1]], '#7a4a2a');
  hills(c, 252, 42, '#d9a84e', 163);
  hills(c, 292, 34, '#c98f3a', 167);
  c.fillStyle = vgrad(c, 300, 140, [[0, '#e8b84e'], [1, '#c98a2e']]); c.fillRect(0, 300, PW, 140);
  meadow(c, 173, 318, 110, '#a87a2a', ['#ffffff', '#ff8a3d']);
  grain(c, 179, 380, 0, 306, PW, 134, '#8a5f1e', 0.16);
  // flat-top acacia (centre)
  shadow(c, 320, 330, 110, 16, 0.24);
  curve(c, [[320, 328], [314, 262], [292, 214]], '#6b4630', 14);
  curve(c, [[316, 276], [348, 228], [384, 206]], '#6b4630', 10);
  curve(c, [[314, 262], [276, 222], [240, 208]], '#6b4630', 9);
  const ac = d('acacia') ? '#ff8a2e' : '#5a9e3a';
  ell(c, 320, 168, 138, 34, shade(ac, -20));
  ell(c, 252, 186, 84, 26, shade(ac, -8));
  ell(c, 392, 186, 84, 26, shade(ac, -8));
  ell(c, 320, 150, 112, 28, ac);
  ell(c, 292, 140, 62, 18, shade(ac, 34));
  const ar = rng(181);
  for (let i = 0; i < 30; i++) ell(c, 200 + ar() * 240, 128 + ar() * 62, 13, 7, shade(ac, (ar() - 0.4) * 40), ar() * 3);
  // giraffe (left)
  shadow(c, 172, 398, 62);
  line(c, 146, 322, 142, 396, '#e8a84e', 13); line(c, 168, 324, 170, 396, '#f0b45c', 13);
  line(c, 196, 322, 202, 396, '#e8a84e', 13); line(c, 214, 320, 224, 394, '#f0b45c', 13);
  ell(c, 180, 300, 52, 34, '#f0b45c', -0.08);
  curve(c, [[216, 282], [238, 208], [252, 152]], '#f0b45c', 27);
  ell(c, 262, 140, 24, 15, '#f5c06a', 0.35);
  ell(c, 280, 150, 12, 9, '#f7d492', 0.35);
  line(c, 248, 128, 242, 108, '#c98a3a', 6); circ(c, 241, 105, 6.5, '#8a5a2a', INK, 2);
  line(c, 262, 126, 260, 104, '#c98a3a', 6); circ(c, 260, 101, 6.5, '#8a5a2a', INK, 2);
  poly(c, [[238, 134], [222, 122], [240, 118]], '#e8a84e', INK, 2);
  circ(c, 264, 136, 3.4, INK);
  curve(c, [[130, 292], [116, 330], [122, 356]], '#e8a84e', 7);
  circ(c, 122, 360, 7, '#8a5a2a');
  const spot = d('giraffe') ? '#8a3ffc' : '#b56a2a';
  const sr2 = rng(191);
  for (let i = 0; i < 15; i++) ell(c, 140 + sr2() * 82, 272 + sr2() * 52, 9 + sr2() * 7, 7 + sr2() * 5, spot, sr2() * 3);
  for (let i = 0; i < 7; i++) ell(c, 224 + i * 4.4, 262 - i * 17, 8, 6.4, spot, 0.6);
  // elephant (right-centre)
  shadow(c, 442, 404, 84);
  line(c, 398, 340, 394, 402, '#8a94b8', 21); line(c, 432, 344, 432, 404, '#9aa4c4', 21);
  line(c, 478, 342, 482, 402, '#8a94b8', 21); line(c, 506, 338, 514, 400, '#9aa4c4', 21);
  ell(c, 452, 308, 72, 48, '#9aa4c4');
  ell(c, 452, 288, 58, 34, '#aab4d4');
  circ(c, 528, 292, 36, '#9aa4c4', INK, 3);
  ell(c, 506, 296, 26, 34, '#7a86ac', 0.15);
  ell(c, 502, 296, 17, 25, '#c9a8c0', 0.15);
  curve(c, [[556, 306], [570, 348], [556, 384]], '#9aa4c4', 17);
  curve(c, [[548, 322], [578, 340], [584, 322]], '#ffffff', 7);
  circ(c, 538, 282, 3.6, INK);
  rr(c, 408, 252, 68, 40, 9, d('blanket') ? '#12a5a5' : '#d63a2e', INK, 3);
  rr(c, 408, 252, 68, 12, 6, shade(d('blanket') ? '#12a5a5' : '#d63a2e', 44));
  for (let i = 0; i < 6; i++) line(c, 416 + i * 11, 292, 416 + i * 11, 304, '#ffd94d', 3.4);
  curve(c, [[382, 292], [368, 332], [376, 356]], '#8a94b8', 7);
  // zebras (left foreground)
  const zebra = (x, y, s) => {
    shadow(c, x, y + 3, 46 * s);
    line(c, x - 30 * s, y - 36 * s, x - 34 * s, y, '#f2f2f2', 9 * s);
    line(c, x + 28 * s, y - 36 * s, x + 34 * s, y, '#f2f2f2', 9 * s);
    ell(c, x, y - 52 * s, 44 * s, 24 * s, '#ffffff');
    curve(c, [[x + 36 * s, y - 62 * s], [x + 54 * s, y - 88 * s], [x + 62 * s, y - 104 * s]], '#ffffff', 19 * s);
    ell(c, x + 70 * s, y - 106 * s, 16 * s, 10 * s, '#ffffff', 0.3);
    ell(c, x + 82 * s, y - 100 * s, 8 * s, 6.5 * s, '#3a3a4a', 0.3);
    poly(c, [[x + 54 * s, y - 116 * s], [x + 58 * s, y - 132 * s], [x + 64 * s, y - 116 * s]], '#ffffff', INK, 1.8);
    curve(c, [[x + 44 * s, y - 78 * s], [x + 56 * s, y - 100 * s], [x + 60 * s, y - 114 * s]], INK, 7 * s);
    circ(c, x + 68 * s, y - 110 * s, 2.6 * s, INK);
    for (let i = 0; i < 6; i++) curve(c, [[x - 34 * s + i * 14 * s, y - 74 * s], [x - 38 * s + i * 14 * s, y - 52 * s], [x - 32 * s + i * 14 * s, y - 32 * s]], INK, 5.4 * s);
    curve(c, [[x - 42 * s, y - 58 * s], [x - 54 * s, y - 34 * s], [x - 50 * s, y - 18 * s]], INK, 4.4 * s);
  };
  if (!d('zebra')) zebra(96, 416, 0.94);
  zebra(196, 430, 0.72);
  // safari jeep (centre foreground)
  shadow(c, 320, 424, 104, 13, 0.32);
  const jc = d('jeep') ? '#d63a2e' : '#5a7d3a';
  rr(c, 232, 352, 176, 44, 11, jc, INK, 3.4);
  rr(c, 232, 352, 176, 14, 7, shade(jc, 38));
  poly(c, [[268, 352], [288, 312], [368, 312], [392, 352]], shade(jc, -18), INK, 3.2);
  poly(c, [[296, 346], [306, 320], [330, 320], [330, 346]], '#bfe8ff', INK, 2.4);
  poly(c, [[338, 346], [338, 320], [362, 320], [380, 346]], '#bfe8ff', INK, 2.4);
  circ(c, 318, 336, 9, '#c98a5e', INK, 2); rr(c, 308, 344, 20, 10, 4, '#e8b34a');
  circ(c, 272, 398, 27, '#2a2a3e', INK, 3.4); circ(c, 272, 398, 13, '#c9d4e2', INK, 2.6);
  circ(c, 376, 398, 27, '#2a2a3e', INK, 3.4); circ(c, 376, 398, 13, '#c9d4e2', INK, 2.6);
  circ(c, 404, 368, 8, '#ffe9a8', INK, 2.4);
  rr(c, 240, 366, 30, 20, 4, '#3a3a4e', INK, 2.2);
  line(c, 320, 312, 320, 282, '#6b4630', 4);
  if (!d('flag')) poly(c, [[320, 282], [354, 291], [320, 302]], '#ffc53d', INK, 2.4);
  // lion (right foreground)
  if (!d('lion')) {
    shadow(c, 560, 428, 58);
    ell(c, 566, 398, 46, 24, '#e8a84e');
    circ(c, 516, 380, 27, '#c97a2e', INK, 3);
    circ(c, 516, 380, 18, '#f0c078');
    circ(c, 509, 376, 2.8, INK); circ(c, 523, 376, 2.8, INK);
    poly(c, [[511, 384], [521, 384], [516, 390]], '#8a4a2a');
    line(c, 532, 416, 530, 428, '#d99a48', 11); line(c, 594, 414, 598, 428, '#d99a48', 11);
    curve(c, [[608, 392], [632, 378], [628, 356]], '#e8a84e', 7);
    circ(c, 628, 352, 8, '#c97a2e');
  }
  rocks(c, 52, 442, 0.9, '#a87a4e');
  vignette(c, 0.18);
}

/* ---------------- 9. Alpine Village Snow ---------------- */
export function alpine(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#7ab8e8'], [0.55, '#b8dcf5'], [1, '#ffe9d2']]);
  sun(c, 84, 62, 28);
  cloud(c, 300, 44, 0.75); cloud(c, 520, 96, 0.55, '#ffffff', 0.9);
  moon(c, 556, 70, 24, d('moon'), '#fdf3c4');
  ridge(c, 193, 300, 190, '#7a94c4', true);
  ridge(c, 197, 336, 130, '#5a7ab0', true);
  // hero peak the flag stands on
  poly(c, [[96, 330], [182, 112], [268, 330]], '#6a8ab8', INK, 3);
  poly(c, [[182, 112], [268, 330], [182, 330]], '#55749f');
  poly(c, [[152, 168], [182, 112], [214, 168], [196, 152], [182, 170], [166, 150]], '#f6faff', INK, 2.2);
  // peak flag
  line(c, 182, 118, 182, 84, '#5a3a22', 4);
  if (!d('peakflag')) poly(c, [[182, 84], [214, 93], [182, 104]], '#d63a2e', INK, 2.4);
  // cable car wire + cabin
  line(c, -6, 196, 646, 92, INK, 3);
  line(c, -6, 208, 646, 104, 'rgba(42,26,58,0.45)', 2.2);
  const cc = d('cablecar') ? '#ffd94d' : '#d63a2e';
  line(c, 332, 142, 332, 118, INK, 5);
  circ(c, 332, 116, 7, '#3a3a4e', INK, 2.2);
  shadow(c, 332, 232, 44, 8, 0.18);
  rr(c, 296, 142, 72, 58, 13, cc, INK, 3.4);
  rr(c, 296, 142, 72, 15, 7, shade(cc, 40));
  rr(c, 306, 164, 22, 24, 5, '#bfe8ff', INK, 2.4);
  rr(c, 336, 164, 22, 24, 5, '#bfe8ff', INK, 2.4);
  circ(c, 317, 178, 6.5, '#f2b98a', INK, 1.8); circ(c, 347, 178, 6.5, '#c98a5e', INK, 1.8);
  rr(c, 296, 190, 72, 10, 4, shade(cc, -34));
  // second distant cabin
  rr(c, 508, 112, 40, 32, 8, '#2a6ad6', INK, 2.6);
  rr(c, 516, 120, 24, 14, 4, '#bfe8ff', INK, 2);
  line(c, 528, 112, 528, 98, INK, 4);
  // snowfield + pines
  c.fillStyle = vgrad(c, 318, 122, [[0, '#f4faff'], [1, '#c9def2']]); c.fillRect(0, 318, PW, 122);
  hills(c, 344, 18, '#e4f0fb', 199);
  grain(c, 211, 280, 0, 330, PW, 110, '#ffffff', 0.5, 2.6);
  pine(c, 36, 368, 1.05, '#1e6b4a', true);
  pine(c, 330, 356, 0.8, '#1e6b4a', true);
  pine(c, 392, 368, 0.95, '#256b4e', true);
  if (d('pine')) pine(c, 596, 384, 1.15, '#1e6b4a', true);
  // chalets
  const chalet = (x, y, s, roofCol, litWin) => {
    shadow(c, x, y + 4, 78 * s);
    rr(c, x - 62 * s, y - 72 * s, 124 * s, 74 * s, 5, '#a9743f', INK, 3);
    for (let i = 1; i < 4; i++) line(c, x - 62 * s, y - 72 * s + i * 18 * s, x + 62 * s, y - 72 * s + i * 18 * s, 'rgba(90,55,25,0.5)', 2.6);
    poly(c, [[x - 78 * s, y - 68 * s], [x, y - 122 * s], [x + 78 * s, y - 68 * s], [x + 56 * s, y - 76 * s], [x - 56 * s, y - 76 * s]], roofCol, INK, 3.2);
    poly(c, [[x - 78 * s, y - 68 * s], [x, y - 122 * s], [x + 78 * s, y - 68 * s], [x + 60 * s, y - 72 * s], [x, y - 112 * s], [x - 60 * s, y - 72 * s]], '#ffffff');
    rr(c, x - 14 * s, y - 46 * s, 28 * s, 46 * s, 12 * s, '#6b3a22', INK, 2.6);
    litWindow(c, x - 48 * s, y - 56 * s, 24 * s, 26 * s, litWin);
    litWindow(c, x + 26 * s, y - 56 * s, 24 * s, 26 * s, true);
    rr(c, x - 66 * s, y - 26 * s, 132 * s, 9 * s, 4, '#7a4a26', INK, 2.2);
    for (let i = 0; i < 9; i++) line(c, x - 58 * s + i * 14.5 * s, y - 26 * s, x - 58 * s + i * 14.5 * s, y - 17 * s, '#5a3a1e', 2.4);
  };
  chalet(150, 398, 1, d('roof') ? '#2a6ad6' : '#c73e2e', true);
  chalet(462, 392, 0.92, '#7a4a9e', !d('window'));
  // chimney smoke (right chalet)
  rr(c, 462, 262, 17, 30, 3, '#8a8fa3', INK, 2.4);
  if (!d('smoke')) for (let i = 0; i < 4; i++) circ(c, 470 + i * 10, 250 - i * 18, 8 + i * 4.5, `rgba(255,255,255,${0.85 - i * 0.15})`);
  // snowman
  shadow(c, 84, 434, 34);
  circ(c, 84, 414, 25, '#ffffff', INK, 2.6); circ(c, 84, 376, 18, '#ffffff', INK, 2.6);
  circ(c, 78, 372, 2.4, INK); circ(c, 90, 372, 2.4, INK);
  poly(c, [[84, 376], [105, 381], [84, 384]], '#ff8a3d', INK, 1.8);
  rr(c, 68, 390, 33, 11, 5, d('scarf') ? '#8a3ffc' : '#12a5a5', INK, 2.2);
  rr(c, 92, 398, 11, 24, 4, d('scarf') ? '#8a3ffc' : '#12a5a5', INK, 2.2);
  line(c, 62, 408, 40, 392, '#6b4630', 4); line(c, 106, 408, 128, 394, '#6b4630', 4);
  // skier
  shadow(c, 522, 420, 44, 8);
  curve(c, [[486, 424], [522, 414], [566, 424]], '#d63a2e', 5);
  curve(c, [[490, 432], [526, 422], [570, 432]], '#d63a2e', 5);
  line(c, 518, 386, 506, 416, '#2a3a6e', 9); line(c, 528, 388, 542, 414, '#2a3a6e', 9);
  rr(c, 504, 340, 34, 50, 11, d('skier') ? '#2e9e57' : '#e83e8c', INK, 3);
  line(c, 508, 352, 484, 382, d('skier') ? '#2e9e57' : '#e83e8c', 8);
  line(c, 536, 352, 560, 376, d('skier') ? '#2e9e57' : '#e83e8c', 8);
  line(c, 484, 382, 476, 418, INK, 3.4); line(c, 560, 376, 568, 412, INK, 3.4);
  circ(c, 522, 326, 13, '#f2b98a', INK, 2.4);
  c.beginPath(); c.arc(522, 322, 13.5, Math.PI, 0); c.fillStyle = '#ffd94d'; c.fill();
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
  rr(c, 510, 320, 24, 7, 3.5, '#2a2a3e');
  curve(c, [[492, 430], [440, 438], [392, 432]], 'rgba(140,180,225,0.8)', 3.4);
  // sled
  if (!d('sled')) {
    shadow(c, 262, 428, 52, 8);
    curve(c, [[216, 420], [300, 420], [318, 404]], '#8a5a34', 6.4);
    for (let i = 0; i < 4; i++) rr(c, 228 + i * 19, 402, 15, 9, 3, '#d63a2e', INK, 2);
    line(c, 234, 411, 234, 420, '#6b4630', 4.4); line(c, 292, 411, 292, 420, '#6b4630', 4.4);
    curve(c, [[318, 404], [338, 396], [348, 402]], '#c73e2e', 3.4);
  }
  lamp(c, 292, 430, 0.72, true);
  // falling snow
  const sn = rng(223);
  for (let i = 0; i < 70; i++) circ(c, sn() * PW, sn() * PH, 1.6 + sn() * 2.2, 'rgba(255,255,255,0.85)');
  vignette(c, 0.16);
}

/* ---------------- 10. Stormlight Harbour ---------------- */
export function harbour(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#3a4a7a'], [0.45, '#7a86b8'], [0.75, '#e8a87a'], [1, '#ffd9a8']]);
  cloud(c, 150, 58, 1.05, '#5a648c', 0.95); cloud(c, 420, 42, 0.85, '#6a76a4', 0.92);
  cloud(c, 580, 96, 0.65, '#8a94bc', 0.9);
  birds(c, [[330, 84, 1.1], [366, 66, 0.95]], '#2a3352');
  if (d('gulls')) birds(c, [[472, 88, 1.25], [512, 66, 1.05]], '#2a3352');
  const gull = (x, y, s) => {
    ell(c, x, y, 17 * s, 8 * s, '#ffffff', -0.15);
    circ(c, x + 16 * s, y - 7 * s, 7 * s, '#ffffff', INK, 1.8);
    poly(c, [[x + 22 * s, y - 7 * s], [x + 34 * s, y - 4 * s], [x + 22 * s, y - 2 * s]], '#ffb347');
    curve(c, [[x - 6 * s, y - 4 * s], [x - 26 * s, y - 20 * s], [x - 40 * s, y - 16 * s]], '#dfe9f5', 7 * s);
    circ(c, x + 17 * s, y - 8 * s, 1.7 * s, INK);
  };
  gull(262, 120, 1); gull(566, 150, 0.85);
  // sea
  water(c, 300, 140, '#2a7ab0', '#154a72', 227, 'rgba(255,255,255,0.7)');
  const wr = rng(229);
  for (let i = 0; i < 18; i++) {
    const x = wr() * PW, y = 318 + wr() * 104;
    curve(c, [[x, y], [x + 22, y - 9], [x + 46, y]], 'rgba(255,255,255,0.75)', 4);
  }
  // lighthouse beam
  if (!d('beam')) {
    const g = c.createLinearGradient(178, 112, 470, 196);
    g.addColorStop(0, 'rgba(255,233,168,0.75)'); g.addColorStop(1, 'rgba(255,233,168,0)');
    poly(c, [[178, 100], [472, 158], [472, 238], [178, 128]], g);
  }
  // rocks + lighthouse
  rocks(c, 150, 442, 1.9, '#5f6884');
  rocks(c, 262, 442, 1.2, '#6a7492');
  ell(c, 96, 392, 52, 13, 'rgba(255,255,255,0.85)');
  ell(c, 228, 404, 44, 11, 'rgba(255,255,255,0.8)');
  shadow(c, 150, 392, 58, 12, 0.3);
  const stripe = d('stripes') ? '#2a6ad6' : '#d63a2e';
  poly(c, [[116, 388], [128, 150], [172, 150], [186, 388]], '#ffffff', INK, 3.4);
  const band = (y1, y2) => {
    const t1 = (388 - y1) / 238, t2 = (388 - y2) / 238;
    poly(c, [[116 + 12 * t1, y1], [186 - 14 * t1, y1], [186 - 14 * t2, y2], [116 + 12 * t2, y2]], stripe);
  };
  band(340, 292); band(244, 200);
  poly(c, [[116, 388], [128, 150], [146, 150], [140, 388]], 'rgba(120,140,190,0.28)');
  litWindow(c, 141, 316, 19, 26, true); litWindow(c, 141, 222, 19, 26, true);
  rr(c, 138, 348, 25, 40, 11, '#3a2a52', INK, 2.6);
  rr(c, 120, 138, 62, 14, 4, '#3a3a4e', INK, 2.8);
  for (let i = 0; i < 6; i++) line(c, 126 + i * 10, 138, 126 + i * 10, 122, '#3a3a4e', 3);
  c.fillStyle = glow(c, 151, 112, 58, 'rgba(255,225,150,0.9)'); c.fillRect(93, 54, 116, 116);
  rr(c, 130, 92, 42, 34, 5, '#ffd94d', INK, 3);
  line(c, 144, 92, 144, 126, INK, 2.6); line(c, 158, 92, 158, 126, INK, 2.6);
  poly(c, [[122, 94], [151, 64], [180, 94]], '#d63a2e', INK, 3);
  circ(c, 151, 60, 5.5, '#ffc53d', INK, 2);
  // quay + cottages (right)
  poly(c, [[330, 440], [352, 352], [640, 338], [640, 440]], '#8a7a68', INK, 3);
  grain(c, 233, 240, 360, 356, 280, 84, '#5f5040', 0.2);
  const cottage = (x, y, w, h, wall, roofCol) => {
    shadow(c, x + w / 2, y + h + 3, w * 0.56, 7, 0.24);
    rr(c, x, y, w, h, 5, wall, INK, 3);
    poly(c, [[x - 9, y + 4], [x + w / 2, y - 40], [x + w + 9, y + 4]], roofCol, INK, 3);
    rr(c, x + w / 2 - 12, y + h - 42, 24, 42, 10, '#6b3a22', INK, 2.6);
    litWindow(c, x + 12, y + 18, 20, 25, true);
    litWindow(c, x + w - 32, y + 18, 20, 25, true);
  };
  cottage(478, 268, 92, 76, '#f7ecd2', d('roof') ? '#8a3ffc' : '#b04a32');
  cottage(572, 284, 66, 62, '#cfe4f5', '#5a6e8a');
  rr(c, 360, 296, 84, 58, 5, '#a9743f', INK, 3);
  poly(c, [[352, 300], [402, 262], [452, 300]], '#6b4630', INK, 3);
  sign(c, 402, 286, 92, 27, d('sign') ? 'PIER' : 'PORT', '#2e5d8a', '#ffffff');
  litWindow(c, 376, 316, 22, 26, true);
  line(c, 522, 228, 522, 172, '#5a3a22', 4.4);
  if (!d('flag')) poly(c, [[522, 172], [560, 182], [522, 194]], '#12a5a5', INK, 2.4);
  // fishing boat
  shadow(c, 402, 420, 92, 11, 0.32);
  poly(c, [[316, 384], [488, 384], [462, 420], [342, 420]], d('hull') ? '#2e9e57' : '#d66a2e', INK, 3.4);
  rr(c, 316, 372, 172, 15, 6, '#7a4a22', INK, 2.8);
  rr(c, 382, 328, 62, 46, 6, '#ffffff', INK, 3);
  litWindow(c, 394, 338, 20, 22, true); litWindow(c, 420, 338, 18, 22, false, '#2a4a7a');
  poly(c, [[376, 332], [413, 306], [450, 332]], '#b04a32', INK, 2.8);
  line(c, 356, 372, 356, 292, '#6b4630', 5);
  curve(c, [[356, 296], [392, 330], [386, 366]], 'rgba(255,246,227,0.92)', 13);
  circ(c, 356, 288, 6, '#ffd94d', INK, 2);
  for (let i = 0; i < 4; i++) circ(c, 330 + i * 16, 400, 6.5, i % 2 ? '#ffffff' : '#d63a2e', INK, 2);
  ell(c, 402, 426, 86, 9, 'rgba(255,255,255,0.55)');
  // buoy, barrels, crates + cat
  if (!d('buoy')) {
    ell(c, 96, 414, 30, 8, 'rgba(255,255,255,0.6)');
    poly(c, [[80, 410], [96, 366], [112, 410]], '#e03a2e', INK, 3);
    rr(c, 86, 388, 20, 11, 3, '#ffffff', INK, 2);
    circ(c, 96, 362, 6.5, '#ffd94d', INK, 2.2);
  }
  const barrel = (x, y) => {
    rr(c, x - 15, y - 36, 30, 38, 9, '#a9743f', INK, 2.6);
    line(c, x - 15, y - 26, x + 15, y - 26, '#6b4630', 4);
    line(c, x - 15, y - 10, x + 15, y - 10, '#6b4630', 4);
    ell(c, x, y - 36, 15, 5, '#c98f52');
  };
  barrel(282, 424); barrel(316, 428);
  if (d('barrels')) barrel(300, 400);
  rr(c, 566, 386, 52, 40, 5, '#b07a42', INK, 2.8);
  line(c, 566, 386, 618, 426, '#7a4a22', 4); line(c, 618, 386, 566, 426, '#7a4a22', 4);
  rr(c, 578, 356, 40, 32, 5, '#c98f52', INK, 2.6);
  if (!d('cat')) cat(c, 596, 358, 0.92, '#e8862e');
  lamp(c, 462, 398, 0.8, true);
  vignette(c, 0.24);
}

/* ---------------- 11. Canyon Balloon Sunset ---------------- */
export function canyon(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#5a3a8e'], [0.4, '#c94a7a'], [0.72, '#ff8a4d'], [1, '#ffc46b']]);
  stars(c, 239, 24, 90);
  sun(c, 566, 284, 44, d('sun') ? '#ff8ac2' : '#ffd94d', d('sun') ? '#e83e8c' : '#ff7a2e', false);
  cloud(c, 250, 60, 0.7, '#f2a8c8', 0.85); cloud(c, 470, 130, 0.55, '#f7b8d0', 0.8);
  if (!d('eagle')) {
    const ex = 242, ey = 68;
    poly(c, [[ex - 4, ey - 2], [ex - 52, ey - 20], [ex - 58, ey - 6], [ex - 34, ey + 4], [ex - 40, ey + 12], [ex - 6, ey + 8]], '#4a2c1a', INK, 2.4);
    poly(c, [[ex + 4, ey - 2], [ex + 50, ey - 24], [ex + 58, ey - 10], [ex + 34, ey + 2], [ex + 40, ey + 10], [ex + 6, ey + 8]], '#5a3a22', INK, 2.4);
    ell(c, ex, ey + 4, 16, 10, '#6b4630', 0.12);
    circ(c, ex + 17, ey - 2, 9, '#ffffff', INK, 2.2);
    poly(c, [[ex + 24, ey - 4], [ex + 38, ey + 1], [ex + 24, ey + 6]], '#ffb347', INK, 1.8);
    circ(c, ex + 19, ey - 4, 2.2, INK);
    poly(c, [[ex - 14, ey + 6], [ex - 34, ey + 16], [ex - 30, ey + 4], [ex - 12, ey + 12]], '#ffffff', INK, 1.8);
  }
  // mesas
  const mesa = (x, y, w, h, col, bandCol) => {
    poly(c, [[x, y + h], [x + 26, y], [x + w - 26, y], [x + w, y + h]], col, INK, 3);
    rr(c, x + 20, y - 8, w - 40, 16, 6, shade(col, 26), INK, 2.6);
    poly(c, [[x + 14, y + h * 0.42], [x + w - 14, y + h * 0.42], [x + w - 6, y + h * 0.62], [x + 6, y + h * 0.62]], bandCol);
    poly(c, [[x + 20, y + h * 0.16], [x + w - 20, y + h * 0.16], [x + w - 14, y + h * 0.3], [x + 14, y + h * 0.3]], 'rgba(255,220,180,0.35)');
    poly(c, [[x + 8, y + h * 0.76], [x + w - 8, y + h * 0.76], [x + w - 2, y + h * 0.9], [x + 2, y + h * 0.9]], 'rgba(90,40,30,0.28)');
    const mr = rng(x);
    for (let i = 0; i < 9; i++) ell(c, x + 30 + mr() * (w - 60), y + 22 + mr() * (h - 44), 14 + mr() * 20, 5 + mr() * 5, 'rgba(90,40,30,0.2)');
  };
  mesa(-30, 196, 230, 150, '#c95f3a', '#e89a5c');
  mesa(428, 176, 242, 170, '#b55234', d('mesa') ? '#12a5a5' : '#e89a5c');
  mesa(196, 238, 210, 118, '#d9734a', '#f0aa6a');
  // canyon floor + winding river
  c.fillStyle = vgrad(c, 336, 104, [[0, '#e09a5c'], [1, '#b56a3a']]); c.fillRect(0, 336, PW, 104);
  grain(c, 241, 340, 0, 342, PW, 98, '#8a4a26', 0.16);
  c.beginPath();
  c.moveTo(120, 440); c.bezierCurveTo(200, 398, 300, 428, 360, 402);
  c.bezierCurveTo(420, 376, 500, 404, 560, 386);
  c.lineWidth = 30; c.strokeStyle = d('river') ? '#8a6a42' : '#2ab8d6'; c.lineCap = 'round'; c.stroke();
  c.beginPath();
  c.moveTo(120, 436); c.bezierCurveTo(200, 394, 300, 424, 360, 398);
  c.bezierCurveTo(420, 372, 500, 400, 560, 382);
  c.lineWidth = 7; c.strokeStyle = d('river') ? '#a8875c' : 'rgba(255,255,255,0.65)'; c.stroke();
  // hot-air balloons
  const balloon = (x, y, s, cols) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    // vertical gores: nested ellipses clipped to the envelope silhouette
    c.save();
    c.beginPath(); c.ellipse(0, 0, 44, 50, 0, 0, Math.PI * 2); c.clip();
    for (let i = 0; i < 7; i++) {
      const gx = -44 + i * (88 / 7);
      c.fillStyle = cols[i % cols.length];
      c.fillRect(gx, -52, 88 / 7 + 1, 104);
    }
    for (let i = 1; i < 7; i++) {
      const gx = -44 + i * (88 / 7);
      curve(c, [[gx * 0.55, -50], [gx, 0], [gx * 0.55, 50]], 'rgba(42,26,58,0.35)', 2.2);
    }
    ell(c, 0, 44, 30, 13, 'rgba(42,26,58,0.28)');
    c.restore();
    c.beginPath(); c.ellipse(0, 0, 44, 50, 0, 0, Math.PI * 2);
    c.lineWidth = 3.2; c.strokeStyle = INK; c.stroke();
    ell(c, -16, -22, 13, 20, 'rgba(255,255,255,0.4)', 0.4);
    line(c, -26, 38, -15, 66, INK, 2.6); line(c, 26, 38, 15, 66, INK, 2.6);
    rr(c, -17, 66, 34, 26, 5, '#a9743f', INK, 2.8);
    line(c, -17, 78, 17, 78, '#7a4a22', 3.4);
    circ(c, 0, 60, 6.5, '#f2b98a', INK, 2);
    c.restore();
  };
  balloon(150, 118, 1.05, d('balloon1') ? ['#2e9e57', '#ffd94d', '#12a5a5'] : ['#e03a2e', '#ffd94d', '#ff8a3d']);
  if (!d('balloon2')) balloon(472, 88, 0.66, ['#2a6ad6', '#ffffff', '#7ac2f2']);
  balloon(342, 168, 0.8, d('balloon3') ? ['#8a3ffc', '#ff8ac2', '#5a2d9e'] : ['#12a5a5', '#ffffff', '#ffd94d']);
  // saguaro cactus with flower
  shadow(c, 96, 420, 44);
  rr(c, 82, 300, 29, 118, 14, '#2e8b57', INK, 3.2);
  curve(c, [[84, 352], [52, 348], [50, 312]], '#2e8b57', 19);
  curve(c, [[109, 336], [140, 330], [142, 296]], '#2e8b57', 19);
  line(c, 92, 312, 92, 408, 'rgba(255,255,255,0.3)', 4);
  line(c, 103, 312, 103, 408, 'rgba(20,70,40,0.4)', 4);
  if (!d('flower')) for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    ell(c, 96 + Math.cos(a) * 11, 296 + Math.sin(a) * 8, 9, 6, '#ff5d8c', a);
  }
  if (!d('flower')) circ(c, 96, 296, 6.5, '#ffd94d', INK, 2);
  // smaller cacti + rocks
  rr(c, 588, 356, 19, 62, 9, '#37a866', INK, 2.8);
  curve(c, [[606, 384], [626, 380], [627, 358]], '#37a866', 13);
  rocks(c, 40, 442, 0.95, '#a87a5a');
  // camp tent + fire
  shadow(c, 210, 428, 58);
  poly(c, [[158, 426], [210, 356], [262, 426]], d('tent') ? '#d63a2e' : '#12a5a5', INK, 3.2);
  poly(c, [[210, 356], [262, 426], [228, 426]], shade(d('tent') ? '#d63a2e' : '#12a5a5', -32));
  poly(c, [[192, 426], [210, 386], [228, 426]], '#2a1a3a', INK, 2.6);
  circ(c, 282, 420, 8, '#ff8a3d'); circ(c, 282, 414, 5.5, '#ffd94d');
  c.fillStyle = glow(c, 282, 416, 36, 'rgba(255,150,60,0.6)'); c.fillRect(246, 380, 72, 72);
  // route sign
  shadow(c, 472, 430, 40, 7);
  rr(c, 466, 372, 11, 56, 4, '#6b4630', INK, 2.4);
  sign(c, 472, 330, 128, 42, d('sign') ? 'ROUTE 99' : 'ROUTE 66', '#2e5d8a', '#ffffff');
  person(c, 386, 428, 0.82, '#e8b34a', '#5a4a7a', '#c98a5e', '#7a4a22', true);
  vignette(c, 0.2);
}

/* ---------------- 12. Coral Cove Dive ---------------- */
export function coral(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#3db8d6'], [0.45, '#1e8ab8'], [1, '#0e5a8a']]);
  // sun rays through water
  c.save(); c.globalAlpha = 0.2; c.fillStyle = '#fff6c9';
  for (let i = 0; i < 5; i++) poly(c, [[60 + i * 120, 0], [112 + i * 120, 0], [30 + i * 120, 440], [-40 + i * 120, 440]], '#fff6c9');
  c.restore();
  ell(c, 320, 6, 330, 26, 'rgba(255,255,255,0.5)');
  // distant reef silhouettes
  hills(c, 330, 70, '#14688e', 251);
  hills(c, 372, 46, '#0f5a7e', 257);
  const fish = (x, y, s, col, flip = 1) => {
    ell(c, x, y, 17 * s, 10 * s, col);
    poly(c, [[x - 15 * s * flip, y], [x - 28 * s * flip, y - 10 * s], [x - 28 * s * flip, y + 10 * s]], shade(col, -26));
    circ(c, x + 10 * s * flip, y - 2 * s, 2.4 * s, INK);
    curve(c, [[x + 2 * s * flip, y - 9 * s], [x + 5 * s * flip, y], [x + 2 * s * flip, y + 9 * s]], 'rgba(255,255,255,0.55)', 2.4 * s);
  };
  fish(120, 250, 0.9, '#7ac2f2'); fish(560, 220, 0.8, '#c39bff', -1); fish(250, 300, 0.7, '#ffd94d');
  // angelfish
  const af = d('angelfish') ? '#2e9e57' : '#ffd94d';
  ell(c, 302, 108, 30, 36, af);
  poly(c, [[276, 108], [250, 84], [252, 134]], shade(af, -30), INK, 2.4);
  curve(c, [[296, 76], [306, 108], [296, 140]], INK, 7);
  curve(c, [[316, 80], [324, 108], [316, 136]], INK, 6);
  circ(c, 322, 98, 3.4, INK);
  poly(c, [[300, 72], [322, 52], [326, 76]], shade(af, -18), INK, 2);
  // jellyfish
  if (!d('jellyfish')) {
    c.fillStyle = glow(c, 96, 108, 56, 'rgba(255,140,210,0.5)'); c.fillRect(40, 52, 112, 112);
    c.beginPath(); c.arc(96, 112, 34, Math.PI, 0); c.closePath();
    c.fillStyle = 'rgba(255,140,210,0.88)'; c.fill();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    ell(c, 82, 92, 11, 7, 'rgba(255,255,255,0.65)', -0.4);
    for (let i = 0; i < 6; i++)
      curve(c, [[72 + i * 10, 112], [66 + i * 11, 140], [74 + i * 10, 168]], 'rgba(255,140,210,0.85)', 4.4);
    circ(c, 88, 102, 2.6, INK); circ(c, 104, 102, 2.6, INK);
  }
  // sea turtle
  shadow(c, 202, 232, 66, 12, 0.2);
  ell(c, 152, 196, 26, 12, '#3fae7a', 0.7);
  ell(c, 246, 200, 26, 12, '#3fae7a', -0.7);
  ell(c, 202, 178, 62, 42, d('turtle') ? '#8a3ffc' : '#2e8b57');
  ell(c, 202, 170, 50, 32, shade(d('turtle') ? '#8a3ffc' : '#2e8b57', 30));
  const tr = rng(263);
  for (let i = 0; i < 9; i++) circ(c, 166 + tr() * 72, 150 + tr() * 52, 10 + tr() * 6, shade(d('turtle') ? '#8a3ffc' : '#2e8b57', -38));
  circ(c, 272, 162, 17, '#4ab884', INK, 2.6);
  circ(c, 278, 157, 3, INK);
  curve(c, [[280, 168], [286, 172], [280, 176]], '#1e5a3e', 2.6);
  circ(c, 266, 170, 5, 'rgba(255,150,170,0.7)');
  ell(c, 158, 150, 24, 11, '#3fae7a', -0.8);
  // clownfish school in anemone
  const clown = (x, y, s, flip = 1) => {
    ell(c, x, y, 19 * s, 12 * s, '#ff8a2e');
    poly(c, [[x - 17 * s * flip, y], [x - 30 * s * flip, y - 11 * s], [x - 30 * s * flip, y + 11 * s]], '#ff8a2e', INK, 2);
    curve(c, [[x + 6 * s * flip, y - 11 * s], [x + 10 * s * flip, y], [x + 6 * s * flip, y + 11 * s]], '#ffffff', 6 * s);
    curve(c, [[x - 8 * s * flip, y - 10 * s], [x - 5 * s * flip, y], [x - 8 * s * flip, y + 10 * s]], '#ffffff', 5 * s);
    circ(c, x + 12 * s * flip, y - 3 * s, 2.6 * s, INK);
  };
  clown(440, 128, 1); clown(500, 162, 0.85, -1); clown(452, 182, 0.75);
  if (d('clownfish')) { clown(472, 148, 1.15); clown(524, 116, 0.9, -1); }
  // diver
  const suit = d('diver') ? '#ffd94d' : '#e03a5e';
  shadow(c, 422, 352, 56, 10, 0.2);
  curve(c, [[404, 306], [380, 332], [352, 340]], suit, 15);
  poly(c, [[352, 340], [322, 326], [326, 352]], '#ffd94d', INK, 2.4);
  curve(c, [[412, 312], [394, 342], [368, 356]], shade(suit, -24), 15);
  poly(c, [[368, 356], [340, 350], [348, 372]], '#ffd94d', INK, 2.4);
  ell(c, 428, 282, 26, 38, suit, 0.5);
  rr(c, 398, 238, 20, 52, 9, '#c9d4e2', INK, 2.6);
  rr(c, 398, 238, 20, 14, 6, '#8a94b8');
  curve(c, [[446, 268], [476, 288], [492, 278]], suit, 13);
  curve(c, [[440, 292], [466, 314], [488, 310]], shade(suit, -24), 13);
  circ(c, 458, 240, 19, '#f2b98a', INK, 2.8);
  c.beginPath(); c.arc(458, 234, 19.5, Math.PI * 0.95, Math.PI * 2.05);
  c.lineWidth = 9; c.strokeStyle = '#3a2a1a'; c.stroke();
  rr(c, 442, 230, 34, 17, 8, 'rgba(160,230,255,0.75)', INK, 2.8);
  circ(c, 454, 238, 2.6, INK); circ(c, 466, 238, 2.6, INK);
  line(c, 476, 252, 486, 244, INK, 4);
  circ(c, 494, 236, 6, 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.9)', 2);
  circ(c, 478, 220, 4.5, 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.9)', 2);
  if (!d('bubble')) {
    circ(c, 456, 208, 17, 'rgba(200,240,255,0.4)', 'rgba(255,255,255,0.95)', 3);
    ell(c, 449, 200, 6, 4, 'rgba(255,255,255,0.9)', -0.6);
  }
  // sandy floor
  c.fillStyle = vgrad(c, 384, 56, [[0, '#f2d492'], [1, '#d9ae62']]); c.fillRect(0, 384, PW, 56);
  hills(c, 396, 14, '#ecd096', 269);
  grain(c, 271, 260, 0, 390, PW, 50, '#b57a3a', 0.2);
  // treasure chest
  shadow(c, 140, 428, 62);
  rr(c, 88, 382, 104, 46, 7, '#7a4a22', INK, 3.2);
  for (let i = 0; i < 3; i++) line(c, 88, 396 + i * 13, 192, 396 + i * 13, 'rgba(50,30,15,0.55)', 3);
  if (!d('chest')) {
    ell(c, 140, 380, 48, 17, '#ffd94d');
    const gr = rng(277);
    for (let i = 0; i < 16; i++) circ(c, 100 + gr() * 80, 368 + gr() * 16, 5 + gr() * 3, ['#ffd94d', '#ff5d8c', '#12d6c9', '#c39bff'][i % 4], INK, 1.4);
    c.fillStyle = glow(c, 140, 372, 56, 'rgba(255,214,90,0.55)'); c.fillRect(84, 316, 112, 112);
  }
  c.save(); c.translate(88, 384); c.rotate(d('chest') ? 0 : -0.42);
  rr(c, 0, -34, 104, 36, 15, '#8a5a2a', INK, 3.2);
  line(c, 0, -16, 104, -16, 'rgba(50,30,15,0.55)', 3.4);
  c.restore();
  rr(c, 128, 392, 24, 28, 5, '#ffc53d', INK, 2.8);
  circ(c, 140, 404, 5, '#7a4a22');
  // coral garden
  const coralCol = d('coral') ? '#a55eea' : '#ff6b9e';
  const branchCoral = (x, y, s, col) => {
    curve(c, [[x, y], [x - 4 * s, y - 34 * s], [x - 18 * s, y - 54 * s]], col, 11 * s);
    curve(c, [[x, y], [x + 6 * s, y - 40 * s], [x + 20 * s, y - 62 * s]], col, 11 * s);
    curve(c, [[x, y], [x, y - 44 * s], [x - 4 * s, y - 72 * s]], shade(col, 22), 10 * s);
    circ(c, x - 18 * s, y - 56 * s, 7 * s, shade(col, 40));
    circ(c, x + 20 * s, y - 64 * s, 7 * s, shade(col, 40));
    circ(c, x - 4 * s, y - 74 * s, 7 * s, shade(col, 40));
  };
  branchCoral(542, 428, 1.05, coralCol);
  branchCoral(486, 434, 0.75, '#ff9e57');
  ell(c, 596, 416, 30, 24, '#ff8a5c');
  for (let i = 0; i < 5; i++) curve(c, [[576 + i * 10, 400], [580 + i * 10, 416], [576 + i * 10, 430]], 'rgba(160,70,40,0.6)', 3.4);
  ell(c, 262, 424, 36, 20, '#ff7eb6');
  const anr = rng(281);
  for (let i = 0; i < 18; i++) curve(c, [[236 + anr() * 52, 414], [232 + anr() * 60, 392 - anr() * 14]], '#ff9ec9', 4.4);
  // seaweed
  const sw = d('seaweed') ? '#ff8a2e' : '#2e9e57';
  for (let i = 0; i < 5; i++) {
    const x = 576 + i * 13;
    curve(c, [[x, 440], [x - 12, 392], [x + 10, 348], [x - 6, 306 + i * 9]], shade(sw, i * 8 - 12), 9);
  }
  for (let i = 0; i < 3; i++) curve(c, [[24 + i * 14, 440], [12 + i * 14, 398], [32 + i * 14, 362]], '#2e9e57', 8);
  // starfish + shells
  const star = (x, y, s, col) => {
    c.save(); c.translate(x, y); c.rotate(0.4);
    for (let i = 0; i < 5; i++) {
      c.save(); c.rotate(i * Math.PI * 2 / 5);
      ell(c, 0, -17 * s, 8.5 * s, 19 * s, col);
      c.restore();
    }
    circ(c, 0, 0, 11 * s, shade(col, 26));
    for (let i = 0; i < 7; i++) circ(c, (i % 3 - 1) * 8 * s, ((i / 3) | 0 - 1) * 8 * s, 2 * s, 'rgba(255,255,255,0.75)');
    c.restore();
  };
  star(322, 412, 1.05, d('starfish') ? '#2a6ad6' : '#ff8a3d');
  star(428, 428, 0.7, '#ff5d8c');
  ell(c, 226, 430, 15, 10, '#ffb7d5'); ell(c, 392, 420, 12, 8, '#ffffff');
  // bubbles everywhere
  const br2 = rng(283);
  for (let i = 0; i < 26; i++) {
    const x = br2() * PW, y = br2() * 380, r = 2 + br2() * 5;
    circ(c, x, y, r, 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0.7)', 1.4);
  }
  vignette(c, 0.22);
}

export const PAINTERS_B = { paris, safari, alpine, harbour, canyon, coral };
