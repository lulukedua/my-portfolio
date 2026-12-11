export type SectionId = "home" | "about" | "projects" | "contact";

export type NavIconKey = "grid" | "user" | "briefcase" | "mail";

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
  icon: NavIconKey;
}

export interface FloatingNavConfig {
  revealThreshold: number;
  viewportOffsetRatio: number;
}