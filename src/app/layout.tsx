import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScheduleCallButton } from "@/features/calendar";
import { SITE_METADATA, getSiteDescription } from "@/shared/constants/metadata";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { getPersonSchema } from "@/lib/schemas";

const geist = Geist_Mono({
  subsets: ["latin"],
});
const description = getSiteDescription();

export const metadata: Metadata = {
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.title}`,
  },
  description,
  metadataBase: new URL(SITE_METADATA.url),
  keywords: [
    "Ritik Kharya",
    "Portfolio",
    "Software Engineer",
    "Fullstack Developer",
    "Next.js Developer",
    "React Engineer",
    "TypeScript Expert",
    "Web Development",
    "Open Source Contributor",
    "Tech Blog",
  ],
  authors: [{ name: SITE_METADATA.author, url: SITE_METADATA.url }],
  creator: SITE_METADATA.author,
  publisher: SITE_METADATA.author,
  applicationName: SITE_METADATA.title,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SITE_METADATA.title,
    description,
    url: SITE_METADATA.url,
    siteName: SITE_METADATA.siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SITE_METADATA.ogImage,
        width: SITE_METADATA.ogImageWidth,
        height: SITE_METADATA.ogImageHeight,
        alt: SITE_METADATA.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description,
    creator: SITE_METADATA.twitterHandle,
    images: [SITE_METADATA.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
  alternates: {
    canonical: SITE_METADATA.url,
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = getPersonSchema();

  return (
    <html lang="en" suppressHydrationWarning className="custom-theme">
      <body className={geist.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider
          attribute="class"
        defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeToggle />
          {children}

          <ScheduleCallButton />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
