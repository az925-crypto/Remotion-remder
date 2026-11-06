import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene5Data: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 160f): "Setelah data selesai diproses, server mengirimkan kembali HTTP response ke perangkatmu."
  // Phase 2 (160 - 357f): "Paket balasan ini berisi file HTML, styling CSS, logika JavaScript, hingga aset gambar."

  const phase = frame < 160 ? 1 : 2;

  // Header response banner spring
  const responseBannerSpring = spring({
    frame,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Staggered springs for the 4 resource cards
  const htmlSpring = spring({frame: frame - 160, fps, config: {damping: 11, mass: 0.6}});
  const cssSpring = spring({frame: frame - 180, fps, config: {damping: 11, mass: 0.6}});
  const jsSpring = spring({frame: frame - 200, fps, config: {damping: 11, mass: 0.6}});
  const imgSpring = spring({frame: frame - 220, fps, config: {damping: 11, mass: 0.6}});

  // Idle float
  const idleY = Math.sin(frame * 0.08) * 4;

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Setelah data selesai diproses, server mengirimkan kembali HTTP response ke perangkatmu.",
        words: ["selesai diproses", "server mengirimkan kembali", "HTTP response"],
        label: "TAHAP 4 • PENGIRIMAN BALASAN",
      };
    } else {
      return {
        text: "Paket balasan ini berisi file HTML, styling CSS, logika JavaScript, hingga aset gambar.",
        words: ["HTML", "CSS", "JavaScript", "aset gambar"],
        label: "KOMPONEN WEB RESOURCE",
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
      <Background decorSeed={5} />

      <Header
        category="SCENE 05 • HTTP RESPONSE"
        line1="SERVER MENGIRIM BALASAN"
        line2="PAKET BUNDEL WEB RESOURCE"
        tag="HTTP 200 OK"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginTop: 20,
        }}
      >
        {/* Response Status Header Card */}
        <div
          style={{
            transform: `scale(${responseBannerSpring}) translateY(${idleY}px)`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 2 ? COLORS.lime : COLORS.cyan}`,
            borderRadius: 20,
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
                backgroundColor: COLORS.lime,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 22,
                color: COLORS.ink,
                fontWeight: 900,
              }}
            >
              200
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                HTTP/2 200 OK — RESPONSE
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                Content-Type: multipart/bundle • Transfer-Encoding: chunked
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
            ✓ Payload Siap Kirim
          </div>
        </div>

        {/* 4 Distinct Web Resource Cards */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {/* Resource 1: HTML */}
          <div
            style={{
              transform: `scale(${htmlSpring})`,
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${COLORS.orange}`,
              borderRadius: 16,
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.orange, fontWeight: 700}}>
                STRUCTURE
              </span>
              <span
                style={{
                  backgroundColor: "rgba(255, 109, 0, 0.15)",
                  color: COLORS.orange,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontWeight: 700,
                }}
              >
                .html
              </span>
            </div>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
              HTML Document
            </span>
            <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
              Mendefinisikan hierarki elemen teks, tombol, formulir, & kerangka DOM.
            </span>
          </div>

          {/* Resource 2: CSS */}
          <div
            style={{
              transform: `scale(${cssSpring})`,
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${COLORS.cyan}`,
              borderRadius: 16,
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.cyan, fontWeight: 700}}>
                STYLING & LAYOUT
              </span>
              <span
                style={{
                  backgroundColor: "rgba(0, 229, 255, 0.15)",
                  color: COLORS.cyan,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontWeight: 700,
                }}
              >
                .css
              </span>
            </div>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
              CSS Stylesheet
            </span>
            <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
              Mengatur warna palet, tipografi, grid responsif, animasi, & dekorasi.
            </span>
          </div>

          {/* Resource 3: JavaScript */}
          <div
            style={{
              transform: `scale(${jsSpring})`,
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `2px solid ${COLORS.yellow}`,
              borderRadius: 16,
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.yellow, fontWeight: 700}}>
                INTERACTIVITY
              </span>
              <span
                style={{
                  backgroundColor: "rgba(255, 214, 0, 0.15)",
                  color: COLORS.yellow,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontWeight: 700,
                }}
              >
                .js
              </span>
            </div>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
              JavaScript Logic
            </span>
            <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
              Menangani klik tombol, event interaktif, validasi form, & fetch data API.
            </span>
          </div>

          {/* Resource 4: Media Assets */}
          <div
            style={{
              transform: `scale(${imgSpring})`,
              backgroundColor: "rgba(10, 15, 38, 0.95)",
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
                MEDIA & ASSETS
              </span>
              <span
                style={{
                  backgroundColor: "rgba(215, 255, 62, 0.15)",
                  color: COLORS.lime,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontWeight: 700,
                }}
              >
                .webp / .svg
              </span>
            </div>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
              Images & Fonts
            </span>
            <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
              Gambar grafis, icon SVG, dan file font web untuk pengalaman visual utuh.
            </span>
          </div>
        </div>

        {/* Bottom Direction Card: Returning to Client Browser */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 16,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 12}}>
            <span
              style={{
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 900,
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              NEXT
            </span>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 17, color: COLORS.white}}>
              Semua file tiba di browser client — Memulai tahap rendering!
            </span>
          </div>

          <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
            Traveling ← Server to Browser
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
