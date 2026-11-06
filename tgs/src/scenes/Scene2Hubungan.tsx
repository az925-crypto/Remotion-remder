import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene2Hubungan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 110f): "Pertama, browser perlu mengetahui alamat server tujuan."
  // Phase 2 (110 - 170f): "Di sinilah DNS bekerja."
  // Phase 3 (170 - 427f): "DNS bertindak seperti buku telepon internet, menerjemahkan nama domain yang kita ketik menjadi alamat IP unik untuk menemukan lokasi server."

  // Stage entrance spring
  const stageSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // Query Packet Traveling Animation from Client to DNS (frame 30 to 140)
  const queryProgress = interpolate(frame, [30, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const queryX = interpolate(queryProgress, [0, 1], [160, 480]);

  // DNS Lookup hierarchy traversal (frame 140 to 240)
  const lookupStep = frame < 140 ? 0 : frame < 175 ? 1 : frame < 210 ? 2 : 3;

  // IP Resolved Card Spring (frame 220+)
  const ipSpring = spring({
    frame: frame - 220,
    fps,
    config: {damping: 12, mass: 0.7},
  });
  const ipOpacity = interpolate(frame, [220, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Return packet from DNS back to Client with IP address (frame 250 to 380)
  const returnProgress = interpolate(frame, [250, 380], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const returnX = interpolate(returnProgress, [0, 1], [480, 800]);

  // Subtle floating
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 110) {
      return {
        text: "Pertama, browser perlu mengetahui alamat server tujuan.",
        words: ["browser", "mengetahui", "alamat server tujuan"],
        label: "TAHAP 1 • PENCARIAN ALAMAT",
      };
    } else if (frame < 170) {
      return {
        text: "Di sinilah DNS bekerja.",
        words: ["DNS bekerja"],
        label: "DOMAIN NAME SYSTEM",
      };
    } else {
      return {
        text: "DNS bertindak seperti buku telepon internet, menerjemahkan nama domain yang kita ketik menjadi alamat IP unik untuk menemukan lokasi server.",
        words: ["buku telepon internet", "menerjemahkan nama domain", "alamat IP unik", "lokasi server"],
        label: "RESOLUSI DOMAIN KE IP",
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
      <Background decorSeed={2} />

      <Header
        category="SCENE 02 • RESOLUSI DNS"
        line1="BUKU TELEPON INTERNET"
        line2="DARI DOMAIN KE ALAMAT IP"
        tag="DNS LOOKUP"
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
        {/* Main Network Diagram Canvas */}
        <div
          style={{
            width: "100%",
            height: 480,
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${frame >= 220 ? COLORS.lime : COLORS.strokeActive}`,
            borderRadius: 24,
            padding: "24px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Stage Top Status Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1px solid ${COLORS.stroke}`,
              paddingBottom: 14,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 10}}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: frame >= 220 ? COLORS.lime : COLORS.yellow,
                }}
              />
              <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
                DNS RESOLUTION PIPELINE (UDP PORT 53)
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.lime,
                backgroundColor: "rgba(215, 255, 62, 0.12)",
                padding: "4px 12px",
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              {frame < 140 ? "Sending Query..." : frame < 220 ? "Hierarchical Lookup..." : "✓ A-Record Resolved"}
            </div>
          </div>

          {/* SVG Animated Diagram Arena */}
          <div
            style={{
              flex: 1,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 10px",
            }}
          >
            {/* Node 1: Browser Client (Left) */}
            <div
              style={{
                width: 220,
                backgroundColor: "#121A44",
                border: `2px solid ${COLORS.cyan}`,
                borderRadius: 16,
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                zIndex: 10,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontSize: 22}}>💻</span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                  Klien Browser
                </span>
              </div>
              <div
                style={{
                  backgroundColor: COLORS.codeBg,
                  borderRadius: 8,
                  padding: "8px 10px",
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: COLORS.yellow,
                }}
              >
                techlearn.id?
              </div>
            </div>

            {/* Connecting Track Line */}
            <div
              style={{
                position: "absolute",
                left: 230,
                right: 230,
                height: 4,
                backgroundColor: COLORS.track,
                zIndex: 1,
              }}
            />

            {/* Moving Packet Dot */}
            <div
              style={{
                position: "absolute",
                left: frame < 250 ? queryX : returnX,
                width: 24,
                height: 24,
                borderRadius: "50%",
                backgroundColor: frame < 250 ? COLORS.yellow : COLORS.lime,
                border: `2px solid ${COLORS.white}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                zIndex: 20,
              }}
            >
              {frame < 250 ? "❓" : "IP"}
            </div>

            {/* Node 2: DNS Recursive Resolver (Center) */}
            <div
              style={{
                width: 260,
                backgroundColor: "#0B102B",
                border: `2px solid ${lookupStep > 0 ? COLORS.lime : COLORS.stroke}`,
                borderRadius: 16,
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                zIndex: 10,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontSize: 22}}>📖</span>
                <div style={{display: "flex", flexDirection: "column"}}>
                  <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                    DNS Resolver
                  </span>
                  <span style={{fontFamily: FONT_CODE, fontSize: 10, color: COLORS.muted}}>
                    Buku Telepon Internet
                  </span>
                </div>
              </div>

              {/* 3 Step Mini Hierarchy Checklist */}
              <div style={{display: "flex", flexDirection: "column", gap: 4}}>
                <div style={{display: "flex", justifyContent: "space-between", fontFamily: FONT_CODE, fontSize: 11, color: lookupStep >= 1 ? COLORS.lime : COLORS.muted}}>
                  <span>1. Root DNS (.)</span>
                  <span>{lookupStep >= 1 ? "✓" : "..."}</span>
                </div>
                <div style={{display: "flex", justifyContent: "space-between", fontFamily: FONT_CODE, fontSize: 11, color: lookupStep >= 2 ? COLORS.lime : COLORS.muted}}>
                  <span>2. TLD Server (.id)</span>
                  <span>{lookupStep >= 2 ? "✓" : "..."}</span>
                </div>
                <div style={{display: "flex", justifyContent: "space-between", fontFamily: FONT_CODE, fontSize: 11, color: lookupStep >= 3 ? COLORS.lime : COLORS.muted}}>
                  <span>3. Authoritative DNS</span>
                  <span>{lookupStep >= 3 ? "✓" : "..."}</span>
                </div>
              </div>
            </div>

            {/* Node 3: Target Server IP (Right) */}
            <div
              style={{
                width: 220,
                backgroundColor: "#121A44",
                border: `2px solid ${COLORS.yellow}`,
                borderRadius: 16,
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                zIndex: 10,
                transform: `scale(${ipSpring})`,
                opacity: ipOpacity,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontSize: 22}}>🎯</span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
                  Alamat IP Server
                </span>
              </div>
              <div
                style={{
                  backgroundColor: COLORS.codeBg,
                  borderRadius: 8,
                  padding: "8px 10px",
                  fontFamily: FONT_CODE,
                  fontSize: 14,
                  fontWeight: 700,
                  color: COLORS.lime,
                  textAlign: "center",
                }}
              >
                172.67.182.94
              </div>
            </div>
          </div>

          {/* Bottom Descriptive Caption */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              borderRadius: 12,
              padding: "12px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `1px solid ${COLORS.stroke}`,
            }}
          >
            <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
              Manusia mengingat nama domain • Komputer membutuhkan alamat IP unik
            </span>
            <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
              Resolusi Selesai (~12ms)
            </span>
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
