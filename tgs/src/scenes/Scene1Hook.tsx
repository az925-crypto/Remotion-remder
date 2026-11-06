import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 175f): "Kamu mengetik sebuah alamat website, menekan Enter, lalu dalam hitungan detik halaman langsung muncul."
  // Phase 2 (175 - 337f): "Tapi, pernahkah kamu berpikir: apa yang sebenarnya terjadi di balik layar?"

  const phase = frame < 175 ? 1 : 2;

  // Phone Mockup Entrance
  const phoneSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // URL typing simulation
  const fullUrl = "https://techlearn.id";
  const typeProgress = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typedText = fullUrl.slice(0, Math.floor(typeProgress * fullUrl.length));

  // Enter button press effect at frame 85-110
  const isEnterPressed = frame >= 85 && frame < 105;
  const enterScale = isEnterPressed ? 0.9 : 1;

  // Zoom-in effect into the screen from frame 120 to 175
  const zoomScale = interpolate(frame, [120, 175], [1, 2.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomOpacity = interpolate(frame, [145, 175], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2 Network Visual entrance
  const networkSpring = spring({
    frame: frame - 175,
    fps,
    config: {damping: 10, mass: 0.8},
  });

  // Blinking cursor
  const cursorBlink = Math.floor(frame / 12) % 2 === 0;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Kamu mengetik sebuah alamat website, menekan Enter, lalu dalam hitungan detik halaman langsung muncul.",
        words: ["mengetik", "alamat website", "menekan Enter", "dalam hitungan detik"],
        label: "AKSI PENGGUNA",
      };
    } else {
      return {
        text: "Tapi, pernahkah kamu berpikir: apa yang sebenarnya terjadi di balik layar?",
        words: ["di balik layar", "apa yang sebenarnya terjadi"],
        label: "PERTANYAAN UTAMA",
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
      <Background decorSeed={1} />

      <Header
        category="SCENE 01 • THE HOOK"
        line1="INSTAN DI LAYAR"
        line2="KOMPLEKS DI BALIK LAYAR"
        tag="WEB REQUEST"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 20,
        }}
      >
        {/* PHASE 1: SMARTPHONE BROWSER INTERFACE */}
        {phase === 1 && (
          <div
            style={{
              transform: `scale(${phoneSpring * zoomScale})`,
              opacity: zoomOpacity,
              width: 580,
              backgroundColor: "#0B102B",
              border: `3px solid ${COLORS.strokeActive}`,
              borderRadius: 36,
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              position: "relative",
            }}
          >
            {/* Phone Speaker & Camera Notch */}
            <div
              style={{
                width: 140,
                height: 18,
                backgroundColor: COLORS.card,
                borderRadius: 12,
                alignSelf: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div style={{width: 6, height: 6, borderRadius: "50%", backgroundColor: COLORS.muted}} />
              <div style={{width: 40, height: 4, borderRadius: 2, backgroundColor: COLORS.muted}} />
            </div>

            {/* Browser Address Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: `1.5px solid ${frame >= 85 ? COLORS.lime : COLORS.stroke}`,
                borderRadius: 16,
                padding: "14px 18px",
                gap: 12,
              }}
            >
              {/* Lock Icon */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  backgroundColor: "rgba(0, 229, 255, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  color: COLORS.cyan,
                }}
              >
                🔒
              </div>

              {/* Typed URL */}
              <div
                style={{
                  flex: 1,
                  fontFamily: FONT_CODE,
                  fontSize: 20,
                  color: COLORS.white,
                  letterSpacing: "0.02em",
                }}
              >
                {typedText}
                {frame < 85 && cursorBlink && (
                  <span style={{color: COLORS.lime, fontWeight: 900}}>_</span>
                )}
              </div>

              {/* Enter Button */}
              <div
                style={{
                  transform: `scale(${enterScale})`,
                  backgroundColor: isEnterPressed ? COLORS.lime : COLORS.card2,
                  border: `1.5px solid ${isEnterPressed ? COLORS.white : COLORS.cyan}`,
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  fontWeight: 900,
                  color: isEnterPressed ? COLORS.ink : COLORS.cyan,
                  letterSpacing: "0.05em",
                }}
              >
                {isEnterPressed ? "SENT ↵" : "ENTER ↵"}
              </div>
            </div>

            {/* Simulated Webpage Canvas */}
            <div
              style={{
                height: 400,
                backgroundColor: "rgba(10, 15, 38, 0.8)",
                borderRadius: 20,
                border: `1px solid ${COLORS.stroke}`,
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {frame >= 85 ? (
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 14}}>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      border: `3px solid ${COLORS.lime}`,
                      borderTopColor: "transparent",
                      animation: "spin 1s linear infinite",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_CODE,
                      fontSize: 15,
                      color: COLORS.lime,
                      fontWeight: 700,
                    }}
                  >
                    Sending Request to Network...
                  </span>
                </div>
              ) : (
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 12}}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 14,
                      backgroundColor: COLORS.card,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_HEADLINE,
                      fontSize: 26,
                      color: COLORS.cyan,
                    }}
                  >
                    🌐
                  </div>
                  <span style={{fontFamily: FONT_CODE, fontSize: 14, color: COLORS.muted}}>
                    Ketik domain & tekan Enter
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PHASE 2: BEHIND THE SCENES QUESTION & NETWORK VISUALIZATION */}
        {phase === 2 && (
          <div
            style={{
              transform: `scale(${networkSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
              textAlign: "center",
            }}
          >
            {/* Mystery Question Card */}
            <div
              style={{
                backgroundColor: "rgba(18, 26, 68, 0.95)",
                border: `2px solid ${COLORS.lime}`,
                borderRadius: 24,
                padding: "36px 48px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 800,
                  color: COLORS.lime,
                  backgroundColor: "rgba(215, 255, 62, 0.15)",
                  padding: "6px 18px",
                  borderRadius: 20,
                  letterSpacing: "0.1em",
                }}
              >
                DI BALIK LAYAR
              </div>

              <h2
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 44,
                  color: COLORS.white,
                  margin: 0,
                  lineHeight: 1.25,
                }}
              >
                APA YANG SEBENARNYA TERJADI
                <br />
                <span style={{color: COLORS.cyan}}>DALAM 0.5 DETIK TERSEBUT?</span>
              </h2>

              <p
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  color: COLORS.muted,
                  margin: 0,
                  maxWidth: 680,
                }}
              >
                Bukan sihir — melainkan kerja sama sistematis antara Browser, DNS, Jaringan Global, Server, dan Database.
              </p>
            </div>

            {/* 3 Step Micro-Teaser Pills */}
            <div style={{display: "flex", gap: 16}}>
              {[
                {label: "1. Resolusi DNS", color: COLORS.yellow},
                {label: "2. HTTPS Handshake", color: COLORS.cyan},
                {label: "3. Server & Render", color: COLORS.lime},
              ].map((pill, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: "rgba(10, 15, 38, 0.9)",
                    border: `1.5px solid ${pill.color}`,
                    borderRadius: 14,
                    padding: "12px 24px",
                    fontFamily: FONT_CODE,
                    fontSize: 14,
                    fontWeight: 700,
                    color: pill.color,
                  }}
                >
                  {pill.label}
                </div>
              ))}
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
