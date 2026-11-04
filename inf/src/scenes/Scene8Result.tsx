import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {PhoneMockup3D} from "../components/PhoneMockup3D";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE} from "../fonts";

export const Scene8Result: React.FC = () => {
  const frame = useCurrentFrame();

  const rotY = interpolate(frame, [0, 270], [-18, 12]);
  const receiptSlide = interpolate(frame, [40, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitles
  const sub1 = "Dan inilah hasil akhirnya: KasirSaku.";
  const sub2 = "Dari sebuah ide sederhana di buku catatan, kini resmi menjadi produk digital nyata yang siap digunakan.";

  const currentSub = frame < 110 ? sub1 : sub2;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(215, 255, 62, 0.28)" />

      <Header
        category="HASIL AKHIR • PRODUK DIGITAL SIAP PAKAI"
        line1="KASIRSAKU BERHASIL DILUNCURKAN"
        line2="Dari Ide Menjadi Aplikasi Nyata"
        tag="FINISHED"
      />

      {/* Center 3D Showcase */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 50,
          right: 50,
          height: 1050,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 30,
        }}
      >
        <PhoneMockup3D
          screenType="receipt"
          scale={1.08}
          rotateX={12}
          rotateY={rotY}
          receiptSlideProgress={receiptSlide}
        />

        {/* 3D Success Seal */}
        <div
          style={{
            marginTop: 20,
            backgroundColor: "rgba(10, 15, 30, 0.95)",
            border: `2px solid ${COLORS.lime}`,
            borderRadius: 24,
            padding: "16px 36px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 16px 32px rgba(0,0,0,0.7), 0 0 24px rgba(215,255,62,0.3)",
          }}
        >
          <div style={{fontSize: 32}}>🚀</div>
          <div>
            <div style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
              KasirSaku v1.0 • Ready for Production
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime}}>
              Mata Pelajaran Informatika Kelas XII • Bab VIII
            </div>
          </div>
        </div>
      </div>

      {/* Subtitle Bar at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 60,
          right: 60,
          backgroundColor: "rgba(7, 11, 36, 0.9)",
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "18px 24px",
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
