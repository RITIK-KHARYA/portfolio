import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { ScheduleCallButton } from "@/features/calendar";
import { SITE_METADATA } from "@/shared/constants/metadata";

const geist = Geist_Mono({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  metadataBase: new URL(SITE_METADATA.url),
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.url,
    siteName: SITE_METADATA.title,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    creator: SITE_METADATA.twitterHandle,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} min-h-screen bg-no-repeat bg-cover bg-center`}
        suppressHydrationWarning
        style={{
          backgroundImage: 'url("/back4.png")',
          backgroundAttachment: "fixed",
        }}
      >
        {children}
        <Footer />
        <ScheduleCallButton />
      </body>
    </html>
  );
}
