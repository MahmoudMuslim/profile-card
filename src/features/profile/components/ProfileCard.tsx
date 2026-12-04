/**
 * @fileoverview ProfileCard component — the main liquid glass profile card.
 *
 * Architecture:
 * - Receives `profile` (name, role) and `socialLinks` array as props.
 * - Reads `theme`/`setTheme` from ThemeContext and `language`/`isRTL`/`t` from
 *   LanguageContext.
 * - Builds responsive glass styles via `useGlassStyles(theme, screenWidth, isRTL)`
 *   and passes them to the child components (`SocialLinkButton`, `RadioGroup`)
 *   so every visual token stays in one place.
 *
 * Liquid glass rendering order (z-order):
 *   1. `card` — translucent surface container
 *   2. `blurOverlay` — expo-blur BlurView (frosts content behind the card)
 *   3. `accent` — thin brand bar at top
 *   4. `glassGlow` — oversized neon glow behind card edges
 *   5. `header` content — avatar + status + name + role
 *   6. `divider` — hairline separator
 *   7. social link buttons
 *   8. `hint` — caption
 *   9. `settings` — Appearance + Language radio groups
 *
 * State controls:
 * - Theme radio: Light / Dark → `setTheme(mode)`.
 * - Language radio: English / Arabic → `setLanguage("en" | "ar")`, which also
 *   flips native RTL through `I18nManager`.
 *
 * Responsiveness:
 * - `isCompact` (screenWidth < 375dp via `useWindowDimensions`) reduces avatar
 *   size and padding (handled inside `useGlassStyles`).
 */

import { Text, View, useWindowDimensions } from "react-native";
import { BlurView, useGlassStyles } from "../styles/ProfileCard.style.ts";
import type { Profile, SocialLink } from "../../../core/types/profile.types.ts";
import type { ThemeMode } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import SocialLinkButton from "./SocialLinkButton.tsx";
import RadioGroup, { type RadioOption } from "./RadioGroup.tsx";

interface ProfileCardProps {
  profile: Profile;
  socialLinks: readonly SocialLink[];
  onLinkPress?: (url: string) => void;
}

function ProfileCard({ profile, socialLinks, onLinkPress }: ProfileCardProps) {
  const { name, role } = profile;
  const { theme, setTheme } = useTheme();
  const { language, isRTL, setLanguage, t } = useLanguage();
  const { width: screenWidth } = useWindowDimensions();

  // Build liquid glass styles from the active theme + screen metrics.
  const styles = useGlassStyles(theme, screenWidth, isRTL);

  // Radio options are rebuilt each render so labels follow the active language.
  const themeOptions: RadioOption[] = [
    { value: "light", label: t("light"), icon: "☀️" },
    { value: "dark", label: t("dark"), icon: "🌙" },
  ];
  const languageOptions: RadioOption[] = [
    { value: "en", label: t("languageEN"), icon: "🇬🇧" },
    { value: "ar", label: t("languageAR"), icon: "🇸🇦" },
  ];

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        {/* Blur overlay: frosts whatever is behind the card (liquid glass core). */}
        <BlurView style={styles.blurOverlay} intensity={10} />
        {/* Brand accent bar at top of card. */}
        <View style={styles.accent} />
        {/* Neon glow bleeding beyond card edges. */}
        <View style={styles.glassGlow} />
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            {/* Glow behind the avatar circle. */}
            <View style={styles.avatarGlow} />
            {/* Circular avatar showing the first letter of the name. */}
            <View style={styles.avatarWrap}>
              <Text style={styles.avatarText}>{name.charAt(0)}</Text>
            </View>
          </View>
          {/* Online status pill with status dot. */}
          <View style={styles.status}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{t("online")}</Text>
          </View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
        {/* Hairline divider between header and links. */}
        <View style={styles.divider} />
        <View style={styles.socialContainer}>
          {socialLinks.map((link) => (
            <SocialLinkButton
              key={link.id}
              link={link}
              styles={styles}
              isRTL={isRTL}
              onLinkPress={onLinkPress}
            />
          ))}
          <Text style={styles.hint}>{t("hint")}</Text>
          {/* Exclusive choices rendered as segmented radio buttons. */}
          <View style={styles.settings}>
            <View style={styles.settingsGroup}>
              <Text style={styles.settingsLabel}>{t("appearance")}</Text>
              <RadioGroup
                options={themeOptions}
                value={theme.mode}
                onChange={(value) => setTheme(value as ThemeMode)}
                styles={styles}
              />
            </View>
            <View style={styles.settingsGroup}>
              <Text style={styles.settingsLabel}>{t("language")}</Text>
              <RadioGroup
                options={languageOptions}
                value={language}
                onChange={(value) => setLanguage(value as "en" | "ar")}
                styles={styles}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

export default ProfileCard;
