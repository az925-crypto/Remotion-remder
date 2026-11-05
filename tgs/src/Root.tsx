import React from "react";
import {Composition, Series, Audio, staticFile} from "remotion";
import {CANVAS, DURATIONS} from "./theme";

import {Scene0Intro} from "./scenes/Scene0Intro";
import {Scene1Hook} from "./scenes/Scene1Hook";
import {Scene2Hubungan} from "./scenes/Scene2Hubungan";
import {Scene3Sintaks} from "./scenes/Scene3Sintaks";
import {Scene4Library} from "./scenes/Scene4Library";
import {Scene5Data} from "./scenes/Scene5Data";
import {Scene6Performance} from "./scenes/Scene6Performance";
import {Scene7Kesimpulan} from "./scenes/Scene7Kesimpulan";
import {Scene8Outro} from "./scenes/Scene8Outro";

export const MainVideo: React.FC = () => {
  return (
    <>
      {/* Audio Voice-Over Utama Mengalir Sepanjang Video */}
      <Audio src={staticFile("voice.mp3")} />

      {/* Rangkaian Scene Terstruktur */}
      <Series>
        {/* SCENE 0: MANDATORY INTRO AZZAM ALFARISY 12P1B (0:00 - 0:06) */}
        <Series.Sequence durationInFrames={DURATIONS.scene0Intro}>
          <Scene0Intro />
        </Series.Sequence>

        {/* SCENE 1: THE HOOK (0:06 - 0:20) */}
        <Series.Sequence durationInFrames={DURATIONS.scene1Hook}>
          <Scene1Hook />
        </Series.Sequence>

        {/* SCENE 2: HUBUNGAN PYTHON & AI (0:20 - 0:42) */}
        <Series.Sequence durationInFrames={DURATIONS.scene2Hubungan}>
          <Scene2Hubungan />
        </Series.Sequence>

        {/* SCENE 3: ALASAN 1 - SINTAKS MUDAH DIBACA (0:42 - 1:07) */}
        <Series.Sequence durationInFrames={DURATIONS.scene3Sintaks}>
          <Scene3Sintaks />
        </Series.Sequence>

        {/* SCENE 4: ALASAN 2 - EKOSISTEM LIBRARY (1:07 - 1:35) */}
        <Series.Sequence durationInFrames={DURATIONS.scene4Library}>
          <Scene4Library />
        </Series.Sequence>

        {/* SCENE 5: ALASAN 3 - EKSPERIMEN DATA (1:35 - 2:00) */}
        <Series.Sequence durationInFrames={DURATIONS.scene5Data}>
          <Scene5Data />
        </Series.Sequence>

        {/* SCENE 6: FAKTA TEKNIS - ARSITEKTUR & KECEPATAN (2:00 - 2:25) */}
        <Series.Sequence durationInFrames={DURATIONS.scene6Perf}>
          <Scene6Performance />
        </Series.Sequence>

        {/* SCENE 7: KESIMPULAN (2:25 - 2:45) */}
        <Series.Sequence durationInFrames={DURATIONS.scene7Summary}>
          <Scene7Kesimpulan />
        </Series.Sequence>

        {/* SCENE 8: OUTRO & TECHLEARN (2:45 - 2:55) */}
        <Series.Sequence durationInFrames={DURATIONS.scene8Outro}>
          <Scene8Outro />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={CANVAS.totalFrames}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};
