/**
 * @fileoverview Theme context provider and hook.
 *
 * How it works:
 * 1. `ThemeProvider` holds the current mode (`"light"` | `"dark"`) in React
 *    state and exposes `setTheme(mode)` (used by the radio buttons) and
 *    `toggleTheme()` (flip between modes).
 * 2. It computes the active `Theme` object via `getTheme(mode)` and passes
 *    `{ theme, toggleTheme, getColors }` down through React Context.
 * 3. `useTheme()` reads the context and throws a clear error if used outside
 *    a `ThemeProvider`.
 * 4. Components call `useTheme()` to read `theme.colors` (for styling) and
 *    `toggleTheme()` (to switch modes). The `StatusBar` bar style is also
 *    toggled to match (dark-content on light, light-content on dark).
 *
 * Usage:
 *   <ThemeProvider>
 *     <App />
 *   </ThemeProvider>
 *   // inside a component:
 *   const { theme, toggleTheme } = useTheme();
 */

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Theme, ThemeColors, ThemeMode } from "../../core/theme/index.ts";
import { getTheme, lightTheme } from "../../core/theme/index.ts";

interface ThemeContextType {
  theme: Theme;
  /** Set an explicit mode (used by the radio buttons). */
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  getColors: () => ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Local state persists the selected theme for the lifetime of the app.
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const currentTheme = getTheme(mode);
  const getColors = () => currentTheme.colors;

  return (
    <ThemeContext.Provider
      value={{ theme: currentTheme, setTheme: setMode, toggleTheme, getColors }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export { lightTheme };
export type { ThemeContextType };
