// Solid set geometry for the framing checker. Boxes are [x0, x1, y0, y1, z0, z1, name]; floors are deliberately absent.
// Walls / large furniture the camera can hit or the set can hide a face behind, not every minor prop.
type Box = [number, number, number, number, number, number, string];
const B = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: string): Box => [x0, x1, y0, y1, z0, z1, n];

export const SOLIDS: Box[] = [
  // ---- CES hall (x = -40) ----
  B(-46.25, -33.75, 0, 6.2, -0.75, -0.45, 'ces back curtain'),
  B(-46.25, -45.95, 0, 6.2, -0.7, 13.4, 'ces side L'),
  B(-34.05, -33.75, 0, 6.2, -0.7, 13.4, 'ces side R'),
  B(-40.58, -39.42, 0, 1.16, 3.19, 3.81, 'ces podium'),
  B(-36.62, -35.68, 0, 0.96, 3.13, 4.07, 'ces prototype plinth'),
  B(-44.65, -44.05, 0, 1.0, 3.3, 3.9, 'ces vip chair L'),
  B(-45.75, -45.15, 0, 1.0, 3.3, 3.9, 'ces vip chair R'),

  // ---- Nintendo throne room (x = 0) ----
  B(-6.2, 6.2, 0, 6.0, -0.75, -0.5, 'throne back wall'),
  B(-6.2, -5.98, 0, 6.0, -0.7, 8.2, 'throne side L'),
  B(5.98, 6.2, 0, 6.0, -0.7, 8.2, 'throne side R'),
  B(-0.72, 0.72, 0, 1.85, 0.42, 1.16, 'throne chair'),
  B(1.72, 2.38, 0, 0.9, 1.62, 2.28, 'throne crown table'),

  // ---- Sony boardroom (x = 40) ----
  B(33.8, 46.2, 0, 6.0, -0.75, -0.5, 'board back wall'),
  B(33.78, 34.0, 0, 6.0, -0.7, 8.2, 'board side L'),
  B(46.0, 46.22, 0, 6.0, -0.7, 8.2, 'board side R'),
  B(38.05, 41.95, 0, 0.8, 3.15, 4.5, 'board table'),
  B(38.05, 38.65, 0, 1.2, 3.72, 4.12, 'board chair A'),
  B(41.35, 41.95, 0, 1.2, 3.72, 4.12, 'board chair B'),
  B(38.05, 38.65, 0, 1.2, 1.95, 2.35, 'board chair C'),
  B(41.35, 41.95, 0, 1.2, 1.95, 2.35, 'board chair D'),

  // ---- press room (x = 80) ----
  B(73.8, 86.2, 0, 5.6, -0.75, -0.5, 'press news wall'),
  B(73.78, 74.0, 0, 6.0, -0.7, 8.2, 'press side L'),
  B(86.0, 86.22, 0, 6.0, -0.7, 8.2, 'press side R'),
  B(79.3, 80.7, 0, 2.0, -0.5, -0.05, 'press tv stand'),

  // ---- Sony lab (x = 116) ----
  B(109.8, 122.2, 0, 6.0, -0.75, -0.5, 'lab back wall'),
  B(109.78, 110.0, 0, 6.0, -0.7, 8.0, 'lab side L'),
  B(122.0, 122.22, 0, 6.0, -0.7, 8.0, 'lab side R'),
  B(113.9, 118.1, 0, 0.9, 3.05, 4.05, 'lab bench'),
  B(111.6, 112.4, 0, 2.0, 0.5, 2.6, 'lab shelf L'),
  B(119.6, 120.4, 0, 2.0, 0.5, 2.6, 'lab shelf R'),

  // ---- developer-relations hall (x = 152) ----
  B(144.4, 159.6, 0, 6.2, -0.75, -0.5, 'studio back wall'),
  B(144.38, 144.6, 0, 6.2, -0.7, 11.0, 'studio side L'),
  B(159.4, 159.62, 0, 6.2, -0.7, 11.0, 'studio side R'),
  B(150.9, 153.1, 0, 1.0, 0.95, 1.95, 'studio reception desk'),

  // ---- game store (x = 188) ----
  B(181.8, 194.2, 0, 6.0, -0.75, -0.5, 'store back wall'),
  B(181.78, 182.0, 0, 6.0, -0.7, 8.5, 'store side L'),
  B(194.0, 194.22, 0, 6.0, -0.7, 8.5, 'store side R'),
  B(186.7, 189.7, 0, 0.98, 2.9, 3.8, 'store counter'),
  B(184.6, 186.5, 0, 1.42, 3.15, 4.75, 'store kiosk'),
  B(189.35, 191.35, 0, 1.55, 2.55, 3.75, 'store box pyramid'),

  // ---- sales-record arena (x = 224) ----
  B(215.8, 232.2, 0, 6.4, -0.75, -0.5, 'chart back wall'),
  B(215.78, 216.0, 0, 6.4, -0.7, 12.0, 'chart side L'),
  B(232.0, 232.22, 0, 6.4, -0.7, 12.0, 'chart side R'),
  B(219.6, 221.0, 0, 3.55, 1.05, 1.95, 'nintendo bar'),
  B(227.9, 229.3, 0, 4.7, 1.05, 1.95, 'playstation bar'),
  B(223.75, 225.05, 0, 0.35, 4.55, 5.65, 'chart podium'),
];

// Logic gate: everything except the furniture the actors deliberately stand inside / sit at.
const LOGIC_SKIP = new Set([
  'board table', 'board chair A', 'board chair B', 'board chair C', 'board chair D',
  'throne chair', 'throne crown table',
]);
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !LOGIC_SKIP.has(b[6]));

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
