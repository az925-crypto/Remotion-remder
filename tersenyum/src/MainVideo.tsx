import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Beat1Tersenyum} from "./scenes/Beat1Tersenyum";
import {Beat2Dalangnya} from "./scenes/Beat2Dalangnya";
import {Beat3AkuDirimu} from "./scenes/Beat3AkuDirimu";
import {Beat4EntahApa} from "./scenes/Beat4EntahApa";
import {Beat5AkhirCerita} from "./scenes/Beat5AkhirCerita";
import {Beat6CeritaAsmara} from "./scenes/Beat6CeritaAsmara";
import {Beat7KitaBerdua} from "./scenes/Beat7KitaBerdua";
import {Beat8Bahagia} from "./scenes/Beat8Bahagia";
import {COLORS} from "./theme";

/**
 * Unified camera-connected lyric animation:
 * "Tersenyum, Untuk Siapa?" — HIVI! (130 BPM, 40.0s @ 30fps, 1080x1920)
 *
 * Every beat hands off physical camera momentum to the next beat
 * (vertical sky pans, diagonal moon sweep, projector light-beam flood,
 * continuous aqua floor pan, downward sky-reveal & tumbling corner chairs).
 */
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.ceruleanDeep,
        overflow: "hidden",
      }}
    >
      {/* Beat 1: "Dan ku tersenyum entah untuk siapa" (daylight -> vertical sky pan up) */}
      <Beat1Tersenyum frame={frame} />

      {/* Beat 2: "Menebak-nebak siapa dalangnya" (deep cerulean night sky + moon + shooting star) */}
      <Beat2Dalangnya frame={frame} />

      {/* Beat 3: "Aku atau dirimu" (deep cerulean + dual theatrical spotlights) */}
      <Beat3AkuDirimu frame={frame} />

      {/* Beat 4: "Entah karena apa" (dreamy mid-sky clouds + folded paper airplane) */}
      <Beat4EntahApa frame={frame} />

      {/* Beat 5: "Menanti-nanti akhir cerita" (vintage movie projector + expanding #a4dce8 beam) */}
      <Beat5AkhirCerita frame={frame} />

      {/* Beat 6: "Cerita asmara" (soft aqua room + open storybook + turning page + cursive heart) */}
      <Beat6CeritaAsmara frame={frame} />

      {/* Beat 7: "Asmara kita berdua (kita berdua)" (soft aqua + iconic bistro table & 2 chairs) */}
      <Beat7KitaBerdua frame={frame} />

      {/* Beat 8: "Yang seharusnya berakhir bahagia" (daylight mist + tumbling chairs + double underline) */}
      <Beat8Bahagia frame={frame} />
    </AbsoluteFill>
  );
};
