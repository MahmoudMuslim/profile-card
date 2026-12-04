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
