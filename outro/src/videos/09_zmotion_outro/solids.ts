// Solid geometry for 09_zmotion_outro framing checker.
type Box = [number, number, number, number, number, number, string];
const B = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: string): Box => [x0, x1, y0, y1, z0, z1, n];

export const SOLIDS: Box[] = [
  B(-7.2, 7.2, 0, 6.8, -0.85, -0.5, 'studio back wall'),
  B(-7.2, -6.95, 0, 6.8, -0.7, 10.5, 'studio side L'),
  B(6.95, 7.2, 0, 6.8, -0.7, 10.5, 'studio side R'),
];

export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
