// Tipe data untuk portfolio Naufal Zanuar Fadlillah

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  technologies: string[];
  thumbnail: string;
  images: string[];
  hkiCertified?: boolean;
  hkiPdf?: string;
  specifications: Specification[];
}

export type Category = 
  | 'iot'
  | 'hardware'
  | 'internship'
  | 'programming'
  | 'community';

export interface Specification {
  label: string;
  value: string;
}

export interface ContactInfo {
  github: string;
  instagram: string;
  email: string;
}
