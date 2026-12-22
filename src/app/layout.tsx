import type { Metadata } from "next";
import {
  Geist_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FloatingDock from "@/components/navigation/FloatingDock";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const verif = process.env.GoogleSiteVerification

export const metadata: Metadata = {
  metadataBase: new URL("https://luthfiah.space"),
  title: {
    default: "Lu'lu' Luthfiah — Software Engineer",
    template: "%s | Lu'lu' Luthfiah",
  },
  description:
    "Portfolio of Lu'lu' Luthfiah, a Software Engineer, Full-Stack & Mobile Developer, and AI enthusiast based in Yogyakarta, Indonesia.",
  keywords: [
    "Lu'lu' Luthfiah",
    "luthfiah.space",
    "Software Engineer Yogyakarta",
    "Full-Stack Developer Indonesia",
    "Mobile Developer",
    "Flutter Developer",
    "Next.js Developer",
    "AI Developer",
  ],
  authors: [{ name: "Lu'lu' Luthfiah", url: "https://luthfiah.space" }],
  creator: "Lu'lu' Luthfiah",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/ubeee.svg", type: "image/svg+xml" },
      { url: "/ubeee.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/ubeee.svg",
    apple: "/ubeee.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luthfiah.space",
    siteName: "Lu'lu' Luthfiah",
    title: "Lu'lu' Luthfiah — Software Engineer",
    description:
      "Portfolio of Lu'lu' Luthfiah, a Software Engineer, Full-Stack & Mobile Developer, and AI enthusiast based in Yogyakarta, Indonesia.",
    images: [
      {
        url: "/ubeee.svg",
        alt: "Lu'lu' Luthfiah Portfolio Icon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lu'lu' Luthfiah — Software Engineer",
    description:
      "Portfolio of Lu'lu' Luthfiah — Full-Stack, Mobile, and AI Developer.",
    images: ["/ubeee.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google:verif,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://luthfiah.space/#person",
      name: "Lu'lu' Luthfiah",
      url: "https://luthfiah.space",
      jobTitle: "Software Engineer",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Muhammadiyah Yogyakarta",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Yogyakarta",
        addressCountry: "ID",
      },
      sameAs: [
        "https://github.com/lulultfh",
        // tambahin link LinkedIn / Instagram / lainnya di sini kalau ada
      ],
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "TypeScript",
        "Express.js",
        "Flutter",
        "Artificial Intelligence",
        "Machine Learning",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://luthfiah.space/#website",
      url: "https://luthfiah.space",
      name: "Lu'lu' Luthfiah",
      description:
        "Personal portfolio of Lu'lu' Luthfiah, Software Engineer and AI Developer.",
      publisher: {
        "@id": "https://luthfiah.space/#person",
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfairDisplay.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <FloatingDock />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}