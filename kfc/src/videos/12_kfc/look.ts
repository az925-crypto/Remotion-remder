// Look for 12_kfc: American roadside daylight, warm practical-lit interiors (kitchen / restaurants),
// a cold rainy night at the parking lot, and a golden-hour finale.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],              // hook / crash: roadside + interstate
  [R.check, 'workshop'],   // home: dim practical living room
  [R.choice, 'workshop'],
  [R.recipe, 'workshop'],  // warm old kitchen
  [R.road, 'day'],         // open highway
  [R.pitch, 'workshop'],   // restaurant kitchen
  [R.no, 'day'],           // three doors, overcast street
  [R.sleep, 'day'],        // night parking lot (mood drives the cold blue)
  [R.count, 'day'],
  [R.turn, 'workshop'],    // restaurant #1010, warm interior
  [R.yes, 'workshop'],
  [R.boom, 'day'],         // KFC branch + map
  [R.empire, 'day'],
  [R.sell, 'golden'],      // coin stage
  [R.end, 'golden'],       // golden hour finale
];

/** Only the interiors are practical-lit (lamp pools). Every set sits at the origin. */
export const INTERIOR = {
  shots: ['check', 'choice', 'recipe', 'pitch', 'turn', 'yes'] as string[],
  centre: [0, 1.5] as [number, number],
  pool: [0, 0, 1.0] as [number, number, number],
  lamp: [0, 3.9, 1.0] as [number, number, number],
  lampPt: [0, 3.7, 1.0] as [number, number, number],
  cool: [0, 2.4, 3.6] as [number, number, number],
  warm: [0, 3.2, 1.2] as [number, number, number],
};

/** 0 = normal day; 0.88 = cold rainy night (parking lot); 0.12 = dim warm room; 0.5 = overcast street. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.check && t < R.recipe) return 0.14;      // dim home
  if (t >= R.recipe && t < R.road) return 0.12;       // warm kitchen
  if (t >= R.pitch && t < R.no) return 0.12;          // restaurant kitchen
  if (t >= R.no && t < R.sleep) return 0.5;           // grey street of closed doors
  if (t >= R.sleep && t < R.count) return 0.7;       // cold rain (not pitch black: the cabin lamp reads)
  if (t >= R.count && t < R.turn) return 0.42;
  if (t >= R.turn && t < R.boom) return 0.1;          // warm, bright restaurant
  if (t >= R.boom && t < R.sell) return 0.06;
  return 0;
};
