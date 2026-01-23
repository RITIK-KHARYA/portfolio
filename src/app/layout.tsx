import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { ScheduleCallButton } from "@/features/calendar";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { getPersonSchema } from "@/lib/schemas";

const geist = Geist_Mono({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.title}`,
  },
  description: SITE_METADATA.description,
  metadataBase: new URL(SITE_METADATA.url),
  keywords: [
    "Ritik Kharya",
    "Portfolio",
    "Software Engineer",
    "Fullstack Developer",
    "Projects",
    "Blog",
    "Next.js",
    "React",
    "Tech",
    "Open Source",
  ],
  authors: [{ name: "Ritik Kharya", url: SITE_METADATA.url }],
  creator: "Ritik Kharya",
  publisher: "Ritik Kharya",
  applicationName: SITE_METADATA.title,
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
    description: SITE_METADATA.description,
    url: SITE_METADATA.url,
    siteName: SITE_METADATA.title,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_METADATA.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: SITE_METADATA.title,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    creator: SITE_METADATA.twitterHandle,
    images: [`${SITE_METADATA.url}/og-image.png`],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  category: "technology",
  alternates: {
    canonical: SITE_METADATA.url,
  },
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
      </body>
    </html>
  );
}
