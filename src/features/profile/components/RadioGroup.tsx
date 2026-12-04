/**
 * @fileoverview Segmented radio group for exclusive choices (theme, language).
 *
 * How it works:
 * - Renders one pill per option inside a shared track.
 * - The active option gets a brand-tinted pill and a filled radio dot; inactive
 *   options show an empty ring.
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

import { Pressable, Text, View } from "react-native";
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

function RadioGroup({ options, value, onChange, styles }: RadioGroupProps) {
  return (
    <View style={styles.segmented}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            style={[styles.segment, active && styles.segmentActive]}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={option.label}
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
          </Pressable>
        );
      })}
    </View>
  );
}

export default RadioGroup;
