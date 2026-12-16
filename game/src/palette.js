// The Vanishing Postcards — shared palette, panel geometry and tiny colour helpers.
// Every scene is painted in a 640x440 "postcard" coordinate space, then scaled
// into its panel. Diff anchors in diffs.js use the same space, so a click, a
// marker ring and the painted object always land on exactly the same spot.

export const PW = 640;          // postcard width  (paint space)
export const PH = 440;          // postcard height (paint space)
export const VIEW_W = 1280;     // logical canvas width
export const VIEW_H = 480;      // logical canvas height
export const HUD_H = 44;        // slim HUD strip at the bottom

// Twin panels fill the frame edge to edge; only a slim HUD sits below them.
export const PANELS = [
  { x: 4,   y: 4, w: 632, h: VIEW_H - HUD_H - 8 },
  { x: 644, y: 4, w: 632, h: VIEW_H - HUD_H - 8 },
];

export const INK = '#2a1a3a';        // warm dark outline used on main shapes
export const PAPER = '#fff6e3';      // postcard paper cream
export const GOLD = '#ffc53d';
export const CORAL = '#ff5d5d';
export const TEAL = '#12b5a5';
export const LEAF = '#3fae5a';
export const SKY_TOP = '#3d7bd9';

export const UI = {
  bg: '#17102a',
  hud: '#241544',
  hudEdge: '#4a2d7a',
  cream: '#fff3d6',
  dim: '#c9b8e8',
  accent: '#ffc53d',
  good: '#37e08b',
  bad: '#ff5d6c',
  panel: '#2e1c52',
};

/** Deterministic RNG so both panels (and every screenshot) paint identically. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v) => Math.max(0, Math.min(255, Math.round(v)));
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return `rgb(${r},${g},${b})`;
}

/** Vertical gradient helper: stops = [[0,'#..'],[1,'#..'], ...] over y..y+h. */
export function vgrad(c, y, h, stops) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;

/** Radial glow gradient centred on (x,y). */
export function glow(c, x, y, r, inner, outer = 'rgba(255,255,255,0)') {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  return g;
}
