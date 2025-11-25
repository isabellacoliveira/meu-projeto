export interface AdditionToDeliveriesItem {
  date: string;
  action?: string;
  project?: string;
  description: string[];
  images?: string[];
  peopleHelped?: PeopleHelped[];
  feedbacks?: Feedbacks[];
  comunity?: string;
  cardIcon?: string;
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

interface PeopleHelped {
  certificate: string;
  participants: string;
  percentage: string;
  textExtra: string;
}

interface Feedbacks {
  people: string;
  date: string;
  message: string;
}
