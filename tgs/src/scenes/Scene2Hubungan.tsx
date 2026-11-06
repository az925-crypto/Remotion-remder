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

  const phase = frame < 110 ? 1 : frame < 170 ? 2 : 3;

  // Spring entrance for Domain Card
  const domainSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6},
  });

  // Spring entrance for DNS Resolver
  const dnsSpring = spring({
    frame: frame - 110,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Spring entrance for IP Result
  const ipSpring = spring({
    frame: frame - 230,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Moving query particle from Domain to DNS to IP
  const packetProgress = interpolate(frame, [140, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const packetY = interpolate(packetProgress, [0, 1], [0, 120]);

  // Idle float
  const floatA = Math.sin(frame * 0.08) * 5;
  const floatB = Math.sin(frame * 0.08 + 2) * 5;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Pertama, browser perlu mengetahui alamat server tujuan.",
        words: ["browser", "mengetahui", "alamat server tujuan"],
        label: "TAHAP 1 • PENCARIAN ALAMAT",
      };
    } else if (phase === 2) {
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
          gap: 24,
          marginTop: 20,
        }}
      >
        {/* Step 1: Human-readable Domain Card */}
        <div
          style={{
            transform: `scale(${domainSpring}) translateY(${floatA}px)`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 2 ? COLORS.cyan : COLORS.stroke}`,
            borderRadius: 18,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 16}}>
            <div
              style={{
                width: 52,
                height: 52,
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
              URL
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 4}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.cyan, fontWeight: 700}}>
                INPUT PENGGUNA (HUMAN-READABLE)
              </span>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.white}}>
                techlearn.id
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(0, 229, 255, 0.12)",
              border: `1px solid ${COLORS.cyan}`,
              padding: "6px 14px",
              borderRadius: 8,
              fontFamily: FONT_CODE,
              fontSize: 13,
              color: COLORS.cyan,
              fontWeight: 700,
            }}
          >
            Nama Domain
          </div>
        </div>

        {/* Animated Connector with Moving Query Packet */}
        <div
          style={{
            height: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <svg width="24" height="50" viewBox="0 0 24 50">
            <line x1="12" y1="0" x2="12" y2="50" stroke={COLORS.stroke} strokeWidth="2" strokeDasharray="3 3" />
            {frame >= 140 && (
              <circle cx="12" cy={packetY} r="5" fill={COLORS.lime} />
            )}
          </svg>
        </div>

        {/* Step 2: DNS Resolver Node (The Phonebook) */}
        <div
          style={{
            transform: `scale(${dnsSpring}) translateY(${floatB}px)`,
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${phase === 3 ? COLORS.lime : COLORS.stroke}`,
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
                  backgroundColor: COLORS.lime,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 20,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                DNS
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                  DNS RESOLVER
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Domain Name System • Root → TLD (.id) → Authoritative Name Server
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(215, 255, 62, 0.15)",
                border: `1px solid ${COLORS.lime}`,
                borderRadius: 20,
                padding: "6px 16px",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 800,
                color: COLORS.lime,
              }}
            >
              📖 Phonebook Internet
            </div>
          </div>

          {/* Lookup process simulator */}
          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.4)",
              borderRadius: 12,
              padding: "14px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONT_CODE,
              fontSize: 13,
            }}
          >
            <span style={{color: COLORS.muted}}>Query: "Where is server for techlearn.id?"</span>
            <span style={{color: COLORS.lime, fontWeight: 700}}>
              {frame >= 230 ? "✓ Record Found (A Record)" : "Looking up..."}
            </span>
          </div>
        </div>

        {/* Step 3: Resolved IP Address Result */}
        {frame >= 230 && (
          <div
            style={{
              transform: `scale(${ipSpring})`,
              width: "100%",
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${COLORS.yellow}`,
              borderRadius: 18,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <div
                style={{
                  width: 52,
                  height: 52,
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
                IP
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 4}}>
                <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.yellow, fontWeight: 700}}>
                  HASIL ALAMAT KOMPUTER (MACHINE-READABLE)
                </span>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.white}}>
                  172.67.182.94
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(255, 214, 0, 0.15)",
                border: `1px solid ${COLORS.yellow}`,
                padding: "6px 14px",
                borderRadius: 8,
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.yellow,
                fontWeight: 700,
              }}
            >
              IPv4 Address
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
