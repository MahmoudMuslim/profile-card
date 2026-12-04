/**
 * @fileoverview Application constants.
 *
 * `socialLinks` is the single source of truth for the social buttons shown
 * on the ProfileCard. Each entry maps 1:1 to a pressable row that opens the
 * corresponding URL via `Linking.openURL()`.
 *
 * `appConfig` holds metadata used by Expo (`app.json` slug/name) and for
 * display purposes.
 */

export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "in",
    url: "https://www.linkedin.com/in/mahmoud-mustafa-497412312",
    color: "#0077b5",
  },
] as const;

export const appConfig = {
  name: "ProfileCard",
  slug: "profile-card",
  owner: "Mahmoud Mostafa",
} as const;
