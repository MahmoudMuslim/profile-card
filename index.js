/**
 * @fileoverview Expo entry point.
 *
 * Registers the app with Expo's AppRegistry under the name "ProfileCard".
 * Metro bundles this file and renders `<App />` from src/app/App.tsx.
 *
 * To run:
 *   npx expo start --lan      # LAN mode (device on same WiFi)
 *   npx expo start --tunnel   # Tunnel mode (ngrok, no WiFi needed)
 */

import { AppRegistry } from "react-native";
import App from "./src/app/App.tsx";

AppRegistry.registerComponent("ProfileCard", () => App);
