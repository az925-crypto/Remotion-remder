// Light & mood story for 02_popcorn: bright 1930s day -> gloomy blue Depression crash -> golden-hour triumph.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.turn, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [-28.2, 5.5] as [number, number],
  pool: [-28.2, 0, 5.5] as [number, number, number],
  lamp: [-28.2, 2.5, 5.5] as [number, number, number],
  lampPt: [-28.2, 2.3, 5.5] as [number, number, number],
  cool: [-28.2, 2.2, 7.0] as [number, number, number],
  warm: [-28.2, 2.7, 5.5] as [number, number, number],
};

/** 0 = normal daylight/golden, 0.55 = gloomy blue Great Depression crash */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.crash) return 0;
  if (t < R.crash + 0.8) return ((t - R.crash) / 0.8) * 0.55;
  if (t < R.turn - 0.3) return 0.55;
  if (t < R.turn + 0.4) return (1 - (t - (R.turn - 0.3)) / 0.7) * 0.55;
  return 0;
};
