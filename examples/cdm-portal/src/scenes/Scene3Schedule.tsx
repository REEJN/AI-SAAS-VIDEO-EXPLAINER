import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { easings } from "../easings";
import { THEME } from "../theme";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { PhoneFrame } from "../components/PhoneFrame";
import { TouchPointer } from "../components/Cursor";
import { PopIn } from "../components/Primitives";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene3Schedule: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone subtle settle on whip-left entrance
  const phoneEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.9 },
  });
  const phoneTranslateY = (1 - phoneEnter) * 28;

  // Top push toast drops smoothly inside phone at frame 36
  const toastSpring =
    frame < 36
      ? 0
      : spring({
          frame: frame - 36,
          fps,
          config: { damping: 15, stiffness: 170, mass: 0.85 },
        });
  const toastOpacity = interpolate(frame, [36, 44], [0, 1], CLAMP);

  // Tap interaction at frame 68 (synced with sfx-tap.wav in MasterVideo)
  const updateProgress =
    frame < 68
      ? 0
      : spring({
          frame: frame - 68,
          fps,
          config: { damping: 14, stiffness: 185, mass: 0.82 },
        });

  const strikeWidth = interpolate(frame, [68, 78], [0, 100], {
    ...CLAMP,
    easing: easings.maskReveal,
  });
  const oldRoomOpacity = interpolate(frame, [68, 80], [1, 0.45], CLAMP);
  const newBadgeOpacity = interpolate(frame, [70, 77], [0, 1], CLAMP);
  const cardTapGlow = interpolate(frame, [68, 72, 86], [0, 1, 0], CLAMP);

  // Live countdown timer inside phone (deterministic seconds tick)
  const elapsedSec = Math.floor(frame / fps);
  const remainingSec = Math.max(0, 294 - elapsedSec); // starts at 04:54
  const mins = String(Math.floor(remainingSec / 60)).padStart(2, "0");
  const secs = String(remainingSec % 60).padStart(2, "0");
  const countdownFill = interpolate(frame, [0, duration], [62, 74], CLAMP);

  // TouchPointer visibility envelope
  const pointerOpacity =
    interpolate(frame, [38, 46], [0, 1], CLAMP) *
    interpolate(frame, [96, 108], [1, 0], CLAMP);

  // Supporting left-column caption entrance
  const captionOpacity = interpolate(frame, [10, 24], [0, 1], CLAMP);
  const captionY = interpolate(frame, [10, 24], [14, 0], { ...CLAMP, easing: easings.slowInLand });

  // Floating confirmation chip to the right of phone after tap
  const syncChipSpring =
    frame < 76
      ? 0
      : spring({
          frame: frame - 76,
          fps,
          config: { damping: 14, stiffness: 165, mass: 0.85 },
        });
  const syncChipOpacity = interpolate(frame, [76, 84], [0, 1], CLAMP);

  return (
    <Stage
      duration={duration}
      background={THEME.colors.pureWhite}
      enter={{ kind: "whip-left" }}
      exit={{ kind: "whip-left" }}
      origin="50% 50%"
      camera={[
        { frame: 0, scale: 1, x: 0, y: 0 },
        { frame: duration - 9, scale: 1.024, x: -16, y: 0 },
      ]}
    >
      {/* Subtle architectural dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1.35px, transparent 1.35px)",
          backgroundSize: "28px 28px",
          opacity: 0.58,
        }}
      />

      {/* Soft right-side halo framing the 2.5D phone */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 67% 50%, rgba(37, 99, 235, 0.1) 0%, rgba(79, 70, 229, 0.04) 34%, transparent 62%)",
        }}
      />

      {/* Left Column (x: 110px) */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 215,
            width: 780,
            fontFamily: THEME.fonts.sans,
          }}
        >
          {/* Eyebrow pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              padding: "9px 18px",
              borderRadius: 999,
              backgroundColor: "#EFF6FF",
              border: "1px solid #BFDBFE",
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: THEME.colors.primary,
              }}
            />
            <span
              style={{
                fontSize: 13.5,
                fontWeight: 800,
                letterSpacing: "0.09em",
                color: THEME.colors.primary,
              }}
            >
              LIVE SCHEDULE
            </span>
          </div>

          {/* Headline */}
          <Title
            text={"Everything starts\nin your pocket."}
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.038em",
              color: THEME.colors.textOnLight,
            }}
          />

          {/* Supporting copy */}
          <div
            style={{
              marginTop: 26,
              fontSize: 25,
              fontWeight: 500,
              lineHeight: 1.42,
              letterSpacing: "-0.015em",
              color: THEME.colors.textMutedOnLight,
              maxWidth: 660,
              opacity: captionOpacity,
              transform: `translateY(${captionY.toFixed(2)}px)`,
            }}
          >
            Open CDM Portal for a live schedule—with instant room updates before you even leave.
          </div>

          {/* 2 Staggered Feature Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 42 }}>
            <PopIn startFrame={30} fromY={18} fromScale={0.94}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 22px",
                  borderRadius: 18,
                  backgroundColor: frame >= 68 ? "#FFFBEB" : "#FFFFFF",
                  border: `1.5px solid ${frame >= 68 ? "#F59E0B" : THEME.colors.borderLight}`,
                  boxShadow:
                    frame >= 68
                      ? "0 14px 30px rgba(245, 158, 11, 0.16)"
                      : "0 10px 24px rgba(15, 23, 42, 0.06)",
                }}
              >
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: THEME.colors.amber,
                    boxShadow: "0 0 10px rgba(245, 158, 11, 0.55)",
                  }}
                />
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: THEME.colors.textOnLight,
                    letterSpacing: "-0.015em",
                  }}
                >
                  Instant Room Alerts
                </span>
              </div>
            </PopIn>

            <PopIn startFrame={46} fromY={18} fromScale={0.94}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 22px",
                  borderRadius: 18,
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${THEME.colors.borderLight}`,
                  boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
                }}
              >
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: THEME.colors.primary,
                  }}
                />
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: THEME.colors.textOnLight,
                    letterSpacing: "-0.015em",
                  }}
                >
                  Live Class Countdown
                </span>
              </div>
            </PopIn>
          </div>
        </div>
      </Depth>

      {/* Right-Center (x: 1080px): Large 2.5D PhoneFrame */}
      <Depth z={1.0}>
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 134,
          }}
        >
          <PhoneFrame
            activeTab="schedule"
            rotateY={-8}
            scale={1.06}
            translateY={phoneTranslateY}
            showBottomNav
            showHeader
          >
            <div
              style={{
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: 9,
                position: "relative",
                height: "100%",
                boxSizing: "border-box",
                fontFamily: THEME.fonts.sans,
              }}
            >
              {/* Date header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.025em" }}>
                    Thursday • Oct 15
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", marginTop: 1 }}>
                    3 classes scheduled today
                  </div>
                </div>
                <div
                  style={{
                    padding: "5px 10px",
                    borderRadius: 999,
                    backgroundColor: "#EFF6FF",
                    border: "1px solid #BFDBFE",
                    fontSize: 10.5,
                    fontWeight: 800,
                    color: "#2563EB",
                  }}
                >
                  LIVE SYNC
                </div>
              </div>

              {/* Top Push Toast inside phone (drops in cleanly at frame 36) */}
              <div
                style={{
                  height: Number((50 * toastSpring).toFixed(2)),
                  overflow: "hidden",
                  opacity: toastOpacity,
                }}
              >
                <div
                  style={{
                    height: 46,
                    padding: "0 12px",
                    borderRadius: 14,
                    backgroundColor: frame >= 68 ? "#0F172A" : "#1E293B",
                    border: `1px solid ${frame >= 68 ? "rgba(37, 99, 235, 0.55)" : "rgba(245, 158, 11, 0.45)"}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    boxShadow: "0 8px 18px rgba(15, 23, 42, 0.16)",
                  }}
                >
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 8,
                      backgroundColor: frame >= 68 ? "rgba(37, 99, 235, 0.25)" : "rgba(245, 158, 11, 0.22)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: frame >= 68 ? "#38BDF8" : "#F59E0B",
                      }}
                    />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: "#F8FAFC",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      Room Update: CS 301 moved to Lab 2B
                    </div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#94A3B8" }}>Now</span>
                </div>
              </div>

              {/* Live Countdown Bar */}
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: 14,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 3px 10px rgba(15, 23, 42, 0.03)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>
                    {frame >= 68 ? "Next class • Innovation Lab 2B" : "Next class starts in"}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: frame >= 68 ? "#2563EB" : "#D97706",
                      fontFamily: THEME.fonts.mono,
                    }}
                  >
                    {mins}:{secs}
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: "#F1F5F9",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${countdownFill.toFixed(2)}%`,
                      height: "100%",
                      borderRadius: 999,
                      background:
                        frame >= 68
                          ? "linear-gradient(90deg, #2563EB 0%, #06B6D4 100%)"
                          : "linear-gradient(90deg, #F59E0B 0%, #2563EB 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Class Card 1: CS 301 Data Structures (interactive room update at frame 68) */}
              <div
                style={{
                  padding: "12px 13px",
                  borderRadius: 18,
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${
                    frame >= 68 ? "rgba(37, 99, 235, 0.55)" : "rgba(245, 158, 11, 0.45)"
                  }`,
                  boxShadow:
                    cardTapGlow > 0
                      ? `0 0 0 ${(cardTapGlow * 5).toFixed(1)}px rgba(37, 99, 235, 0.2), 0 12px 26px rgba(37, 99, 235, 0.15)`
                      : "0 8px 20px rgba(15, 23, 42, 0.06)",
                  position: "relative",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#2563EB", letterSpacing: "0.02em" }}>
                    09:00 AM • UP NEXT
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Img
                      src={staticFile("images/avatar-prof.jpg")}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "1.5px solid #E2E8F0",
                      }}
                    />
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B" }}>Prof. Cruz</span>
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.02em",
                    marginTop: 5,
                  }}
                >
                  CS 301 Data Structures
                </div>

                {/* Room badge transition: "Room 402" (strikethrough) -> "Moved -> Lab 2B" */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 9, flexWrap: "nowrap" }}>
                  <div
                    style={{
                      position: "relative",
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "4px 8px",
                      borderRadius: 8,
                      backgroundColor: "#F1F5F9",
                      opacity: frame >= 68 ? 0.55 : oldRoomOpacity,
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#64748B", whiteSpace: "nowrap" }}>Room 402</span>
                    <div
                      style={{
                        position: "absolute",
                        left: "7%",
                        top: "50%",
                        height: 1.8,
                        backgroundColor: "#EF4444",
                        width: `${(strikeWidth * 0.86).toFixed(1)}%`,
                      }}
                    />
                  </div>

                  {frame >= 68 && (
                    <div
                      style={{
                        padding: "5px 10px",
                        borderRadius: 9,
                        background: "linear-gradient(90deg, #2563EB 0%, #F59E0B 160%)",
                        color: "#FFFFFF",
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "-0.01em",
                        whiteSpace: "nowrap",
                        opacity: newBadgeOpacity,
                        transform: `scale(${(0.84 + 0.16 * updateProgress).toFixed(4)})`,
                        boxShadow: "0 4px 12px rgba(37, 99, 235, 0.28)",
                      }}
                    >
                      Moved → Lab 2B
                    </div>
                  )}
                </div>
              </div>

              {/* Class Card 2: Linear Algebra */}
              <div
                style={{
                  padding: "11px 13px",
                  borderRadius: 16,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: "#64748B" }}>11:30 AM</span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#0284C7",
                      backgroundColor: "#E0F2FE",
                      padding: "2px 8px",
                      borderRadius: 999,
                    }}
                  >
                    Starting in 2h
                  </span>
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: "#0F172A", marginTop: 4 }}>
                  Linear Algebra
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "#64748B", marginTop: 2 }}>
                  Science Hall 108
                </div>
              </div>

              {/* Class Card 3: Design Systems Studio */}
              <div
                style={{
                  padding: "11px 13px",
                  borderRadius: 16,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: "#64748B" }}>02:00 PM</span>
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#94A3B8" }}>Confirmed</span>
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: "#0F172A", marginTop: 4 }}>
                  Design Systems Studio
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "#64748B", marginTop: 2 }}>
                  Media Lab 3
                </div>
              </div>

              {/* TouchPointer tapping Card 1 at frame 68, fading cleanly by frame 84 */}
              {frame >= 38 && frame <= 85 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    opacity: Math.min(pointerOpacity, interpolate(frame, [74, 83], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
                  }}
                >
                  <TouchPointer
                    mode="touch"
                    color={THEME.colors.primary}
                    keypoints={[
                      { frame: 38, x: 315, y: 465, scale: 1.08 },
                      { frame: 64, x: 215, y: 266, scale: 1 },
                      { frame: 85, x: 215, y: 266, scale: 1 },
                    ]}
                    tapFrames={[68]}
                  />
                </div>
              )}
            </div>
          </PhoneFrame>
        </div>

        {/* Floating confirmation callout to the right of phone after frame 76 */}
        {frame >= 76 && (
          <div
            style={{
              position: "absolute",
              left: 1528,
              top: 412,
              padding: "14px 18px",
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${THEME.colors.borderLight}`,
              boxShadow: "0 18px 40px rgba(15, 23, 42, 0.1)",
              fontFamily: THEME.fonts.sans,
              opacity: syncChipOpacity,
              transform: `translateY(${((1 - syncChipSpring) * 18).toFixed(2)}px) scale(${(0.9 + 0.1 * syncChipSpring).toFixed(4)})`,
              maxWidth: 270,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: THEME.colors.emerald,
                }}
              />
              <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: "0.06em", color: THEME.colors.emerald }}>
                UPDATED IN 0.2S
              </span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: THEME.colors.textOnLight, lineHeight: 1.25 }}>
              Innovation Lab 2B
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: "#64748B", marginTop: 2 }}>
              Directions pinned to Today tab
            </div>
          </div>
        )}
      </Depth>
    </Stage>
  );
};
