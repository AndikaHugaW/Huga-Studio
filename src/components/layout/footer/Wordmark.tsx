"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const HOVER_SPRING = { type: "spring", stiffness: 420, damping: 18, mass: 0.5 } as const;

/**
 * Full-width wordmark. The font size is fitted so the text spans the container,
 * and the letters sit whole above the row below. Letters rise in
 * one by one when `show` turns true; each lifts and turns accent on hover.
 */
export default function Wordmark({ text, show }: { text: string; show: boolean }) {
  const reduced = useReducedMotion() ?? false;
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number | null>(null);

  useIsoLayoutEffect(() => {
    const box = boxRef.current;
    const probe = measureRef.current;
    if (!box || !probe) return;
    const fit = () => {
      const natural = probe.getBoundingClientRect().width; // width at 100px
      if (natural > 0) setFontSize((box.clientWidth / natural) * 100);
    };
    // The first report comes before the first paint, without forcing a layout here
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    // Re-fit once the display font has loaded and changed the glyph widths
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [text]);

  const letters = Array.from(text);

  return (
    <div ref={boxRef} className="relative w-full overflow-hidden">
      {/* Off-screen probe used to fit the font size to the container width */}
      <span
        ref={measureRef}
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0 whitespace-pre font-nippo font-extrabold uppercase tracking-[-0.04em] text-[100px] leading-none"
      >
        {text}
      </span>

      <span className="sr-only">{text}</span>
      <p
        aria-hidden
        className="font-nippo font-extrabold uppercase tracking-[-0.04em] leading-[0.8] whitespace-pre select-none pt-[0.12em] pb-[0.04em]"
        style={{ fontSize: fontSize ? `${fontSize}px` : "13.5vw" }}
      >
        {letters.map((ch, i) => (
          <span key={i} aria-hidden className="inline-block align-bottom">
            <m.span
              className="inline-block will-change-transform"
              initial={false}
              animate={show ? { y: "0%", opacity: 1 } : reduced ? { y: "0%", opacity: 0 } : { y: "100%", opacity: 1 }}
              transition={{
                duration: reduced ? 0.4 : 0.9,
                ease: EASE_OUT,
                delay: reduced ? 0 : i * 0.04,
              }}
            >
              <m.span
                className="inline-block cursor-default"
                whileHover={reduced || ch === " " ? undefined : { y: "-8%", color: "#0066ff" }}
                transition={HOVER_SPRING}
              >
                {ch === " " ? " " : ch}
              </m.span>
            </m.span>
          </span>
        ))}
      </p>
    </div>
  );
}
