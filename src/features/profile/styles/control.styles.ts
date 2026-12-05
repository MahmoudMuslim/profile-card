/**
 * @fileoverview Control styles for the profile card's interactive area.
 *
 * Covers the social links container and buttons, the hint caption, and the
 * segmented radio groups used for theme + language. All values come from
 * `StyleContext`, so buttons mirror in RTL and shrink on small screens.
 */

import { StyleSheet } from "react-native";
import type { StyleContext } from "./primitives.ts";

export function createControlStyles(ctx: StyleContext) {
  const { theme, isRTL, isShort, row, textStart, writingDirection, cardPadding } =
    ctx;

  return StyleSheet.create({
    /** Social links container (holds link buttons + settings). */
    socialContainer: {
      width: "100%",
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.lg,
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
      shadowOffset: { width: 0, height: theme.spacing.xs },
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
      paddingVertical: theme.spacing.xs,
    },
    /** Gradient wash layered over the link button's glass surface. */
    socialFill: {
      ...StyleSheet.absoluteFill,
      borderRadius: theme.borderRadius.lg,
    },
    /** "Open externally" arrow at the end of the link row (mirrors in RTL). */
    arrow: {
      ...theme.typography.small,
      color: theme.colors.textMuted,
      transform: [{ scaleX: isRTL ? -1 : 1 }],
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
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
      writingDirection,
    },
    /** Stack of radio groups (appearance + language). */
    settings: {
      width: "100%",
      marginTop: theme.spacing.md,
      gap: theme.spacing.md,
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
      textAlign: textStart,
      writingDirection,
    },
    /** Radio track: translucent pill containing the options. */
    segmented: {
      flexDirection: row,
      width: "100%",
      padding: theme.spacing.xs,
      gap: theme.spacing.xs,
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
      paddingHorizontal: theme.spacing.sm,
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
