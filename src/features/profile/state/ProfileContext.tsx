import { createContext, useContext, useState, type ReactNode } from "react";
import type { Profile } from "../../../core/types/profile.types";

interface ProfileContextType {
  profile: Profile;
  updateProfile: (updates: Partial<Profile>) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [profile, setProfile] = useState<Profile>({
    name: "Mahmoud Mostafa",
    role: "Web Developer",
  });

  const updateProfile = (updates: Partial<Profile>) => {
    setProfile((prev: Profile) => ({ ...prev, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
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
