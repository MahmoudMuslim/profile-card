/**
 * @fileoverview Q&A screen — dedicated page for the Expo vs React Native CLI question.
 *
 * A full-screen liquid-glass page that presents the Q/A content in a readable,
 * well-organized layout:
 *   - Header with back action and page title.
 *   - Question card: prominent question with a "Q" badge and theme-tinted ring.
 *   - Answer section: the answer broken into short, scannable paragraphs so it
 *     reads well on small screens instead of one dense block.
 *   - Footer: link back to the profile card.
 *
 * Shares the same glass styles (theme, screen metrics, RTL) as the profile
 * card so both pages feel like one app.
 *
 * Theme safety: every text color, border, and surface uses `theme.colors` so
 * the page reads correctly in both light and dark modes. No hardcoded white
 * colors that would vanish on a light background or clash in dark mode.
 *
 * Safe areas: wrapped in `SafeAreaView` so nothing sits under the notch,
 * status bar, or gesture navigation.
 *
 * Usage:
 *   <QAScreen styles={styles} theme={theme} t={t} onBack={onBack} />
 */

import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import type { Theme } from "../../../core/theme/index.ts";
import type { GlassStyles } from "../styles/ProfileCard.style.ts";
import { GlassSurface } from "../../../core/components/GlassSurface.tsx";

interface QAScreenProps {
  styles: GlassStyles;
  theme: Theme;
  t: (key: string) => string;
  onBack: () => void;
}

function QAScreen({ styles, theme, t, onBack }: QAScreenProps) {
  const { width } = useWindowDimensions();
  const isCompact = width < 375;

  // The answer broken into short, scannable paragraphs for readability.
  const answerParts = t("qaAnswer").split(". ").filter(Boolean).map((part) => part.trim());

  return (
    <SafeAreaView style={pageStyles.screen} edges={["top", "bottom", "left", "right"]}>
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
          {/* Header: back action + page title. */}
          <View style={[pageStyles.pageHeader, { borderBottomColor: theme.colors.border }]}>
            <Pressable style={pageStyles.backButton} onPress={onBack} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={[pageStyles.backText, { color: theme.colors.textSecondary }]}>← {t("back")}</Text>
            </Pressable>
            <Text style={[pageStyles.pageTitle, { color: theme.colors.textPrimary }]}>{t("qaTitle")}</Text>
          </View>

          {/* Question card: prominent Q badge + question text. */}
          <View style={pageStyles.questionContainer}>
            <View style={[pageStyles.questionBadge, { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.borderStrong }]}>
              <Text style={[pageStyles.questionBadgeText, { color: theme.colors.primary }]}>Q</Text>
            </View>
            <Text style={[pageStyles.questionText, { color: theme.colors.textPrimary }]}>{t("qaQuestion")}</Text>
          </View>

          {/* Answer: each sentence as its own readable paragraph. */}
          <View style={pageStyles.answerContainer}>
            <Text style={[pageStyles.answerLabel, { color: theme.colors.textSecondary }]}>{t("answer")}</Text>
            {answerParts.map((part, index) => (
              <Text key={index} style={[pageStyles.answerParagraph, { color: theme.colors.textSecondary }]}>
                {part}{index < answerParts.length - 1 ? "." : ""}
              </Text>
            ))}
          </View>

          {/* Footer: return to profile card. */}
          <View style={[pageStyles.footerContainer, { borderTopWidth: 1, borderTopColor: theme.colors.border }]}>
            <Pressable style={[pageStyles.backToProfile, { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.borderStrong }]} onPress={onBack}>
              <Text style={[pageStyles.backToProfileText, { color: theme.colors.textPrimary }]}>{t("backToProfile")}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default QAScreen;

const pageStyles = StyleSheet.create({
  /** Full-screen wrapper; SafeAreaView applies insets. */
  screen: {
    flex: 1,
  },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 16,
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingRight: 4,
  },
  backText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  pageTitle: {
    flex: 1,
    color: "rgba(255,255,255,0.9)",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    paddingLeft: 8,
  },
  questionContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  questionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  questionBadgeText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
  questionText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
    flex: 1,
  },
  answerContainer: {
    marginBottom: 16,
  },
  answerLabel: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  answerParagraph: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  footerContainer: {
    alignItems: "center",
    paddingTop: 8,
  },
  backToProfile: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  backToProfileText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
});
