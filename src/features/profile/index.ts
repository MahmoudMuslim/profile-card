/**
 * @fileoverview Barrel export for the profile feature.
 *
 * Re-exports the public API of the feature so consumers can import from a
 * single path:
 *   import { ProfileCard, ProfileScreen, ProfileProvider, useProfile, Profile, SocialLink } from "./features/profile";
 */

export { default as ProfileCard } from "./components/ProfileCard.tsx";
export { default as ProfileScreen } from "./screens/ProfileScreen.tsx";
export { ProfileProvider, useProfile } from "./state/ProfileContext.tsx";
export type { Profile } from "../../core/types/profile.types.ts";
export type { SocialLink } from "../../core/types/profile.types.ts";
