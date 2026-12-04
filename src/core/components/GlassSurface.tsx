/**
 * @fileoverview Cross-platform glass surface.
 *
 * Three tiers, best available wins:
 * 1. iOS 26+ with a native build: `@callstack/liquid-glass` renders Apple's
 *    real Liquid Glass material (blur, refraction, specular highlights).
 * 2. iOS / Android 12+: `expo-blur` backdrop blur.
 * 3. Older Android / web: translucent frost layer (no cheap reliable blur).
 *
 * `@callstack/liquid-glass` is a native module and is NOT available in Expo
 * Go, and the package throws on import when its TurboModule is missing
 * (`TurboModuleRegistry.getEnforcing`). So it is `require`d lazily inside a
 * `try` on iOS 26+ only: Expo Go keeps working on the blur/frost tiers, and a
 * dev/production build picks up the real glass automatically — no code change.
 *
 * Usage:
 *   <GlassSurface tint={theme.mode} style={styles.blurOverlay} />
 */

import type { ComponentType } from "react";
import {
  Platform,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { BlurView } from "expo-blur";
import type { LiquidGlassViewProps } from "@callstack/liquid-glass";
import type { ThemeMode } from "../theme/index.ts";

/** Minimal shape of the native glass component (rest of props optional). */
type LiquidGlassComponent = ComponentType<LiquidGlassViewProps> | null;

/**
 * Resolves the native Liquid Glass component once, at module load.
 * Stays `null` everywhere it cannot work (Android, iOS < 26, Expo Go),
 * which keeps the blur/frost fallbacks in charge there.
 */
function resolveLiquidGlass(): LiquidGlassComponent {
  if (Platform.OS !== "ios" || Number(Platform.Version) < 26) return null;

  try {
    // Deferred so Metro doesn't evaluate the native module at import time.
    const glass = require("@callstack/liquid-glass") as {
      LiquidGlassView: ComponentType<LiquidGlassViewProps>;
      isLiquidGlassSupported: boolean;
    };
    return glass.isLiquidGlassSupported ? glass.LiquidGlassView : null;
  } catch {
    // Expo Go or a build without the native module: use the fallbacks.
    return null;
  }
}

const LiquidGlass = resolveLiquidGlass();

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
  /** Blur target ref (Android `BlurTargetView` from `GlassBackdrop`). Without it,
   * `expo-blur` on Android renders a flat tint instead of actually blurring. */
  blurTarget?: React.RefObject<any> | undefined;
}

export function GlassSurface({
  tint,
  intensity = 30,
  style,
  blurTarget,
}: GlassSurfaceProps) {
  // Tier 1: native Liquid Glass (iOS 26+).
  if (LiquidGlass) {
    return (
      <LiquidGlass
        style={style}
        effect="regular"
        colorScheme={tint}
        tintColor={
          tint === "dark"
            ? "rgba(15, 23, 42, 0.35)"
            : "rgba(255, 255, 255, 0.25)"
        }
        pointerEvents="none"
      />
    );
  }

  // Tier 2: native backdrop blur.
  if (CAN_BLUR) {
    return (
      <BlurView
        style={style}
        intensity={intensity}
        tint={tint}
        // Android 12+ only; older Android falls back to the frost view below.
        // `blurTarget` wires the BlurView to the GlassBackdrop so it actually
        // blurs the background instead of painting a flat tint.
        blurMethod="dimezisBlurViewSdk31Plus"
        blurTarget={blurTarget}
        pointerEvents="none"
      />
    );
  }

  // Tier 3: translucent frost (no native blur available).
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
