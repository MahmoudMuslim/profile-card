/**
 * @fileoverview Expo entry point (package.json "main").
 *
 * How it works:
 * 1. Disables the native RTL mirroring so layout direction is controlled only
 *    by the app's `isRTL` flag (see LanguageContext). Mixing native RTL with
 *    JS direction styles double-mirrors rows and breaks the layout.
 * 2. `registerRootComponent` registers the root component under the name
 *    "main", which is what Expo Go / dev-client looks for at launch.
 *    Registering a custom name (e.g. "ProfileCard") leaves "main" unregistered
 *    and shows the "App entry not found" error screen.
 */

import { I18nManager } from "react-native";
import { registerRootComponent } from "expo";
import App from "./src/app/App.tsx";

// Keep the native layout LTR; the app mirrors itself from `isRTL` state.
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

registerRootComponent(App);
