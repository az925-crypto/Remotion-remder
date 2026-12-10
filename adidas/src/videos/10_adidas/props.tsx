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
const scoreTex = (l1: string, l2: string, bg = '#182230') => {
  const c = cv(512, 256), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#e5b23a'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 240);
  g.fillStyle = '#fde047'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 58px ${FONT}`; g.fillText(l1, 256, 92);
  g.fillStyle = '#fbf7ee'; g.font = `900 44px ${FONT}`; g.fillText(l2, 256, 172);
  return tex(c);
};
const chartWallTex = () => {
  const c = cv(512, 320), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#6e3b22'; g.lineWidth = 14; g.strokeRect(7, 7, 498, 306);
  g.strokeStyle = 'rgba(36,23,38,0.18)'; g.lineWidth = 2;
  for (let y = 70; y < 270; y += 40) { g.beginPath(); g.moveTo(40, y); g.lineTo(472, y); g.stroke(); }
  g.strokeStyle = '#12335a'; g.lineWidth = 8; g.beginPath(); g.moveTo(50, 240); g.lineTo(170, 190); g.lineTo(290, 125); g.lineTo(445, 78); g.stroke();
  g.strokeStyle = '#c8432a'; g.lineWidth = 7; g.beginPath(); g.moveTo(270, 130); g.lineTo(340, 175); g.lineTo(445, 225); g.stroke();
  g.fillStyle = INK; g.font = `900 28px ${FONT}`; g.textAlign = 'center'; g.fillText('DASSLER · 1948', 256, 44);
  return tex(c);
};
const windowGridTex = (night = false) => {
  const c = cv(256, 512), g = c.getContext('2d')!;
  g.fillStyle = night ? '#1b263c' : '#58789a'; g.fillRect(0, 0, 256, 512);
  for (let y = 16; y < 496; y += 36) {
    for (let x = 16; x < 240; x += 38) {
      const lit = ((x * 7 + y * 13) % 5) !== 0;
      g.fillStyle = night ? (lit ? '#f6d67a' : '#263450') : (lit ? '#cfe6f5' : '#8ab0cc');
      g.fillRect(x, y, 24, 22);
    }
  }
  return tex(c);
};

// ---------------- shared geometries ----------------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 12);
const pyr = new THREE.ConeGeometry(1, 1, 4);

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
      asphalt: lookToon({color: '#3c3e48'}), warmWall: lookToon({color: '#b88652'}), rugRed: lookToon({color: '#8f2e2b'}),
      cloud: new THREE.MeshBasicMaterial({color: '#f8fafc', transparent: true, opacity: 0.88}),
      smoke: new THREE.MeshBasicMaterial({color: '#dce2ea', transparent: true, opacity: 0.65}),
      glassTower: new THREE.MeshToonMaterial({gradientMap: ramp, map: windowGridTex(false)}),
      officeChart: new THREE.MeshToonMaterial({gradientMap: ramp, map: chartWallTex(), side: THREE.DoubleSide}),
      score1936: new THREE.MeshBasicMaterial({map: scoreTex('BERLIN 1936', '4x GOLD MEDAL', '#16283a')}),
      scoreWorld: new THREE.MeshBasicMaterial({map: scoreTex('WORLD FINAL', 'ADIDAS vs PUMA', '#141828')}),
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
const House: React.FC<{m: AdiMats; p: V3; w?: number; h?: number; d?: number; col?: THREE.Material; ry?: number}> = ({m, p, w = 1.4, h = 2.8, d = 1.4, col, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* body */}
    <mesh geometry={box} material={col ?? m.cream} position={[0, h / 2, 0]} scale={[w, h, d]} castShadow receiveShadow />
    {/* gable/hip roof (4-sided pyramid, edges aligned to the walls) */}
    <mesh geometry={pyr} material={m.redFacade} position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w * 0.84, 1.15, d * 0.84]} castShadow />
    {/* chimney */}
    <mesh geometry={box} material={m.brick} position={[w * 0.26, h + 0.75, -d * 0.18]} scale={[0.16, 0.75, 0.16]} castShadow />
    {/* front windows: two rows of two (dark frame + glass) */}
    {[0.36, 0.66].map((fy, r) => [-1, 1].map((sx) => (
      <React.Fragment key={'w' + r + sx}>
        <mesh geometry={box} material={m.dark} position={[sx * w * 0.23, h * fy, d / 2 + 0.015]} scale={[w * 0.3, h * 0.18, 0.03]} />
        <mesh geometry={box} material={m.glass} position={[sx * w * 0.23, h * fy, d / 2 + 0.035]} scale={[w * 0.24, h * 0.13, 0.02]} />
      </React.Fragment>
    )))}
    {/* door + step */}
    <mesh geometry={box} material={m.wood} position={[0, h * 0.15, d / 2 + 0.03]} scale={[w * 0.32, h * 0.3, 0.04]} />
    <mesh geometry={box} material={m.stone} position={[0, 0.05, d / 2 + 0.13]} scale={[w * 0.46, 0.1, 0.22]} />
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
const Cloud: React.FC<{m: AdiMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={sph} material={m.cloud} position={[0, 0, 0]} scale={[1.1, 0.45, 0.4]} />
    <mesh geometry={sph} material={m.cloud} position={[-0.75, -0.1, 0.05]} scale={[0.7, 0.35, 0.35]} />
    <mesh geometry={sph} material={m.cloud} position={[0.8, -0.08, 0.05]} scale={[0.75, 0.36, 0.35]} />
  </group>
);
const Bird: React.FC<{m: AdiMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={box} material={m.dark} position={[-0.12, 0.04, 0]} rotation={[0, 0, 0.42]} scale={[0.26, 0.035, 0.05]} />
    <mesh geometry={box} material={m.dark} position={[0.12, 0.04, 0]} rotation={[0, 0, -0.42]} scale={[0.26, 0.035, 0.05]} />
  </group>
);
const Bench: React.FC<{m: AdiMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={m.wood} position={[0, 0.44, 0]} scale={[1.5, 0.1, 0.46]} castShadow />
    <mesh geometry={box} material={m.wood} position={[0, 0.74, -0.19]} scale={[1.5, 0.38, 0.08]} castShadow />
    {[-0.6, 0.6].map((x) => <mesh key={x} geometry={box} material={m.dark} position={[x, 0.22, 0]} scale={[0.09, 0.44, 0.4]} />)}
  </group>
);
const CrateStack: React.FC<{m: AdiMats; p: V3; brand?: 'adidas' | 'puma'}> = ({m, p, brand = 'adidas'}) => (
  <group position={p}>
    <mesh geometry={box} material={m.woodLight} position={[0, 0.26, 0]} scale={[0.62, 0.52, 0.52]} castShadow />
    <mesh geometry={box} material={m.wood} position={[0.58, 0.22, 0.08]} scale={[0.48, 0.44, 0.48]} castShadow />
    <mesh geometry={box} material={brand === 'adidas' ? m.adiBlue : m.pumaRed} position={[0.12, 0.68, 0]} rotation={[0, 0.2, 0]} scale={[0.44, 0.34, 0.4]} castShadow />
  </group>
);
const FlowerPot: React.FC<{m: AdiMats; p: V3; col?: THREE.Material}> = ({m, p, col}) => (
  <group position={p}>
    <mesh geometry={cyl} material={m.brick} position={[0, 0.24, 0]} scale={[0.26, 0.48, 0.26]} castShadow />
    <mesh geometry={sph} material={m.leaf} position={[0, 0.56, 0]} scale={[0.32, 0.24, 0.32]} />
    {[-0.14, 0, 0.14].map((x, i) => <mesh key={i} geometry={sph} material={col ?? (i % 2 ? m.gold : m.pumaRed)} position={[x, 0.7, (i - 1) * 0.08]} scale={0.085} />)}
  </group>
);
const BuntingLine: React.FC<{m: AdiMats; y: number; z: number; span?: number}> = ({m, y, z, span = 12}) => (
  <group position={[0, y, z]}>
    <mesh geometry={box} material={m.dark} position={[0, 0, 0]} scale={[span, 0.03, 0.03]} />
    {Array.from({length: 11}, (_, i) => {
      const x = -span / 2 + (i + 0.5) * (span / 11);
      const col = i % 3 === 0 ? m.adiBlue : i % 3 === 1 ? m.gold : m.pumaRed;
      return <mesh key={i} geometry={cone} material={col} position={[x, -0.2, 0]} rotation={[Math.PI, 0, 0]} scale={[0.22, 0.34, 0.04]} />;
    })}
  </group>
);

// (1) 1920s shoe workshop + small showroom — origin, team
export const WorkshopSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <Floor mat={m.woodLight} w={18} d={16} y={0.01} z={6.8} />
    {/* warm foreground workshop rug so the lower frame feels cozy, not bare */}
    <mesh geometry={plane} material={m.rugRed} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 6.2]} scale={[5.6, 3.0, 1]} receiveShadow />
    <mesh geometry={plane} material={m.cream} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.022, 6.2]} scale={[5.9, 3.3, 1]} />
    <BackWall mat={m.warmWall} w={18} h={6.6} z={1.5} y={3.3} />
    {/* wooden wainscoting dado rail along back wall */}
    <mesh geometry={box} material={m.wood} position={[0, 0.65, 1.66]} scale={[17.8, 1.3, 0.08]} receiveShadow />
    <mesh geometry={box} material={m.woodLight} position={[0, 1.32, 1.69]} scale={[17.8, 0.1, 0.1]} />
    {/* warm morning window with curtains on the back wall */}
    <mesh geometry={plane} material={m.bulb} position={[-1.6, 3.4, 1.66]} scale={[2.4, 2.2, 1]} />
    <mesh geometry={box} material={m.wood} position={[-1.6, 3.4, 1.7]} scale={[2.6, 0.14, 0.1]} />
    <mesh geometry={box} material={m.wood} position={[-1.6, 3.4, 1.7]} scale={[0.14, 2.4, 0.1]} />
    {[-2.85, -0.35].map((x) => <mesh key={'cur' + x} geometry={box} material={m.cream} position={[x, 3.4, 1.72]} scale={[0.38, 2.45, 0.08]} />)}
    {/* vintage GEBRUDER DASSLER wall plaque + shoe blueprint poster + tool pegboard right in camera center-back */}
    <mesh geometry={plane} material={m.shopSign('GEBR. DASSLER', 'EST. 1924', '#27493f', '#f6e7b4', '#f2c23a')} position={[1.15, 3.55, 1.68]} scale={[2.3, 1.05, 1]} />
    <group position={[1.15, 2.2, 1.68]}>
      <mesh geometry={box} material={m.wood} position={[0, 0, 0]} scale={[2.1, 1.05, 0.06]} />
      <mesh geometry={plane} material={m.cream} position={[0, 0, 0.04]} scale={[1.9, 0.85, 1]} />
      {[-0.65, -0.22, 0.22, 0.65].map((x, i) => <mesh key={i} geometry={box} material={i % 2 ? m.metal : m.dark} position={[x, 0.02, 0.06]} rotation={[0, 0, i % 2 ? 0.12 : -0.1]} scale={[0.08, 0.52, 0.04]} />)}
    </group>
    {/* leather rolls + glue cans + sole stacks on back-center floor */}
    <group position={[-0.2, 0, 2.15]}>
      {[0, 0.26, 0.52].map((x, i) => <mesh key={i} geometry={cyl} material={i % 2 ? m.leather : m.wood} position={[x, 0.42, 0]} rotation={[0, 0, 0.08 * (i - 1)]} scale={[0.11, 0.84, 0.11]} castShadow />)}
      <mesh geometry={box} material={m.sole} position={[1.1, 0.14, 0.1]} scale={[0.55, 0.28, 0.36]} castShadow />
      <mesh geometry={box} material={m.sole} position={[1.1, 0.36, 0.1]} rotation={[0, 0.15, 0]} scale={[0.5, 0.18, 0.34]} castShadow />
      <mesh geometry={cyl} material={m.gold} position={[1.65, 0.16, 0.15]} scale={[0.12, 0.32, 0.12]} />
      <mesh geometry={cyl} material={m.redFacade} position={[1.92, 0.14, 0.08]} scale={[0.1, 0.28, 0.1]} />
    </group>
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
    {/* workbench with tools + shoe lasts + glue jar + leather roll */}
    <group position={[-2.4, 0, 5.2]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.92, 0]} scale={[2.4, 0.16, 0.95]} castShadow />
      {[[-1.0, 0.45, -0.35], [1.0, 0.45, -0.35], [-1.0, 0.45, 0.35], [1.0, 0.45, 0.35]].map(([x, y, z], i) => <mesh key={i} geometry={box} material={m.wood} position={[x, y, z]} scale={[0.1, 0.9, 0.1]} />)}
      <mesh geometry={box} material={m.metal} position={[-0.5, 1.06, 0.1]} scale={[0.5, 0.08, 0.2]} />
      <mesh geometry={box} material={m.dark} position={[0.2, 1.05, 0.15]} scale={[0.24, 0.06, 0.1]} />
      <mesh geometry={sph} material={m.leather} position={[0.55, 1.06, -0.1]} scale={[0.16, 0.1, 0.1]} />
      <mesh geometry={box} material={m.cream} position={[-0.9, 1.03, -0.2]} scale={[0.3, 0.04, 0.22]} />
      <mesh geometry={cyl} material={m.gold} position={[0.92, 1.12, 0.2]} scale={[0.09, 0.22, 0.09]} />
      <mesh geometry={cyl} material={m.leather} position={[-0.1, 1.08, -0.28]} rotation={[0, 0, Math.PI / 2]} scale={[0.1, 0.42, 0.1]} />
    </group>
    {/* shelves with finished shoes */}
    <group position={[3.6, 0, 2.0]}>
      {[1.0, 1.9, 2.8].map((y) => <mesh key={y} geometry={box} material={m.wood} position={[0, y, 0]} scale={[2.4, 0.1, 0.6]} castShadow />)}
      {[[-0.7, 1.18], [0.0, 1.18], [0.7, 1.18], [-0.5, 2.08], [0.4, 2.08], [-0.2, 2.98]].map(([x, y], i) => <mesh key={i} geometry={box} material={[m.adiBlue, m.leatherBlack, m.pumaRed, m.white][i % 4]} position={[x, y, 0.1]} scale={[0.36, 0.15, 0.18]} />)}
    </group>
    {/* showroom counter (team right) */}
    <group position={[3.2, 0, 5.2]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.5, 0]} scale={[2.0, 1.0, 0.7]} castShadow />
      <mesh geometry={box} material={m.cream} position={[0, 1.04, 0]} scale={[2.1, 0.08, 0.8]} />
      <mesh geometry={plane} material={m.shopSign('DASSLER', 'SCHUHE', '#27493f', '#f6e7b4', '#f2c23a')} position={[0, 1.9, 0.32]} scale={[1.7, 0.85, 1]} />
    </group>
    {/* ceiling beams + wall clock + shoes hanging from the beams + stools */}
    {[3.4, 4.2, 5.0, 5.8, 6.6].map((z) => <mesh key={'bm' + z} geometry={box} material={m.wood} position={[0, 4.6, z]} scale={[15, 0.16, 0.16]} />)}
    <group position={[3.0, 3.6, 1.64]}>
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
    <CrateStack m={m} p={[-4.4, 0, 4.4]} brand="adidas" />
  </group>
);

// (2) 1936 Olympic stadium (day) — success
export const StadiumDaySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="day" />
    <Cloud m={m} p={[-4.5, 8.2, 0.9]} sc={1.3} /><Cloud m={m} p={[3.8, 7.6, 0.9]} sc={1.1} /><Cloud m={m} p={[0.2, 8.8, 0.9]} sc={0.9} />
    <Floor mat={m.track} w={20} d={16} y={0.02} z={6} />
    <mesh geometry={plane} material={m.check} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 8.5]} scale={[12, 0.65, 1]} />
    <mesh geometry={plane} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 2.2]} scale={[20, 4.2, 1]} />
    {/* white inner track curb + lane finish tape posts */}
    <mesh geometry={box} material={m.white} position={[0, 0.06, 4.3]} scale={[20, 0.1, 0.14]} />
    {/* stadium upper colonnade + olympic bunting flags */}
    <mesh geometry={box} material={m.stone} position={[0, 6.2, -1.3]} scale={[20, 1.4, 0.6]} />
    {[-7.5, -5.0, -2.5, 0, 2.5, 5.0, 7.5].map((x) => <mesh key={'col' + x} geometry={box} material={m.cream} position={[x, 5.6, -1.0]} scale={[0.45, 2.2, 0.45]} />)}
    <BuntingLine m={m} y={5.3} z={1.8} span={16} />
    {/* crowd stands behind */}
    {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} geometry={box} material={m.crowd} position={[0, 1.0 + i * 0.88, 1.2 - i * 0.48]} scale={[20, 0.98, 1.2]} castShadow />)}
    {/* starting blocks + hurdle */}
    {[-3.6, -2.6, -1.6].map((x, i) => <mesh key={'sb' + i} geometry={box} material={m.metal} position={[x, 0.14, 6.6 + i * 0.35]} scale={[0.45, 0.16, 0.3]} />)}
    {/* vintage press photographer on tripod */}
    <group position={[-4.1, 0, 5.0]}>
      <mesh geometry={cyl} material={m.dark} position={[0, 0.6, 0]} scale={[0.04, 1.2, 0.04]} />
      <mesh geometry={box} material={m.dark} position={[0, 1.28, 0]} scale={[0.32, 0.24, 0.28]} />
      <mesh geometry={sph} material={m.bulb} position={[0.16, 1.44, 0.06]} scale={0.09} />
    </group>
    {/* podium */}
    <group position={[2.2, 0, 5.6]}>
      <mesh geometry={box} material={m.white} position={[0, 0.35, 0]} scale={[1.0, 0.7, 0.9]} castShadow />
      <mesh geometry={box} material={m.gold} position={[0, 0.75, 0]} scale={[1.06, 0.1, 0.95]} />
      <mesh geometry={box} material={m.cream} position={[0, 0.95, 0.42]} scale={[0.24, 0.18, 0.04]} />
      <mesh geometry={box} material={m.white} position={[1.1, 0.25, 0]} scale={[1.0, 0.5, 0.9]} />
      <mesh geometry={box} material={m.white} position={[-1.1, 0.15, 0]} scale={[1.0, 0.3, 0.9]} />
    </group>
    {/* tall country flagpoles + fluttering flags */}
    {[-6.5, -3.2, 0.0, 3.2, 6.5].map((x, i) => (
      <group key={'fl' + x} position={[x, 0, 2.2]}>
        <mesh geometry={cyl} material={m.metal} position={[0, 3.0, 0]} scale={[0.04, 6.0, 0.04]} />
        <mesh geometry={box} material={[m.adiBlue, m.gold, m.pumaRed][i % 3]} position={[0.35, 5.2, 0]} scale={[0.72, 0.52, 0.05]} />
      </group>
    ))}
    {/* other runners + officials */}
    {[[-1.2, 6.4, 0.02], [0.4, 6.3, 0.05], [1.4, 6.5, 0.03]].map(([x, z, ry], i) => <group key={'rv' + i} position={[x, 0, z]} rotation={[0, ry, 0]}><mesh geometry={cyl} material={i % 2 ? m.adiBlue : m.pumaRed} position={[0, 0.7, 0]} scale={[0.18, 1.4, 0.18]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.18} /></group>)}
    {/* detailed BERLIN 1936 scoreboard */}
    <group position={[-4.2, 0, 2.5]}>
      <mesh geometry={cyl} material={m.dark} position={[-0.9, 1.4, 0]} scale={[0.08, 2.8, 0.08]} />
      <mesh geometry={cyl} material={m.dark} position={[0.9, 1.4, 0]} scale={[0.08, 2.8, 0.08]} />
      <mesh geometry={box} material={m.dark} position={[0, 2.8, 0]} scale={[2.4, 1.25, 0.16]} castShadow />
      <mesh geometry={plane} material={m.score1936} position={[0, 2.8, 0.09]} scale={[2.25, 1.12, 1]} />
    </group>
  </group>
);

// (3) dark meeting room / office — crack, split
export const OfficeSet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <Floor mat={m.dark} w={16} d={14} y={0.01} z={6} />
    {/* deep crimson boardroom rug under table */}
    <mesh geometry={plane} material={m.rugRed} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 5.4]} scale={[6.8, 3.8, 1]} receiveShadow />
    <mesh geometry={plane} material={m.gold} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 5.4]} scale={[7.1, 4.1, 1]} />
    <BackWall mat={m.dark} w={16} h={6.0} z={1.4} />
    {/* wood wainscoting + pilaster panels on back wall so it never looks blank */}
    <mesh geometry={box} material={m.wood} position={[0, 0.65, 1.56]} scale={[15.8, 1.3, 0.08]} />
    {[-5.6, -2.8, 2.8, 5.6].map((x) => <mesh key={'pil' + x} geometry={box} material={m.wood} position={[x, 3.0, 1.56]} scale={[0.24, 5.8, 0.1]} />)}
    {/* two doors at opposite ends */}
    {[-4.2, 4.2].map((x) => <group key={x} position={[x, 0, 1.58]}><mesh geometry={box} material={m.wood} position={[0, 1.3, 0]} scale={[1.1, 2.6, 0.12]} /><mesh geometry={sph} material={m.brass} position={[0.4, 1.2, 0.1]} scale={0.05} /></group>)}
    {/* framed window with mullions + framed DASSLER 1948 sales chart + calendar right behind table */}
    <group position={[0, 3.55, 1.58]}>
      <mesh geometry={box} material={m.wood} position={[0, 0, 0]} scale={[1.8, 1.25, 0.1]} />
      <mesh geometry={plane} material={m.glass} position={[0, 0, 0.07]} scale={[1.6, 1.05, 1]} />
      <mesh geometry={box} material={m.wood} position={[0, 0, 0.08]} scale={[0.07, 1.1, 0.05]} />
      <mesh geometry={box} material={m.wood} position={[0, 0, 0.08]} scale={[1.65, 0.07, 0.05]} />
    </group>
    <mesh geometry={plane} material={m.officeChart} position={[-1.65, 2.25, 1.62]} scale={[1.8, 1.15, 1]} />
    <mesh geometry={plane} material={m.shopSign('1948', 'SPLIT', '#efe6d0', '#7a1020', '#6e3b22')} position={[1.65, 2.25, 1.62]} scale={[1.15, 0.9, 1]} />
    {/* long meeting table */}
    <mesh geometry={box} material={m.wood} position={[0, 0.74, 5.3]} scale={[5.2, 0.14, 1.4]} castShadow receiveShadow />
    {[-2.2, 2.2].map((x) => [-0.5, 0.5].map((z) => <mesh key={x + '' + z} geometry={box} material={m.dark} position={[x, 0.37, 5.3 + z]} scale={[0.12, 0.74, 0.12]} />))}
    {/* chairs */}
    {[[-1.6, 4.3], [0, 4.3], [1.6, 4.3], [-1.6, 6.3], [1.6, 6.3]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><mesh geometry={box} material={m.dark} position={[0, 0.5, 0]} scale={[0.5, 0.9, 0.5]} /></group>)}
    {/* twin pendant lamps above the table */}
    {[-1.5, 1.5].map((x) => (
      <group key={'pl' + x} position={[x, 0, 5.3]}>
        <mesh geometry={cyl} material={m.dark} position={[0, 2.55, 0]} scale={[0.03, 0.7, 0.03]} />
        <mesh geometry={cone} material={m.metal} position={[0, 2.15, 0]} scale={[0.3, 0.3, 0.3]} />
        <mesh geometry={sph} material={m.bulb} position={[0, 2.04, 0]} scale={0.12} />
      </group>
    ))}
    {/* wall clock + two bookcases + globe + desk lamp + folders & mugs on table */}
    <group position={[-3.3, 3.4, 1.62]}>
      <mesh geometry={cyl} material={m.cream} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.05, 0.42]} />
      <mesh geometry={box} material={m.dark} position={[0.12, 0.06, 0.04]} scale={[0.02, 0.2, 0.02]} />
      <mesh geometry={box} material={m.dark} position={[-0.08, -0.06, 0.04]} rotation={[0, 0, Math.PI / 2]} scale={[0.02, 0.16, 0.02]} />
    </group>
    {[-5.6, 5.6].map((bx) => (
      <group key={'bk' + bx} position={[bx, 0, 2.0]}>
        <mesh geometry={box} material={m.wood} position={[0, 1.3, 0]} scale={[1.8, 2.6, 0.4]} castShadow />
        {[0.7, 1.4, 2.1].map((y, r) => <group key={y}><mesh geometry={box} material={m.wood} position={[0, y, 0.02]} scale={[1.7, 0.06, 0.38]} />{[0, 1, 2, 3].map((i2) => <mesh key={i2} geometry={box} material={[m.adiBlue, m.pumaRed, m.cream, m.gold][(r + i2) % 4]} position={[-0.6 + i2 * 0.4, y + 0.18, 0.02]} scale={[0.28, 0.36, 0.28]} />)}</group>)}
      </group>
    ))}
    <mesh geometry={sph} material={m.metal} position={[-2.2, 0.95, 5.3]} scale={0.16} />
    <mesh geometry={box} material={m.adiBlue} position={[-1.6, 0.85, 5.15]} scale={[0.38, 0.08, 0.28]} />
    <mesh geometry={box} material={m.pumaRed} position={[1.65, 0.85, 5.45]} scale={[0.38, 0.08, 0.28]} />
    <mesh geometry={cyl} material={m.white} position={[1.15, 0.88, 5.15]} scale={[0.07, 0.14, 0.07]} />
    {[[-0.4, 5.1, 0.2], [0.5, 5.4, -0.15], [1.0, 5.1, 0.3]].map(([x, z, ry], i) => <mesh key={'pp' + i} geometry={box} material={m.cream} rotation={[0, ry, 0]} position={[x, 0.82, z]} scale={[0.3, 0.01, 0.22]} />)}
  </group>
);

// (4) river valley: flowing water, bridge, two different factories — river, brands, end
export const RiverValleySet: React.FC<{m: AdiMats; golden?: boolean; bridge?: boolean}> = ({m, golden = false, bridge = true}) => (
  <group>
    <SkyBackdrop m={m} kind={golden ? 'dusk' : 'day'} />
    {/* clouds + birds + rolling horizon hills + distant Bavarian town silhouette so upper sky is alive */}
    <Cloud m={m} p={[-3.2, 6.2, 0.85]} sc={1.1} /><Cloud m={m} p={[2.8, 5.8, 0.85]} sc={0.95} />
    <Bird m={m} p={[-1.4, 5.1, 1.4]} sc={0.85} /><Bird m={m} p={[-0.7, 5.4, 1.4]} sc={0.7} /><Bird m={m} p={[1.6, 4.9, 1.4]} sc={0.8} />
    {[[-5.5, 1.2, 5.2, 2.2], [0, 1.1, 6.0, 2.5], [5.5, 1.2, 5.2, 2.2]].map(([x, z, rx, ry], i) => (
      <mesh key={'hl' + i} geometry={sph} material={i === 1 ? m.grassDark : m.grass} position={[x, 0.2, z]} scale={[rx, ry, 1.2]} />
    ))}
    {/* distant town houses + church spire along the horizon */}
    {[-3.4, -2.0, -0.6, 0.8, 2.2, 3.6].map((x, i) => <House key={'hz' + i} m={m} p={[x, 0.8, 1.35]} w={1.1} h={1.3 + (i % 3) * 0.45} d={0.9} col={i % 2 ? m.cream : m.stone} />)}
    <group position={[0.0, 0.8, 1.2]}>
      <mesh geometry={box} material={m.cream} position={[0, 1.4, 0]} scale={[0.7, 2.8, 0.7]} />
      <mesh geometry={cone} material={m.redFacade} position={[0, 3.3, 0]} scale={[0.52, 1.2, 0.52]} />
    </group>
    <Floor mat={m.grass} w={26} d={18} y={0.01} z={6} />
    {/* river band + stone embankments + wooden dock bollards + bridge */}
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 6.5]} scale={[2.4, 15, 1]} />
    {[-1.5, 1.5].map((x) => <mesh key={x} geometry={box} material={m.stone} position={[x, 0.09, 6.5]} scale={[0.55, 0.2, 15]} receiveShadow />)}
    {bridge && (
      <group position={[0, 0, 7.2]}>
        <mesh geometry={box} material={m.stone} position={[0, 0.34, 0]} scale={[3.4, 0.24, 1.9]} castShadow />
        <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, Math.PI / 2]} scale={[0.5, 3.4, 0.5]} position={[0, -0.05, 0]} />
        {[-1, 1].map((s) => <mesh key={s} geometry={box} material={m.stone} position={[s * 1.6, 0.62, 0]} scale={[0.12, 0.4, 1.9]} />)}
        {/* warm bridge lanterns on all 4 corners */}
        {[-1.55, 1.55].map((lx) => [-0.85, 0.85].map((lz) => <LampP key={'bl' + lx + lz} m={m} p={[lx, 0.42, lz]} />))}
      </group>
    )}
    {/* north factory (Adidas, blue-grey) + chimney & smoke + dock crates */}
    <group position={[-4.6, 0, 2.6]} rotation={[0, 0.32, 0]}>
      <mesh geometry={box} material={m.blueFacade} position={[0, 2.2, 0]} scale={[3.6, 4.4, 3.0]} castShadow receiveShadow />
      <mesh geometry={box} material={m.brick} position={[0, 0.3, 1.53]} scale={[3.6, 0.6, 0.06]} />
      {[1.0, 2.0, 3.0].map((y) => <mesh key={y} geometry={box} material={m.glass} position={[0, y, 1.52]} scale={[2.8, 0.5, 0.06]} />)}
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.55]} scale={[1.1, 1.8, 0.08]} castShadow />
      <mesh geometry={box} material={m.adiBlue} position={[0, 1.95, 1.56]} scale={[1.5, 0.24, 0.06]} />
      <mesh geometry={box} material={m.brick} position={[0, 4.0, 1.54]} scale={[3.6, 0.5, 0.06]} />
      <mesh geometry={box} material={m.adiBlue} position={[0, 4.5, 0]} scale={[3.9, 0.7, 3.2]} />
      <mesh geometry={plane} material={m.board('adidas')} position={[0, 4.5, 1.62]} scale={[3.2, 1.0, 1]} />
      <mesh geometry={cyl} material={m.brick} position={[1.2, 5.4, -0.8]} scale={[0.24, 1.8, 0.24]} />
      <mesh geometry={sph} material={m.smoke} position={[1.35, 6.5, -0.8]} scale={0.36} />
      <mesh geometry={sph} material={m.smoke} position={[1.65, 6.95, -0.8]} scale={0.44} />
    </group>
    {/* south factory (Puma, cream-red) + chimney & smoke */}
    <group position={[4.6, 0, 2.6]} rotation={[0, -0.32, 0]}>
      <mesh geometry={box} material={m.cream} position={[0, 2.1, 0]} scale={[3.6, 4.2, 3.0]} castShadow receiveShadow />
      <mesh geometry={box} material={m.brick} position={[0, 0.3, 1.53]} scale={[3.6, 0.6, 0.06]} />
      <mesh geometry={box} material={m.redFacade} position={[0, 0.9, 1.54]} scale={[3.4, 1.4, 0.05]} />
      {[1.9, 2.9].map((y) => <mesh key={y} geometry={box} material={m.glass} position={[0, y, 1.52]} scale={[2.8, 0.5, 0.06]} />)}
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.56]} scale={[1.1, 1.8, 0.08]} castShadow />
      <mesh geometry={box} material={m.brick} position={[0, 3.8, 1.54]} scale={[3.6, 0.5, 0.06]} />
      <mesh geometry={box} material={m.pumaRed} position={[0, 4.3, 0]} scale={[3.9, 0.7, 3.2]} />
      <mesh geometry={plane} material={m.board('puma')} position={[0, 4.3, 1.62]} scale={[3.2, 1.0, 1]} />
      <mesh geometry={cyl} material={m.brick} position={[-1.2, 5.2, -0.8]} scale={[0.24, 1.8, 0.24]} />
      <mesh geometry={sph} material={m.smoke} position={[-1.35, 6.3, -0.8]} scale={0.36} />
      <mesh geometry={sph} material={m.smoke} position={[-1.65, 6.75, -0.8]} scale={0.44} />
    </group>
    {/* dockside crates (tucked safely beside factories, never blocking brands camera), small loading crane, benches, trees & cargo barges */}
    <CrateStack m={m} p={[-3.6, 0, 4.6]} brand="adidas" />
    <CrateStack m={m} p={[3.2, 0, 4.6]} brand="puma" />
    <group position={[-2.1, 0, 3.6]}>
      <mesh geometry={cyl} material={m.dark} position={[0, 1.1, 0]} scale={[0.08, 2.2, 0.08]} />
      <mesh geometry={box} material={m.gold} position={[0.45, 2.1, 0]} rotation={[0, 0, -0.25]} scale={[1.1, 0.09, 0.09]} />
    </group>
    <CarSmall m={m} p={[-5.2, 0, 6.8]} ry={0.3} col={m.adiBlue} />
    <CarSmall m={m} p={[5.2, 0, 6.8]} ry={-0.3} col={m.pumaRed} />
    <Tree m={m} p={[-7.4, 0, 8.4]} sc={1.1} /><Tree m={m} p={[7.4, 0, 8.4]} sc={1.2} /><Tree m={m} p={[-7.6, 0, 4.2]} sc={0.9} /><Tree m={m} p={[7.6, 0, 4.2]} sc={1.0} />
    <Tree m={m} p={[-2.6, 0, 2.4]} sc={0.85} pine /><Tree m={m} p={[2.6, 0, 2.4]} sc={0.9} pine />
    {/* boats & wooden cargo barge on the water */}
    <Boat m={m} p={[0, 0.06, 3.4]} ry={0.22} />
    <Boat m={m} p={[0, 0.06, 10.6]} ry={-0.25} />
    <group position={[0.1, 0.08, 5.2]} rotation={[0, 0.08, 0]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.1, 0]} scale={[0.85, 0.24, 1.5]} castShadow />
      <mesh geometry={box} material={m.adiBlue} position={[-0.15, 0.34, -0.2]} scale={[0.34, 0.28, 0.36]} />
      <mesh geometry={box} material={m.pumaRed} position={[0.16, 0.34, 0.25]} scale={[0.34, 0.28, 0.36]} />
    </group>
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
    <Cloud m={m} p={[-4.5, 6.8, 0.9]} sc={1.1} /><Cloud m={m} p={[4.2, 7.2, 0.9]} sc={1.0} />
    <Floor mat={m.grass} w={26} d={16} y={0.01} z={6} />
    {/* cobblestone street & sidewalk paving in front of shops */}
    <mesh geometry={plane} material={m.stone} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 5.4]} scale={[20, 3.2, 1]} receiveShadow />
    {/* bunting strung between bakery & barber */}
    <BuntingLine m={m} y={3.8} z={3.9} span={11} />
    {/* bakery row: blue-flag left, red-flag right, facing the street */}
    {[[-4.6, m.adiBlue, 'BAKERY', '#12335a'], [4.6, m.pumaRed, 'BÄCKEREI', '#7a1020']].map(([x, flag, label, col], i) => (
      <group key={i} position={[x as number, 0, 3.0]}>
        <mesh geometry={box} material={m.cream} position={[0, 1.8, 0]} scale={[3.2, 3.6, 2.4]} castShadow receiveShadow />
        <mesh geometry={box} material={m.brick} position={[0, 3.7, 0]} scale={[3.4, 0.25, 2.6]} />
        <mesh geometry={plane} material={m.shopSign(label as string, 'ROTI · BROT', '#8a3a5a', '#fbf3e0', '#f2c23a')} position={[0, 2.4, 1.22]} scale={[2.8, 0.95, 1]} />
        <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.22]} scale={[2.2, 1.4, 0.08]} />
        {/* striped awning with alternating white ribs */}
        <mesh geometry={box} material={flag as THREE.Material} position={[0, 1.75, 1.38]} scale={[3.05, 0.14, 0.92]} />
        {[-1.1, -0.55, 0, 0.55, 1.1].map((ax) => <mesh key={ax} geometry={box} material={m.white} position={[ax, 1.76, 1.38]} scale={[0.22, 0.15, 0.94]} />)}
        <mesh geometry={box} material={m.dark} position={[0, 1.0, 1.26]} scale={[1.9, 0.9, 0.06]} />
        <mesh geometry={box} material={m.glass} position={[0, 1.0, 1.31]} scale={[1.8, 0.8, 0.03]} />
        {[-0.5, 0, 0.5].map((bx) => <mesh key={bx} geometry={sph} material={m.gold} position={[bx, 0.65, 1.32]} scale={[0.15, 0.09, 0.08]} />)}
        {/* sidewalk bread basket + chalk menu board + flower pots */}
        <group position={[-1.25, 0, 1.55]}>
          <mesh geometry={box} material={m.woodLight} position={[0, 0.32, 0]} scale={[0.56, 0.64, 0.44]} castShadow />
          {[-0.12, 0.12].map((lx) => <mesh key={lx} geometry={sph} material={m.gold} position={[lx, 0.7, 0]} scale={[0.14, 0.1, 0.12]} />)}
        </group>
        <FlowerPot m={m} p={[1.3, 0, 1.55]} col={flag as THREE.Material} />
        <mesh geometry={box} material={flag as THREE.Material} position={[1.2, 4.1, 0.2]} scale={[0.48, 0.55, 0.05]} />
        <mesh geometry={cyl} material={m.metal} position={[1.2, 4.6, 0.2]} scale={[0.04, 1.6, 0.04]} />
      </group>
    ))}
    {/* barbershop building behind the poles */}
    <group position={[0, 0, 2.8]}>
      <mesh geometry={box} material={m.cream} position={[0, 1.8, 0]} scale={[3.0, 3.6, 2.2]} castShadow receiveShadow />
      <mesh geometry={box} material={m.wood} position={[0, 3.7, 0]} scale={[3.2, 0.24, 2.4]} />
      <mesh geometry={plane} material={m.shopSign('BARBER', 'CUKUR', '#2f6f53', '#f6efe0', '#f2c23a')} position={[0, 2.9, 1.12]} scale={[2.6, 1.0, 1]} />
      <mesh geometry={box} material={m.wood} position={[0, 0.9, 1.14]} scale={[1.0, 1.8, 0.08]} />
      <FlowerPot m={m} p={[-1.1, 0, 1.4]} col={m.adiBlue} />
      <FlowerPot m={m} p={[1.1, 0, 1.4]} col={m.pumaRed} />
    </group>
    {/* striped barbershop poles between, one blue one red */}
    {[[-0.85, m.adiBlue], [0.85, m.pumaRed]].map(([x, col], i) => (
      <group key={i} position={[x as number, 0, 4.5]}>
        <mesh geometry={cyl} material={m.white} position={[0, 0.9, 0]} scale={[0.12, 1.8, 0.12]} />
        {[0.3, 0.7, 1.1, 1.5].map((sy) => <mesh key={sy} geometry={cyl} material={col as THREE.Material} position={[0, sy, 0]} rotation={[0, 0, 0.32]} scale={[0.135, 0.18, 0.135]} />)}
        <mesh geometry={sph} material={m.gold} position={[0, 1.86, 0]} scale={0.14} />
      </group>
    ))}
    {/* trees & lamps flanking the street */}
    <Tree m={m} p={[-7.6, 0, 3.8]} sc={1.1} /><Tree m={m} p={[7.6, 0, 3.8]} sc={1.1} />
    <LampP m={m} p={[-2.6, 0, 4.3]} /><LampP m={m} p={[2.6, 0, 4.3]} />
    {/* mini pitch behind: two teams facing off */}
    <mesh geometry={plane} material={m.grassDark} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 8.6]} scale={[14, 3.4, 1]} />
    <mesh geometry={box} material={m.white} position={[0, 0.03, 8.6]} scale={[14, 0.02, 0.06]} />
    {[-5.6, 5.6].map((gx) => <group key={gx} position={[gx, 0, 8.6]}><mesh geometry={box} material={m.white} position={[0, 0.9, 0]} scale={[0.08, 1.8, 0.08]} /><mesh geometry={box} material={m.white} position={[0.9, 0.9, 0]} scale={[0.08, 1.8, 0.08]} /><mesh geometry={box} material={m.white} position={[0.45, 1.7, 0]} scale={[1.0, 0.08, 0.08]} /></group>)}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={'b' + i} geometry={sph} material={m.adiBlue} position={[-2.6 + i * 1.2, 0.4, 9.4]} scale={0.28} />)}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={'r' + i} geometry={sph} material={m.pumaRed} position={[-2.6 + i * 1.2, 0.4, 7.8]} scale={0.28} />)}
    {/* market stalls + benches + townsfolk walking so the street is alive */}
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
    <Floor mat={m.nightGround} w={22} d={16} y={0.01} z={6} />
    <mesh geometry={plane} material={m.grassDark} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 6]} scale={[18, 10, 1]} />
    {/* crisp white pitch lines + center line */}
    <mesh geometry={box} material={m.white} position={[0, 0.03, 6.0]} scale={[16, 0.02, 0.08]} />
    <mesh geometry={box} material={m.white} position={[0, 0.03, 4.0]} scale={[16, 0.02, 0.08]} />
    <mesh geometry={box} material={m.white} position={[0, 0.03, 8.2]} scale={[16, 0.02, 0.08]} />
    {/* stadium rim + glowing advertising boards */}
    <mesh geometry={box} material={m.dark} position={[0, 0.65, 2.5]} scale={[18, 0.9, 0.25]} />
    <mesh geometry={plane} material={m.board('adidas')} position={[-3.2, 0.65, 2.65]} scale={[2.6, 0.72, 1]} />
    <mesh geometry={plane} material={m.board('puma')} position={[3.2, 0.65, 2.65]} scale={[2.6, 0.72, 1]} />
    {/* glowing night scoreboard right in the upper center */}
    <group position={[0, 4.9, 0.8]}>
      <mesh geometry={box} material={m.dark} position={[0, 0, 0]} scale={[4.2, 1.6, 0.22]} />
      <mesh geometry={plane} material={m.scoreWorld} position={[0, 0, 0.13]} scale={[3.95, 1.4, 1]} />
    </group>
    {/* towering floodlight pylons + light banks + four spotlight cones */}
    {[-5.2, 5.2].map((x) => (
      <group key={'tw' + x} position={[x, 0, 1.5]}>
        <mesh geometry={cyl} material={m.metal} position={[0, 3.6, 0]} scale={[0.14, 7.2, 0.14]} />
        <mesh geometry={box} material={m.dark} position={[0, 7.2, 0.15]} scale={[1.6, 0.9, 0.25]} />
        {[-0.45, 0, 0.45].map((bx) => [-0.2, 0.2].map((by) => <mesh key={bx + '' + by} geometry={sph} material={m.bulb} position={[bx, 7.2 + by, 0.3]} scale={0.14} />))}
      </group>
    ))}
    {[-3.4, 0, 3.4].map((x) => <mesh key={'s' + x} geometry={cone} material={m.spot} position={[x, 4.2, 4.4]} rotation={[0.5, 0, 0]} scale={[1.6, 6.2, 1.6]} />)}
    {[-3.4, 3.4].map((x) => <mesh key={'l' + x} geometry={sph} material={m.bulb} position={[x, 6.4, 3.2]} scale={0.18} />)}
    {/* center spotlight circle */}
    <mesh geometry={circ} material={m.white} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 6.0]} scale={2.2} />
    {/* stands silhouettes + lit crowd tiers + flags + TV camera + spare athletes */}
    {[0, 1].map((i) => <mesh key={i} geometry={box} material={m.dark} position={[0, 1.0 + i * 0.9, 1.6 - i * 0.4]} scale={[18, 1.0, 1.2]} />)}
    {[2, 3, 4].map((i) => <mesh key={'nc' + i} geometry={box} material={m.crowd} position={[0, 1.0 + i * 0.85, 1.4 - i * 0.4]} scale={[18, 0.9, 1.1]} />)}
    {[-6.0, -2.4, 2.4, 6.0].map((x) => <mesh key={'nf' + x} geometry={box} material={x < 0 ? m.adiBlue : m.pumaRed} position={[x, 3.8, 2.2]} scale={[0.6, 0.8, 0.05]} />)}
    {/* broadcast TV camera on left touchline */}
    <group position={[-4.4, 0, 5.2]}>
      <mesh geometry={cyl} material={m.dark} position={[0, 0.65, 0]} scale={[0.05, 1.3, 0.05]} />
      <mesh geometry={box} material={m.dark} position={[0, 1.38, 0]} scale={[0.45, 0.28, 0.3]} />
      <mesh geometry={cyl} material={m.metal} rotation={[0, 0, Math.PI / 2]} position={[0.3, 1.38, 0]} scale={[0.08, 0.22, 0.08]} />
    </group>
    {[[-3.2, 5.6, m.adiBlue], [3.2, 5.6, m.pumaRed], [-4.0, 6.4, m.white]].map(([x, z, c], i) => (
      <group key={'ath' + i} position={[x as number, 0, z as number]}><mesh geometry={cyl} material={c as THREE.Material} position={[0, 0.7, 0]} scale={[0.18, 1.4, 0.18]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.18} /></group>
    ))}
  </group>
);

// (7) dusk cemetery — grave
export const CemeterySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="dusk" />
    <Cloud m={m} p={[-4.0, 6.8, 0.9]} sc={1.1} /><Cloud m={m} p={[3.8, 7.2, 0.9]} sc={1.0} />
    <Bird m={m} p={[-1.8, 5.6, 1.4]} sc={0.85} /><Bird m={m} p={[-0.9, 5.9, 1.4]} sc={0.7} /><Bird m={m} p={[2.2, 5.4, 1.4]} sc={0.8} />
    <Floor mat={m.grassDark} w={26} d={18} y={0.01} z={6} />
    {/* cobblestone gravel path leading toward the iron gate */}
    <mesh geometry={plane} material={m.stone} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 6.2]} scale={[2.2, 10, 1]} receiveShadow />
    <mesh geometry={plane} material={m.stone} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 6.4]} scale={[14, 1.1, 1]} receiveShadow />
    {/* stone cemetery wall + Gothic iron arch gate in center background + distant chapel spire */}
    <mesh geometry={box} material={m.stone} position={[-5.4, 0.55, 2.9]} scale={[7.2, 1.1, 0.3]} castShadow />
    <mesh geometry={box} material={m.stone} position={[5.4, 0.55, 2.9]} scale={[7.2, 1.1, 0.3]} castShadow />
    {[-1.7, 1.7].map((px) => (
      <group key={'gp' + px} position={[px, 0, 2.9]}>
        <mesh geometry={box} material={m.stone} position={[0, 1.25, 0]} scale={[0.5, 2.5, 0.5]} castShadow />
        <mesh geometry={sph} material={m.bulb} position={[0, 2.65, 0]} scale={0.14} />
      </group>
    ))}
    <mesh geometry={box} material={m.dark} position={[0, 2.45, 2.9]} scale={[3.4, 0.1, 0.1]} />
    {/* distant dusk chapel silhouette */}
    <group position={[0, 0, 1.4]}>
      <mesh geometry={box} material={m.dark} position={[0, 1.4, 0]} scale={[2.6, 2.8, 1.4]} />
      <mesh geometry={cone} material={m.dark} position={[0, 3.6, 0]} scale={[1.1, 2.0, 1.1]} />
      <mesh geometry={plane} material={m.bulb} position={[0, 1.5, 0.72]} scale={[0.45, 0.8, 1]} />
    </group>
    {/* cypress row + iron fence */}
    {[-7.5, -5.2, -3.2, 3.2, 5.2, 7.5].map((x, i) => <Tree key={i} m={m} p={[x, 0, 2.3]} sc={1.55 + (i % 2) * 0.2} pine />)}
    {Array.from({length: 22}, (_, i) => <mesh key={'f' + i} geometry={box} material={m.dark} position={[-8 + i * 0.8, 0.8, 2.9]} scale={[0.05, 1.5, 0.05]} />)}
    <mesh geometry={box} material={m.dark} position={[0, 1.5, 2.9]} scale={[18, 0.06, 0.06]} />
    {/* dense rows of headstones + stone crosses + floral wreaths + warm dusk lanterns */}
    {[-7.4, -6.2, -4.4, -3.1, -1.8, 1.8, 3.1, 4.4, 6.2, 7.4].map((x, i) => <Headstone key={'hs' + i} m={m} p={[x, 0, 3.6 + (i % 2) * 0.9]} ry={0.05 * ((i % 3) - 1)} sc={0.95} />)}
    {[-5.6, -2.4, 2.4, 5.6].map((x, i) => (
      <group key={'cr' + i} position={[x, 0, 4.3]}>
        <mesh geometry={box} material={m.stone} position={[0, 0.65, 0]} scale={[0.14, 1.3, 0.12]} />
        <mesh geometry={box} material={m.stone} position={[0, 0.95, 0]} scale={[0.55, 0.14, 0.12]} />
      </group>
    ))}
    {/* floral wreaths near Adi & Rudolf graves */}
    {[[-5.0, 5.95, m.pumaRed], [5.0, 5.95, m.adiBlue], [-3.8, 4.8, m.gold], [3.8, 4.8, m.gold]].map(([x, z, c], i) => (
      <group key={'wr' + i} position={[x as number, 0.08, z as number]}>
        <mesh geometry={cyl} material={m.leaf} position={[0, 0, 0]} scale={[0.26, 0.08, 0.26]} />
        <mesh geometry={sph} material={c as THREE.Material} position={[0.12, 0.08, 0.06]} scale={0.08} />
        <mesh geometry={sph} material={m.white} position={[-0.1, 0.08, -0.05]} scale={0.075} />
      </group>
    ))}
    <LampP m={m} p={[-3.4, 0, 5.8]} /><LampP m={m} p={[3.4, 0, 5.8]} />
    <Bench m={m} p={[-2.2, 0, 6.8]} ry={0.1} />
    <Tree m={m} p={[-9.2, 0, 3.0]} sc={1.6} pine /><Tree m={m} p={[9.2, 0, 3.0]} sc={1.7} pine />
  </group>
);

// (15) modern glass-tower city — karma
export const ModernCitySet: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <SkyBackdrop m={m} kind="day" />
    <Cloud m={m} p={[-3.6, 9.6, 0.9]} sc={1.3} /><Cloud m={m} p={[3.4, 10.2, 0.9]} sc={1.1} />
    <Floor mat={m.stone} w={24} d={18} y={0.01} z={6} />
    {/* modern street asphalt + crosswalk in foreground */}
    <mesh geometry={plane} material={m.asphalt} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 8.6]} scale={[24, 3.2, 1]} />
    {[-1.5, -0.5, 0.5, 1.5].map((x) => <mesh key={'cw' + x} geometry={plane} material={m.white} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.032, 8.6]} scale={[0.45, 2.2, 1]} />)}
    {/* dense glass-tower skyline right behind the bar chart so sky isn't bare */}
    {[[-1.8, 1.4, 1.6, 11.5], [0.0, 1.2, 1.8, 13.0], [1.8, 1.4, 1.6, 11.0], [-5.2, 1.6, 1.7, 9.5], [5.2, 1.6, 1.7, 9.5], [-7.8, 2.6, 1.8, 12.0], [7.8, 2.6, 1.8, 12.0]].map(([x, z, w, h], i) => (
      <group key={'sk' + i} position={[x as number, 0, z as number]}>
        <mesh geometry={box} material={i % 2 ? m.glassTower : m.blueFacade} position={[0, (h as number) / 2, 0]} scale={[w as number, h as number, w as number]} castShadow />
        <mesh geometry={box} material={m.stone} position={[0, (h as number) + 0.18, 0]} scale={[(w as number) + 0.18, 0.3, (w as number) + 0.18]} />
        {i === 1 && <mesh geometry={cyl} material={m.metal} position={[0, (h as number) + 1.4, 0]} scale={[0.06, 2.4, 0.06]} />}
      </group>
    ))}
    {/* hero Adidas & Puma glass headquarters towers + illuminated billboards */}
    {[[-3.4, 'adidas', m.adiBlue], [3.4, 'puma', m.pumaRed]].map(([x, brand, col], i) => (
      <group key={i} position={[x as number, 0, 3.0]}>
        <mesh geometry={box} material={m.glassTower} position={[0, 5.0, 0]} scale={[2.6, 10.0, 2.4]} castShadow />
        {[1.4, 3.0, 4.6, 6.2, 7.8].map((y) => <mesh key={y} geometry={box} material={col as THREE.Material} position={[0, y, 1.22]} scale={[2.45, 0.24, 0.05]} />)}
        <mesh geometry={box} material={col as THREE.Material} position={[0, 10.2, 0]} scale={[2.8, 0.5, 2.6]} />
        <mesh geometry={plane} material={m.board(brand as 'adidas' | 'puma')} position={[0, 8.6, 1.32]} scale={[2.3, 1.15, 1]} />
        {/* ground-floor flagship sneaker showcase window */}
        <mesh geometry={box} material={m.bulb} position={[0, 0.85, 1.23]} scale={[2.1, 1.1, 0.04]} />
        <mesh geometry={plane} material={m.board(brand as 'adidas' | 'puma')} position={[0, 2.0, 1.26]} scale={[1.8, 0.65, 1]} />
      </group>
    ))}
    {/* rising billions graph + glowing coins between the two towers */}
    {[0.6, 1.4, 2.2, 3.0, 3.8, 4.6].map((h, i) => <mesh key={'g' + i} geometry={box} material={i === 5 ? m.gold : m.brass} position={[-1.5 + i * 0.6, h / 2, 5.8]} scale={[0.4, h, 0.4]} castShadow />)}
    {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => <mesh key={'c' + i} geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} position={[x, 1.6 + (i % 3) * 0.5, 5.4]} scale={[0.13, 0.03, 0.13]} />)}
    {/* street planters, lamps, cars & pedestrians */}
    <FlowerPot m={m} p={[-4.6, 0, 6.6]} col={m.adiBlue} /><FlowerPot m={m} p={[4.6, 0, 6.6]} col={m.pumaRed} />
    <LampP m={m} p={[-3.2, 0, 7.0]} /><LampP m={m} p={[3.2, 0, 7.0]} />
    <CarSmall m={m} p={[-2.6, 0, 8.4]} ry={0} col={m.adiBlue} />
    <CarSmall m={m} p={[2.6, 0, 8.8]} ry={Math.PI} col={m.pumaRed} />
    <CarSmall m={m} p={[-6.0, 0, 8.8]} ry={Math.PI} col={m.white} />
    {[[-3.4, 5.2], [3.4, 5.2], [-2.8, 7.2], [2.8, 7.2]].map(([x, z], i) => (
      <group key={'pl' + i} position={[x, 0, z]}><mesh geometry={cyl} material={i % 2 ? m.adiBlue : m.pumaRed} position={[0, 0.7, 0]} scale={[0.16, 1.4, 0.16]} /><mesh geometry={sph} material={m.cream} position={[0, 1.5, 0]} scale={0.16} /></group>
    ))}
  </group>
);

// (hook) bird's-eye town split by a river — aerial (packed inside x∈[-3.4,3.4], z∈[1.0,11.8] for 9:16 portrait!)
export const AerialCitySet: React.FC<{m: AdiMats}> = ({m}) => {
  const cols = [m.cream, m.blueFacade, m.redFacade, m.white, m.stone];
  const houses: React.ReactElement[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const z = 1.9 + j * 2.7;
    const h = 2.0 + ((i + j) % 4) * 0.6;
    houses.push(<House key={'hl' + i + j} m={m} p={[-7.2 - i * 1.8, 0, z]} w={1.5} h={h} d={1.5} col={cols[(i + j) % cols.length]} ry={0.06 * (((i + j) % 3) - 1)} />);
    houses.push(<House key={'hr' + i + j} m={m} p={[7.2 + i * 1.8, 0, z]} w={1.5} h={h} d={1.5} col={cols[(i + j + 2) % cols.length]} ry={-0.06 * (((i + j) % 3) - 1)} />);
  }
  return (
    <group>
      <SkyBackdrop m={m} kind="day" />
      <Cloud m={m} p={[-3.0, 8.0, 0.9]} sc={1.0} /><Cloud m={m} p={[3.2, 7.6, 0.9]} sc={0.9} />
      <Bird m={m} p={[-1.4, 6.0, 2.2]} sc={0.75} /><Bird m={m} p={[1.5, 6.3, 2.4]} sc={0.65} />
      {/* green valley + subtle rolling hills at upper horizon (symmetric) */}
      <mesh geometry={box} material={m.grass} position={[0, -0.1, 6.2]} scale={[30, 0.2, 20]} receiveShadow />
      {[-4.0, 0, 4.0].map((x, i) => <mesh key={'ahill' + i} geometry={sph} material={i === 1 ? m.grassDark : m.grass} position={[x, 0.1, 0.9]} scale={[4.0, 1.5, 1.0]} />)}
      {/* village roofline + church spire across the upper horizon */}
      {[-3.6, -2.2, -0.8, 0.8, 2.2, 3.6].map((x, i) => <House key={'ahz' + i} m={m} p={[x, 0, 1.35]} w={1.15} h={1.7 + (i % 3) * 0.55} d={1.05} col={cols[i % cols.length]} />)}
      <group position={[0, 0, 1.25]}>
        <mesh geometry={box} material={m.cream} position={[0, 1.4, 0]} scale={[0.7, 2.8, 0.7]} />
        <mesh geometry={cone} material={m.redFacade} position={[0, 3.25, 0]} scale={[0.5, 1.1, 0.5]} />
      </group>
      {/* symmetric cobbled promenades (sidewalk) + asphalt roads with dashed lane markings */}
      {[-2.0, 2.0].map((x) => <mesh key={'pr' + x} geometry={plane} material={m.stone} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.025, 6.2]} scale={[1.15, 16.5, 1]} />)}
      {[-3.6, 3.6].map((x) => (
        <group key={'rd' + x}>
          <mesh geometry={plane} material={m.asphalt} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 6.2]} scale={[1.25, 16.5, 1]} />
          {[1.8, 3.0, 4.2, 5.4, 6.6, 7.8, 9.0, 10.2, 11.4].map((dz) => <mesh key={dz} geometry={plane} material={m.white} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.04, dz]} scale={[0.08, 0.52, 1]} />)}
        </group>
      ))}
      {/* central canal splitting the town + stone embankments (aligned along z) */}
      <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 6.2]} scale={[1.7, 17, 1]} />
      {[-1.0, 1.0].map((x) => <mesh key={'bk' + x} geometry={box} material={m.stone} position={[x, 0.09, 6.2]} scale={[0.34, 0.18, 17]} />)}
      {/* wooden mooring piers — aligned parallel to the canal, hugging the banks */}
      {[-0.62, 0.62].map((x, i) => [-2.0, 1.0].map((off, j) => <mesh key={'pier' + i + j} geometry={box} material={m.wood} position={[x, 0.12, 6.2 + off + j * 3.0]} scale={[0.34, 0.1, 1.1]} />))}
      {/* z-far orange bridge crossing the canal (kept high/far so the canal reads clean to the bottom) */}
      <group position={[0, 0, 4.0]}>
        <mesh geometry={box} material={m.stone} position={[0, 0.22, 0]} scale={[4.2, 0.24, 1.5]} castShadow />
        {[-0.66, 0.66].map((bz) => <mesh key={bz} geometry={box} material={m.stone} position={[0, 0.44, bz]} scale={[4.2, 0.22, 0.12]} />)}
        {[-1.9, 1.9].map((lx) => <LampP key={'abl' + lx} m={m} p={[lx, 0.36, 0.66]} />)}
      </group>
      {/* second orange bridge further away (upper corner of the canal) */}
      <group position={[0, 0, 1.9]}>
        <mesh geometry={box} material={m.wood} position={[0, 0.2, 0]} scale={[3.4, 0.22, 1.2]} castShadow />
        {[-1.55, 1.55].map((lx) => <LampP key={'abl2' + lx} m={m} p={[lx, 0.32, 0.55]} />)}
      </group>
      {houses}
      {/* hero ADIDAS (left) & PUMA (right) factories flanking the canal, symmetric, with roof/facade signs + chimneys */}
      <group position={[-5.6, 0, 2.4]}>
        <mesh geometry={box} material={m.adiBlue} position={[0, 1.45, 0]} scale={[2.1, 2.9, 2.3]} castShadow />
        <mesh geometry={box} material={m.blueFacade} position={[0, 3.05, 0]} scale={[2.3, 0.28, 2.5]} />
        {[1.0, 1.9].map((y) => <mesh key={y} geometry={box} material={m.bulb} position={[0, y, 1.18]} scale={[1.6, 0.34, 0.04]} />)}
        <mesh geometry={plane} material={m.board('adidas')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 3.22, 0]} scale={[2.05, 1.15, 1]} />
        <mesh geometry={plane} material={m.board('adidas')} position={[0.45, 2.45, 1.2]} rotation={[0, 0.35, 0]} scale={[1.85, 0.9, 1]} />
        <mesh geometry={cyl} material={m.brick} position={[0.65, 3.8, -0.55]} scale={[0.16, 1.4, 0.16]} />
        <mesh geometry={sph} material={m.smoke} position={[0.78, 4.65, -0.55]} scale={0.3} />
        <mesh geometry={sph} material={m.smoke} position={[1.02, 5.05, -0.55]} scale={0.38} />
        <mesh geometry={sph} material={m.smoke} position={[1.3, 5.45, -0.55]} scale={0.44} />
      </group>
      <group position={[5.6, 0, 2.4]}>
        <mesh geometry={box} material={m.pumaRed} position={[0, 1.45, 0]} scale={[2.1, 2.9, 2.3]} castShadow />
        <mesh geometry={box} material={m.redFacade} position={[0, 3.05, 0]} scale={[2.3, 0.28, 2.5]} />
        {[1.0, 1.9].map((y) => <mesh key={y} geometry={box} material={m.bulb} position={[0, y, 1.18]} scale={[1.6, 0.34, 0.04]} />)}
        <mesh geometry={plane} material={m.board('puma')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 3.22, 0]} scale={[2.05, 1.15, 1]} />
        <mesh geometry={plane} material={m.board('puma')} position={[-0.45, 2.45, 1.2]} rotation={[0, -0.35, 0]} scale={[1.85, 0.9, 1]} />
        <mesh geometry={cyl} material={m.brick} position={[-0.65, 3.8, -0.55]} scale={[0.16, 1.4, 0.16]} />
        <mesh geometry={sph} material={m.smoke} position={[-0.78, 4.65, -0.55]} scale={0.3} />
        <mesh geometry={sph} material={m.smoke} position={[-1.02, 5.05, -0.55]} scale={0.38} />
        <mesh geometry={sph} material={m.smoke} position={[-1.3, 5.45, -0.55]} scale={0.44} />
      </group>
      {/* foreground riverfront townhouses & shops (symmetric, beyond the sidewalks) */}
      <House m={m} p={[-6.6, 0, 9.4]} w={1.35} h={2.2} d={1.35} col={m.cream} />
      <House m={m} p={[6.6, 0, 9.4]} w={1.35} h={2.2} d={1.35} col={m.cream} />
      <House m={m} p={[-6.6, 0, 11.4]} w={1.35} h={2.5} d={1.35} col={m.blueFacade} />
      <House m={m} p={[6.6, 0, 11.4]} w={1.35} h={2.5} d={1.35} col={m.redFacade} />
      {/* riverside market stalls + crates on the sidewalks, symmetric & clear of the canal centre */}
      {[[-2.9, 4.6, m.adiBlue], [2.9, 4.6, m.pumaRed], [-2.9, 8.8, m.adiBlue], [2.9, 8.8, m.pumaRed], [-2.9, 11.4, m.gold], [2.9, 11.4, m.gold]].map(([x, z, c], i) => (
        <group key={'mk' + i} position={[x as number, 0, z as number]}>
          <mesh geometry={box} material={m.wood} position={[0, 0.36, 0]} scale={[0.68, 0.48, 0.85]} />
          <mesh geometry={box} material={c as THREE.Material} position={[0, 0.76, 0]} scale={[0.82, 0.12, 1.0]} />
        </group>
      ))}
      <CrateStack m={m} p={[-3.3, 0, 5.6]} brand="adidas" />
      <CrateStack m={m} p={[3.3, 0, 5.6]} brand="puma" />
      {/* lamps, trees, cars all mirrored along the sidewalks/roads */}
      {[3.0, 5.2, 7.4, 9.6, 11.8].map((z) => [-2.9, 2.9].map((x) => <LampP key={'lm' + x + z} m={m} p={[x, 0.05, z]} />))}
      {[[-4.4, 3.2], [4.4, 3.2], [-4.4, 6.6], [4.4, 6.6], [-4.4, 10.0], [4.4, 10.0], [-4.4, 12.6], [4.4, 12.6]].map(([x, z], i) => <Tree key={'t' + i} m={m} p={[x, 0, z]} sc={0.9} />)}
      <CarSmall m={m} p={[-3.6, 0, 3.6]} ry={0} col={m.adiBlue} />
      <CarSmall m={m} p={[-3.6, 0, 8.8]} ry={Math.PI} col={m.white} />
      <CarSmall m={m} p={[3.6, 0, 5.2]} ry={0} col={m.pumaRed} />
      <CarSmall m={m} p={[3.6, 0, 10.4]} ry={Math.PI} col={m.dark} />
      {/* boats aligned parallel to the canal, offset off the centre-line (never between the two brothers) */}
      <Boat m={m} p={[-0.34, 0.06, 2.6]} ry={0} />
      <Boat m={m} p={[0.36, 0.06, 5.4]} ry={0} />
      <Boat m={m} p={[-0.32, 0.06, 10.6]} ry={0} />
      {/* bustling pedestrians on both sidewalks */}
      {[[-2.9, 4.2, m.adiBlue], [-2.9, 6.6, m.cream], [2.9, 4.0, m.pumaRed], [2.9, 7.2, m.cream], [-2.9, 9.4, m.adiBlue], [2.9, 9.4, m.pumaRed], [-2.9, 11.6, m.gold], [2.9, 11.6, m.white]].map(([x, z, c], i) => (
        <group key={'pp' + i} position={[x as number, 0, z as number]}><mesh geometry={sph} material={m.cream} position={[0, 1.15, 0]} scale={0.14} /><mesh geometry={box} material={c as THREE.Material} position={[0, 0.58, 0]} scale={[0.26, 0.96, 0.22]} /></group>
      ))}
    </group>
  );
};

// (8) extra downtown street dressing (benches, planters, brand banners, market cart) — town, nick, look
export const DowntownDressing: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    {/* wooden park benches & terracotta flower planters along the back sidewalk edge */}
    <Bench m={m} p={[-4.6, 0, 4.7]} />
    <Bench m={m} p={[4.6, 0, 4.7]} />
    <FlowerPot m={m} p={[-3.3, 0, 4.6]} col={m.adiBlue} />
    <FlowerPot m={m} p={[3.3, 0, 4.6]} col={m.pumaRed} />
    <FlowerPot m={m} p={[-6.2, 0, 4.7]} col={m.gold} />
    <FlowerPot m={m} p={[6.2, 0, 4.7]} col={m.gold} />
    {/* blue ADIDAS & red PUMA vertical pennants hanging on the facades */}
    <group position={[-3.8, 2.8, 4.25]}>
      <mesh geometry={box} material={m.adiBlue} position={[0, 0, 0]} scale={[0.85, 1.4, 0.06]} />
      <mesh geometry={plane} material={m.board('adidas')} position={[0, 0.1, 0.04]} scale={[0.78, 0.45, 1]} />
    </group>
    <group position={[3.8, 2.8, 4.25]}>
      <mesh geometry={box} material={m.pumaRed} position={[0, 0, 0]} scale={[0.85, 1.4, 0.06]} />
      <mesh geometry={plane} material={m.board('puma')} position={[0, 0.1, 0.04]} scale={[0.78, 0.45, 1]} />
    </group>
    {/* pretzel/flower market cart on the left sidewalk & wooden crates on the right */}
    <group position={[-6.8, 0, 5.8]}>
      <mesh geometry={box} material={m.wood} position={[0, 0.55, 0]} scale={[1.3, 0.55, 0.8]} castShadow />
      <mesh geometry={box} material={m.adiBlue} position={[0, 1.55, 0]} scale={[1.5, 0.14, 1.0]} />
      {[-0.55, 0.55].map((x) => <mesh key={x} geometry={cyl} material={m.dark} position={[x, 1.05, -0.32]} scale={[0.04, 1.0, 0.04]} />)}
      {[-0.4, 0.4].map((x) => <mesh key={'wh' + x} geometry={cyl} material={m.dark} rotation={[Math.PI / 2, 0, 0]} position={[x, 0.25, 0.44]} scale={[0.24, 0.06, 0.24]} />)}
    </group>
    <CrateStack m={m} p={[6.5, 0, 5.2]} brand="puma" />
    {/* café bistro tables on far sidewalk */}
    {[-1.8, 1.8].map((x, i) => (
      <group key={'cf' + x} position={[x, 0, 4.65]}>
        <mesh geometry={cyl} material={m.dark} position={[0, 0.42, 0]} scale={[0.05, 0.84, 0.05]} />
        <mesh geometry={cyl} material={m.cream} position={[0, 0.85, 0]} scale={[0.38, 0.06, 0.38]} />
        <mesh geometry={cone} material={i === 0 ? m.adiBlue : m.pumaRed} position={[0, 1.95, 0]} scale={[0.75, 0.35, 0.75]} />
        <mesh geometry={cyl} material={m.wood} position={[0, 1.35, 0]} scale={[0.03, 1.05, 0.03]} />
      </group>
    ))}
  </group>
);

export const StreetProps: React.FC<{m: AdiMats}> = ({m}) => (
  <group>
    <mesh geometry={box} material={m.stone} position={[0, 0.02, 7.4]} scale={[24, 0.04, 0.5]} />
  </group>
);