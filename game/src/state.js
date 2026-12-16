// Game state and saved progress (localStorage, fully offline).

import { LEVELS, LEVEL_TIME, START_HEARTS, START_HINTS } from './levels.js';
import { DIFFS } from './diffs.js';

const SAVE_KEY = 'vanishing-postcards-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && Array.isArray(p.stars)) return { stars: p.stars, unlocked: p.unlocked ?? 1, muted: !!p.muted };
    }
  } catch { /* private mode etc. — play without saving */ }
  return { stars: LEVELS.map(() => 0), unlocked: 1, muted: false };
}

export function saveProgress(progress) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch { /* ignore */ }
}

/** Fresh run state for one postcard. */
export function newRun(levelIndex) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    diffs: DIFFS[level.id].map(([id, label, x, y]) => ({ id, label, x, y, found: false })),
    foundCount: 0,
    hearts: START_HEARTS,
    hints: START_HINTS,
    timeLeft: LEVEL_TIME,
    score: 0,
    mistakes: 0,
    hintId: null,        // diff id currently ringed by a hint
    hintUntil: 0,
    wrongMark: null,     // {panel, x, y, until} red X feedback
    popups: [],          // floating "+100" score popups
    shakeUntil: 0,
    finished: false,
    won: false,
  };
}

export function starsFor(run) {
  if (!run.won) return 0;
  if (run.mistakes === 0 && run.timeLeft > 60) return 3;
  if (run.mistakes <= 2) return 2;
  return 1;
}

/** End-of-level bonus: leftover time and hearts both pay out. */
export function winBonus(run) {
  return Math.round(Math.max(0, run.timeLeft)) * 2 + run.hearts * 50;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
