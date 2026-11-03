import React from "react";
import { C } from "../theme";
import { MONO, SANS } from "../fonts";
import { CUES } from "../timeline";

type Mode = "terminal" | "nano" | "demo";
type Cursor = { x: number; y: number } | null;

const CARD_W = 620;
const CARD_X = 1260;
const TOP = 100;
const EMOJI = "'Noto Color Emoji', sans-serif";

const overlap = (cursor: Cursor, y: number, h: number) =>
  cursor !== null && cursor.y > y - 16 && cursor.y < y + h + 16;

const placeCard = (h: number, cursor: Cursor): number => {
  const bottom = 1080 - 144 - 28 - h;
  if (!cursor) return TOP;
  if (!overlap(cursor, TOP, h)) return TOP;
  if (!overlap(cursor, bottom, h)) return bottom;
  return TOP;
};

const Frame: React.FC<{
  tag: string;
  title: string;
  h: number;
  top: number;
  op: number;
  children: React.ReactNode;
}> = ({ tag, title, h, top, op, children }) => (
  <div
    style={{
      position: "absolute",
      left: CARD_X,
      top,
      width: CARD_W,
      height: h,
      boxSizing: "border-box",
      background: "#10141d",
      border: `2px solid ${C.accent}`,
      borderRadius: 20,
      padding: "20px 24px",
      boxShadow: "0 24px 70px rgba(0,0,0,0.55)",
      opacity: op,
      transform: `translateY(${(1 - op) * 14}px)`,
      fontFamily: SANS,
      color: C.text,
      overflow: "hidden",
    }}
  >
    <div style={{ fontSize: 17, letterSpacing: 2.4, color: C.accent, fontWeight: 700 }}>
      {tag.toUpperCase()}
    </div>
    <div style={{ fontSize: 29, fontWeight: 800, marginTop: 2, marginBottom: 14 }}>{title}</div>
    {children}
  </div>
);

const EvalVsAst: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ display: "flex", gap: 12 }}>
      <span style={{ fontFamily: EMOJI, fontSize: 26 }}>❌</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: MONO, fontSize: 23, color: C.error }}>eval(expr)</div>
        <div style={{ fontSize: 20, color: C.muted, marginTop: 2 }}>
          menjalankan kode Python apa pun dari input
        </div>
      </div>
    </div>
    <div
      style={{
        fontFamily: MONO,
        fontSize: 17,
        color: "#fca5a5",
        background: "#2a1416",
        borderRadius: 8,
        padding: "8px 12px",
        whiteSpace: "nowrap",
      }}
    >
      __import__(&quot;os&quot;).system(&quot;...&quot;)
    </div>
    <div style={{ display: "flex", gap: 12, marginTop: 2 }}>
      <span style={{ fontFamily: EMOJI, fontSize: 26 }}>✅</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: MONO, fontSize: 23, color: C.eq }}>safe_eval(expr)</div>
        <div style={{ fontSize: 20, color: C.muted, marginTop: 2 }}>
          hanya angka dan operator yang dikenal
        </div>
      </div>
    </div>
    <div
      style={{
        fontFamily: MONO,
        fontSize: 17,
        color: "#86efac",
        background: "#0f2a1a",
        borderRadius: 8,
        padding: "8px 12px",
        whiteSpace: "nowrap",
      }}
    >
      OPS = {"{"} ast.Add, ast.Sub, ast.Mult, ast.Div {"}"}
    </div>
  </div>
);

const NODE = (x: number, y: number, w: number, color: string): React.CSSProperties => ({
  position: "absolute",
  left: x,
  top: y,
  width: w,
  height: 32,
  boxSizing: "border-box",
  border: `2px solid ${color}`,
  borderRadius: 8,
  background: "#0d1117",
  color,
  fontFamily: MONO,
  fontSize: 17,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  whiteSpace: "nowrap",
});

const AstTree: React.FC = () => (
  <div style={{ position: "relative", width: 572, height: 236 }}>
    <svg width={572} height={236} style={{ position: "absolute", inset: 0 }}>
      <g stroke="#4b5563" strokeWidth={2}>
        <line x1={286} y1={32} x2={286} y2={62} />
        <line x1={286} y1={94} x2={106} y2={132} />
        <line x1={286} y1={94} x2={466} y2={132} />
        <line x1={466} y1={164} x2={350} y2={200} />
        <line x1={466} y1={164} x2={500} y2={200} />
      </g>
    </svg>
    <div style={NODE(206, 0, 160, C.muted)}>Expression</div>
    <div style={NODE(206, 62, 160, C.accent)}>BinOp +</div>
    <div style={NODE(26, 132, 160, C.eq)}>Constant 2</div>
    <div style={NODE(386, 132, 160, C.accent)}>BinOp *</div>
    <div style={NODE(290, 200, 120, C.eq)}>Constant 3</div>
    <div style={NODE(440, 200, 120, C.eq)}>Constant 4</div>
    <div
      style={{
        position: "absolute",
        left: 376,
        top: 8,
        fontFamily: MONO,
        fontSize: 18,
        color: C.dim,
      }}
    >
      2 + 3 × 4
    </div>
  </div>
);

const FloatCard: React.FC = () => (
  <div>
    <div style={{ fontFamily: MONO, fontSize: 26, color: C.muted }}>0.1 + 0.2</div>
    <div style={{ fontFamily: MONO, fontSize: 31, color: "#fbbf24", marginTop: 4 }}>
      0.30000000000000004
    </div>
    <div style={{ fontSize: 20, color: C.muted, margin: "10px 0 6px" }}>
      dibulatkan ke 10 digit signifikan:
    </div>
    <div style={{ fontFamily: MONO, fontSize: 46, color: C.eq, fontWeight: 700 }}>0.3</div>
    <div style={{ fontFamily: MONO, fontSize: 18, color: C.dim, marginTop: 6 }}>
      f&quot;{"{"}n:.10g{"}"}&quot;
    </div>
  </div>
);

const CanFocus: React.FC = () => (
  <div>
    <div
      style={{
        fontFamily: MONO,
        fontSize: 23,
        background: "#0d1117",
        border: `1px solid ${C.line}`,
        borderRadius: 8,
        padding: "10px 12px",
        whiteSpace: "pre",
      }}
    >
      <span style={{ color: "#c084fc" }}>class</span> Key(Button,{"\n"}
      {"    "}can_focus=<span style={{ color: "#fbbf24" }}>False</span>):
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
      {[
        "tombol tidak merebut fokus keyboard",
        "Tab tetap berpindah antar-widget",
        "karakter langsung masuk ke on_key",
      ].map((t) => (
        <div key={t} style={{ display: "flex", gap: 10, fontSize: 21, color: C.muted }}>
          <span style={{ color: C.eq }}>✓</span>
          {t}
        </div>
      ))}
    </div>
  </div>
);

const Swatches: React.FC = () => {
  const items = [
    [".num", C.num, C.numText],
    [".fn", C.fn, C.fnText],
    [".op", C.op, C.opText],
    [".eq", C.eq, C.eqText],
  ];
  return (
    <div style={{ display: "flex", gap: 12 }}>
      {items.map(([label, bg, fg]) => (
        <div key={String(label)} style={{ flex: 1, textAlign: "center" }}>
          <div
            style={{
              height: 104,
              borderRadius: 12,
              background: String(bg),
              color: String(fg),
              fontFamily: MONO,
              fontSize: 27,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {label}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 17, color: C.muted, marginTop: 8 }}>
            {String(bg)}
          </div>
        </div>
      ))}
    </div>
  );
};

const Flow: React.FC = () => {
  const steps = [
    "Button.Pressed",
    "on_button_pressed(event)",
    "tekan(event.button.kode)",
    "tampilkan()",
    "Static.update(teks)",
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {steps.map((s, i) => (
        <div
          key={s}
          style={{
            height: 38,
            borderRadius: 8,
            background: i === steps.length - 1 ? "#0f2a1a" : "#0d1117",
            border: `1px solid ${i === steps.length - 1 ? C.eq : C.line}`,
            color: i === steps.length - 1 ? "#86efac" : C.text,
            fontFamily: MONO,
            fontSize: 20,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 12px",
          }}
        >
          <span style={{ width: 16, color: i === 0 ? "transparent" : C.dim, fontSize: 16 }}>
            ↳
          </span>
          {s}
        </div>
      ))}
    </div>
  );
};

const Rules: React.FC = () => {
  const rules = [
    ["Operator baru", "mengganti operator terakhir"],
    ["Titik", "hanya satu per angka"],
    ["Nol di depan", "05 otomatis jadi 5"],
    ["Setelah hasil", "angka baru mulai ekspresi baru"],
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {rules.map(([a, b], i) => (
        <div key={a} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              background: C.accent,
              color: "#fff",
              fontSize: 17,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: 2,
            }}
          >
            {i + 1}
          </span>
          <div style={{ fontSize: 20, lineHeight: 1.25 }}>
            <span style={{ fontWeight: 800 }}>{a}</span>
            <span style={{ color: C.muted }}> — {b}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const LiveResult: React.FC = () => (
  <div>
    <div style={{ fontFamily: MONO, fontSize: 21, color: "#93c5fd", whiteSpace: "nowrap" }}>
      safe_eval(ekspresi.rstrip(&quot;+-*/&quot;))
    </div>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        marginTop: 18,
        fontFamily: MONO,
      }}
    >
      <div>
        <div style={{ fontSize: 17, color: C.dim }}>sedang diketik</div>
        <div style={{ fontSize: 38, color: C.text }}>12 + 3 ×</div>
      </div>
      <div style={{ fontSize: 30, color: C.dim }}>→</div>
      <div>
        <div style={{ fontSize: 17, color: C.dim }}>hasil live</div>
        <div style={{ fontSize: 52, color: C.eq, fontWeight: 700 }}>15</div>
      </div>
    </div>
    <div style={{ fontSize: 19, color: C.muted, marginTop: 12 }}>
      begitu <span style={{ fontFamily: MONO, color: C.text }}>4</span> diketik, hasil berubah jadi{" "}
      <span style={{ fontFamily: MONO, color: C.eq }}>24</span>.
    </div>
  </div>
);

const CARD_BODY: Record<string, React.ReactNode> = {
  "eval-vs-ast": <EvalVsAst />,
  "ast-tree": <AstTree />,
  "float-card": <FloatCard />,
  "can-focus": <CanFocus />,
  swatches: <Swatches />,
  flow: <Flow />,
  rules: <Rules />,
  "live-result": <LiveResult />,
};

const CARD_META: Record<string, { tag: string; title: string; h: number }> = {
  "eval-vs-ast": { tag: "keamanan", title: "Kenapa bukan eval()?", h: 334 },
  "ast-tree": { tag: "safe_eval", title: "AST untuk 2 + 3 × 4", h: 352 },
  "float-card": { tag: "format_number", title: "Kenapa 0.1 + 0.2?", h: 286 },
  "can-focus": { tag: "class Key", title: "Tombol tanpa fokus", h: 300 },
  swatches: { tag: "CSS", title: "Palet warna tombol", h: 262 },
  flow: { tag: "alur", title: "Satu ketukan tombol", h: 322 },
  rules: { tag: "masukkan()", title: "Empat aturan input", h: 300 },
  "live-result": { tag: "tampilkan()", title: "Hasil live sebelum Enter", h: 310 },
};

const Toast: React.FC<{
  emoji: string;
  text: string;
  x: number;
  y: number;
  op: number;
}> = ({ emoji, text, x, y, op }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 460,
      height: 86,
      boxSizing: "border-box",
      background: "rgba(16,20,29,0.97)",
      border: `2px solid ${C.accent}`,
      borderRadius: 16,
      boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 20px",
      opacity: op,
      transform: `translateY(${(1 - op) * 10}px)`,
      fontFamily: SANS,
      color: C.text,
      fontSize: 28,
      fontWeight: 700,
    }}
  >
    <span style={{ fontFamily: EMOJI, fontSize: 36 }}>{emoji}</span>
    <span>{text}</span>
  </div>
);

export const Popups: React.FC<{ sec: number; cursor: Cursor; mode: Mode }> = ({
  sec,
  cursor,
  mode,
}) => {
  const active = CUES.overlays.find((o) => {
    if (sec < o.startSec || sec >= o.endSec) return false;
    if (mode === "demo") return o.id === "toast-error";
    return o.id !== "toast-error";
  });
  if (!active) return null;

  const op = Math.max(
    0,
    Math.min(1, (sec - active.startSec) / 0.18, (active.endSec - sec) / 0.18),
  );

  if (active.kind === "toast") {
    const text = active.text ?? "";
    if (mode === "demo") {
      return (
        <Toast emoji={active.emoji ?? "✅"} text={text} x={1410} y={70} op={op} />
      );
    }
    const bottom = 1080 - 144 - 24 - 86;
    const top = 64;
    const hitsCursor = (y: number) =>
      cursor !== null && cursor.y > y - 12 && cursor.y < y + 98 && cursor.x > 1410 - 24;
    const y = !hitsCursor(bottom) ? bottom : !hitsCursor(top) ? top : bottom;
    return <Toast emoji={active.emoji ?? "✅"} text={text} x={1410} y={y} op={op} />;
  }

  const meta = CARD_META[active.id];
  const body = CARD_BODY[active.id];
  if (!meta || !body) return null;
  return (
    <Frame tag={meta.tag} title={meta.title} h={meta.h} top={placeCard(meta.h, cursor)} op={op}>
      {body}
    </Frame>
  );
};

