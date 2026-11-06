import React from "react";
import {AbsoluteFill} from "remotion";
import {E} from "./theme";

/**
 * Lapisan tipis untuk menyatukan rekaman layar dengan area tipografi.
 * Tidak ada panel atau bingkai — hanya gradasi agar teks tetap terbaca.
 */
export const Overlay: React.FC = () => {
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Gelapkan sedikit bagian atas agar header menyatu dengan rekaman */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 212,
          background: "linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.62) 72%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Area bawah: gradasi menuju hitam untuk konsep & subtitle */}
      <div
        style={{
          position: "absolute",
          top: 1535,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 10%, #000000 34%, #000000 100%)",
        }}
      />

      {/* Vignette halus supaya tepi layar tidak terasa datar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.24) 100%)",
        }}
      />

      {/* Satu garis rambut di atas area rekaman, bukan bingkai */}
      <div
        style={{
          position: "absolute",
          top: 207,
          left: 48,
          right: 48,
          height: 1,
          background: `linear-gradient(90deg, ${E.line} 0%, ${E.lineSoft} 62%, rgba(243,240,231,0) 100%)`,
        }}
      />

      {/* Aksen kecil di sudut kanan atas area bawah */}
      <div
        style={{
          position: "absolute",
          top: 1546,
          right: 48,
          width: 64,
          height: 1,
          background: E.acid,
          opacity: 0.7,
        }}
      />
    </AbsoluteFill>
  );
};
