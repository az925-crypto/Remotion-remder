// Cinematic per-scene lighting + glow helpers (11_fedex).
// The engine already provides the calibrated global sun / hemi / ambient / fog + soft PCF shadows; these are LOCAL
// three-point accents per diorama: a warm key spot, a cool rim/back light and an optional fill — plus additive glow
// planes for neon signs, the blackjack pendant lamp, the bank screen and the gold "$27,000".
import React from 'react';
import * as THREE from 'three';

export type L3 = [number, number, number];
export type Profile = {
  ambient?: {c: string; i: number};
  hemi?: {c: string; g: string; i: number};
  key?: {c: string; i: number; pos: L3; angle?: number; penumbra?: number; dist?: number};
  rim?: {c: string; i: number; pos: L3; dist?: number};
  point?: {c: string; i: number; pos: L3; dist?: number};
};

/** local three-point accent light set (no extra shadow maps — the engine sun already casts the soft shadows).
 *  All lights are direction-free (point/ambient/hemi) so they stay local to a diorama placed far from the origin. */
export const LightRig: React.FC<{p: Profile}> = ({p}) => (
  <>
    {p.ambient && <ambientLight color={p.ambient.c} intensity={p.ambient.i} />}
    {p.hemi && <hemisphereLight args={[p.hemi.c, p.hemi.g, p.hemi.i]} />}
    {p.key && <pointLight color={p.key.c} intensity={p.key.i} position={p.key.pos} distance={p.key.dist ?? 24} decay={1.35} />}
    {p.rim && <pointLight color={p.rim.c} intensity={p.rim.i} position={p.rim.pos} distance={p.rim.dist ?? 26} decay={1.25} />}
    {p.point && <pointLight color={p.point.c} intensity={p.point.i} position={p.point.pos} distance={p.point.dist ?? 14} decay={1.5} />}
  </>
);

// ---------- soft radial glow sprite (shared texture) ----------
let _glow: THREE.Texture | null = null;
const glowTex = () => {
  if (_glow) return _glow;
  if (typeof document === 'undefined') return null as unknown as THREE.Texture;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (_glow = t);
};

/** additive glow (neon halo / lamp bloom / gold shine). `faceCam` orients it toward +z (the camera side). */
export const Glow: React.FC<{c: string; p: L3; s?: number; o?: number; r?: L3; depthTest?: boolean}> = ({c, p, s = 2, o = 0.5, r = [0, 0, 0], depthTest = true}) => (
  <mesh position={p} rotation={r} scale={[s, s, 1]}>
    <planeGeometry />
    <meshBasicMaterial map={glowTex()} color={c} transparent opacity={o} depthWrite={false} depthTest={depthTest} blending={THREE.AdditiveBlending} toneMapped={false} fog={false} />
  </mesh>
);

/** emissive neon board: a MeshBasicMaterial plaque/plane that reads as a glowing sign + its halo */
export const NeonPanel: React.FC<{mat: THREE.Material; p: L3; s: [number, number]; glow?: number; color?: string; rot?: L3}> = ({mat, p, s, glow = 0.5, color = '#ffffff', rot = [0, 0, 0]}) => (
  <group position={p} rotation={rot}>
    <mesh material={mat} scale={[s[0], s[1], 1]}><planeGeometry /></mesh>
    <Glow c={color} p={[0, 0, 0.03]} s={Math.max(s[0], s[1]) * 1.5} o={glow} />
  </group>
);
