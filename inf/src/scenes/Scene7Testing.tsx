import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {Stepper} from "../components/Stepper";
import {PhoneMockup} from "../components/PhoneMockup";
import {FONT_CODE, FONT_HEADLINE, FONT_BODY} from "../fonts";

export const Scene7Testing: React.FC = () => {
  const frame = useCurrentFrame();

  const tests = [
    {id: 1, name: "Uji Simulasi Transaksi Kilat", metric: "100 transaksi berturut-turut tanpa jeda", passFrame: 20},
    {id: 2, name: "Uji Responsivitas Sentuhan", metric: "Latensi sentuh < 16ms (60 FPS stabil)", passFrame: 60},
    {id: 3, name: "Uji Ketahanan Offline Storage", metric: "Data tidak hilang saat koneksi internet terputus", passFrame: 110},
    {id: 4, name: "Uji Validasi Hitung & Diskon", metric: "Akurasi nominal rupiah 100% presisi", passFrame: 160},
  ];

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={2} />

      {/* Header */}
      <div style={{position: "absolute", top: 50, left: 0, right: 0}}>
        <Header
          line1="PENGUJIAN & VALIDASI SISTEM"
          line2="Memastikan Setiap Fitur Berjalan Sempurna Tanpa Kendala."
        />
      </div>

      {/* Stepper */}
      <div style={{position: "absolute", top: 200, left: 0, right: 0}}>
        <Stepper activeStep={5} />
      </div>

      {/* Main Testing Stage */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 120,
          right: 120,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* KIRI: CHECKLIST PENGUJIAN OTOMATIS */}
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          {tests.map((t) => {
            const isPassed = frame >= t.passFrame;
            const pop = backOut(clamp((frame - t.passFrame + 15) / 20));

            return (
              <div
                key={t.id}
                style={{
                  padding: "18px 24px",
                  backgroundColor: isPassed ? COLORS.card : COLORS.card2,
                  border: isPassed ? `2px solid ${COLORS.lime}` : `1.5px solid ${COLORS.stroke}`,
                  borderRadius: 16,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transform: `scale(${pop})`,
                  opacity: pop,
                }}
              >
                <div>
                  <div style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
                    {t.name}
                  </div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.muted, marginTop: 4}}>
                    {t.metric}
                  </div>
                </div>

                <div
                  style={{
                    padding: "6px 14px",
                    backgroundColor: isPassed ? COLORS.lime : "rgba(255,255,255,0.08)",
                    color: isPassed ? COLORS.ink : COLORS.muted,
                    borderRadius: 8,
                    fontFamily: FONT_CODE,
                    fontSize: 12,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>{isPassed ? "✓ PASS" : "TESTING..."}</span>
                </div>
              </div>
            );
          })}

          {/* Status Bar Bawah */}
          <div
            style={{
              padding: 16,
              backgroundColor: COLORS.card2,
              border: `1.5px solid ${COLORS.stroke}`,
              borderRadius: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white}}>
              TOTAL QUALITY ASSURANCE:
            </span>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.lime}}>
              4 DARI 4 PENGUJIAN LOLOS VERIFIKASI (100%)
            </span>
          </div>
        </div>

        {/* KANAN: PHONE SIMULATOR MENJALANKAN TRANSAKSI */}
        <div>
          <PhoneMockup
            screen="catalog"
            cartCount={Math.min(4, Math.floor(frame / 60) + 1)}
            highlightItemIndex={Math.floor(frame / 60) % 4}
          />
        </div>
      </div>
    </div>
  );
};
