import React from "react";
import {interpolate, spring, useCurrentFrame} from "remotion";
import {FONT_MONO} from "../fonts";
import {C, MATH, SCENES} from "../theme";
import {Chip, Title, enterStyle} from "../components/ui";

/** Scene 6 (1020-1199): pilihan A-E, jawaban B menyala + jebakan A dan D. */
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(
    frame,
    [SCENES.s6.duration - 12, SCENES.s6.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const punch = spring({
    frame: frame - 88,
    fps: 30,
    config: {damping: 12, stiffness: 200, mass: 0.7},
  });

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={2} label="JAWABAN" fg={C.green} bg={C.greenSoft} />

      <Title frame={frame} delay={8} size={54}>
        Persamaan yang tepat
      </Title>

      {MATH.options.map((opt, i) => {
        const isB = opt.key === "B";
        const enter = enterStyle(frame, 12 + i * 14, 24);
        return (
          <div
            key={opt.key}
            style={{
              position: "absolute",
              left: 84,
              top: 276 + i * 110,
              width: 912,
              height: 92,
              display: "flex",
              alignItems: "center",
              background: isB ? C.greenSoft : C.panel,
              border: `3px solid ${isB ? C.green : C.border}`,
              borderRadius: 22,
              ...enter,
              transform: isB
                ? `scale(${1 + 0.02 * punch}) ${enter.transform}`
                : enter.transform,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                marginLeft: 18,
                borderRadius: "50%",
                background: isB ? C.green : C.blueSoft,
                color: isB ? C.white : C.blue,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 30,
              }}
            >
              {opt.key}
            </div>
            <div
              style={{
                marginLeft: 22,
                fontFamily: FONT_MONO,
                fontWeight: 700,
                fontSize: 38,
                color: isB ? C.green : C.ink,
                letterSpacing: -0.5,
              }}
            >
              {opt.text}
            </div>
            {isB ? (
              <div
                style={{
                  position: "absolute",
                  right: 18,
                  background: C.green,
                  color: C.white,
                  fontSize: 26,
                  fontWeight: 800,
                  padding: "8px 18px",
                  borderRadius: 999,
                  opacity: Math.min(1, punch),
                }}
              >
                ✓ BENAR
              </div>
            ) : null}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 846,
          width: 912,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "18px 26px",
          background: C.panel,
          border: `2px solid ${C.border}`,
          borderLeft: `8px solid ${C.amber}`,
          borderRadius: 20,
          fontSize: 34,
          fontWeight: 500,
          color: C.ink,
          ...enterStyle(frame, 104, 22),
        }}
      >
        <b style={{color: C.amber}}>A</b>
        <span>r = 4: ini lingkaran semula (lupa ×2)</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 952,
          width: 912,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "18px 26px",
          background: C.panel,
          border: `2px solid ${C.border}`,
          borderLeft: `8px solid ${C.red}`,
          borderRadius: 20,
          fontSize: 34,
          fontWeight: 500,
          color: C.ink,
          ...enterStyle(frame, 120, 22),
        }}
      >
        <b style={{color: C.red}}>D</b>
        <span>r = 0: cuma satu titik, bukan lingkaran</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 1076,
          padding: "18px 34px",
          background: C.panel,
          border: `3px solid ${C.green}`,
          borderRadius: 22,
          fontSize: 50,
          fontWeight: 800,
          color: C.green,
          ...enterStyle(frame, 136, 24),
        }}
      >
        Jawaban: B
      </div>
    </div>
  );
};
