// Tipe data TypeScript — harus sama dengan schemas.py di backend

export interface Highlight {
  icon: string;
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  photo: string;
  highlights: Highlight[];
  about: string[];
}

export type Platform = "Web" | "Mobile";

export interface Project {
  id: number;
  title: string;
  description: string;
  platform: Platform;
  tech: string[];
  features: string[];
  images: string[];
}

export type ContactType = "email" | "whatsapp" | "linkedin" | "instagram";

export interface Contact {
  type: ContactType;
  label: string;
  url: string;
}

export interface Portfolio {
  profile: Profile;
  skills: string[];
  projects: Project[];
  contacts: Contact[];
}
