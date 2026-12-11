// KFC / KOLONEL SANDERS — "Penjual Resep Ayam" (16 beat, 9 lokasi).
// ENV = 7 GLB buatan user (public/kfc/env/*.glb, origin 0, lantai y=0) + 2 set prosedural
// (deret pintu restoran, panggung koin) dalam gaya toon+ink kit.
// Semua material GLB dikonversi ke lookToon (pertahankan tekstur PNG yang tertanam).
import React, {useEffect, useRef, useState} from 'react';
import {delayRender, continueRender, staticFile} from 'remotion';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {LOOK_RAMP as ramp, lookToon, type Tod} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {Car} from '../../engine/kits/downtown/street';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const TAU = Math.PI * 2;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rx !== 1 || ry !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }
  return t;
};

// ============================================================ procedural textures (story props only)
function makeTextures() {
  return {
    stampReject: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.clearRect(0, 0, 512, 256);
      g.strokeStyle = '#b21e1e'; g.lineWidth = 14; g.strokeRect(16, 16, 480, 224);
      g.fillStyle = '#b21e1e'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 96px ${FONT}`; g.fillText('DITOLAK', 256, 96);
      g.font = `700 74px ${FONT}`; g.fillText('1.009x', 256, 178);
      return tex(c); })(),
    bucket: (() => { const c = cv(512, 512), g = c.getContext('2d')!;
      g.fillStyle = '#c81f26'; g.fillRect(0, 0, 512, 512);
      g.fillStyle = '#f6f1e6'; g.beginPath(); g.moveTo(96, 512); g.lineTo(150, 190); g.lineTo(362, 190); g.lineTo(416, 512); g.closePath(); g.fill();
      g.fillStyle = '#c81f26'; g.font = `700 108px ${FONT}`; g.textAlign = 'center'; g.fillText('KFC', 256, 300);
      g.fillStyle = '#f6f1e6'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(180 + i * 76, 380, 26, 0, TAU); g.fill(); }
      g.fillStyle = '#f7c948'; g.fillRect(150, 190, 212, 18);
      return tex(c); })(),
    cheque2m: (() => { const c = cv(640, 320), g = c.getContext('2d')!;
      g.fillStyle = '#eef3ea'; g.fillRect(0, 0, 640, 320);
      g.strokeStyle = '#2b4a38'; g.lineWidth = 8; g.strokeRect(16, 16, 608, 288);
      g.fillStyle = '#1f362a'; g.font = '700 30px Georgia, serif'; g.fillText('KEUANGAN FEDERAL CHECK', 40, 66);
      g.font = '500 20px Georgia, serif'; g.fillText('SANDERS - KFC : KOLONEL SANDERS', 40, 98);
      g.fillStyle = '#12261c'; g.font = `700 86px ${FONT}`; g.fillText('$2.000.000', 44, 200);
      g.font = '600 22px Georgia, serif'; g.fillText('tujuh puluh tiga tahun · ikon dunia', 44, 250);
      g.strokeStyle = '#8b1a1a'; g.lineWidth = 5; g.beginPath(); g.arc(520, 232, 52, 0, TAU); g.stroke();
      g.fillStyle = '#8b1a1a'; g.font = '700 20px monospace'; g.textAlign = 'center'; g.fillText('LUNAS', 520, 238);
      return tex(c); })(),
    cabang: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.fillStyle = '#f4efe4'; g.fillRect(0, 0, 512, 256);
      g.strokeStyle = '#c81f26'; g.lineWidth = 16; g.strokeRect(12, 12, 488, 232);
      g.fillStyle = '#c81f26'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 104px ${FONT}`; g.fillText('600+', 256, 92);
      g.fillStyle = '#1f1b18'; g.font = `700 56px ${FONT}`; g.fillText('CABANG!', 256, 186);
      return tex(c); })(),
    counter: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.fillStyle = '#14161c'; g.fillRect(0, 0, 512, 256);
      g.strokeStyle = '#f2b234'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 236);
      g.fillStyle = '#f6f1e6'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '500 30px monospace'; g.fillText('PENOLAKAN', 256, 62);
      return {draw: (txt: string, col: string) => { const c2 = cv(512, 256), g2 = c2.getContext('2d')!;
        g2.drawImage(c, 0, 0);
        g2.fillStyle = col; g2.textAlign = 'center'; g2.textBaseline = 'middle';
        g2.font = `700 132px ${FONT}`; g2.fillText(txt, 256, 158);
        return tex(c2); }}; })(),
    kfcSign: (() => { const c = cv(512, 160), g = c.getContext('2d')!;
      g.fillStyle = '#c81f26'; g.fillRect(0, 0, 512, 160);
      g.fillStyle = '#f6f1e6'; g.fillRect(12, 12, 488, 136);
      g.fillStyle = '#c81f26'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 92px ${FONT}`; g.fillText('KFC', 256, 84);
      return tex(c); })(),
    pavement: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.fillStyle = '#4a4a52'; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) { const v = 60 + (i * 37) % 34; g.fillStyle = `rgb(${v},${v},${v + 4})`; g.fillRect((i * 53) % 256, (i * 97) % 256, 2, 2); }
      return tex(c, 3, 3); })(),
    brickWall: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.fillStyle = '#8d5a44'; g.fillRect(0, 0, 256, 256);
      g.fillStyle = '#a86e52'; for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) g.fillRect(k * 64 + (r % 2) * 32, r * 32, 58, 26);
      return tex(c, 3, 3); })(),
  };
}
type Tex = ReturnType<typeof makeTextures>;

// ============================================================ materials
function useKfcMats() {
  return React.useMemo(() => {
    const t = makeTextures();
    const T = (o: THREE.MeshToonMaterialParameters, gloss = 0) => lookToon(o, gloss);
    const glow = (c: string) => new THREE.MeshBasicMaterial({color: new THREE.Color(c), toneMapped: true});
    return {
      tex: t,
      pavement: T({map: t.pavement}),
      brick: T({map: t.brickWall}),
      curb: T({color: '#b9b2a4'}),
      asphalt: T({color: '#3a3a42'}),
      roofTile: T({color: '#8e3b30'}),
      cream: T({color: '#f0e7d6'}),
      creamDark: T({color: '#ded3c0'}),
      wood: T({color: '#6d4a30'}),
      woodDark: T({color: '#41291b'}),
      metal: T({color: '#9aa0a8'}),
      metalDark: T({color: '#3b3f47'}),
      glass: T({color: '#a9c6d8', transparent: true, opacity: 0.55}),
      gold: T({color: '#e8b23c'}, 1.5),
      goldDark: T({color: '#a9761c'}, 1.2),
      red: T({color: '#c81f26'}),
      redDark: T({color: '#8d1a20'}),
      white: T({color: '#f7f4ec'}),
      coin: T({color: '#f2c742'}, 1.5),
      bucket: T({map: t.bucket, side: THREE.DoubleSide, emissive: '#5a1208', emissiveIntensity: 0.5}),
      glowWarm: glow('#ffd79a'),
      glowRed: glow('#ff5a4a'),
      glowCyan: glow('#8fe8ff'),
      spot: glow('#fff4d6'),
      dust: glow('#ffe9c0'),
      rayRed: new THREE.MeshBasicMaterial({color: new THREE.Color('#ff3a2a'), transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false}),
      rain: new THREE.MeshBasicMaterial({color: new THREE.Color('#cfe4f2'), transparent: true, opacity: 0.5, depthWrite: false}),
      cloud: new THREE.MeshBasicMaterial({color: '#f2eee6', transparent: true, opacity: 0.5, depthWrite: false}),
      jacket: T({color: '#f7f4ec'}),
      paper: T({color: '#eee7d4'}),
      steam: new THREE.MeshBasicMaterial({color: '#e8ecf2', transparent: true, opacity: 0.34, depthWrite: false}),
    };
  }, []);
}
export type KfcMats = ReturnType<typeof useKfcMats>;
export {useKfcMats};

// ============================================================ geometry
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
  taper: new THREE.CylinderGeometry(0.34, 0.5, 1, 14),
  sph: new THREE.SphereGeometry(0.5, 14, 10),
  plane: new THREE.PlaneGeometry(1, 1),
  circ: new THREE.CircleGeometry(0.5, 24),
  cone: new THREE.ConeGeometry(0.5, 1, 12),
  dodeca: new THREE.DodecahedronGeometry(0.5, 1),
};
type M = THREE.Material;
const Mesh: React.FC<{g?: THREE.BufferGeometry; mat: M; p?: V3; s?: V3; r?: V3; cast?: boolean; rec?: boolean}> =
  ({g = G.box, mat, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], cast = true, rec = true}) =>
    <mesh geometry={g} material={mat} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow={rec} />;
const Face: React.FC<{mat: M; p: V3; s: [number, number]; ry?: number}> = ({mat, p, s, ry = 0}) =>
  <mesh geometry={G.plane} material={mat} position={p} rotation={[0, ry, 0]} scale={[s[0], s[1], 1]} />;

// ============================================================ GLB environments (user pack)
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
/** diagnostics filled by the loader (read by the debug HUD) */
export const envStatus: {msg: string} = {msg: 'no GLB loaded yet'};
const JOBS = new Map<string, Promise<THREE.Group>>();

/** convert every GLB material to the kit's toon look, keeping the embedded PNG textures */
function toToon(src: THREE.Material): THREE.Material {
  const s = src as THREE.MeshStandardMaterial & {isMeshToonMaterial?: boolean};
  if (s.isMeshToonMaterial) return s;
  const map = (s.map as THREE.Texture | null) ?? null;
  if (map) { map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true; }
  const emis = s.emissive && !(s.emissive.r === 0 && s.emissive.g === 0 && s.emissive.b === 0);
  const t = lookToon({
    map, color: s.color ? s.color.clone() : '#ffffff', side: s.side, transparent: s.transparent, opacity: s.opacity ?? 1,
    ...(emis ? {emissive: s.emissive.clone(), emissiveMap: map, emissiveIntensity: 0.9} : {}),
  });
  return t;
}
function convert(root: THREE.Object3D) {
  const seen = new Map<THREE.Material, THREE.Material>();
  let meshes = 0, maps = 0;
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as any).isMesh) return;
    meshes++;
    m.castShadow = true; m.receiveShadow = true;
    const src = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.Material;
    if (!src) return;
    let out = seen.get(src);
    if (!out) { out = toToon(src); seen.set(src, out); }
    m.material = out;
    if ((out as THREE.MeshToonMaterial).map) maps++;
  });
  return {meshes, maps};
}
function loadEnv(loc: EnvLoc): Promise<THREE.Group> {
  const file = ENV_FILES[loc];
  const hit = SCENES.get(file);
  if (hit) return Promise.resolve(hit);
  let job = JOBS.get(file);
  if (!job) {
    job = new Promise<THREE.Group>((res, rej) => {
      new GLTFLoader().load(staticFile(`kfc/env/${file}`), (gltf) => {
        const g = gltf.scene; const st = convert(g); g.name = `env:${loc}`;
        SCENES.set(file, g);
        const bb = new THREE.Box3().setFromObject(g);
        envStatus.msg = `${file} meshes=${st.meshes} maps=${st.maps} bbox=${bb.min.toArray().map((v) => v.toFixed(1)).join(',')}..${bb.max.toArray().map((v) => v.toFixed(1)).join(',')}`;
        res(g);
      }, undefined, (e: unknown) => { envStatus.msg = `${file} LOAD FAILED: ${e instanceof Error ? e.message : String(e)}`; rej(e); });
    });
    JOBS.set(file, job);
  }
  return job;
}

/** load one environment GLB and hand it to R3F.
 *  The delay handle is created DURING render (Remotion only guarantees to wait for those), and it is
 *  continued after React committed the group, so the captured frame always contains the environment. */
const DEBUG_ENV = true;
export function useEnvModel(loc: EnvLoc): THREE.Group | null {
  const file = ENV_FILES[loc];
  const hit = SCENES.get(file) ?? null;
  const [state, setState] = useState<{g: THREE.Group | null; h: number | null}>(() => (
    hit ? {g: hit, h: null} : {g: null, h: delayRender(`env:${loc}`)}
  ));
  useEffect(() => {
    if (state.g) return;
    let alive = true;
    loadEnv(loc).then((g) => {
      if (!alive) return;
      if (DEBUG_ENV) {
        let n = 0, mats = 0; g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { n++; mats++; } });
        const bb = new THREE.Box3().setFromObject(g);
        console.warn(`[env] ${loc} loaded meshes=${n} bbox=${bb.min.toArray().map((v) => v.toFixed(2))}..${bb.max.toArray().map((v) => v.toFixed(2))} mats=${mats}`);
      }
      setState({g, h: state.h});
    }).catch((e) => {
      console.warn(`[env] ${loc} FAILED ${file}: ${e && e.message ? e.message : e}`);
      setState({g: null, h: state.h});
    });
    return () => { alive = false; };
  }, [loc, state.g, state.h]);
  useEffect(() => {
    if (state.g && state.h !== null) { continueRender(state.h); }
  }, [state.g, state.h]);
  return state.g;
}

/** the loaded environment as a renderable node (shared instance; one loc renders per frame) */
export const EnvNode: React.FC<{loc: EnvLoc; clones?: number; cloneGap?: number}> = ({loc, clones = 0, cloneGap = 0}) => {
  console.warn(`[env] EnvNode render ${loc}`);
  const grp = useEnvModel(loc);
  const [copies, setCopies] = useState<THREE.Group[]>([]);
  useEffect(() => {
    if (!grp || clones <= 0) { setCopies([]); return; }
    setCopies(Array.from({length: clones}, (_, i) => { const c = grp.clone(true); c.position.x = (i + 1) * cloneGap; return c; }));
  }, [grp, clones, cloneGap]);
  if (!grp) return null;
  return (<>
    <primitive object={grp} />
    {copies.map((c, i) => <primitive key={i} object={c} />)}
  </>);
};

// ============================================================ story hero props
/** golden KFC bucket, gleaming (hook closer + finale) */
export const GoldenBucket: React.FC<{m: KfcMats; p: V3; sc?: number; f: number}> = ({m, p, sc = 1, f}) => {
  const t = f / 30, gl = 0.75 + 0.25 * Math.sin(t * 2.1);
  return (
    <group position={p} scale={sc}>
      <mesh geometry={G.taper} material={m.bucket} position={[0, 0.34, 0]} scale={[0.86, 0.68, 0.86]} castShadow />
      <mesh geometry={G.cyl} material={m.white} position={[0, 0.7, 0]} scale={[0.98, 0.08, 0.98]} castShadow />
      <mesh geometry={G.sph} material={m.glowWarm} position={[0, 0.86, 0]} scale={0.42 * gl} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * TAU; return (
        <mesh key={i} geometry={G.box} material={m.coin} position={[Math.cos(a) * 0.5, 0.55 + Math.sin(t * 3 + i) * 0.05, Math.sin(a) * 0.5]} rotation={[0.6, a, 0.4]} scale={[0.2, 0.02, 0.14]} />); })}
      {[0, 1, 2, 3, 4].map((i) => { const ph = (t * 0.8 + i / 5) % 1; return (
        <mesh key={'m' + i} geometry={G.taper} material={m.gold} position={[Math.sin(ph * 8 + i) * 0.55, 1.1 + ph * 1.6, Math.cos(ph * 6 + i) * 0.35]} rotation={[ph * 4, ph * 6, 0]} scale={[0.16, 0.2, 0.16]} />); })}
    </group>
  );
};

/** red "DITOLAK 1.009x" stamp plane */
export const RejectStamp: React.FC<{m: KfcMats; p: V3; s?: [number, number]; ry?: number; sc?: number}> = ({m, p, s = [1.6, 0.8], ry = 0, sc = 1}) => (
  <group position={p} scale={sc} rotation={[0, ry, 0]}>
    <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.stampReject, transparent: true, side: THREE.DoubleSide})}
      scale={[s[0], s[1], 1]} castShadow />
  </group>
);

/** the rejection counter board (100x -> 500x -> 1.009x), texture cached per value */
const countCache = new Map<string, THREE.Texture>();
export const CountBoard: React.FC<{m: KfcMats; p: V3; s: [number, number]; ry?: number; txt: string; col: string}> = ({m, p, s, ry = 0, txt, col}) => {
  const key = `${txt}|${col}`;
  let t = countCache.get(key);
  if (!t) { t = m.tex.counter.draw(txt, col); countCache.set(key, t); }
  return <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: t, side: THREE.DoubleSide})} position={p} rotation={[0, ry, 0]} scale={[s[0], s[1], 1]} />;
};

/** KFC storefront (used for the golden-hour finale on the open highway) */
export const KfcStorefront: React.FC<{m: KfcMats; p: V3; ry?: number; f: number; lit?: boolean}> = ({m, p, ry = 0, f, lit = true}) => {
  const t = f / 30, fl = lit ? 0.85 + 0.15 * Math.sin(t * 1.7) : 0.25;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Mesh mat={m.cream} p={[0, 1.55, 0]} s={[7.6, 3.1, 3.2]} />
      <Mesh mat={m.red} p={[0, 3.6, 0.1]} s={[7.9, 0.9, 3.4]} />
      <Mesh mat={m.redDark} p={[0, 0.28, 1.7]} s={[7.9, 0.56, 0.3]} />
      {[-2.55, -0.85, 0.85, 2.55].map((wx) => <mesh key={wx} geometry={G.plane} material={m.glowWarm} position={[wx, 1.5, 1.62]} scale={[1.3, 1.5, 1]} />)}
      <mesh geometry={G.box} material={m.glass} position={[0, 1.1, 1.68]} scale={[0.9, 2.0, 0.1]} />
      <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.kfcSign, side: THREE.DoubleSide})} position={[0, 3.1, 1.72]} scale={[2.6, 0.82, 1]} />
      <mesh geometry={G.sph} material={m.glowRed} position={[0, 3.05, 1.9]} scale={0.5 * fl} />
      {[-3.8, 3.8].map((px) => (<group key={px} position={[px, 0, 1.2]}>
        <Mesh g={G.cyl} mat={m.metalDark} p={[0, 2.4, 0]} s={[0.12, 4.8, 0.12]} />
        <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.kfcSign, side: THREE.DoubleSide})} position={[0, 4.9, 0]} scale={[1.5, 0.47, 1]} />
      </group>))}
    </group>
  );
};

/** 600+ CABANG board */
export const CabangBoard: React.FC<{m: KfcMats; p: V3; s: [number, number]; ry?: number}> = ({m, p, s, ry = 0}) => (
  <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.cabang, side: THREE.DoubleSide})} position={p} rotation={[0, ry, 0]} scale={[s[0], s[1], 1]} />
);

/** big $2.000.000 cheque on a podium */
export const Cheque2M: React.FC<{m: KfcMats; p: V3; s?: [number, number]; ry?: number; tilt?: number}> = ({m, p, s = [1.5, 0.75], ry = 0, tilt = -0.5}) => (
  <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.cheque2m, side: THREE.DoubleSide})}
    position={p} rotation={[tilt, ry, 0]} scale={[s[0], s[1], 1]} castShadow />
);

/** gold coins scattered on a floor (deterministic) */
export const Coins: React.FC<{m: KfcMats; n?: number; spread?: [number, number]; y?: number; seed?: number}> = ({m, n = 70, spread = [7, 5], y = 0.03, seed = 7}) => (
  <>{Array.from({length: n}, (_, i) => {
    const r = ((i * 2654435761) % 1000) / 1000, q = ((i * 40503) % 997) / 997, s = ((i * 7919) % 983) / 983;
    return <mesh key={i} geometry={G.cyl} material={s > 0.75 ? m.gold : m.coin}
      position={[((r - 0.5) * spread[0]) + (seed % 3) * 0.1, y + (s > 0.75 ? 0.02 + s * 0.03 : 0), ((q - 0.5) * spread[1])]}
      rotation={[s > 0.75 ? Math.PI / 2 + 0.4 : 0, r * 6, 0]} scale={[0.17 + s * 0.06, 0.02, 0.17 + s * 0.06]} castShadow />;
  })}</>
);

/** white spare jacket folded on a chair (the "choice" beat hero prop) */
export const WhiteJacket: React.FC<{m: KfcMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh mat={m.jacket} p={[0, 0.14, 0]} s={[0.62, 0.16, 0.5]} r={[0.06, 0.1, 0]} />
    <Mesh mat={m.jacket} p={[0.02, 0.3, -0.02]} s={[0.5, 0.18, 0.4]} r={[0.1, -0.14, 0.05]} />
    <Mesh mat={m.creamDark} p={[0, 0.22, 0.18]} s={[0.3, 0.1, 0.2]} r={[0.3, 0, 0]} />
  </group>
);

// ============================================================ procedural set 8 — deret pintu restoran
/** three roadside restaurant doors + a lone stretch of road (the "1.009 rejections" beats) */
export const DoorsSet: React.FC<{m: KfcMats; f: number}> = ({m, f}) => {
  const t = f / 30;
  const doors: [number, number, string, string][] = [[-7.4, 0.0, '#8d3a30', '#f0e7d6'], [0, 0.35, '#4a6a8a', '#f2c94c'], [7.4, -0.2, '#6a6a52', '#c81f26']];
  return (
    <group>
      <Mesh mat={m.pavement} p={[0, -0.12, 6]} s={[40, 0.24, 34]} rec />
      <Mesh mat={m.asphalt} p={[0, -0.13, -6]} s={[40, 0.26, 14]} rec />
      <Mesh mat={m.curb} p={[0, -0.06, 0.9]} s={[40, 0.3, 0.5]} rec />
      <Mesh mat={m.asphalt} p={[0, -0.02, 2.5]} s={[40, 0.06, 2.6]} rec />
      {doors.map(([x, rzz, wall, sign], i) => (
        <group key={i} position={[x, 0, -0.6]} rotation={[0, rzz, 0]}>
          <Mesh mat={m.brick} p={[0, 2.1, 0]} s={[6.2, 4.2, 0.6]} />
          <Mesh mat={m.woodDark} p={[0, 3.9, 0.42]} s={[6.6, 0.5, 0.9]} />
          <Mesh mat={m.wood} p={[0, 1.15, 0.34]} s={[1.5, 2.3, 0.14]} />
          <Mesh mat={m.metal} p={[0.48, 1.15, 0.45]} s={[0.1, 0.1, 0.1]} />
          <Mesh mat={m.glass} p={[-1.9, 1.5, 0.34]} s={[1.9, 1.3, 0.09]} />
          <Mesh mat={m.glass} p={[1.9, 1.5, 0.34]} s={[1.9, 1.3, 0.09]} />
          <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.kfcSign, side: THREE.DoubleSide})} position={[0, 2.55, 0.4]} scale={[1.5, 0.47, 1]} />
          <mesh geometry={G.plane} material={m.glowWarm} position={[0, 1.5, 0.32]} scale={[0.5, 0.5, 1]} />
          <group position={[0, 2.95, 0.75]}>
            <Mesh mat={sign === '#f0e7d6' ? m.cream : m.creamDark} p={[0, 0, 0]} s={[2.3, 0.62, 0.1]} />
            <mesh geometry={G.plane} material={m.dust} position={[0, 0, 0.06]} scale={[0.3, 0.3, 1]} />
          </group>
          <Mesh mat={m.metalDark} p={[0, 4.35, 0.8]} s={[0.16, 0.7, 0.16]} />
          <mesh geometry={G.sph} material={m.glowWarm} position={[0, 4.72, 0.8]} scale={0.22} />
        </group>))}
      {/* the road it all sits on */}
      <Mesh mat={m.asphalt} p={[0, -0.14, -11]} s={[46, 0.28, 9]} rec />
      {[-16, -8, 0, 8, 16].map((lx) => (<group key={lx} position={[lx, 0, -4.6]}>
        <Mesh g={G.cyl} mat={m.metalDark} p={[0, 1.4, 0]} s={[0.16, 2.8, 0.16]} />
        <Mesh mat={m.metal} p={[0, 2.9, -0.1]} s={[0.3, 0.12, 0.7]} />
        <mesh geometry={G.sph} material={m.glowWarm} position={[0, 2.82, 0.28]} scale={0.2} />
      </group>))}
      <mesh geometry={G.plane} material={m.cloud} position={[-9, 6.4, -16]} scale={[14, 4, 1]} />
      <mesh geometry={G.plane} material={m.cloud} position={[8, 7.2, -18]} scale={[16, 4.4, 1]} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const ph = (t * 0.25 + i / 6) % 1; const x = -20 + ph * 40; return (
        <mesh key={'c' + i} geometry={G.sph} material={m.cloud} position={[x, 8.2 + (i % 3) * 0.6, -14 - (i % 2) * 3]} scale={[3.4, 1.5, 2]} />); })}
    </group>
  );
};

// ============================================================ procedural set 9 — panggung koin emas
/** bright stage floor strewn with gold coins + spotlight + KFC glow (the $2M sale) */
export const StageSet: React.FC<{m: KfcMats; f: number}> = ({m, f}) => {
  const t = f / 30;
  return (
    <group>
      <Mesh mat={m.woodDark} p={[0, -0.12, 4]} s={[26, 0.24, 24]} rec />
      <mesh geometry={G.cyl} material={m.wood} position={[0, 0.02, 2]} scale={[11, 0.05, 11]} receiveShadow />
      <mesh geometry={G.cyl} material={m.goldDark} position={[0, 0.045, 2]} scale={[11.4, 0.03, 11.4]} />
      <mesh geometry={G.cyl} material={m.wood} position={[0, 0.07, 2]} scale={[10.6, 0.03, 10.6]} />
      <Coins m={m} n={90} spread={[18, 12]} y={0.11} seed={3} />
      {/* spotlights */}
      {[[-8, -6], [8, -6], [-8, 10], [8, 10]].map(([lx, lz], i) => (<group key={i} position={[lx, 0, lz]}>
        <Mesh mat={m.metalDark} p={[0, 3.1, 0]} s={[0.3, 6.2, 0.3]} />
        <mesh geometry={G.cone} material={m.spot} position={[0.6, 6.1, 0.3]} rotation={[0.4, 0, -0.3]} scale={[0.9, 1.1, 0.9]} />
      </group>))}
      {/* KFC glow behind the podium */}
      <group position={[0, 0, -6]}>
        <mesh geometry={G.plane} material={m.rayRed} position={[0, 4.2, 0]} scale={[12, 7, 1]} />
        <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.kfcSign, side: THREE.DoubleSide})} position={[0, 3.4, 0.2]} scale={[7.4, 2.32, 1]} />
        <mesh geometry={G.sph} material={m.glowRed} position={[0, 3.4, 0.6]} scale={3.2} />
      </group>
      {/* podium */}
      <group position={[0, 0, 3.4]}>
        <Mesh mat={m.red} p={[0, 0.55, 0]} s={[3.4, 1.1, 1.6]} />
        <Mesh mat={m.gold} p={[0, 1.13, 0]} s={[3.6, 0.1, 1.8]} />
        <Cheque2M m={m} p={[0, 1.75, 0.05]} s={[2.6, 1.3]} tilt={-0.35} />
        {[-1.5, 1.5].map((px) => (<group key={px}>
          <Mesh g={G.cyl} mat={m.gold} p={[px, 1.6, 0]} s={[0.1, 1.2, 0.1]} />
          <mesh geometry={G.sph} material={m.glowWarm} position={[px, 2.24, 0]} scale={0.24} />
        </group>))}
      </group>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const ph = (t * 0.5 + i / 8) % 1; return (
        <mesh key={'cf' + i} geometry={G.box} material={i % 2 ? m.coin : m.gold} position={[Math.sin(ph * 7 + i) * 6, 0.4 + ph * 6.4, 2 + Math.cos(ph * 5 + i) * 4]} rotation={[ph * 8, ph * 6, ph * 3]} scale={[0.22, 0.03, 0.22]} />); })}
    </group>
  );
};

/** handful of rain streaks + a cold haze for the night parking lot */
export const RainCurtain: React.FC<{m: KfcMats; f: number; n?: number}> = ({m, f, n = 90}) => {
  const t = f / 30;
  return (<>{Array.from({length: n}, (_, i) => {
    const r = ((i * 2654435761) % 1000) / 1000, q = ((i * 40503) % 997) / 997, s = ((i * 7919) % 983) / 983;
    const y = ((s + t * (0.9 + r * 0.5)) % 1) * 9;
    return <mesh key={i} geometry={G.box} material={m.rain} position={[(r - 0.5) * 18, y, (q - 0.5) * 16 + 1]} rotation={[0, 0, 0.14]} scale={[0.02, 0.5 + s * 0.5, 0.02]} />;
  })}</>);
};

/** red "hot" rays spreading from one point over the USA map on the wall (the boom beat) */
export const MapRays: React.FC<{m: KfcMats; p: V3; f: number; targets: [number, number][]; sc?: number}> = ({m, p, f, targets, sc = 1}) => {
  const t = f / 30;
  return (
    <group position={p} scale={sc}>
      {targets.map(([tx, ty], i) => { const grow = Math.min(1, (t * 0.9 + i * 0.12) % 2.2); const a = Math.atan2(ty, tx), len = Math.hypot(tx, ty) * grow;
        return (<group key={i}>
          <mesh geometry={G.box} material={m.rayRed} position={[Math.cos(a) * len / 2, Math.sin(a) * len / 2, 0]} rotation={[0, 0, a]} scale={[0.05, 0.05, len]} />
          <mesh geometry={G.sph} material={m.glowRed} position={[Math.cos(a) * len, Math.sin(a) * len, 0]} scale={grow >= 0.97 ? 0.11 : 0.04} />
        </group>); })}
      <mesh geometry={G.sph} material={m.glowRed} position={[0, 0, 0]} scale={0.16 + 0.04 * Math.sin(t * 4)} />
    </group>
  );
};

/** on-screen diagnostic panel (rendered only when the still is rendered with --props '{"debug":true}') */
export const DebugHUD: React.FC<{loc: string}> = ({loc}) => {
  const {camera} = useThree();
  const info = [`loc=${loc}`, `cam=${camera.position.toArray().map((v) => v.toFixed(2)).join(',')} fov=${(camera as THREE.PerspectiveCamera).fov.toFixed(1)}`, envStatus.msg];
  const t = React.useMemo(() => {
    const c = cv(1024, 360), g = c.getContext('2d')!;
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 360);
    g.fillStyle = '#0f0'; g.font = '28px monospace';
    info.forEach((line, i) => g.fillText(line.slice(0, 74), 14, 46 + i * 40));
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [info.join('|')]);
  return (
    <mesh geometry={G.plane} position={[0, 2.8, 3.2]} scale={[2.6, 0.92, 1]}>
      <meshBasicMaterial map={t} toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
  );
};

/** traffic streaming along the new interstate overpass above the diner (crash beat) */
export const OverpassCars: React.FC<{f: number}> = ({f}) => (
  <>{([[ -14, 0.16, -8.6, 0, '#4a6a8a'], [10, -0.14, -10.2, Math.PI, '#8d3a30'], [-30, 0.13, -8.6, 0, '#7a7a5a']] as [number, number, number, number, string][])
    .map(([x0, sp, z, ry, col], i) => { const x = ((x0 + f * sp + 60) % 90) - 45; return <Car key={i} c={{p: [x, 5.45, z], ry, col, spin: f * 0.5}} />; })}</>
);

/** crowd of customers queueing outside a KFC store (boom / empire) */
export const QueueIds = ['shopper', 'woman', 'man', 'youngman', 'grandma', 'youngwoman', 'kid', 'oldman', 'shopper', 'woman', 'man', 'kid'];

/** the old pressure cooker: Sanders' only treasure */
export const PressureCooker: React.FC<{m: KfcMats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} scale={sc} rotation={[0, ry, 0]}>
    <mesh geometry={G.cyl} material={m.metal} position={[0, 0.17, 0]} scale={[0.34, 0.34, 0.34]} castShadow />
    <mesh geometry={G.cyl} material={m.metalDark} position={[0, 0.35, 0]} scale={[0.36, 0.05, 0.36]} castShadow />
    <mesh geometry={G.sph} material={m.metal} position={[0, 0.41, 0]} scale={[0.1, 0.08, 0.1]} />
    <mesh geometry={G.cyl} material={m.metalDark} position={[0, 0.46, 0]} scale={[0.03, 0.1, 0.03]} />
    {[-1, 1].map((s) => <mesh key={s} geometry={G.box} material={m.metalDark} position={[s * 0.22, 0.24, 0]} rotation={[0, 0, s * 0.2]} scale={[0.14, 0.04, 0.05]} castShadow />)}
    {[0, 1].map((i) => <mesh key={'h' + i} geometry={G.box} material={m.woodDark} position={[0, 0.38, 0.16 + i * 0.02]} scale={[0.08, 0.06, 0.08]} />)}
  </group>
);

/** a plate of crispy fried chicken (the pitch / turn hero prop) */
export const ChickenPlate: React.FC<{m: KfcMats; p: V3; sc?: number; ry?: number; steam?: number}> = ({m, p, sc = 1, ry = 0, steam = 0}) => (
  <group position={p} scale={sc} rotation={[0, ry, 0]}>
    <mesh geometry={G.cyl} material={m.white} position={[0, 0.015, 0]} scale={[0.34, 0.03, 0.34]} castShadow />
    <mesh geometry={G.cyl} material={m.creamDark} position={[0, 0.032, 0]} scale={[0.27, 0.02, 0.27]} />
    {[[-0.1, 0.05, 0.06], [0.09, 0.07, -0.05], [0.0, 0.05, 0.13], [-0.06, 0.08, -0.12]].map(([px, pz, r], i) => (
      <mesh key={i} geometry={G.dodeca} material={i % 2 ? m.gold : m.goldDark} position={[px, 0.055 + r * 0.3, pz]} rotation={[r * 6, r * 4, 0]} scale={0.15 + r} castShadow />
    ))}
    {steam > 0 && [0, 1, 2].map((i) => { const ph = (steam + i / 3) % 1; return (
      <mesh key={'s' + i} geometry={G.sph} material={m.steam} position={[Math.sin(ph * 6 + i) * 0.1, 0.1 + ph * 0.5, Math.cos(ph * 5 + i) * 0.08]} scale={0.1 + ph * 0.24} />); })}
  </group>
);

/** gold star sparkles ("penuh bintang kelezatan") */
export const Sparkles: React.FC<{m: KfcMats; p: V3; f: number; n?: number; r?: number; sc?: number}> = ({m, p, f, n = 6, r = 0.7, sc = 1}) => {
  const t = f / 30;
  return (<group position={p}>
    {Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + 0.3, rr = r * (0.75 + 0.25 * Math.sin(t * 2 + i));
      const k = sc * (0.16 + 0.07 * Math.sin(t * 4 + i * 1.7));
      return <mesh key={i} geometry={G.cone} material={m.glowWarm} position={[Math.cos(a) * rr, 0.1 + Math.sin(t * 2.6 + i) * 0.12, Math.sin(a) * rr * 0.5]} rotation={[Math.PI, 0, a]} scale={[k, k * 2.2, k]} />; })}
    {[0, 1, 2, 3].map((i) => { const a = (i / 4) * TAU + t * 0.6; return (
      <mesh key={'s' + i} geometry={G.dodeca} material={m.gold} position={[Math.cos(a) * r * 1.05, 0.24 + Math.sin(t * 3 + i) * 0.1, Math.sin(a) * r * 0.6]} scale={sc * 0.09} />); })}
  </group>);
};
