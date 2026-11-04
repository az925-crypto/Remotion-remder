import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene3Idea: React.FC = () => {
  const frame = useCurrentFrame();

  const problemPop = backOut(clamp(frame / 20));
  const solutionPop = backOut(clamp((frame - 20) / 25));
  const arrowPop = clamp((frame - 35) / 15);

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={2} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="MASALAH NYATA JADI IDE PRODUK"
          line2="Identifikasi Kebutuhan & Target Pengguna."
        />
      </div>

      {/* Stepper */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper activeStep={1} />
      </div>

      {/* Main Content: Split Masalah vs Solusi */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 100,
          right: 100,
          bottom: 60,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* KARTU MASALAH (Kiri) */}
        <div
          style={{
            flex: 1,
            height: 480,
            backgroundColor: "#161026",
            border: `2px solid #5A2A44`,
            borderRadius: 24,
            padding: 32,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            transform: `scale(${problemPop})`,
            opacity: problemPop,
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: "#FF6B8B",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              MASALAH DI LAPANGAN
            </span>
            <div
              style={{
                padding: "4px 10px",
                backgroundColor: "rgba(255, 77, 109, 0.2)",
                borderRadius: 8,
                color: "#FF4D6D",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              MANUAL & RAWAN ERROR
            </div>
          </div>

          <h3
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 26,
              color: COLORS.white,
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            Pencatatan Buku Kertas
          </h3>
          <p style={{fontFamily: FONT_BODY, fontSize: 16, color: COLORS.muted, lineHeight: 1.5}}>
            Kantin sekolah dan siswa wirausaha sering kehilangan lembar catatan transaksi harian.
          </p>

          {/* List Poin Masalah */}
          <div style={{display: "flex", flexDirection: "column", gap: 12, marginTop: 16}}>
            {[
              "Salah hitung total harga saat antrean ramai",
              "Buku catatan basah, robek, atau terselip",
              "Rekap keuntungan harian butuh waktu berjam-jam",
            ].map((p, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 14px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  borderRadius: 10,
                  border: "1px solid rgba(255, 77, 109, 0.3)",
                }}
              >
                <span style={{color: "#FF4D6D", fontWeight: 700, fontSize: 16}}>✕</span>
                <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white}}>{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Panah Transformasi */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: arrowPop,
            transform: `scale(${arrowPop})`,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: COLORS.lime,
              color: COLORS.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_HEADLINE,
              fontSize: 24,
            }}
          >
            →
          </div>
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 11,
              color: COLORS.lime,
              marginTop: 8,
              fontWeight: 700,
            }}
          >
            SOLUSI
          </span>
        </div>

        {/* KARTU SOLUSI (Kanan) */}
        <div
          style={{
            flex: 1,
            height: 480,
            backgroundColor: COLORS.card,
            border: `2.5px solid ${COLORS.lime}`,
            borderRadius: 24,
            padding: 32,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            transform: `scale(${solutionPop})`,
            opacity: solutionPop,
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.lime,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              PRODUK DIGITAL TERENCANA
            </span>
            <div
              style={{
                padding: "4px 10px",
                backgroundColor: COLORS.lime,
                borderRadius: 8,
                color: COLORS.ink,
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              OTOMATIS & RINGKAS
            </div>
          </div>

          <h3
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 30,
              color: COLORS.white,
              marginTop: 14,
              marginBottom: 6,
            }}
          >
            Kasir<span style={{color: COLORS.lime}}>Saku</span>
          </h3>
          <p style={{fontFamily: FONT_BODY, fontSize: 16, color: COLORS.muted, lineHeight: 1.5}}>
            Aplikasi kasir mobile-first yang dirancang khusus untuk mempermudah transaksi kantin dan siswa wirausaha.
          </p>

          {/* List Poin Solusi */}
          <div style={{display: "flex", flexDirection: "column", gap: 12, marginTop: 16}}>
            {[
              "Input pesanan instan hanya dengan satu kali tap",
              "Perhitungan total dan kembalian otomatis tanpa kalkulator",
              "Struk digital dan riwayat penjualan tersimpan aman",
            ].map((s, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 14px",
                  backgroundColor: COLORS.card2,
                  borderRadius: 10,
                  border: `1.5px solid ${COLORS.stroke}`,
                }}
              >
                <span style={{color: COLORS.lime, fontWeight: 700, fontSize: 16}}>✓</span>
                <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white}}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
