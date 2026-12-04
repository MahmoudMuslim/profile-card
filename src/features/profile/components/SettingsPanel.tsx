/**
 * @fileoverview Appearance + language radio controls.
 *
 * Kept in its own component so `ProfileCard` stays focused on composition and
 * animation. Labels come from the language context (`t`), values from the
 * theme/language contexts; both groups use the shared `RadioGroup`.
 */

import { Text, View } from "react-native";
import type { ThemeMode } from "../../../core/theme/index.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";
import RadioGroup, { type RadioOption } from "./RadioGroup.tsx";

interface SettingsPanelProps {
  styles: GlassStyles;
  themeMode: ThemeMode;
  language: "en" | "ar";
  onThemeChange: (mode: ThemeMode) => void;
  onLanguageChange: (language: "en" | "ar") => void;
  t: (key: string) => string;
}

function SettingsPanel({
  styles,
  themeMode,
  language,
  onThemeChange,
  onLanguageChange,
  t,
}: SettingsPanelProps) {
  // Rebuilt each render so labels follow the active language.
  const themeOptions: RadioOption[] = [
    { value: "light", label: t("light"), icon: "☀️" },
    { value: "dark", label: t("dark"), icon: "🌙" },
  ];
  const languageOptions: RadioOption[] = [
    { value: "en", label: t("languageEN"), icon: "🇬🇧" },
    { value: "ar", label: t("languageAR"), icon: "🇪🇬" },
  ];

  return (
    <View style={styles.settings}>
      <View style={styles.settingsGroup}>
        <Text style={styles.settingsLabel}>{t("appearance")}</Text>
        <RadioGroup
          options={themeOptions}
          value={themeMode}
          onChange={(value) => onThemeChange(value as ThemeMode)}
          styles={styles}
        />
      </View>
      <View style={styles.settingsGroup}>
        <Text style={styles.settingsLabel}>{t("language")}</Text>
        <RadioGroup
          options={languageOptions}
          value={language}
          onChange={(value) => onLanguageChange(value as "en" | "ar")}
          styles={styles}
        />
      </View>
    </View>
  );
}

export default SettingsPanel;
