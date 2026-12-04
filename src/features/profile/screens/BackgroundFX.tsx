/**
 * @fileoverview Animated background layer for the profile screen.
 *
 * Paints the themed two-stop gradient and three large brand-colored blobs
 * behind the card. The blobs drift on a slow 7s loop, which is what turns the
 * static gradient into "liquid" that the card's glass surface can frost.
 *
 * The drift animation is transform-only (translate/scale) so it runs on the
 * native driver, stops on unmount, and is skipped entirely when the OS
 * "reduce motion" setting is on.
 *
 * Usage:
 *   <BackgroundFX />
 */

import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useReduceMotion } from "../../../core/hooks/useReduceMotion.ts";

function BackgroundFX() {
  const { theme } = useTheme();
  const reduceMotion = useReduceMotion();

  // One value drives all three blobs.
  const drift = useRef(new Animated.Value(0)).current;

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

  return (
    <LinearGradient
      colors={theme.colors.backgroundGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      {/* Top blob: slow upward/outward drift. */}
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
      {/* Bottom blob: drifts the opposite way so the motion feels organic. */}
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
      {/* Center blob: cyan end of the brand gradient, gently breathing. */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.blob,
          styles.blobMid,
          {
            // Brand gradient end color at low alpha (hex + "22").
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  /** Full-screen gradient behind the app content. */
  screen: {
    ...StyleSheet.absoluteFill,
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
});

export default BackgroundFX;
