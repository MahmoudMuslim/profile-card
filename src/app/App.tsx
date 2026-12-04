/**
 * @fileoverview App entry point.
 *
 * How it works:
 * 1. Wraps the entire app in `ThemeProvider` (light/dark mode) and
 *    `LanguageProvider` (EN/AR + RTL). These providers must be the outermost
 *    layer so every descendant can consume theme and language context.
 * 2. Renders `StatusBar` at the top with the default light-theme bar style;
 *    individual screens override it via `StatusBar.setBarStyle()` on mount.
 * 3. Renders `ProfileScreen` as the root content (it sets the dynamic
 *    background color via its own `useTheme()` hook).
 *
 * Component tree:
 *   ThemeProvider
 *     └─ LanguageProvider
 *           └─ ProfileProvider
 *                 └─ View (screen background)
 *                       ├─ StatusBar
 *                       └─ ProfileScreen
 */

import { StatusBar, StyleSheet, View } from "react-native";
import { lightTheme } from "../core/theme/index.ts";
import { ThemeProvider } from "../core/contexts/ThemeContext.tsx";
import { LanguageProvider } from "../core/contexts/LanguageContext.tsx";
import { ProfileProvider } from "../features/profile/state/ProfileContext.tsx";
import ProfileScreen from "../features/profile/screens/ProfileScreen.tsx";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProfileProvider>
          <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ProfileScreen />
          </View>
        </ProfileProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  /** Full-screen root container (background set dynamically by ProfileScreen). */
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
});

export default App;
