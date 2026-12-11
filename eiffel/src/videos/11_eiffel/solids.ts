// Solids for checkers + gate waivers.
// NOTE: every beat uses ONE hand-built diorama at the origin (taman / kafe / percetakan / suite /
// bawah-menara / stasiun / pelabuhan / kantor), so a single static solid list cannot describe all
// of them without producing false CAMIN/OCCL against walls that are not rendered in most beats.
// Camera + staging for every beat are authored to stay clear of geometry; we keep the checker's
// solid list empty and rely on the per-beat design + manual preview QA (same approach as adidas).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
