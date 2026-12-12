// GLB environments of the "Keripik Kentang / George Crum" short — loaded OUTSIDE the R3F canvas,
// at the composition level (see the note in ../../Root.tsx). Same proven pattern as kfc/: ThreeCanvas
// renders with frameloop="never" and never repaints when a model mounts late (pre remotion v4.0.550),
// so every GLB is parsed while Remotion holds the frame, and the canvas' first commit already has geometry.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {staticFile} from 'remotion';
import {lookToon} from '../../engine/look/look';

export type EnvLoc = 'lake' | 'dining' | 'kitchen' | 'board' | 'pan' | 'market' | 'stage';

export const ENV_FILES: Record<EnvLoc, string> = {
  lake: 'keripik-lokasi-01-moons-lake-house.glb',
  dining: 'keripik-lokasi-02-ruang-makan-klasik.glb',
  kitchen: 'keripik-lokasi-03-dapur-restoran-1853.glb',
  board: 'keripik-lokasi-04-talenan-pisau.glb',
  pan: 'keripik-lokasi-05-wajan-minyak-garam.glb',
  market: 'keripik-lokasi-06-lorong-supermarket.glb',
  stage: 'keripik-lokasi-07-panggung-keripik-raksasa.glb',
};

const SCENES = new Map<string, THREE.Group>();
/** diagnostics (read by the debug HUD in props.tsx) */
export const envStatus: {msg: string} = {msg: 'no GLB loaded yet'};
/** how many times the env pipeline ran (debug HUD) */
export const envCount: {env: number; node: number; load: number; firstLoc: string} = {env: 0, node: 0, load: 0, firstLoc: '-'};

/** convert every GLB material to the kit's toon look, keeping the embedded PNG textures */
function convert(root: THREE.Object3D) {
  const seen = new Map<THREE.Material, THREE.Material>();
  let meshes = 0, maps = 0;
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as unknown as {isMesh?: boolean}).isMesh) return;
    meshes++;
    m.castShadow = true; m.receiveShadow = true;
    const src = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.MeshStandardMaterial | undefined;
    if (!src) return;
    let out = seen.get(src);
    if (!out) {
      const map = (src.map as THREE.Texture | null) ?? null;
      if (map) { map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true; }
      const emis = src.emissive && !(src.emissive.r === 0 && src.emissive.g === 0 && src.emissive.b === 0);
      out = lookToon({
        map, color: src.color ? src.color.clone() : '#ffffff', side: src.side,
        transparent: src.transparent, opacity: src.opacity ?? 1,
        ...(emis ? {emissive: src.emissive.clone(), emissiveMap: map, emissiveIntensity: 0.9} : {}),
      });
      seen.set(src, out);
    }
    m.material = out;
    if ((out as THREE.MeshToonMaterial).map) maps++;
  });
  return {meshes, maps};
}

let job: Promise<void> | null = null;
/** parse every environment GLB once; resolves when all scenes are in the cache */
export function preloadEnvs(): Promise<void> {
  if (!job) {
    const loader = new GLTFLoader();
    job = Promise.all(Object.entries(ENV_FILES).map(([loc, file]) => new Promise<void>((res, rej) => {
      loader.load(staticFile(`keripik/env/${file}`), (gltf) => {
        try {
          const g = gltf.scene; const st = convert(g); g.name = `env:${loc}`;
          SCENES.set(file, g);
          const bb = new THREE.Box3().setFromObject(g);
          envStatus.msg = `${file} meshes=${st.meshes} maps=${st.maps} bbox=${bb.min.toArray().map((v) => v.toFixed(1)).join(',')}..${bb.max.toArray().map((v) => v.toFixed(1)).join(',')}`;
          res();
        } catch (e) { rej(e); }
      }, undefined, (e: unknown) => { envStatus.msg = `${file} LOAD FAILED: ${e instanceof Error ? e.message : String(e)}`; rej(e); });
    }))).then(() => undefined);
  }
  return job;
}

export const cacheSize = () => SCENES.size;
export const allReady = () => SCENES.size === Object.keys(ENV_FILES).length;
/** synchronous accessor used INSIDE the canvas (no async, no state) */
export const getEnv = (loc: EnvLoc): THREE.Group | null => SCENES.get(ENV_FILES[loc]) ?? null;
