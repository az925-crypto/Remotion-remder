// Upgraded full-3D environments & hero props for 06_ice (Frederic Tudor — Raja Es).
// Every non-city beat includes a painted toon sky dome + 3D horizon/trees/structures so no scene is ever an empty floor.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawWood} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

// ---------- procedural canvas textures ----------
const skyTex = (tod: Tod) => {
  const SK = tod === 'golden' ? LOOK_SKY.golden : LOOK_SKY.day;
  const c = cv(2048, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 2048, 512);
  if (SK.glow) {
    const gl = g.createLinearGradient(0, 512 * (SK.glow[0] - 0.22), 0, 512 * (SK.glow[0] + 0.06));
    gl.addColorStop(0, 'rgba(0,0,0,0)');
    gl.addColorStop(0.8, SK.glow[1]);
    gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl;
    g.fillRect(0, 0, 2048, 512);
  }
  let s = 17;
  const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  for (let i = 0; i < 18; i++) {
    const x = rnd() * 2048, y = 45 + rnd() * 190, sc = 0.65 + rnd() * 1.1;
    g.fillStyle = SK.cloud;
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      g.ellipse(x + k * 34 * sc, y - Math.sin((k / 4) * Math.PI) * 16 * sc, 42 * sc, 24 * sc, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = SK.cloudShade;
    g.fillRect(x - 36 * sc, y + 8 * sc, 210 * sc, 9 * sc);
  }
  return tex(c, true);
};

const iceTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#cfeefa'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#eaf9ff';
  for (let i = 0; i < 7; i++) g.fillRect(12 + i * 34, 0, 13, 256);
  g.strokeStyle = '#7fb9d6'; g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 52, 0); g.lineTo(30 + i * 43, 256); g.stroke(); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 8;
  g.beginPath(); g.moveTo(18, 30); g.lineTo(70, 18); g.lineTo(104, 44); g.stroke();
  g.lineWidth = 5; g.strokeStyle = '#8ec6e2'; g.strokeRect(5, 5, 246, 246);
  return tex(c);
};

const sawTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#c4945c'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#8a5f38'; g.lineWidth = 3;
  for (let i = 0; i < 110; i++) {
    const x = (i * 79) % 256, y = (i * 137) % 256, a = (i % 7) * 0.31;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 24); g.stroke();
  }
  return tex(c, true);
};

const newsTex = () => {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 640);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(8, 8, 496, 624);
  g.fillStyle = INK; g.textAlign = 'center';
  g.font = `900 34px ${FONT}`; g.fillText('THE DAILY HERALD', 256, 60);
  g.fillRect(24, 82, 464, 5);
  g.fillStyle = '#b2391f'; g.font = `900 72px ${FONT}`; g.fillText('ES GILA?!', 256, 174);
  g.fillStyle = INK; g.font = `900 32px ${FONT}`; g.fillText('PRIA INI KIRIM ES KE', 256, 260);
  g.fillText('PULAU TROPIS PANAS!', 256, 304);
  g.fillRect(34, 344, 444, 6);
  for (let i = 0; i < 9; i++) { g.fillStyle = '#c4b89c'; g.fillRect(34, 368 + i * 25, i % 3 === 0 ? 360 : 444, 8); }
  return tex(c);
};

const sailTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#f6efdb'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#8a5a32'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 492);
  g.fillStyle = '#2f6f73'; g.textAlign = 'center'; g.font = `900 84px ${FONT}`; g.fillText('TUDOR', 256, 200);
  g.fillStyle = '#b2391f'; g.font = `900 74px ${FONT}`; g.fillText('ICE CO.', 256, 290);
  g.fillStyle = INK; g.font = `900 28px ${FONT}`; g.fillText('BOSTON — KARIBIA', 256, 365);
  return tex(c);
};

const bannerTex = (l1: string, l2: string, bg: string, fg: string, bd: string) => {
  const c = cv(640, 220), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 640, 220);
  g.lineWidth = 14; g.strokeStyle = bd; g.strokeRect(10, 10, 620, 200);
  g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(22, 22, 596, 176);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 58px ${FONT}`; g.fillText(l1, 320, 82);
  g.fillStyle = bd; g.font = `900 32px ${FONT}`; g.fillText(l2, 320, 152);
  return tex(c);
};

const coinTex = () => {
  const c = cv(128, 128), g = c.getContext('2d')!;
  g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.fillStyle = '#f2c23a'; g.fill();
  g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#7a4f0a'; g.font = `900 56px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 64, 68);
  return tex(c);
};

// ---------- shared geometry / materials ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 12, 9);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10);

function useIceMats() {
  return useMemo(() => {
    const planks = drawWood('#9e6f40', {planks: 6, seed: 11});
    planks.repeat.set(10, 10);
    const barnWall = drawWood('#7d4928', {planks: 8, vertical: true, seed: 23});
    barnWall.repeat.set(4, 1);
    const skyDay = skyTex('day'); skyDay.repeat.set(2, 1);
    const skyGold = skyTex('golden'); skyGold.repeat.set(2, 1);
    return {
      skyDay: new THREE.MeshBasicMaterial({map: skyDay, side: THREE.BackSide, fog: false}),
      skyGold: new THREE.MeshBasicMaterial({map: skyGold, side: THREE.BackSide, fog: false}),
      skyCapDay: new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}),
      skyCapGold: new THREE.MeshBasicMaterial({color: LOOK_SKY.golden.cap, side: THREE.DoubleSide, fog: false}),
      ice: new THREE.MeshToonMaterial({gradientMap: ramp, map: iceTex(), transparent: true, opacity: 0.94, side: THREE.DoubleSide}),
      iceCore: lookToon({color: '#9fd4ee', emissive: '#123a52'}),
      iceLight: lookToon({color: '#effbff', emissive: '#183a4a'}),
      snow: lookToon({color: '#edf3f5'}),
      mtn: lookToon({color: '#7f9bb2'}),
      pine: lookToon({color: '#2b5944'}),
      pineLight: lookToon({color: '#3a7054'}),
      water: lookToon({color: '#266d8c', emissive: '#062638'}),
      waterLight: lookToon({color: '#4ea3c2', emissive: '#0a3348'}),
      saw: new THREE.MeshToonMaterial({gradientMap: ramp, map: sawTex(), side: THREE.DoubleSide}),
      wood: lookToon({color: '#7a4526'}),
      woodFloor: lookToon({map: planks}),
      barnWall: lookToon({map: barnWall}),
      stone: lookToon({color: '#4b4e59'}),
      dark: lookToon({color: '#2a222c'}),
      metal: lookToon({color: '#6b7480'}),
      sand: lookToon({color: '#e5c68a'}),
      palm: lookToon({color: '#3a8652'}),
      red: lookToon({color: '#b82a24'}),
      gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
      sail: new THREE.MeshToonMaterial({gradientMap: ramp, map: sailTex(), side: THREE.DoubleSide}),
      news: new THREE.MeshToonMaterial({gradientMap: ramp, map: newsTex(), side: THREE.DoubleSide}),
      prisonSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('PENJARA UTANG', 'BANGKRUT · 1820', '#2a222c', '#f6d86c', '#c83424'), side: THREE.DoubleSide}),
      millSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('PABRIK KAYU', 'SERBUK GERGAJI GRATIS!', '#5a321a', '#fbf3e0', '#f2c23a'), side: THREE.DoubleSide}),
      coin: new THREE.MeshBasicMaterial({map: coinTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide}),
      glass: new THREE.MeshBasicMaterial({color: '#dff4ff', transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false}),
    };
  }, []);
}
export type IceMats = ReturnType<typeof useIceMats>;
export {useIceMats};

/** Painted toon sky dome for all non-Town outdoor environments */
export const SkyBackdrop: React.FC<{m: IceMats; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group>
    <mesh position={[0, 55, 10]} material={tod === 'golden' ? m.skyGold : m.skyDay}>
      <cylinderGeometry args={[180, 180, 150, 40, 1, true]} />
    </mesh>
    <mesh position={[0, 128, 10]} rotation={[Math.PI / 2, 0, 0]} material={tod === 'golden' ? m.skyCapGold : m.skyCapDay}>
      <circleGeometry args={[180, 28]} />
    </mesh>
  </group>
);

const PineTree: React.FC<{m: IceMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={cyl} material={m.wood} position={[0, 0.5, 0]} scale={[0.16, 1.0, 0.16]} castShadow />
    <mesh geometry={cone} material={m.pine} position={[0, 1.65, 0]} scale={[1.1, 1.6, 1.1]} castShadow />
    <mesh geometry={cone} material={m.pineLight} position={[0, 2.55, 0]} scale={[0.85, 1.4, 0.85]} castShadow />
    <mesh geometry={cone} material={m.snow} position={[0, 3.25, 0]} scale={[0.42, 0.7, 0.42]} />
  </group>
);

// ---------- 1. HERO: cut ice block (wrapped in sawdust when cover > 0) ----------
export const IceBlock: React.FC<{m: IceMats; p: V3; sc?: number; ry?: number; cover?: number; melt?: number; f?: number}> =
  ({m, p, sc = 1, ry = 0, cover = 0, melt = 0, f = 0}) => {
  const h = sc * (1 - 0.55 * melt), w = sc * (1 - 0.3 * melt);
  if (h <= 0.05) return null;
  const glint = 0.55 + 0.45 * Math.sin(f * 0.08 + p[0]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[w * 0.75, w * 0.55, 1]} />
      <mesh geometry={box} material={m.iceCore} position={[0, h * 0.5, 0]} scale={[w * 0.96, h, w * 0.78]} castShadow receiveShadow />
      <mesh geometry={box} material={m.ice} position={[0, h * 0.5, 0]} scale={[w, h * 0.98, w * 0.82]} castShadow />
      <mesh geometry={plane} material={m.iceLight} position={[0, h * 0.5, w * 0.415]} scale={[w * 0.74, h * 0.72, 1]} />
      <mesh geometry={box} material={m.iceLight} position={[0, h * 0.5, w * 0.42]} scale={[w * 0.075, h * 0.9, 0.012]} />
      <mesh geometry={sph} material={m.iceLight} position={[-w * 0.3, h * 0.78, w * 0.43]} scale={[0.045 * glint, 0.03 * glint, 0.01]} />
      {cover > 0.01 && (
        <group scale={[1 + 0.12 * cover, 1 + 0.08 * cover, 1 + 0.16 * cover]}>
          <mesh geometry={box} material={m.saw} position={[0, h * 0.5, 0]} scale={[w, h, w * 0.82]} castShadow />
          {[0.18, 0.52, 0.84].map((u, i) => (
            <mesh key={i} geometry={box} material={m.wood} position={[0, h * u, w * 0.42]} scale={[w * 1.02, 0.035, 0.02]} />
          ))}
        </group>
      )}
    </group>
  );
};

// ---------- 2. Full 3D Frozen Lake (skybox + snowy mountains + pine forest + ice shed + pier) ----------
export const FrozenLake: React.FC<{m: IceMats; f: number; tod?: Tod}> = ({m, f, tod = 'day'}) => (
  <group>
    <SkyBackdrop m={m} tod={tod} />
    {/* Outer snowy shoreline & ice lake */}
    <mesh geometry={plane} material={m.snow} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} scale={[180, 180, 1]} receiveShadow />
    <mesh geometry={plane} material={m.ice} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 6.2]} scale={[26, 14, 1]} receiveShadow />
    {/* Distant snow-capped mountains */}
    {[[-14, -18, 9, 12], [-4, -22, 12, 15], [7, -20, 10, 13], [17, -17, 9, 11]].map(([x, z, r, h], i) => (
      <group key={'mt' + i} position={[x, 0, z]}>
        <mesh geometry={cone} material={m.mtn} position={[0, h * 0.5, 0]} scale={[r, h, r]} />
        <mesh geometry={cone} material={m.snow} position={[0, h * 0.82, 0]} scale={[r * 0.36, h * 0.36, r * 0.36]} />
      </group>
    ))}
    {/* Ring of pine trees along the lake shore */}
    {[
      [-10, -2.5, 1.3], [-7.2, -1.8, 1.15], [-4.5, -2.8, 1.35], [-1.5, -2.2, 1.1],
      [1.8, -2.6, 1.25], [4.6, -1.6, 1.15], [7.5, -2.2, 1.3], [10.2, -1.5, 1.2],
      [-8.5, 2.0, 1.05], [8.5, 2.2, 1.1],
    ].map(([x, z, s], i) => (
      <PineTree key={'pt' + i} m={m} p={[x, 0, z]} sc={s} />
    ))}
    {/* Wooden ice-harvest shed on the far bank */}
    <group position={[-4.8, 0, 1.4]} rotation={[0, 0.25, 0]}>
      <mesh geometry={box} material={m.barnWall} position={[0, 1.3, 0]} scale={[3.4, 2.6, 2.4]} castShadow receiveShadow />
      <mesh geometry={cone} material={m.snow} position={[0, 3.15, 0]} rotation={[0, Math.PI / 4, 0]} scale={[2.9, 1.25, 2.2]} castShadow />
      <mesh geometry={box} material={m.dark} position={[0, 0.9, 1.22]} scale={[0.9, 1.8, 0.05]} />
    </group>
    {/* Wooden pier reaching onto the lake */}
    <mesh geometry={box} material={m.wood} position={[3.8, 0.08, 3.2]} scale={[2.2, 0.16, 3.4]} castShadow receiveShadow />
    {/* Cut ice blocks on the lake */}
    <IceBlock m={m} p={[-2.4, 0, 5.1]} sc={0.72} ry={0.2} f={f} />
    <IceBlock m={m} p={[2.6, 0, 5.0]} sc={0.72} ry={-0.18} f={f} />
  </group>
);

// ---------- 3. Full 3D Open Sea + 1800s Sailing Ship ----------
export const Waves: React.FC<{m: IceMats; f: number; tod?: Tod}> = ({m, f, tod = 'day'}) => (
  <group>
    <SkyBackdrop m={m} tod={tod} />
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 6]} scale={[220, 220, 1]} receiveShadow />
    {[-8, -4.5, -1.5, 1.5, 4.5, 8.5, 12].map((z, i) => (
      <mesh key={i} geometry={box} material={i % 2 ? m.waterLight : m.water}
        position={[Math.sin(f * 0.04 + i) * 1.4, -0.22 + (i % 2) * 0.03, z + 5]}
        rotation={[0, 0.08 * Math.sin(f * 0.02 + i), 0]} scale={[14 + i * 2, 0.09, 0.65]} />
    ))}
  </group>
);

export const Ship: React.FC<{m: IceMats; p: V3; ry?: number; f: number; cargo?: number; wrapped?: number; sc?: number}> =
  ({m, p, ry = 0, f, cargo = 1, wrapped = 0, sc = 1}) => {
  if (sc <= 0.005) return null;
  const bob = Math.sin(f * 0.045) * 0.03;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, Math.sin(f * 0.03) * 0.01]} scale={sc}>
      {/* Hull + deck at y=0 */}
      <mesh geometry={box} material={m.wood} position={[0, -0.42, 0]} scale={[6.0, 0.9, 2.7]} castShadow />
      <mesh geometry={box} material={m.dark} position={[0, -0.82, 0]} scale={[5.4, 0.22, 2.2]} />
      <mesh geometry={box} material={m.woodFloor} position={[0, 0.01, 0]} scale={[6.1, 0.06, 2.8]} receiveShadow />
      {/* Bowsprit */}
      <mesh geometry={cyl} material={m.wood} position={[3.6, 0.45, 0]} rotation={[0, 0, -1.25]} scale={[0.06, 1.8, 0.06]} />
      {/* Railing */}
      {[-1.32, 1.32].map((z) => (
        <mesh key={z} geometry={box} material={m.wood} position={[0, 0.48, z]} scale={[6.0, 0.08, 0.08]} />
      ))}
      {[-2.8, -1.4, 0, 1.4, 2.8].map((x, i) => (
        <mesh key={i} geometry={box} material={m.dark} position={[x, 0.25, 1.32]} scale={[0.07, 0.48, 0.07]} />
      ))}
      {/* Mast + sail + red pennant */}
      <mesh geometry={cyl} material={m.dark} position={[0, 2.4, -0.45]} scale={[0.08, 4.8, 0.08]} castShadow />
      <mesh geometry={plane} material={m.sail} position={[0, 2.55, -0.35]} scale={[3.2, 3.1, 1]} />
      <mesh geometry={cyl} material={m.wood} position={[0, 4.1, -0.45]} rotation={[0, 0, Math.PI / 2]} scale={[0.05, 3.4, 0.05]} />
      <mesh geometry={plane} material={m.red} position={[0.45, 4.65, -0.45]} scale={[0.85, 0.35, 1]} />
      {/* Ice cargo */}
      {cargo > 0 && [[-1.15, 0.95], [0, 1.05], [1.15, 0.95]].map(([x, s], i) => (
        <IceBlock key={i} m={m} p={[x, 0.05, -0.55]} sc={s * 0.65} ry={i * 0.15} cover={wrapped} f={f} />
      ))}
    </group>
  );
};

// ---------- 4. Full 3D Tropical Island (FLAT TOP at y=0 so characters NEVER sink!) ----------
export const Island: React.FC<{m: IceMats; f: number; showTable?: boolean}> = ({m, f, showTable = false}) => (
  <group>
    <SkyBackdrop m={m} tod="golden" />
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.26, 6]} scale={[220, 220, 1]} receiveShadow />
    {/* Flat-topped sandy island cylinder: center y=-0.20, height=0.40 => TOP SURFACE IS EXACTLY y=0.00! */}
    <mesh geometry={cyl} material={m.sand} position={[0, -0.2, 6.2]} scale={[7.2, 0.4, 5.2]} receiveShadow />
    {/* Outer shallow water ring */}
    <mesh geometry={circ} material={m.waterLight} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.24, 6.2]} scale={[9.0, 6.6, 1]} />
    {/* Lush 3D palm trees around the back of the beach */}
    {[[-4.4, 3.6, 1.15], [-2.2, 2.8, 1.0], [2.4, 2.9, 1.1], [4.6, 3.8, 1.2], [5.4, 6.8, 0.95]].map(([x, z, s], i) => (
      <group key={i} position={[x, 0, z]} scale={s}>
        <mesh geometry={cyl} material={m.wood} position={[0, 1.3, 0]} rotation={[0, 0, i % 2 ? 0.14 : -0.14]} scale={[0.13, 2.6, 0.13]} castShadow />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <mesh key={k} geometry={cone} material={m.palm}
            position={[Math.cos(k * 1.05) * 0.65, 2.6, Math.sin(k * 1.05) * 0.65]}
            rotation={[Math.sin(k * 1.05) * 0.85, 0, -Math.cos(k * 1.05) * 0.85]}
            scale={[0.32, 1.35, 0.12]} castShadow />
        ))}
      </group>
    ))}
    {/* Wooden beach table for ColdDrinks during [taste] */}
    {showTable && (
      <group position={[0, 0, 6.35]}>
        <mesh geometry={box} material={m.woodFloor} position={[0, 0.74, 0]} scale={[4.8, 0.08, 0.75]} castShadow receiveShadow />
        {[-2.1, 2.1].map((x) => (
          <mesh key={x} geometry={box} material={m.wood} position={[x, 0.36, 0]} scale={[0.12, 0.72, 0.65]} castShadow />
        ))}
      </group>
    )}
    <IceBlock m={m} p={[3.8, 0, 5.2]} sc={0.8} cover={1} f={f} />
  </group>
);

export const ColdDrink: React.FC<{m: IceMats; p: V3; f: number}> = ({m, p, f}) => (
  <group position={p}>
    <mesh geometry={cyl} material={m.glass} position={[0, 0.18, 0]} scale={[0.13, 0.36, 0.13]} />
    <mesh geometry={cyl} material={m.waterLight} position={[0, 0.14, 0]} scale={[0.11, 0.26, 0.11]} />
    {[-0.04, 0.04].map((x, i) => (
      <mesh key={i} geometry={box} material={m.iceLight} position={[x, 0.22 + Math.sin(f * 0.05 + i) * 0.01, 0]} rotation={[0.2, i, 0.1]} scale={0.075} />
    ))}
    <mesh geometry={cyl} material={m.red} position={[0.07, 0.42, 0]} rotation={[0, 0, -0.3]} scale={[0.014, 0.42, 0.014]} />
  </group>
);

// ---------- 5. 3D Newspaper, Prison Cell, Sawmill Yard, Gold Coins ----------
export const Newspaper: React.FC<{m: IceMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={plane} material={m.news} scale={[1.05, 1.32, 1]} castShadow />
  </group>
);

export const Prison: React.FC<{m: IceMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {/* Stone cell back wall */}
    <mesh geometry={box} material={m.stone} position={[0, 1.75, -0.65]} scale={[5.6, 3.5, 0.25]} castShadow receiveShadow />
    {/* Heavy iron bars */}
    {Array.from({length: 10}, (_, i) => (
      <mesh key={i} geometry={cyl} material={m.metal} position={[-2.25 + i * 0.5, 1.45, 0.35]} scale={[0.045, 2.9, 0.045]} castShadow />
    ))}
    <mesh geometry={box} material={m.dark} position={[0, 2.85, 0.35]} scale={[5.2, 0.14, 0.14]} />
    <mesh geometry={box} material={m.dark} position={[0, 0.12, 0.35]} scale={[5.2, 0.14, 0.14]} />
    {/* Bold overhead prison sign */}
    <mesh geometry={box} material={m.dark} position={[0, 2.75, 0.45]} scale={[2.6, 0.92, 0.08]} castShadow />
    <mesh geometry={plane} material={m.prisonSign} position={[0, 2.75, 0.5]} scale={[2.48, 0.84, 1]} />
  </group>
);

export const SawmillYard: React.FC<{m: IceMats; f: number}> = ({m, f}) => (
  <group>
    <SkyBackdrop m={m} tod="day" />
    {/* Textured wood-plank yard floor */}
    <mesh geometry={plane} material={m.woodFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 6]} scale={[60, 60, 1]} receiveShadow />
    {/* Timber sawmill barn behind the action */}
    <group position={[0, 0, 2.8]}>
      <mesh geometry={box} material={m.barnWall} position={[0, 2.2, 0]} scale={[12, 4.4, 0.35]} castShadow receiveShadow />
      <mesh geometry={box} material={m.dark} position={[0, 4.5, 0.15]} scale={[12.4, 0.3, 0.6]} />
      {/* Overhead banner sign */}
      <mesh geometry={box} material={m.wood} position={[0, 3.35, 0.25]} scale={[4.4, 1.35, 0.1]} castShadow />
      <mesh geometry={plane} material={m.millSign} position={[0, 3.35, 0.32]} scale={[4.2, 1.25, 1]} />
      {/* Stacked giant wooden logs */}
      {[-3.4, -2.4, -1.4, 2.2, 3.2].map((x, i) => (
        <mesh key={i} geometry={cyl} material={m.wood} position={[x, 0.42 + (i % 2) * 0.45, 0.9]} rotation={[Math.PI / 2, 0, 0]} scale={[0.32, 2.2, 0.32]} castShadow />
      ))}
      {/* Spinning circular saw blade */}
      <mesh geometry={circ} material={m.metal} position={[0.4, 1.35, 0.85]} rotation={[0, 0, f * 0.18]} scale={0.62} />
      <mesh geometry={box} material={m.wood} position={[0.4, 0.55, 0.85]} scale={[1.8, 1.1, 0.9]} castShadow />
      {/* Giant golden sawdust pile */}
      <mesh geometry={cone} material={m.saw} position={[-0.2, 0.55, 1.65]} scale={[1.8, 1.1, 1.3]} castShadow receiveShadow />
    </group>
    {/* Pine trees flanking the sawmill yard */}
    <PineTree m={m} p={[-7.5, 0, 3.5]} sc={1.35} />
    <PineTree m={m} p={[7.5, 0, 3.5]} sc={1.35} />
  </group>
);

export const Coins: React.FC<{m: IceMats; p: V3; n: number; f: number; cam: THREE.Vector3}> = ({m, p, n, f, cam}) => {
  const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {Array.from({length: n}, (_, j) => {
        const x = (j - (n - 1) / 2) * 0.15;
        const y = Math.sin(f * 0.08 + j * 1.1) * 0.07 + (j % 2) * 0.06;
        return <mesh key={j} geometry={plane} material={m.coin} position={[x, y, 0]} scale={0.14} />;
      })}
    </group>
  );
};
