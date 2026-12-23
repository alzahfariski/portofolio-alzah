// Timestamp Firestore setelah diserialisasi.
export interface Stamp {
  seconds: number;
  nanoseconds: number;
}

export interface WorkExperience {
  role: string;
  description: string;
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

export interface Education {
  institution: string;
  period?: string;
  degree: string;
  activities?: string[];
}

// Hanya id, title, dan imageUrl yang selalu ada di Firestore.
export interface Project {
  id: string;
  title: string;
  imageUrl: string;
  description?: string;
  category?: string | null;
  client?: string | null;
  tags?: string[];
  linkUrl?: string;
  year?: Stamp | null;
}

export interface ProjectDetail {
  fullDescription?: string;
  gallery?: string[];
  role?: string;
  duration?: string;
  technologies?: string[];
  features?: string[];
}
