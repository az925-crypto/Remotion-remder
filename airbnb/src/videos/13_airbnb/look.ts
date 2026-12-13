// Look for 13_airbnb: 2008 San Francisco — dim startup apartment, harsh investor boardroom,
// bright supermarket, a night of gluing boxes, a campaign street, a newsroom, and the warm
// Y-Combinator interview room + the glowing Airbnb world map finale.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],            // hook / start / flop / debt: the apartment (interior)
  [R.reject, 'workshop'],     // boardroom
  [R.idea, 'day'],            // campaign street (exterior)
  [R.craft, 'workshop'],      // supermarket
  [R.glue, 'workshop'],       // apartment floor, night
  [R.price, 'workshop'],
  [R.doubt, 'day'],           // campaign street again
  [R.boom, 'workshop'],       // newsroom
  [R.cash, 'workshop'],       // apartment, now bright
  [R.pitch, 'workshop'],      // Y-Combinator room
  [R.turn, 'workshop'],
  [R.quote, 'workshop'],      // triumphant warm finale
  [R.end, 'workshop'],
];

/** Every set sits at the origin: interiors are practical-lit (warm lamp pool) by default. */
export const INTERIOR = {
  shots: ['hook', 'start', 'flop', 'debt', 'reject', 'craft', 'glue', 'price', 'boom', 'cash', 'pitch', 'turn', 'quote', 'end'] as string[],
  centre: [0, 0.5] as [number, number],
  pool: [0, 0, 0.5] as [number, number, number],
  lamp: [0, 4.2, 0.6] as [number, number, number],
  lampPt: [0, 4.0, 0.6] as [number, number, number],
  cool: [0, 2.6, 4.0] as [number, number, number],
  warm: [0, 3.4, 1.0] as [number, number, number],
};

/** 0 = normal bright room; 0.55 = dark debt night; 0.5 = cold grey city; 0.35 = night gluing boxes. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.hook && t < R.start) return 0.06;    // hook
  if (t >= R.start && t < R.flop) return 0.06;    // start
  if (t >= R.flop && t < R.debt) return 0.34;     // flop: dim, discouraged
  if (t >= R.debt && t < R.reject) return 0.55;   // debt: dark desk
  if (t >= R.reject && t < R.idea) return 0.42;   // boardroom
  if (t >= R.idea && t < R.craft) return 0.0;     // campaign street (day)
  if (t >= R.craft && t < R.glue) return 0.04;    // supermarket, bright
  if (t >= R.glue && t < R.price) return 0.36;    // night of gluing boxes
  if (t >= R.price && t < R.doubt) return 0.16;   // price close-up, warm
  if (t >= R.doubt && t < R.boom) return 0.0;     // campaign street again (day)
  if (t >= R.boom && t < R.cash) return 0.1;      // newsroom
  if (t >= R.cash && t < R.pitch) return 0.0;     // cash: bright relief
  if (t >= R.pitch && t < R.turn) return 0.2;     // nervous interview
  return 0.04;                                     // turn / quote / end: warm and bright
};
