/**
 * @fileoverview Theme assembly: combines colors, typography, spacing, and
 * borderRadius into a single `Theme` object per mode.
 *
 * How it works:
 * - `ThemeMode` is a union type `"light" | "dark"`.
 * - `Theme` interface bundles all design tokens for one mode.
 * - `lightTheme` / `darkTheme` are concrete theme instances.
 * - `getTheme(mode)` returns the matching theme by mode string.
 *
 * Consumers call `getTheme(mode)` or use the `useTheme()` hook (see
 * `src/core/contexts/ThemeContext.tsx`) to receive the active theme at
 * runtime. Because styles are generated inside `useGlassStyles()` using the
 * active theme, switching modes re-renders every styled component with the
 * new colors.
 */

import { lightColors, darkColors, type ThemeColors } from "./colors.ts";
import { typography, spacing, borderRadius } from "./typography.ts";

export type { ThemeColors };
export { typography, spacing, borderRadius };

export type ThemeMode = "light" | "dark";

export interface Theme {
  mode: ThemeMode;
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
}

export const lightTheme: Theme = {
  mode: "light",
  colors: lightColors,
  typography,
  spacing,
  borderRadius,
};

export const darkTheme: Theme = {
  mode: "dark",
  colors: darkColors,
  typography,
  spacing,
  borderRadius,
};

export function getTheme(mode: ThemeMode): Theme {
  return mode === "light" ? lightTheme : darkTheme;
}
