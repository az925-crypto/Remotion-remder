import React from "react";
import { C } from "../theme";
import { MONO } from "../fonts";
import { ExtraKeys, StatusBar } from "./Chrome";

export const COL_W = 18.6;
export const ROW_H = 43;
export const COLS = 100;
export const ROWS = 20;

export const PIP_OUTPUT = [
  "Collecting textual",
  "  Downloading textual-8.2.8-py3-none-any.whl.metadata (9.1 kB)",
  "Collecting markdown-it-py>=2.1.0 (from markdown-it-py[linkify]>=2.1.0->textual)",
  "  Using cached markdown_it_py-4.2.0-py3-none-any.whl.metadata (7.4 kB)",
  "Collecting mdit-py-plugins (from textual)",
  "  Downloading mdit_py_plugins-0.6.1-py3-none-any.whl.metadata (2.9 kB)",
  "Collecting platformdirs<5,>=3.6.0 (from textual)",
  "  Downloading platformdirs-4.13.7-py3-none-any.whl.metadata (5.4 kB)",
  "Requirement already satisfied: pygments<3.0.0,>=2.19.2 in /data/data/com.termux/files/usr/lib/python3.14/site-packages (from textual) (2.21.0)",
  "Collecting rich>=14.2.0 (from textual)",
  "  Using cached rich-15.0.0-py3-none-any.whl.metadata (18 kB)",
  "Collecting typing-extensions<5.0.0,>=4.4.0 (from textual)",
  "  Downloading typing_extensions-4.16.0-py3-none-any.whl.metadata (3.3 kB)",
  "Collecting mdurl~=0.1 (from markdown-it-py>=2.1.0->markdown-it-py[linkify]>=2.1.0->textual)",
  "  Using cached mdurl-0.1.2-py3-none-any.whl.metadata (1.6 kB)",
  "Collecting linkify-it-py<3,>=1 (from markdown-it-py[linkify]>=2.1.0->textual)",
  "  Downloading linkify_it_py-2.2.0-py3-none-any.whl.metadata (8.6 kB)",
  "Downloading textual-8.2.8-py3-none-any.whl (731 kB)",
  "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 731.4/731.4 kB 2.5 MB/s  0:00:00",
  "Downloading platformdirs-4.13.7-py3-none-any.whl (33 kB)",
  "Downloading typing_extensions-4.16.0-py3-none-any.whl (45 kB)",
  "Using cached markdown_it_py-4.2.0-py3-none-any.whl (91 kB)",
  "Using cached mdurl-0.1.2-py3-none-any.whl (10.0 kB)",
  "Downloading linkify_it_py-2.2.0-py3-none-any.whl (21 kB)",
  "Using cached rich-15.0.0-py3-none-any.whl (310 kB)",
  "Downloading mdit_py_plugins-0.6.1-py3-none-any.whl (66 kB)",
  "Installing collected packages: typing-extensions, platformdirs, mdurl, linkify-it-py, markdown-it-py, rich, mdit-py-plugins, textual",
  "Successfully installed linkify-it-py-2.2.0 markdown-it-py-4.2.0 mdit-py-plugins-0.6.1 mdurl-0.1.2 platformdirs-4.13.7 rich-15.0.0 textual-8.2.8 typing-extensions-4.16.0",
];

const PROMPT = "~ $ ";

// pip mengetik 36.8-38.3, output 38.4-40.3, lalu prompt baru.
const PIP_OUT_START = 38.45;
const PIP_OUT_END = 40.35;
const NANO_START = 40.85;
const RUN_START = 611.85;

const typed = (text: string, start: number, sec: number, cps: number): string => {
  const n = Math.max(0, Math.min(text.length, Math.floor((sec - start) * cps)));
  return text.slice(0, n);
};

export const TerminalView: React.FC<{
  sec: number;
  ctrl?: boolean;
  bubble?: "O" | "X" | null;
}> = ({ sec, ctrl, bubble }) => {
  const pipCmd = typed("pip install textual", 36.767, sec, 11.5);
  const nanoCmd = typed("nano kalkulator.py", NANO_START, sec, 11);
  const runCmd = typed("python kalkulator.py", RUN_START, sec, 13);

  let rows: string[] = [];
  let cursor: { row: number; col: number } | null = null;

  if (sec < PIP_OUT_START) {
    rows = [`${PROMPT}${pipCmd}`];
    cursor = { row: 0, col: PROMPT.length + pipCmd.length };
  } else if (sec < 43.0) {
    const stepped = Math.floor(
      ((sec - PIP_OUT_START) / (PIP_OUT_END - PIP_OUT_START)) * PIP_OUTPUT.length,
    );
    const shown = Math.min(PIP_OUTPUT.length, Math.max(1, stepped + 1));
    rows = [`${PROMPT}pip install textual`, ...PIP_OUTPUT.slice(0, shown)];
    if (sec >= PIP_OUT_END) {
      rows.push(`${PROMPT}${nanoCmd}`);
      cursor = { row: rows.length - 1, col: PROMPT.length + nanoCmd.length };
    }
  } else if (sec < RUN_START) {
    rows = [PROMPT];
    cursor = { row: 0, col: PROMPT.length };
  } else {
    rows = [`${PROMPT}${runCmd}`];
    cursor = { row: 0, col: PROMPT.length + runCmd.length };
  }

  const visible = rows.slice(-ROWS);
  const top = Math.max(0, rows.length - ROWS);
  if (cursor) {
    if (cursor.row >= top) cursor = { ...cursor, row: cursor.row - top };
    else cursor = null;
  }

  const pct = Math.min(1, Math.max(0, (sec - 39.1) / 1.15));
  const drawBar = (line: string): string =>
    line.replace(/━+/g, (bar) => {
      const filled = Math.round(bar.length * pct);
      return "━".repeat(filled) + " ".repeat(bar.length - filled);
    });

  return (
    <div style={{ width: 1920, height: 1080, background: C.termBg, position: "relative" }}>
      <StatusBar sec={sec} />
      <div
        style={{
          width: 100 * COL_W,
          height: ROWS * ROW_H,
          margin: "0 30px",
          fontFamily: MONO,
          fontSize: 31,
          lineHeight: `${ROW_H}px`,
          color: C.termFg,
          fontVariantLigatures: "none",
          whiteSpace: "pre",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {Array.from({ length: ROWS }).map((_, i) => {
          const line = (visible[i] ?? "").slice(0, COLS);
          return (
            <div key={i} style={{ height: ROW_H }}>
              {line ? drawBar(line) : " "}
            </div>
          );
        })}
        {cursor ? (
          <div
            style={{
              position: "absolute",
              left: cursor.col * COL_W,
              top: cursor.row * ROW_H,
              width: COL_W,
              height: ROW_H,
              background: Math.floor(sec * 2) % 2 === 0 ? "#fff" : "transparent",
              color: "#000",
            }}
          >
            {(visible[cursor.row] ?? " ")[cursor.col] ?? " "}
          </div>
        ) : null}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <ExtraKeys ctrl={ctrl} bubble={bubble} />
      </div>
    </div>
  );
};
