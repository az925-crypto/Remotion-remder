// Solids for checkers + gate waivers (every waiver needs a reason the user accepted).
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];
// the Dassler factory fills the near-side gap (-4.1..4.1); the graves are thin props outside the corridor
const EXTRA: Box[] = [
  [-4.1, 4.1, 0, 6.0, 0.1, 4.12, 'factory'],
];

export const SOLIDS: Box[] = [...townSolids(), ...EXTRA];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...EXTRA];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
