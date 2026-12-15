// Solids for the checkers + gate waivers.
// Each beat renders 1 user GLB environment at the origin, so static solids are left empty
// to avoid false CAMIN/OCCL against unmounted locations. QA relies on the 16-still preview.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
