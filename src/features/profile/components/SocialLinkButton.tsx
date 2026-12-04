/**
 * @fileoverview Single social link button with its own press animation.
 *
 * Why a separate component: each button owns its `Animated.Value`, so pressing
 * one link scales only that button (a shared value scales every link at once).
 *
 * Behavior:
 * - Press-in scales to 0.97, release springs back.
 * - Press opens the URL via `Linking.openURL`, or calls the optional
 *   `onLinkPress` callback (used for testing/analytics).
 * - Icons mirror horizontally in RTL via `scaleX: -1`.
 */

import { useRef } from "react";
import { Animated, Linking, Pressable, Text } from "react-native";
import type { SocialLink } from "../../../core/types/profile.types.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";

interface SocialLinkButtonProps {
  link: SocialLink;
  styles: GlassStyles;
  isRTL: boolean;
  onLinkPress?: (url: string) => void;
}

function SocialLinkButton({
  link,
  styles,
  isRTL,
  onLinkPress,
}: SocialLinkButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.timing(scale, {
      toValue: value,
      duration: 90,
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
    <Pressable
      style={styles.socialButton}
      onPressIn={() => animateTo(0.97)}
      onPressOut={() => animateTo(1)}
      onPress={handlePress}
      accessibilityRole="link"
      accessibilityLabel={link.label}
    >
      <Animated.View
        style={[styles.socialButtonContent, { transform: [{ scale }] }]}
      >
        <Text
          style={[
            styles.icon,
            { color: link.color, transform: [{ scaleX: isRTL ? -1 : 1 }] },
          ]}
        >
          {link.icon}
        </Text>
        <Text
          style={[
            styles.label,
            { color: link.color, textAlign: isRTL ? "right" : "left" },
          ]}
        >
          {link.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default SocialLinkButton;
