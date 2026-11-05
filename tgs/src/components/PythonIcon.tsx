import React from "react";
import {COLORS} from "../theme";

interface PythonIconProps {
  size?: number;
  glow?: boolean;
}

export const PythonIcon: React.FC<PythonIconProps> = ({size = 120, glow = true}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        filter: glow ? `drop-shadow(0 0 20px rgba(41, 121, 255, 0.45))` : undefined,
      }}
    >
      <svg
        viewBox="0 0 128 128"
        width={size}
        height={size}
        style={{display: "block"}}
      >
        <defs>
          <linearGradient id="pyBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4B8BBE" />
            <stop offset="100%" stopColor="#306998" />
          </linearGradient>
          <linearGradient id="pyYellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE873" />
            <stop offset="100%" stopColor="#FFD43B" />
          </linearGradient>
        </defs>

        {/* Top Blue Snake */}
        <path
          fill="url(#pyBlueGrad)"
          d="M63.5 12c-27.4 0-25.7 11.9-25.7 11.9l.03 12.33h26.24v3.7H26.33S12 38.35 12 65.8s12.5 25.7 12.5 25.7h7.45v-10.4s-.4-12.4 12.2-12.4h26.17s11.8.2 11.8-11.57V23.9s1.6-11.9-18.62-11.9zm-14.1 7.6a4.1 4.1 0 1 1 0 8.2 4.1 4.1 0 0 1 0-8.2z"
        />

        {/* Bottom Yellow Snake */}
        <path
          fill="url(#pyYellowGrad)"
          d="M64.5 116c27.4 0 25.7-11.9 25.7-11.9l-.03-12.33H63.93v-3.7h37.74S116 89.65 116 62.2s-12.5-25.7-12.5-25.7h-7.45v10.4s.4 12.4-12.2 12.4H57.68s-11.8-.2-11.8 11.57v33.73s-1.6 11.9 18.62 11.9zm14.1-7.6a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2z"
        />
      </svg>
    </div>
  );
};
