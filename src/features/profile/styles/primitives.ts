/**
 * @fileoverview Shared style context for the liquid glass sheet factory.
 *
 * `getStyleContext` computes every value that depends on the theme, screen
 * size, or text direction exactly once, and hands it to the smaller style
 * modules (`card.styles.ts`, `control.styles.ts`). This keeps the responsive
 * maths in one place instead of repeated in each module.
 *
 * Responsiveness:
 * - `isCompact` (width < 375dp) tightens paddings.
 * - `isShort` (height < 700dp) shrinks the avatar further.
 * - `cardMaxWidth` clamps the card at 400dp on wide screens.
 *
 * RTL:
 * - `row` mirrors rows, `textStart` aligns text to the reading edge, and
 *   `writingDirection` lets the platform render Arabic correctly. No native
 *   `I18nManager` mirroring is used (see index.js).
 */

import type { Theme } from "../../../core/theme/index.ts";

export interface StyleContext {
  theme: Theme;
  isRTL: boolean;
  isCompact: boolean;
  isShort: boolean;
  tight: boolean;
  row: "row" | "row-reverse";
  textStart: "left" | "right";
  writingDirection: "ltr" | "rtl";
  cardPadding: number;
  avatarSize: number;
  cardMaxWidth: number;
  sheenColor: string;
  frostColor: string;
}

/** Derives all responsive / directional style values from the inputs. */
export function getStyleContext(
  theme: Theme,
  screenWidth: number,
  screenHeight: number,
  isRTL: boolean,
): StyleContext {
  const isCompact = screenWidth < 375;
  const isShort = screenHeight < 700;
  const tight = isCompact || isShort;

  return {
    theme,
    isRTL,
    isCompact,
    isShort,
    tight,
    row: isRTL ? "row-reverse" : "row",
    textStart: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
    cardPadding: tight ? theme.spacing.lg : theme.spacing.xxl,
    avatarSize: isShort ? 68 : isCompact ? 80 : 92,
    cardMaxWidth: Math.min(screenWidth - theme.spacing.lg * 2, 400),
    // White highlight strength differs per theme (glass only "sheens" on light).
    sheenColor:
      theme.mode === "light"
        ? "rgba(255, 255, 255, 0.35)"
        : "rgba(255, 255, 255, 0.07)",
    frostColor:
      theme.mode === "light"
        ? "rgba(255, 255, 255, 0.35)"
        : "rgba(255, 255, 255, 0.05)",
  };
}
