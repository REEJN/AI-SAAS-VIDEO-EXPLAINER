import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { easings } from "../easings";
import { THEME } from "../theme";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type ChaosCardSpec = {
  id: string;
  startFrame: number;
  app: string;
  title: string;
  subtitle: string;
  time: string;
  accent: string;
  pillBg: string;
  pillText: string;
  baseRotate: number;
  top: number;
  left: number;
  width: number;
  iconKind: "mail" | "pdf" | "sms" | "lock";
};

const CHAOS_CARDS: ChaosCardSpec[] = [
  {
    id: "outlook",
    startFrame: 12,
    app: "OUTLOOK MAIL",
    title: "40 Unread — Registrar",
    subtitle: "FW: Updated Lab Assignments & Hold Notice...",
    time: "14m ago",
    accent: THEME.colors.primary,
    pillBg: "rgba(37, 99, 235, 0.16)",
    pillText: "#60A5FA",
    baseRotate: -2.4,
    top: 170,
    left: 1015,
    width: 560,
    iconKind: "mail",
  },
  {
    id: "pdf",
    startFrame: 28,
    app: "LEGACY PORTAL • PDF",
    title: "Tuition Hold PDF",
    subtitle: "FALL_2026_CLEARANCE_FORM_V4.pdf (3.8 MB)",
    time: "9m ago",
    accent: THEME.colors.amber,
    pillBg: "rgba(245, 158, 11, 0.16)",
    pillText: "#FBBF24",
    baseRotate: 1.9,
    top: 344,
    left: 1120,
    width: 545,
    iconKind: "pdf",
  },
  {
    id: "sms",
    startFrame: 46,
    app: "CLASS GROUP SMS",
    title: "Room 402 -> Lab 2B",
    subtitle: "Wait did CS 301 just get moved across campus?!",
    time: "5m ago",
    accent: THEME.colors.rose,
    pillBg: "rgba(244, 63, 94, 0.2)",
    pillText: "#FB7185",
    baseRotate: -1.6,
    top: 522,
    left: 990,
    width: 575,
    iconKind: "sms",
  },
  {
    id: "canvas",
    startFrame: 78,
    app: "SSO AUTHENTICATOR",
    title: "Login Expired",
    subtitle: "Session timed out. Re-enter student ID & 2FA code.",
    time: "Just now",
    accent: THEME.colors.rose,
    pillBg: "rgba(244, 63, 94, 0.22)",
    pillText: "#FDA4AF",
    baseRotate: 2.2,
    top: 702,
    left: 1088,
    width: 550,
    iconKind: "lock",
  },
];

const CardIcon: React.FC<{ kind: ChaosCardSpec["iconKind"]; color: string }> = ({ kind, color }) => {
  if (kind === "mail") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (kind === "pdf") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (kind === "sms") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M12 7v4M12 14h.01" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
};

export const Scene1Chaos: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 -> Beat 2 headline cross-transition around frame 82..95
  const beat1Opacity = interpolate(frame, [82, 92], [1, 0], CLAMP);
  const beat1Y = interpolate(frame, [82, 92], [0, -28], { ...CLAMP, easing: easings.soft });

  const alertPillSpring =
    frame < 95
      ? 0
      : spring({
          frame: frame - 95,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.8 },
        });
  const alertPillOpacity = interpolate(frame, [95, 102], [0, 1], CLAMP);

  // Deterministic urgency pulse on frames 105..135
  const shakeEnvelope =
    interpolate(frame, [105, 111], [0, 1], CLAMP) *
    interpolate(frame, [128, 136], [1, 0], CLAMP);

  const urgentGlowOpacity = interpolate(frame, [95, 115, 175], [0, 0.28, 0.38], CLAMP);

  // Top status counters visible from frame 0 so frame 0 is richly composed
  const unreadBounce = interpolate(frame, [0, 18], [0, 1], { ...CLAMP, easing: easings.slowInLand });

  return (
    <Stage
      duration={duration}
      background={THEME.colors.inkDark}
      enter={{ kind: "cut" }}
      exit={{ kind: "push", from: 1.6, frames: 10 }}
      origin="50% 50%"
      camera={[
        { frame: 0, scale: 1, x: 0, y: 0 },
        { frame: duration - 10, scale: 1.035, x: -14, y: -6 },
      ]}
    >
      {/* Far depth plane: desaturated moody campus building backdrop */}
      <Depth z={0.85}>
        <AbsoluteFill>
          <Img
            src={staticFile("images/campus-building.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.14,
              filter: "grayscale(100%) contrast(1.15)",
              transform: "scale(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 24% 48%, rgba(9, 13, 22, 0.35) 0%, rgba(9, 13, 22, 0.92) 76%)",
            }}
          />
        </AbsoluteFill>
      </Depth>

      {/* Architectural dark grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Ambient urgent crimson/amber glow on beat 2 */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 68% 52%, rgba(244, 63, 94, 0.26) 0%, rgba(245, 158, 11, 0.08) 38%, transparent 68%)",
          opacity: urgentGlowOpacity,
        }}
      />

      {/* Left editorial typography column */}
      <Depth z={1.08}>
        <div
          style={{
            position: "absolute",
            left: 112,
            top: 230,
            width: 820,
            fontFamily: THEME.fonts.sans,
          }}
        >
          {/* Frame 0 composed header pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              marginBottom: 34,
              transform: `translateY(${((1 - unreadBounce) * 8).toFixed(2)}px)`,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: frame >= 95 ? THEME.colors.rose : THEME.colors.amber,
                boxShadow: frame >= 95 ? "0 0 12px #F43F5E" : "0 0 10px #F59E0B",
              }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: THEME.colors.textMutedOnDark,
                textTransform: "uppercase",
              }}
            >
              Monday • 8:55 AM • 6 Open Tabs
            </span>
          </div>

          {/* Beat 1 Title: composed immediately on frame 0 */}
          {frame < 95 && (
            <div
              style={{
                opacity: beat1Opacity,
                transform: `translateY(${beat1Y.toFixed(2)}px)`,
              }}
            >
              <Title
                text={"Six apps.\nForty unread emails."}
                exit="none"
                style={{
                  fontSize: 104,
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                  color: "#FFFFFF",
                }}
              />
              <div
                style={{
                  marginTop: 32,
                  fontSize: 26,
                  fontWeight: 500,
                  color: THEME.colors.textMutedOnDark,
                  letterSpacing: "-0.015em",
                  lineHeight: 1.4,
                }}
              >
                Scattered portals, buried PDFs, and broken links before 9 AM.
              </div>
            </div>
          )}

          {/* Beat 2 Title + Alert Pill at frame 95 */}
          {frame >= 95 && (
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: "linear-gradient(90deg, rgba(244,63,94,0.22), rgba(245,158,11,0.18))",
                  border: "1px solid rgba(244, 63, 94, 0.55)",
                  marginBottom: 24,
                  opacity: alertPillOpacity,
                  transform: `scale(${(0.9 + 0.1 * alertPillSpring).toFixed(4)}) translateY(${((1 - alertPillSpring) * 14).toFixed(2)}px)`,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    backgroundColor: THEME.colors.rose,
                  }}
                />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: "#FDA4AF",
                  }}
                >
                  MISSED ALERT • CS 301
                </span>
              </div>

              <Title
                text={"Room changed.\n5 minutes ago."}
                enterAt={95}
                dissolveLead={15}
                lineStagger={5}
                wordStagger={3}
                rise={14}
                style={{
                  fontSize: 104,
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                  color: "#FFFFFF",
                }}
              />
            </div>
          )}
        </div>
      </Depth>

      {/* Right side: Anchor dock rail (frame 0 composed) + 4 staggered chaotic cards */}
      <Depth z={1.0}>
        {/* Subtle dark vertical chaos rail & counter visible at frame 0 */}
        <div
          style={{
            position: "absolute",
            left: 1030,
            top: 96,
            width: 590,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 20px",
            borderRadius: 16,
            backgroundColor: "rgba(17, 24, 39, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: THEME.colors.rose }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#E2E8F0", fontFamily: THEME.fonts.mono }}>
              NOTIFICATIONS_QUEUE
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#FDA4AF",
              backgroundColor: "rgba(244, 63, 94, 0.16)",
              padding: "4px 10px",
              borderRadius: 999,
              fontFamily: THEME.fonts.mono,
            }}
          >
            40+ UNREAD
          </span>
        </div>

        {/* 4 Staggered Chaos Notification Cards */}
        {CHAOS_CARDS.map((card, idx) => {
          const local = Math.max(0, frame - card.startFrame);
          const pop =
            frame < card.startFrame
              ? 0
              : spring({
                  frame: local,
                  fps,
                  config: { damping: 12, stiffness: 210, mass: 0.75 },
                });
          const opacity = interpolate(frame, [card.startFrame, card.startFrame + 5], [0, 1], CLAMP);

          // Deterministic tilt/shake on frames 105-135
          const phase = idx * 1.45;
          const shakeX = Math.sin(frame * 1.4 + phase) * 7.5 * shakeEnvelope;
          const shakeY = Math.cos(frame * 1.15 + phase) * 3.5 * shakeEnvelope;
          const shakeRot = Math.sin(frame * 1.65 + phase) * 1.65 * shakeEnvelope;

          // Subtle push-out highlight when Beat 2 hits
          const isUrgentCard = card.id === "sms" || card.id === "canvas";
          const borderHighlight =
            frame >= 95 && isUrgentCard ? "rgba(244, 63, 94, 0.52)" : "rgba(255, 255, 255, 0.12)";

          return (
            <div
              key={card.id}
              style={{
                position: "absolute",
                top: card.top,
                left: card.left,
                width: card.width,
                padding: "20px 24px",
                borderRadius: 22,
                backgroundColor: "rgba(17, 24, 39, 0.92)",
                border: `1.5px solid ${borderHighlight}`,
                boxShadow:
                  frame >= 95 && isUrgentCard
                    ? "0 26px 56px rgba(244, 63, 94, 0.18), 0 12px 30px rgba(0, 0, 0, 0.5)"
                    : "0 24px 50px rgba(0, 0, 0, 0.45)",
                opacity,
                transform: `translate(${shakeX.toFixed(2)}px, ${((1 - pop) * 32 + shakeY).toFixed(2)}px) scale(${(0.86 + 0.14 * pop).toFixed(4)}) rotate(${(card.baseRotate + shakeRot).toFixed(2)}deg)`,
                fontFamily: THEME.fonts.sans,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  backgroundColor: card.pillBg,
                  border: `1px solid ${card.accent}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CardIcon kind={card.iconKind} color={card.pillText} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: card.pillText,
                    }}
                  >
                    {card.app}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>{card.time}</span>
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#F8FAFC",
                    letterSpacing: "-0.025em",
                    lineHeight: 1.2,
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 500,
                    color: "#94A3B8",
                    marginTop: 4,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {card.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </Depth>
    </Stage>
  );
};
