// EIFFEL — "Penjual Menara Eiffel" (Victor Lustig, 1925).
// Ported from the hand-built three.js reference pack (refs/) into the animated-shorts-kit toon+ink language.
// All environments are open-top dioramas; every animation is a pure function of the frame.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon, type Tod} from '../../engine/look/look';
import {drawWood} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rx !== 1 || ry !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }
  return t;
};
const TAU = Math.PI * 2;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ============================================================ procedural textures
function makeTextures() {
  const cobble = tex(cv(256, 256), 6, 6);
  cobble.image.getContext; // noop
  return {
    cobble: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      g.fillStyle = '#313339'; g.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 8; r++) for (let k = 0; k < 6; k++) { const x = k * 44 + (r % 2) * 20, y = r * 32, v = 60 + ((r * 17 + k * 29) % 28);
        g.fillStyle = `rgb(${v},${v},${v + 5})`; g.fillRect(x, y, 38, 26); }
      return tex(c, 6, 6); })(),
    woodPlank: (() => { const c = cv(512, 512), g = c.getContext('2d')!;
      g.fillStyle = '#523622'; g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.08)'; g.fillRect(0, i * 64, 512, 64);
        g.fillStyle = 'rgba(18,10,4,0.35)'; g.fillRect(0, i * 64, 512, 2); }
      return tex(c, 3, 3); })(),
    carpet: (() => { const c = cv(512, 512), g = c.getContext('2d')!;
      g.fillStyle = '#731920'; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = '#c9a24b'; g.lineWidth = 10; g.strokeRect(24, 24, 464, 464);
      g.lineWidth = 3; g.strokeRect(44, 44, 424, 424);
      g.strokeStyle = 'rgba(201,162,75,0.25)';
      for (let y = 96; y < 432; y += 64) for (let x = 96; x < 432; x += 64) g.strokeRect(x - 16, y - 16, 32, 32);
      return tex(c); })(),
    dijualTag: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.fillStyle = '#f3ebd8'; g.fillRect(0, 0, 512, 256);
      g.strokeStyle = '#9e2620'; g.lineWidth = 14; g.strokeRect(18, 18, 476, 220);
      g.fillStyle = '#232325'; g.beginPath(); g.arc(54, 128, 16, 0, TAU); g.fill();
      g.fillStyle = '#b91c1c'; g.font = `700 94px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DIJUAL', 274, 118);
      g.fillStyle = '#3f3f46'; g.font = '600 26px monospace'; g.fillText('70.000 FRANC · NEGO', 274, 184);
      return tex(c); })(),
    newsEiffel: (() => { const c = cv(512, 640), g = c.getContext('2d')!;
      g.fillStyle = '#e8dfc9'; g.fillRect(0, 0, 512, 640);
      g.strokeStyle = '#2c2924'; g.lineWidth = 4; g.strokeRect(24, 24, 464, 592);
      g.fillStyle = '#181614'; g.font = '700 34px Georgia, serif'; g.textAlign = 'center'; g.fillText('LE JOURNAL DE PARIS', 256, 68);
      g.font = '500 16px monospace'; g.fillText('EDISI MEI 1925 · HARIAN NASIONAL', 256, 94);
      g.fillRect(36, 108, 440, 4);
      g.font = `700 38px ${FONT}`; g.fillStyle = '#181614'; g.fillText('BIAYA MENARA', 256, 164); g.fillText('EIFFEL TERLALU', 256, 212);
      g.fillStyle = '#9e1c1c'; g.fillText('MAHAL', 256, 260);
      g.fillStyle = '#2c2924'; g.fillRect(36, 286, 440, 2);
      g.fillStyle = '#4a453c'; for (let y = 312; y < 580; y += 18) { g.fillRect(46, y, 190, 7); g.fillRect(268, y, 196, 7); }
      return tex(c); })(),
    forgedLetter: (() => { const c = cv(512, 640), g = c.getContext('2d')!;
      g.fillStyle = '#f2ead9'; g.fillRect(0, 0, 512, 640);
      g.strokeStyle = '#3a342c'; g.lineWidth = 3; g.strokeRect(26, 26, 460, 588);
      g.fillStyle = '#1d2b44'; g.font = '700 26px Georgia, serif'; g.textAlign = 'center'; g.fillText('REPUBLIQUE FRANCAISE', 256, 76);
      g.font = '600 18px Inter, sans-serif'; g.fillStyle = '#3a342c'; g.fillText('KEMENTERIAN POS & TELEGRAF', 256, 106);
      g.fillRect(72, 122, 368, 3);
      g.fillStyle = '#2c2824'; g.font = `700 22px ${FONT}`; g.fillText('UNDANGAN TENDER RAHASIA', 256, 168);
      g.fillStyle = '#4f4940'; for (let y = 210; y < 430; y += 22) g.fillRect(58, y, 396 - (y % 44 === 0 ? 48 : 0), 8);
      g.strokeStyle = '#b91c1c'; g.lineWidth = 6; g.beginPath(); g.arc(364, 512, 56, 0, TAU); g.stroke();
      g.fillStyle = '#b91c1c'; g.font = '700 18px monospace'; g.fillText('RESMI', 364, 508);
      g.font = '600 14px monospace'; g.fillText('PARIS 1925', 364, 528);
      return tex(c); })(),
    blueprintScrap: (() => { const c = cv(640, 448), g = c.getContext('2d')!;
      g.fillStyle = '#163b66'; g.fillRect(0, 0, 640, 448);
      g.strokeStyle = 'rgba(210,232,255,0.16)'; g.lineWidth = 1;
      for (let x = 0; x < 640; x += 28) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 448); g.stroke(); }
      for (let y = 0; y < 448; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(640, y); g.stroke(); }
      g.strokeStyle = '#e0f0ff'; g.lineWidth = 4; g.strokeRect(20, 20, 600, 408);
      g.beginPath(); g.moveTo(165, 56); g.lineTo(86, 392); g.moveTo(165, 56); g.lineTo(244, 392); g.moveTo(106, 304); g.lineTo(224, 304); g.moveTo(128, 210); g.lineTo(202, 210); g.stroke();
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = `700 54px ${FONT}`; g.fillText('7.300 TON', 432, 168);
      g.fillStyle = '#fde047'; g.font = `700 60px ${FONT}`; g.fillText('BESI', 432, 236);
      g.fillStyle = '#bfdbfe'; g.font = '500 20px monospace'; g.fillText('STRUKTUR MENARA EIFFEL', 432, 296);
      return tex(c); })(),
    checkPaper: (() => { const c = cv(512, 256), g = c.getContext('2d')!;
      g.fillStyle = '#e7efe5'; g.fillRect(0, 0, 512, 256);
      g.strokeStyle = '#2d4a3a'; g.lineWidth = 6; g.strokeRect(14, 14, 484, 228);
      g.fillStyle = '#1f362a'; g.font = '700 26px Georgia, serif'; g.fillText('BANQUE DE PARIS', 36, 56);
      g.font = '700 38px monospace'; g.fillStyle = '#111827'; g.fillText('70.000 FR', 290, 62);
      g.fillStyle = '#374151'; g.font = '500 18px Inter, sans-serif'; g.fillText('BAYAR KEPADA: VICTOR LUSTIG', 36, 126);
      g.fillRect(36, 144, 440, 2);
      g.font = '600 20px Georgia, serif'; g.fillText('Andre Poisson', 310, 206);
      return tex(c); })(),
    hotelSign: (() => { const c = cv(512, 128), g = c.getContext('2d')!;
      g.fillStyle = '#1f232b'; g.fillRect(0, 0, 512, 128);
      g.strokeStyle = '#d4af37'; g.lineWidth = 5; g.strokeRect(8, 8, 496, 112);
      g.fillStyle = '#f4e4b6'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 44px Georgia, serif'; g.fillText('HOTEL DE CRILLON', 256, 66);
      return tex(c); })(),
    awningStripes: (() => { const c = cv(256, 256), g = c.getContext('2d')!;
      for (let x = 0; x < 256; x += 32) { g.fillStyle = (x / 32) % 2 === 0 ? '#7d2024' : '#ece4d4'; g.fillRect(x, 0, 32, 256); }
      return tex(c, 3, 1); })(),
    cafeSign: (() => { const c = cv(512, 160), g = c.getContext('2d')!;
      g.fillStyle = '#20242b'; g.fillRect(0, 0, 512, 160);
      g.strokeStyle = '#c9a24b'; g.lineWidth = 7; g.strokeRect(10, 10, 492, 140);
      g.fillStyle = '#f3e4bd'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 76px Georgia, serif'; g.fillText('CAFÉ PARIS', 256, 82);
      return tex(c); })(),
    stationSign: (() => { const c = cv(640, 128), g = c.getContext('2d')!;
      g.fillStyle = '#12233f'; g.fillRect(0, 0, 640, 128);
      g.strokeStyle = '#e8e2d4'; g.lineWidth = 6; g.strokeRect(8, 8, 624, 112);
      g.fillStyle = '#f6f1e4'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 58px Georgia, serif'; g.fillText('GARE DE LYON', 320, 66);
      return tex(c); })(),
    painting: (() => { const c = cv(256, 320), g = c.getContext('2d')!;
      g.fillStyle = '#2a3b32'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#6f8a70'; g.beginPath(); g.moveTo(0, 240); g.lineTo(90, 140); g.lineTo(180, 250); g.lineTo(256, 180); g.lineTo(256, 320); g.lineTo(0, 320); g.fill();
      g.fillStyle = '#d9c39a'; g.beginPath(); g.arc(190, 92, 34, 0, TAU); g.fill();
      g.fillStyle = '#8f5c3d'; g.fillRect(32, 250, 48, 70);
      return tex(c); })(),
    menuBoard: (() => { const c = cv(256, 340), g = c.getContext('2d')!;
      g.fillStyle = '#232720'; g.fillRect(0, 0, 256, 340);
      g.strokeStyle = '#8a6a43'; g.lineWidth = 10; g.strokeRect(6, 6, 244, 328);
      g.fillStyle = '#f1e7cf'; g.textAlign = 'center'; g.font = '700 30px Georgia, serif'; g.fillText('MENU', 128, 62);
      g.strokeStyle = '#d8c9a6'; g.lineWidth = 3; g.beginPath(); g.moveTo(32, 84); g.lineTo(224, 84); g.stroke();
      g.font = '500 19px Georgia, serif'; g.textAlign = 'left';
      ['Café noir ..... 1 fr', 'Croissant .... 2 fr', 'Absinthe ..... 3 fr', 'Bordeaux ..... 4 fr'].forEach((s, i) => g.fillText(s, 34, 128 + i * 42));
      return tex(c); })(),
  };
}
type Tex = ReturnType<typeof makeTextures>;

// ============================================================ materials
function useEiffelMats() {
  return useMemo(() => {
    const t = makeTextures();
    const T = (o: THREE.MeshToonMaterialParameters, gloss = 0) => lookToon(o, gloss);
    const glow = (c: string | THREE.Color, o = 1) => new THREE.MeshBasicMaterial({color: new THREE.Color(c), toneMapped: true});
    return {
      tex: t,
      iron: T({color: '#3f3730'}),
      ironDark: T({color: '#24211f'}),
      grass: T({color: '#3b5739'}),
      foliage: T({color: '#2f4b2f'}),
      gravel: T({color: '#a29787'}),
      cobble: T({map: t.cobble}),
      woodFloor: T({map: t.woodPlank}),
      stone: T({color: '#c9beab'}),
      stoneWarm: T({color: '#d9ccb5'}),
      woodDark: T({color: '#452b1b'}),
      woodMid: T({color: '#734a2e'}),
      carpet: T({map: t.carpet}),
      creamWall: T({color: '#e7decb'}),
      darkWall: T({color: '#262930'}),
      velvetRed: T({color: '#6e1b22'}),
      gold: T({color: '#d4af37'}, 1.2),
      crystal: glow('#fff0c8'),
      moneyGreen: T({color: '#3b7a4c'}),
      leather: T({color: '#5c341d'}),
      blackMetal: T({color: '#1a1c20'}),
      lampGreen: T({color: '#1e6b44', emissive: '#1b663f'}),
      warmGlow: glow('#ffd79a'),
      ceramic: T({color: '#f2eee6'}),
      awning: T({map: t.awningStripes, side: THREE.DoubleSide}),
      trainBlue: T({color: '#1d2e47'}),
      waterNight: T({color: '#0b192c'}),
      shipHull: T({color: '#1b2029'}),
      shipWhite: T({color: '#e6e1d7'}),
      funnelRed: T({color: '#992420'}),
      sirenRed: glow('#ff2a2a'),
      sirenBlue: glow('#2a7aff'),
      inkRed: T({color: '#a61c1c'}),
      steam: new THREE.MeshBasicMaterial({color: '#e6e8ee', transparent: true, opacity: 0.34, depthWrite: false}),
      smoke: new THREE.MeshBasicMaterial({color: '#3b4048', transparent: true, opacity: 0.42, depthWrite: false}),
      cloud: new THREE.MeshBasicMaterial({color: '#f4f1ea', transparent: true, opacity: 0.5, depthWrite: false}),
      curtainGold: T({color: '#c29e68', side: THREE.DoubleSide}),
      dust: glow('#ffe4a8'),
      marble: T({color: '#efe9db'}),
      door: T({map: t.hotelSign}),
      stoneDark: T({color: '#8f8577'}),
    };
  }, []);
}
export type EiffelMats = ReturnType<typeof useEiffelMats>;
export {useEiffelMats};

// ============================================================ shared geometry + primitives
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
  taper: new THREE.CylinderGeometry(0.32, 0.5, 1, 14),
  sph: new THREE.SphereGeometry(0.5, 14, 10),
  plane: new THREE.PlaneGeometry(1, 1),
  circ: new THREE.CircleGeometry(0.5, 24),
  torus: new THREE.TorusGeometry(1, 0.06, 8, 24),
  cone: new THREE.ConeGeometry(0.5, 1, 12),
  dodeca: new THREE.DodecahedronGeometry(0.5, 1),
};
type M = THREE.Material;
const Mesh: React.FC<{g?: THREE.BufferGeometry; mat: M; p?: V3; s?: V3; r?: V3; cast?: boolean; rec?: boolean}> =
  ({g = G.box, mat, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], cast = true, rec = true}) =>
    <mesh geometry={g} material={mat} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow={rec} />;
const Top: React.FC<{mat: M; p: V3; s: [number, number]; r?: number; y2?: number}> = ({mat, p, s, r = -Math.PI / 2, y2 = 0}) =>
  <mesh geometry={G.plane} material={mat} position={p} rotation={[r, 0, 0]} scale={[s[0], s[1], 1]} />;

// ---------- Eiffel Tower (parameterised, origin at base) ----------
const EiffelTower: React.FC<{m: EiffelMats; scale?: number; pos?: V3; f?: number}> = ({m, scale = 1, pos = [0, 0, 0]}) => {
  const leg: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  return (
    <group position={pos} scale={[scale, scale, scale]}>
      {leg.map(([sx, sz], i) => (
        <React.Fragment key={i}>
          <mesh geometry={G.box} material={m.iron} position={[sx * 1.98, 1.85, sz * 1.98]} rotation={[-sz * 0.28, 0, sx * 0.28]} scale={[0.68, 3.9, 0.68]} castShadow receiveShadow />
          <mesh geometry={G.box} material={m.iron} position={[sx * 1.15, 5.15, sz * 1.15]} rotation={[-sz * 0.18, 0, sx * 0.18]} scale={[0.48, 3.6, 0.48]} castShadow receiveShadow />
          <Mesh mat={m.stone} p={[sx * 2.48, 0.25, sz * 2.48]} s={[1.25, 0.5, 1.25]} />
        </React.Fragment>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={'a' + i} geometry={G.torus} material={m.ironDark} position={[i < 2 ? 0 : (i === 2 ? -1.98 : 1.98), 0.72, i === 0 ? 1.98 : (i === 1 ? -1.98 : 0)]}
          rotation={i >= 2 ? [0, Math.PI / 2, 0] : [0, 0, 0]} scale={[1.78, 1.78, 1.78]} castShadow />
      ))}
      <Mesh mat={m.ironDark} p={[0, 3.55, 0]} s={[3.8, 0.36, 3.8]} />
      <Mesh mat={m.iron} p={[0, 3.8, 0]} s={[4, 0.14, 4]} />
      <Mesh mat={m.ironDark} p={[0, 6.75, 0]} s={[2.25, 0.32, 2.25]} />
      <Mesh mat={m.iron} p={[0, 6.96, 0]} s={[2.45, 0.12, 2.45]} />
      <mesh geometry={G.cyl} material={m.iron} position={[0, 10.15, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.76, 6.3, 1.76]} castShadow />
      {[8.2, 9.6, 11.0, 12.2].map((ry, i) => { const w = 1.65 - i * 0.28; return <Mesh key={'r' + i} mat={m.ironDark} p={[0, ry, 0]} s={[w, 0.1, w]} />; })}
      <Mesh mat={m.ironDark} p={[0, 13.3, 0]} s={[0.88, 0.3, 0.88]} />
      <Mesh mat={m.iron} p={[0, 14.1, 0]} s={[0.48, 1.45, 0.48]} />
      <Mesh mat={m.ironDark} p={[0, 15.3, 0]} s={[0.08, 1.15, 0.08]} />
      <mesh geometry={G.sph} material={m.warmGlow} position={[0, 15.88, 0]} scale={[0.22, 0.22, 0.22]} />
    </group>
  );
};

// ---------- Paris street lamp ----------
const ParisLamp: React.FC<{m: EiffelMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <Mesh g={G.cyl} mat={m.ironDark} p={[0, 0.18, 0]} s={[0.42, 0.35, 0.42]} />
    <Mesh g={G.taper} mat={m.ironDark} p={[0, 1.8, 0]} s={[0.24, 3.1, 0.24]} />
    <Mesh g={G.cyl} mat={m.warmGlow} p={[0, 3.45, 0]} s={[0.4, 0.38, 0.4]} />
    <Mesh g={G.cone} mat={m.ironDark} p={[0, 3.72, 0]} s={[0.52, 0.18, 0.52]} />
    <mesh geometry={G.sph} material={m.warmGlow} position={[0, 3.45, 0]} scale={0.66} />
  </group>
);

// ---------- park tree / bench / suitcase / velvet chair / fan / cloud ----------
const TreeP: React.FC<{m: EiffelMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={[sc, sc, sc]}>
    <Mesh g={G.cyl} mat={m.woodDark} p={[0, 0.9, 0]} s={[0.36, 1.8, 0.36]} />
    <mesh geometry={G.dodeca} material={m.foliage} position={[0, 2.5, 0]} scale={[2.3, 2.3, 2.3]} castShadow />
    <mesh geometry={G.dodeca} material={m.grass} position={[0.55, 2.2, 0.35]} scale={[1.7, 1.7, 1.7]} castShadow />
  </group>
);
const BenchP: React.FC<{m: EiffelMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh mat={m.woodMid} p={[0, 0.46, 0]} s={[1.5, 0.08, 0.45]} />
    <Mesh mat={m.woodMid} p={[0, 0.72, -0.2]} s={[1.5, 0.42, 0.07]} />
    {[-0.65, 0.65].map((lx) => <Mesh key={lx} mat={m.ironDark} p={[lx, 0.23, 0]} s={[0.08, 0.46, 0.46]} />)}
  </group>
);
const MoneySuitcase: React.FC<{m: EiffelMats; p: V3; ry?: number; open?: boolean}> = ({m, p, ry = 0, open}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh mat={m.leather} p={[0, 0.11, 0]} s={[0.68, 0.22, 0.44]} />
    <Mesh mat={m.gold} p={[0, 0.14, 0.23]} s={[0.18, 0.04, 0.05]} />
    {open && <>
      <mesh geometry={G.box} material={m.leather} position={[0, 0.42, -0.2]} rotation={[-1.22, 0, 0]} scale={[0.68, 0.06, 0.44]} castShadow />
      {[0, 1].map((r) => [0, 1, 2].map((c) => (
        <React.Fragment key={`${r}${c}`}>
          <Mesh mat={m.moneyGreen} p={[-0.2 + c * 0.2, 0.24, -0.09 + r * 0.18]} s={[0.18, 0.1, 0.14]} />
          <Mesh mat={m.gold} p={[-0.2 + c * 0.2, 0.24, -0.09 + r * 0.18]} s={[0.05, 0.105, 0.145]} />
        </React.Fragment>)))}
    </>}
  </group>
);
const VelvetChair: React.FC<{m: EiffelMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Mesh mat={m.velvetRed} p={[0, 0.48, 0]} s={[0.52, 0.09, 0.5]} />
    <Mesh mat={m.velvetRed} p={[0, 0.78, -0.22]} s={[0.5, 0.56, 0.08]} />
    <Mesh mat={m.gold} p={[0, 0.78, -0.24]} s={[0.54, 0.6, 0.04]} />
    {[[-0.22, -0.21], [0.22, -0.21], [-0.22, 0.21], [0.22, 0.21]].map(([lx, lz], i) => <Mesh key={i} mat={m.woodDark} p={[lx, 0.23, lz]} s={[0.05, 0.46, 0.04]} />)}
  </group>
);
const CeilingFan: React.FC<{m: EiffelMats; p: V3; f: number; speed?: number}> = ({m, p, f, speed = 1.8}) => {
  const a = (f / 30) * speed;
  return (
    <group position={p}>
      <Mesh g={G.cyl} mat={m.ironDark} p={[0, 0.32, 0]} s={[0.08, 0.65, 0.08]} />
      <group rotation={[0, a, 0]}>
        <Mesh g={G.cyl} mat={m.gold} s={[0.32, 0.12, 0.32]} />
        {[0, 1, 2, 3].map((i) => { const ang = (i / 4) * TAU; return (
          <mesh key={i} geometry={G.box} material={m.woodDark} position={[Math.cos(ang) * 0.56, 0, Math.sin(ang) * 0.56]} rotation={[0.12, -ang, 0]} scale={[0.95, 0.025, 0.18]} castShadow />); })}
      </group>
    </group>
  );
};
const CloudCluster: React.FC<{m: EiffelMats; p: V3; sc?: number; f?: number; drift?: number}> = ({m, p, sc = 1, f = 0, drift = 0}) => {
  const x = p[0] + drift;
  const puffs: [number, number, number, number][] = [[0, 0, 0, 1.3], [1.1, -0.15, 0.2, 0.95], [-1.05, -0.2, -0.1, 0.9], [0.4, 0.35, -0.2, 0.85]];
  return (
    <group position={[x, p[1], p[2]]} scale={[sc, sc, sc]}>
      {puffs.map(([px, py, pz, r], i) => (
        <mesh key={i} geometry={G.sph} material={m.cloud} position={[px, py, pz]} scale={[r * 2.4, r * 1.1, r * 1.7]} />
      ))}
    </group>
  );
};
const SteamPuffs: React.FC<{m: EiffelMats; f: number; n?: number; base: V3; spread?: [number, number, number]; speed?: number; sc?: number; mat?: M}> =
  ({m, f, n = 6, base, spread = [0.1, 1.0, 0.1], speed = 0.5, sc = 1, mat}) => {
    const t = f / 30;
    return (<>{Array.from({length: n}, (_, i) => {
      const ph = (t * speed + i / n) % 1;
      const s = (0.6 + ph * 1.4) * sc;
      return <mesh key={i} geometry={G.sph} material={mat ?? m.steam}
        position={[base[0] + Math.sin(ph * TAU + i) * spread[0], base[1] + ph * spread[1], base[2] + Math.cos(ph * TAU + i) * spread[2]]} scale={s} />;
    })}</>);
  };

// ============================================================ 1. TAMAN EIFFEL
export const TamanEiffelSet: React.FC<{m: EiffelMats; f: number; golden?: boolean}> = ({m, f}) => {
  const t = f / 30;
  return (
    <group>
      <Mesh mat={m.grass} p={[0, -0.12, 6]} s={[28, 0.24, 46]} rec />
      <Mesh mat={m.gravel} p={[0, -0.11, 4]} s={[7.2, 0.26, 40]} rec />
      <EiffelTower m={m} scale={1.1} pos={[0, 0, -7.2]} f={f} />
      {[-5.2, 5.2].map((lx) => (<React.Fragment key={lx}>
        <ParisLamp m={m} p={[lx, 0, 3.2]} /><ParisLamp m={m} p={[lx, 0, -2.5]} />
        <TreeP m={m} p={[lx * 1.45, 0, 1.5]} sc={1.15} /><TreeP m={m} p={[lx * 1.5, 0, -5.0]} sc={1.25} />
      </React.Fragment>))}
      <BenchP m={m} p={[-4.2, 0, 1.4]} ry={Math.PI / 2} /><BenchP m={m} p={[4.2, 0, 1.4]} ry={-Math.PI / 2} />
      {[-10.5, 10.5].map((hx) => <Mesh key={hx} mat={m.stoneWarm} p={[hx, 3.75, -5.5]} s={[4.2, 7.5, 14]} />)}
      {/* giant DIJUAL tag on the front leg */}
      <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.dijualTag, side: THREE.DoubleSide})}
        position={[0, 2.55, -3.5]} rotation={[0, 0, Math.sin(t * 1.8) * 0.045]} scale={[2.6, 1.28, 1]} castShadow />
      <MoneySuitcase m={m} p={[2.3, 0, 2.2]} ry={-0.35} open /><MoneySuitcase m={m} p={[3.1, 0, 2.7]} ry={-0.68} open />
      {[-7, 6, 0].map((cx, i) => <CloudCluster key={i} m={m} p={[-14 + ((cx + 14 + 0.012 * (i + 1) * t * 30) % 28), 13.5 - i * 0.6, -13 - i]} sc={1.4 + i * 0.1} />)}
      {/* park hedges + distant Haussmann skyline */}
      {[-6.8, 6.8].map((hx) => <Mesh key={'h' + hx} mat={m.foliage} p={[hx, 0.55, -4.2]} s={[4.6, 1.1, 1.2]} />)}
      {[[-13, 5.5, -13, 4.2], [-8.5, 7.2, -16, 3.6], [8.5, 6.4, -15, 3.8], [13, 5.0, -12.5, 4.0], [0.5, 8.4, -19, 6.0]].map(([bx, by, bz, bw], i) => (
        <React.Fragment key={'b' + i}>
          <Mesh mat={m.stoneDark} p={[bx, by / 2, bz]} s={[bw, by, 4]} />
          <Mesh mat={m.stone} p={[bx, by + 0.35, bz]} s={[bw + 0.3, 0.5, 4.2]} />
        </React.Fragment>))}
    </group>
  );
};

// ============================================================ 2. KAFE TROTOAR
export const KafeParisSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => (
  <group>
    <Mesh mat={m.cobble} p={[0, -0.12, 4]} s={[14, 0.24, 24]} rec />
    <Mesh mat={m.stoneWarm} p={[0, 2.8, -3.8]} s={[12, 5.6, 0.8]} />
    <Mesh mat={m.stone} p={[0, 5.6, -3.8]} s={[12.2, 0.35, 1.0]} />
    <mesh geometry={G.box} material={m.awning} position={[0, 3.15, -2.55]} rotation={[0.26, 0, 0]} scale={[9.8, 0.14, 2.2]} castShadow />
    {[-3.0, 3.0].map((wx) => (<React.Fragment key={wx}>
      <Mesh mat={m.warmGlow} p={[wx, 1.75, -3.38]} s={[2.6, 2.1, 0.12]} />
      <Mesh mat={m.woodDark} p={[wx, 1.75, -3.4]} s={[2.74, 2.24, 0.08]} />
    </React.Fragment>))}
    <Mesh mat={m.woodDark} p={[0, 1.25, -3.38]} s={[1.5, 2.5, 0.14]} />
    <ParisLamp m={m} p={[-4.8, 0, 1.6]} /><ParisLamp m={m} p={[4.8, 0, 1.6]} />
    {([[0, 0.3], [-2.9, -0.4], [2.9, -0.4]] as [number, number][]).map(([tx, tz], i) => (<React.Fragment key={i}>
      <Mesh g={G.cyl} mat={m.marble} p={[tx, 0.76, tz]} s={[0.9, 0.07, 0.9]} />
      <Mesh g={G.cyl} mat={m.ironDark} p={[tx, 0.38, tz]} s={[0.1, 0.76, 0.1]} />
      <Mesh g={G.cyl} mat={m.ironDark} p={[tx, 0.02, tz]} s={[0.58, 0.04, 0.58]} />
      {[-0.96, 0.96].map((dx) => (<group key={dx} position={[tx + dx, 0, tz]} rotation={[0, Math.atan2(-dx, 0), 0]}>
        <Mesh g={G.cyl} mat={m.woodMid} p={[0, 0.46, 0]} s={[0.46, 0.045, 0.46]} />
        <Mesh g={G.cyl} mat={m.ironDark} p={[0, 0.435, 0]} s={[0.48, 0.025, 0.48]} />
        {[[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].map(([lx, lz], j) => <Mesh key={j} g={G.cyl} mat={m.ironDark} p={[lx, 0.22, lz]} s={[0.03, 0.44, 0.03]} />)}
        <Mesh mat={m.ironDark} p={[0, 0.88, -0.2]} s={[0.38, 0.055, 0.03]} />
        <Mesh mat={m.woodMid} p={[0, 0.72, -0.2]} s={[0.34, 0.035, 0.024]} />
      </group>))}
    </React.Fragment>))}
    {/* hero table props: coffee cup + newspaper */}
    <Mesh g={G.cyl} mat={m.ceramic} p={[0.36, 0.82, 0.34]} s={[0.18, 0.018, 0.18]} />
    <Mesh g={G.cyl} mat={m.ceramic} p={[0.36, 0.87, 0.34]} s={[0.11, 0.085, 0.11]} />
    <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.newsEiffel, side: THREE.DoubleSide})} p={[-0.16, 0.815, 0.28]} s={[0.62, 0.76]} />
    {[-1.35, 1.35].map((hx) => (<React.Fragment key={hx}>
      <Mesh mat={m.woodDark} p={[hx, 0.22, -3.05]} s={[0.42, 0.44, 0.42]} />
      <mesh geometry={G.sph} material={m.foliage} position={[hx, 0.62, -3.05]} scale={0.56} castShadow />
    </React.Fragment>))}
    <SteamPuffs m={m} f={f} n={6} base={[0.36, 0.94, 0.34]} spread={[0.035, 0.52, 0.02]} speed={0.55} sc={0.06} />
    {/* café sign over the awning + menu board + planters */}
    <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.cafeSign, side: THREE.DoubleSide})}
      position={[0, 4.15, -3.28]} rotation={[0.1, 0, 0]} scale={[3.4, 1.06, 1]} />
    <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.menuBoard, side: THREE.DoubleSide})}
      position={[2.15, 1.55, -3.3]} rotation={[0, 0, 0]} scale={[0.72, 0.9, 1]} />
    {[-4.6, 4.6].map((px) => (<React.Fragment key={px}>
      <Mesh mat={m.stoneWarm} p={[px, 0.32, -2.2]} s={[0.7, 0.64, 0.7]} />
      <mesh geometry={G.sph} material={m.foliage} position={[px, 0.86, -2.2]} scale={0.62} castShadow />
    </React.Fragment>))}
    {[-2.2, 2.2].map((lx) => <mesh key={'hl' + lx} geometry={G.sph} material={m.warmGlow} position={[lx, 2.75, -2.2]} scale={0.18} />)}
  </group>
);

// ============================================================ 3. PERCETAKAN PALSU + FASAD HOTEL
export const PercetakanSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => {
  const t = f / 30;
  const stamp = ((t * 0.45) % 1); const lift = Math.sin(stamp * Math.PI);
  return (
    <group>
      <Mesh mat={m.woodFloor} p={[0, -0.12, 4]} s={[18, 0.24, 24]} rec />
      <Mesh mat={m.darkWall} p={[-2.6, 2.3, -3.6]} s={[9.5, 4.6, 0.24]} />
      <Mesh mat={m.darkWall} p={[-7.2, 2.3, 0.4]} s={[0.24, 4.6, 8.2]} />
      <Mesh mat={m.woodDark} p={[-5.2, 1.6, -3.2]} s={[2.4, 3.2, 0.55]} />
      {[0.6, 1.25, 1.9, 2.55].map((sy) => <Mesh key={sy} mat={m.woodMid} p={[-5.2, sy, -3.18]} s={[2.2, 0.06, 0.5]} />)}
      <Mesh mat={m.woodDark} p={[-2.4, 0.82, 0]} s={[3.4, 0.14, 1.8]} />
      {[[-3.9, -0.75], [-0.9, -0.75], [-3.9, 0.75], [-0.9, 0.75]].map(([lx, lz], i) => <Mesh key={i} mat={m.woodDark} p={[lx, 0.4, lz]} s={[0.14, 0.8, 0.14]} />)}
      <Mesh g={G.cyl} mat={m.gold} p={[-3.45, 0.92, -0.45]} s={[0.3, 0.06, 0.3]} />
      <Mesh g={G.cyl} mat={m.gold} p={[-3.45, 1.16, -0.45]} s={[0.05, 0.48, 0.05]} />
      <Mesh mat={m.lampGreen} p={[-3.45, 1.42, -0.35]} s={[0.38, 0.15, 0.22]} />
      <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.forgedLetter})} p={[-2.35, 0.895, 0.12]} s={[0.76, 0.96]} />
      <Mesh mat={m.inkRed} p={[-1.65, 0.91, -0.25]} s={[0.26, 0.04, 0.18]} />
      <group position={[-1.65 - lift * 0.48, 0.92 + lift * 0.26, 0.22]}>
        <Mesh g={G.cyl} mat={m.woodMid} p={[0, 0.13, 0]} s={[0.13, 0.22, 0.13]} />
        <Mesh mat={m.inkRed} p={[0, 0.02, 0]} s={[0.16, 0.05, 0.16]} />
      </group>
      <CeilingFan m={m} p={[-2.4, 3.85, -0.4]} f={f} />
      {/* 1920s platen printing press */}
      <group position={[-4.7, 0, -0.7]}>
        <Mesh mat={m.ironDark} p={[0, 0.42, 0]} s={[1.5, 0.84, 1.1]} />
        <Mesh mat={m.woodDark} p={[0, 0.5, 0.62]} s={[1.3, 0.5, 0.18]} />
        {[-0.62, 0.62].map((px) => <Mesh key={px} mat={m.iron} p={[px, 1.55, 0]} s={[0.22, 2.1, 0.22]} />)}
        <Mesh mat={m.iron} p={[0, 2.55, 0]} s={[1.6, 0.24, 0.26]} />
        <Mesh mat={m.ironDark} p={[0, 1.5, 0]} s={[1.1, 0.9, 0.5]} />
        <mesh geometry={G.cyl} material={m.ironDark} position={[0.92, 1.15, 0.1]} rotation={[0, 0, Math.PI / 2]} scale={[1.3, 0.18, 1.3]} castShadow />
        <mesh geometry={G.cyl} material={m.woodMid} position={[0.92, 1.15, 0.1]} rotation={[0, 0, Math.PI / 2]} scale={[0.3, 0.22, 0.3]} />
        <mesh geometry={G.box} material={m.ironDark} position={[0.15, 1.05, 0.55]} rotation={[0, 0, -0.7]} scale={[0.9, 0.1, 0.1]} castShadow />
        <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.forgedLetter})} p={[0, 1.03, 0.54]} s={[0.46, 0.58]} r={-Math.PI / 2 + 0.35} />
      </group>
      {/* type cases + paper stacks */}
      {[0.9, 1.35, 1.8, 2.25].map((sy) => <Mesh key={sy} mat={m.woodMid} p={[-7.05, sy, 0.2]} s={[0.28, 0.06, 3.4]} />)}
      {Array.from({length: 10}, (_, i) => <Mesh key={i} mat={m.blackMetal} p={[-7.05, 1.02 + Math.floor(i / 5) * 0.45, -1.2 + (i % 5) * 0.55]} s={[0.34, 0.16, 0.4]} />)}
      <Mesh mat={m.ceramic} p={[-3.6, 0.93, 0.62]} s={[0.5, 0.14, 0.7]} />
      <Mesh mat={m.ceramic} p={[-3.55, 1.01, 0.6]} s={[0.46, 0.1, 0.64]} />
      {/* hanging work bulb */}
      <group position={[-2.6, 3.6, 0.1]}>
        <Mesh g={G.cyl} mat={m.ironDark} p={[0, 0.35, 0]} s={[0.03, 0.7, 0.03]} />
        <mesh geometry={G.cone} material={m.lampGreen} position={[0, -0.02, 0]} rotation={[Math.PI, 0, 0]} scale={[0.34, 0.24, 0.34]} />
        <mesh geometry={G.sph} material={m.warmGlow} position={[0, -0.16, 0]} scale={0.15} />
      </group>
      {/* Hotel de Crillon facade on the right */}
      <group position={[5.4, 0, -2.0]}>
        <Mesh mat={m.stoneWarm} p={[0, 2.7, 0]} s={[6.8, 5.4, 2.4]} />
        {[-2.4, -1.2, 0, 1.2, 2.4].map((cx) => <Mesh key={cx} g={G.cyl} mat={m.stone} p={[cx, 2.2, 1.28]} s={[0.42, 4.4, 0.42]} />)}
        <Mesh mat={m.stone} p={[0, 5.4, 0.1]} s={[7.2, 0.5, 2.8]} />
        <Mesh mat={m.warmGlow} p={[0, 1.15, 1.24]} s={[2.0, 2.3, 0.16]} />
        <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.hotelSign})} position={[0, 4.45, 1.38]} scale={[3.2, 0.8, 1]} />
      </group>
    </group>
  );
};

// ============================================================ 4. SUITE HOTEL MEWAH
export const SuiteHotelSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => {
  const t = f / 30;
  return (
    <group>
      <Mesh mat={m.carpet} p={[0, -0.12, 6]} s={[12, 0.24, 28]} rec />
      <Mesh mat={m.creamWall} p={[0, 2.7, -5.2]} s={[12, 5.4, 0.24]} />
      <Mesh mat={m.creamWall} p={[-5.9, 2.7, 6]} s={[0.24, 5.4, 28]} />
      <Mesh mat={m.creamWall} p={[5.9, 2.7, 6]} s={[0.24, 5.4, 28]} />
      <Mesh mat={m.gold} p={[0, 1.35, -5.06]} s={[11.6, 0.14, 0.08]} />
      <Mesh mat={m.gold} p={[0, 4.85, -5.06]} s={[11.6, 0.18, 0.08]} />
      {[-3.2, 0, 3.2].map((px) => (<React.Fragment key={px}>
        <Mesh mat={m.gold} p={[px, 3.05, -5.05]} s={[2.2, 2.6, 0.05]} />
        <Mesh mat={m.creamWall} p={[px, 3.05, -5.04]} s={[2.02, 2.42, 0.06]} />
      </React.Fragment>))}
      {/* chandelier (slight sway) */}
      <group position={[0, 4.4, 0]} rotation={[0, Math.sin(t * 0.4) * 0.08, Math.sin(t * 0.9) * 0.028]}>
        <Mesh g={G.cyl} mat={m.gold} p={[0, 0.48, 0]} s={[0.1, 0.95, 0.1]} />
        <mesh geometry={G.torus} material={m.gold} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 1.05, 1.05]} />
        {Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU; return <mesh key={i} geometry={G.cyl} material={m.crystal} position={[Math.cos(a) * 1.05, 0.12, Math.sin(a) * 1.05]} scale={[0.08, 0.2, 0.08]} />; })}
      </group>
      {/* round mahogany table + 7 velvet chairs */}
      <Mesh g={G.cyl} mat={m.woodDark} p={[0, 0.8, 0]} s={[4, 0.12, 4]} />
      <Mesh g={G.cyl} mat={m.woodDark} p={[0, 0.39, 0]} s={[0.94, 0.78, 0.94]} />
      {Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU + 0.3; return <VelvetChair key={i} m={m} p={[Math.sin(a) * 2.55, 0, Math.cos(a) * 2.55]} ry={Math.atan2(0 - Math.sin(a), 0 - Math.cos(a)) + Math.PI} />; })}
      <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.blueprintScrap})} p={[-0.22, 0.865, -0.05]} s={[1.55, 1.08]} />
      <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.checkPaper})} p={[0.95, 0.866, 0.42]} s={[0.68, 0.34]} />
      <Mesh mat={m.moneyGreen} p={[0.85, 0.905, -0.45]} s={[0.24, 0.09, 0.14]} />
      <Mesh mat={m.gold} p={[0.85, 0.905, -0.45]} s={[0.06, 0.094, 0.144]} />
      <mesh geometry={G.box} material={m.curtainGold} position={[-4.6, 2.8, -5.0]} rotation={[0, Math.sin(t * 1.2) * 0.05, 0]} scale={[0.65, 3.8, 0.12]} castShadow />
      <mesh geometry={G.box} material={m.curtainGold} position={[4.6, 2.8, -5.0]} rotation={[0, -Math.sin(t * 1.2) * 0.05, 0]} scale={[0.65, 3.8, 0.12]} castShadow />
      {/* framed paintings in the wall panels */}
      {[-3.2, 0, 3.2].map((px, i) => (<React.Fragment key={px}>
        <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.painting})}
          position={[px, 3.05, -4.975]} scale={[1.32 + (i === 1 ? 0.2 : 0), 1.66, 1]} />
        <Mesh mat={m.gold} p={[px, 1.98, -4.99]} s={[1.5, 0.09, 0.04]} />
      </React.Fragment>))}
      {/* wall sconces */}
      {[-1, 1].map((sx) => (<React.Fragment key={sx}>
        <Mesh mat={m.gold} p={[sx * 5.8, 2.7, -2.2]} s={[0.12, 0.5, 0.12]} />
        <mesh geometry={G.sph} material={m.warmGlow} position={[sx * 5.72, 3.02, -2.2]} scale={0.2} />
        <Mesh mat={m.gold} p={[sx * 5.8, 2.7, 1.8]} s={[0.12, 0.5, 0.12]} />
        <mesh geometry={G.sph} material={m.warmGlow} position={[sx * 5.72, 3.02, 1.8]} scale={0.2} />
      </React.Fragment>))}
      {/* table dressing: wine bottle, glasses, ashtray */}
      <group position={[0.62, 0.86, -0.62]}>
        <Mesh g={G.cyl} mat={m.trainBlue} p={[0, 0.2, 0]} s={[0.16, 0.4, 0.16]} />
        <Mesh g={G.cyl} mat={m.trainBlue} p={[0, 0.44, 0]} s={[0.06, 0.16, 0.06]} />
      </group>
      {[[0.1, 0.55], [1.15, -0.35], [-1.05, 0.62]].map(([gx, gz], i) => (
        <Mesh key={i} g={G.cyl} mat={m.ceramic} p={[gx, 0.9, gz]} s={[0.1, 0.09, 0.1]} />
      ))}
      <Mesh g={G.cyl} mat={m.blackMetal} p={[-0.7, 0.89, 0.72]} s={[0.24, 0.04, 0.24]} />
      {/* sideboard with bottles + rug border */}
      <Mesh mat={m.woodDark} p={[3.6, 0.5, -4.55]} s={[2.4, 0.9, 0.55]} />
      {[-0.6, 0, 0.6].map((bx) => <Mesh key={bx} g={G.cyl} mat={m.trainBlue} p={[3.6 + bx, 1.1, -4.55]} s={[0.14, 0.34, 0.14]} />)}
      <Top mat={m.creamWall} p={[0, 0.012, 0]} s={[7.6, 5.8]} />
      <Top mat={m.gold} p={[0, 0.014, 0]} s={[7.3, 5.5]} />
      <Top mat={m.velvetRed} p={[0, 0.016, 0]} s={[7.0, 5.2]} />
    </group>
  );
};

// ============================================================ 5. BAWAH MENARA
export const BawahMenaraSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => {
  const t = f / 30; const u = 0.5 + 0.5 * Math.sin(t * 0.45);
  return (
    <group>
      <Mesh mat={m.gravel} p={[0, -0.12, 0]} s={[26, 0.24, 26]} rec />
      <EiffelTower m={m} scale={1.85} pos={[0, 0, -1.8]} f={f} />
      {[-5.8, 5.8].map((rx) => (<React.Fragment key={rx}>
        <Mesh mat={m.ironDark} p={[rx, 0.52, 0]} s={[0.16, 1.05, 14]} />
        <ParisLamp m={m} p={[rx * 0.85, 0, 4.5]} /><ParisLamp m={m} p={[rx * 0.85, 0, -4.5]} />
      </React.Fragment>))}
      <BenchP m={m} p={[-4.8, 0, 3.0]} ry={Math.PI / 2} /><BenchP m={m} p={[4.8, 0, 3.0]} ry={-Math.PI / 2} />
      {/* inclined elevator car gliding up the leg */}
      <group position={[3.8 - u * 1.65, 1.2 + u * 5.2, 2.0 - u * 1.65]}>
        <Mesh mat={m.woodMid} s={[0.85, 1.05, 0.85]} />
        <Mesh mat={m.warmGlow} p={[0, 0.12, 0]} s={[0.72, 0.55, 0.88]} />
      </group>
      <CloudCluster m={m} p={[-12 + ((t * 0.45) % 24), 18, -10]} sc={1.8} />
    </group>
  );
};

// ============================================================ 6A. STASIUN MALAM
export const StasiunSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => (
  <group>
    <Mesh mat={m.stone} p={[0, -0.28, 3.2]} s={[24, 0.56, 10.4]} rec />
    <Mesh mat={m.ironDark} p={[0, -0.62, -3.2]} s={[24, 0.14, 7.0]} rec />
    <Mesh mat={m.stone} p={[0, -0.5, -1.4]} s={[24, 0.1, 0.1]} />
    <Mesh mat={m.stone} p={[0, -0.5, -3.2]} s={[24, 0.1, 0.1]} />
    {[-6.5, -2.0, 2.5, 7.0].map((px) => (<React.Fragment key={px}>
      <Mesh g={G.cyl} mat={m.ironDark} p={[px, 2.9, 4.6]} s={[0.34, 5.2, 0.34]} />
      <ParisLamp m={m} p={[px, 0, 1.2]} />
    </React.Fragment>))}
    <Mesh mat={m.ironDark} p={[0, 5.5, 3.0]} s={[20, 0.22, 4.6]} />
    {/* 1925 express carriage */}
    <group position={[-0.8, -0.42, -2.3]}>
      <Mesh mat={m.trainBlue} p={[0, 1.75, 0]} s={[14.5, 2.9, 2.7]} />
      <mesh geometry={G.cyl} material={m.ironDark} position={[0, 3.15, 0]} rotation={[0, 0, Math.PI / 2]} scale={[2.76, 14.5, 2.76]} />
      {[-5.6, -4, -2.4, -0.8, 0.8, 2.4, 4, 5.6].map((wx) => <Mesh key={wx} mat={m.warmGlow} p={[wx, 2.05, 1.37]} s={[1.05, 0.95, 0.08]} />)}
      {[-5.8, -3.48, -1.16, 1.16, 3.48, 5.8].map((wx) => <mesh key={'w' + wx} geometry={G.cyl} material={m.blackMetal} position={[wx, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.9, 2.9, 0.9]} castShadow />)}
    </group>
    <MoneySuitcase m={m} p={[2.4, 0, 1.4]} /><MoneySuitcase m={m} p={[3.2, 0, 1.55]} ry={0.28} />
    {Array.from({length: 12}, (_, i) => { const ph = ((f / 30) * 0.35 + i / 12) % 1; const side = i % 2 === 0 ? 5.2 : -4.8;
      return <mesh key={i} geometry={G.sph} material={m.steam} position={[side + ph * 1.4, 0.2 + ph * 3.2, -0.7 + Math.sin(ph * 6 + i) * 0.35]} scale={(0.55 + ph * 1.9) * 0.56} />; })}
    {/* station hall: back wall, sign, trusses, hanging lamps, benches, crates */}
    <Mesh mat={m.stoneDark} p={[0, 3.2, -6.2]} s={[26, 6.4, 0.4]} />
    {[-9.5, -6, -2.5, 1, 4.5, 8].map((tx) => <Mesh key={tx} mat={m.ironDark} p={[tx, 2.6, -5.9]} s={[0.4, 5.4, 0.4]} />)}
    <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.stationSign, side: THREE.DoubleSide})}
      position={[0, 3.9, -5.96]} scale={[4.4, 0.88, 1]} />
    {[-4.5, 0, 4.5].map((lx) => (<React.Fragment key={'lamp' + lx}>
      <Mesh g={G.cyl} mat={m.ironDark} p={[lx, 4.55, 1.6]} s={[0.04, 1.6, 0.04]} />
      <mesh geometry={G.cone} material={m.ironDark} position={[lx, 3.78, 1.6]} rotation={[Math.PI, 0, 0]} scale={[0.62, 0.36, 0.62]} />
      <mesh geometry={G.sph} material={m.warmGlow} position={[lx, 3.7, 1.6]} scale={0.2} />
    </React.Fragment>))}
    <BenchP m={m} p={[-5.6, 0, 3.4]} ry={Math.PI / 2} /><BenchP m={m} p={[5.6, 0, 3.4]} ry={-Math.PI / 2} />
    {[[-3.6, 0, 4.1], [-4.3, 0, 4.4]].map(([cx, cy, cz], i) => <Mesh key={i} mat={m.woodMid} p={[cx, cy + 0.3, cz]} s={[0.62, 0.6, 0.62]} />)}
    {Array.from({length: 8}, (_, i) => { const ph = ((f / 30) * 0.3 + i / 8) % 1; return (
      <mesh key={'st' + i} geometry={G.sph} material={m.steam} position={[4.6 - ph * 2.2, 0.5 + ph * 2.6, -0.8 + Math.sin(ph * 5 + i) * 0.3]} scale={(0.5 + ph * 1.6) * 0.5} />); })}
  </group>
);

// ============================================================ 6B. PELABUHAN KAPAL MALAM
export const PelabuhanSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => {
  const t = f / 30; const bob = Math.sin(t * 1.15) * 0.14, roll = Math.sin(t * 0.85) * 0.022;
  const siren = 0.6 + 0.4 * Math.abs(Math.sin(t * 6.4));
  return (
    <group>
      <Mesh mat={m.waterNight} p={[0, -0.24, -2]} s={[32, 0.24, 28]} rec />
      <Mesh mat={m.woodFloor} p={[-2.4, -0.36, 2.0]} s={[15, 0.72, 6.4]} rec />
      {[-6.5, -2.0, 2.5, 6.0].map((bx) => <Mesh key={bx} g={G.cyl} mat={m.ironDark} p={[bx, 0.24, -0.8]} s={[0.38, 0.48, 0.38]} />)}
      <ParisLamp m={m} p={[-5.2, 0, 4.0]} /><ParisLamp m={m} p={[1.8, 0, 4.0]} />
      <group position={[3.2, bob, -3.8]} rotation={[0, 0, roll]}>
        <Mesh mat={m.shipHull} p={[0, 1.0, 0]} s={[11.5, 2.6, 4.0]} />
        <Mesh mat={m.shipWhite} p={[0.6, 3.2, 0]} s={[8.4, 1.9, 3.1]} />
        {[-2.6, -1.36, -0.12, 1.12, 2.36, 3.6].map((wx) => <Mesh key={wx} mat={m.warmGlow} p={[wx, 3.25, 1.58]} s={[0.65, 0.52, 0.08]} />)}
        {[-0.8, 1.8].map((fx) => (<React.Fragment key={fx}>
          <Mesh g={G.cyl} mat={m.funnelRed} p={[fx, 5.2, 0]} s={[1.06, 2.5, 1.06]} />
          <Mesh g={G.cyl} mat={m.blackMetal} p={[fx, 6.25, 0]} s={[1.06, 0.52, 1.06]} />
        </React.Fragment>))}
        <mesh geometry={G.box} material={m.woodMid} position={[-5.8, 1.25, 2.3]} rotation={[0, 0, 0.26]} scale={[3.4, 0.14, 1.05]} castShadow />
      </group>
      {/* police van on the quay (siren lights) */}
      <group position={[-5.8, 0, 2.4]}>
        <Mesh mat={m.blackMetal} p={[0, 0.58, 0]} s={[3.0, 0.92, 1.5]} />
        <Mesh mat={m.ironDark} p={[1.28, 0.98, 0]} s={[1.15, 0.82, 1.42]} />
        {[[-1.05, -0.75], [1.05, -0.75], [-1.05, 0.75], [1.05, 0.75]].map(([wx, wz], i) => (
          <mesh key={i} geometry={G.cyl} material={m.ironDark} position={[wx, 0.3, wz]} rotation={[Math.PI / 2, 0, 0]} scale={[0.6, 0.24, 0.6]} />))}
        <mesh geometry={G.sph} material={m.sirenRed} position={[-0.3, 1.48, 0]} scale={0.2 * siren} />
        <mesh geometry={G.sph} material={m.sirenBlue} position={[0.3, 1.48, 0]} scale={0.2 * siren} />
      </group>
      {/* cargo: crates, barrels, rope coils */}
      {[[-2.9, 0, 4.0, 0.62], [-3.6, 0, 4.3, 0.5], [-1.4, 0, 4.5, 0.44]].map(([cx, cy, cz, cs], i) => (
        <Mesh key={i} mat={m.woodMid} p={[cx, cy + cs / 2, cz]} s={[cs, cs, cs]} />))}
      {[-4.7, -4.1].map((bx, i) => <Mesh key={'bar' + bx} g={G.cyl} mat={m.woodDark} p={[bx, 0.42, 3.1 + i * 0.55]} s={[0.5, 0.84, 0.5]} />)}
      <mesh geometry={G.torus} material={m.woodDark} position={[0.6, 0.08, 4.2]} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.42, 0.42]} />
      {/* distant second boat silhouette */}
      <group position={[-9.5, 0.1, -13]}>
        <Mesh mat={m.blackMetal} p={[0, 0.7, 0]} s={[7.5, 1.6, 2.4]} />
        <Mesh mat={m.blackMetal} p={[0.4, 2.0, 0]} s={[4.6, 1.2, 1.8]} />
        <Mesh g={G.cyl} mat={m.blackMetal} p={[1.2, 3.1, 0]} s={[0.7, 1.6, 0.7]} />
      </group>
      {Array.from({length: 10}, (_, i) => { const ph = ((f / 30) * 0.32 + i / 10) % 1; const fx = i % 2 === 0 ? 4.6 : 7.2;
        return <mesh key={i} geometry={G.sph} material={m.smoke} position={[fx - ph * 2.4, 6.6 + ph * 3.8, -2.8 + Math.sin(ph * 5 + i) * 0.35]} scale={(0.6 + ph * 2.1) * 0.76} />; })}
    </group>
  );
};

// ============================================================ 7. KANTOR POISSON
export const KantorPoissonSet: React.FC<{m: EiffelMats; f: number}> = ({m, f}) => {
  const t = f / 30;
  return (
    <group>
      <Mesh mat={m.woodFloor} p={[0, -0.12, 3]} s={[11, 0.24, 20]} rec />
      <Mesh mat={m.carpet} p={[0, 0.015, 0.2]} s={[5.6, 0.03, 4.4]} rec />
      <Mesh mat={m.darkWall} p={[0, 2.4, -4.4]} s={[11, 4.8, 0.24]} />
      <Mesh mat={m.darkWall} p={[-5.4, 2.4, 0]} s={[0.24, 4.8, 10]} />
      <Mesh mat={m.trainBlue} p={[-2.8, 2.4, -4.25]} s={[2.2, 2.8, 0.14]} />
      {[1.2, 1.46, 1.72, 1.98, 2.24, 2.5, 2.76, 3.02, 3.28, 3.54].map((by) => <Mesh key={by} mat={m.woodDark} p={[-2.8, by, -4.22]} s={[2.1, 0.05, 0.18]} />)}
      <Mesh mat={m.woodDark} p={[3.2, 1.5, -3.95]} s={[2.2, 3.0, 0.55]} />
      <Mesh mat={m.woodDark} p={[0, 0.42, 0]} s={[3.0, 0.84, 1.45]} />
      <VelvetChair m={m} p={[0, 0, -1.15]} ry={Math.PI} />
      <Mesh g={G.cyl} mat={m.gold} p={[-1.15, 1.07, -0.35]} s={[0.26, 0.46, 0.26]} />
      <Mesh g={G.cyl} mat={m.lampGreen} p={[-1.15, 1.34, -0.35]} s={[0.36, 0.16, 0.36]} />
      <Top mat={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.forgedLetter})} p={[-0.1, 0.848, 0.12]} s={[0.62, 0.78]} />
      {/* 1925 candlestick telephone, untouched */}
      <group position={[0.88, 0.84, 0.08]}>
        <Mesh g={G.cyl} mat={m.blackMetal} p={[0, 0.02, 0]} s={[0.24, 0.04, 0.24]} />
        <Mesh g={G.cyl} mat={m.blackMetal} p={[0, 0.18, 0]} s={[0.08, 0.28, 0.08]} />
        <Mesh g={G.cyl} mat={m.gold} p={[0, 0.3, 0.06]} r={[Math.PI / 2, 0, 0]} s={[0.12, 0.08, 0.12]} />
        <Mesh mat={m.blackMetal} p={[0, 0.26, 0]} s={[0.24, 0.04, 0.05]} />
      </group>
      <CeilingFan m={m} p={[0, 4.1, -0.5]} f={f} speed={1.2} />
      {/* night window + curtains */}
      <mesh geometry={G.plane} material={new THREE.MeshBasicMaterial({color: new THREE.Color('#16233f')})} position={[-2.9, 2.45, -4.27]} scale={[2.0, 2.6, 1]} />
      <mesh geometry={G.sph} material={m.warmGlow} position={[-3.35, 3.2, -4.24]} scale={0.16} />
      <Mesh mat={m.woodDark} p={[-2.9, 3.78, -4.3]} s={[2.3, 0.14, 0.16]} />
      <Mesh mat={m.woodDark} p={[-2.9, 1.12, -4.3]} s={[2.3, 0.16, 0.22]} />
      {[-0.95, 0.95].map((bx) => <Mesh key={bx} mat={m.woodDark} p={[-2.9 + bx, 2.45, -4.3]} s={[0.1, 2.7, 0.12]} />)}
      <Mesh mat={m.woodDark} p={[-2.9, 2.45, -4.3]} s={[0.06, 2.6, 0.1]} />
      <mesh geometry={G.box} material={m.curtainGold} position={[-4.08, 2.45, -4.2]} scale={[0.42, 2.9, 0.14]} castShadow />
      <mesh geometry={G.box} material={m.curtainGold} position={[-1.72, 2.45, -4.2]} scale={[0.42, 2.9, 0.14]} castShadow />
      {/* bookshelf on the left wall + framed portrait */}
      <Mesh mat={m.woodDark} p={[-5.2, 1.45, 0.9]} s={[0.5, 2.9, 3.2]} />
      {[0.55, 1.05, 1.55, 2.05, 2.55].map((by) => <Mesh key={by} mat={m.woodMid} p={[-5.18, by, 0.9]} s={[0.46, 0.05, 2.9]} />)}
      {Array.from({length: 22}, (_, i) => <Mesh key={i} mat={i % 3 === 0 ? m.inkRed : i % 3 === 1 ? m.trainBlue : m.woodMid} p={[-5.16, 0.78 + Math.floor(i / 11) * 1.0, -0.15 + (i % 11) * 0.24]} s={[0.28, 0.36, 0.14]} />)}
      <Mesh mat={m.gold} p={[2.4, 3.0, -4.26]} s={[0.9, 1.1, 0.06]} />
      <mesh geometry={G.plane} material={new THREE.MeshToonMaterial({gradientMap: ramp, map: m.tex.painting})} position={[2.4, 3.0, -4.22]} scale={[0.76, 0.96, 1]} />
      <Top mat={m.creamWall} p={[0, 0.035, 0.2]} s={[4.4, 3.4]} />
      <Top mat={m.velvetRed} p={[0, 0.037, 0.2]} s={[4.1, 3.1]} />
      {Array.from({length: 16}, (_, i) => { const bx = -1.4 + (i % 4) * 0.45, by = 1.0 + Math.floor(i / 4) * 0.32, bz = -0.4 + ((i * 7) % 5) * 0.24;
        const yy = by + Math.sin(t * 0.3 + i) * 0.12, xx = bx + Math.sin(t * 0.2 + i * 1.3) * 0.08;
        return <mesh key={i} geometry={G.sph} material={m.dust} position={[xx, yy, bz]} scale={0.036 * (0.5 + 0.5 * Math.abs(Math.sin(t + i)))} />; })}
    </group>
  );
};

// ============================================================ BONUS: AIRPORT TARMAC
export const AirportTarmacSet: React.FC<{m: EiffelMats; f: number}> = ({m}) => (
  <group>
    <Mesh mat={m.ironDark} p={[0, -0.12, 0]} s={[26, 0.24, 30]} rec />
    <Mesh mat={m.stone} p={[-9.5, 0.4, -12]} s={[7, 1.0, 6]} />
    <Mesh mat={m.ironDark} p={[0, 3.5, -14]} s={[30, 7, 0.4]} />
    <Mesh mat={m.darkWall} p={[14, 1.6, -6]} s={[6, 3.2, 8]} />
    <Mesh mat={m.trainBlue} p={[10, 0.8, 4]} s={[5.6, 1.6, 2.2]} />
    {[-3.4, 3.4].map((x) => <Mesh key={x} g={G.cyl} mat={m.warmGlow} p={[x, 6.2, -13.6]} s={[0.5, 0.5, 0.5]} />)}
    {[[-6, 3], [6, 3], [-6, -3], [6, -3]].map(([x, z], i) => <Mesh key={i} g={G.taper} mat={m.ironDark} p={[x, 3, z]} s={[0.24, 6, 0.24]} />)}
    {[[-6, 4], [6, 4], [-6, -4], [6, -4]].map(([x, z], i) => <mesh key={i} geometry={G.sph} material={m.warmGlow} position={[x, 6, z]} scale={0.6} />)}
  </group>
);
