import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {PhoneMockup3D} from "../components/PhoneMockup3D";
import {Terminal3D} from "../components/Terminal3D";
import {FONT_CODE} from "../fonts";

export const Scene6Debugging: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1 (0-180): Crash occurs (phone freezes, error screen)
  // Phase 2 (180-360): Terminal slides in with red error
  // Phase 3 (360-510): Bug fixed, terminal turns green, phone unfreezes
  const isFixed = frame >= 360;
  const terminalOffset = interpolate(frame, [140, 200], [500, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const terminalLines = isFixed
    ? [
        {prefix: "$", text: "npm test -- KasirLogic.test.ts", color: COLORS.white},
        {prefix: "PASS", text: "src/logic/KasirLogic.test.ts (4 tests passed)", color: COLORS.lime},
        {prefix: "✓", text: "calculateTotal() handles undefined price safely", color: COLORS.lime},
        {prefix: "✓", text: "Zero negative balance crash resolved", color: COLORS.lime},
        {prefix: "STATE:", text: "Hot Reload Complete • App Running Normal", color: COLORS.cyan},
      ]
    : [
        {prefix: "$", text: "npm start", color: COLORS.white},
        {prefix: "FATAL", text: "TypeError: Cannot read properties of undefined (reading 'price')", color: COLORS.error},
        {prefix: "AT", text: "calculateTotal (KasirLogic.ts:3:44)", color: COLORS.error},
        {prefix: "WARN", text: "Render process frozen! Total balance: NaN / Negative", color: COLORS.error},
      ];

  // Subtitles
  const sub1 = "Tentu saja prosesnya tidak selalu berjalan lancar.";
  const sub2 = "Layar tiba-tiba freeze, dan perhitungan total belanjaan sempat meleset.";
  const sub3 = "Di sinilah seni debugging: membaca pesan error di terminal, melacak penyebab masalah, dan memperbaiki kodenya.";

  const currentSub = frame < 120 ? sub1 : frame < 280 ? sub2 : sub3;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background
        glowColor={isFixed ? "rgba(215, 255, 62, 0.2)" : "rgba(255, 77, 109, 0.28)"}
      />

      <Header
        category="FASE 04 • DEBUGGING & TROUBLESHOOTING"
        line1={isFixed ? "ERROR TERSELESAIKAN" : "MENGHADAPI ERROR"}
        line2={isFixed ? "Aplikasi Berjalan Stabil Kembali" : "Seni Melacak & Memperbaiki Bug"}
        tag={isFixed ? "FIXED" : "DEBUGGING"}
      />

      {/* Center 3D Showcase */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 50,
          right: 50,
          height: 1020,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 30,
        }}
      >
        {frame < 220 ? (
          <PhoneMockup3D
            screenType="error"
            scale={1.05}
            rotateX={12}
            rotateY={-12}
            freezeGlitch={!isFixed}
          />
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              transform: `translateY(${terminalOffset}px)`,
            }}
          >
            <Terminal3D
              title={isFixed ? "Terminal • Vitest Success" : "Terminal • Error Exception"}
              lines={terminalLines}
              scale={1.05}
              rotateX={10}
              rotateY={-8}
            />

            {/* Status Indicator Pill */}
            <div
              style={{
                backgroundColor: isFixed ? "rgba(215, 255, 62, 0.15)" : "rgba(255, 77, 109, 0.18)",
                border: `2px solid ${isFixed ? COLORS.lime : COLORS.error}`,
                borderRadius: 16,
                padding: "12px 24px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{fontSize: 20}}>{isFixed ? "✅" : "🛠️"}</span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 700,
                  color: isFixed ? COLORS.lime : COLORS.error,
                }}
              >
                {isFixed
                  ? "KODE TELAH DIPERBAIKI (NULL-SAFE CHECK BERHASIL)"
                  : "PROSES PELACAKAN ERROR DI TERMINAL"}
              </span>
            </div>
          </div>
        )}
      </div>

      <Stepper activeStep={4} />

      {/* Subtitle Bar at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 60,
          right: 60,
          backgroundColor: "rgba(7, 11, 36, 0.9)",
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "16px 24px",
          borderRadius: 20,
          textAlign: "center",
          zIndex: 70,
        }}
      >
        <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.white}}>
          "{currentSub}"
        </div>
      </div>
    </div>
  );
};
