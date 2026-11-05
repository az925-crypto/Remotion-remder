import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0-110f): Chatbot
  // Phase 2 (110-220f): Recommendation System
  // Phase 3 (220-310f): Computer Vision
  // Phase 4 (310-420f): Convergence into Python + Big Title "WHY PYTHON FOR AI?"

  const phase = frame < 110 ? 1 : frame < 220 ? 2 : frame < 310 ? 3 : 4;

  // Title bounce in Phase 4
  const titleSpring = spring({
    frame: frame - 310,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Current subtitle text based on narration timeline
  const subtitleInfo = () => {
    if (frame < 110) {
      return {
        text: "ChatGPT, sistem rekomendasi, hingga teknologi pengenalan gambar...",
        words: ["ChatGPT", "rekomendasi", "pengenalan gambar"],
      };
    } else if (frame < 260) {
      return {
        text: "Di balik banyak teknologi AI tersebut, ada satu bahasa yang sangat populer: Python.",
        words: ["teknologi AI", "Python"],
      };
    } else {
      return {
        text: "Tapi, kenapa harus Python?",
        words: ["kenapa harus Python?"],
      };
    }
  };

  const sub = subtitleInfo();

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
      <TechHeader stepText="01 • THE HOOK" />

      {/* Main Dynamic Stage */}
      <div
        style={{
          width: 920,
          height: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* PHASE 1: CHATBOT UI */}
        {phase === 1 && (
          <div
            style={{
              width: 760,
              backgroundColor: COLORS.bgCard,
              borderRadius: 28,
              border: `1.5px solid ${COLORS.borderCard}`,
              padding: 40,
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  backgroundColor: COLORS.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0 0 20px ${COLORS.cyan}`,
                }}
              >
                <span style={{fontSize: 28}}>🤖</span>
              </div>
              <div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.white}}>
                  AI Chatbot Model
                </div>
                <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.cyan}}>
                  STATUS: STREAMING TOKENS
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                borderRadius: 18,
                padding: 24,
                fontFamily: FONT_BODY,
                fontSize: 26,
                color: COLORS.white,
                lineHeight: 1.5,
              }}
            >
              "Bagaimana arsitektur Transformer merevolusi pemrosesan bahasa alami?"
            </div>

            <div
              style={{
                backgroundColor: "rgba(41, 121, 255, 0.15)",
                border: `1px solid ${COLORS.blue}`,
                borderRadius: 18,
                padding: 24,
                fontFamily: FONT_CODE,
                fontSize: 24,
                color: COLORS.cyan,
              }}
            >
              &gt; Generating response using Python backend...
            </div>
          </div>
        )}

        {/* PHASE 2: RECOMMENDATION SYSTEM */}
        {phase === 2 && (
          <div
            style={{
              width: 800,
              backgroundColor: COLORS.bgCard,
              borderRadius: 28,
              border: `1.5px solid ${COLORS.borderCard}`,
              padding: 40,
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: COLORS.white}}>
                RECOMMENDER SYSTEM
              </span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 20,
                  backgroundColor: COLORS.orange,
                  color: COLORS.white,
                  padding: "4px 14px",
                  borderRadius: 12,
                }}
              >
                COLLABORATIVE FILTERING
              </span>
            </div>

            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16}}>
              {[
                {label: "User Preferences", match: "98.5%", color: COLORS.cyan},
                {label: "Vector Similarity", match: "Cosine: 0.94", color: COLORS.blue},
                {label: "Content Features", match: "Extracted", color: COLORS.yellow},
                {label: "Ranked Prediction", match: "Top 5 Item", color: COLORS.green},
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "rgba(0,0,0,0.35)",
                    padding: 20,
                    borderRadius: 16,
                    borderLeft: `4px solid ${item.color}`,
                  }}
                >
                  <div style={{fontFamily: FONT_BODY, fontSize: 20, color: COLORS.textMuted}}>
                    {item.label}
                  </div>
                  <div style={{fontFamily: FONT_CODE, fontSize: 24, color: item.color, fontWeight: 700}}>
                    {item.match}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PHASE 3: COMPUTER VISION BOUNDING BOX */}
        {phase === 3 && (
          <div
            style={{
              width: 780,
              height: 520,
              backgroundColor: COLORS.bgCard,
              borderRadius: 28,
              border: `1.5px solid ${COLORS.borderCard}`,
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Camera Scanline */}
            <div
              style={{
                position: "absolute",
                top: `${(frame * 4) % 520}px`,
                left: 0,
                right: 0,
                height: 4,
                backgroundColor: COLORS.cyan,
                boxShadow: `0 0 16px ${COLORS.cyan}`,
              }}
            />

            {/* Target Bounding Box */}
            <div
              style={{
                width: 440,
                height: 280,
                border: `3px solid ${COLORS.yellow}`,
                borderRadius: 12,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 16,
                boxShadow: "0 0 30px rgba(255, 214, 0, 0.3)",
              }}
            >
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: COLORS.yellow,
                  color: COLORS.bg,
                  fontFamily: FONT_CODE,
                  fontWeight: 700,
                  fontSize: 20,
                  padding: "4px 10px",
                  borderRadius: 6,
                }}
              >
                OBJECT: AI DETECTED (99.4%)
              </div>

              <div
                style={{
                  alignSelf: "flex-end",
                  fontFamily: FONT_CODE,
                  color: COLORS.cyan,
                  fontSize: 18,
                  backgroundColor: "rgba(0,0,0,0.6)",
                  padding: "4px 8px",
                  borderRadius: 6,
                }}
              >
                FPS: 60 • YOLO / OpenCV
              </div>
            </div>
          </div>
        )}

        {/* PHASE 4: CONVERGENCE & BIG TITLE */}
        {phase === 4 && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${titleSpring})`,
            }}
          >
            <div style={{marginBottom: 40}}>
              <PythonIcon size={180} />
            </div>

            <h2
              style={{
                fontFamily: FONT_CODE,
                fontSize: 32,
                color: COLORS.cyan,
                letterSpacing: "0.2em",
                margin: "0 0 16px 0",
                textTransform: "uppercase",
              }}
            >
              THE CORE QUESTION
            </h2>

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 76,
                lineHeight: 1.1,
                color: COLORS.white,
                textAlign: "center",
                margin: 0,
                textShadow: `0 0 40px rgba(0, 229, 255, 0.5)`,
              }}
            >
              WHY <span style={{color: COLORS.yellow}}>PYTHON</span>
              <br />
              FOR <span style={{color: COLORS.cyan}}>AI?</span>
            </h1>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="01 • PENDAHULUAN & HOOK"
      />
    </div>
  );
};
