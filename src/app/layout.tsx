import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono, Geist } from "next/font/google";
import { ScheduleCallButton } from "@/features/calendar";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const geist = Geist_Mono({
  subsets: ["latin"],
});

const geistSans = Geist({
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
    <html lang="en" suppressHydrationWarning className="custom-theme">
      <body className={geist.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="custom"
          value={{
            light: "light",
            dark: "dark",
          }}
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
