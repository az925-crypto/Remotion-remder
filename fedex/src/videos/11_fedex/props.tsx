// Custom 1973 sets & hero props for 11_fedex (Fred Smith / the Las Vegas blackjack gamble) — v2 cinematic.
// Each environment is a modular open-top diorama built in three layers (Foreground / Midground / Background) in the
// engine's flat-toon language, with strict grounding (everything rests on its surface top) and per-scene 3-point light.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawWood, drawAsphalt, drawSidewalk, drawBrick} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LightRig, Glow, NeonPanel} from './lighting';
import {FX, TOP, HOOK, OFFICE, AIRFIELD, INVOICE, BANK, BOARDROOM, VEGAS, CASINO, CASINO_EXIT, RUNWAY_M, CARGO, WORLD, RUNWAY_S} from './layout';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------- shared geometry ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 22);
const sph = new THREE.SphereGeometry(1, 22, 16);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 30);
const cone = new THREE.ConeGeometry(1, 1, 18);

const tubeBetween = (a: V3, b: V3, r: number, mat: THREE.Material, key?: React.Key) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return <mesh key={key} geometry={cyl} material={mat} position={va.clone().lerp(vb, 0.5)} quaternion={q} scale={[r, len, r]} />;
};

// ---------- procedural textures ----------
const fedexLogo = (w = 512, h = 256, bg = FX.purple) => {
  const c = cv(w, h), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${h * 0.5}px ${FONT}`;
  g.fillStyle = FX.cream; g.fillText('Fed', w * 0.42, h * 0.56); g.fillStyle = FX.orange; g.fillText('Ex', w * 0.68, h * 0.56);
  return tex(c);
};
const plaqueTex = (lines: {t: string; col?: string; k?: number}[], o: {bg?: string; bd?: string; w?: number; h?: number} = {}) => {
  const w = o.w ?? 512, h = o.h ?? 256, c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = o.bg ?? FX.cream; g.fillRect(0, 0, w, h);
  g.lineWidth = 14; g.strokeStyle = o.bd ?? INK; g.strokeRect(8, 8, w - 16, h - 16);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + (l.k ?? 1), 0); let y = h * 0.12;
  for (const l of lines) { const lh = (h * 0.76) / tot * (l.k ?? 1); let fs = lh * 0.9; g.font = `900 ${fs}px ${FONT}`;
    while (g.measureText(l.t).width > w * 0.86 && fs > 8) { fs *= 0.94; g.font = `900 ${fs}px ${FONT}`; }
    g.fillStyle = l.col ?? INK; g.fillText(l.t, w / 2, y + lh / 2 + 2); y += lh; }
  return tex(c);
};
const invoiceTex = () => {
  const c = cv(512, 680), g = c.getContext('2d')!; g.fillStyle = '#f6efe0'; g.fillRect(0, 0, 512, 680);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(6, 6, 500, 668);
  g.fillStyle = FX.purple; g.fillRect(6, 6, 500, 96); g.fillStyle = FX.cream; g.textAlign = 'center';
  g.font = `900 44px ${FONT}`; g.fillText('JET FUEL INVOICE', 256, 64);
  g.fillStyle = INK; g.font = `900 26px ${FONT}`; g.textAlign = 'left'; g.fillText('FEDEX Cargo Corp.', 32, 150);
  g.font = `600 24px ${FONT}`; g.fillText('Account #4471 · Memphis', 32, 186);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 5; r++) g.fillRect(32, 214 + r * 30, 448 - (r % 3) * 60, 10);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 150px ${FONT}`; g.fillText('$24,000', 256, 470);
  g.fillStyle = '#b2391f'; g.font = `900 58px ${FONT}`; g.fillText('DUE MONDAY', 256, 574);
  g.fillStyle = INK; g.font = `900 26px ${FONT}`; g.fillText('PAY OR NO FLIGHT', 256, 632);
  return tex(c);
};
const checkTex = () => {
  const c = cv(900, 420), g = c.getContext('2d')!; g.fillStyle = '#eef4ff'; g.fillRect(0, 0, 900, 420);
  g.lineWidth = 12; g.strokeStyle = FX.purple; g.strokeRect(10, 10, 880, 400);
  g.fillStyle = FX.purple; g.fillRect(10, 10, 880, 80); g.fillStyle = FX.cream; g.textAlign = 'center';
  g.font = `900 42px ${FONT}`; g.fillText('INVESTOR CHEQUE', 450, 62);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `900 28px ${FONT}`; g.fillText('PAY TO: FEDEX CORP.', 46, 160);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.font = `900 108px ${FONT}`; g.fillText('$11,000,000', 450, 288);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `600 28px ${FONT}`; g.fillText('ELEVEN MILLION DOLLARS', 46, 366);
  return tex(c);
};
const passbookTex = () => {
  const c = cv(512, 360), g = c.getContext('2d')!; g.fillStyle = '#0f2a1a'; g.fillRect(0, 0, 512, 360);
  g.fillStyle = '#0a1f13'; g.fillRect(0, 0, 512, 60); g.fillStyle = '#7CFC9B'; g.font = `900 26px ${FONT}`; g.textAlign = 'left'; g.fillText('BALANCE', 24, 40);
  g.font = `900 118px ${FONT}`; g.textAlign = 'right'; g.fillText('$5,000', 492, 236);
  g.font = `900 30px ${FONT}`; g.fillStyle = '#ff8a7a'; g.textAlign = 'left'; g.fillText('REQUIRED: $24,000', 24, 318);
  return tex(c);
};
const usaMapTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!; g.fillStyle = '#20304f'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#37507c'; g.beginPath();
  g.moveTo(60, 120); g.lineTo(430, 100); g.lineTo(460, 200); g.lineTo(380, 300); g.lineTo(160, 300); g.lineTo(70, 230); g.closePath(); g.fill();
  g.strokeStyle = '#8fb0e0'; g.lineWidth = 3; g.stroke();
  g.fillStyle = FX.orange; g.font = `900 20px ${FONT}`; g.textAlign = 'center'; g.fillText('MEMPHIS', 260, 210);
  for (const [x, y] of [[120, 150], [200, 180], [300, 140], [380, 180], [240, 260], [340, 250], [150, 240]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
  g.strokeStyle = '#ffd27a'; g.lineWidth = 3; for (const [x, y] of [[120, 150], [300, 140], [380, 180], [340, 250]]) { g.beginPath(); g.moveTo(260, 210); g.lineTo(x, y); g.stroke(); }
  g.fillStyle = FX.cream; g.font = `900 26px ${FONT}`; g.fillText('1973 ROUTE PLAN', 256, 40);
  return tex(c);
};
const cashChartTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!; g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#6e3b22'; g.lineWidth = 12; g.strokeRect(6, 6, 500, 372);
  g.fillStyle = INK; g.font = `900 32px ${FONT}`; g.textAlign = 'center'; g.fillText('CASH RESERVE', 256, 52);
  g.strokeStyle = '#b8b0a0'; g.lineWidth = 2; for (let y = 110; y < 330; y += 44) { g.beginPath(); g.moveTo(40, y); g.lineTo(472, y); g.stroke(); }
  g.strokeStyle = '#c8342a'; g.lineWidth = 10; g.beginPath(); g.moveTo(50, 120); g.lineTo(170, 160); g.lineTo(300, 240); g.lineTo(460, 320); g.stroke();
  g.fillStyle = '#b2391f'; g.font = `900 26px ${FONT}`; g.textAlign = 'left'; g.fillText('▼ FALLING FAST', 40, 356);
  return tex(c);
};
const worldTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const og = g.createLinearGradient(0, 0, 0, 512); og.addColorStop(0, '#12304e'); og.addColorStop(0.5, '#1a4a74'); og.addColorStop(1, '#12304e');
  g.fillStyle = og; g.fillRect(0, 0, 1024, 512);
  const land = (cx: number, cy: number, rx: number, ry: number, seed: number) => {
    g.beginPath();
    for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2; const w = 1 + 0.22 * Math.sin(i * 1.7 + seed) + 0.12 * Math.sin(i * 3.3 + seed * 2); g.lineTo(cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w); }
    g.closePath(); g.fillStyle = '#3f8f5a'; g.fill(); g.strokeStyle = '#2f6f46'; g.lineWidth = 3; g.stroke();
  };
  land(175, 150, 75, 62, 1.1); land(215, 300, 42, 72, 2.3); land(305, 120, 28, 20, 0.7);
  land(505, 150, 42, 34, 1.9); land(535, 300, 58, 78, 3.1); land(760, 165, 120, 74, 2.7);
  land(840, 335, 46, 30, 1.3); land(892, 178, 26, 16, 0.9);
  // latitude / longitude grid
  g.strokeStyle = 'rgba(200,225,255,0.18)'; g.lineWidth = 1.5;
  for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(1024, i * 64); g.stroke(); }
  for (let i = 1; i < 16; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); }
  g.fillStyle = 'rgba(240,248,255,.75)'; g.fillRect(0, 0, 1024, 20); g.fillRect(0, 492, 1024, 20);
  return tex(c);
};
const neonTex = (t: string, col: string, bg = '#0a0620') => {
  const c = cv(768, 256), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 768, 256);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 120px ${FONT}`;
  g.shadowColor = col; g.shadowBlur = 40; g.strokeStyle = col; g.lineWidth = 8; g.strokeText(t, 384, 132); g.fillStyle = '#fff'; g.fillText(t, 384, 132);
  return tex(c);
};
const skyTex = (kind: 'day' | 'golden' | 'night') => {
  const c = cv(1024, 512), g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 512);
  if (kind === 'golden') { gr.addColorStop(0, '#3f52b0'); gr.addColorStop(0.5, '#c9819f'); gr.addColorStop(0.85, '#ffc881'); gr.addColorStop(1, '#f0a878'); }
  else if (kind === 'night') { gr.addColorStop(0, '#05060f'); gr.addColorStop(0.7, '#0e1730'); gr.addColorStop(1, '#1a2350'); }
  else { LOOK_SKY.day.stops.forEach(([k, col]) => gr.addColorStop(k, col)); }
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (kind === 'night') { g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 80; i++) g.fillRect((i * 137) % 1024, (i * 71) % 260, 2, 2); }
  else if (kind === 'golden') { g.fillStyle = 'rgba(255,230,180,.6)'; for (let i = 0; i < 6; i++) { const x = 80 + i * 160, y = 120 + (i % 3) * 30; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 30, y, 40, 12, 0, 0, 7); g.fill(); } } }
  else { g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 8; i++) { const x = (i * 173) % 1024, y = 90 + (i * 53) % 120; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 22, y, 34, 11, 0, 0, 7); g.fill(); } } }
  const t = tex(c, true); t.repeat.set(2, 1); return t;
};
const feltTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#1f7a44'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.03)' : 'rgba(0,0,0,.05)'; g.fillRect((i * 97) % 256, (i * 53) % 256, 2, 2); }
  const t = tex(c, true); t.repeat.set(7, 6); return t;
};
const carpetTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#2a1c3c'; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.strokeStyle = 'rgba(255,200,90,.16)'; g.lineWidth = 4; g.stroke(); }
  for (let y = 0; y <= 256; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let x = 32; x < 256; x += 64) for (let y = 32; y < 256; y += 64) { g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x, y - 8); g.lineTo(x + 8, y); g.lineTo(x, y + 8); g.closePath(); g.strokeStyle = 'rgba(255,200,90,.22)'; g.stroke(); }
  const t = tex(c, true); t.repeat.set(9, 7); return t;
};
const marbleTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#d8d2c4'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 18; i++) { g.strokeStyle = i % 3 ? 'rgba(120,112,104,.2)' : 'rgba(60,56,54,.24)'; g.lineWidth = 1 + (i % 3); g.beginPath(); let x = (i * 83) % 256, y = (i * 151) % 256; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += 30 + ((i * 17 + k * 29) % 40); y += ((i * 31 + k * 47) % 40) - 20; g.lineTo(x, y); } g.stroke(); }
  const t = tex(c, true); t.repeat.set(4, 3); return t;
};

// ---------- materials ----------
function useFedexMats() {
  return useMemo(() => {
    const asph = drawAsphalt('#3a3a42'); asph.repeat.set(10, 10);
    const road = drawAsphalt('#26262c'); road.repeat.set(4, 20);
    const walk = drawSidewalk('#6a6660'); walk.repeat.set(8, 8);
    const woodFloor = drawWood('#8a5a34', {planks: 5, seed: 7}); woodFloor.repeat.set(5, 5);
    const darkWood = drawWood('#4a2f1c', {planks: 4, seed: 11}); darkWood.repeat.set(4, 3);
    const signCache = new Map<string, THREE.Material>();
    const signMat = (lines: {t: string; col?: string; k?: number}[], o: {bg?: string; bd?: string; w?: number; h?: number} = {}) => {
      const key = JSON.stringify([lines, o]); if (!signCache.has(key)) signCache.set(key, new THREE.MeshToonMaterial({gradientMap: ramp, map: plaqueTex(lines, o), side: THREE.DoubleSide}));
      return signCache.get(key)!;
    };
    return {
      purple: lookToon({color: FX.purple}), purpleL: lookToon({color: FX.purpleL, emissive: '#1a0836'}), purpleD: lookToon({color: FX.purpleD}),
      orange: lookToon({color: FX.orange, emissive: '#2a1200'}), orangeD: lookToon({color: FX.orangeD}),
      cream: lookToon({color: FX.cream}), white: lookToon({color: FX.white}), steel: lookToon({color: FX.steel}), steelD: lookToon({color: FX.steelD}),
      dark: lookToon({color: '#2a2430'}), night: lookToon({color: FX.night}), nightL: lookToon({color: FX.nightL}),
      glass: new THREE.MeshBasicMaterial({color: '#bcd6ea', transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide}),
      windGlass: new THREE.MeshBasicMaterial({color: '#8fb6dc', transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide}),
      darkGlass: new THREE.MeshBasicMaterial({color: '#0c1428', transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.7, 1.0)}),
      lampGlow: new THREE.MeshBasicMaterial({color: '#fff0c8', transparent: true, opacity: 0.5, depthWrite: false}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.28, depthWrite: false}),
      felt: new THREE.MeshToonMaterial({gradientMap: ramp, map: feltTex()}), feltD: lookToon({color: FX.feltD}),
      gold: lookToon({color: FX.gold, emissive: '#3a2406'}), brass: lookToon({color: '#cfa042', emissive: '#2a1a05'}),
      cash: lookToon({color: FX.cash, emissive: '#0d2a12'}), paper: lookToon({color: '#efe6d0'}),
      chipR: lookToon({color: FX.red}), chipG: lookToon({color: FX.green}), chipB: lookToon({color: FX.blue}), chipW: lookToon({color: '#f4f2ea'}),
      red: lookToon({color: FX.red}), green: lookToon({color: FX.green}),
      runway: lookToon({map: asph}), asphalt: lookToon({map: asph}), road: lookToon({map: road}), sidewalk: lookToon({map: walk}),
      wood: lookToon({map: woodFloor}), darkWood: lookToon({map: darkWood}),
      carpet: new THREE.MeshToonMaterial({gradientMap: ramp, map: carpetTex()}), marble: lookToon({map: marbleTex()}),
      brick: lookToon({map: drawBrick('#a84a2a', '#cdbb98')}), concrete: lookToon({color: '#9aa0a8'}), concreteD: lookToon({color: '#6b7078'}),
      steelFloor: lookToon({color: '#4a5058'}),
      fedex: new THREE.MeshToonMaterial({gradientMap: ramp, map: fedexLogo()}),
      invoice: new THREE.MeshBasicMaterial({map: invoiceTex(), side: THREE.DoubleSide}),
      check: new THREE.MeshBasicMaterial({map: checkTex(), side: THREE.DoubleSide}),
      passbook: new THREE.MeshBasicMaterial({map: passbookTex(), side: THREE.DoubleSide}),
      passbookGlow: new THREE.MeshBasicMaterial({map: passbookTex(), side: THREE.DoubleSide, toneMapped: false}),
      usaMap: new THREE.MeshBasicMaterial({map: usaMapTex(), side: THREE.DoubleSide}),
      cashChart: new THREE.MeshBasicMaterial({map: cashChartTex(), side: THREE.DoubleSide}),
      world: new THREE.MeshToonMaterial({gradientMap: ramp, map: worldTex(), emissive: '#0a1c2e'}),
      neonVegas: new THREE.MeshBasicMaterial({map: neonTex('LAS VEGAS', FX.neonPink), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonCasino: new THREE.MeshBasicMaterial({map: neonTex('CASINO', FX.neonBlue), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonRoyal: new THREE.MeshBasicMaterial({map: neonTex('ROYALE', FX.neonGold), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonHotel: new THREE.MeshBasicMaterial({map: neonTex('HOTEL', FX.neonPink), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      gold27: new THREE.MeshBasicMaterial({map: plaqueTex([{t: '$27,000', col: '#2a1a05', k: 2.0}, {t: 'FROM $5,000', col: '#5a3a10', k: 0.9}], {bg: FX.gold, bd: '#8a5a12', w: 512, h: 256}), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      sign: signMat,
      skyDay: new THREE.MeshBasicMaterial({map: skyTex('day'), side: THREE.BackSide, fog: false}),
      skyGold: new THREE.MeshBasicMaterial({map: skyTex('golden'), side: THREE.BackSide, fog: false}),
      skyNight: new THREE.MeshBasicMaterial({map: skyTex('night'), side: THREE.BackSide, fog: false}),
      skyCap: new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}),
      skyCapNight: new THREE.MeshBasicMaterial({color: '#05060f', side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}
export type FedexMats = ReturnType<typeof useFedexMats>;
export {useFedexMats};

// ---------- generic builders ----------
const M = ({g = box, m, p, s, r = [0, 0, 0] as V3, sh = true, rc = true}: {g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

const Ground: React.FC<{m: FedexMats; w: number; d: number; z?: number; mat?: THREE.Material}> = ({m, w, d, z = 4, mat}) =>
  <mesh geometry={plane} material={mat ?? m.sidewalk} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, z]} scale={[w, d, 1]} receiveShadow />;

const SkyDome: React.FC<{m: FedexMats; tod?: Tod; night?: boolean}> = ({m, tod = 'day', night = false}) => (
  <group>
    <mesh position={[0, 55, 10]} material={night ? m.skyNight : tod === 'golden' ? m.skyGold : m.skyDay}><cylinderGeometry args={[210, 210, 150, 44, 1, true]} /></mesh>
    <mesh position={[0, 128, 10]} rotation={[Math.PI / 2, 0, 0]} material={night ? m.skyCapNight : m.skyCap}><circleGeometry args={[210, 32]} /></mesh>
  </group>
);

/** open-top room: floor + back wall + two side walls */
const Room: React.FC<{m: FedexMats; w: number; h?: number; d?: number; wall?: THREE.Material; floor?: THREE.Material; back?: boolean; sides?: boolean}> =
  ({m, w, h = 5.2, d = 9, wall, floor, back = true, sides = true}) => (
  <>
    <mesh geometry={plane} material={floor ?? m.wood} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, d / 2]} scale={[w, d, 1]} receiveShadow />
    {back && <M m={wall ?? m.cream} p={[0, h / 2, -0.75]} s={[w, h, 0.3]} />}
    {sides && <><M m={wall ?? m.cream} p={[-w / 2, h / 2, d / 2 - 0.6]} s={[0.3, h, d]} /><M m={wall ?? m.cream} p={[w / 2, h / 2, d / 2 - 0.6]} s={[0.3, h, d]} /></>}
  </>
);

/** grounded prop helper: place an object of height h on a surface whose top is `top` */
const onTop = (top: number, h: number) => top + h / 2 + 0.005;

/** FedEx cargo plane (toon 3-view volume): fuselage + wing + tail + 2 engines + livery */
const Plane: React.FC<{m: FedexMats; p: V3; ry?: number; s?: number; climb?: number; ground?: boolean; lights?: boolean}> = ({m, p, ry = 0, s = 1, climb = 0, ground = true, lights = false}) => (
  <group position={[p[0], p[1] + climb, p[2]]} rotation={[0, ry, 0]} scale={s}>
    {ground && <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.6, 1.1, 1]} />}
    <M m={m.white} p={[0, 0.9, 0]} s={[5.2, 0.95, 0.95]} />
    <M m={m.purple} p={[0, 0.55, 0]} s={[5.25, 0.16, 0.98]} />
    <M m={m.orange} p={[0, 0.42, 0]} s={[5.25, 0.08, 0.99]} />
    <M m={m.white} p={[2.7, 0.9, 0]} s={[0.7, 0.8, 0.8]} r={[0, 0, Math.PI / 2]} />
    <M m={m.windGlass} p={[2.55, 1.15, 0]} s={[0.5, 0.3, 0.62]} r={[0, 0, 0.5]} />
    <M m={m.steel} p={[0, 0.95, 0]} s={[1.5, 0.16, 6.6]} />
    <M m={m.steelD} p={[-0.1, 0.95, 0]} s={[0.5, 0.2, 6.6]} />
    {[-1.9, 1.9].map((z) => <group key={z}><M m={m.steelD} p={[1.1, 0.55, z]} s={[0.7, 0.42, 0.42]} r={[Math.PI / 2, 0, 0]} /><M m={m.night} p={[1.25, 0.55, z]} s={[0.4, 0.32, 0.32]} r={[Math.PI / 2, 0, 0]} /></group>)}
    <M m={m.purple} p={[-2.3, 1.75, 0]} s={[1.1, 1.7, 0.16]} r={[0, 0, -0.28]} />
    <M m={m.steel} p={[-2.5, 1.0, 0]} s={[0.6, 0.16, 2.6]} />
    <mesh geometry={plane} material={m.fedex} position={[-2.62, 1.85, 0.12]} rotation={[0, 0, -0.28]} scale={[0.9, 0.5, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[0.6, 1.05, 0.49]} scale={[1.5, 0.55, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[0.6, 1.05, -0.49]} rotation={[0, Math.PI, 0]} scale={[1.5, 0.55, 1]} />
    {lights && <>
      <mesh geometry={sph} material={m.bulb} position={[2.75, 1.05, 0]} scale={0.07} />
      <mesh geometry={sph} material={m.bulb} position={[-2.9, 1.35, 0]} scale={0.06} />
      <mesh geometry={sph} material={m.bulb} position={[-2.9, 0.8, 0.9]} scale={0.05} />
      <mesh geometry={sph} material={m.bulb} position={[-2.9, 0.8, -0.9]} scale={0.05} />
    </>}
  </group>
);

const Van: React.FC<{m: FedexMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.5, 0.8, 1]} />
    <M m={m.white} p={[0, 1.0, 0]} s={[3.4, 1.7, 1.7]} />
    <M m={m.purple} p={[0, 0.55, 0]} s={[3.42, 0.3, 1.72]} />
    <M m={m.windGlass} p={[1.6, 1.35, 0]} s={[0.4, 0.6, 1.4]} r={[0, 0, -0.15]} />
    <mesh geometry={plane} material={m.fedex} position={[0, 1.05, 0.86]} scale={[1.4, 0.6, 1]} />
    {[[-1.1, 0.9], [1.1, 0.9], [-1.1, -0.9], [1.1, -0.9]].map(([x, z], i) => <M key={i} m={m.dark} p={[x, 0.36, z]} s={[0.36, 0.36, 0.24]} r={[Math.PI / 2, 0, 0]} />)}
  </group>
);

const Crate: React.FC<{m: FedexMats; p: V3; s?: number; ry?: number; h?: number}> = ({m, p, s = 1, ry = 0, h = 0.7}) => (
  <group position={[p[0], p[1], p[2]]} rotation={[0, ry, 0]} scale={s}>
    <M m={m.cream} p={[0, h / 2, 0]} s={[h, h, h]} />
    <mesh geometry={plane} material={m.fedex} position={[0, h / 2, h / 2 + 0.006]} scale={[h * 0.78, h * 0.56, 1]} />
  </group>
);

const Bulb: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 0.1}) => <mesh geometry={sph} material={m.bulb} position={p} scale={s} />;

const ChipStack: React.FC<{m: FedexMats; p: V3; n: number; sc?: number}> = ({m, p, n, sc = 1}) => (
  <group position={p} scale={sc}>
    {Array.from({length: n}, (_, i) => <M key={i} m={i % 3 === 0 ? m.chipR : i % 3 === 1 ? m.chipW : m.chipG} p={[0, 0.03 + i * 0.045, 0]} s={[0.16, 0.04, 0.16]} />)}
  </group>
);
const CashBundle: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={s}>
    {[0, 1, 2, 3].map((i) => <M key={i} m={m.cash} p={[0, i * 0.05, 0]} s={[0.5, 0.05, 0.28]} />)}
    <M m={m.gold} p={[0, 0.2, 0]} s={[0.52, 0.03, 0.3]} />
  </group>
);
/** two blackjack cards side by side (never overlapping), lying flat on the felt */
const CardsRow: React.FC<{m: FedexMats; p: V3; gap?: number}> = ({m, p, gap = 0.34}) => (
  <group position={p}>
    {[{t: 'A♠', x: -gap / 2, ry: 0.06}, {t: '10♦', x: gap / 2, ry: -0.06}].map((c, i) => (
      <mesh key={i} geometry={plane} material={m.sign([{t: c.t, col: '#111', k: 1}], {bg: '#ffffff', bd: '#111', w: 200, h: 150})} rotation={[-Math.PI / 2, 0, c.ry]} position={[c.x, 0, 0]} scale={[0.3, 0.22, 1]} />
    ))}
  </group>
);

// =====================================================================================================
// 1 — HOOK (split: dark cargo runway · green-neon blackjack table with the $5,000 case)
// =====================================================================================================
export const HookSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[HOOK.cx, 0, 0]}>
    <Ground m={m} w={HOOK.w + 20} d={HOOK.d} z={6} mat={m.runway} />
    <SkyDome m={m} tod={tod} night />
    <LightRig p={{ambient: {c: '#2a3558', i: 0.147}, key: {c: '#b08cff', i: 37.8, pos: [HOOK.table[0] + 1.5, 4.5, HOOK.table[2] + 3.0], angle: 0.7, dist: 16}, rim: {c: '#39d0ff', i: 17.64, pos: [-1.0, 2.2, 1.0], dist: 22}}} />
    {/* ---- BACKGROUND: runway + hangar + control tower silhouette ---- */}
    <group>
      {Array.from({length: 10}, (_, i) => <M key={i} m={m.cream} p={[-11 + i * 2.2, 0.012, HOOK.runwayZ]} s={[1.0, 0.01, 0.14]} />)}
      {[-4, -1.5, 1, 3.5].map((z, i) => <Bulb key={'rl' + i} m={m} p={[-14.5, 0.2, z + 4]} s={0.09} />)}
      {[-4, -1.5, 1, 3.5].map((z, i) => <Bulb key={'rr' + i} m={m} p={[-3.5, 0.2, z + 4]} s={0.09} />)}
      <M m={m.nightL} p={[-9, 3.0, -6.0]} s={[14, 6, 3]} />
      <M m={m.nightL} p={[12, 2.4, -5.0]} s={[3, 7, 3]} />
      <Bulb m={m} p={[12, 5.6, -5.0]} s={0.12} />
    </group>
    {/* ---- MIDGROUND: the FedEx cargo plane with an empty tank ---- */}
    <Plane m={m} p={HOOK.plane} ry={-0.35} s={HOOK.planeS} lights />
    <M m={m.orangeD} p={[HOOK.plane[0] + 2.6, 0.5, HOOK.plane[2] + 3.0]} s={[0.5, 1.0, 0.5]} />
    <M m={m.orangeD} p={[HOOK.plane[0] + 3.25, 0.5, HOOK.plane[2] + 3.1]} s={[0.5, 1.0, 0.5]} />
    <mesh geometry={plane} material={m.sign([{t: 'FUEL', col: '#ffd27a', k: 1.4}, {t: 'EMPTY', col: '#ff8a7a', k: 1}], {bg: '#1a1420', bd: '#ff8a7a', w: 256, h: 160})} position={[HOOK.plane[0] + 2.9, 1.6, HOOK.plane[2] + 3.4]} rotation={[0, -0.35, 0]} scale={[1.1, 0.9, 1]} />
    {/* the $5,000 case on a small stand near the plane (so the reason for the trip is visible) */}
    <CashCase m={m} p={[HOOK.plane[0] - 3.2, 0.42, HOOK.plane[2] + 2.2]} ry={-0.3} />
    <M m={m.dark} p={[HOOK.plane[0] - 3.2, 0.2, HOOK.plane[2] + 2.2]} s={[0.9, 0.4, 0.6]} />
    {/* ---- FOREGROUND: the green-neon blackjack table ---- */}
    <group position={[HOOK.table[0], 0, HOOK.table[2]]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.1, 1.4, 1]} />
      <mesh geometry={cyl} material={m.felt} position={[0, 0.86, 0]} scale={[1.5, 0.16, 1.05]} />
      <M m={m.purpleD} p={[0, 0.42, 0]} s={[2.9, 0.84, 2.0]} />
      <Glow c={FX.neonBlue} p={[0, 0.95, 0]} s={3.4} o={0.11} r={[-Math.PI / 2, 0, 0]} />
      <CashCase m={m} p={[HOOK.case5k[0] - HOOK.table[0], HOOK.case5k[1], HOOK.case5k[2] - HOOK.table[2]]} />
      {[-0.8, -0.3, 0.4, 0.9].map((x, i) => <ChipStack key={i} m={m} p={[x, 0.95, 0.45]} n={3 + i} />)}
    </group>
    <NeonPanel mat={m.neonCasino} color={FX.neonBlue} p={HOOK.neon} s={[3.0, 1.0]} glow={0.33} />
  </group>
);

const CashCase: React.FC<{m: FedexMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.dark} p={[0, 0.13, 0]} s={[0.66, 0.26, 0.46]} />
    <M m={m.gold} p={[0, 0.26, 0]} s={[0.66, 0.02, 0.46]} />
    <M m={m.dark} p={[0, 0.33, 0]} s={[0.17, 0.05, 0.06]} />
    <mesh geometry={plane} material={m.sign([{t: '$5,000', col: FX.cream, k: 1}], {bg: FX.purple, bd: FX.orange, w: 256, h: 128})} position={[0, 0.13, 0.235]} scale={[0.54, 0.24, 1]} />
  </group>
);

// =====================================================================================================
// 2 & 4 — OFFICE (1973): dream (route map) + burn (bills / chart / gauge)
// =====================================================================================================
export const OfficeSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'dream'}) => (
  <group position={[OFFICE.cx, 0, 0]}>
    <Room m={m} w={OFFICE.w} h={OFFICE.h} d={OFFICE.d} wall={m.cream} floor={m.wood} />
    <LightRig p={{hemi: {c: '#fff2dc', g: '#3a2a1c', i: 0.21}, key: {c: '#ffd9a0', i: 25.2, pos: [2.2, 3.4, 4.0], angle: 0.8, penumbra: 0.9, dist: 16}, rim: {c: '#9ab6ff', i: 10.92, pos: [-3.5, 2.6, 1.0], dist: 20}}} />
    {/* ---- BACKGROUND: window (left) · book/archive shelf (right) ---- */}
    <group>
      <M m={m.windGlass} p={[-3.9, 2.5, -0.6]} s={[2.0, 2.0, 0.06]} />
      <M m={m.cream} p={[-3.9, 2.5, -0.62]} s={[2.1, 0.12, 0.08]} />
      <M m={m.darkWood} p={[3.6, 1.15, -0.35]} s={[1.4, 2.3, 0.5]} />
      {[0.5, 0.95, 1.4, 1.85].map((y, r) => <M key={r} m={m.cream} p={[3.6, y, -0.05]} s={[1.3, 0.06, 0.4]} />)}
      {/* wall decor: route map and (burn) the cash chart, spaced > 0.3 apart */}
      {shot !== 'burn'
        ? <mesh geometry={plane} material={m.usaMap} position={OFFICE.map} rotation={[0, 0.06, 0]} scale={[2.2, 1.65, 1]} />
        : <>
            <mesh geometry={plane} material={m.usaMap} position={OFFICE.map} rotation={[0, 0.06, 0]} scale={[2.0, 1.5, 1]} />
            <mesh geometry={plane} material={m.cashChart} position={OFFICE.chart} rotation={[0, -0.06, 0]} scale={[1.7, 1.5, 1]} />
          </>}
    </group>
    {/* ---- MIDGROUND: desk with lamp / phone / files + office chair ---- */}
    <group>
      <M m={m.darkWood} p={[OFFICE.desk[0], OFFICE.deskTop - 0.05, OFFICE.desk[2]]} s={[OFFICE.deskW, 0.1, OFFICE.deskD]} />
      <M m={m.darkWood} p={[OFFICE.desk[0] - OFFICE.deskW / 2 + 0.12, 0.4, OFFICE.desk[2]]} s={[0.12, 0.8, OFFICE.deskD]} />
      <M m={m.darkWood} p={[OFFICE.desk[0] + OFFICE.deskW / 2 - 0.12, 0.4, OFFICE.desk[2]]} s={[0.12, 0.8, OFFICE.deskD]} />
      {/* drawer bank */}
      <M m={m.darkWood} p={[OFFICE.desk[0] + 0.75, 0.36, OFFICE.desk[2]]} s={[1.0, 0.62, 1.1]} />
      {[0.18, 0.42].map((y, i) => <M key={i} m={m.brass} p={[OFFICE.desk[0] + 1.02, y, OFFICE.desk[2] + 0.56]} s={[0.24, 0.03, 0.03]} />)}
      {/* banker lamp (grounded on the desk) */}
      <M m={m.brass} p={[OFFICE.lamp[0], onTop(OFFICE.deskTop, 0.02), OFFICE.lamp[2]]} s={[0.16, 0.02, 0.16]} />
      <M m={m.brass} p={[OFFICE.lamp[0], OFFICE.deskTop + 0.16, OFFICE.lamp[2]]} s={[0.03, 0.32, 0.03]} />
      <mesh geometry={cone} material={m.feltD} position={[OFFICE.lamp[0], OFFICE.deskTop + 0.36, OFFICE.lamp[2] - 0.05]} rotation={[0.5, 0, 0]} scale={[0.2, 0.24, 0.2]} />
      <Bulb m={m} p={[OFFICE.lamp[0], OFFICE.deskTop + 0.22, OFFICE.lamp[2] + 0.06]} s={0.05} />
      <Glow c="#ffd9a0" p={[OFFICE.lamp[0], OFFICE.deskTop + 0.22, OFFICE.lamp[2] + 0.12]} s={0.7} o={0.25} />
      {/* retro phone + file folders */}
      <M m={m.dark} p={[OFFICE.phone[0], onTop(OFFICE.deskTop, 0.16), OFFICE.phone[2]]} s={[0.34, 0.16, 0.26]} />
      <M m={m.dark} p={[OFFICE.phone[0], onTop(OFFICE.deskTop, 0.06), OFFICE.phone[2] - 0.18]} s={[0.34, 0.05, 0.12]} />
      <M m={m.paper} p={[OFFICE.desk[0] - 0.7, onTop(OFFICE.deskTop, 0.05), OFFICE.desk[2] + 0.2]} s={[0.5, 0.05, 0.36]} r={[0, 0.2, 0]} />
      {/* office chair */}
      <M m={m.dark} p={[OFFICE.chair[0], 0.5, OFFICE.chair[2]]} s={[0.62, 0.1, 0.62]} />
      <M m={m.dark} p={[OFFICE.chair[0], 0.85, OFFICE.chair[2] - 0.3]} s={[0.62, 0.7, 0.1]} />
      <M m={m.dark} p={[OFFICE.chair[0], 0.25, OFFICE.chair[2]]} s={[0.1, 0.5, 0.1]} />
      <mesh geometry={cyl} material={m.dark} position={[OFFICE.chair[0], 0.05, OFFICE.chair[2]]} scale={[0.3, 0.04, 0.3]} />
      {/* [burn] fuel gauge meter + neat red bill stacks on the desk */}
      {shot === 'burn' && <>
        <group position={OFFICE.gauge}>
          <M m={m.steelD} p={[0, 0, 0]} s={[0.5, 0.5, 0.14]} />
          <mesh geometry={circ} material={m.sign([{t: 'FUEL', col: '#ffd27a', k: 0.6}, {t: 'COST', col: '#ff8a7a', k: 0.9}], {bg: '#22222a', bd: '#c8342a', w: 256, h: 256})} position={[0, 0, 0.075]} scale={0.42} />
          <M m={m.red} p={[0.02, 0.0, 0.08]} s={[0.02, 0.28, 0.01]} r={[0, 0, 0.7]} />
        </group>
        {[0, 1, 2].map((i) => <mesh key={i} geometry={box} material={m.sign([{t: 'BILL', col: '#b2391f', k: 1}], {bg: '#f6e0c8', bd: '#b2391f', w: 128, h: 96})} position={[OFFICE.bills[0] - 0.5 + i * 0.16, onTop(OFFICE.deskTop, 0.09 * (3 - i)), OFFICE.bills[2]]} rotation={[0, 0.1 * i, 0]} scale={[0.5, 0.09 * (3 - i), 0.35]} />)}
      </>}
    </group>
    {/* ---- FOREGROUND: FedEx crates (dream) ---- */}
    {shot !== 'burn' && <>
      <Crate m={m} p={onGround(OFFICE.cratesFG, 0.8)} s={1.1} ry={0.25} h={0.8} />
      <Crate m={m} p={[OFFICE.cratesFG[0] + 0.95, 0, OFFICE.cratesFG[2] + 0.5]} s={0.9} ry={-0.3} h={0.62} />
    </>}
  </group>
);
const onGround = (p: V3, h: number): V3 => [p[0], 0, p[2]];

// =====================================================================================================
// 3 — AIRFIELD (fleet): bright apron, cargo planes, couriers, hangar + tower
// =====================================================================================================
export const AirfieldSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[AIRFIELD.cx, 0, 0]}>
    <Ground m={m} w={70} d={54} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    <LightRig p={{hemi: {c: '#eaf2ff', g: '#4a4438', i: 0.147}, key: {c: '#fff4e0', i: 16.8, pos: [6, 8, 6], angle: 0.9, dist: 30}}} />
    {/* runway marks + edge lights */}
    {Array.from({length: 12}, (_, i) => <M key={i} m={m.cream} p={[i * 2.0 - 12, 0.012, 12]} s={[0.9, 0.01, 0.14]} />)}
    {[-8, -4, 0, 4, 8].map((x, i) => <><Bulb key={'l' + i} m={m} p={[x, 0.2, 15.5]} s={0.09} /><Bulb key={'r' + i} m={m} p={[x, 0.2, 8.5]} s={0.09} /></>)}
    {/* BACKGROUND: hangar + control tower */}
    <M m={m.concreteD} p={[-16, 2.6, -7]} s={[12, 5.2, 4]} />
    <mesh geometry={cyl} material={m.concrete} position={[14, 3.4, -8]} scale={[1.0, 6.8, 1.0]} />
    <M m={m.concreteD} p={[14, 6.9, -8]} s={[2.2, 0.4, 2.2]} />
    <M m={m.windGlass} p={[14, 7.1, -7.0]} s={[1.8, 0.9, 0.1]} />
    {/* MIDGROUND: two cargo planes */}
    <Plane m={m} p={AIRFIELD.planeA} ry={-0.5} s={AIRFIELD.planeAS} lights />
    <Plane m={m} p={AIRFIELD.planeB} ry={-1.1} s={AIRFIELD.planeBS} />
    {/* courier van + FedEx sign */}
    <Van m={m} p={AIRFIELD.van} ry={-1.3} />
    <M m={m.purple} p={AIRFIELD.sign} s={[3.6, 2.6, 0.3]} />
    <mesh geometry={plane} material={m.fedex} position={[AIRFIELD.sign[0], AIRFIELD.sign[1] + 1.2, AIRFIELD.sign[2] + 0.18]} scale={[3.1, 1.5, 1]} />
    {/* FOREGROUND: crates near the couriers */}
    <Crate m={m} p={[-1.2, 0, 8.0]} s={1.15} ry={0.2} h={0.8} />
    <Crate m={m} p={[1.4, 0, 8.1]} s={0.9} ry={-0.3} h={0.62} />
    <Crate m={m} p={[-0.2, 0, 6.0]} s={0.75} ry={0.6} h={0.5} />
  </group>
);

// =====================================================================================================
// 5 — INVOICE DESK (zero): the $24,000 invoice under a banker lamp
// =====================================================================================================
export const InvoiceSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[INVOICE.cx, 0, 0]}>
    <Room m={m} w={INVOICE.w} h={INVOICE.h} d={INVOICE.d} wall={m.concreteD} floor={m.carpet} />
    <LightRig p={{ambient: {c: '#2a2c3a', i: 0.126}, key: {c: '#ffd9a0', i: 29.4, pos: [INVOICE.desk[0] - 0.9, 2.6, INVOICE.desk[2] + 1.2], angle: 0.7, penumbra: 0.9, dist: 10}}} />
    {/* desk */}
    <M m={m.darkWood} p={[INVOICE.desk[0], INVOICE.deskTop - 0.05, INVOICE.desk[2]]} s={[INVOICE.deskW, 0.1, INVOICE.deskD]} />
    <M m={m.darkWood} p={[INVOICE.desk[0] - INVOICE.deskW / 2 + 0.12, 0.4, INVOICE.desk[2]]} s={[0.12, 0.8, INVOICE.deskD]} />
    <M m={m.darkWood} p={[INVOICE.desk[0] + INVOICE.deskW / 2 - 0.12, 0.4, INVOICE.desk[2]]} s={[0.12, 0.8, INVOICE.deskD]} />
    {/* the invoice: a tilted board whose BOTTOM edge rests on the desk (no clipping) */}
    <group position={[INVOICE.desk[0], 0, INVOICE.desk[2] + 0.1]} rotation={[INVOICE.invoiceTilt, 0, 0]}>
      <mesh geometry={box} material={m.darkWood} position={[0, 0.74, -0.04]} scale={[1.62, 2.12, 0.06]} />
      <mesh geometry={plane} material={m.invoice} position={[0, 0.74, -0.005]} scale={[1.5, 2.0, 1]} />
    </group>
    {/* banker lamp pointing at the invoice */}
    <M m={m.brass} p={[INVOICE.lamp[0], onTop(INVOICE.deskTop, 0.02), INVOICE.lamp[2]]} s={[0.16, 0.02, 0.16]} />
    <M m={m.brass} p={[INVOICE.lamp[0], INVOICE.deskTop + 0.17, INVOICE.lamp[2]]} s={[0.03, 0.34, 0.03]} />
    <mesh geometry={cone} material={m.feltD} position={[INVOICE.lamp[0] + 0.18, INVOICE.deskTop + 0.4, INVOICE.lamp[2] - 0.12]} rotation={[0.6, 0, 0.4]} scale={[0.22, 0.26, 0.22]} />
    <Bulb m={m} p={[INVOICE.lamp[0] + 0.24, INVOICE.deskTop + 0.3, INVOICE.lamp[2] - 0.2]} s={0.06} />
    <Glow c="#ffd9a0" p={[INVOICE.desk[0], INVOICE.deskTop + 0.8, INVOICE.desk[2] + 0.35]} s={2.4} o={0.14} />
    {/* foreground: a chair + scattered papers */}
    <M m={m.dark} p={[INVOICE.fred[0] - 1.4, 0.5, INVOICE.fred[2] - 0.4]} s={[0.6, 0.1, 0.6]} />
    <M m={m.paper} p={[-1.9, 0.02, 5.6]} s={[0.5, 0.01, 0.36]} r={[0, 0.5, 0]} />
  </group>
);

// =====================================================================================================
// 6 — BANK (bank): vault + open passbook screen ($5,000)
// =====================================================================================================
export const BankSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[BANK.cx, 0, 0]}>
    <Room m={m} w={BANK.w} h={BANK.h} d={BANK.d} wall={m.marble} floor={m.marble} back={true} sides={false} />
    <LightRig p={{ambient: {c: '#3a4258', i: 0.147}, key: {c: '#dfe8ff', i: 23.1, pos: [-1.0, 4.0, 4.6], angle: 0.9, penumbra: 0.9, dist: 18}, rim: {c: '#5fd0a0', i: 16.8, pos: [1.4, 1.4, 3.0], dist: 12}}} />
    {/* marble pillars */}
    <M m={m.marble} p={[BANK.pillarL[0], 2.8, BANK.pillarL[2]]} s={[0.8, 5.6, 0.8]} />
    <M m={m.marble} p={[BANK.pillarR[0], 2.8, BANK.pillarR[2]]} s={[0.8, 5.6, 0.8]} />
    {/* vault */}
    <group position={[BANK.vault[0], 0, BANK.vault[2]]}>
      <M m={m.steel} p={[0, 1.7, 0]} s={[2.8, 3.4, 0.5]} />
      <group position={[0, 1.7, 0.3]}>
        <mesh geometry={cyl} material={m.steelD} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.22, 1.05]} />
        <mesh geometry={cyl} material={m.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.9, 0.24, 0.9]} />
        <M m={m.gold} p={[0, 0, 0.16]} s={[1.3, 0.16, 0.06]} />
        <M m={m.gold} p={[0, 0, 0.16]} s={[0.16, 1.3, 0.06]} />
        {[[0.55, 0.55], [-0.55, 0.55], [0.55, -0.55], [-0.55, -0.55]].map(([x, y], i) => <mesh key={i} geometry={sph} material={m.gold} position={[x, y, 0.18]} scale={0.08} />)}
      </group>
      <mesh geometry={plane} material={m.sign([{t: 'VAULT', col: FX.cream, k: 1}], {bg: FX.purple, bd: FX.gold, w: 256, h: 96})} position={[0, 3.15, 0.26]} scale={[1.6, 0.5, 1]} />
    </group>
    {/* teller counter + open passbook screen */}
    <M m={m.darkWood} p={[BANK.counter[0], BANK.counterTop - 0.06, BANK.counter[2]]} s={[BANK.counterW, 0.12, 1.0]} />
    <M m={m.darkWood} p={[BANK.counter[0] - BANK.counterW / 2 + 0.14, 0.44, BANK.counter[2]]} s={[0.14, 0.88, 0.9]} />
    <M m={m.darkWood} p={[BANK.counter[0] + BANK.counterW / 2 - 0.14, 0.44, BANK.counter[2]]} s={[0.14, 0.88, 0.9]} />
    <group position={[BANK.counter[0], 0, BANK.counter[2] - 0.1]} rotation={[BANK.passbookTilt, 0, 0]}>
      <mesh geometry={box} material={m.dark} position={[0, 0.5, -0.03]} scale={[1.32, 0.94, 0.05]} />
      <mesh geometry={plane} material={m.passbookGlow} position={[0, 0.5, 0]} scale={[1.28, 0.9, 1]} />
    </group>
    <Glow c="#5fff9a" p={[BANK.counter[0], BANK.counterTop + 0.7, BANK.counter[2] + 0.35]} s={1.6} o={0.15} />
  </group>
);

// =====================================================================================================
// 7 & 13 — BOARDROOM (panic · invest)
// =====================================================================================================
export const BoardroomSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'panic'}) => {
  const invest = shot === 'invest';
  return (
  <group position={[BOARDROOM.cx, 0, 0]}>
    <Room m={m} w={BOARDROOM.w} h={BOARDROOM.h} d={BOARDROOM.d} wall={m.cream} floor={m.carpet} />
    <LightRig p={invest
      ? {hemi: {c: '#fff2dc', g: '#3a2a1c', i: 0.19}, key: {c: '#ffdca8', i: 22, pos: [2.6, 3.4, 4.4], angle: 0.85, dist: 18}, rim: {c: '#8fb6ff', i: 9, pos: [-3.5, 2.6, 1.2], dist: 20}}
      : {ambient: {c: '#333a52', i: 0.13}, key: {c: '#b9c6e6', i: 18, pos: [-2, 3.4, 4.4], angle: 0.9, dist: 16}, rim: {c: '#7f9cff', i: 12, pos: [3.0, 2.4, 0.8], dist: 20}}} />
    {/* BACK: big glass wall — dark hangar silhouette (panic) / bright dawn sky (invest) */}
    <group>
      <M m={m.cream} p={[BOARDROOM.window[0], BOARDROOM.window[1], BOARDROOM.window[2] + 0.06]} s={[3.6, 2.7, 0.1]} />
      <M m={invest ? m.skyDay : m.darkGlass} p={[BOARDROOM.window[0], BOARDROOM.window[1], BOARDROOM.window[2]]} s={[3.3, 2.4, 0.06]} />
      {[0, 1, 2].map((i) => <M key={i} m={m.cream} p={[BOARDROOM.window[0], BOARDROOM.window[1] - 1.2 + i * 1.2, BOARDROOM.window[2] + 0.04]} s={[3.5, 0.12, 0.1]} />)}
      {!invest && <><M m={m.nightL} p={[BOARDROOM.window[0] - 0.6, 1.9, BOARDROOM.window[2] - 0.4]} s={[2.4, 2.6, 0.5]} /><M m={m.nightL} p={[BOARDROOM.window[0] + 1.4, 1.5, BOARDROOM.window[2] - 0.5]} s={[1.6, 1.8, 0.4]} /></>}
      <mesh geometry={plane} material={m.world} position={BOARDROOM.worldMap} scale={[2.6, 1.3, 1]} />
    </group>
    {/* MID: long table + proportional chairs */}
    <M m={m.darkWood} p={[BOARDROOM.table[0], BOARDROOM.tableTop - 0.05, BOARDROOM.table[2]]} s={[BOARDROOM.tableW, 0.1, BOARDROOM.tableD]} />
    {[-2.3, 0, 2.3].map((x) => [-0.72, 0.72].map((z) => <M key={`${x}_${z}`} m={m.darkWood} p={[x, 0.39, BOARDROOM.table[2] + z]} s={[0.14, 0.78, 0.14]} />))}
    {[-2.0, -0.7, 0.6, 1.9].map((x, i) => <group key={i}><M m={m.dark} p={[x, 0.47, BOARDROOM.table[2] - 1.5]} s={[0.5, 0.06, 0.5]} /><M m={m.dark} p={[x, 0.78, BOARDROOM.table[2] - 1.72]} s={[0.5, 0.58, 0.06]} /><M m={m.dark} p={[x, 0.24, BOARDROOM.table[2] - 1.5]} s={[0.08, 0.48, 0.08]} /></group>)}
    {/* door out */}
    <M m={m.darkWood} p={[BOARDROOM.door[0], 1.1, BOARDROOM.door[2]]} s={[1.1, 2.2, 0.12]} />
    <M m={m.brass} p={[BOARDROOM.door[0] - 0.4, 1.05, BOARDROOM.door[2] + 0.08]} s={[0.06, 0.06, 0.06]} />
    {/* FG: reports on the table (invest) */}
    {invest && [0, 1, 2].map((i) => <mesh key={i} geometry={plane} material={m.sign([{t: i === 1 ? 'FEDEX SAVED' : 'THE JOURNAL', col: i === 1 ? '#b2391f' : INK, k: 1}], {bg: '#efe6d0', bd: INK, w: 300, h: 220})} position={[-1.2 + i * 1.2, BOARDROOM.tableTop + 0.006, BOARDROOM.table[2] - 0.1]} rotation={[-Math.PI / 2, 0, 0.1 * i]} scale={[0.6, 0.44, 1]} />)}
  </group>
  );
};

// =====================================================================================================
// 8 — VEGAS (vegas): neon strip at night
// =====================================================================================================
export const VegasSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[VEGAS.cx, 0, 0]}>
    <Ground m={m} w={54} d={48} z={6} mat={m.road} />
    <SkyDome m={m} tod={tod} night />
    <LightRig p={{ambient: {c: '#2a2050', i: 0.168}, key: {c: '#ff5ec0', i: 29.4, pos: [VEGAS.signMain[0], 6, VEGAS.signMain[2] + 3], angle: 0.9, dist: 26}, rim: {c: '#39d0ff', i: 16.8, pos: [-10, 3, 2], dist: 26}}} />
    {/* pavement marks + sidewalks */}
    <M m={m.cream} p={[-2.2, 0.012, 6]} s={[0.16, 0.01, 26]} />
    <M m={m.cream} p={[2.2, 0.012, 6]} s={[0.16, 0.01, 26]} />
    <M m={m.sidewalk} p={[-9.5, 0.06, 6]} s={[3, 0.12, 30]} />
    <M m={m.sidewalk} p={[9.5, 0.06, 6]} s={[3, 0.12, 30]} />
    {/* BACKGROUND: casino facade wall + hotel towers + palms */}
    <M m={m.night} p={[0, 4.2, VEGAS.stripZ - 0.4]} s={[46, 8.4, 2.0]} />
    {Array.from({length: 26}, (_, i) => <mesh key={i} geometry={plane} material={m.lampGlow} position={[-22 + i * 1.7, 1.2 + (i % 3) * 1.5, VEGAS.stripZ + 0.62]} scale={[0.7, 0.7, 1]} />)}
    {[[-17, 12, 3.4], [-9, 16, 3.8], [1, 11, 3.2], [10, 15, 3.6], [20, 10, 3.2], [28, 13, 3.4]].map(([x, h, w], i) => (
      <group key={'h' + i} position={[x, 0, VEGAS.stripZ - 2.6]}>
        <M m={m.night} p={[0, h / 2, 0]} s={[w, h, 2.4]} />
        {Array.from({length: Math.max(2, Math.floor(h / 1.5))}, (_, r) => <mesh key={r} geometry={plane} material={m.lampGlow} position={[0, 1.0 + r * 1.5, 1.21]} scale={[w * 0.6, 0.5, 1]} />)}
      </group>
    ))}
    {[VEGAS.palmL, VEGAS.palmR].map((p, i) => <Palm key={i} m={m} p={p} s={1.1} />)}
    {/* neon signs on the facade */}
    <NeonPanel mat={m.neonVegas} color={FX.neonPink} p={VEGAS.signMain} s={[6.0, 2.0]} glow={0.385} />
    <NeonPanel mat={m.neonCasino} color={FX.neonBlue} p={[10, 3.4, VEGAS.stripZ + 0.62]} s={[4.0, 1.4]} glow={0.33} />
    <NeonPanel mat={m.neonHotel} color={FX.neonPink} p={[-11, 4.0, VEGAS.stripZ + 0.62]} s={[4.0, 1.4]} glow={0.33} />
    <NeonPanel mat={m.neonRoyal} color={FX.neonGold} p={[19, 4.4, VEGAS.stripZ + 0.62]} s={[3.6, 1.3]} glow={0.33} />
    {/* FOREGROUND: street lamps + slot machines */}
    {[VEGAS.lampL, VEGAS.lampR].map((p, i) => <group key={i}><M m={m.dark} p={[p[0], 1.9, p[2]]} s={[0.09, 3.8, 0.09]} /><M m={m.dark} p={[p[0], 3.75, p[2] - 0.35]} s={[0.7, 0.08, 0.08]} /><Bulb m={m} p={[p[0], 3.68, p[2] - 0.62]} s={0.15} /><Glow c="#ffe6b0" p={[p[0], 3.68, p[2] - 0.62]} s={1.0} o={0.175} /></group>)}
    {[-6.5, -5.4].map((x, i) => <group key={'s' + i}><M m={m.purpleD} p={[x, 0.95, 2.6]} s={[0.85, 1.9, 0.75]} /><mesh geometry={plane} material={m.purpleL} position={[x, 1.3, 2.99]} scale={[0.5, 0.5, 1]} /><Bulb m={m} p={[x, 1.95, 2.45]} s={0.09} /></group>)}
  </group>
);
const Palm: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh geometry={cyl} material={m.darkWood} position={[0.06, 1.1, 0]} rotation={[0, 0, -0.12]} scale={[0.13, 2.2, 0.13]} />
    <group position={[0.22, 2.2, 0]}>
      {Array.from({length: 7}, (_, k) => <mesh key={k} geometry={plane} material={m.feltD} rotation={[0.1, (k / 7) * Math.PI * 2, 0.18]} position={[0.35, 0, 0]} scale={[0.9, 0.3, 1]} />)}
    </group>
  </group>
);

// =====================================================================================================
// 9 & 10 — CASINO (table · bet)
// =====================================================================================================
export const CasinoSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, f, shot = 'table'}) => (
  <group position={[CASINO.cx, 0, 0]}>
    <Room m={m} w={CASINO.w} h={CASINO.h} d={CASINO.d} wall={m.carpet} floor={m.carpet} />
    <LightRig p={{ambient: {c: '#2a2438', i: 0.126}, key: {c: '#ffcf8a', i: 39.9, pos: [CASINO.lamp[0], CASINO.lamp[1] - 0.7, CASINO.lamp[2] + 0.1], angle: 0.75, penumbra: 0.95, dist: 8}, rim: {c: '#ff5ec0', i: 14.28, pos: [CASINO.wheelPoster[0] + 0.4, 2.4, CASINO.wheelPoster[2] + 0.4], dist: 10}}} />
    {/* BACK: other tables (dim) + royal poster + pillars */}
    {[CASINO.tableBG_L, CASINO.tableBG_R].map((p, i) => <group key={i} position={[p[0], 0, p[2]]}><mesh geometry={cyl} material={m.feltD} position={[0, 0.85, 0]} scale={[1.3, 0.14, 0.95]} /><M m={m.purpleD} p={[0, 0.42, 0]} s={[2.4, 0.8, 1.7]} /></group>)}
    {[-5.4, 5.4].map((x, i) => <M key={'pil' + i} m={m.marble} p={[x, 2.6, 1.2]} s={[0.5, 5.2, 0.5]} />)}
    <NeonPanel mat={m.neonRoyal} color={FX.neonGold} p={CASINO.wheelPoster} s={[2.8, 1.0]} glow={0.275} />
    {/* MID: the blackjack table (half-round felt on a body) */}
    <group position={[CASINO.table[0], 0, CASINO.table[2]]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.0, 1.0, 1]} />
      <mesh geometry={cyl} material={m.felt} position={[0, 0.86, 0]} scale={[CASINO.tableR, 0.18, 1.08]} />
      <M m={m.purpleD} p={[0, 0.42, 0]} s={[2.9, 0.84, 1.9]} />
      <mesh geometry={plane} material={m.sign([{t: 'BLACKJACK', col: FX.gold, k: 1}, {t: 'PAYS 3 : 2', col: FX.cream, k: 0.7}], {bg: FX.felt, bd: FX.felt, w: 512, h: 200})} position={[0, 0.955, 0.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.0, 0.44, 1]} />
      {/* chips (grow in 3 stages on [bet]) */}
      {shot === 'bet'
        ? (() => {
            const local = f / 30 - R.bet;
            const g1 = Math.min(1, Math.max(0, local / 2.0)), g2 = Math.min(1, Math.max(0, (local - 1.6) / 2.0)), g3 = Math.min(1, Math.max(0, (local - 3.2) / 2.0));
            const bx = CASINO.chips[0] - CASINO.table[0], bz = CASINO.chips[2] - CASINO.table[2];
            return <>
              <ChipStack m={m} p={[bx - 0.46, 0.955, bz]} n={Math.max(1, Math.round(4 * g1))} sc={0.95} />
              <ChipStack m={m} p={[bx, 0.955, bz + 0.25]} n={Math.max(1, Math.round(6 * g2))} sc={1.0} />
              <ChipStack m={m} p={[bx + 0.46, 0.955, bz - 0.05]} n={Math.max(1, Math.round(8 * g3))} sc={1.05} />
            </>;
          })()
        : <><ChipStack m={m} p={[CASINO.chips[0] - CASINO.table[0] - 0.3, 0.955, CASINO.chips[2] - CASINO.table[2]]} n={4} /><ChipStack m={m} p={[CASINO.chips[0] - CASINO.table[0], 0.955, CASINO.chips[2] - CASINO.table[2] + 0.2]} n={6} /></>}
      {/* cards: A and 10 side by side, flat on the felt */}
      <CardsRow m={m} p={[CASINO.cards[0] - CASINO.table[0] - 0.1, 0.965, CASINO.cards[2] - CASINO.table[2] - 0.1]} />
    </group>
    {/* pendant lamp over the table + light pool */}
    <M m={m.dark} p={[CASINO.lamp[0], CASINO.lamp[1], CASINO.lamp[2]]} s={[0.05, 1.3, 0.05]} />
    <mesh geometry={cone} material={m.gold} position={[CASINO.lamp[0], CASINO.lamp[1] - 0.75, CASINO.lamp[2]]} scale={[0.55, 0.56, 0.55]} />
    <Bulb m={m} p={[CASINO.lamp[0], CASINO.lamp[1] - 1.05, CASINO.lamp[2]]} s={0.13} />
    <Glow c="#ffcf8a" p={[CASINO.table[0], 0.98, CASINO.table[2]]} s={3.2} o={0.15} r={[-Math.PI / 2, 0, 0]} />
  </group>
);

// =====================================================================================================
// 11 — CASINO EXIT (win): Fred holds the cash, $27,000 glowing
// =====================================================================================================
export const CasinoExitSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[CASINO_EXIT.cx, 0, 0]}>
    <Room m={m} w={CASINO_EXIT.w} h={CASINO_EXIT.h} d={CASINO_EXIT.d} wall={m.carpet} floor={m.carpet} />
    <LightRig p={{ambient: {c: '#2a2438', i: 0.134}, key: {c: '#ffd9a0', i: 33.6, pos: [CASINO_EXIT.sign27[0] + 0.6, 3.2, CASINO_EXIT.sign27[2] + 2.2], angle: 0.8, dist: 12}, rim: {c: '#ff5ec0', i: 16.8, pos: [-3, 2.4, 2.4], dist: 14}}} />
    {/* exit door + neon */}
    <M m={m.purpleD} p={[CASINO_EXIT.door[0], 1.5, CASINO_EXIT.door[2]]} s={[1.7, 3.0, 0.2]} />
    <NeonPanel mat={m.neonCasino} color={FX.neonBlue} p={[CASINO_EXIT.door[0], 3.4, CASINO_EXIT.door[2] + 0.14]} s={[1.7, 0.6]} glow={0.275} />
    {/* the golden $27,000 sign — framed fully in the win take */}
    <group position={CASINO_EXIT.sign27}>
      <mesh geometry={box} material={m.dark} scale={[1.9, 1.1, 0.12]} />
      <mesh geometry={plane} material={m.gold27} position={[0, 0, 0.07]} scale={[1.8, 1.0, 1]} />
      <Glow c={FX.neonGold} p={[0, 0, 0.16]} s={2.6} o={0.225} />
    </group>
    {/* chip towers on a side table */}
    <M m={m.purpleD} p={[2.4, 0.5, 6.6]} s={[1.4, 1.0, 0.9]} />
    <M m={m.darkWood} p={[2.4, 1.02, 6.6]} s={[1.5, 0.06, 1.0]} />
    <ChipStack m={m} p={[2.1, 1.06, 6.6]} n={8} />
    <ChipStack m={m} p={[2.7, 1.06, 6.6]} n={6} />
  </group>
);

// =====================================================================================================
// 12 — RUNWAY MORNING (monday): refuel + takeoff at dawn
// =====================================================================================================
export const RunwayMorningSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'golden'}) => (
  <group position={[RUNWAY_M.cx, 0, 0]}>
    <Ground m={m} w={70} d={54} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    <LightRig p={{ambient: {c: '#4a3a2c', i: 0.126}, key: {c: '#ffcf8a', i: 29.4, pos: [7, 5, 5], angle: 0.9, dist: 30}, rim: {c: '#ffd0a0', i: 14.28, pos: [-8, 3, -6], dist: 26}}} />
    {Array.from({length: 12}, (_, i) => <M key={i} m={m.cream} p={[i * 2.0 - 12, 0.012, 12]} s={[0.9, 0.01, 0.14]} />)}
    {[-8, -4, 0, 4, 8].map((x, i) => <><Bulb key={'l' + i} m={m} p={[x, 0.2, 15.5]} s={0.09} /><Bulb key={'r' + i} m={m} p={[x, 0.2, 8.5]} s={0.09} /></>)}
    {/* control tower in the background */}
    <mesh geometry={cyl} material={m.concrete} position={[RUNWAY_M.tower[0], 3.4, RUNWAY_M.tower[2]]} scale={[1.0, 6.8, 1.0]} />
    <M m={m.concreteD} p={[RUNWAY_M.tower[0], 6.9, RUNWAY_M.tower[2]]} s={[2.2, 0.4, 2.2]} />
    <M m={m.windGlass} p={[RUNWAY_M.tower[0], 7.1, RUNWAY_M.tower[2] + 1.0]} s={[1.8, 0.9, 0.1]} />
    {/* the plane + fuel truck + hose */}
    <Plane m={m} p={RUNWAY_M.plane} ry={-0.35} s={RUNWAY_M.planeS} lights />
    <group position={RUNWAY_M.fuelTruck}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.4, 0.7, 1]} />
      <M m={m.orange} p={[0, 0.62, 0]} s={[2.2, 1.24, 1.1]} />
      <M m={m.orangeD} p={[0, 1.4, 0]} s={[2.2, 0.28, 1.12]} />
      <mesh geometry={cyl} material={m.steel} position={[0, 0.7, 0.8]} rotation={[Math.PI / 2, 0, 0]} scale={[0.4, 1.4, 0.4]} />
      <M m={m.dark} p={[-0.8, 1.15, 0]} s={[0.5, 0.4, 1.0]} r={[0, 0, -0.2]} />
      {[[-0.7, 0.5], [0.7, 0.5], [-0.7, -0.5], [0.7, -0.5]].map(([x, z], i) => <M key={i} m={m.dark} p={[x, 0.36, z]} s={[0.34, 0.34, 0.24]} r={[Math.PI / 2, 0, 0]} />)}
    </group>
    {tubeBetween([RUNWAY_M.fuelTruck[0] + 1.0, 0.9, RUNWAY_M.fuelTruck[2] - 0.4], [RUNWAY_M.plane[0] + 1.0, 1.1, RUNWAY_M.plane[2] + 0.7], 0.06, m.dark)}
    <Crate m={m} p={[-3.5, 0, 7.5]} s={0.9} ry={0.3} h={0.62} />
  </group>
);

// =====================================================================================================
// 14 — CARGO HUB (boom): $11,000,000 cheque + coin rain over the desk, growing fleet
// =====================================================================================================
export const CargoHubSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, f, tod = 'day'}) => {
  const local = f / 30;
  return (
  <group position={[CARGO.cx, 0, 0]}>
    <Room m={m} w={CARGO.w} h={CARGO.h} d={CARGO.d} wall={m.concrete} floor={m.steelFloor} />
    <LightRig p={{hemi: {c: '#fff2dc', g: '#2a2a30', i: 0.168}, key: {c: '#ffe0b0', i: 23.1, pos: [2.4, 4.0, 5.0], angle: 0.85, dist: 20}, rim: {c: '#9ab6ff', i: 10.92, pos: [-4, 3, 1.0], dist: 22}}} />
    <M m={m.steel} p={[0, 3.6, -0.05]} s={[CARGO.w, 0.4, 0.6]} />
    {/* BACKGROUND: fleet of planes + hangar bays */}
    <Plane m={m} p={CARGO.planeL} ry={-1.2} s={0.85} />
    <Plane m={m} p={CARGO.planeR} ry={-1.9} s={0.85} />
    <M m={m.concreteD} p={[-12, 2.4, -1.0]} s={[4, 4.8, 2]} />
    <M m={m.concreteD} p={[12, 2.4, -1.0]} s={[4, 4.8, 2]} />
    {/* MID: vans + boxes */}
    <Van m={m} p={CARGO.vanL} ry={-1.4} /><Van m={m} p={CARGO.vanR} ry={-1.7} />
    <Crate m={m} p={[-1.5, 0, 8.0]} s={1.0} ry={0.2} h={0.7} /><Crate m={m} p={[1.6, 0, 8.1]} s={0.85} ry={-0.3} h={0.6} />
    {/* desk + the huge cheque resting on it (bottom edge on the desk, tilted to camera) */}
    <M m={m.darkWood} p={[CARGO.desk[0], CARGO.deskTop - 0.05, CARGO.desk[2]]} s={[CARGO.deskW, 0.1, CARGO.deskD]} />
    <M m={m.darkWood} p={[CARGO.desk[0] - CARGO.deskW / 2 + 0.12, 0.4, CARGO.desk[2]]} s={[0.12, 0.8, CARGO.deskD]} />
    <M m={m.darkWood} p={[CARGO.desk[0] + CARGO.deskW / 2 - 0.12, 0.4, CARGO.desk[2]]} s={[0.12, 0.8, CARGO.deskD]} />
    <group position={[CARGO.desk[0], 0, CARGO.desk[2] + 0.12]} rotation={[CARGO.checkTilt, 0, 0]}>
      <mesh geometry={box} material={m.dark} position={[0, 0.44, -0.03]} scale={[2.06, 1.0, 0.05]} />
      <mesh geometry={plane} material={m.check} position={[0, 0.44, 0]} scale={[1.98, 0.92, 1]} />
    </group>
    {/* coin rain */}
    {Array.from({length: 16}, (_, i) => <Coin m={m} key={i} i={i} t={local} />)}
  </group>
  );
};
const Coin: React.FC<{m: FedexMats; i: number; t: number}> = ({m, i, t}) => {
  const ph = (t * 0.9 + i * 0.27) % 1, y = 5.4 - ph * 4.8, x = ((i * 53) % 11) - 5.5, z = 4.2 + ((i * 37) % 5);
  return <mesh geometry={cyl} material={m.gold} position={[x, Math.max(0.05, y), z]} rotation={[t * 4 + i, 0, Math.PI / 2]} scale={[0.14, 0.03, 0.14]} />;
};

// =====================================================================================================
// 15 — WORLD MAP (empire): floating glowing globe in a dark glass command room
// =====================================================================================================
export const WorldMapSet: React.FC<{m: FedexMats; f: number}> = ({m, f}) => {
  const spin = f / 30 * 0.18;
  const arcs: [V3, V3, V3][] = [
    [[0.4, 0.6, 1.5], [0.9, 2.4, 1.5], [2.0, 0.9, -0.4]],
    [[-1.5, 0.4, 1.1], [-0.6, 2.6, 1.4], [1.4, 1.5, 1.4]],
    [[1.6, -0.4, 0.7], [0.6, 1.6, 2.0], [-0.9, 1.3, -1.4]],
    [[0.1, 1.7, 0.5], [1.0, 2.4, 0.8], [1.8, 0.3, 1.1]],
    [[-1.2, 1.1, -0.6], [0.2, 2.2, -0.8], [1.2, 1.0, -1.2]],
  ];
  return (
  <group position={[WORLD.cx, 0, 0]}>
    <Room m={m} w={WORLD.w} h={WORLD.h} d={WORLD.d} wall={m.night} floor={m.carpet} />
    <LightRig p={{ambient: {c: '#2a3560', i: 0.147}, key: {c: '#8fb6ff', i: 33.6, pos: [WORLD.globe[0] + 1, 5.5, WORLD.globe[2] + 4], angle: 0.9, penumbra: 0.9, dist: 14}, rim: {c: '#ff8a3d', i: 16.8, pos: [WORLD.globe[0] - 4, 3.0, WORLD.globe[2] - 2], dist: 18}}} />
    {/* command-room glass walls + towers */}
    <M m={m.darkGlass} p={[-WORLD.w / 2 + 0.5, 2.6, 2.0]} s={[0.1, 5.2, 8]} />
    <M m={m.darkGlass} p={[WORLD.w / 2 - 0.5, 2.6, 2.0]} s={[0.1, 5.2, 8]} />
    {[WORLD.towerL, WORLD.towerR].map((p, i) => <group key={i} position={p}><M m={m.nightL} p={[0, 3.4, 0]} s={[2.0, 6.8, 2.0]} />{Array.from({length: 6}, (_, r) => <mesh key={r} geometry={plane} material={m.lampGlow} position={[0, 0.8 + r * 1.1, 1.01]} scale={[1.4, 0.14, 1]} />)}</group>)}
    {/* the hero globe, floating + slowly spinning */}
    <group position={WORLD.globe}>
      <mesh geometry={sph} material={m.world} rotation={[0.32, spin, 0]} scale={WORLD.globeR} />
      <Glow c="#4a90d8" p={[0, 0, 0]} s={WORLD.globeR * 2.6} o={0.09} depthTest={false} />
      {arcs.map(([a, m2, b], i) => <RouteArc key={i} m={m} a={a} mid={m2} b={b} />)}
      {[[0.0, 0.98, 0.04], [0.4, 0.9, 0.05], [-0.3, 0.94, 0.05]].map(([x, y, s], i) => <mesh key={'p' + i} geometry={sph} material={m.orange} position={[x * WORLD.globeR, y * WORLD.globeR, 0.3 * WORLD.globeR]} scale={0.12} />)}
      <mesh geometry={carpetStand} material={m.dark} position={[0, -WORLD.globeR - 0.7, 0]} />
    </group>
  </group>
  );
};
const carpetStand = new THREE.CylinderGeometry(0.35, 0.55, 1.4, 20);
const RouteArc: React.FC<{m: FedexMats; a: V3; mid: V3; b: V3}> = ({m, a, mid, b}) => {
  const pts = useMemo(() => {
    const va = new THREE.Vector3(...a).multiplyScalar(WORLD.globeR), vb = new THREE.Vector3(...b).multiplyScalar(WORLD.globeR), vm = new THREE.Vector3(...mid).multiplyScalar(WORLD.globeR);
    const curve = new THREE.QuadraticBezierCurve3(va, vm, vb);
    return curve.getPoints(18);
  }, [a, b, mid]);
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.035, 6, false), [pts]);
  const mp = pts[Math.floor(pts.length / 2)];
  return (<>
    <mesh geometry={geo} material={m.orange} />
    <Glow c="#ff8a3d" p={[mp.x, mp.y, mp.z]} s={0.5} o={0.3} />
  </>);
};

// =====================================================================================================
// 16 — RUNWAY SUNSET (end): silhouette + plane climbing at golden hour
// =====================================================================================================
export const RunwaySunsetSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, f, tod = 'golden'}) => (
  <group position={[RUNWAY_S.cx, 0, 0]}>
    <Ground m={m} w={70} d={54} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    <LightRig p={{ambient: {c: '#5a4a3a', i: 0.126}, key: {c: '#ffb46c', i: 27.3, pos: [8, 4, 6], angle: 0.95, dist: 34}, rim: {c: '#ffd6b0', i: 15.12, pos: [-9, 3, -8], dist: 30}}} />
    {Array.from({length: 12}, (_, i) => <M key={i} m={m.cream} p={[i * 2.0 - 12, 0.012, 12]} s={[0.9, 0.01, 0.14]} />)}
    {[-8, -4, 0, 4, 8].map((x, i) => <><Bulb key={'l' + i} m={m} p={[x, 0.2, 15.5]} s={0.09} /><Bulb key={'r' + i} m={m} p={[x, 0.2, 8.5]} s={0.09} /></>)}
    <M m={m.purple} p={[RUNWAY_S.sign[0], 1.7, RUNWAY_S.sign[2]]} s={[4.0, 2.6, 0.3]} />
    <mesh geometry={plane} material={m.fedex} position={[RUNWAY_S.sign[0], RUNWAY_S.sign[1] + 1.2, RUNWAY_S.sign[2] + 0.18]} scale={[3.4, 1.6, 1]} />
    <Plane m={m} p={RUNWAY_S.plane} ry={-0.5} s={0.8} climb={Math.sin(f / 30 * 0.4) * 0.4} ground={false} lights />
  </group>
);
