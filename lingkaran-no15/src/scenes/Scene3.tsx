import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {C, MATH, SCENES} from "../theme";
import {Chip, Subtitle, Tag, Title} from "../components/ui";

/** Scene 3 (360-569): lingkaran lama r = 4 mekar dan menyentuh sumbu-Y. */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const g = SCENES.s3.start + frame;
  const fade = interpolate(
    frame,
    [SCENES.s3.duration - 12, SCENES.s3.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const radiusOpacity = interpolate(g, [468, 505], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tangentOpacity = interpolate(g, [478, 516], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={2} label="LANGKAH 2" fg={C.blue} bg={C.blueSoft} />

      <Title frame={frame} delay={8} size={58}>
        Lingkaran semula
      </Title>

      <Subtitle frame={frame} delay={16} top={286} size={38}>
        Lingkaran pusat P(4, −3) yang menyinggung sumbu-Y.
      </Subtitle>

      <Tag
        frame={g}
        point={[2, MATH.center.y]}
        dy={86}
        opacity={radiusOpacity}
        color={C.amber}
        border={C.amber}
        size={34}
        mono
      >
        r = |4| = 4
      </Tag>

      <Tag
        frame={g}
        point={[MATH.tangent.x, MATH.tangent.y]}
        dx={-124}
        dy={-4}
        opacity={tangentOpacity}
        color={C.amber}
        border={C.amber}
        size={32}
        mono
      >
        (0, −3)
      </Tag>
    </div>
  );
};
