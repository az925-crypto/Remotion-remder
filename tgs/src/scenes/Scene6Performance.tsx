import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene6Performance: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 85f): "Tapi ada satu hal yang perlu diketahui."
  // Phase 2 (85 - 170f): "Python tidak selalu menjadi bahasa yang paling cepat."
  // Phase 3 (170 - 322f): "Dalam banyak sistem AI, pekerjaan komputasi berat dapat dijalankan oleh komponen"
  // Phase 4 (322 - 445f): "yang dioptimalkan menggunakan C, C++ atau GPU."
  // Phase 5 (445 - 573f): "Python sering menjadi penghubung yang memudahkan pengembang mengatur semuanya."

  const phase =
    frame < 85 ? 1 : frame < 170 ? 2 : frame < 322 ? 3 : frame < 445 ? 4 : 5;

  // Spring entrance for Tier cards
  const tier1Spring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, mass: 0.7},
  });
  const tier2Spring = spring({
    frame: frame - 180,
    fps,
    config: {damping: 12, mass: 0.7},
  });
  const tier3Spring = spring({
    frame: frame - 320,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Fast GPU compute pulse
  const gpuPulse = Math.sin(frame * 0.3) * 0.5 + 0.5;

  // Data packet flow animation downwards
  const packet1Y = interpolate(frame % 30, [0, 30], [0, 40]);
  const packet2Y = interpolate((frame + 15) % 30, [0, 30], [0, 40]);

  const getSub = () => {
    if (frame < 85) {
      return {
        text: "Tapi ada satu hal yang perlu diketahui.",
        words: ["satu hal", "perlu diketahui"],
        label: "FAKTA ARSITEKTUR AI",
      };
    } else if (frame < 170) {
      return {
        text: "Python tidak selalu menjadi bahasa yang paling cepat.",
        words: ["tidak selalu", "paling cepat"],
        label: "KECEPATAN KOMPUTASI",
      };
    } else if (frame < 322) {
      return {
        text: "Dalam banyak sistem AI, pekerjaan komputasi berat dapat dijalankan oleh komponen",
        words: ["komputasi berat", "komponen"],
        label: "PEMBAGIAN BEBAN KERJA",
      };
    } else if (frame < 445) {
      return {
        text: "yang dioptimalkan menggunakan C, C++ atau GPU.",
        words: ["C, C++", "GPU", "dioptimalkan"],
        label: "AKSELERASI HARDWARE",
      };
    } else {
      return {
        text: "Python sering menjadi penghubung yang memudahkan pengembang mengatur semuanya.",
        words: ["penghubung", "mengatur semuanya"],
        label: "PYTHON SEBAGAI GLUE CODE",
      };
    }
  };

  const sub = getSub();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Background decorSeed={6} />

      <Header
        category="FAKTA TEKNIS • ARSITEKTUR AI"
        line1="BAGAIMANA SOAL PERFORMA?"
        line2="PYTHON SEBAGAI GLUE CODE"
        tag="C++ & GPU POWER"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: 20,
        }}
      >
        {/* Tier 1: PYTHON INTERFACE (The Brain / Controller) */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 5 ? COLORS.lime : COLORS.cyan}`,
            borderRadius: 16,
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${tier1Spring})`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 16}}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 12,
                backgroundColor: COLORS.cyan,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 22,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              PY
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  TIER 1: PYTHON CONTROLLER
                </span>
                <span
                  style={{
                    backgroundColor: "rgba(0, 229, 255, 0.2)",
                    border: `1px solid ${COLORS.cyan}`,
                    color: COLORS.cyan,
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  HIGH-LEVEL API
                </span>
              </div>
              <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                model.compile() → model.fit(dataset, epochs=100)
              </span>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.lime,
              backgroundColor: "rgba(215, 255, 62, 0.1)",
              padding: "4px 10px",
              borderRadius: 6,
              fontWeight: 700,
            }}
          >
            Otak Kendali
          </div>
        </div>

        {/* Connector 1: Instruction Transmission */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: 36,
            position: "relative",
          }}
        >
          <svg width="24" height="36" viewBox="0 0 24 36">
            <line x1="12" y1="0" x2="12" y2="36" stroke={COLORS.stroke} strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="12" cy={packet1Y} r="4" fill={COLORS.cyan} />
          </svg>
        </div>

        {/* Tier 2: C / C++ / CUDA FRAMEWORK BINDINGS */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 3 ? COLORS.yellow : COLORS.stroke}`,
            borderRadius: 16,
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${tier2Spring})`,
            opacity: frame < 160 ? 0.4 : 1,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 16}}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 12,
                backgroundColor: COLORS.yellow,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 20,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              C++
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  TIER 2: C / C++ COMPILED KERNELS
                </span>
                <span
                  style={{
                    backgroundColor: "rgba(255, 214, 0, 0.2)",
                    border: `1px solid ${COLORS.yellow}`,
                    color: COLORS.yellow,
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  PYBIND11 & NATIVE
                </span>
              </div>
              <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                PyTorch libtorch / TensorFlow XLA Engine
              </span>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.yellow,
              backgroundColor: "rgba(255, 214, 0, 0.1)",
              padding: "4px 10px",
              borderRadius: 6,
              fontWeight: 700,
            }}
          >
            Optimasi Native
          </div>
        </div>

        {/* Connector 2: Hardware Dispatch */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: 36,
            position: "relative",
          }}
        >
          <svg width="24" height="36" viewBox="0 0 24 36">
            <line x1="12" y1="0" x2="12" y2="36" stroke={COLORS.stroke} strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="12" cy={packet2Y} r="4" fill={COLORS.orange} />
          </svg>
        </div>

        {/* Tier 3: HARDWARE ACCELERATION (GPU / CUDA / TPU) */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 4 ? COLORS.orange : COLORS.stroke}`,
            borderRadius: 16,
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${tier3Spring})`,
            opacity: frame < 300 ? 0.4 : 1,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 16}}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 12,
                backgroundColor: COLORS.orange,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 18,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              GPU
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  TIER 3: GPU & TENSOR ACCELERATOR
                </span>
                <span
                  style={{
                    backgroundColor: "rgba(255, 109, 0, 0.2)",
                    border: `1px solid ${COLORS.orange}`,
                    color: COLORS.orange,
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  CUDA / TENSOR CORES
                </span>
              </div>
              <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                10,240 Core Paralel • Komputasi Matriks Triliunan FLOPs
              </span>
            </div>
          </div>

          {/* Active GPU Activity Meter */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "rgba(255, 109, 0, 0.15)",
              border: `1px solid ${COLORS.orange}`,
              padding: "6px 12px",
              borderRadius: 8,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: COLORS.orange,
                opacity: 0.4 + 0.6 * gpuPulse,
              }}
            />
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.orange,
                fontWeight: 800,
              }}
            >
              100x SPEED
            </span>
          </div>
        </div>

        {/* Phase 5 Climax Banner: PYTHON AS GLUE CODE */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${phase === 5 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 16,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 14}}>
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 14,
                fontWeight: 900,
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                padding: "4px 10px",
                borderRadius: 6,
              }}
            >
              KESIMPULAN ARSITEKTUR
            </span>
            <span
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 18,
                color: COLORS.white,
              }}
            >
              Python = Otak Kendali • C++ & GPU = Mesin Penggerak
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.lime,
              fontWeight: 700,
            }}
          >
            Sinergi Terbaik
          </span>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subLabel={sub.label}
      />
    </div>
  );
};
