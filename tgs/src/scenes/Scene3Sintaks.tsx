import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene3Sintaks: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Step 1: Line 1 appears (frame 0)
  // Step 2: Line 2 appears (frame 120)
  // Step 3: Numbers cards appear (frame 220)
  // Step 4: Line 3 appears & numbers morph to squared (frame 380)
  // Step 5: Output appears (frame 520)

  const line1Visible = frame >= 20;
  const line2Visible = frame >= 140;
  const line3Visible = frame >= 260;

  // Number morphing progress from frame 380 to 480
  const isMorphDone = frame >= 460;
  const morphProgress = interpolate(frame, [380, 460], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outputSpring = spring({
    frame: frame - 500,
    fps,
    config: {damping: 12},
  });

  const originalNumbers = [1, 2, 3, 4, 5];
  const squaredNumbers = [1, 4, 9, 16, 25];

  // Subtitles
  const getSub = () => {
    if (frame < 260) {
      return {
        text: "Alasan pertama adalah sintaksnya relatif sederhana dan mudah dibaca...",
        words: ["sederhana", "mudah dibaca"],
      };
    } else if (frame < 500) {
      return {
        text: "Pengembang bisa fokus pada logika program dan eksperimen tanpa terbebani kode rumit.",
        words: ["logika program", "eksperimen"],
      };
    } else {
      return {
        text: "List comprehension singkat langsung menghasilkan nilai kuadrat secara elegan.",
        words: ["List comprehension", "kuadrat", "elegan"],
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
      <TechHeader stepText="03 • ALASAN 1: SINTAKS" />

      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center"}}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(255, 214, 0, 0.15)",
              border: `1px solid ${COLORS.yellow}`,
              color: COLORS.yellow,
              fontFamily: FONT_CODE,
              fontSize: 20,
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 12,
              fontWeight: 700,
            }}
          >
            KEUNGGULAN #1
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 48,
              color: COLORS.white,
              margin: 0,
            }}
          >
            SINTAKS BERSIH & EKSPRESIF
          </h1>
        </div>

        {/* Code Editor Window */}
        <div
          style={{
            width: "100%",
            backgroundColor: COLORS.codeBg,
            borderRadius: 24,
            border: `1.5px solid ${COLORS.borderCard}`,
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          {/* Window Header */}
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{display: "flex", gap: 10}}>
              <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
              <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
              <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#27C93F"}} />
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.textMuted}}>
              syntax_demo.py
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 16, color: COLORS.cyan}}>
              Python 3.12
            </div>
          </div>

          {/* Code Lines */}
          <div
            style={{
              padding: "36px 40px",
              fontFamily: FONT_CODE,
              fontSize: 32,
              lineHeight: 1.8,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {/* Line 1 */}
            <div style={{opacity: line1Visible ? 1 : 0, transition: "opacity 0.3s"}}>
              <span style={{color: COLORS.cyan}}>numbers</span>
              <span style={{color: COLORS.white}}> = </span>
              <span style={{color: COLORS.yellow}}>[1, 2, 3, 4, 5]</span>
            </div>

            {/* Line 2 */}
            <div style={{opacity: line2Visible ? 1 : 0, transition: "opacity 0.3s"}}>
              <span style={{color: COLORS.cyan}}>squares</span>
              <span style={{color: COLORS.white}}> = [</span>
              <span style={{color: "#FF79C6"}}>n**2</span>
              <span style={{color: COLORS.blue}}> for </span>
              <span style={{color: COLORS.white}}>n </span>
              <span style={{color: COLORS.blue}}>in </span>
              <span style={{color: COLORS.cyan}}>numbers</span>
              <span style={{color: COLORS.white}}> ]</span>
            </div>

            {/* Line 3 */}
            <div style={{opacity: line3Visible ? 1 : 0, transition: "opacity 0.3s"}}>
              <span style={{color: "#50FA7B"}}>print</span>
              <span style={{color: COLORS.white}}>(</span>
              <span style={{color: COLORS.cyan}}>squares</span>
              <span style={{color: COLORS.white}}>)</span>
            </div>
          </div>
        </div>

        {/* Visual Morphing Elements */}
        {frame >= 200 && (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.textMuted}}>
              {isMorphDone ? "HASIL ELEVASI KUADRAT (n²):" : "TRANSFORMASI ELEMEN DATA:"}
            </div>

            <div style={{display: "flex", gap: 20, justifyContent: "center"}}>
              {originalNumbers.map((num, i) => {
                const currentVal = isMorphDone
                  ? squaredNumbers[i]
                  : Math.round(interpolate(morphProgress, [0, 1], [num, squaredNumbers[i]]));
                const itemColor = isMorphDone ? COLORS.yellow : COLORS.cyan;

                return (
                  <div
                    key={i}
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: 24,
                      backgroundColor: COLORS.bgCard,
                      border: `2px solid ${itemColor}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 8px 24px ${itemColor}33`,
                      transform: isMorphDone ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_HEADLINE,
                        fontSize: 42,
                        color: COLORS.white,
                      }}
                    >
                      {currentVal}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_CODE,
                        fontSize: 16,
                        color: itemColor,
                      }}
                    >
                      idx[{i}]
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Terminal Output */}
        {frame >= 500 && (
          <div
            style={{
              transform: `scale(${outputSpring})`,
              width: "100%",
              backgroundColor: "rgba(0, 230, 118, 0.1)",
              border: `1.5px solid ${COLORS.green}`,
              borderRadius: 20,
              padding: "18px 28px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 22, color: COLORS.green, fontWeight: 700}}>
              OUTPUT:
            </span>
            <span style={{fontFamily: FONT_CODE, fontSize: 26, color: COLORS.white}}>
              [1, 4, 9, 16, 25]
            </span>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="03 • HIGH READABILITY CODE"
      />
    </div>
  );
};
