// Solids for checkers: include downtown buildings & street furniture in the Boston Town corridor (x > 4)
// so all Boston street beats are validated without ghost street-cars blocking the ocean/lake/island/sawmill at x ≈ 0.
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = townSolids().filter((b) => b[0] > 5);
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
