import React from "react";
import { interpolate } from "remotion";
import { C } from "../theme";
import { MONO, SANS } from "../fonts";
import { Kalkulator } from "../logic/calc.mjs";

const LEFT = 140;

const typed = (text: string, start: number, sec: number, cps = 18): string =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((sec - start) * cps))));

const Sticker: React.FC<{
  emoji: string;
  bg: string;
  x: number;
  y: number;
  size?: number;
  sec: number;
  delay?: number;
}> = ({ emoji, bg, x, y, size = 170, sec, delay = 0 }) => {
  const t = Math.max(0, sec - delay);
  const pop = interpolate(t, [0, 0.18, 0.32], [0, 1.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const float = Math.sin((sec + delay) * Math.PI) * 12;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + float,
        width: size,
        height: size,
        borderRadius: size / 2,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.52,
        transform: `scale(${pop})`,
        fontFamily: "'Noto Color Emoji', sans-serif",
      }}
    >
      {emoji}
    </div>
  );
};

export const MiniCalculator: React.FC<{ sec: number; start: number }> = ({ sec, start }) => {
  const taps: [number, string][] = [
    [0.9, "1"],
    [1.4, "2"],
    [1.9, "+"],
    [2.4, "3"],
    [2.9, "*"],
    [3.4, "4"],
  ];
  const k = new Kalkulator();
  let last = -1;
  taps.forEach(([dt, key], i) => {
    if (sec - start >= dt) {
      k.tekan(key);
      last = i;
    }
  });
  if (last < 0) {
    k.tampilkan();
  }
  const rows: [string, string, string][][] = [
    [["C", "fn", "clear"], ["DEL", "fn", "back"], ["%", "fn", "percent"], ["÷", "op", "/"]],
    [["7", "num", "7"], ["8", "num", "8"], ["9", "num", "9"], ["×", "op", "*"]],
    [["4", "num", "4"], ["5", "num", "5"], ["6", "num", "6"], ["−", "op", "-"]],
    [["1", "num", "1"], ["2", "num", "2"], ["3", "num", "3"], ["+", "op", "+"]],
    [["0", "num", "0"], [".", "num", "."], ["=", "eq", "equals"]],
  ];
  const bg = (kind: string) =>
    kind === "fn" ? C.fn : kind === "op" ? C.op : kind === "eq" ? C.eq : C.num;
  const fg = (kind: string) =>
    kind === "fn" ? C.fnText : kind === "op" ? C.opText : kind === "eq" ? C.eqText : C.numText;

  return (
    <div
      style={{
        width: 565,
        background: C.panel,
        border: `8px solid ${C.accent}`,
        borderRadius: 60,
        padding: 26,
        boxSizing: "border-box",
      }}
    >
      <div style={{ height: 132, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ fontFamily: MONO, fontSize: 30, color: C.muted, textAlign: "right", minHeight: 44 }}>
          {k.atas ?? ""}
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 64,
            color: k.galat ? C.error : C.text,
            textAlign: "right",
            fontWeight: 700,
            minHeight: 80,
          }}
        >
          {k.besar ?? "0"}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 18 }}>
        {rows.flatMap((row, ri) =>
          row.map(([label, kind, key], ci) => {
            const isZero = label === "0";
            const tapIdx = taps.findIndex(([, kk]) => kk === key);
            const active = tapIdx >= 0 && last === tapIdx && sec - start < taps[tapIdx][0] + 0.2;
            return (
              <div
                key={`${ri}-${ci}`}
                style={{
                  gridColumn: isZero ? "span 2" : "span 1",
                  height: 76,
                  background: bg(kind),
                  color: fg(kind),
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: MONO,
                  fontSize: 36,
                  fontWeight: 700,
                  transform: active ? "scale(0.85)" : "scale(1)",
                }}
              >
                {label}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
};

const fade = (sec: number, start: number, end: number, dur = 0.4) => {
  const a = interpolate(sec, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b = interpolate(sec, [end - dur, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(a, b);
};

export const Intro: React.FC<{ sec: number }> = ({ sec }) => {
  const s1 = fade(sec, 0, 4.2);
  const s2 = fade(sec, 4.0, 9.0);
  const s3 = fade(sec, 8.9, 13.2);
  const s4 = fade(sec, 13.0, 22.1);
  const s5 = fade(sec, 21.9, 24.6);
  const slide = (a: number) => (1 - a) * 40;

  return (
    <div style={{ position: "absolute", inset: 0, background: C.screen, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: s1 }}>
        <div style={{ position: "absolute", left: LEFT, top: 300, width: 1300 }}>
          <div style={{ fontFamily: MONO, fontSize: 140, color: C.text, lineHeight: 1.15, whiteSpace: "nowrap" }}>
            {typed("Assalamualaikum", 1.2, sec, 18)}
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 70,
              color: C.muted,
              marginTop: 26,
              opacity: interpolate(sec, [2.6, 3.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Warahmatullahi Wabarakatuh
          </div>
        </div>
        <Sticker emoji="👋" bg="#3a2a0a" x={1500} y={300} sec={sec} delay={1.6} />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: s2 }}>
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 380,
            width: 320,
            height: 320,
            borderRadius: 160,
            border: `15px solid ${C.accent}`,
            background: "#12233f",
            color: "#60a5fa",
            fontFamily: MONO,
            fontSize: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateX(${slide(s2)}px)`,
          }}
        >
          AA
        </div>
        <div style={{ position: "absolute", left: 520, top: 400, transform: `translateX(${slide(s2)}px)` }}>
          <div style={{ fontFamily: MONO, fontSize: 100, color: C.text }}>M. Azzam Alfarisy</div>
          <div style={{ fontFamily: SANS, fontSize: 66, color: C.muted, marginTop: 18 }}>dari P1B</div>
        </div>
        <Sticker emoji="🎓" bg="#0f2e1b" x={420} y={340} size={140} sec={sec} delay={4.3} />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: s3 }}>
        <div style={{ position: "absolute", left: LEFT, top: 300, width: 900 }}>
          <div style={{ fontFamily: MONO, fontSize: 130, color: C.text, lineHeight: 1.15 }}>
            {typed("Kalkulator", 9.0, sec, 12)}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 130, color: "#D7FF3E", lineHeight: 1.15 }}>
            {typed("Interaktif", 9.7, sec, 12)}
          </div>
          <div style={{ fontFamily: SANS, fontSize: 56, color: C.muted, marginTop: 24 }}>
            dengan Python di Termux
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 34 }}>
            {[
              ["🐍", "Python"],
              ["🎨", "Textual"],
              ["📱", "Termux"],
            ].map(([icon, label]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  border: `3px solid ${C.line}`,
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontFamily: SANS,
                  fontSize: 34,
                  color: C.text,
                }}
              >
                <span style={{ fontFamily: "'Noto Color Emoji', sans-serif", fontSize: 32 }}>{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", left: 1120, top: 220 }}>
          <MiniCalculator sec={sec} start={8.9} />
        </div>
        <Sticker emoji="🧮" bg="#251f45" x={1660} y={170} size={140} sec={sec} delay={9.4} />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: s4 }}>
        <div style={{ position: "absolute", left: LEFT, top: 90 }}>
          <div style={{ fontFamily: MONO, fontSize: 80, color: C.text, lineHeight: 1.2 }}>Source code ada di</div>
          <div style={{ fontFamily: MONO, fontSize: 80, color: C.text, lineHeight: 1.2 }}>
            website portofolio saya
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 210,
            top: 340,
            width: 1500,
            height: 560,
            background: C.panel,
            border: `4px solid ${C.line}`,
            borderRadius: 22,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 72,
              background: "#0b0e14",
              borderBottom: `2px solid ${C.line}`,
              display: "flex",
              alignItems: "center",
              padding: "0 26px",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
              ))}
            </div>
            <div
              style={{
                flex: 1,
                height: 44,
                background: "#161a23",
                borderRadius: 10,
                color: C.text,
                fontFamily: MONO,
                fontSize: 28,
                display: "flex",
                alignItems: "center",
                padding: "0 18px",
              }}
            >
              {typed("https://zamfarisy.my.id/", 14.4, sec, 20)}
              <span style={{ opacity: Math.floor(sec * 2) % 2 ? 1 : 0 }}>▌</span>
            </div>
          </div>
          <div style={{ padding: "36px 44px 40px", display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", gap: 34 }}>
              <div style={{ flex: 1, border: `3px solid ${C.line}`, borderRadius: 18, padding: "22px 30px" }}>
                <div style={{ fontFamily: MONO, fontSize: 42, color: C.text }}>kalkulator.py</div>
                <div style={{ fontFamily: SANS, fontSize: 28, color: C.muted, marginTop: 8 }}>
                  Python + Textual · 211 baris
                </div>
              </div>
              <div
                style={{
                  width: 250,
                  height: 96,
                  borderRadius: 14,
                  background: sec > 20.5 ? C.eq : C.accent,
                  color: sec > 20.5 ? C.eqText : "#fff",
                  fontFamily: SANS,
                  fontSize: 40,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  alignSelf: "center",
                }}
              >
                Download
              </div>
            </div>
            <div
              style={{
                background: "#0b0e14",
                border: `2px solid ${C.line}`,
                borderRadius: 14,
                padding: "16px 24px",
                fontFamily: MONO,
                fontSize: 22,
                lineHeight: 1.5,
                color: C.muted,
                whiteSpace: "pre",
              }}
            >
              {`import ast
import operator
import re

from textual.app import App, ComposeResult
from textual.widgets import Button, Footer, Static`}
            </div>
          </div>
        </div>
        <Sticker emoji="🔗" bg="#12233f" x={1700} y={300} size={120} sec={sec} delay={14.0} />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: s5 }}>
        <div style={{ position: "absolute", left: LEFT, top: 300 }}>
          <div style={{ fontFamily: MONO, fontSize: 170, color: C.text, lineHeight: 1.1 }}>
            {typed("Ayo mulai", 22.0, sec, 14)}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 170, color: "#D7FF3E", lineHeight: 1.1 }}>
            {typed("ngoding!", 22.5, sec, 14)}
          </div>
          <div
            style={{
              marginTop: 60,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#000",
              borderRadius: 16,
              padding: "18px 30px",
              fontFamily: MONO,
              fontSize: 48,
              color: "#fff",
            }}
          >
            ~ ${" "}
            <span style={{ background: "#fff", width: 18, height: 48, display: "inline-block" }} />
          </div>
        </div>
        <Sticker emoji="🚀" bg="#3a2a0a" x={1480} y={330} sec={sec} delay={22.2} />
      </div>
    </div>
  );
};
