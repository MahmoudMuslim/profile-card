/**
 * @fileoverview Avatar + status styles for the liquid glass profile card.
 *
 * Split out of `card.styles.ts` because the avatar block carries its own
 * layered VFX (breathing glow, gradient ring, corner badge) and the status pill
 * has its own pulsing halo — together they are roughly half the header styles.
 *
 * Values come from `StyleContext`, so the sizing stays responsive and the
 * status row mirrors in RTL.
 */

import { StyleSheet } from "react-native";
import type { StyleContext } from "./primitives.ts";

export function createAvatarStyles(ctx: StyleContext) {
  const { theme, isCompact, isShort, row, writingDirection } = ctx;

  return StyleSheet.create({
    /** Relative container for avatar + inner glow. */
    avatarContainer: {
      position: "relative",
      marginBottom: theme.spacing.sm,
    },
    /** Circular avatar with border and drop shadow. */
    avatarWrap: {
      width: ctx.avatarSize,
      height: ctx.avatarSize,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: theme.colors.borderStrong,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: theme.spacing.sm },
      shadowOpacity: 0.25,
      shadowRadius: 14,
      elevation: 8,
    },
    /** Oversized glow behind the avatar (animated "breathing"). */
    avatarGlow: {
      position: "absolute",
      top: -theme.spacing.xs,
      left: -theme.spacing.xs,
      right: -theme.spacing.xs,
      bottom: -theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      opacity: 0.6,
    },
    /** Gradient ring drawn behind the avatar (bleeds out as a halo). */
    avatarRing: {
      position: "absolute",
      top: -theme.spacing.xs,
      left: -theme.spacing.xs,
      right: -theme.spacing.xs,
      bottom: -theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      opacity: 0.95,
    },
    /** Small "available now" badge pinned to the avatar's corner. */
    avatarBadge: {
      position: "absolute",
      bottom: theme.spacing.xs,
      width: theme.spacing.sm,
      height: theme.spacing.sm,
      borderRadius: theme.borderRadius.full,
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
      paddingVertical: theme.spacing.xs,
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
  });
}
