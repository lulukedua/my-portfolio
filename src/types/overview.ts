export type TechStickerKey =
  | "nextjs"
  | "typescript"
  | "kotlin"
  | "dart"
  | "flutter"
  | "python";

export interface TechStickerItem {
  id: TechStickerKey;
  name: string;
}

export interface LanyardPhysicsConfig {
  svgPath: string;
  svgAlt: string;
  stiffness: number;
  damping: number;
  maxDragX: number;
  maxDragY: number;
  initialImpulseX: number;
}

export interface OverviewContent {
  sectionId: "home";
  badgeName: string;
  badgeRole: string;
  headlinePrimary: string;
  headlineItalic: string;
  techStickers: readonly TechStickerItem[];
  lanyard: LanyardPhysicsConfig;
}