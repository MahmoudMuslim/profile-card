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
 * 6. Paints a two-stop themed `LinearGradient` background plus three large,
 *    slowly drifting brand-colored blobs behind the card. The blobs are what
 *    the card's glass surface blurs, so the glass actually refracts color.
 * 7. Wraps everything in a `ScrollView` so tiny screens can scroll, while
 *    `flexGrow: 1` + `justifyContent: "center"` keeps normal screens centered.
 *
 * Animations:
 * - `drift` (0 ↔ 1, 7s each way) slowly floats the background blobs around the
 *   card. Transform/opacity only, so it runs on the native driver.
 *
 * Safe areas: the ScrollView's content container adds
 * `insets.top` / `insets.bottom` to its padding, so the layout adapts to any
 * device without hardcoded guesses.
 */

import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";
import { useReduceMotion } from "../../../core/hooks/useReduceMotion.ts";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { t, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const isCompact = width < 375;
  const isShort = height < 700;
  const gap = isCompact || isShort ? spacing.md : spacing.lg;

  // Slow background drift (0 ↔ 1). One value drives all three blobs.
  const drift = useRef(new Animated.Value(0)).current;
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(drift, {
          toValue: 1,
          duration: 7000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(drift, {
          toValue: 0,
          duration: 7000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [drift, reduceMotion]);

  const textDirection = { writingDirection: isRTL ? ("rtl" as const) : ("ltr" as const) };

  return (
    <LinearGradient
      colors={theme.colors.backgroundGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      {/* Background blobs: the colored "liquid" the glass card blurs. */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.blob,
          styles.blobTop,
          {
            backgroundColor: theme.colors.primaryLight,
            transform: [
              {
                translateY: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -26],
                }),
              },
              {
                translateX: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 18],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.blob,
          styles.blobBottom,
          {
            backgroundColor: theme.colors.primaryLight,
            transform: [
              {
                translateY: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 24],
                }),
              },
              {
                translateX: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -14],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.blob,
          styles.blobMid,
          {
            // Cyan end of the brand gradient, at low alpha (hex + "22").
            backgroundColor: theme.colors.brandGradient[1] + "22",
            transform: [
              {
                scale: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.12],
                }),
              },
            ],
          },
        ]}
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  /** Full-screen wrapper (themed gradient behind everything). */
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
  /** Small cyan blob drifting behind the card's center. */
  blobMid: {
    top: "38%",
    left: "42%",
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 1,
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
