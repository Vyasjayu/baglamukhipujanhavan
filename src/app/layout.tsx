
import type { Metadata } from "next";

import {
  Playfair_Display,
  Inter,
  Noto_Sans_Devanagari,
} from "next/font/google";

import { LanguageProvider } from "@/context/LanguageContext";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pitambara Dham | Maa Baglamukhi",
    template: "%s | Pitambara Dham",
  },
  description:
    "Explore Maa Baglamukhi, sacred Vedic pooja, havan and spiritual traditions.",
  applicationName: "Pitambara Dham",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} ${devanagari.variable}`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
