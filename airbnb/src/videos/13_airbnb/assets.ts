// GLB environments of the Airbnb short — loaded OUTSIDE the R3F canvas, at the composition level.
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

export type EnvLoc = 'apartment' | 'boardroom' | 'supermarket' | 'cerealfloor' | 'campaign' | 'newsroom' | 'yc';

export const ENV_FILES: Record<EnvLoc, string> = {
  apartment: 'airbnb-lokasi-01-apartemen-kasur-udara.glb',
  boardroom: 'airbnb-lokasi-02-ruang-rapat-investor.glb',
  supermarket: 'airbnb-lokasi-03-lorong-supermarket.glb',
  cerealfloor: 'airbnb-lokasi-04-lantai-kotak-sereal.glb',
  campaign: 'airbnb-lokasi-05-stand-jualan-pemilu.glb',
  newsroom: 'airbnb-lokasi-06-studio-berita-koran.glb',
  yc: 'airbnb-lokasi-07-yc-peta-dunia.glb',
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
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as unknown as {isMesh?: boolean}).isMesh) return;
    meshes++;
    // Only large occluders cast shadows: the user pack has ~90-150 tiny meshes per location (avg ~21 tri),
    // so casting a shadow from every one of them costs a shadow-pass draw per mesh for no visible gain.
    // Everything still receives shadows. (world scale is applied so scaled nodes are judged correctly.)
    m.geometry.computeBoundingBox();
    const bs = m.geometry.boundingBox ? m.geometry.boundingBox.getSize(new THREE.Vector3()) : null;
    const ws = m.getWorldScale(new THREE.Vector3());
    m.castShadow = !!bs && Math.max(bs.x * ws.x, bs.y * ws.y, bs.z * ws.z) > 0.7;
    m.receiveShadow = true;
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
      loader.load(staticFile(`airbnb/env/${file}`), (gltf) => {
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
