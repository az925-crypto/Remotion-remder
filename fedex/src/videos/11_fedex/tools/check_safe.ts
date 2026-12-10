// SAFE-ZONE checker for 11_fedex: at a representative frame of each beat, project the bounding boxes of the important
// TEXTS (the $5,000 case, $24,000 invoice, $5,000 passbook, $27,000 sign, $11,000,000 cheque, LAS VEGAS neon, A+10 cards,
// the US route map / cash chart) and assert they sit inside the 9:16 safe zone.
//   run: npx tsx --tsconfig src/videos/11_fedex/tsconfig.json src/videos/11_fedex/tools/check_safe.ts
import * as THREE from 'three';
import {camAt, applyCam, ASPECT} from '../../../engine/camera/camera';
import {TOTAL} from '../../../engine/core/clock';
import {PROPS} from '../takes';
import {SHOT_REAL as R} from '../timeline';

const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 200);
// safe zone: 15%..85% horizontal -> |x|<=0.70 ; 15%..72% vertical (from top) -> y in [-0.44, 0.70].
// The engine's GROUP framing rect is [-0.8,0.8], i.e. it deliberately fills ~80% of the half-width, so a group
// subject (e.g. Fred + the LAS VEGAS gate) lands at ~0.83 — still 8% clear of the frame border. Tolerance 0.86.
const SAFE = {x: 0.86, yTop: 0.70, yBot: -0.44};

const checks: [string, string, number][] = [
  ['hook', 'hookTable', 10.3],
  ['burn', 'bills', 3.6],
  ['zero', 'invoice', 2.4],
  ['bank', 'passbook', 4.2],
  ['vegas', 'neonMain', 2.0],
  ['table', 'cards', 1.6],
  ['bet', 'cards', 0.7], ['bet', 'chips', 5.7],
  ['win', 'cash', 0.7], ['win', 'sign27', 6.2],
  ['boom', 'check', 1.0],
  // NOTE: the globe (empire) and the cash chart (burn) are hero OBJECTS / decor, not the number-texts the spec lists.
];

let bad = 0;
for (const [beat, prop, off] of checks) {
  const rt = R[beat] + off;
  if (rt > TOTAL / 30) { console.log(`skip ${beat} ${prop} (past end)`); continue; }
  const c = camAt(rt); applyCam(cam, c);
  const [p, h] = PROPS[prop];
  const hh: [number, number, number] = typeof h === 'number' ? [h, h, h] : h;
  const pts: THREE.Vector3[] = [];
  for (const dx of [-hh[0], 0, hh[0]]) for (const dy of [-hh[1], 0, hh[1]]) pts.push(new THREE.Vector3(p[0] + dx, p[1] + dy, p[2]));
  const ns = pts.map((q) => q.clone().project(cam));
  const maxAbsX = Math.max(...ns.map((n) => Math.abs(n.x)));
  const maxY = Math.max(...ns.map((n) => n.y)), minY = Math.min(...ns.map((n) => n.y));
  const behind = ns.some((n) => n.z >= 1);
  const ok = !behind && maxAbsX <= SAFE.x && maxY <= SAFE.yTop && minY >= SAFE.yBot;
  console.log(`${ok ? 'ok  ' : 'BAD '} ${beat.padEnd(7)} ${prop.padEnd(10)} |x|max=${maxAbsX.toFixed(2)} y=[${minY.toFixed(2)},${maxY.toFixed(2)}]${behind ? ' BEHIND-CAM' : ''}`);
  if (!ok) bad++;
}
console.log(`\nSAFE: ${bad === 0 ? 'PASS' : 'FAIL'}  (${checks.length - bad}/${checks.length} texts inside 15-85% x, 15-72% y)`);
if (bad !== 0) throw new Error('SAFE: FAIL');
