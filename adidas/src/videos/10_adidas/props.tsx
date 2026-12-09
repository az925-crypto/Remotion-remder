// Custom props for 10_adidas: a small German shoe-town split by a river — factory, hero sneakers,
// brand boards (ADIDAS / PUMA), Olympic medal, two graves — in the exact toon + ink + procedural-canvas style.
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
const factorySignTex = (line: string, sub: string) => {
  const c = cv(1024, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f3ead4';
  g.fillRect(0, 0, 1024, 256);
  g.lineWidth = 18;
  g.strokeStyle = '#8a5a32';
  g.strokeRect(9, 9, 1006, 238);
  g.lineWidth = 6;
  g.strokeStyle = INK;
  g.strokeRect(26, 26, 972, 204);
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let fs = 118;
  g.font = `900 ${fs}px ${FONT}`;
  while (g.measureText(line).width > 900 && fs > 40) { fs -= 5; g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(line, 512, 112);
  g.fillStyle = '#8a3a1f';
  g.font = `900 46px ${FONT}`;
  g.fillText(sub, 512, 198);
  return tex(c);
};

const brandBoardTex = (brand: 'adidas' | 'puma') => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const adi = brand === 'adidas';
  g.fillStyle = adi ? '#12335a' : '#7a1020';
  g.fillRect(0, 0, 1024, 512);
  g.lineWidth = 20;
  g.strokeStyle = '#f6efe0';
  g.strokeRect(12, 12, 1000, 488);
  g.fillStyle = '#f6efe0';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 150px ${FONT}`;
  g.fillText(adi ? 'ADIDAS' : 'PUMA', 512, 250);
  // brand mark
  if (adi) {
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate(360 + i * 100, 396);
      g.beginPath();
      g.moveTo(-34, 46);
      g.lineTo(34, 46);
      g.lineTo(34 + 18, -30);
      g.lineTo(-34 + 18, -30);
      g.closePath();
      g.fillStyle = '#f6efe0';
      g.fill();
      g.restore();
    }
  } else {
    g.beginPath();
    g.moveTo(330, 452);
    g.quadraticCurveTo(520, 300, 706, 452);
    g.lineWidth = 46;
    g.strokeStyle = '#f6efe0';
    g.stroke();
  }
  return tex(c);
};

const medalTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.beginPath();
  g.arc(128, 128, 112, 0, Math.PI * 2);
  g.fillStyle = '#f2c23a';
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = INK;
  g.stroke();
  g.beginPath();
  g.arc(128, 128, 84, 0, Math.PI * 2);
  g.lineWidth = 6;
  g.strokeStyle = '#b88218';
  g.stroke();
  g.fillStyle = '#7a4f0a';
  g.font = `900 118px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1', 128, 134);
  return tex(c);
};

const graveTex = (name: string, year: string) => {
  const c = cv(256, 320), g = c.getContext('2d')!;
  g.fillStyle = '#cfc7bb';
  g.fillRect(0, 0, 256, 320);
  g.lineWidth = 8;
  g.strokeStyle = INK;
  g.strokeRect(6, 6, 244, 308);
  g.strokeStyle = '#6b655c';
  g.lineWidth = 3;
  for (let y = 40; y < 300; y += 44) { g.beginPath(); g.moveTo(10, y); g.lineTo(246, y); g.stroke(); }
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.font = `900 34px ${FONT}`;
  g.fillText('R.I.P.', 128, 92);
  g.font = `900 30px ${FONT}`;
  g.fillText(name, 128, 168);
  g.font = `600 22px ${FONT}`;
  g.fillText(year, 128, 214);
  return tex(c);
};

const checkSignTex = () => {
  const c = cv(768, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f3ead4';
  g.fillRect(0, 0, 768, 384);
  g.lineWidth = 16;
  g.strokeStyle = '#8a3a1f';
  g.strokeRect(8, 8, 752, 368);
  g.lineWidth = 5;
  g.strokeStyle = INK;
  g.strokeRect(24, 24, 720, 336);
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.font = `900 62px ${FONT}`;
  g.fillText('KOTA LEHER', 384, 150);
  g.font = `900 78px ${FONT}`;
  g.fillText('MENUNDUK', 384, 240);
  g.fillStyle = '#8a3a1f';
  g.font = `900 40px ${FONT}`;
  g.fillText('- Herzogenaurach -', 384, 320);
  return tex(c);
};

const moneyTex = () => {
  const c = cv(768, 384), g = c.getContext('2d')!;
  g.fillStyle = '#123a2a';
  g.fillRect(0, 0, 768, 384);
  g.lineWidth = 16;
  g.strokeStyle = '#f2c23a';
  g.strokeRect(8, 8, 752, 368);
  g.fillStyle = '#f6d86c';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 150px ${FONT}`;
  g.fillText('$1 MILIAR', 384, 160);
  g.fillStyle = '#f6efe0';
  g.font = `900 48px ${FONT}`;
  g.fillText('DUA MEREK OLAHRAGA', 384, 300);
  return tex(c);
};

const shoeHeroTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f3ead4';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.font = `900 40px ${FONT}`;
  g.fillText('SEPATU', 128, 120);
  g.fillText('DASSLER', 128, 168);
  g.fillStyle = '#8a3a1f';
  g.font = `900 34px ${FONT}`;
  g.fillText('1924', 128, 216);
  return tex(c);
};

const brickTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#a8443a';
  g.fillRect(0, 0, 512, 512);
  const bw = 64, bh = 30;
  for (let row = 0; row * bh < 512; row++) {
    const off = (row % 2) * (bw / 2);
    for (let x = -bw; x < 512 + bw; x += bw) {
      const shade = ((row * 7 + Math.floor((x + off) / bw) * 13) % 5) / 5;
      g.fillStyle = shade < 0.2 ? '#b44c40' : shade < 0.5 ? '#a8443a' : shade < 0.8 ? '#9c3d34' : '#b24a3e';
      g.fillRect(x + off + 2, row * bh + 2, bw - 4, bh - 4);
    }
  }
  g.strokeStyle = 'rgba(40,20,20,0.35)';
  g.lineWidth = 2;
  for (let row = 0; row * bh < 512; row++) { g.beginPath(); g.moveTo(0, row * bh); g.lineTo(512, row * bh); g.stroke(); }
  return tex(c);
};

const waterTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#2a5f86');
  grad.addColorStop(1, '#173f5c');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 22; i++) {
    const y = (i / 22) * 512 + (i % 3) * 6;
    g.beginPath();
    g.strokeStyle = i % 2 ? 'rgba(190,225,240,0.35)' : 'rgba(30,90,130,0.4)';
    g.lineWidth = i % 2 ? 3 : 5;
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 6);
    g.stroke();
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 8); return t;
};

// ---------- shared geometries ----------
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);

function useAdiMats() {
  return useMemo(() => {
    const signCache = new Map<string, THREE.Material>();
    return {
      cream: lookToon({color: '#f3ead4'}),
      wall: lookToon({color: '#b98a5e'}),
      wallBrick: new THREE.MeshToonMaterial({gradientMap: ramp, map: brickTex()}),
      wallDark: lookToon({color: '#8a5a3c'}),
      brick: lookToon({color: '#a8443a'}),
      roof: lookToon({color: '#6b3a2a'}),
      wood: lookToon({color: '#6e3b22'}),
      dark: lookToon({color: '#2a222c'}),
      metal: lookToon({color: '#8f97a0'}),
      glass: new THREE.MeshBasicMaterial({color: '#fff6dc', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide}),
      water: new THREE.MeshToonMaterial({gradientMap: ramp, map: waterTex(), color: new THREE.Color('#ffffff')}),
      stone: lookToon({color: '#b4ac9c'}),
      gold: lookToon({color: '#e5b23a', emissive: '#3a2406'}),
      brass: lookToon({color: '#cfa042', emissive: '#2a1a05'}),
      leaf: lookToon({color: '#2f7f4a'}),
      leather: lookToon({color: '#f0e3cf'}),
      leatherBlack: lookToon({color: '#2b2a33'}),
      sole: lookToon({color: '#e6ddd0'}),
      stripeWhite: lookToon({color: '#fbf7ee'}),
      stripeBlack: lookToon({color: '#1b1a20'}),
      pumaRed: lookToon({color: '#7a1020'}),
      adiBlue: lookToon({color: '#12335a'}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.85)}),
      blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false}),
      factorySign: (line: string, sub: string) => new THREE.MeshToonMaterial({gradientMap: ramp, map: factorySignTex(line, sub), side: THREE.DoubleSide}),
      board: (brand: 'adidas' | 'puma') => new THREE.MeshToonMaterial({gradientMap: ramp, map: brandBoardTex(brand), side: THREE.DoubleSide}),
      medal: new THREE.MeshBasicMaterial({map: medalTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide}),
      grave: (name: string, year: string) => new THREE.MeshToonMaterial({gradientMap: ramp, map: graveTex(name, year), side: THREE.DoubleSide}),
      checkSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: checkSignTex(), side: THREE.DoubleSide}),
      money: new THREE.MeshToonMaterial({gradientMap: ramp, map: moneyTex(), side: THREE.DoubleSide}),
      shoeTag: new THREE.MeshToonMaterial({gradientMap: ramp, map: shoeHeroTex(), side: THREE.DoubleSide}),
      signFor: (l1: string, l2: string, bg: string, fg: string, bd: string) => {
        const k = `${l1}|${l2}|${bg}|${fg}|${bd}`;
        if (!signCache.has(k)) signCache.set(k, new THREE.MeshToonMaterial({gradientMap: ramp, map: smallSignTex(l1, l2, bg, fg, bd), side: THREE.DoubleSide}));
        return signCache.get(k)!;
      },
    };
  }, []);
}
export type AdiMats = ReturnType<typeof useAdiMats>;
export {useAdiMats};

const smallSignTex = (line1: string, line2: string, bg: string, fg: string, border: string) => {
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

// ---------- 1. Dassler shoe factory (near facade, the hero set) ----------
export const Factory: React.FC<{m: AdiMats; p: V3; ry?: number; w?: number; h?: number; d?: number; sc?: number; sign?: string; sub?: string; smoke?: number; split?: boolean}> = ({
  m, p, ry = 0, w = 8.2, h = 5.4, d = 4, sc = 1, sign = 'DASSLER', sub = 'SCHUHFABRIK · 1924', smoke = 0, split = false,
}) => {
  const chimY = h + 0.9;
  const nWin = Math.max(3, Math.round(w / 1.6));
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      {/* red-brick wall body */}
      <mesh geometry={box} material={m.wallBrick} position={[0, h / 2, 0]} scale={[w, h, d]} castShadow receiveShadow />
      {/* stone base + cornice */}
      <mesh geometry={box} material={m.stone} position={[0, 0.35, d / 2 + 0.02]} scale={[w + 0.06, 0.7, 0.1]} />
      <mesh geometry={box} material={m.stone} position={[0, h - 0.25, d / 2 + 0.02]} scale={[w + 0.1, 0.34, 0.14]} castShadow />
      {/* corner pilasters */}
      {[-1, 1].map((s) => (
        <mesh key={s} geometry={box} material={m.wallDark} position={[s * (w / 2 - 0.2), h / 2, d / 2 + 0.05]} scale={[0.4, h, 0.12]} castShadow />
      ))}
      {/* big roll door + sign plaque over it */}
      <mesh geometry={box} material={m.wood} position={[0, 0.95, d / 2 + 0.04]} scale={[2.0, 1.7, 0.08]} />
      <mesh geometry={box} material={m.dark} position={[0, 1.86, d / 2 + 0.06]} scale={[2.3, 0.2, 0.06]} />
      {/* upper floor windows */}
      {Array.from({length: nWin}, (_, i) => {
        const x = -w / 2 + (i + 0.5) * (w / nWin);
        return (
          <React.Fragment key={i}>
            <mesh geometry={box} material={m.dark} position={[x, h * 0.56, d / 2 + 0.03]} scale={[0.72, 1.0, 0.06]} />
            <mesh geometry={m.glass ? box : box} material={m.glass} position={[x, h * 0.56, d / 2 + 0.07]} scale={[0.58, 0.86, 0.04]} />
          </React.Fragment>
        );
      })}
      {/* factory name board */}
      <mesh geometry={box} material={m.cream} position={[0, h * 0.78, d / 2 + 0.06]} scale={[w * 0.62 + 0.3, 0.9, 0.08]} />
      <mesh geometry={plane} material={m.factorySign(sign, sub)} position={[0, h * 0.78, d / 2 + 0.11]} scale={[w * 0.6, 0.72, 1]} />
      {/* gable roof */}
      <mesh geometry={box} material={m.roof} position={[0, h + 0.16, 0]} scale={[w + 0.4, 0.34, d + 0.4]} castShadow />
      {/* chimney + smoke puffs */}
      <mesh geometry={cyl} material={m.brick} position={[w * 0.32, chimY, -d * 0.2]} scale={[0.28, 1.8, 0.28]} castShadow />
      {smoke > 0 && Array.from({length: 3}, (_, i) => (
        <mesh key={'s' + i} geometry={sph} material={m.blob} position={[w * 0.32 + Math.sin(i * 1.7) * 0.12, chimY + 1.1 + i * 0.42, -d * 0.2]} scale={0.28 + i * 0.12 + smoke * 0.1} />
      ))}
      {/* split crack down the middle (jagged, off the window band) */}
      {split && Array.from({length: 4}, (_, i) => (
        <mesh key={'ck' + i} geometry={box} material={m.dark} position={[0.08 + (i % 2 ? 0.12 : -0.1), 0.6 + i * 1.15, d / 2 + 0.09]} rotation={[0, 0, i % 2 ? 0.16 : -0.13]} scale={[0.09, 1.3, 0.05]} />
      ))}
    </group>
  );
};

// ---------- 2. River ribbon + stone bridge (splits the town north/south) ----------
export const River: React.FC<{m: AdiMats; p: V3; w?: number; bridge?: boolean}> = ({m, p, w = 3.2, bridge = true}) => {
  const len = 16;
  return (
    <group position={p}>
      {/* banks */}
      <mesh geometry={box} material={m.stone} position={[-w / 2 - 0.35, 0.08, 0]} scale={[0.7, 0.16, len]} receiveShadow />
      <mesh geometry={box} material={m.stone} position={[w / 2 + 0.35, 0.08, 0]} scale={[0.7, 0.16, len]} receiveShadow />
      {/* water */}
      <mesh geometry={plane} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} scale={[w, len, 1]} />
      {/* bridge */}
      {bridge && (
        <group position={[0, 0, 0]}>
          <mesh geometry={box} material={m.stone} position={[0, 0.32, 0]} scale={[w + 1.4, 0.24, 1.8]} castShadow />
          <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, Math.PI / 2]} scale={[0.5, w + 1.4, 0.5]} position={[0, -0.05, 0]} />
          {[-1, 1].map((s) => (
            <mesh key={s} geometry={box} material={m.stone} position={[s * (w / 2 + 0.6), 0.58, 0]} scale={[0.12, 0.36, 1.8]} />
          ))}
        </group>
      )}
    </group>
  );
};

// ---------- 3. Hero toon sneaker (adidas 3-stripes / puma formstrip) ----------
export const Shoe: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma' | 'plain'; t?: number}> = ({
  m, p, ry = 0, sc = 1, brand = 'plain', t = 0,
}) => {
  const body = brand === 'adidas' ? m.adiBlue : brand === 'puma' ? m.pumaRed : m.leather;
  const lace = brand === 'plain' ? m.stripeBlack : m.cream;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.66, 0.34, 1]} />
      {/* dark rubber outsole + bright white midsole (strong 2-tone so it never reads as a pillow) */}
      <mesh geometry={box} material={m.dark} position={[0, 0.045, 0]} scale={[1.3, 0.09, 0.54]} castShadow receiveShadow />
      <mesh geometry={box} material={m.stripeWhite} position={[0, 0.13, 0]} scale={[1.24, 0.13, 0.5]} castShadow />
      <mesh geometry={sph} material={m.stripeWhite} position={[0.55, 0.13, 0]} scale={[0.2, 0.1, 0.25]} />
      {/* dark seam where upper meets sole */}
      <mesh geometry={box} material={m.dark} position={[0, 0.2, 0]} scale={[1.18, 0.03, 0.46]} />
      {/* tall rounded upper */}
      <mesh geometry={sph} material={body} position={[0.0, 0.37, 0]} scale={[0.62, 0.42, 0.27]} castShadow />
      {/* pointed toe */}
      <mesh geometry={sph} material={body} position={[0.52, 0.31, 0]} scale={[0.3, 0.23, 0.25]} castShadow />
      {/* tall heel counter */}
      <mesh geometry={box} material={body} position={[-0.46, 0.42, 0]} scale={[0.34, 0.5, 0.46]} castShadow />
      <mesh geometry={sph} material={body} position={[-0.5, 0.52, 0]} scale={[0.18, 0.26, 0.22]} />
      {/* dark ankle opening */}
      <mesh geometry={sph} material={m.dark} position={[-0.33, 0.68, 0]} scale={[0.18, 0.07, 0.21]} />
      {/* tongue + laces (dark on the plain shoe, cream on the coloured ones) */}
      <mesh geometry={box} material={lace} position={[0.0, 0.63, 0]} rotation={[0, 0, -0.5]} scale={[0.2, 0.28, 0.28]} castShadow />
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} geometry={box} material={lace} position={[-0.08 + i * 0.15, 0.6 - i * 0.02, 0]} rotation={[0, 0, -0.4]} scale={[0.05, 0.045, 0.34]} />
      ))}
      {/* dark eyelets */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={'e' + i} geometry={sph} material={m.dark} position={[-0.1 + i * 0.16, 0.6 - i * 0.02, 0.15]} scale={0.03} />
      ))}
      {/* brand mark on the visible side */}
      {brand === 'adidas' && [0, 1, 2].map((i) => (
        <mesh key={'s' + i} geometry={box} material={m.stripeWhite} position={[-0.05 + i * 0.16, 0.38, 0.265]} rotation={[0, 0, -0.6]} scale={[0.06, 0.34, 0.02]} />
      ))}
      {brand === 'puma' && (
        <mesh geometry={box} material={m.stripeWhite} position={[0.1, 0.38, 0.265]} rotation={[0, 0, -1.0]} scale={[0.06, 0.5, 0.02]} />
      )}
      {/* sparkle when it is the hero */}
      {brand !== 'plain' && <mesh geometry={sph} material={m.bulb} position={[-0.42, 0.84 + Math.sin(t * 3) * 0.03, 0.05]} scale={0.05} />}
    </group>
  );
};

// ---------- 4. Brand billboard (ADIDAS / PUMA) ----------
export const BrandBoard: React.FC<{m: AdiMats; p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma'}> = ({m, p, ry = 0, sc = 1, brand = 'adidas'}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    {[-0.9, 0.9].map((x) => (
      <mesh key={x} geometry={cyl} material={m.dark} position={[x, 0.9, 0]} scale={[0.06, 1.8, 0.06]} castShadow />
    ))}
    <mesh geometry={box} material={m.dark} position={[0, 2.05, 0]} scale={[2.5, 1.35, 0.12]} castShadow />
    <mesh geometry={plane} material={m.board(brand)} position={[0, 2.05, 0.075]} scale={[2.36, 1.22, 1]} />
    <mesh geometry={plane} material={m.board(brand)} position={[0, 2.05, -0.075]} rotation={[0, Math.PI, 0]} scale={[2.36, 1.22, 1]} />
  </group>
);

// ---------- 5. Olympic gold medal + rings ----------
export const Medal: React.FC<{m: AdiMats; p: V3; k?: number; ry?: number}> = ({m, p, k = 1, ry = 0}) => {
  const u = Math.min(1, Math.max(0, k));
  return (
    <group position={p} rotation={[0, ry, 0]} scale={0.5 + u * 0.5}>
      {/* medal body with ribbon */}
      <mesh geometry={box} material={m.cream} position={[-0.05, 0.55, 0]} scale={[0.06, 0.5, 0.02]} />
      <mesh geometry={plane} material={m.medal} position={[0, 0.16, 0]} scale={[0.5, 0.5, 1]} />
      {/* three rings behind */}
      {[-0.32, 0, 0.32].map((x, i) => (
        <mesh key={i} geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} position={[x, 0.72, -0.06]} scale={[0.13, 0.04, 0.13]} />
      ))}
    </group>
  );
};

// ---------- 6. Gravestone ----------
export const Grave: React.FC<{m: AdiMats; p: V3; who: string; year?: string; ry?: number; sc?: number}> = ({m, p, who, year = '19XX', ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.5, 0.34, 1]} />
    <mesh geometry={box} material={m.stone} position={[0, 0.52, 0]} scale={[0.66, 1.04, 0.16]} castShadow receiveShadow />
    <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.04, 0]} scale={[0.33, 0.16, 0.33]} />
    <mesh geometry={plane} material={m.grave(who, year)} position={[0, 0.54, 0.085]} scale={[0.56, 0.72, 1]} />
  </group>
);

// ---------- 7. Standing street signboard (reused small signs) ----------
export const StreetSign: React.FC<{m: AdiMats; p: V3; l1: string; l2?: string; bg?: string; fg?: string; bd?: string; ry?: number; sc?: number}> = ({
  m, p, l1, l2 = '', bg = '#f3ead4', fg = '#241726', bd = '#8a3a1f', ry = 0, sc = 1,
}) => {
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

// ---------- 8. Wall board (Kota Leher Menunduk / $1 Miliar) ----------
export const BoardLow: React.FC<{m: AdiMats; p: V3; kind: 'check' | 'money'; ry?: number; sc?: number}> = ({m, p, kind, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={box} material={m.wood} position={[0, sc > 0 ? 0 : 0, 0]} scale={[2.7, 1.35, 0.08]} />
    <mesh geometry={plane} material={kind === 'check' ? m.checkSign : m.money} position={[0, 0, 0.05]} scale={[2.56, 1.24, 1]} />
    <mesh geometry={plane} material={kind === 'check' ? m.checkSign : m.money} position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]} scale={[2.56, 1.24, 1]} />
  </group>
);

// ---------- 9. Floating coins ----------
export const Coins: React.FC<{m: AdiMats; p: V3; n: number; t: number; cam: THREE.Vector3}> = ({m, p, n, t, cam}) => {
  const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]);
  const N = Math.min(n, 4);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {Array.from({length: N}, (_, j) => {
        const x = (j - (N - 1) / 2) * 0.22;
        const y = Math.sin(t * 4.5 + j * 1.1) * 0.07 + (j % 2) * 0.06;
        return (
          <group key={j} position={[x, y, 0]}>
            <mesh geometry={cyl} material={m.dark} rotation={[Math.PI / 2, 0, 0]} scale={[0.125, 0.028, 0.125]} />
            <mesh geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} scale={[0.108, 0.032, 0.108]} />
            <mesh geometry={cyl} material={m.brass} rotation={[Math.PI / 2, 0, 0]} scale={[0.058, 0.034, 0.058]} />
          </group>
        );
      })}
    </group>
  );
};

// ---------- 10. Simple tree (canal-side greenery) ----------
export const Tree: React.FC<{m: AdiMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={cyl} material={m.wood} position={[0, 0.7, 0]} scale={[0.14, 1.4, 0.14]} castShadow />
    {[[0, 1.9, 0, 0.85], [0.3, 1.6, 0.2, 0.6], [-0.3, 1.55, -0.15, 0.55]].map(([x, y, z, r], i) => (
      <mesh key={i} geometry={sph} material={m.leaf} position={[x, y, z]} scale={r} castShadow />
    ))}
  </group>
);
