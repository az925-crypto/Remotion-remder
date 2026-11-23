import React from "react";
import { Composition } from "remotion";
import { UnreelCinematicPromo, TOTAL_FRAMES } from "./UnreelCinematicPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={UnreelCinematicPromo}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnreelCinematicPromo"
        component={UnreelCinematicPromo}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
