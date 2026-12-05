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
 * Usage:
 *   <QAScreen styles={styles} theme={theme} t={t} onBack={onBack} />
 */

import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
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
        <View style={pageStyles.pageHeader}>
          <Pressable style={pageStyles.backButton} onPress={onBack} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={pageStyles.backText}>← {t("back")}</Text>
          </Pressable>
          <Text style={pageStyles.pageTitle}>{t("qaTitle")}</Text>
        </View>

        {/* Question card: prominent Q badge + question text. */}
        <View style={pageStyles.questionContainer}>
          <View style={pageStyles.questionBadge}>Q</View>
          <Text style={pageStyles.questionText}>{t("qaQuestion")}</Text>
        </View>

        {/* Answer: each sentence as its own readable paragraph. */}
        <View style={pageStyles.answerContainer}>
          <Text style={pageStyles.answerLabel}>{t("answer")}</Text>
          {answerParts.map((part, index) => (
            <Text key={index} style={pageStyles.answerParagraph}>
              {part}{index < answerParts.length - 1 ? "." : ""}
            </Text>
          ))}
        </View>

        {/* Footer: return to profile card. */}
        <View style={pageStyles.footerContainer}>
          <Pressable style={pageStyles.backToProfile} onPress={onBack}>
            <Text style={pageStyles.backToProfileText}>{t("backToProfile")}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default QAScreen;

const pageStyles = StyleSheet.create({
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.12)",
    marginBottom: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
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
    marginBottom: 18,
  },
  questionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  questionText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
    flex: 1,
  },
  answerContainer: {
    marginBottom: 22,
  },
  answerLabel: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  answerParagraph: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
  },
  footerContainer: {
    alignItems: "center",
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.12)",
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
