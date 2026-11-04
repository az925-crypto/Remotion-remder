import React from "react";
import { C } from "../theme";
import { MONO } from "../fonts";
import { ExtraKeys, StatusBar } from "./Chrome";
import type { BufferState } from "../timeline";
import { COL_W, ROWS, ROW_H } from "./Terminal";

const SHORTCUTS_A: [string, string][] = [
  ["^G", "Help"],
  ["^O", "Write Out"],
  ["^W", "Where Is"],
  ["^K", "Cut"],
  ["^T", "Execute"],
  ["^C", "Location"],
];
const SHORTCUTS_B: [string, string][] = [
  ["^X", "Exit"],
  ["^R", "Read File"],
  ["^\\", "Replace"],
  ["^U", "Paste"],
  ["^J", "Justify"],
  ["^/", "Go To Line"],
];
const WRITE_A: [string, string][] = [
  ["^G", "Help"],
  ["M-D", "DOS Format"],
  ["M-A", "Append"],
  ["M-B", "Backup File"],
  ["^C", "Cancel"],
];
const WRITE_B: [string, string][] = [
  ["^T", "Browse"],
  ["M-M", "Mac Format"],
  ["M-P", "Prepend"],
  ["^Q", "New Buffer"],
];

const ShortcutRow: React.FC<{ items: [string, string][] }> = ({ items }) => (
  <div
    style={{
      height: ROW_H,
      background: "#fff",
      color: "#000",
      display: "flex",
      alignItems: "center",
      padding: "0 16px",
      gap: 18,
      fontFamily: MONO,
      fontSize: 27,
      whiteSpace: "nowrap",
    }}
  >
    {items.map(([key, label]) => (
      <span key={key} style={{ display: "flex", gap: 6 }}>
        <span style={{ background: "#000", color: "#fff", padding: "0 5px" }}>{key}</span>
        <span>{label}</span>
      </span>
    ))}
  </div>
);

export const NanoView: React.FC<{
  sec: number;
  state: BufferState;
  writePrompt: boolean;
  wrote: boolean;
  newFile: boolean;
  ctrl?: boolean;
  bubble?: "O" | "X" | null;
}> = ({ sec, state, writePrompt, wrote, newFile, ctrl, bubble }) => {
  const cursorRow = state.cursorLine - state.scroll;
  const solid = Math.floor(sec * 2) % 2 === 0;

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
          color: "#fff",
          fontVariantLigatures: "none",
          whiteSpace: "pre",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: ROW_H,
            background: "#fff",
            color: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 10px",
          }}
        >
          <span>GNU nano 8.4</span>
          <span>kalkulator.py</span>
          <span style={{ opacity: state.modified && !writePrompt && !wrote ? 1 : 0 }}>Modified</span>
        </div>
        {Array.from({ length: 16 }).map((_, i) => {
          const idx = state.scroll + i;
          const line = (state.lines[idx] ?? "").slice(0, 100);
          const isCursor = idx === state.cursorLine;
          if (isCursor && cursorRow >= 0 && cursorRow < 16) {
            const before = line.slice(0, state.cursorCol);
            const ch = line[state.cursorCol] ?? " ";
            const after = line.slice(state.cursorCol + 1);
            return (
              <div key={i} style={{ height: ROW_H }}>
                {before}
                <span
                  style={{
                    background: solid ? "#fff" : "transparent",
                    color: solid ? "#000" : "#fff",
                  }}
                >
                  {ch}
                </span>
                {after}
              </div>
            );
          }
          return (
            <div key={i} style={{ height: ROW_H }}>
              {line || " "}
            </div>
          );
        })}
        <div
          style={{
            height: ROW_H,
            background: writePrompt || wrote || newFile ? "#fff" : "transparent",
            color: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            whiteSpace: "nowrap",
          }}
        >
          {writePrompt
            ? "File Name to Write: kalkulator.py"
            : wrote
              ? "[ Wrote 211 lines ]"
              : newFile
                ? "[ New File ]"
                : ""}
        </div>
        {writePrompt ? (
          <>
            <ShortcutRow items={WRITE_A} />
            <ShortcutRow items={WRITE_B} />
          </>
        ) : (
          <>
            <ShortcutRow items={SHORTCUTS_A} />
            <ShortcutRow items={SHORTCUTS_B} />
          </>
        )}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <ExtraKeys ctrl={ctrl} bubble={bubble} />
      </div>
    </div>
  );
};
