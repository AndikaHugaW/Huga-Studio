import type { Metadata, Viewport } from "next";
import { Orbitron, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import LanguageProvider from "@/components/providers/LanguageProvider";
import MotionProvider from "@/components/providers/MotionProvider";
import { SITE_URL } from "@/constants/site";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import localFont from "next/font/local";

// Fonts the hero needs on first paint (Orbitron, DM Sans, Nippo) are preloaded.
// Inter was removed: its variable was never applied, and the body uses Nippo.
const orbitron = Orbitron({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-orbitron',
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-dm-sans',
  preload: true,
});

const nippo = localFont({
  src: "../fonts/NIPPO/Nippo-Regular.woff2",
  variable: "--font-nippo",
  display: "swap",
});

// Used by the sections below the hero (welcome, pricing, experience), the mobile menu, the
// project modal and /projects, never by the hero itself, so it is not preloaded. The file is
// a subset of sf-regular.otf: Latin, Latin Extended-A, punctuation, currency and arrows. Text
// with other characters falls back to a system font, so re-subset if a new script is added.
const sfPro = localFont({
  src: "../fonts/SF-PRO-DISPLAY/sf-regular.woff2",
  variable: "--font-sf-pro",
  display: "swap",
  preload: false,
});

// The About statement only. Its own family, so existing `font-sf-pro` text keeps its weight.
// Same subset as sf-regular.woff2.
const sfProMedium = localFont({
  src: "../fonts/SF-PRO-DISPLAY/sf-medium.woff2",
  variable: "--font-sf-pro-medium",
  display: "swap",
  preload: false,
});

// Every description on the site. Not preloaded: the hero's own text only fades in after 1.2s, by
// which time the font has loaded. These are
// Fontshare's own files, in the three weights the site uses.
const satoshi = localFont({
  src: [
    { path: "../fonts/SATOSHI/Satoshi-Regular.woff2", weight: "400" },
    { path: "../fonts/SATOSHI/Satoshi-Medium.woff2", weight: "500" },
    { path: "../fonts/SATOSHI/Satoshi-Bold.woff2", weight: "700" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Andika Huga - Full Stack Developer Portfolio",
    template: "%s - Andika Huga",
  },
  description: "Full Stack Developer with expertise in Web Development and UI/UX Design. Creating modern, performant web applications.",
  keywords: ["Full Stack Developer", "Web Developer", "UI/UX", "React", "Next.js", "Portfolio"],
  authors: [{ name: "Andika Huga Widyatama" }],
  // "./" is the address of whichever page is shown
  alternates: { canonical: "./" },
  openGraph: { type: "website" },
};

// OPTIMASI: Viewport untuk mobile experience yang lebih smooth
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning style={{ backgroundColor: '#0a0a0a' }}>
      <body className={`${nippo.className} ${nippo.variable} ${sfPro.variable} ${sfProMedium.variable} ${satoshi.variable} ${orbitron.variable} ${dmSans.variable} antialiased`}>
        <LanguageProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              {children}
              {modal}
            </SmoothScrollProvider>
          </MotionProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
