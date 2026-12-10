// Custom 1973 sets & hero props for 11_fedex (Fred Smith / the Las Vegas blackjack gamble).
// Every environment is a self-contained open-top diorama (ground, back wall, side wings, hero props, signage).
// Same flat-toon language as the engine kits: MeshToon + LOOK palette, procedural canvas paint, chunky simple volumes.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawWood, drawAsphalt, drawSidewalk, drawBrick} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {FX, HOOK, OFFICE, AIRFIELD, INVOICE, BANK, BOARDROOM, VEGAS, CASINO, CASINO_EXIT, RUNWAY_M, CARGO, WORLD, RUNWAY_S} from './layout';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------- shared geometry ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20);
const sph = new THREE.SphereGeometry(1, 20, 14);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 28);
const cone = new THREE.ConeGeometry(1, 1, 16);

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
  const tot = lines.reduce((a, l) => a + (l.k ?? 1), 0); let y = h * 0.9 * 0 + h * 0.5 - (tot * 0) ; y = h * 0.12;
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
  const c = cv(768, 384), g = c.getContext('2d')!; g.fillStyle = '#eef4ff'; g.fillRect(0, 0, 768, 384);
  g.lineWidth = 12; g.strokeStyle = FX.purple; g.strokeRect(10, 10, 748, 364);
  g.fillStyle = FX.purple; g.fillRect(10, 10, 748, 76); g.fillStyle = FX.cream; g.textAlign = 'center';
  g.font = `900 40px ${FONT}`; g.fillText('INVESTOR CHEQUE', 384, 60);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `900 26px ${FONT}`; g.fillText('PAY TO: FEDEX CORP.', 44, 150);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.font = `900 92px ${FONT}`; g.fillText('$11,000,000', 384, 258);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `600 26px ${FONT}`; g.fillText('ELEVEN MILLION DOLLARS', 44, 330);
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(300, 350); g.lineTo(720, 350); g.stroke();
  return tex(c);
};
const passbookTex = () => {
  const c = cv(512, 360), g = c.getContext('2d')!; g.fillStyle = '#0f2a1a'; g.fillRect(0, 0, 512, 360);
  g.fillStyle = '#0a1f13'; g.fillRect(0, 0, 512, 60); g.fillStyle = '#7CFC9B'; g.font = `900 26px ${FONT}`; g.textAlign = 'left'; g.fillText('BALANCE', 24, 40);
  g.fillStyle = '#7CFC9B'; g.font = `900 120px ${FONT}`; g.textAlign = 'right'; g.fillText('$5,000', 492, 240);
  g.font = `900 30px ${FONT}`; g.fillStyle = '#ff8a7a'; g.textAlign = 'left'; g.fillText('REQUIRED: $24,000', 24, 320);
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
const worldTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const og = g.createLinearGradient(0, 0, 0, 512); og.addColorStop(0, '#12304e'); og.addColorStop(0.5, '#1a4a74'); og.addColorStop(1, '#12304e');
  g.fillStyle = og; g.fillRect(0, 0, 1024, 512);
  const land = (cx: number, cy: number, rx: number, ry: number, seed: number) => {
    g.beginPath();
    for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2; const w = 1 + 0.22 * Math.sin(i * 1.7 + seed) + 0.12 * Math.sin(i * 3.3 + seed * 2); g.lineTo(cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w); }
    g.closePath(); g.fillStyle = '#3f8f5a'; g.fill(); g.strokeStyle = '#2f6f46'; g.lineWidth = 3; g.stroke();
  };
  land(175, 150, 75, 62, 1.1);   // North America
  land(215, 300, 42, 72, 2.3);   // South America
  land(305, 120, 28, 20, 0.7);   // Greenland
  land(505, 150, 42, 34, 1.9);   // Europe
  land(535, 300, 58, 78, 3.1);   // Africa
  land(760, 165, 120, 74, 2.7);  // Asia
  land(840, 335, 46, 30, 1.3);   // Australia
  land(892, 178, 26, 16, 0.9);   // Japan
  g.fillStyle = 'rgba(240,248,255,.75)'; g.fillRect(0, 0, 1024, 22); g.fillRect(0, 490, 1024, 22);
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
  if (kind === 'night') { g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 70; i++) g.fillRect((i * 137) % 1024, (i * 71) % 240, 2, 2); }
  else if (kind === 'golden') { g.fillStyle = 'rgba(255,230,180,.6)'; for (let i = 0; i < 6; i++) { const x = 80 + i * 160, y = 120 + (i % 3) * 30; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 30, y, 40, 12, 0, 0, 7); g.fill(); } } }
  else { g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 8; i++) { const x = (i * 173) % 1024, y = 90 + (i * 53) % 120; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 22, y, 34, 11, 0, 0, 7); g.fill(); } } }
  const t = tex(c, true); t.repeat.set(2, 1); return t;
};

// ---------- materials ----------
function useFedexMats() {
  return useMemo(() => {
    const asph = drawAsphalt('#3a3a42'); asph.repeat.set(8, 8);
    const walk = drawSidewalk('#6a6660'); walk.repeat.set(6, 6);
    const woodFloor = drawWood('#8a5a34', {planks: 5, seed: 7}); woodFloor.repeat.set(5, 5);
    const carpet = drawBrick('#2a2440', '#3a3450'); carpet.repeat.set(8, 8);
    const signCache = new Map<string, THREE.Material>();
    const signMat = (lines: {t: string; col?: string; k?: number}[], o: {bg?: string; bd?: string; w?: number; h?: number} = {}) => {
      const key = JSON.stringify([lines, o]); if (!signCache.has(key)) signCache.set(key, new THREE.MeshToonMaterial({gradientMap: ramp, map: plaqueTex(lines, o), side: THREE.DoubleSide}));
      return signCache.get(key)!;
    };
    return {
      purple: lookToon({color: FX.purple}), purpleD: lookToon({color: FX.purpleD}), orange: lookToon({color: FX.orange}), orangeD: lookToon({color: FX.orangeD}),
      cream: lookToon({color: FX.cream}), white: lookToon({color: '#f4f4f2'}), steel: lookToon({color: FX.steel}), steelD: lookToon({color: FX.steelD}),
      dark: lookToon({color: '#2a2430'}), night: lookToon({color: FX.night}), glass: new THREE.MeshBasicMaterial({color: '#bcd6ea', transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide}),
      windGlass: new THREE.MeshBasicMaterial({color: '#8fb6dc', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.7, 1.0)}),
      lampGlow: new THREE.MeshBasicMaterial({color: '#fff0c8', transparent: true, opacity: 0.5, depthWrite: false}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.28, depthWrite: false}),
      felt: lookToon({color: FX.felt}), gold: lookToon({color: FX.gold, emissive: '#3a2406'}), cash: lookToon({color: '#7bd88a', emissive: '#123' }),
      chipR: lookToon({color: '#c8342a'}), chipG: lookToon({color: '#2f8a4a'}), chipB: lookToon({color: '#2a5f9a'}), chipW: lookToon({color: '#f4f2ea'}),
      runway: lookToon({map: asph}), asphalt: lookToon({map: asph}), sidewalk: lookToon({map: walk}), wood: lookToon({map: woodFloor}), carpet: lookToon({map: carpet}),
      brick: lookToon({map: drawBrick('#a84a2a', '#cdbb98')}), concrete: lookToon({color: '#9aa0a8'}), concreteD: lookToon({color: '#6b7078'}),
      fedex: new THREE.MeshToonMaterial({gradientMap: ramp, map: fedexLogo()}),
      invoice: new THREE.MeshBasicMaterial({map: invoiceTex(), side: THREE.DoubleSide}),
      check: new THREE.MeshBasicMaterial({map: checkTex(), side: THREE.DoubleSide}),
      passbook: new THREE.MeshBasicMaterial({map: passbookTex(), side: THREE.DoubleSide}),
      usaMap: new THREE.MeshBasicMaterial({map: usaMapTex(), side: THREE.DoubleSide}),
      world: new THREE.MeshToonMaterial({gradientMap: ramp, map: worldTex()}),
      neonVegas: new THREE.MeshBasicMaterial({map: neonTex('LAS VEGAS', FX.neonPink), side: THREE.DoubleSide}),
      neonCasino: new THREE.MeshBasicMaterial({map: neonTex('CASINO', FX.neonBlue), side: THREE.DoubleSide}),
      neonRoyal: new THREE.MeshBasicMaterial({map: neonTex('ROYALE', FX.gold), side: THREE.DoubleSide}),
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
    <mesh position={[0, 55, 10]} material={night ? m.skyNight : tod === 'golden' ? m.skyGold : m.skyDay}><cylinderGeometry args={[180, 180, 150, 40, 1, true]} /></mesh>
    <mesh position={[0, 128, 10]} rotation={[Math.PI / 2, 0, 0]} material={night ? m.skyCapNight : m.skyCap}><circleGeometry args={[180, 28]} /></mesh>
  </group>
);

/** open-top room: floor + back wall + two side walls (all optional) */
const Room: React.FC<{m: FedexMats; cx: number; w: number; h?: number; d?: number; wall?: THREE.Material; floor?: THREE.Material; back?: boolean; sides?: boolean}> =
  ({m, cx, w, h = 5.2, d = 9, wall, floor, back = true, sides = true}) => (
  <group position={[cx, 0, 0]}>
    <mesh geometry={plane} material={floor ?? m.wood} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, d / 2]} scale={[w, d, 1]} receiveShadow />
    {back && <M m={wall ?? m.cream} p={[0, h / 2, -0.75]} s={[w, h, 0.3]} />}
    {sides && <><M m={wall ?? m.cream} p={[-w / 2, h / 2, d / 2 - 0.6]} s={[0.3, h, d]} /><M m={wall ?? m.cream} p={[w / 2, h / 2, d / 2 - 0.6]} s={[0.3, h, d]} /></>}
  </group>
);

/** FedEx cargo plane (simple toon 3-view volume): fuselage + wing + tail + 2 engines + livery */
const Plane: React.FC<{m: FedexMats; p: V3; ry?: number; s?: number; climb?: number; ground?: boolean}> = ({m, p, ry = 0, s = 1, climb = 0, ground = true}) => (
  <group position={[p[0], p[1] + climb, p[2]]} rotation={[0, ry, 0]} scale={s}>
    {ground && <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.6, 1.1, 1]} />}
    {/* fuselage */}
    <M m={m.white} p={[0, 0.9, 0]} s={[5.2, 0.95, 0.95]} />
    <M m={m.purple} p={[0, 0.55, 0]} s={[5.25, 0.16, 0.98]} />
    <M m={m.orange} p={[0, 0.42, 0]} s={[5.25, 0.08, 0.99]} />
    {/* nose */}
    <M m={m.white} p={[2.7, 0.9, 0]} s={[0.7, 0.8, 0.8]} r={[0, 0, Math.PI / 2]} />
    {/* cockpit glass */}
    <M m={m.windGlass} p={[2.55, 1.15, 0]} s={[0.5, 0.3, 0.62]} r={[0, 0, 0.5]} />
    {/* main wing */}
    <M m={m.steel} p={[0, 0.95, 0]} s={[1.5, 0.16, 6.6]} />
    <M m={m.steelD} p={[-0.1, 0.95, 0]} s={[0.5, 0.2, 6.6]} />
    {/* engines */}
    {[-1.9, 1.9].map((z) => <group key={z}><M m={m.steelD} p={[1.1, 0.55, z]} s={[0.7, 0.42, 0.42]} r={[Math.PI / 2, 0, 0]} /><M m={m.night} p={[1.25, 0.55, z]} s={[0.4, 0.32, 0.32]} r={[Math.PI / 2, 0, 0]} /></group>)}
    {/* tail */}
    <M m={m.purple} p={[-2.3, 1.75, 0]} s={[1.1, 1.7, 0.16]} r={[0, 0, -0.28]} />
    <M m={m.steel} p={[-2.5, 1.0, 0]} s={[0.6, 0.16, 2.6]} />
    {/* tail FedEx logo */}
    <mesh geometry={plane} material={m.fedex} position={[-2.62, 1.85, 0.12]} rotation={[0, 0, -0.28]} scale={[0.9, 0.5, 1]} />
    {/* side logo on fuselage */}
    <mesh geometry={plane} material={m.fedex} position={[0.6, 1.05, 0.49]} scale={[1.5, 0.55, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[0.6, 1.05, -0.49]} rotation={[0, Math.PI, 0]} scale={[1.5, 0.55, 1]} />
  </group>
);

/** FedEx delivery van (boxy toon) */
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

const Crate: React.FC<{m: FedexMats; p: V3; s?: number; ry?: number}> = ({m, p, s = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M m={m.cream} p={[0, 0.35, 0]} s={[0.7, 0.7, 0.7]} />
    <mesh geometry={plane} material={m.fedex} position={[0, 0.35, 0.36]} scale={[0.55, 0.4, 1]} />
  </group>
);

const Bulb: React.FC<{m: FedexMats; p: V3; s?: number; col?: string}> = ({m, p, s = 0.1}) => <mesh geometry={sph} material={m.bulb} position={p} scale={s} />;

// ================= HOOK (split: dark runway + neon blackjack table) =================
export const HookSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[HOOK.cx, 0, 0]}>
    <Ground m={m} w={44} d={34} z={6} mat={m.runway} />
    <SkyDome m={m} tod={tod} night />
    {/* dark runway, empty tank */}
    <Plane m={m} p={HOOK.plane} ry={-0.35} s={1.05} />
    {/* fuel drums + empty gauge */}
    <M m={m.orangeD} p={[HOOK.plane[0] + 2.2, 0.5, 5.2]} s={[0.5, 1.0, 0.5]} />
    <M m={m.orangeD} p={[HOOK.plane[0] + 2.9, 0.5, 5.3]} s={[0.5, 1.0, 0.5]} />
    <mesh geometry={plane} material={m.sign([{t: 'FUEL', col: '#ffd27a', k: 1.4}, {t: 'EMPTY', col: '#ff8a7a', k: 1}], {bg: '#1a1420', bd: '#ff8a7a', w: 256, h: 160})} position={[HOOK.plane[0] + 2.5, 1.5, 5.6]} rotation={[0, -0.3, 0]} scale={[1.1, 0.9, 1]} />
    {/* neon blackjack table + $5,000 case */}
    <group position={[HOOK.table[0], 0, HOOK.table[2]]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.9, 1.3, 1]} />
      <M m={m.felt} p={[0, 0.75, 0]} s={[2.2, 0.16, 1.6]} />
      <M m={m.purpleD} p={[0, 0.36, 0]} s={[2.0, 0.72, 1.4]} />
      <mesh geometry={plane} material={m.neonCasino} position={[0, 2.7, -1.4]} scale={[3.0, 1.0, 1]} />
      <mesh geometry={plane} material={m.lampGlow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.84, 0]} scale={[2.6, 1.9, 1]} />
      <CashCase m={m} p={[HOOK.case5k[0] - HOOK.table[0], 0.92, HOOK.case5k[2] - HOOK.table[2]]} />
      {[-0.7, -0.2, 0.5].map((x, i) => <ChipStack key={i} m={m} p={[x, 0.84, 0.4]} n={4 + i} />)}
    </group>
  </group>
);

const CashCase: React.FC<{m: FedexMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.dark} p={[0, 0.13, 0]} s={[0.62, 0.26, 0.42]} />
    <M m={m.gold} p={[0, 0.26, 0]} s={[0.62, 0.02, 0.42]} />
    <M m={m.dark} p={[0, 0.32, 0]} s={[0.16, 0.05, 0.06]} />
    <mesh geometry={plane} material={m.sign([{t: '$5,000', col: FX.cream, k: 1}], {bg: FX.purple, bd: FX.orange, w: 256, h: 128})} position={[0, 0.13, 0.215]} scale={[0.5, 0.22, 1]} />
  </group>
);
const ChipStack: React.FC<{m: FedexMats; p: V3; n: number; sc?: number}> = ({m, p, n, sc = 1}) => (
  <group position={p} scale={sc}>
    {Array.from({length: n}, (_, i) => <M key={i} m={i % 3 === 0 ? m.chipR : i % 3 === 1 ? m.chipG : m.chipB} p={[0, 0.03 + i * 0.045, 0]} s={[0.16, 0.04, 0.16]} />)}
  </group>
);
const CashBundle: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={s}>
    {[0, 1, 2, 3].map((i) => <M key={i} m={m.cash} p={[0, i * 0.05, 0]} s={[0.5, 0.05, 0.28]} />)}
    <M m={m.gold} p={[0, 0.2, 0]} s={[0.52, 0.03, 0.3]} />
  </group>
);

// ================= OFFICE (dream + burn) =================
export const OfficeSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'dream'}) => (
  <group position={[OFFICE.cx, 0, 0]}>
    <Room m={m} cx={0} w={OFFICE.w} h={5.4} d={9} wall={m.cream} floor={m.wood} />
    {/* window with blinds */}
    <M m={m.windGlass} p={[3.2, 2.4, -0.02]} s={[1.6, 1.4, 0.05]} />
    <M m={m.cream} p={[3.2, 2.4, 0.0]} s={[1.7, 0.12, 0.08]} />
    {/* US route map on the wall */}
    <mesh geometry={plane} material={m.usaMap} position={OFFICE.map} scale={[2.3, 1.7, 1]} />
    {/* desk */}
    <M m={m.wood} p={[OFFICE.desk[0], OFFICE.deskTop - 0.05, OFFICE.desk[2]]} s={[2.6, 0.1, 1.3]} />
    <M m={m.wood} p={[OFFICE.desk[0] - 1.1, 0.39, OFFICE.desk[2]]} s={[0.1, 0.78, 1.2]} />
    <M m={m.wood} p={[OFFICE.desk[0] + 1.1, 0.39, OFFICE.desk[2]]} s={[0.1, 0.78, 1.2]} />
    <M m={m.dark} p={[OFFICE.phone[0], OFFICE.phone[1], OFFICE.phone[2]]} s={[0.28, 0.16, 0.22]} />
    {/* stacked bills (burn) */}
    {shots_has(shot, ['burn', 'zero']) && [[0, 0], [0.1, 0.2], [-0.05, 0.35]].map(([dx, dy], i) => (
      <mesh key={i} geometry={box} material={m.sign([{t: 'BILL', col: '#b2391f', k: 1}], {bg: '#f6e0c8', bd: '#b2391f', w: 128, h: 96})} position={[OFFICE.billsLeft[0] + dx, 0.05 + dy, OFFICE.billsLeft[2]]} scale={[0.5, 0.06, 0.35]} />
    ))}
    {shot === 'burn' && <>
      <M m={m.orange} p={[2.0, 0.5, 5.6]} s={[0.5, 1.0, 0.5]} />
      <mesh geometry={plane} material={m.sign([{t: 'FUEL', k: 1}, {t: 'COST', col: '#b2391f', k: 1}], {bg: '#f2e3c0', bd: '#b2391f', w: 256, h: 160})} position={[-3.2, 2.2, -0.1]} scale={[1.2, 0.9, 1]} />
      <mesh geometry={plane} material={m.sign([{t: 'CASH', k: 1}, {t: 'DOWN', col: '#b2391f', k: 1}], {bg: '#f2e3c0', bd: '#b2391f', w: 256, h: 160})} position={[-1.6, 2.2, -0.1]} scale={[1.2, 0.9, 1]} />
    </>}
  </group>
);
const shots_has = (s: string, list: string[]) => list.includes(s);

// ================= AIRFIELD (fleet) =================
export const AirfieldSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[AIRFIELD.cx, 0, 0]}>
    <Ground m={m} w={70} d={50} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    {/* runway centre dashes */}
    {Array.from({length: 8}, (_, i) => <M key={i} m={m.cream} p={[i * 1.6 - 6, 0.011, 12]} s={[0.9, 0.01, 0.12]} />)}
    <Plane m={m} p={AIRFIELD.planeA} ry={-0.5} s={1.15} climb={Math.sin(0) * 0} />
    <Plane m={m} p={AIRFIELD.planeB} ry={-1.1} s={1.0} />
    <Van m={m} p={AIRFIELD.van} ry={-1.3} />
    <Crate m={m} p={[-1.0, 0, 7.6]} s={1.1} ry={0.2} />
    <Crate m={m} p={[1.2, 0, 7.7]} s={0.9} ry={-0.3} />
    <M m={m.purple} p={[0, 1.4, -2.0]} s={[3.4, 2.4, 0.3]} />
    <mesh geometry={plane} material={m.fedex} position={[0, 2.6, -1.85]} scale={[3.0, 1.4, 1]} />
  </group>
);

// ================= INVOICE DESK (zero) =================
export const InvoiceSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[INVOICE.cx, 0, 0]}>
    <Room m={m} cx={0} w={INVOICE.w} h={5.0} d={9} wall={m.concreteD} floor={m.carpet} />
    {/* desk + big invoice */}
    <M m={m.wood} p={[INVOICE.desk[0], INVOICE.deskTop - 0.05, INVOICE.desk[2]]} s={[2.4, 0.12, 1.2]} />
    <M m={m.wood} p={[INVOICE.desk[0] - 1.0, 0.4, INVOICE.desk[2]]} s={[0.12, 0.8, 1.1]} />
    <M m={m.wood} p={[INVOICE.desk[0] + 1.0, 0.4, INVOICE.desk[2]]} s={[0.12, 0.8, 1.1]} />
    <mesh geometry={plane} material={m.invoice} position={INVOICE.invoice} rotation={[-1.2, 0, 0]} scale={[1.6, 2.1, 1]} />
    {/* desk lamp */}
    <M m={m.dark} p={[-1.1, 0.5, 4.2]} s={[0.06, 0.5, 0.06]} />
    <M m={m.dark} p={[-0.9, 0.82, 4.0]} s={[0.4, 0.16, 0.3]} r={[0, 0, 0.5]} />
    <Bulb m={m} p={[-0.8, 0.7, 4.0]} s={0.07} />
  </group>
);

// ================= BANK (bank) =================
export const BankSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[BANK.cx, 0, 0]}>
    <Room m={m} cx={0} w={BANK.w} h={5.6} d={9} wall={m.concrete} floor={m.concrete} back={false} sides={true} />
    {/* marble back wall + vault */}
    <M m={m.concrete} p={[0, 2.8, -0.15]} s={[BANK.w, 5.6, 0.3]} />
    <group position={[BANK.vault[0], 0, BANK.vault[2]]}>
      <M m={m.steel} p={[0, 1.6, 0]} s={[2.6, 3.2, 0.5]} />
      <M m={m.steelD} p={[0, 1.6, 0.3]} s={[2.0, 2.0, 0.2]} r={[Math.PI / 2, 0, 0]} />
      <M m={m.gold} p={[0, 1.6, 0.36]} s={[1.6, 0.18, 0.1]} />
      <M m={m.gold} p={[0, 1.6, 0.36]} s={[0.18, 1.6, 0.1]} />
      <mesh geometry={plane} material={m.sign([{t: 'VAULT', col: FX.cream, k: 1}], {bg: FX.purple, bd: FX.gold, w: 256, h: 96})} position={[0, 3.0, 0.32]} scale={[1.6, 0.5, 1]} />
    </group>
    {/* teller counter + passbook screen */}
    <M m={m.steelD} p={[BANK.counter[0], 0.45, BANK.counter[2]]} s={[2.6, 0.9, 0.9]} />
    <M m={m.concrete} p={[BANK.counter[0], 0.92, BANK.counter[2]]} s={[2.7, 0.06, 1.0]} />
    <mesh geometry={plane} material={m.passbook} position={BANK.passbook} rotation={[-1.05, 0, 0]} scale={[1.3, 1.7, 1]} />
  </group>
);

// ================= BOARDROOM (panic + invest) =================
export const BoardroomSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'panic'}) => (
  <group position={[BOARDROOM.cx, 0, 0]}>
    <Room m={m} cx={0} w={BOARDROOM.w} h={5.4} d={10} wall={m.cream} floor={m.carpet} />
    {/* big window */}
    <M m={m.windGlass} p={BOARDROOM.window} s={[3.4, 2.6, 0.06]} />
    {[0, 1, 2].map((i) => <M key={i} m={m.cream} p={[BOARDROOM.window[0], BOARDROOM.window[1] - 1.3 + i * 1.3, BOARDROOM.window[2] + 0.02]} s={[3.5, 0.12, 0.1]} />)}
    {/* world map on the wall */}
    <mesh geometry={plane} material={m.world} position={BOARDROOM.worldMap} scale={[2.6, 1.3, 1]} />
    {/* long table */}
    <M m={m.wood} p={[BOARDROOM.table[0], BOARDROOM.tableTop - 0.05, BOARDROOM.table[2]]} s={[5.0, 0.12, 2.0]} />
    {[-2.2, 0, 2.2].map((x) => [-0.7, 0.7].map((z) => <M key={`${x}_${z}`} m={m.wood} p={[x, 0.39, BOARDROOM.table[2] + z]} s={[0.14, 0.78, 0.14]} />))}
    {/* chairs */}
    {[[-1.0, 1.9], [0.9, 1.9], [2.4, 2.0]].map(([x, z], i) => <group key={i}><M m={m.dark} p={[x, 0.45, BOARDROOM.table[2] - z]} s={[0.5, 0.06, 0.5]} /><M m={m.dark} p={[x, 0.75, BOARDROOM.table[2] - z - 0.22]} s={[0.5, 0.55, 0.06]} /></group>)}
    {/* door out */}
    <M m={m.wood} p={[BOARDROOM.door[0], 1.1, BOARDROOM.door[2]]} s={[1.1, 2.2, 0.12]} />
    {/* papers on the table (invest) */}
    {shot === 'invest' && <>
      <mesh geometry={plane} material={m.sign([{t: 'FEDEX', col: FX.purple, k: 1}, {t: 'SAVED', col: '#b2391f', k: 0.8}], {bg: '#efe6d0', bd: INK, w: 256, h: 200})} position={[0, 0.81, BOARDROOM.table[2]]} rotation={[-Math.PI / 2, 0, 0.2]} scale={[1.1, 0.9, 1]} />
    </>}
  </group>
);

// ================= VEGAS (vegas) =================
export const VegasSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'day'}) => (
  <group position={[VEGAS.cx, 0, 0]}>
    <Ground m={m} w={60} d={50} z={8} mat={m.asphalt} />
    <SkyDome m={m} tod={tod} night />
    {/* hotel towers with lit windows behind the strip */}
    {[[-16, 11, 3.2], [-8, 15, 3.6], [2, 10, 3.0], [11, 14, 3.4], [20, 9, 3.0], [27, 12, 3.2]].map(([x, h, w], i) => (
      <group key={i} position={[x, 0, -3.6]}>
        <M m={m.night} p={[0, h / 2, 0]} s={[w, h, 2.4]} />
        {Array.from({length: Math.max(2, Math.floor(h / 1.4))}, (_, r) => <mesh key={r} geometry={plane} material={m.lampGlow} position={[0, 0.9 + r * 1.4, 1.21]} scale={[w * 0.62, 0.5, 1]} />)}
      </group>
    ))}
    {/* strip building wall BEHIND the subject (small z) with neon signs on its front face */}
    <M m={m.night} p={[0, 4.0, -1.6]} s={[40, 8, 2]} />
    <mesh geometry={plane} material={m.neonVegas} position={VEGAS.signMain} scale={[6.0, 2.0, 1]} />
    <mesh geometry={plane} material={m.neonCasino} position={[9, 3.4, -0.55]} scale={[4.0, 1.4, 1]} />
    <mesh geometry={plane} material={m.neonRoyal} position={[16, 4.4, -0.55]} scale={[4.0, 1.4, 1]} />
    <mesh geometry={plane} material={m.neonVegas} position={[-12, 3.6, -0.55]} scale={[4.0, 1.4, 1]} />
    {/* street lamps beside Fred */}
    {[[VEGAS.lampL[0], VEGAS.lampL[2]], [VEGAS.lampR[0], VEGAS.lampR[2]]].map(([x, z], i) => <group key={i}><M m={m.dark} p={[x, 1.8, z]} s={[0.08, 3.6, 0.08]} /><Bulb m={m} p={[x, 3.7, z]} s={0.14} /></group>)}
    {/* slot-machine row behind Fred (life) */}
    {[-6, -5, -4].map((x, i) => <group key={i}><M m={m.purpleD} p={[x, 0.9, 2.6]} s={[0.8, 1.8, 0.7]} /><Bulb m={m} p={[x, 1.9, 2.3]} s={0.09} /></group>)}
  </group>
);

// ================= CASINO (table + bet) =================
export const CasinoSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, f, shot = 'table'}) => (
  <group position={[CASINO.cx, 0, 0]}>
    <Room m={m} cx={0} w={CASINO.w} h={5.0} d={9} wall={m.carpet} floor={m.carpet} />
    {/* wheel / royal poster */}
    <mesh geometry={plane} material={m.neonRoyal} position={CASINO.wheelPoster} scale={[3.0, 1.1, 1]} />
    {/* blackjack table (half-round) */}
    <group position={[CASINO.table[0], 0, CASINO.table[2]]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.9, 1.0, 1]} />
      <mesh geometry={cyl} material={m.felt} position={[0, 0.86, 0]} scale={[1.5, 0.14, 1.0]} />
      <M m={m.purpleD} p={[0, 0.42, 0]} s={[2.9, 0.84, 1.9]} />
      <mesh geometry={plane} material={m.sign([{t: 'BLACKJACK', col: FX.gold, k: 1}, {t: 'PAYS 3 : 2', col: FX.cream, k: 0.7}], {bg: FX.felt, bd: FX.felt, w: 512, h: 200})} position={[0, 0.94, 0.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.9, 0.42, 1]} />
      {/* cards (always) + chip stacks that grow through the night on the [bet] beat */}
      <CardFan m={m} p={[CASINO.cards[0] - CASINO.table[0], CASINO.cards[1], CASINO.cards[2] - CASINO.table[2]]} />
      {shot === 'bet'
        ? (() => {
            const local = f / 30 - R.bet;            // seconds into the beat
            const g1 = Math.min(1, Math.max(0, local / 2.0));
            const g2 = Math.min(1, Math.max(0, (local - 1.6) / 2.0));
            const g3 = Math.min(1, Math.max(0, (local - 3.2) / 2.0));
            const bx = CASINO.chips[0] - CASINO.table[0], bz = CASINO.chips[2] - CASINO.table[2];
            return <>
              <ChipStack m={m} p={[bx - 0.5, 0.93, bz]} n={Math.max(1, Math.round(4 * g1))} sc={0.9} />
              <ChipStack m={m} p={[bx, 0.93, bz + 0.25]} n={Math.max(1, Math.round(6 * g2))} sc={0.95} />
              <ChipStack m={m} p={[bx + 0.5, 0.93, bz - 0.05]} n={Math.max(1, Math.round(8 * g3))} sc={1.0} />
            </>;
          })()
        : <ChipStack m={m} p={[CASINO.chips[0] - CASINO.table[0], 0.93, CASINO.chips[2] - CASINO.table[2]]} n={6} />}
    </group>
    {/* low hanging lamp over the table */}
    <M m={m.dark} p={[CASINO.lamp[0], CASINO.lamp[1], CASINO.lamp[2]]} s={[0.05, 1.2, 0.05]} />
    <mesh geometry={cone} material={m.gold} position={[CASINO.lamp[0], CASINO.lamp[1] - 0.7, CASINO.lamp[2]]} scale={[0.5, 0.52, 0.5]} />
    <Bulb m={m} p={[CASINO.lamp[0], CASINO.lamp[1] - 0.98, CASINO.lamp[2]]} s={0.12} />
    <mesh geometry={plane} material={m.lampGlow} rotation={[-Math.PI / 2, 0, 0]} position={[CASINO.table[0], 0.93, CASINO.table[2]]} scale={[2.6, 1.8, 1]} />
  </group>
);
const CardFan: React.FC<{m: FedexMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh geometry={plane} material={m.sign([{t: 'A♠ 10♦', col: '#111', k: 1}], {bg: '#fff', bd: '#111', w: 256, h: 160})} rotation={[-Math.PI / 2, 0, 0.1]} scale={[0.5, 0.34, 1]} />
    <mesh geometry={plane} material={m.sign([{t: 'A♠ 10♦', col: '#111', k: 1}], {bg: '#fff', bd: '#111', w: 256, h: 160})} rotation={[-Math.PI / 2, 0, -0.12]} position={[0.16, 0.001, 0]} scale={[0.5, 0.34, 1]} />
  </group>
);

// ================= CASINO EXIT (win) =================
export const CasinoExitSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[CASINO_EXIT.cx, 0, 0]}>
    <Room m={m} cx={0} w={CASINO_EXIT.w} h={5.0} d={9} wall={m.carpet} floor={m.carpet} />
    <M m={m.purpleD} p={[CASINO_EXIT.door[0], 1.4, CASINO_EXIT.door[2]]} s={[1.6, 2.8, 0.2]} />
    <mesh geometry={plane} material={m.neonCasino} position={[CASINO_EXIT.door[0], 3.2, CASINO_EXIT.door[2] + 0.12]} scale={[1.6, 0.6, 1]} />
    <mesh geometry={plane} material={m.sign([{t: '$27,000', col: FX.gold, k: 2.0}, {t: 'FROM $5,000', col: FX.cream, k: 0.9}], {bg: '#1a1230', bd: FX.gold, w: 512, h: 256})} position={CASINO_EXIT.sign27} scale={[1.8, 1.0, 1]} />
    <ChipStack m={m} p={[-1.6, 0.94, 3.6]} n={8} />
    <ChipStack m={m} p={[-0.9, 0.94, 3.7]} n={6} />
    <CashBundle m={m} p={CASINO_EXIT.cash} />
  </group>
);

// ================= RUNWAY MORNING (monday) =================
export const RunwayMorningSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, tod = 'golden'}) => (
  <group position={[RUNWAY_M.cx, 0, 0]}>
    <Ground m={m} w={70} d={54} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    {Array.from({length: 9}, (_, i) => <M key={i} m={m.cream} p={[i * 1.7 - 7, 0.011, 12]} s={[0.9, 0.01, 0.12]} />)}
    <Plane m={m} p={RUNWAY_M.plane} ry={-0.35} s={1.15} />
    {/* fuel truck + hose to the plane */}
    <M m={m.orange} p={[RUNWAY_M.fuelTruck[0], 0.6, RUNWAY_M.fuelTruck[2]]} s={[1.6, 1.2, 0.9]} />
    <M m={m.orangeD} p={[RUNWAY_M.fuelTruck[0], 1.35, RUNWAY_M.fuelTruck[2]]} s={[1.6, 0.3, 0.92]} />
    {[[-0.6, 0.5], [0.6, 0.5], [-0.6, -0.5], [0.6, -0.5]].map(([x, z], i) => <M key={i} m={m.dark} p={[RUNWAY_M.fuelTruck[0] + x, 0.36, RUNWAY_M.fuelTruck[2] + z]} s={[0.34, 0.34, 0.24]} r={[Math.PI / 2, 0, 0]} />)}
    {tubeBetween([RUNWAY_M.fuelTruck[0] + 0.8, 0.8, RUNWAY_M.fuelTruck[2] - 0.6], [RUNWAY_M.plane[0] + 0.9, 1.1, RUNWAY_M.plane[2] + 0.6], 0.07, m.dark)}
  </group>
);

// ================= CARGO HUB (boom) =================
export const CargoHubSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, f, tod = 'day'}) => {
  const local = f / 30;
  return (
  <group position={[CARGO.cx, 0, 0]}>
    <Room m={m} cx={0} w={CARGO.w} h={6.0} d={11} wall={m.concrete} floor={m.concrete} />
    <M m={m.steel} p={[0, 3.4, -0.05]} s={[CARGO.w, 0.4, 0.4]} />
    <Plane m={m} p={CARGO.planeL} ry={-1.2} s={0.85} />
    <Plane m={m} p={CARGO.planeR} ry={-1.9} s={0.85} />
    <Van m={m} p={CARGO.vanL} ry={-1.4} />
    <Van m={m} p={CARGO.vanR} ry={-1.7} />
    <Crate m={m} p={[-1.4, 0, 7.6]} s={1.0} />
    <Crate m={m} p={[1.4, 0, 7.7]} s={0.85} />
    {/* desk + huge cheque */}
    <M m={m.wood} p={[CARGO.desk[0], CARGO.deskTop - 0.05, CARGO.desk[2]]} s={[2.6, 0.12, 1.4]} />
    <M m={m.wood} p={[CARGO.desk[0] - 1.1, 0.4, CARGO.desk[2]]} s={[0.12, 0.8, 1.3]} />
    <M m={m.wood} p={[CARGO.desk[0] + 1.1, 0.4, CARGO.desk[2]]} s={[0.12, 0.8, 1.3]} />
    <mesh geometry={plane} material={m.check} position={CARGO.check} rotation={[-1.15, 0, 0]} scale={[2.4, 1.3, 1]} />
    {/* coin rain */}
    {Array.from({length: 14}, (_, i) => <Coin m={m} key={i} i={i} t={local} />)}
  </group>
  );
};
const Coin: React.FC<{m: FedexMats; i: number; t: number}> = ({m, i, t}) => {
  const cycle = 1.4, ph = (t * 0.9 + i * 0.27) % 1;
  const y = 5.2 - ph * 4.6, x = ((i * 53) % 11) - 5.5, z = 4 + ((i * 37) % 5);
  const spin = t * 4 + i;
  return <mesh geometry={cyl} material={m.gold} position={[x, Math.max(0.05, y), z]} rotation={[spin, 0, Math.PI / 2]} scale={[0.14, 0.03, 0.14]} />;
};

// ================= WORLD MAP (empire) =================
export const WorldMapSet: React.FC<{m: FedexMats; f: number}> = ({m, f}) => {
  const spin = f / 30 * 0.15;
  return (
  <group position={[WORLD.cx, 0, 0]}>
    <Room m={m} cx={0} w={WORLD.w} h={6.0} d={11} wall={m.night} floor={m.carpet} back={true} sides={true} />
    {/* hero globe */}
    <group position={WORLD.globe}>
      <mesh geometry={sph} material={m.world} rotation={[0.3, spin, 0]} scale={WORLD.globeR} />
      <mesh geometry={cyl} material={m.dark} position={[0, -WORLD.globeR - 0.6, 0]} scale={[0.5, 1.2, 0.5]} />
      <mesh geometry={cyl} material={m.gold} position={[0, -WORLD.globeR - 1.3, 0]} scale={[0.9, 0.2, 0.9]} />
      {/* route arcs */}
      {[
        [[0.6, 0.6, 1.4], [1.8, 0.9, -0.6]],
        [[-1.4, 0.5, 1.0], [1.2, 1.4, 1.2]],
        [[1.4, -0.4, 0.6], [-0.8, 1.2, -1.2]],
        [[0.2, 1.6, 0.4], [1.6, 0.2, 1.0]],
      ].map(([a, b], i) => tubeBetween(a as V3, b as V3, 0.05, m.gold, i))}
    </group>
    {/* modern HQ towers */}
    <M m={m.steelD} p={[WORLD.towerL[0], 2.6, WORLD.towerL[2]]} s={[1.6, 5.2, 1.6]} />
    <M m={m.steelD} p={[WORLD.towerR[0], 3.0, WORLD.towerR[2]]} s={[1.6, 6.0, 1.6]} />
    {[1.4, 2.4, 3.4].map((y, i) => <mesh key={i} geometry={plane} material={m.lampGlow} position={[WORLD.towerR[0], y, WORLD.towerR[2] + 0.81]} scale={[1.2, 0.1, 1]} />)}
    <mesh geometry={plane} material={m.sign([{t: 'FEDEX', col: FX.orange, k: 1.4}, {t: 'GLOBAL', col: FX.cream, k: 0.8}], {bg: FX.purple, bd: FX.orange, w: 512, h: 200})} position={[WORLD.towerL[0], 5.6, WORLD.towerL[2] + 0.81]} scale={[1.5, 0.6, 1]} />
  </group>
  );
};

// ================= RUNWAY SUNSET (end) =================
export const RunwaySunsetSet: React.FC<{m: FedexMats; f: number; tod?: Tod}> = ({m, f, tod = 'golden'}) => (
  <group position={[RUNWAY_S.cx, 0, 0]}>
    <Ground m={m} w={70} d={54} z={4} mat={m.runway} />
    <SkyDome m={m} tod={tod} />
    {Array.from({length: 9}, (_, i) => <M key={i} m={m.cream} p={[i * 1.7 - 7, 0.011, 12]} s={[0.9, 0.01, 0.12]} />)}
    {/* plane climbing in the golden sky */}
    <Plane m={m} p={RUNWAY_S.plane} ry={-0.5} s={0.8} climb={Math.sin(f / 30 * 0.4) * 0.4} ground={false} />
    {/* FedEx sign at the airfield edge */}
    <M m={m.purple} p={[-8.0, 1.6, -3.0]} s={[4.0, 2.6, 0.3]} />
    <mesh geometry={plane} material={m.fedex} position={[-8.0, 2.6, -2.85]} scale={[3.4, 1.6, 1]} />
  </group>
);
