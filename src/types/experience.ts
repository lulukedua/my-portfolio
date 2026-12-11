import { AccentTone } from "./about";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  tags: readonly string[];
  accent: AccentTone;
}

export interface ExperienceContent {
  sectionId: "experience";
  label: string;
  headlinePrimary: string;
  headlineItalic: string;
  description: string;
  items: readonly ExperienceItem[];
}