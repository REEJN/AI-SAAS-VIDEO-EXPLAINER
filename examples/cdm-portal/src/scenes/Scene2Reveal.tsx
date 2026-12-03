import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { easings } from "../easings";
import { THEME } from "../theme";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { PhoneFrame } from "../components/PhoneFrame";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene2Reveal: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 ("Your campus moves fast.") fades cleanly before Beat 2 at frame 72..75
  const beat1Opacity = interpolate(frame, [60, 71], [1, 0], CLAMP);
  const beat1Y = interpolate(frame, [60, 71], [0, -26], { ...CLAMP, easing: easings.soft });

  // Beat 2: CDM Portal logo springs in at frame 72 (synced with chime SFX)
  const logoSpring =
    frame < 72
      ? 0
      : spring({
          frame: frame - 72,
          fps,
          config: { damping: 13, stiffness: 175, mass: 0.85 },
        });
  const logoOpacity = interpolate(frame, [72, 79], [0, 1], CLAMP);

  // Sub-caption & badges fade in smoothly after Title lands
  const subOpacity = interpolate(frame, [84, 98], [0, 1], CLAMP);
  const subY = interpolate(frame, [84, 98], [16, 0], { ...CLAMP, easing: easings.slowInLand });

  // Compact floating PhoneFrame rises smoothly from bottom-right starting frame 78
  const phoneSpring =
    frame < 78
      ? 0
      : spring({
          frame: frame - 78,
          fps,
          config: { damping: 16, stiffness: 120, mass: 1.0 },
        });
  const phoneOpacity = interpolate(frame, [78, 88], [0, 1], CLAMP);
  const phoneRiseY = (1 - phoneSpring) * 260;

  // Subtle ambient Ken Burns drift on the campus photo
  const heroPhotoScale = interpolate(frame, [0, duration], [1.0, 1.045], CLAMP);

  return (
    <Stage
      duration={duration}
      background={THEME.colors.daylightBg}
      enter={{ kind: "pull-back", from: 1.45, blur: 4 }}
      exit={{ kind: "whip-left" }}
      origin="50% 50%"
      camera={[
        { frame: 0, scale: 1, x: 0, y: 0 },
        { frame: duration - 9, scale: 1.02, x: -12, y: 0 },
      ]}
    >
      {/* Subtle architectural daylight grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.08) 1.25px, transparent 1.25px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient Cobalt & Cyan daylight glow on right */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 76% 62%, rgba(37, 99, 235, 0.11) 0%, rgba(6, 182, 212, 0.05) 36%, transparent 66%)",
        }}
      />

      {/* Left half (46%): Editorial Campus Hero Photography with Depth parallax */}
      <Depth z={0.95}>
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 64,
            width: 820,
            height: 952,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow:
              "0 36px 80px -18px rgba(15, 23, 42, 0.22), 0 12px 28px -10px rgba(15, 23, 42, 0.12)",
            border: "1px solid rgba(255, 255, 255, 0.8)",
            backgroundColor: "#E2E8F0",
          }}
        >
          <Img
            src={staticFile("images/campus-hero.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${heroPhotoScale.toFixed(4)})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(15, 23, 42, 0) 58%, rgba(15, 23, 42, 0.56) 100%)",
            }}
          />
          {/* Minimal Apple-editorial bottom caption pill inside frame */}
          <div
            style={{
              position: "absolute",
              left: 28,
              bottom: 28,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              border: "1px solid rgba(255, 255, 255, 0.95)",
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.15)",
              fontFamily: THEME.fonts.sans,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: THEME.colors.emerald,
              }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: THEME.colors.textOnLight,
                letterSpacing: "-0.01em",
              }}
            >
              Connected Campus • Always Live
            </span>
          </div>
        </div>
      </Depth>

      {/* Right half: Kinetic Typography + Brand Reveal + Rising Phone Platform */}
      <Depth z={1.06}>
        {/* Beat 1 (frame 0..71): "Your campus moves fast." */}
        {frame < 72 && (
          <div
            style={{
              position: "absolute",
              left: 964,
              top: 310,
              width: 850,
              opacity: beat1Opacity,
              transform: `translateY(${beat1Y.toFixed(2)}px)`,
              fontFamily: THEME.fonts.sans,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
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
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: THEME.colors.primary,
                }}
              >
                THE NEW STANDARD
              </span>
            </div>

            <Title
              text={"Your campus\nmoves fast."}
              exit="none"
              style={{
                fontSize: 84,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.038em",
                color: THEME.colors.textOnLight,
              }}
            />

            <div
              style={{
                marginTop: 28,
                fontSize: 28,
                fontWeight: 500,
                color: THEME.colors.textMutedOnLight,
                letterSpacing: "-0.02em",
                lineHeight: 1.38,
                maxWidth: 680,
              }}
            >
              Your school portal shouldn&apos;t hold you back.
            </div>
          </div>
        )}

        {/* Beat 2 (frame 72..end): Logo spring + "Meet CDM Portal" */}
        {frame >= 72 && (
          <div
            style={{
              position: "absolute",
              left: 964,
              top: 112,
              width: 860,
              fontFamily: THEME.fonts.sans,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {/* 112px rounded-3xl CDM Portal App Icon */}
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 26,
                  overflow: "hidden",
                  boxShadow:
                    "0 24px 48px -10px rgba(37, 99, 235, 0.34), 0 8px 20px -4px rgba(15, 23, 42, 0.16)",
                  border: "2px solid #FFFFFF",
                  opacity: logoOpacity,
                  transform: `scale(${(0.68 + 0.32 * logoSpring).toFixed(4)}) translateY(${((1 - logoSpring) * 20).toFixed(2)}px)`,
                  flexShrink: 0,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Img
                  src={staticFile("images/cdm-logo.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: THEME.colors.primary,
                    marginBottom: 8,
                    opacity: logoOpacity,
                  }}
                >
                  INTRODUCING
                </div>
                <Title
                  text={"Meet\nCDM Portal."}
                  enterAt={75}
                  lineStagger={4}
                  wordStagger={2}
                  rise={14}
                  style={{
                    fontSize: 78,
                    fontWeight: 800,
                    lineHeight: 1.0,
                    letterSpacing: "-0.04em",
                    color: THEME.colors.textOnLight,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                marginTop: 22,
                fontSize: 22,
                fontWeight: 500,
                color: THEME.colors.textMutedOnLight,
                letterSpacing: "-0.015em",
                opacity: subOpacity,
                transform: `translateY(${subY.toFixed(2)}px)`,
              }}
            >
              One pocket-sized portal built for speed, clarity, and campus life.
            </div>
          </div>
        )}
      </Depth>

      {/* Compact floating PhoneFrame preview rising smoothly from bottom-right */}
      {frame >= 78 && (
        <Depth z={1.03}>
          <div
            style={{
              position: "absolute",
              left: 1110,
              top: 300,
              opacity: phoneOpacity,
              fontFamily: THEME.fonts.sans,
            }}
          >
            {/* Contextual subtle feature tags flanking the rising phone */}
            <div
              style={{
                position: "absolute",
                left: -135,
                top: 280,
                padding: "12px 18px",
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                border: `1px solid ${THEME.colors.borderLight}`,
                boxShadow: "0 18px 40px rgba(15, 23, 42, 0.1)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                transform: `translateY(${(phoneRiseY * 0.65).toFixed(2)}px)`,
                zIndex: 20,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: THEME.colors.emerald,
                }}
              />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: THEME.colors.textOnLight }}>
                  All-in-One Hub
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "#64748B" }}>
                  Schedule • GPA • ID
                </div>
              </div>
            </div>

            <PhoneFrame
              activeTab="schedule"
              showBottomNav
              showHeader
              scale={0.74}
              rotateY={-10}
              rotateX={2}
              translateY={phoneRiseY}
            >
              <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 11 }}>
                {/* Welcome banner inside preview phone */}
                <div
                  style={{
                    padding: "13px 14px",
                    borderRadius: 16,
                    background: "linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)",
                    color: "#FFFFFF",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85, letterSpacing: "0.04em" }}>
                    GOOD MORNING, MAYA
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 800, marginTop: 3, letterSpacing: "-0.02em" }}>
                    3 Classes Today
                  </div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, opacity: 0.9, marginTop: 4 }}>
                    All accounts cleared • 3.92 GPA
                  </div>
                </div>

                {/* Quick schedule card preview */}
                <div
                  style={{
                    padding: "13px 14px",
                    borderRadius: 16,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: "#2563EB" }}>UP NEXT • 09:00 AM</span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: "#D97706",
                        backgroundColor: "#FEF3C7",
                        padding: "3px 8px",
                        borderRadius: 999,
                      }}
                    >
                      Room Updated
                    </span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", marginTop: 6 }}>
                    CS 301 Data Structures
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#475569", marginTop: 3 }}>
                    Innovation Lab 2B • Prof. Cruz
                  </div>
                </div>

                {/* Quick status tiles */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: 14,
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#64748B" }}>ATTENDANCE</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: "#10B981", marginTop: 4 }}>98%</div>
                  </div>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: 14,
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#64748B" }}>CAMPUS PASS</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", marginTop: 7 }}>Active</div>
                  </div>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </Depth>
      )}
    </Stage>
  );
};
