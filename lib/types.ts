// A Firestore Timestamp after serialization.
export interface Stamp {
  seconds: number;
  nanoseconds: number;
}

export interface WorkExperience {
  role: string;
  description?: string;
  // Optional: short points shown instead of the description, and technology labels.
  highlights?: string[];
  technologies?: string[];
  periodStart: Stamp;
  periodEnd: Stamp | null;
}

export interface CompanyExperience {
  company: string;
  location: string;
  type: "Remote" | "Office" | "Hybrid";
  periodStart: Stamp;
  periodEnd: Stamp | null;
  work: WorkExperience[];
}

export interface Award {
  title: string;
  organizer?: string;
  year?: number | string;
}

export interface Education {
  institution: string;
  period?: string;
  degree: string;
  description?: string;
  activities?: string[];
  // Optional; read from the other texts while missing (see lib/resume.ts).
  type?: "formal" | "course";
  awards?: Award[];
}

// Only id, title, and imageUrl are always present in Firestore.
export interface Project {
  id: string;
  title: string;
  imageUrl: string;
  description?: string | null;
  category?: string | null;
  client?: string | null;
  tags?: string[];
  linkUrl?: string;
  year?: Stamp | null;
  // Shown on the home page, by "order" and then newest first.
  highlight?: boolean | null;
  order?: number | null;
  // "ongoing" while still being built; empty when finished.
  status?: string | null;
}

export interface ProjectDetail {
  fullDescription?: string;
  // Image links, or paths in public/ such as "/images/projects/habitly/1.webp".
  gallery?: string[];
  // A YouTube link.
  videoUrl?: string;
  role?: string;
  duration?: string;
  technologies?: string[];
  features?: string[];
}
