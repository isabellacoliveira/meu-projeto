export interface AcademicTimelineContent {
  title: string;
  academicItem: AcademicItem[];
}

export interface AcademicItem {
  year: string;
  institution: string;
  logo: string;
  course: string;
  description: string;
}
