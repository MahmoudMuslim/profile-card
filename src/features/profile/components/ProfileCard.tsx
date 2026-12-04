/**
 * @fileoverview ProfileCard component — the main liquid glass profile card.
 *
 * Architecture:
 * - Receives `profile` (name, role, socialLinks) and `socialLinks` array as props.
 * - Reads `theme` from ThemeContext (colors + toggleTheme) and `language` from
 *   LanguageContext (isRTL + translation function `t`).
 * - Builds responsive glass styles via `useGlassStyles(theme, isCompact, isRTL)`.
 *
 * Liquid glass rendering order (z-order):
 *   1. `card` — translucent surface container
 *   2. `blurOverlay` — expo-blur BlurView (frosts content behind the card)
 *   3. `accent` — thin brand bar at top
 *   4. `glassGlow` — oversized neon glow behind card edges
 *   5. `header` content — avatar + status + name + role
 *   6. `divider` — hairline separator
 *   7. `socialContainer` — array of link buttons
 *   8. `hint` — caption
 *   9. Theme/Language toggle buttons at the bottom
 *
 * Interactions:
 * - Link buttons: press opens the URL via `Linking.openURL()` with an animated
 *   scale press-down effect (Animated.timing 0.97 → 1).
 * - Theme toggle: flips light/dark mode and adjusts StatusBar bar style.
 * - Language toggle: flips en ↔ ar and forces RTL/LTR via I18nManager.
 *
 * RTL handling:
 * - Social icons are mirrored with `scaleX: -1` when `isRTL` is true.
 * - Label textAlign flips between right/left.
 *
 * Responsiveness:
 * - `isCompact` (screenWidth < 375dp via `useWindowDimensions`) reduces avatar
 *   size and padding.
 */

import {
  Linking,
  Pressable,
  Text,
  View,
  Animated,
  StatusBar,
  I18nManager,
  useWindowDimensions,
} from "react-native";
import { BlurView, useGlassStyles } from "../styles/ProfileCard.style.ts";
import type { Profile, SocialLink } from "../../../core/types/profile.types.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";

interface ProfileCardProps {
  profile: Profile;
  socialLinks: readonly SocialLink[];
  onLinkPress?: (url: string) => void;
}

function ProfileCard({ profile, socialLinks, onLinkPress }: ProfileCardProps) {
  const { name, role } = profile;
  const { theme, toggleTheme } = useTheme();
  const { language, isRTL, setLanguage, t } = useLanguage();
  const { width: screenWidth } = useWindowDimensions();
  const isCompact = screenWidth < 375;

  // Build liquid glass styles from the active theme + screen metrics.
  const styles = useGlassStyles(theme, isCompact, isRTL);

  // Shared animation value for press feedback on link buttons.
  const scaleAnim = new Animated.Value(1);

  /**
   * Opens a social link URL with a press-down animation.
   * Falls back to an optional onLinkPress callback if provided.
   */
  const handleLinkPress = (url: string) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    if (onLinkPress) {
      onLinkPress(url);
    } else {
      Linking.openURL(url).catch(() => {});
    }
  };

  /** Toggles light/dark theme and updates StatusBar contrast. */
  const handleThemeToggle = () => {
    toggleTheme();
    StatusBar.setBarStyle(
      theme.mode === "light" ? "light-content" : "dark-content",
    );
  };

  /** Toggles English ↔ Arabic and forces native RTL/LTR layout. */
  const handleLanguageToggle = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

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
          {/* Online status pill with animated dot. */}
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
            <Pressable
              key={link.id}
              style={[
                styles.socialButton,
                link.color === theme.colors.primary
                  ? styles.socialButtonActive
                  : null,
              ]}
              onPressIn={() => {
                Animated.timing(scaleAnim, {
                  toValue: 0.97,
                  duration: 80,
                  useNativeDriver: true,
                }).start();
              }}
              onPressOut={() => {
                Animated.timing(scaleAnim, {
                  toValue: 1,
                  duration: 80,
                  useNativeDriver: true,
                }).start();
              }}
              onPress={() => handleLinkPress(link.url)}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Text
                  style={[
                    styles.icon,
                    { color: link.color },
                    { transform: [{ scaleX: isRTL ? -1 : 1 }] },
                  ]}
                >
                  {link.icon}
                </Text>
                <Text
                  style={[
                    styles.label,
                    { color: link.color },
                    { textAlign: isRTL ? "right" : "left" },
                  ]}
                >
                  {link.label}
                </Text>
              </Animated.View>
            </Pressable>
          ))}
        </View>
        <Text style={styles.hint}>{t("hint")}</Text>
        {/* Bottom action row: theme + language toggles. */}
        <View style={{ marginTop: theme.spacing.md, flexDirection: "row", gap: theme.spacing.sm }}>
          <Pressable style={[styles.socialButton, { backgroundColor: theme.colors.surface }]} onPress={handleThemeToggle}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{theme.mode === "light" ? "🌙 " + t("themeToggle") : "☀️ " + t("themeToggle")}</Text>
          </Pressable>
          <Pressable style={[styles.socialButton, { backgroundColor: theme.colors.surface }]} onPress={handleLanguageToggle}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{language === "en" ? "🇸🇦 " + t("languageAR") : "🇬🇧 " + t("languageEN")}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default ProfileCard;
