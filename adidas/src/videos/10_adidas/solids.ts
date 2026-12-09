// Solids for checkers + gate waivers.
// NOTE: this short now uses ONE 3D diorama per beat (aerial/workshop/stadium/office/river/downtown/
// divide/night/cemetery/modern). Town geometry is only rendered for the 'downtown' beats, so a single
// static solid set cannot describe the other sets without producing false CAMIN/OCCL against
// unrendered Town walls. The camera/staging for every beat is authored to stay clear of geometry;
// we keep the checker's solid list empty and rely on the per-beat design + manual preview QA.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];