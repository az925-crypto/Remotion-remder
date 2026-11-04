import React from "react";
import {Composition, Series, Audio, staticFile} from "remotion";
import {CANVAS} from "./theme";

import {Scene1Hook} from "./scenes/Scene1Hook";
import {Scene2Catchphrase} from "./scenes/Scene2Catchphrase";
import {Scene3Idea} from "./scenes/Scene3Idea";
import {Scene4Design} from "./scenes/Scene4Design";
import {Scene5Development} from "./scenes/Scene5Development";
import {Scene6Debugging} from "./scenes/Scene6Debugging";
import {Scene7Testing} from "./scenes/Scene7Testing";
import {Scene8Result} from "./scenes/Scene8Result";
import {Scene9Closing} from "./scenes/Scene9Closing";

export const MainVideo: React.FC = () => {
  return (
    <>
      {/* Audio Voice-Over Utama Mengalir Sepanjang Video */}
      <Audio src={staticFile("voice.mp3")} />

      {/* Rangkaian Scene Terstruktur */}
      <Series>
        {/* SCENE 1: THE HOOK (0 - 17.5s) */}
        <Series.Sequence durationInFrames={525}>
          <Scene1Hook />
        </Series.Sequence>

        {/* SCENE 2: CATCHPHRASE PIVOT (17.5 - 21.0s) */}
        <Series.Sequence durationInFrames={105}>
          <Scene2Catchphrase />
        </Series.Sequence>

        {/* SCENE 3: TAHAP 1 - THE IDEA & PROBLEM (21.0 - 36.0s) */}
        <Series.Sequence durationInFrames={450}>
          <Scene3Idea />
        </Series.Sequence>

        {/* SCENE 4: TAHAP 2 - DESIGNING UI/UX (36.0 - 50.5s) */}
        <Series.Sequence durationInFrames={435}>
          <Scene4Design />
        </Series.Sequence>

        {/* SCENE 5: TAHAP 3 - THE DEVELOPMENT / CODING (50.5 - 65.0s) */}
        <Series.Sequence durationInFrames={435}>
          <Scene5Development />
        </Series.Sequence>

        {/* SCENE 6: TAHAP 4 - DEBUGGING & RESOLUSI ERROR (65.0 - 82.0s) */}
        <Series.Sequence durationInFrames={510}>
          <Scene6Debugging />
        </Series.Sequence>

        {/* SCENE 7: TAHAP 5 - TESTING & VALIDASI (82.0 - 93.5s) */}
        <Series.Sequence durationInFrames={345}>
          <Scene7Testing />
        </Series.Sequence>

        {/* SCENE 8: THE FINAL RESULT - KASIRSAKU HERO (93.5 - 102.5s) */}
        <Series.Sequence durationInFrames={270}>
          <Scene8Result />
        </Series.Sequence>

        {/* SCENE 9: CLOSING & KESIMPULAN INFORMATIKA (102.5 - 117.0s) */}
        <Series.Sequence durationInFrames={435}>
          <Scene9Closing />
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
