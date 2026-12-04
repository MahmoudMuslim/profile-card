export interface ThemeColors {
  // Backgrounds
  background: string;
  surface: string;
  surfaceElevated: string;

  // Borders
  border: string;
  borderStrong: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textMuted: string;

  // Brand
  primary: string;
  primaryDark: string;
  primaryLight: string;

  // Shadow
  shadow: string;

  // Semantic
  success: string;
  successBg: string;
  successText: string;

  // Platform
  linkedin: string;
  github: string;
  twitter: string;
  email: string;
}

export const lightColors: ThemeColors = {
  // Backgrounds
  background: "#f8fafc",
  surface: "rgba(255, 255, 255, 0.85)",
  surfaceElevated: "rgba(255, 255, 255, 0.9)",

  // Borders
  border: "rgba(255, 255, 255, 0.7)",
  borderStrong: "rgba(255, 255, 255, 0.9)",

  // Text
  textPrimary: "#0f172a",
  textSecondary: "#475569",
  textMuted: "#94a3b8",

  // Brand
  primary: "#2563eb",
  primaryDark: "#1d4ed8",
  primaryLight: "rgba(37, 99, 235, 0.12)",

  // Shadow
  shadow: "rgba(15, 23, 42, 0.08)",

  // Semantic
  success: "#22c55e",
  successBg: "rgba(34, 197, 94, 0.12)",
  successText: "#166534",

  // Platform
  linkedin: "#0077b5",
  github: "#171515",
  twitter: "#000000",
  email: "#ea4335",
};

export const darkColors: ThemeColors = {
  // Backgrounds
  background: "#0f172a",
  surface: "rgba(15, 23, 42, 0.6)",
  surfaceElevated: "rgba(15, 23, 42, 0.75)",

  // Borders
  border: "rgba(255, 255, 255, 0.08)",
  borderStrong: "rgba(255, 255, 255, 0.15)",

  // Text
  textPrimary: "#f8fafc",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",

  // Brand
  primary: "#3b82f6",
  primaryDark: "#2563eb",
  primaryLight: "rgba(59, 130, 246, 0.15)",

  // Shadow
  shadow: "rgba(0, 0, 0, 0.3)",

  // Semantic
  success: "#22c55e",
  successBg: "rgba(34, 197, 94, 0.1)",
  successText: "#4ade80",

  // Platform
  linkedin: "#0077b5",
  github: "#171515",
  twitter: "#000000",
  email: "#ea4335",
};


