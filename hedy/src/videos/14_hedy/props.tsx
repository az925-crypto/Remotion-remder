// Story 3D props & GLB environment node for 14_hedy (Hedy Lamarr).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {lookToon} from '../../engine/look/look';
const INK = '#241726';
import {getEnv, envStatus, envCount, cacheSize, type EnvLoc} from './assets';

export type V3 = [number, number, number];
export type HedyMats = {
  ink: THREE.MeshBasicMaterial;
  white: THREE.MeshToonMaterial;
  paper: THREE.MeshToonMaterial;
  blueGlow: THREE.MeshToonMaterial;
  cyanGlow: THREE.MeshToonMaterial;
  redGlow: THREE.MeshToonMaterial;
  gold: THREE.MeshToonMaterial;
  dark: THREE.MeshToonMaterial;
  wood: THREE.MeshToonMaterial;
  steel: THREE.MeshToonMaterial;
  red: THREE.MeshToonMaterial;
  blueprint: THREE.MeshToonMaterial;
  posterTex: THREE.MeshToonMaterial;
  stampTex: THREE.MeshToonMaterial;
  freqTex: THREE.MeshToonMaterial;
  warBondTex: THREE.MeshToonMaterial;
  hallTex: THREE.MeshToonMaterial;
};

function makeTextTex(w: number, h: number, bg: string, fg: string, lines: string[], border?: string) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d')!;
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  if (border) { x.strokeStyle = border; x.lineWidth = Math.max(6, w * 0.02); x.strokeRect(8, 8, w - 16, h - 16); }
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  const step = h / (lines.length + 1);
  lines.forEach((ln, i) => {
    const fs = Math.min(Math.floor(step * 0.62), Math.floor((w * 0.85) / Math.max(4, ln.length * 0.58)));
    x.font = `900 ${fs}px sans-serif`;
    x.fillText(ln, w / 2, step * (i + 1));
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeBlueprintTex() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const x = c.getContext('2d')!;
  x.fillStyle = '#17488a'; x.fillRect(0, 0, 512, 384);
  x.strokeStyle = 'rgba(190,230,255,0.22)'; x.lineWidth = 1;
  for (let i = 0; i < 512; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 384); x.stroke(); }
  for (let j = 0; j < 384; j += 32) { x.beginPath(); x.moveTo(0, j); x.lineTo(512, j); x.stroke(); }
  x.strokeStyle = '#e6f6ff'; x.lineWidth = 3;
  x.strokeRect(36, 36, 440, 312);
  x.beginPath(); x.arc(170, 190, 72, 0, Math.PI * 2); x.stroke();
  x.beginPath();
  for (let k = 0; k < 10; k++) {
    const px = 260 + k * 20, py = 140 + ((k * 37) % 110);
    if (k === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.stroke();
  x.fillStyle = '#e6f6ff'; x.font = 'bold 22px monospace';
  x.fillText('FREQ HOPPING SYS', 135, 72);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function useHedyMats(): HedyMats {
  return useMemo(() => ({
    ink: new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide}),
    white: lookToon({color: '#f8fafc'}),
    paper: lookToon({color: '#f4ebd9'}),
    blueGlow: lookToon({color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 0.9}),
    cyanGlow: lookToon({color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 1.0}),
    redGlow: lookToon({color: '#ef4444', emissive: '#dc2626', emissiveIntensity: 0.9}),
    gold: lookToon({color: '#fbbf24', emissive: '#d97706', emissiveIntensity: 0.35}),
    dark: lookToon({color: '#1e293b'}),
    wood: lookToon({color: '#7c4a2d'}),
    steel: lookToon({color: '#64748b'}),
    red: lookToon({color: '#b91c1c'}),
    blueprint: lookToon({map: makeBlueprintTex(), color: '#ffffff'}),
    posterTex: lookToon({map: makeTextTex(512, 640, '#7f1d1d', '#fef3c7', ['HOLLYWOOD', 'HEDY LAMARR', '1940'], '#fbbf24'), color: '#ffffff'}),
    stampTex: lookToon({map: makeTextTex(512, 256, '#fef2f2', '#dc2626', ['PATEN 1942', 'DISETUJUI'], '#dc2626'), color: '#ffffff'}),
    freqTex: lookToon({map: makeTextTex(512, 192, '#0f172a', '#38bdf8', ['88 FREKUENSI', 'LOMPAT ACAK'], '#38bdf8'), color: '#ffffff', emissive: '#0ea5e9', emissiveIntensity: 0.35}),
    warBondTex: lookToon({map: makeTextTex(512, 256, '#1e3a8a', '#fef08a', ['DANA PERANG', 'USA 1942'], '#fbbf24'), color: '#ffffff'}),
    hallTex: lookToon({map: makeTextTex(512, 640, '#1e1b4b', '#fde68a', ['HALL OF FAME', 'HEDY LAMARR', 'PENEMU WI-FI'], '#fbbf24'), color: '#ffffff', emissive: '#f59e0b', emissiveIntensity: 0.2}),
  }), []);
}

export const EnvNode: React.FC<{loc: EnvLoc}> = ({loc}) => {
  const src = getEnv(loc);
  const obj = useMemo(() => (src ? src.clone(true) : null), [src]);
  envCount.node++;
  if (!obj) return null;
  return <primitive object={obj} />;
};

export const Ground: React.FC<{m: HedyMats}> = ({m}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow material={m.dark}>
    <planeGeometry args={[120, 120]} />
  </mesh>
);

export const WifiIcon: React.FC<{m: HedyMats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh position={[0, 0.08, 0]} material={m.cyanGlow}><sphereGeometry args={[0.1, 14, 14]} /></mesh>
    {[0.28, 0.48, 0.68].map((r, i) => (
      <mesh key={i} position={[0, 0.08, 0]} rotation={[0, 0, Math.PI * 0.25]} material={m.blueGlow}>
        <torusGeometry args={[r, 0.045, 10, 24, Math.PI * 0.5]} />
      </mesh>
    ))}
  </group>
);

export const BluetoothIcon: React.FC<{m: HedyMats; p: V3; sc?: number; ry?: number}> = ({m, p, sc = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh material={m.blueGlow}><cylinderGeometry args={[0.36, 0.36, 0.08, 20]} /></mesh>
    <mesh position={[0, 0, 0.06]} material={m.white}><boxGeometry args={[0.07, 0.48, 0.04]} /></mesh>
    <mesh position={[0.1, 0.12, 0.06]} rotation={[0, 0, -0.65]} material={m.white}><boxGeometry args={[0.06, 0.26, 0.04]} /></mesh>
    <mesh position={[0.1, -0.12, 0.06]} rotation={[0, 0, 0.65]} material={m.white}><boxGeometry args={[0.06, 0.26, 0.04]} /></mesh>
  </group>
);

export const GpsIcon: React.FC<{m: HedyMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh position={[0, 0.28, 0]} material={m.cyanGlow}><sphereGeometry args={[0.24, 16, 16]} /></mesh>
    <mesh position={[0, 0.02, 0]} rotation={[Math.PI, 0, 0]} material={m.cyanGlow}><coneGeometry args={[0.22, 0.42, 16]} /></mesh>
    <mesh position={[0, 0.28, 0.21]} material={m.white}><sphereGeometry args={[0.09, 12, 12]} /></mesh>
  </group>
);

export const FilmCamera: React.FC<{m: HedyMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    {/* tripod legs */}
    {[-0.25, 0, 0.25].map((x, i) => (
      <mesh key={i} position={[x, 0.55, i === 1 ? -0.2 : 0.15]} rotation={[i === 1 ? -0.2 : 0.18, 0, x * 0.7]} material={m.dark} castShadow>
        <cylinderGeometry args={[0.03, 0.025, 1.15, 8]} />
      </mesh>
    ))}
    {/* camera body */}
    <mesh position={[0, 1.15, 0]} material={m.dark} castShadow><boxGeometry args={[0.38, 0.34, 0.52]} /></mesh>
    {/* lens */}
    <mesh position={[0, 1.15, 0.34]} rotation={[Math.PI / 2, 0, 0]} material={m.steel}><cylinderGeometry args={[0.1, 0.08, 0.22, 14]} /></mesh>
    {/* twin film reels */}
    <mesh position={[0, 1.48, -0.14]} rotation={[0, 0, Math.PI / 2]} material={m.steel}><cylinderGeometry args={[0.2, 0.2, 0.08, 16]} /></mesh>
    <mesh position={[0, 1.48, 0.16]} rotation={[0, 0, Math.PI / 2]} material={m.steel}><cylinderGeometry args={[0.2, 0.2, 0.08, 16]} /></mesh>
  </group>
);

export const Searchlights: React.FC<{m: HedyMats; f: number; p: V3}> = ({m, f, p}) => (
  <group position={p}>
    {[-3.2, 3.2].map((x, i) => (
      <mesh key={i} position={[x, 3.4, -2.0]} rotation={[0, 0, Math.sin(f * 0.04 + i * 2) * 0.35]} material={m.gold}>
        <coneGeometry args={[1.1, 7.5, 16, 1, true]} />
      </mesh>
    ))}
  </group>
);

export const PressFlash: React.FC<{m: HedyMats; p: V3; f: number; ph?: number}> = ({m, p, f, ph = 0}) => {
  const pulse = Math.max(0, Math.sin(f * 0.38 + ph * 3.1) - 0.65) * 2.8;
  if (pulse <= 0.05) return null;
  return (
    <mesh position={p} scale={0.35 + pulse * 0.45} material={m.white}>
      <octahedronGeometry args={[0.28, 0]} />
    </mesh>
  );
};

export const FilmPoster: React.FC<{m: HedyMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh material={m.gold} castShadow><boxGeometry args={[1.95, 2.55, 0.1]} /></mesh>
    <mesh position={[0, 0, 0.06]} material={m.posterTex}><planeGeometry args={[1.78, 2.38]} /></mesh>
  </group>
);

export const BlueprintDesk: React.FC<{m: HedyMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.blueprint}><planeGeometry args={[1.35, 0.95]} /></mesh>
    {/* ruler */}
    <mesh position={[-0.3, 0.04, 0.25]} rotation={[0, 0.25, 0]} material={m.gold}><boxGeometry args={[0.6, 0.02, 0.07]} /></mesh>
    {/* warm desk lamp */}
    <mesh position={[0.62, 0.24, -0.25]} material={m.dark}><cylinderGeometry args={[0.03, 0.12, 0.46, 10]} /></mesh>
    <mesh position={[0.52, 0.46, -0.22]} rotation={[0, 0, 0.4]} material={m.gold}><coneGeometry args={[0.16, 0.2, 12]} /></mesh>
  </group>
);

export const Eureka: React.FC<{m: HedyMats; p: V3; f: number; sc?: number}> = ({m, p, f, sc = 1}) => {
  const s = sc * (1 + Math.sin(f * 0.25) * 0.08);
  return (
    <group position={p} scale={s}>
      <mesh material={m.gold}><sphereGeometry args={[0.24, 16, 16]} /></mesh>
      <mesh position={[0, -0.24, 0]} material={m.steel}><cylinderGeometry args={[0.1, 0.1, 0.14, 10]} /></mesh>
    </group>
  );
};

export const Torpedo: React.FC<{m: HedyMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.steel} castShadow><cylinderGeometry args={[0.14, 0.14, 1.3, 12]} /></mesh>
    <mesh position={[0.72, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={m.red}><coneGeometry args={[0.14, 0.3, 12]} /></mesh>
    <mesh position={[-0.65, 0, 0]} material={m.gold}><sphereGeometry args={[0.18, 10, 10]} /></mesh>
  </group>
);

export const RedJamBeam: React.FC<{m: HedyMats; p: V3; len?: number; ry?: number}> = ({m, p, len = 4.2, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.redGlow}><cylinderGeometry args={[0.06, 0.06, len, 10]} /></mesh>
  </group>
);

export const HopSignal: React.FC<{m: HedyMats; f: number; p: V3}> = ({m, f, p}) => (
  <group position={p}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = -2.2 + i * 0.9;
      const y = 0.65 + Math.abs(Math.sin(f * 0.18 + i * 1.1)) * 1.1;
      return (
        <mesh key={i} position={[x, y, 0]} material={i % 2 === 0 ? m.cyanGlow : m.gold}>
          <sphereGeometry args={[0.16, 12, 12]} />
        </mesh>
      );
    })}
  </group>
);

export const ExplosionBurst: React.FC<{m: HedyMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh material={m.gold}><dodecahedronGeometry args={[0.65, 0]} /></mesh>
    <mesh position={[0.2, 0.25, 0.1]} material={m.redGlow}><dodecahedronGeometry args={[0.45, 0]} /></mesh>
  </group>
);

export const PianoRoll: React.FC<{m: HedyMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.paper} castShadow><cylinderGeometry args={[0.08, 0.08, 0.65, 14]} /></mesh>
    <mesh position={[0, -0.18, 0.05]} material={m.paper}><boxGeometry args={[0.58, 0.36, 0.02]} /></mesh>
  </group>
);

export const FreqHopBoard: React.FC<{m: HedyMats; p: V3; f: number; sc?: number}> = ({m, p, f, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh material={m.dark} castShadow><boxGeometry args={[2.5, 1.45, 0.12]} /></mesh>
    <mesh position={[0, 0.38, 0.07]} material={m.freqTex}><planeGeometry args={[2.25, 0.6]} /></mesh>
    {/* animated hopping frequency bars */}
    {Array.from({length: 10}).map((_, i) => {
      const active = Math.floor(f * 0.35) % 10 === i || Math.floor(f * 0.35 + 4) % 10 === i;
      const h = active ? 0.52 : 0.18;
      return (
        <mesh key={i} position={[-0.95 + i * 0.21, -0.35 + h / 2, 0.08]} material={active ? m.cyanGlow : m.blueGlow}>
          <boxGeometry args={[0.14, h, 0.05]} />
        </mesh>
      );
    })}
  </group>
);

export const PatentStamp: React.FC<{m: HedyMats; p: V3; slam?: boolean; sc?: number}> = ({m, p, slam = false, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={m.paper}><planeGeometry args={[0.95, 0.65]} /></mesh>
    {slam && (
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, -0.08]} material={m.stampTex}>
        <planeGeometry args={[0.75, 0.36]} />
      </mesh>
    )}
  </group>
);

export const PatentFolder: React.FC<{m: HedyMats; p: V3; ry?: number; sc?: number}> = ({m, p, ry = 0, sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh material={m.red} castShadow><boxGeometry args={[0.56, 0.06, 0.72]} /></mesh>
    <mesh position={[0, 0.04, 0]} material={m.paper}><boxGeometry args={[0.5, 0.02, 0.66]} /></mesh>
  </group>
);

export const WarBondStage: React.FC<{m: HedyMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh position={[0, 0.52, 0]} material={m.wood} castShadow><boxGeometry args={[1.05, 1.04, 0.55]} /></mesh>
    <mesh position={[0, 0.62, 0.29]} material={m.warBondTex}><planeGeometry args={[0.92, 0.46]} /></mesh>
  </group>
);

export const ArchiveClock: React.FC<{m: HedyMats; p: V3; f: number; sc?: number}> = ({m, p, f, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh rotation={[Math.PI / 2, 0, 0]} material={m.gold}><cylinderGeometry args={[0.55, 0.55, 0.1, 24]} /></mesh>
    <mesh position={[0, 0, 0.06]} material={m.white}><circleGeometry args={[0.47, 24]} /></mesh>
    <mesh position={[0, 0, 0.08]} rotation={[0, 0, -f * 0.45]} material={m.dark}><boxGeometry args={[0.05, 0.38, 0.02]} /></mesh>
    <mesh position={[0, 0, 0.08]} rotation={[0, 0, -f * 0.12]} material={m.red}><boxGeometry args={[0.06, 0.26, 0.02]} /></mesh>
  </group>
);

export const LabMonitors: React.FC<{m: HedyMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh position={[-0.7, 0.35, 0]} rotation={[0, 0.25, 0]} material={m.dark}><boxGeometry args={[0.95, 0.62, 0.06]} /></mesh>
    <mesh position={[-0.7, 0.35, 0.04]} rotation={[0, 0.25, 0]} material={m.cyanGlow}><planeGeometry args={[0.85, 0.52]} /></mesh>
    <mesh position={[0.7, 0.35, 0]} rotation={[0, -0.25, 0]} material={m.dark}><boxGeometry args={[0.95, 0.62, 0.06]} /></mesh>
    <mesh position={[0.7, 0.35, 0.04]} rotation={[0, -0.25, 0]} material={m.blueGlow}><planeGeometry args={[0.85, 0.52]} /></mesh>
  </group>
);

export const SignalWaves: React.FC<{m: HedyMats; p: V3; f: number}> = ({m, p, f}) => (
  <group position={p}>
    {[0, 1, 2].map((i) => {
      const r = 1.0 + ((f * 0.06 + i * 1.1) % 3.2);
      return (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]} material={m.cyanGlow}>
          <torusGeometry args={[r, 0.035, 8, 32]} />
        </mesh>
      );
    })}
  </group>
);

export const GoldFramePortrait: React.FC<{m: HedyMats; p: V3; sc?: number}> = ({m, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh position={[0, -0.9, 0]} material={m.dark} castShadow><boxGeometry args={[1.4, 0.9, 0.9]} /></mesh>
    <mesh position={[0, 0.55, 0]} material={m.gold} castShadow><boxGeometry args={[1.75, 2.15, 0.14]} /></mesh>
    <mesh position={[0, 0.55, 0.08]} material={m.hallTex}><planeGeometry args={[1.5, 1.9]} /></mesh>
  </group>
);

export const DebugHUD: React.FC<{loc: string}> = ({loc}) => {
  const {camera} = useThree();
  const c = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192;
    const x = cv.getContext('2d')!;
    x.fillStyle = 'rgba(0,0,0,0.85)'; x.fillRect(0, 0, 512, 192);
    x.fillStyle = '#38bdf8'; x.font = 'bold 24px monospace';
    x.fillText(`LOC: ${loc} | cache=${cacheSize()}`, 16, 38);
    x.fillStyle = '#f8fafc'; x.font = '18px monospace';
    x.fillText(`CAM: ${camera.position.toArray().map((v) => v.toFixed(2)).join(', ')}`, 16, 74);
    x.fillText(envStatus.msg.slice(0, 44), 16, 112);
    x.fillText(envStatus.msg.slice(44, 88), 16, 144);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [loc, camera.position]);
  const dir = useMemo(() => new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), [camera.quaternion]);
  const pos: V3 = [camera.position.x + dir.x * 0.9, camera.position.y + dir.y * 0.9, camera.position.z + dir.z * 0.9];
  return (
    <mesh position={pos} quaternion={camera.quaternion} scale={[-1, 1, 1]}>
      <planeGeometry args={[0.55, 0.21]} />
      <meshBasicMaterial map={c} transparent depthTest={false} />
    </mesh>
  );
};
