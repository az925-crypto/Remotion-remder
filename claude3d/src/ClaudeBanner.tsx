import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import * as THREE from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';

// Exact official Claude starburst SVG path (Simple Icons, viewBox 0 0 24 24)
const CLAUDE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>`;

const CLAUDE_ORANGE = '#D97757';
const CLAUDE_GLOW = '#F2916D';
const boxGeo = new THREE.BoxGeometry(1, 1, 1);

/** Crisp pixel-art canvas texture for the laptop screen */
function makeScreenTex(isBug: boolean, frame: number) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 100;
  const g = c.getContext('2d')!;
  g.imageSmoothingEnabled = false;

  if (isBug) {
    // Flashing red error terminal
    const flash = Math.floor(frame / 4) % 2 === 0;
    g.fillStyle = flash ? '#2e080c' : '#4a0d14';
    g.fillRect(0, 0, 160, 100);
    // Red border
    g.strokeStyle = '#ff3b3b';
    g.lineWidth = 6;
    g.strokeRect(4, 4, 152, 92);
    // Pixel BUG / ERR blocks
    g.fillStyle = '#ff4444';
    g.font = 'bold 26px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('ERR: BUG!', 80, 36);
    g.fillStyle = '#ffcc44';
    g.font = 'bold 14px monospace';
    g.fillText('LINE 42 FAILED', 80, 66);
    g.fillStyle = '#ff5555';
    g.fillRect(24, 80, 112, 6);
  } else {
    // Calm dark terminal with scrolling pixel code bars
    g.fillStyle = '#0d141c';
    g.fillRect(0, 0, 160, 100);
    g.fillStyle = '#1e2c3a';
    g.fillRect(0, 0, 160, 14);
    // window dots
    g.fillStyle = '#ff5f56';
    g.fillRect(8, 4, 6, 6);
    g.fillStyle = '#ffbd2e';
    g.fillRect(18, 4, 6, 6);
    g.fillStyle = '#27c93f';
    g.fillRect(28, 4, 6, 6);
    // code lines scrolling
    const shift = Math.floor(frame / 6) % 7;
    const cols = ['#56d364', '#D97757', '#79c0ff', '#e3b341', '#56d364', '#d2a8ff', '#79c0ff'];
    const lens = [72, 104, 58, 96, 84, 62, 110];
    for (let r = 0; r < 7; r++) {
      const idx = (r + shift) % 7;
      g.fillStyle = cols[idx];
      g.fillRect(12 + (idx % 3) * 10, 22 + r * 10, lens[idx], 5);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Left hero: Official 3D Claude Starburst spinning cleanly 360 deg */
const SpinningClaudeIcon: React.FC<{phase: number}> = ({phase}) => {
  const geom = useMemo(() => {
    const loader = new SVGLoader();
    const parsed = loader.parse(CLAUDE_SVG);
    const shapes: THREE.Shape[] = [];
    for (const path of parsed.paths) {
      shapes.push(...SVGLoader.createShapes(path));
    }
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth: 2.9,
      bevelEnabled: true,
      bevelThickness: 0.45,
      bevelSize: 0.18,
      bevelSegments: 4,
      curveSegments: 16,
    });
    g.center();
    g.scale(0.108, -0.108, 0.108);
    g.computeVertexNormals();
    return g;
  }, []);

  const floatY = Math.sin(phase * 2) * 0.12;
  const tiltX = Math.sin(phase) * 0.15;

  return (
    <group position={[-2.45, floatY, 0]} rotation={[tiltX, phase, Math.sin(phase) * 0.06]}>
      <mesh geometry={geom}>
        <meshStandardMaterial
          color={CLAUDE_ORANGE}
          emissive={CLAUDE_GLOW}
          emissiveIntensity={0.26}
          metalness={0.34}
          roughness={0.24}
        />
      </mesh>
    </group>
  );
};

/** Pixel-art anger vein (💢) built from crisp voxels */
const PixelAngerVein: React.FC<{p: [number, number, number]; scale: number}> = ({p, scale}) => {
  if (scale <= 0.01) return null;
  const red = useMemo(
    () => new THREE.MeshBasicMaterial({color: '#ff2e2e'}),
    []
  );
  // 4 little curved pixel L-corners around center
  const blocks: [number, number][] = [
    [-0.14, 0.14], [-0.06, 0.14], [-0.14, 0.06],
    [0.14, 0.14], [0.06, 0.14], [0.14, 0.06],
    [-0.14, -0.14], [-0.06, -0.14], [-0.14, -0.06],
    [0.14, -0.14], [0.06, -0.14], [0.14, -0.06],
  ];
  return (
    <group position={p} scale={scale}>
      {blocks.map(([x, y], i) => (
        <mesh key={i} geometry={boxGeo} material={red} position={[x, y, 0]} scale={[0.075, 0.075, 0.075]} />
      ))}
    </group>
  );
};

/** Pixel-art rage particles: steam puffs + red/yellow pixel sparks + pixel "!" */
const BugRageParticles: React.FC<{rage: number; frame: number}> = ({rage, frame}) => {
  if (rage <= 0.01) return null;

  const mats = useMemo(
    () => ({
      red: new THREE.MeshBasicMaterial({color: '#ff3333'}),
      orange: new THREE.MeshBasicMaterial({color: '#ff8822'}),
      yellow: new THREE.MeshBasicMaterial({color: '#ffdd44'}),
      steam: new THREE.MeshBasicMaterial({color: '#e8e8ee'}),
    }),
    []
  );

  // Deterministic pixel burst particles rising around Clawd
  const particles = useMemo(() => {
    const out: {x0: number; y0: number; z0: number; vx: number; vy: number; col: 'red' | 'orange' | 'yellow' | 'steam'; sz: number; off: number}[] = [];
    for (let i = 0; i < 18; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const isSteam = i < 6;
      out.push({
        x0: side * (0.85 + (i % 3) * 0.18),
        y0: isSteam ? 0.55 + (i % 2) * 0.2 : 0.85 + (i % 4) * 0.12,
        z0: ((i % 3) - 1) * 0.25,
        vx: side * (isSteam ? 0.65 : 0.35 + (i % 3) * 0.15),
        vy: isSteam ? 0.55 : 0.9 + (i % 4) * 0.2,
        col: isSteam ? 'steam' : i % 3 === 0 ? 'red' : i % 3 === 1 ? 'orange' : 'yellow',
        sz: isSteam ? 0.14 : 0.095,
        off: (i * 0.17) % 1,
      });
    }
    return out;
  }, []);

  const pulse = 1 + Math.sin(frame * 0.65) * 0.18;

  return (
    <group>
      {/* Pulsing pixel anger vein 💢 above top-right of Clawd's head */}
      <PixelAngerVein p={[0.72, 1.38, 0.35]} scale={1.15 * rage * pulse} />

      {/* Pixel "!" exclamation mark popping on top-left */}
      <group position={[-0.78, 1.32 + Math.sin(frame * 0.5) * 0.08, 0.3]} scale={rage * pulse}>
        <mesh geometry={boxGeo} material={mats.yellow} position={[0, 0.16, 0]} scale={[0.11, 0.34, 0.11]} />
        <mesh geometry={boxGeo} material={mats.yellow} position={[0, -0.1, 0]} scale={[0.11, 0.11, 0.11]} />
      </group>

      {/* Rising pixel sparks & steam cubes */}
      {particles.map((pt, i) => {
        const life = ((frame * 0.045 + pt.off) % 1);
        const sc = Math.sin(life * Math.PI) * pt.sz * rage;
        if (sc <= 0.005) return null;
        return (
          <mesh
            key={i}
            geometry={boxGeo}
            material={mats[pt.col]}
            position={[pt.x0 + pt.vx * life, pt.y0 + pt.vy * life, pt.z0]}
            scale={[sc, sc, sc]}
          />
        );
      })}
    </group>
  );
};

/**
 * Right hero: Chunky Pixel-Voxel Clawd Coding at a 3D Pixel Laptop (NOT spinning!)
 * Smoothly loops: fast coding -> BUG hits -> furious keyboard slam + pixel rage particles -> resumes coding!
 */
const PixelClawdCoding: React.FC<{frame: number; duration: number}> = ({frame, duration}) => {
  // Bug rage window: frames 92 .. 176 (smooth ramp in/out)
  const isBug = frame >= 92 && frame <= 176;
  const rageIn = Math.min(1, Math.max(0, (frame - 92) / 8));
  const rageOut = Math.min(1, Math.max(0, (176 - frame) / 10));
  const rage = isBug ? Math.min(rageIn, rageOut) : 0;

  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({color: CLAUDE_ORANGE, roughness: 0.45, metalness: 0.08}),
      bodyRage: new THREE.MeshStandardMaterial({color: '#e8523a', emissive: '#7a1208', emissiveIntensity: 0.25, roughness: 0.4, metalness: 0.08}),
      dark: new THREE.MeshStandardMaterial({color: '#0e0d12', roughness: 0.3}),
      desk: new THREE.MeshStandardMaterial({color: '#252630', roughness: 0.55, metalness: 0.15}),
      deskEdge: new THREE.MeshStandardMaterial({color: '#3a3c4a', roughness: 0.45}),
      laptop: new THREE.MeshStandardMaterial({color: '#c8cdd6', roughness: 0.3, metalness: 0.35}),
      laptopDark: new THREE.MeshStandardMaterial({color: '#1b1d24', roughness: 0.4}),
      key: new THREE.MeshStandardMaterial({color: '#484c5c', roughness: 0.5}),
      keyHot: new THREE.MeshStandardMaterial({color: '#D97757', emissive: '#D97757', emissiveIntensity: 0.3}),
    }),
    []
  );

  // Laptop screen texture (updates cleanly on bug state & typing scroll)
  const screenTex = useMemo(() => makeScreenTex(isBug, frame), [isBug, Math.floor(frame / 4)]);

  // Typing / Rage slam motion
  const phase = (frame / duration) * Math.PI * 2;
  const shakeX = rage > 0.05 ? Math.sin(frame * 2.1) * 0.055 * rage : 0;
  const shakeY = rage > 0.05 ? Math.abs(Math.sin(frame * 1.4)) * 0.09 * rage : Math.sin(phase * 8) * 0.025;

  // Arm typing / furious slamming
  const armL_Y = isBug
    ? -0.05 + Math.sin(frame * 1.3) * 0.24 * rage
    : -0.18 + Math.sin(frame * 0.9) * 0.07;
  const armR_Y = isBug
    ? -0.05 + Math.sin(frame * 1.3 + 0.5) * 0.24 * rage
    : -0.18 + Math.sin(frame * 0.9 + Math.PI) * 0.07;

  const bodyMat = rage > 0.3 ? mats.bodyRage : mats.body;

  return (
    // Positioned cleanly on the right side, angled slightly toward the camera so both Clawd + laptop are super readable!
    <group position={[1.95, -0.35, 0]} rotation={[0.08, -0.38, 0]}>
      {/* ---- PIXEL CLAWD (facing forward-left toward laptop & viewer) ---- */}
      <group position={[0.15 + shakeX, 0.35 + shakeY, -0.32]}>
        {/* Main chunky pixel body (voxel blocks) */}
        <mesh geometry={boxGeo} material={bodyMat} position={[0, 0.28, 0]} scale={[1.65, 1.05, 0.85]} />
        {/* Pixel top ridge */}
        <mesh geometry={boxGeo} material={bodyMat} position={[0, 0.84, 0]} scale={[1.45, 0.1, 0.72]} />

        {/* Pixel Eyes (normal square vs angry furrowed brows) */}
        <mesh geometry={boxGeo} material={mats.dark} position={[-0.38, 0.42, 0.44]} scale={[0.2, 0.24, 0.06]} />
        <mesh geometry={boxGeo} material={mats.dark} position={[0.38, 0.42, 0.44]} scale={[0.2, 0.24, 0.06]} />

        {/* Angry pixel eyebrows when BUG hits */}
        {rage > 0.1 && (
          <>
            <mesh geometry={boxGeo} material={mats.dark} position={[-0.36, 0.58, 0.46]} rotation={[0, 0, -0.38]} scale={[0.32 * rage, 0.08, 0.06]} />
            <mesh geometry={boxGeo} material={mats.dark} position={[0.36, 0.58, 0.46]} rotation={[0, 0, 0.38]} scale={[0.32 * rage, 0.08, 0.06]} />
            {/* Angry pixel frown / gritted mouth */}
            <mesh geometry={boxGeo} material={mats.dark} position={[0, 0.12, 0.44]} scale={[0.42 * rage, 0.1, 0.06]} />
          </>
        )}

        {/* Stubby pixel arms reaching forward to type / slam the laptop! */}
        <group position={[-0.86, 0.02 + armL_Y, 0.34]}>
          <mesh geometry={boxGeo} material={bodyMat} scale={[0.28, 0.26, 0.62]} />
        </group>
        <group position={[0.86, 0.02 + armR_Y, 0.34]}>
          <mesh geometry={boxGeo} material={bodyMat} scale={[0.28, 0.26, 0.62]} />
        </group>

        {/* 4 stubby pixel legs sitting behind desk */}
        {[-0.56, -0.22, 0.22, 0.56].map((lx, i) => (
          <mesh key={i} geometry={boxGeo} material={bodyMat} position={[lx, -0.4, 0]} scale={[0.2, 0.36, 0.36]} />
        ))}

        {/* Pixel Rage Particles (💢, !, steam, sparks) */}
        <BugRageParticles rage={rage} frame={frame} />
      </group>

      {/* ---- PIXEL DESK ---- */}
      <group position={[0, -0.22, 0.45]}>
        <mesh geometry={boxGeo} material={mats.desk} position={[0, 0, 0]} scale={[2.45, 0.14, 1.15]} />
        <mesh geometry={boxGeo} material={mats.deskEdge} position={[0, 0.08, 0.54]} scale={[2.45, 0.04, 0.08]} />
        {/* Desk legs */}
        {[-1.08, 1.08].map((x) =>
          [-0.44, 0.44].map((z) => (
            <mesh key={`${x}_${z}`} geometry={boxGeo} material={mats.desk} position={[x, -0.52, z]} scale={[0.14, 0.96, 0.14]} />
          ))
        )}
      </group>

      {/* ---- 3D PIXEL LAPTOP (open, angled so screen + keyboard are clearly visible!) ---- */}
      <group position={[-0.08, -0.11, 0.52]} rotation={[0, 0.22, 0]}>
        {/* Laptop base / keyboard deck */}
        <mesh geometry={boxGeo} material={mats.laptop} position={[0, 0, 0]} scale={[1.22, 0.07, 0.84]} />
        {/* Pixel keyboard keys */}
        {[-0.36, -0.18, 0, 0.18, 0.36].map((kx, i) =>
          [-0.14, 0.04, 0.22].map((kz, j) => {
            const pressed = (frame + i * 3 + j * 5) % 9 === 0;
            return (
              <mesh
                key={`${i}_${j}`}
                geometry={boxGeo}
                material={pressed ? mats.keyHot : mats.key}
                position={[kx, pressed ? 0.032 : 0.046, kz - 0.05]}
                scale={[0.13, 0.03, 0.12]}
              />
            );
          })
        )}

        {/* Laptop lid / screen (tilted back, facing Clawd & viewer) */}
        <group position={[0, 0.42, 0.42]} rotation={[0.24, 0, 0]}>
          {/* Outer silver-grey shell */}
          <mesh geometry={boxGeo} material={mats.laptop} scale={[1.22, 0.82, 0.06]} />
          {/* Inner dark bezel */}
          <mesh geometry={boxGeo} material={mats.laptopDark} position={[0, 0, -0.025]} scale={[1.14, 0.74, 0.03]} />
          {/* Glowing pixel screen (facing -z toward Clawd, PLUS mirrored on +z? No, let's face +z or angle laptop so screen is clearly readable by viewer!) */}
          <mesh position={[0, 0, -0.044]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.04, 0.65]} />
            <meshBasicMaterial map={screenTex} />
          </mesh>
          {/* Cute glowing Claude mini-dot on the back of the laptop lid */}
          <mesh position={[0, 0, 0.038]}>
            <boxGeometry args={[0.16, 0.16, 0.015]} />
            <meshBasicMaterial color={isBug ? '#ff3b3b' : CLAUDE_ORANGE} />
          </mesh>
        </group>

        {/* Laptop screen glow light casting onto Clawd's face! */}
        <pointLight
          position={[0, 0.45, -0.35]}
          intensity={isBug ? 2.4 : 1.1}
          distance={3.2}
          color={isBug ? '#ff3333' : '#66dd88'}
        />
      </group>

      {/* Secondary floating pixel error monitor above-right during bug so viewer clearly sees the red ERR: BUG! screen */}
      {rage > 0.15 && (
        <group position={[0.92, 1.18, 0.45]} rotation={[0, 0.25, 0]} scale={0.68 * rage}>
          <mesh geometry={boxGeo} material={mats.laptopDark} scale={[1.38, 0.9, 0.06]} />
          <mesh position={[0, 0, 0.036]}>
            <planeGeometry args={[1.28, 0.8]} />
            <meshBasicMaterial map={screenTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Subtle floating dark-void sparks across the wide banner */
const BannerSparks: React.FC<{phase: number}> = ({phase}) => {
  const sparks = useMemo(() => {
    const arr: {x: number; y: number; z: number; sz: number; col: string}[] = [];
    for (let i = 0; i < 20; i++) {
      const h = (n: number) => {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
      };
      arr.push({
        x: (h(i * 1.9) - 0.5) * 9.5,
        y: (h(i * 3.1) - 0.5) * 4.4,
        z: -1.8 - h(i * 5.3) * 1.5,
        sz: 0.035 + h(i * 7.1) * 0.04,
        col: i % 3 === 0 ? '#FFE2CE' : CLAUDE_GLOW,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {sparks.map((s, i) => (
        <mesh
          key={i}
          geometry={boxGeo}
          position={[s.x, s.y + Math.sin(phase * 2 + i) * 0.15, s.z]}
          rotation={[0, phase * (i % 2 ? 1 : -1), 0]}
          scale={[s.sz, s.sz, s.sz]}
        >
          <meshBasicMaterial color={s.col} />
        </mesh>
      ))}
    </group>
  );
};

export const ClaudeBannerVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const phase = (frame / durationInFrames) * Math.PI * 2;

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      <ThreeCanvas
        width={width}
        height={height}
        gl={{antialias: true, alpha: false, powerPreference: 'high-performance'}}
        camera={{position: [0, 0.35, 7.6], fov: 34, near: 0.1, far: 100}}
      >
        <color attach="background" args={['#000000']} />

        {/* Clean studio lighting on pure black */}
        <ambientLight intensity={0.42} color="#ffdfd0" />
        <directionalLight position={[4, 6, 6]} intensity={2.4} color="#fff5eb" />
        <directionalLight position={[-6, 3, 4]} intensity={1.4} color="#ffcaa8" />
        <directionalLight position={[0, 4, -5]} intensity={2.0} color="#ff7e47" />

        {/* LEFT: Official 3D Claude Starburst spinning cleanly */}
        <SpinningClaudeIcon phase={phase} />

        {/* RIGHT: Pixel-voxel Clawd furiously coding at a laptop + bug rage! */}
        <PixelClawdCoding frame={frame} duration={durationInFrames} />

        <BannerSparks phase={phase} />

        <EffectComposer multisampling={4}>
          <Bloom
            intensity={0.42}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.35}
            mipmapBlur
          />
        </EffectComposer>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
