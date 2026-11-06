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

  // Smooth entrance springs
  const salamSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.6},
  });

  const cardSpring = spring({
    frame: frame - 85,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  const titleSpring = spring({
    frame: frame - 200,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Smooth crossfade transitions without pop/blink
  const salamOpacity = interpolate(frame, [80, 95], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardOpacity = interpolate(frame, [85, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [200, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Physical 3D Tilt
  const tiltProgress = interpolate(frame, [95, 140, 205], [8, -3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Calm organic idle float
  const idleY = Math.sin(frame * 0.05) * 6;

  const getSub = () => {
    if (frame < 95) {
      return {
        text: "Assalamualaikum warahmatullahi wabarakatuh.",
        words: ["Assalamualaikum"],
        label: "PEMBUKAAN",
      };
    } else if (frame < 210) {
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
          height: 700,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          marginTop: -30,
        }}
      >
        {/* PHASE 1: SALAM CARD */}
        {frame < 105 && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${salamSpring}) translateY(${idleY}px)`,
              opacity: salamOpacity,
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

        {/* PHASE 2: STUDENT ID CARD (Angga Dwi Arjuna) */}
        {frame >= 80 && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${cardSpring}) rotateX(${tiltProgress}deg) translateY(${idleY}px)`,
              opacity: cardOpacity,
              perspective: 1000,
              width: 860,
              backgroundColor: "rgba(18, 26, 68, 0.95)",
              border: `2px solid ${COLORS.strokeActive}`,
              borderRadius: 24,
              padding: "40px 48px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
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

            {/* Question Reveal overlay in Phase 3 */}
            {frame >= 200 && (
              <div
                style={{
                  transform: `scale(${titleSpring})`,
                  opacity: titleOpacity,
                  backgroundColor: "rgba(215, 255, 62, 0.1)",
                  border: `1.5px solid ${COLORS.lime}`,
                  borderRadius: 14,
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
                  PERTANYAAN UTAMA:
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  "Apa yang Sebenarnya Terjadi Saat Kamu Membuka Website?"
                </span>
              </div>
            )}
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
