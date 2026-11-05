import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {SubtitleBar} from "../components/SubtitleBar";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0-150f): 3 AI Technologies (ChatGPT, Recommender, Computer Vision)
  // Phase 2 (150-340f): The Common Denominator -> Python Emblem
  // Phase 3 (340-411f): Big Question -> "WHY PYTHON FOR AI?"

  // Spring physics for Phase 1 components
  const card1Spring = spring({frame, fps, config: {damping: 10, mass: 0.6}});
  const card2Spring = spring({frame: frame - 45, fps, config: {damping: 10, mass: 0.6}});
  const card3Spring = spring({frame: frame - 90, fps, config: {damping: 10, mass: 0.6}});

  // Convergence in Phase 2
  const pyEmblemSpring = spring({frame: frame - 150, fps, config: {damping: 10, mass: 0.7}});
  const floatPy = Math.sin(frame * 0.08) * 8;

  // Question punch in Phase 3
  const questionSpring = spring({frame: frame - 340, fps, config: {damping: 9, mass: 0.6}});

  const getSub = () => {
    if (frame < 150) {
      return {
        text: "ChatGPT, sistem rekomendasi, hingga teknologi pengenalan gambar...",
        words: ["ChatGPT", "sistem rekomendasi", "pengenalan gambar"],
        sub: "CONTOH PENERAPAN AI MODERN",
      };
    } else if (frame < 340) {
      return {
        text: "Di balik banyak teknologi AI tersebut, ada satu bahasa pemrograman yang sangat populer: Python.",
        words: ["teknologi AI", "Python"],
        sub: "FONDASI BAHASA PEMROGRAMAN",
      };
    } else {
      return {
        text: "Tapi... kenapa harus Python?",
        words: ["kenapa harus Python?"],
        sub: "PERTANYAAN KUNCI",
      };
    }
  };

  const currentSub = getSub();

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background decorIndex={1} />

      <Header
        category="01 • OPENING & HOOK"
        line1="REVOLUSI DUNIA AI"
        line2="Satu Bahasa di Balik Layar"
        tag="THE HOOK"
      />

      {/* Main Dynamic Visual Area */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 60,
          right: 60,
          height: 1020,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* PHASE 1: 3 TECH SHOWCASE CARDS */}
        {frame < 150 && (
          <div style={{width: "100%", display: "flex", flexDirection: "column", gap: 20}}>
            {/* Card 1: ChatGPT */}
            <div
              style={{
                transform: `scale(${card1Spring})`,
                backgroundColor: COLORS.card,
                border: `2px solid ${COLORS.stroke}`,
                borderRadius: 24,
                padding: "24px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 20}}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    backgroundColor: COLORS.card2,
                    border: `2px solid ${COLORS.cyan}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                  }}
                >
                  💬
                </div>
                <div>
                  <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: COLORS.white}}>
                    1. ChatGPT & LLM
                  </div>
                  <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.muted}}>
                    Natural Language Processing
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: COLORS.card2,
                  color: COLORS.cyan,
                  fontFamily: FONT_CODE,
                  fontSize: 16,
                  padding: "6px 14px",
                  borderRadius: 10,
                  fontWeight: 700,
                }}
              >
                GENERATIVE AI
              </div>
            </div>

            {/* Card 2: Recommender System */}
            {frame >= 45 && (
              <div
                style={{
                  transform: `scale(${card2Spring})`,
                  backgroundColor: COLORS.card,
                  border: `2px solid ${COLORS.stroke}`,
                  borderRadius: 24,
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{display: "flex", alignItems: "center", gap: 20}}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      backgroundColor: COLORS.card2,
                      border: `2px solid ${COLORS.yellow}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 32,
                    }}
                  >
                    🎯
                  </div>
                  <div>
                    <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: COLORS.white}}>
                      2. SISTEM REKOMENDASI
                    </div>
                    <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.muted}}>
                      Algoritma Spotify, TikTok, Netflix
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: COLORS.card2,
                    color: COLORS.yellow,
                    fontFamily: FONT_CODE,
                    fontSize: 16,
                    padding: "6px 14px",
                    borderRadius: 10,
                    fontWeight: 700,
                  }}
                >
                  PREDICTIVE
                </div>
              </div>
            )}

            {/* Card 3: Computer Vision */}
            {frame >= 90 && (
              <div
                style={{
                  transform: `scale(${card3Spring})`,
                  backgroundColor: COLORS.card,
                  border: `2px solid ${COLORS.lime}`,
                  borderRadius: 24,
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{display: "flex", alignItems: "center", gap: 20}}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      backgroundColor: COLORS.card2,
                      border: `2px solid ${COLORS.lime}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 32,
                    }}
                  >
                    👁️
                  </div>
                  <div>
                    <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: COLORS.lime}}>
                      3. COMPUTER VISION
                    </div>
                    <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.white}}>
                      Deteksi Objek & Face Recognition
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: COLORS.lime,
                    color: COLORS.ink,
                    fontFamily: FONT_CODE,
                    fontSize: 16,
                    padding: "6px 14px",
                    borderRadius: 10,
                    fontWeight: 800,
                  }}
                >
                  ACCURACY 99%
                </div>
              </div>
            )}
          </div>
        )}

        {/* PHASE 2: CONVERGENCE INTO PYTHON */}
        {frame >= 150 && frame < 340 && (
          <div
            style={{
              transform: `scale(${pyEmblemSpring}) translateY(${floatPy}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              backgroundColor: COLORS.card,
              border: `3px solid ${COLORS.yellow}`,
              borderRadius: 36,
              padding: "50px 30px",
              gap: 24,
            }}
          >
            <div
              style={{
                backgroundColor: COLORS.yellow,
                color: COLORS.ink,
                fontFamily: FONT_CODE,
                fontSize: 20,
                fontWeight: 800,
                padding: "8px 24px",
                borderRadius: 12,
              }}
            >
              SATU BAHASA UTAMA
            </div>

            <PythonIcon size={140} />

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 58,
                color: COLORS.white,
                margin: 0,
                textAlign: "center",
              }}
            >
              PYTHON
            </h1>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 24,
                color: COLORS.muted,
                textAlign: "center",
                maxWidth: 680,
                lineHeight: 1.4,
              }}
            >
              Bahasa #1 paling banyak digunakan oleh ilmuwan data & insinyur AI di seluruh dunia.
            </div>
          </div>
        )}

        {/* PHASE 3: THE PUNCHY QUESTION */}
        {frame >= 340 && (
          <div
            style={{
              transform: `scale(${questionSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              textAlign: "center",
              backgroundColor: COLORS.card,
              border: `4px solid ${COLORS.lime}`,
              borderRadius: 36,
              padding: "60px 40px",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 26,
                color: COLORS.lime,
                fontWeight: 800,
                letterSpacing: "0.15em",
              }}
            >
              TETAPI MENGAPA?
            </div>

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 68,
                lineHeight: 1.1,
                color: COLORS.white,
                margin: 0,
              }}
            >
              KENAPA HARUS
              <br />
              <span style={{color: COLORS.yellow}}>PYTHON?</span>
            </h1>

            <div
              style={{
                marginTop: 10,
                width: 80,
                height: 6,
                backgroundColor: COLORS.lime,
                borderRadius: 3,
              }}
            />
          </div>
        )}
      </div>

      <SubtitleBar
        text={currentSub.text}
        highlightWords={currentSub.words}
        subLabel={currentSub.sub}
      />
    </div>
  );
};
