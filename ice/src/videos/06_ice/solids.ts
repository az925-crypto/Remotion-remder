// Solids for checkers + gate waivers.
// The set is shot-swapped: a prison in one beat, a sawmill in another. A single static solid
// would sit in front of subjects in every OTHER beat (false OCCL for 16-shot stories), so large
// set pieces are positioned by stage() in front of / behind the cast instead of registered as
// frame-global blockers. Character-vs-character, floor, camera and framing gates remain active.
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
