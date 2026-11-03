import React from "react";
import { C, SECTION_NAMES } from "../theme";
import { SANS } from "../fonts";
import { CUES } from "../timeline";

export const StatusBar: React.FC<{ sec: number }> = ({ sec }) => {
  const section = CUES.sections.find((s) => sec >= s.startSec && sec < s.endSec);
  const show = section && sec - section.startSec < 2.5 ? SECTION_NAMES[section.id] ?? section.id : "";
  return (
    <div
      style={{
        height: 48,
        background: "#000",
        color: "#fff",
        fontFamily: SANS,
        fontSize: 26,
        display: "flex",
        alignItems: "center",
        padding: "0 28px",
        position: "relative",
      }}
    >
      <span style={{ width: 300 }}>20:41</span>
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          textAlign: "center",
          color: C.muted,
          opacity: show ? 1 : 0,
        }}
      >
        {show}
      </span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 14, alignItems: "center" }}>
        <span style={{ fontSize: 22 }}>◗◗</span>
        <span
          style={{
            display: "inline-block",
            width: 44,
            height: 22,
            border: "2px solid #fff",
            borderRadius: 4,
            padding: 2,
          }}
        >
          <span style={{ display: "block", width: "78%", height: "100%", background: "#fff" }} />
        </span>
        <span>84%</span>
      </span>
    </div>
  );
};

const KEYS_1 = ["ESC", "/", "—", "HOME", "↑", "END", "PGUP"];
const KEYS_2 = ["TAB", "CTRL", "ALT", "←", "↓", "→", "PGDN"];

export const ExtraKeys: React.FC<{ ctrl?: boolean; bubble?: "O" | "X" | null }> = ({
  ctrl,
  bubble,
}) => {
  const rows = [KEYS_1, KEYS_2];
  return (
    <div style={{ height: 144, background: "#111", display: "flex", flexDirection: "column" }}>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: "flex", height: 72, gap: 2 }}>
          {row.map((key) => {
            const active = ctrl && key === "CTRL";
            return (
              <div
                key={key}
                style={{
                  flex: 1,
                  background: active ? C.accent : C.extra,
                  color: "#fff",
                  fontFamily: SANS,
                  fontSize: 28,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {key}
                {active && bubble ? (
                  <span
                    style={{
                      position: "absolute",
                      top: -64,
                      width: 60,
                      height: 60,
                      borderRadius: 30,
                      background: C.accent,
                      color: "#fff",
                      fontSize: 32,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {bubble}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
