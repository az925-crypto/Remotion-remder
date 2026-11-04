import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene4Design: React.FC = () => {
  const frame = useCurrentFrame();

  const isSplit = frame >= 180;
  const splitOffset = isSplit ? interpolate(frame, [180, 240], [0, 160], {extrapolateRight: "clamp"}) : 0;
  const tapStep = Math.floor(interpolate(frame, [250, 435], [0, 3], {extrapolateRight: "clamp"}));

  // Subtitles
  const sub1 = "Sebelum menulis satu baris kode pun, langkah pertama adalah merancang antarmuka.";
  const sub2 = "Desain UI dibuat agar visualnya menarik dan rapi, sementara UX dirancang agar alur tombolnya intuitif.";

  const currentSub = frame < 200 ? sub1 : sub2;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(46, 59, 255, 0.22)" />

      <Header
        category="FASE 02 • PERANCANGAN UI/UX"
        line1="DESAIN ANTARMUKA"
        line2="Estetika Visual & Alur Pengguna"
        tag="FIGMA & WIREFRAME"
      />

      {/* Center 3D Workspace */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 50,
          right: 50,
          height: 1020,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          perspective: 1200,
          transformStyle: "preserve-3d",
          zIndex: 30,
        }}
      >
        {/* LEFT LAYER: UI (User Interface) */}
        <div
          style={{
            width: 440,
            backgroundColor: "#0C1236",
            border: `2.5px solid ${COLORS.stroke}`,
            borderRadius: 32,
            padding: 28,
            boxShadow: "0 24px 48px rgba(0,0,0,0.8)",
            transform: `translateX(${-splitOffset}px) rotateY(${isSplit ? 12 : 0}deg) translateZ(${isSplit ? 20 : 0}px)`,
            transition: "transform 0.1s ease",
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.card2,
              border: `1px solid ${COLORS.stroke}`,
              borderRadius: 12,
              padding: "6px 14px",
              display: "inline-block",
              fontFamily: FONT_CODE,
              fontSize: 13,
              color: COLORS.lime,
              fontWeight: 900,
              marginBottom: 16,
            }}
          >
            UI • USER INTERFACE
          </div>
          <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.white, marginBottom: 8}}>
            Tampilan Visual
          </div>
          <div style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted, lineHeight: 1.4, marginBottom: 20}}>
            Warna tema, tipografi terbaca, radius sudut tombol, dan kerapian elemen.
          </div>

          {/* UI Color Swatches */}
          <div style={{display: "flex", gap: 10, marginBottom: 16}}>
            {[
              {color: COLORS.bg, label: "Dark"},
              {color: COLORS.card, label: "Navy"},
              {color: COLORS.lime, label: "Lime"},
              {color: COLORS.blue, label: "Blue"},
            ].map((sw) => (
              <div key={sw.label} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 4}}>
                <div style={{width: 44, height: 44, borderRadius: 12, backgroundColor: sw.color, border: `1.5px solid ${COLORS.stroke}`}} />
                <span style={{fontFamily: FONT_CODE, fontSize: 10, color: COLORS.muted}}>{sw.label}</span>
              </div>
            ))}
          </div>

          {/* Mini Mockup UI Card */}
          <div style={{backgroundColor: COLORS.card, borderRadius: 16, padding: 14, border: `1.5px solid ${COLORS.lime}`}}>
            <div style={{fontFamily: FONT_HEADLINE, fontSize: 14, color: COLORS.white}}>Tombol Transaksi Kasir</div>
            <div style={{backgroundColor: COLORS.lime, color: COLORS.ink, padding: "8px 12px", borderRadius: 8, textAlign: "center", fontFamily: FONT_CODE, fontSize: 12, fontWeight: 700, marginTop: 8}}>
              Bayar Pesanan (Rp 11.700)
            </div>
          </div>
        </div>

        {/* RIGHT LAYER: UX (User Experience) */}
        {isSplit && (
          <div
            style={{
              position: "absolute",
              width: 440,
              backgroundColor: "#070E2D",
              border: `2.5px solid ${COLORS.lime}`,
              borderRadius: 32,
              padding: 28,
              boxShadow: "0 28px 56px rgba(0,0,0,0.85), 0 0 32px rgba(215,255,62,0.25)",
              transform: `translateX(${splitOffset}px) rotateY(-12deg) translateZ(40px)`,
            }}
          >
            <div
              style={{
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                borderRadius: 12,
                padding: "6px 14px",
                display: "inline-block",
                fontFamily: FONT_CODE,
                fontSize: 13,
                fontWeight: 900,
                marginBottom: 16,
              }}
            >
              UX • USER EXPERIENCE
            </div>
            <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.white, marginBottom: 8}}>
              Alur & Interaksi
            </div>
            <div style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted, lineHeight: 1.4, marginBottom: 20}}>
              Kemudahan navigasi tombol, kecepatan transaksi, dan zero kebingungan.
            </div>

            {/* 3-Step Interactive UX Workflow */}
            <div style={{display: "flex", flexDirection: "column", gap: 12}}>
              {[
                {step: 1, title: "1. Pilih Produk", desc: "1 ketukan langsung masuk keranjang"},
                {step: 2, title: "2. Hitung Diskon", desc: "Otomatis terpangkas 10%"},
                {step: 3, title: "3. Cetak Struk", desc: "Selesai dalam < 3 detik"},
              ].map((item, idx) => {
                const isItemActive = tapStep >= idx;
                return (
                  <div
                    key={item.step}
                    style={{
                      backgroundColor: isItemActive ? COLORS.card2 : "transparent",
                      border: isItemActive ? `1.5px solid ${COLORS.lime}` : `1px dashed ${COLORS.stroke}`,
                      borderRadius: 14,
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        backgroundColor: isItemActive ? COLORS.lime : COLORS.track,
                        color: isItemActive ? COLORS.ink : COLORS.white,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_CODE,
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {isItemActive ? "✓" : item.step}
                    </div>
                    <div>
                      <div style={{fontFamily: FONT_BODY, fontSize: 13, fontWeight: 700, color: COLORS.white}}>
                        {item.title}
                      </div>
                      <div style={{fontFamily: FONT_CODE, fontSize: 10, color: COLORS.muted}}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <Stepper activeStep={2} />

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
