/**
 * @fileoverview Card-surface styles for the liquid glass profile card.
 *
 * Covers everything from the outer wrapper down to the header: the glass card
 * itself, blur overlay, sheen/gloss highlights, corner glows, avatar, status
 * pill, name, skill chips, and the divider.
 *
 * Layer order (back to front) as rendered by `ProfileCard`:
 *   glow → card → blur → sheen → gloss → cardEdge → accent → header → divider
 *
 * Values come from `StyleContext` (theme, screen size, text direction), so the
 * same module serves both themes and both languages.
 */

import { StyleSheet } from "react-native";
import type { StyleContext } from "./primitives.ts";

export function createCardStyles(ctx: StyleContext) {
  const {
    theme,
    isRTL,
    isCompact,
    isShort,
    row,
    cardPadding,
    avatarSize,
    cardMaxWidth,
    sheenColor,
    frostColor,
    writingDirection,
  } = ctx;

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
    /** Inset hairline along the top edge: the lit rim of the glass. */
    cardEdge: {
      position: "absolute",
      top: 0,
      left: 14,
      right: 14,
      height: 1,
      borderRadius: 1,
      backgroundColor:
        theme.mode === "light"
          ? "rgba(255, 255, 255, 0.95)"
          : "rgba(255, 255, 255, 0.22)",
      zIndex: 3,
    },
    /** Full-card frost layer pinned behind the content (blur or fallback). */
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
    /** Diagonal gloss band; animated back and forth for a liquid shimmer. */
    gloss: {
      position: "absolute",
      top: "-90%",
      width: "28%",
      height: "260%",
      backgroundColor:
        theme.mode === "light"
          ? "rgba(255, 255, 255, 0.45)"
          : "rgba(255, 255, 255, 0.08)",
    },
    /** Top brand-color accent bar. */
    accent: {
      width: "100%",
      height: 3,
      backgroundColor: theme.colors.primary,
    },
    /** Oversized tinted glow behind the top card edge. */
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
    /** Second glow behind the bottom card edge (liquid spill). */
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
    /** Header area: avatar, status pill, name, skills. */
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
    /** Oversized glow behind the avatar (animated "breathing"). */
    avatarGlow: {
      position: "absolute",
      top: -9,
      left: -9,
      right: -9,
      bottom: -9,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      opacity: 0.6,
    },
    /** Gradient ring drawn behind the avatar (bleeds out 5px as a halo). */
    avatarRing: {
      position: "absolute",
      top: -5,
      left: -5,
      right: -5,
      bottom: -5,
      borderRadius: theme.borderRadius.full,
      opacity: 0.95,
    },
    /** Small "available now" badge pinned to the avatar's corner. */
    avatarBadge: {
      position: "absolute",
      bottom: 0,
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: theme.colors.success,
      borderWidth: 3,
      borderColor: theme.colors.background,
    },
    /** Avatar initial letter. */
    avatarText: {
      color: theme.colors.primary,
      fontSize: isShort ? 28 : isCompact ? 32 : 38,
      fontWeight: "900",
    },
    /** "Online" status pill with status dot. */
    status: {
      position: "relative",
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
    /** Fixed-size box around the status dot (anchors the pulsing halo). */
    statusDotWrap: {
      width: 8,
      height: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    /** Expanding ring that fades out behind the status dot (live pulse). */
    statusHalo: {
      position: "absolute",
      top: -2,
      left: -2,
      right: -2,
      bottom: -2,
      borderRadius: 6,
      backgroundColor: theme.colors.success,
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
    /** Wrapping row of role chips (one chip per skill). */
    roleRow: {
      flexDirection: isRTL ? "row-reverse" : "row",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "center",
      gap: 6,
      marginBottom: theme.spacing.md,
    },
    /** Single skill chip. */
    roleChip: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 3,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      borderWidth: 1,
      borderColor: theme.colors.borderStrong,
    },
    /** Skill chip label. */
    roleChipText: {
      ...theme.typography.caption,
      fontSize: 11,
      color: theme.colors.textSecondary,
      writingDirection,
    },
    /** Horizontal divider between header and social links. */
    divider: {
      width: "100%",
      height: 1,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.md,
    },
  });
}
