import { ExperienceContent } from "@/types/experience";

export const EXPERIENCE_DATA: ExperienceContent = {
  sectionId: "experience",
  label: "02 / RECENT EXPERIENCE",
  headlinePrimary: "Little big steps,",
  headlineItalic: "shipped in the wild.",
  description:
    "Selected academic, engineering, and community roles where I built systems, mentored peers, and delivered real-world digital products.",
  items: [
    {
      id: "asdos-umy",
      role: "Practicum Teaching Assistant",
      organization: "@ IT UMY",
      period: "FEB 2025 – PRESENT",
      summary:
        "Mentored 50+ students per class across Software Requirements Engineering, Web Service Development, Switching & Wireless, Network Fundamentals, Basic Programming, and Algorithms & Data Structures.",
      tags: ["Mentoring", "Software Engineering", "Networking & Algorithms"],
      accent: "green",
    },
    {
      id: "mrc-robotics",
      role: "Autonomous Robotics Programmer",
      organization: "@ MRC UMY (KRSRI)",
      period: "DEC 2024 – PRESENT",
      summary:
        "Programmed autonomous Search & Rescue (SAR) robot navigation, victim detection, and obstacle avoidance pipelines while troubleshooting real-time field simulations.",
      tags: ["Computer Vision", "Autonomous Systems", "Embedded Logic"],
      accent: "blue",
    },
    {
      id: "ristek-sistech",
      role: "Front-End Engineering Mentee",
      organization: "@ RISTEK SISTECH UI",
      period: "2025",
      summary:
        "Engineered modern Next.js interfaces and collaborated on the SafeHer route risk-prediction platform with clean modular architecture.",
      tags: ["Next.js", "TypeScript", "UI/UX Engineering"],
      accent: "purple",
    },
    {
      id: "media-creative",
      role: "Media Creative & Visual Lead",
      organization: "@ MRC & SEA UMY",
      period: "OCT 2023 – PRESENT",
      summary:
        "Directed visual identity, digital campaigns, and publication systems across student robotics and English organizations.",
      tags: ["Visual Design", "Brand Systems", "Figma & Illustrator"],
      accent: "pink",
    },
  ],
} as const;