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
