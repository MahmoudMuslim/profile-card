/**
 * @fileoverview ProfileScreen — top-level screen container.
 *
 * How it works:
 * 1. Reads `profile` and `socialLinks` from ProfileContext via `useProfile()`.
 * 2. Reads `theme` from ThemeContext (for dynamic background/text colors).
 * 3. Reads `language`/`isRTL`/`t` from LanguageContext (for translated strings).
 * 4. Uses `useWindowDimensions()` to detect compact vs wide screens and applies
 *    responsive padding.
 * 5. Sets `StatusBar` bar style to match the active theme (dark-content on
 *    light mode, light-content on dark mode).
 * 6. Renders a header with translated greeting/subtitle, the ProfileCard, and
 *    a footer credit.
 *
 * Layout:
 * - Full-screen flex container colored by `theme.colors.background`.
 * - Header is centered above the card.
 * - ProfileCard handles its own internal glass styling.
 * - Footer shows "Built with React Native & Expo" (translated).
 */

import { StyleSheet, Text, View, useWindowDimensions, StatusBar } from "react-native";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { language, isRTL, t } = useLanguage();
  const { width: screenWidth } = useWindowDimensions();
  const isCompact = screenWidth < 375;

  // Match StatusBar text contrast to the active theme background.
  StatusBar.setBarStyle(
    theme.mode === "light" ? "dark-content" : "light-content",
  );

  return (
    <View style={[{ ...styles.container, backgroundColor: theme.colors.background }, { paddingHorizontal: isCompact ? spacing.md : spacing.xl }, { paddingTop: spacing.xxl }]}>
      <View style={[styles.header, { marginBottom: isCompact ? spacing.lg : spacing.xl }]}>
        <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>{t("greeting")}</Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textMuted }]}>{t("subtitle")}</Text>
      </View>
      <ProfileCard profile={profile} socialLinks={socialLinks} />
      <Text style={[styles.footer, { color: theme.colors.textMuted }]}>
        {t("builtWith")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  /** Full-screen flex container (background color applied dynamically). */
  container: {
    flex: 1,
  },
  /** Centered header above the card. */
  header: {
    alignItems: "center",
  },
  /** Greeting heading (translated). */
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
  },
  /** Subtitle line under the greeting. */
  headerSubtitle: {
    fontSize: 14,
    marginTop: spacing.xs,
  },
  /** Footer credit text. */
  footer: {
    marginTop: spacing.lg,
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default ProfileScreen;
