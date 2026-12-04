import { StyleSheet, Text, View, useWindowDimensions, StatusBar } from "react-native";
import { spacing } from "../../../core/theme/index.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";
import { useProfile } from "../hooks/useProfile.ts";
import ProfileCard from "../components/ProfileCard.tsx";

function ProfileScreen() {
  const { profile, socialLinks } = useProfile();
  const { theme } = useTheme();
  const { language, isRTL, t } = useLanguage();
  const { width: screenWidth } = useWindowDimensions();
  const isCompact = screenWidth < 375;

  StatusBar.setBarStyle(
    theme.mode === "light" ? "dark-content" : "light-content",
  );

  return (
    <View style={[{ ...styles.container, backgroundColor: theme.colors.background }, { paddingHorizontal: isCompact ? spacing.md : spacing.xl }, { paddingTop: spacing.xxl }]}>
      <View style={[styles.header, { marginBottom: isCompact ? spacing.lg : spacing.xl }]}>
        <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>{t("greeting")}</Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textMuted }]}>{t("subtitle")}</Text>
      </View>
      <ProfileCard profile={profile} socialLinks={socialLinks} />
      <Text style={[styles.footer, { color: theme.colors.textMuted }]}>
        {t("builtWith")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: spacing.xs,
  },
  footer: {
    marginTop: spacing.lg,
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default ProfileScreen;
