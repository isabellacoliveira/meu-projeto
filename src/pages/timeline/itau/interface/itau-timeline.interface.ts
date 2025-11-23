export interface ItauTimelineItem {
  date: string;
  position?: string;
  project?: string;
  certification?: string;
  description: string[];
  comunity?: string;
}

export interface ItauTimelineContent {
  title: string;
  data: ItauTimelineItem[];
  text: string; 
}
