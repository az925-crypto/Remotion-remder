import React from "react";
import {
  HandDrawnBiArrow,
  HandDrawnCircle,
  HandDrawnDoubleUnderline,
  HandDrawnHeartLoop,
  HandDrawnQuestionMark,
  HandDrawnSmile,
  HandDrawnUnderline,
  Sparkle4,
} from "../components/HandDrawn";
import {
  ChessMystery,
  DawnPortalCircle,
  FallingDominoes,
  FlippingHourglass,
  LoveEnvelope,
  OrbitingTwinStars,
  OrigamiBird,
  SunburstBloom,
  SunriseArc,
  TwinRing,
  UncertainCompass,
} from "../components/OriginalProps";
import {PhraseRow} from "../components/PhraseRow";
import {FONT_ITALIC} from "../fonts";
import {EZ, prog} from "../mograph_kit";
import {beatWave, PALETTE} from "../theme";
import {STATIONS} from "./cameraRig";

interface Props {
  frame: number;
  camX: number;
  camY: number;
}

const Anchor: React.FC<{
  wx: number;
  wy: number;
  camX: number;
  camY: number;
  zIndex?: number;
  children: React.ReactNode;
}> = ({wx, wy, camX, camY, zIndex = 2, children}) => {
  if (Math.hypot(wx - camX, wy - camY) > 2500) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: wx,
        top: wy,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex,
        pointerEvents: "none",
      }}
    >
      {children}
    </div>
  );
};

export const WorldStations: React.FC<Props> = ({frame, camX, camY}) => {
  const pulse = beatWave(frame, 0.5);

  return (
    <div style={{position: "absolute", left: 0, top: 0}}>
      {/* =================================================================
          STATION 1: "Dan ku tersenyum" (1 cohesive auto-recentering Row)
         ================================================================= */}
      <Anchor wx={STATIONS.s1Tersenyum.x} wy={STATIONS.s1Tersenyum.y - 75} camX={camX} camY={camY} zIndex={1}>
        <SunriseArc frame={frame} startFrame={4} />
      </Anchor>

      <Anchor wx={STATIONS.s1Tersenyum.x} wy={STATIONS.s1Tersenyum.y} camX={camX} camY={camY}>
        <PhraseRow
          frame={frame}
          defaultSize={76}
          gap={22}
          words={[
            {text: "Dan", cue: 6, fontWeight: 700, color: PALETTE.inkSoft},
            {text: "ku", cue: 20, fontWeight: 700, color: PALETTE.inkSoft},
            {
              text: "tersenyum",
              cue: 36,
              fontSize: 84,
              fontWeight: 800,
              color: PALETTE.ink,
              bouncy: true,
              accent: ({width, height}) => (
                <>
                  <HandDrawnCircle
                    frame={frame}
                    startFrame={50}
                    duration={18}
                    width={width + 82}
                    height={height + 82}
                    color={PALETTE.coral}
                    strokeWidth={7}
                    style={{position: "absolute", left: -41, top: -38}}
                  />
                  <HandDrawnSmile
                    frame={frame}
                    startFrame={62}
                    duration={15}
                    color={PALETTE.coral}
                    style={{
                      position: "absolute",
                      left: width / 2 - 75,
                      top: height + 34,
                    }}
                  />
                  <Sparkle4
                    size={26}
                    color={PALETTE.coral}
                    opacity={prog(frame, 58, 70) * (0.7 + 0.3 * pulse)}
                    rotation={14}
                    style={{position: "absolute", left: width + 18, top: -36}}
                  />
                </>
              ),
            },
          ]}
        />
      </Anchor>

      {/* =================================================================
          STATION 2: "entah untuk siapa?" (Cohesive 2-line phrase + compass)
         ================================================================= */}
      <Anchor wx={STATIONS.s2Siapa.x} wy={STATIONS.s2Siapa.y - 240} camX={camX} camY={camY} zIndex={1}>
        <UncertainCompass frame={frame} startFrame={106} />
      </Anchor>

      <Anchor wx={STATIONS.s2Siapa.x} wy={STATIONS.s2Siapa.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 18}}>
          <PhraseRow
            frame={frame}
            defaultSize={80}
            gap={24}
            words={[
              {text: "entah", cue: 104, fontWeight: 700, color: PALETTE.inkSoft},
              {text: "untuk", cue: 128, fontWeight: 700, color: PALETTE.ink},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={124}
            words={[
              {
                text: "siapa",
                cue: 152,
                fontSize: 124,
                fontWeight: 800,
                color: PALETTE.ink,
                bouncy: true,
                accent: ({width}) => (
                  <HandDrawnQuestionMark
                    frame={frame}
                    startFrame={164}
                    duration={16}
                    color={PALETTE.coral}
                    style={{
                      position: "absolute",
                      left: width + 14,
                      top: -12,
                      transform: `rotate(${Math.sin(frame * 0.14) * 6}deg)`,
                    }}
                  />
                ),
              },
            ]}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 3: "Menebak-nebak / siapa dalangnya" (Dusk Indigo)
         ================================================================= */}
      <Anchor wx={STATIONS.s3Dalangnya.x} wy={STATIONS.s3Dalangnya.y - 265} camX={camX} camY={camY} zIndex={1}>
        <FallingDominoes frame={frame} startFrame={222} />
      </Anchor>

      <Anchor wx={STATIONS.s3Dalangnya.x + 120} wy={STATIONS.s3Dalangnya.y + 68} camX={camX} camY={camY} zIndex={1}>
        <ChessMystery frame={frame} startFrame={296} />
      </Anchor>

      <Anchor wx={STATIONS.s3Dalangnya.x} wy={STATIONS.s3Dalangnya.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 22}}>
          <PhraseRow
            frame={frame}
            defaultSize={86}
            gap={4}
            words={[
              {text: "Menebak-", cue: 224, fontWeight: 700, color: PALETTE.whiteSoft},
              {text: "nebak", cue: 248, fontWeight: 800, color: PALETTE.white, bouncy: true},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={96}
            gap={24}
            words={[
              {text: "siapa", cue: 282, fontSize: 78, fontWeight: 600, color: PALETTE.coralSoft, italic: true},
              {
                text: "dalangnya",
                cue: 306,
                fontSize: 102,
                fontWeight: 800,
                color: PALETTE.white,
                bouncy: true,
                accent: ({width, height}) => (
                  <HandDrawnUnderline
                    frame={frame}
                    startFrame={324}
                    duration={16}
                    width={width + 18}
                    color={PALETTE.coral}
                    style={{position: "absolute", left: -6, top: height + 12}}
                  />
                ),
              },
            ]}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 4: "Aku atau dirimu" (1 cohesive sentence + Twin Rings)
         ================================================================= */}
      <Anchor wx={STATIONS.s4AkuDirimu.x - 235} wy={STATIONS.s4AkuDirimu.y} camX={camX} camY={camY} zIndex={1}>
        <TwinRing frame={frame} startFrame={364} accent={PALETTE.sky} size={320} />
      </Anchor>
      <Anchor wx={STATIONS.s4AkuDirimu.x + 215} wy={STATIONS.s4AkuDirimu.y} camX={camX} camY={camY} zIndex={1}>
        <TwinRing frame={frame} startFrame={410} accent={PALETTE.coralSoft} size={340} />
      </Anchor>

      <Anchor wx={STATIONS.s4AkuDirimu.x} wy={STATIONS.s4AkuDirimu.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 28}}>
          <PhraseRow
            frame={frame}
            defaultSize={96}
            gap={30}
            words={[
              {text: "Aku", cue: 368, fontSize: 98, fontWeight: 800, color: PALETTE.white, bouncy: true},
              {text: "atau", cue: 394, fontSize: 64, fontWeight: 600, color: PALETTE.whiteSoft, italic: true},
              {text: "dirimu", cue: 414, fontSize: 98, fontWeight: 800, color: PALETTE.white, bouncy: true},
            ]}
          />
          <HandDrawnBiArrow
            frame={frame}
            startFrame={426}
            duration={16}
            color={PALETTE.coralSoft}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 5: "Entah karena / apa" (Twilight + Soaring Origami Bird)
         ================================================================= */}
      <Anchor wx={STATIONS.s5EntahApa.x} wy={STATIONS.s5EntahApa.y - 220} camX={camX} camY={camY} zIndex={1}>
        <OrigamiBird frame={frame} startFrame={468} />
      </Anchor>

      <Anchor wx={STATIONS.s5EntahApa.x} wy={STATIONS.s5EntahApa.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 16}}>
          <PhraseRow
            frame={frame}
            defaultSize={84}
            gap={24}
            words={[
              {text: "Entah", cue: 468, fontWeight: 700, color: PALETTE.whiteSoft},
              {text: "karena", cue: 492, fontWeight: 700, color: PALETTE.white},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={132}
            words={[
              {text: "apa", cue: 516, fontSize: 132, fontWeight: 800, color: "#ffffff", bouncy: true},
            ]}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 6: "Menanti-nanti / akhir cerita" (Hourglass + Dawn Portal)
         ================================================================= */}
      <Anchor wx={STATIONS.s6AkhirCerita.x} wy={STATIONS.s6AkhirCerita.y - 285} camX={camX} camY={camY} zIndex={1}>
        <FlippingHourglass frame={frame} startFrame={566} />
      </Anchor>

      <Anchor wx={STATIONS.s6AkhirCerita.x} wy={STATIONS.s6AkhirCerita.y} camX={camX} camY={camY} zIndex={1}>
        <DawnPortalCircle frame={frame} startFrame={696} />
      </Anchor>

      <Anchor wx={STATIONS.s6AkhirCerita.x} wy={STATIONS.s6AkhirCerita.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 22}}>
          <PhraseRow
            frame={frame}
            defaultSize={84}
            gap={4}
            words={[
              {
                text: "Menanti-",
                cue: 572,
                fontWeight: 700,
                color: frame > 722 ? PALETTE.inkSoft : PALETTE.whiteSoft,
              },
              {
                text: "nanti",
                cue: 606,
                fontWeight: 800,
                color: frame > 722 ? PALETTE.ink : PALETTE.coralSoft,
                bouncy: true,
              },
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={100}
            gap={26}
            words={[
              {
                text: "akhir",
                cue: 648,
                fontSize: 86,
                fontWeight: 700,
                color: frame > 722 ? PALETTE.inkSoft : PALETTE.whiteSoft,
              },
              {
                text: "cerita",
                cue: 678,
                fontSize: 110,
                fontWeight: 800,
                color: frame > 722 ? PALETTE.ink : PALETTE.white,
                bouncy: true,
                accent: ({width, height}) => (
                  <HandDrawnUnderline
                    frame={frame}
                    startFrame={694}
                    duration={16}
                    width={width + 16}
                    color={PALETTE.coral}
                    style={{position: "absolute", left: -6, top: height + 12}}
                  />
                ),
              },
            ]}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 7: "Cerita / asmara" (Warm Blush + Envelope + Heart Loop)
         ================================================================= */}
      <Anchor wx={STATIONS.s7CeritaAsmara.x} wy={STATIONS.s7CeritaAsmara.y - 235} camX={camX} camY={camY} zIndex={1}>
        <HandDrawnHeartLoop frame={frame} startFrame={786} duration={24} color={PALETTE.coral} />
      </Anchor>

      <Anchor wx={STATIONS.s7CeritaAsmara.x} wy={STATIONS.s7CeritaAsmara.y + 270} camX={camX} camY={camY} zIndex={1}>
        <LoveEnvelope frame={frame} startFrame={756} />
      </Anchor>

      <Anchor wx={STATIONS.s7CeritaAsmara.x} wy={STATIONS.s7CeritaAsmara.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 10}}>
          <PhraseRow
            frame={frame}
            defaultSize={84}
            words={[
              {text: "Cerita", cue: 750, fontWeight: 700, color: PALETTE.inkSoft},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={128}
            words={[
              {text: "asmara", cue: 780, fontSize: 128, fontWeight: 800, color: PALETTE.ink, bouncy: true},
            ]}
          />
        </div>
      </Anchor>

      {/* =================================================================
          STATION 8: "Asmara kita / berdua / (kita berdua)" (Twin Stars)
         ================================================================= */}
      <Anchor wx={STATIONS.s8KitaBerdua.x} wy={STATIONS.s8KitaBerdua.y + 345} camX={camX} camY={camY} zIndex={1}>
        <OrbitingTwinStars frame={frame} startFrame={870} />
      </Anchor>

      <Anchor wx={STATIONS.s8KitaBerdua.x} wy={STATIONS.s8KitaBerdua.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 18}}>
          <PhraseRow
            frame={frame}
            defaultSize={82}
            gap={24}
            words={[
              {text: "Asmara", cue: 858, fontWeight: 700, color: PALETTE.inkSoft},
              {text: "kita", cue: 884, fontWeight: 800, color: PALETTE.ink},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={118}
            words={[
              {
                text: "berdua",
                cue: 904,
                fontSize: 118,
                fontWeight: 800,
                color: PALETTE.ink,
                bouncy: true,
                accent: ({width, height}) => (
                  <HandDrawnCircle
                    frame={frame}
                    startFrame={918}
                    duration={18}
                    width={width + 88}
                    height={height + 76}
                    color={PALETTE.coral}
                    strokeWidth={7}
                    style={{position: "absolute", left: -44, top: -34}}
                  />
                ),
              },
            ]}
          />

          {/* Tightly paired vocal echo "(kita berdua)" */}
          {frame >= 938 && (
            <div
              style={{
                marginTop: 22,
                padding: "12px 32px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.62)",
                border: `2.5px solid ${PALETTE.coralSoft}`,
                opacity: prog(frame, 940, 954, EZ.amOut),
                transform: `translateY(${(1 - prog(frame, 940, 954, EZ.amOut)) * 18}px) scale(${0.97 + 0.03 * pulse})`,
                fontFamily: FONT_ITALIC,
                fontSize: 52,
                fontWeight: 600,
                color: PALETTE.ink,
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}
            >
              (kita berdua)
            </div>
          )}
        </div>
      </Anchor>

      {/* =================================================================
          STATION 9: "Yang seharusnya / berakhir / bahagia" (Morning Finale)
         ================================================================= */}
      <Anchor wx={STATIONS.s9Bahagia.x} wy={STATIONS.s9Bahagia.y + 125} camX={camX} camY={camY} zIndex={1}>
        <SunburstBloom frame={frame} startFrame={1086} />
      </Anchor>

      <Anchor wx={STATIONS.s9Bahagia.x} wy={STATIONS.s9Bahagia.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 16}}>
          <PhraseRow
            frame={frame}
            defaultSize={78}
            gap={22}
            words={[
              {text: "Yang", cue: 1014, fontWeight: 700, color: PALETTE.inkSoft},
              {text: "seharusnya", cue: 1036, fontWeight: 700, color: PALETTE.ink},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={92}
            words={[
              {text: "berakhir", cue: 1064, fontWeight: 800, color: PALETTE.ink},
            ]}
          />
          <PhraseRow
            frame={frame}
            defaultSize={132}
            words={[
              {
                text: "bahagia",
                cue: 1092,
                fontSize: 132,
                fontWeight: 800,
                color: PALETTE.ink,
                bouncy: true,
                accent: ({width, height}) => (
                  <>
                    <HandDrawnDoubleUnderline
                      frame={frame}
                      startFrame={1108}
                      duration={20}
                      width={width + 28}
                      color={PALETTE.coral}
                      style={{position: "absolute", left: -14, top: height + 12}}
                    />
                    <Sparkle4
                      size={32}
                      color={PALETTE.coral}
                      opacity={prog(frame, 1114, 1126, EZ.amOut) * (0.65 + 0.35 * pulse)}
                      rotation={14}
                      style={{position: "absolute", left: width + 24, top: -22}}
                    />
                    <Sparkle4
                      size={24}
                      color={PALETTE.amber}
                      opacity={prog(frame, 1118, 1130, EZ.amOut) * (0.6 + 0.4 * (1 - pulse))}
                      rotation={-12}
                      style={{position: "absolute", left: -52, top: 18}}
                    />
                  </>
                ),
              },
            ]}
          />
        </div>
      </Anchor>
    </div>
  );
};
