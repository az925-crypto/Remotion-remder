import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene0Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // 0.00s - 2.74s (0 - 95f): "Assalamualaikum warahmatullahi wabarakatuh."
  // 3.15s - 6.34s (95 - 210f): "Ini tugas Angga Dwi Arjuna, kelas 12P 1B."
  // 7.00s - 9.79s (210 - 310f): "Apa yang sebenarnya terjadi saat kamu membuka website?"

  const phase = frame < 95 ? 1 : frame < 210 ? 2 : 3;

  // Springs for smooth transitions
  const salamSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6},
  });

  const cardSpring = spring({
    frame: frame - 95,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  const titleSpring = spring({
    frame: frame - 210,
    fps,
    config: {damping: 10, mass: 0.8},
  });

  // 3D Card tilt physics
  const tiltProgress = interpolate(frame, [95, 140, 205], [12, -4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Idle floating
  const idleY = Math.sin(frame * 0.08) * 8;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Assalamualaikum warahmatullahi wabarakatuh.",
        words: ["Assalamualaikum"],
        label: "PEMBUKAAN",
      };
    } else if (phase === 2) {
      return {
        text: "Ini tugas Angga Dwi Arjuna, kelas 12P 1B.",
        words: ["Angga Dwi Arjuna", "12P 1B"],
        label: "IDENTITAS SISWA",
      };
    } else {
      return {
        text: "Apa yang sebenarnya terjadi saat kamu membuka website?",
        words: ["apa yang sebenarnya terjadi", "membuka website"],
        label: "TOPIK PEMBELAJARAN",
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
      <Background decorSeed={0} />

      {/* Top Meta Bar */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 50,
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 10}}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: COLORS.lime,
            }}
          />
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 18,
              color: COLORS.white,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            TECHLEARN • INFORMATIKA
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(215, 255, 62, 0.15)",
            border: `1.5px solid ${COLORS.lime}`,
            borderRadius: 20,
            padding: "6px 16px",
            fontFamily: FONT_CODE,
            fontSize: 14,
            fontWeight: 800,
            color: COLORS.lime,
          }}
        >
          WEB ARCHITECTURE
        </div>
      </div>

      {/* Center Stage Container */}
      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginTop: -40,
        }}
      >
        {/* PHASE 1: SALAM */}
        {phase === 1 && (
          <div
            style={{
              transform: `scale(${salamSpring}) translateY(${idleY}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 16,
                letterSpacing: "0.15em",
                color: COLORS.cyan,
                backgroundColor: "rgba(0, 229, 255, 0.1)",
                border: `1px solid ${COLORS.cyan}`,
                padding: "8px 24px",
                borderRadius: 30,
                fontWeight: 700,
              }}
            >
              TAHAP PEMBUKAAN
            </div>
            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 52,
                color: COLORS.white,
                lineHeight: 1.25,
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              ASSALAMU'ALAIKUM
              <br />
              <span style={{color: COLORS.lime}}>WARAHMATULLAHI</span>
              <br />
              WABARAKATUH
            </h1>
          </div>
        )}

        {/* PHASE 2: STUDENT ID CARD (Angga Dwi Arjuna - 12P1B) */}
        {phase === 2 && (
          <div
            style={{
              transform: `scale(${cardSpring}) rotateX(${tiltProgress}deg) translateY(${idleY}px)`,
              perspective: 1000,
              width: 860,
              backgroundColor: "rgba(18, 26, 68, 0.95)",
              border: `2px solid ${COLORS.strokeActive}`,
              borderRadius: 24,
              padding: "40px 48px",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {/* Header of Student Card */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1px solid ${COLORS.stroke}`,
                paddingBottom: 20,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 14}}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: COLORS.lime,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_HEADLINE,
                    fontSize: 24,
                    color: COLORS.ink,
                  }}
                >
                  TL
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONT_HEADLINE,
                      fontSize: 20,
                      color: COLORS.white,
                    }}
                  >
                    KARTU TUGAS SISWA
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_CODE,
                      fontSize: 12,
                      color: COLORS.muted,
                    }}
                  >
                    Kurikulum Merdeka — Informatika
                  </div>
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLORS.lime,
                  backgroundColor: "rgba(215, 255, 62, 0.15)",
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                12P1B VERIFIED
              </div>
            </div>

            {/* Profile Info Row */}
            <div style={{display: "flex", alignItems: "center", gap: 32}}>
              <div
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: 20,
                  backgroundColor: COLORS.card2,
                  border: `2px solid ${COLORS.cyan}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 48,
                  color: COLORS.cyan,
                }}
              >
                AD
              </div>

              <div style={{display: "flex", flexDirection: "column", gap: 6}}>
                <span
                  style={{
                    fontFamily: FONT_CODE,
                    fontSize: 14,
                    color: COLORS.muted,
                    letterSpacing: "0.08em",
                  }}
                >
                  NAMA LENGKAP SISWA
                </span>
                <span
                  style={{
                    fontFamily: FONT_HEADLINE,
                    fontSize: 38,
                    color: COLORS.white,
                    letterSpacing: "-0.01em",
                  }}
                >
                  ANGGA DWI ARJUNA
                </span>
                <div style={{display: "flex", gap: 14, marginTop: 4}}>
                  <span
                    style={{
                      fontFamily: FONT_CODE,
                      fontSize: 14,
                      color: COLORS.lime,
                      fontWeight: 700,
                    }}
                  >
                    KELAS 12P 1B
                  </span>
                  <span style={{color: COLORS.stroke}}>•</span>
                  <span
                    style={{
                      fontFamily: FONT_CODE,
                      fontSize: 14,
                      color: COLORS.cyan,
                    }}
                  >
                    TUGAS VIDEO EDUKASI
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Tag */}
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                borderRadius: 12,
                padding: "12px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  color: COLORS.muted,
                }}
              >
                Topik: Arsitektur Internet & Perjalanan Request Web
              </span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  color: COLORS.white,
                  fontWeight: 700,
                }}
              >
                2026 EDITION
              </span>
            </div>
          </div>
        )}

        {/* PHASE 3: BIG TOPIC TITLE */}
        {phase === 3 && (
          <div
            style={{
              transform: `scale(${titleSpring}) translateY(${idleY}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(215, 255, 62, 0.15)",
                border: `1.5px solid ${COLORS.lime}`,
                color: COLORS.lime,
                fontFamily: FONT_CODE,
                fontSize: 16,
                fontWeight: 800,
                padding: "8px 24px",
                borderRadius: 30,
                letterSpacing: "0.08em",
              }}
            >
              EXPLORASI TEKNOLOGI WEB
            </div>

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 54,
                color: COLORS.white,
                lineHeight: 1.2,
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              APA YANG SEBENARNYA TERJADI
              <br />
              <span style={{color: COLORS.lime}}>SAAT KAMU MEMBUKA</span>
              <br />
              <span style={{color: COLORS.cyan}}>WEBSITE?</span>
            </h1>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 16,
                color: COLORS.muted,
                fontWeight: 600,
              }}
            >
              Perjalanan Request dari Smartphone ke Server & Kembali Lagi
            </div>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subLabel={sub.label}
      />
    </div>
  );
};
