export interface Card {
  year?: string;
  title: string;
  description?: string;
  logo?: string;
  institution?: string;
  image?: string; 
  children?: React.ReactNode;
}