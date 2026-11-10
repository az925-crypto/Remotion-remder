import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {C, SCENES} from "../theme";
import {Chip, Subtitle, Title, enterStyle} from "../components/ui";

/** Scene 1 (0-149): hook — ringkasan soal + bidang koordinat muncul pelan. */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(
    frame,
    [SCENES.s1.duration - 12, SCENES.s1.duration],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <div style={{position: "absolute", inset: 0, opacity: fade}}>
      <Chip frame={frame} delay={4} label="SOAL MATEMATIKA" fg={C.blue} bg={C.blueSoft} />

      <Title frame={frame} delay={10} size={72} top={180}>
        Sensor lingkaran
      </Title>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 264,
          fontFamily: "inherit",
          fontWeight: 800,
          fontSize: 96,
          color: C.blue,
          letterSpacing: -1,
          ...enterStyle(frame, 18, 26),
        }}
      >
        P(4, −3)
      </div>

      <Subtitle frame={frame} delay={26} top={390} size={40}>
        menyinggung sumbu-Y, lalu jangkauan sensor
        <br />
        menjadi <b style={{color: C.ink}}>2× lipat</b> dari jari-jari semula.
      </Subtitle>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 556,
          padding: "26px 34px",
          background: C.panel,
          border: `3px solid ${C.violet}`,
          borderRadius: 26,
          fontWeight: 800,
          fontSize: 48,
          color: C.ink,
          ...enterStyle(frame, 40, 24),
        }}
      >
        Persamaan sensor barunya?
      </div>
    </div>
  );
};
