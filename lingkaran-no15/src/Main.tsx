import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {SCENES, VIDEO} from "./theme";
import {FONT_SANS} from "./fonts";
import {Backdrop} from "./components/Backdrop";
import {Stage} from "./three/Stage";
import {CAMERA} from "./three/stage";
import {Scene1} from "./scenes/Scene1";
import {Scene2} from "./scenes/Scene2";
import {Scene3} from "./scenes/Scene3";
import {Scene4} from "./scenes/Scene4";
import {Scene5} from "./scenes/Scene5";
import {Scene6} from "./scenes/Scene6";

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: "#FFFFFF", fontFamily: FONT_SANS}}>
      <Backdrop />

      <ThreeCanvas
        width={VIDEO.width}
        height={VIDEO.height}
        camera={{
          position: CAMERA.position,
          fov: CAMERA.fov,
          near: CAMERA.near,
          far: CAMERA.far,
        }}
        style={{position: "absolute", left: 0, top: 0}}
      >
        <Stage />
      </ThreeCanvas>

      <AbsoluteFill>
        <Sequence
          from={SCENES.s1.start}
          durationInFrames={SCENES.s1.duration}
          name="S1-hook"
        >
          <Scene1 />
        </Sequence>
        <Sequence
          from={SCENES.s2.start}
          durationInFrames={SCENES.s2.duration}
          name="S2-bidang"
        >
          <Scene2 />
        </Sequence>
        <Sequence
          from={SCENES.s3.start}
          durationInFrames={SCENES.s3.duration}
          name="S3-lingkaran-lama"
        >
          <Scene3 />
        </Sequence>
        <Sequence
          from={SCENES.s4.start}
          durationInFrames={SCENES.s4.duration}
          name="S4-lingkaran-baru"
        >
          <Scene4 />
        </Sequence>
        <Sequence
          from={SCENES.s5.start}
          durationInFrames={SCENES.s5.duration}
          name="S5-persamaan"
        >
          <Scene5 />
        </Sequence>
        <Sequence
          from={SCENES.s6.start}
          durationInFrames={SCENES.s6.duration}
          name="S6-jawaban"
        >
          <Scene6 />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
