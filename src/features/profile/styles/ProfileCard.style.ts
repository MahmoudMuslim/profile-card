import { StyleSheet, Dimensions } from "react-native";
import { BlurView } from "expo-blur";
import type { Theme } from "../../../core/theme/index.ts";

const { width: screenWidth } = Dimensions.get("window");

export function useGlassStyles(
  theme: Theme,
  isCompact: boolean,
  isRTL: boolean,
) {
  const cardPadding = isCompact ? theme.spacing.lg : theme.spacing.xxl;
  const cardMaxWidth = isCompact
    ? screenWidth - theme.spacing.md * 2
    : 360;

  return StyleSheet.create({
    root: {
      width: "100%",
      maxWidth: cardMaxWidth,
      alignItems: "center",
      paddingHorizontal: theme.spacing.sm,
    },
    card: {
      width: "100%",
      borderRadius: theme.borderRadius.xxl,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.15,
      shadowRadius: 40,
      elevation: 16,
      overflow: "hidden",
    },
    blurOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: "rgba(255, 255, 255, 0.3)",
    },
    accent: {
      width: "100%",
      height: 3,
      backgroundColor: theme.colors.primary,
    },
    glassGlow: {
      position: "absolute",
      top: -20,
      left: -20,
      right: -20,
      bottom: -20,
      backgroundColor: theme.colors.primaryLight,
      borderRadius: theme.borderRadius.xxl,
      zIndex: -1,
      opacity: 0.6,
    },
    header: {
      paddingHorizontal: cardPadding,
      paddingTop: cardPadding,
      paddingBottom: theme.spacing.md,
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    avatarContainer: {
      position: "relative",
      marginBottom: theme.spacing.md,
    },
    avatarWrap: {
      width: isCompact ? 88 : 104,
      height: isCompact ? 88 : 104,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: theme.colors.background,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 8,
    },
    avatarGlow: {
      position: "absolute",
      top: -6,
      left: -6,
      right: -6,
      bottom: -6,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primaryLight,
      zIndex: -1,
      opacity: 0.5,
    },
    avatarText: {
      color: theme.colors.primary,
      fontSize: isCompact ? 36 : 44,
      fontWeight: "900",
    },
    status: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.successBg,
      alignSelf: "flex-start",
    },
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.colors.success,
      borderWidth: 2,
      borderColor: theme.colors.background,
    },
    statusText: {
      ...theme.typography.small,
      color: theme.colors.successText,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    name: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.xs,
      textAlign: "center",
      lineHeight: 30,
    },
    role: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xl,
      textAlign: "center",
      lineHeight: 22,
    },
    divider: {
      width: "100%",
      height: 1,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.xl,
    },
    socialContainer: {
      width: "100%",
      paddingHorizontal: cardPadding,
      paddingBottom: theme.spacing.xxl,
    },
    socialButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.md,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      width: "100%",
      marginBottom: theme.spacing.sm,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    socialButtonActive: {
      backgroundColor: theme.colors.primaryLight,
      borderColor: theme.colors.primary,
    },
    icon: {
      fontSize: 22,
      fontWeight: "800",
    },
    label: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      flex: 1,
      textAlign: isRTL ? "right" : "left",
    },
    hint: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textAlign: "center",
      marginTop: theme.spacing.md,
    },
  });
}

export { BlurView };
