// AIRBNB / "Jualan Sereal $40" (Brian Chesky, Joe Gebbia, Nathan Blecharczyk, 2008) — 16 beat, 7 lokasi.
// ENV = 7 GLB buatan user (public/airbnb/env/*.glb, origin 0, lantai y=0). Semua material GLB dikonversi
// ke lookToon (tekstur PNG tertanam dipertahankan). Prop hero cerita digambar here (canvas → canvas texture).
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {lookToon, type Tod} from '../../engine/look/look';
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
const centered = (g: CanvasRenderingContext2D, font: string, txt: string, x: number, y: number) => { g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y); };

// ============================================================ procedural textures (story props only)
function cerealTex(name: string, band: string, sub: string) {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = band; g.fillRect(0, 0, 512, 150);                       // top band
  g.fillStyle = band; g.fillRect(0, 560, 512, 80);                      // bottom band
  g.fillStyle = '#ffffff'; centered(g, `700 64px ${FONT}`, name, 256, 78);
  g.fillStyle = '#c81f26';                                                // star burst
  const cx = 256, cy = 320, R = 132;
  g.beginPath(); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU - Math.PI / 2, r = i % 2 ? R * 0.62 : R; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath();
  g.fillStyle = '#ffd23a'; g.fill();
  g.fillStyle = '#1f1b18'; centered(g, `700 44px ${FONT}`, 'SEREAL', 256, 300);
  centered(g, `700 40px ${FONT}`, sub, 256, 346);
  g.fillStyle = '#c81f26'; centered(g, `700 40px ${FONT}`, 'EDISI PEMILU 2008', 256, 596);
  return tex(c);
}

function airbnbBelo(g: CanvasRenderingContext2D, x: number, y: number, s: number, col: string) {
  // stylised bélo: a rounded arch with two feet
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = col; g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(-70, 60); g.quadraticCurveTo(-95, -40, 0, -95); g.quadraticCurveTo(95, -40, 70, 60);
  g.stroke();
  g.beginPath(); g.moveTo(0, -95); g.lineTo(0, 20); g.stroke();
  g.restore();
}

function makeTextures() {
  return {
    cerealObama: cerealTex("OBAMA O'S", '#2a5fa8', "BAYAM & JAGUNG"),
    cerealMccain: cerealTex("CAP'N MCCAIN'S", '#c0392b', "SERAT & MADU"),
    price40: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.clearRect(0, 0, 256, 256); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill();
      g.strokeStyle = '#c81f26'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, TAU); g.stroke();
      g.fillStyle = '#1f1b18'; centered(g, `700 108px ${FONT}`, '$40', 128, 140);
      return tex(c); })(),
    laptopChart: (() => { const c = cv(512, 320), g = c.getContext('2d')!;
      g.fillStyle = '#10131c'; g.fillRect(0, 0, 512, 320);
      g.strokeStyle = '#26304a'; g.lineWidth = 2; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
      g.strokeStyle = '#ff3a3a'; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 60); g.lineTo(150, 110); g.lineTo(240, 150); g.lineTo(330, 250); g.lineTo(470, 296); g.stroke();
      g.fillStyle = '#ff5a5a'; centered(g, `700 92px ${FONT}`, '0', 300, 60);
      g.fillStyle = '#8fa6d8'; centered(g, `500 26px monospace`, 'PENGGUNA', 256, 300);
      return tex(c); })(),
    laptopAirbed: (() => { const c = cv(512, 320), g = c.getContext('2d')!;
      g.fillStyle = '#f2f4f8'; g.fillRect(0, 0, 512, 320);
      g.fillStyle = '#ff5a5f'; g.fillRect(0, 0, 512, 74);
      g.fillStyle = '#ffffff'; centered(g, `700 40px ${FONT}`, 'AIRBED & BREAKFAST', 256, 38);
      g.fillStyle = '#1f2430'; centered(g, `700 34px ${FONT}`, 'SEWA KASUR', 256, 140);
      centered(g, `500 26px monospace`, 'ruang-tamu.app', 256, 196);
      g.fillStyle = '#2a5fa8'; g.fillRect(60, 224, 392, 60); g.fillStyle = '#fff'; centered(g, `700 30px ${FONT}`, 'CARI KAMAR', 256, 254);
      return tex(c); })(),
    screen0: (() => { const c = cv(640, 360), g = c.getContext('2d')!;
      g.fillStyle = '#12151e'; g.fillRect(0, 0, 640, 360);
      g.fillStyle = '#ff4a3a'; centered(g, `700 200px ${FONT}`, '0', 320, 150);
      g.fillStyle = '#e8ecf6'; centered(g, `700 52px ${FONT}`, 'PENGGUNA', 320, 290);
      return tex(c); })(),
    debtMeter: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.fillStyle = '#12141a'; g.fillRect(0, 0, 512, 256);
      g.strokeStyle = '#ff3a3a'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 236);
      g.fillStyle = '#ff6a5a'; centered(g, `700 30px monospace`, 'SISA UTANG', 256, 54);
      g.fillStyle = '#ff3a3a'; centered(g, `700 132px ${FONT}`, '$30,000', 256, 160);
      return tex(c); })(),
    bill: (() => { const c = cv(256, 340), g = c.getContext('2d')!;
      g.fillStyle = '#f3ded6'; g.fillRect(0, 0, 256, 340);
      g.strokeStyle = '#c0392b'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 320);
      g.fillStyle = '#b02020'; centered(g, `700 40px ${FONT}`, 'TAGIHAN', 128, 60);
      g.fillStyle = '#7a1a1a'; centered(g, `700 70px ${FONT}`, 'JATUH', 128, 150); centered(g, `700 70px ${FONT}`, 'TEMPO', 128, 220);
      g.fillStyle = '#b02020'; centered(g, `700 34px monospace`, 'SEGERA', 128, 300);
      return tex(c); })(),
    cash: (() => { const c = cv(512, 224), g = c.getContext('2d')!;
      g.fillStyle = '#2f6f4a'; g.fillRect(0, 0, 512, 224);
      g.fillStyle = '#e9f0e2'; g.fillRect(14, 14, 484, 196);
      g.fillStyle = '#1f5a3a'; centered(g, `700 30px Georgia, serif`, 'AIRBNB CAPITAL', 256, 52);
      g.fillStyle = '#12421f'; centered(g, `700 110px ${FONT}`, '$30,000', 256, 132);
      g.fillStyle = '#1f5a3a'; centered(g, `700 24px Georgia, serif`, 'Judul Emas · Cepat', 256, 190);
      return tex(c); })(),
    lunas: (() => { const c = cv(256, 340), g = c.getContext('2d')!;
      g.fillStyle = '#eef3ea'; g.fillRect(0, 0, 256, 340);
      g.strokeStyle = '#2e7d32'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 320);
      g.save(); g.translate(128, 170); g.rotate(-0.22);
      g.strokeStyle = '#2e7d32'; g.lineWidth = 12; g.strokeRect(-104, -52, 208, 104);
      g.fillStyle = '#2e7d32'; centered(g, `700 78px ${FONT}`, 'LUNAS', 0, 6);
      g.restore();
      return tex(c); })(),
    newspaper: (() => { const c = cv(512, 640), g = c.getContext('2d')!;
      g.fillStyle = '#f1ece0'; g.fillRect(0, 0, 512, 640);
      g.fillStyle = '#1f1b18'; centered(g, `700 72px Georgia, serif`, 'THE DAILY', 256, 70);
      g.fillStyle = '#1f1b18'; g.fillRect(30, 108, 452, 6);
      g.fillStyle = '#c81f26'; centered(g, `700 56px ${FONT}`, 'SEREAL PEMILU', 256, 190);
      centered(g, `700 84px ${FONT}`, '$40!', 256, 280);
      g.fillStyle = '#4a4a4a'; for (let i = 0; i < 5; i++) g.fillRect(30, 360 + i * 40, 452 - (i % 2) * 80, 12);
      g.fillStyle = '#8a1f1f'; g.fillRect(30, 560, 452, 50); g.fillStyle = '#fff'; centered(g, `700 30px ${FONT}`, 'LAKU RATUSAN KOTAK', 256, 585);
      return tex(c); })(),
    design: (() => { const c = cv(512, 320), g = c.getContext('2d')!;
      g.fillStyle = '#20242e'; g.fillRect(0, 0, 512, 320);
      g.fillStyle = '#2a5fa8'; g.fillRect(40, 60, 180, 200); g.fillStyle = '#c0392b'; g.fillRect(292, 60, 180, 200);
      g.fillStyle = '#fff'; centered(g, `700 34px ${FONT}`, "OBAMA O'S", 130, 120); centered(g, `700 30px ${FONT}`, "CAP'N", 382, 110); centered(g, `700 30px ${FONT}`, 'MCCAIN', 382, 150);
      g.fillStyle = '#ffd23a'; centered(g, `700 40px ${FONT}`, '$40', 256, 40);
      g.fillStyle = '#8fa6d8'; centered(g, `500 22px monospace`, 'DESAIN KEMASAN · v1', 256, 300);
      return tex(c); })(),
    cheque: (() => { const c = cv(640, 320), g = c.getContext('2d')!;
      g.fillStyle = '#eef3ea'; g.fillRect(0, 0, 640, 320);
      g.strokeStyle = '#2b4a38'; g.lineWidth = 8; g.strokeRect(16, 16, 608, 288);
      g.fillStyle = '#1f362a'; g.font = '700 30px Georgia, serif'; g.fillText('CHECK INVESTASI', 40, 66);
      g.font = '500 20px Georgia, serif'; g.fillText('Y COMBINATOR · AIRBED & BREAKFAST', 40, 98);
      g.fillStyle = '#12261c'; g.font = `700 96px ${FONT}`; g.fillText('$150,000', 44, 206);
      g.font = '600 22px Georgia, serif'; g.fillText('Paul Graham · 2009', 44, 254);
      g.strokeStyle = '#8b1a1a'; g.lineWidth = 4; g.beginPath(); g.arc(520, 226, 54, 0, TAU); g.stroke();
      g.fillStyle = '#8b1a1a'; g.font = '700 20px monospace'; g.textAlign = 'center'; g.fillText('DISETUJUI', 520, 232);
      return tex(c); })(),
    logo: (() => { const c = cv(768, 320), g = c.getContext('2d')!;
      g.clearRect(0, 0, 768, 320);
      airbnbBelo(g, 200, 165, 1.35, '#ff5a5f');
      g.fillStyle = '#ff5a5f'; g.font = `700 150px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('airbnb', 330, 175);
      return tex(c); })(),
    tag: (() => { const c = cv(512, 160), g = c.getContext('2d')!;
      g.fillStyle = '#ff5a5f'; g.fillRect(0, 0, 512, 160);
      g.fillStyle = '#ffffff'; centered(g, `700 84px ${FONT}`, 'AIRBNB', 256, 84);
      return tex(c); })(),
  };
}
type Tex = ReturnType<typeof makeTextures>;

// ============================================================ materials
function useAbMats() {
  return React.useMemo(() => {
    const t = makeTextures();
    const T = (o: THREE.MeshToonMaterialParameters, gloss = 0) => lookToon(o, gloss);
    const glow = (c: string) => new THREE.MeshBasicMaterial({color: new THREE.Color(c), toneMapped: true});
    const scr = (map: THREE.Texture) => new THREE.MeshBasicMaterial({map, toneMapped: false, side: THREE.DoubleSide});
    return {
      tex: t,
      cream: T({color: '#efe7d6'}),
      wood: T({color: '#6d4a30'}),
      woodDark: T({color: '#41291b'}),
      metal: T({color: '#9aa0a8'}),
      metalDark: T({color: '#3b3f47'}),
      plastic: T({color: '#e8e8ee'}),
      gold: T({color: '#e8b23c'}, 1.5),
      red: T({color: '#c81f26'}),
      blue: T({color: '#2a5fa8'}),
      green: T({color: '#2f6f4a'}),
      ink: T({color: INK}),
      coin: T({color: '#f2c742'}, 1.5),
      floorExt: T({color: '#6a5b4c'}),   // ground extension under the dioramas (kills the "void" below the floor)
      cerealObama: T({map: t.cerealObama, side: THREE.DoubleSide}),
      cerealMccain: T({map: t.cerealMccain, side: THREE.DoubleSide}),
      bill: T({map: t.bill, side: THREE.DoubleSide}),
      lunas: T({map: t.lunas, side: THREE.DoubleSide}),
      cash: T({map: t.cash, side: THREE.DoubleSide}),
      newspaper: T({map: t.newspaper, side: THREE.DoubleSide}),
      cheque: T({map: t.cheque, side: THREE.DoubleSide}),
      scrChart: scr(t.laptopChart),
      scrAirbed: scr(t.laptopAirbed),
      scrZero: scr(t.screen0),
      scrDesign: scr(t.design),
      scrDebt: scr(t.debtMeter),
      logo: scr(t.logo),
      tag: scr(t.tag),
      price40: T({map: t.price40, transparent: true, side: THREE.DoubleSide}),
      glowWarm: glow('#ffd79a'),
      glowRed: glow('#ff5a4a'),
      glowGold: glow('#ffd23a'),
      glowCyan: glow('#8fe8ff'),
      flash: glow('#fff6e0'),
    };
  }, []);
}
export type AbMats = ReturnType<typeof useAbMats>;
export {useAbMats};

// ============================================================ geometry + helpers
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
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
const Face: React.FC<{mat: M; p: V3; s: [number, number]; ry?: number; rx?: number}> = ({mat, p, s, ry = 0, rx = 0}) =>
  <mesh geometry={G.plane} material={mat} position={p} rotation={[rx, ry, 0]} scale={[s[0], s[1], 1]} />;

// ============================================================ GLB environments (user pack)
export type {EnvLoc} from './assets';
export {ENV_FILES} from './assets';

/** the loaded environment as a renderable node (shared instance; one loc renders per frame) */
export const EnvNode: React.FC<{loc: EnvLoc; clones?: number; cloneGap?: number}> = ({loc, clones = 0, cloneGap = 0}) => {
  const grp = getEnv(loc);
  const copies = React.useMemo(() => {
    if (!grp || clones <= 0) return [] as THREE.Group[];
    return Array.from({length: clones}, (_, i) => { const c = grp.clone(true); c.position.x = (i + 1) * cloneGap; return c; });
  }, [grp, clones, cloneGap]);
  envCount.node++;
  if (!grp) return null;
  return (<>
    <primitive object={grp} />
    {copies.map((c, i) => <primitive key={i} object={c} />)}
  </>);
};

// ============================================================ story hero props
/** a large ground plane just below the GLB floor top (0.0): the dioramas are open at the front, so without
 *  this the camera sees the empty background below the floor edge. Visible only outside the GLB footprint. */
export const Ground: React.FC<{m: AbMats}> = ({m}) => (
  <mesh geometry={G.plane} material={m.floorExt} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} scale={[60, 60, 1]} receiveShadow />
);

/** a box of election cereal: OBAMA O'S (blue) or CAP'N MCCAIN'S (red) — hero object of the story */
export const CerealBox: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number; kind?: 'obama' | 'mccain'}> = ({m, p, ry = 0, sc = 1, kind = 'obama'}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={kind === 'obama' ? m.cerealObama : m.cerealMccain} scale={[0.34, 0.48, 0.16]} castShadow receiveShadow />
    <Face mat={m.price40} p={[0, 0, 0.085]} s={[0.13, 0.13]} />
  </group>
);

/** a low-cost laptop; screen = the startup chart / the AirBed & Breakfast page */
export const Laptop: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number; screen?: 'chart' | 'airbed'; open?: number}> =
  ({m, p, ry = 0, sc = 1, screen = 'chart', open = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.metal} position={[0, 0.02, 0]} scale={[0.44, 0.03, 0.30]} castShadow />
    <group position={[0, 0.02, -0.15]} rotation={[-(Math.PI / 2) * 0.72 * open, 0, 0]}>
      <mesh geometry={G.box} material={m.metalDark} position={[0, 0.16, 0.01]} scale={[0.44, 0.32, 0.02]} castShadow />
      <Face mat={screen === 'chart' ? m.scrChart : m.scrAirbed} p={[0, 0.16, 0.021]} s={[0.40, 0.28]} />
    </group>
  </group>
);

/** a big standing screen / TV showing a canvas (e.g. "0 PENGGUNA") */
export const BigScreen: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number; mat?: M}> = ({m, p, ry = 0, sc = 1, mat}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.metalDark} scale={[1.5, 1.0, 0.09]} position={[0, 0.5, 0]} castShadow />
    <Face mat={mat ?? m.scrZero} p={[0, 0.5, 0.05]} s={[1.4, 0.9]} />
    <mesh geometry={G.box} material={m.metalDark} position={[0, 0.03, 0]} scale={[0.6, 0.06, 0.4]} castShadow />
  </group>
);

/** stack of red overdue bills + a spill of credit cards */
export const BillPile: React.FC<{m: AbMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} geometry={G.box} material={m.bill} position={[((i % 2) - 0.5) * 0.03, 0.002 + i * 0.006, (i % 3) * 0.01]} rotation={[0, (i - 2.5) * 0.05, 0]} scale={[0.24, 0.006, 0.32]} castShadow />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <mesh key={'c' + i} geometry={G.box} material={i % 2 ? m.blue : m.metalDark} position={[-0.35 + i * 0.05, 0.006 + i * 0.012, 0.12 + (i % 3) * 0.04]} rotation={[0, i * 0.3, 0.12]} scale={[0.15, 0.004, 0.09]} castShadow />)}
  </group>
);

/** red debt meter panel "$30,000" */
export const DebtMeter: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.ink} scale={[0.44, 0.24, 0.03]} castShadow />
    <Face mat={m.scrDebt} p={[0, 0, 0.02]} s={[0.42, 0.22]} />
  </group>
);

/** white proposal papers on the boardroom table */
export const Papers: React.FC<{m: AbMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    {[0, 1, 2].map((i) => <mesh key={i} geometry={G.box} material={m.cream} position={[i * 0.02, 0.004 + i * 0.004, i * 0.02]} rotation={[0, i * 0.1, 0]} scale={[0.22, 0.004, 0.3]} castShadow />)}
  </group>
);

/** a glowing idea bulb above someone's head */
export const Eureka: React.FC<{m: AbMats; p: V3; f: number; sc?: number}> = ({m, p, f, sc = 1}) => {
  const t = f / 30, gl = 0.7 + 0.3 * Math.sin(t * 5.0);
  return (
    <group position={p} scale={sc}>
      <mesh geometry={G.sph} material={m.glowGold} scale={0.22 * gl} />
      <mesh geometry={G.box} material={m.metal} position={[0, -0.16, 0]} scale={[0.05, 0.06, 0.05]} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * TAU; return <mesh key={i} geometry={G.box} material={m.glowGold} position={[Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0]} rotation={[0, 0, a]} scale={[0.12, 0.02, 0.02]} />; })}
    </group>
  );
};

/** supermarket trolley loaded with cheap cereal boxes */
export const Trolley: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.metal} position={[0, 0.5, 0]} scale={[0.5, 0.5, 0.7]} castShadow />
    <mesh geometry={G.box} material={m.metalDark} position={[0, 0.22, 0]} scale={[0.52, 0.05, 0.72]} />
    {[-0.16, 0, 0.16].map((x, i) => <CerealBox key={i} m={m} p={[x, 0.62, -0.1 + (i % 2) * 0.2]} ry={0.4 * i} sc={0.7} kind={i % 2 ? 'mccain' : 'obama'} />)}
    {[-0.2, 0.2].map((x, i) => <mesh key={'w' + i} geometry={G.cyl} material={m.metalDark} position={[x, 0.09, 0.28]} rotation={[0, 0, Math.PI / 2]} scale={[0.18, 0.04, 0.18]} />)}
    <mesh geometry={G.box} material={m.metalDark} position={[0, 0.78, -0.38]} rotation={[-0.5, 0, 0]} scale={[0.5, 0.04, 0.4]} castShadow />
  </group>
);

/** design screen showing the packaging artwork */
export const DesignScreen: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.metalDark} scale={[1.0, 0.64, 0.07]} castShadow />
    <Face mat={m.scrDesign} p={[0, 0, 0.04]} s={[0.92, 0.56]} />
  </group>
);

/** a newspaper front page floating as a display card */
export const Newspaper: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0.05, ry, -0.04]} scale={sc}>
    <mesh geometry={G.box} material={m.cream} scale={[0.9, 1.12, 0.03]} castShadow />
    <Face mat={m.newspaper} p={[0, 0, 0.017]} s={[0.86, 1.08]} />
  </group>
);

/** desk microphone on the news set */
export const Microphone: React.FC<{m: AbMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={G.cyl} material={m.metalDark} position={[0, 0.12, 0]} scale={[0.035, 0.24, 0.035]} />
    <mesh geometry={G.sph} material={m.metal} position={[0, 0.28, 0]} scale={0.11} />
  </group>
);

/** a camera flash burst on the press line */
export const PressFlash: React.FC<{m: AbMats; p: V3; f: number; ph?: number}> = ({m, p, f, ph = 0}) => {
  const t = f / 30, k = Math.max(0, Math.sin((t + ph) * 3.1));
  if (k < 0.05) return null;
  return <mesh geometry={G.sph} material={m.flash} position={p} scale={0.2 + k * 0.7} />;
};

/** a stack of cash with the "$30,000" band */
export const CashStack: React.FC<{m: AbMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    {[0, 1, 2].map((i) => <mesh key={i} geometry={G.box} material={m.green} position={[(i - 1) * 0.02, 0.05 + i * 0.1, i * 0.01]} rotation={[0, (i - 1) * 0.06, 0]} scale={[0.5, 0.1, 0.24]} castShadow />)}
    <Face mat={m.cash} p={[0, 0.17, 0.13]} s={[0.48, 0.2]} />
    <Face mat={m.cash} p={[0, 0.27, 0.14]} s={[0.48, 0.2]} />
  </group>
);

/** an overdue bill that has been stamped LUNAS (paid) */
export const LunasBill: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.lunas} scale={[0.26, 0.34, 0.008]} castShadow />
  </group>
);

/** Paul Graham's investment cheque */
export const Cheque: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0.4, ry, 0]} scale={sc}>
    <mesh geometry={G.box} material={m.cream} scale={[0.6, 0.3, 0.01]} castShadow />
    <Face mat={m.cheque} p={[0, 0, 0.006]} s={[0.6, 0.3]} />
  </group>
);

/** a shower of gold coins */
export const Coins: React.FC<{m: AbMats; p: V3; n?: number; spread?: [number, number]; y?: number; seed?: number}> = ({m, p, n = 10, spread = [1.2, 0.8], y = 1.5, seed = 1}) => {
  const H = (i: number) => { const x = Math.sin(i * 127.1 + seed * 3.7) * 43758.5453; return x - Math.floor(x); };
  return (<>{Array.from({length: n}, (_, i) => { const ph = (H(i) + i * 0.1) % 1; return (
    <mesh key={i} geometry={G.cyl} material={m.coin} position={[p[0] + (H(i + 9) - 0.5) * spread[0], p[1] + y - ph * y, p[2] + (H(i + 3) - 0.5) * spread[1]]} rotation={[ph * 6, ph * 4, 0.3]} scale={[0.07, 0.02, 0.07]} castShadow />); })}</>);
};

/** the giant Airbnb bélo + wordmark (finale) */
export const AirbnLogo: React.FC<{m: AbMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <Face mat={m.logo} p={[0, 0, 0]} s={[3.2, 1.33]} />
  </group>
);

/** glowing stay-dots scattered over the world map */
export const MapDots: React.FC<{m: AbMats; p: V3; n?: number; seed?: number}> = ({m, p, n = 26, seed = 2}) => {
  const H = (i: number) => { const x = Math.sin(i * 91.7 + seed * 5.1) * 43758.5453; return x - Math.floor(x); };
  return (<>{Array.from({length: n}, (_, i) => { const a = H(i) * TAU, r = Math.sqrt(H(i + 5)) * 0.9; return (
    <mesh key={i} geometry={G.sph} material={m.glowWarm} position={[p[0] + Math.cos(a) * r * 2.6, p[1] + Math.sin(a) * r * 1.3, p[2]]} scale={0.06 + H(i + 7) * 0.05} />); })}</>);
};

// ============================================================ debug HUD
/** on-screen diagnostic panel (rendered only when the still is rendered with --props '{"debug":true}') */
export const DebugHUD: React.FC<{loc: string}> = ({loc}) => {
  const {camera} = useThree();
  const dir = camera.getWorldDirection(new THREE.Vector3());
  const pos = camera.position.clone().add(dir.multiplyScalar(0.9));
  const info = [`loc=${loc} env=${envCount.env} node=${envCount.node} load=${envCount.load} first=${envCount.firstLoc}`,
    `cam=${camera.position.toArray().map((v) => v.toFixed(2)).join(',')} fov=${(camera as THREE.PerspectiveCamera).fov.toFixed(1)}`,
    envStatus.msg];
  const t = React.useMemo(() => {
    const c = cv(1024, 360), g = c.getContext('2d')!;
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 360);
    g.fillStyle = '#0f0'; g.font = '28px monospace';
    info.forEach((line, i) => g.fillText(line.slice(0, 74), 14, 46 + i * 40));
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [loc]);   // keyed by loc only: the per-frame counters must not rebuild a texture every frame
  React.useEffect(() => () => { t.dispose(); }, [t]);
  return (
    <mesh geometry={G.plane} position={pos} quaternion={camera.quaternion} scale={[-0.95, 0.34, 1]}>
      <meshBasicMaterial map={t} toneMapped={false} side={THREE.DoubleSide} depthTest={false} />
    </mesh>
  );
};
