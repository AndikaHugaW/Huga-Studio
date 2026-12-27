"use client";

import { useEffect, useRef, createContext, useContext } from "react";
import Lenis from "lenis";

type ScrollTarget = number | string | HTMLElement;
type LenisControls = {
  stop: () => void;
  start: () => void;
  /** Smooth-scrolls with Lenis when it runs; falls back to native scrolling (mobile, reduced motion). */
  scrollTo: (target: ScrollTarget, options?: { duration?: number; offset?: number }) => void;
};

// Native fallback used whenever Lenis is not running
function nativeScrollTo(target: ScrollTarget, options?: { offset?: number }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target + (options?.offset ?? 0), behavior });
    return;
  }
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
  window.scrollTo({ top, behavior });
}

// Context to expose lenis instance for modal scroll control
const LenisContext = createContext<LenisControls | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const controlsRef = useRef<LenisControls>({
    stop: () => {},
    start: () => {},
    scrollTo: (target, options) => {
      if (lenisRef.current) lenisRef.current.scrollTo(target, options);
      else nativeScrollTo(target, options);
    },
  });

  useEffect(() => {
    // OPTIMASI: Cek apakah user prefer reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Skip smooth scroll untuk user yang prefer reduced motion
      return;
    }

    // OPTIMASI: Cek apakah device mobile (biasanya tidak perlu smooth scroll)
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.0, // Kurangi dari 1.2 untuk respons lebih cepat
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;
    // Mutate in place: consumers hold this object from the first render
    const controls = controlsRef.current;
    let stopped = false; // asked for by a consumer (an open modal), not by the hidden tab
    controls.stop = () => {
      stopped = true;
      lenis.stop();
    };
    controls.start = () => {
      stopped = false;
      lenis.start();
    };

    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    // OPTIMASI: Pause saat tab tidak aktif
    const handleVisibilityChange = () => {
      if (document.hidden) {
        lenis.stop();
      } else if (!stopped) {
        lenis.start();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(frame);
      controls.stop = () => {};
      controls.start = () => {};
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={controlsRef.current}>
      {children}
    </LenisContext.Provider>
  );
}
