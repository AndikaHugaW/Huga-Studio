"use client";

import { useEffect } from "react";

const ATTR = "data-defer-sections";
const INTERACTIONS = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

// Runs before the sections are parsed. Skipped for hash links, reloads and back/forward, where
// the browser needs the real section heights to land in the right place.
const script = `try{if(!location.hash&&performance.getEntriesByType("navigation")[0].type==="navigate")document.documentElement.setAttribute("${ATTR}","")}catch(e){}`;

/** Lays out every section at once. Call it before scrolling to a section. */
export function showAllSections() {
  document.documentElement.removeAttribute(ATTR);
}

/**
 * The sections below the hero cost most of the first layout (dozens of font sizes to shape),
 * so globals.css gives them content-visibility: auto while the page is untouched. The first
 * sign of a visitor (pointer, touch, key, scroll) renders them one by one while the browser is
 * idle, long before they are reached, and then the rule is gone for good. Their HTML is in the
 * page the whole time.
 */
export default function DeferredSections() {
  useEffect(() => {
    if (!document.documentElement.hasAttribute(ATTR)) return;
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 16));
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > *"));
    let left = false;

    const showNext = () => {
      const section = sections.find((el) => !el.style.contentVisibility);
      if (left || !section || !document.documentElement.hasAttribute(ATTR)) {
        showAllSections();
        sections.forEach((el) => el.style.removeProperty("content-visibility"));
        return;
      }
      section.style.contentVisibility = "visible";
      idle(showNext, { timeout: 200 });
    };
    const stopListening = () => INTERACTIONS.forEach((type) => window.removeEventListener(type, onInteraction));
    const onInteraction = () => {
      stopListening();
      showNext();
    };
    INTERACTIONS.forEach((type) => window.addEventListener(type, onInteraction, { passive: true }));
    return () => {
      left = true;
      stopListening();
      showAllSections();
    };
  }, []);

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
