/**
 * @fileoverview Liquid glass StyleSheet factory.
 *
 * How the liquid glass effect is built:
 * 1. `card` surface uses a semi-transparent `surface` color + a 1px
 *    `border` stroke, giving a frosted-glass look over the page background.
 * 2. `blurOverlay` is an `expo-blur` BlurView pinned to the card bounds with
 *    `absoluteFill`, blurring whatever is behind the card for true glass.
 * 3. `glassGlow` is an absolutely positioned, oversized, tinted oval behind
 *   the card that bleeds color at the edges (neon glow).
 * 4. `avatarWrap` gets its own inner glow (`avatarGlow`) so the avatar pops
 *   off the surface.
 * 5. `accent` is a thin brand-colored bar at the top of the card for a
 *   polished, layered look.
 *
 * Responsiveness:
 * - `isCompact` (screenWidth < 375) shrinks the avatar (88 vs 104px), the
 *   avatar initial text (36 vs 44px), and uses tighter padding.
 * - `cardMaxWidth` clamps the card to 360px on wide screens and fills the
 *   width minus margins on narrow screens.
 * - `isRTL` flips the social label textAlign and mirrors the icon via
 *   `scaleX: -1`.
 *
 * The function returns a `StyleSheet` object keyed by style name. Callers
 * pass `useGlassStyles(theme, screenWidth, isRTL)` and apply the returned
 * styles to their components (or forward them to child components).
 */

import { StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import type { Theme } from "../../../core/theme/index.ts";

/**
 * Creates a StyleSheet tuned to the active theme, screen size, and layout
 * direction.
 *
 * @param theme - Active theme (colors, typography, spacing, borderRadius).
 * @param screenWidth - Current window width (from useWindowDimensions).
 * @param isRTL - True when the layout direction is right-to-left.
 * @returns A StyleSheet object with glass-styled named styles.
 */
export function useGlassStyles(
  theme: Theme,
  screenWidth: number,
  isRTL: boolean,
) {
  const isCompact = screenWidth < 375;
  const cardPadding = isCompact ? theme.spacing.lg : theme.spacing.xxl;
  const cardMaxWidth = isCompact
    ? screenWidth - theme.spacing.md * 2
    : 360;

  return StyleSheet.create({
    /** Outer wrapper: constrains max-width and centers the card. */
    root: {
      width: "100%",
      maxWidth: cardMaxWidth,
      alignItems: "center",
      paddingHorizontal: theme.spacing.sm,
    },
    /** Glass card container: translucent surface, border, shadow, rounded. */
    card: {
      width: "100%",
      borderRadius: theme.borderRadius.xxl,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.15,
      shadowRadius: 40,
      elevation: 16,
      overflow: "hidden",
    },
    /** Full-card blur overlay that frosts content behind the card. */
    blurOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: "rgba(255, 255, 255, 0.3)",
    },
    /** Top brand-color accent bar. */
    accent: {
      width: "100%",
      height: 3,
      backgroundColor: theme.colors.primary,
    },
    /** Oversized tinted glow behind the card for neon edge lighting. */
    glassGlow: {
      position: "absolute",
      top: -20,
      left: -20,
      right: -20,
      bottom: -20,
      backgroundColor: theme.colors.primaryLight,
      borderRadius: theme.borderRadius.xxl,
      zIndex: -1,
      opacity: 0.6,
    },
    /** Header area: avatar, status pill, name, role. */
    header: {
      paddingHorizontal: cardPadding,
      paddingTop: cardPadding,
      paddingBottom: theme.spacing.md,
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    /** Relative container for avatar + inner glow. */
    avatarContainer: {
      position: "relative",
      marginBottom: theme.spacing.md,
    },
    /** Circular avatar with border and drop shadow. */
    avatarWrap: {
      width: isCompact ? 88 : 104,
      height: isCompact ? 88 : 104,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: theme.colors.background,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 8,
    },
    /** Oversized blurred glow behind the avatar. */
    avatarGlow: {
      position: "absolute",
      top: -6,
      left: -6,
      right: -6,
      bottom: -6,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      zIndex: -1,
      opacity: 0.5,
    },
    /** Avatar initial letter. */
    avatarText: {
      color: theme.colors.primary,
      fontSize: isCompact ? 36 : 44,
      fontWeight: "900",
    },
    /** "Online" status pill with animated dot. */
    status: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.successBg,
      alignSelf: "flex-start",
    },
    /** Animated online indicator dot. */
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.colors.success,
      borderWidth: 2,
      borderColor: theme.colors.background,
    },
    /** Status text (uppercase, small). */
    statusText: {
      ...theme.typography.small,
      color: theme.colors.successText,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    /** Display name. */
    name: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.xs,
      textAlign: "center",
      lineHeight: 30,
    },
    /** Professional role/subtitle. */
    role: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xl,
      textAlign: "center",
      lineHeight: 22,
    },
    /** Horizontal divider between header and social links. */
    divider: {
      width: "100%",
      height: 1,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.xl,
    },
    /** Social links container (holds the link buttons). */
    socialContainer: {
      width: "100%",
      paddingHorizontal: cardPadding,
      paddingBottom: theme.spacing.xxl,
    },
    /** Individual social link button (glass surface). */
    socialButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.md,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      width: "100%",
      marginBottom: theme.spacing.sm,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    /** Active/hover variant of a social button (brand tint). */
    socialButtonActive: {
      backgroundColor: theme.colors.primaryLight,
      borderColor: theme.colors.primary,
    },
    /** Row wrapper inside a link button (kept separate so it can animate). */
    socialButtonContent: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.md,
      width: "100%",
    },
    /** Social platform icon (emoji). */
    icon: {
      fontSize: 22,
      fontWeight: "800",
    },
    /** Social link label text. Flips alignment in RTL. */
    label: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      flex: 1,
      textAlign: isRTL ? "right" : "left",
    },
    /** Hint caption under the links. */
    hint: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textAlign: "center",
      marginTop: theme.spacing.md,
    },
    /** Stack of radio groups (appearance + language). */
    settings: {
      width: "100%",
      marginTop: theme.spacing.lg,
      gap: theme.spacing.lg,
    },
    /** One labelled radio group. */
    settingsGroup: {
      width: "100%",
      gap: theme.spacing.xs,
    },
    /** Section label above a radio group ("Appearance", "Language"). */
    settingsLabel: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textTransform: "uppercase",
      letterSpacing: 1.2,
      textAlign: isRTL ? "right" : "left",
    },
    /** Radio track: translucent pill containing the options. */
    segmented: {
      flexDirection: "row",
      width: "100%",
      padding: 4,
      gap: 4,
      borderRadius: theme.borderRadius.full,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surfaceElevated,
    },
    /** Single radio option (inactive state). */
    segment: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.xs,
      paddingVertical: theme.spacing.sm,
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
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 2,
    },
    /** Radio ring (outer circle). */
    radioOuter: {
      width: 16,
      height: 16,
      borderRadius: 8,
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
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.colors.primary,
    },
    /** Radio option label (inactive). */
    segmentLabel: {
      ...theme.typography.small,
      color: theme.colors.textSecondary,
      flexShrink: 1,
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
