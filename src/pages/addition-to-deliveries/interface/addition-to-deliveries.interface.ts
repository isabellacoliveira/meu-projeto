export interface AdditionToDeliveriesItem {
  date: string;
  project?: string;
  position?: string;
  certification?: string;
  description: string[];
  comunity?: string;
}

export interface CentralMessage {
  white1: string;
  orange1: string;
  white2: string;
  orange2: string;
}

export interface AdditionDeliveriesContent {
  title: string; 
  centralMessage: CentralMessage; 
  data: AdditionToDeliveriesItem[];
}