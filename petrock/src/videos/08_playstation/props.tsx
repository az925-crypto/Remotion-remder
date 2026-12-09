// Custom 1991-1995 corporate sets & hero props for 08_playstation (Sony / Nintendo / CES).
// Eight open-top dioramas: convention hall, Nintendo throne room, Sony boardroom, press room, Sony lab,
// developer-relations hall, game store and a sales-record arena. Same flat-toon language as the engine kits.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import {drawWood, drawPlaque, drawDay} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';
import {CES, THRONE, BOARD, PRESS, LAB, STUDIO, STORE, CHART} from './layout';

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

// ---------- procedural textures ----------
const curtainTex = (base: string, dark: string, hi: string) => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 44) {
    const gr = g.createLinearGradient(x, 0, x + 44, 0);
    gr.addColorStop(0, dark); gr.addColorStop(0.35, base); gr.addColorStop(0.55, hi); gr.addColorStop(1, dark);
    g.fillStyle = gr; g.fillRect(x, 0, 44, 512);
  }
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 470, 512, 42);
  const t = tex(c, true); t.repeat.set(3, 1.2); return t;
};
const carpetTex = (base: string, line: string) => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + (i % 5) * 0.006})`; g.fillRect((i * 97) % 256, (i * 53) % 256, 2, 2); }
  g.strokeStyle = line; g.lineWidth = 3; g.globalAlpha = 0.35;
  for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(256, x); g.stroke(); }
  for (let x = 32; x < 256; x += 64) for (let y = 32; y < 256; y += 64) { g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x, y - 8); g.lineTo(x + 8, y); g.lineTo(x, y + 8); g.closePath(); g.stroke(); }
  const t = tex(c, true); t.repeat.set(6, 7); return t;
};
const marbleTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#d8d2c4'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = i % 3 ? 'rgba(120,112,104,.18)' : 'rgba(60,56,54,.22)'; g.lineWidth = 1 + (i % 4);
    g.beginPath(); let x = (i * 83) % 512, y = (i * 151) % 512; g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += 40 + ((i * 17 + k * 29) % 60); y += ((i * 31 + k * 47) % 50) - 25; g.lineTo(x, y); }
    g.stroke();
  }
  g.strokeStyle = 'rgba(90,80,70,.4)'; g.lineWidth = 3;
  for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 256); g.lineTo(512, i * 256); g.stroke(); }
  const t = tex(c, true); t.repeat.set(4, 4); return t;
};
const labFloorTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#c8ccc4'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#d6dacf' : '#bfc4b8'; g.fillRect(i * 32, j * 32, 32, 32); }
  g.strokeStyle = 'rgba(50,60,56,.15)'; g.lineWidth = 2; g.strokeRect(0, 0, 256, 256);
  const t = tex(c, true); t.repeat.set(6, 5); return t;
};
const woodFloorTex = () => { const t = drawWood('#8a5a34', {planks: 4, seed: 7}); t.repeat.set(5, 5); return t; };

const screenTex = (kind: 'sony' | 'betray' | 'philips') => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  if (kind === 'sony') { gr.addColorStop(0, '#1a3a6a'); gr.addColorStop(1, '#0c1c3a'); }
  else if (kind === 'betray') { gr.addColorStop(0, '#4a1420'); gr.addColorStop(1, '#1c0c12'); }
  else { gr.addColorStop(0, '#3a4048'); gr.addColorStop(1, '#181c22'); }
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = 'rgba(255,255,255,.06)';
  for (let y = 0; y < 512; y += 4) g.fillRect(0, y, 1024, 1);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (kind === 'sony') {
    g.fillStyle = '#f4f6fa'; g.font = `900 92px ${FONT}`; g.fillText('SONY', 512, 118);
    g.fillStyle = '#e0b040'; g.font = `900 34px ${FONT}`; g.fillText('PRESENTS', 512, 186);
    g.fillStyle = '#f4f6fa'; g.font = `900 84px ${FONT}`; g.fillText('NINTENDO', 512, 290);
    g.fillStyle = '#e0b040'; g.font = `900 96px ${FONT}`; g.fillText('PLAY STATION', 512, 402);
    g.strokeStyle = '#e0b040'; g.lineWidth = 8; g.strokeRect(26, 26, 972, 460);
  } else if (kind === 'betray') {
    g.fillStyle = '#f4f6fa'; g.font = `900 74px ${FONT}`; g.fillText('NINTENDO', 512, 128);
    g.fillStyle = '#f2c23a'; g.font = `900 60px ${FONT}`; g.fillText('CANCELLED', 512, 242);
    g.fillStyle = '#f4f6fa'; g.font = `900 40px ${FONT}`; g.fillText('THE SONY PARTNERSHIP IS OFF', 512, 324);
    g.fillStyle = '#c8432a'; g.font = `900 58px ${FONT}`; g.fillText('NEW PARTNER: PHILIPS', 512, 412);
  } else {
    g.fillStyle = '#f4f6fa'; g.font = `900 78px ${FONT}`; g.fillText('PHILIPS', 512, 160);
    g.fillStyle = '#f2c23a'; g.font = `900 46px ${FONT}`; g.fillText('CD-i  ·  THE NEW PARTNER', 512, 270);
    g.fillStyle = 'rgba(255,255,255,.8)'; g.font = `900 32px ${FONT}`; g.fillText('NINTENDO + PHILIPS', 512, 362);
  }
  g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(340, 0); g.lineTo(120, 512); g.lineTo(0, 512); g.closePath(); g.fill();
  return tex(c);
};
const headlineTex = (l1: string, l2: string, sub: string) => {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 30px ${FONT}`; g.fillText('THE BUSINESS POST', 256, 42);
  g.fillRect(22, 58, 468, 4);
  g.font = `900 74px ${FONT}`; g.fillText(l1, 256, 148); g.fillText(l2, 256, 222);
  g.font = `900 21px ${FONT}`; g.fillText(sub, 256, 274);
  g.fillStyle = '#8d8d86'; g.fillRect(28, 300, 210, 150); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(28, 300, 210, 150);
  g.fillStyle = '#b8b0a0'; for (let r = 0; r < 9; r++) g.fillRect(258, 306 + r * 16, 226, 7);
  g.fillStyle = '#c8432a'; g.font = `900 26px ${FONT}`; g.fillText('SONY HUMILIATED', 256, 502);
  g.fillStyle = INK; g.font = `900 18px ${FONT}`; g.fillText('SHARES FALL · PARTNERS SHOCKED · TOKYO', 256, 546);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 4; r++) g.fillRect(30, 580 + r * 14, 452, 6);
  return tex(c);
};
const skylineTex = () => {
  const c = cv(768, 384), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#7fb0dc'); gr.addColorStop(0.7, '#d8e6ec'); gr.addColorStop(1, '#f0e2c8');
  g.fillStyle = gr; g.fillRect(0, 0, 768, 384);
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 5; i++) { const x = 60 + i * 140, y = 50 + (i % 3) * 24; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 22, y + (k % 2) * 6, 40, 12, 0, 0, 7); g.fill(); } }
  let x = 0; let s = 11; const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  while (x < 768) {
    const w = 34 + rnd() * 46, h = 70 + rnd() * 190;
    g.fillStyle = `rgba(${96 + rnd() * 30},${108 + rnd() * 28},${124 + rnd() * 30},.95)`; g.fillRect(x, 384 - h - 20, w, h + 20);
    g.fillStyle = 'rgba(255,236,180,.55)'; for (let wy = 384 - h; wy < 352; wy += 18) for (let wx = x + 6; wx < x + w - 10; wx += 13) if (rnd() > 0.35) g.fillRect(wx, wy, 6, 9);
    x += w + 3;
  }
  g.fillStyle = 'rgba(120,130,140,.9)'; g.fillRect(0, 352, 768, 32);
  return tex(c);
};
const chartWallTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  g.fillStyle = '#1c2430'; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = 'rgba(150,210,220,.18)'; g.lineWidth = 2;
  for (let x = 0; x <= 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  g.fillStyle = '#9fe4e0'; g.textAlign = 'center'; g.font = `900 84px ${FONT}`; g.fillText('UNIT SALES 1994-2000', 512, 92);
  g.font = `900 48px ${FONT}`; g.fillStyle = '#f2c23a'; g.fillText('100,000,000+', 512, 170);
  return tex(c);
};
const tallyTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 40px ${FONT}`; g.fillText('STUDIO DEFECTIONS', 256, 62);
  g.fillStyle = '#c8432a'; g.font = `900 30px ${FONT}`; g.fillText('NINTENDO  →  SONY', 256, 116);
  g.fillStyle = INK; g.font = `900 150px ${FONT}`; g.fillText('30+', 256, 268);
  g.fillStyle = '#2f6e64'; g.font = `900 34px ${FONT}`; g.fillText('DEVELOPERS LEAVE', 256, 336);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(6, 6, 500, 372);
  return tex(c);
};
const unitsTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  g.fillStyle = '#101828'; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = '#e0b040'; g.lineWidth = 10; g.strokeRect(10, 10, 1004, 492);
  g.textAlign = 'center';
  g.fillStyle = '#9fe4e0'; g.font = `900 44px ${FONT}`; g.fillText('PLAYSTATION', 512, 96);
  g.fillStyle = '#f2c23a'; g.font = `900 124px ${FONT}`; g.fillText('100,000,000', 512, 252);
  g.fillStyle = '#f4f6fa'; g.font = `900 58px ${FONT}`; g.fillText('UNITS SOLD', 512, 340);
  g.fillStyle = 'rgba(244,246,250,.7)'; g.font = `900 32px ${FONT}`; g.fillText('WORLDWIDE  ·  1994 – 2000', 512, 422);
  return tex(c);
};
const retailTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  g.fillStyle = '#101828'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#f4f6fa'; g.textAlign = 'center'; g.font = `900 118px ${FONT}`; g.fillText('PLAYSTATION', 512, 180);
  g.fillStyle = '#e0b040'; g.font = `900 54px ${FONT}`; g.fillText('LAUNCH DAY', 512, 276);
  g.fillStyle = '#f4f6fa'; g.font = `900 44px ${FONT}`; g.fillText('299  ·  CD-ROM  ·  32-BIT', 512, 358);
  g.fillStyle = '#c8432a'; g.fillRect(0, 430, 1024, 82);
  g.fillStyle = '#f4f6fa'; g.font = `900 44px ${FONT}`; g.fillText('NOW IN STORES', 512, 484);
  return tex(c);
};
const priceTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#101828'; g.fillRect(0, 0, 512, 84);
  g.fillStyle = '#f4f6fa'; g.textAlign = 'center'; g.font = `900 48px ${FONT}`; g.fillText('PLAYSTATION', 256, 60);
  g.fillStyle = INK; g.font = `900 130px ${FONT}`; g.fillText('$299', 256, 234);
  g.fillStyle = '#c8432a'; g.font = `900 30px ${FONT}`; g.fillText('SOLD OUT · MORE SOON', 256, 306);
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 504, 376);
  return tex(c);
};
const newspaperBackTex = () => {
  const c = cv(768, 384), g = c.getContext('2d')!;
  g.fillStyle = '#e8dfc8'; g.fillRect(0, 0, 768, 384);
  const cols = 3, cw = 246;
  for (let i = 0; i < cols; i++) {
    const x = 12 + i * cw;
    g.fillStyle = i === 0 ? '#c8432a' : INK; g.fillRect(x, 14, cw - 12, i === 0 ? 10 : 4);
    g.fillStyle = INK; g.font = `900 26px ${FONT}`; g.textAlign = 'left';
    g.fillText(i === 0 ? 'SONY STUNNED' : i === 1 ? 'PARTNERSHIP OFF' : 'MEDIA REACTS', x + 4, 54);
    for (let r = 0; r < 12; r++) { g.fillStyle = 'rgba(60,50,44,.55)'; g.fillRect(x + 4, 74 + r * 22, cw - 22 - (r % 3) * 12, 8); }
    if (i === 1) { g.fillStyle = '#9a917c'; g.fillRect(x + 4, 150, cw - 24, 92); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 4, 150, cw - 24, 92); }
  }
  return tex(c);
};
const gameBoxTex = () => {
  const c = cv(256, 320), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#2c4a7a'); gr.addColorStop(1, '#101828');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#f2c23a'; g.fillRect(0, 0, 256, 34); g.fillStyle = INK; g.font = `900 22px ${FONT}`; g.textAlign = 'center'; g.fillText('PLAYSTATION', 128, 25);
  g.fillStyle = '#e8e4d8'; g.beginPath(); g.arc(128, 150, 64, 0, 7); g.fill();
  g.fillStyle = '#b83a2a'; g.beginPath(); g.arc(128, 150, 48, 0, 7); g.fill();
  g.fillStyle = '#f4f6fa'; g.font = `900 28px ${FONT}`; g.fillText('FIGHT', 128, 146); g.fillText('ZONE', 128, 176);
  g.fillStyle = '#f2c23a'; g.font = `900 18px ${FONT}`; g.fillText('CD-ROM  ·  NTSC', 128, 288);
  return tex(c);
};

// ---------- geometry helpers ----------
const boxG = new THREE.BoxGeometry(1, 1, 1);
const planeG = new THREE.PlaneGeometry(1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 16);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 18);
const sphG = new THREE.SphereGeometry(1, 12, 9);
const circG = new THREE.CircleGeometry(1, 28);
const coneG = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);

type BoxP = {m: THREE.Material; p: V3; s: V3; r?: V3; noSh?: boolean; noRc?: boolean; g?: THREE.BufferGeometry};
const Bx: React.FC<BoxP> = ({m, p, s, r = [0, 0, 0], noSh, noRc, g = boxG}) => (
  <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow={!noSh} receiveShadow={!noRc} />
);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number] | number; r?: V3}> = ({m, p, s, r = [0, 0, 0]}) => (
  <mesh geometry={planeG} material={m} position={p} rotation={r} scale={typeof s === 'number' ? [s, s, 1] : [s[0], s[1], 1]} />
);
const Sign: React.FC<{p: V3; mat: THREE.Material; w?: number; h?: number; ry?: number; y?: number; frame?: THREE.Material}> = ({p, mat, w = 1.6, h = 0.7, ry = 0, y = 2.2, frame}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {frame && <Bx m={frame} p={[0, y, -0.03]} s={[w + 0.1, h + 0.1, 0.07]} />}
    <Pl m={mat} p={[0, y, 0.02]} s={[w, h]} />
  </group>
);

// ---------- materials ----------
function useMats() {
  return useMemo(() => {
    const toon = lookToon;
    const woodT = drawWood('#8a5a34', {planks: 4, seed: 9}); woodT.repeat.set(3, 3);
    const woodDT = drawWood('#4e2f1c', {planks: 3, seed: 13}); woodDT.repeat.set(2, 2);
    const woodLT = drawWood('#c08a50', {planks: 4, seed: 5}); woodLT.repeat.set(3, 2);
    const curtain = curtainTex('#a82430', '#6e121e', '#cc3a42');
    const curtainB = curtainTex('#263a6a', '#101c3e', '#3a5490');
    const carpet = carpetTex('#243a44', '#5a7a80');
    const carpetR = carpetTex('#6a1a22', '#a84048');
    const marble = marbleTex();
    const labFloor = labFloorTex();
    const woodFloor = woodFloorTex();
    const skyline = skylineTex();
    const tally = tallyTex();
    const chartWall = chartWallTex();
    const gbox = gameBoxTex();
    return {
      carpet: toon({map: carpet}), carpetR: toon({map: carpetR}), marble: toon({map: marble}),
      labFloor: toon({map: labFloor}), woodFloor: toon({map: woodFloor}),
      wood: toon({map: woodT}), woodD: toon({map: woodDT}), woodL: toon({map: woodLT}),
      floorRed: toon({map: carpetR}), floorDark: toon({map: carpet}),
      wallDark: toon({color: '#3a3038'}), wallNavy: toon({color: '#2c3448'}), wallCream: toon({color: '#e8d8bc'}),
      wallWarm: toon({color: '#c8a878'}), wallPress: toon({color: '#d8d0bc'}), wallLab: toon({color: '#dce0da'}),
      wallStore: toon({color: '#e0d4b8'}), wallChart: toon({color: '#1c2430'}),
      curtain, curtainB,
      red: toon({color: '#b8302a'}), nred: toon({color: '#c02030'}), blue: toon({color: '#2c4a8a'}),
      sonyBlue: toon({color: '#1c3a6a'}), cream: toon({color: '#f4ecd2'}), white: toon({color: '#fbf7ea'}),
      paper: toon({color: '#efe6d0'}), gold: toon({color: '#e0b040', emissive: '#2a1c04'}),
      brass: toon({color: '#cfa042', emissive: '#2a1a05'}), iron: toon({color: '#34303a'}),
      metal: toon({color: '#7a8088'}), chrome: toon({color: '#c9ccd0'}), dark: toon({color: '#1c1a22'}),
      green: toon({color: '#3a6a4a'}), mustard: toon({color: '#e0a83a'}), teal: toon({color: '#2f7e7a'}),
      grey: toon({color: '#8a8f98'}), lightGrey: toon({color: '#c8ccd0'}),
      skyline: new THREE.MeshBasicMaterial({map: skyline}),
      glass: new THREE.MeshBasicMaterial({color: '#dff4ff', transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide}),
      screenSony: new THREE.MeshBasicMaterial({map: screenTex('sony')}),
      screenBetray: new THREE.MeshBasicMaterial({map: screenTex('betray')}),
      screenPhilips: new THREE.MeshBasicMaterial({map: screenTex('philips')}),
      tvDark: new THREE.MeshBasicMaterial({color: '#141c28'}),
      tvGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(0.42, 0.6, 0.7)}),
      lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.6, 0.95)}),
      coolLamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.3, 1.6, 1.9)}),
      newspaper: new THREE.MeshToonMaterial({gradientMap: ramp, map: newspaperBackTex()}),
      headline1: new THREE.MeshToonMaterial({gradientMap: ramp, map: headlineTex('SONY', 'SHOCKED', 'PARTNERSHIP CANCELLED AT CES')}),
      headline2: new THREE.MeshToonMaterial({gradientMap: ramp, map: headlineTex('NINTENDO', 'BETRAYS', 'SONY LEFT OUT IN THE COLD')}),
      tally: new THREE.MeshToonMaterial({gradientMap: ramp, map: tally}),
      chartWall: new THREE.MeshBasicMaterial({map: chartWall}),
      retail: new THREE.MeshBasicMaterial({map: retailTex()}),
      price: new THREE.MeshToonMaterial({gradientMap: ramp, map: priceTex()}),
      units: new THREE.MeshBasicMaterial({map: unitsTex()}),
      gameBox: new THREE.MeshToonMaterial({gradientMap: ramp, map: gbox}),
      day: new THREE.MeshBasicMaterial({map: drawDay()}),
      plaqueSony: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['SONY', 1.5, '#f4f6fa']], {w: 1024, h: 256, bg: '#101828', border: '#e0b040'})}),
      plaqueNintendo: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['NINTENDO', 1.5, '#f4f6fa']], {w: 1024, h: 256, bg: '#b8302a', border: '#f4ecd2'})}),
      plaquePhilips: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['PHILIPS', 1.5, '#f4f6fa']], {w: 1024, h: 256, bg: '#3a4048', border: '#e0b040'})}),
      plaquePlay: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['PLAYSTATION', 1.4, '#f4f6fa'], ['100 JUTA UNIT', 0.7, '#e0b040']], {w: 1024, h: 384, bg: '#101828', border: '#3a6aa8'})}),
      open: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['BUKA', 1.2, '#f4ecd2'], ['9 - 9', 0.7, '#e0b040']], {w: 512, h: 320, bg: '#101828', border: '#e0b040'})}),
      sold: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['TERJUAL', 1.4, '#f4ecd2'], ['HABIS', 1.0, '#e0b040']], {w: 512, h: 320, bg: '#b8302a', border: '#f4ecd2'})}),
    };
  }, []);
}
export type Mats = ReturnType<typeof useMats>;
export {useMats};

// ---------- reusable props ----------
export const Crown: React.FC<{m: Mats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <Bx m={m.gold} g={cylG} p={[0, 0.06, 0]} s={[0.22, 0.12, 0.22]} />
    {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <Bx key={i} m={m.gold} p={[Math.cos(a) * 0.17, 0.19, Math.sin(a) * 0.17]} s={[0.05, 0.26, 0.05]} r={[0, 0, 0.06]} />; })}
    {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <mesh key={i} geometry={sphG} material={m.red} position={[Math.cos(a) * 0.17, 0.3, Math.sin(a) * 0.17]} scale={0.035} />; })}
  </group>
);
export const PSConsole: React.FC<{m: Mats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <Bx m={m.grey} p={[0, 0.05, 0]} s={[0.62, 0.1, 0.42]} />
    <Bx m={m.lightGrey} p={[0, 0.11, 0]} s={[0.58, 0.03, 0.38]} />
    <Bx m={m.dark} p={[-0.08, 0.045, 0.215]} s={[0.3, 0.05, 0.01]} noSh />
    <Bx m={m.blue} p={[0.22, 0.06, 0.215]} s={[0.06, 0.03, 0.01]} noSh />
    <Pl m={m.plaquePlay} p={[0, 0.06, 0.216]} s={[0.24, 0.08]} />
  </group>
);
const CRT: React.FC<{m: Mats; p: V3; ry?: number; sc?: number; screen?: THREE.Material}> = ({m, p, ry = 0, sc = 1, screen}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <Bx m={m.cream} p={[0, 0.34, 0]} s={[0.86, 0.62, 0.66]} />
    <Bx m={m.iron} p={[0, 0.34, 0.335]} s={[0.68, 0.5, 0.02]} noSh />
    <Pl m={screen ?? m.tvGlow} p={[0, 0.36, 0.348]} s={[0.58, 0.4]} />
    <Bx m={m.iron} p={[0, 0.68, 0]} s={[0.62, 0.05, 0.5]} />
  </group>
);
const Chair: React.FC<{m: Mats; p: V3; ry?: number; col?: THREE.Material; tall?: boolean}> = ({m, p, ry = 0, col, tall}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Bx m={col ?? m.sonyBlue} p={[0, 0.42, 0]} s={[0.6, 0.12, 0.58]} />
    <Bx m={col ?? m.sonyBlue} p={[0, 0.72, -0.26]} s={[0.6, tall ? 0.9 : 0.62, 0.12]} />
    {[-0.24, 0.24].map((x) => <Bx key={x} m={m.iron} p={[x, 0.18, 0]} s={[0.05, 0.36, 0.05]} />)}
    {[-0.22, 0.22].map((x) => <Bx key={x} m={m.iron} p={[x, 0.02, 0.24]} s={[0.05, 0.06, 0.4]} />)}
  </group>
);
const Microphone: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Bx m={m.iron} g={cylG} p={[0, 0.2, 0]} s={[0.14, 0.03, 0.14]} />
    <Bx m={m.chrome} g={cylG} p={[0, 0.34, 0]} s={[0.02, 0.32, 0.02]} />
    <mesh geometry={sphG} material={m.dark} position={[0, 0.53, 0]} scale={0.055} />
  </group>
);
const LightBar: React.FC<{m: Mats; p: V3; w?: number; cool?: boolean}> = ({m, p, w = 2.4, cool}) => (
  <group position={p}>
    <Bx m={m.iron} p={[0, 0.08, 0]} s={[w + 0.16, 0.12, 0.22]} />
    <Bx m={cool ? m.coolLamp : m.lamp} p={[0, 0.02, 0]} s={[w, 0.03, 0.16]} noSh />
  </group>
);

// ---------- 1. CES: keynote hall ----------
export const Ces: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => {
  const screen = shot === 'hook' || shot === 'stage' ? m.screenSony : shot === 'betray' ? m.screenBetray : m.screenPhilips;
  return (
    <group>
      <Pl m={m.carpet} p={[CES.cx, 0, 6.2]} s={[12.4, 14.2]} r={[-Math.PI / 2, 0, 0]} />
      <Bx m={m.wallNavy} p={[CES.cx, 3.1, -0.62]} s={[12.4, 6.4, 0.24]} />
      <Bx m={m.curtain} p={[CES.cx, 3.1, -0.47]} s={[8.2, 5.7, 0.05]} />
      {[-5.9, 5.9].map((x) => <Bx key={x} m={m.curtainB} p={[CES.cx + x, 3.1, -0.35]} s={[0.55, 5.6, 0.14]} />)}
      {[-4.4, 4.4].map((x) => <Bx key={x} m={m.gold} p={[CES.cx + x, 4.1, -0.3]} s={[0.08, 2.6, 0.1]} />)}
      <Bx m={m.dark} p={[CES.cx, 2.95, -0.34]} s={[7.4, 3.2, 0.08]} />
      <Pl m={screen} p={[CES.screen[0], CES.screen[1], CES.screen[2] + 0.06]} s={[7.0, 2.9]} />
      <Sign p={[CES.sign[0], 0, CES.sign[2]]} mat={m.plaqueNintendo} w={2.6} h={0.55} y={4.72} />
      {/* side drapes and wing banners */}
      {[-5.4, 5.4].map((x) => <Bx key={x} m={m.curtain} p={[CES.cx + x, 2.7, 0.2]} s={[0.8, 5.2, 0.3]} />)}
      {[-3.1, 3.1].map((x) => <Bx key={x} m={m.nred} p={[CES.cx + x, 1.6, -0.28]} s={[0.7, 2.8, 0.04]} />)}
      {/* keynote podium */}
      <group position={[CES.podium[0], 0, CES.podium[2]]}>
        <Bx m={m.woodD} p={[0, 0.58, 0]} s={[1.05, 1.16, 0.62]} />
        <Bx m={m.nred} p={[0, 1.18, 0.02]} s={[1.18, 0.1, 0.72]} />
        <Pl m={m.plaqueNintendo} p={[0, 0.62, 0.315]} s={[0.86, 0.46]} />
        <Bx m={m.iron} p={[0.34, 1.32, 0.08]} s={[0.05, 0.28, 0.05]} />
        <mesh geometry={sphG} material={m.dark} position={[0.34, 1.47, 0.12]} scale={0.06} />
        {[0.1, -0.12].map((x, i) => <Microphone key={i} m={m} p={[x, 1.28, 0.2]} ry={x * 2} />)}
      </group>
      {/* prototype pedestal */}
      <group position={[CES.pedestal[0], 0, CES.pedestal[2]]}>
        <Bx m={m.woodD} g={cylG} p={[0, 0.48, 0]} s={[0.5, 0.96, 0.5]} />
        <Bx m={m.gold} g={cylG} p={[0, 0.98, 0]} s={[0.56, 0.06, 0.56]} />
        <PSConsole m={m} p={[0, 1.01, 0]} sc={0.9} ry={-0.4} />
        <Pl m={m.plaqueSony} p={[0, 0.6, 0.26]} s={[0.42, 0.14]} />
      </group>
      <Bx m={m.red} p={[CES.cx - 4.9, 1.35, 7.4]} s={[0.06, 2.7, 0.06]} />
      <Pl m={m.plaqueNintendo} p={[CES.cx - 4.9, 2.4, 7.4]} s={[0.9, 0.3]} r={[0, -Math.PI / 2, 0]} />
      {/* ceiling truss */}
      <Bx m={m.iron} p={[CES.cx, 5.6, 5.0]} s={[10.5, 0.12, 0.12]} />
      {[-4, -1.5, 1.5, 4].map((x) => <group key={x} position={[CES.cx + x, 5.45, 5.0]}>
        <Bx m={m.iron} p={[0, 0.18, 0]} s={[0.3, 0.06, 0.3]} />
        <Bx m={m.lamp} p={[0, 0.02, 0]} s={[0.24, 0.08, 0.24]} noSh />
      </group>)}
      {shot === 'betray' && <Bx m={m.paper} p={[CES.cx, 1.9, 4.2]} s={[1.2, 0.7, 0.02]} r={[0.2, 0, 0]} />}
    </group>
  );
};

// ---------- 2. THRONE: Nintendo executive chamber ----------
export const Throne: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.woodFloor} p={[THRONE.cx, 0, 3.8]} s={[12, 9]} r={[-Math.PI / 2, 0, 0]} />
    <Pl m={m.carpetR} p={[THRONE.cx, 0.014, 2.4]} s={[3.4, 6.2]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.woodD} p={[THRONE.cx, 3.2, -0.62]} s={[12, 6.4, 0.24]} />
    {[-4.6, 4.6].map((x) => <Bx key={x} m={m.wood} p={[THRONE.cx + x, 3.2, -0.46]} s={[0.5, 6.2, 0.1]} />)}
    <Pl m={m.plaqueNintendo} p={[THRONE.crest[0], THRONE.crest[1], THRONE.crest[2]]} s={[3.2, 0.8]} />
    <Bx m={m.gold} p={[THRONE.cx, 3.35, -0.5]} s={[3.6, 0.08, 0.1]} />
    <Bx m={m.gold} p={[THRONE.cx, 4.45, -0.5]} s={[3.6, 0.08, 0.1]} />
    {[-5.6, 5.6].map((x) => <React.Fragment key={x}>
      <Bx m={m.gold} g={cyl16} p={[THRONE.cx + x, 2.2, 0.2]} s={[0.24, 4.4, 0.24]} />
      <Bx m={m.red} p={[THRONE.cx + x, 4.45, 0.2]} s={[0.5, 0.1, 0.5]} />
    </React.Fragment>)}
    {/* throne */}
    <group position={[THRONE.throne[0], 0, THRONE.throne[2]]}>
      <Bx m={m.woodD} p={[0, 0.08, 0]} s={[1.5, 0.16, 1.2]} />
      <Bx m={m.woodD} p={[0, 0.55, -0.34]} s={[1.3, 0.9, 0.18]} />
      <Bx m={m.red} p={[0, 0.58, -0.28]} s={[1.05, 0.7, 0.12]} />
      <Bx m={m.red} p={[0, 0.52, -0.05]} s={[1.15, 0.16, 0.8]} />
      <Bx m={m.woodD} p={[-0.64, 0.62, -0.05]} s={[0.14, 0.5, 0.86]} />
      <Bx m={m.woodD} p={[0.64, 0.62, -0.05]} s={[0.14, 0.5, 0.86]} />
      {/* tall back */}
      <Bx m={m.woodD} p={[0, 1.55, -0.52]} s={[1.35, 2.2, 0.16]} />
      <Bx m={m.red} p={[0, 1.5, -0.42]} s={[1.05, 1.8, 0.08]} />
      <Bx m={m.gold} p={[0, 2.62, -0.5]} s={[1.5, 0.1, 0.24]} />
      {[-0.55, 0.55].map((x) => <Bx key={x} m={m.gold} p={[x, 2.45, -0.5]} s={[0.08, 0.3, 0.2]} />)}
      <Crown m={m} p={[0, 2.68, -0.5]} sc={0.85} />
      {[-0.72, 0.72].map((x) => <Bx key={x} m={m.gold} p={[x, 1.0, -0.35]} s={[0.06, 1.9, 0.06]} />)}
    </group>
    {/* crown table */}
    <group position={[THRONE.crownTable[0], 0, THRONE.crownTable[2]]}>
      <Bx m={m.woodL} g={cylG} p={[0, 0.46, 0]} s={[0.5, 0.08, 0.5]} />
      <Bx m={m.woodD} p={[0, 0.22, 0]} s={[0.12, 0.44, 0.12]} />
      <Bx m={m.gold} g={cylG} p={[0, 0.03, 0]} s={[0.34, 0.05, 0.34]} />
      <Crown m={m} p={[0, 0.53, 0]} sc={1.1} ry={0.3} />
    </group>
    {/* flags */}
    {[-3.2, 3.2].map((x, i) => <group key={i} position={[THRONE.cx + x, 0, 1.0]}>
      <Bx m={m.iron} p={[0, 1.55, 0]} s={[0.05, 3.1, 0.05]} />
      <Bx m={m.nred} p={[0.3, 2.55, 0]} s={[0.6, 1.0, 0.03]} />
      <Pl m={m.plaqueNintendo} p={[0.3, 2.55, 0.03]} s={[0.52, 0.3]} />
    </group>)}
    {(shot === 'karma' || shot === 'end') && <group>
      <PSConsole m={m} p={[THRONE.psThrone[0], 0.68, THRONE.psThrone[2]]} sc={1.4} ry={0.25} />
      <Pl m={m.plaquePlay} p={[THRONE.psThrone[0], 0.5, THRONE.psThrone[2] + 0.35]} s={[1.0, 0.36]} r={[-0.6, 0.25, 0]} />
    </group>}
    {shot === 'end' && <Crown m={m} p={[THRONE.endCrownTop[0], THRONE.endCrownTop[1], THRONE.endCrownTop[2]]} sc={0.9} />}
  </group>
);

// ---------- 3. BOARD: Sony boardroom ----------
export const Board: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.woodFloor} p={[BOARD.cx, 0, 3.8]} s={[12.2, 9]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallCream} p={[BOARD.cx, 3.1, -0.62]} s={[12.2, 6.2, 0.24]} />
    {[-4.1, 4.1].map((x) => <Bx key={x} m={m.wood} p={[BOARD.cx + x, 3.1, -0.48]} s={[1.6, 6.0, 0.08]} />)}
    <Pl m={m.plaqueSony} p={[BOARD.sonyLogo[0], BOARD.sonyLogo[1], BOARD.sonyLogo[2]]} s={[2.8, 0.7]} />
    <group position={[BOARD.window[0], 0, BOARD.window[2]]}>
      <Bx m={m.woodD} p={[0, 2.55, -0.02]} s={[3.4, 2.7, 0.1]} />
      <Pl m={m.day} p={[0, 2.55, 0.04]} s={[3.1, 2.4]} />
      <Bx m={m.woodD} p={[0, 2.55, 0.06]} s={[0.08, 2.5, 0.04]} />
      <Bx m={m.woodD} p={[0, 2.55, 0.06]} s={[3.2, 0.07, 0.04]} />
    </group>
    {/* long table */}
    <group position={[BOARD.table[0], 0, BOARD.table[2]]}>
      <Bx m={m.woodL} p={[0, 0.74, 0]} s={[3.9, 0.1, 1.3]} />
      <Bx m={m.woodD} p={[0, 0.68, 0]} s={[3.7, 0.06, 1.15]} />
      {[-1.6, 1.6].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.36, 0]} s={[0.2, 0.72, 0.9]} />)}
      <Bx m={m.gold} p={[0, 0.795, 0.55]} s={[3.6, 0.02, 0.04]} noSh />
      <Pl m={m.plaquePlay} p={[0, 0.86, -0.1]} s={[0.75, 0.3]} r={[-Math.PI / 2, 0, 0.1]} />
      <group position={[-1.0, 0.8, 0.25]}>
        <Bx m={m.cream} p={[0, 0.02, 0]} s={[0.36, 0.03, 0.5]} r={[0, 0.2, 0]} />
        <Bx m={m.paper} p={[0.02, 0.045, 0]} s={[0.32, 0.02, 0.46]} r={[0, 0.16, 0]} />
      </group>
      {[0.1, 0.2, 0.3].map((d, i) => <Bx key={i} m={i % 2 ? m.red : m.blue} p={[BOARD.doc[0] - BOARD.table[0] - 0.4 + i * 0.02, 0.84 + i * 0.015, BOARD.doc[2] - BOARD.table[2]]} s={[0.3, 0.01, 0.42]} r={[0, 0.3, 0]} />)}
      <Bx m={m.iron} p={[0.2, 0.92, 0.0]} s={[0.05, 0.22, 0.05]} />
      <mesh geometry={sphG} material={m.dark} position={[0.2, 1.06, 0.0]} scale={0.055} />
    </group>
    {/* chairs */}
    {[BOARD.chairA, BOARD.chairB, BOARD.chairC, BOARD.chairD].map((p, i) => <Chair key={i} m={m} p={p} ry={i < 2 ? Math.PI : 0} col={m.sonyBlue} tall />)}
    {/* console display at the end of the table */}
    <group position={[BOARD.proto[0], 0, BOARD.proto[2]]}>
      <Bx m={m.woodD} p={[0, 0.4, 0]} s={[0.9, 0.8, 0.6]} />
      <Bx m={m.glass} p={[0, 1.05, 0]} s={[0.8, 0.5, 0.02]} />
      <PSConsole m={m} p={[0, 0.82, 0]} sc={0.85} ry={0.4} />
    </group>
    {/* ceiling fixture */}
    <Bx m={m.woodD} p={[BOARD.cx, 4.2, 2.8]} s={[3.2, 0.16, 1.4]} />
    {[-1.0, 0, 1.0].map((x) => <Bx key={x} m={m.lamp} p={[BOARD.cx + x, 4.08, 2.8]} s={[0.7, 0.06, 0.5]} noSh />)}
    {shot === 'hero' && <Pl m={m.screenPhilips} p={[BOARD.cx + 4.4, 2.3, 1.2]} s={[1.5, 1.0]} r={[0, -0.9, 0]} />}
  </group>
);

// ---------- 4. PRESS: newspaper room ----------
export const Press: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.marble} p={[PRESS.cx, 0, 3.8]} s={[12.2, 9]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallPress} p={[PRESS.cx, 2.9, -0.62]} s={[12.2, 5.8, 0.24]} />
    {[-3.6, 0, 3.6].map((x, i) => <Pl key={i} m={i === 1 ? m.headline2 : m.headline1} p={[PRESS.cx + x, 2.2, -0.48]} s={[2.6, 3.2]} />)}
    <Bx m={m.woodD} p={[PRESS.cx, 0.42, -0.5]} s={[11.4, 0.84, 0.08]} />
    {/* TV on stand */}
    <group position={[PRESS.cx, 0, -0.18]}>
      <Bx m={m.iron} p={[0, 0.45, -0.08]} s={[1.5, 0.9, 0.6]} />
      <CRT m={m} p={[0, 0.9, 0.0]} sc={1.2} screen={m.tvGlow} />
      <Bx m={m.woodD} p={[0, 1.72, -0.05]} s={[1.0, 0.28, 0.4]} />
    </group>
    {/* press table */}
    <group position={[PRESS.papers[0], 0, PRESS.papers[2]]}>
      <Bx m={m.woodL} p={[0, 0.72, 0]} s={[2.6, 0.08, 1.05]} />
      {[-1.05, 1.05].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.36, 0]} s={[0.14, 0.72, 0.8]} />)}
      {[0, 1, 2, 3].map((i) => <Bx key={i} m={m.paper} p={[-0.8 + i * 0.5, 0.79, 0.05]} s={[0.44, 0.015, 0.3]} r={[0, 0.2 * i - 0.3, 0]} />)}
      <Microphone m={m} p={[-0.2, 0.77, 0.3]} ry={0.2} />
      <Microphone m={m} p={[0.3, 0.77, 0.32]} ry={-0.2} />
    </group>
    {/* camera flashes from the press line */}
    {[PRESS.repL, PRESS.repR, PRESS.repBack].map((p, i) => <group key={i} position={p}>
      <Bx m={m.dark} p={[0, 1.2, 0.1]} s={[0.2, 0.14, 0.1]} />
      <mesh geometry={circG} material={m.white} position={[0, 1.2, 0.17]} scale={0.06} />
    </group>)}
    <Bx m={m.iron} p={[PRESS.cx, 4.6, 0.5]} s={[9, 0.1, 0.1]} />
    {[-3, 0, 3].map((x) => <group key={x} position={[PRESS.cx + x, 4.45, 0.5]}>
      <Bx m={m.iron} p={[0, 0.1, 0]} s={[0.24, 0.05, 0.24]} />
      <Bx m={m.lamp} p={[0, 0.02, 0]} s={[0.2, 0.06, 0.2]} noSh />
    </group>)}
  </group>
);

// ---------- 5. LAB: Sony engineering workshop ----------
export const Lab: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.labFloor} p={[LAB.cx, 0, 3.7]} s={[12.2, 9]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallLab} p={[LAB.cx, 3.0, -0.62]} s={[12.2, 6.0, 0.24]} />
    <Bx m={m.wallLab} p={[LAB.cx - 6.05, 3.0, 3.7]} s={[0.2, 6.0, 8.8]} />
    <Bx m={m.wallLab} p={[LAB.cx + 6.05, 3.0, 3.7]} s={[0.2, 6.0, 8.8]} />
    {/* whiteboard */}
    <group position={[LAB.whiteboard[0], 0, LAB.whiteboard[2]]}>
      <Bx m={m.chrome} p={[0, 2.05, -0.02]} s={[3.4, 1.9, 0.06]} />
      <Pl m={m.white} p={[0, 2.05, 0.03]} s={[3.2, 1.7]} />
      {[0, 1, 2].map((i) => <Bx key={i} m={i === 0 ? m.blue : m.dark} p={[-1.1 + i * 0.35, 2.4, 0.05]} s={[0.5, 0.03, 0.02]} r={[0, 0, 0.3 - i * 0.3]} noSh />)}
      <Bx m={m.red} p={[0.9, 1.9, 0.05]} s={[0.9, 0.5, 0.02]} noSh />
      <Bx m={m.dark} p={[0.9, 2.32, 0.05]} s={[0.5, 0.06, 0.02]} noSh />
      <Bx m={m.dark} p={[0.9, 2.12, 0.05]} s={[0.7, 0.05, 0.02]} noSh />
    </group>
    <Pl m={m.screenPhilips} p={[LAB.blueprint[0], LAB.blueprint[1], LAB.blueprint[2]]} s={[1.9, 1.2]} />
    <Bx m={m.chrome} p={[LAB.blueprint[0], LAB.blueprint[1], LAB.blueprint[2] - 0.03]} s={[2.0, 1.3, 0.05]} />
    {/* workbench */}
    <group position={[LAB.bench[0], 0, LAB.bench[2]]}>
      <Bx m={m.woodL} p={[0, 0.86, 0]} s={[4.2, 0.1, 1.0]} />
      <Bx m={m.woodL} p={[0, 0.78, 0.45]} s={[4.2, 0.08, 0.1]} />
      {[-1.8, 1.8].map((x) => <Bx key={x} m={m.iron} p={[x, 0.42, 0]} s={[0.12, 0.84, 0.9]} />)}
      <Bx m={m.iron} p={[0, 0.18, 0]} s={[3.9, 0.06, 0.8]} />
      {/* CRT + console + CD */}
      <CRT m={m} p={[0.9, 0.9, 0]} sc={0.86} />
      <Bx m={m.dark} p={[0.9, 0.97, 0.36]} s={[0.5, 0.4, 0.02]} noSh />
      <Bx m={m.lightGrey} p={[-0.3, 0.96, 0.1]} s={[0.7, 0.12, 0.5]} />
      <Bx m={m.dark} p={[-0.3, 0.95, 0.37]} s={[0.42, 0.38, 0.02]} noSh />
      <group position={[-1.55, 0.93, 0.3]}>
        <Bx m={m.chrome} g={cyl16} p={[0, 0.02, 0]} s={[0.24, 0.02, 0.24]} />
        <Bx m={m.teal} g={cyl16} p={[0, 0.035, 0]} s={[0.2, 0.012, 0.2]} noSh />
        <Bx m={m.white} g={cyl16} p={[0, 0.04, 0]} s={[0.05, 0.013, 0.05]} noSh />
      </group>
      <Bx m={m.cream} p={[1.8, 1.0, 0.1]} s={[0.36, 0.22, 0.02]} r={[0, -0.3, 0]} />
      <Bx m={m.mustard} p={[-1.9, 1.04, -0.1]} s={[0.3, 0.05, 0.2]} />
      {[-0.9, -0.7, -0.5].map((x, i) => <Bx key={i} m={m.iron} p={[x, 0.96, 0.22]} s={[0.14, 0.06, 0.08]} />)}
    </group>
    {/* shelves */}
    {[-1, 1].map((s) => <group key={s} position={[LAB.cx + s * 4.2, 0, 1.4]}>
      <Bx m={m.chrome} p={[0, 1.1, 0]} s={[0.12, 2.2, 0.12]} />
      {[0.45, 0.95, 1.45, 1.95].map((y, i) => <group key={i}>
        <Bx m={m.chrome} p={[0, y, 0]} s={[0.7, 0.05, 1.8]} />
        {[0, 1, 2, 3].map((j) => <Bx key={j} m={j % 2 ? m.cream : m.grey} p={[0, y + 0.16, -0.65 + j * 0.42]} s={[0.3, 0.28, 0.32]} />)}
      </group>)}
    </group>)}
    {/* ceiling strip lights */}
    <LightBar m={m} p={[LAB.cx - 2.0, 4.6, 2.2]} w={2.6} cool />
    <LightBar m={m} p={[LAB.cx + 2.0, 4.6, 2.2]} w={2.6} cool />
    <Bx m={m.coolLamp} p={[LAB.cool[0], LAB.cool[1], LAB.cool[2]]} s={[0.06, 0.4, 0.06]} noSh />
    {shot === 'build' && <Bx m={m.paper} p={[LAB.cx + 1.6, 0.9, 4.4]} s={[0.6, 0.4, 0.02]} r={[-1.2, 0, 0]} />}
  </group>
);

// ---------- 6. STUDIO: developer-relations hall ----------
export const StudioSet: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.carpet} p={[STUDIO.cx, 0, 5.2]} s={[15, 11]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallCream} p={[STUDIO.cx, 3.1, -0.62]} s={[15, 6.2, 0.24]} />
    {/* two big doors */}
    <Door m={m} p={[STUDIO.ninDoor[0], 0, STUDIO.ninDoor[2]]} col={m.nred} sign={m.plaqueNintendo} open={false} />
    <Door m={m} p={[STUDIO.sonyDoor[0], 0, STUDIO.sonyDoor[2]]} col={m.sonyBlue} sign={m.plaqueSony} open />
    <Sign p={[STUDIO.tally[0], 0, STUDIO.tally[2]]} mat={m.tally} w={2.2} h={1.5} y={2.75} />
    <Pl m={m.plaquePlay} p={[STUDIO.cdSign[0], STUDIO.cdSign[1], STUDIO.cdSign[2]]} s={[1.5, 0.55]} />
    <Pl m={m.plaqueNintendo} p={[STUDIO.cartSign[0], STUDIO.cartSign[1], STUDIO.cartSign[2]]} s={[1.5, 0.55]} />
    <Bx m={m.gold} p={[STUDIO.cx, 4.4, -0.5]} s={[9, 0.08, 0.08]} />
    {/* reception desk */}
    <group position={[STUDIO.desk[0], 0, STUDIO.desk[2]]}>
      <Bx m={m.woodL} p={[0, 0.52, 0]} s={[2.4, 1.0, 0.7]} />
      <Bx m={m.cream} p={[0, 1.04, 0]} s={[2.5, 0.06, 0.8]} />
      <Pl m={m.plaqueSony} p={[0, 0.55, 0.36]} s={[1.3, 0.34]} />
      <Bx m={m.iron} p={[-0.7, 1.2, 0]} s={[0.36, 0.3, 0.04]} r={[0, 0.2, 0]} />
      <Bx m={m.chrome} g={cyl16} p={[0.7, 1.12, 0]} s={[0.2, 0.02, 0.2]} />
      <Bx m={m.teal} g={cyl16} p={[0.7, 1.135, 0]} s={[0.16, 0.012, 0.16]} noSh />
    </group>
    {/* CD tower */}
    <Bx m={m.glass} p={[STUDIO.cx - 1.5, 1.4, 0.1]} s={[0.5, 2.6, 0.5]} />
    {Array.from({length: 7}, (_, i) => <Bx key={i} m={i % 2 ? m.blue : m.white} g={cyl16} p={[STUDIO.cx - 1.5, 0.35 + i * 0.34, 0.1]} s={[0.22, 0.02, 0.22]} noSh />)}
    {shot === 'switch' && <>
      <Bx m={m.paper} p={[STUDIO.cx - 3.6, 2.1, 0.6]} s={[1.7, 1.1, 0.04]} r={[0, 0.5, 0]} />
      <Bx m={m.red} p={[STUDIO.cx - 3.6, 2.4, 0.62]} s={[1.2, 0.12, 0.02]} r={[0, 0.5, 0]} noSh />
    </>}
    <Bx m={m.iron} p={[STUDIO.cx, 4.9, 4.5]} s={[8, 0.1, 0.1]} />
    {[-3, 0, 3].map((x) => <group key={x} position={[STUDIO.cx + x, 4.75, 4.5]}>
      <Bx m={m.iron} p={[0, 0.1, 0]} s={[0.24, 0.05, 0.24]} />
      <Bx m={m.lamp} p={[0, 0.02, 0]} s={[0.2, 0.06, 0.2]} noSh />
    </group>)}
  </group>
);
const Door: React.FC<{m: Mats; p: V3; col: THREE.Material; sign: THREE.Material; open?: boolean}> = ({m, p, col, sign, open}) => (
  <group position={p}>
    <Bx m={m.woodD} p={[0, 1.55, 0]} s={[1.9, 3.1, 0.18]} />
    <Bx m={col} p={[0, 1.5, 0.1]} s={[1.6, 2.8, 0.08]} />
    {open && <Bx m={m.dark} p={[0, 1.5, 0.16]} s={[1.4, 2.6, 0.02]} noSh />}
    {open && <Bx m={col} p={[0.78, 1.5, 0.3]} s={[0.08, 2.7, 1.5]} r={[0, 0.35, 0]} />}
    <Pl m={sign} p={[0, 2.55, 0.16]} s={[1.2, 0.32]} />
    <mesh geometry={sphG} material={m.brass} position={[0.55, 1.35, 0.16]} scale={0.05} />
  </group>
);

// ---------- 7. STORE: game store launch ----------
export const StoreSet: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.carpet} p={[STORE.cx, 0, 3.9]} s={[12.2, 8.8]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallStore} p={[STORE.cx, 3.0, -0.62]} s={[12.2, 6.0, 0.24]} />
    {/* back shelf wall of game boxes */}
    {[-4.1, -1.4, 1.4, 4.1].map((x, bay) => <group key={bay} position={[STORE.cx + x, 0, -0.44]}>
      <Bx m={m.wood} p={[0, 1.55, 0]} s={[2.5, 2.9, 0.16]} />
      {[0.36, 1.0, 1.64, 2.28].map((y, r) => <group key={r}>
        <Bx m={m.woodD} p={[0, y, 0.12]} s={[2.4, 0.06, 0.48]} />
        {Array.from({length: 5}, (_, i) => <group key={i} position={[-0.92 + i * 0.46, y + 0.26, 0.14]}>
          <Bx m={i % 2 ? m.blue : m.nred} p={[0, 0, 0]} s={[0.38, 0.42, 0.22]} r={[0, (i % 2 ? 0.12 : -0.12), 0]} />
          <Pl m={m.gameBox} p={[0, 0, 0.115]} s={[0.3, 0.36]} />
        </group>)}
      </group>)}
    </group>)}
    <Pl m={m.retail} p={[STORE.cx, 3.0, -0.5]} s={[4.8, 1.5]} />
    <Pl m={m.price} p={[STORE.price[0], STORE.price[1], STORE.price[2]]} s={[1.4, 1.0]} />
    <Pl m={m.sold} p={[STORE.sold[0], STORE.sold[1], STORE.sold[2]]} s={[1.0, 0.7]} />
    {/* counter */}
    <group position={[STORE.counter[0], 0, STORE.counter[2]]}>
      <Bx m={m.wood} p={[0, 0.48, 0]} s={[3.2, 0.96, 0.9]} />
      <Bx m={m.cream} p={[0, 0.98, 0]} s={[3.34, 0.08, 1.02]} />
      <Pl m={m.plaquePlay} p={[0, 0.5, 0.46]} s={[2.0, 0.5]} />
      <Bx m={m.chrome} p={[0.9, 1.12, 0.0]} s={[0.46, 0.2, 0.4]} />
      <Bx m={m.dark} p={[0.9, 1.24, 0.1]} s={[0.38, 0.12, 0.26]} />
      {[0, 1, 2].map((i) => <Bx key={i} m={m.blue} p={[-1.1, 1.1 + Math.floor(i / 2) * 0.3, 0.15 + (i % 2) * 0.08]} s={[0.4, 0.28, 0.08]} r={[0, 0.15 * i, 0]} />)}
    </group>
    {/* kiosk */}
    <group position={[STORE.kiosk[0], 0, 4.3]}>
      <Bx m={m.dark} p={[0, 0.5, 0]} s={[1.3, 1.0, 0.9]} />
      <Bx m={m.iron} p={[0, 1.2, -0.1]} s={[0.16, 1.6, 0.16]} />
      <Bx m={m.dark} p={[0, 1.85, -0.02]} s={[1.2, 0.78, 0.3]} />
      <Pl m={m.tvGlow} p={[0, 1.87, 0.14]} s={[1.02, 0.6]} />
      <Bx m={m.blue} p={[0, 1.35, 0.25]} s={[0.6, 0.12, 0.2]} />
      <Bx m={m.lightGrey} p={[0, 1.42, 0.32]} s={[0.44, 0.05, 0.16]} />
    </group>
    {/* box pyramid */}
    <group position={[STORE.pyramid[0], 0, STORE.pyramid[2]]}>
      {[0, 1, 2].map((r) => Array.from({length: 4 - r}, (_, i) => <group key={`${r}-${i}`} position={[(i - (3 - r) / 2) * 0.42, 0.24 + r * 0.44, 0]}>
        <Bx m={m.blue} p={[0, 0, 0]} s={[0.38, 0.42, 0.26]} />
        <Pl m={m.gameBox} p={[0, 0, 0.135]} s={[0.3, 0.36]} />
      </group>))}
      <Pl m={m.retail} p={[0, 1.7, 0.05]} s={[1.2, 0.6]} r={[-0.2, 0, 0]} />
    </group>
    <Sign p={[STORE.sign[0], 0, STORE.sign[2]]} mat={m.plaquePlay} w={3.4} h={0.8} y={3.35} />
    <LightBar m={m} p={[STORE.cx, 4.3, 2.2]} w={5.0} />
    <LightBar m={m} p={[STORE.cx, 4.3, 5.4]} w={4.0} />
    {shot === 'launch' && <>
      <Bx m={m.gold} p={[STORE.cx, 3.9, 0.5]} s={[7.0, 0.05, 0.05]} noSh />
      {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => <mesh key={i} geometry={sphG} material={i % 2 ? m.red : m.gold} position={[STORE.cx + x, 3.7 - (i % 3) * 0.22, 0.6]} scale={0.07} noSh />)}
    </>}
  </group>
);

// ---------- 8. CHART: sales-record arena ----------
export const ChartSet: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.woodFloor} p={[CHART.cx, 0, 5.4]} s={[16.2, 12]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallChart} p={[CHART.cx, 3.4, -0.62]} s={[16.2, 6.8, 0.24]} />
    <Pl m={m.chartWall} p={[CHART.cx, 3.1, -0.48]} s={[15.4, 5.4]} />
    <Bx m={m.dark} p={[CHART.cx, 0.08, 4.0]} s={[13.0, 0.16, 6.0]} />
    {/* bars */}
    <group position={[CHART.ninBar[0], 0, CHART.ninBar[2]]}>
      <Bx m={m.nred} p={[0, 1.75, 0]} s={[1.4, 3.5, 1.0]} />
      <Bx m={m.dark} p={[0, 3.55, 0]} s={[1.5, 0.1, 1.1]} />
      <Pl m={m.plaqueNintendo} p={[0, 2.6, 0.51]} s={[1.1, 0.4]} />
      <Pl m={m.plaqueNintendo} p={[0, 1.2, 0.51]} s={[1.1, 0.4]} />
      <Crown m={m} p={[0, 3.7, 0]} sc={1.2} />
    </group>
    <group position={[CHART.psBar[0], 0, CHART.psBar[2]]}>
      <Bx m={m.sonyBlue} p={[0, 2.35, 0]} s={[1.4, 4.7, 1.0]} />
      <Bx m={m.gold} p={[0, 4.68, 0]} s={[1.5, 0.1, 1.1]} />
      <Pl m={m.plaquePlay} p={[0, 3.4, 0.51]} s={[1.1, 0.42]} />
      <Pl m={m.plaquePlay} p={[0, 1.7, 0.51]} s={[1.1, 0.42]} />
      <Pl m={m.plaquePlay} p={[0, 5.55, 0]} s={[1.5, 0.6]} />
    </group>
    {/* podium */}
    <group position={[CHART.podium[0], 0, CHART.podium[2]]}>
      <Bx m={m.dark} p={[0, 0.18, 0]} s={[1.6, 0.36, 1.3]} />
      <Bx m={m.woodD} p={[0, 0.55, 0]} s={[1.3, 0.4, 1.0]} />
      <Pl m={m.plaquePlay} p={[0, 0.5, 0.51]} s={[1.0, 0.36]} />
    </group>
    <Sign p={[CHART.title[0], 0, CHART.title[2]]} mat={m.plaquePlay} w={4.0} h={0.9} y={5.55} />
    {/* fallen crown */}
    <group position={[CHART.fallenCrown[0], CHART.fallenCrown[1], CHART.fallenCrown[2]]} rotation={[1.2, 0.7, 0.4]}>
      <Crown m={m} p={[0, 0, 0]} sc={1.1} />
    </group>
    {/* scoreboard counter */}
    <group position={[CHART.counter[0], CHART.counter[1], CHART.counter[2]]}>
      <Bx m={m.dark} p={[0, 0, 0]} s={[3.0, 1.0, 0.16]} r={[0, -0.2, 0]} />
      <Pl m={m.units} p={[0, 0, 0.1]} s={[2.8, 0.8]} r={[0, -0.2, 0]} />
    </group>
    {/* stage lights + confetti */}
    <Bx m={m.iron} p={[CHART.cx, 6.1, 4.0]} s={[12, 0.12, 0.12]} />
    {[-4, 0, 4].map((x) => <group key={x} position={[CHART.cx + x, 5.9, 4.0]}>
      <Bx m={m.iron} p={[0, 0.15, 0]} s={[0.3, 0.06, 0.3]} />
      <Bx m={m.lamp} p={[0, 0.02, 0]} s={[0.24, 0.06, 0.24]} noSh />
    </group>)}
    {shot === 'record' && Array.from({length: 26}, (_, i) => {
      const a = (i / 26) * Math.PI * 2, r = 2.2 + (i % 5) * 0.7;
      return <Bx key={i} m={i % 3 === 0 ? m.gold : i % 3 === 1 ? m.red : m.white} p={[CHART.cx + Math.cos(a) * r, 2.5 + ((i * 37) % 28) / 10, 2.0 + Math.sin(a) * r]} s={[0.08, 0.02, 0.14]} r={[a, a * 0.7, 0]} noSh />;
    })}
  </group>
);
