/**
 * @fileoverview Segmented radio group for exclusive choices (theme, language).
 *
 * How it works:
 * - Renders one pill per option inside a shared track.
 * - The active option gets a brand-tinted pill and a filled radio dot; inactive
 *   options show an empty ring.
 * - Each pill springs down slightly while pressed (scale 0.94) for tactile
 *   feedback, then springs back.
 * - `accessibilityRole="radio"` + `accessibilityState.checked` expose the
 *   selected state to screen readers (TalkBack / VoiceOver).
 * - All visuals come from `useGlassStyles`, so it follows theme + RTL.
 *
 * Usage:
 *   <RadioGroup
 *     options={[{ value: "light", label: "Light", icon: "☀️" }, ...]}
 *     value={theme.mode}
 *     onChange={(v) => setTheme(v as ThemeMode)}
 *     styles={styles}
 *   />
 */

import { useRef } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";

export interface RadioOption {
  value: string;
  label: string;
  icon: string;
}

interface RadioGroupProps {
  options: readonly RadioOption[];
  value: string;
  onChange: (value: string) => void;
  styles: GlassStyles;
}

/** One selectable pill. Owns its press animation so pills animate separately. */
function RadioSegment({
  option,
  active,
  onChange,
  styles,
}: {
  option: RadioOption;
  active: boolean;
  onChange: (value: string) => void;
  styles: GlassStyles;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      friction: 6,
      tension: 180,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      style={{ flex: 1 }}
      onPressIn={() => animateTo(0.94)}
      onPressOut={() => animateTo(1)}
      onPress={() => onChange(option.value)}
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={option.label}
    >
      <Animated.View
        style={[
          styles.segment,
          active && styles.segmentActive,
          { transform: [{ scale }] },
        ]}
      >
        {/* Radio dot: empty ring when inactive, filled when selected. */}
        <View style={[styles.radioOuter, active && styles.radioOuterActive]}>
          {active ? <View style={styles.radioInner} /> : null}
        </View>
        <Text
          style={[styles.segmentLabel, active && styles.segmentLabelActive]}
          numberOfLines={1}
        >
          {option.icon} {option.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

function RadioGroup({ options, value, onChange, styles }: RadioGroupProps) {
  return (
    <View style={styles.segmented}>
      {options.map((option) => (
        <RadioSegment
          key={option.value}
          option={option}
          active={option.value === value}
          onChange={onChange}
          styles={styles}
        />
      ))}
    </View>
  );
}

export default RadioGroup;
