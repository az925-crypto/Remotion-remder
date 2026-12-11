// tools/dbg_cam.ts — headless camera/staging diagnostic (no WebGL needed).
//   npx tsx --tsconfig src/videos/12_kfc/tsconfig.json tools/dbg_cam.ts [frame ...]
import * as THREE from 'three';
import {TOTAL} from '@story/timeline';
import {stage, velocities} from '../src/engine/core/staging';
import {camAt, applyCam, charPts} from '../src/engine/camera/camera';

const detail = (st: any, f: number, vel: any[], cam: THREE.PerspectiveCamera) => {
  st.people.forEach((p: any, i: number) => {
    const q = charPts(p, f, cam.position, vel[i]);
    const pr = (v: THREE.Vector3) => { const n = v.clone().project(cam); return `${n.x.toFixed(2)},${n.y.toFixed(2)}`; };
    console.log(`     ${p.who} z=${p.p[2].toFixed(2)} top=${pr(q.top)} chin=${pr(q.chin)} chL=${pr(q.cheekL)} chR=${pr(q.cheekR)}`);
  });
};

const ASPECT = 1080 / 1920;
const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
const frames = process.argv.slice(2).map(Number).filter((v) => !Number.isNaN(v));
const list = frames.length ? frames : [240, 340, 680, 905, 1090, 1160, 1420, 1610, 1790, 2110, 2300, 2410, 2560, 2620, 2920, 3230];
console.log(`TOTAL=${TOTAL}`);
for (const f of list) {
  const rt = f / 30, st = stage(f), vel = velocities(f, st), c = camAt(rt); applyCam(cam, c);
  const fw = new THREE.Vector3(); cam.getWorldDirection(fw);
  const proj = (p: [number, number, number]) => { const n = new THREE.Vector3(...p).project(cam); return `(${n.x.toFixed(2)},${n.y.toFixed(2)},${n.z.toFixed(2)})`; };
  console.log(`\nf=${f} t=${rt.toFixed(2)} loc=${st.loc} key=${c.key} cam=[${c.p.x.toFixed(2)},${c.p.y.toFixed(2)},${c.p.z.toFixed(2)}] fov=${c.fov.toFixed(1)} anchor=[${c.anchor.x.toFixed(2)},${c.anchor.y.toFixed(2)},${c.anchor.z.toFixed(2)}]`);
  detail(st, f, vel, cam);
}
