import React from "react";
import { Img, staticFile } from "remotion";
import { THEME } from "../theme";

export type PhoneTab = "schedule" | "grades" | "pass" | "connect";

export interface PhoneFrameProps {
  activeTab?: PhoneTab;
  children: React.ReactNode;
  scale?: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  translateX?: number;
  translateY?: number;
  showBottomNav?: boolean;
  showHeader?: boolean;
  darkScreen?: boolean;
  style?: React.CSSProperties;
}

const TABS: { id: PhoneTab; label: string; icon: (active: boolean) => React.ReactNode }[] = [
  {
    id: "schedule",
    label: "Today",
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "#2563EB" : "#64748B"} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="4" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    id: "grades",
    label: "Academics",
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "#2563EB" : "#64748B"} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    ),
  },
  {
    id: "pass",
    label: "ID & Pay",
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "#2563EB" : "#64748B"} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
  },
  {
    id: "connect",
    label: "Campus",
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "#2563EB" : "#64748B"} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  activeTab = "schedule",
  children,
  scale = 1,
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  translateX = 0,
  translateY = 0,
  showBottomNav = true,
  showHeader = true,
  darkScreen = false,
  style,
}) => {
  const { width, height, borderRadius, bezel } = THEME.phone;
  const screenBg = darkScreen ? "#0F172A" : "#F8FAFC";
  const textColor = darkScreen ? "#F8FAFC" : "#0F172A";
  const borderCol = darkScreen ? "rgba(255,255,255,0.1)" : "#E2E8F0";

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transform: `perspective(1400px) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {/* Titanium outer shell */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius,
          padding: bezel,
          background: "linear-gradient(145deg, #334155 0%, #0F172A 48%, #1E293B 100%)",
          boxShadow:
            "0 40px 90px -20px rgba(2, 6, 23, 0.45), 0 18px 36px -12px rgba(15, 23, 42, 0.28), inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -1px 2px rgba(0,0,0,0.6)",
          position: "relative",
          boxSizing: "border-box",
        }}
      >
        {/* Hardware side buttons */}
        <div style={{ position: "absolute", left: -3, top: 136, width: 3, height: 34, borderRadius: "2px 0 0 2px", background: "#475569" }} />
        <div style={{ position: "absolute", left: -3, top: 186, width: 3, height: 56, borderRadius: "2px 0 0 2px", background: "#475569" }} />
        <div style={{ position: "absolute", left: -3, top: 254, width: 3, height: 56, borderRadius: "2px 0 0 2px", background: "#475569" }} />
        <div style={{ position: "absolute", right: -3, top: 204, width: 3, height: 80, borderRadius: "0 2px 2px 0", background: "#475569" }} />

        {/* Screen viewport */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: borderRadius - bezel + 2,
            backgroundColor: screenBg,
            overflow: "hidden",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            fontFamily: THEME.fonts.sans,
          }}
        >
          {/* Status bar + Dynamic Island */}
          <div
            style={{
              height: 48,
              padding: "12px 24px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              zIndex: 30,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700, color: textColor, letterSpacing: "-0.02em" }}>
              9:41
            </span>
            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 10,
                transform: "translateX(-50%)",
                width: 108,
                height: 28,
                borderRadius: 16,
                backgroundColor: "#020617",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 10,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%, #38BDF8, #0F172A 70%)",
                }}
              />
            </div>
            {/* Signal + Wifi + Battery */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5, height: 10 }}>
                <div style={{ width: 2.5, height: 4, borderRadius: 1, backgroundColor: textColor }} />
                <div style={{ width: 2.5, height: 6, borderRadius: 1, backgroundColor: textColor }} />
                <div style={{ width: 2.5, height: 8, borderRadius: 1, backgroundColor: textColor }} />
                <div style={{ width: 2.5, height: 10, borderRadius: 1, backgroundColor: textColor }} />
              </div>
              <div
                style={{
                  width: 21,
                  height: 11,
                  borderRadius: 3,
                  border: `1.4px solid ${textColor}`,
                  padding: 1.5,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div style={{ width: "85%", height: "100%", borderRadius: 1.5, backgroundColor: textColor }} />
              </div>
            </div>
          </div>

          {/* Optional Persistent App Header */}
          {showHeader && (
            <div
              style={{
                padding: "8px 20px 10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: `1px solid ${borderCol}`,
                backgroundColor: darkScreen ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.9)",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Img
                  src={staticFile("images/cdm-logo.png")}
                  style={{ width: 28, height: 28, borderRadius: 8, objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: textColor, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                    CDM PORTAL
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "#64748B", lineHeight: 1.1 }}>
                    Fall Semester • Week 6
                  </div>
                </div>
              </div>
              <Img
                src={staticFile("images/avatar-student-1.jpg")}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #2563EB",
                }}
              />
            </div>
          )}

          {/* Screen Body */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            {children}
          </div>

          {/* Persistent Bottom Navigation */}
          {showBottomNav && (
            <div
              style={{
                height: 68,
                paddingBottom: 14,
                paddingLeft: 10,
                paddingRight: 10,
                backgroundColor: darkScreen ? "#0B1120" : "#FFFFFF",
                borderTop: `1px solid ${borderCol}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                position: "relative",
                flexShrink: 0,
              }}
            >
              {TABS.map((t) => {
                const active = t.id === activeTab;
                return (
                  <div
                    key={t.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 3,
                      padding: "6px 12px",
                      borderRadius: 12,
                      backgroundColor: active
                        ? darkScreen
                          ? "rgba(37, 99, 235, 0.22)"
                          : "#EFF6FF"
                        : "transparent",
                    }}
                  >
                    {t.icon(active)}
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: active ? 700 : 500,
                        color: active ? "#2563EB" : "#64748B",
                      }}
                    >
                      {t.label}
                    </span>
                  </div>
                );
              })}
              {/* Home indicator */}
              <div
                style={{
                  position: "absolute",
                  bottom: 6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 118,
                  height: 4.5,
                  borderRadius: 3,
                  backgroundColor: darkScreen ? "rgba(255,255,255,0.3)" : "rgba(15,23,42,0.22)",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
