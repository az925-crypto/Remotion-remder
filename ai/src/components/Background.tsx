import React from "react";
import {C} from "../theme";

export const Background: React.FC = () => {
  return (
    <>
      <defs>
        <pattern
          id="gr"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M48 0H0V48"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id="vg" cx="0.5" cy="0.5" r="0.7071">
          <stop offset="0.55" stopColor={C.bg} stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="576" height="1024" fill={C.bg} />
      <rect x="0" y="0" width="576" height="1024" fill="url(#gr)" />
      <rect x="0" y="0" width="576" height="1024" fill="url(#vg)" />
    </>
  );
};
