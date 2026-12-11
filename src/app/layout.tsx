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

export const metadata: Metadata = {
  title: "Lu'lu' Luthfiah — Software Engineer",
  description: "IT Portfolio of Lu'lu' Luthfiah",
  icons: {
    icon: [
      {
        url: "/ubeee.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/ubeee.svg",
    apple: "/ubeee.svg",
  },
  openGraph: {
    title: "Lu'lu' Luthfiah — Software Engineer",
    description: "IT Portfolio of Lu'lu' Luthfiah",
    images: [
      {
        url: "/ubeee.svg",
        alt: "Lu'lu' Luthfiah Portfolio Icon",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfairDisplay.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <FloatingDock />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}