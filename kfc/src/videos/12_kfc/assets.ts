// GLB environments of the KFC short — loaded OUTSIDE the R3F canvas, at the composition level.
//
// WHY: `<ThreeCanvas>` renders with frameloop="never" and only draws once per Remotion frame after its
// children commit. Automatic re-draw after an async model mount only exists from remotion v4.0.550
// (latest published is 4.0.549), so a model that arrives *after* the canvas mounted is never painted.
// Therefore the projection is: preload + parse every GLB while Remotion holds the frame, and only then
// mount the composition (see src/Root.tsx) — the canvas' first commit already contains the geometry.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {staticFile} from 'remotion';
import {lookToon} from '../../engine/look/look';

export type EnvLoc = 'resto' | 'home' | 'kitchen' | 'highway' | 'carnight' | 'resto1010' | 'branch';

export const ENV_FILES: Record<EnvLoc, string> = {
  resto: 'kfc-lokasi-01-restoran-tutup.glb',
  home: 'kfc-lokasi-02-rumah-sederhana.glb',
  kitchen: 'kfc-lokasi-04-dapur-kecil.glb',
  highway: 'kfc-lokasi-03-jalan-raya-sedan.glb',
  carnight: 'kfc-lokasi-05-mobil-malam-hujan.glb',
  resto1010: 'kfc-lokasi-06-restoran-1010.glb',
  branch: 'kfc-lokasi-07-gerai-kfc-peta.glb',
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

/** CUTAWAY (khusus lokasi parkiran malam): kaca samping mobil diekspor sebagai panel OPAK, jadi orang yang
 *  tidur di kursi belakang tidak pernah terlihat. Sama seperti diorama kit yang tanpa dinding depan, dua panel
 *  kaca samping itu disembunyikan supaya interior mobil terbaca. Dimensi panel: ±0.12-0.16 x 0.62 x 1.62 m. */
function cutawaySidePanes(g: THREE.Object3D) {
  g.updateMatrixWorld(true);
  const bb = new THREE.Box3(), sz = new THREE.Vector3();
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as unknown as {isMesh?: boolean}).isMesh) return;
    bb.setFromObject(m); bb.getSize(sz);
    if (sz.x <= 0.25 && sz.y > 0.45 && sz.y < 0.85 && sz.z > 1.3 && sz.z < 1.9) m.visible = false;
  });
}

let job: Promise<void> | null = null;
/** parse every environment GLB once; resolves when all scenes are in the cache */
export function preloadEnvs(): Promise<void> {
  if (!job) {
    const loader = new GLTFLoader();
    job = Promise.all(Object.entries(ENV_FILES).map(([loc, file]) => new Promise<void>((res, rej) => {
      loader.load(staticFile(`kfc/env/${file}`), (gltf) => {
        try {
          const g = gltf.scene; const st = convert(g); g.name = `env:${loc}`;
          if (loc === 'carnight') cutawaySidePanes(g);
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
