// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ADSENSE_CLIENT, SITE_URL } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FindMyTool - A Curated Directory of Online Tools",
    template: "%s | FindMyTool",
  },
  description:
    "Browse reviewed online tools for AI, design, coding, video, audio, SEO and productivity, with pros, cons and alternatives for each.",
  keywords: [
    "online tools directory",
    "best online tools",
    "AI tools",
    "productivity tools",
    "findmytool",
  ],
  authors: [{ name: "Suraj Kumar" }],
  verification: { google: "GGvF0UPj84iXp1cP1DJ_wHErlNISZjBJvqL34DwgOOY" },
  other: { "google-adsense-account": "ca-pub-6461565201811259" },
    openGraph: {
    title: "FindMyTool - A Curated Directory of Online Tools",
    description: "Compare online tools with pros, cons and alternatives.",
    url: SITE_URL,
    siteName: "FindMyTool",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "FindMyTool",
    description: "A curated directory of online tools.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-blue-700 focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <div id="content" tabIndex={-1} className="min-h-[60vh] outline-none">
          {children}
        </div>
        <Footer />
        {/* AdSense loads only after you add NEXT_PUBLIC_ADSENSE_CLIENT in Vercel (see docs/ADSENSE.md). */}
        {ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
