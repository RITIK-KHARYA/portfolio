import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Footer from "@/components/footer";
import { ScheduleCallButton } from "@/components/calButton";

const geist = Geist_Mono({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ritik Kharya",
  description: "Personal website of Ritik Kharya",
  metadataBase: new URL("https://ritikkharya.com"),
  openGraph: {
    title: "Ritik Kharya",
    description: "Personal website of Ritik Kharya",
    url: "https://ritikkharya.com",
    siteName: "Ritik Kharya",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritik Kharya",
    description: "Personal website of Ritik Kharya",
    creator: "@kharyaritik",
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
