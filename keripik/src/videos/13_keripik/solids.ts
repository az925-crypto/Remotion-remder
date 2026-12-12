// Solids for the checkers + gate waivers.
//
// 10 locations, each rendered at the origin from its own GLB / procedural set — a single static solid
// box would only fire false CAMIN/OCCL against geometry that is not in the frame, exactly as noted in
// CATATAN-BIKIN-SHORT §7. We therefore keep the solids empty and rely on the 16-still eye inspection +
// QA pass (the "standing inside a prop" class of bug is not caught by the gates when solids are empty).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
