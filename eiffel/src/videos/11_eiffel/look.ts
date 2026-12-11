// Look for 11_eiffel: bright 1925 Paris day exteriors, dim practical-lit interiors
// (forgery room / hotel suite / Poisson's office), then a golden finale.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.forge, 'workshop'],
  [R.tour, 'day'],
  [R.target, 'workshop'],
  [R.flee, 'day'],
  [R.shame, 'workshop'],
  [R.repeat, 'day'],
  [R.bust, 'day'],
  [R.end, 'golden'],
];

/** Only the interiors are practical-lit (lamp pools). All sets sit at the origin. */
export const INTERIOR = {
  shots: ['forge', 'invite', 'pitch', 'scrap', 'target', 'bribe', 'shame'] as string[],
  centre: [0, 1.5] as [number, number],
  pool: [0, 0, 1.2] as [number, number, number],
  lamp: [0, 4.0, 1.0] as [number, number, number],
  lampPt: [0, 3.8, 1.0] as [number, number, number],
  cool: [0, 2.4, 3.6] as [number, number, number],
  warm: [0, 3.2, 1.2] as [number, number, number],
};

/** 0 = normal day; 0.85 = deep night (rail station / harbor), 0.8 = lonely night office, 0.12 = dim warm room. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.forge && t < R.tour) return 0.14;
  if (t >= R.target && t < R.flee) return 0.14;
  if (t >= R.flee && t < R.shame) return 0.85;
  if (t >= R.shame && t < R.repeat) return 0.8;
  if (t >= R.bust && t < R.end) return 0.62;
  return 0;
};
