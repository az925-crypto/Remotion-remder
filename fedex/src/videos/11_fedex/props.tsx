// Custom 1973 sets & hero props for 11_fedex — v3 TOTAL REBUILD. Seven FULL LIVING environments (airport, office, bank,
// vegas, casino, meeting, hq), each with its own floor/wall/palette and built in three depth layers so no frame is ever
// an empty box. Strict grounding (y = surfaceTop + h/2 + 0.01), soft spot lighting, emissive neon + low halos.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon, type Tod} from '../../engine/look/look';
import {drawWood, drawAsphalt, drawSidewalk, drawBrick} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';
import {cl} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {SHOT_REAL as R} from './timeline';
import {LightRig, Glow, NeonPanel} from './lighting';
import {FX, TOP, ROOM, AIRPORT, OFFICE, BANK, VEGAS, CASINO, MEETING, HQ} from './layout';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------- geometry ----------
const box = new THREE.BoxGeometry(1, 1, 1);const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const cyl6 = new THREE.CylinderGeometry(1, 1, 1, 6);
const sph = new THREE.SphereGeometry(1, 22, 16);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 32);
const cone = new THREE.ConeGeometry(1, 1, 20);
const torus = new THREE.TorusGeometry(1, 0.12, 12, 28);

// ---------- procedural textures ----------
/** FedEx wordmark — "Fed" purple + "Ex" orange, correct kerning, never "FeEx" */
const fedexLogo = (w = 512, h = 192, bg = 'transparent') => {
  const c = cv(w, h), g = c.getContext('2d')!;
  if (bg !== 'transparent') { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const fs = h * 0.62;
  g.font = `900 ${fs}px ${FONT}`;
  const fed = 'Fed', ex = 'Ex';
  const wFed = g.measureText(fed).width, wEx = g.measureText(ex).width, total = wFed + wEx;
  const x0 = (w - total) / 2;
  g.fillStyle = FX.purple; g.fillText(fed, x0 + wFed / 2, h * 0.55);
  g.fillStyle = FX.orange; g.fillText(ex, x0 + wFed + wEx / 2, h * 0.55);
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
  g.fillStyle = '#9a917c'; for (let r = 0; r < 4; r++) g.fillRect(32, 214 + r * 30, 448 - (r % 3) * 60, 10);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 140px ${FONT}`; g.fillText('$24,000', 256, 458);
  g.fillStyle = '#b2391f'; g.font = `900 58px ${FONT}`; g.fillText('DUE MONDAY', 256, 566);
  g.fillStyle = INK; g.font = `900 26px ${FONT}`; g.fillText('PAY OR NO FLIGHT', 256, 626);
  return tex(c);
};
const billTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#f6e0c8'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 248);
  g.fillStyle = '#b2391f'; g.fillRect(0, 0, 256, 66); g.fillStyle = '#f6e0c8'; g.textAlign = 'center'; g.font = `900 34px ${FONT}`; g.fillText('BILL', 128, 46);
  g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.fillText('OVERDUE', 128, 120);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 5; r++) g.fillRect(28, 150 + r * 18, 200 - (r % 3) * 30, 8);
  return tex(c);
};
const checkTex = () => {
  const c = cv(900, 420), g = c.getContext('2d')!; g.fillStyle = '#eef4ff'; g.fillRect(0, 0, 900, 420);
  g.lineWidth = 12; g.strokeStyle = FX.purple; g.strokeRect(10, 10, 880, 400);
  g.fillStyle = FX.purple; g.fillRect(10, 10, 880, 80); g.fillStyle = FX.cream; g.textAlign = 'center';
  g.font = `900 42px ${FONT}`; g.fillText('INVESTOR CHEQUE', 450, 62);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `900 28px ${FONT}`; g.fillText('PAY TO: FEDEX CORP.', 46, 160);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.font = `900 104px ${FONT}`; g.fillText('$11,000,000', 450, 286);
  g.fillStyle = INK; g.textAlign = 'left'; g.font = `600 28px ${FONT}`; g.fillText('ELEVEN MILLION DOLLARS', 46, 364);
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
  const c = cv(640, 460), g = c.getContext('2d')!; g.fillStyle = '#20304f'; g.fillRect(0, 0, 640, 460);
  g.fillStyle = '#37507c'; g.beginPath();
  g.moveTo(70, 150); g.lineTo(540, 120); g.lineTo(575, 240); g.lineTo(470, 360); g.lineTo(190, 360); g.lineTo(80, 280); g.closePath(); g.fill();
  g.strokeStyle = '#8fb0e0'; g.lineWidth = 3; g.stroke();
  g.fillStyle = FX.orange; g.font = `900 22px ${FONT}`; g.textAlign = 'center'; g.fillText('MEMPHIS', 320, 250);
  for (const [x, y] of [[150, 180], [250, 210], [370, 170], [470, 215], [300, 310], [420, 300], [190, 290]]) { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }
  g.strokeStyle = '#ffd27a'; g.lineWidth = 3; for (const [x, y] of [[150, 180], [370, 170], [470, 215], [420, 300]]) { g.beginPath(); g.moveTo(320, 250); g.lineTo(x, y); g.stroke(); }
  g.fillStyle = FX.cream; g.font = `900 30px ${FONT}`; g.fillText('1973 ROUTE PLAN', 320, 48);
  return tex(c);
};
const cashChartTex = () => {
  const c = cv(560, 420), g = c.getContext('2d')!; g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 560, 420);
  g.strokeStyle = '#6e3b22'; g.lineWidth = 12; g.strokeRect(6, 6, 548, 408);
  g.fillStyle = INK; g.font = `900 34px ${FONT}`; g.textAlign = 'center'; g.fillText('CASH RESERVE', 280, 54);
  g.strokeStyle = '#b8b0a0'; g.lineWidth = 2; for (let y = 120; y < 360; y += 46) { g.beginPath(); g.moveTo(40, y); g.lineTo(520, y); g.stroke(); }
  g.strokeStyle = '#c8342a'; g.lineWidth = 11; g.beginPath(); g.moveTo(50, 130); g.lineTo(190, 175); g.lineTo(330, 265); g.lineTo(510, 350); g.stroke();
  g.beginPath(); g.moveTo(470, 320); g.lineTo(512, 352); g.lineTo(500, 300); g.closePath(); g.fillStyle = '#c8342a'; g.fill();
  g.fillStyle = '#b2391f'; g.font = `900 26px ${FONT}`; g.textAlign = 'left'; g.fillText('FALLING', 40, 392);
  return tex(c);
};
const worldTex = () => {
  const W = 1024, H = 512, c = cv(W, H), g = c.getContext('2d')!;
  const og = g.createLinearGradient(0, 0, 0, H); og.addColorStop(0, '#1b4a74'); og.addColorStop(0.5, '#2a6a9a'); og.addColorStop(1, '#1b4a74');
  g.fillStyle = og; g.fillRect(0, 0, W, H);
  // equirectangular projection: x = (lon+180)/360, y = (90-lat)/180
  const P = (lon: number, lat: number): [number, number] => [(lon + 180) / 360 * W, (90 - lat) / 180 * H];
  const land = (pts: [number, number][], col: string) => {
    g.beginPath();
    pts.forEach(([lon, lat], i) => { const [x, y] = P(lon, lat); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = '#2c6f45'; g.lineWidth = 2; g.stroke();
  };
  const GREEN = '#3f9a5e';
  land([[-168, 65], [-140, 70], [-118, 70], [-95, 73], [-75, 70], [-60, 55], [-55, 47], [-66, 44], [-71, 42], [-76, 35], [-81, 25], [-97, 26], [-105, 20], [-115, 30], [-125, 40], [-125, 49], [-136, 58], [-152, 60]], GREEN);   // N America
  land([[-55, 82], [-20, 82], [-18, 72], [-30, 66], [-45, 60], [-58, 68]], '#e6f0f6');                                                                                                                    // Greenland
  land([[-80, 10], [-60, 11], [-50, 1], [-35, -5], [-38, -22], [-48, -30], [-58, -38], [-66, -46], [-71, -53], [-76, -50], [-72, -35], [-70, -20], [-80, -5]], GREEN);                                    // S America
  land([[-17, 15], [-6, 36], [10, 37], [32, 32], [43, 12], [51, 12], [42, -2], [40, -16], [35, -25], [25, -34], [18, -34], [12, -18], [8, 4], [-8, 5]], GREEN);                                              // Africa
  land([[-10, 36], [0, 44], [12, 45], [30, 45], [42, 42], [52, 46], [62, 56], [92, 62], [122, 56], [140, 50], [152, 60], [172, 66], [180, 64], [180, 44], [140, 34], [122, 22], [108, 10], [100, 6], [95, 16], [80, 8], [70, 22], [58, 26], [48, 30], [40, 36], [28, 36], [18, 38], [8, 38], [0, 36]], GREEN);  // Europe + Asia
  land([[113, -22], [131, -12], [145, -10], [153, -25], [150, -38], [140, -38], [128, -32], [115, -34]], GREEN);                                                                                              // Australia
  land([[-180, -68], [-120, -72], [-60, -70], [0, -70], [60, -68], [120, -70], [180, -68], [180, -90], [-180, -90]], '#e6f0f6');                                                                              // Antarctica
  g.strokeStyle = 'rgba(220,240,255,0.12)'; g.lineWidth = 1.5;
  for (let i = 1; i < 8; i++) { const y = i * H / 8; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let i = 1; i < 16; i++) { const x = i * W / 16; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  g.fillStyle = 'rgba(240,248,255,.8)'; g.fillRect(0, 0, W, 9); g.fillRect(0, H - 9, W, 9);
  return tex(c);
};
const neonTex = (t: string, col: string, bg = '#0a0620') => {
  const c = cv(768, 256), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 768, 256);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 116px ${FONT}`;
  g.shadowColor = col; g.shadowBlur = 36; g.strokeStyle = col; g.lineWidth = 8; g.strokeText(t, 384, 132); g.fillStyle = '#fff'; g.fillText(t, 384, 132);
  return tex(c);
};
const skyTex = (kind: 'night' | 'morning' | 'sunrise' | 'golden' | 'day') => {
  const c = cv(1024, 512), g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 512);
  const P: Record<string, [number, string][]> = {
    night: [[0, '#05060f'], [0.7, '#0e1730'], [1, '#26305a']],
    morning: [[0, '#2f6fd0'], [0.5, '#6fa3e2'], [0.85, '#cfe0f0'], [1, '#eef3f4']],
    sunrise: [[0, '#3f52b0'], [0.45, '#c9819f'], [0.8, '#ffc881'], [1, '#f0a878']],
    golden: [[0, '#33408f'], [0.45, '#b0708f'], [0.8, '#f2a86e'], [1, '#ffcf92']],
    day: [[0, '#2f6fd0'], [0.4, '#5f9ae2'], [0.75, '#a9cdf0'], [1, '#dfe8f0']],
  };
  P[kind].forEach(([k, col]) => gr.addColorStop(k, col));
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  return tex(c, true);
};
const carpetTex = (base: string, line: string) => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.015 + (i % 5) * 0.004})`; g.fillRect((i * 97) % 256, (i * 53) % 256, 2, 2); }
  g.strokeStyle = line; g.lineWidth = 3; g.globalAlpha = 0.3;
  for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(256, x); g.stroke(); }
  for (let x = 32; x < 256; x += 64) for (let y = 32; y < 256; y += 64) { g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x, y - 8); g.lineTo(x + 8, y); g.lineTo(x, y + 8); g.closePath(); g.stroke(); }
  const t = tex(c, true); t.repeat.set(10, 8); return t;
};
const marbleTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#cfcabe'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 18; i++) { g.strokeStyle = i % 3 ? 'rgba(120,112,104,.18)' : 'rgba(60,56,54,.22)'; g.lineWidth = 1 + (i % 3); g.beginPath(); let x = (i * 83) % 256, y = (i * 151) % 256; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += 30 + ((i * 17 + k * 29) % 40); y += ((i * 31 + k * 47) % 40) - 20; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(90,80,70,.35)'; g.lineWidth = 3; for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(256, i * 128); g.stroke(); }
  const t = tex(c, true); t.repeat.set(6, 5); return t;
};
const slotsTex = () => {
  const c = cv(256, 384), g = c.getContext('2d')!; g.fillStyle = '#2a1a2e'; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#e0b040'; g.fillRect(8, 8, 240, 60);
  g.fillStyle = '#101018'; g.fillRect(20, 84, 216, 150);
  for (let i = 0; i < 3; i++) { g.fillStyle = ['#c8342a', '#f2c23a', '#3f8a86'][i]; g.fillRect(34 + i * 66, 100, 52, 118); }
  g.fillStyle = '#f2c23a'; g.font = `900 30px ${FONT}`; g.textAlign = 'center'; g.fillText('JACKPOT', 128, 40);
  g.fillStyle = '#8faeff'; for (let i = 0; i < 6; i++) g.fillRect(30 + i * 34, 270, 22, 22);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(4, 4, 248, 376);
  return tex(c);
};

// ---------- materials ----------
function useFedexMats() {
  return useMemo(() => {
    const woodF = drawWood('#8a5a34', {planks: 5, seed: 7}); woodF.repeat.set(7, 6);
    const darkWoodT = drawWood('#4a2f1c', {planks: 4, seed: 11}); darkWoodT.repeat.set(4, 3);
    const asph = drawAsphalt('#3a3a42'); asph.repeat.set(12, 12);
    const road = drawAsphalt('#26262c'); road.repeat.set(4, 22);
    const walk = drawSidewalk('#6a6660'); walk.repeat.set(8, 8);
    const casinoCarpet = carpetTex('#3a1c22', '#d8b04a');
    const meetCarpet = carpetTex('#5b5a58', '#8a8378');
    const signCache = new Map<string, THREE.Material>();
    const signMat = (lines: any, o: any = {}) => { const key = JSON.stringify([lines, o]); if (!signCache.has(key)) signCache.set(key, new THREE.MeshToonMaterial({gradientMap: ramp, map: plaqueTex(lines, o), side: THREE.DoubleSide})); return signCache.get(key)!; };
    return {
      purple: lookToon({color: FX.purple}), purpleL: lookToon({color: FX.purpleL, emissive: '#1a0836'}), purpleD: lookToon({color: FX.purpleD}),
      orange: lookToon({color: FX.orange, emissive: '#2a1200'}), orangeD: lookToon({color: FX.orangeD}),
      cream: lookToon({color: FX.cream}), white: lookToon({color: FX.white}), steel: lookToon({color: FX.steel}), steelD: lookToon({color: FX.steelD}),
      dark: lookToon({color: '#2a2430'}), night: lookToon({color: '#0e1530'}), nightL: lookToon({color: '#1a2650'}),
      glass: new THREE.MeshBasicMaterial({color: '#bcd6ea', transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide}),
      windGlass: new THREE.MeshBasicMaterial({color: '#9fc0e0', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide}),
      darkGlass: new THREE.MeshBasicMaterial({color: '#0c1428', transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide}),
      winGlass: new THREE.MeshBasicMaterial({color: '#122238', transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide}),
      dayGlass: new THREE.MeshBasicMaterial({color: '#cfe6f5', transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.8, 1.55, 1.0), toneMapped: false}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false}),
      felt: lookToon({color: FX.felt}), feltD: lookToon({color: FX.feltD}),
      gold: lookToon({color: FX.gold, emissive: '#3a2406'}), brass: lookToon({color: '#cfa042', emissive: '#2a1a05'}),
      cash: lookToon({color: FX.cash}), paper: lookToon({color: '#efe6d0'}),
      chipR: lookToon({color: FX.red}), chipG: lookToon({color: FX.green}), chipB: lookToon({color: '#1a1a1e'}), chipW: lookToon({color: '#f4f2ea'}),
      red: lookToon({color: FX.red}), green: lookToon({color: FX.green}), blue: lookToon({color: FX.blue}),
      neonBlue: new THREE.MeshBasicMaterial({color: '#39d0ff', toneMapped: false, fog: false}),
      runway: lookToon({map: asph}), asphalt: lookToon({map: asph}), road: lookToon({map: road}), sidewalk: lookToon({map: walk}),
      wood: lookToon({map: woodF}), darkWood: lookToon({map: darkWoodT}),
      casinoCarpet: lookToon({map: casinoCarpet}), meetCarpet: lookToon({map: meetCarpet}), marble: lookToon({map: marbleTex()}),
      brick: lookToon({map: drawBrick('#a84a2a', '#cdbb98')}), concrete: lookToon({color: '#9aa0a8'}), concreteD: lookToon({color: '#6b7078'}),
      steelFloor: lookToon({color: '#4a5058'}), panelWood: lookToon({color: '#5a3a24'}),
      fedex: new THREE.MeshToonMaterial({gradientMap: ramp, map: fedexLogo(), transparent: true}),
      invoice: new THREE.MeshBasicMaterial({map: invoiceTex(), side: THREE.DoubleSide}),
      bill: new THREE.MeshBasicMaterial({map: billTex(), side: THREE.DoubleSide}),
      check: new THREE.MeshBasicMaterial({map: checkTex(), side: THREE.DoubleSide}),
      passbook: new THREE.MeshBasicMaterial({map: passbookTex(), side: THREE.DoubleSide, toneMapped: false}),
      usaMap: new THREE.MeshBasicMaterial({map: usaMapTex(), side: THREE.DoubleSide}),
      cashChart: new THREE.MeshBasicMaterial({map: cashChartTex(), side: THREE.DoubleSide}),
      world: new THREE.MeshToonMaterial({gradientMap: ramp, map: worldTex(), emissive: '#0a1c2e'}),
      slots: lookToon({map: slotsTex()}),
      neonVegas: new THREE.MeshBasicMaterial({map: neonTex('LAS VEGAS', FX.neonGold), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonCasino: new THREE.MeshBasicMaterial({map: neonTex('CASINO', FX.neonBlue), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonRoyal: new THREE.MeshBasicMaterial({map: neonTex('ROYALE', FX.neonGold), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonHotel: new THREE.MeshBasicMaterial({map: neonTex('HOTEL', FX.neonPink), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      neonJackpot: new THREE.MeshBasicMaterial({map: neonTex('JACKPOT', FX.neonGold), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      gold27: new THREE.MeshBasicMaterial({map: plaqueTex([{t: '$27,000', col: '#2a1a05', k: 2.0}, {t: 'FROM $5,000', col: '#5a3a10', k: 0.8}], {bg: FX.gold, bd: '#8a5a12', w: 512, h: 256}), side: THREE.DoubleSide, toneMapped: false, fog: false}),
      sign: signMat,
      skyNight: new THREE.MeshBasicMaterial({map: skyTex('night'), side: THREE.BackSide, fog: false}),
      skyMorning: new THREE.MeshBasicMaterial({map: skyTex('morning'), side: THREE.BackSide, fog: false}),
      skySunrise: new THREE.MeshBasicMaterial({map: skyTex('sunrise'), side: THREE.BackSide, fog: false}),
      skyGolden: new THREE.MeshBasicMaterial({map: skyTex('golden'), side: THREE.BackSide, fog: false}),
      skyDay: new THREE.MeshBasicMaterial({map: skyTex('day'), side: THREE.BackSide, fog: false}),
      skyCap: new THREE.MeshBasicMaterial({color: '#9fc2ee', side: THREE.DoubleSide, fog: false}),
      skyCapNight: new THREE.MeshBasicMaterial({color: '#05060f', side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}
export type FedexMats = ReturnType<typeof useFedexMats>;
export {useFedexMats};

// ---------- generic builders ----------
const M = ({g = box, m, p, s, r = [0, 0, 0] as V3, sh = true, rc = true}: {g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const on = (top: number, h: number) => top + h / 2 + 0.01;

/** hand world positions of a staged character at frame f (same forward kinematics the camera/rig use) */
const handsOf = (people: any[] | undefined, who: string, f: number): {L: THREE.Vector3; R: THREE.Vector3} | null => {
  const p = people?.find((q) => q.who === who); if (!p) return null;
  const q = charPts(p, f, new THREE.Vector3(p.p[0], 1.7, p.p[2] + 6));
  return {L: q.handL, R: q.handR};
};

/** full room: floor + back wall + 2 side walls + ceiling + baseboard + wall panel band. Sized big (ROOM) so the 9:16
 *  frustum never reaches an edge (anti void-leak). */
export const Room: React.FC<{m: FedexMats; w?: number; d?: number; h?: number; floor: THREE.Material; wall: THREE.Material; wainscot?: THREE.Material; trim?: THREE.Material; ceil?: THREE.Material; openBack?: boolean}> =
  ({m, w = ROOM.w, d = ROOM.d, h = ROOM.h, floor, wall, wainscot, trim, ceil, openBack}) => {
    // BACK WALL pinned at z=-12 (all background art is hung at z~-11.x) and the floor runs FORWARD to z=-12+d, so the
    // camera (usually z~+4..16) always sits inside the box: no wall is ever missed, and no void leaks at the frame edge.
    const bz = -12, cz = bz + d / 2;
    return (
    <>
      <mesh geometry={plane} material={floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, cz]} scale={[w, d, 1]} receiveShadow />
      <mesh geometry={plane} material={ceil ?? wall} rotation={[Math.PI / 2, 0, 0]} position={[0, h, cz]} scale={[w, d, 1]} />
      {!openBack && <M m={wall} p={[0, h / 2, bz]} s={[w, h, 0.4]} />}
      <M m={wall} p={[-w / 2, h / 2, cz]} s={[0.4, h, d]} />
      <M m={wall} p={[w / 2, h / 2, cz]} s={[0.4, h, d]} />
      {/* baseboard + wainscot band + ceiling moulding (architecture detail) */}
      {!openBack && <M m={trim ?? wall} p={[0, 0.18, bz + 0.22]} s={[w, 0.36, 0.06]} sh={false} />}
      <M m={trim ?? wall} p={[-w / 2 + 0.22, 0.18, cz]} s={[0.06, 0.36, d]} sh={false} />
      <M m={trim ?? wall} p={[w / 2 - 0.22, 0.18, cz]} s={[0.06, 0.36, d]} sh={false} />
      {wainscot && <><M m={wainscot} p={[-w / 2 + 0.24, 0.75, cz]} s={[0.05, 1.1, d]} sh={false} /><M m={wainscot} p={[w / 2 - 0.24, 0.75, cz]} s={[0.05, 1.1, d]} sh={false} />{!openBack && <M m={wainscot} p={[0, 0.75, bz + 0.24]} s={[w, 1.1, 0.05]} sh={false} />}</>}
      {!openBack && <M m={trim ?? wall} p={[0, h - 0.3, bz + 0.24]} s={[w, 0.22, 0.08]} sh={false} />}
    </>
    );
  };

/** soft 3D cloud cluster (drifts slowly) */
export const Cloud: React.FC<{p: V3; s?: number; f?: number; col?: THREE.Material}> = ({p, s = 1, f = 0, col}) => (
  <group position={[p[0] + Math.sin(f / 30 * 0.05 + p[0]) * 2.5, p[1] + Math.sin(f / 30 * 0.07 + p[2]) * 0.4, p[2]]} scale={s}>
    {[[0, 0, 0, 1.2], [1.1, -0.15, 0.2, 0.9], [-1.0, -0.1, -0.15, 0.85], [0.5, 0.35, -0.1, 0.8], [-0.5, 0.3, 0.15, 0.75], [1.7, -0.25, 0.0, 0.6]].map(([x, y, z, r], i) => (
      <mesh key={i} geometry={sph} material={col} position={[x, y, z]} scale={r} />
    ))}
  </group>
);
const cloudMat = () => new THREE.MeshToonMaterial({gradientMap: ramp, color: '#ffffff'});

/** proportional FedEx cargo plane: tapered fuselage, swept wings, 2 under-wing turbofans, tail fin + logo, gear, nav lights */
export const Plane: React.FC<{m: FedexMats; p: V3; ry?: number; s?: number; climb?: number; pitch?: number; ground?: boolean; lights?: boolean; cloud?: THREE.Material}> = ({m, p, ry = 0, s = 1, climb = 0, pitch = 0, ground = true, lights = true, cloud}) => (
  <group position={[p[0], p[1] + climb, p[2]]} rotation={[0, ry, pitch]} scale={s}>
    {ground && <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.7, 1.2, 1]} />}
    {/* fuselage (tapered at nose + tail) */}
    <mesh geometry={cyl} material={m.white} rotation={[0, 0, Math.PI / 2]} position={[0, 1.0, 0]} scale={[0.48, 4.2, 0.48]} />
    <mesh geometry={sph} material={m.white} position={[2.2, 1.0, 0]} scale={[0.5, 0.48, 0.48]} />
    <mesh geometry={cone} material={m.white} position={[-2.9, 1.05, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.46, 1.4, 0.46]} />
    {/* livery stripes */}
    <M m={m.purple} p={[0, 0.72, 0]} s={[4.6, 0.1, 0.99]} />
    <M m={m.orange} p={[0, 0.66, 0]} s={[4.6, 0.05, 0.995]} />
    {/* cockpit glass */}
    <M m={m.windGlass} p={[2.25, 1.12, 0]} s={[0.42, 0.26, 0.6]} r={[0, 0, 0.4]} />
    {/* swept-back thin wings */}
    <M m={m.steel} p={[-0.25, 0.92, 0]} s={[1.1, 0.1, 7.4]} r={[0, 0, 0.12]} />
    <M m={m.steelD} p={[-0.25, 0.92, 0]} s={[0.4, 0.12, 7.4]} r={[0, 0, 0.12]} />
    {/* under-wing turbofans */}
    {[-2.1, 2.1].map((z) => <group key={z}><M m={m.steelD} p={[0.85, 0.6, z]} s={[0.62, 0.42, 0.42]} r={[Math.PI / 2, 0, 0]} /><M m={m.night} p={[1.0, 0.6, z]} s={[0.34, 0.32, 0.32]} r={[Math.PI / 2, 0, 0]} /><M m={m.steel} p={[0.45, 0.6, z]} s={[0.3, 0.3, 0.34]} r={[Math.PI / 2, 0, 0]} /></group>)}
    {/* tail fin + horizontal stabiliser + logo */}
    <M m={m.purple} p={[-2.5, 1.9, 0]} s={[1.0, 1.7, 0.14]} r={[0, 0, -0.3]} />
    <M m={m.steel} p={[-2.6, 1.0, 0]} s={[0.55, 0.12, 2.6]} />
    <mesh geometry={plane} material={m.fedex} position={[-2.447, 2.07, 0.08]} rotation={[0, 0, -0.3]} scale={[0.66, 0.25, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[-2.447, 2.07, -0.08]} rotation={[0, Math.PI, -0.3]} scale={[0.66, 0.25, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[0.4, 1.15, 0.5]} scale={[1.6, 0.5, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[0.4, 1.15, -0.5]} rotation={[0, Math.PI, 0]} scale={[1.6, 0.5, 1]} />
    {/* landing gear */}
    {ground && <><M m={m.dark} p={[1.6, 0.4, 0]} s={[0.08, 0.8, 0.08]} /><M m={m.dark} p={[1.6, 0.1, 0]} s={[0.5, 0.24, 0.24]} r={[Math.PI / 2, 0, 0]} /><M m={m.dark} p={[-0.4, 0.36, 1.15]} s={[0.08, 0.72, 0.08]} /><M m={m.dark} p={[-0.4, 0.36, -1.15]} s={[0.08, 0.72, 0.08]} /></>}
    {/* navigation lights */}
    {lights && <>{[[-0.25, 0.92, 3.6], [-0.25, 0.92, -3.6]].map((q, i) => <mesh key={i} geometry={sph} material={m.bulb} position={q as V3} scale={0.07} />)}<mesh geometry={sph} material={m.bulb} position={[-2.6, 2.9, 0]} scale={0.06} /></>}
  </group>
);

export const Van: React.FC<{m: FedexMats; p: V3; ry?: number; box?: boolean}> = ({m, p, ry = 0, box = false}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.5, 0.8, 1]} />
    <M m={m.white} p={[0, 1.0, 0]} s={[3.4, 1.7, 1.7]} />
    <M m={m.purple} p={[0, 0.55, 0]} s={[3.42, 0.3, 1.72]} />
    <M m={m.windGlass} p={[1.6, 1.35, 0]} s={[0.4, 0.6, 1.4]} r={[0, 0, -0.15]} />
    <mesh geometry={plane} material={m.fedex} position={[0, 1.06, 0.87]} scale={[1.5, 0.5, 1]} />
    {box && <><Crate m={m} p={[-0.6, 1.85, 0]} s={0.6} h={0.5} /><Crate m={m} p={[0.4, 1.85, 0]} s={0.6} h={0.5} /></>}
    {[[-1.1, 0.9], [1.1, 0.9], [-1.1, -0.9], [1.1, -0.9]].map(([x, z], i) => <M key={i} m={m.dark} p={[x, 0.36, z]} s={[0.36, 0.36, 0.24]} r={[Math.PI / 2, 0, 0]} />)}
  </group>
);
export const Crate: React.FC<{m: FedexMats; p: V3; s?: number; ry?: number; h?: number}> = ({m, p, s = 1, ry = 0, h = 0.7}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M m={m.cream} p={[0, h / 2, 0]} s={[h, h, h]} />
    <mesh geometry={plane} material={m.fedex} position={[0, h / 2, h / 2 + 0.006]} scale={[h * 0.9, h * 0.4, 1]} />
  </group>
);
const Bulb: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 0.1}) => <mesh geometry={sph} material={m.bulb} position={p} scale={s} />;
const Plant: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh geometry={cyl} material={m.red} position={[0, 0.3, 0]} scale={[0.26, 0.5, 0.26]} />
    {[[0, 0.9, 0, 0.5], [0.3, 1.1, 0.1, 0.4], [-0.28, 1.0, -0.1, 0.42], [0.1, 1.3, -0.2, 0.36]].map(([x, y, z, r], i) => <mesh key={i} geometry={sph} material={m.green} position={[x, y, z]} scale={r} />)}
  </group>
);

// =====================================================================================================
// AIRPORT — living world (Scene 01 · 03 · 12 · 16)
// =====================================================================================================
/** fuel TANKER (cab + barrel) — monday refuel beat */
const Tanker: React.FC<{m: FedexMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.9, 0.9, 1]} />
    <M m={m.steel} p={[-1.35, 0.72, 0]} s={[1.5, 1.44, 1.5]} />
    <M m={m.windGlass} p={[-0.72, 1.05, 0]} s={[0.3, 0.52, 1.32]} />
    <mesh geometry={cyl} material={m.white} rotation={[0, 0, Math.PI / 2]} position={[0.95, 1.25, 0]} scale={[0.76, 3.1, 0.76]} />
    <M m={m.orange} p={[0.95, 0.66, 0]} s={[3.1, 0.16, 1.54]} />
    <M m={m.dark} p={[2.5, 1.25, 0]} s={[0.3, 0.5, 1.0]} />
    {[[-1.7, 0.78], [0.2, 0.78], [1.8, 0.78], [-1.7, -0.78], [0.2, -0.78], [1.8, -0.78]].map(([x, z], i) => <M key={i} m={m.dark} p={[x, 0.36, z]} s={[0.42, 0.42, 0.26]} r={[Math.PI / 2, 0, 0]} />)}
  </group>
);
/** fuel hose between two world points */
const Hose: React.FC<{m: FedexMats; a: V3; b: V3; r?: number}> = ({m, a, b, r = 0.055}) => {
  const q = useMemo(() => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length();
    return {pos: va.clone().add(vb).multiplyScalar(0.5).toArray() as V3, len, quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())};
  }, [a, b]);
  return <mesh geometry={cyl} material={m.dark} position={q.pos} scale={[r, q.len, r]} quaternion={q.quat} />;
};

export const AirportSet: React.FC<{m: FedexMats; f: number; mode?: 'night' | 'morning' | 'sunrise' | 'golden'}> = ({m, f, mode = 'morning'}) => {
  const cloud = useMemo(cloudMat, []);
  const sky = mode === 'night' ? m.skyNight : mode === 'morning' ? m.skyMorning : mode === 'sunrise' ? m.skySunrise : m.skyGolden;
  const cap = mode === 'night' ? m.skyCapNight : m.skyCap;
  // 12 monday: the hero ship refuels, then rotates tail-down and climbs out. Everything else is unchanged.
  const tu = mode === 'sunrise' ? cl((f / 30 - R.monday - 1.6) / 3.2) : 0;
  const te = tu * tu * (3 - 2 * tu);
  const heroClimb = mode === 'golden' ? Math.sin(f / 30 * 0.5) * 0.6 + 2.2 : mode === 'sunrise' ? te * 6.0 : 0;
  const heroPitch = mode === 'sunrise' ? te * 0.42 : 0;
  const gearDown = mode === 'golden' ? false : mode === 'sunrise' ? tu < 0.1 : true;
  return (
  <group position={[AIRPORT.cx, 0, 0]}>
    <mesh geometry={plane} material={m.runway} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 6]} scale={[90, 60, 1]} receiveShadow />
    <mesh position={[0, 60, 10]} material={sky}><cylinderGeometry args={[260, 260, 170, 48, 1, true]} /></mesh>
    <mesh position={[0, 146, 10]} rotation={[Math.PI / 2, 0, 0]} material={cap}><circleGeometry args={[260, 32]} /></mesh>
    {/* clouds */}
    {[[-26, 30, -34, 2.4], [-6, 34, -42, 3.0], [18, 31, -38, 2.6], [40, 33, -36, 2.2], [-40, 29, -30, 2.0], [8, 38, -52, 3.4], [30, 30, -28, 2.0]].map(([x, y, z, s], i) => <Cloud key={i} p={[x, y, z]} s={s} f={f} col={cloud} />)}
    {/* horizon: distant terminal + mountains */}
    <M m={m.concreteD} p={[-46, 3.4, -30]} s={[40, 6.8, 6]} />
    {[[-60, 6, -40], [-34, 4, -44], [-8, 5, -46], [22, 4.5, -44], [52, 6.5, -40]].map(([x, h, z], i) => <mesh key={i} geometry={cone} material={m.concreteD} position={[x, h / 2, z]} scale={[h * 1.1, h, h * 0.6]} />)}
    <LightRig p={{hemi: {sky: mode === 'night' ? '#2a3558' : '#eaf2ff', ground: '#4a4438', i: mode === 'night' ? 0.22 : 0.4}, key: {c: mode === 'night' ? '#b0c6ff' : mode === 'golden' ? '#ffcf8a' : '#fff4e0', i: mode === 'night' ? 26 : 34, pos: [10, 16, 12], target: [0, 0, 4], angle: 0.9, dist: 44}}}>
    </LightRig>
    {/* tarmac markings */}
    {Array.from({length: 14}, (_, i) => <M key={'d' + i} m={m.cream} p={[i * 3 - 20, 0.012, 13]} s={[1.4, 0.01, 0.16]} />)}
    {Array.from({length: 10}, (_, i) => <M key={'y' + i} m={m.gold} p={[-24, 0.014, 10 - i * 1.6]} s={[0.14, 0.01, 1.1]} />)}
    {/* runway edge lights + cones */}
    {Array.from({length: 10}, (_, i) => <><mesh key={'el' + i} geometry={sph} material={m.bulb} position={[i * 3 - 14, 0.22, 2.0]} scale={0.1} /><mesh key={'er' + i} geometry={sph} material={m.bulb} position={[i * 3 - 14, 0.22, 16.0]} scale={0.1} /></>)}
    {[[-13, 0, 9], [-11.4, 0, 9.2], [-9.8, 0, 9.4]].map((q, i) => <mesh key={'c' + i} geometry={cone} material={m.orange} position={q as V3} scale={[0.22, 0.5, 0.22]} />)}
    {/* hangar (curved) + ATC tower with radar */}
    <group position={AIRPORT.hangar}>
      <mesh geometry={cyl} material={m.concrete} rotation={[Math.PI / 2, 0, 0]} scale={[7.5, 8, 7.5]} /><M m={m.concreteD} p={[0, 3.6, 0]} s={[15, 1.2, 8]} />
      <mesh geometry={plane} material={m.windGlass} position={[0, 3.0, 7.4]} scale={[13, 5.6, 1]} />
      {[-5, 0, 5].map((x, i) => <Bulb key={i} m={m} p={[x, 6.6, 6.6]} s={0.16} />)}
    </group>
    <group position={AIRPORT.tower}>
      <mesh geometry={cyl} material={m.concrete} position={[0, 7, 0]} scale={[1.2, 14, 1.2]} />
      <M m={m.windGlass} p={[0, 13.4, 0]} s={[3.4, 2.0, 3.4]} />
      <M m={m.concreteD} p={[0, 14.5, 0]} s={[3.8, 0.4, 3.8]} />
      <mesh geometry={box} material={m.steel} position={[0, 15.2, 0]} rotation={[0, f / 30 * 1.2, 0]} scale={[0.18, 0.18, 2.6]} />
      <mesh geometry={sph} material={m.bulb} position={[0, 15.4, 0]} scale={0.14} />
    </group>
    {/* perimeter fence */}
    {Array.from({length: 12}, (_, i) => <M key={'f' + i} m={m.steelD} p={[-30 + i * 5.4, 0.7, -2.0]} s={[0.08, 1.4, 0.08]} />)}
    {/* fleet: 3 parked FedEx planes (background) + hero plane (midground) */}
    {AIRPORT.planes.map((q, i) => <Plane key={'p' + i} m={m} p={q} ry={-0.35 + i * 0.5} s={0.8} />)}
    <Plane m={m} p={AIRPORT.planeHero} ry={-0.35} s={AIRPORT.planeHeroS} climb={heroClimb} pitch={heroPitch} ground={gearDown} />
    {/* monday: fuel tanker beside the parked ship + black hose, until the take-off run starts */}
    {mode === 'sunrise' && <Tanker m={m} p={AIRPORT.tanker} ry={-0.35} />}
    {mode === 'sunrise' && tu < 0.12 && <Hose m={m} a={[AIRPORT.tanker[0] - 1.3, 1.08, AIRPORT.tanker[2] - 0.2]} b={[0.1, 0.62 + heroClimb, 4.9]} />}
    {/* fuel truck + tug (foreground) */}
    {mode === 'golden' ? null : <Van m={m} p={AIRPORT.fuelTruck} ry={-1.1} />}
    <group position={AIRPORT.tug}>
      <M m={m.orange} p={[0, 0.4, 0]} s={[1.6, 0.5, 0.9]} />
      {[[-0.5, 0], [0.6, 0]].map(([x], i) => <M key={i} m={m.dark} p={[x, 0.24, 0]} s={[0.24, 0.24, 0.2]} r={[Math.PI / 2, 0, 0]} />)}
      <Crate m={m} p={[0, 0.9, 0]} s={0.7} h={0.6} /><Crate m={m} p={[0, 1.5, 0]} s={0.6} h={0.5} />
    </group>
  </group>
  );
};

// =====================================================================================================
// OFFICE 1973 — living world (Scene 02 dream · 04 burn · 05 zero)
// =====================================================================================================
export const OfficeSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'dream'}) => {
  const burn = shot === 'burn', zero = shot === 'zero';
  return (
  <group position={[OFFICE.cx, 0, 0]}>
    <Room m={m} floor={m.wood} wall={m.cream} wainscot={m.darkWood} trim={m.darkWood} />
    <LightRig p={{hemi: {sky: '#fff2dc', ground: '#3a2a1c', i: 0.32}, key: {c: '#ffd9a0', i: 30, pos: [-1.5, 5.6, 2.2], target: [-0.6, 0.9, 3.9], angle: 0.7, penumbra: 0.9, dist: 20, shadow: true}, rim: {c: '#9ab6ff', i: 10, pos: [-6, 3, 0], dist: 24}}} />
    {/* BACKGROUND: window + blinds, bookshelf, file cabinet, clock, calendar, route map, chart, plant, door */}
    <group>
      {/* window with venetian blinds (warm light) */}
      <M m={m.cream} p={[-8.0, 3.0, -11.72]} s={[6.4, 3.6, 0.3]} />
      <M m={m.windGlass} p={[-8.0, 3.0, -11.5]} s={[6.0, 3.2, 0.06]} />
      {Array.from({length: 9}, (_, i) => <M key={i} m={m.cream} p={[-8.0, 1.6 + i * 0.34, -11.42]} s={[6.0, 0.14, 0.05]} sh={false} />)}
      {/* bookshelf full of binders */}
      <group position={[OFFICE.shelf[0], 0, OFFICE.shelf[2]]}>
        <M m={m.darkWood} p={[0, 1.6, 0]} s={[3.0, 3.2, 0.6]} />
        {[0.5, 1.3, 2.1, 2.9].map((y, r) => <M key={r} m={m.wood} p={[0, y, 0.32]} s={[2.8, 0.08, 0.5]} />)}
        {Array.from({length: 26}, (_, i) => { const r = Math.floor(i / 9), c = i % 9; return <mesh key={i} geometry={box} material={[m.red, m.green, m.blue, m.orangeD, m.purpleD][i % 5]} position={[-1.2 + c * 0.3, 0.75 + r * 0.8, 0.34]} scale={[0.22, 0.6, 0.42]} />; })}
      </group>
      {/* 3-drawer file cabinet with stacks */}
      <group position={[OFFICE.files[0], 0, OFFICE.files[2]]}>
        <M m={m.steel} p={[0, 0.75, 0]} s={[1.3, 1.5, 1.0]} />
        {[0.35, 0.75, 1.15].map((y, i) => <M key={i} m={m.steelD} p={[0, y, 0.53]} s={[1.1, 0.3, 0.06]} />)}
        <mesh geometry={plane} material={m.paper} position={[0, 1.55, 0]} rotation={[-Math.PI / 2, 0, 0.1]} scale={[1.0, 0.9, 1]} />
      </group>
      {/* round clock + calendar + cork route map + cash chart */}
      <mesh geometry={circ} material={m.sign([{t: '12', col: INK, k: 0.6}, {t: '·', col: INK, k: 0.4}], {bg: '#fbf3e0', bd: '#7a3b22', w: 256, h: 256})} position={OFFICE.clock} rotation={[0, 0.1, 0]} scale={0.85} />
      <mesh geometry={plane} material={m.sign([{t: 'JULY', col: '#b2391f', k: 0.7}, {t: '1973', col: INK, k: 1.2}], {bg: '#fbf3e0', bd: '#8a3a5a', w: 256, h: 384})} position={[5.4, 3.2, -11.6]} rotation={[0, 0.14, 0]} scale={[1.1, 1.5, 1]} />
      <mesh geometry={plane} material={m.usaMap} position={OFFICE.map} rotation={[0, 0.05, 0]} scale={[2.9, 2.1, 1]} />
      <mesh geometry={plane} material={m.cashChart} position={OFFICE.chart} rotation={[0, -0.05, 0]} scale={[2.2, 1.65, 1]} />
      <Plant m={m} p={OFFICE.plant} s={1.2} />
      {/* office door */}
      <M m={m.darkWood} p={[OFFICE.door[0], 1.2, OFFICE.door[2]]} s={[1.3, 2.4, 0.14]} />
      <M m={m.brass} p={[OFFICE.door[0] + 0.5, 1.1, OFFICE.door[2] + 0.1]} s={[0.07, 0.07, 0.07]} />
      {/* stacked FedEx boxes in the corner (foreground) */}
      <Crate m={m} p={[OFFICE.crates[0], 0, OFFICE.crates[2]]} s={1.15} ry={0.2} h={0.85} />
      <Crate m={m} p={[OFFICE.crates[0] + 1.0, 0, OFFICE.crates[2] + 0.4]} s={0.95} ry={-0.3} h={0.7} />
      <Crate m={m} p={[OFFICE.crates[0] + 0.2, 0.9, OFFICE.crates[2] + 0.1]} s={0.8} ry={0.5} h={0.6} />
    </group>
    {/* MIDGROUND: desk + lamp + phone + chair + guest chair */}
    <group>
      <M m={m.darkWood} p={[OFFICE.desk[0], OFFICE.deskTop - 0.05, OFFICE.desk[2]]} s={[OFFICE.deskW, 0.1, OFFICE.deskD]} />
      {[-1, 1].map((sd, i) => <M key={i} m={m.darkWood} p={[OFFICE.desk[0] + sd * (OFFICE.deskW / 2 - 0.7), OFFICE.deskTop / 2, OFFICE.desk[2]]} s={[1.4, OFFICE.deskTop, OFFICE.deskD]} />)}
      <M m={m.darkWood} p={[OFFICE.desk[0], OFFICE.deskTop - 0.15, OFFICE.desk[2] - OFFICE.deskD / 2 + 0.1]} s={[OFFICE.deskW - 0.4, 0.24, 0.18]} />
      {/* banker lamp: base + stem + connected green shade + soft bulb */}
      <group position={OFFICE.lamp}>
        <M m={m.brass} p={[0, on(OFFICE.deskTop, 0.03), 0]} s={[0.22, 0.03, 0.22]} />
        <M m={m.brass} p={[0, OFFICE.deskTop + 0.22, 0]} s={[0.035, 0.44, 0.035]} />
        <mesh geometry={cone} material={m.feltD} position={[0.06, OFFICE.deskTop + 0.5, 0.04]} rotation={[0.5, 0, 0.3]} scale={[0.24, 0.3, 0.24]} />
        <Bulb m={m} p={[0.1, OFFICE.deskTop + 0.4, 0.1]} s={0.06} />
        <Glow c="#bfe6a0" p={[0.12, OFFICE.deskTop + 0.42, 0.16]} s={0.9} o={0.22} />
      </group>
      {/* rotary phone + mug + pen holder + documents */}
      <group position={OFFICE.phone}>
        <M m={m.dark} p={[0, on(OFFICE.deskTop, 0.16), 0]} s={[0.4, 0.16, 0.3]} />
        <M m={m.dark} p={[0, OFFICE.deskTop + 0.26, -0.16]} s={[0.36, 0.06, 0.12]} />
        <mesh geometry={cyl} material={m.dark} position={[0.02, OFFICE.deskTop + 0.2, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[0.1, 0.06, 0.1]} />
      </group>
      <mesh geometry={cyl} material={m.cream} position={[1.1, on(OFFICE.deskTop, 0.2), 3.4]} scale={[0.11, 0.2, 0.11]} />
      <mesh geometry={cyl} material={m.dark} position={[1.45, on(OFFICE.deskTop, 0.22), 3.7]} scale={[0.1, 0.22, 0.1]} />
      {!zero && [[-0.9, 0.1], [-0.6, 0.2]].map(([x, r], i) => <mesh key={i} geometry={plane} material={m.paper} position={[x, OFFICE.deskTop + 0.012, 3.9 + i * 0.1]} rotation={[-Math.PI / 2, 0, r]} scale={[0.55, 0.4, 1]} />)}
      {/* chairs */}
      <Chair m={m} p={zero ? OFFICE.chairZero : OFFICE.chair} ry={0.1} exec />
      <Chair m={m} p={OFFICE.guest} ry={Math.PI + 0.2} />
      {/* trash basket */}
      <mesh geometry={cyl} material={m.dark} position={[-3.4, 0.3, 4.4]} scale={[0.3, 0.6, 0.3]} />
      {/* [burn] bill stacks + fuel gauge;  [zero] the big invoice board */}
      {burn && <>
        {[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={box} material={m.bill} position={[OFFICE.bills[0] + (i - 2) * 0.5, on(OFFICE.deskTop, 0.44 - i * 0.05), OFFICE.bills[2] + (i % 2) * 0.2]} rotation={[0, 0.1 * i, 0]} scale={[0.46, 0.44 - i * 0.05, 0.36]} />)}
        <group position={[OFFICE.cx * 0 + 4.4, 1.6, -11.5]}>
          <M m={m.steelD} p={[0, 0, 0]} s={[1.4, 1.4, 0.12]} />
          <mesh geometry={circ} material={m.sign([{t: 'FUEL', col: '#ffd27a', k: 0.5}, {t: 'COST', col: '#ff8a7a', k: 0.9}], {bg: '#22222a', bd: '#c8342a', w: 256, h: 256})} position={[0, 0, 0.08]} scale={0.6} />
          <M m={m.red} p={[0.05, 0.0, 0.1]} s={[0.03, 0.4, 0.02]} r={[0, 0, 2.1]} />
        </group>
      </>}
      {zero && (
        /* the $24k invoice rests ON the desk top (15 deg toward the camera); raised just enough that the
           whole card clears the desk surface instead of sinking through it */
        <mesh geometry={plane} material={m.invoice} position={[OFFICE.desk[0], OFFICE.deskTop + 0.2, OFFICE.desk[2]]} rotation={[-Math.PI / 2 + 0.26, 0, 0]} scale={[1.15, 1.53, 1]} />
      )}
    </group>
  </group>
  );
};
export const Chair: React.FC<{m: FedexMats; p: V3; ry?: number; exec?: boolean}> = ({m, p, ry = 0, exec = false}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={exec ? m.dark : m.darkWood} p={[0, 0.48, 0]} s={[0.62, 0.1, 0.62]} />
    <M m={exec ? m.dark : m.darkWood} p={[0, 0.9, -0.3]} s={[0.62, exec ? 0.86 : 0.7, 0.12]} />
    <M m={m.dark} p={[0, 0.24, 0]} s={[0.09, 0.48, 0.09]} />
    <mesh geometry={cyl} material={m.dark} position={[0, 0.05, 0]} scale={[0.3, 0.05, 0.3]} />
    {exec && [[-0.34, 0.86], [0.34, 0.86]].map(([x, y], i) => <M key={i} m={m.dark} p={[x, y, 0]} s={[0.1, 0.1, 0.5]} />)}
  </group>
);

// =====================================================================================================
// BANK — living world (Scene 06)
// =====================================================================================================
export const BankSet: React.FC<{m: FedexMats; f: number}> = ({m}) => (
  <group position={[BANK.cx, 0, 0]}>
    <Room m={m} floor={m.marble} wall={m.marble} trim={m.brass} ceil={m.marble} />
    <LightRig p={{hemi: {sky: '#eef2ff', ground: '#4a4a44', i: 0.3}, key: {c: '#e6ecff', i: 28, pos: [-3, 7, 3], target: [-1.2, 0.9, 4.0], angle: 0.8, penumbra: 0.9, dist: 22}, rim: {c: '#5fd0a0', i: 14, pos: [3, 2, 2], dist: 16}}} />
    {/* pillars */}
    <M m={m.marble} p={[BANK.pillarL[0], 4.2, BANK.pillarL[2]]} s={[1.0, 8.4, 1.0]} />
    <M m={m.marble} p={[BANK.pillarR[0], 4.2, BANK.pillarR[2]]} s={[1.0, 8.4, 1.0]} />
    <M m={m.brass} p={[BANK.pillarL[0], 8.6, BANK.pillarL[2]]} s={[1.2, 0.3, 1.2]} /><M m={m.brass} p={[BANK.pillarR[0], 8.6, BANK.pillarR[2]]} s={[1.2, 0.3, 1.2]} />
    {/* chandelier (brass ring + candles), carpet runner, wall clock, safe-deposit boxes */}
    <group position={[0, 6.4, -0.5]}>
      <M m={m.brass} p={[0, 1.55, 0]} s={[0.06, 3.1, 0.06]} />
      <mesh geometry={torus} material={m.brass} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[1.8, 1.8, 1.8]} />
      {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} geometry={sph} material={m.bulb} position={[Math.cos(a) * 1.8, 0.16, Math.sin(a) * 1.8]} scale={0.13} />; })}
      <Bulb m={m} p={[0, 0.1, 0]} s={0.16} /><Glow c="#ffe6b0" p={[0, 0.1, 0]} s={2.4} o={0.18} />
    </group>
    <mesh geometry={plane} material={m.red} rotation={[-Math.PI / 2, 0, 0]} position={[BANK.counter[0], 0.03, 1.5]} scale={[3.4, 7.5, 1]} />
    <mesh geometry={circ} material={m.sign([{t: '9', col: INK, k: 0.6}, {t: '·', col: INK, k: 0.4}], {bg: '#fbf3e0', bd: '#8a5a12', w: 256, h: 256})} position={[8.6, 4.6, -11.7]} rotation={[0, 0, 0]} scale={0.9} />
    {Array.from({length: 24}, (_, i) => <M key={'bx' + i} m={i % 2 ? m.steelD : m.steel} p={[-9.0 + (i % 6) * 0.8, 1.2 + Math.floor(i / 6) * 0.8, -11.6]} s={[0.72, 0.7, 0.24]} />)}
    {/* vault: thick round door + spinning wheel + hinges + indicator light */}
    <group position={BANK.vault}>
      <M m={m.steel} p={[0, 2.0, -0.6]} s={[3.6, 4.0, 0.6]} />
      <group position={[0, 2.0, -0.2]}>
        <mesh geometry={cyl} material={m.steelD} rotation={[Math.PI / 2, 0, 0]} scale={[1.35, 0.5, 1.35]} />
        <mesh geometry={cyl} material={m.steel} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.54, 1.15]} />
        <mesh geometry={torus} material={m.brass} scale={0.74} />
        <mesh geometry={torus} material={m.steelD} scale={0.42} />
        <M m={m.brass} p={[0, 0, 0.3]} s={[1.6, 0.16, 0.08]} />
        <M m={m.brass} p={[0, 0, 0.3]} s={[0.16, 1.6, 0.08]} />
        {[[0.66, 0.66], [-0.66, 0.66], [0.66, -0.66], [-0.66, -0.66]].map(([x, y], i) => <mesh key={i} geometry={cyl} material={m.brass} position={[x, y, 0.34]} rotation={[Math.PI / 2, 0, 0]} scale={[0.12, 0.1, 0.12]} />)}
      </group>
      <mesh geometry={sph} material={m.green} position={[1.6, 2.55, 0.1]} scale={0.13} />
      <mesh geometry={plane} material={m.sign([{t: 'VAULT', col: FX.cream, k: 1}], {bg: FX.purple, bd: FX.gold, w: 256, h: 96})} position={[0, 3.85, 0.4]} scale={[1.6, 0.52, 1]} />
    </group>
    {/* velour rope stanchions + big plant + info board */}
    {[-3.2, -1.2, 0.8].map((x, i) => <group key={i} position={[x, 0, 6.4]}><mesh geometry={cyl} material={m.brass} position={[0, 0.5, 0]} scale={[0.05, 1.0, 0.05]} /><mesh geometry={sph} material={m.brass} position={[0, 1.0, 0]} scale={0.08} /><mesh geometry={cyl} material={m.brass} position={[0, 0.04, 0]} scale={[0.16, 0.08, 0.16]} /></group>)}
    {[-2.2, -0.2, 1.8].map((x, i) => <mesh key={'r' + i} geometry={cyl} material={m.red} position={[x - 0.5, 0.8, 6.4]} rotation={[0, 0, Math.PI / 2]} scale={[0.03, 1.0, 0.03]} />)}
    <Plant m={m} p={BANK.plant} s={1.6} />
    <mesh geometry={plane} material={m.sign([{t: 'FIRST NATIONAL', col: FX.cream, k: 0.9}, {t: 'BANK', col: FX.gold, k: 1.3}], {bg: '#2a4a5a', bd: '#cfa042', w: 512, h: 200})} position={[-8.0, 4.4, -11.6]} scale={[3.4, 1.3, 1]} />
    {/* teller desk + passbook $5,000 screen + stamp/pen/forms */}
    <group>
      <M m={m.marble} p={[BANK.counter[0], BANK.counterTop - 0.06, BANK.counter[2]]} s={[BANK.counterW, 0.12, 1.2]} />
      <M m={m.marble} p={[BANK.counter[0] - 1.7, 0.46, BANK.counter[2]]} s={[0.5, 0.92, 1.0]} />
      <M m={m.marble} p={[BANK.counter[0] + 1.7, 0.46, BANK.counter[2]]} s={[0.5, 0.92, 1.0]} />
      {/* $5,000 balance monitor standing ON the counter top, facing the camera */}
      <group position={[BANK.passbook[0], BANK.counterTop + 0.01, BANK.passbook[2]]} rotation={[-0.21, 0, 0]}>
        <M m={m.dark} p={[0, 0.03, 0]} s={[0.72, 0.06, 0.52]} />
        <M m={m.dark} p={[0, 0.19, -0.06]} s={[0.12, 0.36, 0.12]} />
        <mesh geometry={box} material={m.dark} position={[0, 0.8, -0.1]} scale={[1.52, 1.04, 0.1]} />
        <mesh geometry={plane} material={m.passbook} position={[0, 0.8, -0.04]} scale={[1.44, 0.96, 1]} />
      </group>
      <Glow c="#5fff9a" p={[BANK.passbook[0], BANK.counterTop + 1.1, BANK.passbook[2] + 0.2]} s={1.8} o={0.22} />
      <mesh geometry={cyl} material={m.dark} position={[0.7, on(BANK.counterTop, 0.14), 3.5]} scale={[0.09, 0.14, 0.09]} />
      {[[-0.6, 0.2], [-0.3, 0.5]].map(([x, r], i) => <mesh key={i} geometry={plane} material={m.paper} position={[x, BANK.counterTop + 0.012, 3.8 + i * 0.12]} rotation={[-Math.PI / 2, 0, r]} scale={[0.5, 0.38, 1]} />)}
    </group>
  </group>
);

// =====================================================================================================
// VEGAS — living strip at night (Scene 08)
// =====================================================================================================
export const VegasSet: React.FC<{m: FedexMats; f: number; people?: any[]}> = ({m, f, people}) => {
  const hands = handsOf(people, 'goldman', f);
  const car = (p: V3, ry: number, col: string, moving = false) => (
    <group position={[p[0] + (moving ? Math.sin(f / 30 * 0.12 + p[0]) * 3 : 0), 0, p[2]]} rotation={[0, ry, 0]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1.3, 0.7, 1]} />
      <M m={col === 'red' ? m.red : col === 'blue' ? m.blue : m.cream} p={[0, 0.5, 0]} s={[2.6, 0.5, 1.1]} />
      <M m={col === 'red' ? m.red : col === 'blue' ? m.blue : m.cream} p={[-0.2, 0.85, 0]} s={[1.4, 0.5, 1.0]} />
      <M m={m.windGlass} p={[0.5, 0.9, 0]} s={[0.5, 0.4, 1.02]} r={[0, 0, -0.4]} />
      {[[-0.9, 0.55], [0.9, 0.55], [-0.9, -0.55], [0.9, -0.55]].map(([x, z], i) => <M key={i} m={m.dark} p={[x, 0.3, z]} s={[0.3, 0.3, 0.2]} r={[Math.PI / 2, 0, 0]} />)}
      <mesh geometry={sph} material={m.bulb} position={[1.3, 0.5, 0.4]} scale={0.09} /><mesh geometry={sph} material={m.bulb} position={[1.3, 0.5, -0.4]} scale={0.09} />
      <mesh geometry={sph} material={m.red} position={[-1.3, 0.5, 0.4]} scale={0.08} /><mesh geometry={sph} material={m.red} position={[-1.3, 0.5, -0.4]} scale={0.08} />
    </group>
  );
  return (
  <group position={[VEGAS.cx, 0, 0]}>
    <mesh geometry={plane} material={m.road} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} scale={[60, 54, 1]} receiveShadow />
    <mesh position={[0, 70, 10]} material={m.skyNight}><cylinderGeometry args={[300, 300, 200, 48, 1, true]} /></mesh>
    <mesh position={[0, 170, 10]} rotation={[Math.PI / 2, 0, 0]} material={m.skyCapNight}><circleGeometry args={[300, 32]} /></mesh>
    <LightRig p={{hemi: {sky: '#2a2050', ground: '#1a1230', i: 0.4}, key: {c: '#ff5ec0', i: 30, pos: [0, 12, 20], target: [0, 0, 4], angle: 0.95, dist: 40}, rim: {c: '#39d0ff', i: 18, pos: [-14, 4, 6], dist: 30}}} />
    {/* sidewalks + lane markings */}
    <M m={m.sidewalk} p={[-12.5, 0.07, 4]} s={[5, 0.14, 46]} /><M m={m.sidewalk} p={[12.5, 0.07, 4]} s={[5, 0.14, 46]} />
    {Array.from({length: 12}, (_, i) => <M key={i} m={m.cream} p={[-3.6, 0.012, -18 + i * 4]} s={[0.16, 0.01, 1.4]} />)}
    {/* BACKGROUND: 6 casino facades both sides with lit windows + marquee canopies + neon */}
    {[[-16, 12, 6], [-7, 16, 7], [2, 10, 6], [10, 14, 7], [19, 11, 6], [-25, 9, 6]].map(([x, h, w], i) => (
      <group key={i} position={[x, 0, VEGAS.stripZ - 1.0]}>
        <M m={m.night} p={[0, h / 2, 0]} s={[w, h, 4]} />
        {Array.from({length: Math.max(2, Math.floor(h / 1.6))}, (_, r) => <mesh key={r} geometry={plane} material={m.bulb} position={[(r % 2 ? 0.15 : -0.15) * w, 1.1 + r * 1.6, 2.02]} scale={[w * 0.7, 0.4, 1]} />)}
        {/* marquee canopy with rows of bulbs */}
        <M m={m.purpleD} p={[0, 3.2, 2.6]} s={[w * 0.9, 0.3, 1.6]} />
        {Array.from({length: Math.floor(w * 1.1)}, (_, b) => <mesh key={'b' + b} geometry={sph} material={m.bulb} position={[-w * 0.42 + b * 0.7, 3.2, 3.35]} scale={0.07} />)}
      </group>
    ))}
    {/* palms + street lamps */}
    {[VEGAS.palmL, VEGAS.palmR].map((p, i) => <Palm key={i} m={m} p={p} s={1.3} />)}
    {[VEGAS.lampL, VEGAS.lampR].map((p, i) => <group key={i}><M m={m.dark} p={[p[0], 2.0, p[2]]} s={[0.1, 4.0, 0.1]} /><M m={m.dark} p={[p[0], 3.9, p[2] - 0.4]} s={[0.7, 0.08, 0.08]} /><Bulb m={m} p={[p[0], 3.82, p[2] - 0.7]} s={0.15} /><Glow c="#ffe6b0" p={[p[0], 3.82, p[2] - 0.7]} s={1.0} o={0.2} /></group>)}
    {/* "LAS VEGAS" gateway arch (sign pulled clear of the facade bulbs -> no z-fighting) + vertical neon signs */}
    <group>
      {[-4.4, 4.4].map((x, i) => <M key={'ap' + i} m={m.steelD} p={[x, 1.9, 1.2]} s={[0.48, 3.8, 0.48]} />)}
      <M m={m.purpleD} p={[0, 3.75, 1.2]} s={[9.8, 0.6, 0.6]} />
      {Array.from({length: 7}, (_, i) => <mesh key={'ab' + i} geometry={sph} material={m.bulb} position={[-4.2 + i * 1.4, 3.75, 1.52]} scale={0.09} />)}
      <NeonPanel mat={m.neonVegas} color={FX.neonGold} p={VEGAS.signMain} s={[3.4, 1.05]} glow={0.3} />
    </group>
    <NeonPanel mat={m.neonCasino} color={FX.neonBlue} p={[-20.5, 5.0, VEGAS.stripZ + 2.4]} s={[1.6, 4.0]} glow={0.28} rot={[0, 0, Math.PI / 2]} />
    <NeonPanel mat={m.neonHotel} color={FX.neonPink} p={[15.5, 5.4, VEGAS.stripZ + 2.4]} s={[1.6, 4.2]} glow={0.28} rot={[0, 0, Math.PI / 2]} />
    <NeonPanel mat={m.neonJackpot} color={FX.neonGold} p={[21.5, 4.4, VEGAS.stripZ + 2.4]} s={[1.6, 2.6]} glow={0.26} rot={[0, 0, Math.PI / 2]} />
    {/* retro cars (2 moving + 1 parked) */}
    {car(VEGAS.carL, Math.PI / 2 + 0.05, 'red', true)}
    {car(VEGAS.carR, Math.PI / 2 - 0.05, 'blue', false)}
    {car(VEGAS.carPark, Math.PI + 0.02, 'cream', false)}
    {/* Fred's $5,000 leather briefcase, held in his right hand */}
    {hands && <Briefcase m={m} p={[hands.R.x - VEGAS.cx, hands.R.y - 0.02, hands.R.z]} ry={0.35} />}
  </group>
  );
};
const Palm: React.FC<{m: FedexMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh geometry={cyl} material={m.darkWood} position={[0.06, 1.3, 0]} rotation={[0, 0, -0.12]} scale={[0.14, 2.6, 0.14]} />
    <group position={[0.24, 2.6, 0]}>
      {Array.from({length: 8}, (_, k) => <mesh key={k} geometry={plane} material={m.feltD} rotation={[0.1, (k / 8) * Math.PI * 2, 0.2]} position={[0.4, 0, 0]} scale={[1.0, 0.32, 1]} />)}
    </group>
  </group>
);

// =====================================================================================================
// CASINO — living luxury room (Scene 01 hook-part · 09 table · 10 bet · 11 win)
// =====================================================================================================
export const CasinoSet: React.FC<{m: FedexMats; f: number; shot?: string; people?: any[]}> = ({m, f, shot = 'table', people}) => {
  const bet = shot === 'bet', win = shot === 'win';
  const h = win ? handsOf(people, 'goldman', f) : null;
  return (
  <group position={[CASINO.cx, 0, 0]}>
    <Room m={m} floor={m.casinoCarpet} wall={m.panelWood} wainscot={m.panelWood} trim={m.gold} ceil={m.purpleD} />
    <LightRig p={{hemi: {sky: '#3a2a30', ground: '#1a1016', i: 0.26}, key: {c: '#ffcf8a', i: 42, pos: [CASINO.lamp[0], CASINO.lamp[1] - 0.4, CASINO.lamp[2] + 0.2], target: [0, 0.95, 4.8], angle: 0.6, penumbra: 0.9, dist: 12, shadow: true}, rim: {c: '#ff5ec0', i: 14, pos: [CASINO.wheelPoster[0] + 0.6, 2.6, CASINO.wheelPoster[2] + 0.6], dist: 14}}} />
    {/* BACKGROUND: 6 slot machines, 2 other tables + stools, velvet rope, small bar, neon, wall sconces */}
    {[-1, 0, 1, 2, 3, 4].map((i) => (
      <group key={i} position={[CASINO.slotsBg[0] + i * 1.5, 0, CASINO.slotsBg[2]]}>
        <M m={m.dark} p={[0, 0.85, 0]} s={[1.1, 1.7, 0.7]} />
        <mesh geometry={plane} material={m.slots} position={[0, 1.0, 0.36]} scale={[0.62, 0.92, 1]} />
        <Bulb m={m} p={[0, 1.85, 0.2]} s={0.1} />
      </group>
    ))}
    {[CASINO.tableBG, [CASINO.cx * 0 + 11, 0, 2.5]].map((p, i) => (
      <group key={'t' + i} position={(p as V3)}>
        <mesh geometry={cyl} material={m.felt} position={[0, 0.9, 0]} scale={[1.6, 0.14, 1.1]} />
        <M m={m.panelWood} p={[0, 0.45, 0]} s={[3.0, 0.9, 2.0]} />
      </group>
    ))}
    {[-2, -0.6, 0.8, 2.2].map((x, i) => <group key={'st' + i} position={[x, 0, 0.6]}><mesh geometry={cyl} material={m.red} position={[0, 0.55, 0]} scale={[0.22, 0.12, 0.22]} /><mesh geometry={cyl} material={m.dark} position={[0, 0.28, 0]} scale={[0.05, 0.55, 0.05]} /></group>)}
    {[-6.5, -5.5, -4.5].map((x, i) => <group key={'rp' + i} position={[x, 0, CASINO.bar[2] + 3.2]}><mesh geometry={cyl} material={m.brass} position={[0, 0.5, 0]} scale={[0.05, 1.0, 0.05]} /><mesh geometry={sph} material={m.brass} position={[0, 1.0, 0]} scale={0.07} /></group>)}
    <NeonPanel mat={m.neonRoyal} color={FX.neonGold} p={CASINO.wheelPoster} s={[3.4, 1.2]} glow={0.26} />
    {/* small bar with bottles (background) */}
    <group position={CASINO.bar}>
      <M m={m.darkWood} p={[0, 1.0, 0]} s={[5.0, 0.1, 1.0]} />
      <M m={m.darkWood} p={[0, 0.5, 0]} s={[5.0, 1.0, 0.9]} />
      {Array.from({length: 8}, (_, i) => <mesh key={i} geometry={cyl} material={[m.red, m.green, m.orangeD, m.blue][i % 4]} position={[-2.0 + i * 0.55, 1.28, -0.2]} scale={[0.09, 0.34, 0.09]} />)}
      {Array.from({length: 3}, (_, i) => <Bulb key={i} m={m} p={[-1.6 + i * 1.6, 2.6, 0]} s={0.12} />)}
    </group>
    {/* wall sconces */}
    {[-7.5, 7.5].map((x, i) => <group key={'sc' + i} position={[x, 3.0, -1.7]}><M m={m.gold} p={[0, 0, 0]} s={[0.24, 0.5, 0.2]} /><Bulb m={m} p={[0, 0.1, 0.2]} s={0.1} /><Glow c="#ffcf8a" p={[0, 0.1, 0.3]} s={0.9} o={0.18} /></group>)}
    {/* MIDGROUND/FOREGROUND: hero blackjack table */}
    <group position={[CASINO.table[0], 0, CASINO.table[2]]}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[2.1, 1.1, 1]} />
      <mesh geometry={cyl} material={m.felt} position={[0, 0.88, 0]} scale={[CASINO.tableR, 0.2, 1.15]} />
      <mesh geometry={torus} material={m.darkWood} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.96, 0]} scale={[CASINO.tableR, 1.15, 1]} />
      <mesh geometry={cyl} material={m.panelWood} position={[0, 0.45, 0]} scale={[CASINO.tableR + 0.1, 0.9, 1.25]} />
      <mesh geometry={cyl} material={m.gold} position={[0, 0.05, 0]} scale={[CASINO.tableR + 0.2, 0.1, 1.35]} />
      <mesh geometry={plane} material={m.sign([{t: 'BLACKJACK', col: FX.gold, k: 1}, {t: 'PAYS 3 : 2', col: FX.cream, k: 0.7}], {bg: FX.felt, bd: FX.felt, w: 512, h: 200})} position={[0, 0.985, 0.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.0, 0.44, 1]} />
      {/* card shoe + chip tray + drink glass */}
      <M m={m.darkWood} p={[-1.2, on(0.98, 0.2), -0.5]} s={[0.4, 0.2, 0.5]} />
      <M m={m.brass} p={[-1.2, on(0.98, 0.06), -0.5]} s={[0.44, 0.06, 0.54]} />
      <M m={m.dark} p={[1.0, on(0.98, 0.08), -0.6]} s={[0.9, 0.08, 0.4]} />
      {Array.from({length: 8}, (_, i) => <mesh key={i} geometry={cyl} material={[m.chipR, m.chipG, m.chipB, m.chipW][i % 4]} position={[0.65 + (i % 4) * 0.16, 1.02, -0.62 + Math.floor(i / 4) * 0.2]} scale={[0.07, 0.03, 0.07]} />)}
      <mesh geometry={cyl} material={m.glass} position={[1.4, on(0.98, 0.3), 0.5]} scale={[0.11, 0.3, 0.11]} />
      {/* chips (grow in 3 stages on [bet]: red -> gold -> black) */}
      {bet
        ? (() => { const local = f / 30 - R.bet, g1 = Math.min(1, Math.max(0, local / 2)), g2 = Math.min(1, Math.max(0, (local - 1.6) / 2)), g3 = Math.min(1, Math.max(0, (local - 3.2) / 2));
            const bx = CASINO.chipsBet[0] - CASINO.table[0], bz = CASINO.chipsBet[2] - CASINO.table[2];
            return <><Chip m={m} p={[bx - 0.34, 1.0, bz]} n={Math.max(1, Math.round(6 * g1))} mat={m.chipR} /><Chip m={m} p={[bx, 1.0, bz + 0.22]} n={Math.max(1, Math.round(9 * g2))} mat={m.gold} /><Chip m={m} p={[bx + 0.34, 1.0, bz - 0.14]} n={Math.max(1, Math.round(14 * g3))} mat={m.chipB} /></>; })()
        : <><Chip m={m} p={[CASINO.chips[0] - CASINO.table[0] - 0.35, 1.0, CASINO.chips[2] - CASINO.table[2]]} n={5} /><Chip m={m} p={[CASINO.chips[0] - CASINO.table[0], 1.0, CASINO.chips[2] - CASINO.table[2] + 0.22]} n={8} /></>}
      {/* the two cards side by side, flat on the felt */}
      <group position={[CASINO.cards[0] - CASINO.table[0] - 0.1, 0.99, CASINO.cards[2] - CASINO.table[2] - 0.1]}>
        {[{t: 'A♠', x: -0.17, ry: 0.05}, {t: '10♦', x: 0.17, ry: -0.05}].map((c2, i) => <mesh key={i} geometry={plane} material={m.sign([{t: c2.t, col: '#111', k: 1}], {bg: '#ffffff', bd: '#111', w: 200, h: 150})} rotation={[-Math.PI / 2, 0, c2.ry]} position={[c2.x, 0, 0]} scale={[0.3, 0.22, 1]} />)}
      </group>
    </group>
    {/* pendant brass lamp (soft cone, NOT a fireball) */}
    <M m={m.brass} p={[CASINO.lamp[0], CASINO.lamp[1], CASINO.lamp[2]]} s={[0.05, 1.6, 0.05]} />
    <mesh geometry={cone} material={m.brass} position={[CASINO.lamp[0], CASINO.lamp[1] - 0.9, CASINO.lamp[2]]} scale={[0.6, 0.6, 0.6]} />
    <Bulb m={m} p={[CASINO.lamp[0], CASINO.lamp[1] - 1.2, CASINO.lamp[2]]} s={0.14} />
    <Glow c="#ffcf8a" p={[CASINO.lamp[0], CASINO.lamp[1] - 1.25, CASINO.lamp[2]]} s={2.2} o={0.2} />
    {/* [win] the $27,000 plaque floats above Fred's head, under the lamp; a banded cash bundle in each raised hand */}
    {win && <>
      <mesh geometry={plane} material={m.gold27} position={[CASINO.sign27[0], CASINO.sign27[1], CASINO.sign27[2]]} scale={[1.62, 0.81, 1]} />
      <Glow c="#ffd24a" p={[CASINO.sign27[0], CASINO.sign27[1], CASINO.sign27[2] - 0.25]} s={2.0} o={0.22} />
      {h && <>
        <CashBundle m={m} p={[h.R.x - CASINO.cx + 0.2, h.R.y + 0.14, h.R.z]} ry={0.3} s={0.85} />
        <CashBundle m={m} p={[h.L.x - CASINO.cx - 0.2, h.L.y + 0.14, h.L.z]} ry={-0.3} s={0.85} />
      </>}
    </>}
  </group>
  );
};
export const Chip: React.FC<{m: FedexMats; p: V3; n: number; sc?: number; mat?: THREE.Material}> = ({m, p, n, sc = 1, mat}) => (
  <group position={p} scale={sc}>{Array.from({length: n}, (_, i) => <mesh key={i} geometry={cyl} material={mat ?? (i % 3 === 0 ? m.chipR : i % 3 === 1 ? m.chipB : m.chipW)} position={[0, 0.03 + i * 0.045, 0]} scale={[0.16, 0.045, 0.16]} />)}</group>
);
/** leather cash briefcase (handle at the origin, body hanging below) */
const Briefcase: React.FC<{m: FedexMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.darkWood} p={[0, -0.23, 0]} s={[0.46, 0.36, 0.16]} />
    <M m={m.brass} p={[0, -0.05, 0]} s={[0.12, 0.06, 0.05]} />
    <M m={m.brass} p={[0, -0.22, 0.085]} s={[0.34, 0.03, 0.02]} />
    <mesh geometry={plane} material={m.sign([{t: '$5,000', col: '#2a1a05', k: 1}], {bg: '#efe6d0', bd: '#8a5a12', w: 256, h: 128})} position={[0, -0.23, 0.088]} scale={[0.3, 0.15, 1]} />
  </group>
);
/** banded stack of green banknotes */
const CashBundle: React.FC<{m: FedexMats; p: V3; ry?: number; s?: number}> = ({m, p, ry = 0, s = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    {[0, 1, 2, 3].map((i) => <M key={i} m={m.cash} p={[0, i * 0.042, 0]} s={[0.36, 0.04, 0.21]} />)}
    <M m={m.dark} p={[0, 0.06, 0]} s={[0.1, 0.2, 0.23]} />
  </group>
);

// =====================================================================================================
// MEETING — living board room (Scene 07 panic · 13 invest)
// =====================================================================================================
export const MeetingSet: React.FC<{m: FedexMats; f: number; shot?: string}> = ({m, shot = 'panic'}) => {
  const invest = shot === 'invest';
  return (
  <group position={[MEETING.cx, 0, 0]}>
    <Room m={m} floor={m.meetCarpet} wall={m.cream} wainscot={m.panelWood} trim={m.panelWood} />
    <LightRig p={invest
      ? {hemi: {sky: '#fff2dc', ground: '#3a3a3a', i: 0.34}, key: {c: '#ffdca8', i: 28, pos: [2.6, 6.0, 4.4], target: [0, 0.8, 4.9], angle: 0.85, dist: 22, shadow: true}, rim: {c: '#8fb6ff', i: 10, pos: [-6, 3, 1], dist: 24}}
      : {hemi: {sky: '#39405c', ground: '#20242e', i: 0.24}, key: {c: '#b9c6e6', i: 22, pos: [-2, 6.0, 4.4], target: [0, 0.8, 4.9], angle: 0.9, dist: 20, shadow: true}, rim: {c: '#7f9cff', i: 14, pos: [5, 3, 0]}}} />
    {/* BACKGROUND: floor-to-ceiling glass (dark airfield / bright city) + framed world map + credenza + plant */}
    <group>
      <M m={m.cream} p={[MEETING.window[0], 4.4, -11.72]} s={[9.0, 6.4, 0.3]} />
      <M m={invest ? m.dayGlass : m.darkGlass} p={[MEETING.window[0], 4.4, -11.5]} s={[8.6, 6.0, 0.06]} />
      {[-4, -2, 0, 2, 4].map((x, i) => <M key={i} m={m.cream} p={[MEETING.window[0] + x * 0.9, 4.4, -11.42]} s={[0.12, 6.0, 0.08]} sh={false} />)}
      {!invest && <>{[[-9.5, 5.4, 2.6], [-6.0, 7.6, 3.2], [-2.6, 5.0, 2.4], [1.2, 8.6, 3.6], [4.8, 6.2, 2.8], [8.2, 5.6, 2.6]].map(([x, h, w], i) => (
        <group key={i} position={[x, 0, -11.66]}>
          <M m={m.nightL} p={[0, h / 2 - 0.3, 0]} s={[w, h, 0.08]} />
          {Array.from({length: Math.floor(h / 1.3)}, (_, r) => <mesh key={r} geometry={plane} material={m.bulb} position={[0, 1.0 + r * 1.3, 0.05]} scale={[w * 0.5, 0.13, 1]} />)}
        </group>
      ))}</>}
      {invest && <>{[[-9.5, 5.4, 2.6], [-6.0, 7.6, 3.2], [-2.6, 5.0, 2.4], [1.2, 8.6, 3.6], [4.8, 6.2, 2.8], [8.2, 5.6, 2.6]].map(([x, h, w], i) => (
        <group key={i} position={[x, 0, -11.66]}>
          <M m={m.concreteD} p={[0, h / 2 - 0.3, 0]} s={[w, h, 0.08]} />
          {Array.from({length: Math.floor(h / 1.3)}, (_, r) => <mesh key={r} geometry={plane} material={m.windGlass} position={[0, 1.0 + r * 1.3, 0.05]} scale={[w * 0.5, 0.13, 1]} />)}
        </group>
      ))}</>}
      <mesh geometry={plane} material={m.world} position={MEETING.worldMap} scale={[2.8, 1.4, 1]} />
      <M m={m.darkWood} p={[MEETING.credenza[0], 0.6, MEETING.credenza[2]]} s={[3.4, 1.2, 1.0]} />
      {[0.4, 0.9].map((y, i) => <M key={i} m={m.brass} p={[MEETING.credenza[0], y, MEETING.credenza[2] + 0.5]} s={[3.0, 0.06, 0.06]} />)}
      <Plant m={m} p={MEETING.plant} s={1.5} />
      <M m={m.darkWood} p={[MEETING.door[0], 1.3, MEETING.door[2]]} s={[1.5, 2.6, 0.16]} r={[0, Math.PI / 2, 0]} />
    </group>
    {/* MIDGROUND: long table + water glasses + papers + exec chairs */}
    <M m={m.darkWood} p={[MEETING.table[0], MEETING.tableTop - 0.05, MEETING.table[2]]} s={[MEETING.tableW, 0.1, MEETING.tableD]} />
    <M m={m.brass} p={[MEETING.table[0], MEETING.tableTop - 0.12, MEETING.table[2]]} s={[MEETING.tableW + 0.1, 0.04, MEETING.tableD + 0.1]} />
    {[-2.4, -0.8, 0.8, 2.4].map((x) => [-0.8, 0.8].map((z) => <M key={`${x}_${z}`} m={m.darkWood} p={[x, 0.39, MEETING.table[2] + z]} s={[0.16, 0.78, 0.16]} />))}
    {[-2.0, -0.7, 0.6, 1.9].map((x, i) => <Chair key={i} m={m} p={[x, 0, MEETING.table[2] - 1.7]} ry={0} exec />)}
    {/* foreground chair backs (keep the bottom of the frame occupied — no bare floor) */}
    {[-0.2, 1.2, 2.6].map((x, i) => <Chair key={'n' + i} m={m} p={[x, 0, MEETING.table[2] + 2.6]} ry={Math.PI} exec />)}
    {[-1.8, 0, 1.8].map((x, i) => <mesh key={i} geometry={cyl} material={m.glass} position={[x, on(MEETING.tableTop, 0.24), MEETING.table[2] - 0.2]} scale={[0.09, 0.24, 0.09]} />)}
    {/* [invest] each investor holds a paper up (face still clear) */}
    {invest && [MEETING.invA, MEETING.invB, MEETING.invC].map((p, i) => <mesh key={'np' + i} geometry={plane} material={m.sign([{t: i === 1 ? 'FEDEX SAVED' : 'THE JOURNAL', col: i === 1 ? '#b2391f' : INK, k: 1}], {bg: '#efe6d0', bd: INK, w: 300, h: 400})} position={[p[0] - 0.34, 1.02, p[2] + 0.42]} rotation={[-0.45, 0.2, 0.06]} scale={[0.46, 0.6, 1]} />)}
  </group>
  );
};

// =====================================================================================================
// HQ — panoramic glass office / global command center (Scene 14 boom · 15 empire)
// =====================================================================================================
export const HQSet: React.FC<{m: FedexMats; f: number; mode?: 'boom' | 'empire'}> = ({m, f, mode = 'boom'}) => {
  const spin = f / 30 * 0.16;
  const arcs: [V3, V3, V3][] = [
    [[0.4, 0.6, 1.5], [0.9, 2.4, 1.5], [2.0, 0.9, -0.4]], [[-1.5, 0.4, 1.1], [-0.6, 2.6, 1.4], [1.4, 1.5, 1.4]],
    [[1.6, -0.4, 0.7], [0.6, 1.6, 2.0], [-0.9, 1.3, -1.4]], [[0.1, 1.7, 0.5], [1.0, 2.4, 0.8], [1.8, 0.3, 1.1]],
    [[-1.2, 1.1, -0.6], [0.2, 2.2, -0.8], [1.2, 1.0, -1.2]], [[1.0, 1.2, 0.9], [0.4, 2.6, 1.0], [-0.6, 1.6, 1.6]],
    [[-0.4, 1.5, 1.2], [0.0, 2.7, 1.0], [1.2, 1.8, 0.2]],
  ];
  return (
  <group position={[HQ.cx, 0, 0]}>
    <Room m={m} floor={m.meetCarpet} wall={m.night} wainscot={m.panelWood} trim={m.steelD} ceil={m.nightL} openBack />
    <LightRig p={{hemi: {sky: '#2a3560', ground: '#12161f', i: 0.3}, key: {c: '#8fb6ff', i: 36, pos: [HQ.globe[0] + 1, 7.5, HQ.globe[2] + 5], target: [0, 3.0, 2.4], angle: 0.9, penumbra: 0.9, dist: 18, shadow: true}, rim: {c: '#ff8a3d', i: 16, pos: [HQ.globe[0] - 6, 4, HQ.globe[2] - 3], dist: 22}}} />
    {/* panoramic glass on the side walls */}
    <M m={m.darkGlass} p={[-13.6, 4.5, 2.0]} s={[0.2, 9, 22]} /><M m={m.darkGlass} p={[13.6, 4.5, 2.0]} s={[0.2, 9, 22]} />
    {/* BACK WALL = big glass window onto the apron: FedEx planes + trucks outside */}
    <M m={m.night} p={[-10.9, 4.7, -12]} s={[8.2, 9.4, 0.4]} />
    <M m={m.night} p={[10.9, 4.7, -12]} s={[8.2, 9.4, 0.4]} />
    <M m={m.night} p={[0, 9.1, -12]} s={[13.6, 1.0, 0.4]} />
    <M m={m.night} p={[0, 0.3, -12]} s={[13.6, 0.6, 0.4]} />
    <mesh geometry={plane} material={m.winGlass} position={[0, 4.7, -11.86]} scale={[12.8, 7.6, 1]} />
    {[-4.2, 0, 4.2].map((x) => <M key={'mull' + x} m={m.steelD} p={[x, 4.7, -11.82]} s={[0.14, 7.6, 0.14]} />)}
    {/* outside: lit apron, two FedEx freighters + two trucks, dark sky backdrop */}
    <mesh geometry={plane} material={m.steelFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -17]} scale={[54, 22, 1]} />
    <mesh geometry={plane} material={m.nightL} position={[0, 9, -30]} scale={[90, 40, 1]} />
    <Plane m={m} p={[-5.0, 0, -17.0]} ry={-0.45} s={0.72} />
    <Plane m={m} p={[5.4, 0, -18.0]} ry={0.5} s={0.66} />
    <Van m={m} p={[-1.6, 0, -14.6]} ry={0.12} />
    <Van m={m} p={[2.0, 0, -14.9]} ry={-0.14} />
    {/* wall screens + FedEx wordmark on the side segments (the RADAR panel is now the window) */}
    <mesh geometry={plane} material={m.sign([{t: 'GLOBAL', col: '#7fe0ff', k: 1}, {t: 'ROUTES 128', col: '#bfe', k: 0.6}], {bg: '#0a1826', bd: '#2a6a9a', w: 384, h: 256})} position={[-10.4, 3.5, -11.72]} scale={[2.4, 1.6, 1]} />
    <mesh geometry={plane} material={m.sign([{t: 'REVENUE', col: '#7fe0ff', k: 1}, {t: '$B ▲', col: '#ffd24a', k: 0.9}], {bg: '#0a1826', bd: '#2a6a9a', w: 384, h: 256})} position={[10.4, 3.5, -11.72]} scale={[2.4, 1.6, 1]} />
    <mesh geometry={plane} material={m.fedex} position={[-10.2, 5.9, -11.72]} scale={[3.0, 1.1, 1]} />
    {/* desk (boom only — empire is the open globe room) */}
    {mode === 'boom' && (
    <group>
      <M m={m.darkWood} p={[HQ.desk[0], HQ.deskTop - 0.05, HQ.desk[2]]} s={[3.0, 0.1, 1.6]} />
      <M m={m.darkWood} p={[HQ.desk[0] - 1.2, 0.4, HQ.desk[2]]} s={[0.14, 0.8, 1.4]} /><M m={m.darkWood} p={[HQ.desk[0] + 1.2, 0.4, HQ.desk[2]]} s={[0.14, 0.8, 1.4]} />
      {/* the $11,000,000 cheque LIES ON THE DESK TOP (y = deskTop + 0.02) */}
      <mesh geometry={plane} material={m.check} position={[HQ.desk[0], HQ.deskTop + 0.02, HQ.desk[2] + 0.2]} rotation={[-Math.PI / 2 + 0.3, 0, 0]} scale={[2.2, 1.03, 1]} />
      {/* trophy + FedEx box shelf */}
      <M m={m.darkWood} p={[3.6, 1.4, HQ.desk[2] - 1.0]} s={[2.0, 2.8, 0.5]} />
      {[0.6, 1.5, 2.4].map((y, i) => <mesh key={i} geometry={cyl} material={m.gold} position={[3.2 + i * 0.4, y, HQ.desk[2] - 0.6]} scale={[0.14, 0.4, 0.14]} />)}
      {Array.from({length: 20}, (_, i) => <Coin m={m} key={i} i={i} t={f / 30} />)}
    </group>
    )}
    {/* globe on a lit pedestal (empire) */}
    {mode === 'empire' && (
      <group position={HQ.globe}>
        <mesh geometry={cyl} material={m.steelD} position={[0, -HQ.globeR - 0.5, 0]} scale={[0.5, 1.0, 0.5]} />
        <mesh geometry={cyl} material={m.gold} position={[0, -HQ.globeR - 1.05, 0]} scale={[0.9, 0.2, 0.9]} />
        <mesh geometry={cyl} material={m.neonBlue} position={[0, -HQ.globeR - 0.15, 0]} scale={[0.7, 0.08, 0.7]} />
        <mesh geometry={sph} material={m.world} rotation={[0.32, spin, 0]} scale={HQ.globeR} />
        <Glow c="#4a90d8" p={[0, 0, 0]} s={HQ.globeR * 2.4} o={0.14} depthTest={false} />
        {arcs.map(([a, mid, b], i) => <RouteArc key={i} m={m} a={a} mid={mid} b={b} />)}
      </group>
    )}
  </group>
  );
};
const Coin: React.FC<{m: FedexMats; i: number; t: number}> = ({m, i, t}) => { const ph = (t * 0.9 + i * 0.27) % 1, y = 5.4 - ph * 4.6; const a = i * 2.399, r = 0.5 + ((i * 7) % 10) * 0.26; return <mesh geometry={cyl} material={m.gold} position={[Math.cos(a) * r, Math.max(0.05, y), 5.6 + Math.sin(a) * r * 0.55]} rotation={[t * 4 + i, 0, Math.PI / 2]} scale={[0.13, 0.03, 0.13]} />; };
const RouteArc: React.FC<{m: FedexMats; a: V3; mid: V3; b: V3}> = ({m, a, mid, b}) => {
  // both ends are normalised onto the globe surface (r = globeR) so each arc lands exactly on the sphere,
  // only the middle control point bulges out.
  const pts = useMemo(() => {
    const R0 = HQ.globeR;
    const va = new THREE.Vector3(...a).normalize().multiplyScalar(R0 * 1.004);
    const vb = new THREE.Vector3(...b).normalize().multiplyScalar(R0 * 1.004);
    const vm = new THREE.Vector3(...mid).normalize().multiplyScalar(R0 * 1.34);
    return new THREE.QuadraticBezierCurve3(va, vm, vb).getPoints(20);
  }, [a, b, mid]);
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.032, 6, false), [pts]);
  const mp = pts[Math.floor(pts.length / 2)];
  return (<><mesh geometry={geo} material={m.orange} /><Glow c="#ff8a3d" p={[mp.x, mp.y, mp.z]} s={0.4} o={0.4} /></>);
};
