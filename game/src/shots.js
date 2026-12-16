// Deterministic screenshot states for ?shot=1..4 (1280x480 captures).
// Each shot is a real mid-game state rendered by the game's own code:
//   1 — cover: Kyoto Pagoda Dawn, 4 of 10 found, 6 still hiding in plain sight
//   2 — Sahara Caravan Dusk, 5 found (a completely different composition)
//   3 — the postcard-wall level select (all twelve scenes at a glance)
//   4 — Arctic Aurora Night, 6 found, gold hint ring pulsing

import { newRun } from './state.js';

function stagedRun(levelIndex, foundIds, { timeLeft, score, hearts = 5, hints = 3, hintId = null }) {
  const run = newRun(levelIndex);
  for (const diff of run.diffs) {
    if (foundIds.includes(diff.id)) { diff.found = true; run.foundCount++; }
  }
  run.timeLeft = timeLeft;
  run.score = score;
  run.hearts = hearts;
  run.hints = hints;
  if (hintId) { run.hintId = hintId; run.hintUntil = Number.MAX_SAFE_INTEGER; }
  return run;
}

export const SHOT_TIME = 12.4; // fixed clock so captures are byte-stable

export function shotState(n) {
  switch (n) {
    case 1:
      return { screen: 'play', run: stagedRun(0, ['roof', 'torii', 'bridge', 'blossom'],
        { timeLeft: 192, score: 475, hearts: 4, hints: 2 }) };
    case 2:
      return { screen: 'play', run: stagedRun(2, ['sun', 'saddle', 'tent', 'pond', 'robe'],
        { timeLeft: 158, score: 610, hearts: 5, hints: 3 }) };
    case 3:
      return { screen: 'select', progress: { stars: [3, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0], unlocked: 12, muted: false } };
    case 4:
      return { screen: 'play', run: stagedRun(3, ['aurora', 'moon', 'door', 'sled', 'scarf', 'star'],
        { timeLeft: 121, score: 780, hearts: 3, hints: 1, hintId: 'fox' }) };
    default:
      return null;
  }
}
