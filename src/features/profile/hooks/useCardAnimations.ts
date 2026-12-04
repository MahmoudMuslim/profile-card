/**
 * @fileoverview Card animation controller.
 *
 * Owns every looping animation of the profile card and returns the values the
 * card renders with:
 * - `appear`   — spring entrance (fade + rise + slight scale), runs once.
 * - `shimmer`  — diagonal gloss sweep across the glass, repeats.
 * - `breathe`  — avatar glow inhale/exhale.
 * - `pulse`    — green status halo expanding behind the dot.
 *
 * Every value is transform/opacity only, so all animations use the native
 * driver. Loops are stopped on unmount, and skipped entirely when the OS
 * "reduce motion" setting is on (the card renders in its final state).
 *
 * Usage:
 *   const anim = useCardAnimations();
 *   <Animated.View style={{ opacity: anim.appear }} />
 */

import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { useReduceMotion } from "../../../core/hooks/useReduceMotion.ts";

function useCardAnimations() {
  const appear = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;
  const breathe = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    // Reduce motion: jump straight to the settled state, start no loops.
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

  return { appear, shimmer, breathe, pulse };
}

export default useCardAnimations;
