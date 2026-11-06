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

  // Phone entrance spring
  const phoneSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // URL typing simulation (smooth)
  const fullUrl = "https://techlearn.id";
  const typeProgress = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typedText = fullUrl.slice(0, Math.floor(typeProgress * fullUrl.length));

  // Enter button press
  const isEnterPressed = frame >= 85;
  const enterScale = frame >= 85 && frame < 105 ? 0.92 : 1;

  // Signal beam pulse flowing out of the phone after Enter
  const beamY = interpolate(frame, [85, 160], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2 Card Entrance (smooth slide up)
  const phase2Spring = spring({
    frame: frame - 165,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  const phase2Opacity = interpolate(frame, [165, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle floating
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 175) {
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
          gap: 20,
          marginTop: 10,
        }}
      >
        {/* Phone Mockup (Top Half) */}
        <div
          style={{
            transform: `scale(${phoneSpring}) translateY(${idleY}px)`,
            width: 720,
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 28,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            position: "relative",
          }}
        >
          {/* Top Notch & Status */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 6,
              borderBottom: `1px solid ${COLORS.stroke}`,
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
              09:41 • 5G Network
            </span>
            <div style={{width: 80, height: 10, backgroundColor: COLORS.card, borderRadius: 5}} />
            <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime}}>
              100% ⚡
            </span>
          </div>

          {/* Browser Address Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: `1.5px solid ${isEnterPressed ? COLORS.lime : COLORS.stroke}`,
              borderRadius: 14,
              padding: "12px 18px",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                backgroundColor: "rgba(0, 229, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.cyan,
              }}
            >
              🔒
            </div>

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
              {frame < 85 && (
                <span style={{color: COLORS.lime, fontWeight: 900}}>|</span>
              )}
            </div>

            <div
              style={{
                transform: `scale(${enterScale})`,
                backgroundColor: isEnterPressed ? COLORS.lime : COLORS.card2,
                border: `1px solid ${isEnterPressed ? COLORS.white : COLORS.cyan}`,
                borderRadius: 8,
                padding: "6px 14px",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 800,
                color: isEnterPressed ? COLORS.ink : COLORS.cyan,
              }}
            >
              {isEnterPressed ? "SENT ↵" : "ENTER ↵"}
            </div>
          </div>

          {/* Web Viewport Preview */}
          <div
            style={{
              height: 180,
              backgroundColor: "rgba(10, 15, 38, 0.8)",
              borderRadius: 16,
              border: `1px solid ${COLORS.stroke}`,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 12}}>
              <div style={{width: 36, height: 36, borderRadius: 8, backgroundColor: COLORS.cyan, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEADLINE, color: COLORS.ink}}>
                TL
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 3}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                  TechLearn Official Website
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>
                  Status: {isEnterPressed ? "Request Dispatched..." : "Ready to navigate"}
                </span>
              </div>
            </div>

            {/* Wireframe skeleton lines */}
            <div style={{display: "flex", flexDirection: "column", gap: 8}}>
              <div style={{width: "80%", height: 10, borderRadius: 5, backgroundColor: isEnterPressed ? "rgba(215, 255, 62, 0.3)" : "rgba(255, 255, 255, 0.08)"}} />
              <div style={{width: "55%", height: 10, borderRadius: 5, backgroundColor: isEnterPressed ? "rgba(0, 229, 255, 0.3)" : "rgba(255, 255, 255, 0.05)"}} />
            </div>
          </div>
        </div>

        {/* Phase 2: Behind-the-Scenes Question Card (Smoothly slides in below, no jump) */}
        <div
          style={{
            transform: `scale(${phase2Spring})`,
            opacity: phase2Opacity,
            width: 720,
            backgroundColor: "rgba(18, 26, 68, 0.95)",
            border: `2px solid ${COLORS.lime}`,
            borderRadius: 24,
            padding: "24px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 13,
              fontWeight: 800,
              color: COLORS.lime,
              backgroundColor: "rgba(215, 255, 62, 0.15)",
              padding: "4px 16px",
              borderRadius: 20,
              letterSpacing: "0.08em",
            }}
          >
            PERTANYAAN PENTING
          </div>

          <h2
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 34,
              color: COLORS.white,
              margin: 0,
              lineHeight: 1.25,
            }}
          >
            APA YANG SEBENARNYA TERJADI
            <br />
            <span style={{color: COLORS.cyan}}>DALAM 0.5 DETIK TERSEBUT?</span>
          </h2>

          {/* 3 Step Micro-Teaser Pills */}
          <div style={{display: "flex", gap: 12}}>
            <div style={{backgroundColor: "rgba(10, 15, 38, 0.9)", border: `1.5px solid ${COLORS.yellow}`, borderRadius: 10, padding: "8px 16px", fontFamily: FONT_CODE, fontSize: 12, fontWeight: 700, color: COLORS.yellow}}>
              1. DNS Lookup
            </div>
            <div style={{backgroundColor: "rgba(10, 15, 38, 0.9)", border: `1.5px solid ${COLORS.cyan}`, borderRadius: 10, padding: "8px 16px", fontFamily: FONT_CODE, fontSize: 12, fontWeight: 700, color: COLORS.cyan}}>
              2. TLS Handshake
            </div>
            <div style={{backgroundColor: "rgba(10, 15, 38, 0.9)", border: `1.5px solid ${COLORS.lime}`, borderRadius: 10, padding: "8px 16px", fontFamily: FONT_CODE, fontSize: 12, fontWeight: 700, color: COLORS.lime}}>
              3. Server Processing
            </div>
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
