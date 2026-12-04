/**
 * @fileoverview "Online" status pill with a live pulsing dot.
 *
 * The halo behind the dot scales out and fades on loop, which reads as a
 * heartbeat. The animation value is owned by the parent (`ProfileCard`) so one
 * loop drives the pill and is stopped cleanly on unmount / reduce-motion.
 */

import { Animated, Text, View } from "react-native";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";

interface StatusPillProps {
  label: string;
  styles: GlassStyles;
  pulse: Animated.Value;
}

function StatusPill({ label, styles, pulse }: StatusPillProps) {
  return (
    <View style={styles.status}>
      <View style={styles.statusDotWrap}>
        <Animated.View
          style={[
            styles.statusHalo,
            {
              opacity: pulse.interpolate({
                inputRange: [0, 1],
                outputRange: [0.6, 0],
              }),
              transform: [
                {
                  scale: pulse.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 2.6],
                  }),
                },
              ],
            },
          ]}
        />
        <View style={styles.statusDot} />
      </View>
      <Text style={styles.statusText}>{label}</Text>
    </View>
  );
}

export default StatusPill;
