/**
 * @fileoverview App entry point.
 *
 * How it works:
 * 1. Wraps the app in `SafeAreaProvider` (react-native-safe-area-context) so
 *    screens can inset content away from notches, status bars, and gesture
 *    navigation using real device metrics.
 * 2. Holds `screen` state ("profile" | "qa") so the app can navigate between
 *    the profile card and the dedicated Q/A page without a reload.
 * 3. Nests `ThemeProvider` → `LanguageProvider` → `ProfileProvider`. These
 *    must be outermost so every descendant can consume theme, language, and
 *    profile state.
 * 4. `AppShell` (rendered inside the providers) paints the themed background
 *    and sets `StatusBar` contrast to match light/dark mode.
 * 5. Renders either `ProfileScreen` (with an onViewQA callback) or
 *    `QAScreen` (with an onBack callback) based on `screen`.
 *
 * Component tree:
 *   SafeAreaProvider
 *     └─ ThemeProvider
 *           └─ LanguageProvider
 *                 └─ ProfileProvider
 *                       └─ AppShell (themed background + StatusBar)
 *                             └─ ProfileScreen | QAScreen
 */

import { StatusBar, StyleSheet, View, useWindowDimensions } from "react-native";
import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "../core/contexts/ThemeContext.tsx";
import { LanguageProvider, useLanguage } from "../core/contexts/LanguageContext.tsx";
import { ProfileProvider } from "../features/profile/state/ProfileContext.tsx";
import ProfileScreen from "../features/profile/screens/ProfileScreen.tsx";
import QAScreen from "../features/profile/screens/QAScreen.tsx";
import { useGlassStyles } from "../features/profile/styles/ProfileCard.style.ts";

type Screen = "profile" | "qa";

/** Inner shell: needs to sit inside ThemeProvider to read the active theme. */
function AppShell({ screen, onViewQA, onBack }: { screen: Screen; onViewQA: () => void; onBack: () => void }) {
  const { theme } = useTheme();
  const { t } = useLanguage();

  // Glass styles shared with QAScreen so both pages use the same glass sheet.
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const { isRTL } = useLanguage();
  const glassStyles = useGlassStyles(theme, screenWidth, screenHeight, isRTL);

  return (
    <View style={[appStyles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.mode === "light" ? "dark-content" : "light-content"}
      />
      {screen === "profile" ? (
        <ProfileScreen onViewQA={onViewQA} />
      ) : (
        <QAScreen styles={glassStyles} theme={theme} t={t} onBack={onBack} />
      )}
    </View>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>("profile");

  const onViewQA = () => setScreen("qa");
  const onBack = () => setScreen("profile");

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <ProfileProvider>
            <AppShell screen={screen} onViewQA={onViewQA} onBack={onBack} />
          </ProfileProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const appStyles = StyleSheet.create({
  /** Full-screen root container (background follows the active theme). */
  container: {
    flex: 1,
  },
});

export default App;
