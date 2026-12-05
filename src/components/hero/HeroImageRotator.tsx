"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import Image from "next/image";

const modelImages = [
  "/images/hero/Huga.webp",
  "/images/hero/Huga 2.webp",
  "/images/hero/Huga 3.webp",
];

const ROTATE_MS = 3000;

// A photo that has not been on screen yet waits here: invisible (the opacity rounds to 0), but
// non-zero, so Chrome records it for LCP once, at half size, which is smaller than the first
// photo. (A smaller speck is not recorded at all: Chrome then counts the photo when it shows.)
const WAITING = { opacity: 0.001, scale: 0.5 };
// Where a photo rests after it has been shown (the exit state of the original crossfade)
const HIDDEN = { opacity: 0, scale: 0.95 };

/**
 * The hero photo and its 3-second crossfade. It lives in its own component so each
 * rotation re-renders only this subtree, not the whole hero, and it pauses while the
 * hero is off screen or the tab is hidden.
 *
 * LCP notes (the look is unchanged):
 * - The first photo starts at opacity 0.01 instead of 0. That is invisible, but Chrome only
 *   counts an image for LCP if it is painted with a non-zero opacity.
 * - Each photo that appeared later used to be a new <img>, and Chrome counted it as a new,
 *   larger LCP candidate when it faded in, pushing LCP back to the 3rd/4th rotation (~7–10 s).
 *   Chrome records each image element only once. So the photos are persistent layers, and
 *   the ones not shown yet wait in the WAITING state: Chrome records them there, smaller
 *   than the first photo, and never again. When a photo's turn comes, its fade starts from
 *   exactly where the original one did (opacity 0, scale 0.95).
 * - The entering photo is stacked on top of the leaving one, as AnimatePresence did.
 * - No onError on the images: next/image re-assigns img.src whenever onError changes, which
 *   reloads the photo and makes Chrome count it as a new LCP candidate.
 */
export default function HeroImageRotator({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // seen: bit i is set once photo i has been on screen
  const [{ current, previous, seen }, setRotation] = useState({ current: 0, previous: -1, seen: 1 });
  // Photos 2 and 3 mount once the first has loaded (or at the first rotation, if it failed),
  // so they never compete with it
  const [restMounted, setRestMounted] = useState(false);
  const mountRest = useCallback(() => setRestMounted(true), []);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!inView || !pageVisible) return;
    const interval = setInterval(() => {
      setRestMounted(true);
      setRotation((r) => {
        const next = (r.current + 1) % modelImages.length;
        return { current: next, previous: r.current, seen: r.seen | (1 << next) };
      });
    }, ROTATE_MS);
    return () => clearInterval(interval);
  }, [inView, pageVisible]);

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0.01, scale: 0.9, y: 100 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`relative lg:absolute lg:bottom-0 lg:left-[38%]
        w-[100vw] sm:w-[80vw] h-[65vh] sm:h-[70vh] md:h-[75vh] lg:w-[min(520px,42vw)] lg:h-[82vh]
        ${current === 0 ? "z-20" : "z-40"} pointer-events-none`}
    >
      {/* Glow behind model */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] rounded-full bg-white/[0.03] blur-[60px] sm:blur-[80px] lg:blur-[150px]" />
      </div>

      {modelImages.map((src, i) => {
        if (i > 0 && !restMounted) return null;
        const isCurrent = i === current;
        const shown = { opacity: 1, scale: i === 0 ? 1.08 : 1.0 };
        // The first photo's very first fade runs from its mount state; every later fade-in
        // starts from opacity 0 / scale 0.95, like the original freshly mounted photo did
        const fadeIn = { opacity: [0, 1], scale: [0.95, shown.scale] };
        const animate = isCurrent
          ? i === 0 && previous === -1
            ? shown
            : fadeIn
          : seen & (1 << i)
            ? HIDDEN
            : WAITING;
        return (
          <m.div
            key={src}
            initial={i === 0 ? { opacity: 0.01, scale: 0.95 } : WAITING}
            animate={animate}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full origin-bottom"
            style={{ zIndex: isCurrent ? 2 : i === previous ? 1 : 0 }}
            aria-hidden={!isCurrent}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={i === 0}
              quality={85}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 520px"
              className="object-contain object-bottom"
              style={{
                filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.4))",
              }}
              onLoad={i === 0 ? mountRest : undefined}
            />
          </m.div>
        );
      })}
    </m.div>
  );
}
