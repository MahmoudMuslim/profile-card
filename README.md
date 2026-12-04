# ProfileCard

React Native profile card component with **liquid glass UI**, **dark/light theme modes**, and **AR/EN (RTL/LTR) language support**. Built with Expo 58, React Native 0.88, React 19, and TypeScript. Runs in Expo Go with no native rebuild.

## Features

| Feature | Description |
|---------|-------------|
| **Liquid glass UI** | Translucent card surface with `expo-blur` backdrop blur, layered neon glow, and soft shadows |
| **Dark / Light theme** | Radio buttons select Light or Dark; `StatusBar` contrast adapts automatically |
| **EN / AR language** | Radio buttons switch English ↔ Arabic; layout mirrors instantly from `isRTL` (no reload) |
| **Responsive** | Card width, avatar size, and padding adapt to compact vs. wide screens via `useWindowDimensions` |
| **ProfileCard component** | Presentational UI: avatar initial, online status pill, name, role, social link buttons |
| **TypeScript** | Typed `Profile` and `SocialLink` interfaces throughout |
| **State management** | `ProfileContext` (React Context) + `useProfile` hook |
| **Theme system** | `ThemeContext` + `useTheme` hook |
| **Language system** | `LanguageContext` + `useLanguage` hook with translation dictionary |
| **Documented code** | Every source file has `@fileoverview` comments explaining how it works |
| **Safe areas** | `SafeAreaProvider` + `useSafeAreaInsets` keep content clear of notches, status bars, and gesture bars |
| **Expo** | Runs in Expo Go on Android/iOS with no native rebuild |

## Project structure

```
index.js                    # Expo entry point (registerRootComponent)
app.json                    # Expo config
package.json                # Dependencies + scripts
tsconfig.json               # TypeScript config
README.md                   # This file
src/
  app/App.tsx              # Root wrapper: Theme + Language + Profile providers
  core/
    theme/
      index.ts             # Theme interface + light/dark themes + getTheme()
      colors.ts            # Light/dark color tokens (rgba for glass translucency)
      typography.ts        # Typography, spacing, borderRadius design tokens
    contexts/
      index.ts             # Context barrel export
      ThemeContext.tsx     # Theme provider (light/dark) + useTheme hook
      LanguageContext.tsx  # Language provider (en/ar) + useLanguage hook + translations
    constants/
      index.ts             # socialLinks array + appConfig
    types/
      profile.types.ts     # Profile + SocialLink TypeScript interfaces
  features/profile/
    index.ts               # Barrel exports for the feature
    components/
      ProfileCard.tsx      # Glass card + social links + radio groups
      RadioGroup.tsx       # Segmented radio buttons (theme + language)
      SocialLinkButton.tsx # Link button with its own press animation
    screens/
      ProfileScreen.tsx    # Responsive screen container
    state/
      ProfileContext.tsx   # Profile state provider + useProfile hook
    hooks/
      useProfile.ts        # useProfile hook re-export
    styles/
      ProfileCard.style.ts # Dynamic liquid-glass StyleSheet factory + BlurView re-export
```

## How it works

### Liquid glass effect (`src/features/profile/styles/ProfileCard.style.ts`)
The `useGlassStyles(theme, screenWidth, screenHeight, isRTL)` factory builds a `StyleSheet` tuned to the active theme, screen size, and layout direction:

1. **`card`** — translucent `surface` color + 1px `border` stroke for a frosted-glass look.
2. **`blurOverlay`** — `expo-blur` `BlurView` pinned to card bounds via `absoluteFill`, frosting whatever is behind.
3. **`glassGlow`** — oversized, absolutely-positioned, tinted oval behind the card edges for neon glow.
4. **`accent`** — thin brand-colored bar at the top of the card.
5. **`avatarWrap` + `avatarGlow`** — circular avatar with its own inner glow so it pops off the surface.
6. **`sheen`** — translucent highlight across the top third of the card (light catching the glass).
7. **`glassGlow` + `glassGlowSecondary`** — tinted ellipses spilling from two corners, behind the card.
8. **`socialButton`** — glass-surface link buttons with animated press feedback (`scale 0.97 → 1`).

### Dark/Light theme (`src/core/theme/` + `src/core/contexts/ThemeContext.tsx`)
- `ThemeMode` is `"light" \| "dark"`; `Theme` bundles colors, typography, spacing, borderRadius.
- `ThemeProvider` holds the mode in React state and exposes `setTheme(mode)` and `toggleTheme()`.
- `useTheme()` returns `{ theme, setTheme, toggleTheme, getColors }`.
- All colors use `rgba()` with alpha so the glass effect persists in both modes.
- `StatusBar` bar style switches automatically (`dark-content` on light, `light-content` on dark).

### AR / EN language (`src/core/contexts/LanguageContext.tsx`)
- `LanguageProvider` holds `language` (`"en" \| "ar"`) and exposes `setLanguage()` + `t(key)`.
- Switching is pure JS state: every row uses `row` / `row-reverse` and text uses `textAlign` + `writingDirection`, so Arabic mirrors instantly with no app reload. Native RTL mirroring is disabled in `index.js` (allowRTL/forceRTL false) so the two systems cannot double-flip.
- All direction-specific styles live in the `useGlassStyles` factory, so children need no RTL props.
- Full bilingual translation dictionary (English + Arabic).

### Safe areas (`react-native-safe-area-context`)
- `SafeAreaProvider` wraps the app in `src/app/App.tsx`.
- `ProfileScreen` reads `useSafeAreaInsets()` and adds `insets.top` / `insets.bottom` to its scroll padding, so the card never hides under a notch or gesture bar.

### Responsive (`useWindowDimensions`)
- Card `maxWidth` clamps at 400dp on wide screens; fills width minus margins on narrow screens.
- Avatar size: 92dp (wide) / 80dp (compact <375dp) / 68dp (short <700dp); paddings tighten on small screens so the card + settings fit without scrolling.
- Screen padding and card padding scale with screen width.

## Requirements

- Node.js
- Expo Go app on your Android or iOS device

## Run

```bash
# Install dependencies
npm install

# Start Metro bundler (LAN mode — device on same WiFi)
npx expo start --lan

# Or tunnel mode (ngrok, no WiFi needed)
npx expo start --tunnel
```

Open **Expo Go** on your device and connect to:

```
exp://<your-computer-ip>:8083
```

Your computer's IP is shown in the terminal when the bundler starts (e.g. `192.168.1.38`).

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo bundler |
| `npm run android` | Start on Android |
| `npm run ios` | Start on iOS |
| `npm run web` | Start on web |
| `npm run typecheck` | TypeScript type check (`tsc --noEmit`) |

## Tech stack

- React Native 0.88
- Expo 58
- React 19
- TypeScript 5.6
- `expo-blur` ~58.0.6 (liquid glass backdrop)
- `react-native-safe-area-context` ~5.11.1 (safe areas)
