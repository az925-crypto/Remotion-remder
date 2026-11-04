import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {CodeEditor} from "../components/CodeEditor";
import {PhoneMockup} from "../components/PhoneMockup";
import {FONT_CODE, FONT_HEADLINE, FONT_BODY} from "../fonts";

export const Scene5Development: React.FC = () => {
  const frame = useCurrentFrame();

  const editorEnter = backOut(clamp(frame / 20));
  const phoneEnter = backOut(clamp((frame - 15) / 25));

  // Animasi pergantian baris kode aktif
  const activeLineIndex = Math.min(8, 2 + Math.floor(frame / 45));

  const codeLines = [
    {num: 1, text: '// KasirSaku - Logika Perhitungan Transaksi'},
    {num: 2, text: 'interface Pesanan { id: string; nama: string; harga: number; }'},
    {num: 3, text: 'export const hitungTotal = (items: Pesanan[], diskon: number = 0) => {', highlight: activeLineIndex === 3},
    {num: 4, text: '  const subtotal = items.reduce((sum, item) => sum + item.harga, 0);', highlight: activeLineIndex === 4},
    {num: 5, text: '  const potong = (subtotal * diskon) / 100;', highlight: activeLineIndex === 5},
    {num: 6, text: '  return Math.max(0, subtotal - potong);', highlight: activeLineIndex === 6},
    {num: 7, text: '};'},
    {num: 8, text: 'export const renderKomponen = () => <TombolBayar onPress={hitungTotal} />;', highlight: activeLineIndex >= 7},
  ];

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={0} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="TAHAP PENGEMBANGAN KODE"
          line2="Mengubah Desain Menjadi Fitur Interaktif Nyata."
        />
      </div>

      {/* Stepper */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper activeStep={3} />
      </div>

      {/* Main Developer Split Screen */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 120,
          right: 120,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* KIRI: CODE EDITOR */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            transform: `scale(${editorEnter})`,
            opacity: editorEnter,
          }}
        >
          <CodeEditor filename="KasirLogic.ts" lines={codeLines} width={760} />

          {/* Tech Stack Pills */}
          <div style={{display: "flex", gap: 12}}>
            {[
              {name: "TypeScript", color: COLORS.blue},
              {name: "React Native", color: COLORS.lime},
              {name: "VS Code Editor", color: COLORS.white},
              {name: "Live Simulator", color: COLORS.lime},
            ].map((tech) => (
              <div
                key={tech.name}
                style={{
                  padding: "6px 14px",
                  backgroundColor: COLORS.card,
                  border: `1.5px solid ${COLORS.stroke}`,
                  borderRadius: 8,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: tech.color,
                  fontWeight: 700,
                }}
              >
                ● {tech.name}
              </div>
            ))}
          </div>
        </div>

        {/* Live Linking Graphic (Panah Interaktif) */}
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 6}}>
          <div
            style={{
              padding: "6px 14px",
              backgroundColor: COLORS.lime,
              borderRadius: 8,
              color: COLORS.ink,
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            LIVE COMPILING
          </div>
          <span style={{color: COLORS.lime, fontSize: 24}}>→</span>
        </div>

        {/* KANAN: PHONE MOCKUP MENAMPILKAN HASIL REALTIME */}
        <div
          style={{
            transform: `scale(${phoneEnter})`,
            opacity: phoneEnter,
          }}
        >
          <PhoneMockup
            screen="catalog"
            cartCount={activeLineIndex >= 5 ? 3 : 1}
            highlightItemIndex={activeLineIndex % 3}
          />
        </div>
      </div>
    </div>
  );
};
