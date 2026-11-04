import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {FONT_CODE, FONT_HEADLINE, FONT_SERIF, FONT_BODY} from "../fonts";

export const Scene9Closing: React.FC = () => {
  const frame = useCurrentFrame();

  const quoteEnter = backOut(clamp(frame / 20));
  const stepsEnter = backOut(clamp((frame - 15) / 25));

  const stepsList = [
    {no: "01", title: "Masalah & Ide", desc: "Observasi kebutuhan nyata"},
    {no: "02", title: "Desain UI/UX", desc: "Rancang visual & alur"},
    {no: "03", title: "Coding", desc: "Bangun fitur dengan kode"},
    {no: "04", title: "Debugging", desc: "Perbaiki error sistem"},
    {no: "05", title: "Testing & Rilis", desc: "Validasi produk final"},
  ];

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={0} />

      {/* Header */}
      <div style={{position: "absolute", top: 60, left: 0, right: 0}}>
        <Header
          badge="KESIMPULAN PROYEK INFORMATIKA KELAS XII"
          line1="DARI IDE MENJADI PRODUK DIGITAL"
          line2="From an idea to a digital product."
        />
      </div>

      {/* Main Content Stage */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 140,
          right: 140,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* RECAP 5 TAHAPAN PENGEMBANGAN */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            transform: `scale(${stepsEnter})`,
            opacity: stepsEnter,
          }}
        >
          {stepsList.map((st) => (
            <div
              key={st.no}
              style={{
                flex: 1,
                padding: "20px 16px",
                backgroundColor: COLORS.card,
                border: `1.5px solid ${COLORS.stroke}`,
                borderRadius: 16,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: COLORS.lime,
                  color: COLORS.ink,
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                {st.no}
              </div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white, marginBottom: 4}}>
                {st.title}
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 12, color: COLORS.muted}}>
                {st.desc}
              </div>
            </div>
          ))}
        </div>

        {/* QUOTE CARD BESAR */}
        <div
          style={{
            width: "100%",
            padding: "36px 48px",
            backgroundColor: COLORS.card2,
            border: `3px solid ${COLORS.lime}`,
            borderRadius: 24,
            textAlign: "center",
            boxSizing: "border-box",
            transform: `scale(${quoteEnter})`,
            opacity: quoteEnter,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 42,
              fontStyle: "italic",
              color: COLORS.white,
              lineHeight: 1.4,
            }}
          >
            "Teknologi ada di tangan kita—bukan hanya untuk dinikmati,
            <br />
            tapi untuk <span style={{color: COLORS.lime}}>menciptakan sesuatu yang bermanfaat</span>."
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 14,
              color: COLORS.lime,
              letterSpacing: 2,
              marginTop: 20,
              fontWeight: 700,
            }}
          >
            BEHIND THE SCENES: MEMBUAT APLIKASI DARI NOL
          </div>
        </div>

        {/* IDENTITY FOOTER */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "10px 24px",
            backgroundColor: COLORS.card,
            borderRadius: 12,
            border: `1.5px solid ${COLORS.stroke}`,
          }}
        >
          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>Mata Pelajaran:</span>
          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
            Informatika Kelas XII · Bab VIII (Produk Digital & Kewirausahaan)
          </span>
          <span style={{color: COLORS.stroke}}>|</span>
          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>
            KasirSaku Proyek Akhir ✓
          </span>
        </div>
      </div>
    </div>
  );
};
