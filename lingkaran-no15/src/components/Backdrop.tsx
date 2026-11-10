import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C} from "../theme";

/** Latar terang + tekstur titik + bentuk dekoratif (semua bergerak per frame). */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 96) * 12;
  const drift2 = Math.sin(frame / 143 + 1.2) * 9;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F2F6FD 44%, #E4ECF9 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        style={{position: "absolute", left: 0, top: 0}}
      >
        <defs>
          <pattern
            id="lingkaran-dotgrid"
            width={44}
            height={44}
            patternUnits="userSpaceOnUse"
          >
            <circle cx={2} cy={2} r={2} fill={C.grid} opacity={0.45} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#lingkaran-dotgrid)" />
      </svg>

      {/* Lingkaran outline besar di kanan atas */}
      <div
        style={{
          position: "absolute",
          left: 840 + drift,
          top: -120 + drift2,
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: `4px solid ${C.violet}`,
          opacity: 0.16,
        }}
      />
      {/* Titik amber (kanan atas, jauh dari teks) */}
      <div
        style={{
          position: "absolute",
          left: 998 + drift2,
          top: 62 + drift,
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: C.amber,
          opacity: 0.55,
        }}
      />
      {/* Cincin teal kiri bawah */}
      <div
        style={{
          position: "absolute",
          left: 70 - drift,
          top: 1620 + drift2,
          width: 92,
          height: 92,
          borderRadius: "50%",
          border: `5px solid ${C.teal}`,
          opacity: 0.35,
        }}
      />
      {/* Kotak violet miring */}
      <div
        style={{
          position: "absolute",
          left: 930 + drift2,
          top: 1700 + drift,
          width: 56,
          height: 56,
          background: C.violet,
          opacity: 0.2,
          transform: "rotate(18deg)",
        }}
      />
      {/* Bidik bundar lembut (tanpa blur) */}
      <div
        style={{
          position: "absolute",
          left: -220 + drift,
          top: 900 + drift2,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: C.blue,
          opacity: 0.05,
        }}
      />
    </AbsoluteFill>
  );
};
