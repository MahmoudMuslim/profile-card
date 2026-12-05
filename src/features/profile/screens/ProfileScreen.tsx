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
 * 8. Renders a "View Q & A" button below the card that navigates to the
 *    dedicated Q/A page (`QAScreen`) via `onViewQA`.
 *
 * Safe areas: the ScrollView's content container adds
 * `insets.top` / `insets.bottom` to its padding, so the layout adapts to any
 * device without hardcoded guesses.
 */

import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useRef } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";
import BackgroundFX from "./BackgroundFX.tsx";
import { GlassBackdrop } from "../../../core/components/GlassBackdrop.tsx";
import { useGlassStyles } from "../styles/ProfileCard.style.ts";

interface ProfileScreenProps {
  onViewQA: () => void;
}

function ProfileScreen({ onViewQA }: ProfileScreenProps) {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  // Build liquid glass styles so the card shares the same glass sheet.
  const styles = useGlassStyles(theme, screenWidth, screenHeight, isRTL);

  // Blur target for Android glass: the card's BlurView frosts this backdrop,
  // so the glass actually blurs the gradient + drifting blobs instead of
  // painting a flat tint (Glassy UI's Android pattern).
  const backdropRef = useRef(null);

  const isCompact = screenWidth < 375;
  const isShort = screenHeight < 700;
  const gap = isCompact || isShort ? spacing.md : spacing.lg;

  const textDirection = {
    writingDirection: isRTL ? ("rtl" as const) : ("ltr" as const),
  };

  return (
    <View style={screenStyles.screen}>
      {/* Backdrop that Android's BlurView blurs. Fills the screen behind the card. */}
      <GlassBackdrop ref={backdropRef} style={screenStyles.backdrop}>
        <BackgroundFX />
      </GlassBackdrop>
      <ScrollView
        style={screenStyles.scroll}
        contentContainerStyle={[
          screenStyles.container,
          {
            paddingTop: insets.top + (isShort ? spacing.md : spacing.xl),
            paddingBottom: insets.bottom + spacing.lg,
            paddingHorizontal: isCompact ? spacing.md : spacing.xl,
            gap,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={screenStyles.header}>
          <Text
            style={[
              screenStyles.headerTitle,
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
              screenStyles.headerSubtitle,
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
            style={screenStyles.headerAccent}
          />
        </View>
        <ProfileCard profile={profile} socialLinks={socialLinks} blurTarget={backdropRef} />
        {/* Navigate to the dedicated Q/A page. */}
        <Pressable style={screenStyles.viewQA} onPress={onViewQA} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={screenStyles.viewQAText}>➤ {t("viewQA")}</Text>
        </Pressable>
        <Text style={[screenStyles.footer, { color: theme.colors.textMuted }]}>
          {t("builtWith")}
        </Text>
      </ScrollView>
    </View>
  );
}

const screenStyles = StyleSheet.create({
  /** Full-screen wrapper; the gradient lives in `BackgroundFX`. */
  screen: {
    flex: 1,
  },
  /** Blur target: fills the screen behind scrollable content so Android's
   * `BlurView.blurTarget` can frost the gradient + blobs. */
  backdrop: {
    ...StyleSheet.absoluteFill,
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
  /** "View Q & A" trigger button below the card. */
  viewQA: {
    alignItems: "center",
    marginTop: spacing.lg,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  /** "View Q & A" trigger label. */
  viewQAText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    fontWeight: "600",
  },
  /** Footer credit text. */
  footer: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default ProfileScreen;
