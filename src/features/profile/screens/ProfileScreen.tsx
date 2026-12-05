/**
 * @fileoverview ProfileScreen — top-level screen container.
 *
 * How it works:
 * 1. Reads `profile` and `socialLinks` from ProfileContext via `useProfile()`.
 * 2. Reads `theme` from ThemeContext for every color used here.
 * 3. Reads `language`/`isRTL`/`t` from LanguageContext for translated copy.
 * 4. Wraps content in `SafeAreaView` so nothing sits under the notch, status
 *    bar, or gesture navigation — padding comes from real device metrics.
 * 5. Uses `useWindowDimensions()` for responsive padding and type scale.
 * 6. Renders `<BackgroundFX />` behind everything: the themed gradient plus
 *    drifting brand blobs the card's glass surface frosts.
 * 7. Renders a "View Q & A" button below the card that navigates to the
 *    dedicated Q/A page (`QAScreen`) via `onViewQA`.
 *
 * Safe areas: `SafeAreaView` applies `insets.top` / `insets.bottom` / side
 * insets automatically, so the card + links never hide under system UI.
 */

import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";
import BackgroundFX from "./BackgroundFX.tsx";
import { GlassBackdrop } from "../../../core/components/GlassBackdrop.tsx";

interface ProfileScreenProps {
  onViewQA: () => void;
}

function ProfileScreen({ onViewQA }: ProfileScreenProps) {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t, isRTL } = useLanguage();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const isCompact = screenWidth < 375;
  const isShort = screenHeight < 700;
  const gap = isCompact || isShort ? spacing.md : spacing.lg;

  const textDirection = {
    writingDirection: isRTL ? ("rtl" as const) : ("ltr" as const),
  };

  return (
    <SafeAreaView style={screenStyles.screen} edges={["top", "bottom", "left", "right"]}>
      {/* Backdrop that Android's BlurView blurs. Fills the screen behind the card. */}
      <GlassBackdrop style={screenStyles.backdrop}>
        <BackgroundFX />
      </GlassBackdrop>
      <ScrollView
        contentContainerStyle={[
          screenStyles.container,
          {
            paddingTop: isShort ? spacing.md : spacing.xl,
            paddingBottom: spacing.lg,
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
        <ProfileCard profile={profile} socialLinks={socialLinks} />
        {/* Navigate to the dedicated Q/A page. */}
        <Pressable
          style={[
            screenStyles.viewQA,
            { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.borderStrong },
          ]}
          onPress={onViewQA}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[screenStyles.viewQAText, { color: theme.colors.textPrimary }]}>
            ➤ {t("viewQA")}
          </Text>
        </Pressable>
        <Text style={[screenStyles.footer, { color: theme.colors.textMuted }]}>
          {t("builtWith")}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const screenStyles = StyleSheet.create({
  /** Full-screen wrapper; the gradient lives in `BackgroundFX`. Safe area insets
   * are applied by SafeAreaView. */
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
