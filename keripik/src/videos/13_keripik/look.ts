// Light & mood for 13_keripik: warm 1853 daylight through the restaurant, golden finale on the chip stage.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.end, 'golden'],
];

// The engine's grocery-workshop practical-lamp pool is unused here (no shot switches to it): every
// location is lit by its own kit/GLB + the TOD rig, so INTERIOR.stays off.
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 2] as [number, number],
  pool: [0, 0, 2] as [number, number, number],
  lamp: [0, 2.5, 2] as [number, number, number],
  lampPt: [0, 2.3, 2] as [number, number, number],
  cool: [0, 2.2, 3] as [number, number, number],
  warm: [0, 2.7, 2] as [number, number, number],
};

/** 0 = bright 1853 day. A short cold wash on the frustration beats (reject -> mad) reads "heat rising". */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.reject) return 0;
  if (t < R.reject + 0.6) return ((t - R.reject) / 0.6) * 0.22;
  if (t < R.slice - 0.3) return 0.22;
  if (t < R.slice + 0.4) return (1 - (t - (R.slice - 0.3)) / 0.7) * 0.22;
  return 0;
};
