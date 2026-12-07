// Light & mood story for 06_ice: cold northern winter -> blazing tropics -> golden triumph.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.arrive, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

/** 0 = normal daylight/golden, 0.5 = bleak blue season of bankruptcy and debtors' prison */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.loss) return 0;
  if (t < R.loss + 0.7) return ((t - R.loss) / 0.7) * 0.5;
  if (t < R.sawdust - 0.4) return 0.5;
  if (t < R.sawdust + 0.4) return (1 - (t - (R.sawdust - 0.4)) / 0.8) * 0.5;
  return 0;
};
