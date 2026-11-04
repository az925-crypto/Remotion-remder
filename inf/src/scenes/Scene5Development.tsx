import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {CodeEditor3D} from "../components/CodeEditor3D";
import {PhoneMockup3D} from "../components/PhoneMockup3D";
import {FONT_CODE} from "../fonts";

export const Scene5Development: React.FC = () => {
  const frame = useCurrentFrame();

  const codeLines = [
    {lineNum: 1, content: "interface CartItem { id: string; name: string; price: number; qty: number; }"},
    {lineNum: 2, content: "export const calculateTotal = (cart: CartItem[], discountRate = 0.1): number => {"},
    {lineNum: 3, content: "  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);", highlight: frame > 120},
    {lineNum: 4, content: "  const discount = subtotal * discountRate;", highlight: frame > 200},
    {lineNum: 5, content: "  return subtotal - discount;", highlight: frame > 260},
    {lineNum: 6, content: "};"},
  ];

  const activeLine = frame < 120 ? 2 : frame < 200 ? 3 : frame < 260 ? 4 : 5;

  // Subtitles
  const sub1 = "Masuk ke tahap inti: pengembangan aplikasi.";
  const sub2 = "Di sinilah desain mulai dihidupkan menggunakan bahasa pemrograman di dalam code editor.";
  const sub3 = "Setiap tombol, input harga, hingga logika diskon dirangkai baris demi baris menjadi fitur nyata.";

  const currentSub = frame < 100 ? sub1 : frame < 250 ? sub2 : sub3;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(46, 59, 255, 0.2)" />

      <Header
        category="FASE 03 • PENGEMBANGAN LOGIKA & KODE"
        line1="TAHAP CODING"
        line2="Mengubah Desain Menjadi Logika Nyata"
        tag="TYPESCRIPT & REACT"
      />

      {/* 3D Code Editor & Interactive Showcase */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 50,
          right: 50,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          zIndex: 30,
        }}
      >
        <CodeEditor3D
          filename="KasirLogic.ts"
          codeLines={codeLines}
          activeLine={activeLine}
          scale={1}
          rotateX={8}
          rotateY={-10}
        />

        {/* Feature Connection Badge */}
        <div
          style={{
            backgroundColor: "rgba(10, 15, 30, 0.9)",
            border: `1.5px solid ${COLORS.lime}`,
            borderRadius: 20,
            padding: "16px 28px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 12px 24px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{fontSize: 28}}>⚡</div>
          <div>
            <div style={{fontFamily: FONT_CODE, fontSize: 15, color: COLORS.lime, fontWeight: 700}}>
              Logic → UI Integration: Active
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
              Fungsi calculateTotal() menghubungkan katalog & total keranjang
            </div>
          </div>
        </div>
      </div>

      <Stepper activeStep={3} />

      {/* Subtitle Bar at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 60,
          right: 60,
          backgroundColor: "rgba(7, 11, 36, 0.9)",
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "16px 24px",
          borderRadius: 20,
          textAlign: "center",
          zIndex: 70,
        }}
      >
        <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.white}}>
          "{currentSub}"
        </div>
      </div>
    </div>
  );
};
