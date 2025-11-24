export interface CardInfo {
  imgSrc: string;
  title: string;
  description: string;
}

export interface Entregas {
  squad: string; 
  entregas: CardInfo[];
}

export interface EntregasPorSquad {
  entregasPorSquad: Entregas[]
}

export interface DeviveryDataContent {
  title: string; 
  entregasPorSquad: Entregas[]; 
  realData: RealData[];
}

export interface RealData {
  title: string;
  img: string,
  contributions: string[];
}
