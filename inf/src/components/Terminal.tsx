import React from "react";
import {COLORS} from "../theme";
import {FONT_CODE} from "../fonts";

interface TerminalProps {
  logs: Array<{
    text: string;
    type?: "cmd" | "info" | "error" | "success";
  }>;
  width?: number;
}

export const Terminal: React.FC<TerminalProps> = ({logs, width = 680}) => {
  return (
    <div
      style={{
        width,
        backgroundColor: "#070A18",
        borderRadius: 16,
        border: `2px solid ${COLORS.stroke}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 34,
          backgroundColor: COLORS.card2,
          borderBottom: `1px solid ${COLORS.stroke}`,
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          gap: 6,
        }}
      >
        <div style={{width: 9, height: 9, borderRadius: 5, backgroundColor: "#FF5F56"}} />
        <div style={{width: 9, height: 9, borderRadius: 5, backgroundColor: "#FFBD2E"}} />
        <div style={{width: 9, height: 9, borderRadius: 5, backgroundColor: "#27C93F"}} />
        <span
          style={{
            marginLeft: 8,
            fontFamily: FONT_CODE,
            fontSize: 11,
            color: COLORS.muted,
          }}
        >
          bash — terminal
        </span>
      </div>

      {/* Terminal lines */}
      <div style={{padding: 16, display: "flex", flexDirection: "column", gap: 6}}>
        {logs.map((log, i) => {
          const color =
            log.type === "cmd"
              ? COLORS.white
              : log.type === "error"
              ? COLORS.error
              : log.type === "success"
              ? COLORS.lime
              : COLORS.muted;

          return (
            <div
              key={i}
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                color,
                display: "flex",
                gap: 8,
                lineHeight: 1.4,
              }}
            >
              {log.type === "cmd" && <span style={{color: COLORS.lime}}>$</span>}
              <span>{log.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
