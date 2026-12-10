// Cinematic soft lighting + glow helpers (11_fedex v3).
// The engine provides the calibrated global sun / hemi / ambient / fog; these are LOCAL soft accents per environment:
// a SpotLight KEY (soft penumbra, gentle decay, optional shadow), a thin RIM light, and a HemisphereLight FILL.
// Bright PointLights are avoided (they burn the table/walls); lamp/neon boards use emissive-basic materials + a soft
// additive halo instead of runaway bloom.
import React, {useMemo} from 'react';
import * as THREE from 'three';

export type L3 = [number, number, number];

const Spot: React.FC<{c: string; i: number; pos: L3; target: L3; angle?: number; penumbra?: number; dist?: number; shadow?: boolean}> = ({c, i, pos, target, angle = 0.65, penumbra = 0.85, dist = 20, shadow = false}) => {
  const t = useMemo(() => new THREE.Object3D(), []);
  return (<>
    <spotLight color={c} intensity={i} position={pos} angle={angle} penumbra={penumbra} distance={dist} decay={2} castShadow={shadow} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0005} shadow-radius={4} target={t} />
    <primitive object={t} position={target} />
  </>);
};

export type Profile = {
  hemi?: {sky: string; ground: string; i: number};
  ambient?: {c: string; i: number};
  key?: {c: string; i: number; pos: L3; target: L3; angle?: number; penumbra?: number; dist?: number; shadow?: boolean};
  rim?: {c: string; i: number; pos: L3; dist?: number};
};

export const LightRig: React.FC<{p: Profile}> = ({p}) => (
  <>
    {p.hemi && <hemisphereLight args={[p.hemi.sky, p.hemi.ground, p.hemi.i]} />}
    {p.ambient && <ambientLight color={p.ambient.c} intensity={p.ambient.i} />}
    {p.key && <Spot c={p.key.c} i={p.key.i} pos={p.key.pos} target={p.key.target} angle={p.key.angle} penumbra={p.key.penumbra} dist={p.key.dist} shadow={p.key.shadow} />}
    {p.rim && <pointLight color={p.rim.c} intensity={p.rim.i} position={p.rim.pos} distance={p.rim.dist ?? 26} decay={2} />}
  </>
);

// ---------- soft radial glow sprite (shared) ----------
let _glow: THREE.Texture | null = null;
const glowTex = () => {
  if (_glow) return _glow;
  if (typeof document === 'undefined') return null as unknown as THREE.Texture;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.4, 'rgba(255,255,255,0.42)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (_glow = t);
};

/** soft additive halo around a lamp/neon (kept low so it reads as bloom, never a fireball) */
export const Glow: React.FC<{c: string; p: L3; s?: number; o?: number; r?: L3; depthTest?: boolean}> = ({c, p, s = 2, o = 0.3, r = [0, 0, 0], depthTest = true}) => (
  <mesh position={p} rotation={r} scale={[s, s, 1]}>
    <planeGeometry />
    <meshBasicMaterial map={glowTex()} color={c} transparent opacity={o} depthWrite={false} depthTest={depthTest} blending={THREE.AdditiveBlending} toneMapped={false} fog={false} />
  </mesh>
);

/** emissive neon board (glowing sign) + its soft halo */
export const NeonPanel: React.FC<{mat: THREE.Material; p: L3; s: [number, number]; glow?: number; color?: string; rot?: L3}> = ({mat, p, s, glow = 0.28, color = '#ffffff', rot = [0, 0, 0]}) => (
  <group position={p} rotation={rot}>
    <mesh material={mat} scale={[s[0], s[1], 1]}><planeGeometry /></mesh>
    <Glow c={color} p={[0, 0, 0.04]} s={Math.max(s[0], s[1]) * 1.35} o={glow} />
  </group>
);
