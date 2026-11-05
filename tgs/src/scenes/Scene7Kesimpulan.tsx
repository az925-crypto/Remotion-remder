import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene7Kesimpulan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 152f): "Jadi, Python populer dalam pengembangan AI bukan karena selalu paling cepat,"
  // Phase 2 (152 - 268f): "melayankan karena sintaksnya mudah dipahami, librarynya lengkap"
  // Phase 3 (268 - 393f): "dan ekosistemnya mendukung eksperimen serta pengembangan model AI."

  const phase = frame < 152 ? 1 : frame < 268 ? 2 : 3;

  // Staggered entrances for the 3 pillars
  const pillar1Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  const pillar2Spring = spring({
    frame: frame - 50,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  const pillar3Spring = spring({
    frame: frame - 85,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Climax Grand Badge entrance
  const grandSpring = spring({
    frame: frame - 250,
    fps,
    config: {damping: 10, mass: 0.8},
  });

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Jadi, Python populer dalam pengembangan AI bukan karena selalu paling cepat,",
        words: ["bukan karena selalu paling cepat", "populer"],
        label: "KESIMPULAN UTAMA",
      };
    } else if (phase === 2) {
      return {
        text: "melainkan karena sintaksnya mudah dipahami, library-nya lengkap,",
        words: ["sintaksnya mudah dipahami", "library-nya lengkap"],
        label: "KEMUDAHAN & KELENGKAPAN",
      };
    } else {
      return {
        text: "dan ekosistemnya mendukung eksperimen serta pengembangan model AI.",
        words: ["mendukung eksperimen", "pengembangan model AI"],
        label: "EKOSISTEM MODERN",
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
      <Background decorSeed={7} />

      <Header
        category="RINGKASAN & KESIMPULAN"
        line1="MENGAPA PYTHON MENANG?"
        line2="3 PILAR UTAMA SUKSES AI"
        tag="SUMMARY"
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
        {/* Pillar 1: Easy to Read */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 2 ? COLORS.cyan : COLORS.stroke}`,
            borderRadius: 16,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${pillar1Spring})`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: COLORS.cyan,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 24,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              01
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 3}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                EASY TO READ & WRITE
              </span>
              <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.muted}}>
                Sintaks intuitif & ekspresif — Pengembang fokus 100% pada logika program
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(0, 229, 255, 0.15)",
              border: `1px solid ${COLORS.cyan}`,
              padding: "4px 12px",
              borderRadius: 6,
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.cyan,
              fontWeight: 700,
            }}
          >
            Sintaks Bersih
          </div>
        </div>

        {/* Pillar 2: Rich Ecosystem */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 2 ? COLORS.orange : COLORS.stroke}`,
            borderRadius: 16,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${pillar2Spring})`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: COLORS.orange,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 24,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              02
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 3}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                RICH AI ECOSYSTEM
              </span>
              <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.muted}}>
                TensorFlow, PyTorch, & Scikit-learn — Ribuan model pre-trained siap pakai
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 109, 0, 0.15)",
              border: `1px solid ${COLORS.orange}`,
              padding: "4px 12px",
              borderRadius: 6,
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.orange,
              fontWeight: 700,
            }}
          >
            Library Lengkap
          </div>
        </div>

        {/* Pillar 3: Data & Hardware Bridge */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 3 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 16,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${pillar3Spring})`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: COLORS.lime,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 24,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              03
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 3}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                DATA & HARDWARE BRIDGE
              </span>
              <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.muted}}>
                NumPy & Pandas untuk data mentah, C++ & GPU CUDA untuk komputasi cepat
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(215, 255, 62, 0.15)",
              border: `1px solid ${COLORS.lime}`,
              padding: "4px 12px",
              borderRadius: 6,
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.lime,
              fontWeight: 700,
            }}
          >
            Glue Code
          </div>
        </div>

        {/* Grand Climax Banner: PYTHON × ARTIFICIAL INTELLIGENCE */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.lime}`,
            borderRadius: 20,
            padding: "26px 30px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 12,
            marginTop: 10,
            transform: `scale(${grandSpring})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 32,
                color: COLORS.yellow,
                letterSpacing: "-0.01em",
              }}
            >
              PYTHON
            </div>
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 28,
                color: COLORS.lime,
              }}
            >
              ×
            </div>
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 32,
                color: COLORS.cyan,
                letterSpacing: "-0.01em",
              }}
            >
              ARTIFICIAL INTELLIGENCE
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 14,
              color: COLORS.muted,
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            STANDAR EMAS INDUSTRI & RISET GLOBAL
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
