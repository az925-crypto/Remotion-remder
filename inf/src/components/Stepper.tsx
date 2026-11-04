import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, STEPS, clamp, backOut} from "../theme";
import {FONT_CODE} from "../fonts";

interface StepperProps {
  activeStep?: number | null;
  allLit?: boolean;
}

export const Stepper: React.FC<StepperProps> = ({activeStep = null, allLit = false}) => {
  const frame = useCurrentFrame();
  const enter = clamp(frame / 15);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        opacity: enter,
      }}
    >
      {STEPS.map((step) => {
        const isActive = allLit || step.id === activeStep;
        const isDone = activeStep !== null && step.id < activeStep;

        // Punch animasi saat step aktif
        const punch = isActive ? 1 + 0.08 * backOut(clamp((frame - 5) / 15)) : 1;

        return (
          <div
            key={step.id}
            style={{
              padding: "8px 20px",
              borderRadius: 12,
              backgroundColor: isActive
                ? COLORS.lime
                : isDone
                ? COLORS.card2
                : COLORS.card,
              border: isActive
                ? `2px solid ${COLORS.white}`
                : isDone
                ? `1.5px solid ${COLORS.lime}`
                : `1.5px solid ${COLORS.stroke}`,
              color: isActive ? COLORS.ink : isDone ? COLORS.lime : COLORS.muted,
              fontFamily: FONT_CODE,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1,
              transform: `scale(${punch})`,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {isDone && !allLit && <span>✓</span>}
            <span>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
};
