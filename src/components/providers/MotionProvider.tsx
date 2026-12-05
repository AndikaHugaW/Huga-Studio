"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Every animated element uses the lightweight `m` components instead of `motion`, and gets
 * its features from here. domAnimation covers animate/exit/variants, hover/tap/focus and
 * whileInView, which is all the site uses on first load. It loads synchronously, so entrance
 * animations start exactly as before.
 *
 * `strict` throws if a full `motion.*` component slips back in (it would pull in the whole
 * library again).
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

const loadLayoutFeatures = () => import("@/lib/motion-layout-features").then((mod) => mod.default);

/**
 * For `layout` / `layoutId` animations, which domAnimation does not include. Wrap the smallest
 * subtree that needs them: the extra features load in their own chunk right after mount, so
 * they stay out of the first-load bundle. Until then, elements in here render without
 * animation, so use it only where nothing animates on mount (e.g. LanguageToggle's thumb).
 */
export function LayoutFeatures({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadLayoutFeatures}>{children}</LazyMotion>;
}
