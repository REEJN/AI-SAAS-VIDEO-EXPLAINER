import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PhoneFrame } from "../components/PhoneFrame";
import { Depth, Stage } from "../components/Stage";
import { Title } from "../components/Title";
import { easings } from "../easings";
import { THEME } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene8Finale: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  // All entrance motions settle completely by frame 136 so frames 155–250 are 100% motionless.
  const phoneP = interpolate(frame, [6, 54], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const logoP = interpolate(frame, [10, 48], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const subtitleP = interpolate(frame, [54, 78], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const badge1P = interpolate(frame, [78, 110], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const badge2P = interpolate(frame, [88, 120], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });
  const ctaP = interpolate(frame, [98, 134], [0, 1], {
    ...clamp,
    easing: easings.slowInLand,
  });

  return (
    <Stage
      duration={duration}
      background={THEME.colors.pureWhite}
      enter={{ kind: "pull-back", from: 1.4, blur: 3 }}
      exit={{ kind: "cut" }}
    >
      {/* Subtle architectural daylight studio wash */}
      <Depth z={0.4}>
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 26% 52%, rgba(37, 99, 235, 0.055) 0%, rgba(248, 250, 252, 0.65) 42%, #FFFFFF 76%)",
          }}
        />
      </Depth>

      {/* Left-Center: Clean PhoneFrame showing CDM PORTAL home screen with campus-hero.jpg */}
      <div
        style={{
          position: "absolute",
          left: 264,
          top: 134,
          opacity: interpolate(phoneP, [0, 0.35], [0, 1], clamp),
          transform: `translateY(${((1 - phoneP) * 38).toFixed(2)}px)`,
        }}
      >
        <PhoneFrame activeTab="schedule" scale={0.92} rotateY={8}>
          <div
            style={{
              padding: "16px 18px",
              display: "flex",
              flexDirection: "column",
              gap: 13,
              fontFamily: THEME.fonts.sans,
              color: THEME.colors.textOnLight,
            }}
          >
            {/* Campus Hero Banner Card inside the app */}
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                position: "relative",
                height: 158,
                boxShadow: "0 10px 24px -10px rgba(15, 23, 42, 0.28)",
              }}
            >
              <Img
                src={staticFile("images/campus-hero.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.82) 100%)",
                  padding: 15,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    alignSelf: "flex-start",
                    padding: "4px 10px",
                    borderRadius: 999,
                    backgroundColor: THEME.colors.primary,
                    color: "#FFFFFF",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                  }}
                >
                  MAIN CAMPUS • LIVE
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 16.5,
                      fontWeight: 800,
                      color: "#FFFFFF",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Good morning, Maya
                  </div>
                  <div style={{ fontSize: 11.5, color: "rgba(248, 250, 252, 0.86)", fontWeight: 500 }}>
                    3 classes today • All clearances verified
                  </div>
                </div>
              </div>
            </div>

            {/* Next Class Card */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                border: `1px solid ${THEME.colors.borderLight}`,
                padding: "14px 15px",
                boxShadow: "0 4px 14px -6px rgba(15, 23, 42, 0.08)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: THEME.colors.primary, letterSpacing: "0.05em" }}>
                  UP NEXT • 10:30 AM
                </span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: "#059669",
                    backgroundColor: "#ECFDF5",
                    padding: "3px 9px",
                    borderRadius: 999,
                  }}
                >
                  Room B-204
                </span>
              </div>
              <div style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: "-0.02em" }}>
                CS 204 • Data Structures
              </div>
              <div style={{ fontSize: 11.5, color: THEME.colors.textMutedOnLight, marginTop: 3 }}>
                Science Hall • 4 min walk from Quad
              </div>
            </div>

            {/* Dual Summary Tiles */}
            <div style={{ display: "flex", gap: 10 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 16,
                  border: `1px solid ${THEME.colors.borderLight}`,
                  padding: "13px 14px",
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: THEME.colors.textMutedOnLight }}>
                  CURRENT GPA
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: THEME.colors.primary,
                    letterSpacing: "-0.03em",
                    marginTop: 4,
                  }}
                >
                  3.92
                </div>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: "#059669", marginTop: 2 }}>
                  100% Attendance
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 16,
                  border: `1px solid ${THEME.colors.borderLight}`,
                  padding: "13px 14px",
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: THEME.colors.textMutedOnLight }}>
                  TUITION PASS
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#059669",
                    letterSpacing: "-0.02em",
                    marginTop: 8,
                  }}
                >
                  Cleared ✓
                </div>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: THEME.colors.textMutedOnLight, marginTop: 4 }}>
                  Digital ID Active
                </div>
              </div>
            </div>

            {/* Campus Connect Quick Strip */}
            <div
              style={{
                backgroundColor: "#EFF6FF",
                borderRadius: 14,
                border: "1px solid #BFDBFE",
                padding: "11px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1E3A8A" }}>
                  Fall Convocation RSVP
                </div>
                <div style={{ fontSize: 10.5, fontWeight: 500, color: "#3B82F6" }}>
                  Confirmed • Front Auditorium
                </div>
              </div>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: THEME.colors.primary,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                →
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>

      {/* Right-Center: Optically centered Brand Lockup */}
      <Depth z={1.06}>
        <div
          style={{
            position: "absolute",
            left: 760,
            top: 0,
            bottom: 0,
            width: 980,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            fontFamily: THEME.fonts.sans,
          }}
        >
          {/* Logo (104px) + CDM PORTAL Wordmark Badge (#2563EB) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 34,
              opacity: logoP,
              transform: `translateY(${((1 - logoP) * 18).toFixed(2)}px) scale(${(0.95 + 0.05 * logoP).toFixed(4)})`,
            }}
          >
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 26,
                overflow: "hidden",
                boxShadow:
                  "0 20px 44px -12px rgba(37, 99, 235, 0.34), 0 8px 18px -6px rgba(15, 23, 42, 0.14)",
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("images/cdm-logo.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 18px",
                  borderRadius: 999,
                  backgroundColor: THEME.colors.primary,
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                }}
              >
                CDM PORTAL
              </div>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: THEME.colors.textMutedOnLight,
                }}
              >
                STUDENT & PARENT CAMPUS OS
              </span>
            </div>
          </div>

          {/* Large Hero Headline */}
          <Title
            text={"Every class.\nEvery grade.\nOne pocket."}
            enterAt={22}
            exit="none"
            lineStagger={6}
            wordStagger={3}
            rise={18}
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: "-0.038em",
              color: THEME.colors.textOnLight,
            }}
          />

          {/* Clean Subtitle */}
          <div
            style={{
              marginTop: 26,
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: THEME.colors.textMutedOnLight,
              opacity: subtitleP,
              transform: `translateY(${((1 - subtitleP) * 16).toFixed(2)}px)`,
            }}
          >
            School, effortlessly connected.
          </div>

          {/* App Store & Google Play Vector Badges + cdmportal.edu CTA Pill */}
          <div
            style={{
              marginTop: 42,
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {/* App Store Vector Badge */}
            <div
              style={{
                height: 58,
                padding: "0 20px",
                borderRadius: 14,
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 12px 24px -10px rgba(15, 23, 42, 0.35)",
                opacity: badge1P,
                transform: `translateY(${((1 - badge1P) * 18).toFixed(2)}px)`,
              }}
            >
              <svg width="24" height="28" viewBox="0 0 24 28" fill="#FFFFFF">
                <path d="M19.66 14.82c-.03-3.11 2.54-4.61 2.66-4.68-1.45-2.12-3.71-2.41-4.51-2.44-1.91-.19-3.75 1.13-4.72 1.13-.98 0-2.48-1.11-4.08-1.08-2.09.03-4.02 1.22-5.1 3.09-2.18 3.78-.56 9.37 1.56 12.44 1.04 1.5 2.27 3.18 3.89 3.12 1.56-.06 2.15-1.01 4.04-1.01 1.88 0 2.42 1.01 4.07.98 1.68-.03 2.75-1.52 3.78-3.03 1.2-1.74 1.69-3.43 1.72-3.52-.04-.02-3.28-1.26-3.31-5zm-3.1-9.15c.86-1.04 1.44-2.49 1.28-3.94-1.24.05-2.75.83-3.64 1.87-.79.91-1.49 2.39-1.31 3.8 1.39.11 2.81-.7 3.67-1.73z" />
              </svg>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
                <span style={{ fontSize: 10.5, fontWeight: 500, color: "rgba(255,255,255,0.78)" }}>
                  Download on the
                </span>
                <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>
                  App Store
                </span>
              </div>
            </div>

            {/* Google Play Vector Badge */}
            <div
              style={{
                height: 58,
                padding: "0 20px",
                borderRadius: 14,
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 12px 24px -10px rgba(15, 23, 42, 0.35)",
                opacity: badge2P,
                transform: `translateY(${((1 - badge2P) * 18).toFixed(2)}px)`,
              }}
            >
              <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
                <path d="M1.4 1.1C1.15 1.38 1 1.82 1 2.38v21.24c0 .56.15 1 .4 1.28l.07.07L13.3 13.14v-.28L1.47 1.03l-.07.07z" fill="#38BDF8" />
                <path d="M17.24 17.08L13.3 13.14v-.28l3.94-3.94.09.05 4.67 2.65c1.33.76 1.33 2 0 2.76l-4.67 2.65-.09.05z" fill="#FACC15" />
                <path d="M17.33 17.03L13.3 13 1.4 24.9c.44.47 1.17.53 1.99.06l13.94-7.93z" fill="#F43F5E" />
                <path d="M17.33 8.97L3.39 1.04C2.57.57 1.84.63 1.4 1.1L13.3 13l4.03-4.03z" fill="#34D399" />
              </svg>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.05em", color: "rgba(255,255,255,0.78)" }}>
                  GET IT ON
                </span>
                <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>
                  Google Play
                </span>
              </div>
            </div>

            {/* cdmportal.edu Solid Cobalt CTA Pill */}
            <div
              style={{
                height: 58,
                padding: "0 28px",
                borderRadius: 999,
                backgroundColor: THEME.colors.primary,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                boxShadow: "0 18px 36px -10px rgba(37, 99, 235, 0.48)",
                opacity: ctaP,
                transform: `translateY(${((1 - ctaP) * 18).toFixed(2)}px)`,
              }}
            >
              <span>cdmportal.edu</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Depth>
    </Stage>
  );
};
