/**
 * @fileoverview Composes the liquid glass StyleSheet.
 *
 * The factory is split across four modules:
 * - `primitives.ts` — responsive maths, RTL helpers, theme-derived tints.
 * - `card.styles.ts` — card shell, glows, highlights, name, chips, divider.
 * - `avatar.styles.ts` — avatar layers + online status pill.
 * - `control.styles.ts` — social buttons and radio groups.
 *
 * `useGlassStyles` merges them into one `StyleSheet` so callers keep a single
 * flat `styles` object to forward to children.
 *
 * Usage:
 *   const styles = useGlassStyles(theme, width, height, isRTL);
 *   <View style={styles.card} />
 */

import type { Theme } from "../../../core/theme/index.ts";
import { getStyleContext } from "./primitives.ts";
import { createCardStyles } from "./card.styles.ts";
import { createAvatarStyles } from "./avatar.styles.ts";
import { createControlStyles } from "./control.styles.ts";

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
  const ctx = getStyleContext(theme, screenWidth, screenHeight, isRTL);

  return {
    ...createCardStyles(ctx),
    ...createAvatarStyles(ctx),
    ...createControlStyles(ctx),
  };
}

/** Style object returned by `useGlassStyles`, shared with child components. */
export type GlassStyles = ReturnType<typeof useGlassStyles>;
