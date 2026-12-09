// Light & mood story for 10_adidas — day exteriors, warm workshop interior, cold office,
// blue night arena, golden dusk cemetery and golden-hour finale.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.origin, 'workshop'],
  [R.success, 'day'],
  [R.crack, 'day'],
  [R.river, 'day'],
  [R.world, 'day'],
  [R.grave, 'golden'],
  [R.karma, 'day'],
  [R.end, 'golden'],
];

export const INTERIOR = {
  shots: ['origin', 'team'] as string[],
  centre: [0, 5.4] as [number, number],
  pool: [0, 0, 5.4] as [number, number, number],
  lamp: [0, 3.2, 4.2] as [number, number, number],
  lampPt: [0, 3.0, 4.4] as [number, number, number],
  cool: [0, 2.4, 7.0] as [number, number, number],
  warm: [0, 3.0, 4.6] as [number, number, number],
};

/** 0 = normal, 0.6 = cold office years, 0.8 = night arena, 0.28 = dusk cemetery */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.crack && t < R.river) return 0.6;
  if (t >= R.world && t < R.grave) return 0.8;
  if (t >= R.grave && t < R.karma) return 0.28;
  return 0;
};