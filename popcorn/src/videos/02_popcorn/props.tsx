// Custom 1930s Cinema & Popcorn props in the exact toon + ink + procedural-canvas style of the kit.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const tex = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

// ---------- procedural canvas textures ----------
const marqueeTex = () => {
  const c = cv(1024, 256), g = c.getContext('2d')!;
  g.fillStyle = '#fbf0cf';
  g.fillRect(0, 0, 1024, 256);
  g.lineWidth = 18;
  g.strokeStyle = '#b2391f';
  g.strokeRect(9, 9, 1006, 238);
  g.lineWidth = 6;
  g.strokeStyle = INK;
  g.strokeRect(24, 24, 976, 208);
  g.fillStyle = '#241726';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 108px ${FONT}`;
  g.fillText('RIALTO CINEMA', 512, 108);
  g.fillStyle = '#b2391f';
  g.font = `900 48px ${FONT}`;
  g.fillText('GRAND OPERA HOUSE  ·  50¢', 512, 192);
  return tex(c);
};

const noPopcornTex = () => {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0';
  g.fillRect(0, 0, 512, 640);
  g.lineWidth = 18;
  g.strokeStyle = '#b2391f';
  g.strokeRect(12, 12, 488, 616);
  g.lineWidth = 6;
  g.strokeStyle = INK;
  g.strokeRect(28, 28, 456, 584);
  // striped popcorn bag icon in center
  g.fillStyle = '#f2e3c0';
  g.fillRect(196, 175, 120, 145);
  g.fillStyle = '#c8432a';
  for (let i = 0; i < 4; i++) g.fillRect(204 + i * 30, 175, 14, 145);
  g.lineWidth = 6;
  g.strokeStyle = INK;
  g.strokeRect(196, 175, 120, 145);
  // popcorn puffs
  for (const [x, y, r] of [[215, 165, 22], [248, 152, 26], [282, 162, 24], [256, 172, 22], [230, 176, 20]]) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = '#f6d468';
    g.fill();
    g.stroke();
  }
  // big red prohibition circle + slash
  g.beginPath();
  g.arc(256, 235, 132, 0, Math.PI * 2);
  g.lineWidth = 26;
  g.strokeStyle = '#c82820';
  g.stroke();
  g.beginPath();
  g.moveTo(164, 143);
  g.lineTo(348, 327);
  g.stroke();
  // text
  g.fillStyle = '#b2391f';
  g.textAlign = 'center';
  g.font = `900 64px ${FONT}`;
  g.fillText('DILARANG', 256, 452);
  g.fillStyle = INK;
  g.font = `900 72px ${FONT}`;
  g.fillText('POPCORN!', 256, 534);
  return tex(c);
};

const signTex = (line1: string, line2: string, bg: string, fg: string, border: string) => {
  const c = cv(512, 320), g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 320);
  g.lineWidth = 16;
  g.strokeStyle = border;
  g.strokeRect(10, 10, 492, 300);
  g.lineWidth = 5;
  g.strokeStyle = INK;
  g.strokeRect(24, 24, 464, 272);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let fs = 88;
  g.font = `900 ${fs}px ${FONT}`;
  while (g.measureText(line1).width > 430 && fs > 30) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(line1, 256, line2 ? 122 : 164);
  if (line2) {
    let fs2 = 54;
    g.font = `900 ${fs2}px ${FONT}`;
    while (g.measureText(line2).width > 430 && fs2 > 24) { fs2 -= 3; g.font = `900 ${fs2}px ${FONT}`; }
    g.fillStyle = border === bg ? fg : border;
    g.fillText(line2, 256, 224);
  }
  return tex(c);
};

const stripedBagTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#d03a28';
  for (let i = 0; i < 8; i += 2) g.fillRect(i * 32, 0, 32, 256);
  g.fillStyle = '#fbf3e0';
  g.fillRect(28, 76, 200, 96);
  g.lineWidth = 6;
  g.strokeStyle = INK;
  g.strokeRect(28, 76, 200, 96);
  g.fillStyle = '#b2391f';
  g.font = `900 36px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('POPCORN', 128, 114);
  g.fillStyle = INK;
  g.font = `900 28px ${FONT}`;
  g.fillText('5¢', 128, 150);
  return tex(c);
};

const awningStripeTex = () => {
  const c = cv(512, 256), g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 === 0 ? '#c83424' : '#fbf3e0';
    g.fillRect(i * 64, 0, 64, 256);
  }
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.fillRect(0, 220, 512, 36);
  return tex(c);
};

const crashPaperTex = () => {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0';
  g.fillRect(0, 0, 512, 640);
  g.lineWidth = 10;
  g.strokeStyle = INK;
  g.strokeRect(8, 8, 496, 624);
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.font = `900 32px ${FONT}`;
  g.fillText('THE DAILY CHRONICLE', 256, 62);
  g.fillRect(24, 82, 464, 6);
  g.fillStyle = '#b2391f';
  g.font = `900 80px ${FONT}`;
  g.fillText('KRISIS', 256, 178);
  g.fillText('EKONOMI!', 256, 266);
  g.fillStyle = INK;
  g.font = `900 32px ${FONT}`;
  g.fillText('BIOSKOP SEPI PENONTON', 256, 344);
  // red downward chart line
  g.fillStyle = '#e4dac0';
  g.fillRect(48, 384, 416, 196);
  g.strokeStyle = INK;
  g.lineWidth = 4;
  g.strokeRect(48, 384, 416, 196);
  g.beginPath();
  g.moveTo(72, 420);
  g.lineTo(155, 445);
  g.lineTo(220, 428);
  g.lineTo(295, 510);
  g.lineTo(355, 495);
  g.lineTo(438, 560);
  g.lineWidth = 14;
  g.strokeStyle = '#c82820';
  g.stroke();
  return tex(c);
};

const goldCoinTex = () => {
  const c = cv(128, 128), g = c.getContext('2d')!;
  g.beginPath();
  g.arc(64, 64, 56, 0, Math.PI * 2);
  g.fillStyle = '#f2c23a';
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = INK;
  g.stroke();
  g.beginPath();
  g.arc(64, 64, 42, 0, Math.PI * 2);
  g.lineWidth = 4;
  g.strokeStyle = '#b88218';
  g.stroke();
  g.fillStyle = '#7a4f0a';
  g.font = `900 56px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('$', 64, 68);
  return tex(c);
};

// ---------- shared geometries ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 12, 9);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);

function usePopMats() {
  return useMemo(() => {
    const signCache = new Map<string, THREE.Material>();
    return {
      red: lookToon({color: '#b82a24'}),
      velvet: lookToon({color: '#8e1c24'}),
      velvetBright: lookToon({color: '#a8222c'}),
      gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
      brass: lookToon({color: '#cfa042', emissive: '#2a1a05'}),
      cream: lookToon({color: '#f8efda'}),
      wood: lookToon({color: '#6e3b22'}),
      dark: lookToon({color: '#2a222c'}),
      purple: lookToon({color: '#4e2a4e'}),
      popcorn: lookToon({color: '#f6d86c', emissive: '#382605'}),
      popcornLight: lookToon({color: '#fff2b8', emissive: '#322608'}),
      glass: new THREE.MeshBasicMaterial({color: '#fff6dc', transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.85)}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.28, depthWrite: false}),
      marquee: new THREE.MeshToonMaterial({gradientMap: ramp, map: marqueeTex()}),
      noPopcorn: new THREE.MeshToonMaterial({gradientMap: ramp, map: noPopcornTex(), side: THREE.DoubleSide}),
      bag: new THREE.MeshToonMaterial({gradientMap: ramp, map: stripedBagTex()}),
      awning: new THREE.MeshToonMaterial({gradientMap: ramp, map: awningStripeTex(), side: THREE.DoubleSide}),
      crashPaper: new THREE.MeshToonMaterial({gradientMap: ramp, map: crashPaperTex(), side: THREE.DoubleSide}),
      coin: new THREE.MeshBasicMaterial({map: goldCoinTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide}),
      cartSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: signTex('POPCORN', 'FRESH · 5¢', '#b82a24', '#fbf3e0', '#f2c23a')}),
      signFor: (l1: string, l2: string, bg: string, fg: string, bd: string) => {
        const k = `${l1}|${l2}|${bg}|${fg}|${bd}`;
        if (!signCache.has(k)) signCache.set(k, new THREE.MeshToonMaterial({gradientMap: ramp, map: signTex(l1, l2, bg, fg, bd), side: THREE.DoubleSide}));
        return signCache.get(k)!;
      },
    };
  }, []);
}
export type PopMats = ReturnType<typeof usePopMats>;
export {usePopMats};

// ---------- 1. RIALTO Grand Cinema Dressing (marquee, red carpet, velvet ropes) ----------
export const RialtoDressing: React.FC<{
  m: PopMats;
  carpet?: boolean;
  ropes?: boolean;
  velvetChair?: boolean;
  noPopcornSign?: boolean;
  dimMarquee?: boolean;
}> = ({m, carpet = true, ropes = true, velvetChair = false, noPopcornSign = false, dimMarquee = false}) => {
  const cx = -28.2; // center of RIALTO (-31..-25.4)
  return (
    <group>
      {/* Grand Art Deco Marquee projecting over sidewalk */}
      <group position={[cx, 3.25, 4.95]}>
        <mesh geometry={box} material={m.purple} scale={[5.3, 0.78, 1.55]} castShadow receiveShadow />
        <mesh geometry={box} material={m.gold} position={[0, 0.42, 0]} scale={[5.45, 0.08, 1.65]} castShadow />
        <mesh geometry={box} material={m.gold} position={[0, -0.42, 0]} scale={[5.45, 0.08, 1.65]} castShadow />
        <mesh geometry={plane} material={m.marquee} position={[0, 0, 0.785]} scale={[4.95, 0.66, 1]} />
        {/* Marquee bulbs */}
        {!dimMarquee && Array.from({length: 13}, (_, i) => {
          const x = -2.4 + i * 0.4;
          return (
            <React.Fragment key={i}>
              <mesh geometry={sph} material={m.bulb} position={[x, 0.38, 0.82]} scale={0.045} />
              <mesh geometry={sph} material={m.bulb} position={[x, -0.38, 0.82]} scale={0.045} />
            </React.Fragment>
          );
        })}
        {/* Side support rods */}
        {[-2.3, 2.3].map((x) => (
          <mesh key={x} geometry={cyl} material={m.dark} position={[x, 0.75, -0.1]} rotation={[0.6, 0, 0]} scale={[0.025, 1.4, 0.025]} />
        ))}
      </group>

      {/* Plush Red Carpet Runner with Gold Trim */}
      {carpet && (
        <group position={[cx, 0.014, 5.65]}>
          <mesh geometry={box} material={m.gold} scale={[1.95, 0.015, 2.85]} receiveShadow />
          <mesh geometry={box} material={m.velvet} position={[0, 0.006, 0]} scale={[1.68, 0.016, 2.82]} receiveShadow />
          {/* Brass Stanchions + Velvet Ropes flanking the carpet */}
          {ropes && [-1.32, 1.32].map((sx) => (
            <group key={sx}>
              {[-1.1, 0.0, 1.1].map((sz, j) => (
                <group key={j} position={[sx, 0, sz]}>
                  <mesh geometry={cyl} material={m.gold} position={[0, 0.03, 0]} scale={[0.12, 0.06, 0.12]} castShadow />
                  <mesh geometry={cyl} material={m.gold} position={[0, 0.46, 0]} scale={[0.026, 0.86, 0.026]} castShadow />
                  <mesh geometry={sph} material={m.gold} position={[0, 0.91, 0]} scale={0.055} />
                </group>
              ))}
              {/* Draped ropes */}
              {[-0.55, 0.55].map((sz, j) => (
                <mesh key={'r' + j} geometry={cyl} material={m.velvetBright} position={[sx, 0.78, sz]} rotation={[Math.PI / 2, 0, 0]} scale={[0.028, 1.08, 0.028]} />
              ))}
            </group>
          ))}
        </group>
      )}

      {/* Plush Velvet Opera Chair showcase next to entrance (for [carpet] beat) */}
      {velvetChair && (
        <group position={[cx - 1.75, 0, 5.15]} rotation={[0, 0.35, 0]}>
          <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.48} />
          <mesh geometry={box} material={m.gold} position={[0, 0.24, 0]} scale={[0.68, 0.44, 0.62]} castShadow />
          <mesh geometry={box} material={m.velvetBright} position={[0, 0.46, 0.02]} scale={[0.62, 0.16, 0.58]} castShadow />
          <mesh geometry={box} material={m.velvetBright} position={[0, 0.88, -0.24]} scale={[0.64, 0.76, 0.16]} castShadow />
          <mesh geometry={box} material={m.gold} position={[0, 1.28, -0.24]} scale={[0.68, 0.07, 0.19]} castShadow />
          {[-0.34, 0.34].map((x) => (
            <mesh key={x} geometry={box} material={m.velvet} position={[x, 0.62, 0]} scale={[0.1, 0.34, 0.62]} castShadow />
          ))}
        </group>
      )}

      {/* Prominent "DILARANG POPCORN!" Easel Sign right beside the entrance */}
      {noPopcornSign && (
        <group position={[cx + 1.55, 0, 5.35]} rotation={[0, -0.25, 0]}>
          <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.42} />
          {/* Easel frame */}
          <mesh geometry={box} material={m.wood} position={[-0.28, 0.65, 0]} rotation={[0, 0, -0.06]} scale={[0.05, 1.32, 0.05]} castShadow />
          <mesh geometry={box} material={m.wood} position={[0.28, 0.65, 0]} rotation={[0, 0, 0.06]} scale={[0.05, 1.32, 0.05]} castShadow />
          <mesh geometry={box} material={m.wood} position={[0, 0.62, -0.24]} rotation={[0.32, 0, 0]} scale={[0.05, 1.3, 0.05]} castShadow />
          {/* Sign panel */}
          <mesh geometry={box} material={m.gold} position={[0, 0.96, 0.02]} rotation={[-0.08, 0, 0]} scale={[0.76, 0.94, 0.05]} castShadow />
          <mesh geometry={plane} material={m.noPopcorn} position={[0, 0.96, 0.05]} rotation={[-0.08, 0, 0]} scale={[0.7, 0.88, 1]} />
        </group>
      )}
    </group>
  );
};

// ---------- 2. Hero 1930s Vintage Popcorn Cart / Stand ----------
const PUFFS: [number, number, number, number][] = [
  [-0.22, 0.08, 0.1, 0.09], [-0.08, 0.14, 0.12, 0.1], [0.09, 0.13, 0.11, 0.095], [0.23, 0.07, 0.09, 0.085],
  [-0.18, 0.1, -0.1, 0.095], [0.0, 0.21, 0.0, 0.11], [0.16, 0.11, -0.09, 0.09],
  [-0.1, 0.18, -0.05, 0.09], [0.1, 0.18, 0.04, 0.095], [0.0, 0.12, 0.15, 0.09],
  [-0.24, 0.06, -0.02, 0.08], [0.24, 0.06, -0.02, 0.08], [0.0, 0.15, -0.14, 0.09],
];

export const PopcornCart: React.FC<{m: PopMats; p: V3; ry?: number; sc?: number; f?: number}> = ({m, p, ry = 0, sc = 1, f = 0}) => {
  if (sc <= 0.01) return null;
  const popY = Math.abs(Math.sin(f * 0.35)) * 0.12;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.75, 0.5, 1]} />
      {/* Lower red wagon cabinet */}
      <mesh geometry={box} material={m.red} position={[0, 0.56, 0]} scale={[0.92, 0.62, 0.58]} castShadow receiveShadow />
      {/* Gold trim moldings */}
      <mesh geometry={box} material={m.gold} position={[0, 0.88, 0]} scale={[0.98, 0.05, 0.64]} castShadow />
      <mesh geometry={box} material={m.gold} position={[0, 0.26, 0]} scale={[0.96, 0.04, 0.62]} />
      {/* Front & back POPCORN 5¢ sign */}
      <mesh geometry={plane} material={m.cartSign} position={[0, 0.59, 0.295]} scale={[0.78, 0.44, 1]} />
      <mesh geometry={plane} material={m.cartSign} position={[0, 0.59, -0.295]} rotation={[0, Math.PI, 0]} scale={[0.78, 0.44, 1]} />
      {/* Spoked wheels mounted on the sides so front sign stays 100% readable */}
      {[-0.48, 0.48].map((x) => (
        <group key={x} position={[x, 0.28, 0]}>
          <mesh geometry={cyl} material={m.dark} rotation={[0, 0, Math.PI / 2]} scale={[0.27, 0.05, 0.27]} castShadow />
          <mesh geometry={cyl} material={m.gold} rotation={[0, 0, Math.PI / 2]} scale={[0.2, 0.055, 0.2]} />
          <mesh geometry={cyl} material={m.red} rotation={[0, 0, Math.PI / 2]} scale={[0.065, 0.07, 0.065]} />
        </group>
      ))}
      {[-0.22, 0.22].map((z) => (
        <mesh key={'leg' + z} geometry={cyl} material={m.dark} position={[0.36, 0.13, z]} scale={[0.025, 0.26, 0.025]} castShadow />
      ))}
      {/* Push handle */}
      <mesh geometry={cyl} material={m.brass} position={[0.56, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.022, 0.52, 0.022]} />
      {[-0.24, 0.24].map((z) => (
        <mesh key={'h' + z} geometry={cyl} material={m.brass} position={[0.5, 0.88, z]} rotation={[0, 0, Math.PI / 2]} scale={[0.018, 0.14, 0.018]} />
      ))}
      {/* Glass popper box */}
      {[[-0.42, -0.25], [0.42, -0.25], [-0.42, 0.25], [0.42, 0.25]].map(([x, z], i) => (
        <mesh key={'p' + i} geometry={box} material={m.brass} position={[x, 1.24, z]} scale={[0.04, 0.72, 0.04]} castShadow />
      ))}
      <mesh geometry={box} material={m.glass} position={[0, 1.24, 0]} scale={[0.82, 0.68, 0.48]} />
      {/* Golden popcorn mound inside the glass box */}
      <group position={[0, 0.92, 0]}>
        {PUFFS.map(([x, y, z, r], i) => (
          <mesh key={i} geometry={sph} material={i % 2 === 0 ? m.popcorn : m.popcornLight} position={[x, y, z]} scale={r} castShadow />
        ))}
        {/* Animated popping kernel */}
        <mesh geometry={sph} material={m.popcornLight} position={[0.04, 0.28 + popY, 0.03]} scale={0.055} />
        <mesh geometry={sph} material={m.popcorn} position={[-0.09, 0.24 + (0.12 - popY), -0.02]} scale={0.05} />
      </group>
      {/* Hanging brass kettle inside */}
      <mesh geometry={cyl} material={m.brass} position={[0, 1.38, 0]} scale={[0.14, 0.14, 0.14]} />
      <mesh geometry={sph} material={m.bulb} position={[0.25, 1.5, 0]} scale={0.055} />
      {/* Striped red-and-cream canopy roof */}
      <mesh geometry={box} material={m.awning} position={[0, 1.66, 0]} scale={[1.08, 0.18, 0.72]} castShadow />
      <mesh geometry={box} material={m.gold} position={[0, 1.78, 0]} scale={[0.92, 0.06, 0.56]} castShadow />
      <mesh geometry={sph} material={m.gold} position={[0, 1.85, 0]} scale={0.065} />
      {/* Ready popcorn bags perched on side shelf */}
      <PopcornBag m={m} p={[0.32, 0.91, 0.2]} sc={0.85} />
      <PopcornBag m={m} p={[-0.32, 0.91, 0.2]} sc={0.85} />
    </group>
  );
};

// ---------- 3. Striped Popcorn Bag (Hero handheld / prop) ----------
export const PopcornBag: React.FC<{m: PopMats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={box} material={m.bag} position={[0, 0.13, 0]} scale={[0.15, 0.24, 0.11]} castShadow />
    {[[-0.04, 0.26, 0.02], [0.04, 0.27, -0.01], [0, 0.29, 0.0], [-0.03, 0.26, -0.03], [0.03, 0.25, 0.03]].map(([x, y, z], i) => (
      <mesh key={i} geometry={sph} material={i % 2 === 0 ? m.popcorn : m.popcornLight} position={[x, y, z]} scale={0.048} />
    ))}
  </group>
);

// ---------- 4. Standing Street Signboard (for Dallas 80 vs 5, TUTUP, RUGI!, etc.) ----------
export const StreetSign: React.FC<{
  m: PopMats;
  p: V3;
  l1: string;
  l2?: string;
  bg?: string;
  fg?: string;
  bd?: string;
  ry?: number;
  sc?: number;
}> = ({m, p, l1, l2 = '', bg = '#fbf3e0', fg = '#241726', bd = '#b2391f', ry = 0, sc = 1}) => {
  if (sc <= 0.01) return null;
  const mat = m.signFor(l1, l2, bg, fg, bd);
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={cyl} material={m.dark} position={[0, 0.65, 0]} scale={[0.04, 1.3, 0.04]} castShadow />
      <mesh geometry={cyl} material={m.dark} position={[0, 0.03, 0]} scale={[0.2, 0.06, 0.2]} />
      <mesh geometry={box} material={m.wood} position={[0, 1.48, 0]} scale={[1.28, 0.82, 0.07]} castShadow />
      <mesh geometry={plane} material={mat} position={[0, 1.48, 0.042]} scale={[1.2, 0.75, 1]} />
      <mesh geometry={plane} material={mat} position={[0, 1.48, -0.042]} rotation={[0, Math.PI, 0]} scale={[1.2, 0.75, 1]} />
    </group>
  );
};

// ---------- 5. Spinning Crash Newspaper ----------
export const CrashPaper: React.FC<{m: PopMats; p: V3; t: number; ry?: number}> = ({m, p, t, ry = 0}) => {
  const u = Math.min(1, Math.max(0, t));
  const s = 0.15 + 0.85 * (1 - Math.pow(1 - u, 3));
  return (
    <mesh
      geometry={plane}
      material={m.crashPaper}
      position={p}
      rotation={[0, ry + (1 - u) * 9.4, (1 - u) * 1.1]}
      scale={[0.85 * s, 1.06 * s, 1]}
    />
  );
};

// ---------- 6. Floating Gold Coins ----------
export const GoldCoins: React.FC<{m: PopMats; p: V3; n: number; t: number; cam: THREE.Vector3}> = ({m, p, n, t, cam}) => {
  const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {Array.from({length: n}, (_, j) => {
        const x = (j - (n - 1) / 2) * 0.14;
        const y = Math.sin(t * 4.5 + j * 1.1) * 0.06 + (j % 2) * 0.05;
        return <mesh key={j} geometry={plane} material={m.coin} position={[x, y, 0]} scale={0.13} />;
      })}
    </group>
  );
};
