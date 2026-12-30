"use client";

import { m } from "framer-motion";
import Image from "next/image";

/**
 * The hero photo and its entrance.
 * LCP: opacity starts at 0.01, not 0. That is invisible, but Chrome only counts an image
 * for LCP if it is painted with a non-zero opacity.
 */
export default function HeroImage({ alt }: { alt: string }) {
  return (
    <m.div
      initial={{ opacity: 0.01, scale: 0.9, y: 100 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative lg:absolute lg:bottom-0 lg:left-[38%]
        w-[100vw] sm:w-[80vw] h-[65vh] sm:h-[70vh] md:h-[75vh] lg:w-[min(520px,42vw)] lg:h-[82vh]
        z-20 pointer-events-none"
    >
      <Image
        src="/images/hero/huga-hero.webp"
        alt={alt}
        fill
        priority
        quality={85}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 520px"
        className="object-contain object-bottom"
        style={{
          filter: "drop-shadow(0 25px 50px rgba(16,20,110,0.4))",
        }}
      />
    </m.div>
  );
}
