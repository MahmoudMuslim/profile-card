/**
 * @fileoverview ProfileScreen — top-level screen container.
 *
 * How it works:
 * 1. Reads `profile` and `socialLinks` from ProfileContext via `useProfile()`.
 * 2. Reads `theme` from ThemeContext (for dynamic background/text colors).
 * 3. Reads `language`/`isRTL`/`t` from LanguageContext (translated strings).
 * 4. Uses `useWindowDimensions()` to detect compact vs wide screens and applies
 *    responsive padding.
 * 5. Sets `StatusBar` bar style to match the active theme (dark-content on
 *    light mode, light-content on dark mode).
 * 6. Renders a header, the ProfileCard, and a footer credit.
 *
 * Layout:
 * - `ScrollView` (not a plain View) so the card + settings stay reachable on
 *   short screens; content keeps its natural height and scrolls when needed.
 * - Full-screen background colored by `theme.colors.background`.
 */

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  StatusBar,
} from "react-native";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { width: screenWidth } = useWindowDimensions();
  const isCompact = screenWidth < 375;

  // Match StatusBar text contrast to the active theme background.
  StatusBar.setBarStyle(
    theme.mode === "light" ? "dark-content" : "light-content",
  );

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={[
        styles.container,
        {
          paddingHorizontal: isCompact ? spacing.md : spacing.xl,
          paddingTop: spacing.xxl,
          paddingBottom: spacing.xxl,
          gap: isCompact ? spacing.lg : spacing.xl,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>
          {t("greeting")}
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textMuted }]}>
          {t("subtitle")}
        </Text>
      </View>
      <ProfileCard profile={profile} socialLinks={socialLinks} />
      <Text style={[styles.footer, { color: theme.colors.textMuted }]}>
        {t("builtWith")}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  /** Scroll container filling the screen (background applied dynamically). */
  screen: {
    flex: 1,
  },
  /** Scrollable content: grows to fill the viewport when content is short. */
  container: {
    flexGrow: 1,
    justifyContent: "center",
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
