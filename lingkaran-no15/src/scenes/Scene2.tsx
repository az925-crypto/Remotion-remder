import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {C, MATH, SCENES} from "../theme";
import {Chip, Subtitle, Tag, Title} from "../components/ui";

/** Scene 2 (150-359): bidang koordinat 3D + titik P + garis bantu. */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const g = SCENES.s2.start + frame;
  const fade = interpolate(
    frame,
    [SCENES.s2.duration - 12, SCENES.s2.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const pOpacity = interpolate(g, [168, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const helperOpacity = interpolate(g, [192, 228], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={2} label="LANGKAH 1" fg={C.teal} bg={C.tealSoft} />

      <Title frame={frame} delay={8} size={58}>
        Menyinggung sumbu-Y
      </Title>

      <Subtitle frame={frame} delay={16} top={286} size={38}>
        Sumbu-Y berada di x = 0, jadi jari-jari = jarak pusat P ke sumbu-Y.
      </Subtitle>

      <Tag
        frame={g}
        point={[MATH.center.x, -1.4]}
        dx={-104}
        dy={-10}
        opacity={helperOpacity}
        color={C.amber}
        border={C.amber}
        bg={C.white}
        size={32}
        mono
      >
        x = 4
      </Tag>

      <Tag
        frame={g}
        point={[MATH.center.x, MATH.center.y]}
        dx={96}
        dy={-72}
        opacity={pOpacity}
        color={C.blue}
        border={C.blue}
        size={32}
      >
        P(4, −3)
      </Tag>
    </div>
  );
};
