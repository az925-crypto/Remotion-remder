// Timeline for 09_zmotion_outro (v2 with real ElevenLabs Mike VO): 4.50s (135 frames @ 30fps).
export const FPS = 30;
export const OLD_TOTAL = 135;
export const WORDS: [string, number, number][] = [
  ['Jangan', 0.55, 0.9],
  ['lupa', 0.9, 1.25],
  ['Subscribe', 1.25, 1.95],
  ['dan', 1.95, 2.2],
  ['Like', 2.2, 2.55],
  ['Zmotion!', 2.55, 4.3],
];
export const CAPS: [number, number][] = [
  [0, 1],
  [2, 4],
  [5, 5],
];
export const SHOT_START: Record<string, number> = {
  intro: 0,
  cta: 39,
  brand: 84,
};
export const SHOT_REAL: Record<string, number> = {
  intro: 0.0,
  cta: 1.3,
  brand: 2.8,
};
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 4.5;
export const VOICE_END = 4.5;
export const WARP: [number, number][] = [[0, 0], [4.5, 4.5]];
export const warp = (t: number) => t;
