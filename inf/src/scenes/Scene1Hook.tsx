import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {PhoneMockup} from "../components/PhoneMockup";
import {FONT_CODE, FONT_HEADLINE, FONT_BODY} from "../fonts";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const phonePop = backOut(clamp(frame / 20));
  const cardSlideLeft = backOut(clamp((frame - 15) / 25));
  const cardSlideRight = backOut(clamp((frame - 25) / 25));

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={0} />

      {/* Header Atas */}
      <div style={{position: "absolute", top: 60, left: 0, right: 0}}>
        <Header
          badge="INFORMATIKA KELAS XII · DOKUMENTASI PROSES"
          line1="BEHIND THE SCENES"
          line2="Membuat Aplikasi dari Nol."
        />
      </div>

      {/* Main Visual Stage */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          right: 0,
          bottom: 40,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* Floating Card Kiri: Montase Kode */}
        <div
          style={{
            width: 420,
            padding: 24,
            backgroundColor: COLORS.card,
            borderRadius: 20,
            border: `2px solid ${COLORS.stroke}`,
            transform: `translateX(${-80 * (1 - cardSlideLeft)}px)`,
            opacity: cardSlideLeft,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 8, marginBottom: 16}}>
            <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.lime}} />
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
              Code & Architecture
            </span>
          </div>
          <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted, lineHeight: 1.6}}>
            <span style={{color: COLORS.lime}}>const</span> App = () =&gt; &#123;<br />
            &nbsp;&nbsp;<span style={{color: COLORS.blue}}>useProductState</span>();<br />
            &nbsp;&nbsp;<span style={{color: COLORS.white}}>renderLivePreview()</span>;<br />
            &#125;;
          </div>
          <div
            style={{
              marginTop: 18,
              padding: "6px 12px",
              backgroundColor: COLORS.card2,
              borderRadius: 8,
              fontFamily: FONT_CODE,
              fontSize: 11,
              color: COLORS.lime,
              display: "inline-block",
            }}
          >
            TypeScript · React Native
          </div>
        </div>

        {/* Smartphone Mockup di Tengah */}
        <div
          style={{
            transform: `scale(${phonePop})`,
            opacity: phonePop,
          }}
        >
          <PhoneMockup screen="catalog" cartCount={3} highlightItemIndex={0} />
        </div>

        {/* Floating Card Kanan: Desain & Alur */}
        <div
          style={{
            width: 420,
            padding: 24,
            backgroundColor: COLORS.card,
            borderRadius: 20,
            border: `2px solid ${COLORS.stroke}`,
            transform: `translateX(${80 * (1 - cardSlideRight)}px)`,
            opacity: cardSlideRight,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 8, marginBottom: 16}}>
            <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.blue}} />
            <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
              UI/UX & Wireframe
            </span>
          </div>
          <div style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white, lineHeight: 1.5}}>
            Rancangan interaksi intuitif untuk transaksi kasir kantin cepat dan bebas repot.
          </div>
          <div style={{display: "flex", gap: 8, marginTop: 18}}>
            <div
              style={{
                padding: "6px 12px",
                backgroundColor: COLORS.card2,
                borderRadius: 8,
                fontFamily: FONT_CODE,
                fontSize: 11,
                color: COLORS.white,
              }}
            >
              Figma Mockup
            </div>
            <div
              style={{
                padding: "6px 12px",
                backgroundColor: COLORS.lime,
                borderRadius: 8,
                fontFamily: FONT_CODE,
                fontSize: 11,
                color: COLORS.ink,
                fontWeight: 700,
              }}
            >
              High-Fidelity
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
