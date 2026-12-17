// src/app/layout.tsx
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://findmytool-eight.vercel.app"),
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
    openGraph: {
    title: "FindMyTool - A Curated Directory of Online Tools",
    description: "Compare online tools with pros, cons and alternatives.",
    url: "https://findmytool-eight.vercel.app",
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
  alternates: { canonical: "https://findmytool-eight.vercel.app" },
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
      <meta name="google-site-verification" content="GGvF0UPj84iXp1cP1DJ_wHErlNISZjBJvqL34DwgOOY" />
      <meta name="google-adsense-account" content="ca-pub-6461565201811259" />
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
