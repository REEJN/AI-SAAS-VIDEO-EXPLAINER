export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_DURATION_FRAMES = 1800; // 60.0s @ 30fps

export const THEME = {
  colors: {
    // Tonal Arc: Dark Ink -> Crisp Daylight -> Architectural White -> Deep Navy -> Clean Finale
    inkDark: "#090D16",
    inkSlate: "#111827",
    daylightBg: "#F8FAFC",
    pureWhite: "#FFFFFF",
    surfaceCard: "#FFFFFF",
    surfaceSubtle: "#F1F5F9",
    borderLight: "#E2E8F0",
    borderDark: "rgba(255, 255, 255, 0.12)",

    // Brand Identity (CDM PORTAL)
    primary: "#2563EB", // Cobalt Blue
    indigo: "#4F46E5", // Deep Indigo
    cyan: "#06B6D4", // Electric Cyan accent
    emerald: "#10B981", // Verified / Paid / Present
    amber: "#F59E0B", // Alert / Room Change
    rose: "#F43F5E", // Urgent chaos tag (Scene 1 only)

    // Typography
    textOnLight: "#0F172A",
    textMutedOnLight: "#475569",
    textOnDark: "#F8FAFC",
    textMutedOnDark: "#94A3B8",
  },
  fonts: {
    sans: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", "SF Mono", Consolas, monospace',
  },
  phone: {
    width: 396,
    height: 812,
    borderRadius: 54,
    bezel: 11,
  },
} as const;
