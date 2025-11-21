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
