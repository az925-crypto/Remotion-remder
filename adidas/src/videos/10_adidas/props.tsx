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

const graveTex = (name: string) => {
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
  g.fillText('1949', 128, 214);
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
      wallDark: lookToon({color: '#8a5a3c'}),
      brick: lookToon({color: '#a8443a'}),
      roof: lookToon({color: '#6b3a2a'}),
      wood: lookToon({color: '#6e3b22'}),
      dark: lookToon({color: '#2a222c'}),
      metal: lookToon({color: '#8f97a0'}),
      glass: new THREE.MeshBasicMaterial({color: '#fff6dc', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide}),
      water: new THREE.MeshToonMaterial({gradientMap: ramp, color: new THREE.Color('#2f6f9a'), transparent: true, opacity: 0.9}),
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
      grave: (name: string) => new THREE.MeshToonMaterial({gradientMap: ramp, map: graveTex(name), side: THREE.DoubleSide}),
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
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={box} material={m.wall} position={[0, h / 2, 0]} scale={[w, h, d]} castShadow receiveShadow />
      <mesh geometry={box} material={m.wallDark} position={[0, h * 0.12, d / 2 + 0.02]} scale={[w + 0.05, h * 0.24, 0.08]} />
      {/* upper floor windows */}
      {Array.from({length: Math.max(3, Math.round(w / 1.5))}, (_, i) => {
        const n = Math.max(3, Math.round(w / 1.5));
        const x = -w / 2 + (i + 0.5) * (w / n);
        return (
          <React.Fragment key={i}>
            <mesh geometry={box} material={m.glass} position={[x, h * 0.66, d / 2 + 0.03]} scale={[0.62, 0.86, 0.04]} />
            <mesh geometry={box} material={m.dark} position={[x, h * 0.66, d / 2 + 0.07]} scale={[0.7, 0.1, 0.05]} />
          </React.Fragment>
        );
      })}
      {/* big roll door + sign */}
      <mesh geometry={box} material={m.wood} position={[0, 0.95, d / 2 + 0.03]} scale={[2.0, 1.9, 0.08]} />
      <mesh geometry={plane} material={m.factorySign(sign, sub)} position={[0, h * 0.36, d / 2 + 0.06]} scale={[w * 0.72, 0.86, 1]} />
      {/* gable roof */}
      <mesh geometry={box} material={m.roof} position={[0, h + 0.16, 0]} scale={[w + 0.4, 0.32, d + 0.4]} castShadow />
      {/* chimney + smoke puffs */}
      <mesh geometry={cyl} material={m.brick} position={[w * 0.32, chimY, -d * 0.2]} scale={[0.28, 1.8, 0.28]} castShadow />
      {smoke > 0 && Array.from({length: 3}, (_, i) => (
        <mesh key={'s' + i} geometry={sph} material={m.blob} position={[w * 0.32 + Math.sin(i * 1.7) * 0.12, chimY + 1.1 + i * 0.42, -d * 0.2]} scale={0.28 + i * 0.12 + smoke * 0.1} />
      ))}
      {/* split crack down the middle */}
      {split && <mesh geometry={box} material={m.dark} position={[0, h / 2, d / 2 + 0.09]} scale={[0.16, h, 0.05]} />}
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
        <group position={[0, 0, 3.2]}>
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
  const body = brand === 'adidas' ? m.adiBlue : brand === 'puma' ? m.pumaRed : m.leatherBlack;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.62, 0.42, 1]} />
      {/* sole */}
      <mesh geometry={box} material={m.sole} position={[0, 0.1, 0.02]} scale={[1.10, 0.16, 0.46]} castShadow receiveShadow />
      <mesh geometry={box} material={m.cream} position={[0.02, 0.04, 0.02]} scale={[1.02, 0.05, 0.4]} />
      {/* upper body */}
      <mesh geometry={box} material={body} position={[0, 0.28, 0]} scale={[0.94, 0.3, 0.42]} castShadow />
      {/* toe box */}
      <mesh geometry={sph} material={body} position={[0.42, 0.24, 0]} scale={[0.3, 0.2, 0.22]} castShadow />
      {/* heel collar */}
      <mesh geometry={box} material={m.leather} position={[-0.42, 0.36, 0]} scale={[0.22, 0.34, 0.4]} castShadow />
      {/* laces */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={box} material={m.cream} position={[-0.05 + i * 0.16, 0.44, 0]} scale={[0.06, 0.05, 0.4]} />
      ))}
      {/* brand mark */}
      {brand === 'adidas' && [0, 1, 2].map((i) => (
        <mesh key={'s' + i} geometry={box} material={m.stripeWhite} position={[-0.12 + i * 0.2, 0.3, 0.215]} rotation={[0, 0, -0.5]} scale={[0.06, 0.3, 0.02]} />
      ))}
      {brand === 'puma' && (
        <mesh geometry={box} material={m.stripeWhite} position={[0.12, 0.3, 0.215]} rotation={[0, 0, -0.9]} scale={[0.055, 0.42, 0.02]} />
      )}
      {/* sparkle star when it is the hero */}
      {brand !== 'plain' && <mesh geometry={sph} material={m.bulb} position={[-0.4, 0.62 + Math.sin(t * 3) * 0.03, 0.05]} scale={0.05} />}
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
export const Grave: React.FC<{m: AdiMats; p: V3; who: string; ry?: number; sc?: number}> = ({m, p, who, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={circ} material={m.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[0.5, 0.34, 1]} />
    <mesh geometry={box} material={m.stone} position={[0, 0.52, 0]} scale={[0.66, 1.04, 0.16]} castShadow receiveShadow />
    <mesh geometry={cyl} material={m.stone} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.04, 0]} scale={[0.33, 0.16, 0.33]} />
    <mesh geometry={plane} material={m.grave(who)} position={[0, 0.54, 0.085]} scale={[0.56, 0.72, 1]} />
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
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {Array.from({length: n}, (_, j) => {
        const x = (j - (n - 1) / 2) * 0.16;
        const y = Math.sin(t * 4.5 + j * 1.1) * 0.07 + (j % 2) * 0.05;
        return <mesh key={j} geometry={cyl} material={m.gold} rotation={[Math.PI / 2, 0, 0]} position={[x, y, 0]} scale={[0.11, 0.03, 0.11]} />;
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
