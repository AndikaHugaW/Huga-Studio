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
import { JetBrains_Mono } from "next/font/google";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { EMAIL, SOCIALS } from "@/constants/contact";
import { HUGA_LOGO } from "@/constants/hugaLogo";
import LanguageToggle from "@/components/ui/LanguageToggle";
import RollLink from "./footer/RollLink";
import LocalClock from "./footer/LocalClock";
import Wordmark from "./footer/Wordmark";

const SCROLL_DURATION = 1.6;

// This footer only
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false });

// A fine white grid over blue. The blue stays deep behind the small text, where white needs the contrast, and
// lightens over the wordmark, which is always this tall: a quarter plus a sixth of the width, times 565/473
const WORDMARK_HEIGHT = "min(49.8vw, 896px)";
const SURFACE = {
  "--footer-line": "rgba(255,255,255,0.3)",
  backgroundImage: [
    "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px)",
    "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
    `linear-gradient(#4654f3, #4861f7 calc(100% - ${WORDMARK_HEIGHT}), #588bf8 calc(100% - ${WORDMARK_HEIGHT} * 0.55), #88bafb)`,
  ].join(", "),
  backgroundSize: "20px 20px, 20px 20px, auto",
} as CSSProperties;

// Lit squares, two grid cells wide, placed where no text runs
const SQUARES = [
  "top-[80px] left-[round(down,72%,20px)] md:top-[100px] lg:left-[round(down,18%,20px)]",
  "max-lg:hidden top-[400px] left-[round(down,44%,20px)]",
  "max-lg:hidden top-[320px] left-[round(down,69%,20px)]",
];

const FOCUS = "outline-none focus-visible:outline-white";

function Cell({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <div className={`border-l border-t border-[color:var(--footer-line)] px-6 xl:px-10 ${className}`}>{children}</div>;
}

const Label = ({ children }: { children: ReactNode }) => <span className="block text-xs uppercase">{children}</span>;

export default function Footer() {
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

  // Parallax while the footer is uncovered. One taller than the screen is read while it moves, so it moves less
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [reveal ? "-30%" : "-8%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, reveal ? 1 : 0.5], [0.4, 1]);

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
      style={SURFACE}
      className={`relative z-0 -mt-10 text-white shadow-[0_1px_0_#88bafb] ${mono.className}`}
    >
      {SQUARES.map((place) => (
        <span key={place} aria-hidden="true" className={`absolute ml-px mt-px h-[39px] w-[39px] bg-white/20 ${place}`} />
      ))}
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
              <div className="mx-auto max-w-[1800px] pt-14 md:pt-20">
                <div className="border-r border-[color:var(--footer-line)]">
                  {/* Contact */}
                  <div className="grid lg:grid-cols-4">
                    <Cell className="py-7">
                      <span className="flex items-center gap-2.5">
                        <svg aria-hidden="true" viewBox="104 86 432 468" className="h-9 w-auto" fill="currentColor">
                          {HUGA_LOGO.map(({ points }) => (
                            <path key={points[0].join()} d={`M${points.join("L")}Z`} />
                          ))}
                        </svg>
                        <span className="font-nippo text-lg font-bold leading-[1.05]">
                          Huga
                          <br />
                          Studio
                        </span>
                      </span>
                    </Cell>

                    <Cell className="py-7 lg:col-span-2">
                      <h2 className="text-lg font-bold leading-tight tracking-[-0.02em] md:text-xl">
                        {t.footer.headlineLine1} {t.footer.headlineLine2}
                      </h2>
                      {/* Reads like a filled-in field; a click copies the address */}
                      <div className="relative">
                        <a
                          href={`mailto:${EMAIL}`}
                          onClick={copyEmail}
                          aria-label={`${t.footer.copyEmail}: ${EMAIL}`}
                          className={`group mt-6 flex items-center justify-between gap-4 border-b border-white/60 pb-3 text-sm transition-colors duration-300 hover:border-white md:text-base ${FOCUS}`}
                        >
                          <span className="min-w-0 break-all">{EMAIL}</span>
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                            <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.5" />
                            <path d="M10.5 5.5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h2" />
                          </svg>
                        </a>
                        <div role="status" className="absolute right-0 top-full mt-2">
                          <AnimatePresence>
                            {copied && (
                              <m.span
                                initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="inline-block bg-white px-2 py-1 text-xs leading-none text-neutral-950"
                              >
                                {t.footer.copied}
                              </m.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </Cell>

                    <Cell className="flex flex-col justify-between gap-5 py-7 lg:items-end">
                      <span className="text-xs uppercase lg:text-right">*{t.footer.available}</span>
                      {/* The cut corners would clip a focus ring, so focus turns the button black instead */}
                      <a
                        href="#contact"
                        onClick={scrollToHash}
                        className="flex h-12 items-center justify-center rounded-md bg-white px-9 text-sm font-bold uppercase text-neutral-950 outline-none transition-colors duration-300 [clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)] hover:bg-neutral-950 hover:text-white focus-visible:bg-neutral-950 focus-visible:text-white"
                      >
                        {t.footer.cta}
                      </a>
                    </Cell>
                  </div>

                  {/* Links */}
                  <div className="grid grid-cols-2 lg:grid-cols-4">
                    <Cell className="py-7 lg:pb-12">
                      <nav aria-label={t.footer.navigation}>
                        <Label>{t.footer.navigation}</Label>
                        <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm font-medium xl:grid-cols-2">
                          {navLinks.map((link) => (
                            <li key={link.label}>
                              <RollLink href={link.href} onClick={scrollToHash} className="py-0.5">
                                {link.label}
                              </RollLink>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </Cell>

                    <Cell className="py-7 lg:pb-12">
                      <Label>{t.footer.location}</Label>
                      <div className="mt-5 flex flex-col gap-2.5 text-sm font-medium">
                        <span>{t.footer.city}</span>
                        <LocalClock label={t.footer.localTime} />
                      </div>
                    </Cell>

                    <Cell className="py-7 lg:pb-12">
                      <Label>{t.footer.more}</Label>
                      <div className="mt-5 flex flex-col items-start gap-5 text-sm font-medium">
                        <LanguageToggle
                          tone="onBlue"
                          size="sm"
                          className="[&_[aria-pressed=false]]:text-white [&_button:focus-visible]:ring-white"
                        />
                        <button
                          type="button"
                          onClick={() => lenis?.scrollTo(0, { duration: SCROLL_DURATION })}
                          className={`group inline-flex items-center gap-2 py-0.5 text-left ${FOCUS}`}
                        >
                          {t.footer.backToTop}
                          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                            ↑
                          </span>
                        </button>
                      </div>
                    </Cell>

                    <Cell className="py-7 text-right lg:pb-12">
                      <Label>{t.footer.social}</Label>
                      <ul className="mt-5 flex flex-col gap-1.5 text-sm font-medium uppercase">
                        {SOCIALS.map((s) => (
                          <li key={s.label}>
                            <RollLink
                              href={s.href}
                              external
                              newTabLabel={t.footer.newTab}
                              className="py-0.5"
                              trailing={
                                <span aria-hidden="true" className="inline-block transition-transform duration-[400ms] group-hover:rotate-45 motion-reduce:transition-none">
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
                  </div>

                  {/* Legal */}
                  <div className="grid grid-cols-1 text-xs uppercase md:grid-cols-4">
                    <Cell className="flex flex-wrap gap-x-10 gap-y-2 py-6 md:col-span-2">
                      <span>&copy; {year} Huga Studio</span>
                      <span>{t.footer.credit}</span>
                    </Cell>
                    <Cell className="max-md:hidden" />
                    <Cell className="py-5 md:text-right">
                      <a href="#" className={`inline-block py-1 underline-offset-4 hover:underline ${FOCUS}`}>
                        {t.footer.privacy}
                      </a>
                    </Cell>
                  </div>

                  {/* The name on two lines, marked at its four corners */}
                  <div className="relative">
                    <span className="sr-only">Huga Studio</span>
                    <Wordmark text="HUGA" show={wordmarkShow || reduced} />
                    <Wordmark text="STUDIO" show={wordmarkShow || reduced} />
                    {["left-0.5 top-0.5 md:left-1 md:top-1 xl:left-3 xl:top-3", "right-0.5 top-0.5 md:right-1 md:top-1 xl:right-3 xl:top-3", "bottom-0.5 left-0.5 md:bottom-1 md:left-1 xl:bottom-3 xl:left-3", "bottom-0.5 right-0.5 md:bottom-1 md:right-1 xl:bottom-3 xl:right-3"].map((corner) => (
                      <span key={corner} aria-hidden="true" className={`absolute h-1 w-1 bg-white md:h-1.5 md:w-1.5 xl:h-2.5 xl:w-2.5 ${corner}`} />
                    ))}
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
