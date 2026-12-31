"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import HeroImage from "./HeroImage";
import { blueGrid, LIT_SQUARE } from "@/components/ui/blueGrid";
import { showAllSections } from "@/components/providers/DeferredSections";
import { usePress, useRefraction, type GlassShape } from "@zakisheriff/liquid-glass";
import "@zakisheriff/liquid-glass/styles.css";
import { clearGlass, clearGlassOnPhoto, clearGlassShape } from "@/lib/clear-glass";

const services = [
  { num: "01", label: "Branding" },
  { num: "02", label: "UI UX" },
  { num: "03", label: "Website Dev" },
  { num: "04", label: "Mobile App" },
];

const stats = [
  { num: "3+", label: "Years Experience" },
  { num: "20+", label: "Brand Recognition" },
  { num: "20+", label: "Happy Clients" },
  { num: "30+", label: "Project Completed" },
];

// Get Started is taller than the pills, so its rim is wider
const ctaShape: GlassShape = { kind: "surface", bezel: 22, thickness: 30 };

function ServicePill({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useRefraction(ref, clearGlassShape);
  return (
    <div
      ref={ref}
      className="lg-glass flex items-center gap-1.5 rounded-full px-4 py-2 sm:px-5 sm:py-2.5"
      style={clearGlassOnPhoto}
    >
      {children}
    </div>
  );
}

// The light part sits behind the photo, --glow wide, and stops short of the stats. The corners stay deep blue, where the small white text needs the contrast
const SURFACE = blueGrid(
  "radial-gradient(var(--glow) 46% at 51% 100%, #c5defc, rgba(136,186,251,0.75) 45%, transparent)",
  "linear-gradient(#4654f3, #4760f6 94%, #6fa1f9)",
);

const SQUARES = [
  "top-[120px] left-[round(down,74%,20px)] lg:top-[180px] lg:left-[round(down,12%,20px)]",
  "max-lg:hidden top-[260px] left-[round(down,86%,20px)]",
  "max-[1600px]:hidden top-[640px] left-[round(down,68%,20px)]",
];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const ctaDesktopRef = useRef<HTMLButtonElement>(null);
  const ctaMobileRef = useRef<HTMLButtonElement>(null);
  useRefraction(ctaDesktopRef, ctaShape);
  useRefraction(ctaMobileRef, ctaShape);
  usePress(ctaDesktopRef);
  usePress(ctaMobileRef);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      showAllSections();
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full h-[100dvh] lg:h-screen lg:min-h-[900px] overflow-hidden [--glow:75%] lg:[--glow:calc(51vw-420px)]"
      style={SURFACE}
    >
      {SQUARES.map((place) => (
        <span key={place} aria-hidden="true" className={`${LIT_SQUARE} ${place}`} />
      ))}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes textShine {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .shiny-text {
          background: linear-gradient(
            120deg,
            #ffffff 30%,
            #b4c2ff 40%,
            #ffffff 50%,
            #b4c2ff 60%,
            #ffffff 70%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 4s linear infinite;
          transition: all 0.3s ease;
        }
        
        .hover-fill-huga {
          transition: all 0.3s ease;
        }
        .hover-fill-huga:hover {
          -webkit-text-fill-color: #ffffff !important;
          -webkit-text-stroke-color: #ffffff !important;
        }

        .hover-fill-stack {
          transition: all 0.3s ease;
        }
        .hover-fill-stack:hover {
          background: #ffffff !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: #ffffff !important;
          -webkit-text-stroke-color: #ffffff !important;
        }
      `}} />

      {/* Content Container */}
      <m.div
        style={{ opacity }}
        className="relative z-10 w-full h-full flex flex-col"
      >
        {/* ========== TOP SECTION: Typography (behind photo on mobile) ========== */}
        <h1 className="absolute inset-0 w-full flex flex-col items-center justify-start pt-[25vh] sm:pt-[25vh] lg:pt-[18vh] px-4 z-[5] lg:z-10 pointer-events-none">
          {/* Line 1: HI I'M HUGA */}
          <m.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="block text-center pointer-events-auto"
          >
            <span
              className="block text-[clamp(2.5rem,11vw,100px)] lg:text-[clamp(40px,6vw,100px)] font-black uppercase leading-[0.9] tracking-[-0.02em] text-transparent select-none font-display hover-fill-huga cursor-pointer"
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.85)",
              }}
            >
              HI I&apos;M HUGA
            </span>
          </m.span>{" "}

          {/* Line 2: FULL STACK DEV */}
          <m.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-row mt-2 sm:mt-8 lg:mt-12 gap-x-1 sm:gap-x-2 lg:gap-x-3 relative items-center pointer-events-auto"
          >
            <span className="text-[clamp(2rem,10vw,115px)] sm:text-[clamp(20px,7vw,115px)] font-black uppercase leading-[0.85] lg:leading-[0.9] tracking-[-0.02em] font-display shiny-text select-none">
              FULL
            </span>{" "}
            <span
              className="text-[clamp(2rem,10vw,115px)] sm:text-[clamp(20px,7vw,115px)] font-black uppercase leading-[0.85] lg:leading-[0.9] tracking-[-0.02em] font-display hover-fill-stack cursor-pointer select-none"
              style={{
                background: "linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.05) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.85)",
              }}
            >
              STACK
            </span>{" "}
            <span className="text-[clamp(2rem,10vw,115px)] sm:text-[clamp(20px,7vw,115px)] font-black uppercase leading-[0.85] lg:leading-[0.9] tracking-[-0.02em] font-display shiny-text select-none">
              DEV
            </span>
          </m.span>
        </h1>

        {/* ========== MIDDLE: MODEL IMAGE ========== */}
        <div className="absolute inset-0 pointer-events-none flex items-end justify-center lg:block z-20 overflow-hidden">
          <HeroImage alt={t.hero.photoAlt} />
        </div>

        {/* ========== LEFT SIDE: Description (Desktop only) ========== */}
        <m.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute left-6 lg:left-16 z-10 hidden lg:block"
          style={{ top: '52%' }}
        >
          <p
            className="text-white leading-[1.8] font-satoshi font-medium whitespace-nowrap tracking-[0.01em]"
            style={{ fontSize: '22px' }}
          >
            {t.hero.descLines[0]}
            <br />
            {t.hero.descLines[1]}
            <br />
            {t.hero.descLines[2]}
          </p>
        </m.div>

        {/* ========== RIGHT SIDE: Services List (Desktop only) ========== */}
        <m.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="absolute right-6 lg:right-16 z-10 hidden lg:flex flex-col items-end gap-2.5 max-[1400px]:[text-shadow:0_0_10px_#3a46d8,0_0_3px_#3a46d8]"
          style={{ top: '48%' }}
        >
          {services.map((service, idx) => (
            <m.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.4 + idx * 0.1 }}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <span className="text-white font-medium tracking-[0.08em] font-body group-hover:text-white/80 transition-colors" style={{ fontSize: '22px' }}>
                ({service.num})
              </span>
              <span className="text-white font-medium tracking-[0.06em] font-body group-hover:text-white/80 transition-colors" style={{ fontSize: '22px' }}>
                {t.hero.services[idx]}
              </span>
            </m.div>
          ))}
        </m.div>

        {/* ========== BOTTOM SECTION ========== */}
        <div className="relative z-30 w-full px-4 sm:px-6 lg:px-16 pb-6 sm:pb-8 lg:pb-12 mt-auto">

          {/* Mobile Services Pills - visible on mobile/tablet: two rows of two until all four fit on one */}
          <div className="flex lg:hidden flex-wrap justify-center gap-2 sm:gap-3 mx-auto max-w-[300px] min-[540px]:max-w-none mb-6 sm:mb-8 pb-3">
            {services.map((service, idx) => (
              <m.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1.1 + idx * 0.08 }}
                className="whitespace-nowrap"
              >
                <ServicePill>
                  <span className="text-white text-xs font-body">
                    {service.num}
                  </span>
                  <span className="text-white text-sm font-medium font-body">
                    {t.hero.services[idx]}
                  </span>
                </ServicePill>
              </m.div>
            ))}
          </div>

          {/* Desktop: Stats + CTA | Mobile: CTA only */}
          <div className="flex items-end justify-center lg:justify-between gap-4 w-full">
            {/* Stats - visible on md+ */}
            <m.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="hidden lg:grid grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-6 lg:gap-y-8"
            >
              {stats.map((stat, idx) => (
                <m.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 + idx * 0.1 }}
                  className="flex flex-col p-4"
                >
                  <span
                    className="text-5xl lg:text-[68px] font-medium text-white font-display leading-none select-none"
                  >
                    <CountUp startOnMount={true} delay={1400 + idx * 100}>{stat.num}</CountUp>
                  </span>
                  <span className="text-white text-sm lg:text-[14px] tracking-[0.06em] font-body font-medium mt-2">
                    {t.hero.stats[idx]}
                  </span>
                </m.div>
              ))}
            </m.div>

            {/* CTA: Tagline + Get Started - Desktop */}
            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="hidden lg:flex flex-col items-end gap-6"
            >
              {/* On small desktops the photo reaches this column: keep it narrow, and shade the text */}
              <div className="w-[388px] text-start max-[1400px]:w-[320px] max-[1400px]:[text-shadow:0_0_10px_#3a46d8,0_0_3px_#3a46d8]">
                <p className="text-white text-xl min-[1401px]:text-2xl font-medium font-satoshi leading-[1.4]">
                  {t.hero.taglineLine1}
                </p>
                <p className="text-white text-xl min-[1401px]:text-2xl font-medium font-satoshi leading-[1.4] whitespace-nowrap">
                  {t.hero.taglineLine2}
                </p>
              </div>

              {/* Get Started button + arrow */}
              <button
                ref={ctaDesktopRef}
                data-theme="light"
                onClick={handleScrollToContact}
                className="lg-glass group rounded-full flex items-center justify-between pl-10 pr-2 text-white text-xl lg:text-2xl font-medium tracking-[0.04em] font-body hover:![--lg-glass-fill:rgb(255_255_255/0.3)] cursor-pointer text-left w-[388px] max-[1400px]:w-[320px]"
                style={{ height: '85px', ...clearGlass }}
              >
                {t.hero.getStarted}
                <span
                  aria-hidden="true"
                  className="rounded-full bg-white text-[#4654f3] flex items-center justify-center"
                  style={{ width: '70px', height: '70px' }}
                >
                  <svg width="22" height="22" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </m.div>

            {/* Mobile/Tablet: Get Started Button */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="lg:hidden w-full flex justify-center"
            >
              <button
                ref={ctaMobileRef}
                data-theme="light"
                onClick={handleScrollToContact}
                className="lg-glass group w-full max-w-[280px] sm:max-w-[320px] h-[60px] sm:h-[64px] rounded-full flex items-center justify-between pl-6 sm:pl-8 pr-[7px] text-white text-base sm:text-lg font-medium tracking-[0.04em] font-body hover:![--lg-glass-fill:rgb(128_128_128/0.52)] cursor-pointer text-left"
                style={clearGlassOnPhoto}
              >
                {t.hero.getStarted}
                <span
                  aria-hidden="true"
                  className="rounded-full bg-white text-[#4654f3] flex items-center justify-center"
                  style={{ width: '46px', height: '46px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </m.div>
          </div>
        </div>
      </m.div>
    </section>
  );
}
