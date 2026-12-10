// Custom sets + props for 10_adidas (total visual/staging revision):
// 10 distinct 3D dioramas — aerial town, shoe workshop+showroom, 1936 stadium, dark office,
// river valley with two factories + stone bridge, downtown, bakery/barber/pitch, night arena,
// dusk cemetery, modern glass-tower city — in the kit's toon + ink style.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// ---------------- procedural textures ----------------
const brickTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#a8443a'; g.fillRect(0, 0, 512, 512);
  const bw = 64, bh = 30;
  for (let row = 0; row * bh < 512; row++) { const off = (row % 2) * (bw / 2);
    for (let x = -bw; x < 512 + bw; x += bw) { const s = ((row * 7 + Math.floor((x + off) / bw) * 13) % 5) / 5;
      g.fillStyle = s < 0.2 ? '#b44c40' : s < 0.5 ? '#a8443a' : s < 0.8 ? '#9c3d34' : '#b24a3e';
      g.fillRect(x + off + 2, row * bh + 2, bw - 4, bh - 4); } }
  g.strokeStyle = 'rgba(40,20,20,0.35)'; g.lineWidth = 2;
  for (let row = 0; row * bh < 512; row++) { g.beginPath(); g.moveTo(0, row * bh); g.lineTo(512, row * bh); g.stroke(); }
  return tex(c);
};
const waterTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 512); grad.addColorStop(0, '#2a5f86'); grad.addColorStop(1, '#173f5c');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 22; i++) { const y = (i / 22) * 512 + (i % 3) * 6; g.beginPath();
    g.strokeStyle = i % 2 ? 'rgba(190,225,240,0.35)' : 'rgba(30,90,130,0.4)'; g.lineWidth = i % 2 ? 3 : 5; g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 6); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 8); return t;
};
const brandTex = (brand: 'adidas' | 'puma') => {
  const c = cv(1024, 512), g = c.getContext('2d')!; const adi = brand === 'adidas';
  g.fillStyle = adi ? '#12335a' : '#7a1020'; g.fillRect(0, 0, 1024, 512);
  g.lineWidth = 20; g.strokeStyle = '#f6efe0'; g.strokeRect(12, 12, 1000, 488);
  g.fillStyle = '#f6efe0'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 150px ${FONT}`; g.fillText(adi ? 'ADIDAS' : 'PUMA', 512, 250);
  if (adi) { for (let i = 0; i < 3; i++) { g.save(); g.translate(360 + i * 100, 396); g.beginPath(); g.moveTo(-34, 46); g.lineTo(34, 46); g.lineTo(52, -30); g.lineTo(-16, -30); g.closePath(); g.fillStyle = '#f6efe0'; g.fill(); g.restore(); } }
  else { g.beginPath(); g.moveTo(330, 452); g.quadraticCurveTo(520, 300, 706, 452); g.lineWidth = 46; g.strokeStyle = '#f6efe0'; g.stroke(); }
  return tex(c);
};
const shopSignTex = (l1: string, l2: string, bg: string, fg: string, bd: string) => {
  const c = cv(512, 256), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  g.lineWidth = 14; g.strokeStyle = bd; g.strokeRect(8, 8, 496, 240); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(22, 22, 468, 212);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = 84; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(l1).width > 430 && fs > 30) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(l1, 256, l2 ? 96 : 132); if (l2) { g.font = `900 50px ${FONT}`; g.fillText(l2, 256, 180); }
  return tex(c);
};
const contractTex = (half: 'left' | 'right' | 'full') => {
  const c = cv(512, 360), g = c.getContext('2d')!; g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 360);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(8, 8, 496, 344);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 30px ${FONT}`; g.fillText('KONTRAK KONGSI', 256, 60);
  g.font = `900 64px ${FONT}`; g.fillText('DASSLER', 256, 150); g.font = `900 44px ${FONT}`; g.fillText('1948', 256, 210);
  g.strokeStyle = '#3a3a44'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(70, 250 + i * 22); g.lineTo(442, 250 + i * 22); g.stroke(); }
  if (half === 'left') { g.fillStyle = 'rgba(0,0,0,0.82)'; g.fillRect(250, 0, 262, 360); }
  if (half === 'right') { g.fillStyle = 'rgba(0,0,0,0.82)'; g.fillRect(0, 0, 262, 360); }
  return tex(c);
};
const trackTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#b8442e'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)'; g.fillRect((i * 71) % 512, (i * 137) % 512, 8, 3); }
  g.strokeStyle = '#fbf3e0'; g.lineWidth = 6; for (let x = 40; x < 512; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); return t;
};
const checkTex = () => {
  const c = cv(128, 128), g = c.getContext('2d')!; for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? '#1b1a20' : '#fbf7ee'; g.fillRect(x, y, 16, 16); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 2); return t;
};
const crowdTex = () => {
  const c = cv(512, 256), g = c.getContext('2d')!; g.fillStyle = '#3a4a6a'; g.fillRect(0, 0, 512, 256);
  const cols = ['#d0532f', '#f2b234', '#3f9a8c', '#5b7fb5', '#fbf3e0', '#c8432a', '#2f6f73'];
  for (let i = 0; i < 260; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc((i * 53) % 512, (i * 97) % 256, 6, 0, Math.PI * 2); g.fill(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1); return t;
};
const graveTex = (name: string, year: string) => {
  const c = cv(256, 320), g = c.getContext('2d')!; g.fillStyle = '#cfc7bb'; g.fillRect(0, 0, 256, 320);
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(6, 6, 244, 308); g.strokeStyle = '#6b655c'; g.lineWidth = 3;
  for (let y = 40; y < 300; y += 44) { g.beginPath(); g.moveTo(10, y); g.lineTo(246, y); g.stroke(); }
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 34px ${FONT}`; g.fillText('R.I.P.', 128, 92);
  let fs = 26; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(name).width > 220 && fs > 13) { fs -= 1; g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(name, 128, 168); g.font = `600 22px ${FONT}`; g.fillText(year, 128, 214);
  return tex(c);
};
const skyTex = (kind: 'day' | 'dusk' | 'night') => {
  const c = cv(64, 512), g = c.getContext('2d')!;
  const stops = kind === 'night' ? [[0, '#0b1230'], [0.6, '#141c40'], [1, '#1a2350']]
    : kind === 'dusk' ? [[0, '#2b2a63'], [0.5, '#8a4f86'], [0.8, '#e08a5a'], [1, '#f6c07a']]
    : [[0, '#2f6fd0'], [0.5, '#6fa3e2'], [0.85, '#cfe0f0'], [1, '#e6eef2']];
  const grad = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([o, col]) => grad.addColorStop(o as number, col as string));
  g.fillStyle = grad; g.fillRect(0, 0, 64, 512); return tex(c);
};

// ---------------- shared geometries ----------------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 12);

function useAdiMats() {
  return useMemo(() => {
    const signCache = new Map<string, THREE.Material>();
    return {
      cream: lookToon({color: '#f3ead4'}), wood: lookToon({color: '#6e3b22'}), woodLight: lookToon({color: '#9a6636'}),
      dark: lookToon({color: '#2a222c'}), metal: lookToon({color: '#8f97a0'}), stone: lookToon({color: '#b4ac9c'}),
      brick: new THREE.MeshToonMaterial({gradientMap: ramp, map: brickTex()}),
      blueFacade: lookToon({color: '#33506e'}), redFacade: lookToon({color: '#9c4030'}),
      leather: lookToon({color: '#f0e3cf'}), leatherBlack: lookToon({color: '#2b2a33'}),
      sole: lookToon({color: '#e6ddd0'}), stripeWhite: lookToon({color: '#fbf7ee'}), stripeBlack: lookToon({color: '#1b1a20'}),
      adiBlue: lookToon({color: '#12335a'}), pumaRed: lookToon({color: '#7a1020'}), gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
      brass: lookToon({color: '#cfa042', emissive: '#2a1a05'}), leaf: lookToon({color: '#2f7f4a'}), pine: lookToon({color: '#245b3a'}),
      grass: lookToon({color: '#3f8a48'}), grassDark: lookToon({color: '#2f6f3a'}), nightGround: lookToon({color: '#20303a'}),
      glass: new THREE.MeshToonMaterial({gradientMap: ramp, color: new THREE.Color('#9fd0e0'), transparent: true, opacity: 0.55}),
      water: new THREE.MeshToonMaterial({gradientMap: ramp, map: waterTex(), color: new THREE.Color('#ffffff')}),
      track: new THREE.MeshToonMaterial({gradientMap: ramp, map: trackTex()}), check: new THREE.MeshToonMaterial({gradientMap: ramp, map: checkTex()}),
      crowd: new THREE.MeshToonMaterial({gradientMap: ramp, map: crowdTex()}),
      skyDay: new THREE.MeshBasicMaterial({map: skyTex('day'), fog: false, side: THREE.DoubleSide}),
      skyDusk: new THREE.MeshBasicMaterial({map: skyTex('dusk'), fog: false, side: THREE.DoubleSide}),
      skyNight: new THREE.MeshBasicMaterial({map: skyTex('night'), fog: false, side: THREE.DoubleSide}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.95, 1.6, 0.9)}), blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false}),
      spot: new THREE.MeshBasicMaterial({color: '#fff4c8', transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending}),
      money: lookToon({color: '#2f6f4a'}), white: lookToon({color: '#fbf7ee'}),
      board: (brand: 'adidas' | 'puma') => new THREE.MeshToonMaterial({gradientMap: ramp, map: brandTex(brand), side: THREE.DoubleSide}),
      grave: (name: string, year: string) => new THREE.MeshToonMaterial({gradientMap: ramp, map: graveTex(name, year), side: THREE.DoubleSide}),
      shopSign: (l1: string, l2: string, bg: string, fg: string, bd: string) => {
        const key = `${l1}|${l2}|${bg}|${fg}|${bd}`;
        if (!signCache.has(key)) signCache.set(key, new THREE.MeshToonMaterial({gradientMap: ramp, map: shopSignTex(l1, l2, bg, fg, bd), side: THREE.DoubleSide}));
        return signCache.get(key)!;
      },
      contract: (h: 'left' | 'right' | 'full') => new THREE.MeshToonMaterial({gradientMap: ramp, map: contractTex(h), side: THREE.DoubleSide}),
      medalTex: (() => { const c = cv(256, 256), g = c.getContext('2d')!; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.fillStyle = '#f2c23a'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#7a4f0a'; g.font = `900 118px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 128, 134); return g; })(),
    };
  }, []);
}
export type AdiMats = ReturnType<typeof useAdiMats>;
export {useAdiMats};
const medalMat = (() => new THREE.MeshBasicMaterial({transparent: true, alphaTest: 0.4, side: THREE.DoubleSide}))();
// lazily attach the medal texture (document exists at render time, not module eval)
let medalReady = false;
const ensureMedal = (m: AdiMats) => { if (!medalReady) { const c = cv(256, 256), g = c.getContext('2d')!; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.fillStyle = '#f2c23a'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#7a4f0a'; g.font = `900 118px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 128, 134); medalMat.map = tex(c); medalMat.needsUpdate = true; medalReady = true; } };

// ---------------- props ----------------
export const Shoe: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma' | 'plain'; t?: number}> = ({m, p, ry = 0, sc = 1, brand = 'plain', t = 0}) => {
  const body = brand === 'adidas' ? m.adiBlue : brand === 'puma' ? m.pumaRed : m.leather;
  const lace = brand === 'plain' ? m.stripeBlack : m.cream;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.66, 0.34, 1]} />
      <mesh geometry={box} material={m.dark} position={[0, 0.045, 0]} scale={[1.3, 0.09, 0.54]} castShadow receiveShadow />
      <mesh geometry={box} material={m.stripeWhite} position={[0, 0.13, 0]} scale={[1.24, 0.13, 0.5]} castShadow />
      <mesh geometry={sph} material={m.stripeWhite} position={[0.55, 0.13, 0]} scale={[0.2, 0.1, 0.25]} />
      <mesh geometry={box} material={m.dark} position={[0, 0.2, 0]} scale={[1.18, 0.03, 0.46]} />
      <mesh geometry={sph} material={body} position={[0, 0.37, 0]} scale={[0.62, 0.42, 0.27]} castShadow />
      <mesh geometry={sph} material={body} position={[0.52, 0.31, 0]} scale={[0.3, 0.23, 0.25]} castShadow />
      <mesh geometry={box} material={body} position={[-0.46, 0.42, 0]} scale={[0.34, 0.5, 0.46]} castShadow />
      <mesh geometry={sph} material={body} position={[-0.5, 0.52, 0]} scale={[0.18, 0.26, 0.22]} />
      <mesh geometry={sph} material={m.dark} position={[-0.33, 0.68, 0]} scale={[0.18, 0.07, 0.21]} />
      <mesh geometry={box} material={lace} position={[0, 0.63, 0]} rotation={[0, 0, -0.5]} scale={[0.2, 0.28, 0.28]} castShadow />
      {[0, 1, 2, 3].map((i) => <mesh key={i} geometry={box} material={lace} position={[-0.08 + i * 0.15, 0.6 - i * 0.02, 0]} rotation={[0, 0, -0.4]} scale={[0.05, 0.045, 0.34]} />)}
      {[0, 1, 2, 3].map((i) => <mesh key={'e' + i} geometry={sph} material={m.dark} position={[-0.1 + i * 0.16, 0.6 - i * 0.02, 0.15]} scale={0.03} />)}
      {brand === 'adidas' && [0, 1, 2].map((i) => <mesh key={'s' + i} geometry={box} material={m.stripeWhite} position={[-0.05 + i * 0.16, 0.38, 0.265]} rotation={[0, 0, -0.6]} scale={[0.06, 0.34, 0.02]} />)}
      {brand === 'puma' && <mesh geometry={box} material={m.stripeWhite} position={[0.1, 0.38, 0.265]} rotation={[0, 0, -1.0]} scale={[0.06, 0.5, 0.02]} />}
      {brand !== 'plain' && <mesh geometry={sph} material={m.bulb} position={[-0.42, 0.84 + Math.sin(t * 3) * 0.03, 0.05]} scale={0.05} />}
    </group>
  );
};

export const Coins: React.FC<{m: AdiMats; p: V3; n: number; t: number; cam: THREE.Vector3}> = ({m, p, n, t, cam}) => {
  const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]); const N = Math.min(n, 4);
  return (<group position={p} rotation={[0, yaw, 0]}>{Array.from({length: N}, (_, j) => { const x = (j - (N - 1) / 2) * 0.22; const y = Math.sin(t * 4.5 + j * 1.1) * 0.07 + (j % 2) * 0.06;
    return (<group key={j} position={[x, y, 0]}><mesh geometry={cyl} material={m.dark} rotation={[Math.PI / 2, 0, 0]} scale={[0.125, 0.028, 0.125]} /><mesh geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} scale={[0.108, 0.032, 0.108]} /><mesh geometry={cyl} material={m.brass} rotation={[Math.PI / 2, 0, 0]} scale={[0.058, 0.034, 0.058]} /></group>); })}</group>);
};

export const Grave: React.FC<{m: AdiMats; p: V3; who: string; year?: string; ry?: number; sc?: number}> = ({m, p, who, year = '19XX', ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.5, 0.34, 1]} />
    <mesh geometry={box} material={m.stone} position={[0, 0.52, 0]} scale={[0.66, 1.04, 0.16]} castShadow receiveShadow />
    <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.04, 0]} scale={[0.33, 0.16, 0.33]} />
    <mesh geometry={plane} material={m.grave(who, year)} position={[0, 0.54, 0.085]} scale={[0.56, 0.72, 1]} />
  </group>
);

export const Medal: React.FC<{m: AdiMats; p: V3; k?: number; ry?: number}> = ({m, p, k = 1, ry = 0}) => {
  ensureMedal(m); const u = Math.min(1, Math.max(0, k));
  return (
    <group position={p} rotation={[0, ry, 0]} scale={0.6 + u * 0.4}>
      {/* ribbon bar + four gold medals in a row (the 4 Olympic golds) */}
      <mesh geometry={box} material={m.pumaRed} position={[0, 0.52, 0]} scale={[1.5, 0.1, 0.04]} />
      <mesh geometry={box} material={m.adiBlue} position={[0, 0.52, -0.01]} scale={[0.75, 0.1, 0.05]} />
      {[-0.54, -0.18, 0.18, 0.54].map((x, i) => (
        <group key={i} position={[x, 0.2, 0]}>
          <mesh geometry={box} material={m.cream} position={[0, 0.18, 0]} scale={[0.04, 0.28, 0.02]} />
          <mesh geometry={plane} material={medalMat} scale={[0.32, 0.32, 1]} />
        </group>
      ))}
    </group>
  );
};

export const BrandBoard: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma'}> = ({m, p, ry = 0, sc = 1, brand = 'adidas'}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    {[-0.9, 0.9].map((x) => <mesh key={x} geometry={cyl} material={m.dark} position={[x, 0.9, 0]} scale={[0.06, 1.8, 0.06]} castShadow />)}
    <mesh geometry={box} material={m.dark} position={[0, 2.05, 0]} scale={[2.5, 1.35, 0.12]} castShadow />
    <mesh geometry={plane} material={m.board(brand)} position={[0, 2.05, 0.075]} scale={[2.36, 1.22, 1]} />
    <mesh geometry={plane} material={m.board(brand)} position={[0, 2.05, -0.075]} rotation={[0, Math.PI, 0]} scale={[2.36, 1.22, 1]} />
  </group>
);

export const MoneyCase: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma'}> = ({m, p, ry = 0, sc = 1, brand = 'adidas'}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={box} material={m.dark} position={[0, 0.18, 0]} scale={[0.7, 0.36, 0.28]} castShadow />
    <mesh geometry={box} material={brand === 'adidas' ? m.adiBlue : m.pumaRed} position={[0, 0.4, 0]} scale={[0.72, 0.06, 0.3]} />
    <mesh geometry={box} material={m.gold} position={[0, 0.18, 0.14]} scale={[0.16, 0.1, 0.02]} />
  </group>
);

export const Contract: React.FC<{m: AdiMats; p: V3; tear: number; ry?: number}> = ({m, p, tear, ry = 0}) => {
  const sep = Math.min(1, Math.max(0, tear)) * 0.45;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={plane} material={m.contract('full')} rotation={[-Math.PI / 2, 0, 0]} position={[-0.28 - sep, 0, 0]} scale={[0.56, 0.8, 1]} />
      <mesh geometry={plane} material={m.contract('full')} rotation={[-Math.PI / 2, 0, 0]} position={[0.28 + sep, 0, 0]} scale={[0.56, 0.8, 1]} />
    </group>
  );
};

// ---------------- backdrops + set pieces ----------------
export const SkyBackdrop: React.FC<{m: AdiMats; kind?: 'day' | 'dusk' | 'night'}> = ({m, kind = 'day'}) => (
  <mesh geometry={plane} material={kind === 'dusk' ? m.skyDusk : kind === 'night' ? m.skyNight : m.skyDay} position={[0, 7, 0.6]} scale={[80, 30, 1]} />
);
const Tree: React.FC<{m: AdiMats; p: V3; sc?: number; pine?: boolean}> = ({m, p, sc = 1, pine = false}) => (
  <group position={p} scale={sc}>
    <mesh geometry={cyl} material={m.wood} position={[0, 0.7, 0]} scale={[0.14, 1.4, 0.14]} castShadow />
    {pine ? [0, 1, 2].map((i) => <mesh key={i} geometry={cone} material={m.pine} position={[0, 1.5 + i * 0.7, 0]} scale={[0.7 - i * 0.16, 0.9 - i * 0.18, 0.7 - i * 0.16]} castShadow />)
      : [[0, 1.9, 0, 0.85], [0.3, 1.6, 0.2, 0.6], [-0.3, 1.55, -0.15, 0.55]].map(([x, y, z, r], i) => <mesh key={i} geometry={sph} material={m.leaf} position={[x, y, z]} scale={r as number} castShadow />)}
  </group>
);
const Floor: React.FC<{mat: THREE.Material; w?: number; d?: number; y?: number; z?: number}> = ({mat, w = 16, d = 16, y = 0, z = 6}) => (
  <mesh geometry={plane} material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, z]} scale={[w, d, 1]} receiveShadow />
);
const BackWall: React.FC<{mat: THREE.Material; w?: number; h?: number; z?: number; y?: number}> = ({mat, w = 16, h = 6, z = 1.6, y = 3}) => (
  <mesh geometry={box} material={mat} position={[0, y, z]} scale={[w, h, 0.3]} castShadow receiveShadow />
);

// ---- small world-building helpers (used to fill the empty sets) ----
const House: React.FC<{m: AdiMats; p: V3; w?: number; h?: number; d?: number; col?: THREE.Material; ry?: number}> = ({m, p, w = 1.5, h = 2.2, d = 1.5, col, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={col ?? m.cream} position={[0, h / 2, 0]} scale={[w, h, d]} castShadow receiveShadow />
    <mesh geometry={box} material={m.redFacade} position={[0, h + 0.16, 0]} scale={[w + 0.18, 0.34, d + 0.18]} castShadow />
    <mesh geometry={box} material={m.glass} position={[0, h * 0.62, d / 2 + 0.02]} scale={[w * 0.5, 0.42, 0.04]} />
    <mesh geometry={box} material={m.wood} position={[0, h * 0.24, d / 2 + 0.02]} scale={[w * 0.32, 0.5, 0.04]} />
  </group>
);
const LampP: React.FC<{m: AdiMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh geometry={cyl} material={m.dark} position={[0, 0.9, 0]} scale={[0.05, 1.8, 0.05]} castShadow />
    <mesh geometry={sph} material={m.bulb} position={[0, 1.85, 0]} scale={0.11} />
  </group>
);
const CarSmall: React.FC<{m: AdiMats; p: V3; ry?: number; col?: THREE.Material}> = ({m, p, ry = 0, col}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={col ?? m.redFacade} position={[0, 0.35, 0]} scale={[1.7, 0.5, 0.8]} castShadow />
    <mesh geometry={box} material={m.glass} position={[0, 0.72, 0]} scale={[0.9, 0.42, 0.7]} />
    {[-0.55, 0.55].map((x) => [-0.4, 0.4].map((z) => <mesh key={x + '' + z} geometry={cyl} material={m.dark} rotation={[0, 0, Math.PI / 2]} position={[x, 0.18, z]} scale={[0.18, 0.06, 0.18]} />))}
  </group>
);
const Boat: React.FC<{m: AdiMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={m.wood} position={[0, 0.07, 0]} scale={[1.6, 0.2, 0.6]} castShadow />
    <mesh geometry={cyl} material={m.metal} position={[0, 0.62, 0]} scale={[0.04, 1.0, 0.04]} />
    <mesh geometry={box} material={m.white} position={[0.3, 0.5, 0]} scale={[0.02, 0.5, 0.32]} />
  </group>
);
const Headstone: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={box} material={m.stone} position={[0, 0.36, 0]} scale={[0.42, 0.72, 0.12]} castShadow />
    <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.72, 0]} scale={[0.21, 0.12, 0.21]} />
    <mesh geometry={sph} material={m.leaf} position={[0.24, 0.9, 0]} scale={[0.1, 0.07, 0.1]} />
  </group>
);

// (1) 1920s shoe workshop + small showroom — origin, team
export const WorkshopSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <Floor mat={m.woodLight} w={14} d={11} y={0.01} z={6} />
    <BackWall mat={m.woodLight} w={14} h={6} z={1.5} />
    {/* warm morning window on the back wall */}
    <mesh geometry={plane} material={m.bulb} position={[-1.6, 3.4, 1.66]} scale={[2.4, 2.2, 1]} />
    <mesh geometry={box} material={m.wood} position={[-1.6, 3.4, 1.7]} scale={[2.6, 0.14, 0.1]} />
    <mesh geometry={box} material={m.wood} position={[-1.6, 3.4, 1.7]} scale={[0.14, 2.4, 0.1]} />
    {/* back-wall racks of shoe boxes + a desk lamp + the shoe being worked on */}
    <group position={[-4.6, 0, 1.9]}>
      {[1.2, 2.1, 3.0].map((y) => <mesh key={y} geometry={box} material={m.wood} position={[0, y, 0]} scale={[2.2, 0.1, 0.55]} castShadow />)}
      {[1.35, 2.25, 3.15].map((y, r) => [-0.7, 0, 0.7].map((x, i) => <mesh key={r + '' + i} geometry={box} material={[m.adiBlue, m.cream, m.pumaRed, m.white][(r + i) % 4]} position={[x, y, 0.05]} scale={[0.5, 0.34, 0.4]} castShadow />))}
    </group>
    <group position={[-3.2, 0.92, 4.9]}>
      <mesh geometry={cyl} material={m.metal} position={[0, 0.12, 0]} scale={[0.03, 0.24, 0.03]} />
      <mesh geometry={cyl} material={m.metal} position={[0.12, 0.28, 0]} rotation={[0, 0, 0.7]} scale={[0.03, 0.28, 0.03]} />
      <mesh geometry={sph} material={m.bulb} position={[0.26, 0.42, 0]} scale={0.11} />
      <mesh geometry={sph} material={m.bulb} position={[0.26, 0.42, 0]} scale={0.2} />
    </group>
    {/* workbench with tools + shoe lasts */}
    <group position={[-2.4, 0, 5.2]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.92, 0]} scale={[2.4, 0.16, 0.95]} castShadow />
      {[[-1.0, 0.45, -0.35], [1.0, 0.45, -0.35], [-1.0, 0.45, 0.35], [1.0, 0.45, 0.35]].map(([x, y, z], i) => <mesh key={i} geometry={box} material={m.wood} position={[x, y, z]} scale={[0.1, 0.9, 0.1]} />)}
      <mesh geometry={box} material={m.metal} position={[-0.5, 1.06, 0.1]} scale={[0.5, 0.08, 0.2]} />
      <mesh geometry={box} material={m.dark} position={[0.2, 1.05, 0.15]} scale={[0.24, 0.06, 0.1]} />
      <mesh geometry={sph} material={m.leather} position={[0.55, 1.06, -0.1]} scale={[0.16, 0.1, 0.1]} />
      <mesh geometry={box} material={m.cream} position={[-0.9, 1.03, -0.2]} scale={[0.3, 0.04, 0.22]} />
    </group>
    {/* shelves with finished shoes */}
    <group position={[3.4, 0, 2.0]}>
      {[1.0, 1.9, 2.8].map((y) => <mesh key={y} geometry={box} material={m.wood} position={[0, y, 0]} scale={[2.2, 0.1, 0.6]} castShadow />)}
      {[[-0.6, 1.18], [0.3, 1.18], [-0.3, 2.08], [0.6, 2.08]].map(([x, y], i) => <mesh key={i} geometry={box} material={i % 2 ? m.adiBlue : m.leatherBlack} position={[x, y, 0.1]} scale={[0.34, 0.14, 0.18]} />)}
    </group>
    {/* showroom counter (team right) */}
    <group position={[3.2, 0, 5.2]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.5, 0]} scale={[2.0, 1.0, 0.7]} castShadow />
      <mesh geometry={box} material={m.cream} position={[0, 1.04, 0]} scale={[2.1, 0.08, 0.8]} />
      <mesh geometry={plane} material={m.shopSign('DASSLER', 'SCHUHE', '#27493f', '#f6e7b4', '#f2c23a')} position={[0, 1.9, 0.32]} scale={[1.7, 0.85, 1]} />
    </group>
    {/* ceiling beams + wall clock + shoes hanging from the beams + a stool */}
    {[3.4, 4.2, 5.0, 5.8, 6.6].map((z) => <mesh key={'bm' + z} geometry={box} material={m.wood} position={[0, 4.6, z]} scale={[13, 0.16, 0.16]} />)}
    <group position={[3.0, 3.4, 1.62]}>
      <mesh geometry={cyl} material={m.wood} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.06, 0.42]} />
      <mesh geometry={box} material={m.cream} position={[0.16, 0, 0.03]} scale={[0.02, 0.3, 0.02]} />
      <mesh geometry={box} material={m.cream} position={[-0.16, 0, 0.03]} scale={[0.02, 0.3, 0.02]} />
    </group>
    {[[-1.4, 4.2, m.adiBlue], [-0.6, 4.2, m.redFacade], [0.4, 5.0, m.white], [1.2, 5.0, m.leatherBlack]].map(([x, z, c], i) => (
      <group key={'hg' + i} position={[x as number, 4.25, z as number]}><mesh geometry={cyl} material={m.wood} position={[0, 0.18, 0]} scale={[0.012, 0.36, 0.012]} /><mesh geometry={box} material={c as THREE.Material} position={[0, 0.0, 0]} scale={[0.3, 0.12, 0.16]} /></group>
    ))}
    <group position={[1.6, 0, 4.6]}>
      <mesh geometry={cyl} material={m.wood} position={[0, 0.35, 0]} scale={[0.32, 0.06, 0.32]} />
      <mesh geometry={cyl} material={m.wood} position={[0, 0.18, 0]} scale={[0.05, 0.35, 0.05]} />
    </group>
  </group>
);

// (2) 1936 Olympic stadium (day) — success
export const StadiumDaySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="day" />
    <Floor mat={m.track} w={18} d={14} y={0.02} z={6} />
    <mesh geometry={plane} material={m.check} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 8.5]} scale={[10, 0.6, 1]} />
    <mesh geometry={plane} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 2.2]} scale={[18, 4, 1]} />
    {/* crowd stands behind */}
    {[0, 1, 2].map((i) => <mesh key={i} geometry={box} material={m.crowd} position={[0, 1.0 + i * 0.9, 1.2 - i * 0.5]} scale={[18, 1.0, 1.2]} castShadow />)}
    {/* starting blocks + finish */}
    <mesh geometry={box} material={m.metal} position={[-3.4, 0.2, 6.0]} scale={[0.5, 0.18, 0.4]} />
    {/* podium */}
    <group position={[2.2, 0, 5.6]}>
      <mesh geometry={box} material={m.white} position={[0, 0.35, 0]} scale={[1.0, 0.7, 0.9]} castShadow />
      <mesh geometry={box} material={m.gold} position={[0, 0.75, 0]} scale={[1.06, 0.1, 0.95]} />
      <mesh geometry={box} material={m.cream} position={[0, 0.95, 0.42]} scale={[0.24, 0.18, 0.04]} />
      <mesh geometry={box} material={m.white} position={[1.1, 0.25, 0]} scale={[1.0, 0.5, 0.9]} />
      <mesh geometry={box} material={m.white} position={[-1.1, 0.15, 0]} scale={[1.0, 0.3, 0.9]} />
    </group>
    {/* more crowd tiers + country flags + other runners + a scoreboard */}
    {[3, 4, 5].map((i) => <mesh key={'ct' + i} geometry={box} material={m.crowd} position={[0, 1.0 + i * 0.9, 1.2 - i * 0.5]} scale={[18, 1.0, 1.2]} castShadow />)}
    {[-6.5, -3.2, 3.2, 6.5].map((x) => <mesh key={'fl' + x} geometry={box} material={x < 0 ? m.adiBlue : m.pumaRed} position={[x, 4.2, 2.6]} scale={[0.6, 0.8, 0.05]} />)}
    {[[-1.2, 6.4, 0.02], [0.4, 6.3, 0.05], [1.4, 6.5, 0.03]].map(([x, z, ry], i) => <group key={'rv' + i} position={[x, 0, z]} rotation={[0, ry, 0]}><mesh geometry={cyl} material={i % 2 ? m.adiBlue : m.pumaRed} position={[0, 0.7, 0]} scale={[0.18, 1.4, 0.18]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.18} /></group>)}
    <group position={[-4.6, 0, 2.2]}>
      <mesh geometry={box} material={m.dark} position={[0, 2.2, 0]} scale={[1.8, 1.0, 0.1]} />
      <mesh geometry={plane} material={m.cream} position={[0, 2.2, 0.07]} scale={[1.6, 0.8, 1]} />
    </group>
  </group>
);

// (3) dark meeting room / office — crack, split
export const OfficeSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <Floor mat={m.dark} w={14} d={11} y={0.01} z={6} />
    <BackWall mat={m.dark} w={14} h={5.4} z={1.4} />
    {/* two doors at opposite ends */}
    {[-4.2, 4.2].map((x) => <group key={x} position={[x, 0, 1.58]}><mesh geometry={box} material={m.wood} position={[0, 1.3, 0]} scale={[1.1, 2.6, 0.12]} /><mesh geometry={sph} material={m.brass} position={[0.4, 1.2, 0.1]} scale={0.05} /></group>)}
    {/* framed picture + cold window */}
    <mesh geometry={box} material={m.wood} position={[0, 3.4, 1.58]} scale={[1.6, 1.1, 0.1]} />
    <mesh geometry={plane} material={m.glass} position={[0, 3.4, 1.65]} scale={[1.4, 0.9, 1]} />
    {/* long meeting table */}
    <mesh geometry={box} material={m.wood} position={[0, 0.74, 5.3]} scale={[5.2, 0.14, 1.4]} castShadow receiveShadow />
    {[-2.2, 2.2].map((x) => [-0.5, 0.5].map((z) => <mesh key={x + '' + z} geometry={box} material={m.dark} position={[x, 0.37, 5.3 + z]} scale={[0.12, 0.74, 0.12]} />))}
    {/* chairs */}
    {[[-1.6, 4.3], [1.6, 4.3], [-1.6, 6.3], [1.6, 6.3]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><mesh geometry={box} material={m.dark} position={[0, 0.5, 0]} scale={[0.5, 0.9, 0.5]} /></group>)}
    {/* pendant lamp above the table so the torn contract reads */}
    <mesh geometry={cyl} material={m.dark} position={[1.6, 2.5, 5.3]} scale={[0.03, 0.6, 0.03]} />
    <mesh geometry={cone} material={m.metal} position={[1.6, 2.15, 5.3]} scale={[0.3, 0.3, 0.3]} />
    <mesh geometry={sph} material={m.bulb} position={[1.6, 2.05, 5.3]} scale={0.12} />
    {/* wall clock + bookcase + globe + papers so the office is not bare */}
    <group position={[-3.4, 3.3, 1.62]}>
      <mesh geometry={cyl} material={m.cream} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.05, 0.42]} />
      <mesh geometry={box} material={m.dark} position={[0.12, 0.06, 0.04]} scale={[0.02, 0.2, 0.02]} />
      <mesh geometry={box} material={m.dark} position={[-0.08, -0.06, 0.04]} rotation={[0, 0, Math.PI / 2]} scale={[0.02, 0.16, 0.02]} />
    </group>
    <group position={[5.6, 0, 2.0]}>
      <mesh geometry={box} material={m.wood} position={[0, 1.3, 0]} scale={[1.8, 2.6, 0.4]} castShadow />
      {[0.7, 1.4, 2.1].map((y, r) => <group key={y}><mesh geometry={box} material={m.wood} position={[0, y, 0.02]} scale={[1.7, 0.06, 0.38]} />{[0, 1, 2, 3].map((i2) => <mesh key={i2} geometry={box} material={[m.adiBlue, m.pumaRed, m.cream, m.dark][(r + i2) % 4]} position={[-0.6 + i2 * 0.4, y + 0.18, 0.02]} scale={[0.28, 0.36, 0.28]} />)}</group>)}
    </group>
    <mesh geometry={sph} material={m.metal} position={[-1.2, 0.95, 5.3]} scale={0.18} />
    <mesh geometry={sph} material={m.leaf} position={[-1.2, 0.95, 5.3]} scale={[0.16, 0.16, 0.16]} />
    {[[-0.4, 5.1, 0.2], [0.5, 5.4, -0.15], [1.0, 5.1, 0.3]].map(([x, z, ry], i) => <mesh key={'pp' + i} geometry={box} material={m.cream} rotation={[0, ry, 0]} position={[x, 0.82, z]} scale={[0.3, 0.01, 0.22]} />)}
  </group>
);

// (4) river valley: flowing water, bridge, two different factories — river, brands, end
export const RiverValleySet: React.FC<{m: AdiMats; golden?: boolean; bridge?: boolean}> = ({m, golden = false, bridge = true}) => (
  <group>
    <SkyBackdrop m={m} kind={golden ? 'dusk' : 'day'} />
    <Floor mat={m.grass} w={22} d={16} y={0.01} z={6} />
    {/* river band + banks + bridge */}
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 6.5]} scale={[2.4, 14, 1]} />
    {[-1.5, 1.5].map((x) => <mesh key={x} geometry={box} material={m.stone} position={[x, 0.09, 6.5]} scale={[0.5, 0.18, 14]} receiveShadow />)}
    {bridge && (
      <group position={[0, 0, 7.2]}>
        <mesh geometry={box} material={m.stone} position={[0, 0.34, 0]} scale={[3.4, 0.24, 1.9]} castShadow />
        <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, Math.PI / 2]} scale={[0.5, 3.4, 0.5]} position={[0, -0.05, 0]} />
        {[-1, 1].map((s) => <mesh key={s} geometry={box} material={m.stone} position={[s * 1.6, 0.62, 0]} scale={[0.12, 0.4, 1.9]} />)}
      </group>
    )}
    {/* north factory (Adidas, blue-grey) */}
    <group position={[-4.6, 0, 2.6]} rotation={[0, 0.32, 0]}>
      <mesh geometry={box} material={m.blueFacade} position={[0, 2.2, 0]} scale={[3.6, 4.4, 3.0]} castShadow receiveShadow />
      <mesh geometry={box} material={m.brick} position={[0, 0.3, 1.53]} scale={[3.6, 0.6, 0.06]} />
      {[1.0, 2.0, 3.0].map((y) => <mesh key={y} geometry={box} material={m.glass} position={[0, y, 1.52]} scale={[2.8, 0.5, 0.06]} />)}
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.55]} scale={[1.1, 1.8, 0.08]} castShadow />
      <mesh geometry={box} material={m.adiBlue} position={[0, 1.95, 1.56]} scale={[1.5, 0.24, 0.06]} />
      <mesh geometry={box} material={m.brick} position={[0, 4.0, 1.54]} scale={[3.6, 0.5, 0.06]} />
      <mesh geometry={box} material={m.adiBlue} position={[0, 4.5, 0]} scale={[3.9, 0.7, 3.2]} />
      <mesh geometry={plane} material={m.board('adidas')} position={[0, 4.5, 1.62]} scale={[3.2, 1.0, 1]} />
    </group>
    {/* south factory (Puma, cream-red) */}
    <group position={[4.6, 0, 2.6]} rotation={[0, -0.32, 0]}>
      <mesh geometry={box} material={m.cream} position={[0, 2.1, 0]} scale={[3.6, 4.2, 3.0]} castShadow receiveShadow />
      <mesh geometry={box} material={m.brick} position={[0, 0.3, 1.53]} scale={[3.6, 0.6, 0.06]} />
      <mesh geometry={box} material={m.redFacade} position={[0, 0.9, 1.54]} scale={[3.4, 1.4, 0.05]} />
      {[1.9, 2.9].map((y) => <mesh key={y} geometry={box} material={m.glass} position={[0, y, 1.52]} scale={[2.8, 0.5, 0.06]} />)}
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.56]} scale={[1.1, 1.8, 0.08]} castShadow />
      <mesh geometry={box} material={m.brick} position={[0, 3.8, 1.54]} scale={[3.6, 0.5, 0.06]} />
      <mesh geometry={box} material={m.pumaRed} position={[0, 4.3, 0]} scale={[3.9, 0.7, 3.2]} />
      <mesh geometry={plane} material={m.board('puma')} position={[0, 4.3, 1.62]} scale={[3.2, 1.0, 1]} />
    </group>
    <Tree m={m} p={[-7.4, 0, 8.4]} sc={1.1} /><Tree m={m} p={[7.4, 0, 8.4]} sc={1.2} /><Tree m={m} p={[-7.6, 0, 4.2]} sc={0.9} /><Tree m={m} p={[7.6, 0, 4.2]} sc={1.0} />
    {/* boats on the water + far-bank houses + a fence + extra greenery */}
    <Boat m={m} p={[0, 0.06, 3.6]} ry={0.25} />
    <Boat m={m} p={[0, 0.06, 10.6]} ry={-0.3} />
    <House m={m} p={[-8.6, 0, 3.0]} w={1.5} h={2.4} d={1.5} col={m.cream} />
    <House m={m} p={[-9.4, 0, 6.0]} w={1.4} h={2.0} d={1.4} col={m.blueFacade} />
    <House m={m} p={[8.6, 0, 3.0]} w={1.5} h={2.4} d={1.5} col={m.cream} />
    <House m={m} p={[9.4, 0, 6.0]} w={1.4} h={2.0} d={1.4} col={m.redFacade} />
    {[2.6, 4.2, 5.8, 9.4, 11.0].map((z) => [-1.6, 1.6].map((x) => <LampP key={'rf' + x + z} m={m} p={[x, 0, z]} />))}
  </group>
);

// (10) divide: bakery pair (blue/red) + barbershop poles + mini pitch — divide
export const DivideSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="day" />
    <Floor mat={m.grass} w={24} d={14} y={0.01} z={6} />
    {/* bakery row: blue-flag left, red-flag right, facing the street */}
    {[[-4.6, m.adiBlue, 'BAKERY', '#12335a'], [4.6, m.pumaRed, 'BÄCKEREI', '#7a1020']].map(([x, flag, label, col], i) => (
      <group key={i} position={[x as number, 0, 3.0]}>
        <mesh geometry={box} material={m.cream} position={[0, 1.8, 0]} scale={[3.2, 3.6, 2.4]} castShadow receiveShadow />
        <mesh geometry={plane} material={m.shopSign(label as string, 'ROTI · BROT', '#8a3a5a', '#fbf3e0', '#f2c23a')} position={[0, 2.35, 1.22]} scale={[2.8, 1.0, 1]} />
        <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.22]} scale={[2.2, 1.4, 0.08]} />
        {/* striped awning + a bread display window */}
        <mesh geometry={box} material={flag as THREE.Material} position={[0, 1.75, 1.35]} scale={[3.0, 0.12, 0.9]} />
        <mesh geometry={box} material={m.dark} position={[0, 1.0, 1.26]} scale={[1.9, 0.9, 0.06]} />
        <mesh geometry={box} material={m.glass} position={[0, 1.0, 1.31]} scale={[1.8, 0.8, 0.03]} />
        {[-0.4, 0.3].map((bx) => <mesh key={bx} geometry={sph} material={m.gold} position={[bx, 0.62, 1.3]} scale={[0.12, 0.07, 0.06]} />)}
        <mesh geometry={box} material={flag as THREE.Material} position={[1.2, 3.9, 0.2]} scale={[0.4, 0.5, 0.05]} />
        <mesh geometry={cyl} material={m.metal} position={[1.2, 4.5, 0.2]} scale={[0.04, 1.6, 0.04]} />
      </group>
    ))}
    {/* barbershop building behind the poles */}
    <group position={[0, 0, 2.8]}>
      <mesh geometry={box} material={m.cream} position={[0, 1.8, 0]} scale={[3.0, 3.6, 2.2]} castShadow receiveShadow />
      <mesh geometry={plane} material={m.shopSign('BARBER', 'CUKUR', '#2f6f53', '#f6efe0', '#f2c23a')} position={[0, 2.9, 1.12]} scale={[2.6, 1.0, 1]} />
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.14]} scale={[1.0, 1.8, 0.08]} />
    </group>
    {/* barbershop poles between, one blue one red */}
    {[[-0.8, m.adiBlue], [0.8, m.pumaRed]].map(([x, col], i) => (
      <group key={i} position={[x as number, 0, 4.6]}>
        <mesh geometry={cyl} material={m.white} position={[0, 0.9, 0]} scale={[0.12, 1.8, 0.12]} />
        <mesh geometry={cyl} material={col as THREE.Material} position={[0, 0.9, 0]} scale={[0.13, 1.8, 0.13]} />
        <mesh geometry={box} material={m.dark} position={[0, 1.85, 0]} scale={[0.36, 0.1, 0.1]} />
      </group>
    ))}
    {/* mini pitch behind: two teams facing off */}
    <mesh geometry={plane} material={m.grassDark} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 8.6]} scale={[14, 3.4, 1]} />
    <mesh geometry={box} material={m.white} position={[0, 0.03, 8.6]} scale={[14, 0.02, 0.06]} />
    {[-5.6, 5.6].map((gx) => <group key={gx} position={[gx, 0, 8.6]}><mesh geometry={box} material={m.white} position={[0, 0.9, 0]} scale={[0.08, 1.8, 0.08]} /><mesh geometry={box} material={m.white} position={[0.9, 0.9, 0]} scale={[0.08, 1.8, 0.08]} /><mesh geometry={box} material={m.white} position={[0.45, 1.7, 0]} scale={[1.0, 0.08, 0.08]} /></group>)}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={'b' + i} geometry={sph} material={m.adiBlue} position={[-2.6 + i * 1.2, 0.4, 9.4]} scale={0.28} />)}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={'r' + i} geometry={sph} material={m.pumaRed} position={[-2.6 + i * 1.2, 0.4, 7.8]} scale={0.28} />)}
    {/* market stalls + a few townsfolk walking so the street is alive */}
    {[[-2.4, 5.6], [2.4, 5.6]].map(([x, z], i) => (
      <group key={'st' + i} position={[x, 0, z]}>
        <mesh geometry={box} material={m.wood} position={[0, 0.5, 0]} scale={[1.2, 0.1, 0.8]} />
        <mesh geometry={box} material={i % 2 ? m.adiBlue : m.pumaRed} position={[0, 1.1, -0.3]} scale={[1.3, 0.6, 0.1]} />
        {[-0.35, 0, 0.35].map((bx) => <mesh key={bx} geometry={sph} material={m.gold} position={[bx, 0.62, 0.1]} scale={[0.1, 0.08, 0.08]} />)}
      </group>
    ))}
    {[[-6.2, 5.2, m.adiBlue], [-5.4, 6.2, m.cream], [5.6, 5.4, m.pumaRed], [6.4, 6.4, m.cream], [0, 5.8, m.dark]].map(([x, z, c], i) => (
      <group key={'ppl' + i} position={[x as number, 0, z as number]}><mesh geometry={cyl} material={c as THREE.Material} position={[0, 0.7, 0]} scale={[0.16, 1.4, 0.16]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.16} /></group>
    ))}
  </group>
);

// (6) night arena — world
export const StadiumNightSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="night" />
    <Floor mat={m.nightGround} w={18} d={14} y={0.01} z={6} />
    <mesh geometry={plane} material={m.grassDark} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 6]} scale={[16, 9, 1]} />
    {/* stands silhouettes */}
    {[0, 1].map((i) => <mesh key={i} geometry={box} material={m.dark} position={[0, 1.0 + i * 0.9, 1.6 - i * 0.4]} scale={[18, 1.0, 1.2]} />)}
    {/* four spotlight cones from above */}
    {[-3.4, 3.4].map((x) => <mesh key={'s' + x} geometry={cone} material={m.spot} position={[x, 4.2, 4.4]} rotation={[0.5, 0, 0]} scale={[1.6, 6.0, 1.6]} />)}
    {[-3.4, 3.4].map((x) => <mesh key={'l' + x} geometry={sph} material={m.bulb} position={[x, 6.4, 3.2]} scale={0.18} />)}
    {/* center spotlight circle */}
    <mesh geometry={circ} material={m.white} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 6.0]} scale={2.2} />
    {/* lit crowd tiers + flags + a few spare athletes warming up */}
    {[2, 3, 4].map((i) => <mesh key={'nc' + i} geometry={box} material={m.crowd} position={[0, 1.0 + i * 0.85, 1.4 - i * 0.4]} scale={[18, 0.9, 1.1]} />)}
    {[-6.0, -2.4, 2.4, 6.0].map((x) => <mesh key={'nf' + x} geometry={box} material={x < 0 ? m.adiBlue : m.pumaRed} position={[x, 3.8, 2.2]} scale={[0.6, 0.8, 0.05]} />)}
    {[[-3.2, 5.6, m.adiBlue], [3.2, 5.6, m.pumaRed], [-4.0, 6.4, m.white]].map(([x, z, c], i) => (
      <group key={'ath' + i} position={[x as number, 0, z as number]}><mesh geometry={cyl} material={c as THREE.Material} position={[0, 0.7, 0]} scale={[0.18, 1.4, 0.18]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.18} /></group>
    ))}
  </group>
);

// (7) dusk cemetery — grave
export const CemeterySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="dusk" />
    <Floor mat={m.grassDark} w={24} d={18} y={0.01} z={6} />
    {/* cypress row + iron fence */}
    {[-7, -4, -1, 2, 5, 8].map((x, i) => <Tree key={i} m={m} p={[x, 0, 2.4]} sc={1.5} pine />)}
    {Array.from({length: 22}, (_, i) => <mesh key={'f' + i} geometry={box} material={m.dark} position={[-8 + i * 0.8, 0.6, 2.9]} scale={[0.05, 1.2, 0.05]} />)}
    <mesh geometry={box} material={m.dark} position={[0, 1.2, 2.9]} scale={[18, 0.06, 0.06]} />
    {/* rows of headstones + flowers + a bench so the cemetery feels full */}
    {[-7.4, -5.8, -4.2, -2.6, -1.0, 0.6, 2.2, 3.8, 5.4, 7.0].map((x, i) => <Headstone key={'hs' + i} m={m} p={[x, 0, 3.6 + (i % 2) * 0.9]} ry={0.05 * ((i % 3) - 1)} sc={0.9} />)}
    {[-6.6, -3.4, -0.2, 3.0, 6.2].map((x, i) => <mesh key={'fl' + i} geometry={sph} material={m.pumaRed} position={[x, 0.5, 4.9]} scale={[0.08, 0.08, 0.08]} />)}
    <group position={[-2.4, 0, 6.4]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.45, 0]} scale={[1.8, 0.12, 0.5]} />
      <mesh geometry={box} material={m.wood} position={[-0.7, 0.22, 0]} scale={[0.12, 0.45, 0.12]} />
      <mesh geometry={box} material={m.wood} position={[0.7, 0.22, 0]} scale={[0.12, 0.45, 0.12]} />
      <mesh geometry={box} material={m.wood} position={[0, 0.75, -0.2]} scale={[1.8, 0.5, 0.12]} />
    </group>
    <Tree m={m} p={[-9.2, 0, 3.0]} sc={1.6} pine /><Tree m={m} p={[9.2, 0, 3.0]} sc={1.7} pine />
  </group>
);

// (15) modern glass-tower city — karma
export const ModernCitySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="day" />
    <Floor mat={m.stone} w={20} d={16} y={0.01} z={6} />
    {[[-3.4, 'adidas', m.adiBlue], [3.4, 'puma', m.pumaRed]].map(([x, brand, col], i) => (
      <group key={i} position={[x as number, 0, 3.0]}>
        <mesh geometry={box} material={m.glass} position={[0, 5.0, 0]} scale={[2.6, 10.0, 2.4]} castShadow />
        {[1.4, 3.0, 4.6, 6.2, 7.8].map((y) => <mesh key={y} geometry={box} material={col as THREE.Material} position={[0, y, 1.22]} scale={[2.4, 0.24, 0.04]} />)}
        <mesh geometry={box} material={col as THREE.Material} position={[0, 10.2, 0]} scale={[2.8, 0.5, 2.6]} />
        <mesh geometry={plane} material={m.board(brand as 'adidas' | 'puma')} position={[0, 8.6, 1.32]} scale={[2.2, 1.1, 1]} />
      </group>
    ))}
    {/* rising billions graph + coins between the two towers */}
    {[0.6, 1.4, 2.2, 3.0, 3.8, 4.6].map((h, i) => <mesh key={'g' + i} geometry={box} material={i === 5 ? m.gold : m.brass} position={[-1.5 + i * 0.6, h / 2, 5.8]} scale={[0.4, h, 0.4]} castShadow />)}
    {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => <mesh key={'c' + i} geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} position={[x, 1.6 + (i % 3) * 0.5, 5.4]} scale={[0.13, 0.03, 0.13]} />)}
    {/* skyline behind + street life below */}
    {[[-8.0, 3.0, 1.6, 12], [-6.2, 1.6, 1.5, 9], [6.2, 1.6, 1.5, 9], [8.0, 3.0, 1.6, 12], [-4.6, 1.4, 1.3, 7], [4.6, 1.4, 1.3, 7]].map(([x, z, w, h], i) => (
      <group key={'sk' + i} position={[x as number, 0, z as number]}><mesh geometry={box} material={i % 2 ? m.blueFacade : m.cream} position={[0, (h as number) / 2, 0]} scale={[w as number, h as number, w as number]} castShadow /><mesh geometry={box} material={m.stone} position={[0, (h as number) + 0.2, 0]} scale={[(w as number) + 0.2, 0.3, (w as number) + 0.2]} /></group>
    ))}
    <CarSmall m={m} p={[-2.6, 0, 8.6]} ry={0} col={m.adiBlue} />
    <CarSmall m={m} p={[2.6, 0, 8.6]} ry={Math.PI} col={m.pumaRed} />
    {[[-3.4, 5.2], [3.4, 5.2], [-2.8, 7.6], [2.8, 7.6]].map(([x, z], i) => (
      <group key={'pl' + i} position={[x, 0, z]}><mesh geometry={cyl} material={i % 2 ? m.adiBlue : m.pumaRed} position={[0, 0.7, 0]} scale={[0.16, 1.4, 0.16]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.16} /></group>
    ))}
  </group>
);

// (hook) bird's-eye town split by a river — aerial
export const AerialCitySet: React.FC<{m: AdiMats}> = ({m}) => {
  const cols = [m.cream, m.blueFacade, m.redFacade, m.white, m.stone];
  const houses: React.ReactElement[] = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const z = 2.6 + j * 1.9;
    const h = 1.8 + ((i + j) % 4) * 0.6;
    houses.push(<House key={'hl' + i + j} m={m} p={[-3.6 - i * 1.5, 0, z]} w={1.4} h={h} d={1.4} col={cols[(i + j) % cols.length]} ry={0.06 * (((i + j) % 3) - 1)} />);
    houses.push(<House key={'hr' + i + j} m={m} p={[3.6 + i * 1.5, 0, z]} w={1.4} h={h} d={1.4} col={cols[(i + j + 2) % cols.length]} ry={-0.06 * (((i + j) % 3) - 1)} />);
  }
  return (
    <group>
      <SkyBackdrop m={m} kind="day" />
      <mesh geometry={box} material={m.grass} position={[0, -0.1, 6]} scale={[22, 0.2, 16]} receiveShadow />
      {/* roads flanking the river */}
      {[-2.4, 2.4].map((x) => <mesh key={x} geometry={plane} material={m.stone} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 6]} scale={[1.8, 15, 1]} />)}
      {/* river splitting the town + bridge */}
      <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 6]} scale={[1.5, 15, 1]} />
      <mesh geometry={box} material={m.stone} position={[0, 0.22, 7.4]} scale={[3.2, 0.2, 1.6]} />
      {houses}
      {/* the two hero factories, tall with roof signs + chimneys */}
      <group position={[-6.2, 0, 6.0]}>
        <mesh geometry={box} material={m.adiBlue} position={[0, 1.9, 0]} scale={[2.6, 3.8, 2.6]} castShadow />
        <mesh geometry={box} material={m.blueFacade} position={[0, 4.0, 0]} scale={[2.9, 0.4, 2.9]} />
        <mesh geometry={box} material={m.stripeWhite} position={[0, 1.9, 1.31]} scale={[1.8, 0.6, 0.04]} />
        <mesh geometry={cyl} material={m.brick} position={[0.9, 4.7, -0.6]} scale={[0.16, 1.4, 0.16]} />
        <mesh geometry={sph} material={m.blob} position={[0.9, 5.6, -0.6]} scale={0.32} />
      </group>
      <group position={[6.2, 0, 6.0]}>
        <mesh geometry={box} material={m.pumaRed} position={[0, 1.9, 0]} scale={[2.6, 3.8, 2.6]} castShadow />
        <mesh geometry={box} material={m.redFacade} position={[0, 4.0, 0]} scale={[2.9, 0.4, 2.9]} />
        <mesh geometry={box} material={m.stripeWhite} position={[0, 1.9, 1.31]} scale={[1.8, 0.6, 0.04]} />
        <mesh geometry={cyl} material={m.brick} position={[-0.9, 4.7, -0.6]} scale={[0.16, 1.4, 0.16]} />
        <mesh geometry={sph} material={m.blob} position={[-0.9, 5.6, -0.6]} scale={0.32} />
      </group>
      {/* lamps, trees, cars, boats */}
      {[3.0, 5.4, 7.8, 10.2].map((z) => [-2.0, 2.0].map((x) => <LampP key={'lm' + x + z} m={m} p={[x, 0.05, z]} />))}
      {[[-10.4, 3.4], [10.4, 3.4], [-9.6, 9.0], [9.6, 9.0]].map(([x, z], i) => <Tree key={'t' + i} m={m} p={[x, 0, z]} sc={1.1} />)}
      <CarSmall m={m} p={[-2.4, 0, 4.0]} ry={0} col={m.blueFacade} />
      <CarSmall m={m} p={[-2.4, 0, 8.4]} ry={Math.PI} col={m.white} />
      <CarSmall m={m} p={[2.4, 0, 5.2]} ry={0} col={m.redFacade} />
      <CarSmall m={m} p={[2.4, 0, 9.6]} ry={Math.PI} col={m.dark} />
      <Boat m={m} p={[0, 0.06, 3.2]} ry={0.2} />
      <Boat m={m} p={[0, 0.06, 10.6]} ry={-0.3} />
      {/* tiny background people on the sidewalks */}
      {[[-2.0, 4.6, m.adiBlue], [-1.8, 7.0, m.cream], [2.0, 4.4, m.pumaRed], [1.8, 8.2, m.cream], [-2.2, 9.8, m.adiBlue], [2.2, 7.2, m.pumaRed]].map(([x, z, c], i) => (
        <group key={'pp' + i} position={[x as number, 0, z as number]}><mesh geometry={sph} material={c as THREE.Material} position={[0, 1.2, 0]} scale={0.14} /><mesh geometry={box} material={c as THREE.Material} position={[0, 0.6, 0]} scale={[0.28, 1.0, 0.24]} /></group>
      ))}
    </group>
  );
};

// (8) town centre w/ the two teams crossing the street — used by downtown beats too
export const StreetProps: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <mesh geometry={box} material={m.stone} position={[0, 0.02, 7.4]} scale={[24, 0.04, 0.5]} />
  </group>
);