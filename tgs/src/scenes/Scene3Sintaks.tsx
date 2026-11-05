import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene3Sintaks: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 140f, ~0.0s - 4.67s): "Alasan pertama adalah sintaksnya relatif sederhana dan mudah dibaca."
  // Phase 2 (140 - 265f, ~4.67s - 8.83s): "Ini membuat pengembang bisa lebih fokus pada logika program dan eksperimen,"
  // Phase 3 (265 - 369f, ~8.83s - 12.30s): "daripada menghabiskan banyak waktu menulis kode yang rumit."

  const phase = frame < 140 ? 1 : frame < 265 ? 2 : 3;

  // Code window spring entrance
  const windowSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Code lines typing reveal
  const line1Progress = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Progress = interpolate(frame, [50, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line3Progress = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rawLine1 = "numbers = [1, 2, 3, 4, 5]";
  const rawLine2 = "squares = [n**2 for n in numbers]";
  const rawLine3 = "print(squares)";

  const typedLine1 = rawLine1.slice(0, Math.floor(line1Progress * rawLine1.length));
  const typedLine2 = rawLine2.slice(0, Math.floor(line2Progress * rawLine2.length));
  const typedLine3 = rawLine3.slice(0, Math.floor(line3Progress * rawLine3.length));

  // Blinking terminal cursor
  const cursorBlink = Math.floor(frame / 12) % 2 === 0;

  // Number cards spring entrance (staggered from frame 30 to 70)
  const numbers = [1, 2, 3, 4, 5];
  const squares = [1, 4, 9, 16, 25];

  // Morph transition during Phase 2 (frames 145 to 220)
  const morphProgress = interpolate(frame, [145, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Output badge entrance (Phase 3: frame 265+)
  const outputSpring = spring({
    frame: frame - 265,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Alasan pertama adalah sintaksnya relatif sederhana dan mudah dibaca.",
        words: ["sederhana", "mudah dibaca"],
        label: "KEUNGGULAN #1 • SINTAKS ELEGAN",
      };
    } else if (phase === 2) {
      return {
        text: "Ini membuat pengembang bisa lebih fokus pada logika program dan eksperimen,",
        words: ["logika program", "eksperimen"],
        label: "PRODUKTIVITAS TINGGI",
      };
    } else {
      return {
        text: "daripada menghabiskan banyak waktu menulis kode yang rumit.",
        words: ["menulis kode", "rumit"],
        label: "EFISIENSI PENGEMBANGAN",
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
      <Background decorSeed={3} />

      <Header
        category="ALASAN #1 • SINTAKS ELEGAN"
        line1="KODE LEBIH BERSIH"
        line2="FOKUS PADA LOGIKA"
        tag="READABILITY"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: 40,
          transform: `scale(${windowSpring})`,
        }}
      >
        {/* Terminal / Code Editor Window */}
        <div
          style={{
            width: "100%",
            backgroundColor: COLORS.codeBg,
            border: `2px solid ${COLORS.stroke}`,
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          {/* macOS style Window Titlebar */}
          <div
            style={{
              height: 48,
              backgroundColor: "rgba(18, 26, 68, 0.9)",
              borderBottom: `1px solid ${COLORS.stroke}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 8}}>
              <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
              <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
              <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F"}} />
            </div>
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 14,
                color: COLORS.muted,
                fontWeight: 600,
                letterSpacing: "0.05em",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{color: COLORS.yellow}}>●</span>
              <span>syntax_demo.py</span>
            </div>
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.lime,
                backgroundColor: "rgba(215, 255, 62, 0.1)",
                padding: "2px 8px",
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              Python 3.12
            </div>
          </div>

          {/* Code Body */}
          <div
            style={{
              padding: "28px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              fontFamily: FONT_CODE,
              fontSize: 24,
              lineHeight: 1.6,
            }}
          >
            {/* Line 1 */}
            <div style={{display: "flex", alignItems: "center", gap: 20}}>
              <span style={{color: COLORS.muted, width: 28, fontSize: 18, userSelect: "none"}}>1</span>
              <div>
                <span style={{color: COLORS.cyan}}>numbers</span>
                <span style={{color: COLORS.white}}> = </span>
                <span style={{color: COLORS.yellow}}>
                  {typedLine1.replace("numbers = ", "")}
                </span>
                {frame >= 15 && frame < 50 && cursorBlink && (
                  <span style={{color: COLORS.lime, fontWeight: 900}}>_</span>
                )}
              </div>
            </div>

            {/* Line 2 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                backgroundColor: phase === 2 ? "rgba(215, 255, 62, 0.08)" : "transparent",
                padding: "4px 8px",
                borderRadius: 8,
                transition: "background-color 0.3s",
              }}
            >
              <span style={{color: COLORS.muted, width: 28, fontSize: 18, userSelect: "none"}}>2</span>
              <div>
                <span style={{color: COLORS.lime}}>squares</span>
                <span style={{color: COLORS.white}}> = </span>
                <span style={{color: COLORS.yellow}}>
                  {typedLine2.replace("squares = ", "")}
                </span>
                {frame >= 50 && frame < 90 && cursorBlink && (
                  <span style={{color: COLORS.lime, fontWeight: 900}}>_</span>
                )}
              </div>
            </div>

            {/* Line 3 */}
            <div style={{display: "flex", alignItems: "center", gap: 20}}>
              <span style={{color: COLORS.muted, width: 28, fontSize: 18, userSelect: "none"}}>3</span>
              <div>
                <span style={{color: COLORS.blue}}>print</span>
                <span style={{color: COLORS.white}}>
                  {typedLine3.replace("print", "")}
                </span>
                {frame >= 90 && frame < 130 && cursorBlink && (
                  <span style={{color: COLORS.lime, fontWeight: 900}}>_</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Object Transformation: [1, 2, 3, 4, 5] -> [1, 4, 9, 16, 25] */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 2 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 18,
            padding: "24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Header of Transform Box */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 10}}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: phase === 2 ? COLORS.lime : COLORS.cyan,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: COLORS.white,
                }}
              >
                {phase === 1
                  ? "ARRAY ELEMEN AWAL (LIST)"
                  : phase === 2
                  ? "EKSEKUSI LIST COMPREHENSION (n²)"
                  : "HASIL TRANSFORMASI SELESAI"}
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: phase === 2 ? COLORS.lime : COLORS.muted,
                fontWeight: 700,
              }}
            >
              {phase === 1 ? "input: 5 items" : phase === 2 ? "processing..." : "runtime: 0.12ms"}
            </div>
          </div>

          {/* 5 Number Cards */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            {numbers.map((num, i) => {
              const cardEntrance = spring({
                frame: frame - 25 - i * 6,
                fps,
                config: {damping: 10, mass: 0.5},
              });

              // Idle float
              const idleY = Math.sin(frame * 0.08 + i * 1.2) * 5;

              // Value morphing calculation
              const currentVal = morphProgress < 0.5 ? num : squares[i];
              const cardScale = morphProgress > 0 && morphProgress < 1
                ? 1 + Math.sin(morphProgress * Math.PI) * 0.2
                : 1;

              const isMorphed = morphProgress >= 0.5;

              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 110,
                    backgroundColor: isMorphed ? "#1B285E" : "#121A44",
                    border: `2px solid ${isMorphed ? COLORS.lime : COLORS.stroke}`,
                    borderRadius: 14,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    transform: `scale(${cardEntrance * cardScale}) translateY(${idleY}px)`,
                    position: "relative",
                  }}
                >
                  {/* Calculation formula pill */}
                  <div
                    style={{
                      fontFamily: FONT_CODE,
                      fontSize: 11,
                      fontWeight: 700,
                      color: isMorphed ? COLORS.lime : COLORS.cyan,
                    }}
                  >
                    {isMorphed ? `${num}²` : `idx:${i}`}
                  </div>

                  <div
                    style={{
                      fontFamily: FONT_HEADLINE,
                      fontSize: 36,
                      color: isMorphed ? COLORS.lime : COLORS.white,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {currentVal}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Phase 3 Output Box */}
          {frame >= 265 && (
            <div
              style={{
                transform: `scale(${outputSpring})`,
                marginTop: 8,
                backgroundColor: "rgba(215, 255, 62, 0.08)",
                border: `1.5px solid ${COLORS.lime}`,
                borderRadius: 12,
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 12}}>
                <span
                  style={{
                    backgroundColor: COLORS.lime,
                    color: COLORS.ink,
                    fontFamily: FONT_CODE,
                    fontSize: 12,
                    fontWeight: 900,
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  OUTPUT
                </span>
                <span
                  style={{
                    fontFamily: FONT_CODE,
                    fontSize: 18,
                    fontWeight: 700,
                    color: COLORS.white,
                  }}
                >
                  [1, 4, 9, 16, 25]
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.lime,
                }}
              >
                ✓ Ringkas & Mudah Dipahami
              </span>
            </div>
          )}
        </div>

        {/* Comparison Punchline Card */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(215, 255, 62, 0.08)",
              border: `1.5px solid ${COLORS.lime}`,
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.lime,
                fontWeight: 700,
              }}
            >
              PYTHON (SINTAKS INTUITIF)
            </span>
            <span
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 20,
                color: COLORS.white,
              }}
            >
              1 Baris Elegan
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: COLORS.muted,
              }}
            >
              Cepat bereksperimen logika AI
            </span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: `1.5px solid ${COLORS.stroke}`,
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.muted,
                fontWeight: 700,
              }}
            >
              BAHASA LAIN (VERBOSE)
            </span>
            <span
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 20,
                color: COLORS.muted,
              }}
            >
              10+ Baris Boilerplate
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: COLORS.muted,
              }}
            >
              Alokasi memori & tipe data rumit
            </span>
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
