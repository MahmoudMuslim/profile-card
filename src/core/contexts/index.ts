/**
 * @fileoverview Context barrel export.
 *
 * Re-exports providers and hooks from ThemeContext and LanguageContext so
 * consumers can import from a single path.
 */

export { ThemeProvider, useTheme, type ThemeContextType } from "./ThemeContext.tsx";
export {
  LanguageProvider,
  useLanguage,
  type LanguageContextType,
} from "./LanguageContext.tsx";
