import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {PhoneMockup3D} from "../components/PhoneMockup3D";
import {FONT_HEADLINE, FONT_CODE} from "../fonts";

export const Scene7Testing: React.FC = () => {
  const frame = useCurrentFrame();

  const progress = clamp(frame / 200);

  const testStats = [
    {label: "FUNGSI UTAMA", value: "100%", status: "PASSED ✓"},
    {label: "RESPONSIVITAS", value: "60 FPS", status: "SMOOTH ✓"},
    {label: "SIMULASI KASIR", value: "50 Trx", status: "STABIL ✓"},
    {label: "DATA INTEGRITI", value: "0 Loss", status: "SECURE ✓"},
  ];

  // Subtitles
  const sub1 = "Setelah semua kode selesai, aplikasi wajib diuji secara menyeluruh.";
  const sub2 = "Kita mencoba simulasi transaksi cepat, memeriksa responsivitas di smartphone, dan memastikan tidak ada data hilang.";

  const currentSub = frame < 150 ? sub1 : sub2;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(6, 214, 160, 0.22)" />

      <Header
        category="FASE 05 • QUALITY ASSURANCE (QA) & PENGUJIAN"
        line1="UJI COBA APLIKASI"
        line2="Memastikan Kecepatan & Keamanan Data"
        tag="TESTING"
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
          gap: 28,
          zIndex: 30,
        }}
      >
        <PhoneMockup3D
          screenType="cart"
          scale={0.95}
          rotateX={10}
          rotateY={-10}
        />

        {/* 4-Stat Automated Test Bench Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            width: 720,
          }}
        >
          {testStats.map((item, idx) => (
            <div
              key={item.label}
              style={{
                backgroundColor: "#0B1130",
                border: `1.5px solid ${COLORS.stroke}`,
                borderRadius: 18,
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
              }}
            >
              <div>
                <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>
                  {item.label}
                </div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.white, marginTop: 2}}>
                  {item.value}
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(215, 255, 62, 0.15)",
                  color: COLORS.lime,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  fontWeight: 900,
                  padding: "6px 12px",
                  borderRadius: 8,
                }}
              >
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Stepper activeStep={5} />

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
