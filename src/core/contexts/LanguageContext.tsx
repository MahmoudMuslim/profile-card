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

const translations = {
  en: {
    appTitle: "ProfileCard",
    greeting: "Profile",
    subtitle: "Digital business card",
    online: "Online",
    linkedin: "LinkedIn",
    hint: "Tap any link to open my profile",
    themeToggle: "Toggle Theme",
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
    themeToggle: "تبديل السمة",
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
