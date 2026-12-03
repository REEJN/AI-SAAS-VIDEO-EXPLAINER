import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TouchPointer } from "../components/Cursor";
import { PhoneFrame } from "../components/PhoneFrame";
import { AnimatedCounter, PopIn } from "../components/Primitives";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { easings } from "../easings";
import { THEME } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

interface CourseRow {
  code: string;
  name: string;
  pct: number;
  grade: string;
  accent: string;
  startFrame: number;
}

const COURSES: CourseRow[] = [
  { code: "CS 320", name: "Algorithms", pct: 96, grade: "A", accent: "#2563EB", startFrame: 24 },
  { code: "MATH 210", name: "Calculus II", pct: 92, grade: "A-", accent: "#4F46E5", startFrame: 32 },
  { code: "DES 240", name: "UX Studio", pct: 98, grade: "A+", accent: "#06B6D4", startFrame: 40 },
];

export const Scene4Grades: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle floating lift on the phone while camera glides
  const floatY = Math.sin(frame / 26) * 3.5;

  // GPA Ring animation (0.00 -> 3.92 out of 4.00)
  const gpaP = interpolate(frame, [10, 62], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const targetRatio = 3.92 / 4.0;
  const strokeDashoffset = circumference * (1 - targetRatio * gpaP);

  // Parent Sync toggle state at frame 95
  const syncTapFrame = 95;
  const syncProgress = interpolate(frame, [syncTapFrame, syncTapFrame + 10], [0, 1], {
    ...clamp,
    easing: easings.snappy,
  });
  const isSynced = frame >= syncTapFrame;

  const toastSpring =
    frame < syncTapFrame + 4
      ? 0
      : spring({
          frame: frame - (syncTapFrame + 4),
          fps,
          config: { damping: 14, stiffness: 190, mass: 0.8 },
        });

  // Right photo gentle ken-burns settle
  const photoScale = interpolate(frame, [0, duration], [1.06, 1.0], clamp);

  return (
    <Stage
      duration={duration}
      background={THEME.colors.daylightBg}
      enter={{ kind: "whip-left" }}
      exit={{ kind: "whip-right" }}
      camera={[
        { frame: 0, scale: 1, x: 0, y: 0 },
        { frame: duration, scale: 1.022, x: -12, y: 0 },
      ]}
    >
      {/* Subtle architectural background wash */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 22% 52%, rgba(37, 99, 235, 0.08) 0%, rgba(6, 182, 212, 0.04) 36%, rgba(248, 250, 252, 0) 68%)",
        }}
      />

      {/* LEFT: Phone Mockup */}
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 134 + floatY,
        }}
      >
        <PhoneFrame activeTab="grades" rotateY={9} scale={1.05}>
          <div
            style={{
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              height: "100%",
              boxSizing: "border-box",
              position: "relative",
              fontFamily: THEME.fonts.sans,
            }}
          >
            {/* GPA & Attendance Summary Card */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: "14px 16px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 8px 22px -6px rgba(15, 23, 42, 0.08)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              {/* Circular SVG GPA Ring */}
              <div style={{ position: "relative", width: 102, height: 102, flexShrink: 0 }}>
                <svg width="102" height="102" viewBox="0 0 102 102" style={{ transform: "rotate(-90deg)" }}>
                  <defs>
                    <linearGradient id="gpaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                  <circle cx="51" cy="51" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="9" />
                  <circle
                    cx="51"
                    cy="51"
                    r={radius}
                    fill="none"
                    stroke="url(#gpaRingGrad)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AnimatedCounter
                    from={0}
                    to={3.92}
                    startFrame={10}
                    duration={52}
                    decimals={2}
                    style={{
                      fontSize: 21,
                      fontWeight: 800,
                      color: THEME.colors.textOnLight,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  />
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#64748B", marginTop: 3, letterSpacing: "0.04em" }}>
                    GPA
                  </span>
                </div>
              </div>

              {/* Attendance Streak & Standing */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Fall Term Standing
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                  Dean&apos;s Honor List
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    backgroundColor: "#ECFDF5",
                    border: "1px solid #A7F3D0",
                    borderRadius: 999,
                    padding: "4px 9px",
                    alignSelf: "flex-start",
                    marginTop: 2,
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#10B981" }} />
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: "#047857", fontVariantNumeric: "tabular-nums" }}>
                    98.4% Attendance Streak
                  </span>
                </div>
              </div>
            </div>

            {/* Course Grade Bars */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: "14px 16px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 6px 18px -6px rgba(15, 23, 42, 0.06)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12.5, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.01em" }}>
                  Live Coursework
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B" }}>Updated now</span>
              </div>

              {COURSES.map((c) => {
                const barP = interpolate(frame, [c.startFrame, c.startFrame + 34], [0, 1], {
                  ...clamp,
                  easing: easings.slowInLand,
                });
                const widthPct = c.pct * barP;
                const displayPct = Math.round(widthPct);
                return (
                  <div key={c.code} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{c.name}</span>
                        <span style={{ fontSize: 10, fontWeight: 600, color: "#64748B" }}>{c.code}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#334155",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {displayPct}%
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 800,
                            color: c.accent,
                            backgroundColor: "#EFF6FF",
                            padding: "2px 7px",
                            borderRadius: 6,
                          }}
                        >
                          {c.grade}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        height: 8,
                        width: "100%",
                        backgroundColor: "#F1F5F9",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${widthPct.toFixed(2)}%`,
                          borderRadius: 999,
                          background: `linear-gradient(90deg, ${c.accent} 0%, #06B6D4 100%)`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Upcoming Deadline Mini Pill */}
            <div
              style={{
                backgroundColor: "#F1F5F9",
                borderRadius: 14,
                padding: "9px 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#F59E0B",
                  }}
                />
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "#1E293B" }}>
                  Next: Algorithms Lab 4
                </span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>Thu • 11:59 PM</span>
            </div>

            {/* Parent Sync Toggle Card (Target at ~ y: 454, x: 318 inside Screen Body) */}
            <div
              style={{
                height: 62,
                backgroundColor: "#FFFFFF",
                borderRadius: 18,
                padding: "0 16px",
                border: isSynced ? "1.5px solid #10B981" : "1px solid #E2E8F0",
                boxShadow: isSynced
                  ? "0 10px 24px -8px rgba(16, 185, 129, 0.25)"
                  : "0 6px 16px -6px rgba(15, 23, 42, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>Parent Sync</span>
                <span style={{ fontSize: 11, fontWeight: 500, color: "#64748B" }}>
                  {isSynced ? "Live weekly & grade alerts active" : "Share grades & attendance"}
                </span>
              </div>

              {/* Animated iOS-style Toggle */}
              <div
                style={{
                  width: 48,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: isSynced ? "#10B981" : "#CBD5E1",
                  padding: 3,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 2px 6px rgba(15, 23, 42, 0.22)",
                    transform: `translateX(${(syncProgress * 20).toFixed(2)}px)`,
                  }}
                />
              </div>
            </div>

            {/* Crisp Toast on Sync */}
            {frame >= syncTapFrame + 4 && (
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  right: 18,
                  bottom: 14,
                  backgroundColor: "#0F172A",
                  color: "#FFFFFF",
                  borderRadius: 14,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 14px 30px rgba(2, 6, 23, 0.32)",
                  transform: `translateY(${((1 - toastSpring) * 28).toFixed(2)}px) scale(${(0.94 + 0.06 * toastSpring).toFixed(4)})`,
                  opacity: interpolate(frame, [syncTapFrame + 4, syncTapFrame + 10], [0, 1], clamp),
                  zIndex: 50,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: "#10B981",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "-0.01em" }}>
                    Synced with Parent Portal
                  </span>
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 600, color: "#34D399" }}>Live</span>
              </div>
            )}

            {/* TouchPointer tapping Parent Sync Toggle at frame 95 */}
            {frame >= 64 && frame <= 148 && (
              <TouchPointer
                mode="touch"
                color="#2563EB"
                tapFrames={[95]}
                keypoints={[
                  { frame: 64, x: 245, y: 530, scale: 0.9 },
                  { frame: 89, x: 318, y: 422, scale: 1 },
                  { frame: 95, x: 318, y: 422, scale: 1 },
                  { frame: 148, x: 318, y: 422, scale: 1 },
                ]}
              />
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* RIGHT: Bold Typography + Lifestyle Photo + Parent View Badge */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 730,
            top: 138,
            width: 1020,
            display: "flex",
            flexDirection: "column",
            fontFamily: THEME.fonts.sans,
          }}
        >
          <PopIn startFrame={4} fromY={14} fromScale={0.96} style={{ alignSelf: "flex-start", marginBottom: 16 }}>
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
              Academics &amp; Parent Sync
            </div>
          </PopIn>

          <Title
            text={"Real-time grades.\nZero guesswork."}
            enterAt={8}
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#0F172A",
              fontFamily: THEME.fonts.sans,
            }}
          />

          <PopIn startFrame={16} fromY={16} fromScale={0.98} style={{ marginTop: 18, marginBottom: 32 }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: "#475569",
                lineHeight: 1.45,
                maxWidth: 740,
              }}
            >
              Live GPA tracking, attendance streaks, and upcoming deadlines—kept effortlessly in sync with family.
            </div>
          </PopIn>

          {/* Rounded Lifestyle Photo Card */}
          <PopIn startFrame={12} fromY={28} fromScale={0.96}>
            <div style={{ position: "relative", width: 820, height: 420 }}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 28,
                  overflow: "hidden",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  boxShadow: "0 28px 60px -18px rgba(15, 23, 42, 0.22)",
                  backgroundColor: "#E2E8F0",
                }}
              >
                <Img
                  src={staticFile("images/student-phone.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${photoScale.toFixed(4)})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(15, 23, 42, 0) 55%, rgba(15, 23, 42, 0.36) 100%)",
                  }}
                />
              </div>

              {/* Floating Parent View Glass/White Badge */}
              <PopIn
                startFrame={26}
                fromY={18}
                fromScale={0.94}
                style={{
                  position: "absolute",
                  left: 28,
                  bottom: 24,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    backgroundColor: "rgba(255, 255, 255, 0.94)",
                    backdropFilter: "blur(14px)",
                    borderRadius: 20,
                    padding: "12px 20px 12px 14px",
                    border: isSynced ? "1.5px solid #10B981" : "1px solid rgba(255, 255, 255, 0.85)",
                    boxShadow: "0 18px 40px -10px rgba(15, 23, 42, 0.28)",
                  }}
                >
                  <Img
                    src={staticFile("images/avatar-student-1.jpg")}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #2563EB",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, fontWeight: 800, color: "#2563EB", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                        Parent View
                      </span>
                      <div
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          backgroundColor: isSynced ? "#10B981" : "#94A3B8",
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.015em" }}>
                      Maya&apos;s Progress • Updated 2m ago
                    </span>
                  </div>
                </div>
              </PopIn>
            </div>
          </PopIn>
        </div>
      </Depth>
    </Stage>
  );
};
