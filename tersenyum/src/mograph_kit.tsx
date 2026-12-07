import {Easing, interpolate} from "remotion";

export const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Kurva cubicBezier standar Alight Motion (dari kinetic-mograph-master / Project 22 & 23)
 */
export const EZ = {
  amTail: Easing.bezier(0.42, 0.0, 0.356, 1.0), // Masuk tegas, ekor pengereman panjang
  amMid: Easing.bezier(0.42, 0.0, 0.439, 1.0), // Standar kamera estafet
  amSym: Easing.bezier(0.42, 0.0, 0.58, 1.0), // S-curve ease-in-out seimbang
  amSmooth: Easing.bezier(0.42, 0.0, 0.498, 1.0), // Settle & drift halus
  amOut: Easing.bezier(0.42, 0.0, 0.0, 1.0), // Pop elemen cepat lalu melambat panjang
  whip: Easing.bezier(0.68, 0.0, 0.28, 1.0), // Whip-pan antar zona
};

/**
 * Additive Keyframe Overlapping (equivalen Ping-Pong Null parenting di Alight Motion)
 */
export const add = (
  f: number,
  start: number,
  end: number,
  delta: number,
  easing: (t: number) => number = EZ.amMid
): number => interpolate(f, [start, end], [0, delta], {easing, ...CLAMP});

export type CamMove = {
  s: number; // start frame (wajib 64%–82% segmen sebelumnya!)
  e: number; // end frame
  dx?: number;
  dy?: number;
  ds?: number;
  dr?: number;
  ez?: (t: number) => number;
};

export interface CamState {
  x: number;
  y: number;
  s: number;
  r: number;
}

/**
 * Evaluator Rantai Kamera Estafet (Additive Keyframe Overlapping).
 * V_total(t) = sum(V_i(t)) -> momentum kontinu & inertia arc organik di setiap belokan.
 */
export const evalCamChain = (
  f: number,
  moves: CamMove[],
  base: {x?: number; y?: number; s?: number; r?: number} = {}
): CamState => {
  let x = base.x ?? 0;
  let y = base.y ?? 0;
  let s = base.s ?? 1;
  let r = base.r ?? 0;
  for (const m of moves) {
    const ez = m.ez ?? EZ.amMid;
    if (m.dx) x += add(f, m.s, m.e, m.dx, ez);
    if (m.dy) y += add(f, m.s, m.e, m.dy, ez);
    if (m.ds) s += add(f, m.s, m.e, m.ds, ez);
    if (m.dr) r += add(f, m.s, m.e, m.dr, ez);
  }
  return {x, y, s, r};
};

/**
 * Evaluasi kamera + kecepatan sesaat (px/frame) untuk dynamic motion blur berbasis data gerak.
 */
export const evalCamWithVelocity = (
  f: number,
  moves: CamMove[],
  base: {x?: number; y?: number; s?: number; r?: number} = {}
): CamState & {vx: number; vy: number; speed: number} => {
  const curr = evalCamChain(f, moves, base);
  const prev = evalCamChain(Math.max(0, f - 1), moves, base);
  const vx = curr.x - prev.x;
  const vy = curr.y - prev.y;
  const speed = Math.hypot(vx, vy);
  return {...curr, vx, vy, speed};
};

/** Progress helper 0..1 */
export const prog = (
  f: number,
  start: number,
  end: number,
  easing: (t: number) => number = EZ.amOut
): number => interpolate(f, [start, end], [0, 1], {easing, ...CLAMP});

/** Smooth hex color interpolation (always returns valid #rrggbb so chaining mixHex works cleanly!) */
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHexByte(v: number): string {
  return Math.max(0, Math.min(255, Math.round(v)))
    .toString(16)
    .padStart(2, "0");
}

export function mixHex(a: string, b: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const r = r1 + (r2 - r1) * clamped;
  const g = g1 + (g2 - g1) * clamped;
  const bl = b1 + (b2 - b1) * clamped;
  return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(bl)}`;
}
