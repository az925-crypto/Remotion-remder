// Timeline for 09_zmotion_outro: standalone 5.5s (165 frames @ 30fps) reusable outro for Zmotion.
export const FPS = 30;
export const OLD_TOTAL = 165;
export const WORDS: [string, number, number][] = [
  ['Jangan', 0.25, 0.75],
  ['lupa', 0.75, 1.55],
  ['Subscribe', 1.8, 2.55],
  ['dan', 2.55, 2.95],
  ['Like', 2.95, 3.65],
  ['Zmotion!', 3.85, 5.25],
];
export const CAPS: [number, number][] = [
  [0, 1],
  [2, 4],
  [5, 5],
];
export const SHOT_START: Record<string, number> = {
  intro: 0,
  cta: 54,
  brand: 111,
};
export const SHOT_REAL: Record<string, number> = {
  intro: 0.0,
  cta: 1.8,
  brand: 3.7,
};
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 5.5;
export const VOICE_END = 5.5;
export const WARP: [number, number][] = [[0, 0], [5.5, 5.5]];
export const warp = (t: number) => t;
