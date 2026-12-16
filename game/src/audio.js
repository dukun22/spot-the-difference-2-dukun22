// Synthesized WebAudio sound: chimes, thuds, fanfares and a gentle music-box
// loop. No audio files, no network. Everything is created on first user input
// so browser autoplay rules are respected.

let ctx = null;
let master = null;
let muted = false;
let musicTimer = null;
let chordStep = 0;

export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.9;
}
export function isMuted() { return muted; }

function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 6;
  master.connect(comp); comp.connect(ctx.destination);
  return ctx;
}

function tone(freq, t0, dur, type = 'sine', vol = 0.2, slideTo = null) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

/** Bright two-note chime when a difference is found; pitch climbs with combo. */
export function sfxFound(combo = 0) {
  if (!ensure()) return;
  const t = ctx.currentTime, base = 660 * Math.pow(1.059, Math.min(combo, 10));
  tone(base, t, 0.32, 'sine', 0.22);
  tone(base * 1.5, t + 0.07, 0.4, 'sine', 0.2);
  tone(base * 2, t + 0.14, 0.34, 'triangle', 0.1);
}

export function sfxWrong() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  tone(196, t, 0.3, 'triangle', 0.24, 130);
  tone(98, t, 0.34, 'sine', 0.2, 72);
}

export function sfxHint() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  [880, 1174, 1568].forEach((f, i) => tone(f, t + i * 0.09, 0.36, 'sine', 0.14));
}

/** Soft tick for the final ten seconds on the clock. */
export function sfxTick() {
  if (!ensure()) return;
  tone(980, ctx.currentTime, 0.07, 'sine', 0.07);
}

export function sfxClick() {
  if (!ensure()) return;
  tone(520, ctx.currentTime, 0.1, 'triangle', 0.12, 700);
}

export function sfxWin() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, t + i * 0.13, 0.55, 'triangle', 0.2));
  tone(1318, t + 0.82, 0.9, 'sine', 0.18);
}

export function sfxLose() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  [392, 349, 311, 262].forEach((f, i) => tone(f, t + i * 0.2, 0.55, 'triangle', 0.18));
}

// Gentle music-box loop: C - Am - F - G arpeggios, very quiet.
const CHORDS = [
  [262, 330, 392, 523], [220, 262, 330, 440],
  [175, 220, 262, 349], [196, 247, 294, 392],
];
export function startMusic() {
  if (!ensure() || musicTimer) return;
  const step = () => {
    if (!ctx) return;
    const t = ctx.currentTime + 0.05;
    const chord = CHORDS[chordStep % CHORDS.length];
    chord.forEach((f, i) => tone(f * 2, t + i * 0.42, 1.15, 'sine', 0.045));
    tone(chord[0], t, 1.9, 'triangle', 0.05);
    chordStep++;
  };
  step();
  musicTimer = setInterval(step, 2000);
}
export function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}
