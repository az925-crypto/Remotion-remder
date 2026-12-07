import React from "react";
import {Composition} from "remotion";
import {MainVideo} from "./MainVideo";
import {CANVAS} from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      durationInFrames={CANVAS.totalFrames}
      fps={CANVAS.fps}
      width={CANVAS.width}
      height={CANVAS.height}
    />
  );
};
