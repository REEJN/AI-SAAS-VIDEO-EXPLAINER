import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TouchPointer } from "../components/Cursor";
import { PhoneFrame } from "../components/PhoneFrame";
import { PopIn } from "../components/Primitives";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { easings } from "../easings";
import { THEME } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Deterministic 11x11 QR matrix pattern (1 = dark module, 0 = white module)
const QR_MATRIX: number[][] = [
  [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0],
  [1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1],
  [0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0],
  [1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1],
  [1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0],
];

export const Scene5Pass: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tapFrame = 75;
  const sweepStart = 78;
  const sweepEnd = 130;

  const isAuthorizing = frame >= sweepStart && frame < sweepEnd;
  const isCleared = frame >= sweepEnd;

  // Sweep progress 0 -> 1 from frame 78 to 130
  const sweepP = interpolate(frame, [sweepStart, sweepEnd], [0, 1], {
    ...clamp,
    easing: easings.soft,
  });

  // Button press scale at tap frame 75
  const btnPress =
    frame >= tapFrame - 2 && frame <= tapFrame + 7
      ? interpolate(frame, [tapFrame - 2, tapFrame, tapFrame + 7], [1, 0.95, 1], clamp)
      : 1;

  // Cleared card spring burst at frame 130
  const clearedSpring =
    frame < sweepEnd
      ? 0
      : spring({
          frame: frame - sweepEnd,
          fps,
          config: { damping: 13, stiffness: 190, mass: 0.8 },
        });

  // Checkmark SVG stroke animation (frame 132 -> 148)
  const checkDraw = interpolate(frame, [sweepEnd + 2, sweepEnd + 18], [0, 1], {
    ...clamp,
    easing: easings.maskReveal,
  });

  // Live 4.0-second timer pill readout
  const elapsedSec = frame < sweepStart ? 0 : sweepP * 4.0;

  // Subtle ID card shimmer sheen across cobalt card
  const sheenX = interpolate(frame, [10, 95], [-160, 420], clamp);

  return (
    <Stage
      duration={duration}
      background={THEME.colors.pureWhite}
      enter={{ kind: "whip-right" }}
      exit={{ kind: "push", from: 1.5 }}
      camera={[
        { frame: 0, scale: 1 },
        { frame: duration - 12, scale: 1.03 },
      ]}
    >
      {/* Subtle architectural spotlight behind centered phone */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.06) 0%, rgba(255, 255, 255, 0) 56%)",
        }}
      />

      {/* LEFT FLANK: Kinetic Title */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 346,
            width: 530,
            fontFamily: THEME.fonts.sans,
          }}
        >
          <PopIn startFrame={6} fromY={14} fromScale={0.96} style={{ marginBottom: 16 }}>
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
              Digital ID &amp; Tuition
            </div>
          </PopIn>

          <Title
            text={"Skip the line\nforever."}
            enterAt={10}
            dissolveLead={15}
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#0F172A",
              fontFamily: THEME.fonts.sans,
            }}
          />

          <PopIn startFrame={18} fromY={16} fromScale={0.98} style={{ marginTop: 18 }}>
            <div style={{ fontSize: 21, fontWeight: 500, color: "#475569", lineHeight: 1.45, maxWidth: 460 }}>
              Verified student pass and instant registrar clearance—right from your pocket.
            </div>
          </PopIn>
        </div>
      </Depth>

      {/* CENTER: Hero Phone Mockup */}
      <div
        style={{
          position: "absolute",
          left: (1920 - THEME.phone.width) / 2,
          top: (1080 - THEME.phone.height) / 2,
        }}
      >
        <PhoneFrame activeTab="pass" rotateY={0} scale={1.08}>
          <div
            style={{
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              height: "100%",
              boxSizing: "border-box",
              position: "relative",
              fontFamily: THEME.fonts.sans,
            }}
          >
            {/* Top Half: Digital Campus ID Card */}
            <div
              style={{
                borderRadius: 22,
                padding: "16px 16px 15px",
                background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 55%, #4F46E5 100%)",
                color: "#FFFFFF",
                boxShadow: "0 18px 36px -10px rgba(37, 99, 235, 0.42)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {/* Glass reflection sheen */}
              <div
                style={{
                  position: "absolute",
                  top: -40,
                  left: sheenX,
                  width: 90,
                  height: 260,
                  background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%)",
                  transform: "rotate(22deg)",
                  pointerEvents: "none",
                }}
              />

              {/* ID Card Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", opacity: 0.9 }}>
                  DIGITAL CAMPUS ID
                </span>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    backgroundColor: "rgba(255,255,255,0.16)",
                    padding: "3px 8px",
                    borderRadius: 999,
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#34D399" }} />
                  <span style={{ fontSize: 10, fontWeight: 700 }}>ACTIVE</span>
                </div>
              </div>

              {/* Avatar + Details + Deterministic SVG QR */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <Img
                    src={staticFile("images/avatar-student-1.jpg")}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      objectFit: "cover",
                      border: "2px solid rgba(255,255,255,0.7)",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                      Maya Chen
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.88, fontFamily: THEME.fonts.mono }}>
                      ID #CDM-2026-841
                    </span>
                    <span style={{ fontSize: 10.5, fontWeight: 600, opacity: 0.78 }}>
                      Computer Science • Fall &apos;26
                    </span>
                  </div>
                </div>

                {/* Deterministic SVG QR Matrix */}
                <div
                  style={{
                    width: 62,
                    height: 62,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 11,
                    padding: 5,
                    boxSizing: "border-box",
                    flexShrink: 0,
                  }}
                >
                  <svg width="52" height="52" viewBox="0 0 11 11" shapeRendering="crispEdges">
                    {QR_MATRIX.map((row, rIdx) =>
                      row.map((cell, cIdx) =>
                        cell === 1 ? (
                          <rect key={`${rIdx}-${cIdx}`} x={cIdx} y={rIdx} width={1} height={1} fill="#0F172A" />
                        ) : null
                      )
                    )}
                  </svg>
                </div>
              </div>

              {/* Card footer strip */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 8,
                  borderTop: "1px solid rgba(255,255,255,0.18)",
                  fontSize: 10.5,
                  fontWeight: 600,
                  opacity: 0.9,
                }}
              >
                <span>Library &amp; Dining Access</span>
                <span>Tap NFC Ready</span>
              </div>
            </div>

            {/* Bottom Half: Tuition Clearance Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFFFF",
                borderRadius: 22,
                padding: "18px 16px",
                border: isCleared ? "1.5px solid #10B981" : "1px solid #E2E8F0",
                boxShadow: "0 10px 26px -8px rgba(15, 23, 42, 0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Fall Tuition Balance
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: isCleared ? "#047857" : "#D97706",
                      backgroundColor: isCleared ? "#ECFDF5" : "#FEF3C7",
                      padding: "3px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {isCleared ? "Verified" : "Due Oct 15"}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: isCleared ? "#059669" : "#0F172A",
                    letterSpacing: "-0.03em",
                    marginTop: 6,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isCleared ? "$0.00" : "$1,420.00"}
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, color: "#64748B", marginTop: 2 }}>
                  {isCleared ? "Paid in full • Instant Bursar Sync" : "University Bursar • Instant Clearance"}
                </div>

                {/* Itemized Ledger Breakdown */}
                <div
                  style={{
                    marginTop: 14,
                    paddingTop: 12,
                    borderTop: "1px solid #F1F5F9",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}>
                    <span style={{ color: "#64748B", fontWeight: 500 }}>Tuition &amp; Lab Access</span>
                    <span style={{ color: "#0F172A", fontWeight: 700, fontFamily: THEME.fonts.mono }}>$1,340.00</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}>
                    <span style={{ color: "#64748B", fontWeight: 500 }}>Campus Transit &amp; ID</span>
                    <span style={{ color: "#0F172A", fontWeight: 700, fontFamily: THEME.fonts.mono }}>$80.00</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}>
                    <span style={{ color: "#64748B", fontWeight: 500 }}>Registrar Hold Status</span>
                    <span style={{ color: isCleared ? "#059669" : "#D97706", fontWeight: 700 }}>
                      {isCleared ? "Released ✓" : "Pending Payment"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Area: Button -> Progress Sweep -> Emerald Cleared Card */}
              {!isCleared ? (
                <div
                  style={{
                    height: 54,
                    borderRadius: 16,
                    backgroundColor: isAuthorizing ? "#EFF6FF" : "#2563EB",
                    border: isAuthorizing ? "1.5px solid #2563EB" : "none",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${btnPress.toFixed(4)})`,
                    boxShadow: isAuthorizing ? "none" : "0 12px 24px -6px rgba(37, 99, 235, 0.45)",
                  }}
                >
                  {isAuthorizing && (
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${(sweepP * 100).toFixed(2)}%`,
                        background: "linear-gradient(90deg, #2563EB 0%, #06B6D4 100%)",
                      }}
                    />
                  )}
                  <span
                    style={{
                      position: "relative",
                      zIndex: 2,
                      fontSize: 14.5,
                      fontWeight: 800,
                      color: isAuthorizing ? (sweepP > 0.42 ? "#FFFFFF" : "#1E40AF") : "#FFFFFF",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {isAuthorizing ? `Clearing... ${Math.round(sweepP * 100)}%` : "One-Tap Clear & Pay"}
                  </span>
                </div>
              ) : (
                <div
                  style={{
                    borderRadius: 16,
                    backgroundColor: "#10B981",
                    padding: "14px 16px",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transform: `scale(${(0.9 + 0.1 * clearedSpring).toFixed(4)})`,
                    boxShadow: "0 14px 28px -8px rgba(16, 185, 129, 0.5)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: "rgba(255,255,255,0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path
                          d="M5 13l4 4L19 7"
                          strokeDasharray={24}
                          strokeDashoffset={24 * (1 - checkDraw)}
                        />
                      </svg>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 800, letterSpacing: "0.01em" }}>
                        CLEARED • Receipt #8821
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.92 }}>
                        $1,420.00 verified instantly
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* TouchPointer glides onto One-Tap Clear & Pay and taps at frame 75 */}
            {frame >= 44 && frame <= 118 && (
              <TouchPointer
                mode="touch"
                color="#2563EB"
                tapFrames={[75]}
                keypoints={[
                  { frame: 44, x: 265, y: 595, scale: 0.9 },
                  { frame: 69, x: 187, y: 558, scale: 1 },
                  { frame: 75, x: 187, y: 558, scale: 1 },
                  { frame: 118, x: 187, y: 558, scale: 1 },
                ]}
              />
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* RIGHT FLANK: Live 4-Second Checkout Progress Pill */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 1295,
            top: 346,
            width: 510,
            fontFamily: THEME.fonts.sans,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <PopIn startFrame={16} fromY={18} fromScale={0.96}>
            <div
              style={{
                backgroundColor: isCleared ? "#ECFDF5" : "#F8FAFC",
                border: isCleared ? "2px solid #10B981" : "1.5px solid #E2E8F0",
                borderRadius: 24,
                padding: "22px 26px",
                boxShadow: isCleared
                  ? "0 20px 44px -12px rgba(16, 185, 129, 0.28)"
                  : "0 16px 36px -12px rgba(15, 23, 42, 0.08)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: isCleared ? "#047857" : "#64748B",
                  }}
                >
                  Clearance Timer
                </span>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: isCleared ? "#10B981" : isAuthorizing ? "#2563EB" : "#CBD5E1",
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: isCleared ? "#059669" : "#0F172A",
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.1,
                }}
              >
                {isCleared ? "4.0s Cleared ✓" : `${elapsedSec.toFixed(1)}s`}
              </div>

              {/* Progress Track */}
              <div
                style={{
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: isCleared ? "#A7F3D0" : "#E2E8F0",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(sweepP * 100).toFixed(2)}%`,
                    borderRadius: 999,
                    background: isCleared
                      ? "#10B981"
                      : "linear-gradient(90deg, #2563EB 0%, #06B6D4 100%)",
                  }}
                />
              </div>

              <div style={{ fontSize: 15, fontWeight: 600, color: isCleared ? "#065F46" : "#475569" }}>
                {isCleared
                  ? "Official receipt #8821 issued & archived"
                  : isAuthorizing
                  ? "Verifying student ID & bursar balance..."
                  : "Ready for one-tap verification"}
              </div>
            </div>
          </PopIn>

          {/* Compact 3-Step Verification Checklist */}
          <PopIn startFrame={24} fromY={18} fromScale={0.97}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingLeft: 6 }}>
              {[
                { label: "Digital Campus ID Active", done: frame >= 28 },
                { label: "One-Tap Tuition Authorization", done: frame >= sweepStart },
                { label: "Verified Bursar Receipt", done: isCleared },
              ].map((step) => (
                <div key={step.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: step.done ? "#10B981" : "#E2E8F0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={step.done ? "#FFFFFF" : "#94A3B8"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: step.done ? 700 : 500,
                      color: step.done ? "#0F172A" : "#64748B",
                    }}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </PopIn>
        </div>
      </Depth>
    </Stage>
  );
};
