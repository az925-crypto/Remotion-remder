import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene3Sintaks: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 140f): "Setelah alamat IP ditemukan, browser langsung mengirimkan HTTP request."
  // Phase 2 (140 - 300f): "Jika menggunakan HTTPS, seluruh komunikasi data dilindungi oleh enkripsi yang aman."
  // Phase 3 (300 - 424f): "Permintaan ini melesat melintasi jaringan internet menuju server."

  const phase = frame < 140 ? 1 : frame < 300 ? 2 : 3;

  // Packet Card Spring
  const packetSpring = spring({
    frame,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // HTTPS Lock Spring
  const lockSpring = spring({
    frame: frame - 140,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Network Transmission Progress (Phase 3: 300 - 424f)
  const transmitProgress = interpolate(frame, [300, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const packetPosX = interpolate(transmitProgress, [0, 1], [0, 580]);

  // Idle float
  const idleY = Math.sin(frame * 0.08) * 5;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Setelah alamat IP ditemukan, browser langsung mengirimkan HTTP request.",
        words: ["alamat IP", "browser", "HTTP request"],
        label: "TAHAP 2 • HTTP REQUEST",
      };
    } else if (phase === 2) {
      return {
        text: "Jika menggunakan HTTPS, seluruh komunikasi data dilindungi oleh enkripsi yang aman.",
        words: ["HTTPS", "komunikasi data", "dilindungi enkripsi"],
        label: "KEAMANAN TLS 1.3",
      };
    } else {
      return {
        text: "Permintaan ini melesat melintasi jaringan internet menuju server.",
        words: ["melesat", "jaringan internet", "menuju server"],
        label: "TRANSMISI JARINGAN",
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
      <Background decorSeed={3} />

      <Header
        category="SCENE 03 • HTTP & HTTPS REQUEST"
        line1="MENGIRIM PERMINTAAN"
        line2="DIAMANKAN ENKRIPSI TLS"
        tag="HTTP / HTTPS"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: 20,
        }}
      >
        {/* Packet Header Card */}
        <div
          style={{
            transform: `scale(${packetSpring}) translateY(${idleY}px)`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 2 ? COLORS.lime : COLORS.cyan}`,
            borderRadius: 20,
            padding: "24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{display: "flex", alignItems: "center", gap: 14}}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: COLORS.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 20,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                REQ
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                  HTTP REQUEST PACKET
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Method: GET • Protocol: HTTP/2 • Target: 172.67.182.94:443
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: phase === 2 ? "rgba(215, 255, 62, 0.15)" : "rgba(0, 229, 255, 0.15)",
                border: `1px solid ${phase === 2 ? COLORS.lime : COLORS.cyan}`,
                borderRadius: 20,
                padding: "6px 16px",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 800,
                color: phase === 2 ? COLORS.lime : COLORS.cyan,
              }}
            >
              {phase === 2 ? "🔒 HTTPS Enkripsi Aktif" : "🌐 Standard HTTP"}
            </div>
          </div>

          {/* Raw Request Headers Simulator */}
          <div
            style={{
              backgroundColor: COLORS.codeBg,
              borderRadius: 12,
              padding: "16px 20px",
              fontFamily: FONT_CODE,
              fontSize: 14,
              lineHeight: 1.7,
              border: `1px solid ${COLORS.stroke}`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div>
              <span style={{color: COLORS.yellow, fontWeight: 700}}>GET </span>
              <span style={{color: COLORS.white}}>/index.html </span>
              <span style={{color: COLORS.cyan}}>HTTP/2</span>
            </div>
            <div>
              <span style={{color: COLORS.muted}}>Host: </span>
              <span style={{color: COLORS.lime}}>techlearn.id</span>
            </div>
            <div>
              <span style={{color: COLORS.muted}}>User-Agent: </span>
              <span style={{color: COLORS.white}}>Mozilla/5.0 (Mobile; Chrome/120)</span>
            </div>
            <div>
              <span style={{color: COLORS.muted}}>Accept: </span>
              <span style={{color: COLORS.white}}>text/html,application/xhtml+xml</span>
            </div>
          </div>
        </div>

        {/* Phase 2: HTTP vs HTTPS Encryption Comparison */}
        {frame >= 140 && (
          <div
            style={{
              transform: `scale(${lockSpring})`,
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {/* Plain HTTP Card */}
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: `1.5px solid ${COLORS.stroke}`,
                borderRadius: 16,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted, fontWeight: 700}}>
                  HTTP (PORT 80)
                </span>
                <span style={{color: "#FF5F56", fontFamily: FONT_CODE, fontSize: 12}}>⚠️ Teks Terbuka</span>
              </div>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
                Raw Plaintext
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                Data terlihat jelas dan rentan disadap pihak ketiga di jaringan publik.
              </span>
            </div>

            {/* Encrypted HTTPS Card */}
            <div
              style={{
                backgroundColor: "rgba(215, 255, 62, 0.08)",
                border: `2px solid ${COLORS.lime}`,
                borderRadius: 16,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
                  HTTPS (PORT 443)
                </span>
                <span style={{color: COLORS.lime, fontFamily: FONT_CODE, fontSize: 12}}>🔒 TLS 1.3 Aman</span>
              </div>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
                Enkripsi Simetris
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime}}>
                Ciphertext: #e8a9...b4c2 — Hanya server resmi yang memiliki kunci dekripsi.
              </span>
            </div>
          </div>
        )}

        {/* Phase 3: Moving Packet Through Network Nodes */}
        {frame >= 300 && (
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${COLORS.cyan}`,
              borderRadius: 16,
              padding: "16px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.cyan, fontWeight: 700}}>
                JARINGAN INTERNET (ISP → FIBER BACKBONE → CLOUD ROUTERS)
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime}}>
                Latency: ~18ms
              </span>
            </div>

            {/* Transmission track */}
            <div
              style={{
                height: 44,
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* Track line */}
              <div style={{width: "100%", height: 3, backgroundColor: COLORS.track}} />

              {/* 4 Network Routers */}
              {[0, 0.33, 0.66, 1].map((pos, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: `calc(${pos * 100}% - 12px)`,
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: COLORS.card,
                    border: `2px solid ${pos <= transmitProgress ? COLORS.cyan : COLORS.stroke}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_CODE,
                    fontSize: 10,
                    color: COLORS.white,
                    fontWeight: 700,
                  }}
                >
                  R{idx + 1}
                </div>
              ))}

              {/* Traveling Packet */}
              <div
                style={{
                  position: "absolute",
                  left: packetPosX,
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: COLORS.lime,
                  border: `2px solid ${COLORS.white}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  fontWeight: 900,
                  color: COLORS.ink,
                }}
              >
                🔒
              </div>
            </div>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subLabel={sub.label}
      />
    </div>
  );
};
