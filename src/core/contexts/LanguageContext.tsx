/**
 * @fileoverview Language context provider and hook with AR/EN translations.
 *
 * How it works:
 * 1. `LanguageProvider` holds the current language (`"en"` | `"ar"`) in
 *    React state and exposes `setLanguage(lang)` to switch.
 * 2. When switching to Arabic it calls `I18nManager.forceRTL(true)` so the
 *    entire app flips to right-to-left layout; switching back to English
 *    calls `forceRTL(false)`.
 * 3. The `t(key)` lookup function returns the translated string for the
 *    active language from the `translations` dictionary.
 * 4. It exposes `{ language, isRTL, setLanguage, t }` through React Context.
 * 5. `useLanguage()` reads the context and throws a clear error if used
 *    outside a `LanguageProvider`.
 *
 * RTL handling:
 * - Components read `isRTL` and flip `textAlign` / `scaleX` for icons.
 * - `I18nManager` handles automatic layout mirroring (flex direction,
 *   start/end alignment) for the native side.
 *
 * Translations dictionary (`translations`):
 *   Keys shared by both languages: appTitle, greeting, subtitle, online,
 *   linkedin, hint, appearance, light, dark, language, languageEN, languageAR,
 *   builtWith.
 *
 * Usage:
 *   <LanguageProvider>
 *     <App />
 *   </LanguageProvider>
 *   // inside a component:
 *   const { language, isRTL, setLanguage, t } = useLanguage();
 *   <Text>{t("greeting")}</Text>
 */

import { createContext, useContext, useState, type ReactNode } from "react";
import { I18nManager } from "react-native";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  isRTL: boolean;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Bilingual string dictionary.
 * - `en`: English strings (default).
 * - `ar`: Arabic strings.
 * Both objects share the same key set so `t(key)` is type-safe.
 */
const translations = {
  en: {
    appTitle: "ProfileCard",
    greeting: "Profile",
    subtitle: "Digital business card",
    online: "Online",
    linkedin: "LinkedIn",
    hint: "Tap any link to open my profile",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    language: "Language",
    languageToggle: "Toggle Language",
    languageEN: "English",
    languageAR: "Arabic",
    builtWith: "Built with React Native & Expo",
  },
  ar: {
    appTitle: "بطاقة الملف الشخصي",
    greeting: "الملف الشخصي",
    subtitle: "بطاقة أعمال رقمية",
    online: "متصل",
    linkedin: "لينكد إن",
    hint: "اضغط على أي رابط لفتح حسابي",
    appearance: "المظهر",
    light: "فاتح",
    dark: "داكن",
    language: "اللغة",
    languageToggle: "تغيير اللغة",
    languageEN: "الإنجليزية",
    languageAR: "العربية",
    builtWith: "مبني باستخدام React Native و Expo",
  },
} as const;

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>("en");
  const isRTL = language === "ar";

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (lang === "ar") {
      I18nManager.forceRTL(true);
    } else {
      I18nManager.forceRTL(false);
    }
  };

  const t = (key: string) => {
    return translations[language][key as keyof (typeof translations)["en"]];
  };

  return (
    <LanguageContext.Provider value={{ language, isRTL, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export type { LanguageContextType };
