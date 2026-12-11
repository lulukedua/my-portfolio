export type SocialIconKey = "linkedin" | "github";

export interface ContactSocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: SocialIconKey;
}

export interface ContactSectionContent {
  sectionId: "contact";
  badgeLabel: string;
  headlinePrimary: string;
  headlineItalic: string;
  ctaButtonLabel: string;
  subheadline: string;
  availabilityNote: string;
  emailLabel: string;
  email: string;
  socials: readonly ContactSocialLink[];
  footerText: string;
}