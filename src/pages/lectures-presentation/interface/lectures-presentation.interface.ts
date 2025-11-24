export interface LectureItem {
  title: string;
  description: string;
  image: string;
}

export interface LecturesPresentationContent {
  talks_2025_itau: LectureItem[];
  talks_2025_market: LectureItem[];
}

export interface LecturesPresentationContent {
  [group: string]: LectureItem[];
}
