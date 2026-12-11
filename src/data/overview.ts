import { OverviewContent } from "@/types/overview";

export const OVERVIEW_DATA: OverviewContent = {
  sectionId: "home",
  badgeName: "Lu'lu' Luthfiah",
  badgeRole: "SOFTWARE ENGINEER · IT UNDERGRADUATE",
  headlinePrimary: "Somewhere between",
  headlineItalic: "engineering and creativity",
  techStickers: [
    { id: "nextjs", name: "Next.js" },
    { id: "typescript", name: "TypeScript" },
    { id: "kotlin", name: "Kotlin" },
    { id: "dart", name: "Dart" },
    { id: "flutter", name: "Flutter" },
    { id: "python", name: "Python" },
  ],
  lanyard: {
    svgPath: "/wlanyard.svg",
    svgAlt: "Ul's Profile — Lu'lu' Luthfiah Developer ID Card",
    stiffness: 0.055,
    damping: 0.91,
    maxDragX: 150,
    maxDragY: 95,
    initialImpulseX: 4.5,
  },
} as const;