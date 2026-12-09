// Look for 09_zmotion_outro: warm golden-studio key lighting matching Zmotion's gold/navy brand palette.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'golden']];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 3.5] as [number, number],
  pool: [0, 0, 3.85] as [number, number, number],
  lamp: [0, 3.8, 2.2] as [number, number, number],
  lampPt: [0, 3.6, 2.2] as [number, number, number],
  cool: [-2.4, 2.6, 2.4] as [number, number, number],
  warm: [2.4, 2.6, 2.4] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
