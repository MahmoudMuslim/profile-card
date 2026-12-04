import { createContext, useContext, useState, type ReactNode } from "react";
import type { Theme, ThemeColors, ThemeMode } from "../../core/theme/index.ts";
import { getTheme, lightTheme } from "../../core/theme/index.ts";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  getColors: () => ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const currentTheme = getTheme(mode);
  const getColors = () => currentTheme.colors;

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme, getColors }}>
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
