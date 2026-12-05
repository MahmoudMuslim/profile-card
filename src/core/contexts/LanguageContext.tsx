/**
 * @fileoverview Language context provider and hook with AR/EN translations.
 *
 * How it works:
 * 1. `LanguageProvider` holds the current language (`"en"` | `"ar"`) in
 *    React state and exposes `setLanguage(lang)` to switch.
 * 2. RTL is driven entirely in JavaScript: components read `isRTL` and flip
 *    row direction / text alignment themselves. Native `I18nManager.forceRTL`
 *    is intentionally NOT used because it only applies after a full app
 *    reload (which looked like a broken layout) — this way switching is
 *    instant and deterministic.
 * 3. The `t(key)` lookup function returns the translated string for the
 *    active language from the `translations` dictionary.
 * 4. It exposes `{ language, isRTL, setLanguage, t }` through React Context.
 * 5. `useLanguage()` reads the context and throws a clear error if used
 *    outside a `LanguageProvider`.
 *
 * Translations dictionary (`translations`):
 *   Keys shared by both languages: appTitle, greeting, subtitle, online,
 *   linkedin, hint, appearance, light, dark, language, languageEN,
 *   languageAR, builtWith.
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
    qaQuestion: "What is the difference between Expo and React Native CLI apps?",
    qaAnswer: "Expo is a managed workflow: you start with Expo Go, write pure JavaScript, and let Expo handle native code and builds — ideal for fast prototyping and teams that don't want to touch Xcode or Android Studio. React Native CLI (bare workflow) gives you the full android/ios native folders, direct control over native modules and build config, but requires Xcode/Android Studio and manual native setup. Choose Expo for speed and simplicity; choose CLI when you need deep native customization.",
    qaTitle: "Q & A",
    back: "Back",
    answer: "Answer",
    backToProfile: "Back to profile card",
    viewQA: "View Q & A",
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
    qaQuestion: "ما الفرق بين Expo وتطبيقات React Native CLI؟",
    qaAnswer: "Expo هو سير عمل مُدار: تبدأ باستخدام Expo Go، وتكتب بلغة JavaScript خالصة، ويدير Expo الكود الأصلي والبناء نيابة عنك — مثالي للتجريب السريع وفرق لا ترغب في لمس Xcode أو Android Studio. React Native CLI (سير العمل العاري) يمنحك مجلدي android/ios الأصليين والتحكم المباشر في الوحدات الأصلية وإعدادات البناء، لكنه يتطلب Xcode و Android Studio وإعدادًا أصليًا يدويًا. اختر Expo للسرعة والبساطة؛ واختر CLI عند الحاجة إلى تخصيص أصلي عميق.",
    qaTitle: "أسئلة وأجوبة",
    back: "العودة",
    answer: "الإجابة",
    backToProfile: "العودة لبطاقة الملف الشخصي",
    viewQA: "عرض السؤال والجواب",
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
