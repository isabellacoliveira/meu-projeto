export interface CertificationItem {
  identificator: number;
  image: string;
  title: string;
  description: string;
}

export interface MainBannerContent {
  text: string;
  profilePicture: string;
  subText: string;
  name: string;
  comunity: string;
  init: string; 
  companyLogo: string;
  position: string;
  department: string;
  squad: string;

  introduction: string;
  buttonTitle: string; 
  
  certifications: CertificationItem[];
}
