/**
 * @fileoverview Cross-platform glass surface.
 *
 * Native blur is a platform capability, not a guarantee:
 * - iOS: `expo-blur` always available.
 * - Android 12+ (SDK 31+): `expo-blur` uses a native blur method.
 * - Android < 12 / web: no cheap reliable blur, so we fall back to a
 *   translucent frost layer that keeps the same glass look.
 *
 * Usage:
 *   <GlassSurface tint={theme.mode} style={styles.blurOverlay} />
 */

import { Platform, View, type StyleProp, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";
import type { ThemeMode } from "../theme/index.ts";

const ANDROID_SDK =
  Platform.OS === "android" ? Number(Platform.Version) : Number.MAX_SAFE_INTEGER;
const CAN_BLUR =
  Platform.OS === "ios" || (Platform.OS === "android" && ANDROID_SDK >= 31);

interface GlassSurfaceProps {
  /** Theme tint for the blur/frost layer. */
  tint: ThemeMode;
  /** Blur strength (ignored by the frost fallback). */
  intensity?: number;
  /** Positioning/size styles from the glass sheet (usually the card fill). */
  style?: StyleProp<ViewStyle>;
}

export function GlassSurface({
  tint,
  intensity = 30,
  style,
}: GlassSurfaceProps) {
  if (CAN_BLUR) {
    return (
      <BlurView
        style={style}
        intensity={intensity}
        tint={tint}
        // Android 12+ only; older Android falls back to the frost view below.
        blurMethod="dimezisBlurViewSdk31Plus"
        pointerEvents="none"
      />
    );
  }

  return (
    <View
      pointerEvents="none"
      style={[
        style,
        {
          backgroundColor:
            tint === "dark"
              ? "rgba(15, 23, 42, 0.78)"
              : "rgba(255, 255, 255, 0.7)",
        },
      ]}
    />
  );
}
