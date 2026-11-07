import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
} from "remotion";
import {CANVAS} from "./theme";
import {
  VO_SCENES,
  TOTAL_VO_FRAMES,
  PREVIEW_SCENES,
  TOTAL_PREVIEW_FRAMES,
} from "./timeline";
import {Background} from "./components/Background";
import {
  SceneWrapper,
  CatchphraseWrapper,
} from "./components/SceneWrapper";
import {Scene01} from "./scenes/Scene01";
import {Scene02} from "./scenes/Scene02";
import {Catchphrase} from "./catchphrase/Catchphrase";
import {Scene03} from "./scenes/Scene03";
import {Scene04} from "./scenes/Scene04";
import {Scene05} from "./scenes/Scene05";

export const MainVideo: React.FC = () => {
  const s01 = VO_SCENES[0];
  const s02 = VO_SCENES[1];
  const cp = VO_SCENES[2];
  const s03 = VO_SCENES[3];
  const s04 = VO_SCENES[4];
  const s05 = VO_SCENES[5];

  const audioFile = staticFile("audio/vo/id/full.mp3");

  return (
    <AbsoluteFill style={{backgroundColor: "#070B24", overflow: "hidden"}}>
      {/* Static background grid & vignette behind all scenes */}
      <svg
        viewBox="0 0 576 1024"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 576,
          height: 1024,
          display: "block",
        }}
      >
        <Background />
      </svg>

      {/* ===================== SCENE 01 ===================== */}
      <Sequence from={s01.startFrame} durationInFrames={s01.durationInFrames}>
        {/* VO sentence cut: starts at lt=0.3s (frame 9) */}
        <Sequence from={9} durationInFrames={Math.round(2.16 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(0.0 * 30)}
            endAt={Math.round(2.16 * 30)}
          />
        </Sequence>
        <SceneWrapper
          isFirst={true}
          isLast={false}
          durationInSeconds={s01.durationInSeconds}
        >
          {(lt) => <Scene01 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      {/* ===================== SCENE 02 ===================== */}
      <Sequence from={s02.startFrame} durationInFrames={s02.durationInFrames}>
        {/* VO sentence cut: starts at lt=0.3s (frame 9) */}
        <Sequence from={9} durationInFrames={Math.round(3.04 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(2.50 * 30)}
            endAt={Math.round(5.54 * 30)}
          />
        </Sequence>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s02.durationInSeconds}
        >
          {(lt) => <Scene02 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      {/* ===================== CATCHPHRASE BLOCK ===================== */}
      <Sequence from={cp.startFrame} durationInFrames={cp.durationInFrames}>
        {/* cp1 audio cut: starts at 0.70s (frame 21) */}
        <Sequence from={21} durationInFrames={Math.round(0.80 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(5.94 * 30)}
            endAt={Math.round(6.74 * 30)}
          />
        </Sequence>
        {/* cp2 audio cut: starts at 2.62s (frame 79) */}
        <Sequence from={79} durationInFrames={Math.round(0.66 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(7.68 * 30)}
            endAt={Math.round(8.34 * 30)}
          />
        </Sequence>
        <CatchphraseWrapper durationInSeconds={4.0}>
          <Catchphrase />
        </CatchphraseWrapper>
      </Sequence>

      {/* ===================== SCENE 03 ===================== */}
      <Sequence from={s03.startFrame} durationInFrames={s03.durationInFrames}>
        {/* VO sentence cut: starts at lt=0.3s (frame 9) */}
        <Sequence from={9} durationInFrames={Math.round(4.46 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(8.72 * 30)}
            endAt={Math.round(13.18 * 30)}
          />
        </Sequence>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s03.durationInSeconds}
        >
          {(lt) => <Scene03 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      {/* ===================== SCENE 04 ===================== */}
      <Sequence from={s04.startFrame} durationInFrames={s04.durationInFrames}>
        {/* VO sentence cut: starts at lt=0.3s (frame 9) */}
        <Sequence from={9} durationInFrames={Math.round(5.70 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(14.04 * 30)}
            endAt={Math.round(19.74 * 30)}
          />
        </Sequence>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s04.durationInSeconds}
        >
          {(lt) => <Scene04 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      {/* ===================== SCENE 05 ===================== */}
      <Sequence from={s05.startFrame} durationInFrames={s05.durationInFrames}>
        {/* VO sentence cut: starts at lt=0.3s (frame 9) */}
        <Sequence from={9} durationInFrames={Math.round(4.38 * 30)}>
          <Audio
            src={audioFile}
            startFrom={Math.round(20.80 * 30)}
            endAt={Math.round(25.18 * 30)}
          />
        </Sequence>
        <SceneWrapper
          isFirst={false}
          isLast={true}
          durationInSeconds={s05.durationInSeconds}
        >
          {(lt) => <Scene05 lt={lt} />}
        </SceneWrapper>
      </Sequence>
    </AbsoluteFill>
  );
};

export const PreviewVideo: React.FC = () => {
  const s01 = PREVIEW_SCENES[0];
  const s02 = PREVIEW_SCENES[1];
  const cp = PREVIEW_SCENES[2];
  const s03 = PREVIEW_SCENES[3];
  const s04 = PREVIEW_SCENES[4];
  const s05 = PREVIEW_SCENES[5];

  return (
    <AbsoluteFill style={{backgroundColor: "#070B24", overflow: "hidden"}}>
      <svg
        viewBox="0 0 576 1024"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 576,
          height: 1024,
          display: "block",
        }}
      >
        <Background />
      </svg>

      <Sequence from={s01.startFrame} durationInFrames={s01.durationInFrames}>
        <SceneWrapper
          isFirst={true}
          isLast={false}
          durationInSeconds={s01.durationInSeconds}
        >
          {(lt) => <Scene01 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      <Sequence from={s02.startFrame} durationInFrames={s02.durationInFrames}>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s02.durationInSeconds}
        >
          {(lt) => <Scene02 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      <Sequence from={cp.startFrame} durationInFrames={cp.durationInFrames}>
        <CatchphraseWrapper durationInSeconds={4.0}>
          <Catchphrase />
        </CatchphraseWrapper>
      </Sequence>

      <Sequence from={s03.startFrame} durationInFrames={s03.durationInFrames}>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s03.durationInSeconds}
        >
          {(lt) => <Scene03 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      <Sequence from={s04.startFrame} durationInFrames={s04.durationInFrames}>
        <SceneWrapper
          isFirst={false}
          isLast={false}
          durationInSeconds={s04.durationInSeconds}
        >
          {(lt) => <Scene04 lt={lt} />}
        </SceneWrapper>
      </Sequence>

      <Sequence from={s05.startFrame} durationInFrames={s05.durationInFrames}>
        <SceneWrapper
          isFirst={false}
          isLast={true}
          durationInSeconds={s05.durationInSeconds}
        >
          {(lt) => <Scene05 lt={lt} />}
        </SceneWrapper>
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 1) Main Video — With ElevenLabs VO Audio Sync */}
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={TOTAL_VO_FRAMES}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />

      {/* 2) Preview Composition — 18.9s (567 frames) exact match to preview.html */}
      <Composition
        id="Preview"
        component={PreviewVideo}
        durationInFrames={TOTAL_PREVIEW_FRAMES}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />

      {/* 3) Locked Catchphrase Composition — 120 frames (frame 22, 61, 95 acuan CI) */}
      <Composition
        id="Catchphrase"
        component={Catchphrase}
        durationInFrames={120}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};
