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

  const phase = frame < 95 ? 1 : frame < 270 ? 2 : 3;

  // Browser Window Spring
  const windowSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Stage 1: HTML DOM skeleton appearance (frame 95+)
  const htmlProgress = interpolate(frame, [95, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage 2: CSS Styling snap (frame 170+)
  const cssProgress = interpolate(frame, [170, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage 3: JS Interaction spring (frame 270+)
  const jsSpring = spring({
    frame: frame - 270,
    fps,
    config: {damping: 10, mass: 0.6},
  });

  // Interactive Button Click Ripple at frame 340
  const isButtonClicked = frame >= 340 && frame < 370;
  const buttonScale = isButtonClicked ? 0.94 : 1;

  // Counter ticking with JS
  const counterVal = Math.min(1280, Math.floor(interpolate(frame, [280, 440], [100, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })));

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Terakhir, browser mulai memproses resource yang diterima.",
        words: ["browser mulai memproses", "resource yang diterima"],
        label: "TAHAP 5 • BROWSER RENDERING",
      };
    } else if (phase === 2) {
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
          marginTop: 20,
        }}
      >
        {/* Render Engine 3-Layer Indicator Pills */}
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
              backgroundColor: frame >= 95 ? "rgba(255, 109, 0, 0.15)" : "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${frame >= 95 ? COLORS.orange : COLORS.stroke}`,
              borderRadius: 12,
              padding: "10px 14px",
              textAlign: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: frame >= 95 ? COLORS.orange : COLORS.muted, fontWeight: 700}}>
              1. HTML = Structure
            </span>
          </div>

          <div
            style={{
              backgroundColor: frame >= 170 ? "rgba(0, 229, 255, 0.15)" : "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${frame >= 170 ? COLORS.cyan : COLORS.stroke}`,
              borderRadius: 12,
              padding: "10px 14px",
              textAlign: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: frame >= 170 ? COLORS.cyan : COLORS.muted, fontWeight: 700}}>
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
              3. JS = Interactivity
            </span>
          </div>
        </div>

        {/* Live Interactive Browser Mockup Window */}
        <div
          style={{
            transform: `scale(${windowSpring})`,
            width: "100%",
            height: 480,
            backgroundColor: cssProgress > 0.5 ? "rgba(10, 15, 38, 0.95)" : "#070B1E",
            border: `2px solid ${cssProgress > 0.5 ? COLORS.cyan : COLORS.stroke}`,
            borderRadius: 20,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transition: "background-color 0.3s, border 0.3s",
          }}
        >
          {/* Browser Tab Header */}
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
              🔒 techlearn.id/article
            </div>

            <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, fontWeight: 700}}>
              {frame < 95 ? "Parsing..." : frame < 170 ? "Building DOM..." : frame < 270 ? "Applying CSSOM..." : "✓ Fully Rendered"}
            </div>
          </div>

          {/* Browser Content Stage */}
          <div
            style={{
              flex: 1,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top Article Hero Banner */}
            <div
              style={{
                backgroundColor: cssProgress > 0.5 ? "rgba(255, 255, 255, 0.05)" : "transparent",
                border: frame >= 95 ? `1.5px dashed ${cssProgress > 0.5 ? COLORS.strokeActive : COLORS.orange}` : "none",
                borderRadius: cssProgress > 0.5 ? 14 : 0,
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: htmlProgress,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span
                  style={{
                    backgroundColor: cssProgress > 0.5 ? COLORS.lime : "transparent",
                    color: cssProgress > 0.5 ? COLORS.ink : COLORS.white,
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 900,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  FEATURED
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                  HTML: &lt;article&gt;
                </span>
              </div>

              <h3
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 24,
                  color: cssProgress > 0.5 ? COLORS.white : COLORS.muted,
                  margin: 0,
                }}
              >
                Memahami Perjalanan Request Website
              </h3>
            </div>

            {/* Middle Feature Grid: Styled with CSS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                opacity: htmlProgress,
              }}
            >
              {/* Box 1 */}
              <div
                style={{
                  backgroundColor: cssProgress > 0.5 ? "rgba(0, 229, 255, 0.08)" : "transparent",
                  border: `1.5px solid ${cssProgress > 0.5 ? COLORS.cyan : COLORS.stroke}`,
                  borderRadius: cssProgress > 0.5 ? 12 : 0,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.cyan, fontWeight: 700}}>
                  CSS FLEXBOX LAYOUT
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                  Grid Desain Responsif
                </span>
              </div>

              {/* Box 2 with Live Interactive JS Counter */}
              <div
                style={{
                  transform: `scale(${jsSpring})`,
                  backgroundColor: cssProgress > 0.5 ? "rgba(215, 255, 62, 0.08)" : "transparent",
                  border: `1.5px solid ${frame >= 270 ? COLORS.lime : COLORS.stroke}`,
                  borderRadius: cssProgress > 0.5 ? 12 : 0,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, fontWeight: 700}}>
                  JS REACTIVE STATE
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.lime}}>
                  ⚡ Live Pengunjung: {counterVal}
                </span>
              </div>
            </div>

            {/* Bottom Interactive CTA Button */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${COLORS.stroke}`,
                paddingTop: 12,
                opacity: htmlProgress,
              }}
            >
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                DOM Ready in 142ms • First Contentful Paint: 210ms
              </span>

              <div
                style={{
                  transform: `scale(${buttonScale})`,
                  backgroundColor: frame >= 270 ? COLORS.lime : "transparent",
                  border: `2px solid ${frame >= 270 ? COLORS.white : COLORS.stroke}`,
                  borderRadius: 10,
                  padding: "8px 20px",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 13,
                  color: frame >= 270 ? COLORS.ink : COLORS.white,
                  cursor: "pointer",
                }}
              >
                {isButtonClicked ? "CLICKED! ✓" : "KLIK DISINI ↗"}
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
