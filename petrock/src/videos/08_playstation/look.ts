// Look for 08_playstation: a 1991-1995 corporate thriller, colour-coded Nintendo red vs Sony blue/grey.
// Daylight convention halls and boardrooms, a practical-lit Sony lab, then a golden victory act for launch/record.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.launch, 'golden'],
  [R.karma, 'day'],
];

/** Only the Sony lab is a practical-lit interior (one desk lamp pool, cool monitor fill). */
export const INTERIOR = {
  shots: ['build'],
  centre: [116, 3.6] as [number, number],
  pool: [116, 0, 4.35] as [number, number, number],
  lamp: [114.55, 2.5, 2.15] as [number, number, number],
  lampPt: [114.55, 2.42, 2.15] as [number, number, number],
  cool: [118.1, 2.25, 2.9] as [number, number, number],
  warm: [116, 2.8, 3.2] as [number, number, number],
};

/** 0 = normal. A faint cold waft through the betrayal press/boardroom beats, gone by the build. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.shock) return 0;
  if (t < R.shock + 0.7) return ((t - R.shock) / 0.7) * 0.12;
  if (t < R.build - 0.25) return 0.12;
  if (t < R.build + 0.25) return (1 - (t - (R.build - 0.25)) / 0.5) * 0.12;
  return 0;
};
