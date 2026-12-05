import type { Metadata, Viewport } from "next";
import { Orbitron, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import LanguageProvider from "@/components/providers/LanguageProvider";
import MotionProvider from "@/components/providers/MotionProvider";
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

// Only the mobile menu and /projects use SF Pro, so it is not preloaded. Navbar fetches it
// once the page has loaded, so the mobile menu, and /projects reached from the home page,
// open with it already in place.
const sfPro = localFont({
  src: "../fonts/SF-PRO-DISPLAY/sf-regular.woff2",
  variable: "--font-sf-pro",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Andika Huga - Full Stack Developer Portfolio",
  description: "Full Stack Developer with expertise in Web Development and UI/UX Design. Creating modern, performant web applications.",
  keywords: ["Full Stack Developer", "Web Developer", "UI/UX", "React", "Next.js", "Portfolio"],
  authors: [{ name: "Andika Huga Widyatama" }],
  openGraph: {
    title: "Andika Huga - Full Stack Developer",
    description: "Full Stack Developer Portfolio",
    type: "website",
  },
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning style={{ backgroundColor: '#0a0a0a' }}>
      <head>
        {/* Preconnect untuk load gambar lebih cepat */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://randomuser.me" />
        <link rel="dns-prefetch" href="https://randomuser.me" />
      </head>
      <body className={`${nippo.className} ${nippo.variable} ${sfPro.variable} ${orbitron.variable} ${dmSans.variable} antialiased`}>
        <LanguageProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              {children}
            </SmoothScrollProvider>
          </MotionProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
