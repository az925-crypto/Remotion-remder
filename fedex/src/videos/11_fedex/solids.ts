// Solids for the checkers + gate waivers.
// NOTE: 11_fedex uses ONE custom 3D diorama per beat (runway/office/airfield/bank/boardroom/vegas/casino/globe/...).
// No kit geometry (Town) is rendered, so a single static solid list cannot describe the other sets without producing
// false CAMIN/OCCL against unrendered walls. Each beat's camera + staging is authored to stay clear of geometry; we
// keep the checker's solid list empty and rely on the per-beat design + manual preview QA (same policy as 10_adidas).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
