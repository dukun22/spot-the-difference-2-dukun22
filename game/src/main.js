// The Vanishing Postcards — entry point, game loop, input and screen flow.
// Twelve hand-painted postcards, 120 differences, one mischievous print shop.

import { VIEW_W, VIEW_H, PANELS, PW, PH } from './palette.js';
import { LEVELS } from './levels.js';
import { CLICK_R } from './diffs.js';
import { loadProgress, saveProgress, newRun, starsFor, winBonus } from './state.js';
import { PAINTERS_A } from './scenes-a.js';
import { PAINTERS_B } from './scenes-b.js';
import {
  buttons, drawPlay, drawTitle, drawSelect, drawStory, drawWin, drawLose,
  drawPause, drawComplete,
} from './ui.js';
import * as audio from './audio.js';
import { shotState, SHOT_TIME } from './shots.js';

const PAINTERS = { ...PAINTERS_A, ...PAINTERS_B };

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const statusEl = document.getElementById('status');

let progress = loadProgress();
audio.setMuted(progress.muted);
let screen = 'title';       // title | select | story | play | pause | win | lose | complete
let run = null;
let storyLevel = 0;
let loseReason = 'hearts';
let combo = 0;
let lastFoundAt = -10;

// Deterministic screenshot mode (?shot=1..4): fixed clock, staged state.
const shotParam = new URLSearchParams(location.search).get('shot');
const shot = shotParam ? shotState(parseInt(shotParam, 10)) : null;
if (shot) {
  screen = shot.screen;
  if (shot.run) run = shot.run;
  if (shot.progress) progress = shot.progress;
}

function announce(msg) { if (statusEl) statusEl.textContent = msg; }

function startLevel(i, withStory = true) {
  storyLevel = i;
  run = newRun(i);
  combo = 0;
  screen = withStory ? 'story' : 'play';
  announce(`${LEVELS[i].name}. Find ${run.diffs.length} differences.`);
}

function finishRun(won, reason) {
  run.finished = true;
  run.won = won;
  if (won) {
    run.score += winBonus(run);
    const stars = starsFor(run);
    if (stars > (progress.stars[run.levelIndex] || 0)) progress.stars[run.levelIndex] = stars;
    progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, run.levelIndex + 2));
    saveProgress(progress);
    audio.sfxWin();
    screen = 'win';
    announce(`Postcard restored! ${stars} stars. Score ${run.score}.`);
  } else {
    loseReason = reason;
    audio.sfxLose();
    screen = 'lose';
    announce(`Out of ${reason}. You found ${run.foundCount} of ${run.diffs.length}.`);
  }
}

function useHint(now) {
  if (!run || run.hints <= 0 || run.finished) return;
  const remaining = run.diffs.filter((d) => !d.found);
  if (!remaining.length) return;
  const pick = remaining[(Math.random() * remaining.length) | 0];
  run.hints--;
  run.hintId = pick.id;
  run.hintUntil = now + 3.2;
  run.score = Math.max(0, run.score - 30);
  audio.sfxHint();
  announce(`Hint: look near the ${pick.label.toLowerCase()}.`);
}

function panelClick(panelIndex, px, py, now) {
  if (!run || run.finished) return;
  const panel = PANELS[panelIndex];
  const x = ((px - panel.x) / panel.w) * PW;
  const y = ((py - panel.y) / panel.h) * PH;
  let best = null, bestDist = Infinity;
  for (const diff of run.diffs) {
    if (diff.found) continue;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < bestDist) { bestDist = dist; best = diff; }
  }
  if (best && bestDist <= CLICK_R) {
    best.found = true;
    run.foundCount++;
    combo = now - lastFoundAt < 6 ? combo + 1 : 0;
    lastFoundAt = now;
    const gained = 100 + combo * 15;
    run.score += gained;
    run.popups.push({ panel: panelIndex, x: best.x, y: best.y, text: `+${gained}`, at: now });
    if (run.hintId === best.id) run.hintId = null;
    audio.sfxFound(combo);
    announce(`Found: ${best.label}. ${run.diffs.length - run.foundCount} left.`);
    if (run.foundCount >= run.diffs.length) finishRun(true);
  } else {
    run.mistakes++;
    run.hearts--;
    combo = 0;
    run.wrongMark = { panel: panelIndex, x, y, until: now + 0.85 };
    run.shakeUntil = now + 0.32;
    audio.sfxWrong();
    announce(`Not a difference. ${run.hearts} hearts left.`);
    if (run.hearts <= 0) finishRun(false, 'hearts');
  }
}

function handleButton(id, now) {
  audio.sfxClick();
  if (id === 'play') screen = 'select';
  else if (id.startsWith('level:')) startLevel(parseInt(id.slice(6), 10));
  else if (id === 'start') { screen = 'play'; audio.startMusic(); }
  else if (id === 'hint') useHint(now);
  else if (id === 'menu') {
    if (screen === 'play' || screen === 'pause') screen = 'pause';
    else screen = 'select';
    if (id === 'menu' && (screen === 'win' || screen === 'lose' || screen === 'complete')) screen = 'select';
  } else if (id === 'resume') screen = 'play';
  else if (id === 'restart' || id === 'retry' || id === 'replay') startLevel(run.levelIndex, false);
  else if (id === 'next') startLevel(run.levelIndex + 1);
  else if (id === 'finish') screen = 'complete';
  else if (id === 'mute') {
    progress.muted = !progress.muted;
    audio.setMuted(progress.muted);
    saveProgress(progress);
  }
}

// Menu button behaviour differs per screen; normalise here for clarity.
function clickAt(px, py, now) {
  for (const b of buttons) {
    if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
      if (b.id === 'menu' && screen !== 'play') { audio.sfxClick(); screen = 'select'; return; }
      handleButton(b.id, now);
      return;
    }
  }
  if (screen === 'play') {
    for (let i = 0; i < 2; i++) {
      const p = PANELS[i];
      if (px >= p.x && px <= p.x + p.w && py >= p.y && py <= p.y + p.h) { panelClick(i, px, py, now); return; }
    }
  } else if (screen === 'story') {
    handleButton('start', now);
  }
}

// Canvas sizing: fixed 1280x480 logical space, letterboxed to the window.
let viewScale = 1, viewOffX = 0, viewOffY = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  viewScale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  viewOffX = (canvas.width - VIEW_W * viewScale) / 2;
  viewOffY = (canvas.height - VIEW_H * viewScale) / 2;
}
window.addEventListener('resize', resize);
resize();
document.addEventListener('visibilitychange', () => {
  if (document.hidden && screen === 'play') screen = 'pause';
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

let now = 0;
canvas.addEventListener('pointerdown', (e) => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const px = (e.clientX * dpr - viewOffX) / viewScale;
  const py = (e.clientY * dpr - viewOffY) / viewScale;
  audio.startMusic();
  clickAt(px, py, now);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') { if (screen === 'play') useHint(now); }
  else if (e.key === 'Escape') {
    if (screen === 'play') screen = 'pause';
    else if (screen === 'pause') screen = 'play';
    else if (screen === 'select') screen = 'title';
  } else if (e.key === 'Enter' || e.key === ' ') {
    if (screen === 'title') screen = 'select';
    else if (screen === 'story') handleButton('start', now);
    else if (screen === 'win') handleButton(run.levelIndex < LEVELS.length - 1 ? 'next' : 'finish', now);
    else if (screen === 'lose') handleButton('retry', now);
  } else if (e.key === 'm' || e.key === 'M') handleButton('mute', now);
});

function draw(t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#17102a';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.translate(viewOffX, viewOffY);
  c.scale(viewScale, viewScale);
  const painter = run ? PAINTERS[LEVELS[run.levelIndex].id] : null;
  if (screen === 'title') drawTitle(c, PAINTERS, progress, t);
  else if (screen === 'select') drawSelect(c, PAINTERS, progress, t);
  else if (screen === 'complete') drawComplete(c, progress, t);
  else {
    drawPlay(c, run, painter, t, progress.muted);
    if (screen === 'story') drawStory(c, storyLevel, t);
    else if (screen === 'pause') drawPause(c, progress.muted, t);
    else if (screen === 'win') drawWin(c, run, run.levelIndex >= LEVELS.length - 1, t);
    else if (screen === 'lose') drawLose(c, run, loseReason, t);
  }
}

let lastTs = performance.now();
function frame(ts) {
  const dt = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  now = shot ? SHOT_TIME : ts / 1000;
  if (screen === 'play' && run && !run.finished && !shot) {
    const before = Math.ceil(run.timeLeft);
    run.timeLeft -= dt;
    if (run.timeLeft <= 10 && Math.ceil(run.timeLeft) !== before && run.timeLeft > 0) audio.sfxTick();
    if (run.timeLeft <= 0) { run.timeLeft = 0; finishRun(false, 'time'); }
  }
  draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Small handle for automated checks (click simulation, state inspection).
window.__vanishingPostcards = {
  get screen() { return screen; },
  get run() { return run; },
  get progress() { return progress; },
  clickAt: (x, y) => clickAt(x, y, now),
  startLevel,
  panels: PANELS,
};
