import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS} from "../theme";
import {FONT_CODE} from "../fonts";

interface CodeEditorProps {
  filename?: string;
  lines: Array<{
    num: number;
    text: string;
    highlight?: boolean;
    isError?: boolean;
  }>;
  width?: number;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  filename = "KasirLogic.ts",
  lines,
  width = 680,
}) => {
  const frame = useCurrentFrame();
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        width,
        backgroundColor: "#0A0F24",
        borderRadius: 18,
        border: `2px solid ${COLORS.stroke}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 38,
          backgroundColor: COLORS.card2,
          borderBottom: `1.5px solid ${COLORS.stroke}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
        }}
      >
        <div style={{display: "flex", gap: 6}}>
          <div style={{width: 10, height: 10, borderRadius: 5, backgroundColor: "#FF5F56"}} />
          <div style={{width: 10, height: 10, borderRadius: 5, backgroundColor: "#FFBD2E"}} />
          <div style={{width: 10, height: 10, borderRadius: 5, backgroundColor: "#27C93F"}} />
        </div>
        <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
          {filename}
        </div>
        <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime}}>
          TypeScript
        </div>
      </div>

      {/* Code body */}
      <div style={{padding: "16px 0", display: "flex", flexDirection: "column"}}>
        {lines.map((line) => (
          <div
            key={line.num}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "3px 16px",
              backgroundColor: line.highlight
                ? "rgba(215, 255, 62, 0.14)"
                : line.isError
                ? "rgba(255, 77, 109, 0.2)"
                : "transparent",
              borderLeft: line.highlight
                ? `3px solid ${COLORS.lime}`
                : line.isError
                ? `3px solid ${COLORS.error}`
                : "3px solid transparent",
            }}
          >
            {/* Line number */}
            <span
              style={{
                width: 36,
                fontFamily: FONT_CODE,
                fontSize: 14,
                color: line.isError ? COLORS.error : COLORS.muted,
                textAlign: "right",
                marginRight: 16,
                userSelect: "none",
              }}
            >
              {line.num}
            </span>

            {/* Code text */}
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 14,
                color: line.isError ? COLORS.error : COLORS.white,
                whiteSpace: "pre",
              }}
            >
              {line.text}
              {line.highlight && cursorBlink && (
                <span style={{color: COLORS.lime, fontWeight: 700}}>|</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
