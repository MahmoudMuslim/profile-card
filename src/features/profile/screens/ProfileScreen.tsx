/**
 * @fileoverview ProfileScreen — top-level screen container.
 *
 * How it works:
 * 1. Reads `profile` and `socialLinks` from ProfileContext via `useProfile()`.
 * 2. Reads `theme` from ThemeContext for every color used here.
 * 3. Reads `language`/`t` from LanguageContext for translated copy.
 * 4. Uses `useSafeAreaInsets()` (react-native-safe-area-context) so content
 *    never sits under the notch, status bar, or gesture navigation.
 * 5. Uses `useWindowDimensions()` for responsive padding and type scale.
 * 6. Paints two large, soft brand-colored `blob` circles behind the card.
 *    They are what the card's BlurView frosts, which is what makes the liquid
 *    glass read as "liquid" rather than a flat translucent panel.
 * 7. Wraps everything in a `ScrollView` so tiny screens can scroll, while
 *    `flexGrow: 1` + `justifyContent: "center"` keeps normal screens centered.
 *
 * Safe areas: the ScrollView's content container adds
 * `insets.top` / `insets.bottom` to its padding, so the layout adapts to any
 * device without hardcoded guesses.
 */

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const isCompact = width < 375;
  const isShort = height < 700;
  const gap = isCompact || isShort ? spacing.md : spacing.lg;

  return (
    <View style={styles.screen}>
      {/* Background blobs: the colored "liquid" the glass card blurs. */}
      <View
        pointerEvents="none"
        style={[styles.blob, styles.blobTop, { backgroundColor: theme.colors.primaryLight }]}
      />
      <View
        pointerEvents="none"
        style={[styles.blob, styles.blobBottom, { backgroundColor: theme.colors.primaryLight }]}
      />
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
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {t("greeting")}
          </Text>
          <Text
            style={[
              styles.headerSubtitle,
              {
                color: theme.colors.textMuted,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {t("subtitle")}
          </Text>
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
  /** Full-screen wrapper (background painted by the themed AppShell). */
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
  /** Decorative circle used behind the glass card. */
  blob: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    opacity: 0.9,
  },
  /** Top-right blob. */
  blobTop: {
    top: -90,
    right: -110,
  },
  /** Bottom-left blob. */
  blobBottom: {
    bottom: -130,
    left: -120,
    width: 360,
    height: 360,
    borderRadius: 180,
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
  /** Footer credit text. */
  footer: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default ProfileScreen;
