import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {FONT_MONO, FONT_SANS} from "../fonts";
import {C, SCENES} from "../theme";
import {Chip, Title, enterStyle} from "../components/ui";

type EqLine = {
  at: number;
  text: string;
  size: number;
  color: string;
  highlight?: boolean;
};

const LINES: EqLine[] = [
  {
    at: 16,
    text: "(x − 4)² + (y + 3)² = 8²",
    size: 44,
    color: C.ink,
  },
  {
    at: 66,
    text: "x² − 8x + 16 + y² + 6y + 9 = 64",
    size: 40,
    color: C.inkSoft,
  },
  {
    at: 116,
    text: "x² + y² − 8x + 6y + 25 − 64 = 0",
    size: 40,
    color: C.inkSoft,
  },
  {
    at: 166,
    text: "x² + y² − 8x + 6y − 39 = 0",
    size: 46,
    color: C.green,
    highlight: true,
  },
];

/** Scene 5 (780-1019): persamaan dibuka bertahap sampai bentuk akhir. */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(
    frame,
    [SCENES.s5.duration - 12, SCENES.s5.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={2} label="LANGKAH 4" fg={C.amber} bg={C.amberSoft} />

      <Title frame={frame} delay={8} size={54}>
        Persamaan lingkaran baru
      </Title>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 272,
          width: 912,
          background: C.panel,
          border: `2px solid ${C.border}`,
          borderRadius: 28,
          padding: "34px 34px 30px",
          ...enterStyle(frame, 10, 24),
        }}
      >
        {LINES.map((line, i) => (
          <div
            key={line.text}
            style={{
              position: "relative",
              height: 104,
              display: "flex",
              alignItems: "center",
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: line.size,
              color: line.color,
              letterSpacing: -0.5,
              ...enterStyle(frame, line.at, 22),
            }}
          >
            {line.highlight ? (
              <div
                style={{
                  position: "absolute",
                  left: -18,
                  right: -18,
                  top: 12,
                  bottom: 12,
                  background: C.greenSoft,
                  border: `3px solid ${C.green}`,
                  borderRadius: 18,
                }}
              />
            ) : null}
            <span style={{position: "relative"}}>{line.text}</span>
            {line.highlight ? (
              <span
                style={{
                  position: "absolute",
                  right: 6,
                  background: C.green,
                  color: C.white,
                  fontFamily: "inherit",
                  fontSize: 26,
                  padding: "6px 16px",
                  borderRadius: 999,
                }}
              >
                ✓ BENAR
              </span>
            ) : null}
          </div>
        ))}

        <div
          style={{
            marginTop: 10,
            fontFamily: FONT_SANS,
            fontWeight: 500,
            fontSize: 32,
            color: C.inkMute,
            ...enterStyle(frame, 186, 20),
          }}
        >
          8² = 64 &nbsp;•&nbsp; 16 + 9 = 25 &nbsp;•&nbsp; 25 − 64 = −39
        </div>
      </div>
    </div>
  );
};
