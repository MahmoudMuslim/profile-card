import {
  Linking,
  Pressable,
  Text,
  View,
  Animated,
  StatusBar,
  I18nManager,
  Dimensions,
} from "react-native";
import { BlurView, useGlassStyles } from "../styles/ProfileCard.style.ts";
import type { Profile, SocialLink } from "../../../core/types/profile.types.ts";
import { useTheme } from "../../../core/contexts/ThemeContext.tsx";
import { useLanguage } from "../../../core/contexts/LanguageContext.tsx";

interface ProfileCardProps {
  profile: Profile;
  socialLinks: readonly SocialLink[];
  onLinkPress?: (url: string) => void;
}

function ProfileCard({ profile, socialLinks, onLinkPress }: ProfileCardProps) {
  const { name, role } = profile;
  const { theme, toggleTheme } = useTheme();
  const { language, isRTL, setLanguage, t } = useLanguage();
  const { width: screenWidth } = Dimensions.get("window");
  const isCompact = screenWidth < 375;

  const styles = useGlassStyles(theme, isCompact, isRTL);
  const scaleAnim = new Animated.Value(1);

  const handleLinkPress = (url: string) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    if (onLinkPress) {
      onLinkPress(url);
    } else {
      Linking.openURL(url).catch(() => {});
    }
  };

  const handleThemeToggle = () => {
    toggleTheme();
    StatusBar.setBarStyle(
      theme.mode === "light" ? "light-content" : "dark-content",
    );
  };

  const handleLanguageToggle = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <BlurView style={styles.blurOverlay} intensity={10} />
        <View style={styles.accent} />
        <View style={styles.glassGlow} />
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarGlow} />
            <View style={styles.avatarWrap}>
              <Text style={styles.avatarText}>{name.charAt(0)}</Text>
            </View>
          </View>
          <View style={styles.status}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{t("online")}</Text>
          </View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.socialContainer}>
          {socialLinks.map((link) => (
            <Pressable
              key={link.id}
              style={[
                styles.socialButton,
                link.color === theme.colors.primary
                  ? styles.socialButtonActive
                  : null,
              ]}
              onPressIn={() => {
                Animated.timing(scaleAnim, {
                  toValue: 0.97,
                  duration: 80,
                  useNativeDriver: true,
                }).start();
              }}
              onPressOut={() => {
                Animated.timing(scaleAnim, {
                  toValue: 1,
                  duration: 80,
                  useNativeDriver: true,
                }).start();
              }}
              onPress={() => handleLinkPress(link.url)}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Text
                  style={[
                    styles.icon,
                    { color: link.color },
                    { transform: [{ scaleX: isRTL ? -1 : 1 }] },
                  ]}
                >
                  {link.icon}
                </Text>
                <Text
                  style={[
                    styles.label,
                    { color: link.color },
                    { textAlign: isRTL ? "right" : "left" },
                  ]}
                >
                  {link.label}
                </Text>
              </Animated.View>
            </Pressable>
          ))}
        </View>
        <Text style={styles.hint}>{t("hint")}</Text>
        <View style={{ marginTop: theme.spacing.md, flexDirection: "row", gap: theme.spacing.sm }}>
          <Pressable style={[styles.socialButton, { backgroundColor: theme.colors.surface }]} onPress={handleThemeToggle}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{theme.mode === "light" ? "🌙 " + t("themeToggle") : "☀️ " + t("themeToggle")}</Text>
          </Pressable>
          <Pressable style={[styles.socialButton, { backgroundColor: theme.colors.surface }]} onPress={handleLanguageToggle}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{language === "en" ? "🇸🇦 " + t("languageAR") : "🇬🇧 " + t("languageEN")}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default ProfileCard;
