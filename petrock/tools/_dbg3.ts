import * as THREE from 'three';
import {camAt, applyCam} from '../src/engine/camera/camera';
const cam = new THREE.PerspectiveCamera(40, 9/16, 0.05, 80);
for (const rt of [74.6, 76.0, 77.5, 78.9]) {
  const c = camAt(rt); applyCam(cam, c);
  const pts: [string, THREE.Vector3][] = [
    ['garyrich chest', new THREE.Vector3(176, 1.2, 4.5)],
    ['desk lamp shade', new THREE.Vector3(176, 1.2, 4.1)],
    ['desk top', new THREE.Vector3(176, 0.78, 4.55)],
    ['chair back', new THREE.Vector3(176, 1.15, 4.2)],
  ];
  console.log('rt', rt, 'key', c.key, 'cam', c.p.toArray().map(v=>+v.toFixed(2)), 'anchor', c.anchor.toArray().map(v=>+v.toFixed(2)));
  for (const [n, v] of pts) { const q = v.clone().project(cam); console.log('  ', n, 'screen', q.x.toFixed(2), q.y.toFixed(2), 'dist', cam.position.distanceTo(v).toFixed(2)); }
}
