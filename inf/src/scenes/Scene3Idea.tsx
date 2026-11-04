import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene3Idea: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1 (0-200 frames): Problem at Canteen
  // Phase 2 (200-450 frames): Solution KasirSaku Emerges
  const showSolution = frame >= 200;
  const solutionScale = showSolution ? backOut(clamp((frame - 200) / 18), 1.3) : 0;
  const problemOffset = showSolution ? interpolate(frame, [200, 260], [0, -500]) : 0;

  // Subtitles
  const sub1 = "Semua berawal dari sebuah masalah nyata di sekitar kita.";
  const sub2 = "Di kantin sekolah, transaksi sering salah hitung dan buku catatan gampang hilang.";
  const sub3 = "Dari sanalah lahir ide: KasirSaku, aplikasi kasir dan pencatat keuangan ringkas.";

  const currentSub = frame < 120 ? sub1 : frame < 280 ? sub2 : sub3;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background glowColor="rgba(46, 59, 255, 0.2)" />

      <Header
        category="FASE 01 • IDENTIFIKASI MASALAH & IDE"
        line1="MASALAH DI SEKITAR"
        line2="Lahirnya Ide KasirSaku"
        tag="PROBLEM FIT"
      />

      {/* Center 3D Showcase Area */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 50,
          right: 50,
          height: 980,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 30,
        }}
      >
        {/* PROBLEM CARD: KANTIN SEKOLAH (moves away when solution arrives) */}
        <div
          style={{
            width: 760,
            backgroundColor: "#0B0F2A",
            border: `2px solid ${COLORS.error}`,
            borderRadius: 32,
            padding: 36,
            boxShadow: "0 24px 48px rgba(0,0,0,0.7), 0 0 24px rgba(255,77,109,0.25)",
            transform: `translateY(${problemOffset}px)`,
            opacity: showSolution ? interpolate(frame, [200, 240], [1, 0]) : 1,
            position: "relative",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 14, marginBottom: 20}}>
            <div
              style={{
                backgroundColor: COLORS.error,
                color: COLORS.white,
                fontFamily: FONT_CODE,
                fontSize: 14,
                fontWeight: 900,
                padding: "6px 14px",
                borderRadius: 8,
              }}
            >
              MASALAH KANTIN
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 14, color: COLORS.muted}}>
              Pencatatan Konvensional Manual
            </div>
          </div>

          {/* Calculator Error Graphic */}
          <div
            style={{
              backgroundColor: "#161D4C",
              border: `1.5px solid ${COLORS.stroke}`,
              borderRadius: 20,
              padding: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>Kalkulator Kasir:</div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 32, color: COLORS.error, marginTop: 4}}>
                45.000 + 15.000 = 80.000 ❌
              </div>
            </div>
            <div style={{fontSize: 36}}>⚠️</div>
          </div>

          {/* Paper Ledger lost warning */}
          <div
            style={{
              backgroundColor: "rgba(255, 77, 109, 0.12)",
              border: `1px dashed ${COLORS.error}`,
              borderRadius: 18,
              padding: "16px 20px",
              display: "flex",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div style={{fontSize: 32}}>📖</div>
            <div>
              <div style={{fontFamily: FONT_BODY, fontSize: 16, color: COLORS.white, fontWeight: 700}}>
                Buku Catatan Keuangan Hilang / Rusak
              </div>
              <div style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted, marginTop: 2}}>
                Rekap kas harian selisih & nota kertas tercecer
              </div>
            </div>
          </div>
        </div>

        {/* SOLUTION 3D CARD: KASIRSAKU HERO */}
        {showSolution && (
          <div
            style={{
              position: "absolute",
              width: 760,
              backgroundColor: "#070E30",
              border: `3px solid ${COLORS.lime}`,
              borderRadius: 36,
              padding: 40,
              boxShadow: "0 28px 56px rgba(0,0,0,0.85), 0 0 40px rgba(215,255,62,0.3)",
              transform: `scale(${solutionScale})`,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <div
                style={{
                  backgroundColor: COLORS.lime,
                  color: COLORS.ink,
                  fontFamily: FONT_CODE,
                  fontSize: 15,
                  fontWeight: 900,
                  padding: "6px 18px",
                  borderRadius: 10,
                }}
              >
                SOLUSI PRODUK DIGITAL
              </div>
              <div style={{fontFamily: FONT_CODE, fontSize: 14, color: COLORS.lime}}>
                Kelas XII Informatika
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 48,
                  color: COLORS.white,
                  letterSpacing: -1,
                }}
              >
                Kasir<span style={{color: COLORS.lime}}>Saku</span>
              </div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 28,
                  fontStyle: "italic",
                  color: COLORS.muted,
                  marginTop: 4,
                }}
              >
                Aplikasi POS & Pembukuan Ringkas Wirausaha Muda
              </div>
            </div>

            {/* Feature Pills */}
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 10}}>
              {[
                {title: "Katalog Cepat", desc: "Input pesanan 2 ketukan", icon: "⚡"},
                {title: "Otomasi Diskon", desc: "Kalkulasi anti selisih", icon: "🧮"},
                {title: "Struk Digital", desc: "Tercatat di cloud SQLite", icon: "🧾"},
                {title: "Laporan Kas", desc: "Grafik omzet real-time", icon: "📊"},
              ].map((feat) => (
                <div
                  key={feat.title}
                  style={{
                    backgroundColor: COLORS.card2,
                    border: `1.5px solid ${COLORS.stroke}`,
                    borderRadius: 18,
                    padding: 16,
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div style={{fontSize: 26}}>{feat.icon}</div>
                  <div>
                    <div style={{fontFamily: FONT_BODY, fontSize: 15, fontWeight: 700, color: COLORS.white}}>
                      {feat.title}
                    </div>
                    <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>
                      {feat.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Stepper activeStep={1} />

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
