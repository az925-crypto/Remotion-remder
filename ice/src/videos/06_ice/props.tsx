// Upgraded high-detail 3D worlds & hero props for 06_ice (Frederic Tudor — Raja Es).
// Rich curved 1800s clipper ship (ExtrudeGeometry hull + billowing sails + rigging + barrels)
// and vibrant Caribbean tropical harbor island (textured beach y=0, wooden pier, colonial cottages,
// curved palm trees with arched fronds, lush jungle hills, thatched tiki ice bar).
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
  for (let i = 0; i < 20; i++) {
    const x = rnd() * 2048, y = 45 + rnd() * 185, sc = 0.65 + rnd() * 1.15;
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

const waterTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#1e6c8c');
  gr.addColorStop(0.5, '#2b86a8');
  gr.addColorStop(1, '#1e6c8c');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 512);
  let s = 41;
  const rnd = () => ((s = (s * 16807 + 13) % 2147483647) / 2147483647);
  for (let i = 0; i < 65; i++) {
    const x = rnd() * 512, y = rnd() * 512, w = 45 + rnd() * 95;
    g.fillStyle = i % 3 === 0 ? 'rgba(220,248,255,0.22)' : 'rgba(14,68,94,0.25)';
    g.beginPath();
    g.ellipse(x, y, w * 0.5, 4 + rnd() * 5, 0, 0, Math.PI * 2);
    g.fill();
  }
  const t = tex(c, true);
  t.repeat.set(16, 16);
  return t;
};

const sandTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#ebd098';
  g.fillRect(0, 0, 512, 512);
  let s = 73;
  const rnd = () => ((s = (s * 16807 + 17) % 2147483647) / 2147483647);
  // Subtle wind-swept sand ripples
  g.strokeStyle = 'rgba(186,142,84,0.26)';
  g.lineWidth = 5;
  for (let y = 16; y < 512; y += 32) {
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) g.quadraticCurveTo(x + 32, y + ((x / 64) % 2 ? 7 : -7), x + 64, y);
    g.stroke();
  }
  // Tiny warm pebbles & sand grain
  for (let i = 0; i < 320; i++) {
    g.fillStyle = i % 3 === 0 ? 'rgba(255,248,224,0.45)' : 'rgba(154,114,64,0.28)';
    g.beginPath();
    g.arc(rnd() * 512, rnd() * 512, 1.5 + rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
  const t = tex(c, true);
  t.repeat.set(4, 4);
  return t;
};

const thatchTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#c89b54';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 18) {
    g.fillStyle = (y / 18) % 2 ? '#b3843e' : '#d6aa62';
    g.fillRect(0, y, 256, 16);
    g.strokeStyle = '#7a5222';
    g.lineWidth = 2;
    for (let x = 4; x < 256; x += 12) {
      g.beginPath();
      g.moveTo(x + ((y / 18) % 2) * 5, y);
      g.lineTo(x + ((y / 18) % 2) * 5 + 3, y + 18);
      g.stroke();
    }
  }
  const t = tex(c, true);
  t.repeat.set(3, 2);
  return t;
};

const awningTex = () => {
  const c = cv(256, 128), g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#fbf2dc' : '#2f7e7a';
    g.fillRect(i * 32, 0, 32, 128);
  }
  g.fillStyle = 'rgba(0,0,0,0.14)';
  g.fillRect(0, 108, 256, 20);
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

const sailTex = (withLogo: boolean) => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#fbf5e4');
  gr.addColorStop(0.55, '#f2e6cb');
  gr.addColorStop(1, '#dfd0b0');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 512);
  // Stitched canvas vertical seams & reefing bands
  g.strokeStyle = 'rgba(138,104,68,0.28)';
  g.lineWidth = 3;
  for (let x = 64; x < 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (const y of [130, 385]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  // Rope-hemmed border
  g.strokeStyle = '#8a5a32'; g.lineWidth = 12; g.strokeRect(8, 8, 496, 496);
  g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(18, 18, 476, 476);
  if (withLogo) {
    g.fillStyle = '#245d66'; g.textAlign = 'center'; g.font = `900 84px ${FONT}`; g.fillText('TUDOR', 256, 200);
    g.fillStyle = '#b2391f'; g.font = `900 72px ${FONT}`; g.fillText('ICE CO.', 256, 286);
    g.fillStyle = INK; g.font = `900 28px ${FONT}`; g.fillText('BOSTON — KARIBIA', 256, 355);
  }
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

// ---------- custom curved 3D geometries (built once) ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10);

/** Curved 1800s clipper ship hull profile extruded across beam (deck top sits flat at y = 0.0) */
const shipHullGeo = (() => {
  const sh = new THREE.Shape();
  // x = length (-3.3 stern .. +3.7 pointed prow), y = height (-1.05 keel .. +0.35 bulwark/quarterdeck)
  sh.moveTo(-2.7, -1.02);
  sh.lineTo(2.4, -1.02);
  sh.quadraticCurveTo(3.35, -0.82, 3.85, 0.22); // sweeping clipper bow!
  sh.lineTo(3.55, 0.26);
  sh.lineTo(2.75, 0.02); // main deck level
  sh.lineTo(-2.15, 0.02);
  sh.lineTo(-2.3, 0.34); // raised quarterdeck stern!
  sh.lineTo(-3.25, 0.38);
  sh.quadraticCurveTo(-3.35, -0.45, -2.7, -1.02);
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {
    depth: 2.38,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 3,
    curveSegments: 10,
  });
  g.translate(0, 0, -1.19);
  g.computeVertexNormals();
  return g;
})();

/** Billowing wind-filled curved square sail (bulges gently toward +z) */
const makeBillowSail = (w: number, h: number, bulge: number) => {
  const g = new THREE.PlaneGeometry(w, h, 14, 10);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const u = (x / w) + 0.5;
    const v = (y / h) + 0.5;
    const z = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * bulge;
    pos.setZ(i, z);
  }
  g.computeVertexNormals();
  return g;
};
const mainSailGeo = makeBillowSail(3.15, 2.35, 0.34);
const topSailGeo = makeBillowSail(2.25, 1.25, 0.22);

/** Curved triangular jib / headsail reaching to the bowsprit */
const jibSailGeo = (() => {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0);
  sh.lineTo(2.45, -0.35);
  sh.quadraticCurveTo(1.2, 1.25, 0, 2.75);
  sh.closePath();
  return new THREE.ShapeGeometry(sh, 10);
})();

/** Arched, drooping palm frond geometry (base at origin, curves outward along +x and droops down) */
const palmFrondGeo = (() => {
  const g = new THREE.PlaneGeometry(1.75, 0.46, 10, 2);
  g.translate(0.875, 0, 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const t = x / 1.75; // 0 at trunk .. 1 at tip
    const taper = Math.sin(Math.pow(t, 0.72) * Math.PI) * 1.15;
    const droop = Math.sin(t * Math.PI * 0.75) * 0.32 - t * t * 0.62;
    pos.setY(i, y * taper);
    pos.setZ(i, droop);
  }
  g.rotateX(-Math.PI / 2);
  g.computeVertexNormals();
  return g;
})();

const tubeBetween = (a: V3, b: V3, r: number, mat: THREE.Material) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={mat} position={va.clone().lerp(vb, 0.5)} quaternion={q} scale={[r, len, r]} />;
};

function useIceMats() {
  return useMemo(() => {
    const planks = drawWood('#9e6f40', {planks: 6, seed: 11});
    planks.repeat.set(10, 10);
    const deckWood = drawWood('#b5844e', {planks: 8, seed: 33});
    deckWood.repeat.set(3, 2);
    const hullWood = drawWood('#5d2e18', {planks: 6, seed: 47});
    hullWood.repeat.set(2, 1);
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
      jungle: lookToon({color: '#2f6d46'}),
      jungleLight: lookToon({color: '#478b56'}),
      water: lookToon({map: waterTex()}),
      waterLagoon: lookToon({color: '#34a2b5', emissive: '#083a48'}),
      waterLight: lookToon({color: '#6ec4d8', emissive: '#0f3d4d'}),
      foam: lookToon({color: '#edf9fc'}),
      saw: new THREE.MeshToonMaterial({gradientMap: ramp, map: sawTex(), side: THREE.DoubleSide}),
      wood: lookToon({color: '#7a4526'}),
      hull: lookToon({map: hullWood}),
      deck: lookToon({map: deckWood}),
      woodFloor: lookToon({map: planks}),
      barnWall: lookToon({map: barnWall}),
      cream: lookToon({color: '#f5ebd2'}),
      coral: lookToon({color: '#e59a74'}),
      mint: lookToon({color: '#92c7b8'}),
      terracotta: lookToon({color: '#b84b2e'}),
      thatch: lookToon({map: thatchTex()}),
      awning: lookToon({map: awningTex(), side: THREE.DoubleSide}),
      stone: lookToon({color: '#4b4e59'}),
      dark: lookToon({color: '#2a222c'}),
      rope: lookToon({color: '#c8a670'}),
      metal: lookToon({color: '#6b7480'}),
      sand: lookToon({map: sandTex()}),
      palm: lookToon({color: '#3a8652', side: THREE.DoubleSide}),
      palmLight: lookToon({color: '#52a360', side: THREE.DoubleSide}),
      trunk: lookToon({color: '#8b5e38'}),
      red: lookToon({color: '#c83424', side: THREE.DoubleSide}),
      gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
      lantern: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.8)}),
      sail: new THREE.MeshToonMaterial({gradientMap: ramp, map: sailTex(true), side: THREE.DoubleSide}),
      sailPlain: new THREE.MeshToonMaterial({gradientMap: ramp, map: sailTex(false), side: THREE.DoubleSide}),
      news: new THREE.MeshToonMaterial({gradientMap: ramp, map: newsTex(), side: THREE.DoubleSide}),
      prisonSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('PENJARA UTANG', 'BANGKRUT · 1820', '#2a222c', '#f6d86c', '#c83424'), side: THREE.DoubleSide}),
      millSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('PABRIK KAYU', 'SERBUK GERGAJI GRATIS!', '#5a321a', '#fbf3e0', '#f2c23a'), side: THREE.DoubleSide}),
      harborSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('MARTINIQUE', 'PELABUHAN KARIBIA · 1806', '#265c5e', '#fbf3e0', '#f2c23a'), side: THREE.DoubleSide}),
      barSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: bannerTex('ES DINGIN!', 'SEGAR · PERTAMA DI KARIBIA', '#b83824', '#fbf3e0', '#f2c23a'), side: THREE.DoubleSide}),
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

/** Lush curved segmented Caribbean palm tree with coconuts & 7 swaying arched fronds */
const CurvedPalm: React.FC<{m: IceMats; p: V3; sc?: number; bend?: number; f?: number}> = ({m, p, sc = 1, bend = 1, f = 0}) => {
  const sway = Math.sin(f * 0.04 + p[0]) * 0.045;
  return (
    <group position={p} scale={sc}>
      {/* 4 tapered angled trunk segments forming a graceful natural curve */}
      <mesh geometry={cyl} material={m.trunk} position={[0.04 * bend, 0.42, 0]} rotation={[0, 0, -0.1 * bend]} scale={[0.17, 0.88, 0.17]} castShadow />
      <mesh geometry={cyl} material={m.trunk} position={[0.15 * bend, 1.2, 0]} rotation={[0, 0, -0.2 * bend]} scale={[0.145, 0.88, 0.145]} castShadow />
      <mesh geometry={cyl} material={m.trunk} position={[0.33 * bend, 1.96, 0]} rotation={[0, 0, -0.26 * bend]} scale={[0.12, 0.86, 0.12]} castShadow />
      <mesh geometry={cyl} material={m.trunk} position={[0.53 * bend, 2.66, 0]} rotation={[0, 0, -0.18 * bend]} scale={[0.095, 0.76, 0.095]} castShadow />
      {/* Crown: coconuts + 7 arched drooping palm fronds */}
      <group position={[0.62 * bend, 3.02, 0]} rotation={[0, 0, sway]}>
        {[[-0.12, -0.1, 0.08], [0.12, -0.12, 0.06], [0, -0.1, -0.12]].map(([cx, cy, cz], i) => (
          <mesh key={'c' + i} geometry={sph} material={m.wood} position={[cx, cy, cz]} scale={0.11} castShadow />
        ))}
        {Array.from({length: 7}, (_, k) => (
          <mesh
            key={'fr' + k}
            geometry={palmFrondGeo}
            material={k % 2 === 0 ? m.palm : m.palmLight}
            rotation={[0.08, (k / 7) * Math.PI * 2 + 0.25, 0.14]}
            castShadow
          />
        ))}
      </group>
    </group>
  );
};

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
    <mesh geometry={plane} material={m.snow} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} scale={[180, 180, 1]} receiveShadow />
    <mesh geometry={plane} material={m.ice} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 6.2]} scale={[26, 14, 1]} receiveShadow />
    {[[-14, -18, 9, 12], [-4, -22, 12, 15], [7, -20, 10, 13], [17, -17, 9, 11]].map(([x, z, r, h], i) => (
      <group key={'mt' + i} position={[x, 0, z]}>
        <mesh geometry={cone} material={m.mtn} position={[0, h * 0.5, 0]} scale={[r, h, r]} />
        <mesh geometry={cone} material={m.snow} position={[0, h * 0.82, 0]} scale={[r * 0.36, h * 0.36, r * 0.36]} />
      </group>
    ))}
    {[
      [-10, -2.5, 1.3], [-7.2, -1.8, 1.15], [-4.5, -2.8, 1.35], [-1.5, -2.2, 1.1],
      [1.8, -2.6, 1.25], [4.6, -1.6, 1.15], [7.5, -2.2, 1.3], [10.2, -1.5, 1.2],
      [-8.5, 2.0, 1.05], [8.5, 2.2, 1.1],
    ].map(([x, z, s], i) => (
      <PineTree key={'pt' + i} m={m} p={[x, 0, z]} sc={s} />
    ))}
    <group position={[-4.8, 0, 1.4]} rotation={[0, 0.25, 0]}>
      <mesh geometry={box} material={m.barnWall} position={[0, 1.3, 0]} scale={[3.4, 2.6, 2.4]} castShadow receiveShadow />
      <mesh geometry={cone} material={m.snow} position={[0, 3.15, 0]} rotation={[0, Math.PI / 4, 0]} scale={[2.9, 1.25, 2.2]} castShadow />
      <mesh geometry={box} material={m.dark} position={[0, 0.9, 1.22]} scale={[0.9, 1.8, 0.05]} />
    </group>
    <mesh geometry={box} material={m.wood} position={[3.8, 0.08, 3.2]} scale={[2.2, 0.16, 3.4]} castShadow receiveShadow />
    <IceBlock m={m} p={[-2.4, 0, 5.1]} sc={0.72} ry={0.2} f={f} />
    <IceBlock m={m} p={[2.6, 0, 5.0]} sc={0.72} ry={-0.18} f={f} />
  </group>
);

// ---------- 3. Rich 3D Open Ocean & Detailed 1800s Clipper Sailing Ship ----------
export const Waves: React.FC<{m: IceMats; f: number; tod?: Tod}> = ({m, f, tod = 'day'}) => (
  <group>
    <SkyBackdrop m={m} tod={tod} />
    {/* Textured ocean plane */}
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 6]} scale={[220, 220, 1]} receiveShadow />
    {/* Distant hazy tropical island silhouettes on the horizon */}
    {[[-24, -28, 12, 5.5], [22, -32, 15, 6.5]].map(([x, z, r, h], i) => (
      <mesh key={'hi' + i} geometry={sph} material={m.mtn} position={[x, -0.4, z]} scale={[r, h, r * 0.6]} />
    ))}
    {/* Rolling wave swells with white sea-foam crests */}
    {[-10, -5.5, -1.8, 2.0, 5.2, 9.2, 13.5].map((z, i) => {
      const wx = Math.sin(f * 0.045 + i * 1.1) * 1.6;
      const wy = -0.24 + Math.cos(f * 0.05 + i) * 0.03;
      return (
        <group key={'wv' + i} position={[wx, wy, z + 4.5]} rotation={[0, 0.05 * Math.sin(f * 0.02 + i), 0]}>
          <mesh geometry={cyl} material={i % 2 ? m.waterLagoon : m.waterLight} rotation={[0, 0, Math.PI / 2]} scale={[0.16, 16 + i * 2, 0.55]} />
          <mesh geometry={box} material={m.foam} position={[0, 0.13, 0.1]} scale={[12 + i * 1.6, 0.035, 0.14]} />
        </group>
      );
    })}
  </group>
);

export const Ship: React.FC<{m: IceMats; p: V3; ry?: number; f: number; cargo?: number; wrapped?: number; sc?: number}> =
  ({m, p, ry = 0, f, cargo = 1, wrapped = 0, sc = 1}) => {
  if (sc <= 0.005) return null;
  const bob = Math.sin(f * 0.05 + p[0]) * 0.045;
  const roll = Math.sin(f * 0.035 + p[0]) * 0.018;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, roll]} scale={sc}>
      {/* Curved extruded clipper hull (planked mahogany + gold waterline trim) */}
      <mesh geometry={shipHullGeo} material={m.hull} castShadow receiveShadow />
      {/* Cream & gold hull trim stripe along front & back sides */}
      {[-1.29, 1.29].map((z) => (
        <group key={'tr' + z}>
          <mesh geometry={box} material={m.gold} position={[0.15, -0.14, z]} scale={[5.6, 0.08, 0.05]} />
          <mesh geometry={box} material={m.cream} position={[0.15, -0.48, z]} scale={[5.3, 0.07, 0.04]} />
          {/* 5 brass-framed portholes along hull */}
          {[-1.7, -0.85, 0, 0.85, 1.7].map((x, i) => (
            <group key={'ph' + i} position={[x, -0.32, z + (z > 0 ? 0.025 : -0.025)]}>
              <mesh geometry={circ} material={m.gold} rotation={[0, z > 0 ? 0 : Math.PI, 0]} scale={0.13} />
              <mesh geometry={circ} material={m.lantern} position={[0, 0, z > 0 ? 0.01 : -0.01]} rotation={[0, z > 0 ? 0 : Math.PI, 0]} scale={0.08} />
            </group>
          ))}
        </group>
      ))}
      {/* Planked flat main deck (top at y = 0.00 so crew feet stand cleanly!) */}
      <mesh geometry={box} material={m.deck} position={[0.25, -0.02, 0]} scale={[5.1, 0.06, 2.34]} receiveShadow />
      {/* Raised stern captain's cabin & glowing stern lantern */}
      <mesh geometry={box} material={m.hull} position={[-2.68, 0.42, 0]} scale={[1.1, 0.56, 2.1]} castShadow />
      <mesh geometry={box} material={m.gold} position={[-2.68, 0.72, 0]} scale={[1.18, 0.06, 2.18]} />
      <mesh geometry={box} material={m.lantern} position={[-3.25, 0.46, 0]} scale={[0.04, 0.28, 1.1]} />
      <mesh geometry={sph} material={m.lantern} position={[-3.38, 0.92, 0]} scale={0.12} />
      {/* Wooden ship steering wheel (helm) on quarterdeck */}
      <group position={[-2.08, 0.55, 0]}>
        <mesh geometry={cyl} material={m.wood} position={[0, -0.2, 0]} scale={[0.06, 0.45, 0.06]} />
        <mesh geometry={cyl} material={m.gold} rotation={[0, 0, Math.PI / 2]} scale={[0.28, 0.05, 0.28]} />
        <mesh geometry={cyl} material={m.dark} rotation={[0, 0, Math.PI / 2]} scale={[0.2, 0.06, 0.2]} />
      </group>
      {/* Deck wooden railings + rope lifelines */}
      {[-1.18, 1.18].map((z) => (
        <group key={'rl' + z}>
          <mesh geometry={box} material={m.wood} position={[0.35, 0.44, z]} scale={[5.0, 0.07, 0.07]} />
          <mesh geometry={box} material={m.rope} position={[0.35, 0.24, z]} scale={[5.0, 0.035, 0.035]} />
          {[-2.0, -1.0, 0, 1.0, 2.0, 2.8].map((x, i) => (
            <mesh key={i} geometry={box} material={m.dark} position={[x, 0.22, z]} scale={[0.07, 0.44, 0.07]} />
          ))}
        </group>
      ))}
      {/* Angled bowsprit spar jutting past the pointed bow */}
      {tubeBetween([2.7, 0.1, 0], [5.1, 0.98, 0], 0.065, m.wood)}
      {/* Hanging iron anchor at bow */}
      <mesh geometry={box} material={m.dark} position={[2.85, -0.25, 1.24]} scale={[0.08, 0.55, 0.08]} />
      <mesh geometry={box} material={m.dark} position={[2.85, -0.48, 1.24]} scale={[0.42, 0.08, 0.08]} />
      {/* White bow wake foam curling at waterline */}
      <mesh geometry={circ} material={m.foam} rotation={[-Math.PI / 2, 0, 0]} position={[3.2, -0.28, 0]} scale={[1.25, 1.55, 1]} />
      <mesh geometry={circ} material={m.foam} rotation={[-Math.PI / 2, 0, 0]} position={[-2.9, -0.28, 0]} scale={[1.4, 1.1, 1]} />

      {/* Tall tapered main mast + crow's nest + yardarms */}
      <mesh geometry={cyl} material={m.wood} position={[0, 2.65, -0.52]} scale={[0.1, 5.3, 0.1]} castShadow />
      {/* Crow's nest lookout basket */}
      <mesh geometry={cyl} material={m.hull} position={[0, 3.65, -0.52]} scale={[0.34, 0.34, 0.34]} castShadow />
      <mesh geometry={cyl} material={m.gold} position={[0, 3.82, -0.52]} scale={[0.36, 0.05, 0.36]} />
      {/* Yardarms (main + topsail) */}
      <mesh geometry={cyl} material={m.wood} position={[0, 3.22, -0.44]} rotation={[0, 0, Math.PI / 2]} scale={[0.06, 3.55, 0.06]} castShadow />
      <mesh geometry={cyl} material={m.wood} position={[0, 0.85, -0.44]} rotation={[0, 0, Math.PI / 2]} scale={[0.05, 3.35, 0.05]} />
      <mesh geometry={cyl} material={m.wood} position={[0, 4.78, -0.44]} rotation={[0, 0, Math.PI / 2]} scale={[0.045, 2.55, 0.045]} castShadow />

      {/* Billowing curved main sail ("TUDOR ICE CO.") + upper topsail + triangular jib */}
      <mesh geometry={mainSailGeo} material={m.sail} position={[0, 2.04, -0.38]} castShadow />
      <mesh geometry={topSailGeo} material={m.sailPlain} position={[0, 4.16, -0.38]} castShadow />
      <mesh geometry={jibSailGeo} material={m.sailPlain} position={[2.25, 1.2, -0.2]} rotation={[0, 0.12, 0]} castShadow />

      {/* Rigging shrouds & forestay cables (kept at mast plane so they frame the sail without crossing the text) */}
      {tubeBetween([0, 5.1, -0.52], [4.95, 0.94, 0], 0.02, m.dark)}
      {tubeBetween([0, 4.7, -0.52], [-2.9, 0.68, 0], 0.02, m.dark)}
      {tubeBetween([0, 3.6, -0.52], [-1.95, 0.44, -0.55], 0.018, m.dark)}
      {tubeBetween([0, 3.6, -0.52], [1.95, 0.44, -0.55], 0.018, m.dark)}

      {/* Fluttering red pennant flag at masthead */}
      <mesh geometry={plane} material={m.red} position={[0.55, 5.2, -0.52]} rotation={[0, Math.sin(f * 0.16) * 0.18, 0]} scale={[1.05, 0.34, 1]} />

      {/* Cargo barrels + ice blocks strapped on deck */}
      {[-2.35, 2.35].map((bx, i) => (
        <group key={'br' + i} position={[bx, 0.28, -0.62]}>
          <mesh geometry={cyl} material={m.wood} scale={[0.25, 0.55, 0.25]} castShadow />
          <mesh geometry={cyl} material={m.dark} position={[0, 0.14, 0]} scale={[0.265, 0.04, 0.265]} />
          <mesh geometry={cyl} material={m.dark} position={[0, -0.14, 0]} scale={[0.265, 0.04, 0.265]} />
        </group>
      ))}
      {cargo > 0 && [[-1.05, 0.92], [0, 1.05], [1.05, 0.92]].map(([x, s], i) => (
        <IceBlock key={i} m={m} p={[x, 0.03, -0.45]} sc={s * 0.64} ry={i * 0.15} cover={wrapped} f={f} />
      ))}
    </group>
  );
};

// ---------- 4. Rich 3D Tropical Caribbean Harbor Island (FLAT beach y = 0.00!) ----------
const CaribbeanCottage: React.FC<{m: IceMats; p: V3; ry?: number; wall: THREE.Material; sc?: number}> = ({m, p, ry = 0, wall, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={box} material={wall} position={[0, 1.15, 0]} scale={[2.6, 2.3, 2.0]} castShadow receiveShadow />
    <mesh geometry={box} material={m.cream} position={[0, 0.22, 0.04]} scale={[2.68, 0.44, 2.04]} />
    {/* Pitched terracotta/thatch roof */}
    <mesh geometry={cone} material={m.terracotta} position={[0, 2.85, 0]} rotation={[0, Math.PI / 4, 0]} scale={[2.3, 1.25, 1.85]} castShadow />
    {/* Door + shuttered windows */}
    <mesh geometry={box} material={m.wood} position={[0, 0.85, 1.02]} scale={[0.65, 1.55, 0.06]} />
    {[-0.82, 0.82].map((wx) => (
      <group key={wx} position={[wx, 1.35, 1.02]}>
        <mesh geometry={box} material={m.lantern} scale={[0.42, 0.55, 0.04]} />
        <mesh geometry={box} material={m.wood} position={[-0.26, 0, 0.02]} scale={[0.12, 0.58, 0.04]} />
        <mesh geometry={box} material={m.wood} position={[0.26, 0, 0.02]} scale={[0.12, 0.58, 0.04]} />
      </group>
    ))}
    {/* Striped colonial shade awning */}
    <mesh geometry={plane} material={m.awning} position={[0, 1.88, 1.35]} rotation={[-0.95, 0, 0]} scale={[2.55, 0.95, 1]} castShadow />
  </group>
);

export const Island: React.FC<{m: IceMats; f: number; showTable?: boolean}> = ({m, f, showTable = false}) => (
  <group>
    <SkyBackdrop m={m} tod="golden" />
    {/* Textured turquoise Caribbean sea */}
    <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 6]} scale={[220, 220, 1]} receiveShadow />
    {/* Translucent shallow turquoise lagoon + white animated surf foam ring */}
    <mesh geometry={circ} material={m.waterLagoon} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.24, 5.4]} scale={[12.5, 9.2, 1]} />
    <mesh geometry={circ} material={m.foam} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, 5.6]} scale={[8.8 + Math.sin(f * 0.06) * 0.18, 6.2 + Math.sin(f * 0.06) * 0.12, 1]} />

    {/* FLAT-TOP textured golden sand beach (center y=-0.20, height=0.40 => TOP SURFACE IS EXACTLY y=0.00!) */}
    <mesh geometry={cyl} material={m.sand} position={[0, -0.2, 5.6]} scale={[8.2, 0.4, 5.8]} receiveShadow />
    {/* Secondary lower sandbar to the right */}
    <mesh geometry={cyl} material={m.sand} position={[6.2, -0.24, 3.8]} scale={[4.4, 0.34, 3.6]} receiveShadow />

    {/* Lush stepped green jungle hills rising behind the beach (z = -12..-1) */}
    <mesh geometry={sph} material={m.jungle} position={[-6.5, -0.6, -7.5]} scale={[9.5, 5.2, 6.5]} />
    <mesh geometry={sph} material={m.jungleLight} position={[3.2, -0.5, -9.0]} scale={[11.5, 6.8, 7.2]} />
    <mesh geometry={sph} material={m.jungle} position={[11.0, -0.6, -6.5]} scale={[8.5, 4.8, 6.0]} />
    {/* Low grassy coastal bush mound behind cottages */}
    <mesh geometry={sph} material={m.jungleLight} position={[0.8, -0.1, -0.6]} scale={[5.6, 1.3, 2.8]} />

    {/* Wooden Caribbean Harbor Pier on the left (where Tudor's ship docks!) */}
    <group position={[-4.2, 0, 3.8]}>
      <mesh geometry={box} material={m.deck} position={[0, 0.06, 0]} scale={[4.2, 0.14, 1.65]} castShadow receiveShadow />
      {[-1.8, -0.6, 0.6, 1.8].map((px) =>
        [-0.72, 0.72].map((pz) => (
          <mesh key={`${px}_${pz}`} geometry={cyl} material={m.wood} position={[px, -0.2, pz]} scale={[0.11, 0.95, 0.11]} castShadow />
        ))
      )}
      {/* Harbor crates & barrels on pier */}
      <mesh geometry={box} material={m.saw} position={[-1.4, 0.38, -0.35]} scale={[0.55, 0.5, 0.55]} castShadow />
      <mesh geometry={cyl} material={m.wood} position={[-0.75, 0.36, -0.38]} scale={[0.24, 0.5, 0.24]} castShadow />
    </group>

    {/* Colorful 1800s Caribbean colonial cottages + harbor welcome sign */}
    <CaribbeanCottage m={m} p={[3.8, 0, 1.8]} ry={-0.25} wall={m.coral} sc={0.95} />
    <CaribbeanCottage m={m} p={[0.4, 0, 1.2]} ry={0.08} wall={m.mint} sc={0.85} />
    <group position={[-1.8, 0, 2.2]} rotation={[0, 0.22, 0]}>
      <mesh geometry={cyl} material={m.wood} position={[-0.85, 0.9, 0]} scale={[0.06, 1.8, 0.06]} castShadow />
      <mesh geometry={cyl} material={m.wood} position={[0.85, 0.9, 0]} scale={[0.06, 1.8, 0.06]} castShadow />
      <mesh geometry={box} material={m.wood} position={[0, 1.55, 0]} scale={[2.0, 0.72, 0.08]} castShadow />
      <mesh geometry={plane} material={m.harborSign} position={[0, 1.55, 0.05]} scale={[1.88, 0.64, 1]} />
    </group>

    {/* Curved segmented palm trees with arched drooping fronds */}
    <CurvedPalm m={m} p={[-4.6, 0, 1.9]} sc={1.18} bend={-1} f={f} />
    <CurvedPalm m={m} p={[-2.2, 0, 0.8]} sc={1.05} bend={1} f={f} />
    <CurvedPalm m={m} p={[2.1, 0, 1.3]} sc={1.15} bend={-0.8} f={f} />
    <CurvedPalm m={m} p={[5.4, 0, 2.8]} sc={1.22} bend={1} f={f} />
    <CurvedPalm m={m} p={[6.2, 0, 5.8]} sc={1.0} bend={-1} f={f} />

    {/* Thatched-Roof Tiki Ice-Drink Bar for [taste] beat (compact counter height y=0.58 so even kid's full face shows!) */}
    {showTable && (
      <group position={[0, 0, 6.35]}>
        {/* Wooden counter & bamboo front slats */}
        <mesh geometry={box} material={m.woodFloor} position={[0, 0.56, 0]} scale={[4.8, 0.08, 0.72]} castShadow receiveShadow />
        <mesh geometry={box} material={m.saw} position={[0, 0.27, 0.05]} scale={[4.5, 0.54, 0.58]} castShadow receiveShadow />
        {/* 4 corner bamboo canopy posts */}
        {[-2.2, 2.2].map((x) =>
          [-0.32, 0.32].map((z) => (
            <mesh key={`bp_${x}_${z}`} geometry={cyl} material={m.rope} position={[x, 1.35, z]} scale={[0.065, 2.7, 0.065]} castShadow />
          ))
        )}
        {/* Woven thatched tiki roof + colorful "ES DINGIN!" signboard */}
        <mesh geometry={box} material={m.thatch} position={[0, 2.72, 0]} scale={[5.2, 0.32, 1.35]} castShadow />
        <mesh geometry={box} material={m.wood} position={[0, 2.38, 0.45]} scale={[2.35, 0.68, 0.07]} castShadow />
        <mesh geometry={plane} material={m.barSign} position={[0, 2.38, 0.5]} scale={[2.22, 0.6, 1]} />
        {/* Side wooden ice barrel */}
        <mesh geometry={cyl} material={m.wood} position={[-2.65, 0.35, 0]} scale={[0.32, 0.7, 0.32]} castShadow />
        <mesh geometry={sph} material={m.iceLight} position={[-2.65, 0.72, 0]} scale={[0.26, 0.14, 0.26]} />
      </group>
    )}
    <IceBlock m={m} p={[3.8, 0, 5.2]} sc={0.82} cover={1} f={f} />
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
    {/* Cute little tropical drink umbrella */}
    <mesh geometry={cone} material={m.gold} position={[0.13, 0.56, 0]} rotation={[0, 0, -0.3]} scale={[0.14, 0.07, 0.14]} />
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
    <mesh geometry={box} material={m.stone} position={[0, 1.75, -0.65]} scale={[5.6, 3.5, 0.25]} castShadow receiveShadow />
    {Array.from({length: 10}, (_, i) => (
      <mesh key={i} geometry={cyl} material={m.metal} position={[-2.25 + i * 0.5, 1.45, 0.35]} scale={[0.045, 2.9, 0.045]} castShadow />
    ))}
    <mesh geometry={box} material={m.dark} position={[0, 2.85, 0.35]} scale={[5.2, 0.14, 0.14]} />
    <mesh geometry={box} material={m.dark} position={[0, 0.12, 0.35]} scale={[5.2, 0.14, 0.14]} />
    <mesh geometry={box} material={m.dark} position={[0, 2.75, 0.45]} scale={[2.6, 0.92, 0.08]} castShadow />
    <mesh geometry={plane} material={m.prisonSign} position={[0, 2.75, 0.5]} scale={[2.48, 0.84, 1]} />
  </group>
);

export const SawmillYard: React.FC<{m: IceMats; f: number}> = ({m, f}) => (
  <group>
    <SkyBackdrop m={m} tod="day" />
    <mesh geometry={plane} material={m.woodFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 6]} scale={[60, 60, 1]} receiveShadow />
    <group position={[0, 0, 2.8]}>
      <mesh geometry={box} material={m.barnWall} position={[0, 2.2, 0]} scale={[12, 4.4, 0.35]} castShadow receiveShadow />
      <mesh geometry={box} material={m.dark} position={[0, 4.5, 0.15]} scale={[12.4, 0.3, 0.6]} />
      <mesh geometry={box} material={m.wood} position={[0, 3.35, 0.25]} scale={[4.4, 1.35, 0.1]} castShadow />
      <mesh geometry={plane} material={m.millSign} position={[0, 3.35, 0.32]} scale={[4.2, 1.25, 1]} />
      {[-3.4, -2.4, -1.4, 2.2, 3.2].map((x, i) => (
        <mesh key={i} geometry={cyl} material={m.wood} position={[x, 0.42 + (i % 2) * 0.45, 0.9]} rotation={[Math.PI / 2, 0, 0]} scale={[0.32, 2.2, 0.32]} castShadow />
      ))}
      <mesh geometry={circ} material={m.metal} position={[0.4, 1.35, 0.85]} rotation={[0, 0, f * 0.18]} scale={0.62} />
      <mesh geometry={box} material={m.wood} position={[0.4, 0.55, 0.85]} scale={[1.8, 1.1, 0.9]} castShadow />
      <mesh geometry={cone} material={m.saw} position={[-0.2, 0.55, 1.65]} scale={[1.8, 1.1, 1.3]} castShadow receiveShadow />
    </group>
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
