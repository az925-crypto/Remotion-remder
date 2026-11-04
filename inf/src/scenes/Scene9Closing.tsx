import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene9Closing: React.FC = () => {
  const frame = useCurrentFrame();

  const scalePillars = backOut(clamp(frame / 20), 1.3);

  const pillars = [
    {num: "01", title: "Riset Masalah", desc: "Melihat kebutuhan di sekitar", icon: "💡"},
    {num: "02", title: "Desain UI/UX", desc: "Merancang visual & alur", icon: "🎨"},
    {num: "03", title: "Pengembangan", desc: "Menulis kode & logika", icon: "💻"},
    {num: "04", title: "Pengujian", desc: "Memastikan stabilitas produk", icon: "🧪"},
  ];

  // Subtitles
  const sub1 = "Membuat aplikasi bukan hanya tentang menulis kode.";
  const sub2 = "Ada proses perencanaan, desain, pengembangan, dan pengujian di dalamnya.";
  const sub3 = "Teknologi bukan hanya untuk digunakan, tetapi bisa menjadi alat untuk menciptakan hal yang bermanfaat.";

  const currentSub = frame < 120 ? sub1 : frame < 260 ? sub2 : sub3;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(215, 255, 62, 0.22)" />

      <Header
        category="KESIMPULAN AKHIR • INFORMATIKA KELAS XII"
        line1="LEBIH DARI SEKADAR KODE"
        line2="Menciptakan Solusi Digital Nyata"
        tag="TAKEAWAY"
      />

      {/* 4 Pillars Grid & Closing Quote */}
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
          gap: 28,
          zIndex: 30,
        }}
      >
        {/* 4 Pillars Monoliths */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            width: 760,
            transform: `scale(${scalePillars})`,
          }}
        >
          {pillars.map((item) => (
            <div
              key={item.num}
              style={{
                backgroundColor: "#0A0F2E",
                border: `2px solid ${COLORS.stroke}`,
                borderRadius: 24,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                boxShadow: "0 16px 32px rgba(0,0,0,0.6)",
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontSize: 32}}>{item.icon}</span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>
                  PILAR {item.num}
                </span>
              </div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                {item.title}
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Closing Highlight Quote Card */}
        <div
          style={{
            width: 760,
            backgroundColor: COLORS.card2,
            border: `2.5px solid ${COLORS.lime}`,
            borderRadius: 28,
            padding: "28px 36px",
            textAlign: "center",
            boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 32px rgba(215,255,62,0.25)",
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 36,
              fontStyle: "italic",
              color: COLORS.lime,
              lineHeight: 1.2,
            }}
          >
            "From an idea to a digital product."
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 14,
              color: COLORS.white,
              marginTop: 10,
              letterSpacing: 1,
            }}
          >
            PROYEK PEMBELAJARAN INFORMATIKA KELAS XII • BAB VIII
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
