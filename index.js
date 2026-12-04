/**
 * @fileoverview Expo entry point (package.json "main").
 *
 * `registerRootComponent` is required: it registers the root component under
 * the name "main", which is what Expo Go / dev-client looks for at launch.
 * Registering a custom name (e.g. "ProfileCard") leaves "main" unregistered
 * and shows the "App entry not found" error screen.
 */

import { registerRootComponent } from "expo";
import App from "./src/app/App.tsx";

registerRootComponent(App);
