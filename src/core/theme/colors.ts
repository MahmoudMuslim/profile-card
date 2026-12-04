/**
 * @fileoverview Theme color tokens for light and dark modes.
 *
 * This module defines the `ThemeColors` interface and two concrete color
 * palettes (`lightColors`, `darkColors`). Every color used by the app is
 * sourced from here so that theme switching is a single state change.
 *
 * Design decisions:
 * - All surface/border colors use `rgba()` with alpha so the "liquid glass"
 *   translucency works over any background color.
 * - Dark mode keeps surfaces semi-transparent so the glass effect persists.
 * - `primaryLight` is a tinted rgba used for glows behind the card/avatar.
 */

export interface ThemeColors {
  /** Overall screen background color. */
  background: string;
  /** Two-stop gradient painted behind the whole screen (liquid backdrop). */
  backgroundGradient: readonly [string, string];
  /** Two-stop brand gradient (accent bar, avatar ring, highlights). */
  brandGradient: readonly [string, string];
  /** Main glass surface (semi-transparent). */
  surface: string;
  /** Slightly more opaque elevated glass surface. */
  surfaceElevated: string;

  /** Subtle glass border color. */
  border: string;
  /** Stronger glass border for focus/active states. */
  borderStrong: string;

  /** Primary text color (high contrast). */
  textPrimary: string;
  /** Secondary text color (medium contrast). */
  textSecondary: string;
  /** Muted text color (low contrast, captions/hints). */
  textMuted: string;

  /** Brand primary color. */
  primary: string;
  /** Darker brand variant. */
  primaryDark: string;
  /** Light tinted brand variant (rgba) used for glows. */
  primaryLight: string;

  /** Drop shadow color. */
  shadow: string;

  /** Success semantic color (icon/dot). */
  success: string;
  /** Success background tint (rgba). */
  successBg: string;
  /** Success text color. */
  successText: string;

  /** LinkedIn brand color. */
  linkedin: string;
  /** GitHub brand color. */
  github: string;
  /** Twitter/X brand color. */
  twitter: string;
  /** Email brand color. */
  email: string;
}

/**
 * Light mode palette.
 * - Background: light slate (`#f8fafc`)
 * - Surface: translucent white (`rgba(255,255,255,0.85)`)
 * - Text: dark slate (`#0f172a`)
 * - Border: translucent white
 */
export const lightColors: ThemeColors = {
  background: "#f8fafc",
  backgroundGradient: ["#f8fafc", "#e6edfb"],
  brandGradient: ["#2563eb", "#06b6d4"],
  surface: "rgba(255, 255, 255, 0.85)",
  surfaceElevated: "rgba(255, 255, 255, 0.9)",
  border: "rgba(255, 255, 255, 0.7)",
  borderStrong: "rgba(255, 255, 255, 0.9)",
  textPrimary: "#0f172a",
  textSecondary: "#475569",
  textMuted: "#94a3b8",
  primary: "#2563eb",
  primaryDark: "#1d4ed8",
  primaryLight: "rgba(37, 99, 235, 0.12)",
  shadow: "rgba(15, 23, 42, 0.08)",
  success: "#22c55e",
  successBg: "rgba(34, 197, 94, 0.12)",
  successText: "#166534",
  linkedin: "#0077b5",
  github: "#171515",
  twitter: "#000000",
  email: "#ea4335",
};

/**
 * Dark mode palette.
 * - Background: dark slate (`#0f172a`)
 * - Surface: translucent dark (`rgba(15,23,42,0.6)`)
 * - Text: light slate (`#f8fafc`)
 * - Border: translucent white (`rgba(255,255,255,0.08)`)
 */
export const darkColors: ThemeColors = {
  background: "#0f172a",
  backgroundGradient: ["#0b1220", "#16233d"],
  brandGradient: ["#60a5fa", "#22d3ee"],
  surface: "rgba(15, 23, 42, 0.6)",
  surfaceElevated: "rgba(15, 23, 42, 0.75)",
  border: "rgba(255, 255, 255, 0.08)",
  borderStrong: "rgba(255, 255, 255, 0.15)",
  textPrimary: "#f8fafc",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  primary: "#3b82f6",
  primaryDark: "#2563eb",
  primaryLight: "rgba(59, 130, 246, 0.15)",
  shadow: "rgba(0, 0, 0, 0.3)",
  success: "#22c55e",
  successBg: "rgba(34, 197, 94, 0.1)",
  successText: "#4ade80",
  linkedin: "#0077b5",
  github: "#171515",
  twitter: "#000000",
  email: "#ea4335",
};
