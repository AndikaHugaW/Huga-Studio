import type { Metadata, Viewport } from "next";
import { Inter, Orbitron, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import localFont from "next/font/local";

// OPTIMASI: Font dengan display swap dan preload
const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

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
  src: "../fonts/NIPPO/Nippo-Regular.otf",
  variable: "--font-nippo",
  display: "swap",
});

// Navbar labels: Nippo with real medium and bold faces for the hover and active states
const nippoNav = localFont({
  src: [
    { path: "../fonts/NIPPO/Nippo-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/NIPPO/Nippo-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-nippo-nav",
  display: "swap",
});

const sfPro = localFont({
  src: "../fonts/SF-PRO-DISPLAY/sf-regular.otf",
  variable: "--font-sf-pro",
  display: "swap",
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
    <html lang="id" className="dark" suppressHydrationWarning style={{ backgroundColor: '#0a0a0a' }}>
      <head>
        {/* Preconnect untuk load gambar lebih cepat */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://randomuser.me" />
        <link rel="dns-prefetch" href="https://randomuser.me" />
      </head>
      <body className={`${nippo.className} ${nippo.variable} ${nippoNav.variable} ${sfPro.variable} ${orbitron.variable} ${dmSans.variable} antialiased`}>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
