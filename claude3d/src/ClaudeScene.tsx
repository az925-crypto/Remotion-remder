import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import * as THREE from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';

// Exact official Claude starburst SVG path (Simple Icons, viewBox 0 0 24 24)
const CLAUDE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>`;

const CLAUDE_ORANGE = '#D97757';
const CLAUDE_GLOW = '#F08C68';

/** Extruded 3D official Claude starburst emblem */
const ClaudeStarburst: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  glow?: number;
}> = ({position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, glow = 0.22}) => {
  const geom = useMemo(() => {
    const loader = new SVGLoader();
    const parsed = loader.parse(CLAUDE_SVG);
    const shapes: THREE.Shape[] = [];
    for (const path of parsed.paths) {
      shapes.push(...SVGLoader.createShapes(path));
    }
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth: 2.8,
      bevelEnabled: true,
      bevelThickness: 0.42,
      bevelSize: 0.18,
      bevelSegments: 4,
      curveSegments: 16,
    });
    g.center();
    // Flip Y because SVG Y goes downward
    g.scale(0.115, -0.115, 0.115);
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geom}>
        <meshStandardMaterial
          color={CLAUDE_ORANGE}
          emissive={CLAUDE_GLOW}
          emissiveIntensity={glow}
          metalness={0.32}
          roughness={0.26}
        />
      </mesh>
    </group>
  );
};

/** Beveled rounded box helper for crisp voxel Clawd geometry */
const VoxelBlock: React.FC<{
  p: [number, number, number];
  s: [number, number, number];
  mat: THREE.Material;
}> = ({p, s, mat}) => (
  <mesh position={p} scale={s} material={mat}>
    <boxGeometry args={[1, 1, 1]} />
  </mesh>
);

/**
 * Official Claude Code mascot "Clawd" in 3D Voxel style:
 *   ▐▛███▜▌
 *  ▝▜█████▛▘
 *    ▘▘ ▝▝
 */
const ClawdMascot: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  blink?: boolean;
  stepPhase?: number;
}> = ({position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, blink = false, stepPhase = 0}) => {
  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({
        color: CLAUDE_ORANGE,
        emissive: '#6e2812',
        emissiveIntensity: 0.16,
        metalness: 0.22,
        roughness: 0.32,
      }),
      trim: new THREE.MeshStandardMaterial({
        color: '#E68A6A',
        emissive: '#7a2f15',
        emissiveIntensity: 0.18,
        metalness: 0.28,
        roughness: 0.24,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: '#0c0b10',
        metalness: 0.15,
        roughness: 0.15,
      }),
    }),
    []
  );

  const eyeH = blink ? 0.08 : 0.32;
  const legLiftA = Math.max(0, Math.sin(stepPhase)) * 0.07;
  const legLiftB = Math.max(0, -Math.sin(stepPhase)) * 0.07;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main blocky head/torso (width 2.0, height 1.25, depth 1.05) */}
      <VoxelBlock p={[0, 0.28, 0]} s={[2.0, 1.24, 1.02]} mat={mats.body} />
      {/* Subtle beveled top & bottom cap lip for premium 3D light catch */}
      <VoxelBlock p={[0, 0.92, 0]} s={[1.88, 0.06, 0.9]} mat={mats.trim} />
      <VoxelBlock p={[0, -0.36, 0]} s={[1.88, 0.06, 0.9]} mat={mats.trim} />

      {/* Stubby side arms sticking out (▝ and ▘) */}
      <VoxelBlock p={[-1.18, 0.08, 0]} s={[0.38, 0.36, 0.62]} mat={mats.body} />
      <VoxelBlock p={[1.18, 0.08, 0]} s={[0.38, 0.36, 0.62]} mat={mats.body} />

      {/* Square eyes on FRONT face */}
      <VoxelBlock p={[-0.46, 0.42, 0.51]} s={[0.24, eyeH, 0.08]} mat={mats.eye} />
      <VoxelBlock p={[0.46, 0.42, 0.51]} s={[0.24, eyeH, 0.08]} mat={mats.eye} />

      {/* 4 iconic stubby legs (▘▘ ▝▝) */}
      <VoxelBlock p={[-0.68, -0.58 + legLiftA, 0]} s={[0.24, 0.44, 0.46]} mat={mats.body} />
      <VoxelBlock p={[-0.28, -0.58 + legLiftB, 0]} s={[0.24, 0.44, 0.46]} mat={mats.body} />
      <VoxelBlock p={[0.28, -0.58 + legLiftA, 0]} s={[0.24, 0.44, 0.46]} mat={mats.body} />
      <VoxelBlock p={[0.68, -0.58 + legLiftB, 0]} s={[0.24, 0.44, 0.46]} mat={mats.body} />
    </group>
  );
};

/** Subtle warm floating sparks in the black void (seamless loop) */
const FloatingSparks: React.FC<{phase: number}> = ({phase}) => {
  const sparks = useMemo(() => {
    const arr: {r: number; a0: number; y0: number; sz: number; spd: number; col: string}[] = [];
    for (let i = 0; i < 24; i++) {
      const h = (n: number) => {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
      };
      arr.push({
        r: 2.3 + h(i * 1.3) * 2.1,
        a0: h(i * 2.7) * Math.PI * 2,
        y0: (h(i * 4.1) - 0.5) * 3.4,
        sz: 0.025 + h(i * 5.9) * 0.04,
        spd: i % 2 === 0 ? 1 : -1,
        col: i % 3 === 0 ? '#FFE6D4' : CLAUDE_GLOW,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {sparks.map((s, i) => {
        const ang = s.a0 + phase * s.spd;
        const y = s.y0 + Math.sin(phase * 2 + i) * 0.16;
        return (
          <mesh key={i} position={[Math.cos(ang) * s.r, y, Math.sin(ang) * s.r - 0.6]}>
            <octahedronGeometry args={[s.sz, 0]} />
            <meshBasicMaterial color={s.col} />
          </mesh>
        );
      })}
    </group>
  );
};

export type SpinMode = 'combo' | 'icon' | 'mascot';

export const ClaudeSpinVideo: React.FC<{mode?: SpinMode}> = ({mode = 'combo'}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();

  // Seamless 0 .. 2*PI loop across the entire video duration
  const u = frame / durationInFrames;
  const TAU = Math.PI * 2;
  const phase = u * TAU;

  const floatY = Math.sin(phase * 2) * 0.12;
  const tiltX = Math.sin(phase) * 0.16;
  const blink = (frame >= 92 && frame <= 97) || (frame >= 205 && frame <= 210);

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      <ThreeCanvas
        width={width}
        height={height}
        gl={{antialias: true, alpha: false, powerPreference: 'high-performance'}}
        camera={{position: [0, 0.35, 6.2], fov: 36, near: 0.1, far: 100}}
      >
        <color attach="background" args={['#000000']} />

        {/* Studio 3-point + warm rim lighting on pure black */}
        <ambientLight intensity={0.35} color="#ffd8c4" />
        <directionalLight position={[4.5, 5.5, 5.0]} intensity={2.7} color="#fff2e6" />
        <directionalLight position={[-5.0, -2.5, 3.0]} intensity={0.85} color="#7ea4ff" />
        <directionalLight position={[0.0, 3.0, -5.5]} intensity={2.4} color="#ff8652" />
        <pointLight position={[0, 0.6, 2.8]} intensity={1.2} distance={10} color="#ffbe9c" />

        {mode === 'icon' && (
          <ClaudeStarburst
            position={[0, floatY, 0]}
            rotation={[tiltX, phase, Math.sin(phase) * 0.08]}
            scale={1.32}
            glow={0.28}
          />
        )}

        {mode === 'mascot' && (
          <ClawdMascot
            position={[0, floatY - 0.05, 0]}
            rotation={[tiltX * 0.7, phase, 0]}
            scale={1.22}
            blink={blink}
            stepPhase={phase * 4}
          />
        )}

        {mode === 'combo' && (
          <group>
            {/* Official 3D Claude Starburst spinning behind/above as a glowing 3D halo */}
            <ClaudeStarburst
              position={[0, 0.38 + floatY * 0.6, -1.25]}
              rotation={[0.18 + Math.sin(phase) * 0.12, -phase, phase * 0.5]}
              scale={1.18}
              glow={0.35}
            />
            {/* Official Clawd 3D Voxel Mascot spinning smoothly in front */}
            <ClawdMascot
              position={[0, -0.42 + floatY, 0.65]}
              rotation={[0.08 + tiltX * 0.55, phase, 0]}
              scale={0.94}
              blink={blink}
              stepPhase={phase * 4}
            />
          </group>
        )}

        <FloatingSparks phase={phase} />

        <EffectComposer multisampling={4}>
          <Bloom
            intensity={0.48}
            luminanceThreshold={0.68}
            luminanceSmoothing={0.35}
            mipmapBlur
          />
        </EffectComposer>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
