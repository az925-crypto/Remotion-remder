import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {FONT_MONO, FONT_SERIF} from "../fonts";
import {
  caretVisible,
  E,
  fadeWindow,
  FINAL_START,
  SOURCE_URL,
  typedText,
} from "./theme";

type Tok = {t: string; c?: string};

const CodeLine: React.FC<{
  tokens: Tok[];
  size?: number;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({tokens, size = 18, opacity = 1, style}) => {
  return (
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: size,
        lineHeight: 1.3,
        whiteSpace: "pre",
        color: E.ink,
        opacity,
        ...style,
      }}
    >
      {tokens.map((tok, i) => (
        <span key={i} style={{color: tok.c ?? E.ink}}>
          {tok.t}
        </span>
      ))}
    </div>
  );
};

const Caret: React.FC<{frame: number; color?: string}> = ({frame, color = E.acid}) => (
  <span
    style={{
      display: "inline-block",
      width: 10,
      height: "1em",
      marginLeft: 4,
      verticalAlign: "-0.12em",
      background: caretVisible(frame) ? color : "transparent",
    }}
  />
);

const MicroLabel: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({
  children,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT_MONO,
      fontSize: 10,
      letterSpacing: 2.2,
      color: E.dim,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* 01 — Pembuka                                                        */
/* ------------------------------------------------------------------ */
const IntroConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const reveal = interpolate(frame, [8, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [24, 58], [0, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{opacity}}>
      <div style={{display: "flex", alignItems: "flex-end", gap: 26}}>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontStyle: "italic",
            fontSize: 74,
            lineHeight: 0.92,
            color: E.ink,
            clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`,
            transform: `translateY(${(1 - reveal) * 12}px)`,
          }}
        >
          Kalkulator.
        </div>
        <div
          style={{
            paddingBottom: 7,
            paddingLeft: 18,
            borderLeft: `1px solid ${E.line}`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              letterSpacing: 2.4,
              color: E.acid,
              fontWeight: 500,
            }}
          >
            PYTHON × TERMUX
          </div>
          <div
            style={{
              marginTop: 7,
              fontFamily: FONT_MONO,
              fontSize: 10,
              letterSpacing: 1.4,
              color: E.muted,
            }}
          >
            TUGAS INFORMATIKA · 12 P 1 B
          </div>
        </div>
      </div>
      <div style={{marginTop: 9, height: 1, width: lineWidth, background: E.acid, opacity: 0.85}} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 02 — Menyiapkan direktori                                           */
/* ------------------------------------------------------------------ */
const SetupConcept: React.FC<{frame: number; fps: number; opacity: number}> = ({
  frame,
  fps,
  opacity,
}) => {
  const isNano = frame >= 960;
  const fade = interpolate(frame, [isNano ? 960 : 420, (isNano ? 960 : 420) + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (isNano) {
    const command = "nano kalkulator.py";
    const typed = typedText(command, frame, 970, fps, 16);

    return (
      <div style={{opacity: opacity * fade}}>
        <CodeLine
          size={26}
          tokens={[
            {t: "~/Informatika $ ", c: E.acid},
            {t: typed},
          ]}
          style={{lineHeight: 1.35}}
        />
        <div style={{marginTop: 9, display: "flex", alignItems: "center", gap: 10}}>
          <Caret frame={frame} />
          <span style={{fontFamily: FONT_MONO, fontSize: 11, color: E.muted}}>
            file <span style={{color: E.amber}}>kalkulator.py</span> dibuka di editor nano
          </span>
        </div>
      </div>
    );
  }

  const cmd1 = "mkdir Informatika";
  const cmd2 = "cd Informatika";
  const typed1 = typedText(cmd1, frame, 430, fps, 17);
  const typed2 = typedText(cmd2, frame, 520, fps, 20);

  return (
    <div style={{opacity: opacity * fade}}>
      <CodeLine
        size={24}
        tokens={[
          {t: "~ $ ", c: E.acid},
          {t: typed1},
        ]}
        style={{lineHeight: 1.45}}
      />
      <CodeLine
        size={24}
        tokens={[
          {t: "~ $ ", c: E.acid},
          {t: typed2},
        ]}
        style={{lineHeight: 1.45}}
      />
      <div style={{marginTop: 7, display: "flex", alignItems: "center", gap: 10}}>
        <Caret frame={frame} />
        <span style={{fontFamily: FONT_MONO, fontSize: 11, color: E.muted}}>
          menyiapkan folder kerja, lalu masuk ke dalamnya
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 03 — Input & tipe data                                              */
/* ------------------------------------------------------------------ */
const InputConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const seg = frame < 2450 ? 0 : frame < 3150 ? 1 : 2;
  const segStart = seg === 0 ? 1650 : seg === 1 ? 2450 : 3150;
  const fade = interpolate(frame, [segStart, segStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (seg === 0) {
    return (
      <div style={{opacity: opacity * fade}}>
        <CodeLine
          size={19}
          tokens={[
            {t: "angka1", c: E.ink},
            {t: " = ", c: E.dim},
            {t: "float", c: E.acid},
            {t: "("},
            {t: "input", c: E.sky},
            {t: '("Masukan angka pertama: ")', c: E.amber},
            {t: ")"},
          ]}
          style={{lineHeight: 1.4}}
        />
        <div style={{marginTop: 11, display: "flex", alignItems: "flex-end", gap: 18}}>
          <div>
            <div style={{fontFamily: FONT_MONO, fontSize: 28, color: E.amber, lineHeight: 1}}>"2"</div>
            <MicroLabel style={{marginTop: 6}}>TEKS</MicroLabel>
          </div>
          <div style={{fontFamily: FONT_MONO, fontSize: 17, color: E.dim, paddingBottom: 19}}>→</div>
          <div>
            <div style={{fontFamily: FONT_MONO, fontSize: 28, color: E.acid, lineHeight: 1}}>2.0</div>
            <MicroLabel style={{marginTop: 6}}>ANGKA</MicroLabel>
          </div>
          <div
            style={{
              paddingBottom: 3,
              marginLeft: 8,
              fontFamily: FONT_MONO,
              fontSize: 11,
              color: E.dim,
              maxWidth: 380,
              lineHeight: 1.4,
            }}
          >
            input() mengembalikan teks, float() mengubahnya menjadi bilangan.
          </div>
        </div>
      </div>
    );
  }

  if (seg === 1) {
    return (
      <div style={{opacity: opacity * fade}}>
        <CodeLine
          size={19}
          tokens={[
            {t: "operator", c: E.ink},
            {t: " = ", c: E.dim},
            {t: "input", c: E.sky},
            {t: '("Masukan operator (+,-,*,/): ")', c: E.amber},
          ]}
          style={{lineHeight: 1.4}}
        />
        <div style={{marginTop: 12, display: "flex", alignItems: "baseline", gap: 16}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 30, color: E.amber}}>"+"</div>
          <div style={{fontFamily: FONT_MONO, fontSize: 16, color: E.dim}}>→</div>
          <div style={{fontFamily: FONT_MONO, fontSize: 12, color: E.muted}}>
            tetap disimpan sebagai <span style={{color: E.acid}}>teks / str</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{opacity: opacity * fade}}>
      <CodeLine
        size={19}
        tokens={[
          {t: "angka2", c: E.ink},
          {t: " = ", c: E.dim},
          {t: "float", c: E.acid},
          {t: "("},
          {t: "input", c: E.sky},
          {t: '("Masukan angka kedua: ")', c: E.amber},
          {t: ")", c: E.ink},
        ]}
        style={{lineHeight: 1.4}}
      />
      <div style={{marginTop: 12, display: "flex", alignItems: "baseline", gap: 13}}>
        <span style={{fontFamily: FONT_MONO, fontSize: 25, color: E.ink}}>angka1</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 15, color: E.dim}}>[</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 25, color: E.acid}}>operator</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 15, color: E.dim}}>]</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 25, color: E.ink}}>angka2</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 11, color: E.muted, marginLeft: 8}}>
          tiga nilai siap dihitung
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 04 — Logika if / elif / else                                        */
/* ------------------------------------------------------------------ */
const LOGIC_ROWS = [
  {kw: "if", cond: 'operator == "+"', out: "print(angka1 + angka2)"},
  {kw: "elif", cond: 'operator == "-"', out: "print(angka1 - angka2)"},
  {kw: "elif", cond: 'operator == "*"', out: "print(angka1 * angka2)"},
  {kw: "elif", cond: 'operator == "/"', out: "print(angka1 / angka2)"},
  {kw: "else", cond: "", out: 'print("operator tidak valid")'},
];

const LogicConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const active =
    frame < 5000 ? 0 : frame < 5600 ? 1 : frame < 6200 ? 2 : frame < 6600 ? 3 : 4;

  return (
    <div style={{opacity}}>
      {LOGIC_ROWS.map((row, i) => {
        const reveal = interpolate(frame, [4170 + i * 6, 4170 + i * 6 + 9], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const isActive = i === active;

        return (
          <div
            key={row.kw + i}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              opacity: reveal * (isActive ? 1 : 0.33),
              marginBottom: 1,
              lineHeight: 1.2,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                display: "block",
                transform: "translateY(-1px)",
                background: isActive ? E.acid : E.dim,
                boxShadow: isActive ? `0 0 10px ${E.acid}80` : "none",
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: isActive ? E.acid : E.muted,
                width: 46,
              }}
            >
              {row.kw}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                color: isActive ? E.ink : E.muted,
                width: 232,
              }}
            >
              {row.cond}
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 15, color: E.dim, width: 18}}>→</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                color: isActive ? E.ink : E.muted,
              }}
            >
              {row.out}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 05 — Operator aritmatika                                            */
/* ------------------------------------------------------------------ */
const OPERATORS = [
  {glyph: "+", label: "TAMBAH"},
  {glyph: "-", label: "KURANG"},
  {glyph: "*", label: "KALI"},
  {glyph: "/", label: "BAGI"},
];

const OperatorConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const active = frame < 7250 ? 0 : frame < 7800 ? 1 : frame < 8300 ? 2 : 3;

  return (
    <div style={{opacity}}>
      <div style={{display: "flex", justifyContent: "space-between"}}>
        {OPERATORS.map((op, i) => {
          const isActive = i === active;
          return (
            <div key={op.glyph} style={{width: 214}}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 64,
                  lineHeight: 0.9,
                  color: isActive ? E.acid : E.ink,
                  opacity: isActive ? 1 : 0.48,
                  textShadow: isActive ? `0 0 26px ${E.acid}55` : "none",
                }}
              >
                {op.glyph}
              </div>
              <div
                style={{
                  marginTop: 8,
                  width: isActive ? 70 : 22,
                  height: 2,
                  background: isActive ? E.acid : E.line,
                }}
              />
              <div
                style={{
                  marginTop: 7,
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  letterSpacing: 2,
                  color: isActive ? E.ink : E.dim,
                }}
              >
                {op.label}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 7, fontFamily: FONT_MONO, fontSize: 11, color: E.muted}}>
        di Python: <span style={{color: E.acid}}>*</span> untuk kali, <span style={{color: E.acid}}>/</span> untuk bagi
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 06 — Uji coba program                                               */
/* ------------------------------------------------------------------ */
const TestConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const secondRun = frame >= 9200;
  const reveal = interpolate(frame, [8580, 8600], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{opacity: opacity * reveal}}>
      <CodeLine
        size={20}
        tokens={[{t: "$ ", c: E.acid}, {t: "python kalkulator.py"}]}
        style={{lineHeight: 1.35}}
      />
      <CodeLine
        size={20}
        tokens={[
          {t: "2 + 5", c: E.ink},
          {t: "   →   ", c: E.dim},
          {t: "7.0", c: E.acid},
          {t: "   hasil", c: E.muted},
        ]}
        style={{lineHeight: 1.35}}
      />
      <CodeLine
        size={20}
        opacity={secondRun ? 1 : 0.32}
        tokens={[
          {t: "$ ", c: E.acid},
          {t: "python kalkulator.py"},
        ]}
        style={{lineHeight: 1.35, marginTop: 4}}
      />
      <CodeLine
        size={20}
        opacity={secondRun ? 1 : 0.32}
        tokens={[
          {t: "3 * 4", c: E.ink},
          {t: "   →   ", c: E.dim},
          {t: "12.0", c: E.acid},
          {t: "   hasil", c: E.muted},
        ]}
        style={{lineHeight: 1.35}}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 07 — Textual TUI                                                    */
/* ------------------------------------------------------------------ */
const TuiConcept: React.FC<{frame: number; opacity: number}> = ({frame, opacity}) => {
  const glow = 0.7 + Math.sin(frame / 8) * 0.3;
  const keys = ["7", "8", "9", "×", "="];

  return (
    <div style={{opacity}}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "flex-end",
          gap: 12,
          paddingRight: 4,
        }}
      >
        <span style={{fontFamily: FONT_MONO, fontSize: 17, color: E.muted}}>15 + 6</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 18, color: E.dim}}>=</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 40, lineHeight: 1, color: E.ink}}>21</span>
      </div>

      <div style={{marginTop: 8, display: "flex", alignItems: "stretch"}}>
        {keys.map((key) => {
          const isEqual = key === "=";
          return (
            <div
              key={key}
              style={{
                width: 196,
                height: 38,
                borderTop: `1px solid ${isEqual ? E.acid : E.line}`,
                borderBottom: `1px solid ${isEqual ? E.acid : E.lineSoft}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: isEqual ? E.acid : E.ink,
                background: isEqual ? `rgba(216,255,79,${0.08 * glow})` : "transparent",
                boxShadow: isEqual ? `0 0 18px rgba(216,255,79,${0.16 * glow})` : "none",
              }}
            >
              {key}
            </div>
          );
        })}
      </div>

      <div style={{marginTop: 7, display: "flex", justifyContent: "space-between"}}>
        <span style={{fontFamily: FONT_MONO, fontSize: 10, letterSpacing: 1.8, color: E.dim}}>
          KEYPAD · TEXTUAL
        </span>
        <span style={{fontFamily: FONT_MONO, fontSize: 10, color: E.muted}}>
          import textual — semua tombol aktif
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 08 — Penutup (transisi ke kartu akhir)                              */
/* ------------------------------------------------------------------ */
const OutroConcept: React.FC<{opacity: number}> = ({opacity}) => {
  return (
    <div style={{opacity, display: "flex", alignItems: "flex-end", gap: 28}}>
      <div
        style={{
          fontFamily: FONT_SERIF,
          fontStyle: "italic",
          fontSize: 40,
          lineHeight: 1,
          color: E.ink,
        }}
      >
        Terima kasih.
      </div>
      <div style={{paddingLeft: 22, borderLeft: `1px solid ${E.line}`}}>
        <MicroLabel style={{color: E.acid, letterSpacing: 2.8}}>SOURCE CODE KALKULATOR</MicroLabel>
        <div
          style={{
            marginTop: 7,
            fontFamily: FONT_MONO,
            fontSize: 26,
            color: E.acid,
            letterSpacing: -0.5,
          }}
        >
          {SOURCE_URL}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */
export const ConceptStage: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const stageFade = interpolate(frame, [FINAL_START, FINAL_START + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introOpacity = fadeWindow(frame, 0, 420, 16, 14);
  const setupOpacity = fadeWindow(frame, 420, 1650, 12, 14);
  const inputOpacity = fadeWindow(frame, 1650, 4170, 12, 14);
  const logicOpacity = fadeWindow(frame, 4170, 6750, 12, 14);
  const operatorOpacity = fadeWindow(frame, 6750, 8580, 12, 14);
  const testOpacity = fadeWindow(frame, 8580, 10050, 12, 14);
  const tuiOpacity = fadeWindow(frame, 10050, 11040, 12, 14);
  const outroOpacity = fadeWindow(frame, 11040, FINAL_START + 6, 12, 12);

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 1546,
        width: 984,
        height: 140,
        opacity: stageFade,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 10}}>
        <div style={{width: 22, height: 1, background: E.acid, opacity: 0.9}} />
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 9,
            letterSpacing: 3,
            color: E.muted,
            fontWeight: 500,
          }}
        >
          FOKUS
        </div>
      </div>

      <div style={{position: "absolute", top: 28, left: 0, width: 984}}>
        <IntroConcept frame={frame} opacity={introOpacity} />
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <SetupConcept frame={frame} fps={fps} opacity={setupOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <InputConcept frame={frame} opacity={inputOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <LogicConcept frame={frame} opacity={logicOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <OperatorConcept frame={frame} opacity={operatorOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <TestConcept frame={frame} opacity={testOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <TuiConcept frame={frame} opacity={tuiOpacity} />
        </div>
        <div style={{position: "absolute", top: 0, left: 0, width: 984}}>
          <OutroConcept opacity={outroOpacity} />
        </div>
      </div>
    </div>
  );
};
