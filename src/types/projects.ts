import { AccentTone } from "./about";

export interface FeaturedInternship {
  id: string;
  role: string;
  company: string;
  division: string;
  program: string;
  period: string;
  summary: string;
}

export interface ExperienceMiniCard {
  id: string;
  role: string;
  organization: string;
  period: string;
  logo: string;
  accent: AccentTone;
  highlight: string;
  href: string;
}

export interface ExperienceGalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  accent: AccentTone;
}

export interface TeachingAssistantCourse {
  id: string;
  number: string;
  courseTitle: string;
  department: string;
  period: string;
  logo: string;
  summary: string;
  accent: AccentTone;
}

export interface ProjectMapPin {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  period: string;
  statusBadge?: string;
  logo?: string;
  accent: AccentTone;
  badgeText: string;
  /** Koordinat persentase pada kanvas peta (0 - 100) */
  mapX: number;
  mapY: number;
  bubbleNote: string;
  summary: string;
  highlights: readonly string[];
  techStack: readonly string[];
  previewImages: readonly string[];
  liveUrl?: string;
}

export type ProjectDrawerTab = "overview" | "stack" | "highlights";

export interface ProjectsSectionContent {
  sectionId: "projects";
  experience: {
    badgeLabel: string;
    headlinePrimary: string;
    headlineItalic: string;
    description: string;
    seeAllHref: string;
    featured: FeaturedInternship;
    subCards: readonly ExperienceMiniCard[];
    galleryPhotos: readonly ExperienceGalleryPhoto[];
    allArchiveBadge: string;
    allArchiveHeadlinePrimary: string;
    allArchiveHeadlineItalic: string;
    allArchiveDescription: string;
    teachingAssistantCourses: readonly TeachingAssistantCourse[];
  };
  mapShowcase: {
    badgeLabel: string;
    headlinePrimary: string;
    headlineItalic: string;
    searchPillText: string;
    windowTitle: string;
    projects: readonly ProjectMapPin[];
  };
}