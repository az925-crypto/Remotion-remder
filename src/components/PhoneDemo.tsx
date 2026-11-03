import React from "react";
import { interpolate } from "remotion";
import { C } from "../theme";
import { MONO, SANS } from "../fonts";
import { Kalkulator } from "../logic/calc.mjs";
import seq from "../data/phone-seq.json";

type Seq = { t: number; key: string }[];
const SEQ = seq as Seq;

const BTN: [string, string, string][] = [
  ["C", "fn", "clear"],
  ["DEL", "fn", "back"],
  ["%", "fn", "percent"],
  ["÷", "op", "/"],
  ["7", "num", "7"],
  ["8", "num", "8"],
  ["9", "num", "9"],
  ["×", "op", "*"],
  ["4", "num", "4"],
  ["5", "num", "5"],
  ["6", "num", "6"],
  ["−", "op", "-"],
  ["1", "num", "1"],
  ["2", "num", "2"],
  ["3", "num", "3"],
  ["+", "op", "+"],
  ["0", "num", "0"],
  [".", "num", "."],
  ["=", "eq", "equals"],
];

const color = (kind: string) =>
  kind === "fn" ? C.fn : kind === "op" ? C.op : kind === "eq" ? C.eq : C.num;
const textColor = (kind: string) =>
  kind === "fn" ? C.fnText : kind === "op" ? C.opText : kind === "eq" ? C.eqText : C.numText;

const btnPos = (key: string): { row: number; col: number; span: number } => {
  const idx = BTN.findIndex((b) => b[2] === key);
  if (key === "0") return { row: 4, col: 0, span: 2 };
  if (idx < 4) return { row: 0, col: idx, span: 1 };
  if (idx < 8) return { row: 1, col: idx - 4, span: 1 };
  if (idx < 12) return { row: 2, col: idx - 8, span: 1 };
  if (idx < 16) return { row: 3, col: idx - 12, span: 1 };
  return { row: 4, col: key === "equals" ? 3 : key === "." ? 2 : 1, span: 1 };
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const RUN_CMD = "python kalkulator.py";
const RUN_START = 611.85;
const RUN_CPS = 13;
const RUN_END = RUN_START + RUN_CMD.length / RUN_CPS;

const TerminalPanel: React.FC<{ sec: number }> = ({ sec }) => {
  const n = Math.max(0, Math.min(RUN_CMD.length, Math.floor((sec - RUN_START) * RUN_CPS)));
  const typed = RUN_CMD.slice(0, n);
  const launched = sec >= RUN_END;
  const caretOn = Math.floor(sec * 2) % 2 === 0;
  const enter = interpolate(sec, [611.0, 611.45], [0, 1], clamp);
  const dots = ".".repeat(1 + (Math.floor(sec * 2) % 3));

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 96,
        width: 800,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 22}px)`,
      }}
    >
      <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid #262c3a", background: "#0b0d13" }}>
        <div
          style={{
            height: 54,
            background: "#161a24",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 20px",
          }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, opacity: 0.85 }} />
          ))}
          <span style={{ marginLeft: 14, fontFamily: MONO, fontSize: 18, color: C.muted }}>Termux</span>
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 16, color: C.dim }}>~/kalkulator</span>
        </div>
        <div
          style={{
            padding: "26px 26px 30px",
            fontFamily: MONO,
            fontSize: 27,
            lineHeight: "40px",
            color: C.termFg,
            whiteSpace: "pre",
          }}
        >
          <div>
            {`~ $ ${typed}`}
            {launched ? null : (
              <span style={{ background: caretOn ? "#fff" : "transparent", color: "#000" }}>
                {RUN_CMD[n] ?? " "}
              </span>
            )}
          </div>
          <div style={{ color: C.muted, height: 40 }}>{launched ? `menjalankan kalkulator${dots}` : " "}</div>
          <div style={{ color: sec > RUN_END + 0.7 ? C.eq : "transparent", height: 40 }}>
            ✓ kalkulator aktif di layar kanan
          </div>
        </div>
      </div>
    </div>
  );
};

export const PhoneDemo: React.FC<{ sec: number }> = ({ sec }) => {
  const k = new Kalkulator();
  let last: { key: string; t: number } | null = null;
  for (const s of SEQ) {
    if (sec >= s.t) {
      k.tekan(s.key);
      last = s;
    }
  }
  if (!last) k.tampilkan();

  const ripple = last && sec - last.t < 0.3 ? last : null;
  const rp = ripple ? btnPos(ripple.key) : null;
  const ripT = ripple ? (sec - ripple.t) / 0.3 : 0;

  const checks = [
    { t: 619.9, text: "12 + 3 × 4 → 24 (sebelum =)" },
    { t: 633.8, text: "0.1 + 0.2 → 0.3" },
    { t: 639.6, text: "5 ÷ 0 → error merah, tidak crash" },
    { t: 644.8, text: "0 lalu 5 → 5" },
    { t: 650.6, text: "bisa pakai keyboard" },
  ];

  const phoneIn = interpolate(sec, [RUN_END, RUN_END + 0.55], [0, 1], clamp);
  const listIn = interpolate(sec, [611.3, 611.8], [0, 1], clamp);

  const screenW = 500;
  const gridW = 428;
  const keyW = (gridW - 3 * 10) / 4;

  return (
    <div style={{ position: "absolute", inset: 0, background: C.screen }}>
      <TerminalPanel sec={sec} />

      <div
        style={{
          position: "absolute",
          left: 100,
          top: 455,
          width: 800,
          opacity: listIn,
          transform: `translateY(${(1 - listIn) * 16}px)`,
        }}
      >
        <div style={{ fontFamily: SANS, fontSize: 30, color: C.muted, marginBottom: 24 }}>
          lima uji coba
        </div>
        {checks.map((c) => {
          const done = sec >= c.t;
          const pop = done
            ? interpolate(sec, [c.t, c.t + 0.2, c.t + 0.36], [0.82, 1.08, 1], clamp)
            : 1;
          return (
            <div
              key={c.text}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 22,
                opacity: done ? 1 : 0.45,
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  border: `2px solid ${done ? C.eq : C.dim}`,
                  background: done ? C.eq : "transparent",
                  color: C.eqText,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SANS,
                  fontSize: 21,
                  flexShrink: 0,
                  marginTop: 3,
                  transform: `scale(${pop})`,
                }}
              >
                {done ? "✓" : ""}
              </span>
              <span style={{ fontFamily: SANS, fontSize: 28, lineHeight: 1.25, color: done ? C.text : C.muted }}>
                {c.text}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 1180,
          top: 40,
          width: 560,
          height: 1000,
          background: "#1a1a1a",
          borderRadius: 56,
          padding: 30,
          boxSizing: "border-box",
          opacity: phoneIn,
          transform: `translateX(${(1 - phoneIn) * 80}px) scale(${0.96 + phoneIn * 0.04})`,
        }}
      >
        <div
          style={{
            width: screenW,
            height: 940,
            background: C.screen,
            borderRadius: 34,
            overflow: "hidden",
            position: "relative",
            fontFamily: MONO,
          }}
        >
          <div
            style={{
              height: 36,
              background: "#000",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              fontFamily: SANS,
              fontSize: 18,
            }}
          >
            <span>20:41</span>
            <span style={{ marginLeft: "auto" }}>◗◗ 84%</span>
          </div>

          <div
            style={{
              height: 904,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: C.screen,
              position: "relative",
            }}
          >
            <div
              style={{
                width: 466,
                background: C.panel,
                border: `2px solid ${C.accent}`,
                borderRadius: 18,
                padding: "14px 12px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ height: 44, color: C.dim, fontSize: 17, textAlign: "right", whiteSpace: "pre-line", lineHeight: "22px" }}>
                {k.riwayat.join("\n")}
              </div>
              <div style={{ height: 22, color: C.muted, fontSize: 17, textAlign: "right", whiteSpace: "nowrap" }}>
                {k.atas ?? ""}
              </div>
              <div
                style={{
                  height: 46,
                  color: k.galat ? C.error : C.text,
                  fontSize: 27,
                  fontWeight: 700,
                  textAlign: "right",
                  lineHeight: "46px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                {k.besar ?? "0"}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 10,
                  marginTop: 10,
                  position: "relative",
                }}
              >
                {BTN.map(([label, kind, key]) => (
                  <div
                    key={key}
                    style={{
                      gridColumn: key === "0" ? "span 2" : "span 1",
                      height: 62,
                      background: color(kind),
                      color: textColor(kind),
                      borderRadius: 6,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: MONO,
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    {label}
                  </div>
                ))}
                {rp && ripple ? (
                  <div
                    style={{
                      position: "absolute",
                      left: rp.col * (keyW + 10) + (rp.span === 2 ? keyW / 2 : 0),
                      top: rp.row * 72 + 31 - 28,
                      width: 56,
                      height: 56,
                      borderRadius: 28,
                      background: "rgba(255,255,255,0.30)",
                      transform: `scale(${0.6 + ripT * 1.5})`,
                      opacity: 1 - ripT,
                      pointerEvents: "none",
                    }}
                  />
                ) : null}
              </div>
              <div
                style={{
                  height: 28,
                  marginTop: 10,
                  background: "#111827",
                  color: "#e5e7eb",
                  fontFamily: SANS,
                  fontSize: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  paddingLeft: 8,
                }}
              >
                <span style={{ background: "#374151", padding: "2px 6px" }}>q</span>
                <span>Keluar</span>
              </div>
            </div>

            {sec > 648 && sec < 651.5 ? (
              <div
                style={{
                  position: "absolute",
                  bottom: 26,
                  right: 24,
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  background: "#251f45",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 34,
                  fontFamily: "'Noto Color Emoji', sans-serif",
                }}
              >
                ⌨️
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {sec > 650 ? (
        <div
          style={{
            position: "absolute",
            right: 30,
            top: 690,
            width: 150,
            height: 150,
            borderRadius: 75,
            background: "#12233f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 76,
            fontFamily: "'Noto Color Emoji', sans-serif",
            transform: `translateY(${Math.sin(sec * Math.PI) * 12}px)`,
          }}
        >
          📱
        </div>
      ) : null}
    </div>
  );
};
