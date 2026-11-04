import React from "react";
import {COLORS, STEPS} from "../theme";
import {FONT_CODE} from "../fonts";

interface StepperProps {
  activeStep: number; // 1 to 5
}

export const Stepper: React.FC<StepperProps> = ({activeStep}) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 110,
        left: 50,
        right: 50,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "rgba(10, 15, 30, 0.85)",
        border: `1.5px solid ${COLORS.stroke}`,
        padding: "16px 20px",
        borderRadius: 24,
        zIndex: 60,
        boxShadow: "0 16px 32px rgba(0,0,0,0.5)",
      }}
    >
      {STEPS.map((step) => {
        const isActive = step.id === activeStep;
        const isPassed = step.id < activeStep;

        return (
          <div
            key={step.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 14,
              backgroundColor: isActive
                ? COLORS.lime
                : isPassed
                  ? COLORS.card2
                  : "transparent",
              border: isActive
                ? `1.5px solid ${COLORS.lime}`
                : isPassed
                  ? `1.5px solid ${COLORS.stroke}`
                  : `1px solid rgba(255,255,255,0.1)`,
              transform: isActive ? "scale(1.05)" : "scale(1)",
              transition: "all 0.2s ease",
            }}
          >
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 16,
                fontWeight: 700,
                color: isActive ? COLORS.ink : isPassed ? COLORS.lime : COLORS.muted,
              }}
            >
              {isPassed ? "✓" : `0${step.id}`}
            </span>
            <span
              style={{
                fontFamily: FONT_CODE,
                fontSize: 15,
                fontWeight: 700,
                color: isActive ? COLORS.ink : isPassed ? COLORS.white : COLORS.muted,
              }}
            >
              {step.label.split(" ")[1]}
            </span>
          </div>
        );
      })}
    </div>
  );
};
