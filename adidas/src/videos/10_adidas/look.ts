// Light & mood story for 10_adidas: bright 1930s day -> cold blue years of the family war -> golden legacy.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.karma, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.0] as [number, number],
  pool: [0, 0, 6.0] as [number, number, number],
  lamp: [0, 2.5, 6.0] as [number, number, number],
  lampPt: [0, 2.3, 6.0] as [number, number, number],
  cool: [0, 2.2, 7.5] as [number, number, number],
  warm: [0, 2.7, 6.0] as [number, number, number],
};

/** 0 = normal daylight, 0.5 = cold blue years of the bitter division (crack -> look) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.crack) return 0;
  if (t < R.split) return ((t - R.crack) / (R.split - R.crack)) * 0.5;
  if (t < R.world) return 0.5;
  if (t < R.world + 0.6) return (1 - (t - R.world) / 0.6) * 0.5;
  return 0;
};
