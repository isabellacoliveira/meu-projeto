export interface CareerItem {
  identificator: number;
  year: string;
  company: string;
  companyLogo: string;
  logoDescription: string;
  position: string;
  description: string[];
  technologies: { identificator: number; description: string; image: string }[];
}