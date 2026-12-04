/**
 * @fileoverview ProfileCard component — the main liquid glass profile card.
 *
 * Architecture:
 * - Receives `profile` (name, role) and `socialLinks` array as props.
 * - Reads `theme`/`setTheme` from ThemeContext and `language`/`isRTL`/`t` from
 *   LanguageContext.
 * - Builds responsive glass styles via
 *   `useGlassStyles(theme, screenWidth, screenHeight, isRTL)` and forwards
 *   them to the child components (`SocialLinkButton`, `RadioGroup`) so every
 *   visual token stays in one place.
 *
 * Liquid glass rendering order (back to front):
 *   1. `glassGlow` / `glassGlowSecondary` — two tinted ellipses spilling out
 *      from opposite corners of the card (they sit BEHIND the card).
 *   2. `card` — translucent surface with a strong glass border.
 *   3. `blurOverlay` — expo-blur BlurView (frosts the content behind).
 *   4. `sheen` — translucent highlight across the top third of the glass.
 *   5. `accent` — thin brand bar at the top edge.
 *   6. Header content — avatar, status pill, name, role.
 *   7. `divider` — hairline separator.
 *   8. Social link buttons.
 *   9. `hint` — caption.
 *  10. `settings` — Appearance + Language radio groups.
 *
 * State controls:
 * - Theme radio: Light / Dark → `setTheme(mode)`.
 * - Language radio: English / Arabic → `setLanguage("en" | "ar")`; rows and
 *   text flip through `isRTL` (no app reload needed).
 *
 * Responsiveness:
 * - `isCompact` (width < 375dp) and `isShort` (height < 700dp) shrink the
 *   avatar and tighten padding so the whole card fits smaller phones.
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
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  // Build liquid glass styles from the active theme + screen metrics + RTL.
  const styles = useGlassStyles(theme, screenWidth, screenHeight, isRTL);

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
      {/* Neon glow ellipses behind the card (liquid spill at two corners). */}
      <View style={styles.glassGlow} pointerEvents="none" />
      <View style={styles.glassGlowSecondary} pointerEvents="none" />
      <View style={styles.card}>
        {/* Blur overlay: frosts whatever is behind the card (glass core). */}
        <BlurView
          style={styles.blurOverlay}
          intensity={30}
          tint={theme.mode}
          pointerEvents="none"
        />
        {/* Top highlight: light catching the sheet of glass. */}
        <View style={styles.sheen} pointerEvents="none" />
        {/* Brand accent bar at top of card. */}
        <View style={styles.accent} />
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            {/* Glow behind the avatar circle. */}
            <View style={styles.avatarGlow} />
            {/* Circular avatar showing the first letter of the name. */}
            <View style={styles.avatarWrap}>
              <Text style={styles.avatarText}>{name.charAt(0)}</Text>
            </View>
          </View>
          {/* Online status pill. */}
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
