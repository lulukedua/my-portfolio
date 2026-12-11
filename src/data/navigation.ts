import { FloatingNavConfig, NavItem } from "@/types/navigation";

export const NAV_SCROLL_CONFIG: FloatingNavConfig = {
  revealThreshold: 120,
  viewportOffsetRatio: 0.4,
};

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: "home",
    label: "Overview",
    href: "#home",
    icon: "grid",
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    icon: "user",
  },
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    icon: "briefcase",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    icon: "mail",
  },
] as const;