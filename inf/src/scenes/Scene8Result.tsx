import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {PhoneMockup} from "../components/PhoneMockup";
import {FONT_CODE, FONT_HEADLINE, FONT_BODY} from "../fonts";

export const Scene8Result: React.FC = () => {
  const frame = useCurrentFrame();

  const heroPop = backOut(clamp(frame / 20));
  const leftCard = backOut(clamp((frame - 15) / 25));
  const rightCard = backOut(clamp((frame - 25) / 25));

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={3} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="HASIL AKHIR: PRODUK DIGITAL JADI"
          line2="KasirSaku Resmi Siap Digunakan di Lapangan."
        />
      </div>

      {/* Stepper (Semua Menyala LIME) */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper allLit={true} />
      </div>

      {/* Main Hero Showcase */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 100,
          right: 100,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* KIRI: SPESIFIKASI PRODUK */}
        <div
          style={{
            flex: 1,
            padding: 32,
            backgroundColor: COLORS.card,
            borderRadius: 24,
            border: `2px solid ${COLORS.stroke}`,
            transform: `translateX(${-50 * (1 - leftCard)}px)`,
            opacity: leftCard,
          }}
        >
          <div
            style={{
              padding: "4px 12px",
              backgroundColor: COLORS.lime,
              color: COLORS.ink,
              borderRadius: 6,
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
              display: "inline-block",
              marginBottom: 16,
            }}
          >
            PRODUK DIGITAL KELAS XII
          </div>

          <h3 style={{fontFamily: FONT_HEADLINE, fontSize: 32, color: COLORS.white, margin: 0}}>
            Kasir<span style={{color: COLORS.lime}}>Saku</span>
          </h3>
          <p style={{fontFamily: FONT_BODY, fontSize: 16, color: COLORS.muted, marginTop: 8, lineHeight: 1.5}}>
            Aplikasi pencatat transaksi kasir kantin dan manajemen keuangan UMKM siswa.
          </p>

          <div style={{display: "flex", flexDirection: "column", gap: 12, marginTop: 24}}>
            {[
              {k: "Platform", v: "Mobile Web & Android"},
              {k: "Teknologi", v: "React Native + TypeScript"},
              {k: "Target Pengguna", v: "Kantin Sekolah & Siswa Wirausaha"},
            ].map((spec) => (
              <div
                key={spec.k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: COLORS.card2,
                  borderRadius: 10,
                  border: `1px solid ${COLORS.stroke}`,
                }}
              >
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>{spec.k}</span>
                <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.white, fontWeight: 600}}>{spec.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TENGAH: PHONE MOCKUP MENAMPILKAN STRUK SUKSES */}
        <div
          style={{
            transform: `scale(${heroPop})`,
            opacity: heroPop,
          }}
        >
          <PhoneMockup screen="receipt" cartCount={2} />
        </div>

        {/* KANAN: DAMPAK & NILAI MANFAAT */}
        <div
          style={{
            flex: 1,
            padding: 32,
            backgroundColor: COLORS.card,
            borderRadius: 24,
            border: `2px solid ${COLORS.stroke}`,
            transform: `translateX(${50 * (1 - rightCard)}px)`,
            opacity: rightCard,
          }}
        >
          <div
            style={{
              padding: "4px 12px",
              backgroundColor: COLORS.card2,
              border: `1px solid ${COLORS.stroke}`,
              color: COLORS.lime,
              borderRadius: 6,
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
              display: "inline-block",
              marginBottom: 16,
            }}
          >
            MANFAAT NYATA DI KANTIN
          </div>

          <div style={{display: "flex", flexDirection: "column", gap: 16}}>
            {[
              {val: "0%", label: "Tingkat Kesalahan Hitung (100% otomatis)"},
              {val: "3x", label: "Lebih Cepat Melayani Antrean Siswa"},
              {val: "100%", label: "Paperless (Catatan tersimpan di cloud)"},
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  padding: 16,
                  backgroundColor: COLORS.card2,
                  borderRadius: 14,
                  border: `1.5px solid ${COLORS.stroke}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_HEADLINE,
                    fontSize: 32,
                    color: COLORS.lime,
                    minWidth: 80,
                  }}
                >
                  {stat.val}
                </span>
                <span style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white}}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
