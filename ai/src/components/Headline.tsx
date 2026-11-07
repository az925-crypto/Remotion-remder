import React from "react";
import {C, clamp, pr} from "../theme";
import {FONT_HEAD, FONT_SERIF} from "../fonts";

interface HeadlineProps {
  line1: string;
  line2: string;
  lt: number;
  fontSize1?: number;
  fontSize2?: number;
}

export const Headline: React.FC<HeadlineProps> = ({
  line1,
  line2,
  lt,
  fontSize1 = 52,
  fontSize2 = 46,
}) => {
  // headline_rise animation from spec.json & preview:
  // y = 40 * (1 - expoOut(clamp(lt / 0.4)))
  // opacity = clamp(lt / 0.12)
  const yOffset = 40 * (1 - pr(lt, 0, 0.4));
  const opacity = clamp(lt / 0.12);

  // Compute autofit sizes if text is long
  const s1 = line1.length > 20 ? Math.max(34, fontSize1 - (line1.length - 20) * 1.5) : fontSize1;
  const s2 = line2.length > 26 ? Math.max(34, fontSize2 - (line2.length - 26) * 1.2) : fontSize2;

  return (
    <g
      className="headline-hud"
      transform={`translate(0 ${yOffset})`}
      opacity={opacity}
    >
      <text
        x={288}
        y={150}
        textAnchor="middle"
        fontSize={s1}
        fill={C.white}
        fontFamily={FONT_HEAD}
        letterSpacing={-1}
      >
        {line1}
      </text>
      <text
        x={288}
        y={206}
        textAnchor="middle"
        fontSize={s2}
        fill={C.lime}
        fontFamily={FONT_SERIF}
        fontStyle="italic"
      >
        {line2}
      </text>
    </g>
  );
};
