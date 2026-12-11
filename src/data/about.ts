import { AboutContent } from "@/types/about";

export const ABOUT_DATA: AboutContent = {
  sectionId: "about",
  sectionLabel: "01 / ABOUT ME",
  headlinePrefix: "I’m Lu’lu’, a",
  headlineItalic: "software engineer",
  headlineSuffix: "building thoughtful systems where logic meets design.",
  paragraphs: [
    "I’m a final-year Information Technology undergraduate at Universitas Muhammadiyah Yogyakarta with hands-on experience building full-stack web and mobile applications, applied AI pipelines, and user-centered digital products.",
    "From engineering scalable backends and computer vision models to mentoring practicum classes and crafting expressive user interfaces, I focus on turning complex ideas into clear, reliable tools.",
  ],
  photos: [
    {
      id: "uls-image-1",
      src: "/uls/image.png",
      alt: "Lu'lu' Luthfiah photo 1",
      accent: "blue",
    },
    {
      id: "uls-image-2",
      src: "/uls/image2.png",
      alt: "Lu'lu' Luthfiah photo 2",
      accent: "green",
    },
    {
      id: "uls-image-3",
      src: "/uls/image3.png",
      alt: "Lu'lu' Luthfiah photo 3",
      accent: "pink",
    },
  ],
  education: {
    id: "umy-it",
    degree: "B.Sc. in Information Technology",
    institution: "Universitas Muhammadiyah Yogyakarta",
    logo: "/logoumy.png",
    period: "2023 – PRESENT",
    status: "FINAL-YEAR UNDERGRADUATE",
  },
  corePillars: [
    "Full-Stack Web & Mobile",
    "Applied AI & Computer Vision",
    "UI/UX & Product Engineering",
    "Big Data & Cloud Systems",
  ],
} as const;