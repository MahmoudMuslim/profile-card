/**
 * @fileoverview Reads the OS "reduce motion" accessibility setting.
 *
 * How it works:
 * 1. Reads `AccessibilityInfo.isReduceMotionEnabled()` once on mount.
 * 2. Subscribes to `reduceMotionChanged` so toggling the OS setting updates
 *    the app live.
 * 3. Returns `true` when the user asked the system to remove animations
 *    (Android: Settings → Accessibility → Remove animations; iOS: Reduce
 *    Motion). Animated components then render their final state immediately
 *    instead of starting loops.
 *
 * Usage:
 *   const reduceMotion = useReduceMotion();
 *   if (!reduceMotion) startLoops();
 */

import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

export function useReduceMotion(): boolean {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setReduceMotion)
      .catch(() => {});

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduceMotion,
    );

    return () => subscription.remove();
  }, []);

  return reduceMotion;
}
