// Look for 14_hedy: 1940s Hollywood glamour, warm night workshop, dark WWII ocean,
// classic music room, cold US Navy command office, dusty military archive, bright modern Wi-Fi city.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'golden'],        // hook: dramatic split
  [R.star, 'golden'],   // star: Hollywood red carpet
  [R.night, 'workshop'],// night: quiet study
  [R.war, 'day'],       // war: dark ocean (mood darkened)
  [R.idea, 'workshop'], // idea: back at desk
  [R.team, 'workshop'], // team: music room
  [R.hop, 'workshop'],  // hop: 88 frequencies
  [R.jam, 'day'],       // jam: ocean victory
  [R.patent, 'workshop'], // patent: Navy desk stamp
  [R.reject, 'workshop'], // reject: cold Navy room
  [R.mock, 'golden'],   // mock: general -> war-bond stage
  [R.wait, 'workshop'], // wait: dark military archive
  [R.boom, 'workshop'], // boom: bright modern lab
  [R.tech, 'day'],      // tech: modern city + giant smartphone
  [R.honor, 'golden'],  // honor: golden Hall of Fame
  [R.end, 'day'],       // end: duality (Hollywood <-> Modern Wi-Fi)
];

export const INTERIOR = {
  shots: ['night', 'idea', 'team', 'hop', 'patent', 'reject', 'wait', 'boom'] as string[],
  centre: [0, 0.2] as [number, number],
  pool: [0, 0, 0.2] as [number, number, number],
  lamp: [0, 4.2, 0.5] as [number, number, number],
  lampPt: [0, 4.0, 0.5] as [number, number, number],
  cool: [0, 2.8, 4.0] as [number, number, number],
  warm: [0, 3.4, 1.0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.hook && t < R.star) return 0.08;
  if (t >= R.star && t < R.night) return 0.0;
  if (t >= R.night && t < R.war) return 0.28;
  if (t >= R.war && t < R.idea) return 0.52;
  if (t >= R.idea && t < R.team) return 0.14;
  if (t >= R.team && t < R.hop) return 0.06;
  if (t >= R.hop && t < R.jam) return 0.12;
  if (t >= R.jam && t < R.patent) return 0.22;
  if (t >= R.patent && t < R.reject) return 0.04;
  if (t >= R.reject && t < R.mock) return 0.42;
  if (t >= R.mock && t < R.wait) return 0.30;
  if (t >= R.wait && t < R.boom) return 0.58;
  if (t >= R.boom && t < R.tech) return 0.0;
  if (t >= R.tech && t < R.honor) return 0.04;
  if (t >= R.honor && t < R.end) return 0.0;
  return 0.05;
};
