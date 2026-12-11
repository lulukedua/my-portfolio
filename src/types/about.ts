export type AccentTone = "blue" | "green" | "pink" | "yellow" | "purple";

export interface AboutPhotoItem {
  id: string;
  src: string;
  alt: string;
  accent: AccentTone;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  logo: string;
  period: string;
  status: string;
}

export interface AboutContent {
  sectionId: "about";
  sectionLabel: string;
  headlinePrefix: string;
  headlineItalic: string;
  headlineSuffix: string;
  paragraphs: readonly string[];
  photos: readonly AboutPhotoItem[];
  education: EducationItem;
  corePillars: readonly string[];
}