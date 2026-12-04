/**
 * @fileoverview Profile state context provider and hook.
 *
 * How it works:
 * 1. `ProfileProvider` holds the user's `Profile` object in React state
 *    (initialized with default values from `src/core/constants/index.ts`).
 * 2. It exposes `updateProfile(updates)` which performs a shallow merge into
 *    the existing profile — useful for live edits without replacing the whole
 *    object.
 * 3. `socialLinks` is also exposed (read-only array) so components can render
 *    link buttons without reaching into `profile.socialLinks` directly.
 * 4. `useProfile()` reads the context and throws a clear error if used outside
 *    a `ProfileProvider`.
 *
 * Usage:
 *   <ProfileProvider>
 *     <App />
 *   </ProfileProvider>
 *   // inside a component:
 *   const { profile, socialLinks, updateProfile } = useProfile();
 */

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Profile, SocialLink } from "../../../core/types/profile.types.ts";
import { socialLinks } from "../../../core/constants/index.ts";

interface ProfileContextType {
  profile: Profile;
  socialLinks: readonly SocialLink[];
  updateProfile: (updates: Partial<Profile>) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Default profile seeded from constants; editable via updateProfile().
  const [profile, setProfile] = useState<Profile>({
    name: "Mahmoud Mostafa",
    role: "Web Developer | Odoo Developer | Flutter Developer | Frappe Developer",
    socialLinks,
  });

  const updateProfile = (updates: Partial<Profile>) => {
    setProfile((prev: Profile) => ({ ...prev, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ profile, socialLinks, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
}
