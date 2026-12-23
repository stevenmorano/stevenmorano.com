import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const canonicalUrl = "https://www.stevenmorano.com/";
const title = "Steven Morano | Marketing Operations, MarTech & Applied AI";
const description =
  "Marketing and technology professional with 10+ years of experience across marketing operations, CRM, automation, Meta paid media, ecommerce, business systems, and AI-assisted application development.";
const socialDescription =
  "10+ years across marketing operations, CRM, automation, growth strategy, ecommerce, and applied AI—backed by an engineering foundation.";

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title,
  description,
  applicationName: "Steven Morano",
  authors: [{ name: "Steven Morano", url: canonicalUrl }],
  creator: "Steven Morano",
  publisher: "Steven Morano",
  category: "portfolio",
  keywords: [
    "Steven Morano",
    "marketing operations leader",
    "marketing director",
    "marketing manager",
    "AI marketing",
    "marketing automation",
    "CRM strategy",
    "paid media",
    "Westchester New York",
    "Westchester marketing",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: canonicalUrl,
    title,
    description: socialDescription,
    siteName: "Steven Morano",
    firstName: "Steven",
    lastName: "Morano",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
    creator: "@SteveMorano",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#05070b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${geist.variable} ${jetBrainsMono.variable}`}
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
