import { Easing } from "remotion";

export const easings = {
  /** Fast start, long graceful settle — Apple/Google flagship product reveal */
  slowInLand: Easing.bezier(0.16, 1, 0.3, 1),
  /** Sharp masked reveal for kinetic typography */
  maskReveal: Easing.bezier(0.22, 1, 0.36, 1),
  /** Soft organic ease */
  soft: Easing.bezier(0.4, 0, 0.2, 1),
  /** Snappy UI interaction */
  snappy: Easing.bezier(0.2, 0.9, 0.3, 1),
  /** Accelerating push into cut */
  pushIn: Easing.bezier(0.55, 0, 0.85, 0.45),
};
