// Custom hero props for 06_ice — Frederic Tudor's ice blocks, ship, lake, sawdust, island.
// Same toon + warm-ink + procedural-canvas language as the kit (INK #241726, lookToon, LOOK_RAMP).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// ---------- procedural canvas textures ----------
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
  g.fillStyle = 'rgba(255,255,255,0.7)';
  for (const [x, y, r] of [[54, 90, 9], [180, 66, 12], [122, 186, 8], [220, 210, 10]] as [number, number, number][]) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  return tex(c);
};
const sawTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#b98a56'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#8a5f38'; g.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const x = (i * 79) % 256, y = (i * 137) % 256, a = (i % 7) * 0.31;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); g.stroke();
  }
  return tex(c);
};
const newsTex = () => {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 640);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(8, 8, 496, 624);
  g.fillStyle = INK; g.textAlign = 'center';
  g.font = `900 34px ${FONT}`; g.fillText('THE DAILY HERALD', 256, 60);
  g.fillRect(24, 82, 464, 5);
  g.fillStyle = '#b2391f'; g.font = `900 68px ${FONT}`; g.fillText('ES!', 256, 170);
  g.font = `900 54px ${FONT}`; g.fillText('GILA?', 256, 232);
  g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.fillText('PRIA ITU Kirim ES ke', 256, 300);
  g.fillText('PULAU PANAS!', 256, 340);
  g.fillRect(34, 380, 444, 6);
  for (let i = 0; i < 8; i++) { g.fillStyle = '#c9bda2'; g.fillRect(34, 402 + i * 25, i % 3 === 0 ? 370 : 444, 7); }
  return tex(c);
};
const sailTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#f6efdb'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#8a5a32'; g.lineWidth = 7; g.strokeRect(10, 10, 492, 492);
  g.fillStyle = '#2f6f73'; g.textAlign = 'center'; g.font = `900 78px ${FONT}`; g.fillText('TUDOR', 256, 220);
  g.fillStyle = INK; g.font = `900 64px ${FONT}`; g.fillText('ICE', 256, 300);
  g.font = `900 28px ${FONT}`; g.fillText('BOSTON — KARIBIA', 256, 360);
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
const cone = new THREE.ConeGeometry(1, 1, 12);

function useIceMats() {
  return useMemo(() => {
    const cardCache = new Map<string, THREE.Material>();
    return {
    ice: new THREE.MeshToonMaterial({gradientMap: ramp, map: iceTex(), transparent: true, opacity: 0.94, side: THREE.DoubleSide}),
    iceCore: lookToon({color: '#9fd4ee', emissive: '#123a52'}),
    iceLight: lookToon({color: '#effbff', emissive: '#183a4a'}),
    snow: lookToon({color: '#f4f7f5'}),
    water: lookToon({color: '#2a6f8e', emissive: '#082c40'}),
    waterLight: lookToon({color: '#4e9fbd', emissive: '#0a3348'}),
    saw: new THREE.MeshToonMaterial({gradientMap: ramp, map: sawTex(), side: THREE.DoubleSide}),
    wood: lookToon({color: '#7a3b22'}),
    dark: lookToon({color: '#2a222c'}),
    metal: lookToon({color: '#6b7480'}),
    sand: lookToon({color: '#e8c98f'}),
    palm: lookToon({color: '#3f8a5a'}),
    red: lookToon({color: '#b82a24'}),
    gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
    sail: new THREE.MeshToonMaterial({gradientMap: ramp, map: sailTex(), side: THREE.DoubleSide}),
    news: new THREE.MeshToonMaterial({gradientMap: ramp, map: newsTex(), side: THREE.DoubleSide}),
    sceneCard: (kind: 'prison' | 'sawmill') => {
      if (!cardCache.has(kind)) cardCache.set(kind, new THREE.MeshToonMaterial({gradientMap: ramp, map: sceneCardTex(kind), side: THREE.DoubleSide}));
      return cardCache.get(kind)!;
    },
    coin: new THREE.MeshBasicMaterial({map: coinTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide}),
    glass: new THREE.MeshBasicMaterial({color: '#dff4ff', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false}),
    };
  }, []);
}
export type IceMats = ReturnType<typeof useIceMats>;
export {useIceMats};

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
      {/* bright cut faces + crack lines */}
      <mesh geometry={plane} material={m.iceLight} position={[0, h * 0.5, w * 0.415]} scale={[w * 0.74, h * 0.72, 1]} />
      <mesh geometry={box} material={m.iceLight} position={[0, h * 0.5, w * 0.42]} scale={[w * 0.075, h * 0.9, 0.012]} />
      <mesh geometry={box} material={m.iceLight} position={[0, h * 0.5, w * 0.42]} rotation={[0, 0, 0.5]} scale={[w * 0.055, h * 0.7, 0.012]} />
      <mesh geometry={sph} material={m.iceLight} position={[-w * 0.3, h * 0.78, w * 0.43]} scale={[0.045 * glint, 0.03 * glint, 0.01]} />
      {/* sawdust burlap wrap — the secret that keeps the ice frozen */}
      {cover > 0.01 && (
        <group scale={[1 + 0.12 * cover, 1 + 0.08 * cover, 1 + 0.16 * cover]}>
          <mesh geometry={box} material={m.saw} position={[0, h * 0.5, 0]} scale={[w, h, w * 0.82]} castShadow />
          {[0.18, 0.52, 0.84].map((u, i) => (
            <mesh key={i} geometry={box} material={m.wood} position={[0, h * u, w * 0.42]} scale={[w * 1.02, 0.035, 0.02]} />
          ))}
          {cover > 0.6 && [-0.34, 0.34].map((x, i) => (
            <mesh key={i} geometry={sph} material={m.saw} position={[x * w, h * 0.52, w * 0.45]} scale={[0.09, 0.07, 0.05]} />
          ))}
        </group>
      )}
    </group>
  );
};

// ---------- 2. Frozen lake sawmill pond ----------
export const FrozenLake: React.FC<{m: IceMats; f: number}> = ({m, f}) => (
  <group>
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 6]} scale={[160, 160, 1]} receiveShadow />
    <mesh geometry={plane} material={m.ice} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 6]} scale={[38, 34, 1]} receiveShadow />
    {[-12, -5, 5, 12].map((x, i) => (
      <mesh key={i} geometry={box} material={m.iceLight} position={[x, 0.02, 2 + (i % 2) * 4]} rotation={[0, i * 0.5, 0]} scale={[6 + i, 0.05, 0.06]} />
    ))}
    {[[-6, 1.4, 9.2], [6.5, 1.0, 8.6], [-9.5, 1.7, 10.4], [10, 1.3, 10.1]].map(([x, s, z], i) => (
      <mesh key={'s' + i} geometry={sph} material={m.snow} position={[x, 0.02, z]} scale={[s, 0.12, s * 0.7]} receiveShadow />
    ))}
    <IceBlock m={m} p={[-2.4, 0, 5.4]} sc={0.72} ry={0.2} f={f} />
    <IceBlock m={m} p={[2.4, 0, 5.4]} sc={0.72} ry={-0.18} f={f} />
  </group>
);

// ---------- 3. 1800s sailing ship ----------
export const Ship: React.FC<{m: IceMats; p: V3; ry?: number; f: number; cargo?: number; wrapped?: number; sc?: number}> =
  ({m, p, ry = 0, f, cargo = 1, wrapped = 0, sc = 1}) => {
  if (sc <= 0.005) return null;
  const bob = Math.sin(f * 0.045) * 0.035;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, Math.sin(f * 0.03) * 0.012]} scale={sc}>
      {/* hull below deck: water surface sits at y=-0.25, deck stays at y=0 (FLOOR-safe for the crew) */}
      <mesh geometry={box} material={m.wood} position={[0, -0.42, 0]} scale={[5.6, 0.9, 2.5]} castShadow />
      <mesh geometry={box} material={m.dark} position={[0, -0.82, 0]} scale={[5.0, 0.22, 2.1]} />
      <mesh geometry={box} material={m.wood} position={[0, 0.02, 0]} scale={[5.8, 0.09, 2.6]} receiveShadow />
      <mesh geometry={box} material={m.sand} position={[0, 0.08, 0]} scale={[5.4, 0.03, 2.3]} />
      {/* railing */}
      {[-1.22, 1.22].map((z) => (
        <mesh key={z} geometry={box} material={m.wood} position={[0, 0.48, z]} scale={[5.7, 0.07, 0.07]} />
      ))}
      {[-2.7, -0.9, 0.9, 2.7].map((x, i) => (
        <mesh key={i} geometry={box} material={m.dark} position={[x, 0.25, 1.22]} scale={[0.07, 0.5, 0.07]} />
      ))}
      {/* mast + sail */}
      <mesh geometry={cyl} material={m.dark} position={[0, 2.3, 0]} scale={[0.075, 4.6, 0.075]} castShadow />
      <mesh geometry={plane} material={m.sail} position={[0, 2.5, 0.06]} scale={[3.1, 3.1, 1]} />
      <mesh geometry={cyl} material={m.wood} position={[0, 4.05, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.04, 1.7, 0.04]} />
      {/* cargo: the ice that must survive the tropics */}
      {cargo > 0 && [[-1.7, 1.0], [-0.55, 0.8], [0.65, 1.1], [1.85, 0.9]].map(([x, s], i) => (
        <IceBlock key={i} m={m} p={[x, 0.08, i % 2 ? -0.35 : 0.4]} sc={s * 0.62} ry={i * 0.22} cover={wrapped} f={f} />
      ))}
    </group>
  );
};

export const Waves: React.FC<{m: IceMats; f: number}> = ({m, f}) => (
  <group>
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 6]} scale={[160, 160, 1]} receiveShadow />
    {[-4, -1.5, 1, 3.5, 6].map((z, i) => (
      <mesh key={i} geometry={box} material={i % 2 ? m.water : m.waterLight}
        position={[Math.sin(f * 0.035 + i) * 1.6, -0.2 + (i % 2) * 0.02, z + 6]}
        rotation={[0, 0.12 * Math.sin(f * 0.02 + i), 0]} scale={[10 + i * 2, 0.08, 0.55]} />
    ))}
  </group>
);

// ---------- 4. Tropical island / cold drink ----------
export const Island: React.FC<{m: IceMats; f: number}> = ({m, f}) => (
  <group>
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 6]} scale={[160, 160, 1]} receiveShadow />
    <mesh geometry={sph} material={m.sand} position={[0, -0.25, 6.2]} scale={[9, 0.9, 5.6]} receiveShadow />
    {[[-4.6, 5.0, 1.0], [4.8, 5.4, -1], [-3.2, 9.2, 0.6]].map(([x, z, s], i) => (
      <group key={i} position={[x, 0, z]} scale={s}>
        <mesh geometry={cyl} material={m.wood} position={[0, 1.1, 0]} rotation={[0, 0, i ? 0.12 : -0.1]} scale={[0.11, 2.2, 0.11]} castShadow />
        {[0, 1, 2, 3, 4].map((k) => (
          <mesh key={k} geometry={cone} material={m.palm} position={[Math.cos(k * 1.26) * 0.5, 2.25, Math.sin(k * 1.26) * 0.5]}
            rotation={[Math.sin(k * 1.26) * 0.7, 0, -Math.cos(k * 1.26) * 0.7]} scale={[0.28, 1.1, 0.1]} />
        ))}
      </group>
    ))}
    <mesh geometry={circ} material={m.snow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 6.2]} scale={[2.1, 1.3, 1]} />
    <IceBlock m={m} p={[0, 0, 6.2]} sc={0.78} f={f} />
  </group>
);

export const ColdDrink: React.FC<{m: IceMats; p: V3; f: number}> = ({m, p, f}) => (
  <group position={p}>
    <mesh geometry={cyl} material={m.glass} position={[0, 0.18, 0]} scale={[0.12, 0.36, 0.12]} />
    <mesh geometry={cyl} material={m.waterLight} position={[0, 0.14, 0]} scale={[0.105, 0.26, 0.105]} />
    {[-0.05, 0.04].map((x, i) => (
      <mesh key={i} geometry={box} material={m.iceLight} position={[x, 0.22 + Math.sin(f * 0.05 + i) * 0.01, 0]} rotation={[0.2, i, 0.1]} scale={0.07} />
    ))}
    <mesh geometry={cyl} material={m.red} position={[0.07, 0.42, 0]} rotation={[0, 0, -0.3]} scale={[0.012, 0.4, 0.012]} />
  </group>
);

// ---------- 5. Story cards: newspaper, prison, sawmill, coins ----------
// Canvas-backed scene cards are guaranteed to show in the headless software renderer
// (same path as the newspaper), unlike bare meshes that can disappear in the post chain.
const sceneCardTex = (kind: 'prison' | 'sawmill') => {
  const c = cv(640, 400), g = c.getContext('2d')!;
  if (kind === 'prison') {
    g.fillStyle = '#2a222c'; g.fillRect(0, 0, 640, 400);
    g.fillStyle = '#3d4a66';
    for (let row = 0; row < 4; row++) for (let col = 0; col < 8; col++) {
      if ((row + col) % 2) g.fillRect(col * 80 + 4, row * 100 + 4, 72, 92);
    }
    g.strokeStyle = '#e8dfc8'; g.lineWidth = 14;
    for (let x = 24; x < 640; x += 92) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 360); g.stroke(); }
    g.fillStyle = '#f2c23a'; g.textAlign = 'center'; g.font = `900 62px ${FONT}`;
    g.fillText('PENJARA UTANG', 320, 210);
    g.fillStyle = '#efe6d0'; g.font = `900 32px ${FONT}`;
    g.fillText('BANGKRUT · 1820', 320, 268);
  } else {
    g.fillStyle = '#7a3b22'; g.fillRect(0, 0, 640, 400);
    g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(10, 10, 620, 380);
    for (let i = 0; i < 7; i++) {
      g.fillStyle = i % 2 ? '#8a5a32' : '#6b5240';
      g.beginPath(); g.arc(60 + i * 86, 250, 46, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#b98a56'; g.beginPath(); g.arc(60 + i * 86, 250, 14, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#f2c23a'; g.textAlign = 'center'; g.font = `900 58px ${FONT}`;
    g.fillText('PABRIK KAYU', 320, 88);
    g.fillStyle = '#f8efda'; g.font = `900 34px ${FONT}`;
    g.fillText('LIMBAH SERBUK GERGAJI → GRATIS', 320, 142);
  }
  return tex(c);
};
export const SceneCard: React.FC<{m: IceMats; kind: 'prison' | 'sawmill'; p: V3; sc?: number}> = ({m, kind, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={plane} material={m.sceneCard(kind)} scale={[5.4, 3.4, 1]} />
  </group>
);

export const Newspaper: React.FC<{m: IceMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={plane} material={m.news} scale={[1.1, 1.38, 1]} castShadow />
  </group>
);

export const Prison: React.FC<{m: IceMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh geometry={box} material={m.dark} position={[0, 1.8, -1.1]} scale={[7, 3.6, 0.25]} castShadow />
    {Array.from({length: 11}, (_, i) => (
      <mesh key={i} geometry={cyl} material={m.metal} position={[-3 + i * 0.6, 1.25, 0]} scale={[0.045, 2.5, 0.045]} castShadow />
    ))}
    <mesh geometry={box} material={m.metal} position={[0, 2.5, 0]} scale={[6.2, 0.09, 0.1]} />
    <mesh geometry={box} material={m.metal} position={[0, 0.2, 0]} scale={[6.2, 0.09, 0.1]} />
  </group>
);

export const Sawmill: React.FC<{m: IceMats; p: V3; f: number}> = ({m, p, f}) => (
  <group position={p}>
    <mesh geometry={box} material={m.wood} position={[0, 0.4, -0.9]} scale={[4.6, 0.8, 1.4]} castShadow />
    {[[-1.5, 1.0], [-0.5, 1.0], [0.5, 1.0], [1.5, 1.0]].map(([x, y], i) => (
      <mesh key={i} geometry={cyl} material={m.saw} position={[x, y, -1.3]} rotation={[0, 0, Math.PI / 2]} scale={[0.24, 1.7, 0.24]} castShadow />
    ))}
    <mesh geometry={circ} material={m.metal} position={[2.2, 1.35, -0.2]} rotation={[0, 0, f * 0.12]} scale={0.55} />
    <mesh geometry={sph} material={m.saw} position={[0, 0.12, 0.4]} scale={[1.5, 0.22, 1.0]} />
    <mesh geometry={box} material={m.wood} position={[-2.3, 0.6, 0.2]} rotation={[0, 0.3, 0]} scale={[0.12, 1.2, 0.12]} />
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

// Ground used by land beats (kept at y=0 so the FLOOR gate stays clean).
export const Ground: React.FC<{m: IceMats; kind: 'snow' | 'sand' | 'wood' | 'stone'}> = ({m, kind}) => (
  <mesh geometry={plane} material={kind === 'snow' ? m.snow : kind === 'sand' ? m.sand : kind === 'wood' ? m.wood : m.dark}
    rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 6]} scale={[160, 160, 1]} receiveShadow />
);
