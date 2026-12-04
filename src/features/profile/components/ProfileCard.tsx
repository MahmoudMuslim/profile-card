/**
 * @fileoverview ProfileCard — composition + animation owner.
 *
 * The card is assembled from small parts so each file stays readable:
 * - `CardAvatar`   — glow, gradient ring, initial, live badge.
 * - `StatusPill`   — online pill with pulsing dot.
 * - `SettingsPanel`— appearance + language radio groups.
 * - `SocialLinkButton` — one animated link row.
 * - `GlassSurface` — native blur on iOS/Android 12+, frost fallback elsewhere.
 *
 * Glass layer order (back to front):
 *   corner glows → card shell → blur/frost → sheen → animated gloss →
 *   lit rim → gradient accent → header → divider → links → settings.
 *
 * Animations (transform/opacity only, all native-driven):
 * - `appear`: card springs in (fade + rise + slight scale) on mount.
 * - `shimmer`: diagonal gloss band sweeps across the glass every few seconds.
 * - `breathe`: avatar glow scales/fades slowly.
 * - `pulse`: green halo behind the status dot expands and fades.
 * Every loop is stopped in the effect cleanup and skipped when the OS
 * "reduce motion" setting is on.
 *
 * Responsiveness / RTL: metrics and direction helpers come from
 * `useGlassStyles(theme, width, height, isRTL)`.
 */

import { useEffect, useRef } from "react";
import { Animated, Easing, Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useGlassStyles } from "../styles/ProfileCard.style.ts";
import type { Profile, SocialLink } from "../../../core/types/profile.types.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useReduceMotion } from "../../../core/hooks/useReduceMotion.ts";
import { GlassSurface } from "../../../core/components/GlassSurface.tsx";
import CardAvatar from "./CardAvatar.tsx";
import StatusPill from "./StatusPill.tsx";
import SettingsPanel from "./SettingsPanel.tsx";
import SocialLinkButton from "./SocialLinkButton.tsx";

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
  const reduceMotion = useReduceMotion();

  // Animation values (all transform/opacity only → native driver).
  const appear = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;
  const breathe = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Respect the OS "reduce motion" setting: show the final state, no loops.
    if (reduceMotion) {
      appear.setValue(1);
      return;
    }

    // Entrance: spring the whole card in once.
    Animated.spring(appear, {
      toValue: 1,
      friction: 9,
      tension: 55,
      useNativeDriver: true,
    }).start();

    const loops = [
      // Shimmer: sweep the diagonal gloss, pause, repeat.
      Animated.loop(
        Animated.sequence([
          Animated.delay(1600),
          Animated.timing(shimmer, {
            toValue: 1,
            duration: 1500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(shimmer, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ),
      // Breathe: avatar glow inhales/exhales.
      Animated.loop(
        Animated.sequence([
          Animated.timing(breathe, {
            toValue: 1,
            duration: 2400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(breathe, {
            toValue: 0,
            duration: 2400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ),
      // Pulse: status halo expands and fades.
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1,
            duration: 1400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ),
    ];
    loops.forEach((loop) => loop.start());

    // Stop the loops when motion is reduced or the card unmounts.
    return () => loops.forEach((loop) => loop.stop());
  }, [appear, breathe, pulse, shimmer, reduceMotion]);

  // "Web Developer | Odoo | ..." → one chip per skill.
  const skills = role
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <Animated.View
      style={[
        styles.root,
        {
          opacity: appear,
          transform: [
            {
              translateY: appear.interpolate({
                inputRange: [0, 1],
                outputRange: [28, 0],
              }),
            },
            {
              scale: appear.interpolate({
                inputRange: [0, 1],
                outputRange: [0.96, 1],
              }),
            },
          ],
        },
      ]}
    >
      {/* Neon glow ellipses behind the card (liquid spill at two corners). */}
      <View style={styles.glassGlow} pointerEvents="none" />
      <View style={styles.glassGlowSecondary} pointerEvents="none" />
      <View style={styles.card}>
        {/* Cross-platform glass fill: native blur or frost fallback. */}
        <GlassSurface
          tint={theme.mode}
          intensity={30}
          style={styles.blurOverlay}
        />
        {/* Top highlight: light catching the sheet of glass. */}
        <View style={styles.sheen} pointerEvents="none" />
        {/* Animated diagonal shimmer sweeping across the glass. */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.gloss,
            {
              transform: [
                {
                  translateX: shimmer.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-screenWidth * 0.4, screenWidth * 1.1],
                  }),
                },
                { rotate: "18deg" },
              ],
            },
          ]}
        />
        {/* Lit top rim. */}
        <View style={styles.cardEdge} pointerEvents="none" />
        {/* Brand gradient accent bar at top of card. */}
        <LinearGradient
          colors={theme.colors.brandGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.accent}
        />
        <View style={styles.header}>
          <CardAvatar
            name={name}
            styles={styles}
            theme={theme}
            isRTL={isRTL}
            breathe={breathe}
          />
          <StatusPill label={t("online")} styles={styles} pulse={pulse} />
          <Text style={styles.name}>{name}</Text>
          {/* Skills rendered as soft glass chips. */}
          <View style={styles.roleRow}>
            {skills.map((skill) => (
              <View key={skill} style={styles.roleChip}>
                <Text style={styles.roleChipText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
        {/* Hairline divider between header and links. */}
        <View style={styles.divider} />
        <View style={styles.socialContainer}>
          {socialLinks.map((link, index) => (
            <SocialLinkButton
              key={link.id}
              link={link}
              index={index}
              styles={styles}
              onLinkPress={onLinkPress}
            />
          ))}
          <Text style={styles.hint}>{t("hint")}</Text>
          <SettingsPanel
            styles={styles}
            themeMode={theme.mode}
            language={language}
            onThemeChange={setTheme}
            onLanguageChange={setLanguage}
            t={t}
          />
        </View>
      </View>
    </Animated.View>
  );
}

export default ProfileCard;
