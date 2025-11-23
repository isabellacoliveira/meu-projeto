export interface CareerItem {
  identificator: number;
  year: string;
  company: string;
  position: string;
  description: string[];
  technologies: { identificator: number; description: string; image: string }[];
}