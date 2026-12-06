/**
 * Kontrak tipe data untuk portofolio Naufal Zanuar Fadlillah.
 * Semua data faktual didefinisikan di `src/data/portfolioData.ts`.
 */

export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'instagram' | 'email';
}

export interface ContactInfo {
  github: SocialLink;
  instagram: SocialLink;
  email: SocialLink;
  avatar: string;
}

export interface Profile {
  name: string;
  role: string;
  institution: string;
  focusAreas: string[];
  bio: string;
  contact: ContactInfo;
}

export interface InternshipAsset {
  poster?: string;
  certificate?: string;
}

export interface InternshipDetail {
  title: string;
  period: string;
  department: string;
  company: string;
  technicalDetails: string;
  bdvResults: {
    leakedOil: number; // kV
    leakedOilCategory: string;
    purifiedOil: number; // kV
    purifiedOilCategory: string;
    standard: string;
  };
  recommendation: string;
  assets: InternshipAsset;
}

export interface ProjectAsset {
  main?: string;
  gallery?: string[];
  documents?: string[];
  dashboard?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  achievements?: string[];
  description: string;
  technicalStack: string[];
  assets: ProjectAsset;
  featured?: boolean;
}

export interface PortfolioData {
  profile: Profile;
  internship: InternshipDetail;
  projects: Project[];
}
