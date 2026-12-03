import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TouchPointer } from "../components/Cursor";
import { PhoneFrame } from "../components/PhoneFrame";
import { PopIn } from "../components/Primitives";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { THEME } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene6Connect: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle floating lift on the phone
  const floatY = Math.sin(frame / 28) * 3.5;

  // Announcement banner drop at frame 25
  const bannerStart = 25;
  const bannerSpring =
    frame < bannerStart
      ? 0
      : spring({
          frame: frame - bannerStart,
          fps,
          config: { damping: 14, stiffness: 190, mass: 0.85 },
        });
  const bannerY = (1 - bannerSpring) * -76;
  const bannerOpacity = interpolate(frame, [bannerStart, bannerStart + 6], [0, 1], clamp);

  // Student reply bubble slides in at frame 60
  const replyStart = 60;
  const replySpring =
    frame < replyStart
      ? 0
      : spring({
          frame: frame - replyStart,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.85 },
        });
  const replyOpacity = interpolate(frame, [replyStart, replyStart + 6], [0, 1], clamp);

  // RSVP tap at frame 115
  const rsvpTapFrame = 115;
  const isRsvped = frame >= rsvpTapFrame;
  const rsvpBtnScale =
    frame >= rsvpTapFrame - 2 && frame <= rsvpTapFrame + 8
      ? interpolate(frame, [rsvpTapFrame - 2, rsvpTapFrame, rsvpTapFrame + 8], [1, 0.93, 1], clamp)
      : 1;

  // Subtle editorial collage ken-burns motion
  const photoZoom = interpolate(frame, [0, duration], [1.05, 1.0], clamp);

  return (
    <Stage
      duration={duration}
      background={THEME.colors.daylightBg}
      enter={{ kind: "pull-back", from: 1.35, blur: 3 }}
      exit={{ kind: "whip-left" }}
      camera={[
        { frame: 0, scale: 1 },
        { frame: duration, scale: 1.022 },
      ]}
    >
      {/* Ambient daylight blue wash */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 75% 48%, rgba(37, 99, 235, 0.08) 0%, rgba(6, 182, 212, 0.04) 36%, rgba(248, 250, 252, 0) 68%)",
        }}
      />

      {/* LEFT COLUMN: Title + 2-Photo Editorial Collage with Depth z=1.08 parallax */}
      <div
        style={{
          position: "absolute",
          left: 145,
          top: 132,
          width: 920,
          fontFamily: THEME.fonts.sans,
        }}
      >
        <PopIn startFrame={10} fromY={14} fromScale={0.96} style={{ marginBottom: 14 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 14px",
              borderRadius: 999,
              backgroundColor: "#EFF6FF",
              border: "1px solid #BFDBFE",
              color: "#2563EB",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#2563EB" }} />
            Campus Connect
          </div>
        </PopIn>

        <Title
          text={"One hub for\nevery voice."}
          enterAt={14}
          style={{
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: "#0F172A",
            fontFamily: THEME.fonts.sans,
          }}
        />

        <PopIn startFrame={22} fromY={16} fromScale={0.98} style={{ marginTop: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 500, color: "#475569", lineHeight: 1.45, maxWidth: 680 }}>
            Direct faculty threads, instant campus announcements, and one-tap event RSVPs.
          </div>
        </PopIn>
      </div>

      {/* 2-Photo Editorial Collage on Depth z=1.08 parallax plane */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 145,
            top: 472,
            width: 890,
            height: 455,
            fontFamily: THEME.fonts.sans,
          }}
        >
          {/* Primary Collage Photo: students-walking.jpg */}
          <PopIn
            startFrame={18}
            fromY={26}
            fromScale={0.96}
            style={{ position: "absolute", left: 0, top: 0, width: 540, height: 375 }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 26,
                overflow: "hidden",
                border: "4px solid #FFFFFF",
                boxShadow: "0 24px 52px -14px rgba(15, 23, 42, 0.2)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile("images/students-walking.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${photoZoom.toFixed(4)})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  bottom: 18,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  padding: "7px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#0F172A",
                  boxShadow: "0 6px 18px rgba(15, 23, 42, 0.16)",
                }}
              >
                Main Quad • STEM Fair 3 PM
              </div>
            </div>
          </PopIn>

          {/* Overlapping Secondary Collage Photo: library-study.jpg */}
          <PopIn
            startFrame={26}
            fromY={28}
            fromScale={0.95}
            style={{ position: "absolute", left: 430, top: 110, width: 445, height: 330 }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 26,
                overflow: "hidden",
                border: "5px solid #FFFFFF",
                boxShadow: "0 26px 56px -14px rgba(15, 23, 42, 0.24)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile("images/library-study.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${photoZoom.toFixed(4)})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  bottom: 16,
                  backgroundColor: "rgba(15, 23, 42, 0.86)",
                  padding: "7px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                Collaborative Study Commons
              </div>
            </div>
          </PopIn>
        </div>
      </Depth>

      {/* RIGHT COLUMN: Phone Mockup */}
      <div
        style={{
          position: "absolute",
          left: 1265,
          top: 134 + floatY,
        }}
      >
        <PhoneFrame activeTab="connect" rotateY={-8} scale={1.05}>
          <div
            style={{
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 11,
              height: "100%",
              boxSizing: "border-box",
              position: "relative",
              fontFamily: THEME.fonts.sans,
            }}
          >
            {/* Live Push Announcement Banner dropping at frame 25 */}
            <div
              style={{
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                borderRadius: 16,
                padding: "10px 13px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 12px 26px -6px rgba(15, 23, 42, 0.35)",
                transform: `translateY(${bannerY.toFixed(2)}px)`,
                opacity: bannerOpacity,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  background: "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#38BDF8", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Campus Alert • Just now
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.25 }}>
                  STEM Fair opens at 3 PM • Main Quad
                </span>
              </div>
            </div>

            {/* Direct Faculty Chat Thread */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: "13px 14px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 8px 20px -6px rgba(15, 23, 42, 0.06)",
                display: "flex",
                flexDirection: "column",
                gap: 11,
              }}
            >
              {/* Faculty Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 9,
                  borderBottom: "1px solid #F1F5F9",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <Img
                    src={staticFile("images/avatar-prof.jpg")}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "1.5px solid #2563EB",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "#0F172A" }}>Dr. Elena Rostova</span>
                    <span style={{ fontSize: 10.5, fontWeight: 600, color: "#10B981" }}>Faculty • Online</span>
                  </div>
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 600, color: "#64748B" }}>CS 320</span>
              </div>

              {/* Faculty Bubble */}
              <PopIn startFrame={12} fromY={12} fromScale={0.96}>
                <div
                  style={{
                    backgroundColor: "#F1F5F9",
                    color: "#0F172A",
                    borderRadius: "14px 14px 14px 4px",
                    padding: "10px 12px",
                    fontSize: 12.5,
                    fontWeight: 500,
                    lineHeight: 1.38,
                    maxWidth: "88%",
                  }}
                >
                  Office hours moved to 2:30 PM — bring your prototype!
                </div>
              </PopIn>

              {/* Student Reply Bubble sliding in at frame 60 */}
              <div
                style={{
                  alignSelf: "flex-end",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 3,
                  transform: `translateY(${((1 - replySpring) * 18).toFixed(2)}px) scale(${(0.92 + 0.08 * replySpring).toFixed(4)})`,
                  opacity: replyOpacity,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#2563EB",
                    color: "#FFFFFF",
                    borderRadius: "14px 14px 4px 14px",
                    padding: "9px 13px",
                    fontSize: 12.5,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    boxShadow: "0 6px 16px -4px rgba(37, 99, 235, 0.35)",
                  }}
                >
                  Thanks Dr. R! On my way.
                </div>
                <span style={{ fontSize: 9.5, fontWeight: 600, color: "#64748B" }}>Delivered</span>
              </div>
            </div>

            {/* Campus Event RSVP Card */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: "13px 14px",
                border: isRsvped ? "1.5px solid #10B981" : "1px solid #E2E8F0",
                boxShadow: "0 8px 20px -6px rgba(15, 23, 42, 0.07)",
                display: "flex",
                flexDirection: "column",
                gap: 11,
                flex: 1,
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <Img
                  src={staticFile("images/library-study.jpg")}
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Featured Event
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                    Spring STEM Showcase
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B" }}>
                    Today • 3:00 PM • {isRsvped ? "143" : "142"} going
                  </span>
                </div>
              </div>

              {/* Event venue & attendee stack */}
              <div
                style={{
                  backgroundColor: "#F8FAFC",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 600, color: "#475569" }}>
                  Engineering Atrium • 24 Live Demos
                </span>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Img src={staticFile("images/avatar-student-1.jpg")} style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover", border: "1.5px solid #FFFFFF" }} />
                  <Img src={staticFile("images/avatar-student-2.jpg")} style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover", border: "1.5px solid #FFFFFF", marginLeft: -6 }} />
                  <Img src={staticFile("images/avatar-prof.jpg")} style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover", border: "1.5px solid #FFFFFF", marginLeft: -6 }} />
                </div>
              </div>

              {/* RSVP Button (Target at ~ y: 538, x: 187 inside Screen Body) */}
              <div
                style={{
                  height: 44,
                  borderRadius: 13,
                  backgroundColor: isRsvped ? "#10B981" : "#EFF6FF",
                  border: isRsvped ? "none" : "1.5px solid #2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  transform: `scale(${rsvpBtnScale.toFixed(4)})`,
                  boxShadow: isRsvped ? "0 10px 22px -6px rgba(16, 185, 129, 0.45)" : "none",
                }}
              >
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 800,
                    color: isRsvped ? "#FFFFFF" : "#2563EB",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {isRsvped ? "RSVP Going ✓" : "RSVP Going"}
                </span>
              </div>
            </div>

            {/* TouchPointer glides onto RSVP Going and taps at frame 115, fading cleanly by frame 128 */}
            {frame >= 86 && frame <= 130 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  opacity: interpolate(frame, [120, 129], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}
              >
                <TouchPointer
                  mode="touch"
                  color={isRsvped ? "#10B981" : "#2563EB"}
                  tapFrames={[115]}
                  keypoints={[
                    { frame: 86, x: 255, y: 595, scale: 0.9 },
                    { frame: 110, x: 187, y: 570, scale: 1 },
                    { frame: 115, x: 187, y: 570, scale: 1 },
                    { frame: 130, x: 187, y: 570, scale: 1 },
                  ]}
                />
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </Stage>
  );
};
