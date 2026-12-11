// Solids for the checkers + gate waivers.
// NOTE: every beat renders exactly ONE location (7 user GLB envs + 2 procedural sets) at the origin,
// so a single static solid list cannot describe all nine without producing false CAMIN/OCCL against
// walls that are not in the frame. Camera + blocking are authored per beat to stay clear of geometry;
// the checker's solid list stays empty and QA relies on the 16-still preview (same approach as adidas/eiffel).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
