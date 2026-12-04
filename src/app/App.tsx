import { StatusBar, StyleSheet, View } from "react-native";
import { lightTheme } from "../core/theme/index.ts";
import { ThemeProvider } from "../core/contexts/ThemeContext.tsx";
import { LanguageProvider } from "../core/contexts/LanguageContext.tsx";
import ProfileScreen from "../features/profile/screens/ProfileScreen.tsx";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <View style={styles.container}>
          <StatusBar barStyle="dark-content" />
          <ProfileScreen />
        </View>
      </LanguageProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
});

export default App;
