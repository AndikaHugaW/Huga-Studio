"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { m, AnimatePresence, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { GlassButton, useRefraction, type GlassShape } from "@zakisheriff/liquid-glass";
import "@zakisheriff/liquid-glass/styles.css";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import MagneticButton from "@/components/ui/MagneticButton";
import LanguageToggle from "@/components/ui/LanguageToggle";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { showAllSections } from "@/components/providers/DeferredSections";
import { prefetchHelix } from "@/components/projects/prefetchHelix";
import { clearGlass, clearGlassShape } from "@/lib/clear-glass";

const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/huga_studio/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/andika-huga-widyatama-737413246" },
  { name: "GitHub", href: "https://github.com/andikahuga" },
];

const menuEase = [0.16, 1, 0.3, 1] as const;

// Liquid glass: the scrolled capsule, the active pill, and the lens that slides between hovered items
const capsuleShape: GlassShape = { kind: "surface", bezel: 18, thickness: 24 };
const lensShape: GlassShape = { kind: "lens", zoom: 1.06, stretch: 1, dispersion: 0.6 };
const lensSpring = { stiffness: 420, damping: 30 };
const LENS_OVERHANG = 4;

// No blur, so labels stay sharp where the browser can't refract (Safari, Firefox)
const lensVars = {
  "--lg-glass-fill": "var(--lg-selection-lens-fill)",
  "--lg-glass-blur": "0px",
  "--lg-glass-shadow": "var(--lg-lens-shadow)",
  "--lg-edge": "var(--lg-selection-lens-edge)",
} as React.CSSProperties;

// Active pill: solid blue glass, with a white label. On the blue hero it is clear glass instead (clearGlass)
const bluePillVars = {
  "--lg-glass-fill": "#0066ff",
  "--lg-glass-shadow": "0 4px 20px rgba(0, 102, 255, 0.35)",
  "--lg-edge": "rgb(255 255 255 / 0.2)",
} as React.CSSProperties;

// "absolute" is inline because .lg-glass sets its own position
const capsuleStyle = {
  position: "absolute",
  "--lg-glass-fill": "rgb(255 255 255 / 0.55)",
} as React.CSSProperties;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  // The page this navbar belongs to: a project popup changes the address, not the page under it
  const [pathname] = useState(usePathname());
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();
  // Section the user just clicked: holds the active pill there while the page travels to it
  const clickTargetRef = useRef<string | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const desktopGlassRef = useRef<HTMLDivElement>(null);
  const mobileGlassRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<HTMLDivElement>(null);
  useRefraction(desktopGlassRef, capsuleShape, isScrolled);
  useRefraction(mobileGlassRef, capsuleShape, isScrolled);
  useRefraction(lensRef, lensShape);
  useRefraction(pillRef, clearGlassShape);

  const pillX = useSpring(0, lensSpring);
  const pillWidth = useSpring(80, lensSpring);
  const isPillPlacedRef = useRef(false);

  const [isLensVisible, setIsLensVisible] = useState(false);
  const lensX = useSpring(0, lensSpring);
  const lensWidth = useSpring(80, lensSpring);
  const lensVelocity = useVelocity(lensX);
  const lensScaleX = useTransform(lensVelocity, [-1600, 0, 1600], [1.16, 1, 1.16]);
  const lensScaleY = useTransform(lensVelocity, [-1600, 0, 1600], [0.9, 1, 0.9]);

  const showLens = (target: EventTarget) => {
    const button = (target as HTMLElement).closest("button");
    if (!button) return;
    const x = button.offsetLeft - LENS_OVERHANG;
    const width = button.offsetWidth + LENS_OVERHANG * 2;
    if (isLensVisible && !reduceMotion) {
      lensX.set(x);
      lensWidth.set(width);
    } else {
      // First item: appear in place instead of flying in from the last one
      lensX.jump(x);
      lensWidth.jump(width);
    }
    setIsLensVisible(true);
  };

  // Detect if we're on a subpage (not landing page)
  const isSubPage = pathname !== "/";
  // Over the blue hero, before the glass capsule appears: everything turns white
  const onHero = !isSubPage && !isScrolled;
  useRefraction(menuButtonRef, clearGlassShape, onHero);
  const activeIndex = navItems.findIndex((item) => item.href.substring(1) === activeSection);

  // The active pill slides under the active item, and follows it while the items resize
  useLayoutEffect(() => {
    const container = navItemsRef.current;
    if (!container) return;
    const place = () => {
      const button = container.querySelectorAll("button")[activeIndex];
      if (!button || !button.offsetWidth) return;
      if (isPillPlacedRef.current && !reduceMotion) {
        pillX.set(button.offsetLeft);
        pillWidth.set(button.offsetWidth);
      } else {
        pillX.jump(button.offsetLeft);
        pillWidth.jump(button.offsetWidth);
        isPillPlacedRef.current = true;
      }
    };
    // Observing reports once before the next paint, so nothing has to force a layout here
    const observer = new ResizeObserver(place);
    observer.observe(container);
    container.querySelectorAll("button").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [activeIndex, isScrolled, reduceMotion, pillX, pillWidth]);

  // SF Pro is not preloaded (see layout.tsx). Fetch it once the page has loaded and the
  // browser is idle, so the mobile menu and /projects open with it already in place.
  useEffect(() => {
    if (!document.fonts) return;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const fetchFont = () => {
      const family = getComputedStyle(document.body).getPropertyValue("--font-sf-pro").trim();
      if (family) document.fonts.load(`1em ${family}`).catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(fetchFont, { timeout: 3000 });
      else timerId = setTimeout(fetchFont, 1000);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    // Once the page stops moving, drop the hold and show where it actually landed
    const releaseWhenSettled = () => {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = setTimeout(() => {
        clickTargetRef.current = null;
        handleScroll();
      }, 250);
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Track active section only on home page
      if (pathname === "/") {
        const sections = navItems.map(item => item.href.substring(1));
        let current = "";
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Check if element is in the upper part of the viewport
            if (rect.top <= 150 && rect.bottom >= 150) {
              current = section;
              break;
            }
          }
        }
        if (clickTargetRef.current) {
          if (current !== clickTargetRef.current) {
            releaseWhenSettled();
            return;
          }
          clickTargetRef.current = null;
          clearTimeout(holdTimerRef.current);
        }
        if (current) setActiveSection(current);
      }
    };

    // The user took over scrolling: stop holding the clicked item
    const releaseClickTarget = () => {
      clickTargetRef.current = null;
    };

    // Set active section based on current route for subpages
    if (pathname.startsWith("/projects")) {
      setActiveSection("projects");
    }

    // At most one measurement per frame
    let frame: number | undefined;
    const onScroll = () => {
      frame ??= requestAnimationFrame(() => {
        frame = undefined;
        handleScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", releaseClickTarget, { passive: true });
    window.addEventListener("touchmove", releaseClickTarget, { passive: true });
    window.addEventListener("keydown", releaseClickTarget);
    // Initial check
    handleScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("wheel", releaseClickTarget);
      window.removeEventListener("touchmove", releaseClickTarget);
      window.removeEventListener("keydown", releaseClickTarget);
      clearTimeout(holdTimerRef.current);
    };
  }, [pathname]);

  // While the full-screen mobile menu is open: lock page scroll, keep focus
  // inside, and close on Escape or when the viewport grows to desktop size
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>("button, a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktop);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktop);
      menuButton?.focus({ preventScroll: true });
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    if (href === "#projects") prefetchHelix();
    setIsMobileMenuOpen(false);
    // Release the menu scroll lock before starting the smooth scroll
    document.body.style.overflow = "";

    if (pathname === "/") {
      const element = document.querySelector(href);
      if (element) {
        const section = href.substring(1);
        clickTargetRef.current = section;
        setActiveSection(section);
        showAllSections();
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <div className="z-50 w-full" data-theme="light">
      
      {/* 1. DESKTOP VERSION OF NAVBAR */}
      <div className={`fixed left-0 right-0 z-50 transition-all duration-500 hidden md:block ${
        isScrolled ? 'top-0 md:top-4 px-0 md:px-6' : 'top-0 px-0'
      }`}>
        <m.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
          className={`relative mx-auto w-full transition-all duration-500 ${
            isScrolled
              ? "max-w-[1300px] rounded-full px-[36px]"
              : "max-w-none bg-transparent px-10 lg:px-16"
          }`}
        >
          {/* Liquid glass capsule. A sibling of the content, not its parent, so the
              hover lens can still refract the page behind it */}
          <div
            ref={desktopGlassRef}
            aria-hidden="true"
            className={`lg-glass pointer-events-none inset-0 rounded-full ${isScrolled ? "" : "invisible"}`}
            style={capsuleStyle}
          />
          <div className={`relative flex items-center justify-between transition-all duration-500 ${
            isScrolled ? 'h-[60px]' : 'h-20'
          }`}>
            {/* Logo */}
            <m.div
              whileHover={{ scale: 1.05 }}
              className="z-10 -ml-2 cursor-pointer"
              onClick={() => handleNavClick("#home")}
            >
              <Image
                src="/images/logo/Logo2.png"
                alt="Huga Logo"
                width={300}
                height={100}
                className={`w-auto object-contain transition-all duration-500 ${
                  isScrolled ? 'h-6 md:h-7' : 'h-10 md:h-12'
                } ${onHero ? 'brightness-0 invert' : ''}`}
                loading="eager"
              />
            </m.div>

            {/* Desktop Navigation - Centered */}
            <div
              ref={navItemsRef}
              className={`flex items-center absolute left-1/2 transform -translate-x-1/2 gap-0.5 lg:gap-2`}
              onPointerOver={(event) => {
                if (event.pointerType === "mouse") showLens(event.target);
              }}
              onPointerLeave={() => setIsLensVisible(false)}
              onFocus={(event) => {
                if (event.target.matches(":focus-visible")) showLens(event.target);
              }}
              onBlur={() => setIsLensVisible(false)}
            >
              {/* Active pill: liquid glass, behind the labels */}
              <m.div
                ref={pillRef}
                aria-hidden="true"
                className="lg-glass pointer-events-none left-0 inset-y-0 rounded-full"
                initial={false}
                animate={{ opacity: activeIndex >= 0 ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                style={{
                  position: "absolute",
                  x: pillX,
                  width: pillWidth,
                  ...(onHero ? clearGlass : bluePillVars),
                }}
              />
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <MagneticButton
                    key={index}
                    onClick={() => handleNavClick(item.href)}
                    onIntent={item.key === "projects" ? prefetchHelix : undefined}
                    className={`relative rounded-full font-nippo font-normal transition-all duration-300 ${
                      isScrolled
                        ? "py-2 px-3 lg:px-5 text-[13px] lg:text-[15px]"
                        : "py-2.5 px-3 lg:px-6 text-[13px] lg:text-base"
                    }`}
                    magneticStrength={0.2}
                  >
                    {/* Regular weight throughout; hovered and active labels are only larger.
                        Scale, not font size, so neighbouring items don't shift */}
                    <span
                      className={`relative z-10 inline-block transition-[color,transform] duration-300 ${
                        isActive
                          ? "scale-[1.06] lg:scale-110"
                          : "group-hover:scale-[1.06] lg:group-hover:scale-110 group-focus-visible:scale-[1.06] lg:group-focus-visible:scale-110"
                      } ${
                      isActive || onHero
                        ? "text-white"
                        : isScrolled
                          ? "text-black/80 group-hover:text-black group-active:text-white"
                          : "text-black/50 group-hover:text-black group-active:text-white"
                    }`}
                    >
                      {t.nav[item.key]}
                    </span>
                    {/* Pressed: blue right away, before the active pill arrives */}
                    {!isActive && (
                      <div className="absolute inset-0 rounded-full z-0 opacity-0 group-active:opacity-100 transition-opacity duration-150 bg-[#0066ff]" />
                    )}
                  </MagneticButton>
                );
              })}
              {/* Liquid glass hover lens: lies over the labels and bends them */}
              <m.div
                ref={lensRef}
                aria-hidden="true"
                className="lg-glass pointer-events-none left-0 -inset-y-1 z-20 rounded-full"
                initial={false}
                animate={{ opacity: isLensVisible ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                style={{
                  position: "absolute",
                  x: lensX,
                  width: lensWidth,
                  scaleX: reduceMotion ? 1 : lensScaleX,
                  scaleY: reduceMotion ? 1 : lensScaleY,
                  ...lensVars,
                }}
              />
            </div>

            {/* Language switch + Contact Me: blue liquid glass button with a white label */}
            <div className="z-10 flex items-center gap-3">
              <LanguageToggle tone={onHero ? "onHero" : "onLight"} size={isScrolled ? "sm" : "md"} />
              {/* Below 1280px there is only room for the Contact link */}
              <div className="max-xl:hidden">
                <GlassButton
                  onClick={() => handleNavClick("#contact")}
                  size={isScrolled ? "md" : "lg"}
                  variant={onHero ? "glass" : "filled"}
                  tint="#0066ff"
                  style={{
                    fontFamily: "var(--font-nippo)",
                    fontWeight: 400,
                    fontSize: isScrolled ? 14 : 16,
                    color: "#fff",
                    ...(onHero && clearGlass),
                  } as React.CSSProperties}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {t.nav.contactMe}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={isScrolled ? 14 : 16}
                      strokeWidth={2}
                      color="currentColor"
                    />
                  </span>
                </GlassButton>
              </div>
            </div>
          </div>
        </m.nav>
      </div>

      {/* 2. MOBILE VERSION OF NAVBAR */}
      <div className={`md:hidden z-50 transition-all duration-500 ${
        isScrolled 
          ? "fixed top-4 left-4 right-4" 
          : "fixed top-0 left-0 right-0 w-full"
      }`}>
        <m.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative transition-all duration-500 ${
            isScrolled 
              ? "px-4 py-2.5 rounded-[24px]" 
              : "px-4 bg-transparent border-none shadow-none"
          }`}
        >
          {/* Liquid glass capsule */}
          <div
            ref={mobileGlassRef}
            aria-hidden="true"
            className={`lg-glass pointer-events-none inset-0 rounded-[24px] ${isScrolled ? "" : "invisible"}`}
            style={capsuleStyle}
          />

          <div className={`relative flex items-center justify-between transition-all duration-500 ${
            isScrolled ? 'h-[46px]' : 'h-[72px]'
          }`}>
            {/* Logo */}
            <m.div
              whileHover={{ scale: 1.03 }}
              className="z-10 cursor-pointer shrink-0"
              onClick={() => handleNavClick("#home")}
            >
              <Image
                src="/images/logo/Logo2.png"
                alt="Huga Logo"
                width={300}
                height={100}
                className={`w-auto object-contain transition-all duration-500 ${
                  isScrolled ? 'h-7' : 'h-9'
                } ${onHero ? 'brightness-0 invert' : ''}`}
                loading="eager"
              />
            </m.div>

            <div className="flex items-center gap-2">
            <LanguageToggle tone={onHero ? "onHero" : "onLight"} size="sm" />

            {/* Custom Premium 3-Line Menu Icon */}
            <button
              ref={menuButtonRef}
              onClick={() => setIsMobileMenuOpen(true)}
              className={`w-10 h-10 rounded-full flex items-center justify-center relative focus:outline-none transition-all duration-300 active:scale-95
                ${isScrolled
                  ? "border bg-[#0066ff] border-[#0066ff] hover:bg-[#0055dd]"
                  : onHero
                    ? "lg-glass"
                    : "border bg-black/5 border-black/10 hover:bg-black/10"
                }`}
              style={onHero ? clearGlass : undefined}
              aria-label={t.nav.openMenu}
              aria-haspopup="dialog"
              aria-expanded={isMobileMenuOpen}
            >
              <div className="flex flex-col gap-[3.5px] items-end justify-center">
                <span className={`w-[18px] h-[1.5px] rounded-full transition-all duration-300 ${isScrolled || onHero ? 'bg-white' : 'bg-black'}`} />
                <span className={`w-[12px] h-[1.5px] rounded-full transition-all duration-300 ${isScrolled || onHero ? 'bg-white' : 'bg-black'}`} />
                <span className={`w-[16px] h-[1.5px] rounded-full transition-all duration-300 ${isScrolled || onHero ? 'bg-white' : 'bg-black'}`} />
              </div>
            </button>
            </div>
          </div>
        </m.nav>
      </div>

      {/* 3. MOBILE FULL-SCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            data-lenis-prevent
            initial={reduceMotion ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : {
                    clipPath: "inset(0% 0% 100% 0%)",
                    // Slow start so the pressed row's fill is seen on touch before the panel leaves
                    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
                  }
            }
            transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: menuEase }}
            className="fixed inset-0 z-[60] md:hidden flex flex-col overflow-y-auto overscroll-contain bg-[#0066ff] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] font-sf-pro text-white selection:bg-white selection:text-[#0066ff]"
          >
            {/* Header: same height as the closed navbar. Negative margin offsets the logo file's transparent padding */}
            <div className="flex h-[72px] shrink-0 items-center justify-between">
              <button
                onClick={() => handleNavClick("#home")}
                className="-ml-[7px] outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label={t.nav.backHome}
              >
                <Image
                  src="/images/logo/Logo.png"
                  alt="Huga Logo"
                  width={300}
                  height={100}
                  className="h-9 w-auto object-contain"
                  loading="eager"
                />
              </button>

              <button
                ref={closeButtonRef}
                onClick={() => setIsMobileMenuOpen(false)}
                className="group flex h-11 w-11 items-center justify-center bg-white text-[#0066ff] outline-none transition-transform duration-200 active:scale-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0066ff]"
                aria-label={t.nav.closeMenu}
              >
                <X
                  size={20}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Navigation rows */}
            <nav aria-label="Mobile" className="mt-[clamp(0.5rem,5svh,4rem)] shrink-0">
              <ul className="list-none">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href.substring(1);
                  const delay = 0.12 + index * 0.05;
                  return (
                    <li key={item.href} className="relative -mx-4 overflow-hidden [&:not(:first-child)]:-mt-px">
                      <m.button
                        initial={reduceMotion ? false : { y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6, ease: menuEase, delay }}
                        onClick={() => handleNavClick(item.href)}
                        onPointerEnter={item.key === "projects" ? prefetchHelix : undefined}
                        onFocus={item.key === "projects" ? prefetchHelix : undefined}
                        aria-current={isActive ? "location" : undefined}
                        className="group relative flex h-[clamp(52px,8.6svh,76px)] w-full items-center justify-between px-4 text-left outline-none"
                      >
                        {/* Hover / press fill: wipes up from the rule */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 group-active:scale-y-100"
                        />
                        <span className="relative text-[17px] uppercase leading-none tracking-[0.04em] transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2 group-active:translate-x-2 group-hover:text-[#0066ff] group-focus-visible:text-[#0066ff] group-active:text-[#0066ff]">
                          {t.nav[item.key]}
                        </span>
                        {isActive ? (
                          /* Solid square marks the section you're in */
                          <span className="relative h-2.5 w-2.5 bg-white transition-colors duration-300 group-hover:bg-[#0066ff] group-focus-visible:bg-[#0066ff] group-active:bg-[#0066ff]" aria-hidden="true" />
                        ) : (
                          /* Two arrows: one leaves right as the other enters from the left */
                          <span
                            aria-hidden="true"
                            className="relative -mr-0.5 h-[18px] w-[18px] overflow-hidden transition-colors duration-300 group-hover:text-[#0066ff] group-focus-visible:text-[#0066ff] group-active:text-[#0066ff]"
                          >
                            <span className="absolute right-0 top-0 flex w-[36px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1/2 group-focus-visible:translate-x-1/2 group-active:translate-x-1/2">
                              <ArrowRight size={18} strokeWidth={2.25} className="shrink-0" />
                              <ArrowRight size={18} strokeWidth={2.25} className="shrink-0" />
                            </span>
                          </span>
                        )}
                      </m.button>
                      <m.span
                        aria-hidden="true"
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, ease: menuEase, delay }}
                        className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left bg-white"
                      />
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Closing statement + call to action */}
            <m.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
              className="flex grow flex-col"
            >
              <p className="mt-[clamp(1.75rem,6svh,4rem)] text-[clamp(1.5rem,7vw,2.25rem)] leading-[1.15] tracking-[-0.01em]">
                {t.nav.ideaLine1}
                <br />
                {t.nav.ideaLine2}
              </p>

              <button
                onClick={() => handleNavClick("#contact")}
                className="group relative mt-[clamp(1.25rem,3.5svh,2.25rem)] flex h-12 w-[58%] min-w-[200px] max-w-[280px] shrink-0 items-center justify-between overflow-hidden border border-white px-4 text-left outline-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 group-active:scale-y-100"
                />
                <span className="relative text-[15px] uppercase leading-none tracking-[0.04em] transition-colors duration-300 group-hover:text-[#0066ff] group-focus-visible:text-[#0066ff] group-active:text-[#0066ff]">
                  {t.nav.contactCta}
                </span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className="relative transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0066ff] group-focus-visible:text-[#0066ff] group-active:text-[#0066ff]"
                />
              </button>

              <div className="mt-auto flex items-center gap-6 pt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative py-2 text-sm outline-none"
                  >
                    {social.name}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 h-px origin-right scale-x-0 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
                    />
                  </a>
                ))}
                <LanguageToggle tone="onBlue" size="sm" className="ml-auto" />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
