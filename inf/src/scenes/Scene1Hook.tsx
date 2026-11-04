import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {PhoneMockup3D} from "../components/PhoneMockup3D";
import {FONT_CODE} from "../fonts";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // 3D Screen Lift Animation (revealing internal circuits)
  const liftProgress = interpolate(frame, [80, 150, 260, 310], [0, 85, 85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dynamic 3D rotation of the phone
  const rotY = interpolate(frame, [0, 150, 350, 525], [-16, -2, 14, -10]);
  const rotX = interpolate(frame, [0, 150, 350, 525], [14, 18, 10, 14]);
  const phoneScale = backOut(clamp(frame / 20), 1.2) * 1.05;

  // Subtitle synchronization
  const sub1 = "Pernah kepikiran... bagaimana sebuah aplikasi dibuat?";
  const sub2 = "Aplikasi yang setiap hari kita sentuh, melewati perjalanan panjang sebelum siap digunakan.";
  const sub3 = "Di video ini, aku akan menunjukkan proses nyata di balik layar: membuat produk digital dari nol.";

  const currentSub = frame < 160 ? sub1 : frame < 360 ? sub2 : sub3;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(46, 59, 255, 0.25)" />

      <Header
        category="INFORMATIKA KELAS XII • MINI DOKUMENTER"
        line1="BEHIND THE SCENES"
        line2="Bikin Aplikasi dari Nol"
        tag="PRODUK DIGITAL"
      />

      {/* 3D Smartphone Display Area */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 30,
        }}
      >
        <PhoneMockup3D
          screenType="catalog"
          scale={phoneScale}
          rotateX={rotX}
          rotateY={rotY}
          liftScreenZ={liftProgress}
          activeProductIndex={0}
        />
      </div>

      {/* Floating 3D Callout when internals are exposed */}
      {liftProgress > 20 && (
        <div
          style={{
            position: "absolute",
            top: 680,
            right: 80,
            backgroundColor: "rgba(10, 15, 30, 0.9)",
            border: `2px solid ${COLORS.lime}`,
            padding: "12px 20px",
            borderRadius: 16,
            zIndex: 80,
            boxShadow: `0 12px 24px rgba(0,0,0,0.6), 0 0 16px rgba(215,255,62,0.3)`,
            transform: `scale(${interpolate(liftProgress, [20, 85], [0.8, 1])})`,
          }}
        >
          <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>
            ⚡ JEROAN APLIKASI
          </div>
          <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.white, marginTop: 4}}>
            Logic • UI Thread • SQLite Core
          </div>
        </div>
      )}

      {/* Subtitle Bar at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 60,
          right: 60,
          backgroundColor: "rgba(7, 11, 36, 0.9)",
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "18px 24px",
          borderRadius: 20,
          textAlign: "center",
          zIndex: 70,
          boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.white, lineHeight: 1.4}}>
          "{currentSub}"
        </div>
      </div>
    </div>
  );
};
