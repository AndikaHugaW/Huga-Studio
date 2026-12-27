"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  AnimatePresence,
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import LanguageToggle from "@/components/ui/LanguageToggle";
import MagneticButton from "./footer/MagneticButton";
import RollLink from "./footer/RollLink";
import LocalClock from "./footer/LocalClock";
import Wordmark from "./footer/Wordmark";

const EMAIL = "andikahuga34@gmail.com";
const SCROLL_DURATION = 1.6;

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/andikahuga" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/andika-huga-widyatama-737413246" },
  { label: "Instagram", href: "https://www.instagram.com/huga_studio/" },
  { label: "WhatsApp", href: "https://wa.me/6287821930072" },
];

const THEMES = {
  dark: { "--footer-bg": "#0a0a0a", "--footer-fg": "#ffffff", "--footer-line": "rgba(255,255,255,0.1)" },
  light: { "--footer-bg": "#fafafa", "--footer-fg": "#0a0a0a", "--footer-line": "rgba(0,0,0,0.08)" },
} as const;

// Very fine grain, tiled
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** "+" on the top-left grid intersection of a cell, as in the Contact section. */
function Plus() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute top-[-1px] left-[-1px] z-10 select-none text-[11px] leading-none text-[color:var(--footer-fg)] opacity-40"
    >
      +
    </span>
  );
}

function Cell({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`relative bg-[var(--footer-bg)] px-6 xl:px-10 ${className}`}>
      <Plus />
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <span className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--footer-fg)] opacity-45">
      {children}
    </span>
  );
}

export default function Footer({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const { t } = useLanguage();
  const lenis = useLenis();
  const reduced = useReducedMotion() ?? false;

  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [copied, setCopied] = useState(false);

  // Measure the footer and the viewport; the sticky reveal only runs when it fits
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const measure = () => {
      setHeight(content.offsetHeight);
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    // The observer reports once right after layout, so there is no need to force one here
    const ro = new ResizeObserver(measure);
    ro.observe(content);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Parallax runs on md+ without reduced motion; the sticky reveal also needs the footer to fit the viewport
  const parallax = !reduced && viewport.w >= 768;
  const reveal = parallax && height > 0 && height <= viewport.h;

  // Parallax while the footer is uncovered
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  const wordmarkShow = useInView(outerRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const scrollToHash = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const hash = e.currentTarget.getAttribute("href") ?? "";
    if (!hash.startsWith("#") || hash.length < 2 || !document.querySelector(hash)) return;
    e.preventDefault();
    lenis?.scrollTo(hash, { duration: SCROLL_DURATION });
  };

  const copyEmail = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!navigator.clipboard?.writeText) return; // let mailto: open
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const navLinks = [
    { label: t.contact.nav.home, href: "#home" },
    { label: t.contact.nav.about, href: "#about" },
    { label: t.contact.nav.projects, href: "#projects" },
    { label: t.contact.nav.experience, href: "#experience" },
    { label: t.contact.nav.careers, href: "#" },
    { label: t.contact.nav.contact, href: "#contact" },
  ];

  const year = new Date().getFullYear();

  return (
    <footer
      style={THEMES[theme] as CSSProperties}
      className="relative z-0 -mt-10 bg-[var(--footer-bg)] text-[color:var(--footer-fg)]"
    >
      {/* Reveal shell: clips a sticky copy of the footer that is pinned to the
          bottom of the viewport, so the page above lifts off it. */}
      <div
        ref={outerRef}
        className="relative"
        style={
          reveal
            ? { height, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
            : parallax
              ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
              : undefined
        }
      >
        <div
          className="relative"
          style={reveal ? { height: `calc(${viewport.h}px + ${height}px)`, top: -viewport.h } : undefined}
        >
          <div className={reveal ? "sticky" : undefined} style={reveal ? { top: viewport.h - height, height } : undefined}>
            <m.div ref={contentRef} style={parallax ? { y, opacity } : undefined} className="relative">
              {/* Grain */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
                style={{ backgroundImage: GRAIN }}
              />

              <div className="relative mx-auto max-w-[1800px] border-x border-[color:var(--footer-line)] pt-10">
                {/* ━━ 1 · CTA ━━ */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-px bg-[var(--footer-line)] border-t border-[color:var(--footer-line)]">
                  <Cell className="pt-10 pb-6 lg:pb-10">
                    <span className="flex items-center gap-1.5 font-mono text-sm font-bold uppercase tracking-widest opacity-60">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                      14&nbsp;&nbsp;{t.footer.badge}
                    </span>
                  </Cell>

                  <Cell className="lg:col-span-3 pt-6 lg:pt-10 pb-10">
                    <h2 className="font-nippo font-extrabold uppercase leading-[0.9] tracking-tighter text-[clamp(2.75rem,11vw,4rem)] md:text-[clamp(3rem,7vw,5.5rem)] lg:text-[clamp(3.5rem,6.6vw,7.75rem)]">
                      <span className="block">{t.footer.headlineLine1}</span>
                      <span className="block opacity-40">{t.footer.headlineLine2}</span>
                    </h2>

                    <div className="mt-10 lg:mt-12 flex flex-col md:flex-row md:items-center gap-8 md:gap-14">
                      <MagneticButton href="#contact" label={t.footer.cta} onClick={scrollToHash} />

                      <div className="relative">
                        <a
                          href={`mailto:${EMAIL}`}
                          onClick={copyEmail}
                          aria-label={`${t.footer.copyEmail}: ${EMAIL}`}
                          className="group relative inline-block break-all font-nippo text-[clamp(1.25rem,4.5vw,2rem)] lg:text-[clamp(1.5rem,2.2vw,2.5rem)] tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-[#0066ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--footer-bg)]"
                        >
                          {EMAIL}
                          <span
                            aria-hidden
                            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                          />
                        </a>
                        <div role="status" aria-live="polite" className="absolute left-0 top-full mt-3">
                          <AnimatePresence>
                            {copied && (
                              <m.span
                                initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="inline-block rounded-full bg-[#0066ff] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white"
                              >
                                {t.footer.copied}
                              </m.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </Cell>
                </div>

                {/* ━━ 2 · Info ━━ */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--footer-line)] border-t border-[color:var(--footer-line)]">
                  <Cell className="py-7">
                    <nav aria-label={t.footer.navigation}>
                      <Label>{t.footer.navigation}</Label>
                      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 text-base">
                        {navLinks.map((link) => (
                          <li key={link.label}>
                            <RollLink href={link.href} onClick={scrollToHash}>
                              {link.label}
                            </RollLink>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </Cell>

                  <Cell className="py-7">
                    <Label>{t.footer.social}</Label>
                    <ul className="mt-5 flex flex-col gap-1.5 text-base">
                      {SOCIALS.map((s) => (
                        <li key={s.label}>
                          <RollLink
                            href={s.href}
                            external
                            newTabLabel={t.footer.newTab}
                            trailing={
                              <span
                                aria-hidden
                                className="inline-block opacity-50 transition-transform duration-[400ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:rotate-45 group-hover:opacity-100 motion-reduce:transition-none"
                              >
                                ↗
                              </span>
                            }
                          >
                            {s.label}
                          </RollLink>
                        </li>
                      ))}
                    </ul>
                  </Cell>

                  <Cell className="py-7">
                    <Label>{t.footer.location}</Label>
                    <div className="mt-5 flex flex-col gap-1.5 text-base">
                      <span>{t.footer.city}</span>
                      <LocalClock label={t.footer.localTime} className="font-mono text-sm opacity-70" />
                      <span className="mt-4 inline-flex items-center gap-2.5 text-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span className="opacity-80">{t.footer.available}</span>
                      </span>
                    </div>
                  </Cell>

                  <Cell className="py-7">
                    <Label>{t.footer.more}</Label>
                    <div className="mt-5 flex flex-col items-start gap-6">
                      <div className="flex items-center gap-3">
                        <span className="text-sm opacity-70">{t.footer.language}</span>
                        <LanguageToggle tone={theme === "dark" ? "onBlue" : "onLight"} size="sm" />
                      </div>
                      <button
                        type="button"
                        onClick={() => lenis?.scrollTo(0, { duration: SCROLL_DURATION })}
                        className="group inline-flex items-center gap-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-[#0066ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--footer-bg)] rounded-sm"
                      >
                        <span className="relative block overflow-hidden">
                          <span className="block transition-transform duration-[400ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:transform-none">
                            {t.footer.backToTop}
                          </span>
                          <span
                            aria-hidden
                            className="absolute inset-x-0 top-full block transition-transform duration-[400ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full motion-reduce:hidden"
                          >
                            {t.footer.backToTop}
                          </span>
                        </span>
                        <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                          ↑
                        </span>
                      </button>
                    </div>
                  </Cell>
                </div>

                {/* ━━ 3 · Wordmark ━━ */}
                <div className="relative border-t border-[color:var(--footer-line)] px-3 md:px-4">
                  <Plus />
                  <Wordmark text="HUGA STUDIO" show={wordmarkShow || reduced} />
                </div>

                {/* ━━ 4 · Legal ━━ */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--footer-line)] border-t border-[color:var(--footer-line)] font-mono text-xs uppercase tracking-widest">
                  <Cell className="py-5 opacity-100">
                    <span className="opacity-50">&copy; {year} Huga Studio</span>
                  </Cell>
                  <Cell className="py-5 md:text-center">
                    <span className="opacity-50">{t.footer.credit}</span>
                  </Cell>
                  <Cell className="py-5 md:text-right">
                    <a href="#" className="opacity-50 transition-opacity hover:opacity-100 focus-visible:opacity-100">
                      {t.footer.privacy}
                    </a>
                  </Cell>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
