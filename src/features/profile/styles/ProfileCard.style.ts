/**
 * @fileoverview Liquid glass StyleSheet factory.
 *
 * How it works:
 * 1. `card` is a translucent surface with a strong 1px border, layered over
 *    the screen's background blobs, so the card reads as a sheet of glass.
 * 2. `blurOverlay` is an `expo-blur` BlurView pinned to the card bounds with
 *    `absoluteFill`, frosting whatever is behind the card.
 * 3. `sheen` is a translucent white band across the top third of the card
 *    (the "light catching the glass" highlight). It is theme-aware and much
 *    subtler in dark mode.
 * 4. `glassGlow` + `glassGlowSecondary` are oversized tinted ellipses behind
 *    the card edges (neon spill on two opposite corners).
 * 5. `avatarGlow` gives the avatar its own inner glow so it pops off the glass.
 * 6. `accent` is a thin brand-colored bar at the very top of the card.
 *
 * RTL:
 * - No native `I18nManager` mirroring is used. Every horizontal row gets an
 *   explicit `row` / `row-reverse` direction and text gets
 *   `writingDirection` + `textAlign`, so switching language is instant.
 *
 * Responsiveness:
 * - `isCompact` (width < 375dp) tightens paddings and shrinks the avatar.
 * - `isShort` (height < 700dp) shrinks the avatar further so the card +
 *   settings fit on small phones without scrolling.
 * - `cardMaxWidth` clamps the card at 400dp on wide screens and fills the
 *   width minus margins on narrow screens.
 *
 * The function returns a `StyleSheet` object keyed by style name. Callers pass
 * `useGlassStyles(theme, screenWidth, screenHeight, isRTL)` and forward the
 * returned styles to child components.
 */

import { StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import type { Theme } from "../../../core/theme/index.ts";

/**
 * Creates a StyleSheet tuned to the active theme, screen size, and layout
 * direction.
 *
 * @param theme - Active theme (colors, typography, spacing, borderRadius).
 * @param screenWidth - Current window width (from `useWindowDimensions`).
 * @param screenHeight - Current window height (from `useWindowDimensions`).
 * @param isRTL - True when the layout direction is right-to-left.
 * @returns A StyleSheet object with glass-styled named styles.
 */
export function useGlassStyles(
  theme: Theme,
  screenWidth: number,
  screenHeight: number,
  isRTL: boolean,
) {
  const isCompact = screenWidth < 375;
  const isShort = screenHeight < 700;
  const tight = isCompact || isShort;

  // Direction helpers: rows mirror, text aligns to the reading edge.
  const row = isRTL ? "row-reverse" : "row";
  const textStart = isRTL ? "right" : "left";
  const writingDirection = isRTL ? "rtl" : "ltr";

  const cardPadding = tight ? theme.spacing.lg : theme.spacing.xxl;
  const avatarSize = isShort ? 68 : isCompact ? 80 : 92;
  const cardMaxWidth = Math.min(
    screenWidth - theme.spacing.lg * 2,
    400,
  );

  // White highlight strength differs per theme (glass only "sheens" on light).
  const sheenColor =
    theme.mode === "light" ? "rgba(255, 255, 255, 0.35)" : "rgba(255, 255, 255, 0.07)";
  const frostColor =
    theme.mode === "light" ? "rgba(255, 255, 255, 0.35)" : "rgba(255, 255, 255, 0.05)";

  return StyleSheet.create({
    /** Outer wrapper: constrains max-width and centers the card. */
    root: {
      width: "100%",
      maxWidth: cardMaxWidth,
      alignSelf: "center",
      paddingHorizontal: theme.spacing.xs,
    },
    /** Glass card container: translucent surface, border, shadow, rounded. */
    card: {
      width: "100%",
      borderRadius: theme.borderRadius.xxl,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.borderStrong,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 18 },
      shadowOpacity: 0.18,
      shadowRadius: 32,
      elevation: 14,
      overflow: "hidden",
    },
    /** Full-card blur overlay that frosts content behind the card. */
    blurOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: frostColor,
    },
    /** Top glass highlight ("light catching the sheet"). */
    sheen: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "38%",
      backgroundColor: sheenColor,
      borderTopLeftRadius: theme.borderRadius.xxl,
      borderTopRightRadius: theme.borderRadius.xxl,
    },
    /** Top brand-color accent bar. */
    accent: {
      width: "100%",
      height: 3,
      backgroundColor: theme.colors.primary,
    },
    /** Oversized tinted glow behind the top-right card edge. */
    glassGlow: {
      position: "absolute",
      top: -28,
      right: isRTL ? undefined : -24,
      left: isRTL ? -24 : undefined,
      width: 200,
      height: 200,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      opacity: 0.9,
    },
    /** Second glow behind the bottom-left card edge (liquid spill). */
    glassGlowSecondary: {
      position: "absolute",
      bottom: -36,
      left: isRTL ? undefined : -32,
      right: isRTL ? -32 : undefined,
      width: 180,
      height: 180,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      opacity: 0.7,
    },
    /** Header area: avatar, status pill, name, role. */
    header: {
      paddingHorizontal: cardPadding,
      paddingTop: cardPadding,
      paddingBottom: theme.spacing.sm,
      alignItems: "center",
    },
    /** Relative container for avatar + inner glow. */
    avatarContainer: {
      position: "relative",
      marginBottom: theme.spacing.sm,
    },
    /** Circular avatar with border and drop shadow. */
    avatarWrap: {
      width: avatarSize,
      height: avatarSize,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: theme.colors.borderStrong,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.25,
      shadowRadius: 14,
      elevation: 8,
    },
    /** Oversized blurred glow behind the avatar. */
    avatarGlow: {
      position: "absolute",
      top: -5,
      left: -5,
      right: -5,
      bottom: -5,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      zIndex: -1,
      opacity: 0.6,
    },
    /** Avatar initial letter. */
    avatarText: {
      color: theme.colors.primary,
      fontSize: isShort ? 28 : isCompact ? 32 : 38,
      fontWeight: "900",
    },
    /** "Online" status pill with status dot. */
    status: {
      flexDirection: row,
      alignItems: "center",
      gap: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: 3,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.successBg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    /** Status indicator dot. */
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.colors.success,
    },
    /** Status text (uppercase, small). */
    statusText: {
      ...theme.typography.small,
      color: theme.colors.successText,
      textTransform: "uppercase",
      letterSpacing: 0.6,
      writingDirection,
    },
    /** Display name. */
    name: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      marginTop: theme.spacing.md,
      marginBottom: 2,
      textAlign: "center",
      lineHeight: 28,
      writingDirection,
    },
    /** Professional role/subtitle. */
    role: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.md,
      textAlign: "center",
      lineHeight: 20,
      writingDirection,
    },
    /** Horizontal divider between header and social links. */
    divider: {
      width: "100%",
      height: 1,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.md,
    },
    /** Social links container (holds link buttons + settings). */
    socialContainer: {
      width: "100%",
      paddingHorizontal: cardPadding,
      paddingBottom: cardPadding,
    },
    /** Individual social link button (glass surface). */
    socialButton: {
      flexDirection: row,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: isShort ? theme.spacing.sm : theme.spacing.md,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.lg,
      backgroundColor: theme.colors.surfaceElevated,
      borderWidth: 1,
      borderColor: theme.colors.borderStrong,
      width: "100%",
      marginBottom: theme.spacing.sm,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    /** Row wrapper inside a link button (kept separate so it can animate). */
    socialButtonContent: {
      flexDirection: row,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
      width: "100%",
    },
    /** Social platform icon (text glyph). */
    icon: {
      fontSize: 20,
      fontWeight: "800",
    },
    /** Social link label text. Aligns to the reading edge. */
    label: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      flex: 1,
      textAlign: textStart,
      writingDirection,
    },
    /** Hint caption under the links. */
    hint: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textAlign: "center",
      marginTop: theme.spacing.xs,
      writingDirection,
    },
    /** Stack of radio groups (appearance + language). */
    settings: {
      width: "100%",
      marginTop: theme.spacing.md,
      gap: theme.spacing.sm,
    },
    /** One labelled radio group. */
    settingsGroup: {
      width: "100%",
      gap: 4,
    },
    /** Section label above a radio group ("Appearance", "Language"). */
    settingsLabel: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textTransform: "uppercase",
      letterSpacing: 1.2,
      textAlign: textStart,
      writingDirection,
    },
    /** Radio track: translucent pill containing the options. */
    segmented: {
      flexDirection: row,
      width: "100%",
      padding: 3,
      gap: 3,
      borderRadius: theme.borderRadius.full,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    /** Single radio option (inactive state). */
    segment: {
      flex: 1,
      flexDirection: row,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.xs,
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      borderWidth: 1,
      borderColor: "transparent",
    },
    /** Active radio option: brand-tinted pill with border + soft shadow. */
    segmentActive: {
      backgroundColor: theme.colors.primaryLight,
      borderColor: theme.colors.primary,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 6,
      elevation: 2,
    },
    /** Radio ring (outer circle). */
    radioOuter: {
      width: 14,
      height: 14,
      borderRadius: 7,
      borderWidth: 1.5,
      borderColor: theme.colors.textMuted,
      alignItems: "center",
      justifyContent: "center",
    },
    /** Radio ring when its option is selected. */
    radioOuterActive: {
      borderColor: theme.colors.primary,
    },
    /** Filled dot inside the selected radio ring. */
    radioInner: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: theme.colors.primary,
    },
    /** Radio option label (inactive). */
    segmentLabel: {
      ...theme.typography.small,
      color: theme.colors.textSecondary,
      flexShrink: 1,
      writingDirection,
    },
    /** Radio option label (selected): higher contrast + bolder. */
    segmentLabelActive: {
      color: theme.colors.textPrimary,
      fontWeight: "700",
    },
  });
}

/** Style object returned by `useGlassStyles`, shared with child components. */
export type GlassStyles = ReturnType<typeof useGlassStyles>;

/** Re-export BlurView so consumers import it from this module. */
export { BlurView };
