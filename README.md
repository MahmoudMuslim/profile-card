# ProfileCard

React Native profile card component with **liquid glass UI**, **dark/light theme modes**, and **AR/EN (RTL/LTR) language support**. Built with Expo 58, React Native 0.88, React 19, and TypeScript. Runs in Expo Go with no native rebuild; Apple's real Liquid Glass (`@callstack/liquid-glass`) switches on automatically in a native iOS 26+ build.

## Features

| Feature | Description |
|---------|-------------|
| **Liquid glass UI** | Translucent card, blur + frost, gradient ring, sheen, corner glows |
| **Animations & VFX** | Spring entrance, breathing avatar glow, pulsing status dot, floating background blobs, staggered links, press springs |
| **Cross-platform glass** | Real Liquid Glass on iOS 26+ (`@callstack/liquid-glass`), native blur on iOS / Android 12+, translucent frost fallback elsewhere (`GlassSurface`) |
| **Reduce motion** | Honors the OS accessibility setting: loops are skipped, content renders in its final state |
| **Dark / Light theme** | Radio buttons select Light or Dark; `StatusBar` contrast adapts automatically |
| **EN / AR language** | Radio buttons switch English ↔ Arabic; layout mirrors instantly from `isRTL` (no reload) |
| **Responsive** | Card width, avatar size, and padding adapt to compact vs. wide screens via `useWindowDimensions` |
| **ProfileCard component** | Composed UI: avatar, online pill, name, skill chips, link buttons, setting radios |
| **TypeScript** | Typed `Profile` and `SocialLink` interfaces throughout |
| **State management** | `ProfileContext` (React Context) + `useProfile` hook |
| **Theme system** | `ThemeContext` + `useTheme` hook |
| **Language system** | `LanguageContext` + `useLanguage` hook with translation dictionary |
| **Documented code** | Every source file has `@fileoverview` comments explaining how it works |
| **Q/A feature** | Liquid-glass Q/A page: Expo vs React Native CLI question, bilingual (EN/AR), reachable from the profile card |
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
    components/
      GlassBackdrop.tsx   # Android BlurTargetView so expo-blur actually frosts the background
      GlassSurface.tsx    # Native blur + frost fallback (cross-platform glass)
    hooks/
      useReduceMotion.ts   # OS reduce-motion accessibility hook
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
      ProfileCard.tsx      # Composition root (wires parts + animations)
      CardAvatar.tsx       # Glow, gradient ring, initial, live badge
      StatusPill.tsx       # Online pill with pulsing dot
      SettingsPanel.tsx    # Appearance + language radio groups
      RadioGroup.tsx       # Segmented radios with press spring
      SocialLinkButton.tsx # Gradient link button + staggered reveal
    screens/
      ProfileScreen.tsx    # Scroll container, safe areas, header/footer, Q/A trigger
      QAScreen.tsx         # Dedicated liquid-glass Q/A page
      BackgroundFX.tsx     # Themed gradient + drifting blobs (VFX layer)
    state/
      ProfileContext.tsx   # Profile state provider + useProfile hook
    hooks/
      useProfile.ts        # useProfile hook re-export
      useCardAnimations.ts # Card animation values + loops (reduce-motion aware)
    styles/
      ProfileCard.style.ts # Barrel re-export (stable import path)
      useGlassStyles.ts    # Composes the StyleSheet from the modules below
      primitives.ts        # Responsive maths + RTL helpers
      card.styles.ts       # Card shell, glows, highlights, name, chips
      avatar.styles.ts     # Avatar layers + online status pill
      control.styles.ts    # Social buttons + radio groups
```

## How it works

### Liquid glass effect (`src/features/profile/styles/` + `src/core/components/GlassSurface.tsx`)
The `useGlassStyles(theme, screenWidth, screenHeight, isRTL)` factory builds a `StyleSheet` tuned to the active theme, screen size, and layout direction:

1. **`card`** — translucent `surface` color + 1px `border` stroke for a frosted-glass look.
2. **`blurOverlay`** - `GlassSurface` pinned to the card bounds, in three tiers: real Liquid Glass on iOS 26+ (`@callstack/liquid-glass` in a native build), native blur on iOS / Android 12+ via `BlurTargetView` (`GlassBackdrop`), translucent frost on older Android and web. The blur tint follows the active theme (`light`/`dark`).
3. **`GlassBackdrop`** (`src/core/components/GlassBackdrop.tsx`) — wraps the screen background in an Android `BlurTargetView` so `BlurView.blurTarget` can actually frost the gradient + blobs instead of painting a flat tint (the Glassy UI Android pattern).
4. **`glassGlow`** — oversized, absolutely-positioned, tinted oval behind the card edges for neon glow.
5. **`accent`** — thin brand-colored bar at the top of the card.
6. **`avatarWrap` + `avatarGlow`** — circular avatar with its own inner glow so it pops off the surface.
7. **`sheen`** — translucent highlight across the top third of the card (light catching the glass).
8. **`glassGlow` + `glassGlowSecondary`** — tinted ellipses spilling from two corners, behind the card.
8. **`cardEdge`** — lit hairline along the top rim.
9. **`socialButton`** — gradient glass link buttons with spring press feedback and a mirrored arrow.

### Animations & VFX
- **Card entrance** — spring: opacity 0 → 1, rise 28dp, scale 0.96 → 1.
- **Breathing avatar** — inner glow scales 1 → 1.12 and fades 0.35 → 0.75.
- **Live status** — green halo scales 1 → 2.6 and fades out behind the dot.
- **Floating background** — three brand blobs drift on a 7s loop behind the card.
- **Staggered links** — each link fades up 90ms after the previous one.
- **Press springs** — links scale to 0.97, radio pills to 0.94, both spring back.
- All loops use the native driver (transform/opacity only), stop on unmount, and are disabled when `useReduceMotion()` reports the OS setting.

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

## Q/A feature

- `QAScreen` (`src/features/profile/screens/QAScreen.tsx`) — dedicated liquid-glass page for the Q/A content, reachable via a "View Q & A" button on the profile screen, with a back action to return.
- `QASection` component removed in favor of the full page; question + answer are stored in the translation dictionary (`LanguageContext.tsx`) under `qaQuestion` / `qaAnswer`, so they switch instantly between English and Arabic with no reload.
- Question: "What is the difference between Expo and React Native CLI apps?" — answered with a concise comparison of the managed (Expo) vs bare (CLI) workflows, broken into short scannable paragraphs for readability on small screens.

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
- `@callstack/liquid-glass` 0.8.2 (real Liquid Glass on iOS 26+; native build only)
- `expo-blur` ~58.0.6 (blur fallback on iOS / Android 12+)
- `expo-linear-gradient` ~58.0.4 (gradient glows, rings, accents)
- `react-native-safe-area-context` ~5.11.1 (safe areas)
