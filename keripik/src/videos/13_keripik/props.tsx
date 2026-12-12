// KERIPIK KENTANG / GEORGE CRUM (1853) — 16 beat, 10 lokasi.
// ENV = 7 GLB buatan user (public/keripik/env/*.glb, origin 0, lantai y≈0) + 3 set prosedural
// (meja tamu, pintu dapur, celah pintu) dalam gaya toon+ink kit. Semua material GLB -> lookToon.
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {getInputProps} from 'remotion';
import {lookToon} from '../../engine/look/look';
import {drawWood} from '../../engine/look/draw';
import {getEnv, envStatus, envCount, type EnvLoc} from './assets';
import type {V3} from '../../engine/core/clock';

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

// ============================================================ procedural textures
function makeTextures() {
  return {
    cloth: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.fillStyle = '#f6f0e4'; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = 'rgba(150,130,110,.18)'; g.lineWidth = 2;
      for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 20, 256); g.stroke(); }
      g.fillStyle = 'rgba(200,60,50,.10)'; for (let i = 0; i < 40; i++) g.fillRect((i * 61) % 256, (i * 97) % 256, 3, 3);
      return tex(c, 1.5, 1.5); })(),
    menu: (() => { const c = cv(384, 512), g = c.getContext('2d')!;
      g.fillStyle = '#f7f1e2'; g.fillRect(0, 0, 384, 512);
      g.strokeStyle = '#8a6a3a'; g.lineWidth = 6; g.strokeRect(12, 12, 360, 488);
      g.fillStyle = '#5a3a1e'; g.textAlign = 'center'; g.font = `700 64px ${FONT}`; g.fillText('MENU', 192, 84);
      g.font = '500 24px Georgia, serif'; g.textAlign = 'left'; g.fillStyle = '#3a2a1a';
      const rows: [string, string][] = [['Kentang Goreng', '10'], ['Sup Bawang', '8'], ['Ikan Danau', '14'], ['Pai Apel', '9'], ['Anggur', '12']];
      rows.forEach(([n, p], i) => { g.fillText(n, 40, 150 + i * 54); g.textAlign = 'right'; g.fillText(p, 344, 150 + i * 54); g.textAlign = 'left';
        g.strokeStyle = 'rgba(90,58,30,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(40, 160 + i * 54); g.lineTo(344, 160 + i * 54); g.stroke(); });
      return tex(c); })(),
    krek: (() => { const c = cv(512, 384), g = c.getContext('2d')!;
      g.clearRect(0, 0, 512, 384);
      // comic starburst
      g.beginPath(); const N = 14; for (let i = 0; i < N * 2; i++) { const a = i / (N * 2) * TAU, r = i % 2 ? 120 : 184;
        g[i ? 'lineTo' : 'moveTo'](256 + Math.cos(a) * r, 192 + Math.sin(a) * r * 0.72); } g.closePath();
      g.fillStyle = '#ffe14a'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
      g.fillStyle = '#c81f26'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 150px ${FONT}`; g.fillText('KREK!', 256, 196);
      return tex(c); })(),
    paper: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = 'rgba(120,90,50,.25)'; g.lineWidth = 2;
      for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(0, i * 9); g.bezierCurveTo(64, i * 9 + 6, 128, i * 9 - 6, 256, i * 9); g.stroke(); }
      return tex(c, 4, 4); })(),
    grain: (() => { const c = cv(128, 128), g = c.getContext('2d')!;
      g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 260; i++) { const v = 40 + (i * 37) % 30; g.fillStyle = `rgba(${v + 30},${v + 12},${v},.6)`; g.fillRect((i * 53) % 128, (i * 97) % 128, 3, 2); }
      return tex(c, 2, 2); })(),
    angerBurst: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.clearRect(0, 0, 256, 256); g.translate(128, 128);
      g.strokeStyle = '#d81f1f'; g.lineCap = 'round';
      for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r1 = 96 + (i % 3) * 14;
        g.lineWidth = 10 + (i % 2) * 3; g.beginPath(); g.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); }
      return tex(c); })(),
    starSprite: (() => { const c = cv(128, 128), g = c.getContext('2d')!;
      g.clearRect(0, 0, 128, 128); g.translate(64, 64);
      g.beginPath(); const N = 5; for (let i = 0; i < N * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / N, r = i % 2 ? 22 : 52;
        if (i) g.lineTo(Math.cos(a) * r, Math.sin(a) * r); else g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath();
      g.fillStyle = '#ffe14a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
      return tex(c); })(),
    picture: (() => { const c = cv(256, 192), g = c.getContext('2d')!;
      const sky = g.createLinearGradient(0, 0, 0, 118); sky.addColorStop(0, '#8fb6d8'); sky.addColorStop(1, '#ecd0a6');
      g.fillStyle = sky; g.fillRect(0, 0, 256, 118);
      g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(196, 54, 18, 0, 7); g.fill();
      g.fillStyle = '#7fa06a'; g.beginPath(); g.moveTo(0, 192); g.lineTo(70, 96); g.lineTo(140, 148); g.lineTo(210, 92); g.lineTo(256, 132); g.lineTo(256, 192); g.closePath(); g.fill();
      g.fillStyle = '#4f7a46'; g.beginPath(); g.moveTo(0, 192); g.lineTo(52, 150); g.lineTo(132, 176); g.lineTo(256, 150); g.lineTo(256, 192); g.closePath(); g.fill();
      return tex(c); })(),
    seascape: (() => { const c = cv(256, 192), g = c.getContext('2d')!;
      const sky = g.createLinearGradient(0, 0, 0, 120); sky.addColorStop(0, '#9fc3d8'); sky.addColorStop(1, '#e9d6b0');
      g.fillStyle = sky; g.fillRect(0, 0, 256, 120);
      g.fillStyle = '#5a8fb0'; g.fillRect(0, 120, 256, 72);
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(i * 28 + 6, 140 + (i % 4) * 12); g.lineTo(i * 28 + 24, 140 + (i % 4) * 12); g.stroke(); }
      g.fillStyle = '#3a5a4a'; g.beginPath(); g.moveTo(40, 120); g.lineTo(70, 70); g.lineTo(100, 120); g.closePath(); g.fill();
      return tex(c); })(),
  };
}
type Tex = ReturnType<typeof makeTextures>;

// ============================================================ materials
function useKerMats() {
  return React.useMemo(() => {
    const t = makeTextures();
    const T = (o: THREE.MeshToonMaterialParameters, gloss = 0) => lookToon(o, gloss);
    const glow = (c: string, o = 1) => new THREE.MeshBasicMaterial({color: new THREE.Color(c), transparent: o < 1, opacity: o, toneMapped: true});
    return {
      tex: t,
      cloth: T({map: t.cloth}),
      board: T({map: drawWood('#c79a52', {planks: 5, seed: 7})}),
      wood: T({map: drawWood('#7a5230', {planks: 4, seed: 3})}),
      woodDark: T({map: drawWood('#4a2f1c', {planks: 4, vertical: true, seed: 9})}),
      grain: T({map: t.grain}),
      paper: T({map: t.paper}),
      cream: T({color: '#f3ecdb'}),
      wall: T({color: '#c9a878'}),
      wallCool: T({color: '#e6e9ef'}),
      wallWood: T({map: drawWood('#8a5a34', {planks: 8, vertical: true, seed: 11})}),
      wallDark: T({color: '#8a6a48'}),
      brass: T({color: '#caa14a'}, 1.4),
      metal: T({color: '#c4c8cf'}, 1.6),
      metalDark: T({color: '#5a5f68'}, 1.0),
      handle: T({color: '#2a1d16'}),
      plate: T({color: '#fbf9f4'}),
      plateEdge: T({color: '#dad3c6'}),
      potato: T({color: '#d8a866'}),
      flesh: T({color: '#f2dda0'}),
      chip: T({color: '#e8b23c', emissive: '#6a3f08', emissiveIntensity: 0.35}, 1.3),
      chipDark: T({color: '#c8891f'}),
      salt: T({color: '#fbfbff'}),
      oil: T({color: '#e0a028', transparent: true, opacity: 0.92, emissive: '#4a2a00', emissiveIntensity: 0.25}),
      bubble: new THREE.MeshToonMaterial({color: '#ffdf8a', transparent: true, opacity: 0.6}),
      red: T({color: '#c8432a'}),
      anger: glow('#ff3a2a', 0.92),
      angerBurst: new THREE.MeshBasicMaterial({map: t.angerBurst, transparent: true, depthWrite: false, toneMapped: false}),
      starSprite: new THREE.MeshBasicMaterial({map: t.starSprite, transparent: true, depthWrite: false, toneMapped: false}),
      picture: T({map: t.picture}),
      seascape: T({map: t.seascape}),
      star: glow('#ffe14a'),
      gold: T({color: '#e8b23c'}, 1.5),
      menu: T({map: t.menu}),
      krek: new THREE.MeshBasicMaterial({map: t.krek, transparent: true, depthWrite: false, toneMapped: false}),
      steam: new THREE.MeshBasicMaterial({color: '#eef2f6', transparent: true, opacity: 0.3, depthWrite: false}),
      dark: T({color: '#1c1a22'}),
      glowWarm: glow('#ffd79a'),
      glowGold: glow('#ffcf6a'),
    };
  }, []);
}
export type KerMats = ReturnType<typeof useKerMats>;
export {useKerMats};

// ============================================================ geometry
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18),
  taper: new THREE.CylinderGeometry(0.34, 0.5, 1, 16),
  sph: new THREE.SphereGeometry(0.5, 16, 12),
  plane: new THREE.PlaneGeometry(1, 1),
  circ: new THREE.CircleGeometry(0.5, 28),
  cone: new THREE.ConeGeometry(0.5, 1, 14),
  torus: new THREE.TorusGeometry(0.5, 0.16, 8, 18),
  dodeca: new THREE.DodecahedronGeometry(0.5, 1),
};
type M = THREE.Material;
const Mesh: React.FC<{g?: THREE.BufferGeometry; mat: M; p?: V3; s?: V3 | number | [number, number]; r?: V3; cast?: boolean; rec?: boolean}> =
  ({g = G.box, mat, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], cast = true, rec = true}) => {
    const sc: V3 = typeof s === 'number' ? [s, s, s] : s.length === 2 ? [s[0], s[1], 1] : s;
    return <mesh geometry={g} material={mat} position={p} scale={sc} rotation={r} castShadow={cast} receiveShadow={rec} />;
  };

// ============================================================ GLB environments (user pack)
export type {EnvLoc} from './assets';
export {ENV_FILES} from './assets';
export const EnvNode: React.FC<{loc: EnvLoc; clones?: number; cloneGap?: number; cloneDir?: 'x' | 'z'}> = ({loc, clones = 0, cloneGap = 0, cloneDir = 'x'}) => {
  const grp = getEnv(loc);
  const copies = React.useMemo(() => {
    if (!grp || clones <= 0) return [] as THREE.Group[];
    return Array.from({length: clones}, (_, i) => { const c = grp.clone(true); if (cloneDir === 'z') c.position.z = (i + 1) * cloneGap; else c.position.x = (i + 1) * cloneGap; return c; });
  }, [grp, clones, cloneGap, cloneDir]);
  envCount.node++;
  if (!grp) return null;
  return (<>
    <primitive object={grp} />
    {copies.map((c, i) => <primitive key={i} object={c} />)}
  </>);
};

// ============================================================ shared dressing
/** a big closed room shell (floor + back/side walls + ceiling) so the light-blue canvas background
 *  never shows through where the diorama GLBs end. Only rendered for interior locations. */
export const Shell: React.FC<{m: KerMats; wall?: THREE.Material; h?: number; back?: number; ceil?: boolean}> = ({m, wall, h = 24, back = 20, ceil = true}) => {
  const W = 60, D = 52, w = wall ?? m.wall;
  return (<>
    <Mesh g={G.plane} mat={m.wood} p={[0, -0.01, 0]} s={[W, D]} r={[-Math.PI / 2, 0, 0]} cast={false} />
    <Mesh g={G.plane} mat={w} p={[0, h / 2, -back]} s={[W, h]} cast={false} rec={false} />
    <Mesh g={G.plane} mat={w} p={[-W / 2, h / 2, -back + D / 2]} s={[D, h]} r={[0, Math.PI / 2, 0]} cast={false} rec={false} />
    <Mesh g={G.plane} mat={w} p={[W / 2, h / 2, -back + D / 2]} s={[D, h]} r={[0, -Math.PI / 2, 0]} cast={false} rec={false} />
    {ceil && <Mesh g={G.plane} mat={w} p={[0, h - 2, -back + D / 2]} s={[W, D]} r={[Math.PI / 2, 0, 0]} cast={false} rec={false} />}
  </>);
};

export const HangingLamp: React.FC<{m: KerMats; p: V3; warm?: boolean}> = ({m, p}) => (
  <group position={p}>
    <Mesh g={G.cyl} mat={m.metalDark} p={[0, 0.5, 0]} s={[0.02, 1.0, 0.02]} cast={false} />
    <Mesh g={G.cone} mat={m.brass} p={[0, 0.02, 0]} s={[0.42, 0.34, 0.42]} r={[Math.PI, 0, 0]} />
    <Mesh g={G.sph} mat={m.glowWarm} p={[0, -0.06, 0]} s={0.3} cast={false} />
  </group>
);

/** steam wisp over hot food (frame-driven) */
export const Steam: React.FC<{m: KerMats; p: V3; f: number; n?: number}> = ({m, p, f, n = 3}) => (
  <>{Array.from({length: n}, (_, i) => { const t = ((f / 30) * 0.6 + i / n) % 1;
    return <Mesh key={i} g={G.sph} mat={m.steam} cast={false} rec={false} p={[p[0] + Math.sin(t * 6 + i) * 0.05, p[1] + t * 0.6, p[2] + Math.cos(t * 5 + i) * 0.04]} s={[0.16 + t * 0.22, 0.16 + t * 0.22, 0.16 + t * 0.22]} />; })}</>
);

// ============================================================ procedural set 1: meja tamu (close dining table)
export const MejaTamuSet: React.FC<{m: KerMats; f: number}> = ({m, f}) => (<>
  <Mesh g={G.box} mat={m.woodDark} p={[0, 0.34, 0.2]} s={[2.6, 0.68, 1.9]} />
  <Mesh g={G.box} mat={m.wood} p={[0, 0.72, 0.2]} s={[2.72, 0.1, 2.02]} />
  <Mesh g={G.box} mat={m.cloth} p={[0, 0.77, 0.2]} s={[2.9, 0.04, 2.2]} />
  {/* napkin + cutlery hints */}
  <Mesh g={G.box} mat={m.plate} p={[-0.95, 0.8, 0.5]} s={[0.34, 0.03, 0.5]} r={[0, 0.2, 0]} />
  <HangingLamp m={m} p={[0, 2.9, 0.4]} />
  {/* warm wall behind */}
  <Mesh g={G.plane} mat={m.wall} p={[0, 1.6, -3.0]} s={[9, 5]} rec={false} />
  <Mesh g={G.box} mat={m.woodDark} p={[0, 2.2, -2.95]} s={[2.3, 1.5, 0.08]} cast={false} />
  <Mesh g={G.plane} mat={m.picture} p={[0, 2.2, -2.9]} s={[2.0, 1.24]} rec={false} />
  <Mesh g={G.box} mat={m.woodDark} p={[0, -0.06, 0.2]} s={[7, 0.12, 7]} cast={false} />
</>);

// ============================================================ procedural set 2: pintu dapur (service door)
export const PintuSet: React.FC<{m: KerMats; f: number; open?: number}> = ({m, f, open = 0}) => (<>
  {/* jambs + header */}
  <Mesh g={G.box} mat={m.wood} p={[-1.25, 1.3, -1.6]} s={[0.18, 2.6, 0.3]} />
  <Mesh g={G.box} mat={m.wood} p={[1.25, 1.3, -1.6]} s={[0.18, 2.6, 0.3]} />
  <Mesh g={G.box} mat={m.wood} p={[0, 2.62, -1.6]} s={[2.68, 0.2, 0.3]} />
  {/* warm kitchen glow spilling through */}
  <Mesh g={G.plane} mat={m.glowWarm} p={[0, 1.3, -1.85]} s={[2.3, 2.5]} rec={false} cast={false} />
  {/* swinging leaf, ajar by `open` rad */}
  <group position={[1.2, 0, -1.6]} rotation={[0, -open, 0]}>
    <group position={[-1.2, 0, 0]}>
      <Mesh g={G.box} mat={m.woodDark} p={[1.15, 1.28, 0]} s={[2.3, 2.5, 0.08]} />
      <Mesh g={G.box} mat={m.wood} p={[1.15, 1.28, 0.06]} s={[1.9, 2.1, 0.04]} />
      <Mesh g={G.sph} mat={m.brass} p={[0.32, 1.25, 0.12]} s={0.09} />
    </group>
  </group>
  {/* dining side floor + a sliver of the room */}
  <Mesh g={G.plane} mat={m.wood} p={[0, 0.02, 0.4]} s={[7, 5]} r={[-Math.PI / 2, 0, 0]} cast={false} />
  <Mesh g={G.plane} mat={m.wall} p={[0, 1.6, -3.8]} s={[10, 5]} rec={false} />
</>);

// ============================================================ procedural set 3: celah pintu (door slit)
export const CelahSet: React.FC<{m: KerMats; f: number}> = ({m, f}) => (<>
  <Mesh g={G.plane} mat={m.wood} p={[0, 0.01, 0.6]} s={[9, 5]} r={[-Math.PI / 2, 0, 0]} cast={false} />
  <Mesh g={G.plane} mat={m.wall} p={[0, 1.6, -2.6]} s={[9, 4.5]} cast={false} rec={false} />
  {/* a door frame on the left, its leaf swung open out of the way */}
  <Mesh g={G.box} mat={m.wood} p={[-2.35, 1.35, -1.05]} s={[0.16, 2.7, 0.18]} />
  <Mesh g={G.box} mat={m.wood} p={[-1.15, 1.35, -1.05]} s={[0.16, 2.7, 0.18]} />
  <Mesh g={G.box} mat={m.wood} p={[-1.75, 2.66, -1.05]} s={[1.36, 0.18, 0.18]} />
  <Mesh g={G.box} mat={m.woodDark} p={[-2.85, 1.3, -0.6]} s={[0.08, 2.5, 1.4]} r={[0, 0.6, 0]} />
  <Mesh g={G.sph} mat={m.glowWarm} p={[-1.75, 1.5, -1.0]} s={0.5} cast={false} rec={false} />
</>);

/** simple kitchen door + glass pane, for "peeking from the door" (used inside the pan set) */
export const DoorJamb: React.FC<{m: KerMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh g={G.box} mat={m.wood} p={[0, 1.35, 0]} s={[1.3, 2.7, 0.16]} />
    <Mesh g={G.box} mat={m.woodDark} p={[0, 1.35, 0]} s={[0.96, 2.36, 0.05]} />
    <Mesh g={G.box} mat={m.metal} p={[0, 1.8, 0.09]} s={[0.62, 0.8, 0.03]} />
    <Mesh g={G.sph} mat={m.brass} p={[0.34, 0.95, 0.12]} s={0.08} />
  </group>
);

// ============================================================ hero props
/** thick-cut fried potato strips on a plate (the "too thick" dish) — many strips, visible plate rim */
export const ThickPotatoPlate: React.FC<{m: KerMats; p: V3; pushed?: number; ry?: number}> = ({m, p, pushed = 0, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh g={G.cyl} mat={m.plate} p={[0, 0.02, 0]} s={[0.4, 0.045, 0.4]} />
    <Mesh g={G.cyl} mat={m.plateEdge} p={[0, 0.05, 0]} s={[0.34, 0.02, 0.34]} />
    {Array.from({length: 9}, (_, i) => { const c = i % 3, r = Math.floor(i / 3);
      return <Mesh key={i} mat={m.potato} p={[(c - 1) * 0.13 + pushed, 0.075 + (r % 2) * 0.02, (r - 1) * 0.11]} s={[0.09, 0.055, 0.3]} r={[0, 0.12 * (c - 1), 0]} />; })}
  </group>
);

/** bowl of golden crispy chips (the hero) */
export const ChipsBowl: React.FC<{m: KerMats; p: V3; f?: number; sc?: number}> = ({m, p, f = 0, sc = 1}) => (
  <group position={p} scale={sc}>
    <Mesh g={G.taper} mat={m.plate} p={[0, 0.16, 0]} s={[0.62, 0.32, 0.62]} />
    {Array.from({length: 16}, (_, i) => { const a = i * 1.9, r = 0.1 + (i % 4) * 0.05;
      return <Mesh key={i} g={G.dodeca} mat={i % 3 ? m.chip : m.chipDark} p={[Math.cos(a) * r, 0.34 + (i % 3) * 0.04, Math.sin(a) * r]} s={[0.2, 0.12, 0.16]} r={[0.5 + i, a, 0.3]} />; })}
    <Mesh g={G.dodeca} mat={m.chip} p={[0, 0.4, 0]} s={[0.22, 0.14, 0.18]} r={[0.6, 0.4, 0.2]} />
    <Mesh g={G.sph} mat={m.glowGold} p={[0, 0.46, 0]} s={0.4} cast={false} rec={false} />
  </group>
);

/** a single golden chip (for close-ups / flying) */
export const Chip: React.FC<{m: KerMats; p: V3; s?: V3; r?: V3}> = ({m, p, s = [0.28, 0.1, 0.22], r = [0.6, 0.4, 0.2]}) => (
  <Mesh g={G.dodeca} mat={m.chip} p={p} s={s} r={r} />
);

/** chef's knife (handle + blade aligned along +z; `cut` tilts the blade) */
export const ChefKnife: React.FC<{m: KerMats; p: V3; ry?: number; cut?: number}> = ({m, p, ry = 0, cut = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh g={G.box} mat={m.handle} p={[0, 0.03, -0.3]} s={[0.05, 0.05, 0.24]} />
    <Mesh g={G.box} mat={m.metal} p={[0, 0.05, 0.16]} s={[0.035, 0.09, 0.62]} r={[cut * 0.2, 0, 0]} />
  </group>
);

/** translucent paper-thin potato slices on the board */
export const ThinSlices: React.FC<{m: KerMats; p: V3; n?: number}> = ({m, p, n = 5}) => (
  <>{Array.from({length: n}, (_, i) => (
    <Mesh key={i} g={G.cyl} mat={m.flesh} p={[p[0] - 0.18 - i * 0.11, p[1] + 0.004 * i, p[2] + (i % 2 ? 0.06 : -0.05)]} s={[0.34, 0.006, 0.34]} r={[0, 0, 0]} cast={false} />
  ))}</>
);

/** frying pan on the stove: oil + boiling bubbles; `salt` 0..1 rains white specks down */
export const FryPan: React.FC<{m: KerMats; p: V3; f: number; salt?: number; chips?: number}> = ({m, p, f, salt = 0, chips = 1}) => {
  const t = f / 30;
  return (
    <group position={p}>
      {/* stove plate */}
      <Mesh g={G.cyl} mat={m.metalDark} p={[0, -0.22, 0]} s={[1.5, 0.24, 1.5]} />
      <Mesh g={G.cyl} mat={m.metal} p={[0, -0.04, 0]} s={[1.16, 0.14, 1.16]} />
      {/* pan body + rim */}
      <Mesh g={G.taper} mat={m.metalDark} p={[0, 0.06, 0]} s={[1.05, 0.2, 1.05]} />
      <Mesh g={G.cyl} mat={m.metal} p={[0, 0.16, 0]} s={[1.1, 0.05, 1.1]} />
      {/* oil surface */}
      <Mesh g={G.cyl} mat={m.oil} p={[0, 0.17, 0]} s={[0.98, 0.04, 0.98]} cast={false} />
      {/* handle */}
      <Mesh g={G.box} mat={m.handle} p={[0.82, 0.2, 0]} s={[0.7, 0.09, 0.11]} />
      {/* bubbles */}
      {Array.from({length: 26}, (_, i) => { const a = i * 2.1, r = (i % 5) * 0.12, ph = (t * 2 + i * 0.37) % 1;
        const s = 0.05 + 0.07 * (1 - ph);
        return <Mesh key={'b' + i} g={G.sph} mat={m.bubble} cast={false} rec={false} p={[Math.cos(a) * r, 0.2 + ph * 0.22, Math.sin(a) * r]} s={[s, s, s]} />; })}
      {/* frying chips */}
      {chips > 0 && Array.from({length: 6}, (_, i) => { const a = i * 1.6; return <Mesh key={'c' + i} g={G.dodeca} mat={m.chip} p={[Math.cos(a) * 0.34, 0.22, Math.sin(a) * 0.34]} s={[0.18, 0.1, 0.14]} r={[0.4, a, 0.2]} />; })}
      {/* salt rain */}
      {salt > 0 && Array.from({length: 30}, (_, i) => { const ph = ((t * 1.6 + i * 0.13) % 1) * salt; const a = i * 1.3, r = (i % 6) * 0.09;
        return <Mesh key={'s' + i} g={G.box} mat={m.salt} cast={false} rec={false} p={[Math.cos(a) * r, 1.3 - ph * 1.2, Math.sin(a) * r]} s={[0.02, 0.02, 0.02]} />; })}
    </group>
  );
};

/** white plate with chips + a fork that bounces off, `stab` 0..1 (fork descends then recoils) */
export const WhitePlateFork: React.FC<{m: KerMats; p: V3; f: number}> = ({m, p, f}) => {
  const t = f / 30, cyc = (t * 0.8) % 1;
  const reach = cyc < 0.45 ? cyc / 0.45 : 1 - (cyc - 0.45) / 0.55;                 // down then up
  const fy = 0.42 - reach * 0.3;
  return (
    <group position={p}>
      <Mesh g={G.cyl} mat={m.plate} p={[0, 0.02, 0]} s={[0.54, 0.05, 0.54]} />
      <Mesh g={G.cyl} mat={m.plateEdge} p={[0, 0.04, 0]} s={[0.45, 0.03, 0.45]} />
      {[[-0.02, 0.12], [0.06, -0.08], [-0.1, -0.04], [0.02, 0.02]].map(([x, z], i) => <Chip key={i} m={m} p={[x, 0.12 + i * 0.02, z]} s={[0.24, 0.08, 0.18]} r={[0.4, i, 0.2]} />)}
      {/* fork */}
      <group position={[-0.02, fy, 0.14]} rotation={[0.5, 0, 0]}>
        <Mesh g={G.box} mat={m.handle} p={[0, 0, -0.42]} s={[0.035, 0.03, 0.44]} r={[0.1, 0, 0]} />
        <Mesh g={G.box} mat={m.metal} p={[0, 0, 0.08]} s={[0.09, 0.03, 0.5]} />
        {[-0.03, 0, 0.03].map((x, i) => <Mesh key={i} g={G.box} mat={m.metal} p={[x, -0.02, 0.34]} s={[0.01, 0.03, 0.08]} r={[0.2, 0, 0]} />)}
      </group>
      {reach > 0.65 && <Mesh g={G.sph} mat={m.star} p={[0, 0.2, 0.05]} s={0.5 * (reach - 0.65)} cast={false} rec={false} />}
    </group>
  );
};

/** comic anger lines radiating behind a head at p */
export const AngerLines: React.FC<{m: KerMats; p: V3; f: number; n?: number}> = ({m, p, f, n = 9}) => (
  <group position={p}>
    {Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + Math.sin(f / 6) * 0.05, r = 0.62 + 0.05 * Math.sin(f / 4 + i);
      return <Mesh key={i} g={G.box} mat={m.anger} rec={false} p={[Math.cos(a) * r, Math.sin(a) * r, -0.05]} s={[0.3, 0.06, 0.02]} r={[0, 0, a]} />; })}
  </group>
);

/** comic anger lines billboarded behind a head (reads in a tight CU) */
export const AngerBurst: React.FC<{m: KerMats; p: V3; sc?: number}> = ({m, p, sc = 1.2}) => {
  const {camera} = useThree();
  return <mesh geometry={G.plane} material={m.angerBurst} position={p} quaternion={camera.quaternion} scale={[sc, sc, 1]} renderOrder={-1} />;
};

/** happy stars (billboarded sprites) ringing a face at p */
export const HappyStars: React.FC<{m: KerMats; p: V3; f: number; n?: number; r?: number; sc?: number}> = ({m, p, f, n = 7, r = 0.72, sc = 1}) => {
  const {camera} = useThree();
  return (
    <group position={p}>
      {Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + f / 30; const rr = r * (0.8 + 0.2 * Math.sin(f / 5 + i));
        const s = (0.22 + (i % 3) * 0.06) * sc;
        return <mesh key={i} geometry={G.plane} material={m.starSprite} position={[Math.cos(a) * rr, 0.1 + Math.sin(a * 1.7) * rr, 0.08]} quaternion={camera.quaternion} scale={[s, s, 1]} renderOrder={4} />; })}
    </group>
  );
};

/** the "KREK!" comic burst sprite (bilboarded to the camera) */
export const KrekBurst: React.FC<{m: KerMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => {
  const {camera} = useThree();
  return <mesh geometry={G.plane} material={m.krek} position={p} quaternion={camera.quaternion} scale={[1.5 * sc, 1.12 * sc, 1]} renderOrder={5} />;
};

/** mountain of golden chips (finale) — piled curls, taller than wide */
export const ChipMountain: React.FC<{m: KerMats; p: V3; f?: number; n?: number}> = ({m, p, f = 0, n = 120}) => (
  <group position={p}>
    {Array.from({length: n}, (_, i) => { const ph = i * 2.399, rr = Math.sqrt(i / n) * 1.35, a = ph;
      const y = (1 - i / n) * 1.45 + (i % 3) * 0.05;
      return <Mesh key={i} g={G.dodeca} mat={i % 4 ? m.chip : m.chipDark} p={[Math.cos(a) * rr, y, Math.sin(a) * rr * 0.65]} s={[0.24, 0.13, 0.19]} r={[0.5 + i * 0.7, a, 0.3 + i * 0.9]} />; })}
  </group>
);

/** golden light rays fanning from a point (finale hero shot) */
export const RaysGold: React.FC<{m: KerMats; p: V3; f: number; n?: number}> = ({m, p, f, n = 9}) => (
  <group position={p}>
    {Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + f / 90; const L = 2.4 + Math.sin(f / 5 + i) * 0.25;
      return <mesh key={i} geometry={G.plane} material={m.star} position={[Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.5, -0.5]} rotation={[0, 0, a - Math.PI / 2]} scale={[0.09, L, 1]} renderOrder={-1} />; })}
  </group>
);

/** animated overlays for the GLB pan: a warm oil surface + many small bubbles inside it + chips + raining salt */
export const PanFx: React.FC<{m: KerMats; p: V3; f: number; salt?: number; r?: number}> = ({m, p, f, salt = 0, r = 0.95}) => {
  const t = f / 30;
  return (
    <group position={p}>
      <mesh geometry={G.cyl} material={m.oil} position={[0, 0.1, 0]} scale={[0.84, 0.03, 0.84]} />
      {Array.from({length: 44}, (_, i) => { const a = i * 2.3, rr = (i % 7) * 0.13, ph = (t * 1.8 + i * 0.31) % 1;
        const s = 0.03 + 0.045 * (1 - ph);
        return <Mesh key={'b' + i} g={G.sph} mat={m.bubble} cast={false} rec={false} p={[Math.cos(a) * rr, 0.11 + ph * 0.06, Math.sin(a) * rr]} s={[s, s, s]} />; })}
      {Array.from({length: 9}, (_, i) => { const a = i * 1.4; return <Mesh key={'c' + i} g={G.dodeca} mat={m.chip} p={[Math.cos(a) * r * 0.5, 0.07, Math.sin(a) * r * 0.5]} s={[0.17, 0.06, 0.13]} r={[0.3, a, 0.2]} />; })}
      {salt > 0 && Array.from({length: 40}, (_, i) => { const ph = ((t * 1.5 + i * 0.1) % 1) * salt; const a = i * 1.3, rr = (i % 6) * 0.1;
        return <Mesh key={'s' + i} g={G.box} mat={m.salt} cast={false} rec={false} p={[Math.cos(a) * rr, 1.3 - ph * 1.15, Math.sin(a) * rr]} s={[0.018, 0.018, 0.018]} />; })}
      <mesh geometry={G.cyl} material={m.glowGold} position={[0, -0.12, 0]} scale={[1.28, 0.02, 1.28]} />
    </group>
  );
};

/** a small service counter (foreground of the kitchen-pass set) */
export const Counter: React.FC<{m: KerMats; p: V3; ry?: number; w?: number}> = ({m, p, ry = 0, w = 2.4}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh g={G.box} mat={m.woodDark} p={[0, 0.3, 0]} s={[w, 0.6, 0.8]} />
    <Mesh g={G.box} mat={m.wood} p={[0, 0.62, 0]} s={[w + 0.12, 0.06, 0.92]} />
    <Mesh g={G.box} mat={m.cream} p={[0, 0.16, 0.42]} s={[w - 0.2, 0.02, 0.04]} />
  </group>
);

/** a wood cutting-board slab laid over the GLB board (hides the teal board for the slice beat) */
export const WoodBoard: React.FC<{m: KerMats; p: V3; s?: V3}> = ({m, p, s = [1.6, 0.06, 0.95]}) => (
  <Mesh g={G.box} mat={m.board} p={p} s={s} />
);

/** a dining chair for a seated character (seat top 0.46 m, matches sit:true hip ~0.5) */
export const Chair: React.FC<{m: KerMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh g={G.box} mat={m.woodDark} p={[0, 0.44, 0]} s={[0.5, 0.06, 0.5]} />
    <Mesh g={G.box} mat={m.woodDark} p={[0, 0.72, -0.22]} s={[0.5, 0.56, 0.06]} />
    {[[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]].map(([x, z], i) => <Mesh key={i} g={G.box} mat={m.woodDark} p={[x, 0.22, z]} s={[0.05, 0.44, 0.05]} />)}
  </group>
);

/** a printed menu card, held up by the snob */
export const MenuCard: React.FC<{m: KerMats; p: V3; ry?: number; tilt?: number}> = ({m, p, ry = 0, tilt = 0}) => (
  <group position={p} rotation={[tilt, ry, 0]}>
    <mesh geometry={G.plane} material={m.menu} scale={[0.42, 0.56, 1]} castShadow />
  </group>
);

/** a serving plate with thick fries being set down (waiter) */
export const ServingPlate: React.FC<{m: KerMats; p: V3; f?: number; onTable?: boolean; sc?: number}> = ({m, p, f = 0, onTable = false, sc = 1}) => (
  <group position={p} scale={sc}>
    <ThickPotatoPlate m={m} p={[0, onTable ? 0 : 0, 0]} />
    {!onTable && <Steam m={m} p={[0, 0.2, 0]} f={f} n={2} />}
  </group>
);

// ============================================================ debug HUD (still probe only)
export const DebugHUD: React.FC<{loc: string}> = ({loc}) => {
  const {camera} = useThree();
  const dir = camera.getWorldDirection(new THREE.Vector3());
  const pos = camera.position.clone().add(dir.multiplyScalar(0.9));
  const info = [`loc=${loc} env=${envCount.env} node=${envCount.node} first=${envCount.firstLoc}`,
    `cam=${camera.position.toArray().map((v) => v.toFixed(2)).join(',')} fov=${(camera as THREE.PerspectiveCamera).fov.toFixed(1)}`,
    envStatus.msg];
  const t = React.useMemo(() => {
    const c = cv(1024, 360), g = c.getContext('2d')!;
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 360);
    g.fillStyle = '#0f0'; g.font = '28px monospace';
    info.forEach((line, i) => g.fillText(line.slice(0, 74), 14, 46 + i * 40));
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [info.join('|')]);
  return (
    <mesh geometry={G.plane} position={pos} quaternion={camera.quaternion} scale={[-0.95, 0.34, 1]}>
      <meshBasicMaterial map={t} toneMapped={false} side={THREE.DoubleSide} depthTest={false} />
    </mesh>
  );
};

export {getInputProps};
