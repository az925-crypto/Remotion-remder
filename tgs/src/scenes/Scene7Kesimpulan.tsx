import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene7Kesimpulan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const badge1Spring = spring({frame: frame - 20, fps, config: {damping: 12}});
  const badge2Spring = spring({frame: frame - 100, fps, config: {damping: 12}});
  const badge3Spring = spring({frame: frame - 180, fps, config: {damping: 12}});

  const finalSpring = spring({frame: frame - 320, fps, config: {damping: 10, mass: 0.8}});

  const getSub = () => {
    if (frame < 300) {
      return {
        text: "Jadi, Python populer bukan karena paling cepat, melainkan sintaksnya mudah dipahami...",
        words: ["populer", "mudah dipahami"],
      };
    } else {
      return {
        text: "Library-nya lengkap, serta ekosistemnya mendukung eksperimen model AI secara maksimal.",
        words: ["Library-nya lengkap", "eksperimen model AI"],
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
      }}
    >
      <Background />
      <TechHeader stepText="07 • KESIMPULAN" />

      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center"}}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(0, 229, 255, 0.15)",
              border: `1px solid ${COLORS.cyan}`,
              color: COLORS.cyan,
              fontFamily: FONT_CODE,
              fontSize: 20,
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 10,
              fontWeight: 700,
            }}
          >
            RANGKUMAN UTAMA
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 48,
              color: COLORS.white,
              margin: 0,
            }}
          >
            TIGA FAKTOR KUNCI
          </h1>
        </div>

        {/* Center Python Symbol */}
        <div style={{position: "relative", margin: "10px 0"}}>
          <PythonIcon size={130} />
        </div>

        {/* 3 Pillar Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Pillar 1 */}
          <div
            style={{
              transform: `scale(${badge1Spring})`,
              width: "100%",
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.yellow}`,
              borderRadius: 20,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              boxShadow: "0 8px 24px rgba(255, 214, 0, 0.15)",
            }}
          >
            <span style={{fontSize: 32}}>✨</span>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.yellow}}>
                1. EASY TO READ & EXPERIMENT
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Sintaks ekspresif yang ramah logika dan mempercepat prototipe.
              </div>
            </div>
          </div>

          {/* Pillar 2 */}
          <div
            style={{
              transform: `scale(${badge2Spring})`,
              width: "100%",
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.cyan}`,
              borderRadius: 20,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              boxShadow: "0 8px 24px rgba(0, 229, 255, 0.15)",
            }}
          >
            <span style={{fontSize: 32}}>🌐</span>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.cyan}}>
                2. RICH & MATURE ECOSYSTEM
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Dukungan pustaka standar emas industri (TensorFlow, PyTorch, Scikit-learn).
              </div>
            </div>
          </div>

          {/* Pillar 3 */}
          <div
            style={{
              transform: `scale(${badge3Spring})`,
              width: "100%",
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.blue}`,
              borderRadius: 20,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              boxShadow: "0 8px 24px rgba(41, 121, 255, 0.15)",
            }}
          >
            <span style={{fontSize: 32}}>📊</span>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.blue}}>
                3. POWERFUL DATA & AI TOOLS
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Pemrosesan data mulus lewat Pandas, NumPy, dan akselerasi GPU.
              </div>
            </div>
          </div>
        </div>

        {/* Final Conclusion Title */}
        {frame >= 320 && (
          <div
            style={{
              transform: `scale(${finalSpring})`,
              marginTop: 10,
              textAlign: "center",
              backgroundColor: "rgba(10, 20, 50, 0.9)",
              border: `2px solid ${COLORS.borderBright}`,
              borderRadius: 24,
              padding: "16px 36px",
              boxShadow: `0 0 35px rgba(0, 229, 255, 0.35)`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 34,
                color: COLORS.white,
                letterSpacing: "0.05em",
              }}
            >
              PYTHON <span style={{color: COLORS.cyan}}>×</span> ARTIFICIAL INTELLIGENCE
            </span>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="07 • RANGKUMAN MATERI"
      />
    </div>
  );
};
