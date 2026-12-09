// Custom 3D toon creator studio & interactive CTA props for 09_zmotion_outro (Zmotion).
import React, {useEffect, useMemo, useState} from 'react';
import * as THREE from 'three';
import {continueRender, delayRender, staticFile} from 'remotion';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import {drawWood} from '../../engine/look/draw';
import {cl, ease, type V3} from '../../engine/core/clock';
import {STAGE} from './layout';

const INK = '#161224';
const FONT = '"Archivo Black", Impact, sans-serif';

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

// ---------- procedural studio & UI textures ----------
const studioWallTex = () => {
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const gr = g.createRadialGradient(512, 230, 30, 512, 240, 540);
  gr.addColorStop(0, '#1e294a');
  gr.addColorStop(0.5, '#10182e');
  gr.addColorStop(1, '#080c18');
  g.fillStyle = gr;
  g.fillRect(0, 0, 1024, 512);
  // subtle golden halftone dots echoing the Zmotion logo
  g.fillStyle = 'rgba(255, 200, 60, 0.08)';
  for (let y = 32; y < 480; y += 28) {
    for (let x = 32; x < 992; x += 28) {
      const dx = (x - 512) / 360, dy = (y - 230) / 210;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 1.05) {
        const r = Math.max(1.2, (1.05 - d) * 4.2);
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
  return tex(c);
};

const carpetTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#17223f';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(245, 180, 45, 0.28)';
  g.lineWidth = 4;
  for (let i = 0; i <= 256; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
  }
  const t = tex(c, true);
  t.repeat.set(5, 5);
  return t;
};

const brandBannerTex = () => {
  const c = cv(1024, 256), g = c.getContext('2d')!;
  g.fillStyle = '#0c1222';
  g.fillRect(0, 0, 1024, 256);
  const gr = g.createLinearGradient(0, 0, 1024, 0);
  gr.addColorStop(0, '#f59e0b');
  gr.addColorStop(0.5, '#fde047');
  gr.addColorStop(1, '#ea580c');
  g.strokeStyle = gr;
  g.lineWidth = 12;
  g.strokeRect(10, 10, 1004, 236);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 132px ${FONT}`;
  g.lineWidth = 14;
  g.strokeStyle = '#7c2d12';
  g.strokeText('ZMOTION', 512, 134);
  g.fillStyle = gr;
  g.fillText('ZMOTION', 512, 128);
  return tex(c);
};

const subButtonTex = (clicked: boolean) => {
  const c = cv(512, 160), g = c.getContext('2d')!;
  g.fillStyle = clicked ? '#262d42' : '#e52d27';
  g.fillRect(0, 0, 512, 160);
  g.strokeStyle = clicked ? '#fbbf24' : '#ffffff';
  g.lineWidth = 10;
  g.strokeRect(8, 8, 496, 144);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (!clicked) {
    // white play triangle on left
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(54, 52);
    g.lineTo(96, 80);
    g.lineTo(54, 108);
    g.closePath();
    g.fill();
    g.font = `900 58px ${FONT}`;
    g.fillText('SUBSCRIBE', 292, 84);
  } else {
    g.fillStyle = '#fde047';
    g.font = `900 54px ${FONT}`;
    g.fillText('SUBSCRIBED', 256, 84);
  }
  return tex(c);
};

const likeButtonTex = (clicked: boolean) => {
  const c = cv(512, 160), g = c.getContext('2d')!;
  g.fillStyle = clicked ? '#2563eb' : '#f1f5f9';
  g.fillRect(0, 0, 512, 160);
  g.strokeStyle = clicked ? '#fde047' : '#1e293b';
  g.lineWidth = 10;
  g.strokeRect(8, 8, 496, 144);
  // simple crisp geometric thumbs-up icon on left
  g.fillStyle = clicked ? '#fde047' : '#2563eb';
  g.fillRect(58, 76, 22, 42);
  g.fillRect(84, 72, 44, 46);
  g.fillRect(92, 44, 16, 32);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = clicked ? '#ffffff' : '#0f172a';
  g.font = `900 62px ${FONT}`;
  g.fillText(clicked ? 'LIKED!' : 'LIKE', 302, 84);
  return tex(c);
};

// ---------- materials ----------
export type Mats = ReturnType<typeof useMats>;

export const useMats = () =>
  useMemo(() => {
    const t = (c: string, o?: {emissive?: string; emissiveIntensity?: number}) =>
      lookToon({color: c, gradientMap: ramp, ...(o || {})});
    const mapMat = (m: THREE.Texture, em = 0.22) =>
      new THREE.MeshBasicMaterial({map: m, toneMapped: false});
    const wood = drawWood('#6d4528', {planks: 4, seed: 3});
    wood.repeat.set(6, 5);
    return {
      wall: new THREE.MeshBasicMaterial({map: studioWallTex(), toneMapped: false}),
      wallSide: t('#0c1326'),
      woodFloor: lookToon({map: wood, gradientMap: ramp}),
      carpet: lookToon({map: carpetTex(), gradientMap: ramp}),
      navy: t('#141e38'),
      gold: t('#f5b82e', {emissive: '#d97706', emissiveIntensity: 0.25}),
      goldBright: new THREE.MeshBasicMaterial({color: '#fde047', toneMapped: false}),
      orange: t('#ea580c', {emissive: '#ea580c', emissiveIntensity: 0.2}),
      red: t('#dc2626', {emissive: '#b91c1c', emissiveIntensity: 0.18}),
      blue: t('#2563eb', {emissive: '#1d4ed8', emissiveIntensity: 0.2}),
      white: new THREE.MeshBasicMaterial({color: '#ffffff', toneMapped: false}),
      ink: new THREE.MeshBasicMaterial({color: INK}),
      banner: mapMat(brandBannerTex()),
      subIdle: mapMat(subButtonTex(false)),
      subDone: mapMat(subButtonTex(true)),
      likeIdle: mapMat(likeButtonTex(false)),
      likeDone: mapMat(likeButtonTex(true)),
    };
  }, []);

// ---------- reusable primitives ----------
const boxG = new THREE.BoxGeometry(1, 1, 1);
const plG = new THREE.PlaneGeometry(1, 1);
const cylG = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
const sphG = new THREE.SphereGeometry(1, 16, 12);

const Bx: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; noSh?: boolean}> = ({
  m, p, s, r, g = boxG, noSh,
}) => (
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={!noSh} receiveShadow={!noSh} />
);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3}> = ({m, p, s, r}) => (
  <mesh geometry={plG} material={m} position={p} scale={[s[0], s[1], 1]} rotation={r} />
);

// ---------- real uploaded Zmotion logo plane (loaded with Remotion delayRender) ----------
const ZmotionLogoPlate: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const [logoTex, setLogoTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handle = delayRender('Loading zmotion_logo.png');
    const loader = new THREE.TextureLoader();
    loader.load(
      staticFile('outro/zmotion_logo.png'),
      (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 4;
        setLogoTex(loaded);
        continueRender(handle);
      },
      undefined,
      () => {
        continueRender(handle);
      },
    );
  }, []);

  const bob = Math.sin(f * 0.08) * 0.04;
  const finaleBoost = 1 + ease(cl((f - 84) / 16)) * 0.1;

  return (
    <group position={[STAGE.logo[0], STAGE.logo[1] + bob, STAGE.logo[2]]} scale={finaleBoost}>
      {/* golden halo rim behind logo */}
      <Bx m={m.gold} p={[0, 0, -0.06]} s={[1.64, 1.64, 0.08]} noSh />
      <Bx m={m.navy} p={[0, 0, -0.02]} s={[1.52, 1.52, 0.06]} noSh />
      {logoTex && (
        <mesh geometry={plG} position={[0, 0, 0.025]} scale={[1.46, 1.46, 1]}>
          <meshBasicMaterial map={logoTex} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
};

// ---------- 3D sparkle burst helper ----------
const SparkleBurst: React.FC<{m: Mats; origin: V3; age: number; altMat: THREE.Material}> = ({
  m, origin, age, altMat,
}) => {
  if (age < 0 || age > 36) return null;
  const t = age / 36;
  const sc = Math.max(0.001, (1 - t) * 0.085);
  return (
    <group position={origin}>
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        const r = 0.25 + ease(t) * (0.65 + (i % 3) * 0.22);
        return (
          <mesh
            key={i}
            geometry={sphG}
            material={i % 2 === 0 ? m.goldBright : altMat}
            position={[Math.cos(a) * r, Math.sin(a) * r * 0.75 + t * 0.25, 0.14]}
            scale={sc}
          />
        );
      })}
    </group>
  );
};

// ---------- main Zmotion 3D creator studio ----------
export const ZmotionStudio: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const subClicked = f >= 48;
  const likeClicked = f >= 68;

  // bouncy pop scales on click
  const subAge = f - 48;
  const subScale = subAge < 0 ? 1 : 1 + Math.sin(Math.min(1, subAge / 12) * Math.PI) * 0.22;
  const bellSwing = subAge < 0 ? 0 : Math.sin(subAge * 0.85) * Math.exp(-subAge * 0.065) * 0.45;

  const likeAge = f - 68;
  const likeScale = likeAge < 0 ? 1 : 1 + Math.sin(Math.min(1, likeAge / 12) * Math.PI) * 0.24;

  // 3D pointer cursor trajectory: enters f=32 -> Subscribe f=48 -> Like f=68 -> exits f=88
  let curPos: V3 | null = null;
  if (f >= 32 && f <= 90) {
    if (f < 48) {
      const k = ease(cl((f - 32) / 16));
      curPos = [0.6 + (STAGE.subBtn[0] + 0.15 - 0.6) * k, 0.4 + (STAGE.subBtn[1] - 0.18 - 0.4) * k, 1.75 - k * 0.15];
    } else if (f < 55) {
      const p = Math.sin(((f - 48) / 7) * Math.PI);
      curPos = [STAGE.subBtn[0] + 0.15, STAGE.subBtn[1] - 0.18, 1.6 - p * 0.12];
    } else if (f < 68) {
      const k = ease(cl((f - 55) / 13));
      curPos = [
        STAGE.subBtn[0] + 0.15 + (STAGE.likeBtn[0] + 0.15 - (STAGE.subBtn[0] + 0.15)) * k,
        STAGE.subBtn[1] - 0.18 + Math.sin(k * Math.PI) * 0.22,
        1.65,
      ];
    } else if (f < 76) {
      const p = Math.sin(((f - 68) / 8) * Math.PI);
      curPos = [STAGE.likeBtn[0] + 0.15, STAGE.likeBtn[1] - 0.18, 1.6 - p * 0.12];
    } else {
      const k = ease(cl((f - 76) / 14));
      curPos = [STAGE.likeBtn[0] + 0.15 + k * 1.4, STAGE.likeBtn[1] - 0.18 - k * 0.9, 1.65];
    }
  }

  return (
    <group>
      {/* enclosed studio floor + walls (no sky leaks!) */}
      <Pl m={m.woodFloor} p={[0, 0, 4.8]} s={[14.4, 11.4]} r={[-Math.PI / 2, 0, 0]} />
      <Pl m={m.carpet} p={[0, 0.015, 3.6]} s={[5.2, 4.6]} r={[-Math.PI / 2, 0, 0]} />
      <Bx m={m.gold} p={[0, 0.02, 5.9]} s={[5.3, 0.02, 0.08]} noSh />
      <Bx m={m.gold} p={[0, 0.02, 1.3]} s={[5.3, 0.02, 0.08]} noSh />

      {/* back & side walls (6.8m tall so camera never sees open top) */}
      <Pl m={m.wall} p={[0, 3.4, -0.62]} s={[14.4, 6.8]} />
      <Bx m={m.wallSide} p={[-7.1, 3.4, 4.8]} s={[0.25, 6.8, 11.4]} />
      <Bx m={m.wallSide} p={[7.1, 3.4, 4.8]} s={[0.25, 6.8, 11.4]} />

      {/* glowing gold studio pillars & light bars */}
      {[-3.4, 3.4].map((x) => (
        <group key={x} position={[x, 0, -0.42]}>
          <Bx m={m.navy} p={[0, 3.2, 0]} s={[0.45, 6.4, 0.35]} />
          <Bx m={m.goldBright} p={[0, 3.2, 0.19]} s={[0.08, 5.8, 0.04]} noSh />
        </group>
      ))}
      <Bx m={m.goldBright} p={[0, 4.85, -0.45]} s={[6.8, 0.08, 0.08]} noSh />
      <Bx m={m.orange} p={[0, 0.38, -0.46]} s={[14.0, 0.12, 0.08]} noSh />

      {/* real Zmotion logo emblem + ZMOTION marquee cleanly stacked ABOVE logo (zero button overlap!) */}
      <ZmotionLogoPlate m={m} f={f} />
      <group position={[0, 3.82, -0.4]}>
        <Bx m={m.gold} p={[0, 0, -0.04]} s={[2.6, 0.66, 0.06]} noSh />
        <Pl m={m.banner} p={[0, 0, 0.01]} s={[2.5, 0.6]} />
      </group>

      {/* floating ambient gold stars in background */}
      {[-2.4, -1.7, 1.7, 2.5].map((x, i) => (
        <mesh
          key={i}
          geometry={sphG}
          material={i % 2 ? m.goldBright : m.orange}
          position={[x, 2.2 + (i % 2) * 0.9 + Math.sin(f * 0.09 + i * 1.7) * 0.12, -0.15]}
          scale={0.055}
        />
      ))}

      {/* interactive 3D SUBSCRIBE button + golden ringing bell */}
      <group position={[STAGE.subBtn[0], STAGE.subBtn[1] + Math.sin(f * 0.07) * 0.025, STAGE.subBtn[2]]} scale={subScale}>
        <Bx m={subClicked ? m.navy : m.red} p={[0, 0, -0.05]} s={[1.48, 0.48, 0.12]} noSh />
        <Pl m={subClicked ? m.subDone : m.subIdle} p={[0, 0, 0.02]} s={[1.42, 0.44]} />
        {/* 3D notification bell mounted on top-right corner of subscribe button */}
        <group position={[0.78, 0.14, 0.02]} rotation={[0, 0, bellSwing]}>
          <Bx m={m.gold} g={cylG} p={[0, -0.04, 0]} s={[0.2, 0.18, 0.2]} noSh />
          <mesh geometry={sphG} material={m.goldBright} position={[0, 0.06, 0]} scale={0.085} />
          <mesh geometry={sphG} material={m.orange} position={[0, -0.15, 0]} scale={0.045} />
        </group>
      </group>
      <SparkleBurst m={m} origin={STAGE.subBtn} age={subAge} altMat={m.red} />

      {/* interactive 3D LIKE button */}
      <group position={[STAGE.likeBtn[0], STAGE.likeBtn[1] + Math.sin(f * 0.07 + 1.5) * 0.025, STAGE.likeBtn[2]]} scale={likeScale}>
        <Bx m={likeClicked ? m.blue : m.navy} p={[0, 0, -0.05]} s={[1.28, 0.48, 0.12]} noSh />
        <Pl m={likeClicked ? m.likeDone : m.likeIdle} p={[0, 0, 0.02]} s={[1.22, 0.44]} />
      </group>
      <SparkleBurst m={m} origin={STAGE.likeBtn} age={likeAge} altMat={m.blue} />

      {/* 3D pointer cursor clicking Subscribe then Like */}
      {curPos && (
        <group position={curPos} rotation={[0, 0, 0.45]}>
          <Bx m={m.ink} p={[0, 0, -0.01]} s={[0.13, 0.22, 0.04]} noSh />
          <Bx m={m.white} p={[0, 0, 0.015]} s={[0.095, 0.18, 0.035]} noSh />
          <Bx m={m.white} p={[0.05, -0.12, 0.015]} s={[0.045, 0.12, 0.035]} r={[0, 0, -0.35]} noSh />
        </group>
      )}
    </group>
  );
};
