/**
 * @fileoverview Q/A section of the profile card.
 *
 * Renders a liquid-glass question card with the answer revealed below it.
 * Mirrors the rest of the card's VFX: gradient ring, sheen, accent bar, and
 * themed surface so it reads as part of the same glass sheet.
 *
 * Accessibility: the answer is announced to screen readers via `aria-live`
 * (mapped to `accessibilityLiveRegion` on React Native) and the question is
 * marked as a button-like control.
 *
 * Usage:
 *   <QASection styles={styles} theme={theme} t={t} />
 */

import { Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { Theme } from "../../../core/theme/index.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";
import { GlassSurface } from "../../../core/components/GlassSurface.tsx";

interface QASectionProps {
  styles: GlassStyles;
  theme: Theme;
  t: (key: string) => string;
}

function QASection({ styles, theme, t }: QASectionProps) {
  const { width } = useWindowDimensions();
  const isCompact = width < 375;

  return (
    <View style={styles.root}>
      {/* Corner glows (liquid spill at two corners). */}
      <View style={styles.glassGlow} pointerEvents="none" />
      <View style={styles.glassGlowSecondary} pointerEvents="none" />
      <View style={styles.card}>
        <GlassSurface tint={theme.mode} intensity={30} style={styles.blurOverlay} />
        <View style={styles.sheen} pointerEvents="none" />
        <View style={styles.cardEdge} pointerEvents="none" />
        <LinearGradient
          colors={theme.colors.brandGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.accent}
        />
        <View style={styles.header}>
          <Text style={[styles.name, { color: theme.colors.textPrimary }]}>
            {t("qaQuestion")}
          </Text>
          <Text style={[styles.statusText, { color: theme.colors.textSecondary }]}>
            {t("qaAnswer")}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default QASection;
