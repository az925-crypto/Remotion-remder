import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene6Performance: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 95f): "Terakhir, browser mulai memproses resource yang diterima."
  // Phase 2 (95 - 270f): "HTML membentuk kerangka dan struktur halaman, CSS memberikan warna dan tata letak visual,"
  // Phase 3 (270 - 501f): "sementara JavaScript menghidupkan interaksi. Browser merangkai semuanya hingga menjadi website utuh yang siap digunakan."

  // Stage entrance spring
  const stageSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // Stage 1: HTML DOM structure reveal (frame 60 to 140)
  const domProgress = interpolate(frame, [60, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage 2: CSS Styling progress (smooth color interpolation from frame 160 to 240)
  const styleProgress = interpolate(frame, [160, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage 3: JS Interaction spring (frame 270+)
  const jsSpring = spring({
    frame: frame - 270,
    fps,
    config: {damping: 12, mass: 0.6},
  });

  // Smooth visitor counter incrementing with JS
  const visitorCount = Math.floor(
    interpolate(frame, [270, 440], [1042, 1280], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Calm organic idle float
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 95) {
      return {
        text: "Terakhir, browser mulai memproses resource yang diterima.",
        words: ["browser mulai memproses", "resource yang diterima"],
        label: "TAHAP 5 • BROWSER RENDERING",
      };
    } else if (frame < 270) {
      return {
        text: "HTML membentuk kerangka dan struktur halaman, CSS memberikan warna dan tata letak visual,",
        words: ["HTML", "kerangka dan struktur", "CSS", "warna", "tata letak visual"],
        label: "DOM TREE & CSSOM",
      };
    } else {
      return {
        text: "sementara JavaScript menghidupkan interaksi. Browser merangkai semuanya hingga menjadi website utuh yang siap digunakan.",
        words: ["JavaScript", "menghidupkan interaksi", "website utuh", "siap digunakan"],
        label: "INTERAKSI LENGKAP",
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
      <Background decorSeed={6} />

      <Header
        category="SCENE 06 • BROWSER RENDERING"
        line1="MERENDER HALAMAN UTUH"
        line2="STRUKTUR, GAYA, & INTERAKSI"
        tag="RENDERING ENGINE"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: 10,
          transform: `scale(${stageSpring}) translateY(${idleY}px)`,
        }}
      >
        {/* 3 Process Steppers (Persistent HUD) */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 12,
          }}
        >
          <div
            style={{
              backgroundColor: frame >= 60 ? "rgba(255, 109, 0, 0.15)" : "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${frame >= 60 ? COLORS.orange : COLORS.stroke}`,
              borderRadius: 12,
              padding: "10px 14px",
              textAlign: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: frame >= 60 ? COLORS.orange : COLORS.muted, fontWeight: 700}}>
              1. HTML = Structure
            </span>
          </div>

          <div
            style={{
              backgroundColor: frame >= 160 ? "rgba(0, 229, 255, 0.15)" : "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${frame >= 160 ? COLORS.cyan : COLORS.stroke}`,
              borderRadius: 12,
              padding: "10px 14px",
              textAlign: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: frame >= 160 ? COLORS.cyan : COLORS.muted, fontWeight: 700}}>
              2. CSS = Style & Box
            </span>
          </div>

          <div
            style={{
              backgroundColor: frame >= 270 ? "rgba(215, 255, 62, 0.15)" : "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${frame >= 270 ? COLORS.lime : COLORS.stroke}`,
              borderRadius: 12,
              padding: "10px 14px",
              textAlign: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: frame >= 270 ? COLORS.lime : COLORS.muted, fontWeight: 700}}>
              3. JS = Interaction
            </span>
          </div>
        </div>

        {/* Live Browser Render Canvas */}
        <div
          style={{
            width: "100%",
            height: 480,
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${styleProgress > 0.5 ? COLORS.cyan : COLORS.stroke}`,
            borderRadius: 20,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Browser Titlebar */}
          <div
            style={{
              height: 44,
              backgroundColor: "rgba(18, 26, 68, 0.9)",
              borderBottom: `1px solid ${COLORS.stroke}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 8}}>
              <div style={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
              <div style={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
              <div style={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#27C93F"}} />
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.white,
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                padding: "3px 18px",
                borderRadius: 8,
              }}
            >
              🔒 techlearn.id
            </div>

            <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, fontWeight: 700}}>
              {frame < 60 ? "Downloading..." : frame < 160 ? "DOM Parser..." : frame < 270 ? "CSSOM Layout..." : "✓ Interactive Page"}
            </div>
          </div>

          {/* Browser Viewport */}
          <div
            style={{
              flex: 1,
              padding: "24px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top Article Hero Banner */}
            <div
              style={{
                backgroundColor: styleProgress > 0 ? "rgba(255, 255, 255, 0.05)" : "transparent",
                border: `1.5px solid ${styleProgress > 0 ? COLORS.strokeActive : COLORS.orange}`,
                borderRadius: 14,
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: domProgress,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span
                  style={{
                    backgroundColor: styleProgress > 0 ? COLORS.lime : "transparent",
                    color: styleProgress > 0 ? COLORS.ink : COLORS.white,
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 900,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  ARTICLE
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                  HTML: &lt;header&gt; &amp; &lt;h1&gt;
                </span>
              </div>

              <h3
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 24,
                  color: styleProgress > 0 ? COLORS.white : COLORS.muted,
                  margin: 0,
                }}
              >
                Apa yang Sebenarnya Terjadi Saat Membuka Website?
              </h3>
            </div>

            {/* Middle Feature Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                opacity: domProgress,
              }}
            >
              {/* CSS Box Layout */}
              <div
                style={{
                  backgroundColor: styleProgress > 0 ? "rgba(0, 229, 255, 0.08)" : "transparent",
                  border: `1.5px solid ${styleProgress > 0 ? COLORS.cyan : COLORS.stroke}`,
                  borderRadius: 12,
                  padding: "14px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.cyan, fontWeight: 700}}>
                  CSS FLEXBOX LAYOUT
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 17, color: COLORS.white}}>
                  Tata Letak Responsif
                </span>
              </div>

              {/* JS Reactive State Box */}
              <div
                style={{
                  transform: `scale(${jsSpring})`,
                  backgroundColor: frame >= 270 ? "rgba(215, 255, 62, 0.08)" : "transparent",
                  border: `1.5px solid ${frame >= 270 ? COLORS.lime : COLORS.stroke}`,
                  borderRadius: 12,
                  padding: "14px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, fontWeight: 700}}>
                  JS REACTIVE STATE
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 17, color: COLORS.lime}}>
                  ⚡ Live Pengunjung: {visitorCount}
                </span>
              </div>
            </div>

            {/* Bottom Interactive CTA Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${COLORS.stroke}`,
                paddingTop: 12,
                opacity: domProgress,
              }}
            >
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                Render Tree Built • Paint Complete in 180ms
              </span>

              <div
                style={{
                  backgroundColor: frame >= 270 ? COLORS.lime : COLORS.card,
                  border: `2px solid ${frame >= 270 ? COLORS.white : COLORS.stroke}`,
                  borderRadius: 10,
                  padding: "8px 22px",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 13,
                  color: frame >= 270 ? COLORS.ink : COLORS.white,
                }}
              >
                KIRIM KOMENTAR ↵
              </div>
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
