import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({frame, fps, config: {damping: 10, mass: 0.8}});
  const textSpring = spring({frame: frame - 40, fps, config: {damping: 12}});

  const getSub = () => {
    return {
      text: "AI tak dibangun dalam satu bahasa saja, namun Python membuat inovasi AI jauh lebih mudah diakses.",
      words: ["Python", "inovasi AI", "mudah diakses"],
    };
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
      <TechHeader stepText="08 • PENUTUP" />

      <div
        style={{
          width: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 32,
          marginTop: -40,
        }}
      >
        {/* TechLearn Brand Logo / Badge */}
        <div
          style={{
            transform: `scale(${logoSpring})`,
            display: "flex",
            alignItems: "center",
            gap: 16,
            backgroundColor: "rgba(13, 20, 50, 0.9)",
            border: `2px solid ${COLORS.cyan}`,
            borderRadius: 30,
            padding: "20px 48px",
            boxShadow: `0 0 40px rgba(0, 229, 255, 0.3)`,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: COLORS.cyan,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 20px ${COLORS.cyan}`,
            }}
          >
            <span style={{fontSize: 32}}>⚡</span>
          </div>
          <span
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 52,
              color: COLORS.white,
              letterSpacing: "0.04em",
            }}
          >
            TECH<span style={{color: COLORS.cyan}}>LEARN</span>
          </span>
        </div>

        {/* Video Topic */}
        <div
          style={{
            transform: `scale(${textSpring})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <h2
            style={{
              fontFamily: FONT_BODY,
              fontSize: 32,
              color: COLORS.white,
              fontWeight: 600,
              maxWidth: 760,
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?
          </h2>

          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 26,
              color: COLORS.yellow,
              letterSpacing: "0.06em",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            "Learn Technology. Understand the Future."
          </div>
        </div>

        {/* Student Credit Badge */}
        <div
          style={{
            marginTop: 20,
            backgroundColor: "rgba(41, 121, 255, 0.12)",
            border: `1.5px solid ${COLORS.blue}`,
            borderRadius: 20,
            padding: "16px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <span style={{fontFamily: FONT_BODY, fontSize: 20, color: COLORS.textMuted}}>
            Karya Tugas Informatika:
          </span>
          <span style={{fontFamily: FONT_HEADLINE, fontSize: 32, color: COLORS.white}}>
            Azzam Alfarisy • Kelas 12P1B
          </span>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="08 • TECHLEARN EDUKASI"
      />
    </div>
  );
};
