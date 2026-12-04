/**
 * @fileoverview Avatar block of the profile card.
 *
 * Layers (back to front): breathing glow → gradient ring → glass circle with
 * the initial → live badge. The glow and ring carry the "liquid" depth; the
 * breathing animation is driven by the parent's shared `Animated.Value` so it
 * only runs while the card is mounted (and stops under reduce-motion).
 */

import { Animated, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { Theme } from "../../../core/theme/index.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";

interface CardAvatarProps {
  name: string;
  styles: GlassStyles;
  theme: Theme;
  isRTL: boolean;
  breathe: Animated.Value;
}

function CardAvatar({ name, styles, theme, isRTL, breathe }: CardAvatarProps) {
  return (
    <View style={styles.avatarContainer}>
      {/* Breathing glow behind the avatar circle. */}
      <Animated.View
        style={[
          styles.avatarGlow,
          {
            opacity: breathe.interpolate({
              inputRange: [0, 1],
              outputRange: [0.35, 0.75],
            }),
            transform: [
              {
                scale: breathe.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.12],
                }),
              },
            ],
          },
        ]}
      />
      {/* Gradient ring behind the avatar (peeks out as a halo). */}
      <LinearGradient
        colors={theme.colors.brandGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatarRing}
      />
      {/* Circular avatar showing the first letter of the name. */}
      <View style={styles.avatarWrap}>
        <Text style={styles.avatarText}>{name.charAt(0)}</Text>
      </View>
      {/* Live badge pinned to the avatar corner (mirrors in RTL). */}
      <View
        style={[styles.avatarBadge, isRTL ? { left: 0 } : { right: 0 }]}
      />
    </View>
  );
}

export default CardAvatar;
