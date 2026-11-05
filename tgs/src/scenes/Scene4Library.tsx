import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene4Library: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 115f): "Alasan kedua adalah ekosistem library yang sangat besar."
  // Phase 2 (115 - 198f): "Pengembang tidak harus membuat semuanya dari enol."
  // Phase 3 (198 - 285f): "Ada TensorFlow dan PyTorch untuk deep learning,"
  // Phase 4 (285 - 396f): "serta scikit-learn untuk berbagai algoritma Machine Learning."

  // Card entrances with crisp springs
  const tfSpring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  const torchSpring = spring({
    frame: frame - 45,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  const sklearnSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Hub connection progress (Phase 3 & 4: frame 198+)
  const hubSpring = spring({
    frame: frame - 190,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Active highlights synced to speech
  const isTfHighlight = frame >= 198 && frame < 245;
  const isTorchHighlight = frame >= 240 && frame < 285;
  const isSklearnHighlight = frame >= 285 && frame < 370;

  // Idle oscillations for visual life
  const tfFloat = Math.sin(frame * 0.07) * 4;
  const torchFloat = Math.sin(frame * 0.07 + 2) * 4;
  const sklearnFloat = Math.sin(frame * 0.07 + 4) * 4;

  const getSub = () => {
    if (frame < 115) {
      return {
        text: "Alasan kedua adalah ekosistem library yang sangat besar.",
        words: ["ekosistem library", "sangat besar"],
        label: "KEUNGGULAN #2 • EKOSISTEM",
      };
    } else if (frame < 198) {
      return {
        text: "Pengembang tidak harus membuat semuanya dari nol.",
        words: ["tidak harus", "dari nol"],
        label: "HEMAT WAKTU & BIAYA",
      };
    } else if (frame < 285) {
      return {
        text: "Ada TensorFlow dan PyTorch untuk deep learning,",
        words: ["TensorFlow", "PyTorch", "deep learning"],
        label: "DEEP LEARNING SUITE",
      };
    } else {
      return {
        text: "serta scikit-learn untuk berbagai algoritma Machine Learning.",
        words: ["scikit-learn", "Machine Learning"],
        label: "MACHINE LEARNING SUITE",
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
      <Background decorSeed={4} />

      <Header
        category="ALASAN #2 • EKOSISTEM AI"
        line1="LIBRARY SIAP PAKAI"
        line2="TANPA MULAI DARI NOL"
        tag="FRAMEWORKS"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginTop: 20,
        }}
      >
        {/* 3 Prominent Library Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Card 1: TensorFlow */}
          <div
            style={{
              backgroundColor: isTfHighlight ? "rgba(255, 109, 0, 0.12)" : "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${isTfHighlight ? COLORS.orange : COLORS.stroke}`,
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${tfSpring}) translateY(${tfFloat}px)`,
              transition: "border 0.2s, background-color 0.2s",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 18}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  backgroundColor: COLORS.orange,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 26,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                TF
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 4}}>
                <div style={{display: "flex", alignItems: "center", gap: 10}}>
                  <span
                    style={{
                      fontFamily: FONT_HEADLINE,
                      fontSize: 24,
                      color: COLORS.white,
                    }}
                  >
                    TensorFlow
                  </span>
                  <span
                    style={{
                      backgroundColor: "rgba(255, 109, 0, 0.2)",
                      border: `1px solid ${COLORS.orange}`,
                      color: COLORS.orange,
                      fontFamily: FONT_CODE,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Google Brain
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 15,
                    color: COLORS.muted,
                  }}
                >
                  Deep Learning skala produksi, Neural Networks, & Deployment Mobile/Server
                </span>
              </div>
            </div>

            {/* Neural Net Mini Visual */}
            <div
              style={{
                width: 90,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                borderRadius: 8,
                border: `1px solid ${COLORS.stroke}`,
                padding: "0 10px",
              }}
            >
              <svg width="70" height="30" viewBox="0 0 70 30">
                {/* 3 input nodes */}
                <circle cx="10" cy="6" r="3" fill={COLORS.orange} />
                <circle cx="10" cy="15" r="3" fill={COLORS.orange} />
                <circle cx="10" cy="24" r="3" fill={COLORS.orange} />
                {/* 2 hidden nodes */}
                <circle cx="35" cy="10" r="3" fill={COLORS.yellow} />
                <circle cx="35" cy="20" r="3" fill={COLORS.yellow} />
                {/* 1 output node */}
                <circle cx="60" cy="15" r="4" fill={COLORS.lime} />
                {/* connections */}
                <line x1="10" y1="6" x2="35" y2="10" stroke={COLORS.stroke} strokeWidth="1" />
                <line x1="10" y1="15" x2="35" y2="10" stroke={COLORS.stroke} strokeWidth="1" />
                <line x1="10" y1="24" x2="35" y2="20" stroke={COLORS.stroke} strokeWidth="1" />
                <line x1="35" y1="10" x2="60" y2="15" stroke={COLORS.lime} strokeWidth="1.5" />
                <line x1="35" y1="20" x2="60" y2="15" stroke={COLORS.lime} strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          {/* Card 2: PyTorch */}
          <div
            style={{
              backgroundColor: isTorchHighlight ? "rgba(0, 229, 255, 0.12)" : "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${isTorchHighlight ? COLORS.cyan : COLORS.stroke}`,
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${torchSpring}) translateY(${torchFloat}px)`,
              transition: "border 0.2s, background-color 0.2s",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 18}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  backgroundColor: COLORS.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 26,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                PT
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 4}}>
                <div style={{display: "flex", alignItems: "center", gap: 10}}>
                  <span
                    style={{
                      fontFamily: FONT_HEADLINE,
                      fontSize: 24,
                      color: COLORS.white,
                    }}
                  >
                    PyTorch
                  </span>
                  <span
                    style={{
                      backgroundColor: "rgba(0, 229, 255, 0.2)",
                      border: `1px solid ${COLORS.cyan}`,
                      color: COLORS.cyan,
                      fontFamily: FONT_CODE,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Meta AI & Riset
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 15,
                    color: COLORS.muted,
                  }}
                >
                  Favorit akademisi & peneliti AI, komputasi Tensor & autograd dinamis
                </span>
              </div>
            </div>

            {/* Tensor Grid Mini Visual */}
            <div
              style={{
                width: 90,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                borderRadius: 8,
                border: `1px solid ${COLORS.stroke}`,
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.cyan,
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              [3, 512, 512]
            </div>
          </div>

          {/* Card 3: Scikit-learn */}
          <div
            style={{
              backgroundColor: isSklearnHighlight ? "rgba(215, 255, 62, 0.12)" : "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${isSklearnHighlight ? COLORS.lime : COLORS.stroke}`,
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${sklearnSpring}) translateY(${sklearnFloat}px)`,
              transition: "border 0.2s, background-color 0.2s",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 18}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  backgroundColor: COLORS.lime,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 26,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                SK
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 4}}>
                <div style={{display: "flex", alignItems: "center", gap: 10}}>
                  <span
                    style={{
                      fontFamily: FONT_HEADLINE,
                      fontSize: 24,
                      color: COLORS.white,
                    }}
                  >
                    Scikit-Learn
                  </span>
                  <span
                    style={{
                      backgroundColor: "rgba(215, 255, 62, 0.2)",
                      border: `1px solid ${COLORS.lime}`,
                      color: COLORS.lime,
                      fontFamily: FONT_CODE,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Classic ML
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 15,
                    color: COLORS.muted,
                  }}
                >
                  Klasifikasi, regresi, random forest, clustering, & preprocessing data
                </span>
              </div>
            </div>

            {/* Decision boundary mini visual */}
            <div
              style={{
                width: 90,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                borderRadius: 8,
                border: `1px solid ${COLORS.stroke}`,
              }}
            >
              <svg width="70" height="30" viewBox="0 0 70 30">
                <circle cx="15" cy="8" r="2.5" fill={COLORS.cyan} />
                <circle cx="25" cy="12" r="2.5" fill={COLORS.cyan} />
                <circle cx="18" cy="20" r="2.5" fill={COLORS.cyan} />
                <line x1="35" y1="2" x2="35" y2="28" stroke={COLORS.lime} strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="48" cy="10" r="2.5" fill={COLORS.orange} />
                <circle cx="55" cy="18" r="2.5" fill={COLORS.orange} />
                <circle cx="45" cy="24" r="2.5" fill={COLORS.orange} />
              </svg>
            </div>
          </div>
        </div>

        {/* Central Convergence Hub: PYTHON AI ECOSYSTEM */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${frame >= 285 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 18,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${hubSpring})`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 16}}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                backgroundColor: COLORS.lime,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 22,
                color: COLORS.ink,
              }}
            >
              Py
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <span
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 20,
                  color: COLORS.white,
                  letterSpacing: "-0.01em",
                }}
              >
                PYTHON AI ECOSYSTEM
              </span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  color: COLORS.lime,
                }}
              >
                Semua terhubung dalam 1 bahasa tunggal
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(215, 255, 62, 0.15)",
              border: `1px solid ${COLORS.lime}`,
              borderRadius: 20,
              padding: "6px 16px",
              fontFamily: FONT_CODE,
              fontSize: 13,
              fontWeight: 800,
              color: COLORS.lime,
            }}
          >
            ⚡ 500,000+ PyPI Packages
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
