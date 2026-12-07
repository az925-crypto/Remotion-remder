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
import {KineticWord} from "../components/KineticWord";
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
import {EZ, prog} from "../mograph_kit";
import {beatWave, PALETTE} from "../theme";
import {STATIONS} from "./cameraRig";

interface Props {
  frame: number;
  camX: number;
  camY: number;
}

/** Helper wrapper pinned cleanly to a 2D World coordinate (wx, wy) with camera proximity culling */
const Anchor: React.FC<{
  wx: number;
  wy: number;
  camX: number;
  camY: number;
  zIndex?: number;
  children: React.ReactNode;
}> = ({wx, wy, camX, camY, zIndex = 2, children}) => {
  if (Math.hypot(wx - camX, wy - camY) > 2300) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: wx,
        top: wy,
        transform: "translate(-50%, -50%)",
        display: "flex",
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
          ZONE 1: "Dan ku tersenyum entah untuk siapa?" (Morning Cream)
         ================================================================= */}
      <Anchor wx={STATIONS.tersenyum.x - 160} wy={STATIONS.tersenyum.y - 110} camX={camX} camY={camY} zIndex={1}>
        <SunriseArc frame={frame} startFrame={6} />
      </Anchor>

      <Anchor wx={STATIONS.danKu.x} wy={STATIONS.danKu.y} camX={camX} camY={camY}>
        <div style={{display: "flex", alignItems: "baseline", gap: 26}}>
          <KineticWord
            text="Dan"
            frame={frame}
            startFrame={4}
            fontSize={86}
            fontWeight={700}
            color={PALETTE.ink}
          />
          <KineticWord
            text="ku"
            frame={frame}
            startFrame={18}
            fontSize={86}
            fontWeight={700}
            color={PALETTE.inkSoft}
          />
        </div>
      </Anchor>

      <Anchor wx={STATIONS.tersenyum.x} wy={STATIONS.tersenyum.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="tersenyum"
            frame={frame}
            startFrame={34}
            fontSize={106}
            fontWeight={800}
            color={PALETTE.ink}
            bouncy
          />
          <HandDrawnCircle
            frame={frame}
            startFrame={46}
            duration={18}
            width={620}
            height={196}
            color={PALETTE.coral}
            strokeWidth={7.5}
            style={{position: "absolute", left: -46, top: -36}}
          />
          <HandDrawnSmile
            frame={frame}
            startFrame={58}
            duration={16}
            color={PALETTE.coral}
            style={{position: "absolute", left: 190, top: 136}}
          />
          <Sparkle4
            size={28}
            color={PALETTE.coral}
            opacity={prog(frame, 54, 66) * (0.7 + 0.3 * pulse)}
            rotation={14}
            style={{position: "absolute", right: -48, top: -34}}
          />
        </div>
      </Anchor>

      <Anchor wx={STATIONS.entah1.x} wy={STATIONS.entah1.y} camX={camX} camY={camY}>
        <KineticWord
          text="entah"
          frame={frame}
          startFrame={92}
          fontSize={94}
          fontWeight={700}
          color={PALETTE.inkSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.untuk.x} wy={STATIONS.untuk.y} camX={camX} camY={camY}>
        <KineticWord
          text="untuk"
          frame={frame}
          startFrame={120}
          fontSize={96}
          fontWeight={700}
          color={PALETTE.ink}
        />
      </Anchor>

      <Anchor wx={STATIONS.siapa1.x} wy={STATIONS.siapa1.y - 195} camX={camX} camY={camY} zIndex={1}>
        <UncertainCompass frame={frame} startFrame={146} />
      </Anchor>

      <Anchor wx={STATIONS.siapa1.x} wy={STATIONS.siapa1.y} camX={camX} camY={camY}>
        <div style={{display: "inline-flex", alignItems: "center"}}>
          <KineticWord
            text="siapa"
            frame={frame}
            startFrame={148}
            fontSize={132}
            fontWeight={800}
            color={PALETTE.ink}
            bouncy
          />
          <HandDrawnQuestionMark
            frame={frame}
            startFrame={160}
            duration={16}
            color={PALETTE.coral}
            style={{
              marginLeft: 18,
              transform: `rotate(${Math.sin(frame * 0.14) * 6}deg)`,
            }}
          />
        </div>
      </Anchor>

      {/* =================================================================
          ZONE 2: "Menebak-nebak siapa dalangnya" (Dusk Indigo)
         ================================================================= */}
      <Anchor wx={STATIONS.menebak.x + 250} wy={STATIONS.menebak.y - 190} camX={camX} camY={camY} zIndex={1}>
        <FallingDominoes frame={frame} startFrame={220} />
      </Anchor>

      <Anchor wx={STATIONS.menebak.x} wy={STATIONS.menebak.y} camX={camX} camY={camY}>
        <KineticWord
          text="Menebak-"
          frame={frame}
          startFrame={216}
          fontSize={100}
          fontWeight={800}
          color={PALETTE.whiteSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.nebak.x} wy={STATIONS.nebak.y} camX={camX} camY={camY}>
        <KineticWord
          text="nebak"
          frame={frame}
          startFrame={244}
          fontSize={108}
          fontWeight={800}
          color={PALETTE.white}
          bouncy
        />
      </Anchor>

      <Anchor wx={STATIONS.siapa2.x} wy={STATIONS.siapa2.y} camX={camX} camY={camY}>
        <KineticWord
          text="siapa"
          frame={frame}
          startFrame={276}
          fontSize={88}
          fontWeight={700}
          color={PALETTE.coralSoft}
          italic
        />
      </Anchor>

      <Anchor wx={STATIONS.dalangnya.x} wy={STATIONS.dalangnya.y - 165} camX={camX} camY={camY} zIndex={1}>
        <ChessMystery frame={frame} startFrame={300} />
      </Anchor>

      <Anchor wx={STATIONS.dalangnya.x} wy={STATIONS.dalangnya.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="dalangnya"
            frame={frame}
            startFrame={304}
            fontSize={124}
            fontWeight={800}
            color={PALETTE.white}
            bouncy
          />
          <HandDrawnUnderline
            frame={frame}
            startFrame={322}
            duration={16}
            width={560}
            color={PALETTE.coral}
            style={{position: "absolute", left: 10, top: 136}}
          />
        </div>
      </Anchor>

      {/* =================================================================
          ZONE 3: "Aku atau dirimu" (Twin Luminous Rings in Dusk Indigo)
         ================================================================= */}
      <Anchor wx={STATIONS.aku.x} wy={STATIONS.aku.y} camX={camX} camY={camY} zIndex={1}>
        <TwinRing frame={frame} startFrame={360} accent={PALETTE.sky} size={370} />
      </Anchor>
      <Anchor wx={STATIONS.aku.x} wy={STATIONS.aku.y} camX={camX} camY={camY}>
        <KineticWord
          text="Aku"
          frame={frame}
          startFrame={364}
          fontSize={126}
          fontWeight={800}
          color={PALETTE.white}
          bouncy
        />
      </Anchor>

      <Anchor wx={STATIONS.atau.x} wy={STATIONS.atau.y} camX={camX} camY={camY}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 18}}>
          <KineticWord
            text="atau"
            frame={frame}
            startFrame={390}
            fontSize={76}
            fontWeight={600}
            color={PALETTE.whiteSoft}
            italic
          />
          <HandDrawnBiArrow
            frame={frame}
            startFrame={404}
            duration={18}
            color={PALETTE.coralSoft}
          />
        </div>
      </Anchor>

      <Anchor wx={STATIONS.dirimu.x} wy={STATIONS.dirimu.y} camX={camX} camY={camY} zIndex={1}>
        <TwinRing frame={frame} startFrame={410} accent={PALETTE.coralSoft} size={390} />
      </Anchor>
      <Anchor wx={STATIONS.dirimu.x} wy={STATIONS.dirimu.y} camX={camX} camY={camY}>
        <KineticWord
          text="dirimu"
          frame={frame}
          startFrame={414}
          fontSize={122}
          fontWeight={800}
          color={PALETTE.white}
          bouncy
        />
      </Anchor>

      {/* =================================================================
          ZONE 4: "Entah karena apa" (Twilight Periwinkle + Origami Bird)
         ================================================================= */}
      <Anchor wx={STATIONS.entah2.x} wy={STATIONS.entah2.y} camX={camX} camY={camY}>
        <KineticWord
          text="Entah"
          frame={frame}
          startFrame={464}
          fontSize={96}
          fontWeight={700}
          color={PALETTE.whiteSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.karena.x} wy={STATIONS.karena.y} camX={camX} camY={camY}>
        <KineticWord
          text="karena"
          frame={frame}
          startFrame={490}
          fontSize={98}
          fontWeight={700}
          color={PALETTE.white}
        />
      </Anchor>

      <Anchor wx={STATIONS.apa.x + 20} wy={STATIONS.apa.y - 175} camX={camX} camY={camY} zIndex={1}>
        <OrigamiBird frame={frame} startFrame={486} />
      </Anchor>

      <Anchor wx={STATIONS.apa.x} wy={STATIONS.apa.y} camX={camX} camY={camY}>
        <KineticWord
          text="apa"
          frame={frame}
          startFrame={516}
          fontSize={138}
          fontWeight={800}
          color="#ffffff"
          bouncy
        />
      </Anchor>

      {/* =================================================================
          ZONE 5: "Menanti-nanti akhir cerita" (Slate Midnight + Hourglass + Dawn Portal)
         ================================================================= */}
      <Anchor wx={STATIONS.menanti.x} wy={STATIONS.menanti.y - 220} camX={camX} camY={camY} zIndex={1}>
        <FlippingHourglass frame={frame} startFrame={566} />
      </Anchor>

      <Anchor wx={STATIONS.menanti.x} wy={STATIONS.menanti.y} camX={camX} camY={camY}>
        <KineticWord
          text="Menanti-"
          frame={frame}
          startFrame={568}
          fontSize={100}
          fontWeight={800}
          color={PALETTE.white}
        />
      </Anchor>

      <Anchor wx={STATIONS.nanti.x} wy={STATIONS.nanti.y} camX={camX} camY={camY}>
        <KineticWord
          text="nanti"
          frame={frame}
          startFrame={602}
          fontSize={106}
          fontWeight={800}
          color={PALETTE.coralSoft}
          bouncy
        />
      </Anchor>

      <Anchor wx={STATIONS.akhir.x} wy={STATIONS.akhir.y} camX={camX} camY={camY}>
        <KineticWord
          text="akhir"
          frame={frame}
          startFrame={644}
          fontSize={96}
          fontWeight={700}
          color={PALETTE.whiteSoft}
        />
      </Anchor>

      {/* Expanding warm blush sunrise portal bridging smoothly into Zone 6 */}
      <Anchor wx={STATIONS.cerita1.x} wy={STATIONS.cerita1.y} camX={camX} camY={camY} zIndex={1}>
        <DawnPortalCircle frame={frame} startFrame={698} />
      </Anchor>

      <Anchor wx={STATIONS.cerita1.x} wy={STATIONS.cerita1.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="cerita"
            frame={frame}
            startFrame={676}
            fontSize={128}
            fontWeight={800}
            color={frame > 722 ? PALETTE.ink : PALETTE.white}
            bouncy
          />
          <HandDrawnUnderline
            frame={frame}
            startFrame={692}
            duration={16}
            width={365}
            color={PALETTE.coral}
            style={{position: "absolute", left: 6, top: 138}}
          />
        </div>
      </Anchor>

      {/* =================================================================
          ZONE 6: "Cerita asmara" (Warm Blush Dawn + Unfolding Love Envelope)
         ================================================================= */}
      <Anchor wx={STATIONS.cerita2.x} wy={STATIONS.cerita2.y} camX={camX} camY={camY}>
        <KineticWord
          text="Cerita"
          frame={frame}
          startFrame={746}
          fontSize={96}
          fontWeight={700}
          color={PALETTE.inkSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.asmara1.x} wy={STATIONS.asmara1.y + 235} camX={camX} camY={camY} zIndex={1}>
        <LoveEnvelope frame={frame} startFrame={768} />
      </Anchor>

      <Anchor wx={STATIONS.asmara1.x} wy={STATIONS.asmara1.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="asmara"
            frame={frame}
            startFrame={778}
            fontSize={132}
            fontWeight={800}
            color={PALETTE.ink}
            bouncy
          />
          <HandDrawnHeartLoop
            frame={frame}
            startFrame={790}
            duration={24}
            color={PALETTE.coral}
            style={{position: "absolute", left: 120, top: -175}}
          />
        </div>
      </Anchor>

      {/* =================================================================
          ZONE 7: "Asmara kita berdua (kita berdua)" (Orbiting Twin Stars)
         ================================================================= */}
      <Anchor wx={STATIONS.asmara2.x} wy={STATIONS.asmara2.y} camX={camX} camY={camY}>
        <KineticWord
          text="Asmara"
          frame={frame}
          startFrame={852}
          fontSize={88}
          fontWeight={700}
          color={PALETTE.inkSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.kita.x} wy={STATIONS.kita.y} camX={camX} camY={camY}>
        <KineticWord
          text="kita"
          frame={frame}
          startFrame={880}
          fontSize={100}
          fontWeight={800}
          color={PALETTE.ink}
        />
      </Anchor>

      <Anchor wx={STATIONS.berdua.x} wy={STATIONS.berdua.y + 215} camX={camX} camY={camY} zIndex={1}>
        <OrbitingTwinStars frame={frame} startFrame={890} />
      </Anchor>

      <Anchor wx={STATIONS.berdua.x} wy={STATIONS.berdua.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="berdua"
            frame={frame}
            startFrame={902}
            fontSize={126}
            fontWeight={800}
            color={PALETTE.ink}
            bouncy
          />
          <HandDrawnCircle
            frame={frame}
            startFrame={914}
            duration={18}
            width={500}
            height={186}
            color={PALETTE.coral}
            style={{position: "absolute", left: -42, top: -26}}
          />
        </div>
      </Anchor>

      <Anchor wx={STATIONS.echoBerdua.x} wy={STATIONS.echoBerdua.y} camX={camX} camY={camY}>
        {frame >= 936 && (
          <div
            style={{
              padding: "16px 34px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.62)",
              border: `2.5px solid ${PALETTE.coralSoft}`,
              opacity: prog(frame, 938, 952, EZ.amOut),
              transform: `scale(${(0.9 + 0.1 * prog(frame, 938, 952, EZ.amOut)) * (0.98 + 0.03 * pulse)})`,
            }}
          >
            <KineticWord
              text="(kita berdua)"
              frame={frame}
              startFrame={940}
              fontSize={60}
              fontWeight={600}
              color={PALETTE.ink}
              italic
              risePx={18}
            />
          </div>
        )}
      </Anchor>

      {/* =================================================================
          ZONE 8: "Yang seharusnya berakhir bahagia" (Radiant Morning Sunburst)
         ================================================================= */}
      <Anchor wx={STATIONS.yang.x} wy={STATIONS.yang.y} camX={camX} camY={camY}>
        <KineticWord
          text="Yang"
          frame={frame}
          startFrame={1012}
          fontSize={88}
          fontWeight={700}
          color={PALETTE.inkSoft}
        />
      </Anchor>

      <Anchor wx={STATIONS.seharusnya.x} wy={STATIONS.seharusnya.y} camX={camX} camY={camY}>
        <KineticWord
          text="seharusnya"
          frame={frame}
          startFrame={1034}
          fontSize={100}
          fontWeight={700}
          color={PALETTE.ink}
        />
      </Anchor>

      <Anchor wx={STATIONS.berakhir.x} wy={STATIONS.berakhir.y} camX={camX} camY={camY}>
        <KineticWord
          text="berakhir"
          frame={frame}
          startFrame={1062}
          fontSize={106}
          fontWeight={800}
          color={PALETTE.ink}
        />
      </Anchor>

      <Anchor wx={STATIONS.bahagia.x} wy={STATIONS.bahagia.y} camX={camX} camY={camY} zIndex={1}>
        <SunburstBloom frame={frame} startFrame={1088} />
      </Anchor>

      <Anchor wx={STATIONS.bahagia.x} wy={STATIONS.bahagia.y} camX={camX} camY={camY}>
        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="bahagia"
            frame={frame}
            startFrame={1092}
            fontSize={140}
            fontWeight={800}
            color={PALETTE.ink}
            bouncy
          />
          <HandDrawnDoubleUnderline
            frame={frame}
            startFrame={1108}
            duration={20}
            width={560}
            color={PALETTE.coral}
            style={{position: "absolute", left: -12, top: 150}}
          />
          <Sparkle4
            size={32}
            color={PALETTE.coral}
            opacity={prog(frame, 1114, 1126, EZ.amOut) * (0.65 + 0.35 * pulse)}
            rotation={14}
            style={{position: "absolute", right: -64, top: -24}}
          />
          <Sparkle4
            size={24}
            color={PALETTE.amber}
            opacity={prog(frame, 1118, 1130, EZ.amOut) * (0.6 + 0.4 * (1 - pulse))}
            rotation={-12}
            style={{position: "absolute", left: -54, top: 20}}
          />
        </div>
      </Anchor>
    </div>
  );
};
