/**
 * Root.example.tsx — contoh pemakaian Catchphrase.
 * Salin bagian yang perlu ke Root.tsx proyekmu. Jangan ubah angka di Catchphrase.tsx.
 */
import React from "react";
import {AbsoluteFill, Composition, Series} from "remotion";
import {
  Catchphrase,
  CATCHPHRASE_FPS,
  CATCHPHRASE_FRAMES,
  CATCHPHRASE_HEIGHT,
  CATCHPHRASE_WIDTH,
} from "./Catchphrase";

/** 1) Composition mandiri: untuk preview di Remotion Studio dan render lepas (mp4 / still). */
export const CatchphraseComposition: React.FC = () => (
  <Composition
    id="Catchphrase"
    component={Catchphrase}
    durationInFrames={CATCHPHRASE_FRAMES}
    fps={CATCHPHRASE_FPS}
    width={CATCHPHRASE_WIDTH}
    height={CATCHPHRASE_HEIGHT}
  />
);

/** 2) Disisipkan di video utama. Posisi default: setelah hook, sebelum body (lihat CATCHPHRASE.md). */
const Placeholder: React.FC<{label: string}> = ({label}) => (
  <AbsoluteFill style={{backgroundColor: "#070B24", color: "#FFFFFF", justifyContent: "center", alignItems: "center"}}>
    {label}
  </AbsoluteFill>
);

export const MainVideoExample: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={150}>
      <Placeholder label="Hook (setup: tantangan yang terasa mustahil)" />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CATCHPHRASE_FRAMES}>
      <Catchphrase />
    </Series.Sequence>
    <Series.Sequence durationInFrames={300}>
      <Placeholder label="Body (langkah pertama mencoba)" />
    </Series.Sequence>
  </Series>
);

/**
 * Render lepas:
 *   npx remotion render Catchphrase out/catchphrase.mp4
 *   npx remotion still Catchphrase out/cp-impact.png --frame=22     (gembok mengunci)
 *   npx remotion still Catchphrase out/cp-closeup.png --frame=61    (awal close-up)
 *   npx remotion still Catchphrase out/cp-open.png --frame=95       (gembok terbuka + baris 2)
 */
