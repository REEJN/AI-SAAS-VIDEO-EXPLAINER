import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { easings } from "../easings";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const PopIn: React.FC<{
  startFrame?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  fromY?: number;
  fromX?: number;
  fromScale?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  startFrame = 0,
  damping = 14,
  stiffness = 160,
  mass = 0.85,
  fromY = 24,
  fromX = 0,
  fromScale = 0.92,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);
  const progress =
    frame < startFrame
      ? 0
      : spring({
          frame: local,
          fps,
          config: { damping, stiffness, mass },
        });
  const opacity = interpolate(frame, [startFrame, startFrame + 6], [0, 1], clamp);
  const scale = fromScale + (1 - fromScale) * progress;
  const tx = fromX * (1 - progress);
  const ty = fromY * (1 - progress);

  return (
    <div
      style={{
        opacity,
        transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scale.toFixed(4)})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const MaskReveal: React.FC<{
  startFrame?: number;
  duration?: number;
  direction?: "left-to-right" | "right-to-left" | "top-to-bottom" | "bottom-to-top";
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  startFrame = 0,
  duration = 14,
  direction = "bottom-to-top",
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    ...clamp,
    easing: easings.maskReveal,
  });

  let clipPath = "inset(0 0 0 0)";
  if (direction === "left-to-right") {
    clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
  } else if (direction === "right-to-left") {
    clipPath = `inset(0 0 0 ${((1 - p) * 100).toFixed(2)}%)`;
  } else if (direction === "top-to-bottom") {
    clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`;
  } else {
    clipPath = `inset(${((1 - p) * 100).toFixed(2)}% 0 0 0)`;
  }

  return (
    <div style={{ clipPath, WebkitClipPath: clipPath, ...style }}>
      {children}
    </div>
  );
};

export const AnimatedCounter: React.FC<{
  from?: number;
  to: number;
  startFrame?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}> = ({
  from = 0,
  to,
  startFrame = 0,
  duration = 30,
  decimals = 0,
  prefix = "",
  suffix = "",
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const val = from + (to - from) * p;
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  return <span style={style}>{`${prefix}${formatted}${suffix}`}</span>;
};
