import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 170f): "Teknologi yang terasa instan di layar kita ternyata digerakkan oleh sistem yang sangat presisi di belakangnya."
  // Phase 2 (170 - 327f): "Pahami teknologinya, kuasai masa depan. Sampai jumpa di TechLearn berikutnya!"

  const phase = frame < 170 ? 1 : 2;

  // Spring entrance for Brand Card
  const brandSpring = spring({
    frame,
    fps,
    config: {damping: 10, mass: 0.8},
  });

  // Floating idle
  const idleY = Math.sin(frame * 0.08) * 6;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Teknologi yang terasa instan di layar kita ternyata digerakkan oleh sistem yang sangat presisi di belakangnya.",
        words: ["terasa instan", "sistem yang sangat presisi", "di belakangnya"],
        label: "KESIMPULAN AKHIR",
      };
    } else {
      return {
        text: "Pahami teknologinya, kuasai masa depan. Sampai jumpa di TechLearn berikutnya!",
        words: ["Pahami teknologinya", "kuasai masa depan", "TechLearn"],
        label: "PENUTUP",
      };
    }
  };

  const sub = getSub();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Background decorSeed={8} />

      <Header
        category="TECHLEARN • PENUTUP"
        line1="UNDERSTAND THE TECHNOLOGY"
        line2="BEHIND EVERYTHING"
        tag="CLOSING"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: 20,
        }}
      >
        {/* TechLearn Brand Card */}
        <div
          style={{
            transform: `scale(${brandSpring}) translateY(${idleY}px)`,
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 24,
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
          }}
        >
          {/* Brand Logo Emblem */}
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              backgroundColor: COLORS.lime,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_HEADLINE,
              fontSize: 38,
              color: COLORS.ink,
              fontWeight: 900,
            }}
          >
            TL
          </div>

          <div style={{display: "flex", flexDirection: "column", gap: 6}}>
            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 50,
                color: COLORS.white,
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              TechLearn
            </h1>
            <p
              style={{
                fontFamily: FONT_BODY,
                fontSize: 22,
                color: COLORS.lime,
                margin: 0,
                fontWeight: 600,
                fontStyle: "italic",
              }}
            >
              "Understand the Technology Behind Everything."
            </p>
          </div>

          {/* Student Credit Badge for Angga Dwi Arjuna */}
          <div
            style={{
              marginTop: 10,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: `1.5px solid ${COLORS.stroke}`,
              borderRadius: 30,
              padding: "12px 28px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 14,
                color: COLORS.white,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              TUGAS ANGGA DWI ARJUNA • KELAS 12P1B
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.muted,
              letterSpacing: "0.08em",
            }}
          >
            SMK INFORMATIKA — VIDEO PRODUKSI EDUKASI 2026
          </span>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subLabel={sub.label}
      />
    </div>
  );
};
