"use client";

import { useId, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { useRefraction } from "@zakisheriff/liquid-glass";
import "@zakisheriff/liquid-glass/styles.css";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LayoutFeatures } from "@/components/providers/MotionProvider";
import { clearGlass, clearGlassShape } from "@/lib/clear-glass";
import type { Language } from "@/i18n/dictionaries";

const OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "id", label: "ID" },
];

// onLight: on the light/glass navbar · onBlue: the footer and the mobile menu · onHero: the same in clear glass
type Tone = "onLight" | "onBlue" | "onHero";

const onBlue = {
  track: "border-white/40 bg-transparent",
  thumb: "bg-white",
  active: "text-[#0066ff]",
  idle: "text-white",
  focus: "focus-visible:ring-white",
};

const toneStyles: Record<Tone, { track: string; thumb: string; active: string; idle: string; focus: string }> = {
  onLight: {
    track: "border-black/10 bg-white/60",
    thumb: "bg-[#0066ff]",
    active: "text-white",
    idle: "text-black/50 hover:text-black",
    focus: "focus-visible:ring-[#0066ff]/60",
  },
  onBlue,
  onHero: { ...onBlue, track: "lg-glass !border-0 !p-1" },
};

export default function LanguageToggle({
  tone = "onLight",
  size = "md",
  className = "",
}: {
  tone?: Tone;
  size?: "sm" | "md";
  className?: string;
}) {
  const { lang, setLang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  // Each toggle (desktop, mobile bar, mobile menu) needs its own sliding thumb
  const instanceId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  useRefraction(trackRef, clearGlassShape, tone === "onHero");
  const styles = toneStyles[tone];
  const btn = size === "sm" ? "h-7 w-9 text-[11px]" : "h-8 w-10 text-[12px]";

  // The thumb slides with layoutId, which needs the layout features (loaded on demand)
  return (
    <LayoutFeatures>
      <div
        ref={trackRef}
        style={tone === "onHero" ? clearGlass : undefined}
        role="group"
        aria-label={t.nav.switchLanguage}
        className={`relative inline-flex items-center rounded-full border p-[3px] font-nippo transition-colors duration-500 ${styles.track} ${className}`}
      >
        {OPTIONS.map((option) => {
          const isActive = lang === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setLang(option.value)}
              aria-pressed={isActive}
              lang={option.value}
              className={`relative ${btn} rounded-full tracking-[0.08em] outline-none transition-colors duration-300 focus-visible:ring-2 ${styles.focus} ${
                isActive ? styles.active : styles.idle
              }`}
            >
              {isActive && (
                <m.span
                  layoutId={`lang-thumb-${instanceId}`}
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full ${styles.thumb}`}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutFeatures>
  );
}
