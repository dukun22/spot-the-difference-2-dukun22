// All screen drawing: twin postcard panels, slim HUD, markers, title screen,
// postcard-wall level select, story cards and win/lose/pause overlays.
// Buttons are collected into a registry each frame for click handling.

import { PW, PH, VIEW_W, VIEW_H, PANELS, UI, INK, vgrad, glow } from './palette.js';
import { circ, ell, poly, rr, line, curve } from './paint.js';
import { MARK_R } from './diffs.js';
import { LEVELS, ENDING } from './levels.js';
import { formatTime, starsFor } from './state.js';

export const buttons = [];
function button(id, x, y, w, h, label, fill = '#ffc53d', fg = '#3a2450', font = 19) {
  buttons.push({ id, x, y, w, h });
  rr(c0, x, y, w, h, 13, fill, INK, 3);
  rr(c0, x + 3, y + 3, w - 6, h * 0.42, 10, 'rgba(255,255,255,0.4)');
  c0.fillStyle = fg; c0.textAlign = 'center'; c0.textBaseline = 'middle';
  c0.font = `900 ${font}px 'Segoe UI', system-ui, sans-serif`;
  c0.fillText(label, x + w / 2, y + h / 2 + 1);
}
let c0 = null; // current context for the button helper

function text(c, str, x, y, font, col, align = 'center') {
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.font = font; c.fillText(str, x, y);
}
const TITLE_FONT = (s) => `900 ${s}px Georgia, 'Times New Roman', serif`;
const SANS = (s, w = 800) => `${w} ${s}px 'Segoe UI', system-ui, sans-serif`;

/** Paint one postcard scene into a rectangle (cover-cropped, clipped).
 *  focusY 0..1 biases the crop: thumbnails favour the lower, busier half. */
export function drawScene(c, painter, variant, x, y, w, h, focusY = 0.5) {
  c.save();
  c.beginPath(); c.roundRect(x, y, w, h, 10); c.clip();
  const s = Math.max(w / PW, h / PH);
  c.translate(x + (w - PW * s) / 2, y + (h - PH * s) * focusY);
  c.scale(s, s);
  painter(c, variant);
  c.restore();
  rr(c, x, y, w, h, 10, null, 'rgba(20,10,40,0.85)', 3);
}

/** Panel-space point -> canvas point. */
export function panelPoint(panel, x, y) {
  return [panel.x + (x / PW) * panel.w, panel.y + (y / PH) * panel.h];
}

function marker(c, panel, diff, t) {
  const [x, y] = panelPoint(panel, diff.x, diff.y);
  const r = MARK_R * (panel.w / PW);
  c.fillStyle = glow(c, x, y, r * 1.7, 'rgba(55,224,139,0.5)');
  c.fillRect(x - r * 1.7, y - r * 1.7, r * 3.4, r * 3.4);
  circ(c, x, y, r, null, '#ffffff', 7);
  circ(c, x, y, r, null, '#1ec96e', 4.4);
  const bx = x + r * 0.78, by = y - r * 0.78;
  circ(c, bx, by, 13, '#1ec96e', '#ffffff', 3);
  curve(c, [[bx - 6, by], [bx - 1.5, by + 5], [bx + 7, by - 6]], '#ffffff', 3.6);
}

function hintRing(c, panel, diff, t) {
  const [x, y] = panelPoint(panel, diff.x, diff.y);
  const r = (MARK_R + 8 + Math.sin(t * 6) * 5) * (panel.w / PW);
  c.fillStyle = glow(c, x, y, r * 1.8, 'rgba(255,197,61,0.55)');
  c.fillRect(x - r * 1.8, y - r * 1.8, r * 3.6, r * 3.6);
  circ(c, x, y, r, null, '#ffffff', 7);
  circ(c, x, y, r, null, '#ffb300', 4.6);
}

/** The play screen: both postcards edge to edge, markers, slim HUD. */
export function drawPlay(c, run, painter, t, muted) {
  c0 = c; buttons.length = 0;
  c.fillStyle = UI.bg; c.fillRect(0, 0, VIEW_W, VIEW_H);
  const all = new Set(run.diffs.map((d) => d.id));
  const shake = t < run.shakeUntil ? Math.sin(t * 70) * 5 : 0;
  c.save(); c.translate(shake, 0);
  drawScene(c, painter, new Set(), PANELS[0].x, PANELS[0].y, PANELS[0].w, PANELS[0].h);
  drawScene(c, painter, all, PANELS[1].x, PANELS[1].y, PANELS[1].w, PANELS[1].h);
  // ORIGINAL / COPY corner tags
  for (const [i, label] of [[0, 'ORIGINAL'], [1, 'COPY']]) {
    const p = PANELS[i];
    rr(c, p.x + 10, p.y + 10, 104, 26, 13, 'rgba(23,16,42,0.72)');
    text(c, label, p.x + 62, p.y + 24, SANS(14, 900), '#ffe9a8');
  }
  for (const diff of run.diffs) if (diff.found) { marker(c, PANELS[0], diff, t); marker(c, PANELS[1], diff, t); }
  if (run.hintId && t < run.hintUntil) {
    const diff = run.diffs.find((d) => d.id === run.hintId);
    if (diff && !diff.found) { hintRing(c, PANELS[0], diff, t); hintRing(c, PANELS[1], diff, t); }
  }
  if (run.wrongMark && t < run.wrongMark.until) {
    const [x, y] = panelPoint(PANELS[run.wrongMark.panel], run.wrongMark.x, run.wrongMark.y);
    circ(c, x, y, 24, 'rgba(255,60,80,0.25)', '#ff3c50', 4.4);
    line(c, x - 11, y - 11, x + 11, y + 11, '#ff3c50', 5.4);
    line(c, x + 11, y - 11, x - 11, y + 11, '#ff3c50', 5.4);
  }
  for (const pop of run.popups) {
    const age = t - pop.at;
    if (age > 1.1) continue;
    const [x, y] = panelPoint(PANELS[pop.panel], pop.x, pop.y);
    c.globalAlpha = 1 - age / 1.1;
    text(c, pop.text, x, y - 44 - age * 34, SANS(24, 900), '#37e08b');
    c.globalAlpha = 1;
  }
  c.restore();
  drawHUD(c, run, muted);
}

function heart(c, x, y, s, filled) {
  c.beginPath();
  c.moveTo(x, y + s * 0.85);
  c.bezierCurveTo(x - s * 1.25, y - s * 0.15, x - s * 0.62, y - s * 1.05, x, y - s * 0.38);
  c.bezierCurveTo(x + s * 0.62, y - s * 1.05, x + s * 1.25, y - s * 0.15, x, y + s * 0.85);
  c.closePath();
  c.fillStyle = filled ? '#ff5d6c' : 'rgba(255,255,255,0.16)'; c.fill();
  c.lineWidth = 2; c.strokeStyle = filled ? '#a81e30' : 'rgba(255,255,255,0.35)'; c.stroke();
}

function drawHUD(c, run, muted) {
  const y = VIEW_H - 44;
  c.fillStyle = vgrad(c, y, 44, [[0, '#2e1c52'], [1, '#1d1138']]);
  c.fillRect(0, y, VIEW_W, 44);
  line(c, 0, y + 1, VIEW_W, y + 1, UI.hudEdge, 2.4);
  const level = LEVELS[run.levelIndex];
  text(c, 'THE VANISHING POSTCARDS', 14, y + 15, TITLE_FONT(16), UI.accent, 'left');
  text(c, `${run.levelIndex + 1}. ${level.name}`, 14, y + 33, SANS(13.5, 700), UI.dim, 'left');
  const left = run.diffs.length - run.foundCount;
  rr(c, 352, y + 5, 300, 34, 17, 'rgba(255,197,61,0.16)', UI.accent, 2);
  text(c, `${left} LEFT  •  ${run.foundCount}/${run.diffs.length} FOUND`, 502, y + 23, SANS(20, 900), '#ffffff');
  const urgent = run.timeLeft <= 30;
  text(c, `⏱ ${formatTime(run.timeLeft)}`, 716, y + 23, SANS(21, 900), urgent ? '#ff5d6c' : '#ffffff');
  text(c, `★ ${run.score}`, 826, y + 23, SANS(20, 900), UI.accent);
  for (let i = 0; i < 5; i++) heart(c, 902 + i * 27, y + 22, 11, i < run.hearts);
  button('hint', 1052, y + 6, 104, 32, `💡 HINT ${run.hints}`, run.hints > 0 ? '#ffc53d' : '#6a5a8a', '#3a2450', 16);
  button('mute', 1164, y + 6, 46, 32, muted ? '🔇' : '🔊', '#4a2d7a', '#ffffff', 16);
  button('menu', 1218, y + 6, 54, 32, '☰', '#4a2d7a', '#ffffff', 18);
}

function backdrop(c) {
  c.fillStyle = vgrad(c, 0, VIEW_H, [[0, '#241544'], [0.6, '#3a2066'], [1, '#17102a']]);
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  const starsR = [[90, 60], [240, 34], [420, 70], [640, 30], [860, 58], [1060, 36], [1200, 80], [520, 44], [760, 76]];
  for (const [x, y] of starsR) circ(c, x, y, 2.4, 'rgba(255,233,168,0.8)');
}

export function drawTitle(c, painters, progress, t) {
  c0 = c; buttons.length = 0;
  backdrop(c);
  // fanned postcard wall behind the title
  const fan = ['kyoto', 'venice', 'sahara', 'arctic', 'santorini', 'coral'];
  fan.forEach((id, i) => {
    const x = 52 + i * 202, y = 252 + (i % 2) * 16;
    c.save(); c.translate(x + 94, y + 66); c.rotate((i - 2.5) * 0.045);
    rr(c, -100, -72, 200, 144, 9, '#fff6e3', INK, 3);
    drawScene(c, painters[id], new Set(), -92, -64, 184, 116, 0.66);
    text(c, LEVELS.find((l) => l.id === id).place.toUpperCase(), 0, 62, SANS(11, 900), '#7a5a8a');
    c.restore();
  });
  text(c, 'THE VANISHING', VIEW_W / 2, 78, TITLE_FONT(64), '#fff3d6');
  text(c, 'POSTCARDS', VIEW_W / 2, 148, TITLE_FONT(84), UI.accent);
  text(c, 'Mara paints them. Theo prints them. Something keeps changing them — find every difference!',
    VIEW_W / 2, 204, SANS(19, 700), UI.dim);
  button('play', VIEW_W / 2 - 150, 224, 300, 56, '▶  PLAY', '#ffc53d', '#3a2450', 26);
  const totalStars = progress.stars.reduce((a, b) => a + b, 0);
  if (totalStars > 0) text(c, `★ ${totalStars} / 36 stars collected`, VIEW_W / 2, 462, SANS(17, 800), UI.accent);
}

export function drawSelect(c, painters, progress, t) {
  c0 = c; buttons.length = 0;
  backdrop(c);
  text(c, 'CHOOSE A POSTCARD', VIEW_W / 2, 34, TITLE_FONT(38), '#fff3d6');
  const totalStars = progress.stars.reduce((a, b) => a + b, 0);
  text(c, `★ ${totalStars} / 36`, VIEW_W - 70, 34, SANS(20, 900), UI.accent);
  LEVELS.forEach((level, i) => {
    const col = i % 4, row = (i / 4) | 0;
    const x = 26 + col * 312, y = 64 + row * 138, w = 296, h = 126;
    const locked = i >= progress.unlocked;
    rr(c, x - 4, y - 4, w + 8, h + 8, 12, '#fff6e3', INK, 3);
    drawScene(c, painters[level.id], new Set(), x, y, w, h - 26, level.id === 'sahara' ? 0.94 : 0.68);
    if (locked) {
      rr(c, x, y, w, h - 26, 10, 'rgba(23,16,42,0.62)');
      text(c, '🔒', x + w / 2, y + (h - 26) / 2, SANS(40), '#ffffff');
    } else {
      buttons.push({ id: `level:${i}`, x: x - 4, y: y - 4, w: w + 8, h: h + 8 });
    }
    text(c, `${i + 1}. ${level.name}`, x + 8, y + h - 12, SANS(15.5, 900), '#3a2450', 'left');
    const st = progress.stars[i] || 0;
    text(c, '★★★'.slice(0, st) + '☆☆☆'.slice(0, 3 - st), x + w - 8, y + h - 12, SANS(17, 900), '#e8a812', 'right');
  });
}

function overlayPanel(c, w, h) {
  c.fillStyle = 'rgba(15,8,32,0.66)'; c.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2;
  rr(c, x, y, w, h, 20, '#fff6e3', INK, 3.6);
  rr(c, x, y, w, 14, 7, UI.accent);
  return [x, y];
}

export function drawStory(c, levelIndex, t) {
  c0 = c; buttons.length = 0;
  const level = LEVELS[levelIndex];
  const [x, y] = overlayPanel(c, 760, 268);
  text(c, `POSTCARD ${levelIndex + 1} — ${level.name.toUpperCase()}`, VIEW_W / 2, y + 44, TITLE_FONT(27), '#3a2450');
  level.story.forEach(([who, lineText], i) => {
    const ly = y + 96 + i * 56;
    circ(c, x + 66, ly, 21, who === 'Mara' ? '#e83e8c' : '#2a9db8', INK, 2.6);
    text(c, who[0], x + 66, ly + 1, SANS(20, 900), '#ffffff');
    text(c, who, x + 100, ly - 14, SANS(15, 900), who === 'Mara' ? '#c22a72' : '#166b8a', 'left');
    text(c, `“${lineText}”`, x + 100, ly + 12, SANS(17.5, 600), '#3a2450', 'left');
  });
  text(c, 'Find 10 differences  •  5 hearts  •  3 hints  •  4:00 on the clock',
    VIEW_W / 2, y + 196, SANS(15.5, 800), '#7a5a8a');
  button('start', VIEW_W / 2 - 140, y + 212, 280, 44, 'START SPOTTING ▶', '#37c978', '#ffffff', 20);
}

function bigStars(c, n, y) {
  for (let i = 0; i < 3; i++) {
    const x = VIEW_W / 2 + (i - 1) * 84, s = i === 1 ? 34 : 27;
    c.save(); c.translate(x, y);
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? s * 0.46 : s;
      k ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath();
    c.fillStyle = i < n ? '#ffc53d' : '#d8cdea'; c.fill();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.restore();
  }
}

export function drawWin(c, run, isLast, t) {
  c0 = c; buttons.length = 0;
  const [x, y] = overlayPanel(c, 620, 330);
  text(c, 'POSTCARD RESTORED!', VIEW_W / 2, y + 52, TITLE_FONT(38), '#2e7d46');
  bigStars(c, starsFor(run), y + 118);
  text(c, `All ${run.diffs.length} differences found  •  Score ${run.score}`, VIEW_W / 2, y + 172, SANS(20, 800), '#3a2450');
  text(c, `Time left ${formatTime(run.timeLeft)}  •  Mistakes ${run.mistakes}`, VIEW_W / 2, y + 202, SANS(17, 700), '#7a5a8a');
  if (!isLast) button('next', VIEW_W / 2 - 240, y + 238, 220, 52, 'NEXT POSTCARD ▶', '#37c978', '#ffffff', 19);
  else button('finish', VIEW_W / 2 - 240, y + 238, 220, 52, 'FINISH ★', '#37c978', '#ffffff', 20);
  button('replay', VIEW_W / 2 - 6, y + 238, 118, 52, '↻ REPLAY', '#7ac2f2', '#173a5e', 17);
  button('menu', VIEW_W / 2 + 126, y + 238, 118, 52, '☰ MENU', '#e8ddf5', '#3a2450', 17);
}

export function drawLose(c, run, reason, t) {
  c0 = c; buttons.length = 0;
  const [x, y] = overlayPanel(c, 620, 300);
  text(c, reason === 'time' ? 'OUT OF TIME!' : 'OUT OF HEARTS!', VIEW_W / 2, y + 56, TITLE_FONT(40), '#c22a3e');
  text(c, `You found ${run.foundCount} of ${run.diffs.length} differences on ${LEVELS[run.levelIndex].name}.`,
    VIEW_W / 2, y + 112, SANS(19, 700), '#3a2450');
  text(c, 'The print shop wins this round. Mara believes in you.', VIEW_W / 2, y + 146, SANS(17, 600), '#7a5a8a');
  button('retry', VIEW_W / 2 - 230, y + 196, 210, 52, '↻ TRY AGAIN', '#37c978', '#ffffff', 20);
  button('menu', VIEW_W / 2 + 20, y + 196, 210, 52, '☰ MENU', '#e8ddf5', '#3a2450', 20);
}

export function drawPause(c, muted, t) {
  c0 = c; buttons.length = 0;
  const [x, y] = overlayPanel(c, 460, 330);
  text(c, 'PAUSED', VIEW_W / 2, y + 52, TITLE_FONT(38), '#3a2450');
  button('resume', VIEW_W / 2 - 150, y + 92, 300, 50, '▶ RESUME', '#37c978', '#ffffff', 20);
  button('restart', VIEW_W / 2 - 150, y + 156, 300, 50, '↻ RESTART POSTCARD', '#7ac2f2', '#173a5e', 18);
  button('mute', VIEW_W / 2 - 150, y + 220, 146, 50, muted ? '🔇 MUTED' : '🔊 SOUND', '#e8ddf5', '#3a2450', 17);
  button('menu', VIEW_W / 2 + 4, y + 220, 146, 50, '☰ MENU', '#e8ddf5', '#3a2450', 17);
}

export function drawComplete(c, progress, t) {
  c0 = c; buttons.length = 0;
  backdrop(c);
  text(c, 'ALL TWELVE POSTCARDS RESTORED!', VIEW_W / 2, 96, TITLE_FONT(46), UI.accent);
  const total = progress.stars.reduce((a, b) => a + b, 0);
  bigStars(c, total >= 30 ? 3 : total >= 20 ? 2 : 1, 178);
  text(c, `★ ${total} / 36 stars`, VIEW_W / 2, 232, SANS(26, 900), '#ffffff');
  ENDING.forEach(([who, lineText], i) => {
    text(c, `${who}: “${lineText}”`, VIEW_W / 2, 282 + i * 36, SANS(19, 700), UI.dim);
  });
  button('menu', VIEW_W / 2 - 160, 372, 320, 56, '☰ BACK TO POSTCARDS', '#ffc53d', '#3a2450', 20);
}
