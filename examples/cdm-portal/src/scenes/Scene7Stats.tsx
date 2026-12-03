import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedCounter } from "../components/Primitives";
import { PhoneFrame } from "../components/PhoneFrame";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { easings } from "../easings";
import { THEME } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SPARKLINE_POINTS = [
  { x: 0, y: 74 },
  { x: 76, y: 66 },
  { x: 152, y: 58 },
  { x: 228, y: 44 },
  { x: 304, y: 38 },
  { x: 380, y: 22 },
  { x: 456, y: 10 },
];

const SPARKLINE_PATH = SPARKLINE_POINTS.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x} ${pt.y}`).join(" ");
const SPARKLINE_AREA = `${SPARKLINE_PATH} L456 88 L0 88 Z`;
const SPARKLINE_LENGTH = 510;

const AVATARS = [
  "images/avatar-student-1.jpg",
  "images/avatar-student-2.jpg",
  "images/avatar-prof.jpg",
];

const CARD_BASE: React.CSSProperties = {
  backgroundColor: THEME.colors.inkSlate,
  border: `1px solid ${THEME.colors.borderDark}`,
  borderRadius: 24,
  padding: "28px 30px",
  position: "relative",
  overflow: "hidden",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxShadow: "0 24px 48px -20px rgba(2, 6, 23, 0.7)",
};

export const Scene7Stats: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle architectural photo drift inside the masked frame
  const photoScale = interpolate(frame, [0, duration], [1.06, 1.0], clamp);

  // Card spring reveals synced to narration beats
  const cardEntrance = (startFrame: number) => {
    const local = Math.max(0, frame - startFrame);
    const s =
      frame < startFrame
        ? 0
        : spring({
            frame: local,
            fps,
            config: { damping: 16, stiffness: 150, mass: 0.85 },
          });
    const opacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], clamp);
    return {
      opacity,
      transform: `translateY(${((1 - s) * 26).toFixed(2)}px) scale(${(0.95 + 0.05 * s).toFixed(4)})`,
    };
  };

  // Phone entrance from left/bottom settle
  const phoneSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });
  const phoneY = (1 - phoneSpring) * 44;
  const phoneOpacity = interpolate(frame, [0, 10], [0, 1], clamp);

  // 94% cobalt progress bar
  const barProgress = interpolate(frame, [46, 92], [0, 94], {
    ...clamp,
    easing: easings.slowInLand,
  });

  // Cyan sparkline reveal
  const sparkDraw = interpolate(frame, [76, 124], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const sparkOffset = SPARKLINE_LENGTH * (1 - sparkDraw);

  // Avatar cluster pop
  const avatarProgress = (idx: number) => {
    const start = 18 + idx * 5;
    const local = Math.max(0, frame - start);
    const s =
      frame < start
        ? 0
        : spring({
            frame: local,
            fps,
            config: { damping: 14, stiffness: 190, mass: 0.7 },
          });
    return {
      opacity: interpolate(frame, [start, start + 6], [0, 1], clamp),
      transform: `scale(${(0.75 + 0.25 * s).toFixed(4)})`,
    };
  };

  // Uptime badge reveal
  const uptimeReveal = interpolate(frame, [112, 134], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });

  return (
    <Stage
      duration={duration}
      background={THEME.colors.inkDark}
      enter={{ kind: "whip-left" }}
      exit={{ kind: "push", from: 1.5 }}
      camera={[
        { frame: 0, scale: 1 },
        { frame: duration - 9, scale: 1.022 },
      ]}
    >
      {/* Subtle architectural campus backdrop depth */}
      <Depth z={0.5}>
        <AbsoluteFill style={{ opacity: 0.14 }}>
          <Img
            src={staticFile("images/campus-building.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(35%) contrast(1.1)",
            }}
          />
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 72% 24%, rgba(37, 99, 235, 0.22) 0%, rgba(9, 13, 22, 0.92) 56%, #090D16 100%)",
          }}
        />
      </Depth>

      {/* Left Column: Title (visible from frame 0) + Tilted Dark Phone */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 76,
            width: 490,
            fontFamily: THEME.fonts.sans,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: `1px solid ${THEME.colors.borderDark}`,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: THEME.colors.cyan,
              }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: THEME.colors.textMutedOnDark,
              }}
            >
              Proven Campus Impact
            </span>
          </div>

          <Title
            text={"Built for real\ncampus scale."}
            dissolveLead={13}
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: THEME.colors.textOnDark,
            }}
          />
        </div>
      </Depth>

      {/* Tilted dark PhoneFrame docked neatly on the left */}
      <div
        style={{
          position: "absolute",
          left: 118,
          top: 398,
          width: 286,
          height: 585,
          opacity: phoneOpacity,
          transform: `translateY(${phoneY.toFixed(2)}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -55,
            top: -114,
          }}
        >
          <PhoneFrame activeTab="schedule" darkScreen scale={0.72} rotateY={10}>
            <div
              style={{
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                color: THEME.colors.textOnDark,
                fontFamily: THEME.fonts.sans,
              }}
            >
              {/* Mini campus status card */}
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  position: "relative",
                  height: 122,
                  border: `1px solid ${THEME.colors.borderDark}`,
                }}
              >
                <Img
                  src={staticFile("images/campus-building.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(9,13,22,0.18) 0%, rgba(9,13,22,0.92) 100%)",
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      alignSelf: "flex-start",
                      padding: "4px 9px",
                      borderRadius: 999,
                      backgroundColor: "rgba(16, 185, 129, 0.22)",
                      border: "1px solid rgba(16, 185, 129, 0.45)",
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#34D399",
                    }}
                  >
                    NETWORK ONLINE
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" }}>
                      42 Campuses Connected
                    </div>
                    <div style={{ fontSize: 11, color: THEME.colors.textMutedOnDark }}>
                      Sync latency 18ms • Verified
                    </div>
                  </div>
                </div>
              </div>

              {/* Next class dark card */}
              <div
                style={{
                  borderRadius: 16,
                  backgroundColor: "#1E293B",
                  border: `1px solid ${THEME.colors.borderDark}`,
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: "#60A5FA", letterSpacing: "0.05em" }}>
                    NEXT CLASS • 10:30 AM
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#34D399",
                      backgroundColor: "rgba(16,185,129,0.15)",
                      padding: "3px 8px",
                      borderRadius: 999,
                    }}
                  >
                    Room B-204
                  </span>
                </div>
                <div style={{ fontSize: 15.5, fontWeight: 700 }}>CS 204 • Data Structures</div>
                <div style={{ fontSize: 11.5, color: THEME.colors.textMutedOnDark }}>
                  Prof. Elena Vance • Attendance 100%
                </div>
              </div>

              {/* Clearance fast track row */}
              <div
                style={{
                  borderRadius: 16,
                  backgroundColor: "rgba(37, 99, 235, 0.16)",
                  border: "1px solid rgba(37, 99, 235, 0.36)",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>Semester Clearance</div>
                  <div style={{ fontSize: 11, color: "#93C5FD" }}>94% faster processing</div>
                </div>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    backgroundColor: THEME.colors.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  ✓
                </div>
              </div>

              {/* Time saved mini stat */}
              <div
                style={{
                  borderRadius: 16,
                  backgroundColor: "#1E293B",
                  border: `1px solid ${THEME.colors.borderDark}`,
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: 12, color: THEME.colors.textMutedOnDark, fontWeight: 600 }}>
                  Term Time Saved
                </span>
                <span style={{ fontSize: 14, fontWeight: 800, color: THEME.colors.cyan }}>12.0 hrs</span>
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>

      {/* Right Zone: Dark Apple-Keynote Bento Grid + Architectural Photography */}
      <div
        style={{
          position: "absolute",
          left: 616,
          top: 76,
          width: 1220,
          height: 924,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          fontFamily: THEME.fonts.sans,
        }}
      >
        {/* Top Architectural Frame with teacher-class.jpg */}
        <div
          style={{
            height: 214,
            borderRadius: 24,
            border: `1px solid ${THEME.colors.borderDark}`,
            backgroundColor: THEME.colors.inkSlate,
            position: "relative",
            overflow: "hidden",
            ...cardEntrance(4),
          }}
        >
          <Img
            src={staticFile("images/teacher-class.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 28%",
              transform: `scale(${photoScale.toFixed(4)})`,
              filter: "contrast(1.06) brightness(0.76)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(9, 13, 22, 0.92) 0%, rgba(9, 13, 22, 0.56) 52%, rgba(9, 13, 22, 0.28) 100%)",
              padding: "26px 32px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: THEME.colors.cyan,
                  marginBottom: 8,
                }}
              >
                Unified Academic Infrastructure
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: THEME.colors.textOnDark,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.15,
                }}
              >
                Built for registrars, faculty, and students in motion.
              </div>
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "rgba(17, 24, 39, 0.85)",
                border: `1px solid ${THEME.colors.borderDark}`,
                color: THEME.colors.textOnDark,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: THEME.fonts.mono,
              }}
            >
              FALL TELEMETRY • LIVE
            </div>
          </div>
        </div>

        {/* Middle Row: Card 1 (42 Partner Campuses) + Card 2 (94% Faster Clearance) */}
        <div style={{ display: "flex", gap: 20, height: 335 }}>
          {/* Card 1: 42 Partner Campuses */}
          <div style={{ ...CARD_BASE, width: 576, ...cardEntrance(14) }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: THEME.colors.textMutedOnDark,
                }}
              >
                Network Adoption
              </span>
              {/* Overlapping real avatar thumbnails */}
              <div style={{ display: "flex", alignItems: "center" }}>
                {AVATARS.map((src, idx) => (
                  <div
                    key={src}
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: `2.5px solid ${THEME.colors.inkSlate}`,
                      marginLeft: idx === 0 ? 0 : -12,
                      position: "relative",
                      zIndex: 3 - idx,
                      ...avatarProgress(idx),
                    }}
                  >
                    <Img
                      src={staticFile(src)}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 92,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                  color: THEME.colors.textOnDark,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <AnimatedCounter from={0} to={42} startFrame={16} duration={34} />
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: THEME.colors.textOnDark,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Partner Campuses
                </span>
                {/* ONE accent highlight */}
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: THEME.colors.emerald,
                    backgroundColor: "rgba(16, 185, 129, 0.14)",
                    border: "1px solid rgba(16, 185, 129, 0.3)",
                    padding: "5px 12px",
                    borderRadius: 999,
                  }}
                >
                  +38,400 Active Users
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: 94% Faster Clearance & Enrollment */}
          <div style={{ ...CARD_BASE, flex: 1, ...cardEntrance(38) }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: THEME.colors.textMutedOnDark,
                }}
              >
                Registrar Velocity
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: THEME.fonts.mono,
                  color: "#60A5FA",
                }}
              >
                AVG 4.0 SEC
              </span>
            </div>

            <div>
              <div
                style={{
                  fontSize: 92,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                  color: THEME.colors.textOnDark,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <AnimatedCounter from={0} to={94} suffix="%" startFrame={42} duration={36} />
              </div>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 22,
                  fontWeight: 600,
                  color: THEME.colors.textOnDark,
                  letterSpacing: "-0.02em",
                }}
              >
                Faster Clearance & Enrollment
              </div>

              {/* Animated cobalt progress bar to 94% */}
              <div
                style={{
                  marginTop: 18,
                  height: 12,
                  width: "100%",
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: `${barProgress.toFixed(2)}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${THEME.colors.primary} 0%, #3B82F6 100%)`,
                    boxShadow: "0 0 18px rgba(37, 99, 235, 0.65)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Card 3 (12 hrs Saved) + Card 4 (4.9 ★ Rating & 99.98% Uptime) */}
        <div style={{ display: "flex", gap: 20, height: 335 }}>
          {/* Card 3: 12 hrs Saved Per Student / Semester */}
          <div style={{ ...CARD_BASE, width: 696, ...cardEntrance(66) }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: THEME.colors.textMutedOnDark,
                }}
              >
                Student Efficiency
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: THEME.colors.cyan,
                  fontFamily: THEME.fonts.mono,
                }}
              >
                WEEK 1 → WEEK 16
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
              <div>
                <div
                  style={{
                    fontSize: 88,
                    fontWeight: 800,
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                    color: THEME.colors.textOnDark,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  <AnimatedCounter from={0} to={12} suffix=" hrs" startFrame={72} duration={34} />
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 21,
                    fontWeight: 600,
                    color: THEME.colors.textOnDark,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Saved Per Student / Semester
                </div>
              </div>

              {/* Cyan #06B6D4 Sparkline Chart */}
              <div style={{ width: 320, height: 102, flexShrink: 0 }}>
                <svg width="320" height="102" viewBox="-8 0 472 96" fill="none">
                  <defs>
                    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={THEME.colors.cyan} stopOpacity="0.28" />
                      <stop offset="100%" stopColor={THEME.colors.cyan} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={SPARKLINE_AREA}
                    fill="url(#sparkFill)"
                    style={{ opacity: sparkDraw }}
                  />
                  <path
                    d={SPARKLINE_PATH}
                    stroke={THEME.colors.cyan}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={SPARKLINE_LENGTH}
                    strokeDashoffset={sparkOffset}
                  />
                  <circle
                    cx={456}
                    cy={10}
                    r={6.5}
                    fill={THEME.colors.cyan}
                    style={{ opacity: interpolate(sparkDraw, [0.85, 1], [0, 1], clamp) }}
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 4: 4.9 ★ Student & Parent Rating + 99.98% Peak Week Uptime */}
          <div style={{ ...CARD_BASE, flex: 1, ...cardEntrance(92) }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: THEME.colors.textMutedOnDark,
                }}
              >
                Satisfaction & Reliability
              </span>
            </div>

            <div>
              <div
                style={{
                  fontSize: 88,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                  color: THEME.colors.textOnDark,
                  fontVariantNumeric: "tabular-nums",
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                }}
              >
                <AnimatedCounter from={0} to={4.9} decimals={1} startFrame={96} duration={32} />
                <span style={{ color: THEME.colors.amber, fontSize: 64 }}>★</span>
              </div>

              <div
                style={{
                  marginTop: 10,
                  fontSize: 21,
                  fontWeight: 600,
                  color: THEME.colors.textOnDark,
                  letterSpacing: "-0.02em",
                }}
              >
                Student & Parent Rating
              </div>

              {/* 99.98% Peak Week Uptime Badge */}
              <div
                style={{
                  marginTop: 16,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 14px",
                  borderRadius: 12,
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: `1px solid ${THEME.colors.borderDark}`,
                  opacity: uptimeReveal,
                  transform: `translateY(${((1 - uptimeReveal) * 8).toFixed(2)}px)`,
                }}
              >
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    fontFamily: THEME.fonts.mono,
                    color: THEME.colors.textOnDark,
                  }}
                >
                  99.98%
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: THEME.colors.textMutedOnDark,
                  }}
                >
                  Peak Week Uptime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
};
