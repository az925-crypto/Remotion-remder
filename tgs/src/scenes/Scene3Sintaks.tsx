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

  // Stage entrance spring
  const stageSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // Padlock encryption spring (frame 140+)
  const lockSpring = spring({
    frame: frame - 140,
    fps,
    config: {damping: 12, mass: 0.6},
  });

  // Smooth network traversal progress (frame 280 to 420)
  const networkProgress = interpolate(frame, [280, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const packetPosX = interpolate(networkProgress, [0, 1], [40, 780]);

  // Calm organic idle float
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 140) {
      return {
        text: "Setelah alamat IP ditemukan, browser langsung mengirimkan HTTP request.",
        words: ["alamat IP", "browser", "HTTP request"],
        label: "TAHAP 2 • HTTP REQUEST",
      };
    } else if (frame < 300) {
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
          gap: 20,
          marginTop: 10,
          transform: `scale(${stageSpring}) translateY(${idleY}px)`,
        }}
      >
        {/* Main Stage Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${frame >= 140 ? COLORS.lime : COLORS.cyan}`,
            borderRadius: 24,
            padding: "24px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Header Row */}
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
                  HTTP REQUEST PAYLOAD
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Tujuan: 172.67.182.94 • Port 443 • Method: GET
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: frame >= 140 ? "rgba(215, 255, 62, 0.15)" : "rgba(0, 229, 255, 0.15)",
                border: `1px solid ${frame >= 140 ? COLORS.lime : COLORS.cyan}`,
                borderRadius: 20,
                padding: "6px 16px",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 800,
                color: frame >= 140 ? COLORS.lime : COLORS.cyan,
              }}
            >
              {frame >= 140 ? "🔒 HTTPS Enkripsi Aktif" : "🌐 Standard HTTP"}
            </div>
          </div>

          {/* Packet Content & Code Block */}
          <div
            style={{
              backgroundColor: COLORS.codeBg,
              borderRadius: 14,
              padding: "18px 22px",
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
              <span style={{color: COLORS.white}}>Mozilla/5.0 (Smartphone; 12P1B)</span>
            </div>
            <div>
              <span style={{color: COLORS.muted}}>Security: </span>
              <span style={{color: frame >= 140 ? COLORS.lime : COLORS.muted, fontWeight: 700}}>
                {frame >= 140 ? "TLS_AES_256_GCM_SHA384 (Encrypted)" : "Plaintext (No Encryption)"}
              </span>
            </div>
          </div>

          {/* TLS Padlock Comparison Card */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {/* Plain HTTP */}
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: `1.5px solid ${COLORS.stroke}`,
                borderRadius: 14,
                padding: "14px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between"}}>
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted, fontWeight: 700}}>
                  HTTP BIASA (PORT 80)
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: "#FF5F56"}}>⚠️ Terbuka</span>
              </div>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                Plaintext Rentan Disadap
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>
                Data dapat dibaca pihak ketiga di WiFi publik
              </span>
            </div>

            {/* Secure HTTPS */}
            <div
              style={{
                transform: `scale(${lockSpring})`,
                backgroundColor: frame >= 140 ? "rgba(215, 255, 62, 0.08)" : "rgba(255, 255, 255, 0.03)",
                border: `1.5px solid ${frame >= 140 ? COLORS.lime : COLORS.stroke}`,
                borderRadius: 14,
                padding: "14px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between"}}>
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, fontWeight: 700}}>
                  HTTPS AMAN (PORT 443)
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime}}>🔒 Terenkripsi</span>
              </div>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                Enkripsi Simetris TLS 1.3
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime}}>
                Ciphertext acak hanya bisa dibuka oleh server resmi
              </span>
            </div>
          </div>

          {/* Network Transmission Highway */}
          <div
            style={{
              backgroundColor: COLORS.codeBg,
              borderRadius: 14,
              border: `1px solid ${COLORS.stroke}`,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.cyan, fontWeight: 700}}>
                TRANSMISI MELINTASI JARINGAN INTERNET (ROUTER BACKBONE)
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime}}>
                {frame >= 280 ? "Transmitting Packet..." : "Standing By"}
              </span>
            </div>

            {/* Track Line with Routers */}
            <div style={{height: 36, position: "relative", display: "flex", alignItems: "center"}}>
              <div style={{width: "100%", height: 3, backgroundColor: COLORS.track}} />

              {/* 3 Router Nodes */}
              {[0.1, 0.5, 0.9].map((pos, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: `calc(${pos * 100}% - 14px)`,
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    backgroundColor: COLORS.card,
                    border: `2px solid ${networkProgress >= pos ? COLORS.cyan : COLORS.stroke}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_CODE,
                    fontSize: 10,
                    color: COLORS.white,
                    fontWeight: 700,
                  }}
                >
                  R{i + 1}
                </div>
              ))}

              {/* Traveling Packet */}
              <div
                style={{
                  position: "absolute",
                  left: packetPosX,
                  width: 30,
                  height: 30,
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
                  zIndex: 20,
                }}
              >
                🔒
              </div>
            </div>
          </div>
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
