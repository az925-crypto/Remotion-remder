import React from "react";
import {Composition} from "remotion";
import {VIDEO} from "./theme";
import {Main} from "./Main";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LingkaranNo15"
        component={Main}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
