import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene4Design: React.FC = () => {
  const frame = useCurrentFrame();

  const wireframeEnter = backOut(clamp(frame / 20));
  const hifiEnter = backOut(clamp((frame - 18) / 25));
  const cardsEnter = backOut(clamp((frame - 35) / 20));

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={3} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="MERANCANG UI & UX APLIKASI"
          line2="Antarmuka Menarik, Pengalaman Pengguna Nyaman."
        />
      </div>

      {/* Stepper */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper activeStep={2} />
      </div>

      {/* Main Visual Stage: Wireframe vs Hi-Fi */}
      <div
        style={{
          position: "absolute",
          top: 270,
          left: 120,
          right: 120,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* KIRI: WIREFRAME (Sketsa Struktur Dasar) */}
        <div
          style={{
            width: 320,
            height: 470,
            backgroundColor: "#0D122B",
            borderRadius: 24,
            border: `2px dashed ${COLORS.muted}`,
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            transform: `scale(${wireframeEnter})`,
            opacity: wireframeEnter,
          }}
        >
          <div
            style={{
              padding: "4px 8px",
              backgroundColor: "rgba(255,255,255,0.08)",
              borderRadius: 6,
              color: COLORS.muted,
              fontFamily: FONT_CODE,
              fontSize: 11,
              textAlign: "center",
            }}
          >
            WIREFRAME (LOW-FI)
          </div>
          {/* Header wireframe */}
          <div style={{height: 36, backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 8}} />
          {/* Menu items wireframe */}
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              style={{
                height: 54,
                backgroundColor: "rgba(255,255,255,0.04)",
                borderRadius: 8,
                border: "1px dashed rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                padding: "0 12px",
                justifyContent: "space-between",
              }}
            >
              <div style={{width: 80, height: 10, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 4}} />
              <div style={{width: 24, height: 24, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 4}} />
            </div>
          ))}
          {/* Bottom wireframe button */}
          <div
            style={{
              marginTop: "auto",
              height: 44,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 10,
            }}
          />
        </div>

        {/* Panah Transformasi */}
        <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: COLORS.lime,
              color: COLORS.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_HEADLINE,
              fontSize: 22,
            }}
          >
            →
          </div>
          <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, marginTop: 6, fontWeight: 700}}>
            FIGMA DESIGN
          </span>
        </div>

        {/* KANAN: HIGH-FIDELITY MOCKUP (Desain Jadi) */}
        <div
          style={{
            width: 320,
            height: 470,
            backgroundColor: COLORS.card,
            borderRadius: 24,
            border: `3px solid ${COLORS.lime}`,
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            transform: `scale(${hifiEnter})`,
            opacity: hifiEnter,
          }}
        >
          <div
            style={{
              padding: "4px 8px",
              backgroundColor: COLORS.lime,
              borderRadius: 6,
              color: COLORS.ink,
              fontFamily: FONT_CODE,
              fontSize: 11,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            UI/UX FINAL (HIGH-FI)
          </div>
          {/* Header Hi-Fi */}
          <div
            style={{
              height: 38,
              backgroundColor: COLORS.card2,
              borderRadius: 8,
              border: `1px solid ${COLORS.stroke}`,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              justifyContent: "space-between",
            }}
          >
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 13, color: COLORS.white}}>KasirSaku</span>
            <span style={{fontFamily: FONT_CODE, fontSize: 10, color: COLORS.lime}}>Kantin Stand</span>
          </div>
          {/* Menu items Hi-Fi */}
          {[
            {name: "Nasi Geprek", price: "Rp 15.000"},
            {name: "Es Teh Manis", price: "Rp 4.000"},
            {name: "Roti Bakar", price: "Rp 8.000"},
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                height: 54,
                backgroundColor: COLORS.card2,
                borderRadius: 8,
                border: `1px solid ${COLORS.stroke}`,
                display: "flex",
                alignItems: "center",
                padding: "0 12px",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{fontFamily: FONT_BODY, fontSize: 12, color: COLORS.white, fontWeight: 600}}>
                  {item.name}
                </div>
                <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime}}>
                  {item.price}
                </div>
              </div>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  backgroundColor: COLORS.lime,
                  color: COLORS.ink,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                +
              </div>
            </div>
          ))}
          {/* Bottom Button Hi-Fi */}
          <div
            style={{
              marginTop: "auto",
              height: 44,
              backgroundColor: COLORS.lime,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.ink,
              fontWeight: 700,
            }}
          >
            BAYAR TRANSAKSI
          </div>
        </div>

        {/* KARTU PENJELASAN KONSEP (Sisi Paling Kanan) */}
        <div
          style={{
            width: 440,
            display: "flex",
            flexDirection: "column",
            gap: 20,
            transform: `translateX(${40 * (1 - cardsEnter)}px)`,
            opacity: cardsEnter,
          }}
        >
          {/* Card UI */}
          <div
            style={{
              padding: 24,
              backgroundColor: COLORS.card,
              borderRadius: 18,
              border: `2px solid ${COLORS.stroke}`,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 10, marginBottom: 8}}>
              <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.lime}} />
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                UI · User Interface
              </div>
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 15, color: COLORS.muted, lineHeight: 1.5}}>
              Tampilan visual antarmuka: pemilihan palet warna yang kontras, tipografi yang terbaca jelas, dan tata letak tombol yang bersih.
            </div>
          </div>

          {/* Card UX */}
          <div
            style={{
              padding: 24,
              backgroundColor: COLORS.card,
              borderRadius: 18,
              border: `2px solid ${COLORS.stroke}`,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 10, marginBottom: 8}}>
              <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.blue}} />
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                UX · User Experience
              </div>
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 15, color: COLORS.muted, lineHeight: 1.5}}>
              Kenyamanan alur pengguna: bagaimana kasir bisa menyelesaikan pesanan hanya dalam 2 kali ketukan tanpa kebingungan.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
