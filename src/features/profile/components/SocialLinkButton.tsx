/**
 * @fileoverview Single social link button with its own press + entrance
 * animation.
 *
 * Why a separate component: each button owns its `Animated.Value`s, so
 * pressing one link scales only that button (a shared value scales every link
 * at once). The `index` prop staggers the entrance so the links cascade in.
 *
 * Behavior:
 * - Entrance: fades up after `index * 90ms` (staggered list reveal).
 * - Press-in scales to 0.97, release springs back.
 * - Press opens the URL via `Linking.openURL`, or calls the optional
 *   `onLinkPress` callback (used for testing/analytics).
 * - The glass surface is a two-stop gradient; the arrow mirrors in RTL via
 *   the shared styles.
 */

import { useEffect, useRef } from "react";
import { Animated, Linking, Pressable, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { SocialLink } from "../../../core/types/profile.types.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";
import { useReduceMotion } from "../../../core/hooks/useReduceMotion.ts";

interface SocialLinkButtonProps {
  link: SocialLink;
  index: number;
  styles: GlassStyles;
  onLinkPress?: (url: string) => void;
}

function SocialLinkButton({
  link,
  index,
  styles,
  onLinkPress,
}: SocialLinkButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const enter = useRef(new Animated.Value(0)).current;
  const reduceMotion = useReduceMotion();

  // Staggered reveal: each button waits 90ms longer than the previous one.
  useEffect(() => {
    if (reduceMotion) {
      enter.setValue(1);
      return;
    }
    const animation = Animated.timing(enter, {
      toValue: 1,
      duration: 380,
      delay: index * 90,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [enter, index, reduceMotion]);

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      friction: 6,
      tension: 160,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    if (onLinkPress) {
      onLinkPress(link.url);
    } else {
      Linking.openURL(link.url).catch(() => {});
    }
  };

  return (
    <Animated.View
      style={{
        opacity: enter,
        transform: [
          {
            translateY: enter.interpolate({
              inputRange: [0, 1],
              outputRange: [12, 0],
            }),
          },
        ],
      }}
    >
      <Pressable
        style={styles.socialButton}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        onPress={handlePress}
        accessibilityRole="link"
        accessibilityLabel={link.label}
      >
        {/* Gradient wash over the glass surface (lighter at the top). */}
        <LinearGradient
          colors={["rgba(255,255,255,0.16)", "rgba(255,255,255,0.02)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.socialFill}
          pointerEvents="none"
        />
        <Animated.View
          style={[styles.socialButtonContent, { transform: [{ scale }] }]}
        >
          <Text style={[styles.icon, { color: link.color }]}>{link.icon}</Text>
          <Text style={[styles.label, { color: link.color }]}>{link.label}</Text>
          <Text style={styles.arrow}>↗</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

export default SocialLinkButton;
