/**
 * @fileoverview Core types for the profile feature.
 *
 * `SocialLink` describes a single social profile entry rendered as a button:
 *   - id:        stable key used in React lists
 *   - label:     human-readable name (translated via useLanguage)
 *   - icon:      emoji or character rendered next to the label
 *   - url:       deep link opened with Linking.openURL()
 *   - color:     brand color applied to the icon/text
 *
 * `Profile` describes the user's identity:
 *   - name:      display name (first letter used for avatar initial)
 *   - role:      professional title / roles
 *   - socialLinks: readonly array of SocialLink entries (immutable by design)
 */

export interface SocialLink {
  id: string;
  label: string;
  icon: string;
  url: string;
  color: string;
}

export interface Profile {
  name: string;
  role: string;
  socialLinks: readonly SocialLink[];
}
