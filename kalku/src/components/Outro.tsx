import React from "react";
import { interpolate } from "remotion";
import { C } from "../theme";
import { MONO, SANS } from "../fonts";

const START = 662.05;

export const Outro: React.FC<{ sec: number }> = ({ sec }) => {
  const t = sec - START;
  const op = interpolate(t, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typed = Math.max(0, Math.min(15, Math.floor((t - 0.55) * 12)));
  const title = "Sampai jumpa!".slice(0, typed);
  const rise = (delay: number) =>
    interpolate(t, [delay, delay + 0.5], [24, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#080b11",
        opacity: op,
        overflow: "hidden",
        fontFamily: SANS,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: 450,
          left: -260,
          top: -340,
          background: "radial-gradient(circle, rgba(59,130,246,0.24), rgba(8,11,17,0))",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: 350,
          right: -180,
          bottom: -300,
          background: "radial-gradient(circle, rgba(34,197,94,0.20), rgba(8,11,17,0))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 110,
          fontFamily: MONO,
          fontSize: 24,
          letterSpacing: 5,
          color: C.accent,
        }}
      >
        SELESAI
      </div>
      <div style={{ position: "absolute", left: 145, top: 210, width: 1500 }}>
        <div style={{ fontFamily: MONO, fontSize: 148, lineHeight: 1.05, color: C.text }}>
          {title}
          <span style={{ opacity: typed < 15 || Math.floor(sec * 2) % 2 ? 1 : 0, color: "#D7FF3E" }}>
            ▌
          </span>
        </div>
        <div
          style={{
            fontSize: 48,
            color: C.muted,
            marginTop: 34,
            opacity: interpolate(t, [1.1, 1.6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${rise(1.1)}px)`,
          }}
        >
          Terima kasih sudah menonton.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 150,
          top: 610,
          display: "flex",
          gap: 24,
          opacity: interpolate(t, [1.4, 1.9], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${rise(1.4)}px)`,
        }}
      >
        <div
          style={{
            width: 430,
            height: 128,
            boxSizing: "border-box",
            borderRadius: 16,
            background: "#10141d",
            border: `2px solid ${C.line}`,
            display: "flex",
            alignItems: "center",
            padding: "0 26px",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 12,
              background: "#12233f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: MONO,
              fontSize: 24,
              color: "#93c5fd",
            }}
          >
            .py
          </div>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 28, color: C.text }}>kalkulator.py</div>
            <div style={{ fontSize: 20, color: C.muted, marginTop: 2 }}>211 baris · Python + Textual</div>
          </div>
        </div>
        <div
          style={{
            height: 128,
            boxSizing: "border-box",
            borderRadius: 16,
            background: "#10141d",
            border: `2px solid ${C.line}`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 30px",
          }}
        >
          <div style={{ fontSize: 27, fontWeight: 800, color: C.text }}>M. Azzam Alfarisy</div>
          <div style={{ fontSize: 20, color: C.muted, marginTop: 4 }}>P1B · Termux</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 152,
          bottom: 86,
          fontFamily: MONO,
          fontSize: 25,
          color: C.dim,
          opacity: interpolate(t, [2.0, 2.4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ~ ${" "}
        <span style={{ color: C.muted }}>video selesai</span>
        <span
          style={{
            display: "inline-block",
            width: 14,
            height: 26,
            background: "#fff",
            marginLeft: 8,
            verticalAlign: "-4px",
            opacity: Math.floor(sec * 2) % 2 ? 1 : 0,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          right: 190,
          top: 330,
          width: 250,
          height: 250,
          borderRadius: 125,
          background: "#251f45",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 130,
          fontFamily: "'Noto Color Emoji', sans-serif",
          transform: `translateY(${Math.sin(sec * Math.PI) * 10}px)`,
        }}
      >
        👋
      </div>
    </div>
  );
};
