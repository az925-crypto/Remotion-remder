import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {CodeEditor} from "../components/CodeEditor";
import {Terminal} from "../components/Terminal";
import {PhoneMockup} from "../components/PhoneMockup";
import {FONT_CODE, FONT_HEADLINE} from "../fonts";

export const Scene6Debugging: React.FC = () => {
  const frame = useCurrentFrame();

  const isResolved = frame > 250; // Setelah detik ke-8, bug terselesaikan

  const editorEnter = backOut(clamp(frame / 20));
  const terminalEnter = backOut(clamp((frame - 15) / 20));

  const buggyCodeLines = [
    {num: 21, text: '// Fungsi hitung total sebelum & sesudah diperbaiki'},
    {num: 22, text: 'export const prosesCart = (cart: Item[]) => {'},
    {
      num: 23,
      text: isResolved
        ? '  const validTotal = cart.reduce((acc, it) => acc + (it?.harga ?? 0), 0); // ✓ Fixed'
        : '  const errorTotal = cart.reduce((acc, it) => acc + it.harga, 0); // ✕ Error undefined',
      highlight: isResolved,
      isError: !isResolved,
    },
    {num: 24, text: '  return formatRupiah(validTotal);'},
    {num: 25, text: '};'},
  ];

  const terminalLogs = isResolved
    ? [
        {text: 'npm run test:cart', type: 'cmd' as const},
        {text: 'Compiling src/KasirLogic.ts...', type: 'info' as const},
        {text: 'PASS  src/__tests__/KasirLogic.test.ts', type: 'success' as const},
        {text: '✓ calculateTotal handles undefined or null prices safely', type: 'success' as const},
        {text: '✓ All 12 unit tests passed. Exit code 0.', type: 'success' as const},
      ]
    : [
        {text: 'npm run dev:simulator', type: 'cmd' as const},
        {text: 'Uncaught TypeError: Cannot read properties of undefined (reading "harga")', type: 'error' as const},
        {text: '  at hitungTotal (src/KasirLogic.ts:23:48)', type: 'error' as const},
        {text: '  at onPress (src/components/PhoneMockup.tsx:94)', type: 'error' as const},
        {text: 'Simulator halted due to unhandled exception.', type: 'error' as const},
      ];

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={1} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="SENI DEBUGGING & RESOLUSI ERROR"
          line2={isResolved ? "Bug Teratasi: Kode Berjalan Stabil Kembali." : "Menghadapi Error Nyata: Melacak Penyebab Masalah."}
        />
      </div>

      {/* Stepper */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper activeStep={4} />
      </div>

      {/* Main Debugging Stage */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 100,
          right: 100,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* KIRI: CODE EDITOR DENGAN PERBAIKAN KODE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            transform: `scale(${editorEnter})`,
            opacity: editorEnter,
          }}
        >
          <CodeEditor filename="FixBugLogic.ts" lines={buggyCodeLines} width={740} />
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: isResolved ? "rgba(215, 255, 62, 0.15)" : "rgba(255, 77, 109, 0.15)",
              border: isResolved ? `1.5px solid ${COLORS.lime}` : `1.5px solid ${COLORS.error}`,
              borderRadius: 10,
              fontFamily: FONT_CODE,
              fontSize: 13,
              color: isResolved ? COLORS.lime : COLORS.error,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>{isResolved ? "✓ SOLUSI: Defensive Coding (Nullish Coalescing diterapkan)" : "✕ ROOT CAUSE: Data item kosong menyebabkan crash aplikasi"}</span>
          </div>
        </div>

        {/* TENGAH: TERMINAL LOGS */}
        <div
          style={{
            transform: `scale(${terminalEnter})`,
            opacity: terminalEnter,
          }}
        >
          <Terminal logs={terminalLogs} width={560} />
        </div>

        {/* KANAN: PHONE SIMULATOR (Error freeze vs Pulih) */}
        <div>
          <PhoneMockup
            screen={isResolved ? "catalog" : "error"}
            cartCount={isResolved ? 2 : 0}
            highlightItemIndex={isResolved ? 1 : -1}
          />
        </div>
      </div>
    </div>
  );
};
