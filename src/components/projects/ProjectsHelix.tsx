"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Syne, DM_Mono } from "next/font/google";
import { AnimatePresence, m, useInView, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectModal from "@/components/ui/ProjectModal";
import { type Project } from "@/constants/projects";
import { HELIX_PROJECTS } from "./projectsData";
import { projectYear } from "@/constants/allProjects";
import { projectShimmerBlur } from "@/lib/image-placeholder";
import { useLanguage } from "@/components/providers/LanguageProvider";

// WebGL scene: client only, in its own chunk
const HelixScene = dynamic(() => import("./HelixScene"), { ssr: false });

const syne = Syne({ subsets: ["latin"], weight: ["600", "700"], display: "swap", preload: false });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: false });

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

type Theme = "light" | "dark";

const THEMES: Record<
  Theme,
  { background: React.CSSProperties; haze: string; headline: string; text: string; muted: string; accent: string; track: string; dot: string }
> = {
  // Reference look: light grey, white glow at the top centre, fine dot grid
  light: {
    background: {
      backgroundColor: "#d9d9d9",
      backgroundImage: `radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px),
        radial-gradient(ellipse 75% 70% at 50% 30%, #ffffff 0%, #ededed 45%, #d9d9d9 100%)`,
      backgroundSize: "6px 6px, 100% 100%",
    },
    haze: "#e4e4e4", // side cards fade toward this
    headline: "text-neutral-900",
    text: "text-neutral-900",
    muted: "text-neutral-500",
    accent: "bg-neutral-900",
    track: "bg-neutral-900/15",
    dot: "bg-neutral-900",
  },
  // Dark variant: near-black, single green accent
  dark: {
    background: {
      backgroundColor: "#0a0a0a",
      backgroundImage: `radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
        radial-gradient(ellipse 75% 70% at 50% 30%, #1c1c1c 0%, #111111 50%, #0a0a0a 100%)`,
      backgroundSize: "6px 6px, 100% 100%",
    },
    haze: "#141414",
    headline: "text-white",
    text: "text-white",
    muted: "text-white/50",
    accent: "bg-[#9dff5c]",
    track: "bg-white/15",
    dot: "bg-[#9dff5c]",
  },
};

function Header({ theme }: { theme: Theme }) {
  const { t } = useLanguage();
  const c = THEMES[theme];
  return (
    <div
      className={`absolute inset-x-0 top-24 md:top-28 z-20 flex items-start justify-between px-6 md:px-12 lg:px-16 text-[10px] md:text-[11px] uppercase tracking-[0.2em] pointer-events-none ${dmMono.className} ${c.muted}`}
    >
      <span className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
        {pad(HELIX_PROJECTS.length)} {t.projects.selected}
      </span>
      <Link
        href="/projects"
        className={`pointer-events-auto flex items-center gap-1 hover:opacity-60 transition-opacity ${c.text}`}
      >
        {t.projects.allProjects}
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </Link>
    </div>
  );
}

/* prefers-reduced-motion: a plain swipeable row, no 3D and no pinning */
function ReducedList({ theme, onSelect }: { theme: Theme; onSelect: (index: number) => void }) {
  const { t } = useLanguage();
  const c = THEMES[theme];
  return (
    <section id="projects" className="relative pt-44 pb-32" style={c.background}>
      <Header theme={theme} />
      <h2
        className={`px-6 md:px-12 lg:px-16 mb-12 text-[clamp(3rem,7vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] ${syne.className} ${c.headline}`}
      >
        {t.projects.headlineLine1}
        <br />
        {t.projects.headlineLine2}
      </h2>
      <ul className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-12 lg:px-16 pb-6">
        {HELIX_PROJECTS.map((project, i) => (
          <li key={project.id} className="snap-start shrink-0 w-[85vw] md:w-[46vw]">
            <button type="button" onClick={() => onSelect(i)} className="w-full text-left">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border-4 border-white bg-neutral-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 85vw, 46vw"
                  className="object-cover object-top"
                  placeholder="blur"
                  blurDataURL={projectShimmerBlur}
                />
              </div>
              <div
                className={`mt-4 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.15em] ${dmMono.className}`}
              >
                <span className={c.text}>
                  {pad(i + 1)} · {project.title}
                </span>
                <span className={c.muted}>{project.category}</span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectsHelix({ theme = "light" }: { theme?: Theme }) {
  const { t } = useLanguage();
  const c = THEMES[theme];
  const reduced = useReducedMotion();
  const wrapperRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [running, setRunning] = useState(false);
  // three.js + R3F + the screenshots load only once the section is about to be reached
  const [sceneMounted, setSceneMounted] = useState(false);

  // Scroll progress 0 → 1 across the tall wrapper. Lenis drives the real scroll position,
  // so this stays in sync with it.
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });
  const headlineInView = useInView(wrapperRef, { once: true, amount: 0.05 });

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Render the WebGL loop only while the section is on (or near) the screen
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), {
      rootMargin: "200px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  // Mount the WebGL scene (and start fetching its chunk and textures) at whichever comes first:
  // - the section is within ~1000px of the viewport, or
  // - the page has finished loading and the browser is idle, so a visitor who jumps straight
  //   here (nav link) finds the screenshots ready, as before, without them competing with the hero.
  // Once mounted it stays mounted.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || sceneMounted) return;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    const mount = () => {
      if (started) return;
      started = true;
      import("./HelixScene").then((mod) => mod.preloadHelixTextures());
      setSceneMounted(true);
    };
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && mount(), {
      rootMargin: "1000px 0px",
    });
    observer.observe(el);
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(mount, { timeout: 4000 });
      else timerId = setTimeout(mount, 2000);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, [reduced, sceneMounted]);

  const openProject = (index: number) => setSelected(HELIX_PROJECTS[index]);
  const modal = (
    <ProjectModal project={selected} isOpen={selected !== null} onClose={() => setSelected(null)} />
  );

  if (reduced) {
    return (
      <>
        <ReducedList theme={theme} onSelect={openProject} />
        {modal}
      </>
    );
  }

  const current = HELIX_PROJECTS[active];

  return (
    <>
      <section
        id="projects"
        ref={wrapperRef}
        className="relative h-[var(--helix-h)] md:h-[var(--helix-h-md)]"
        style={
          {
            backgroundColor: c.background.backgroundColor,
            // Scroll length grows with the number of cards (~85vh per card on mobile, ~110vh on desktop)
            "--helix-h": `${Math.max(HELIX_PROJECTS.length, 2) * 85}vh`,
            "--helix-h-md": `${Math.max(HELIX_PROJECTS.length, 2) * 110}vh`,
          } as React.CSSProperties
        }
      >
        <div className="sticky top-0 h-screen overflow-hidden" style={c.background}>
          <Header theme={theme} />

          {/* Headline: behind the canvas, so the cards pass in front of it */}
          <div className="absolute inset-0 z-0 flex items-center justify-center px-6 pointer-events-none select-none">
            <h2
              className={`text-center text-[clamp(3rem,9vw,9rem)] font-semibold leading-[0.95] tracking-[-0.045em] ${syne.className} ${c.headline}`}
            >
              {[t.projects.headlineLine1, t.projects.headlineLine2].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <m.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: headlineInView ? "0%" : "105%" }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.12 }}
                  >
                    {line}
                  </m.span>
                </span>
              ))}
            </h2>
          </div>

          {/* WebGL helix. Until it mounts, this full-size layer stays empty, so nothing shifts. */}
          <div className="absolute inset-0 z-10">
            {sceneMounted && (
              <HelixScene
                progress={scrollYProgress}
                hazeColor={c.haze}
                isMobile={isMobile}
                running={running}
                onActiveChange={setActive}
                onSelect={openProject}
              />
            )}
          </div>

          {/* Active project label */}
          <div
            className={`absolute inset-x-0 bottom-8 md:bottom-10 z-20 flex items-end justify-between gap-6 px-6 md:px-12 lg:px-16 uppercase pointer-events-none ${dmMono.className}`}
          >
            <div className="flex items-end gap-5 md:gap-8 min-w-0">
              <span className={`text-[11px] md:text-xs tracking-[0.2em] tabular-nums shrink-0 pb-0.5 ${c.muted}`}>
                {pad(active + 1)} / {pad(HELIX_PROJECTS.length)}
              </span>
              <div className="relative h-11 md:h-12 w-[55vw] max-w-md min-w-0">
                <AnimatePresence mode="popLayout" initial={false}>
                  <m.div
                    key={active}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0 flex flex-col justify-end"
                  >
                    <span className={`truncate text-sm md:text-base tracking-[0.08em] ${c.text}`}>
                      {current.title}
                    </span>
                    <span className={`truncate text-[10px] md:text-[11px] tracking-[0.18em] ${c.muted}`}>
                      {current.category} · {projectYear(current)}
                    </span>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Scroll progress */}
            <div className={`hidden sm:flex items-center gap-3 text-[10px] tracking-[0.2em] shrink-0 pb-1 ${c.muted}`}>
              {t.projects.scroll}
              <span className={`relative block h-px w-24 md:w-32 overflow-hidden ${c.track}`}>
                <m.span
                  className={`absolute inset-0 origin-left ${c.accent}`}
                  style={{ scaleX: scrollYProgress }}
                />
              </span>
            </div>
          </div>

          {/* Keyboard and screen-reader access to the projects drawn in the canvas */}
          <ul className="sr-only">
            {HELIX_PROJECTS.map((project, i) => (
              <li key={project.id}>
                <button type="button" onClick={() => openProject(i)}>
                  {t.projects.open}: {project.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {modal}
    </>
  );
}
