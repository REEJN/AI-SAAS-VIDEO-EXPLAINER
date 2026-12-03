import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { easings } from "../easings";

export type CursorKeypoint = {
  frame: number;
  x: number;
  y: number;
  scale?: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Apple/Google-style touch indicator + crisp pointer cursor with tip-anchored scaling.
 * Tip of pointer sits cleanly at (x, y). Also supports touch-circle mode for mobile UI demos!
 */
export const TouchPointer: React.FC<{
  keypoints: CursorKeypoint[];
  tapFrames?: number[];
  mode?: "touch" | "cursor";
  color?: string;
}> = ({ keypoints, tapFrames = [], mode = "touch", color = "#2563EB" }) => {
  const frame = useCurrentFrame();
  if (keypoints.length === 0) return null;

  let x = keypoints[0].x;
  let y = keypoints[0].y;
  let scale = keypoints[0].scale ?? 1;

  for (let i = 1; i < keypoints.length; i++) {
    const a = keypoints[i - 1];
    const b = keypoints[i];
    if (frame <= b.frame || i === keypoints.length - 1) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], {
        ...clamp,
        easing: easings.slowInLand,
      });
      x = a.x + (b.x - a.x) * p;
      y = a.y + (b.y - a.y) * p;
      const sa = a.scale ?? 1;
      const sb = b.scale ?? 1;
      scale = sa + (sb - sa) * p;
      break;
    }
  }

  // Automatic tap pulse on tapFrames
  let tapScale = 1;
  for (const tf of tapFrames) {
    if (frame >= tf - 3 && frame <= tf + 8) {
      const tp = interpolate(frame, [tf - 3, tf, tf + 8], [1, 0.78, 1], clamp);
      tapScale = Math.min(tapScale, tp);
    }
  }

  return (
    <>
      {tapFrames.map((tf, idx) => {
        if (frame < tf || frame > tf + 22) return null;
        const rp = interpolate(frame, [tf, tf + 22], [0, 1], {
          ...clamp,
          easing: easings.maskReveal,
        });
        const k = keypoints.reduce((acc, kp) => (kp.frame <= tf ? kp : acc), keypoints[0]);
        const rx = k.x;
        const ry = k.y;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: rx,
              top: ry,
              width: 58,
              height: 58,
              borderRadius: "50%",
              border: `2.5px solid ${color}`,
              backgroundColor: "rgba(37, 99, 235, 0.14)",
              transform: `translate(-50%, -50%) scale(${(0.35 + rp * 1.15).toFixed(3)})`,
              opacity: 1 - rp,
              pointerEvents: "none",
              zIndex: 90,
            }}
          />
        );
      })}

      {mode === "touch" ? (
        <div
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: 34,
            height: 34,
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.85)",
            border: `2.5px solid ${color}`,
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.25)",
            transform: `translate(-50%, -50%) scale(${(scale * tapScale).toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: color,
            }}
          />
        </div>
      ) : (
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            left: x - 4 * scale * tapScale,
            top: y - 3 * scale * tapScale,
            transform: `scale(${(scale * tapScale).toFixed(3)})`,
            transformOrigin: "4px 3px",
            filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.28))",
            pointerEvents: "none",
            zIndex: 100,
          }}
        >
          <path
            d="M4 3L19 11.5L12.2 13.6L9.4 20.2L4 3Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );
};
