// Scene painters, postcards 1-6. Each painter takes (c, V) where V is the set
// of active difference ids (empty for the original, full for the copy) and
// paints in 640x440 postcard space. Changed objects sit exactly on the anchor
// coordinates declared in diffs.js.

import { PW, PH, INK, rng, shade, vgrad, glow } from './palette.js';
import {
  circ, ell, poly, rr, line, curve, shadow, sky, vignette, grain, sun, moon,
  stars, cloud, birds, ridge, hills, water, pine, palm, litWindow, lamp,
  person, cat, cornerBranch, rocks, meadow, sign, awning,
} from './paint.js';

/* ---------------- 1. Kyoto Pagoda Dawn ---------------- */
export function kyoto(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#6a439e'], [0.38, '#e86a92'], [0.66, '#ffb36b'], [1, '#ffd9a0']]);
  stars(c, 5, 26, 110);
  sun(c, 104, 74, d('sun') ? 21 : 35, '#ffd94d', '#ff8a3d');
  cloud(c, 210, 56, 0.8, '#ffd9e2', 0.85); cloud(c, 560, 44, 0.65, '#ffe3ec', 0.8);
  // Mount Fuji, snowcap optional
  poly(c, [[348, 302], [468, 108], [592, 302]], '#5f74c4', INK, 3);
  poly(c, [[468, 108], [592, 302], [468, 302]], '#4a5da8');
  curve(c, [[400, 210], [440, 250], [428, 302]], 'rgba(255,255,255,0.25)', 7);
  curve(c, [[520, 190], [545, 245], [560, 302]], 'rgba(30,30,80,0.25)', 7);
  if (!d('fuji')) poly(c, [[432, 156], [468, 108], [506, 156], [488, 142], [472, 158], [456, 140], [444, 154]], '#f6faff', INK, 2.4);
  hills(c, 296, 34, '#3d6b8a', 13);
  hills(c, 322, 26, '#2e5d5a', 17);
  // cranes
  birds(c, [[356, 52, 1.2], [392, 70, 1]], '#3a2450');
  if (d('cranes')) birds(c, [[428, 62, 1.3], [466, 44, 1.05]], '#3a2450');
  // ground + pond
  c.fillStyle = vgrad(c, 330, 110, [[0, '#4a9e5f'], [1, '#2e7048']]); c.fillRect(0, 330, PW, 110);
  meadow(c, 21, 336, 44, '#2e8b4a', ['#ffb7d5', '#ffffff', '#ffd94d']);
  ell(c, 386, 420, 238, 36, '#2a7ab8');
  ell(c, 386, 416, 226, 31, '#3d9bd6');
  const r = rng(23);
  for (let i = 0; i < 22; i++) curve(c, [[180 + r() * 400, 402 + r() * 30], [206 + r() * 400, 400 + r() * 30]], 'rgba(255,255,255,0.5)', 2);
  // koi
  const koi = (x, y, s, col) => { ell(c, x, y, 17 * s, 7 * s, col); poly(c, [[x - 15 * s, y], [x - 27 * s, y - 8 * s], [x - 27 * s, y + 8 * s]], shade(col, -24)); circ(c, x + 10 * s, y - 2 * s, 1.8 * s, INK); };
  koi(272, 422, 0.9, '#ff8a3d'); koi(520, 428, 0.8, '#ffffff'); koi(468, 406, 0.7, '#ff5d5d');
  if (d('koi')) koi(428, 414, 1.9, '#ffc53d');
  // arched pond bridge
  const bc = d('bridge') ? '#2e9e57' : '#d63a2e';
  c.beginPath(); c.arc(352, 456, 100, Math.PI * 1.08, Math.PI * 1.92);
  c.lineWidth = 16; c.strokeStyle = bc; c.stroke();
  c.beginPath(); c.arc(352, 456, 100, Math.PI * 1.08, Math.PI * 1.92);
  c.lineWidth = 5; c.strokeStyle = shade(bc, 42); c.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.14 + i * 0.12), x = 352 + Math.cos(a) * 100, y = 456 + Math.sin(a) * 100;
    line(c, x, y - 4, x, y - 25, shade(bc, -36), 5);
    circ(c, x, y - 27, 4.5, '#ffd94d', INK, 1.6);
  }
  c.beginPath(); c.arc(352, 456, 100, Math.PI * 1.1, Math.PI * 1.9);
  c.lineWidth = 4; c.strokeStyle = shade(bc, -40); c.stroke();
  // torii gate (left)
  const tc = d('torii') ? '#8a3ffc' : '#e03a2a';
  shadow(c, 88, 396, 62);
  rr(c, 44, 262, 15, 132, 5, tc, INK, 3); rr(c, 117, 262, 15, 132, 5, tc, INK, 3);
  curve(c, [[16, 238], [88, 224], [160, 238]], tc, 19);
  curve(c, [[16, 232], [88, 218], [160, 232]], shade(tc, 34), 6);
  rr(c, 34, 282, 108, 13, 5, tc, INK, 3);
  rr(c, 81, 240, 14, 44, 4, shade(tc, -26), INK, 2.4);
  // five-storey pagoda (centre)
  shadow(c, 252, 372, 96);
  const tiers = [[150, 330], [132, 272], [114, 216], [96, 162], [78, 112]];
  tiers.forEach(([w, y], i) => {
    rr(c, 252 - w * 0.32, y - 34, w * 0.64, 40, 3, i % 2 ? '#f2e2c4' : '#e8d3ac', INK, 2.6);
    litWindow(c, 252 - 11, y - 28, 22, 26, true);
    const roofCol = i === 4 && d('roof') ? '#12b5a5' : '#c73e2e';
    poly(c, [[252 - w / 2 - 14, y - 30], [252 - w * 0.3, y - 58], [252 + w * 0.3, y - 58], [252 + w / 2 + 14, y - 30],
             [252 + w * 0.32, y - 40], [252 - w * 0.32, y - 40]], roofCol, INK, 3);
    line(c, 252 - w * 0.3, y - 58, 252 + w * 0.3, y - 58, shade(roofCol, 44), 4);
  });
  line(c, 252, 54, 252, 22, '#8a6a2a', 5);
  circ(c, 252, 20, 7, '#ffc53d', INK, 2.4); circ(c, 252, 34, 5, '#ffc53d', INK, 2);
  sign(c, 252, 200, 96, 30, d('banner') ? 'OSAKA' : 'KYOTO', '#5a2d6e', '#ffe9a8');
  // cherry tree (right)
  shadow(c, 548, 376, 66);
  curve(c, [[548, 374], [540, 300], [516, 248]], '#5a3a2a', 15);
  curve(c, [[542, 306], [576, 262], [604, 244]], '#5a3a2a', 9);
  curve(c, [[540, 316], [508, 286], [482, 276]], '#5a3a2a', 8);
  const bl = d('blossom') ? '#ff8a3d' : '#ffb7d5';
  const blobs = [[548, 168, 62], [492, 204, 42], [602, 202, 44], [520, 128, 40], [584, 130, 38]];
  for (const [x, y, rr2] of blobs) circ(c, x, y, rr2, shade(bl, -18), INK, 3);
  for (const [x, y, rr2] of blobs) circ(c, x - 12, y - 13, rr2 * 0.58, shade(bl, 30));
  const pr = rng(29);
  for (let i = 0; i < 34; i++) ell(c, 470 + pr() * 165, 120 + pr() * 220, 5, 3.4, bl, pr() * 3);
  // stone lanterns
  const lantern = (x, y, lit) => {
    shadow(c, x, y + 34, 24);
    rr(c, x - 6, y, 12, 34, 3, '#8a8fa3', INK, 2.4);
    rr(c, x - 17, y - 8, 34, 10, 3, '#767c92', INK, 2.4);
    if (lit) { c.fillStyle = glow(c, x, y - 26, 46, 'rgba(255,214,110,0.8)'); c.fillRect(x - 46, y - 72, 92, 92); }
    rr(c, x - 14, y - 40, 28, 30, 4, lit ? '#ffd94d' : '#3a415e', INK, 2.6);
    poly(c, [[x - 24, y - 40], [x, y - 60], [x + 24, y - 40]], '#5a6076', INK, 2.6);
    circ(c, x, y - 64, 5, '#5a6076', INK, 2);
  };
  lantern(150, 352, !d('lantern'));
  lantern(472, 360, true);
  rocks(c, 596, 440, 1.05, '#7a7288');
  cornerBranch(c, -1, '#7a4a6e', '#ffb7d5');
  grain(c, 31, 260, 0, 0, PW, PH, '#ffffff', 0.05);
  vignette(c, 0.2);
}

/* ---------------- 2. Venice Canal Noon ---------------- */
export function venice(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#3d8fe0'], [0.55, '#7ac2f2'], [1, '#c9ecff']]);
  sun(c, 584, 58, 27);
  cloud(c, 130, 52, 0.85); cloud(c, 400, 38, 0.65); cloud(c, 268, 84, 0.5, '#ffffff', 0.85);
  birds(c, [[196, 66, 1], [232, 50, 0.85]], '#2a3a5e');
  // campanile + dome silhouettes behind the palazzi
  rr(c, 206, 66, 34, 190, 3, '#c96a4a', INK, 2.6);
  poly(c, [[200, 70], [223, 30], [246, 70]], '#2e8b7a', INK, 2.6);
  litWindow(c, 214, 84, 18, 30, false, '#7a3a26');
  c.beginPath(); c.arc(486, 150, 52, Math.PI, 0); c.fillStyle = '#3d9e8a'; c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  line(c, 486, 98, 486, 76, INK, 4); circ(c, 486, 72, 5, '#ffc53d', INK, 2);
  // palazzi row
  const houses = [
    [8, 96, 104, '#f2a65a'], [112, 76, 118, d('palazzo') ? '#ffd94d' : '#f28bb4'],
    [230, 92, 108, '#f7e3b0'], [338, 70, 96, '#a8d8c8'], [434, 86, 100, '#f2b183'],
    [534, 66, 106, '#e88ca0'],
  ];
  for (const [x, y, w, col] of houses) {
    rr(c, x, y, w, 316 - y, 3, col, INK, 3);
    poly(c, [[x - 6, y + 4], [x + w / 2, y - 26], [x + w + 6, y + 4]], '#b04a32', INK, 3);
    for (let fy = y + 26; fy < 296; fy += 52) for (let fx = x + 14; fx < x + w - 22; fx += 36) {
      const shut = x === 230 && fy < y + 40;
      const sc = shut && d('shutters') ? '#e03a2a' : '#2e8b7a';
      rr(c, fx - 9, fy, 8, 30, 2, sc, INK, 1.8); rr(c, fx + 19, fy, 8, 30, 2, sc, INK, 1.8);
      c.beginPath(); c.moveTo(fx, fy + 30); c.lineTo(fx, fy + 9); c.arc(fx + 9, fy + 9, 9, Math.PI, 0);
      c.lineTo(fx + 18, fy + 30); c.closePath();
      c.fillStyle = '#bfe8ff'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
      line(c, fx + 9, fy, fx + 9, fy + 30, INK, 1.6);
    }
    grain(c, x, 60, x, y, w, 316 - y, '#7a4a2a', 0.08);
  }
  // laundry line
  curve(c, [[398, 104], [452, 122], [512, 102]], INK, 2.4);
  const shirt = (x, y, col) => { rr(c, x - 15, y, 30, 34, 4, col, INK, 2.4); rr(c, x - 23, y + 2, 10, 16, 3, col, INK, 2); rr(c, x + 13, y + 2, 10, 16, 3, col, INK, 2); };
  shirt(416, 108, '#ffffff');
  if (!d('laundry')) shirt(452, 114, '#ff5d5d');
  shirt(490, 106, '#3d9bd6');
  rr(c, 528, 100, 26, 20, 3, '#ffd94d', INK, 2.2);
  sign(c, 540, 198, 118, 30, d('sign') ? 'NAPOLI' : 'VENEZIA', '#2e5d8a', '#ffffff');
  // cafe awning + door (left)
  awning(c, 36, 238, 122, 26, d('awning') ? '#2e9e57' : '#e03a2a');
  rr(c, 52, 272, 40, 44, 4, '#7a4a22', INK, 2.6); litWindow(c, 104, 274, 36, 34, true);
  // canal
  water(c, 312, 128, '#2a9db8', '#166b8a', 41);
  const rrfl = rng(43);
  for (let i = 0; i < 30; i++) {
    const x = rrfl() * PW;
    c.globalAlpha = 0.16 + rrfl() * 0.2;
    rr(c, x, 316 + rrfl() * 30, 7, 26 + rrfl() * 44, 3, ['#f28bb4', '#ffd94d', '#ffffff', '#7ac2f2'][i % 4]);
  }
  c.globalAlpha = 1;
  // stone bridge
  c.beginPath(); c.arc(330, 392, 128, Math.PI * 1.12, Math.PI * 1.88);
  c.lineWidth = 34; c.strokeStyle = '#e8dcc4'; c.stroke();
  c.beginPath(); c.arc(330, 392, 128, Math.PI * 1.12, Math.PI * 1.88);
  c.lineWidth = 34; c.strokeStyle = 'rgba(122,90,50,0.18)'; c.setLineDash([16, 10]); c.stroke(); c.setLineDash([]);
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.16 + i * 0.085), x = 330 + Math.cos(a) * 128, y = 392 + Math.sin(a) * 128;
    line(c, x, y - 14, x, y - 38, '#c9b896', 5);
  }
  c.beginPath(); c.arc(330, 392, 128, Math.PI * 1.13, Math.PI * 1.87);
  c.lineWidth = 5; c.strokeStyle = '#a8906a'; c.stroke();
  lamp(c, 330, 262, 0.62, !d('lamp'));
  if (!d('cat')) cat(c, 396, 272, 0.85, '#e8862e');
  // gondola
  shadow(c, 330, 402, 150, 13, 0.3);
  curve(c, [[196, 372], [280, 398], [420, 396], [478, 362]], INK, 17);
  curve(c, [[196, 368], [280, 392], [420, 390], [478, 358]], '#3a3a4e', 7);
  poly(c, [[478, 362], [496, 330], [486, 326], [466, 354]], '#c9d4e2', INK, 2.4);
  poly(c, [[196, 372], [182, 344], [192, 340], [206, 362]], '#c9d4e2', INK, 2.4);
  rr(c, 336, 352, 64, 26, 9, d('seat') ? '#2a6ad6' : '#d63a2e', INK, 3);
  rr(c, 344, 338, 48, 18, 8, shade(d('seat') ? '#2a6ad6' : '#d63a2e', 30), INK, 2.6);
  circ(c, 368, 364, 7, '#ffc53d', INK, 2);
  // gondolier
  const gs = d('gondolier') ? '#2e9e57' : '#e03a2a';
  line(c, 292, 352, 284, 384, '#2a2a3e', 8); line(c, 298, 352, 308, 382, '#2a2a3e', 8);
  rr(c, 280, 306, 26, 48, 8, '#ffffff', INK, 2.6);
  for (let i = 0; i < 4; i++) rr(c, 280, 312 + i * 11, 26, 6, 2, gs);
  line(c, 304, 318, 332, 348, '#f2b98a', 7);
  line(c, 332, 348, 268, 404, '#8a5a34', 5);
  circ(c, 293, 292, 12, '#f2b98a', INK, 2.4);
  ell(c, 293, 282, 19, 5, '#f2d492'); rr(c, 283, 268, 20, 13, 5, '#f2d492', INK, 2.2);
  rr(c, 283, 276, 20, 6, 2, '#d63a2e');
  // mooring poles
  const pole = (x, y, col) => {
    for (let i = 0; i < 6; i++) rr(c, x - 7, y + i * 15, 14, 15, 3, i % 2 ? '#ffffff' : col, INK, 2);
    circ(c, x, y - 4, 8, '#ffc53d', INK, 2.2);
  };
  pole(542, 316, d('poles') ? '#e03a2a' : '#2a6ad6');
  pole(584, 330, d('poles') ? '#e03a2a' : '#2a6ad6');
  pole(84, 344, '#2a6ad6');
  vignette(c, 0.16);
}

/* ---------------- 3. Sahara Caravan Dusk ---------------- */
function camel(c, x, y, s, saddle) {
  shadow(c, x, y + 4, 52 * s);
  line(c, x - 34 * s, y - 44 * s, x - 38 * s, y, '#b57a42', 9 * s);
  line(c, x - 20 * s, y - 44 * s, x - 14 * s, y, '#c98a4e', 9 * s);
  line(c, x + 26 * s, y - 44 * s, x + 22 * s, y, '#b57a42', 9 * s);
  line(c, x + 38 * s, y - 44 * s, x + 44 * s, y, '#c98a4e', 9 * s);
  ell(c, x, y - 58 * s, 50 * s, 24 * s, '#d99a58');
  c.beginPath(); c.ellipse(x, y - 58 * s, 50 * s, 24 * s, 0, 0, Math.PI * 2);
  c.lineWidth = 2.6 * s; c.strokeStyle = 'rgba(90,50,20,0.65)'; c.stroke();
  ell(c, x - 16 * s, y - 82 * s, 19 * s, 17 * s, '#d99a58');
  ell(c, x + 17 * s, y - 82 * s, 19 * s, 17 * s, '#e0a562');
  curve(c, [[x + 42 * s, y - 66 * s], [x + 62 * s, y - 92 * s], [x + 70 * s, y - 112 * s]], '#d99a58', 15 * s);
  ell(c, x + 78 * s, y - 114 * s, 15 * s, 9 * s, '#e0a562', 0.25);
  circ(c, x + 72 * s, y - 118 * s, 2.4 * s, INK);
  poly(c, [[x + 62 * s, y - 122 * s], [x + 66 * s, y - 134 * s], [x + 72 * s, y - 122 * s]], '#c98a4e', INK, 1.8);
  curve(c, [[x - 48 * s, y - 64 * s], [x - 58 * s, y - 40 * s], [x - 54 * s, y - 22 * s]], '#b57a42', 5 * s);
  rr(c, x - 24 * s, y - 92 * s, 48 * s, 30 * s, 7 * s, saddle, INK, 2.6);
  rr(c, x - 24 * s, y - 92 * s, 48 * s, 9 * s, 4 * s, shade(saddle, 40));
  for (let i = 0; i < 5; i++) line(c, x - 18 * s + i * 10 * s, y - 62 * s, x - 18 * s + i * 10 * s, y - 52 * s, '#ffd94d', 3 * s);
  ell(c, x - 6 * s, y - 66 * s, 34 * s, 13 * s, 'rgba(255,220,170,0.35)');
}
export function sahara(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#3a2a6e'], [0.4, '#b04a7a'], [0.72, '#ff8a4d'], [1, '#ffc46b']]);
  stars(c, 53, 30, 120);
  cloud(c, 150, 128, 0.85, '#f2a8c8', 0.75); cloud(c, 300, 66, 0.6, '#e88cb8', 0.7);
  sun(c, 470, 150, d('sun') ? 50 : 86, '#ffb347', '#ff6a2e', false);
  birds(c, [[120, 70, 1.1], [156, 54, 0.9]], '#3a2450');
  if (d('birds')) birds(c, [[180, 88, 1.25], [222, 70, 1]], '#3a2450');
  // layered dunes
  const dune = (y, amp, col, seed) => {
    const r = rng(seed);
    c.beginPath(); c.moveTo(-10, PH); c.lineTo(-10, y);
    let x = -10;
    while (x < PW + 80) { const nx = x + 150 + r() * 110; c.quadraticCurveTo(x + 80, y - amp * (0.5 + r()), nx, y + (r() - 0.5) * 22); x = nx; }
    c.lineTo(PW + 10, PH); c.closePath(); c.fillStyle = col; c.fill();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,230,180,0.55)'; c.stroke();
  };
  dune(238, 56, '#c96a4a', 59);
  dune(292, 48, '#e08a4e', 61);
  if (!d('shrub')) {
    for (let i = 0; i < 7; i++) curve(c, [[292, 262], [292 + (i - 3) * 9, 242], [292 + (i - 3) * 15, 228 + Math.abs(i - 3) * 5]], '#5a6e2e', 3.6);
    circ(c, 292, 236, 6.5, '#8aa83e');
    circ(c, 278, 246, 4.5, '#a8c85e'); circ(c, 306, 246, 4.5, '#a8c85e');
  }
  dune(352, 40, '#f0a65c', 67);
  grain(c, 71, 420, 0, 300, PW, 140, '#a85a2a', 0.14);
  grain(c, 73, 260, 0, 300, PW, 140, '#ffe3b0', 0.2);
  // oasis
  ell(c, 112, 398, 92, 30, '#3f9e57');
  ell(c, 112, 394, 74, 24, d('pond') ? '#3fae5a' : '#2ab8d6');
  ell(c, 92, 388, 34, 10, 'rgba(255,255,255,0.45)');
  if (!d('palm')) palm(c, 72, 386, 1.05, 1);
  palm(c, 158, 392, 0.85, -1);
  rocks(c, 196, 424, 0.8, '#a87a5a');
  // caravan
  person(c, 164, 386, 1.05, d('robe') ? '#d63a2e' : '#12a5a5', '#f2e2c4', '#c98a5e', '#ffffff', true);
  curve(c, [[182, 330], [206, 322], [222, 330]], INK, 2.6);
  camel(c, 250, 398, 1.04, d('saddle') ? '#8a3ffc' : '#d63a2e');
  camel(c, 334, 410, 0.9, '#12a5a5');
  if (!d('camel')) camel(c, 390, 394, 0.74, '#ffc53d');
  // tents + campfire
  const tent = (x, y, s, col) => {
    shadow(c, x, y + 3, 62 * s);
    poly(c, [[x - 58 * s, y], [x, y - 76 * s], [x + 58 * s, y]], col, INK, 3);
    poly(c, [[x, y - 76 * s], [x + 58 * s, y], [x + 18 * s, y]], shade(col, -30));
    for (let i = 1; i < 4; i++) line(c, x - 58 * s + i * 29 * s, y - i * 0, x - 58 * s + i * 29 * s + 20 * s, y - 40 * s, 'rgba(255,255,255,0.35)', 4 * s);
    poly(c, [[x - 17 * s, y], [x, y - 44 * s], [x + 17 * s, y]], '#3a2450', INK, 2.6);
    c.fillStyle = glow(c, x, y - 16 * s, 30 * s, 'rgba(255,190,90,0.65)');
    c.fillRect(x - 32 * s, y - 48 * s, 64 * s, 64 * s);
  };
  tent(466, 404, 0.72, '#e8dcc4');
  tent(540, 402, 1.02, d('tent') ? '#12a5a5' : '#d66a2e');
  line(c, 540, 326, 540, 282, '#6b4630', 4);
  if (!d('flag')) poly(c, [[540, 282], [574, 292], [540, 304]], '#d63a2e', INK, 2.4);
  circ(c, 496, 416, 9, '#ff8a3d'); circ(c, 496, 410, 6, '#ffd94d');
  c.fillStyle = glow(c, 496, 412, 40, 'rgba(255,150,60,0.6)'); c.fillRect(456, 372, 80, 80);
  line(c, 482, 424, 510, 424, '#6b4630', 5); line(c, 486, 428, 506, 418, '#6b4630', 5);
  // footprints trailing off
  const fr = rng(79);
  for (let i = 0; i < 16; i++) ell(c, 60 + i * 34 + fr() * 8, 428 - Math.sin(i * 0.7) * 7, 6, 3, 'rgba(150,80,40,0.4)', 0.4);
  vignette(c, 0.22);
}

/* ---------------- 4. Arctic Aurora Night ---------------- */
export function arctic(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#070d2c'], [0.55, '#16265c'], [1, '#2a4a7a']]);
  stars(c, 83, 130, 300);
  if (!d('star')) {
    c.fillStyle = glow(c, 118, 68, 34, 'rgba(255,246,200,0.85)'); c.fillRect(84, 34, 68, 68);
    poly(c, [[118, 42], [124, 62], [144, 68], [124, 74], [118, 94], [112, 74], [92, 68], [112, 62]], '#fff6c9', '#e8d488', 2);
  }
  // aurora ribbons
  const aur = d('aurora') ? ['rgba(190,90,255,', 'rgba(255,110,200,', 'rgba(130,80,255,']
                          : ['rgba(60,255,170,', 'rgba(80,220,255,', 'rgba(140,255,190,'];
  for (let b = 0; b < 3; b++) {
    c.beginPath();
    for (let x = -10; x <= PW + 10; x += 14) {
      const y = 52 + b * 30 + Math.sin(x * 0.012 + b * 1.7) * 26;
      x === -10 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    for (let x = PW + 10; x >= -10; x -= 14) {
      const y = 52 + b * 30 + Math.sin(x * 0.012 + b * 1.7) * 26 + 44 - b * 8;
      c.lineTo(x, y);
    }
    c.closePath();
    const g = vgrad(c, 20 + b * 30, 110, [[0, aur[b] + '0.55)'], [1, aur[b] + '0)']]);
    c.fillStyle = g; c.fill();
  }
  // fine vertical rays shimmering inside the ribbons
  const rayR = rng(91);
  for (let i = 0; i < 46; i++) {
    const x = rayR() * PW, y = 40 + Math.sin(x * 0.012) * 26 + rayR() * 60;
    line(c, x, y, x - 4, y + 26 + rayR() * 30, aur[i % 3] + '0.35)', 2.4);
  }
  moon(c, 548, 74, 30, d('moon'));
  ridge(c, 89, 300, 120, '#33507e', true);
  ridge(c, 97, 330, 74, '#47689c', true);
  // pine forest
  for (let i = 0; i < 9; i++) pine(c, 26 + i * 74 + (i % 3) * 12, 352, 0.72 + (i % 4) * 0.13, '#17456b', true);
  if (!d('owl')) {
    ell(c, 566, 252, 13, 17, '#8a6a4a'); circ(c, 566, 234, 11, '#a8825e', INK, 2.2);
    circ(c, 561, 233, 4.6, '#ffffff'); circ(c, 571, 233, 4.6, '#ffffff');
    circ(c, 561, 233, 2.2, INK); circ(c, 571, 233, 2.2, INK);
    poly(c, [[562, 240], [570, 240], [566, 246]], '#ffb347');
    poly(c, [[556, 226], [558, 216], [562, 225]], '#8a6a4a'); poly(c, [[576, 226], [574, 216], [570, 225]], '#8a6a4a');
  }
  // snowfield
  c.fillStyle = vgrad(c, 330, 110, [[0, '#eaf4ff'], [1, '#bcd6f2']]); c.fillRect(0, 330, PW, 110);
  hills(c, 352, 16, '#dcecfb', 101);
  grain(c, 103, 300, 0, 336, PW, 104, '#ffffff', 0.5, 2.6);
  // igloo
  shadow(c, 182, 386, 96);
  c.beginPath(); c.arc(182, 384, 88, Math.PI, 0); c.closePath();
  c.fillStyle = vgrad(c, 296, 90, [[0, '#ffffff'], [1, '#c4dcf4']]); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(182, 384, 88 - i * 22, Math.PI, 0); c.lineWidth = 2.4; c.strokeStyle = 'rgba(120,160,210,0.7)'; c.stroke(); }
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i + 0.5) * Math.PI / 7;
    line(c, 182 + Math.cos(a) * 44, 384 + Math.sin(a) * 44, 182 + Math.cos(a) * 88, 384 + Math.sin(a) * 88, 'rgba(120,160,210,0.55)', 2.2);
  }
  rr(c, 172, 272, 20, 26, 4, '#9ab8d8', INK, 2.4);
  if (!d('smoke')) for (let i = 0; i < 4; i++) circ(c, 182 + i * 9, 258 - i * 17, 8 + i * 4, `rgba(240,246,255,${0.75 - i * 0.14})`);
  // door tunnel with warm glow
  if (!d('door')) { c.fillStyle = glow(c, 182, 356, 62, 'rgba(255,196,90,0.8)'); c.fillRect(120, 294, 124, 124); }
  c.beginPath(); c.arc(182, 386, 34, Math.PI, 0); c.closePath();
  c.fillStyle = d('door') ? '#33415e' : '#ffb347'; c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.arc(182, 386, 22, Math.PI, 0); c.closePath();
  c.fillStyle = d('door') ? '#232c44' : '#ffd94d'; c.fill();
  // snowman
  shadow(c, 84, 424, 36);
  circ(c, 84, 402, 27, '#ffffff', INK, 2.6); circ(c, 84, 362, 19, '#ffffff', INK, 2.6);
  circ(c, 77, 358, 2.4, INK); circ(c, 91, 358, 2.4, INK);
  poly(c, [[84, 362], [106, 367], [84, 370]], '#ff8a3d', INK, 1.8);
  rr(c, 66, 376, 36, 11, 5, d('scarf') ? '#2e9e57' : '#d63a2e', INK, 2.2);
  rr(c, 92, 384, 11, 26, 4, d('scarf') ? '#2e9e57' : '#d63a2e', INK, 2.2);
  line(c, 62, 396, 38, 378, '#6b4630', 4); line(c, 106, 396, 130, 380, '#6b4630', 4);
  circ(c, 84, 396, 3, INK); circ(c, 84, 408, 3, INK);
  // sled + dogs
  const dog = (x, y, s, col) => {
    shadow(c, x, y + 3, 30 * s);
    line(c, x - 20 * s, y - 18 * s, x - 24 * s, y, col, 7 * s);
    line(c, x + 16 * s, y - 18 * s, x + 20 * s, y, col, 7 * s);
    ell(c, x, y - 26 * s, 30 * s, 15 * s, col);
    ell(c, x + 2 * s, y - 20 * s, 24 * s, 10 * s, '#ffffff');
    circ(c, x + 32 * s, y - 38 * s, 12 * s, col, INK, 2.2);
    ell(c, x + 42 * s, y - 33 * s, 9 * s, 6 * s, '#ffffff');
    circ(c, x + 50 * s, y - 35 * s, 2.6 * s, INK); circ(c, x + 34 * s, y - 41 * s, 2.2 * s, INK);
    poly(c, [[x + 24 * s, y - 46 * s], [x + 27 * s, y - 58 * s], [x + 33 * s, y - 47 * s]], col, INK, 1.8);
    curve(c, [[x - 28 * s, y - 32 * s], [x - 44 * s, y - 48 * s], [x - 38 * s, y - 60 * s]], col, 8 * s);
    rr(c, x + 18 * s, y - 34 * s, 10 * s, 14 * s, 3 * s, '#d63a2e', INK, 1.8);
  };
  dog(268, 404, 0.92, '#5a6a8a');
  if (!d('dog')) dog(322, 396, 0.92, '#8a6a4a');
  line(c, 300, 372, 392, 386, '#8a5a34', 3); line(c, 352, 368, 398, 384, '#8a5a34', 3);
  shadow(c, 430, 408, 66);
  curve(c, [[372, 402], [470, 402], [496, 384]], '#6b4630', 7);
  rr(c, 388, 356, 84, 34, 8, d('sled') ? '#d63a2e' : '#12a5a5', INK, 3);
  rr(c, 388, 356, 84, 11, 5, shade(d('sled') ? '#d63a2e' : '#12a5a5', 42));
  rr(c, 402, 330, 52, 30, 8, '#e8b34a', INK, 2.6);
  line(c, 402, 345, 454, 345, '#b57a2a', 4);
  lamp(c, 486, 404, 0.55, true);
  // fox
  if (!d('fox')) {
    shadow(c, 536, 428, 42);
    ell(c, 536, 404, 32, 20, '#e8762e');
    circ(c, 508, 385, 16, '#e8762e', INK, 2.4);
    poly(c, [[497, 375], [495, 356], [508, 368]], '#e8762e', INK, 2);
    poly(c, [[515, 373], [521, 355], [526, 371]], '#e8762e', INK, 2);
    ell(c, 497, 393, 11, 7.5, '#ffffff'); circ(c, 488, 391, 3.2, INK); circ(c, 508, 383, 2.6, INK);
    curve(c, [[564, 406], [594, 398], [596, 376]], '#e8762e', 16);
    circ(c, 596, 374, 11, '#ffffff');
    line(c, 519, 418, 517, 430, '#c95f22', 7.5); line(c, 549, 418, 551, 430, '#c95f22', 7.5);
  }
  pine(c, 616, 448, 1.25, '#123a5c', true);
  vignette(c, 0.26);
}

/* ---------------- 5. Santorini Cliff Morning ---------------- */
export function santorini(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#4a9be0'], [0.5, '#8fd0f5'], [1, '#ffe3c2']]);
  sun(c, 76, 66, 30);
  cloud(c, 250, 48, 0.8); cloud(c, 520, 40, 0.6, '#ffffff', 0.9);
  birds(c, [[180, 92, 1], [216, 76, 0.85]], '#2a4a6e');
  // distant caldera island + sea
  poly(c, [[430, 356], [520, 306], [640, 340], [640, 380], [430, 380]], '#7a6a9e');
  water(c, 352, 88, '#2a9bd6', '#1468a8', 107);
  // cliff mass
  poly(c, [[0, 440], [0, 268], [90, 232], [230, 252], [380, 300], [452, 356], [470, 440]], '#b07a5e', INK, 3);
  // horizontal rock strata + terraced white retaining walls
  const strata = ['#c48a66', '#a56e50', '#bd8260', '#9a6248', '#c48a66'];
  strata.forEach((col, i) => {
    const y = 292 + i * 30;
    poly(c, [[0, y + 22], [120 + i * 26, y], [330 + i * 14, y + 16], [452 - i * 8, y + 40], [462, 440], [0, 440]], col);
  });
  for (let i = 0; i < 4; i++) {
    const y = 318 + i * 32;
    curve(c, [[6, y], [150, y - 12], [320, y + 4], [448, y + 22]], 'rgba(255,246,227,0.75)', 5);
    curve(c, [[6, y + 5], [150, y - 7], [320, y + 9], [448, y + 27]], 'rgba(90,50,40,0.4)', 2.4);
  }
  const cr = rng(109);
  for (let i = 0; i < 40; i++) ell(c, cr() * 440, 272 + cr() * 158, 12 + cr() * 18, 5 + cr() * 5, i % 3 ? 'rgba(90,50,40,0.22)' : 'rgba(255,230,200,0.28)');
  for (let i = 0; i < 16; i++) circ(c, 20 + cr() * 410, 300 + cr() * 128, 5 + cr() * 6, i % 2 ? '#5a9e4e' : '#e83e8c');
  // white cubic houses stacked on the cliff
  const house = (x, y, w, h, col = '#ffffff') => {
    shadow(c, x + w / 2, y + h + 3, w * 0.55, 7, 0.2);
    rr(c, x, y, w, h, 6, col, INK, 2.8);
    rr(c, x, y, w, 10, 5, shade(col === '#ffffff' ? '#dfe9f5' : col, -14));
    rr(c, x + w / 2 - 11, y + h - 34, 22, 34, 9, '#2a6ad6', INK, 2.4);
    litWindow(c, x + 10, y + 16, 17, 21, false, '#2a4a7a');
    if (w > 78) litWindow(c, x + w - 27, y + 16, 17, 21, false, '#2a4a7a');
  };
  house(36, 196, 92, 66);
  house(140, 222, 96, 68, d('house') ? '#ffb7d5' : '#ffffff');
  house(392, 248, 88, 62);
  house(96, 286, 84, 58);
  house(316, 292, 80, 56);
  // main church with big dome
  rr(c, 248, 176, 104, 84, 8, '#ffffff', INK, 3);
  rr(c, 288, 216, 24, 44, 11, '#2a6ad6', INK, 2.6);
  litWindow(c, 262, 196, 18, 24, false, '#2a4a7a'); litWindow(c, 320, 196, 18, 24, false, '#2a4a7a');
  c.beginPath(); c.arc(300, 178, 46, Math.PI, 0); c.closePath();
  c.fillStyle = d('dome') ? '#d63a2e' : '#1e6fd6'; c.fill();
  c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.arc(284, 162, 26, Math.PI * 1.05, Math.PI * 1.55);
  c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,0.55)'; c.stroke();
  rr(c, 292, 116, 16, 20, 3, '#ffffff', INK, 2.4);
  if (!d('cross')) { line(c, 300, 116, 300, 92, '#8a6a2a', 5); line(c, 290, 102, 310, 102, '#8a6a2a', 5); }
  // small side dome
  c.beginPath(); c.arc(82, 198, 30, Math.PI, 0); c.closePath();
  c.fillStyle = '#1e6fd6'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  // bell tower
  rr(c, 434, 168, 36, 92, 5, '#ffffff', INK, 2.8);
  poly(c, [[428, 172], [452, 140], [476, 172]], '#1e6fd6', INK, 2.8);
  c.beginPath(); c.moveTo(442, 216); c.lineTo(442, 190); c.arc(452, 190, 10, Math.PI, 0); c.lineTo(462, 216); c.closePath();
  c.fillStyle = '#2a3a5e'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
  if (!d('bell')) {
    poly(c, [[444, 196], [460, 196], [464, 210], [440, 210]], '#ffc53d', INK, 2.2);
    circ(c, 452, 213, 3.4, '#b57a2a');
  }
  // windmill
  poly(c, [[540, 252], [556, 150], [572, 252]], '#ffffff', INK, 2.8);
  poly(c, [[548, 156], [556, 132], [564, 156]], '#b07a5e', INK, 2.4);
  if (!d('windmill')) for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.4;
    line(c, 556, 150, 556 + Math.cos(a) * 40, 150 + Math.sin(a) * 40, '#8a5a34', 4);
    poly(c, [[556 + Math.cos(a) * 22, 150 + Math.sin(a) * 22],
             [556 + Math.cos(a) * 42, 150 + Math.sin(a) * 42],
             [556 + Math.cos(a + 0.5) * 38, 150 + Math.sin(a + 0.5) * 38]], '#f7ecd2', INK, 1.8);
  }
  circ(c, 556, 150, 6, '#8a5a34', INK, 2);
  // cafe terrace + awning
  awning(c, 156, 306, 112, 24, d('awning') ? '#8a3ffc' : '#12a5a5');
  rr(c, 172, 338, 30, 26, 4, '#7a4a22', INK, 2.4);
  ell(c, 238, 356, 26, 7, '#ffffff'); line(c, 238, 356, 238, 378, INK, 4);
  circ(c, 232, 348, 5, '#d63a2e'); circ(c, 246, 348, 5, '#2a6ad6');
  // bougainvillea cascade
  const bg = d('bougainvillea') ? '#ff8a3d' : '#e83e8c';
  const br = rng(113);
  for (let i = 0; i < 46; i++) {
    const x = 478 + br() * 92, y = 262 + br() * 84;
    circ(c, x, y, 8 + br() * 9, shade(bg, (br() - 0.4) * 40));
    if (br() > 0.5) ell(c, x + 8, y + 6, 9, 5, '#2e8b4a', br() * 3);
  }
  curve(c, [[492, 344], [516, 300], [548, 268]], '#5a3a2a', 6);
  // cliff stairs + donkey
  for (let i = 0; i < 7; i++) rr(c, 18 + i * 17, 352 + i * 12, 30, 9, 3, '#e8dcc4', INK, 2);
  if (!d('donkey')) {
    shadow(c, 96, 404, 40);
    ell(c, 96, 376, 34, 19, '#9a8a7a');
    ell(c, 64, 362, 15, 10, '#a89a8a', 0.5);
    poly(c, [[58, 352], [52, 330], [64, 346]], '#9a8a7a', INK, 2);
    poly(c, [[70, 350], [70, 328], [80, 344]], '#9a8a7a', INK, 2);
    circ(c, 60, 360, 2.4, INK);
    line(c, 74, 390, 72, 404, '#8a7a6a', 7); line(c, 112, 390, 114, 404, '#8a7a6a', 7);
    rr(c, 82, 352, 30, 18, 5, '#d63a2e', INK, 2.4);
    curve(c, [[128, 372], [140, 392], [136, 404]], '#8a7a6a', 4);
  }
  // sailboat + extra boat
  const boat = (x, y, s, sailCol) => {
    shadow(c, x, y + 16 * s, 44 * s, 7 * s, 0.3);
    poly(c, [[x - 42 * s, y], [x + 42 * s, y], [x + 28 * s, y + 18 * s], [x - 28 * s, y + 18 * s]], '#7a4a22', INK, 2.6);
    line(c, x, y, x, y - 62 * s, '#5a3a22', 4 * s);
    poly(c, [[x + 3 * s, y - 60 * s], [x + 3 * s, y - 6 * s], [x + 36 * s, y - 6 * s]], sailCol, INK, 2.4);
    poly(c, [[x - 3 * s, y - 54 * s], [x - 3 * s, y - 6 * s], [x - 28 * s, y - 6 * s]], '#ffffff', INK, 2.4);
  };
  boat(382, 392, 1, d('sail') ? '#d63a2e' : '#ffffff');
  if (d('boat')) boat(522, 414, 0.72, '#ffd94d');
  cornerBranch(c, -1, '#2e7d46', '#e83e8c');
  vignette(c, 0.15);
}

/* ---------------- 6. Jungle Temple Rain ---------------- */
export function jungle(c, V) {
  const d = (id) => V.has(id);
  sky(c, [[0, '#9fd8c9'], [0.5, '#5fae94'], [1, '#2e7d6b']]);
  // god rays + distant canopy
  c.save(); c.globalAlpha = 0.16; c.fillStyle = '#fff6c9';
  for (let i = 0; i < 4; i++) poly(c, [[120 + i * 130, 0], [180 + i * 130, 0], [90 + i * 130, 340], [10 + i * 130, 340]], '#fff6c9');
  c.restore();
  const cr = rng(127);
  for (let i = 0; i < 22; i++) circ(c, cr() * PW, 20 + cr() * 130, 34 + cr() * 44, i % 2 ? '#2e7d5a' : '#256b4e');
  for (let i = 0; i < 90; i++) ell(c, cr() * PW, cr() * 170, 10 + cr() * 12, 6 + cr() * 6, i % 3 ? 'rgba(120,220,160,0.35)' : 'rgba(20,70,45,0.4)', cr() * 3);
  hills(c, 300, 60, '#2a6e52', 131);
  // waterfall cliff (right)
  poly(c, [[492, 440], [500, 240], [560, 196], [640, 220], [640, 440]], '#6a7a72', INK, 3);
  poly(c, [[540, 440], [548, 260], [600, 230], [640, 250], [640, 440]], '#57665e');
  const mr = rng(131);
  for (let i = 0; i < 26; i++) ell(c, 502 + mr() * 132, 216 + mr() * 210, 11 + mr() * 15, 6 + mr() * 7, i % 2 ? 'rgba(63,174,90,0.5)' : 'rgba(40,60,50,0.4)', mr() * 3);
  for (let i = 0; i < 7; i++) curve(c, [[512 + i * 18, 224], [506 + i * 19, 290], [516 + i * 17, 356]], 'rgba(46,125,70,0.65)', 3.6);
  const wf = d('waterfall') ? '#12d6c9' : '#eaf7ff';
  rr(c, 522, 238, 40, 158, 12, wf);
  for (let i = 0; i < 6; i++) line(c, 528 + i * 6, 244, 526 + i * 6, 388, d('waterfall') ? '#0a9e94' : '#bfe3f5', 3.4);
  ell(c, 542, 402, 52, 16, 'rgba(255,255,255,0.85)');
  ell(c, 542, 396, 34, 11, '#ffffff');
  // stepped pyramid temple
  shadow(c, 320, 392, 190, 20, 0.3);
  const tiers = [[330, 356], [286, 308], [242, 262], [198, 218], [154, 176]];
  tiers.forEach(([w, y], i) => {
    poly(c, [[320 - w / 2, y + 44], [320 - w / 2 + 22, y], [320 + w / 2 - 22, y], [320 + w / 2, y + 44]],
      ['#9aa38e', '#8a947e', '#7d8a72', '#6f7f66', '#62755c'][i], INK, 3);
    for (let bx = 320 - w / 2 + 26; bx < 320 + w / 2 - 30; bx += 44)
      line(c, bx, y + 8, bx - 8, y + 38, 'rgba(50,60,45,0.4)', 2.6);
    line(c, 320 - w / 2 + 22, y + 3, 320 + w / 2 - 22, y + 3, 'rgba(255,255,240,0.4)', 3.4);
  });
  // central stairway
  poly(c, [[296, 400], [312, 176], [328, 176], [344, 400]], '#b0b8a0', INK, 2.6);
  for (let i = 0; i < 9; i++) line(c, 300 + i * 1.4, 388 - i * 24, 340 - i * 1.4, 388 - i * 24, 'rgba(50,60,45,0.55)', 3);
  // shrine on top
  rr(c, 282, 118, 76, 60, 5, '#8a947e', INK, 3);
  rr(c, 306, 136, 28, 42, 12, '#22301f', INK, 2.6);
  const shrineRoof = d('shrine') ? '#ffc53d' : '#5a6e52';
  poly(c, [[268, 122], [320, 76], [372, 122], [344, 110], [296, 110]], shrineRoof, INK, 3);
  circ(c, 320, 72, 7, '#ffc53d', INK, 2.2);
  // carved stone face
  circ(c, 320, 248, 34, '#7d8a72', INK, 3);
  circ(c, 320, 248, 27, '#8a947e');
  if (d('eyes')) { c.fillStyle = glow(c, 320, 240, 44, 'rgba(255,90,60,0.75)'); c.fillRect(276, 196, 88, 88); }
  circ(c, 307, 240, 6.5, d('eyes') ? '#ff4a2e' : '#33402e', INK, 2);
  circ(c, 333, 240, 6.5, d('eyes') ? '#ff4a2e' : '#33402e', INK, 2);
  poly(c, [[320, 246], [313, 260], [327, 260]], '#6f7f66', INK, 2);
  curve(c, [[304, 270], [320, 278], [336, 270]], '#33402e', 4);
  // vines + flowers
  const vine = (x, y, len, flowerCol) => {
    curve(c, [[x, y], [x + 12, y + len * 0.4], [x - 6, y + len * 0.75], [x + 6, y + len]], '#2e7d46', 4.4);
    const vr = rng(x);
    for (let i = 0; i < 8; i++) ell(c, x + (vr() - 0.5) * 26, y + vr() * len, 10, 5.5, '#3fae5a', vr() * 3);
    if (flowerCol) for (let i = 0; i < 6; i++) circ(c, x + (vr() - 0.5) * 34, y + 14 + vr() * (len - 20), 6.5, flowerCol, INK, 1.6);
  };
  vine(212, 236, 118, d('flowers') ? '#ffd94d' : '#ff5d8c');
  vine(428, 210, 130, '#ff5d8c');
  vine(268, 150, 80, null);
  // monkey on the steps
  if (!d('monkey')) {
    shadow(c, 454, 276, 26);
    ell(c, 454, 252, 17, 20, '#8a5a34');
    ell(c, 454, 256, 11, 13, '#e8c9a0');
    circ(c, 454, 226, 13, '#8a5a34', INK, 2.4);
    circ(c, 454, 228, 9, '#e8c9a0');
    circ(c, 441, 224, 5, '#8a5a34', INK, 1.8); circ(c, 467, 224, 5, '#8a5a34', INK, 1.8);
    circ(c, 450, 226, 1.8, INK); circ(c, 458, 226, 1.8, INK);
    curve(c, [[470, 262], [492, 250], [490, 228]], '#8a5a34', 5);
    line(c, 440, 244, 424, 228, '#8a5a34', 6);
  }
  // toucan on a branch (left)
  curve(c, [[-6, 218], [70, 200], [150, 206]], '#5a3a22', 11);
  ell(c, 108, 168, 21, 27, '#23233a', -0.25);
  ell(c, 116, 176, 12, 17, '#ffffff', -0.25);
  circ(c, 122, 140, 15, '#23233a', INK, 2.4);
  poly(c, [[132, 132], [178, 146], [134, 158]], d('toucan') ? '#2a9bd6' : '#ff8a1e', INK, 2.6);
  poly(c, [[160, 141], [178, 146], [158, 152]], d('toucan') ? '#1668a8' : '#e03a2e');
  circ(c, 126, 138, 3.4, '#ffffff'); circ(c, 126, 138, 1.8, INK);
  poly(c, [[92, 192], [76, 238], [96, 240], [106, 198]], '#23233a', INK, 2.4);
  line(c, 104, 194, 102, 206, '#8a6a4a', 4); line(c, 116, 194, 116, 206, '#8a6a4a', 4);
  // parrot (right)
  if (!d('parrot')) {
    curve(c, [[470, 196], [540, 182], [646, 192]], '#5a3a22', 10);
    ell(c, 520, 158, 17, 24, '#e03a2e', 0.2);
    ell(c, 514, 164, 10, 15, '#ffd94d', 0.2);
    circ(c, 528, 130, 13, '#e03a2e', INK, 2.4);
    poly(c, [[538, 124], [556, 134], [538, 144]], '#f2e2c4', INK, 2.2);
    circ(c, 530, 128, 2.6, INK);
    poly(c, [[508, 180], [492, 228], [510, 230], [520, 186]], '#2a6ad6', INK, 2.4);
    ell(c, 524, 156, 9, 17, '#2e9e57', 0.35);
  }
  // butterflies
  const bfly = (x, y, col) => {
    ell(c, x - 9, y - 5, 10, 6, col, -0.6); ell(c, x + 9, y - 5, 10, 6, col, 0.6);
    ell(c, x - 7, y + 6, 7, 5, shade(col, -30), 0.5); ell(c, x + 7, y + 6, 7, 5, shade(col, -30), -0.5);
    line(c, x, y - 8, x, y + 9, INK, 3.4);
  };
  bfly(150, 96, '#ff8ac2'); bfly(492, 84, '#7ac2f2');
  if (d('butterflies')) { bfly(424, 118, '#ffc53d'); bfly(376, 92, '#c39bff'); }
  // river + lily pads
  water(c, 386, 54, '#2a9e8a', '#166b5e', 137, 'rgba(255,255,255,0.6)');
  const lily = (x, y, s, flower) => {
    ell(c, x, y, 26 * s, 9 * s, '#2e9e57');
    poly(c, [[x, y], [x + 24 * s, y - 5 * s], [x + 24 * s, y + 5 * s]], '#166b5e');
    if (flower) for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      ell(c, x + Math.cos(a) * 7 * s, y - 6 * s + Math.sin(a) * 3 * s, 6 * s, 4 * s, flower, a);
    }
    if (flower) circ(c, x, y - 6 * s, 3.6 * s, '#ffd94d');
  };
  lily(180, 408, 1.1, d('lily') ? '#e03a2e' : '#ff8ac2');
  lily(300, 424, 0.9, '#ff8ac2'); lily(430, 412, 1, null); lily(88, 426, 0.8, null);
  // giant monstera leaves foreground
  const monstera = (x, y, s, col, flip) => {
    curve(c, [[x, 446], [x + 6 * flip, y + 40 * s], [x, y + 16 * s]], '#2e7d46', 6);
    c.save(); c.translate(x, y); c.scale(flip * s, s); c.rotate(-0.35);
    c.beginPath(); c.ellipse(0, 0, 46, 34, 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    for (let i = -2; i <= 2; i++) line(c, -40, i * 12, 40, i * 7, shade(col, -34), 3);
    c.restore();
  };
  monstera(84, 332, 1.15, d('leaf') ? '#8a3ffc' : '#2e9e57', 1);
  monstera(606, 356, 0.95, '#2e9e57', -1);
  monstera(30, 392, 0.8, '#37b866', 1);
  // rain
  const rn = rng(139);
  c.strokeStyle = 'rgba(230,248,255,0.4)'; c.lineWidth = 1.8; c.lineCap = 'round';
  c.beginPath();
  for (let i = 0; i < 90; i++) { const x = rn() * PW, y = rn() * PH; c.moveTo(x, y); c.lineTo(x - 5, y + 15); }
  c.stroke();
  cornerBranch(c, 1, '#1e6b4a');
  vignette(c, 0.24);
}

export const PAINTERS_A = { kyoto, venice, sahara, arctic, santorini, jungle };
