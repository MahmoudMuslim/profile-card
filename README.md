# ProfileCard

React Native profile card component with clean architecture, React Context state management, liquid glass UI, dark/light theme modes, and AR/EN (RTL/LTR) language support.

## Features

- **ProfileCard** component — presentational UI built with React Native `View`/`Text` + `expo-blur` for liquid glass backdrop
- **TypeScript** — typed `Profile` and `SocialLink` interfaces
- **State management** — `ProfileContext` (React Context) + `useProfile` hook
- **Theme system** — `ThemeContext` with light/dark mode toggle
- **Language system** — `LanguageContext` with English/Arabic (RTL/LTR) support
- **Separate styles** — dynamic `StyleSheet` factory using design tokens
- **Responsive** — adapts to compact/wide screens via `useWindowDimensions` + `Dimensions`
- **Liquid glass** — translucent surfaces, layered borders, blur overlay, glow effects
- **Expo** — runs in Expo Go on Android/iOS with no native rebuild

## Project structure

```
index.js                    # Expo entry point
App.tsx                     # Re-exports src/app/App.tsx
app.json                    # Expo config
src/
  app/App.tsx              # Root wrapper with ThemeProvider + LanguageProvider
  core/
    theme/
      index.ts             # Theme interface + light/dark themes
      colors.ts            # Light/dark color tokens
      typography.ts        # Typography, spacing, borderRadius tokens
    contexts/
      index.ts             # Context barrel
      ThemeContext.tsx     # Theme provider (light/dark) + useTheme hook
      LanguageContext.tsx  # Language provider (en/ar) + useLanguage hook + translations
    constants/
      index.ts             # socialLinks array + appConfig
    types/
      profile.types.ts     # Profile + SocialLink interfaces
  features/profile/
    index.ts               # Barrel exports
    components/ProfileCard.tsx   # Glass card + social links + theme/language toggles
    screens/ProfileScreen.tsx    # Responsive screen container
    state/ProfileContext.tsx     # Profile state provider + useProfile hook
    hooks/useProfile.ts          # Hook re-export
    styles/ProfileCard.style.ts  # Dynamic glass StyleSheet factory + BlurView re-export
```

## Requirements

- Node.js
- Expo Go app on your Android or iOS device

## Run

```bash
# Install dependencies
npm install

# Start Metro bundler (LAN mode)
npx expo start --lan
```

Open **Expo Go** on your device and connect to:

```
exp://<your-computer-ip>:8083
```

Your computer's IP is shown in the terminal when the bundler starts (e.g. `192.168.1.38`).

## Features in detail

| Feature | Description |
|---------|-------------|
| Dark/Light theme | Toggle via the theme button in the card |
| EN/AR language | Toggle via the language button (RTL layout for Arabic) |
| Liquid glass | Translucent card surface with blur overlay and glow |
| Responsive | Adapts card size and padding to screen width |
| Social links | LinkedIn button (opens via `Linking.openURL`) |

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo bundler |
| `npm run android` | Start on Android |
| `npm run ios` | Start on iOS |
| `npm run web` | Start on web |
| `npm run typecheck` | TypeScript type check |

## Tech stack

- React Native 0.88
- Expo 58
- React 19
- TypeScript
- expo-blur (liquid glass backdrop)
