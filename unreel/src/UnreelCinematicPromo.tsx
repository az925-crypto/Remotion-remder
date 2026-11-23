import React, { useEffect, useMemo, useRef } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import * as THREE from "three";

/**
 * ============================================================================
 * UNREEL x PISANH — 3D CINEMATIC REMOTION PROMO (1080x1920, 30fps, 71.5s)
 * ============================================================================
 * 100% Deterministic (`useCurrentFrame()` only — ZERO `useFrame()`).
 * Menggunakan karakter 3D chibi Pisanh (`public/pisanh_highpoly.glb`),
 * custom GLSL starry sky + refractive window glass, serta UI Unreel prosedural
 * live yang diproyeksikan langsung ke layar HP 3D (tanpa screenshot).
 *
 * Setup:
 * 1. npm i @remotion/three three @types/three @react-three/fiber @react-three/drei @react-three/postprocessing postprocessing
 * 2. Taruh `pisanh_highpoly.glb` dan audio VO `vo-unreel.mp3` di folder `public/`
 * 3. Daftarkan `<Composition id="UnreelCinematicPromo" component={UnreelCinematicPromo} durationInFrames={2145} fps={30} width={1080} height={1920} />` di `src/Root.tsx`
 * ============================================================================
 */

export const TOTAL_FRAMES = 2145;

const SCENES = [
  { id: 1,  start: 0,    end: 132,  vo: "Sudah lewat jam dua pagi, tapi masih ada satu kamar yang belum tidur." },
  { id: 2,  start: 132,  end: 212,  vo: "Cuma lima menit lagi kok, pikir Pisanh." },
  { id: 3,  start: 212,  end: 339,  vo: "Satu video pendek malah berubah jadi lima puluh tanpa terasa." },
  { id: 4,  start: 339,  end: 453,  vo: "Sampai akhirnya matanya benar-benar menyerah." },
  { id: 5,  start: 453,  end: 512,  vo: "Lalu pagi datang terlalu cepat!" },
  { id: 6,  start: 512,  end: 599,  vo: "Dia lari keluar rumah, sudah telat berangkat sekolah." },
  { id: 7,  start: 599,  end: 708,  vo: "Di kelas, begadang semalam langsung menagih akibatnya." },
  { id: 8,  start: 708,  end: 777,  vo: "Dan gurunya jelas nggak tinggal diam." },
  { id: 9,  start: 777,  end: 887,  vo: "Pulang kelas, Pisanh nemu satu tautan yang nawarin jalan keluar." },
  { id: 10, start: 887,  end: 1025, vo: "Cuma APK dua megabyte, dan sudah terverifikasi bersih di VirusTotal." },
  { id: 11, start: 1025, end: 1159, vo: "Di dalam Unreel, dia langsung aktifin perlindungan untuk empat platform sekaligus." },
  { id: 12, start: 1159, end: 1271, vo: "Begitu buka feed Reels, Unreel langsung memblokirnya seketika." },
  { id: 13, start: 1271, end: 1394, vo: "Mau cek pesan? Switch Tab kasih lima detik buat langsung pindah ke DM." },
  { id: 14, start: 1394, end: 1507, vo: "Setiap distraksi yang dicegah langsung tercatat aman di perangkatnya." },
  { id: 15, start: 1507, end: 1643, vo: "Fitur Insights nunjukin persis jam berapa kebiasaan scroll paling memuncak." },
  { id: 16, start: 1643, end: 1765, vo: "Malam itu, Pisanh taruh HP lebih awal dan tidur tepat waktu." },
  { id: 17, start: 1765, end: 1855, vo: "Mulai gratis tanpa login, nggak perlu bikin akun." },
  { id: 18, start: 1855, end: 2024, vo: "Atau buka semua empat platform selamanya, cuma dua puluh sembilan ribu sekali bayar lewat QRIS." },
  { id: 19, start: 2024, end: 2145, vo: "Unreel. Keep the apps. Lose the feed." },
];

const SKY_VERT = `
  varying vec3 vPos;
  void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const SKY_FRAG = `
  varying vec3 vPos;
  uniform float uTime;
  uniform float uDayMix;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  void main() {
    float h = clamp(vPos.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 nightCol = mix(vec3(0.025, 0.045, 0.12), vec3(0.01, 0.02, 0.06), h);
    vec3 dayCol = mix(vec3(0.99, 0.75, 0.48), vec3(0.30, 0.58, 0.90), pow(h, 0.7));
    vec3 col = mix(nightCol, dayCol, uDayMix);
    vec3 pGrid = vPos * 110.0;
    vec3 cell = floor(pGrid);
    vec3 fCell = fract(pGrid) - 0.5;
    float s = hash(cell);
    if (s > 0.985 && vPos.y > 0.02) {
      float pt = smoothstep(0.18, 0.02, length(fCell));
      col += vec3(0.88, 0.95, 1.0) * pt * (0.6 + 0.4 * sin(uTime * 3.0 + s * 60.0)) * (1.0 - uDayMix);
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Live Procedural Unreel UI Canvas Renderer (Zero Screenshots, Zero Brand Logos)
function drawUnreelScreen(ctx: CanvasRenderingContext2D, frame: number) {
  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  const silkBg = () => {
    const t = frame * 0.03;
    ctx.fillStyle = "#04060C"; ctx.fillRect(0, 0, 540, 1140);
    [[270 + Math.cos(t) * 110, 260 + Math.sin(t * 0.8) * 80, 260, "rgba(30,120,220,0.34)"],
     [160 + Math.sin(t * 0.7) * 90, 680 + Math.cos(t) * 100, 240, "rgba(14,165,233,0.26)"]].forEach(([ox, oy, r, col]) => {
      const g = ctx.createRadialGradient(ox as number, oy as number, 10, ox as number, oy as number, r as number);
      g.addColorStop(0, col as string); g.addColorStop(1, "rgba(4,6,12,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 1140);
    });
  };
  const glass = (x: number, y: number, w: number, h: number, r = 28, hi = false) => {
    rr(x, y, w, h, r);
    ctx.fillStyle = hi ? "rgba(56,189,248,0.14)" : "rgba(255,255,255,0.06)"; ctx.fill();
    ctx.lineWidth = hi ? 2.5 : 1.5;
    ctx.strokeStyle = hi ? "rgba(56,189,248,0.68)" : "rgba(255,255,255,0.14)"; ctx.stroke();
  };

  if (frame < 453) {
    const g = ctx.createLinearGradient(0, 0, 540, 1140);
    g.addColorStop(0, "#312e81"); g.addColorStop(1, "#be185d");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 1140);
    ctx.fillStyle = "rgba(255,255,255,0.88)"; ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Short Video Feed", 32, 72);
    return;
  }

  silkBg();
  ctx.textAlign = "center";
  if (frame < 1025) {
    const p = Math.max(0, Math.min(1, (frame - 900) / 65));
    ctx.fillStyle = "#ffffff"; ctx.font = '700 48px "Space Grotesk", sans-serif'; ctx.fillText("UNREEL", 270, 220);
    glass(40, 320, 460, 320, 32, true);
    ctx.fillStyle = "#38bdf8"; ctx.font = '700 24px "Space Grotesk", sans-serif';
    ctx.fillText("~2 MB APK · VirusTotal 0/67 Clean", 270, 440);
    rr(70, 490, Math.max(20, 400 * p), 18, 9); ctx.fillStyle = "#38bdf8"; ctx.fill();
  } else if (frame < 1159) {
    const local = frame - 1025;
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff"; ctx.font = '700 36px "Space Grotesk", sans-serif'; ctx.fillText("UNREEL", 36, 98);
    ["YouTube Shorts", "Instagram Reels & Explore", "TikTok Feed", "Facebook Reels"].forEach((name, i) => {
      const y = 410 + i * 144; const on = local > 15 + i * 18;
      glass(32, y, 476, 122, 26, on);
      ctx.fillStyle = "#ffffff"; ctx.font = '700 23px "Plus Jakarta Sans", sans-serif'; ctx.fillText(name, 58, y + 66);
      rr(404, y + 40, 80, 44, 22); ctx.fillStyle = on ? "#0ea5e9" : "rgba(255,255,255,0.16)"; ctx.fill();
    });
  } else if (frame < 1271) {
    glass(40, 320, 460, 440, 34, true);
    ctx.fillStyle = "#ffffff"; ctx.font = '700 40px "Space Grotesk", sans-serif'; ctx.fillText("FEED INTERCEPTED", 270, 470);
    ctx.fillStyle = "#38bdf8"; ctx.font = '700 22px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Switch Tab (5s)", 270, 660);
  } else if (frame < 1394) {
    ctx.textAlign = "left"; ctx.fillStyle = "#ffffff"; ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Direct Messages", 36, 96);
    glass(28, 160, 484, 116, 24, true);
    ctx.fillStyle = "#e2e8f0"; ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Study Group · Notes ready!", 56, 226);
  } else if (frame < 1507) {
    const bumped = frame - 1394 > 34;
    glass(32, 160, 476, 320, 32, bumped);
    ctx.fillStyle = "#ffffff"; ctx.font = '700 124px "Space Grotesk", sans-serif'; ctx.fillText(bumped ? "7" : "6", 270, 312);
    ctx.fillStyle = "#cbd5e1"; ctx.font = '600 22px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Distractions blocked today", 270, 366);
  } else if (frame < 1643) {
    ctx.textAlign = "left"; ctx.fillStyle = "#ffffff"; ctx.font = '700 36px "Space Grotesk", sans-serif'; ctx.fillText("INSIGHTS", 36, 98);
    glass(32, 720, 476, 220, 30, true);
    ctx.fillStyle = "#38bdf8"; ctx.font = '700 22px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Peak Urge Hour", 64, 774);
    ctx.fillStyle = "#ffffff"; ctx.font = '700 50px "Space Grotesk", sans-serif'; ctx.fillText("08:00 – 10:00", 64, 848);
  } else if (frame < 1855) {
    glass(36, 250, 468, 540, 36, true);
    ctx.fillStyle = "#ffffff"; ctx.font = '700 92px "Space Grotesk", sans-serif'; ctx.fillText("Rp0", 270, 460);
    ctx.fillStyle = "#cbd5e1"; ctx.font = '700 26px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Free · No Login Required", 270, 540);
  } else if (frame < 2024) {
    glass(36, 230, 468, 600, 36, true);
    ctx.fillStyle = "#ffffff"; ctx.font = '700 72px "Space Grotesk", sans-serif'; ctx.fillText("Rp29,000", 270, 420);
    ctx.fillStyle = "#38bdf8"; ctx.font = '700 23px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Pro Lifetime · One-Time QRIS", 270, 480);
  } else {
    ctx.fillStyle = "#ffffff"; ctx.font = '700 68px "Space Grotesk", sans-serif'; ctx.fillText("UNREEL", 270, 540);
    ctx.fillStyle = "#38bdf8"; ctx.font = '600 24px "Plus Jakarta Sans", sans-serif'; ctx.fillText("Keep the apps. Lose the feed.", 270, 598);
  }
  ctx.textAlign = "left";
}

const UnreelWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const { scene: pisanhGLB } = useGLTF(staticFile("pisanh_highpoly.glb"));

  const skyUniforms = useMemo(() => ({ uTime: { value: 0 }, uDayMix: { value: 0 } }), []);
  const { screenTex, uiCtx } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 540; c.height = 1140;
    const context = c.getContext("2d")!;
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    return { screenTex: tex, uiCtx: context };
  }, []);

  const sc = SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1];
  const local = frame - sc.start;
  const dur = sc.end - sc.start;
  const moveT = interpolate(local, [0, Math.max(1, dur - 32)], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: "clamp",
  });

  useEffect(() => {
    skyUniforms.uTime.value = frame / 30;
    skyUniforms.uDayMix.value = sc.id >= 5 && sc.id <= 8 ? 1 : 0;
    drawUnreelScreen(uiCtx, frame);
    screenTex.needsUpdate = true;

    // Animate Pisanh GLB nodes deterministically
    const head = pisanhGLB.getObjectByName("Head");
    const torso = pisanhGLB.getObjectByName("Torso");
    const leftArm = pisanhGLB.getObjectByName("LeftArm");
    const rightArm = pisanhGLB.getObjectByName("RightArm");
    const leftEye = pisanhGLB.getObjectByName("LeftEye");
    const rightEye = pisanhGLB.getObjectByName("RightEye");
    const leftLeg = pisanhGLB.getObjectByName("LeftLeg");
    const rightLeg = pisanhGLB.getObjectByName("RightLeg");

    if (head) head.rotation.set(0, 0, 0);
    if (torso) torso.rotation.set(0, 0, 0);
    if (leftArm) leftArm.rotation.set(0, 0, 0.18);
    if (rightArm) rightArm.rotation.set(0, 0, -0.18);
    if (leftEye) leftEye.scale.set(1, 1, 1);
    if (rightEye) rightEye.scale.set(1, 1, 1);
    if (leftLeg) leftLeg.visible = true;
    if (rightLeg) rightLeg.visible = true;

    if (sc.id === 2 || sc.id === 3 || sc.id === 4 || sc.id === 16) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (leftEye) leftEye.scale.y = sc.id === 4 || sc.id === 16 ? 0.14 : 0.55;
      if (rightEye) rightEye.scale.y = sc.id === 4 || sc.id === 16 ? 0.14 : 0.55;
      if (rightArm) rightArm.rotation.set(-1.15, 0, -0.32);
      if (leftArm) leftArm.rotation.set(-1.05 + Math.sin(local * 0.35) * 0.14, 0, 0.32);
    } else if (sc.id === 5) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (leftArm) leftArm.rotation.set(-2.1, 0, 0.45);
      if (rightArm) rightArm.rotation.set(-2.1, 0, -0.45);
    } else if (sc.id === 19) {
      if (torso) torso.rotation.y = 0.16;
      if (head) head.rotation.y = -0.14;
      if (leftArm) leftArm.rotation.set(-1.35, 0, 0.28);
      if (rightArm) rightArm.rotation.set(-0.6, 0, 0.32);
    }

    // Verified Camera Choreography (smooth move -> HOLD >= 1s)
    if (sc.id === 1) {
      camera.position.set(
        interpolate(moveT, [0, 1], [1.4, 0]),
        interpolate(moveT, [0, 1], [2.2, 2.75]),
        interpolate(moveT, [0, 1], [14.5, 4.8])
      );
      camera.lookAt(0, 2.75, 1.8);
    } else if (sc.id >= 10 && sc.id <= 15) {
      camera.position.set(0, 0, interpolate(moveT, [0, 1], [2.75, 2.48]));
      camera.lookAt(0, 0, 0);
    } else if (sc.id === 19) {
      camera.position.set(0, 0.45, interpolate(moveT, [0, 1], [3.65, 4.15]));
      camera.lookAt(0, 0.3, 0);
    } else {
      camera.position.set(0.65, 1.78, interpolate(moveT, [0, 1], [3.1, 2.55]));
      camera.lookAt(0.25, 1.28, -0.5);
    }
  }, [frame, local, sc.id, moveT, camera, pisanhGLB, skyUniforms, uiCtx, screenTex]);

  const showHouse = sc.id === 1 || sc.id === 6;
  const showPisanh = sc.id !== 1 && !(sc.id >= 10 && sc.id <= 15) && sc.id !== 17 && sc.id !== 18;
  const showPhone = sc.id === 2 || sc.id === 3 || sc.id === 4 || (sc.id >= 9 && sc.id <= 15) || sc.id >= 17;

  return (
    <>
      <hemisphereLight args={["#cbd5e1", "#0f172a", sc.id >= 5 && sc.id <= 8 ? 0.95 : 0.45]} />
      <directionalLight position={[4, 7, 5]} intensity={sc.id >= 5 && sc.id <= 8 ? 1.35 : 0.75} castShadow />

      <mesh>
        <sphereGeometry args={[55, 32, 24]} />
        <shaderMaterial side={THREE.BackSide} uniforms={skyUniforms} vertexShader={SKY_VERT} fragmentShader={SKY_FRAG} />
      </mesh>

      {showHouse && (
        <group>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[18, 48]} />
            <meshStandardMaterial color="#132a1b" roughness={0.95} />
          </mesh>
          <mesh position={[0, 1.9, 0]}>
            <boxGeometry args={[4.4, 3.8, 3.6]} />
            <meshStandardMaterial color="#334155" roughness={0.85} />
          </mesh>
          <mesh position={[0, 4.72, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[3.6, 1.85, 4]} />
            <meshStandardMaterial color="#1e293b" roughness={0.78} />
          </mesh>
          <mesh position={[0, 2.75, 1.82]}>
            <planeGeometry args={[1.25, 1.1]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2.0} />
          </mesh>
        </group>
      )}

      {showPisanh && (
        <primitive
          object={pisanhGLB as THREE.Group}
          position={sc.id === 19 ? [-0.54, -0.45, 0.15] : [-0.08, 0.35, -0.58]}
          rotation={sc.id === 19 ? [0, 0.26, 0] : [0, 0, 0]}
        />
      )}

      {showPhone && (
        <group
          position={sc.id === 19 ? [0.48, 0.36, -0.05] : [0, 0, 0]}
          rotation={sc.id === 19 ? [0, -0.22, 0] : [0, 0, 0]}
          scale={sc.id === 19 ? 0.76 : 1.0}
        >
          <mesh>
            <boxGeometry args={[0.76, 1.54, 0.065]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.75} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.7, 1.48]} />
            <meshBasicMaterial map={screenTex} />
          </mesh>
        </group>
      )}

      <EffectComposer>
        <Bloom luminanceThreshold={0.85} intensity={0.55} mipmapBlur />
        <Vignette eskil={false} offset={0.22} darkness={0.55} />
        <Noise opacity={0.03} />
      </EffectComposer>
    </>
  );
};

export const UnreelCinematicPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const sc = SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060C", fontFamily: "Plus Jakarta Sans, sans-serif" }}>
      <Audio src={staticFile("vo-unreel.mp3")} />
      <ThreeCanvas width={width} height={height} camera={{ fov: 36 }}>
        <UnreelWorld3D />
      </ThreeCanvas>

      {sc.id === 19 && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 260, pointerEvents: "none" }}>
          <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 84, fontWeight: 700, letterSpacing: 18, color: "#fff" }}>UNREEL</div>
          <div style={{ fontSize: 32, color: "#38bdf8", fontWeight: 600, marginTop: 8 }}>Keep the apps. Lose the feed.</div>
          <div style={{ fontSize: 22, color: "#94a3b8", marginTop: 18, letterSpacing: 4 }}>BuildWithZ · @BWZazm</div>
        </AbsoluteFill>
      )}

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", padding: 54, pointerEvents: "none" }}>
        <div style={{ background: "rgba(4,6,12,0.82)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 22, padding: "20px 32px", textAlign: "center", maxWidth: "92%" }}>
          <span style={{ color: "#ffffff", fontSize: 32, fontWeight: 600 }}>“{sc.vo}”</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
