/**
 * @fileoverview App entry point.
 *
 * How it works:
 * 1. Wraps the app in `SafeAreaProvider` (react-native-safe-area-context) so
 *    screens can inset content away from notches, status bars, and gesture
 *    navigation using real device metrics.
 * 2. Nests `ThemeProvider` → `LanguageProvider` → `ProfileProvider`. These
 *    must be outermost so every descendant can consume theme, language, and
 *    profile state.
 * 3. `AppShell` (rendered inside the providers) paints the themed background
 *    and sets `StatusBar` contrast to match light/dark mode.
 * 4. `ProfileScreen` renders the actual content and consumes the safe-area
 *    insets.
 *
 * Component tree:
 *   SafeAreaProvider
 *     └─ ThemeProvider
 *           └─ LanguageProvider
 *                 └─ ProfileProvider
 *                       └─ AppShell (themed background + StatusBar)
 *                             └─ ProfileScreen
 */

import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "../core/contexts/ThemeContext.tsx";
import { LanguageProvider } from "../core/contexts/LanguageContext.tsx";
import { ProfileProvider } from "../features/profile/state/ProfileContext.tsx";
import ProfileScreen from "../features/profile/screens/ProfileScreen.tsx";

/** Inner shell: needs to sit inside ThemeProvider to read the active theme. */
function AppShell() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.mode === "light" ? "dark-content" : "light-content"}
      />
      <ProfileScreen />
    </View>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <ProfileProvider>
            <AppShell />
          </ProfileProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  /** Full-screen root container (background follows the active theme). */
  container: {
    flex: 1,
  },
});

export default App;
