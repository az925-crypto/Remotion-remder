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
  // Phase 1 (0 - 94f): "Teknologi AI tidak dibangun dalam satu bahasa saja."
  // Phase 2 (94 - 246f): "Namun, Python membuat proses pengembangannya jauh lebih mudah diakses."

  const phase = frame < 94 ? 1 : 2;

  // Spring entrance for Brand Card
  const brandSpring = spring({
    frame: frame - 80,
    fps,
    config: {damping: 10, mass: 0.8},
  });

  // Languages spectrum spring
  const languagesSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Teknologi AI tidak dibangun dalam satu bahasa saja.",
        words: ["tidak dibangun", "satu bahasa saja"],
        label: "POLIGLOT TEKNOLOGI",
      };
    } else {
      return {
        text: "Namun, Python membuat proses pengembangannya jauh lebih mudah diakses.",
        words: ["Python", "jauh lebih mudah diakses"],
        label: "DEMOKRATISASI AI",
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
        line1="MASA DEPAN KECERDASAN BUATAN"
        line2="MULAI BELAJAR HARI INI"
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
        {/* Phase 1: Language Spectrum Pills */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            transform: `scale(${languagesSpring})`,
          }}
        >
          {[
            {name: "Python", role: "Interface & Model", color: COLORS.lime, active: true},
            {name: "C / C++", role: "Optimized Compute", color: COLORS.cyan, active: false},
            {name: "CUDA", role: "GPU Tensor Math", color: COLORS.orange, active: false},
            {name: "Rust / Julia", role: "High-Perf Research", color: COLORS.yellow, active: false},
          ].map((lang, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                backgroundColor: lang.active ? "rgba(215, 255, 62, 0.12)" : "rgba(10, 15, 38, 0.95)",
                border: `2px solid ${lang.active ? COLORS.lime : COLORS.stroke}`,
                borderRadius: 14,
                padding: "16px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 18,
                  color: lang.color,
                }}
              >
                {lang.name}
              </span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  color: COLORS.muted,
                }}
              >
                {lang.role}
              </span>
            </div>
          ))}
        </div>

        {/* Phase 2: TechLearn Brand Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 24,
            padding: "44px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
            transform: `scale(${brandSpring})`,
          }}
        >
          {/* TechLearn Logo Mark */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              backgroundColor: COLORS.lime,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_HEADLINE,
              fontSize: 34,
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
                fontSize: 48,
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
              "Learn Technology. Understand the Future."
            </p>
          </div>

          {/* Student Credit Badge */}
          <div
            style={{
              marginTop: 10,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: `1.5px solid ${COLORS.stroke}`,
              borderRadius: 30,
              padding: "10px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.white,
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              TUGAS AZZAM ALFARISY • KELAS 12P1B
            </span>
          </div>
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
