import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {C, SCENES} from "../theme";
import {Chip, Subtitle, Tag, Title} from "../components/ui";

/** Scene 4 (570-779): jangkauan jadi 2x -> lingkaran r = 8 dengan gelombang. */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const g = SCENES.s4.start + frame;
  const fade = interpolate(
    frame,
    [SCENES.s4.duration - 12, SCENES.s4.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const radiusOpacity = interpolate(g, [700, 736], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={2} label="LANGKAH 3" fg={C.violet} bg={C.violetSoft} />

      <Title frame={frame} delay={8} size={58}>
        Jangkauan jadi 2× lipat
      </Title>

      <Subtitle frame={frame} delay={16} top={286} size={38}>
        Jari-jari dikali dua, pusatnya tetap di P(4, −3).
      </Subtitle>

      <Tag
        frame={g}
        point={[4, -11]}
        dy={78}
        opacity={radiusOpacity}
        color={C.violet}
        border={C.violet}
        size={36}
        mono
      >
        r baru = 2 × 4 = 8
      </Tag>
    </div>
  );
};
