import { ContactSectionContent } from "@/types/contact";

export const CONTACT_DATA: ContactSectionContent = {
  sectionId: "contact",
  badgeLabel: "04 / CONTACT",
  headlinePrimary: "Open for",
  headlineItalic: "impactful builds.",
  ctaButtonLabel: "SEND MESSAGE",
  subheadline:
    "Available for software engineering opportunities, end-to-end application development, and technical collaborations.",
  availabilityNote: "YOGYAKARTA, INDONESIA · GMT+7 · OPEN TO COLLABORATION",
  emailLabel: "DIRECT EMAIL",
  email: "lululuthfiah54@gmail.com",
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/lululuthfiah",
      href: "https://www.linkedin.com/in/lululuthfiah/",
      icon: "linkedin",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/lulultfh",
      href: "https://github.com/lulultfh",
      icon: "github",
    },
  ],
  footerText: `© ${new Date().getFullYear()} Lulu Luthfiah. All rights reserved.`,
} as const;