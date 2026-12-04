/**
 * @fileoverview ProfileScreen — top-level screen container.
 *
 * How it works:
 * 1. Reads `profile` and `socialLinks` from ProfileContext via `useProfile()`.
 * 2. Reads `theme` from ThemeContext for every color used here.
 * 3. Reads `language`/`isRTL`/`t` from LanguageContext for translated copy.
 * 4. Uses `useSafeAreaInsets()` (react-native-safe-area-context) so content
 *    never sits under the notch, status bar, or gesture navigation.
 * 5. Uses `useWindowDimensions()` for responsive padding and type scale.
 * 6. Renders `<BackgroundFX />` behind everything: the themed gradient plus
 *    drifting brand blobs the card's glass surface frosts.
 * 7. Wraps content in a `ScrollView` so tiny screens can scroll, while
 *    `flexGrow: 1` + `justifyContent: "center"` keeps normal screens centered.
 *
 * Safe areas: the ScrollView's content container adds
 * `insets.top` / `insets.bottom` to its padding, so the layout adapts to any
 * device without hardcoded guesses.
 */

import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";
import BackgroundFX from "./BackgroundFX.tsx";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const isCompact = width < 375;
  const isShort = height < 700;
  const gap = isCompact || isShort ? spacing.md : spacing.lg;

  const textDirection = {
    writingDirection: isRTL ? ("rtl" as const) : ("ltr" as const),
  };

  return (
    <View style={styles.screen}>
      <BackgroundFX />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.container,
          {
            paddingTop: insets.top + (isShort ? spacing.md : spacing.xl),
            paddingBottom: insets.bottom + spacing.lg,
            paddingHorizontal: isCompact ? spacing.md : spacing.xl,
            gap,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text
            style={[
              styles.headerTitle,
              {
                color: theme.colors.textPrimary,
                fontSize: isCompact ? 26 : 30,
                ...textDirection,
              },
            ]}
          >
            {t("greeting")}
          </Text>
          <Text
            style={[
              styles.headerSubtitle,
              { color: theme.colors.textMuted, ...textDirection },
            ]}
          >
            {t("subtitle")}
          </Text>
          {/* Short brand gradient underline (visual anchor under the header). */}
          <LinearGradient
            colors={theme.colors.brandGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.headerAccent}
          />
        </View>
        <ProfileCard profile={profile} socialLinks={socialLinks} />
        <Text style={[styles.footer, { color: theme.colors.textMuted }]}>
          {t("builtWith")}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  /** Full-screen wrapper; the gradient lives in `BackgroundFX`. */
  screen: {
    flex: 1,
  },
  /** Scroll container fills the safe area. */
  scroll: {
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
    fontWeight: "800",
    letterSpacing: -0.8,
    textAlign: "center",
  },
  /** Subtitle line under the greeting. */
  headerSubtitle: {
    fontSize: 13,
    marginTop: 2,
    textAlign: "center",
  },
  /** Brand gradient underline below the header copy. */
  headerAccent: {
    marginTop: spacing.sm,
    width: 44,
    height: 3,
    borderRadius: 2,
  },
  /** Footer credit text. */
  footer: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default ProfileScreen;
